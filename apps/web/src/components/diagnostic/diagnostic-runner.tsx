'use client';

import { useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { QuestionView } from '@/components/practice/question-view';
import type { PublicQuestion } from '@/lib/services/practice';
import {
  answerDiagnosticAction,
  finishDiagnosticAction,
} from '@/app/[locale]/(app)/diagnostic/actions';

export function DiagnosticRunner({
  sessionId,
  questions,
  startIndex,
}: {
  sessionId: string;
  questions: PublicQuestion[];
  startIndex: number;
}) {
  const t = useTranslations('diagnostic');
  const [i, setI] = useState(startIndex);
  const [value, setValue] = useState('');
  const [pending, start] = useTransition();
  const q = questions[i];
  const last = i >= questions.length - 1;

  const advance = (answer: string) =>
    start(async () => {
      if (q && answer.trim()) await answerDiagnosticAction(sessionId, q.id, answer);
      if (last) await finishDiagnosticAction(sessionId);
      else {
        setI(i + 1);
        setValue('');
      }
    });

  if (!q) return null;
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Progress value={(i + 1) / questions.length} className="flex-1" />
        <span className="text-sm tabular-nums" data-testid="diag-progress">
          {t('progress', { n: i + 1, total: questions.length })}
        </span>
      </div>
      <Card className="space-y-4">
        <QuestionView
          key={q.id}
          q={q}
          value={value}
          onChange={setValue}
          disabled={pending}
          onSubmit={() => advance(value)}
        />
        <div className="flex gap-2">
          <Button
            onClick={() => advance(value)}
            disabled={pending || !value.trim()}
            data-testid="diag-next"
          >
            {last ? t('finish') : t('next')}
          </Button>
          <Button
            variant="ghost"
            onClick={() => advance('')}
            disabled={pending}
            data-testid="diag-skip"
          >
            {t('skip')}
          </Button>
        </div>
      </Card>
    </div>
  );
}
