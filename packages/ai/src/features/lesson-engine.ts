/**
 * Teacher-grade lessons (SPEC-4 §21): a lesson is PLANNED first (methodology: simple → complex), then every segment
 * is WRITTEN separately (textbook material + what the teacher says, writes and draws), then the app CHECKS it
 * (LaTeX, answers, board) and asks for a repair when needed. Small calls instead of one huge one: better quality,
 * no truncated JSON, and a failed segment does not lose the whole lesson.
 */
import { z } from 'zod';
import type { AiProvider, AiResult, Locale } from '../types';
import { stageStepSchema, type StageLesson, type StageStep } from './stage';

export type LessonDepth = 'full' | 'deep';

export const SEGMENT_KINDS = [
  'connect',
  'motivate',
  'discover',
  'define',
  'theorem',
  'method',
  'example',
  'mistakes',
  'practice',
  'summary',
] as const;
export type SegmentKind = (typeof SEGMENT_KINDS)[number];

export const lessonPlanSchema = z.object({
  title: z.string(),
  objectives: z.array(z.string()).describe('What the student can do after the lesson (3–5 items)'),
  prerequisites: z.array(z.string()).describe('Earlier knowledge the lesson relies on'),
  durationMin: z.number().int(),
  segments: z
    .array(
      z.object({
        id: z.string().describe('short latin slug, unique in the lesson, e.g. "motivation"'),
        kind: z.enum(SEGMENT_KINDS),
        title: z.string(),
        goal: z.string().describe('What this segment achieves, one sentence'),
        keyPoints: z
          .array(z.string())
          .describe('Content the segment must cover, in teaching order'),
        exampleIdeas: z
          .array(z.string())
          .describe('Concrete problems/numbers to use (for example segments: from easy to hard)'),
      }),
    )
    .min(4),
});
export type LessonPlan = z.infer<typeof lessonPlanSchema>;
export type PlanSegment = LessonPlan['segments'][number];

export const lessonSegmentSchema = z.object({
  materialLatex: z
    .string()
    .describe(
      'Textbook material for this segment in LaTeX (body only, no \\section — it is added for you)',
    ),
  steps: z.array(stageStepSchema).min(1),
  facts: z
    .array(
      z.object({
        what: z
          .string()
          .describe('which result, e.g. "Example 2 answer", "check question of step 3"'),
        value: z
          .string()
          .describe('the number exactly as the lesson states it, plain: "12", "-2.5", "3/4"'),
        verify: z
          .string()
          .describe(
            'one SymPy expression that independently computes it from the problem data (x, y, Rational, sqrt, pi, log, sin, solve…)',
          ),
      }),
    )
    .optional()
    .describe(
      'Every numeric result this segment states (worked-example answers, the right answers of check questions): ' +
        'the app re-computes each with SymPy before the lesson is shown. Empty for segments without numbers.',
    ),
});
export type LessonSegment = z.infer<typeof lessonSegmentSchema>;

export interface EngineInput {
  locale: Locale;
  topic: string;
  depth: LessonDepth;
  /** school grade (1–11) or null for exam preparation */
  grade?: number | null;
  program?: string;
  objectives?: string[];
  /** concept theory/examples from the knowledge base, or textbook pages for a book course */
  sourceText?: string;
  /** "the book does it this way" notes and the prerequisites' titles */
  methodNotes?: string;
  prerequisites?: string[];
  /** a golden lesson on another topic: the quality and style to match (not content to copy) */
  exemplar?: {
    topic: string;
    plan: LessonPlan;
    segments: Partial<Record<string, LessonSegment>>;
  };
}

const EXEMPLAR_NOTE =
  'The "exemplar" is a lesson written by an expert teacher on ANOTHER topic. Match its quality, depth, tone, ' +
  'pacing and board style (line-by-line derivations, colours, questions to the student); never copy its content.';

const LANG: Record<Locale, string> = { uz: 'Uzbek (Latin script)', ru: 'Russian', en: 'English' };

/** Pedagogy distilled from classical textbooks and methodology guides (Kolmogorov, Pogorelov, Alimov, Mordkovich…). */
export const TEACHING_METHOD = `You are a master mathematics teacher with decades of classroom experience, known for lessons that make students say "now I finally get it". You teach the way the best classical textbooks do:
1. CONNECT — briefly recall the earlier knowledge this topic needs (ask the student, then confirm).
2. MOTIVATE — a real problem (everyday or mathematical) that the old knowledge cannot solve yet: why do we need this?
3. DISCOVER — work through 2–3 concrete numeric cases together and let the pattern appear before naming it.
4. DEFINE / STATE — the precise definition, notation, rule or theorem; explain every word; give a proof or a convincing justification when it is within reach.
5. METHOD — the algorithm/steps to apply it, written as a short numbered procedure.
6. WORKED EXAMPLES — a ladder from easy to hard: basic → standard → harder → exam-style; every step on the board with the reason for it.
7. TYPICAL MISTAKES — what students usually get wrong and why it is wrong (show the wrong work, then fix it).
8. PRACTICE — quick questions to the student (with feedback) of rising difficulty.
9. SUMMARY — the main ideas in 3–5 lines and how the topic connects to the next ones.
Never skip a logical step. Prefer one idea per step. Use precise mathematical language, but explain it in simple words first.`;

function gradeStyle(grade?: number | null): string {
  if (!grade)
    return 'Audience: exam preparation (high school graduates): rigorous, exam strategies, time-saving techniques, typical exam traps.';
  if (grade <= 6)
    return `Audience: grade ${grade} (age ${grade + 6}). Very concrete: everyday objects, pictures, small numbers, short sentences, warm and encouraging tone, no formal proofs.`;
  if (grade <= 9)
    return `Audience: grade ${grade}. Move from concrete to abstract; introduce notation carefully; simple justifications and proofs; geometric pictures.`;
  return `Audience: grade ${grade}. Rigorous definitions and proofs, generalisations, connections between topics, exam-level problems.`;
}

function depthStyle(depth: LessonDepth): string {
  return depth === 'deep'
    ? 'Depth: DEEP (premium). 8–11 segments, about 35–45 minutes. Include a proof or derivation, at least 5 worked examples up to olympiad/exam level, a "typical mistakes" segment and a "beyond the textbook" remark.'
    : 'Depth: FULL. 6–8 segments, about 20–30 minutes. At least 3–4 worked examples from easy to exam level and a "typical mistakes" segment.';
}

export const BOARD_RULES = `THE BOARD (right side of the screen) is written like a real teacher writes with a pen:
- Every step: "say" is what the teacher says aloud (2–4 natural spoken sentences, refer to the board: "look here…", ask the student questions), and "board" is what the teacher writes/draws WHILE saying it.
- Write line by line: one "write" = one short board line (≤ 60 characters; inline math in $...$). Display formulas with "formula" (LaTeX without $). Derivations go one transformation per line, exactly as on a blackboard.
- Use color to emphasise: "#e03131" (red) for the key result or a mistake, "#1971c2" (blue) for given data, "#2f9e44" (green) for the answer.
- Like a real teacher: "underline" the important line just written, "box" the final rule/formula of a segment.
- Geometry and functions are DRAWN: polygon/line/circle/point/angle in a 16×16 grid box (origin at its centre, y up), axes + plot for graphs.
- Use "newPage" at the start of a segment when the board is full (about every 2–3 steps).
- A step may end with "check": a quick question to the student (2–4 choices, answerIndex, a short explanation of the right answer).`;

export const LATEX_RULES = `MATERIAL (left side) is a textbook page in LaTeX, body only:
- allowed: \\subsection, \\textbf, \\emph, itemize/enumerate, environments definition, theorem, property, rule, proof, example, solution, remark, exercise; inline $...$ and display \\[ ... \\]; align* for multi-line derivations.
- every formula must compile with KaTeX: use \\frac, \\sqrt, \\cdot, \\le, \\ge, \\ne, \\pi, \\angle, ^{...}, _{...}; balanced braces; no custom macros, no \\usepackage, no figures/tikz, no tables wider than 3 columns.
- write it like a good textbook: complete sentences, numbered examples with full solutions.`;

function system(input: EngineInput, task: string): string {
  return `${TEACHING_METHOD}
Write everything for the student in ${LANG[input.locale]}; mathematical notation in LaTeX.
${gradeStyle(input.grade)}
${depthStyle(input.depth)}
${task}`;
}

export function planLesson(
  ai: AiProvider,
  input: EngineInput,
  mock: () => LessonPlan,
): Promise<AiResult<LessonPlan>> {
  return ai.structured({
    feature: 'stage.plan',
    tier: 'content',
    effort: 'high',
    system: system(
      input,
      `${input.exemplar ? EXEMPLAR_NOTE + '\n' : ''}TASK: design the lesson PLAN only (no full texts yet). Choose the segments from the method above in a logical order, adapted to this topic. ${input.sourceText ? 'Follow the provided source (knowledge base or textbook): its definitions, notation and order; you may add better examples and explanations.' : ''}`,
    ),
    messages: [
      {
        role: 'user',
        content: JSON.stringify({
          topic: input.topic,
          program: input.program,
          objectives: input.objectives,
          prerequisites: input.prerequisites,
          methodNotes: input.methodNotes,
          source: input.sourceText?.slice(0, 40_000),
          ...(input.exemplar
            ? { exemplar: { topic: input.exemplar.topic, plan: input.exemplar.plan } }
            : {}),
        }),
      },
    ],
    schema: lessonPlanSchema,
    schemaName: 'lesson_plan',
    // high effort: the model's thinking counts towards this limit (only used tokens are billed)
    maxTokens: 32000,
    mock,
  });
}

export interface SegmentInput {
  input: EngineInput;
  plan: LessonPlan;
  segment: PlanSegment;
  /** titles of the segments already taught (continuity) */
  before: string[];
  /** problems found by the checker in a previous attempt */
  fixNotes?: string[];
}

function exemplarSegment(s: SegmentInput): LessonSegment | undefined {
  const ex = s.input.exemplar?.segments;
  return ex?.[s.segment.kind] ?? ex?.example;
}

export function writeSegment(
  ai: AiProvider,
  s: SegmentInput,
  mock: () => LessonSegment,
): Promise<AiResult<LessonSegment>> {
  return ai.structured({
    feature: 'stage.segment',
    tier: 'tutor',
    effort: 'medium',
    system: system(
      s.input,
      `${s.input.exemplar ? EXEMPLAR_NOTE + '\n' : ''}TASK: write ONE segment of the lesson in full: its textbook material and its board script (3–7 steps).
${BOARD_RULES}
${LATEX_RULES}
Stay consistent with the plan and with what was already taught; do not repeat earlier segments.
CORRECTNESS: compute every number twice; list every numeric result you state in "facts" with an independent SymPy expression — a computer re-checks them and a wrong one sends the segment back.${
        s.fixNotes?.length
          ? `\nYOUR PREVIOUS VERSION HAD THESE PROBLEMS — fix them:\n- ${s.fixNotes.join('\n- ')}`
          : ''
      }`,
    ),
    messages: [
      {
        role: 'user',
        content: JSON.stringify({
          lesson: { title: s.plan.title, objectives: s.plan.objectives },
          segmentsBefore: s.before,
          segment: s.segment,
          source: s.input.sourceText?.slice(0, 30_000),
          methodNotes: s.input.methodNotes,
          ...(exemplarSegment(s)
            ? {
                exemplar: {
                  topic: s.input.exemplar!.topic,
                  segmentKind: s.segment.kind,
                  segment: exemplarSegment(s),
                },
              }
            : {}),
        }),
      },
    ],
    schema: lessonSegmentSchema,
    schemaName: 'lesson_segment',
    maxTokens: 32000,
    mock,
  });
}

export interface EngineSegmentMeta {
  id: string;
  kind: SegmentKind;
  title: string;
  /** index of the segment's first step in `steps` */
  firstStep: number;
}

/** Joins the plan and the written segments into the lesson the board player shows. */
export function assembleLesson(
  plan: LessonPlan,
  segments: LessonSegment[],
  depth: LessonDepth,
): StageLesson & { segments: EngineSegmentMeta[]; depth: LessonDepth; objectives: string[] } {
  const steps: StageStep[] = [];
  const meta: EngineSegmentMeta[] = [];
  const material: string[] = [];
  plan.segments.forEach((ps, i) => {
    const seg = segments[i];
    if (!seg) return;
    const label = `sec:${ps.id}`;
    material.push(`\\section{${ps.title}}\\label{${label}}\n${seg.materialLatex.trim()}`);
    meta.push({ id: ps.id, kind: ps.kind, title: ps.title, firstStep: steps.length });
    seg.steps.forEach((st) => steps.push({ ...st, materialRef: label }));
  });
  const summary = plan.segments.find((s) => s.kind === 'summary');
  return {
    title: plan.title,
    materialLatex: material.join('\n\n'),
    steps,
    summary: summary ? summary.keyPoints.join(' ') : plan.objectives.join(' '),
    segments: meta,
    depth,
    objectives: plan.objectives,
  };
}

/* ---------------- deterministic demo (MOCK_AI) ---------------- */

const MW = {
  uz: {
    connect: 'Eslaymiz',
    motivate: 'Nega kerak?',
    discover: 'Qonuniyatni topamiz',
    define: 'Ta’rif',
    example: 'Misollar',
    mistakes: 'Tipik xatolar',
    summary: 'Xulosa',
    say: 'Keling, doskada birga ko‘rib chiqamiz.',
    q: 'To‘g‘ri javobni tanlang',
  },
  ru: {
    connect: 'Вспомним',
    motivate: 'Зачем это нужно?',
    discover: 'Находим закономерность',
    define: 'Определение',
    example: 'Примеры',
    mistakes: 'Типичные ошибки',
    summary: 'Итог',
    say: 'Давайте разберём это на доске.',
    q: 'Выберите правильный ответ',
  },
  en: {
    connect: 'Let’s recall',
    motivate: 'Why do we need it?',
    discover: 'Finding the pattern',
    define: 'Definition',
    example: 'Worked examples',
    mistakes: 'Typical mistakes',
    summary: 'Summary',
    say: 'Let’s work through it on the board.',
    q: 'Choose the right answer',
  },
} as const;

export function mockLessonPlan(input: EngineInput): LessonPlan {
  const w = MW[input.locale];
  const kinds: SegmentKind[] =
    input.depth === 'deep'
      ? ['connect', 'motivate', 'discover', 'define', 'example', 'example', 'mistakes', 'summary']
      : ['connect', 'motivate', 'define', 'example', 'mistakes', 'summary'];
  return {
    title: input.topic,
    objectives: [input.topic],
    prerequisites: input.prerequisites ?? [],
    durationMin: input.depth === 'deep' ? 40 : 25,
    segments: kinds.map((k, i) => ({
      id: `${k}-${i + 1}`,
      kind: k,
      title: (w as Record<string, string>)[k] ?? k,
      goal: input.topic,
      keyPoints: [input.topic],
      exampleIdeas: ['3^2 + 4^2 = 5^2'],
    })),
  };
}

export function mockLessonSegment(s: SegmentInput): LessonSegment {
  const w = MW[s.input.locale];
  const src = (s.input.sourceText ?? '').replace(/#+ /g, '').replace(/\s+/g, ' ').trim();
  // cut without breaking a formula in half
  const cut = (t: string, n: number) => {
    let x = t.slice(0, n);
    if ((x.match(/\$/g) ?? []).length % 2 === 1) x = x.slice(0, x.lastIndexOf('$'));
    return x;
  };
  const k = s.segment.kind;
  const steps: StageStep[] = [
    {
      say: `${s.segment.title}. ${w.say} ${src ? cut(src, 140) : s.input.topic}`,
      board: [
        ...(s.before.length ? [{ type: 'newPage' as const }] : []),
        { type: 'write', text: s.segment.title.slice(0, 40), color: '#1971c2' },
      ],
    },
  ];
  if (k === 'define' || k === 'discover')
    steps.push({
      say: `${s.input.topic}: $a^2 + b^2 = c^2$.`,
      board: [
        { type: 'formula', latex: 'a^2 + b^2 = c^2' },
        { type: 'box', color: '#e03131' },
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
    });
  if (k === 'example')
    steps.push(
      {
        say: '$3^2 + 4^2 = 9 + 16 = 25$.',
        board: [
          { type: 'write', text: '$3^2 + 4^2 = 9 + 16$' },
          { type: 'write', text: '$= 25 = 5^2$', color: '#2f9e44' },
          { type: 'underline', color: '#2f9e44' },
        ],
        check: {
          question: '$5^2 = ?$',
          choices: ['10', '25', '52'],
          answerIndex: 1,
          explanation: '$5 \\cdot 5 = 25$',
        },
      },
      {
        say: '$y = x^2 - 2$.',
        board: [
          { type: 'axes' },
          { type: 'plot', expr: 'x^2 - 2' },
          { type: 'point', at: [0, -2], label: 'P' },
        ],
      },
    );
  if (k === 'mistakes')
    steps.push({
      say: '$(a+b)^2 \\ne a^2 + b^2$.',
      board: [{ type: 'write', text: '$(a+b)^2 \\ne a^2+b^2$', color: '#e03131' }],
      check: {
        question: w.q,
        choices: ['$a^2+b^2$', '$a^2+2ab+b^2$'],
        answerIndex: 1,
        explanation: '$(a+b)^2 = a^2+2ab+b^2$',
      },
    });
  return {
    materialLatex: `${cut(src, 600) || s.input.topic}\n\\begin{example}\n$3^2 + 4^2 = 9 + 16 = 25 = 5^2$\n\\end{example}`,
    steps,
  };
}
