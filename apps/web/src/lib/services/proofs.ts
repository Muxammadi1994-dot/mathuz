import 'server-only';
import type { Prisma } from '@prisma/client';
import {
  AiRefusalError,
  getAiProvider,
  gradeProof,
  mockProofReview,
  type ProofReview,
} from '@mathuz/ai';
import { db } from '../db';
import { AiLimitError, assertWithinLimit, recordUsage } from '../ai/usage';
import { loc, locList } from '../utils';

type L = Record<string, string>;
export interface ProofContent {
  statement: L;
  figure: L | null;
  rubric: { criterion: L; points: number }[];
  modelProof: Record<string, string[]>;
  hints: [L, L];
}

/** A task for the student's language (the model proof stays on the server until an attempt was graded). */
export function proofView(
  task: { id: string; content: unknown; maxPoints: number },
  locale: string,
) {
  const c = task.content as unknown as ProofContent;
  return {
    id: task.id,
    statement: loc(c.statement, locale),
    figure: c.figure ? loc(c.figure, locale) : null,
    rubric: c.rubric.map((r) => ({ criterion: loc(r.criterion, locale), points: r.points })),
    maxPoints: task.maxPoints,
  };
}

export function proofHint(task: { content: unknown }, i: number, locale: string) {
  const h = (task.content as unknown as ProofContent).hints[i === 0 ? 0 : 1];
  return h ? loc(h, locale) : '';
}

export function modelProofOf(task: { content: unknown }, locale: string) {
  return locList((task.content as unknown as ProofContent).modelProof, locale);
}

/** Proof tasks of a set of concepts (for a chapter / concept page), easy first. */
export function proofTasksFor(skillIds: string[]) {
  return db.proofTask.findMany({
    where: { skillId: { in: skillIds } },
    orderBy: [{ difficulty: 'asc' }, { id: 'asc' }],
  });
}

export type ProofResult =
  | { ok: true; review: ProofReview; score: number; maxPoints: number; modelProof: string[] }
  | {
      ok: false;
      error: 'limit' | 'empty' | 'too_large' | 'refused' | 'not_found';
      reason?: string;
    };

/** Grades a typed or photographed proof against the task's rubric and stores the attempt. */
export async function submitProof(
  userId: string,
  taskId: string,
  locale: 'uz' | 'ru' | 'en',
  input: {
    text?: string;
    image?: { mediaType: 'image/jpeg' | 'image/png' | 'image/webp'; dataBase64: string };
  },
): Promise<ProofResult> {
  const task = await db.proofTask.findUnique({ where: { id: taskId } });
  if (!task) return { ok: false, error: 'not_found' };
  const text = input.text?.trim().slice(0, 8000);
  if (!text && !input.image) return { ok: false, error: 'empty' };
  if (input.image && input.image.dataBase64.length > 5_000_000)
    return { ok: false, error: 'too_large' };
  try {
    await assertWithinLimit(userId);
  } catch (e) {
    if (e instanceof AiLimitError) return { ok: false, error: 'limit', reason: e.reason };
    throw e;
  }
  const c = task.content as unknown as ProofContent;
  const args = {
    locale,
    statement: loc(c.statement, locale),
    figure: c.figure ? loc(c.figure, locale) : undefined,
    rubric: c.rubric.map((r) => ({ criterion: loc(r.criterion, locale), points: r.points })),
    modelProof: locList(c.modelProof, locale),
    text,
    image: input.image,
  };
  let review: ProofReview;
  try {
    const res = await gradeProof(getAiProvider(), args, () => mockProofReview(args));
    await recordUsage(userId, res.usage);
    review = res.data;
  } catch (e) {
    if (e instanceof AiRefusalError) return { ok: false, error: 'refused' };
    throw e;
  }
  // points are clamped to each criterion's maximum (the AI cannot give more than the rubric allows)
  const score = c.rubric.reduce((sum, r, i) => {
    const got = review.criteria.find((x) => x.index === i)?.awarded ?? 0;
    return sum + Math.max(0, Math.min(r.points, Math.round(got * 2) / 2));
  }, 0);
  await db.proofAttempt.create({
    data: {
      userId,
      taskId,
      text: text ?? null,
      viaPhoto: !!input.image,
      score,
      maxPoints: task.maxPoints,
      review: review as unknown as Prisma.InputJsonValue,
    },
  });
  return { ok: true, review, score, maxPoints: task.maxPoints, modelProof: args.modelProof };
}

/** The student's best score per task (for lists). */
export async function bestProofScores(userId: string, taskIds: string[]) {
  const rows = await db.proofAttempt.groupBy({
    by: ['taskId'],
    where: { userId, taskId: { in: taskIds } },
    _max: { score: true },
  });
  return new Map(rows.map((r) => [r.taskId, r._max.score ?? 0]));
}
