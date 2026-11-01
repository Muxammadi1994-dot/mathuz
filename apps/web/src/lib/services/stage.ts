import 'server-only';
import type { Prisma } from '@prisma/client';
import {
  generateStageLesson,
  getAiProvider,
  mockStageLesson,
  stageLessonSchema,
  type Locale,
  type StageLesson,
} from '@mathuz/ai';
import { db } from '../db';
import { assertWithinLimit, recordUsage } from '../ai/usage';
import { loc, locList } from '../utils';
import { topicSkills } from './curriculum';

export const STAGE_LEVEL = 'stage';

export type StageSource = { kind: 'topic'; id: string } | { kind: 'course'; id: string };

/** Board lesson for a curriculum topic, built from its theory + worked examples and cached per locale. */
export async function getOrCreateTopicStage(
  topicId: string,
  locale: Locale,
  userId: string,
): Promise<StageLesson> {
  const level = `${STAGE_LEVEL}${getAiProvider().isMock ? '~mock' : ''}`;
  const key = { topicId_locale_level_variant: { topicId, locale, level, variant: 0 } };
  const hit = await db.lesson.findUnique({ where: key });
  if (hit) return stageLessonSchema.parse(hit.contentJson);
  await assertWithinLimit(userId, 'generate');
  const topic = {
    ...(await db.topic.findUniqueOrThrow({
      where: { id: topicId },
      include: { unit: { include: { track: true } } },
    })),
    skills: await topicSkills(topicId),
  };
  const sourceText = topic.skills
    .map((s) => {
      const ex = (
        (s.examples as { problem: unknown; steps: unknown; answer: string }[] | null) ?? []
      )
        .map(
          (e) => `${loc(e.problem, locale)}\n${locList(e.steps, locale).join('\n')}\n= ${e.answer}`,
        )
        .join('\n\n');
      return `${loc(s.title, locale)}\n${s.theory ? loc(s.theory, locale) : ''}\n\n${ex}`;
    })
    .join('\n\n');
  const input = {
    locale,
    topic: loc(topic.title, locale),
    courseTitle: loc(topic.unit.track.title, locale),
    sourceText,
  };
  const res = await generateStageLesson(getAiProvider(), input, () => mockStageLesson(input));
  await recordUsage(userId, res.usage);
  await db.lesson.upsert({
    where: key,
    update: {},
    create: {
      topicId,
      locale,
      level,
      variant: 0,
      contentJson: res.data as unknown as Prisma.InputJsonValue,
    },
  });
  return res.data;
}

type Resolver = (id: string, locale: Locale, userId: string) => Promise<StageLesson | null>;
const resolvers: Partial<Record<StageSource['kind'], Resolver>> = {
  topic: (id, locale, userId) => getOrCreateTopicStage(id, locale, userId),
};

/** Lets other modules (courses) plug in their own stage lesson source. */
export function registerStageResolver(kind: StageSource['kind'], r: Resolver) {
  resolvers[kind] = r;
}

export async function loadStage(src: StageSource, locale: Locale, userId: string) {
  const r = resolvers[src.kind];
  return r ? r(src.id, locale, userId) : null;
}

/** Plain-text context for in-lesson questions: material (without markup) + the current step. */
export function stageContext(l: StageLesson, step: number): string {
  const material = l.materialLatex
    .replace(/\\[a-zA-Z]+\*?(\[[^\]]*\])?/g, ' ')
    .replace(/[{}]/g, ' ')
    .replace(/\s+/g, ' ');
  const cur = l.steps[Math.max(0, Math.min(l.steps.length - 1, step))];
  return `${l.title}\n${material.slice(0, 5000)}\n\nCurrent step: ${cur?.say ?? ''}`;
}
