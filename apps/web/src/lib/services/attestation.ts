import 'server-only';
import type { Prisma } from '@prisma/client';
import { ATT_SESSIONS, ATT_SKILLS } from '@mathuz/content';
import { db } from '../db';
import type { SkillState } from '../attestation';
import { PUBLISHED } from './practice';

const PAST = /^past:(.+)$/;
export const sessionsOf = (tags: string[]) =>
  tags.flatMap((t) => {
    const m = PAST.exec(t);
    return m ? [m[1]!] : [];
  });
export const questionNo = (tags: string[]) =>
  Number(tags.find((t) => t.startsWith('no:'))?.slice(3) ?? 0);

/** The question belongs to this session's own paper (its number is a number of that paper). */
export const isHome = (id: string, session: string) => id.startsWith(`att-${session}-`);

const pastWhere = {
  id: { startsWith: 'att-' },
  source: 'manual',
  skillId: { in: ATT_SKILLS.map((s) => s.id) },
  reviewStatus: { in: [...PUBLISHED] },
} satisfies Prisma.QuestionWhereInput;

/** Past questions of the archive and their number per session and skill. */
export async function pastCounts() {
  const past = (
    await db.question.findMany({
      where: pastWhere,
      select: { id: true, skillId: true, tags: true },
    })
  )
    .map((q) => ({ id: q.id, skillId: q.skillId, sessions: sessionsOf(q.tags) }))
    .filter((q) => q.sessions.length);
  /** skill → session → number of questions */
  const bySkill: Record<string, Record<string, number>> = {};
  for (const q of past)
    for (const s of q.sessions) {
      const row = (bySkill[q.skillId] ??= {});
      row[s] = (row[s] ?? 0) + 1;
    }
  return { past, bySkill, total: past.length };
}

/** Past questions per session and skill, and how many of them the user has solved. */
export async function archiveOverview(userId: string) {
  const { past, bySkill, total } = await pastCounts();
  const solved = new Set(
    (
      await db.attempt.findMany({
        where: { userId, correct: true, questionId: { in: past.map((q) => q.id) } },
        select: { questionId: true },
        distinct: ['questionId'],
      })
    ).map((a) => a.questionId),
  );
  const sessions = ATT_SESSIONS.map((s) => {
    const qs = past.filter((q) => q.sessions.includes(s.id));
    return { ...s, count: qs.length, solved: qs.filter((q) => solved.has(q.id)).length };
  }).filter((s) => s.count > 0);
  return { sessions, bySkill, total, solved: solved.size };
}

export async function attestationMastery(userId: string): Promise<Record<string, SkillState>> {
  const rows = await db.skillMastery.findMany({
    where: { userId, skillId: { in: ATT_SKILLS.map((s) => s.id) } },
    select: { skillId: true, pKnown: true, attempts: true },
  });
  return Object.fromEntries(rows.map((r) => [r.skillId, r]));
}

export const PER_PAGE = 10;

/** One page of the archive: a session (or all of them) and optionally one topic, in the order of the paper. */
export async function archivePage(opts: { session?: string; skillId?: string; page: number }) {
  const all = (
    await db.question.findMany({
      where: {
        ...pastWhere,
        ...(opts.skillId ? { skillId: opts.skillId } : {}),
        ...(opts.session ? { tags: { has: `past:${opts.session}` } } : {}),
      },
      select: { id: true, tags: true, skillId: true },
    })
  ).filter((q) => sessionsOf(q.tags).length);
  const rank = new Map(ATT_SESSIONS.map((s, i) => [s.id, i]));
  // the paper's own questions first, then those of other sessions that were repeated in it
  const key = (q: { id: string; tags: string[] }) =>
    (rank.get(opts.session ?? sessionsOf(q.tags)[0]!) ?? 99) * 10_000 +
    (opts.session && !isHome(q.id, opts.session) ? 1000 : 0) +
    questionNo(q.tags);
  all.sort((a, b) => key(a) - key(b) || a.id.localeCompare(b.id));
  const pages = Math.max(1, Math.ceil(all.length / PER_PAGE));
  const page = Math.min(Math.max(1, opts.page), pages);
  const ids = all.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((q) => q.id);
  const found = new Map(
    (await db.question.findMany({ where: { id: { in: ids } } })).map((q) => [q.id, q]),
  );
  const skills: Record<string, number> = {};
  if (!opts.skillId) for (const q of all) skills[q.skillId] = (skills[q.skillId] ?? 0) + 1;
  return {
    total: all.length,
    pages,
    page,
    skills,
    questions: ids.map((id) => found.get(id)!),
    sessionsOf,
  };
}

/** Finished attestation mocks, newest first. */
export async function attestationResults(userId: string) {
  return db.mockTestResult.findMany({
    where: { userId, finishedAt: { not: null }, mockTest: { trackSlug: 'attestatsiya' } },
    orderBy: { finishedAt: 'desc' },
    take: 5,
    select: { id: true, rawScore: true, finishedAt: true },
  });
}
