import { getTranslations } from 'next-intl/server';
import type { TeacherStatement } from '@/lib/services/staff';
import { formatDate } from '@/lib/dates';
import { Badge } from '@/components/ui/badge';
import { Table, Td, Th } from '@/components/ui/table';

const stateTone = {
  held: 'success',
  unmarked: 'warning',
  no_show: 'muted',
  cancelled: 'danger',
  upcoming: 'default',
} as const;

/** A teacher's lessons of a month: who came, whether the live lesson ran on the platform, pay and warnings. */
export async function LessonTable({
  rows,
  locale,
}: {
  rows: TeacherStatement['rows'];
  locale: string;
}) {
  const t = await getTranslations('staffAdmin');
  const tp = await getTranslations('plans');
  const money = new Intl.NumberFormat(
    locale === 'en' ? 'en-US' : locale === 'ru' ? 'ru-RU' : 'uz-UZ',
  );
  if (!rows.length) return <p className="text-sm text-muted-foreground">{t('noLessons')}</p>;
  return (
    <div className="overflow-x-auto">
      <Table data-testid="lesson-table">
        <thead>
          <tr>
            <Th>{t('colWhen')}</Th>
            <Th>{t('colType')}</Th>
            <Th>{t('colWhat')}</Th>
            <Th>{t('colStudents')}</Th>
            <Th>{t('colLive')}</Th>
            <Th>{t('colState')}</Th>
            <Th>{t('colPay')}</Th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            // duration only for an ended live lesson (an open room has no length yet)
            const live = r.room?.endedAt
              ? Math.round((r.room.endedAt.getTime() - r.room.startedAt.getTime()) / 60_000)
              : null;
            return (
              <tr key={r.id} data-testid="lesson-row" data-state={r.state}>
                <Td className="whitespace-nowrap">
                  {formatDate(r.startsAt, locale, 'weekdayTime')}
                </Td>
                <Td>{tp(`modes.${r.mode}` as never)}</Td>
                <Td>{r.groupName ?? r.topic ?? '—'}</Td>
                <Td className="tabular-nums">
                  {r.booked} / {r.attended}
                </Td>
                <Td className="whitespace-nowrap">
                  {r.room ? (
                    <>
                      {formatDate(r.room.startedAt, locale, 'weekdayTime').split(', ').pop()} ·{' '}
                      {live === null ? t('notEnded') : t('minutes', { n: Math.max(0, live) })}
                    </>
                  ) : (
                    <span className="text-muted-foreground">{t('noLive')}</span>
                  )}
                </Td>
                <Td>
                  <div className="flex flex-wrap gap-1">
                    <Badge tone={stateTone[r.state]}>{t(`states.${r.state}`)}</Badge>
                    {r.paid && <Badge tone="success">{t('paidMark')}</Badge>}
                    {r.flags.map((f) => (
                      <Badge
                        key={f}
                        tone="warning"
                        title={t(`flags.${f}`)}
                        data-testid={`flag-${f}`}
                      >
                        ⚠ {t(`flags.${f}`)}
                      </Badge>
                    ))}
                  </div>
                </Td>
                <Td className="whitespace-nowrap tabular-nums">
                  {r.pay ? money.format(r.pay) : '—'}
                </Td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
}

/** Month picker: previous / next links and a month input. */
export async function MonthNav({
  period,
  base,
  prev,
  next,
}: {
  period: string;
  base: string;
  prev: string;
  next: string;
}) {
  const t = await getTranslations('staffAdmin');
  const { Link } = await import('@/i18n/navigation');
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <Link href={`${base}?period=${prev}`} className="rounded-lg border border-border px-2 py-1">
        ← {t('prev')}
      </Link>
      <form className="flex items-center gap-1">
        <label className="sr-only" htmlFor="period">
          {t('month')}
        </label>
        <input
          id="period"
          type="month"
          name="period"
          defaultValue={period}
          className="h-8 rounded-lg border border-border bg-card px-2"
        />
        <button type="submit" className="rounded-lg border border-border px-2 py-1">
          {t('show')}
        </button>
      </form>
      <Link href={`${base}?period=${next}`} className="rounded-lg border border-border px-2 py-1">
        {t('next')} →
      </Link>
    </div>
  );
}
