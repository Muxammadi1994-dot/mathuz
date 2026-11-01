import 'server-only';
import type { PlanTier, Prisma } from '@prisma/client';
import { db } from '../db';
import { PERIOD_DAYS, renew, type Entitlement } from '../booking';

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
