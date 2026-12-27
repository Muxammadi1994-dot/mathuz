/** Attestation, spring 2026 (27–29 April, retakes in May): questions 1–21. */
import type { Figure, FigureItem, Pt } from '../../figure';
import { H, S, T, mcf, mcn, pyRange } from '../../programs/bank-kit';
import type { Localized } from '../../schema';
import { mc, opt } from '../../school/kit';
import { past, type PastItem } from './types';

type Pos = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';
const tx = (x: number, y: number, s: string | Localized, pos?: Pos): FigureItem => ({
  t: 'text',
  at: [x, y],
  s,
  ...(pos ? { pos } : {}),
});
const sg = (a: Pt, b: Pt, o: { dash?: boolean; bold?: boolean } = {}): FigureItem => ({
  t: 'seg',
  a,
  b,
  ...o,
});
const dash = (a: Pt, b: Pt) => sg(a, b, { dash: true });
const poly = (p: Pt[], shade = false): FigureItem => ({
  t: 'poly',
  p,
  ...(shade ? { shade } : {}),
});
const dot = (p: Pt): FigureItem => ({ t: 'dot', at: p });
const fig = (uz: string, ru: string, en: string, items: FigureItem[], w?: number): Figure => ({
  alt: { uz, ru, en },
  items,
  ...(w ? { w } : {}),
});
const r3 = (v: number) => Math.round(v * 1000) / 1000;
/** SymPy text: sum of a list */
const sumL = (list: string) =>
  `(lambda g, t: g(g, t))(lambda g, t: 0 if t == [] else t[0] + g(g, t[1:]), ${list})`;
/** points of an elliptic arc (degrees) with centre 0 */
const ell = (rx: number, ry: number, from: number, to: number): Pt[] =>
  Array.from({ length: 25 }, (_, i): Pt => {
    const d = ((from + ((to - from) * i) / 24) * Math.PI) / 180;
    return [r3(rx * Math.cos(d)), r3(ry * Math.sin(d))];
  });
export const spring2026a: PastItem[] = [
  past(
    1,
    'att-equations',
    3,
    mcn(
      T(
        "$\\sqrt{x^2+x+4}+\\sqrt{x^2+x+1}=\\sqrt{2x^2+2x+9}$ tenglama ildizlarining yig'indisini toping.",
        'Найдите сумму корней уравнения $\\sqrt{x^2+x+4}+\\sqrt{x^2+x+1}=\\sqrt{2x^2+2x+9}$.',
        'Find the sum of the roots of $\\sqrt{x^2+x+4}+\\sqrt{x^2+x+1}=\\sqrt{2x^2+2x+9}$.',
      ),
      -1,
      [-3, -5, 0],
      [
        T(
          '$t=x^2+x$ deb belgilaymiz: $\\sqrt{t+4}+\\sqrt{t+1}=\\sqrt{2t+9}$.',
          'Обозначим $t=x^2+x$: $\\sqrt{t+4}+\\sqrt{t+1}=\\sqrt{2t+9}$.',
          'Let $t=x^2+x$: $\\sqrt{t+4}+\\sqrt{t+1}=\\sqrt{2t+9}$.',
        ),
        T(
          "Kvadratga oshiramiz: $2t+5+2\\sqrt{(t+4)(t+1)}=2t+9$, ya'ni $\\sqrt{t^2+5t+4}=2$.",
          'Возводим в квадрат: $2t+5+2\\sqrt{(t+4)(t+1)}=2t+9$, то есть $\\sqrt{t^2+5t+4}=2$.',
          'Square both sides: $2t+5+2\\sqrt{(t+4)(t+1)}=2t+9$, so $\\sqrt{t^2+5t+4}=2$.',
        ),
        T(
          '$t^2+5t=0$: $t=0$ yoki $t=-5$. $t=-5$ da $t+1<0$, bu ildiz begona.',
          '$t^2+5t=0$: $t=0$ или $t=-5$. При $t=-5$ $t+1<0$ — посторонний корень.',
          '$t^2+5t=0$: $t=0$ or $t=-5$. For $t=-5$ we get $t+1<0$, so it is extraneous.',
        ),
        T(
          "$x^2+x=0$: $x=0$ va $x=-1$. Yig'indi $-1$.",
          '$x^2+x=0$: $x=0$ и $x=-1$. Сумма $-1$.',
          '$x^2+x=0$: $x=0$ and $x=-1$. The sum is $-1$.',
        ),
      ],
      H(
        T(
          'Uchala ildiz ostida bir xil ifoda takrorlanadi.',
          'Под всеми корнями повторяется одно и то же выражение.',
          'The same expression appears under all three roots.',
        ),
        S('$t=x^2+x$'),
        S('$\\sqrt{(t+4)(t+1)}=2,\\quad t\\ge -1$'),
      ),
      sumL(
        `[n for n in ${pyRange(-9, 9)} if sqrt(n*n + n + 4) + sqrt(n*n + n + 1) == sqrt(2*n*n + 2*n + 9)]`,
      ),
    ),
  ),
  past(
    2,
    'att-trigonometry',
    3,
    mc(
      T(
        "$2\\sin^3x-\\cos 2x-\\sin x=0$ tenglamaning $[-\\pi;\\pi]$ kesmadagi ildizlari yig'indisini toping.",
        'Найдите сумму корней уравнения $2\\sin^3x-\\cos 2x-\\sin x=0$ на отрезке $[-\\pi;\\pi]$.',
        'Find the sum of the roots of $2\\sin^3x-\\cos 2x-\\sin x=0$ on $[-\\pi,\\pi]$.',
      ),
      '$-\\frac{\\pi}{2}$',
      ['$\\frac{\\pi}{4}$', '$\\frac{\\pi}{2}$', '$-\\frac{3\\pi}{2}$'],
      [
        S('$\\sin x(2\\sin^2x-1)-\\cos 2x=0$'),
        T(
          '$2\\sin^2x-1=-\\cos 2x$, demak $-\\cos 2x(\\sin x+1)=0$.',
          '$2\\sin^2x-1=-\\cos 2x$, значит $-\\cos 2x(\\sin x+1)=0$.',
          '$2\\sin^2x-1=-\\cos 2x$, so $-\\cos 2x(\\sin x+1)=0$.',
        ),
        T(
          "$\\cos 2x=0$: $x=\\pm\\frac{\\pi}{4},\\ \\pm\\frac{3\\pi}{4}$ — yig'indisi $0$.",
          '$\\cos 2x=0$: $x=\\pm\\frac{\\pi}{4},\\ \\pm\\frac{3\\pi}{4}$ — их сумма $0$.',
          '$\\cos 2x=0$: $x=\\pm\\frac{\\pi}{4},\\ \\pm\\frac{3\\pi}{4}$, their sum is $0$.',
        ),
        T(
          "$\\sin x=-1$: $x=-\\frac{\\pi}{2}$. Barcha ildizlar yig'indisi $-\\frac{\\pi}{2}$.",
          '$\\sin x=-1$: $x=-\\frac{\\pi}{2}$. Сумма всех корней $-\\frac{\\pi}{2}$.',
          '$\\sin x=-1$: $x=-\\frac{\\pi}{2}$. The sum of all the roots is $-\\frac{\\pi}{2}$.',
        ),
      ],
      H(
        T(
          'Birinchi va oxirgi haddan $\\sin x$ ni qavsdan chiqaring.',
          'Вынесите $\\sin x$ из первого и последнего слагаемых.',
          'Factor $\\sin x$ out of the first and last terms.',
        ),
        S('$2\\sin^2x-1=-\\cos 2x$'),
        S('$\\cos 2x\\,(\\sin x+1)=0$'),
      ),
      sumL(
        '[k*pi/4 for k in [-4,-3,-2,-1,0,1,2,3,4] if simplify(2*sin(k*pi/4)**3 - cos(k*pi/2) - sin(k*pi/4)) == 0]',
      ),
      '-pi/2',
    ),
  ),
  past(
    3,
    'att-equations',
    3,
    mcn(
      T(
        '$\\begin{cases}\\frac{2}{2x-y}+\\frac{3}{x-2y}=\\frac{1}{2}\\\\\\frac{2}{2x-y}-\\frac{1}{x-2y}=\\frac{1}{18}\\end{cases}$ sistemaning yechimi $(x_0;y_0)$. $x_0+y_0$ ni toping.',
        'Решение системы $\\begin{cases}\\frac{2}{2x-y}+\\frac{3}{x-2y}=\\frac{1}{2}\\\\\\frac{2}{2x-y}-\\frac{1}{x-2y}=\\frac{1}{18}\\end{cases}$ — пара $(x_0;y_0)$. Найдите $x_0+y_0$.',
        'The solution of $\\begin{cases}\\frac{2}{2x-y}+\\frac{3}{x-2y}=\\frac{1}{2}\\\\\\frac{2}{2x-y}-\\frac{1}{x-2y}=\\frac{1}{18}\\end{cases}$ is $(x_0,y_0)$. Find $x_0+y_0$.',
      ),
      3,
      [5, 7, 10],
      [
        T(
          'Birinchi tenglamadan ikkinchisini ayiramiz: $\\frac{4}{x-2y}=\\frac{4}{9}$, $x-2y=9$.',
          'Вычтем из первого уравнения второе: $\\frac{4}{x-2y}=\\frac{4}{9}$, $x-2y=9$.',
          'Subtract the second equation from the first: $\\frac{4}{x-2y}=\\frac{4}{9}$, so $x-2y=9$.',
        ),
        S('$\\frac{2}{2x-y}=\\frac{1}{2}-\\frac{3}{9}=\\frac{1}{6}\\Rightarrow 2x-y=12$'),
        T(
          '$2x-y=12$ dan $x-2y=9$ ni ayiramiz: $x+y=3$ (bunda $x=5$, $y=-2$).',
          'Вычтем из $2x-y=12$ равенство $x-2y=9$: $x+y=3$ (при этом $x=5$, $y=-2$).',
          'Subtract $x-2y=9$ from $2x-y=12$: $x+y=3$ (with $x=5$, $y=-2$).',
        ),
      ],
      H(
        T(
          "Kasrlarni yangi noma'lumlar deb oling yoki tenglamalarni ayiring.",
          'Примите дроби за новые неизвестные или вычтите уравнения.',
          'Treat the fractions as new unknowns or subtract the equations.',
        ),
        S('$u=\\frac{1}{2x-y},\\quad v=\\frac{1}{x-2y}$'),
        S('$2x-y=12,\\quad x-2y=9$'),
      ),
      '(lambda s: (lambda t: t[x] + t[y])(solve([Eq(2*x - y, 1/s[u]), Eq(x - 2*y, 1/s[v])], [x, y])))(solve([Eq(2*u + 3*v, Rational(1,2)), Eq(2*u - v, Rational(1,18))], [u, v]))',
    ),
  ),
  past(
    4,
    'att-equations',
    4,
    mc(
      T(
        '$x_0$ — $\\log_2(x^2-4x+3)-\\log_2(x-1)\\cdot\\log_2(x-3)=1$ tenglamaning ildizi. $\\frac{3x_0+1}{4}$ ni toping.',
        '$x_0$ — корень уравнения $\\log_2(x^2-4x+3)-\\log_2(x-1)\\cdot\\log_2(x-3)=1$. Найдите $\\frac{3x_0+1}{4}$.',
        'Let $x_0$ be the root of $\\log_2(x^2-4x+3)-\\log_2(x-1)\\cdot\\log_2(x-3)=1$. Find $\\frac{3x_0+1}{4}$.',
      ),
      '$4$',
      [opt('$2{,}5$', '$2{,}5$', '$2.5$'), opt('$3{,}75$', '$3{,}75$', '$3.75$'), '$5$'],
      [
        T(
          'Aniqlanish sohasi: $x>3$. $x^2-4x+3=(x-1)(x-3)$, demak $\\log_2(x^2-4x+3)=a+b$, bu yerda $a=\\log_2(x-1)$, $b=\\log_2(x-3)$.',
          'Область определения: $x>3$. $x^2-4x+3=(x-1)(x-3)$, значит $\\log_2(x^2-4x+3)=a+b$, где $a=\\log_2(x-1)$, $b=\\log_2(x-3)$.',
          'Domain: $x>3$. $x^2-4x+3=(x-1)(x-3)$, so $\\log_2(x^2-4x+3)=a+b$ with $a=\\log_2(x-1)$, $b=\\log_2(x-3)$.',
        ),
        S('$a+b-ab=1\\Rightarrow(a-1)(1-b)=0$'),
        T(
          '$a=1$: $x-1=2$, $x=3$ — sohaga kirmaydi. $b=1$: $x-3=2$, $x_0=5$.',
          '$a=1$: $x-1=2$, $x=3$ — не входит в область. $b=1$: $x-3=2$, $x_0=5$.',
          '$a=1$: $x-1=2$, $x=3$ is outside the domain. $b=1$: $x-3=2$, $x_0=5$.',
        ),
        S('$\\frac{3\\cdot 5+1}{4}=4$'),
      ],
      H(
        T(
          "Kvadrat uchhadni ko'paytuvchilarga ajrating.",
          'Разложите квадратный трёхчлен на множители.',
          'Factor the quadratic expression.',
        ),
        T(
          "Ikki logarifmni $a$ va $b$ deb belgilab, tenglamani ko'paytmaga keltiring.",
          'Обозначьте логарифмы через $a$ и $b$ и разложите уравнение на множители.',
          'Call the logarithms $a$ and $b$ and factor the equation.',
        ),
        S('$(a-1)(1-b)=0,\\quad x>3$'),
      ),
      '[Rational(3*n + 1, 4) for n in [4,5,6,7,8,9,10,11,12] if simplify(log(n*n - 4*n + 3, 2) - log(n - 1, 2)*log(n - 3, 2) - 1) == 0][0]',
      '4',
    ),
  ),
  past(
    5,
    'att-parameters',
    3,
    mcf(
      T(
        '$2x^2-(a+b+3)x+a+b=0$ tenglamaning ildizlari $a$ va $b$. $a\\cdot b$ ni toping.',
        'Корни уравнения $2x^2-(a+b+3)x+a+b=0$ равны $a$ и $b$. Найдите $a\\cdot b$.',
        'The roots of $2x^2-(a+b+3)x+a+b=0$ are $a$ and $b$. Find $a\\cdot b$.',
      ),
      [3, 2],
      [
        [-3, 2],
        [-2, 3],
        [2, 3],
      ],
      [
        T(
          'Viyet teoremasi: $a+b=\\frac{a+b+3}{2}$, $ab=\\frac{a+b}{2}$.',
          'По теореме Виета $a+b=\\frac{a+b+3}{2}$, $ab=\\frac{a+b}{2}$.',
          "By Vieta's formulas $a+b=\\frac{a+b+3}{2}$ and $ab=\\frac{a+b}{2}$.",
        ),
        S('$2(a+b)=a+b+3\\Rightarrow a+b=3$'),
        S('$ab=\\frac{3}{2}$'),
        T(
          'Tekshirish: $2x^2-6x+3=0$, $D=36-24>0$ — ildizlar haqiqiy.',
          'Проверка: $2x^2-6x+3=0$, $D=36-24>0$ — корни действительные.',
          'Check: $2x^2-6x+3=0$ has $D=36-24>0$, so the roots are real.',
        ),
      ],
      H(
        T(
          "Ildizlar yig'indisi va ko'paytmasini koeffitsiyentlar orqali yozing.",
          'Выразите сумму и произведение корней через коэффициенты.',
          'Express the sum and the product of the roots by the coefficients.',
        ),
        T('Avval $a+b$ ni toping.', 'Сначала найдите $a+b$.', 'Find $a+b$ first.'),
        S('$a+b=3,\\quad ab=\\frac{a+b}{2}$'),
      ),
      '(lambda r: expand(r[0]*r[1]))(solve(Eq(2*x**2 - (solve(Eq(2*s, s + 3), s)[0] + 3)*x + solve(Eq(2*s, s + 3), s)[0], 0), x))',
    ),
  ),
  past(
    6,
    'att-expressions',
    3,
    mc(
      T(
        'Ifodani soddalashtiring: $\\left(\\frac{9a^2-16b^2}{3a+4b}-\\frac{a^2b-3ab^2}{ab}\\right)^2:\\left(6ab-\\frac{8a^3-b^3}{2a-b}\\right)$.',
        'Упростите выражение: $\\left(\\frac{9a^2-16b^2}{3a+4b}-\\frac{a^2b-3ab^2}{ab}\\right)^2:\\left(6ab-\\frac{8a^3-b^3}{2a-b}\\right)$.',
        'Simplify $\\left(\\frac{9a^2-16b^2}{3a+4b}-\\frac{a^2b-3ab^2}{ab}\\right)^2:\\left(6ab-\\frac{8a^3-b^3}{2a-b}\\right)$.',
      ),
      '$-1$',
      ['$1$', '$\\frac{1}{2a-b}$', '$\\frac{1}{b-2a}$'],
      [
        S('$\\frac{(3a-4b)(3a+4b)}{3a+4b}-\\frac{ab(a-3b)}{ab}=3a-4b-a+3b=2a-b$'),
        S('$\\frac{8a^3-b^3}{2a-b}=4a^2+2ab+b^2$'),
        S('$6ab-(4a^2+2ab+b^2)=-(4a^2-4ab+b^2)=-(2a-b)^2$'),
        S('$(2a-b)^2:\\left(-(2a-b)^2\\right)=-1$'),
      ],
      H(
        T(
          "Har bir kasrni qisqa ko'paytirish formulalari bilan qisqartiring.",
          'Сократите каждую дробь по формулам сокращённого умножения.',
          'Reduce every fraction with the special product formulas.',
        ),
        S('$8a^3-b^3=(2a-b)(4a^2+2ab+b^2)$'),
        S('$\\frac{(2a-b)^2}{6ab-4a^2-2ab-b^2}$'),
      ),
      // value at a = 5, b = 2
      '(lambda a, b: (Rational(9*a*a - 16*b*b, 3*a + 4*b) - Rational(a*a*b - 3*a*b*b, a*b))**2/(6*a*b - Rational(8*a**3 - b**3, 2*a - b)))(5, 2)',
      '-1',
    ),
  ),
  past(
    7,
    'att-expressions',
    3,
    mcf(
      T(
        'Hisoblang: $(\\sqrt{45}-\\sqrt{20})\\cdot\\sqrt{5}+9^{0{,}5}\\cdot 625^{0{,}25}-\\frac{5}{\\sin\\left(-\\frac{\\pi}{3}\\right)\\cdot\\cos\\frac{\\pi}{6}}+\\log_5 1$.',
        'Вычислите: $(\\sqrt{45}-\\sqrt{20})\\cdot\\sqrt{5}+9^{0{,}5}\\cdot 625^{0{,}25}-\\frac{5}{\\sin\\left(-\\frac{\\pi}{3}\\right)\\cdot\\cos\\frac{\\pi}{6}}+\\log_5 1$.',
        'Evaluate $(\\sqrt{45}-\\sqrt{20})\\cdot\\sqrt{5}+9^{0.5}\\cdot 625^{0.25}-\\frac{5}{\\sin\\left(-\\frac{\\pi}{3}\\right)\\cdot\\cos\\frac{\\pi}{6}}+\\log_5 1$.',
      ),
      [80, 3],
      [
        [20, 3],
        [40, 3],
        [65, 3],
      ],
      [
        S('$(3\\sqrt{5}-2\\sqrt{5})\\cdot\\sqrt{5}=5$'),
        T(
          '$9^{\\frac{1}{2}}\\cdot 625^{\\frac{1}{4}}=3\\cdot 5=15$, $\\log_5 1=0$.',
          '$9^{\\frac{1}{2}}\\cdot 625^{\\frac{1}{4}}=3\\cdot 5=15$, $\\log_5 1=0$.',
          '$9^{\\frac{1}{2}}\\cdot 625^{\\frac{1}{4}}=3\\cdot 5=15$, $\\log_5 1=0$.',
        ),
        S(
          '$\\sin\\left(-\\frac{\\pi}{3}\\right)\\cos\\frac{\\pi}{6}=-\\frac{\\sqrt{3}}{2}\\cdot\\frac{\\sqrt{3}}{2}=-\\frac{3}{4},\\quad -\\frac{5}{-\\frac{3}{4}}=\\frac{20}{3}$',
        ),
        S('$5+15+\\frac{20}{3}+0=\\frac{80}{3}$'),
      ],
      H(
        T(
          "Ifodani to'rtta mustaqil qismga bo'lib hisoblang.",
          'Разбейте выражение на четыре независимые части.',
          'Split the expression into four independent parts.',
        ),
        T(
          'Sinus — toq funksiya; kasr daraja — ildiz.',
          'Синус — нечётная функция; дробная степень — это корень.',
          'Sine is an odd function; a fractional power is a root.',
        ),
        S('$5+15-5:\\left(-\\frac{3}{4}\\right)$'),
      ),
      'simplify((sqrt(45) - sqrt(20))*sqrt(5) + sqrt(9)*Integer(625)**Rational(1,4) - 5/(sin(-pi/3)*cos(pi/6)) + log(1, 5))',
    ),
  ),
  past(
    8,
    'att-expressions',
    4,
    mcn(
      T(
        "$P$ va $Q$ ko'phadlar uchun $(x-3)\\cdot P(4x-1)=Q(x+2)+q-3$ ayniyat o'rinli, $q$ — son. $Q(x)$ ni $x-5$ ga bo'lgandagi qoldiq $-3$, $P(x)$ ni $x-3$ ga bo'lgandagi qoldiq $2$. $Q(3)$ ni toping.",
        'Для многочленов $P$ и $Q$ верно тождество $(x-3)\\cdot P(4x-1)=Q(x+2)+q-3$, $q$ — число. Остаток от деления $Q(x)$ на $x-5$ равен $-3$, остаток от деления $P(x)$ на $x-3$ равен $2$. Найдите $Q(3)$.',
        'For polynomials $P$ and $Q$ the identity $(x-3)\\cdot P(4x-1)=Q(x+2)+q-3$ holds, where $q$ is a number. The remainder of $Q(x)$ divided by $x-5$ is $-3$; the remainder of $P(x)$ divided by $x-3$ is $2$. Find $Q(3)$.',
      ),
      -7,
      [-11, 1, 4],
      [
        T(
          'Bezu teoremasi: $Q(5)=-3$, $P(3)=2$.',
          'По теореме Безу $Q(5)=-3$, $P(3)=2$.',
          'By the remainder theorem $Q(5)=-3$, $P(3)=2$.',
        ),
        T(
          '$x=3$: $0=Q(5)+q-3=-3+q-3$, demak $q=6$.',
          '$x=3$: $0=Q(5)+q-3=-3+q-3$, значит $q=6$.',
          '$x=3$: $0=Q(5)+q-3=-3+q-3$, so $q=6$.',
        ),
        T(
          '$x=1$: $-2\\cdot P(3)=Q(3)+6-3$, $-4=Q(3)+3$, $Q(3)=-7$.',
          '$x=1$: $-2\\cdot P(3)=Q(3)+6-3$, $-4=Q(3)+3$, $Q(3)=-7$.',
          '$x=1$: $-2\\cdot P(3)=Q(3)+6-3$, $-4=Q(3)+3$, $Q(3)=-7$.',
        ),
      ],
      H(
        T(
          "Qoldiqlarni Bezu teoremasi bilan ko'phad qiymatlariga aylantiring.",
          'По теореме Безу переведите остатки в значения многочленов.',
          'Use the remainder theorem to turn remainders into values.',
        ),
        T(
          "Ayniyatda $x$ ga shunday qiymat beringki, $Q(5)$ va $P(3)$ paydo bo'lsin.",
          'Подставьте в тождество такие $x$, чтобы появились $Q(5)$ и $P(3)$.',
          'Substitute values of $x$ that produce $Q(5)$ and $P(3)$.',
        ),
        S('$x=3:\\ q=6;\\qquad x=1:\\ -2P(3)=Q(3)+q-3$'),
      ),
      '(lambda s: s[t])(solve([Eq((3 - 3)*u, -3 + q - 3), Eq((1 - 3)*2, t + q - 3)], [t, q]))',
    ),
  ),
  past(
    9,
    'att-progressions',
    3,
    mcn(
      T(
        "Arifmetik progressiyada $a_4=16$, $a_7+a_{10}=5$. Dastlabki $18$ ta hadning yig'indisini toping.",
        'В арифметической прогрессии $a_4=16$, $a_7+a_{10}=5$. Найдите сумму первых $18$ членов.',
        'In an arithmetic progression $a_4=16$ and $a_7+a_{10}=5$. Find the sum of the first $18$ terms.',
      ),
      -9,
      [-18, -6, -12],
      [
        S('$a_1+3d=16,\\quad 2a_1+15d=5$'),
        T(
          "Birinchi tenglamani $2$ ga ko'paytirib, ikkinchisidan ayiramiz: $9d=5-32=-27$, $d=-3$, $a_1=25$.",
          'Умножим первое уравнение на $2$ и вычтем из второго: $9d=5-32=-27$, $d=-3$, $a_1=25$.',
          'Double the first equation and subtract it from the second: $9d=5-32=-27$, $d=-3$, $a_1=25$.',
        ),
        S('$S_{18}=\\frac{2a_1+17d}{2}\\cdot 18=9(50-51)=-9$'),
      ],
      H(
        T(
          'Hamma hadni $a_1$ va $d$ orqali yozing.',
          'Выразите все члены через $a_1$ и $d$.',
          'Write all terms with $a_1$ and $d$.',
        ),
        T(
          "Ikki noma'lumli sistemadan $d$ ni toping.",
          'Из системы двух уравнений найдите $d$.',
          'Find $d$ from the system of two equations.',
        ),
        S('$S_{18}=9(2a_1+17d),\\ a_1=25,\\ d=-3$'),
      ),
      '(lambda s: 18*s[a] + 153*s[d])(solve([Eq(a + 3*d, 16), Eq(2*a + 15*d, 5)], [a, d]))',
    ),
  ),
  past(
    10,
    'att-expressions',
    2,
    mc(
      T(
        "Har bir tasdiqning to'g'ri yoki noto'g'riligini aniqlang.\n1. Sonning raqamlari yig'indisi $3$ ga bo'linsa, son ham $3$ ga bo'linadi.\n2. $c\\log_bx+d\\log_by=\\log_b(x^cy^d)$, bunda $b>0$, $b\\ne 1$, $x>0$, $y>0$.\n3. $(\\operatorname{tg}x)'=-\\frac{1}{\\cos^2x}$, bunda $x\\ne\\frac{\\pi}{2}+\\pi k$.",
        "Определите, верно ли каждое утверждение.\n1. Если сумма цифр числа делится на $3$, то и число делится на $3$.\n2. $c\\log_bx+d\\log_by=\\log_b(x^cy^d)$ при $b>0$, $b\\ne 1$, $x>0$, $y>0$.\n3. $(\\operatorname{tg}x)'=-\\frac{1}{\\cos^2x}$ при $x\\ne\\frac{\\pi}{2}+\\pi k$.",
        "Decide whether each statement is true or false.\n1. If the sum of the digits of a number is divisible by $3$, the number is divisible by $3$.\n2. $c\\log_bx+d\\log_by=\\log_b(x^cy^d)$ for $b>0$, $b\\ne 1$, $x>0$, $y>0$.\n3. $(\\tan x)'=-\\frac{1}{\\cos^2x}$ for $x\\ne\\frac{\\pi}{2}+\\pi k$.",
      ),
      opt(
        "1 — to'g'ri, 2 — to'g'ri, 3 — noto'g'ri",
        '1 — верно, 2 — верно, 3 — неверно',
        '1 — true, 2 — true, 3 — false',
      ),
      [
        opt(
          "1 — to'g'ri, 2 — to'g'ri, 3 — to'g'ri",
          '1 — верно, 2 — верно, 3 — верно',
          '1 — true, 2 — true, 3 — true',
        ),
        opt(
          "1 — noto'g'ri, 2 — noto'g'ri, 3 — noto'g'ri",
          '1 — неверно, 2 — неверно, 3 — неверно',
          '1 — false, 2 — false, 3 — false',
        ),
        opt(
          "1 — noto'g'ri, 2 — noto'g'ri, 3 — to'g'ri",
          '1 — неверно, 2 — неверно, 3 — верно',
          '1 — false, 2 — false, 3 — true',
        ),
      ],
      [
        T(
          "$10^k$ ni $3$ ga bo'lganda qoldiq $1$, shuning uchun son va uning raqamlari yig'indisi $3$ ga bir xil qoldiq beradi: 1 — to'g'ri.",
          'Остаток $10^k$ при делении на $3$ равен $1$, поэтому число и сумма его цифр дают один и тот же остаток: 1 — верно.',
          '$10^k$ leaves remainder $1$ when divided by $3$, so a number and its digit sum leave the same remainder: 1 is true.',
        ),
        T(
          "$c\\log_bx=\\log_bx^c$ va $\\log_bu+\\log_bv=\\log_b(uv)$: 2 — to'g'ri.",
          '$c\\log_bx=\\log_bx^c$ и $\\log_bu+\\log_bv=\\log_b(uv)$: 2 — верно.',
          '$c\\log_bx=\\log_bx^c$ and $\\log_bu+\\log_bv=\\log_b(uv)$: 2 is true.',
        ),
        T(
          "$\\left(\\frac{\\sin x}{\\cos x}\\right)'=\\frac{\\cos^2x+\\sin^2x}{\\cos^2x}=\\frac{1}{\\cos^2x}$, ishora musbat: 3 — noto'g'ri.",
          "$\\left(\\frac{\\sin x}{\\cos x}\\right)'=\\frac{\\cos^2x+\\sin^2x}{\\cos^2x}=\\frac{1}{\\cos^2x}$, знак плюс: 3 — неверно.",
          "$\\left(\\frac{\\sin x}{\\cos x}\\right)'=\\frac{\\cos^2x+\\sin^2x}{\\cos^2x}=\\frac{1}{\\cos^2x}$, with a plus sign: 3 is false.",
        ),
      ],
      H(
        T(
          "Har bir tasdiqni alohida tekshiring; formulalardagi ishoralarga e'tibor bering.",
          'Проверьте каждое утверждение отдельно; следите за знаками в формулах.',
          'Check each statement separately and watch the signs in the formulas.',
        ),
        T(
          "Tangensni $\\frac{\\sin x}{\\cos x}$ deb yozib, bo'linma hosilasini oling.",
          'Запишите тангенс как $\\frac{\\sin x}{\\cos x}$ и возьмите производную частного.',
          'Write tangent as $\\frac{\\sin x}{\\cos x}$ and use the quotient rule.',
        ),
        S('$\\frac{\\cos^2x+\\sin^2x}{\\cos^2x}$'),
      ),
    ),
  ),
  past(
    11,
    'att-word-problems',
    3,
    mcn(
      T(
        "Ikki ishchi bir xil detal tayyorlaydi. Birinchisi $77$ ta detalni ikkinchisi $99$ ta detal tayyorlaydigan vaqtdan $4$ soat kam vaqtda tayyorlaydi. Birinchi ishchi bir soatda ikkinchisidan $2$ ta ko'p detal tayyorlaydi. Ikkinchi ishchi bir soatda nechta detal tayyorlaydi?",
        'Двое рабочих делают одинаковые детали. На $77$ деталей первый тратит на $4$ часа меньше, чем второй на $99$ деталей. За час первый делает на $2$ детали больше второго. Сколько деталей в час делает второй рабочий?',
        'Two workers make identical parts. The first needs $4$ hours less for $77$ parts than the second needs for $99$ parts. The first makes $2$ more parts per hour than the second. How many parts per hour does the second worker make?',
      ),
      9,
      [8, 10, 11],
      [
        T(
          'Ikkinchi ishchi soatiga $x$ ta, birinchisi $x+2$ ta detal tayyorlaydi: $\\frac{99}{x}-\\frac{77}{x+2}=4$.',
          'Второй делает $x$ деталей в час, первый $x+2$: $\\frac{99}{x}-\\frac{77}{x+2}=4$.',
          'The second makes $x$ parts per hour, the first $x+2$: $\\frac{99}{x}-\\frac{77}{x+2}=4$.',
        ),
        S('$99(x+2)-77x=4x(x+2)\\Rightarrow 4x^2-14x-198=0\\Rightarrow 2x^2-7x-99=0$'),
        S('$D=49+792=841=29^2,\\quad x=\\frac{7+29}{4}=9$'),
        T(
          'Tekshirish: $\\frac{99}{9}=11$ soat, $\\frac{77}{11}=7$ soat, farqi $4$ soat.',
          'Проверка: $\\frac{99}{9}=11$ ч, $\\frac{77}{11}=7$ ч, разность $4$ ч.',
          'Check: $\\frac{99}{9}=11$ h, $\\frac{77}{11}=7$ h, the difference is $4$ h.',
        ),
      ],
      H(
        T(
          'Vaqtlarni ish unumdorligi orqali yozib, tenglama tuzing.',
          'Выразите время через производительность и составьте уравнение.',
          'Express the times by the rates and set up an equation.',
        ),
        T(
          'Ikkinchi ishchining soatlik ishini $x$ deb oling.',
          'Примите часовую выработку второго за $x$.',
          'Let the hourly output of the second worker be $x$.',
        ),
        S('$\\frac{99}{x}-\\frac{77}{x+2}=4$'),
      ),
      '[n for n in [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15] if Rational(99, n) - Rational(77, n + 2) == 4][0]',
    ),
  ),
  past(
    12,
    'att-word-problems',
    3,
    mc(
      T(
        "Firma ikki paket aksiya sotib oldi va ularni jami $7\\,680\\,000$ so'mga sotib, $28\\%$ foyda ko'rdi. Birinchi paketdan $40\\%$, ikkinchisidan $20\\%$ foyda olindi. Ikkinchi paket necha so'mga olingan edi?",
        'Фирма купила два пакета акций и продала их вместе за $7\\,680\\,000$ сумов, получив $28\\%$ прибыли. Первый пакет принёс $40\\%$, второй — $20\\%$ прибыли. За сколько сумов был куплен второй пакет?',
        'A firm bought two packages of shares and sold them together for $7\\,680\\,000$ sums with a profit of $28\\%$. The first package gave a $40\\%$ profit, the second $20\\%$. For how many sums was the second package bought?',
      ),
      opt("3,6 mln so'm", '3,6 млн сумов', '3.6 million sums'),
      [
        opt("3,2 mln so'm", '3,2 млн сумов', '3.2 million sums'),
        opt("4 mln so'm", '4 млн сумов', '4 million sums'),
        opt("4,2 mln so'm", '4,2 млн сумов', '4.2 million sums'),
      ],
      [
        T(
          "Foyda xarid narxidan olinadi: jami xarid $7\\,680\\,000:1{,}28=6\\,000\\,000$ so'm.",
          'Прибыль считается от цены покупки: вся покупка $7\\,680\\,000:1{,}28=6\\,000\\,000$ сумов.',
          'The profit is counted from the purchase price: the total purchase is $7\\,680\\,000:1.28=6\\,000\\,000$ sums.',
        ),
        T(
          'Paketlar narxi $x$ va $y$ (mln): $x+y=6$, $0{,}4x+0{,}2y=0{,}28\\cdot 6=1{,}68$.',
          'Цены пакетов $x$ и $y$ (млн): $x+y=6$, $0{,}4x+0{,}2y=0{,}28\\cdot 6=1{,}68$.',
          'Let the prices be $x$ and $y$ (millions): $x+y=6$, $0.4x+0.2y=0.28\\cdot 6=1.68$.',
        ),
        T(
          "$x=6-y$ ni qo'yamiz: $2{,}4-0{,}2y=1{,}68$, $y=3{,}6$.",
          'Подставим $x=6-y$: $2{,}4-0{,}2y=1{,}68$, $y=3{,}6$.',
          'Substitute $x=6-y$: $2.4-0.2y=1.68$, $y=3.6$.',
        ),
      ],
      H(
        T(
          'Foiz qaysi summadan hisoblanadi — xarid narxidanmi yoki sotuv narxidanmi?',
          'От какой суммы берутся проценты — от цены покупки или продажи?',
          'Which amount are the percentages taken from: the purchase or the selling price?',
        ),
        T(
          'Avval ikkala paketning umumiy xarid narxini toping.',
          'Сначала найдите общую цену покупки двух пакетов.',
          'First find the total purchase price of both packages.',
        ),
        T(
          '$x+y=6$, $0{,}4x+0{,}2y=0{,}28\\cdot 6$',
          '$x+y=6$, $0{,}4x+0{,}2y=0{,}28\\cdot 6$',
          '$x+y=6$, $0.4x+0.2y=0.28\\cdot 6$',
        ),
      ),
      'solve([Eq(Rational(7,5)*x + Rational(6,5)*y, 7680000), Eq(Rational(32,25)*(x + y), 7680000)], [x, y])[y]/1000000',
      '18/5',
    ),
  ),
  past(
    13,
    'att-word-problems',
    4,
    mc(
      T(
        "$A$ dan $B$ ga yuk mashinasi yo'lga chiqdi, $1$ soatdan keyin $A$ dan yengil mashina chiqdi va ikkalasi $B$ ga bir vaqtda yetib keldi. Agar ular bir vaqtda qarama-qarshi — yuk mashinasi $A$ dan, yengil mashina $B$ dan — yo'lga chiqsa, $1$ soat $12$ minutdan keyin uchrashadi. Yuk mashinasi butun yo'lni necha soatda bosib o'tadi?",
        'Из $A$ в $B$ выехал грузовик, а через $1$ час из $A$ — легковая машина; в $B$ они прибыли одновременно. Если они выедут одновременно навстречу — грузовик из $A$, легковая из $B$, — то встретятся через $1$ ч $12$ мин. За сколько часов грузовик проезжает весь путь?',
        'A truck leaves $A$ for $B$ and $1$ hour later a car leaves $A$; they reach $B$ at the same time. If they start simultaneously towards each other, the truck from $A$ and the car from $B$, they meet after $1$ h $12$ min. In how many hours does the truck cover the whole way?',
      ),
      '$3$',
      ['$2$', opt('$1{,}5$', '$1{,}5$', '$1.5$'), opt('$2{,}5$', '$2{,}5$', '$2.5$')],
      [
        T(
          "Yuk mashinasi yo'lni $t$ soatda, yengil mashina $t-1$ soatda bosadi. $1$ soat $12$ minut $=\\frac{6}{5}$ soat.",
          'Грузовик проезжает путь за $t$ часов, легковая — за $t-1$. $1$ ч $12$ мин $=\\frac{6}{5}$ ч.',
          'The truck needs $t$ hours, the car $t-1$ hours. $1$ h $12$ min $=\\frac{6}{5}$ h.',
        ),
        S('$\\frac{1}{t}+\\frac{1}{t-1}=\\frac{5}{6}$'),
        S('$6(2t-1)=5t(t-1)\\Rightarrow 5t^2-17t+6=0\\Rightarrow t=3,\\ t=\\frac{2}{5}$'),
        T(
          "$t>1$ bo'lishi kerak, demak $t=3$ soat.",
          'Должно быть $t>1$, значит $t=3$ ч.',
          'We need $t>1$, so $t=3$ h.',
        ),
      ],
      H(
        T(
          "Butun yo'lni $1$ deb oling va tezliklarni vaqt orqali yozing.",
          'Примите весь путь за $1$ и выразите скорости через время.',
          'Take the whole way as $1$ and express the speeds by the times.',
        ),
        T(
          "Qarama-qarshi harakatda tezliklar qo'shiladi.",
          'При движении навстречу скорости складываются.',
          'When they move towards each other the speeds add up.',
        ),
        S('$\\left(\\frac{1}{t}+\\frac{1}{t-1}\\right)\\cdot\\frac{6}{5}=1$'),
      ),
      '[r for r in solve(Eq((1/t + 1/(t - 1))*Rational(72, 60), 1), t) if r > 1][0]',
      '3',
    ),
  ),
  past(
    14,
    'att-round-solids',
    2,
    mc(
      T(
        "$2\\le x\\le 5$, $3\\le y\\le 7$ shartlar bilan berilgan soha $Oy$ o'qi atrofida aylantirildi. Hosil bo'lgan jismning hajmini toping.",
        'Область $2\\le x\\le 5$, $3\\le y\\le 7$ вращают вокруг оси $Oy$. Найдите объём полученного тела.',
        'The region $2\\le x\\le 5$, $3\\le y\\le 7$ is rotated about the $y$-axis. Find the volume of the solid.',
      ),
      '$84\\pi$',
      ['$78\\pi$', '$92\\pi$', '$96\\pi$'],
      [
        T(
          "Soha — $3\\times 4$ to'g'ri to'rtburchak; aylanganda ichi teshik silindr hosil bo'ladi: $R=5$, $r=2$, $h=7-3=4$.",
          'Область — прямоугольник $3\\times 4$; при вращении получается цилиндр с отверстием: $R=5$, $r=2$, $h=7-3=4$.',
          'The region is a $3\\times 4$ rectangle; rotation gives a hollow cylinder with $R=5$, $r=2$, $h=7-3=4$.',
        ),
        S('$V=\\pi(R^2-r^2)h=\\pi(25-4)\\cdot 4=84\\pi$'),
      ],
      H(
        T(
          "To'g'ri to'rtburchak $Oy$ o'qiga tegmaydi — ichida bo'shliq qoladi.",
          'Прямоугольник не касается оси $Oy$ — внутри остаётся пустота.',
          'The rectangle does not touch the $y$-axis, so there is a hole inside.',
        ),
        T(
          'Katta silindr hajmidan kichigini ayiring.',
          'Из объёма большого цилиндра вычтите объём меньшего.',
          'Subtract the volume of the small cylinder from the big one.',
        ),
        S('$V=\\pi(5^2-2^2)\\cdot 4$'),
      ),
      // cylindrical shells
      '(2*pi*x*(7 - 3)).integrate((x, 2, 5))',
      '84*pi',
    ),
  ),
  past(
    15,
    'att-integral',
    5,
    mcn(
      T(
        '$f(x)=\\begin{cases}2x-1,&x<0\\\\x^2+a,&x\\ge 0\\end{cases}$ funksiya uzluksiz. $\\int\\limits_{-3}^{2}\\left(f(x+1)-|f(x)|\\right)dx$ ni hisoblang.',
        'Функция $f(x)=\\begin{cases}2x-1,&x<0\\\\x^2+a,&x\\ge 0\\end{cases}$ непрерывна. Вычислите $\\int\\limits_{-3}^{2}\\left(f(x+1)-|f(x)|\\right)dx$.',
        'The function $f(x)=\\begin{cases}2x-1,&x<0\\\\x^2+a,&x\\ge 0\\end{cases}$ is continuous. Evaluate $\\int\\limits_{-3}^{2}\\left(f(x+1)-|f(x)|\\right)dx$.',
      ),
      -14,
      [-12, -10, -8],
      [
        T(
          'Uzluksizlik $x=0$ da: $2\\cdot 0-1=a$, $a=-1$.',
          'Непрерывность при $x=0$: $2\\cdot 0-1=a$, $a=-1$.',
          'Continuity at $x=0$: $2\\cdot 0-1=a$, so $a=-1$.',
        ),
        S(
          '$\\int\\limits_{-3}^{2}f(x+1)dx=\\int\\limits_{-2}^{3}f(t)dt=\\int\\limits_{-2}^{0}(2t-1)dt+\\int\\limits_{0}^{3}(t^2-1)dt=-6+6=0$',
        ),
        T(
          '$|f(x)|$: $x<0$ da $1-2x$, $0\\le x\\le 1$ da $1-x^2$, $x\\ge 1$ da $x^2-1$.',
          '$|f(x)|$: при $x<0$ это $1-2x$, при $0\\le x\\le 1$ — $1-x^2$, при $x\\ge 1$ — $x^2-1$.',
          '$|f(x)|$ equals $1-2x$ for $x<0$, $1-x^2$ for $0\\le x\\le 1$, $x^2-1$ for $x\\ge 1$.',
        ),
        S(
          '$\\int\\limits_{-3}^{2}|f(x)|dx=\\int\\limits_{-3}^{0}(1-2x)dx+\\int\\limits_{0}^{1}(1-x^2)dx+\\int\\limits_{1}^{2}(x^2-1)dx=12+\\frac{2}{3}+\\frac{4}{3}=14$',
        ),
        S('$0-14=-14$'),
      ],
      H(
        T(
          'Avval uzluksizlikdan $a$ ni toping.',
          'Сначала из непрерывности найдите $a$.',
          'First find $a$ from continuity.',
        ),
        T(
          "$f(x+1)$ uchun chegaralarni suring, $|f(x)|$ ni esa ishora bo'yicha bo'laklarga ajrating.",
          'Для $f(x+1)$ сдвиньте пределы, а $|f(x)|$ разбейте по знаку.',
          'Shift the limits for $f(x+1)$ and split $|f(x)|$ by sign.',
        ),
        S('$\\int\\limits_{-2}^{3}f(t)dt-\\int\\limits_{-3}^{2}|f(x)|dx$'),
      ),
      '(2*x + 1).integrate((x, -3, -1)) + (x**2 + 2*x).integrate((x, -1, 2)) - (1 - 2*x).integrate((x, -3, 0)) - (1 - x**2).integrate((x, 0, 1)) - (x**2 - 1).integrate((x, 1, 2))',
    ),
  ),
  past(
    16,
    'att-binomial',
    3,
    mcn(
      T(
        "$(2x-3y)^7$ yoyilmasining hadlaridan biri $k\\cdot x^m\\cdot y^{m+1}$ ko'rinishda. $\\frac{k}{m}$ ni toping.",
        'Один из членов разложения $(2x-3y)^7$ имеет вид $k\\cdot x^m\\cdot y^{m+1}$. Найдите $\\frac{k}{m}$.',
        'One of the terms in the expansion of $(2x-3y)^7$ has the form $k\\cdot x^m\\cdot y^{m+1}$. Find $\\frac{k}{m}$.',
      ),
      7560,
      [5670, -5670, -7560],
      [
        T(
          "Darajalar yig'indisi $7$: $m+m+1=7$, $m=3$.",
          'Сумма степеней равна $7$: $m+m+1=7$, $m=3$.',
          'The exponents add up to $7$: $m+m+1=7$, $m=3$.',
        ),
        S('$k=C_7^4\\cdot 2^3\\cdot(-3)^4=35\\cdot 8\\cdot 81=22680$'),
        S('$\\frac{k}{m}=\\frac{22680}{3}=7560$'),
      ],
      H(
        T(
          "Har bir hadda $x$ va $y$ darajalari yig'indisi nechaga teng?",
          'Чему равна сумма степеней $x$ и $y$ в каждом члене?',
          'What do the exponents of $x$ and $y$ add up to in every term?',
        ),
        T(
          '$m$ ni toping va binom formulasidan koeffitsiyentni yozing.',
          'Найдите $m$ и запишите коэффициент по формуле бинома.',
          'Find $m$ and write the coefficient by the binomial formula.',
        ),
        S('$k=C_7^4\\cdot 2^3\\cdot(-3)^4,\\quad m=3$'),
      ),
      'expand((2*x - 3*y)**7).coeff(x, 3).coeff(y, 4)/3',
    ),
  ),
  past(
    17,
    'att-derivative',
    3,
    mcn(
      T(
        '$f(x)=\\begin{cases}x^2+2,&x>3\\\\ax+b,&x\\le 3\\end{cases}$ funksiya $x=3$ nuqtada hosilaga ega. $a+b$ ni toping.',
        'Функция $f(x)=\\begin{cases}x^2+2,&x>3\\\\ax+b,&x\\le 3\\end{cases}$ имеет производную в точке $x=3$. Найдите $a+b$.',
        'The function $f(x)=\\begin{cases}x^2+2,&x>3\\\\ax+b,&x\\le 3\\end{cases}$ has a derivative at $x=3$. Find $a+b$.',
      ),
      -1,
      [-13, 13, 1],
      [
        T(
          'Hosilalar teng: $a=2\\cdot 3=6$.',
          'Производные равны: $a=2\\cdot 3=6$.',
          'Equal derivatives: $a=2\\cdot 3=6$.',
        ),
        T(
          'Uzluksizlik: $3a+b=3^2+2=11$, $b=11-18=-7$.',
          'Непрерывность: $3a+b=3^2+2=11$, $b=11-18=-7$.',
          'Continuity: $3a+b=3^2+2=11$, $b=11-18=-7$.',
        ),
        S('$a+b=6-7=-1$'),
      ],
      H(
        T(
          "Hosila mavjud bo'lsa, funksiya uzluksiz ham bo'ladi.",
          'Если производная существует, функция непрерывна.',
          'If the derivative exists, the function is continuous too.',
        ),
        T(
          "$x=3$ da ikkala bo'lakning qiymatlari va hosilalari teng.",
          'При $x=3$ равны и значения, и производные двух частей.',
          'At $x=3$ both the values and the derivatives of the two pieces agree.',
        ),
        S('$a=6,\\quad 3a+b=11$'),
      ),
      // the line is the tangent to x**2 + 2 at x = 3; its value at x = 1
      '(lambda g: g.subs(x, 3) + g.diff(x).subs(x, 3)*(1 - 3))(x**2 + 2)',
    ),
  ),
  past(
    18,
    'att-polyhedra',
    3,
    mc(
      T(
        'Uchburchakli piramida asosining tomonlari $6$, $8$ va $10$; asosidagi barcha ikki yoqli burchaklar $60^\\circ$. Piramidaning hajmini toping.',
        'Стороны основания треугольной пирамиды $6$, $8$ и $10$; все двугранные углы при основании равны $60^\\circ$. Найдите объём пирамиды.',
        'The sides of the base of a triangular pyramid are $6$, $8$ and $10$; all dihedral angles at the base are $60^\\circ$. Find the volume of the pyramid.',
      ),
      '$16\\sqrt{3}$',
      ['$8\\sqrt{3}$', '$12\\sqrt{3}$', '$\\frac{13\\sqrt{3}}{2}$'],
      [
        T(
          "$6^2+8^2=10^2$ — asos to'g'ri burchakli: $S=\\frac{6\\cdot 8}{2}=24$, $r=\\frac{6+8-10}{2}=2$.",
          '$6^2+8^2=10^2$ — основание прямоугольное: $S=\\frac{6\\cdot 8}{2}=24$, $r=\\frac{6+8-10}{2}=2$.',
          '$6^2+8^2=10^2$, so the base is a right triangle: $S=\\frac{6\\cdot 8}{2}=24$, $r=\\frac{6+8-10}{2}=2$.',
        ),
        T(
          'Ikki yoqli burchaklar teng, demak balandlik asosi — ichki chizilgan aylana markazi: $H=r\\operatorname{tg}60^\\circ=2\\sqrt{3}$.',
          'Двугранные углы равны, поэтому основание высоты — центр вписанной окружности: $H=r\\operatorname{tg}60^\\circ=2\\sqrt{3}$.',
          'The dihedral angles are equal, so the foot of the height is the incentre: $H=r\\tan 60^\\circ=2\\sqrt{3}$.',
        ),
        S('$V=\\frac{1}{3}SH=\\frac{1}{3}\\cdot 24\\cdot 2\\sqrt{3}=16\\sqrt{3}$'),
      ],
      H(
        T(
          "Ikki yoqli burchaklar teng bo'lsa, balandlik asosning qaysi nuqtasiga tushadi?",
          'В какую точку основания падает высота, если двугранные углы равны?',
          'Where does the height land when the dihedral angles are equal?',
        ),
        T(
          'Ichki chizilgan aylana radiusini toping.',
          'Найдите радиус вписанной окружности.',
          'Find the radius of the inscribed circle.',
        ),
        T(
          '$H=2\\operatorname{tg}60^\\circ$, $V=\\frac{1}{3}\\cdot 24\\cdot H$',
          '$H=2\\operatorname{tg}60^\\circ$, $V=\\frac{1}{3}\\cdot 24\\cdot H$',
          '$H=2\\tan 60^\\circ$, $V=\\frac{1}{3}\\cdot 24\\cdot H$',
        ),
      ),
      // lateral area = S/cos60, slant height = 2*lateral/perimeter
      '(lambda m, r: 24*sqrt(m**2 - r**2)/3)(2*24/cos(pi/3)/24, 2*Rational(24, 24))',
      '16*sqrt(3)',
    ),
    { also: ['2025-spring'] },
  ),
  past(
    19,
    'att-vectors',
    3,
    mc(
      T(
        '$\\vec a(-4;2;4)$, $\\vec b(\\sqrt{2};-\\sqrt{2};0)$. $2\\vec a$ va $\\frac{1}{2}\\vec b$ vektorlar orasidagi burchakni toping.',
        'Даны $\\vec a(-4;2;4)$, $\\vec b(\\sqrt{2};-\\sqrt{2};0)$. Найдите угол между векторами $2\\vec a$ и $\\frac{1}{2}\\vec b$.',
        'Let $\\vec a=(-4,2,4)$ and $\\vec b=(\\sqrt{2},-\\sqrt{2},0)$. Find the angle between $2\\vec a$ and $\\frac{1}{2}\\vec b$.',
      ),
      '$135^\\circ$',
      ['$45^\\circ$', '$60^\\circ$', '$120^\\circ$'],
      [
        T(
          "Musbat songa ko'paytirish yo'nalishni o'zgartirmaydi, demak burchak $\\vec a$ va $\\vec b$ orasidagi burchakka teng.",
          'Умножение на положительное число не меняет направления, поэтому угол равен углу между $\\vec a$ и $\\vec b$.',
          'Multiplying by a positive number keeps the direction, so the angle equals the angle between $\\vec a$ and $\\vec b$.',
        ),
        S(
          '$\\vec a\\cdot\\vec b=-4\\sqrt{2}-2\\sqrt{2}=-6\\sqrt{2},\\quad|\\vec a|=\\sqrt{16+4+16}=6,\\quad|\\vec b|=2$',
        ),
        S(
          '$\\cos\\varphi=\\frac{-6\\sqrt{2}}{6\\cdot 2}=-\\frac{\\sqrt{2}}{2}\\Rightarrow\\varphi=135^\\circ$',
        ),
      ],
      H(
        T(
          "$2$ va $\\frac{1}{2}$ ko'paytuvchilar burchakka ta'sir qiladimi?",
          'Влияют ли множители $2$ и $\\frac{1}{2}$ на угол?',
          'Do the factors $2$ and $\\frac{1}{2}$ affect the angle?',
        ),
        T(
          "Skalyar ko'paytma orqali kosinusni toping.",
          'Найдите косинус через скалярное произведение.',
          'Find the cosine from the dot product.',
        ),
        S('$\\cos\\varphi=\\frac{-6\\sqrt{2}}{6\\cdot 2}$'),
      ),
      // the only option angle whose cosine squared and sign fit
      '[n for n in [45, 60, 120, 135] if simplify(cos(n*pi/180) - (-8*sqrt(2)/2 - 4*sqrt(2)/2)/(sqrt(64 + 16 + 64)*sqrt(Rational(1,2) + Rational(1,2)))) == 0][0]',
      '135',
    ),
  ),
  past(
    20,
    'att-round-solids',
    3,
    mcn(
      T(
        "Balandligi $6$ bo'lgan ikkita teng konusga suv quyilgan (rasm): birinchisi asosida turibdi, ikkinchisi uchi pastga qaragan; ikkalasida suv balandligi $2$. Suv hajmlari $V_1$ va $V_2$, $V_1+V_2=80$. Bitta konusning hajmini toping.",
        'В два равных конуса высотой $6$ налита вода (рисунок): первый стоит на основании, второй — вершиной вниз; высота воды в обоих $2$. Объёмы воды $V_1$ и $V_2$, $V_1+V_2=80$. Найдите объём одного конуса.',
        'Two equal cones of height $6$ contain water (see the picture): the first stands on its base, the second has its vertex down; the water is $2$ high in both. The volumes of water are $V_1$ and $V_2$ with $V_1+V_2=80$. Find the volume of one cone.',
      ),
      108,
      [120, 124, 135],
      [
        T(
          "Ikkinchi konusda suv — o'xshash konus, nisbat $\\frac{2}{6}=\\frac{1}{3}$: $V_2=\\frac{1}{27}V$.",
          'Во втором конусе вода — подобный конус с коэффициентом $\\frac{2}{6}=\\frac{1}{3}$: $V_2=\\frac{1}{27}V$.',
          'In the second cone the water is a similar cone with ratio $\\frac{2}{6}=\\frac{1}{3}$: $V_2=\\frac{1}{27}V$.',
        ),
        T(
          "Birinchi konusda suv ustidagi bo'sh qism — nisbati $\\frac{4}{6}=\\frac{2}{3}$ bo'lgan konus: $V_1=V-\\frac{8}{27}V=\\frac{19}{27}V$.",
          'В первом конусе пустая часть над водой — подобный конус с коэффициентом $\\frac{4}{6}=\\frac{2}{3}$: $V_1=V-\\frac{8}{27}V=\\frac{19}{27}V$.',
          'In the first cone the empty part above the water is a cone with ratio $\\frac{4}{6}=\\frac{2}{3}$: $V_1=V-\\frac{8}{27}V=\\frac{19}{27}V$.',
        ),
        S('$\\frac{19}{27}V+\\frac{1}{27}V=\\frac{20}{27}V=80\\Rightarrow V=108$'),
      ],
      H(
        T(
          "O'xshash konuslar hajmlari nisbati o'xshashlik koeffitsiyentining kubiga teng.",
          'Объёмы подобных конусов относятся как куб коэффициента подобия.',
          'Volumes of similar cones are in the ratio of the cube of the similarity ratio.',
        ),
        T(
          'Birinchi konusda suvsiz qismni — uchidagi kichik konusni qarang.',
          'В первом конусе рассмотрите пустую часть — малый конус у вершины.',
          'In the first cone look at the empty part, the small cone at the vertex.',
        ),
        S('$\\left(1-\\frac{8}{27}\\right)V+\\frac{1}{27}V=80$'),
      ),
      // cross-section integration, V = k*6**3/3
      '(lambda k: 72*k)(80/((x**2).integrate((x, 4, 6)) + (x**2).integrate((x, 0, 2))))',
    ),
    {
      figure: fig(
        "Ikkita teng konus: chapdagisi asosida, o'ngdagisi uchida turibdi; suv balandligi 2, ustida 4",
        'Два равных конуса: левый стоит на основании, правый — на вершине; высота воды 2, над ней 4',
        'Two equal cones: the left one on its base, the right one on its vertex; the water is 2 high with 4 above it',
        [
          {
            t: 'curve',
            p: [
              ...ell(3.2, 0.5, 180, 360),
              ...ell(2.133, 0.333, 0, 180).map(([x, y]): Pt => [x, y + 2]),
            ],
            shade: true,
          },
          { t: 'arc', c: [0, 0], rx: 3.2, ry: 0.5 },
          { t: 'arc', c: [0, 2], rx: 2.133, ry: 0.333 },
          sg([-3.2, 0], [0, 6]),
          sg([3.2, 0], [0, 6]),
          {
            t: 'curve',
            p: [[9, 0], ...ell(1.067, 0.17, 0, 180).map(([x, y]): Pt => [x + 9, y + 2])],
            shade: true,
          },
          { t: 'arc', c: [9, 6], rx: 3.2, ry: 0.5 },
          { t: 'arc', c: [9, 2], rx: 1.067, ry: 0.17 },
          sg([9, 0], [5.8, 6]),
          sg([9, 0], [12.2, 6]),
          dash([0, 6], [5.8, 6]),
          dash([2.133, 2], [7.933, 2]),
          dash([3.2, 0], [9, 0]),
          tx(4.6, 4, '4'),
          tx(4.9, 1, '2'),
          tx(0, 1, 'V₁'),
          tx(9, 1.35, 'V₂'),
        ],
        320,
      ),
    },
  ),
  past(
    21,
    'att-polyhedra',
    3,
    mc(
      T(
        "$ABCA_1B_1C_1$ — muntazam uchburchakli prizma, asosining tomoni $\\frac{16\\sqrt{3}}{3}$, $BB_1=16$. $BB_1$ qirrada $P$ nuqta olingan, $BP:PB_1=3:5$. $A$, $C$, $P$ nuqtalardan o'tuvchi kesim yuzini toping.",
        '$ABCA_1B_1C_1$ — правильная треугольная призма, сторона основания $\\frac{16\\sqrt{3}}{3}$, $BB_1=16$. На ребре $BB_1$ взята точка $P$, $BP:PB_1=3:5$. Найдите площадь сечения, проходящего через точки $A$, $C$, $P$.',
        '$ABCA_1B_1C_1$ is a regular triangular prism with base side $\\frac{16\\sqrt{3}}{3}$ and $BB_1=16$. Point $P$ on $BB_1$ satisfies $BP:PB_1=3:5$. Find the area of the section through $A$, $C$ and $P$.',
      ),
      '$\\frac{80\\sqrt{3}}{3}$',
      ['$20\\sqrt{3}$', '$24\\sqrt{3}$', '$\\frac{40\\sqrt{3}}{3}$'],
      [
        S('$BP=\\frac{3}{8}\\cdot 16=6$'),
        T(
          "$M$ — $AC$ ning o'rtasi: $BM=\\frac{16\\sqrt{3}}{3}\\cdot\\frac{\\sqrt{3}}{2}=8$.",
          '$M$ — середина $AC$: $BM=\\frac{16\\sqrt{3}}{3}\\cdot\\frac{\\sqrt{3}}{2}=8$.',
          'Let $M$ be the midpoint of $AC$: $BM=\\frac{16\\sqrt{3}}{3}\\cdot\\frac{\\sqrt{3}}{2}=8$.',
        ),
        T(
          "$BP\\perp BM$, demak $PM=\\sqrt{8^2+6^2}=10$; $PA=PC$ bo'lgani uchun $PM\\perp AC$.",
          '$BP\\perp BM$, значит $PM=\\sqrt{8^2+6^2}=10$; так как $PA=PC$, то $PM\\perp AC$.',
          '$BP\\perp BM$, so $PM=\\sqrt{8^2+6^2}=10$; since $PA=PC$, $PM\\perp AC$.',
        ),
        S(
          '$S=\\frac{1}{2}\\cdot AC\\cdot PM=\\frac{1}{2}\\cdot\\frac{16\\sqrt{3}}{3}\\cdot 10=\\frac{80\\sqrt{3}}{3}$',
        ),
      ],
      H(
        T(
          "Kesim — asosi $AC$ bo'lgan teng yonli uchburchak.",
          'Сечение — равнобедренный треугольник с основанием $AC$.',
          'The section is an isosceles triangle with base $AC$.',
        ),
        T(
          '$P$ dan $AC$ ga tushirilgan balandlikni Pifagor teoremasi bilan toping.',
          'Высоту из $P$ к $AC$ найдите по теореме Пифагора.',
          'Find the height from $P$ to $AC$ by the Pythagorean theorem.',
        ),
        S('$PM=\\sqrt{8^2+6^2},\\quad S=\\frac{1}{2}AC\\cdot PM$'),
      ),
      // base area divided by the cosine of the angle between the planes
      '(256*3/Integer(9))*sqrt(3)/4*sqrt(1 + Rational(6, 8)**2)',
      '80*sqrt(3)/3',
    ),
    {
      figure: fig(
        "Muntazam uchburchakli prizma ABCA₁B₁C₁, P nuqta BB₁ qirrada, APC kesim bo'yalgan",
        'Правильная треугольная призма ABCA₁B₁C₁, P на ребре BB₁, сечение APC закрашено',
        'Regular triangular prism ABCA₁B₁C₁ with P on edge BB₁; the section APC is shaded',
        [
          {
            t: 'curve',
            p: [
              [0, 0],
              [4.2, -3.4],
              [9.24, 6],
            ],
            shade: true,
          },
          sg([0, 0], [4.2, -3.4]),
          sg([4.2, -3.4], [9.24, 0]),
          dash([0, 0], [9.24, 0]),
          sg([4.2, -3.4], [9.24, 6]),
          dash([0, 0], [9.24, 6]),
          sg([0, 0], [0, 16]),
          sg([4.2, -3.4], [4.2, 12.6]),
          sg([9.24, 0], [9.24, 16]),
          dot([9.24, 6]),
          tx(0, 0, 'A', 'w'),
          tx(9.24, 0, 'B', 'e'),
          tx(4.2, -3.4, 'C', 's'),
          tx(0, 16, 'A₁', 'nw'),
          tx(9.24, 16, 'B₁', 'ne'),
          tx(4.3, 12.2, 'C₁', 'se'),
          tx(9.24, 6, 'P', 'e'),
          poly([
            [0, 16],
            [4.2, 12.6],
            [9.24, 16],
          ]),
        ],
        220,
      ),
    },
  ),
];
