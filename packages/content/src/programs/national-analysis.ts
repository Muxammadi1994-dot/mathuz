/**
 * Milliy sertifikat practice bank: functions & derivative (closed part) and open-answer numeric tasks.
 * Original exam-style generators; every answer is re-computed by SymPy (`verify`).
 */
import type { Draft, SkillDef } from '../gen/types';
import type { Rng } from '../gen/rng';
import { poly, pN, sN, cv, subst } from '../gen/text';
import {
  BANK,
  H,
  S,
  T,
  TL,
  fmt,
  frac,
  fracPlain,
  kinds,
  mcf,
  mcn,
  num,
  par,
  pyRange,
} from './bank-kit';

/** Sum of a Python list of any length (mathcore has no sum()). */
const sumList = (list: string) =>
  `(lambda g: g(g, ${list}))(lambda g, t: 0 if t == [] else t[0] + g(g, t[1:]))`;
const cubic = (a: number, b: number, c: number, d: number) =>
  poly([a, 'x^3'], [b, 'x^2'], [c, 'x'], [d, '']);
const cubicPy = (a: number, b: number, c: number, d: number) =>
  `(${a}*x**3 ${sN(b)}*x**2 ${sN(c)}*x ${sN(d)})`;
/** Linear factor (x − p) with tidy signs. */
const xm = (p: number) => (p === 0 ? 'x' : p < 0 ? `(x + ${-p})` : `(x - ${p})`);
const quad = (a: number, b: number, c: number) => poly([a, 'x^2'], [b, 'x'], [c, '']);
const quadPy = (a: number, b: number, c: number) => `(${a}*x**2 ${sN(b)}*x ${sN(c)})`;

// ───────────────────────────── 7. Functions & derivative ─────────────────────────────

function domainCount(r: Rng): Draft {
  const b = r.int(-6, 5);
  const a = b + r.int(2, 9);
  const closed = r.int(0, 1) === 0;
  const fx = closed
    ? `y = \\sqrt{${poly([1, 'x'], [-b, ''])}} + \\sqrt{${poly([-1, 'x'], [a, ''])}}`
    : `y = \\sqrt{${poly([-1, 'x'], [a, ''])}} + \\ln(${poly([1, 'x'], [-b, ''])})`;
  const ans = closed ? a - b + 1 : a - b;
  return mcn(
    T(
      `$${fx}$ funksiyaning aniqlanish sohasiga nechta butun son tegishli?`,
      `Сколько целых чисел принадлежит области определения функции $${fx}$?`,
      `How many integers belong to the domain of $${fx}$?`,
    ),
    ans,
    [closed ? a - b : a - b + 1, a - b - 1, a + b, ans + 2],
    [
      closed
        ? T(
            `Ildiz ostidagi ifodalar manfiy emas: $x \\ge ${b}$ va $x \\le ${a}$, ya'ni $[${b}; ${a}]$.`,
            `Подкоренные выражения неотрицательны: $x \\ge ${b}$ и $x \\le ${a}$, т.е. $[${b}; ${a}]$.`,
            `Radicands are non-negative: $x \\ge ${b}$ and $x \\le ${a}$, i.e. $[${b}, ${a}]$.`,
          )
        : T(
            `Ildiz: $${a} - x \\ge 0 \\Rightarrow x \\le ${a}$; logarifm: $${poly([1, 'x'], [-b, ''])} > 0 \\Rightarrow x > ${b}$. Soha: $(${b}; ${a}]$.`,
            `Корень: $${a} - x \\ge 0 \\Rightarrow x \\le ${a}$; логарифм: $${poly([1, 'x'], [-b, ''])} > 0 \\Rightarrow x > ${b}$. ОДЗ: $(${b}; ${a}]$.`,
            `Root: $${a} - x \\ge 0 \\Rightarrow x \\le ${a}$; logarithm: $${poly([1, 'x'], [-b, ''])} > 0 \\Rightarrow x > ${b}$. Domain: $(${b}, ${a}]$.`,
          ),
      T(
        `Butun sonlar: $${closed ? b : b + 1}, \\dots, ${a}$ — jami $${ans}$ ta.`,
        `Целые числа: $${closed ? b : b + 1}, \\dots, ${a}$ — всего $${ans}$.`,
        `Integers: $${closed ? b : b + 1}, \\dots, ${a}$ — $${ans}$ in total.`,
      ),
    ],
    H(
      closed
        ? T(
            `Ikkala ildiz ostidagi ifoda manfiy emas: $${poly([1, 'x'], [-b, ''])} \\ge 0$ va $${poly([-1, 'x'], [a, ''])} \\ge 0$.`,
            `Оба подкоренных выражения неотрицательны: $${poly([1, 'x'], [-b, ''])} \\ge 0$ и $${poly([-1, 'x'], [a, ''])} \\ge 0$.`,
            `Both radicands must be non-negative: $${poly([1, 'x'], [-b, ''])} \\ge 0$ and $${poly([-1, 'x'], [a, ''])} \\ge 0$.`,
          )
        : T(
            `Ildiz ostidagi ifoda $${poly([-1, 'x'], [a, ''])} \\ge 0$, logarifm argumenti esa $${poly([1, 'x'], [-b, ''])} > 0$ (qat'iy).`,
            `Подкоренное выражение $${poly([-1, 'x'], [a, ''])} \\ge 0$, а аргумент логарифма $${poly([1, 'x'], [-b, ''])} > 0$ (строго).`,
            `The radicand needs $${poly([-1, 'x'], [a, ''])} \\ge 0$ and the log argument $${poly([1, 'x'], [-b, ''])} > 0$ (strictly).`,
          ),
      T(
        `$x \\le ${a}$ va $x ${closed ? '\\ge' : '>'} ${b}$, ya'ni $x \\in ${closed ? '[' : '('}${b}, ${a}]$.`,
        `$x \\le ${a}$ и $x ${closed ? '\\ge' : '>'} ${b}$, т. е. $x \\in ${closed ? '[' : '('}${b}, ${a}]$.`,
        `$x \\le ${a}$ and $x ${closed ? '\\ge' : '>'} ${b}$, i.e. $x \\in ${closed ? '[' : '('}${b}, ${a}]$.`,
      ),
      T(
        `$${closed ? b : b + 1}$ dan $${a}$ gacha butun sonlarni sanang${closed ? ' (ikkala uchi ham kiradi)' : ` ($${b}$ kirmaydi)`}.`,
        `Сосчитайте целые числа от $${closed ? b : b + 1}$ до $${a}$${closed ? ' (оба конца входят)' : ` ($${b}$ не входит)`}.`,
        `Count the integers from $${closed ? b : b + 1}$ to $${a}$${closed ? ' (both ends included)' : ` ($${b}$ is excluded)`}.`,
      ),
    ),
    `[1 for v in ${pyRange(b - 3, a + 3)} if ${closed ? `v >= ${b}` : `v > ${b}`} and v <= ${a}].count(1)`,
    { pos: true },
  );
}

function derivValue(r: Rng): Draft {
  const a = r.nz(-3, 4);
  const b = r.int(-5, 5);
  const c = r.int(-8, 8);
  const d = r.int(-9, 9);
  const x0 = r.nz(-3, 3);
  const fp = 3 * a * x0 * x0 + 2 * b * x0 + c;
  const f = a * x0 ** 3 + b * x0 * x0 + c * x0 + d;
  return mcn(
    T(
      `$f(x) = ${cubic(a, b, c, d)}$. $f'(${x0})$ ni toping.`,
      `$f(x) = ${cubic(a, b, c, d)}$. Найдите $f'(${x0})$.`,
      `$f(x) = ${cubic(a, b, c, d)}$. Find $f'(${x0})$.`,
    ),
    fp,
    [f, 3 * a * x0 * x0 + b * x0 + c, a * x0 * x0 + b * x0 + c, fp + d],
    [
      S(`$f'(x) = ${quad(3 * a, 2 * b, c)}$`),
      S(
        `$f'(${x0}) = ${subst([3 * a, `\\cdot ${par(x0)}^2`], [2 * b, `\\cdot ${par(x0)}`], [c, ''])} = ${fp}$`,
      ),
      T(
        `Tuzoq: $f(${x0}) = ${f}$ — funksiya qiymati, hosila emas.`,
        `Ловушка: $f(${x0}) = ${f}$ — значение функции, а не производной.`,
        `Trap: $f(${x0}) = ${f}$ is the value of the function, not of the derivative.`,
      ),
    ],
    H(
      S("$(x^n)' = nx^{n-1}$"),
      T(
        "O'zgarmasning hosilasi nolga teng.",
        'Производная константы равна нулю.',
        'The derivative of a constant is zero.',
      ),
      S(`$f'(x) = ${quad(3 * a, 2 * b, c)}$`),
    ),
    `${cubicPy(a, b, c, d)}.diff(x).subs(x, ${x0})`,
  );
}

function parallelTangent(r: Rng): Draft {
  const a = r.nz(-3, 3);
  const b = r.int(-6, 6);
  const c = r.int(-8, 8);
  const x0 = r.nz(-4, 5);
  const k = 2 * a * x0 + b;
  const m = r.int(-9, 9);
  const line = poly([k, 'x'], [m, '']);
  return mcn(
    T(
      `$y = ${quad(a, b, c)}$ funksiya grafigiga qaysi nuqtada o'tkazilgan urinma $y = ${line}$ to'g'ri chiziqqa parallel? Nuqtaning abssissasini toping.`,
      `В какой точке касательная к графику $y = ${quad(a, b, c)}$ параллельна прямой $y = ${line}$? Найдите абсциссу точки.`,
      `At which point is the tangent to $y = ${quad(a, b, c)}$ parallel to the line $y = ${line}$? Find its x-coordinate.`,
    ),
    x0,
    [-x0, (k - b) / a, (k + b) / (2 * a), x0 + 1],
    [
      T(
        `Parallel to'g'ri chiziqlarning burchak koeffitsiyentlari teng: $f'(x_0) = ${k}$.`,
        `У параллельных прямых равные угловые коэффициенты: $f'(x_0) = ${k}$.`,
        `Parallel lines have equal slopes: $f'(x_0) = ${k}$.`,
      ),
      S(`$f'(x) = ${poly([2 * a, 'x'], [b, ''])} = ${k} \\Rightarrow x_0 = ${x0}$`),
    ],
    H(
      T(
        'Urinma burchak koeffitsiyenti — hosila qiymati.',
        'Угловой коэффициент касательной — значение производной.',
        'The slope of a tangent is the value of the derivative.',
      ),
      S(`$k = ${k}$`),
      S(`$${poly([2 * a, 'x'], [b, ''])} = ${k}$`),
    ),
    `solve(${quadPy(a, b, c)}.diff(x) -${pN(k)}, x)[0]`,
  );
}

function parabolaExt(r: Rng): Draft {
  const a = r.nz(-3, 3);
  const p = r.int(-5, 5);
  const q = r.int(-9, 9);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const min = a > 0;
  return mcn(
    T(
      `$y = ${quad(a, b, c)}$ funksiyaning eng ${min ? 'kichik' : 'katta'} qiymatini toping.`,
      `Найдите ${min ? 'наименьшее' : 'наибольшее'} значение функции $y = ${quad(a, b, c)}$.`,
      `Find the ${min ? 'least' : 'greatest'} value of $y = ${quad(a, b, c)}$.`,
    ),
    q,
    [p, c, -q, q + a, -p],
    [
      T(
        `Uchining abssissasi: $x_0 = -\\frac{b}{2a} = -\\frac{${b}}{${2 * a}} = ${p}$.`,
        `Абсцисса вершины: $x_0 = -\\frac{b}{2a} = -\\frac{${b}}{${2 * a}} = ${p}$.`,
        `Vertex x-coordinate: $x_0 = -\\frac{b}{2a} = -\\frac{${b}}{${2 * a}} = ${p}$.`,
      ),
      S(`$y(${p}) = ${q}$`),
      T(
        `$a = ${a} ${min ? '> 0' : '< 0'}$ — tarmoqlar ${min ? 'yuqoriga' : 'pastga'}, demak bu eng ${min ? 'kichik' : 'katta'} qiymat. $${p}$ — nuqta, qiymat emas.`,
        `$a = ${a} ${min ? '> 0' : '< 0'}$ — ветви ${min ? 'вверх' : 'вниз'}, значит это ${min ? 'наименьшее' : 'наибольшее'} значение. $${p}$ — точка, а не значение.`,
        `$a = ${a} ${min ? '> 0' : '< 0'}$ — the branches point ${min ? 'up' : 'down'}, so this is the ${min ? 'least' : 'greatest'} value. $${p}$ is the point, not the value.`,
      ),
    ],
    H(
      T(
        `$a = ${a} ${min ? '> 0' : '< 0'}$, shuning uchun eng ${min ? 'kichik' : 'katta'} qiymat parabola uchida: $x_0 = -\\frac{b}{2a}$.`,
        `$a = ${a} ${min ? '> 0' : '< 0'}$, поэтому ${min ? 'наименьшее' : 'наибольшее'} значение — в вершине параболы: $x_0 = -\\frac{b}{2a}$.`,
        `$a = ${a} ${min ? '> 0' : '< 0'}$, so the ${min ? 'least' : 'greatest'} value is at the vertex: $x_0 = -\\frac{b}{2a}$.`,
      ),
      S(`$x_0 = \\frac{${a > 0 ? -b : b}}{${Math.abs(2 * a)}}$`),
      T(
        `$x_0 = ${p}$; $y(${p})$ ni hisoblang — javob nuqta emas, qiymat.`,
        `$x_0 = ${p}$; вычислите $y(${p})$ — ответ значение, а не точка.`,
        `$x_0 = ${p}$; compute $y(${p})$ — the answer is the value, not the point.`,
      ),
    ),
    `(lambda f: f.subs(x, solve(f.diff(x), x)[0]))(${quadPy(a, b, c)})`,
  );
}

function simpleIntegral(r: Rng): Draft {
  const a = 3 * r.nz(-2, 3);
  const b = 2 * r.int(-3, 3);
  const c = r.int(-5, 6);
  const lo = r.int(-2, 1);
  const hi = lo + r.int(1, 3);
  const F = (t: number) => (a / 3) * t ** 3 + (b / 2) * t * t + c * t;
  const val = F(hi) - F(lo);
  const f = (t: number) => a * t * t + b * t + c;
  return mcn(
    T(
      `Hisoblang: $\\int_{${lo}}^{${hi}} ${pN(quad(a, b, c))}\\,dx$.`,
      `Вычислите $\\int_{${lo}}^{${hi}} ${pN(quad(a, b, c))}\\,dx$.`,
      `Evaluate $\\int_{${lo}}^{${hi}} ${pN(quad(a, b, c))}\\,dx$.`,
    ),
    val,
    [f(hi) - f(lo), F(hi), F(hi) + F(lo), val + c],
    [
      S(`$F(x) = ${poly([a / 3, 'x^3'], [b / 2, 'x^2'], [c, 'x'])}$`),
      S(`$F(${hi}) - F(${lo}) = ${F(hi)} - ${par(F(lo))} = ${val}$`),
    ],
    H(
      T(
        `$${quad(a, b, c)}$ ning boshlang'ich funksiyasini hadma-had toping ($\\int x^n dx = \\frac{x^{n+1}}{n + 1}$), keyin $F(${hi}) - F(${lo})$.`,
        `Найдите первообразную $${quad(a, b, c)}$ почленно ($\\int x^n dx = \\frac{x^{n+1}}{n + 1}$), затем $F(${hi}) - F(${lo})$.`,
        `Integrate $${quad(a, b, c)}$ term by term ($\\int x^n dx = \\frac{x^{n+1}}{n + 1}$), then take $F(${hi}) - F(${lo})$.`,
      ),
      S(`$F(x) = ${poly([a / 3, 'x^3'], [b / 2, 'x^2'], [c, 'x'])}$`),
      S(`$F(${hi}) = ${F(hi)}$, $F(${lo}) = ${F(lo)}$`),
    ),
    `${quadPy(a, b, c)}.integrate((x, ${lo}, ${hi}))`,
  );
}

function extremumPoint(r: Rng): Draft {
  for (;;) {
    const p = r.int(-4, 3);
    const q = p + 2 * r.int(1, 3);
    const d = r.int(-6, 6);
    const B = (-3 * (p + q)) / 2;
    const Cc = 3 * p * q;
    const askMax = r.int(0, 1) === 0;
    const f = (t: number) => t ** 3 + B * t * t + Cc * t + d;
    if (B === 0 && Cc === 0) continue;
    return mcn(
      T(
        `$f(x) = ${cubic(1, B, Cc, d)}$ funksiyaning ${askMax ? 'maksimum' : 'minimum'} nuqtasini toping.`,
        `Найдите точку ${askMax ? 'максимума' : 'минимума'} функции $f(x) = ${cubic(1, B, Cc, d)}$.`,
        `Find the point of ${askMax ? 'maximum' : 'minimum'} of $f(x) = ${cubic(1, B, Cc, d)}$.`,
      ),
      askMax ? p : q,
      askMax ? [q, f(p), -p, p + q] : [p, f(q), -q, p + q],
      [
        S(`$f'(x) = ${quad(3, 2 * B, Cc)} = 3${xm(p)}${xm(q)}$`),
        T(
          `$f'$ ishorasi: $x < ${p}$ da $+$, $${p} < x < ${q}$ da $-$, $x > ${q}$ da $+$.`,
          `Знаки $f'$: при $x < ${p}$ — $+$, при $${p} < x < ${q}$ — $-$, при $x > ${q}$ — $+$.`,
          `Sign of $f'$: $+$ for $x < ${p}$, $-$ for $${p} < x < ${q}$, $+$ for $x > ${q}$.`,
        ),
        T(
          `$+$ dan $-$ ga o'tish — maksimum ($x = ${p}$), $-$ dan $+$ ga — minimum ($x = ${q}$).`,
          `Смена $+$ на $-$ — максимум ($x = ${p}$), $-$ на $+$ — минимум ($x = ${q}$).`,
          `$+$ to $-$ is a maximum ($x = ${p}$), $-$ to $+$ a minimum ($x = ${q}$).`,
        ),
      ],
      H(
        T(
          `Hosilani nolga tenglang: $f'(x) = ${quad(3, 2 * B, Cc)} = 0$.`,
          `Приравняйте производную к нулю: $f'(x) = ${quad(3, 2 * B, Cc)} = 0$.`,
          `Set the derivative to zero: $f'(x) = ${quad(3, 2 * B, Cc)} = 0$.`,
        ),
        T(
          `Ko'paytuvchilarga ajrating: $f'(x) = 3${xm(p)}${xm(q)}$; ildizlar atrofida ishorani tekshiring.`,
          `Разложите: $f'(x) = 3${xm(p)}${xm(q)}$; проверьте знак около корней.`,
          `Factor: $f'(x) = 3${xm(p)}${xm(q)}$; check the sign around the roots.`,
        ),
        T(
          `$f'$ ishoralari: $+,\\ -,\\ +$ — ${askMax ? `maksimum $+$ dan $-$ ga o'tishda, ya'ni kichik ildizda` : `minimum $-$ dan $+$ ga o'tishda, ya'ni katta ildizda`}.`,
          `Знаки $f'$: $+,\\ -,\\ +$ — ${askMax ? 'максимум при смене $+$ на $-$, т. е. в меньшем корне' : 'минимум при смене $-$ на $+$, т. е. в большем корне'}.`,
          `Signs of $f'$: $+,\\ -,\\ +$ — ${askMax ? 'the maximum is where $+$ turns into $-$, at the smaller root' : 'the minimum is where $-$ turns into $+$, at the larger root'}.`,
        ),
      ),
      `${askMax ? 'Min' : 'Max'}(*solve(${cubicPy(1, B, Cc, d)}.diff(x), x))`,
    );
  }
}

function segmentMax(r: Rng): Draft {
  const m = r.int(1, 3);
  const c = r.int(-6, 6);
  const A = r.int(-4, 0);
  const B = r.int(1, 4);
  const askMax = r.int(0, 1) === 0;
  const f = (t: number) => t ** 3 - 3 * m * m * t + c;
  const pts = [A, B, ...[-m, m].filter((t) => t > A && t < B)];
  const vals = pts.map(f);
  const ans = askMax ? Math.max(...vals) : Math.min(...vals);
  const fx = cubic(1, 0, -3 * m * m, c);
  return mcn(
    T(
      `$f(x) = ${fx}$ funksiyaning $[${A}; ${B}]$ kesmadagi eng ${askMax ? 'katta' : 'kichik'} qiymatini toping.`,
      `Найдите ${askMax ? 'наибольшее' : 'наименьшее'} значение функции $f(x) = ${fx}$ на отрезке $[${A}; ${B}]$.`,
      `Find the ${askMax ? 'greatest' : 'least'} value of $f(x) = ${fx}$ on $[${A}, ${B}]$.`,
    ),
    ans,
    [f(A), f(B), askMax ? Math.min(...vals) : Math.max(...vals), f(m), f(-m)],
    [
      S(`$f'(x) = 3x^2 - ${3 * m * m} = 0 \\Rightarrow x = \\pm ${m}$`),
      T(
        `Kesmaga tegishli nuqtalar: $${pts.join(';\\ ')}$.`,
        `Точки на отрезке: $${pts.join(';\\ ')}$.`,
        `Points on the segment: $${pts.join(',\\ ')}$.`,
      ),
      S(pts.map((t, i) => `$f(${t}) = ${vals[i]}$`).join(', ')),
      T(
        `Eng ${askMax ? 'kattasi' : 'kichigi'}: $${ans}$.`,
        `${askMax ? 'Наибольшее' : 'Наименьшее'}: $${ans}$.`,
        `The ${askMax ? 'greatest' : 'least'} is $${ans}$.`,
      ),
    ],
    H(
      T(
        `Kritik nuqtalar: $f'(x) = 3(x^2 - ${m * m}) = 0$; eng ${askMax ? 'katta' : 'kichik'} qiymat ularda yoki $[${A}; ${B}]$ uchlarida bo'ladi.`,
        `Критические точки: $f'(x) = 3(x^2 - ${m * m}) = 0$; ${askMax ? 'наибольшее' : 'наименьшее'} значение — в них или на концах $[${A}; ${B}]$.`,
        `Critical points: $f'(x) = 3(x^2 - ${m * m}) = 0$; the ${askMax ? 'greatest' : 'least'} value is at one of them or at an end of $[${A}, ${B}]$.`,
      ),
      TL(
        (l) =>
          `$x = \\pm ${m}$; ${l === 'uz' ? 'tekshiriladigan nuqtalar' : l === 'ru' ? 'проверяемые точки' : 'the points to check are'}: $${pts.join(l === 'en' ? ',\\ ' : ';\\ ')}$.`,
      ),
      S(`$f(${A}) = ${f(A)}$, $f(${B}) = ${f(B)}$`),
    ),
    `(lambda f: ${askMax ? 'Max' : 'Min'}(*[f.subs(x, v) for v in [${A}, ${B}] + [w for w in solve(f.diff(x), x) if w > ${A} and w < ${B}]]))(${cubicPy(1, 0, -3 * m * m, c)})`,
  );
}

function tangentLine(r: Rng): Draft {
  const a = r.nz(-3, 3);
  const b = r.int(-6, 6);
  const c = r.int(-8, 8);
  const x0 = r.nz(-3, 4);
  const y0 = a * x0 * x0 + b * x0 + c;
  const k = 2 * a * x0 + b;
  const m = y0 - k * x0;
  return mcn(
    T(
      `$y = ${quad(a, b, c)}$ funksiya grafigiga $x_0 = ${x0}$ nuqtada urinma $y = kx + m$ o'tkazilgan. $m$ ni toping.`,
      `К графику $y = ${quad(a, b, c)}$ в точке $x_0 = ${x0}$ проведена касательная $y = kx + m$. Найдите $m$.`,
      `The tangent $y = kx + m$ to $y = ${quad(a, b, c)}$ is drawn at $x_0 = ${x0}$. Find $m$.`,
    ),
    m,
    [y0, k, y0 + k * x0, m + k],
    [
      S(
        `$y_0 = y(${x0}) = ${y0},\\quad k = y'(${x0}) = ${2 * a}\\cdot ${par(x0)} + ${par(b)} = ${k}$`,
      ),
      S(
        `$y = y_0 + k(x - x_0) = ${y0} + ${par(k)}${xm(x0)} \\Rightarrow m = ${y0} - ${par(k)}\\cdot ${par(x0)} = ${m}$`,
      ),
    ],
    H(
      S(`$y = f(${x0}) + f'(${x0})(x - ${pN(x0)})$`),
      T(
        `$f'(x) = ${poly([2 * a, 'x'], [b, ''])}$; $m$ — $x = 0$ dagi qiymat: $m = f(${x0}) - ${pN(x0)}\\cdot f'(${x0})$.`,
        `$f'(x) = ${poly([2 * a, 'x'], [b, ''])}$; $m$ — значение при $x = 0$: $m = f(${x0}) - ${pN(x0)}\\cdot f'(${x0})$.`,
        `$f'(x) = ${poly([2 * a, 'x'], [b, ''])}$; $m$ is the value at $x = 0$: $m = f(${x0}) - ${pN(x0)}\\cdot f'(${x0})$.`,
      ),
      S(`$f(${x0}) = ${y0}$, $f'(${x0}) = ${k}$`),
    ),
    `(lambda f, k: f.subs(x, ${x0}) - k*${pN(x0)})(${quadPy(a, b, c)}, ${quadPy(a, b, c)}.diff(x).subs(x, ${x0}))`,
  );
}

function decreasingCount(r: Rng): Draft {
  const p = r.int(-5, 3);
  const q = p + 2 * r.int(1, 4);
  const B = (-3 * (p + q)) / 2;
  const Cc = 3 * p * q;
  const d = r.int(-5, 5);
  const inc = r.int(0, 2) === 0;
  // decreasing on [p, q]
  if (inc) {
    const neg = cubic(-1, -B, -Cc, d);
    return mcn(
      T(
        `$f(x) = ${neg}$ funksiya o'sadigan oraliqda nechta butun son bor?`,
        `Сколько целых чисел содержит промежуток возрастания функции $f(x) = ${neg}$?`,
        `How many integers lie in the interval where $f(x) = ${neg}$ is increasing?`,
      ),
      q - p + 1,
      [q - p, q - p - 1, q - p + 2, p + q],
      [
        S(`$f'(x) = ${quad(-3, -2 * B, -Cc)} = -3${xm(p)}${xm(q)}$`),
        T(
          `$f'(x) \\ge 0 \\iff ${p} \\le x \\le ${q}$ — funksiya $[${p}; ${q}]$ da o'sadi.`,
          `$f'(x) \\ge 0 \\iff ${p} \\le x \\le ${q}$ — функция возрастает на $[${p}; ${q}]$.`,
          `$f'(x) \\ge 0 \\iff ${p} \\le x \\le ${q}$ — the function increases on $[${p}, ${q}]$.`,
        ),
        T(
          `Butun sonlar: $${p}, \\dots, ${q}$ — $${q - p + 1}$ ta.`,
          `Целые: $${p}, \\dots, ${q}$ — $${q - p + 1}$ шт.`,
          `Integers: $${p}, \\dots, ${q}$ — $${q - p + 1}$ of them.`,
        ),
      ],
      H(
        T(
          `Funksiya $f'(x) \\ge 0$ bo'lgan joyda o'sadi: $f'(x) = ${quad(-3, -2 * B, -Cc)}$.`,
          `Функция возрастает там, где $f'(x) \\ge 0$: $f'(x) = ${quad(-3, -2 * B, -Cc)}$.`,
          `The function increases where $f'(x) \\ge 0$: $f'(x) = ${quad(-3, -2 * B, -Cc)}$.`,
        ),
        T(
          `$f'(x) = -3${xm(p)}${xm(q)} \\ge 0$ — bosh koeffitsiyent manfiy, demak ildizlar orasida.`,
          `$f'(x) = -3${xm(p)}${xm(q)} \\ge 0$ — старший коэффициент отрицателен, значит, между корнями.`,
          `$f'(x) = -3${xm(p)}${xm(q)} \\ge 0$ — the leading coefficient is negative, so between the roots.`,
        ),
        T(
          `O'sish oralig'i $[${p}; ${q}]$ — undagi butun sonlarni sanang.`,
          `Промежуток возрастания $[${p}; ${q}]$ — сосчитайте целые числа в нём.`,
          `The increasing interval is $[${p}, ${q}]$ — count the integers in it.`,
        ),
      ),
      `[1 for v in ${pyRange(p - 3, q + 3)} if ${cubicPy(-1, -B, -Cc, d)}.diff(x).subs(x, v) >= 0].count(1)`,
      { pos: true },
    );
  }
  const fx = cubic(1, B, Cc, d);
  return mcn(
    T(
      `$f(x) = ${fx}$ funksiya kamayadigan oraliqda nechta butun son bor?`,
      `Сколько целых чисел содержит промежуток убывания функции $f(x) = ${fx}$?`,
      `How many integers lie in the interval where $f(x) = ${fx}$ is decreasing?`,
    ),
    q - p + 1,
    [q - p, q - p - 1, q - p + 2, p + q],
    [
      S(`$f'(x) = ${quad(3, 2 * B, Cc)} = 3${xm(p)}${xm(q)}$`),
      T(
        `$f'(x) \\le 0 \\iff ${p} \\le x \\le ${q}$ — funksiya $[${p}; ${q}]$ da kamayadi.`,
        `$f'(x) \\le 0 \\iff ${p} \\le x \\le ${q}$ — функция убывает на $[${p}; ${q}]$.`,
        `$f'(x) \\le 0 \\iff ${p} \\le x \\le ${q}$ — the function decreases on $[${p}, ${q}]$.`,
      ),
      T(
        `Butun sonlar: $${p}, \\dots, ${q}$ — $${q - p + 1}$ ta.`,
        `Целые: $${p}, \\dots, ${q}$ — $${q - p + 1}$ шт.`,
        `Integers: $${p}, \\dots, ${q}$ — $${q - p + 1}$ of them.`,
      ),
    ],
    H(
      T(
        `Funksiya $f'(x) \\le 0$ bo'lgan joyda kamayadi: $f'(x) = ${quad(3, 2 * B, Cc)}$.`,
        `Функция убывает там, где $f'(x) \\le 0$: $f'(x) = ${quad(3, 2 * B, Cc)}$.`,
        `The function decreases where $f'(x) \\le 0$: $f'(x) = ${quad(3, 2 * B, Cc)}$.`,
      ),
      T(
        `$f'(x) = 3${xm(p)}${xm(q)} \\le 0$ — ildizlar orasida.`,
        `$f'(x) = 3${xm(p)}${xm(q)} \\le 0$ — между корнями.`,
        `$f'(x) = 3${xm(p)}${xm(q)} \\le 0$ — between the roots.`,
      ),
      T(
        `Kamayish oralig'i $[${p}; ${q}]$ — undagi butun sonlarni sanang.`,
        `Промежуток убывания $[${p}; ${q}]$ — сосчитайте целые числа в нём.`,
        `The decreasing interval is $[${p}, ${q}]$ — count the integers in it.`,
      ),
    ),
    `[1 for v in ${pyRange(p - 3, q + 3)} if ${cubicPy(1, B, Cc, d)}.diff(x).subs(x, v) <= 0].count(1)`,
    { pos: true },
  );
}

function areaParabola(r: Rng): Draft {
  const line = r.int(0, 1) === 0;
  if (line) {
    const k = r.int(1, 6);
    return mcf(
      T(
        `$y = x^2$ va $y = ${cv(k === 1 ? '' : k, 'x')}$ chiziqlar bilan chegaralangan figuraning yuzini toping.`,
        `Найдите площадь фигуры, ограниченной линиями $y = x^2$ и $y = ${cv(k === 1 ? '' : k, 'x')}$.`,
        `Find the area bounded by $y = x^2$ and $y = ${cv(k === 1 ? '' : k, 'x')}$.`,
      ),
      [k ** 3, 6],
      [
        [k ** 3, 3],
        [k ** 3, 2],
        [k * k, 2],
      ],
      [
        S(`$x^2 = ${cv(k, 'x')} \\Rightarrow x = 0,\\ x = ${k}$`),
        S(
          `$S = \\int_0^{${k}} (${cv(k, 'x')} - x^2)\\,dx = \\left(\\frac{${cv(k, 'x')}^2}{2} - \\frac{x^3}{3}\\right)\\Big|_0^{${k}} = \\frac{${k ** 3}}{2} - \\frac{${k ** 3}}{3} = ${frac(k ** 3, 6)}$`,
        ),
      ],
      H(
        T(
          `Chegaralar — kesishish nuqtalari: $x^2 = ${cv(k, 'x')}$.`,
          `Пределы — точки пересечения: $x^2 = ${cv(k, 'x')}$.`,
          `The limits are the intersection points: $x^2 = ${cv(k, 'x')}$.`,
        ),
        T(
          `$x = 0$ va $x = ${k}$; oraliqda $y = ${cv(k, 'x')}$ yuqorida: $S = \\int_0^{${k}} (${cv(k, 'x')} - x^2)\\,dx$.`,
          `$x = 0$ и $x = ${k}$; на промежутке выше прямая $y = ${cv(k, 'x')}$: $S = \\int_0^{${k}} (${cv(k, 'x')} - x^2)\\,dx$.`,
          `$x = 0$ and $x = ${k}$; between them $y = ${cv(k, 'x')}$ is on top: $S = \\int_0^{${k}} (${cv(k, 'x')} - x^2)\\,dx$.`,
        ),
        S(`$S = \\frac{${k ** 3}}{2} - \\frac{${k ** 3}}{3}$`),
      ),
      `(${k}*x - x**2).integrate((x, 0, ${k}))`,
    );
  }
  const m = r.int(1, 4);
  return mcf(
    T(
      `$y = ${m * m} - x^2$ parabola va $Ox$ o'qi bilan chegaralangan figuraning yuzini toping.`,
      `Найдите площадь фигуры, ограниченной параболой $y = ${m * m} - x^2$ и осью $Ox$.`,
      `Find the area bounded by the parabola $y = ${m * m} - x^2$ and the $x$-axis.`,
    ),
    [4 * m ** 3, 3],
    [
      [2 * m ** 3, 3],
      [2 * m ** 3, 1],
      [4 * m ** 3, 1],
    ],
    [
      S(`$${m * m} - x^2 = 0 \\Rightarrow x = \\pm ${m}$`),
      S(
        `$S = \\int_{-${m}}^{${m}} (${m * m} - x^2)\\,dx = 2\\left(${m ** 3} - \\frac{${m ** 3}}{3}\\right) = ${frac(4 * m ** 3, 3)}$`,
      ),
    ],
    H(
      T(
        `Chegaralar — parabolaning $Ox$ bilan kesishish nuqtalari: $${m * m} - x^2 = 0$.`,
        `Пределы — точки пересечения параболы с $Ox$: $${m * m} - x^2 = 0$.`,
        `The limits are where the parabola meets the $x$-axis: $${m * m} - x^2 = 0$.`,
      ),
      T(
        `$x = \\pm ${m}$; simmetriya bo'yicha $S = 2\\int_0^{${m}} (${m * m} - x^2)\\,dx$.`,
        `$x = \\pm ${m}$; по симметрии $S = 2\\int_0^{${m}} (${m * m} - x^2)\\,dx$.`,
        `$x = \\pm ${m}$; by symmetry $S = 2\\int_0^{${m}} (${m * m} - x^2)\\,dx$.`,
      ),
      S(`$S = 2\\left(${m ** 3} - \\frac{${m ** 3}}{3}\\right)$`),
    ),
    `(${m * m} - x**2).integrate((x, -${m}, ${m}))`,
  );
}

function paramExtremum(r: Rng): Draft {
  for (;;) {
    const p = r.nz(-3, 3);
    const a = r.int(-6, 6);
    const c = -3 * p * p - 2 * a * p;
    if (c === 0 || c / (3 * p) === p) continue;
    const fx = poly([1, 'x^3'], [1, 'ax^2'], [c, 'x']);
    return mcn(
      T(
        `$f(x) = ${fx}$ funksiya $x = ${p}$ nuqtada ekstremumga ega. $a$ ni toping.`,
        `Функция $f(x) = ${fx}$ имеет экстремум в точке $x = ${p}$. Найдите $a$.`,
        `The function $f(x) = ${fx}$ has an extremum at $x = ${p}$. Find $a$.`,
      ),
      a,
      [-a, a + 1, (-3 * p * p + c) / (2 * p), a - 1],
      [
        S(`$f'(x) = 3x^2 + 2ax ${c < 0 ? '-' : '+'} ${Math.abs(c)}$`),
        S(
          `$f'(${p}) = ${3 * p * p} ${2 * p < 0 ? '-' : '+'} ${cv(Math.abs(2 * p), 'a')} ${c < 0 ? '-' : '+'} ${Math.abs(c)} = 0 \\Rightarrow a = ${a}$`,
        ),
        T(
          `Tekshiruv: $f'(x) = 3${xm(p)}${xm(c / (3 * p))}$ — $x = ${p}$ da ishora almashadi, ekstremum bor.`,
          `Проверка: $f'(x) = 3${xm(p)}${xm(c / (3 * p))}$ — в $x = ${p}$ знак меняется, экстремум есть.`,
          `Check: $f'(x) = 3${xm(p)}${xm(c / (3 * p))}$ — the sign changes at $x = ${p}$, so it is an extremum.`,
        ),
      ],
      H(
        T(
          'Ekstremum nuqtasida hosila nolga teng.',
          'В точке экстремума производная равна нулю.',
          'At an extremum the derivative is zero.',
        ),
        S(`$f'(${p}) = 0$`),
        T(
          'Chiziqli tenglamani yeching.',
          'Решите линейное уравнение.',
          'Solve the linear equation.',
        ),
      ),
      `solve((x**3 + t*x**2 ${sN(c)}*x).diff(x).subs(x, ${p}), t)[0]`,
    );
  }
}

function areaBetween(r: Rng): Draft {
  const r1 = r.int(-4, 2);
  const r2 = r1 + r.int(1, 5);
  const k = r1 + r2;
  const m = -r1 * r2;
  const line = poly([k, 'x'], [m, '']);
  const L = r2 - r1;
  return mcf(
    T(
      `$y = x^2$ parabola va $y = ${line}$ to'g'ri chiziq bilan chegaralangan figuraning yuzini toping.`,
      `Найдите площадь фигуры, ограниченной параболой $y = x^2$ и прямой $y = ${line}$.`,
      `Find the area bounded by the parabola $y = x^2$ and the line $y = ${line}$.`,
    ),
    [L ** 3, 6],
    [
      [L ** 3, 3],
      [L ** 3, 2],
      [L * L, 2],
    ],
    [
      S(
        `$x^2 = ${line} \\Rightarrow ${quad(1, -k, -m)} = 0 \\Rightarrow x_1 = ${r1},\\ x_2 = ${r2}$`,
      ),
      S(`$S = \\int_{${r1}}^{${r2}} (${line} - x^2)\\,dx$`),
      T(
        `Tezkor formula: $S = \\frac{(x_2 - x_1)^3}{6} = \\frac{${L}^3}{6} = ${frac(L ** 3, 6)}$.`,
        `Быстрая формула: $S = \\frac{(x_2 - x_1)^3}{6} = \\frac{${L}^3}{6} = ${frac(L ** 3, 6)}$.`,
        `Shortcut: $S = \\frac{(x_2 - x_1)^3}{6} = \\frac{${L}^3}{6} = ${frac(L ** 3, 6)}$.`,
      ),
    ],
    H(
      T(
        `Kesishish nuqtalari: $x^2 = ${line}$, ya'ni $${quad(1, -k, -m)} = 0$.`,
        `Точки пересечения: $x^2 = ${line}$, т. е. $${quad(1, -k, -m)} = 0$.`,
        `Intersection points: $x^2 = ${line}$, i.e. $${quad(1, -k, -m)} = 0$.`,
      ),
      T(
        `$x_1 = ${r1}$, $x_2 = ${r2}$; oraliqda to'g'ri chiziq yuqorida: $S = \\int_{${r1}}^{${r2}} (${line} - x^2)\\,dx$.`,
        `$x_1 = ${r1}$, $x_2 = ${r2}$; на промежутке прямая выше: $S = \\int_{${r1}}^{${r2}} (${line} - x^2)\\,dx$.`,
        `$x_1 = ${r1}$, $x_2 = ${r2}$; the line is on top: $S = \\int_{${r1}}^{${r2}} (${line} - x^2)\\,dx$.`,
      ),
      S(`$S = \\frac{(x_2 - x_1)^3}{6} = \\frac{${L}^3}{6}$`),
    ),
    `(${pN(k)}*x ${sN(m)} - x**2).integrate((x, ${r1}, ${r2}))`,
  );
}

function antiderivative(r: Rng): Draft {
  const a = r.int(-2, 3);
  const b = r.int(-4, 4);
  const c = r.int(-6, 6);
  if (a === 0 && b === 0) return antiderivative(r);
  const x0 = r.int(-2, 2);
  const y0 = r.int(-8, 8);
  const x1 = x0 + r.nz(-3, 3);
  const f = quad(3 * a, 2 * b, c);
  const F = (t: number) => a * t ** 3 + b * t * t + c * t;
  const K = y0 - F(x0);
  const ans = F(x1) + K;
  return mcn(
    T(
      `$f(x) = ${f}$ funksiyaning grafigi $M(${x0}; ${y0})$ nuqtadan o'tuvchi boshlang'ich funksiyasi $F(x)$ uchun $F(${x1})$ ni toping.`,
      `Для первообразной $F(x)$ функции $f(x) = ${f}$, график которой проходит через точку $M(${x0}; ${y0})$, найдите $F(${x1})$.`,
      `$F(x)$ is the antiderivative of $f(x) = ${f}$ whose graph passes through $M(${x0}, ${y0})$. Find $F(${x1})$.`,
    ),
    ans,
    [F(x1), ans - y0, F(x1) - K, 3 * a * x1 * x1 + 2 * b * x1 + c],
    [
      S(`$F(x) = ${poly([a, 'x^3'], [b, 'x^2'], [c, 'x'])} + C$`),
      S(`$F(${x0}) = ${F(x0)} + C = ${y0} \\Rightarrow C = ${K}$`),
      S(`$F(${x1}) = ${F(x1)} + ${par(K)} = ${ans}$`),
    ],
    H(
      T(
        "Umumiy boshlang'ich funksiyani $+C$ bilan yozing.",
        'Запишите общую первообразную с $+C$.',
        'Write the general antiderivative with $+C$.',
      ),
      T(
        'Nuqta koordinatalari orqali $C$ ni toping.',
        'Найдите $C$ по координатам точки.',
        'Find $C$ from the point.',
      ),
      S(`$F(${x1})$`),
    ),
    `(lambda F: F.subs(x, ${x1}) - F.subs(x, ${x0}) ${sN(y0)})(${quadPy(3 * a, 2 * b, c)}.integrate(x))`,
  );
}

function optimize(r: Rng): Draft {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const P = 4 * r.int(3, 30);
    const ans = (P / 4) ** 2;
    return mcn(
      T(
        `Perimetri $${P}$ m bo'lgan to'g'ri to'rtburchaklar ichida eng katta yuzli to'rtburchakning yuzini toping (m²).`,
        `Среди прямоугольников с периметром $${P}$ м найдите наибольшую площадь (м²).`,
        `Among rectangles with perimeter $${P}$ m, find the greatest possible area (m²).`,
      ),
      ans,
      [(P / 2) ** 2, (P / 4) * (P / 4 + 1), (P * P) / 8, ans / 2],
      [
        S(`$x + y = ${P / 2},\\quad S(x) = x(${P / 2} - x)$`),
        S(`$S'(x) = ${P / 2} - 2x = 0 \\Rightarrow x = ${P / 4}$`),
        S(`$S_{\\max} = ${P / 4}^2 = ${ans}$`),
      ],
      H(
        T(
          `Bir tomon $x$ bo'lsa, ikkinchisi $${P / 2} - x$ (perimetrning yarmi minus $x$).`,
          `Если одна сторона $x$, то другая $${P / 2} - x$ (полупериметр минус $x$).`,
          `If one side is $x$, the other is $${P / 2} - x$ (half the perimeter minus $x$).`,
        ),
        S(`$S(x) = x(${P / 2} - x)$, $S'(x) = ${P / 2} - 2x$`),
        T(
          `$S'(x) = 0$ da $x = ${P / 4}$ — tomoni $${P / 4}$ bo'lgan kvadrat.`,
          `$S'(x) = 0$ при $x = ${P / 4}$ — квадрат со стороной $${P / 4}$.`,
          `$S'(x) = 0$ at $x = ${P / 4}$ — a square with side $${P / 4}$.`,
        ),
      ),
      `(lambda f: f.subs(x, solve(f.diff(x), x)[0]))(x*(${P / 2} - x))`,
      { pos: true },
    );
  }
  if (kind === 1) {
    const L = 4 * r.int(5, 40);
    const ans = (L * L) / 8;
    return mcn(
      T(
        `Daryo bo'yidagi to'g'ri to'rtburchak shaklidagi maydonni uch tomondan (daryo tomoni to'silmaydi) $${L}$ m to'siq bilan o'rash kerak. Maydonning eng katta yuzi qancha (m²)?`,
        `Прямоугольный участок у реки огораживают с трёх сторон (вдоль реки забора нет) забором длиной $${L}$ м. Какова наибольшая площадь участка (м²)?`,
        `A rectangular plot by a river is fenced on three sides (none along the river) with $${L}$ m of fence. What is the greatest possible area (m²)?`,
      ),
      ans,
      [(L / 4) ** 2, (L / 3) ** 2, (L * L) / 4, ans / 2],
      [
        T(
          `Daryoga perpendikulyar tomonlar $x$, parallel tomon $${L} - 2x$: $S(x) = x(${L} - 2x)$.`,
          `Стороны, перпендикулярные реке, — $x$, параллельная — $${L} - 2x$: $S(x) = x(${L} - 2x)$.`,
          `Sides perpendicular to the river are $x$, the parallel side $${L} - 2x$: $S(x) = x(${L} - 2x)$.`,
        ),
        S(`$S'(x) = ${L} - 4x = 0 \\Rightarrow x = ${L / 4}$`),
        S(`$S_{\\max} = ${L / 4}\\cdot ${L / 2} = ${ans}$`),
      ],
      H(
        T(
          'Uchta tomon uzunliklarini yozing.',
          'Запишите длины трёх сторон.',
          'Write the three side lengths.',
        ),
        S(`$S(x) = x(${L} - 2x)$`),
        S(`$S'(x) = 0$`),
      ),
      `(lambda f: f.subs(x, solve(f.diff(x), x)[0]))(x*(${L} - 2*x))`,
      { pos: true },
    );
  }
  const Sm = 3 * r.int(1, 6);
  const ans = (4 * Sm ** 3) / 27;
  return mcn(
    T(
      `$x + y = ${Sm}$, $x > 0$, $y > 0$. $xy^2$ ko'paytmaning eng katta qiymatini toping.`,
      `$x + y = ${Sm}$, $x > 0$, $y > 0$. Найдите наибольшее значение произведения $xy^2$.`,
      `$x + y = ${Sm}$ with $x > 0$, $y > 0$. Find the greatest value of $xy^2$.`,
    ),
    ans,
    [(Sm / 2) ** 3, Sm ** 3 / 9, (Sm / 3) ** 3, ans / 2],
    [
      S(`$f(y) = (${Sm} - y)y^2 = ${cv(Sm, 'y')}^2 - y^3$`),
      S(`$f'(y) = ${cv(2 * Sm, 'y')} - 3y^2 = 0 \\Rightarrow y = ${(2 * Sm) / 3}$`),
      S(`$f\\left(${(2 * Sm) / 3}\\right) = ${Sm / 3}\\cdot ${((2 * Sm) / 3) ** 2} = ${ans}$`),
    ],
    H(
      T('$x$ ni $y$ orqali ifodalang.', 'Выразите $x$ через $y$.', 'Express $x$ via $y$.'),
      S(`$f(y) = (${Sm} - y)y^2$`),
      S(`$f'(y) = 0$`),
    ),
    `Max(*[(x*(${Sm} - x)**2).subs(x, v) for v in solve((x*(${Sm} - x)**2).diff(x), x)])`,
    { pos: true },
  );
}

function monotoneParam(r: Rng): Draft {
  const b = r.nz(-6, 6);
  const ans = Math.ceil((b * b) / 3);
  const fx = poly([1, 'x^3'], [b, 'x^2'], [1, 'cx']);
  return mcn(
    T(
      `$c$ ning qanday eng kichik butun qiymatida $f(x) = ${fx}$ funksiya butun son o'qida o'suvchi bo'ladi?`,
      `При каком наименьшем целом значении $c$ функция $f(x) = ${fx}$ возрастает на всей числовой прямой?`,
      `For which least integer $c$ is $f(x) = ${fx}$ increasing on the whole real line?`,
    ),
    ans,
    [ans - 1, b * b, ans + 1, 3 * b * b],
    [
      S(`$f'(x) = 3x^2 ${b < 0 ? '-' : '+'} ${cv(Math.abs(2 * b), 'x')} + c \\ge 0$`),
      T(
        `Kvadrat uchhad doim manfiy emas $\\iff D \\le 0$: $\\frac{D}{4} = ${b * b} - 3c \\le 0 \\Rightarrow c \\ge ${frac(b * b, 3)}$.`,
        `Квадратный трёхчлен неотрицателен всюду $\\iff D \\le 0$: $\\frac{D}{4} = ${b * b} - 3c \\le 0 \\Rightarrow c \\ge ${frac(b * b, 3)}$.`,
        `A quadratic is non-negative everywhere $\\iff D \\le 0$: $\\frac{D}{4} = ${b * b} - 3c \\le 0 \\Rightarrow c \\ge ${frac(b * b, 3)}$.`,
      ),
      T(
        `Eng kichik butun qiymat: $c = ${ans}$.`,
        `Наименьшее целое значение: $c = ${ans}$.`,
        `The least integer value: $c = ${ans}$.`,
      ),
    ],
    H(
      T(
        `Barcha $x$ uchun $f'(x) = 3x^2 ${b < 0 ? '-' : '+'} ${cv(Math.abs(2 * b), 'x')} + c \\ge 0$ bo'lishi kerak.`,
        `Нужно $f'(x) = 3x^2 ${b < 0 ? '-' : '+'} ${cv(Math.abs(2 * b), 'x')} + c \\ge 0$ при всех $x$.`,
        `We need $f'(x) = 3x^2 ${b < 0 ? '-' : '+'} ${cv(Math.abs(2 * b), 'x')} + c \\ge 0$ for all $x$.`,
      ),
      T(
        `Bosh koeffitsiyent $3 > 0$, shuning uchun $D \\le 0$ kerak: $\\frac{D}{4} = ${pN(b)}^2 - 3c$.`,
        `Старший коэффициент $3 > 0$, поэтому нужно $D \\le 0$: $\\frac{D}{4} = ${pN(b)}^2 - 3c$.`,
        `The leading coefficient $3 > 0$, so we need $D \\le 0$: $\\frac{D}{4} = ${pN(b)}^2 - 3c$.`,
      ),
      S(`$${b * b} - 3c \\le 0 \\Rightarrow c \\ge ${frac(b * b, 3)}$`),
    ),
    `Min(*[v for v in ${pyRange(0, b * b + 2)} if (2*${b})**2 - 12*v <= 0])`,
  );
}

const msFunctions: SkillDef = {
  id: 'ms-functions-derivative',
  title: T(
    'Funksiya va hosila: soha, ekstremum, urinma, yuza',
    'Функции и производная: область, экстремум, касательная, площадь',
    'Functions and derivative: domain, extremum, tangent, area',
  ),
  theory: T(
    "Aniqlanish sohasi: ildiz ostidagi ifoda $\\ge 0$, logarifm argumenti $> 0$, maxraj $\\ne 0$. Hosila: $(x^n)' = nx^{n-1}$, $(C)' = 0$, $(u + v)' = u' + v'$. Geometrik ma'no: $f'(x_0)$ — urinma burchak koeffitsiyenti; urinma tenglamasi $y = f(x_0) + f'(x_0)(x - x_0)$; parallel to'g'ri chiziqlarda $k$ lar teng. Monotonlik: $f' > 0$ — o'sadi, $f' < 0$ — kamayadi; $f'$ ishorasi $+$ dan $-$ ga o'tsa — maksimum, $-$ dan $+$ ga — minimum. Kesmadagi eng katta/kichik qiymat: kritik nuqtalar (kesma ichidagi) va uchlardagi qiymatlarni solishtiramiz. Parabola $y = ax^2 + bx + c$ uchi: $x_0 = -\\frac{b}{2a}$. Integral: $\\int_a^b f(x)dx = F(b) - F(a)$; ikki chiziq orasidagi yuz $\\int (\\text{yuqori} - \\text{past})dx$; $y = x^2$ va to'g'ri chiziq orasidagi yuz $\\frac{(x_2 - x_1)^3}{6}$. Misol: $f(x) = x^3 - 3x$ uchun $f' = 3(x - 1)(x + 1)$, maksimum $x = -1$ da, minimum $x = 1$ da. Tipik xatolar: $f(x_0)$ va $f'(x_0)$ ni adashtirish, kesmadan tashqaridagi kritik nuqtani olish, nuqta o'rniga qiymatni (yoki aksincha) yozish.",
    "Область определения: подкоренное выражение $\\ge 0$, аргумент логарифма $> 0$, знаменатель $\\ne 0$. Производная: $(x^n)' = nx^{n-1}$, $(C)' = 0$, $(u + v)' = u' + v'$. Геометрический смысл: $f'(x_0)$ — угловой коэффициент касательной; уравнение касательной $y = f(x_0) + f'(x_0)(x - x_0)$; у параллельных прямых $k$ равны. Монотонность: $f' > 0$ — возрастает, $f' < 0$ — убывает; смена знака $f'$ с $+$ на $-$ — максимум, с $-$ на $+$ — минимум. Наибольшее/наименьшее значение на отрезке: сравниваем значения в критических точках внутри отрезка и на концах. Вершина параболы $y = ax^2 + bx + c$: $x_0 = -\\frac{b}{2a}$. Интеграл: $\\int_a^b f(x)dx = F(b) - F(a)$; площадь между линиями $\\int (\\text{верхняя} - \\text{нижняя})dx$; площадь между $y = x^2$ и прямой равна $\\frac{(x_2 - x_1)^3}{6}$. Пример: для $f(x) = x^3 - 3x$ имеем $f' = 3(x - 1)(x + 1)$, максимум при $x = -1$, минимум при $x = 1$. Типичные ошибки: путать $f(x_0)$ и $f'(x_0)$, брать критическую точку вне отрезка, писать значение вместо точки (или наоборот).",
    "Domain: a radicand is $\\ge 0$, a log argument $> 0$, a denominator $\\ne 0$. Derivative: $(x^n)' = nx^{n-1}$, $(C)' = 0$, $(u + v)' = u' + v'$. Geometric meaning: $f'(x_0)$ is the slope of the tangent; the tangent line is $y = f(x_0) + f'(x_0)(x - x_0)$; parallel lines have equal slopes. Monotonicity: $f' > 0$ increasing, $f' < 0$ decreasing; a sign change of $f'$ from $+$ to $-$ is a maximum, from $-$ to $+$ a minimum. Greatest/least value on a segment: compare the values at the critical points inside the segment and at the endpoints. Vertex of $y = ax^2 + bx + c$: $x_0 = -\\frac{b}{2a}$. Integral: $\\int_a^b f(x)dx = F(b) - F(a)$; the area between curves is $\\int (\\text{upper} - \\text{lower})dx$; the area between $y = x^2$ and a line is $\\frac{(x_2 - x_1)^3}{6}$. Example: for $f(x) = x^3 - 3x$, $f' = 3(x - 1)(x + 1)$, a maximum at $x = -1$ and a minimum at $x = 1$. Typical mistakes: confusing $f(x_0)$ with $f'(x_0)$, using a critical point outside the segment, writing the value instead of the point (or vice versa).",
  ),
  perLevel: BANK,
  templates: {
    easy: kinds(domainCount, derivValue, parallelTangent, parabolaExt, simpleIntegral),
    medium: kinds(extremumPoint, segmentMax, tangentLine, decreasingCount, areaParabola),
    hard: kinds(paramExtremum, areaBetween, antiderivative, optimize, monotoneParam),
  },
};

// ───────────────────────────── 8. Open part: numeric answers ─────────────────────────────

function powers(r: Rng): Draft {
  for (;;) {
    const a = r.pick([2, 3]);
    const m = r.int(2, 9);
    const n = r.int(1, 5);
    const k = r.int(1, 4);
    const e = m + 2 * n - 3 * k;
    if (e < 0 || e > (a === 2 ? 10 : 6)) continue;
    const A2 = a * a;
    const A3 = a ** 3;
    const ans = a ** e;
    return num(
      T(
        `Hisoblang: $\\frac{${a}^{${m}}\\cdot ${A2}^{${n}}}{${A3}^{${k}}}$.`,
        `Вычислите $\\frac{${a}^{${m}}\\cdot ${A2}^{${n}}}{${A3}^{${k}}}$.`,
        `Evaluate $\\frac{${a}^{${m}}\\cdot ${A2}^{${n}}}{${A3}^{${k}}}$.`,
      ),
      ans,
      [
        S(`$${A2}^{${n}} = ${a}^{${2 * n}},\\quad ${A3}^{${k}} = ${a}^{${3 * k}}$`),
        S(`$${a}^{${m} + ${2 * n} - ${3 * k}} = ${a}^{${e}} = ${ans}$`),
      ],
      H(
        T(
          `Hammasini $${a}$ asosga keltiring: $${A2} = ${a}^2$, $${A3} = ${a}^3$.`,
          `Приведите всё к основанию $${a}$: $${A2} = ${a}^2$, $${A3} = ${a}^3$.`,
          `Write everything with base $${a}$: $${A2} = ${a}^2$, $${A3} = ${a}^3$.`,
        ),
        S(`$${A2}^{${n}} = ${a}^{${2 * n}}$, $${A3}^{${k}} = ${a}^{${3 * k}}$`),
        S(`$${a}^{${m} + ${2 * n} - ${3 * k}} = ${a}^{${e}}$`),
      ),
      `S(${a})**${m}*${A2}**${n}/S(${A3})**${k}`,
    );
  }
}

function linFrac(r: Rng): Draft {
  for (;;) {
    const m = r.pick([2, 3, 4, 5, 6]);
    let n = r.pick([2, 3, 4, 5, 6]);
    if (n === m) n = m + 1;
    const p = r.int(-6, 9);
    const q = r.int(-6, 9);
    const x0 = r.int(-10, 20);
    const k = (x0 + p) / m - (x0 - q) / n;
    if (!Number.isInteger(k) || n - m === 0) continue;
    const t1 = poly([1, 'x'], [p, '']);
    const t2 = poly([1, 'x'], [-q, '']);
    return num(
      T(
        `Tenglamani yeching: $\\frac{${t1}}{${m}} - \\frac{${t2}}{${n}} = ${k}$.`,
        `Решите уравнение $\\frac{${t1}}{${m}} - \\frac{${t2}}{${n}} = ${k}$.`,
        `Solve the equation $\\frac{${t1}}{${m}} - \\frac{${t2}}{${n}} = ${k}$.`,
      ),
      x0,
      [
        T(
          `Ikkala tomonni $${m * n}$ ga ko'paytiramiz: $${n}(${t1}) - ${m}(${t2}) = ${k * m * n}$.`,
          `Умножим обе части на $${m * n}$: $${n}(${t1}) - ${m}(${t2}) = ${k * m * n}$.`,
          `Multiply both sides by $${m * n}$: $${n}(${t1}) - ${m}(${t2}) = ${k * m * n}$.`,
        ),
        S(`$${poly([n - m, 'x'], [n * p + m * q, ''])} = ${k * m * n} \\Rightarrow x = ${x0}$`),
        T(
          `Tekshiruv: $\\frac{${x0 + p}}{${m}} - \\frac{${x0 - q}}{${n}} = ${k}$.`,
          `Проверка: $\\frac{${x0 + p}}{${m}} - \\frac{${x0 - q}}{${n}} = ${k}$.`,
          `Check: $\\frac{${x0 + p}}{${m}} - \\frac{${x0 - q}}{${n}} = ${k}$.`,
        ),
      ],
      H(
        T(
          `Maxrajlardan qutuling: ikkala tomonni $${m * n}$ ga ko'paytiring.`,
          `Избавьтесь от знаменателей: умножьте обе части на $${m * n}$.`,
          `Clear the denominators: multiply both sides by $${m * n}$.`,
        ),
        T(
          `$${n}(${t1}) - ${m}(${t2}) = ${k * m * n}$ — qavs oldidagi minus ishorani almashtiradi.`,
          `$${n}(${t1}) - ${m}(${t2}) = ${k * m * n}$ — минус перед скобкой меняет знаки.`,
          `$${n}(${t1}) - ${m}(${t2}) = ${k * m * n}$ — the minus before the bracket flips the signs.`,
        ),
        S(`$${poly([n - m, 'x'], [n * p + m * q, ''])} = ${k * m * n}$`),
      ),
      `solve(Eq((x ${sN(p)})/S(${m}) - (x -${pN(q)})/S(${n}), ${k}), x)[0]`,
    );
  }
}

function linSystem(r: Rng): Draft {
  for (;;) {
    const x0 = r.int(-6, 9);
    const y0 = r.int(-6, 9);
    const a = r.nz(-5, 5);
    const b = r.nz(-5, 5);
    const c = r.nz(-5, 5);
    const d = r.nz(-5, 5);
    if (a * d - b * c === 0) continue;
    const askProd = r.int(0, 1) === 0;
    const e = a * x0 + b * y0;
    const f = c * x0 + d * y0;
    const ans = askProd ? x0 * y0 : x0 + y0;
    return num(
      T(
        `$\\begin{cases} ${poly([a, 'x'], [b, 'y'])} = ${e} \\\\ ${poly([c, 'x'], [d, 'y'])} = ${f} \\end{cases}$ sistemaning yechimi $(x; y)$ bo'lsa, $${askProd ? 'xy' : 'x + y'}$ ni toping.`,
        `Пусть $(x; y)$ — решение системы $\\begin{cases} ${poly([a, 'x'], [b, 'y'])} = ${e} \\\\ ${poly([c, 'x'], [d, 'y'])} = ${f} \\end{cases}$. Найдите $${askProd ? 'xy' : 'x + y'}$.`,
        `Let $(x, y)$ solve $\\begin{cases} ${poly([a, 'x'], [b, 'y'])} = ${e} \\\\ ${poly([c, 'x'], [d, 'y'])} = ${f} \\end{cases}$. Find $${askProd ? 'xy' : 'x + y'}$.`,
      ),
      ans,
      [
        T(
          "Qo'shish yoki o'rniga qo'yish usuli bilan yechamiz.",
          'Решаем сложением или подстановкой.',
          'Solve by elimination or substitution.',
        ),
        S(`$x = ${x0},\\quad y = ${y0}$`),
        S(
          askProd
            ? `$xy = ${par(x0)}\\cdot ${par(y0)} = ${ans}$`
            : `$x + y = ${x0} + ${par(y0)} = ${ans}$`,
        ),
      ],
      H(
        T(
          `$y$ ni yo'qoting: uning koeffitsiyentlari $${b}$ va $${d}$.`,
          `Исключите $y$: его коэффициенты $${b}$ и $${d}$.`,
          `Eliminate $y$: its coefficients are $${b}$ and $${d}$.`,
        ),
        T(
          `Birinchi tenglamani $${pN(d)}$ ga, ikkinchisini $${pN(b)}$ ga ko'paytirib ayiring: $${cv(a * d - b * c, 'x')} = ${e * d - f * b}$.`,
          `Умножьте первое уравнение на $${pN(d)}$, второе — на $${pN(b)}$ и вычтите: $${cv(a * d - b * c, 'x')} = ${e * d - f * b}$.`,
          `Multiply the first equation by $${pN(d)}$, the second by $${pN(b)}$ and subtract: $${cv(a * d - b * c, 'x')} = ${e * d - f * b}$.`,
        ),
        T(
          `$x = ${x0}$; $y$ ni birinchi tenglamadan toping, so'ng $${askProd ? 'xy' : 'x + y'}$ ni hisoblang.`,
          `$x = ${x0}$; найдите $y$ из первого уравнения, затем $${askProd ? 'xy' : 'x + y'}$.`,
          `$x = ${x0}$; get $y$ from the first equation, then compute $${askProd ? 'xy' : 'x + y'}$.`,
        ),
      ),
      `(lambda s: s[x]${cv(askProd ? '*' : ' + ', 's')}[y])(solve([${a}*x ${sN(b)}*y -${pN(e)}, ${c}*x ${sN(d)}*y -${pN(f)}], [x, y]))`,
    );
  }
}

function inverseProp(r: Rng): Draft {
  for (;;) {
    const w1 = r.int(3, 12);
    const t1 = r.int(4, 30);
    const w2 = r.int(2, 20);
    if (w2 === w1 || (w1 * t1) % w2) continue;
    const t2 = (w1 * t1) / w2;
    return num(
      T(
        `$${w1}$ nafar ishchi bir xil unumdorlik bilan ishlab, ishni $${t1}$ kunda tugatadi. Xuddi shunday $${w2}$ nafar ishchi bu ishni necha kunda tugatadi?`,
        `$${w1}$ рабочих с одинаковой производительностью выполняют работу за $${t1}$ дн. За сколько дней эту работу выполнят $${w2}$ таких же рабочих?`,
        `$${w1}$ workers with equal productivity finish a job in $${t1}$ days. How many days would $${w2}$ such workers need?`,
      ),
      t2,
      [
        T(
          `Ish hajmi: $${w1}\\cdot ${t1} = ${w1 * t1}$ kishi-kun (teskari proporsionallik).`,
          `Объём работы: $${w1}\\cdot ${t1} = ${w1 * t1}$ человеко-дней (обратная пропорциональность).`,
          `Total work: $${w1}\\cdot ${t1} = ${w1 * t1}$ worker-days (inverse proportion).`,
        ),
        S(`$t = \\frac{${w1 * t1}}{${w2}} = ${t2}$`),
      ],
      H(
        T(
          "Ishchilar ko'paysa, vaqt kamayadi — teskari proporsionallik.",
          'Больше рабочих — меньше времени: обратная пропорциональность.',
          'More workers, less time: inverse proportion.',
        ),
        S(`$${w1}\\cdot ${t1} = ${w2}\\cdot t$`),
        S(`$t = \\frac{${w1 * t1}}{${w2}}$`),
      ),
      `solve(Eq(${w2}*t, ${w1}*${t1}), t)[0]`,
    );
  }
}

function vieta(r: Rng): Draft {
  for (;;) {
    const b = r.int(-9, 9);
    const c = r.nz(-12, 12);
    if (b * b - 4 * c <= 0) continue;
    const kind = r.int(0, 2);
    const eq = `${quad(1, b, c)} = 0`;
    if (kind === 0) {
      const ans = b * b - 2 * c;
      return num(
        T(
          `$x_1$ va $x_2$ — $${eq}$ tenglamaning ildizlari. $x_1^2 + x_2^2$ ni toping.`,
          `$x_1$ и $x_2$ — корни уравнения $${eq}$. Найдите $x_1^2 + x_2^2$.`,
          `$x_1$ and $x_2$ are the roots of $${eq}$. Find $x_1^2 + x_2^2$.`,
        ),
        ans,
        [
          T(
            `$D = ${b * b - 4 * c} > 0$ — ildizlar bor. Viyet teoremasi: $x_1 + x_2 = ${-b}$, $x_1x_2 = ${c}$.`,
            `$D = ${b * b - 4 * c} > 0$ — корни есть. По теореме Виета $x_1 + x_2 = ${-b}$, $x_1x_2 = ${c}$.`,
            `$D = ${b * b - 4 * c} > 0$ — real roots exist. Vieta: $x_1 + x_2 = ${-b}$, $x_1x_2 = ${c}$.`,
          ),
          S(
            `$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = ${par(-b)}^2 - 2\\cdot ${par(c)} = ${ans}$`,
          ),
        ],
        H(
          T(
            `Ildizlarni topish shart emas: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$.`,
            `Корни искать не нужно: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$.`,
            `No need for the roots: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$.`,
          ),
          T(
            `$${eq}$ uchun Viyet teoremasi: $x_1 + x_2 = ${-b}$, $x_1x_2 = ${c}$.`,
            `Для $${eq}$ по теореме Виета $x_1 + x_2 = ${-b}$, $x_1x_2 = ${c}$.`,
            `For $${eq}$ Vieta gives $x_1 + x_2 = ${-b}$, $x_1x_2 = ${c}$.`,
          ),
          S(`$${par(-b)}^2 - 2\\cdot ${par(c)}$`),
        ),
        `(lambda v: v[0]**2 + v[1]**2)(solve(${quadPy(1, b, c)}, x))`,
      );
    }
    if (kind === 1) {
      if (b === 0) continue;
      const ans = -b / c;
      return num(
        T(
          `$x_1$ va $x_2$ — $${eq}$ tenglamaning ildizlari. $\\frac{1}{x_1} + \\frac{1}{x_2}$ ni toping.`,
          `$x_1$ и $x_2$ — корни уравнения $${eq}$. Найдите $\\frac{1}{x_1} + \\frac{1}{x_2}$.`,
          `$x_1$ and $x_2$ are the roots of $${eq}$. Find $\\frac{1}{x_1} + \\frac{1}{x_2}$.`,
        ),
        ans,
        [
          S(`$x_1 + x_2 = ${-b},\\quad x_1x_2 = ${c}$`),
          S(
            `$\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{x_1 + x_2}{x_1x_2} = \\frac{${-b}}{${c}} = ${frac(-b, c)}$`,
          ),
        ],
        H(
          T(
            `Umumiy maxrajga keltiring: $\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{x_1 + x_2}{x_1x_2}$ — $${eq}$ ning ildizlarini topish shart emas.`,
            `Приведите к общему знаменателю: $\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{x_1 + x_2}{x_1x_2}$ — корни $${eq}$ искать не нужно.`,
            `Use a common denominator: $\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{x_1 + x_2}{x_1x_2}$ — the roots of $${eq}$ are not needed.`,
          ),
          T(
            `Viyet teoremasi: yig'indi va ko'paytmani $${eq}$ ning koeffitsiyentlari $${b}$ va $${c}$ dan o'qing.`,
            `Теорема Виета: сумму и произведение прочитайте по коэффициентам $${b}$ и $${c}$ уравнения $${eq}$.`,
            `Vieta: read the sum and the product off the coefficients $${b}$ and $${c}$ of $${eq}$.`,
          ),
          S(
            `$x_1 + x_2 = ${-b}$, $x_1x_2 = ${c}$: $\\frac{x_1 + x_2}{x_1x_2} = \\frac{${-b}}{${c}}$`,
          ),
        ),
        `(lambda v: 1/v[0] + 1/v[1])(solve(${quadPy(1, b, c)}, x))`,
        Number.isInteger(ans) ? undefined : fracPlain(-b, c),
      );
    }
    const ans = b * b - 4 * c;
    return num(
      T(
        `$x_1$ va $x_2$ — $${eq}$ tenglamaning ildizlari. $(x_1 - x_2)^2$ ni toping.`,
        `$x_1$ и $x_2$ — корни уравнения $${eq}$. Найдите $(x_1 - x_2)^2$.`,
        `$x_1$ and $x_2$ are the roots of $${eq}$. Find $(x_1 - x_2)^2$.`,
      ),
      ans,
      [
        S(`$(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1x_2 = ${par(-b)}^2 - 4\\cdot ${par(c)} = ${ans}$`),
        T(
          "Bu diskriminantning o'zi: $(x_1 - x_2)^2 = D$ (bosh koeffitsiyent 1 bo'lganda).",
          'Это сам дискриминант: $(x_1 - x_2)^2 = D$ (при старшем коэффициенте 1).',
          'This is the discriminant itself: $(x_1 - x_2)^2 = D$ (leading coefficient 1).',
        ),
      ],
      H(
        S('$(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1x_2$'),
        T(
          `Viyet teoremasi: $x_1 + x_2 = ${-b}$, $x_1x_2 = ${c}$.`,
          `Теорема Виета: $x_1 + x_2 = ${-b}$, $x_1x_2 = ${c}$.`,
          `Vieta: $x_1 + x_2 = ${-b}$, $x_1x_2 = ${c}$.`,
        ),
        S(`$${par(-b)}^2 - 4\\cdot ${par(c)}$`),
      ),
      `(lambda v: (v[0] - v[1])**2)(solve(${quadPy(1, b, c)}, x))`,
    );
  }
}

function absEq(r: Rng): Draft {
  const rt = r.int(-6, 6);
  const a = rt + r.int(1, 8);
  const b = a - 3 * rt;
  const rhs = poly([2, 'x'], [b, '']);
  return num(
    T(
      `Tenglamani yeching: $|x ${a < 0 ? '+' : '-'} ${Math.abs(a)}| = ${rhs}$.`,
      `Решите уравнение $|x ${a < 0 ? '+' : '-'} ${Math.abs(a)}| = ${rhs}$.`,
      `Solve the equation $|x ${a < 0 ? '+' : '-'} ${Math.abs(a)}| = ${rhs}$.`,
    ),
    rt,
    [
      T(
        `Shart: $${rhs} \\ge 0$, ya'ni $x \\ge ${frac(-b, 2)}$.`,
        `Условие: $${rhs} \\ge 0$, т.е. $x \\ge ${frac(-b, 2)}$.`,
        `Condition: $${rhs} \\ge 0$, i.e. $x \\ge ${frac(-b, 2)}$.`,
      ),
      S(`$${poly([1, 'x'], [-a, ''])} = ${rhs} \\Rightarrow x = ${-a - b}$`),
      S(
        `$${poly([1, 'x'], [-a, ''])} = -${pN(rhs)} \\Rightarrow 3x = ${a - b} \\Rightarrow x = ${rt}$`,
      ),
      T(
        `$x = ${-a - b}$ da o'ng tomon $${2 * (-a - b) + b} < 0$ — chet ildiz. Javob: $${rt}$.`,
        `При $x = ${-a - b}$ правая часть $${2 * (-a - b) + b} < 0$ — посторонний корень. Ответ: $${rt}$.`,
        `At $x = ${-a - b}$ the right side is $${2 * (-a - b) + b} < 0$ — extraneous. Answer: $${rt}$.`,
      ),
    ],
    H(
      T(
        `Modul manfiy bo'lmaydi, shuning uchun $${rhs} \\ge 0$ bo'lishi shart.`,
        `Модуль неотрицателен, поэтому нужно $${rhs} \\ge 0$.`,
        `A modulus is never negative, so $${rhs} \\ge 0$ is required.`,
      ),
      T(
        `Ikki holat: $${poly([1, 'x'], [-a, ''])} = ${rhs}$ yoki $${poly([1, 'x'], [-a, ''])} = -${pN(rhs)}$.`,
        `Два случая: $${poly([1, 'x'], [-a, ''])} = ${rhs}$ или $${poly([1, 'x'], [-a, ''])} = -${pN(rhs)}$.`,
        `Two cases: $${poly([1, 'x'], [-a, ''])} = ${rhs}$ or $${poly([1, 'x'], [-a, ''])} = -${pN(rhs)}$.`,
      ),
      T(
        `Birinchi holat $x = ${-a - b}$ ni beradi — $${rhs} \\ge 0$ shartini tekshiring; ikkinchisida $3x = ${a - b}$.`,
        `Первый случай даёт $x = ${-a - b}$ — проверьте условие $${rhs} \\ge 0$; во втором $3x = ${a - b}$.`,
        `The first case gives $x = ${-a - b}$ — check $${rhs} \\ge 0$; the second gives $3x = ${a - b}$.`,
      ),
    ),
    `[v for v in solve(x -${pN(a)} - (2*x ${sN(b)}), x) + solve(${pN(a)} - x - (2*x ${sN(b)}), x) if Abs(v -${pN(a)}) == 2*v ${sN(b)}][0]`,
  );
}

function nestedRoot(r: Rng): Draft {
  for (;;) {
    const n = r.pick([1, 4, 9, 16]);
    const m = r.int(2, 30);
    if (m <= n || Number.isInteger(Math.sqrt(m))) continue;
    const A = m + n;
    const B = m * n;
    const ans = 2 * Math.sqrt(n);
    return num(
      T(
        `Hisoblang: $\\sqrt{${A} + 2\\sqrt{${B}}} - \\sqrt{${A} - 2\\sqrt{${B}}}$.`,
        `Вычислите $\\sqrt{${A} + 2\\sqrt{${B}}} - \\sqrt{${A} - 2\\sqrt{${B}}}$.`,
        `Evaluate $\\sqrt{${A} + 2\\sqrt{${B}}} - \\sqrt{${A} - 2\\sqrt{${B}}}$.`,
      ),
      ans,
      [
        T(
          `$${A} = ${m} + ${n}$, $${B} = ${m}\\cdot ${n}$, shuning uchun $${A} \\pm 2\\sqrt{${B}} = (\\sqrt{${m}} \\pm \\sqrt{${n}})^2$.`,
          `$${A} = ${m} + ${n}$, $${B} = ${m}\\cdot ${n}$, поэтому $${A} \\pm 2\\sqrt{${B}} = (\\sqrt{${m}} \\pm \\sqrt{${n}})^2$.`,
          `$${A} = ${m} + ${n}$ and $${B} = ${m}\\cdot ${n}$, so $${A} \\pm 2\\sqrt{${B}} = (\\sqrt{${m}} \\pm \\sqrt{${n}})^2$.`,
        ),
        S(
          `$(\\sqrt{${m}} + ${Math.sqrt(n)}) - (\\sqrt{${m}} - ${Math.sqrt(n)}) = ${2 * Math.sqrt(n)}$`,
        ),
      ],
      H(
        T(
          `$${A} \\pm 2\\sqrt{${B}}$ ni to'liq kvadrat ko'rinishida yozing: $(\\sqrt m \\pm \\sqrt n)^2 = m + n \\pm 2\\sqrt{mn}$.`,
          `Запишите $${A} \\pm 2\\sqrt{${B}}$ как полный квадрат: $(\\sqrt m \\pm \\sqrt n)^2 = m + n \\pm 2\\sqrt{mn}$.`,
          `Write $${A} \\pm 2\\sqrt{${B}}$ as a perfect square: $(\\sqrt m \\pm \\sqrt n)^2 = m + n \\pm 2\\sqrt{mn}$.`,
        ),
        T(
          `Yig'indisi $${A}$, ko'paytmasi $${B}$ bo'lgan ikki sonni toping.`,
          `Найдите два числа с суммой $${A}$ и произведением $${B}$.`,
          `Find two numbers with sum $${A}$ and product $${B}$.`,
        ),
        S(`$${A} \\pm 2\\sqrt{${B}} = (\\sqrt{${m}} \\pm \\sqrt{${n}})^2$`),
      ),
      `sqrt(${A} + 2*sqrt(${B})) - sqrt(${A} - 2*sqrt(${B}))`,
    );
  }
}

function gpOpen(r: Rng): Draft {
  const b1 = r.pick([1, 2, 3, -1, -2]);
  const q = r.pick([2, 3, -2]);
  const n = r.int(4, q === 3 ? 6 : 7);
  const b2 = b1 * q;
  const b4 = b1 * q ** 3;
  const s = (b1 * (q ** n - 1)) / (q - 1);
  return num(
    T(
      `Geometrik progressiyada $b_2 = ${b2}$, $b_4 = ${b4}$ va maxraj ${q > 0 ? 'musbat' : 'manfiy'}. Dastlabki $${n}$ ta had yig'indisini toping.`,
      `В геометрической прогрессии $b_2 = ${b2}$, $b_4 = ${b4}$, знаменатель ${q > 0 ? 'положителен' : 'отрицателен'}. Найдите сумму первых $${n}$ членов.`,
      `In a geometric progression $b_2 = ${b2}$, $b_4 = ${b4}$ and the ratio is ${q > 0 ? 'positive' : 'negative'}. Find the sum of the first $${n}$ terms.`,
    ),
    s,
    [
      S(`$q^2 = \\frac{b_4}{b_2} = ${q * q} \\Rightarrow q = ${q}$`),
      S(`$b_1 = \\frac{b_2}{q} = ${b1}$`),
      S(`$S_{${n}} = \\frac{${b1}(${par(q)}^{${n}} - 1)}{${q} - 1} = ${s}$`),
    ],
    H(
      T(
        `$b_4 = b_2q^2$, shuning uchun $q^2 = \\frac{${b4}}{${b2}}$; maxraj ${q > 0 ? 'musbat' : 'manfiy'}.`,
        `$b_4 = b_2q^2$, поэтому $q^2 = \\frac{${b4}}{${b2}}$; знаменатель ${q > 0 ? 'положителен' : 'отрицателен'}.`,
        `$b_4 = b_2q^2$, so $q^2 = \\frac{${b4}}{${b2}}$; the ratio is ${q > 0 ? 'positive' : 'negative'}.`,
      ),
      S(`$q = ${q}$, $b_1 = \\frac{b_2}{q} = \\frac{${b2}}{${pN(q)}}$`),
      S(`$b_1 = ${b1}$: $S_{${n}} = \\frac{${b1}\\cdot (${par(q)}^{${n}} - 1)}{${q} - 1}$`),
    ),
    `(lambda q: (S(${b2})/q)*(q**${n} - 1)/(q - 1))([v for v in solve(x**2 - S(${b4})/${b2}, x) if v ${q > 0 ? '>' : '<'} 0][0])`,
  );
}

function quadIneqSum(r: Rng): Draft {
  const p = r.int(-7, 4);
  const q = p + r.int(2, 9);
  const strict = r.int(0, 1) === 0;
  const lo = strict ? p + 1 : p;
  const hi = strict ? q - 1 : q;
  const ans = ((lo + hi) * (hi - lo + 1)) / 2;
  const sign = strict ? '<' : '\\le';
  return num(
    T(
      `$${quad(1, -(p + q), p * q)} ${sign} 0$ tengsizlikning barcha butun yechimlari yig'indisini toping.`,
      `Найдите сумму всех целых решений неравенства $${quad(1, -(p + q), p * q)} ${sign} 0$.`,
      `Find the sum of all integer solutions of $${quad(1, -(p + q), p * q)} ${sign} 0$.`,
    ),
    ans,
    [
      S(`$${quad(1, -(p + q), p * q)} = ${xm(p)}${xm(q)}$`),
      S(`$${strict ? `${p} < x < ${q}` : `${p} \\le x \\le ${q}`}$`),
      T(
        `Butun yechimlar: $${lo}, \\dots, ${hi}$; yig'indi $\\frac{(${lo} + ${par(hi)})\\cdot ${hi - lo + 1}}{2} = ${ans}$.`,
        `Целые решения: $${lo}, \\dots, ${hi}$; сумма $\\frac{(${lo} + ${par(hi)})\\cdot ${hi - lo + 1}}{2} = ${ans}$.`,
        `Integer solutions: $${lo}, \\dots, ${hi}$; sum $\\frac{(${lo} + ${par(hi)})\\cdot ${hi - lo + 1}}{2} = ${ans}$.`,
      ),
    ],
    H(
      T(
        `Ko'paytuvchilarga ajrating: $${quad(1, -(p + q), p * q)} = ${xm(p)}${xm(q)}$; tarmoqlar yuqoriga — yechim ildizlar orasida.`,
        `Разложите: $${quad(1, -(p + q), p * q)} = ${xm(p)}${xm(q)}$; ветви вверх — решение между корнями.`,
        `Factor: $${quad(1, -(p + q), p * q)} = ${xm(p)}${xm(q)}$; the branches point up, so the solution lies between the roots.`,
      ),
      T(
        `$${strict ? `${p} < x < ${q}` : `${p} \\le x \\le ${q}`}$: butun yechimlar $${lo}$ dan $${hi}$ gacha.`,
        `$${strict ? `${p} < x < ${q}` : `${p} \\le x \\le ${q}`}$: целые решения от $${lo}$ до $${hi}$.`,
        `$${strict ? `${p} < x < ${q}` : `${p} \\le x \\le ${q}`}$: the integer solutions run from $${lo}$ to $${hi}$.`,
      ),
      S(`$\\frac{(${lo} + ${par(hi)})\\cdot ${hi - lo + 1}}{2}$`),
    ),
    sumList(
      `[v for v in ${pyRange(p - 2, q + 2)} if ${quadPy(1, -(p + q), p * q).replace(/x/g, 'v')} ${strict ? '<' : '<='} 0]`,
    ),
  );
}

function ratIneqCount(r: Rng): Draft {
  const a = r.int(-8, 3);
  const b = a + r.int(3, 10);
  const c = r.int(a + 1, b - 1);
  const ans = b - a;
  const top = `(x ${a < 0 ? '+' : '-'} ${Math.abs(a)})(x ${b < 0 ? '+' : '-'} ${Math.abs(b)})`
    .replace(/x - 0/g, 'x')
    .replace(/x \+ 0/g, 'x');
  const bot = c === 0 ? 'x^2' : `(x ${c < 0 ? '+' : '-'} ${Math.abs(c)})^2`;
  return num(
    T(
      `$\\frac{${top}}{${bot}} \\le 0$ tengsizlikning butun yechimlari sonini toping.`,
      `Найдите количество целых решений неравенства $\\frac{${top}}{${bot}} \\le 0$.`,
      `Find the number of integer solutions of $\\frac{${top}}{${bot}} \\le 0$.`,
    ),
    ans,
    [
      T(
        `Maxraj $x \\ne ${c}$ da musbat, shuning uchun ishora suratga bog'liq: $${a} \\le x \\le ${b}$.`,
        `Знаменатель положителен при $x \\ne ${c}$, поэтому знак определяет числитель: $${a} \\le x \\le ${b}$.`,
        `The denominator is positive for $x \\ne ${c}$, so the numerator decides: $${a} \\le x \\le ${b}$.`,
      ),
      T(
        `$[${a}; ${b}]$ da $${b - a + 1}$ ta butun son, $x = ${c}$ chiqariladi: $${ans}$.`,
        `На $[${a}; ${b}]$ — $${b - a + 1}$ целых чисел, исключаем $x = ${c}$: $${ans}$.`,
        `$[${a}, ${b}]$ holds $${b - a + 1}$ integers; exclude $x = ${c}$: $${ans}$.`,
      ),
    ],
    H(
      T(
        `Maxraj $${bot}$ har doim musbat, faqat $x = ${c}$ da nolga teng — bu son chiqariladi.`,
        `Знаменатель $${bot}$ всегда положителен и обращается в нуль только при $x = ${c}$ — это число исключается.`,
        `The denominator $${bot}$ is always positive except $x = ${c}$, where it is zero — that number is excluded.`,
      ),
      T(
        `Ishorani surat $${top}$ belgilaydi: $${top} \\le 0$ da $${a} \\le x \\le ${b}$.`,
        `Знак определяет числитель $${top}$: $${top} \\le 0$ при $${a} \\le x \\le ${b}$.`,
        `The numerator $${top}$ decides the sign: $${top} \\le 0$ for $${a} \\le x \\le ${b}$.`,
      ),
      T(
        `$[${a}; ${b}]$ da $${b - a + 1}$ ta butun son bor; $x = ${c}$ ni chiqaring.`,
        `На $[${a}; ${b}]$ — $${b - a + 1}$ целых чисел; исключите $x = ${c}$.`,
        `$[${a}, ${b}]$ holds $${b - a + 1}$ integers; exclude $x = ${c}$.`,
      ),
    ),
    `[1 for v in ${pyRange(a - 3, b + 3)} if v != ${c} and (v -${pN(a)})*(v -${pN(b)}) <= 0].count(1)`,
  );
}

function composition(r: Rng): Draft {
  const a = r.nz(-4, 5);
  const b = r.int(-6, 6);
  const c = r.int(-5, 9);
  const k = r.int(-4, 4);
  const fg = r.int(0, 1) === 0;
  const f = (t: number) => a * t + b;
  const g = (t: number) => t * t - c;
  const ans = fg ? f(g(k)) : g(f(k));
  const fx = poly([a, 'x'], [b, '']);
  const gx = poly([1, 'x^2'], [-c, '']);
  return num(
    T(
      `$f(x) = ${fx}$, $g(x) = ${gx}$. $${fg ? `f(g(${k}))` : `g(f(${k}))`}$ ni toping.`,
      `$f(x) = ${fx}$, $g(x) = ${gx}$. Найдите $${fg ? `f(g(${k}))` : `g(f(${k}))`}$.`,
      `$f(x) = ${fx}$, $g(x) = ${gx}$. Find $${fg ? `f(g(${k}))` : `g(f(${k}))`}$.`,
    ),
    ans,
    fg
      ? [S(`$g(${k}) = ${g(k)}$`), S(`$f(${g(k)}) = ${a}\\cdot ${par(g(k))} + ${par(b)} = ${ans}$`)]
      : [S(`$f(${k}) = ${f(k)}$`), S(`$g(${f(k)}) = ${par(f(k))}^2 - ${par(c)} = ${ans}$`)],
    H(
      T(
        `Ichkaridagi funksiyadan boshlang: avval $${fg ? `g(${k})` : `f(${k})`}$, keyin natijani $${fg ? 'f' : 'g'}$ ga qo'ying.`,
        `Начните с внутренней функции: сначала $${fg ? `g(${k})` : `f(${k})`}$, затем подставьте результат в $${fg ? 'f' : 'g'}$.`,
        `Start with the inner function: first $${fg ? `g(${k})` : `f(${k})`}$, then plug the result into $${fg ? 'f' : 'g'}$.`,
      ),
      S(
        fg ? `$g(${k}) = ${par(k)}^2 - ${par(c)}$` : `$f(${k}) = ${a}\\cdot ${par(k)} + ${par(b)}$`,
      ),
      S(
        fg
          ? `$g(${k}) = ${g(k)}$; $f(${g(k)}) = ${a}\\cdot ${par(g(k))} + ${par(b)}$`
          : `$f(${k}) = ${f(k)}$; $g(${f(k)}) = ${par(f(k))}^2 - ${par(c)}$`,
      ),
    ),
    `(lambda f, g: ${fg ? `f(g(${k}))` : `g(f(${k}))`})(lambda t: ${a}*t ${sN(b)}, lambda t: t**2 -${pN(c)})`,
  );
}

function shoelace(r: Rng): Draft {
  for (;;) {
    const P = Array.from({ length: 3 }, () => [r.int(-6, 8), r.int(-6, 8)] as [number, number]);
    const [[x1, y1], [x2, y2], [x3, y3]] = P as [
      [number, number],
      [number, number],
      [number, number],
    ];
    const D = (x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1);
    if (D === 0) continue;
    const ans = Math.abs(D) / 2;
    return num(
      T(
        `Uchlari $A(${x1}; ${y1})$, $B(${x2}; ${y2})$, $C(${x3}; ${y3})$ bo'lgan uchburchakning yuzini toping.`,
        `Найдите площадь треугольника с вершинами $A(${x1}; ${y1})$, $B(${x2}; ${y2})$, $C(${x3}; ${y3})$.`,
        `Find the area of the triangle with vertices $A(${x1}, ${y1})$, $B(${x2}, ${y2})$, $C(${x3}, ${y3})$.`,
      ),
      ans,
      [
        S('$S = \\frac12\\left|(x_B - x_A)(y_C - y_A) - (x_C - x_A)(y_B - y_A)\\right|$'),
        S(
          `$S = \\frac12\\left|${par(x2 - x1)}\\cdot ${par(y3 - y1)} - ${par(x3 - x1)}\\cdot ${par(y2 - y1)}\\right| = \\frac12\\cdot ${Math.abs(D)} = ${fmt(ans)}$`,
        ),
      ],
      H(
        T(
          `$A(${x1}, ${y1})$ uchidan $\\vec{AB}$ va $\\vec{AC}$ vektorlarni oling: yuz ularga qurilgan parallelogramm yuzining yarmi.`,
          `Отложите от $A(${x1}, ${y1})$ векторы $\\vec{AB}$ и $\\vec{AC}$: площадь — половина площади параллелограмма на них.`,
          `Take the vectors $\\vec{AB}$ and $\\vec{AC}$ from $A(${x1}, ${y1})$: the area is half the parallelogram they span.`,
        ),
        S(
          '$\\vec{AB} = B - A$, $\\vec{AC} = C - A$, $S = \\frac12\\left|x_{AB}\\,y_{AC} - x_{AC}\\,y_{AB}\\right|$',
        ),
        S(
          `$\\vec{AB} = (${x2 - x1}, ${y2 - y1})$, $\\vec{AC} = (${x3 - x1}, ${y3 - y1})$: $S = \\frac12\\left|${(x2 - x1) * (y3 - y1)} - ${par((x3 - x1) * (y2 - y1))}\\right|$`,
        ),
      ),
      `Abs(${x1}*(${y2} -${pN(y3)}) + ${x2}*(${y3} -${pN(y1)}) + ${x3}*(${y1} -${pN(y2)}))/S(2)`,
    );
  }
}

function logSystem(r: Rng): Draft {
  for (;;) {
    const i = r.int(0, 6);
    const j = r.int(0, 6);
    if (i === j) continue;
    const x0 = 2 ** Math.max(i, j);
    const y0 = 2 ** Math.min(i, j);
    const s = i + j;
    const d = x0 - y0;
    return num(
      T(
        `$\\begin{cases} \\log_2 x + \\log_2 y = ${s} \\\\ x - y = ${d} \\end{cases}$ sistemani yeching va $x + y$ ni toping.`,
        `Решите систему $\\begin{cases} \\log_2 x + \\log_2 y = ${s} \\\\ x - y = ${d} \\end{cases}$ и найдите $x + y$.`,
        `Solve the system $\\begin{cases} \\log_2 x + \\log_2 y = ${s} \\\\ x - y = ${d} \\end{cases}$ and find $x + y$.`,
      ),
      x0 + y0,
      [
        T(
          `Soha: $x > 0$, $y > 0$. Birinchi tenglama: $xy = 2^{${s}} = ${2 ** s}$.`,
          `ОДЗ: $x > 0$, $y > 0$. Первое уравнение: $xy = 2^{${s}} = ${2 ** s}$.`,
          `Domain: $x > 0$, $y > 0$. The first equation gives $xy = 2^{${s}} = ${2 ** s}$.`,
        ),
        S(
          `$x = y + ${d} \\Rightarrow y^2 + ${cv(d, 'y')} - ${2 ** s} = 0 \\Rightarrow y = ${y0}\\ (y = ${-x0} < 0)$`,
        ),
        S(`$x = ${x0},\\ y = ${y0},\\ x + y = ${x0 + y0}$`),
      ],
      H(
        T(
          "Logarifmlar yig'indisini ko'paytmaga aylantiring.",
          'Сумму логарифмов замените логарифмом произведения.',
          'Turn the sum of logs into the log of a product.',
        ),
        S(`$xy = ${2 ** s}$`),
        T(
          'Manfiy ildizni tashlang.',
          'Отбросьте отрицательный корень.',
          'Discard the negative root.',
        ),
      ),
      `[v[0] + v[1] for v in solve([x*y - ${2 ** s}, x - y - ${d}], [x, y]) if v[0] > 0 and v[1] > 0][0]`,
    );
  }
}

const msOpenNumeric: SkillDef = {
  id: 'ms-open-numeric',
  title: T(
    'Ochiq qism: son javobli topshiriqlar',
    'Открытая часть: задания с числовым ответом',
    'Open part: tasks with a numeric answer',
  ),
  theory: T(
    "Milliy sertifikat testining ochiq qismida javob variantlari berilmaydi — yakuniy sonni o'zingiz kiritasiz, shuning uchun variantlarni qo'yib ko'rish usuli ishlamaydi va har bir qadamni tekshirish muhim. Tipik turlar: 1) darajalar va ildizlar: hammasini bitta asosga keltiring, $\\sqrt{m + n \\pm 2\\sqrt{mn}} = \\sqrt m \\pm \\sqrt n$; 2) kasrli chiziqli tenglamalar: maxrajlarning EKUKiga ko'paytiring, minus qavs oldida ishoralarni almashtiring; 3) Viyet teoremasi: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$, $\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{x_1 + x_2}{x_1x_2}$ — ildizlarni topmasdan; 4) modulli tenglamalar: o'ng tomon $\\ge 0$ shartini yozing; 5) tengsizliklarning butun yechimlari soni yoki yig'indisi: oraliqni aniq yozing, chegaralar va maxrajning nollarini tekshiring; 6) funksiyalar kompozitsiyasi: ichkaridan tashqariga hisoblang; 7) koordinatalar orqali yuz: $S = \\frac12|(x_2 - x_1)(y_3 - y_1) - (x_3 - x_1)(y_2 - y_1)|$. Javob kasr bo'lsa, o'nli kasr yoki $\\frac{a}{b}$ ko'rinishida yozing. Tipik xatolar: chet ildizni hisobga qo'shish, qat'iy tengsizlikda chegarani sanash, ishora xatosi.",
    'В открытой части Национального сертификата вариантов ответа нет — вы вводите итоговое число, поэтому подстановка вариантов не работает и важно проверять каждый шаг. Типичные виды: 1) степени и корни: приводите всё к одному основанию, $\\sqrt{m + n \\pm 2\\sqrt{mn}} = \\sqrt m \\pm \\sqrt n$; 2) линейные уравнения с дробями: умножайте на НОК знаменателей, меняйте знаки при минусе перед скобкой; 3) теорема Виета: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$, $\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{x_1 + x_2}{x_1x_2}$ — без нахождения корней; 4) уравнения с модулем: запишите условие «правая часть $\\ge 0$»; 5) число или сумма целых решений неравенства: точно запишите промежуток, проверьте концы и нули знаменателя; 6) композиция функций: считайте изнутри наружу; 7) площадь по координатам: $S = \\frac12|(x_2 - x_1)(y_3 - y_1) - (x_3 - x_1)(y_2 - y_1)|$. Дробный ответ вводите десятичной дробью или как $\\frac{a}{b}$. Типичные ошибки: учесть посторонний корень, посчитать конец при строгом неравенстве, ошибка в знаке.',
    'The open part of the National Certificate has no answer choices — you type the final number, so plugging in options is impossible and every step must be checked. Typical kinds: 1) powers and roots: bring everything to one base, $\\sqrt{m + n \\pm 2\\sqrt{mn}} = \\sqrt m \\pm \\sqrt n$; 2) linear equations with fractions: multiply by the LCM of the denominators, flip the signs after a minus before a bracket; 3) Vieta: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$, $\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{x_1 + x_2}{x_1x_2}$ — without finding the roots; 4) modulus equations: write the condition "right side $\\ge 0$"; 5) the number or sum of integer solutions of an inequality: write the interval exactly, check the endpoints and the zeros of the denominator; 6) composition of functions: work from the inside out; 7) area from coordinates: $S = \\frac12|(x_2 - x_1)(y_3 - y_1) - (x_3 - x_1)(y_2 - y_1)|$. A fractional answer is entered as a decimal or as $\\frac{a}{b}$. Typical mistakes: counting an extraneous root, including an endpoint of a strict inequality, sign slips.',
  ),
  perLevel: BANK,
  templates: {
    easy: kinds(powers, linFrac, linSystem, inverseProp),
    medium: kinds(vieta, absEq, nestedRoot, gpOpen),
    hard: kinds(quadIneqSum, ratIneqCount, composition, shoelace, logSystem),
  },
};

export const nationalAnalysisSkills: SkillDef[] = [msFunctions, msOpenNumeric];
