'use client';

import { useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { CheckCircle2, XCircle } from 'lucide-react';
import { solutionAction, submitAnswerAction } from '@/app/[locale]/(app)/practice/actions';
import { MathText } from '@/components/math/math-text';
import { QuestionView, type QuestionLike } from '@/components/practice/question-view';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

/** A past exam question: try it, check it, then open the worked solution. */
export function PastQuestion({
  q,
  label,
  topic,
  sessions,
  restored,
  unsure,
}: {
  q: QuestionLike;
  label: string;
  topic: string;
  sessions: string[];
  restored: boolean;
  unsure: boolean;
}) {
  const t = useTranslations('attestation.q');
  const [value, setValue] = useState('');
  const [correct, setCorrect] = useState<boolean | null>(null);
  const [solution, setSolution] = useState<{ steps: string[]; answer: string } | null>(null);
  const [pending, start] = useTransition();
  const check = () =>
    start(async () => {
      const r = await submitAnswerAction({ questionId: q.id, response: value, hintsUsed: 0 });
      if (!r.invalid) setCorrect(r.correct);
    });
  const open = () => start(async () => setSolution(await solutionAction(q.id)));
  return (
    <Card className="space-y-4" data-testid="past-question" id={q.id}>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-sm font-semibold">{label}</span>
        <span className="text-muted-foreground">{topic}</span>
        {sessions.map((s) => (
          <Badge key={s} tone="muted">
            {s}
          </Badge>
        ))}
        {restored && (
          <Badge tone="warning" title={t('restoredHint')}>
            {t('restored')}
          </Badge>
        )}
        {unsure && (
          <Badge tone="warning" title={t('unsureHint')}>
            {t('unsure')}
          </Badge>
        )}
      </div>
      <QuestionView
        q={q}
        value={value}
        onChange={(v) => {
          setValue(v);
          setCorrect(null);
        }}
        disabled={pending || correct === true || !!solution}
        onSubmit={check}
      />
      {correct !== null && (
        <p
          role="status"
          className={`flex items-center gap-2 text-sm font-medium ${correct ? 'text-success' : 'text-danger'}`}
        >
          {correct ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />}
          {t(correct ? 'right' : 'wrong')}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          onClick={check}
          disabled={pending || !value || correct === true || !!solution}
        >
          {t('check')}
        </Button>
        {!solution && (
          <Button
            size="sm"
            variant="outline"
            onClick={open}
            disabled={pending}
            data-testid="show-solution"
          >
            {t('solution')}
          </Button>
        )}
      </div>
      {solution && (
        <div className="space-y-2 border-t border-border pt-3 text-sm" data-testid="past-solution">
          <p className="font-medium">
            {t('answer')}: <MathText text={solution.answer} />
          </p>
          <ol className="list-decimal space-y-1 pl-5">
            {solution.steps.map((s, i) => (
              <MathText key={i} as="li" text={s} />
            ))}
          </ol>
        </div>
      )}
    </Card>
  );
}
