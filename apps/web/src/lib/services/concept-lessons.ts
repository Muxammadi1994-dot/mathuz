import 'server-only';
import type { Prisma } from '@prisma/client';
import { getAiProvider, stageLessonSchema, type EngineInput, type Locale } from '@mathuz/ai';
import { exemplarFor } from '@mathuz/ai/golden';
import { db } from '../db';
import { AiLimitError, assertWithinLimit } from '../ai/usage';
import { effectiveTier, planPolicy } from '../plans';
import { loc, locList } from '../utils';
import { enqueueAndStart } from '../jobs/queue';
import { topicSkills } from './curriculum';
import {
  LESSON_JOB,
  lessonJobKey,
  teaserOf,
  writeLesson,
  type BoardLesson,
  type StageResolution,
} from './lesson-engine';
import { registerStageResolver } from './stage';

/**
 * One board lesson per concept (SPEC: a chapter is taught in several lessons, one key idea each — the chapter's
 * own lesson stays as its overview). Written by the lesson engine from the concept's theory, worked examples
 * and the knowledge base, with the closest golden lesson as the style model.
 */
export async function conceptEngineInput(skillId: string, locale: Locale): Promise<EngineInput> {
  const s = await db.skill.findUniqueOrThrow({
    where: { id: skillId },
    include: {
      topic: { include: { unit: { include: { track: true } } } },
      requires: { include: { from: { select: { title: true } } } },
    },
  });
  const [items, siblings] = await Promise.all([
    db.kbItem.findMany({ where: { skillId, status: 'published' } }),
    s.topicId ? topicSkills(s.topicId) : Promise.resolve([]),
  ]);
  const i = siblings.findIndex((x) => x.id === skillId);
  const examples = (
    (s.examples as { problem: unknown; steps: unknown; answer: string }[] | null) ?? []
  )
    .map((e) => `${loc(e.problem, locale)}\n${locList(e.steps, locale).join('\n')}\n= ${e.answer}`)
    .join('\n\n');
  const theory = items
    .filter((x) => x.type === 'theory' || x.type === 'example')
    .map((x) => loc(x.content, locale))
    .join('\n');
  const method = items
    .filter((x) => x.type === 'method' || x.type === 'strategy' || x.type === 'pitfall')
    .map((x) => loc(x.content, locale))
    .join('\n');
  const chapter = s.topic ? loc(s.topic.title, locale) : '';
  const place =
    i >= 0 && siblings.length > 1
      ? `This is lesson ${i + 1} of ${siblings.length} in the chapter "${chapter}". ` +
        (i > 0
          ? `Earlier lessons: ${siblings
              .slice(0, i)
              .map((x) => loc(x.title, locale))
              .join('; ')}. `
          : '') +
        (i < siblings.length - 1
          ? `Next: ${loc(siblings[i + 1]!.title, locale)}. Teach ONLY this lesson's concept, in depth.`
          : 'Teach ONLY this concept, in depth, then connect the chapter together.')
      : '';
  return {
    locale,
    depth: 'full',
    exemplar: exemplarFor({ locale, grade: s.gradeFrom, topicId: s.topicId ?? undefined }),
    topic: loc(s.title, locale),
    program: s.topic ? `${loc(s.topic.unit.track.title, locale)} — ${chapter}` : undefined,
    grade: s.gradeFrom,
    objectives: [loc(s.title, locale)],
    prerequisites: [...new Set(s.requires.map((e) => loc(e.from.title, locale)))],
    sourceText:
      `## ${loc(s.title, locale)}\n${s.theory ? loc(s.theory, locale) : ''}\n${theory}\n${examples}`.trim() ||
      undefined,
    methodNotes: [place, method].filter(Boolean).join('\n') || undefined,
  };
}

export async function runConceptLessonJob(
  payload: { skillId: string; locale: Locale; userId?: string | null },
  jobId: string,
) {
  const input = await conceptEngineInput(payload.skillId, payload.locale);
  const lesson = await writeLesson(input, payload.userId ?? null, async (pr) => {
    await db.job.update({ where: { id: jobId }, data: { result: pr as Prisma.InputJsonValue } });
  });
  const mock = getAiProvider().isMock;
  const data = { contentJson: lesson as unknown as Prisma.InputJsonValue, mock };
  await db.conceptLesson.upsert({
    where: { skillId_locale: { skillId: payload.skillId, locale: payload.locale } },
    update: data,
    create: { skillId: payload.skillId, locale: payload.locale, ...data },
  });
  return { segments: lesson.segments?.length ?? 0, steps: lesson.steps.length };
}

async function stored(skillId: string, locale: Locale): Promise<BoardLesson | null> {
  const hit = await db.conceptLesson.findUnique({ where: { skillId_locale: { skillId, locale } } });
  if (!hit || (hit.mock && !getAiProvider().isMock)) return null;
  return stageLessonSchema.safeParse(hit.contentJson).success
    ? (hit.contentJson as unknown as BoardLesson)
    : null;
}

function runningJob(skillId: string, locale: string) {
  return db.job.findFirst({
    where: {
      type: LESSON_JOB,
      AND: [
        { payload: { path: ['skillId'], equals: skillId } },
        { payload: { path: ['locale'], equals: locale } },
      ],
    },
    orderBy: { createdAt: 'desc' },
  });
}

/** A concept lesson for a student: paid plans get it (written on first visit), free plans its first part. */
export async function resolveConceptStage(
  skillId: string,
  locale: Locale,
  user: { id: string; role: string },
): Promise<StageResolution> {
  const sub = await db.subscription.findUnique({ where: { userId: user.id } });
  const paid = user.role === 'admin' || planPolicy(effectiveTier(sub)).lessonLevel !== 'basic';
  const lesson = await stored(skillId, locale);
  if (!paid)
    return lesson
      ? {
          state: 'ready',
          lesson: teaserOf(lesson),
          depth: 'full',
          banner: 'teaser',
          teaserTier: 'plus',
        }
      : { state: 'locked', reason: 'plan' };
  if (lesson) return { state: 'ready', lesson, depth: 'full' };
  const job = await runningJob(skillId, locale);
  if (job && (job.status === 'queued' || job.status === 'running'))
    return { state: 'preparing', progress: (job.result as never) ?? null };
  if (job?.status === 'failed' && Date.now() - job.createdAt.getTime() < 10 * 60_000)
    return { state: 'failed', error: user.role === 'admin' ? job.error : null };
  try {
    await assertWithinLimit(user.id, 'generate');
  } catch (e) {
    if (e instanceof AiLimitError) return { state: 'locked', reason: e.reason };
    throw e;
  }
  await enqueueAndStart(
    LESSON_JOB,
    { skillId, locale, userId: user.id },
    { createdBy: user.id, dedupeKey: lessonJobKey.concept(skillId, locale) },
  );
  return { state: 'preparing', progress: null };
}

/** Which concepts of a topic already have a lesson in this language (for the chapter's lesson list). */
export async function conceptLessonsReady(skillIds: string[], locale: string) {
  const rows = await db.conceptLesson.findMany({
    where: { skillId: { in: skillIds }, locale },
    select: { skillId: true, mock: true },
  });
  const mock = getAiProvider().isMock;
  return new Set(rows.filter((r) => !r.mock || mock).map((r) => r.skillId));
}

// questions during the lesson, detours and homework use the stored lesson
registerStageResolver('concept', (id, locale) => stored(id, locale));
