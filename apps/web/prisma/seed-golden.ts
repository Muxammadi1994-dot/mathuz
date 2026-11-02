import type { Prisma, PrismaClient } from '@prisma/client';
import { assembleGolden, GOLDEN_LESSONS } from '@mathuz/ai';

/**
 * Golden reserve → ready lessons (served from cache, no AI cost). A lesson an admin edited or had rewritten
 * (no `golden` flag any more) is never overwritten; golden rows are refreshed from the repository.
 */
export async function seedGolden(db: PrismaClient) {
  let written = 0;
  for (const g of GOLDEN_LESSONS) {
    if (!(await db.topic.findUnique({ where: { id: g.topicId }, select: { id: true } }))) continue;
    const key = { topicId: g.topicId, locale: g.locale, level: 'board-full', variant: 0 };
    const cur = await db.lesson.findUnique({ where: { topicId_locale_level_variant: key } });
    if (cur && (cur.contentJson as { golden?: boolean } | null)?.golden !== true) continue;
    const contentJson = assembleGolden(g) as unknown as Prisma.InputJsonValue;
    await db.lesson.upsert({
      where: { topicId_locale_level_variant: key },
      update: { contentJson },
      create: { ...key, contentJson },
    });
    written++;
  }
  return written;
}
