import { z } from 'zod';
import type { AiProvider, AiResult } from '../types';
import { generatedQuestionSchema } from './content';

const loc = z.object({ uz: z.string(), ru: z.string(), en: z.string() });
const locList = z.object({
  uz: z.array(z.string()),
  ru: z.array(z.string()),
  en: z.array(z.string()),
});

export const conceptContentSchema = z.object({
  theory: loc.describe(
    'Concise classical textbook theory: definitions, rules/theorems with short justification, LaTeX in $...$',
  ),
  examples: z
    .array(z.object({ problem: loc, steps: locList, answer: z.string() }))
    .describe('3 worked examples from easy to hard'),
  questions: z
    .array(generatedQuestionSchema)
    .describe('Practice questions at difficulties 2, 3 and 4'),
});
export type ConceptContent = z.infer<typeof conceptContentSchema>;

export interface ConceptContext {
  title: { uz: string; ru: string; en: string };
  area?: string | null;
  grade?: number | null;
  prerequisites: string[];
  /** e.g. "EGE profil", "Milliy sertifikat" — adds exam-style questions/strategies. */
  program?: string;
  /** Book pages the concept is taught on (keeps the content faithful to the book). */
  sourceText?: string;
  questionCount?: number;
}

const BASE_RULES = `You are writing the common knowledge base of OnlineMath, a math school for grades 1–11 and university entrance.
Write in the classical, rigorous style of good school textbooks (definitions → properties/theorems → method → examples), age-appropriate for the grade.
All text in three languages with identical math: Uzbek (Latin script), Russian, English. Use LaTeX between $...$ for all math.
Exercises must be ORIGINAL (never copy official exam or textbook problems). Each question needs a "verify" SymPy expression that recomputes its answer, and exactly three progressively more explicit hints.`;

export function generateConceptContent(
  ai: AiProvider,
  c: ConceptContext,
  mock: () => ConceptContent,
): Promise<AiResult<ConceptContent>> {
  return ai.structured({
    feature: 'kb.content',
    tier: 'content',
    system: BASE_RULES,
    messages: [
      {
        role: 'user',
        content: JSON.stringify({
          concept: c.title,
          area: c.area,
          grade: c.grade,
          prerequisites: c.prerequisites,
          program: c.program,
          sourceText: c.sourceText?.slice(0, 40_000),
          write: {
            theory: true,
            workedExamples: 3,
            questions: c.questionCount ?? 15,
            difficulties: [2, 3, 4],
          },
        }),
      },
    ],
    schema: conceptContentSchema,
    schemaName: 'concept_content',
    maxTokens: 32000,
    mock,
  });
}

export const proposalSchema = z.object({
  concepts: z.array(
    z.object({
      title: loc,
      area: z.string(),
      gradeFrom: z.number().int().min(1).max(12),
      gradeTo: z.number().int().min(1).max(12),
      kind: z.enum(['concept', 'skill', 'method', 'theorem', 'definition']),
      prerequisites: z
        .array(z.string())
        .describe('ids of existing concepts (from the provided list) that must be learned first'),
    }),
  ),
});
export type ConceptProposal = z.infer<typeof proposalSchema>['concepts'][number];

/**
 * Base expansion: given a program topic (or book pages) and the existing concepts, propose the MISSING concepts
 * needed to teach it completely. Existing concepts must not be re-proposed.
 */
export function proposeConcepts(
  ai: AiProvider,
  input: {
    context: string;
    program?: string;
    existing: { id: string; title: string }[];
    max?: number;
  },
  mock: () => z.infer<typeof proposalSchema>,
): Promise<AiResult<z.infer<typeof proposalSchema>>> {
  return ai.structured({
    feature: 'kb.propose',
    tier: 'content',
    system: `${BASE_RULES}
Your task now: list the concepts/skills that are NECESSARY for the given context but are MISSING from the existing knowledge base. Do not repeat existing concepts (even under another name). Give each its grade range and prerequisites (existing ids only). At most ${input.max ?? 8} concepts, ordered as they should be taught.`,
    messages: [
      {
        role: 'user',
        content: JSON.stringify({
          program: input.program,
          context: input.context.slice(0, 40_000),
          existingConcepts: input.existing.slice(0, 1500),
        }),
      },
    ],
    schema: proposalSchema,
    schemaName: 'concept_proposals',
    maxTokens: 24000,
    mock,
  });
}

export const methodNotesSchema = z.object({
  notes: z.array(
    z.object({
      conceptId: z.string().describe('id of one of the provided concepts'),
      introduction: z
        .string()
        .describe('How the textbook introduces the concept (motivating problem, first example)'),
      sequence: z.string().describe('Order of explanation: definition, properties, proof, method…'),
      examples: z.string().describe('Kinds of worked examples and exercises, from easy to hard'),
      pitfalls: z.string().describe('Warnings, typical mistakes or remarks the book stresses'),
    }),
  ),
});
export type MethodNotes = z.infer<typeof methodNotesSchema>;

/**
 * SPEC-4 §22: learn HOW a textbook teaches each concept (not its text) so generated lessons follow good classroom
 * methodology. Notes are internal guidance for the lesson writer, in English.
 */
export function extractMethodNotes(
  ai: AiProvider,
  input: {
    bookTitle: string;
    grade?: number | null;
    lessonTitle: string;
    pages: string;
    concepts: { id: string; title: string }[];
  },
  mock: () => MethodNotes,
): Promise<AiResult<MethodNotes>> {
  return ai.structured({
    feature: 'kb.method',
    tier: 'fast',
    system: `You are a mathematics methodologist analysing a school textbook. For each listed concept that the pages teach, describe HOW the book teaches it (not what it says): how it is introduced, the order of explanation, the kinds and progression of examples and exercises, and the pitfalls it stresses. Be concise (1–3 sentences per field), in English. Skip concepts the pages do not teach.`,
    messages: [
      {
        role: 'user',
        content: JSON.stringify({
          book: input.bookTitle,
          grade: input.grade,
          lesson: input.lessonTitle,
          concepts: input.concepts,
          pages: input.pages.slice(0, 30_000),
        }),
      },
    ],
    schema: methodNotesSchema,
    schemaName: 'method_notes',
    maxTokens: 4000,
    mock,
  });
}
