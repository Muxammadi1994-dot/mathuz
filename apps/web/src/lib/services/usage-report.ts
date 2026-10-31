import 'server-only';
import { db } from '../db';

export async function usageReport(days: number) {
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  const where = { createdAt: { gte: since } };
  const sums = {
    _sum: { inputTokens: true, outputTokens: true, cacheReadTokens: true, costUsd: true },
    _count: { _all: true },
  } as const;
  const [total, byFeature, byModel, byUser, cachedLessons] = await Promise.all([
    db.aiUsage.aggregate({ where, ...sums }),
    db.aiUsage.groupBy({ by: ['feature'], where, ...sums, orderBy: { _sum: { costUsd: 'desc' } } }),
    db.aiUsage.groupBy({ by: ['model'], where, ...sums, orderBy: { _sum: { costUsd: 'desc' } } }),
    db.aiUsage.groupBy({
      by: ['userId'],
      where,
      ...sums,
      orderBy: { _count: { userId: 'desc' } },
      take: 10,
    }),
    db.lesson.count(),
  ]);
  const users = await db.profile.findMany({
    where: { userId: { in: byUser.map((u) => u.userId).filter((x): x is string => !!x) } },
    select: { userId: true, displayName: true },
  });
  const names = new Map(users.map((u) => [u.userId, u.displayName]));
  return {
    total,
    byFeature,
    byModel,
    byUser: byUser.map((u) => ({ ...u, name: u.userId ? (names.get(u.userId) ?? u.userId) : '—' })),
    cachedLessons,
  };
}
