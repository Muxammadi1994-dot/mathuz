/**
 * Teachers are platform staff (model A): they are paid per lesson they actually held. Pure rules only — the
 * database side is in services/staff.ts.
 *
 * A lesson is
 *   - held      — it has ended, was not cancelled, and attendance shows at least one student present → paid
 *   - unmarked  — it has ended but attendance was not saved yet → not paid until the teacher marks it
 *   - no_show   — attendance saved, nobody came → not paid
 *   - cancelled — cancelled by the teacher (students got the lesson back) → not paid
 *   - upcoming  — not over yet
 * Pay for a held lesson = the teacher's rate for its type + per_student × students present.
 */

export type SlotMode = 'individual' | 'small_group' | 'group';

export type Rate = { individual: number; smallGroup: number; group: number; perStudent: number };

export const NO_RATE: Rate = { individual: 0, smallGroup: 0, group: 0, perStudent: 0 };

export type PaySlot = {
  id: string;
  mode: string;
  startsAt: Date;
  endsAt: Date;
  status: string;
  cancelledAt: Date | null;
  payoutId: string | null;
  attended: number;
  missed: number;
  /** the live lesson room on the platform, if the teacher started one */
  room: { startedAt: Date; endedAt: Date | null } | null;
};

export type LessonState = 'held' | 'unmarked' | 'no_show' | 'cancelled' | 'upcoming';

/**
 * Warnings for the admin:
 *   no_room      — held or due, but no live lesson was started on the platform (taught elsewhere, or not at all)
 *   short        — the live lesson lasted under half of the planned time
 *   late_start   — the live lesson started more than 10 minutes late
 *   late_cancel  — cancelled less than 24 hours before the start
 *   not_marked   — ended over 24 hours ago and attendance is still not saved
 */
export type LessonFlag = 'no_room' | 'short' | 'late_start' | 'late_cancel' | 'not_marked';

const MIN = 60_000;
const DAY = 24 * 60 * MIN;

export function lessonState(s: PaySlot, now: Date): LessonState {
  if (s.status === 'cancelled') return 'cancelled';
  if (s.endsAt.getTime() > now.getTime()) return 'upcoming';
  if (s.attended > 0) return 'held';
  if (s.missed > 0) return 'no_show';
  return 'unmarked';
}

export function rateFor(rate: Rate, mode: string): number {
  if (mode === 'individual') return rate.individual;
  if (mode === 'small_group') return rate.smallGroup;
  return rate.group;
}

/** What a lesson earns (0 unless held). */
export function lessonPay(s: PaySlot, rate: Rate, now: Date): number {
  if (lessonState(s, now) !== 'held') return 0;
  return rateFor(rate, s.mode) + rate.perStudent * s.attended;
}

export function lessonFlags(s: PaySlot, now: Date): LessonFlag[] {
  const state = lessonState(s, now);
  const flags: LessonFlag[] = [];
  if (state === 'cancelled') {
    if (s.cancelledAt && s.startsAt.getTime() - s.cancelledAt.getTime() < DAY)
      flags.push('late_cancel');
    return flags;
  }
  if (state === 'upcoming') return flags;
  if (!s.room) flags.push('no_room');
  else {
    const planned = s.endsAt.getTime() - s.startsAt.getTime();
    // a room never ended counts until the planned end (the teacher forgot to press "End")
    const end = (s.room.endedAt ?? s.endsAt).getTime();
    if (end - s.room.startedAt.getTime() < planned / 2) flags.push('short');
    if (s.room.startedAt.getTime() - s.startsAt.getTime() > 10 * MIN) flags.push('late_start');
  }
  if (state === 'unmarked' && now.getTime() - s.endsAt.getTime() > DAY) flags.push('not_marked');
  return flags;
}

export type StatementRow = PaySlot & {
  state: LessonState;
  pay: number;
  flags: LessonFlag[];
  paid: boolean;
};

export type Statement = {
  rows: StatementRow[];
  counts: Record<LessonState, number>;
  /** students present over all held lessons */
  studentLessons: number;
  /** pay for every held lesson of the period */
  earned: number;
  /** of that, already covered by a payout */
  paid: number;
  /** held, not yet paid: what a payout now would cover */
  due: number;
  dueLessons: string[];
  flagged: number;
};

export function statement(slots: PaySlot[], rate: Rate, now: Date): Statement {
  const counts: Record<LessonState, number> = {
    held: 0,
    unmarked: 0,
    no_show: 0,
    cancelled: 0,
    upcoming: 0,
  };
  const rows = slots
    .slice()
    .sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime())
    .map((s) => {
      const state = lessonState(s, now);
      counts[state]++;
      return {
        ...s,
        state,
        pay: lessonPay(s, rate, now),
        flags: lessonFlags(s, now),
        paid: !!s.payoutId,
      };
    });
  const held = rows.filter((r) => r.state === 'held');
  const unpaid = held.filter((r) => !r.paid);
  return {
    rows,
    counts,
    studentLessons: held.reduce((n, r) => n + r.attended, 0),
    earned: held.reduce((n, r) => n + r.pay, 0),
    paid: held.filter((r) => r.paid).reduce((n, r) => n + r.pay, 0),
    due: unpaid.reduce((n, r) => n + r.pay, 0),
    dueLessons: unpaid.map((r) => r.id),
    flagged: rows.filter((r) => r.flags.length > 0).length,
  };
}

/** Tashkent is UTC+5 all year (no daylight saving). */
const TASHKENT_OFFSET = 5 * 60 * MIN;

export function isPeriod(p: string): boolean {
  return /^\d{4}-(0[1-9]|1[0-2])$/.test(p);
}

/** The month a moment belongs to in Tashkent, "YYYY-MM". */
export function periodOf(d: Date): string {
  return new Date(d.getTime() + TASHKENT_OFFSET).toISOString().slice(0, 7);
}

/** [start, end) of a "YYYY-MM" month in Tashkent, as UTC instants. */
function ym(period: string): [number, number] {
  return [Number(period.slice(0, 4)), Number(period.slice(5, 7))];
}

export function periodRange(period: string): { from: Date; to: Date } {
  const [y, m] = ym(period);
  return {
    from: new Date(Date.UTC(y, m - 1, 1) - TASHKENT_OFFSET),
    to: new Date(Date.UTC(y, m, 1) - TASHKENT_OFFSET),
  };
}

/** The month before a "YYYY-MM" period. */
export function previousPeriod(period: string): string {
  const [y, m] = ym(period);
  return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, '0')}`;
}

/** The month after a "YYYY-MM" period. */
export function nextPeriod(period: string): string {
  const [y, m] = ym(period);
  return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`;
}
