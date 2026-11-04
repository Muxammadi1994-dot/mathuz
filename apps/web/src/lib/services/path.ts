import 'server-only';
import { db } from '../db';
import { buildPath, type PathConcept } from '../path';
import { prerequisiteClosure } from '../kb/graph';
import { trackSkillsOrdered } from './curriculum';

export async function getProgramEnrollment(userId: string, slug: string) {
  return db.programEnrollment.findUnique({
    where: { userId_trackSlug: { userId, trackSlug: slug } },
  });
}

/** Sets the student's goal: one active program at a time (earlier enrolments are kept for history). */
export async function enroll(
  userId: string,
  slug: string,
  opts: { grade?: number | null; examDate?: Date | null; weeklyMinutes?: number } = {},
) {
  const track = await db.track.findFirst({ where: { slug, status: 'published' } });
  if (!track) throw new Error('unknown_program');
  const profile = await db.profile.findUniqueOrThrow({ where: { userId } });
  const grade = opts.grade !== undefined ? opts.grade : (profile.grade ?? track.startGrade ?? null);
  const data = {
    startGrade: grade,
    ...(opts.examDate !== undefined ? { examDate: opts.examDate } : {}),
    ...(opts.weeklyMinutes
      ? { weeklyMinutes: Math.max(30, Math.min(1200, opts.weeklyMinutes)) }
      : {}),
    active: true,
  };
  await db.$transaction([
    db.programEnrollment.updateMany({
      where: { userId, trackSlug: { not: slug } },
      data: { active: false },
    }),
    db.programEnrollment.upsert({
      where: { userId_trackSlug: { userId, trackSlug: slug } },
      update: data,
      create: { userId, trackSlug: slug, ...data },
    }),
    db.profile.update({
      where: { userId },
      data: { trackSlug: slug, ...(grade != null ? { grade } : {}) },
    }),
  ]);
}

/** The student's personal route through a program (with titles and where to learn each concept). */
export async function studentPath(userId: string, slug: string, today = new Date()) {
  const [ordered, mastery, edges, enrollment, profile, track] = await Promise.all([
    trackSkillsOrdered(slug),
    db.skillMastery.findMany({ where: { userId } }),
    db.skillEdge.findMany({ select: { fromId: true, toId: true } }),
    getProgramEnrollment(userId, slug),
    db.profile.findUnique({ where: { userId } }),
    db.track.findUnique({ where: { slug }, select: { kind: true, startGrade: true } }),
  ]);
  const m = new Map(mastery.map((x) => [x.skillId, x]));
  const info = new Map<
    string,
    { title: unknown; topicId: string | null; unitTitle: unknown; ready: boolean }
  >();
  const toConcept = (
    s: {
      id: string;
      gradeFrom: number | null;
      gradeTo: number | null;
      _count: { questions: number };
    },
    order: number,
  ): PathConcept => ({
    id: s.id,
    gradeFrom: s.gradeFrom,
    gradeTo: s.gradeTo,
    order,
    pKnown: m.get(s.id)?.pKnown,
    attempts: m.get(s.id)?.attempts,
    ready: s._count.questions > 0,
  });
  const program = ordered.map((o, i) => {
    info.set(o.skill.id, {
      title: o.skill.title,
      topicId: o.topicId,
      unitTitle: o.unitTitle,
      ready: o.skill._count.questions > 0,
    });
    return toConcept(o.skill, i);
  });
  const outside = [
    ...prerequisiteClosure(
      program.map((p) => p.id),
      edges,
    ),
  ].filter((id) => !info.has(id));
  const extraRows = outside.length
    ? await db.skill.findMany({
        where: { id: { in: outside }, status: 'published' },
        select: {
          id: true,
          title: true,
          topicId: true,
          gradeFrom: true,
          gradeTo: true,
          _count: { select: { questions: true } },
        },
      })
    : [];
  for (const s of extraRows)
    info.set(s.id, {
      title: s.title,
      topicId: s.topicId,
      unitTitle: null,
      ready: s._count.questions > 0,
    });
  const summary = buildPath(program, edges, {
    currentGrade:
      enrollment?.startGrade ?? profile?.grade ?? defaultGrade(track?.kind, track?.startGrade),
    today,
    examDate: enrollment?.examDate,
    weeklyMinutes: enrollment?.weeklyMinutes ?? 150,
    extra: extraRows.map((s) => toConcept(s, 0)),
  });
  return { summary, info, enrollment };
}

/**
 * Grade assumed when the student did not give one: exam programs start where they promise (e.g. "from grade 5"),
 * SAT/GRE/GMAT students are high-school level; school programs start from their first grade. Earlier concepts
 * then count as known until practice or the placement test shows a gap.
 */
export function defaultGrade(kind?: string | null, startGrade?: number | null): number | null {
  if (startGrade != null) return startGrade;
  if (kind === 'international') return 8;
  if (kind === 'exam') return 5;
  return null;
}
