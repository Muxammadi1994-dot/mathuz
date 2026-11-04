/**
 * The golden reserve: hand-written, teacher-grade lessons in the exact format the lesson engine produces
 * (plan + segments). They are
 *  1. seeded as ready lessons (served from cache to every student, no AI cost);
 *  2. given to the AI as a style exemplar when it writes a lesson for a topic that has no golden lesson yet;
 *  3. the quality bar the admin compares AI lessons with.
 * One file per lesson in ./lessons (`<topicId>.<locale>.ts`), registered below.
 */
import type { Locale } from '../types';
import {
  assembleLesson,
  lessonPlanSchema,
  lessonSegmentSchema,
  type LessonPlan,
  type LessonSegment,
} from '../features/lesson-engine';
import { GOLDEN_REGISTRY } from './registry';

export interface GoldenLesson {
  topicId: string;
  /** set for a lesson on ONE concept of the chapter (served at /stage/concept/<id>); unset = the chapter lesson */
  conceptId?: string;
  locale: Locale;
  /** school grade, or null for exam preparation */
  grade: number | null;
  plan: LessonPlan;
  segments: LessonSegment[];
}

export const GOLDEN_LESSONS: GoldenLesson[] = GOLDEN_REGISTRY;

export function goldenLesson(topicId: string, locale: Locale): GoldenLesson | undefined {
  return GOLDEN_LESSONS.find((g) => !g.conceptId && g.topicId === topicId && g.locale === locale);
}

/** The stored (board player) form of a golden lesson. */
export function assembleGolden(g: GoldenLesson) {
  return { ...assembleLesson(g.plan, g.segments, 'full'), golden: true as const };
}

/** Structural problems of a golden lesson (schema, plan ↔ segments). KaTeX/board checks run in the web app. */
export function goldenIssues(g: GoldenLesson): string[] {
  const out: string[] = [];
  const p = lessonPlanSchema.safeParse(g.plan);
  if (!p.success) out.push(`plan: ${p.error.message.slice(0, 300)}`);
  if (g.segments.length !== g.plan.segments.length)
    out.push(`segments: ${g.segments.length} written for ${g.plan.segments.length} planned`);
  g.segments.forEach((s, i) => {
    const r = lessonSegmentSchema.safeParse(s);
    if (!r.success) out.push(`segment ${i + 1}: ${r.error.message.slice(0, 300)}`);
  });
  if (new Set(g.plan.segments.map((s) => s.id)).size !== g.plan.segments.length)
    out.push('plan: segment ids must be unique');
  // '\\frac' in a plain string becomes a form feed + "rac", '\\theta' a tab + "heta"… (use String.raw)
  const texts: string[] = [];
  const lines: string[] = [];
  const walk = (v: unknown, key = ''): void => {
    if (typeof v === 'string') {
      texts.push(v);
      if (key !== 'materialLatex') lines.push(v);
    } else if (v && typeof v === 'object')
      Object.entries(v).forEach(([k, x]) => walk(x, Array.isArray(v) ? key : k));
  };
  walk(g);
  // a plain-quoted '\\ne' / '\\neq' becomes a newline: only the textbook material may contain line breaks
  const nl = lines.find((t) => t.includes('\n'));
  if (nl) out.push(`line break in ${JSON.stringify(nl.slice(0, 60))}: use String.raw for LaTeX`);
  // eslint-disable-next-line no-control-regex -- detecting control characters is the point
  const bad = texts.filter((t) => /[\u0000-\u0009\u000b-\u001f]/.test(t));
  if (bad.length)
    out.push(
      `control characters in ${bad.length} text(s), e.g. ${JSON.stringify(bad[0]!.slice(0, 60))}: use String.raw for LaTeX`,
    );
  // '\\circ' in a plain string silently becomes "circ": LaTeX command names without a backslash in math
  const cmd =
    /(?<![\\a-zA-Z])(frac|sqrt|cdot|circ|angle|triangle|times|Rightarrow|approx|infty|alpha|beta|pi)(?![a-zA-Z])/;
  const lost = texts
    .flatMap((t) => [...t.matchAll(/\$([^$]+)\$/g)].map((m) => m[1]!))
    .concat(
      g.segments.flatMap((sg) =>
        sg.steps.flatMap((st) => st.board.flatMap((a) => (a.type === 'formula' ? [a.latex] : []))),
      ),
    )
    .filter((m) => cmd.test(m));
  if (lost.length) out.push(`LaTeX command without backslash in math: ${JSON.stringify(lost[0])}`);
  return out;
}

export interface Exemplar {
  /** title of the exemplar's topic (so the model knows it is a different topic) */
  topic: string;
  plan: LessonPlan;
  /** the first written segment of each kind */
  segments: Partial<Record<string, LessonSegment>>;
}

/**
 * A style exemplar for the AI: the golden lesson closest in grade (same language if possible, never the same
 * topic). The planner sees its plan, the segment writer one written segment of the same kind.
 */
export function exemplarFor(opts: {
  locale: Locale;
  grade?: number | null;
  topicId?: string;
}): Exemplar | undefined {
  const pool = GOLDEN_LESSONS.filter((g) => g.topicId !== opts.topicId);
  if (!pool.length) return undefined;
  const dist = (g: GoldenLesson) =>
    (g.locale === opts.locale ? 0 : 100) + Math.abs((g.grade ?? 12) - (opts.grade ?? 12));
  const best = [...pool].sort((a, b) => dist(a) - dist(b))[0]!;
  const segments: Exemplar['segments'] = {};
  best.plan.segments.forEach((ps, i) => {
    if (!segments[ps.kind] && best.segments[i]) segments[ps.kind] = best.segments[i];
  });
  return { topic: best.plan.title, plan: best.plan, segments };
}
