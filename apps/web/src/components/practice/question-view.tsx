'use client';

import { useLocale, useTranslations } from 'next-intl';
import type { Figure } from '@mathuz/content/figure';
import { MathText } from '@/components/math/math-text';
import { QuestionStem } from '@/components/math/question-stem';
import { MathInput } from '@/components/math/math-input';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export interface QuestionLike {
  id: string;
  type: 'multiple_choice' | 'numeric' | 'expression' | 'stepwise';
  stem: string;
  figure?: Figure;
  choices?: { id: string; text: string }[];
}

/** Renders a question stem plus the right input control for its type. Reused by practice, mock tests and homework. */
export function QuestionView({
  q,
  value,
  onChange,
  disabled,
  onSubmit,
}: {
  q: QuestionLike;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  onSubmit?: () => void;
}) {
  const t = useTranslations('practice');
  const locale = useLocale();
  return (
    <div className="space-y-4">
      <QuestionStem
        text={q.stem}
        figure={q.figure}
        locale={locale}
        className="text-base sm:text-lg"
        data-testid="question-stem"
      />
      {q.type === 'multiple_choice' && q.choices ? (
        <div role="radiogroup" aria-label={t('chooseOption')} className="grid gap-2">
          {q.choices.map((c) => (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={value === c.id}
              disabled={disabled}
              data-testid={`choice-${c.id}`}
              onClick={() => onChange(c.id)}
              className={cn(
                'flex items-start gap-3 rounded-lg border px-3 py-2 text-left transition-colors',
                value === c.id ? 'border-primary bg-accent' : 'border-border hover:bg-muted',
              )}
            >
              <span className="font-semibold">{c.id}</span>
              <MathText text={c.text.replace(/\\frac/g, '\\dfrac')} />
            </button>
          ))}
        </div>
      ) : q.type === 'expression' ? (
        <MathInput value={value} onChange={onChange} label={t('yourAnswer')} disabled={disabled} />
      ) : (
        <Input
          aria-label={t('yourAnswer')}
          inputMode="decimal"
          autoComplete="off"
          placeholder={t('numberPlaceholder')}
          value={value}
          disabled={disabled}
          data-testid="answer-input"
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && onSubmit) {
              e.preventDefault();
              onSubmit();
            }
          }}
        />
      )}
    </div>
  );
}
