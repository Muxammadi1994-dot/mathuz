import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from '@/i18n/navigation';
import { AutoRefresh } from '@/components/ui/auto-refresh';
import { bookConcepts } from '@/lib/services/book-kb';
import { loc } from '@/lib/utils';
import {
  createCourseFromBookAction,
  mapConceptsAction,
  reanalyzeAction,
  solveBookAction,
} from '../actions';
import { bookProblemStats } from '@/lib/services/book-problems';

interface StoredPlan {
  source: 'toc' | 'headings' | 'chunks';
  lessons: { title: string; objectives: string[]; pageFrom: number; pageTo: number }[];
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const book = await db.book.findUnique({ where: { id } });
  if (!book) notFound();
  const t = await getTranslations('books');
  const plan = book.plan as StoredPlan | null;
  const [concepts, running, methods, solved, solving] = await Promise.all([
    bookConcepts(id),
    db.job.count({
      where: {
        type: { in: ['book.ingest', 'book.map_concepts', 'book.methods'] },
        status: { in: ['queued', 'running'] },
        payload: { path: ['bookId'], equals: id },
      },
    }),
    db.kbItem.count({ where: { type: 'method', sourceRef: { startsWith: `book:${id}:` } } }),
    bookProblemStats(id),
    db.job.count({
      where: {
        type: { in: ['book.solve', 'book.solve_all'] },
        status: { in: ['queued', 'running'] },
        payload: { path: ['bookId'], equals: id },
      },
    }),
  ]);
  const ts = await getTranslations('bookSolutions');
  return (
    <div className="space-y-4">
      <AutoRefresh
        active={
          running > 0 || solving > 0 || book.status === 'uploaded' || book.status === 'extracted'
        }
      />
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-bold">{book.title}</h1>
        <Badge
          tone={
            book.status === 'analyzed' ? 'success' : book.status === 'failed' ? 'danger' : 'muted'
          }
          data-testid="book-status"
        >
          {t(`status.${book.status}`)}
        </Badge>
        <span className="text-sm text-muted-foreground">{t('pages', { n: book.pageCount })}</span>
      </div>
      {book.error && <p className="text-danger">{t('error', { error: book.error })}</p>}
      {plan && (
        <Card className="space-y-2">
          <CardTitle className="text-base">{t('plan')}</CardTitle>
          <p className="text-sm text-muted-foreground" data-testid="plan-source">
            {t(`planSource.${plan.source}`)}
          </p>
          <ol className="space-y-1 text-sm" data-testid="book-plan">
            {plan.lessons.map((l, i) => (
              <li key={i} className="flex gap-2">
                <span className="w-8 text-muted-foreground">{i + 1}.</span>
                <span className="flex-1">
                  {l.title}
                  {l.objectives.length > 0 && (
                    <span className="block text-xs text-muted-foreground">
                      {l.objectives.join('; ')}
                    </span>
                  )}
                </span>
                <span className="text-xs text-muted-foreground">
                  {t('pagesRange', { from: l.pageFrom, to: l.pageTo })}
                </span>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap items-end gap-3 pt-2">
            <form
              action={createCourseFromBookAction.bind(null, book.id)}
              className="flex flex-wrap items-center gap-3"
            >
              {(['uz', 'ru', 'en'] as const).map((l) => (
                <label key={l} className="flex items-center gap-1 text-sm">
                  <input type="checkbox" name={`locale_${l}`} defaultChecked={l === book.locale} />{' '}
                  {l.toUpperCase()}
                </label>
              ))}
              <Button type="submit" data-testid="book-create-course">
                {t('createCourse')}
              </Button>
            </form>
            <form action={reanalyzeAction.bind(null, book.id)}>
              <Button type="submit" variant="ghost">
                {t('reanalyze')}
              </Button>
            </form>
          </div>
        </Card>
      )}
      {plan && (
        <Card className="space-y-2" data-testid="book-solutions-card">
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle className="mr-auto text-base">{ts('title')}</CardTitle>
            {solving > 0 && <Badge tone="muted">{ts('solving')}</Badge>}
            <form action={solveBookAction.bind(null, book.id)}>
              <Button type="submit" size="sm" variant="outline" data-testid="book-solve">
                {solved.total ? ts('resolve') : ts('solve')}
              </Button>
            </form>
          </div>
          <p className="text-sm text-muted-foreground">{ts('cardHint')}</p>
          <p className="text-sm" data-testid="book-solved">
            {ts('stats', {
              n: solved.total,
              sections: solved.sections,
              verified: solved.verified,
              rejected: solved.rejected,
            })}
          </p>
          {solved.total > 0 && (
            <Link
              href={`/admin/books/${book.id}/solutions`}
              className="text-sm text-primary underline"
              data-testid="book-solutions-link"
            >
              {ts('open')} →
            </Link>
          )}
        </Card>
      )}
      {plan && (
        <Card className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle className="mr-auto text-base">{t('concepts')}</CardTitle>
            {running > 0 && <Badge tone="muted">{t('mapping')}</Badge>}
            <form action={mapConceptsAction.bind(null, book.id)}>
              <Button type="submit" size="sm" variant="outline" data-testid="book-map">
                {t('mapConcepts')}
              </Button>
            </form>
          </div>
          <p className="text-sm text-muted-foreground">{t('conceptsHint')}</p>
          <p className="text-sm" data-testid="book-methods">
            {t('methods', { n: methods })}
          </p>
          {concepts.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t('noConcepts')}</p>
          ) : (
            <ul className="space-y-1 text-sm" data-testid="book-concepts">
              {concepts.map((c) => (
                <li key={c.skillId} className="flex gap-2">
                  <Link
                    href={`/admin/kb/${c.skillId}`}
                    className="flex-1 text-primary underline-offset-2 hover:underline"
                  >
                    {loc(c.skill.title, locale)}
                  </Link>
                  {c.skill.source === 'book' && <Badge tone="warning">{t('newInBase')}</Badge>}
                  <span className="text-xs text-muted-foreground">
                    {t('pagesRange', { from: c.pageFrom, to: c.pageTo })}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}
    </div>
  );
}
