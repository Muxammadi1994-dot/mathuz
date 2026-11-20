import 'server-only';
import type { Prisma, PlanTier } from '@prisma/client';
import {
  assembleLesson,
  getAiProvider,
  mockLessonPlan,
  mockLessonSegment,
  planLesson,
  stageLessonSchema,
  writeSegment,
  type EngineInput,
  type LessonDepth,
  type LessonSegment,
  type Locale,
  type StageLesson,
} from '@mathuz/ai';
import { exemplarFor } from '@mathuz/ai/golden';
import { db } from '../db';
import { AiLimitError, assertWithinLimit, recordUsage, type AiLimitReason } from '../ai/usage';
import { checkSegment } from '../lesson/check';
import { rejectedFacts } from '../verify-numeric';
import { planPolicy, type LessonLevel, effectiveTier } from '../plans';
import { loc, locList } from '../utils';
import { topicSkills } from './curriculum';
import { enqueueAndStart } from '../jobs/queue';
import { mapLimit } from '../concurrency';

export { mapLimit };

export const LESSON_JOB = 'lesson.write';

/** Dedupe keys of lesson-writing jobs: one active generation per lesson (several first viewers start one job). */
export const lessonJobKey = {
  topic: (topicId: string, locale: string, depth: string) =>
    `${LESSON_JOB}:topic:${topicId}:${locale}:${depth}`,
  course: (lessonId: string, locale: string) => `${LESSON_JOB}:course:${lessonId}:${locale}`,
  concept: (skillId: string, locale: string) => `${LESSON_JOB}:concept:${skillId}:${locale}`,
};

export type BoardLesson = StageLesson & {
  segments?: { id: string; kind: string; title: string; firstStep: number }[];
  depth?: LessonDepth;
  objectives?: string[];
  issues?: string[];
};

const DEPTHS: LessonDepth[] = ['deep', 'full'];
export const boardLevel = (depth: LessonDepth) =>
  `board-${depth}${getAiProvider().isMock ? '~mock' : ''}`;

/** What the engine needs about a curriculum topic: its concepts, their theory/examples, grade, prerequisites. */
export async function topicEngineInput(
  topicId: string,
  locale: Locale,
  depth: LessonDepth,
): Promise<EngineInput> {
  const topic = await db.topic.findUniqueOrThrow({
    where: { id: topicId },
    include: { unit: { include: { track: true } } },
  });
  const skills = await topicSkills(topicId);
  const ids = skills.map((s) => s.id);
  const [items, edges] = await Promise.all([
    db.kbItem.findMany({ where: { skillId: { in: ids }, status: 'published' } }),
    db.skillEdge.findMany({
      where: { toId: { in: ids } },
      include: { from: { select: { title: true } } },
    }),
  ]);
  const source = skills
    .map((s) => {
      const ex = (
        (s.examples as { problem: unknown; steps: unknown; answer: string }[] | null) ?? []
      )
        .map(
          (e) => `${loc(e.problem, locale)}\n${locList(e.steps, locale).join('\n')}\n= ${e.answer}`,
        )
        .join('\n\n');
      const extra = items
        .filter((i) => i.skillId === s.id && (i.type === 'theory' || i.type === 'example'))
        .map((i) => loc(i.content, locale))
        .join('\n');
      return `## ${loc(s.title, locale)}\n${s.theory ? loc(s.theory, locale) : ''}\n${extra}\n${ex}`;
    })
    .join('\n\n');
  const method = items
    .filter((i) => i.type === 'method' || i.type === 'strategy')
    .map((i) => loc(i.content, locale))
    .join('\n');
  const grades = skills.map((s) => s.gradeFrom).filter((g): g is number => g != null);
  const grade = grades.length ? Math.min(...grades) : null;
  return {
    locale,
    depth,
    exemplar: exemplarFor({ locale, grade, topicId }),
    topic: loc(topic.title, locale),
    program: loc(topic.unit.track.title, locale),
    grade,
    objectives: skills.map((s) => loc(s.title, locale)),
    prerequisites: [
      ...new Set(
        edges.filter((e) => !ids.includes(e.fromId)).map((e) => loc(e.from.title, locale)),
      ),
    ],
    sourceText: source.trim() || undefined,
    methodNotes: method || undefined,
  };
}

type Progress = (p: { phase: 'plan' | 'segments'; done: number; total: number }) => Promise<void>;

/** Plan → write every segment → check → one repair → assemble. Usage is billed to `userId`. */
/** How many lesson segments are written at the same time (API rate limits allow a few). */
const LESSON_CONCURRENCY = Math.max(1, Number(process.env.LESSON_CONCURRENCY ?? 3) || 3);

export async function writeLesson(
  input: EngineInput,
  userId: string | null,
  progress?: Progress,
): Promise<BoardLesson> {
  const ai = getAiProvider();
  await progress?.({ phase: 'plan', done: 0, total: 1 });
  const p = await planLesson(ai, input, () => mockLessonPlan(input));
  await recordUsage(userId, p.usage);
  const plan = p.data;
  // Segments depend only on the plan (titles of earlier ones), so they are written in parallel.
  const total = plan.segments.length;
  let done = 0;
  await progress?.({ phase: 'segments', done, total });
  const written = await mapLimit(plan.segments, LESSON_CONCURRENCY, async (segment, i) => {
    const before = plan.segments.slice(0, i).map((s) => s.title);
    const args = { input, plan, segment, before };
    let r = await writeSegment(ai, args, () => mockLessonSegment(args));
    await recordUsage(userId, r.usage);
    // form (LaTeX, board, checks) and maths (SymPy re-computes every stated number)
    const review = async (seg: LessonSegment) => [
      ...checkSegment(seg),
      ...(await rejectedFacts(seg.facts)),
    ];
    let issues = await review(r.data);
    if (issues.length) {
      r = await writeSegment(ai, { ...args, fixNotes: issues.slice(0, 15) }, () =>
        mockLessonSegment(args),
      );
      await recordUsage(userId, r.usage);
      issues = await review(r.data);
    }
    await progress?.({ phase: 'segments', done: ++done, total });
    return { data: r.data, issues: issues.map((x) => `${segment.id}: ${x}`) };
  });
  const segments: LessonSegment[] = written.map((w) => w.data);
  const allIssues = written.flatMap((w) => w.issues);
  await progress?.({ phase: 'segments', done: plan.segments.length, total: plan.segments.length });
  return {
    ...assembleLesson(plan, segments, input.depth),
    issues: allIssues.length ? allIssues : undefined,
  };
}

/** Background job: writes a topic's board lesson and stores it for everyone. */
export async function runTopicLessonJob(
  payload: { topicId: string; locale: Locale; depth: LessonDepth; userId?: string | null },
  jobId: string,
) {
  const input = await topicEngineInput(payload.topicId, payload.locale, payload.depth);
  const lesson = await writeLesson(input, payload.userId ?? null, async (pr) => {
    await db.job.update({ where: { id: jobId }, data: { result: pr as Prisma.InputJsonValue } });
  });
  const level = boardLevel(payload.depth);
  await db.lesson.upsert({
    where: {
      topicId_locale_level_variant: {
        topicId: payload.topicId,
        locale: payload.locale,
        level,
        variant: 0,
      },
    },
    update: { contentJson: lesson as unknown as Prisma.InputJsonValue },
    create: {
      topicId: payload.topicId,
      locale: payload.locale,
      level,
      variant: 0,
      contentJson: lesson as unknown as Prisma.InputJsonValue,
    },
  });
  return {
    segments: lesson.segments?.length ?? 0,
    steps: lesson.steps.length,
    issues: lesson.issues?.length ?? 0,
  };
}

async function storedLessons(topicId: string, locale: Locale) {
  // golden lessons are stored without the demo suffix, so they are served in every mode
  const levels = [...new Set(DEPTHS.flatMap((d) => [boardLevel(d), `board-${d}`]))];
  const rows = await db.lesson.findMany({
    where: { topicId, locale, level: { in: levels }, variant: 0 },
  });
  const isGolden = (r: (typeof rows)[number]) =>
    (r.contentJson as { golden?: boolean } | null)?.golden === true;
  // in demo mode only golden rows may come from the real level
  const usable = rows.filter((r) => DEPTHS.some((d) => boardLevel(d) === r.level) || isGolden(r));
  usable.sort((a, b) => Number(isGolden(a)) - Number(isGolden(b))); // golden last = wins below
  const by = new Map<LessonDepth, { lesson: BoardLesson; showcase: boolean; id: string }>();
  for (const r of usable) {
    const depth = DEPTHS.find((d) => r.level.startsWith(`board-${d}`))!;
    const parsed = stageLessonSchema.safeParse(r.contentJson);
    if (parsed.success)
      by.set(depth, {
        lesson: r.contentJson as unknown as BoardLesson,
        showcase: r.showcase,
        id: r.id,
      });
  }
  return by;
}

function runningJob(topicId: string, locale: string, depth: LessonDepth) {
  return db.job.findFirst({
    where: {
      type: LESSON_JOB,
      AND: [
        { payload: { path: ['topicId'], equals: topicId } },
        { payload: { path: ['locale'], equals: locale } },
        { payload: { path: ['depth'], equals: depth } },
      ],
    },
    orderBy: { createdAt: 'desc' },
  });
}

/** Only the first segment of a lesson (preview for plans that do not include its level). */
export function teaserOf(l: BoardLesson): BoardLesson {
  const segs = l.segments ?? [];
  const end = segs[1]?.firstStep ?? Math.min(3, l.steps.length);
  const firstLabel = l.steps[0]?.materialRef;
  const cut = firstLabel
    ? l.materialLatex.indexOf('\\section', l.materialLatex.indexOf(`\\label{${firstLabel}}`))
    : -1;
  return {
    ...l,
    steps: l.steps.slice(0, end),
    materialLatex: cut > 0 ? l.materialLatex.slice(0, cut) : l.materialLatex,
    segments: segs.slice(0, 1),
  };
}

export type StageResolution =
  | {
      state: 'ready';
      lesson: BoardLesson;
      depth: LessonDepth;
      banner?: 'showcase' | 'teaser';
      teaserTier?: PlanTier;
      upgrade?: LessonDepth;
    }
  | { state: 'preparing'; progress: { phase: string; done: number; total: number } | null }
  | { state: 'failed'; error: string | null }
  | { state: 'locked'; reason: AiLimitReason | 'plan' };

const DEPTH_TIER: Record<LessonDepth, PlanTier> = { full: 'plus', deep: 'pro' };

/**
 * Which board lesson a student gets for a topic (SPEC-4 economics): the deepest stored lesson their plan includes;
 * showcase lessons for everyone; otherwise a teaser of a higher level; a missing lesson is written (in the
 * background) when the plan and the budget allow it.
 */
export async function resolveTopicStage(
  topicId: string,
  locale: Locale,
  user: { id: string; role: string },
): Promise<StageResolution> {
  const sub = await db.subscription.findUnique({ where: { userId: user.id } });
  const level: LessonLevel =
    user.role === 'admin' ? 'deep' : planPolicy(effectiveTier(sub)).lessonLevel;
  const stored = await storedLessons(topicId, locale);
  const allowed = DEPTHS.filter((d) => (d === 'deep' ? level === 'deep' : level !== 'basic'));
  const own = allowed.map((d) => [d, stored.get(d)] as const).find(([, v]) => v);
  const higher = DEPTHS.filter((d) => !allowed.includes(d)).map((d) => [d, stored.get(d)] as const);
  const showcase = higher.find(([, v]) => v?.showcase);

  if (allowed.length && allowed[0] && !stored.get(allowed[0])) {
    // the plan's own level is missing: write it (or report progress) unless something lower can be shown meanwhile
    const target = allowed[0];
    const job = await runningJob(topicId, locale, target);
    if (job && (job.status === 'queued' || job.status === 'running'))
      return own
        ? { state: 'ready', lesson: own[1]!.lesson, depth: own[0] }
        : { state: 'preparing', progress: (job.result as never) ?? null };
    if (job?.status === 'failed' && Date.now() - job.createdAt.getTime() < 10 * 60_000 && !own)
      return { state: 'failed', error: user.role === 'admin' ? job.error : null };
    try {
      await assertWithinLimit(user.id, 'generate');
      await enqueueAndStart(
        LESSON_JOB,
        { topicId, locale, depth: target, userId: user.id },
        { createdBy: user.id, dedupeKey: lessonJobKey.topic(topicId, locale, target) },
      );
      if (!own) return { state: 'preparing', progress: null };
    } catch (e) {
      if (!(e instanceof AiLimitError)) throw e;
      if (!own) {
        if (showcase)
          return {
            state: 'ready',
            lesson: showcase[1]!.lesson,
            depth: showcase[0],
            banner: 'showcase',
          };
        return { state: 'locked', reason: e.reason };
      }
    }
  }
  if (own) {
    const up = higher.find(([, v]) => v);
    return { state: 'ready', lesson: own[1]!.lesson, depth: own[0], upgrade: up?.[0] };
  }
  if (showcase)
    return { state: 'ready', lesson: showcase[1]!.lesson, depth: showcase[0], banner: 'showcase' };
  const any = higher.find(([, v]) => v);
  if (any)
    return {
      state: 'ready',
      lesson: teaserOf(any[1]!.lesson),
      depth: any[0],
      banner: 'teaser',
      teaserTier: DEPTH_TIER[any[0]],
    };
  return { state: 'locked', reason: 'plan' };
}

/** The stored board lesson used as context for in-lesson questions (deepest available). */
export async function storedTopicStage(
  topicId: string,
  locale: Locale,
): Promise<BoardLesson | null> {
  const stored = await storedLessons(topicId, locale);
  return stored.get('deep')?.lesson ?? stored.get('full')?.lesson ?? null;
}

/* ---------------- course (book) lessons ---------------- */

export async function courseEngineInput(lessonId: string, locale: Locale): Promise<EngineInput> {
  const lesson = await db.courseLesson.findUniqueOrThrow({
    where: { id: lessonId },
    include: { course: { include: { book: true } } },
  });
  const previous = await db.courseLesson.findMany({
    where: { courseId: lesson.courseId, order: { lt: lesson.order } },
    orderBy: { order: 'desc' },
    take: 4,
    select: { title: true },
  });
  const { bookSource } = await import('./courses');
  return {
    locale,
    depth: 'full',
    topic: lesson.title,
    program: lesson.course.title,
    grade: lesson.course.book?.grade ?? null,
    exemplar: exemplarFor({ locale, grade: lesson.course.book?.grade ?? null }),
    objectives: lesson.objectives,
    prerequisites: previous.map((p) => p.title).reverse(),
    sourceText: lesson.course.bookId
      ? await bookSource(lesson.course.bookId, lesson.pageFrom, lesson.pageTo)
      : undefined,
    methodNotes:
      [
        lesson.course.bookId &&
          'This lesson follows the textbook: keep its definitions, notation, order and exercise numbering; refer to the pages ("in the textbook, page …").',
        ...(
          await db.kbItem.findMany({
            where: { skillId: { in: lesson.skillIds }, type: 'method', status: 'published' },
            take: 10,
          })
        ).map((i) => loc(i.content, locale)),
      ]
        .filter(Boolean)
        .join('\n') || undefined,
  };
}

export async function runCourseLessonJob(
  payload: { lessonId: string; locale: Locale; userId?: string | null },
  jobId: string,
) {
  const input = await courseEngineInput(payload.lessonId, payload.locale);
  const lesson = await writeLesson(input, payload.userId ?? null, async (pr) => {
    await db.job.update({ where: { id: jobId }, data: { result: pr as Prisma.InputJsonValue } });
  });
  const mock = getAiProvider().isMock;
  await db.courseLessonContent.upsert({
    where: { lessonId_locale: { lessonId: payload.lessonId, locale: payload.locale } },
    update: { contentJson: lesson as unknown as Prisma.InputJsonValue, mock },
    create: {
      lessonId: payload.lessonId,
      locale: payload.locale,
      contentJson: lesson as unknown as Prisma.InputJsonValue,
      mock,
    },
  });
  return {
    segments: lesson.segments?.length ?? 0,
    steps: lesson.steps.length,
    issues: lesson.issues?.length ?? 0,
  };
}

function runningCourseJob(lessonId: string, locale: string) {
  return db.job.findFirst({
    where: {
      type: LESSON_JOB,
      AND: [
        { payload: { path: ['lessonId'], equals: lessonId } },
        { payload: { path: ['locale'], equals: locale } },
      ],
    },
    orderBy: { createdAt: 'desc' },
  });
}

/**
 * A course lesson for a student: free plans see showcase lessons or the first part; paid plans get the full
 * lesson, written in the background on first visit. Lessons from the old one-shot generator (no segments) are
 * shown meanwhile and rewritten.
 */
export async function resolveCourseStage(
  lessonId: string,
  locale: Locale,
  user: { id: string; role: string },
): Promise<StageResolution> {
  const sub = await db.subscription.findUnique({ where: { userId: user.id } });
  const paid = user.role === 'admin' || planPolicy(effectiveTier(sub)).lessonLevel !== 'basic';
  const hit = await db.courseLessonContent.findUnique({
    where: { lessonId_locale: { lessonId, locale } },
  });
  const mock = getAiProvider().isMock;
  const usable = hit && (!hit.mock || mock) && stageLessonSchema.safeParse(hit.contentJson).success;
  const stored = usable ? (hit.contentJson as unknown as BoardLesson) : null;
  const current = !!stored?.segments?.length;
  if (!paid) {
    if (stored && hit!.showcase)
      return { state: 'ready', lesson: stored, depth: 'full', banner: 'showcase' };
    if (stored)
      return {
        state: 'ready',
        lesson: teaserOf(stored),
        depth: 'full',
        banner: 'teaser',
        teaserTier: 'plus',
      };
    return { state: 'locked', reason: 'plan' };
  }
  if (current) return { state: 'ready', lesson: stored!, depth: 'full' };
  const job = await runningCourseJob(lessonId, locale);
  if (job && (job.status === 'queued' || job.status === 'running'))
    return stored
      ? { state: 'ready', lesson: stored, depth: 'full' }
      : { state: 'preparing', progress: (job.result as never) ?? null };
  if (job?.status === 'failed' && Date.now() - job.createdAt.getTime() < 10 * 60_000 && !stored)
    return { state: 'failed', error: user.role === 'admin' ? job.error : null };
  try {
    await assertWithinLimit(user.id, 'generate');
    await enqueueAndStart(
      LESSON_JOB,
      { lessonId, locale, userId: user.id },
      { createdBy: user.id, dedupeKey: lessonJobKey.course(lessonId, locale) },
    );
  } catch (e) {
    if (!(e instanceof AiLimitError)) throw e;
    if (!stored) return { state: 'locked', reason: e.reason };
  }
  return stored
    ? { state: 'ready', lesson: stored, depth: 'full' }
    : { state: 'preparing', progress: null };
}

/** Admin: queue all lessons of a course (one background job each). */
export async function pregenerateCourse(courseId: string, locale: Locale, adminId: string) {
  const lessons = await db.courseLesson.findMany({
    where: { courseId },
    orderBy: { order: 'asc' },
  });
  for (const l of lessons)
    await enqueueAndStart(
      LESSON_JOB,
      { lessonId: l.id, locale, userId: adminId },
      { createdBy: adminId, dedupeKey: lessonJobKey.course(l.id, locale) },
    );
  return lessons.length;
}

/**
 * Personal adaptation around a shared lesson (SPEC-4 §25): prerequisites of the topic's concepts that this student
 * has practised but not mastered (or failed), so the lesson page can suggest a quick review first.
 */
export async function weakPrerequisites(userId: string, topicId: string, locale: Locale) {
  const ids = (await topicSkills(topicId)).map((s) => s.id);
  const edges = await db.skillEdge.findMany({
    where: { toId: { in: ids }, fromId: { notIn: ids } },
    include: { from: { select: { id: true, title: true, topicId: true, status: true } } },
  });
  if (!edges.length) return [];
  const mastery = await db.skillMastery.findMany({
    where: { userId, skillId: { in: edges.map((e) => e.fromId) } },
  });
  const weak = new Set(
    mastery.filter((m) => m.attempts >= 2 && m.pKnown < 0.6).map((m) => m.skillId),
  );
  const seen = new Set<string>();
  return edges
    .filter(
      (e) =>
        weak.has(e.fromId) &&
        e.from.status === 'published' &&
        !seen.has(e.fromId) &&
        seen.add(e.fromId),
    )
    .slice(0, 3)
    .map((e) => ({ id: e.fromId, title: loc(e.from.title, locale), topicId: e.from.topicId }));
}
