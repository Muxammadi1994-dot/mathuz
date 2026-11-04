/**
 * Adaptive detour inside a board lesson: when a student answers a check question wrong, the teacher does what a
 * good teacher does — finds the misconception behind the chosen wrong option, works one simpler similar example on
 * the board, and asks a new check question before going on. Written once per (lesson step, wrong option), cached.
 */
import { z } from 'zod';
import type { AiProvider, AiResult, Locale } from '../types';
import { stageStepSchema, type StageStep } from './stage';
import { BOARD_RULES } from './lesson-engine';

export const remedialSchema = z.object({
  misconception: z
    .string()
    .describe('one sentence: the likely reasoning error behind the chosen wrong answer'),
  steps: z
    .array(stageStepSchema)
    .min(2)
    .max(5)
    .describe(
      '2–4 board steps: name the mistake kindly, work ONE simpler similar example line by line, then the last step ' +
        'ends with a NEW check question (different numbers, same idea) with its explanation',
    ),
});
export type Remedial = z.infer<typeof remedialSchema>;

export interface RemedialInput {
  locale: Locale;
  grade?: number | null;
  lessonTitle: string;
  /** the lesson material and the current step (plain text) */
  context: string;
  check: { question: string; choices: string[]; answerIndex: number; explanation: string };
  picked: number;
}

const LANG: Record<Locale, string> = { uz: 'Uzbek (Latin script)', ru: 'Russian', en: 'English' };

export function writeRemedial(
  ai: AiProvider,
  input: RemedialInput,
  mock: () => Remedial,
): Promise<AiResult<Remedial>> {
  return ai.structured({
    feature: 'stage.remedial',
    tier: 'tutor',
    effort: 'medium',
    system: `You are a master mathematics teacher at the board${
      input.grade ? ` (grade ${input.grade})` : ''
    }. A student just answered your check question WRONG. Do what an excellent teacher does:
1. Briefly and warmly name what probably went wrong (based on the option they chose) — never blame.
2. Start a new board page ("newPage") and work ONE simpler, similar example step by step, saying why each step is done.
3. Finish with a NEW quick check question on the same idea with different numbers (its answer must be right; compute twice).
Keep it short (2–4 steps), speak naturally, write in ${LANG[input.locale]}.
${BOARD_RULES}`,
    messages: [
      {
        role: 'user',
        content: JSON.stringify({
          lesson: input.lessonTitle,
          context: input.context.slice(0, 6000),
          question: input.check.question,
          choices: input.check.choices,
          rightAnswer: input.check.choices[input.check.answerIndex],
          explanation: input.check.explanation,
          studentChose: input.check.choices[input.picked],
        }),
      },
    ],
    schema: remedialSchema,
    schemaName: 'remedial_detour',
    maxTokens: 12000,
    mock,
  });
}

/* ---------------- deterministic demo (MOCK_AI) ---------------- */

const W = {
  uz: {
    mis: "O'quvchi to'g'ri javob o'rniga boshqa variantni tanladi.",
    say1: "Hechqisi yo'q, bu joyda ko'pchilik adashadi. Keling, sekinroq, boshqa misolda ko'rib chiqamiz.",
    write: 'Yana bir bor, qadamma-qadam',
    say2: "Endi xuddi shunday savolga o'zingiz javob bering.",
    again: '(demo) Yana bir bor:',
  },
  ru: {
    mis: 'Ученик выбрал не тот вариант.',
    say1: 'Ничего страшного, здесь многие ошибаются. Давайте разберём медленнее, на другом примере.',
    write: 'Ещё раз, по шагам',
    say2: 'Теперь ответьте сами на похожий вопрос.',
    again: '(демо) Ещё раз:',
  },
  en: {
    mis: 'The student chose a different option than the right one.',
    say1: "No problem — many students slip here. Let's go through it more slowly with another example.",
    write: 'Once more, step by step',
    say2: 'Now answer a similar question yourself.',
    again: '(demo) Once more:',
  },
} as const;

export function mockRemedial(input: RemedialInput): Remedial {
  const w = W[input.locale];
  const steps: StageStep[] = [
    {
      say: w.say1,
      board: [{ type: 'newPage' }, { type: 'write', text: w.write, color: '#1971c2' }],
    },
    {
      say: `${input.check.explanation} ${w.say2}`,
      board: [{ type: 'write', text: input.check.choices[input.check.answerIndex] ?? '' }],
      // demo: the same idea asked again (the real teacher writes a new question with other numbers)
      check: { ...input.check, question: `${w.again} ${input.check.question}` },
    },
  ];
  return { misconception: w.mis, steps };
}
