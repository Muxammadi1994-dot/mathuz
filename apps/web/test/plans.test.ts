import { describe, expect, it } from 'vitest';
import { PLAN_POLICY, levelAllowed, tierForLevel } from '@/lib/plans';

const PRICE_USD = { plus: 99_000 / 12_700, pro: 449_000 / 12_700 };

describe('plan economics', () => {
  it('the free plan uses no live AI and never writes lessons', () => {
    expect(PLAN_POLICY.free).toMatchObject({
      aiRequestsPerDay: 0,
      aiUsdPerMonth: 0,
      newLessonsPerMonth: 0,
      lessonLevel: 'basic',
    });
  });
  it("a paid plan's AI allowance stays well below its price", () => {
    expect(PLAN_POLICY.plus.aiUsdPerMonth).toBeLessThan(PRICE_USD.plus * 0.3);
    expect(PLAN_POLICY.pro.aiUsdPerMonth).toBeLessThan(PRICE_USD.pro * 0.3);
  });
  it('lesson levels follow the plan', () => {
    expect(levelAllowed('basic', 'full')).toBe(false);
    expect(levelAllowed('full', 'full')).toBe(true);
    expect(levelAllowed('deep', 'full')).toBe(true);
    expect(tierForLevel('deep')).toBe('pro');
    expect(tierForLevel('full')).toBe('plus');
  });
});
