import 'server-only';
import { costUsd, type AiUsage } from '@mathuz/ai';
import { db } from '../db';
import { aiLimitFor } from '../plans';
import { todayUtc } from '../utils';

export class AiLimitError extends Error {
  constructor(public limit: number) {
    super(`daily AI limit reached (${limit})`);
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

export async function usedToday(userId: string) {
  return db.aiUsage.count({ where: { userId, createdAt: { gte: todayUtc() } } });
}

/** Throws AiLimitError if the user's plan allowance for today is used up. Cached lessons don't count. */
export async function assertWithinLimit(userId: string) {
  const [sub, profile] = await Promise.all([
    db.subscription.findUnique({ where: { userId } }),
    db.profile.findUnique({ where: { userId }, select: { role: true } }),
  ]);
  const limit = aiLimitFor(sub?.tier, profile?.role);
  if (!Number.isFinite(limit)) return;
  if ((await usedToday(userId)) >= limit) throw new AiLimitError(limit);
}
