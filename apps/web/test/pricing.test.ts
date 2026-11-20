import { describe, expect, it } from 'vitest';
import { discounted, normalizeCode, promoProblem, type PromoRule } from '../src/lib/pricing';

const now = new Date('2026-11-20T10:00:00Z');
const promo = (p: Partial<PromoRule> = {}): PromoRule => ({
  code: 'MAKTAB20',
  percent: 20,
  maxUses: null,
  uses: 0,
  validUntil: null,
  products: [],
  active: true,
  ...p,
});

describe('promo codes', () => {
  it('normalizes what the student typed', () => {
    expect(normalizeCode(' maktab20 ')).toBe('MAKTAB20');
    expect(normalizeCode('a b;c')).toBe('ABC');
  });
  it('checks state, date, uses and product', () => {
    expect(promoProblem(promo(), 'ai', now)).toBeNull();
    expect(promoProblem(null, 'ai', now)).toBe('unknown');
    expect(promoProblem(promo({ active: false }), 'ai', now)).toBe('inactive');
    expect(promoProblem(promo({ validUntil: new Date('2026-11-20T09:00:00Z') }), 'ai', now)).toBe(
      'expired',
    );
    expect(promoProblem(promo({ maxUses: 5, uses: 5 }), 'ai', now)).toBe('used_up');
    expect(promoProblem(promo({ products: ['group'] }), 'ai', now)).toBe('not_for_product');
    expect(promoProblem(promo({ products: ['group'] }), 'group', now)).toBeNull();
  });
  it('discounts to the nearest 100 so‘m', () => {
    expect(discounted(99_000, 20)).toBe(79_200);
    expect(discounted(249_000, 10)).toBe(224_100);
    expect(discounted(899_000, 15)).toBe(764_200);
    expect(discounted(99_000, 100)).toBe(0);
    expect(discounted(99_000, 150)).toBe(0);
  });
});
