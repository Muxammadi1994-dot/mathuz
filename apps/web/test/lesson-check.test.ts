import { describe, expect, it } from 'vitest';
import { assembleLesson, mockLessonPlan, mockLessonSegment, type LessonSegment } from '@mathuz/ai';
import { checkSegment, mathFragments } from '@/lib/lesson/check';

const input = { locale: 'uz' as const, topic: 'Pifagor teoremasi', depth: 'full' as const };

describe('lesson checker', () => {
  it('finds math fragments of every kind', () => {
    const f = mathFragments('a $x^2$ b \\[ y \\] c \\begin{align*} a&=b\\\\ c&=d \\end{align*}');
    expect(f.map((x) => x.display)).toEqual([true, true, false]);
  });

  it('accepts a good segment', () => {
    const plan = mockLessonPlan(input);
    const seg = mockLessonSegment({ input, plan, segment: plan.segments[3]!, before: ['a'] });
    expect(checkSegment(seg)).toEqual([]);
  });

  it('the demo lesson built from real source text passes the checker', () => {
    const src =
      'Pythagorean theorem: $a^2+b^2=c^2$. '.repeat(20) + '$\\sin A = \\frac{a}{c}$ and more text';
    const inp = { ...input, sourceText: src };
    const plan = mockLessonPlan(inp);
    for (const [i, segment] of plan.segments.entries())
      expect(
        checkSegment(mockLessonSegment({ input: inp, plan, segment, before: i ? ['x'] : [] })),
      ).toEqual([]);
  });

  it('reports broken formulas, bad answers, plots and figures', () => {
    const bad: LessonSegment = {
      materialLatex: 'Formula $\\frac{1}{2$ and \\usepackage{x}',
      steps: [
        {
          say: 'odd $ sign',
          board: [
            { type: 'formula', latex: '\\sqrt{' },
            { type: 'plot', expr: 'x^^2' },
            { type: 'point', at: [20, 0], label: 'A' },
          ],
          check: { question: 'q', choices: ['1', '1'], answerIndex: 3, explanation: 'e' },
        },
      ],
    };
    const issues = checkSegment(bad).join('\n');
    for (const s of [
      'does not compile',
      'preamble',
      'unbalanced',
      'plot expression',
      'within -8..8',
      'answerIndex',
      'duplicate',
    ])
      expect(issues).toContain(s);
  });

  it('rejects plot expressions that reach mathjs internals', () => {
    const seg: LessonSegment = {
      materialLatex: '',
      steps: [{ say: 'a', board: [{ type: 'plot', expr: 'evaluate("x")' }] }],
    };
    expect(checkSegment(seg).join('\n')).toContain('plot expression');
  });

  it('assembles a lesson whose steps point to their material sections', () => {
    const plan = mockLessonPlan({ ...input, depth: 'deep' });
    const segs = plan.segments.map((segment, i) =>
      mockLessonSegment({
        input,
        plan,
        segment,
        before: plan.segments.slice(0, i).map((x) => x.title),
      }),
    );
    const l = assembleLesson(plan, segs, 'deep');
    expect(l.segments).toHaveLength(plan.segments.length);
    expect(l.segments[1]!.firstStep).toBeGreaterThan(0);
    expect(l.steps.every((s) => l.materialLatex.includes(`\\label{${s.materialRef}}`))).toBe(true);
  });
});

describe('material check (LaTeX editor)', () => {
  it('accepts good material and reports broken environments and formulas', async () => {
    const { checkMaterial } = await import('@/lib/lesson/check');
    expect(
      checkMaterial('\\section{A}\\label{sec:a}\n\\begin{definition}$x^2$\\end{definition}'),
    ).toEqual([]);
    const bad = checkMaterial('\\begin{theorem} $\\frac{1}{$ ').join('\n');
    expect(bad).toContain('does not compile');
    expect(bad).toContain('\\begin vs');
  });
});
