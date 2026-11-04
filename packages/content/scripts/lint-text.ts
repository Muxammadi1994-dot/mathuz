/**
 * Methodology lint for generated question text (shared by check-school.ts and stress-bank.ts).
 * Flags: \tan/\cot/\gcd/lcm in uz/ru, "(4)"-style parenthesised positives, "+(-", "-(-", "-(4)" sign
 * artifacts, "·1" / "1x" coefficients, "(2, -4)" coordinates in uz/ru, a hint 1–2 that states the
 * answer, and multiple-choice options with equal values.
 */
import type { GeneratedQuestion } from '../src/gen/build';
import type { Localized } from '../src/schema';

type L = 'uz' | 'ru' | 'en';
const LANGS: L[] = ['uz', 'ru', 'en'];

/** Math segments ($…$) of a string. */
function mathParts(s: string): string[] {
  const out: string[] = [];
  const re = /(?<!\\)\$([^$]*)(?<!\\)\$/g;
  for (let m; (m = re.exec(s)); ) out.push(m[1]!);
  return out;
}

const loc = (x: string | Localized, l: L) => (typeof x === 'string' ? x : x[l]);

/** Numeric value of a simple option/answer text: integers, decimals (. or {,}), \frac, a/b. */
export function valueOf(t: string): number | undefined {
  let s = t
    .replace(/\$/g, '')
    .replace(/\{,\}/g, '.')
    .replace(/\\,|\s/g, '')
    .replace(/^\\text\{([^}]*)\}$/, '$1');
  s = s.replace(/\\[dt]?frac\{(-?\d+)\}\{(\d+)\}/g, '($1/$2)');
  if (!/^[-+]?[\d.()/]+$/.test(s) || !/\d/.test(s)) return undefined;
  try {
    const v = Function(`return (${s})`)() as number;
    return Number.isFinite(v) ? v : undefined;
  } catch {
    return undefined;
  }
}

/** Skills whose subject is signed-number arithmetic: "a - (-b)" is the exercise itself. */
const SIGNED_OK = /^(g6-rational-ops|g6-absolute|g6-integers|g6-int-|g6-negative)/;
/** Times-table skills: "7·1" is the exercise itself. */
const TIMES_OK = /^(g2-times|g3-times|g2-mult|g3-mult-table)/;

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function lintQuestion(q: GeneratedQuestion): string[] {
  const errs: string[] = [];
  const add = (m: string) => errs.push(`${q.id}: ${m}`);
  for (const l of LANGS) {
    const texts: [string, string][] = [
      ['stem', q.stem[l]],
      ...q.solutionSteps[l].map((s, i): [string, string] => [`step${i + 1}`, s]),
      ...q.hints.map((h, i): [string, string] => [`hint${i + 1}`, h[l]]),
      ...(q.choices ?? []).map((c): [string, string] => [`choice ${c.id}`, loc(c.text, l)]),
    ];
    for (const [where, t] of texts) {
      const at = (m: string) => add(`${l} ${where}: ${m} — ${t.slice(0, 140)}`);
      if (l !== 'en') {
        if (/\\(tan|cot|arctan|arccot|gcd|lcm)\b|\\operatorname\{(lcm|gcd)\}/.test(t))
          at('use tg/ctg/arctg, EKUB/EKUK (НОД/НОК) in uz/ru');
        if (/\b(gcd|lcm|GCD|LCM)\b/.test(t)) at('gcd/lcm word in uz/ru');
      }
      const shown = where === 'stem' || where.startsWith('choice');
      for (const mp of mathParts(t)) {
        const m0 = mp.replace(/\\left|\\right/g, '');
        if (
          /(?<!\^\{|\\[a-zA-Z]+)(?:^|[=+\-*/<>,;:\s{(]|\\cdot|\\times)\(\d+(?:\.\d+|\{,\}\d+)?\)/.test(
            m0,
          )
        )
          at('parenthesised positive number');
        const negPar = /[+-]\s*\(\s*-\s*(?:\d+(?:\.\d+|\{,\}\d+)?|\\frac\{\d+\}\{\d+\})\s*\)/;
        if (new RegExp(negPar.source + String.raw`\s*(?:[a-z]|\\sqrt|\\pi|\\sin|\\cos)`).test(m0))
          at('"+(-a)x" coefficient artifact');
        else if (negPar.test(m0) && shown && !SIGNED_OK.test(q.skillId))
          at('"+(-" / "-(-" in the question text');
        if (
          shown &&
          /(?:\\cdot|\\times)\s*1(?![\d.,{])\s*(?:[a-z+\-=:]|\\div|$)/.test(m0) &&
          !TIMES_OK.test(q.skillId)
        )
          at('"·1" artifact');
        if (/(?:^|[=+\-(\s])1(?:[a-z]|\\sqrt|\\pi)(?![a-z])/.test(m0)) at('coefficient 1 written');
        if (/[+-]\s*0\s*[a-z]\b|\+\s*-|-\s*-\s*\d|\+\s*\+/.test(m0)) at('sign artifact');
        // "+ 0·x" in the question or a hint (a zero coefficient left in); in solution steps
        // "2·11 − 0·6" can be an honest substitution.
        if (!where.startsWith('step') && /[+-]\s*0\s*\\cdot/.test(m0)) at('zero term left in');
        if (l !== 'en' && /\(\s*-?\d+(?:\.\d+)?\s*,\s*-?\d+(?:\.\d+)?\s*\)/.test(m0))
          at('coordinates with comma in uz/ru (use ;)');
      }
      if (
        /\$-\d[^$]*\$\s*(ni|ни)\s+ayir/.test(t) ||
        /[Вв]ычита\w*\s+\$-\d/.test(t) ||
        /[Ss]ubtract\s+\$-\d/.test(t)
      )
        at('"subtract a negative" wording');
      if (l !== 'en' && /\$[^$]*\d\.\d/.test(t)) at('decimal point in uz/ru');
    }
    // A hint 1–2 must not state the answer value (unless the stem itself shows that number).
    const ans =
      q.type === 'multiple_choice'
        ? loc(q.choices!.find((c) => c.id === q.answer)!.text, l)
        : String(q.answer);
    const v = valueOf(ans);
    const core = ans.replace(/^\$|\$$/g, '').trim();
    const reps =
      v === undefined
        ? []
        : [
            ...new Set([
              String(v),
              String(v).replace('.', '{,}'),
              String(v).replace('.', ','),
              core,
            ]),
          ];
    const tok = (r: string) =>
      new RegExp(`(?<![\\d{}\\w]|\\d[.,])${esc(r)}(?![\\d{}\\w^]|[.,]\\d)`);
    const inStem = (r: string) =>
      new RegExp(`(?<![\\d]|\\d[.,])${esc(r)}(?!\\d|[.,]\\d|\\{,\\})`).test(q.stem[l]);
    for (const i of [0, 1]) {
      const h = q.hints[i]![l];
      if (v === undefined) {
        // Formula text ("d = a\sqrt{2}") is not the answer even when the answer is "\sqrt{2}".
        const shownAlone = new RegExp(`(?<![a-zA-Z\\d{}])${esc(core)}`).test(h);
        if (core.length >= 4 && shownAlone && !q.stem[l].includes(core))
          add(`${l} hint${i + 1} contains the answer text "${core}" — ${h}`);
        continue;
      }
      for (const r of reps) {
        if (!r || inStem(r)) continue;
        // "… = answer" states the result; a large / fractional answer anywhere gives it away.
        // An equation whose left side still contains the unknown in an expression ("5x-36=9") is a
        // step, not the result; "x=9", "S=9", "4\cdot 2=8" state it.
        // (0 and 1 appear in too many routine equalities to be checked this way.)
        const eqs = [
          ...h.matchAll(new RegExp(`([^=$,;]*)=\\s*${esc(r)}(?![\\d.,{}\\w^\\\\(])`, 'g')),
        ].map((m) => m[1]!.replace(/\\[a-zA-Z]+/g, ' ').trim());
        const isStep = (left: string) =>
          /[a-z]/i.test(left) && !/^[a-zA-Z](_\{?\w+\}?)?('|\([^)]*\))?$/.test(left);
        const stated =
          (Math.abs(v) >= 2 || !Number.isInteger(v)) && eqs.some((left) => !isStep(left));
        // A large or fractional answer mentioned outside such an equation-step also gives it away.
        const mentions = [...h.matchAll(new RegExp(tok(r).source, 'g'))].length;
        const big =
          (Math.abs(v) >= 10 || !Number.isInteger(v)) && mentions > eqs.filter(isStep).length;
        if (stated || big) {
          add(`${l} hint${i + 1} contains the answer ${r} — ${h}`);
          break;
        }
      }
    }
  }
  if (q.choices) {
    const vals = q.choices.map((c) => valueOf(loc(c.text, 'en')));
    const seen = new Map<number, string>();
    q.choices.forEach((c, i) => {
      const v = vals[i];
      if (v === undefined) return;
      const k = Math.round(v * 1e9);
      if (seen.has(k)) add(`choices ${seen.get(k)} and ${c.id} have the same value ${v}`);
      seen.set(k, c.id);
    });
  }
  return errs;
}
