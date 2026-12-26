import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { AREAS, kbStats, listConcepts } from '@/lib/services/kb';
import { loc } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input, Select } from '@/components/ui/input';
import { Table, Td, Th } from '@/components/ui/table';
import { db } from '@/lib/db';
import { pageTitle } from '@/lib/page-title';
import { fillTrackAction } from './actions';

export const generateMetadata = pageTitle('nav.kb');

export default async function KbList({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations('kb');
  const ta = await getTranslations('areas');
  const sp = await searchParams;
  const pageNo = Math.max(0, Number(sp.page ?? 0) || 0);
  const [stats, { items, total }] = await Promise.all([
    kbStats(),
    listConcepts(
      { q: sp.q, area: sp.area, grade: sp.grade ? Number(sp.grade) : undefined, status: sp.status },
      50,
      pageNo * 50,
    ),
  ]);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <p className="text-sm text-muted-foreground" data-testid="kb-stats">
        {t('stats', stats)}
      </p>
      <form action={fillTrackAction} className="flex flex-wrap items-center gap-2">
        <Select name="trackSlug" aria-label={t('track')} className="w-56" data-testid="fill-track">
          {(await db.track.findMany({ orderBy: { order: 'asc' } })).map((tr) => (
            <option key={tr.slug} value={tr.slug}>
              {loc(tr.title, locale)}
            </option>
          ))}
        </Select>
        <Button type="submit" size="sm" variant="outline" data-testid="fill-track-btn">
          {t('fillTrack')}
        </Button>
      </form>
      <form className="flex flex-wrap gap-2">
        <Input
          name="q"
          defaultValue={sp.q}
          placeholder={t('search')}
          aria-label={t('search')}
          className="max-w-xs"
          data-testid="kb-q"
        />
        <Select name="area" defaultValue={sp.area ?? ''} aria-label={t('area')} className="w-40">
          <option value="">
            {t('area')}: {t('any')}
          </option>
          {AREAS.map((a) => (
            <option key={a} value={a}>
              {ta(a)}
            </option>
          ))}
        </Select>
        <Select name="grade" defaultValue={sp.grade ?? ''} aria-label={t('grade')} className="w-28">
          <option value="">{t('grade')}</option>
          {Array.from({ length: 11 }, (_, i) => i + 1).map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </Select>
        <Select
          name="status"
          defaultValue={sp.status ?? ''}
          aria-label={t('status')}
          className="w-40"
        >
          <option value="">
            {t('status')}: {t('any')}
          </option>
          {(['draft', 'review', 'published'] as const).map((s) => (
            <option key={s} value={s}>
              {t(`statuses.${s}`)}
            </option>
          ))}
        </Select>
        <Button type="submit" variant="outline">
          {t('filter')}
        </Button>
      </form>
      <Card>
        <Table data-testid="kb-table">
          <thead>
            <tr>
              <Th>{t('concept')}</Th>
              <Th>{t('area')}</Th>
              <Th>{t('grades')}</Th>
              <Th>{t('status')}</Th>
              <Th>{t('questions')}</Th>
              <Th>{t('prereqs')}</Th>
              <Th>{t('items')}</Th>
            </tr>
          </thead>
          <tbody>
            {items.map((c) => (
              <tr key={c.id}>
                <Td>
                  <Link
                    href={`/admin/kb/${encodeURIComponent(c.id)}`}
                    className="text-primary underline underline-offset-2"
                  >
                    {loc(c.title, locale)}
                  </Link>
                  <span className="block font-mono text-[10px] text-muted-foreground">{c.id}</span>
                </Td>
                <Td>{c.area ? ta(c.area as never) : '—'}</Td>
                <Td>
                  {c.gradeFrom
                    ? `${c.gradeFrom}${c.gradeTo && c.gradeTo !== c.gradeFrom ? `–${c.gradeTo}` : ''}`
                    : '—'}
                </Td>
                <Td>
                  <Badge tone={c.status === 'published' ? 'success' : 'warning'}>
                    {t(`statuses.${c.status as 'draft'}`)}
                  </Badge>
                </Td>
                <Td>{c._count.questions}</Td>
                <Td>{c._count.requires}</Td>
                <Td>{c._count.items}</Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
      <div className="flex gap-3 text-sm">
        {pageNo > 0 && (
          <Link href={{ pathname: '/admin/kb', query: { ...sp, page: pageNo - 1 } }}>←</Link>
        )}
        <span className="text-muted-foreground">
          {pageNo * 50 + 1}–{Math.min(total, (pageNo + 1) * 50)} / {total}
        </span>
        {(pageNo + 1) * 50 < total && (
          <Link href={{ pathname: '/admin/kb', query: { ...sp, page: pageNo + 1 } }}>→</Link>
        )}
      </div>
    </div>
  );
}
