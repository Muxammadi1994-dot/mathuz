import { formatDate } from '@/lib/dates';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { Prisma } from '@prisma/client';
import { db } from '@/lib/db';
import { loc } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, Td, Th } from '@/components/ui/table';
import { voiceProvider } from '@/lib/voice/provider';
import { pageTitle } from '@/lib/page-title';
import {
  deleteLessonAction,
  rewriteLessonAction,
  speakLessonsAction,
  toggleShowcaseAction,
} from './actions';

interface Row {
  id: string;
  topicId: string;
  locale: string;
  level: string;
  showcase: boolean;
  createdAt: Date;
  title: unknown;
  steps: number;
  segments: number;
  golden: boolean;
  issues: string[] | null;
}

const PAGE = 60;
const arrLen = (path: string) =>
  `CASE WHEN jsonb_typeof(l.content_json->'${path}') = 'array' THEN jsonb_array_length(l.content_json->'${path}') ELSE 0 END`;

export const generateMetadata = pageTitle('nav.lessons');

/** Board lessons written by the AI teacher: review, mark as showcase (open to every plan), rewrite or delete. */
export default async function AdminLessons({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ l?: string; kind?: string; q?: string; page?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations('adminLessons');
  const sp = await searchParams;
  const page = Math.max(0, Math.floor(Number(sp.page) || 0));
  // only the few fields the table shows are read (lesson JSON is tens of KB each)
  const where: Prisma.Sql[] = [Prisma.sql`l.level LIKE 'board-%'`];
  if (sp.l && ['uz', 'ru', 'en'].includes(sp.l)) where.push(Prisma.sql`l.locale = ${sp.l}`);
  if (sp.kind === 'golden') where.push(Prisma.sql`l.content_json->>'golden' = 'true'`);
  if (sp.kind === 'ai')
    where.push(Prisma.sql`coalesce(l.content_json->>'golden', 'false') <> 'true'`);
  if (sp.q?.trim())
    where.push(
      Prisma.sql`(t.title::text ILIKE ${'%' + sp.q.trim() + '%'} OR l.topic_id ILIKE ${'%' + sp.q.trim() + '%'})`,
    );
  const rows = await db.$queryRaw<Row[]>`
    SELECT l.id, l.topic_id AS "topicId", l.locale, l.level, l.showcase, l.created_at AS "createdAt",
           t.title,
           ${Prisma.raw(arrLen('steps'))}::int AS steps,
           ${Prisma.raw(arrLen('segments'))}::int AS segments,
           coalesce(l.content_json->>'golden', 'false') = 'true' AS golden,
           CASE WHEN jsonb_typeof(l.content_json->'issues') = 'array'
                THEN ARRAY(SELECT jsonb_array_elements_text(l.content_json->'issues')) END AS issues
    FROM lessons l JOIN topics t ON t.id = l.topic_id
    WHERE ${Prisma.join(where, ' AND ')}
    ORDER BY l.created_at DESC
    LIMIT ${PAGE + 1} OFFSET ${page * PAGE}`;
  const more = rows.length > PAGE;
  const shown = rows.slice(0, PAGE);
  const href = (patch: Record<string, string | undefined>) => {
    const q = new URLSearchParams(
      Object.entries({ l: sp.l, kind: sp.kind, q: sp.q, ...patch }).filter(
        (e): e is [string, string] => !!e[1],
      ),
    ).toString();
    return `/admin/lessons${q ? `?${q}` : ''}`;
  };
  const fmt = { format: (d: Date) => formatDate(d, locale, 'dateTime') };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <p className="text-sm text-muted-foreground">{t('hint')}</p>
      <div className="flex flex-wrap items-center gap-2 empty:hidden">
        {(['uz', 'ru', 'en'] as const)
          .filter((l) => voiceProvider(l) === 'local')
          .map((l) => (
            <form key={l} action={speakLessonsAction.bind(null, l)}>
              <Button size="sm" variant="outline" type="submit" data-testid={`speak-${l}`}>
                {t('speakAll', { locale: l.toUpperCase() })}
              </Button>
            </form>
          ))}
      </div>
      <form className="flex flex-wrap items-end gap-2" data-testid="lessons-filter">
        <input
          name="q"
          defaultValue={sp.q ?? ''}
          placeholder={t('search')}
          className="h-9 rounded-md border border-border bg-card px-2 text-sm"
          data-testid="lessons-search"
        />
        <select
          name="l"
          defaultValue={sp.l ?? ''}
          className="h-9 rounded-md border border-border bg-card px-2 text-sm"
        >
          <option value="">{t('allLanguages')}</option>
          <option value="uz">UZ</option>
          <option value="ru">RU</option>
          <option value="en">EN</option>
        </select>
        <select
          name="kind"
          defaultValue={sp.kind ?? ''}
          className="h-9 rounded-md border border-border bg-card px-2 text-sm"
        >
          <option value="">{t('allKinds')}</option>
          <option value="golden">{t('golden')}</option>
          <option value="ai">AI</option>
        </select>
        <Button size="sm" type="submit">
          {t('filter')}
        </Button>
      </form>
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
            {shown.map((r) => {
              const deep = r.level.startsWith('board-deep');
              return (
                <tr key={r.id} data-testid="lesson-row" data-locale={r.locale}>
                  <td className="px-3 py-2">
                    <Link
                      href={`/stage/topic/${r.topicId}?lesson=${r.id}`}
                      className="text-primary underline-offset-2 hover:underline"
                    >
                      {loc(r.title, locale)}
                    </Link>{' '}
                    <span className="text-xs text-muted-foreground">{r.locale.toUpperCase()}</span>
                  </td>
                  <Td>
                    <Badge tone={deep ? 'warning' : 'default'}>
                      {deep ? t('deep') : t('full')}
                    </Badge>{' '}
                    {r.showcase && <Badge tone="success">{t('showcase')}</Badge>}{' '}
                    {r.golden && (
                      <Badge tone="warning" data-testid="golden-badge">
                        {t('golden')}
                      </Badge>
                    )}
                  </Td>
                  <Td>
                    {t('sizeValue', {
                      segments: r.segments,
                      steps: r.steps,
                    })}
                  </Td>
                  <Td>
                    {r.issues?.length ? (
                      <span className="text-warning" title={r.issues.join('\n')}>
                        {r.issues.length}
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
        {shown.length === 0 && <p className="p-4 text-sm text-muted-foreground">{t('empty')}</p>}
      </Card>
      {(page > 0 || more) && (
        <nav className="flex justify-between text-sm">
          {page > 0 ? (
            <Link href={href({ page: String(page - 1) })} className="text-primary underline">
              ← {t('prev')}
            </Link>
          ) : (
            <span />
          )}
          {more && (
            <Link href={href({ page: String(page + 1) })} className="text-primary underline">
              {t('next')} →
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
