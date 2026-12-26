'use client';

import { useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { QuestionView } from '@/components/practice/question-view';
import type { PublicQuestion } from '@/lib/services/practice';
import { submitAssignmentAction } from '@/app/[locale]/(app)/homework/actions';

export function HomeworkRunner({
  assignmentId,
  questions,
}: {
  assignmentId: string;
  questions: PublicQuestion[];
}) {
  const t = useTranslations('homework');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [pending, start] = useTransition();
  const [confirm, setConfirm] = useState(false);
  const empty = questions.filter((q) => !(answers[q.id] ?? '').trim()).length;
  const submit = () => start(() => submitAssignmentAction(assignmentId, answers));
  return (
    <div className="space-y-3">
      {questions.map((q, i) => (
        <Card key={q.id} className="space-y-2" data-testid="hw-question">
          <p className="text-sm text-muted-foreground">{i + 1}.</p>
          <QuestionView
            q={q}
            value={answers[q.id] ?? ''}
            onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))}
            disabled={pending}
          />
        </Card>
      ))}
      {confirm && empty > 0 ? (
        <Card className="space-y-3 border-warning/50" role="alert">
          <p className="text-sm">{t('emptyWarning', { n: empty })}</p>
          <div className="flex flex-wrap gap-2">
            <Button onClick={submit} disabled={pending} data-testid="hw-confirm">
              {t('submitAnyway')}
            </Button>
            <Button variant="outline" onClick={() => setConfirm(false)} disabled={pending}>
              {t('keepSolving')}
            </Button>
          </div>
        </Card>
      ) : (
        <Button
          onClick={() => (empty > 0 ? setConfirm(true) : submit())}
          disabled={pending}
          data-testid="hw-submit"
        >
          {t('submit')}
        </Button>
      )}
    </div>
  );
}
