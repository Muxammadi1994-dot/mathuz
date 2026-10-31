import { z } from 'zod';
import type { AiProvider, AiResult, Locale } from '../types';
import { tutorSystemPrompt } from './tutor';

export const quickExampleSchema = z.object({
  problem: z.string(),
  steps: z.array(z.string()).min(1),
  answer: z.string(),
});
export type QuickExample = z.infer<typeof quickExampleSchema>;

/** Teacher's live-lesson assistant (SPEC 7): an instant, original worked example on a topic. */
export function quickExample(
  ai: AiProvider,
  input: {
    locale: Locale;
    topic: string;
    difficulty: number;
    note?: string;
    mock: () => QuickExample;
  },
): Promise<AiResult<QuickExample>> {
  return ai.structured({
    feature: 'live.quick_example',
    tier: 'fast',
    system: tutorSystemPrompt(
      input.locale,
      'You assist a teacher during a live lesson. Write ONE short original example problem with a numbered step-by-step solution and the final answer. Keep it board-friendly: short lines, simple LaTeX.',
    ),
    messages: [
      {
        role: 'user',
        content: `Topic: ${input.topic}. Difficulty ${input.difficulty}/5.${input.note ? ` Teacher note: ${input.note}` : ''}`,
      },
    ],
    schema: quickExampleSchema,
    schemaName: 'quick_example',
    maxTokens: 2000,
    mock: input.mock,
  });
}
