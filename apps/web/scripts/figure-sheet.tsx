/**
 * Contact sheet of question figures, to check them by eye (a wrong drawing cannot be caught by SymPy).
 *   pnpm --filter @mathuz/web exec tsx scripts/figure-sheet.tsx <id prefix> [out.html] [from] [count]
 * Open the HTML in a browser (or screenshot it with Playwright).
 */
import React from 'react';
import { writeFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { buildCurriculum } from '@mathuz/content';
import { Figure } from '../src/components/math/figure';
import { renderMathToHtml } from '../src/components/math/math-text';

const [prefix = '', out = 'figures.html', from = '0', count = '12'] = process.argv.slice(2);
const c = buildCurriculum();
const qs = [...c.questions, ...c.programContent.questions].filter(
  (q) => q.id.startsWith(prefix) && q.figure,
);
const page = qs.slice(Number(from), Number(from) + Number(count));
const body = page
  .map((q) => {
    const right = q.choices?.find((x) => x.id === q.answer)?.text ?? q.answer;
    const r = typeof right === 'string' ? right : right.uz;
    const fig = renderToStaticMarkup(<Figure figure={q.figure!} locale="uz" />);
    return `<div class="c"><b>${q.id}</b><p>${renderMathToHtml(q.stem.uz)}</p>${fig}<p>→ ${renderMathToHtml(r)}</p></div>`;
  })
  .join('');
writeFileSync(
  out,
  `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="node_modules/katex/dist/katex.min.css">
<style>body{font:13px sans-serif;color:#111;margin:8px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.c{border:1px solid #ccc;padding:6px}p{margin:4px 0}svg{max-width:100%}.katex-mathml{display:none}
.fill-primary\\/20{fill:#2563eb33}.fill-card{fill:#fff}</style>${body}`,
);
console.log(`${page.length} of ${qs.length} figures -> ${out}`);
void React;
