import { describe, expect, it } from 'vitest';
import { cancellation, chooseEntitlement, normalizeCapacity, overlaps, renew } from '@/lib/booking';

const now = new Date('2026-11-01T10:00:00Z');
const h = (n: number) => new Date(now.getTime() + n * 3_600_000);
const slot = (o: Partial<Parameters<typeof chooseEntitlement>[0]> = {}) => ({
  mode: 'individual',
  startsAt: h(24),
  endsAt: h(25),
  capacity: 1,
  trackSlug: 'ege-profil',
  status: 'open',
  booked: 0,
  ...o,
});
const ent = (o: Partial<Parameters<typeof chooseEntitlement>[1][number]> = {}) => ({
  id: 'e1',
  mode: 'individual',
  programs: [],
  lessonsLeft: 4,
  validUntil: h(24 * 20),
  status: 'active',
  ...o,
});

describe('booking rules', () => {
  it('charges a matching subscription with lessons left, the one expiring first', () => {
    expect(chooseEntitlement(slot(), [ent()], now)).toEqual({ ok: true, entitlementId: 'e1' });
    expect(
      chooseEntitlement(slot(), [ent(), ent({ id: 'e2', validUntil: h(24 * 5) })], now),
    ).toEqual({ ok: true, entitlementId: 'e2' });
  });

  it('explains why booking is not possible', () => {
    expect(chooseEntitlement(slot(), [], now)).toEqual({ ok: false, error: 'no_product' });
    expect(chooseEntitlement(slot(), [ent({ mode: 'small_group' })], now).ok).toBe(false);
    expect(chooseEntitlement(slot(), [ent({ programs: ['sat'] })], now)).toEqual({
      ok: false,
      error: 'no_product',
    });
    expect(chooseEntitlement(slot(), [ent({ lessonsLeft: 0 })], now)).toEqual({
      ok: false,
      error: 'no_lessons',
    });
    expect(chooseEntitlement(slot({ booked: 1 }), [ent()], now)).toEqual({
      ok: false,
      error: 'full',
    });
    expect(chooseEntitlement(slot({ startsAt: h(0.25) }), [ent()], now)).toEqual({
      ok: false,
      error: 'closed',
    });
    expect(chooseEntitlement(slot(), [ent()], now, true)).toEqual({
      ok: false,
      error: 'already_booked',
    });
    expect(chooseEntitlement(slot(), [ent({ validUntil: h(-1) })], now)).toEqual({
      ok: false,
      error: 'no_product',
    });
  });

  it('refunds early cancellations only', () => {
    expect(cancellation(h(13), now)).toEqual({ allowed: true, refund: true });
    expect(cancellation(h(2), now)).toEqual({ allowed: true, refund: false });
    expect(cancellation(h(-1), now).allowed).toBe(false);
  });

  it('renews periods, detects overlaps and normalizes capacity', () => {
    const r = renew(h(24), now, 8);
    expect(r.lessonsLeft).toBe(8);
    expect(r.validUntil.getTime() - h(24).getTime()).toBe(30 * 86_400_000);
    expect(renew(h(-48), now, 8).periodStart).toEqual(now);
    expect(overlaps({ startsAt: h(1), endsAt: h(2) }, [{ startsAt: h(1.5), endsAt: h(3) }])).toBe(
      true,
    );
    expect(overlaps({ startsAt: h(1), endsAt: h(2) }, [{ startsAt: h(2), endsAt: h(3) }])).toBe(
      false,
    );
    expect(
      overlaps({ startsAt: h(1), endsAt: h(2) }, [
        { startsAt: h(1), endsAt: h(2), status: 'cancelled' },
      ]),
    ).toBe(false);
    expect(normalizeCapacity('individual', 5)).toBe(1);
    expect(normalizeCapacity('small_group', 10)).toBe(6);
    expect(normalizeCapacity('small_group', 1)).toBe(3);
  });
});
