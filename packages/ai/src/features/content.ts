import { z } from 'zod';
import type { AiProvider, AiResult } from '../types';

const loc = z.object({ uz: z.string(), ru: z.string(), en: z.string() });

export const generatedQuestionSchema = z.object({
  type: z.enum(['multiple_choice', 'numeric', 'expression']),
  difficulty: z.number().int().min(1).max(5),
  stem: loc,
  choices: z.array(z.object({ id: z.enum(['A', 'B', 'C', 'D']), text: z.string() })).optional(),
  answer: z.string().describe('Choice letter, a number/fraction like "3/4", or an expression in x'),
  verify: z
    .string()
    .describe(
      'A SymPy expression that independently computes the numeric answer, e.g. "solve(Eq(3*x+5, 20), x)[0]"',
    ),
  solutionSteps: z.object({
    uz: z.array(z.string()),
    ru: z.array(z.string()),
    en: z.array(z.string()),
  }),
  hints: z.array(loc).length(3),
});
export type AiGeneratedQuestion = z.infer<typeof generatedQuestionSchema>;

export const questionBatchSchema = z.object({ questions: z.array(generatedQuestionSchema).min(1) });

export const CONTENT_SYSTEM_PROMPT = `You are an expert math assessment writer for OnlineMath, an AI math tutor for students in Uzbekistan.
Write ORIGINAL practice questions. Never copy or paraphrase official SAT, GRE or GMAT questions; only match their format and difficulty.
Every question must be provided in three languages: Uzbek (Latin script), Russian and English, with identical math.
Use inline LaTeX between $...$ for all math. Provide exactly three hints that become progressively more explicit, never revealing the final answer in hint 1 or 2.
For each question provide "verify": a single SymPy expression (using x, y, Rational, Eq, solve, sqrt, pi) that computes the numeric answer independently.
Multiple-choice questions have exactly four options A-D with plausible distractors based on common mistakes.`;

export interface GenerateQuestionsInput {
  skillTitle: string;
  skillId: string;
  track: string;
  count: number;
  difficulty: number;
  mockSample: () => AiGeneratedQuestion[];
}

export function generateQuestions(
  ai: AiProvider,
  input: GenerateQuestionsInput,
): Promise<AiResult<{ questions: AiGeneratedQuestion[] }>> {
  return ai.structured({
    feature: 'content.generate',
    tier: 'content',
    system: CONTENT_SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `Track: ${input.track}\nSkill: ${input.skillTitle} (${input.skillId})\nWrite ${input.count} questions at difficulty ${input.difficulty} (1=easiest, 5=hardest).`,
      },
    ],
    schema: questionBatchSchema,
    schemaName: 'question_batch',
    maxTokens: 32000,
    mock: () => ({ questions: input.mockSample() }),
  });
}
