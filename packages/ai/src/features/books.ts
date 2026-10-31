import { z } from 'zod';
import type { AiProvider, AiResult } from '../types';

export const bookPlanSchema = z.object({
  hasPlan: z
    .boolean()
    .describe('true if the book itself contains a table of contents / lesson plan'),
  lessons: z
    .array(
      z.object({
        title: z.string(),
        objectives: z.array(z.string()).describe('2-4 learning objectives for this lesson'),
        pageFrom: z.number().int().min(1),
        pageTo: z.number().int().min(1),
      }),
    )
    .min(1),
});
export type BookPlan = z.infer<typeof bookPlanSchema>;

/**
 * Builds (or extracts) the lesson plan of a textbook. The model sees the TOC pages in full and the first lines of
 * every page (with PDF page numbers), plus a heuristic draft plan to correct.
 */
export function analyzeBookPlan(
  ai: AiProvider,
  input: {
    title: string;
    grade?: number | null;
    pageCount: number;
    tocText: string;
    pageHeads: string;
    draft: BookPlan;
  },
): Promise<AiResult<BookPlan>> {
  return ai.structured({
    feature: 'book.plan',
    tier: 'content',
    system: `You are a curriculum designer. Given a textbook's table of contents (if any) and the first lines of each PDF page, produce the sequence of lessons a teacher would teach from this book.
If the book has its own plan (table of contents, numbered paragraphs §1, §2 …), follow it exactly: one lesson per paragraph/topic, map printed page numbers to PDF page numbers using the page heads. If it has none, design a sensible plan of 45-minute lessons that covers the whole book in order.
Every page of the teaching content must belong to exactly one lesson; skip only covers, prefaces, answers and the index. Write titles and objectives in the language of the book.`,
    messages: [
      {
        role: 'user',
        content: JSON.stringify({
          title: input.title,
          grade: input.grade,
          pageCount: input.pageCount,
          tableOfContents: input.tocText.slice(0, 20_000),
          pageHeads: input.pageHeads.slice(0, 120_000),
          heuristicDraft: input.draft,
        }),
      },
    ],
    schema: bookPlanSchema,
    schemaName: 'book_plan',
    maxTokens: 16000,
    mock: () => input.draft,
  });
}

export const transcriptionSchema = z.object({
  pages: z.array(z.object({ pageNo: z.number().int(), text: z.string() })),
});

/** OCR for scanned PDFs: Claude reads a PDF slice and transcribes each page (math as LaTeX). */
export function transcribePdfPages(
  ai: AiProvider,
  input: { pdfBase64: string; firstPageNo: number; count: number },
) {
  return ai.structured({
    feature: 'book.ocr',
    tier: 'fast',
    system:
      'Transcribe every page of the attached PDF excerpt verbatim, keeping headings and line breaks. Write mathematical expressions in LaTeX between $...$. Return one entry per page.',
    messages: [
      {
        role: 'user',
        content: [
          { type: 'document', mediaType: 'application/pdf', dataBase64: input.pdfBase64 },
          {
            type: 'text',
            text: `These are pages ${input.firstPageNo}–${input.firstPageNo + input.count - 1} of the book. Number pages accordingly.`,
          },
        ],
      },
    ],
    schema: transcriptionSchema,
    schemaName: 'page_transcription',
    maxTokens: 16000,
    mock: () => ({ pages: [] }),
  });
}
