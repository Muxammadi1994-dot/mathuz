'use client';

import { useTranslations } from 'next-intl';
import { MathText } from '@/components/math/math-text';
import type { PublicQuestion } from '@/lib/services/practice';
import { splitSet } from '@/lib/matching';
import { cn } from '@/lib/utils';

/** Milliy sertifikat 33–35: one solid, three questions, a common list of answers A–F. */
export function MatchingSet({
  questions,
  labels,
  responses,
  onChange,
  disabled,
}: {
  questions: PublicQuestion[];
  labels: string[];
  responses: Record<string, string>;
  onChange: (q: PublicQuestion, v: string) => void;
  disabled?: boolean;
}) {
  const t = useTranslations('mock');
  const { cond, asks } = splitSet(questions.map((q) => q.stem));
  const choices = questions[0]?.choices ?? [];
  return (
    <div className="space-y-4" data-testid="matching-set">
      <MathText as="div" text={cond} className="text-base sm:text-lg" />
      <p className="text-sm text-muted-foreground">{t('matching')}</p>
      <ul className="grid grid-cols-2 gap-2 rounded-lg bg-muted p-3 sm:grid-cols-3">
        {choices.map((c) => (
          <li key={c.id} className="flex items-baseline gap-2">
            <b>{c.id}</b>
            <MathText text={c.text} />
          </li>
        ))}
      </ul>
      <ol className="space-y-3">
        {questions.map((q, i) => (
          <li key={q.id} className="space-y-2 rounded-lg border border-border p-3">
            <div className="flex gap-2">
              <b>{labels[i]}.</b>
              <MathText text={asks[i] ?? ''} />
            </div>
            <div
              role="radiogroup"
              aria-label={t('question', { n: labels[i] ?? '' })}
              className="flex flex-wrap gap-2"
              data-testid={`match-${labels[i]}`}
            >
              {choices.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="radio"
                  aria-checked={responses[q.id] === c.id}
                  disabled={disabled}
                  onClick={() => onChange(q, c.id)}
                  className={cn(
                    'h-10 w-10 rounded-lg border font-semibold transition-colors',
                    responses[q.id] === c.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border hover:bg-muted',
                  )}
                >
                  {c.id}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
