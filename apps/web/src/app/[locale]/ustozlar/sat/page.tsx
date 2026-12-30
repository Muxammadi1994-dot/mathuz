import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SAT_LEXICON } from '@mathuz/content';
import { publicMetadata } from '@/components/public/public-footer';
import { SampleQuestion } from '@/components/public/sample-question';
import { LandingSection, TeacherLanding } from '@/components/public/teacher-landing';
import { Card } from '@/components/ui/card';
import { Table } from '@/components/ui/table';
import { db } from '@/lib/db';
import { formatDate } from '@/lib/dates';
import { SAT_SAMPLES } from '@/lib/landing';
import { SAT_DATES } from '@/lib/sat-plan';
import { SAT_MODULE_QUESTIONS, SAT_QUESTIONS, distanceTo, estimateSatRange } from '@/lib/sat-score';
import { sampleQuestions } from '@/lib/services/landing';
import { todayUtc } from '@/lib/utils';

export const dynamic = 'force-dynamic';

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ustozlar.sat' });
  return publicMetadata({
    locale,
    path: '/ustozlar/sat',
    title: t('metaTitle'),
    description: t('metaDescription'),
    image: 'sat',
  });
}

/** Open page about SAT Math for teachers who know little English: questions to try, the score, the rules. */
export default async function SatLanding({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('ustozlar.sat');
  const ts = await getTranslations('sat');
  const [samples, questions, mocks] = await Promise.all([
    sampleQuestions(SAT_SAMPLES, locale),
    db.question.count({ where: { skillId: { startsWith: 'sat-' }, source: 'generated' } }),
    db.mockTest.count({ where: { id: { startsWith: 'sat-mock-' } } }),
  ]);
  const goal = distanceTo(750, 0);
  const today = todayUtc().toISOString().slice(0, 10);
  const dates = SAT_DATES.filter((d) => d.on > today);
  const date = (iso: string) => formatDate(new Date(iso), locale);
  return (
    <TeacherLanding
      id="sat"
      faq={5}
      stats={[
        { value: '750', label: t('statScore') },
        { value: String(SAT_LEXICON.length), label: t('statTerms') },
        { value: String(questions), label: t('statQuestions') },
        { value: String(mocks), label: t('statMocks') },
      ]}
    >
      <LandingSection title={t('samples')}>
        <p id="namuna" className="scroll-mt-20 text-muted-foreground">
          {t('samplesDesc')}
        </p>
        {samples.map((s, i) => (
          <SampleQuestion key={s.q.id} no={i + 1} sample={s} />
        ))}
      </LandingSection>

      <LandingSection title={t('score')}>
        <p className="text-muted-foreground">
          {t('scoreDesc', { need: goal.need, total: SAT_QUESTIONS })}
        </p>
        <Table>
          <thead>
            <tr className="border-b border-border text-left">
              <th className="p-2 font-medium">{t('mistakes')}</th>
              <th className="p-2 font-medium">{t('range')}</th>
            </tr>
          </thead>
          <tbody>
            {[0, 1, 2, 3, 4, 6, 8, 10].map((e) => {
              const r = estimateSatRange(SAT_MODULE_QUESTIONS, SAT_MODULE_QUESTIONS - e, 'hard');
              return (
                <tr key={e} className="border-b border-border last:border-0">
                  <td className="p-2">{e}</td>
                  <td className={`p-2 tabular-nums ${r.low >= 750 ? 'font-semibold' : ''}`}>
                    {r.low === r.high ? r.low : `${r.low}–${r.high}`}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
        <p className="text-sm text-muted-foreground">{t('scoreNote')}</p>
      </LandingSection>

      <LandingSection title={t('inside')}>
        <div className="grid gap-3 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="space-y-1">
              <h3 className="font-semibold">{t(`f${i}`)}</h3>
              <p className="text-sm text-muted-foreground">{t(`f${i}d`)}</p>
            </Card>
          ))}
        </div>
      </LandingSection>

      <LandingSection title={ts('rules.title')}>
        <ul className="list-disc space-y-2 pl-5">
          {(['r1', 'r2', 'r4', 'r7'] as const).map((k) => (
            <li key={k}>{ts(`rules.${k}`)}</li>
          ))}
        </ul>
        {dates.length > 0 && (
          <>
            <h3 className="font-semibold">{ts('rules.dates')}</h3>
            <ul className="space-y-1">
              {dates.map((d) => (
                <li key={d.on}>
                  {ts('goal.official', { date: date(d.on), by: date(d.registerBy) })}
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">{ts('rules.datesNote')}</p>
          </>
        )}
      </LandingSection>
    </TeacherLanding>
  );
}
