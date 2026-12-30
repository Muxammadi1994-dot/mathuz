import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ATT_SESSIONS, ATT_SKILLS } from '@mathuz/content';
import { CategoryCalculator } from '@/components/attestation/category-calculator';
import { publicMetadata } from '@/components/public/public-footer';
import { SampleQuestion } from '@/components/public/sample-question';
import { LandingSection, TeacherLanding } from '@/components/public/teacher-landing';
import { Card } from '@/components/ui/card';
import { ATT_SAMPLES } from '@/lib/landing';
import { pastCounts } from '@/lib/services/attestation';
import { sampleQuestions } from '@/lib/services/landing';

export const dynamic = 'force-dynamic';

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ustozlar.attestatsiya' });
  return publicMetadata({
    locale,
    path: '/ustozlar/attestatsiya',
    title: t('metaTitle'),
    description: t('metaDescription'),
    image: 'attestatsiya',
  });
}

/** Open page about the teachers' attestation: past questions to try, what the exam consists of, what is inside. */
export default async function AttestationLanding({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('ustozlar.attestatsiya');
  const [counts, samples] = await Promise.all([pastCounts(), sampleQuestions(ATT_SAMPLES, locale)]);
  const li = Math.max(0, ['uz', 'ru', 'en'].indexOf(locale));
  const sum = (id: string) => Object.values(counts.bySkill[id] ?? {}).reduce((a, b) => a + b, 0);
  const topics = ATT_SKILLS.map((s) => ({ id: s.id, title: s.title[li]!, n: sum(s.id) }))
    .sort((a, b) => b.n - a.n)
    .slice(0, 8);
  const sessions = ATT_SESSIONS.filter((s) => counts.past.some((q) => q.sessions.includes(s.id)));
  const parts = [35, 5, 7, 3];
  return (
    <TeacherLanding
      id="attestatsiya"
      faq={6}
      stats={[
        { value: String(counts.total), label: t('statPast') },
        { value: String(sessions.length), label: t('statSessions') },
        { value: String(ATT_SKILLS.length), label: t('statTopics') },
        { value: '50', label: t('statMock') },
      ]}
    >
      <LandingSection title={t('samples')}>
        <p id="namuna" className="scroll-mt-20 text-muted-foreground">
          {t('samplesDesc')}
        </p>
        {samples.map((s, i) => (
          <SampleQuestion
            key={s.q.id}
            no={i + 1}
            sample={s}
            lead={s.session ? undefined : t('ownQuestion')}
          />
        ))}
      </LandingSection>

      <LandingSection title={t('topics')}>
        <p className="text-muted-foreground">{t('topicsDesc', { n: counts.total })}</p>
        <ul className="space-y-2">
          {topics.map((x) => (
            <li key={x.id} className="grid gap-1 text-sm sm:grid-cols-2 sm:items-center sm:gap-4">
              <span>{x.title}</span>
              <span className="flex items-center gap-2">
                <span className="h-2.5 flex-1 rounded-full bg-muted" aria-hidden>
                  <span
                    className="block h-full rounded-full bg-primary"
                    style={{ width: `${(100 * x.n) / Math.max(1, topics[0]!.n)}%` }}
                  />
                </span>
                <span className="w-8 text-right font-medium tabular-nums">{x.n}</span>
              </span>
            </li>
          ))}
        </ul>
      </LandingSection>

      <LandingSection title={t('exam')}>
        <p className="text-muted-foreground">{t('examDesc')}</p>
        <ul className="grid gap-3 sm:grid-cols-4">
          {parts.map((n, i) => (
            <li key={i} className="rounded-xl border border-border bg-card p-4">
              <span className="block text-xl font-bold">{n}</span>
              <span className="text-sm text-muted-foreground">{t(`part${i + 1}`)}</span>
            </li>
          ))}
        </ul>
        <CategoryCalculator forecast={60} />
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
    </TeacherLanding>
  );
}
