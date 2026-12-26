import 'server-only';
import type { AnswerCheck } from '@mathuz/content';
import { db } from '../db';
import { verifyAnswer } from '../verifier';
import { PUBLISHED, touchActivity, updateMastery } from './practice';
import { getTodayPlan } from './plan';
import { trackSkillsOrdered } from './curriculum';
import { spread } from '../spread';

export const DIAGNOSTIC_MIN = 20;
export const DIAGNOSTIC_MAX = 25;

/** One medium question per skill of the track, topped up with easy/hard questions to 20–25 (SPEC 5.3). */
/** `focus` limits the test to some concepts (placement: verify what the path assumes is known). */
export async function startDiagnostic(userId: string, trackSlug: string, focus?: string[]) {
  const ordered = focus?.length
    ? focus
    : (await trackSkillsOrdered(trackSlug)).map((x) => x.skill.id);
  const qs = await db.question.findMany({
    where: { reviewStatus: { in: [...PUBLISHED] }, skillId: { in: ordered } },
    select: { id: true, skillId: true, difficulty: true },
  });
  const all = new Map<string, typeof qs>();
  for (const q of qs) all.set(q.skillId, [...(all.get(q.skillId) ?? []), q]);
  // more concepts than questions: take them evenly along the whole programme, not only its first part
  const bySkill = new Map(
    spread(
      ordered.filter((id) => all.has(id)),
      DIAGNOSTIC_MAX,
    ).map((id) => [id, all.get(id)!]),
  );
  const pick = (list: typeof qs, d: number) => {
    const c = list.filter((q) => q.difficulty === d);
    return c.length
      ? c[Math.floor(Math.random() * c.length)]
      : list[Math.floor(Math.random() * list.length)];
  };
  const chosen = new Set<string>();
  for (const list of bySkill.values()) {
    const q = pick(list, 3);
    if (q) chosen.add(q.id);
  }
  const skills = [...bySkill.keys()];
  let round = 0;
  while (chosen.size < DIAGNOSTIC_MIN + 2 && chosen.size < qs.length && round < 200) {
    const list = bySkill.get(skills[round % skills.length]!)!;
    const q = pick(list, round % 2 === 0 ? 4 : 2);
    if (q) chosen.add(q.id);
    round++;
  }
  const questionIds = [...chosen].slice(0, DIAGNOSTIC_MAX).sort(() => Math.random() - 0.5);
  return db.diagnosticSession.create({ data: { userId, trackSlug, questionIds } });
}

/** Records a diagnostic answer without revealing correctness (no hints, no tutor during the test). */
export async function answerDiagnostic(
  userId: string,
  sessionId: string,
  questionId: string,
  response: string,
) {
  const s = await db.diagnosticSession.findFirstOrThrow({ where: { id: sessionId, userId } });
  if (s.completedAt || !s.questionIds.includes(questionId)) throw new Error('invalid');
  const already = await db.attempt.findFirst({
    where: { userId, questionId, context: 'diagnostic', contextId: sessionId },
  });
  if (already) return;
  const q = await db.question.findUniqueOrThrow({ where: { id: questionId } });
  // "I don't know" (an empty answer) is evidence too: the plan must start from what is not known
  const correct =
    !!response.trim() &&
    (await verifyAnswer(q.answerCheck as unknown as AnswerCheck, response)).correct;
  await db.attempt.create({
    data: {
      userId,
      questionId,
      response: response.slice(0, 300),
      correct,
      context: 'diagnostic',
      contextId: sessionId,
    },
  });
  await updateMastery(userId, q.skillId, {
    correct,
    firstAttempt: true,
    mc: q.type === 'multiple_choice',
  });
}

export async function finishDiagnostic(userId: string, sessionId: string) {
  const s = await db.diagnosticSession.findFirstOrThrow({ where: { id: sessionId, userId } });
  if (!s.completedAt) {
    await db.diagnosticSession.update({ where: { id: s.id }, data: { completedAt: new Date() } });
    await touchActivity(userId, 20);
    await getTodayPlan(userId, s.trackSlug, true);
  }
  return diagnosticResult(userId, sessionId);
}

export async function diagnosticResult(userId: string, sessionId: string) {
  const attempts = await db.attempt.findMany({
    where: { userId, context: 'diagnostic', contextId: sessionId },
    include: { question: { select: { skillId: true, skill: { select: { title: true } } } } },
  });
  const perSkill = new Map<string, { title: unknown; correct: number; total: number }>();
  for (const a of attempts) {
    const cur = perSkill.get(a.question.skillId) ?? {
      title: a.question.skill.title,
      correct: 0,
      total: 0,
    };
    cur.total++;
    if (a.correct) cur.correct++;
    perSkill.set(a.question.skillId, cur);
  }
  return {
    correct: attempts.filter((a) => a.correct).length,
    total: attempts.length,
    skills: [...perSkill.entries()]
      .map(([skillId, v]) => ({ skillId, ...v }))
      .sort((a, b) => a.correct / a.total - b.correct / b.total),
  };
}
