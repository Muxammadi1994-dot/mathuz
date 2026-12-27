import 'server-only';
import { Prisma } from '@prisma/client';
import {
  generateLesson,
  getAiProvider,
  lessonSchema,
  mockLesson,
  type Lesson,
  type Locale,
} from '@mathuz/ai';
import { db } from '../db';
import { AiLimitError, recordUsage, assertWithinLimit, type AiLimitReason } from '../ai/usage';
import { loc, locList } from '../utils';
import { PUBLISHED } from './practice';
import { topicSkills } from './curriculum';
import { singleFlight } from '../single-flight';

export const MAX_VARIANTS = 3;

interface StoredExample {
  problem: unknown;
  steps: Record<string, string[]>;
  answer: string;
  answerLocalized?: unknown;
}

async function buildInput(topicId: string, locale: Locale, level: string, variant: number) {
  const topic = {
    ...(await db.topic.findUniqueOrThrow({ where: { id: topicId } })),
    skills: await topicSkills(topicId),
  };
  const skillIds = topic.skills.map((s) => s.id);
  const mc = await db.question.findMany({
    where: {
      skillId: { in: skillIds },
      type: 'multiple_choice',
      reviewStatus: { in: [...PUBLISHED] },
      difficulty: { lte: 3 },
      // a check has no place for a drawing
      figure: { equals: Prisma.AnyNull },
    },
    take: 3,
    orderBy: { difficulty: 'asc' },
  });
  const numeric = await db.question.findMany({
    where: {
      skillId: { in: skillIds },
      type: 'numeric',
      reviewStatus: { in: [...PUBLISHED] },
      difficulty: 2,
      figure: { equals: Prisma.AnyNull },
    },
    take: 3,
  });
  const checkCandidates: Lesson['checks'] = [
    ...mc.map((q) => {
      const choices = (q.choices as { id: string; text: unknown }[]) ?? [];
      return {
        question: loc(q.stem, locale),
        choices: choices.map((c) => loc(c.text, locale)),
        answerIndex: Math.max(
          0,
          choices.findIndex((c) => c.id === q.answer),
        ),
        explanation: locList(q.solutionSteps, locale).join(' '),
      };
    }),
    ...numeric.map((q) => {
      const v = Number((q.answerCheck as { value: number }).value);
      const fmt = (n: number) => String(Number(n.toFixed(3)));
      const opts = [v, v + 1, v - 1, v * 2 === v ? v + 2 : v * 2].map(fmt);
      return {
        question: loc(q.stem, locale),
        choices: opts,
        answerIndex: 0,
        explanation: locList(q.solutionSteps, locale).join(' '),
      };
    }),
  ]
    .slice(0, 3)
    .map((c, i) => {
      // rotate correct option so it is not always first
      const shift = i % c.choices.length;
      const choices = [...c.choices.slice(shift), ...c.choices.slice(0, shift)];
      return {
        ...c,
        choices,
        answerIndex: (c.answerIndex - shift + c.choices.length) % c.choices.length,
      };
    });
  const examples = topic.skills.flatMap((s) =>
    ((s.examples as StoredExample[] | null) ?? []).map((e) => ({
      problem: loc(e.problem, locale),
      steps: e.steps[locale] ?? e.steps.uz ?? [],
      answer: e.answerLocalized ? loc(e.answerLocalized, locale) : e.answer,
    })),
  );
  return {
    topic,
    input: {
      locale,
      topicTitle: loc(topic.title, locale),
      skills: topic.skills.map((s) => ({
        title: loc(s.title, locale),
        theory: s.theory ? loc(s.theory, locale) : undefined,
      })),
      examples,
      checkCandidates,
      level,
      variant,
    },
  };
}

/**
 * Returns the lesson for (topic, locale, level, variant), generating and caching it on first request.
 * Cached lessons are shared by all students and cost nothing (SPEC 2: cost control).
 */
export async function getOrCreateLesson(opts: {
  topicId: string;
  locale: Locale;
  level?: string;
  variant?: number;
  userId: string;
}): Promise<{
  lesson: Lesson;
  cached: boolean;
  lessonId: string;
  /** set when the plan cannot have an AI lesson written: a basic lesson from the knowledge base is shown instead */
  basic?: AiLimitReason;
}> {
  // Mock lessons are cached under a separate key so they are never served once a real API key is configured.
  const level = `${opts.level ?? 'standard'}${getAiProvider().isMock ? '~mock' : ''}`;
  const variant = Math.max(0, Math.min(MAX_VARIANTS, opts.variant ?? 0));
  const key = {
    topicId_locale_level_variant: { topicId: opts.topicId, locale: opts.locale, level, variant },
  };
  const cachedLesson = async () => {
    const existing = await db.lesson.findUnique({ where: key });
    return existing
      ? {
          lesson: lessonSchema.parse(existing.contentJson),
          cached: true,
          lessonId: existing.id,
        }
      : null;
  };
  const hit = await cachedLesson();
  if (hit) return hit;

  const { input } = await buildInput(opts.topicId, opts.locale, opts.level ?? 'standard', variant);
  try {
    await assertWithinLimit(opts.userId, 'generate');
  } catch (e) {
    // no AI for this plan (or budget spent): the basic lesson is assembled from the knowledge base at no cost
    if (e instanceof AiLimitError)
      return { lesson: mockLesson(input), cached: false, lessonId: '', basic: e.reason };
    throw e;
  }
  // several first viewers at once: one of them writes the lesson, the others wait for it (paid once)
  return singleFlight(
    `lesson:${opts.topicId}:${opts.locale}:${level}:${variant}`,
    cachedLesson,
    async () => {
      const res = await generateLesson(getAiProvider(), input);
      await recordUsage(opts.userId, res.usage);
      const saved = await db.lesson.upsert({
        where: key,
        update: {},
        create: {
          topicId: opts.topicId,
          locale: opts.locale,
          level,
          variant,
          contentJson: res.data as unknown as Prisma.InputJsonValue,
        },
      });
      return { lesson: res.data, cached: false, lessonId: saved.id };
    },
  );
}

/** Plain-text rendering of a lesson used as context for in-lesson questions. */
export function lessonToContext(l: Lesson): string {
  return [
    l.title,
    l.intro,
    ...l.steps.map((s) => `${s.heading}: ${s.text}`),
    ...l.examples.map((e) => `${e.problem} → ${e.answer}`),
    l.summary,
  ]
    .join('\n')
    .slice(0, 6000);
}
