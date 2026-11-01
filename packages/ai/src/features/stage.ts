import { z } from 'zod';
import type { AiProvider, AiResult, Locale } from '../types';
import { tutorSystemPrompt } from './tutor';

/** Coordinates for figures are in grid units inside the step's figure box: origin at its center, y up. */
const pt = z.tuple([z.number(), z.number()]).describe('A point [x, y]: exactly two numbers');

export const boardActionSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('write'),
    text: z.string().describe('Short line of text; inline math as $...$ is allowed'),
    color: z.string().optional(),
  }),
  z.object({
    type: z.literal('formula'),
    latex: z.string().describe('Display math, LaTeX without $'),
  }),
  z.object({ type: z.literal('line'), from: pt, to: pt, color: z.string().optional() }),
  z.object({ type: z.literal('circle'), center: pt, r: z.number() }),
  z.object({
    type: z.literal('polygon'),
    points: z.array(pt),
    labels: z.array(z.string()).optional(),
  }),
  z.object({ type: z.literal('point'), at: pt, label: z.string() }),
  z.object({ type: z.literal('angle'), vertex: pt, a: pt, b: pt }),
  z.object({ type: z.literal('axes') }),
  z.object({
    type: z.literal('plot'),
    expr: z.string().describe('mathjs expression in x, e.g. "x^2 - 2*x"'),
    color: z.string().optional(),
  }),
  z.object({ type: z.literal('newPage') }),
  z
    .object({ type: z.literal('underline'), color: z.string().optional() })
    .describe('Underline the last written line (emphasis, like a teacher with chalk)'),
  z
    .object({ type: z.literal('box'), color: z.string().optional() })
    .describe('Draw a frame around the last written line (the key result / rule)'),
]);
export type BoardAction = z.infer<typeof boardActionSchema>;

export const stageStepSchema = z.object({
  say: z
    .string()
    .describe('What the teacher says aloud in this step (natural speech, inline $math$ allowed)'),
  materialRef: z.string().optional().describe('\\label of the material section this step explains'),
  board: z
    .array(boardActionSchema)
    .describe('What the teacher writes/draws on the board while speaking'),
  check: z
    .object({
      question: z.string(),
      choices: z.array(z.string()).min(2),
      answerIndex: z.number().int().min(0),
      explanation: z.string(),
    })
    .optional()
    .describe('Optional quick question to the student at the end of the step'),
});
export type StageStep = z.infer<typeof stageStepSchema>;

export const stageLessonSchema = z.object({
  title: z.string(),
  materialLatex: z
    .string()
    .describe(
      'The textbook-style material for this lesson in LaTeX (body only): \\section, \\subsection, definition/theorem/example/exercise environments, \\label{...} for each section, itemize/enumerate, $...$ and \\[...\\] math',
    ),
  steps: z.array(stageStepSchema).min(1),
  summary: z.string(),
});
export type StageLesson = z.infer<typeof stageLessonSchema>;

export interface StageInput {
  locale: Locale;
  topic: string;
  courseTitle?: string;
  objectives?: string[];
  /** Source text (e.g. textbook pages) the lesson must be based on. */
  sourceText?: string;
  /** Short summary of previous lessons for continuity. */
  previous?: string;
  level?: string;
}

const LANG_HINT = `Board coordinates: each step has a figure box 16×16 grid units, origin (0,0) at its center, y axis up.
Keep board text short (board-style notes, max ~40 characters per "write"). Use "newPage" when the board would get crowded (every 3–4 steps).
Make 5–9 steps: introduction → explanation → worked examples on the board → a quick check → summary. Every material section must have a \\label{sec:...} and steps refer to it in materialRef.`;

export function generateStageLesson(
  ai: AiProvider,
  input: StageInput,
  mock: () => StageLesson,
): Promise<AiResult<StageLesson>> {
  return ai.structured({
    feature: 'stage.generate',
    tier: 'tutor',
    system: tutorSystemPrompt(
      input.locale,
      `You are preparing a live board lesson like a real teacher in a classroom: you write the lesson material (LaTeX, shown on the left of the screen) and a step-by-step script for teaching it at the board (shown on the right): what you SAY, what you WRITE/DRAW, and when to ask a quick question.
${input.sourceText ? 'Base the lesson strictly on the provided source text (textbook). Do not add topics that are not in it; you may add clearer explanations and examples.' : 'Write original, accurate material appropriate for the level.'}
${LANG_HINT}`,
    ),
    messages: [
      {
        role: 'user',
        content: JSON.stringify({
          course: input.courseTitle,
          topic: input.topic,
          objectives: input.objectives,
          level: input.level ?? 'standard',
          previousLessons: input.previous,
          sourceText: input.sourceText?.slice(0, 60_000),
        }),
      },
    ],
    schema: stageLessonSchema,
    schemaName: 'stage_lesson',
    maxTokens: 16000,
    mock,
  });
}

const W = {
  uz: {
    intro: 'Kirish',
    main: 'Asosiy tushuncha',
    ex: 'Misol',
    sum: 'Xulosa',
    today: 'Bugun',
    look: "Keling, doskada ko'rib chiqamiz.",
    check: "Tushundingizmi? Tekshirib ko'raylik.",
    note: "(demo rejim: AI kalit ulanganda dars shu mavzu bo'yicha to'liq yoziladi)",
  },
  ru: {
    intro: 'Введение',
    main: 'Основное понятие',
    ex: 'Пример',
    sum: 'Итог',
    today: 'Сегодня',
    look: 'Давайте разберём на доске.',
    check: 'Понятно? Давайте проверим.',
    note: '(демо-режим: с ключом AI урок будет полностью написан по этой теме)',
  },
  en: {
    intro: 'Introduction',
    main: 'Key idea',
    ex: 'Example',
    sum: 'Summary',
    today: 'Today',
    look: "Let's look at it on the board.",
    check: "Got it? Let's check.",
    note: '(demo mode: with an AI key the lesson is fully written for this topic)',
  },
} as const;

/** Deterministic demo lesson (MOCK_AI) that still exercises every board action type. */
export function mockStageLesson(input: StageInput): StageLesson {
  const w = W[input.locale];
  const src = (input.sourceText ?? '').replace(/\s+/g, ' ').trim();
  let excerpt = src ? src.slice(0, 600) : `${input.topic}. ${w.note}`;
  // never cut a formula in half
  if ((excerpt.match(/\$/g) ?? []).length % 2 === 1)
    excerpt = excerpt.slice(0, excerpt.lastIndexOf('$'));
  const esc = (s: string) => s.replace(/[&%#_{}]/g, (c) => `\\${c}`);
  return {
    title: input.topic,
    materialLatex: `\\section{${esc(w.intro)}}\\label{sec:intro}
${esc(excerpt)}

\\section{${esc(w.main)}}\\label{sec:main}
\\begin{definition}
${esc(input.topic)}: $f(x) = x^2$, $a^2 + b^2 = c^2$.
\\end{definition}
\\begin{itemize}
\\item ${esc(w.look)}
\\item $\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{ac}{bd}$
\\end{itemize}

\\section{${esc(w.ex)}}\\label{sec:example}
\\begin{example}
$3^2 + 4^2 = 9 + 16 = 25 = 5^2$
\\end{example}
\\[ y = x^2 - 2 \\]

\\section{${esc(w.sum)}}\\label{sec:summary}
${esc(input.topic)} — ${esc(w.sum.toLowerCase())}.`,
    steps: [
      {
        say: `${w.today}: ${input.topic}. ${src ? src.slice(0, 160) : w.note}`,
        materialRef: 'sec:intro',
        board: [{ type: 'write', text: input.topic.slice(0, 40) }],
      },
      {
        say: `${w.main}. ${w.look}`,
        materialRef: 'sec:main',
        board: [
          { type: 'formula', latex: 'a^2 + b^2 = c^2' },
          {
            type: 'polygon',
            points: [
              [-4, -3],
              [4, -3],
              [-4, 3],
            ],
            labels: ['A', 'B', 'C'],
          },
          { type: 'angle', vertex: [-4, -3], a: [4, -3], b: [-4, 3] },
        ],
      },
      {
        say: `${w.ex}: $3^2 + 4^2 = 5^2$.`,
        materialRef: 'sec:example',
        board: [
          { type: 'write', text: '$3^2 + 4^2 = 9 + 16 = 25$' },
          { type: 'write', text: '$c = 5$', color: '#1971c2' },
        ],
        check: {
          question: '$5^2 = ?$',
          choices: ['10', '25', '52'],
          answerIndex: 1,
          explanation: '$5 \\cdot 5 = 25$',
        },
      },
      {
        say: `${w.look} $y = x^2 - 2$.`,
        materialRef: 'sec:example',
        board: [
          { type: 'newPage' },
          { type: 'axes' },
          { type: 'plot', expr: 'x^2 - 2' },
          { type: 'point', at: [0, -2], label: 'P' },
          { type: 'circle', center: [0, 0], r: 3 },
        ],
      },
      {
        say: `${w.sum}. ${w.check}`,
        materialRef: 'sec:summary',
        board: [{ type: 'write', text: `${w.sum} ✓` }],
      },
    ],
    summary: `${w.sum}: ${input.topic}.`,
  };
}
