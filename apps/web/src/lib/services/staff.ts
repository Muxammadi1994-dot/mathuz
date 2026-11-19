import 'server-only';
import type { Prisma } from '@prisma/client';
import { db } from '../db';
import { withTeacherPlan } from './groups';
import {
  NO_RATE,
  periodRange,
  statement,
  type PaySlot,
  type Rate,
  type Statement,
} from '../payroll';

/** Staff roles whose work the admin oversees and pays for. */
export const STAFF_ROLES = ['teacher', 'center_admin'] as const;

/**
 * Records what a staff member did. Never throws: a failed log line must not break the teacher's action.
 * Actions: group.create, org.create, assignment.create, slot.create, slot.cancel, attendance.mark,
 * live.start, live.end, record.start, record.stop, staff.approve, staff.suspend, rate.set, payout.create.
 */
export async function logStaff(
  actorId: string,
  action: string,
  target?: string | null,
  meta?: Record<string, unknown>,
) {
  try {
    await db.staffEvent.create({
      data: {
        actorId,
        action,
        target: target ?? null,
        meta: (meta ?? undefined) as Prisma.InputJsonValue | undefined,
      },
    });
  } catch (e) {
    console.error('[staff] log failed:', e instanceof Error ? e.message : e);
  }
}

export async function getRate(teacherId: string): Promise<Rate> {
  const r = await db.teacherRate.findUnique({ where: { teacherId } });
  return r
    ? {
        individual: r.individual,
        smallGroup: r.smallGroup,
        group: r.group,
        perStudent: r.perStudent,
      }
    : NO_RATE;
}

export async function setRate(adminId: string, teacherId: string, rate: Rate) {
  await db.teacherRate.upsert({
    where: { teacherId },
    update: { ...rate, updatedById: adminId },
    create: { teacherId, ...rate, updatedById: adminId },
  });
  await logStaff(adminId, 'rate.set', `user:${teacherId}`, rate);
}

/** A teacher's lessons of a month (Tashkent), with attendance counts and the live room. */
async function slotsOf(
  teacherIds: string[],
  period: string,
): Promise<
  (PaySlot & {
    teacherId: string;
    topic: string | null;
    groupName: string | null;
    booked: number;
  })[]
> {
  const { from, to } = periodRange(period);
  const slots = await db.teacherSlot.findMany({
    where: { teacherId: { in: teacherIds }, startsAt: { gte: from, lt: to } },
    include: {
      bookings: { select: { status: true } },
      room: { select: { startedAt: true, endedAt: true } },
      group: { select: { name: true } },
    },
    orderBy: { startsAt: 'asc' },
  });
  return slots.map((s) => ({
    id: s.id,
    teacherId: s.teacherId,
    mode: s.mode,
    startsAt: s.startsAt,
    endsAt: s.endsAt,
    status: s.status,
    cancelledAt: s.cancelledAt,
    payoutId: s.payoutId,
    attended: s.bookings.filter((b) => b.status === 'attended').length,
    missed: s.bookings.filter((b) => b.status === 'missed').length,
    booked: s.bookings.filter((b) => b.status !== 'cancelled').length,
    room: s.room,
    topic: s.topic,
    groupName: s.group?.name ?? null,
  }));
}

export type TeacherStatement = Omit<Statement, 'rows'> & {
  rate: Rate;
  rows: (Statement['rows'][number] & {
    topic: string | null;
    groupName: string | null;
    booked: number;
  })[];
};

export async function teacherStatement(
  teacherId: string,
  period: string,
  now = new Date(),
): Promise<TeacherStatement> {
  const [rate, slots] = await Promise.all([getRate(teacherId), slotsOf([teacherId], period)]);
  const st = statement(slots, rate, now);
  const extra = new Map(slots.map((s) => [s.id, s]));
  return {
    ...st,
    rate,
    rows: st.rows.map((r) => {
      const x = extra.get(r.id)!;
      return { ...r, topic: x.topic, groupName: x.groupName, booked: x.booked };
    }),
  };
}

/** Every teacher / centre account with the month's numbers — the admin's list. */
export async function teachersOverview(period: string, now = new Date()) {
  const { from, to } = periodRange(period);
  const staff = await db.profile.findMany({
    where: { role: { in: [...STAFF_ROLES] } },
    include: { user: { select: { email: true, username: true, createdAt: true } } },
    orderBy: { displayName: 'asc' },
  });
  const ids = staff.map((p) => p.userId);
  const [rates, slots, groups, homework, aiBatches, lastEvents] = await Promise.all([
    db.teacherRate.findMany({ where: { teacherId: { in: ids } } }),
    slotsOf(ids, period),
    db.group.findMany({
      where: { ownerId: { in: ids } },
      select: { ownerId: true, _count: { select: { members: { where: { role: 'student' } } } } },
    }),
    db.assignment.groupBy({
      by: ['createdById'],
      where: { createdById: { in: ids }, kind: 'group', createdAt: { gte: from, lt: to } },
      _count: { _all: true },
    }),
    db.aiUsage.groupBy({
      by: ['userId'],
      where: {
        userId: { in: ids },
        feature: 'content.generate',
        createdAt: { gte: from, lt: to },
      },
      _count: { _all: true },
    }),
    db.staffEvent.groupBy({
      by: ['actorId'],
      where: { actorId: { in: ids } },
      _max: { createdAt: true },
    }),
  ]);
  return staff.map((p) => {
    const r = rates.find((x) => x.teacherId === p.userId);
    const rate: Rate = r
      ? {
          individual: r.individual,
          smallGroup: r.smallGroup,
          group: r.group,
          perStudent: r.perStudent,
        }
      : NO_RATE;
    const st = statement(
      slots.filter((s) => s.teacherId === p.userId),
      rate,
      now,
    );
    const mine = groups.filter((g) => g.ownerId === p.userId);
    return {
      userId: p.userId,
      name: p.displayName,
      login: p.user.email ?? p.user.username ?? '',
      role: p.role,
      approved: p.approved,
      hasRate: !!r,
      groups: mine.length,
      students: mine.reduce((n, g) => n + g._count.members, 0),
      homework: homework.find((h) => h.createdById === p.userId)?._count._all ?? 0,
      aiBatches: aiBatches.find((a) => a.userId === p.userId)?._count._all ?? 0,
      lastActive: lastEvents.find((e) => e.actorId === p.userId)?._max.createdAt ?? null,
      counts: st.counts,
      studentLessons: st.studentLessons,
      earned: st.earned,
      due: st.due,
      flagged: st.flagged,
    };
  });
}

export class PayoutError extends Error {
  constructor(public code: 'nothing_due') {
    super(code);
  }
}

/**
 * Pays a teacher for the month's held lessons not paid yet: the payout row records the sum, the lessons point
 * to it (then locked: no cancel, no attendance change). Re-running pays only lessons held since.
 */
export async function payTeacher(
  adminId: string,
  teacherId: string,
  period: string,
  note?: string,
  now = new Date(),
) {
  return db.$transaction(async (tx) => {
    // one payout at a time per teacher: lock the teacher's lessons of the month
    const { from, to } = periodRange(period);
    await tx.$queryRaw`SELECT id FROM teacher_slots WHERE teacher_id = ${teacherId} AND starts_at >= ${from} AND starts_at < ${to} FOR UPDATE`;
    const st = await teacherStatement(teacherId, period, now);
    if (!st.dueLessons.length) throw new PayoutError('nothing_due');
    const payout = await tx.teacherPayout.create({
      data: {
        teacherId,
        period,
        amount: st.due,
        lessons: st.dueLessons.length,
        note: note?.slice(0, 200) || null,
        paidById: adminId,
      },
    });
    await tx.teacherSlot.updateMany({
      where: { id: { in: st.dueLessons }, payoutId: null },
      data: { payoutId: payout.id },
    });
    await tx.staffEvent.create({
      data: {
        actorId: adminId,
        action: 'payout.create',
        target: `user:${teacherId}`,
        meta: { period, amount: st.due, lessons: st.dueLessons.length },
      },
    });
    return payout;
  });
}

export function teacherPayouts(teacherId: string) {
  return db.teacherPayout.findMany({ where: { teacherId }, orderBy: { paidAt: 'desc' }, take: 24 });
}

/** What the teacher did, and what admins did about them (approval, rates, payouts). */
export function staffActivity(userId: string, take = 100) {
  return db.staffEvent.findMany({
    where: { OR: [{ actorId: userId }, { target: `user:${userId}` }] },
    orderBy: { createdAt: 'desc' },
    take,
  });
}

/** The teacher's groups with size, homework given and the average homework score. */
export async function teacherGroups(teacherId: string) {
  const groups = await db.group.findMany({
    where: { ownerId: teacherId },
    include: {
      _count: { select: { members: { where: { role: 'student' } } } },
      members: { where: { role: 'student' }, select: { userId: true } },
      assignments: { select: { id: true, submissions: { select: { score: true } } } },
    },
    orderBy: { createdAt: 'desc' },
  });
  const paid = await withTeacherPlan(groups.flatMap((g) => g.members.map((m) => m.userId)));
  return groups.map((g) => {
    const scores = g.assignments.flatMap((a) => a.submissions.map((s) => s.score));
    return {
      id: g.id,
      name: g.name,
      trackSlug: g.trackSlug,
      createdAt: g.createdAt,
      students: g._count.members,
      noPlan: g.members.filter((m) => !paid.has(m.userId)).length,
      homework: g.assignments.length,
      submissions: scores.length,
      avgScore: scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null,
    };
  });
}

/** Admin switches a staff account off (or back on): an unapproved teacher cannot open the teacher pages. */
export async function setStaffApproved(adminId: string, userId: string, approved: boolean) {
  await db.profile.update({ where: { userId }, data: { approved } });
  await logStaff(adminId, approved ? 'staff.approve' : 'staff.suspend', `user:${userId}`);
}
