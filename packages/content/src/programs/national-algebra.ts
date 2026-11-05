/**
 * Milliy sertifikat practice bank: exponential & logarithmic equations/inequalities and trigonometry.
 * Original exam-style generators; every answer is re-computed by SymPy (`verify`).
 */
import type { Localized } from '../schema';
import type { Draft, SkillDef } from '../gen/types';
import type { Rng } from '../gen/rng';
import { cv, poly, pN, sN } from '../gen/text';
import {
  BANK,
  CTG,
  H,
  S,
  T,
  TG,
  TL,
  deg,
  frac,
  gcd,
  kinds,
  mc,
  mcf,
  mcn,
  opt,
  par,
  pyRange,
  sumOf,
  type Lang,
} from './bank-kit';

/** Sum of a list with at most 6 elements (mathcore has no sum()). */
const sum6 = (list: string) =>
  `(lambda t: t[0] + t[1] + t[2] + t[3] + t[4] + t[5])(${list} + [0]*6)`;
const lin = (p: number, q: number) => poly([p, 'x'], [q, '']);
/** "a^{e}" with a fraction for negative integer powers. */
const powTex = (a: number, k: number) => (k >= 0 ? String(a ** k) : `\\frac{1}{${a ** -k}}`);
const powPy = (a: number, k: number) => (k >= 0 ? String(a ** k) : `S(1)/${a ** -k}`);
const optL = (f: (l: Lang) => string) => opt(f('uz'), f('ru'), f('en'));
const both = (a: number, b: number) =>
  opt(`$${a}$ va $${b}$`, `$${a}$ и $${b}$`, `$${a}$ and $${b}$`);

// ───────────────────────────── 3. Exponential & logarithmic ─────────────────────────────

function expSimple(r: Rng): Draft {
  const a = r.pick([2, 3, 5]);
  const maxK = a === 2 ? 8 : a === 3 ? 5 : 3;
  const p = r.pick([1, 2, 3]);
  let x0 = 0;
  let q = 0;
  let k = 0;
  for (;;) {
    x0 = r.int(-3, 5);
    q = r.int(-5, 6);
    k = p * x0 + q;
    if (k >= -3 && k <= maxK && k !== 0 && x0 !== 0) break;
  }
  const rhs = powTex(a, k);
  return mcn(
    T(
      `Tenglamani yeching: $${a}^{${lin(p, q)}} = ${rhs}$.`,
      `Решите уравнение $${a}^{${lin(p, q)}} = ${rhs}$.`,
      `Solve the equation $${a}^{${lin(p, q)}} = ${rhs}$.`,
    ),
    x0,
    [k - q, (k + q) / p, k, -x0, k / p],
    [
      T(
        `O'ng tomonni $${a}$ ning darajasi ko'rinishida yozamiz: $${rhs} = ${a}^{${k}}$.`,
        `Запишем правую часть как степень $${a}$: $${rhs} = ${a}^{${k}}$.`,
        `Write the right side as a power of $${a}$: $${rhs} = ${a}^{${k}}$.`,
      ),
      T(
        `Asoslar teng — ko'rsatkichlarni tenglaymiz: $${lin(p, q)} = ${k}$, $x = ${x0}$.`,
        `Основания равны — приравниваем показатели: $${lin(p, q)} = ${k}$, $x = ${x0}$.`,
        `Equal bases, so equate the exponents: $${lin(p, q)} = ${k}$, $x = ${x0}$.`,
      ),
    ],
    H(
      T(
        `$${rhs}$ ni $${a}$ ning darajasi sifatida yozing.`,
        `Представьте $${rhs}$ как степень числа $${a}$.`,
        `Write $${rhs}$ as a power of $${a}$.`,
      ),
      S(`$${rhs} = ${a}^{${k}}$`),
      S(`$${lin(p, q)} = ${k}$`),
    ),
    `(log(${powPy(a, k)}, ${a}) -${pN(q)})/${p}`,
  );
}

const LOG_BASES: [number, number][] = [
  [2, 3],
  [2, 4],
  [2, 5],
  [3, 2],
  [3, 3],
  [6, 2],
  [6, 3],
  [10, 2],
  [10, 3],
  [12, 2],
  [15, 2],
  [5, 2],
  [5, 3],
  [20, 2],
];
function logSum(r: Rng): Draft {
  const [a, k] = r.pick(LOG_BASES);
  const P = a ** k;
  const divs: number[] = [];
  for (let d = 2; d < P; d++) if (P % d === 0) divs.push(d);
  const x = r.pick(divs);
  const y = P / x;
  const diff = r.int(0, 2) === 0;
  const stem = diff
    ? `\\log_{${a}} ${P * x} - \\log_{${a}} ${x}`
    : `\\log_{${a}} ${x} + \\log_{${a}} ${y}`;
  return mcn(
    T(`Hisoblang: $${stem}$.`, `Вычислите $${stem}$.`, `Evaluate $${stem}$.`),
    k,
    [k + 1, k - 1, 2 * k, k * k, x + y],
    [
      diff
        ? S(
            `$\\log_{${a}} ${P * x} - \\log_{${a}} ${x} = \\log_{${a}}\\frac{${P * x}}{${x}} = \\log_{${a}} ${P}$`,
          )
        : S(
            `$\\log_{${a}} ${x} + \\log_{${a}} ${y} = \\log_{${a}}(${x}\\cdot ${y}) = \\log_{${a}} ${P}$`,
          ),
      S(`$${P} = ${a}^{${k}} \\Rightarrow \\log_{${a}} ${P} = ${k}$`),
    ],
    H(
      T(
        diff
          ? "Logarifmlar ayirmasi — bo'linmaning logarifmi."
          : "Logarifmlar yig'indisi — ko'paytmaning logarifmi.",
        diff
          ? 'Разность логарифмов — логарифм частного.'
          : 'Сумма логарифмов — логарифм произведения.',
        diff
          ? 'A difference of logs is the log of a quotient.'
          : 'A sum of logs is the log of a product.',
      ),
      S(diff ? `$\\frac{${P * x}}{${x}} = ${P}$` : `$${x}\\cdot ${y} = ${P}$`),
      S(`$${P} = ${a}^{?}$`),
    ),
    diff ? `log(${P * x}, ${a}) - log(${x}, ${a})` : `log(${x}, ${a}) + log(${y}, ${a})`,
  );
}

function logEq(r: Rng): Draft {
  for (;;) {
    const b = r.pick([2, 3, 5]);
    const k = r.int(1, b === 2 ? 5 : b === 3 ? 4 : 3);
    const p = r.pick([1, 2, 3, 4]);
    const x0 = r.int(-6, 12);
    const q = b ** k - p * x0;
    if (q === 0 || x0 === 0) continue;
    return mcn(
      T(
        `Tenglamani yeching: $\\log_{${b}}(${lin(p, q)}) = ${k}$.`,
        `Решите уравнение $\\log_{${b}}(${lin(p, q)}) = ${k}$.`,
        `Solve the equation $\\log_{${b}}(${lin(p, q)}) = ${k}$.`,
      ),
      x0,
      [(k - q) / p, (b * k - q) / p, (b ** k + q) / p, (k ** b - q) / p, x0 + 1],
      [
        T(
          `Logarifm ta'rifi bo'yicha: $${lin(p, q)} = ${b}^{${k}} = ${b ** k}$.`,
          `По определению логарифма: $${lin(p, q)} = ${b}^{${k}} = ${b ** k}$.`,
          `By the definition of a logarithm: $${lin(p, q)} = ${b}^{${k}} = ${b ** k}$.`,
        ),
        S(
          `$${cv(p === 1 ? '' : p, 'x')} = ${b ** k} - ${par(q)} = ${p * x0} \\Rightarrow x = ${x0}$`,
        ),
        T(
          `Tekshiruv: argument $${b ** k} > 0$ — ildiz mos keladi. Tuzoq: $${b}\\cdot ${k}$ yoki $${k}^{${b}}$ deb hisoblash.`,
          `Проверка: аргумент $${b ** k} > 0$ — корень подходит. Ловушка: считать $${b}\\cdot ${k}$ или $${k}^{${b}}$.`,
          `Check: the argument is $${b ** k} > 0$, so the root is valid. Trap: computing $${b}\\cdot ${k}$ or $${k}^{${b}}$.`,
        ),
      ],
      H(
        S(`$\\log_b A = k \\iff A = b^k$`),
        S(`$${lin(p, q)} = ${b}^{${k}}$`),
        S(`$${b}^{${k}} = ${b ** k}$`),
      ),
      `solve(log(${p}*x + ${q}, ${b}) - ${k}, x)[0]`,
    );
  }
}

function expIneqBasic(r: Rng): Draft {
  const a = r.pick([2, 3, 5, 7]);
  const k = r.int(1, a === 2 ? 6 : 3);
  const p = r.int(-4, 5);
  const strict = r.int(0, 1) === 0;
  const ans = strict ? k - p + 1 : k - p;
  const sign = strict ? '>' : '\\ge';
  const e = poly([1, 'x'], [p, '']);
  return mcn(
    T(
      `$${a}^{${e}} ${sign} ${a ** k}$ tengsizlikning eng kichik butun yechimini toping.`,
      `Найдите наименьшее целое решение неравенства $${a}^{${e}} ${sign} ${a ** k}$.`,
      `Find the smallest integer solution of $${a}^{${e}} ${sign} ${a ** k}$.`,
    ),
    ans,
    [strict ? k - p : k - p + 1, k + p, k + p + 1, -ans, k],
    [
      T(
        `$${a ** k} = ${a}^{${k}}$. Asos $${a} > 1$, shuning uchun tengsizlik belgisi saqlanadi: $${e} ${sign} ${k}$.`,
        `$${a ** k} = ${a}^{${k}}$. Основание $${a} > 1$, поэтому знак сохраняется: $${e} ${sign} ${k}$.`,
        `$${a ** k} = ${a}^{${k}}$. The base $${a} > 1$, so the sign is kept: $${e} ${sign} ${k}$.`,
      ),
      T(
        `$x ${sign} ${k - p}$; eng kichik butun yechim $${ans}$${strict ? ` ($${k - p}$ ning o'zi kirmaydi)` : ''}.`,
        `$x ${sign} ${k - p}$; наименьшее целое решение $${ans}$${strict ? ` (само $${k - p}$ не входит)` : ''}.`,
        `$x ${sign} ${k - p}$; the smallest integer solution is $${ans}$${strict ? ` ($${k - p}$ itself is excluded)` : ''}.`,
      ),
    ],
    H(
      T(
        'Ikkala tomonni bir xil asosga keltiring.',
        'Приведите обе части к одному основанию.',
        'Bring both sides to the same base.',
      ),
      T(
        `Asos $${a} > 1$ — belgi o'zgarmaydimi?`,
        `Основание $${a} > 1$ — меняется ли знак?`,
        `The base is $${a} > 1$ — does the sign flip?`,
      ),
      S(`$${e} ${sign} ${k}$`),
    ),
    `Min(*[v for v in ${pyRange(k - p - 3, k - p + 4)} if ${a}**(v + ${p}) ${strict ? '>' : '>='} ${a ** k}])`,
  );
}

function expQuad(r: Rng): Draft {
  const a = r.pick([2, 3]);
  const m = r.int(0, a === 2 ? 3 : 2);
  let n = r.int(0, a === 2 ? 3 : 2);
  while (n === m) n = r.int(0, a === 2 ? 3 : 2);
  const ext = r.int(0, 2) === 0;
  const t1 = a ** m;
  const t2 = ext ? -r.int(1, 6) : a ** n;
  const s = t1 + t2;
  const pr = t1 * t2;
  const ans = ext ? m : m + n;
  const mid =
    s === 0
      ? ''
      : ` ${s > 0 ? '-' : '+'} ${Math.abs(s) === 1 ? '' : `${Math.abs(s)}\\cdot `}${a}^x`;
  const eq = `${a * a}^x${mid} ${pr > 0 ? '+' : '-'} ${Math.abs(pr)} = 0`;
  return mcn(
    T(
      `$${eq}$ tenglamaning ildizlari yig'indisini toping.`,
      `Найдите сумму корней уравнения $${eq}$.`,
      `Find the sum of the roots of $${eq}$.`,
    ),
    ans,
    [t1 + t2, m * n, ext ? m + 1 : m + n + 1, ext ? -m : m * n + 1, t1 * t2],
    [
      T(
        `$t = ${a}^x > 0$ belgilaymiz: $${a * a}^x = t^2$, $${poly([1, 't^2'], [-s, 't'], [pr, ''])} = 0$.`,
        `Обозначим $t = ${a}^x > 0$: $${a * a}^x = t^2$, $${poly([1, 't^2'], [-s, 't'], [pr, ''])} = 0$.`,
        `Let $t = ${a}^x > 0$: $${a * a}^x = t^2$, $${poly([1, 't^2'], [-s, 't'], [pr, ''])} = 0$.`,
      ),
      ext
        ? T(
            `$t = ${t1}$ yoki $t = ${t2}$. $t = ${t2} < 0$ — mos emas ($${a}^x > 0$). $${a}^x = ${t1} \\Rightarrow x = ${m}$.`,
            `$t = ${t1}$ или $t = ${t2}$. $t = ${t2} < 0$ не подходит ($${a}^x > 0$). $${a}^x = ${t1} \\Rightarrow x = ${m}$.`,
            `$t = ${t1}$ or $t = ${t2}$. $t = ${t2} < 0$ is impossible ($${a}^x > 0$). $${a}^x = ${t1} \\Rightarrow x = ${m}$.`,
          )
        : T(
            `$t = ${t1}$ yoki $t = ${t2}$: $x = ${m}$ yoki $x = ${n}$. Yig'indi: $${m + n}$.`,
            `$t = ${t1}$ или $t = ${t2}$: $x = ${m}$ или $x = ${n}$. Сумма: $${m + n}$.`,
            `$t = ${t1}$ or $t = ${t2}$: $x = ${m}$ or $x = ${n}$. Sum: $${m + n}$.`,
          ),
      T(
        `Tuzoq: $t$ larning yig'indisini ($${t1 + t2}$) javob deb yozish — so'ralgan $x$ lar yig'indisi.`,
        `Ловушка: записать сумму значений $t$ ($${t1 + t2}$) — спрашивают сумму $x$.`,
        `Trap: answering with the sum of the $t$ values ($${t1 + t2}$) — the question asks about $x$.`,
      ),
    ],
    H(
      T(
        `$${a * a}^x = (${a}^x)^2$ ekanini ko'ring.`,
        `Заметьте, что $${a * a}^x = (${a}^x)^2$.`,
        `Notice that $${a * a}^x = (${a}^x)^2$.`,
      ),
      T(
        `$t = ${a}^x$ almashtirish, $t > 0$.`,
        `Замена $t = ${a}^x$, $t > 0$.`,
        `Substitute $t = ${a}^x$, $t > 0$.`,
      ),
      T(
        'Har bir musbat $t$ dan $x$ ni toping.',
        'Для каждого положительного $t$ найдите $x$.',
        'Find $x$ from each positive $t$.',
      ),
    ),
    sumOf(`[log(v, ${a}) for v in solve(t**2 -${pN(s)}*t ${sN(pr)}, t) if v > 0]`),
  );
}

function logDomain(r: Rng): Draft {
  for (;;) {
    const a = r.pick([2, 3]);
    const k = a === 2 ? r.int(3, 6) : r.int(2, 4);
    const N = a ** k;
    const divs: number[] = [];
    for (let d = 1; d * d < N; d++) if (N % d === 0) divs.push(d);
    const m = r.pick(divs);
    const n = N / m;
    const p = r.int(0, 6);
    const x1 = m - p;
    const q = p + n - m;
    const x2 = -n - p;
    if (x1 === 0 || x1 + x2 === x1) continue;
    const L1 = `\\log_{${a}}${p === 0 ? ' x' : `(x + ${p})`}`;
    const L2 = `\\log_{${a}}(x + ${q})`;
    return mc(
      T(
        `Tenglamani yeching: $${L1} + ${L2} = ${k}$.`,
        `Решите уравнение $${L1} + ${L2} = ${k}$.`,
        `Solve the equation $${L1} + ${L2} = ${k}$.`,
      ),
      `$${x1}$`,
      [`$${x2}$`, both(x2, x1), `$${x1 + x2}$`, `$${x1 + 1}$`],
      [
        T(
          `Soha: $x + ${p} > 0$ va $x + ${q} > 0$, ya'ni $x > ${-p}$.`,
          `ОДЗ: $x + ${p} > 0$ и $x + ${q} > 0$, т.е. $x > ${-p}$.`,
          `Domain: $x + ${p} > 0$ and $x + ${q} > 0$, i.e. $x > ${-p}$.`,
        ),
        S(
          `$(x + ${p})(x + ${q}) = ${a}^{${k}} = ${N} \\Rightarrow ${poly([1, 'x^2'], [p + q, 'x'], [p * q - N, ''])} = 0$`,
        ),
        T(
          `Ildizlar: $x = ${x1}$ va $x = ${x2}$. $x = ${x2}$ sohaga kirmaydi ($${x2} + ${p} = ${x2 + p} < 0$). Javob: $${x1}$.`,
          `Корни: $x = ${x1}$ и $x = ${x2}$. $x = ${x2}$ не входит в ОДЗ ($${x2} + ${p} = ${x2 + p} < 0$). Ответ: $${x1}$.`,
          `Roots: $x = ${x1}$ and $x = ${x2}$. $x = ${x2}$ is outside the domain ($${x2} + ${p} = ${x2 + p} < 0$). Answer: $${x1}$.`,
        ),
      ],
      H(
        T('Avval aniqlanish sohasini yozing.', 'Сначала запишите ОДЗ.', 'Write the domain first.'),
        T(
          "Logarifmlar yig'indisini bitta logarifmga birlashtiring.",
          'Объедините сумму логарифмов в один логарифм.',
          'Combine the sum into one logarithm.',
        ),
        T(
          'Har bir ildizni sohaga tekshiring.',
          'Проверьте каждый корень по ОДЗ.',
          'Check each root against the domain.',
        ),
      ),
      `[v for v in solve((x + ${p})*(x + ${q}) - ${N}, x) if v + ${p} > 0 and v + ${q} > 0][0]`,
      String(x1),
    );
  }
}

function logProps(r: Rng): Draft {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const a = r.pick([2, 3, 5, 7]);
    const m = r.int(2, 9);
    const k = r.pick([2, 3]);
    if (m === a) return logProps(r);
    return mcn(
      T(
        `Hisoblang: $${a}^{${k}\\log_{${a}} ${m}}$.`,
        `Вычислите $${a}^{${k}\\log_{${a}} ${m}}$.`,
        `Evaluate $${a}^{${k}\\log_{${a}} ${m}}$.`,
      ),
      m ** k,
      [k * m, m, a ** k * m, m + k, m ** (k + 1)],
      [
        S(`$${k}\\log_{${a}} ${m} = \\log_{${a}} ${m}^{${k}} = \\log_{${a}} ${m ** k}$`),
        S(`$${a}^{\\log_{${a}} ${m ** k}} = ${m ** k}$`),
      ],
      H(S('$k\\log_a b = \\log_a b^k$'), S('$a^{\\log_a b} = b$'), S(`$${m}^{${k}}$`)),
      `${a}**(${k}*log(${m}, ${a}))`,
    );
  }
  if (kind === 1) {
    const a = r.pick([2, 3, 5]);
    const j = r.int(2, a === 2 ? 6 : 4);
    let b = r.int(3, 15);
    while (b === a || b === a * a) b = r.int(3, 15);
    const c = a ** j;
    return mcn(
      T(
        `Hisoblang: $\\log_{${a}} ${b}\\cdot\\log_{${b}} ${c}$.`,
        `Вычислите $\\log_{${a}} ${b}\\cdot\\log_{${b}} ${c}$.`,
        `Evaluate $\\log_{${a}} ${b}\\cdot\\log_{${b}} ${c}$.`,
      ),
      j,
      [j + 1, j - 1, j * j, b, 2 * j],
      [
        T(
          `Asosni almashtirish: $\\log_{${b}} ${c} = \\frac{\\log_{${a}} ${c}}{\\log_{${a}} ${b}}$, demak ko'paytma $\\log_{${a}} ${c}$ ga teng.`,
          `Переход к новому основанию: $\\log_{${b}} ${c} = \\frac{\\log_{${a}} ${c}}{\\log_{${a}} ${b}}$, значит произведение равно $\\log_{${a}} ${c}$.`,
          `Change of base: $\\log_{${b}} ${c} = \\frac{\\log_{${a}} ${c}}{\\log_{${a}} ${b}}$, so the product equals $\\log_{${a}} ${c}$.`,
        ),
        S(`$\\log_{${a}} ${c} = \\log_{${a}} ${a}^{${j}} = ${j}$`),
      ],
      H(
        T(
          `$${b}$ ni hisoblab bo'lmaydi — u qisqarib ketadi.`,
          `$\\log_{${a}} ${b}$ не вычисляется — он сократится.`,
          `$\\log_{${a}} ${b}$ cannot be computed — it cancels.`,
        ),
        S('$\\log_a b\\cdot\\log_b c = \\log_a c$'),
        S(`$${c} = ${a}^{${j}}$`),
      ),
      `log(${b}, ${a})*log(${c}, ${b})`,
    );
  }
  const a = r.pick([2, 3]);
  const j = r.int(1, a === 2 ? 6 : 4);
  const sq = r.int(0, 1) === 0;
  const base = sq ? a * a : a ** 3;
  const den = sq ? 2 : 3;
  return mcf(
    T(
      `Hisoblang: $\\log_{${base}} ${a ** j}$.`,
      `Вычислите $\\log_{${base}} ${a ** j}$.`,
      `Evaluate $\\log_{${base}} ${a ** j}$.`,
    ),
    [j, den],
    [
      [j * den, 1],
      [den, j],
      [j, den + 1],
    ],
    [
      S(
        `$\\log_{${a}^{${den}}} ${a}^{${j}} = \\frac{${j}}{${den}}\\log_{${a}} ${a} = ${frac(j, den)}$`,
      ),
    ],
    H(
      S(`$${base} = ${a}^{${den}}$, $${a ** j} = ${a}^{${j}}$`),
      S('$\\log_{a^m} a^n = \\frac{n}{m}$'),
      S(`$\\frac{${j}}{${den}}$`),
    ),
    `log(${a ** j}, ${base})`,
  );
}

function expIneqHalf(r: Rng): Draft {
  const a = r.pick([2, 3, 5]);
  const k = r.int(1, a === 2 ? 5 : 3);
  const p = r.int(-3, 6);
  const ans = p - k - 1;
  const e = poly([1, 'x'], [-p, '']);
  return mcn(
    T(
      `$\\left(\\frac{1}{${a}}\\right)^{${e}} > ${a ** k}$ tengsizlikning eng katta butun yechimini toping.`,
      `Найдите наибольшее целое решение неравенства $\\left(\\frac{1}{${a}}\\right)^{${e}} > ${a ** k}$.`,
      `Find the largest integer solution of $\\left(\\frac{1}{${a}}\\right)^{${e}} > ${a ** k}$.`,
    ),
    ans,
    [p - k, p + k + 1, p + k, -ans, k - p],
    [
      S(`$\\left(\\frac{1}{${a}}\\right)^{${e}} = ${a}^{-(${e})},\\quad ${a ** k} = ${a}^{${k}}$`),
      T(
        `Asos $${a} > 1$: $-${pN(e)} > ${k} \\Rightarrow x < ${p - k}$.`,
        `Основание $${a} > 1$: $-${pN(e)} > ${k} \\Rightarrow x < ${p - k}$.`,
        `Base $${a} > 1$: $-${pN(e)} > ${k} \\Rightarrow x < ${p - k}$.`,
      ),
      T(
        `Eng katta butun yechim $${ans}$. Tuzoq: $\\frac{1}{${a}} < 1$ asosda belgini almashtirmaslik ($x > ${p + k}$).`,
        `Наибольшее целое решение $${ans}$. Ловушка: при основании $\\frac{1}{${a}} < 1$ не сменить знак ($x > ${p + k}$).`,
        `The largest integer solution is $${ans}$. Trap: keeping the sign with the base $\\frac{1}{${a}} < 1$ ($x > ${p + k}$).`,
      ),
    ],
    H(
      T(
        `$\\frac{1}{${a}} = ${a}^{-1}$ deb yozing.`,
        `Запишите $\\frac{1}{${a}} = ${a}^{-1}$.`,
        `Write $\\frac{1}{${a}} = ${a}^{-1}$.`,
      ),
      S(`$-${pN(e)} > ${k}$`),
      S(`$x < ${p - k}$`),
    ),
    `Max(*[v for v in ${pyRange(p - k - 4, p - k + 3)} if (S(1)/${a})**(v - ${p}) > ${a ** k}])`,
  );
}

function logIneqCount(r: Rng): Draft {
  const a = r.pick([2, 3, 5]);
  const k = r.int(1, a === 2 ? 4 : a === 3 ? 2 : 1);
  const p = r.int(-5, 6);
  const strict = r.int(0, 1) === 0;
  const N = a ** k;
  const ans = strict ? N - 1 : N;
  const e = poly([1, 'x'], [-p, '']);
  const sign = strict ? '<' : '\\le';
  return mcn(
    T(
      `$\\log_{${a}}(${e}) ${sign} ${k}$ tengsizlik nechta butun yechimga ega?`,
      `Сколько целых решений имеет неравенство $\\log_{${a}}(${e}) ${sign} ${k}$?`,
      `How many integer solutions does $\\log_{${a}}(${e}) ${sign} ${k}$ have?`,
    ),
    ans,
    [strict ? N : N - 1, N + 1, p + N, N + p - 1],
    [
      T(
        `Soha: $${e} > 0$, ya'ni $x > ${p}$.`,
        `ОДЗ: $${e} > 0$, т.е. $x > ${p}$.`,
        `Domain: $${e} > 0$, i.e. $x > ${p}$.`,
      ),
      S(`$${e} ${sign} ${a}^{${k}} = ${N} \\Rightarrow x ${sign} ${p + N}$`),
      T(
        `Demak, $${p} < x ${sign} ${p + N}$: butun sonlar $${p + 1}, \\dots, ${strict ? p + N - 1 : p + N}$ — jami $${ans}$ ta.`,
        `Итак, $${p} < x ${sign} ${p + N}$: целые числа $${p + 1}, \\dots, ${strict ? p + N - 1 : p + N}$ — всего $${ans}$.`,
        `So $${p} < x ${sign} ${p + N}$: the integers $${p + 1}, \\dots, ${strict ? p + N - 1 : p + N}$ — $${ans}$ in total.`,
      ),
    ],
    H(
      T(
        "Logarifm argumenti musbat bo'lishi shart.",
        'Аргумент логарифма должен быть положителен.',
        'The argument of a logarithm must be positive.',
      ),
      S(`$${e} ${sign} ${a}^{${k}}$`),
      T(
        'Oraliqdagi butun sonlarni sanang.',
        'Сосчитайте целые числа в промежутке.',
        'Count the integers in the interval.',
      ),
    ),
    `[1 for v in ${pyRange(p - 1, p + N + 2)} if v > ${p} and (log(v -${pN(p)}, ${a}) - ${k}).n() ${strict ? '< -1e-12' : '< 1e-12'}].count(1)`,
  );
}

function logBaseX(r: Rng): Draft {
  for (;;) {
    const r1 = r.int(2, 9);
    const r2 = r.int(0, 3) === 0 ? 1 : -r.int(1, 6);
    const p = r1 + r2;
    const q = -r1 * r2;
    if (p === 0 || r2 === -r1) continue;
    const why =
      r2 === 1
        ? T(
            "$x = 1$ — logarifm asosi $1$ bo'lishi mumkin emas.",
            '$x = 1$ — основание логарифма не может равняться $1$.',
            '$x = 1$ — a logarithm base cannot be $1$.',
          )
        : T(
            `$x = ${r2}$ — asos manfiy bo'lishi mumkin emas.`,
            `$x = ${r2}$ — основание не может быть отрицательным.`,
            `$x = ${r2}$ — the base cannot be negative.`,
          );
    return mc(
      T(
        `Tenglamani yeching: $\\log_x(${lin(p, q)}) = 2$.`,
        `Решите уравнение $\\log_x(${lin(p, q)}) = 2$.`,
        `Solve the equation $\\log_x(${lin(p, q)}) = 2$.`,
      ),
      `$${r1}$`,
      [`$${r2}$`, both(r2, r1), `$${r1 + r2}$`, `$${r1 + 1}$`],
      [
        T(
          `Soha: $x > 0$, $x \\ne 1$, $${lin(p, q)} > 0$.`,
          `ОДЗ: $x > 0$, $x \\ne 1$, $${lin(p, q)} > 0$.`,
          `Domain: $x > 0$, $x \\ne 1$, $${lin(p, q)} > 0$.`,
        ),
        S(
          `$x^2 = ${lin(p, q)} \\Rightarrow ${poly([1, 'x^2'], [-p, 'x'], [-q, ''])} = 0 \\Rightarrow x_1 = ${r1},\\ x_2 = ${r2}$`,
        ),
        why,
        T(`Javob: $${r1}$.`, `Ответ: $${r1}$.`, `Answer: $${r1}$.`),
      ],
      H(
        T(
          "Asosga qanday shartlar qo'yiladi?",
          'Какие условия накладываются на основание?',
          'What conditions does the base satisfy?',
        ),
        S(`$x^2 = ${lin(p, q)}$`),
        T(
          'Ikkala ildizni sohaga tekshiring.',
          'Проверьте оба корня по ОДЗ.',
          'Check both roots against the domain.',
        ),
      ),
      `[v for v in solve(x**2 -${pN(p)}*x -${pN(q)}, x) if v > 0 and v != 1][0]`,
      String(r1),
    );
  }
}

function logQuadProduct(r: Rng): Draft {
  for (;;) {
    const a = r.pick([2, 3, 5]);
    const m = r.int(-2, 4);
    const n = r.int(-2, 4);
    const s = m + n;
    if (m === n || s < 0 || a ** s > 250) continue;
    const L = `\\log_{${a}}`;
    const eq = `${poly([1, `${L}^2 x`], [-s, `${L} x`], [m * n, ''])} = 0`;
    const prod = a ** s;
    return mcn(
      T(
        `$${eq}$ tenglama ildizlarining ko'paytmasini toping.`,
        `Найдите произведение корней уравнения $${eq}$.`,
        `Find the product of the roots of $${eq}$.`,
      ),
      prod,
      [a ** (m * n), s, a ** m + a ** n, m * n, prod * a],
      [
        T(
          `$t = ${L} x$ belgilaymiz: $${poly([1, 't^2'], [-s, 't'], [m * n, ''])} = 0$, ildizlari $t_1 = ${m}$, $t_2 = ${n}$.`,
          `Обозначим $t = ${L} x$: $${poly([1, 't^2'], [-s, 't'], [m * n, ''])} = 0$, корни $t_1 = ${m}$, $t_2 = ${n}$.`,
          `Let $t = ${L} x$: $${poly([1, 't^2'], [-s, 't'], [m * n, ''])} = 0$, roots $t_1 = ${m}$, $t_2 = ${n}$.`,
        ),
        S(`$x_1x_2 = ${a}^{t_1}\\cdot ${a}^{t_2} = ${a}^{t_1 + t_2} = ${a}^{${s}} = ${prod}$`),
        T(
          `Tezkor usul: Viyet teoremasiga ko'ra $t_1 + t_2 = ${s}$, demak ko'paytma $${a}^{${s}}$ — tenglamani yechish shart emas.`,
          `Быстрый способ: по теореме Виета $t_1 + t_2 = ${s}$, значит произведение $${a}^{${s}}$ — решать уравнение не нужно.`,
          `Shortcut: by Vieta $t_1 + t_2 = ${s}$, so the product is $${a}^{${s}}$ — no need to solve.`,
        ),
      ],
      H(
        T(
          `$t = ${L} x$ almashtiring.`,
          `Сделайте замену $t = ${L} x$.`,
          `Substitute $t = ${L} x$.`,
        ),
        S(`$x_1x_2 = ${a}^{t_1 + t_2}$`),
        T(
          'Viyet: $t_1 + t_2 = ' + s + '$.',
          'Виет: $t_1 + t_2 = ' + s + '$.',
          'Vieta: $t_1 + t_2 = ' + s + '$.',
        ),
      ),
      `(lambda v: ${a}**v[0]*${a}**v[1])(solve(t**2 -${pN(s)}*t ${sN(m * n)}, t))`,
    );
  }
}

function expFactor(r: Rng): Draft {
  for (;;) {
    const a = r.pick([2, 3, 5]);
    const k = r.int(1, 3);
    const x0 = r.int(0, 4);
    const plus = r.int(0, 1) === 0;
    const f = plus ? a ** k + 1 : a ** k - 1;
    const C = a ** x0 * f;
    if (C > 3000 || f === 1) continue;
    const e = poly([1, 'x'], [k, '']);
    return mcn(
      T(
        `Tenglamani yeching: $${a}^{${e}} ${plus ? '+' : '-'} ${a}^x = ${C}$.`,
        `Решите уравнение $${a}^{${e}} ${plus ? '+' : '-'} ${a}^x = ${C}$.`,
        `Solve the equation $${a}^{${e}} ${plus ? '+' : '-'} ${a}^x = ${C}$.`,
      ),
      x0,
      [x0 + k, x0 - k, x0 + 1, C / f / a, k],
      [
        S(
          `$${a}^{${e}} ${plus ? '+' : '-'} ${a}^x = ${a}^x(${a}^{${k}} ${plus ? '+' : '-'} 1) = ${f}\\cdot ${a}^x$`,
        ),
        S(`$${f}\\cdot ${a}^x = ${C} \\Rightarrow ${a}^x = ${a ** x0} \\Rightarrow x = ${x0}$`),
      ],
      H(
        T(
          `Kichik darajani ($${a}^x$) qavsdan tashqariga chiqaring.`,
          `Вынесите за скобки меньшую степень ($${a}^x$).`,
          `Factor out the smaller power ($${a}^x$).`,
        ),
        S(`$${a}^{${e}} = ${a ** k}\\cdot ${a}^x$`),
        S(`$${a}^x = \\frac{${C}}{${f}}$`),
      ),
      `[v for v in ${pyRange(0, 9)} if ${a}**(v + ${k}) ${plus ? '+' : '-'} ${a}**v == ${C}][0]`,
    );
  }
}

function logIneqHalfCount(r: Rng): Draft {
  const a = r.pick([2, 3]);
  const k = r.int(1, a === 2 ? 4 : 2);
  const p = r.int(-4, 6);
  const N = a ** k;
  const e = poly([1, 'x'], [-p, '']);
  return mcn(
    T(
      `$\\log_{\\frac{1}{${a}}}(${e}) \\ge -${k}$ tengsizlikning butun yechimlari sonini toping.`,
      `Найдите число целых решений неравенства $\\log_{\\frac{1}{${a}}}(${e}) \\ge -${k}$.`,
      `Find the number of integer solutions of $\\log_{\\frac{1}{${a}}}(${e}) \\ge -${k}$.`,
    ),
    N,
    [N - 1, N + 1, p + N, 2 * N],
    [
      S(
        `$-${k} = \\log_{\\frac{1}{${a}}}\\left(\\frac{1}{${a}}\\right)^{-${k}} = \\log_{\\frac{1}{${a}}} ${N}$`,
      ),
      T(
        `Asos $\\frac{1}{${a}} < 1$ — belgi teskari o'zgaradi: $${e} \\le ${N}$; soha bilan: $0 < ${e} \\le ${N}$.`,
        `Основание $\\frac{1}{${a}} < 1$ — знак меняется: $${e} \\le ${N}$; с учётом ОДЗ: $0 < ${e} \\le ${N}$.`,
        `The base $\\frac{1}{${a}} < 1$ flips the sign: $${e} \\le ${N}$; with the domain: $0 < ${e} \\le ${N}$.`,
      ),
      T(
        `$${p} < x \\le ${p + N}$: butun sonlar $${p + 1}, \\dots, ${p + N}$ — $${N}$ ta.`,
        `$${p} < x \\le ${p + N}$: целые $${p + 1}, \\dots, ${p + N}$ — всего $${N}$.`,
        `$${p} < x \\le ${p + N}$: the integers $${p + 1}, \\dots, ${p + N}$ — $${N}$ of them.`,
      ),
    ],
    H(
      T(
        "Asos birdan kichik — tengsizlik belgisi nima bo'ladi?",
        'Основание меньше единицы — что происходит со знаком?',
        'The base is less than one — what happens to the sign?',
      ),
      T('Aniqlanish sohasini unutmang.', 'Не забудьте ОДЗ.', 'Do not forget the domain.'),
      S(`$0 < ${e} \\le ${N}$`),
    ),
    `[1 for v in ${pyRange(p - 1, p + N + 2)} if v > ${p} and (log(v -${pN(p)}, S(1)/${a}) + ${k}).n() > -1e-12].count(1)`,
  );
}

function logChain(r: Rng): Draft {
  const opts: [number, boolean, number][] = [
    [2, true, 1],
    [2, true, 2],
    [3, true, 1],
    [2, false, 1],
    [2, false, 2],
    [2, false, 3],
    [3, false, 1],
    [3, false, 2],
    [5, false, 1],
    [7, false, 1],
  ];
  const [a, three, j] = r.pick(opts);
  const e = three ? 4 * j : 2 * j;
  const rhs = three ? 7 * j : 3 * j;
  const x = a ** e;
  const lhs = three
    ? `\\log_{${a}} x + \\log_{${a * a}} x + \\log_{${a ** 4}} x`
    : `\\log_{${a}} x + \\log_{${a * a}} x`;
  const pows = Array.from({ length: 13 }, (_, i) => a ** i).join(',');
  return mcn(
    T(
      `Tenglamani yeching: $${lhs} = ${rhs}$.`,
      `Решите уравнение $${lhs} = ${rhs}$.`,
      `Solve the equation $${lhs} = ${rhs}$.`,
    ),
    x,
    [a ** j, a ** rhs, a ** (e - 1), a ** (e + 1), rhs * a],
    [
      T(
        `Barcha logarifmlarni $${a}$ asosga keltiramiz: $\\log_{${a}^m} x = \\frac{1}{m}\\log_{${a}} x$.`,
        `Приводим к основанию $${a}$: $\\log_{${a}^m} x = \\frac{1}{m}\\log_{${a}} x$.`,
        `Bring everything to base $${a}$: $\\log_{${a}^m} x = \\frac{1}{m}\\log_{${a}} x$.`,
      ),
      three
        ? S(
            `$\\left(1 + \\frac12 + \\frac14\\right)\\log_{${a}} x = \\frac74\\log_{${a}} x = ${rhs} \\Rightarrow \\log_{${a}} x = ${e}$`,
          )
        : S(
            `$\\left(1 + \\frac12\\right)\\log_{${a}} x = \\frac32\\log_{${a}} x = ${rhs} \\Rightarrow \\log_{${a}} x = ${e}$`,
          ),
      S(`$x = ${a}^{${e}} = ${x}$`),
    ],
    H(
      T(
        'Asoslar bir sonning darajalari.',
        'Основания — степени одного числа.',
        'The bases are powers of one number.',
      ),
      S('$\\log_{a^m} x = \\frac{1}{m}\\log_a x$'),
      S(`$\\log_{${a}} x = ${e}$`),
    ),
    `[v for v in [${pows}] if Abs((log(v, ${a}) + log(v, ${a * a})${three ? ` + log(v, ${a ** 4})` : ''} - ${rhs}).n()) < 1e-9][0]`,
    { pos: true },
  );
}

const msExpLog: SkillDef = {
  id: 'ms-exp-log',
  title: T(
    "Ko'rsatkichli va logarifmik tenglama va tengsizliklar",
    'Показательные и логарифмические уравнения и неравенства',
    'Exponential and logarithmic equations and inequalities',
  ),
  theory: T(
    "Ko'rsatkichli tenglama: ikkala tomonni bir asosga keltiramiz: $a^{f(x)} = a^{g(x)} \\iff f(x) = g(x)$ ($a > 0$, $a \\ne 1$). $a^{2x}$ qatnashsa, $t = a^x > 0$ almashtirish kvadrat tenglamaga olib keladi; manfiy $t$ tashlanadi. Umumiy ko'paytuvchi: $a^{x+k} - a^x = a^x(a^k - 1)$. Logarifm: $\\log_a b = c \\iff a^c = b$; xossalar: $\\log_a(bc) = \\log_a b + \\log_a c$, $\\log_a\\frac{b}{c} = \\log_a b - \\log_a c$, $\\log_a b^k = k\\log_a b$, $\\log_{a^m} b = \\frac{1}{m}\\log_a b$, $\\log_a b\\cdot\\log_b c = \\log_a c$, $a^{\\log_a b} = b$. Aniqlanish sohasi: argument $> 0$, asos $> 0$ va $\\ne 1$ — har bir ildizni tekshiring. Tengsizliklarda: asos $a > 1$ bo'lsa belgi saqlanadi, $0 < a < 1$ bo'lsa teskarisiga o'zgaradi. Misol: $\\log_{\\frac12}(x - 1) \\ge -2 \\iff 0 < x - 1 \\le 4 \\iff 1 < x \\le 5$. Tipik xatolar: sohani unutish, $\\frac{1}{2}$ asosda belgini almashtirmaslik, $t$ lar yig'indisini $x$ lar yig'indisi deb olish.",
    'Показательное уравнение: приводим обе части к одному основанию: $a^{f(x)} = a^{g(x)} \\iff f(x) = g(x)$ ($a > 0$, $a \\ne 1$). Если есть $a^{2x}$, замена $t = a^x > 0$ даёт квадратное уравнение; отрицательные $t$ отбрасываем. Общий множитель: $a^{x+k} - a^x = a^x(a^k - 1)$. Логарифм: $\\log_a b = c \\iff a^c = b$; свойства: $\\log_a(bc) = \\log_a b + \\log_a c$, $\\log_a\\frac{b}{c} = \\log_a b - \\log_a c$, $\\log_a b^k = k\\log_a b$, $\\log_{a^m} b = \\frac{1}{m}\\log_a b$, $\\log_a b\\cdot\\log_b c = \\log_a c$, $a^{\\log_a b} = b$. ОДЗ: аргумент $> 0$, основание $> 0$ и $\\ne 1$ — проверяйте каждый корень. В неравенствах: при $a > 1$ знак сохраняется, при $0 < a < 1$ меняется на противоположный. Пример: $\\log_{\\frac12}(x - 1) \\ge -2 \\iff 0 < x - 1 \\le 4 \\iff 1 < x \\le 5$. Типичные ошибки: забыть ОДЗ, не сменить знак при основании $\\frac{1}{2}$, принять сумму значений $t$ за сумму $x$.',
    'Exponential equation: bring both sides to one base: $a^{f(x)} = a^{g(x)} \\iff f(x) = g(x)$ ($a > 0$, $a \\ne 1$). If $a^{2x}$ appears, the substitution $t = a^x > 0$ gives a quadratic; negative $t$ are discarded. Common factor: $a^{x+k} - a^x = a^x(a^k - 1)$. Logarithm: $\\log_a b = c \\iff a^c = b$; properties: $\\log_a(bc) = \\log_a b + \\log_a c$, $\\log_a\\frac{b}{c} = \\log_a b - \\log_a c$, $\\log_a b^k = k\\log_a b$, $\\log_{a^m} b = \\frac{1}{m}\\log_a b$, $\\log_a b\\cdot\\log_b c = \\log_a c$, $a^{\\log_a b} = b$. Domain: argument $> 0$, base $> 0$ and $\\ne 1$ — check every root. In inequalities the sign is kept for $a > 1$ and reversed for $0 < a < 1$. Example: $\\log_{\\frac12}(x - 1) \\ge -2 \\iff 0 < x - 1 \\le 4 \\iff 1 < x \\le 5$. Typical mistakes: forgetting the domain, not reversing the sign for base $\\frac{1}{2}$, taking the sum of the $t$ values for the sum of the $x$ values.',
  ),
  perLevel: BANK,
  templates: {
    easy: kinds(expSimple, logSum, logEq, expIneqBasic),
    medium: kinds(expQuad, logDomain, logProps, expIneqHalf, logIneqCount),
    hard: kinds(logBaseX, logQuadProduct, expFactor, logIneqHalfCount, logChain),
  },
};

// ───────────────────────────── 4. Trigonometry ─────────────────────────────

type Fn = 'sin' | 'cos' | 'tg' | 'ctg';
const fnTex = (f: Fn, l: Lang) =>
  f === 'sin' ? '\\sin' : f === 'cos' ? '\\cos' : f === 'tg' ? TG[l] : CTG[l];
const fnPy = (f: Fn, arg: string) =>
  f === 'sin'
    ? `sin(${arg})`
    : f === 'cos'
      ? `cos(${arg})`
      : f === 'tg'
        ? `tan(${arg})`
        : `(1/tan(${arg}))`;

interface TV {
  f: Fn;
  a: number;
  sq: boolean;
  v: [number, number];
}
const tvTex = (t: TV, l: Lang) => `${fnTex(t.f, l)}${t.sq ? '^2' : ''} ${deg(t.a)}`;
const tvPy = (t: TV) => `${fnPy(t.f, `pi*${t.a}/180`)}${t.sq ? '**2' : ''}`;

const ACUTE: TV[] = [
  { f: 'sin', a: 30, sq: false, v: [1, 2] },
  { f: 'cos', a: 60, sq: false, v: [1, 2] },
  { f: 'tg', a: 45, sq: false, v: [1, 1] },
  { f: 'ctg', a: 45, sq: false, v: [1, 1] },
  { f: 'sin', a: 90, sq: false, v: [1, 1] },
  { f: 'cos', a: 0, sq: false, v: [1, 1] },
  { f: 'sin', a: 45, sq: true, v: [1, 2] },
  { f: 'cos', a: 45, sq: true, v: [1, 2] },
  { f: 'sin', a: 60, sq: true, v: [3, 4] },
  { f: 'cos', a: 30, sq: true, v: [3, 4] },
  { f: 'cos', a: 60, sq: true, v: [1, 4] },
  { f: 'sin', a: 30, sq: true, v: [1, 4] },
  { f: 'tg', a: 60, sq: true, v: [3, 1] },
  { f: 'ctg', a: 30, sq: true, v: [3, 1] },
  { f: 'tg', a: 30, sq: true, v: [1, 3] },
  { f: 'ctg', a: 60, sq: true, v: [1, 3] },
];
const WIDE: TV[] = [
  { f: 'sin', a: 150, sq: false, v: [1, 2] },
  { f: 'sin', a: 210, sq: false, v: [-1, 2] },
  { f: 'sin', a: 330, sq: false, v: [-1, 2] },
  { f: 'cos', a: 120, sq: false, v: [-1, 2] },
  { f: 'cos', a: 240, sq: false, v: [-1, 2] },
  { f: 'cos', a: 300, sq: false, v: [1, 2] },
  { f: 'tg', a: 135, sq: false, v: [-1, 1] },
  { f: 'tg', a: 225, sq: false, v: [1, 1] },
  { f: 'tg', a: 315, sq: false, v: [-1, 1] },
  { f: 'ctg', a: 135, sq: false, v: [-1, 1] },
  { f: 'cos', a: 180, sq: false, v: [-1, 1] },
  { f: 'sin', a: 270, sq: false, v: [-1, 1] },
  { f: 'cos', a: 360, sq: false, v: [1, 1] },
  { f: 'sin', a: 390, sq: false, v: [1, 2] },
  { f: 'cos', a: 420, sq: false, v: [1, 2] },
];

/** c1·T1 + c2·T2 with exact rational value. */
function combo(r: Rng, pool: TV[], wide: boolean): Draft {
  const [t1, t2] = r.shuffle(pool).slice(0, 2) as [TV, TV];
  const c1 = r.nz(-4, 6);
  const c2 = r.nz(-4, 6);
  const N = c1 * t1.v[0] * t2.v[1] + c2 * t2.v[0] * t1.v[1];
  const D = t1.v[1] * t2.v[1];
  const cf = (c: number, first: boolean) =>
    first
      ? c === 1
        ? ''
        : c === -1
          ? '-'
          : String(c)
      : c < 0
        ? c === -1
          ? '- '
          : `- ${-c}`
        : c === 1
          ? '+ '
          : `+ ${c}`;
  const ex = (l: Lang) => `${cf(c1, true)}${tvTex(t1, l)} ${cf(c2, false)}${tvTex(t2, l)}`;
  const absN = c1 * Math.abs(t1.v[0]) * t2.v[1] + c2 * Math.abs(t2.v[0]) * t1.v[1];
  const val = (t: TV, l: Lang) => `${tvTex(t, l)} = ${frac(t.v[0], t.v[1])}`;
  if (N === 0) return combo(r, pool, wide);
  return mcf(
    TL((l) => `${l === 'uz' ? 'Hisoblang' : l === 'ru' ? 'Вычислите' : 'Evaluate'}: $${ex(l)}$.`),
    [N, D],
    [
      wide ? [absN, D] : [c1 * t1.v[0] * t2.v[1] - c2 * t2.v[0] * t1.v[1], D],
      [-N, D],
      [c1 + c2, 1],
      [c1 * t1.v[0] * c2 * t2.v[0], D],
    ],
    [
      wide
        ? TL((l) =>
            l === 'uz'
              ? `Keltirish formulalari bilan: $${val(t1, l)}$, $${val(t2, l)}$ (ishorani chorak belgilaydi).`
              : l === 'ru'
                ? `По формулам приведения: $${val(t1, l)}$, $${val(t2, l)}$ (знак определяет четверть).`
                : `By the reduction formulas: $${val(t1, l)}$, $${val(t2, l)}$ (the quadrant gives the sign).`,
          )
        : TL((l) =>
            l === 'uz'
              ? `Jadval qiymatlari: $${val(t1, l)}$, $${val(t2, l)}$.`
              : l === 'ru'
                ? `Табличные значения: $${val(t1, l)}$, $${val(t2, l)}$.`
                : `Table values: $${val(t1, l)}$, $${val(t2, l)}$.`,
          ),
      S(
        `$${c1}\\cdot ${frac(t1.v[0], t1.v[1])} + ${par(c2)}\\cdot ${frac(t2.v[0], t2.v[1])} = ${frac(N, D)}$`,
      ),
    ],
    H(
      T(
        'Har bir qiymatni jadvaldan toping.',
        'Найдите каждое значение по таблице.',
        'Look up each value in the table.',
      ),
      wide
        ? T(
            'Burchak qaysi chorakda? Ishorani aniqlang.',
            'В какой четверти угол? Определите знак.',
            'Which quadrant is the angle in? Find the sign.',
          )
        : T(
            "Kvadrat bo'lsa, qiymatni kvadratga ko'taring.",
            'Если стоит квадрат — возведите значение в квадрат.',
            'If squared, square the value.',
          ),
      TL((l) => `$${val(t1, l)}$`),
    ),
    `${c1}*${tvPy(t1)} ${sN(c2)}*${tvPy(t2)}`,
  );
}

const RED: [Fn, number, '-' | '+', Fn, 1 | -1][] = [
  ['sin', 90, '-', 'cos', 1],
  ['sin', 90, '+', 'cos', 1],
  ['cos', 90, '-', 'sin', 1],
  ['cos', 90, '+', 'sin', -1],
  ['sin', 180, '-', 'sin', 1],
  ['sin', 180, '+', 'sin', -1],
  ['cos', 180, '-', 'cos', -1],
  ['cos', 180, '+', 'cos', -1],
  ['sin', 270, '-', 'cos', -1],
  ['sin', 270, '+', 'cos', -1],
  ['cos', 270, '-', 'sin', -1],
  ['cos', 270, '+', 'sin', 1],
  ['sin', 360, '-', 'sin', -1],
  ['cos', 360, '-', 'cos', 1],
  ['tg', 180, '+', 'tg', 1],
  ['tg', 180, '-', 'tg', -1],
  ['tg', 90, '+', 'ctg', -1],
  ['tg', 90, '-', 'ctg', 1],
  ['ctg', 270, '+', 'tg', -1],
  ['ctg', 180, '-', 'ctg', -1],
];
function reduction(r: Rng): Draft {
  const [f, A, sg, g, s] = r.pick(RED);
  const v = r.pick(['\\alpha', '\\beta', 'x']);
  const family: Fn[] = f === 'tg' || f === 'ctg' ? ['tg', 'ctg'] : ['sin', 'cos'];
  const show = (h: Fn, sign: number) => optL((l) => `$${sign < 0 ? '-' : ''}${fnTex(h, l)} ${v}$`);
  const other = family.find((h) => h !== g)!;
  const correct = show(g, s);
  const ds = [show(g, -s), show(other, s), show(other, -s)];
  const tgt = `${s < 0 ? '-' : ''}${g === 'ctg' ? 'tan(0.3)**(-1)' : fnPy(g, '0.3')}`;
  const quarter = A === 90 || A === 270;
  const quadName =
    A === 90
      ? sg === '-'
        ? 'I'
        : 'II'
      : A === 180
        ? sg === '-'
          ? 'II'
          : 'III'
        : A === 270
          ? sg === '-'
            ? 'III'
            : 'IV'
          : 'IV';
  return mc(
    TL(
      (l) =>
        `${l === 'uz' ? 'Soddalashtiring' : l === 'ru' ? 'Упростите' : 'Simplify'}: $${fnTex(f, l)}(${deg(A)} ${sg} ${v})$.`,
    ),
    correct,
    ds,
    [
      T(
        quarter
          ? `$${deg(A)}$ — vertikal o'q: funksiya nomi o'zgaradi (sin ↔ cos, tg ↔ ctg).`
          : `$${deg(A)}$ — gorizontal o'q: funksiya nomi saqlanadi.`,
        quarter
          ? `$${deg(A)}$ — вертикальная ось: название функции меняется (sin ↔ cos, tg ↔ ctg).`
          : `$${deg(A)}$ — горизонтальная ось: название функции сохраняется.`,
        quarter
          ? `$${deg(A)}$ is on the vertical axis: the function name changes (sin ↔ cos, tan ↔ cot).`
          : `$${deg(A)}$ is on the horizontal axis: the function name stays.`,
      ),
      TL((l) => {
        const q =
          A === 90
            ? sg === '-'
              ? 'I'
              : 'II'
            : A === 180
              ? sg === '-'
                ? 'II'
                : 'III'
              : A === 270
                ? sg === '-'
                  ? 'III'
                  : 'IV'
                : 'IV';
        const orig = `${fnTex(f, l)}(${deg(A)} ${sg} ${v})`;
        const res = `${s < 0 ? '-' : ''}${fnTex(g, l)} ${v}`;
        return l === 'uz'
          ? `$${v}$ o'tkir deb olsak, burchak ${q} chorakda; u yerda $${fnTex(f, l)}$ ${s > 0 ? 'musbat' : 'manfiy'} ishorali. Demak, $${orig} = ${res}$.`
          : l === 'ru'
            ? `Считая $${v}$ острым, угол лежит в ${q} четверти; там $${fnTex(f, l)}$ ${s > 0 ? 'положителен' : 'отрицателен'}. Значит, $${orig} = ${res}$.`
            : `Treating $${v}$ as acute, the angle is in quadrant ${q}, where $${fnTex(f, l)}$ is ${s > 0 ? 'positive' : 'negative'}. So $${orig} = ${res}$.`;
      }),
    ],
    H(
      TL((l) =>
        l === 'uz'
          ? `$${fnTex(f, l)}(${deg(A)} ${sg} ${v})$: avval nomni ($${deg(A)}$ qaysi o'qda?), keyin ishorani aniqlang.`
          : l === 'ru'
            ? `$${fnTex(f, l)}(${deg(A)} ${sg} ${v})$: сначала название (на какой оси $${deg(A)}$?), затем знак.`
            : `$${fnTex(f, l)}(${deg(A)} ${sg} ${v})$: first the name (which axis is $${deg(A)}$ on?), then the sign.`,
      ),
      TL((l) =>
        quarter
          ? l === 'uz'
            ? `$${deg(A)}$ — vertikal o'qda, shuning uchun $${fnTex(f, l)}$ $${fnTex(g, l)}$ ga almashadi.`
            : l === 'ru'
              ? `$${deg(A)}$ — на вертикальной оси, поэтому $${fnTex(f, l)}$ меняется на $${fnTex(g, l)}$.`
              : `$${deg(A)}$ is on the vertical axis, so $${fnTex(f, l)}$ turns into $${fnTex(g, l)}$.`
          : l === 'uz'
            ? `$${deg(A)}$ — gorizontal o'qda, shuning uchun nom ($${fnTex(f, l)}$) saqlanadi.`
            : l === 'ru'
              ? `$${deg(A)}$ — на горизонтальной оси, поэтому название ($${fnTex(f, l)}$) сохраняется.`
              : `$${deg(A)}$ is on the horizontal axis, so the name ($${fnTex(f, l)}$) stays.`,
      ),
      TL((l) =>
        l === 'uz'
          ? `$${v}$ o'tkir bo'lsa, $${deg(A)} ${sg} ${v}$ — ${quadName} chorakda; u yerda $${fnTex(f, l)}$ ${s > 0 ? 'musbat' : 'manfiy'}.`
          : l === 'ru'
            ? `При остром $${v}$ угол $${deg(A)} ${sg} ${v}$ лежит в ${quadName} четверти; там $${fnTex(f, l)}$ ${s > 0 ? 'положителен' : 'отрицателен'}.`
            : `For acute $${v}$, the angle $${deg(A)} ${sg} ${v}$ is in quadrant ${quadName}, where $${fnTex(f, l)}$ is ${s > 0 ? 'positive' : 'negative'}.`,
      ),
    ),
    fnPy(f, `pi*${A}/180 ${sg} 0.3`),
    tgt,
  );
}

interface BasicEq {
  tex: (l: Lang) => string;
  /** The equation with the function isolated ("\\sin x = \\frac12"). */
  iso: (l: Lang) => string;
  py: string;
  ans: number;
  ds: number[];
}
const BASIC: BasicEq[] = [
  {
    tex: () => '2\\sin x = 1',
    iso: () => '\\sin x = \\frac12',
    py: '2*sin(X) - 1',
    ans: 30,
    ds: [60, 150, 45],
  },
  {
    tex: () => '2\\sin x = \\sqrt{3}',
    iso: () => '\\sin x = \\frac{\\sqrt{3}}{2}',
    py: '2*sin(X) - sqrt(3)',
    ans: 60,
    ds: [30, 120, 45],
  },
  {
    tex: () => '\\sqrt{2}\\sin x = 1',
    iso: () => '\\sin x = \\frac{\\sqrt{2}}{2}',
    py: 'sqrt(2)*sin(X) - 1',
    ans: 45,
    ds: [30, 135, 60],
  },
  {
    tex: () => '2\\cos x = 1',
    iso: () => '\\cos x = \\frac12',
    py: '2*cos(X) - 1',
    ans: 60,
    ds: [30, 120, 300],
  },
  {
    tex: () => '2\\cos x = \\sqrt{3}',
    iso: () => '\\cos x = \\frac{\\sqrt{3}}{2}',
    py: '2*cos(X) - sqrt(3)',
    ans: 30,
    ds: [60, 150, 330],
  },
  {
    tex: () => '2\\cos x = -1',
    iso: () => '\\cos x = -\\frac12',
    py: '2*cos(X) + 1',
    ans: 120,
    ds: [60, 240, 150],
  },
  {
    tex: () => '\\sqrt{2}\\cos x = -1',
    iso: () => '\\cos x = -\\frac{\\sqrt{2}}{2}',
    py: 'sqrt(2)*cos(X) + 1',
    ans: 135,
    ds: [45, 225, 120],
  },
  {
    tex: () => '2\\cos x = -\\sqrt{3}',
    iso: () => '\\cos x = -\\frac{\\sqrt{3}}{2}',
    py: '2*cos(X) + sqrt(3)',
    ans: 150,
    ds: [30, 210, 120],
  },
  {
    tex: (l) => `${TG[l]}\\, x = \\sqrt{3}`,
    iso: (l) => `${TG[l]}\\, x = \\sqrt{3}`,
    py: 'tan(X) - sqrt(3)',
    ans: 60,
    ds: [30, 240, 120],
  },
  {
    tex: (l) => `\\sqrt{3}\\,${TG[l]}\\, x = 1`,
    iso: (l) => `${TG[l]}\\, x = \\frac{\\sqrt{3}}{3}`,
    py: 'sqrt(3)*tan(X) - 1',
    ans: 30,
    ds: [60, 210, 150],
  },
  {
    tex: (l) => `${TG[l]}\\, x = -1`,
    iso: (l) => `${TG[l]}\\, x = -1`,
    py: 'tan(X) + 1',
    ans: 135,
    ds: [45, 315, 225],
  },
  {
    tex: (l) => `${CTG[l]}\\, x = 1`,
    iso: (l) => `${CTG[l]}\\, x = 1`,
    py: '1/tan(X) - 1',
    ans: 45,
    ds: [135, 225, 30],
  },
  {
    tex: () => '2\\sin x = -1',
    iso: () => '\\sin x = -\\frac12',
    py: '2*sin(X) + 1',
    ans: 210,
    ds: [30, 330, 150],
  },
  {
    tex: () => '\\cos x = -1',
    iso: () => '\\cos x = -1',
    py: 'cos(X) + 1',
    ans: 180,
    ds: [90, 360, 270],
  },
];
function smallestRoot(r: Rng): Draft {
  const e = r.pick(BASIC);
  const list = `[15*w for w in ${pyRange(1, 24)}]`;
  const neg = e.ans > 90;
  const quad = e.ans < 90 ? 1 : e.ans < 180 ? 2 : 3;
  const ref = quad === 1 ? e.ans : quad === 2 ? 180 - e.ans : e.ans - 180;
  const iso0 = e.iso('en');
  const fn = /\\sin/.test(iso0)
    ? 'sin'
    : /\\cos/.test(iso0)
      ? 'cos'
      : /\\tan/.test(iso0)
        ? 'tg'
        : 'ctg';
  const ROW: Record<string, [string, string, string]> = {
    sin: ['\\frac12', '\\frac{\\sqrt{2}}{2}', '\\frac{\\sqrt{3}}{2}'],
    cos: ['\\frac{\\sqrt{3}}{2}', '\\frac{\\sqrt{2}}{2}', '\\frac12'],
    tg: ['\\frac{\\sqrt{3}}{3}', '1', '\\sqrt{3}'],
    ctg: ['\\sqrt{3}', '1', '\\frac{\\sqrt{3}}{3}'],
  };
  const tableRow = (l: Lang) => {
    const t = fn === 'tg' ? TG[l] : fn === 'ctg' ? CTG[l] : `\\${fn}`;
    const row = [30, 45, 60].map((a, i) => `${t} ${deg(a)} = ${ROW[fn]![i]}`).join(',\\ ');
    return `${l === 'uz' ? 'Jadval' : l === 'ru' ? 'Таблица' : 'Table'}: $${row}$.`;
  };
  return mcn(
    TL((l) =>
      l === 'uz'
        ? `$${e.tex(l)}$ tenglamaning eng kichik musbat ildizini toping (gradusda).`
        : l === 'ru'
          ? `Найдите наименьший положительный корень уравнения $${e.tex(l)}$ (в градусах).`
          : `Find the smallest positive root of $${e.tex(l)}$ (in degrees).`,
    ),
    e.ans,
    e.ds,
    [
      T(
        "Tenglamani eng sodda ko'rinishga keltiramiz va birlik aylanadan foydalanamiz.",
        'Приводим уравнение к простейшему виду и пользуемся единичной окружностью.',
        'Reduce the equation to its simplest form and use the unit circle.',
      ),
      T(
        `$[0^\\circ; 360^\\circ)$ dagi yechimlar ichida eng kichik musbati $${deg(e.ans)}$. Tekshiruv: qiymatni qo'yib ko'ring.`,
        `Среди решений на $[0^\\circ; 360^\\circ)$ наименьшее положительное — $${deg(e.ans)}$. Проверка подстановкой.`,
        `Among the solutions in $[0^\\circ, 360^\\circ)$ the smallest positive one is $${deg(e.ans)}$. Check by substitution.`,
      ),
    ],
    H(
      TL((l) =>
        l === 'uz'
          ? `$${e.tex(l)}$ da funksiyani yolg'iz qoldiring: $${e.iso(l)}$.`
          : l === 'ru'
            ? `Выразите функцию из $${e.tex(l)}$: $${e.iso(l)}$.`
            : `Isolate the function in $${e.tex(l)}$: $${e.iso(l)}$.`,
      ),
      TL((l) =>
        neg
          ? l === 'uz'
            ? `Qiymat manfiy — eng kichik musbat ildiz I chorakda emas; avval shu qiymatning modulini beradigan o'tkir burchakni toping.`
            : l === 'ru'
              ? `Значение отрицательно — наименьший положительный корень не в I четверти; сначала найдите острый угол для модуля значения.`
              : `The value is negative, so the smallest positive root is not in quadrant I; first find the acute angle for its absolute value.`
          : l === 'uz'
            ? `Qiymat musbat — eng kichik musbat ildiz I chorakda: jadvaldan shu qiymatli o'tkir burchakni toping.`
            : l === 'ru'
              ? `Значение положительно — наименьший положительный корень в I четверти: найдите по таблице острый угол с этим значением.`
              : `The value is positive, so the smallest positive root is in quadrant I: find the acute angle with this value in the table.`,
      ),
      TL((l) =>
        e.ans === 180
          ? l === 'uz'
            ? `Kosinus $-1$ ga birlik aylananing eng chap nuqtasida teng.`
            : l === 'ru'
              ? `Косинус равен $-1$ в самой левой точке единичной окружности.`
              : `The cosine equals $-1$ at the leftmost point of the unit circle.`
          : quad === 1
            ? tableRow(l)
            : l === 'uz'
              ? `Asosiy o'tkir burchak $${deg(ref)}$; ildiz ${['I', 'II', 'III'][quad - 1]} chorakda${quad === 2 ? ` ($180^\\circ - ${deg(ref)}$)` : quad === 3 ? ` ($180^\\circ + ${deg(ref)}$)` : ''}.`
              : l === 'ru'
                ? `Опорный острый угол $${deg(ref)}$; корень в ${['I', 'II', 'III'][quad - 1]} четверти${quad === 2 ? ` ($180^\\circ - ${deg(ref)}$)` : quad === 3 ? ` ($180^\\circ + ${deg(ref)}$)` : ''}.`
                : `The reference angle is $${deg(ref)}$; the root is in quadrant ${['I', 'II', 'III'][quad - 1]}${quad === 2 ? ` ($180^\\circ - ${deg(ref)}$)` : quad === 3 ? ` ($180^\\circ + ${deg(ref)}$)` : ''}.`,
      ),
    ),
    `Min(*[v for v in ${list} if Abs(${pN(e.py.replace(/X/g, 'pi*v/180'))}.n()) < 1e-9])`,
    { show: (v) => `$${deg(v)}$`, step: 30, pos: true },
  );
}

const TRIPLES: [number, number, number][] = [
  [3, 4, 5],
  [4, 3, 5],
  [5, 12, 13],
  [12, 5, 13],
  [8, 15, 17],
  [15, 8, 17],
  [7, 24, 25],
  [24, 7, 25],
];
const QNAME: Record<1 | 2 | 3 | 4, Localized> = {
  1: T('I chorakda', 'I четверти', 'quadrant I'),
  2: T('II chorakda', 'II четверти', 'quadrant II'),
  3: T('III chorakda', 'III четверти', 'quadrant III'),
  4: T('IV chorakda', 'IV четверти', 'quadrant IV'),
};
const QRANGE: Record<number, string> = {
  1: '0^\\circ < \\alpha < 90^\\circ',
  2: '90^\\circ < \\alpha < 180^\\circ',
  3: '180^\\circ < \\alpha < 270^\\circ',
  4: '270^\\circ < \\alpha < 360^\\circ',
};
const SIN_SIGN = { 1: 1, 2: 1, 3: -1, 4: -1 } as const;
const COS_SIGN = { 1: 1, 2: -1, 3: -1, 4: 1 } as const;

function otherFunction(r: Rng): Draft {
  const [a, b, c] = r.pick(TRIPLES);
  const q = r.int(1, 4) as 1 | 2 | 3 | 4;
  const givenSin = r.int(0, 1) === 0;
  const ss = SIN_SIGN[q];
  const cs = COS_SIGN[q];
  const sinV = ss * a;
  const cosV = cs * b;
  const askTg = r.int(0, 2) === 0;
  const gName = givenSin ? '\\sin\\alpha' : '\\cos\\alpha';
  const gVal = givenSin ? sinV : cosV;
  const ans: [number, number] = askTg ? [sinV, cosV] : givenSin ? [cosV, c] : [sinV, c];
  const target = (l: Lang) =>
    askTg ? `${TG[l]}\\,\\alpha` : givenSin ? '\\cos\\alpha' : '\\sin\\alpha';
  const other = givenSin ? b : a;
  return mcf(
    TL((l) =>
      l === 'uz'
        ? `$${gName} = ${frac(gVal, c)}$ va $${QRANGE[q]}$. $${target(l)}$ ni toping.`
        : l === 'ru'
          ? `$${gName} = ${frac(gVal, c)}$ и $${QRANGE[q]}$. Найдите $${target(l)}$.`
          : `$${gName} = ${frac(gVal, c)}$ and $${QRANGE[q]}$. Find $${target(l)}$.`,
    ),
    ans,
    askTg
      ? [
          [-ans[0], ans[1]],
          [ans[1], ans[0]],
          [-ans[1], ans[0]],
        ]
      : [
          [-ans[0], ans[1]],
          [gVal, other],
          [-gVal, other],
        ],
    [
      S(
        `$${givenSin ? '\\cos^2\\alpha = 1 - \\sin^2\\alpha' : '\\sin^2\\alpha = 1 - \\cos^2\\alpha'} = 1 - \\frac{${(givenSin ? a : b) ** 2}}{${c * c}} = \\frac{${other * other}}{${c * c}}$`,
      ),
      TL((l) => {
        const fn = givenSin ? '\\cos\\alpha' : '\\sin\\alpha';
        const sg = givenSin ? cs : ss;
        const res = `${fn} = ${frac(sg * other, c)}`;
        return l === 'uz'
          ? `$\\alpha$ ${QNAME[q].uz}, u yerda $${fn}$ ${sg > 0 ? 'musbat' : 'manfiy'}: $${res}$.`
          : l === 'ru'
            ? `$\\alpha$ в ${QNAME[q].ru}, там $${fn}$ ${sg > 0 ? 'положителен' : 'отрицателен'}: $${res}$.`
            : `$\\alpha$ is in ${QNAME[q].en}, where $${fn}$ is ${sg > 0 ? 'positive' : 'negative'}: $${res}$.`;
      }),
      ...(askTg
        ? [
            TL(
              (l) =>
                `$${TG[l]}\\,\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = ${frac(sinV, cosV)}$`,
            ),
          ]
        : []),
    ],
    H(
      S('$\\sin^2\\alpha + \\cos^2\\alpha = 1$'),
      T(
        "Ishorani chorak bo'yicha aniqlang.",
        'Знак определите по четверти.',
        'Determine the sign from the quadrant.',
      ),
      askTg
        ? TL((l) => `$${TG[l]}\\,\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$`)
        : S(`$\\sqrt{\\frac{${other * other}}{${c * c}}} = \\frac{${other}}{${c}}$`),
    ),
    askTg
      ? `(${ss}*sqrt(1 - (S(${b})/${c})**2))/(${cs}*sqrt(1 - (S(${a})/${c})**2))`
      : givenSin
        ? `${cs}*sqrt(1 - (S(${a})/${c})**2)`
        : `${ss}*sqrt(1 - (S(${b})/${c})**2)`,
  );
}

interface Ident {
  e: (v: string, l: Lang) => string;
  py: string;
  ok: (v: string, l: Lang) => string;
  tgt: string;
  /** Distractors: the result of a named mistake (wrong sign, a half-applied formula, …). */
  ds: ((v: string, l: Lang) => string)[];
  /** The idea to try (hint 1), in uz / ru / en. */
  idea: [string, string, string];
  /** The formula that does the work (hint 2 and the first step). */
  key: (v: string, l: Lang) => string;
  /** The expression after applying it, before the last simplification (hint 3, step 2). */
  mid: (v: string, l: Lang) => string;
}
const sinV = (v: string) => `\\sin ${v}`;
const cosV = (v: string) => `\\cos ${v}`;
const IDS: Ident[] = [
  {
    e: (v) => `\\frac{1 - \\cos^2 ${v}}{\\sin ${v}}`,
    py: '(1 - cos(A)**2)/sin(A)',
    ok: sinV,
    tgt: 'sin(0.3)',
    ds: [cosV, () => '1', (v) => `\\sin^2 ${v}`],
    idea: [
      'Suratni asosiy trigonometrik ayniyat bilan almashtiring.',
      'Замените числитель с помощью основного тригонометрического тождества.',
      'Rewrite the numerator with the Pythagorean identity.',
    ],
    key: (v) => `1 - \\cos^2 ${v} = \\sin^2 ${v}`,
    mid: (v) => `\\frac{\\sin^2 ${v}}{\\sin ${v}}`,
  },
  {
    e: (v) => `(\\sin ${v} + \\cos ${v})^2 - 2\\sin ${v}\\cos ${v}`,
    py: '(sin(A) + cos(A))**2 - 2*sin(A)*cos(A)',
    ok: () => '1',
    tgt: '1',
    ds: [(v) => `\\sin 2${v}`, () => '0', () => '2'],
    idea: [
      "Qavsni yig'indi kvadrati formulasi bilan oching.",
      'Раскройте скобку по формуле квадрата суммы.',
      'Expand the bracket with the square-of-a-sum formula.',
    ],
    key: () => `(a + b)^2 = a^2 + 2ab + b^2`,
    mid: (v) => `\\sin^2 ${v} + 2\\sin ${v}\\cos ${v} + \\cos^2 ${v} - 2\\sin ${v}\\cos ${v}`,
  },
  {
    e: (v) => `\\frac{\\sin 2${v}}{2\\cos ${v}}`,
    py: 'sin(2*A)/(2*cos(A))',
    ok: sinV,
    tgt: 'sin(0.3)',
    ds: [cosV, (v, l) => `${TG[l]}\\, ${v}`, (v) => `2\\sin ${v}`],
    idea: [
      'Suratdagi ikkilangan burchak sinusini yoying.',
      'Распишите синус двойного угла в числителе.',
      'Expand the double-angle sine in the numerator.',
    ],
    key: (v) => `\\sin 2${v} = 2\\sin ${v}\\cos ${v}`,
    mid: (v) => `\\frac{2\\sin ${v}\\cos ${v}}{2\\cos ${v}}`,
  },
  {
    e: (v) => `\\cos^4 ${v} - \\sin^4 ${v}`,
    py: 'cos(A)**4 - sin(A)**4',
    ok: (v) => `\\cos 2${v}`,
    tgt: 'cos(0.6)',
    ds: [() => '1', (v) => `-\\cos 2${v}`, (v) => `\\sin 2${v}`],
    idea: [
      'Ifoda — kvadratlar ayirmasi: $\\cos^4 = (\\cos^2)^2$.',
      'Выражение — разность квадратов: $\\cos^4 = (\\cos^2)^2$.',
      'This is a difference of squares: $\\cos^4 = (\\cos^2)^2$.',
    ],
    key: () => `a^2 - b^2 = (a - b)(a + b)`,
    mid: (v) => `(\\cos^2 ${v} - \\sin^2 ${v})(\\cos^2 ${v} + \\sin^2 ${v})`,
  },
  {
    e: (v, l) => `\\frac{1}{1 + ${TG[l]}^2 ${v}}`,
    py: '1/(1 + tan(A)**2)',
    ok: (v) => `\\cos^2 ${v}`,
    tgt: 'cos(0.3)**2',
    ds: [(v) => `\\sin^2 ${v}`, () => '1', (v, l) => `${CTG[l]}^2 ${v}`],
    idea: [
      'Maxrajdagi $1 + \\operatorname{tg}^2$ ni kosinus orqali ifodalang.',
      'Выразите $1 + \\operatorname{tg}^2$ в знаменателе через косинус.',
      'Express $1 + \\tan^2$ in the denominator through the cosine.',
    ],
    key: (v, l) => `1 + ${TG[l]}^2 ${v} = \\frac{1}{\\cos^2 ${v}}`,
    mid: (v) => `\\frac{1}{\\frac{1}{\\cos^2 ${v}}}`,
  },
  {
    e: (v, l) => `${TG[l]}\\, ${v}\\cdot\\cos ${v}`,
    py: 'tan(A)*cos(A)',
    ok: sinV,
    tgt: 'sin(0.3)',
    ds: [cosV, () => '1', (v) => `\\cos^2 ${v}`],
    idea: [
      'Tangensni sinus va kosinus orqali yozing.',
      'Запишите тангенс через синус и косинус.',
      'Write the tangent through sine and cosine.',
    ],
    key: (v, l) => `${TG[l]}\\, ${v} = \\frac{\\sin ${v}}{\\cos ${v}}`,
    mid: (v) => `\\frac{\\sin ${v}}{\\cos ${v}}\\cdot\\cos ${v}`,
  },
  {
    e: (v) => `\\frac{\\cos 2${v}}{\\cos ${v} - \\sin ${v}}`,
    py: 'cos(2*A)/(cos(A) - sin(A))',
    ok: (v) => `\\cos ${v} + \\sin ${v}`,
    tgt: 'cos(0.3) + sin(0.3)',
    ds: [(v) => `\\cos ${v} - \\sin ${v}`, () => '1', (v) => `\\cos 2${v}`],
    idea: [
      "Suratni ko'paytuvchilarga ajrating: $\\cos 2@V$ — kvadratlar ayirmasi.",
      'Разложите числитель: $\\cos 2@V$ — разность квадратов.',
      'Factor the numerator: $\\cos 2@V$ is a difference of squares.',
    ],
    key: (v) => `\\cos 2${v} = \\cos^2 ${v} - \\sin^2 ${v}`,
    mid: (v) =>
      `\\frac{(\\cos ${v} - \\sin ${v})(\\cos ${v} + \\sin ${v})}{\\cos ${v} - \\sin ${v}}`,
  },
  {
    e: (v) => `2\\sin^2 ${v} + \\cos 2${v}`,
    py: '2*sin(A)**2 + cos(2*A)',
    ok: () => '1',
    tgt: '1',
    ds: [(v) => `\\cos^2 ${v}`, () => '2', (v) => `4\\sin^2 ${v}`],
    idea: [
      '$\\cos 2@V$ ni sinus orqali yozing.',
      'Запишите $\\cos 2@V$ через синус.',
      'Write $\\cos 2@V$ through the sine.',
    ],
    key: (v) => `\\cos 2${v} = 1 - 2\\sin^2 ${v}`,
    mid: (v) => `2\\sin^2 ${v} + 1 - 2\\sin^2 ${v}`,
  },
  {
    e: (v) => `1 - 2\\sin^2 ${v}`,
    py: '1 - 2*sin(A)**2',
    ok: (v) => `\\cos 2${v}`,
    tgt: 'cos(0.6)',
    ds: [(v) => `\\sin 2${v}`, (v) => `\\cos^2 ${v}`, (v) => `-\\cos 2${v}`],
    idea: [
      "$1$ ni $\\sin^2 + \\cos^2$ ko'rinishida yozing.",
      'Запишите $1$ как $\\sin^2 + \\cos^2$.',
      'Write $1$ as $\\sin^2 + \\cos^2$.',
    ],
    key: (v) => `1 = \\sin^2 ${v} + \\cos^2 ${v}`,
    mid: (v) => `\\sin^2 ${v} + \\cos^2 ${v} - 2\\sin^2 ${v} = \\cos^2 ${v} - \\sin^2 ${v}`,
  },
  {
    e: (v, l) => `\\sin^2 ${v}\\,(1 + ${CTG[l]}^2 ${v})`,
    py: 'sin(A)**2*(1 + 1/tan(A)**2)',
    ok: () => '1',
    tgt: '1',
    ds: [(v) => `\\sin^2 ${v}`, (v) => `\\cos^2 ${v}`, () => '2'],
    idea: [
      'Qavsdagi $1 + \\operatorname{ctg}^2$ ni sinus orqali ifodalang.',
      'Выразите $1 + \\operatorname{ctg}^2$ в скобке через синус.',
      'Express $1 + \\cot^2$ in the bracket through the sine.',
    ],
    key: (v, l) => `1 + ${CTG[l]}^2 ${v} = \\frac{1}{\\sin^2 ${v}}`,
    mid: (v) => `\\sin^2 ${v}\\cdot\\frac{1}{\\sin^2 ${v}}`,
  },
  {
    e: (v) => `\\frac{\\sin ${v}}{1 + \\cos ${v}} + \\frac{1 + \\cos ${v}}{\\sin ${v}}`,
    py: 'sin(A)/(1 + cos(A)) + (1 + cos(A))/sin(A)',
    ok: (v) => `\\frac{2}{\\sin ${v}}`,
    tgt: '2*sin(0.3)**(-1)',
    ds: [() => '2', (v) => `2\\sin ${v}`, (v) => `\\frac{1}{\\sin ${v}}`],
    idea: [
      'Kasrlarni umumiy maxrajga keltiring: $\\sin @V(1 + \\cos @V)$.',
      'Приведите дроби к общему знаменателю $\\sin @V(1 + \\cos @V)$.',
      'Bring the fractions to the common denominator $\\sin @V(1 + \\cos @V)$.',
    ],
    key: (v) =>
      `\\sin^2 ${v} + (1 + \\cos ${v})^2 = \\sin^2 ${v} + \\cos^2 ${v} + 2\\cos ${v} + 1 = 2(1 + \\cos ${v})`,
    mid: (v) => `\\frac{2(1 + \\cos ${v})}{\\sin ${v}(1 + \\cos ${v})}`,
  },
  {
    e: (v) => `\\sin(60^\\circ + ${v}) + \\sin(60^\\circ - ${v})`,
    py: 'sin(pi/3 + A) + sin(pi/3 - A)',
    ok: (v) => `\\sqrt{3}\\cos ${v}`,
    tgt: 'sqrt(3)*cos(0.3)',
    ds: [(v) => `\\sqrt{3}\\sin ${v}`, (v) => `\\cos ${v}`, () => '\\sqrt{3}'],
    idea: [
      "Ikkala sinusni qo'shish formulasi bilan yoying.",
      'Распишите оба синуса по формулам сложения.',
      'Expand both sines with the addition formulas.',
    ],
    key: () => `\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b`,
    mid: (v) => `2\\sin 60^\\circ\\cos ${v}`,
  },
  {
    e: (v) => `\\cos(${v} + 30^\\circ) + \\cos(${v} - 30^\\circ)`,
    py: 'cos(A + pi/6) + cos(A - pi/6)',
    ok: (v) => `\\sqrt{3}\\cos ${v}`,
    tgt: 'sqrt(3)*cos(0.3)',
    ds: [(v) => `\\cos ${v}`, (v) => `2\\cos ${v}`, (v) => `\\sqrt{3}\\sin ${v}`],
    idea: [
      "Ikkala kosinusni qo'shish formulasi bilan yoying.",
      'Распишите оба косинуса по формулам сложения.',
      'Expand both cosines with the addition formulas.',
    ],
    key: () => `\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b`,
    mid: (v) => `2\\cos ${v}\\cos 30^\\circ`,
  },
];
function identity(r: Rng): Draft {
  const id = r.pick(IDS);
  const v = r.pick(['\\alpha', '\\beta', 'x', '\\varphi']);
  const o = (f: (v: string, l: Lang) => string) => optL((l) => `$${f(v, l)}$`);
  const idea = (l: Lang) => id.idea[l === 'uz' ? 0 : l === 'ru' ? 1 : 2]!.replace(/@V/g, v);
  return mc(
    TL(
      (l) =>
        `${l === 'uz' ? 'Ifodani soddalashtiring' : l === 'ru' ? 'Упростите выражение' : 'Simplify the expression'}: $${id.e(v, l)}$.`,
    ),
    o(id.ok),
    id.ds.map(o),
    [
      TL((l) => `$${id.key(v, l)}$`),
      TL((l) => `$${id.e(v, l)} = ${id.mid(v, l)}$`),
      TL((l) => `$${id.mid(v, l)} = ${id.ok(v, l)}$`),
      T(
        "Tezkor tekshiruv: biror qulay burchakni (masalan, $30^\\circ$) qo'yib, variantlarni solishtiring.",
        'Быстрая проверка: подставьте удобный угол (например, $30^\\circ$) и сравните с вариантами.',
        'Quick check: plug in a convenient angle (e.g. $30^\\circ$) and compare with the options.',
      ),
    ],
    H(
      TL((l) => idea(l)),
      TL((l) => `$${id.key(v, l)}$`),
      TL(
        (l) =>
          `${l === 'uz' ? 'Ifoda quyidagiga keladi' : l === 'ru' ? 'Выражение сводится к' : 'The expression becomes'} $${id.mid(v, l)}$ — ${l === 'uz' ? 'endi qisqartiring' : l === 'ru' ? 'осталось упростить' : 'now simplify'}.`,
      ),
    ),
    id.py.replace(/A/g, '0.3'),
    id.tgt,
  );
}

const PFRAC: [number, number][] = [
  [1, 2],
  [1, 3],
  [2, 3],
  [3, 4],
  [4, 3],
  [5, 4],
  [6, 5],
  [7, 5],
  [1, 4],
  [2, 5],
  [3, 5],
  [4, 5],
];
function sinPlusCos(r: Rng): Draft {
  const [m, n] = r.pick(PFRAC);
  const minus = r.int(0, 1) === 0;
  const half = r.int(0, 2) === 0;
  const p2: [number, number] = [m * m, n * n];
  const base: [number, number] = minus ? [n * n - m * m, n * n] : [m * m - n * n, n * n];
  const ans: [number, number] = half ? [base[0], 2 * base[1]] : base;
  const lhs = minus ? '\\sin\\alpha - \\cos\\alpha' : '\\sin\\alpha + \\cos\\alpha';
  const want = half ? '\\sin\\alpha\\cos\\alpha' : '\\sin 2\\alpha';
  return mcf(
    T(
      `$${lhs} = ${frac(m, n)}$ bo'lsa, $${want}$ ni toping.`,
      `Известно, что $${lhs} = ${frac(m, n)}$. Найдите $${want}$.`,
      `Given $${lhs} = ${frac(m, n)}$, find $${want}$.`,
    ),
    ans,
    [[-ans[0], ans[1]], [p2[0] + p2[1], p2[1]], half ? base : [base[0], 2 * base[1]], [m, n]],
    [
      S(`$(${lhs})^2 = 1 ${minus ? '-' : '+'} 2\\sin\\alpha\\cos\\alpha = ${frac(m * m, n * n)}$`),
      S(
        `$2\\sin\\alpha\\cos\\alpha = ${minus ? `1 - ${frac(m * m, n * n)}` : `${frac(m * m, n * n)} - 1`} = ${frac(base[0], base[1])}$`,
      ),
      ...(half ? [S(`$\\sin\\alpha\\cos\\alpha = ${frac(ans[0], ans[1])}$`)] : []),
    ],
    H(
      T(
        `$${lhs} = ${frac(m, n)}$ tengligini kvadratga ko'taring: $\\sin^2\\alpha + \\cos^2\\alpha = 1$ bo'ladi.`,
        `Возведите $${lhs} = ${frac(m, n)}$ в квадрат: появится $\\sin^2\\alpha + \\cos^2\\alpha = 1$.`,
        `Square $${lhs} = ${frac(m, n)}$: the term $\\sin^2\\alpha + \\cos^2\\alpha = 1$ appears.`,
      ),
      S(`$1 ${minus ? '-' : '+'} 2\\sin\\alpha\\cos\\alpha = ${frac(m * m, n * n)}$`),
      T(
        `$2\\sin\\alpha\\cos\\alpha = ${minus ? `1 - ${frac(m * m, n * n)}` : `${frac(m * m, n * n)} - 1`}$${half ? " — so'ng $2$ ga bo'ling" : ''}.`,
        `$2\\sin\\alpha\\cos\\alpha = ${minus ? `1 - ${frac(m * m, n * n)}` : `${frac(m * m, n * n)} - 1`}$${half ? ' — затем разделите на $2$' : ''}.`,
        `$2\\sin\\alpha\\cos\\alpha = ${minus ? `1 - ${frac(m * m, n * n)}` : `${frac(m * m, n * n)} - 1`}$${half ? ' — then divide by $2$' : ''}.`,
      ),
    ),
    `(${minus ? `1 - (S(${m})/${n})**2` : `(S(${m})/${n})**2 - 1`})${half ? '/2' : ''}`,
  );
}

function doubleAngle(r: Rng): Draft {
  const [a, b, c] = r.pick(TRIPLES);
  const q = r.int(1, 4) as 1 | 2 | 3 | 4;
  const sv = SIN_SIGN[q] * a;
  const cosV = COS_SIGN[q] * b;
  const askSin = r.int(0, 1) === 0;
  if (askSin) {
    const ans: [number, number] = [2 * sv * cosV, c * c];
    return mcf(
      T(
        `$\\sin\\alpha = ${frac(sv, c)}$ va $${QRANGE[q]}$. $\\sin 2\\alpha$ ni toping.`,
        `$\\sin\\alpha = ${frac(sv, c)}$ и $${QRANGE[q]}$. Найдите $\\sin 2\\alpha$.`,
        `$\\sin\\alpha = ${frac(sv, c)}$ and $${QRANGE[q]}$. Find $\\sin 2\\alpha$.`,
      ),
      ans,
      [
        [-ans[0], ans[1]],
        [2 * sv, c],
        [sv * cosV, c * c],
      ],
      [
        TL((l) =>
          l === 'uz'
            ? `$\\cos\\alpha = ${(COS_SIGN[q] > 0 ? '' : '-') + '\\sqrt'}{1 - \\frac{${a * a}}{${c * c}}} = ${frac(cosV, c)}$ (${QNAME[q].uz} kosinus ${COS_SIGN[q] > 0 ? 'musbat' : 'manfiy'}).`
            : l === 'ru'
              ? `$\\cos\\alpha = ${(COS_SIGN[q] > 0 ? '' : '-') + '\\sqrt'}{1 - \\frac{${a * a}}{${c * c}}} = ${frac(cosV, c)}$ (в ${QNAME[q].ru} косинус ${COS_SIGN[q] > 0 ? 'положителен' : 'отрицателен'}).`
              : `$\\cos\\alpha = ${(COS_SIGN[q] > 0 ? '' : '-') + '\\sqrt'}{1 - \\frac{${a * a}}{${c * c}}} = ${frac(cosV, c)}$ (cosine is ${COS_SIGN[q] > 0 ? 'positive' : 'negative'} in ${QNAME[q].en}).`,
        ),
        S(
          `$\\sin 2\\alpha = 2\\cdot ${frac(sv, c)}\\cdot ${frac(cosV, c)} = ${frac(ans[0], ans[1])}$`,
        ),
      ],
      H(
        S('$\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$'),
        T(
          'Avval $\\cos\\alpha$ ni ishorasi bilan toping.',
          'Сначала найдите $\\cos\\alpha$ с учётом знака.',
          'First find $\\cos\\alpha$ with its sign.',
        ),
        S(`$\\cos\\alpha = ${frac(cosV, c)}$`),
      ),
      `2*(S(${sv})/${c})*(${COS_SIGN[q]}*sqrt(1 - (S(${a})/${c})**2))`,
    );
  }
  const ans: [number, number] = [c * c - 2 * a * a, c * c];
  return mcf(
    T(
      `$\\sin\\alpha = ${frac(sv, c)}$ bo'lsa, $\\cos 2\\alpha$ ni toping.`,
      `Известно, что $\\sin\\alpha = ${frac(sv, c)}$. Найдите $\\cos 2\\alpha$.`,
      `Given $\\sin\\alpha = ${frac(sv, c)}$, find $\\cos 2\\alpha$.`,
    ),
    ans,
    [
      [-ans[0], ans[1]],
      [c * c - a * a, c * c],
      [c - 2 * a, c],
    ],
    [
      S(
        `$\\cos 2\\alpha = 1 - 2\\sin^2\\alpha = 1 - 2\\cdot\\frac{${a * a}}{${c * c}} = ${frac(ans[0], ans[1])}$`,
      ),
      T(
        "Chorak kerak emas: $\\cos 2\\alpha$ faqat $\\sin^2\\alpha$ ga bog'liq.",
        'Четверть не нужна: $\\cos 2\\alpha$ зависит только от $\\sin^2\\alpha$.',
        'No quadrant needed: $\\cos 2\\alpha$ depends only on $\\sin^2\\alpha$.',
      ),
    ],
    H(
      T(
        "$\\cos 2\\alpha$ ning qaysi formulasi faqat sinusni o'z ichiga oladi?",
        'Какая формула $\\cos 2\\alpha$ содержит только синус?',
        'Which formula for $\\cos 2\\alpha$ uses only the sine?',
      ),
      S('$\\cos 2\\alpha = 1 - 2\\sin^2\\alpha$'),
      S(`$1 - 2\\cdot\\frac{${a * a}}{${c * c}}$`),
    ),
    `1 - 2*(S(${sv})/${c})**2`,
  );
}

function tgRatio(r: Rng): Draft {
  for (;;) {
    const [p, q] = r.pick<[number, number]>([
      [2, 1],
      [3, 1],
      [-2, 1],
      [1, 2],
      [-1, 3],
      [3, 2],
      [-3, 1],
      [1, 3],
      [4, 1],
      [-1, 2],
      [2, 3],
    ]);
    const A = r.nz(-3, 4);
    const B = r.nz(-3, 4);
    const Cc = r.nz(-3, 4);
    const D = r.nz(-3, 4);
    const num = A * p + B * q;
    const den = Cc * p + D * q;
    if (den === 0 || num === 0 || A * D === B * Cc) continue;
    const top = poly([A, '\\sin\\alpha'], [B, '\\cos\\alpha']);
    const bot = poly([Cc, '\\sin\\alpha'], [D, '\\cos\\alpha']);
    const tgv = frac(p, q);
    const tw = q === 1 && p > 0 ? tgv : `\\left(${tgv}\\right)`;
    return mcf(
      TL((l) =>
        l === 'uz'
          ? `$${TG[l]}\\,\\alpha = ${tgv}$ bo'lsa, $\\frac{${top}}{${bot}}$ ning qiymatini toping.`
          : l === 'ru'
            ? `Известно, что $${TG[l]}\\,\\alpha = ${tgv}$. Найдите $\\frac{${top}}{${bot}}$.`
            : `Given $${TG[l]}\\,\\alpha = ${tgv}$, find $\\frac{${top}}{${bot}}$.`,
      ),
      [num, den],
      [
        [A + B, Cc + D],
        [A * p - B * q, Cc * p - D * q],
        [B * p + A * q, D * p + Cc * q],
      ],
      [
        TL((l) =>
          l === 'uz'
            ? `Surat va maxrajni $\\cos\\alpha \\ne 0$ ga bo'lamiz: $\\frac{${poly([A, `${TG[l]}\\,\\alpha`], [B, ''])}}{${poly([Cc, `${TG[l]}\\,\\alpha`], [D, ''])}}$.`
            : l === 'ru'
              ? `Делим числитель и знаменатель на $\\cos\\alpha \\ne 0$: $\\frac{${poly([A, `${TG[l]}\\,\\alpha`], [B, ''])}}{${poly([Cc, `${TG[l]}\\,\\alpha`], [D, ''])}}$.`
              : `Divide top and bottom by $\\cos\\alpha \\ne 0$: $\\frac{${poly([A, `${TG[l]}\\,\\alpha`], [B, ''])}}{${poly([Cc, `${TG[l]}\\,\\alpha`], [D, ''])}}$.`,
        ),
        S(
          `$\\frac{${A}\\cdot ${tw} + ${par(B)}}{${Cc}\\cdot ${tw} + ${par(D)}} = ${frac(num, den)}$`,
        ),
      ],
      H(
        TL((l) =>
          l === 'uz'
            ? `$\\sin\\alpha$, $\\cos\\alpha$ shart emas: kasrni $${TG[l]}\\,\\alpha = ${tgv}$ orqali ifodalang.`
            : l === 'ru'
              ? `$\\sin\\alpha$ и $\\cos\\alpha$ не нужны: выразите дробь через $${TG[l]}\\,\\alpha = ${tgv}$.`
              : `You do not need $\\sin\\alpha$ and $\\cos\\alpha$: express the fraction through $${TG[l]}\\,\\alpha = ${tgv}$.`,
        ),
        TL((l) =>
          l === 'uz'
            ? `Surat va maxrajni $\\cos\\alpha$ ga bo'ling: $\\frac{${poly([A, `${TG[l]}\\,\\alpha`], [B, ''])}}{${poly([Cc, `${TG[l]}\\,\\alpha`], [D, ''])}}$.`
            : l === 'ru'
              ? `Разделите числитель и знаменатель на $\\cos\\alpha$: $\\frac{${poly([A, `${TG[l]}\\,\\alpha`], [B, ''])}}{${poly([Cc, `${TG[l]}\\,\\alpha`], [D, ''])}}$.`
              : `Divide top and bottom by $\\cos\\alpha$: $\\frac{${poly([A, `${TG[l]}\\,\\alpha`], [B, ''])}}{${poly([Cc, `${TG[l]}\\,\\alpha`], [D, ''])}}$.`,
        ),
        S(`$\\frac{${A}\\cdot ${tw} + ${par(B)}}{${Cc}\\cdot ${tw} + ${par(D)}}$`),
      ),
      `(lambda s, c: (${A}*s ${sN(B)}*c)/(${Cc}*s ${sN(D)}*c))(S(${p})/sqrt(${p * p + q * q}), S(${q})/sqrt(${p * p + q * q}))`,
    );
  }
}

/** Quadratic in sin x or cos x: sum / number of roots on [0°, 360°). */
const UROOTS: Record<'sin' | 'cos', Record<string, number[]>> = {
  sin: { '1': [90], '-1': [270], '0': [0, 180], '0.5': [30, 150], '-0.5': [210, 330] },
  cos: { '1': [0], '-1': [180], '0': [90, 270], '0.5': [60, 300], '-0.5': [120, 240] },
};
function trigQuad(r: Rng): Draft {
  for (;;) {
    const f = r.pick(['sin', 'cos'] as const);
    const k1 = r.pick([-2, -1, 0, 1, 2]);
    const k2 = r.pick([-4, -3, -2, -1, 0, 1, 2, 3, 4]);
    if (k1 === k2) continue;
    // (2u - k1)(2u - k2) = 4u² - 2(k1 + k2)u + k1k2
    let A = 4;
    let B = -2 * (k1 + k2);
    let Cc = k1 * k2;
    const g = gcd(gcd(A, Math.abs(B)), Math.abs(Cc));
    A /= g;
    B /= g;
    Cc /= g;
    const roots = [k1 / 2, k2 / 2];
    const xs = roots.flatMap((u) => UROOTS[f][String(u)] ?? []);
    if (xs.length < 2) continue;
    const askCount = r.int(0, 2) === 0;
    const sum = xs.reduce((s, v) => s + v, 0);
    const eq = `${poly([A, `\\${f}^2 x`], [B, `\\${f} x`], [Cc, ''])} = 0`;
    const fake = roots.filter((u) => Math.abs(u) > 1);
    const list = `[30*w for w in ${pyRange(0, 11)}]`;
    const E = `${A}*${f}(pi*v/180)**2 ${sN(B)}*${f}(pi*v/180) ${sN(Cc)}`;
    const solved = roots.map((u) => `\\${f} x = ${frac(2 * u, 2)}`).join(';\\ ');
    return mcn(
      askCount
        ? T(
            `$${eq}$ tenglama $[0^\\circ; 360^\\circ)$ oraliqda nechta ildizga ega?`,
            `Сколько корней имеет уравнение $${eq}$ на промежутке $[0^\\circ; 360^\\circ)$?`,
            `How many roots does $${eq}$ have in $[0^\\circ, 360^\\circ)$?`,
          )
        : T(
            `$${eq}$ tenglamaning $[0^\\circ; 360^\\circ)$ oraliqdagi ildizlari yig'indisini toping (gradusda).`,
            `Найдите сумму корней уравнения $${eq}$ на промежутке $[0^\\circ; 360^\\circ)$ (в градусах).`,
            `Find the sum of the roots of $${eq}$ in $[0^\\circ, 360^\\circ)$ (in degrees).`,
          ),
      askCount ? xs.length : sum,
      askCount
        ? [xs.length + 1, xs.length - 1, 2, 4, xs.length + 2]
        : [sum + 180, sum - 180, sum + 90, xs[0]! + 180, sum + 360],
      [
        T(
          `$t = \\${f} x$, $|t| \\le 1$: $${poly([A, 't^2'], [B, 't'], [Cc, ''])} = 0$, $t = ${frac(k1, 2)}$ yoki $t = ${frac(k2, 2)}$.`,
          `$t = \\${f} x$, $|t| \\le 1$: $${poly([A, 't^2'], [B, 't'], [Cc, ''])} = 0$, $t = ${frac(k1, 2)}$ или $t = ${frac(k2, 2)}$.`,
          `$t = \\${f} x$, $|t| \\le 1$: $${poly([A, 't^2'], [B, 't'], [Cc, ''])} = 0$, $t = ${frac(k1, 2)}$ or $t = ${frac(k2, 2)}$.`,
        ),
        ...(fake.length
          ? [
              T(
                `$|${frac(fake[0]! * 2, 2)}| > 1$ — bu qiymat yechim bermaydi.`,
                `$|${frac(fake[0]! * 2, 2)}| > 1$ — это значение решений не даёт.`,
                `$|${frac(fake[0]! * 2, 2)}| > 1$ gives no solutions.`,
              ),
            ]
          : []),
        T(
          `$[0^\\circ; 360^\\circ)$ dagi ildizlar: $${xs.map(deg).join(',\\ ')}$ ($${solved}$).`,
          `Корни на $[0^\\circ; 360^\\circ)$: $${xs.map(deg).join(',\\ ')}$ ($${solved}$).`,
          `Roots in $[0^\\circ, 360^\\circ)$: $${xs.map(deg).join(',\\ ')}$ ($${solved}$).`,
        ),
        askCount
          ? T(
              `Ildizlar soni: $${xs.length}$.`,
              `Число корней: $${xs.length}$.`,
              `Number of roots: $${xs.length}$.`,
            )
          : S(`$${xs.join(' + ')} = ${sum}$`),
      ],
      H(
        T(
          `$t = \\${f} x$ almashtirish: $${poly([A, 't^2'], [B, 't'], [Cc, ''])} = 0$, bunda $|t| \\le 1$.`,
          `Замена $t = \\${f} x$: $${poly([A, 't^2'], [B, 't'], [Cc, ''])} = 0$, причём $|t| \\le 1$.`,
          `Substitute $t = \\${f} x$: $${poly([A, 't^2'], [B, 't'], [Cc, ''])} = 0$ with $|t| \\le 1$.`,
        ),
        T(
          `$t = ${frac(k1, 2)}$ yoki $t = ${frac(k2, 2)}$${fake.length ? ` — $|${frac(fake[0]! * 2, 2)}| > 1$ ni tashlang` : ''}.`,
          `$t = ${frac(k1, 2)}$ или $t = ${frac(k2, 2)}$${fake.length ? ` — отбросьте $|${frac(fake[0]! * 2, 2)}| > 1$` : ''}.`,
          `$t = ${frac(k1, 2)}$ or $t = ${frac(k2, 2)}$${fake.length ? ` — discard $|${frac(fake[0]! * 2, 2)}| > 1$` : ''}.`,
        ),
        T(
          `$[0^\\circ; 360^\\circ)$ da $${solved}$ tenglamalarini yeching; har bir $t$ aylanada nechta nuqta beradi?`,
          `Решите $${solved}$ на $[0^\\circ; 360^\\circ)$; сколько точек окружности даёт каждое $t$?`,
          `Solve $${solved}$ in $[0^\\circ, 360^\\circ)$; how many points of the circle does each $t$ give?`,
        ),
      ),
      askCount
        ? `[1 for v in ${list} if Abs(${pN(E)}.n()) < 1e-9].count(1)`
        : sum6(`[v for v in ${list} if Abs(${pN(E)}.n()) < 1e-9]`),
      { step: askCount ? 1 : 30 },
    );
  }
}

const TRI2: [number, number][] = [
  [3, 4],
  [4, 3],
  [5, 12],
  [12, 5],
  [6, 8],
  [8, 6],
  [8, 15],
  [7, 24],
  [1, 0],
];
function maxAB(r: Rng): Draft {
  let [a, b] = r.pick(TRI2);
  if (b === 0) [a, b] = [r.int(2, 9), 0];
  const sa = r.pick([1, -1]);
  const sb = r.pick([1, -1]);
  a *= sa;
  b *= sb;
  const R = Math.sqrt(a * a + b * b);
  const c = r.int(-6, 8);
  const askMax = r.int(0, 1) === 0;
  const ans = askMax ? R + c : c - R;
  const fx = poly([a, '\\sin x'], [b, '\\cos x'], [c, '']);
  return mcn(
    T(
      `$y = ${fx}$ funksiyaning eng ${askMax ? 'katta' : 'kichik'} qiymatini toping.`,
      `Найдите ${askMax ? 'наибольшее' : 'наименьшее'} значение функции $y = ${fx}$.`,
      `Find the ${askMax ? 'greatest' : 'least'} value of $y = ${fx}$.`,
    ),
    ans,
    askMax
      ? [Math.abs(a) + Math.abs(b) + c, R - c, c + 1, R]
      : [c - Math.abs(a) - Math.abs(b), -R - c, c - 1, -R],
    [
      b === 0
        ? S(`$-1 \\le \\sin x \\le 1 \\Rightarrow ${c - R} \\le y \\le ${c + R}$`)
        : S(
            `$${poly([a, '\\sin x'], [b, '\\cos x'])} = \\sqrt{${a * a} + ${b * b}}\\,\\sin(x + \\varphi) = ${R}\\sin(x + \\varphi)$`,
          ),
      S(`$y \\in [${c} - ${R};\\ ${c} + ${R}] = [${c - R};\\ ${c + R}]$`),
      T(
        `Tuzoq: $|${a}| + |${b}|$ ni olish — $\\sin x$ va $\\cos x$ bir vaqtda $\\pm 1$ bo'lmaydi.`,
        `Ловушка: взять $|${a}| + |${b}|$ — $\\sin x$ и $\\cos x$ не равны $\\pm 1$ одновременно.`,
        `Trap: using $|${a}| + |${b}|$ — $\\sin x$ and $\\cos x$ cannot both be $\\pm 1$ at once.`,
      ),
    ],
    H(
      S('$a\\sin x + b\\cos x = \\sqrt{a^2 + b^2}\\sin(x + \\varphi)$'),
      T(
        `Amplitudani hisoblang: $\\sqrt{${pN(a)}^2 + ${pN(b)}^2}$.`,
        `Вычислите амплитуду: $\\sqrt{${pN(a)}^2 + ${pN(b)}^2}$.`,
        `Compute the amplitude $\\sqrt{${pN(a)}^2 + ${pN(b)}^2}$.`,
      ),
      T(
        `Sinus $-1$ dan $1$ gacha o'zgaradi, shuning uchun ${askMax ? 'eng katta' : 'eng kichik'} qiymat $${c} ${askMax ? '+' : '-'}$ amplituda.`,
        `Синус меняется от $-1$ до $1$, поэтому ${askMax ? 'наибольшее' : 'наименьшее'} значение равно $${c} ${askMax ? '+' : '-'}$ амплитуда.`,
        `The sine ranges from $-1$ to $1$, so the ${askMax ? 'greatest' : 'least'} value is $${c} ${askMax ? '+' : '-'}$ the amplitude.`,
      ),
    ),
    `${askMax ? '' : '-'}sqrt(${pN(a)}**2 +${pN(b)}**2) ${sN(c)}`,
  );
}

const TGV: [number, number][] = [
  [2, 1],
  [3, 1],
  [1, 2],
  [1, 3],
  [-2, 1],
  [1, 4],
  [4, 1],
  [3, 2],
  [2, 3],
  [-1, 2],
  [-3, 1],
];
function tgSum(r: Rng): Draft {
  for (;;) {
    const [p1, q1] = r.pick(TGV);
    const [p2, q2] = r.pick(TGV);
    const plus = r.int(0, 1) === 0;
    const num = plus ? p1 * q2 + p2 * q1 : p1 * q2 - p2 * q1;
    const den = plus ? q1 * q2 - p1 * p2 : q1 * q2 + p1 * p2;
    if (den === 0 || num === 0 || (p1 === p2 && q1 === q2)) continue;
    const t1 = frac(p1, q1);
    const t2 = frac(p2, q2);
    const sgn = plus ? '+' : '-';
    const n1 = p1 * p1 + q1 * q1;
    const n2 = p2 * p2 + q2 * q2;
    return mcf(
      TL((l) =>
        l === 'uz'
          ? `$${TG[l]}\\,\\alpha = ${t1}$, $${TG[l]}\\,\\beta = ${t2}$. $${TG[l]}(\\alpha ${sgn} \\beta)$ ni toping.`
          : l === 'ru'
            ? `$${TG[l]}\\,\\alpha = ${t1}$, $${TG[l]}\\,\\beta = ${t2}$. Найдите $${TG[l]}(\\alpha ${sgn} \\beta)$.`
            : `$${TG[l]}\\,\\alpha = ${t1}$, $${TG[l]}\\,\\beta = ${t2}$. Find $${TG[l]}(\\alpha ${sgn} \\beta)$.`,
      ),
      [num, den],
      [
        [plus ? p1 * q2 + p2 * q1 : p1 * q2 - p2 * q1, q1 * q2],
        [num, plus ? q1 * q2 + p1 * p2 : q1 * q2 - p1 * p2],
        [-num, den],
      ],
      [
        TL((l) =>
          plus
            ? `$${TG[l]}(\\alpha + \\beta) = \\frac{${TG[l]}\\,\\alpha + ${TG[l]}\\,\\beta}{1 - ${TG[l]}\\,\\alpha\\,${TG[l]}\\,\\beta}$`
            : `$${TG[l]}(\\alpha - \\beta) = \\frac{${TG[l]}\\,\\alpha - ${TG[l]}\\,\\beta}{1 + ${TG[l]}\\,\\alpha\\,${TG[l]}\\,\\beta}$`,
        ),
        S(
          `$\\frac{${t1} ${sgn} ${p2 < 0 ? `\\left(${t2}\\right)` : t2}}{1 ${plus ? '-' : '+'} ${p1 < 0 ? `\\left(${t1}\\right)` : t1}\\cdot ${p2 < 0 ? `\\left(${t2}\\right)` : t2}} = \\frac{${frac(num, q1 * q2)}}{${frac(den, q1 * q2)}} = ${frac(num, den)}$`,
        ),
      ],
      H(
        TL((l) =>
          plus
            ? `$${TG[l]}(\\alpha + \\beta) = \\frac{${TG[l]}\\,\\alpha + ${TG[l]}\\,\\beta}{1 - ${TG[l]}\\,\\alpha\\,${TG[l]}\\,\\beta}$`
            : `$${TG[l]}(\\alpha - \\beta) = \\frac{${TG[l]}\\,\\alpha - ${TG[l]}\\,\\beta}{1 + ${TG[l]}\\,\\alpha\\,${TG[l]}\\,\\beta}$`,
        ),
        S(
          `$\\frac{${t1} ${sgn} ${p2 < 0 ? `\\left(${t2}\\right)` : t2}}{1 ${plus ? '-' : '+'} ${p1 < 0 ? `\\left(${t1}\\right)` : t1}\\cdot ${p2 < 0 ? `\\left(${t2}\\right)` : t2}}$`,
        ),
        T(
          `Surat: $${frac(num, q1 * q2)}$, maxraj: $${frac(den, q1 * q2)}$ — bo'ling.`,
          `Числитель: $${frac(num, q1 * q2)}$, знаменатель: $${frac(den, q1 * q2)}$ — разделите.`,
          `Numerator: $${frac(num, q1 * q2)}$, denominator: $${frac(den, q1 * q2)}$ — divide.`,
        ),
      ),
      `(lambda s1, c1, s2, c2: (s1*c2 ${plus ? '+' : '-'} c1*s2)/(c1*c2 ${plus ? '-' : '+'} s1*s2))(S(${p1})/sqrt(${n1}), S(${q1})/sqrt(${n1}), S(${p2})/sqrt(${n2}), S(${q2})/sqrt(${n2}))`,
    );
  }
}

function sin4cos4(r: Rng): Draft {
  const [m, n] = r.pick<[number, number]>([
    [1, 2],
    [1, 3],
    [2, 3],
    [3, 4],
    [1, 4],
    [2, 5],
    [3, 5],
    [4, 5],
    [1, 5],
    [5, 6],
  ]);
  const six = r.int(0, 2) === 0;
  // sin⁴+cos⁴ = 1 − s²/2; sin⁶+cos⁶ = 1 − 3s²/4
  const ans: [number, number] = six
    ? [4 * n * n - 3 * m * m, 4 * n * n]
    : [2 * n * n - m * m, 2 * n * n];
  const e = six ? '\\sin^6\\alpha + \\cos^6\\alpha' : '\\sin^4\\alpha + \\cos^4\\alpha';
  return mcf(
    T(
      `$\\sin 2\\alpha = ${frac(m, n)}$ bo'lsa, $${e}$ ni toping.`,
      `Известно, что $\\sin 2\\alpha = ${frac(m, n)}$. Найдите $${e}$.`,
      `Given $\\sin 2\\alpha = ${frac(m, n)}$, find $${e}$.`,
    ),
    ans,
    [
      [n * n - m * m, n * n],
      [2 * n * n + m * m, 2 * n * n],
      [2 * n - m, 2 * n],
      six ? [2 * n * n - m * m, 2 * n * n] : [4 * n * n - 3 * m * m, 4 * n * n],
    ],
    six
      ? [
          S(
            '$\\sin^6\\alpha + \\cos^6\\alpha = (\\sin^2\\alpha + \\cos^2\\alpha)^3 - 3\\sin^2\\alpha\\cos^2\\alpha(\\sin^2\\alpha + \\cos^2\\alpha) = 1 - \\frac34\\sin^2 2\\alpha$',
          ),
          S(`$1 - \\frac34\\cdot\\frac{${m * m}}{${n * n}} = ${frac(ans[0], ans[1])}$`),
        ]
      : [
          S(
            '$\\sin^4\\alpha + \\cos^4\\alpha = (\\sin^2\\alpha + \\cos^2\\alpha)^2 - 2\\sin^2\\alpha\\cos^2\\alpha = 1 - \\frac12\\sin^2 2\\alpha$',
          ),
          S(`$1 - \\frac12\\cdot\\frac{${m * m}}{${n * n}} = ${frac(ans[0], ans[1])}$`),
        ],
    H(
      T(
        "To'liq kvadrat (kub) ga to'ldiring.",
        'Дополните до полного квадрата (куба).',
        'Complete the square (cube).',
      ),
      S('$\\sin\\alpha\\cos\\alpha = \\frac12\\sin 2\\alpha$'),
      S(six ? '$1 - \\frac34\\sin^2 2\\alpha$' : '$1 - \\frac12\\sin^2 2\\alpha$'),
    ),
    `(lambda c: ((1 - c)**${six ? 3 : 2} + (1 + c)**${six ? 3 : 2})/${six ? 8 : 4})(sqrt(1 - (S(${m})/${n})**2))`,
  );
}

function period(r: Rng): Draft {
  const k = r.int(2, 8);
  const kind = r.int(0, 4);
  const amp = r.int(2, 5);
  const shift = r.int(1, 4);
  // period as multiple of pi: [num, den]
  const per: [number, number] =
    kind === 0
      ? [2, k]
      : kind === 1
        ? [1, k]
        : kind === 2
          ? [1, k]
          : kind === 3
            ? [1, k]
            : [2 * k, 1];
  const fx = (l: Lang) =>
    kind === 0
      ? `y = ${amp}\\sin(${cv(k, 'x')}) + ${shift}`
      : kind === 1
        ? `y = ${TG[l]}\\,${cv(k, 'x')}`
        : kind === 2
          ? `y = \\sin ${cv(k, 'x')}\\cos ${cv(k, 'x')}`
          : kind === 3
            ? `y = \\cos^2 ${cv(k, 'x')}`
            : `y = \\cos\\frac{x}{${k}}`;
  const show = ([a, b]: [number, number]) => {
    const g = gcd(a, b);
    const [n, d] = [a / g, b / g];
    const top = n === 1 ? '\\pi' : `${cv(n, '\\pi')}`;
    return d === 1 ? `$${top}$` : `$\\frac{${top}}{${d}}$`;
  };
  const val = ([a, b]: [number, number]) => a / b;
  const cands: [number, number][] = [
    [2, k],
    [1, k],
    [2 * k, 1],
    [1, 2 * k],
    [4, k],
    [k, 1],
  ];
  const ds: string[] = [];
  const seen = [val(per)];
  for (const c of cands)
    if (!seen.some((s) => Math.abs(s - val(c)) < 1e-9) && ds.length < 3) {
      seen.push(val(c));
      ds.push(show(c));
    }
  const why: Localized =
    kind === 0
      ? T(
          `$\\sin(kx)$ ning davri $\\frac{2\\pi}{k}$; ko'paytuvchi va qo'shiluvchi davrni o'zgartirmaydi.`,
          `Период $\\sin(kx)$ равен $\\frac{2\\pi}{k}$; множитель и слагаемое период не меняют.`,
          `The period of $\\sin(kx)$ is $\\frac{2\\pi}{k}$; a factor or an added constant does not change it.`,
        )
      : kind === 1
        ? TL((l) =>
            l === 'uz'
              ? `$${TG[l]}\\,x$ ning davri $\\pi$, demak $${TG[l]}\\,kx$ niki $\\frac{\\pi}{k}$.`
              : l === 'ru'
                ? `Период $${TG[l]}\\,x$ равен $\\pi$, значит у $${TG[l]}\\,kx$ он $\\frac{\\pi}{k}$.`
                : `The period of $${TG[l]}\\,x$ is $\\pi$, so for $${TG[l]}\\,kx$ it is $\\frac{\\pi}{k}$.`,
          )
        : kind === 2
          ? S(
              `$\\sin ${cv(k, 'x')}\\cos ${cv(k, 'x')} = \\frac12\\sin ${cv(2 * k, 'x')}$, $T = \\frac{2\\pi}{${2 * k}} = \\frac{\\pi}{${k}}$`,
            )
          : kind === 3
            ? S(
                `$\\cos^2 ${cv(k, 'x')} = \\frac{1 + \\cos ${cv(2 * k, 'x')}}{2}$, $T = \\frac{2\\pi}{${2 * k}} = \\frac{\\pi}{${k}}$`,
              )
            : S(`$T = \\frac{2\\pi}{1/${k}} = ${cv(2 * k, '\\pi')}$`);
  const periodIdea = (l: Lang) =>
    kind === 0 || kind === 4
      ? l === 'uz'
        ? `$${fx(l)}$: $\\sin kx$ va $\\cos kx$ ning davri $\\frac{2\\pi}{|k|}$; ko'paytuvchi va qo'shiluvchi davrga ta'sir qilmaydi.`
        : l === 'ru'
          ? `$${fx(l)}$: период $\\sin kx$ и $\\cos kx$ равен $\\frac{2\\pi}{|k|}$; множитель и слагаемое на период не влияют.`
          : `$${fx(l)}$: $\\sin kx$ and $\\cos kx$ have period $\\frac{2\\pi}{|k|}$; a factor or an added constant does not affect it.`
      : kind === 1
        ? l === 'uz'
          ? `$${fx(l)}$: tangensning asosiy davri $\\pi$ (sinus va kosinusniki $2\\pi$).`
          : l === 'ru'
            ? `$${fx(l)}$: основной период тангенса $\\pi$ (а не $2\\pi$, как у синуса).`
            : `$${fx(l)}$: the basic period of the tangent is $\\pi$ (not $2\\pi$ as for the sine).`
        : l === 'uz'
          ? `$${fx(l)}$ ni bitta trigonometrik funksiyaga keltiring (${kind === 2 ? 'ikkilangan burchak sinusi' : 'darajani pasaytirish'}).`
          : l === 'ru'
            ? `Сведите $${fx(l)}$ к одной тригонометрической функции (${kind === 2 ? 'синус двойного угла' : 'понижение степени'}).`
            : `Reduce $${fx(l)}$ to a single trigonometric function (${kind === 2 ? 'double-angle sine' : 'power reduction'}).`;
  const periodKey =
    kind === 0
      ? `$T = \\frac{2\\pi}{${k}}$`
      : kind === 4
        ? `$T = \\frac{2\\pi}{1/${k}}$`
        : kind === 1
          ? `$T = \\frac{\\pi}{${k}}$`
          : `$T = \\frac{2\\pi}{${2 * k}}$`;
  const periodStep = (l: Lang) =>
    kind === 0
      ? `$k = ${k}$, $\\sin kx$: $T = \\frac{2\\pi}{|k|}$`
      : kind === 4
        ? `$\\cos\\frac{x}{${k}} = \\cos\\left(\\frac{1}{${k}}\\cdot x\\right)$: $|k| = \\frac{1}{${k}}$`
        : kind === 1
          ? `$${TG[l]}\\,kx$: $T = \\frac{\\pi}{|k|}$, $k = ${k}$`
          : kind === 2
            ? `$\\sin ${cv(k, 'x')}\\cos ${cv(k, 'x')} = \\frac12\\sin ${cv(2 * k, 'x')}$`
            : `$\\cos^2 ${cv(k, 'x')} = \\frac{1 + \\cos ${cv(2 * k, 'x')}}{2}$`;
  return mc(
    TL((l) =>
      l === 'uz'
        ? `$${fx(l)}$ funksiyaning eng kichik musbat davrini toping.`
        : l === 'ru'
          ? `Найдите наименьший положительный период функции $${fx(l)}$.`
          : `Find the smallest positive period of $${fx(l)}$.`,
    ),
    show(per),
    ds,
    [
      why,
      T(
        `Javob: $T = ${show(per).slice(1, -1)}$.`,
        `Ответ: $T = ${show(per).slice(1, -1)}$.`,
        `Answer: $T = ${show(per).slice(1, -1)}$.`,
      ),
    ],
    H(
      TL((l) => periodIdea(l)),
      TL((l) => periodStep(l)),
      S(periodKey),
    ),
    `pi*${per[0]}/S(${per[1]})`,
    `pi*Rational(${per[0]}, ${per[1]})`,
  );
}

const msTrig: SkillDef = {
  id: 'ms-trigonometry',
  title: T(
    'Trigonometriya: qiymatlar, ayniyatlar, tenglamalar',
    'Тригонометрия: значения, тождества, уравнения',
    'Trigonometry: values, identities, equations',
  ),
  theory: T(
    "Jadval qiymatlari: $\\sin 30^\\circ = \\cos 60^\\circ = \\frac12$, $\\sin 45^\\circ = \\cos 45^\\circ = \\frac{\\sqrt2}{2}$, $\\sin 60^\\circ = \\cos 30^\\circ = \\frac{\\sqrt3}{2}$, $\\operatorname{tg} 45^\\circ = 1$, $\\operatorname{tg} 60^\\circ = \\sqrt3$. Keltirish formulalari: $90^\\circ$ yoki $270^\\circ$ qatnashsa funksiya nomi almashadi (sin ↔ cos), $180^\\circ$, $360^\\circ$ da saqlanadi; ishora — $\\alpha$ o'tkir deb olingandagi dastlabki funksiya ishorasi. Asosiy ayniyatlar: $\\sin^2\\alpha + \\cos^2\\alpha = 1$, $1 + \\operatorname{tg}^2\\alpha = \\frac{1}{\\cos^2\\alpha}$, $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$, $\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha = 1 - 2\\sin^2\\alpha$, $\\operatorname{tg}(\\alpha \\pm \\beta) = \\frac{\\operatorname{tg}\\alpha \\pm \\operatorname{tg}\\beta}{1 \\mp \\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$, $a\\sin x + b\\cos x = \\sqrt{a^2 + b^2}\\sin(x + \\varphi)$. Tenglamalar: $\\sin x = a$ va $\\cos x = a$ faqat $|a| \\le 1$ da yechimga ega. Misol: $\\sin\\alpha = \\frac35$, $\\alpha$ II chorakda: $\\cos\\alpha = -\\frac45$, $\\sin 2\\alpha = -\\frac{24}{25}$. Tipik xatolar: chorak ishorasini unutish, $|t| > 1$ ildizni qoldirish, maksimumni $|a| + |b|$ deb olish.",
    'Табличные значения: $\\sin 30^\\circ = \\cos 60^\\circ = \\frac12$, $\\sin 45^\\circ = \\cos 45^\\circ = \\frac{\\sqrt2}{2}$, $\\sin 60^\\circ = \\cos 30^\\circ = \\frac{\\sqrt3}{2}$, $\\operatorname{tg} 45^\\circ = 1$, $\\operatorname{tg} 60^\\circ = \\sqrt3$. Формулы приведения: при $90^\\circ$ или $270^\\circ$ название функции меняется (sin ↔ cos), при $180^\\circ$, $360^\\circ$ сохраняется; знак — знак исходной функции, если считать $\\alpha$ острым. Основные тождества: $\\sin^2\\alpha + \\cos^2\\alpha = 1$, $1 + \\operatorname{tg}^2\\alpha = \\frac{1}{\\cos^2\\alpha}$, $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$, $\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha = 1 - 2\\sin^2\\alpha$, $\\operatorname{tg}(\\alpha \\pm \\beta) = \\frac{\\operatorname{tg}\\alpha \\pm \\operatorname{tg}\\beta}{1 \\mp \\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$, $a\\sin x + b\\cos x = \\sqrt{a^2 + b^2}\\sin(x + \\varphi)$. Уравнения $\\sin x = a$ и $\\cos x = a$ имеют решения лишь при $|a| \\le 1$. Пример: $\\sin\\alpha = \\frac35$, $\\alpha$ во II четверти: $\\cos\\alpha = -\\frac45$, $\\sin 2\\alpha = -\\frac{24}{25}$. Типичные ошибки: забыть знак четверти, оставить корень с $|t| > 1$, считать максимум равным $|a| + |b|$.',
    'Table values: $\\sin 30^\\circ = \\cos 60^\\circ = \\frac12$, $\\sin 45^\\circ = \\cos 45^\\circ = \\frac{\\sqrt2}{2}$, $\\sin 60^\\circ = \\cos 30^\\circ = \\frac{\\sqrt3}{2}$, $\\tan 45^\\circ = 1$, $\\tan 60^\\circ = \\sqrt3$. Reduction formulas: with $90^\\circ$ or $270^\\circ$ the function name changes (sin ↔ cos), with $180^\\circ$, $360^\\circ$ it stays; the sign is that of the original function when $\\alpha$ is taken acute. Basic identities: $\\sin^2\\alpha + \\cos^2\\alpha = 1$, $1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$, $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$, $\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha = 1 - 2\\sin^2\\alpha$, $\\tan(\\alpha \\pm \\beta) = \\frac{\\tan\\alpha \\pm \\tan\\beta}{1 \\mp \\tan\\alpha\\tan\\beta}$, $a\\sin x + b\\cos x = \\sqrt{a^2 + b^2}\\sin(x + \\varphi)$. Equations $\\sin x = a$ and $\\cos x = a$ have solutions only for $|a| \\le 1$. Example: $\\sin\\alpha = \\frac35$ with $\\alpha$ in quadrant II: $\\cos\\alpha = -\\frac45$, $\\sin 2\\alpha = -\\frac{24}{25}$. Typical mistakes: forgetting the quadrant sign, keeping a root with $|t| > 1$, taking $|a| + |b|$ as the maximum.',
  ),
  perLevel: BANK,
  templates: {
    easy: kinds((r) => combo(r, ACUTE, false), reduction, smallestRoot, otherFunction),
    medium: kinds(identity, sinPlusCos, doubleAngle, (r) => combo(r, WIDE, true), tgRatio),
    hard: kinds(trigQuad, maxAB, tgSum, sin4cos4, period),
  },
};

export const nationalAlgebraSkills: SkillDef[] = [msExpLog, msTrig];
