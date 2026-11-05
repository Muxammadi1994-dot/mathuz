import type { Rng } from '../gen/rng';
import type { SkillDef } from '../gen/types';
import { frac, fracPlain, gcd, poly, term, pN, sN, cv, subst } from '../gen/text';
import { mc, num, T } from './kit';

/* ---------- small local helpers ---------- */
/** coefficient in front of a symbol: 1 → '', -1 → '-' */
const co = (k: number) => (k === 1 ? '' : k === -1 ? '-' : String(k));
/** Same text in all three languages (pure formulas). */
const S = (s: string) => T(s, s, s);
const isSq = (v: number) => v >= 0 && Number.isInteger(Math.sqrt(v));
/** Pythagorean triples (x, y, z) with x, y ≤ 40 (both orders). */
const LEGS: [number, number, number][] = [];
for (let x = 1; x <= 40; x++)
  for (let y = 1; y <= 40; y++)
    if (isSq(x * x + y * y)) LEGS.push([x, y, Math.sqrt(x * x + y * y)]);
/** π-coefficient option: 12 → "$12\pi$", 7/3 → "$\frac{7}{3}\pi$". */
const piT = (n: number, d = 1) => {
  const f = frac(n, d);
  return `$${cv(f === '1' ? '' : f, '\\pi')}$`;
};
const piS = (n: number, d = 1) => {
  const g = gcd(n, d);
  return d / g === 1 ? `${n / g}*pi` : `Rational(${n / g},${d / g})*pi`;
};
const piOpts = (pairs: [number, number][]) =>
  pairs.filter(([n]) => n > 0).map(([n, d]) => piT(n, d));
const PI_LABEL: Record<string, string> = {
  '6': '\\frac{\\pi}{6}',
  '4': '\\frac{\\pi}{4}',
  '3': '\\frac{\\pi}{3}',
  '2': '\\frac{\\pi}{2}',
};

/* =====================================================================
 * Derivative
 * ===================================================================== */
const derivative: SkillDef = {
  id: 'g11-derivative',
  title: T(
    'Hosila va uni hisoblash',
    'Производная и её вычисление',
    'Derivatives and differentiation rules',
  ),
  theory: T(
    `$f(x)$ funksiyaning $x_0$ nuqtadagi hosilasi: $f'(x_0)=\\lim\\limits_{\\Delta x\\to0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$. Geometrik ma'nosi — grafikka $x_0$ nuqtada o'tkazilgan urinmaning burchak koeffitsiyenti, fizik ma'nosi — oniy tezlik. Asosiy formulalar: $(C)'=0$, $(x^n)'=nx^{n-1}$, $(\\sqrt x)'=\\frac{1}{2\\sqrt x}$, $(\\sin x)'=\\cos x$, $(\\cos x)'=-\\sin x$, $(e^x)'=e^x$, $(\\ln x)'=\\frac1x$. Qoidalar: $(u\\pm v)'=u'\\pm v'$, $(Cu)'=Cu'$, $(uv)'=u'v+uv'$, $\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}$, murakkab funksiya: $(f(g(x)))'=f'(g(x))\\cdot g'(x)$, masalan $(\\sin 3x)'=3\\cos3x$, $((2x+1)^5)'=10(2x+1)^4$. Misol: $f(x)=x^3-4x^2+5$, $f'(x)=3x^2-8x$, $f'(2)=12-16=-4$. Tipik xato: murakkab funksiyada ichki funksiya hosilasini ko'paytirishni unutish yoki $(uv)'=u'v'$ deb yozish.`,
    `Производная функции $f(x)$ в точке $x_0$: $f'(x_0)=\\lim\\limits_{\\Delta x\\to0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$. Геометрический смысл — угловой коэффициент касательной к графику в точке $x_0$, физический — мгновенная скорость. Основные формулы: $(C)'=0$, $(x^n)'=nx^{n-1}$, $(\\sqrt x)'=\\frac{1}{2\\sqrt x}$, $(\\sin x)'=\\cos x$, $(\\cos x)'=-\\sin x$, $(e^x)'=e^x$, $(\\ln x)'=\\frac1x$. Правила: $(u\\pm v)'=u'\\pm v'$, $(Cu)'=Cu'$, $(uv)'=u'v+uv'$, $\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}$, сложная функция: $(f(g(x)))'=f'(g(x))\\cdot g'(x)$, например $(\\sin 3x)'=3\\cos3x$, $((2x+1)^5)'=10(2x+1)^4$. Пример: $f(x)=x^3-4x^2+5$, $f'(x)=3x^2-8x$, $f'(2)=12-16=-4$. Типичная ошибка: забыть умножить на производную внутренней функции или писать $(uv)'=u'v'$.`,
    `The derivative of $f(x)$ at $x_0$ is $f'(x_0)=\\lim\\limits_{\\Delta x\\to0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$. Geometrically it is the slope of the tangent line at $x_0$; physically it is instantaneous velocity. Basic formulas: $(C)'=0$, $(x^n)'=nx^{n-1}$, $(\\sqrt x)'=\\frac{1}{2\\sqrt x}$, $(\\sin x)'=\\cos x$, $(\\cos x)'=-\\sin x$, $(e^x)'=e^x$, $(\\ln x)'=\\frac1x$. Rules: $(u\\pm v)'=u'\\pm v'$, $(Cu)'=Cu'$, $(uv)'=u'v+uv'$, $\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}$, chain rule: $(f(g(x)))'=f'(g(x))\\cdot g'(x)$, e.g. $(\\sin 3x)'=3\\cos3x$, $((2x+1)^5)'=10(2x+1)^4$. Example: $f(x)=x^3-4x^2+5$, $f'(x)=3x^2-8x$, $f'(2)=12-16=-4$. Typical mistakes: forgetting to multiply by the derivative of the inner function, or writing $(uv)'=u'v'$.`,
  ),
  templates: {
    easy: (r) => {
      const a = r.nz(-3, 4);
      const b = r.int(-6, 6);
      const c = r.int(-9, 9);
      const d = r.int(-9, 9);
      const x0 = r.int(-3, 3);
      const f = poly([a, 'x^3'], [b, 'x^2'], [c, 'x'], [d, '']);
      const fp = poly([3 * a, 'x^2'], [2 * b, 'x'], [c, '']);
      const v = 3 * a * x0 * x0 + 2 * b * x0 + c;
      return num(
        T(
          `$f(x)=${f}$ bo'lsa, $f'(${x0})$ ni toping.`,
          `Найдите $f'(${x0})$, если $f(x)=${f}$.`,
          `Given $f(x)=${f}$, find $f'(${x0})$.`,
        ),
        v,
        [
          T(`$f'(x)=${fp}$`, `$f'(x)=${fp}$`, `$f'(x)=${fp}$`),
          T(
            `$f'(${x0})=${subst([3 * a, `\\cdot ${pN(x0)}^2`], [2 * b, `\\cdot ${pN(x0)}`], [c, ''])}=${v}$`,
            `$f'(${x0})=${subst([3 * a, `\\cdot ${pN(x0)}^2`], [2 * b, `\\cdot ${pN(x0)}`], [c, ''])}=${v}$`,
            `$f'(${x0})=${subst([3 * a, `\\cdot ${pN(x0)}^2`], [2 * b, `\\cdot ${pN(x0)}`], [c, ''])}=${v}$`,
          ),
        ],
        [
          T(
            `$f(x)=${f}$ ning har bir hadini alohida differensiallang.`,
            `Дифференцируйте каждое слагаемое $f(x)=${f}$ отдельно.`,
            `Differentiate $f(x)=${f}$ term by term.`,
          ),
          T(
            "$(x^n)'=nx^{n-1}$, o'zgarmasning hosilasi $0$.",
            "$(x^n)'=nx^{n-1}$, производная константы равна $0$.",
            "$(x^n)'=nx^{n-1}$; the derivative of a constant is $0$.",
          ),
          T(
            `$x=${x0}$ ni $f'(x)=${fp}$ ga qo'ying.`,
            `Подставьте $x=${x0}$ в $f'(x)=${fp}$.`,
            `Substitute $x=${x0}$ into $f'(x)=${fp}$.`,
          ),
        ],
        `(${a}*x**3${sN(b)}*x**2${sN(c)}*x${sN(d)}).diff(x).subs(x,${x0})`,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.int(2, 5);
        const a = r.nz(-3, 4);
        const u = r.nz(-2, 2);
        const x0 = r.int(-2, 3);
        const b = u - a * x0;
        const inner = poly([a, 'x'], [b, '']);
        const v = n * a * u ** (n - 1);
        return num(
          T(
            `$f(x)=${pN(inner)}^{${n}}$ bo'lsa, $f'(${x0})$ ni toping.`,
            `Найдите $f'(${x0})$, если $f(x)=${pN(inner)}^{${n}}$.`,
            `Given $f(x)=${pN(inner)}^{${n}}$, find $f'(${x0})$.`,
          ),
          v,
          [
            T(
              `Murakkab funksiya: $f'(x)=${n}(${inner})^{${n - 1}}\\cdot ${pN(a)}$.`,
              `Сложная функция: $f'(x)=${n}(${inner})^{${n - 1}}\\cdot ${pN(a)}$.`,
              `Chain rule: $f'(x)=${n}(${inner})^{${n - 1}}\\cdot ${pN(a)}$.`,
            ),
            T(
              `$x=${x0}$ da ichki ifoda $${u}$: $f'(${x0})=${n}\\cdot ${pN(u)}^{${n - 1}}\\cdot ${pN(a)}=${v}$.`,
              `При $x=${x0}$ внутреннее выражение равно $${u}$: $f'(${x0})=${n}\\cdot ${pN(u)}^{${n - 1}}\\cdot ${pN(a)}=${v}$.`,
              `At $x=${x0}$ the inner expression is $${u}$: $f'(${x0})=${n}\\cdot ${pN(u)}^{${n - 1}}\\cdot ${pN(a)}=${v}$.`,
            ),
          ],
          [
            T(
              'Bu murakkab funksiya: $u^{n}$, $u=' + inner + '$.',
              'Это сложная функция: $u^{n}$, $u=' + inner + '$.',
              'This is a composite function $u^{n}$ with $u=' + inner + '$.',
            ),
            T(
              "$(u^n)'=nu^{n-1}\\cdot u'$.",
              "$(u^n)'=nu^{n-1}\\cdot u'$.",
              "$(u^n)'=nu^{n-1}\\cdot u'$.",
            ),
            T(
              `Ichki funksiya hosilasi $${a}$.`,
              `Производная внутренней функции равна $${a}$.`,
              `The inner derivative is $${a}$.`,
            ),
          ],
          `((${pN(a)}*x${sN(b)})**${n}).diff(x).subs(x,${x0})`,
        );
      }
      if (kind === 1) {
        const a = r.nz(-4, 5);
        let b = r.int(-6, 6);
        const d = r.nz(-4, 4);
        if (a * d - b === 0) b += 1;
        let x0 = r.int(-3, 3);
        if (x0 + d === 0) x0 += 1;
        const nn = a * d - b;
        const dd = (x0 + d) ** 2;
        const numr = poly([a, 'x'], [b, '']);
        const den = poly([1, 'x'], [d, '']);
        return num(
          T(
            `$f(x)=\\frac{${numr}}{${den}}$ bo'lsa, $f'(${x0})$ ni toping.`,
            `Найдите $f'(${x0})$, если $f(x)=\\frac{${numr}}{${den}}$.`,
            `Given $f(x)=\\frac{${numr}}{${den}}$, find $f'(${x0})$.`,
          ),
          nn / dd,
          [
            T(
              `$f'(x)=\\frac{${a}(${den})-${pN(numr)}\\cdot1}{${pN(den)}^2}=\\frac{${nn}}{${pN(den)}^2}$`,
              `$f'(x)=\\frac{${a}(${den})-${pN(numr)}\\cdot1}{${pN(den)}^2}=\\frac{${nn}}{${pN(den)}^2}$`,
              `$f'(x)=\\frac{${a}(${den})-${pN(numr)}\\cdot1}{${pN(den)}^2}=\\frac{${nn}}{${pN(den)}^2}$`,
            ),
            T(
              `$f'(${x0})=\\frac{${nn}}{${dd}}=${frac(nn, dd)}$`,
              `$f'(${x0})=\\frac{${nn}}{${dd}}=${frac(nn, dd)}$`,
              `$f'(${x0})=\\frac{${nn}}{${dd}}=${frac(nn, dd)}$`,
            ),
          ],
          [
            T(
              "Bo'linmaning hosilasi formulasini qo'llang.",
              'Примените формулу производной частного.',
              'Use the quotient rule.',
            ),
            T(
              "$\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}$.",
              "$\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}$.",
              "$\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}$.",
            ),
            T(
              `Suratda $x$ qisqaradi va $${nn}$ qoladi.`,
              `В числителе $x$ сокращается, остаётся $${nn}$.`,
              `The $x$ terms in the numerator cancel, leaving $${nn}$.`,
            ),
          ],
          `((${a}*x${sN(b)})/(x${sN(d)})).diff(x).subs(x,${x0})`,
          fracPlain(nn, dd),
        );
      }
      const a = r.int(1, 6);
      const s = r.int(1, 5);
      const x0 = r.int(-3, 6);
      const b = s * s - a * x0;
      const inner = poly([a, 'x'], [b, '']);
      return num(
        T(
          `$f(x)=\\sqrt{${inner}}$ bo'lsa, $f'(${x0})$ ni toping.`,
          `Найдите $f'(${x0})$, если $f(x)=\\sqrt{${inner}}$.`,
          `Given $f(x)=\\sqrt{${inner}}$, find $f'(${x0})$.`,
        ),
        a / (2 * s),
        [
          T(
            `$f'(x)=\\frac{1}{2\\sqrt{${inner}}}\\cdot${a}$`,
            `$f'(x)=\\frac{1}{2\\sqrt{${inner}}}\\cdot${a}$`,
            `$f'(x)=\\frac{1}{2\\sqrt{${inner}}}\\cdot${a}$`,
          ),
          T(
            `$x=${x0}$: $\\sqrt{${s * s}}=${s}$, $f'(${x0})=\\frac{${a}}{${2 * s}}=${frac(a, 2 * s)}$`,
            `$x=${x0}$: $\\sqrt{${s * s}}=${s}$, $f'(${x0})=\\frac{${a}}{${2 * s}}=${frac(a, 2 * s)}$`,
            `$x=${x0}$: $\\sqrt{${s * s}}=${s}$, $f'(${x0})=\\frac{${a}}{${2 * s}}=${frac(a, 2 * s)}$`,
          ),
        ],
        [
          T(
            "$(\\sqrt u)'=\\frac{u'}{2\\sqrt u}$ formulasini eslang.",
            "Вспомните формулу $(\\sqrt u)'=\\frac{u'}{2\\sqrt u}$.",
            "Recall $(\\sqrt u)'=\\frac{u'}{2\\sqrt u}$.",
          ),
          T(`$u=${inner}$, $u'=${a}$.`, `$u=${inner}$, $u'=${a}$.`, `$u=${inner}$, $u'=${a}$.`),
          T(
            `$x=${x0}$ da $u=${s * s}$.`,
            `При $x=${x0}$ $u=${s * s}$.`,
            `At $x=${x0}$, $u=${s * s}$.`,
          ),
        ],
        `sqrt(${a}*x${sN(b)}).diff(x).subs(x,${x0})`,
        fracPlain(a, 2 * s),
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.nz(-4, 5);
        const b = r.int(-6, 6);
        const c = r.int(-2, 3);
        const v = a * (c + 1) + b;
        const lin = poly([a, 'x'], [b, '']);
        const ex = poly([1, 'x'], [-c, '']);
        return num(
          T(
            `$f(x)=${cv(pN(lin), 'e')}^{${ex}}$ bo'lsa, $f'(${c})$ ni toping.`,
            `Найдите $f'(${c})$, если $f(x)=${cv(pN(lin), 'e')}^{${ex}}$.`,
            `Given $f(x)=${cv(pN(lin), 'e')}^{${ex}}$, find $f'(${c})$.`,
          ),
          v,
          [
            T(
              `Ko'paytma hosilasi: $f'(x)=${cv(a, 'e')}^{${ex}}${sN(lin)}e^{${ex}}=${cv(pN(poly([a, 'x'], [a + b, ''])), 'e')}^{${ex}}$.`,
              `Производная произведения: $f'(x)=${cv(a, 'e')}^{${ex}}${sN(lin)}e^{${ex}}=${cv(pN(poly([a, 'x'], [a + b, ''])), 'e')}^{${ex}}$.`,
              `Product rule: $f'(x)=${cv(a, 'e')}^{${ex}}${sN(lin)}e^{${ex}}=${cv(pN(poly([a, 'x'], [a + b, ''])), 'e')}^{${ex}}$.`,
            ),
            T(
              `$x=${c}$ da $e^{0}=1$: $f'(${c})=${a}\\cdot ${pN(c)}${sN(a + b)}=${v}$.`,
              `При $x=${c}$ $e^{0}=1$: $f'(${c})=${a}\\cdot ${pN(c)}${sN(a + b)}=${v}$.`,
              `At $x=${c}$, $e^{0}=1$: $f'(${c})=${a}\\cdot ${pN(c)}${sN(a + b)}=${v}$.`,
            ),
          ],
          [
            T(
              "$(uv)'=u'v+uv'$ formulasidan foydalaning.",
              "Используйте $(uv)'=u'v+uv'$.",
              "Use $(uv)'=u'v+uv'$.",
            ),
            T(
              `$(e^{${ex}})'=e^{${ex}}$ (ichki hosila $1$).`,
              `$(e^{${ex}})'=e^{${ex}}$ (внутренняя производная $1$).`,
              `$(e^{${ex}})'=e^{${ex}}$ (inner derivative $1$).`,
            ),
            T(
              `$x=${c}$ da daraja ko'rsatkichi $0$ bo'ladi.`,
              `При $x=${c}$ показатель степени равен $0$.`,
              `At $x=${c}$ the exponent equals $0$.`,
            ),
          ],
          `((${a}*x${sN(b)})*exp(x-${pN(c)})).diff(x).subs(x,${c})`,
        );
      }
      if (kind === 1) {
        const a = r.nz(-4, 6);
        const b = r.int(1, 4);
        const x0 = r.int(1, 4);
        const c = r.int(1 - b * x0, 6);
        const k = r.int(-3, 3);
        const den = b * x0 + c;
        const nn = a * b + 2 * k * x0 * den;
        const inner = poly([b, 'x'], [c, '']);
        const f = `${co(a)}\\ln(${inner})${term(k, 'x^2')}`;
        return num(
          T(
            `$f(x)=${f}$ bo'lsa, $f'(${x0})$ ni toping.`,
            `Найдите $f'(${x0})$, если $f(x)=${f}$.`,
            `Given $f(x)=${f}$, find $f'(${x0})$.`,
          ),
          nn / den,
          [
            T(
              `$f'(x)=\\frac{${a}\\cdot${b}}{${inner}}${term(2 * k, 'x')}$`,
              `$f'(x)=\\frac{${a}\\cdot${b}}{${inner}}${term(2 * k, 'x')}$`,
              `$f'(x)=\\frac{${a}\\cdot${b}}{${inner}}${term(2 * k, 'x')}$`,
            ),
            T(
              `$f'(${x0})=\\frac{${a * b}}{${den}}${sN(2 * k)}\\cdot ${pN(x0)}=${frac(nn, den)}$`,
              `$f'(${x0})=\\frac{${a * b}}{${den}}${sN(2 * k)}\\cdot ${pN(x0)}=${frac(nn, den)}$`,
              `$f'(${x0})=\\frac{${a * b}}{${den}}${sN(2 * k)}\\cdot ${pN(x0)}=${frac(nn, den)}$`,
            ),
          ],
          [
            T(
              "$(\\ln u)'=\\frac{u'}{u}$ — murakkab funksiya.",
              "$(\\ln u)'=\\frac{u'}{u}$ — сложная функция.",
              "$(\\ln u)'=\\frac{u'}{u}$ — chain rule.",
            ),
            T(`$u=${inner}$, $u'=${b}$.`, `$u=${inner}$, $u'=${b}$.`, `$u=${inner}$, $u'=${b}$.`),
            T(
              `$x=${x0}$ da $u=${den}$; ikkinchi hadning hosilasi $${cv(2 * k, 'x')}$.`,
              `При $x=${x0}$ $u=${den}$; производная второго слагаемого $${cv(2 * k, 'x')}$.`,
              `At $x=${x0}$, $u=${den}$; the second term differentiates to $${cv(2 * k, 'x')}$.`,
            ),
          ],
          `(${a}*log(${b}*x${sN(c)})${sN(k)}*x**2).diff(x).subs(x,${x0})`,
          fracPlain(nn, den),
        );
      }
      // trig
      const a = r.nz(-4, 4);
      const b = r.nz(-4, 4);
      let k = r.int(1, 3);
      let m = r.int(1, 3);
      let j = r.pick(['6', '4', '3', '2']);
      const val = (jj: string, kk: number, mm: number) => {
        const x0 = Math.PI / Number(jj);
        return a * kk * Math.cos(kk * x0) - b * mm * Math.sin(mm * x0);
      };
      let v = val(j, k, m);
      for (let i = 0; i < 30 && Math.abs(v * 2 - Math.round(v * 2)) > 1e-9; i++) {
        j = r.pick(['6', '4', '3', '2']);
        k = r.int(1, 3);
        m = r.int(1, 3);
        v = val(j, k, m);
      }
      if (Math.abs(v * 2 - Math.round(v * 2)) > 1e-9) {
        j = '2';
        v = val(j, k, m);
      }
      v = Math.round(v * 2) / 2;
      const arg = (c: number) => (c === 1 ? 'x' : `${cv(c, 'x')}`);
      const f = `${co(a)}\\sin ${arg(k)}${term(b, `\\cos ${arg(m)}`)}`;
      const fp = `${a * k}\\cos ${arg(k)}${term(-b * m, `\\sin ${arg(m)}`)}`;
      const X = PI_LABEL[j] as string;
      return num(
        T(
          `$f(x)=${f}$ bo'lsa, $f'\\left(${X}\\right)$ ni toping.`,
          `Найдите $f'\\left(${X}\\right)$, если $f(x)=${f}$.`,
          `Given $f(x)=${f}$, find $f'\\left(${X}\\right)$.`,
        ),
        v,
        [
          T(`$f'(x)=${fp}$`, `$f'(x)=${fp}$`, `$f'(x)=${fp}$`),
          T(
            `$x=${X}$ ni qo'yamiz va jadval qiymatlaridan foydalanamiz: $f'\\left(${X}\\right)=${frac(Math.round(v * 2), 2)}$.`,
            `Подставляем $x=${X}$ и используем табличные значения: $f'\\left(${X}\\right)=${frac(Math.round(v * 2), 2)}$.`,
            `Substitute $x=${X}$ and use table values: $f'\\left(${X}\\right)=${frac(Math.round(v * 2), 2)}$.`,
          ),
        ],
        [
          T(
            "$(\\sin kx)'=k\\cos kx$, $(\\cos kx)'=-k\\sin kx$.",
            "$(\\sin kx)'=k\\cos kx$, $(\\cos kx)'=-k\\sin kx$.",
            "$(\\sin kx)'=k\\cos kx$, $(\\cos kx)'=-k\\sin kx$.",
          ),
          T(`$f'(x)=${fp}$.`, `$f'(x)=${fp}$.`, `$f'(x)=${fp}$.`),
          T(
            `$${k}\\cdot${X}$ va $${m}\\cdot${X}$ burchaklarning qiymatlarini toping.`,
            `Найдите значения для углов $${k}\\cdot${X}$ и $${m}\\cdot${X}$.`,
            `Evaluate at the angles $${k}\\cdot${X}$ and $${m}\\cdot${X}$.`,
          ),
        ],
        `(${a}*sin(${k}*x)${sN(b)}*cos(${m}*x)).diff(x).subs(x,pi/${j})`,
        fracPlain(Math.round(v * 2), 2),
      );
    },
  },
};

/* =====================================================================
 * Applications of derivatives
 * ===================================================================== */
function cubic(r: Rng) {
  let r1 = r.int(-4, 3);
  let r2 = r1 + 2 * r.int(1, 3);
  if (r2 > 6) {
    r1 -= 2;
    r2 -= 2;
  }
  const sg = r.pick([1, -1]);
  const S = r1 + r2;
  const P = r1 * r2;
  const B = (sg * -3 * S) / 2;
  const C = sg * 3 * P;
  const Dd = r.int(-9, 9);
  const f = (x: number) => sg * x ** 3 + B * x * x + C * x + Dd;
  const tex = poly([sg, 'x^3'], [B, 'x^2'], [C, 'x'], [Dd, '']);
  const sym = `(${sg}*x**3${sN(B)}*x**2${sN(C)}*x${sN(Dd)})`;
  const fp = poly([3 * sg, 'x^2'], [2 * B, 'x'], [C, '']);
  return { r1, r2, sg, f, tex, sym, fp, B, C, Dd };
}

const derivativeApps: SkillDef = {
  id: 'g11-derivative-apps',
  title: T('Hosilaning tatbiqlari', 'Применение производной', 'Applications of derivatives'),
  theory: T(
    `Urinma tenglamasi: $y=f(x_0)+f'(x_0)(x-x_0)$; burchak koeffitsiyenti $k=f'(x_0)=\\tan\\alpha$. Monotonlik: oraliqda $f'(x)>0$ bo'lsa funksiya o'sadi, $f'(x)<0$ bo'lsa kamayadi. Kritik nuqtalarda $f'(x)=0$ yoki hosila mavjud emas. Agar $x_0$ nuqtadan o'tishda $f'$ ishorasi $+$ dan $-$ ga o'zgarsa — maksimum nuqtasi, $-$ dan $+$ ga — minimum nuqtasi. Kesmadagi eng katta va eng kichik qiymat: 1) $f'(x)=0$ ni yechamiz; 2) kesmaga tegishli kritik nuqtalarni olamiz; 3) ularda va kesma uchlarida $f$ qiymatlarini hisoblab, solishtiramiz. Misol: $f(x)=x^3-3x^2$, $[-1;3]$: $f'(x)=3x^2-6x=0\\Rightarrow x=0,\\ x=2$; $f(-1)=-4$, $f(0)=0$, $f(2)=-4$, $f(3)=0$; eng katta $0$, eng kichik $-4$. Tipik xato: maksimum nuqtasini (abssissani) maksimum qiymati (ordinata) bilan adashtirish yoki kesma uchlaridagi qiymatlarni tekshirmaslik.`,
    `Уравнение касательной: $y=f(x_0)+f'(x_0)(x-x_0)$; угловой коэффициент $k=f'(x_0)=\\tan\\alpha$. Монотонность: если на промежутке $f'(x)>0$, функция возрастает, если $f'(x)<0$ — убывает. В критических точках $f'(x)=0$ или производная не существует. Если при переходе через $x_0$ знак $f'$ меняется с $+$ на $-$ — это точка максимума, с $-$ на $+$ — точка минимума. Наибольшее и наименьшее значения на отрезке: 1) решаем $f'(x)=0$; 2) берём критические точки, принадлежащие отрезку; 3) вычисляем $f$ в них и на концах отрезка и сравниваем. Пример: $f(x)=x^3-3x^2$ на $[-1;3]$: $f'(x)=3x^2-6x=0\\Rightarrow x=0,\\ x=2$; $f(-1)=-4$, $f(0)=0$, $f(2)=-4$, $f(3)=0$; наибольшее $0$, наименьшее $-4$. Типичная ошибка: путать точку максимума (абсциссу) со значением максимума (ординатой) или не проверять концы отрезка.`,
    `Tangent line: $y=f(x_0)+f'(x_0)(x-x_0)$; its slope is $k=f'(x_0)=\\tan\\alpha$. Monotonicity: where $f'(x)>0$ the function increases, where $f'(x)<0$ it decreases. At critical points $f'(x)=0$ or the derivative does not exist. If $f'$ changes sign from $+$ to $-$ at $x_0$, it is a local maximum point; from $-$ to $+$, a local minimum point. Greatest and least values on a closed interval: 1) solve $f'(x)=0$; 2) keep the critical points inside the interval; 3) evaluate $f$ there and at the endpoints and compare. Example: $f(x)=x^3-3x^2$ on $[-1;3]$: $f'(x)=3x^2-6x=0\\Rightarrow x=0,\\ x=2$; $f(-1)=-4$, $f(0)=0$, $f(2)=-4$, $f(3)=0$; the greatest value is $0$ and the least is $-4$. Typical mistakes: confusing the maximum point ($x$) with the maximum value ($y$), or forgetting to check the endpoints.`,
  ),
  templates: {
    easy: (r) => {
      const a = r.nz(-3, 3);
      const b = r.int(-6, 6);
      const c = r.int(-8, 8);
      const x0 = r.nz(-3, 3);
      const askK = r.int(0, 1) === 0;
      const f = poly([a, 'x^2'], [b, 'x'], [c, '']);
      const k = 2 * a * x0 + b;
      const y0 = a * x0 * x0 + b * x0 + c;
      const m = y0 - k * x0;
      const sym = `(${a}*x**2${sN(b)}*x${sN(c)})`;
      const what = askK ? 'k' : 'm';
      return num(
        T(
          `$f(x)=${f}$ funksiya grafigiga $x_0=${x0}$ nuqtada o'tkazilgan urinma $y=kx+m$ ko'rinishida. $${what}$ ni toping.`,
          `Касательная к графику $f(x)=${f}$ в точке $x_0=${x0}$ имеет вид $y=kx+m$. Найдите $${what}$.`,
          `The tangent to the graph of $f(x)=${f}$ at $x_0=${x0}$ is $y=kx+m$. Find $${what}$.`,
        ),
        askK ? k : m,
        [
          T(
            `$f'(x)=${poly([2 * a, 'x'], [b, ''])}$, $k=f'(${x0})=${k}$; $f(${x0})=${y0}$.`,
            `$f'(x)=${poly([2 * a, 'x'], [b, ''])}$, $k=f'(${x0})=${k}$; $f(${x0})=${y0}$.`,
            `$f'(x)=${poly([2 * a, 'x'], [b, ''])}$, $k=f'(${x0})=${k}$; $f(${x0})=${y0}$.`,
          ),
          T(
            `$y=${y0}${sN(k)}(x-${pN(x0)})=${poly([k, 'x'], [m, ''])}$, ya'ni $k=${k}$, $m=${m}$.`,
            `$y=${y0}${sN(k)}(x-${pN(x0)})=${poly([k, 'x'], [m, ''])}$, т.е. $k=${k}$, $m=${m}$.`,
            `$y=${y0}${sN(k)}(x-${pN(x0)})=${poly([k, 'x'], [m, ''])}$, so $k=${k}$, $m=${m}$.`,
          ),
        ],
        [
          T(
            `Urinma tenglamasi: $y=f(${x0})+f'(${x0})(x-${pN(x0)})$.`,
            `Уравнение касательной: $y=f(${x0})+f'(${x0})(x-${pN(x0)})$.`,
            `Tangent line: $y=f(${x0})+f'(${x0})(x-${pN(x0)})$.`,
          ),
          T(
            `$f'(x)=${poly([2 * a, 'x'], [b, ''])}$ — $f'(${x0})$ va $f(${x0})$ ni hisoblang.`,
            `$f'(x)=${poly([2 * a, 'x'], [b, ''])}$ — вычислите $f'(${x0})$ и $f(${x0})$.`,
            `$f'(x)=${poly([2 * a, 'x'], [b, ''])}$ — compute $f'(${x0})$ and $f(${x0})$.`,
          ),
          askK
            ? T(
                `$k$ — $x$ oldidagi koeffitsiyent, ya'ni $f'(${x0})$.`,
                `$k$ — коэффициент при $x$, т. е. $f'(${x0})$.`,
                `$k$ is the coefficient of $x$, i.e. $f'(${x0})$.`,
              )
            : T(
                `Qavslarni oching: $m=f(${x0})-${pN(x0)}\\cdot f'(${x0})$.`,
                `Раскройте скобки: $m=f(${x0})-${pN(x0)}\\cdot f'(${x0})$.`,
                `Expand: $m=f(${x0})-${pN(x0)}\\cdot f'(${x0})$.`,
              ),
        ],
        askK ? `${sym}.diff(x).subs(x,${x0})` : `(${sym}-x*${sym}.diff(x)).subs(x,${x0})`,
      );
    },
    medium: (r) => {
      const { r1, r2, sg, tex, sym, fp } = cubic(r);
      const askMax = r.int(0, 1) === 0;
      const maxPt = sg > 0 ? r1 : r2;
      const minPt = sg > 0 ? r2 : r1;
      const ans = askMax ? maxPt : minPt;
      const w = askMax
        ? T('maksimum', 'максимума', 'maximum')
        : T('minimum', 'минимума', 'minimum');
      const signs = sg > 0 ? '+,\\ -,\\ +' : '-,\\ +,\\ -';
      return num(
        T(
          `$f(x)=${tex}$ funksiyaning ${w.uz} nuqtasini toping.`,
          `Найдите точку ${w.ru} функции $f(x)=${tex}$.`,
          `Find the local ${w.en} point of $f(x)=${tex}$.`,
        ),
        ans,
        [
          T(
            `$f'(x)=${fp}=${3 * sg}(x-${pN(r1)})(x-${pN(r2)})$; kritik nuqtalar $x=${r1}$, $x=${r2}$.`,
            `$f'(x)=${fp}=${3 * sg}(x-${pN(r1)})(x-${pN(r2)})$; критические точки $x=${r1}$, $x=${r2}$.`,
            `$f'(x)=${fp}=${3 * sg}(x-${pN(r1)})(x-${pN(r2)})$; critical points $x=${r1}$, $x=${r2}$.`,
          ),
          T(
            `$f'$ ishoralari: $${signs}$. Maksimum: $x=${maxPt}$, minimum: $x=${minPt}$.`,
            `Знаки $f'$: $${signs}$. Максимум: $x=${maxPt}$, минимум: $x=${minPt}$.`,
            `Signs of $f'$: $${signs}$. Maximum at $x=${maxPt}$, minimum at $x=${minPt}$.`,
          ),
        ],
        [
          T(
            'Hosilani topib, nolga tenglang.',
            'Найдите производную и приравняйте к нулю.',
            'Find the derivative and set it to zero.',
          ),
          T(
            `$f'(x)=${fp}$ kvadrat uchhadining ildizlarini toping.`,
            `Найдите корни квадратного трёхчлена $f'(x)=${fp}$.`,
            `Find the roots of the quadratic $f'(x)=${fp}$.`,
          ),
          T(
            "$f'$ ishorasi $+$ dan $-$ ga o'tgan joy — maksimum, $-$ dan $+$ ga — minimum.",
            "Смена знака $f'$ с $+$ на $-$ — максимум, с $-$ на $+$ — минимум.",
            "Sign change of $f'$ from $+$ to $-$ is a maximum, from $-$ to $+$ a minimum.",
          ),
        ],
        `[s for s in solve(${sym}.diff(x),x) if ${sym}.diff(x,2).subs(x,s)${askMax ? '<' : '>'}0][0]`,
      );
    },
    hard: (r) => {
      const { r1, r2, f, tex, sym, fp, sg } = cubic(r);
      const askMax = r.int(0, 1) === 0;
      const mode = r.int(0, 2);
      let A: number;
      let B: number;
      if (mode === 0) {
        A = r1 - r.int(1, 2);
        B = r2 + r.int(0, 2);
      } else if (mode === 1) {
        A = r1 - r.int(1, 3);
        B = r1 + 1;
      } else {
        A = r2 - 1;
        B = r2 + r.int(1, 3);
      }
      const crit = [r1, r2].filter((c) => c >= A && c <= B);
      const pts = [A, B, ...crit];
      const vals = pts.map(f);
      const ans = askMax ? Math.max(...vals) : Math.min(...vals);
      const list = pts.map((p, i) => `f(${p})=${vals[i]}`).join(',\\ ');
      const w = askMax
        ? T('eng katta', 'наибольшее', 'greatest')
        : T('eng kichik', 'наименьшее', 'least');
      return num(
        T(
          `$f(x)=${tex}$ funksiyaning $[${A};\\ ${B}]$ kesmadagi ${w.uz} qiymatini toping.`,
          `Найдите ${w.ru} значение функции $f(x)=${tex}$ на отрезке $[${A};\\ ${B}]$.`,
          `Find the ${w.en} value of $f(x)=${tex}$ on the interval $[${A};\\ ${B}]$.`,
        ),
        ans,
        [
          T(
            `$f'(x)=${fp}=${3 * sg}(x-${pN(r1)})(x-${pN(r2)})$, kritik nuqtalar: $${r1}$ va $${r2}$; kesmaga tegishlilari: $${crit.join(',\\ ') || '—'}$.`,
            `$f'(x)=${fp}=${3 * sg}(x-${pN(r1)})(x-${pN(r2)})$, критические точки: $${r1}$ и $${r2}$; на отрезке: $${crit.join(',\\ ') || '—'}$.`,
            `$f'(x)=${fp}=${3 * sg}(x-${pN(r1)})(x-${pN(r2)})$, critical points $${r1}$ and $${r2}$; inside the interval: $${crit.join(',\\ ') || '—'}$.`,
          ),
          T(`Qiymatlar: $${list}$.`, `Значения: $${list}$.`, `Values: $${list}$.`),
          T(`Javob: $${ans}$.`, `Ответ: $${ans}$.`, `Answer: $${ans}$.`),
        ],
        [
          T(
            "Kritik nuqtalarni toping: $f'(x)=0$.",
            "Найдите критические точки: $f'(x)=0$.",
            "Find the critical points: $f'(x)=0$.",
          ),
          T(
            'Faqat kesmaga tegishli kritik nuqtalarni qoldiring.',
            'Оставьте только критические точки, лежащие на отрезке.',
            'Keep only the critical points that lie in the interval.',
          ),
          T(
            `Ularda va uchlarda ($x=${A}$, $x=${B}$) qiymatlarni hisoblab solishtiring.`,
            `Вычислите значения в них и на концах ($x=${A}$, $x=${B}$) и сравните.`,
            `Evaluate there and at the endpoints ($x=${A}$, $x=${B}$) and compare.`,
          ),
        ],
        `${askMax ? 'Max' : 'Min'}(*[${sym}.subs(x,v) for v in [${A},${B}]+[s for s in solve(${sym}.diff(x),x) if ${A}<=s<=${B}]])`,
      );
    },
  },
};

/* =====================================================================
 * Antiderivatives and integrals
 * ===================================================================== */
const integral: SkillDef = {
  id: 'g11-integral',
  title: T(
    "Boshlang'ich funksiya va integral",
    'Первообразная и интеграл',
    'Antiderivatives and integrals',
  ),
  theory: T(
    `$F'(x)=f(x)$ bo'lsa, $F$ funksiya $f$ ning boshlang'ich funksiyasi deyiladi; barcha boshlang'ichlar $F(x)+C$. Jadval: $\\int x^n dx=\\frac{x^{n+1}}{n+1}+C$ ($n\\ne-1$), $\\int\\frac{dx}{x}=\\ln|x|+C$, $\\int e^x dx=e^x+C$, $\\int\\sin x\\,dx=-\\cos x+C$, $\\int\\cos x\\,dx=\\sin x+C$, $\\int\\cos kx\\,dx=\\frac1k\\sin kx+C$. Nyuton–Leybnits formulasi: $\\int_a^b f(x)dx=F(b)-F(a)$. Egri chiziqli trapetsiya yuzi ($f\\ge0$): $S=\\int_a^b f(x)dx$; ikki chiziq orasidagi yuz: $S=\\int_a^b (f(x)-g(x))dx$, bu yerda $f\\ge g$, $a$, $b$ — kesishish nuqtalari. Misol: $\\int_0^2(3x^2-2x)dx=(x^3-x^2)\\big|_0^2=8-4=4$. Misol: $y=x^2$ va $y=2x$ orasidagi yuz: kesishish $x=0$, $x=2$; $S=\\int_0^2(2x-x^2)dx=4-\\frac83=\\frac43$. Tipik xato: $F(b)-F(a)$ o'rniga $F(a)-F(b)$ olish yoki yuz hisoblashda qaysi grafik yuqorida ekanini tekshirmaslik.`,
    `Функция $F$ называется первообразной для $f$, если $F'(x)=f(x)$; все первообразные имеют вид $F(x)+C$. Таблица: $\\int x^n dx=\\frac{x^{n+1}}{n+1}+C$ ($n\\ne-1$), $\\int\\frac{dx}{x}=\\ln|x|+C$, $\\int e^x dx=e^x+C$, $\\int\\sin x\\,dx=-\\cos x+C$, $\\int\\cos x\\,dx=\\sin x+C$, $\\int\\cos kx\\,dx=\\frac1k\\sin kx+C$. Формула Ньютона–Лейбница: $\\int_a^b f(x)dx=F(b)-F(a)$. Площадь криволинейной трапеции ($f\\ge0$): $S=\\int_a^b f(x)dx$; площадь между линиями: $S=\\int_a^b (f(x)-g(x))dx$, где $f\\ge g$, $a$, $b$ — точки пересечения. Пример: $\\int_0^2(3x^2-2x)dx=(x^3-x^2)\\big|_0^2=8-4=4$. Пример: площадь между $y=x^2$ и $y=2x$: пересечения $x=0$, $x=2$; $S=\\int_0^2(2x-x^2)dx=4-\\frac83=\\frac43$. Типичная ошибка: брать $F(a)-F(b)$ вместо $F(b)-F(a)$ или не проверять, какой график выше.`,
    `$F$ is an antiderivative of $f$ if $F'(x)=f(x)$; all antiderivatives are $F(x)+C$. Table: $\\int x^n dx=\\frac{x^{n+1}}{n+1}+C$ ($n\\ne-1$), $\\int\\frac{dx}{x}=\\ln|x|+C$, $\\int e^x dx=e^x+C$, $\\int\\sin x\\,dx=-\\cos x+C$, $\\int\\cos x\\,dx=\\sin x+C$, $\\int\\cos kx\\,dx=\\frac1k\\sin kx+C$. Newton–Leibniz formula: $\\int_a^b f(x)dx=F(b)-F(a)$. Area under a curve ($f\\ge0$): $S=\\int_a^b f(x)dx$; area between curves: $S=\\int_a^b (f(x)-g(x))dx$ where $f\\ge g$ and $a$, $b$ are the intersection points. Example: $\\int_0^2(3x^2-2x)dx=(x^3-x^2)\\big|_0^2=8-4=4$. Example: the area between $y=x^2$ and $y=2x$: they meet at $x=0$, $x=2$; $S=\\int_0^2(2x-x^2)dx=4-\\frac83=\\frac43$. Typical mistakes: computing $F(a)-F(b)$ instead of $F(b)-F(a)$, or not checking which graph is on top.`,
  ),
  templates: {
    easy: (r) => {
      const a = r.int(-2, 3);
      const b = r.int(-3, 3);
      const c = r.int(-6, 6);
      const fT = poly([3 * a, 'x^2'], [2 * b, 'x'], [c, '']);
      const FT = poly([a, 'x^3'], [b, 'x^2'], [c, 'x']);
      const F = (x: number) => a * x ** 3 + b * x * x + c * x;
      const fS = `(${3 * a}*x**2${sN(2 * b)}*x${sN(c)})`;
      if (r.int(0, 1) === 0 || fT === '0') {
        const p = r.int(-2, 1);
        const q = p + r.int(1, 3);
        const v = F(q) - F(p);
        return num(
          T(
            `Hisoblang: $\\int_{${p}}^{${q}}(${fT === '0' ? '0' : fT})\\,dx$`,
            `Вычислите: $\\int_{${p}}^{${q}}(${fT === '0' ? '0' : fT})\\,dx$`,
            `Compute $\\int_{${p}}^{${q}}(${fT === '0' ? '0' : fT})\\,dx$.`,
          ),
          v,
          [
            T(
              `Boshlang'ich: $F(x)=${FT}$.`,
              `Первообразная: $F(x)=${FT}$.`,
              `Antiderivative: $F(x)=${FT}$.`,
            ),
            T(
              `$F(${q})-F(${p})=${F(q)}-${pN(F(p))}=${v}$`,
              `$F(${q})-F(${p})=${F(q)}-${pN(F(p))}=${v}$`,
              `$F(${q})-F(${p})=${F(q)}-${pN(F(p))}=${v}$`,
            ),
          ],
          [
            T(
              'Har bir had uchun $\\int x^n dx=\\frac{x^{n+1}}{n+1}$.',
              'Для каждого слагаемого $\\int x^n dx=\\frac{x^{n+1}}{n+1}$.',
              'For each term, $\\int x^n dx=\\frac{x^{n+1}}{n+1}$.',
            ),
            T(`$F(x)=${FT}$.`, `$F(x)=${FT}$.`, `$F(x)=${FT}$.`),
            T(
              'Nyuton–Leybnits: yuqori chegaradagi qiymatdan pastkisini ayiring.',
              'Ньютон–Лейбниц: из значения на верхнем пределе вычтите значение на нижнем.',
              'Newton–Leibniz: subtract the value at the lower limit from the value at the upper limit.',
            ),
          ],
          `${fS}.integrate((x,${p},${q}))`,
        );
      }
      const x1 = r.int(-1, 1);
      let x2 = r.int(-2, 3);
      if (x2 === x1) x2 = x1 + 2;
      const y1 = r.int(-9, 9);
      const C0 = y1 - F(x1);
      const v = F(x2) + C0;
      return num(
        T(
          `$F(x)$ — $f(x)=${fT}$ funksiyaning boshlang'ich funksiyasi va $F(${x1})=${y1}$. $F(${x2})$ ni toping.`,
          `$F(x)$ — первообразная функции $f(x)=${fT}$, причём $F(${x1})=${y1}$. Найдите $F(${x2})$.`,
          `$F(x)$ is the antiderivative of $f(x)=${fT}$ with $F(${x1})=${y1}$. Find $F(${x2})$.`,
        ),
        v,
        [
          T(
            `$F(x)=${FT}+C$; $F(${x1})=${F(x1)}+C=${y1}\\Rightarrow C=${C0}$.`,
            `$F(x)=${FT}+C$; $F(${x1})=${F(x1)}+C=${y1}\\Rightarrow C=${C0}$.`,
            `$F(x)=${FT}+C$; $F(${x1})=${F(x1)}+C=${y1}\\Rightarrow C=${C0}$.`,
          ),
          T(
            `$F(${x2})=${F(x2)}${sN(C0)}=${v}$`,
            `$F(${x2})=${F(x2)}${sN(C0)}=${v}$`,
            `$F(${x2})=${F(x2)}${sN(C0)}=${v}$`,
          ),
        ],
        [
          T(
            "Umumiy boshlang'ichni $+C$ bilan yozing.",
            'Запишите общий вид первообразной с $+C$.',
            'Write the general antiderivative with $+C$.',
          ),
          T(
            `$C$ ni $F(${x1})=${y1}$ shartidan toping.`,
            `Найдите $C$ из условия $F(${x1})=${y1}$.`,
            `Find $C$ from $F(${x1})=${y1}$.`,
          ),
          T(
            `So'ng $x=${x2}$ ni qo'ying.`,
            `Затем подставьте $x=${x2}$.`,
            `Then substitute $x=${x2}$.`,
          ),
        ],
        `${fS}.integrate(x).subs(x,${x2})-${fS}.integrate(x).subs(x,${x1})${sN(y1)}`,
      );
    },
    medium: (r) => {
      const r1 = r.int(-3, 2);
      const r2 = r1 + r.int(1, 4);
      const B = r.int(-4, 4);
      const C = r.int(-5, 5);
      const Dl = B + r1 + r2;
      const E = C - r1 * r2;
      const par = poly([1, 'x^2'], [B, 'x'], [C, '']);
      const line = poly([Dl, 'x'], [E, '']);
      const L = r2 - r1;
      const diff = poly([-1, 'x^2'], [r1 + r2, 'x'], [-r1 * r2, '']);
      return num(
        T(
          `$y=${par}$ parabola va $y=${line}$ to'g'ri chiziq bilan chegaralangan shakl yuzini toping.`,
          `Найдите площадь фигуры, ограниченной параболой $y=${par}$ и прямой $y=${line}$.`,
          `Find the area of the region bounded by the parabola $y=${par}$ and the line $y=${line}$.`,
        ),
        L ** 3 / 6,
        [
          T(
            `Kesishish: $${par}=${line}\\Rightarrow (x-${pN(r1)})(x-${pN(r2)})=0$, $x=${r1}$, $x=${r2}$.`,
            `Пересечения: $${par}=${line}\\Rightarrow (x-${pN(r1)})(x-${pN(r2)})=0$, $x=${r1}$, $x=${r2}$.`,
            `Intersections: $${par}=${line}\\Rightarrow (x-${pN(r1)})(x-${pN(r2)})=0$, so $x=${r1}$, $x=${r2}$.`,
          ),
          T(
            `Oraliqda to'g'ri chiziq yuqorida: $S=\\int_{${r1}}^{${r2}}(${diff})\\,dx=\\frac{(${r2}-${pN(r1)})^3}{6}=${frac(L ** 3, 6)}$.`,
            `На отрезке прямая выше: $S=\\int_{${r1}}^{${r2}}(${diff})\\,dx=\\frac{(${r2}-${pN(r1)})^3}{6}=${frac(L ** 3, 6)}$.`,
            `The line is on top in between: $S=\\int_{${r1}}^{${r2}}(${diff})\\,dx=\\frac{(${r2}-${pN(r1)})^3}{6}=${frac(L ** 3, 6)}$.`,
          ),
        ],
        [
          T(
            'Avval grafiklarning kesishish nuqtalarini toping.',
            'Сначала найдите точки пересечения графиков.',
            'First find where the graphs intersect.',
          ),
          T(
            "Kesishish nuqtalari orasida qaysi grafik yuqorida? (Masalan, o'rtadagi nuqtani tekshiring.)",
            'Какой график выше между точками пересечения? (Проверьте среднюю точку.)',
            'Which graph is on top between the intersections? (Test a middle point.)',
          ),
          T(
            `$S=\\int_{${r1}}^{${r2}}\\big(${pN(line)}-${pN(par)}\\big)dx$.`,
            `$S=\\int_{${r1}}^{${r2}}\\big(${pN(line)}-${pN(par)}\\big)dx$.`,
            `$S=\\int_{${r1}}^{${r2}}\\big(${pN(line)}-${pN(par)}\\big)dx$.`,
          ),
        ],
        `((${Dl}*x${sN(E)})-(x**2${sN(B)}*x${sN(C)})).integrate((x,${r1},${r2}))`,
        fracPlain(L ** 3, 6),
      );
    },
    hard: (r) => {
      const kind = r.int(0, 3);
      if (kind === 0) {
        const opts = [
          {
            ex: (a: number) => `${co(a)}\\sin x`,
            s: (a: number) => `${a}*sin(x)`,
            up: 'pi',
            upT: '\\pi',
            v: (a: number) => 2 * a,
            F: '-\\cos x',
            n: 2,
            d: 1,
          },
          {
            ex: (a: number) => `${co(a)}\\cos 2x`,
            s: (a: number) => `${a}*cos(2*x)`,
            up: 'pi/4',
            upT: '\\frac{\\pi}{4}',
            v: (a: number) => a / 2,
            F: '\\frac12\\sin 2x',
            n: 1,
            d: 2,
          },
          {
            ex: (a: number) => `${co(a)}\\cos 3x`,
            s: (a: number) => `${a}*cos(3*x)`,
            up: 'pi/6',
            upT: '\\frac{\\pi}{6}',
            v: (a: number) => a / 3,
            F: '\\frac13\\sin 3x',
            n: 1,
            d: 3,
          },
          {
            ex: (a: number) => `${co(a)}\\sin 2x`,
            s: (a: number) => `${a}*sin(2*x)`,
            up: 'pi/2',
            upT: '\\frac{\\pi}{2}',
            v: (a: number) => a,
            F: '-\\frac12\\cos 2x',
            n: 1,
            d: 1,
          },
          {
            ex: (a: number) => `${co(a)}\\cos x`,
            s: (a: number) => `${a}*cos(x)`,
            up: 'pi/2',
            upT: '\\frac{\\pi}{2}',
            v: (a: number) => a,
            F: '\\sin x',
            n: 1,
            d: 1,
          },
        ];
        const o = r.pick(opts);
        const a = r.int(1, 9);
        const val = o.v(a);
        return num(
          T(
            `Hisoblang: $\\int_{0}^{${o.upT}}${o.ex(a)}\\,dx$`,
            `Вычислите: $\\int_{0}^{${o.upT}}${o.ex(a)}\\,dx$`,
            `Compute $\\int_{0}^{${o.upT}}${o.ex(a)}\\,dx$.`,
          ),
          val,
          [
            T(
              `Boshlang'ich: $${a}\\cdot\\left(${o.F}\\right)$.`,
              `Первообразная: $${a}\\cdot\\left(${o.F}\\right)$.`,
              `Antiderivative: $${a}\\cdot\\left(${o.F}\\right)$.`,
            ),
            T(
              `Chegaralarni qo'yamiz: $${a}\\cdot${frac(o.n, o.d)}=${frac(a * o.n, o.d)}$.`,
              `Подставляем пределы: $${a}\\cdot${frac(o.n, o.d)}=${frac(a * o.n, o.d)}$.`,
              `Apply the limits: $${a}\\cdot${frac(o.n, o.d)}=${frac(a * o.n, o.d)}$.`,
            ),
          ],
          [
            T(
              '$\\int\\sin kx\\,dx=-\\frac1k\\cos kx$, $\\int\\cos kx\\,dx=\\frac1k\\sin kx$.',
              '$\\int\\sin kx\\,dx=-\\frac1k\\cos kx$, $\\int\\cos kx\\,dx=\\frac1k\\sin kx$.',
              '$\\int\\sin kx\\,dx=-\\frac1k\\cos kx$, $\\int\\cos kx\\,dx=\\frac1k\\sin kx$.',
            ),
            T(
              `Boshlang'ich: $${a}\\cdot\\left(${o.F}\\right)$.`,
              `Первообразная: $${a}\\cdot\\left(${o.F}\\right)$.`,
              `Antiderivative: $${a}\\cdot\\left(${o.F}\\right)$.`,
            ),
            T(
              `$x=${o.upT}$ va $x=0$ dagi qiymatlar ayirmasini oling.`,
              `Возьмите разность значений при $x=${o.upT}$ и $x=0$.`,
              `Take the difference of values at $x=${o.upT}$ and $x=0$.`,
            ),
          ],
          `${pN(o.s(a))}.integrate((x,0,${o.up}))`,
          fracPlain(a * o.n, o.d),
        );
      }
      if (kind === 1) {
        const a = r.int(2, 9);
        const k = r.int(1, 4);
        const up = k === 1 ? 'e' : `e^{${k}}`;
        return num(
          T(
            `Hisoblang: $\\int_{1}^{${up}}\\frac{${a}}{x}\\,dx$`,
            `Вычислите: $\\int_{1}^{${up}}\\frac{${a}}{x}\\,dx$`,
            `Compute $\\int_{1}^{${up}}\\frac{${a}}{x}\\,dx$.`,
          ),
          a * k,
          [
            T(
              `$\\int\\frac{${a}}{x}dx=${a}\\ln x$.`,
              `$\\int\\frac{${a}}{x}dx=${a}\\ln x$.`,
              `$\\int\\frac{${a}}{x}dx=${a}\\ln x$.`,
            ),
            T(
              `$${a}(\\ln ${up}-\\ln1)=${a}\\cdot${k}=${a * k}$`,
              `$${a}(\\ln ${up}-\\ln1)=${a}\\cdot${k}=${a * k}$`,
              `$${a}(\\ln ${up}-\\ln1)=${a}\\cdot${k}=${a * k}$`,
            ),
          ],
          [
            T(
              "$\\frac1x$ ning boshlang'ichi — $\\ln x$.",
              'Первообразная $\\frac1x$ — это $\\ln x$.',
              'The antiderivative of $\\frac1x$ is $\\ln x$.',
            ),
            T(
              `$\\ln ${up}=${k}$, $\\ln 1=0$.`,
              `$\\ln ${up}=${k}$, $\\ln 1=0$.`,
              `$\\ln ${up}=${k}$, $\\ln 1=0$.`,
            ),
            T(
              `Natijani $${a}$ ga ko'paytiring.`,
              `Умножьте результат на $${a}$.`,
              `Multiply by $${a}$.`,
            ),
          ],
          `(${a}/x).integrate((x,1,exp(${k})))`,
        );
      }
      if (kind === 2) {
        const a = r.int(1, 6);
        const k = r.int(2, 9);
        return num(
          T(
            `Hisoblang: $\\int_{0}^{\\ln ${k}}${co(a)}e^{x}\\,dx$`,
            `Вычислите: $\\int_{0}^{\\ln ${k}}${co(a)}e^{x}\\,dx$`,
            `Compute $\\int_{0}^{\\ln ${k}}${co(a)}e^{x}\\,dx$.`,
          ),
          a * (k - 1),
          [
            T(
              `Boshlang'ich: $${cv(a, 'e')}^x$.`,
              `Первообразная: $${cv(a, 'e')}^x$.`,
              `Antiderivative: $${cv(a, 'e')}^x$.`,
            ),
            T(
              `$${a}(e^{\\ln ${k}}-e^0)=${a}(${k}-1)=${a * (k - 1)}$`,
              `$${a}(e^{\\ln ${k}}-e^0)=${a}(${k}-1)=${a * (k - 1)}$`,
              `$${a}(e^{\\ln ${k}}-e^0)=${a}(${k}-1)=${a * (k - 1)}$`,
            ),
          ],
          [
            T(
              "$e^x$ ning boshlang'ichi — o'zi.",
              'Первообразная $e^x$ — она сама.',
              'The antiderivative of $e^x$ is itself.',
            ),
            T(`$e^{\\ln ${k}}=${k}$.`, `$e^{\\ln ${k}}=${k}$.`, `$e^{\\ln ${k}}=${k}$.`),
            T(
              '$e^0=1$ ni ayirishni unutmang.',
              'Не забудьте вычесть $e^0=1$.',
              'Remember to subtract $e^0=1$.',
            ),
          ],
          `(${a}*exp(x)).integrate((x,0,log(${k})))`,
        );
      }
      const t0 = r.int(1, 6);
      const p = r.int(1 - t0, 5);
      const m = t0 * t0 + p * t0;
      const integrand = poly([2, 'x'], [p, '']);
      const other = -p - t0;
      return num(
        T(
          `$\\int_{0}^{t}(${integrand})\\,dx=${m}$ tenglikni qanoatlantiruvchi musbat $t$ ni toping.`,
          `Найдите положительное $t$, для которого $\\int_{0}^{t}(${integrand})\\,dx=${m}$.`,
          `Find the positive $t$ such that $\\int_{0}^{t}(${integrand})\\,dx=${m}$.`,
        ),
        t0,
        [
          T(
            `$\\int_0^t(${integrand})dx=${poly([1, 't^2'], [p, 't'])}$, demak $${poly([1, 't^2'], [p, 't'], [-m, ''])}=0$.`,
            `$\\int_0^t(${integrand})dx=${poly([1, 't^2'], [p, 't'])}$, значит $${poly([1, 't^2'], [p, 't'], [-m, ''])}=0$.`,
            `$\\int_0^t(${integrand})dx=${poly([1, 't^2'], [p, 't'])}$, so $${poly([1, 't^2'], [p, 't'], [-m, ''])}=0$.`,
          ),
          T(
            `Ildizlar: $t=${t0}$, $t=${other}$; musbati $t=${t0}$.`,
            `Корни: $t=${t0}$, $t=${other}$; положительный $t=${t0}$.`,
            `Roots: $t=${t0}$, $t=${other}$; the positive one is $t=${t0}$.`,
          ),
        ],
        [
          T(
            "Integralni $t$ ga bog'liq ifoda sifatida hisoblang.",
            'Вычислите интеграл как выражение от $t$.',
            'Evaluate the integral as an expression in $t$.',
          ),
          T(
            `Boshlang'ich: $${poly([1, 'x^2'], [p, 'x'])}$.`,
            `Первообразная: $${poly([1, 'x^2'], [p, 'x'])}$.`,
            `Antiderivative: $${poly([1, 'x^2'], [p, 'x'])}$.`,
          ),
          T(
            "Hosil bo'lgan kvadrat tenglamaning musbat ildizini oling.",
            'Возьмите положительный корень полученного квадратного уравнения.',
            'Take the positive root of the resulting quadratic.',
          ),
        ],
        `Max(*solve(Eq((2*x${sN(p)}).integrate((x,0,t)),${m}),t))`,
      );
    },
  },
};

/* =====================================================================
 * Polyhedra
 * ===================================================================== */
const BOX: [number, number, number, number][] = [];
for (let a = 1; a <= 12; a++)
  for (let b = a; b <= 12; b++)
    for (let c = b; c <= 16; c++)
      if (isSq(a * a + b * b + c * c)) BOX.push([a, b, c, Math.sqrt(a * a + b * b + c * c)]);

const polyhedra: SkillDef = {
  id: 'g11-polyhedra',
  title: T(
    "Ko'pyoqlar: prizma, piramida",
    'Многогранники: призма, пирамида',
    'Polyhedra: prisms and pyramids',
  ),
  theory: T(
    `Prizma — ikki asosi teng va parallel ko'pburchaklar, yon yoqlari parallelogrammlar bo'lgan ko'pyoq. To'g'ri prizmada yon qirralar asosga perpendikulyar, yon sirt $S_{yon}=P_{asos}\\cdot h$. To'g'ri burchakli parallelepiped diagonali: $d^2=a^2+b^2+c^2$, kub diagonali $a\\sqrt3$. Muntazam piramida — asosi muntazam ko'pburchak, uchi asos markaziga proyeksiyalanadi. Yon yoq balandligi — apofema $m$; muntazam to'rtburchakli piramidada $m^2=h^2+\\left(\\frac a2\\right)^2$, yon qirra $l^2=m^2+\\left(\\frac a2\\right)^2$. Yon sirt $S_{yon}=\\frac12 P_{asos}\\cdot m$, to'la sirt $S=S_{yon}+S_{asos}$. Muntazam oltiburchakli prizmada asosning katta diagonali $2a$. Misol: asos tomoni $6$, balandligi $4$ bo'lgan muntazam to'rtburchakli piramida: $m=\\sqrt{16+9}=5$, $S_{yon}=\\frac12\\cdot24\\cdot5=60$, $S=60+36=96$. Tipik xato: apofema o'rniga piramida balandligini yoki yon qirrani olish.`,
    `Призма — многогранник, у которого два основания — равные многоугольники в параллельных плоскостях, а боковые грани — параллелограммы. У прямой призмы боковые рёбра перпендикулярны основанию, боковая поверхность $S_{бок}=P_{осн}\\cdot h$. Диагональ прямоугольного параллелепипеда: $d^2=a^2+b^2+c^2$, диагональ куба $a\\sqrt3$. Правильная пирамида — в основании правильный многоугольник, вершина проектируется в его центр. Высота боковой грани — апофема $m$; в правильной четырёхугольной пирамиде $m^2=h^2+\\left(\\frac a2\\right)^2$, боковое ребро $l^2=m^2+\\left(\\frac a2\\right)^2$. Боковая поверхность $S_{бок}=\\frac12 P_{осн}\\cdot m$, полная $S=S_{бок}+S_{осн}$. В правильной шестиугольной призме большая диагональ основания равна $2a$. Пример: правильная четырёхугольная пирамида со стороной основания $6$ и высотой $4$: $m=\\sqrt{16+9}=5$, $S_{бок}=\\frac12\\cdot24\\cdot5=60$, $S=60+36=96$. Типичная ошибка: брать вместо апофемы высоту пирамиды или боковое ребро.`,
    `A prism has two congruent parallel polygonal bases and parallelogram lateral faces. In a right prism the lateral edges are perpendicular to the base and the lateral area is $S_{lat}=P_{base}\\cdot h$. The diagonal of a rectangular box satisfies $d^2=a^2+b^2+c^2$; a cube's diagonal is $a\\sqrt3$. A regular pyramid has a regular polygon base and its apex projects to the centre of the base. The height of a lateral face is the slant height (apothem) $m$; in a regular square pyramid $m^2=h^2+\\left(\\frac a2\\right)^2$ and the lateral edge satisfies $l^2=m^2+\\left(\\frac a2\\right)^2$. Lateral area $S_{lat}=\\frac12 P_{base}\\cdot m$, total area $S=S_{lat}+S_{base}$. In a regular hexagonal prism the long diagonal of the base is $2a$. Example: a regular square pyramid with base side $6$ and height $4$: $m=\\sqrt{16+9}=5$, $S_{lat}=\\frac12\\cdot24\\cdot5=60$, $S=60+36=96$. Typical mistake: using the pyramid's height or lateral edge instead of the slant height.`,
  ),
  templates: {
    easy: (r) => {
      const [a, b, c, d] = r.pick(BOX);
      const [x, y, z] = r.shuffle([a, b, c]) as [number, number, number];
      return num(
        T(
          `To'g'ri burchakli parallelepipedning o'lchamlari $${x}$, $${y}$ va $${z}$. Uning diagonalini toping.`,
          `Измерения прямоугольного параллелепипеда равны $${x}$, $${y}$ и $${z}$. Найдите его диагональ.`,
          `A rectangular box has dimensions $${x}$, $${y}$ and $${z}$. Find its space diagonal.`,
        ),
        d,
        [
          T(
            `$d^2=${x}^2+${y}^2+${z}^2=${x * x}+${y * y}+${z * z}=${d * d}$`,
            `$d^2=${x}^2+${y}^2+${z}^2=${x * x}+${y * y}+${z * z}=${d * d}$`,
            `$d^2=${x}^2+${y}^2+${z}^2=${x * x}+${y * y}+${z * z}=${d * d}$`,
          ),
          T(`$d=\\sqrt{${d * d}}=${d}$`, `$d=\\sqrt{${d * d}}=${d}$`, `$d=\\sqrt{${d * d}}=${d}$`),
        ],
        [
          T(
            'Avval asos diagonalini, keyin fazoviy diagonalni toping.',
            'Сначала найдите диагональ основания, затем диагональ параллелепипеда.',
            'First find the base diagonal, then the space diagonal.',
          ),
          T('$d^2=a^2+b^2+c^2$.', '$d^2=a^2+b^2+c^2$.', '$d^2=a^2+b^2+c^2$.'),
          T(
            `$${x * x}+${y * y}+${z * z}$ ni hisoblang.`,
            `Вычислите $${x * x}+${y * y}+${z * z}$.`,
            `Compute $${x * x}+${y * y}+${z * z}$.`,
          ),
        ],
        `sqrt(${x}**2+${y}**2+${z}**2)`,
      );
    },
    medium: (r) => {
      const [u, h, m] = r.pick(LEGS.filter(([p, , q]) => p <= 15 && q <= 30));
      const a = 2 * u;
      const total = r.int(0, 1) === 0;
      const lat = 2 * a * m;
      const v = total ? lat + a * a : lat;
      const w = total
        ? T("to'la sirtini", 'площадь полной поверхности', 'total surface area')
        : T('yon sirtini', 'площадь боковой поверхности', 'lateral surface area');
      return num(
        T(
          `Muntazam to'rtburchakli piramidaning asos tomoni $${a}$, balandligi $${h}$. Piramidaning ${w.uz} toping.`,
          `Сторона основания правильной четырёхугольной пирамиды равна $${a}$, высота $${h}$. Найдите ${w.ru} пирамиды.`,
          `A regular square pyramid has base side $${a}$ and height $${h}$. Find its ${w.en}.`,
        ),
        v,
        [
          T(
            `Apofema: $m=\\sqrt{h^2+\\left(\\frac a2\\right)^2}=\\sqrt{${h * h}+${u * u}}=${m}$.`,
            `Апофема: $m=\\sqrt{h^2+\\left(\\frac a2\\right)^2}=\\sqrt{${h * h}+${u * u}}=${m}$.`,
            `Slant height: $m=\\sqrt{h^2+\\left(\\frac a2\\right)^2}=\\sqrt{${h * h}+${u * u}}=${m}$.`,
          ),
          T(
            `$S_{yon}=\\frac12\\cdot4\\cdot${a}\\cdot${m}=${lat}$${total ? `, $S=${lat}+${a}^2=${v}$` : ''}.`,
            `$S_{бок}=\\frac12\\cdot4\\cdot${a}\\cdot${m}=${lat}$${total ? `, $S=${lat}+${a}^2=${v}$` : ''}.`,
            `$S_{lat}=\\frac12\\cdot4\\cdot${a}\\cdot${m}=${lat}$${total ? `, $S=${lat}+${a}^2=${v}$` : ''}.`,
          ),
        ],
        [
          T(
            `Yon sirt uchun apofema (yon yoq balandligi) kerak; asos perimetri $P=4\\cdot${a}$.`,
            `Для боковой поверхности нужна апофема (высота боковой грани); периметр основания $P=4\\cdot${a}$.`,
            `The lateral area needs the slant height (height of a lateral face); the base perimeter is $P=4\\cdot${a}$.`,
          ),
          T(
            `Balandlik $${h}$, apofema va asos tomonining yarmi $${u}$ to'g'ri burchakli uchburchak hosil qiladi: $m=\\sqrt{${h}^2+${u}^2}$.`,
            `Высота $${h}$, апофема и половина стороны основания $${u}$ образуют прямоугольный треугольник: $m=\\sqrt{${h}^2+${u}^2}$.`,
            `The height $${h}$, the slant height and half the base side $${u}$ form a right triangle: $m=\\sqrt{${h}^2+${u}^2}$.`,
          ),
          T(
            `$m=${m}$, $S_{yon}=\\frac12 P\\cdot m$.` +
              (total ? ` Asos yuzi $${a}^2$ ni qo'shing.` : ''),
            `$m=${m}$, $S_{бок}=\\frac12 P\\cdot m$.` +
              (total ? ` Прибавьте площадь основания $${a}^2$.` : ''),
            `$m=${m}$, $S_{lat}=\\frac12 P\\cdot m$.` +
              (total ? ` Add the base area $${a}^2$.` : ''),
          ),
        ],
        `2*${a}*sqrt(${h}**2+${u}**2)${total ? `+${a}**2` : ''}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const [twoA, h, d] = r.pick(LEGS.filter(([p, , q]) => p % 2 === 0 && q <= 40));
        const a = twoA / 2;
        const v = 6 * a * h;
        return num(
          T(
            `Muntazam oltiburchakli prizmaning asos tomoni $${a}$, prizmaning katta diagonali $${d}$. Prizmaning yon sirtini toping.`,
            `Сторона основания правильной шестиугольной призмы равна $${a}$, большая диагональ призмы равна $${d}$. Найдите площадь боковой поверхности призмы.`,
            `A regular hexagonal prism has base side $${a}$ and its longest diagonal is $${d}$. Find its lateral surface area.`,
          ),
          v,
          [
            T(
              `Asosning katta diagonali $2a=${twoA}$. Prizmaning katta diagonali, uning proyeksiyasi va yon qirra to'g'ri burchakli uchburchak: $h=\\sqrt{${d}^2-${twoA}^2}=${h}$.`,
              `Большая диагональ основания $2a=${twoA}$. Большая диагональ призмы, её проекция и боковое ребро образуют прямоугольный треугольник: $h=\\sqrt{${d}^2-${twoA}^2}=${h}$.`,
              `The long diagonal of the base is $2a=${twoA}$. The prism's longest diagonal, its projection and a lateral edge form a right triangle: $h=\\sqrt{${d}^2-${twoA}^2}=${h}$.`,
            ),
            T(
              `$S_{yon}=6a\\cdot h=6\\cdot${a}\\cdot${h}=${v}$`,
              `$S_{бок}=6a\\cdot h=6\\cdot${a}\\cdot${h}=${v}$`,
              `$S_{lat}=6a\\cdot h=6\\cdot${a}\\cdot${h}=${v}$`,
            ),
          ],
          [
            T(
              `Prizmaning katta diagonali $${d}$ asosning katta diagonaliga proyeksiyalanadi.`,
              `Большая диагональ призмы $${d}$ проектируется на большую диагональ основания.`,
              `The prism's longest diagonal $${d}$ projects onto the base's longest diagonal.`,
            ),
            T(
              `Muntazam oltiburchakning katta diagonali $2a=2\\cdot${a}$; balandlik $h=\\sqrt{${d}^2-(2a)^2}$.`,
              `Большая диагональ правильного шестиугольника $2a=2\\cdot${a}$; высота $h=\\sqrt{${d}^2-(2a)^2}$.`,
              `The long diagonal of a regular hexagon is $2a=2\\cdot${a}$; the height is $h=\\sqrt{${d}^2-(2a)^2}$.`,
            ),
            T(
              `$h=\\sqrt{${d}^2-${twoA}^2}=${h}$, so'ng $S_{yon}=P\\cdot h$, $P=6\\cdot${a}$.`,
              `$h=\\sqrt{${d}^2-${twoA}^2}=${h}$, затем $S_{бок}=P\\cdot h$, $P=6\\cdot${a}$.`,
              `$h=\\sqrt{${d}^2-${twoA}^2}=${h}$, then $S_{lat}=P\\cdot h$ with $P=6\\cdot${a}$.`,
            ),
          ],
          `6*${a}*sqrt(${d * d}-4*${a * a})`,
        );
      }
      const [u, m, l] = r.pick(LEGS.filter(([p, , q]) => p <= 15 && q <= 40));
      const a = 2 * u;
      const v = a * a + 2 * a * m;
      return num(
        T(
          `Muntazam to'rtburchakli piramidaning asos tomoni $${a}$, yon qirrasi $${l}$. Piramidaning to'la sirtini toping.`,
          `Сторона основания правильной четырёхугольной пирамиды равна $${a}$, боковое ребро $${l}$. Найдите площадь полной поверхности пирамиды.`,
          `A regular square pyramid has base side $${a}$ and lateral edge $${l}$. Find its total surface area.`,
        ),
        v,
        [
          T(
            `Yon yoq — teng yonli uchburchak; apofema $m=\\sqrt{l^2-\\left(\\frac a2\\right)^2}=\\sqrt{${l * l}-${u * u}}=${m}$.`,
            `Боковая грань — равнобедренный треугольник; апофема $m=\\sqrt{l^2-\\left(\\frac a2\\right)^2}=\\sqrt{${l * l}-${u * u}}=${m}$.`,
            `Each lateral face is isosceles; slant height $m=\\sqrt{l^2-\\left(\\frac a2\\right)^2}=\\sqrt{${l * l}-${u * u}}=${m}$.`,
          ),
          T(
            `$S_{yon}=2am=${2 * a * m}$, $S_{asos}=${a * a}$, $S=${v}$.`,
            `$S_{бок}=2am=${2 * a * m}$, $S_{осн}=${a * a}$, $S=${v}$.`,
            `$S_{lat}=2am=${2 * a * m}$, $S_{base}=${a * a}$, $S=${v}$.`,
          ),
        ],
        [
          T(
            `Yon yoqni alohida chizing: asosi $${a}$, yon tomonlari $${l}$.`,
            `Нарисуйте боковую грань отдельно: основание $${a}$, боковые стороны $${l}$.`,
            `Draw one lateral face: base $${a}$, equal sides $${l}$.`,
          ),
          T(
            `Apofema yon yoq asosini teng ikkiga bo'ladi: $m=\\sqrt{${l}^2-${u}^2}$.`,
            `Апофема делит основание боковой грани пополам: $m=\\sqrt{${l}^2-${u}^2}$.`,
            `The slant height bisects the base of the face: $m=\\sqrt{${l}^2-${u}^2}$.`,
          ),
          T(
            `$m=${m}$; to'la sirt = 4 ta yon yoq + kvadrat asos $${a}^2$.`,
            `$m=${m}$; полная поверхность = 4 боковые грани + квадрат основания $${a}^2$.`,
            `$m=${m}$; total area = 4 lateral faces + the square base $${a}^2$.`,
          ),
        ],
        `${a * a}+2*${a}*sqrt(${l * l}-${u * u})`,
      );
    },
  },
};

/* =====================================================================
 * Solids of revolution
 * ===================================================================== */
const solidsRevolution: SkillDef = {
  id: 'g11-solids-revolution',
  title: T('Aylanma jismlar', 'Тела вращения', 'Solids of revolution'),
  theory: T(
    `Silindr to'g'ri to'rtburchakni tomoni atrofida aylantirishdan hosil bo'ladi: radius $r$, balandlik $h$. Yon sirt $S_{yon}=2\\pi rh$, to'la sirt $S=2\\pi r(r+h)$, o'q kesimi — $2r\\times h$ to'g'ri to'rtburchak. Konus to'g'ri burchakli uchburchakni kateti atrofida aylantirishdan hosil bo'ladi: $l^2=r^2+h^2$ ($l$ — yasovchi), $S_{yon}=\\pi rl$, $S=\\pi r(r+l)$. Shar va sfera: sfera yuzi $S=4\\pi R^2$; shar markazidan $d$ masofadagi tekislik bilan kesim — radiusi $\\rho=\\sqrt{R^2-d^2}$ bo'lgan doira. Misol: katetlari $3$ va $4$ bo'lgan uchburchak $4$ ga teng katet atrofida aylantirilsa, $r=3$, $h=4$, $l=5$, $S=\\pi\\cdot3(3+5)=24\\pi$. Misol: sharning kesimi yuzi $9\\pi$, markazdan masofa $4$: $\\rho=3$, $R=5$, $S=100\\pi$. Tipik xato: konusda $S_{yon}=\\pi rh$ deb yozish (yasovchi o'rniga balandlik) yoki sfera yuzini $\\pi R^2$ deb olish.`,
    `Цилиндр получается вращением прямоугольника вокруг стороны: радиус $r$, высота $h$. Боковая поверхность $S_{бок}=2\\pi rh$, полная $S=2\\pi r(r+h)$, осевое сечение — прямоугольник $2r\\times h$. Конус получается вращением прямоугольного треугольника вокруг катета: $l^2=r^2+h^2$ ($l$ — образующая), $S_{бок}=\\pi rl$, $S=\\pi r(r+l)$. Шар и сфера: площадь сферы $S=4\\pi R^2$; сечение плоскостью на расстоянии $d$ от центра — круг радиуса $\\rho=\\sqrt{R^2-d^2}$. Пример: треугольник с катетами $3$ и $4$ вращают вокруг катета $4$: $r=3$, $h=4$, $l=5$, $S=\\pi\\cdot3(3+5)=24\\pi$. Пример: площадь сечения шара $9\\pi$, расстояние от центра $4$: $\\rho=3$, $R=5$, $S=100\\pi$. Типичная ошибка: писать у конуса $S_{бок}=\\pi rh$ (высота вместо образующей) или считать площадь сферы равной $\\pi R^2$.`,
    `A cylinder is obtained by rotating a rectangle about one side: radius $r$, height $h$. Lateral area $S_{lat}=2\\pi rh$, total area $S=2\\pi r(r+h)$; the axial section is a $2r\\times h$ rectangle. A cone is obtained by rotating a right triangle about a leg: $l^2=r^2+h^2$ ($l$ is the slant height), $S_{lat}=\\pi rl$, $S=\\pi r(r+l)$. Sphere: area $S=4\\pi R^2$; a plane at distance $d$ from the centre cuts a circle of radius $\\rho=\\sqrt{R^2-d^2}$. Example: a right triangle with legs $3$ and $4$ rotated about the leg $4$ gives $r=3$, $h=4$, $l=5$, $S=\\pi\\cdot3(3+5)=24\\pi$. Example: a section of a ball has area $9\\pi$ at distance $4$ from the centre: $\\rho=3$, $R=5$, $S=100\\pi$. Typical mistakes: writing $S_{lat}=\\pi rh$ for a cone (height instead of slant height), or taking the sphere's area as $\\pi R^2$.`,
  ),
  templates: {
    easy: (r) => {
      const rr = r.int(2, 9);
      let h = r.int(2, 12);
      if (h === rr) h++;
      const total = r.int(0, 1) === 0;
      const lat = 2 * rr * h;
      const tot = 2 * rr * (rr + h);
      const v = total ? tot : lat;
      const w = total
        ? T("to'la sirtini", 'площадь полной поверхности', 'total surface area')
        : T('yon sirtini', 'площадь боковой поверхности', 'lateral surface area');
      return mc(
        T(
          `Silindrning radiusi $${rr}$, balandligi $${h}$. Silindrning ${w.uz} toping.`,
          `Радиус цилиндра $${rr}$, высота $${h}$. Найдите ${w.ru} цилиндра.`,
          `A cylinder has radius $${rr}$ and height $${h}$. Find its ${w.en}.`,
        ),
        piT(v),
        piOpts([
          [total ? lat : tot, 1],
          [rr * h, 1],
          [rr * rr * h, 1],
          [4 * rr * h, 1],
          [2 * rr * rr, 1],
          [rr * (rr + h), 1],
        ]),
        [
          T(
            `$S_{yon}=2\\pi rh=2\\pi\\cdot${rr}\\cdot${h}=${cv(lat, '\\pi')}$`,
            `$S_{бок}=2\\pi rh=2\\pi\\cdot${rr}\\cdot${h}=${cv(lat, '\\pi')}$`,
            `$S_{lat}=2\\pi rh=2\\pi\\cdot${rr}\\cdot${h}=${cv(lat, '\\pi')}$`,
          ),
          total
            ? T(
                `$S=S_{yon}+2\\pi r^2=${cv(lat, '\\pi')}+${cv(2 * rr * rr, '\\pi')}=${cv(tot, '\\pi')}$`,
                `$S=S_{бок}+2\\pi r^2=${cv(lat, '\\pi')}+${cv(2 * rr * rr, '\\pi')}=${cv(tot, '\\pi')}$`,
                `$S=S_{lat}+2\\pi r^2=${cv(lat, '\\pi')}+${cv(2 * rr * rr, '\\pi')}=${cv(tot, '\\pi')}$`,
              )
            : T(
                `Javob: $${cv(lat, '\\pi')}$.`,
                `Ответ: $${cv(lat, '\\pi')}$.`,
                `Answer: $${cv(lat, '\\pi')}$.`,
              ),
        ],
        [
          T(
            `Yon sirt yoyilmasi — tomonlari $2\\pi\\cdot${rr}$ (aylana uzunligi) va $${h}$ (balandlik) bo'lgan to'g'ri to'rtburchak${total ? "; unga ikkita asos qo'shiladi" : ''}.`,
            `Развёртка боковой поверхности — прямоугольник со сторонами $2\\pi\\cdot${rr}$ (длина окружности) и $${h}$ (высота)${total ? '; к ней добавляются два основания' : ''}.`,
            `The unrolled lateral surface is a rectangle with sides $2\\pi\\cdot${rr}$ (the circumference) and $${h}$ (the height)${total ? '; the total adds two bases' : ''}.`,
          ),
          total
            ? T(
                `$S_{yon}=2\\pi\\cdot${rr}\\cdot${h}$, ikki asos: $2\\pi\\cdot${rr}^2$.`,
                `$S_{бок}=2\\pi\\cdot${rr}\\cdot${h}$, два основания: $2\\pi\\cdot${rr}^2$.`,
                `$S_{lat}=2\\pi\\cdot${rr}\\cdot${h}$, two bases: $2\\pi\\cdot${rr}^2$.`,
              )
            : T(
                `$S_{yon}=2\\pi rh$, bu yerda $r=${rr}$, $h=${h}$.`,
                `$S_{бок}=2\\pi rh$, где $r=${rr}$, $h=${h}$.`,
                `$S_{lat}=2\\pi rh$ with $r=${rr}$, $h=${h}$.`,
              ),
          total
            ? T(
                `$S=${cv(lat, '\\pi')}+${cv(2 * rr * rr, '\\pi')}$ — qo'shing.`,
                `$S=${cv(lat, '\\pi')}+${cv(2 * rr * rr, '\\pi')}$ — сложите.`,
                `$S=${cv(lat, '\\pi')}+${cv(2 * rr * rr, '\\pi')}$ — add them.`,
              )
            : T(
                `$2\\cdot${rr}\\cdot${h}$ ni hisoblang va $\\pi$ ni saqlang.`,
                `Вычислите $2\\cdot${rr}\\cdot${h}$ и сохраните $\\pi$.`,
                `Compute $2\\cdot${rr}\\cdot${h}$ and keep the $\\pi$.`,
              ),
        ],
        total ? `2*pi*${rr}*(${rr}+${h})` : `2*pi*${rr}*${h}`,
        piS(v),
      );
    },
    medium: (r) => {
      const [rr, h, l] = r.pick(LEGS.filter(([, , c]) => c <= 30));
      const given = r.int(0, 1); // 0: r,h given ; 1: l,h given
      const total = r.int(0, 1) === 0;
      const lat = rr * l;
      const v = total ? rr * (rr + l) : lat;
      const giv =
        given === 0
          ? T(
              `radiusi $${rr}$, balandligi $${h}$`,
              `радиус $${rr}$, высота $${h}$`,
              `radius $${rr}$ and height $${h}$`,
            )
          : T(
              `yasovchisi $${l}$, balandligi $${h}$`,
              `образующая $${l}$, высота $${h}$`,
              `slant height $${l}$ and height $${h}$`,
            );
      const w = total
        ? T("to'la sirtini", 'площадь полной поверхности', 'total surface area')
        : T('yon sirtini', 'площадь боковой поверхности', 'lateral surface area');
      const miss =
        given === 0
          ? T(
              `$l=\\sqrt{r^2+h^2}=\\sqrt{${rr * rr}+${h * h}}=${l}$.`,
              `$l=\\sqrt{r^2+h^2}=\\sqrt{${rr * rr}+${h * h}}=${l}$.`,
              `$l=\\sqrt{r^2+h^2}=\\sqrt{${rr * rr}+${h * h}}=${l}$.`,
            )
          : T(
              `$r=\\sqrt{l^2-h^2}=\\sqrt{${l * l}-${h * h}}=${rr}$.`,
              `$r=\\sqrt{l^2-h^2}=\\sqrt{${l * l}-${h * h}}=${rr}$.`,
              `$r=\\sqrt{l^2-h^2}=\\sqrt{${l * l}-${h * h}}=${rr}$.`,
            );
      const verR = given === 0 ? `${rr}` : `sqrt(${l * l}-${h * h})`;
      const verL = given === 0 ? `sqrt(${rr * rr}+${h * h})` : `${l}`;
      return mc(
        T(
          `Konusning ${giv.uz}. Konusning ${w.uz} toping.`,
          `У конуса ${giv.ru}. Найдите ${w.ru} конуса.`,
          `A cone has ${giv.en}. Find its ${w.en}.`,
        ),
        piT(v),
        piOpts([
          [total ? lat : rr * (rr + l), 1],
          [rr * h, 1],
          [2 * rr * l, 1],
          [h * l, 1],
          [rr * (rr + h), 1],
          [rr * rr * h, 3],
        ]),
        [
          miss,
          T(
            `$S_{yon}=\\pi rl=${cv(lat, '\\pi')}$${total ? `, $S=\\pi r(r+l)=${cv(v, '\\pi')}$` : ''}.`,
            `$S_{бок}=\\pi rl=${cv(lat, '\\pi')}$${total ? `, $S=\\pi r(r+l)=${cv(v, '\\pi')}$` : ''}.`,
            `$S_{lat}=\\pi rl=${cv(lat, '\\pi')}$${total ? `, $S=\\pi r(r+l)=${cv(v, '\\pi')}$` : ''}.`,
          ),
        ],
        [
          T(
            `${total ? '$S=\\pi r(r+l)$' : '$S_{yon}=\\pi rl$'} uchun $r$ va $l$ kerak; berilgan: ${giv.uz}. Balandlik, radius va yasovchi to'g'ri burchakli uchburchak hosil qiladi.`,
            `Для ${total ? '$S=\\pi r(r+l)$' : '$S_{бок}=\\pi rl$'} нужны $r$ и $l$; дано: ${giv.ru}. Высота, радиус и образующая образуют прямоугольный треугольник.`,
            `${total ? '$S=\\pi r(r+l)$' : '$S_{lat}=\\pi rl$'} needs $r$ and $l$; given: ${giv.en}. The height, radius and slant height form a right triangle.`,
          ),
          S(given === 0 ? `$l=\\sqrt{${rr}^2+${h}^2}$` : `$r=\\sqrt{${l}^2-${h}^2}$`),
          T(
            `${given === 0 ? `$l=${l}$` : `$r=${rr}$`}; $S=${total ? `\\pi\\cdot${rr}\\cdot(${rr}+${l})` : `\\pi\\cdot${rr}\\cdot${l}$ — balandlik emas, yasovchi`}${total ? '$' : ''}.`,
            `${given === 0 ? `$l=${l}$` : `$r=${rr}$`}; $S=${total ? `\\pi\\cdot${rr}\\cdot(${rr}+${l})` : `\\pi\\cdot${rr}\\cdot${l}$ — образующая, а не высота`}${total ? '$' : ''}.`,
            `${given === 0 ? `$l=${l}$` : `$r=${rr}$`}; $S=${total ? `\\pi\\cdot${rr}\\cdot(${rr}+${l})` : `\\pi\\cdot${rr}\\cdot${l}$ — the slant height, not the height`}${total ? '$' : ''}.`,
          ),
        ],
        total ? `pi*${verR}*(${verR}+${verL})` : `pi*${verR}*${verL}`,
        piS(v),
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const rho = r.int(2, 9);
        const d = r.int(1, 9);
        const R2 = rho * rho + d * d;
        const v = 4 * R2;
        return mc(
          T(
            `Sharni markazidan $${d}$ masofada o'tgan tekislik bilan kesganda yuzi $${cv(rho * rho, '\\pi')}$ bo'lgan doira hosil bo'ldi. Sfera yuzini toping.`,
            `Сечение шара плоскостью, удалённой от центра на $${d}$, имеет площадь $${cv(rho * rho, '\\pi')}$. Найдите площадь сферы.`,
            `A plane at distance $${d}$ from the centre of a ball cuts a disc of area $${cv(rho * rho, '\\pi')}$. Find the area of the sphere.`,
          ),
          piT(v),
          piOpts([
            [R2, 1],
            [2 * R2, 1],
            [4 * (rho + d) ** 2, 1],
            [4 * rho * rho, 1],
            [4 * Math.abs(rho * rho - d * d), 1],
            [8 * R2, 1],
          ]),
          [
            T(
              `Kesim radiusi: $\\pi\\rho^2=${cv(rho * rho, '\\pi')}\\Rightarrow\\rho=${rho}$; $R^2=\\rho^2+d^2=${rho * rho}+${d * d}=${R2}$.`,
              `Радиус сечения: $\\pi\\rho^2=${cv(rho * rho, '\\pi')}\\Rightarrow\\rho=${rho}$; $R^2=\\rho^2+d^2=${rho * rho}+${d * d}=${R2}$.`,
              `Section radius: $\\pi\\rho^2=${cv(rho * rho, '\\pi')}\\Rightarrow\\rho=${rho}$; $R^2=\\rho^2+d^2=${rho * rho}+${d * d}=${R2}$.`,
            ),
            T(
              `$S=4\\pi R^2=${cv(v, '\\pi')}$`,
              `$S=4\\pi R^2=${cv(v, '\\pi')}$`,
              `$S=4\\pi R^2=${cv(v, '\\pi')}$`,
            ),
          ],
          [
            T(
              `Kesim yuzidan uning radiusini toping: $\\pi\\rho^2=${cv(rho * rho, '\\pi')}$.`,
              `По площади сечения найдите его радиус: $\\pi\\rho^2=${cv(rho * rho, '\\pi')}$.`,
              `Get the section radius from its area: $\\pi\\rho^2=${cv(rho * rho, '\\pi')}$.`,
            ),
            T(
              `Shar radiusi, kesim radiusi va masofa $${d}$ to'g'ri burchakli uchburchak hosil qiladi: $R^2=\\rho^2+${d}^2$.`,
              `Радиус шара, радиус сечения и расстояние $${d}$ образуют прямоугольный треугольник: $R^2=\\rho^2+${d}^2$.`,
              `The ball radius, the section radius and the distance $${d}$ form a right triangle: $R^2=\\rho^2+${d}^2$.`,
            ),
            T(
              `$\\rho=${rho}$, $R^2=${rho * rho}+${d * d}$; sfera yuzi $4\\pi R^2$.`,
              `$\\rho=${rho}$, $R^2=${rho * rho}+${d * d}$; площадь сферы $4\\pi R^2$.`,
              `$\\rho=${rho}$, $R^2=${rho * rho}+${d * d}$; the sphere area is $4\\pi R^2$.`,
            ),
          ],
          `4*pi*(${rho * rho}+${d * d})`,
          piS(v),
        );
      }
      const [b, a, c] = r.pick(LEGS.filter(([, , z]) => z <= 30));
      const v = b * (b + c);
      return mc(
        T(
          `Katetlari $${a}$ va $${b}$ bo'lgan to'g'ri burchakli uchburchak $${a}$ ga teng katet atrofida aylantirildi. Hosil bo'lgan jismning to'la sirtini toping.`,
          `Прямоугольный треугольник с катетами $${a}$ и $${b}$ вращается вокруг катета, равного $${a}$. Найдите площадь полной поверхности полученного тела.`,
          `A right triangle with legs $${a}$ and $${b}$ is rotated about the leg of length $${a}$. Find the total surface area of the resulting solid.`,
        ),
        piT(v),
        piOpts([
          [a * (a + c), 1],
          [b * c, 1],
          [b * (b + a), 1],
          [2 * b * (b + c), 1],
          [a * c, 1],
          [b * b * a, 3],
        ]),
        [
          T(
            `Konus hosil bo'ladi: $h=${a}$, $r=${b}$, yasovchi $l=\\sqrt{${a * a}+${b * b}}=${c}$.`,
            `Получается конус: $h=${a}$, $r=${b}$, образующая $l=\\sqrt{${a * a}+${b * b}}=${c}$.`,
            `The solid is a cone: $h=${a}$, $r=${b}$, slant height $l=\\sqrt{${a * a}+${b * b}}=${c}$.`,
          ),
          T(
            `$S=\\pi r(r+l)=\\pi\\cdot${b}\\cdot(${b}+${c})=${cv(v, '\\pi')}$`,
            `$S=\\pi r(r+l)=\\pi\\cdot${b}\\cdot(${b}+${c})=${cv(v, '\\pi')}$`,
            `$S=\\pi r(r+l)=\\pi\\cdot${b}\\cdot(${b}+${c})=${cv(v, '\\pi')}$`,
          ),
        ],
        [
          T(
            `$${a}$ katet atrofida aylantirilsa, konus hosil bo'ladi: balandlik $${a}$, asos radiusi — ikkinchi katet $${b}$.`,
            `При вращении вокруг катета $${a}$ получается конус: высота $${a}$, радиус основания — другой катет $${b}$.`,
            `Rotating about the leg $${a}$ gives a cone: height $${a}$, base radius equal to the other leg $${b}$.`,
          ),
          T(
            `Yasovchi — gipotenuza: $l=\\sqrt{${a}^2+${b}^2}$; $S=\\pi r^2+\\pi rl$.`,
            `Образующая — гипотенуза: $l=\\sqrt{${a}^2+${b}^2}$; $S=\\pi r^2+\\pi rl$.`,
            `The slant height is the hypotenuse: $l=\\sqrt{${a}^2+${b}^2}$; $S=\\pi r^2+\\pi rl$.`,
          ),
          S(`$l=${c}$, $S=\\pi\\cdot${b}\\cdot(${b}+${c})$`),
        ],
        `pi*${b}*(${b}+sqrt(${a * a}+${b * b}))`,
        piS(v),
      );
    },
  },
};

/* =====================================================================
 * Volumes
 * ===================================================================== */
const PYR_V: [number, number, number][] = []; // u (a = 2u), h, l : l^2 = h^2 + 2u^2
for (let u = 1; u <= 12; u++)
  for (let h = 1; h <= 30; h++)
    if (isSq(h * h + 2 * u * u)) PYR_V.push([u, h, Math.sqrt(h * h + 2 * u * u)]);
const BALL: [number, number][] = []; // r (ball), R (cylinder) with 4r^3/(3R^2) "nice"
for (let rb = 1; rb <= 9; rb++)
  for (let R = rb; R <= 12; R++) {
    const n = 4 * rb ** 3;
    const d = 3 * R * R;
    const g = gcd(n, d);
    if (d / g <= 4) BALL.push([rb, R]);
  }

const volumes: SkillDef = {
  id: 'g11-volumes',
  title: T(
    'Jismlar hajmi va sirti',
    'Объёмы и площади поверхностей',
    'Volume and surface area of solids',
  ),
  theory: T(
    `Hajm formulalari: prizma va silindr $V=S_{asos}\\cdot h$ (silindr: $V=\\pi r^2h$; to'g'ri burchakli parallelepiped: $V=abc$); piramida va konus $V=\\frac13S_{asos}\\cdot h$ (konus: $V=\\frac13\\pi r^2h$); shar $V=\\frac43\\pi R^3$. Sirtlar: silindr $S=2\\pi r(r+h)$, konus $S=\\pi r(r+l)$, sfera $S=4\\pi R^2$. Muntazam to'rtburchakli piramidada balandlik yon qirra $l$ va asos diagonalining yarmi orqali: $h^2=l^2-\\frac{a^2}{2}$. Agar jism o'xshash ravishda $k$ marta kattalashtirilsa, sirt $k^2$, hajm $k^3$ marta ortadi. Suvga botirilgan jism hajmi ko'tarilgan suv hajmiga teng: $\\pi R^2\\Delta h=V_{jism}$. Misol: asos tomoni $4$, yon qirrasi $6$ bo'lgan muntazam to'rtburchakli piramida: $h=\\sqrt{36-8}=2\\sqrt7$, $V=\\frac13\\cdot16\\cdot2\\sqrt7=\\frac{32\\sqrt7}{3}$. Tipik xato: piramida va konus hajmida $\\frac13$ ko'paytuvchini unutish yoki shar hajmida $R^2$ olish.`,
    `Формулы объёмов: призма и цилиндр $V=S_{осн}\\cdot h$ (цилиндр: $V=\\pi r^2h$; прямоугольный параллелепипед: $V=abc$); пирамида и конус $V=\\frac13S_{осн}\\cdot h$ (конус: $V=\\frac13\\pi r^2h$); шар $V=\\frac43\\pi R^3$. Поверхности: цилиндр $S=2\\pi r(r+h)$, конус $S=\\pi r(r+l)$, сфера $S=4\\pi R^2$. В правильной четырёхугольной пирамиде высота выражается через боковое ребро $l$ и половину диагонали основания: $h^2=l^2-\\frac{a^2}{2}$. При подобном увеличении тела в $k$ раз площадь поверхности растёт в $k^2$ раз, объём — в $k^3$ раз. Объём погружённого тела равен объёму поднявшейся воды: $\\pi R^2\\Delta h=V_{тела}$. Пример: правильная четырёхугольная пирамида со стороной основания $4$ и боковым ребром $6$: $h=\\sqrt{36-8}=2\\sqrt7$, $V=\\frac13\\cdot16\\cdot2\\sqrt7=\\frac{32\\sqrt7}{3}$. Типичная ошибка: забыть множитель $\\frac13$ в объёме пирамиды и конуса или взять $R^2$ в объёме шара.`,
    `Volume formulas: prism and cylinder $V=S_{base}\\cdot h$ (cylinder: $V=\\pi r^2h$; rectangular box: $V=abc$); pyramid and cone $V=\\frac13S_{base}\\cdot h$ (cone: $V=\\frac13\\pi r^2h$); ball $V=\\frac43\\pi R^3$. Surface areas: cylinder $S=2\\pi r(r+h)$, cone $S=\\pi r(r+l)$, sphere $S=4\\pi R^2$. In a regular square pyramid the height comes from the lateral edge $l$ and half the base diagonal: $h^2=l^2-\\frac{a^2}{2}$. Scaling a solid by $k$ multiplies its surface area by $k^2$ and its volume by $k^3$. A submerged body displaces its own volume of water: $\\pi R^2\\Delta h=V_{body}$. Example: a regular square pyramid with base side $4$ and lateral edge $6$: $h=\\sqrt{36-8}=2\\sqrt7$, $V=\\frac13\\cdot16\\cdot2\\sqrt7=\\frac{32\\sqrt7}{3}$. Typical mistakes: forgetting the factor $\\frac13$ for pyramids and cones, or using $R^2$ in the volume of a ball.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 1);
      if (kind === 0) {
        const a = r.int(2, 9);
        let b = r.int(2, 9);
        if (b === a) b = a === 9 ? 2 : a + 1;
        let h = r.int(2, 12);
        while ((a * b * h) % 3 !== 0) h++;
        const v = (a * b * h) / 3;
        return num(
          T(
            `Piramidaning asosi tomonlari $${a}$ va $${b}$ bo'lgan to'g'ri to'rtburchak, balandligi $${h}$. Piramida hajmini toping.`,
            `Основание пирамиды — прямоугольник со сторонами $${a}$ и $${b}$, высота пирамиды $${h}$. Найдите объём пирамиды.`,
            `A pyramid has a rectangular base with sides $${a}$ and $${b}$ and height $${h}$. Find its volume.`,
          ),
          v,
          [
            T(
              `$S_{asos}=${a}\\cdot${b}=${a * b}$`,
              `$S_{осн}=${a}\\cdot${b}=${a * b}$`,
              `$S_{base}=${a}\\cdot${b}=${a * b}$`,
            ),
            T(
              `$V=\\frac13\\cdot${a * b}\\cdot${h}=${v}$`,
              `$V=\\frac13\\cdot${a * b}\\cdot${h}=${v}$`,
              `$V=\\frac13\\cdot${a * b}\\cdot${h}=${v}$`,
            ),
          ],
          [
            T(
              'Piramida hajmi formulasini eslang.',
              'Вспомните формулу объёма пирамиды.',
              'Recall the volume of a pyramid.',
            ),
            T('$V=\\frac13S_{asos}h$.', '$V=\\frac13S_{осн}h$.', '$V=\\frac13S_{base}h$.'),
            T(
              `Asos yuzi $${a * b}$.`,
              `Площадь основания $${a * b}$.`,
              `The base area is $${a * b}$.`,
            ),
          ],
          `Rational(1,3)*${a}*${b}*${h}`,
        );
      }
      const a = r.int(2, 9);
      const b = r.int(2, 9);
      let h = r.int(2, 12);
      while ((a * b * h) % 2 !== 0) h++;
      const v = (a * b * h) / 2;
      return num(
        T(
          `To'g'ri prizmaning asosi katetlari $${a}$ va $${b}$ bo'lgan to'g'ri burchakli uchburchak, yon qirrasi $${h}$. Prizma hajmini toping.`,
          `Основание прямой призмы — прямоугольный треугольник с катетами $${a}$ и $${b}$, боковое ребро $${h}$. Найдите объём призмы.`,
          `A right prism has a right-triangle base with legs $${a}$ and $${b}$ and lateral edge $${h}$. Find its volume.`,
        ),
        v,
        [
          T(
            `$S_{asos}=\\frac12\\cdot${a}\\cdot${b}=${frac(a * b, 2)}$`,
            `$S_{осн}=\\frac12\\cdot${a}\\cdot${b}=${frac(a * b, 2)}$`,
            `$S_{base}=\\frac12\\cdot${a}\\cdot${b}=${frac(a * b, 2)}$`,
          ),
          T(`$V=S_{asos}\\cdot h=${v}$`, `$V=S_{осн}\\cdot h=${v}$`, `$V=S_{base}\\cdot h=${v}$`),
        ],
        [
          T(
            `$V=S_{asos}h$: asos — katetlari $${a}$ va $${b}$ bo'lgan to'g'ri burchakli uchburchak, to'g'ri prizmada yon qirra $${h}$ — balandlik.`,
            `$V=S_{осн}h$: основание — прямоугольный треугольник с катетами $${a}$ и $${b}$, в прямой призме боковое ребро $${h}$ — высота.`,
            `$V=S_{base}h$: the base is a right triangle with legs $${a}$ and $${b}$; in a right prism the lateral edge $${h}$ is the height.`,
          ),
          T(
            `Asos yuzi — katetlar ko'paytmasining yarmi: $S_{asos}=\\frac12\\cdot${a}\\cdot${b}$.`,
            `Площадь основания — половина произведения катетов: $S_{осн}=\\frac12\\cdot${a}\\cdot${b}$.`,
            `The base area is half the product of the legs: $S_{base}=\\frac12\\cdot${a}\\cdot${b}$.`,
          ),
          T(
            `$S_{asos}=${frac(a * b, 2)}$; $V=${frac(a * b, 2)}\\cdot${h}$.`,
            `$S_{осн}=${frac(a * b, 2)}$; $V=${frac(a * b, 2)}\\cdot${h}$.`,
            `$S_{base}=${frac(a * b, 2)}$; $V=${frac(a * b, 2)}\\cdot${h}$.`,
          ),
        ],
        `Rational(1,2)*${a}*${b}*${h}`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const [rr, h, l] = r.pick(LEGS.filter(([, , c]) => c <= 30));
        const n = rr * rr * h;
        return mc(
          T(
            `Konusning yasovchisi $${l}$, asos radiusi $${rr}$. Konus hajmini toping.`,
            `Образующая конуса равна $${l}$, радиус основания $${rr}$. Найдите объём конуса.`,
            `A cone has slant height $${l}$ and base radius $${rr}$. Find its volume.`,
          ),
          piT(n, 3),
          [
            piT(n),
            piT(rr * rr * l, 3),
            piT(rr * h * h, 3),
            piT(rr * rr * l),
            piT(2 * n, 3),
            piT(n, 2),
          ],
          [
            T(
              `$h=\\sqrt{l^2-r^2}=\\sqrt{${l * l}-${rr * rr}}=${h}$.`,
              `$h=\\sqrt{l^2-r^2}=\\sqrt{${l * l}-${rr * rr}}=${h}$.`,
              `$h=\\sqrt{l^2-r^2}=\\sqrt{${l * l}-${rr * rr}}=${h}$.`,
            ),
            T(
              `$V=\\frac13\\pi r^2h=\\frac13\\pi\\cdot${rr * rr}\\cdot${h}=${cv(frac(n, 3), '\\pi')}$`,
              `$V=\\frac13\\pi r^2h=\\frac13\\pi\\cdot${rr * rr}\\cdot${h}=${cv(frac(n, 3), '\\pi')}$`,
              `$V=\\frac13\\pi r^2h=\\frac13\\pi\\cdot${rr * rr}\\cdot${h}=${cv(frac(n, 3), '\\pi')}$`,
            ),
          ],
          [
            T(
              `$V=\\frac13\\pi r^2h$ uchun balandlik kerak, yasovchi $${l}$ emas.`,
              `Для $V=\\frac13\\pi r^2h$ нужна высота, а не образующая $${l}$.`,
              `$V=\\frac13\\pi r^2h$ needs the height, not the slant height $${l}$.`,
            ),
            T(
              `Balandlik, radius $${rr}$ va yasovchi $${l}$ — to'g'ri burchakli uchburchak: $h=\\sqrt{${l}^2-${rr}^2}$.`,
              `Высота, радиус $${rr}$ и образующая $${l}$ — прямоугольный треугольник: $h=\\sqrt{${l}^2-${rr}^2}$.`,
              `The height, the radius $${rr}$ and the slant height $${l}$ form a right triangle: $h=\\sqrt{${l}^2-${rr}^2}$.`,
            ),
            S(`$h=${h}$, $V=\\frac13\\pi\\cdot${rr}^2\\cdot${h}$`),
          ],
          `Rational(1,3)*pi*${rr}**2*sqrt(${l * l}-${rr * rr})`,
          piS(n, 3),
        );
      }
      const R = r.int(1, 9);
      const n = 4 * R ** 3;
      return mc(
        T(
          `Sfera yuzi $${cv(4 * R * R, '\\pi')}$ ga teng. Shar hajmini toping.`,
          `Площадь сферы равна $${cv(4 * R * R, '\\pi')}$. Найдите объём шара.`,
          `A sphere has area $${cv(4 * R * R, '\\pi')}$. Find the volume of the ball.`,
        ),
        piT(n, 3),
        [
          piT(4 * R * R * R),
          piT(n, 3 * R),
          piT(4 * R * R, 3),
          piT(R ** 3, 3),
          piT(n, 6),
          piT(2 * n, 3),
        ],
        [
          T(
            `$4\\pi R^2=${cv(4 * R * R, '\\pi')}\\Rightarrow R^2=${R * R}$, $R=${R}$.`,
            `$4\\pi R^2=${cv(4 * R * R, '\\pi')}\\Rightarrow R^2=${R * R}$, $R=${R}$.`,
            `$4\\pi R^2=${cv(4 * R * R, '\\pi')}\\Rightarrow R^2=${R * R}$, $R=${R}$.`,
          ),
          T(
            `$V=\\frac43\\pi R^3=\\frac43\\pi\\cdot${R ** 3}=${cv(frac(n, 3), '\\pi')}$`,
            `$V=\\frac43\\pi R^3=\\frac43\\pi\\cdot${R ** 3}=${cv(frac(n, 3), '\\pi')}$`,
            `$V=\\frac43\\pi R^3=\\frac43\\pi\\cdot${R ** 3}=${cv(frac(n, 3), '\\pi')}$`,
          ),
        ],
        [
          T(
            `Avval radiusni toping: $4\\pi R^2=${cv(4 * R * R, '\\pi')}$.`,
            `Сначала найдите радиус: $4\\pi R^2=${cv(4 * R * R, '\\pi')}$.`,
            `First find the radius: $4\\pi R^2=${cv(4 * R * R, '\\pi')}$.`,
          ),
          S(`$R^2=\\frac{${4 * R * R}}{4}=${R * R}$`),
          S(`$R=${R}$, $V=\\frac43\\pi\\cdot${R}^3$`),
        ],
        `Rational(4,3)*pi*${R}**3`,
        piS(n, 3),
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const [rb, R] = r.pick(BALL);
        const n = 4 * rb ** 3;
        const d = 3 * R * R;
        return num(
          T(
            `Radiusi $${R}$ bo'lgan silindrsimon idishda suv bor. Unga radiusi $${rb}$ bo'lgan metall shar to'liq botirildi (suv toshmaydi). Suv sathi qanchaga ko'tariladi?`,
            `В цилиндрическом сосуде радиуса $${R}$ налита вода. В неё полностью погрузили металлический шар радиуса $${rb}$ (вода не выливается). На сколько поднимется уровень воды?`,
            `A cylindrical vessel of radius $${R}$ contains water. A metal ball of radius $${rb}$ is fully submerged (no water spills). By how much does the water level rise?`,
          ),
          n / d,
          [
            T(
              `Ko'tarilgan suv hajmi shar hajmiga teng: $\\pi\\cdot${R}^2\\cdot\\Delta h=\\frac43\\pi\\cdot${rb}^3$.`,
              `Объём поднявшейся воды равен объёму шара: $\\pi\\cdot${R}^2\\cdot\\Delta h=\\frac43\\pi\\cdot${rb}^3$.`,
              `The displaced water equals the ball's volume: $\\pi\\cdot${R}^2\\cdot\\Delta h=\\frac43\\pi\\cdot${rb}^3$.`,
            ),
            T(
              `$\\Delta h=\\frac{4\\cdot${rb ** 3}}{3\\cdot${R * R}}=${frac(n, d)}$`,
              `$\\Delta h=\\frac{4\\cdot${rb ** 3}}{3\\cdot${R * R}}=${frac(n, d)}$`,
              `$\\Delta h=\\frac{4\\cdot${rb ** 3}}{3\\cdot${R * R}}=${frac(n, d)}$`,
            ),
          ],
          [
            T(
              `Radiusi $${rb}$ bo'lgan shar o'z hajmicha suvni siqib chiqaradi; ko'tarilgan qatlam — radiusi $${R}$, balandligi $\\Delta h$ bo'lgan silindr.`,
              `Шар радиуса $${rb}$ вытесняет воду своим объёмом; поднявшийся слой — цилиндр радиуса $${R}$ и высоты $\\Delta h$.`,
              `The ball of radius $${rb}$ displaces its own volume; the extra water is a cylinder of radius $${R}$ and height $\\Delta h$.`,
            ),
            S(`$\\pi\\cdot${R}^2\\cdot\\Delta h=\\frac43\\pi\\cdot${rb}^3$`),
            T(
              `$\\pi$ qisqaradi: $\\Delta h=\\frac{4\\cdot${rb ** 3}}{3\\cdot${R * R}}$.`,
              `$\\pi$ сокращается: $\\Delta h=\\frac{4\\cdot${rb ** 3}}{3\\cdot${R * R}}$.`,
              `$\\pi$ cancels: $\\Delta h=\\frac{4\\cdot${rb ** 3}}{3\\cdot${R * R}}$.`,
            ),
          ],
          `Rational(4,3)*${rb}**3/${R}**2`,
          fracPlain(n, d),
        );
      }
      const [u, h, l] = r.pick(PYR_V);
      const a = 2 * u;
      const n = a * a * h;
      return num(
        T(
          `Muntazam to'rtburchakli piramidaning asos tomoni $${a}$, yon qirrasi $${l}$. Piramida hajmini toping.`,
          `Сторона основания правильной четырёхугольной пирамиды равна $${a}$, боковое ребро $${l}$. Найдите объём пирамиды.`,
          `A regular square pyramid has base side $${a}$ and lateral edge $${l}$. Find its volume.`,
        ),
        n / 3,
        [
          T(
            `Asos diagonalining yarmi: $\\frac{a\\sqrt2}{2}$, uning kvadrati $\\frac{a^2}{2}=${2 * u * u}$. $h=\\sqrt{${l * l}-${2 * u * u}}=${h}$.`,
            `Половина диагонали основания: $\\frac{a\\sqrt2}{2}$, её квадрат $\\frac{a^2}{2}=${2 * u * u}$. $h=\\sqrt{${l * l}-${2 * u * u}}=${h}$.`,
            `Half the base diagonal is $\\frac{a\\sqrt2}{2}$, whose square is $\\frac{a^2}{2}=${2 * u * u}$. $h=\\sqrt{${l * l}-${2 * u * u}}=${h}$.`,
          ),
          T(
            `$V=\\frac13a^2h=\\frac13\\cdot${a * a}\\cdot${h}=${frac(n, 3)}$`,
            `$V=\\frac13a^2h=\\frac13\\cdot${a * a}\\cdot${h}=${frac(n, 3)}$`,
            `$V=\\frac13a^2h=\\frac13\\cdot${a * a}\\cdot${h}=${frac(n, 3)}$`,
          ),
        ],
        [
          T(
            `Uch asos markaziga proyeksiyalanadi: yon qirra $${l}$, balandlik va tomoni $${a}$ bo'lgan kvadrat diagonalining yarmi — to'g'ri burchakli uchburchak.`,
            `Вершина проектируется в центр основания: боковое ребро $${l}$, высота и половина диагонали квадрата со стороной $${a}$ — прямоугольный треугольник.`,
            `The apex projects to the centre: the lateral edge $${l}$, the height and half the diagonal of the square of side $${a}$ form a right triangle.`,
          ),
          S(
            `$\\left(\\frac{d}{2}\\right)^2=\\frac{${a}^2}{2}=${2 * u * u}$, $h=\\sqrt{${l}^2-${2 * u * u}}$`,
          ),
          T(
            `$h=${h}$; $V=\\frac13S_{asos}h=\\frac13\\cdot${a}^2\\cdot${h}$.`,
            `$h=${h}$; $V=\\frac13S_{осн}h=\\frac13\\cdot${a}^2\\cdot${h}$.`,
            `$h=${h}$; $V=\\frac13S_{base}h=\\frac13\\cdot${a}^2\\cdot${h}$.`,
          ),
        ],
        `Rational(1,3)*${a * a}*sqrt(${l * l}-${a * a}/2)`,
        fracPlain(n, 3),
      );
    },
  },
};

/* =====================================================================
 * Elements of probability theory
 * ===================================================================== */
const probability: SkillDef = {
  id: 'g11-probability-theory',
  title: T(
    'Ehtimollar nazariyasi elementlari',
    'Элементы теории вероятностей',
    'Elements of probability theory',
  ),
  theory: T(
    `Klassik ta'rif: teng imkoniyatli $n$ ta natijadan $m$ tasi $A$ hodisaga qulay bo'lsa, $P(A)=\\frac mn$, $0\\le P(A)\\le1$. Qarama-qarshi hodisa: $P(\\bar A)=1-P(A)$. Birgalikda bo'lmagan hodisalar: $P(A+B)=P(A)+P(B)$; erkli hodisalar: $P(AB)=P(A)P(B)$. Kombinatorika: $C_n^k=\\frac{n!}{k!(n-k)!}$ — $n$ tadan $k$ tani tanlash usullari soni. Qaytarmasdan ikki shar olish: $P(\\text{ikkalasi qizil})=\\frac{r}{n}\\cdot\\frac{r-1}{n-1}$. Bernulli formulasi: $n$ ta erkli sinovda muvaffaqiyat ehtimoli $p$ bo'lsa, roppa-rosa $k$ marta muvaffaqiyat ehtimoli $P_n(k)=C_n^kp^kq^{n-k}$, $q=1-p$. «Kamida bitta» hodisa uchun qarama-qarshisidan foydalanamiz: $P=1-q_1q_2\\cdots q_n$. To'la ehtimol formulasi: $P(A)=\\sum P(H_i)P(A|H_i)$. Misol: ikki o'yin soqqasi tashlanganda yig'indi $7$ bo'lish ehtimoli $\\frac{6}{36}=\\frac16$. Tipik xato: «kamida bitta» ehtimolini ehtimollarni qo'shib topish yoki qaytarmasdan olishda ikkinchi kasr maxrajini kamaytirmaslik.`,
    `Классическое определение: если из $n$ равновозможных исходов $m$ благоприятствуют событию $A$, то $P(A)=\\frac mn$, $0\\le P(A)\\le1$. Противоположное событие: $P(\\bar A)=1-P(A)$. Для несовместных событий $P(A+B)=P(A)+P(B)$; для независимых $P(AB)=P(A)P(B)$. Комбинаторика: $C_n^k=\\frac{n!}{k!(n-k)!}$ — число способов выбрать $k$ из $n$. Два шара без возвращения: $P(\\text{оба красные})=\\frac{r}{n}\\cdot\\frac{r-1}{n-1}$. Формула Бернулли: в $n$ независимых испытаниях с вероятностью успеха $p$ вероятность ровно $k$ успехов $P_n(k)=C_n^kp^kq^{n-k}$, $q=1-p$. Для события «хотя бы один» удобно перейти к противоположному: $P=1-q_1q_2\\cdots q_n$. Формула полной вероятности: $P(A)=\\sum P(H_i)P(A|H_i)$. Пример: при броске двух кубиков вероятность суммы $7$ равна $\\frac{6}{36}=\\frac16$. Типичная ошибка: складывать вероятности для события «хотя бы один» или не уменьшать знаменатель второй дроби при выборе без возвращения.`,
    `Classical definition: if $m$ of $n$ equally likely outcomes favour event $A$, then $P(A)=\\frac mn$, $0\\le P(A)\\le1$. Complement: $P(\\bar A)=1-P(A)$. For mutually exclusive events $P(A+B)=P(A)+P(B)$; for independent events $P(AB)=P(A)P(B)$. Combinatorics: $C_n^k=\\frac{n!}{k!(n-k)!}$ counts ways to choose $k$ of $n$. Drawing two balls without replacement: $P(\\text{both red})=\\frac{r}{n}\\cdot\\frac{r-1}{n-1}$. Bernoulli formula: in $n$ independent trials with success probability $p$, the probability of exactly $k$ successes is $P_n(k)=C_n^kp^kq^{n-k}$, $q=1-p$. For "at least one", use the complement: $P=1-q_1q_2\\cdots q_n$. Total probability: $P(A)=\\sum P(H_i)P(A|H_i)$. Example: rolling two dice, the probability that the sum is $7$ is $\\frac{6}{36}=\\frac16$. Typical mistakes: adding probabilities for "at least one", or not decreasing the denominator of the second fraction when drawing without replacement.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const s = r.int(2, 12);
        const m = 6 - Math.abs(s - 7);
        return num(
          T(
            `Ikkita o'yin soqqasi tashlanadi. Tushgan ochkolar yig'indisi $${s}$ ga teng bo'lish ehtimolini toping.`,
            `Бросают два игральных кубика. Найдите вероятность того, что сумма очков равна $${s}$.`,
            `Two dice are rolled. Find the probability that the sum of the points is $${s}$.`,
          ),
          m / 36,
          [
            T(
              `Jami natijalar: $6\\cdot6=36$. Yig'indi $${s}$ bo'ladigan juftlar soni: $${m}$.`,
              `Всего исходов: $6\\cdot6=36$. Пар с суммой $${s}$: $${m}$.`,
              `Total outcomes: $6\\cdot6=36$. Pairs with sum $${s}$: $${m}$.`,
            ),
            T(
              `$P=\\frac{${m}}{36}=${frac(m, 36)}$`,
              `$P=\\frac{${m}}{36}=${frac(m, 36)}$`,
              `$P=\\frac{${m}}{36}=${frac(m, 36)}$`,
            ),
          ],
          [
            T(
              'Har bir soqqa $6$ xil natija beradi; juftlar tartiblangan.',
              'Каждый кубик даёт $6$ исходов; пары упорядочены.',
              'Each die has $6$ outcomes; pairs are ordered.',
            ),
            T(
              `$(a;b)$ juftlarni sanang: $a+b=${s}$.`,
              `Пересчитайте пары $(a;b)$ с $a+b=${s}$.`,
              `Count the pairs $(a;b)$ with $a+b=${s}$.`,
            ),
            T('$P=\\frac{m}{36}$.', '$P=\\frac{m}{36}$.', '$P=\\frac{m}{36}$.'),
          ],
          `Rational(6-Abs(${s}-7),36)`,
          fracPlain(m, 36),
        );
      }
      if (kind === 1) {
        const red = r.int(2, 12);
        const blue = r.int(2, 12);
        const green = r.int(1, 10);
        const n = red + blue + green;
        const which = r.int(0, 1) === 0;
        const m = which ? red : n - blue;
        const ask = which
          ? T('qizil', 'красный', 'red')
          : T("ko'k bo'lmagan", 'не синий', 'not blue');
        return num(
          T(
            `Qutida $${red}$ ta qizil, $${blue}$ ta ko'k va $${green}$ ta yashil shar bor. Tavakkaliga olingan shar ${ask.uz} bo'lish ehtimolini toping.`,
            `В коробке $${red}$ красных, $${blue}$ синих и $${green}$ зелёных шаров. Найдите вероятность того, что наугад взятый шар ${ask.ru}.`,
            `A box holds $${red}$ red, $${blue}$ blue and $${green}$ green balls. Find the probability that a randomly drawn ball is ${ask.en}.`,
          ),
          m / n,
          [
            T(
              `Jami: $${red}+${blue}+${green}=${n}$; qulay natijalar: $${m}$.`,
              `Всего: $${red}+${blue}+${green}=${n}$; благоприятных: $${m}$.`,
              `Total: $${red}+${blue}+${green}=${n}$; favourable: $${m}$.`,
            ),
            T(
              `$P=\\frac{${m}}{${n}}=${frac(m, n)}$`,
              `$P=\\frac{${m}}{${n}}=${frac(m, n)}$`,
              `$P=\\frac{${m}}{${n}}=${frac(m, n)}$`,
            ),
          ],
          [
            T(
              'Barcha sharlar sonini toping.',
              'Найдите общее число шаров.',
              'Find the total number of balls.',
            ),
            T(
              which ? 'Qulay natijalar — qizil sharlar.' : "Ko'k bo'lmagan = qizil + yashil.",
              which ? 'Благоприятные исходы — красные шары.' : 'Не синие = красные + зелёные.',
              which ? 'Favourable outcomes are the red balls.' : 'Not blue = red + green.',
            ),
            T('$P=\\frac{m}{n}$.', '$P=\\frac{m}{n}$.', '$P=\\frac{m}{n}$.'),
          ],
          which ? `Rational(${red},${n})` : `1-Rational(${blue},${n})`,
          fracPlain(m, n),
        );
      }
      const N = r.pick([20, 25, 30, 40, 50, 60, 100]);
      const k = r.int(3, 9);
      const m = Math.floor(N / k);
      return num(
        T(
          `$1$ dan $${N}$ gacha natural sonlardan biri tavakkaliga tanlanadi. U $${k}$ ga bo'linish ehtimolini toping.`,
          `Наугад выбирают одно натуральное число от $1$ до $${N}$. Найдите вероятность того, что оно делится на $${k}$.`,
          `A natural number from $1$ to $${N}$ is chosen at random. Find the probability that it is divisible by $${k}$.`,
        ),
        m / N,
        [
          T(
            `$${k}$ ga karralilar: $${k},${2 * k},\\dots,${m * k}$ — jami $${m}$ ta.`,
            `Кратные $${k}$: $${k},${2 * k},\\dots,${m * k}$ — всего $${m}$.`,
            `Multiples of $${k}$: $${k},${2 * k},\\dots,${m * k}$ — $${m}$ of them.`,
          ),
          T(
            `$P=\\frac{${m}}{${N}}=${frac(m, N)}$`,
            `$P=\\frac{${m}}{${N}}=${frac(m, N)}$`,
            `$P=\\frac{${m}}{${N}}=${frac(m, N)}$`,
          ),
        ],
        [
          T(`Jami natijalar: $${N}$.`, `Всего исходов: $${N}$.`, `There are $${N}$ outcomes.`),
          T(
            `$${N}$ gacha $${k}$ ga karrali sonlar soni $\\left[\\frac{${N}}{${k}}\\right]$.`,
            `Количество чисел до $${N}$, кратных $${k}$, равно $\\left[\\frac{${N}}{${k}}\\right]$.`,
            `The count of multiples of $${k}$ up to $${N}$ is $\\left\\lfloor\\frac{${N}}{${k}}\\right\\rfloor$.`,
          ),
          T('$P=\\frac{m}{n}$.', '$P=\\frac{m}{n}$.', '$P=\\frac{m}{n}$.'),
        ],
        `floor(Rational(${N},${k}))/Integer(${N})`,
        fracPlain(m, N),
      );
    },
    medium: (r) => {
      const red = r.int(2, 9);
      const blue = r.int(2, 9);
      const n = red + blue;
      const both = r.int(0, 1) === 0;
      const num1 = both ? red * (red - 1) : 2 * red * blue;
      const den = n * (n - 1);
      return num(
        T(
          `Qutida $${red}$ ta qizil va $${blue}$ ta ko'k shar bor. Qaytarmasdan ketma-ket $2$ ta shar olinadi. ${both ? 'Ikkalasi ham qizil' : 'Sharlar har xil rangda'} bo'lish ehtimolini toping.`,
          `В коробке $${red}$ красных и $${blue}$ синих шаров. Без возвращения вынимают $2$ шара. Найдите вероятность того, что ${both ? 'оба шара красные' : 'шары разного цвета'}.`,
          `A box has $${red}$ red and $${blue}$ blue balls. Two balls are drawn without replacement. Find the probability that ${both ? 'both are red' : 'they are of different colours'}.`,
        ),
        num1 / den,
        [
          both
            ? T(
                `$P=\\frac{${red}}{${n}}\\cdot\\frac{${red - 1}}{${n - 1}}$`,
                `$P=\\frac{${red}}{${n}}\\cdot\\frac{${red - 1}}{${n - 1}}$`,
                `$P=\\frac{${red}}{${n}}\\cdot\\frac{${red - 1}}{${n - 1}}$`,
              )
            : T(
                `Qizil-ko'k yoki ko'k-qizil: $P=\\frac{${red}}{${n}}\\cdot\\frac{${blue}}{${n - 1}}+\\frac{${blue}}{${n}}\\cdot\\frac{${red}}{${n - 1}}$`,
                `Красный-синий или синий-красный: $P=\\frac{${red}}{${n}}\\cdot\\frac{${blue}}{${n - 1}}+\\frac{${blue}}{${n}}\\cdot\\frac{${red}}{${n - 1}}$`,
                `Red-blue or blue-red: $P=\\frac{${red}}{${n}}\\cdot\\frac{${blue}}{${n - 1}}+\\frac{${blue}}{${n}}\\cdot\\frac{${red}}{${n - 1}}$`,
              ),
          T(
            `$=\\frac{${num1}}{${den}}=${frac(num1, den)}$`,
            `$=\\frac{${num1}}{${den}}=${frac(num1, den)}$`,
            `$=\\frac{${num1}}{${den}}=${frac(num1, den)}$`,
          ),
        ],
        [
          T(
            "Ikkinchi sharni olishda qutida bitta shar kam bo'ladi.",
            'При втором извлечении в коробке на один шар меньше.',
            'For the second draw there is one ball fewer.',
          ),
          T(
            both
              ? "Ikkala qadamda ham qizil olinishi kerak — ehtimollar ko'paytiriladi."
              : "Ikki tartib bor: qizil-ko'k va ko'k-qizil.",
            both
              ? 'Оба раза должен выпасть красный — вероятности перемножаются.'
              : 'Есть два порядка: красный-синий и синий-красный.',
            both
              ? 'Both draws must be red — multiply the probabilities.'
              : 'There are two orders: red-blue and blue-red.',
          ),
          T(
            `Yoki kombinatorika: $\\frac{C_{${red}}^{${both ? 2 : 1}}${both ? '' : `\\cdot C_{${blue}}^1`}}{C_{${n}}^2}$.`,
            `Или через сочетания: $\\frac{C_{${red}}^{${both ? 2 : 1}}${both ? '' : `\\cdot C_{${blue}}^1`}}{C_{${n}}^2}$.`,
            `Or with combinations: $\\frac{C_{${red}}^{${both ? 2 : 1}}${both ? '' : `\\cdot C_{${blue}}^1`}}{C_{${n}}^2}$.`,
          ),
        ],
        both
          ? `Rational(${red},${n})*Rational(${red - 1},${n - 1})`
          : `2*Rational(${red},${n})*Rational(${blue},${n - 1})`,
        fracPlain(num1, den),
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const nT = r.int(3, 4);
        const k = r.int(1, nT - 1);
        const p = r.int(1, 9);
        const C = nT === 3 ? 3 : k === 2 ? 6 : 4;
        const q = 10 - p;
        const v = (C * p ** k * q ** (nT - k)) / 10 ** nT;
        const pd = (p / 10).toString();
        const qd = (q / 10).toString();
        return num(
          T(
            `Mergan nishonga tekkizish ehtimoli $${pd}$. U $${nT}$ marta o'q uzdi. Roppa-rosa $${k}$ marta tekkizish ehtimolini toping.`,
            `Вероятность попадания стрелка в мишень равна $${pd}$. Он сделал $${nT}$ выстрела. Найдите вероятность того, что число попаданий равно ровно $${k}$.`,
            `A shooter hits the target with probability $${pd}$. He fires $${nT}$ shots. Find the probability that he hits exactly $${k}$ time${k === 1 ? '' : 's'}.`,
          ),
          v,
          [
            T(
              `Bernulli formulasi: $P_{${nT}}(${k})=C_{${nT}}^{${k}}p^{${k}}q^{${nT - k}}$, $q=1-${pd}=${qd}$, $C_{${nT}}^{${k}}=${C}$.`,
              `Формула Бернулли: $P_{${nT}}(${k})=C_{${nT}}^{${k}}p^{${k}}q^{${nT - k}}$, $q=1-${pd}=${qd}$, $C_{${nT}}^{${k}}=${C}$.`,
              `Bernoulli formula: $P_{${nT}}(${k})=C_{${nT}}^{${k}}p^{${k}}q^{${nT - k}}$, $q=1-${pd}=${qd}$, $C_{${nT}}^{${k}}=${C}$.`,
            ),
            T(
              `$${C}\\cdot${pd}^{${k}}\\cdot${qd}^{${nT - k}}=${v}$`,
              `$${C}\\cdot${pd}^{${k}}\\cdot${qd}^{${nT - k}}=${v}$`,
              `$${C}\\cdot${pd}^{${k}}\\cdot${qd}^{${nT - k}}=${v}$`,
            ),
          ],
          [
            T(
              "O'q uzishlar erkli, har birida ehtimol bir xil — Bernulli sxemasi.",
              'Выстрелы независимы с одинаковой вероятностью — схема Бернулли.',
              'Independent shots with equal probability — the Bernoulli scheme.',
            ),
            T(
              `Qaysi $${k}$ ta o'q tekkanini tanlash usullari: $C_{${nT}}^{${k}}=${C}$.`,
              `Способов выбрать, какие $${k}$ выстрела попали: $C_{${nT}}^{${k}}=${C}$.`,
              `Ways to choose which of the shots hit: $C_{${nT}}^{${k}}=${C}$.`,
            ),
            T(
              `Har bir variant ehtimoli $${pd}^{${k}}\\cdot${qd}^{${nT - k}}$.`,
              `Вероятность каждого варианта $${pd}^{${k}}\\cdot${qd}^{${nT - k}}$.`,
              `Each arrangement has probability $${pd}^{${k}}\\cdot${qd}^{${nT - k}}$.`,
            ),
          ],
          `${C}*Rational(${p},10)**${k}*Rational(${q},10)**${nT - k}`,
        );
      }
      if (kind === 1) {
        const ps = [r.int(1, 9), r.int(1, 9), r.int(1, 9)];
        const prodQ = ps.reduce((a, p) => a * (10 - p), 1);
        const v = (1000 - prodQ) / 1000;
        const pd = ps.map((p) => (p / 10).toString());
        const qd = ps.map((p) => ((10 - p) / 10).toString());
        return num(
          T(
            `Uchta erkli signalizatsiya qurilmasi mos ravishda $${pd[0]}$, $${pd[1]}$, $${pd[2]}$ ehtimol bilan ishlaydi. Kamida bittasi ishlash ehtimolini toping.`,
            `Три независимых сигнализатора срабатывают с вероятностями $${pd[0]}$, $${pd[1]}$, $${pd[2]}$. Найдите вероятность того, что сработает хотя бы один.`,
            `Three independent alarms work with probabilities $${pd[0]}$, $${pd[1]}$ and $${pd[2]}$. Find the probability that at least one works.`,
          ),
          v,
          [
            T(
              `Qarama-qarshi hodisa — hech biri ishlamaydi: $${qd[0]}\\cdot${qd[1]}\\cdot${qd[2]}=${prodQ / 1000}$.`,
              `Противоположное событие — не сработает ни один: $${qd[0]}\\cdot${qd[1]}\\cdot${qd[2]}=${prodQ / 1000}$.`,
              `The complement — none works: $${qd[0]}\\cdot${qd[1]}\\cdot${qd[2]}=${prodQ / 1000}$.`,
            ),
            T(
              `$P=1-${prodQ / 1000}=${v}$`,
              `$P=1-${prodQ / 1000}=${v}$`,
              `$P=1-${prodQ / 1000}=${v}$`,
            ),
          ],
          [
            T(
              "«Kamida bitta» uchun qarama-qarshi hodisani ko'rib chiqing.",
              'Для «хотя бы один» рассмотрите противоположное событие.',
              'For "at least one", consider the complementary event.',
            ),
            T(
              "Hech biri ishlamasligi ehtimoli — $(1-p_i)$ larning ko'paytmasi.",
              'Вероятность, что ни один не сработает, — произведение $(1-p_i)$.',
              'The probability that none works is the product of the $(1-p_i)$.',
            ),
            T('$P=1-q_1q_2q_3$.', '$P=1-q_1q_2q_3$.', '$P=1-q_1q_2q_3$.'),
          ],
          `1-(1-Rational(${ps[0]},10))*(1-Rational(${ps[1]},10))*(1-Rational(${ps[2]},10))`,
        );
      }
      const s = r.pick([30, 40, 50, 60, 70, 80]);
      const d1 = r.int(1, 6);
      let d2 = r.int(1, 6);
      if (d2 === d1) d2 = d1 === 6 ? 2 : d1 + 1;
      const v = (s * d1 + (100 - s) * d2) / 10000;
      return num(
        T(
          `Do'konga mahsulotlarning $${s}\\%$ i birinchi fabrikadan, qolgani ikkinchisidan keladi. Birinchi fabrikada yaroqsiz mahsulot $${d1}\\%$, ikkinchisida $${d2}\\%$. Tavakkaliga olingan mahsulot yaroqsiz bo'lish ehtimolini toping.`,
          `В магазин $${s}\\%$ товаров поступает с первой фабрики, остальные — со второй. Брак на первой фабрике составляет $${d1}\\%$, на второй — $${d2}\\%$. Найдите вероятность того, что случайно выбранный товар бракованный.`,
          `A shop gets $${s}\\%$ of its goods from the first factory and the rest from the second. The defect rate is $${d1}\\%$ at the first factory and $${d2}\\%$ at the second. Find the probability that a randomly chosen item is defective.`,
        ),
        v,
        [
          T(
            `To'la ehtimol: $P=P(H_1)P(A|H_1)+P(H_2)P(A|H_2)=${s / 100}\\cdot${d1 / 100}+${(100 - s) / 100}\\cdot${d2 / 100}$.`,
            `Полная вероятность: $P=P(H_1)P(A|H_1)+P(H_2)P(A|H_2)=${s / 100}\\cdot${d1 / 100}+${(100 - s) / 100}\\cdot${d2 / 100}$.`,
            `Total probability: $P=P(H_1)P(A|H_1)+P(H_2)P(A|H_2)=${s / 100}\\cdot${d1 / 100}+${(100 - s) / 100}\\cdot${d2 / 100}$.`,
          ),
          T(
            `$=${(s * d1) / 10000}+${((100 - s) * d2) / 10000}=${v}$`,
            `$=${(s * d1) / 10000}+${((100 - s) * d2) / 10000}=${v}$`,
            `$=${(s * d1) / 10000}+${((100 - s) * d2) / 10000}=${v}$`,
          ),
        ],
        [
          T(
            'Gipotezalar: mahsulot 1-fabrikadan ($H_1$) yoki 2-fabrikadan ($H_2$).',
            'Гипотезы: товар с первой ($H_1$) или со второй ($H_2$) фабрики.',
            'Hypotheses: the item is from factory 1 ($H_1$) or factory 2 ($H_2$).',
          ),
          T(
            `$P(H_1)=${s / 100}$, $P(H_2)=${(100 - s) / 100}$.`,
            `$P(H_1)=${s / 100}$, $P(H_2)=${(100 - s) / 100}$.`,
            `$P(H_1)=${s / 100}$, $P(H_2)=${(100 - s) / 100}$.`,
          ),
          T(
            "Har bir gipoteza ehtimolini shu fabrikadagi yaroqsizlik ulushiga ko'paytirib, qo'shing.",
            'Умножьте вероятность каждой гипотезы на долю брака и сложите.',
            'Multiply each hypothesis probability by its defect rate and add.',
          ),
        ],
        `Rational(${s},100)*Rational(${d1},100)+Rational(${100 - s},100)*Rational(${d2},100)`,
      );
    },
  },
};

export const grade11Skills: SkillDef[] = [
  derivative,
  derivativeApps,
  integral,
  polyhedra,
  solidsRevolution,
  volumes,
  probability,
];
