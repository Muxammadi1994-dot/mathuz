import { z } from 'zod';
import type { AiProvider, AiResult, Locale } from '../types';
import { tutorSystemPrompt } from './tutor';

export const whiteboardReviewSchema = z.object({
  lines: z
    .array(
      z.object({
        text: z.string().describe('What the student wrote on this line (LaTeX allowed)'),
        ok: z.boolean(),
        comment: z.string().optional(),
      }),
    )
    .describe('The handwritten solution read line by line, top to bottom'),
  firstErrorLine: z
    .number()
    .int()
    .nullable()
    .describe('1-based index of the first incorrect line, or null'),
  feedback: z
    .string()
    .describe(
      'Short encouraging feedback that points to the error with a guiding question, without giving the final answer',
    ),
});
export type WhiteboardReview = z.infer<typeof whiteboardReviewSchema>;

const MOCK: Record<Locale, WhiteboardReview> = {
  uz: {
    lines: [{ text: '(demo) yechimingiz o‘qildi', ok: true }],
    firstErrorLine: null,
    feedback:
      "Demo rejim: yechimingizni ko'rdim. Har bir qatorda tenglikning ikkala tomoniga bir xil amal bajarilganini tekshiring. Qaysi qatorda ishora o'zgardi?",
  },
  ru: {
    lines: [{ text: '(демо) решение прочитано', ok: true }],
    firstErrorLine: null,
    feedback:
      'Демо-режим: я посмотрел решение. Проверьте, что в каждой строке с обеими частями выполняется одно и то же действие. В какой строке изменился знак?',
  },
  en: {
    lines: [{ text: '(demo) solution read', ok: true }],
    firstErrorLine: null,
    feedback:
      'Demo mode: I looked at your work. Check that each line applies the same operation to both sides. On which line did a sign change?',
  },
};

/** "Show AI" (SPEC 5.4): Claude vision reads a handwritten solution and locates the first mistake. */
export function reviewWhiteboard(
  ai: AiProvider,
  input: {
    locale: Locale;
    imageBase64: string;
    mediaType?: 'image/png' | 'image/jpeg';
    problem?: string;
  },
): Promise<AiResult<WhiteboardReview>> {
  return ai.structured({
    feature: 'whiteboard.review',
    tier: 'tutor',
    system: tutorSystemPrompt(
      input.locale,
      "You are looking at a photo of a student's whiteboard with a handwritten math solution. Read it line by line (top to bottom), mark which lines are mathematically correct, and find the FIRST incorrect line. Give Socratic feedback: point to where the error is and ask a guiding question; do not give the final answer. If the board is empty or unreadable, say so kindly.",
    ),
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'image',
            mediaType: input.mediaType ?? 'image/png',
            dataBase64: input.imageBase64,
          },
          {
            type: 'text',
            text: input.problem
              ? `Problem the student is solving: ${input.problem}`
              : 'Review the solution on the board.',
          },
        ],
      },
    ],
    schema: whiteboardReviewSchema,
    schemaName: 'whiteboard_review',
    maxTokens: 4000,
    mock: () => MOCK[input.locale],
  });
}

export const workPhotoReviewSchema = whiteboardReviewSchema.extend({
  verdict: z
    .enum(['correct', 'partial', 'wrong', 'unreadable', 'other_problem'])
    .describe(
      'correct: right method and answer; partial: right idea but an error or unfinished; wrong: wrong method/answer; ' +
        'unreadable: cannot read the photo; other_problem: the photo shows a different problem',
    ),
  studentAnswer: z
    .string()
    .describe("the student's final answer as written (math in $...$), or empty"),
});
export type WorkPhotoReview = z.infer<typeof workPhotoReviewSchema>;

const PHOTO_MOCK: Record<Locale, WorkPhotoReview> = {
  uz: { ...MOCK.uz, verdict: 'partial', studentAnswer: '' },
  ru: { ...MOCK.ru, verdict: 'partial', studentAnswer: '' },
  en: { ...MOCK.en, verdict: 'partial', studentAnswer: '' },
};

/**
 * A photo of the student's notebook (paper) with a handwritten solution of a known problem. The app passes the
 * problem, its verified answer and the model solution, so the verdict does not depend on the AI solving it again.
 */
export function reviewWorkPhoto(
  ai: AiProvider,
  input: {
    locale: Locale;
    imageBase64: string;
    mediaType: 'image/png' | 'image/jpeg' | 'image/webp';
    problem: string;
    answer?: string;
    solution?: string[];
  },
): Promise<AiResult<WorkPhotoReview>> {
  return ai.structured({
    feature: 'photo.review',
    tier: 'tutor',
    system: tutorSystemPrompt(
      input.locale,
      `You are checking a photo of a student's notebook: a handwritten solution of the given problem. Like a strict but kind teacher:
1. Read the work line by line (top to bottom; ignore crossed-out parts and other exercises on the page) and transcribe each line in LaTeX.
2. Judge every line: is this transformation mathematically valid and does it follow from the previous one? Find the FIRST wrong line.
3. Compare the student's final answer with the verified correct answer you are given (equivalent forms count as equal).
4. A right answer with wrong or missing reasoning is "partial". Unreadable photo or a different problem — say so.
5. Feedback: what is good, where exactly the error is and a guiding question — do not write out the full correct solution.`,
    ),
    messages: [
      {
        role: 'user',
        content: [
          { type: 'image', mediaType: input.mediaType, dataBase64: input.imageBase64 },
          {
            type: 'text',
            text: JSON.stringify({
              problem: input.problem,
              verifiedAnswer: input.answer,
              modelSolution: input.solution?.slice(0, 20),
            }),
          },
        ],
      },
    ],
    schema: workPhotoReviewSchema,
    schemaName: 'work_photo_review',
    maxTokens: 6000,
    mock: () => PHOTO_MOCK[input.locale],
  });
}
