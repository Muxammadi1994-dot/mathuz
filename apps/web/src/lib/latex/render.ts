/**
 * "LaTeX-lite": renders the textbook subset of LaTeX that OnlineMath lesson material uses into safe HTML.
 * Supported: \section/\subsection/\subsubsection/\paragraph (+ \label → data-ref anchors), \textbf/\textit/\emph/
 * \underline/\texttt, itemize/enumerate/\item, theorem-like environments, center, quote, tabular (simple),
 * inline $…$ / \(…\), display \[…\] / $$…$$ / equation / align / gather, \\ line breaks, ~, --, ``''.
 * Unknown commands keep their argument text. Math is rendered with KaTeX; everything else is HTML-escaped.
 */
import katex from 'katex';

export type MaterialLocale = 'uz' | 'ru' | 'en';

const ENV_TITLES: Record<string, Record<MaterialLocale, string>> = {
  definition: { uz: 'Ta’rif', ru: 'Определение', en: 'Definition' },
  theorem: { uz: 'Teorema', ru: 'Теорема', en: 'Theorem' },
  lemma: { uz: 'Lemma', ru: 'Лемма', en: 'Lemma' },
  corollary: { uz: 'Natija', ru: 'Следствие', en: 'Corollary' },
  property: { uz: 'Xossa', ru: 'Свойство', en: 'Property' },
  rule: { uz: 'Qoida', ru: 'Правило', en: 'Rule' },
  example: { uz: 'Misol', ru: 'Пример', en: 'Example' },
  exercise: { uz: 'Mashq', ru: 'Упражнение', en: 'Exercise' },
  problem: { uz: 'Masala', ru: 'Задача', en: 'Problem' },
  remark: { uz: 'Eslatma', ru: 'Замечание', en: 'Remark' },
  note: { uz: 'Eslatma', ru: 'Примечание', en: 'Note' },
  proof: { uz: 'Isbot', ru: 'Доказательство', en: 'Proof' },
  solution: { uz: 'Yechim', ru: 'Решение', en: 'Solution' },
};

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function math(tex: string, display: boolean): string {
  return katex.renderToString(tex.trim(), {
    displayMode: display,
    throwOnError: false,
    strict: 'ignore',
  });
}

/** Reads a balanced {…} argument starting at s[i] === '{'. */
function arg(s: string, i: number): [string, number] {
  if (s[i] !== '{') return ['', i];
  let depth = 0;
  for (let j = i; j < s.length; j++) {
    if (s[j] === '\\') {
      j++;
      continue;
    }
    if (s[j] === '{') depth++;
    else if (s[j] === '}' && --depth === 0) return [s.slice(i + 1, j), j + 1];
  }
  return [s.slice(i + 1), s.length];
}

const INLINE_STYLE: Record<string, [string, string]> = {
  textbf: ['<strong>', '</strong>'],
  textit: ['<em>', '</em>'],
  emph: ['<em>', '</em>'],
  underline: ['<u>', '</u>'],
  texttt: ['<code>', '</code>'],
  textsc: ['<span class="small-caps">', '</span>'],
};

/** Inline text (no block structure): math, styling commands, escapes. */
export function renderInline(s: string): string {
  let out = '';
  let i = 0;
  while (i < s.length) {
    const c = s[i]!;
    if (c === '$' && s[i + 1] === '$') {
      const end = s.indexOf('$$', i + 2);
      if (end > 0) {
        out += math(s.slice(i + 2, end), true);
        i = end + 2;
        continue;
      }
    }
    if (c === '$') {
      const end = s.indexOf('$', i + 1);
      if (end > 0) {
        out += math(s.slice(i + 1, end), false);
        i = end + 1;
        continue;
      }
    }
    if (c === '\\') {
      const next = s[i + 1] ?? '';
      if (next === '(') {
        const end = s.indexOf('\\)', i + 2);
        if (end > 0) {
          out += math(s.slice(i + 2, end), false);
          i = end + 2;
          continue;
        }
      }
      if (next === '\\') {
        out += '<br/>';
        i += 2;
        continue;
      }
      if ('%&#_{}$'.includes(next) && next) {
        out += escapeHtml(next);
        i += 2;
        continue;
      }
      const m = /^\\([a-zA-Z]+)\*?/.exec(s.slice(i));
      if (m) {
        const name = m[1]!;
        i += m[0].length;
        while (s[i] === ' ' && s[i + 1] === '{') i++;
        if (name === 'label') {
          const [, j] = arg(s, i);
          i = j;
          continue;
        }
        if (name === 'href') {
          const [, j1] = arg(s, i);
          const [text, j2] = arg(s, j1);
          out += renderInline(text);
          i = j2;
          continue;
        }
        if (s[i] === '{') {
          const [inner, j] = arg(s, i);
          const st = INLINE_STYLE[name];
          out += st ? st[0] + renderInline(inner) + st[1] : renderInline(inner);
          i = j;
        } else if (name === 'ldots' || name === 'dots') out += '…';
        else if (name === 'quad' || name === 'qquad') out += '&emsp;';
        else if (name === 'newline' || name === 'linebreak') out += '<br/>';
        continue;
      }
      i++;
      continue;
    }
    if (c === '~') {
      out += '&nbsp;';
      i++;
      continue;
    }
    if (c === '-' && s[i + 1] === '-') {
      out += s[i + 2] === '-' ? '—' : '–';
      i += s[i + 2] === '-' ? 3 : 2;
      continue;
    }
    if (c === '`' && s[i + 1] === '`') {
      out += '“';
      i += 2;
      continue;
    }
    if (c === "'" && s[i + 1] === "'") {
      out += '”';
      i += 2;
      continue;
    }
    if (c === '%') {
      // comment to end of line
      const nl = s.indexOf('\n', i);
      i = nl < 0 ? s.length : nl;
      continue;
    }
    out += escapeHtml(c);
    i++;
  }
  return out;
}

function paragraphs(text: string): string {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${renderInline(p)}</p>`)
    .join('');
}

const DISPLAY_ENVS: Record<string, (body: string) => string> = {
  equation: (b) => b,
  'equation*': (b) => b,
  align: (b) => `\\begin{aligned}${b}\\end{aligned}`,
  'align*': (b) => `\\begin{aligned}${b}\\end{aligned}`,
  gather: (b) => `\\begin{gathered}${b}\\end{gathered}`,
  'gather*': (b) => `\\begin{gathered}${b}\\end{gathered}`,
};

/** Renders a block of LaTeX body text (recursive over environments). */
function renderBlocks(
  src: string,
  locale: MaterialLocale,
  counters: Record<string, number>,
): string {
  let out = '';
  let buf = '';
  let i = 0;
  const flush = () => {
    out += paragraphs(buf);
    buf = '';
  };
  while (i < src.length) {
    const rest = src.slice(i);
    const display =
      /^\\\[([\s\S]*?)\\\]/.exec(rest) ??
      (/^\$\$([\s\S]*?)\$\$/.exec(rest) as RegExpExecArray | null);
    if (display) {
      flush();
      out += `<div class="math-display">${math(display[1]!, true)}</div>`;
      i += display[0].length;
      continue;
    }
    const begin = /^\\begin\{([a-zA-Z*]+)\}(\[[^\]]*\])?/.exec(rest);
    if (begin) {
      const env = begin[1]!;
      const endTag = `\\end{${env}}`;
      // find matching end (supports nesting of the same environment)
      let depth = 1;
      let j = i + begin[0].length;
      let endAt = -1;
      while (j < src.length) {
        const nb = src.indexOf(`\\begin{${env}}`, j);
        const ne = src.indexOf(endTag, j);
        if (ne < 0) break;
        if (nb >= 0 && nb < ne) {
          depth++;
          j = nb + 7;
        } else {
          depth--;
          if (depth === 0) {
            endAt = ne;
            break;
          }
          j = ne + endTag.length;
        }
      }
      const body = src.slice(i + begin[0].length, endAt < 0 ? src.length : endAt);
      i = endAt < 0 ? src.length : endAt + endTag.length;
      flush();
      const opt = begin[2]?.slice(1, -1);
      if (DISPLAY_ENVS[env])
        out += `<div class="math-display">${math(DISPLAY_ENVS[env](body), true)}</div>`;
      else if (env === 'itemize' || env === 'enumerate') {
        const tag = env === 'itemize' ? 'ul' : 'ol';
        const items = body.split(/\\item\b/).slice(1);
        out += `<${tag}>${items.map((it) => `<li>${renderBlocks(it, locale, counters).replace(/^<p>([\s\S]*)<\/p>$/, '$1')}</li>`).join('')}</${tag}>`;
      } else if (ENV_TITLES[env]) {
        const base = env.replace('*', '');
        const numbered = !['proof', 'solution', 'remark', 'note'].includes(base);
        counters[base] = (counters[base] ?? 0) + (numbered ? 1 : 0);
        const title = `${ENV_TITLES[env]![locale]}${numbered ? ` ${counters[base]}` : ''}${opt ? ` (${renderInline(opt)})` : ''}`;
        out += `<div class="tex-env tex-${base}"><span class="tex-env-title">${title}.</span> ${renderBlocks(body, locale, counters)}${base === 'proof' ? '<span class="tex-qed">∎</span>' : ''}</div>`;
      } else if (env === 'center')
        out += `<div class="tex-center">${renderBlocks(body, locale, counters)}</div>`;
      else if (env === 'quote' || env === 'quotation')
        out += `<blockquote>${renderBlocks(body, locale, counters)}</blockquote>`;
      else if (env === 'tabular') {
        const rows = body
          .replace(/^\{[^}]*\}/, '')
          .split(/\\\\/)
          .map((r) => r.replace(/\\hline/g, '').trim())
          .filter(Boolean);
        out += `<table class="tex-table">${rows
          .map(
            (r) =>
              `<tr>${r
                .split('&')
                .map((c) => `<td>${renderInline(c.trim())}</td>`)
                .join('')}</tr>`,
          )
          .join('')}</table>`;
      } else out += renderBlocks(body, locale, counters);
      continue;
    }
    const heading = /^\\(section|subsection|subsubsection|paragraph)\*?\{/.exec(rest);
    if (heading) {
      flush();
      const [title, j] = arg(src, i + heading[0].length - 1);
      i = j;
      const lbl = /^\s*\\label\{([^}]*)\}/.exec(src.slice(i));
      if (lbl) i += lbl[0].length;
      const level = { section: 2, subsection: 3, subsubsection: 4, paragraph: 5 }[
        heading[1] as 'section'
      ];
      if (level === 2)
        out +=
          '</section><section class="tex-section"' +
          (lbl ? ` data-ref="${escapeHtml(lbl[1]!)}" id="${escapeHtml(lbl[1]!)}"` : '') +
          '>';
      out += `<h${level}>${renderInline(title)}</h${level}>`;
      continue;
    }
    buf += src[i];
    i++;
  }
  flush();
  return out;
}

/** Full material: strips preamble/document wrapper, renders sections as <section data-ref="label">. */
export function renderLatexMaterial(latex: string, locale: MaterialLocale = 'uz'): string {
  let body = latex;
  const doc = /\\begin\{document\}([\s\S]*?)\\end\{document\}/.exec(latex);
  if (doc) body = doc[1]!;
  body = body.replace(/\\(maketitle|tableofcontents|newpage|clearpage|noindent|centering)\b/g, '');
  const html = `<section class="tex-section">${renderBlocks(body, locale, {})}</section>`;
  return html.replace(/<section class="tex-section"><\/section>/g, '');
}

/** Standalone .tex file for download/printing (compiles with pdflatex/xelatex). */
export function toStandaloneTex(title: string, body: string, locale: MaterialLocale): string {
  const babel = { uz: 'english', ru: 'russian', en: 'english' }[locale];
  return `\\documentclass[12pt]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T2A,T1]{fontenc}
\\usepackage[${babel}]{babel}
\\usepackage{amsmath,amssymb,amsthm}
\\usepackage[margin=2cm]{geometry}
\\theoremstyle{definition}
${Object.entries(ENV_TITLES)
  .filter(([k]) => k !== 'proof')
  .map(([k, v]) => `\\newtheorem{${k}}{${v[locale]}}`)
  .join('\n')}
\\title{${title.replace(/[&%#_]/g, (c) => `\\${c}`)}}
\\date{}
\\begin{document}
\\maketitle
${body}
\\end{document}
`;
}
