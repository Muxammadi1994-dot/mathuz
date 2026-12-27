import { z } from 'zod';
import { figureSchema } from './figure';

export const LOCALES = ['uz', 'ru', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const localized = z.object({
  uz: z.string().min(1),
  ru: z.string().min(1),
  en: z.string().min(1),
});
export type Localized = z.infer<typeof localized>;

export const TRACK_SLUGS = [
  'primary',
  'middle',
  'high',
  'uz-entrance',
  'sat',
  'gre',
  'gmat',
] as const;
export type TrackSlug = (typeof TRACK_SLUGS)[number];

export const QUESTION_TYPES = ['multiple_choice', 'numeric', 'expression', 'stepwise'] as const;
export type QuestionType = (typeof QUESTION_TYPES)[number];

/** How a student's answer is checked deterministically by the verifier. */
export const answerCheck = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('choice'), value: z.string() }),
  z.object({
    kind: z.literal('numeric'),
    value: z.number(),
    tolerance: z.number().nonnegative().default(1e-6),
  }),
  z.object({
    kind: z.literal('expression'),
    value: z.string(),
    variables: z.array(z.string()).default([]),
  }),
]);
export type AnswerCheck = z.infer<typeof answerCheck>;

export const questionSchema = z.object({
  id: z.string().min(1),
  skillId: z.string().min(1),
  difficulty: z.number().int().min(1).max(5),
  type: z.enum(QUESTION_TYPES),
  stem: localized,
  choices: z.array(z.object({ id: z.string(), text: z.union([z.string(), localized]) })).optional(),
  answer: z.string(),
  answerCheck,
  solutionSteps: z.object({
    uz: z.array(z.string()),
    ru: z.array(z.string()),
    en: z.array(z.string()),
  }),
  hints: z.array(localized).length(3, 'exactly three hints, increasingly explicit'),
  tags: z.array(z.string()).default([]),
  /** drawing shown under the stem */
  figure: figureSchema.optional(),
  source: z.enum(['generated', 'manual']),
  reviewStatus: z.enum(['draft', 'auto_verified', 'approved', 'rejected']),
});
export type Question = z.infer<typeof questionSchema>;

export const workedExampleSchema = z.object({
  problem: localized,
  steps: z.object({ uz: z.array(z.string()), ru: z.array(z.string()), en: z.array(z.string()) }),
  answer: z.string(),
  answerLocalized: localized.optional(),
  figure: figureSchema.optional(),
});
export type WorkedExample = z.infer<typeof workedExampleSchema>;

export const skillSchema = z.object({
  id: z.string(),
  title: localized,
  theory: localized.optional(),
  examples: z.array(workedExampleSchema).default([]),
});
export type Skill = z.infer<typeof skillSchema>;

export const topicSchema = z.object({
  id: z.string(),
  title: localized,
  skills: z.array(skillSchema),
});
export type Topic = z.infer<typeof topicSchema>;

export const unitSchema = z.object({
  id: z.string(),
  title: localized,
  topics: z.array(topicSchema),
});
export type Unit = z.infer<typeof unitSchema>;

export const trackSchema = z.object({
  slug: z.enum(TRACK_SLUGS),
  title: localized,
  description: localized,
  units: z.array(unitSchema),
});
export type Track = z.infer<typeof trackSchema>;
