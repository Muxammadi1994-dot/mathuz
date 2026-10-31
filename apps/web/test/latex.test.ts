import { describe, expect, it } from 'vitest';
import { renderInline, renderLatexMaterial, toStandaloneTex } from '@/lib/latex/render';

describe('LaTeX-lite renderer', () => {
  it('renders sections with label anchors', () => {
    const html = renderLatexMaterial(
      '\\section{Kirish}\\label{sec:intro}\nMatn.\n\n\\section{Asosiy}\\label{sec:main}\nYana.',
      'uz',
    );
    expect(html).toContain('data-ref="sec:intro"');
    expect(html).toContain('<h2>Kirish</h2>');
    expect(html).toContain('data-ref="sec:main"');
    expect(html).toContain('<p>Matn.</p>');
  });
  it('renders inline and display math with KaTeX', () => {
    expect(renderInline('a $x^2$ b')).toContain('katex');
    const html = renderLatexMaterial(
      '\\[ a^2+b^2=c^2 \\]\n\\begin{align} x &= 1 \\\\ y &= 2 \\end{align}',
    );
    expect(html.match(/math-display/g)).toHaveLength(2);
  });
  it('numbers theorem-like environments in the right language', () => {
    const html = renderLatexMaterial(
      '\\begin{theorem}[Pifagor] A \\end{theorem}\\begin{theorem} B \\end{theorem}\\begin{proof} C \\end{proof}',
      'ru',
    );
    expect(html).toContain('Теорема 1 (Pifagor).');
    expect(html).toContain('Теорема 2.');
    expect(html).toContain('Доказательство.');
    expect(html).toContain('∎');
  });
  it('renders lists, styles and escapes HTML', () => {
    const html = renderLatexMaterial(
      '\\begin{enumerate}\\item \\textbf{bir} \\item <script>x</script>\\end{enumerate}',
    );
    expect(html).toContain('<ol><li><strong>bir</strong>');
    expect(html).toContain('&lt;script&gt;');
    expect(html).not.toContain('<script>');
  });
  it('handles special characters and comments', () => {
    expect(renderInline('50\\% \\& 3--4 % comment')).toBe('50% &amp; 3–4 ');
  });
  it('strips a full document preamble', () => {
    const html = renderLatexMaterial(
      '\\documentclass{article}\\begin{document}\\maketitle Salom\\end{document}',
    );
    expect(html).toContain('Salom');
    expect(html).not.toContain('documentclass');
  });
  it('produces a compilable standalone file', () => {
    const tex = toStandaloneTex('Foiz & ulush', '\\section{A}', 'uz');
    expect(tex).toContain('\\begin{document}');
    expect(tex).toContain('Foiz \\& ulush');
    expect(tex).toContain('\\newtheorem{definition}');
  });
});

import { lineToLatex } from '@/components/stage/line-latex';
describe('board line → LaTeX', () => {
  it('wraps prose in \\text and keeps math', () => {
    expect(lineToLatex('Agar $x^2 = 4$ bo‘lsa')).toBe('\\text{Agar }x^2 = 4\\text{ bo‘lsa}');
    expect(lineToLatex('50% & #1')).toBe('\\text{50\\% \\& \\#1}');
  });
});
