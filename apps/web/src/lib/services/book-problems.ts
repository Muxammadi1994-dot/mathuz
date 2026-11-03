import 'server-only';
import {
  getAiProvider,
  mockBookProblems,
  solveBookProblems,
  type BookProblem,
  type Locale,
} from '@mathuz/ai';
import { db } from '../db';
import { env } from '../env';
import { recordUsage } from '../ai/usage';

interface PlanLesson {
  title: string;
  pageFrom: number;
  pageTo: number;
}

/** Pages are solved a few at a time: each call stays small enough for careful, complete solutions. */
const PAGES_PER_CALL = 3;

export function bookPlanLessons(plan: unknown): PlanLesson[] {
  return ((plan as { lessons?: PlanLesson[] } | null)?.lessons ?? []).slice(0, 300);
}

/**
 * Re-computes a numeric answer with the SymPy verifier.
 * true/false — it agrees or not; null — not checkable (no number, no verifier, expression not understood).
 */
export async function checkNumeric(verify: string, numeric: string): Promise<boolean | null> {
  const url = env().VERIFIER_URL;
  if (!url || !verify.trim() || !numeric.trim()) return null;
  try {
    const r = await fetch(`${url}/verify`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ verify: verify.slice(0, 300), expected: numeric, tolerance: 1e-3 }),
      signal: AbortSignal.timeout(5000),
    });
    if (!r.ok) return null;
    return ((await r.json()) as { match: boolean }).match;
  } catch {
    return null;
  }
}

const clean = (p: BookProblem): BookProblem => ({
  ...p,
  label: p.label.trim().slice(0, 40),
  statement: p.statement.trim().slice(0, 4000),
  choices: p.choices.map((c) => c.trim().slice(0, 400)).slice(0, 8),
  steps: p.steps
    .map((s) => s.trim().slice(0, 2000))
    .filter(Boolean)
    .slice(0, 40),
  answer: p.answer.trim().slice(0, 400),
});

/**
 * Finds and solves every exercise of one plan lesson (book section) and stores the worked solutions.
 * Numeric answers are re-computed by SymPy; rejected ones are re-solved once with the checker's note.
 * Idempotent: the section's previous solutions are replaced.
 */
export async function solveBookLesson(bookId: string, lessonIdx: number, userId?: string | null) {
  const book = await db.book.findUniqueOrThrow({ where: { id: bookId } });
  const lesson = bookPlanLessons(book.plan)[lessonIdx];
  if (!lesson) throw new Error('no_such_lesson');
  const locale = (['uz', 'ru', 'en'].includes(book.locale) ? book.locale : 'uz') as Locale;
  const pages = await db.bookPage.findMany({
    where: { bookId, pageNo: { gte: lesson.pageFrom, lte: lesson.pageTo } },
    orderBy: { pageNo: 'asc' },
  });
  const ai = getAiProvider();
  const solved: (BookProblem & { verified: boolean | null })[] = [];
  for (let i = 0; i < pages.length; i += PAGES_PER_CALL) {
    const text = pages
      .slice(i, i + PAGES_PER_CALL)
      .map((p) => `[${p.pageNo}] ${p.text}`)
      .join('\n');
    if (!text.trim()) continue;
    const input = {
      bookTitle: book.title,
      grade: book.grade,
      locale,
      lessonTitle: lesson.title,
      pages: text,
    };
    const res = await solveBookProblems(ai, input, () => mockBookProblems(input));
    await recordUsage(userId ?? null, res.usage);
    let batch = await Promise.all(
      res.data.problems.map(async (p) => ({
        ...clean(p),
        verified: await checkNumeric(p.verify, p.numeric),
      })),
    );
    const rejected = batch.filter((p) => p.verified === false);
    if (rejected.length) {
      const again = await solveBookProblems(
        ai,
        {
          ...input,
          fixNotes: rejected.map(
            (p) =>
              `exercise ${p.label}: your answer ${p.numeric} does not match the SymPy computation of "${p.verify}"`,
          ),
        },
        () => mockBookProblems(input),
      );
      await recordUsage(userId ?? null, again.usage);
      const fixed = new Map<string, BookProblem & { verified: boolean | null }>();
      for (const p of again.data.problems) {
        if (!rejected.some((r) => r.label === p.label.trim())) continue;
        const v = await checkNumeric(p.verify, p.numeric);
        if (v !== false) fixed.set(p.label.trim(), { ...clean(p), verified: v });
      }
      batch = batch.map((p) => fixed.get(p.label) ?? p);
    }
    solved.push(...batch);
  }
  const pageNos = new Set(pages.map((p) => p.pageNo));
  await db.$transaction([
    db.bookProblem.deleteMany({ where: { bookId, lessonIdx } }),
    db.bookProblem.createMany({
      data: solved.map((p, order) => ({
        bookId,
        lessonIdx,
        pageNo: pageNos.has(p.page) ? p.page : lesson.pageFrom,
        order,
        label: p.label,
        statement: p.statement,
        choices: p.choices,
        steps: p.steps,
        answer: p.answer,
        verify: p.verify.slice(0, 300),
        verified: p.verified,
        locale,
      })),
    }),
  ]);
  return {
    problems: solved.length,
    verified: solved.filter((p) => p.verified).length,
    rejected: solved.filter((p) => p.verified === false).length,
  };
}

/** Counts per book section, for the admin page. */
export async function bookProblemStats(bookId: string) {
  const rows = await db.bookProblem.groupBy({
    by: ['lessonIdx', 'verified'],
    where: { bookId },
    _count: { _all: true },
  });
  const total = rows.reduce((a, r) => a + r._count._all, 0);
  const verified = rows.filter((r) => r.verified).reduce((a, r) => a + r._count._all, 0);
  const rejected = rows.filter((r) => r.verified === false).reduce((a, r) => a + r._count._all, 0);
  const sections = new Set(rows.map((r) => r.lessonIdx)).size;
  return { total, verified, rejected, sections };
}

/** Worked solutions for the pages of a course lesson (a course made from a book). */
export async function courseLessonProblems(lessonId: string) {
  const l = await db.courseLesson.findUnique({
    where: { id: lessonId },
    include: { course: { select: { bookId: true } } },
  });
  if (!l?.course.bookId || l.pageFrom == null || l.pageTo == null) return [];
  return db.bookProblem.findMany({
    where: { bookId: l.course.bookId, pageNo: { gte: l.pageFrom, lte: l.pageTo } },
    orderBy: [{ lessonIdx: 'asc' }, { order: 'asc' }],
  });
}
