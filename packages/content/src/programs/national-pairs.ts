/**
 * Milliy sertifikat open part (tasks 36–45): paired tasks. Each generated item is ONE condition with
 * two numeric questions, a) and b) — b) continues a) (a) the roots, b) the sum of their squares;
 * a) the height, b) the area …). The draft carries part b) in `partB`; the builder stores the pair as
 * `<id>a` / `<id>b` tagged `pair:<id>` + `part:a` / `part:b`, and the exam builder gives task "Nb"
 * the partner of the question picked for "Na". Both parts are self-contained (b repeats the
 * condition) and re-computed by SymPy (`verify`).
 *   ms-open-pairs     — grades 7–9: equations, systems, lines, inequalities, planimetry, word problems,
 *                       progressions, probability (tasks 36–40)
 *   ms-open-pairs-11  — grades 10–11: exponential / logarithmic equations, trigonometry, derivative,
 *                       stereometry (tasks 41–45)
 */
import type { Localized } from '../schema';
import type { Draft, Level, SkillDef, Template } from '../gen/types';
import type { Rng } from '../gen/rng';
import { BANK, C, H, S, T, fmt, fracPlain, num, pyRange, type Hints3, type Lang } from './bank-kit';
import { cv, pN, poly, sN, subst } from '../gen/text';

interface Part {
  ask: Localized;
  value: number;
  steps: Localized[];
  hints: Hints3;
  verify: string;
  answer?: string;
}

/** One condition, two questions: a) and b) (each stem = condition + its own question). */
function pair(cond: Localized, a: Part, b: Part): Draft {
  const stem = (p: Part) =>
    T(`${cond.uz} ${p.ask.uz}`, `${cond.ru} ${p.ask.ru}`, `${cond.en} ${p.ask.en}`);
  const da = num(stem(a), a.value, a.steps, a.hints, a.verify, a.answer);
  const db = num(stem(b), b.value, b.steps, b.hints, b.verify, b.answer);
  return {
    ...da,
    partB: db,
    pairStem: T(
      `${cond.uz} a) ${a.ask.uz} b) ${b.ask.uz}`,
      `${cond.ru} а) ${a.ask.ru} б) ${b.ask.ru}`,
      `${cond.en} a) ${a.ask.en} b) ${b.ask.en}`,
    ),
  };
}

type Gen = (r: Rng, lv: Level) => Draft;
const anyOf =
  (...gens: Gen[]): Template =>
  (r, lv) =>
    r.pick(gens)(r, lv);
const by = <X>(lv: Level, e: X, m: X, h: X): X => (lv === 'easy' ? e : lv === 'medium' ? m : h);
/** "From the condition" — the opening of every part b) solution. */
const COND = T("Shartga ko'ra", 'По условию', 'From the condition');
/** A list of numbers: "1; 2; 3" in uz/ru, "1, 2, 3" in English. */
const list = (xs: (number | string)[], l: Lang) => xs.join(l === 'en' ? ', ' : '; ');
const LT = (f: (l: Lang) => string) => T(f('uz'), f('ru'), f('en'));
/** "lateral" subscript: yon / бок / lat. */
const LAT = (f: (t: string) => string) => T(f('yon'), f('бок'), f('lat'));
const sumList = (lst: string) =>
  `(lambda g: g(g, ${lst}))(lambda g, t: 0 if t == [] else t[0] + g(g, t[1:]))`;
const quad = (a: number, b: number, c: number) => poly([a, 'x^2'], [b, 'x'], [c, '']);
/** A continuation term list: "3x - 2" → "+ 3x - 2", "-3x" → "- 3x". */
const signed = (s: string) => (s.startsWith('-') ? `- ${s.slice(1)}` : `+ ${s}`);
const quadPy = (a: number, b: number, c: number, v = 'x') =>
  `(${a}*${v}**2 ${sN(b)}*${v} ${sN(c)})`;

/** Pythagorean triples (legs, hypotenuse). */
const TRIPLES: [number, number, number][] = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [9, 12, 15],
  [8, 15, 17],
  [12, 16, 20],
  [7, 24, 25],
  [15, 20, 25],
  [20, 21, 29],
  [12, 35, 37],
  [9, 40, 41],
  [10, 24, 26],
];
/** Triples whose ab/c is a terminating decimal. */
const TRIPLES5 = TRIPLES.filter(([a, b, c]) => {
  let d = c / gcdN(a * b, c);
  for (const p of [2, 5]) while (d % p === 0) d /= p;
  return d === 1;
});
function gcdN(a: number, b: number): number {
  return b ? gcdN(b, a % b) : Math.abs(a);
}
/** Primitive triples (sin/cos fractions stay irreducible). */
const PRIMITIVE: [number, number, number][] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [12, 35, 37],
  [9, 40, 41],
];
const swap = (r: Rng, t: [number, number, number]): [number, number, number] =>
  r.int(0, 1) ? [t[1], t[0], t[2]] : t;

// ───────────────────────────── grades 7–9 ─────────────────────────────

/** a) the larger root, b) the sum of the squares of the roots. */
function quadRoots(r: Rng, lv: Level): Draft {
  for (;;) {
    const a = by(lv, 1, 1, r.pick([2, 3, -2]));
    const x1 = by(lv, r.int(1, 6), r.int(-9, 4), r.int(-7, 4));
    const x2 = x1 + by(lv, r.int(1, 7), r.int(2, 11), r.int(1, 9));
    if (x1 === 0 || x2 === 0) continue;
    const B = -a * (x1 + x2);
    const Cc = a * x1 * x2;
    const D = B * B - 4 * a * Cc;
    const sd = Math.round(Math.sqrt(D));
    const s = x1 + x2;
    const p = x1 * x2;
    const ans = s * s - 2 * p;
    const eq = quad(a, B, Cc);
    const py = quadPy(a, B, Cc);
    const four = a === 1 ? `4\\cdot ${pN(Cc)}` : `4\\cdot ${pN(a)}\\cdot ${pN(Cc)}`;
    return pair(
      T(
        `$${eq} = 0$ tenglama berilgan.`,
        `Дано уравнение $${eq} = 0$.`,
        `Consider the equation $${eq} = 0$.`,
      ),
      {
        ask: T(
          'Tenglamaning katta ildizini toping.',
          'Найдите больший корень уравнения.',
          'Find the larger root of the equation.',
        ),
        value: x2,
        steps: [
          T(
            `Diskriminant: $D = ${pN(B)}^2 - ${four} = ${D}$, $\\sqrt{D} = ${sd}$.`,
            `Дискриминант: $D = ${pN(B)}^2 - ${four} = ${D}$, $\\sqrt{D} = ${sd}$.`,
            `Discriminant: $D = ${pN(B)}^2 - ${four} = ${D}$, $\\sqrt{D} = ${sd}$.`,
          ),
          S(`$x_{1,2} = \\frac{${-B} \\pm ${sd}}{${2 * a}}$: $x_1 = ${x1}$, $x_2 = ${x2}$.`),
          T(`Katta ildiz: $${x2}$.`, `Больший корень: $${x2}$.`, `The larger root is $${x2}$.`),
        ],
        hints: H(
          T(
            `Ikkala ildizni diskriminant orqali toping: bu yerda $a = ${a}$, $b = ${B}$, $c = ${Cc}$.`,
            `Найдите оба корня через дискриминант: здесь $a = ${a}$, $b = ${B}$, $c = ${Cc}$.`,
            `Find both roots with the discriminant: here $a = ${a}$, $b = ${B}$, $c = ${Cc}$.`,
          ),
          S(`$D = ${pN(B)}^2 - ${four}$, $x_{1,2} = \\frac{${-B} \\pm \\sqrt{D}}{${2 * a}}$`),
          T(
            `$\\sqrt{D} = ${sd}$; maxraj $2a = ${2 * a}$ ${a < 0 ? 'manfiy, shuning uchun kattasi "$-$" ishorali ildiz' : 'musbat, shuning uchun kattasi "$+$" ishorali ildiz'}.`,
            `$\\sqrt{D} = ${sd}$; знаменатель $2a = ${2 * a}$ ${a < 0 ? 'отрицателен, поэтому больший корень — со знаком «$-$»' : 'положителен, поэтому больший корень — со знаком «$+$»'}.`,
            `$\\sqrt{D} = ${sd}$; the denominator $2a = ${2 * a}$ is ${a < 0 ? 'negative, so the larger root is the one with "$-$"' : 'positive, so the larger root is the one with "$+$"'}.`,
          ),
        ),
        verify: `Max(*solve(Eq(${py}, 0), x))`,
      },
      {
        ask: T(
          "Tenglama ildizlari kvadratlarining yig'indisini toping.",
          'Найдите сумму квадратов корней уравнения.',
          'Find the sum of the squares of the roots of the equation.',
        ),
        value: ans,
        steps: [
          T(
            `${COND.uz}, ildizlar $x_1 = ${x1}$ va $x_2 = ${x2}$; Viyet teoremasi: $x_1 + x_2 = ${s}$, $x_1x_2 = ${p}$.`,
            `${COND.ru}, корни $x_1 = ${x1}$ и $x_2 = ${x2}$; по теореме Виета $x_1 + x_2 = ${s}$, $x_1x_2 = ${p}$.`,
            `${COND.en}, the roots are $x_1 = ${x1}$ and $x_2 = ${x2}$; by Vieta, $x_1 + x_2 = ${s}$, $x_1x_2 = ${p}$.`,
          ),
          S(`$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = ${pN(s)}^2 - 2\\cdot ${pN(p)} = ${ans}$`),
          S(`$${pN(x1)}^2 + ${pN(x2)}^2 = ${x1 * x1} + ${x2 * x2} = ${ans}$`),
        ],
        hints: H(
          T(
            `$x_1^2 + x_2^2$ ni $x_1 + x_2$ va $x_1x_2$ orqali ifodalang — $${eq} = 0$ uchun ular Viyet teoremasidan topiladi.`,
            `Выразите $x_1^2 + x_2^2$ через $x_1 + x_2$ и $x_1x_2$ — для $${eq} = 0$ их даёт теорема Виета.`,
            `Express $x_1^2 + x_2^2$ through $x_1 + x_2$ and $x_1x_2$ — for $${eq} = 0$ Vieta gives both.`,
          ),
          S(`$x_1 + x_2 = -\\frac{b}{a} = ${s}$, $x_1x_2 = \\frac{c}{a} = ${p}$`),
          S(`$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = ${pN(s)}^2 - 2\\cdot ${pN(p)}$`),
        ),
        verify: `(lambda t: t[0]**2 + t[1]**2)(solve(Eq(${py}, 0), x))`,
      },
    );
  }
}

/** a) x₀ of the solution of a linear system, b) x₀·y₀ (or x₀² + y₀²). */
function linSystem(r: Rng, lv: Level): Draft {
  for (;;) {
    const x0 = r.int(-6, 7);
    const y0 = r.int(-6, 7);
    const a1 = r.nz(-5, 5);
    const b1 = r.nz(-5, 5);
    const a2 = r.nz(-5, 5);
    const b2 = r.nz(-5, 5);
    const det = a1 * b2 - a2 * b1;
    if (det === 0 || x0 === 0 || y0 === 0 || x0 === y0) continue;
    if (lv === 'easy' && (Math.abs(a1) > 3 || Math.abs(a2) > 3 || x0 < 0 || y0 < 0)) continue;
    const c1 = a1 * x0 + b1 * y0;
    const c2 = a2 * x0 + b2 * y0;
    const dx = c1 * b2 - c2 * b1;
    const sq = lv === 'hard';
    const ans = sq ? x0 * x0 + y0 * y0 : x0 * y0;
    const e1 = poly([a1, 'x'], [b1, 'y']);
    const e2 = poly([a2, 'x'], [b2, 'y']);
    const sys = `\\begin{cases} ${e1} = ${c1} \\\\ ${e2} = ${c2} \\end{cases}`;
    const eqs = `[Eq(${a1}*x ${sN(b1)}*y, ${c1}), Eq(${a2}*x ${sN(b2)}*y, ${c2})], [x, y]`;
    const what = sq ? 'x_0^2 + y_0^2' : 'x_0y_0';
    return pair(
      T(
        `$(x_0, y_0)$ — $${sys}$ tenglamalar sistemasining yechimi.`,
        `$(x_0, y_0)$ — решение системы уравнений $${sys}$.`,
        `$(x_0, y_0)$ is the solution of the system $${sys}$.`,
      ),
      {
        ask: T('$x_0$ ni toping.', 'Найдите $x_0$.', 'Find $x_0$.'),
        value: x0,
        steps: [
          T(
            `$y$ ni yo'qotamiz: birinchi tenglamani $${pN(b2)}$ ga, ikkinchisini $${pN(b1)}$ ga ko'paytirib, ayiramiz.`,
            `Исключим $y$: умножим первое уравнение на $${pN(b2)}$, второе — на $${pN(b1)}$ и вычтем.`,
            `Eliminate $y$: multiply the first equation by $${pN(b2)}$, the second by $${pN(b1)}$ and subtract.`,
          ),
          S(
            `$(${a1}\\cdot ${pN(b2)} - ${pN(a2)}\\cdot ${pN(b1)})x = ${c1}\\cdot ${pN(b2)} - ${pN(c2)}\\cdot ${pN(b1)}$, $${cv(det, 'x')} = ${dx}$`,
          ),
          S(`$x_0 = \\frac{${dx}}{${det}} = ${x0}$`),
        ],
        hints: H(
          T(
            `$y$ ni yo'qoting: uning koeffitsiyentlari $${b1}$ va $${b2}$ — ularni tenglashtirish kerak.`,
            `Исключите $y$: его коэффициенты $${b1}$ и $${b2}$ — их нужно уравнять.`,
            `Eliminate $y$: its coefficients are $${b1}$ and $${b2}$ — make them equal.`,
          ),
          T(
            `Birinchi tenglamani $${pN(b2)}$ ga, ikkinchisini $${pN(b1)}$ ga ko'paytirib, ayiring.`,
            `Умножьте первое уравнение на $${pN(b2)}$, второе — на $${pN(b1)}$ и вычтите.`,
            `Multiply the first equation by $${pN(b2)}$, the second by $${pN(b1)}$ and subtract.`,
          ),
          T(
            `Ayirgandan keyin: $${cv(det, 'x')} = ${dx}$.`,
            `После вычитания: $${cv(det, 'x')} = ${dx}$.`,
            `After subtracting: $${cv(det, 'x')} = ${dx}$.`,
          ),
        ),
        verify: `solve(${eqs})[x]`,
      },
      {
        ask: T(`$${what}$ ni toping.`, `Найдите $${what}$.`, `Find $${what}$.`),
        value: ans,
        steps: [
          T(
            `${COND.uz}, $y$ ni yo'qotib $x_0 = ${x0}$ ni topamiz.`,
            `${COND.ru}, исключив $y$, находим $x_0 = ${x0}$.`,
            `${COND.en}, eliminating $y$ gives $x_0 = ${x0}$.`,
          ),
          T(
            `Birinchi tenglamaga qo'yamiz: $${cv(b1, 'y_0')} = ${c1} - ${pN(a1)}\\cdot ${pN(x0)} = ${c1 - a1 * x0}$, $y_0 = ${y0}$.`,
            `Подставим в первое уравнение: $${cv(b1, 'y_0')} = ${c1} - ${pN(a1)}\\cdot ${pN(x0)} = ${c1 - a1 * x0}$, $y_0 = ${y0}$.`,
            `Substitute into the first equation: $${cv(b1, 'y_0')} = ${c1} - ${pN(a1)}\\cdot ${pN(x0)} = ${c1 - a1 * x0}$, $y_0 = ${y0}$.`,
          ),
          S(
            sq
              ? `$x_0^2 + y_0^2 = ${pN(x0)}^2 + ${pN(y0)}^2 = ${ans}$`
              : `$x_0y_0 = ${x0}\\cdot ${pN(y0)} = ${ans}$`,
          ),
        ],
        hints: H(
          T(
            `Avval sistemani yeching: $y$ ni yo'qotib ($y$ koeffitsiyentlari $${b1}$ va $${b2}$) $x_0$ ni, keyin $y_0$ ni toping.`,
            `Сначала решите систему: исключив $y$ (коэффициенты $${b1}$ и $${b2}$), найдите $x_0$, затем $y_0$.`,
            `Solve the system first: eliminate $y$ (coefficients $${b1}$ and $${b2}$) to get $x_0$, then find $y_0$.`,
          ),
          T(
            `$x_0$ ni birinchi tenglamaga qo'ying: $${cv(b1, 'y_0')} = ${c1} - ${pN(a1)}\\cdot x_0$.`,
            `Подставьте $x_0$ в первое уравнение: $${cv(b1, 'y_0')} = ${c1} - ${pN(a1)}\\cdot x_0$.`,
            `Substitute $x_0$ into the first equation: $${cv(b1, 'y_0')} = ${c1} - ${pN(a1)}\\cdot x_0$.`,
          ),
          T(
            `$x_0 = ${x0}$, $y_0 = ${y0}$; endi $${what}$ ni hisoblang.`,
            `$x_0 = ${x0}$, $y_0 = ${y0}$; теперь вычислите $${what}$.`,
            `$x_0 = ${x0}$, $y_0 = ${y0}$; now compute $${what}$.`,
          ),
        ),
        verify: sq
          ? `(lambda s: s[x]**2 + s[y]**2)(solve(${eqs}))`
          : `(lambda s: s[x]*s[y])(solve(${eqs}))`,
      },
    );
  }
}

/** a) the slope of the line through two points, b) where it crosses Ox. */
function lineThrough(r: Rng, lv: Level): Draft {
  for (;;) {
    const k = by(
      lv,
      r.pick([1, 2, 3, -1, -2]),
      r.pick([2, -2, 4, -4, 5, -3]),
      r.pick([2, -2, 4, -4, 5, -5]),
    );
    const b = r.nz(-12, 12);
    if (b % k === 0 && lv === 'hard') continue;
    const x1 = r.int(-5, 3);
    const x2 = x1 + r.int(1, 4);
    const y1 = k * x1 + b;
    const y2 = k * x2 + b;
    const xi = -b / k;
    if (!Number.isInteger(xi * 100)) continue;
    const line = `y = ${poly([k, 'x'], [b, ''])}`;
    return pair(
      T(
        `$y = kx + b$ to'g'ri chiziq $A(${x1}, ${y1})$ va $B(${x2}, ${y2})$ nuqtalardan o'tadi.`,
        `Прямая $y = kx + b$ проходит через точки $A(${x1}, ${y1})$ и $B(${x2}, ${y2})$.`,
        `The line $y = kx + b$ passes through the points $A(${x1}, ${y1})$ and $B(${x2}, ${y2})$.`,
      ),
      {
        ask: T('$k$ ni toping.', 'Найдите $k$.', 'Find $k$.'),
        value: k,
        steps: [
          S(
            `$k = \\frac{y_B - y_A}{x_B - x_A} = \\frac{${y2} - ${pN(y1)}}{${x2} - ${pN(x1)}} = \\frac{${y2 - y1}}{${x2 - x1}} = ${k}$`,
          ),
        ],
        hints: H(
          T(
            `$k$ — $A$ dan $B$ ga o'tganda $y$ o'zgarishining $x$ o'zgarishiga nisbati: $k = \\frac{y_B - y_A}{x_B - x_A}$.`,
            `$k$ — отношение изменения $y$ к изменению $x$ при переходе от $A$ к $B$: $k = \\frac{y_B - y_A}{x_B - x_A}$.`,
            `$k$ is the change in $y$ over the change in $x$ from $A$ to $B$: $k = \\frac{y_B - y_A}{x_B - x_A}$.`,
          ),
          S(`$k = \\frac{${y2} - ${pN(y1)}}{${x2} - ${pN(x1)}}$`),
          T(
            `Surat $${y2 - y1}$, maxraj $${x2 - x1}$.`,
            `Числитель $${y2 - y1}$, знаменатель $${x2 - x1}$.`,
            `The numerator is $${y2 - y1}$, the denominator $${x2 - x1}$.`,
          ),
        ),
        verify: `S(${y2 - y1})/${x2 - x1}`,
      },
      {
        ask: T(
          "To'g'ri chiziqning $Ox$ o'qi bilan kesishish nuqtasining abssissasini toping.",
          'Найдите абсциссу точки пересечения прямой с осью $Ox$.',
          'Find the $x$-coordinate of the point where the line crosses the $x$-axis.',
        ),
        value: xi,
        steps: [
          T(
            `${COND.uz} $k = ${k}$; $A$ nuqtadan: $b = y_A - kx_A = ${y1} - ${pN(k)}\\cdot ${pN(x1)} = ${b}$, ya'ni $${line}$.`,
            `${COND.ru} $k = ${k}$; из точки $A$: $b = y_A - kx_A = ${y1} - ${pN(k)}\\cdot ${pN(x1)} = ${b}$, т. е. $${line}$.`,
            `${COND.en}, $k = ${k}$; from $A$: $b = y_A - kx_A = ${y1} - ${pN(k)}\\cdot ${pN(x1)} = ${b}$, so $${line}$.`,
          ),
          S(`$y = 0$: $${poly([k, 'x'], [b, ''])} = 0$, $x = ${fmt(xi)}$`),
        ],
        hints: H(
          T(
            `Avval $A(${x1}, ${y1})$ va $B(${x2}, ${y2})$ dan $k$ va $b$ ni toping, keyin $y = 0$ deb oling.`,
            `Сначала по точкам $A(${x1}, ${y1})$ и $B(${x2}, ${y2})$ найдите $k$ и $b$, затем положите $y = 0$.`,
            `First find $k$ and $b$ from $A(${x1}, ${y1})$ and $B(${x2}, ${y2})$, then set $y = 0$.`,
          ),
          S(`$k = \\frac{${y2 - y1}}{${x2 - x1}}$, $b = y_A - kx_A = ${y1} - k\\cdot ${pN(x1)}$`),
          T(
            `To'g'ri chiziq: $${line}$; $${poly([k, 'x'], [b, ''])} = 0$ tenglamani yeching.`,
            `Прямая: $${line}$; решите $${poly([k, 'x'], [b, ''])} = 0$.`,
            `The line is $${line}$; solve $${poly([k, 'x'], [b, ''])} = 0$.`,
          ),
        ),
        verify: `(lambda m: solve(Eq(m*(x - (${x1})) + (${y1}), 0), x)[0])(S(${y2 - y1})/${x2 - x1})`,
      },
    );
  }
}

/** a) the number of integer solutions of a quadratic inequality, b) their sum. */
function ineqInts(r: Rng, lv: Level): Draft {
  const a = by(lv, 1, 1, r.pick([-1, 2, -2, 3]));
  const p = by(lv, r.int(-3, 4), r.int(-8, 2), r.int(-7, 3));
  const q = p + by(lv, r.int(3, 7), r.int(3, 9), r.int(3, 9));
  const strict = lv === 'easy' ? true : r.int(0, 1) === 0;
  const rel = a > 0 ? (strict ? '<' : '\\le') : strict ? '>' : '\\ge';
  const relPy = a > 0 ? (strict ? '<' : '<=') : strict ? '>' : '>=';
  const expr = quad(a, -a * (p + q), a * p * q);
  const ints: number[] = [];
  for (let v = strict ? p + 1 : p; v <= (strict ? q - 1 : q); v++) ints.push(v);
  const n = ints.length;
  const sum = ints.reduce((s, v) => s + v, 0);
  const ineq = `${expr} ${rel} 0`;
  const inner = strict ? `${p} < x < ${q}` : `${p} \\le x \\le ${q}`;
  const py = `[v for v in ${pyRange(p - 2, q + 2)} if ${quadPy(a, -a * (p + q), a * p * q, 'v')} ${relPy} 0]`;
  const branches = T(
    a > 0 ? "Parabola tarmoqlari yuqoriga yo'nalgan" : "Parabola tarmoqlari pastga yo'nalgan",
    a > 0 ? 'Ветви параболы направлены вверх' : 'Ветви параболы направлены вниз',
    a > 0 ? 'The parabola opens upwards' : 'The parabola opens downwards',
  );
  const sol = T(
    `${branches.uz}, yechim ildizlar orasida: $${inner}$.`,
    `${branches.ru}, решение — между корнями: $${inner}$.`,
    `${branches.en}, so the solution lies between the roots: $${inner}$.`,
  );
  const roots = T(
    `$${expr} = 0$ ning ildizlari: $x_1 = ${p}$, $x_2 = ${q}$.`,
    `Корни $${expr} = 0$: $x_1 = ${p}$, $x_2 = ${q}$.`,
    `The roots of $${expr} = 0$ are $x_1 = ${p}$, $x_2 = ${q}$.`,
  );
  return pair(
    T(
      `$${ineq}$ tengsizlik berilgan.`,
      `Дано неравенство $${ineq}$.`,
      `Consider the inequality $${ineq}$.`,
    ),
    {
      ask: T(
        'Tengsizlikning nechta butun yechimi bor?',
        'Сколько целых решений имеет неравенство?',
        'How many integer solutions does the inequality have?',
      ),
      value: n,
      steps: [
        roots,
        sol,
        LT(
          (l) =>
            `${l === 'uz' ? 'Butun yechimlar' : l === 'ru' ? 'Целые решения' : 'Integer solutions'}: $${list(ints, l)}$ — ${l === 'uz' ? `jami $${n}$ ta` : l === 'ru' ? `всего $${n}$` : `$${n}$ in total`}.`,
        ),
      ],
      hints: H(
        T(
          `$${expr} = 0$ ning ildizlarini toping. ${branches.uz}, demak $${ineq}$ ning yechimlari ildizlar orasida.`,
          `Найдите корни $${expr} = 0$. ${branches.ru}, значит, решения $${ineq}$ лежат между корнями.`,
          `Find the roots of $${expr} = 0$. ${branches.en}, so the solutions of $${ineq}$ lie between the roots.`,
        ),
        T(
          `Ildizlar: $${p}$ va $${q}$; yechim: $${inner}$.`,
          `Корни: $${p}$ и $${q}$; решение: $${inner}$.`,
          `The roots are $${p}$ and $${q}$; the solution is $${inner}$.`,
        ),
        T(
          `Tengsizlik ${strict ? "qat'iy — ildizlar kirmaydi" : "noqat'iy — ildizlar ham kiradi"}: $${ints[0]}$ dan $${ints[n - 1]}$ gacha butun sonlarni sanang.`,
          `Неравенство ${strict ? 'строгое — корни не входят' : 'нестрогое — корни входят'}: сосчитайте целые числа от $${ints[0]}$ до $${ints[n - 1]}$.`,
          `The inequality is ${strict ? 'strict — the roots are excluded' : 'not strict — the roots are included'}: count the integers from $${ints[0]}$ to $${ints[n - 1]}$.`,
        ),
      ),
      verify: `${py.replace(/^\[v for/, '[1 for')}.count(1)`,
    },
    {
      ask: T(
        "Tengsizlikning butun yechimlari yig'indisini toping.",
        'Найдите сумму целых решений неравенства.',
        'Find the sum of the integer solutions of the inequality.',
      ),
      value: sum,
      steps: [
        T(
          `${COND.uz}, ildizlar $${p}$ va $${q}$; yechim: $${inner}$.`,
          `${COND.ru} корни $${p}$ и $${q}$; решение: $${inner}$.`,
          `${COND.en}, the roots are $${p}$ and $${q}$; the solution is $${inner}$.`,
        ),
        LT(
          (l) =>
            `${l === 'uz' ? 'Butun yechimlar' : l === 'ru' ? 'Целые решения' : 'Integer solutions'}: $${list(ints, l)}$.`,
        ),
        S(`$\\frac{${pN(ints[0]!)} + ${pN(ints[n - 1]!)}}{2}\\cdot ${n} = ${sum}$`),
      ],
      hints: H(
        T(
          `Avval $${ineq}$ ning yechimini toping: u $${expr} = 0$ ning ildizlari orasida.`,
          `Сначала решите $${ineq}$: решения лежат между корнями $${expr} = 0$.`,
          `First solve $${ineq}$: the solutions lie between the roots of $${expr} = 0$.`,
        ),
        T(
          `Yechim: $${inner}$ — ${strict ? 'chetlari kirmaydi' : 'chetlari ham kiradi'}; butun sonlar $${ints[0]}$ dan $${ints[n - 1]}$ gacha.`,
          `Решение: $${inner}$ — концы ${strict ? 'не входят' : 'входят'}; целые числа от $${ints[0]}$ до $${ints[n - 1]}$.`,
          `The solution is $${inner}$ — the ends are ${strict ? 'excluded' : 'included'}; the integers run from $${ints[0]}$ to $${ints[n - 1]}$.`,
        ),
        T(
          `Bu $${n}$ ta ketma-ket son: yig'indi $\\frac{${pN(ints[0]!)} + ${pN(ints[n - 1]!)}}{2}\\cdot ${n}$.`,
          `Это $${n}$ последовательных чисел: сумма $\\frac{${pN(ints[0]!)} + ${pN(ints[n - 1]!)}}{2}\\cdot ${n}$.`,
          `These are $${n}$ consecutive integers: the sum is $\\frac{${pN(ints[0]!)} + ${pN(ints[n - 1]!)}}{2}\\cdot ${n}$.`,
        ),
      ),
      verify: sumList(py),
    },
  );
}

/** Right triangle: a) a side, b) the inradius (or the height to the hypotenuse). */
function rightTri(r: Rng, lv: Level): Draft {
  const [a, b, c] = swap(r, r.pick(lv === 'hard' ? TRIPLES5 : TRIPLES));
  const legs = lv !== 'medium';
  const cond = legs
    ? T(
        `To'g'ri burchakli uchburchakning katetlari $${a}$ va $${b}$ ga teng.`,
        `Катеты прямоугольного треугольника равны $${a}$ и $${b}$.`,
        `The legs of a right triangle are $${a}$ and $${b}$.`,
      )
    : T(
        `To'g'ri burchakli uchburchakning bir kateti $${a}$, gipotenuzasi $${c}$ ga teng.`,
        `Один катет прямоугольного треугольника равен $${a}$, гипотенуза — $${c}$.`,
        `A right triangle has a leg $${a}$ and the hypotenuse $${c}$.`,
      );
  const pyth = legs
    ? S(`$c = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a * a + b * b}} = ${c}$`)
    : S(`$b = \\sqrt{${c}^2 - ${a}^2} = \\sqrt{${c * c - a * a}} = ${b}$`);
  const rIn = (a + b - c) / 2;
  const h = (a * b) / c;
  const height = lv === 'hard';
  return pair(
    cond,
    {
      ask: legs
        ? T('Gipotenuzani toping.', 'Найдите гипотенузу.', 'Find the hypotenuse.')
        : T('Ikkinchi katetni toping.', 'Найдите второй катет.', 'Find the other leg.'),
      value: legs ? c : b,
      steps: [
        T(
          'Pifagor teoremasi: $c^2 = a^2 + b^2$.',
          'Теорема Пифагора: $c^2 = a^2 + b^2$.',
          'Pythagorean theorem: $c^2 = a^2 + b^2$.',
        ),
        pyth,
      ],
      hints: H(
        legs
          ? T(
              `Gipotenuza katetlar $${a}$ va $${b}$ orqali Pifagor teoremasidan topiladi: $c^2 = a^2 + b^2$.`,
              `Гипотенуза находится по катетам $${a}$ и $${b}$ из теоремы Пифагора: $c^2 = a^2 + b^2$.`,
              `The hypotenuse comes from the legs $${a}$ and $${b}$ by Pythagoras: $c^2 = a^2 + b^2$.`,
            )
          : T(
              `Kateti $${a}$, gipotenuzasi $${c}$: Pifagor teoremasidan $b^2 = c^2 - a^2$.`,
              `Катет $${a}$, гипотенуза $${c}$: по теореме Пифагора $b^2 = c^2 - a^2$.`,
              `Leg $${a}$, hypotenuse $${c}$: by Pythagoras $b^2 = c^2 - a^2$.`,
            ),
        S(
          legs
            ? `$c^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b}$`
            : `$b^2 = ${c}^2 - ${a}^2 = ${c * c} - ${a * a}$`,
        ),
        S(legs ? `$c = \\sqrt{${a * a + b * b}}$` : `$b = \\sqrt{${c * c - a * a}}$`),
      ),
      verify: legs ? `sqrt(${a}**2 + ${b}**2)` : `sqrt(${c}**2 - ${a}**2)`,
    },
    height
      ? {
          ask: T(
            'Gipotenuzaga tushirilgan balandlikni toping.',
            'Найдите высоту, проведённую к гипотенузе.',
            'Find the height drawn to the hypotenuse.',
          ),
          value: h,
          steps: [
            T(
              `${COND.uz}, gipotenuza $c = ${c}$.`,
              `${COND.ru} гипотенуза $c = ${c}$.`,
              `${COND.en}, the hypotenuse is $c = ${c}$.`,
            ),
            T(
              `Yuzni ikki usulda yozamiz: $\\frac12 ab = \\frac12 ch$, demak $h = \\frac{ab}{c} = \\frac{${a}\\cdot ${b}}{${c}} = ${fmt(h)}$.`,
              `Запишем площадь двумя способами: $\\frac12 ab = \\frac12 ch$, значит $h = \\frac{ab}{c} = \\frac{${a}\\cdot ${b}}{${c}} = ${fmt(h)}$.`,
              `Write the area in two ways: $\\frac12 ab = \\frac12 ch$, so $h = \\frac{ab}{c} = \\frac{${a}\\cdot ${b}}{${c}} = ${fmt(h)}$.`,
            ),
          ],
          hints: H(
            T(
              `Yuzni ikki xil yozing: katetlar $${a}$, $${b}$ orqali va gipotenuza bilan balandlik orqali.`,
              `Запишите площадь двумя способами: через катеты $${a}$, $${b}$ и через гипотенузу и высоту.`,
              `Write the area in two ways: through the legs $${a}$, $${b}$ and through the hypotenuse and the height.`,
            ),
            S(
              `$\\frac12\\cdot ${a}\\cdot ${b} = \\frac12\\cdot c\\cdot h$, $c = \\sqrt{${a}^2 + ${b}^2}$`,
            ),
            T(
              `$c = ${c}$, demak $h = \\frac{${a}\\cdot ${b}}{${c}}$.`,
              `$c = ${c}$, значит $h = \\frac{${a}\\cdot ${b}}{${c}}$.`,
              `$c = ${c}$, so $h = \\frac{${a}\\cdot ${b}}{${c}}$.`,
            ),
          ),
          verify: `S(${a})*${b}/sqrt(${a}**2 + ${b}**2)`,
        }
      : {
          ask: T(
            'Uchburchakka ichki chizilgan aylana radiusini toping.',
            'Найдите радиус вписанной в треугольник окружности.',
            'Find the radius of the circle inscribed in the triangle.',
          ),
          value: rIn,
          steps: [
            T(
              `${COND.uz}, tomonlar: $${a}$, $${b}$, $${c}$.`,
              `${COND.ru} стороны: $${a}$, $${b}$, $${c}$.`,
              `${COND.en}, the sides are $${a}$, $${b}$, $${c}$.`,
            ),
            T(
              `To'g'ri burchakli uchburchakda $r = \\frac{a + b - c}{2} = \\frac{${a} + ${b} - ${c}}{2} = ${fmt(rIn)}$.`,
              `В прямоугольном треугольнике $r = \\frac{a + b - c}{2} = \\frac{${a} + ${b} - ${c}}{2} = ${fmt(rIn)}$.`,
              `In a right triangle $r = \\frac{a + b - c}{2} = \\frac{${a} + ${b} - ${c}}{2} = ${fmt(rIn)}$.`,
            ),
            T(
              `Tekshiruv: $r = \\frac{S}{p} = \\frac{${(a * b) / 2}}{${(a + b + c) / 2}} = ${fmt(rIn)}$.`,
              `Проверка: $r = \\frac{S}{p} = \\frac{${(a * b) / 2}}{${(a + b + c) / 2}} = ${fmt(rIn)}$.`,
              `Check: $r = \\frac{S}{p} = \\frac{${(a * b) / 2}}{${(a + b + c) / 2}} = ${fmt(rIn)}$.`,
            ),
          ],
          hints: H(
            T(
              `To'g'ri burchakli uchburchakda $r = \\frac{a + b - c}{2}$ — uchala tomon kerak; avval ${legs ? 'gipotenuzani' : 'ikkinchi katetni'} toping.`,
              `В прямоугольном треугольнике $r = \\frac{a + b - c}{2}$ — нужны все три стороны; сначала найдите ${legs ? 'гипотенузу' : 'второй катет'}.`,
              `In a right triangle $r = \\frac{a + b - c}{2}$ — you need all three sides; first find the ${legs ? 'hypotenuse' : 'other leg'}.`,
            ),
            S(legs ? `$c = \\sqrt{${a}^2 + ${b}^2}$` : `$b = \\sqrt{${c}^2 - ${a}^2}$`),
            T(
              `Tomonlar $${a}$, $${b}$, $${c}$: $r = \\frac{${a} + ${b} - ${c}}{2}$.`,
              `Стороны $${a}$, $${b}$, $${c}$: $r = \\frac{${a} + ${b} - ${c}}{2}$.`,
              `The sides are $${a}$, $${b}$, $${c}$: $r = \\frac{${a} + ${b} - ${c}}{2}$.`,
            ),
          ),
          verify: `(S(${a}) + ${b} - sqrt(${a}**2 + ${b}**2))/2`,
        },
  );
}

/** Rhombus with a side and a diagonal: a) the other diagonal, b) the area (or the height). */
function rhombus(r: Rng, lv: Level): Draft {
  const [p, q, c] = swap(r, r.pick(lv === 'hard' ? TRIPLES5 : TRIPLES));
  const d1 = 2 * p;
  const d2 = 2 * q;
  const area = (d1 * d2) / 2;
  const h = area / c;
  const height = lv === 'hard';
  return pair(
    T(
      `Rombning tomoni $${c}$ ga, diagonallaridan biri $${d1}$ ga teng.`,
      `Сторона ромба равна $${c}$, одна из его диагоналей — $${d1}$.`,
      `The side of a rhombus is $${c}$ and one of its diagonals is $${d1}$.`,
    ),
    {
      ask: T(
        'Ikkinchi diagonalni toping.',
        'Найдите вторую диагональ.',
        'Find the other diagonal.',
      ),
      value: d2,
      steps: [
        T(
          `Diagonallar perpendikulyar va kesishish nuqtasida teng ikkiga bo'linadi: tomon $${c}$ va yarim diagonal $${p}$ to'g'ri burchakli uchburchak hosil qiladi.`,
          `Диагонали перпендикулярны и делятся точкой пересечения пополам: сторона $${c}$ и половина диагонали $${p}$ образуют прямоугольный треугольник.`,
          `The diagonals are perpendicular and bisect each other: the side $${c}$ and the half-diagonal $${p}$ form a right triangle.`,
        ),
        S(
          `$\\frac{d_2}{2} = \\sqrt{${c}^2 - ${p}^2} = \\sqrt{${c * c - p * p}} = ${q}$, $d_2 = ${d2}$`,
        ),
      ],
      hints: H(
        T(
          `Romb diagonallari perpendikulyar va teng ikkiga bo'linadi: tomon $${c}$ va $${d1}$ ning yarmi to'g'ri burchakli uchburchak hosil qiladi.`,
          `Диагонали ромба перпендикулярны и делятся пополам: сторона $${c}$ и половина $${d1}$ образуют прямоугольный треугольник.`,
          `The diagonals of a rhombus are perpendicular and bisect each other: the side $${c}$ and half of $${d1}$ form a right triangle.`,
        ),
        S(`$\\frac{d_2}{2} = \\sqrt{${c}^2 - ${p}^2}$`),
        S(`$\\frac{d_2}{2} = \\sqrt{${c * c - p * p}}$`),
      ),
      verify: `2*sqrt(${c}**2 - ${p}**2)`,
    },
    height
      ? {
          ask: T(
            'Rombning balandligini toping.',
            'Найдите высоту ромба.',
            'Find the height of the rhombus.',
          ),
          value: h,
          steps: [
            T(
              `${COND.uz}, diagonallar $${d1}$ va $${d2}$; yuz $S = \\frac{d_1d_2}{2} = \\frac{${d1}\\cdot ${d2}}{2} = ${area}$.`,
              `${COND.ru} диагонали $${d1}$ и $${d2}$; площадь $S = \\frac{d_1d_2}{2} = \\frac{${d1}\\cdot ${d2}}{2} = ${area}$.`,
              `${COND.en}, the diagonals are $${d1}$ and $${d2}$; the area is $S = \\frac{d_1d_2}{2} = \\frac{${d1}\\cdot ${d2}}{2} = ${area}$.`,
            ),
            T(
              `Romb — parallelogramm: $S = ah$, $h = \\frac{S}{a} = \\frac{${area}}{${c}} = ${fmt(h)}$.`,
              `Ромб — параллелограмм: $S = ah$, $h = \\frac{S}{a} = \\frac{${area}}{${c}} = ${fmt(h)}$.`,
              `A rhombus is a parallelogram: $S = ah$, $h = \\frac{S}{a} = \\frac{${area}}{${c}} = ${fmt(h)}$.`,
            ),
          ],
          hints: H(
            T(
              `Romb — parallelogramm: $S = ah$, bu yerda $a = ${c}$. Avval $S$ ni diagonallar orqali toping.`,
              `Ромб — параллелограмм: $S = ah$, где $a = ${c}$. Сначала найдите $S$ через диагонали.`,
              `A rhombus is a parallelogram: $S = ah$ with $a = ${c}$. First find $S$ from the diagonals.`,
            ),
            S(`$d_2 = 2\\sqrt{${c}^2 - ${p}^2}$, $S = \\frac{${d1}\\cdot d_2}{2}$`),
            S(`$d_2 = ${d2}$, $S = ${area}$, $h = \\frac{${area}}{${c}}$`),
          ),
          verify: `S(${d1})*2*sqrt(${c}**2 - ${p}**2)/(2*${c})`,
        }
      : {
          ask: T(
            'Rombning yuzini toping.',
            'Найдите площадь ромба.',
            'Find the area of the rhombus.',
          ),
          value: area,
          steps: [
            T(
              `${COND.uz}, ikkinchi diagonal $d_2 = 2\\sqrt{${c}^2 - ${p}^2} = ${d2}$.`,
              `${COND.ru} вторая диагональ $d_2 = 2\\sqrt{${c}^2 - ${p}^2} = ${d2}$.`,
              `${COND.en}, the other diagonal is $d_2 = 2\\sqrt{${c}^2 - ${p}^2} = ${d2}$.`,
            ),
            S(`$S = \\frac{d_1d_2}{2} = \\frac{${d1}\\cdot ${d2}}{2} = ${area}$`),
          ],
          hints: H(
            T(
              `Rombning yuzi $S = \\frac{d_1d_2}{2}$; $d_1 = ${d1}$ ma'lum, $d_2$ ni tomon $${c}$ orqali toping.`,
              `Площадь ромба $S = \\frac{d_1d_2}{2}$; $d_1 = ${d1}$ известна, $d_2$ найдите через сторону $${c}$.`,
              `The area of a rhombus is $S = \\frac{d_1d_2}{2}$; $d_1 = ${d1}$ is known, find $d_2$ from the side $${c}$.`,
            ),
            S(`$\\frac{d_2}{2} = \\sqrt{${c}^2 - ${p}^2}$`),
            S(`$d_2 = ${d2}$, $S = \\frac{${d1}\\cdot ${d2}}{2}$`),
          ),
          verify: `S(${d1})*2*sqrt(${c}**2 - ${p}**2)/2`,
        },
  );
}

/** Isosceles trapezoid: a) the height, b) the area. */
function trapezoid(r: Rng, lv: Level): Draft {
  const k = by(lv, 1, r.int(1, 2), r.int(1, 3));
  const [u0, h0, c0] = swap(r, r.pick(TRIPLES.slice(0, by(lv, 3, 6, 12))));
  const [u, h, c] = [u0 * k, h0 * k, c0 * k];
  const a = by(lv, r.int(2, 10), r.int(3, 16), r.int(5, 25));
  const b = a + 2 * u;
  const area = ((a + b) / 2) * h;
  return pair(
    T(
      `Teng yonli trapetsiyaning asoslari $${a}$ va $${b}$, yon tomoni $${c}$ ga teng.`,
      `Основания равнобедренной трапеции равны $${a}$ и $${b}$, боковая сторона — $${c}$.`,
      `An isosceles trapezoid has bases $${a}$ and $${b}$ and legs $${c}$.`,
    ),
    {
      ask: T(
        'Trapetsiyaning balandligini toping.',
        'Найдите высоту трапеции.',
        'Find the height of the trapezoid.',
      ),
      value: h,
      steps: [
        T(
          `Kichik asos uchlaridan balandliklar tushiramiz: katta asosdan har ikki tomonda $\\frac{${b} - ${a}}{2} = ${u}$ uzunlikdagi kesma ajraladi.`,
          `Опустим высоты из концов меньшего основания: от большего основания с каждой стороны отсекаются отрезки $\\frac{${b} - ${a}}{2} = ${u}$.`,
          `Drop heights from the ends of the shorter base: they cut off segments $\\frac{${b} - ${a}}{2} = ${u}$ on each side of the longer base.`,
        ),
        S(`$h = \\sqrt{${c}^2 - ${u}^2} = \\sqrt{${c * c - u * u}} = ${h}$`),
      ],
      hints: H(
        T(
          `$${a}$ asos uchlaridan balandliklar tushiring: ular $${b}$ asosning ikki chetidan teng kesmalar ajratadi.`,
          `Опустите высоты из концов основания $${a}$: они отсекают от основания $${b}$ два равных крайних отрезка.`,
          `Drop heights from the ends of the base $${a}$: they cut off two equal end segments of the base $${b}$.`,
        ),
        T(
          `Chetdagi kesma $\\frac{${b} - ${a}}{2} = ${u}$; u yon tomon $${c}$ va balandlik bilan to'g'ri burchakli uchburchak hosil qiladi.`,
          `Крайний отрезок $\\frac{${b} - ${a}}{2} = ${u}$; с боковой стороной $${c}$ и высотой он образует прямоугольный треугольник.`,
          `The end segment is $\\frac{${b} - ${a}}{2} = ${u}$; with the leg $${c}$ and the height it forms a right triangle.`,
        ),
        S(`$h = \\sqrt{${c}^2 - ${u}^2} = \\sqrt{${c * c - u * u}}$`),
      ),
      verify: `sqrt(${c}**2 - (S(${b} - ${a})/2)**2)`,
    },
    {
      ask: T(
        'Trapetsiyaning yuzini toping.',
        'Найдите площадь трапеции.',
        'Find the area of the trapezoid.',
      ),
      value: area,
      steps: [
        T(
          `${COND.uz}, balandlik $h = \\sqrt{${c}^2 - ${u}^2} = ${h}$.`,
          `${COND.ru} высота $h = \\sqrt{${c}^2 - ${u}^2} = ${h}$.`,
          `${COND.en}, the height is $h = \\sqrt{${c}^2 - ${u}^2} = ${h}$.`,
        ),
        S(`$S = \\frac{a + b}{2}\\cdot h = \\frac{${a} + ${b}}{2}\\cdot ${h} = ${fmt(area)}$`),
      ],
      hints: H(
        T(
          `$S = \\frac{a + b}{2}\\cdot h$: asoslar $${a}$ va $${b}$ ma'lum, balandlikni yon tomon $${c}$ orqali toping.`,
          `$S = \\frac{a + b}{2}\\cdot h$: основания $${a}$ и $${b}$ известны, высоту найдите через боковую сторону $${c}$.`,
          `$S = \\frac{a + b}{2}\\cdot h$: the bases $${a}$ and $${b}$ are known; get the height from the leg $${c}$.`,
        ),
        S(`$\\frac{${b} - ${a}}{2} = ${u}$, $h = \\sqrt{${c}^2 - ${u}^2}$`),
        T(
          `$h = ${h}$, $S = \\frac{${a} + ${b}}{2}\\cdot ${h}$.`,
          `$h = ${h}$, $S = \\frac{${a} + ${b}}{2}\\cdot ${h}$.`,
          `$h = ${h}$, $S = \\frac{${a} + ${b}}{2}\\cdot ${h}$.`,
        ),
      ),
      verify: `S(${a} + ${b})/2*sqrt(${c}**2 - (S(${b} - ${a})/2)**2)`,
    },
  );
}

/** Boat on a river: a) its own speed, b) the speed of the current. */
function boatRiver(r: Rng, lv: Level): Draft {
  for (;;) {
    const u = by(lv, r.int(1, 3), r.int(1, 5), r.int(2, 6));
    const v = u + by(lv, r.int(4, 12), r.int(5, 18), r.int(8, 24));
    const L0 = ((v + u) * (v - u)) / gcdN(v + u, v - u);
    const D = L0 * by(lv, 1, r.int(1, 2), r.int(1, 3));
    const t1 = D / (v + u);
    const t2 = D / (v - u);
    if (D > 400 || t2 > 15) continue;
    const cond = T(
      `Motorli qayiq daryo oqimi bo'yicha $${D}$ km masofani $${t1}$ soatda, oqimga qarshi esa shu masofani $${t2}$ soatda bosib o'tdi.`,
      `Моторная лодка прошла $${D}$ км по течению реки за $${t1}$ ч, а то же расстояние против течения — за $${t2}$ ч.`,
      `A motorboat covers $${D}$ km downstream in $${t1}$ h and the same distance upstream in $${t2}$ h.`,
    );
    const speeds = T(
      `Oqim bo'yicha tezlik: $v + u = \\frac{${D}}{${t1}} = ${v + u}$ km/soat; oqimga qarshi: $v - u = \\frac{${D}}{${t2}} = ${v - u}$ km/soat.`,
      `Скорость по течению: $v + u = \\frac{${D}}{${t1}} = ${v + u}$ км/ч; против течения: $v - u = \\frac{${D}}{${t2}} = ${v - u}$ км/ч.`,
      `Downstream speed: $v + u = \\frac{${D}}{${t1}} = ${v + u}$ km/h; upstream: $v - u = \\frac{${D}}{${t2}} = ${v - u}$ km/h.`,
    );
    const sys = `[Eq((p + q)*${t1}, ${D}), Eq((p - q)*${t2}, ${D})], [p, q]`;
    return pair(
      cond,
      {
        ask: T(
          "Qayiqning turg'un suvdagi tezligini (km/soat) toping.",
          'Найдите собственную скорость лодки (км/ч).',
          'Find the speed of the boat in still water (km/h).',
        ),
        value: v,
        steps: [
          T(
            `$v$ — qayiqning o'z tezligi, $u$ — oqim tezligi.`,
            `$v$ — собственная скорость лодки, $u$ — скорость течения.`,
            `Let $v$ be the boat's own speed and $u$ the speed of the current.`,
          ),
          speeds,
          S(`$v = \\frac{${v + u} + ${v - u}}{2} = ${v}$`),
        ],
        hints: H(
          T(
            `Oqim bo'yicha tezliklar qo'shiladi: $v + u = \\frac{${D}}{${t1}}$; oqimga qarshi: $v - u = \\frac{${D}}{${t2}}$.`,
            `По течению скорости складываются: $v + u = \\frac{${D}}{${t1}}$; против течения: $v - u = \\frac{${D}}{${t2}}$.`,
            `Downstream the speeds add: $v + u = \\frac{${D}}{${t1}}$; upstream $v - u = \\frac{${D}}{${t2}}$.`,
          ),
          S(`$v + u = ${v + u}$, $v - u = ${v - u}$`),
          T(
            `Tenglamalarni qo'shing: $2v = ${v + u} + ${v - u}$.`,
            `Сложите уравнения: $2v = ${v + u} + ${v - u}$.`,
            `Add the two equations: $2v = ${v + u} + ${v - u}$.`,
          ),
        ),
        verify: `solve(${sys})[p]`,
      },
      {
        ask: T(
          'Daryo oqimining tezligini (km/soat) toping.',
          'Найдите скорость течения реки (км/ч).',
          'Find the speed of the current (km/h).',
        ),
        value: u,
        steps: [
          T(
            `${COND.uz}: $v + u = \\frac{${D}}{${t1}} = ${v + u}$, $v - u = \\frac{${D}}{${t2}} = ${v - u}$ (km/soat).`,
            `${COND.ru}: $v + u = \\frac{${D}}{${t1}} = ${v + u}$, $v - u = \\frac{${D}}{${t2}} = ${v - u}$ (км/ч).`,
            `${COND.en}: $v + u = \\frac{${D}}{${t1}} = ${v + u}$, $v - u = \\frac{${D}}{${t2}} = ${v - u}$ (km/h).`,
          ),
          S(`$u = \\frac{${v + u} - ${v - u}}{2} = ${u}$`),
        ],
        hints: H(
          T(
            `Ikkala tezlikni toping: oqim bo'yicha $\\frac{${D}}{${t1}}$, oqimga qarshi $\\frac{${D}}{${t2}}$ km/soat.`,
            `Найдите обе скорости: по течению $\\frac{${D}}{${t1}}$, против течения $\\frac{${D}}{${t2}}$ км/ч.`,
            `Find both speeds: downstream $\\frac{${D}}{${t1}}$ km/h, upstream $\\frac{${D}}{${t2}}$ km/h.`,
          ),
          T(
            `$v + u = ${v + u}$, $v - u = ${v - u}$; ularning ayirmasi $2u$ ga teng.`,
            `$v + u = ${v + u}$, $v - u = ${v - u}$; их разность равна $2u$.`,
            `$v + u = ${v + u}$, $v - u = ${v - u}$; their difference is $2u$.`,
          ),
          S(`$2u = ${v + u} - ${v - u}$`),
        ),
        verify: `solve(${sys})[q]`,
      },
    );
  }
}

/** Two alloys: a) the mass of copper, b) its percentage in the new alloy. */
function alloy(r: Rng, lv: Level): Draft {
  for (;;) {
    const m1 = by(lv, r.int(2, 10), r.int(2, 20), r.int(3, 30));
    const m2 = by(lv, r.int(2, 10), r.int(2, 20), r.int(3, 30));
    const p1 = 5 * r.int(2, 15);
    const p2 = 5 * r.int(2, 15);
    if (p1 === p2) continue;
    const cu = (m1 * p1 + m2 * p2) / 100;
    const P = (m1 * p1 + m2 * p2) / (m1 + m2);
    if (!Number.isInteger(P)) continue;
    return pair(
      T(
        `Tarkibida ${p1}% mis bo'lgan $${m1}$ kg qotishma tarkibida ${p2}% mis bo'lgan $${m2}$ kg qotishma bilan birga eritildi.`,
        `Сплав массой $${m1}$ кг, содержащий ${p1}% меди, сплавили со сплавом массой $${m2}$ кг, содержащим ${p2}% меди.`,
        `An alloy of $${m1}$ kg containing ${p1}% copper was melted together with an alloy of $${m2}$ kg containing ${p2}% copper.`,
      ),
      {
        ask: T(
          "Hosil bo'lgan qotishmada necha kilogramm mis bor?",
          'Сколько килограммов меди в полученном сплаве?',
          'How many kilograms of copper does the new alloy contain?',
        ),
        value: cu,
        steps: [
          S(
            `$${m1}\\cdot ${fmt(p1 / 100)} = ${fmt((m1 * p1) / 100)}$, $${m2}\\cdot ${fmt(p2 / 100)} = ${fmt((m2 * p2) / 100)}$`,
          ),
          T(
            `Jami mis: $${fmt((m1 * p1) / 100)} + ${fmt((m2 * p2) / 100)} = ${fmt(cu)}$ kg.`,
            `Всего меди: $${fmt((m1 * p1) / 100)} + ${fmt((m2 * p2) / 100)} = ${fmt(cu)}$ кг.`,
            `Copper in total: $${fmt((m1 * p1) / 100)} + ${fmt((m2 * p2) / 100)} = ${fmt(cu)}$ kg.`,
          ),
        ],
        hints: H(
          T(
            `Har bir qotishmadagi misni alohida toping: $${m1}$ kg ning ${p1}% i va $${m2}$ kg ning ${p2}% i.`,
            `Найдите медь в каждом сплаве отдельно: ${p1}% от $${m1}$ кг и ${p2}% от $${m2}$ кг.`,
            `Find the copper in each alloy separately: ${p1}% of $${m1}$ kg and ${p2}% of $${m2}$ kg.`,
          ),
          S(`$${m1}\\cdot ${fmt(p1 / 100)}$, $${m2}\\cdot ${fmt(p2 / 100)}$`),
          T(
            `Birinchisida $${fmt((m1 * p1) / 100)}$ kg, ikkinchisida $${fmt((m2 * p2) / 100)}$ kg — qo'shing.`,
            `В первом $${fmt((m1 * p1) / 100)}$ кг, во втором $${fmt((m2 * p2) / 100)}$ кг — сложите.`,
            `The first has $${fmt((m1 * p1) / 100)}$ kg, the second $${fmt((m2 * p2) / 100)}$ kg — add them.`,
          ),
        ),
        verify: `Rational(${m1 * p1 + m2 * p2}, 100)`,
      },
      {
        ask: T(
          "Hosil bo'lgan qotishmada mis necha foizni tashkil etadi?",
          'Сколько процентов меди содержит полученный сплав?',
          'What percentage of the new alloy is copper?',
        ),
        value: P,
        steps: [
          T(
            `${COND.uz}, mis massasi $${fmt((m1 * p1) / 100)} + ${fmt((m2 * p2) / 100)} = ${fmt(cu)}$ kg, qotishma massasi $${m1} + ${m2} = ${m1 + m2}$ kg.`,
            `${COND.ru} масса меди $${fmt((m1 * p1) / 100)} + ${fmt((m2 * p2) / 100)} = ${fmt(cu)}$ кг, масса сплава $${m1} + ${m2} = ${m1 + m2}$ кг.`,
            `${COND.en}, the copper weighs $${fmt((m1 * p1) / 100)} + ${fmt((m2 * p2) / 100)} = ${fmt(cu)}$ kg and the alloy $${m1} + ${m2} = ${m1 + m2}$ kg.`,
          ),
          S(`$\\frac{${fmt(cu)}}{${m1 + m2}}\\cdot 100\\% = ${P}\\%$`),
        ],
        hints: H(
          T(
            `Foizlar (${p1}% va ${p2}%) qo'shilmaydi, massalar qo'shiladi: mis massasini yangi qotishma massasiga bo'ling.`,
            `Проценты (${p1}% и ${p2}%) не складываются, складываются массы: разделите массу меди на массу нового сплава.`,
            `The percentages (${p1}% and ${p2}%) do not add, the masses do: divide the copper mass by the new alloy's mass.`,
          ),
          T(
            `Mis: $${m1}\\cdot ${fmt(p1 / 100)} + ${m2}\\cdot ${fmt(p2 / 100)}$ kg; qotishma: $${m1} + ${m2}$ kg.`,
            `Медь: $${m1}\\cdot ${fmt(p1 / 100)} + ${m2}\\cdot ${fmt(p2 / 100)}$ кг; сплав: $${m1} + ${m2}$ кг.`,
            `Copper: $${m1}\\cdot ${fmt(p1 / 100)} + ${m2}\\cdot ${fmt(p2 / 100)}$ kg; alloy: $${m1} + ${m2}$ kg.`,
          ),
          S(`$\\frac{${fmt(cu)}}{${m1 + m2}}\\cdot 100\\%$`),
        ),
        verify: `S(${m1 * p1 + m2 * p2})/(${m1} + ${m2})`,
      },
    );
  }
}

/** Arithmetic progression from two terms: a) the difference, b) a sum. */
function arithProg(r: Rng, lv: Level): Draft {
  for (;;) {
    const d = by(lv, r.int(2, 6), r.nz(-7, 7), r.nz(-9, 9));
    const a1 = r.int(-15, 20);
    const m = by(lv, 1, r.int(2, 5), r.int(3, 7));
    const n = m + by(lv, r.int(3, 8), r.int(3, 9), r.int(4, 11));
    const k = by(lv, r.int(6, 12), r.int(8, 15), r.int(10, 25));
    if (Math.abs(d) === 1 && lv === 'hard') continue;
    const am = a1 + (m - 1) * d;
    const an = a1 + (n - 1) * d;
    const Sk = ((2 * a1 + (k - 1) * d) * k) / 2;
    const sys = `[Eq(a + ${m - 1}*d, ${am}), Eq(a + ${n - 1}*d, ${an})], [a, d]`;
    return pair(
      T(
        `Arifmetik progressiyada $a_{${m}} = ${am}$ va $a_{${n}} = ${an}$.`,
        `В арифметической прогрессии $a_{${m}} = ${am}$ и $a_{${n}} = ${an}$.`,
        `In an arithmetic progression $a_{${m}} = ${am}$ and $a_{${n}} = ${an}$.`,
      ),
      {
        ask: T(
          'Progressiyaning ayirmasini toping.',
          'Найдите разность прогрессии.',
          'Find the common difference.',
        ),
        value: d,
        steps: [
          S(`$a_{${n}} - a_{${m}} = ${n - m}d$`),
          S(`$d = \\frac{${an} - ${pN(am)}}{${n - m}} = \\frac{${an - am}}{${n - m}} = ${d}$`),
        ],
        hints: H(
          T(
            `$a_{${m}}$ dan $a_{${n}}$ gacha $d$ $${n - m}$ marta qo'shiladi.`,
            `От $a_{${m}}$ до $a_{${n}}$ разность $d$ прибавляется $${n - m}$ раз.`,
            `From $a_{${m}}$ to $a_{${n}}$ the difference $d$ is added $${n - m}$ times.`,
          ),
          S(`$a_{${n}} - a_{${m}} = ${n - m}d$, $${an} - ${pN(am)} = ${n - m}d$`),
          S(`$${n - m}d = ${an - am}$`),
        ),
        verify: `solve(${sys})[d]`,
      },
      {
        ask: T(
          `Progressiyaning dastlabki $${k}$ ta hadi yig'indisini toping.`,
          `Найдите сумму первых $${k}$ членов прогрессии.`,
          `Find the sum of the first $${k}$ terms.`,
        ),
        value: Sk,
        steps: [
          T(
            `${COND.uz}, $d = \\frac{${an} - ${pN(am)}}{${n - m}} = ${d}$.`,
            `${COND.ru} $d = \\frac{${an} - ${pN(am)}}{${n - m}} = ${d}$.`,
            `${COND.en}, $d = \\frac{${an} - ${pN(am)}}{${n - m}} = ${d}$.`,
          ),
          ...(m === 1
            ? []
            : [
                S(`$a_1 = a_{${m}} - ${cv(m - 1, 'd')} = ${am} - ${m - 1}\\cdot ${pN(d)} = ${a1}$`),
              ]),
          S(
            `$S_{${k}} = \\frac{2a_1 + ${k - 1}d}{2}\\cdot ${k} = \\frac{${poly([2 * a1, ''], [(k - 1) * d, ''])}}{2}\\cdot ${k} = ${Sk}$`,
          ),
        ],
        hints: H(
          T(
            `$S_{${k}} = \\frac{2a_1 + ${k - 1}d}{2}\\cdot ${k}$ — buning uchun $a_{${m}}$ va $a_{${n}}$ dan $a_1$ va $d$ ni toping.`,
            `$S_{${k}} = \\frac{2a_1 + ${k - 1}d}{2}\\cdot ${k}$ — для этого найдите $a_1$ и $d$ по $a_{${m}}$ и $a_{${n}}$.`,
            `$S_{${k}} = \\frac{2a_1 + ${k - 1}d}{2}\\cdot ${k}$ — for this find $a_1$ and $d$ from $a_{${m}}$ and $a_{${n}}$.`,
          ),
          S(
            m === 1
              ? `$d = \\frac{${an} - ${pN(am)}}{${n - m}}$, $a_1 = ${a1}$`
              : `$d = \\frac{${an} - ${pN(am)}}{${n - m}}$, $a_1 = a_{${m}} - ${cv(m - 1, 'd')}$`,
          ),
          S(
            `$a_1 = ${a1}$, $d = ${d}$: $S_{${k}} = \\frac{${subst([2, `\\cdot ${pN(a1)}`], [k - 1, `\\cdot ${pN(d)}`])}}{2}\\cdot ${k}$`,
          ),
        ),
        verify: `(lambda s: (2*s[a] + ${k - 1}*s[d])*${k}/S(2))(solve(${sys}))`,
      },
    );
  }
}

/** Geometric progression from two terms: a) the ratio, b) a sum. */
function geomProg(r: Rng, lv: Level): Draft {
  const q = by(lv, r.pick([2, 3]), r.pick([2, 3, -2]), r.pick([-2, -3, 2, 3]));
  const b1 = by(lv, r.int(1, 5), r.int(1, 6), r.nz(-5, 6));
  const m = r.int(1, 3);
  const n = m + 2;
  const k = by(lv, r.int(4, 5), r.int(4, 6), r.int(5, 7));
  const bm = b1 * q ** (m - 1);
  const bn = b1 * q ** (n - 1);
  const Sk = (b1 * (q ** k - 1)) / (q - 1);
  const sign = q > 0 ? 'q > 0' : 'q < 0';
  const qPy = `${q > 0 ? 'Max' : 'Min'}(*solve(Eq(t**2, Rational(${bn}, ${bm})), t))`;
  return pair(
    T(
      `Geometrik progressiyada $b_{${m}} = ${bm}$, $b_{${n}} = ${bn}$ va $${sign}$.`,
      `В геометрической прогрессии $b_{${m}} = ${bm}$, $b_{${n}} = ${bn}$ и $${sign}$.`,
      `In a geometric progression $b_{${m}} = ${bm}$, $b_{${n}} = ${bn}$ and $${sign}$.`,
    ),
    {
      ask: T(
        'Progressiyaning maxrajini toping.',
        'Найдите знаменатель прогрессии.',
        'Find the common ratio.',
      ),
      value: q,
      steps: [
        S(`$q^2 = \\frac{b_{${n}}}{b_{${m}}} = \\frac{${bn}}{${bm}} = ${q * q}$`),
        T(
          `$q = \\pm ${Math.abs(q)}$; shartga ko'ra $${sign}$, demak $q = ${q}$.`,
          `$q = \\pm ${Math.abs(q)}$; по условию $${sign}$, значит $q = ${q}$.`,
          `$q = \\pm ${Math.abs(q)}$; since $${sign}$, $q = ${q}$.`,
        ),
      ],
      hints: H(
        T(
          `$b_{${n}}$ hadi $b_{${m}}$ dan ikki qadam keyin: $b_{${n}} = b_{${m}}\\cdot q^2$.`,
          `Член $b_{${n}}$ на два шага дальше $b_{${m}}$: $b_{${n}} = b_{${m}}\\cdot q^2$.`,
          `$b_{${n}}$ is two steps after $b_{${m}}$: $b_{${n}} = b_{${m}}\\cdot q^2$.`,
        ),
        S(`$q^2 = \\frac{${bn}}{${bm}}$`),
        T(
          `$q^2 = ${q * q}$; ikki ildizdan $${sign}$ shartiga mosini oling.`,
          `$q^2 = ${q * q}$; из двух корней возьмите тот, что удовлетворяет $${sign}$.`,
          `$q^2 = ${q * q}$; of the two roots take the one with $${sign}$.`,
        ),
      ),
      verify: qPy,
    },
    {
      ask: T(
        `Progressiyaning dastlabki $${k}$ ta hadi yig'indisini toping.`,
        `Найдите сумму первых $${k}$ членов прогрессии.`,
        `Find the sum of the first $${k}$ terms.`,
      ),
      value: Sk,
      steps: [
        T(
          `${COND.uz}, $q^2 = \\frac{${bn}}{${bm}} = ${q * q}$ va $${sign}$, ya'ni $q = ${q}$.`,
          `${COND.ru} $q^2 = \\frac{${bn}}{${bm}} = ${q * q}$ и $${sign}$, т. е. $q = ${q}$.`,
          `${COND.en}, $q^2 = \\frac{${bn}}{${bm}} = ${q * q}$ and $${sign}$, so $q = ${q}$.`,
        ),
        ...(m === 1
          ? []
          : [
              S(
                `$b_1 = \\frac{b_{${m}}}{${m === 2 ? 'q' : `q^{${m - 1}}`}} = \\frac{${bm}}{${pN(q ** (m - 1))}} = ${b1}$`,
              ),
            ]),
        S(
          `$S_{${k}} = \\frac{b_1(q^{${k}} - 1)}{q - 1} = \\frac{${pN(b1)}\\cdot (${pN(q)}^{${k}} - 1)}{${q} - 1} = \\frac{${pN(b1)}\\cdot ${pN(q ** k - 1)}}{${q - 1}} = ${Sk}$`,
        ),
      ],
      hints: H(
        T(
          `$S_{${k}} = \\frac{b_1(q^{${k}} - 1)}{q - 1}$ — avval $b_{${m}}$ va $b_{${n}}$ dan $q$ ($${sign}$) va $b_1$ ni toping.`,
          `$S_{${k}} = \\frac{b_1(q^{${k}} - 1)}{q - 1}$ — сначала по $b_{${m}}$ и $b_{${n}}$ найдите $q$ ($${sign}$) и $b_1$.`,
          `$S_{${k}} = \\frac{b_1(q^{${k}} - 1)}{q - 1}$ — first find $q$ ($${sign}$) and $b_1$ from $b_{${m}}$ and $b_{${n}}$.`,
        ),
        S(
          m === 1
            ? `$q^2 = \\frac{${bn}}{${bm}}$, $b_1 = ${b1}$`
            : `$q^2 = \\frac{${bn}}{${bm}}$, $b_1 = \\frac{b_{${m}}}{${m === 2 ? 'q' : `q^{${m - 1}}`}}$`,
        ),
        S(
          `$q = ${q}$, $b_1 = ${b1}$: $S_{${k}} = \\frac{${pN(b1)}\\cdot (${pN(q)}^{${k}} - 1)}{${q} - 1}$`,
        ),
      ),
      verify: `(lambda w: Rational(${bm}, 1)/w**${m - 1}*(w**${k} - 1)/(w - 1))(${qPy})`,
    },
  );
}

/** Drawing balls: a) the number of ways, b) a probability. */
function balls(r: Rng, lv: Level): Draft {
  const red = by(lv, r.int(3, 7), r.int(3, 8), r.int(4, 9));
  const white = by(lv, r.int(2, 6), r.int(3, 8), r.int(3, 9));
  const n = red + white;
  const three = lv === 'hard';
  const kk = three ? 3 : 2;
  const total = C(n, kk);
  const diff = lv === 'medium';
  const fav = three ? C(red, 3) : diff ? red * white : C(red, 2);
  const g = gcdN(fav, total);
  const ans = fracPlain(fav, total);
  const fr = total / g === 1 ? String(fav / g) : `\\frac{${fav / g}}{${total / g}}`;
  const event = three
    ? T("uchala shar qizil bo'lishi", 'все три шара красные', 'all three balls are red')
    : diff
      ? T(
          "sharlar har xil rangda bo'lishi",
          'шары разного цвета',
          'the balls are of different colours',
        )
      : T("ikkala shar qizil bo'lishi", 'оба шара красные', 'both balls are red');
  const ways = three
    ? S(`$C_{${n}}^3 = \\frac{${n}\\cdot ${n - 1}\\cdot ${n - 2}}{6} = ${total}$`)
    : S(`$C_{${n}}^2 = \\frac{${n}\\cdot ${n - 1}}{2} = ${total}$`);
  const favSt = three
    ? S(`$C_{${red}}^3 = \\frac{${red}\\cdot ${red - 1}\\cdot ${red - 2}}{6} = ${fav}$`)
    : diff
      ? S(`$${red}\\cdot ${white} = ${fav}$`)
      : S(`$C_{${red}}^2 = \\frac{${red}\\cdot ${red - 1}}{2} = ${fav}$`);
  return pair(
    T(
      `Qutida $${red}$ ta qizil va $${white}$ ta oq shar bor. Qutidan tavakkaliga $${kk}$ ta shar olinadi.`,
      `В коробке $${red}$ красных и $${white}$ белых шаров. Из коробки наугад вынимают $${kk}$ шара.`,
      `A box contains $${red}$ red and $${white}$ white balls. $${kk}$ balls are drawn at random.`,
    ),
    {
      ask: T(
        `$${kk}$ ta sharni necha usul bilan olish mumkin?`,
        `Сколькими способами можно вынуть $${kk}$ шара?`,
        `In how many ways can the $${kk}$ balls be drawn?`,
      ),
      value: total,
      steps: [
        T(
          `Jami $${n}$ ta shar; tartib muhim emas — guruhlashlar soni.`,
          `Всего $${n}$ шаров; порядок не важен — число сочетаний.`,
          `There are $${n}$ balls; order does not matter — count combinations.`,
        ),
        ways,
      ],
      hints: H(
        T(
          `Tartib muhim emas: $${red} + ${white}$ ta shardan $${kk}$ tasini tanlash — guruhlashlar soni.`,
          `Порядок не важен: выбрать $${kk}$ шара из $${red} + ${white}$ — число сочетаний.`,
          `Order does not matter: choosing $${kk}$ of the $${red} + ${white}$ balls is a number of combinations.`,
        ),
        S(`$C_{${n}}^{${kk}} = \\frac{${n}!}{${kk}!\\cdot ${n - kk}!}$`),
        S(
          three
            ? `$C_{${n}}^3 = \\frac{${n}\\cdot ${n - 1}\\cdot ${n - 2}}{6}$`
            : `$C_{${n}}^2 = \\frac{${n}\\cdot ${n - 1}}{2}$`,
        ),
      ),
      verify: three ? `S(${n})*${n - 1}*${n - 2}/6` : `S(${n})*${n - 1}/2`,
    },
    {
      ask: T(
        `${event.uz.charAt(0).toUpperCase()}${event.uz.slice(1)} ehtimolini toping.`,
        `Найдите вероятность того, что ${event.ru}.`,
        `Find the probability that ${event.en}.`,
      ),
      value: fav / total,
      answer: ans,
      steps: [
        T(
          `${COND.uz}, barcha teng imkoniyatli natijalar soni ${ways.uz}.`,
          `${COND.ru} число всех равновозможных исходов ${ways.ru}.`,
          `${COND.en}, the number of equally likely outcomes is ${ways.en}.`,
        ),
        T(
          `Qulay natijalar: ${favSt.uz}.`,
          `Благоприятные исходы: ${favSt.ru}.`,
          `Favourable outcomes: ${favSt.en}.`,
        ),
        S(`$P = \\frac{${fav}}{${total}} = ${fr}$`),
      ],
      hints: H(
        T(
          `$P = \\frac{m}{n}$: $n$ — $${n}$ ta shardan $${kk}$ tasini tanlashlar soni, $m$ — ${three ? '$3$ ta qizilni tanlashlar' : diff ? 'bitta qizil va bitta oqni tanlashlar' : '$2$ ta qizilni tanlashlar'} soni.`,
          `$P = \\frac{m}{n}$: $n$ — число способов выбрать $${kk}$ шара из $${n}$, $m$ — число способов выбрать ${three ? '$3$ красных' : diff ? 'один красный и один белый' : '$2$ красных'}.`,
          `$P = \\frac{m}{n}$: $n$ is the number of ways to choose $${kk}$ of the $${n}$ balls, $m$ the number of ways to choose ${three ? '$3$ red ones' : diff ? 'one red and one white' : '$2$ red ones'}.`,
        ),
        T(
          `$n = C_{${n}}^{${kk}} = ${total}$; $m = ${three ? `C_{${red}}^3` : diff ? `${red}\\cdot ${white}` : `C_{${red}}^2`}$.`,
          `$n = C_{${n}}^{${kk}} = ${total}$; $m = ${three ? `C_{${red}}^3` : diff ? `${red}\\cdot ${white}` : `C_{${red}}^2`}$.`,
          `$n = C_{${n}}^{${kk}} = ${total}$; $m = ${three ? `C_{${red}}^3` : diff ? `${red}\\cdot ${white}` : `C_{${red}}^2`}$.`,
        ),
        S(`$m = ${fav}$, $P = \\frac{${fav}}{${total}}$`),
      ),
      verify: three
        ? `Rational(${red * (red - 1) * (red - 2)}, ${n * (n - 1) * (n - 2)})`
        : diff
          ? `Rational(${2 * red * white}, ${n * (n - 1)})`
          : `Rational(${red * (red - 1)}, ${n * (n - 1)})`,
    },
  );
}

// ───────────────────────────── grades 10–11 ─────────────────────────────

/** a^{2x} − B·a^x + C = 0: a) the larger root, b) the product of the roots. */
function expEq(r: Rng, lv: Level): Draft {
  for (;;) {
    const a = r.pick([2, 3]);
    const m = r.int(1, a === 2 ? 4 : 2);
    const n = m + r.int(1, a === 2 ? 3 : 2);
    const B = a ** m + a ** n;
    const Cc = a ** (m + n);
    if (Cc > 2000) continue;
    const sq = by(lv, `${a}^{2x}`, `${a * a}^x`, `${a * a}^x`);
    const hard = lv === 'hard';
    // hard: the equation is written as a^{2x} + C = B·a^x
    const eq = hard ? `${sq} + ${Cc} = ${B}\\cdot ${a}^x` : `${sq} - ${B}\\cdot ${a}^x + ${Cc} = 0`;
    const sol = `[log(v, ${a}) for v in solve(t**2 - ${B}*t + ${Cc}, t)]`;
    const sub = T(
      `$t = ${a}^x > 0$ belgilaymiz: $t^2 - ${B}t + ${Cc} = 0$, $t_1 = ${a ** m}$, $t_2 = ${a ** n}$.`,
      `Обозначим $t = ${a}^x > 0$: $t^2 - ${B}t + ${Cc} = 0$, $t_1 = ${a ** m}$, $t_2 = ${a ** n}$.`,
      `Let $t = ${a}^x > 0$: $t^2 - ${B}t + ${Cc} = 0$, $t_1 = ${a ** m}$, $t_2 = ${a ** n}$.`,
    );
    const back = S(
      `$${a}^x = ${a ** m} \\Rightarrow x = ${m}$; $${a}^x = ${a ** n} \\Rightarrow x = ${n}$`,
    );
    return pair(
      T(`$${eq}$ tenglama berilgan.`, `Дано уравнение $${eq}$.`, `Consider the equation $${eq}$.`),
      {
        ask: T(
          'Tenglamaning katta ildizini toping.',
          'Найдите больший корень уравнения.',
          'Find the larger root of the equation.',
        ),
        value: n,
        steps: [...(lv === 'easy' ? [] : [S(`$${sq} = (${a}^x)^2$`)]), sub, back],
        hints: H(
          T(
            `$t = ${a}^x > 0$ almashtirish qiling: $${sq} = t^2$.`,
            `Сделайте замену $t = ${a}^x > 0$: $${sq} = t^2$.`,
            `Substitute $t = ${a}^x > 0$: $${sq} = t^2$.`,
          ),
          T(
            `$t^2 - ${B}t + ${Cc} = 0$ — ildizlari ko'paytmasi $${Cc}$, yig'indisi $${B}$.`,
            `$t^2 - ${B}t + ${Cc} = 0$ — произведение корней $${Cc}$, сумма $${B}$.`,
            `$t^2 - ${B}t + ${Cc} = 0$ — the roots multiply to $${Cc}$ and add to $${B}$.`,
          ),
          T(
            `$t_1 = ${a ** m}$, $t_2 = ${a ** n}$; ularni $${a}$ ning darajasi sifatida yozing.`,
            `$t_1 = ${a ** m}$, $t_2 = ${a ** n}$; запишите их как степени $${a}$.`,
            `$t_1 = ${a ** m}$, $t_2 = ${a ** n}$; write them as powers of $${a}$.`,
          ),
        ),
        verify: `Max(*${sol})`,
      },
      {
        ask: T(
          "Tenglama ildizlarining ko'paytmasini toping.",
          'Найдите произведение корней уравнения.',
          'Find the product of the roots of the equation.',
        ),
        value: m * n,
        steps: [
          T(
            `${COND.uz}, $t = ${a}^x$ almashtirish $t^2 - ${B}t + ${Cc} = 0$ ni beradi: $t_1 = ${a ** m}$, $t_2 = ${a ** n}$.`,
            `${COND.ru} замена $t = ${a}^x$ даёт $t^2 - ${B}t + ${Cc} = 0$: $t_1 = ${a ** m}$, $t_2 = ${a ** n}$.`,
            `${COND.en}, the substitution $t = ${a}^x$ gives $t^2 - ${B}t + ${Cc} = 0$: $t_1 = ${a ** m}$, $t_2 = ${a ** n}$.`,
          ),
          back,
          S(`$x_1x_2 = ${m}\\cdot ${n} = ${m * n}$`),
        ],
        hints: H(
          T(
            `$t = ${a}^x$ almashtirish $t^2 - ${B}t + ${Cc} = 0$ ni beradi. Diqqat: $x_1x_2$ kerak, $t_1t_2$ emas.`,
            `Замена $t = ${a}^x$ даёт $t^2 - ${B}t + ${Cc} = 0$. Внимание: нужно $x_1x_2$, а не $t_1t_2$.`,
            `The substitution $t = ${a}^x$ gives $t^2 - ${B}t + ${Cc} = 0$. Careful: you need $x_1x_2$, not $t_1t_2$.`,
          ),
          T(
            `Ko'paytuvchilarga ajrating: $(t - ${a ** m})(t - ${a ** n}) = 0$.`,
            `Разложите: $(t - ${a ** m})(t - ${a ** n}) = 0$.`,
            `Factor: $(t - ${a ** m})(t - ${a ** n}) = 0$.`,
          ),
          S(`$${a}^x = ${a ** m}$, $${a}^x = ${a ** n}$: $x_1 = ${m}$, $x_2 = ${n}$`),
        ),
        verify: `(lambda u: u[0]*u[1])(${sol})`,
      },
    );
  }
}

/** log_a(x − p) + log_a(x − q) = n: a) the root, b) log_a(x₀ − p) − log_a(x₀ − q). */
function logEq(r: Rng, lv: Level): Draft {
  for (;;) {
    const a = by(lv, 2, r.pick([2, 3]), r.pick([2, 3]));
    const u = r.int(0, a === 2 ? 5 : 3);
    const w = r.int(0, a === 2 ? 5 : 3);
    if (u === w) continue;
    const x0 = r.int(-6, 15);
    const p = x0 - a ** u;
    const q = x0 - a ** w;
    if (p === 0 || q === 0) continue;
    const N = u + w;
    if (N === 0) continue;
    const f1 = poly([1, 'x'], [-p, '']);
    const f2 = poly([1, 'x'], [-q, '']);
    const lg = `\\log_{${a}}`;
    const eq = `${lg}(${f1}) + ${lg}(${f2}) = ${N}`;
    const other = p + q - x0;
    const big = Math.max(p, q);
    const root = `[v for v in solve((x ${sN(-p)})*(x ${sN(-q)}) - ${a ** N}, x) if v > ${big}][0]`;
    const expr = `${lg}(${poly([1, 'x_0'], [-p, ''])}) - ${lg}(${poly([1, 'x_0'], [-q, ''])})`;
    const qa = quad(1, -(p + q), p * q - a ** N);
    return pair(
      T(`$${eq}$ tenglama berilgan.`, `Дано уравнение $${eq}$.`, `Consider the equation $${eq}$.`),
      {
        ask: T(
          'Tenglamaning ildizini toping (ildiz bitta).',
          'Найдите корень уравнения (он единственный).',
          'Find the root of the equation (it is unique).',
        ),
        value: x0,
        steps: [
          T(
            `Aniqlanish sohasi: $x > ${p}$ va $x > ${q}$, ya'ni $x > ${big}$.`,
            `Область определения: $x > ${p}$ и $x > ${q}$, т. е. $x > ${big}$.`,
            `Domain: $x > ${p}$ and $x > ${q}$, i.e. $x > ${big}$.`,
          ),
          S(`$(${f1})(${f2}) = ${a}^{${N}} = ${a ** N}$, $${qa} = 0$`),
          T(
            `Ildizlar: $${x0}$ va $${other}$; $${other} \\le ${big}$ — sohaga kirmaydi. Javob: $x_0 = ${x0}$.`,
            `Корни: $${x0}$ и $${other}$; $${other} \\le ${big}$ — не входит в ОДЗ. Ответ: $x_0 = ${x0}$.`,
            `Roots: $${x0}$ and $${other}$; $${other} \\le ${big}$ is outside the domain. Answer: $x_0 = ${x0}$.`,
          ),
        ],
        hints: H(
          T(
            `Aniqlanish sohasi: $x > ${p}$ va $x > ${q}$. Keyin $${lg} A + ${lg} B = ${lg}(AB)$ dan foydalaning.`,
            `ОДЗ: $x > ${p}$ и $x > ${q}$. Затем используйте $${lg} A + ${lg} B = ${lg}(AB)$.`,
            `Domain: $x > ${p}$ and $x > ${q}$. Then use $${lg} A + ${lg} B = ${lg}(AB)$.`,
          ),
          S(`$(${f1})(${f2}) = ${a ** N}$`),
          T(
            `$${qa} = 0$; faqat $x > ${big}$ shartini qanoatlantiruvchi ildizni qoldiring.`,
            `$${qa} = 0$; оставьте только корень с $x > ${big}$.`,
            `$${qa} = 0$; keep only the root with $x > ${big}$.`,
          ),
        ),
        verify: root,
      },
      {
        ask: T(
          `$${expr}$ ifodaning qiymatini toping, bu yerda $x_0$ — tenglamaning ildizi.`,
          `Найдите значение выражения $${expr}$, где $x_0$ — корень уравнения.`,
          `Find the value of $${expr}$, where $x_0$ is the root of the equation.`,
        ),
        value: u - w,
        steps: [
          T(
            `${COND.uz}, $x > ${big}$ sohada $(${f1})(${f2}) = ${a ** N}$ dan $x_0 = ${x0}$ (ikkinchi ildiz $${other}$ sohaga kirmaydi).`,
            `${COND.ru} в ОДЗ $x > ${big}$ из $(${f1})(${f2}) = ${a ** N}$ получаем $x_0 = ${x0}$ (второй корень $${other}$ не входит в ОДЗ).`,
            `${COND.en}, on the domain $x > ${big}$, $(${f1})(${f2}) = ${a ** N}$ gives $x_0 = ${x0}$ (the other root $${other}$ is outside the domain).`,
          ),
          S(
            `$${poly([1, 'x_0'], [-p, ''])} = ${a ** u} = ${a}^{${u}}$, $${poly([1, 'x_0'], [-q, ''])} = ${a ** w} = ${a}^{${w}}$`,
          ),
          S(`$${lg} ${a ** u} - ${lg} ${a ** w} = ${u} - ${w} = ${u - w}$`),
        ],
        hints: H(
          T(
            `Avval $x_0$ ni toping: $x > ${big}$ sohada $(${f1})(${f2}) = ${a ** N}$.`,
            `Сначала найдите $x_0$: в ОДЗ $x > ${big}$ имеем $(${f1})(${f2}) = ${a ** N}$.`,
            `First find $x_0$: on the domain $x > ${big}$, $(${f1})(${f2}) = ${a ** N}$.`,
          ),
          T(
            `$${poly([1, 'x_0'], [-p, ''])}$ va $${poly([1, 'x_0'], [-q, ''])}$ sonlari $${a}$ ning darajalari bo'ladi, $${lg} ${a}^k = k$.`,
            `Числа $${poly([1, 'x_0'], [-p, ''])}$ и $${poly([1, 'x_0'], [-q, ''])}$ окажутся степенями $${a}$, а $${lg} ${a}^k = k$.`,
            `The numbers $${poly([1, 'x_0'], [-p, ''])}$ and $${poly([1, 'x_0'], [-q, ''])}$ turn out to be powers of $${a}$, and $${lg} ${a}^k = k$.`,
          ),
          S(
            `$x_0 = ${x0}$: $${poly([1, 'x_0'], [-p, ''])} = ${a ** u}$, $${poly([1, 'x_0'], [-q, ''])} = ${a ** w}$`,
          ),
        ),
        verify: `(lambda v: log(v ${sN(-p)}, ${a}) - log(v ${sN(-q)}, ${a}))(${root})`,
      },
    );
  }
}

const QUAD_NAMES: Record<1 | 2 | 3 | 4, [string, string]> = {
  1: ['0', '\\frac{\\pi}{2}'],
  2: ['\\frac{\\pi}{2}', '\\pi'],
  3: ['\\pi', '\\frac{3\\pi}{2}'],
  4: ['\\frac{3\\pi}{2}', '2\\pi'],
};

/** sin α (or cos α) and a quadrant: a) c·cos α, b) c²·sin 2α (or c²·cos 2α). */
function trigValues(r: Rng, lv: Level): Draft {
  const [a, b, c] = swap(r, r.pick(PRIMITIVE.slice(0, by(lv, 3, 5, 7))));
  const quadrant = r.pick([1, 2, 3, 4] as const);
  const sinSign = quadrant <= 2 ? 1 : -1;
  const cosSign = quadrant === 1 || quadrant === 4 ? 1 : -1;
  const sn = sinSign * a;
  const cs = cosSign * b;
  const [lo, hi] = QUAD_NAMES[quadrant];
  const giv = `\\sin\\alpha = ${sn < 0 ? '-' : ''}\\frac{${a}}{${c}}`;
  const cos2 = lv === 'hard';
  const valB = cos2 ? cs * cs - sn * sn : 2 * sn * cs;
  const what = cos2 ? `${c * c}\\cos 2\\alpha` : `${c * c}\\sin 2\\alpha`;
  const cosPy = `${cosSign}*sqrt(1 - Rational(${a * a}, ${c * c}))`;
  const cosSt = T(
    `$\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - \\frac{${a * a}}{${c * c}} = \\frac{${b * b}}{${c * c}}$; $${quadrant}$-chorakda $\\cos\\alpha ${cosSign > 0 ? '> 0' : '< 0'}$, demak $\\cos\\alpha = ${cs < 0 ? '-' : ''}\\frac{${b}}{${c}}$.`,
    `$\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - \\frac{${a * a}}{${c * c}} = \\frac{${b * b}}{${c * c}}$; в ${quadrant}-й четверти $\\cos\\alpha ${cosSign > 0 ? '> 0' : '< 0'}$, значит $\\cos\\alpha = ${cs < 0 ? '-' : ''}\\frac{${b}}{${c}}$.`,
    `$\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - \\frac{${a * a}}{${c * c}} = \\frac{${b * b}}{${c * c}}$; in quadrant ${quadrant} $\\cos\\alpha ${cosSign > 0 ? '> 0' : '< 0'}$, so $\\cos\\alpha = ${cs < 0 ? '-' : ''}\\frac{${b}}{${c}}$.`,
  );
  return pair(
    T(
      `$${giv}$ va $${lo} < \\alpha < ${hi}$.`,
      `$${giv}$ и $${lo} < \\alpha < ${hi}$.`,
      `$${giv}$ and $${lo} < \\alpha < ${hi}$.`,
    ),
    {
      ask: T(
        `$${c}\\cos\\alpha$ ni toping.`,
        `Найдите $${c}\\cos\\alpha$.`,
        `Find $${c}\\cos\\alpha$.`,
      ),
      value: cs,
      steps: [cosSt, S(`$${c}\\cos\\alpha = ${cs}$`)],
      hints: H(
        S(`$\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - \\frac{${a * a}}{${c * c}}$`),
        T(
          `$\\cos^2\\alpha = \\frac{${b * b}}{${c * c}}$; $${lo} < \\alpha < ${hi}$ — ${quadrant}-chorak, unda $\\cos\\alpha ${cosSign > 0 ? '> 0' : '< 0'}$.`,
          `$\\cos^2\\alpha = \\frac{${b * b}}{${c * c}}$; $${lo} < \\alpha < ${hi}$ — ${quadrant}-я четверть, где $\\cos\\alpha ${cosSign > 0 ? '> 0' : '< 0'}$.`,
          `$\\cos^2\\alpha = \\frac{${b * b}}{${c * c}}$; $${lo} < \\alpha < ${hi}$ is quadrant ${quadrant}, where $\\cos\\alpha ${cosSign > 0 ? '> 0' : '< 0'}$.`,
        ),
        T(
          `$\\cos\\alpha = ${cs < 0 ? '-' : ''}\\frac{${b}}{${c}}$; buni $${c}$ ga ko'paytiring.`,
          `$\\cos\\alpha = ${cs < 0 ? '-' : ''}\\frac{${b}}{${c}}$; умножьте на $${c}$.`,
          `$\\cos\\alpha = ${cs < 0 ? '-' : ''}\\frac{${b}}{${c}}$; multiply by $${c}$.`,
        ),
      ),
      verify: `${c}*${cosPy}`,
    },
    {
      ask: T(`$${what}$ ni toping.`, `Найдите $${what}$.`, `Find $${what}$.`),
      value: valB,
      steps: [
        T(`${COND.uz}, ${cosSt.uz}`, `${COND.ru}: ${cosSt.ru}`, `${COND.en}, ${cosSt.en}`),
        cos2
          ? S(
              `$${c * c}\\cos 2\\alpha = ${c * c}(\\cos^2\\alpha - \\sin^2\\alpha) = ${b * b} - ${a * a} = ${valB}$`,
            )
          : S(
              `$${c * c}\\sin 2\\alpha = ${c * c}\\cdot 2\\sin\\alpha\\cos\\alpha = 2\\cdot ${pN(sn)}\\cdot ${pN(cs)} = ${valB}$`,
            ),
      ],
      hints: H(
        cos2
          ? T(
              `$\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha$ — bu yerda faqat kvadratlar kerak, ishora muhim emas.`,
              `$\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha$ — нужны только квадраты, знак не важен.`,
              `$\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha$ — only the squares matter here, not the sign.`,
            )
          : T(
              `$\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$ — $\\cos\\alpha$ ni ${quadrant}-chorakdagi ishorasi bilan toping.`,
              `$\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$ — найдите $\\cos\\alpha$ со знаком ${quadrant}-й четверти.`,
              `$\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$ — find $\\cos\\alpha$ with its sign in quadrant ${quadrant}.`,
            ),
        S(
          cos2
            ? `$\\sin^2\\alpha = \\frac{${a * a}}{${c * c}}$, $\\cos^2\\alpha = 1 - \\frac{${a * a}}{${c * c}} = \\frac{${b * b}}{${c * c}}$`
            : `$\\cos\\alpha = ${cs < 0 ? '-' : ''}\\frac{${b}}{${c}}$`,
        ),
        S(
          cos2
            ? `$${c * c}\\cos 2\\alpha = ${c * c}\\left(\\frac{${b * b}}{${c * c}} - \\frac{${a * a}}{${c * c}}\\right)$`
            : `$${c * c}\\sin 2\\alpha = ${c * c}\\cdot 2\\cdot ${sn < 0 ? '\\left(-\\frac{' + a + '}{' + c + '}\\right)' : `\\frac{${a}}{${c}}`}\\cdot ${cs < 0 ? '\\left(-\\frac{' + b + '}{' + c + '}\\right)' : `\\frac{${b}}{${c}}`}$`,
        ),
      ),
      verify: cos2
        ? `${c * c}*((${cosPy})**2 - Rational(${a * a}, ${c * c}))`
        : `${c * c}*2*Rational(${sn}, ${c})*${cosPy}`,
    },
  );
}

/** A basic trig equation on [0°; L°]: a) the number of roots, b) their sum in degrees. */
const TRIG_EQ: { tex: string; py: string; base: number[]; period: number }[] = [
  { tex: '\\sin x = \\frac12', py: 'sin(x) - S(1)/2', base: [30, 150], period: 360 },
  { tex: '\\sin x = \\frac{\\sqrt{3}}{2}', py: 'sin(x) - sqrt(3)/2', base: [60, 120], period: 360 },
  { tex: '\\sin x = -\\frac12', py: 'sin(x) + S(1)/2', base: [210, 330], period: 360 },
  { tex: '\\cos x = \\frac12', py: 'cos(x) - S(1)/2', base: [60, 300], period: 360 },
  { tex: '\\cos x = \\frac{\\sqrt{2}}{2}', py: 'cos(x) - sqrt(2)/2', base: [45, 315], period: 360 },
  { tex: '\\cos x = -\\frac12', py: 'cos(x) + S(1)/2', base: [120, 240], period: 360 },
  { tex: '\\tan x = 1', py: 'tan(x) - 1', base: [45], period: 180 },
  { tex: '\\tan x = \\sqrt{3}', py: 'tan(x) - sqrt(3)', base: [60], period: 180 },
  { tex: '\\tan x = -1', py: 'tan(x) + 1', base: [135], period: 180 },
];
function trigRoots(r: Rng, lv: Level): Draft {
  const e = r.pick(TRIG_EQ.slice(0, by(lv, 6, 9, 9)));
  const L = by(lv, r.pick([360, 540]), r.pick([360, 540, 720]), r.pick([540, 720, 900]));
  const roots: number[] = [];
  for (let k = 0; k * e.period <= L; k++)
    for (const b0 of e.base) if (b0 + k * e.period <= L) roots.push(b0 + k * e.period);
  roots.sort((x, y) => x - y);
  const n = roots.length;
  const sum = roots.reduce((s, v) => s + v, 0);
  const fam = e.base.map((b0) => `x = ${b0}^\\circ + ${e.period}^\\circ k`);
  const iv = (l: Lang) => `[0^\\circ${l === 'en' ? ',' : ';'} ${L}^\\circ]`;
  const deg = (l: Lang) =>
    list(
      roots.map((v) => `${v}^\\circ`),
      l,
    );
  const gen = LT(
    (l) =>
      `${l === 'uz' ? 'Umumiy yechim' : l === 'ru' ? 'Общее решение' : 'General solution'}: $${fam.join(l === 'en' ? ',\\ ' : ';\\ ')}$, $k \\in \\mathbb{Z}$.`,
  );
  const inI = LT(
    (l) =>
      `${l === 'uz' ? `$${iv(l)}$ kesmadagi ildizlar` : l === 'ru' ? `Корни на отрезке $${iv(l)}$` : `Roots on $${iv(l)}$`}: $${deg(l)}$.`,
  );
  const cands = `[v*180/pi + ${e.period}*k for v in solve(${e.py}, x) for k in [-2, -1, 0, 1, 2, 3, 4, 5]]`;
  const inRange = `[w for w in ${cands} if w >= 0 and w <= ${L}]`;
  return pair(
    LT((l) =>
      l === 'uz'
        ? `$${e.tex}$ tenglama $${iv(l)}$ kesmada qaralmoqda.`
        : l === 'ru'
          ? `Уравнение $${e.tex}$ рассматривается на отрезке $${iv(l)}$.`
          : `The equation $${e.tex}$ is considered on the segment $${iv(l)}$.`,
    ),
    {
      ask: T(
        'Tenglama bu kesmada nechta ildizga ega?',
        'Сколько корней имеет уравнение на этом отрезке?',
        'How many roots does the equation have on this segment?',
      ),
      value: n,
      steps: [
        gen,
        inI,
        T(`Jami $${n}$ ta ildiz.`, `Всего $${n}$ корней.`, `$${n}$ roots in total.`),
      ],
      hints: H(
        gen,
        T(
          `$k = 0, 1, 2, \\dots$ ni qo'yib boring, ildiz $${L}^\\circ$ dan oshmaguncha.`,
          `Подставляйте $k = 0, 1, 2, \\dots$, пока корень не превысит $${L}^\\circ$.`,
          `Try $k = 0, 1, 2, \\dots$ while the root does not exceed $${L}^\\circ$.`,
        ),
        T(
          `Eng kichik ildiz $${roots[0]}^\\circ$, kesmadagi eng kattasi $${roots[n - 1]}^\\circ$ — oradagilarni sanang.`,
          `Наименьший корень $${roots[0]}^\\circ$, наибольший на отрезке — $${roots[n - 1]}^\\circ$; сосчитайте все между ними.`,
          `The smallest root is $${roots[0]}^\\circ$, the largest on the segment is $${roots[n - 1]}^\\circ$; count all of them.`,
        ),
      ),
      verify: `${inRange.replace(/^\[w for/, '[1 for')}.count(1)`,
    },
    {
      ask: T(
        "Tenglamaning shu kesmadagi ildizlari yig'indisini (gradusda) toping.",
        'Найдите сумму корней уравнения на этом отрезке (в градусах).',
        'Find the sum of the roots on this segment (in degrees).',
      ),
      value: sum,
      steps: [
        T(
          `${COND.uz}, umumiy yechim: ${gen.uz.slice(gen.uz.indexOf('$'))}`,
          `${COND.ru} общее решение: ${gen.ru.slice(gen.ru.indexOf('$'))}`,
          `${COND.en}, the general solution is ${gen.en.slice(gen.en.indexOf('$'))}`,
        ),
        inI,
        S(`$${roots.join(' + ')} = ${sum}$`),
      ],
      hints: H(
        gen,
        T(
          `$k = 0, 1, 2, \\dots$ bilan $${L}^\\circ$ gacha bo'lgan ildizlarni yozing: $${roots[0]}^\\circ$ dan $${roots[n - 1]}^\\circ$ gacha.`,
          `Выпишите при $k = 0, 1, 2, \\dots$ корни до $${L}^\\circ$: от $${roots[0]}^\\circ$ до $${roots[n - 1]}^\\circ$.`,
          `With $k = 0, 1, 2, \\dots$ list the roots up to $${L}^\\circ$: from $${roots[0]}^\\circ$ to $${roots[n - 1]}^\\circ$.`,
        ),
        LT(
          (l) =>
            `${l === 'uz' ? 'Ildizlar' : l === 'ru' ? 'Корни' : 'The roots'}: $${deg(l)}$ — ${l === 'uz' ? "ularni qo'shing" : l === 'ru' ? 'сложите их' : 'add them up'}.`,
        ),
      ),
      verify: sumList(inRange),
    },
  );
}

/** f(x) = ±(x³ − …): a) the point of maximum, b) the value at the point of minimum. */
function cubicExt(r: Rng, lv: Level): Draft {
  for (;;) {
    const m = r.int(-4, 3);
    const n = m + 2 * r.int(1, 3);
    const s = lv === 'hard' ? r.pick([1, -1]) : 1;
    const k = lv === 'easy' ? 1 : r.pick([1, 2]);
    const B = (-3 * s * k * (m + n)) / 2;
    const Cc = 3 * s * k * m * n;
    const D = r.int(-10, 10);
    const A = s * k;
    const f = (x: number) => A * x ** 3 + B * x * x + Cc * x + D;
    const xMax = s > 0 ? m : n;
    const xMin = s > 0 ? n : m;
    const fx = poly([A, 'x^3'], [B, 'x^2'], [Cc, 'x'], [D, '']);
    const fpy = `(${A}*x**3 ${sN(B)}*x**2 ${sN(Cc)}*x ${sN(D)})`;
    if ((B === 0 && Cc === 0) || m === 0 || n === 0) continue;
    const der = poly([3 * A, 'x^2'], [2 * B, 'x'], [Cc, '']);
    const fac = `${cv(3 * A, '')}(${poly([1, 'x'], [-m, ''])})(${poly([1, 'x'], [-n, ''])})`;
    const signs = s > 0 ? '+,\\ -,\\ +' : '-,\\ +,\\ -';
    const derSt = S(`$f'(x) = ${der} = ${fac}$`);
    const crit = T(
      `Kritik nuqtalar: $x = ${m}$ va $x = ${n}$; $f'$ ishoralari: $${signs}$.`,
      `Критические точки: $x = ${m}$ и $x = ${n}$; знаки $f'$: $${signs}$.`,
      `Critical points: $x = ${m}$ and $x = ${n}$; the signs of $f'$: $${signs}$.`,
    );
    return pair(
      T(
        `$f(x) = ${fx}$ funksiya berilgan.`,
        `Дана функция $f(x) = ${fx}$.`,
        `Consider the function $f(x) = ${fx}$.`,
      ),
      {
        ask: T(
          'Funksiyaning maksimum nuqtasini toping.',
          'Найдите точку максимума функции.',
          'Find the point of maximum of the function.',
        ),
        value: xMax,
        steps: [
          derSt,
          crit,
          T(
            `$f'$ ishorasi $+$ dan $-$ ga o'tadigan nuqta — maksimum: $x_{\\max} = ${xMax}$.`,
            `Точка, где знак $f'$ меняется с $+$ на $-$, — максимум: $x_{\\max} = ${xMax}$.`,
            `Where $f'$ changes from $+$ to $-$ is the maximum: $x_{\\max} = ${xMax}$.`,
          ),
        ],
        hints: H(
          T(
            `Hosilani toping va nolga tenglang: $f'(x) = ${der}$.`,
            `Найдите производную и приравняйте к нулю: $f'(x) = ${der}$.`,
            `Find the derivative and set it to zero: $f'(x) = ${der}$.`,
          ),
          T(
            `Ko'paytuvchilarga ajrating: $f'(x) = ${fac}$.`,
            `Разложите на множители: $f'(x) = ${fac}$.`,
            `Factor it: $f'(x) = ${fac}$.`,
          ),
          T(
            `Kritik nuqtalar $${m}$ va $${n}$; $f'$ ishoralari $${signs}$ — maksimum $+$ dan $-$ ga o'tishda.`,
            `Критические точки $${m}$ и $${n}$; знаки $f'$: $${signs}$ — максимум там, где $+$ сменяется на $-$.`,
            `The critical points are $${m}$ and $${n}$; the signs of $f'$ are $${signs}$ — the maximum is where $+$ turns into $-$.`,
          ),
        ),
        verify: `(lambda g: [v for v in solve(g.diff(x), x) if g.diff(x, 2).subs(x, v) < 0][0])(${fpy})`,
      },
      {
        ask: T(
          'Funksiyaning minimum nuqtasidagi qiymatini toping.',
          'Найдите значение функции в точке минимума.',
          'Find the value of the function at its point of minimum.',
        ),
        value: f(xMin),
        steps: [
          T(
            `${COND.uz}, $f'(x) = ${fac}$; ishoralar $${signs}$, minimum nuqtasi $x_{\\min} = ${xMin}$.`,
            `${COND.ru} $f'(x) = ${fac}$; знаки $${signs}$, точка минимума $x_{\\min} = ${xMin}$.`,
            `${COND.en}, $f'(x) = ${fac}$; the signs are $${signs}$, so the minimum point is $x_{\\min} = ${xMin}$.`,
          ),
          S(`$f(${xMin}) = ${f(xMin)}$`),
        ],
        hints: H(
          T(
            `Avval minimum nuqtasini toping: $f'(x) = ${der}$, minimumda $f'$ ishorasi $-$ dan $+$ ga o'tadi.`,
            `Сначала найдите точку минимума: $f'(x) = ${der}$, в минимуме знак $f'$ меняется с $-$ на $+$.`,
            `First find the point of minimum: $f'(x) = ${der}$, and at a minimum $f'$ changes from $-$ to $+$.`,
          ),
          T(
            `$f'(x) = ${fac}$, ishoralar $${signs}$, demak $x_{\\min} = ${xMin}$.`,
            `$f'(x) = ${fac}$, знаки $${signs}$, значит $x_{\\min} = ${xMin}$.`,
            `$f'(x) = ${fac}$ with signs $${signs}$, so $x_{\\min} = ${xMin}$.`,
          ),
          S(
            `$f(${xMin}) = ${cv(A, `${pN(xMin)}^3`)} ${signed(subst([B, `\\cdot ${pN(xMin)}^2`], [Cc, `\\cdot ${pN(xMin)}`], [D, '']))}$`,
          ),
        ),
        verify: `(lambda g: [g.subs(x, v) for v in solve(g.diff(x), x) if g.diff(x, 2).subs(x, v) > 0][0])(${fpy})`,
      },
    );
  }
}

/** Tangent to a parabola at x₀: a) its slope, b) where it crosses Oy. */
function tangent(r: Rng, lv: Level): Draft {
  for (;;) {
    const a = by(lv, r.pick([1, -1]), r.pick([1, -1, 2, -2]), r.pick([2, -2, 3, -3]));
    const b = r.int(-6, 6);
    const c = r.int(-9, 9);
    const x0 = r.nz(-4, 4);
    const k = 2 * a * x0 + b;
    if (k === 0) continue;
    const y0 = a * x0 * x0 + b * x0 + c;
    const m = y0 - k * x0;
    const fx = quad(a, b, c);
    const fpy = quadPy(a, b, c);
    const der = poly([2 * a, 'x'], [b, '']);
    return pair(
      T(
        `$f(x) = ${fx}$ funksiya grafigiga abssissasi $x_0 = ${x0}$ bo'lgan nuqtada urinma o'tkazilgan.`,
        `К графику функции $f(x) = ${fx}$ проведена касательная в точке с абсциссой $x_0 = ${x0}$.`,
        `A tangent is drawn to the graph of $f(x) = ${fx}$ at the point with $x_0 = ${x0}$.`,
      ),
      {
        ask: T(
          'Urinmaning burchak koeffitsiyentini toping.',
          'Найдите угловой коэффициент касательной.',
          'Find the slope of the tangent.',
        ),
        value: k,
        steps: [
          S(`$f'(x) = ${der}$`),
          S(`$k = f'(${x0}) = ${subst([2 * a, `\\cdot ${pN(x0)}`], [b, ''])} = ${k}$`),
        ],
        hints: H(
          T(
            `Urinmaning burchak koeffitsiyenti — hosilaning $x_0 = ${x0}$ dagi qiymati: $k = f'(${x0})$.`,
            `Угловой коэффициент касательной — значение производной в $x_0 = ${x0}$: $k = f'(${x0})$.`,
            `The slope of the tangent is the derivative at $x_0 = ${x0}$: $k = f'(${x0})$.`,
          ),
          S(`$f'(x) = (${fx})' = ${der}$`),
          S(`$f'(${x0}) = ${subst([2 * a, `\\cdot ${pN(x0)}`], [b, ''])}$`),
        ),
        verify: `(lambda g: g.diff(x).subs(x, ${x0}))(${fpy})`,
      },
      {
        ask: T(
          "Urinmaning $Oy$ o'qi bilan kesishish nuqtasining ordinatasini toping.",
          'Найдите ординату точки пересечения касательной с осью $Oy$.',
          'Find the $y$-coordinate of the point where the tangent crosses the $y$-axis.',
        ),
        value: m,
        steps: [
          T(
            `${COND.uz}, $f(${x0}) = ${y0}$, $f'(${x0}) = ${k}$.`,
            `${COND.ru} $f(${x0}) = ${y0}$, $f'(${x0}) = ${k}$.`,
            `${COND.en}, $f(${x0}) = ${y0}$ and $f'(${x0}) = ${k}$.`,
          ),
          S(
            `$y = f(x_0) + f'(x_0)(x - x_0) = ${y0 === 0 ? (k < 0 ? '-' : '') : `${y0} ${k < 0 ? '-' : '+'} `}${Math.abs(k) === 1 ? '' : Math.abs(k)}(${poly([1, 'x'], [-x0, ''])}) = ${poly([k, 'x'], [m, ''])}$`,
          ),
          T(
            `$x = 0$ da $y = ${m}$.`,
            `При $x = 0$ получаем $y = ${m}$.`,
            `At $x = 0$, $y = ${m}$.`,
          ),
        ],
        hints: H(
          T(
            `Urinma: $y = f(${x0}) + f'(${x0})(${poly([1, 'x'], [-x0, ''])})$; $Oy$ o'qida $x = 0$.`,
            `Касательная: $y = f(${x0}) + f'(${x0})(${poly([1, 'x'], [-x0, ''])})$; на оси $Oy$ $x = 0$.`,
            `The tangent is $y = f(${x0}) + f'(${x0})(${poly([1, 'x'], [-x0, ''])})$; on the $y$-axis $x = 0$.`,
          ),
          T(
            `$f'(x) = ${der}$; $f(${x0})$ va $f'(${x0})$ ni hisoblang.`,
            `$f'(x) = ${der}$; вычислите $f(${x0})$ и $f'(${x0})$.`,
            `$f'(x) = ${der}$; compute $f(${x0})$ and $f'(${x0})$.`,
          ),
          S(
            `$f(${x0}) = ${y0}$, $f'(${x0}) = ${k}$; $y(0) = f(x_0) - f'(x_0)\\cdot x_0 = ${y0} - ${pN(k)}\\cdot ${pN(x0)}$`,
          ),
        ),
        verify: `(lambda g: (g - g.diff(x)*x).subs(x, ${x0}))(${fpy})`,
      },
    );
  }
}

/** Cone: a) a missing element, b) volume / lateral / total area divided by π. */
function cone(r: Rng, lv: Level): Draft {
  const k = by(lv, 1, r.int(1, 2), r.int(1, 2));
  const [r0, h0, l0] = swap(r, r.pick(TRIPLES.slice(0, by(lv, 4, 8, 12))));
  const [R, h, l] = [r0 * k, h0 * k, l0 * k];
  const kind = by(lv, 0, 1, 2);
  const conds = [
    T(
      `Konus asosining radiusi $${R}$, yasovchisi $${l}$ ga teng.`,
      `Радиус основания конуса равен $${R}$, образующая — $${l}$.`,
      `A cone has base radius $${R}$ and slant height $${l}$.`,
    ),
    T(
      `Konusning balandligi $${h}$, yasovchisi $${l}$ ga teng.`,
      `Высота конуса равна $${h}$, образующая — $${l}$.`,
      `A cone has height $${h}$ and slant height $${l}$.`,
    ),
    T(
      `Konus asosining radiusi $${R}$, balandligi $${h}$ ga teng.`,
      `Радиус основания конуса равен $${R}$, высота — $${h}$.`,
      `A cone has base radius $${R}$ and height $${h}$.`,
    ),
  ];
  const asks = [
    T('Konusning balandligini toping.', 'Найдите высоту конуса.', 'Find the height of the cone.'),
    T(
      'Konus asosining radiusini toping.',
      'Найдите радиус основания конуса.',
      'Find the base radius.',
    ),
    T('Konusning yasovchisini toping.', 'Найдите образующую конуса.', 'Find the slant height.'),
  ];
  const vals = [h, R, l];
  const pyth = [
    S(`$h = \\sqrt{l^2 - r^2} = \\sqrt{${l}^2 - ${R}^2} = ${h}$`),
    S(`$r = \\sqrt{l^2 - h^2} = \\sqrt{${l}^2 - ${h}^2} = ${R}$`),
    S(`$l = \\sqrt{r^2 + h^2} = \\sqrt{${R}^2 + ${h}^2} = ${l}$`),
  ];
  const vfy = [`sqrt(${l}**2 - ${R}**2)`, `sqrt(${l}**2 - ${h}**2)`, `sqrt(${R}**2 + ${h}**2)`];
  const V = (R * R * h) / 3;
  const bAsk = [
    T(
      "Konus hajmini toping. Javobni $\\pi$ ga bo'lib yozing.",
      'Найдите объём конуса. В ответе запишите $\\frac{V}{\\pi}$.',
      'Find the volume of the cone. Give $\\frac{V}{\\pi}$.',
    ),
    T(
      "Konusning yon sirti yuzini toping. Javobni $\\pi$ ga bo'lib yozing.",
      'Найдите площадь боковой поверхности конуса. В ответе запишите $\\frac{S}{\\pi}$.',
      'Find the lateral surface area of the cone. Give $\\frac{S}{\\pi}$.',
    ),
    T(
      "Konusning to'la sirti yuzini toping. Javobni $\\pi$ ga bo'lib yozing.",
      'Найдите площадь полной поверхности конуса. В ответе запишите $\\frac{S}{\\pi}$.',
      'Find the total surface area of the cone. Give $\\frac{S}{\\pi}$.',
    ),
  ];
  const bVal = [V, R * l, R * (R + l)];
  const bSt = [
    S(
      `$V = \\frac13\\pi r^2h = \\frac13\\pi\\cdot ${R * R}\\cdot ${h} = ${V}\\pi$, $\\frac{V}{\\pi} = ${V}$`,
    ),
    LAT((t) => `$S_{\\text{${t}}} = \\pi rl = \\pi\\cdot ${R}\\cdot ${l} = ${R * l}\\pi$`),
    S(`$S = \\pi r(r + l) = \\pi\\cdot ${R}\\cdot (${R} + ${l}) = ${R * (R + l)}\\pi$`),
  ];
  const bFormula = [
    S('$V = \\frac13\\pi r^2h$'),
    S('$S = \\pi rl$'),
    S('$S = \\pi r^2 + \\pi rl$'),
  ];
  const bVfy = [
    `S(${R})**2*sqrt(${l}**2 - ${R}**2)/3`,
    `sqrt(${l}**2 - ${h}**2)*${l}`,
    `${R}*(${R} + sqrt(${R}**2 + ${h}**2))`,
  ];
  const known = [`r = ${R},\\ l = ${l}`, `h = ${h},\\ l = ${l}`, `r = ${R},\\ h = ${h}`];
  const miss = ['h', 'r', 'l'];
  const sq = [
    `h^2 = l^2 - r^2 = ${l}^2 - ${R}^2`,
    `r^2 = l^2 - h^2 = ${l}^2 - ${h}^2`,
    `l^2 = r^2 + h^2 = ${R}^2 + ${h}^2`,
  ];
  const sqVal = [`h^2 = ${h * h}`, `r^2 = ${R * R}`, `l^2 = ${l * l}`];
  const bSub = [
    `V = \\frac13\\pi\\cdot ${R}^2\\cdot ${h}`,
    `S = \\pi\\cdot ${R}\\cdot ${l}`,
    `S = \\pi\\cdot ${R}^2 + \\pi\\cdot ${R}\\cdot ${l}`,
  ];
  return pair(
    conds[kind]!,
    {
      ask: asks[kind]!,
      value: vals[kind]!,
      steps: [
        T(
          "Balandlik, radius va yasovchi to'g'ri burchakli uchburchak hosil qiladi ($l$ — gipotenuza).",
          'Высота, радиус и образующая образуют прямоугольный треугольник ($l$ — гипотенуза).',
          'The height, the radius and the slant height form a right triangle ($l$ is the hypotenuse).',
        ),
        pyth[kind]!,
      ],
      hints: H(
        T(
          `O'q kesimida radius, balandlik va yasovchi to'g'ri burchakli uchburchak hosil qiladi ($l$ — gipotenuza); berilgan: $${known[kind]}$.`,
          `В осевом сечении радиус, высота и образующая образуют прямоугольный треугольник ($l$ — гипотенуза); дано: $${known[kind]}$.`,
          `In the axial section the radius, height and slant height form a right triangle ($l$ is the hypotenuse); given: $${known[kind]}$.`,
        ),
        S(`$${sq[kind]}$`),
        S(`$${sqVal[kind]}$`),
      ),
      verify: vfy[kind]!,
    },
    {
      ask: bAsk[kind]!,
      value: bVal[kind]!,
      steps: [
        T(
          `${COND.uz}, ${pyth[kind]!.uz} (Pifagor teoremasi).`,
          `${COND.ru} ${pyth[kind]!.ru} (теорема Пифагора).`,
          `${COND.en}, ${pyth[kind]!.en} (Pythagorean theorem).`,
        ),
        bSt[kind]!,
        ...(kind === 0 ? [] : [S(`$\\frac{S}{\\pi} = ${bVal[kind]}$`)]),
      ],
      hints: H(
        T(
          `${bFormula[kind]!.uz}: berilgan $${known[kind]}$, yetishmayotgan $${miss[kind]}$ ni Pifagor teoremasidan toping.`,
          `${bFormula[kind]!.ru}: дано $${known[kind]}$, недостающее $${miss[kind]}$ найдите по теореме Пифагора.`,
          `${bFormula[kind]!.en}: given $${known[kind]}$, find the missing $${miss[kind]}$ by Pythagoras.`,
        ),
        S(`$${sq[kind]}$`),
        T(
          `$${miss[kind]} = ${vals[kind]}$; $${bSub[kind]}$ — javobga $\\pi$ siz sonni yozing.`,
          `$${miss[kind]} = ${vals[kind]}$; $${bSub[kind]}$ — в ответ запишите число без $\\pi$.`,
          `$${miss[kind]} = ${vals[kind]}$; $${bSub[kind]}$ — give the number without $\\pi$.`,
        ),
      ),
      verify: bVfy[kind]!,
    },
  );
}

/** Regular quadrilateral pyramid: a) the apothem (or height), b) an area (or the volume). */
function pyramid(r: Rng, lv: Level): Draft {
  const k = by(lv, 1, r.int(1, 2), r.int(1, 2));
  const [u0, h0, f0] = swap(r, r.pick(TRIPLES.slice(0, by(lv, 4, 8, 12))));
  const [u, h, f] = [u0 * k, h0 * k, f0 * k];
  const a = 2 * u;
  const given = lv === 'medium';
  const lat = 2 * a * f;
  const total = a * a + lat;
  const V = (a * a * h) / 3;
  return pair(
    given
      ? T(
          `Muntazam to'rtburchakli piramidaning asos tomoni $${a}$, apofemasi $${f}$ ga teng.`,
          `Сторона основания правильной четырёхугольной пирамиды равна $${a}$, апофема — $${f}$.`,
          `A regular quadrilateral pyramid has base side $${a}$ and apothem $${f}$.`,
        )
      : T(
          `Muntazam to'rtburchakli piramidaning asos tomoni $${a}$, balandligi $${h}$ ga teng.`,
          `Сторона основания правильной четырёхугольной пирамиды равна $${a}$, высота — $${h}$.`,
          `A regular quadrilateral pyramid has base side $${a}$ and height $${h}$.`,
        ),
    given
      ? {
          ask: T(
            'Piramidaning balandligini toping.',
            'Найдите высоту пирамиды.',
            'Find the height of the pyramid.',
          ),
          value: h,
          steps: [
            T(
              `Balandlik, apofema va asos markazidan tomon o'rtasigacha masofa ($\\frac{${a}}{2} = ${u}$) to'g'ri burchakli uchburchak hosil qiladi.`,
              `Высота, апофема и расстояние от центра основания до середины стороны ($\\frac{${a}}{2} = ${u}$) образуют прямоугольный треугольник.`,
              `The height, the apothem and the distance from the centre of the base to the midpoint of a side ($\\frac{${a}}{2} = ${u}$) form a right triangle.`,
            ),
            S(`$h = \\sqrt{${f}^2 - ${u}^2} = \\sqrt{${f * f - u * u}} = ${h}$`),
          ],
          hints: H(
            T(
              `Balandlik, apofema $${f}$ va asos tomonining yarmi to'g'ri burchakli uchburchak hosil qiladi; apofema — gipotenuza.`,
              `Высота, апофема $${f}$ и половина стороны основания образуют прямоугольный треугольник; апофема — гипотенуза.`,
              `The height, the apothem $${f}$ and half the base side form a right triangle; the apothem is the hypotenuse.`,
            ),
            S(`$\\frac{${a}}{2} = ${u}$, $h = \\sqrt{${f}^2 - ${u}^2}$`),
            S(`$h^2 = ${f * f - u * u}$`),
          ),
          verify: `sqrt(${f}**2 - (S(${a})/2)**2)`,
        }
      : {
          ask: T(
            'Piramidaning apofemasini toping.',
            'Найдите апофему пирамиды.',
            'Find the apothem of the pyramid.',
          ),
          value: f,
          steps: [
            T(
              `Balandlik, apofema va asos markazidan tomon o'rtasigacha masofa ($\\frac{${a}}{2} = ${u}$) to'g'ri burchakli uchburchak hosil qiladi.`,
              `Высота, апофема и расстояние от центра основания до середины стороны ($\\frac{${a}}{2} = ${u}$) образуют прямоугольный треугольник.`,
              `The height, the apothem and the distance from the centre of the base to the midpoint of a side ($\\frac{${a}}{2} = ${u}$) form a right triangle.`,
            ),
            S(`$f = \\sqrt{${h}^2 + ${u}^2} = \\sqrt{${h * h + u * u}} = ${f}$`),
          ],
          hints: H(
            T(
              `Apofema — katetlari balandlik $${h}$ va asos tomonining yarmi bo'lgan to'g'ri burchakli uchburchakning gipotenuzasi.`,
              `Апофема — гипотенуза прямоугольного треугольника с катетами: высота $${h}$ и половина стороны основания.`,
              `The apothem is the hypotenuse of a right triangle whose legs are the height $${h}$ and half the base side.`,
            ),
            S(`$\\frac{${a}}{2} = ${u}$, $f = \\sqrt{${h}^2 + ${u}^2}$`),
            S(`$f^2 = ${h * h + u * u}$`),
          ),
          verify: `sqrt(${h}**2 + (S(${a})/2)**2)`,
        },
    given
      ? {
          ask: T(
            'Piramidaning hajmini toping.',
            'Найдите объём пирамиды.',
            'Find the volume of the pyramid.',
          ),
          value: V,
          steps: [
            T(
              `${COND.uz}, balandlik $h = \\sqrt{${f}^2 - ${u}^2} = ${h}$.`,
              `${COND.ru} высота $h = \\sqrt{${f}^2 - ${u}^2} = ${h}$.`,
              `${COND.en}, the height is $h = \\sqrt{${f}^2 - ${u}^2} = ${h}$.`,
            ),
            S(`$V = \\frac13 a^2h = \\frac13\\cdot ${a * a}\\cdot ${h} = ${V}$`),
          ],
          hints: H(
            T(
              `$V = \\frac13 a^2h$, $a = ${a}$; balandlikni apofema $${f}$ va $\\frac{${a}}{2}$ orqali toping.`,
              `$V = \\frac13 a^2h$, $a = ${a}$; высоту найдите через апофему $${f}$ и $\\frac{${a}}{2}$.`,
              `$V = \\frac13 a^2h$ with $a = ${a}$; get the height from the apothem $${f}$ and $\\frac{${a}}{2}$.`,
            ),
            S(`$h = \\sqrt{${f}^2 - ${u}^2}$`),
            S(`$h = ${h}$, $V = \\frac13\\cdot ${a * a}\\cdot ${h}$`),
          ),
          verify: `S(${a})**2*sqrt(${f}**2 - (S(${a})/2)**2)/3`,
        }
      : lv === 'hard'
        ? {
            ask: T(
              "Piramidaning to'la sirti yuzini toping.",
              'Найдите площадь полной поверхности пирамиды.',
              'Find the total surface area of the pyramid.',
            ),
            value: total,
            steps: [
              T(
                `${COND.uz}, apofema $f = \\sqrt{${h}^2 + ${u}^2} = ${f}$.`,
                `${COND.ru} апофема $f = \\sqrt{${h}^2 + ${u}^2} = ${f}$.`,
                `${COND.en}, the apothem is $f = \\sqrt{${h}^2 + ${u}^2} = ${f}$.`,
              ),
              LAT(
                (t) =>
                  `$S_{\\text{${t}}} = 4\\cdot \\frac12 af = 2\\cdot ${a}\\cdot ${f} = ${lat}$`,
              ),
              LAT((t) => `$S = a^2 + S_{\\text{${t}}} = ${a * a} + ${lat} = ${total}$`),
            ],
            hints: H(
              T(
                `To'la sirt = asos $${a}^2$ + to'rtta teng uchburchak ($\\frac12 af$). Avval apofemani $h = ${h}$ va $\\frac{${a}}{2}$ orqali toping.`,
                `Полная поверхность = основание $${a}^2$ + четыре равных треугольника ($\\frac12 af$). Сначала найдите апофему по $h = ${h}$ и $\\frac{${a}}{2}$.`,
                `Total surface = base $${a}^2$ + four equal triangles ($\\frac12 af$). First find the apothem from $h = ${h}$ and $\\frac{${a}}{2}$.`,
              ),
              S(`$f = \\sqrt{${h}^2 + ${u}^2}$`),
              S(`$f = ${f}$, $S = ${a}^2 + 2\\cdot ${a}\\cdot ${f}$`),
            ),
            verify: `S(${a})**2 + 2*${a}*sqrt(${h}**2 + (S(${a})/2)**2)`,
          }
        : {
            ask: T(
              'Piramidaning yon sirti yuzini toping.',
              'Найдите площадь боковой поверхности пирамиды.',
              'Find the lateral surface area of the pyramid.',
            ),
            value: lat,
            steps: [
              T(
                `${COND.uz}, apofema $f = \\sqrt{${h}^2 + ${u}^2} = ${f}$.`,
                `${COND.ru} апофема $f = \\sqrt{${h}^2 + ${u}^2} = ${f}$.`,
                `${COND.en}, the apothem is $f = \\sqrt{${h}^2 + ${u}^2} = ${f}$.`,
              ),
              LAT(
                (t) =>
                  `$S_{\\text{${t}}} = 4\\cdot \\frac12 af = 2\\cdot ${a}\\cdot ${f} = ${lat}$`,
              ),
            ],
            hints: H(
              T(
                `Yon sirt — asosi $${a}$, balandligi apofema bo'lgan to'rtta teng uchburchak. Apofemani $h = ${h}$ va $\\frac{${a}}{2}$ orqali toping.`,
                `Боковая поверхность — четыре равных треугольника с основанием $${a}$ и высотой-апофемой. Апофему найдите по $h = ${h}$ и $\\frac{${a}}{2}$.`,
                `The lateral surface is four equal triangles with base $${a}$ and the apothem as height. Find the apothem from $h = ${h}$ and $\\frac{${a}}{2}$.`,
              ),
              S(`$f = \\sqrt{${h}^2 + ${u}^2}$`),
              S(`$f = ${f}$, $S = 4\\cdot \\frac12\\cdot ${a}\\cdot ${f}$`),
            ),
            verify: `2*${a}*sqrt(${h}**2 + (S(${a})/2)**2)`,
          },
  );
}

/** Rectangular boxes with an integer diagonal [a, b, c, d]. */
const BOXES: [number, number, number, number][] = [
  [1, 2, 2, 3],
  [2, 3, 6, 7],
  [1, 4, 8, 9],
  [4, 4, 7, 9],
  [2, 6, 9, 11],
  [6, 6, 7, 11],
  [3, 4, 12, 13],
  [2, 5, 14, 15],
  [2, 10, 11, 15],
  [1, 12, 12, 17],
  [8, 9, 12, 17],
  [6, 10, 15, 19],
];

/** Rectangular box: a) the diagonal (or an edge), b) the surface area (or the volume). */
function box(r: Rng, lv: Level): Draft {
  const k = by(lv, 1, r.int(1, 2), r.int(1, 3));
  const [a0, b0, c0, d0] = r.pick(BOXES);
  const e = r.shuffle([a0 * k, b0 * k, c0 * k]);
  const [a, b, c] = [e[0]!, e[1]!, e[2]!];
  const d = d0 * k;
  const findDiag = lv === 'easy';
  const surf = 2 * (a * b + b * c + a * c);
  const V = a * b * c;
  const vol = lv === 'medium';
  return pair(
    findDiag
      ? T(
          `To'g'ri burchakli parallelepipedning o'lchamlari $${a}$, $${b}$ va $${c}$.`,
          `Измерения прямоугольного параллелепипеда равны $${a}$, $${b}$ и $${c}$.`,
          `A rectangular box has dimensions $${a}$, $${b}$ and $${c}$.`,
        )
      : T(
          `To'g'ri burchakli parallelepipedning ikki o'lchami $${a}$ va $${b}$, diagonali $${d}$ ga teng.`,
          `Два измерения прямоугольного параллелепипеда равны $${a}$ и $${b}$, его диагональ — $${d}$.`,
          `A rectangular box has two dimensions $${a}$ and $${b}$ and a diagonal of $${d}$.`,
        ),
    findDiag
      ? {
          ask: T(
            'Parallelepipedning diagonalini toping.',
            'Найдите диагональ параллелепипеда.',
            'Find the diagonal of the box.',
          ),
          value: d,
          steps: [
            S(`$d^2 = a^2 + b^2 + c^2 = ${a * a} + ${b * b} + ${c * c} = ${d * d}$`),
            S(`$d = \\sqrt{${d * d}} = ${d}$`),
          ],
          hints: H(
            T(
              `Diagonal kvadrati uch o'lcham $${a}$, $${b}$, $${c}$ kvadratlarining yig'indisiga teng.`,
              `Квадрат диагонали равен сумме квадратов трёх измерений $${a}$, $${b}$, $${c}$.`,
              `The square of the diagonal is the sum of the squares of the dimensions $${a}$, $${b}$, $${c}$.`,
            ),
            S(`$d^2 = ${a}^2 + ${b}^2 + ${c}^2 = ${a * a} + ${b * b} + ${c * c}$`),
            T(
              `$d^2 = ${d * d}$ — ildiz chiqaring.`,
              `$d^2 = ${d * d}$ — извлеките корень.`,
              `$d^2 = ${d * d}$ — take the square root.`,
            ),
          ),
          verify: `sqrt(${a}**2 + ${b}**2 + ${c}**2)`,
        }
      : {
          ask: T(
            "Parallelepipedning uchinchi o'lchamini toping.",
            'Найдите третье измерение параллелепипеда.',
            'Find the third dimension of the box.',
          ),
          value: c,
          steps: [
            S(`$d^2 = a^2 + b^2 + c^2$`),
            S(`$c = \\sqrt{${d}^2 - ${a}^2 - ${b}^2} = \\sqrt{${d * d - a * a - b * b}} = ${c}$`),
          ],
          hints: H(
            T(
              `$d^2 = a^2 + b^2 + c^2$: $d = ${d}$, $a = ${a}$, $b = ${b}$ ma'lum — faqat $c$ noma'lum.`,
              `$d^2 = a^2 + b^2 + c^2$: известны $d = ${d}$, $a = ${a}$, $b = ${b}$ — неизвестно только $c$.`,
              `$d^2 = a^2 + b^2 + c^2$: $d = ${d}$, $a = ${a}$, $b = ${b}$ are known — only $c$ is unknown.`,
            ),
            S(`$c^2 = ${d}^2 - ${a}^2 - ${b}^2 = ${d * d} - ${a * a} - ${b * b}$`),
            S(`$c^2 = ${d * d - a * a - b * b}$`),
          ),
          verify: `sqrt(${d}**2 - ${a}**2 - ${b}**2)`,
        },
    vol
      ? {
          ask: T(
            'Parallelepipedning hajmini toping.',
            'Найдите объём параллелепипеда.',
            'Find the volume of the box.',
          ),
          value: V,
          steps: [
            T(
              `${COND.uz}, uchinchi o'lcham $c = \\sqrt{${d}^2 - ${a}^2 - ${b}^2} = ${c}$.`,
              `${COND.ru} третье измерение $c = \\sqrt{${d}^2 - ${a}^2 - ${b}^2} = ${c}$.`,
              `${COND.en}, the third dimension is $c = \\sqrt{${d}^2 - ${a}^2 - ${b}^2} = ${c}$.`,
            ),
            S(`$V = abc = ${a}\\cdot ${b}\\cdot ${c} = ${V}$`),
          ],
          hints: H(
            T(
              `$V = abc$: $${a}$ va $${b}$ ma'lum, uchinchi o'lchamni diagonal $${d}$ orqali toping.`,
              `$V = abc$: $${a}$ и $${b}$ известны, третье измерение найдите через диагональ $${d}$.`,
              `$V = abc$: $${a}$ and $${b}$ are known; get the third dimension from the diagonal $${d}$.`,
            ),
            S(`$c = \\sqrt{${d}^2 - ${a}^2 - ${b}^2}$`),
            S(`$c = ${c}$, $V = ${a}\\cdot ${b}\\cdot ${c}$`),
          ),
          verify: `S(${a})*${b}*sqrt(${d}**2 - ${a}**2 - ${b}**2)`,
        }
      : {
          ask: T(
            "Parallelepipedning to'la sirti yuzini toping.",
            'Найдите площадь полной поверхности параллелепипеда.',
            'Find the total surface area of the box.',
          ),
          value: surf,
          steps: [
            findDiag
              ? T(
                  `${COND.uz}, o'lchamlar $${a}$, $${b}$, $${c}$.`,
                  `${COND.ru} измерения $${a}$, $${b}$, $${c}$.`,
                  `${COND.en}, the dimensions are $${a}$, $${b}$, $${c}$.`,
                )
              : T(
                  `${COND.uz}, uchinchi o'lcham $c = \\sqrt{${d}^2 - ${a}^2 - ${b}^2} = ${c}$.`,
                  `${COND.ru} третье измерение $c = \\sqrt{${d}^2 - ${a}^2 - ${b}^2} = ${c}$.`,
                  `${COND.en}, the third dimension is $c = \\sqrt{${d}^2 - ${a}^2 - ${b}^2} = ${c}$.`,
                ),
            S(`$S = 2(ab + bc + ac) = 2(${a * b} + ${b * c} + ${a * c}) = ${surf}$`),
          ],
          hints: H(
            findDiag
              ? T(
                  `6 ta yoq — 3 juft teng to'rtburchak: $${a}\\times ${b}$, $${b}\\times ${c}$, $${a}\\times ${c}$.`,
                  `6 граней — 3 пары равных прямоугольников: $${a}\\times ${b}$, $${b}\\times ${c}$, $${a}\\times ${c}$.`,
                  `6 faces — 3 pairs of equal rectangles: $${a}\\times ${b}$, $${b}\\times ${c}$, $${a}\\times ${c}$.`,
                )
              : T(
                  `$S = 2(ab + bc + ac)$: avval uchinchi o'lchamni diagonal $${d}$ orqali toping.`,
                  `$S = 2(ab + bc + ac)$: сначала найдите третье измерение через диагональ $${d}$.`,
                  `$S = 2(ab + bc + ac)$: first find the third dimension from the diagonal $${d}$.`,
                ),
            S(
              findDiag
                ? `$S = 2(${a}\\cdot ${b} + ${b}\\cdot ${c} + ${a}\\cdot ${c})$`
                : `$c = \\sqrt{${d}^2 - ${a}^2 - ${b}^2}$`,
            ),
            S(
              findDiag
                ? `$S = 2(${a * b} + ${b * c} + ${a * c})$`
                : `$c = ${c}$, $S = 2(${a}\\cdot ${b} + ${b}\\cdot ${c} + ${a}\\cdot ${c})$`,
            ),
          ),
          verify: findDiag
            ? `2*(${a}*${b} + ${b}*${c} + ${a}*${c})`
            : `(lambda w: 2*(${a}*${b} + (${a} + ${b})*w))(sqrt(${d}**2 - ${a}**2 - ${b}**2))`,
        },
  );
}

// ───────────────────────────── skills ─────────────────────────────

const msOpenPairs: SkillDef = {
  id: 'ms-open-pairs',
  title: T(
    'Ochiq topshiriqlar a) va b): tenglama, geometriya, matnli masala (7–9-sinf)',
    'Открытые задания а) и б): уравнения, геометрия, текстовые задачи (7–9 классы)',
    'Open tasks a) and b): equations, geometry, word problems (grades 7–9)',
  ),
  theory: T(
    "Milliy sertifikatning 36–45-topshiriqlari ikki qismdan iborat: a) va b) bir xil shartga ega, b) odatda a) ning davomi. Masalan: a) tenglamaning ildizlarini toping, b) ildizlar kvadratlarining yig'indisini toping; a) balandlikni toping, b) yuzni toping. Strategiya: 1) shartni bir marta diqqat bilan o'qing va barcha ma'lumotlarni yozib oling; 2) a) ni to'liq yeching va javobni tekshiring (o'rniga qo'yish, birliklar, ishora); 3) b) da a) natijasidan foydalaning, lekin uni qayta tekshiring — a) dagi xato b) ni ham buzadi; 4) har bir qism alohida baholanadi (1 ball), shuning uchun a) chiqmasa ham b) uchun kerakli kattalikni boshqa yo'l bilan toping. Foydali formulalar: Viyet teoremasi $x_1 + x_2 = -\\frac{b}{a}$, $x_1x_2 = \\frac{c}{a}$; $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$; Pifagor teoremasi; $S = \\frac{a + b}{2}h$; $r = \\frac{a + b - c}{2}$; $a_n = a_1 + (n - 1)d$, $S_n = \\frac{2a_1 + (n - 1)d}{2}n$; $S_n = \\frac{b_1(q^n - 1)}{q - 1}$; $P = \\frac{m}{n}$.",
    'Задания 36–45 Национального сертификата состоят из двух частей: а) и б) с общим условием, причём б) обычно продолжает а). Например: а) найдите корни уравнения, б) найдите сумму квадратов корней; а) найдите высоту, б) найдите площадь. Стратегия: 1) внимательно прочитайте условие один раз и выпишите все данные; 2) решите а) полностью и проверьте ответ (подстановкой, единицы, знак); 3) в б) используйте результат а), но перепроверьте его — ошибка в а) испортит и б); 4) каждая часть оценивается отдельно (1 балл), поэтому, если а) не получилось, найдите нужную для б) величину другим путём. Полезные формулы: теорема Виета $x_1 + x_2 = -\\frac{b}{a}$, $x_1x_2 = \\frac{c}{a}$; $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$; теорема Пифагора; $S = \\frac{a + b}{2}h$; $r = \\frac{a + b - c}{2}$; $a_n = a_1 + (n - 1)d$, $S_n = \\frac{2a_1 + (n - 1)d}{2}n$; $S_n = \\frac{b_1(q^n - 1)}{q - 1}$; $P = \\frac{m}{n}$.',
    'Tasks 36–45 of the National Certificate have two parts, a) and b), with one common condition; b) usually continues a). For example: a) find the roots of the equation, b) find the sum of the squares of the roots; a) find the height, b) find the area. Strategy: 1) read the condition carefully once and write down all the data; 2) solve a) completely and check the answer (substitution, units, sign); 3) in b) use the result of a), but re-check it — a mistake in a) spoils b) as well; 4) each part is scored separately (1 point), so if a) fails, find the quantity b) needs another way. Useful formulas: Vieta $x_1 + x_2 = -\\frac{b}{a}$, $x_1x_2 = \\frac{c}{a}$; $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$; the Pythagorean theorem; $S = \\frac{a + b}{2}h$; $r = \\frac{a + b - c}{2}$; $a_n = a_1 + (n - 1)d$, $S_n = \\frac{2a_1 + (n - 1)d}{2}n$; $S_n = \\frac{b_1(q^n - 1)}{q - 1}$; $P = \\frac{m}{n}$.',
  ),
  perLevel: BANK,
  templates: {
    easy: anyOf(
      quadRoots,
      linSystem,
      lineThrough,
      ineqInts,
      rightTri,
      rhombus,
      trapezoid,
      boatRiver,
      alloy,
      arithProg,
      geomProg,
      balls,
    ),
    medium: anyOf(
      quadRoots,
      linSystem,
      lineThrough,
      ineqInts,
      rightTri,
      rhombus,
      trapezoid,
      boatRiver,
      alloy,
      arithProg,
      geomProg,
      balls,
    ),
    hard: anyOf(
      quadRoots,
      linSystem,
      lineThrough,
      ineqInts,
      rightTri,
      rhombus,
      trapezoid,
      boatRiver,
      alloy,
      arithProg,
      geomProg,
      balls,
    ),
  },
};

const msOpenPairs11: SkillDef = {
  id: 'ms-open-pairs-11',
  title: T(
    'Ochiq topshiriqlar a) va b): logarifm, trigonometriya, hosila, stereometriya (10–11-sinf)',
    'Открытые задания а) и б): логарифмы, тригонометрия, производная, стереометрия (10–11 классы)',
    'Open tasks a) and b): logarithms, trigonometry, derivative, solid geometry (grades 10–11)',
  ),
  theory: T(
    "Yuqori sinf ochiq topshiriqlarida ham a) va b) bitta shartga ega. Ko'rsatkichli tenglama: $a^{2x} - Ba^x + C = 0$ da $t = a^x > 0$ almashtirish; b) da ildizlar ko'paytmasi — bu $x_1x_2$, $t_1t_2$ emas. Logarifmik tenglama: avval aniqlanish sohasi, keyin $\\log_a A + \\log_a B = \\log_a(AB)$; sohaga kirmagan ildiz tashlanadi. Trigonometriya: $\\sin^2\\alpha + \\cos^2\\alpha = 1$, ishora chorakka qarab; $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$, $\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha$; kesmadagi ildizlar umumiy yechimdan $k$ ni tanlab topiladi. Hosila: $f'(x) = 0$ — kritik nuqtalar; $f'$ ishorasi $+$ dan $-$ ga — maksimum; urinma $y = f(x_0) + f'(x_0)(x - x_0)$. Stereometriya: konusda $l^2 = r^2 + h^2$, $V = \\frac13\\pi r^2h$, $S_{\\text{yon}} = \\pi rl$; muntazam piramidada apofema $f^2 = h^2 + (\\frac a2)^2$, $S_{\\text{yon}} = 2af$; parallelepiped diagonali $d^2 = a^2 + b^2 + c^2$, $S = 2(ab + bc + ac)$.",
    "В открытых заданиях старших классов а) и б) тоже имеют общее условие. Показательное уравнение $a^{2x} - Ba^x + C = 0$: замена $t = a^x > 0$; в б) произведение корней — это $x_1x_2$, а не $t_1t_2$. Логарифмическое уравнение: сначала ОДЗ, затем $\\log_a A + \\log_a B = \\log_a(AB)$; корень вне ОДЗ отбрасывается. Тригонометрия: $\\sin^2\\alpha + \\cos^2\\alpha = 1$, знак — по четверти; $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$, $\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha$; корни на отрезке отбираются из общего решения подбором $k$. Производная: $f'(x) = 0$ — критические точки; смена знака $f'$ с $+$ на $-$ — максимум; касательная $y = f(x_0) + f'(x_0)(x - x_0)$. Стереометрия: в конусе $l^2 = r^2 + h^2$, $V = \\frac13\\pi r^2h$, $S_{\\text{бок}} = \\pi rl$; в правильной пирамиде апофема $f^2 = h^2 + (\\frac a2)^2$, $S_{\\text{бок}} = 2af$; диагональ параллелепипеда $d^2 = a^2 + b^2 + c^2$, $S = 2(ab + bc + ac)$.",
    "In the senior open tasks a) and b) also share one condition. Exponential equation $a^{2x} - Ba^x + C = 0$: substitute $t = a^x > 0$; in b) the product of the roots means $x_1x_2$, not $t_1t_2$. Logarithmic equation: first the domain, then $\\log_a A + \\log_a B = \\log_a(AB)$; a root outside the domain is discarded. Trigonometry: $\\sin^2\\alpha + \\cos^2\\alpha = 1$, the sign comes from the quadrant; $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$, $\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha$; roots on a segment are picked from the general solution by choosing $k$. Derivative: $f'(x) = 0$ gives the critical points; $f'$ changing from $+$ to $-$ is a maximum; the tangent is $y = f(x_0) + f'(x_0)(x - x_0)$. Solid geometry: in a cone $l^2 = r^2 + h^2$, $V = \\frac13\\pi r^2h$, $S_{\\text{lat}} = \\pi rl$; in a regular pyramid the apothem satisfies $f^2 = h^2 + (\\frac a2)^2$, $S_{\\text{lat}} = 2af$; a box diagonal $d^2 = a^2 + b^2 + c^2$, $S = 2(ab + bc + ac)$.",
  ),
  perLevel: BANK,
  templates: {
    easy: anyOf(expEq, logEq, trigValues, trigRoots, cubicExt, tangent, cone, pyramid, box),
    medium: anyOf(expEq, logEq, trigValues, trigRoots, cubicExt, tangent, cone, pyramid, box),
    hard: anyOf(expEq, logEq, trigValues, trigRoots, cubicExt, tangent, cone, pyramid, box),
  },
};

export const nationalPairSkills: SkillDef[] = [msOpenPairs, msOpenPairs11];
