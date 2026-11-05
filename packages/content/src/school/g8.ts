import type { SkillDef } from '../gen/types';
import { fmt, frac, fracPlain, poly, pN, sN, cv } from '../gen/text';
import { mc, num, T } from './kit';

/** Same text in all three languages (pure formulas). */
const S = (s: string) => T(s, s, s);
const lin = (a: number, b: number) => poly([a, 'x'], [b, '']);
const par = (n: number) => (n < 0 ? `${pN(n)}` : String(n));

/** n = c^2 * m with m square-free. */
function surd(n: number): [number, number] {
  let c = 1;
  let m = n;
  for (let k = 2; k * k <= m; k++)
    while (m % (k * k) === 0) {
      m /= k * k;
      c *= k;
    }
  return [c, m];
}
/** LaTeX for c0 * sqrt(n), simplified. */
function rad(c0: number, n: number): string {
  const [c, m] = surd(n);
  const k = c0 * c;
  if (m === 1 || k === 0) return String(m === 1 ? k : 0);
  return `${cv(k === 1 ? '' : k === -1 ? '-' : k, '\\sqrt')}{${m}}`;
}

// ───────────────────────────── Rational expressions ─────────────────────────────
const rationalExpr: SkillDef = {
  id: 'g8-rational-expr',
  title: T('Algebraik kasrlar', 'Алгебраические дроби', 'Rational expressions'),
  theory: T(
    "Algebraik kasr — surati va maxraji ko'phad bo'lgan kasr: $\\frac{x+1}{x-3}$. Maxrajni nolga aylantiradigan qiymatlar mumkin emas (bu yerda $x\\ne3$). Asosiy xossa: surat va maxrajni bir xil nolga teng bo'lmagan ifodaga ko'paytirish yoki bo'lish mumkin. Kasrni qisqartirish uchun surat va maxraj ko'paytuvchilarga ajratiladi: $\\frac{x^2-9}{x+3}=\\frac{(x-3)(x+3)}{x+3}=x-3$. Qo'shish va ayirish umumiy maxrajga keltirib bajariladi: $\\frac1{x-a}-\\frac1{x+a}=\\frac{(x+a)-(x-a)}{x^2-a^2}=\\frac{2a}{x^2-a^2}$. Ko'paytirish: $\\frac ab\\cdot\\frac cd=\\frac{ac}{bd}$, bo'lish: $\\frac ab:\\frac cd=\\frac ab\\cdot\\frac dc$. Misol: $\\left(\\frac{3}{x-3}+\\frac{3}{x+3}\\right)\\cdot\\frac{x^2-9}{x}=\\frac{6x}{x^2-9}\\cdot\\frac{x^2-9}{x}=6$ — qiymat $x$ ga bog'liq emas. Tipik xatolar: yig'indidagi hadlarni qisqartirish ($\\frac{x+3}{x}\\ne3$), ayirishda ikkinchi suratning ishorasini o'zgartirmaslik. Algebraik kasrlar ratsional tenglamalar, funksiyalar va Milliy sertifikatning «ifodani soddalashtiring» topshiriqlarida keng uchraydi.",
    'Алгебраическая дробь — дробь, числитель и знаменатель которой многочлены: $\\frac{x+1}{x-3}$. Значения, обращающие знаменатель в ноль, недопустимы (здесь $x\\ne3$). Основное свойство: числитель и знаменатель можно умножить или разделить на одно и то же ненулевое выражение. Чтобы сократить дробь, раскладывают числитель и знаменатель на множители: $\\frac{x^2-9}{x+3}=\\frac{(x-3)(x+3)}{x+3}=x-3$. Сложение и вычитание выполняют, приводя к общему знаменателю: $\\frac1{x-a}-\\frac1{x+a}=\\frac{(x+a)-(x-a)}{x^2-a^2}=\\frac{2a}{x^2-a^2}$. Умножение: $\\frac ab\\cdot\\frac cd=\\frac{ac}{bd}$, деление: $\\frac ab:\\frac cd=\\frac ab\\cdot\\frac dc$. Пример: $\\left(\\frac{3}{x-3}+\\frac{3}{x+3}\\right)\\cdot\\frac{x^2-9}{x}=\\frac{6x}{x^2-9}\\cdot\\frac{x^2-9}{x}=6$ — значение не зависит от $x$. Типичные ошибки: сокращать слагаемые ($\\frac{x+3}{x}\\ne3$), не менять знак второго числителя при вычитании. Алгебраические дроби нужны в рациональных уравнениях, функциях и в заданиях «упростите выражение».',
    'A rational expression is a fraction whose numerator and denominator are polynomials: $\\frac{x+1}{x-3}$. Values that make the denominator zero are excluded (here $x\\ne3$). Key property: numerator and denominator may be multiplied or divided by the same non-zero expression. To simplify, factor both parts and cancel common factors: $\\frac{x^2-9}{x+3}=\\frac{(x-3)(x+3)}{x+3}=x-3$. Add and subtract over a common denominator: $\\frac1{x-a}-\\frac1{x+a}=\\frac{(x+a)-(x-a)}{x^2-a^2}=\\frac{2a}{x^2-a^2}$. Multiply: $\\frac ab\\cdot\\frac cd=\\frac{ac}{bd}$; divide: $\\frac ab:\\frac cd=\\frac ab\\cdot\\frac dc$. Example: $\\left(\\frac{3}{x-3}+\\frac{3}{x+3}\\right)\\cdot\\frac{x^2-9}{x}=\\frac{6x}{x^2-9}\\cdot\\frac{x^2-9}{x}=6$ — the value does not depend on $x$. Typical mistakes: cancelling terms of a sum ($\\frac{x+3}{x}\\ne3$) and forgetting to change the sign of the second numerator when subtracting. Rational expressions appear in rational equations, functions and "simplify the expression" exam tasks.',
  ),
  templates: {
    easy: (r) => {
      const p = r.nz(-9, 9);
      let q = r.nz(-9, 9);
      if (q === p && r.int(0, 1) === 0) q = -p;
      const numr = poly([1, 'x^2'], [p + q, 'x'], [p * q, '']);
      const e = `\\frac{${numr}}{${lin(1, q)}}`;
      return mc(
        T(`Kasrni qisqartiring: $${e}$`, `Сократите дробь: $${e}$`, `Simplify: $${e}$`),
        `$${lin(1, p)}$`,
        [
          lin(1, -p),
          lin(1, q),
          lin(1, -q),
          lin(1, p * q),
          lin(1, p + q),
          lin(1, 2 * p),
          lin(1, p + 1),
          lin(1, p - 1),
        ].map((s) => `$${s}$`),
        [
          T(
            `Suratni ko'paytuvchilarga ajratamiz: $${numr} = ${pN(lin(1, p))}(${lin(1, q)})$.`,
            `Раскладываем числитель: $${numr} = ${pN(lin(1, p))}(${lin(1, q)})$.`,
            `Factor the numerator: $${numr} = ${pN(lin(1, p))}(${lin(1, q)})$.`,
          ),
          T(
            `$${lin(1, q)}$ ga qisqartiramiz: natija $${lin(1, p)}$ (bunda $x \\ne ${-q}$).`,
            `Сокращаем на $${lin(1, q)}$: получаем $${lin(1, p)}$ (при $x \\ne ${-q}$).`,
            `Cancel $${lin(1, q)}$: the result is $${lin(1, p)}$ (for $x \\ne ${-q}$).`,
          ),
        ],
        [
          T(
            "Faqat ko'paytuvchilarni qisqartirish mumkin.",
            'Сокращать можно только множители.',
            'Only factors can be cancelled.',
          ),
          T(
            `Suratni $(${lin(1, q)})(x + m)$ ko'rinishida yozing.`,
            `Запишите числитель как $(${lin(1, q)})(x + m)$.`,
            `Write the numerator as $(${lin(1, q)})(x + m)$.`,
          ),
          T(
            `$m\\cdot ${par(q)} = ${p * q}$.`,
            `$m\\cdot ${par(q)} = ${p * q}$.`,
            `$m\\cdot ${par(q)} = ${p * q}$.`,
          ),
        ],
        `((x**2 ${sN(p + q)}*x ${sN(p * q)})/(x ${sN(q)})).subs(x, 20)`,
        String(20 + p),
      );
    },
    medium: (r) => {
      const a = r.int(1, 9);
      const b = r.int(1, 6);
      const A = a * a;
      const minus = r.int(0, 1) === 0;
      const e = `\\frac{${b}}{x - ${a}} ${minus ? '-' : '+'} \\frac{${b}}{x + ${a}}`;
      const den = `x^2 - ${A}`;
      const correct = minus ? `\\frac{${2 * a * b}}{${den}}` : `\\frac{${cv(2 * b, 'x')}}{${den}}`;
      const dis = minus
        ? [
            `\\frac{${2 * a * b}}{x^2 + ${A}}`,
            `\\frac{${cv(2 * b, 'x')}}{${den}}`,
            `-\\frac{${2 * a * b}}{${den}}`,
            `\\frac{${2 * b}}{${den}}`,
            `\\frac{${b}}{${den}}`,
          ]
        : [
            `\\frac{${2 * a * b}}{${den}}`,
            `\\frac{${cv(2 * b, 'x')}}{x^2 + ${A}}`,
            `\\frac{${cv(b === 1 ? '' : b, 'x')}}{${den}}`,
            `\\frac{${2 * b}}{${den}}`,
            `\\frac{${cv(2 * b, 'x')}}{x - ${a}}`,
          ];
      const numer = minus ? `${b}(x + ${a}) - ${b}(x - ${a})` : `${b}(x + ${a}) + ${b}(x - ${a})`;
      return mc(
        T(`Amallarni bajaring: $${e}$`, `Выполните действие: $${e}$`, `Simplify: $${e}$`),
        `$${correct}$`,
        dis.map((s) => `$${s}$`),
        [
          T(
            `Umumiy maxraj: $(x - ${a})(x + ${a}) = ${den}$.`,
            `Общий знаменатель: $(x - ${a})(x + ${a}) = ${den}$.`,
            `Common denominator: $(x - ${a})(x + ${a}) = ${den}$.`,
          ),
          T(
            `Surat: $${numer} = ${minus ? 2 * a * b : `${cv(2 * b, 'x')}`}$.`,
            `Числитель: $${numer} = ${minus ? 2 * a * b : `${cv(2 * b, 'x')}`}$.`,
            `Numerator: $${numer} = ${minus ? 2 * a * b : `${cv(2 * b, 'x')}`}$.`,
          ),
          S(`$${e} = ${correct}$`),
        ],
        [
          T(
            'Kasrlarni umumiy maxrajga keltiring.',
            'Приведите дроби к общему знаменателю.',
            'Bring the fractions to a common denominator.',
          ),
          S(`$(x - ${a})(x + ${a}) = x^2 - ${A}$`),
          minus
            ? T(
                "Ayirishda ikkinchi suratning barcha ishoralari o'zgaradi.",
                'При вычитании все знаки второго числителя меняются.',
                'When subtracting, every sign of the second numerator changes.',
              )
            : T(
                'Suratdagi sonli hadlar qisqarib ketadi.',
                'Числовые слагаемые в числителе взаимно уничтожаются.',
                'The constant terms in the numerator cancel.',
              ),
        ],
        `(${b}/(x - ${a}) ${minus ? '-' : '+'} ${b}/(x + ${a})).subs(x, 10)`,
        fracPlain(minus ? 2 * a * b : 20 * b, 100 - A),
      );
    },
    hard: (r) => {
      const a = r.int(2, 9);
      const A = a * a;
      if (r.int(0, 1) === 0) {
        const k = r.pick([2024, 2025, 1001, 99, 57, -37, 13, 101, -19]);
        const e = `\\left(\\frac{${a}}{x - ${a}} + \\frac{${a}}{x + ${a}}\\right)\\cdot \\frac{x^2 - ${A}}{x}`;
        return num(
          T(
            `Ifodaning $x = ${k}$ dagi qiymatini toping: $${e}$`,
            `Найдите значение выражения при $x = ${k}$: $${e}$`,
            `Find the value of the expression at $x = ${k}$: $${e}$`,
          ),
          2 * a,
          [
            S(
              `$\\frac{${a}}{x - ${a}} + \\frac{${a}}{x + ${a}} = \\frac{${a}(x + ${a}) + ${a}(x - ${a})}{x^2 - ${A}} = \\frac{${cv(2 * a, 'x')}}{x^2 - ${A}}$`,
            ),
            S(`$\\frac{${cv(2 * a, 'x')}}{x^2 - ${A}}\\cdot \\frac{x^2 - ${A}}{x} = ${2 * a}$`),
            T(
              `Ifoda $x$ ga bog'liq emas, shuning uchun $x = ${k}$ da ham qiymat $${2 * a}$.`,
              `Выражение не зависит от $x$, поэтому и при $x = ${k}$ значение равно $${2 * a}$.`,
              `The expression does not depend on $x$, so at $x = ${k}$ its value is $${2 * a}$.`,
            ),
          ],
          [
            T(
              "Darhol qiymatni qo'ymang — avval soddalashtiring.",
              'Не подставляйте сразу — сначала упростите.',
              "Don't substitute right away — simplify first.",
            ),
            T(
              'Qavs ichidagi kasrlarni umumiy maxrajga keltiring.',
              'Приведите дроби в скобках к общему знаменателю.',
              'Combine the fractions in brackets.',
            ),
            T(
              `Qavs ichi $\\frac{${cv(2 * a, 'x')}}{x^2 - ${A}}$ ga teng; endi ko'paytiring.`,
              `В скобках получается $\\frac{${cv(2 * a, 'x')}}{x^2 - ${A}}$; теперь умножьте.`,
              `The bracket equals $\\frac{${cv(2 * a, 'x')}}{x^2 - ${A}}$; now multiply.`,
            ),
          ],
          `((${a}/(x - ${a}) + ${a}/(x + ${a}))*(x**2 - ${A})/x).subs(x, ${k})`,
        );
      }
      const k = r.pick([3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15].filter((t) => t !== a));
      const v = (2 * a) / k;
      const e = `\\frac{x^2 - ${A}}{x}\\cdot \\left(\\frac{1}{x - ${a}} - \\frac{1}{x + ${a}}\\right)`;
      return num(
        T(
          `Ifodani soddalashtiring va $x = ${k}$ dagi qiymatini toping: $${e}$`,
          `Упростите выражение и найдите его значение при $x = ${k}$: $${e}$`,
          `Simplify and evaluate at $x = ${k}$: $${e}$`,
        ),
        v,
        [
          S(
            `$\\frac{1}{x - ${a}} - \\frac{1}{x + ${a}} = \\frac{(x + ${a}) - (x - ${a})}{x^2 - ${A}} = \\frac{${2 * a}}{x^2 - ${A}}$`,
          ),
          S(`$\\frac{x^2 - ${A}}{x}\\cdot \\frac{${2 * a}}{x^2 - ${A}} = \\frac{${2 * a}}{x}$`),
          T(
            `$x = ${k}$ da: $\\frac{${2 * a}}{${k}} = ${frac(2 * a, k)}$.`,
            `При $x = ${k}$: $\\frac{${2 * a}}{${k}} = ${frac(2 * a, k)}$.`,
            `At $x = ${k}$: $\\frac{${2 * a}}{${k}} = ${frac(2 * a, k)}$.`,
          ),
        ],
        [
          T(
            'Avval qavs ichidagi ayirmani hisoblang.',
            'Сначала вычислите разность в скобках.',
            'First compute the difference in brackets.',
          ),
          T(
            'Umumiy maxraj $x^2 - ' + A + "$ bo'ladi.",
            'Общий знаменатель $x^2 - ' + A + '$.',
            'The common denominator is $x^2 - ' + A + '$.',
          ),
          T(
            '$x^2 - ' + A + '$ qisqaradi, $\\frac{' + 2 * a + '}{x}$ qoladi.',
            '$x^2 - ' + A + '$ сокращается, остаётся $\\frac{' + 2 * a + '}{x}$.',
            '$x^2 - ' + A + '$ cancels, leaving $\\frac{' + 2 * a + '}{x}$.',
          ),
        ],
        `((x**2 - ${A})/x*(1/(x - ${a}) - 1/(x + ${a}))).subs(x, ${k})`,
        fracPlain(2 * a, k),
      );
    },
  },
};

// ───────────────────────────── Square roots ─────────────────────────────
const squareRoots: SkillDef = {
  id: 'g8-square-roots',
  title: T('Kvadrat ildiz', 'Квадратный корень', 'Square roots'),
  theory: T(
    "$a\\ge0$ sonining arifmetik kvadrat ildizi — kvadrati $a$ ga teng bo'lgan nomanfiy son: $\\sqrt{49}=7$, chunki $7\\ge0$ va $7^2=49$. Manfiy sondan kvadrat ildiz mavjud emas. Xossalar ($a,b\\ge0$): $\\sqrt{ab}=\\sqrt a\\cdot\\sqrt b$, $\\sqrt{\\frac ab}=\\frac{\\sqrt a}{\\sqrt b}$ ($b>0$), $(\\sqrt a)^2=a$, va har qanday $a$ uchun $\\sqrt{a^2}=|a|$. Ko'paytuvchini ildiz ostidan chiqarish: $\\sqrt{72}=\\sqrt{36\\cdot2}=6\\sqrt2$. O'xshash ildizlar qo'shiladi: $\\sqrt{12}+\\sqrt{27}=2\\sqrt3+3\\sqrt3=5\\sqrt3$. Maxrajni irratsionallikdan qutqarish: $\\frac{1}{\\sqrt{k+1}+\\sqrt k}=\\sqrt{k+1}-\\sqrt k$. Misol: $\\sqrt{(3-\\sqrt{10})^2}=|3-\\sqrt{10}|=\\sqrt{10}-3$, chunki $3<\\sqrt{10}$. Tipik xatolar: $\\sqrt{a+b}=\\sqrt a+\\sqrt b$ deb yozish ($\\sqrt{9+16}=5\\ne7$) va $\\sqrt{a^2}=a$ deb modulni unutish. Ildizlar Pifagor teoremasi, kvadrat tenglamalar va geometriyadagi masofalarni hisoblashda zarur.",
    'Арифметический квадратный корень из $a\\ge0$ — неотрицательное число, квадрат которого равен $a$: $\\sqrt{49}=7$, так как $7\\ge0$ и $7^2=49$. Корень из отрицательного числа не существует. Свойства ($a,b\\ge0$): $\\sqrt{ab}=\\sqrt a\\cdot\\sqrt b$, $\\sqrt{\\frac ab}=\\frac{\\sqrt a}{\\sqrt b}$ ($b>0$), $(\\sqrt a)^2=a$, и для любого $a$: $\\sqrt{a^2}=|a|$. Вынесение множителя из-под корня: $\\sqrt{72}=\\sqrt{36\\cdot2}=6\\sqrt2$. Подобные корни складывают: $\\sqrt{12}+\\sqrt{27}=2\\sqrt3+3\\sqrt3=5\\sqrt3$. Избавление от иррациональности: $\\frac{1}{\\sqrt{k+1}+\\sqrt k}=\\sqrt{k+1}-\\sqrt k$. Пример: $\\sqrt{(3-\\sqrt{10})^2}=|3-\\sqrt{10}|=\\sqrt{10}-3$, так как $3<\\sqrt{10}$. Типичные ошибки: писать $\\sqrt{a+b}=\\sqrt a+\\sqrt b$ ($\\sqrt{9+16}=5\\ne7$) и забывать модуль в $\\sqrt{a^2}=|a|$. Корни нужны в теореме Пифагора, квадратных уравнениях и при вычислении расстояний.',
    'The arithmetic square root of $a\\ge0$ is the non-negative number whose square is $a$: $\\sqrt{49}=7$ because $7\\ge0$ and $7^2=49$. Negative numbers have no real square root. Properties ($a,b\\ge0$): $\\sqrt{ab}=\\sqrt a\\cdot\\sqrt b$, $\\sqrt{\\frac ab}=\\frac{\\sqrt a}{\\sqrt b}$ ($b>0$), $(\\sqrt a)^2=a$, and for every $a$: $\\sqrt{a^2}=|a|$. Taking a factor out: $\\sqrt{72}=\\sqrt{36\\cdot2}=6\\sqrt2$. Like radicals combine: $\\sqrt{12}+\\sqrt{27}=2\\sqrt3+3\\sqrt3=5\\sqrt3$. Rationalising: $\\frac{1}{\\sqrt{k+1}+\\sqrt k}=\\sqrt{k+1}-\\sqrt k$. Example: $\\sqrt{(3-\\sqrt{10})^2}=|3-\\sqrt{10}|=\\sqrt{10}-3$ since $3<\\sqrt{10}$. Typical mistakes: writing $\\sqrt{a+b}=\\sqrt a+\\sqrt b$ ($\\sqrt{9+16}=5\\ne7$) and forgetting the absolute value in $\\sqrt{a^2}=|a|$. Roots are essential for the Pythagorean theorem, quadratic equations and distances in geometry.',
  ),
  templates: {
    easy: (r) => {
      const k = r.pick([2, 3, 5, 6, 7, 10]);
      const m = r.int(1, 5);
      let j = r.int(1, 6);
      if (j === m) j++;
      const p = k * m * m;
      const q = k * j * j;
      const v = k * m * j;
      return num(
        T(
          `Hisoblang: $\\sqrt{${p}}\\cdot\\sqrt{${q}}$`,
          `Вычислите: $\\sqrt{${p}}\\cdot\\sqrt{${q}}$`,
          `Compute $\\sqrt{${p}}\\cdot\\sqrt{${q}}$.`,
        ),
        v,
        [
          S(`$\\sqrt{${p}}\\cdot\\sqrt{${q}} = \\sqrt{${p}\\cdot ${q}} = \\sqrt{${p * q}}$`),
          S(`$\\sqrt{${p * q}} = ${v}$, $${v}^2 = ${p * q}$`),
        ],
        [
          S(
            `$\\sqrt{a}\\cdot\\sqrt{b} = \\sqrt{ab}$: $\\sqrt{${p}}\\cdot\\sqrt{${q}} = \\sqrt{${p}\\cdot ${q}}$`,
          ),
          T(
            `Ildiz ostidagi ko'paytma: $${p * q}$.`,
            `Под корнем получится $${p * q}$.`,
            `Under the root you get $${p * q}$.`,
          ),
          T(
            `Kvadrati $${p * q}$ bo'lgan sonni toping.`,
            `Найдите число, квадрат которого $${p * q}$.`,
            `Find the number whose square is $${p * q}$.`,
          ),
        ],
        `sqrt(${p})*sqrt(${q})`,
      );
    },
    medium: (r) => {
      const k = r.pick([2, 3, 5, 6, 7]);
      const [u, v, w] = r.shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3) as [number, number, number];
      let c = u + v - w;
      const ww = c === 0 ? w + 1 : w;
      c = u + v - ww;
      const e = `\\sqrt{${k * u * u}} + \\sqrt{${k * v * v}} - \\sqrt{${k * ww * ww}}`;
      const dis = [
        rad(u + v + ww, k),
        rad(c + 1, k),
        rad(-c, k),
        String(c),
        `\\sqrt{${Math.abs(k * c)}}`,
        rad(c, k * 2),
      ];
      return mc(
        T(`Soddalashtiring: $${e}$`, `Упростите: $${e}$`, `Simplify: $${e}$`),
        `$${rad(c, k)}$`,
        dis.map((s) => `$${s}$`),
        [
          S(
            `$\\sqrt{${k * u * u}} = ${rad(u, k)}$, $\\sqrt{${k * v * v}} = ${rad(v, k)}$, $\\sqrt{${k * ww * ww}} = ${rad(ww, k)}$`,
          ),
          S(`$(${u} + ${v} - ${ww})\\sqrt{${k}} = ${rad(c, k)}$`),
        ],
        [
          T(
            "Har bir ildizdan to'liq kvadrat ko'paytuvchini chiqaring.",
            'Вынесите из каждого корня множитель-квадрат.',
            'Take a perfect-square factor out of each root.',
          ),
          T(
            `Masalan, $${k * v * v} = ${v * v}\\cdot ${k}$, demak $\\sqrt{${k * v * v}} = \\sqrt{${v * v}}\\cdot\\sqrt{${k}}$.`,
            `Например, $${k * v * v} = ${v * v}\\cdot ${k}$, поэтому $\\sqrt{${k * v * v}} = \\sqrt{${v * v}}\\cdot\\sqrt{${k}}$.`,
            `For example, $${k * v * v} = ${v * v}\\cdot ${k}$, so $\\sqrt{${k * v * v}} = \\sqrt{${v * v}}\\cdot\\sqrt{${k}}$.`,
          ),
          T(
            `Koeffitsiyentlarni qo'shing: $${u} + ${v} - ${ww}$.`,
            `Сложите коэффициенты: $${u} + ${v} - ${ww}$.`,
            `Add the coefficients: $${u} + ${v} - ${ww}$.`,
          ),
        ],
        `sqrt(${k * u * u}) + sqrt(${k * v * v}) - sqrt(${k * ww * ww})`,
        `${c}*sqrt(${k})`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const m = r.int(3, 12);
        const n = m * m;
        const e = `\\frac{1}{\\sqrt{1}+\\sqrt{2}}+\\frac{1}{\\sqrt{2}+\\sqrt{3}}+\\dots+\\frac{1}{\\sqrt{${n - 1}}+\\sqrt{${n}}}`;
        return num(
          T(`Yig'indini hisoblang: $${e}$`, `Вычислите сумму: $${e}$`, `Compute the sum $${e}$.`),
          m - 1,
          [
            T(
              "Har bir qo'shiluvchining maxrajini irratsionallikdan qutqaramiz: $\\frac{1}{\\sqrt{k}+\\sqrt{k+1}} = \\frac{\\sqrt{k+1}-\\sqrt{k}}{(k+1)-k} = \\sqrt{k+1}-\\sqrt{k}$.",
              'Избавляемся от иррациональности в каждом слагаемом: $\\frac{1}{\\sqrt{k}+\\sqrt{k+1}} = \\frac{\\sqrt{k+1}-\\sqrt{k}}{(k+1)-k} = \\sqrt{k+1}-\\sqrt{k}$.',
              'Rationalise each term: $\\frac{1}{\\sqrt{k}+\\sqrt{k+1}} = \\frac{\\sqrt{k+1}-\\sqrt{k}}{(k+1)-k} = \\sqrt{k+1}-\\sqrt{k}$.',
            ),
            S(
              `$(\\sqrt{2}-\\sqrt{1}) + (\\sqrt{3}-\\sqrt{2}) + \\dots + (\\sqrt{${n}}-\\sqrt{${n - 1}}) = \\sqrt{${n}} - 1$`,
            ),
            S(`$\\sqrt{${n}} - 1 = ${m} - 1 = ${m - 1}$`),
          ],
          [
            T(
              `Har bir kasrning surat va maxrajini qo'shma ifodaga ko'paytiring, masalan $\\frac{1}{\\sqrt{${n - 1}}+\\sqrt{${n}}}$ ni $\\sqrt{${n}}-\\sqrt{${n - 1}}$ ga.`,
              `Умножьте числитель и знаменатель каждой дроби на сопряжённое, например $\\frac{1}{\\sqrt{${n - 1}}+\\sqrt{${n}}}$ на $\\sqrt{${n}}-\\sqrt{${n - 1}}$.`,
              `Multiply each fraction by its conjugate, e.g. $\\frac{1}{\\sqrt{${n - 1}}+\\sqrt{${n}}}$ by $\\sqrt{${n}}-\\sqrt{${n - 1}}$.`,
            ),
            S('$(\\sqrt{k+1}+\\sqrt{k})(\\sqrt{k+1}-\\sqrt{k}) = 1$'),
            T(
              `Qo'shni hadlar qisqarib ketadi — faqat $\\sqrt{${n}}$ va $-\\sqrt{1}$ qoladi.`,
              `Соседние слагаемые взаимно уничтожаются — остаются $\\sqrt{${n}}$ и $-\\sqrt{1}$.`,
              `Neighbouring terms cancel — only $\\sqrt{${n}}$ and $-\\sqrt{1}$ remain.`,
            ),
          ],
          `sqrt(${n}) - sqrt(1)`,
        );
      }
      const c = r.pick([
        5, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24, 26, 27, 28, 29, 30, 31, 33,
        35, 37, 39, 40, 41, 42, 45, 47, 50,
      ]);
      const fl = Math.floor(Math.sqrt(c));
      const a = Math.max(1, fl - r.int(0, 1));
      const b = fl + r.int(1, 3);
      const e = `\\sqrt{(${a} - \\sqrt{${c}})^2} + \\sqrt{(${b} - \\sqrt{${c}})^2}`;
      return num(
        T(`Hisoblang: $${e}$`, `Вычислите: $${e}$`, `Compute $${e}$.`),
        b - a,
        [
          T(
            `$\\sqrt{t^2} = |t|$. $${a} < \\sqrt{${c}} < ${b}$, chunki $${a * a} < ${c} < ${b * b}$.`,
            `$\\sqrt{t^2} = |t|$. $${a} < \\sqrt{${c}} < ${b}$, так как $${a * a} < ${c} < ${b * b}$.`,
            `$\\sqrt{t^2} = |t|$, and $${a} < \\sqrt{${c}} < ${b}$ since $${a * a} < ${c} < ${b * b}$.`,
          ),
          S(
            `$|${a} - \\sqrt{${c}}| = \\sqrt{${c}} - ${a}$, $|${b} - \\sqrt{${c}}| = ${b} - \\sqrt{${c}}$`,
          ),
          S(`$\\sqrt{${c}} - ${a} + ${b} - \\sqrt{${c}} = ${b - a}$`),
        ],
        [
          T(
            "$\\sqrt{t^2}$ nimaga teng? Ehtiyot bo'ling: $t$ manfiy bo'lishi mumkin.",
            'Чему равно $\\sqrt{t^2}$? Осторожно: $t$ может быть отрицательным.',
            'What is $\\sqrt{t^2}$? Careful: $t$ may be negative.',
          ),
          T(
            `$\\sqrt{${c}}$ qaysi butun sonlar orasida?`,
            `Между какими целыми лежит $\\sqrt{${c}}$?`,
            `Between which integers is $\\sqrt{${c}}$?`,
          ),
          T(
            'Modullarni ishorasiga qarab oching.',
            'Раскройте модули с учётом знака.',
            'Open the absolute values according to sign.',
          ),
        ],
        `sqrt((${a} - sqrt(${c}))**2) + sqrt((${b} - sqrt(${c}))**2)`,
      );
    },
  },
};

// ───────────────────────────── Vieta ─────────────────────────────
function roots(r: { nz: (a: number, b: number) => number }): [number, number] {
  const u = r.nz(-9, 9);
  let v = r.nz(-9, 9);
  while (v === u) v = r.nz(-9, 9);
  return [u, v];
}

const vieta: SkillDef = {
  id: 'g8-vieta',
  title: T('Viet teoremasi', 'Теорема Виета', "Vieta's formulas"),
  theory: T(
    "Viet teoremasi: agar $x^2+px+q=0$ keltirilgan kvadrat tenglama $x_1$, $x_2$ ildizlarga ega bo'lsa, $x_1+x_2=-p$, $x_1x_2=q$. Umumiy $ax^2+bx+c=0$ uchun: $x_1+x_2=-\\frac ba$, $x_1x_2=\\frac ca$. Teskari teorema: $m+n=-p$ va $mn=q$ bo'lsa, $m$ va $n$ — $x^2+px+q=0$ ning ildizlari. Teorema ildizlarni topmasdan simmetrik ifodalarni hisoblashga imkon beradi: $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$, $\\frac1{x_1}+\\frac1{x_2}=\\frac{x_1+x_2}{x_1x_2}$, $(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2$. Misol: $x^2-7x+10=0$ uchun $x_1+x_2=7$, $x_1x_2=10$, demak $x_1^2+x_2^2=49-20=29$ (ildizlar $2$ va $5$: $4+25=29$). Tipik xatolar: yig'indini $-p$ emas, $p$ deb olish; $a\\ne1$ bo'lganda $a$ ga bo'lishni unutish; diskriminant manfiy bo'lsa ham teoremani qo'llash. Viet teoremasi og'zaki yechish, parametrli masalalar va Milliy sertifikat testlarida juda ko'p ishlatiladi.",
    'Теорема Виета: если приведённое квадратное уравнение $x^2+px+q=0$ имеет корни $x_1$, $x_2$, то $x_1+x_2=-p$, $x_1x_2=q$. Для $ax^2+bx+c=0$: $x_1+x_2=-\\frac ba$, $x_1x_2=\\frac ca$. Обратная теорема: если $m+n=-p$ и $mn=q$, то $m$ и $n$ — корни $x^2+px+q=0$. Теорема позволяет вычислять симметрические выражения, не находя корней: $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$, $\\frac1{x_1}+\\frac1{x_2}=\\frac{x_1+x_2}{x_1x_2}$, $(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2$. Пример: для $x^2-7x+10=0$: $x_1+x_2=7$, $x_1x_2=10$, значит $x_1^2+x_2^2=49-20=29$ (корни $2$ и $5$: $4+25=29$). Типичные ошибки: брать сумму равной $p$, а не $-p$; забывать делить на $a$ при $a\\ne1$; применять теорему при отрицательном дискриминанте. Теорема Виета широко используется для устного решения, в задачах с параметром и на экзамене.',
    "Vieta's formulas: if the monic quadratic $x^2+px+q=0$ has roots $x_1$, $x_2$, then $x_1+x_2=-p$ and $x_1x_2=q$. For $ax^2+bx+c=0$: $x_1+x_2=-\\frac ba$, $x_1x_2=\\frac ca$. Converse: if $m+n=-p$ and $mn=q$, then $m$ and $n$ are the roots of $x^2+px+q=0$. The formulas let you evaluate symmetric expressions without finding the roots: $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$, $\\frac1{x_1}+\\frac1{x_2}=\\frac{x_1+x_2}{x_1x_2}$, $(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2$. Example: for $x^2-7x+10=0$, $x_1+x_2=7$ and $x_1x_2=10$, so $x_1^2+x_2^2=49-20=29$ (the roots are $2$ and $5$: $4+25=29$). Typical mistakes: taking the sum as $p$ instead of $-p$, forgetting to divide by $a$ when $a\\ne1$, and using the formulas when the discriminant is negative. Vieta's formulas are used for mental solving, parameter problems and many exam questions.",
  ),
  templates: {
    easy: (r) => {
      const [u, v] = roots(r);
      const e = `${poly([1, 'x^2'], [-(u + v), 'x'], [u * v, ''])} = 0`;
      const pyE = `x**2 ${sN(-(u + v))}*x ${sN(u * v)}`;
      const sum = r.int(0, 1) === 0;
      return num(
        T(
          `$${e}$ tenglama ildizlari $x_1$ va $x_2$. ${sum ? "$x_1 + x_2$ yig'indini" : "$x_1 x_2$ ko'paytmani"} toping.`,
          `$x_1$ и $x_2$ — корни уравнения $${e}$. Найдите ${sum ? '$x_1 + x_2$' : '$x_1 x_2$'}.`,
          `$x_1$ and $x_2$ are the roots of $${e}$. Find ${sum ? '$x_1 + x_2$' : '$x_1 x_2$'}.`,
        ),
        sum ? u + v : u * v,
        [
          T(
            `Tenglama keltirilgan: $p = ${-(u + v)}$, $q = ${u * v}$. Diskriminant musbat, ildizlar mavjud.`,
            `Уравнение приведённое: $p = ${-(u + v)}$, $q = ${u * v}$. Дискриминант положителен, корни есть.`,
            `The equation is monic: $p = ${-(u + v)}$, $q = ${u * v}$. The discriminant is positive, so roots exist.`,
          ),
          sum ? S(`$x_1 + x_2 = -p = ${u + v}$`) : S(`$x_1 x_2 = q = ${u * v}$`),
        ],
        [
          T(
            `$${e}$ uchun Viet teoremasini eslang: tenglama keltirilgan, $x^2+px+q=0$ ko'rinishida.`,
            `Вспомните теорему Виета для $${e}$: уравнение приведённое, вида $x^2+px+q=0$.`,
            `Recall Vieta's formulas for $${e}$: the equation is monic, of the form $x^2+px+q=0$.`,
          ),
          S('$x_1 + x_2 = -p,\\quad x_1 x_2 = q$'),
          sum
            ? T(
                "$x$ oldidagi koeffitsiyentning ishorasini o'zgartiring.",
                'Смените знак коэффициента при $x$.',
                'Change the sign of the coefficient of $x$.',
              )
            : T('Bu ozod had.', 'Это свободный член.', 'It is the constant term.'),
        ],
        sum
          ? `solve(${pyE}, x)[0] + solve(${pyE}, x)[1]`
          : `solve(${pyE}, x)[0]*solve(${pyE}, x)[1]`,
      );
    },
    medium: (r) => {
      const [u, v] = roots(r);
      const s = u + v;
      const p = u * v;
      const e = `${poly([1, 'x^2'], [-s, 'x'], [p, ''])} = 0`;
      const pyE = `x**2 ${sN(-s)}*x ${sN(p)}`;
      const sq = r.int(0, 1) === 0;
      const val = sq ? s * s - 2 * p : (u - v) ** 2;
      return num(
        T(
          `$x_1$, $x_2$ — $${e}$ tenglamaning ildizlari. ${sq ? '$x_1^2 + x_2^2$' : '$(x_1 - x_2)^2$'} ni toping.`,
          `$x_1$, $x_2$ — корни уравнения $${e}$. Найдите ${sq ? '$x_1^2 + x_2^2$' : '$(x_1 - x_2)^2$'}.`,
          `$x_1$, $x_2$ are the roots of $${e}$. Find ${sq ? '$x_1^2 + x_2^2$' : '$(x_1 - x_2)^2$'}.`,
        ),
        val,
        [
          S(`$x_1 + x_2 = ${s}$, $x_1 x_2 = ${p}$`),
          sq
            ? S(
                `$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = ${par(s)}^2 - 2\\cdot ${par(p)} = ${val}$`,
              )
            : S(
                `$(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1x_2 = ${par(s)}^2 - 4\\cdot ${par(p)} = ${val}$`,
              ),
        ],
        [
          T(
            'Ildizlarni topmasdan, Viet teoremasidan foydalaning.',
            'Не находя корней, используйте теорему Виета.',
            "Use Vieta's formulas instead of finding the roots.",
          ),
          T(
            `$x_1 + x_2 = ${s}$, $x_1x_2 = ${p}$.`,
            `$x_1 + x_2 = ${s}$, $x_1x_2 = ${p}$.`,
            `$x_1 + x_2 = ${s}$, $x_1x_2 = ${p}$.`,
          ),
          sq
            ? S('$x_1^2 + x_2^2 = (x_1+x_2)^2 - 2x_1x_2$')
            : S('$(x_1 - x_2)^2 = (x_1+x_2)^2 - 4x_1x_2$'),
        ],
        sq
          ? `(lambda t: t[0]**2 + t[1]**2)(solve(${pyE}, x))`
          : `(lambda t: (t[0] - t[1])**2)(solve(${pyE}, x))`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const u = r.int(-6, 12);
        const v = u - r.int(1, 8);
        const s = u + v;
        const d = u - v;
        const c = u * v;
        const e = `${poly([1, 'x^2'], [-s, 'x'])} + c = 0`;
        return num(
          T(
            `$${e}$ tenglamaning ildizlaridan biri ikkinchisidan $${d}$ ga katta. $c$ ni toping.`,
            `Один из корней уравнения $${e}$ на $${d}$ больше другого. Найдите $c$.`,
            `One root of $${e}$ is $${d}$ greater than the other. Find $c$.`,
          ),
          c,
          [
            S(`$x_1 + x_2 = ${s}$, $x_1 - x_2 = ${d}$`),
            S(`$x_1 = \\frac{${s} + ${d}}{2} = ${u}$, $x_2 = \\frac{${s} - ${d}}{2} = ${v}$`),
            S(`$c = x_1 x_2 = ${u}\\cdot ${par(v)} = ${c}$`),
          ],
          [
            T(
              `Viet teoremasidan ildizlar yig'indisi: $x_1 + x_2 = ${s}$.`,
              `По теореме Виета сумма корней $x_1 + x_2 = ${s}$.`,
              `By Vieta the roots add up to $x_1 + x_2 = ${s}$.`,
            ),
            T(
              `Yig'indi $${s}$ va ayirma $x_1 - x_2 = ${d}$ ma'lum — sistemani yeching.`,
              `Известны сумма $${s}$ и разность $x_1 - x_2 = ${d}$ — решите систему.`,
              `You know the sum $${s}$ and the difference $x_1 - x_2 = ${d}$ — solve the system.`,
            ),
            T(
              "$c$ — ildizlar ko'paytmasi.",
              '$c$ — произведение корней.',
              '$c$ is the product of the roots.',
            ),
          ],
          `(lambda t: t[x]*t[y])(solve([x + y -${pN(s)}, x - y -${pN(d)}], [x, y]))`,
        );
      }
      const [u, v] = roots(r);
      if (kind === 1) {
        const s = u + v;
        const p = u * v;
        const e = `${poly([1, 'x^2'], [-s, 'x'], [p, ''])} = 0`;
        const pyE = `x**2 ${sN(-s)}*x ${sN(p)}`;
        const numr = s * s - 2 * p;
        return num(
          T(
            `$x_1$, $x_2$ — $${e}$ tenglamaning ildizlari. $\\frac{x_1}{x_2} + \\frac{x_2}{x_1}$ ni toping.`,
            `$x_1$, $x_2$ — корни уравнения $${e}$. Найдите $\\frac{x_1}{x_2} + \\frac{x_2}{x_1}$.`,
            `$x_1$, $x_2$ are the roots of $${e}$. Find $\\frac{x_1}{x_2} + \\frac{x_2}{x_1}$.`,
          ),
          numr / p,
          [
            S(
              `$\\frac{x_1}{x_2} + \\frac{x_2}{x_1} = \\frac{x_1^2 + x_2^2}{x_1x_2} = \\frac{(x_1+x_2)^2 - 2x_1x_2}{x_1x_2}$`,
            ),
            S(
              `$x_1 + x_2 = ${s}$, $x_1x_2 = ${p}$: $\\frac{${s * s} - ${par(2 * p)}}{${par(p)}} = ${frac(numr, p)}$`,
            ),
          ],
          [
            T(
              `Kasrlarni umumiy maxrajga keltiring: maxraj $x_1x_2$, Viet bo'yicha $x_1x_2 = ${p}$.`,
              `Приведите дроби к общему знаменателю $x_1x_2$; по Виету $x_1x_2 = ${p}$.`,
              `Combine the fractions over $x_1x_2$; by Vieta $x_1x_2 = ${p}$.`,
            ),
            T(
              `Suratda $x_1^2 + x_2^2$ hosil bo'ladi; $x_1 + x_2 = ${s}$.`,
              `В числителе получится $x_1^2 + x_2^2$; $x_1 + x_2 = ${s}$.`,
              `The numerator is $x_1^2 + x_2^2$; $x_1 + x_2 = ${s}$.`,
            ),
            S(`$x_1^2 + x_2^2 = (x_1+x_2)^2 - 2x_1x_2 = ${numr}$`),
          ],
          `(lambda t: t[0]/t[1] + t[1]/t[0])(solve(${pyE}, x))`,
          fracPlain(numr, p),
        );
      }
      const q = u * v;
      const b = -(u + v);
      const e = `x^2 + bx ${q < 0 ? '-' : '+'} ${Math.abs(q)} = 0`;
      return num(
        T(
          `$${e}$ tenglamaning ildizlaridan biri $${u}$ ga teng. $b$ ni toping.`,
          `Один из корней уравнения $${e}$ равен $${u}$. Найдите $b$.`,
          `One root of $${e}$ is $${u}$. Find $b$.`,
        ),
        b,
        [
          S(`$x_1 x_2 = ${q} \\Rightarrow x_2 = ${q} : ${par(u)} = ${v}$`),
          S(`$x_1 + x_2 = -b \\Rightarrow b = -(${u} + ${par(v)}) = ${b}$`),
        ],
        [
          T(
            "Ildizlar ko'paytmasi ma'lum.",
            'Произведение корней известно.',
            'The product of the roots is known.',
          ),
          T(
            `Ikkinchi ildiz: $x_2 = \\frac{${q}}{${u}}$.`,
            `Второй корень: $x_2 = \\frac{${q}}{${u}}$.`,
            `The other root: $x_2 = \\frac{${q}}{${u}}$.`,
          ),
          S('$b = -(x_1 + x_2)$'),
        ],
        `solve(Eq(${pN(u)}**2 + y*${pN(u)} ${sN(q)}, 0), y)[0]`,
      );
    },
  },
};

// ───────────────────────────── Quadrilaterals ─────────────────────────────
const quadrilaterals: SkillDef = {
  id: 'g8-quadrilaterals',
  title: T("To'rtburchaklar", 'Четырёхугольники', 'Quadrilaterals'),
  theory: T(
    "Qavariq to'rtburchak burchaklarining yig'indisi $360^\\circ$. Parallelogramm — qarama-qarshi tomonlari juft-jufti bilan parallel to'rtburchak. Xossalari: qarama-qarshi tomonlar va burchaklar teng, bitta tomonga yopishgan burchaklar yig'indisi $180^\\circ$, diagonallar kesishish nuqtasida teng ikkiga bo'linadi. To'g'ri to'rtburchak — barcha burchaklari to'g'ri bo'lgan parallelogramm, uning diagonallari teng. Romb — barcha tomonlari teng parallelogramm, diagonallari perpendikulyar va burchaklarning bissektrisalari. Kvadrat ham to'g'ri to'rtburchak, ham romb. Trapetsiyada faqat ikki tomon (asoslar) parallel; o'rta chiziq $\\frac{a+b}2$. Muhim fakt: parallelogrammda $A$ burchak bissektrisasi $BC$ ni $K$ da kesma, $\\triangle ABK$ teng yonli ($AB=BK$), chunki $\\angle BKA=\\angle KAD=\\angle BAK$. Misol: $BK=5$, $KC=3$ bo'lsa, $AB=5$, $BC=8$, $P=2(5+8)=26$. Tipik xato: bissektrisa masalasida teng yonli uchburchakni ko'rmaslik yoki parallelogrammning qo'shni burchaklarini teng deb hisoblash. Bu xossalar yuzalar, vektorlar va koordinatalar mavzularida qo'llaniladi.",
    'Сумма углов выпуклого четырёхугольника равна $360^\\circ$. Параллелограмм — четырёхугольник, у которого противоположные стороны попарно параллельны. Свойства: противоположные стороны и углы равны, сумма углов, прилежащих к одной стороне, $180^\\circ$, диагонали точкой пересечения делятся пополам. Прямоугольник — параллелограмм с прямыми углами, его диагонали равны. Ромб — параллелограмм с равными сторонами, его диагонали перпендикулярны и являются биссектрисами углов. Квадрат — и прямоугольник, и ромб. У трапеции параллельны только две стороны (основания); средняя линия равна $\\frac{a+b}2$. Важный факт: если биссектриса угла $A$ параллелограмма пересекает $BC$ в точке $K$, то $\\triangle ABK$ равнобедренный ($AB=BK$), так как $\\angle BKA=\\angle KAD=\\angle BAK$. Пример: $BK=5$, $KC=3$, тогда $AB=5$, $BC=8$, $P=2(5+8)=26$. Типичные ошибки: не замечать равнобедренный треугольник в задаче с биссектрисой; считать соседние углы параллелограмма равными. Эти свойства нужны для площадей, векторов и координат.',
    'The angles of a convex quadrilateral add up to $360^\\circ$. A parallelogram has both pairs of opposite sides parallel. Properties: opposite sides and angles are equal, angles along one side add up to $180^\\circ$, and the diagonals bisect each other. A rectangle is a parallelogram with right angles; its diagonals are equal. A rhombus is a parallelogram with equal sides; its diagonals are perpendicular and bisect its angles. A square is both. A trapezoid has exactly one pair of parallel sides (bases); its midline is $\\frac{a+b}2$. Key fact: if the bisector of angle $A$ of parallelogram $ABCD$ meets $BC$ at $K$, then $\\triangle ABK$ is isosceles ($AB=BK$), because $\\angle BKA=\\angle KAD=\\angle BAK$. Example: $BK=5$, $KC=3$ gives $AB=5$, $BC=8$, $P=2(5+8)=26$. Typical mistakes: missing the isosceles triangle in bisector problems, or assuming neighbouring angles of a parallelogram are equal. These properties are used for areas, vectors and coordinates.',
  ),
  templates: {
    easy: (r) => {
      if (r.int(0, 1) === 0) {
        const a = r.int(25, 155);
        if (a === 90) return quadrilaterals.templates.easy(r, 'easy');
        const v = 180 - a;
        return num(
          T(
            `Parallelogrammning bir burchagi $${a}^\\circ$. Unga qo'shni (bitta tomonga yopishgan) burchakni toping.`,
            `Один из углов параллелограмма равен $${a}^\\circ$. Найдите угол, прилежащий к той же стороне.`,
            `One angle of a parallelogram is $${a}^\\circ$. Find the angle next to it (on the same side).`,
          ),
          v,
          [
            T(
              "Parallelogrammda bitta tomonga yopishgan burchaklar yig'indisi $180^\\circ$.",
              'В параллелограмме сумма углов, прилежащих к одной стороне, $180^\\circ$.',
              'In a parallelogram, angles on the same side add up to $180^\\circ$.',
            ),
            S(`$180^\\circ - ${a}^\\circ = ${v}^\\circ$`),
          ],
          [
            T(
              'Qarama-qarshi tomonlar parallel — ichki bir tomonli burchaklarni eslang.',
              'Противоположные стороны параллельны — вспомните односторонние углы.',
              'Opposite sides are parallel — recall co-interior angles.',
            ),
            T(
              "Ularning yig'indisi $180^\\circ$.",
              'Их сумма $180^\\circ$.',
              'They add up to $180^\\circ$.',
            ),
            S(`$180 - ${a}$`),
          ],
          `180 - ${a}`,
        );
      }
      const a = r.int(60, 130);
      const b = r.int(50, 120);
      const c = r.int(Math.max(40, 220 - a - b), Math.min(140, 330 - a - b));
      const v = 360 - a - b - c;
      return num(
        T(
          `Qavariq to'rtburchakning uch burchagi $${a}^\\circ$, $${b}^\\circ$ va $${c}^\\circ$. To'rtinchi burchagini toping.`,
          `Три угла выпуклого четырёхугольника равны $${a}^\\circ$, $${b}^\\circ$ и $${c}^\\circ$. Найдите четвёртый угол.`,
          `Three angles of a convex quadrilateral are $${a}^\\circ$, $${b}^\\circ$ and $${c}^\\circ$. Find the fourth angle.`,
        ),
        v,
        [
          T(
            "To'rtburchak burchaklari yig'indisi $360^\\circ$ (diagonal uni ikki uchburchakka bo'ladi).",
            'Сумма углов четырёхугольника $360^\\circ$ (диагональ делит его на два треугольника).',
            'The angles of a quadrilateral add up to $360^\\circ$ (a diagonal splits it into two triangles).',
          ),
          S(`$360^\\circ - ${a}^\\circ - ${b}^\\circ - ${c}^\\circ = ${v}^\\circ$`),
        ],
        [
          T(
            "To'rtburchakni ikki uchburchakka bo'ling.",
            'Разбейте четырёхугольник на два треугольника.',
            'Split the quadrilateral into two triangles.',
          ),
          S('$2\\cdot 180^\\circ = 360^\\circ$'),
          S(`$360 - ${a + b + c}$`),
        ],
        `360 - ${a} - ${b} - ${c}`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const s = r.int(4, 20);
        const k = r.int(1, 12);
        const P = 2 * (s + s + k);
        return num(
          T(
            `Parallelogrammning perimetri $${P}$ sm, bir tomoni ikkinchisidan $${k}$ sm uzun. Katta tomonini toping.`,
            `Периметр параллелограмма $${P}$ см, одна сторона на $${k}$ см длиннее другой. Найдите большую сторону.`,
            `A parallelogram has perimeter $${P}$ cm and one side is $${k}$ cm longer than the other. Find the longer side.`,
          ),
          s + k,
          [
            T(
              `Qo'shni tomonlar yig'indisi $${P} : 2 = ${P / 2}$.`,
              `Сумма соседних сторон $${P} : 2 = ${P / 2}$.`,
              `Two neighbouring sides add up to $${P} / 2 = ${P / 2}$.`,
            ),
            S(`$x + (x + ${k}) = ${P / 2} \\Rightarrow x = ${s}$, $x + ${k} = ${s + k}$`),
          ],
          [
            T(
              'Parallelogrammda qarama-qarshi tomonlar teng.',
              'Противоположные стороны параллелограмма равны.',
              'Opposite sides of a parallelogram are equal.',
            ),
            T(
              "Yarim perimetr — ikki qo'shni tomon yig'indisi.",
              'Полупериметр — сумма двух соседних сторон.',
              'The semi-perimeter is the sum of two neighbouring sides.',
            ),
            S(`$2x + ${k} = ${P / 2}$`),
          ],
          `solve(Eq(2*(x + x + ${k}), ${P}), x)[0] + ${k}`,
        );
      }
      const al = 2 * r.int(10, 44);
      return num(
        T(
          `To'g'ri to'rtburchak diagonallari orasidagi o'tkir burchak $${al}^\\circ$. Diagonal va katta tomon orasidagi burchakni toping.`,
          `Острый угол между диагоналями прямоугольника равен $${al}^\\circ$. Найдите угол между диагональю и большей стороной.`,
          `The acute angle between the diagonals of a rectangle is $${al}^\\circ$. Find the angle between a diagonal and the longer side.`,
        ),
        al / 2,
        [
          T(
            `Diagonallar teng va teng ikkiga bo'linadi, shuning uchun kichik tomonga tiralgan uchburchak teng yonli: asosidagi burchaklar $\\frac{180^\\circ - ${al}^\\circ}{2} = ${(180 - al) / 2}^\\circ$.`,
            `Диагонали равны и делятся пополам, поэтому треугольник при меньшей стороне равнобедренный: углы при основании $\\frac{180^\\circ - ${al}^\\circ}{2} = ${(180 - al) / 2}^\\circ$.`,
            `The diagonals are equal and bisect each other, so the triangle on the shorter side is isosceles with base angles $\\frac{180^\\circ - ${al}^\\circ}{2} = ${(180 - al) / 2}^\\circ$.`,
          ),
          T(
            `Bu diagonal va kichik tomon orasidagi burchak; katta tomon bilan: $90^\\circ - ${(180 - al) / 2}^\\circ = ${al / 2}^\\circ$.`,
            `Это угол между диагональю и меньшей стороной; с большей стороной: $90^\\circ - ${(180 - al) / 2}^\\circ = ${al / 2}^\\circ$.`,
            `That is the angle with the shorter side; with the longer side: $90^\\circ - ${(180 - al) / 2}^\\circ = ${al / 2}^\\circ$.`,
          ),
        ],
        [
          T(
            "To'g'ri to'rtburchak diagonallarining xossalarini eslang: ular teng va kesishish nuqtasida teng ikkiga bo'linadi.",
            'Вспомните свойства диагоналей прямоугольника: они равны и делятся точкой пересечения пополам.',
            'Recall the properties of a rectangle’s diagonals: they are equal and bisect each other.',
          ),
          T(
            `$${al}^\\circ$ li o'tkir burchak kichik tomon qarshisida yotadi — shu teng yonli uchburchakni qarang.`,
            `Острый угол $${al}^\\circ$ лежит против меньшей стороны — рассмотрите этот равнобедренный треугольник.`,
            `The acute angle $${al}^\\circ$ is opposite the shorter side — look at that isosceles triangle.`,
          ),
          T(
            "Teng yonli uchburchakning asosdagi burchagini toping, so'ng $90^\\circ$ dan ayiring.",
            'Найдите угол при основании равнобедренного треугольника и вычтите из $90^\\circ$.',
            'Find the base angle of the isosceles triangle, then subtract it from $90^\\circ$.',
          ),
        ],
        `90 - (180 - ${al})/2`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const a = r.int(3, 15);
        const b = r.int(1, 12);
        const v = 2 * (a + a + b);
        return num(
          T(
            `$ABCD$ parallelogrammda $A$ burchak bissektrisasi $BC$ tomonni $K$ nuqtada kesadi, $BK = ${a}$, $KC = ${b}$. Parallelogramm perimetrini toping.`,
            `В параллелограмме $ABCD$ биссектриса угла $A$ пересекает сторону $BC$ в точке $K$, $BK = ${a}$, $KC = ${b}$. Найдите периметр параллелограмма.`,
            `In parallelogram $ABCD$ the bisector of angle $A$ meets side $BC$ at $K$, with $BK = ${a}$ and $KC = ${b}$. Find the perimeter.`,
          ),
          v,
          [
            T(
              '$\\angle BKA = \\angle KAD$ (ichki almashinuvchi, $BC \\parallel AD$) va $\\angle KAD = \\angle BAK$ (bissektrisa), demak $\\triangle ABK$ teng yonli.',
              '$\\angle BKA = \\angle KAD$ (накрест лежащие, $BC \\parallel AD$) и $\\angle KAD = \\angle BAK$ (биссектриса), значит $\\triangle ABK$ равнобедренный.',
              '$\\angle BKA = \\angle KAD$ (alternate angles, $BC \\parallel AD$) and $\\angle KAD = \\angle BAK$ (bisector), so $\\triangle ABK$ is isosceles.',
            ),
            S(`$AB = BK = ${a}$, $BC = ${a} + ${b} = ${a + b}$`),
            S(`$P = 2(${a} + ${a + b}) = ${v}$`),
          ],
          [
            T(
              'Chizma chizing va teng burchaklarni belgilang.',
              'Сделайте чертёж и отметьте равные углы.',
              'Draw the figure and mark equal angles.',
            ),
            T(
              '$\\triangle ABK$ qanday uchburchak?',
              'Каким является $\\triangle ABK$?',
              'What kind of triangle is $\\triangle ABK$?',
            ),
            T(`$AB = BK = ${a}$.`, `$AB = BK = ${a}$.`, `$AB = BK = ${a}$.`),
          ],
          `2*(${a} + ${a} + ${b})`,
        );
      }
      const [m, n] = r.pick([
        [1, 1],
        [1, 2],
        [2, 1],
        [2, 3],
        [3, 2],
        [3, 1],
        [1, 3],
        [3, 4],
        [4, 3],
        [2, 5],
      ]) as [number, number];
      const t = r.int(1, 4);
      const P = 2 * (m * t + (m + n) * t);
      return num(
        T(
          `$ABCD$ parallelogrammda $A$ burchak bissektrisasi $BC$ tomonni $K$ nuqtada kesadi, $BK : KC = ${m} : ${n}$. Perimetr $${P}$ ga teng. $AB$ ni toping.`,
          `В параллелограмме $ABCD$ биссектриса угла $A$ пересекает $BC$ в точке $K$, $BK : KC = ${m} : ${n}$. Периметр равен $${P}$. Найдите $AB$.`,
          `In parallelogram $ABCD$ the bisector of angle $A$ meets $BC$ at $K$ with $BK : KC = ${m} : ${n}$. The perimeter is $${P}$. Find $AB$.`,
        ),
        m * t,
        [
          T(
            `$\\triangle ABK$ teng yonli, shuning uchun $AB = BK = ${cv(m, 't')}$, $BC = ${cv(m + n, 't')}$.`,
            `$\\triangle ABK$ равнобедренный, поэтому $AB = BK = ${cv(m, 't')}$, $BC = ${cv(m + n, 't')}$.`,
            `$\\triangle ABK$ is isosceles, so $AB = BK = ${cv(m, 't')}$ and $BC = ${cv(m + n, 't')}$.`,
          ),
          S(
            `$2(${cv(m, 't')} + ${cv(m + n, 't')}) = ${P} \\Rightarrow ${cv(2 * (2 * m + n), 't')} = ${P},\\ t = ${t}$`,
          ),
          S(`$AB = ${m}\\cdot ${t} = ${m * t}$`),
        ],
        [
          T(
            'Bissektrisa va parallel tomonlar teng yonli uchburchak hosil qiladi.',
            'Биссектриса и параллельные стороны дают равнобедренный треугольник.',
            'The bisector and parallel sides create an isosceles triangle.',
          ),
          T(
            `$BK = ${cv(m, 't')}$, $KC = ${cv(n, 't')}$ deb oling.`,
            `Положите $BK = ${cv(m, 't')}$, $KC = ${cv(n, 't')}$.`,
            `Let $BK = ${cv(m, 't')}$, $KC = ${cv(n, 't')}$.`,
          ),
          T(
            '$AB = BK$; perimetr orqali $t$ ni toping.',
            '$AB = BK$; найдите $t$ из периметра.',
            '$AB = BK$; find $t$ from the perimeter.',
          ),
        ],
        `solve(Eq(2*(${m}*x + ${m + n}*x), ${P}), x)[0]*${m}`,
      );
    },
  },
};

// ───────────────────────────── Areas ─────────────────────────────
const areas: SkillDef = {
  id: 'g8-areas',
  title: T("Ko'pburchaklar yuzalari", 'Площади многоугольников', 'Areas of polygons'),
  theory: T(
    "Asosiy yuza formulalari: to'g'ri to'rtburchak $S=ab$; parallelogramm $S=a h_a$ ($h_a$ — $a$ tomonga tushirilgan balandlik), shuningdek $S=ab\\sin\\alpha$; uchburchak $S=\\frac12 a h_a$; romb $S=\\frac12 d_1d_2$; trapetsiya $S=\\frac{a+b}{2}\\cdot h$. Uchburchakda $a h_a=b h_b=c h_c=2S$, ya'ni balandliklar tomonlarga teskari proporsional. To'g'ri burchakli uchburchakda $30^\\circ$ qarshisidagi katet gipotenuzaning yarmiga teng — bu balandlikni topishda qo'l keladi: tomonlari $a$, $b$ va burchagi $30^\\circ$ bo'lgan parallelogrammning yuzi $S=a\\cdot\\frac b2$. Misol: teng yonli trapetsiyaning asoslari $4$ va $10$, o'tkir burchagi $45^\\circ$ bo'lsa, $h=\\frac{10-4}{2}=3$, $S=\\frac{4+10}{2}\\cdot3=21$. Tipik xatolar: uchburchak yuzasida $\\frac12$ ni unutish; balandlik o'rniga yon tomonni olish; romb yuzasini $d_1d_2$ deb hisoblash. Yuzalar hajmlar, o'xshashlik, koordinatalar va amaliy masalalarda qo'llaniladi.",
    'Основные формулы площадей: прямоугольник $S=ab$; параллелограмм $S=a h_a$ ($h_a$ — высота к стороне $a$), а также $S=ab\\sin\\alpha$; треугольник $S=\\frac12 a h_a$; ромб $S=\\frac12 d_1d_2$; трапеция $S=\\frac{a+b}{2}\\cdot h$. В треугольнике $a h_a=b h_b=c h_c=2S$, то есть высоты обратно пропорциональны сторонам. В прямоугольном треугольнике катет против угла $30^\\circ$ равен половине гипотенузы — это помогает найти высоту: площадь параллелограмма со сторонами $a$, $b$ и углом $30^\\circ$ равна $S=a\\cdot\\frac b2$. Пример: у равнобедренной трапеции основания $4$ и $10$, острый угол $45^\\circ$; тогда $h=\\frac{10-4}{2}=3$, $S=\\frac{4+10}{2}\\cdot3=21$. Типичные ошибки: забыть $\\frac12$ в площади треугольника; взять боковую сторону вместо высоты; считать площадь ромба равной $d_1d_2$. Площади нужны в объёмах, подобии, координатах и практических задачах.',
    'Basic area formulas: rectangle $S=ab$; parallelogram $S=a h_a$ ($h_a$ is the height to side $a$), also $S=ab\\sin\\alpha$; triangle $S=\\frac12 a h_a$; rhombus $S=\\frac12 d_1d_2$; trapezoid $S=\\frac{a+b}{2}\\cdot h$. In a triangle $a h_a=b h_b=c h_c=2S$, so heights are inversely proportional to the sides. In a right triangle the leg opposite $30^\\circ$ is half the hypotenuse — handy for heights: a parallelogram with sides $a$, $b$ and angle $30^\\circ$ has area $S=a\\cdot\\frac b2$. Example: an isosceles trapezoid with bases $4$ and $10$ and acute angle $45^\\circ$ has $h=\\frac{10-4}{2}=3$ and $S=\\frac{4+10}{2}\\cdot3=21$. Typical mistakes: forgetting the $\\frac12$ for triangles, using a slanted side instead of the height, or taking the rhombus area as $d_1d_2$. Areas are used for volumes, similarity, coordinates and practical problems.',
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      const a = r.int(3, 20);
      const h = r.int(2, 15);
      if (kind === 0) {
        const v = (a * h) / 2;
        return num(
          T(
            `Uchburchakning tomoni $${a}$ sm, unga tushirilgan balandlik $${h}$ sm. Yuzasini toping (sm²).`,
            `Сторона треугольника $${a}$ см, высота к ней $${h}$ см. Найдите площадь (см²).`,
            `A triangle has a side of $${a}$ cm and the height to it is $${h}$ cm. Find its area in cm².`,
          ),
          v,
          [S('$S = \\frac{1}{2}a h$'), S(`$S = \\frac{1}{2}\\cdot ${a}\\cdot ${h} = ${fmt(v)}$`)],
          [
            T(
              'Uchburchak yuzasi formulasini eslang.',
              'Вспомните формулу площади треугольника.',
              'Recall the triangle area formula.',
            ),
            T(
              'Uchburchak — bir xil asos va balandlikdagi parallelogrammning yarmi.',
              'Треугольник — половина параллелограмма с теми же основанием и высотой.',
              'A triangle is half a parallelogram with the same base and height.',
            ),
            S(`$${a}\\cdot ${h} : 2$`),
          ],
          `Rational(1, 2)*${a}*${h}`,
        );
      }
      if (kind === 1) {
        const v = a * h;
        return num(
          T(
            `Parallelogrammning tomoni $${a}$ sm, unga tushirilgan balandlik $${h}$ sm. Yuzasini toping (sm²).`,
            `Сторона параллелограмма $${a}$ см, высота к ней $${h}$ см. Найдите площадь (см²).`,
            `A parallelogram has a side of $${a}$ cm with height $${h}$ cm to it. Find its area in cm².`,
          ),
          v,
          [S('$S = a h_a$'), S(`$S = ${a}\\cdot ${h} = ${v}$`)],
          [
            T(
              'Parallelogramm yuzasi formulasini eslang.',
              'Вспомните формулу площади параллелограмма.',
              'Recall the parallelogram area formula.',
            ),
            T(
              "Tomonni o'sha tomonga tushirilgan balandlikka ko'paytiring.",
              'Умножьте сторону на высоту, проведённую к ней.',
              'Multiply the side by the height to that side.',
            ),
            S(`$${a}\\cdot ${h}$`),
          ],
          `${a}*${h}`,
        );
      }
      const b = a + r.int(1, 10);
      const v = ((a + b) * h) / 2;
      return num(
        T(
          `Trapetsiyaning asoslari $${a}$ va $${b}$ sm, balandligi $${h}$ sm. Yuzasini toping (sm²).`,
          `Основания трапеции $${a}$ и $${b}$ см, высота $${h}$ см. Найдите площадь (см²).`,
          `A trapezoid has bases $${a}$ and $${b}$ cm and height $${h}$ cm. Find its area in cm².`,
        ),
        v,
        [
          S('$S = \\frac{a + b}{2}\\cdot h$'),
          S(`$S = \\frac{${a} + ${b}}{2}\\cdot ${h} = ${fmt(v)}$`),
        ],
        [
          T(
            'Trapetsiya yuzasi formulasini eslang.',
            'Вспомните формулу площади трапеции.',
            'Recall the trapezoid area formula.',
          ),
          T(
            "Asoslarning o'rta arifmetigini oling.",
            'Возьмите среднее арифметическое оснований.',
            'Take the average of the bases.',
          ),
          S(`$\\frac{${a + b}}{2}\\cdot ${h}$`),
        ],
        `Rational(${a} + ${b}, 2)*${h}`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const d1 = r.int(4, 24);
        const d2 = r.int(4, 24);
        const v = (d1 * d2) / 2;
        return num(
          T(
            `Rombning diagonallari $${d1}$ va $${d2}$ ga teng. Uning yuzasini toping.`,
            `Диагонали ромба равны $${d1}$ и $${d2}$. Найдите его площадь.`,
            `The diagonals of a rhombus are $${d1}$ and $${d2}$. Find its area.`,
          ),
          v,
          [
            T(
              "Diagonallar perpendikulyar va romb to'rtta teng to'g'ri burchakli uchburchakka bo'linadi: $S = \\frac{1}{2}d_1 d_2$.",
              'Диагонали перпендикулярны и делят ромб на четыре равных прямоугольных треугольника: $S = \\frac{1}{2}d_1 d_2$.',
              'The diagonals are perpendicular, splitting the rhombus into four equal right triangles: $S = \\frac{1}{2}d_1 d_2$.',
            ),
            S(`$S = \\frac{1}{2}\\cdot ${d1}\\cdot ${d2} = ${fmt(v)}$`),
          ],
          [
            T(
              'Romb diagonallari qanday joylashgan?',
              'Как расположены диагонали ромба?',
              'How are the diagonals of a rhombus positioned?',
            ),
            S('$S = \\frac{1}{2}d_1 d_2$'),
            S(`$${d1}\\cdot ${d2} : 2$`),
          ],
          `Rational(${d1}*${d2}, 2)`,
        );
      }
      const hb = r.int(2, 12);
      const a = r.int(3, 15);
      const b = r.int(3, 15);
      const ha = (b * hb) / a;
      if (!Number.isInteger(ha * 2) || a === b || hb >= a)
        return areas.templates.medium(r, 'medium');
      return num(
        T(
          `Parallelogrammning tomonlari $${a}$ va $${b}$. $${b}$ ga teng tomonga tushirilgan balandlik $${hb}$. Ikkinchi balandlikni toping.`,
          `Стороны параллелограмма равны $${a}$ и $${b}$. Высота к стороне $${b}$ равна $${hb}$. Найдите другую высоту.`,
          `A parallelogram has sides $${a}$ and $${b}$. The height to the side of length $${b}$ is $${hb}$. Find the other height.`,
        ),
        ha,
        [
          S(`$S = ${b}\\cdot ${hb} = ${b * hb}$`),
          S(`$S = ${a}\\cdot h_a \\Rightarrow h_a = \\frac{${b * hb}}{${a}} = ${fmt(ha)}$`),
        ],
        [
          T(
            'Yuzani ikki usulda yozish mumkin.',
            'Площадь можно записать двумя способами.',
            'The area can be written in two ways.',
          ),
          S('$a h_a = b h_b$'),
          T(
            `Avval yuzani toping: $${b}\\cdot ${hb}$.`,
            `Сначала найдите площадь: $${b}\\cdot ${hb}$.`,
            `First find the area: $${b}\\cdot ${hb}$.`,
          ),
        ],
        `Rational(${b}*${hb}, ${a})`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.int(2, 12);
        const b = a + 2 * r.int(1, 7);
        const h = (b - a) / 2;
        const v = ((a + b) / 2) * h;
        return num(
          T(
            `Teng yonli trapetsiyaning asoslari $${a}$ va $${b}$, o'tkir burchagi $45^\\circ$. Trapetsiya yuzasini toping.`,
            `Основания равнобедренной трапеции равны $${a}$ и $${b}$, острый угол $45^\\circ$. Найдите площадь трапеции.`,
            `An isosceles trapezoid has bases $${a}$ and $${b}$ and an acute angle of $45^\\circ$. Find its area.`,
          ),
          v,
          [
            T(
              `Kichik asos uchlaridan balandliklar tushiramiz. Ular katta asosdan har biri $\\frac{${b} - ${a}}{2} = ${h}$ bo'lgan kesmalar ajratadi.`,
              `Опускаем высоты из концов меньшего основания. Они отсекают от большего основания отрезки по $\\frac{${b} - ${a}}{2} = ${h}$.`,
              `Drop heights from the ends of the shorter base; they cut off segments of $\\frac{${b} - ${a}}{2} = ${h}$ from the longer base.`,
            ),
            T(
              `$45^\\circ$ li to'g'ri burchakli uchburchak teng yonli, shuning uchun $h = ${h}$.`,
              `Прямоугольный треугольник с углом $45^\\circ$ равнобедренный, поэтому $h = ${h}$.`,
              `A right triangle with a $45^\\circ$ angle is isosceles, so $h = ${h}$.`,
            ),
            S(`$S = \\frac{${a} + ${b}}{2}\\cdot ${h} = ${fmt(v)}$`),
          ],
          [
            T(
              'Kichik asos uchlaridan balandliklar tushiring.',
              'Опустите высоты из концов меньшего основания.',
              'Drop heights from the ends of the shorter base.',
            ),
            T(
              "Hosil bo'lgan uchburchakning burchaklari $45^\\circ$, $45^\\circ$, $90^\\circ$.",
              'Получившийся треугольник имеет углы $45^\\circ$, $45^\\circ$, $90^\\circ$.',
              'The resulting triangle has angles $45^\\circ$, $45^\\circ$, $90^\\circ$.',
            ),
            T(
              `Balandlik $\\frac{${b} - ${a}}{2}$ ga teng.`,
              `Высота равна $\\frac{${b} - ${a}}{2}$.`,
              `The height equals $\\frac{${b} - ${a}}{2}$.`,
            ),
          ],
          `Rational(${a} + ${b}, 2)*Rational(${b} - ${a}, 2)`,
        );
      }
      if (kind === 1) {
        const a = r.int(4, 20);
        const b = 2 * r.int(2, 10);
        const v = (a * b) / 2;
        return num(
          T(
            `Parallelogrammning tomonlari $${a}$ va $${b}$, ular orasidagi burchak $30^\\circ$. Yuzasini toping.`,
            `Стороны параллелограмма равны $${a}$ и $${b}$, угол между ними $30^\\circ$. Найдите площадь.`,
            `A parallelogram has sides $${a}$ and $${b}$ with a $30^\\circ$ angle between them. Find its area.`,
          ),
          v,
          [
            T(
              `$${a}$ tomonga balandlik tushiramiz: u $30^\\circ$ qarshisidagi katet, shuning uchun $h = \\frac{${b}}{2} = ${b / 2}$.`,
              `Проведём высоту к стороне $${a}$: это катет против угла $30^\\circ$, поэтому $h = \\frac{${b}}{2} = ${b / 2}$.`,
              `Draw the height to side $${a}$: it is the leg opposite $30^\\circ$, so $h = \\frac{${b}}{2} = ${b / 2}$.`,
            ),
            S(`$S = ${a}\\cdot ${b / 2} = ${fmt(v)}$`),
          ],
          [
            T(
              "Balandlik tushirib, to'g'ri burchakli uchburchak hosil qiling.",
              'Проведите высоту — получится прямоугольный треугольник.',
              'Draw a height to form a right triangle.',
            ),
            T(
              '$30^\\circ$ qarshisidagi katet gipotenuzaning yarmi.',
              'Катет против $30^\\circ$ равен половине гипотенузы.',
              'The leg opposite $30^\\circ$ is half the hypotenuse.',
            ),
            S(`$h = ${b} : 2$`),
          ],
          `${a}*${b}*sin(pi/6)`,
        );
      }
      const pr = r.pick([
        [3, 4],
        [4, 5],
        [2, 3],
        [3, 5],
        [5, 6],
        [2, 5],
        [4, 7],
        [3, 8],
      ]) as [number, number];
      const t = r.int(2, 4);
      const a = pr[0] * t;
      const b = pr[1] * t;
      const ha = pr[1] * r.int(1, t - 1);
      const hb = (a * ha) / b;
      return num(
        T(
          `Uchburchakning ikki tomoni $${a}$ va $${b}$. $${a}$ ga teng tomonga tushirilgan balandlik $${ha}$. $${b}$ ga teng tomonga tushirilgan balandlikni toping.`,
          `Две стороны треугольника равны $${a}$ и $${b}$. Высота к стороне $${a}$ равна $${ha}$. Найдите высоту к стороне $${b}$.`,
          `Two sides of a triangle are $${a}$ and $${b}$. The height to the side $${a}$ is $${ha}$. Find the height to the side $${b}$.`,
        ),
        hb,
        [
          S(`$2S = ${a}\\cdot ${ha} = ${a * ha}$`),
          S(`$${b}\\cdot h_b = ${a * ha} \\Rightarrow h_b = \\frac{${a * ha}}{${b}} = ${fmt(hb)}$`),
        ],
        [
          T(
            'Yuzani ikki xil tomon orqali yozing.',
            'Запишите площадь через две разные стороны.',
            'Write the area using two different sides.',
          ),
          S('$a h_a = b h_b = 2S$'),
          S(`$h_b = \\frac{${a}\\cdot ${ha}}{${b}}$`),
        ],
        `Rational(${a}*${ha}, ${b})`,
      );
    },
  },
};

// ───────────────────────────── Pythagoras ─────────────────────────────
const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [9, 40, 41],
  [6, 8, 10],
  [12, 16, 20],
  [9, 12, 15],
  [15, 20, 25],
  [10, 24, 26],
  [12, 35, 37],
] as const;

const pythagoras: SkillDef = {
  id: 'g8-pythagoras',
  title: T('Pifagor teoremasi', 'Теорема Пифагора', 'Pythagorean theorem'),
  theory: T(
    "Pifagor teoremasi: to'g'ri burchakli uchburchakda gipotenuza kvadrati katetlar kvadratlari yig'indisiga teng: $c^2=a^2+b^2$. Demak, $c=\\sqrt{a^2+b^2}$, $a=\\sqrt{c^2-b^2}$. Teskari teorema: agar $c^2=a^2+b^2$ bo'lsa, uchburchak to'g'ri burchakli. Pifagor uchliklari: $(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$ va ularning karralilari. Muhim natijalar: kvadrat diagonali $a\\sqrt2$, to'g'ri to'rtburchak diagonali $\\sqrt{a^2+b^2}$, teng tomonli uchburchak balandligi $\\frac{a\\sqrt3}{2}$, gipotenuzaga tushirilgan balandlik $h=\\frac{ab}{c}$. Misol: katetlari $6$ va $8$ bo'lsa, $c=\\sqrt{36+64}=10$, $h=\\frac{6\\cdot8}{10}=4{,}8$. Tipik xatolar: gipotenuzani katet o'rniga qo'yish (gipotenuza — eng uzun tomon, to'g'ri burchak qarshisida); $\\sqrt{a^2+b^2}=a+b$ deb yozish. Teorema masofa formulasi, vektor uzunligi, trigonometriya va fazoviy geometriyaning asosi.",
    'Теорема Пифагора: в прямоугольном треугольнике квадрат гипотенузы равен сумме квадратов катетов: $c^2=a^2+b^2$. Значит, $c=\\sqrt{a^2+b^2}$, $a=\\sqrt{c^2-b^2}$. Обратная теорема: если $c^2=a^2+b^2$, треугольник прямоугольный. Пифагоровы тройки: $(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$ и их кратные. Важные следствия: диагональ квадрата $a\\sqrt2$, диагональ прямоугольника $\\sqrt{a^2+b^2}$, высота равностороннего треугольника $\\frac{a\\sqrt3}{2}$, высота к гипотенузе $h=\\frac{ab}{c}$. Пример: катеты $6$ и $8$, тогда $c=\\sqrt{36+64}=10$, $h=\\frac{6\\cdot8}{10}=4{,}8$. Типичные ошибки: подставлять гипотенузу вместо катета (гипотенуза — самая длинная сторона, против прямого угла); писать $\\sqrt{a^2+b^2}=a+b$. Теорема лежит в основе формулы расстояния, длины вектора, тригонометрии и стереометрии.',
    'Pythagorean theorem: in a right triangle the square of the hypotenuse equals the sum of the squares of the legs: $c^2=a^2+b^2$. So $c=\\sqrt{a^2+b^2}$ and $a=\\sqrt{c^2-b^2}$. Converse: if $c^2=a^2+b^2$, the triangle is right-angled. Pythagorean triples: $(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$ and their multiples. Consequences: the diagonal of a square is $a\\sqrt2$, of a rectangle $\\sqrt{a^2+b^2}$, the height of an equilateral triangle is $\\frac{a\\sqrt3}{2}$, and the altitude to the hypotenuse is $h=\\frac{ab}{c}$. Example: legs $6$ and $8$ give $c=\\sqrt{36+64}=10$ and $h=\\frac{6\\cdot8}{10}=4.8$. Typical mistakes: putting the hypotenuse in place of a leg (the hypotenuse is the longest side, opposite the right angle) and writing $\\sqrt{a^2+b^2}=a+b$. The theorem underlies the distance formula, vector length, trigonometry and solid geometry.',
  ),
  templates: {
    easy: (r) => {
      const [a, b, c] = r.pick(TRIPLES) as readonly [number, number, number];
      if (r.int(0, 1) === 0) {
        return num(
          T(
            `To'g'ri burchakli uchburchakning katetlari $${a}$ va $${b}$. Gipotenuzani toping.`,
            `Катеты прямоугольного треугольника равны $${a}$ и $${b}$. Найдите гипотенузу.`,
            `The legs of a right triangle are $${a}$ and $${b}$. Find the hypotenuse.`,
          ),
          c,
          [
            S(`$c^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c * c}$`),
            S(`$c = \\sqrt{${c * c}} = ${c}$`),
          ],
          [
            T(
              'Pifagor teoremasini yozing.',
              'Запишите теорему Пифагора.',
              'Write the Pythagorean theorem.',
            ),
            S('$c^2 = a^2 + b^2$'),
            S(`$\\sqrt{${a * a} + ${b * b}}$`),
          ],
          `sqrt(${a}**2 + ${b}**2)`,
        );
      }
      return num(
        T(
          `To'g'ri burchakli uchburchakning gipotenuzasi $${c}$, bir kateti $${a}$. Ikkinchi katetni toping.`,
          `Гипотенуза прямоугольного треугольника $${c}$, один катет $${a}$. Найдите другой катет.`,
          `A right triangle has hypotenuse $${c}$ and one leg $${a}$. Find the other leg.`,
        ),
        b,
        [
          S(`$b^2 = c^2 - a^2 = ${c * c} - ${a * a} = ${b * b}$`),
          S(`$b = \\sqrt{${b * b}} = ${b}$`),
        ],
        [
          T(
            'Gipotenuza eng uzun tomon.',
            'Гипотенуза — самая длинная сторона.',
            'The hypotenuse is the longest side.',
          ),
          S('$b^2 = c^2 - a^2$'),
          S(`$\\sqrt{${c * c} - ${a * a}}$`),
        ],
        `sqrt(${c}**2 - ${a}**2)`,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.int(1, 9);
        let b = r.int(2, 9);
        const N0 = a * a + b * b;
        if (surd(N0)[1] === 1) b = b === 9 ? 2 : b + 1;
        const N = a * a + b * b;
        return mc(
          T(
            `To'g'ri to'rtburchakning tomonlari $${a}$ va $${b}$. Uning diagonalini toping.`,
            `Стороны прямоугольника равны $${a}$ и $${b}$. Найдите его диагональ.`,
            `A rectangle has sides $${a}$ and $${b}$. Find its diagonal.`,
          ),
          `$${rad(1, N)}$`,
          [
            String(a + b),
            rad(1, N + 2),
            rad(1, Math.abs(b * b - a * a) || 3),
            rad(2, N),
            `\\sqrt{${a + b}}`,
          ].map((s) => `$${s}$`),
          [
            T(
              "Diagonal to'g'ri to'rtburchakni ikki to'g'ri burchakli uchburchakka bo'ladi.",
              'Диагональ делит прямоугольник на два прямоугольных треугольника.',
              'The diagonal splits the rectangle into two right triangles.',
            ),
            S(`$d = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${N}} = ${rad(1, N)}$`),
          ],
          [
            T(
              'Diagonal qaysi uchburchakning gipotenuzasi?',
              'Гипотенузой какого треугольника является диагональ?',
              'The diagonal is the hypotenuse of which triangle?',
            ),
            S('$d^2 = a^2 + b^2$'),
            T(
              `$\\sqrt{${N}}$ ni soddalashtirish mumkinmi?`,
              `Можно ли упростить $\\sqrt{${N}}$?`,
              `Can $\\sqrt{${N}}$ be simplified?`,
            ),
          ],
          `sqrt(${a}**2 + ${b}**2)`,
          `sqrt(${N})`,
        );
      }
      if (kind === 1) {
        const a = r.int(2, 15);
        return mc(
          T(
            `Kvadratning tomoni $${a}$. Uning diagonalini toping.`,
            `Сторона квадрата равна $${a}$. Найдите его диагональ.`,
            `A square has side $${a}$. Find its diagonal.`,
          ),
          `$${rad(a, 2)}$`,
          [String(2 * a), rad(a, 3), rad(2 * a, 2), `\\sqrt{${2 * a}}`, String(a * a)].map(
            (s) => `$${s}$`,
          ),
          [
            S(`$d^2 = ${a}^2 + ${a}^2 = ${2 * a * a}$`),
            S(`$d = \\sqrt{${2 * a * a}} = ${rad(a, 2)}$`),
          ],
          [
            T(
              "Diagonal ikkita teng katetli to'g'ri burchakli uchburchak hosil qiladi.",
              'Диагональ образует прямоугольный треугольник с равными катетами.',
              'The diagonal forms a right triangle with equal legs.',
            ),
            S('$d^2 = a^2 + a^2 = 2a^2$'),
            S('$d = a\\sqrt{2}$'),
          ],
          `sqrt(${a}**2 + ${a}**2)`,
          `${a}*sqrt(2)`,
        );
      }
      const a = 2 * r.int(1, 10);
      return mc(
        T(
          `Teng tomonli uchburchakning tomoni $${a}$. Uning balandligini toping.`,
          `Сторона равностороннего треугольника равна $${a}$. Найдите его высоту.`,
          `An equilateral triangle has side $${a}$. Find its height.`,
        ),
        `$${rad(a / 2, 3)}$`,
        [rad(a, 3), rad(a / 2, 2), String(a / 2), rad(a, 2), `\\sqrt{${a}}`].map((s) => `$${s}$`),
        [
          T(
            `Balandlik asosni teng ikkiga bo'ladi: $${a / 2}$ va $${a / 2}$.`,
            `Высота делит основание пополам: $${a / 2}$ и $${a / 2}$.`,
            `The height bisects the base into $${a / 2}$ and $${a / 2}$.`,
          ),
          S(`$h = \\sqrt{${a}^2 - ${a / 2}^2} = \\sqrt{${(3 * a * a) / 4}} = ${rad(a / 2, 3)}$`),
        ],
        [
          T(
            "Balandlik uchburchakni ikki to'g'ri burchakli uchburchakka bo'ladi.",
            'Высота делит треугольник на два прямоугольных.',
            'The height splits it into two right triangles.',
          ),
          T(
            `Gipotenuza $${a}$, katet $${a / 2}$.`,
            `Гипотенуза $${a}$, катет $${a / 2}$.`,
            `Hypotenuse $${a}$, leg $${a / 2}$.`,
          ),
          S('$h = \\frac{a\\sqrt{3}}{2}$'),
        ],
        `sqrt(${a}**2 - (${a}/2)**2)`,
        `${a / 2}*sqrt(3)`,
      );
    },
    hard: (r) => {
      const [p, q, c] = r.pick(TRIPLES.slice(0, 6)) as readonly [number, number, number];
      const kind = r.int(0, 2);
      if (kind === 0) {
        const h = (p * q) / c;
        return num(
          T(
            `To'g'ri burchakli uchburchakning katetlari $${p}$ va $${q}$. Gipotenuzaga tushirilgan balandlikni toping.`,
            `Катеты прямоугольного треугольника равны $${p}$ и $${q}$. Найдите высоту, проведённую к гипотенузе.`,
            `The legs of a right triangle are $${p}$ and $${q}$. Find the altitude to the hypotenuse.`,
          ),
          h,
          [
            S(`$c = \\sqrt{${p}^2 + ${q}^2} = ${c}$`),
            T(
              `Yuzani ikki usulda yozamiz: $\\frac{1}{2}\\cdot ${p}\\cdot ${q} = \\frac{1}{2}\\cdot ${c}\\cdot h$.`,
              `Запишем площадь двумя способами: $\\frac{1}{2}\\cdot ${p}\\cdot ${q} = \\frac{1}{2}\\cdot ${c}\\cdot h$.`,
              `Write the area two ways: $\\frac{1}{2}\\cdot ${p}\\cdot ${q} = \\frac{1}{2}\\cdot ${c}\\cdot h$.`,
            ),
            S(
              `$h = \\frac{${p}\\cdot ${q}}{${c}} = ${frac(p * q, c)}${Number.isInteger(h) ? '' : ` \\approx ${fmt(h)}`}$`,
            ),
          ],
          [
            T(
              'Avval gipotenuzani toping.',
              'Сначала найдите гипотенузу.',
              'Find the hypotenuse first.',
            ),
            T(
              'Yuzani katetlar orqali va gipotenuza orqali yozing.',
              'Выразите площадь через катеты и через гипотенузу.',
              'Express the area via the legs and via the hypotenuse.',
            ),
            S('$h = \\frac{ab}{c}$'),
          ],
          `${p}*${q}/sqrt(${p}**2 + ${q}**2)`,
          fracPlain(p * q, c),
        );
      }
      const k = r.int(1, 3);
      if (kind === 1) {
        const half = p * k;
        const side = c * k;
        const h = q * k;
        const v = half * h;
        return num(
          T(
            `Teng yonli uchburchakning yon tomoni $${side}$, asosi $${2 * half}$. Uchburchak yuzasini toping.`,
            `Боковая сторона равнобедренного треугольника $${side}$, основание $${2 * half}$. Найдите площадь треугольника.`,
            `An isosceles triangle has legs $${side}$ and base $${2 * half}$. Find its area.`,
          ),
          v,
          [
            T(
              `Asosga tushirilgan balandlik asosni teng ikkiga bo'ladi: $${half}$.`,
              `Высота к основанию делит его пополам: $${half}$.`,
              `The height to the base bisects it: $${half}$.`,
            ),
            S(`$h = \\sqrt{${side}^2 - ${half}^2} = \\sqrt{${side * side - half * half}} = ${h}$`),
            S(`$S = \\frac{1}{2}\\cdot ${2 * half}\\cdot ${h} = ${v}$`),
          ],
          [
            T(
              'Asosga balandlik tushiring.',
              'Проведите высоту к основанию.',
              'Draw the height to the base.',
            ),
            T(
              "U mediana ham bo'ladi — asos yarmi $" + half + '$.',
              'Она же медиана — половина основания $' + half + '$.',
              'It is also a median — half the base is $' + half + '$.',
            ),
            T(
              'Pifagor teoremasidan balandlikni toping, keyin yuzani.',
              'Найдите высоту по теореме Пифагора, затем площадь.',
              'Find the height with Pythagoras, then the area.',
            ),
          ],
          `Rational(1, 2)*${2 * half}*sqrt(${side}**2 - ${half}**2)`,
        );
      }
      const d1 = 2 * p * k;
      const d2 = 2 * q * k;
      const v = 4 * c * k;
      return num(
        T(
          `Rombning diagonallari $${d1}$ va $${d2}$. Rombning perimetrini toping.`,
          `Диагонали ромба равны $${d1}$ и $${d2}$. Найдите периметр ромба.`,
          `The diagonals of a rhombus are $${d1}$ and $${d2}$. Find its perimeter.`,
        ),
        v,
        [
          T(
            `Diagonallar perpendikulyar va teng ikkiga bo'linadi: yarimlari $${p * k}$ va $${q * k}$.`,
            `Диагонали перпендикулярны и делятся пополам: половины $${p * k}$ и $${q * k}$.`,
            `The diagonals are perpendicular and bisect each other: halves $${p * k}$ and $${q * k}$.`,
          ),
          S(`$a = \\sqrt{${p * k}^2 + ${q * k}^2} = ${c * k}$`),
          S(`$P = 4\\cdot ${c * k} = ${v}$`),
        ],
        [
          T(
            'Romb diagonallarining xossalarini eslang.',
            'Вспомните свойства диагоналей ромба.',
            'Recall the properties of rhombus diagonals.',
          ),
          T(
            "Tomon — katetlari diagonallar yarmi bo'lgan uchburchakning gipotenuzasi.",
            'Сторона — гипотенуза треугольника с катетами-половинами диагоналей.',
            'A side is the hypotenuse of a triangle whose legs are half-diagonals.',
          ),
          S('$P = 4a$'),
        ],
        `4*sqrt((${d1}/2)**2 + (${d2}/2)**2)`,
      );
    },
  },
};

// ───────────────────────────── Similarity ─────────────────────────────
const similarity: SkillDef = {
  id: 'g8-similarity',
  title: T("O'xshash uchburchaklar", 'Подобные треугольники', 'Similar triangles'),
  theory: T(
    "Ikki uchburchak o'xshash deyiladi, agar ularning burchaklari mos ravishda teng va mos tomonlari proporsional bo'lsa: $\\frac{A_1B_1}{AB}=\\frac{B_1C_1}{BC}=\\frac{A_1C_1}{AC}=k$ ($k$ — o'xshashlik koeffitsiyenti). O'xshashlik alomatlari: 1) ikki burchak bo'yicha; 2) ikki tomon proporsional va ular orasidagi burchaklar teng; 3) uch tomon proporsional. O'xshash uchburchaklarda perimetrlar nisbati $k$, yuzalar nisbati $k^2$. Muhim holat: uchburchak tomoniga parallel to'g'ri chiziq undan o'xshash uchburchak kesadi: $DE\\parallel AC$ bo'lsa, $\\triangle DBE\\sim\\triangle ABC$, $\\frac{DE}{AC}=\\frac{BD}{BA}$. Misol: $BD=2$, $DA=3$, $AC=10$ bo'lsa, $k=\\frac25$, $DE=4$, yuzalar nisbati $\\frac4{25}$. Tipik xatolar: $\\frac{BD}{DA}$ ni $\\frac{BD}{BA}$ o'rniga olish, yuzalar nisbatini $k^2$ emas, $k$ deb hisoblash. O'xshashlik soya va masofalarni o'lchash, trigonometriya va xaritalar masshtabida qo'llaniladi.",
    'Два треугольника называются подобными, если их углы соответственно равны, а сходственные стороны пропорциональны: $\\frac{A_1B_1}{AB}=\\frac{B_1C_1}{BC}=\\frac{A_1C_1}{AC}=k$ ($k$ — коэффициент подобия). Признаки подобия: 1) по двум углам; 2) две стороны пропорциональны и углы между ними равны; 3) три стороны пропорциональны. У подобных треугольников отношение периметров равно $k$, отношение площадей — $k^2$. Важный случай: прямая, параллельная стороне треугольника, отсекает подобный треугольник: если $DE\\parallel AC$, то $\\triangle DBE\\sim\\triangle ABC$, $\\frac{DE}{AC}=\\frac{BD}{BA}$. Пример: $BD=2$, $DA=3$, $AC=10$, тогда $k=\\frac25$, $DE=4$, отношение площадей $\\frac4{25}$. Типичные ошибки: брать $\\frac{BD}{DA}$ вместо $\\frac{BD}{BA}$; считать отношение площадей равным $k$, а не $k^2$. Подобие применяется для измерения высот по тени, в тригонометрии и масштабах карт.',
    'Two triangles are similar if their angles are equal and corresponding sides are proportional: $\\frac{A_1B_1}{AB}=\\frac{B_1C_1}{BC}=\\frac{A_1C_1}{AC}=k$ ($k$ is the scale factor). Similarity criteria: 1) two equal angles (AA); 2) two proportional sides with equal included angles (SAS); 3) three proportional sides (SSS). Perimeters of similar triangles are in ratio $k$ and areas in ratio $k^2$. Key case: a line parallel to a side cuts off a similar triangle: if $DE\\parallel AC$ then $\\triangle DBE\\sim\\triangle ABC$ and $\\frac{DE}{AC}=\\frac{BD}{BA}$. Example: $BD=2$, $DA=3$, $AC=10$ give $k=\\frac25$, $DE=4$ and an area ratio of $\\frac4{25}$. Typical mistakes: using $\\frac{BD}{DA}$ instead of $\\frac{BD}{BA}$, or taking the area ratio as $k$ instead of $k^2$. Similarity is used to measure heights from shadows, in trigonometry and in map scales.',
  ),
  templates: {
    easy: (r) => {
      const [kn, kd] = r.pick([
        [2, 1],
        [3, 1],
        [3, 2],
        [5, 2],
        [4, 3],
        [1, 2],
        [2, 3],
        [5, 3],
      ]) as [number, number];
      const a = kd * r.int(2, 8);
      const b = kd * r.int(2, 9);
      const a1 = (a * kn) / kd;
      const v = (b * kn) / kd;
      return num(
        T(
          `$\\triangle ABC \\sim \\triangle A_1B_1C_1$, $AB = ${a}$, $BC = ${b}$, $A_1B_1 = ${a1}$. $B_1C_1$ ni toping.`,
          `$\\triangle ABC \\sim \\triangle A_1B_1C_1$, $AB = ${a}$, $BC = ${b}$, $A_1B_1 = ${a1}$. Найдите $B_1C_1$.`,
          `$\\triangle ABC \\sim \\triangle A_1B_1C_1$ with $AB = ${a}$, $BC = ${b}$ and $A_1B_1 = ${a1}$. Find $B_1C_1$.`,
        ),
        v,
        [
          S(`$k = \\frac{A_1B_1}{AB} = \\frac{${a1}}{${a}} = ${frac(kn, kd)}$`),
          S(`$B_1C_1 = k\\cdot BC = ${frac(kn, kd)}\\cdot ${b} = ${v}$`),
        ],
        [
          T(
            'Mos tomonlar proporsional.',
            'Сходственные стороны пропорциональны.',
            'Corresponding sides are proportional.',
          ),
          T(
            "O'xshashlik koeffitsiyentini toping.",
            'Найдите коэффициент подобия.',
            'Find the scale factor.',
          ),
          S(`$\\frac{B_1C_1}{${b}} = \\frac{${a1}}{${a}}$`),
        ],
        `Rational(${a1}, ${a})*${b}`,
      );
    },
    medium: (r) => {
      const [p, q] = r.pick([
        [1, 2],
        [2, 3],
        [3, 4],
        [2, 5],
        [3, 5],
        [1, 3],
        [4, 5],
        [3, 2],
        [5, 2],
      ]) as [number, number];
      const d = r.int(1, 4);
      const t = r.int(1, 6);
      const S1 = p * p * t;
      const v = q * q * t;
      const perim = r.int(0, 1) === 0;
      const x1 = p * d;
      const x2 = q * d;
      const what = perim
        ? T(
            `perimetrlari $${x1}$ va $${x2}$`,
            `периметры равны $${x1}$ и $${x2}$`,
            `perimeters $${x1}$ and $${x2}$`,
          )
        : T(
            `mos tomonlari $${x1}$ va $${x2}$`,
            `сходственные стороны равны $${x1}$ и $${x2}$`,
            `corresponding sides $${x1}$ and $${x2}$`,
          );
      return num(
        T(
          `Ikki o'xshash uchburchakning ${what.uz}. Birinchisining yuzi $${S1}$. Ikkinchisining yuzini toping.`,
          `У двух подобных треугольников ${what.ru}. Площадь первого равна $${S1}$. Найдите площадь второго.`,
          `Two similar triangles have ${what.en}. The area of the first is $${S1}$. Find the area of the second.`,
        ),
        v,
        [
          S(`$k = \\frac{${x2}}{${x1}} = ${frac(q, p)}$`),
          T(
            `Yuzalar nisbati $k^2$: $S_2 = ${S1}\\cdot \\left(${frac(q, p)}\\right)^2 = ${v}$.`,
            `Отношение площадей равно $k^2$: $S_2 = ${S1}\\cdot \\left(${frac(q, p)}\\right)^2 = ${v}$.`,
            `Areas scale by $k^2$: $S_2 = ${S1}\\cdot \\left(${frac(q, p)}\\right)^2 = ${v}$.`,
          ),
        ],
        [
          T(
            "O'xshashlik koeffitsiyentini toping.",
            'Найдите коэффициент подобия.',
            'Find the scale factor.',
          ),
          T(
            'Yuzalar nisbati $k$ emas, $k^2$ ga teng.',
            'Отношение площадей равно $k^2$, а не $k$.',
            'The area ratio is $k^2$, not $k$.',
          ),
          S(`$S_2 = ${S1}\\cdot k^2$`),
        ],
        `${S1}*Rational(${x2}, ${x1})**2`,
      );
    },
    hard: (r) => {
      const [m, n] = r.pick([
        [1, 1],
        [1, 2],
        [2, 1],
        [2, 3],
        [3, 2],
        [1, 3],
        [3, 1],
        [3, 4],
        [2, 5],
        [4, 1],
      ]) as [number, number];
      const s = m + n;
      if (r.int(0, 1) === 0) {
        const c = s * r.int(2, 6);
        const v = (c * m) / s;
        return num(
          T(
            `$\\triangle ABC$ da $AB$ tomonda $D$, $BC$ tomonda $E$ nuqta olingan, $DE \\parallel AC$. $BD = ${m * 2}$, $DA = ${n * 2}$, $AC = ${c}$. $DE$ ni toping.`,
            `В $\\triangle ABC$ на стороне $AB$ взята точка $D$, на $BC$ — точка $E$, $DE \\parallel AC$. $BD = ${m * 2}$, $DA = ${n * 2}$, $AC = ${c}$. Найдите $DE$.`,
            `In $\\triangle ABC$, $D$ is on $AB$ and $E$ on $BC$ with $DE \\parallel AC$. $BD = ${m * 2}$, $DA = ${n * 2}$, $AC = ${c}$. Find $DE$.`,
          ),
          v,
          [
            T(
              `$DE \\parallel AC$ bo'lgani uchun $\\triangle DBE \\sim \\triangle ABC$ (ikki burchak bo'yicha).`,
              `Так как $DE \\parallel AC$, $\\triangle DBE \\sim \\triangle ABC$ (по двум углам).`,
              `Since $DE \\parallel AC$, $\\triangle DBE \\sim \\triangle ABC$ (AA).`,
            ),
            S(`$k = \\frac{BD}{BA} = \\frac{${2 * m}}{${2 * m} + ${2 * n}} = ${frac(m, s)}$`),
            S(`$DE = ${frac(m, s)}\\cdot ${c} = ${fmt(v)}$`),
          ],
          [
            T(
              "Qaysi uchburchaklar o'xshash?",
              'Какие треугольники подобны?',
              'Which triangles are similar?',
            ),
            T(
              'Koeffitsiyent $\\frac{BD}{BA}$, $\\frac{BD}{DA}$ emas!',
              'Коэффициент $\\frac{BD}{BA}$, а не $\\frac{BD}{DA}$!',
              'The ratio is $\\frac{BD}{BA}$, not $\\frac{BD}{DA}$!',
            ),
            S(`$BA = ${2 * s}$`),
          ],
          `Rational(${2 * m}, ${2 * m} + ${2 * n})*${c}`,
        );
      }
      const t = r.int(1, 4);
      const SABC = s * s * t;
      const v = (s * s - m * m) * t;
      return num(
        T(
          `$\\triangle ABC$ ning yuzi $${SABC}$. $DE \\parallel AC$ ($D \\in AB$, $E \\in BC$), $BD : DA = ${m} : ${n}$. $ADEC$ trapetsiyaning yuzini toping.`,
          `Площадь $\\triangle ABC$ равна $${SABC}$. $DE \\parallel AC$ ($D \\in AB$, $E \\in BC$), $BD : DA = ${m} : ${n}$. Найдите площадь трапеции $ADEC$.`,
          `The area of $\\triangle ABC$ is $${SABC}$. $DE \\parallel AC$ ($D \\in AB$, $E \\in BC$) and $BD : DA = ${m} : ${n}$. Find the area of trapezoid $ADEC$.`,
        ),
        v,
        [
          S(`$\\triangle DBE \\sim \\triangle ABC$, $k = \\frac{BD}{BA} = ${frac(m, s)}$`),
          S(`$S_{DBE} = ${SABC}\\cdot \\left(${frac(m, s)}\\right)^2 = ${m * m * t}$`),
          S(`$S_{ADEC} = ${SABC} - ${m * m * t} = ${v}$`),
        ],
        [
          T(
            'Trapetsiya = katta uchburchak − kichik uchburchak.',
            'Трапеция = большой треугольник − малый.',
            'Trapezoid = big triangle − small triangle.',
          ),
          T(
            `O'xshashlik koeffitsiyenti $\\frac{${m}}{${s}}$.`,
            `Коэффициент подобия $\\frac{${m}}{${s}}$.`,
            `The scale factor is $\\frac{${m}}{${s}}$.`,
          ),
          T(
            'Kichik uchburchak yuzi $k^2$ ga kamayadi.',
            'Площадь малого треугольника в $k^2$ раз меньше.',
            'The small triangle’s area is scaled by $k^2$.',
          ),
        ],
        `${SABC} - ${SABC}*Rational(${m}, ${s})**2`,
      );
    },
  },
};

export const grade8Skills: SkillDef[] = [
  rationalExpr,
  squareRoots,
  vieta,
  quadrilaterals,
  areas,
  pythagoras,
  similarity,
];
