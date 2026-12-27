/** Attestation, spring 2026 (27–29 April, retakes in May): questions 41–57. */
import type { Figure, FigureItem, Pt } from '../../figure';
import { H, S, T, mcf, mcn } from '../../programs/bank-kit';
import type { Localized } from '../../schema';
import { mc } from '../../school/kit';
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
const right = (v: Pt, a: Pt, b: Pt): FigureItem => ({ t: 'right', v, a, b });
const fig = (uz: string, ru: string, en: string, items: FigureItem[], w?: number): Figure => ({
  alt: { uz, ru, en },
  items,
  ...(w ? { w } : {}),
});
const r3 = (v: number) => Math.round(v * 1000) / 1000;
/** graph of f on [a; b] */
const graph = (f: (x: number) => number, a: number, b: number, n = 40): Pt[] =>
  Array.from({ length: n + 1 }, (_, i): Pt => {
    const x = a + ((b - a) * i) / n;
    return [r3(x), r3(f(x))];
  });
/** slanted a × b grid with its left vertex at p */
const slant = (p: Pt, a: number, b: number): FigureItem[] => {
  const at = (i: number, j: number): Pt => [r3(p[0] + 0.8 * (i + j)), r3(p[1] + 0.6 * (j - i))];
  return [
    ...Array.from({ length: a + 1 }, (_, i) => sg(at(i, 0), at(i, b))),
    ...Array.from({ length: b + 1 }, (_, j) => sg(at(0, j), at(a, j))),
  ];
};

export const spring2026c: PastItem[] = [
  past(
    41,
    'att-triangles',
    3,
    mcn(
      T(
        '$ABC$ uchburchakning $AB$ tomonida $D$, $AC$ tomonida $E$ nuqta olingan: $AD=6$, $BD=4$, $AE=4$, $EC=8$, $DE=4\\sqrt{2}$. $BC$ asosni toping.',
        'На сторонах $AB$ и $AC$ треугольника $ABC$ взяты точки $D$ и $E$: $AD=6$, $BD=4$, $AE=4$, $EC=8$, $DE=4\\sqrt{2}$. Найдите основание $BC$.',
        'Points $D$ and $E$ lie on sides $AB$ and $AC$ of triangle $ABC$: $AD=6$, $BD=4$, $AE=4$, $EC=8$, $DE=4\\sqrt{2}$. Find the base $BC$.',
      ),
      12,
      [9, 10, 14],
      [
        T(
          '$ADE$ uchburchakda kosinuslar teoremasi: $32=36+16-2\\cdot 6\\cdot 4\\cos A$, $\\cos A=\\frac{20}{48}=\\frac{5}{12}$.',
          'Теорема косинусов в треугольнике $ADE$: $32=36+16-2\\cdot 6\\cdot 4\\cos A$, $\\cos A=\\frac{20}{48}=\\frac{5}{12}$.',
          'Law of cosines in triangle $ADE$: $32=36+16-2\\cdot 6\\cdot 4\\cos A$, $\\cos A=\\frac{20}{48}=\\frac{5}{12}$.',
        ),
        T(
          '$ABC$ uchburchakda $AB=10$, $AC=12$: $BC^2=100+144-2\\cdot 10\\cdot 12\\cdot\\frac{5}{12}=144$.',
          'В треугольнике $ABC$ $AB=10$, $AC=12$: $BC^2=100+144-2\\cdot 10\\cdot 12\\cdot\\frac{5}{12}=144$.',
          'In triangle $ABC$ $AB=10$, $AC=12$: $BC^2=100+144-2\\cdot 10\\cdot 12\\cdot\\frac{5}{12}=144$.',
        ),
        S('$BC=12$'),
      ],
      H(
        T(
          '$A$ burchak ikkala uchburchak uchun umumiy.',
          'Угол $A$ — общий для двух треугольников.',
          'Angle $A$ is common to both triangles.',
        ),
        T(
          "Kosinuslar teoremasini ikki marta qo'llang.",
          'Примените теорему косинусов дважды.',
          'Apply the law of cosines twice.',
        ),
        S('$\\cos A=\\frac{5}{12},\\quad BC^2=10^2+12^2-2\\cdot 10\\cdot 12\\cos A$'),
      ),
      // coordinates: A(0;0), C(12;0), D from AD = 6 and DE = 4*sqrt(2)
      '(lambda t: sqrt((10*t/6 - 12)**2 + (10/Integer(6))**2*(36 - t**2)))(solve(Eq((x - 4)**2 + 36 - x**2, 32), x)[0])',
    ),
    {
      figure: fig(
        'ABC uchburchak, D nuqta AB da, E nuqta AC da: AD = 6, BD = 4, AE = 4, EC = 8, DE = 4√2',
        'Треугольник ABC, D на AB, E на AC: AD = 6, BD = 4, AE = 4, EC = 8, DE = 4√2',
        'Triangle ABC with D on AB and E on AC: AD = 6, BD = 4, AE = 4, EC = 8, DE = 4√2',
        [
          poly([
            [4.167, 9.091],
            [0, 0],
            [12, 0],
          ]),
          sg([1.667, 3.636], [6.778, 6.061]),
          tx(4.167, 9.091, 'A', 'n'),
          tx(0, 0, 'B', 'sw'),
          tx(12, 0, 'C', 'se'),
          tx(1.667, 3.636, 'D', 'w'),
          tx(6.778, 6.061, 'E', 'ne'),
          tx(2.917, 6.364, '6', 'nw'),
          tx(0.833, 1.818, '4', 'nw'),
          tx(5.472, 7.576, '4', 'ne'),
          tx(9.389, 3.03, '8', 'ne'),
          tx(4.3, 4.84, '4√2', 's'),
        ],
        250,
      ),
    },
  ),
  past(
    42,
    'att-integral',
    3,
    mcf(
      T(
        'Uzluksiz $f(x)=\\begin{cases}-2x+a,&x<2\\\\x+b,&x\\ge 2\\end{cases}$ funksiya uchun $\\int\\limits_0^4f(x)dx=0$. $a\\cdot b$ ni toping.',
        'Для непрерывной функции $f(x)=\\begin{cases}-2x+a,&x<2\\\\x+b,&x\\ge 2\\end{cases}$ верно $\\int\\limits_0^4f(x)dx=0$. Найдите $a\\cdot b$.',
        'The continuous function $f(x)=\\begin{cases}-2x+a,&x<2\\\\x+b,&x\\ge 2\\end{cases}$ satisfies $\\int\\limits_0^4f(x)dx=0$. Find $a\\cdot b$.',
      ),
      [-35, 4],
      [
        [-33, 4],
        [-27, 4],
        [-23, 4],
      ],
      [
        T(
          'Uzluksizlik $x=2$ da: $-4+a=2+b$, $a=b+6$.',
          'Непрерывность при $x=2$: $-4+a=2+b$, $a=b+6$.',
          'Continuity at $x=2$: $-4+a=2+b$, so $a=b+6$.',
        ),
        S(
          '$\\int\\limits_0^2(-2x+a)dx+\\int\\limits_2^4(x+b)dx=(-4+2a)+(6+2b)=0\\Rightarrow a+b=-1$',
        ),
        S('$b+6+b=-1\\Rightarrow b=-\\frac{7}{2},\\ a=\\frac{5}{2}$'),
        S('$a\\cdot b=-\\frac{35}{4}$'),
      ],
      H(
        T(
          'Ikki shart bor: uzluksizlik va integral.',
          'Есть два условия: непрерывность и интеграл.',
          'There are two conditions: continuity and the integral.',
        ),
        T(
          "Integralni $x=2$ nuqtada ikkiga bo'ling.",
          'Разбейте интеграл в точке $x=2$.',
          'Split the integral at $x=2$.',
        ),
        S('$a-b=6,\\quad a+b=-1$'),
      ),
      '(lambda s: s[a]*s[b])(solve([Eq(-4 + a, 2 + b), Eq((a - 2*x).integrate((x, 0, 2)) + (x + b).integrate((x, 2, 4)), 0)], [a, b]))',
    ),
  ),
  past(
    43,
    'att-polyhedra',
    3,
    mcn(
      T(
        "Uchburchakli piramida asosining tomonlari $13$, $14$ va $15$; barcha yon yoqlari asos tekisligi bilan $60^\\circ$ burchak hosil qiladi. Piramidaning to'la sirtini toping.",
        'Стороны основания треугольной пирамиды $13$, $14$ и $15$; все боковые грани образуют с плоскостью основания угол $60^\\circ$. Найдите полную поверхность пирамиды.',
        'The sides of the base of a triangular pyramid are $13$, $14$ and $15$; all lateral faces make an angle of $60^\\circ$ with the base. Find the total surface area of the pyramid.',
      ),
      252,
      [168, 210, 294],
      [
        T(
          'Geron formulasi: $p=21$, $S=\\sqrt{21\\cdot 8\\cdot 7\\cdot 6}=84$.',
          'По формуле Герона $p=21$, $S=\\sqrt{21\\cdot 8\\cdot 7\\cdot 6}=84$.',
          "By Heron's formula $p=21$, $S=\\sqrt{21\\cdot 8\\cdot 7\\cdot 6}=84$.",
        ),
        T(
          'Asos — yon yoqlarning proyeksiyasi: $S_{yon}=\\frac{S}{\\cos 60^\\circ}=\\frac{84}{\\frac{1}{2}}=168$.',
          'Основание — проекция боковых граней: $S_{b}=\\frac{S}{\\cos 60^\\circ}=\\frac{84}{\\frac{1}{2}}=168$.',
          'The base is the projection of the lateral faces: $S_{lat}=\\frac{S}{\\cos 60^\\circ}=\\frac{84}{\\frac{1}{2}}=168$.',
        ),
        S('$168+84=252$'),
      ],
      H(
        T(
          'Yon yoqlarning asosdagi proyeksiyalari butun asosni qoplaydi.',
          'Проекции боковых граней покрывают всё основание.',
          'The projections of the lateral faces cover the whole base.',
        ),
        T(
          'Asos yuzini Geron formulasi bilan toping.',
          'Найдите площадь основания по формуле Герона.',
          "Find the base area by Heron's formula.",
        ),
        S('$84+\\frac{84}{\\cos 60^\\circ}$'),
      ),
      // slant heights 2r, r = S/p
      '(lambda q: q + (13 + 14 + 15)*(q/21/cos(pi/3))/2)(sqrt(21*(21 - 13)*(21 - 14)*(21 - 15)))',
    ),
  ),
  past(
    44,
    'att-integral',
    4,
    mc(
      T(
        "Birinchi chorakda $y=4-x^2$, $y=3x$ va $x=0$ chiziqlar bilan chegaralangan soha $Oy$ o'qi atrofida aylantirildi. Hosil bo'lgan jismning hajmini toping.",
        'Область в первой четверти, ограниченную линиями $y=4-x^2$, $y=3x$ и $x=0$, вращают вокруг оси $Oy$. Найдите объём полученного тела.',
        'The region in the first quadrant bounded by $y=4-x^2$, $y=3x$ and $x=0$ is rotated about the $y$-axis. Find the volume of the solid.',
      ),
      '$\\frac{3\\pi}{2}$',
      ['$\\frac{\\pi}{2}$', '$\\pi$', '$\\frac{5\\pi}{2}$'],
      [
        T(
          'Kesishish nuqtasi: $4-x^2=3x$, $x^2+3x-4=0$, $x=1$, $y=3$.',
          'Точка пересечения: $4-x^2=3x$, $x^2+3x-4=0$, $x=1$, $y=3$.',
          'Intersection: $4-x^2=3x$, $x^2+3x-4=0$, $x=1$, $y=3$.',
        ),
        T(
          "$0\\le y\\le 3$: $x=\\frac{y}{3}$ — radiusi $1$, balandligi $3$ bo'lgan konus, $V_1=\\frac{1}{3}\\pi\\cdot 1^2\\cdot 3=\\pi$.",
          '$0\\le y\\le 3$: $x=\\frac{y}{3}$ — конус радиуса $1$ и высоты $3$, $V_1=\\frac{1}{3}\\pi\\cdot 1^2\\cdot 3=\\pi$.',
          '$0\\le y\\le 3$: $x=\\frac{y}{3}$ gives a cone of radius $1$ and height $3$, $V_1=\\frac{1}{3}\\pi\\cdot 1^2\\cdot 3=\\pi$.',
        ),
        T(
          '$3\\le y\\le 4$: $x^2=4-y$, $V_2=\\pi\\int\\limits_3^4(4-y)dy=\\frac{\\pi}{2}$.',
          '$3\\le y\\le 4$: $x^2=4-y$, $V_2=\\pi\\int\\limits_3^4(4-y)dy=\\frac{\\pi}{2}$.',
          '$3\\le y\\le 4$: $x^2=4-y$, $V_2=\\pi\\int\\limits_3^4(4-y)dy=\\frac{\\pi}{2}$.',
        ),
        S('$V=\\pi+\\frac{\\pi}{2}=\\frac{3\\pi}{2}$'),
      ],
      H(
        T(
          "Jismni kesishish nuqtasi balandligida ikki qismga bo'ling.",
          'Разрежьте тело на высоте точки пересечения.',
          'Cut the solid at the height of the intersection point.',
        ),
        T(
          'Pastki qism — konus, yuqorisi uchun $V=\\pi\\int x^2dy$.',
          'Нижняя часть — конус, для верхней $V=\\pi\\int x^2dy$.',
          'The lower part is a cone; for the upper part $V=\\pi\\int x^2dy$.',
        ),
        S('$V=\\frac{1}{3}\\pi\\cdot 1^2\\cdot 3+\\pi\\int\\limits_3^4(4-y)dy$'),
      ),
      // cylindrical shells
      '(2*pi*x*(4 - x**2 - 3*x)).integrate((x, 0, 1))',
      '3*pi/2',
    ),
    {
      figure: fig(
        "y = 4 − x² parabola, y = 3x to'g'ri chiziq va Oy o'qi orasidagi soha bo'yalgan",
        'Закрашена область между параболой y = 4 − x², прямой y = 3x и осью Oy',
        'The region between the parabola y = 4 − x², the line y = 3x and the y-axis is shaded',
        [
          { t: 'axes', x: [-2.8, 3.2], y: [-1, 5] },
          {
            t: 'curve',
            p: [[0, 0], [1, 3], ...graph((x) => 4 - x * x, 0, 1).reverse()],
            shade: true,
          },
          { t: 'curve', p: graph((x) => 4 - x * x, -2.2, 2.2) },
          sg([-0.3, -0.9], [1.5, 4.5]),
          dot([1, 3]),
          tx(0, 4, '4', 'nw'),
          tx(1.5, 4.5, 'y = 3x', 'e'),
          tx(1.6, 1.44, 'y = 4 − x²', 'ne'),
        ],
        230,
      ),
    },
  ),
  past(
    45,
    'att-vectors',
    3,
    mcf(
      T(
        "$|\\vec m|=4$, $|\\vec n|=3$, ular orasidagi burchak $60^\\circ$. $\\vec m$ va $\\vec m+k\\vec n$ vektorlar perpendikulyar bo'lsa, $k$ ni toping.",
        'Известно, что $|\\vec m|=4$, $|\\vec n|=3$, угол между ними $60^\\circ$. Векторы $\\vec m$ и $\\vec m+k\\vec n$ перпендикулярны. Найдите $k$.',
        'Vectors satisfy $|\\vec m|=4$, $|\\vec n|=3$, and the angle between them is $60^\\circ$. The vectors $\\vec m$ and $\\vec m+k\\vec n$ are perpendicular. Find $k$.',
      ),
      [-8, 3],
      [
        [8, 3],
        [-4, 3],
        [-3, 2],
      ],
      [
        S('$\\vec m\\cdot\\vec n=4\\cdot 3\\cdot\\cos 60^\\circ=6$'),
        S('$\\vec m\\cdot(\\vec m+k\\vec n)=|\\vec m|^2+k\\,\\vec m\\cdot\\vec n=16+6k=0$'),
        S('$k=-\\frac{16}{6}=-\\frac{8}{3}$'),
      ],
      H(
        T(
          "Perpendikulyar vektorlarning skalyar ko'paytmasi nolga teng.",
          'Скалярное произведение перпендикулярных векторов равно нулю.',
          'The dot product of perpendicular vectors is zero.',
        ),
        T(
          '$\\vec m\\cdot\\vec m=|\\vec m|^2$; $\\vec m\\cdot\\vec n$ ni burchak orqali toping.',
          '$\\vec m\\cdot\\vec m=|\\vec m|^2$; найдите $\\vec m\\cdot\\vec n$ через угол.',
          '$\\vec m\\cdot\\vec m=|\\vec m|^2$; find $\\vec m\\cdot\\vec n$ from the angle.',
        ),
        S('$16+6k=0$'),
      ),
      // coordinates: m = (4; 0), n = (3cos60; 3sin60)
      'solve(Eq(4*(4 + k*3*cos(pi/3)) + 0*(k*3*sin(pi/3)), 0), k)[0]',
    ),
  ),
  past(
    46,
    'att-combinatorics',
    3,
    mcn(
      T(
        "Rasmdagi yo'llar to'rida $A$ dan $C$ ga eng qisqa yo'llar nechta? (To'rlar $4\\times 3$ va $2\\times 2$ katakli, faqat $B$ nuqtada tutashgan.)",
        'Сколько кратчайших путей ведёт из $A$ в $C$ по сетке дорог на рисунке? (Сетки $4\\times 3$ и $2\\times 2$ соединены только в точке $B$.)',
        'How many shortest paths lead from $A$ to $C$ in the network in the picture? (The $4\\times 3$ and $2\\times 2$ grids meet only at $B$.)',
      ),
      210,
      [41, 70, 105],
      [
        T(
          "Har qanday yo'l $B$ dan o'tadi, demak ikki qismni alohida sanab ko'paytiramiz.",
          'Любой путь проходит через $B$, поэтому считаем две части отдельно и перемножаем.',
          'Every path goes through $B$, so count the two parts separately and multiply.',
        ),
        T(
          "$A\\to B$: $7$ qadamdan $3$ tasi bir yo'nalishda: $C_7^3=35$.",
          '$A\\to B$: из $7$ шагов $3$ — в одном направлении: $C_7^3=35$.',
          '$A\\to B$: $3$ of the $7$ steps go in one direction: $C_7^3=35$.',
        ),
        S('$B\\to C:\\quad C_4^2=6$'),
        S('$35\\cdot 6=210$'),
      ],
      H(
        T(
          "Yo'l albatta qaysi nuqtadan o'tadi?",
          'Через какую точку обязательно проходит путь?',
          'Which point must every path pass through?',
        ),
        T(
          "Eng qisqa yo'l faqat ikki yo'nalishdagi qadamlardan iborat; ularning tartibini tanlang.",
          'Кратчайший путь состоит из шагов двух направлений; выберите их порядок.',
          'A shortest path uses steps in only two directions; choose their order.',
        ),
        S('$C_7^3\\cdot C_4^2$'),
      ),
      '(lambda g: g(g, 4, 3)*g(g, 2, 2))(lambda g, a, b: 1 if a*b == 0 else g(g, a - 1, b) + g(g, a, b - 1))',
    ),
    {
      figure: fig(
        "Qiya joylashgan ikki to'r: A dan B gacha 4×3 katak, B dan C gacha 2×2 katak",
        'Две наклонные сетки: от A до B 4×3 клетки, от B до C 2×2 клетки',
        'Two slanted grids: 4×3 cells from A to B and 2×2 cells from B to C',
        [
          ...slant([0, 0], 4, 3),
          ...slant([5.6, -0.6], 2, 2),
          dot([0, 0]),
          dot([5.6, -0.6]),
          dot([8.8, -0.6]),
          tx(0, 0, 'A', 'w'),
          tx(5.6, -0.6, 'B', 's'),
          tx(8.8, -0.6, 'C', 'e'),
        ],
        320,
      ),
    },
  ),
  past(
    47,
    'att-quadrilaterals',
    3,
    mcn(
      T(
        "$AB\\perp AD$ va $DC\\perp AD$ bo'lgan $ABCD$ trapetsiyaning diagonallari $O$ nuqtada to'g'ri burchak ostida kesishadi. $BO=8$, $OD=2$. $OC=x$ ni toping.",
        'В трапеции $ABCD$ $AB\\perp AD$ и $DC\\perp AD$, диагонали пересекаются в точке $O$ под прямым углом. $BO=8$, $OD=2$. Найдите $OC=x$.',
        'In trapezoid $ABCD$ $AB\\perp AD$ and $DC\\perp AD$; the diagonals meet at $O$ at a right angle. $BO=8$, $OD=2$. Find $OC=x$.',
      ),
      1,
      [2, 3, 4],
      [
        T(
          "$ABD$ to'g'ri burchakli uchburchakda $AO$ — gipotenuzaga balandlik: $AO^2=BO\\cdot OD=16$, $AO=4$.",
          'В прямоугольном треугольнике $ABD$ $AO$ — высота к гипотенузе: $AO^2=BO\\cdot OD=16$, $AO=4$.',
          'In the right triangle $ABD$ $AO$ is the height to the hypotenuse: $AO^2=BO\\cdot OD=16$, $AO=4$.',
        ),
        T(
          "$ACD$ to'g'ri burchakli uchburchakda $DO$ — balandlik: $DO^2=AO\\cdot OC$, $4=4x$.",
          'В прямоугольном треугольнике $ACD$ $DO$ — высота: $DO^2=AO\\cdot OC$, $4=4x$.',
          'In the right triangle $ACD$ $DO$ is the height: $DO^2=AO\\cdot OC$, $4=4x$.',
        ),
        S('$x=1$'),
      ],
      H(
        T(
          "$ABD$ va $ACD$ — to'g'ri burchakli uchburchaklar.",
          '$ABD$ и $ACD$ — прямоугольные треугольники.',
          '$ABD$ and $ACD$ are right triangles.',
        ),
        T(
          "To'g'ri burchak uchidan tushirilgan balandlikning kvadrati gipotenuza bo'laklari ko'paytmasiga teng.",
          'Квадрат высоты из прямого угла равен произведению отрезков гипотенузы.',
          'The square of the height from the right angle equals the product of the segments of the hypotenuse.',
        ),
        S('$AO^2=8\\cdot 2,\\quad OD^2=AO\\cdot x$'),
      ),
      // similar triangles AOB and COD (AB parallel to CD): OC = AO*OD/BO
      'sqrt(8*2)*Rational(2, 8)',
    ),
    {
      figure: fig(
        "To'g'ri burchakli trapetsiya ABCD, AD asosda; diagonallar O da perpendikulyar, BO = 8, OD = 2, OC = x",
        'Прямоугольная трапеция ABCD, AD внизу; диагонали перпендикулярны в точке O, BO = 8, OD = 2, OC = x',
        'Right trapezoid ABCD with AD at the bottom; the diagonals are perpendicular at O, BO = 8, OD = 2, OC = x',
        [
          poly([
            [0, 0],
            [0, 8.944],
            [4.472, 2.236],
            [4.472, 0],
          ]),
          sg([0, 0], [4.472, 2.236]),
          sg([0, 8.944], [4.472, 0]),
          right([0, 0], [0, 8.944], [4.472, 0]),
          right([4.472, 0], [4.472, 2.236], [0, 0]),
          right([3.578, 1.789], [0, 0], [0, 8.944]),
          tx(0, 0, 'A', 'sw'),
          tx(0, 8.944, 'B', 'nw'),
          tx(4.472, 2.236, 'C', 'e'),
          tx(4.472, 0, 'D', 'se'),
          tx(3.2, 1.1, 'O'),
          tx(1.789, 5.366, '8', 'w'),
          tx(4.02, 0.85, '2', 'w'),
          tx(4.02, 2.02, 'x', 'n'),
        ],
        240,
      ),
    },
  ),
  past(
    48,
    'att-derivative',
    4,
    mcf(
      T(
        "Yo'lovchi tuproq yo'lda soatiga $2$ km, asfalt yo'lda $\\frac{5}{2}$ km tezlik bilan yuradi. $AB\\perp BD$, $AB=2$ km, $BD=10$ km (rasm). U $A$ dan tuproq yo'l $AC$ bo'ylab, keyin asfalt yo'l $CD$ bo'ylab yurib, $D$ ga eng qisqa vaqtda yetib bordi. $BC$ necha kilometr?",
        'Путник идёт по грунтовой дороге со скоростью $2$ км/ч, по асфальту — $\\frac{5}{2}$ км/ч. $AB\\perp BD$, $AB=2$ км, $BD=10$ км (рисунок). Из $A$ он прошёл по грунтовой дороге $AC$, затем по асфальту $CD$ и пришёл в $D$ за наименьшее время. Сколько километров составляет $BC$?',
        'A traveller walks at $2$ km/h on a dirt road and at $\\frac{5}{2}$ km/h on asphalt. $AB\\perp BD$, $AB=2$ km, $BD=10$ km (see the picture). From $A$ they walked the dirt road $AC$ and then the asphalt $CD$, reaching $D$ in the shortest time. How many kilometres is $BC$?',
      ),
      [8, 3],
      [
        [4, 3],
        [2, 1],
        [10, 3],
      ],
      [
        T(
          '$BC=x$: $AC=\\sqrt{x^2+4}$, $CD=10-x$, vaqt $t(x)=\\frac{\\sqrt{x^2+4}}{2}+\\frac{2(10-x)}{5}$.',
          '$BC=x$: $AC=\\sqrt{x^2+4}$, $CD=10-x$, время $t(x)=\\frac{\\sqrt{x^2+4}}{2}+\\frac{2(10-x)}{5}$.',
          'Let $BC=x$: $AC=\\sqrt{x^2+4}$, $CD=10-x$, time $t(x)=\\frac{\\sqrt{x^2+4}}{2}+\\frac{2(10-x)}{5}$.',
        ),
        S("$t'(x)=\\frac{x}{2\\sqrt{x^2+4}}-\\frac{2}{5}=0\\Rightarrow 5x=4\\sqrt{x^2+4}$"),
        S('$25x^2=16x^2+64\\Rightarrow x^2=\\frac{64}{9}\\Rightarrow x=\\frac{8}{3}$'),
        T(
          "$x<\\frac{8}{3}$ da $t'<0$, $x>\\frac{8}{3}$ da $t'>0$ — bu minimum.",
          "При $x<\\frac{8}{3}$ $t'<0$, при $x>\\frac{8}{3}$ $t'>0$ — это минимум.",
          "For $x<\\frac{8}{3}$ $t'<0$ and for $x>\\frac{8}{3}$ $t'>0$, so this is a minimum.",
        ),
      ],
      H(
        T(
          'Umumiy vaqtni $BC=x$ orqali yozing.',
          'Выразите общее время через $BC=x$.',
          'Express the total time by $BC=x$.',
        ),
        T(
          'Hosilani nolga tenglang.',
          'Приравняйте производную к нулю.',
          'Set the derivative equal to zero.',
        ),
        S('$\\frac{x}{2\\sqrt{x^2+4}}=\\frac{2}{5}$'),
      ),
      'solve((sqrt(4 + x**2)/2 + (10 - x)/Rational(5, 2)).diff(x), x)[0]',
    ),
    {
      figure: fig(
        "AB = 2 km, BD = 10 km, B burchak to'g'ri; AC — tuproq yo'l, BD — asfalt yo'l",
        'AB = 2 км, BD = 10 км, угол B прямой; AC — грунтовая дорога, BD — асфальт',
        'AB = 2 km, BD = 10 km, right angle at B; AC is the dirt road, BD is asphalt',
        [
          sg([0, 0], [10, 0], { bold: true }),
          dash([0, 0], [0, 2]),
          sg([0, 2], [3.6, 0]),
          right([0, 0], [0, 2], [10, 0]),
          dot([0, 2]),
          dot([3.6, 0]),
          dot([10, 0]),
          tx(0, 2, 'A', 'n'),
          tx(0, 0, 'B', 's'),
          tx(3.6, 0, 'C', 's'),
          tx(10, 0, 'D', 's'),
          tx(0, 1, '2', 'w'),
          tx(2.1, 1.05, T("tuproq yo'l", 'грунт', 'dirt road'), 'ne'),
          tx(7, 0, T('asfalt', 'асфальт', 'asphalt'), 'n'),
        ],
        340,
      ),
    },
  ),
  past(
    49,
    'att-derivative',
    4,
    mc(
      T(
        "$A$ orol qirg'oqdagi $B$ nuqtadan $12$ km, mehmonxona $C$ esa $B$ dan qirg'oq bo'ylab $20$ km uzoqda, $AB\\perp BC$. Dengizda yaxta $1$ km ga $100\\sqrt{5}$ ml, quruqlikda mashina $1$ km ga $100$ ml yoqilg'i sarflaydi. $A$ dan $C$ ga eng kam yoqilg'i bilan borish uchun jami necha km yo'l bosiladi?",
        'Остров $A$ находится в $12$ км от точки $B$ на берегу, гостиница $C$ — на берегу в $20$ км от $B$, $AB\\perp BC$. Яхта тратит на $1$ км пути $100\\sqrt{5}$ мл топлива, машина по берегу — $100$ мл на $1$ км. Сколько всего километров надо проехать из $A$ в $C$, чтобы топлива ушло меньше всего?',
        'Island $A$ is $12$ km from point $B$ on the shore; hotel $C$ is on the shore $20$ km from $B$, and $AB\\perp BC$. A yacht uses $100\\sqrt{5}$ ml of fuel per km, a car on the shore $100$ ml per km. How many kilometres in all are travelled from $A$ to $C$ with the least fuel?',
      ),
      '$6\\sqrt{5}+14$',
      ['$6\\sqrt{5}+12$', '$6\\sqrt{5}+15$', '$6\\sqrt{3}+13$'],
      [
        T(
          "Yaxta $B$ dan $x$ km uzoqdagi $M$ nuqtaga keladi: $AM=\\sqrt{x^2+144}$, $MC=20-x$. Yoqilg'i: $f(x)=100\\left(\\sqrt{5(x^2+144)}+20-x\\right)$.",
          'Яхта причаливает в точке $M$ в $x$ км от $B$: $AM=\\sqrt{x^2+144}$, $MC=20-x$. Топливо: $f(x)=100\\left(\\sqrt{5(x^2+144)}+20-x\\right)$.',
          'The yacht lands at $M$, $x$ km from $B$: $AM=\\sqrt{x^2+144}$, $MC=20-x$. Fuel: $f(x)=100\\left(\\sqrt{5(x^2+144)}+20-x\\right)$.',
        ),
        S(
          "$f'(x)=0:\\quad\\frac{\\sqrt{5}\\,x}{\\sqrt{x^2+144}}=1\\Rightarrow 5x^2=x^2+144\\Rightarrow x=6$",
        ),
        T(
          "$x<6$ da $f'<0$, $x>6$ da $f'>0$, demak $x=6$ — minimum.",
          "При $x<6$ $f'<0$, при $x>6$ $f'>0$, значит $x=6$ — минимум.",
          "For $x<6$ $f'<0$ and for $x>6$ $f'>0$, so $x=6$ is the minimum.",
        ),
        S('$AM+MC=\\sqrt{36+144}+14=6\\sqrt{5}+14$'),
      ],
      H(
        T(
          "Yaxta qirg'oqqa $B$ va $C$ orasidagi nuqtada tushadi; $B$ gacha masofani $x$ deb oling.",
          'Яхта причаливает между $B$ и $C$; расстояние до $B$ примите за $x$.',
          'The yacht lands between $B$ and $C$; let $x$ be the distance to $B$.',
        ),
        T(
          "Yoqilg'i sarfini $x$ ning funksiyasi qilib yozib, hosilasini nolga tenglang.",
          'Запишите расход топлива как функцию от $x$ и приравняйте производную к нулю.',
          'Write the fuel as a function of $x$ and set its derivative to zero.',
        ),
        S('$\\sqrt{5}\\,x=\\sqrt{x^2+144},\\quad\\sqrt{x^2+144}+20-x$'),
      ),
      '(lambda t: sqrt(144 + t**2) + 20 - t)(solve((sqrt(5)*sqrt(144 + x**2) + 20 - x).diff(x), x)[0])',
      '6*sqrt(5) + 14',
    ),
    {
      figure: fig(
        "A orol, BC qirg'oq: AB = 12 km, BC = 20 km, AB qirg'oqqa perpendikulyar; yaxta M nuqtaga keladi",
        'Остров A, берег BC: AB = 12 км, BC = 20 км, AB перпендикулярно берегу; яхта причаливает в точке M',
        'Island A and shore BC: AB = 12 km, BC = 20 km, AB is perpendicular to the shore; the yacht lands at M',
        [
          sg([0, 0], [20, 0], { bold: true }),
          dash([0, 0], [0, 12]),
          sg([0, 12], [8, 0]),
          right([0, 0], [0, 12], [20, 0]),
          dot([0, 12]),
          dot([8, 0]),
          dot([20, 0]),
          tx(0, 12, 'A', 'n'),
          tx(0, 0, 'B', 'sw'),
          tx(8, 0, 'M', 's'),
          tx(20, 0, 'C', 's'),
          tx(0, 6, '12', 'w'),
          tx(4, 0, 'x', 's'),
        ],
        280,
      ),
    },
  ),
  past(
    50,
    'att-probability',
    4,
    mcf(
      T(
        "Voleybolda Ali va Vali raqib jamoalarda, har bir jamoada $6$ ta o'yinchi. Vali to'pni o'yinga kiritdi. Bir o'yinchi to'pga ketma-ket ikki marta tegishi mumkin emas, har safar to'pga tegishi mumkin bo'lgan o'yinchilar teng ehtimolli. Ali jamoasida to'pga oxirgi bo'lib tegib, uni raqib tomonga aynan Ali qaytarishi ehtimolini toping.",
        'В волейболе Али и Вали играют в разных командах, в каждой по $6$ игроков. Вали ввёл мяч в игру. Один игрок не может касаться мяча два раза подряд, а все игроки, которым разрешено коснуться мяча, равновероятны. Найдите вероятность того, что последним в своей команде мяча коснётся и вернёт его сопернику именно Али.',
        'In volleyball Ali and Vali play in opposing teams of $6$ players. Vali serves. A player may not touch the ball twice in a row, and all players allowed to touch it are equally likely. Find the probability that Ali is the last of his team to touch the ball and returns it to the opponents.',
      ),
      [1, 6],
      [
        [1, 5],
        [1, 3],
        [1, 12],
      ],
      [
        T(
          "To'p bitta tegish bilan qaytsa: Ali tegishi ehtimoli $\\frac{1}{6}$.",
          'Если мяч возвращают первым касанием: вероятность Али $\\frac{1}{6}$.',
          'If the ball is returned by the first touch, the probability for Ali is $\\frac{1}{6}$.',
        ),
        T(
          'Ikki tegishda: birinchi Ali emas ($\\frac{5}{6}$), keyin qolgan $5$ kishidan Ali ($\\frac{1}{5}$): $\\frac{5}{6}\\cdot\\frac{1}{5}=\\frac{1}{6}$.',
          'За два касания: первый не Али ($\\frac{5}{6}$), затем Али из оставшихся $5$ ($\\frac{1}{5}$): $\\frac{5}{6}\\cdot\\frac{1}{5}=\\frac{1}{6}$.',
          'With two touches: the first is not Ali ($\\frac{5}{6}$), then Ali out of the other $5$ ($\\frac{1}{5}$): $\\frac{5}{6}\\cdot\\frac{1}{5}=\\frac{1}{6}$.',
        ),
        T(
          "Uch tegishda: ikkinchi tegish Aliniki bo'lmasligi yana $\\frac{5}{6}$, so'ng $\\frac{1}{5}$: $\\frac{1}{6}$.",
          'За три касания: второе касание не Али — снова $\\frac{5}{6}$, затем $\\frac{1}{5}$: $\\frac{1}{6}$.',
          'With three touches: the second touch is not by Ali, again $\\frac{5}{6}$, then $\\frac{1}{5}$: $\\frac{1}{6}$.',
        ),
        T(
          "Tegishlar soni qancha bo'lsa ham ehtimol $\\frac{1}{6}$.",
          'При любом числе касаний вероятность равна $\\frac{1}{6}$.',
          'Whatever the number of touches, the probability is $\\frac{1}{6}$.',
        ),
      ],
      H(
        T(
          "To'pni Ali jamoasi qaytaradi; tegishlar $1$, $2$ yoki $3$ ta bo'lishi mumkin.",
          'Мяч возвращает команда Али; касаний может быть $1$, $2$ или $3$.',
          "Ali's team returns the ball; there can be $1$, $2$ or $3$ touches.",
        ),
        T(
          "Har bir hol uchun oxirgi tegish Aliniki bo'lish ehtimolini toping.",
          'Для каждого случая найдите вероятность, что последнее касание — Али.',
          'For each case find the probability that the last touch is by Ali.',
        ),
        S('$\\frac{5}{6}\\cdot\\frac{1}{5}$'),
      ),
      '(lambda g: g(g, 3))(lambda g, n: Rational(1, 6) if n == 1 else (1 - g(g, n - 1))*Rational(1, 5))',
    ),
  ),
  past(
    51,
    'att-word-problems',
    4,
    mcn(
      T(
        "Ikki sayyoh $A$ dan $B$ ga bir vaqtda yo'lga chiqdi. Birinchisi har kilometrni ikkinchisidan $5$ minut tez bosadi. Birinchi sayyoh yo'lning $\\frac{1}{5}$ qismini o'tgach $A$ ga qaytdi, u yerda $10$ minut turib, yana $B$ ga yo'l oldi. Ikkalasi $B$ ga bir vaqtda yetib keldi. Ikkinchi sayyoh butun yo'lni $2{,}5$ soatda bosgan bo'lsa, $A$ dan $B$ gacha necha kilometr?",
        'Два туриста одновременно вышли из $A$ в $B$. Первый проходит каждый километр на $5$ минут быстрее второго. Пройдя $\\frac{1}{5}$ пути, первый вернулся в $A$, пробыл там $10$ минут и снова пошёл в $B$. В $B$ оба пришли одновременно. Второй прошёл весь путь за $2{,}5$ часа. Сколько километров от $A$ до $B$?',
        'Two tourists left $A$ for $B$ at the same time. The first walks each kilometre $5$ minutes faster than the second. After $\\frac{1}{5}$ of the way the first returned to $A$, stayed there for $10$ minutes and set off for $B$ again. Both reached $B$ at the same time. The second needed $2.5$ hours for the whole way. How many kilometres is it from $A$ to $B$?',
      ),
      10,
      [8, 12, 15],
      [
        T(
          'Masofa $s$ km. Ikkinchi sayyoh $1$ km ni $\\frac{150}{s}$ minutda, birinchisi $\\frac{150}{s}-5$ minutda bosadi.',
          'Пусть расстояние $s$ км. Второй проходит $1$ км за $\\frac{150}{s}$ мин, первый — за $\\frac{150}{s}-5$ мин.',
          'Let the distance be $s$ km. The second needs $\\frac{150}{s}$ min per km, the first $\\frac{150}{s}-5$ min.',
        ),
        T(
          'Birinchisi jami $\\frac{s}{5}+\\frac{s}{5}+s=\\frac{7s}{5}$ km yurdi va $10$ minut turdi.',
          'Первый прошёл $\\frac{s}{5}+\\frac{s}{5}+s=\\frac{7s}{5}$ км и стоял $10$ минут.',
          'The first walked $\\frac{s}{5}+\\frac{s}{5}+s=\\frac{7s}{5}$ km and rested for $10$ minutes.',
        ),
        S(
          '$\\frac{7s}{5}\\left(\\frac{150}{s}-5\\right)+10=150\\Rightarrow 210-7s=140\\Rightarrow s=10$',
        ),
      ],
      H(
        T(
          "Ikkala sayyoh yo'lda bir xil vaqt — $150$ minut bo'lgan.",
          'Оба туриста были в пути одинаковое время — $150$ минут.',
          'Both tourists were on the way for the same time, $150$ minutes.',
        ),
        T(
          "Birinchi sayyoh jami yo'lning $\\frac{7}{5}$ qismini yurgan.",
          'Первый прошёл $\\frac{7}{5}$ всего пути.',
          'The first walked $\\frac{7}{5}$ of the way in all.',
        ),
        S('$\\frac{7s}{5}\\left(\\frac{150}{s}-5\\right)=140$'),
      ),
      '[n for n in [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20] if (Rational(150, n) - 5)*Rational(7*n, 5) + 10 == 150][0]',
    ),
  ),
  past(
    52,
    'att-binomial',
    2,
    mcn(
      T(
        "$\\left(x^4+\\frac{1}{x^2}\\right)^{10}$ yoyilmasining hadlaridan biri $k\\cdot x^{10}$ ko'rinishda. $k$ ni toping.",
        'Один из членов разложения $\\left(x^4+\\frac{1}{x^2}\\right)^{10}$ имеет вид $k\\cdot x^{10}$. Найдите $k$.',
        'One of the terms in the expansion of $\\left(x^4+\\frac{1}{x^2}\\right)^{10}$ has the form $k\\cdot x^{10}$. Find $k$.',
      ),
      252,
      [45, 120, 210],
      [
        S('$T_{m+1}=C_{10}^m(x^4)^{10-m}\\cdot x^{-2m}=C_{10}^m\\,x^{40-6m}$'),
        S('$40-6m=10\\Rightarrow m=5$'),
        S('$k=C_{10}^5=252$'),
      ],
      H(
        T(
          'Umumiy hadni yozing va $x$ ning darajasini toping.',
          'Запишите общий член и найдите степень $x$.',
          'Write the general term and find the exponent of $x$.',
        ),
        T(
          'Darajani $10$ ga tenglang.',
          'Приравняйте степень к $10$.',
          'Set the exponent equal to $10$.',
        ),
        S('$40-6m=10,\\quad k=C_{10}^m$'),
      ),
      'expand((x**4 + x**(-2))**10).coeff(x, 10)',
    ),
  ),
  past(
    53,
    'att-progressions',
    2,
    mcn(
      T(
        'Arifmetik progressiyada $a_3+a_5=12$. $S_7$ ni toping.',
        'В арифметической прогрессии $a_3+a_5=12$. Найдите $S_7$.',
        'In an arithmetic progression $a_3+a_5=12$. Find $S_7$.',
      ),
      42,
      [36, 48, 84],
      [
        T(
          '$a_3$ va $a_5$ hadlar $a_4$ dan teng uzoqlikda: $a_3+a_5=2a_4=12$, $a_4=6$.',
          'Члены $a_3$ и $a_5$ равноудалены от $a_4$: $a_3+a_5=2a_4=12$, $a_4=6$.',
          'The terms $a_3$ and $a_5$ are equally far from $a_4$: $a_3+a_5=2a_4=12$, $a_4=6$.',
        ),
        T(
          '$S_7=\\frac{a_1+a_7}{2}\\cdot 7$ va $a_1+a_7=2a_4$, demak $S_7=7a_4=42$.',
          '$S_7=\\frac{a_1+a_7}{2}\\cdot 7$ и $a_1+a_7=2a_4$, значит $S_7=7a_4=42$.',
          '$S_7=\\frac{a_1+a_7}{2}\\cdot 7$ and $a_1+a_7=2a_4$, so $S_7=7a_4=42$.',
        ),
      ],
      H(
        T(
          '$a_3$ va $a_5$ orasidagi hadni toping.',
          'Найдите член между $a_3$ и $a_5$.',
          'Find the term between $a_3$ and $a_5$.',
        ),
        T(
          "$a_1+a_7$ yig'indi ham o'sha o'rta had orqali ifodalanadi.",
          'Сумма $a_1+a_7$ тоже выражается через этот средний член.',
          'The sum $a_1+a_7$ is also expressed by that middle term.',
        ),
        S('$S_7=7a_4,\\quad 2a_4=12$'),
      ),
      // free difference d must cancel
      'expand(7*(solve(Eq(2*a + 6*d, 12), a)[0]) + 21*d)',
    ),
  ),
  past(
    54,
    'att-integral',
    4,
    mc(
      T(
        'Uzluksiz $f(x)=\\begin{cases}\\sqrt{1-\\sin 2x},&x>0\\\\a,&x\\le 0\\end{cases}$ funksiya uchun $\\int\\limits_{-\\frac{1}{2}}^{\\frac{\\pi}{6}}f(x)dx$ ni toping.',
        'Функция $f(x)=\\begin{cases}\\sqrt{1-\\sin 2x},&x>0\\\\a,&x\\le 0\\end{cases}$ непрерывна. Найдите $\\int\\limits_{-\\frac{1}{2}}^{\\frac{\\pi}{6}}f(x)dx$.',
        'The function $f(x)=\\begin{cases}\\sqrt{1-\\sin 2x},&x>0\\\\a,&x\\le 0\\end{cases}$ is continuous. Find $\\int\\limits_{-\\frac{1}{2}}^{\\frac{\\pi}{6}}f(x)dx$.',
      ),
      '$\\frac{\\sqrt{3}}{2}$',
      ['$\\frac{\\sqrt{3}-1}{2}$', '$\\frac{\\sqrt{3}+1}{2}$', '$1$'],
      [
        T(
          'Uzluksizlik $x=0$ da: $a=\\sqrt{1-0}=1$.',
          'Непрерывность при $x=0$: $a=\\sqrt{1-0}=1$.',
          'Continuity at $x=0$: $a=\\sqrt{1-0}=1$.',
        ),
        T(
          '$1-\\sin 2x=(\\cos x-\\sin x)^2$; $0<x<\\frac{\\pi}{6}$ da $\\cos x>\\sin x$, demak $f(x)=\\cos x-\\sin x$.',
          '$1-\\sin 2x=(\\cos x-\\sin x)^2$; при $0<x<\\frac{\\pi}{6}$ $\\cos x>\\sin x$, значит $f(x)=\\cos x-\\sin x$.',
          '$1-\\sin 2x=(\\cos x-\\sin x)^2$; for $0<x<\\frac{\\pi}{6}$ $\\cos x>\\sin x$, so $f(x)=\\cos x-\\sin x$.',
        ),
        S('$\\int\\limits_{-\\frac{1}{2}}^{0}1\\,dx=\\frac{1}{2}$'),
        S(
          '$\\int\\limits_0^{\\frac{\\pi}{6}}(\\cos x-\\sin x)dx=(\\sin x+\\cos x)\\Big|_0^{\\frac{\\pi}{6}}=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}-1$',
        ),
        S('$\\frac{1}{2}+\\frac{1}{2}+\\frac{\\sqrt{3}}{2}-1=\\frac{\\sqrt{3}}{2}$'),
      ],
      H(
        T(
          "Uzluksizlikdan $a$ ni toping va integralni $x=0$ da bo'ling.",
          'Из непрерывности найдите $a$ и разбейте интеграл в точке $x=0$.',
          'Find $a$ from continuity and split the integral at $x=0$.',
        ),
        T(
          "Ildiz ostidagi ifodani to'la kvadrat qilib yozing.",
          'Запишите подкоренное выражение как полный квадрат.',
          'Write the expression under the root as a perfect square.',
        ),
        S('$\\frac{1}{2}+\\int\\limits_0^{\\frac{\\pi}{6}}(\\cos x-\\sin x)dx$'),
      ),
      '(lambda a: a/2 + (cos(x) - sin(x)).integrate((x, 0, pi/6)))(sqrt(1 - sin(2*x)).subs(x, 0))',
      'sqrt(3)/2',
    ),
  ),
  past(
    55,
    'att-triangles',
    3,
    mc(
      T(
        "$ABC$ to'g'ri burchakli uchburchakda $BC=2\\sqrt{13}$ — gipotenuza, $CD=5$ — mediana. Uchburchak perimetrini toping.",
        'В прямоугольном треугольнике $ABC$ $BC=2\\sqrt{13}$ — гипотенуза, $CD=5$ — медиана. Найдите периметр треугольника.',
        'In the right triangle $ABC$ $BC=2\\sqrt{13}$ is the hypotenuse and $CD=5$ is a median. Find the perimeter of the triangle.',
      ),
      '$10+2\\sqrt{13}$',
      ['$8+2\\sqrt{13}$', '$12+2\\sqrt{13}$', '$10+\\sqrt{13}$'],
      [
        T(
          "$\\angle A=90^\\circ$, $D$ — $AB$ ning o'rtasi. $AC=b$, $AD=DB=m$.",
          '$\\angle A=90^\\circ$, $D$ — середина $AB$. $AC=b$, $AD=DB=m$.',
          '$\\angle A=90^\\circ$ and $D$ is the midpoint of $AB$. Let $AC=b$, $AD=DB=m$.',
        ),
        S('$b^2+m^2=25,\\quad b^2+4m^2=52$'),
        S('$3m^2=27\\Rightarrow m=3,\\ AB=6,\\ b=4$'),
        S('$P=6+4+2\\sqrt{13}=10+2\\sqrt{13}$'),
      ],
      H(
        T(
          "Mediana $CD$ qaysi tomonning o'rtasiga tushadi?",
          'К какой стороне проведена медиана $CD$?',
          'Which side does the median $CD$ go to?',
        ),
        T(
          '$ACD$ va $ABC$ uchburchaklar uchun Pifagor teoremasini yozing.',
          'Запишите теорему Пифагора для треугольников $ACD$ и $ABC$.',
          'Write the Pythagorean theorem for triangles $ACD$ and $ABC$.',
        ),
        S('$b^2+m^2=25,\\quad b^2+(2m)^2=52$'),
      ),
      // median formula: 4*25 = 2(b^2 + 52) - c^2 with b^2 = 52 - c^2
      '(lambda c: c + sqrt(52 - c**2) + sqrt(52))([r for r in solve(Eq(100, 2*(104 - x**2) - x**2), x) if r > 0][0])',
      '10 + 2*sqrt(13)',
    ),
  ),
  past(
    56,
    'att-probability',
    2,
    mcf(
      T(
        "Guruhda $5$ ta qiz va $7$ ta o'g'il bola bor. Tasodifiy $2$ ta o'quvchi tanlandi. Ulardan biri qiz, biri o'g'il bola bo'lishi ehtimolini toping.",
        'В группе $5$ девочек и $7$ мальчиков. Наугад выбрали $2$ учеников. Найдите вероятность того, что это одна девочка и один мальчик.',
        'There are $5$ girls and $7$ boys in a group. Two students are chosen at random. Find the probability that they are one girl and one boy.',
      ),
      [35, 66],
      [
        [35, 132],
        [5, 12],
        [1, 2],
      ],
      [
        T(
          'Barcha tanlashlar: $C_{12}^2=66$.',
          'Всего способов: $C_{12}^2=66$.',
          'All choices: $C_{12}^2=66$.',
        ),
        T(
          "Bitta qiz va bitta o'g'il bola: $5\\cdot 7=35$.",
          'Одна девочка и один мальчик: $5\\cdot 7=35$.',
          'One girl and one boy: $5\\cdot 7=35$.',
        ),
        S('$P=\\frac{35}{66}$'),
      ],
      H(
        T(
          'Tartib muhim emas — guruhlashlarni sanang.',
          'Порядок не важен — считайте сочетания.',
          'The order does not matter, so count combinations.',
        ),
        T(
          'Jami holatlar soni $C_{12}^2$.',
          'Число всех исходов $C_{12}^2$.',
          'The number of all outcomes is $C_{12}^2$.',
        ),
        S('$P=\\frac{5\\cdot 7}{C_{12}^2}$'),
      ),
      '2*Rational(5, 12)*Rational(7, 11)',
    ),
  ),
  past(
    57,
    'att-combinatorics',
    3,
    mcn(
      T(
        '$0$, $1$, $2$, $3$, $4$, $5$ raqamlaridan uch xonali sonlar tuziladi (raqamlar takrorlanishi mumkin). Ular orasida $4$ raqami qatnashgan toq sonlar nechta?',
        'Из цифр $0$, $1$, $2$, $3$, $4$, $5$ составляют трёхзначные числа (цифры могут повторяться). Сколько среди них нечётных чисел, в записи которых есть цифра $4$?',
        'Three-digit numbers are made from the digits $0$, $1$, $2$, $3$, $4$, $5$ (digits may repeat). How many of them are odd and contain the digit $4$?',
      ),
      30,
      [21, 24, 36],
      [
        T(
          'Barcha toq sonlar: birinchi raqam $5$ xil, ikkinchisi $6$ xil, oxirgisi $1$, $3$, $5$: $5\\cdot 6\\cdot 3=90$.',
          'Все нечётные: первая цифра — $5$ вариантов, вторая — $6$, последняя $1$, $3$, $5$: $5\\cdot 6\\cdot 3=90$.',
          'All odd numbers: $5$ choices for the first digit, $6$ for the second, $1$, $3$, $5$ for the last: $5\\cdot 6\\cdot 3=90$.',
        ),
        T(
          '$4$ siz toq sonlar: $4\\cdot 5\\cdot 3=60$.',
          'Нечётные без цифры $4$: $4\\cdot 5\\cdot 3=60$.',
          'Odd numbers without the digit $4$: $4\\cdot 5\\cdot 3=60$.',
        ),
        S('$90-60=30$'),
      ],
      H(
        T(
          'Barcha toq sonlardan $4$ qatnashmaganlarini ayiring.',
          'Из всех нечётных вычтите те, где нет цифры $4$.',
          'Subtract the odd numbers without a $4$ from all odd numbers.',
        ),
        T(
          "Birinchi raqam $0$ bo'lolmaydi, oxirgi raqam toq.",
          'Первая цифра не $0$, последняя — нечётная.',
          'The first digit is not $0$ and the last digit is odd.',
        ),
        S('$5\\cdot 6\\cdot 3-4\\cdot 5\\cdot 3$'),
      ),
      '[1 for a in [1,2,3,4,5] for b in [0,1,2,3,4,5] for c in [1,3,5] if 4 in [a, b, c]].count(1)',
    ),
  ),
];
