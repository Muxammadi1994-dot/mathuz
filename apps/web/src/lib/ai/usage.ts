import 'server-only';
import { costUsd, type AiUsage } from '@mathuz/ai';
import { db } from '../db';
import { planPolicy, effectiveTier } from '../plans';
import { monthlyBudgetUsd } from '../settings';
import { todayUtc } from '../utils';

/**
 * Why an AI call was refused:
 * plan — the tariff has no such feature (free plan: no live AI, no new lessons)
 * daily — today's request count is used up · monthly — the student's monthly AI allowance is used up
 * budget — the platform's monthly AI budget is spent (protects the API key, which has no limit of its own)
 */
export type AiLimitReason = 'plan' | 'daily' | 'monthly' | 'budget';

export class AiLimitError extends Error {
  constructor(
    public limit: number,
    public reason: AiLimitReason = 'daily',
  ) {
    super(`AI limit: ${reason} (${limit})`);
  }
}

/** Every AI call is logged with tokens and cost (SPEC 2: cost control). */
export async function recordUsage(userId: string | null, u: AiUsage) {
  await db.aiUsage.create({
    data: {
      userId,
      feature: u.feature,
      model: u.model,
      inputTokens: u.inputTokens,
      outputTokens: u.outputTokens,
      cacheReadTokens: u.cacheReadTokens,
      cacheWriteTokens: u.cacheWriteTokens,
      costUsd: costUsd(u),
      mock: u.mock,
    },
  });
}

const monthStart = () => {
  const d = new Date();
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1));
};
const days30 = () => new Date(Date.now() - 30 * 86_400_000);

/** Features that write new shared content (lessons) rather than answer one student. */
export const GENERATION_FEATURES = [
  'lesson.generate',
  'stage.generate',
  'stage.plan',
  'stage.segment',
  'course.stage',
];

export async function usedToday(userId: string) {
  return db.aiUsage.count({
    where: { userId, createdAt: { gte: todayUtc() }, feature: { notIn: GENERATION_FEATURES } },
  });
}

export async function platformSpendThisMonth(): Promise<number> {
  const r = await db.aiUsage.aggregate({
    _sum: { costUsd: true },
    where: { createdAt: { gte: monthStart() } },
  });
  return Number(r._sum.costUsd ?? 0);
}

/**
 * Stops every AI call (including background jobs) once the monthly platform budget is spent.
 *
 * Known, accepted race: the limits here are check-then-act — spend is only recorded after a call finishes, so
 * calls already in flight are not counted ("reserved") by a concurrent check. The overshoot is bounded by the
 * calls running at the moment the budget runs out (each capped by its max_tokens; lesson generations are further
 * deduplicated per lesson by the job queue's dedupe key), which is small against a monthly budget. Exact
 * reservations would need a ledger row per call and are not worth it at this scale. The same applies to the
 * per-student daily / monthly limits below.
 */
export async function assertBudget() {
  const [spent, budget] = await Promise.all([platformSpendThisMonth(), monthlyBudgetUsd()]);
  if (spent >= budget) throw new AiLimitError(budget, 'budget');
}

/**
 * Checks a student's plan before an AI call. `live` = answering this student (questions, tutor, board help);
 * `generate` = writing a lesson that does not exist yet (it is then cached for everyone).
 */
export async function assertWithinLimit(userId: string, kind: 'live' | 'generate' = 'live') {
  await assertBudget();
  const [sub, profile] = await Promise.all([
    db.subscription.findUnique({ where: { userId } }),
    db.profile.findUnique({ where: { userId }, select: { role: true } }),
  ]);
  if (profile?.role === 'admin') return;
  const p = planPolicy(effectiveTier(sub));
  if (kind === 'generate') {
    if (p.newLessonsPerMonth === 0) throw new AiLimitError(0, 'plan');
    const made = await db.aiUsage.count({
      where: { userId, createdAt: { gte: days30() }, feature: { in: GENERATION_FEATURES } },
    });
    if (made >= p.newLessonsPerMonth) throw new AiLimitError(p.newLessonsPerMonth, 'monthly');
    return;
  }
  if (p.aiRequestsPerDay === 0) throw new AiLimitError(0, 'plan');
  if ((await usedToday(userId)) >= p.aiRequestsPerDay)
    throw new AiLimitError(p.aiRequestsPerDay, 'daily');
  const r = await db.aiUsage.aggregate({
    _sum: { costUsd: true },
    where: { userId, createdAt: { gte: days30() }, feature: { notIn: GENERATION_FEATURES } },
  });
  if (Number(r._sum.costUsd ?? 0) >= p.aiUsdPerMonth)
    throw new AiLimitError(p.aiUsdPerMonth, 'monthly');
}

/** AI-written homework batches a teacher may order per 30 days (each batch ≤ 20 questions). */
export const TEACHER_GENERATIONS_PER_MONTH = 20;

/** Platform budget + the teacher's monthly quota for AI-written homework (admins: budget only). */
export async function assertTeacherGenerate(userId: string) {
  await assertBudget();
  const profile = await db.profile.findUnique({ where: { userId }, select: { role: true } });
  if (profile?.role === 'admin') return;
  const made = await db.aiUsage.count({
    where: { userId, createdAt: { gte: days30() }, feature: 'content.generate' },
  });
  if (made >= TEACHER_GENERATIONS_PER_MONTH)
    throw new AiLimitError(TEACHER_GENERATIONS_PER_MONTH, 'monthly');
}
