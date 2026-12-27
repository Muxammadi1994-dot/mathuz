import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Prisma, PrismaClient } from '@prisma/client';
import {
  buildCurriculum,
  buildSatMockTests,
  CONTENT_EDGES,
  CONTENT_META,
  type Question,
} from '@mathuz/content';

const json = (v: unknown) => v as Prisma.InputJsonValue;

export function questionData(q: Question) {
  return {
    skillId: q.skillId,
    difficulty: q.difficulty,
    type: q.type,
    stem: json(q.stem),
    choices: q.choices ? json(q.choices) : undefined,
    answer: q.answer,
    answerCheck: json(q.answerCheck),
    solutionSteps: json(q.solutionSteps),
    hints: json(q.hints),
    figure: q.figure ? json(q.figure) : undefined,
    tags: q.tags,
    source: q.source,
  };
}

/** Upserts the full curriculum tree and the question bank. Idempotent. */
export async function seedContent(db: PrismaClient) {
  const { tracks, questions, concepts, edges, shared } = buildCurriculum();
  for (const [ti, t] of tracks.entries()) {
    await db.track.upsert({
      where: { id: t.slug },
      update: { order: ti, title: json(t.title), description: json(t.description) },
      create: {
        id: t.slug,
        slug: t.slug,
        order: ti,
        title: json(t.title),
        description: json(t.description),
      },
    });
    for (const [ui, u] of t.units.entries()) {
      await db.unit.upsert({
        where: { id: u.id },
        update: { order: ui, title: json(u.title), trackId: t.slug },
        create: { id: u.id, trackId: t.slug, order: ui, title: json(u.title) },
      });
      for (const [pi, tp] of u.topics.entries()) {
        await db.topic.upsert({
          where: { id: tp.id },
          update: { order: pi, title: json(tp.title), unitId: u.id },
          create: { id: tp.id, unitId: u.id, order: pi, title: json(tp.title) },
        });
        for (const [si, s] of tp.skills.entries()) {
          const meta = CONTENT_META[s.id] ?? concepts[s.id];
          const data = {
            topicId: tp.id,
            order: si,
            title: json(s.title),
            theory: s.theory ? json(s.theory) : undefined,
            examples: json(s.examples),
            kind: 'skill',
            area: meta?.area,
            gradeFrom: meta?.gradeFrom,
            gradeTo: meta?.gradeTo,
            source: 'seed',
            aliases: [s.title.uz, s.title.ru, s.title.en],
          };
          await db.skill.upsert({
            where: { id: s.id },
            update: data,
            create: { id: s.id, ...data },
          });
        }
      }
    }
  }

  // Template-generated bank: keep review status if an admin already changed it, and the difficulty once it was
  // calibrated from students' answers.
  const calibrated = new Set(
    (await db.question.findMany({ where: { calibrated: true }, select: { id: true } })).map(
      (q) => q.id,
    ),
  );
  for (const q of questions) {
    const data = questionData(q);
    await db.question.upsert({
      where: { id: q.id },
      update: calibrated.has(q.id) ? { ...data, difficulty: undefined } : data,
      create: { id: q.id, ...questionData(q), reviewStatus: q.reviewStatus },
    });
  }

  // Remove topics/units that are no longer part of a program tree (e.g. after restructuring the school skeleton).
  const keepSkills = tracks.flatMap((t) =>
    t.units.flatMap((u) => u.topics.flatMap((tp) => tp.skills.map((sk) => sk.id))),
  );
  // only title-only seed concepts that disappeared from the skeleton (never AI/book/manual ones or ones with questions)
  await db.skill.deleteMany({
    where: { id: { notIn: keepSkills }, source: 'seed', questions: { none: {} } },
  });
  const keepTopics = tracks.flatMap((t) => t.units.flatMap((u) => u.topics.map((tp) => tp.id)));
  const keepUnits = tracks.flatMap((t) => t.units.map((u) => u.id));
  await db.topic.deleteMany({ where: { id: { notIn: keepTopics }, skills: { none: {} } } });
  await db.unit.deleteMany({ where: { id: { notIn: keepUnits }, topics: { none: {} } } });

  for (const x of shared) {
    await db.topicSkill.upsert({
      where: { topicId_skillId: { topicId: x.topicId, skillId: x.skillId } },
      update: { order: x.order },
      create: x,
    });
  }

  for (const [fromId, toId] of [...CONTENT_EDGES, ...edges]) {
    await db.skillEdge.upsert({
      where: { fromId_toId_kind: { fromId, toId, kind: 'prerequisite' } },
      update: {},
      create: { fromId, toId, kind: 'prerequisite' },
    });
  }

  for (const m of buildSatMockTests(questions)) {
    const data = { trackSlug: m.trackSlug, title: m.title, sections: json(m.sections) };
    await db.mockTest.upsert({ where: { id: m.id }, update: data, create: { id: m.id, ...data } });
  }

  // AI-generated questions from `pnpm --filter @mathuz/content generate` (go to the admin review queue).
  const genDir = join(process.cwd(), '..', '..', 'packages', 'content', 'data', 'generated');
  let aiCount = 0;
  if (existsSync(genDir)) {
    for (const f of readdirSync(genDir).filter((x) => x.endsWith('.json'))) {
      const list = JSON.parse(readFileSync(join(genDir, f), 'utf8')) as Question[];
      for (const q of list) {
        await db.question.upsert({
          where: { id: q.id },
          update: {},
          create: { id: q.id, ...questionData(q), reviewStatus: q.reviewStatus },
        });
        aiCount++;
      }
    }
  }
  return { tracks: tracks.length, questions: questions.length, aiQuestions: aiCount };
}
