import { formatDate } from '@/lib/dates';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { isParentOf, weeklyReport } from '@/lib/services/family';
import { loc } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { PrintButton } from '@/components/ui/print-button';

const LANGS = ['uz', 'ru', 'en'] as const;

/** Weekly report for a parent, available in uz/ru/en regardless of the UI language (SPEC 6). */
export default async function ChildReport({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{ lang?: string; span?: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['parent']);
  if (!(await isParentOf(user.id, id))) notFound();
  const lang = (LANGS as readonly string[]).includes((await searchParams).lang ?? '')
    ? (await searchParams).lang!
    : locale;
  const t = await getTranslations({ locale: lang, namespace: 'parent' });
  const month = (await searchParams).span === 'month';
  const r = await weeklyReport(id, new Date(), month ? 30 : 7);
  // "practised regularly": 3 days a week, 10 days a month
  const good = r.activeDays >= (month ? 10 : 3);
  const d = (x: Date) => formatDate(x, lang);
  const stats: [string, string | number][] = [
    [t('questions'), r.questions],
    [t('accuracy'), `${Math.round(r.accuracy * 100)}%`],
    [t('minutes'), r.minutes],
    [t('activeDays'), r.activeDays],
    [t('mastered'), r.masteredSkills],
    [t('latestMock'), r.latestMock ?? '—'],
    [t('lessons'), r.lessons],
    [t('homework'), `${r.homeworkDone} / ${r.homeworkDone + r.homeworkOpen}`],
  ];
  return (
    <article className="mx-auto max-w-2xl space-y-4" lang={lang}>
      <Link href="/parent" className="text-sm text-primary underline underline-offset-2">
        ← {t('back')}
      </Link>
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-bold" data-testid="report-title">
          {t(month ? 'monthTitle' : 'reportTitle', { name: r.name })}
        </h1>
        <nav aria-label={t('reportLang')} className="flex gap-1">
          {LANGS.map((l) => (
            <Link
              key={l}
              href={{
                pathname: `/parent/child/${id}`,
                query: { lang: l, ...(month ? { span: 'month' } : {}) },
              }}
              className={`rounded px-2 py-1 text-sm ${l === lang ? 'bg-accent text-primary' : ''}`}
            >
              {l.toUpperCase()}
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex flex-wrap items-center gap-2 print:hidden">
        <nav aria-label={t('span')} className="flex gap-1 text-sm">
          {(['week', 'month'] as const).map((sp) => (
            <Link
              key={sp}
              href={{
                pathname: `/parent/child/${id}`,
                query: { lang, ...(sp === 'month' ? { span: 'month' } : {}) },
              }}
              aria-current={(sp === 'month') === month ? 'page' : undefined}
              className={`rounded-full border px-3 py-1 ${(sp === 'month') === month ? 'border-primary bg-accent text-primary' : 'border-border'}`}
              data-testid={`span-${sp}`}
            >
              {t(sp === 'month' ? 'spanMonth' : 'spanWeek')}
            </Link>
          ))}
        </nav>
        <span className="ml-auto">
          <PrintButton label={t('print')} />
        </span>
      </div>
      <p className="text-sm text-muted-foreground">
        {t('period', { from: d(r.from), to: d(r.to) })}
      </p>
      <Card>
        <p data-testid="report-summary">
          {r.questions === 0
            ? t('noData')
            : good
              ? t(month ? 'monthGood' : 'summaryGood', {
                  name: r.name,
                  days: r.activeDays,
                  questions: r.questions,
                })
              : t(month ? 'monthLow' : 'summaryLow', { name: r.name })}
        </p>
        {!good && (
          // what a parent can do this week (instead of a page of zeros)
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm" data-testid="report-tips">
            <li>{t('tipRoutine')}</li>
            <li>{t('tipTogether')}</li>
            <li>{t('tipPraise')}</li>
          </ul>
        )}
      </Card>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map(([k, v]) => (
          <Card key={k}>
            <p className="text-xs text-muted-foreground">{k}</p>
            <p className="text-xl font-semibold tabular-nums">{v}</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {(
          [
            [t('strongest'), r.strongest],
            [t('weakest'), r.weakest],
          ] as const
        ).map(([title, list]) => (
          <Card key={title} className="space-y-1">
            <p className="font-medium">{title}</p>
            {list.length === 0 && <p className="text-sm text-muted-foreground">—</p>}
            {list.map((s, i) => (
              <p key={i} className="flex justify-between text-sm">
                <span>{loc(s.title, lang)}</span>
                <span className="tabular-nums">{Math.round(s.accuracy * 100)}%</span>
              </p>
            ))}
          </Card>
        ))}
      </div>
      {r.unclear.length > 0 && (
        <Card className="space-y-1 border-warning/40" data-testid="report-unclear">
          <p className="font-medium">{t('unclear')}</p>
          <ul className="list-disc pl-5 text-sm">
            {r.unclear.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">{t('unclearHint')}</p>
        </Card>
      )}
    </article>
  );
}
