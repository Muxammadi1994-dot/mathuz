import 'server-only';
import { displayNumber } from '@mathuz/content';
import type { Question } from '@prisma/client';
import type { AnswerCheck } from '@mathuz/content';
import type { Figure } from '@mathuz/content/figure';
import { db } from '../db';
import { bktUpdate, DEFAULT_BKT, MC_BKT, targetDifficulty } from '../mastery';
import { nextStreak, xpForAnswer } from '../gamification';
import { addDays, qualityFor, sm2 } from '../spaced-repetition';
import { MASTERY_THRESHOLD } from '../mastery';
import { verifyAnswer } from '../verifier';
import { loc, locList, todayUtc } from '../utils';
import type { ReadingHelp } from '../sat-help';
import { isSatSkill, readingHelp } from './sat';

export const PUBLISHED = ['auto_verified', 'approved'] as const;
const ATTEMPT_WINDOW_MS = 6 * 60 * 60 * 1000;
export const MAX_ATTEMPTS_BEFORE_SOLUTION = 3;

/** Question as sent to the browser — never includes the answer, hints or solution. */
export interface PublicQuestion {
  id: string;
  skillId: string;
  type: Question['type'];
  difficulty: number;
  stem: string;
  choices?: { id: string; text: string }[];
  /** drawing under the stem */
  figure?: Figure;
  /** matching task (exam format 33–35): questions with the same set share a condition and the answers */
  set?: string;
  /** SAT: the text is in English, as on the exam, whatever the language of the interface */
  lang?: 'en';
  /** SAT: translation and words, shown on request */
  help?: ReadingHelp;
}

export function toPublic(
  q: Question,
  locale: string,
  opts: { exam?: boolean } = {},
): PublicQuestion {
  if (isSatSkill(q.skillId) && locale !== 'en')
    return {
      ...toPublic(q, 'en'),
      lang: 'en',
      // in a mock test nothing is translated: the review shows it afterwards
      ...(opts.exam ? {} : { help: readingHelp(q, locale) }),
    };
  const choices = (q.choices as { id: string; text: unknown }[] | null) ?? undefined;
  return {
    id: q.id,
    skillId: q.skillId,
    type: q.type,
    difficulty: q.difficulty,
    stem: loc(q.stem, locale),
    choices: choices?.map((c) => ({ id: c.id, text: loc(c.text, locale) })),
    figure: (q.figure as Figure | null) ?? undefined,
    set: q.tags.find((x) => x.startsWith('set:')),
  };
}

/** The condition as plain text for the AI: the figure is described in words. */
export function stemWithFigure(q: Pick<Question, 'stem' | 'figure'>, locale: string): string {
  const alt = (q.figure as Figure | null)?.alt;
  return loc(q.stem, locale) + (alt ? ` [${loc(alt, locale)}]` : '');
}

/** Adaptive pick: target difficulty from mastery, prefer unseen, then previously wrong questions. */
/** Practice levels offered after a lesson: A — minimum, B — standard, C — exam level. */
export const LEVEL_DIFFICULTY = { a: 2, b: 3, c: 4 } as const;
export type PracticeLevel = keyof typeof LEVEL_DIFFICULTY;

export async function pickNextQuestion(
  userId: string,
  skillId: string,
  excludeId?: string,
  level?: PracticeLevel,
): Promise<Question | null> {
  const mastery = await db.skillMastery.findUnique({
    where: { userId_skillId: { userId, skillId } },
  });
  const target = level
    ? LEVEL_DIFFICULTY[level]
    : targetDifficulty(mastery?.pKnown ?? DEFAULT_BKT.pInit);
  const questions = await db.question.findMany({
    where: { skillId, reviewStatus: { in: [...PUBLISHED] } },
  });
  if (questions.length === 0) return null;
  const attempts = await db.attempt.findMany({
    where: { userId, question: { skillId } },
    select: { questionId: true, correct: true, createdAt: true },
    orderBy: { createdAt: 'desc' },
  });
  const lastByQ = new Map<string, { correct: boolean; at: number }>();
  for (const a of attempts)
    if (!lastByQ.has(a.questionId))
      lastByQ.set(a.questionId, { correct: a.correct, at: a.createdAt.getTime() });

  const score = (q: Question) => {
    const seen = lastByQ.get(q.id);
    let s = Math.abs(q.difficulty - target) * 10;
    if (seen?.correct)
      s += 50; // already solved
    else if (seen) s += 5; // retry wrong ones, but after unseen
    if (q.id === excludeId) s += 1000;
    return s + Math.random();
  };
  return [...questions].sort((a, b) => score(a) - score(b))[0] ?? null;
}

export async function attemptsSoFar(userId: string, questionId: string) {
  return db.attempt.count({
    where: { userId, questionId, createdAt: { gte: new Date(Date.now() - ATTEMPT_WINDOW_MS) } },
  });
}

export interface SubmitResult {
  correct: boolean;
  invalid: boolean;
  attemptNo: number;
  xp: number;
  pKnown: number;
  /** Revealed when correct, or after MAX_ATTEMPTS_BEFORE_SOLUTION wrong attempts. */
  solution?: string[];
  correctAnswer?: string;
}

export async function submitAnswer(opts: {
  userId: string;
  questionId: string;
  response: string;
  hintsUsed: number;
  locale: string;
  context?: string;
  contextId?: string;
  durationMs?: number;
}): Promise<SubmitResult> {
  const q = await db.question.findUniqueOrThrow({ where: { id: opts.questionId } });
  const check = q.answerCheck as unknown as AnswerCheck;
  const result = await verifyAnswer(check, opts.response);
  const prior = await attemptsSoFar(opts.userId, q.id);
  const attemptNo = prior + 1;

  if (result.invalid) {
    return { correct: false, invalid: true, attemptNo: prior, xp: 0, pKnown: 0 };
  }

  await db.attempt.create({
    data: {
      userId: opts.userId,
      questionId: q.id,
      response: opts.response.slice(0, 300),
      correct: result.correct,
      hintsUsed: opts.hintsUsed,
      attemptNo,
      context: opts.context ?? 'practice',
      contextId: opts.contextId,
      durationMs: opts.durationMs,
    },
  });

  const pKnown = await updateMastery(opts.userId, q.skillId, {
    correct: result.correct && opts.hintsUsed === 0,
    firstAttempt: attemptNo === 1,
    mc: q.type === 'multiple_choice',
    quality: qualityFor(result.correct, opts.hintsUsed),
  });
  const xp = xpForAnswer({
    correct: result.correct,
    attemptNo,
    difficulty: q.difficulty,
    hintsUsed: opts.hintsUsed,
  });
  await touchActivity(opts.userId, xp);

  const reveal = result.correct || attemptNo >= MAX_ATTEMPTS_BEFORE_SOLUTION;
  return {
    correct: result.correct,
    invalid: false,
    attemptNo,
    xp,
    pKnown,
    ...(reveal
      ? {
          solution: locList(q.solutionSteps, opts.locale),
          correctAnswer: displayAnswer(q, opts.locale),
        }
      : {}),
  };
}

export function displayAnswer(q: Question, locale: string): string {
  if (q.type === 'multiple_choice') {
    const c = (q.choices as { id: string; text: unknown }[] | null)?.find((x) => x.id === q.answer);
    return c ? `${c.id}) ${loc(c.text, isSatSkill(q.skillId) ? 'en' : locale)}` : q.answer;
  }
  // numbers as the stem writes them: decimal comma in uz/ru, a/b as a fraction
  return q.type === 'expression' ? `$${q.answer}$` : displayNumber(q.answer, locale);
}

/** BKT update applied on the first attempt of a question only (later attempts are learning, not evidence). */
export async function updateMastery(
  userId: string,
  skillId: string,
  o: { correct: boolean; firstAttempt: boolean; mc: boolean; quality?: number },
) {
  const cur = await db.skillMastery.findUnique({ where: { userId_skillId: { userId, skillId } } });
  const prev = cur?.pKnown ?? DEFAULT_BKT.pInit;
  const pKnown = o.firstAttempt ? bktUpdate(prev, o.correct, o.mc ? MC_BKT : DEFAULT_BKT) : prev;
  // Spaced repetition only for mastered skills: schedule the next review (SM-2).
  let sr = {};
  if (o.firstAttempt && pKnown >= MASTERY_THRESHOLD) {
    const next = sm2(
      {
        easiness: cur?.easiness ?? 2.5,
        intervalDays: cur?.intervalDays ?? 0,
        repetitions: cur?.repetitions ?? 0,
      },
      o.quality ?? (o.correct ? 5 : 1),
    );
    sr = { ...next, dueAt: addDays(new Date(), next.intervalDays) };
  }
  await db.skillMastery.upsert({
    where: { userId_skillId: { userId, skillId } },
    create: { userId, skillId, pKnown, attempts: 1, correct: o.correct ? 1 : 0, ...sr },
    update: {
      pKnown,
      attempts: { increment: o.firstAttempt ? 1 : 0 },
      correct: { increment: o.firstAttempt && o.correct ? 1 : 0 },
      ...sr,
    },
  });
  return pKnown;
}

export async function touchActivity(userId: string, xp: number) {
  const p = await db.profile.findUnique({ where: { userId } });
  if (!p) return;
  const today = todayUtc();
  await db.profile.update({
    where: { userId },
    data: {
      xp: { increment: xp },
      streak: nextStreak(p.streak, p.lastActiveOn, today),
      lastActiveOn: today,
    },
  });
}

export async function getHint(
  questionId: string,
  index: number,
  locale: string,
): Promise<string | null> {
  const q = await db.question.findUnique({ where: { id: questionId }, select: { hints: true } });
  const hints = (q?.hints as unknown[] | null) ?? [];
  const h = hints[index];
  return h ? loc(h, locale) : null;
}

export async function getSolution(questionId: string, locale: string) {
  const q = await db.question.findUniqueOrThrow({ where: { id: questionId } });
  return { steps: locList(q.solutionSteps, locale), answer: displayAnswer(q, locale) };
}

/**
 * True while the question is part of the user's unfinished mock / exam (started in the last 6 hours):
 * hints, solutions, the AI tutor and photo checks must not help during an exam.
 */
export async function inOpenExam(userId: string, questionId: string): Promise<boolean> {
  const open = await db.mockTestResult.findMany({
    where: { userId, finishedAt: null, startedAt: { gte: new Date(Date.now() - 6 * 3_600_000) } },
    select: { mockTest: { select: { sections: true } } },
    take: 5,
  });
  return open.some((r) =>
    ((r.mockTest.sections as { questionIds?: string[] }[] | null) ?? []).some((s) =>
      s.questionIds?.includes(questionId),
    ),
  );
}
