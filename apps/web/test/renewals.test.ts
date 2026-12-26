import { describe, expect, it, vi } from 'vitest';

vi.mock('../src/lib/db', () => ({ db: {} }));
import { pickEnding } from '../src/lib/services/renewals';

const now = new Date('2026-12-20T10:00:00Z');
const row = (id: string, days: number, slug = 'ai', tier = 'plus', active = true) => ({
  id,
  userId: 'u',
  productId: `p-${slug}`,
  validUntil: new Date(now.getTime() + days * 86_400_000),
  product: { slug, title: {}, tier: tier as never, price: 1, active },
});
const pick = (rows: ReturnType<typeof row>[], orders: string[] = []) =>
  pickEnding(rows, new Set(orders), now).map((p) => [p.id, p.ended]);

describe('plans worth a renewal reminder', () => {
  it('from three days before the end, not earlier', () => {
    expect(pick([row('a', 3.1)])).toEqual([]);
    expect(pick([row('a', 3)])).toEqual([['a', false]]);
    expect(pick([row('a', 0.1)])).toEqual([['a', false]]);
  });
  it('for a week after the end, the latest plan only, and not while another plan is on', () => {
    expect(pick([row('a', -1), row('b', -3)])).toEqual([['a', true]]);
    expect(pick([row('a', -8)])).toEqual([]);
    expect(pick([row('a', -1), row('b', 20, 'group')])).toEqual([]);
  });
  it('is silent when a plan at least as good goes on for longer', () => {
    expect(pick([row('a', 2), row('b', 20, 'group', 'pro')])).toEqual([]);
    expect(pick([row('a', 2, 'group', 'pro'), row('b', 20)])).toEqual([['a', false]]);
  });
  it('knows an open order and a plan no longer sold', () => {
    expect(pickEnding([row('a', 1)], new Set(['p-ai']), now)[0]!.ordered).toBe(true);
    expect(pickEnding([row('a', 1, 'ai', 'plus', false)], new Set(), now)[0]!.renewable).toBe(
      false,
    );
  });
});
