import 'server-only';
import { mathjax } from 'mathjax-full/js/mathjax.js';
import { TeX } from 'mathjax-full/js/input/tex.js';
import { SVG } from 'mathjax-full/js/output/svg.js';
import { liteAdaptor } from 'mathjax-full/js/adaptors/liteAdaptor.js';
import { RegisterHTMLHandler } from 'mathjax-full/js/handlers/html.js';
import { SafeHandler } from 'mathjax-full/js/ui/safe/SafeHandler.js';
import { AllPackages } from 'mathjax-full/js/input/tex/AllPackages.js';

/** Max accepted TeX source length (also enforced by /api/formula). */
export const MAX_TEX_LENGTH = 2000;

/**
 * TeX packages that can emit links/HTML attributes or define macros are excluded: `html` (\href, \class,
 * \style, \cssId, \data), `unicode`, macro definition (`newcommand`, `configmacros`) and loaders.
 * Base's \mmlToken can still set href/class/style, so the safe extension below blocks those too.
 */
const BLOCKED_PACKAGES = new Set([
  'html',
  'unicode',
  'newcommand',
  'configmacros',
  'require',
  'autoload',
  'verb',
]);
const PACKAGES = AllPackages.filter((p) => !BLOCKED_PACKAGES.has(p));

const adaptor = liteAdaptor();
SafeHandler(RegisterHTMLHandler(adaptor));
const doc = mathjax.document('', {
  InputJax: new TeX({ packages: PACKAGES, maxMacros: 1000, maxBuffer: 5 * 1024 }),
  OutputJax: new SVG({ fontCache: 'none' }),
  safeOptions: {
    allow: { URLs: 'none', classes: 'safe', cssIDs: 'safe', styles: 'none' },
  },
});

/**
 * Removes anything that could make a standalone SVG active: script/foreignObject/anchor elements,
 * event-handler attributes and href/xlink:href (MathJax output never needs them with fontCache: 'none').
 */
export function sanitizeSvg(svg: string): string {
  return svg
    .replace(/<(script|foreignObject|style)\b[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<\/?(script|foreignObject|style|a)\b[^>]*>/gi, '')
    .replace(/\s(?:on[a-z]+|(?:xlink:)?href|xml:base)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
}

/** Renders LaTeX to a self-contained SVG string (paths only, so it works inside <img>/canvas). */
export function texToSvg(tex: string, color = '#1e1e1e'): string {
  if (tex.length > MAX_TEX_LENGTH) throw new Error('tex too long');
  if (!/^#[0-9a-f]{6}$/i.test(color)) color = '#1e1e1e';
  const node = doc.convert(tex, { display: true });
  let svg = adaptor.innerHTML(node);
  if (/data-mjx-error|merror/.test(svg)) throw new Error('tex error');
  // Standalone image: explicit px size (ex is font-relative), fixed colour, no inline style.
  svg = svg
    .replace(/\sstyle="[^"]*"/g, '')
    .replace(
      /(width|height)="([\d.]+)ex"/g,
      (_m, a: string, v: string) => `${a}="${Math.ceil(Number(v) * 9)}"`,
    )
    .replace(/currentColor/g, color);
  svg = sanitizeSvg(svg);
  if (!svg.includes('xmlns='))
    svg = svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
  return svg;
}
