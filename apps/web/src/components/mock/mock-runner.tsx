'use client';

import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { Clock, Flag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { QuestionView } from '@/components/practice/question-view';
import { MatchingSet } from '@/components/mock/matching-set';
import { cn, taskLabel } from '@/lib/utils';
import { ReferenceSheet } from '@/components/sat/reference-sheet';
import type { PublicQuestion } from '@/lib/services/practice';
import { saveMockAnswerAction, submitMockModuleAction } from '@/app/[locale]/(app)/mock/actions';

function fmt(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function MockRunner({
  resultId,
  moduleNo,
  questions,
  initialResponses,
  deadline,
  heading,
  saveAction = saveMockAnswerAction,
  submitAction = submitMockModuleAction,
  resultPath = `/mock/result/${resultId}`,
  taskLabels,
  sat = false,
}: {
  resultId: string;
  moduleNo: 1 | 2;
  questions: PublicQuestion[];
  initialResponses: Record<string, string>;
  deadline: number;
  /** Header text (defaults to "Module N"). */
  heading?: string;
  /** Server actions — default to the SAT mock test; program exams pass their own. */
  saveAction?: (
    resultId: string,
    questionId: string,
    response: string,
    ms?: number,
  ) => Promise<void>;
  submitAction?: (resultId: string) => Promise<string>;
  resultPath?: string;
  /** Official task numbers (e.g. EGE "13", Milliy sertifikat "36a" → "36 a)") shown instead of 1..n. */
  taskLabels?: string[];
  /** SAT: time per question, "mark for review" and the reference sheet */
  sat?: boolean;
}) {
  const t = useTranslations('mock');
  const [confirming, setConfirming] = useState(false);
  const router = useRouter();
  const [i, setI] = useState(0);
  const [responses, setResponses] = useState(initialResponses);
  const unanswered = questions.filter((x) => !(responses[x.id] ?? '').trim()).length;
  const [left, setLeft] = useState(deadline - Date.now());
  const [pending, start] = useTransition();
  const submitted = useRef(false);
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  /** when the current question was opened (or its time last saved) */
  const openedAt = useRef(Date.now());
  const spent = () => {
    const ms = Date.now() - openedAt.current;
    openedAt.current = Date.now();
    return ms;
  };
  const q = questions[i]!;
  // a matching task (Milliy sertifikat 33–35) is answered on one screen: [from, to] of its questions
  let from = i;
  let to = i;
  if (q.set) {
    while (from > 0 && questions[from - 1]!.set === q.set) from--;
    while (to < questions.length - 1 && questions[to + 1]!.set === q.set) to++;
  }
  const label = (n: number) => (taskLabels?.[n] ? taskLabel(taskLabels[n]) : String(n + 1));

  const save = useCallback(
    (qid: string, v: string) =>
      void saveAction(resultId, qid, v, sat ? spent() : undefined).catch(() => {}),
    [resultId, saveAction, sat],
  );

  // a typed answer that has not been saved yet must not be lost when the time runs out
  const typed = useRef<{ id: string; v: string } | null>(null);
  useEffect(() => {
    typed.current =
      responses[q.id] !== undefined || sat ? { id: q.id, v: responses[q.id] ?? '' } : null;
  }, [q.id, responses, sat]);

  const submit = useCallback(() => {
    if (submitted.current) return;
    submitted.current = true;
    if (typed.current) save(typed.current.id, typed.current.v);
    start(async () => {
      const mod = await submitAction(resultId);
      if (mod === 'done') router.push(resultPath);
      else router.refresh();
    });
  }, [resultId, router, submitAction, resultPath, save]);

  useEffect(() => {
    const id = setInterval(() => {
      const l = deadline - Date.now();
      setLeft(l);
      if (l <= 0) submit(); // time is up: auto-submit the module
    }, 1000);
    return () => clearInterval(id);
  }, [deadline, submit]);

  const setAnswer = (v: string, target: PublicQuestion = q) => {
    setResponses((r) => ({ ...r, [target.id]: v }));
    if (target.type === 'multiple_choice') save(target.id, v);
  };
  const go = (n: number) => {
    // SAT: the time of a skipped question is kept too
    if (responses[q.id] !== undefined || sat) save(q.id, responses[q.id] ?? '');
    setI(n);
  };
  const answered = questions.filter((x) => (responses[x.id] ?? '').trim()).length;

  return (
    <div className="space-y-4" data-testid={`mock-module-${moduleNo}`}>
      <div className="sticky top-14 z-20 flex items-center gap-3 rounded-xl border border-border bg-card/95 p-2 backdrop-blur">
        <span className="font-semibold">{heading ?? t('module', { n: moduleNo })}</span>
        <span
          className={cn('flex items-center gap-1 tabular-nums', left < 5 * 60_000 && 'text-danger')}
          aria-label={t('timeLeft')}
        >
          <Clock className="h-4 w-4" aria-hidden /> {fmt(left)}
        </span>
        <span className="ml-auto text-sm text-muted-foreground">
          {t('answered', { n: answered, total: questions.length })}
        </span>
      </div>
      <nav className="flex flex-wrap gap-1" aria-label="questions">
        {questions.map((x, n) => (
          <button
            key={x.id}
            onClick={() => go(n)}
            aria-label={t('question', { n: label(n) })}
            aria-current={n === i ? 'step' : undefined}
            className={cn(
              'relative h-8 min-w-8 rounded-md border px-1 text-xs',
              n >= from && n <= to
                ? 'border-primary bg-primary text-primary-foreground'
                : (responses[x.id] ?? '').trim()
                  ? 'border-primary/40 bg-accent'
                  : 'border-border',
            )}
          >
            {label(n)}
            {marked[x.id] && (
              <span
                className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-warning"
                aria-hidden
              />
            )}
          </button>
        ))}
      </nav>
      {sat && <ReferenceSheet />}
      <Card className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            {t('question', { n: to > from ? `${label(from)}–${label(to)}` : label(i) })}
          </p>
          {sat && (
            <Button
              variant="ghost"
              size="sm"
              aria-pressed={!!marked[q.id]}
              onClick={() => setMarked((m) => ({ ...m, [q.id]: !m[q.id] }))}
              data-testid="mock-mark"
            >
              <Flag
                className={cn('h-4 w-4', marked[q.id] && 'fill-warning text-warning')}
                aria-hidden
              />
              {t('mark')}
            </Button>
          )}
        </div>
        {to > from ? (
          <MatchingSet
            key={q.set}
            questions={questions.slice(from, to + 1)}
            labels={questions.slice(from, to + 1).map((_, k) => label(from + k))}
            responses={responses}
            onChange={(x, v) => setAnswer(v, x)}
            disabled={pending}
          />
        ) : (
          <QuestionView
            key={q.id}
            q={q}
            value={responses[q.id] ?? ''}
            onChange={(v) => setAnswer(v)}
            disabled={pending}
          />
        )}
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => go(Math.max(0, from - 1))} disabled={from === 0}>
            ←
          </Button>
          <Button
            variant="outline"
            onClick={() => go(Math.min(questions.length - 1, to + 1))}
            disabled={to === questions.length - 1}
            data-testid="mock-next"
          >
            →
          </Button>
        </div>
        {/* finishing is irreversible: a separate, confirmed step away from the arrows */}
        <div className="border-t border-border pt-3">
          {confirming ? (
            <div className="space-y-2 rounded-lg bg-warning/10 p-3" data-testid="mock-confirm">
              <p className="text-sm">
                {unanswered > 0 ? t('confirmUnanswered', { n: unanswered }) : t('confirmAll')}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() => {
                    setConfirming(false);
                    submit();
                  }}
                  disabled={pending}
                  data-testid="mock-submit-confirm"
                >
                  {moduleNo === 1 ? t('submitModule') : t('finish')}
                </Button>
                <Button variant="outline" onClick={() => setConfirming(false)}>
                  {t('keepWorking')}
                </Button>
              </div>
            </div>
          ) : (
            <Button
              variant="ghost"
              onClick={() => setConfirming(true)}
              disabled={pending}
              data-testid="mock-submit"
            >
              {moduleNo === 1 ? t('submitModule') : t('finish')}…
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
