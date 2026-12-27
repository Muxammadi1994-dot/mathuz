/** Attestation, autumn 2025: questions 39–56. */
import type { Figure, FigureItem, Pt } from '../../figure';
import { H, S, T, mcf, mcn, pyRange } from '../../programs/bank-kit';
import { mc } from '../../school/kit';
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
/** Points of the graph y = f(x) on [a; b]. */
const gr = (f: (x: number) => number, a: number, b: number, n = 24): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = a + ((b - a) * i) / n;
    return [Number(x.toFixed(3)), Number(f(x).toFixed(3))];
  });

/** Sum of a list of up to four elements in the checker's syntax. */
const sum4 = (list: string) => `(lambda t: t[0]+t[1]+t[2]+t[3])(${list}+[0,0,0,0])`;

export const autumn2025p3: PastItem[] = [
  past(
    39,
    'att-derivative',
    4,
    mcn(
      T(
        "$y=6-x^2$ parabola va $Ox$ o'qi bilan chegaralangan soha $Oy$ o'qi atrofida aylantirildi. Hosil bo'lgan jismga silindr ichki chizilgan: uning o'qi $Oy$ da, quyi asosi $y=0$ tekislikda, yuqori asosining aylanasi jism sirtida yotadi. Silindrning hajmi eng katta bo'lgandagi balandligini toping.",
        'Область, ограниченную параболой $y=6-x^2$ и осью $Ox$, вращают вокруг оси $Oy$. В полученное тело вписан цилиндр: его ось лежит на $Oy$, нижнее основание — в плоскости $y=0$, окружность верхнего основания лежит на поверхности тела. Найдите высоту цилиндра наибольшего объёма.',
        'The region bounded by the parabola $y=6-x^2$ and the $x$-axis is rotated about the $y$-axis. A cylinder is inscribed in the solid: its axis is the $y$-axis, its lower base lies in the plane $y=0$ and the circle of its upper base lies on the surface. Find the height of the cylinder of greatest volume.',
      ),
      3,
      [2, 4, 5],
      [
        T(
          "Silindr radiusi $x$, balandligi $h=6-x^2$ bo'lsin. Unda $x^2=6-h$, $0<h<6$.",
          'Пусть радиус цилиндра $x$, высота $h=6-x^2$. Тогда $x^2=6-h$, $0<h<6$.',
          'Let the radius be $x$ and the height $h=6-x^2$. Then $x^2=6-h$, $0<h<6$.',
        ),
        T(
          'Hajm: $V(h)=\\pi x^2h=\\pi(6-h)h=\\pi(6h-h^2)$.',
          'Объём: $V(h)=\\pi x^2h=\\pi(6-h)h=\\pi(6h-h^2)$.',
          'Volume: $V(h)=\\pi x^2h=\\pi(6-h)h=\\pi(6h-h^2)$.',
        ),
        T(
          "$V'(h)=\\pi(6-2h)=0$, $h=3$. $h<3$ da $V'>0$, $h>3$ da $V'<0$ — maksimum.",
          "$V'(h)=\\pi(6-2h)=0$, $h=3$. При $h<3$ $V'>0$, при $h>3$ $V'<0$ — максимум.",
          "$V'(h)=\\pi(6-2h)=0$, $h=3$. For $h<3$ we have $V'>0$ and for $h>3$ $V'<0$, so this is a maximum.",
        ),
      ],
      H(
        T(
          "Silindr radiusi va balandligi parabola tenglamasi orqali bog'langan.",
          'Радиус и высота цилиндра связаны уравнением параболы.',
          'The radius and the height of the cylinder are linked by the equation of the parabola.',
        ),
        T(
          'Hajmni faqat balandlik $h$ orqali yozing va hosila oling.',
          'Выразите объём только через высоту $h$ и найдите производную.',
          'Express the volume through the height $h$ only and differentiate.',
        ),
        S("$V(h)=\\pi(6-h)h,\\quad V'(h)=\\pi(6-2h)$"),
      ),
      // through the radius
      '6-max(solve((pi*x**2*(6-x**2)).diff(x),x))**2',
    ),
    {
      figure: fig(
        "y = 6 − x² parabolaning aylanishidan hosil bo'lgan jismga ichki chizilgan silindr",
        'Цилиндр, вписанный в тело вращения параболы y = 6 − x²',
        'Cylinder inscribed in the solid obtained by rotating the parabola y = 6 − x²',
        [
          {
            t: 'poly',
            p: [
              [-1.732, 0],
              [1.732, 0],
              [1.732, 3],
              [-1.732, 3],
            ],
            shade: true,
          },
          { t: 'axes', x: [-3.6, 3.6], y: [-1, 7.2] },
          { t: 'curve', p: gr((x) => 6 - x * x, -2.449, 2.449) },
          { t: 'arc', c: [0, 0], rx: 2.449, ry: 0.55, from: 180, to: 360 },
          { t: 'arc', c: [0, 0], rx: 2.449, ry: 0.55, from: 0, to: 180, dash: true },
          { t: 'arc', c: [0, 3], rx: 1.732, ry: 0.38 },
          { t: 'arc', c: [0, 0], rx: 1.732, ry: 0.38, dash: true },
          tx(0, 6, '6', 'ne'),
          tx(1.75, 4.6, 'y = 6 − x²', 'e'),
          tx(1.732, 1.6, 'h', 'w'),
        ],
        230,
      ),
    },
  ),
  past(
    40,
    'att-integral',
    2,
    mcn(
      T(
        "$f(x)=\\begin{cases}4x+1, & x\\le 1\\\\ 2x-1, & x>1\\end{cases}$ bo'lsa, $\\int_0^3 f(x)dx$ ni hisoblang.",
        'Вычислите $\\int_0^3 f(x)dx$, если $f(x)=\\begin{cases}4x+1, & x\\le 1\\\\ 2x-1, & x>1\\end{cases}$.',
        'Compute $\\int_0^3 f(x)dx$ if $f(x)=\\begin{cases}4x+1, & x\\le 1\\\\ 2x-1, & x>1\\end{cases}$.',
      ),
      9,
      [6, 21, 12],
      [
        T(
          "Funksiya $x=1$ da ifodasini o'zgartiradi, shuning uchun integralni ikkiga bo'lamiz: $\\int_0^3=\\int_0^1+\\int_1^3$.",
          'В точке $x=1$ меняется формула функции, поэтому разбиваем интеграл: $\\int_0^3=\\int_0^1+\\int_1^3$.',
          'The formula changes at $x=1$, so split the integral: $\\int_0^3=\\int_0^1+\\int_1^3$.',
        ),
        S('$\\int_0^1(4x+1)dx=\\left(2x^2+x\\right)\\Big|_0^1=3$'),
        S('$\\int_1^3(2x-1)dx=\\left(x^2-x\\right)\\Big|_1^3=6-0=6$'),
        S('$\\int_0^3 f(x)dx=3+6=9$'),
      ],
      H(
        T(
          "Funksiya qaysi nuqtada boshqa formulaga o'tadi?",
          'В какой точке функция переходит к другой формуле?',
          'At which point does the function switch to another formula?',
        ),
        T(
          "Integralni shu nuqtada ikki qismga bo'ling.",
          'Разбейте интеграл в этой точке на две части.',
          'Split the integral at this point into two parts.',
        ),
        S('$\\int_0^1(4x+1)dx+\\int_1^3(2x-1)dx$'),
      ),
      // trapezoid areas
      '(1+5)*1/Integer(2)+(1+5)*2/Integer(2)',
    ),
  ),
  past(
    41,
    'att-quadrilaterals',
    3,
    mcn(
      T(
        "$ABCD$ parallelogrammning yuzi $32$. $E$ — $AD$ tomonning, $F$ — $CD$ tomonning o'rtasi. $BEF$ uchburchakning yuzini toping.",
        'Площадь параллелограмма $ABCD$ равна $32$. $E$ — середина стороны $AD$, $F$ — середина стороны $CD$. Найдите площадь треугольника $BEF$.',
        'The area of parallelogram $ABCD$ is $32$. $E$ is the midpoint of $AD$ and $F$ is the midpoint of $CD$. Find the area of triangle $BEF$.',
      ),
      12,
      [14, 6, 28],
      [
        T(
          '$ABE$ uchburchak: asosi $\\frac{1}{2}AD$, balandligi parallelogramm balandligi. Yuzi $\\frac{1}{4}\\cdot 32=8$.',
          'Треугольник $ABE$: основание $\\frac{1}{2}AD$, высота — как у параллелограмма. Его площадь $\\frac{1}{4}\\cdot 32=8$.',
          'Triangle $ABE$ has base $\\frac{1}{2}AD$ and the height of the parallelogram, so its area is $\\frac{1}{4}\\cdot 32=8$.',
        ),
        T(
          'Xuddi shunday $S_{BCF}=\\frac{1}{4}\\cdot 32=8$.',
          'Аналогично $S_{BCF}=\\frac{1}{4}\\cdot 32=8$.',
          'In the same way $S_{BCF}=\\frac{1}{4}\\cdot 32=8$.',
        ),
        T(
          "$DEF$ uchburchak $DAC$ ga $\\frac{1}{2}$ koeffitsiyent bilan o'xshash: $S_{DEF}=\\frac{1}{4}\\cdot 16=4$.",
          'Треугольник $DEF$ подобен $DAC$ с коэффициентом $\\frac{1}{2}$: $S_{DEF}=\\frac{1}{4}\\cdot 16=4$.',
          'Triangle $DEF$ is similar to $DAC$ with ratio $\\frac{1}{2}$: $S_{DEF}=\\frac{1}{4}\\cdot 16=4$.',
        ),
        S('$S_{BEF}=32-8-8-4=12$'),
      ],
      H(
        T(
          'Parallelogramm yuzidan ortiqcha uchta uchburchakni ayiring.',
          'Вычтите из площади параллелограмма три лишних треугольника.',
          'Subtract the three extra triangles from the parallelogram.',
        ),
        T(
          '$ABE$, $BCF$ va $DEF$ uchburchaklar parallelogrammning qanday qismini tashkil qiladi?',
          'Какую часть параллелограмма составляют треугольники $ABE$, $BCF$ и $DEF$?',
          'What fraction of the parallelogram is each of the triangles $ABE$, $BCF$ and $DEF$?',
        ),
        S('$S_{BEF}=32\\left(1-\\frac{1}{4}-\\frac{1}{4}-\\frac{1}{8}\\right)$'),
      ),
      // A(0,0), B(2,4), D(8,0): E(4,0), F(9,2)
      'Abs((4-2)*(2-4)-(9-2)*(0-4))/Integer(2)',
    ),
    {
      figure: fig(
        "ABCD parallelogramm, E va F — AD va CD tomonlarning o'rtalari, BEF uchburchak bo'yalgan",
        'Параллелограмм ABCD, E и F — середины сторон AD и CD, треугольник BEF закрашен',
        'Parallelogram ABCD, E and F are the midpoints of AD and CD; triangle BEF is shaded',
        [
          {
            t: 'poly',
            p: [
              [2, 4],
              [4, 0],
              [9, 2],
            ],
            shade: true,
          },
          {
            t: 'poly',
            p: [
              [0, 0],
              [2, 4],
              [10, 4],
              [8, 0],
            ],
          },
          { t: 'tick', a: [0, 0], b: [4, 0], n: 1 },
          { t: 'tick', a: [4, 0], b: [8, 0], n: 1 },
          { t: 'tick', a: [8, 0], b: [9, 2], n: 2 },
          { t: 'tick', a: [9, 2], b: [10, 4], n: 2 },
          tx(0, 0, 'A', 'sw'),
          tx(2, 4, 'B', 'nw'),
          tx(10, 4, 'C', 'ne'),
          tx(8, 0, 'D', 'se'),
          tx(4, 0, 'E', 's'),
          tx(9, 2, 'F', 'e'),
        ],
      ),
    },
  ),
  past(
    42,
    'att-triangles',
    4,
    mcf(
      T(
        "$ABC$ uchburchakda $BD$ — mediana. $BD$ da $E$ nuqta olingan, $BE=3ED$. $AE$ to'g'ri chiziq $BC$ tomonni $F$ nuqtada kesadi. $\\frac{S_{AFC}}{S_{ABC}}$ nisbatni toping.",
        'В треугольнике $ABC$ $BD$ — медиана. На $BD$ взята точка $E$, $BE=3ED$. Прямая $AE$ пересекает сторону $BC$ в точке $F$. Найдите отношение $\\frac{S_{AFC}}{S_{ABC}}$.',
        'In triangle $ABC$, $BD$ is a median. Point $E$ lies on $BD$ with $BE=3ED$. The line $AE$ meets $BC$ at $F$. Find the ratio $\\frac{S_{AFC}}{S_{ABC}}$.',
      ),
      [2, 5],
      [
        [3, 4],
        [1, 6],
        [2, 3],
      ],
      [
        T(
          "$D$ dan $AF$ ga parallel $DK$ o'tkazamiz, $K\\in BC$. $D$ — $AC$ ning o'rtasi, shuning uchun $DK$ — $AFC$ ning o'rta chizig'i va $FK=KC$.",
          'Проведём $DK\\parallel AF$, $K\\in BC$. $D$ — середина $AC$, поэтому $DK$ — средняя линия треугольника $AFC$ и $FK=KC$.',
          'Draw $DK\\parallel AF$ with $K\\in BC$. Since $D$ is the midpoint of $AC$, $DK$ is a midline of triangle $AFC$ and $FK=KC$.',
        ),
        T(
          "$DBK$ burchakda $EF\\parallel DK$, Fales teoremasiga ko'ra $\\frac{BF}{FK}=\\frac{BE}{ED}=3$.",
          'В угле $DBK$ $EF\\parallel DK$, по теореме Фалеса $\\frac{BF}{FK}=\\frac{BE}{ED}=3$.',
          'In angle $DBK$ we have $EF\\parallel DK$, so by Thales $\\frac{BF}{FK}=\\frac{BE}{ED}=3$.',
        ),
        T(
          "$FK=t$ bo'lsa, $BF=3t$, $FC=2t$, $BC=5t$.",
          'Если $FK=t$, то $BF=3t$, $FC=2t$, $BC=5t$.',
          'If $FK=t$, then $BF=3t$, $FC=2t$, $BC=5t$.',
        ),
        T(
          '$AFC$ va $ABC$ uchburchaklarning $A$ uchidan balandligi umumiy: $\\frac{S_{AFC}}{S_{ABC}}=\\frac{FC}{BC}=\\frac{2}{5}$.',
          'У треугольников $AFC$ и $ABC$ общая высота из $A$: $\\frac{S_{AFC}}{S_{ABC}}=\\frac{FC}{BC}=\\frac{2}{5}$.',
          'Triangles $AFC$ and $ABC$ share the height from $A$: $\\frac{S_{AFC}}{S_{ABC}}=\\frac{FC}{BC}=\\frac{2}{5}$.',
        ),
      ],
      H(
        T(
          'Yuzlar nisbati $FC:BC$ nisbatga teng — nega?',
          'Отношение площадей равно $FC:BC$ — почему?',
          'The ratio of the areas equals $FC:BC$ — why?',
        ),
        T(
          "$D$ nuqtadan $AF$ ga parallel to'g'ri chiziq o'tkazib, Fales teoremasini ikki marta qo'llang.",
          'Проведите через $D$ прямую, параллельную $AF$, и дважды примените теорему Фалеса.',
          'Draw the line through $D$ parallel to $AF$ and use the Thales theorem twice.',
        ),
        S('$BF:FK:KC=3:1:1$'),
      ),
      // A(0,0), C(2,0), D(1,0), B(0,1): E = (3/4, 1/4); F on y = x/3 and x/2 + y = 1
      'solve(Eq(x/2+x*Rational(1,4)/Rational(3,4),1),x)[0]/3',
    ),
    {
      figure: fig(
        "ABC uchburchak, BD mediana, E nuqta BD da, AE to'g'ri chiziq BC ni F da kesadi; AFC bo'yalgan",
        'Треугольник ABC, медиана BD, точка E на BD, прямая AE пересекает BC в F; AFC закрашен',
        'Triangle ABC, median BD, point E on BD; line AE meets BC at F; AFC is shaded',
        [
          {
            t: 'poly',
            p: [
              [0, 0],
              [7.2, 2.8],
              [10, 0],
            ],
            shade: true,
          },
          {
            t: 'poly',
            p: [
              [0, 0],
              [3, 7],
              [10, 0],
            ],
          },
          sg([3, 7], [5, 0]),
          { t: 'tick', a: [0, 0], b: [5, 0], n: 1 },
          { t: 'tick', a: [5, 0], b: [10, 0], n: 1 },
          { t: 'dot', at: [4.5, 1.75] },
          tx(0, 0, 'A', 'sw'),
          tx(3, 7, 'B', 'n'),
          tx(10, 0, 'C', 'se'),
          tx(5, 0, 'D', 's'),
          tx(4.5, 1.75, 'E', 'nw'),
          tx(7.2, 2.8, 'F', 'ne'),
        ],
        250,
      ),
    },
  ),
  past(
    43,
    'att-trigonometry',
    4,
    mc(
      T(
        "$64\\cos^7 3x+\\cos 6x=-1$ tenglamaning $\\left[0; \\frac{\\pi}{2}\\right]$ kesmadagi ildizlari yig'indisini toping.",
        'Найдите сумму корней уравнения $64\\cos^7 3x+\\cos 6x=-1$ на отрезке $\\left[0; \\frac{\\pi}{2}\\right]$.',
        'Find the sum of the roots of $64\\cos^7 3x+\\cos 6x=-1$ on the interval $\\left[0, \\frac{\\pi}{2}\\right]$.',
      ),
      '$\\frac{4\\pi}{3}$',
      ['$\\frac{2\\pi}{3}$', '$\\frac{8\\pi}{9}$', '$\\frac{7\\pi}{6}$'],
      [
        T(
          '$1+\\cos 6x=2\\cos^2 3x$, demak $64\\cos^7 3x+2\\cos^2 3x=0$.',
          '$1+\\cos 6x=2\\cos^2 3x$, поэтому $64\\cos^7 3x+2\\cos^2 3x=0$.',
          '$1+\\cos 6x=2\\cos^2 3x$, so $64\\cos^7 3x+2\\cos^2 3x=0$.',
        ),
        T(
          '$2\\cos^2 3x(32\\cos^5 3x+1)=0$: $\\cos 3x=0$ yoki $\\cos 3x=-\\frac{1}{2}$.',
          '$2\\cos^2 3x(32\\cos^5 3x+1)=0$: $\\cos 3x=0$ или $\\cos 3x=-\\frac{1}{2}$.',
          '$2\\cos^2 3x(32\\cos^5 3x+1)=0$: $\\cos 3x=0$ or $\\cos 3x=-\\frac{1}{2}$.',
        ),
        T(
          "$0\\le 3x\\le\\frac{3\\pi}{2}$. $\\cos 3x=0$: $3x=\\frac{\\pi}{2}, \\frac{3\\pi}{2}$, ya'ni $x=\\frac{\\pi}{6}, \\frac{\\pi}{2}$.",
          '$0\\le 3x\\le\\frac{3\\pi}{2}$. $\\cos 3x=0$: $3x=\\frac{\\pi}{2}, \\frac{3\\pi}{2}$, то есть $x=\\frac{\\pi}{6}, \\frac{\\pi}{2}$.',
          '$0\\le 3x\\le\\frac{3\\pi}{2}$. $\\cos 3x=0$: $3x=\\frac{\\pi}{2}, \\frac{3\\pi}{2}$, that is $x=\\frac{\\pi}{6}, \\frac{\\pi}{2}$.',
        ),
        T(
          "$\\cos 3x=-\\frac{1}{2}$: $3x=\\frac{2\\pi}{3}, \\frac{4\\pi}{3}$, ya'ni $x=\\frac{2\\pi}{9}, \\frac{4\\pi}{9}$.",
          '$\\cos 3x=-\\frac{1}{2}$: $3x=\\frac{2\\pi}{3}, \\frac{4\\pi}{3}$, то есть $x=\\frac{2\\pi}{9}, \\frac{4\\pi}{9}$.',
          '$\\cos 3x=-\\frac{1}{2}$: $3x=\\frac{2\\pi}{3}, \\frac{4\\pi}{3}$, that is $x=\\frac{2\\pi}{9}, \\frac{4\\pi}{9}$.',
        ),
        S(
          '$\\frac{\\pi}{6}+\\frac{\\pi}{2}+\\frac{2\\pi}{9}+\\frac{4\\pi}{9}=\\frac{2\\pi}{3}+\\frac{2\\pi}{3}=\\frac{4\\pi}{3}$',
        ),
      ],
      H(
        T(
          "$-1$ ni chap tomonga o'tkazing va $1+\\cos 6x$ ni soddalashtiring.",
          'Перенесите $-1$ влево и упростите $1+\\cos 6x$.',
          'Move $-1$ to the left and simplify $1+\\cos 6x$.',
        ),
        T(
          "Darajani pasaytirish formulasidan so'ng umumiy ko'paytuvchini qavsdan chiqaring.",
          'После формулы понижения степени вынесите общий множитель.',
          'After the half-angle identity take out the common factor.',
        ),
        S('$2\\cos^2 3x(32\\cos^5 3x+1)=0$'),
      ),
      sum4(`[pi*k/18 for k in ${pyRange(0, 9)} if 64*cos(pi*k/6)**7+cos(pi*k/3)+1==0]`),
      '4*pi/3',
    ),
  ),
  past(
    44,
    'att-progressions',
    3,
    mcn(
      T(
        'Hadlari musbat geometrik progressiyada $b_2+b_3+b_4=21$ va $\\frac{1}{b_2}+\\frac{1}{b_3}+\\frac{1}{b_4}=\\frac{7}{12}$. $b_2\\cdot b_3\\cdot b_4$ ni toping.',
        'В геометрической прогрессии с положительными членами $b_2+b_3+b_4=21$ и $\\frac{1}{b_2}+\\frac{1}{b_3}+\\frac{1}{b_4}=\\frac{7}{12}$. Найдите $b_2\\cdot b_3\\cdot b_4$.',
        'In a geometric progression with positive terms $b_2+b_3+b_4=21$ and $\\frac{1}{b_2}+\\frac{1}{b_3}+\\frac{1}{b_4}=\\frac{7}{12}$. Find $b_2\\cdot b_3\\cdot b_4$.',
      ),
      216,
      [125, 343, 252],
      [
        T(
          "O'rta had xossasi: $b_2b_4=b_3^2$. Teskari sonlar yig'indisi: $\\frac{1}{b_2}+\\frac{1}{b_4}=\\frac{b_2+b_4}{b_3^2}$ va $\\frac{1}{b_3}=\\frac{b_3}{b_3^2}$.",
          'Свойство среднего члена: $b_2b_4=b_3^2$. Для обратных величин: $\\frac{1}{b_2}+\\frac{1}{b_4}=\\frac{b_2+b_4}{b_3^2}$ и $\\frac{1}{b_3}=\\frac{b_3}{b_3^2}$.',
          'The middle-term property gives $b_2b_4=b_3^2$. For the reciprocals $\\frac{1}{b_2}+\\frac{1}{b_4}=\\frac{b_2+b_4}{b_3^2}$ and $\\frac{1}{b_3}=\\frac{b_3}{b_3^2}$.',
        ),
        S(
          '$\\frac{b_2+b_3+b_4}{b_3^2}=\\frac{7}{12},\\quad\\frac{21}{b_3^2}=\\frac{7}{12},\\quad b_3^2=36$',
        ),
        T(
          'Hadlar musbat: $b_3=6$. $b_2b_3b_4=b_3^3=216$.',
          'Члены положительны: $b_3=6$. $b_2b_3b_4=b_3^3=216$.',
          'The terms are positive, so $b_3=6$ and $b_2b_3b_4=b_3^3=216$.',
        ),
        T(
          'Tekshirish: $3$, $6$, $12$ sonlari ikkala shartni qanoatlantiradi.',
          'Проверка: числа $3$, $6$, $12$ удовлетворяют обоим условиям.',
          'Check: the numbers $3$, $6$, $12$ satisfy both conditions.',
        ),
      ],
      H(
        T(
          "Uchta ketma-ket had ko'paytmasi o'rta had orqali qanday yoziladi?",
          'Как произведение трёх соседних членов выражается через средний?',
          'How is the product of three consecutive terms written through the middle one?',
        ),
        T(
          "Teskari sonlar yig'indisini $b_3^2$ maxrajga keltiring.",
          'Приведите сумму обратных величин к знаменателю $b_3^2$.',
          'Bring the sum of the reciprocals to the denominator $b_3^2$.',
        ),
        S('$b_3^2=21:\\frac{7}{12},\\quad b_2b_3b_4=b_3^3$'),
      ),
      '(lambda q: (21/(1/q+1+q))**3)(max(solve(Eq((1/q+1+q)**2,21*Rational(7,12)),q)))',
    ),
  ),
  past(
    45,
    'att-quadrilaterals',
    4,
    mcn(
      T(
        '$ABCD$ teng yonli trapetsiyada $BC\\parallel AD$ va $BC:AD=3:5$. $CD$ yon tomonda $E$ nuqta olingan, $CE:ED=1:2$. $ACE$ uchburchakning yuzi $10$. Trapetsiyaning yuzini toping.',
        'В равнобедренной трапеции $ABCD$ $BC\\parallel AD$ и $BC:AD=3:5$. На боковой стороне $CD$ взята точка $E$, $CE:ED=1:2$. Площадь треугольника $ACE$ равна $10$. Найдите площадь трапеции.',
        'In the isosceles trapezoid $ABCD$ we have $BC\\parallel AD$ and $BC:AD=3:5$. Point $E$ lies on the leg $CD$ with $CE:ED=1:2$. The area of triangle $ACE$ is $10$. Find the area of the trapezoid.',
      ),
      48,
      [40, 50, 80],
      [
        T(
          '$ACE$ va $ACD$ uchburchaklarning $A$ uchidan balandligi umumiy: $\\frac{S_{ACE}}{S_{ACD}}=\\frac{CE}{CD}=\\frac{1}{3}$, demak $S_{ACD}=30$.',
          'У треугольников $ACE$ и $ACD$ общая высота из $A$: $\\frac{S_{ACE}}{S_{ACD}}=\\frac{CE}{CD}=\\frac{1}{3}$, значит, $S_{ACD}=30$.',
          'Triangles $ACE$ and $ACD$ share the height from $A$: $\\frac{S_{ACE}}{S_{ACD}}=\\frac{CE}{CD}=\\frac{1}{3}$, so $S_{ACD}=30$.',
        ),
        T(
          '$ABC$ va $ACD$ uchburchaklarning balandliklari trapetsiya balandligiga teng: $\\frac{S_{ABC}}{S_{ACD}}=\\frac{BC}{AD}=\\frac{3}{5}$, $S_{ABC}=18$.',
          'Высоты треугольников $ABC$ и $ACD$ равны высоте трапеции: $\\frac{S_{ABC}}{S_{ACD}}=\\frac{BC}{AD}=\\frac{3}{5}$, $S_{ABC}=18$.',
          'The heights of triangles $ABC$ and $ACD$ equal the height of the trapezoid: $\\frac{S_{ABC}}{S_{ACD}}=\\frac{BC}{AD}=\\frac{3}{5}$, $S_{ABC}=18$.',
        ),
        S('$S_{ABCD}=S_{ABC}+S_{ACD}=18+30=48$'),
      ],
      H(
        T(
          '$AC$ diagonal trapetsiyani ikki uchburchakka ajratadi.',
          'Диагональ $AC$ делит трапецию на два треугольника.',
          'The diagonal $AC$ splits the trapezoid into two triangles.',
        ),
        T(
          'Balandligi umumiy uchburchaklarning yuzlari asoslariga proporsional.',
          'Площади треугольников с общей высотой относятся как их основания.',
          'Areas of triangles with a common height are proportional to their bases.',
        ),
        S('$S_{ACD}=3\\cdot 10,\\quad S_{ABC}=\\frac{3}{5}S_{ACD}$'),
      ),
      // A(0,0), D(5,0), B(1,h), C(4,h), E = C + (D - C)/3
      '(lambda h: 4*h)(solve(Eq((4*(h-h/3)-(4+Rational(1,3))*h)/2,-10),h)[0])',
    ),
    {
      figure: fig(
        "Teng yonli ABCD trapetsiya, AC diagonal, E nuqta CD da; ACE uchburchak bo'yalgan",
        'Равнобедренная трапеция ABCD, диагональ AC, точка E на CD; треугольник ACE закрашен',
        'Isosceles trapezoid ABCD, diagonal AC, point E on CD; triangle ACE is shaded',
        [
          {
            t: 'poly',
            p: [
              [0, 0],
              [8, 5],
              [8.667, 3.333],
            ],
            shade: true,
          },
          {
            t: 'poly',
            p: [
              [0, 0],
              [2, 5],
              [8, 5],
              [10, 0],
            ],
          },
          tx(0, 0, 'A', 'sw'),
          tx(2, 5, 'B', 'nw'),
          tx(8, 5, 'C', 'ne'),
          tx(10, 0, 'D', 'se'),
          tx(8.667, 3.333, 'E', 'e'),
        ],
        250,
      ),
    },
  ),
  past(
    46,
    'att-circles',
    4,
    mc(
      T(
        "Tomoni $4$ bo'lgan muntazam oltiburchakka tashqi aylana chizilgan. Oltiburchak tomonlari ajratgan oltita segment tomonlar bo'yicha ichkariga buklandi. Oltiburchakning segmentlar bilan qoplanmagan qismining yuzini toping.",
        'Около правильного шестиугольника со стороной $4$ описана окружность. Шесть сегментов, отсекаемых сторонами, перегнули по сторонам внутрь. Найдите площадь части шестиугольника, не покрытой сегментами.',
        'A circle is circumscribed about a regular hexagon with side $4$. The six segments cut off by the sides are folded inwards along the sides. Find the area of the part of the hexagon that is not covered by the segments.',
      ),
      '$48\\sqrt{3}-16\\pi$',
      ['$16\\sqrt{3}-8\\pi$', '$36\\sqrt{3}-12\\pi$', '$48\\sqrt{3}-8\\pi$'],
      [
        T(
          'Muntazam oltiburchakda $R=a=4$. Uning yuzi: $6\\cdot\\frac{4^2\\sqrt{3}}{4}=24\\sqrt{3}$.',
          'В правильном шестиугольнике $R=a=4$. Его площадь: $6\\cdot\\frac{4^2\\sqrt{3}}{4}=24\\sqrt{3}$.',
          'In a regular hexagon $R=a=4$. Its area is $6\\cdot\\frac{4^2\\sqrt{3}}{4}=24\\sqrt{3}$.',
        ),
        T(
          'Oltita segment yuzi — doira va oltiburchak yuzlari ayirmasi: $16\\pi-24\\sqrt{3}$.',
          'Площадь шести сегментов — разность площадей круга и шестиугольника: $16\\pi-24\\sqrt{3}$.',
          'The six segments together have the area of the disc minus the hexagon: $16\\pi-24\\sqrt{3}$.',
        ),
        T(
          'Buklangan segmentlar bir-birini qoplamaydi: yoy tomon bilan $30^\\circ$ burchak hosil qiladi, oltiburchak burchagi esa $120^\\circ>30^\\circ+30^\\circ$.',
          'Перегнутые сегменты не перекрываются: дуга образует со стороной угол $30^\\circ$, а угол шестиугольника $120^\\circ>30^\\circ+30^\\circ$.',
          'The folded segments do not overlap: an arc makes $30^\\circ$ with its side, while the angle of the hexagon is $120^\\circ>30^\\circ+30^\\circ$.',
        ),
        S('$S=24\\sqrt{3}-(16\\pi-24\\sqrt{3})=48\\sqrt{3}-16\\pi$'),
      ],
      H(
        T(
          'Oltiburchak yuzidan oltita segment yuzini ayiring.',
          'Вычтите из площади шестиугольника площадь шести сегментов.',
          'Subtract the area of the six segments from the hexagon.',
        ),
        T(
          "Segmentlar yuzlari yig'indisi doira va oltiburchak yuzlari orqali topiladi, $R=a$.",
          'Сумма площадей сегментов находится через круг и шестиугольник, $R=a$.',
          'The total area of the segments follows from the disc and the hexagon, with $R=a$.',
        ),
        S('$S=2S_6-\\pi R^2$'),
      ),
      '6*(4**2*sqrt(3)/4-(pi*4**2/6-4**2*sin(pi/3)/2))',
      '48*sqrt(3)-16*pi',
    ),
    {
      figure: fig(
        "Muntazam oltiburchak, tashqi aylana va ichkariga buklangan yoylar; qoplanmagan qism bo'yalgan",
        'Правильный шестиугольник, описанная окружность и дуги, отражённые внутрь; непокрытая часть закрашена',
        'Regular hexagon, its circumscribed circle and the arcs folded inwards; the uncovered part is shaded',
        [
          {
            t: 'curve',
            p: [0, 1, 2, 3, 4, 5].flatMap((k) =>
              Array.from({ length: 13 }, (_, i): Pt => {
                const u = ((30 + 60 * k) * Math.PI) / 180;
                const v = ((240 + 60 * k - 5 * i) * Math.PI) / 180;
                return [
                  Number((6.9282 * Math.cos(u) + 4 * Math.cos(v)).toFixed(3)),
                  Number((6.9282 * Math.sin(u) + 4 * Math.sin(v)).toFixed(3)),
                ];
              }),
            ),
            shade: true,
          },
          { t: 'circle', c: [0, 0], r: 4, dash: true },
          {
            t: 'poly',
            p: [
              [4, 0],
              [2, 3.464],
              [-2, 3.464],
              [-4, 0],
              [-2, -3.464],
              [2, -3.464],
            ],
          },
          tx(0, 3.35, '4', 's'),
        ],
        220,
      ),
    },
  ),
  past(
    47,
    'att-derivative',
    4,
    mcn(
      T(
        "$y=f(x)$ funksiya grafigiga $(a; b)$ nuqtada o'tkazilgan urinma koordinata o'qlarini $(12; 0)$ va $(0; 12)$ nuqtalarda kesadi. $f^{-1}$ — $f$ ga teskari funksiya va $f'(a)-(f^{-1})'(b)=a-f(a)$. $a$ ni toping.",
        "Касательная к графику $y=f(x)$ в точке $(a; b)$ пересекает оси координат в точках $(12; 0)$ и $(0; 12)$. $f^{-1}$ — функция, обратная к $f$, и $f'(a)-(f^{-1})'(b)=a-f(a)$. Найдите $a$.",
        "The tangent to the graph of $y=f(x)$ at the point $(a, b)$ meets the coordinate axes at $(12, 0)$ and $(0, 12)$. The function $f^{-1}$ is the inverse of $f$, and $f'(a)-(f^{-1})'(b)=a-f(a)$. Find $a$.",
      ),
      6,
      [4, 8, 12],
      [
        T(
          "Urinma tenglamasi: $y=12-x$, uning burchak koeffitsiyenti $f'(a)=-1$.",
          "Уравнение касательной: $y=12-x$, её угловой коэффициент $f'(a)=-1$.",
          "The tangent is $y=12-x$ and its slope is $f'(a)=-1$.",
        ),
        T(
          "Teskari funksiya hosilasi: $(f^{-1})'(b)=\\frac{1}{f'(a)}=-1$.",
          "Производная обратной функции: $(f^{-1})'(b)=\\frac{1}{f'(a)}=-1$.",
          "The derivative of the inverse function is $(f^{-1})'(b)=\\frac{1}{f'(a)}=-1$.",
        ),
        T(
          "Shartning chap tomoni nolga teng, demak $f(a)=a$, ya'ni $b=a$.",
          'Левая часть условия равна нулю, значит, $f(a)=a$, то есть $b=a$.',
          'The left side of the condition is zero, so $f(a)=a$, that is $b=a$.',
        ),
        T(
          '$(a; a)$ nuqta urinmada yotadi: $a=12-a$, $a=6$.',
          'Точка $(a; a)$ лежит на касательной: $a=12-a$, $a=6$.',
          'The point $(a, a)$ lies on the tangent: $a=12-a$, $a=6$.',
        ),
      ],
      H(
        T(
          'Urinmaning burchak koeffitsiyentini ikki nuqta orqali toping.',
          'Найдите угловой коэффициент касательной по двум точкам.',
          'Find the slope of the tangent from the two points.',
        ),
        T(
          "$(f^{-1})'(b)=\\frac{1}{f'(a)}$ formulasidan foydalaning.",
          "Используйте формулу $(f^{-1})'(b)=\\frac{1}{f'(a)}$.",
          "Use the formula $(f^{-1})'(b)=\\frac{1}{f'(a)}$.",
        ),
        S('$f(a)=a,\\quad f(a)=12-a$'),
      ),
      '(lambda k: solve(Eq(k-1/k,a-(12+k*a)),a)[0])(Rational(12-0,0-12))',
    ),
    {
      figure: fig(
        "Kamayuvchi y = f(x) grafigi va (a; b) nuqtadagi urinma; urinma o'qlarni 12 va 12 da kesadi",
        'Убывающий график y = f(x) и касательная в точке (a; b), пересекающая оси в точках 12 и 12',
        'Decreasing graph y = f(x) and its tangent at (a, b) meeting both axes at 12',
        [
          { t: 'axes', x: [-1.5, 16], y: [-1.5, 15] },
          { t: 'curve', p: gr((x) => 36 / x, 2.6, 15) },
          sg([-1, 13], [13, -1]),
          sg([6, 0], [6, 6], { dash: true }),
          sg([0, 6], [6, 6], { dash: true }),
          { t: 'dot', at: [6, 6] },
          tx(6, 0, 'a', 's'),
          tx(0, 6, 'b', 'w'),
          tx(12, 0, '12', 'sw'),
          tx(0, 12, '12', 'sw'),
          tx(3.1, 11.6, 'y = f(x)', 'e'),
        ],
        240,
      ),
    },
  ),
  past(
    48,
    'att-integral',
    3,
    mcn(
      T(
        "$\\int_{-4}^{2}f(x+4)dx+\\int_4^3 f(x-3)dx=12$ bo'lsa, $\\int_0^5 f(x+1)dx$ ni toping.",
        'Найдите $\\int_0^5 f(x+1)dx$, если $\\int_{-4}^{2}f(x+4)dx+\\int_4^3 f(x-3)dx=12$.',
        'Find $\\int_0^5 f(x+1)dx$ if $\\int_{-4}^{2}f(x+4)dx+\\int_4^3 f(x-3)dx=12$.',
      ),
      12,
      [6, 24, 10],
      [
        T(
          '$t=x+4$ almashtirish: $\\int_{-4}^{2}f(x+4)dx=\\int_0^6 f(t)dt$.',
          'Замена $t=x+4$: $\\int_{-4}^{2}f(x+4)dx=\\int_0^6 f(t)dt$.',
          'Substitute $t=x+4$: $\\int_{-4}^{2}f(x+4)dx=\\int_0^6 f(t)dt$.',
        ),
        T(
          '$t=x-3$ almashtirish: $\\int_4^3 f(x-3)dx=\\int_1^0 f(t)dt=-\\int_0^1 f(t)dt$.',
          'Замена $t=x-3$: $\\int_4^3 f(x-3)dx=\\int_1^0 f(t)dt=-\\int_0^1 f(t)dt$.',
          'Substitute $t=x-3$: $\\int_4^3 f(x-3)dx=\\int_1^0 f(t)dt=-\\int_0^1 f(t)dt$.',
        ),
        S('$\\int_0^6 f(t)dt-\\int_0^1 f(t)dt=\\int_1^6 f(t)dt=12$'),
        T(
          '$t=x+1$ almashtirish: $\\int_0^5 f(x+1)dx=\\int_1^6 f(t)dt=12$.',
          'Замена $t=x+1$: $\\int_0^5 f(x+1)dx=\\int_1^6 f(t)dt=12$.',
          'Substitute $t=x+1$: $\\int_0^5 f(x+1)dx=\\int_1^6 f(t)dt=12$.',
        ),
      ],
      H(
        T(
          "Har bir integralda qavs ichini yangi o'zgaruvchi bilan almashtiring.",
          'В каждом интеграле замените выражение в скобках новой переменной.',
          'In each integral replace the bracket by a new variable.',
        ),
        T(
          "Almashtirishda chegaralar ham o'zgaradi; chegaralar o'rni almashsa, ishora o'zgaradi.",
          'При замене меняются и пределы; при перестановке пределов меняется знак.',
          'The limits change too; swapping the limits changes the sign.',
        ),
        S('$\\int_0^6 f(t)dt-\\int_0^1 f(t)dt=\\int_1^6 f(t)dt$'),
      ),
      // test function f = c·x
      '(lambda c: (c*(x+1)).integrate((x,0,5)))(solve(Eq((c*(x+4)).integrate((x,-4,2))+(c*(x-3)).integrate((x,4,3)),12),c)[0])',
    ),
  ),
  past(
    49,
    'att-probability',
    3,
    mcn(
      T(
        "Bekatda ikki yo'nalishdagi avtobuslar bir-biriga bog'liqsiz ravishda to'xtaydi: birinchisi har $7$ minutda, ikkinchisi har $10$ minutda. Bekatga tasodifiy vaqtda kelgan yo'lovchi istalgan avtobusni ko'pi bilan $3$ minut kutishi ehtimolini toping.",
        'На остановке независимо друг от друга останавливаются автобусы двух маршрутов: первый — каждые $7$ минут, второй — каждые $10$ минут. Пассажир приходит в случайный момент. Найдите вероятность того, что он будет ждать любой из автобусов не более $3$ минут.',
        'Buses of two routes stop at a bus stop independently of each other: the first every $7$ minutes, the second every $10$ minutes. A passenger arrives at a random moment. Find the probability that they wait at most $3$ minutes for some bus.',
      ),
      0.6,
      [0.4, 0.7, 0.5],
      [
        T(
          'Qarama-qarshi hodisa: $3$ minut ichida birorta ham avtobus kelmaydi.',
          'Противоположное событие: за $3$ минуты не придёт ни один автобус.',
          'Complementary event: no bus comes within $3$ minutes.',
        ),
        T(
          'Birinchi avtobus uchun bu ehtimol $\\frac{7-3}{7}=\\frac{4}{7}$, ikkinchisi uchun $\\frac{10-3}{10}=\\frac{7}{10}$.',
          'Для первого автобуса эта вероятность $\\frac{7-3}{7}=\\frac{4}{7}$, для второго $\\frac{10-3}{10}=\\frac{7}{10}$.',
          'For the first bus this probability is $\\frac{7-3}{7}=\\frac{4}{7}$, for the second $\\frac{10-3}{10}=\\frac{7}{10}$.',
        ),
        T(
          "Hodisalar bog'liqmas: $P=1-\\frac{4}{7}\\cdot\\frac{7}{10}=1-0.4=0.6$.",
          'События независимы: $P=1-\\frac{4}{7}\\cdot\\frac{7}{10}=1-0.4=0.6$.',
          'The events are independent: $P=1-\\frac{4}{7}\\cdot\\frac{7}{10}=1-0.4=0.6$.',
        ),
      ],
      H(
        T(
          "«Kamida bitta avtobus keladi» o'rniga qarama-qarshi hodisani qarang.",
          'Вместо «придёт хотя бы один автобус» рассмотрите противоположное событие.',
          'Instead of “at least one bus comes” consider the complementary event.',
        ),
        T(
          'Kutish vaqti $[0; 7]$ va $[0; 10]$ da tekis taqsimlangan — geometrik ehtimol.',
          'Время ожидания распределено равномерно на $[0; 7]$ и $[0; 10]$ — геометрическая вероятность.',
          'The waiting times are uniform on $[0, 7]$ and $[0, 10]$ — use geometric probability.',
        ),
        S('$P=1-\\frac{7-3}{7}\\cdot\\frac{10-3}{10}$'),
      ),
      'Rational(3,7)+Rational(3,10)-Rational(3,7)*Rational(3,10)',
    ),
  ),
  past(
    50,
    'att-numbers',
    3,
    mcn(
      T(
        '$a$ va $b$ natural sonlar uchun $\\gcd(a; b)=1$, $\\operatorname{lcm}(a; b)=40$ va $a+\\frac{120}{b}=20$. $a^2+b^2$ ni toping.',
        'Для натуральных чисел $a$ и $b$ верно: $\\gcd(a; b)=1$, $\\operatorname{lcm}(a; b)=40$ и $a+\\frac{120}{b}=20$. Найдите $a^2+b^2$.',
        'Natural numbers $a$ and $b$ satisfy $\\gcd(a, b)=1$, $\\operatorname{lcm}(a, b)=40$ and $a+\\frac{120}{b}=20$. Find $a^2+b^2$.',
      ),
      89,
      [116, 164, 104],
      [
        S('$ab=\\gcd(a; b)\\cdot\\operatorname{lcm}(a; b)=40$'),
        T(
          'Demak $\\frac{120}{b}=\\frac{3ab}{b}=3a$.',
          'Значит, $\\frac{120}{b}=\\frac{3ab}{b}=3a$.',
          'Hence $\\frac{120}{b}=\\frac{3ab}{b}=3a$.',
        ),
        S('$a+3a=20,\\quad a=5,\\quad b=40:5=8$'),
        T(
          "$5$ va $8$ o'zaro tub — shart bajariladi. $a^2+b^2=25+64=89$.",
          '$5$ и $8$ взаимно просты — условие выполнено. $a^2+b^2=25+64=89$.',
          '$5$ and $8$ are coprime, so the condition holds. $a^2+b^2=25+64=89$.',
        ),
      ],
      H(
        T(
          "EKUB va EKUK ko'paytmasi sonlar ko'paytmasiga teng.",
          'Произведение НОД и НОК равно произведению чисел.',
          'The product of the greatest common divisor and the least common multiple equals the product of the numbers.',
        ),
        T(
          '$120$ ni $ab$ orqali yozing.',
          'Выразите $120$ через $ab$.',
          'Write $120$ through $ab$.',
        ),
        S('$\\frac{120}{b}=3a,\\quad 4a=20$'),
      ),
      '[a**2+(40/Integer(a))**2 for a in [1,5,8,40] if a+120*a/Integer(40)==20][0]',
    ),
  ),
  past(
    51,
    'att-binomial',
    3,
    mcn(
      T(
        "$(2x^2-y+z)^{10}$ yoyilmasida o'xshash hadlar ixchamlangach, $k\\cdot x^6\\cdot y^n\\cdot z^m$ ($n, m\\in\\mathbb{N}$, $k\\ne 0$) ko'rinishidagi nechta had bor?",
        'Сколько членов вида $k\\cdot x^6\\cdot y^n\\cdot z^m$ ($n, m\\in\\mathbb{N}$, $k\\ne 0$) содержит разложение $(2x^2-y+z)^{10}$ после приведения подобных?',
        'After collecting like terms, how many terms of the form $k\\cdot x^6\\cdot y^n\\cdot z^m$ ($n, m\\in\\mathbb{N}$, $k\\ne 0$) does the expansion of $(2x^2-y+z)^{10}$ contain?',
      ),
      6,
      [7, 8, 5],
      [
        T(
          '$x^6=(x^2)^3$, demak $10$ ta qavsning $3$ tasidan $2x^2$, qolgan $7$ tasidan $-y$ yoki $z$ olinadi.',
          '$x^6=(x^2)^3$, значит, из $10$ скобок в $3$ берём $2x^2$, а в остальных $7$ — $-y$ или $z$.',
          '$x^6=(x^2)^3$, so $2x^2$ is taken from $3$ of the $10$ brackets and $-y$ or $z$ from the other $7$.',
        ),
        T(
          'Shuning uchun $n+m=7$, bunda $n\\ge 1$ va $m\\ge 1$.',
          'Поэтому $n+m=7$, причём $n\\ge 1$ и $m\\ge 1$.',
          'Therefore $n+m=7$ with $n\\ge 1$ and $m\\ge 1$.',
        ),
        T(
          '$n=1, 2, 3, 4, 5, 6$ — har biriga bitta $m$ mos keladi, koeffitsiyentlar noldan farqli. Jami $6$ ta had.',
          '$n=1, 2, 3, 4, 5, 6$ — каждому соответствует одно $m$, коэффициенты не равны нулю. Всего $6$ членов.',
          '$n=1, 2, 3, 4, 5, 6$ — each gives one $m$, and the coefficients are non-zero. There are $6$ terms.',
        ),
      ],
      H(
        T(
          "$x^6$ hosil bo'lishi uchun $2x^2$ nechta qavsdan olinadi?",
          'Из скольких скобок надо взять $2x^2$, чтобы получить $x^6$?',
          'From how many brackets must $2x^2$ be taken to get $x^6$?',
        ),
        T(
          "$\\mathbb{N}$ da nol yo'q: $n$ va $m$ kamida $1$.",
          'В $\\mathbb{N}$ нет нуля: $n$ и $m$ не меньше $1$.',
          '$\\mathbb{N}$ does not contain zero: $n$ and $m$ are at least $1$.',
        ),
        S('$n+m=7,\\quad n\\ge 1,\\ m\\ge 1$'),
      ),
      `[1 for n in ${pyRange(1, 10)} for m in ${pyRange(1, 10)} if 2*(10-n-m)==6].count(1)`,
    ),
  ),
  past(
    52,
    'att-combinatorics',
    3,
    mcn(
      T(
        "Stol atrofida $4$ ta stul bor: ikki yonida ikkitadan, ular bir-biriga qarama-qarshi. $8$ nafar o'quvchidan $4$ nafari shu stullarga o'tiradi. Sarvar va Malika ikkalasi ham o'tirishi va faqat diagonal bo'yicha joylashishi kerak. Buni nechta usulda bajarish mumkin?",
        'У стола $4$ стула: по два с двух сторон, друг напротив друга. Из $8$ учеников $4$ садятся на эти стулья. Сарвар и Малика должны сесть оба и только по диагонали друг от друга. Сколькими способами это можно сделать?',
        'A table has $4$ chairs, two on each of two opposite sides, facing each other. Four of $8$ pupils sit on these chairs. Sarvar and Malika must both be seated, and only diagonally from each other. In how many ways can this be done?',
      ),
      120,
      [60, 240, 180],
      [
        T(
          "Sarvar $4$ ta stuldan istalganiga o'tiradi, Malikaga unga diagonal bo'lgan bitta stul qoladi: $4\\cdot 1=4$ usul.",
          'Сарвар садится на любой из $4$ стульев, Малике остаётся один стул по диагонали: $4\\cdot 1=4$ способа.',
          'Sarvar takes any of the $4$ chairs and Malika has exactly one chair diagonal to it: $4\\cdot 1=4$ ways.',
        ),
        T(
          "Qolgan $2$ ta stulga $6$ o'quvchidan ikkitasi o'tiradi, tartib muhim: $A_6^2=6\\cdot 5=30$.",
          'На оставшиеся $2$ стула садятся двое из $6$ учеников, порядок важен: $A_6^2=6\\cdot 5=30$.',
          'Two of the other $6$ pupils take the remaining $2$ chairs and the order matters: $A_6^2=6\\cdot 5=30$.',
        ),
        T(
          "Ko'paytirish qoidasi: $4\\cdot 30=120$.",
          'Правило умножения: $4\\cdot 30=120$.',
          'By the multiplication rule $4\\cdot 30=120$.',
        ),
      ],
      H(
        T(
          "Avval shart qo'yilgan ikki o'quvchini joylashtiring.",
          'Сначала посадите двух учеников, для которых есть условие.',
          'First seat the two pupils who have a condition.',
        ),
        T(
          "Qolgan ikki stulga boshqa $6$ o'quvchidan tanlang; stullar har xil.",
          'На два оставшихся стула выбирайте из других $6$ учеников; стулья различны.',
          'Choose from the other $6$ pupils for the two remaining chairs; the chairs differ.',
        ),
        S('$4\\cdot A_6^2$'),
      ),
      // two diagonals, two orders
      '2*2*6*5',
    ),
    {
      figure: fig(
        "Stol va uning ikki yonida ikkitadan to'rtta stul",
        'Стол и четыре стула, по два с двух сторон',
        'A table with four chairs, two on each of two opposite sides',
        [
          {
            t: 'poly',
            p: [
              [0, 0],
              [5, 0],
              [5, 2.6],
              [0, 2.6],
            ],
          },
          ...[1.2, 3.8].flatMap((x): FigureItem[] => [
            {
              t: 'poly',
              p: [
                [x - 0.5, 2.9],
                [x + 0.5, 2.9],
                [x + 0.5, 3.6],
                [x - 0.5, 3.6],
              ],
            },
            {
              t: 'poly',
              p: [
                [x - 0.5, -0.3],
                [x + 0.5, -0.3],
                [x + 0.5, -1],
                [x - 0.5, -1],
              ],
            },
          ]),
        ],
        200,
      ),
    },
  ),
  past(
    53,
    'att-progressions',
    4,
    mcn(
      T(
        "O'suvchi geometrik progressiyada $b_7+b_{13}=13(b_7+b_9)$ va dastlabki $10$ ta hadining yig'indisi $1023$. $b_8$ ni toping.",
        'В возрастающей геометрической прогрессии $b_7+b_{13}=13(b_7+b_9)$, а сумма первых $10$ членов равна $1023$. Найдите $b_8$.',
        'In an increasing geometric progression $b_7+b_{13}=13(b_7+b_9)$ and the sum of the first $10$ terms is $1023$. Find $b_8$.',
      ),
      128,
      [64, 256, 512],
      [
        T(
          "$b_7$ ga bo'lamiz: $1+q^6=13(1+q^2)$.",
          'Делим на $b_7$: $1+q^6=13(1+q^2)$.',
          'Divide by $b_7$: $1+q^6=13(1+q^2)$.',
        ),
        T(
          '$1+q^6=(1+q^2)(1-q^2+q^4)$, demak $q^4-q^2-12=0$, $q^2=4$ ($q^2=-3$ mumkin emas).',
          '$1+q^6=(1+q^2)(1-q^2+q^4)$, поэтому $q^4-q^2-12=0$, $q^2=4$ ($q^2=-3$ невозможно).',
          '$1+q^6=(1+q^2)(1-q^2+q^4)$, so $q^4-q^2-12=0$ and $q^2=4$ ($q^2=-3$ is impossible).',
        ),
        T(
          "Progressiya o'suvchi, demak $q=2$. $S_{10}=b_1(2^{10}-1)=1023b_1=1023$, $b_1=1$.",
          'Прогрессия возрастающая, значит, $q=2$. $S_{10}=b_1(2^{10}-1)=1023b_1=1023$, $b_1=1$.',
          'The progression is increasing, so $q=2$. $S_{10}=b_1(2^{10}-1)=1023b_1=1023$, $b_1=1$.',
        ),
        S('$b_8=b_1q^7=2^7=128$'),
      ],
      H(
        T(
          'Hamma hadlarni $b_7$ va $q$ orqali yozing.',
          'Выразите все члены через $b_7$ и $q$.',
          'Write all the terms through $b_7$ and $q$.',
        ),
        T(
          "$1+q^6$ ni kublar yig'indisi sifatida ko'paytuvchilarga ajrating.",
          'Разложите $1+q^6$ как сумму кубов.',
          'Factor $1+q^6$ as a sum of cubes.',
        ),
        S('$q^4-q^2+1=13,\\quad b_1\\cdot\\frac{q^{10}-1}{q-1}=1023$'),
      ),
      '(lambda q: 1023*(q-1)/(q**10-1)*q**7)([v for v in solve(q**4-q**2-12,q) if v.is_real and v>1][0])',
    ),
  ),
  past(
    54,
    'att-numbers',
    3,
    mcn(
      T(
        "$a$ va $b$ natural sonlar uchun $\\gcd(a; b)=b$ va $a+b=125$. $b$ ning qabul qilishi mumkin bo'lgan barcha qiymatlari yig'indisini toping.",
        'Для натуральных чисел $a$ и $b$ верно $\\gcd(a; b)=b$ и $a+b=125$. Найдите сумму всех возможных значений $b$.',
        'Natural numbers $a$ and $b$ satisfy $\\gcd(a, b)=b$ and $a+b=125$. Find the sum of all possible values of $b$.',
      ),
      31,
      [30, 26, 156],
      [
        T(
          "$\\gcd(a; b)=b$ bo'lsa, $a$ son $b$ ga bo'linadi: $a=kb$, $k\\in\\mathbb{N}$.",
          'Если $\\gcd(a; b)=b$, то $a$ делится на $b$: $a=kb$, $k\\in\\mathbb{N}$.',
          'If $\\gcd(a, b)=b$, then $a$ is divisible by $b$: $a=kb$, $k\\in\\mathbb{N}$.',
        ),
        T(
          "$b(k+1)=125=5^3$, bunda $k+1\\ge 2$. Demak $b$ — $125$ ning o'zidan kichik bo'luvchisi.",
          '$b(k+1)=125=5^3$, где $k+1\\ge 2$. Значит, $b$ — делитель $125$, меньший самого числа.',
          '$b(k+1)=125=5^3$ with $k+1\\ge 2$. So $b$ is a divisor of $125$ smaller than $125$.',
        ),
        T(
          "$b=1, 5, 25$. Yig'indi: $1+5+25=31$.",
          '$b=1, 5, 25$. Сумма: $1+5+25=31$.',
          '$b=1, 5, 25$. The sum is $1+5+25=31$.',
        ),
      ],
      H(
        T(
          "Ikki sonning eng katta umumiy bo'luvchisi ulardan biriga teng. Bu nimani anglatadi?",
          'Наибольший общий делитель равен одному из чисел. Что это значит?',
          'The greatest common divisor equals one of the numbers. What does it mean?',
        ),
        T(
          "$a=kb$ ni ikkinchi shartga qo'ying.",
          'Подставьте $a=kb$ во второе условие.',
          'Substitute $a=kb$ in the second condition.',
        ),
        S('$b(k+1)=5^3,\\quad k\\ge 1$'),
      ),
      sum4(`[b for b in ${pyRange(1, 62)} if Integer(125-b).gcd(b)==b]`),
    ),
  ),
  past(
    55,
    'att-numbers',
    3,
    mcn(
      T(
        "$a$ va $b$ natural sonlar uchun $\\operatorname{lcm}(a; b)=b$ va $a+b=125$. $b$ ning qabul qilishi mumkin bo'lgan barcha qiymatlari yig'indisini toping.",
        'Для натуральных чисел $a$ и $b$ верно $\\operatorname{lcm}(a; b)=b$ и $a+b=125$. Найдите сумму всех возможных значений $b$.',
        'Natural numbers $a$ and $b$ satisfy $\\operatorname{lcm}(a, b)=b$ and $a+b=125$. Find the sum of all possible values of $b$.',
      ),
      344,
      [220, 244, 224],
      [
        T(
          "$\\operatorname{lcm}(a; b)=b$ bo'lsa, $b$ son $a$ ga bo'linadi: $b=ka$, $k\\in\\mathbb{N}$.",
          'Если $\\operatorname{lcm}(a; b)=b$, то $b$ делится на $a$: $b=ka$, $k\\in\\mathbb{N}$.',
          'If $\\operatorname{lcm}(a, b)=b$, then $b$ is divisible by $a$: $b=ka$, $k\\in\\mathbb{N}$.',
        ),
        T(
          '$a(k+1)=125=5^3$, $k+1\\ge 2$, demak $a=1, 5, 25$.',
          '$a(k+1)=125=5^3$, $k+1\\ge 2$, поэтому $a=1, 5, 25$.',
          '$a(k+1)=125=5^3$ with $k+1\\ge 2$, so $a=1, 5, 25$.',
        ),
        T(
          "Mos ravishda $b=124, 120, 100$. Yig'indi: $124+120+100=344$.",
          'Соответственно $b=124, 120, 100$. Сумма: $124+120+100=344$.',
          'Correspondingly $b=124, 120, 100$. The sum is $124+120+100=344$.',
        ),
      ],
      H(
        T(
          'Eng kichik umumiy karrali sonlardan biriga teng. Bu nimani anglatadi?',
          'Наименьшее общее кратное равно одному из чисел. Что это значит?',
          'The least common multiple equals one of the numbers. What does it mean?',
        ),
        T(
          "$b=ka$ ni ikkinchi shartga qo'yib, avval $a$ ni toping.",
          'Подставьте $b=ka$ во второе условие и сначала найдите $a$.',
          'Substitute $b=ka$ in the second condition and find $a$ first.',
        ),
        S('$a(k+1)=5^3,\\quad b=125-a$'),
      ),
      sum4(`[125-a for a in ${pyRange(1, 62)} if a*(125-a)/Integer(a).gcd(125-a)==125-a]`),
    ),
  ),
  past(
    56,
    'att-trigonometry',
    4,
    mc(
      T(
        "$4\\cos 3x\\cos x+2\\cos 2x=4$ tenglamaning $[-\\pi; \\pi]$ kesmadagi barcha ildizlari yig'indisini toping.",
        'Найдите сумму всех корней уравнения $4\\cos 3x\\cos x+2\\cos 2x=4$ на отрезке $[-\\pi; \\pi]$.',
        'Find the sum of all roots of $4\\cos 3x\\cos x+2\\cos 2x=4$ on the interval $[-\\pi, \\pi]$.',
      ),
      '$0$',
      ['$\\pi$', '$2\\pi$', '$\\frac{\\pi}{2}$'],
      [
        S('$4\\cos 3x\\cos x=2(\\cos 4x+\\cos 2x)$'),
        T(
          "Tenglama: $2\\cos 4x+4\\cos 2x=4$, ya'ni $\\cos 4x+2\\cos 2x-2=0$. $c=\\cos 2x$ desak, $2c^2+2c-3=0$.",
          'Уравнение: $2\\cos 4x+4\\cos 2x=4$, то есть $\\cos 4x+2\\cos 2x-2=0$. При $c=\\cos 2x$: $2c^2+2c-3=0$.',
          'The equation becomes $2\\cos 4x+4\\cos 2x=4$, that is $\\cos 4x+2\\cos 2x-2=0$. With $c=\\cos 2x$: $2c^2+2c-3=0$.',
        ),
        T(
          "$c=\\frac{-1\\pm\\sqrt{7}}{2}$; $|c|\\le 1$ dan $c=\\frac{\\sqrt{7}-1}{2}$. Demak ildizlar bor: kesmada ular to'rtta.",
          '$c=\\frac{-1\\pm\\sqrt{7}}{2}$; из $|c|\\le 1$ получаем $c=\\frac{\\sqrt{7}-1}{2}$. Значит, корни есть: на отрезке их четыре.',
          '$c=\\frac{-1\\pm\\sqrt{7}}{2}$; since $|c|\\le 1$, $c=\\frac{\\sqrt{7}-1}{2}$. So roots exist: there are four of them on the interval.',
        ),
        T(
          "Tenglamada faqat kosinuslar qatnashadi: $x$ ildiz bo'lsa, $-x$ ham ildiz. Kesma nolga nisbatan simmetrik, shuning uchun yig'indi $0$.",
          'В уравнение входят только косинусы: если $x$ — корень, то и $-x$ — корень. Отрезок симметричен относительно нуля, поэтому сумма равна $0$.',
          'Only cosines occur in the equation: if $x$ is a root, so is $-x$. The interval is symmetric about zero, so the sum is $0$.',
        ),
      ],
      H(
        T(
          "$x$ ni $-x$ ga almashtirsangiz, tenglama o'zgaradimi?",
          'Изменится ли уравнение, если заменить $x$ на $-x$?',
          'Does the equation change if $x$ is replaced by $-x$?',
        ),
        T(
          "Ko'paytmani yig'indiga aylantirib, ildizlar mavjudligini tekshiring.",
          'Преобразуйте произведение в сумму и проверьте, что корни существуют.',
          'Turn the product into a sum and check that roots exist.',
        ),
        S('$2\\cos^2 2x+2\\cos 2x-3=0,\\quad f(-x)=f(x)$'),
      ),
      // sign changes on a grid with step 0.2
      `(lambda g: ${sum4(`[k+Rational(1,2) for k in ${pyRange(-15, 14)} if g(k)*g(k+1)<0]`)})(lambda k: (4*cos(3*k/5.)*cos(k/5.)+2*cos(2*k/5.)-4))`,
      '0',
    ),
  ),
];
