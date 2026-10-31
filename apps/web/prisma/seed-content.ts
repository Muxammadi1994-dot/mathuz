import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Prisma, PrismaClient } from '@prisma/client';
import { buildCurriculum, buildSatMockTests, type Question } from '@mathuz/content';

const json = (v: unknown) => v as Prisma.InputJsonValue;

function questionData(q: Question) {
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
    tags: q.tags,
    source: q.source,
  };
}

/** Upserts the full curriculum tree and the question bank. Idempotent. */
export async function seedContent(db: PrismaClient) {
  const { tracks, questions } = buildCurriculum();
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
          const data = {
            topicId: tp.id,
            order: si,
            title: json(s.title),
            theory: s.theory ? json(s.theory) : undefined,
            examples: json(s.examples),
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

  // Template-generated bank: keep review status if an admin already changed it.
  for (const q of questions) {
    await db.question.upsert({
      where: { id: q.id },
      update: questionData(q),
      create: { id: q.id, ...questionData(q), reviewStatus: q.reviewStatus },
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
