import type { Prisma, PrismaClient } from '@prisma/client';
import { buildCurriculum, PROGRAMS } from '@mathuz/content';
import { questionData } from './seed-content';

const L = (t: [string, string, string]) => ({ uz: t[0], ru: t[1], en: t[2] });

/**
 * Exam programs (SPEC-3 §2): own structure + own concepts, and links to base concepts selected by grade/area.
 * Re-running refreshes the links (the base grows, so programs pick up new published concepts).
 */
export async function seedPrograms(db: PrismaClient) {
  // the old outline-only entrance track is superseded by the "abituriyent" and "milliy-sertifikat" programs
  await db.track.updateMany({ where: { slug: 'uz-entrance' }, data: { status: 'archived' } });
  let links = 0;
  for (const p of PROGRAMS) {
    const data = {
      order: p.order,
      title: L(p.title),
      description: L(p.description),
      kind: p.kind,
      startGrade: p.startGrade,
      endGrade: p.endGrade,
      examFormat: (p.exam ?? undefined) as Prisma.InputJsonValue | undefined,
      status: 'published',
    };
    await db.track.upsert({
      where: { id: p.slug },
      update: data,
      create: { id: p.slug, slug: p.slug, ...data },
    });
    for (const [si, st] of p.stages.entries()) {
      await db.unit.upsert({
        where: { id: st.id },
        update: { order: si, title: L(st.title), trackId: p.slug },
        create: { id: st.id, trackId: p.slug, order: si, title: L(st.title) },
      });
      for (const [ti, tp] of st.topics.entries()) {
        await db.topic.upsert({
          where: { id: tp.id },
          update: { order: ti, title: L(tp.title), unitId: st.id },
          create: { id: tp.id, unitId: st.id, order: ti, title: L(tp.title) },
        });
        for (const [oi, [id, uz, ru, en, area, grade, pre]] of (tp.own ?? []).entries()) {
          const sk = {
            topicId: tp.id,
            order: oi,
            title: { uz, ru, en },
            kind: 'skill',
            area,
            gradeFrom: grade,
            gradeTo: grade,
            source: 'program',
            sourceRef: p.slug,
            aliases: [uz, ru, en],
          };
          await db.skill.upsert({ where: { id }, update: sk, create: { id, ...sk } });
          for (const from of pre) {
            if (!(await db.skill.findUnique({ where: { id: from }, select: { id: true } })))
              continue;
            await db.skillEdge.upsert({
              where: { fromId_toId_kind: { fromId: from, toId: id, kind: 'prerequisite' } },
              update: {},
              create: { fromId: from, toId: id },
            });
          }
        }
        await db.topicSkill.deleteMany({ where: { topicId: tp.id } });
        const where: Prisma.SkillWhereInput[] = [];
        if (tp.select)
          where.push({
            status: 'published',
            source: { not: 'program' },
            gradeFrom: { gte: tp.select.grades[0], lte: tp.select.grades[1] },
            ...(tp.select.areas ? { area: { in: tp.select.areas } } : {}),
          });
        if (tp.ids?.length) where.push({ id: { in: tp.ids } });
        if (where.length === 0) continue;
        const picked = await db.skill.findMany({
          where: { OR: where, topicId: { not: tp.id } },
          orderBy: [{ gradeFrom: 'asc' }, { id: 'asc' }],
          select: { id: true },
        });
        if (picked.length)
          await db.topicSkill.createMany({
            data: picked.map((s, i) => ({ topicId: tp.id, skillId: s.id, order: i })),
          });
        links += picked.length;
      }
    }
  }
  // international programs after the national ones
  for (const [i, slug] of ['sat', 'gre', 'gmat'].entries())
    await db.track.updateMany({ where: { slug }, data: { order: 20 + i, kind: 'international' } });
  // hand-authored content of program-own concepts (theory, worked examples, question bank)
  const { programContent } = buildCurriculum();
  for (const [id, c] of Object.entries(programContent.skills)) {
    await db.skill.updateMany({
      where: { id },
      data: {
        theory: c.theory as Prisma.InputJsonValue,
        examples: c.examples as unknown as Prisma.InputJsonValue,
      },
    });
  }
  const existing = new Set(
    (
      await db.skill.findMany({
        where: { id: { in: Object.keys(programContent.skills) } },
        select: { id: true },
      })
    ).map((s) => s.id),
  );
  for (const q of programContent.questions.filter((x) => existing.has(x.skillId)))
    await db.question.upsert({
      where: { id: q.id },
      update: questionData(q),
      create: { id: q.id, ...questionData(q), reviewStatus: q.reviewStatus },
    });
  return { programs: PROGRAMS.length, links };
}
