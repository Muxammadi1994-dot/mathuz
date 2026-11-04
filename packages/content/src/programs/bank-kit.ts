/**
 * Shared helpers for the Milliy sertifikat / abituriyent practice banks (national-*.ts, abituriyent.ts).
 * Every generator returns a Draft built with mc()/num() from school/kit; numeric MC options are
 * de-duplicated and padded so that four distinct choices always exist.
 */
import type { Localized } from '../schema';
import type { Draft, Template } from '../gen/types';
import type { Rng } from '../gen/rng';
import { fmt, frac, fracPlain, gcd, pN, cv } from '../gen/text';
import { mc, num, opt, T, type Hints3 } from '../school/kit';

export { mc, num, opt, T, frac, fracPlain, gcd, fmt };
export type { Hints3 };
export type Lang = 'uz' | 'ru' | 'en';
/** Practice questions stored per level for each bank skill (60 per skill). */
export const BANK = 20;

/** Same text in all three languages (pure formulas). */
export const S = (s: string) => T(s, s, s);
/** Builds a Localized from one function of the language (for formulas with tg/ctg etc.). */
export const TL = (f: (l: Lang) => string): Localized => T(f('uz'), f('ru'), f('en'));
/** tg / ctg notation: Uzbek and Russian schools write tg, ctg; English uses tan, cot. */
export const TG: Record<Lang, string> = {
  uz: '\\operatorname{tg}',
  ru: '\\operatorname{tg}',
  en: '\\tan',
};
export const CTG: Record<Lang, string> = {
  uz: '\\operatorname{ctg}',
  ru: '\\operatorname{ctg}',
  en: '\\cot',
};
export const par = (n: number) => (n < 0 ? `${pN(n)}` : String(n));
/** Decimal for math mode: uz/ru use a decimal comma. */
export const dcm = (n: number, l: Lang) => (l === 'en' ? fmt(n) : fmt(n).replace('.', '{,}'));
/** A numeric option: integers language-neutral, decimals localized. */
export const nOpt = (v: number) =>
  Number.isInteger(v) ? `$${v}$` : opt(`$${dcm(v, 'uz')}$`, `$${dcm(v, 'ru')}$`, `$${fmt(v)}$`);
/** Same, as a Localized number inside math text. */
export const nL = (v: number) => TL((l) => dcm(v, l));
export const deg = (v: number) => `${v}^\\circ`;

/** Picks one generator (task kind) and runs it. */
export const kinds =
  (...gens: ((r: Rng) => Draft)[]): Template =>
  (r) =>
    r.pick(gens)(r);

const close = (a: number, b: number) => Math.abs(a - b) < 1e-9;

/** Distinct distractors (never equal to the answer); padded with answer ± k when needed. */
export function pickD(
  ans: number,
  ds: number[],
  o: { int?: boolean; pos?: boolean; step?: number } = {},
): number[] {
  const int = o.int ?? Number.isInteger(ans);
  const out: number[] = [];
  const ok = (d: number) =>
    Number.isFinite(d) &&
    !close(d, ans) &&
    !out.some((x) => close(x, d)) &&
    (!int || Number.isInteger(Math.round(d * 1e9) / 1e9)) &&
    (!o.pos || d > 0) &&
    Math.abs(d * 100 - Math.round(d * 100)) < 1e-6;
  for (const d of ds) {
    const v = Math.round(d * 1e9) / 1e9;
    if (ok(v)) out.push(v);
    if (out.length === 3) return out;
  }
  const step = o.step ?? 1;
  for (let k = 1; out.length < 3; k++)
    for (const v of [ans + k * step, ans - k * step]) if (out.length < 3 && ok(v)) out.push(v);
  return out;
}

/** Numeric multiple choice: answer + candidate distractors (typical mistakes). */
export function mcn(
  stem: Localized,
  ans: number,
  ds: number[],
  st: Localized[],
  h: Hints3,
  verify: string,
  o: { pos?: boolean; step?: number; show?: (v: number) => string } = {},
): Draft {
  const show = o.show ?? nOpt;
  return mc(
    stem,
    show(ans),
    pickD(ans, ds, o).map(show),
    st,
    h,
    verify,
    Number.isInteger(ans) ? String(ans) : fmt(ans),
  );
}

/** Option "k·π" (or k·√n …) for a numeric coefficient. */
export const piOpt = (k: number) => (k === 1 ? '$\\pi$' : `$${cv(k, '\\pi')}$`);
export const sqOpt = (k: number, n: number) =>
  n === 1 ? `$${k}$` : k === 1 ? `$\\sqrt{${n}}$` : `$${cv(k, '\\sqrt')}{${n}}$`;

/** Fraction multiple choice: values as [num, den]; equal values are merged. */
export function mcf(
  stem: Localized,
  ans: [number, number],
  ds: [number, number][],
  st: Localized[],
  h: Hints3,
  verify: string,
): Draft {
  const val = (f: [number, number]) => f[0] / f[1];
  const seen: number[] = [val(ans)];
  const out: string[] = [];
  const pad: [number, number][] = [
    [ans[0] + ans[1], ans[1]],
    [ans[0] - ans[1], ans[1]],
    [ans[0] + 1, ans[1]],
    [ans[0] - 1, ans[1]],
    [ans[0], ans[1] + 1],
    [ans[0] + 2 * ans[1], ans[1]],
    [-ans[0], ans[1]],
  ];
  for (const f of [...ds, ...pad]) {
    if (f[1] === 0 || out.length === 3) continue;
    if (seen.some((s) => close(s, val(f)))) continue;
    seen.push(val(f));
    out.push(`$${frac(f[0], f[1])}$`);
  }
  return mc(stem, `$${frac(ans[0], ans[1])}$`, out, st, h, verify, fracPlain(ans[0], ans[1]));
}

/** Python list literal of integers lo..hi (for enumeration in verify code). */
export const pyRange = (lo: number, hi: number) =>
  `[${Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).join(',')}]`;
/** Factorial as a self-contained lambda (mathcore has no factorial). */
export const FACT = '(lambda g: lambda m: g(g, m))(lambda g, m: 1 if m < 2 else m*g(g, m - 1))';
/** Sum of a list with 0, 1 or 2 elements. */
export const sumOf = (list: string) => `(lambda t: t[0] + t[1])(${list} + [0, 0])`;
/** Integer remainder a mod m in mathcore syntax (no %). */
export const modPy = (a: string, m: number) => `${pN(a)} - ${m}*(${pN(a)}//${m})`;

export const C = (n: number, k: number): number => {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
};
export const fact = (n: number): number => (n < 2 ? 1 : n * fact(n - 1));
export const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
/** n-th power last digit etc. */
export const powMod = (a: number, n: number, m: number) => {
  let r = 1 % m;
  for (let i = 0; i < n; i++) r = (r * a) % m;
  return r;
};

/** Standard three hints. */
export const H = (a: Localized, b: Localized, c: Localized): Hints3 => [a, b, c];
