import { describe, expect, it } from 'vitest';
import { aiLimitFor, PLAN_LIMITS } from '@/lib/plans';

describe('plan limits', () => {
  it('scales with tier and is unlimited for admins', () => {
    expect(aiLimitFor('free')).toBe(PLAN_LIMITS.free.aiRequestsPerDay);
    expect(aiLimitFor('pro')).toBeGreaterThan(aiLimitFor('plus'));
    expect(aiLimitFor(undefined)).toBe(PLAN_LIMITS.free.aiRequestsPerDay);
    expect(aiLimitFor('free', 'admin')).toBe(Number.POSITIVE_INFINITY);
  });
});
