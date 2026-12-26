'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  Download,
  Printer,
  HelpCircle,
  Maximize2,
  Minimize2,
  MessageCircleQuestion,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import type { ExcalidrawImperativeAPI } from '@excalidraw/excalidraw/types';
import type { Remedial, StageLesson, StageStep } from '@mathuz/ai';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MathText } from '@/components/math/math-text';
import { AskBox } from '@/components/lesson/ask-box';
import { CheckQuestion } from '@/components/lesson/check-question';
import { MicButton } from '@/components/voice/mic-button';
import { createTts } from '@/lib/voice/client';
import { toSpeech, type SpeechLocale } from '@/lib/voice/math-speech';
import type { SpeechHandle, VoiceProviderId } from '@/lib/voice/types';
import { renderLatexMaterial, toStandaloneTex, type MaterialLocale } from '@/lib/latex/render';
import { cn } from '@/lib/utils';
import type { StageSource } from '@/lib/services/stage';
import {
  finishLessonAction,
  noteConfusedAction,
  remedialAction,
  saveStageProgressAction,
} from '@/app/[locale]/(app)/stage/actions';
import { BoardRunner } from './board-runner';

const StageBoard = dynamic(() => import('./stage-board'), {
  ssr: false,
  loading: () => <div className="h-full animate-pulse bg-muted" />,
});

type Status = 'idle' | 'playing' | 'paused' | 'check' | 'asking' | 'done';
const SPEEDS = [0.75, 1, 1.25, 1.5];

/**
 * Split-screen AI lesson (SPEC-2 §2): textbook material on the left, the teacher's board on the right.
 * Each step: highlight the material section, speak, write/draw on the board in sync, optionally ask a question.
 * The student can pause or interrupt with a question at any time; progress is saved for resuming.
 */
export function StagePlayer({
  source,
  lesson,
  locale,
  voice,
  mic,
  startStep = 0,
  practiceSkillId,
}: {
  source: StageSource;
  lesson: StageLesson;
  locale: string;
  voice: VoiceProviderId;
  /** speech recognition for spoken questions */
  mic: VoiceProviderId;
  startStep?: number;
  /** the concept practised after the lesson in three levels (A / B / C) */
  practiceSkillId?: string;
}) {
  const t = useTranslations('stage');
  const [api, setApi] = useState<ExcalidrawImperativeAPI | null>(null);
  const [step, setStep] = useState(Math.min(startStep, lesson.steps.length));
  const [status, setStatus] = useState<Status>(startStep >= lesson.steps.length ? 'done' : 'idle');
  /** Personal homework given at the end of the lesson (false = none available). */
  const [homework, setHomework] = useState<{ id: string; count: number } | false | null>(null);
  const [noted, setNoted] = useState(false);
  const [rate, setRate] = useState(1);
  const [subtitle, setSubtitle] = useState('');
  const [tab, setTab] = useState<'material' | 'board'>('board');
  const runner = useRef<BoardRunner | null>(null);
  const speech = useRef<SpeechHandle | null>(null);
  const token = useRef(0);
  const tts = useMemo(() => createTts(voice), [voice]);
  // the first step is ready by the time the student presses play
  useEffect(() => {
    const first = lesson.steps[Math.min(startStep, lesson.steps.length - 1)];
    if (first) tts.prefetch?.(toSpeech(first.say, locale as SpeechLocale), locale as SpeechLocale);
    // only on open
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tts]);
  const material = useMemo(
    () => renderLatexMaterial(lesson.materialLatex, locale as MaterialLocale),
    [lesson.materialLatex, locale],
  );
  const materialRef = useRef<HTMLDivElement | null>(null);
  const rateRef = useRef(rate);
  rateRef.current = rate;

  const [activeRef, setActiveRef] = useState<string | null>(null);
  const highlight = useCallback((ref?: string) => {
    setActiveRef(ref ?? null);
    if (!ref) return;
    const el = [
      ...(materialRef.current?.querySelectorAll<HTMLElement>('section[data-ref]') ?? []),
    ].find((x) => x.dataset.ref === ref);
    el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, []);

  const freshRunner = useCallback(() => {
    runner.current?.cancel();
    runner.current = api ? new BoardRunner(api) : null;
    return runner.current;
  }, [api]);

  /** Restore the board up to (not including) step `n` without animation. */
  const restore = useCallback(
    async (n: number) => {
      const r = freshRunner();
      if (r) await r.replay(lesson.steps.slice(0, n));
    },
    [freshRunner, lesson.steps],
  );

  useEffect(() => {
    if (api) void restore(step);
    // only when the board becomes available
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [api]);

  const speak = (text: string) =>
    new Promise<void>((resolve) => {
      speech.current = tts.speak(toSpeech(text, locale as SpeechLocale), {
        locale: locale as SpeechLocale,
        rate: rateRef.current,
        onEnd: resolve,
        onError: () => resolve(),
      });
    });

  const runFrom = useCallback(
    async (i: number) => {
      const my = ++token.current;
      const r = runner.current ?? freshRunner();
      if (!r) return;
      for (let k = i; k < lesson.steps.length; k++) {
        if (my !== token.current) return;
        const s = lesson.steps[k]!;
        setStep(k);
        setStatus('playing');
        // the next step's clip is prepared while this one is spoken (no pause between steps)
        const next = lesson.steps[k + 1];
        if (next)
          tts.prefetch?.(toSpeech(next.say, locale as SpeechLocale), locale as SpeechLocale);
        // remember where the student is (they may leave in the middle of a step)
        void saveStageProgressAction(source, k, false);
        setSubtitle(s.say);
        highlight(s.materialRef);
        const est = (toSpeech(s.say, locale as SpeechLocale).length * 65) / rateRef.current;
        try {
          await Promise.all([speak(s.say), r.runStep(s.board, est)]);
        } catch {
          return; // cancelled (navigation)
        }
        if (my !== token.current) return;
        void saveStageProgressAction(source, k + 1, k + 1 >= lesson.steps.length);
        if (s.check) {
          setStatus('check');
          return; // continue() resumes from k + 1
        }
      }
      if (my === token.current) {
        setStep(lesson.steps.length);
        setStatus('done');
        setSubtitle(lesson.summary);
        highlight(undefined);
        void finishLessonAction(source, locale).then((h) => setHomework(h ?? false));
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [freshRunner, lesson, locale, source, highlight],
  );

  /**
   * Adaptive detour after a wrong check answer: the teacher works a simpler example on a new board page and asks a
   * new check; afterwards the lesson board is restored and the lesson goes on from the next step.
   */
  const [detour, setDetour] = useState<{ steps: StageStep[]; returnTo: number } | null>(null);
  const [remedial, setRemedial] = useState<Remedial | 'loading' | null>(null);
  /** right answers in a row on the first try: the student may skip the rest of a part they already know */
  const [streak, setStreak] = useState(0);
  const runDetour = async (steps: StageStep[], returnTo: number) => {
    const my = ++token.current;
    const r = runner.current ?? freshRunner();
    if (!r) return;
    setDetour({ steps, returnTo });
    for (const s of steps) {
      if (my !== token.current) return;
      setStatus('playing');
      setSubtitle(s.say);
      const est = (toSpeech(s.say, locale as SpeechLocale).length * 65) / rateRef.current;
      try {
        await Promise.all([speak(s.say), r.runStep(s.board, est)]);
      } catch {
        return;
      }
    }
    if (my === token.current) setStatus('check');
  };
  const endDetour = async (returnTo: number) => {
    stopAll();
    setDetour(null);
    setRemedial(null);
    await restore(returnTo);
    void runFrom(returnTo);
  };
  const onCheckAnswer = (picked: number, correct: boolean) => {
    if (detour) return; // the detour's own check: just feedback
    if (correct) {
      setStreak((n) => n + 1);
      return;
    }
    setStreak(0);
    // remember the part for the next lessons, and prepare the teacher's detour
    const part = [...segments].reverse().find((sg) => step >= sg.firstStep) ?? segments[0];
    void noteConfusedAction(source, locale, {
      id: part?.id ?? `step-${step}`,
      title: part?.title ?? lesson.title,
      step: part?.firstStep ?? step,
    });
    setRemedial('loading');
    void remedialAction(source, locale, step, picked)
      .then((r) => setRemedial(r))
      .catch(() => setRemedial(null));
  };

  const stopAll = () => {
    token.current++;
    speech.current?.stop();
  };

  const play = () => {
    if (status === 'paused') {
      runner.current?.resume();
      speech.current?.resume();
      setStatus('playing');
      return;
    }
    if (status === 'done') return restart();
    void runFrom(step);
  };
  const pause = () => {
    runner.current?.pause();
    speech.current?.pause();
    setStatus('paused');
  };
  const jump = async (n: number) => {
    stopAll();
    setDetour(null);
    setRemedial(null);
    const target = Math.max(0, Math.min(lesson.steps.length - 1, n));
    await restore(target);
    void runFrom(target);
  };
  const restart = () => void jump(0);
  /** "I didn't get it": opens the question box with this question already sent. */
  const [preset, setPreset] = useState<string | undefined>(undefined);
  /** Lesson parts (planned lessons): chips to jump between them. */
  const segments =
    (lesson as StageLesson & { segments?: { id: string; title: string; firstStep: number }[] })
      .segments ?? [];
  /** Status to return to after a question; 'resume' = the teacher was talking and should continue. */
  const resumeAfterAsk = useRef<Status | 'resume'>('idle');
  const ask = () => {
    if (status === 'asking') return;
    resumeAfterAsk.current = status === 'playing' ? 'resume' : status;
    if (status === 'playing') {
      runner.current?.pause();
      speech.current?.pause();
    }
    setStatus('asking');
  };
  const backFromAsk = () => {
    setPreset(undefined);
    const prev = resumeAfterAsk.current;
    if (prev === 'resume') {
      // continue exactly where the teacher was interrupted
      runner.current?.resume();
      speech.current?.resume();
      setStatus('playing');
    } else setStatus(prev);
  };

  const current = lesson.steps[Math.min(step, lesson.steps.length - 1)];
  const detourCheck = detour?.steps[detour.steps.length - 1]?.check;
  /** the part after the one being taught (for "I know this part — skip ahead") */
  const nextPart = segments.find((sg) => sg.firstStep > step);
  /** Focus mode: collapse the app menu and give the lesson the whole screen. */
  const rootRef = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);
  useEffect(() => {
    const h = () => setFull(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', h);
    return () => document.removeEventListener('fullscreenchange', h);
  }, []);
  const focus = () => {
    window.dispatchEvent(new Event('om:sidebar-collapse'));
    if (document.fullscreenElement) void document.exitFullscreen?.().catch(() => {});
    else void rootRef.current?.requestFullscreen?.().catch(() => {});
  };

  const downloadTex = () => {
    const blob = new Blob(
      [toStandaloneTex(lesson.title, lesson.materialLatex, locale as MaterialLocale)],
      { type: 'application/x-tex' },
    );
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'onlinemath-lesson.tex';
    a.click();
  };

  return (
    <div
      ref={rootRef}
      className={cn('space-y-2 bg-background', full && 'overflow-auto p-4')}
      data-testid="stage"
      data-status={status}
      data-step={step}
    >
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-xl font-bold">{lesson.title}</h1>
        <Button
          size="sm"
          variant="ghost"
          onClick={focus}
          data-testid="stage-focus"
          title={t('focus')}
        >
          {full ? (
            <Minimize2 className="h-4 w-4" aria-hidden />
          ) : (
            <Maximize2 className="h-4 w-4" aria-hidden />
          )}
          <span className="hidden sm:inline">{full ? t('exitFocus') : t('focus')}</span>
        </Button>
        <div className="flex rounded-lg border border-border p-0.5 lg:hidden" role="tablist">
          {(['material', 'board'] as const).map((x) => (
            <button
              key={x}
              role="tab"
              aria-selected={tab === x}
              onClick={() => setTab(x)}
              className={cn('rounded-md px-3 py-1 text-sm', tab === x && 'bg-accent text-primary')}
            >
              {t(x)}
            </button>
          ))}
        </div>
      </div>
      <div
        className={cn(
          'grid gap-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]',
          full ? 'lg:h-[calc(100dvh-110px)]' : 'lg:h-[calc(100dvh-190px)]',
        )}
      >
        <Card
          className={cn(
            'flex min-h-0 min-w-0 flex-col p-0',
            tab !== 'material' && 'hidden lg:flex',
          )}
        >
          <div className="flex items-center justify-between border-b border-border px-3 py-2">
            <span className="text-sm font-medium">{t('material')}</span>
            {source.kind === 'topic' && (
              <Button asChild size="sm" variant="ghost">
                <a
                  href={`/${locale}/stage/topic/${source.id}/print`}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="stage-print"
                >
                  <Printer className="h-4 w-4" aria-hidden /> {t('print')}
                </a>
              </Button>
            )}
            <Button size="sm" variant="ghost" onClick={downloadTex}>
              <Download className="h-4 w-4" aria-hidden /> {t('downloadTex')}
            </Button>
          </div>
          {activeRef && (
            <style>{`[data-testid="stage-material"] section[data-ref="${activeRef.replace(/["\\]/g, '')}"]{background:color-mix(in srgb,var(--primary) 10%,transparent);outline:2px solid color-mix(in srgb,var(--primary) 35%,transparent)}`}</style>
          )}
          <div
            ref={materialRef}
            data-active-ref={activeRef ?? ''}
            className="tex-material min-h-0 flex-1 overflow-y-auto px-3 py-2 max-lg:max-h-[70vh]"
            data-testid="stage-material"
            dangerouslySetInnerHTML={{ __html: material }}
          />
        </Card>
        <div
          className={cn('flex min-h-0 min-w-0 flex-col gap-2', tab !== 'board' && 'hidden lg:flex')}
        >
          <div
            className="flex flex-wrap items-center gap-1 rounded-xl border border-border bg-card p-1.5"
            data-testid="stage-controls"
          >
            {status === 'playing' ? (
              <Button size="sm" onClick={pause} data-testid="stage-pause">
                <Pause className="h-4 w-4" aria-hidden /> {t('pause')}
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={play}
                disabled={!api || status === 'check' || status === 'asking'}
                data-testid="stage-play"
              >
                <Play className="h-4 w-4" aria-hidden />{' '}
                {status === 'paused' ? t('resume') : status === 'done' ? t('restart') : t('start')}
              </Button>
            )}
            <Button
              size="icon"
              variant="ghost"
              onClick={() => void jump(step - 1)}
              disabled={!api || step === 0}
              aria-label={t('prev')}
              title={t('prev')}
            >
              <SkipBack className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => void jump(step + 1)}
              disabled={!api || step >= lesson.steps.length - 1}
              aria-label={t('next')}
              title={t('next')}
              data-testid="stage-next"
            >
              <SkipForward className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={restart}
              disabled={!api}
              aria-label={t('restart')}
              title={t('restart')}
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
            <span className="px-1 text-sm tabular-nums" data-testid="stage-step">
              {t('step', {
                n: Math.min(step + 1, lesson.steps.length),
                total: lesson.steps.length,
              })}
            </span>
            <select
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="h-8 rounded-md border border-border bg-card px-1 text-sm"
              aria-label="speed"
            >
              {SPEEDS.map((s) => (
                <option key={s} value={s}>
                  {s}×
                </option>
              ))}
            </select>
            <Button
              size="sm"
              variant="ghost"
              className="ml-auto"
              onClick={() => {
                setPreset(t('confusedQuestion'));
                ask();
                // remember the part, so the next lessons start by revisiting it
                const part =
                  [...segments].reverse().find((sg) => step >= sg.firstStep) ?? segments[0];
                void noteConfusedAction(source, locale, {
                  id: part?.id ?? `step-${step}`,
                  title: part?.title ?? lesson.title,
                  step: part?.firstStep ?? step,
                }).then(() => setNoted(true));
              }}
              disabled={status === 'asking'}
              data-testid="stage-confused"
            >
              <HelpCircle className="h-4 w-4" aria-hidden /> {t('confused')}
            </Button>
            <Button size="sm" variant="outline" onClick={ask} data-testid="stage-ask">
              <MessageCircleQuestion className="h-4 w-4" aria-hidden /> {t('ask')}
            </Button>
          </div>
          {segments.length > 1 && (
            <nav
              aria-label={t('parts')}
              className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1"
              data-testid="stage-segments"
            >
              {segments.map((sg, i) => {
                const on =
                  step >= sg.firstStep &&
                  (i === segments.length - 1 || step < segments[i + 1]!.firstStep);
                const passed = step >= (segments[i + 1]?.firstStep ?? lesson.steps.length);
                return (
                  <button
                    key={sg.id}
                    type="button"
                    onClick={() => void jump(sg.firstStep)}
                    disabled={!api}
                    aria-current={on ? 'step' : undefined}
                    className={cn(
                      'shrink-0 rounded-full border px-3 py-1 text-xs transition-colors',
                      on
                        ? 'border-primary bg-primary text-primary-foreground'
                        : passed
                          ? 'border-success/40 bg-success/10 text-success'
                          : 'border-border hover:bg-muted',
                    )}
                  >
                    {i + 1}. {sg.title}
                  </button>
                );
              })}
            </nav>
          )}
          <div
            className="relative min-h-[360px] flex-1 overflow-hidden rounded-xl border border-border max-lg:h-[55vh]"
            data-testid="stage-board"
          >
            <StageBoard locale={locale} onApi={setApi} />
          </div>
          {subtitle && (
            <div
              className="rounded-lg bg-card px-3 py-2 text-sm shadow-sm"
              aria-live="polite"
              data-testid="stage-subtitle"
            >
              <MathText text={subtitle} />
            </div>
          )}
          {status === 'check' && detour && detourCheck && (
            <Card
              className="space-y-2 max-lg:fixed max-lg:inset-x-2 max-lg:bottom-2 max-lg:z-40 max-lg:max-h-[70vh] max-lg:overflow-y-auto max-lg:shadow-2xl border-primary/40"
              data-testid="stage-detour-check"
            >
              <p className="text-sm font-medium">{t('detourCheck')}</p>
              <CheckQuestion key="detour" check={detourCheck} index={step} />
              <Button
                size="sm"
                onClick={() => void endDetour(detour.returnTo)}
                data-testid="stage-detour-continue"
              >
                {t('backToLessonFlow')}
              </Button>
            </Card>
          )}
          {status === 'check' && !detour && current?.check && (
            <Card
              className="space-y-2 max-lg:fixed max-lg:inset-x-2 max-lg:bottom-2 max-lg:z-40 max-lg:max-h-[70vh] max-lg:overflow-y-auto max-lg:shadow-2xl"
              data-testid="stage-check"
            >
              <p className="text-sm font-medium">{t('check')}</p>
              <CheckQuestion
                key={`check-${step}`}
                check={current.check}
                index={step}
                onAnswer={onCheckAnswer}
                holdAnswer
              />
              {remedial === 'loading' && (
                <p className="text-sm text-muted-foreground" data-testid="stage-remedial-loading">
                  {t('remedialLoading')}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {remedial && remedial !== 'loading' && (
                  <Button
                    size="sm"
                    onClick={() => void runDetour(remedial.steps, step + 1)}
                    data-testid="stage-remedial"
                  >
                    {t('remedialStart')}
                  </Button>
                )}
                <Button
                  size="sm"
                  variant={remedial && remedial !== 'loading' ? 'outline' : 'default'}
                  onClick={() => {
                    setRemedial(null);
                    void runFrom(step + 1);
                  }}
                  data-testid="stage-continue"
                >
                  {t('continue')}
                </Button>
                {streak >= 2 && nextPart && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setStreak(0);
                      void jump(nextPart.firstStep);
                    }}
                    data-testid="stage-skip-part"
                  >
                    {t('skipPart', { title: nextPart.title })}
                  </Button>
                )}
              </div>
            </Card>
          )}
          {status === 'asking' && (
            <Card
              className="space-y-2 max-lg:fixed max-lg:inset-x-2 max-lg:bottom-2 max-lg:z-40 max-lg:max-h-[70vh] max-lg:overflow-y-auto max-lg:shadow-2xl"
              data-testid="stage-askbox"
            >
              {/* above the answer, so it does not move while the answer streams in */}
              <Button size="sm" variant="outline" onClick={backFromAsk} data-testid="stage-back">
                {t('backToLesson')}
              </Button>
              <AskBox
                key={preset ?? 'ask'}
                autoAsk={preset}
                topicId=""
                locale={locale}
                variant={0}
                endpoint={{
                  url: '/api/stage/ask',
                  body: (question) => ({ source, step, question, locale }),
                }}
                extra={(set) => <MicButton locale={locale} provider={mic} onText={set} />}
              />
            </Card>
          )}
          {noted && status === 'asking' && (
            <p className="text-xs text-muted-foreground" data-testid="stage-noted">
              {t('noted')}
            </p>
          )}
          {status === 'done' && (
            <p className="text-center font-medium text-success" data-testid="stage-done">
              {t('done')}
            </p>
          )}
          {status === 'done' && practiceSkillId && (
            <Card className="space-y-2" data-testid="stage-practice-levels">
              <p className="text-sm font-medium">{t('practiceLevels')}</p>
              <div className="flex flex-wrap gap-2">
                {(['a', 'b', 'c'] as const).map((lv) => (
                  <Button key={lv} asChild size="sm" variant={lv === 'b' ? 'default' : 'outline'}>
                    <a
                      href={`/${locale}/practice/${practiceSkillId}?level=${lv}`}
                      data-testid={`stage-practice-${lv}`}
                    >
                      {t(`practiceLevel.${lv}`)}
                    </a>
                  </Button>
                ))}
              </div>
            </Card>
          )}
          {status === 'done' && homework && (
            <Card
              className="flex flex-wrap items-center gap-3 border-primary/40 bg-primary/5"
              data-testid="stage-homework"
            >
              <p className="flex-1 text-sm">{t('homeworkReady', { n: homework.count })}</p>
              <Button asChild size="sm">
                <a href={`/${locale}/homework/${homework.id}`} data-testid="stage-homework-start">
                  {t('startHomework')}
                </a>
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
