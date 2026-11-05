/**
 * Abituriyent (DTM entrance test) practice bank: fast mixed test tasks and combinatorics/probability.
 * Original exam-style generators with time-saving notes; every answer is re-computed by SymPy (`verify`).
 */
import type { Draft, SkillDef } from '../gen/types';
import type { Rng } from '../gen/rng';
import { poly, pN, sN, cv } from '../gen/text';
import {
  BANK,
  C,
  FACT,
  H,
  S,
  T,
  fact,
  frac,
  gcd,
  kinds,
  lcm,
  mcf,
  mcn,
  modPy,
  par,
  powMod,
  pyRange,
  sumOf,
} from './bank-kit';

const DIG = pyRange(0, 9);
/** Counts v in 1..999 with f(v) true (mathcore has no range()). */
const count999 = (cond: string) =>
  `(lambda D, f: [1 for p in D for q in D for s in D if f(100*p + 10*q + s)].count(1))(${DIG}, lambda v: ${cond})`;
const F = (n: number | string) => `f(${n})`;
/** Binds the factorial lambda once as f (keeps verify code short). */
const withF = (e: string) => `(lambda f: ${e})(${FACT})`;
const Cpy = (n: number, k: number) => `f(${n})//(f(${k})*f(${n - k}))`;
const digitsOf = (ns: number[]) => [...new Set([...ns, ...pyRangeArr(0, 9)])];
const pyRangeArr = (lo: number, hi: number) =>
  Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
const tip = (uz: string, ru: string, en: string) =>
  T(`Tezkor usul: ${uz}`, `Экономия времени: ${ru}`, `Time saver: ${en}`);

// ───────────────────────────── 9. Fast mixed test tasks ─────────────────────────────

function lastDigitPow(r: Rng): Draft {
  const a = r.int(2, 9);
  const n = r.int(21, 199);
  const ans = powMod(a, n, 10);
  const cyc: number[] = [];
  for (let k = 1; k <= 4; k++) cyc.push(powMod(a, k, 10));
  const rem = n % 4;
  return mcn(
    T(
      `$${a}^{${n}}$ sonining oxirgi raqamini toping.`,
      `Найдите последнюю цифру числа $${a}^{${n}}$.`,
      `Find the last digit of $${a}^{${n}}$.`,
    ),
    ans,
    digitsOf([
      (a * n) % 10,
      powMod(a, rem, 10),
      a,
      cyc[(rem + 1) % 4] ?? 0,
      cyc[(rem + 2) % 4] ?? 0,
    ]),
    [
      T(
        `$${a}$ ning darajalari oxirgi raqamlari: $${cyc.join(',\\ ')}$, keyin takrorlanadi (davr $4$ yoki undan kichik).`,
        `Последние цифры степеней $${a}$: $${cyc.join(',\\ ')}$, далее повторяются (период $4$ или меньше).`,
        `The last digits of powers of $${a}$ are $${cyc.join(',\\ ')}$, then they repeat (period $4$ or less).`,
      ),
      T(
        `$${n} = 4\\cdot ${Math.floor(n / 4)} + ${rem}$, demak oxirgi raqam ${rem === 0 ? "davrning to'rtinchisi" : `davrning ${rem}-si`}: $${ans}$.`,
        `$${n} = 4\\cdot ${Math.floor(n / 4)} + ${rem}$, значит последняя цифра — ${rem === 0 ? 'четвёртая в цикле' : `${rem}-я в цикле`}: $${ans}$.`,
        `$${n} = 4\\cdot ${Math.floor(n / 4)} + ${rem}$, so the last digit is the ${rem === 0 ? '4th' : rem === 1 ? '1st' : rem === 2 ? '2nd' : '3rd'} in the cycle: $${ans}$.`,
      ),
      tip(
        "darajani hisoblamang, faqat ko'rsatkichning $4$ ga bo'lgandagi qoldig'iga qarang (qoldiq $0$ bo'lsa — $4$-o'rin).",
        'не вычисляйте степень — смотрите только на остаток показателя при делении на $4$ (остаток $0$ — четвёртое место).',
        'never compute the power — only the remainder of the exponent mod $4$ matters (remainder $0$ means the 4th place).',
      ),
    ],
    H(
      T(
        'Oxirgi raqamlar davriy takrorlanadi.',
        'Последние цифры повторяются периодически.',
        'Last digits repeat periodically.',
      ),
      S(`$${a}^1, ${a}^2, ${a}^3, ${a}^4$`),
      S(`$${n} : 4$`),
    ),
    modPy(`${a}**${n}`, 10),
  );
}

/** Largest divisor of n smaller than n (a common divisor that is not the greatest). */
const properDiv = (n: number) => {
  for (let d = Math.floor(n / 2); d > 1; d--) if (n % d === 0) return d;
  return 1;
};

function gcdLcmPair(r: Rng): Draft {
  for (;;) {
    const g = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 12, 15]);
    const u = r.int(2, 9);
    const v = r.int(2, 9);
    if (gcd(u, v) !== 1 || u === v) continue;
    const A = g * u;
    const B = g * v;
    const askL = r.int(0, 1) === 0;
    const L = lcm(A, B);
    return mcn(
      T(
        `$${A}$ va $${B}$ sonlarining ${askL ? 'EKUKini' : 'EKUBini'} toping.`,
        `Найдите ${askL ? 'НОК' : 'НОД'} чисел $${A}$ и $${B}$.`,
        `Find the ${askL ? 'LCM' : 'GCD'} of $${A}$ and $${B}$.`,
      ),
      askL ? L : g,
      // Named mistakes. LCM: multiplying without dividing by the GCD (A·B), answering the GCD,
      // a common multiple that is not the least (2L), the larger number times the other cofactor.
      // GCD: answering the LCM, a common divisor that is not the greatest, the difference A−B
      // (a half-done Euclid step), the smaller number.
      askL
        ? [A * B, g, L * 2, Math.max(A, B) * Math.min(u, v), L / 2]
        : [L, properDiv(g), Math.abs(A - B), Math.min(A, B), g * 2].filter((d) => d > 1),
      [
        S(`$${A} = ${g}\\cdot ${u},\\quad ${B} = ${g}\\cdot ${v}$, $\\gcd(${u}, ${v}) = 1$`),
        askL
          ? T(
              `EKUB $= ${g}$, EKUK $= \\frac{${A}\\cdot ${B}}{${g}} = ${L}$.`,
              `НОД $= ${g}$, НОК $= \\frac{${A}\\cdot ${B}}{${g}} = ${L}$.`,
              `GCD $= ${g}$, LCM $= \\frac{${A}\\cdot ${B}}{${g}} = ${L}$.`,
            )
          : T(`EKUB $= ${g}$.`, `НОД $= ${g}$.`, `GCD $= ${g}$.`),
        tip(
          `$\\text{EKUB}\\cdot\\text{EKUK} = a\\cdot b$ — biri ma'lum bo'lsa, ikkinchisi darhol topiladi.`,
          `$\\text{НОД}\\cdot\\text{НОК} = a\\cdot b$ — зная одно, сразу находим другое.`,
          `$\\text{GCD}\\cdot\\text{LCM} = a\\cdot b$ — knowing one gives the other at once.`,
        ),
      ],
      H(
        T(
          "Sonlarni umumiy ko'paytuvchi orqali yozing.",
          'Запишите числа через общий множитель.',
          'Write both numbers via a common factor.',
        ),
        askL
          ? T(
              `$${Math.max(A, B)}$ ning karralilarini yozing: $${Math.max(A, B)},\\ 2\\cdot ${Math.max(A, B)},\\ 3\\cdot ${Math.max(A, B)},\\ \\dots$ — qaysi biri birinchi bo'lib $${Math.min(A, B)}$ ga bo'linadi?`,
              `Выписывайте кратные $${Math.max(A, B)}$: $${Math.max(A, B)},\\ 2\\cdot ${Math.max(A, B)},\\ 3\\cdot ${Math.max(A, B)},\\ \\dots$ — какое первым делится на $${Math.min(A, B)}$?`,
              `List multiples of $${Math.max(A, B)}$: $${Math.max(A, B)},\\ 2\\cdot ${Math.max(A, B)},\\ 3\\cdot ${Math.max(A, B)},\\ \\dots$ — which is the first one divisible by $${Math.min(A, B)}$?`,
            )
          : T(
              `$${Math.min(A, B)}$ ning bo'luvchilarini kattasidan boshlab $${Math.max(A, B)}$ ga bo'linishini tekshiring.`,
              `Проверяйте делители $${Math.min(A, B)}$, начиная с наибольшего: делится ли на них $${Math.max(A, B)}$?`,
              `Test the divisors of $${Math.min(A, B)}$, largest first: which one also divides $${Math.max(A, B)}$?`,
            ),
        askL
          ? T(
              `$\\frac{${A}}{${B}}$ ni qisqartiring: $\\frac{${u}}{${v}}$. EKUK $= ${A}\\cdot ${v}$.`,
              `Сократите $\\frac{${A}}{${B}}$ до $\\frac{${u}}{${v}}$. НОК $= ${A}\\cdot ${v}$.`,
              `Reduce $\\frac{${A}}{${B}}$ to $\\frac{${u}}{${v}}$. Then LCM $= ${A}\\cdot ${v}$.`,
            )
          : T(
              `$\\frac{${A}}{${B}}$ ni qisqartiring: $\\frac{${u}}{${v}}$ — qanday songa qisqardi?`,
              `Сократите $\\frac{${A}}{${B}}$ до $\\frac{${u}}{${v}}$ — на какое число сократили?`,
              `Reduce $\\frac{${A}}{${B}}$ to $\\frac{${u}}{${v}}$ — which number did you cancel?`,
            ),
      ),
      askL ? `S(${A}).lcm(${B})` : `S(${A}).gcd(${B})`,
      { pos: true },
    );
  }
}

function remainderLinear(r: Rng): Draft {
  const m = r.int(5, 13);
  const rem = r.int(1, m - 1);
  const k = r.int(2, 9);
  const s = r.int(1, 15);
  const raw = k * rem + s;
  const ans = raw % m;
  const x0 = m * 7 + rem;
  return mcn(
    T(
      `$n$ sonini $${m}$ ga bo'lganda qoldiq $${rem}$ chiqadi. $${cv(k, 'n')} + ${s}$ ni $${m}$ ga bo'lgandagi qoldiqni toping.`,
      `Число $n$ при делении на $${m}$ даёт остаток $${rem}$. Найдите остаток от деления $${cv(k, 'n')} + ${s}$ на $${m}$.`,
      `When $n$ is divided by $${m}$ the remainder is $${rem}$. Find the remainder when $${cv(k, 'n')} + ${s}$ is divided by $${m}$.`,
    ),
    ans,
    digitsOf([raw, (rem + s) % m, (k * rem) % m, (ans + 1) % m]).filter((d) => d < m),
    [
      S(
        `$n = ${cv(m, 'q')} + ${rem} \\Rightarrow ${cv(k, 'n')} + ${s} = ${m}\\cdot ${cv(k, 'q')} + ${raw}$`,
      ),
      S(`$${raw} = ${m}\\cdot ${Math.floor(raw / m)} + ${ans}$`),
      tip(
        `$n$ o'rniga eng kichik mos son $n = ${rem}$ ni qo'yish kifoya: $${k}\\cdot ${rem} + ${s} = ${raw}$, qoldig'i $${ans}$.`,
        `достаточно подставить простейшее подходящее $n = ${rem}$: $${k}\\cdot ${rem} + ${s} = ${raw}$, остаток $${ans}$.`,
        `just substitute the simplest valid $n = ${rem}$: $${k}\\cdot ${rem} + ${s} = ${raw}$, remainder $${ans}$.`,
      ),
    ],
    H(
      S(`$n = ${cv(m, 'q')} + ${rem}$`),
      T(
        `$${m}$ ga karrali qismni tashlab yuboring.`,
        `Отбросьте часть, кратную $${m}$.`,
        `Drop the part divisible by $${m}$.`,
      ),
      S(`$${raw} : ${m}$`),
    ),
    modPy(`${k}*${x0} + ${s}`, m),
  );
}

function squaresDiff(r: Rng): Draft {
  const sumMode = r.int(0, 1) === 0;
  const m = sumMode ? r.int(51, 97) : r.int(20, 99);
  const n = sumMode ? 100 - m : m - r.pick([1, 2, 3, 4, 5, 10]);
  const ans = m * m - n * n;
  return mcn(
    T(
      `Hisoblang: $${m}^2 - ${n}^2$.`,
      `Вычислите $${m}^2 - ${n}^2$.`,
      `Evaluate $${m}^2 - ${n}^2$.`,
    ),
    ans,
    [(m - n) ** 2, (m - n) * 100 + 100, ans + 10, ans - 100, (m + n) * 2],
    [
      S(`$${m}^2 - ${n}^2 = (${m} - ${n})(${m} + ${n}) = ${m - n}\\cdot ${m + n} = ${ans}$`),
      tip(
        'kvadratlarni alohida hisoblamang — kvadratlar ayirmasi formulasi bir qadamda beradi.',
        'не возводите в квадрат по отдельности — формула разности квадратов даёт ответ за шаг.',
        'do not square separately — the difference-of-squares formula gives it in one step.',
      ),
    ],
    H(
      S('$a^2 - b^2 = (a - b)(a + b)$'),
      S(`$${m} - ${n} = ${m - n}$`),
      S(`$${m} + ${n} = ${m + n}$`),
    ),
    `${m}**2 - ${n}**2`,
  );
}

function missingDigit(r: Rng): Draft {
  for (;;) {
    const k = r.pick([9, 3, 4, 6]);
    const d1 = r.int(1, 9);
    const d2 = r.int(0, 9);
    const d4 = r.int(0, 9);
    // number d1 d2 * d4 (4 digits, * in the hundreds... tens place)
    const val = (d: number) => 1000 * d1 + 100 * d2 + 10 * d + d4;
    const ok = pyRangeArr(0, 9).filter((d) => val(d) % k === 0);
    if (!ok.length) continue;
    const ans = Math.max(...ok);
    const askSum = ok.length > 1 && r.int(0, 1) === 0;
    const res = askSum ? ok.reduce((s, v) => s + v, 0) : ans;
    const rule: Record<number, [string, string, string]> = {
      9: [
        "raqamlar yig'indisi $9$ ga bo'linadi",
        'сумма цифр делится на $9$',
        'the digit sum is divisible by $9$',
      ],
      3: [
        "raqamlar yig'indisi $3$ ga bo'linadi",
        'сумма цифр делится на $3$',
        'the digit sum is divisible by $3$',
      ],
      4: [
        "oxirgi ikki raqamdan tuzilgan son $4$ ga bo'linadi",
        'число из двух последних цифр делится на $4$',
        'the number formed by the last two digits is divisible by $4$',
      ],
      6: [
        "son juft va raqamlar yig'indisi $3$ ga bo'linadi",
        'число чётно и сумма цифр делится на $3$',
        'the number is even and its digit sum is divisible by $3$',
      ],
    };
    const [ru1, ru2, ru3] = rule[k]!;
    const N = `\\overline{${d1}${d2}*${d4}}`;
    return mcn(
      askSum
        ? T(
            `$${N}$ son $${k}$ ga bo'linishi uchun $*$ o'rniga qo'yish mumkin bo'lgan barcha raqamlar yig'indisini toping.`,
            `Найдите сумму всех цифр, которые можно поставить вместо $*$, чтобы число $${N}$ делилось на $${k}$.`,
            `Find the sum of all digits that can replace $*$ so that $${N}$ is divisible by $${k}$.`,
          )
        : T(
            `$${N}$ son $${k}$ ga bo'linadi. $*$ o'rnidagi eng katta raqamni toping.`,
            `Число $${N}$ делится на $${k}$. Найдите наибольшую цифру, которая может стоять вместо $*$.`,
            `The number $${N}$ is divisible by $${k}$. Find the largest digit that can replace $*$.`,
          ),
      res,
      askSum
        ? [ans, res + 9, res - ans + 1, ok.length]
        : [Math.min(...ok), ans === 9 ? 0 : 9, ans - 1, ans + 1],
      [
        T(`Belgi: ${ru1}.`, `Признак: ${ru2}.`, `Rule: ${ru3}.`),
        T(
          `Mos raqamlar: $${ok.join(',\\ ')}$.`,
          `Подходят цифры: $${ok.join(',\\ ')}$.`,
          `Suitable digits: $${ok.join(',\\ ')}$.`,
        ),
        askSum
          ? S(`$${ok.join(' + ')} = ${res}$`)
          : T(`Eng kattasi: $${ans}$.`, `Наибольшая: $${ans}$.`, `The largest: $${ans}$.`),
      ],
      H(
        T(
          `$${k}$ ga bo'linish belgisini eslang.`,
          `Вспомните признак делимости на $${k}$.`,
          `Recall the divisibility rule for $${k}$.`,
        ),
        T(
          'Raqamlarni $9$ dan pastga tekshiring.',
          'Проверяйте цифры от $9$ вниз.',
          'Test digits from $9$ downwards.',
        ),
        S(`$${N}$`),
      ),
      askSum
        ? `(lambda g: g(g, [d for d in ${DIG} if ${modPy(`${1000 * d1 + 100 * d2 + d4} + 10*d`, k)} == 0]))(lambda g, t: 0 if t == [] else t[0] + g(g, t[1:]))`
        : `Max(*[d for d in ${DIG} if ${modPy(`${1000 * d1 + 100 * d2 + d4} + 10*d`, k)} == 0])`,
      { pos: !askSum && ans > 0 },
    );
  }
}

function absSymmetric(r: Rng): Draft {
  const k = r.pick([1, 2, 3]);
  const c = r.int(-9, 12);
  const b = r.int(1, 15);
  const a = k * c;
  // |kx − a| = b → x = (a ± b)/k, sum = 2a/k = 2c
  const r1 = (a + b) / k;
  const r2 = (a - b) / k;
  const ans = 2 * c;
  const lhs = `|${poly([k, 'x'], [-a, ''])}|`;
  return mcn(
    T(
      `$${lhs} = ${b}$ tenglama ildizlarining yig'indisini toping.`,
      `Найдите сумму корней уравнения $${lhs} = ${b}$.`,
      `Find the sum of the roots of $${lhs} = ${b}$.`,
    ),
    ans,
    [r1, (a + b) / k + 1, 2 * b, c, a],
    [
      T(
        `Ikki holat: $${poly([k, 'x'], [-a, ''])} = ${b}$ yoki $${poly([k, 'x'], [-a, ''])} = -${b}$; ildizlar $${frac(a + b, k)}$ va $${frac(a - b, k)}$.`,
        `Два случая: $${poly([k, 'x'], [-a, ''])} = ${b}$ или $${poly([k, 'x'], [-a, ''])} = -${b}$; корни $${frac(a + b, k)}$ и $${frac(a - b, k)}$.`,
        `Two cases: $${poly([k, 'x'], [-a, ''])} = ${b}$ or $${poly([k, 'x'], [-a, ''])} = -${b}$; roots $${frac(a + b, k)}$ and $${frac(a - b, k)}$.`,
      ),
      S(
        `$${frac(a + b, k)} + ${r2 < 0 ? `\\left(${frac(a - b, k)}\\right)` : frac(a - b, k)} = ${ans}$`,
      ),
      tip(
        `ildizlar $x = ${c}$ nuqtaga nisbatan simmetrik, shuning uchun yig'indi $2\\cdot ${par(c)} = ${ans}$ — yechmasdan.`,
        `корни симметричны относительно $x = ${c}$, поэтому сумма $2\\cdot ${par(c)} = ${ans}$ — без решения.`,
        `the roots are symmetric about $x = ${c}$, so the sum is $2\\cdot ${par(c)} = ${ans}$ — no solving needed.`,
      ),
    ],
    H(
      T(
        `Modul ichidagi ifoda $\\pm ${b}$ ga teng.`,
        `Выражение под модулем равно $\\pm ${b}$.`,
        `The expression inside equals $\\pm ${b}$.`,
      ),
      T('Simmetriya markazi qayerda?', 'Где центр симметрии?', 'Where is the centre of symmetry?'),
      S(`$x = ${c}$`),
    ),
    sumOf(`solve((${k}*x -${pN(a)})**2 - ${b * b}, x)`),
  );
}

function sqrtSubst(r: Rng): Draft {
  for (;;) {
    const p = r.int(1, 6);
    const q = r.int(0, 2) === 0 ? -r.int(1, 6) : r.int(1, 7);
    if (p === q) continue;
    const s = p + q;
    const pr = p * q;
    const roots = [p, q].filter((t) => t >= 0).map((t) => t * t);
    const ans = roots.reduce((a, b) => a + b, 0);
    const eq = `x ${s > 0 ? '-' : '+'} ${cv(Math.abs(s) === 1 ? '' : Math.abs(s), '\\sqrt')}{x} ${pr >= 0 ? '+' : '-'} ${Math.abs(pr)} = 0`;
    if (s === 0) continue;
    return mcn(
      T(
        `$${eq}$ tenglama ildizlari yig'indisini toping.`,
        `Найдите сумму корней уравнения $${eq}$.`,
        `Find the sum of the roots of $${eq}$.`,
      ),
      ans,
      [p + q, p * p + q * q, ans + 1, p * q],
      [
        T(
          `$t = \\sqrt{x} \\ge 0$: $${poly([1, 't^2'], [-s, 't'], [pr, ''])} = 0$, $t = ${p}$ yoki $t = ${q}$.`,
          `$t = \\sqrt{x} \\ge 0$: $${poly([1, 't^2'], [-s, 't'], [pr, ''])} = 0$, $t = ${p}$ или $t = ${q}$.`,
          `$t = \\sqrt{x} \\ge 0$: $${poly([1, 't^2'], [-s, 't'], [pr, ''])} = 0$, $t = ${p}$ or $t = ${q}$.`,
        ),
        q < 0
          ? T(
              `$t = ${q} < 0$ mos emas. $x = ${p}^2 = ${ans}$.`,
              `$t = ${q} < 0$ не подходит. $x = ${p}^2 = ${ans}$.`,
              `$t = ${q} < 0$ is impossible. $x = ${p}^2 = ${ans}$.`,
            )
          : T(
              `$x = ${p * p}$ yoki $x = ${q * q}$: $${p * p} + ${q * q} = ${ans}$.`,
              `$x = ${p * p}$ или $x = ${q * q}$: $${p * p} + ${q * q} = ${ans}$.`,
              `$x = ${p * p}$ or $x = ${q * q}$: $${p * p} + ${q * q} = ${ans}$.`,
            ),
        tip(
          "$x$ va $\\sqrt{x}$ qatnashsa — darhol $t = \\sqrt{x}$ almashtiring; $t$ lar yig'indisi javob emas!",
          'если есть $x$ и $\\sqrt{x}$ — сразу замена $t = \\sqrt{x}$; сумма $t$ — ещё не ответ!',
          'when $x$ and $\\sqrt{x}$ appear, substitute $t = \\sqrt{x}$ at once; the sum of the $t$ values is not the answer!',
        ),
      ],
      H(
        S(`$t = \\sqrt{x}$: $${poly([1, 't^2'], [-s, 't'], [pr, ''])} = 0$`),
        T(
          `$t \\ge 0$ — kvadrat tenglama ildizlarining ishorasini tekshiring (Viyet: ko'paytma $${pr}$).`,
          `$t \\ge 0$ — проверьте знаки корней квадратного уравнения (по Виету произведение $${pr}$).`,
          `$t \\ge 0$ — check the signs of the roots of the quadratic (by Vieta their product is $${pr}$).`,
        ),
        S(`$t = ${p}$${q >= 0 ? `, $t = ${q}$` : ''}; $x = t^2$`),
      ),
      sumOf(`[v**2 for v in solve(t**2 -${pN(s)}*t ${sN(pr)}, t) if v >= 0]`),
    );
  }
}

interface Simp {
  e: string;
  py: string;
  res: (a: number, b: number) => number;
  how: string;
}
const SIMP: Simp[] = [
  {
    e: '\\frac{a^2 - b^2}{a - b} - b',
    py: '(A**2 - B**2)/(A - B) - B',
    res: (a) => a,
    how: 'a + b - b = a',
  },
  {
    e: '\\frac{a^3 - b^3}{a - b} - ab',
    py: '(A**3 - B**3)/(A - B) - A*B',
    res: (a, b) => a * a + b * b,
    how: 'a^2 + ab + b^2 - ab = a^2 + b^2',
  },
  {
    e: '(a + b)^2 - (a - b)^2',
    py: '(A + B)**2 - (A - B)**2',
    res: (a, b) => 4 * a * b,
    how: '4ab',
  },
  {
    e: '\\frac{a^3 + b^3}{a + b} + ab',
    py: '(A**3 + B**3)/(A + B) + A*B',
    res: (a, b) => a * a + b * b,
    how: 'a^2 - ab + b^2 + ab = a^2 + b^2',
  },
  {
    e: '\\frac{a^2 + 2ab + b^2}{a + b} - 2b',
    py: '(A**2 + 2*A*B + B**2)/(A + B) - 2*B',
    res: (a, b) => a - b,
    how: 'a + b - 2b = a - b',
  },
  {
    e: '\\frac{(a + b)^2 - 4ab}{a - b}',
    py: '((A + B)**2 - 4*A*B)/(A - B)',
    res: (a, b) => a - b,
    how: '\\frac{(a - b)^2}{a - b} = a - b',
  },
  {
    e: '(a - b)(a + b) + b^2',
    py: '(A - B)*(A + B) + B**2',
    res: (a) => a * a,
    how: 'a^2 - b^2 + b^2 = a^2',
  },
];
function simplifyAt(r: Rng): Draft {
  for (;;) {
    const s = r.pick(SIMP);
    const a = r.int(-12, 25);
    const b = r.int(-12, 25);
    if (a === b || a === -b || a === 0 || b === 0) continue;
    const ans = s.res(a, b);
    return mcn(
      T(
        `$a = ${a}$, $b = ${b}$ bo'lganda $${s.e}$ ifodaning qiymatini toping.`,
        `Найдите значение выражения $${s.e}$ при $a = ${a}$, $b = ${b}$.`,
        `Find the value of $${s.e}$ for $a = ${a}$, $b = ${b}$.`,
      ),
      ans,
      [ans + 2 * b, -ans, ans + b, ans - a, a * b],
      [
        T(
          `Avval soddalashtiramiz: $${s.e} = ${s.how}$.`,
          `Сначала упростим: $${s.e} = ${s.how}$.`,
          `Simplify first: $${s.e} = ${s.how}$.`,
        ),
        T(
          `Qiymatlarni qo'yamiz: $${ans}$.`,
          `Подставляем значения: $${ans}$.`,
          `Substitute: $${ans}$.`,
        ),
        tip(
          "sonlarni darhol qo'ymang — qisqa ko'paytirish formulalari bilan avval soddalashtiring.",
          'не подставляйте числа сразу — сначала упростите по формулам сокращённого умножения.',
          'do not plug in at once — simplify with the special-product formulas first.',
        ),
      ],
      H(
        T(
          "Qisqa ko'paytirish formulalari.",
          'Формулы сокращённого умножения.',
          'Special-product formulas.',
        ),
        S(`$${s.e} = ${s.how}$`),
        S(`$a = ${a},\\ b = ${b}$`),
      ),
      s.py.replace(/A/g, `S(${a})`).replace(/B/g, `S(${b})`),
    );
  }
}

function powRemainder(r: Rng): Draft {
  for (;;) {
    const m = r.pick([3, 5, 7, 9, 11, 13]);
    const a = r.int(2, 12);
    if (gcd(a, m) !== 1 || a % m === 1) continue;
    const n = r.int(20, 120);
    const ans = powMod(a, n, m);
    const cyc: number[] = [];
    let v = 1;
    for (let k = 1; k <= 12; k++) {
      v = (v * a) % m;
      cyc.push(v);
      if (v === 1) break;
    }
    const per = cyc.length;
    return mcn(
      T(
        `$${a}^{${n}}$ ni $${m}$ ga bo'lgandagi qoldiqni toping.`,
        `Найдите остаток от деления $${a}^{${n}}$ на $${m}$.`,
        `Find the remainder when $${a}^{${n}}$ is divided by $${m}$.`,
      ),
      ans,
      digitsOf([powMod(a, n % m, m), (a * n) % m, (ans + 1) % m, n % m]).filter((d) => d < m),
      [
        T(
          `$${a}$ ning darajalari qoldiqlari ($\\bmod ${m}$): $${cyc.join(',\\ ')}$ — davr $${per}$.`,
          `Остатки степеней $${a}$ по модулю $${m}$: $${cyc.join(',\\ ')}$ — период $${per}$.`,
          `Remainders of powers of $${a}$ mod $${m}$: $${cyc.join(',\\ ')}$ — period $${per}$.`,
        ),
        T(
          `$${n} = ${per}\\cdot ${Math.floor(n / per)} + ${n % per}$, demak qoldiq $${ans}$.`,
          `$${n} = ${per}\\cdot ${Math.floor(n / per)} + ${n % per}$, значит остаток $${ans}$.`,
          `$${n} = ${per}\\cdot ${Math.floor(n / per)} + ${n % per}$, so the remainder is $${ans}$.`,
        ),
        tip(
          "qoldiq $1$ ga teng bo'lgan darajani toping — undan keyin hammasi takrorlanadi.",
          'найдите степень с остатком $1$ — дальше всё повторяется.',
          'find the power with remainder $1$ — after it everything repeats.',
        ),
      ],
      H(
        T(
          'Kichik darajalarning qoldiqlarini yozing.',
          'Выпишите остатки небольших степеней.',
          'List the remainders of small powers.',
        ),
        T('Davrni toping.', 'Найдите период.', 'Find the period.'),
        S(`$${n} : ${per}$`),
      ),
      modPy(`${a}**${n}`, m),
    );
  }
}

function gcdWord(r: Rng): Draft {
  for (;;) {
    const kind = r.int(0, 1);
    if (kind === 0) {
      const g = r.int(4, 18);
      const u = r.int(2, 7);
      const v = r.int(2, 7);
      if (gcd(u, v) !== 1 || u === v) continue;
      const A = g * u;
      const B = g * v;
      return mcn(
        T(
          `$${A}$ ta olma va $${B}$ ta nokdan bir xil sovg'alar tayyorlanadi (hamma meva ishlatiladi). Eng ko'pi bilan nechta sovg'a tayyorlash mumkin?`,
          `Из $${A}$ яблок и $${B}$ груш составляют одинаковые подарки (все фрукты используются). Какое наибольшее число подарков можно составить?`,
          `Identical gift bags are made from $${A}$ apples and $${B}$ pears (all fruit is used). What is the greatest number of bags?`,
        ),
        g,
        // Mistakes: the LCM instead of the GCD, the fruit per bag (u + v), a common divisor that
        // is not the greatest, the difference A − B.
        [lcm(A, B), u + v, properDiv(g), Math.abs(A - B), 2 * g].filter((d) => d > 1),
        [
          T(
            "Sovg'alar soni ikkala sonning umumiy bo'luvchisi; eng kattasi — EKUB.",
            'Число подарков — общий делитель обоих чисел; наибольшее — НОД.',
            'The number of bags is a common divisor of both numbers; the greatest is the GCD.',
          ),
          S(`$\\gcd(${A}, ${B}) = ${g}$`),
          T(
            `Har bir sovg'ada $${u}$ ta olma va $${v}$ ta nok.`,
            `В каждом подарке $${u}$ яблок и $${v}$ груш.`,
            `Each bag has $${u}$ apples and $${v}$ pears.`,
          ),
        ],
        H(
          T(
            '"Eng ko\'p teng guruh" — EKUB.',
            '«Наибольшее число равных групп» — НОД.',
            '"Greatest number of equal groups" means GCD.',
          ),
          T(
            `$${A}$ va $${B}$ ning umumiy bo'luvchilarini kattasidan boshlab tekshiring.`,
            `Проверяйте общие делители $${A}$ и $${B}$, начиная с наибольшего.`,
            `Test common divisors of $${A}$ and $${B}$, starting from the largest.`,
          ),
          T(
            `Sovg'alar soni topilgach, har biridagi olma va nok soni butun chiqishini tekshiring.`,
            `Найдя число подарков, проверьте, что яблок и груш в каждом — целое число.`,
            `Once you have the number of bags, check that each gets a whole number of apples and pears.`,
          ),
        ),
        `S(${A}).gcd(${B})`,
        { pos: true },
      );
    }
    const a = r.pick([6, 8, 9, 10, 12, 15, 18, 20, 24]);
    const b = r.pick([8, 10, 12, 14, 15, 16, 21, 25, 30]);
    if (a === b || lcm(a, b) > 240) continue;
    const L = lcm(a, b);
    return mcn(
      T(
        `Bekatdan birinchi avtobus har $${a}$ daqiqada, ikkinchisi har $${b}$ daqiqada jo'naydi. Soat 8:00 da ikkalasi birga jo'nadi. Necha daqiqadan keyin ular yana birga jo'naydi?`,
        `С остановки первый автобус отходит каждые $${a}$ мин, второй — каждые $${b}$ мин. В 8:00 они отошли одновременно. Через сколько минут они снова отойдут одновременно?`,
        `From a stop, bus A leaves every $${a}$ minutes and bus B every $${b}$ minutes. They left together at 8:00. After how many minutes do they next leave together?`,
      ),
      L,
      [a * b, gcd(a, b), a + b, L * 2],
      [
        T(
          "Kerakli vaqt ikkala songa bo'linadi; eng kichigi — EKUK.",
          'Нужное время делится на оба числа; наименьшее — НОК.',
          'The time must be divisible by both numbers; the least such is the LCM.',
        ),
        S(`$\\operatorname{lcm}(${a}, ${b}) = \\frac{${a}\\cdot ${b}}{${gcd(a, b)}} = ${L}$`),
      ],
      H(
        T('"Yana birga" — EKUK.', '«Снова вместе» — НОК.', '"Together again" means LCM.'),
        S(`$\\gcd(${a}, ${b}) = ${gcd(a, b)}$`),
        S(`$\\frac{${a * b}}{${gcd(a, b)}}$`),
      ),
      `S(${a}).lcm(${b})`,
      { pos: true },
    );
  }
}

function divisorsCount(r: Rng): Draft {
  for (;;) {
    const e2 = r.int(0, 4);
    const e3 = r.int(0, 3);
    const p = r.pick([5, 7]);
    const ep = r.int(0, 2);
    const N = 2 ** e2 * 3 ** e3 * p ** ep;
    if (N > 999 || N < 12) continue;
    const ans = (e2 + 1) * (e3 + 1) * (ep + 1);
    const fac = [e2 ? `2^{${e2}}` : '', e3 ? `3^{${e3}}` : '', ep ? `${p}^{${ep}}` : '']
      .filter(Boolean)
      .join('\\cdot ');
    return mcn(
      T(
        `$${N}$ sonining nechta natural bo'luvchisi bor?`,
        `Сколько натуральных делителей у числа $${N}$?`,
        `How many positive divisors does $${N}$ have?`,
      ),
      ans,
      [e2 + e3 + ep, ans - 2, e2 * e3 * Math.max(ep, 1), ans + 1, ans - 1],
      [
        S(`$${N} = ${fac}$`),
        S(
          `$\\tau = ${[e2, e3, ep]
            .filter(Boolean)
            .map((e) => `(${e} + 1)`)
            .join('\\cdot ')} = ${ans}$`,
        ),
        tip(
          "bo'luvchilarni sanab chiqmang — tub ko'paytuvchilarga ajrating va daraja ko'rsatkichlariga $1$ qo'shib ko'paytiring.",
          'не перебирайте делители — разложите на простые множители и перемножьте показатели, увеличенные на $1$.',
          'do not list the divisors — factor into primes and multiply the exponents each increased by $1$.',
        ),
      ],
      H(
        T(
          "Tub ko'paytuvchilarga ajrating.",
          'Разложите на простые множители.',
          'Factor into primes.',
        ),
        S('$\\tau(p^aq^b) = (a + 1)(b + 1)$'),
        S(`$${N} = ${fac}$`),
      ),
      count999(`v > 0 and ${N} - v*(${N}//v) == 0`),
      { pos: true },
    );
  }
}

function countDivisible(r: Rng): Draft {
  for (;;) {
    const N = 10 * r.int(10, 99);
    const a = r.pick([2, 3, 4, 5, 6, 7]);
    const b = r.pick([3, 5, 7, 9, 11]);
    if (a === b || b % a === 0 || a % b === 0) continue;
    const L = lcm(a, b);
    const neither = r.int(0, 1) === 0;
    const either = Math.floor(N / a) + Math.floor(N / b) - Math.floor(N / L);
    const ans = neither ? N - either : either;
    const cond = `v > 0 and v <= ${N} and ${neither ? 'not ' : ''}(${modPy('v', a)} == 0 or ${modPy('v', b)} == 0)`;
    return mcn(
      neither
        ? T(
            `$1$ dan $${N}$ gacha bo'lgan natural sonlardan nechtasi na $${a}$ ga, na $${b}$ ga bo'linmaydi?`,
            `Сколько натуральных чисел от $1$ до $${N}$ не делятся ни на $${a}$, ни на $${b}$?`,
            `How many integers from $1$ to $${N}$ are divisible by neither $${a}$ nor $${b}$?`,
          )
        : T(
            `$1$ dan $${N}$ gacha bo'lgan natural sonlardan nechtasi $${a}$ ga yoki $${b}$ ga bo'linadi?`,
            `Сколько натуральных чисел от $1$ до $${N}$ делятся на $${a}$ или на $${b}$?`,
            `How many integers from $1$ to $${N}$ are divisible by $${a}$ or by $${b}$?`,
          ),
      ans,
      neither
        ? [N - Math.floor(N / a) - Math.floor(N / b), either, ans + Math.floor(N / L), ans - 1]
        : [
            Math.floor(N / a) + Math.floor(N / b),
            N - either,
            either - Math.floor(N / L),
            either + 1,
          ],
      [
        S(
          `$\\left[\\frac{${N}}{${a}}\\right] = ${Math.floor(N / a)},\\ \\left[\\frac{${N}}{${b}}\\right] = ${Math.floor(N / b)},\\ \\left[\\frac{${N}}{${L}}\\right] = ${Math.floor(N / L)}$`,
        ),
        T(
          `Kiritish–chiqarish: $${Math.floor(N / a)} + ${Math.floor(N / b)} - ${Math.floor(N / L)} = ${either}$ ($${L}$ ga bo'linadiganlar ikki marta sanalgan).`,
          `Включения–исключения: $${Math.floor(N / a)} + ${Math.floor(N / b)} - ${Math.floor(N / L)} = ${either}$ (кратные $${L}$ посчитаны дважды).`,
          `Inclusion–exclusion: $${Math.floor(N / a)} + ${Math.floor(N / b)} - ${Math.floor(N / L)} = ${either}$ (multiples of $${L}$ were counted twice).`,
        ),
        ...(neither ? [S(`$${N} - ${either} = ${ans}$`)] : []),
      ],
      H(
        T(
          `$${a}$ ga karralilar soni — $\\left[\\frac{${N}}{${a}}\\right]$.`,
          `Количество кратных $${a}$ — $\\left[\\frac{${N}}{${a}}\\right]$.`,
          `The number of multiples of $${a}$ is $\\left[\\frac{${N}}{${a}}\\right]$.`,
        ),
        T(
          `Ikkala songa bo'linadiganlar — $${L}$ ga karralilar.`,
          `Делящиеся на оба — кратные $${L}$.`,
          `Divisible by both means divisible by $${L}$.`,
        ),
        T('Kiritish–chiqarish formulasi.', 'Формула включений–исключений.', 'Inclusion–exclusion.'),
      ),
      count999(cond),
      { pos: true },
    );
  }
}

function absTwo(r: Rng): Draft {
  for (;;) {
    const a = r.int(-8, 4);
    const b = a + r.int(1, 8);
    const c = b - a + 2 * r.int(1, 5);
    const x1 = (a + b - c) / 2;
    const x2 = (a + b + c) / 2;
    if (!Number.isInteger(x1)) continue;
    const askProd = r.int(0, 1) === 0;
    const ans = askProd ? x1 * x2 : x1 + x2;
    const A = `|x ${a < 0 ? '+' : '-'} ${Math.abs(a)}|`.replace('x - 0', 'x');
    const B = `|x ${b < 0 ? '+' : '-'} ${Math.abs(b)}|`.replace('x - 0', 'x');
    return mcn(
      T(
        `$${A} + ${B} = ${c}$ tenglama ildizlarining ${askProd ? "ko'paytmasini" : "yig'indisini"} toping.`,
        `Найдите ${askProd ? 'произведение' : 'сумму'} корней уравнения $${A} + ${B} = ${c}$.`,
        `Find the ${askProd ? 'product' : 'sum'} of the roots of $${A} + ${B} = ${c}$.`,
      ),
      ans,
      askProd ? [x1 + x2, -ans, x1 * x2 + c, a * b] : [x1 * x2, c, a + b + c, 2 * c],
      [
        T(
          `$${a} \\le x \\le ${b}$ da chap tomon $${b - a} < ${c}$ — yechim yo'q.`,
          `При $${a} \\le x \\le ${b}$ левая часть равна $${b - a} < ${c}$ — решений нет.`,
          `For $${a} \\le x \\le ${b}$ the left side equals $${b - a} < ${c}$ — no solutions.`,
        ),
        S(
          `$x > ${b}: 2x - ${par(a + b)} = ${c} \\Rightarrow x = ${x2};\\quad x < ${a}: ${par(a + b)} - 2x = ${c} \\Rightarrow x = ${x1}$`,
        ),
        askProd ? S(`$${par(x1)}\\cdot ${par(x2)} = ${ans}$`) : S(`$${x1} + ${par(x2)} = ${ans}$`),
        tip(
          `ildizlar $\\frac{${a} + ${par(b)}}{2}$ ga nisbatan simmetrik — yig'indisi doim $${a + b}$.`,
          `корни симметричны относительно $\\frac{${a} + ${par(b)}}{2}$ — их сумма всегда $${a + b}$.`,
          `the roots are symmetric about $\\frac{${a} + ${par(b)}}{2}$ — their sum is always $${a + b}$.`,
        ),
      ],
      H(
        T(
          "Modullarning nollari sonlar o'qini uch qismga bo'ladi.",
          'Нули модулей делят прямую на три части.',
          'The zeros of the moduli split the line into three parts.',
        ),
        S(`$x = ${a},\\ x = ${b}$`),
        T(
          'Har bir oraliqda modulsiz yozing.',
          'На каждом участке раскройте модули.',
          'Remove the moduli on each piece.',
        ),
      ),
      `(lambda v: v[0]${cv(askProd ? '*' : ' + ', 'v')}[1])([w for w in solve(2*x -${pN(a + b)} - ${c}, x) + solve(${pN(a + b)} - 2*x - ${c}, x) if Abs(w -${pN(a)}) + Abs(w -${pN(b)}) == ${c}])`,
    );
  }
}

function sqrtTwo(r: Rng): Draft {
  for (;;) {
    const u = r.int(2, 9);
    const v = r.int(1, u - 1);
    const x0 = r.int(-10, 20);
    const a = u * u - x0;
    const b = v * v - x0;
    if (a === b) continue;
    const c = u + v;
    const L = `\\sqrt{${poly([1, 'x'], [a, ''])}} + \\sqrt{${poly([1, 'x'], [b, ''])}} = ${c}`;
    return mcn(
      T(`Tenglamani yeching: $${L}$.`, `Решите уравнение $${L}$.`, `Solve the equation $${L}$.`),
      x0,
      [x0 + 1, -x0, u * u, x0 - 1, v * v],
      [
        T(
          `Chap tomon $x$ bo'yicha o'suvchi, demak ildiz yagona — uni tanlash yoki tekshirish bilan topish mumkin.`,
          `Левая часть возрастает по $x$, значит корень единственный — его можно подобрать и проверить.`,
          `The left side is increasing in $x$, so the root is unique — it can be found by trial and checked.`,
        ),
        T(
          `$x = ${x0}$: $\\sqrt{${x0 + a}} + \\sqrt{${x0 + b}} = ${u} + ${v} = ${c}$ — to'g'ri.`,
          `$x = ${x0}$: $\\sqrt{${x0 + a}} + \\sqrt{${x0 + b}} = ${u} + ${v} = ${c}$ — верно.`,
          `$x = ${x0}$: $\\sqrt{${x0 + a}} + \\sqrt{${x0 + b}} = ${u} + ${v} = ${c}$ — correct.`,
        ),
        tip(
          `ikkala ildiz osti farqi $${Math.abs(a - b)}$; $u^2 - v^2 = ${u * u - v * v}$ va $u + v = ${c}$ bo'ladigan to'liq kvadratlarni qidiring.`,
          `разность подкоренных выражений $${Math.abs(a - b)}$; ищите полные квадраты с $u^2 - v^2 = ${u * u - v * v}$ и $u + v = ${c}$.`,
          `the radicands differ by $${Math.abs(a - b)}$; look for perfect squares with $u^2 - v^2 = ${u * u - v * v}$ and $u + v = ${c}$.`,
        ),
      ],
      H(
        T(
          "Ildiz ostidagi ifodalar to'liq kvadrat bo'lishi mumkin.",
          'Подкоренные выражения могут быть полными квадратами.',
          'The radicands may be perfect squares.',
        ),
        S(`$u + v = ${c},\\ u^2 - v^2 = ${u * u - v * v}$`),
        S(`$u - v = ${u - v}$`),
      ),
      `solve(sqrt(x ${sN(a)}) + sqrt(x ${sN(b)}) - ${c}, x)[0]`,
    );
  }
}

function radicalSum(r: Rng): Draft {
  for (;;) {
    const m = r.pick([4, 9, 16, 25]);
    const n = r.int(2, 20);
    if (n >= m || Number.isInteger(Math.sqrt(n))) continue;
    const A = m + n;
    const B = m * n;
    const ans = 2 * Math.sqrt(m);
    return mcn(
      T(
        `Hisoblang: $\\sqrt{${A} + 2\\sqrt{${B}}} + \\sqrt{${A} - 2\\sqrt{${B}}}$.`,
        `Вычислите $\\sqrt{${A} + 2\\sqrt{${B}}} + \\sqrt{${A} - 2\\sqrt{${B}}}$.`,
        `Evaluate $\\sqrt{${A} + 2\\sqrt{${B}}} + \\sqrt{${A} - 2\\sqrt{${B}}}$.`,
      ),
      ans,
      [2 * A, ans + 2, Math.sqrt(m), 2 * Math.sqrt(m) * 2],
      [
        S(`$${A} \\pm 2\\sqrt{${B}} = (\\sqrt{${m}} \\pm \\sqrt{${n}})^2$`),
        S(`$(${Math.sqrt(m)} + \\sqrt{${n}}) + (${Math.sqrt(m)} - \\sqrt{${n}}) = ${ans}$`),
        tip(
          `$m + n = ${A}$, $mn = ${B}$ bo'ladigan $m$, $n$ ni toping — ildiz ostidagi to'liq kvadrat.`,
          `найдите $m$, $n$ с $m + n = ${A}$, $mn = ${B}$ — под корнем полный квадрат.`,
          `find $m$, $n$ with $m + n = ${A}$, $mn = ${B}$ — the radicand is a perfect square.`,
        ),
      ],
      H(
        S('$(\\sqrt m \\pm \\sqrt n)^2 = m + n \\pm 2\\sqrt{mn}$'),
        S(`$m + n = ${A},\\ mn = ${B}$`),
        S(`$\\sqrt{${m}} = ${Math.sqrt(m)}$`),
      ),
      `sqrt(${A} + 2*sqrt(${B})) + sqrt(${A} - 2*sqrt(${B}))`,
      { pos: true },
    );
  }
}

function repeating(r: Rng): Draft {
  for (;;) {
    const mixed = r.int(0, 1) === 0;
    let N: number;
    let D: number;
    let tex: string;
    if (mixed) {
      const a = r.int(1, 9);
      const b = r.int(0, 9);
      if (a === b) continue;
      // 0.a(b) = (10a + b − a)/90
      N = 10 * a + b - a;
      D = 90;
      tex = `0{,}${a}(${b})`;
    } else {
      const ab = r.int(1, 98);
      if (ab % 11 === 0) continue;
      N = ab;
      D = 99;
      tex = `0{,}(${String(ab).padStart(2, '0')})`;
    }
    const g = gcd(N, D);
    const p = N / g;
    const q = D / g;
    const texEn = tex.replace('{,}', '.');
    return mcn(
      T(
        `$${tex}$ davriy kasr qisqarmas $\\frac{p}{q}$ kasr ko'rinishida yozildi. $p + q$ ni toping.`,
        `Периодическая дробь $${tex}$ записана в виде несократимой дроби $\\frac{p}{q}$. Найдите $p + q$.`,
        `The repeating decimal $${texEn}$ is written as a fraction $\\frac{p}{q}$ in lowest terms. Find $p + q$.`,
      ),
      p + q,
      [N + D, p * q, p + q + 1, q - p],
      [
        mixed
          ? T(
              `$${tex} = \\frac{${N}}{90}$: davrgacha va davr bilan tuzilgan sondan davrgacha bo'lgan qismni ayiramiz.`,
              `$${tex} = \\frac{${N}}{90}$: из числа, записанного до конца первого периода, вычитаем часть до периода.`,
              `$${texEn} = \\frac{${N}}{90}$: subtract the pre-period part from the number written through the first period.`,
            )
          : T(
              `$${tex} = \\frac{${N}}{99}$ (ikki xonali davr — maxraj $99$).`,
              `$${tex} = \\frac{${N}}{99}$ (период из двух цифр — знаменатель $99$).`,
              `$${texEn} = \\frac{${N}}{99}$ (a two-digit period gives the denominator $99$).`,
            ),
        S(`$\\frac{${N}}{${D}} = ${frac(N, D)}$, $p + q = ${p} + ${q} = ${p + q}$`),
      ],
      H(
        T(
          `$${tex}$ ni oddiy kasrga aylantirish qoidasini eslang.`,
          `Вспомните правило перевода периодической дроби $${tex}$ в обыкновенную.`,
          `Recall the rule for converting the repeating decimal $${texEn}$ into a fraction.`,
        ),
        S(
          mixed
            ? '$0{,}a(b) = \\frac{\\overline{ab} - a}{90}$'
            : '$0{,}(ab) = \\frac{\\overline{ab}}{99}$',
        ),
        T(
          `$\\frac{${N}}{${D}}$ kasrni qisqartiring.`,
          `Сократите дробь $\\frac{${N}}{${D}}$.`,
          `Reduce the fraction $\\frac{${N}}{${D}}$.`,
        ),
      ),
      `(lambda f: f.p + f.q)(Rational(${N}, ${D}))`,
      { pos: true },
    );
  }
}

function powSumRemainder(r: Rng): Draft {
  for (;;) {
    const m = r.pick([3, 4, 5, 6, 7, 9]);
    const a = r.int(2, 9);
    const b = r.int(2, 9);
    const n1 = r.int(10, 60);
    const n2 = r.int(10, 60);
    if (a === b) continue;
    const ans = (powMod(a, n1, m) + powMod(b, n2, m)) % m;
    return mcn(
      T(
        `$${a}^{${n1}} + ${b}^{${n2}}$ ni $${m}$ ga bo'lgandagi qoldiqni toping.`,
        `Найдите остаток от деления $${a}^{${n1}} + ${b}^{${n2}}$ на $${m}$.`,
        `Find the remainder when $${a}^{${n1}} + ${b}^{${n2}}$ is divided by $${m}$.`,
      ),
      ans,
      digitsOf([powMod(a, n1, m), powMod(b, n2, m), (a + b) % m, (ans + 1) % m]).filter(
        (d) => d < m,
      ),
      [
        S(
          `$${a}^{${n1}} \\equiv ${powMod(a, n1, m)}\\pmod{${m}},\\quad ${b}^{${n2}} \\equiv ${powMod(b, n2, m)}\\pmod{${m}}$`,
        ),
        S(
          `$${powMod(a, n1, m)} + ${powMod(b, n2, m)} = ${powMod(a, n1, m) + powMod(b, n2, m)} \\equiv ${ans}\\pmod{${m}}$`,
        ),
        tip(
          `har bir qo'shiluvchining qoldig'ini alohida toping (asosni avval $${m}$ ga qisqartiring: $${a} \\equiv ${a % m}$, $${b} \\equiv ${b % m}$).`,
          `найдите остаток каждого слагаемого отдельно (сначала уменьшите основание по модулю $${m}$: $${a} \\equiv ${a % m}$, $${b} \\equiv ${b % m}$).`,
          `find each term's remainder separately (first reduce the base mod $${m}$: $${a} \\equiv ${a % m}$, $${b} \\equiv ${b % m}$).`,
        ),
      ],
      H(
        T(
          "Yig'indining qoldig'i — qoldiqlar yig'indisining qoldig'i.",
          'Остаток суммы — остаток суммы остатков.',
          'The remainder of a sum is the remainder of the sum of remainders.',
        ),
        S(`$${a} \\equiv ${a % m},\\ ${b} \\equiv ${b % m}\\pmod{${m}}$`),
        T(
          'Darajalar qoldiqlari davriy.',
          'Остатки степеней периодичны.',
          'Remainders of powers are periodic.',
        ),
      ),
      modPy(`${a}**${n1} + ${b}**${n2}`, m),
    );
  }
}

const abFast: SkillDef = {
  id: 'ab-fast-mixed',
  title: T(
    'Tezkor aralash topshiriqlar: sonlar, soddalashtirish, tenglamalar',
    'Быстрые смешанные задания: числа, упрощение, уравнения',
    'Fast mixed tasks: numbers, simplification, equations',
  ),
  theory: T(
    "Kirish testida 30 ta savolga 60 daqiqa — bitta savolga o'rtacha 2 daqiqa, shuning uchun «tez yo'l»ni bilish muhim. Sonlar nazariyasi: oxirgi raqam davriy takrorlanadi (2: 2, 4, 8, 6; 3: 3, 9, 7, 1; 7: 7, 9, 3, 1), ko'rsatkichning 4 ga bo'lgandagi qoldig'iga qarang; qoldiqlar qo'shiladi va ko'paytiriladi: $(a + b) \\bmod m$ = qoldiqlar yig'indisining qoldig'i; EKUB·EKUK $= ab$; bo'luvchilar soni $p^aq^b \\to (a + 1)(b + 1)$; «$a$ yoki $b$ ga bo'linadi» — kiritish–chiqarish: $\\left[\\frac{N}{a}\\right] + \\left[\\frac{N}{b}\\right] - \\left[\\frac{N}{\\operatorname{EKUK}}\\right]$. Bo'linish belgilari: 3 va 9 — raqamlar yig'indisi, 4 — oxirgi ikki raqam, 6 — juft va 3 ga. Soddalashtirish: avval qisqa ko'paytirish formulalari ($a^2 - b^2$, $a^3 \\pm b^3$), keyin sonlarni qo'ying; $87^2 - 13^2 = 74\\cdot 100$. Modulli tenglamalar: $|kx - a| = b$ ning ildizlari $\\frac{a}{k}$ ga nisbatan simmetrik — yig'indisi $\\frac{2a}{k}$; $|x - a| + |x - b| = c$ ning ildizlari yig'indisi $a + b$. Ildizli tenglamalar: $x$ va $\\sqrt x$ bo'lsa $t = \\sqrt x \\ge 0$. Davriy kasr: $0{,}(ab) = \\frac{\\overline{ab}}{99}$. Tipik xatolar: davrda qoldiq 0 ni 4-o'rin deb olmaslik, chet ildiz, ikki marta sanash.",
    'На вступительном тесте 30 вопросов за 60 минут — в среднем 2 минуты на вопрос, поэтому важно знать «короткий путь». Теория чисел: последняя цифра повторяется периодически (2: 2, 4, 8, 6; 3: 3, 9, 7, 1; 7: 7, 9, 3, 1) — смотрите на остаток показателя при делении на 4; остатки складываются и перемножаются: $(a + b) \\bmod m$ — остаток суммы остатков; НОД·НОК $= ab$; число делителей $p^aq^b \\to (a + 1)(b + 1)$; «делится на $a$ или $b$» — включения–исключения: $\\left[\\frac{N}{a}\\right] + \\left[\\frac{N}{b}\\right] - \\left[\\frac{N}{\\text{НОК}}\\right]$. Признаки делимости: 3 и 9 — сумма цифр, 4 — две последние цифры, 6 — чётность и делимость на 3. Упрощение: сначала формулы сокращённого умножения ($a^2 - b^2$, $a^3 \\pm b^3$), потом подстановка; $87^2 - 13^2 = 74\\cdot 100$. Уравнения с модулем: корни $|kx - a| = b$ симметричны относительно $\\frac{a}{k}$ — сумма $\\frac{2a}{k}$; сумма корней $|x - a| + |x - b| = c$ равна $a + b$. Иррациональные: если есть $x$ и $\\sqrt x$, то $t = \\sqrt x \\ge 0$. Периодическая дробь: $0{,}(ab) = \\frac{\\overline{ab}}{99}$. Типичные ошибки: остаток 0 в цикле — это 4-е место, посторонний корень, двойной счёт.',
    'The entrance test has 30 questions in 60 minutes — about 2 minutes each, so knowing the "short way" matters. Number theory: last digits repeat (2: 2, 4, 8, 6; 3: 3, 9, 7, 1; 7: 7, 9, 3, 1) — look at the exponent mod 4; remainders add and multiply: $(a + b) \\bmod m$ is the remainder of the sum of remainders; GCD·LCM $= ab$; the number of divisors of $p^aq^b$ is $(a + 1)(b + 1)$; "divisible by $a$ or $b$" uses inclusion–exclusion: $\\left[\\frac{N}{a}\\right] + \\left[\\frac{N}{b}\\right] - \\left[\\frac{N}{\\text{LCM}}\\right]$. Divisibility rules: 3 and 9 — digit sum, 4 — last two digits, 6 — even and divisible by 3. Simplification: first the special products ($a^2 - b^2$, $a^3 \\pm b^3$), then substitute; $87^2 - 13^2 = 74\\cdot 100$. Modulus equations: the roots of $|kx - a| = b$ are symmetric about $\\frac{a}{k}$, so they sum to $\\frac{2a}{k}$; the roots of $|x - a| + |x - b| = c$ sum to $a + b$. Radical equations: with $x$ and $\\sqrt x$ put $t = \\sqrt x \\ge 0$. Repeating decimals: $0.(ab) = \\frac{\\overline{ab}}{99}$. Typical mistakes: remainder 0 in a cycle means the 4th place, extraneous roots, double counting.',
  ),
  perLevel: BANK,
  templates: {
    easy: kinds(lastDigitPow, gcdLcmPair, remainderLinear, squaresDiff, missingDigit),
    medium: kinds(absSymmetric, sqrtSubst, simplifyAt, powRemainder, gcdWord, divisorsCount),
    hard: kinds(countDivisible, absTwo, sqrtTwo, radicalSum, repeating, powSumRemainder),
  },
};

// ───────────────────────────── 10. Combinatorics & probability ─────────────────────────────

function perm(r: Rng): Draft {
  const n = r.int(4, 7);
  const ctx = r.pick([
    T(
      `$${n}$ ta turli kitobni javonga necha xil usulda terish mumkin?`,
      `Сколькими способами можно расставить на полке $${n}$ разных книг?`,
      `In how many ways can $${n}$ different books be arranged on a shelf?`,
    ),
    T(
      `$${n}$ nafar o'quvchini bir qatorga necha xil usulda turg'izish mumkin?`,
      `Сколькими способами можно построить в шеренгу $${n}$ учеников?`,
      `In how many ways can $${n}$ students stand in a line?`,
    ),
    T(
      `$${n}$ ta turli raqamdan (takrorlanmasdan) nechta $${n}$ xonali tartib tuzish mumkin (barchasini ishlatib)?`,
      `Сколько различных упорядочений из $${n}$ разных карточек можно составить, используя все карточки?`,
      `How many different orderings of $${n}$ distinct cards are there (using all cards)?`,
    ),
  ]);
  return mcn(
    ctx,
    fact(n),
    [n * n, n * (n - 1), fact(n - 1), n ** n, 2 * n],
    [
      T(
        `Birinchi o'ringa $${n}$ ta, ikkinchisiga $${n - 1}$ ta, ... tanlov: $P_{${n}} = ${n}!$.`,
        `На первое место $${n}$ вариантов, на второе $${n - 1}$, ...: $P_{${n}} = ${n}!$.`,
        `First place has $${n}$ choices, second $${n - 1}$, ...: $P_{${n}} = ${n}!$.`,
      ),
      S(`$${n}! = ${Array.from({ length: n }, (_, i) => n - i).join('\\cdot ')} = ${fact(n)}$`),
    ],
    H(
      T(
        `Barcha $${n}$ ta narsa tartib bilan joylashtiriladi — o'rin almashtirishlar soni $P_{${n}} = ${n}!$.`,
        `Все $${n}$ предметов расставляются по порядку — число перестановок $P_{${n}} = ${n}!$.`,
        `All $${n}$ items are put in order — the number of permutations $P_{${n}} = ${n}!$.`,
      ),
      T(
        `1-o'ringa $${n}$ ta, 2-o'ringa $${n - 1}$ ta, ..., oxirgisiga $1$ ta tanlov.`,
        `На 1-е место $${n}$ вариантов, на 2-е — $${n - 1}$, ..., на последнее — $1$.`,
        `The 1st place has $${n}$ choices, the 2nd $${n - 1}$, ..., the last $1$.`,
      ),
      S(`$${n}! = ${Array.from({ length: n }, (_, i) => n - i).join('\\cdot ')}$`),
    ),
    withF(F(n)),
    { pos: true },
  );
}

function arrangements(r: Rng): Draft {
  const n = r.int(5, 12);
  const k = r.pick([2, 3]);
  const A = fact(n) / fact(n - k);
  const ctx =
    k === 2
      ? T(
          `$${n}$ nafar talabadan sardor va uning o'rinbosarini necha xil usulda saylash mumkin?`,
          `Сколькими способами из $${n}$ студентов можно выбрать старосту и его заместителя?`,
          `In how many ways can a leader and a deputy be chosen from $${n}$ students?`,
        )
      : T(
          `Musobaqada $${n}$ nafar sportchi qatnashmoqda. Oltin, kumush va bronza medallari necha xil usulda taqsimlanishi mumkin?`,
          `В соревновании $${n}$ спортсменов. Сколькими способами можно распределить золотую, серебряную и бронзовую медали?`,
          `$${n}$ athletes compete. In how many ways can the gold, silver and bronze medals be awarded?`,
        );
  return mcn(
    ctx,
    A,
    [C(n, k), n ** k, k * n, A / 2, fact(n)],
    [
      T(
        "Tartib muhim (lavozimlar turli) — o'rinlashtirish.",
        'Порядок важен (должности разные) — размещения.',
        'Order matters (the roles differ) — arrangements.',
      ),
      S(`$A_{${n}}^{${k}} = ${Array.from({ length: k }, (_, i) => n - i).join('\\cdot ')} = ${A}$`),
      T(
        `$C_{${n}}^{${k}} = ${C(n, k)}$ — tartib hisobga olinmagan javob (tuzoq).`,
        `$C_{${n}}^{${k}} = ${C(n, k)}$ — ответ без учёта порядка (ловушка).`,
        `$C_{${n}}^{${k}} = ${C(n, k)}$ ignores the order (trap).`,
      ),
    ],
    H(
      T('Tartib muhimmi?', 'Важен ли порядок?', 'Does the order matter?'),
      S('$A_n^k = \\frac{n!}{(n - k)!}$'),
      S(`$${Array.from({ length: k }, (_, i) => n - i).join('\\cdot ')}$`),
    ),
    withF(`${F(n)}//${F(n - k)}`),
    { pos: true },
  );
}

function combos(r: Rng): Draft {
  const n = r.int(5, 14);
  const k = r.pick([2, 3, 4]);
  if (k >= n) return combos(r);
  const ans = C(n, k);
  return mcn(
    T(
      `Sinfdagi $${n}$ nafar o'quvchidan olimpiadaga $${k}$ kishilik jamoa necha xil usulda tanlanishi mumkin?`,
      `Сколькими способами из $${n}$ учеников класса можно выбрать команду из $${k}$ человек на олимпиаду?`,
      `In how many ways can a team of $${k}$ be chosen from $${n}$ students for an olympiad?`,
    ),
    ans,
    [fact(n) / fact(n - k), C(n, k - 1), n * k, C(n, k + 1), ans * 2],
    [
      T(
        'Jamoada tartib muhim emas — guruhlash.',
        'В команде порядок не важен — сочетания.',
        'Order within a team does not matter — combinations.',
      ),
      S(
        `$C_{${n}}^{${k}} = \\frac{${n}!}{${k}!\\,${n - k}!} = \\frac{${Array.from({ length: k }, (_, i) => n - i).join('\\cdot ')}}{${k}!} = ${ans}$`,
      ),
    ],
    H(
      T('Tartib muhimmi?', 'Важен ли порядок?', 'Does the order matter?'),
      S('$C_n^k = \\frac{n!}{k!(n - k)!}$'),
      S(`$\\frac{${Array.from({ length: k }, (_, i) => n - i).join('\\cdot ')}}{${fact(k)}}$`),
    ),
    withF(Cpy(n, k)),
    { pos: true },
  );
}

function urn(r: Rng): Draft {
  const red = r.int(2, 9);
  const blue = r.int(2, 9);
  const green = r.int(1, 7);
  const n = red + blue + green;
  const askNot = r.int(0, 1) === 0;
  const fav = askNot ? n - blue : red;
  const col = T('qizil', 'красный', 'red');
  return mcf(
    askNot
      ? T(
          `Qutida $${red}$ ta qizil, $${blue}$ ta ko'k va $${green}$ ta yashil shar bor. Tavakkaliga olingan shar ko'k bo'lmaslik ehtimolini toping.`,
          `В коробке $${red}$ красных, $${blue}$ синих и $${green}$ зелёных шаров. Найдите вероятность того, что наугад взятый шар не синий.`,
          `A box holds $${red}$ red, $${blue}$ blue and $${green}$ green balls. Find the probability that a ball drawn at random is not blue.`,
        )
      : T(
          `Qutida $${red}$ ta qizil, $${blue}$ ta ko'k va $${green}$ ta yashil shar bor. Tavakkaliga olingan shar ${col.uz} bo'lish ehtimolini toping.`,
          `В коробке $${red}$ красных, $${blue}$ синих и $${green}$ зелёных шаров. Найдите вероятность того, что наугад взятый шар ${col.ru}.`,
          `A box holds $${red}$ red, $${blue}$ blue and $${green}$ green balls. Find the probability that a ball drawn at random is ${col.en}.`,
        ),
    [fav, n],
    askNot
      ? [
          [blue, n],
          [n - blue, blue],
          [red, n],
        ]
      : [
          [red, n - red],
          [1, n],
          [red, blue + green + red + 1],
        ],
    [
      T(
        `Barcha natijalar: $${n}$ ta, qulay natijalar: $${fav}$ ta.`,
        `Всего исходов: $${n}$, благоприятных: $${fav}$.`,
        `Total outcomes: $${n}$, favourable: $${fav}$.`,
      ),
      S(
        `$P = \\frac{${fav}}{${n}}${frac(fav, n) === `\\frac{${fav}}{${n}}` ? '' : ` = ${frac(fav, n)}`}$`,
      ),
    ],
    H(
      S('$P = \\frac{m}{n}$'),
      T(
        'Jami sharlar sonini toping.',
        'Найдите общее число шаров.',
        'Find the total number of balls.',
      ),
      askNot
        ? T(
            "Ko'k bo'lmagan — qizil yoki yashil.",
            'Не синий — красный или зелёный.',
            'Not blue means red or green.',
          )
        : S(`$m = ${red}$`),
    ),
    `S(${fav})/${n}`,
  );
}

function dice(r: Rng): Draft {
  const atLeast = r.int(0, 2) === 0;
  const s = atLeast ? r.int(8, 11) : r.int(3, 11);
  let cnt = 0;
  const fav: string[] = [];
  for (let a = 1; a <= 6; a++)
    for (let b = 1; b <= 6; b++)
      if (atLeast ? a + b >= s : a + b === s) {
        cnt++;
        fav.push(`(${a}, ${b})`);
      }
  const favPairs = fav.join(',\\ ');
  const D = pyRange(1, 6);
  return mcf(
    atLeast
      ? T(
          `Ikkita o'yin kubigi tashlandi. Tushgan ochkolar yig'indisi kamida $${s}$ bo'lish ehtimolini toping.`,
          `Бросают две игральные кости. Найдите вероятность того, что сумма очков не меньше $${s}$.`,
          `Two dice are rolled. Find the probability that the sum is at least $${s}$.`,
        )
      : T(
          `Ikkita o'yin kubigi tashlandi. Tushgan ochkolar yig'indisi $${s}$ ga teng bo'lish ehtimolini toping.`,
          `Бросают две игральные кости. Найдите вероятность того, что сумма очков равна $${s}$.`,
          `Two dice are rolled. Find the probability that the sum equals $${s}$.`,
        ),
    [cnt, 36],
    [
      [cnt, 6],
      [1, 11],
      [cnt + 1, 36],
      [cnt, 12],
    ],
    [
      T(
        'Barcha teng imkoniyatli natijalar: $6\\cdot 6 = 36$ ta (kubiklar farqlanadi).',
        'Всего равновозможных исходов: $6\\cdot 6 = 36$ (кости различимы).',
        'All equally likely outcomes: $6\\cdot 6 = 36$ (the dice are distinguishable).',
      ),
      T(
        `Qulay juftliklar soni: $${cnt}$.`,
        `Число благоприятных пар: $${cnt}$.`,
        `Favourable pairs: $${cnt}$.`,
      ),
      S(`$P = \\frac{${cnt}}{36} = ${frac(cnt, 36)}$`),
    ],
    H(
      T(
        `$6\\times 6 = 36$ ta teng imkoniyatli $(a; b)$ juftlik bor ($(1; 2)$ va $(2; 1)$ — turli); $a + b ${atLeast ? '\\ge' : '='} ${s}$ bo'lganlarini sanang.`,
        `Всего $6\\times 6 = 36$ равновозможных пар $(a; b)$ ($(1; 2)$ и $(2; 1)$ — разные); сосчитайте пары с $a + b ${atLeast ? '\\ge' : '='} ${s}$.`,
        `There are $6\\times 6 = 36$ equally likely pairs $(a, b)$ ($(1, 2)$ and $(2, 1)$ differ); count those with $a + b ${atLeast ? '\\ge' : '='} ${s}$.`,
      ),
      atLeast
        ? T(
            `Yig'indilarni alohida ko'ring: $${s}$, ..., $12$; har biri uchun $a$ ning mumkin qiymatlarini sanang.`,
            `Разберите суммы $${s}$, ..., $12$ по отдельности; для каждой сосчитайте возможные $a$.`,
            `Take the sums $${s}$, ..., $12$ one by one; for each count the possible values of $a$.`,
          )
        : T(
            `$a + b = ${s}$ da $a$ $${Math.max(1, s - 6)}$ dan $${Math.min(6, s - 1)}$ gacha bo'ladi, $b = ${s} - a$.`,
            `При $a + b = ${s}$ число $a$ меняется от $${Math.max(1, s - 6)}$ до $${Math.min(6, s - 1)}$, $b = ${s} - a$.`,
            `For $a + b = ${s}$, $a$ runs from $${Math.max(1, s - 6)}$ to $${Math.min(6, s - 1)}$ and $b = ${s} - a$.`,
          ),
      T(
        `Qulay juftliklar: $${favPairs}$; $P = \\frac{m}{36}$.`,
        `Благоприятные пары: $${favPairs}$; $P = \\frac{m}{36}$.`,
        `Favourable pairs: $${favPairs}$; $P = \\frac{m}{36}$.`,
      ),
    ),
    `S([1 for a in ${D} for b in ${D} if a + b ${atLeast ? '>=' : '=='} ${s}].count(1))/36`,
  );
}

function digitNumbers(r: Rng): Draft {
  for (;;) {
    const withZero = r.int(0, 1) === 0;
    const k = r.int(4, 6);
    const digits = withZero ? pyRangeArr(0, k - 1) : pyRangeArr(1, k);
    const rep = r.int(0, 2) === 0;
    const even = !rep && r.int(0, 1) === 0;
    const n = digits.length;
    let ans = 0;
    for (const a of digits)
      for (const b of digits)
        for (const c of digits) {
          if (a === 0) continue;
          if (!rep && (a === b || b === c || a === c)) continue;
          if (even && c % 2) continue;
          ans++;
        }
    const list = `[${digits.join(', ')}]`;
    const dl = digits.join(', ');
    const cond = [
      'a != 0',
      ...(rep ? [] : ['a != b', 'b != c', 'a != c']),
      ...(even ? ['c - 2*(c//2) == 0'] : []),
    ].join(' and ');
    const what = even
      ? T(
          'raqamlari takrorlanmaydigan juft uch xonali',
          'чётных трёхзначных чисел с неповторяющимися цифрами',
          'even three-digit numbers with distinct digits',
        )
      : rep
        ? T(
            'uch xonali (raqamlar takrorlanishi mumkin)',
            'трёхзначных чисел (цифры могут повторяться)',
            'three-digit numbers (digits may repeat)',
          )
        : T(
            'raqamlari takrorlanmaydigan uch xonali',
            'трёхзначных чисел с неповторяющимися цифрами',
            'three-digit numbers with distinct digits',
          );
    const naive = rep ? n ** 3 : n * (n - 1) * (n - 2);
    const evens = digits.filter((d) => d % 2 === 0);
    const evensL = `$${evens.join(',\\ ')}$`;
    const evNz = evens.filter((d) => d !== 0).length;
    const prodExpr = even
      ? withZero
        ? `${n - 1}\\cdot ${n - 2} + ${evNz}\\cdot ${n - 2}\\cdot ${n - 2}`
        : `${evens.length}\\cdot ${n - 1}\\cdot ${n - 2}`
      : rep
        ? `${withZero ? n - 1 : n}\\cdot ${n}\\cdot ${n}`
        : `${withZero ? n - 1 : n}\\cdot ${n - 1}\\cdot ${n - 2}`;
    return mcn(
      T(
        `$${dl}$ raqamlaridan nechta ${what.uz} son tuzish mumkin?`,
        `Сколько ${what.ru} можно составить из цифр $${dl}$?`,
        `How many ${what.en} can be formed from the digits $${dl}$?`,
      ),
      ans,
      [naive, ans + (withZero ? (rep ? n * n : (n - 1) * (n - 2)) : n), ans * 2, ans - n, n ** 3],
      [
        withZero
          ? T(
              "Birinchi raqam $0$ bo'la olmaydi — bu birinchi qadamdayoq hisobga olinadi.",
              'Первая цифра не может быть $0$ — учитываем это сразу.',
              'The first digit cannot be $0$ — account for this first.',
            )
          : T(
              `Barcha $${n}$ ta raqam birinchi o'ringa qo'yilishi mumkin.`,
              `На первое место подходят все $${n}$ цифр.`,
              `Any of the $${n}$ digits can go first.`,
            ),
        even
          ? T(
              "Juftlik oxirgi raqamga bog'liq: oxirgi raqamni avval tanlang (0 bilan va 0 siz holatlarni alohida sanang).",
              'Чётность зависит от последней цифры: выберите её первой (случаи с 0 и без 0 считайте отдельно).',
              'Evenness depends on the last digit: choose it first (count the cases with and without 0 separately).',
            )
          : rep
            ? S(`$${withZero ? n - 1 : n}\\cdot ${n}\\cdot ${n} = ${ans}$`)
            : S(
                `$${withZero ? n - 1 : n}\\cdot ${withZero ? n - 1 : n - 1}\\cdot ${n - 2} = ${ans}$`,
              ),
        T(`Javob: $${ans}$.`, `Ответ: $${ans}$.`, `Answer: $${ans}$.`),
      ],
      H(
        T(
          `Ko'paytirish qoidasi: yuzlar, o'nlar va birlar o'rniga $${dl}$ dan nechta variant bor?${withZero ? " $0$ birinchi o'rinda turmaydi." : ''}${rep ? ' Raqamlar takrorlanishi mumkin.' : ''}`,
          `Правило произведения: сколько вариантов из $${dl}$ на места сотен, десятков и единиц?${withZero ? ' $0$ не может стоять первым.' : ''}${rep ? ' Цифры могут повторяться.' : ''}`,
          `Product rule: how many choices from $${dl}$ for the hundreds, tens and units?${withZero ? ' $0$ cannot be first.' : ''}${rep ? ' Digits may repeat.' : ''}`,
        ),
        even
          ? T(
              `Birlar raqamidan boshlang: u juft (${evensL}).${withZero ? " Birlar $0$ bo'lgan holatni alohida sanang." : ''}`,
              `Начните с цифры единиц: она чётная (${evensL}).${withZero ? ' Случай «единицы $= 0$» считайте отдельно.' : ''}`,
              `Start with the units digit: it is even (${evensL}).${withZero ? ' Count the case "units $= 0$" separately.' : ''}`,
            )
          : T(
              `Yuzlar: $${withZero ? n - 1 : n}$ ta, o'nlar: $${rep ? n : withZero ? n - 1 : n - 1}$ ta, birlar: $${rep ? n : n - 2}$ ta variant.`,
              `Сотни: $${withZero ? n - 1 : n}$ вариантов, десятки: $${rep ? n : withZero ? n - 1 : n - 1}$, единицы: $${rep ? n : n - 2}$.`,
              `Hundreds: $${withZero ? n - 1 : n}$ choices, tens: $${rep ? n : withZero ? n - 1 : n - 1}$, units: $${rep ? n : n - 2}$.`,
            ),
        S(`$${prodExpr}$`),
      ),
      `[1 for a in ${list} for b in ${list} for c in ${list} if ${cond}].count(1)`,
      { pos: true },
    );
  }
}

function twoDraws(r: Rng): Draft {
  const red = r.int(2, 8);
  const other = r.int(2, 8);
  const n = red + other;
  const ans: [number, number] = [red * (red - 1), n * (n - 1)];
  return mcf(
    T(
      `Qutida $${red}$ ta oq va $${other}$ ta qora shar bor. Tavakkaliga (qaytarmasdan) ikkita shar olinadi. Ikkalasi ham oq bo'lish ehtimolini toping.`,
      `В урне $${red}$ белых и $${other}$ чёрных шаров. Наугад вынимают (без возвращения) два шара. Найдите вероятность того, что оба белые.`,
      `An urn has $${red}$ white and $${other}$ black balls. Two balls are drawn at random without replacement. Find the probability that both are white.`,
    ),
    ans,
    [
      [red * red, n * n],
      [red * (red - 1), n * n],
      [2 * red, n],
      [red, n],
    ],
    [
      S(`$P = \\frac{${red}}{${n}}\\cdot\\frac{${red - 1}}{${n - 1}} = ${frac(ans[0], ans[1])}$`),
      T(
        `Yoki: $\\frac{C_{${red}}^2}{C_{${n}}^2} = \\frac{${C(red, 2)}}{${C(n, 2)}}$. Tuzoq: qaytarish bilan $\\left(\\frac{${red}}{${n}}\\right)^2$.`,
        `Или: $\\frac{C_{${red}}^2}{C_{${n}}^2} = \\frac{${C(red, 2)}}{${C(n, 2)}}$. Ловушка: с возвращением $\\left(\\frac{${red}}{${n}}\\right)^2$.`,
        `Or: $\\frac{C_{${red}}^2}{C_{${n}}^2} = \\frac{${C(red, 2)}}{${C(n, 2)}}$. Trap: with replacement $\\left(\\frac{${red}}{${n}}\\right)^2$.`,
      ),
    ],
    H(
      T(
        'Birinchi shardan keyin qutida nechta shar qoladi?',
        'Сколько шаров остаётся после первого?',
        'How many balls remain after the first draw?',
      ),
      S(`$\\frac{${red}}{${n}}\\cdot\\frac{${red - 1}}{${n - 1}}$`),
      T('Kasrni qisqartiring.', 'Сократите дробь.', 'Reduce the fraction.'),
    ),
    withF(`S(${Cpy(red, 2)})/${pN(Cpy(n, 2))}`),
  );
}

function pairs(r: Rng): Draft {
  const n = r.int(5, 20);
  const kind = r.int(0, 2);
  const ans = kind === 1 ? n * (n - 1) : C(n, 2);
  const ctx =
    kind === 0
      ? T(
          `Uchrashuvga kelgan $${n}$ kishining har biri qolganlarning har biri bilan bir marta qo'l berib ko'rishdi. Jami nechta qo'l berib ko'rishish bo'ldi?`,
          `Каждый из $${n}$ участников встречи пожал руку каждому другому по одному разу. Сколько всего было рукопожатий?`,
          `Each of $${n}$ people at a meeting shook hands once with every other person. How many handshakes were there?`,
        )
      : kind === 1
        ? T(
            `Turnirda $${n}$ ta jamoa qatnashadi; har bir juftlik bir-biri bilan ikki marta (uyda va mehmonda) o'ynaydi. Jami nechta o'yin bo'ladi?`,
            `В турнире $${n}$ команд; каждая пара играет между собой дважды (дома и в гостях). Сколько всего матчей?`,
            `$${n}$ teams play a tournament; every pair meets twice (home and away). How many matches are played?`,
          )
        : T(
            `Aylanada $${n}$ ta nuqta belgilangan. Uchlari shu nuqtalarda bo'lgan nechta vatar o'tkazish mumkin?`,
            `На окружности отмечено $${n}$ точек. Сколько хорд с концами в этих точках можно провести?`,
            `$${n}$ points are marked on a circle. How many chords with endpoints at these points can be drawn?`,
          );
  return mcn(
    ctx,
    ans,
    kind === 1
      ? [C(n, 2), n * n, 2 * n, n * (n - 1) * 2]
      : [n * (n - 1), n * n, (n * (n - 3)) / 2, n - 1],
    [
      kind === 1
        ? T(
            'Tartib muhim (uy/mehmon): $A_n^2 = n(n - 1)$.',
            'Порядок важен (дома/в гостях): $A_n^2 = n(n - 1)$.',
            'Order matters (home/away): $A_n^2 = n(n - 1)$.',
          )
        : T(
            'Har bir juftlik bir marta sanaladi: $C_n^2 = \\frac{n(n - 1)}{2}$.',
            'Каждая пара считается один раз: $C_n^2 = \\frac{n(n - 1)}{2}$.',
            'Each pair counts once: $C_n^2 = \\frac{n(n - 1)}{2}$.',
          ),
      S(
        kind === 1 ? `$${n}\\cdot ${n - 1} = ${ans}$` : `$\\frac{${n}\\cdot ${n - 1}}{2} = ${ans}$`,
      ),
    ],
    H(
      kind === 0
        ? T(
            `$${n}$ kishining har biri $${n - 1}$ kishi bilan qo'l beradi, lekin har bir qo'l berishda ikki kishi qatnashadi.`,
            `Каждый из $${n}$ человек пожимает руку $${n - 1}$ людям, но в каждом рукопожатии участвуют двое.`,
            `Each of the $${n}$ people shakes $${n - 1}$ hands, but every handshake involves two people.`,
          )
        : kind === 1
          ? T(
              `$${n}$ ta jamoaning har biri qolgan $${n - 1}$ ta jamoani uyida qabul qiladi.`,
              `Каждая из $${n}$ команд принимает дома каждую из остальных $${n - 1}$.`,
              `Each of the $${n}$ teams hosts each of the other $${n - 1}$ teams once.`,
            )
          : T(
              `Vatar — $${n}$ ta nuqtadan olingan juftlik; uchlarining tartibi muhim emas.`,
              `Хорда — пара из $${n}$ точек; порядок концов не важен.`,
              `A chord is a pair of the $${n}$ points; the order of its ends does not matter.`,
            ),
      kind === 1
        ? T(
            `Tartib muhim (uy/mehmon): $A_{${n}}^2$ — har bir (uy egasi, mehmon) juftligi bitta o'yin.`,
            `Порядок важен (дома/в гостях): $A_{${n}}^2$ — каждая пара (хозяин, гость) даёт один матч.`,
            `Order matters (home/away): $A_{${n}}^2$ — each (host, guest) pair is one match.`,
          )
        : T(
            `$${n}\\cdot ${n - 1}$ har bir juftlikni ikki marta sanaydi: $C_{${n}}^2$ kerak.`,
            `$${n}\\cdot ${n - 1}$ считает каждую пару дважды: нужно $C_{${n}}^2$.`,
            `$${n}\\cdot ${n - 1}$ counts every pair twice: you need $C_{${n}}^2$.`,
          ),
      S(kind === 1 ? `$${n}\\cdot ${n - 1}$` : `$\\frac{${n}\\cdot ${n - 1}}{2}$`),
    ),
    withF(kind === 1 ? `${F(n)}//${F(n - 2)}` : Cpy(n, 2)),
    { pos: true },
  );
}

function coins(r: Rng): Draft {
  const n = r.int(3, 6);
  const k = r.int(1, n - 1);
  const atLeastOne = r.int(0, 3) === 0;
  const fav = atLeastOne ? 2 ** n - 1 : C(n, k);
  const tot = 2 ** n;
  return mcf(
    atLeastOne
      ? T(
          `Tanga $${n}$ marta tashlandi. Kamida bir marta «gerb» tushish ehtimolini toping.`,
          `Монету бросают $${n}$ раз. Найдите вероятность того, что хотя бы один раз выпадет «орёл».`,
          `A coin is tossed $${n}$ times. Find the probability of at least one head.`,
        )
      : T(
          `Tanga $${n}$ marta tashlandi. Rosa $${k}$ marta «gerb» tushish ehtimolini toping.`,
          `Монету бросают $${n}$ раз. Найдите вероятность того, что «орёл» выпадет ровно $${k}$ раз.`,
          `A coin is tossed $${n}$ times. Find the probability of exactly $${k}$ head${k === 1 ? '' : 's'}.`,
        ),
    [fav, tot],
    atLeastOne
      ? [
          [1, tot],
          [n, tot],
          [1, 2],
        ]
      : [
          [k, n],
          [1, tot],
          [C(n, k), 2 * n],
          [k, tot],
        ],
    atLeastOne
      ? [
          S(`$P = 1 - P(\\text{0}) = 1 - \\frac{1}{2^{${n}}} = ${frac(fav, tot)}$`),
          T(
            "Qarama-qarshi hodisa («birorta ham gerb yo'q») orqali hisoblash tezroq.",
            'Через противоположное событие («ни одного орла») — быстрее.',
            'Using the complement ("no heads at all") is faster.',
          ),
        ]
      : [
          T(
            `Barcha natijalar: $2^{${n}} = ${tot}$. Qulaylari: $${k}$ ta gerb o'rni tanlanadi — $C_{${n}}^{${k}} = ${C(n, k)}$.`,
            `Всего исходов: $2^{${n}} = ${tot}$. Благоприятных: выбираем места $${k}$ орлов — $C_{${n}}^{${k}} = ${C(n, k)}$.`,
            `Total outcomes: $2^{${n}} = ${tot}$. Favourable: choose the places of the $${k}$ heads — $C_{${n}}^{${k}} = ${C(n, k)}$.`,
          ),
          S(`$P = \\frac{${C(n, k)}}{${tot}} = ${frac(fav, tot)}$`),
        ],
    H(
      S(`$2^{${n}}$`),
      atLeastOne
        ? T(
            "Qarama-qarshi hodisani ko'ring.",
            'Рассмотрите противоположное событие.',
            'Consider the complement.',
          )
        : S(`$C_{${n}}^{${k}}$`),
      S('$P = \\frac{m}{n}$'),
    ),
    withF(atLeastOne ? `1 - S(1)/2**${n}` : `S(${Cpy(n, k)})/2**${n}`),
  );
}

function together(r: Rng): Draft {
  const n = r.int(4, 7);
  const kind = r.int(0, 2);
  const ans = kind === 0 ? 2 * fact(n - 1) : kind === 1 ? fact(n) - 2 * fact(n - 1) : fact(n - 1);
  const ctx =
    kind === 0
      ? T(
          `$${n}$ nafar do'st, ular orasida Ali va Vali, bir qatorga o'tirmoqchi. Ali va Vali yonma-yon o'tiradigan nechta usul bor?`,
          `$${n}$ друзей, среди них Али и Вали, садятся в ряд. Сколько способов, при которых Али и Вали сидят рядом?`,
          `$${n}$ friends, including Ali and Vali, sit in a row. In how many ways do Ali and Vali sit next to each other?`,
        )
      : kind === 1
        ? T(
            `$${n}$ nafar do'st, ular orasida Ali va Vali, bir qatorga o'tirmoqchi. Ali va Vali yonma-yon o'tirmaydigan nechta usul bor?`,
            `$${n}$ друзей, среди них Али и Вали, садятся в ряд. Сколько способов, при которых Али и Вали не сидят рядом?`,
            `$${n}$ friends, including Ali and Vali, sit in a row. In how many ways are Ali and Vali not next to each other?`,
          )
        : T(
            `$${n}$ kishi dumaloq stol atrofiga necha xil usulda o'tirishi mumkin (aylantirib hosil qilinadigan joylashuvlar bir xil hisoblanadi)?`,
            `Сколькими способами $${n}$ человек могут сесть за круглый стол (рассадки, отличающиеся поворотом, считаются одинаковыми)?`,
            `In how many ways can $${n}$ people sit around a round table (rotations count as the same)?`,
          );
  return mcn(
    ctx,
    ans,
    kind === 0
      ? [fact(n - 1), fact(n), 2 * fact(n), fact(n) - 2 * fact(n - 1)]
      : kind === 1
        ? [2 * fact(n - 1), fact(n), fact(n) - fact(n - 1), fact(n - 2)]
        : [fact(n), fact(n - 2), n * (n - 1), fact(n) / 2],
    [
      kind === 0
        ? T(
            `Ali va Valini bitta «blok» deb olamiz: $${n - 1}$ ta ob'ekt — $${n - 1}!$ usul; blok ichida $2$ usul.`,
            `Считаем Али и Вали одним «блоком»: $${n - 1}$ объектов — $${n - 1}!$ способов; внутри блока $2$ способа.`,
            `Treat Ali and Vali as one "block": $${n - 1}$ objects — $${n - 1}!$ ways; $2$ ways inside the block.`,
          )
        : kind === 1
          ? T(
              `Barcha usullardan yonma-yon bo'lganlarini ayiramiz: $${n}! - 2\\cdot ${n - 1}!$.`,
              `Из всех способов вычитаем те, где они рядом: $${n}! - 2\\cdot ${n - 1}!$.`,
              `Subtract the "together" cases from all: $${n}! - 2\\cdot ${n - 1}!$.`,
            )
          : T(
              'Bir kishini joyiga «mahkamlab», qolganlarini joylashtiramiz: $(n - 1)!$.',
              'Закрепим одного человека, остальных рассаживаем: $(n - 1)!$.',
              'Fix one person and arrange the rest: $(n - 1)!$.',
            ),
      S(
        kind === 0
          ? `$2\\cdot ${n - 1}! = 2\\cdot ${fact(n - 1)} = ${ans}$`
          : kind === 1
            ? `$${fact(n)} - ${2 * fact(n - 1)} = ${ans}$`
            : `$${n - 1}! = ${ans}$`,
      ),
    ],
    H(
      kind === 2
        ? T('Aylanishlar bir xil.', 'Повороты одинаковы.', 'Rotations are the same.')
        : T(
            'Yonma-yonlarni bitta blok deb oling.',
            'Склейте соседей в один блок.',
            'Glue the pair into one block.',
          ),
      kind === 1
        ? T(
            'Qarama-qarshi holatni ayiring.',
            'Вычтите противоположный случай.',
            'Subtract the complementary case.',
          )
        : T(
            'Blok ichidagi tartibni unutmang.',
            'Не забудьте порядок внутри блока.',
            'Remember the order inside the block.',
          ),
      S(kind === 2 ? '$(n - 1)!$' : `$2\\cdot ${n - 1}!$`),
    ),
    withF(kind === 0 ? `2*${F(n - 1)}` : kind === 1 ? `${F(n)} - 2*${F(n - 1)}` : `${F(n)}//${n}`),
    { pos: true },
  );
}

function committee(r: Rng): Draft {
  const m = r.int(4, 9);
  const g = r.int(3, 8);
  const a = r.int(1, 3);
  const b = r.int(1, 3);
  const atLeast = r.int(0, 2) === 0;
  if (atLeast) {
    const k = r.int(2, 4);
    if (k > m) return committee(r);
    const ans = C(m + g, k) - C(m, k);
    return mcn(
      T(
        `Guruhda $${m}$ nafar yigit va $${g}$ nafar qiz bor. $${k}$ kishilik delegatsiyada kamida bitta qiz bo'ladigan nechta tanlash usuli bor?`,
        `В группе $${m}$ юношей и $${g}$ девушек. Сколькими способами можно выбрать делегацию из $${k}$ человек, в которой есть хотя бы одна девушка?`,
        `A group has $${m}$ boys and $${g}$ girls. In how many ways can a delegation of $${k}$ with at least one girl be chosen?`,
      ),
      ans,
      [C(m + g, k), C(g, 1) * C(m + g - 1, k - 1), C(g, k), ans + C(m, k) - 1],
      [
        S(`$C_{${m + g}}^{${k}} = ${C(m + g, k)}$`),
        T(
          `Qizsiz (faqat yigitlar): $C_{${m}}^{${k}} = ${C(m, k)}$.`,
          `Без девушек (только юноши): $C_{${m}}^{${k}} = ${C(m, k)}$.`,
          `With no girls (boys only): $C_{${m}}^{${k}} = ${C(m, k)}$.`,
        ),
        S(`$${C(m + g, k)} - ${C(m, k)} = ${ans}$`),
        T(
          '«Kamida bitta» — deyarli doim qarama-qarshi hodisa orqali tezroq.',
          '«Хотя бы один» — почти всегда быстрее через противоположное событие.',
          '"At least one" is almost always faster via the complement.',
        ),
      ],
      H(
        T('Hammasini sanang.', 'Посчитайте все варианты.', 'Count all choices.'),
        T(
          'Qizsiz variantlarni ayiring.',
          'Вычтите варианты без девушек.',
          'Subtract the all-boy choices.',
        ),
        S(`$C_{${m + g}}^{${k}} - C_{${m}}^{${k}}$`),
      ),
      withF(`${Cpy(m + g, k)} - ${Cpy(m, k)}`),
      { pos: true },
    );
  }
  const ans = C(m, a) * C(g, b);
  return mcn(
    T(
      `Guruhda $${m}$ nafar yigit va $${g}$ nafar qiz bor. $${a}$ yigit va $${b}$ qizdan iborat jamoani necha xil usulda tuzish mumkin?`,
      `В группе $${m}$ юношей и $${g}$ девушек. Сколькими способами можно составить команду из $${a}$ ${a === 1 ? 'юноши' : 'юношей'} и $${b}$ ${b === 1 ? 'девушки' : 'девушек'}?`,
      `A group has $${m}$ boys and $${g}$ girls. In how many ways can a team of $${a}$ boy${a === 1 ? '' : 's'} and $${b}$ girl${b === 1 ? '' : 's'} be formed?`,
    ),
    ans,
    [
      C(m, a) + C(g, b),
      C(m + g, a + b),
      (fact(m) / fact(m - a)) * (fact(g) / fact(g - b)),
      ans * 2,
    ],
    [
      S(`$C_{${m}}^{${a}} = ${C(m, a)},\\quad C_{${g}}^{${b}} = ${C(g, b)}$`),
      T(
        `Ko'paytirish qoidasi (ikkala tanlov birga bajariladi): $${C(m, a)}\\cdot ${C(g, b)} = ${ans}$.`,
        `Правило произведения (оба выбора делаются вместе): $${C(m, a)}\\cdot ${C(g, b)} = ${ans}$.`,
        `Product rule (both choices are made together): $${C(m, a)}\\cdot ${C(g, b)} = ${ans}$.`,
      ),
    ],
    H(
      T(
        'Yigitlar va qizlarni alohida tanlang.',
        'Выбирайте юношей и девушек отдельно.',
        'Choose boys and girls separately.',
      ),
      T("Qo'shish yoki ko'paytirish?", 'Складывать или умножать?', 'Add or multiply?'),
      S(`$C_{${m}}^{${a}}\\cdot C_{${g}}^{${b}}$`),
    ),
    withF(`${Cpy(m, a)}*${Cpy(g, b)}`),
    { pos: true },
  );
}

function shooters(r: Rng): Draft {
  const p1 = r.int(5, 9);
  const p2 = r.int(4, 9);
  const kind = r.int(0, 2);
  const P1 = p1 / 10;
  const P2 = p2 / 10;
  const ans =
    kind === 0 ? P1 * (1 - P2) + P2 * (1 - P1) : kind === 1 ? 1 - (1 - P1) * (1 - P2) : P1 * P2;
  const v = Math.round(ans * 100) / 100;
  const q = (n: number) => T(`$0{,}${n}$`, `$0{,}${n}$`, `$0.${n}$`);
  const ask =
    kind === 0
      ? T(
          "rosa bitta o'q nishonga tegish",
          'ровно одна пуля попадёт в цель',
          'exactly one shot hits',
        )
      : kind === 1
        ? T(
            "kamida bitta o'q nishonga tegish",
            'хотя бы одна пуля попадёт в цель',
            'at least one shot hits',
          )
        : T("ikkala o'q ham nishonga tegish", 'обе пули попадут в цель', 'both shots hit');
  return mcn(
    T(
      `Ikki mergan bir-biriga bog'liq bo'lmagan holda bittadan o'q uzadi. Birinchisining nishonga tegish ehtimoli ${q(p1).uz}, ikkinchisiniki ${q(p2).uz}. ${ask.uz.charAt(0).toUpperCase() + ask.uz.slice(1)} ehtimolini toping.`,
      `Два стрелка независимо делают по одному выстрелу. Вероятность попадания первого ${q(p1).ru}, второго ${q(p2).ru}. Найдите вероятность того, что ${ask.ru}.`,
      `Two marksmen each fire one shot independently. The first hits with probability ${q(p1).en}, the second with ${q(p2).en}. Find the probability that ${ask.en}.`,
    ),
    v,
    kind === 0
      ? [P1 * P2, P1 + P2 - 1, 1 - P1 * P2, (P1 + P2) / 2]
      : kind === 1
        ? [P1 * P2, (1 - P1) * (1 - P2), Math.min(0.99, P1 + P2 - 0.1), P1]
        : [P1 + P2 - 1, 1 - (1 - P1) * (1 - P2), (P1 + P2) / 2, P1],
    [
      kind === 0
        ? S(`$P = p_1(1 - p_2) + p_2(1 - p_1)$`)
        : kind === 1
          ? T(
              'Qarama-qarshi hodisa: ikkalasi ham tegmaydi — $(1 - p_1)(1 - p_2)$.',
              'Противоположное событие: оба промахнулись — $(1 - p_1)(1 - p_2)$.',
              'Complement: both miss — $(1 - p_1)(1 - p_2)$.',
            )
          : T(
              "Bog'liq bo'lmagan hodisalar ehtimollari ko'paytiriladi.",
              'Вероятности независимых событий перемножаются.',
              'Probabilities of independent events multiply.',
            ),
      TL3(
        kind === 0
          ? (d) => `$${d(P1)}\\cdot ${d(1 - P2)} + ${d(P2)}\\cdot ${d(1 - P1)} = ${d(v)}$`
          : kind === 1
            ? (d) => `$1 - ${d(1 - P1)}\\cdot ${d(1 - P2)} = ${d(v)}$`
            : (d) => `$${d(P1)}\\cdot ${d(P2)} = ${d(v)}$`,
      ),
    ],
    H(
      kind === 0
        ? T(
            "«Rosa bitta» = (birinchisi tegadi va ikkinchisi tegmaydi) yoki (birinchisi tegmaydi va ikkinchisi tegadi); «va» — ko'paytirish, «yoki» — qo'shish.",
            '«Ровно одна» = (первый попал и второй промахнулся) или (первый промахнулся и второй попал); «и» — умножение, «или» — сложение.',
            '"Exactly one" = (first hits and second misses) or (first misses and second hits); "and" multiplies, "or" adds.',
          )
        : kind === 1
          ? T(
              '«Kamida bitta» ning qarama-qarshisi — «ikkalasi ham tegmaydi».',
              'Противоположное к «хотя бы одна» — «оба промахнулись».',
              'The complement of "at least one" is "both miss".',
            )
          : T(
              "«Ikkalasi ham» = birinchisi tegadi va ikkinchisi tegadi; o'qlar bog'liq emas — ehtimollar ko'paytiriladi.",
              '«Обе» = первый попал и второй попал; выстрелы независимы — вероятности перемножаются.',
              '"Both" = the first hits and the second hits; the shots are independent, so multiply.',
            ),
      TL3(
        kind === 0
          ? (d) => `$P = ${d(P1)}\\cdot ${d(1 - P2)} + ${d(P2)}\\cdot ${d(1 - P1)}$`
          : kind === 1
            ? (d) => `$P = 1 - ${d(1 - P1)}\\cdot ${d(1 - P2)}$`
            : (d) => `$P = ${d(P1)}\\cdot ${d(P2)}$`,
      ),
      TL3(
        kind === 0
          ? (d) => `$${d(P1 * (1 - P2))} + ${d(P2 * (1 - P1))}$`
          : kind === 1
            ? (d) => `$1 - ${d((1 - P1) * (1 - P2))}$`
            : () => `$\\frac{${p1}\\cdot ${p2}}{100}$`,
      ),
    ),
    kind === 0
      ? `S(${p1})/10*(1 - S(${p2})/10) + S(${p2})/10*(1 - S(${p1})/10)`
      : kind === 1
        ? `1 - (1 - S(${p1})/10)*(1 - S(${p2})/10)`
        : `S(${p1})/10*S(${p2})/10`,
  );
}
const TL3 = (f: (d: (n: number) => string) => string) => {
  const dz = (n: number) => String(Math.round(n * 100) / 100).replace('.', '{,}');
  const de = (n: number) => String(Math.round(n * 100) / 100);
  return T(f(dz), f(dz), f(de));
};

const WORDS: string[] = [
  'ANANAS',
  'KAKAO',
  'BARABAN',
  'QOVOQ',
  'TARTIB',
  'MATEMATIKA',
  'ALLA',
  'KITOB',
  'OLMA',
  'TOSHKENT',
  'SAMARQAND',
  'DADA',
  'ARRA',
];
function anagram(r: Rng): Draft {
  const w = r.pick(WORDS);
  const cnt = new Map<string, number>();
  for (const ch of w) cnt.set(ch, (cnt.get(ch) ?? 0) + 1);
  const reps = [...cnt.values()].filter((v) => v > 1);
  const n = w.length;
  const ans = fact(n) / reps.reduce((p, v) => p * fact(v), 1);
  const den = reps.map((v) => `${v}!`).join('\\cdot ');
  return mcn(
    T(
      `«${w}» so'zidagi harflarning o'rnini almashtirib, nechta turli «so'z» (harflar ketma-ketligi) hosil qilish mumkin (berilgan so'z ham hisobga olinadi)?`,
      `Сколько различных «слов» (последовательностей букв) можно получить перестановкой букв слова «${w}» (само слово тоже считается)?`,
      `How many different "words" (letter sequences) can be made by rearranging the letters of «${w}» (the word itself included)?`,
    ),
    ans,
    [fact(n), ans * 2, ans / 2, fact(n - 1), ans + 1],
    [
      T(
        `Harflar soni $${n}$; takrorlanuvchilar: ${
          [...cnt.entries()]
            .filter(([, v]) => v > 1)
            .map(([k, v]) => `${k} — ${v}`)
            .join(', ') || "yo'q"
        }.`,
        `Букв $${n}$; повторяются: ${
          [...cnt.entries()]
            .filter(([, v]) => v > 1)
            .map(([k, v]) => `${k} — ${v}`)
            .join(', ') || 'нет'
        }.`,
        `There are $${n}$ letters; repeated: ${
          [...cnt.entries()]
            .filter(([, v]) => v > 1)
            .map(([k, v]) => `${k} — ${v}`)
            .join(', ') || 'none'
        }.`,
      ),
      S(
        reps.length
          ? `$\\frac{${n}!}{${den}} = \\frac{${fact(n)}}{${reps.reduce((p, v) => p * fact(v), 1)}} = ${ans}$`
          : `$${n}! = ${ans}$`,
      ),
      T(
        "Bir xil harflarning o'rnini almashtirish yangi so'z bermaydi — shuning uchun bo'lamiz.",
        'Перестановка одинаковых букв не даёт нового слова — поэтому делим.',
        'Swapping identical letters gives no new word — hence the division.',
      ),
    ],
    H(
      T(
        'Takrorlanuvchi harflarni sanang.',
        'Посчитайте повторяющиеся буквы.',
        'Count the repeated letters.',
      ),
      S('$\\frac{n!}{k_1!\\,k_2!\\cdots}$'),
      S(`$${n}! = ${fact(n)}$`),
    ),
    withF(`${F(n)}//${pN(reps.length ? reps.map((v) => F(v)).join('*') : '1')}`),
    { pos: true },
  );
}

function triangles(r: Rng): Draft {
  const circle = r.int(0, 1) === 0;
  if (circle) {
    const n = r.int(5, 14);
    return mcn(
      T(
        `Aylanada $${n}$ ta nuqta belgilangan. Uchlari shu nuqtalarda bo'lgan nechta uchburchak mavjud?`,
        `На окружности отмечено $${n}$ точек. Сколько существует треугольников с вершинами в этих точках?`,
        `$${n}$ points are marked on a circle. How many triangles have their vertices among these points?`,
      ),
      C(n, 3),
      [fact(n) / fact(n - 3), C(n, 2), n * (n - 1), C(n, 3) * 2],
      [
        T(
          "Aylanadagi istalgan uchta nuqta bir to'g'ri chiziqda yotmaydi, tartib muhim emas.",
          'Никакие три точки окружности не лежат на одной прямой, порядок не важен.',
          'No three points of a circle are collinear, and order does not matter.',
        ),
        S(`$C_{${n}}^3 = \\frac{${n}\\cdot ${n - 1}\\cdot ${n - 2}}{6} = ${C(n, 3)}$`),
      ],
      H(
        T(
          'Uchburchak — uchta nuqtani tanlash.',
          'Треугольник — выбор трёх точек.',
          'A triangle is a choice of three points.',
        ),
        S('$C_n^3$'),
        S(`$\\frac{${n}\\cdot ${n - 1}\\cdot ${n - 2}}{6}$`),
      ),
      withF(Cpy(n, 3)),
      { pos: true },
    );
  }
  const m = r.int(3, 8);
  const k = r.int(2, 7);
  const ans = C(m, 2) * k + C(k, 2) * m;
  return mcn(
    T(
      `Ikki parallel to'g'ri chiziqning birida $${m}$ ta, ikkinchisida $${k}$ ta nuqta belgilangan. Uchlari shu nuqtalarda bo'lgan nechta uchburchak bor?`,
      `На одной из двух параллельных прямых отмечено $${m}$ точек, на другой — $${k}$. Сколько существует треугольников с вершинами в этих точках?`,
      `One of two parallel lines carries $${m}$ marked points and the other $${k}$. How many triangles have their vertices at these points?`,
    ),
    ans,
    [C(m + k, 3), C(m, 2) * k, m * k * (m + k - 2), ans + C(m, 3)],
    [
      T(
        'Bir chiziqdagi uchta nuqta uchburchak bermaydi: 2 ta nuqta bir chiziqdan, 1 tasi ikkinchisidan.',
        'Три точки одной прямой треугольника не дают: 2 точки с одной прямой и 1 с другой.',
        'Three points on one line make no triangle: take 2 points from one line and 1 from the other.',
      ),
      S(
        `$C_{${m}}^2\\cdot ${k} + C_{${k}}^2\\cdot ${m} = ${C(m, 2) * k} + ${C(k, 2) * m} = ${ans}$`,
      ),
      T(
        `Yoki: $C_{${m + k}}^3 - C_{${m}}^3 - C_{${k}}^3 = ${C(m + k, 3)} - ${C(m, 3)} - ${C(k, 3)} = ${ans}$.`,
        `Или: $C_{${m + k}}^3 - C_{${m}}^3 - C_{${k}}^3 = ${C(m + k, 3)} - ${C(m, 3)} - ${C(k, 3)} = ${ans}$.`,
        `Or: $C_{${m + k}}^3 - C_{${m}}^3 - C_{${k}}^3 = ${C(m + k, 3)} - ${C(m, 3)} - ${C(k, 3)} = ${ans}$.`,
      ),
    ],
    H(
      T(
        'Qaysi uchliklar uchburchak bermaydi?',
        'Какие тройки не дают треугольника?',
        'Which triples do not form a triangle?',
      ),
      T("Ikki holatni qo'shing.", 'Сложите два случая.', 'Add the two cases.'),
      S(`$C_{${m}}^2\\cdot ${k} + C_{${k}}^2\\cdot ${m}$`),
    ),
    withF(`${Cpy(m + k, 3)} - ${m >= 3 ? Cpy(m, 3) : '0'} - ${k >= 3 ? Cpy(k, 3) : '0'}`),
    { pos: true },
  );
}

function evenSum(r: Rng): Draft {
  const n = r.int(6, 13);
  const odd = r.int(0, 1) === 0;
  const e = Math.floor(n / 2);
  const o = n - e;
  const fav = odd ? e * o : C(e, 2) + C(o, 2);
  const tot = C(n, 2);
  const L = pyRange(1, n);
  return mcf(
    T(
      `$1$ dan $${n}$ gacha bo'lgan sonlardan tavakkaliga ikkita turli son tanlanadi. Ularning yig'indisi ${odd ? 'toq' : 'juft'} bo'lish ehtimolini toping.`,
      `Из чисел от $1$ до $${n}$ наугад выбирают два различных. Найдите вероятность того, что их сумма ${odd ? 'нечётна' : 'чётна'}.`,
      `Two different numbers are chosen at random from $1$ to $${n}$. Find the probability that their sum is ${odd ? 'odd' : 'even'}.`,
    ),
    [fav, tot],
    [
      [1, 2],
      [tot - fav, tot],
      [odd ? C(e, 2) + C(o, 2) : e * o, tot],
      [fav, n * n],
    ],
    [
      T(
        `Juft sonlar $${e}$ ta, toq sonlar $${o}$ ta; jami juftliklar $C_{${n}}^2 = ${tot}$.`,
        `Чётных чисел $${e}$, нечётных $${o}$; всего пар $C_{${n}}^2 = ${tot}$.`,
        `There are $${e}$ even and $${o}$ odd numbers; pairs in total: $C_{${n}}^2 = ${tot}$.`,
      ),
      odd
        ? T(
            `Toq yig'indi — bitta juft va bitta toq: $${e}\\cdot ${o} = ${fav}$.`,
            `Нечётная сумма — одно чётное и одно нечётное: $${e}\\cdot ${o} = ${fav}$.`,
            `An odd sum needs one even and one odd: $${e}\\cdot ${o} = ${fav}$.`,
          )
        : T(
            `Juft yig'indi — ikkalasi juft yoki ikkalasi toq: $C_{${e}}^2 + C_{${o}}^2 = ${C(e, 2)} + ${C(o, 2)} = ${fav}$.`,
            `Чётная сумма — оба чётные или оба нечётные: $C_{${e}}^2 + C_{${o}}^2 = ${C(e, 2)} + ${C(o, 2)} = ${fav}$.`,
            `An even sum needs both even or both odd: $C_{${e}}^2 + C_{${o}}^2 = ${C(e, 2)} + ${C(o, 2)} = ${fav}$.`,
          ),
      S(`$P = \\frac{${fav}}{${tot}} = ${frac(fav, tot)}$`),
    ],
    H(
      T(
        'Sonlarni juft va toqlarga ajrating.',
        'Разбейте числа на чётные и нечётные.',
        'Split the numbers into even and odd.',
      ),
      T("Yig'indi qachon juft bo'ladi?", 'Когда сумма чётна?', 'When is a sum even?'),
      S(`$\\frac{m}{C_{${n}}^2}$`),
    ),
    `(lambda L: S([1 for a in L for b in L if a < b and ${modPy('a + b', 2)} == ${odd ? 1 : 0}].count(1))/[1 for a in L for b in L if a < b].count(1))(${L})`,
  );
}

const abComb: SkillDef = {
  id: 'ab-combinatorics',
  title: T(
    'Kombinatorika va ehtimollik asoslari',
    'Основы комбинаторики и вероятности',
    'Combinatorics and probability basics',
  ),
  theory: T(
    "Ko'paytirish qoidasi: birinchi tanlov $m$ usulda, ikkinchisi $n$ usulda bo'lsa, birgalikda $mn$ usul; bir-birini istisno qiluvchi holatlar qo'shiladi. Asosiy formulalar: o'rin almashtirish $P_n = n!$; o'rinlashtirish (tartib muhim) $A_n^k = \\frac{n!}{(n - k)!}$; guruhlash (tartib muhim emas) $C_n^k = \\frac{n!}{k!(n - k)!}$; takrorlanuvchi harflar: $\\frac{n!}{k_1!k_2!\\cdots}$; dumaloq stol: $(n - 1)!$; «yonma-yon» — blok usuli: $2\\cdot(n - 1)!$. Raqamlardan son tuzishda $0$ birinchi o'rinda turmaydi; juftlik masalalarida oxirgi raqamdan boshlang. Ehtimollik: $P = \\frac{m}{n}$ (teng imkoniyatli natijalar); qarama-qarshi hodisa $P(\\bar A) = 1 - P(A)$ — «kamida bitta» uchun eng tez yo'l; bog'liq bo'lmagan hodisalar uchun $P(AB) = P(A)P(B)$. Ikki kubik — $36$ natija, $(1; 2)$ va $(2; 1)$ turli. Qaytarmasdan olishda ikkinchi ehtimol maxraji bittaga kamayadi. Misol: 5 oq va 3 qora shardan qaytarmasdan 2 tasi olinsa, ikkalasi oq bo'lish ehtimoli $\\frac58\\cdot\\frac47 = \\frac{5}{14}$. Tipik xatolar: $A$ va $C$ ni adashtirish, $0$ birinchi raqam bo'lishini hisobga olmaslik, qaytarmasdan olishni qaytarib olish deb hisoblash.",
    'Правило произведения: если первый выбор делается $m$ способами, а второй $n$, то вместе $mn$ способов; несовместные случаи складываются. Основные формулы: перестановки $P_n = n!$; размещения (порядок важен) $A_n^k = \\frac{n!}{(n - k)!}$; сочетания (порядок не важен) $C_n^k = \\frac{n!}{k!(n - k)!}$; повторяющиеся буквы: $\\frac{n!}{k_1!k_2!\\cdots}$; круглый стол: $(n - 1)!$; «рядом» — метод блока: $2\\cdot(n - 1)!$. При составлении чисел из цифр $0$ не может стоять первым; в задачах на чётность начинайте с последней цифры. Вероятность: $P = \\frac{m}{n}$ (равновозможные исходы); противоположное событие $P(\\bar A) = 1 - P(A)$ — самый быстрый путь для «хотя бы один»; для независимых событий $P(AB) = P(A)P(B)$. Две кости — $36$ исходов, $(1; 2)$ и $(2; 1)$ различны. При выборе без возвращения знаменатель второй вероятности уменьшается на один. Пример: из 5 белых и 3 чёрных шаров без возвращения берут 2; вероятность, что оба белые, $\\frac58\\cdot\\frac47 = \\frac{5}{14}$. Типичные ошибки: путать $A$ и $C$, забыть, что $0$ не может быть первой цифрой, считать выбор без возвращения как с возвращением.',
    'Product rule: if the first choice can be made in $m$ ways and the second in $n$, together there are $mn$ ways; mutually exclusive cases add. Key formulas: permutations $P_n = n!$; arrangements (order matters) $A_n^k = \\frac{n!}{(n - k)!}$; combinations (order does not matter) $C_n^k = \\frac{n!}{k!(n - k)!}$; repeated letters: $\\frac{n!}{k_1!k_2!\\cdots}$; round table: $(n - 1)!$; "next to each other" — the block method: $2\\cdot(n - 1)!$. When forming numbers from digits, $0$ cannot be first; for evenness start with the last digit. Probability: $P = \\frac{m}{n}$ for equally likely outcomes; the complement $P(\\bar A) = 1 - P(A)$ is the fastest route for "at least one"; for independent events $P(AB) = P(A)P(B)$. Two dice give $36$ outcomes, and $(1, 2)$ differs from $(2, 1)$. Without replacement the second denominator drops by one. Example: drawing 2 balls without replacement from 5 white and 3 black, both white has probability $\\frac58\\cdot\\frac47 = \\frac{5}{14}$. Typical mistakes: mixing up $A$ and $C$, forgetting that $0$ cannot lead, treating draws without replacement as with replacement.',
  ),
  perLevel: BANK,
  templates: {
    easy: kinds(perm, arrangements, combos, urn, dice),
    medium: kinds(digitNumbers, twoDraws, pairs, coins, together),
    hard: kinds(committee, shooters, anagram, triangles, evenSum),
  },
};

export const abituriyentSkills: SkillDef[] = [abFast, abComb];
