'use client';

import { useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MathText } from '@/components/math/math-text';
import { socraticAction } from '@/app/[locale]/(app)/practice/actions';
import type { TutorSlotProps } from './practice-session';

/** "Ask the AI tutor" after a wrong answer: a guiding question, never the answer itself. */
export function SocraticTutor({ question, lastResponse, attemptNo }: TutorSlotProps) {
  const t = useTranslations('practice');
  const ta = useTranslations('aiLimit');
  const [msgs, setMsgs] = useState<{ attempt: number; text: string }[]>([]);
  const [pending, start] = useTransition();
  const asked = msgs.some((m) => m.attempt === attemptNo);
  return (
    <div className="space-y-2">
      {msgs.map((m, i) => (
        <div
          key={i}
          className="flex gap-2 rounded-lg border border-primary/30 bg-accent/50 p-3 text-sm"
          data-testid="tutor-msg"
        >
          <Bot className="h-4 w-4 shrink-0 text-primary" aria-hidden />
          <MathText text={m.text} />
        </div>
      ))}
      {!asked && (
        <Button
          variant="outline"
          size="sm"
          disabled={pending}
          data-testid="tutor-btn"
          onClick={() =>
            start(async () => {
              const r = await socraticAction(question.id, lastResponse);
              setMsgs((p) => [
                ...p,
                {
                  attempt: attemptNo,
                  text:
                    'error' in r
                      ? `${ta((['plan', 'daily', 'monthly', 'budget'].includes(r.reason ?? '') ? r.reason : 'daily') as 'plan', { limit: '' })}`
                      : r.message,
                },
              ]);
            })
          }
        >
          <Bot className="h-4 w-4" aria-hidden /> {pending ? t('tutorThinking') : t('askTutor')}
        </Button>
      )}
    </div>
  );
}
