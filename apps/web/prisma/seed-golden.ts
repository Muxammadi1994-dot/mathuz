import type { Prisma, PrismaClient } from '@prisma/client';
import { assembleGolden, GOLDEN_LESSONS } from '@mathuz/ai/golden';

/**
 * Golden reserve → ready lessons (served from cache, no AI cost). A lesson an admin edited or had rewritten
 * (no `golden` flag any more) is never overwritten; golden rows are refreshed from the repository.
 */
export async function seedGolden(db: PrismaClient) {
  let written = 0;
  for (const g of GOLDEN_LESSONS) {
    if (g.conceptId) {
      // a golden concept lesson → concept_lessons (an admin-edited / rewritten one is kept)
      if (!(await db.skill.findUnique({ where: { id: g.conceptId }, select: { id: true } })))
        continue;
      const where = { skillId_locale: { skillId: g.conceptId, locale: g.locale } };
      const cur = await db.conceptLesson.findUnique({ where });
      if (cur && !cur.mock && (cur.contentJson as { golden?: boolean } | null)?.golden !== true)
        continue;
      const contentJson = assembleGolden(g) as unknown as Prisma.InputJsonValue;
      await db.conceptLesson.upsert({
        where,
        update: { contentJson, mock: false },
        create: { skillId: g.conceptId, locale: g.locale, contentJson, mock: false },
      });
      written++;
      continue;
    }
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
