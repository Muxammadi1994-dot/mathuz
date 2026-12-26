/**
 * Grading a written proof like a strict, fair teacher: every rubric criterion gets its points (partial credit
 * where a milestone is half done), the first logical gap is named, and the feedback guides without writing the
 * proof for the student. The rubric and the model proof come from the bank, so grading does not depend on the
 * AI inventing the proof itself.
 */
import { redact } from '../redact';
import { z } from 'zod';
import type { AiContentPart, AiProvider, AiResult, Locale } from '../types';
import { tutorSystemPrompt } from './tutor';

export const proofReviewSchema = z.object({
  criteria: z
    .array(
      z.object({
        index: z.number().int().describe('0-based index of the rubric criterion'),
        awarded: z.number().describe('points given for it (0 … its maximum; halves allowed)'),
        comment: z.string().describe('one sentence: what is there / what is missing'),
      }),
    )
    .describe('one entry per rubric criterion, in rubric order'),
  firstGap: z
    .string()
    .describe(
      'the first unjustified or wrong step in the student proof (quote it), or empty if none',
    ),
  feedback: z
    .string()
    .describe(
      'short teacher feedback: what is good, what to fix, a guiding question — never write the missing proof',
    ),
  readable: z.boolean().describe('false if the text/photo cannot be read or is not an attempt'),
});
export type ProofReview = z.infer<typeof proofReviewSchema>;

export interface ProofGradeInput {
  locale: Locale;
  statement: string;
  figure?: string;
  rubric: { criterion: string; points: number }[];
  modelProof: string[];
  /** the student's typed proof (math in $...$) */
  text?: string;
  /** or a photo of the notebook */
  image?: { mediaType: 'image/png' | 'image/jpeg' | 'image/webp'; dataBase64: string };
}

export function gradeProof(
  ai: AiProvider,
  input: ProofGradeInput,
  mock: () => ProofReview,
): Promise<AiResult<ProofReview>> {
  const content: AiContentPart[] = [];
  if (input.image)
    content.push({
      type: 'image',
      mediaType: input.image.mediaType,
      dataBase64: input.image.dataBase64,
    });
  content.push({
    type: 'text',
    text: JSON.stringify({
      statement: input.statement,
      figure: input.figure,
      rubric: input.rubric.map((r, i) => ({ index: i, criterion: r.criterion, points: r.points })),
      modelProof: input.modelProof,
      studentProof: input.text ? redact(input.text) : '(see the photo)',
    }),
  });
  return ai.structured({
    feature: 'proof.grade',
    tier: 'tutor',
    effort: 'medium',
    system: tutorSystemPrompt(
      input.locale,
      `You grade a student's written PROOF against a rubric, like a strict but fair examiner.
- A different correct proof gets full credit; the model proof is only a reference.
- Award a criterion only if the student actually states and justifies it; "obvious" or an assertion without a reason gets at most half.
- Circular reasoning, proving a special case only, or using the statement to prove itself earns no credit for that step.
- Name the FIRST gap or error precisely (quote the student's line).
- Feedback: start with what is right, then the main fix and one guiding question. Never write out the missing steps or the full proof.`,
    ),
    messages: [{ role: 'user', content }],
    schema: proofReviewSchema,
    schemaName: 'proof_review',
    maxTokens: 6000,
    mock,
  });
}

const DEMO: Record<Locale, string> = {
  uz: "Demo rejim: AI kaliti ulanganda isbotingiz rubrika bo'yicha baholanadi. Har bir qadamni nima uchun to'g'riligini yozganingizni tekshiring.",
  ru: 'Демо-режим: с ключом AI доказательство будет оценено по критериям. Проверьте, что каждый шаг обоснован.',
  en: 'Demo mode: with an AI key your proof is graded against the rubric. Check that every step says why it holds.',
};

/** Demo grading: half of each criterion for any non-empty attempt. */
export function mockProofReview(input: ProofGradeInput): ProofReview {
  const tried = !!input.image || (input.text?.trim().length ?? 0) > 20;
  return {
    criteria: input.rubric.map((r, i) => ({
      index: i,
      awarded: tried ? r.points / 2 : 0,
      comment: tried ? '(demo)' : '—',
    })),
    firstGap: '',
    feedback: DEMO[input.locale],
    readable: tried,
  };
}
