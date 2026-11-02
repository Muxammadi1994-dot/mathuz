import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { loc } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, Td, Th } from '@/components/ui/table';
import { deleteLessonAction, rewriteLessonAction, toggleShowcaseAction } from './actions';

interface Stored {
  steps?: unknown[];
  segments?: unknown[];
  issues?: string[];
}

/** Board lessons written by the AI teacher: review, mark as showcase (open to every plan), rewrite or delete. */
export default async function AdminLessons({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations('adminLessons');
  const rows = await db.lesson.findMany({
    where: { level: { startsWith: 'board-' } },
    include: { topic: { select: { title: true } } },
    orderBy: { createdAt: 'desc' },
    take: 300,
  });
  const fmt = new Intl.DateTimeFormat(locale, { dateStyle: 'short', timeStyle: 'short' });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <p className="text-sm text-muted-foreground">{t('hint')}</p>
      <Card className="overflow-x-auto p-0">
        <Table data-testid="lessons-table">
          <thead>
            <tr>
              <Th>{t('topic')}</Th>
              <Th>{t('level')}</Th>
              <Th>{t('size')}</Th>
              <Th>{t('issues')}</Th>
              <Th>{t('created')}</Th>
              <Th />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const c = r.contentJson as Stored;
              const deep = r.level.startsWith('board-deep');
              return (
                <tr key={r.id} data-testid="lesson-row">
                  <td className="px-3 py-2">
                    <Link
                      href={`/stage/topic/${r.topicId}?lesson=${r.id}`}
                      className="text-primary underline-offset-2 hover:underline"
                    >
                      {loc(r.topic.title, locale)}
                    </Link>{' '}
                    <span className="text-xs text-muted-foreground">{r.locale.toUpperCase()}</span>
                  </td>
                  <Td>
                    <Badge tone={deep ? 'warning' : 'default'}>
                      {deep ? t('deep') : t('full')}
                    </Badge>{' '}
                    {r.showcase && <Badge tone="success">{t('showcase')}</Badge>}{' '}
                    {(c as { golden?: boolean }).golden && (
                      <Badge tone="warning" data-testid="golden-badge">
                        {t('golden')}
                      </Badge>
                    )}
                  </Td>
                  <Td>
                    {t('sizeValue', {
                      segments: c.segments?.length ?? 0,
                      steps: c.steps?.length ?? 0,
                    })}
                  </Td>
                  <Td>
                    {c.issues?.length ? (
                      <span className="text-warning" title={c.issues.join('\n')}>
                        {c.issues.length}
                      </span>
                    ) : (
                      '—'
                    )}
                  </Td>
                  <Td>{fmt.format(r.createdAt)}</Td>
                  <td className="flex flex-wrap gap-1 px-3 py-2">
                    <form action={toggleShowcaseAction.bind(null, r.id)}>
                      <Button
                        size="sm"
                        variant="outline"
                        type="submit"
                        data-testid="toggle-showcase"
                      >
                        {r.showcase ? t('unshowcase') : t('makeShowcase')}
                      </Button>
                    </form>
                    <Button asChild size="sm" variant="ghost">
                      <Link
                        href={`/stage/topic/${r.topicId}?lesson=${r.id}`}
                        data-testid="view-lesson"
                      >
                        {t('view')}
                      </Link>
                    </Button>
                    <Button asChild size="sm" variant="ghost">
                      <Link href={`/admin/lessons/${r.id}`} data-testid="edit-lesson">
                        {t('edit')}
                      </Link>
                    </Button>
                    <form action={rewriteLessonAction.bind(null, r.id)}>
                      <Button size="sm" variant="ghost" type="submit">
                        {t('rewrite')}
                      </Button>
                    </form>
                    <form action={deleteLessonAction.bind(null, r.id)}>
                      <Button size="sm" variant="ghost" type="submit">
                        {t('delete')}
                      </Button>
                    </form>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
        {rows.length === 0 && <p className="p-4 text-sm text-muted-foreground">{t('empty')}</p>}
      </Card>
    </div>
  );
}
