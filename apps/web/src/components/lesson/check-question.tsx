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
}: {
  check: Lesson['checks'][number];
  index: number;
  /** called once with the chosen option (the board lesson adapts to it) */
  onAnswer?: (picked: number, correct: boolean) => void;
}) {
  const t = useTranslations('lesson');
  const [picked, setPicked] = useState<number | null>(null);
  const ok = picked === check.answerIndex;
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
              'rounded-lg border px-3 py-2 text-left text-sm',
              picked === null && 'border-border hover:bg-muted',
              picked !== null && i === check.answerIndex && 'border-success bg-success/10',
              picked === i && i !== check.answerIndex && 'border-danger bg-danger/10',
            )}
          >
            <MathText text={c} />
          </button>
        ))}
      </div>
      {picked !== null && (
        <p className={cn('text-sm', ok ? 'text-success' : 'text-danger')} role="status">
          {ok ? t('right') : t('wrong')}{' '}
          <MathText text={check.explanation} className="text-muted-foreground" />
        </p>
      )}
    </div>
  );
}
