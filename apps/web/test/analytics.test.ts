import { describe, expect, it } from 'vitest';
import { fillDays, pct } from '../src/lib/services/analytics';

describe('analytics helpers', () => {
  it('fills every day of the span (Tashkent dates), oldest first', () => {
    const now = new Date('2026-11-19T20:30:00Z'); // already 20 Nov in Tashkent
    const days = fillDays([{ d: new Date('2026-11-19T00:00:00Z'), users: 4 }], 3, now);
    expect(days).toEqual([
      { date: '2026-11-18', users: 0 },
      { date: '2026-11-19', users: 4 },
      { date: '2026-11-20', users: 0 },
    ]);
  });
  it('percentages', () => {
    expect(pct(1, 3)).toBe(33);
    expect(pct(5, 0)).toBe(0);
  });
});
