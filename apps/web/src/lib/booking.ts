/**
 * Subscription & live-lesson rules (SPEC-3 §4), pure and unit-tested: which product a booking uses, when a slot can
 * be booked or cancelled, refunds, period renewal and teacher-schedule overlaps.
 */
export const MODES = ['self', 'ai', 'group', 'small_group', 'individual'] as const;
export type Mode = (typeof MODES)[number];
export const SLOT_MODES = ['individual', 'small_group', 'group'] as const;
export type SlotMode = (typeof SLOT_MODES)[number];

/** Free cancellation (lesson credit returned) up to this many hours before the start. */
export const CANCEL_REFUND_HOURS = 12;
/** Booking closes this many minutes before the start. */
export const BOOKING_CLOSES_MIN = 30;
export const PERIOD_DAYS = 30;
export const SMALL_GROUP = { min: 3, max: 6 };

export interface Entitlement {
  id: string;
  mode: string;
  programs: string[];
  lessonsLeft: number;
  validUntil: Date;
  status: string;
}

export interface SlotInfo {
  mode: string;
  startsAt: Date;
  endsAt: Date;
  capacity: number;
  trackSlug: string | null;
  status: string;
  booked: number;
}

export type BookError =
  | 'closed'
  | 'full'
  | 'cancelled'
  | 'no_product'
  | 'no_lessons'
  | 'already_booked';

const covers = (e: Entitlement, track: string | null) =>
  !track || e.programs.length === 0 || e.programs.includes(track);

/** The subscription a booking is charged to (the one expiring first), or why booking is not possible. */
export function chooseEntitlement(
  slot: SlotInfo,
  ents: Entitlement[],
  now: Date,
  alreadyBooked = false,
): { ok: true; entitlementId: string } | { ok: false; error: BookError } {
  if (slot.status !== 'open') return { ok: false, error: 'cancelled' };
  if (alreadyBooked) return { ok: false, error: 'already_booked' };
  if (slot.startsAt.getTime() - now.getTime() < BOOKING_CLOSES_MIN * 60_000)
    return { ok: false, error: 'closed' };
  if (slot.booked >= slot.capacity) return { ok: false, error: 'full' };
  const usable = ents.filter(
    (e) =>
      e.status === 'active' &&
      // the lesson must take place while the subscription is valid
      e.validUntil.getTime() >= slot.startsAt.getTime() &&
      e.mode === slot.mode &&
      covers(e, slot.trackSlug),
  );
  if (!usable.length) return { ok: false, error: 'no_product' };
  const withLessons = usable.filter((e) => e.lessonsLeft > 0);
  if (!withLessons.length) return { ok: false, error: 'no_lessons' };
  withLessons.sort((a, b) => a.validUntil.getTime() - b.validUntil.getTime());
  return { ok: true, entitlementId: withLessons[0]!.id };
}

/** Cancelling: allowed until the start; the lesson credit is returned only if early enough. */
export function cancellation(startsAt: Date, now: Date): { allowed: boolean; refund: boolean } {
  const ms = startsAt.getTime() - now.getTime();
  return { allowed: ms > 0, refund: ms >= CANCEL_REFUND_HOURS * 3_600_000 };
}

/** Renewal: a new 30-day period with the product's lesson allowance (unused lessons do not carry over). */
export function renew(validUntil: Date, now: Date, lessonsPerPeriod: number) {
  const start = validUntil.getTime() > now.getTime() ? validUntil : now;
  return {
    periodStart: start,
    validUntil: new Date(start.getTime() + PERIOD_DAYS * 86_400_000),
    lessonsLeft: lessonsPerPeriod,
  };
}

/** A teacher cannot have two lessons at the same time. */
export function overlaps(
  a: { startsAt: Date; endsAt: Date },
  others: { startsAt: Date; endsAt: Date; status?: string }[],
): boolean {
  return others.some(
    (o) =>
      o.status !== 'cancelled' &&
      a.startsAt.getTime() < o.endsAt.getTime() &&
      o.startsAt.getTime() < a.endsAt.getTime(),
  );
}

/** Capacity rules per lesson type. */
export function normalizeCapacity(mode: SlotMode, capacity: number, groupSize = 30): number {
  if (mode === 'individual') return 1;
  if (mode === 'small_group')
    return Math.max(
      SMALL_GROUP.min,
      Math.min(SMALL_GROUP.max, Math.round(capacity) || SMALL_GROUP.max),
    );
  return Math.max(1, groupSize);
}
