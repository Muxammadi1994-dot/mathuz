import 'server-only';
import type { Prisma } from '@prisma/client';
import type { AnswerCheck } from '@mathuz/content';
import { db } from '../db';
import { verifyResponses } from '../verifier';
import { PLAN_LIMITS, effectiveTier } from '../plans';
import { estimateSatScore, routeModule2 } from '../sat-score';
import { touchActivity, updateMastery } from './practice';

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
  const state: MockState = {
    module: 'm1',
    moduleStartedAt: new Date().toISOString(),
    responses: {},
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
  const sections = r.mockTest.sections as unknown as Section[];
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
) {
  const { result, state, section, deadline } = await loadMock(userId, resultId);
  if (state.module === 'done' || !section?.questionIds.includes(questionId))
    throw new Error('invalid');
  if (Date.now() > deadline + GRACE_S * 1000) throw new Error('time');
  state.responses[questionId] = response.slice(0, 300);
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
  qs.forEach((q, i) => {
    const ok = !!oks[i];
    if (ok) correct++;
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
