/**
 * Worked solutions for a textbook or a problem collection: every exercise on the given pages is found and solved
 * step by step the way a strong teacher would write it in a notebook. The app re-computes numeric answers with
 * SymPy ("verify") and asks for a corrected solution when they disagree.
 */
import { z } from 'zod';
import type { AiProvider, AiResult, Locale } from '../types';

export const bookProblemSchema = z.object({
  label: z.string().describe('the exercise number exactly as printed, e.g. "12", "3.4", "15 b)"'),
  page: z.number().int().describe('page number the exercise is printed on (from the [n] markers)'),
  statement: z
    .string()
    .describe('the full exercise text as printed (fix OCR noise), math in $...$ LaTeX'),
  choices: z
    .array(z.string())
    .describe(
      'answer options A, B, C, D… as printed (math in $...$); empty if the exercise has none',
    ),
  steps: z
    .array(z.string())
    .min(1)
    .describe(
      'the full worked solution, one logical step per item: what is done and why, math in $...$; ' +
        'nothing skipped, like a model solution in a notebook',
    ),
  answer: z
    .string()
    .describe('the final answer, short, math in $...$ (for options also the letter)'),
  numeric: z
    .string()
    .describe(
      'the final answer as a plain number ("12", "-2.5", "3/4") when it is a single number, else empty string',
    ),
  verify: z
    .string()
    .describe(
      'one SymPy expression that independently computes the numeric final answer (x, y, Rational, sqrt, pi, ' +
        'log, sin, solve…); empty string if the answer is not a single number (proof, set, expression…)',
    ),
});
export type BookProblem = z.infer<typeof bookProblemSchema>;

export const bookProblemsSchema = z.object({ problems: z.array(bookProblemSchema) });
export type BookProblems = z.infer<typeof bookProblemsSchema>;

const LANG: Record<Locale, string> = { uz: 'Uzbek (Latin script)', ru: 'Russian', en: 'English' };

export interface SolveInput {
  bookTitle: string;
  grade?: number | null;
  locale: Locale;
  lessonTitle: string;
  /** page texts with [n] markers */
  pages: string;
  /** re-solve: earlier answers that the SymPy check rejected */
  fixNotes?: string[];
}

export const SOLVER_SYSTEM = (locale: Locale, grade?: number | null) =>
  `You are an outstanding mathematics teacher writing the complete solution manual ("to'liq ishlanishi") for a textbook or problem collection${
    grade ? ` (grade ${grade})` : ''
  }.
TASK: find EVERY exercise / problem / test item on the pages (numbered exercises, "Mashqlar", "Упражнения", test items with options; skip worked examples the book already solves) and solve each one completely.
- Copy the statement faithfully (repair OCR noise, write math as LaTeX in $...$).
- Solve with the method the book teaches in this section, at the level of its students; every step says what is done and why; no skipped algebra; check the answer (substitution, domain, units) in the last step.
- Multi-part exercises (a, b, c…) may be split into separate items labelled "12 a)", "12 b)".
- For multiple-choice items solve the problem, then name the right option.
- Be absolutely correct: compute carefully; if a statement is ambiguous or misprinted, say so in the first step and solve the most likely intended version.
- Write the solutions in ${LANG[locale]}; keep the statement in the book's language.`;

export function solveBookProblems(
  ai: AiProvider,
  input: SolveInput,
  mock: () => BookProblems,
): Promise<AiResult<BookProblems>> {
  return ai.structured({
    feature: 'book.solve',
    tier: 'content',
    effort: 'high',
    system:
      SOLVER_SYSTEM(input.locale, input.grade) +
      (input.fixNotes?.length
        ? `\nA COMPUTER CHECK REJECTED THESE ANSWERS — re-solve those exercises carefully:\n- ${input.fixNotes.join('\n- ')}`
        : ''),
    messages: [
      {
        role: 'user',
        content: JSON.stringify({
          book: input.bookTitle,
          section: input.lessonTitle,
          pages: input.pages.slice(0, 24_000),
        }),
      },
    ],
    schema: bookProblemsSchema,
    schemaName: 'book_problems',
    maxTokens: 48000,
    mock,
  });
}

/* ---------------- deterministic demo (MOCK_AI) ---------------- */

const DEMO: Record<Locale, string> = {
  uz: "Demo rejim: AI kaliti ulanganda bu yerda masalaning to'liq yechimi yoziladi.",
  ru: 'Демо-режим: с ключом AI здесь будет полное решение задачи.',
  en: 'Demo mode: with an AI key the full solution is written here.',
};

/**
 * Finds numbered exercises ("12.", "3)", "№5") in page texts — used in demo mode and as a sanity count.
 * A page text is a block starting with a "[n]" marker.
 */
export function findNumberedExercises(
  pages: string,
): { label: string; page: number; text: string }[] {
  const out: { label: string; page: number; text: string }[] = [];
  let page = 0;
  for (const line of pages.split('\n')) {
    const marker = /^\[(\d+)\]\s*(.*)$/.exec(line);
    const body = marker ? marker[2]! : line;
    if (marker) page = Number(marker[1]);
    const m = /^\s*(№\s*)?(\d{1,3}(?:\.\d{1,3})?)([.)])\s+(.{6,})$/.exec(body);
    // "3." headings ("1. Vectors") are not exercises: those need "№", ")" or a sentence
    if (m && (m[1] || m[3] === ')' || /[.?!:]$/.test(m[4]!.trim())))
      out.push({ label: m[2]!, page, text: m[4]!.trim() });
  }
  return out;
}

export function mockBookProblems(input: SolveInput): BookProblems {
  return {
    problems: findNumberedExercises(input.pages)
      .slice(0, 40)
      .map((e) => ({
        label: e.label,
        page: e.page,
        statement: e.text,
        choices: [],
        steps: [DEMO[input.locale]],
        answer: '—',
        numeric: '',
        verify: '',
      })),
  };
}
