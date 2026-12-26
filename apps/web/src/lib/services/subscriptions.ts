import 'server-only';
import type { PlanTier, Prisma } from '@prisma/client';
import { db } from '../db';
import { PERIOD_DAYS, renew, type Entitlement } from '../booking';
import { paymentMode } from '../payments';
import {
  INVITE_CODE,
  INVITE_PERCENT,
  REFERRAL_DAYS,
  discounted,
  normalizeCode,
  promoProblem,
  type PromoProblem,
} from '../pricing';

const TIER_RANK: Record<PlanTier, number> = { free: 0, plus: 1, pro: 2, center: 3 };

export function listProducts(activeOnly = true) {
  return db.product.findMany({
    where: activeOnly ? { active: true } : {},
    orderBy: [{ order: 'asc' }, { price: 'asc' }],
  });
}

export async function activeEntitlements(userId: string, now = new Date()) {
  return db.userProduct.findMany({
    where: { userId, status: 'active', validUntil: { gt: now } },
    include: { product: true },
    orderBy: { validUntil: 'asc' },
  });
}

export function toEntitlement(
  up: Awaited<ReturnType<typeof activeEntitlements>>[number],
): Entitlement {
  return {
    id: up.id,
    mode: up.product.mode,
    programs: up.product.programs,
    lessonsLeft: up.lessonsLeft,
    validUntil: up.validUntil,
    status: up.status,
  };
}

/** The AI tier follows the best active product (so limits match what the student pays for). */
export async function syncTier(userId: string, tx: Prisma.TransactionClient = db) {
  const ents = await tx.userProduct.findMany({
    where: { userId, status: 'active', validUntil: { gt: new Date() } },
    include: { product: true },
  });
  const best = ents.reduce<{ tier: PlanTier; until: Date | null }>(
    (b, e) =>
      TIER_RANK[e.product.tier] > TIER_RANK[b.tier]
        ? { tier: e.product.tier, until: e.validUntil }
        : b,
    { tier: 'free', until: null },
  );
  await tx.subscription.upsert({
    where: { userId },
    update: { tier: best.tier, validUntil: best.until },
    create: { userId, tier: best.tier, validUntil: best.until },
  });
}

export class PromoError extends Error {
  constructor(public code: PromoProblem) {
    super(code);
  }
}

/** Has this user ever had a paid plan (active, ended or cancelled — not a mere request)? */
async function hadPaidPlan(userId: string, tx: Prisma.TransactionClient = db) {
  return !!(await tx.userProduct.findFirst({
    where: { userId, status: { in: ['active', 'cancelled'] }, product: { price: { gt: 0 } } },
    select: { id: true },
  }));
}

/**
 * What this student pays for a product: a valid promo code's discount, otherwise — on the first paid plan of
 * someone who signed up with an invite link — the invite discount. A code that does not apply throws.
 */
export async function quote(
  userId: string,
  product: { slug: string; price: number },
  code?: string,
) {
  if (product.price <= 0) return { price: 0, promoCode: null as string | null, percent: 0 };
  const c = code ? normalizeCode(code) : '';
  if (c) {
    const promo = await db.promoCode.findUnique({ where: { code: c } });
    const problem = promoProblem(promo, product.slug);
    if (problem) throw new PromoError(problem);
    return {
      price: discounted(product.price, promo!.percent),
      promoCode: c,
      percent: promo!.percent,
    };
  }
  const profile = await db.profile.findUnique({
    where: { userId },
    select: { referredById: true },
  });
  if (profile?.referredById && !(await hadPaidPlan(userId)))
    return {
      price: discounted(product.price, INVITE_PERCENT),
      promoCode: INVITE_CODE,
      percent: INVITE_PERCENT,
    };
  return { price: product.price, promoCode: null, percent: 0 };
}

/**
 * Subscribes: an order waiting for payment (lib/payments), or — with the development stub — an active plan at
 * once. Subscribing again to the same product extends it by a period. `promo` is the code the student typed.
 */
export async function subscribe(
  userId: string,
  productId: string,
  trackSlug?: string | null,
  promo?: string,
) {
  const product = await db.product.findFirstOrThrow({ where: { id: productId, active: true } });
  if (trackSlug && product.programs.length && !product.programs.includes(trackSlug))
    throw new Error('program_not_in_product');
  const q = await quote(userId, product, promo);
  if (paymentMode() !== 'instant') {
    // waits for the admin to confirm the payment (one open request per product; a new code updates it)
    const open = await db.userProduct.findFirst({
      where: { userId, productId, status: 'pending' },
    });
    if (open)
      return db.userProduct.update({
        where: { id: open.id },
        data: { pricePaid: q.price, promoCode: q.promoCode },
      });
    return db.userProduct.create({
      data: {
        userId,
        productId,
        trackSlug: trackSlug ?? null,
        status: 'pending',
        validUntil: new Date(),
        provider: 'manual',
        pricePaid: q.price,
        promoCode: q.promoCode,
      },
    });
  }
  return db.$transaction((tx) =>
    grantIn(tx, userId, product, trackSlug ?? null, { ...q, provider: 'stub' }),
  );
}

/**
 * Gives a product for one period (or extends the active one) and updates the AI tier. A paid period also
 * uses up the promo code, adds the student's bonus days, and — on an invited friend's first paid plan —
 * gives the inviter their free days (once per friend).
 */
export async function grantIn(
  tx: Prisma.TransactionClient,
  userId: string,
  product: { id: string; lessonsPerPeriod: number; price: number },
  trackSlug: string | null,
  paid: { price: number; promoCode: string | null; provider: string },
) {
  const productId = product.id;
  const now = new Date();
  const firstPaid = product.price > 0 && !(await hadPaidPlan(userId, tx));
  const existing = await tx.userProduct.findFirst({
    where: { userId, productId, status: 'active', validUntil: { gt: now } },
  });
  const profile = await tx.profile.findUnique({
    where: { userId },
    select: { bonusDays: true, referredById: true },
  });
  const bonus = product.price > 0 ? (profile?.bonusDays ?? 0) : 0;
  const period = renew(existing?.validUntil ?? now, now, product.lessonsPerPeriod);
  const until = (d: Date) => new Date(d.getTime() + bonus * 86_400_000);
  const up = existing
    ? await tx.userProduct.update({
        where: { id: existing.id },
        data: {
          validUntil: until(period.validUntil),
          lessonsLeft: existing.lessonsLeft + product.lessonsPerPeriod,
          pricePaid: paid.price,
          promoCode: paid.promoCode,
          provider: paid.provider,
        },
      })
    : await tx.userProduct.create({
        data: {
          userId,
          productId,
          trackSlug: trackSlug ?? null,
          periodStart: now,
          validUntil: until(new Date(now.getTime() + PERIOD_DAYS * 86_400_000)),
          lessonsLeft: product.lessonsPerPeriod,
          pricePaid: paid.price,
          promoCode: paid.promoCode,
          provider: paid.provider,
        },
      });
  if (bonus) await tx.profile.update({ where: { userId }, data: { bonusDays: 0 } });
  if (paid.promoCode && paid.promoCode !== INVITE_CODE)
    await tx.promoCode.updateMany({
      where: { code: paid.promoCode },
      data: { uses: { increment: 1 } },
    });
  if (firstPaid && profile?.referredById)
    await rewardInviter(tx, profile.referredById, userId, now);
  await syncTier(userId, tx);
  return up;
}

/** The inviter's free days: added to their active paid plan, or kept for their next one. */
async function rewardInviter(
  tx: Prisma.TransactionClient,
  inviterId: string,
  friendId: string,
  now: Date,
) {
  const done = await tx.referralReward.findUnique({ where: { referredId: friendId } });
  if (done) return;
  await tx.referralReward.create({
    data: { referrerId: inviterId, referredId: friendId, days: REFERRAL_DAYS },
  });
  const plan = await tx.userProduct.findFirst({
    where: {
      userId: inviterId,
      status: 'active',
      validUntil: { gt: now },
      product: { price: { gt: 0 } },
    },
    orderBy: { validUntil: 'desc' },
  });
  if (plan)
    await tx.userProduct.update({
      where: { id: plan.id },
      data: { validUntil: new Date(plan.validUntil.getTime() + REFERRAL_DAYS * 86_400_000) },
    });
  else
    await tx.profile.update({
      where: { userId: inviterId },
      data: { bonusDays: { increment: REFERRAL_DAYS } },
    });
}

/** Plan requests waiting for payment confirmation (admin). */
export function pendingPurchases() {
  return db.userProduct.findMany({
    where: { status: 'pending' },
    include: {
      product: true,
      user: { select: { email: true, username: true, profile: { select: { displayName: true } } } },
    },
    orderBy: { createdAt: 'asc' },
    take: 200,
  });
}

/** Admin confirmed the payment: the request becomes an active period (extending an active one). */
export async function confirmPurchase(id: string) {
  return db.$transaction(async (tx) => {
    const req = await tx.userProduct.findFirst({
      where: { id, status: 'pending' },
      include: { product: true },
    });
    // paid online or confirmed by someone else a moment ago: nothing to do twice
    if (!req || !(await tx.userProduct.deleteMany({ where: { id, status: 'pending' } })).count)
      return null;
    return grantIn(tx, req.userId, req.product, req.trackSlug, {
      price: req.pricePaid ?? req.product.price,
      promoCode: req.promoCode,
      provider: 'manual',
    });
  });
}

/** The buyer changes their mind about an unpaid order (or wants to enter a promo code). */
export async function withdrawRequest(userId: string, id: string) {
  await db.userProduct.updateMany({
    where: { id, userId, status: 'pending' },
    data: { status: 'rejected' },
  });
}

export async function rejectPurchase(id: string) {
  await db.userProduct.updateMany({
    where: { id, status: 'pending' },
    data: { status: 'rejected' },
  });
}

/** A student's open requests (shown as "awaiting payment confirmation"). */
export function myPendingPurchases(userId: string) {
  return db.userProduct.findMany({
    where: { userId, status: 'pending' },
    include: { product: true },
  });
}

export async function cancelSubscription(userId: string, userProductId: string) {
  await db.userProduct.updateMany({
    where: { id: userProductId, userId, status: 'active' },
    data: { status: 'cancelled' },
  });
  await syncTier(userId);
}

export interface ProductInput {
  slug: string;
  order: number;
  title: { uz: string; ru: string; en: string };
  description: { uz: string; ru: string; en: string };
  mode: string;
  tier: PlanTier;
  programs: string[];
  lessonsPerPeriod: number;
  groupSizeMax: number | null;
  price: number;
  active: boolean;
}

export function saveProduct(id: string | null, d: ProductInput) {
  return id ? db.product.update({ where: { id }, data: d }) : db.product.create({ data: d });
}
