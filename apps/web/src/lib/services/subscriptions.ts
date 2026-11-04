import 'server-only';
import type { PlanTier, Prisma } from '@prisma/client';
import { db } from '../db';
import { PERIOD_DAYS, renew, type Entitlement } from '../booking';
import { paymentMode } from '../payments';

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
async function syncTier(userId: string, tx: Prisma.TransactionClient = db) {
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

/**
 * Subscribes (payment stub: activated immediately — Payme/Click plug in here once merchant keys exist).
 * Subscribing again to the same product extends it by a period.
 */
export async function subscribe(userId: string, productId: string, trackSlug?: string | null) {
  const product = await db.product.findFirstOrThrow({ where: { id: productId, active: true } });
  if (trackSlug && product.programs.length && !product.programs.includes(trackSlug))
    throw new Error('program_not_in_product');
  if (paymentMode() !== 'instant') {
    // waits for the admin to confirm the payment (one open request per product)
    const open = await db.userProduct.findFirst({
      where: { userId, productId, status: 'pending' },
    });
    return (
      open ??
      db.userProduct.create({
        data: {
          userId,
          productId,
          trackSlug: trackSlug ?? null,
          status: 'pending',
          validUntil: new Date(),
          provider: 'manual',
        },
      })
    );
  }
  return grant(userId, product, trackSlug ?? null);
}

/** Gives a product for one period (or extends the active one) and updates the AI tier. */
async function grant(
  userId: string,
  product: { id: string; lessonsPerPeriod: number },
  trackSlug: string | null,
) {
  const productId = product.id;
  const now = new Date();
  return db.$transaction(async (tx) => {
    const existing = await tx.userProduct.findFirst({
      where: { userId, productId, status: 'active', validUntil: { gt: now } },
    });
    const period = renew(existing?.validUntil ?? now, now, product.lessonsPerPeriod);
    const up = existing
      ? await tx.userProduct.update({
          where: { id: existing.id },
          data: {
            validUntil: period.validUntil,
            lessonsLeft: existing.lessonsLeft + product.lessonsPerPeriod,
          },
        })
      : await tx.userProduct.create({
          data: {
            userId,
            productId,
            trackSlug: trackSlug ?? null,
            periodStart: now,
            validUntil: new Date(now.getTime() + PERIOD_DAYS * 86_400_000),
            lessonsLeft: product.lessonsPerPeriod,
          },
        });
    await syncTier(userId, tx);
    return up;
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
  const req = await db.userProduct.findFirstOrThrow({
    where: { id, status: 'pending' },
    include: { product: true },
  });
  await db.userProduct.delete({ where: { id } });
  return grant(req.userId, req.product, req.trackSlug);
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
    where: { id: userProductId, userId },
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
