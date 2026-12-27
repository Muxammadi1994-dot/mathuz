'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import type { Lesson } from '@mathuz/ai';
import { MathText } from '@/components/math/math-text';
import { cn } from '@/lib/utils';

export function CheckQuestion({
  check,
  index,
  onAnswer,
  holdAnswer = false,
}: {
  check: Lesson['checks'][number];
  index: number;
  /** called once with the chosen option (the board lesson adapts to it) */
  onAnswer?: (picked: number, correct: boolean) => void;
  /** after a wrong answer keep the right one hidden (the teacher first works another example) */
  holdAnswer?: boolean;
}) {
  const t = useTranslations('lesson');
  const [picked, setPicked] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const ok = picked === check.answerIndex;
  const show = picked !== null && (ok || !holdAnswer || revealed);
  return (
    <div className="space-y-2" data-testid={`check-${index}`}>
      <MathText as="p" text={check.question} />
      <div className="grid gap-2 sm:grid-cols-2">
        {check.choices.map((c, i) => (
          <button
            key={i}
            type="button"
            disabled={picked !== null}
            onClick={() => {
              setPicked(i);
              onAnswer?.(i, i === check.answerIndex);
            }}
            className={cn(
              'rounded-lg border px-3 py-2 text-left text-base',
              picked === null && 'border-border hover:bg-muted',
              show && i === check.answerIndex && 'border-success bg-success/10',
              picked === i && i !== check.answerIndex && 'border-danger bg-danger/10',
            )}
          >
            {/* a name even when the option is one large formula (a system, a table) */}
            <span className="sr-only">{String.fromCharCode(65 + i)}) </span>
            <MathText text={c.replace(/\\frac/g, '\\dfrac')} />
          </button>
        ))}
      </div>
      {picked !== null && (
        <p className={cn('text-sm', ok ? 'text-success' : 'text-danger')} role="status">
          {ok ? t('right') : t('wrong')}{' '}
          {show ? (
            <MathText text={check.explanation} className="text-muted-foreground" />
          ) : (
            <button
              type="button"
              className="text-primary underline underline-offset-2"
              onClick={() => setRevealed(true)}
              data-testid="check-reveal"
            >
              {t('showAnswer')}
            </button>
          )}
        </p>
      )}
    </div>
  );
}
