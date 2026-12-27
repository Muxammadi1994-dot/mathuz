import 'server-only';
import type { Prisma } from '@prisma/client';
import type { AnswerCheck } from '@mathuz/content';
import { db } from '../db';
import { verifyResponses } from '../verifier';
import { PLAN_LIMITS, effectiveTier } from '../plans';
import { estimateSatScore, routeModule2 } from '../sat-score';
import { loc, locList } from '../utils';
import { guessErrorType, stemWords, type SatErrorType } from '../sat-review';
import { touchActivity, updateMastery } from './practice';
import { readingHelp } from './sat';
import type { ReadingHelp } from '../sat-help';
import type { Figure } from '@mathuz/content/figure';

interface Section {
  id: 'm1' | 'm2-hard' | 'm2-easy';
  minutes: number;
  questionIds: string[];
}

export interface MockState {
  module: 'm1' | 'm2' | 'done';
  route?: 'hard' | 'easy';
  moduleStartedAt: string;
  responses: Record<string, string>;
  m1Correct?: number;
  m2Correct?: number;
  breakdown?: Record<string, { correct: number; total: number }>;
  /** the sections as they were at the start: a later content update must not change a running test */
  sections?: Section[];
  /** milliseconds spent on each question */
  times?: Record<string, number>;
  /** question id -> answered correctly (filled when a module is graded) */
  graded?: Record<string, boolean>;
  /** why a question was lost, as the learner sees it */
  errors?: Record<string, SatErrorType>;
}

/** Seconds of grace after the module timer for in-flight saves. */
const GRACE_S = 30;

export class MockLimitError extends Error {}

export async function startMock(userId: string, mockTestId: string) {
  const sub = await db.subscription.findUnique({ where: { userId } });
  const monthStart = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1));
  const used = await db.mockTestResult.count({ where: { userId, startedAt: { gte: monthStart } } });
  const profile = await db.profile.findUnique({ where: { userId }, select: { role: true } });
  if (profile?.role !== 'admin' && used >= PLAN_LIMITS[effectiveTier(sub)].mockTestsPerMonth)
    throw new MockLimitError();
  const test = await db.mockTest.findUniqueOrThrow({ where: { id: mockTestId } });
  const state: MockState = {
    module: 'm1',
    moduleStartedAt: new Date().toISOString(),
    responses: {},
    times: {},
    sections: test.sections as unknown as Section[],
  };
  return db.mockTestResult.create({
    data: { userId, mockTestId, answers: state as unknown as Prisma.InputJsonValue },
  });
}

export async function loadMock(userId: string, resultId: string) {
  const r = await db.mockTestResult.findFirstOrThrow({
    where: { id: resultId, userId },
    include: { mockTest: true },
  });
  const state = r.answers as unknown as MockState;
  const sections = state.sections ?? (r.mockTest.sections as unknown as Section[]);
  const section =
    state.module === 'm1'
      ? sections.find((s) => s.id === 'm1')
      : sections.find((s) => s.id === `m2-${state.route}`);
  const deadline = section
    ? new Date(state.moduleStartedAt).getTime() + section.minutes * 60_000
    : 0;
  return { result: r, state, sections, section, deadline };
}

export async function saveMockAnswer(
  userId: string,
  resultId: string,
  questionId: string,
  response: string,
  /** time spent on the question since the last save */
  ms = 0,
) {
  const { result, state, section, deadline } = await loadMock(userId, resultId);
  if (state.module === 'done' || !section?.questionIds.includes(questionId))
    throw new Error('invalid');
  if (Date.now() > deadline + GRACE_S * 1000) throw new Error('time');
  state.responses[questionId] = response.slice(0, 300);
  if (Number.isFinite(ms) && ms > 0) {
    state.times ??= {};
    const spent = (state.times[questionId] ?? 0) + Math.round(ms);
    state.times[questionId] = Math.min(spent, section.minutes * 60_000);
  }
  await db.mockTestResult.update({
    where: { id: result.id },
    data: { answers: state as unknown as Prisma.InputJsonValue },
  });
}

async function gradeSection(userId: string, resultId: string, section: Section, state: MockState) {
  const qs = await db.question.findMany({ where: { id: { in: section.questionIds } } });
  const oks = await verifyResponses(
    qs.map((q) => ({
      check: q.answerCheck as unknown as AnswerCheck,
      response: state.responses[q.id] ?? '',
    })),
  );
  let correct = 0;
  state.breakdown ??= {};
  state.graded ??= {};
  qs.forEach((q, i) => {
    const ok = !!oks[i];
    if (ok) correct++;
    state.graded![q.id] = ok;
    const domain = q.skillId.split('-').slice(0, 2).join('-');
    const b = (state.breakdown![domain] ??= { correct: 0, total: 0 });
    b.total++;
    if (ok) b.correct++;
  });
  const answered = qs
    .map((q, i) => ({ q, ok: !!oks[i], resp: state.responses[q.id] ?? '' }))
    .filter((a) => a.resp);
  await db.attempt.createMany({
    data: answered.map(({ q, ok, resp }) => ({
      userId,
      questionId: q.id,
      response: resp,
      correct: ok,
      context: 'mock',
      contextId: resultId,
    })),
  });
  for (const { q, ok } of answered)
    await updateMastery(userId, q.skillId, {
      correct: ok,
      firstAttempt: true,
      mc: q.type === 'multiple_choice',
    });
  return correct;
}

/** Submits the current module (also used when the timer runs out). Module 1 routes to the hard/easy module 2. */
export async function submitMockModule(userId: string, resultId: string) {
  const { result, state, section } = await loadMock(userId, resultId);
  if (state.module === 'done' || !section) return state;
  const correct = await gradeSection(userId, resultId, section, state);
  if (state.module === 'm1') {
    state.m1Correct = correct;
    state.route = routeModule2(correct);
    state.module = 'm2';
    state.moduleStartedAt = new Date().toISOString();
    await db.mockTestResult.update({
      where: { id: result.id },
      data: { answers: state as unknown as Prisma.InputJsonValue },
    });
    return state;
  }
  state.m2Correct = correct;
  state.module = 'done';
  const raw = (state.m1Correct ?? 0) + correct;
  const scaled = estimateSatScore(state.m1Correct ?? 0, correct, state.route ?? 'easy');
  await db.mockTestResult.update({
    where: { id: result.id },
    data: {
      answers: state as unknown as Prisma.InputJsonValue,
      rawScore: raw,
      scaledScore: scaled,
      finishedAt: new Date(),
    },
  });
  await touchActivity(userId, 50);
  return state;
}

export interface ReviewItem {
  id: string;
  module: 1 | 2;
  /** number inside the module */
  no: number;
  skillId: string;
  skill: string;
  difficulty: number;
  correct: boolean;
  response: string;
  answer: string;
  ms: number;
  stem: string;
  choices?: { id: string; text: string }[];
  figure?: Figure;
  help?: ReadingHelp;
  steps: string[];
  /** only for lost questions: the learner's own choice, otherwise the guess of the app */
  error?: SatErrorType;
}

/** Every question of a finished test with its time, answer, translation and solution. */
export async function mockReview(
  state: MockState,
  sections: Section[],
  locale: string,
): Promise<ReviewItem[]> {
  if (!state.graded) return [];
  const parts = sections.filter((s) => s.id === 'm1' || s.id === `m2-${state.route}`);
  const qs = await db.question.findMany({
    where: { id: { in: parts.flatMap((s) => s.questionIds) } },
    include: { skill: { select: { title: true } } },
  });
  const byId = new Map(qs.map((q) => [q.id, q]));
  return parts.flatMap((s) =>
    s.questionIds.flatMap((id, i): ReviewItem[] => {
      const q = byId.get(id);
      if (!q) return [];
      const correct = !!state.graded![id];
      const response = state.responses[id] ?? '';
      const ms = state.times?.[id] ?? 0;
      const stem = loc(q.stem, 'en');
      return [
        {
          id,
          module: s.id === 'm1' ? 1 : 2,
          no: i + 1,
          skillId: q.skillId,
          skill: loc(q.skill.title, locale),
          difficulty: q.difficulty,
          correct,
          response,
          answer: q.answer,
          ms,
          stem,
          choices: (q.choices as { id: string; text: unknown }[] | null)?.map((c) => ({
            id: c.id,
            text: loc(c.text, 'en'),
          })),
          figure: (q.figure as Figure | null) ?? undefined,
          help: readingHelp(q, locale),
          steps: locList(q.solutionSteps, locale),
          ...(correct
            ? {}
            : {
                error:
                  state.errors?.[id] ??
                  guessErrorType({
                    answered: !!response.trim(),
                    ms,
                    words: stemWords(stem),
                    difficulty: q.difficulty,
                  }),
              }),
        },
      ];
    }),
  );
}

export async function setMockError(
  userId: string,
  resultId: string,
  questionId: string,
  type: SatErrorType,
) {
  const { result, state } = await loadMock(userId, resultId);
  if (state.module !== 'done' || state.graded?.[questionId] !== false) throw new Error('invalid');
  state.errors = { ...state.errors, [questionId]: type };
  await db.mockTestResult.update({
    where: { id: result.id },
    data: { answers: state as unknown as Prisma.InputJsonValue },
  });
}
