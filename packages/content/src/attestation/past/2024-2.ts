/** Attestation, 2024: questions 20–37. */
import type { Figure, FigureItem, Pt } from '../../figure';
import { H, S, T, mcf, mcn, pyRange, sumOf, modPy } from '../../programs/bank-kit';
import { mc, opt } from '../../school/kit';
import { past, type PastItem } from './types';

const tx = (
  x: number,
  y: number,
  s: string,
  pos?: 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw',
): FigureItem => ({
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
const fig = (uz: string, ru: string, en: string, items: FigureItem[], w?: number): Figure => ({
  alt: { uz, ru, en },
  items,
  ...(w ? { w } : {}),
});
/** Option of a true/false table: tf('101') = 1 true, 2 false, 3 true. */
const tf = (s: string) => {
  const row = (yes: string, no: string) =>
    [...s].map((c, i) => `${i + 1} — ${c === '1' ? yes : no}`).join(', ');
  return opt(row("to'g'ri", "noto'g'ri"), row('верно', 'неверно'), row('true', 'false'));
};

export const y2024p2: PastItem[] = [
  past(
    20,
    'att-trigonometry',
    3,
    mc(
      T(
        "$\\sqrt{3}\\sin x+\\cos x=2$ tenglamaning $[-2\\pi; 2\\pi]$ kesmadagi ildizlari yig'indisini toping.",
        'Найдите сумму корней уравнения $\\sqrt{3}\\sin x+\\cos x=2$ на отрезке $[-2\\pi; 2\\pi]$.',
        'Find the sum of the roots of $\\sqrt{3}\\sin x+\\cos x=2$ on the interval $[-2\\pi, 2\\pi]$.',
      ),
      '$-\\frac{4\\pi}{3}$',
      ['$-\\frac{5\\pi}{3}$', '$\\frac{\\pi}{3}$', '$\\frac{2\\pi}{3}$'],
      [
        T(
          "Ikkala tomonni $2$ ga bo'lamiz: $\\frac{\\sqrt{3}}{2}\\sin x+\\frac{1}{2}\\cos x=1$.",
          'Делим обе части на $2$: $\\frac{\\sqrt{3}}{2}\\sin x+\\frac{1}{2}\\cos x=1$.',
          'Divide both sides by $2$: $\\frac{\\sqrt{3}}{2}\\sin x+\\frac{1}{2}\\cos x=1$.',
        ),
        S(
          '$\\sin\\left(x+\\frac{\\pi}{6}\\right)=1,\\quad x=\\frac{\\pi}{3}+2\\pi k,\\ k\\in\\mathbb{Z}$',
        ),
        T(
          'Kesmaga $k=0$: $x=\\frac{\\pi}{3}$ va $k=-1$: $x=-\\frac{5\\pi}{3}$ tushadi.',
          'В отрезок попадают $k=0$: $x=\\frac{\\pi}{3}$ и $k=-1$: $x=-\\frac{5\\pi}{3}$.',
          'The interval contains $x=\\frac{\\pi}{3}$ ($k=0$) and $x=-\\frac{5\\pi}{3}$ ($k=-1$).',
        ),
        S('$\\frac{\\pi}{3}-\\frac{5\\pi}{3}=-\\frac{4\\pi}{3}$'),
      ],
      H(
        T(
          'Yordamchi burchak kiriting: chap tomonni bitta sinusga keltiring.',
          'Введите вспомогательный угол: сведите левую часть к одному синусу.',
          'Introduce an auxiliary angle: turn the left side into a single sine.',
        ),
        T(
          "$\\sqrt{(\\sqrt{3})^2+1^2}=2$ ga bo'ling va qo'shish formulasini qo'llang.",
          'Разделите на $\\sqrt{(\\sqrt{3})^2+1^2}=2$ и примените формулу сложения.',
          'Divide by $\\sqrt{(\\sqrt{3})^2+1^2}=2$ and use the addition formula.',
        ),
        S('$x+\\frac{\\pi}{6}=\\frac{\\pi}{2}+2\\pi k$'),
      ),
      sumOf(`[pi*k/6 for k in ${pyRange(-12, 12)} if sqrt(3)*sin(pi*k/6)+cos(pi*k/6)==2]`),
      '-4*pi/3',
    ),
  ),
  past(
    21,
    'att-polyhedra',
    5,
    mcn(
      T(
        "$SABCD$ muntazam piramidaning asosi — tomoni $12$ bo'lgan $ABCD$ kvadrat, balandligi $8$. $K$ va $L$ — $AB$ va $CD$ tomonlarning, $M$ va $N$ — $SA$ va $SD$ qirralarning o'rtalari. $KLNM$ kesimning yuzini toping.",
        'Основание правильной пирамиды $SABCD$ — квадрат $ABCD$ со стороной $12$, высота равна $8$. $K$ и $L$ — середины сторон $AB$ и $CD$, $M$ и $N$ — середины рёбер $SA$ и $SD$. Найдите площадь сечения $KLNM$.',
        'The base of the regular pyramid $SABCD$ is the square $ABCD$ with side $12$; its height is $8$. $K$ and $L$ are the midpoints of $AB$ and $CD$, and $M$ and $N$ are the midpoints of the edges $SA$ and $SD$. Find the area of the section $KLNM$.',
      ),
      45,
      [36, 90, 54],
      [
        T(
          "$KL\\parallel AD$, $KL=12$. $MN$ — $SAD$ uchburchakning o'rta chizig'i: $MN\\parallel AD$, $MN=6$. Demak $KLNM$ — trapetsiya.",
          '$KL\\parallel AD$, $KL=12$. $MN$ — средняя линия треугольника $SAD$: $MN\\parallel AD$, $MN=6$. Значит, $KLNM$ — трапеция.',
          '$KL\\parallel AD$ and $KL=12$. $MN$ is a midline of triangle $SAD$: $MN\\parallel AD$, $MN=6$. So $KLNM$ is a trapezoid.',
        ),
        T(
          "$O$ — asos markazi ($KL$ ning o'rtasi), $P$ — $MN$ ning o'rtasi, $Q$ — $AD$ ning o'rtasi. $P$ nuqta $SQ$ ning o'rtasi.",
          '$O$ — центр основания (середина $KL$), $P$ — середина $MN$, $Q$ — середина $AD$. Точка $P$ — середина $SQ$.',
          'Let $O$ be the centre of the base (the midpoint of $KL$), $P$ the midpoint of $MN$ and $Q$ the midpoint of $AD$. Then $P$ is the midpoint of $SQ$.',
        ),
        T(
          "$SOQ$ to'g'ri burchakli uchburchakda $SQ=\\sqrt{8^2+6^2}=10$, gipotenuzaga tushirilgan mediana $OP=5$. Teng yonli trapetsiyada $OP$ — balandlik.",
          'В прямоугольном треугольнике $SOQ$ $SQ=\\sqrt{8^2+6^2}=10$, медиана к гипотенузе $OP=5$. В равнобедренной трапеции $OP$ — высота.',
          'In the right triangle $SOQ$ we have $SQ=\\sqrt{8^2+6^2}=10$ and the median to the hypotenuse is $OP=5$. In the isosceles trapezoid $OP$ is the height.',
        ),
        S('$S=\\frac{12+6}{2}\\cdot 5=45$'),
      ],
      H(
        T(
          "Kesim qanday to'rtburchak? $KL$ va $MN$ ning $AD$ ga nisbatan joylashuvini qarang.",
          'Каким четырёхугольником является сечение? Сравните положение $KL$ и $MN$ относительно $AD$.',
          'What quadrilateral is the section? Compare $KL$ and $MN$ with $AD$.',
        ),
        T(
          'Trapetsiya balandligini asos markazi va $SAD$ yoqning apofemasi orqali toping.',
          'Высоту трапеции найдите через центр основания и апофему грани $SAD$.',
          'Find the height of the trapezoid from the centre of the base and the slant height of the face $SAD$.',
        ),
        S('$S=\\frac{KL+MN}{2}\\cdot OP,\\quad OP=\\frac{1}{2}\\sqrt{8^2+6^2}$'),
      ),
      // coordinates: K(0; -6; 0), M(-3; -3; 4), direction of the bases (0; 1; 0)
      '(12+6)/Integer(2)*sqrt((-3-0)**2+(4-0)**2)',
    ),
    {
      figure: fig(
        "SABCD piramida va KLNM trapetsiya kesim: K, L — AB va CD ning, M, N — SA va SD ning o'rtalari",
        'Пирамида SABCD и сечение — трапеция KLNM: K, L — середины AB и CD, M, N — середины SA и SD',
        'Pyramid SABCD with the trapezoidal section KLNM: K, L are midpoints of AB and CD, M, N of SA and SD',
        [
          {
            t: 'poly',
            p: [
              [-2.7, -2.1],
              [2.7, 2.1],
              [-1.65, 4.65],
              [-4.35, 2.55],
            ],
            shade: true,
            dash: true,
          },
          sg([-8.7, -2.1], [3.3, -2.1]),
          sg([3.3, -2.1], [8.7, 2.1]),
          sg([8.7, 2.1], [-3.3, 2.1], { dash: true }),
          sg([-3.3, 2.1], [-8.7, -2.1], { dash: true }),
          sg([0, 7.2], [-8.7, -2.1]),
          sg([0, 7.2], [3.3, -2.1]),
          sg([0, 7.2], [8.7, 2.1]),
          sg([0, 7.2], [-3.3, 2.1], { dash: true }),
          sg([0, 7.2], [0, 0], { dash: true }),
          sg([-2.7, -2.1], [-4.35, 2.55]),
          tx(0, 7.2, 'S', 'n'),
          tx(-8.7, -2.1, 'A', 'sw'),
          tx(3.3, -2.1, 'B', 's'),
          tx(8.7, 2.1, 'C', 'e'),
          tx(-3.3, 2.1, 'D', 'se'),
          tx(-2.7, -2.1, 'K', 's'),
          tx(2.7, 2.1, 'L', 'ne'),
          tx(-4.35, 2.55, 'M', 'nw'),
          tx(-1.65, 4.65, 'N', 'e'),
          tx(0, 0, 'O', 'se'),
        ],
        320,
      ),
    },
  ),
  past(
    22,
    'att-polyhedra',
    2,
    mcn(
      T(
        "Prizmaning $36$ ta qirrasi bor. Uning nechta yog'i bor?",
        'У призмы $36$ рёбер. Сколько у неё граней?',
        'A prism has $36$ edges. How many faces does it have?',
      ),
      14,
      [12, 18, 24],
      [
        T(
          '$n$ burchakli prizmada $n$ tadan asos qirralari (ikki asos) va $n$ ta yon qirra: jami $3n$.',
          'У $n$-угольной призмы по $n$ рёбер в двух основаниях и $n$ боковых рёбер: всего $3n$.',
          'A prism with an $n$-gonal base has $n$ edges in each of the two bases and $n$ lateral edges: $3n$ in total.',
        ),
        S('$3n=36,\\quad n=12$'),
        T(
          'Yoqlar: $12$ ta yon yoq va $2$ ta asos, jami $12+2=14$.',
          'Грани: $12$ боковых и $2$ основания, всего $12+2=14$.',
          'The faces are $12$ lateral faces and $2$ bases: $12+2=14$.',
        ),
      ],
      H(
        T(
          "Asosi $n$ burchak bo'lgan prizmaning qirralarini sanang.",
          'Посчитайте рёбра призмы с $n$-угольным основанием.',
          'Count the edges of a prism with an $n$-gonal base.',
        ),
        T(
          'Yon yoqlar soni $n$ ga teng; asoslarni ham unutmang.',
          'Число боковых граней равно $n$; не забудьте основания.',
          'There are $n$ lateral faces; do not forget the bases.',
        ),
        S('$3n=36,\\quad n+2$'),
      ),
      // Euler: F = E - V + 2, V = 2E/3
      '36-2*36/3+2',
    ),
  ),
  past(
    23,
    'att-derivative',
    3,
    mc(
      T(
        "$f(x)=\\frac{\\sqrt{x}+1}{\\sqrt{x}-1}$ bo'lsa, $f'(x)$ ni toping.",
        "Найдите $f'(x)$, если $f(x)=\\frac{\\sqrt{x}+1}{\\sqrt{x}-1}$.",
        "Find $f'(x)$ if $f(x)=\\frac{\\sqrt{x}+1}{\\sqrt{x}-1}$.",
      ),
      '$-\\frac{1}{\\sqrt{x}(\\sqrt{x}-1)^2}$',
      [
        '$\\frac{1}{\\sqrt{x}(\\sqrt{x}-1)^2}$',
        '$-\\frac{2}{(\\sqrt{x}-1)^2}$',
        '$-\\frac{1}{2\\sqrt{x}(\\sqrt{x}-1)^2}$',
      ],
      [
        T(
          'Kasrni ajratamiz: $f(x)=\\frac{(\\sqrt{x}-1)+2}{\\sqrt{x}-1}=1+\\frac{2}{\\sqrt{x}-1}$.',
          'Выделим целую часть: $f(x)=\\frac{(\\sqrt{x}-1)+2}{\\sqrt{x}-1}=1+\\frac{2}{\\sqrt{x}-1}$.',
          'Split the fraction: $f(x)=\\frac{(\\sqrt{x}-1)+2}{\\sqrt{x}-1}=1+\\frac{2}{\\sqrt{x}-1}$.',
        ),
        S(
          "$\\left(\\frac{2}{u}\\right)'=-\\frac{2u'}{u^2},\\quad u=\\sqrt{x}-1,\\quad u'=\\frac{1}{2\\sqrt{x}}$",
        ),
        S(
          "$f'(x)=-\\frac{2}{(\\sqrt{x}-1)^2}\\cdot\\frac{1}{2\\sqrt{x}}=-\\frac{1}{\\sqrt{x}(\\sqrt{x}-1)^2}$",
        ),
      ],
      H(
        T(
          'Kasrning butun qismini ajrating — hosila osonlashadi.',
          'Выделите целую часть дроби — дифференцировать станет легче.',
          'Separate the integer part of the fraction — the derivative becomes easier.',
        ),
        T(
          '$u=\\sqrt{x}-1$ deb olib, murakkab funksiya hosilasidan foydalaning.',
          'Обозначьте $u=\\sqrt{x}-1$ и используйте производную сложной функции.',
          'Let $u=\\sqrt{x}-1$ and use the chain rule.',
        ),
        S("$f'(x)=-\\frac{2u'}{u^2},\\quad u'=\\frac{1}{2\\sqrt{x}}$"),
      ),
      // value at x = 4
      '((sqrt(x)+1)/(sqrt(x)-1)).diff(x).subs(x,4)',
      '-1/(sqrt(4)*(sqrt(4)-1)**2)',
    ),
  ),
  past(
    24,
    'att-parameters',
    3,
    mcf(
      T(
        '$(k-1)x^2-(k+4)x+k+7=0$ kvadrat tenglama $k=k_1$ va $k=k_2$ da ikkita teng ildizga ega. $k_1+k_2$ ni toping.',
        'Квадратное уравнение $(k-1)x^2-(k+4)x+k+7=0$ имеет равные корни при $k=k_1$ и $k=k_2$. Найдите $k_1+k_2$.',
        'The quadratic equation $(k-1)x^2-(k+4)x+k+7=0$ has equal roots for $k=k_1$ and $k=k_2$. Find $k_1+k_2$.',
      ),
      [-16, 3],
      [
        [16, 3],
        [-22, 3],
        [-8, 3],
      ],
      [
        T(
          "Ildizlar teng bo'lishi uchun $k\\ne 1$ va $D=0$: $(k+4)^2-4(k-1)(k+7)=0$.",
          'Корни равны, если $k\\ne 1$ и $D=0$: $(k+4)^2-4(k-1)(k+7)=0$.',
          'The roots are equal when $k\\ne 1$ and $D=0$: $(k+4)^2-4(k-1)(k+7)=0$.',
        ),
        S('$k^2+8k+16-4k^2-24k+28=0,\\quad 3k^2+16k-44=0$'),
        T(
          'Viyet teoremasi: $k_1+k_2=-\\frac{16}{3}$ ($k_1=2$, $k_2=-\\frac{22}{3}$, ikkalasi ham $1$ emas).',
          'По теореме Виета $k_1+k_2=-\\frac{16}{3}$ ($k_1=2$, $k_2=-\\frac{22}{3}$, оба не равны $1$).',
          'By Vieta $k_1+k_2=-\\frac{16}{3}$ ($k_1=2$, $k_2=-\\frac{22}{3}$, neither equals $1$).',
        ),
      ],
      H(
        T(
          "Kvadrat tenglamaning ildizlari qachon teng bo'ladi?",
          'Когда корни квадратного уравнения равны?',
          'When are the roots of a quadratic equation equal?',
        ),
        T(
          "$D=0$ dan $k$ ga nisbatan kvadrat tenglama tuzing va Viyet teoremasini qo'llang.",
          'Из $D=0$ составьте квадратное уравнение относительно $k$ и примените теорему Виета.',
          "From $D=0$ get a quadratic equation in $k$ and use Vieta's theorem.",
        ),
        S('$3k^2+16k-44=0$'),
      ),
      sumOf('solve((k+4)**2-4*(k-1)*(k+7),k)'),
    ),
  ),
  past(
    25,
    'att-equations',
    3,
    mcn(
      T(
        '$\\left(\\frac{1}{5}\\right)^{\\frac{x^2+8}{x^2-4}}>25$ tengsizlikning nechta butun yechimi bor?',
        'Сколько целых решений имеет неравенство $\\left(\\frac{1}{5}\\right)^{\\frac{x^2+8}{x^2-4}}>25$?',
        'How many integer solutions does the inequality $\\left(\\frac{1}{5}\\right)^{\\frac{x^2+8}{x^2-4}}>25$ have?',
      ),
      2,
      [3, 1, 4],
      [
        T(
          '$25=\\left(\\frac{1}{5}\\right)^{-2}$, asos $\\frac{1}{5}<1$, shuning uchun $\\frac{x^2+8}{x^2-4}<-2$.',
          '$25=\\left(\\frac{1}{5}\\right)^{-2}$, основание $\\frac{1}{5}<1$, поэтому $\\frac{x^2+8}{x^2-4}<-2$.',
          '$25=\\left(\\frac{1}{5}\\right)^{-2}$ and the base $\\frac{1}{5}<1$, so $\\frac{x^2+8}{x^2-4}<-2$.',
        ),
        S('$\\frac{x^2+8+2(x^2-4)}{x^2-4}<0,\\quad\\frac{3x^2}{x^2-4}<0$'),
        T(
          '$3x^2\\ge 0$, demak $x\\ne 0$ va $x^2-4<0$: $-2<x<2$, $x\\ne 0$.',
          '$3x^2\\ge 0$, значит, $x\\ne 0$ и $x^2-4<0$: $-2<x<2$, $x\\ne 0$.',
          '$3x^2\\ge 0$, so $x\\ne 0$ and $x^2-4<0$: $-2<x<2$, $x\\ne 0$.',
        ),
        T(
          'Butun yechimlar: $-1$ va $1$ — ikkita.',
          'Целые решения: $-1$ и $1$ — их два.',
          'The integer solutions are $-1$ and $1$, two of them.',
        ),
      ],
      H(
        T(
          "$25$ ni asosi $\\frac{1}{5}$ bo'lgan daraja ko'rinishida yozing.",
          'Запишите $25$ как степень с основанием $\\frac{1}{5}$.',
          'Write $25$ as a power with base $\\frac{1}{5}$.',
        ),
        T(
          "Asos birdan kichik: tengsizlik belgisi o'zgaradi. Maxrajga ko'paytirmang, bir tomonga yig'ing.",
          'Основание меньше единицы: знак неравенства меняется. Не умножайте на знаменатель, соберите всё в одной части.',
          'The base is less than one, so the sign is reversed. Do not multiply by the denominator; collect everything on one side.',
        ),
        S('$\\frac{3x^2}{x^2-4}<0$'),
      ),
      `[1 for v in ${pyRange(-12, 12)} if v*v!=4 and (Integer(v*v+8)/(v*v-4))<-2].count(1)`,
    ),
  ),
  past(
    26,
    'att-derivative',
    4,
    mcn(
      T(
        "Sharga ichki chizilgan silindr o'q kesimining diagonali $2\\sqrt{3}$ ga teng. Silindrning hajmi eng katta bo'lishi uchun balandligi $H$ nechaga teng bo'lishi kerak?",
        'Диагональ осевого сечения цилиндра, вписанного в шар, равна $2\\sqrt{3}$. При какой высоте $H$ объём цилиндра наибольший?',
        'The diagonal of the axial section of a cylinder inscribed in a ball is $2\\sqrt{3}$. For what height $H$ is the volume of the cylinder greatest?',
      ),
      2,
      [1, 3, 4],
      [
        T(
          "O'q kesimi — tomonlari $2r$ va $H$ bo'lgan to'g'ri to'rtburchak: $4r^2+H^2=12$, $r^2=3-\\frac{H^2}{4}$.",
          'Осевое сечение — прямоугольник $2r\\times H$: $4r^2+H^2=12$, $r^2=3-\\frac{H^2}{4}$.',
          'The axial section is a rectangle with sides $2r$ and $H$: $4r^2+H^2=12$, $r^2=3-\\frac{H^2}{4}$.',
        ),
        S('$V(H)=\\pi r^2H=\\pi\\left(3H-\\frac{H^3}{4}\\right)$'),
        S("$V'(H)=\\pi\\left(3-\\frac{3H^2}{4}\\right)=0,\\quad H^2=4,\\quad H=2$"),
        T(
          "$H<2$ da $V'>0$, $H>2$ da $V'<0$ — bu maksimum nuqtasi.",
          "При $H<2$ $V'>0$, при $H>2$ $V'<0$ — это точка максимума.",
          "For $H<2$ we have $V'>0$ and for $H>2$ $V'<0$, so it is a maximum.",
        ),
      ],
      H(
        T(
          "$r$, $H$ va diagonalni Pifagor teoremasi bilan bog'lang.",
          'Свяжите $r$, $H$ и диагональ теоремой Пифагора.',
          'Relate $r$, $H$ and the diagonal by the Pythagorean theorem.',
        ),
        T(
          'Hajmni faqat $H$ orqali yozib, hosilasini nolga tenglang.',
          'Выразите объём только через $H$ и приравняйте производную к нулю.',
          'Write the volume through $H$ only and set the derivative equal to zero.',
        ),
        S("$V(H)=\\pi\\left(3H-\\frac{H^3}{4}\\right),\\quad V'(H)=0$"),
      ),
      // through the radius: V^2 ~ r^4 (12 - 4 r^2), t = r^2
      'sqrt(12-4*max(solve((t**2*(12-4*t)).diff(t),t)))',
    ),
    {
      figure: fig(
        "Sharga ichki chizilgan silindr, o'q kesimining diagonali 2√3, balandligi H",
        'Цилиндр, вписанный в шар; диагональ осевого сечения 2√3, высота H',
        'Cylinder inscribed in a ball; the diagonal of its axial section is 2√3 and its height is H',
        [
          { t: 'circle', c: [0, 0], r: 1.732 },
          { t: 'arc', c: [0, 1.3], rx: 1.145, ry: 0.24 },
          { t: 'arc', c: [0, -1.3], rx: 1.145, ry: 0.24, from: 180, to: 360 },
          { t: 'arc', c: [0, -1.3], rx: 1.145, ry: 0.24, from: 0, to: 180, dash: true },
          sg([-1.145, -1.3], [-1.145, 1.3]),
          sg([1.145, -1.3], [1.145, 1.3]),
          sg([-1.145, -1.3], [1.145, -1.3], { dash: true }),
          sg([-1.145, -1.3], [1.145, 1.3], { dash: true }),
          { t: 'dot', at: [0, 0] },
          tx(-0.15, 0.1, '2√3', 'nw'),
          tx(1.145, 0.1, 'H', 'w'),
        ],
        220,
      ),
    },
  ),
  past(
    27,
    'att-quadrilaterals',
    2,
    mcn(
      T(
        'Parallelogramm tomonlarining nisbati $2:3$, ular orasidagi burchak $30^\\circ$, perimetri $60$. Parallelogrammning yuzini toping.',
        'Стороны параллелограмма относятся как $2:3$, угол между ними $30^\\circ$, периметр равен $60$. Найдите площадь параллелограмма.',
        'The sides of a parallelogram are in the ratio $2:3$, the angle between them is $30^\\circ$ and the perimeter is $60$. Find the area.',
      ),
      108,
      [216, 54, 432],
      [
        T(
          'Tomonlar $2x$ va $3x$: $2(2x+3x)=60$, $x=6$. Tomonlar $12$ va $18$.',
          'Стороны $2x$ и $3x$: $2(2x+3x)=60$, $x=6$. Стороны равны $12$ и $18$.',
          'Let the sides be $2x$ and $3x$: $2(2x+3x)=60$, $x=6$. The sides are $12$ and $18$.',
        ),
        S('$S=ab\\sin 30^\\circ=12\\cdot 18\\cdot\\frac{1}{2}=108$'),
      ],
      H(
        T(
          'Avval perimetrdan tomonlarni toping.',
          'Сначала найдите стороны из периметра.',
          'First find the sides from the perimeter.',
        ),
        T(
          'Yuza formulasi: $S=ab\\sin\\alpha$.',
          'Формула площади: $S=ab\\sin\\alpha$.',
          'Area formula: $S=ab\\sin\\alpha$.',
        ),
        S('$S=12\\cdot 18\\cdot\\sin 30^\\circ$'),
      ),
      '(lambda t: 3*t*(2*t*sin(pi/6)))(solve(Eq(10*x,60),x)[0])',
    ),
  ),
  past(
    28,
    'att-combinatorics',
    2,
    mcn(
      T(
        "Yozuvida $2$ raqami ham, $3$ raqami ham qatnashmaydigan nechta to'rt xonali natural son bor?",
        'Сколько существует четырёхзначных натуральных чисел, в записи которых нет ни цифры $2$, ни цифры $3$?',
        'How many four-digit natural numbers contain neither the digit $2$ nor the digit $3$?',
      ),
      3584,
      [4096, 1470, 3072],
      [
        T(
          "Foydalanish mumkin bo'lgan raqamlar: $0, 1, 4, 5, 6, 7, 8, 9$ — $8$ ta.",
          'Можно использовать цифры $0, 1, 4, 5, 6, 7, 8, 9$ — всего $8$.',
          'The allowed digits are $0, 1, 4, 5, 6, 7, 8, 9$ — eight of them.',
        ),
        T(
          'Birinchi raqam nol emas: $7$ ta imkoniyat. Qolgan uch xonaning har biri uchun $8$ ta imkoniyat (raqamlar takrorlanishi mumkin).',
          'Первая цифра не ноль: $7$ вариантов. Для каждой из трёх остальных — $8$ (цифры могут повторяться).',
          'The first digit is not zero: $7$ choices. Each of the other three has $8$ choices (digits may repeat).',
        ),
        S('$7\\cdot 8^3=7\\cdot 512=3584$'),
      ],
      H(
        T(
          'Nechta raqamdan foydalanish mumkin?',
          'Сколько цифр можно использовать?',
          'How many digits may be used?',
        ),
        T(
          "Birinchi xonada nol turishi mumkin emas; ko'paytirish qoidasini qo'llang.",
          'Первой цифрой не может быть ноль; примените правило умножения.',
          'The first digit cannot be zero; use the multiplication rule.',
        ),
        S('$7\\cdot 8\\cdot 8\\cdot 8$'),
      ),
      // all strings of length 4 minus those that start with zero
      '8**4-8**3',
    ),
  ),
  past(
    29,
    'att-quadrilaterals',
    3,
    mc(
      T(
        "Parallelogrammning o'tmas burchagi uchidan tushirilgan balandliklari $8$ va $9$, ular orasidagi burchak $60^\\circ$. Parallelogrammning yuzini toping.",
        'Высоты параллелограмма, проведённые из вершины тупого угла, равны $8$ и $9$, угол между ними $60^\\circ$. Найдите площадь параллелограмма.',
        'The heights of a parallelogram drawn from the vertex of an obtuse angle are $8$ and $9$, and the angle between them is $60^\\circ$. Find the area.',
      ),
      '$48\\sqrt{3}$',
      ['$36\\sqrt{3}$', '$72\\sqrt{3}$', '$144$'],
      [
        T(
          "$B$ uchdan $AD$ ga $BE=8$, $CD$ ga $BF=9$ balandliklar tushirilgan. $BE\\perp AD$ va $BF\\perp CD$, shuning uchun $BEDF$ to'rtburchakda $\\angle D=180^\\circ-60^\\circ=120^\\circ$, demak $\\angle A=60^\\circ$.",
          'Из $B$ проведены высоты $BE=8$ к $AD$ и $BF=9$ к $CD$. $BE\\perp AD$, $BF\\perp CD$, поэтому в четырёхугольнике $BEDF$ $\\angle D=180^\\circ-60^\\circ=120^\\circ$, значит, $\\angle A=60^\\circ$.',
          'From $B$ the heights $BE=8$ to $AD$ and $BF=9$ to $CD$ are drawn. As $BE\\perp AD$ and $BF\\perp CD$, in the quadrilateral $BEDF$ we get $\\angle D=180^\\circ-60^\\circ=120^\\circ$, so $\\angle A=60^\\circ$.',
        ),
        S('$AB=\\frac{BE}{\\sin 60^\\circ}=\\frac{16}{\\sqrt{3}},\\quad CD=AB$'),
        S('$S=CD\\cdot BF=\\frac{16}{\\sqrt{3}}\\cdot 9=\\frac{144}{\\sqrt{3}}=48\\sqrt{3}$'),
      ],
      H(
        T(
          "Balandliklar orasidagi burchak parallelogrammning o'tkir burchagiga teng — nega?",
          'Угол между высотами равен острому углу параллелограмма — почему?',
          'The angle between the heights equals the acute angle of the parallelogram — why?',
        ),
        T(
          "To'g'ri burchakli uchburchakdan bir tomonni toping, keyin yuzani shu tomon va unga tushirilgan balandlik orqali yozing.",
          'Из прямоугольного треугольника найдите сторону, затем площадь — через эту сторону и высоту к ней.',
          'Find a side from a right triangle, then the area from this side and its height.',
        ),
        S('$S=\\frac{8\\cdot 9}{\\sin 60^\\circ}$'),
      ),
      // ab*sin A with a = 9/sin A, b = 8/sin A
      '(9/sin(pi/3))*(8/sin(pi/3))*sin(pi/3)',
      '48*sqrt(3)',
    ),
    {
      figure: fig(
        'ABCD parallelogramm, B uchdan BE = 8 va BF = 9 balandliklar, ular orasida 60°',
        'Параллелограмм ABCD, из вершины B проведены высоты BE = 8 и BF = 9, угол между ними 60°',
        'Parallelogram ABCD with heights BE = 8 and BF = 9 from B and an angle of 60° between them',
        [
          {
            t: 'poly',
            p: [
              [0, 0],
              [4.619, 8],
              [15.011, 8],
              [10.392, 0],
            ],
          },
          sg([4.619, 8], [4.619, 0]),
          sg([4.619, 8], [12.413, 3.5]),
          { t: 'right', v: [4.619, 0], a: [4.619, 8], b: [10.392, 0] },
          { t: 'right', v: [12.413, 3.5], a: [4.619, 8], b: [10.392, 0] },
          { t: 'angle', v: [4.619, 8], a: [4.619, 0], b: [12.413, 3.5], s: '60°' },
          tx(0, 0, 'A', 'sw'),
          tx(4.619, 8, 'B', 'nw'),
          tx(15.011, 8, 'C', 'ne'),
          tx(10.392, 0, 'D', 'se'),
          tx(4.619, 0, 'E', 's'),
          tx(12.413, 3.5, 'F', 'se'),
          tx(4.619, 3.4, '8', 'w'),
          tx(9.4, 5.4, '9', 'ne'),
        ],
        290,
      ),
    },
  ),
  past(
    30,
    'att-probability',
    2,
    mcn(
      T(
        "Bir-biriga bog'liqmas ikki hodisaning ehtimollari $p_1=0.15$ va $p_2=0.2$. Ulardan kamida bittasi ro'y berishi ehtimolini toping.",
        'Вероятности двух независимых событий равны $p_1=0.15$ и $p_2=0.2$. Найдите вероятность того, что произойдёт хотя бы одно из них.',
        'Two independent events have probabilities $p_1=0.15$ and $p_2=0.2$. Find the probability that at least one of them occurs.',
      ),
      0.32,
      [0.35, 0.29, 0.03],
      [
        T(
          "Qarama-qarshi hodisa: ikkalasi ham ro'y bermaydi. Ehtimoli $(1-0.15)(1-0.2)=0.85\\cdot 0.8=0.68$.",
          'Противоположное событие: не произойдёт ни одно. Его вероятность $(1-0.15)(1-0.2)=0.85\\cdot 0.8=0.68$.',
          'The complementary event is that neither occurs; its probability is $(1-0.15)(1-0.2)=0.85\\cdot 0.8=0.68$.',
        ),
        S('$P=1-0.68=0.32$'),
      ],
      H(
        T(
          '«Kamida bittasi» uchun qarama-qarshi hodisani qarang.',
          'Для «хотя бы одно» рассмотрите противоположное событие.',
          'For “at least one” consider the complementary event.',
        ),
        T(
          "Bog'liqmas hodisalarning ehtimollari ko'paytiriladi.",
          'Вероятности независимых событий перемножаются.',
          'Probabilities of independent events are multiplied.',
        ),
        S('$P=1-(1-p_1)(1-p_2)$'),
      ),
      '(lambda a, b: a*(1-b)+(1-a)*b+a*b)(Rational(15,100),Rational(2,10))',
    ),
  ),
  past(
    31,
    'att-word-problems',
    2,
    mcn(
      T(
        "$11300$ ning $60\\%$ i bilan $9000$ ning $40\\%$ i yig'indisini toping.",
        'Найдите сумму $60\\%$ от числа $11300$ и $40\\%$ от числа $9000$.',
        'Find the sum of $60\\%$ of $11300$ and $40\\%$ of $9000$.',
      ),
      10380,
      [10360, 9920, 10180],
      [S('$11300\\cdot 0.6=6780$'), S('$9000\\cdot 0.4=3600$'), S('$6780+3600=10380$')],
      H(
        T(
          'Har bir foizni alohida toping.',
          'Найдите каждый процент отдельно.',
          'Find each percentage separately.',
        ),
        T(
          "$p\\%$ ni topish uchun sonni $\\frac{p}{100}$ ga ko'paytiring.",
          'Чтобы найти $p\\%$, умножьте число на $\\frac{p}{100}$.',
          'To find $p\\%$, multiply the number by $\\frac{p}{100}$.',
        ),
        S('$11300\\cdot 0.6+9000\\cdot 0.4$'),
      ),
      '113*60+90*40',
    ),
  ),
  past(
    32,
    'att-numbers',
    3,
    mcn(
      T(
        '$6^{100}$ sonining oxirgi ikki raqami hosil qilgan sonni toping.',
        'Найдите число, образованное двумя последними цифрами числа $6^{100}$.',
        'Find the number formed by the last two digits of $6^{100}$.',
      ),
      76,
      [36, 56, 16],
      [
        T(
          'Oxirgi ikki raqamni ketma-ket yozamiz: $6^2\\to 36$, $6^3\\to 16$, $6^4\\to 96$, $6^5\\to 76$, $6^6\\to 56$, $6^7\\to 36$.',
          'Выпишем последние две цифры: $6^2\\to 36$, $6^3\\to 16$, $6^4\\to 96$, $6^5\\to 76$, $6^6\\to 56$, $6^7\\to 36$.',
          'List the last two digits: $6^2\\to 36$, $6^3\\to 16$, $6^4\\to 96$, $6^5\\to 76$, $6^6\\to 56$, $6^7\\to 36$.',
        ),
        T(
          '$n\\ge 2$ dan boshlab oxirgi ikki raqam $5$ davr bilan takrorlanadi.',
          'Начиная с $n=2$ последние две цифры повторяются с периодом $5$.',
          'From $n=2$ on, the last two digits repeat with period $5$.',
        ),
        T(
          "$100$ son $5$ ga bo'linadi, demak $6^{100}$ ning oxirgi ikki raqami $6^5=7776$ niki bilan bir xil: $76$.",
          '$100$ делится на $5$, значит, две последние цифры $6^{100}$ те же, что у $6^5=7776$: $76$.',
          '$100$ is divisible by $5$, so $6^{100}$ ends in the same two digits as $6^5=7776$: $76$.',
        ),
      ],
      H(
        T(
          '$6$ ning bir nechta darajasini yozib, oxirgi ikki raqamni kuzating.',
          'Выпишите несколько степеней $6$ и следите за двумя последними цифрами.',
          'Write several powers of $6$ and watch the last two digits.',
        ),
        T(
          "Davr uzunligini toping va $100$ ni unga bo'ling.",
          'Найдите длину периода и разделите на неё $100$.',
          'Find the length of the period and divide $100$ by it.',
        ),
        S('$6^{100}=(6^5)^{20},\\quad 6^5=7776$'),
      ),
      modPy('6**100', 100),
    ),
  ),
  past(
    33,
    'att-vectors',
    2,
    mc(
      T(
        "$M(4; -1)$, $N(-2; 3)$ va $Q(5; 7)$ nuqtalar berilgan. $\\overrightarrow{MN}=4\\overrightarrow{PQ}$ bo'lsa, $P$ nuqtaning koordinatalarini toping.",
        'Даны точки $M(4; -1)$, $N(-2; 3)$ и $Q(5; 7)$. Найдите координаты точки $P$, если $\\overrightarrow{MN}=4\\overrightarrow{PQ}$.',
        'Given the points $M(4, -1)$, $N(-2, 3)$ and $Q(5, 7)$, find the coordinates of $P$ if $\\overrightarrow{MN}=4\\overrightarrow{PQ}$.',
      ),
      '$P(6.5, 6)$',
      ['$P(3.5, 8)$', '$P(6, 6.5)$', '$P(6.5, 8)$'],
      [
        S('$\\overrightarrow{MN}=(-2-4, 3+1)=(-6, 4)$'),
        S('$\\overrightarrow{PQ}=\\frac{1}{4}\\overrightarrow{MN}=(-1.5, 1)$'),
        T(
          '$P(x, y)$: $5-x=-1.5$, $7-y=1$, demak $x=6.5$, $y=6$.',
          '$P(x, y)$: $5-x=-1.5$, $7-y=1$, значит, $x=6.5$, $y=6$.',
          '$P(x, y)$: $5-x=-1.5$ and $7-y=1$, so $x=6.5$, $y=6$.',
        ),
      ],
      H(
        T(
          'Vektor koordinatalari — oxiri koordinatalaridan boshi koordinatalarini ayirish.',
          'Координаты вектора — координаты конца минус координаты начала.',
          'The coordinates of a vector are those of its end minus those of its beginning.',
        ),
        T(
          'Mos koordinatalarni tenglashtiring.',
          'Приравняйте соответственные координаты.',
          'Equate the corresponding coordinates.',
        ),
        S('$4(5-x)=-6,\\quad 4(7-y)=4$'),
      ),
      // 10x + y
      '10*solve(Eq(4*(5-x),-2-4),x)[0]+solve(Eq(4*(7-y),3+1),y)[0]',
      '71',
    ),
  ),
  past(
    34,
    'att-round-solids',
    3,
    mc(
      T(
        "Formulalarning to'g'ri yoki noto'g'riligini aniqlang:\n1) radiusi $R$, markaziy burchagi $\\alpha^\\circ$ bo'lgan doiraviy sektorning yuzi $S=\\frac{\\pi R^2}{360}\\cdot\\alpha$;\n2) radiusi $R$ bo'lgan sharning sektori hajmi $V=\\frac{2}{3}\\pi R^2H$, bunda $H$ — mos shar segmentining balandligi;\n3) asos radiusi $R$, balandligi $H$ bo'lgan silindr yon sirtining yuzi $S=2\\pi RH$.",
        'Определите, верны ли формулы:\n1) площадь кругового сектора радиуса $R$ с центральным углом $\\alpha^\\circ$: $S=\\frac{\\pi R^2}{360}\\cdot\\alpha$;\n2) объём шарового сектора шара радиуса $R$: $V=\\frac{2}{3}\\pi R^2H$, где $H$ — высота соответствующего шарового сегмента;\n3) площадь боковой поверхности цилиндра с радиусом основания $R$ и высотой $H$: $S=2\\pi RH$.',
        'Decide whether each formula is true:\n1) the area of a circular sector of radius $R$ with central angle $\\alpha^\\circ$ is $S=\\frac{\\pi R^2}{360}\\cdot\\alpha$;\n2) the volume of a spherical sector of a ball of radius $R$ is $V=\\frac{2}{3}\\pi R^2H$, where $H$ is the height of the corresponding spherical cap;\n3) the lateral area of a cylinder with base radius $R$ and height $H$ is $S=2\\pi RH$.',
      ),
      tf('111'),
      [tf('101'), tf('001'), tf('010')],
      [
        T(
          "1) To'la doira $360^\\circ$ ga mos, $1^\\circ$ li sektorning yuzi $\\frac{\\pi R^2}{360}$. $\\alpha^\\circ$ uchun $\\alpha$ marta katta. To'g'ri.",
          '1) Весь круг соответствует $360^\\circ$, сектор в $1^\\circ$ имеет площадь $\\frac{\\pi R^2}{360}$, а в $\\alpha^\\circ$ — в $\\alpha$ раз больше. Верно.',
          '1) The full disc corresponds to $360^\\circ$, a sector of $1^\\circ$ has area $\\frac{\\pi R^2}{360}$, and one of $\\alpha^\\circ$ is $\\alpha$ times larger. True.',
        ),
        T(
          "2) Shar sektorining hajmi $V=\\frac{1}{3}R\\cdot S$, bunda $S=2\\pi RH$ — segment sirti: $V=\\frac{2}{3}\\pi R^2H$. Tekshirish: $H=2R$ da $\\frac{4}{3}\\pi R^3$ — butun shar. To'g'ri.",
          '2) Объём шарового сектора $V=\\frac{1}{3}R\\cdot S$, где $S=2\\pi RH$ — поверхность сегмента: $V=\\frac{2}{3}\\pi R^2H$. Проверка: при $H=2R$ получаем $\\frac{4}{3}\\pi R^3$ — весь шар. Верно.',
          '2) The volume of a spherical sector is $V=\\frac{1}{3}R\\cdot S$, where $S=2\\pi RH$ is the area of the cap: $V=\\frac{2}{3}\\pi R^2H$. Check: $H=2R$ gives $\\frac{4}{3}\\pi R^3$, the whole ball. True.',
        ),
        T(
          "3) Yon sirt yoyilmasi — tomonlari $2\\pi R$ va $H$ bo'lgan to'g'ri to'rtburchak: $S=2\\pi RH$. To'g'ri.",
          '3) Развёртка боковой поверхности — прямоугольник со сторонами $2\\pi R$ и $H$: $S=2\\pi RH$. Верно.',
          '3) The lateral surface unrolls into a rectangle with sides $2\\pi R$ and $H$: $S=2\\pi RH$. True.',
        ),
      ],
      H(
        T(
          "Har bir formulani chegaraviy holatda sinab ko'ring.",
          'Проверьте каждую формулу в крайнем случае.',
          'Test each formula in an extreme case.',
        ),
        T(
          '$\\alpha=360$ da birinchi formula, $H=2R$ da ikkinchi formula nimani beradi?',
          'Что даёт первая формула при $\\alpha=360$, а вторая — при $H=2R$?',
          'What does the first formula give for $\\alpha=360$ and the second for $H=2R$?',
        ),
        T(
          'Shar sektori: $V=\\frac{1}{3}R\\cdot 2\\pi RH$; silindr yoyilmasi: $2\\pi R\\times H$.',
          'Шаровой сектор: $V=\\frac{1}{3}R\\cdot 2\\pi RH$; развёртка цилиндра: $2\\pi R\\times H$.',
          'Spherical sector: $V=\\frac{1}{3}R\\cdot 2\\pi RH$; unrolled cylinder: $2\\pi R\\times H$.',
        ),
      ),
    ),
  ),
  past(
    35,
    'att-numbers',
    4,
    mc(
      T(
        "Har bir savolga mos javobni toping:\n1) $55!$ soni nechta nol bilan tugaydi?\n2) $125^6\\cdot 15^4\\cdot 2048^2$ son nechta raqamli?\n3) $a$ ni $5$ ga bo'lganda $1$, $b$ ni $5$ ga bo'lganda $3$ qoldiq qoladi. $a^2+b^2$ ni $5$ ga bo'lgandagi qoldiq nechaga teng?\nJavoblar: a) $22$; b) $1$; c) $24$; d) $13$; e) $14$; f) $0$.",
        'Подберите ответ к каждому вопросу:\n1) сколькими нулями оканчивается число $55!$?\n2) сколько цифр в числе $125^6\\cdot 15^4\\cdot 2048^2$?\n3) при делении на $5$ число $a$ даёт остаток $1$, а число $b$ — остаток $3$. Какой остаток даёт $a^2+b^2$ при делении на $5$?\nОтветы: a) $22$; b) $1$; c) $24$; d) $13$; e) $14$; f) $0$.',
        'Match each question with its answer:\n1) how many zeros does $55!$ end with?\n2) how many digits does $125^6\\cdot 15^4\\cdot 2048^2$ have?\n3) $a$ leaves remainder $1$ and $b$ leaves remainder $3$ on division by $5$. What remainder does $a^2+b^2$ leave on division by $5$?\nAnswers: a) $22$; b) $1$; c) $24$; d) $13$; e) $14$; f) $0$.',
      ),
      '1 — d, 2 — c, 3 — f',
      ['1 — e, 2 — c, 3 — f', '1 — d, 2 — a, 3 — b', '1 — e, 2 — a, 3 — b'],
      [
        T(
          "1) Nollar soni $55!$ dagi $5$ ko'paytuvchilar soniga teng: $\\left[\\frac{55}{5}\\right]+\\left[\\frac{55}{25}\\right]=11+2=13$ — d.",
          '1) Число нулей равно числу множителей $5$ в $55!$: $\\left[\\frac{55}{5}\\right]+\\left[\\frac{55}{25}\\right]=11+2=13$ — d.',
          '1) The number of zeros equals the number of factors $5$ in $55!$: $\\left[\\frac{55}{5}\\right]+\\left[\\frac{55}{25}\\right]=11+2=13$ — d.',
        ),
        T(
          '2) $125^6\\cdot 15^4\\cdot 2048^2=5^{18}\\cdot 3^4\\cdot 5^4\\cdot 2^{22}=81\\cdot 10^{22}$: $2+22=24$ ta raqam — c.',
          '2) $125^6\\cdot 15^4\\cdot 2048^2=5^{18}\\cdot 3^4\\cdot 5^4\\cdot 2^{22}=81\\cdot 10^{22}$: $2+22=24$ цифры — c.',
          '2) $125^6\\cdot 15^4\\cdot 2048^2=5^{18}\\cdot 3^4\\cdot 5^4\\cdot 2^{22}=81\\cdot 10^{22}$ has $2+22=24$ digits — c.',
        ),
        T(
          "3) $a^2+b^2$ ning qoldig'i $1^2+3^2=10$ ning qoldig'iga teng: $0$ — f.",
          '3) Остаток $a^2+b^2$ такой же, как у $1^2+3^2=10$: $0$ — f.',
          '3) $a^2+b^2$ leaves the same remainder as $1^2+3^2=10$: $0$ — f.',
        ),
      ],
      H(
        T(
          'Uchta savolni alohida yeching.',
          'Решите три вопроса по отдельности.',
          'Solve the three questions separately.',
        ),
        T(
          "Nol $2\\cdot 5$ dan hosil bo'ladi; ikkinchi sonni $10$ ning darajasi orqali yozing.",
          'Ноль даёт произведение $2\\cdot 5$; второе число запишите через степень $10$.',
          'A zero comes from $2\\cdot 5$; write the second number through a power of $10$.',
        ),
        S('$125=5^3,\\quad 2048=2^{11},\\quad 5^{22}\\cdot 2^{22}=10^{22}$'),
      ),
      // 10000*zeros + 100*digits + remainder
      `10000*(55//5+55//25)+100*[k for k in ${pyRange(20, 27)} if 10**(k-1)<=125**6*15**4*2048**2<10**k][0]+(${modPy('6**2+13**2', 5)})`,
      '132400',
    ),
  ),
  past(
    36,
    'att-trigonometry',
    4,
    mc(
      T(
        '$\\sin x\\cos x-6(\\sin x-\\cos x)-6=0$ tenglamaning $[0; \\pi]$ kesmadagi yechimini toping.',
        'Найдите решение уравнения $\\sin x\\cos x-6(\\sin x-\\cos x)-6=0$ на отрезке $[0; \\pi]$.',
        'Find the solution of $\\sin x\\cos x-6(\\sin x-\\cos x)-6=0$ on the interval $[0, \\pi]$.',
      ),
      '$0$',
      ['$\\frac{\\pi}{2}$', '$\\pi$', '$\\frac{\\pi}{4}$'],
      [
        T(
          "$t=\\sin x-\\cos x$ bo'lsin. $t^2=1-2\\sin x\\cos x$, demak $\\sin x\\cos x=\\frac{1-t^2}{2}$.",
          'Пусть $t=\\sin x-\\cos x$. $t^2=1-2\\sin x\\cos x$, поэтому $\\sin x\\cos x=\\frac{1-t^2}{2}$.',
          'Let $t=\\sin x-\\cos x$. Then $t^2=1-2\\sin x\\cos x$, so $\\sin x\\cos x=\\frac{1-t^2}{2}$.',
        ),
        S('$\\frac{1-t^2}{2}-6t-6=0,\\quad t^2+12t+11=0,\\quad t=-1\\ \\text{;}\\ t=-11$'),
        T(
          "$|t|\\le\\sqrt{2}$, shuning uchun $t=-1$: $\\sin x-\\cos x=-1$, ya'ni $\\sin\\left(x-\\frac{\\pi}{4}\\right)=-\\frac{\\sqrt{2}}{2}$.",
          '$|t|\\le\\sqrt{2}$, поэтому $t=-1$: $\\sin x-\\cos x=-1$, то есть $\\sin\\left(x-\\frac{\\pi}{4}\\right)=-\\frac{\\sqrt{2}}{2}$.',
          '$|t|\\le\\sqrt{2}$, so $t=-1$: $\\sin x-\\cos x=-1$, that is $\\sin\\left(x-\\frac{\\pi}{4}\\right)=-\\frac{\\sqrt{2}}{2}$.',
        ),
        T(
          '$x=2\\pi k$ yoki $x=\\frac{3\\pi}{2}+2\\pi k$. $[0; \\pi]$ da faqat $x=0$.',
          '$x=2\\pi k$ или $x=\\frac{3\\pi}{2}+2\\pi k$. На $[0; \\pi]$ только $x=0$.',
          '$x=2\\pi k$ or $x=\\frac{3\\pi}{2}+2\\pi k$. On $[0, \\pi]$ only $x=0$.',
        ),
      ],
      H(
        T(
          "$\\sin x-\\cos x$ ni yangi o'zgaruvchi deb oling.",
          'Примите $\\sin x-\\cos x$ за новую переменную.',
          'Take $\\sin x-\\cos x$ as a new variable.',
        ),
        T(
          "$(\\sin x-\\cos x)^2=1-2\\sin x\\cos x$ dan ko'paytmani toping; $t$ ning chegaralarini unutmang.",
          'Из $(\\sin x-\\cos x)^2=1-2\\sin x\\cos x$ выразите произведение; помните об ограничениях на $t$.',
          'Express the product from $(\\sin x-\\cos x)^2=1-2\\sin x\\cos x$; remember the bounds for $t$.',
        ),
        S('$t^2+12t+11=0,\\quad |t|\\le\\sqrt{2}$'),
      ),
      `[pi*k/12 for k in ${pyRange(0, 12)} if abs((sin(pi*k/12)*cos(pi*k/12)-6*(sin(pi*k/12)-cos(pi*k/12))-6).evalf())<0.000001][0]`,
      '0',
    ),
  ),
  past(
    37,
    'att-trigonometry',
    3,
    mc(
      T(
        "$\\cos 4x+2\\cos^2 x=1$ tenglamaning $(0; \\pi)$ oraliqdagi ildizlari yig'indisini toping.",
        'Найдите сумму корней уравнения $\\cos 4x+2\\cos^2 x=1$ на интервале $(0; \\pi)$.',
        'Find the sum of the roots of $\\cos 4x+2\\cos^2 x=1$ on the interval $(0, \\pi)$.',
      ),
      '$\\frac{3\\pi}{2}$',
      ['$\\pi$', '$\\frac{4\\pi}{3}$', '$2\\pi$'],
      [
        T(
          '$2\\cos^2 x-1=\\cos 2x$, demak $\\cos 4x+\\cos 2x=0$.',
          '$2\\cos^2 x-1=\\cos 2x$, поэтому $\\cos 4x+\\cos 2x=0$.',
          '$2\\cos^2 x-1=\\cos 2x$, so $\\cos 4x+\\cos 2x=0$.',
        ),
        S('$2\\cos 3x\\cos x=0$'),
        T(
          "$\\cos x=0$: $x=\\frac{\\pi}{2}$. $\\cos 3x=0$: $x=\\frac{\\pi}{6}+\\frac{\\pi k}{3}$, ya'ni $\\frac{\\pi}{6}, \\frac{\\pi}{2}, \\frac{5\\pi}{6}$.",
          '$\\cos x=0$: $x=\\frac{\\pi}{2}$. $\\cos 3x=0$: $x=\\frac{\\pi}{6}+\\frac{\\pi k}{3}$, то есть $\\frac{\\pi}{6}, \\frac{\\pi}{2}, \\frac{5\\pi}{6}$.',
          '$\\cos x=0$: $x=\\frac{\\pi}{2}$. $\\cos 3x=0$: $x=\\frac{\\pi}{6}+\\frac{\\pi k}{3}$, that is $\\frac{\\pi}{6}, \\frac{\\pi}{2}, \\frac{5\\pi}{6}$.',
        ),
        T(
          'Har xil ildizlar uchta: $\\frac{\\pi}{6}+\\frac{\\pi}{2}+\\frac{5\\pi}{6}=\\frac{3\\pi}{2}$.',
          'Различных корней три: $\\frac{\\pi}{6}+\\frac{\\pi}{2}+\\frac{5\\pi}{6}=\\frac{3\\pi}{2}$.',
          'There are three distinct roots: $\\frac{\\pi}{6}+\\frac{\\pi}{2}+\\frac{5\\pi}{6}=\\frac{3\\pi}{2}$.',
        ),
      ],
      H(
        T(
          '$2\\cos^2 x-1$ nimaga teng?',
          'Чему равно $2\\cos^2 x-1$?',
          'What is $2\\cos^2 x-1$ equal to?',
        ),
        T(
          "Kosinuslar yig'indisini ko'paytmaga aylantiring; umumiy ildizni ikki marta sanamang.",
          'Преобразуйте сумму косинусов в произведение; общий корень не считайте дважды.',
          'Turn the sum of cosines into a product; do not count a common root twice.',
        ),
        S('$2\\cos 3x\\cos x=0,\\quad x\\in(0; \\pi)$'),
      ),
      `(lambda t: t[0]+t[1]+t[2])([pi*k/12 for k in ${pyRange(1, 11)} if abs((cos(pi*k/3)+2*cos(pi*k/12)**2-1).evalf())<0.000001])`,
      '3*pi/2',
    ),
  ),
];
