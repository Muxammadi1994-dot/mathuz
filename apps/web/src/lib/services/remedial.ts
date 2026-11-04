import 'server-only';
import { createHash } from 'node:crypto';
import type { Prisma } from '@prisma/client';
import {
  getAiProvider,
  mockRemedial,
  writeRemedial,
  type Locale,
  type Remedial,
  type StageStep,
} from '@mathuz/ai';
import { db } from '../db';
import { AiLimitError, assertWithinLimit, recordUsage } from '../ai/usage';
import { checkSegment } from '../lesson/check';
import { loadStage, stageContext, type StageSource } from './stage';
// register the course and concept lesson sources
import './courses';
import './concept-lessons';

/** A usable detour: board steps that pass the lesson checker and end with a valid check question. */
function usable(steps: StageStep[], original: string): boolean {
  const last = steps[steps.length - 1];
  const c = last?.check;
  return (
    !!c &&
    // a new question, not the one the student just answered (its answer is already known)
    c.question.trim() !== original.trim() &&
    c.answerIndex >= 0 &&
    c.answerIndex < c.choices.length &&
    checkSegment({ materialLatex: '', steps }).length === 0
  );
}

/**
 * The detour after a wrong answer to a lesson check: a simpler similar example on the board and a new check.
 * Cached per (lesson step, wrong option); null when there is nothing to do (right answer, no check, AI limit).
 */
export async function remedialFor(
  userId: string,
  source: StageSource,
  locale: Locale,
  step: number,
  picked: number,
): Promise<Remedial | null> {
  const lesson = await loadStage(source, locale, userId);
  const check = lesson?.steps[step]?.check;
  if (!lesson || !check || picked === check.answerIndex || !check.choices[picked]) return null;
  const key = createHash('sha256')
    .update([source.kind, source.id, locale, step, picked, check.question].join('\u0000'))
    .digest('hex');
  const ai = getAiProvider();
  const cached = await db.stageRemedial.findUnique({ where: { key } });
  if (cached && (!cached.mock || ai.isMock)) return cached.content as unknown as Remedial;
  try {
    await assertWithinLimit(userId);
  } catch (e) {
    if (e instanceof AiLimitError) return null; // the lesson simply goes on
    throw e;
  }
  const input = {
    locale,
    lessonTitle: lesson.title,
    context: stageContext(lesson, step),
    check,
    picked,
  };
  let res = await writeRemedial(ai, input, () => mockRemedial(input));
  await recordUsage(userId, res.usage);
  if (!usable(res.data.steps, check.question)) {
    res = await writeRemedial(ai, input, () => mockRemedial(input));
    await recordUsage(userId, res.usage);
    if (!usable(res.data.steps, check.question)) return null;
  }
  await db.stageRemedial.upsert({
    where: { key },
    update: { content: res.data as unknown as Prisma.InputJsonValue, mock: ai.isMock },
    create: { key, content: res.data as unknown as Prisma.InputJsonValue, mock: ai.isMock },
  });
  return res.data;
}
