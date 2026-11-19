import 'server-only';
import { db } from '../db';
import {
  cancellation,
  chooseEntitlement,
  normalizeCapacity,
  overlaps,
  type BookError,
  type SlotMode,
} from '../booking';
import { activeEntitlements, toEntitlement } from './subscriptions';
import { getTeacherGroup } from './groups';

export class ScheduleError extends Error {
  constructor(
    public code: BookError | 'overlap' | 'forbidden' | 'past' | 'not_allowed' | 'locked',
  ) {
    super(code);
  }
}

const ACTIVE = { not: 'cancelled' };

export async function createSlot(
  teacher: { id: string; role: string },
  d: {
    startsAt: Date;
    minutes: number;
    mode: SlotMode;
    capacity: number;
    trackSlug?: string | null;
    groupId?: string | null;
    topic?: string | null;
  },
) {
  if (d.startsAt.getTime() < Date.now()) throw new ScheduleError('past');
  const endsAt = new Date(d.startsAt.getTime() + Math.max(15, Math.min(240, d.minutes)) * 60_000);
  let groupSize = 30;
  if (d.groupId) {
    const g = await getTeacherGroup(teacher.id, teacher.role, d.groupId);
    if (!g) throw new ScheduleError('forbidden');
    groupSize = await db.groupMember.count({ where: { groupId: g.id } });
  }
  const mine = await db.teacherSlot.findMany({
    where: { teacherId: teacher.id, endsAt: { gt: d.startsAt }, startsAt: { lt: endsAt } },
  });
  if (overlaps({ startsAt: d.startsAt, endsAt }, mine)) throw new ScheduleError('overlap');
  return db.teacherSlot.create({
    data: {
      teacherId: teacher.id,
      startsAt: d.startsAt,
      endsAt,
      mode: d.mode,
      capacity: d.groupId ? Math.max(1, groupSize) : normalizeCapacity(d.mode, d.capacity),
      trackSlug: d.trackSlug || null,
      groupId: d.groupId || null,
      topic: d.topic?.slice(0, 120) || null,
    },
  });
}

/**
 * The teacher's lessons from 6 hours ago on, plus earlier ones (up to 14 days) whose attendance is not saved
 * yet — a lesson is paid only once attendance is marked, so it must stay reachable.
 */
export function teacherSlots(teacherId: string, from = new Date(Date.now() - 6 * 3_600_000)) {
  return db.teacherSlot.findMany({
    where: {
      teacherId,
      OR: [
        { endsAt: { gt: from } },
        {
          endsAt: { gt: new Date(from.getTime() - 14 * 86_400_000) },
          status: { not: 'cancelled' },
          bookings: { none: { status: { in: ['attended', 'missed'] } } },
        },
      ],
    },
    include: {
      bookings: {
        where: { status: ACTIVE },
        include: { student: { select: { id: true, profile: { select: { displayName: true } } } } },
      },
      group: {
        include: {
          members: {
            where: { role: 'student' },
            include: { user: { select: { id: true, profile: { select: { displayName: true } } } } },
          },
        },
      },
      room: true,
    },
    orderBy: { startsAt: 'asc' },
  });
}

/** Bookable lessons (individual / small group / open group classes) and the student's group classes. */
export async function studentSchedule(userId: string, now = new Date()) {
  const [open, groupClasses, mine, ents] = await Promise.all([
    db.teacherSlot.findMany({
      where: { status: 'open', groupId: null, startsAt: { gt: now } },
      include: {
        teacher: { select: { profile: { select: { displayName: true } } } },
        _count: { select: { bookings: { where: { status: ACTIVE } } } },
        bookings: { where: { studentId: userId, status: ACTIVE }, select: { id: true } },
      },
      orderBy: { startsAt: 'asc' },
      take: 100,
    }),
    db.teacherSlot.findMany({
      where: {
        status: 'open',
        endsAt: { gt: now },
        group: { members: { some: { userId } } },
      },
      include: { teacher: { select: { profile: { select: { displayName: true } } } }, room: true },
      orderBy: { startsAt: 'asc' },
    }),
    db.booking.findMany({
      where: {
        studentId: userId,
        status: { in: ['booked', 'attended', 'missed'] },
        slot: { endsAt: { gt: new Date(now.getTime() - 7 * 86_400_000) } },
      },
      include: {
        slot: {
          include: {
            teacher: { select: { profile: { select: { displayName: true } } } },
            room: true,
          },
        },
      },
      orderBy: { slot: { startsAt: 'asc' } },
    }),
    activeEntitlements(userId, now),
  ]);
  const e = ents.map(toEntitlement);
  return {
    entitlements: ents,
    myBookings: mine,
    groupClasses,
    open: open
      .filter((s) => s.bookings.length === 0)
      .map((s) => ({
        ...s,
        check: chooseEntitlement(
          {
            mode: s.mode,
            startsAt: s.startsAt,
            endsAt: s.endsAt,
            capacity: s.capacity,
            trackSlug: s.trackSlug,
            status: s.status,
            booked: s._count.bookings,
          },
          e,
          now,
        ),
      })),
  };
}

/** Books a place; the slot row is locked so the last seat cannot be taken twice. */
export async function bookSlot(userId: string, slotId: string, now = new Date()) {
  const ents = (await activeEntitlements(userId, now)).map(toEntitlement);
  return db.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM teacher_slots WHERE id = ${slotId} FOR UPDATE`;
    const slot = await tx.teacherSlot.findUniqueOrThrow({ where: { id: slotId } });
    if (slot.groupId) throw new ScheduleError('not_allowed');
    const booked = await tx.booking.count({ where: { slotId, status: ACTIVE } });
    const existing = await tx.booking.findUnique({
      where: { slotId_studentId: { slotId, studentId: userId } },
    });
    const r = chooseEntitlement(
      { ...slot, booked },
      ents,
      now,
      !!existing && existing.status !== 'cancelled',
    );
    if (!r.ok) throw new ScheduleError(r.error);
    const dec = await tx.userProduct.updateMany({
      where: { id: r.entitlementId, lessonsLeft: { gt: 0 } },
      data: { lessonsLeft: { decrement: 1 } },
    });
    if (dec.count === 0) throw new ScheduleError('no_lessons');
    return existing
      ? tx.booking.update({
          where: { id: existing.id },
          data: { status: 'booked', userProductId: r.entitlementId },
        })
      : tx.booking.create({ data: { slotId, studentId: userId, userProductId: r.entitlementId } });
  });
}

export async function cancelBooking(userId: string, bookingId: string, now = new Date()) {
  const b = await db.booking.findFirstOrThrow({
    where: { id: bookingId, studentId: userId, status: 'booked' },
    include: { slot: true },
  });
  const c = cancellation(b.slot.startsAt, now);
  if (!c.allowed) throw new ScheduleError('closed');
  await db.$transaction([
    db.booking.update({ where: { id: b.id }, data: { status: 'cancelled' } }),
    ...(c.refund && b.userProductId
      ? [
          db.userProduct.update({
            where: { id: b.userProductId },
            data: { lessonsLeft: { increment: 1 } },
          }),
        ]
      : []),
  ]);
  return c;
}

/** Teacher cancels a lesson: every booked student gets the lesson credit back. */
export async function cancelSlot(teacherId: string, slotId: string) {
  const slot = await db.teacherSlot.findFirstOrThrow({
    where: { id: slotId, teacherId },
    include: { bookings: { where: { status: 'booked' } } },
  });
  // a paid lesson is settled; a lesson already marked as held is not "cancelled" afterwards either
  if (slot.payoutId) throw new ScheduleError('locked');
  await db.$transaction([
    db.teacherSlot.update({
      where: { id: slot.id },
      data: { status: 'cancelled', cancelledAt: new Date() },
    }),
    db.booking.updateMany({ where: { slotId, status: 'booked' }, data: { status: 'cancelled' } }),
    ...slot.bookings
      .filter((b) => b.userProductId)
      .map((b) =>
        db.userProduct.update({
          where: { id: b.userProductId! },
          data: { lessonsLeft: { increment: 1 } },
        }),
      ),
  ]);
}

/** Attendance after (or during) the lesson; group-class members get a record without a booking. */
export async function markAttendance(teacherId: string, slotId: string, present: Set<string>) {
  const slot = await db.teacherSlot.findFirstOrThrow({
    where: { id: slotId, teacherId },
    include: {
      bookings: { where: { status: ACTIVE } },
      group: { include: { members: { where: { role: 'student' } } } },
    },
  });
  if (slot.payoutId) throw new ScheduleError('locked');
  if (slot.status === 'cancelled') throw new ScheduleError('not_allowed');
  const students = new Set([
    ...slot.bookings.map((b) => b.studentId),
    ...(slot.group?.members.map((m) => m.userId) ?? []),
  ]);
  for (const id of students) {
    const status = present.has(id) ? 'attended' : 'missed';
    await db.booking.upsert({
      where: { slotId_studentId: { slotId, studentId: id } },
      update: { status },
      create: { slotId, studentId: id, status },
    });
  }
  return students.size;
}
