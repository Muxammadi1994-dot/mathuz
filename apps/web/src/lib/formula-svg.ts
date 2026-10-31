import 'server-only';
import { mathjax } from 'mathjax-full/js/mathjax.js';
import { TeX } from 'mathjax-full/js/input/tex.js';
import { SVG } from 'mathjax-full/js/output/svg.js';
import { liteAdaptor } from 'mathjax-full/js/adaptors/liteAdaptor.js';
import { RegisterHTMLHandler } from 'mathjax-full/js/handlers/html.js';
import { AllPackages } from 'mathjax-full/js/input/tex/AllPackages.js';

const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);
const doc = mathjax.document('', {
  InputJax: new TeX({ packages: AllPackages }),
  OutputJax: new SVG({ fontCache: 'none' }),
});

/** Renders LaTeX to a self-contained SVG string (paths only, so it works inside <img>/canvas). */
export function texToSvg(tex: string, color = '#1e1e1e'): string {
  const node = doc.convert(tex, { display: true });
  let svg = adaptor.innerHTML(node);
  if (/data-mjx-error|merror/.test(svg)) throw new Error('tex error');
  // Standalone image: explicit px size (ex is font-relative), fixed colour, no inline style.
  svg = svg
    .replace(/\sstyle="[^"]*"/, '')
    .replace(
      /(width|height)="([\d.]+)ex"/g,
      (_m, a: string, v: string) => `${a}="${Math.ceil(Number(v) * 9)}"`,
    )
    .replace(/currentColor/g, color);
  if (!svg.includes('xmlns='))
    svg = svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
  return svg;
}
