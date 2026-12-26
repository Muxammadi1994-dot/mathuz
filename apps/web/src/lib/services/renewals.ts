import 'server-only';
import type { PlanTier } from '@prisma/client';
import { db } from '../db';

export const DAY_MS = 86_400_000;
/** The site offers to extend a plan this many days before it ends … */
export const NOTICE_DAYS = 3;
/** … and to turn it on again for this many days after. */
export const ENDED_DAYS = 7;

const RANK: Record<PlanTier, number> = { free: 0, plus: 1, pro: 2, center: 3 };

interface PlanRow {
  id: string;
  userId: string;
  productId: string;
  validUntil: Date;
  product: { slug: string; title: unknown; tier: PlanTier; price: number; active: boolean };
}

/** A paid plan that ends soon or has just ended, with nothing else taking its place. */
export interface EndingPlan extends PlanRow {
  ended: boolean;
  /** an unpaid order for the same plan is already open */
  ordered: boolean;
  /** still sold, so one tap can order it again */
  renewable: boolean;
}

/** Picks the plans worth a reminder out of a user's paid plans (pure; tested in test/renewals.test.ts). */
export function pickEnding(rows: PlanRow[], openOrders: Set<string>, now: Date): EndingPlan[] {
  const live = rows.filter((r) => r.validUntil > now);
  const mark = (r: PlanRow, ended: boolean): EndingPlan => ({
    ...r,
    ended,
    ordered: openOrders.has(r.productId),
    renewable: r.product.active,
  });
  const soon = live.filter(
    (r) =>
      r.validUntil.getTime() - now.getTime() <= NOTICE_DAYS * DAY_MS &&
      // a plan at least as good goes on for longer: nothing is lost
      !live.some(
        (o) =>
          o.id !== r.id &&
          o.validUntil > r.validUntil &&
          RANK[o.product.tier] >= RANK[r.product.tier] &&
          o.product.slug !== r.product.slug,
      ),
  );
  if (soon.length || live.length) return soon.map((r) => mark(r, false));
  const last = rows
    .filter((r) => now.getTime() - r.validUntil.getTime() <= ENDED_DAYS * DAY_MS)
    .sort((a, b) => b.validUntil.getTime() - a.validUntil.getTime())[0];
  return last ? [mark(last, true)] : [];
}

/** Plans of these students that end within NOTICE_DAYS or ended within ENDED_DAYS. */
export async function endingPlans(userIds: string[], now = new Date()): Promise<EndingPlan[]> {
  if (!userIds.length) return [];
  const rows = await db.userProduct.findMany({
    where: {
      userId: { in: userIds },
      status: { in: ['active', 'pending'] },
      product: { price: { gt: 0 } },
    },
    include: {
      product: { select: { slug: true, title: true, tier: true, price: true, active: true } },
    },
  });
  return userIds.flatMap((id) => {
    const mine = rows.filter((r) => r.userId === id);
    return pickEnding(
      mine.filter((r) => r.status === 'active'),
      new Set(mine.filter((r) => r.status === 'pending').map((r) => r.productId)),
      now,
    );
  });
}
