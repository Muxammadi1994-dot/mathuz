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

const PLAIN_NUM = /^-?(?:\d+(?:(?:\.|\{,\})\d+)?(?:e-?\d+)?|\\[dt]?frac\{\d+\}\{\d+\})$/;

/**
 * A substituted value: negatives in parentheses, positives bare — `3\cdot ${pN(-2)}` → "3\cdot (-2)",
 * `3\cdot ${pN(2)}` → "3\cdot 2". Non-numeric strings keep their parentheses. Valid LaTeX and SymPy.
 */
export function pN(v: number | string | undefined): string {
  const s = String(v);
  if (!PLAIN_NUM.test(s)) return `(${s})`;
  return s.startsWith('-') ? `(${s})` : s;
}

/** A signed addend: `x${sN(-7)}` → "x-7", `x${sN(7)}` → "x+7" (no "+(-7)"). Valid LaTeX and SymPy. */
export function sN(v: number | string | undefined): string {
  const s = String(v);
  if (!PLAIN_NUM.test(s)) return `+(${s})`;
  return s.startsWith('-') ? s : `+${s}`;
}

/** Coefficient times a symbol without "1x" / "-1x": cv(1,'x') → "x", cv(-1,'\\pi') → "-\pi", cv(3,'k') → "3k". */
export function cv(c: number | string | undefined, v: string): string {
  const s = String(c);
  if (s === '1') return v;
  if (s === '-1') return `-${v}`;
  return `${s}${v}`;
}

/**
 * A substituted polynomial value without sign artifacts: terms [coef, tail] with zero coefficients
 * dropped, e.g. subst([3, '\\cdot (-2)^2'], [-12, '\\cdot (-2)'], [-1, '']) → "3\cdot (-2)^2 - 12\cdot (-2) - 1".
 */
export function subst(...terms: [number, string][]): string {
  let out = '';
  for (const [c, tail] of terms) {
    if (c === 0) continue;
    const a = Math.abs(c);
    const body = `${a}${tail}`;
    out += out === '' ? (c < 0 ? `-${body}` : body) : c < 0 ? ` - ${body}` : ` + ${body}`;
  }
  return out || '0';
}
