'use client';

import { AiLimitNotice } from '@/components/plans/ai-limit-notice';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { RefreshCw } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mathAnswer } from '@/lib/math-answer';
import { MathText } from '@/components/math/math-text';
import { cn } from '@/lib/utils';
import { useLessonStream } from './use-lesson-stream';
import { CheckQuestion } from './check-question';
import { AskBox } from './ask-box';
import { lessonSegments } from './segments';
import { VoiceControls } from '@/components/voice/voice-controls';
import { MicButton } from '@/components/voice/mic-button';
import type { VoiceProviderId } from '@/lib/voice/types';

export function LessonPlayer({
  topicId,
  locale,
  practiceSkillId,
  voice,
  mic,
}: {
  topicId: string;
  locale: string;
  practiceSkillId?: string;
  voice: VoiceProviderId;
  /** speech recognition for spoken questions */
  mic: VoiceProviderId;
}) {
  const t = useTranslations('lesson');
  const ts = useTranslations('stage');
  const [variant, setVariant] = useState(0);
  const [active, setActive] = useState<string | null>(null);
  const { lesson, cached, done, error, loading, basic } = useLessonStream(topicId, locale, variant);
  const tb = useTranslations('aiLimit');
  const segments = lessonSegments(lesson);
  const seg = (id: string) => cn('rounded-md transition-colors', active === id && 'tts-active');

  if (error?.kind === 'limit') return <AiLimitNotice reason={error.reason} limit={error.limit} />;
  if (error) return <p className="text-danger">{t('error')}</p>;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-bold" data-testid="lesson-title">
          {lesson.title || t('title')}
        </h1>
        {variant > 0 && <Badge>{t('variant', { n: variant })}</Badge>}
        {cached && <Badge tone="muted">{t('cached')}</Badge>}
      </div>
      {basic && (
        <div
          className="rounded-lg border border-primary/40 bg-primary/5 p-3 text-sm"
          data-testid="basic-lesson"
        >
          <span className="font-semibold">{tb('basicTitle')}.</span> {tb('basic')}{' '}
          <Link href="/plans" className="font-medium text-primary underline underline-offset-2">
            {tb('basicCta')}
          </Link>
        </div>
      )}
      {loading && !lesson.intro && <p className="text-muted-foreground">{t('generating')}</p>}

      <VoiceControls
        key={variant}
        segments={segments}
        locale={locale}
        ready={done}
        provider={voice}
        onActive={setActive}
      />

      {lesson.intro && (
        <Card>
          <CardTitle className="mb-2 text-base text-muted-foreground">{t('intro')}</CardTitle>
          <MathText as="p" text={lesson.intro} className={seg('intro')} data-segment="intro" />
        </Card>
      )}

      {lesson.steps.length > 0 && (
        <Card className="space-y-4" data-testid="lesson-steps">
          <CardTitle className="text-base text-muted-foreground">{t('steps')}</CardTitle>
          {lesson.steps.map((s, i) => (
            <section key={i} className={seg(`step-${i}`)} data-segment={`step-${i}`}>
              <h3 className="font-semibold">
                <MathText text={s.heading} />
              </h3>
              <MathText as="p" text={s.text} />
            </section>
          ))}
        </Card>
      )}

      {lesson.examples.length > 0 && (
        <Card className="space-y-4">
          <CardTitle className="text-base text-muted-foreground">{t('examples')}</CardTitle>
          {lesson.examples.map((e, i) => (
            <div
              key={i}
              className={cn('space-y-1', seg(`example-${i}`))}
              data-segment={`example-${i}`}
            >
              <MathText as="p" text={e.problem} className="font-medium" />
              <ol className="list-decimal pl-5 text-sm">
                {e.steps.map((s, k) => (
                  <MathText key={k} as="li" text={s} />
                ))}
              </ol>
              <p className="text-sm">
                → <MathText text={mathAnswer(e.answer)} />
              </p>
            </div>
          ))}
        </Card>
      )}

      {lesson.checks.length > 0 && (
        <Card className="space-y-4">
          <CardTitle className="text-base text-muted-foreground">{t('checks')}</CardTitle>
          {lesson.checks.map((c, i) => (
            <CheckQuestion key={`${variant}-${i}`} check={c} index={i} />
          ))}
        </Card>
      )}

      {lesson.summary && (
        <Card>
          <CardTitle className="mb-2 text-base text-muted-foreground">{t('summary')}</CardTitle>
          <MathText
            as="p"
            text={lesson.summary}
            className={seg('summary')}
            data-segment="summary"
          />
        </Card>
      )}

      {done && (
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => setVariant((v) => Math.min(3, v + 1))}
            disabled={variant >= 3 || !!basic}
            data-testid="reexplain-btn"
          >
            <RefreshCw className="h-4 w-4" aria-hidden /> {t('reexplain')}
          </Button>
          {practiceSkillId && (
            <Button asChild>
              <Link href={`/practice/${practiceSkillId}`}>{t('practiceNow')}</Link>
            </Button>
          )}
          <Button asChild variant="outline">
            <Link href={`/stage/topic/${topicId}`} data-testid="open-stage">
              {ts('open')}
            </Link>
          </Button>
        </div>
      )}

      <Card className="space-y-2">
        <CardTitle className="text-base">{t('ask')}</CardTitle>
        <AskBox
          topicId={topicId}
          locale={locale}
          variant={variant}
          extra={(set) => <MicButton locale={locale} provider={mic} onText={set} />}
        />
      </Card>
    </div>
  );
}
