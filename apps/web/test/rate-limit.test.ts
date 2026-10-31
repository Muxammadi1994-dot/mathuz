import { describe, expect, it } from 'vitest';
import { rateLimit } from '@/lib/rate-limit';

describe('rateLimit', () => {
  it('allows up to the limit within a window, then resets', () => {
    const k = `t${Math.random()}`;
    expect([1, 2, 3].map(() => rateLimit(k, 2, 1000, 0))).toEqual([true, true, false]);
    expect(rateLimit(k, 2, 1000, 1001)).toBe(true);
  });
});
