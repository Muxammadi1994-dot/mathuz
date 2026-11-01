import 'server-only';
import type { Prisma } from '@prisma/client';
import {
  generateStageLesson,
  getAiProvider,
  mockStageLesson,
  stageLessonSchema,
  type Locale,
  type StageLesson,
} from '@mathuz/ai';
import { db } from '../db';
import { assertWithinLimit, recordUsage } from '../ai/usage';
import { advance, parseTopicList, type PlannedLesson } from '../course-plan';
import { registerStageResolver } from './stage';

export async function createCourse(
  adminId: string,
  input: {
    title: string;
    description?: string;
    locales: string[];
    lessons: PlannedLesson[];
    bookId?: string;
  },
) {
  return db.course.create({
    data: {
      title: input.title.slice(0, 200),
      description: input.description?.slice(0, 2000),
      locales: input.locales,
      bookId: input.bookId,
      createdById: adminId,
      lessons: {
        create: input.lessons.map((l, i) => ({
          order: i,
          title: l.title,
          objectives: l.objectives,
          pageFrom: l.pageFrom,
          pageTo: l.pageTo,
        })),
      },
    },
  });
}

export function createCourseFromTopics(
  adminId: string,
  input: { title: string; description?: string; locales: string[]; topicsText: string },
) {
  return createCourse(adminId, { ...input, lessons: parseTopicList(input.topicsText) });
}

/** Replaces the lesson plan (admin edit). Existing generated content is dropped for changed lessons. */
export async function replacePlan(courseId: string, lessons: PlannedLesson[]) {
  await db.$transaction([
    db.courseLesson.deleteMany({ where: { courseId } }),
    db.courseLesson.createMany({
      data: lessons.map((l, i) => ({
        courseId,
        order: i,
        title: l.title,
        objectives: l.objectives,
        pageFrom: l.pageFrom,
        pageTo: l.pageTo,
      })),
    }),
  ]);
}

export async function getEnrollment(userId: string, courseId: string) {
  return db.courseEnrollment.upsert({
    where: { userId_courseId: { userId, courseId } },
    update: {},
    create: { userId, courseId },
  });
}

/** Persists progress inside a course lesson; called by the stage player after every step. */
export async function saveCourseProgress(
  userId: string,
  lessonId: string,
  step: number,
  completed: boolean,
) {
  const lesson = await db.courseLesson.findUnique({
    where: { id: lessonId },
    include: { course: { include: { _count: { select: { lessons: true } } } } },
  });
  if (!lesson) return;
  const cur = await getEnrollment(userId, lesson.courseId);
  const next = advance(cur, lesson.order, step, completed, lesson.course._count.lessons);
  await db.courseEnrollment.update({
    where: { userId_courseId: { userId, courseId: lesson.courseId } },
    data: next,
  });
}

/** Source text for a book-based lesson: the pages of its range (≈60k chars max). */
async function bookSource(
  bookId: string,
  from?: number | null,
  to?: number | null,
): Promise<string | undefined> {
  if (!from) return undefined;
  const pages = await db.bookPage.findMany({
    where: { bookId, pageNo: { gte: from, lte: to ?? from } },
    orderBy: { pageNo: 'asc' },
  });
  return (
    pages
      .map((p) => `[${p.pageNo}]\n${p.text}`)
      .join('\n\n')
      .slice(0, 60_000) || undefined
  );
}

/**
 * The lesson's material + board script in `locale`, written by the AI once and reused by every student.
 * Earlier lesson titles are passed for continuity ("last time we learned …").
 */
export async function getOrCreateCourseLessonStage(
  lessonId: string,
  locale: Locale,
  userId: string,
): Promise<StageLesson> {
  const ai = getAiProvider();
  const hit = await db.courseLessonContent.findUnique({
    where: { lessonId_locale: { lessonId, locale } },
  });
  if (hit && (hit.mock === ai.isMock || !hit.mock)) return stageLessonSchema.parse(hit.contentJson);
  await assertWithinLimit(userId, 'generate');
  const lesson = await db.courseLesson.findUniqueOrThrow({
    where: { id: lessonId },
    include: { course: true },
  });
  const previous = await db.courseLesson.findMany({
    where: { courseId: lesson.courseId, order: { lt: lesson.order } },
    orderBy: { order: 'desc' },
    take: 3,
    select: { title: true },
  });
  const input = {
    locale,
    topic: lesson.title,
    courseTitle: lesson.course.title,
    objectives: lesson.objectives,
    previous:
      previous
        .map((p) => p.title)
        .reverse()
        .join('; ') || undefined,
    sourceText: lesson.course.bookId
      ? await bookSource(lesson.course.bookId, lesson.pageFrom, lesson.pageTo)
      : undefined,
  };
  const res = await generateStageLesson(ai, input, () => mockStageLesson(input));
  await recordUsage(userId, res.usage);
  await db.courseLessonContent.upsert({
    where: { lessonId_locale: { lessonId, locale } },
    update: { contentJson: res.data as unknown as Prisma.InputJsonValue, mock: ai.isMock },
    create: {
      lessonId,
      locale,
      contentJson: res.data as unknown as Prisma.InputJsonValue,
      mock: ai.isMock,
    },
  });
  return res.data;
}

/** Admin: write all lessons of a course in advance (so students never wait). Returns how many were generated. */
export async function pregenerateCourse(courseId: string, locale: Locale, adminId: string) {
  const lessons = await db.courseLesson.findMany({
    where: { courseId },
    orderBy: { order: 'asc' },
  });
  let n = 0;
  for (const l of lessons) {
    await getOrCreateCourseLessonStage(l.id, locale, adminId);
    n++;
  }
  return n;
}

export async function courseForStudent(userId: string, courseId: string) {
  const course = await db.course.findFirst({
    where: { id: courseId, status: 'published' },
    include: {
      lessons: {
        orderBy: { order: 'asc' },
        select: { id: true, title: true, order: true, objectives: true, skillIds: true },
      },
    },
  });
  if (!course) return null;
  const skills = await db.skill.findMany({
    where: { id: { in: course.lessons.flatMap((l) => l.skillIds) }, status: 'published' },
    select: { id: true, title: true },
  });
  return { course, enrollment: await getEnrollment(userId, courseId), skills };
}

registerStageResolver('course', (id, locale, userId) =>
  getOrCreateCourseLessonStage(id, locale, userId),
);
