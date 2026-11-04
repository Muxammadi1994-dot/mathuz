import type { Localized } from '../schema';

/**
 * Final language pass over generated text. Templates may write formulas once in "international"
 * notation; Uzbek and Russian school notation differs, so every uz/ru string goes through
 * `localizeMath` before it is stored:
 *   \tan, \cot, \arctan, \arccot  →  tg, ctg, arctg, arcctg
 *   \gcd, \operatorname{lcm}      →  EKUB / EKUK (uz), НОД / НОК (ru)
 *   (2, -4), [0, 2\pi)            →  (2; -4), [0; 2\pi)   (tuples and intervals inside math)
 *   2.5                           →  2{,}5 in math, 2,5 in prose (decimal comma)
 * English text is returned unchanged.
 */
export type Lang = 'uz' | 'ru' | 'en';

const WORDS: Record<'uz' | 'ru', { gcd: string; lcm: string }> = {
  uz: { gcd: 'EKUB', lcm: 'EKUK' },
  ru: { gcd: 'НОД', lcm: 'НОК' },
};

/** An entry of a numeric tuple / interval: signed number, fraction, π-multiple, ∞, root or letter. */
const ATOM = String.raw`\s*[-+]?\s*(?:\d+(?:\.\d+)?|\\[dt]?frac\{[^{}]*\}\{[^{}]*\}|\\sqrt\{[^{}]*\}|\\infty|\\pi|[a-zA-Z](?:_\{?\d+\}?)?)(?:\\pi|\\sqrt\{[^{}]*\}|\s*\\cdot\s*\d+)?\s*`;
const TUPLE = new RegExp(String.raw`([(\[])(${ATOM}(?:,${ATOM})+)([)\]])`, 'g');

function localizeMathSegment(s: string, l: 'uz' | 'ru'): string {
  const w = WORDS[l];
  let out = s
    .replace(/\\operatorname\{arccot\}|\\arccot(?![a-zA-Z])/g, '\\operatorname{arcctg}')
    .replace(/\\arctan(?![a-zA-Z])/g, '\\operatorname{arctg}')
    .replace(/\\tan(?![a-zA-Z])/g, '\\operatorname{tg}')
    .replace(/\\cot(?![a-zA-Z])/g, '\\operatorname{ctg}')
    .replace(
      /\\(?:gcd(?![a-zA-Z])|operatorname\{gcd\}|text\{gcd\}|mathrm\{gcd\})/g,
      `\\text{${w.gcd}}`,
    )
    .replace(/\\(?:operatorname|text|mathrm)\{lcm\}/g, `\\text{${w.lcm}}`);
  // Tuples / intervals: a comma between entries becomes a semicolon (a comma is the decimal sign).
  for (let i = 0; i < 3; i++) {
    const next = out.replace(TUPLE, (_m, a: string, body: string, b: string) => {
      const parts = body.split(',').map((p) => p.trim());
      return `${a}${parts.join('; ')}${b}`;
    });
    if (next === out) break;
    out = next;
  }
  // Decimal comma (KaTeX needs {,} so no space is added after it).
  return out.replace(/(\d)\.(\d)/g, '$1{,}$2');
}

/** Localizes one string for the given language (see module comment). */
export function localizeMath(s: string, l: Lang): string {
  if (l === 'en' || !s) return s;
  const w = WORDS[l];
  // Split into prose / $math$ segments (escaped \$ stays in prose).
  const parts = s.split(/((?<!\\)\$[^$]*(?<!\\)\$)/g);
  return parts
    .map((p, i) => {
      if (i % 2 === 1) return `$${localizeMathSegment(p.slice(1, -1), l)}$`;
      return p
        .replace(/\b(?:gcd|GCD)\b/g, w.gcd)
        .replace(/\b(?:lcm|LCM)\b/g, w.lcm)
        .replace(/(?<![\d.])(\d+)\.(\d+)(?![\d.])/g, '$1,$2');
    })
    .join('');
}

export const localizeL = (t: Localized): Localized => ({
  uz: localizeMath(t.uz, 'uz'),
  ru: localizeMath(t.ru, 'ru'),
  en: t.en,
});

/** A language-neutral option string; becomes a Localized when uz/ru notation differs. */
export function localizeOption(o: string | Localized): string | Localized {
  if (typeof o !== 'string') return localizeL(o);
  const uz = localizeMath(o, 'uz');
  const ru = localizeMath(o, 'ru');
  return uz === o && ru === o ? o : { uz, ru, en: o };
}

/**
 * Displays a stored numeric answer ("2.5", "-3/4", "12") the way a learner of `locale` writes it:
 * decimal comma in uz/ru, LaTeX fraction for "a/b". Used for "correct answer" texts.
 */
export function displayNumber(answer: string, locale: string): string {
  const fr = /^(-?)(\d+)\/(\d+)$/.exec(answer.trim());
  if (fr) return `$${fr[1]}\\frac{${fr[2]}}{${fr[3]}}$`;
  if (locale === 'uz' || locale === 'ru') return answer.replace(/(\d)\.(\d)/g, '$1,$2');
  return answer;
}
