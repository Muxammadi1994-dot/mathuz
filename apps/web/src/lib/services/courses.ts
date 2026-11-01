import 'server-only';
import { getAiProvider, stageLessonSchema, type Locale, type StageLesson } from '@mathuz/ai';
import { db } from '../db';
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
export async function bookSource(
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

/** The stored board lesson of a course lesson (written by the lesson engine; see lesson-engine.ts). */
export async function storedCourseLessonStage(
  lessonId: string,
  locale: Locale,
): Promise<StageLesson | null> {
  const hit = await db.courseLessonContent.findUnique({
    where: { lessonId_locale: { lessonId, locale } },
  });
  if (!hit || (hit.mock && !getAiProvider().isMock)) return null;
  const parsed = stageLessonSchema.safeParse(hit.contentJson);
  return parsed.success ? (hit.contentJson as unknown as StageLesson) : null;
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

registerStageResolver('course', (id, locale) => storedCourseLessonStage(id, locale));
