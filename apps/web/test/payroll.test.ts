import { describe, expect, it } from 'vitest';
import {
  isPeriod,
  lessonFlags,
  lessonPay,
  lessonState,
  periodOf,
  periodRange,
  previousPeriod,
  statement,
  type PaySlot,
  type Rate,
} from '../src/lib/payroll';

const now = new Date('2026-11-20T12:00:00Z');
const rate: Rate = { individual: 100_000, smallGroup: 150_000, group: 200_000, perStudent: 10_000 };

function slot(p: Partial<PaySlot> = {}): PaySlot {
  const startsAt = p.startsAt ?? new Date('2026-11-19T10:00:00Z');
  return {
    id: 's1',
    mode: 'individual',
    startsAt,
    endsAt: new Date(startsAt.getTime() + 60 * 60_000),
    status: 'open',
    cancelledAt: null,
    payoutId: null,
    attended: 0,
    missed: 0,
    room: { startedAt: startsAt, endedAt: new Date(startsAt.getTime() + 60 * 60_000) },
    ...p,
  };
}

describe('lesson state', () => {
  it('held only with at least one student present', () => {
    expect(lessonState(slot({ attended: 1 }), now)).toBe('held');
    expect(lessonState(slot({ missed: 3 }), now)).toBe('no_show');
    expect(lessonState(slot(), now)).toBe('unmarked');
    expect(lessonState(slot({ status: 'cancelled', attended: 2 }), now)).toBe('cancelled');
    expect(
      lessonState(slot({ startsAt: new Date('2026-11-20T11:30:00Z'), attended: 1 }), now),
    ).toBe('upcoming');
  });
});

describe('pay', () => {
  it('rate for the lesson type + per student present', () => {
    expect(lessonPay(slot({ attended: 1 }), rate, now)).toBe(110_000);
    expect(lessonPay(slot({ mode: 'small_group', attended: 4, missed: 2 }), rate, now)).toBe(
      190_000,
    );
    expect(lessonPay(slot({ mode: 'group', attended: 12 }), rate, now)).toBe(320_000);
  });
  it('nothing for lessons that were not held', () => {
    expect(lessonPay(slot(), rate, now)).toBe(0);
    expect(lessonPay(slot({ missed: 1 }), rate, now)).toBe(0);
    expect(lessonPay(slot({ status: 'cancelled', attended: 1 }), rate, now)).toBe(0);
  });
});

describe('flags', () => {
  it('no live room on the platform', () => {
    expect(lessonFlags(slot({ attended: 1, room: null }), now)).toEqual(['no_room']);
  });
  it('short and late live lessons', () => {
    const s = slot({ attended: 1 });
    const late = new Date(s.startsAt.getTime() + 25 * 60_000);
    expect(
      lessonFlags(
        { ...s, room: { startedAt: late, endedAt: new Date(late.getTime() + 20 * 60_000) } },
        now,
      ),
    ).toEqual(['short', 'late_start']);
    // a room never ended counts until the planned end
    expect(lessonFlags({ ...s, room: { startedAt: s.startsAt, endedAt: null } }, now)).toEqual([]);
  });
  it('late cancellation and attendance not saved after a day', () => {
    const startsAt = new Date('2026-11-25T10:00:00Z');
    expect(
      lessonFlags(
        slot({ startsAt, status: 'cancelled', cancelledAt: new Date('2026-11-25T02:00:00Z') }),
        now,
      ),
    ).toEqual(['late_cancel']);
    expect(
      lessonFlags(
        slot({ startsAt, status: 'cancelled', cancelledAt: new Date('2026-11-20T02:00:00Z') }),
        now,
      ),
    ).toEqual([]);
    expect(lessonFlags(slot({ startsAt: new Date('2026-11-18T09:00:00Z') }), now)).toEqual([
      'not_marked',
    ]);
    // ended an hour ago: not flagged yet
    expect(lessonFlags(slot({ startsAt: new Date('2026-11-20T10:00:00Z') }), now)).toEqual([]);
  });
});

describe('statement', () => {
  it('earned, paid and due over a month', () => {
    const st = statement(
      [
        slot({ id: 'a', attended: 1 }),
        slot({ id: 'b', attended: 2, payoutId: 'p1', startsAt: new Date('2026-11-05T10:00:00Z') }),
        slot({ id: 'c', missed: 1 }),
        slot({ id: 'd' }),
        slot({ id: 'e', status: 'cancelled' }),
        slot({ id: 'f', startsAt: new Date('2026-11-28T10:00:00Z') }),
      ],
      rate,
      now,
    );
    expect(st.counts).toEqual({ held: 2, unmarked: 1, no_show: 1, cancelled: 1, upcoming: 1 });
    expect(st.earned).toBe(110_000 + 120_000);
    expect(st.paid).toBe(120_000);
    expect(st.due).toBe(110_000);
    expect(st.dueLessons).toEqual(['a']);
    expect(st.studentLessons).toBe(3);
    expect(st.rows.map((r) => r.id)[0]).toBe('b');
  });
});

describe('periods (Tashkent, UTC+5)', () => {
  it('month boundaries', () => {
    expect(periodOf(new Date('2026-11-30T19:30:00Z'))).toBe('2026-12');
    expect(periodOf(new Date('2026-11-30T18:59:00Z'))).toBe('2026-11');
    const r = periodRange('2026-12');
    expect(r.from.toISOString()).toBe('2026-11-30T19:00:00.000Z');
    expect(r.to.toISOString()).toBe('2026-12-31T19:00:00.000Z');
    expect(previousPeriod('2027-01')).toBe('2026-12');
    expect(previousPeriod('2026-11')).toBe('2026-10');
    expect(isPeriod('2026-11')).toBe(true);
    expect(isPeriod('2026-13')).toBe(false);
  });
});
