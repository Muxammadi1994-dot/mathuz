import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { Link } from '@/i18n/navigation';
import { Card, CardTitle } from '@/components/ui/card';
import { AutoRefresh } from '@/components/ui/auto-refresh';
import { BookSolutions } from '@/components/books/book-solutions';
import { bookPlanLessons } from '@/lib/services/book-problems';

/** Admin: every exercise of a book with its worked solution and SymPy check, section by section. */
export default async function BookSolutionsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{ s?: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const book = await db.book.findUnique({ where: { id } });
  if (!book) notFound();
  const t = await getTranslations('bookSolutions');
  const lessons = bookPlanLessons(book.plan);
  const sIdx = Math.max(
    0,
    Math.min(lessons.length - 1, Math.floor(Number((await searchParams).s) || 0)),
  );
  const [counts, problems, running] = await Promise.all([
    db.bookProblem.groupBy({ by: ['lessonIdx'], where: { bookId: id }, _count: { _all: true } }),
    db.bookProblem.findMany({ where: { bookId: id, lessonIdx: sIdx }, orderBy: { order: 'asc' } }),
    db.job.count({
      where: {
        type: { in: ['book.solve', 'book.solve_all'] },
        status: { in: ['queued', 'running'] },
        payload: { path: ['bookId'], equals: id },
      },
    }),
  ]);
  const count = new Map(counts.map((c) => [c.lessonIdx, c._count._all]));
  return (
    <div className="space-y-4">
      <AutoRefresh active={running > 0} />
      <Link href={`/admin/books/${id}`} className="text-sm text-primary underline">
        ← {book.title}
      </Link>
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <div className="grid gap-4 md:grid-cols-[16rem_1fr]">
        <Card className="space-y-1 p-2 text-sm">
          {lessons.map((l, i) => (
            <Link
              key={i}
              href={`/admin/books/${id}/solutions?s=${i}`}
              className={`flex gap-2 rounded px-2 py-1 ${i === sIdx ? 'bg-muted font-semibold' : ''}`}
            >
              <span className="flex-1">
                {i + 1}. {l.title}
              </span>
              <span className="text-muted-foreground">{count.get(i) ?? '—'}</span>
            </Link>
          ))}
        </Card>
        <div className="space-y-2">
          <CardTitle className="text-base">
            {lessons[sIdx]?.title} ·{' '}
            {t('pagesRange', {
              from: lessons[sIdx]?.pageFrom ?? 0,
              to: lessons[sIdx]?.pageTo ?? 0,
            })}
          </CardTitle>
          <BookSolutions problems={problems} showCheck />
        </div>
      </div>
    </div>
  );
}
