import 'server-only';
import type { ReviewStatus, Role } from '@prisma/client';
import { db } from '../db';

/** Content review queue: generated questions awaiting a human decision (SPEC 4). */
export async function reviewQueue(status: ReviewStatus, take = 20, skip = 0) {
  const where = { reviewStatus: status, source: 'generated' as const };
  const [items, total, counts] = await Promise.all([
    db.question.findMany({
      where,
      orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
      take,
      skip,
      include: { skill: { select: { title: true } } },
    }),
    db.question.count({ where }),
    db.question.groupBy({ by: ['reviewStatus'], _count: { _all: true } }),
  ]);
  return {
    items,
    total,
    counts: Object.fromEntries(counts.map((c) => [c.reviewStatus, c._count._all])) as Partial<
      Record<ReviewStatus, number>
    >,
  };
}

export async function setReviewStatus(questionIds: string[], status: ReviewStatus) {
  await db.question.updateMany({
    where: { id: { in: questionIds } },
    data: { reviewStatus: status },
  });
}

export async function listUsers(query: string, take = 50) {
  return db.user.findMany({
    where: query
      ? {
          OR: [
            { email: { contains: query, mode: 'insensitive' } },
            { username: { contains: query, mode: 'insensitive' } },
            { profile: { displayName: { contains: query, mode: 'insensitive' } } },
          ],
        }
      : {},
    include: { profile: true, subscription: true },
    orderBy: { createdAt: 'desc' },
    take,
  });
}

export async function setRole(userId: string, role: Role) {
  await db.profile.update({ where: { userId }, data: { role } });
}
