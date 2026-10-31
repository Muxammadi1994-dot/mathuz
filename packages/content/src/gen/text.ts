import type { Localized } from '../schema';

/** Shorthand for a trilingual string. */
export const L = (uz: string, ru: string, en: string): Localized => ({ uz, ru, en });

export type LocalizedSteps = { uz: string[]; ru: string[]; en: string[] };

export function steps(...items: Localized[]): LocalizedSteps {
  return { uz: items.map((i) => i.uz), ru: items.map((i) => i.ru), en: items.map((i) => i.en) };
}

/** Formats a number for display: integers plain, otherwise up to 4 significant decimals. */
export function fmt(n: number): string {
  if (Number.isInteger(n)) return String(n);
  return String(Number(n.toFixed(4)));
}

export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}

/** LaTeX fraction reduced; returns integer string when denominator divides. */
export function frac(num: number, den: number): string {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const g = gcd(num, den);
  const n = num / g;
  const d = den / g;
  if (d === 1) return String(n);
  return n < 0 ? `-\\frac{${-n}}{${d}}` : `\\frac{${n}}{${d}}`;
}

/** Plain (ascii) fraction, e.g. "3/4", used as answer strings. */
export function fracPlain(num: number, den: number): string {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const g = gcd(num, den);
  return den / g === 1 ? String(num / g) : `${num / g}/${den / g}`;
}

/** Formats a*x term with sign handling: coef(3,'x') => '3x', coef(-1,'x') => '-x'. */
export function term(c: number, v: string, first = false): string {
  if (c === 0) return '';
  const abs = Math.abs(c);
  const body = v ? (abs === 1 ? v : `${abs}${v}`) : String(abs);
  if (first) return c < 0 ? `-${body}` : body;
  return c < 0 ? ` - ${body}` : ` + ${body}`;
}

/** Builds a polynomial-like expression from [coef, var] pairs, skipping zeros. */
export function poly(...terms: [number, string][]): string {
  let out = '';
  for (const [c, v] of terms) {
    if (c === 0) continue;
    out += term(c, v, out === '');
  }
  return out || '0';
}
