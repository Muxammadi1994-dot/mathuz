'use client';

import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { CheckCircle2, Lightbulb, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { MathText } from '@/components/math/math-text';
import { QuestionView } from './question-view';
import { SocraticTutor } from './socratic-tutor';
import { createBoardAction } from '@/app/[locale]/(app)/board/actions';
import { PhotoCheck } from '@/components/photo/photo-check';
import {
  hintAction,
  nextQuestionAction,
  solutionAction,
  submitAnswerAction,
} from '@/app/[locale]/(app)/practice/actions';
import type { PublicQuestion, SubmitResult } from '@/lib/services/practice';

export interface TutorSlotProps {
  question: PublicQuestion;
  lastResponse: string;
  attemptNo: number;
}

export function PracticeSession({
  skillId,
  initial,
  initialMastery,
  tutor = true,
  level,
}: {
  skillId: string;
  initial: PublicQuestion | null;
  initialMastery: number;
  /** Show the Socratic AI tutor after wrong answers. */
  tutor?: boolean;
  /** fixed practice level after a lesson (a / b / c); otherwise adaptive */
  level?: string;
}) {
  const t = useTranslations('practice');
  const tb = useTranslations('board');
  const [q, setQ] = useState<PublicQuestion | null>(initial);
  const [value, setValue] = useState('');
  const [hints, setHints] = useState<string[]>([]);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [solution, setSolution] = useState<{ steps: string[]; answer: string } | null>(null);
  const [mastery, setMastery] = useState(initialMastery);
  const [lastWrong, setLastWrong] = useState('');
  const [pending, start] = useTransition();
  const startedAt = useRef(Date.now());

  const done = !!result?.correct || !!solution;

  const reset = useCallback((next: PublicQuestion | null) => {
    setQ(next);
    setValue('');
    setHints([]);
    setResult(null);
    setSolution(null);
    setLastWrong('');
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (result?.solution && result.correctAnswer)
      setSolution({ steps: result.solution, answer: result.correctAnswer });
  }, [result]);

  if (!q) return <p className="text-muted-foreground">{t('empty')}</p>;

  const submit = () => {
    if (!value.trim() || done) return;
    start(async () => {
      const r = await submitAnswerAction({
        questionId: q.id,
        response: value,
        hintsUsed: hints.length,
        durationMs: Date.now() - startedAt.current,
      });
      setResult(r);
      if (!r.invalid) setMastery(r.pKnown);
      if (!r.correct && !r.invalid) setLastWrong(value);
    });
  };

  const nextHint = () =>
    start(async () => {
      const h = await hintAction(q.id, hints.length);
      if (h) setHints((p) => [...p, h]);
    });

  const showSolution = () => start(async () => setSolution(await solutionAction(q.id)));
  const next = () => start(async () => reset(await nextQuestionAction(skillId, q.id, level)));

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">{t('mastery')}</span>
        <Progress value={mastery} className="flex-1" label={t('mastery')} />
        <span className="w-10 text-right text-sm tabular-nums">{Math.round(mastery * 100)}%</span>
      </div>
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <Badge>{t('difficulty', { level: q.difficulty })}</Badge>
          {result && !result.invalid && (
            <span className="text-xs text-muted-foreground">
              {t('attempt', { n: result.attemptNo })}
            </span>
          )}
        </div>
        <QuestionView
          q={q}
          value={value}
          onChange={setValue}
          disabled={done || pending}
          onSubmit={submit}
        />

        <div aria-live="polite" data-testid="feedback">
          {result?.invalid && <p className="text-sm text-warning">{t('invalid')}</p>}
          {result && !result.invalid && result.correct && (
            <p className="flex items-center gap-2 font-medium text-success">
              <CheckCircle2 className="h-5 w-5" aria-hidden /> {t('correct', { xp: result.xp })}
            </p>
          )}
          {result && !result.invalid && !result.correct && (
            <p className="flex items-center gap-2 font-medium text-danger">
              <XCircle className="h-5 w-5" aria-hidden /> {t('incorrect')}
            </p>
          )}
        </div>

        {hints.length > 0 && (
          <ul className="space-y-2" data-testid="hints">
            {hints.map((h, i) => (
              <li key={i} className="flex gap-2 rounded-lg bg-accent p-3 text-sm">
                <Lightbulb className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                <MathText text={h} />
              </li>
            ))}
          </ul>
        )}

        {tutor && result && !result.correct && !result.invalid && !solution && (
          <SocraticTutor question={q} lastResponse={lastWrong} attemptNo={result.attemptNo} />
        )}

        {solution && (
          <div className="space-y-2 rounded-lg border border-border p-3" data-testid="solution">
            <p className="font-medium">{t('solution')}</p>
            <ol className="list-decimal space-y-1 pl-5 text-sm">
              {solution.steps.map((s, i) => (
                <MathText key={i} as="li" text={s} />
              ))}
            </ol>
            <p className="text-sm">
              <MathText text={t('correctAnswer', { answer: solution.answer })} />
            </p>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {!done && (
            <>
              <Button onClick={submit} disabled={pending || !value.trim()} data-testid="check-btn">
                {t('check')}
              </Button>
              <Button
                variant="outline"
                onClick={nextHint}
                disabled={pending || hints.length >= 3}
                data-testid="hint-btn"
              >
                <Lightbulb className="h-4 w-4" aria-hidden />
                {hints.length >= 3 ? t('noMoreHints') : t('hint', { n: hints.length + 1 })}
              </Button>
              <Button
                variant="ghost"
                onClick={showSolution}
                disabled={pending}
                data-testid="solution-btn"
              >
                {t('showSolution')}
              </Button>
              <form action={createBoardAction}>
                <input type="hidden" name="questionId" value={q.id} />
                <input type="hidden" name="title" value={tb('solveOnBoard')} />
                <Button variant="ghost" type="submit" data-testid="solve-on-board">
                  {tb('solveOnBoard')}
                </Button>
              </form>
            </>
          )}
          {done && (
            <Button onClick={next} disabled={pending} data-testid="next-btn">
              {t('next')}
            </Button>
          )}
        </div>
        {/* solved it on paper? the AI checks the notebook photo line by line */}
        <PhotoCheck key={q.id} problem={{ kind: 'question', id: q.id }} />
      </Card>
    </div>
  );
}
