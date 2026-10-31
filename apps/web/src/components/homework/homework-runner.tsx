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
      <Button
        onClick={() => start(() => submitAssignmentAction(assignmentId, answers))}
        disabled={pending}
        data-testid="hw-submit"
      >
        {t('submit')}
      </Button>
    </div>
  );
}
