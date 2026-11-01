/**
 * Checks a written lesson segment before it is shown to students (SPEC-4 §21c, §26): every formula must compile,
 * check questions must be consistent, plotted expressions must parse and figures must fit the board box.
 * Pure (no DB, no network) — the problems found are sent back to the AI for one repair.
 */
import katex from 'katex';
import { compile } from 'mathjs';
import type { LessonSegment } from '@mathuz/ai';

function texOk(tex: string, display = false): string | null {
  try {
    katex.renderToString(tex, { throwOnError: true, displayMode: display, strict: 'ignore' });
    return null;
  } catch (e) {
    return e instanceof Error
      ? e.message.replace(/^KaTeX parse error: /, '').slice(0, 160)
      : 'parse error';
  }
}

/** Math fragments of a text with inline $…$ / \(…\) and display $$…$$ / \[…\] / align* / equation*. */
export function mathFragments(text: string): { tex: string; display: boolean }[] {
  const out: { tex: string; display: boolean }[] = [];
  const env = /\\begin\{(align\*?|equation\*?|gather\*?)\}([\s\S]*?)\\end\{\1\}/g;
  let rest = text.replace(env, (_, name: string, body: string) => {
    out.push({
      tex: name.startsWith('equation') ? body : `\\begin{aligned}${body}\\end{aligned}`,
      display: true,
    });
    return ' ';
  });
  rest = rest.replace(/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]/g, (_, a?: string, b?: string) => {
    out.push({ tex: (a ?? b ?? '').trim(), display: true });
    return ' ';
  });
  rest.replace(/\$([^$]+?)\$|\\\(([\s\S]+?)\\\)/g, (_, a?: string, b?: string) => {
    out.push({ tex: (a ?? b ?? '').trim(), display: false });
    return ' ';
  });
  return out;
}

function checkText(where: string, text: string, issues: string[]) {
  if ((text.replace(/\\\$/g, '').match(/\$/g) ?? []).length % 2 === 1)
    issues.push(`${where}: unbalanced $ signs`);
  for (const f of mathFragments(text)) {
    const err = texOk(f.tex, f.display);
    if (err) issues.push(`${where}: formula "${f.tex.slice(0, 60)}" does not compile (${err})`);
  }
}

const finite = (p: readonly number[]) =>
  p.length === 2 && p.every((n) => Number.isFinite(n) && Math.abs(n) <= 8.5);

export function checkSegment(seg: LessonSegment): string[] {
  const issues: string[] = [];
  checkText('material', seg.materialLatex, issues);
  if (/\\(usepackage|documentclass|begin\{document\}|includegraphics|tikz)/.test(seg.materialLatex))
    issues.push('material: preamble/figures are not allowed, write body text only');
  seg.steps.forEach((st, i) => {
    const w = `step ${i + 1}`;
    checkText(`${w} say`, st.say, issues);
    if (!st.say.trim()) issues.push(`${w}: empty "say"`);
    for (const a of st.board) {
      if (a.type === 'write') {
        checkText(`${w} board`, a.text, issues);
        if (a.text.replace(/\$[^$]*\$/g, 'x').length > 80)
          issues.push(`${w}: board line too long (keep ≤ 60 characters)`);
      }
      if (a.type === 'formula') {
        const err = texOk(a.latex, true);
        if (err)
          issues.push(`${w}: board formula "${a.latex.slice(0, 60)}" does not compile (${err})`);
      }
      if (a.type === 'plot') {
        try {
          const f = compile(a.expr.replace(/^\s*y\s*=\s*/i, '').replace(/\*\*/g, '^'));
          f.evaluate({ x: 0.5 });
        } catch {
          issues.push(`${w}: plot expression "${a.expr}" is not valid (use mathjs syntax in x)`);
        }
      }
      const pts =
        a.type === 'line'
          ? [a.from, a.to]
          : a.type === 'polygon'
            ? a.points
            : a.type === 'point'
              ? [a.at]
              : a.type === 'angle'
                ? [a.vertex, a.a, a.b]
                : a.type === 'circle'
                  ? [a.center]
                  : [];
      if (pts.some((p) => !finite(p)))
        issues.push(`${w}: figure points must be numbers within -8..8`);
      if (a.type === 'circle' && !(a.r > 0 && a.r <= 8))
        issues.push(`${w}: circle radius must be in (0, 8]`);
    }
    if (st.check) {
      const c = st.check;
      if (c.answerIndex < 0 || c.answerIndex >= c.choices.length)
        issues.push(
          `${w}: check answerIndex ${c.answerIndex} is outside the ${c.choices.length} choices`,
        );
      if (new Set(c.choices.map((x) => x.trim())).size !== c.choices.length)
        issues.push(`${w}: duplicate choices`);
      checkText(`${w} check`, [c.question, ...c.choices, c.explanation].join(' '), issues);
    }
  });
  return issues;
}

/** Problems in a whole lesson material (admin LaTeX editor, before saving). */
export function checkMaterial(latex: string): string[] {
  const issues: string[] = [];
  checkText('material', latex, issues);
  if (/\\(usepackage|documentclass|includegraphics|tikz)/.test(latex))
    issues.push('material: preamble/figures are not allowed, write body text only');
  const opens = (latex.match(/\\begin\{/g) ?? []).length;
  const closes = (latex.match(/\\end\{/g) ?? []).length;
  if (opens !== closes) issues.push(`material: ${opens} \\begin vs ${closes} \\end`);
  return issues;
}
