import 'server-only';
import { db } from '../db';
import { createAccount } from '../auth/session';
import { enroll } from './path';
import { MASTERY_THRESHOLD } from '../mastery';

/** Parent (or teacher) creates a child account: no email, username + password, linked to the parent. */
export async function createChildAccount(
  parentId: string,
  input: {
    displayName: string;
    username: string;
    password: string;
    birthYear: number;
    grade?: number;
    locale: string;
    trackSlug: string;
  },
) {
  const child = await createAccount(
    {
      username: input.username,
      password: input.password,
      displayName: input.displayName,
      role: 'student',
      locale: input.locale,
      birthYear: input.birthYear,
      grade: input.grade,
    },
    { startSession: false },
  );
  await db.profile.update({
    where: { userId: child.id },
    data: { trackSlug: input.trackSlug, goal: input.trackSlug, onboarded: true },
  });
  await db.parentChild.create({ data: { parentId, childId: child.id } });
  // the programme the parent chose is the child's goal (no "choose your goal" step left to do)
  await enroll(child.id, input.trackSlug, { grade: input.grade });
  return child;
}

export async function listChildren(parentId: string) {
  const links = await db.parentChild.findMany({
    where: { parentId },
    include: { child: { include: { profile: true } } },
  });
  return links.map((l) => l.child);
}

export async function isParentOf(parentId: string, childId: string) {
  return !!(await db.parentChild.findUnique({
    where: { parentId_childId: { parentId, childId } },
  }));
}

export interface WeeklyReport {
  name: string;
  from: Date;
  to: Date;
  questions: number;
  accuracy: number;
  minutes: number;
  activeDays: number;
  xp: number;
  streak: number;
  masteredSkills: number;
  latestMock: number | null;
  strongest: { title: unknown; accuracy: number }[];
  weakest: { title: unknown; accuracy: number }[];
  /** AI lessons finished this week */
  lessons: number;
  /** homework submitted this week / still open */
  homeworkDone: number;
  homeworkOpen: number;
  /** lesson parts or problems the child has not understood yet (titles) */
  unclear: string[];
}

/** Summary of the last `days` days for parents (SPEC 6: haftalik hisobot; 30 days for the monthly one). */
export async function weeklyReport(
  childId: string,
  now = new Date(),
  days = 7,
): Promise<WeeklyReport> {
  const from = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
  const [lessons, homeworkDone, homeworkOpen, unclear] = await Promise.all([
    db.stageProgress.count({
      where: { userId: childId, completed: true, updatedAt: { gte: from } },
    }),
    db.assignmentSubmission.count({ where: { userId: childId, submittedAt: { gte: from } } }),
    db.assignment.count({
      where: {
        OR: [{ group: { members: { some: { userId: childId } } } }, { assigneeId: childId }],
        submissions: { none: { userId: childId } },
      },
    }),
    db.learningNote.findMany({
      where: { userId: childId, resolved: false },
      orderBy: { createdAt: 'desc' },
      take: 5,
      select: { title: true },
    }),
  ]);
  const [profile, attempts, mastered, mock] = await Promise.all([
    db.profile.findUniqueOrThrow({ where: { userId: childId } }),
    db.attempt.findMany({
      where: { userId: childId, createdAt: { gte: from, lte: now } },
      select: {
        correct: true,
        durationMs: true,
        createdAt: true,
        question: { select: { skillId: true, skill: { select: { title: true } } } },
      },
    }),
    db.skillMastery.count({ where: { userId: childId, pKnown: { gte: MASTERY_THRESHOLD } } }),
    db.mockTestResult.findFirst({
      where: { userId: childId, finishedAt: { not: null } },
      orderBy: { finishedAt: 'desc' },
    }),
  ]);
  const bySkill = new Map<string, { title: unknown; c: number; n: number }>();
  for (const a of attempts) {
    const s = bySkill.get(a.question.skillId) ?? { title: a.question.skill.title, c: 0, n: 0 };
    s.n++;
    if (a.correct) s.c++;
    bySkill.set(a.question.skillId, s);
  }
  const skills = [...bySkill.values()]
    .filter((s) => s.n >= 2)
    .map((s) => ({ title: s.title, accuracy: s.c / s.n }));
  const correct = attempts.filter((a) => a.correct).length;
  return {
    name: profile.displayName,
    from,
    to: now,
    questions: attempts.length,
    accuracy: attempts.length ? correct / attempts.length : 0,
    // time from attempts that recorded duration, capped at 5 min per question
    minutes: Math.round(
      attempts.reduce((m, a) => m + Math.min(a.durationMs ?? 60_000, 300_000), 0) / 60_000,
    ),
    activeDays: new Set(attempts.map((a) => a.createdAt.toISOString().slice(0, 10))).size,
    xp: profile.xp,
    streak: profile.streak,
    masteredSkills: mastered,
    latestMock: mock?.scaledScore ?? null,
    strongest: [...skills].sort((a, b) => b.accuracy - a.accuracy).slice(0, 3),
    weakest: [...skills].sort((a, b) => a.accuracy - b.accuracy).slice(0, 3),
    lessons,
    homeworkDone,
    homeworkOpen,
    unclear: [...new Set(unclear.map((n) => n.title))],
  };
}
