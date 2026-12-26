import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@mathuz/ai';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { markMilestone } from '@/lib/services/onboarding';
import { db } from '@/lib/db';
import { resolveConceptStage } from '@/lib/services/concept-lessons';
import { topicSkills } from '@/lib/services/curriculum';
import '@/lib/jobs/handlers';
import { sttProvider, voiceProvider } from '@/lib/voice/provider';
import { loc } from '@/lib/utils';
import { StageAccess } from '@/components/stage/stage-access';
import { StagePlayerClient as StagePlayer } from '@/components/stage/stage-loader';

/** A board lesson on one concept of a chapter (the chapter's own lesson is its overview). */
export default async function ConceptStage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; skillId: string }>;
  searchParams: Promise<{ step?: string }>;
}) {
  const { locale, skillId } = await params;
  const askedStep = Number((await searchParams).step);
  setRequestLocale(locale);
  const user = await requireUser();
  const skill = await db.skill.findUnique({ where: { id: skillId } });
  if (!skill || skill.status !== 'published') notFound();
  if (user.role === 'student') await markMilestone(user.id, 'lesson');
  const t = await getTranslations('stage');
  const [r, saved, siblings] = await Promise.all([
    resolveConceptStage(skillId, locale as Locale, user),
    db.stageProgress.findUnique({
      where: { userId_topicId: { userId: user.id, topicId: `c:${skillId}` } },
    }),
    skill.topicId ? topicSkills(skill.topicId) : Promise.resolve([]),
  ]);
  const i = siblings.findIndex((s) => s.id === skillId);
  const next = i >= 0 ? siblings[i + 1] : undefined;
  const resume = saved && !saved.completed ? saved.step : 0;
  return (
    <div className="space-y-2">
      {skill.topicId && (
        <nav className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <Link
            href={`/learn/${skill.topicId}`}
            className="text-primary underline underline-offset-2"
          >
            ← {t('chapter')}
          </Link>
          <span className="text-muted-foreground">
            {i >= 0 && t('conceptOf', { n: i + 1, total: siblings.length })}
            {next && (
              <>
                {' · '}
                <Link
                  href={`/stage/concept/${next.id}`}
                  className="text-primary underline underline-offset-2"
                  data-testid="next-concept"
                >
                  {loc(next.title, locale)} →
                </Link>
              </>
            )}
          </span>
        </nav>
      )}
      <StageAccess r={r} backHref={skill.topicId ? `/learn/${skill.topicId}` : '/map'}>
        {(lesson) => (
          <StagePlayer
            source={{ kind: 'concept', id: skillId }}
            practiceSkillId={skillId}
            lesson={lesson}
            locale={locale}
            voice={voiceProvider(locale)}
            mic={sttProvider()}
            startStep={Math.min(
              Number.isInteger(askedStep) && askedStep >= 0 ? askedStep : resume,
              lesson.steps.length - 1,
            )}
          />
        )}
      </StageAccess>
    </div>
  );
}
