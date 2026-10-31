import type { PlanTier } from '@prisma/client';

/** Tariff limits (SPEC 9). Payments are a stub for now; limits are enforced already. */
export const PLAN_LIMITS: Record<
  PlanTier,
  { aiRequestsPerDay: number; mockTestsPerMonth: number }
> = {
  free: { aiRequestsPerDay: 30, mockTestsPerMonth: 1 },
  plus: { aiRequestsPerDay: 200, mockTestsPerMonth: 4 },
  pro: { aiRequestsPerDay: 1000, mockTestsPerMonth: 20 },
  center: { aiRequestsPerDay: 1000, mockTestsPerMonth: 20 },
};

export function aiLimitFor(tier: PlanTier | undefined, role?: string): number {
  if (role === 'admin') return Number.POSITIVE_INFINITY;
  return PLAN_LIMITS[tier ?? 'free'].aiRequestsPerDay;
}
