/** Attestation, autumn 2026 (9–10 November): questions 47–67. */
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
/** label at a point given as [x, y] */
const lb = (p: Pt, s: string | Localized, pos?: Pos) => tx(p[0], p[1], s, pos);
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
const ang = (v: Pt, a: Pt, b: Pt, s?: string, n?: number): FigureItem => ({
  t: 'angle',
  v,
  a,
  b,
  ...(s ? { s } : {}),
  ...(n ? { n } : {}),
});
const right = (v: Pt, a: Pt, b: Pt): FigureItem => ({ t: 'right', v, a, b });
const fig = (uz: string, ru: string, en: string, items: FigureItem[], w?: number): Figure => ({
  alt: { uz, ru, en },
  items,
  ...(w ? { w } : {}),
});
const r3 = (v: number) => Math.round(v * 1000) / 1000;
/** oblique projection of a space point: x to the right, y into the depth, z up */
const pr = (x: number, y: number, z: number): Pt => [r3(x + 0.42 * y), r3(z + 0.34 * y)];
/** graph of f on [a; b] */
const graph = (f: (x: number) => number, a: number, b: number, n = 40): Pt[] =>
  Array.from({ length: n + 1 }, (_, i): Pt => {
    const x = a + ((b - a) * i) / n;
    return [r3(x), r3(f(x))];
  });
/** SymPy text: sum of a list */
const sumL = (list: string) =>
  `(lambda g, t: g(g, t))(lambda g, t: 0 if t == [] else t[0] + g(g, t[1:]), ${list})`;
/** w × h street grid */
const grid = (w: number, h: number): FigureItem[] => [
  ...Array.from({ length: w + 1 }, (_, i) => sg([i, 0], [i, h])),
  ...Array.from({ length: h + 1 }, (_, i) => sg([0, i], [w, i])),
];
/** points of an elliptic arc (degrees) with centre 0 */
const ell = (rx: number, ry: number, from: number, to: number): Pt[] =>
  Array.from({ length: 25 }, (_, i): Pt => {
    const d = ((from + ((to - from) * i) / 24) * Math.PI) / 180;
    return [r3(rx * Math.cos(d)), r3(ry * Math.sin(d))];
  });

export const autumn2026c: PastItem[] = [
  past(
    47,
    'att-combinatorics',
    3,
    mcn(
      T(
        "Rasmdagi ko'chalar to'rida $A$ dan $D$ ga faqat o'ngga va pastga yurib borish mumkin. $BC$ ko'cha bo'lagidan o'tmaydigan yo'llar nechta?",
        'В сетке улиц на рисунке из $A$ в $D$ идут только вправо и вниз. Сколько существует путей, не проходящих по участку $BC$?',
        'In the street grid one goes from $A$ to $D$ moving only right and down. How many paths do not use the segment $BC$?',
      ),
      150,
      [120, 140, 160],
      [
        T(
          "Jami yo'llar: $6$ qadam o'ngga, $4$ qadam pastga, $C_{10}^4=210$.",
          'Всего путей: $6$ шагов вправо и $4$ вниз, $C_{10}^4=210$.',
          'All paths: $6$ steps right and $4$ down, $C_{10}^4=210$.',
        ),
        T(
          "$BC$ orqali: $A\\to B$ ($2$ o'ngga, $2$ pastga) $C_4^2=6$ ta, $C\\to D$ ($3$ o'ngga, $2$ pastga) $C_5^2=10$ ta, demak $6\\cdot 10=60$.",
          'Через $BC$: $A\\to B$ ($2$ вправо, $2$ вниз) — $C_4^2=6$, $C\\to D$ ($3$ вправо, $2$ вниз) — $C_5^2=10$, итого $6\\cdot 10=60$.',
          'Through $BC$: $A\\to B$ ($2$ right, $2$ down) in $C_4^2=6$ ways, $C\\to D$ ($3$ right, $2$ down) in $C_5^2=10$ ways, so $6\\cdot 10=60$.',
        ),
        S('$210-60=150$'),
      ],
      H(
        T(
          "Barcha yo'llardan $BC$ orqali o'tadiganlarini ayiring.",
          'Из всех путей вычтите проходящие через $BC$.',
          'Subtract the paths through $BC$ from all the paths.',
        ),
        T(
          "$BC$ orqali yo'l ikki mustaqil qismdan iborat: $A$ dan $B$ gacha va $C$ dan $D$ gacha.",
          'Путь через $BC$ состоит из двух независимых частей: от $A$ до $B$ и от $C$ до $D$.',
          'A path through $BC$ has two independent parts: from $A$ to $B$ and from $C$ to $D$.',
        ),
        S('$C_{10}^4-C_4^2\\cdot C_5^2$'),
      ),
      '(lambda g: g(g, 6, 4))(lambda g, x, y: 0 if x < 0 or y < 0 else 1 if x + y == 0 else (0 if (x, y) == (3, 2) else g(g, x - 1, y)) + g(g, x, y - 1))',
    ),
    {
      figure: fig(
        "6×4 katakli to'r: A chap yuqorida, D o'ng pastda; BC bo'lak o'rta gorizontal chiziqda, B nuqta A dan 2 o'ngga va 2 pastga",
        'Сетка 6×4: A вверху слева, D внизу справа; участок BC на средней горизонтали, B на 2 вправо и 2 вниз от A',
        'A 6×4 grid: A at the upper left, D at the lower right; segment BC is on the middle horizontal line, B is 2 right and 2 down from A',
        [
          ...grid(6, 4),
          sg([2, 2], [3, 2], { bold: true }),
          dot([0, 4]),
          dot([6, 0]),
          dot([2, 2]),
          dot([3, 2]),
          tx(0, 4, 'A', 'nw'),
          tx(6, 0, 'D', 'se'),
          tx(2, 2, 'B', 'nw'),
          tx(3, 2, 'C', 'se'),
        ],
      ),
    },
  ),
  past(
    48,
    'att-triangles',
    3,
    mc(
      T(
        "Yerga tik o'rnatilgan uchta ustunning uchlari $A$, $C$ va $B$, balandliklari mos ravishda $70$, $10$ va $40$. $AC$ kesma $A$ dagi vertikal bilan $30^\\circ$ burchak hosil qiladi, $\\angle ACB=90^\\circ$ (rasm). $AB$ masofani toping.",
        'Верхние концы трёх вертикальных столбов — точки $A$, $C$ и $B$, высоты столбов соответственно $70$, $10$ и $40$. Отрезок $AC$ образует с вертикалью при $A$ угол $30^\\circ$, $\\angle ACB=90^\\circ$ (рисунок). Найдите расстояние $AB$.',
        'The tops of three vertical posts are $A$, $C$ and $B$; their heights are $70$, $10$ and $40$. The segment $AC$ makes an angle of $30^\\circ$ with the vertical at $A$, and $\\angle ACB=90^\\circ$ (see the picture). Find the distance $AB$.',
      ),
      '$20\\sqrt{21}$',
      ['$10\\sqrt{21}$', '$40\\sqrt{3}$', '$100$'],
      [
        T(
          "$C$ dan gorizontal chiziq o'tkazamiz: $A$ undan $70-10=60$, $B$ esa $40-10=30$ balandda.",
          'Проведём через $C$ горизонталь: точка $A$ выше неё на $70-10=60$, точка $B$ — на $40-10=30$.',
          'Draw the horizontal through $C$: $A$ is $70-10=60$ above it and $B$ is $40-10=30$ above it.',
        ),
        S('$AC=\\frac{60}{\\cos 30^\\circ}=40\\sqrt{3}$'),
        T(
          '$AC$ gorizontal bilan $60^\\circ$ burchak hosil qiladi, $\\angle ACB=90^\\circ$, demak $CB$ gorizontal bilan $180^\\circ-60^\\circ-90^\\circ=30^\\circ$: $CB=\\frac{30}{\\sin 30^\\circ}=60$.',
          '$AC$ образует с горизонталью $60^\\circ$, $\\angle ACB=90^\\circ$, значит $CB$ образует с ней $180^\\circ-60^\\circ-90^\\circ=30^\\circ$: $CB=\\frac{30}{\\sin 30^\\circ}=60$.',
          '$AC$ makes $60^\\circ$ with the horizontal and $\\angle ACB=90^\\circ$, so $CB$ makes $180^\\circ-60^\\circ-90^\\circ=30^\\circ$ with it: $CB=\\frac{30}{\\sin 30^\\circ}=60$.',
        ),
        S('$AB=\\sqrt{AC^2+CB^2}=\\sqrt{4800+3600}=\\sqrt{8400}=20\\sqrt{21}$'),
      ],
      H(
        T(
          "$C$ nuqtadan gorizontal chiziq o'tkazing va ikkita to'g'ri burchakli uchburchak oling.",
          'Проведите через $C$ горизонталь и получите два прямоугольных треугольника.',
          'Draw the horizontal through $C$ to get two right triangles.',
        ),
        T(
          '$CB$ ning gorizontal bilan burchagini yoyiq burchakdan toping.',
          'Угол $CB$ с горизонталью найдите из развёрнутого угла.',
          'Find the angle of $CB$ with the horizontal from the straight angle.',
        ),
        S('$AC=40\\sqrt{3},\\ CB=60,\\ AB^2=AC^2+CB^2$'),
      ),
      // horizontal and vertical distances between A and B
      'sqrt((60*tan(pi/6) + 30/tan(pi/6))**2 + (70 - 40)**2)',
      '20*sqrt(21)',
    ),
    {
      figure: fig(
        "Balandliklari 70, 10 va 40 bo'lgan uchta vertikal ustun; uchlari A, C, B; A dagi burchak 30°, C dagi burchak to'g'ri",
        'Три вертикальных столба высотой 70, 10 и 40 с вершинами A, C, B; угол при A 30°, угол при C прямой',
        'Three vertical posts of heights 70, 10 and 40 with tops A, C, B; the angle at A is 30°, the angle at C is right',
        [
          sg([-8, 0], [96, 0], { bold: true }),
          sg([0, 0], [0, 70]),
          sg([34.641, 0], [34.641, 10]),
          sg([86.603, 0], [86.603, 40]),
          sg([0, 70], [34.641, 10]),
          sg([34.641, 10], [86.603, 40]),
          dash([0, 70], [86.603, 40]),
          ang([0, 70], [0, 0], [34.641, 10]),
          tx(8.5, 38, '30°'),
          right([34.641, 10], [0, 70], [86.603, 40]),
          tx(0, 70, 'A', 'n'),
          tx(86.603, 40, 'B', 'n'),
          tx(34.641, 10, 'C', 'se'),
          tx(0, 32, '70', 'w'),
          tx(34.641, 5, '10', 'w'),
          tx(86.603, 20, '40', 'e'),
        ],
      ),
    },
  ),
  past(
    49,
    'att-round-solids',
    2,
    mc(
      T(
        "Balandligi $h=3$ bo'lgan muntazam uchburchak o'z balandligi atrofida aylantirildi. Hosil bo'lgan jismning to'la sirtini toping.",
        'Правильный треугольник с высотой $h=3$ вращают вокруг его высоты. Найдите полную поверхность полученного тела.',
        'An equilateral triangle with height $h=3$ is rotated about its height. Find the total surface area of the solid.',
      ),
      '$9\\pi$',
      ['$6\\pi$', '$12\\pi$', '$18\\pi$'],
      [
        T(
          'Muntazam uchburchakda $h=\\frac{a\\sqrt{3}}{2}$, demak $a=\\frac{2\\cdot 3}{\\sqrt{3}}=2\\sqrt{3}$.',
          'В правильном треугольнике $h=\\frac{a\\sqrt{3}}{2}$, значит $a=\\frac{2\\cdot 3}{\\sqrt{3}}=2\\sqrt{3}$.',
          'In an equilateral triangle $h=\\frac{a\\sqrt{3}}{2}$, so $a=\\frac{2\\cdot 3}{\\sqrt{3}}=2\\sqrt{3}$.',
        ),
        T(
          'Jism — konus: $R=\\frac{a}{2}=\\sqrt{3}$, yasovchi $l=a=2\\sqrt{3}$.',
          'Тело — конус: $R=\\frac{a}{2}=\\sqrt{3}$, образующая $l=a=2\\sqrt{3}$.',
          'The solid is a cone with $R=\\frac{a}{2}=\\sqrt{3}$ and slant height $l=a=2\\sqrt{3}$.',
        ),
        S('$S=\\pi R(R+l)=\\pi\\sqrt{3}\\cdot 3\\sqrt{3}=9\\pi$'),
      ],
      H(
        T(
          'Avval uchburchakning tomonini toping.',
          'Сначала найдите сторону треугольника.',
          'Find the side of the triangle first.',
        ),
        T(
          'Konusning radiusi tomonning yarmiga, yasovchisi tomonga teng.',
          'Радиус конуса равен половине стороны, образующая — стороне.',
          'The radius of the cone is half the side and the slant height is the side.',
        ),
        S('$S=\\pi R(R+l),\\ R=\\sqrt{3},\\ l=2\\sqrt{3}$'),
      ),
      'pi*3*tan(pi/6)*(3*tan(pi/6) + 3/cos(pi/6))',
      '9*pi',
    ),
  ),
  past(
    50,
    'att-triangles',
    3,
    mc(
      T(
        'Rasmda $AB\\parallel CD$, $AB=2\\sqrt{3}$, $\\angle ABC=15^\\circ$, $\\angle ACB=30^\\circ$, $\\angle CBD=45^\\circ$. $CD=x$ ni toping.',
        'На рисунке $AB\\parallel CD$, $AB=2\\sqrt{3}$, $\\angle ABC=15^\\circ$, $\\angle ACB=30^\\circ$, $\\angle CBD=45^\\circ$. Найдите $CD=x$.',
        'In the picture $AB\\parallel CD$, $AB=2\\sqrt{3}$, $\\angle ABC=15^\\circ$, $\\angle ACB=30^\\circ$, $\\angle CBD=45^\\circ$. Find $CD=x$.',
      ),
      '$4$',
      ['$2\\sqrt{3}$', '$2\\sqrt{6}$', '$4\\sqrt{2}$'],
      [
        T(
          '$ABC$ uchburchakda $\\angle A=180^\\circ-15^\\circ-30^\\circ=135^\\circ$. Sinuslar teoremasi: $BC=\\frac{AB\\sin 135^\\circ}{\\sin 30^\\circ}=2\\sqrt{3}\\cdot\\sqrt{2}=2\\sqrt{6}$.',
          'В треугольнике $ABC$ $\\angle A=180^\\circ-15^\\circ-30^\\circ=135^\\circ$. По теореме синусов $BC=\\frac{AB\\sin 135^\\circ}{\\sin 30^\\circ}=2\\sqrt{3}\\cdot\\sqrt{2}=2\\sqrt{6}$.',
          'In triangle $ABC$ $\\angle A=180^\\circ-15^\\circ-30^\\circ=135^\\circ$. By the law of sines $BC=\\frac{AB\\sin 135^\\circ}{\\sin 30^\\circ}=2\\sqrt{3}\\cdot\\sqrt{2}=2\\sqrt{6}$.',
        ),
        T(
          '$AB\\parallel CD$: $\\angle BCD=\\angle ABC=15^\\circ$ (ichki almashinuvchi), demak $\\angle BDC=180^\\circ-45^\\circ-15^\\circ=120^\\circ$.',
          '$AB\\parallel CD$: $\\angle BCD=\\angle ABC=15^\\circ$ (накрест лежащие), значит $\\angle BDC=180^\\circ-45^\\circ-15^\\circ=120^\\circ$.',
          '$AB\\parallel CD$: $\\angle BCD=\\angle ABC=15^\\circ$ (alternate angles), so $\\angle BDC=180^\\circ-45^\\circ-15^\\circ=120^\\circ$.',
        ),
        S(
          '$x=\\frac{BC\\sin 45^\\circ}{\\sin 120^\\circ}=\\frac{2\\sqrt{6}\\cdot\\frac{\\sqrt{2}}{2}}{\\frac{\\sqrt{3}}{2}}=\\frac{2\\sqrt{12}}{\\sqrt{3}}=4$',
        ),
      ],
      H(
        T(
          'Ikkala uchburchakning umumiy tomoni $BC$ ni toping.',
          'Найдите общую сторону $BC$ двух треугольников.',
          'Find the common side $BC$ of the two triangles.',
        ),
        T(
          "Parallellikdan $\\angle BCD$ ni toping va sinuslar teoremasini ikki marta qo'llang.",
          'Из параллельности найдите $\\angle BCD$ и дважды примените теорему синусов.',
          'Use the parallel lines to find $\\angle BCD$ and apply the law of sines twice.',
        ),
        S('$x=\\frac{2\\sqrt{6}\\cdot\\sin 45^\\circ}{\\sin 120^\\circ}$'),
      ),
      '2*sqrt(3)*sin(3*pi/4)/sin(pi/6)*sin(pi/4)/sin(2*pi/3)',
      '4',
    ),
    {
      figure: fig(
        "ABDC to'rtburchak, BC diagonal; AB va CD parallel, AB = 2√3, ABC burchak 15°, ACB burchak 30°, CBD burchak 45°, CD = x",
        'Четырёхугольник ABDC с диагональю BC; AB и CD параллельны, AB = 2√3, угол ABC 15°, угол ACB 30°, угол CBD 45°, CD = x',
        'Quadrilateral ABDC with diagonal BC; AB and CD are parallel, AB = 2√3, angle ABC 15°, angle ACB 30°, angle CBD 45°, CD = x',
        [
          sg([0, 0], [3.346, 0.897]),
          sg([3.346, 0.897], [4.899, 0]),
          sg([0, 0], [4.899, 0]),
          sg([0, 0], [1.035, -1.035]),
          sg([1.035, -1.035], [4.899, 0]),
          ang([0, 0], [3.346, 0.897], [4.899, 0], undefined, 2),
          tx(1.35, 0.17, '15°'),
          ang([4.899, 0], [3.346, 0.897], [0, 0], '30°'),
          ang([0, 0], [4.899, 0], [1.035, -1.035], '45°'),
          tx(3.346, 0.897, 'A', 'n'),
          tx(0, 0, 'B', 'w'),
          tx(4.899, 0, 'C', 'e'),
          tx(1.035, -1.035, 'D', 's'),
          tx(1.6, 0.43, '2√3', 'n'),
          tx(3, -0.51, 'x', 's'),
        ],
        360,
      ),
    },
  ),
  past(
    51,
    'att-round-solids',
    3,
    mc(
      T(
        "Silindr asosining radiusi $6$, balandligi $6$. Silindr o'qidan o'tuvchi ikki yarim tekislik undan markaziy burchagi $120^\\circ$ bo'lgan bo'lakni kesib oladi. Shu bo'lakning to'la sirtini toping.",
        'Радиус основания цилиндра $6$, высота $6$. Две полуплоскости, проходящие через ось цилиндра, вырезают из него кусок с центральным углом $120^\\circ$. Найдите полную поверхность этого куска.',
        'A cylinder has base radius $6$ and height $6$. Two half-planes through its axis cut out a piece with central angle $120^\\circ$. Find the total surface area of this piece.',
      ),
      '$48\\pi+72$',
      ['$24\\pi+72$', '$48\\pi+36$', '$96\\pi+72$'],
      [
        T(
          'Ikki asos — $120^\\circ$ li sektorlar: $2\\cdot\\frac{120}{360}\\cdot\\pi\\cdot 6^2=24\\pi$.',
          'Два основания — секторы $120^\\circ$: $2\\cdot\\frac{120}{360}\\cdot\\pi\\cdot 6^2=24\\pi$.',
          'The two bases are $120^\\circ$ sectors: $2\\cdot\\frac{120}{360}\\cdot\\pi\\cdot 6^2=24\\pi$.',
        ),
        T(
          'Yon sirt qismi: $\\frac{120}{360}\\cdot 2\\pi\\cdot 6\\cdot 6=24\\pi$.',
          'Часть боковой поверхности: $\\frac{120}{360}\\cdot 2\\pi\\cdot 6\\cdot 6=24\\pi$.',
          'The part of the lateral surface: $\\frac{120}{360}\\cdot 2\\pi\\cdot 6\\cdot 6=24\\pi$.',
        ),
        T(
          "Kesimlar — ikkita $6\\times 6$ to'g'ri to'rtburchak (kvadrat): $2\\cdot 36=72$.",
          'Плоские срезы — два квадрата $6\\times 6$: $2\\cdot 36=72$.',
          'The flat cuts are two $6\\times 6$ squares: $2\\cdot 36=72$.',
        ),
        S('$S=24\\pi+24\\pi+72=48\\pi+72$'),
      ],
      H(
        T(
          "Bo'lakning sirti qanday qismlardan iborat ekanini sanab chiqing.",
          'Перечислите, из каких частей состоит поверхность куска.',
          'List the parts that make up the surface of the piece.',
        ),
        T(
          'Ikkita sektor, silindr yon sirtining uchdan biri va ikkita yassi kesim.',
          'Два сектора, треть боковой поверхности и два плоских среза.',
          'Two sectors, a third of the lateral surface and two flat cuts.',
        ),
        S('$2\\cdot\\frac{\\pi R^2}{3}+\\frac{2\\pi Rh}{3}+2Rh$'),
      ),
      // volume route: dV/dR of the sector gives the curved face, dV/dh the base
      '(lambda V: 2*V.diff(h).subs(r, 6) + V.diff(r).subs(r, 6).subs(h, 6) + 2*36)(pi*r**2*h/3)',
      '48*pi + 72',
    ),
    {
      figure: fig(
        "Silindr: radiusi 6, balandligi 6; o'qi O₁O₂; 120° li bo'lakning yuqori sektori bo'yalgan",
        'Цилиндр радиуса 6 и высоты 6 с осью O₁O₂; верхний сектор куска с углом 120° закрашен',
        'A cylinder of radius 6 and height 6 with axis O₁O₂; the top sector of the 120° piece is shaded',
        [
          { t: 'arc', c: [0, 6], rx: 6, ry: 1.8 },
          { t: 'arc', c: [0, 0], rx: 6, ry: 1.8, from: 180, to: 360 },
          { t: 'arc', c: [0, 0], rx: 6, ry: 1.8, from: 0, to: 180, dash: true },
          sg([-6, 0], [-6, 6]),
          sg([6, 0], [6, 6]),
          {
            t: 'curve',
            p: [[0, 6], ...ell(6, 1.8, 210, 330).map(([x, y]): Pt => [x, y + 6])],
            shade: true,
          },
          sg([0, 6], [-5.196, 5.1]),
          sg([0, 6], [5.196, 5.1]),
          sg([-5.196, 5.1], [-5.196, -0.9]),
          sg([5.196, 5.1], [5.196, -0.9]),
          dash([0, 0], [-5.196, -0.9]),
          dash([0, 0], [5.196, -0.9]),
          dash([0, 6], [0, 0]),
          dot([0, 6]),
          dot([0, 0]),
          tx(0, 6, 'O₁', 'n'),
          tx(0, 0, 'O₂', 'ne'),
          tx(-1.7, 5, '120°'),
          tx(6, 3, '6', 'e'),
          tx(3, 5.75, '6', 'n'),
        ],
        250,
      ),
    },
  ),
  past(
    52,
    'att-triangles',
    3,
    mcn(
      T(
        "$ABC$ uchburchakning $AB$ tomonida $E$, $BC$ tomonida $F$ nuqta olingan: $AE:EB=1:2$, $CF:FB=1:3$. $AF$ va $CE$ kesmalar $H$ nuqtada kesishadi. $HFB$ uchburchakning yuzi $12$ bo'lsa, $ABC$ uchburchakning yuzini toping.",
        'На сторонах $AB$ и $BC$ треугольника $ABC$ взяты точки $E$ и $F$: $AE:EB=1:2$, $CF:FB=1:3$. Отрезки $AF$ и $CE$ пересекаются в точке $H$. Площадь треугольника $HFB$ равна $12$. Найдите площадь треугольника $ABC$.',
        'Points $E$ and $F$ lie on sides $AB$ and $BC$ of triangle $ABC$ with $AE:EB=1:2$, $CF:FB=1:3$. Segments $AF$ and $CE$ meet at $H$. The area of triangle $HFB$ is $12$. Find the area of triangle $ABC$.',
      ),
      48,
      [36, 54, 60],
      [
        T(
          '$HCF$ va $HFB$ uchburchaklarning balandligi umumiy: $S_{HCF}=\\frac{12}{3}=4$, demak $S_{HBC}=16$.',
          'У треугольников $HCF$ и $HFB$ общая высота: $S_{HCF}=\\frac{12}{3}=4$, значит $S_{HBC}=16$.',
          'Triangles $HCF$ and $HFB$ share a height: $S_{HCF}=\\frac{12}{3}=4$, so $S_{HBC}=16$.',
        ),
        T(
          '$H$ nuqta $CE$ da, shuning uchun $\\frac{S_{HAC}}{S_{HBC}}=\\frac{AE}{EB}=\\frac{1}{2}$, $S_{HAC}=8$.',
          'Точка $H$ лежит на $CE$, поэтому $\\frac{S_{HAC}}{S_{HBC}}=\\frac{AE}{EB}=\\frac{1}{2}$, $S_{HAC}=8$.',
          '$H$ lies on $CE$, so $\\frac{S_{HAC}}{S_{HBC}}=\\frac{AE}{EB}=\\frac{1}{2}$ and $S_{HAC}=8$.',
        ),
        T(
          '$H$ nuqta $AF$ da, shuning uchun $\\frac{S_{HAB}}{S_{HAC}}=\\frac{BF}{FC}=3$, $S_{HAB}=24$.',
          'Точка $H$ лежит на $AF$, поэтому $\\frac{S_{HAB}}{S_{HAC}}=\\frac{BF}{FC}=3$, $S_{HAB}=24$.',
          '$H$ lies on $AF$, so $\\frac{S_{HAB}}{S_{HAC}}=\\frac{BF}{FC}=3$ and $S_{HAB}=24$.',
        ),
        S('$S_{ABC}=16+8+24=48$'),
      ],
      H(
        T(
          'Balandligi umumiy uchburchaklar yuzalarining nisbati asoslar nisbatiga teng.',
          'Площади треугольников с общей высотой относятся как их основания.',
          'Areas of triangles with a common height are in the ratio of their bases.',
        ),
        T(
          '$ABC$ ni $HBC$, $HAC$ va $HAB$ uchburchaklarga ajrating.',
          'Разбейте $ABC$ на треугольники $HBC$, $HAC$ и $HAB$.',
          'Split $ABC$ into the triangles $HBC$, $HAC$ and $HAB$.',
        ),
        S('$S_{HBC}=16,\\ S_{HAC}=\\frac{1}{2}S_{HBC},\\ S_{HAB}=3S_{HAC}$'),
      ),
      // affine coordinates C(0,0), A(0,1), B(1,0): CE is y = 2x, AF is y = 1 - 4x
      '(lambda v: 12*Rational(1,2)/(Rational(1,2)*Rational(3,4)*v))(2*solve(Eq(2*x, 1 - 4*x), x)[0])',
    ),
    {
      figure: fig(
        "ABC uchburchak, E nuqta AB da, F nuqta BC da, AF va CE kesmalar H da kesishadi, HFB uchburchak bo'yalgan",
        'Треугольник ABC, E на AB, F на BC, отрезки AF и CE пересекаются в H, треугольник HFB закрашен',
        'Triangle ABC with E on AB and F on BC; AF and CE meet at H; triangle HFB is shaded',
        [
          poly([
            [0, 4],
            [5, 2],
            [0, 0],
          ]),
          poly(
            [
              [0.833, 1.667],
              [1.25, 0.5],
              [5, 2],
            ],
            true,
          ),
          sg([0, 4], [1.25, 0.5]),
          sg([0, 0], [1.667, 3.333]),
          sg([0.833, 1.667], [5, 2]),
          tx(0, 4, 'A', 'nw'),
          tx(5, 2, 'B', 'e'),
          tx(0, 0, 'C', 'sw'),
          tx(1.667, 3.333, 'E', 'ne'),
          tx(1.25, 0.5, 'F', 's'),
          tx(0.833, 1.667, 'H', 'w'),
        ],
      ),
    },
  ),
  past(
    53,
    'att-polyhedra',
    5,
    mc(
      T(
        "$ABCDA_1B_1C_1D_1$ kubning qirrasi $2\\sqrt{6}$. $M$ va $N$ — $B_1C_1$ va $C_1D_1$ qirralarning o'rtalari. $A$, $M$, $N$ nuqtalardan o'tuvchi tekislik bilan kesim yuzini toping.",
        'Ребро куба $ABCDA_1B_1C_1D_1$ равно $2\\sqrt{6}$. $M$ и $N$ — середины рёбер $B_1C_1$ и $C_1D_1$. Найдите площадь сечения куба плоскостью $AMN$.',
        'The edge of cube $ABCDA_1B_1C_1D_1$ is $2\\sqrt{6}$. $M$ and $N$ are the midpoints of $B_1C_1$ and $C_1D_1$. Find the area of the section of the cube by the plane $AMN$.',
      ),
      '$7\\sqrt{17}$',
      ['$21$', '$14\\sqrt{17}$', '$\\frac{7\\sqrt{17}}{2}$'],
      [
        T(
          "Tekislik $BB_1$ va $DD_1$ qirralarni ham kesadi, kesim — beshburchak. Uning asosdagi proyeksiyasi — kvadratdan $C$ uchidagi, katetlari $\\frac{a}{2}$ bo'lgan uchburchak olib tashlangan shakl.",
          'Плоскость пересекает и рёбра $BB_1$, $DD_1$, сечение — пятиугольник. Его проекция на основание — квадрат без треугольника при вершине $C$ с катетами $\\frac{a}{2}$.',
          'The plane also cuts the edges $BB_1$ and $DD_1$; the section is a pentagon. Its projection onto the base is the square without the triangle at $C$ with legs $\\frac{a}{2}$.',
        ),
        S('$S_{pr}=a^2-\\frac{a^2}{8}=\\frac{7}{8}\\cdot 24=21$'),
        T(
          "$T$ — $MN$ ning o'rtasi, $T'$ — uning asosdagi proyeksiyasi. $AT'=\\frac{3}{4}AC=\\frac{3}{4}\\cdot 4\\sqrt{3}=3\\sqrt{3}$, $TT'=2\\sqrt{6}$, $AT=\\sqrt{27+24}=\\sqrt{51}$.",
          "Пусть $T$ — середина $MN$, $T'$ — её проекция на основание. $AT'=\\frac{3}{4}AC=\\frac{3}{4}\\cdot 4\\sqrt{3}=3\\sqrt{3}$, $TT'=2\\sqrt{6}$, $AT=\\sqrt{27+24}=\\sqrt{51}$.",
          "Let $T$ be the midpoint of $MN$ and $T'$ its projection onto the base. $AT'=\\frac{3}{4}AC=\\frac{3}{4}\\cdot 4\\sqrt{3}=3\\sqrt{3}$, $TT'=2\\sqrt{6}$, $AT=\\sqrt{27+24}=\\sqrt{51}$.",
        ),
        T(
          "$MN\\perp AT$ va $MN\\perp AT'$, demak tekisliklar orasidagi burchak $\\varphi=\\angle TAT'$: $\\cos\\varphi=\\frac{3\\sqrt{3}}{\\sqrt{51}}=\\frac{3}{\\sqrt{17}}$.",
          "$MN\\perp AT$ и $MN\\perp AT'$, значит угол между плоскостями $\\varphi=\\angle TAT'$: $\\cos\\varphi=\\frac{3\\sqrt{3}}{\\sqrt{51}}=\\frac{3}{\\sqrt{17}}$.",
          "$MN\\perp AT$ and $MN\\perp AT'$, so the angle between the planes is $\\varphi=\\angle TAT'$: $\\cos\\varphi=\\frac{3\\sqrt{3}}{\\sqrt{51}}=\\frac{3}{\\sqrt{17}}$.",
        ),
        S('$S=\\frac{S_{pr}}{\\cos\\varphi}=21\\cdot\\frac{\\sqrt{17}}{3}=7\\sqrt{17}$'),
      ],
      H(
        T(
          'Kesim beshburchak; uning asosdagi proyeksiyasini toping.',
          'Сечение — пятиугольник; найдите его проекцию на основание.',
          'The section is a pentagon; find its projection onto the base.',
        ),
        T(
          '$S=\\frac{S_{pr}}{\\cos\\varphi}$, bu yerda $\\varphi$ — kesim va asos tekisliklari orasidagi burchak.',
          '$S=\\frac{S_{pr}}{\\cos\\varphi}$, где $\\varphi$ — угол между плоскостью сечения и основанием.',
          '$S=\\frac{S_{pr}}{\\cos\\varphi}$, where $\\varphi$ is the angle between the section and the base.',
        ),
        S('$S_{pr}=21,\\quad\\cos\\varphi=\\frac{3}{\\sqrt{17}}$'),
      ),
      // plane z = 2(x + y)/3; projection area by integration over the corner that is cut off
      'sqrt(1 + 2*Rational(2,3)**2)*(24 - (x - sqrt(6)).integrate((x, sqrt(6), 2*sqrt(6))))',
      '7*sqrt(17)',
    ),
    {
      figure: fig(
        "Kub, M va N nuqtalar B₁C₁ va C₁D₁ qirralarning o'rtalari; A, M, N orqali o'tgan beshburchak kesim bo'yalgan",
        'Куб, M и N — середины рёбер B₁C₁ и C₁D₁; закрашено пятиугольное сечение, проходящее через A, M, N',
        'A cube, M and N are the midpoints of B₁C₁ and C₁D₁; the pentagonal section through A, M, N is shaded',
        [
          poly([pr(0, 0, 0), pr(6, 0, 0), pr(6, 0, 6), pr(0, 0, 6)]),
          poly([pr(0, 0, 6), pr(6, 0, 6), pr(6, 6, 6), pr(0, 6, 6)]),
          sg(pr(6, 0, 0), pr(6, 6, 0)),
          sg(pr(6, 6, 0), pr(6, 6, 6)),
          dash(pr(0, 0, 0), pr(0, 6, 0)),
          dash(pr(0, 6, 0), pr(6, 6, 0)),
          dash(pr(0, 6, 0), pr(0, 6, 6)),
          {
            t: 'curve',
            p: [pr(0, 0, 0), pr(6, 0, 4), pr(6, 3, 6), pr(3, 6, 6), pr(0, 6, 4)],
            shade: true,
          },
          sg(pr(0, 0, 0), pr(6, 0, 4)),
          sg(pr(6, 0, 4), pr(6, 3, 6)),
          sg(pr(6, 3, 6), pr(3, 6, 6)),
          dash(pr(3, 6, 6), pr(0, 6, 4)),
          dash(pr(0, 6, 4), pr(0, 0, 0)),
          dot(pr(6, 3, 6)),
          dot(pr(3, 6, 6)),
          lb(pr(0, 0, 0), 'A', 'sw'),
          lb(pr(6, 0, 0), 'D', 'se'),
          lb(pr(6, 6, 0), 'C', 'se'),
          lb(pr(0, 6, 0), 'B', 'se'),
          lb(pr(0, 0, 6), 'A₁', 'w'),
          lb(pr(6, 0, 6), 'D₁', 'nw'),
          lb(pr(6, 6, 6), 'C₁', 'ne'),
          lb(pr(0, 6, 6), 'B₁', 'nw'),
          lb(pr(3, 6, 6), 'M', 'n'),
          lb(pr(6, 3, 6), 'N', 'e'),
        ],
      ),
    },
  ),
  past(
    54,
    'att-expressions',
    3,
    mc(
      T(
        'Ifodani soddalashtiring: $\\left(\\frac{2}{2a-b}+\\frac{6b}{b^2-4a^2}-\\frac{4}{2a+b}\\right):\\left(1+\\frac{4a^2+b^2}{4a^2-b^2}\\right)$.',
        'Упростите выражение: $\\left(\\frac{2}{2a-b}+\\frac{6b}{b^2-4a^2}-\\frac{4}{2a+b}\\right):\\left(1+\\frac{4a^2+b^2}{4a^2-b^2}\\right)$.',
        'Simplify $\\left(\\frac{2}{2a-b}+\\frac{6b}{b^2-4a^2}-\\frac{4}{2a+b}\\right):\\left(1+\\frac{4a^2+b^2}{4a^2-b^2}\\right)$.',
      ),
      '$-\\frac{1}{2a}$',
      ['$\\frac{1}{2a}$', '$-\\frac{1}{a}$', '$-\\frac{1}{4a}$'],
      [
        T(
          'Umumiy maxraj $4a^2-b^2=(2a-b)(2a+b)$; $\\frac{6b}{b^2-4a^2}=-\\frac{6b}{4a^2-b^2}$.',
          'Общий знаменатель $4a^2-b^2=(2a-b)(2a+b)$; $\\frac{6b}{b^2-4a^2}=-\\frac{6b}{4a^2-b^2}$.',
          'The common denominator is $4a^2-b^2=(2a-b)(2a+b)$; $\\frac{6b}{b^2-4a^2}=-\\frac{6b}{4a^2-b^2}$.',
        ),
        S(
          '$\\frac{2(2a+b)-6b-4(2a-b)}{4a^2-b^2}=\\frac{4a+2b-6b-8a+4b}{4a^2-b^2}=\\frac{-4a}{4a^2-b^2}$',
        ),
        S('$1+\\frac{4a^2+b^2}{4a^2-b^2}=\\frac{8a^2}{4a^2-b^2}$'),
        S('$\\frac{-4a}{4a^2-b^2}\\cdot\\frac{4a^2-b^2}{8a^2}=-\\frac{1}{2a}$'),
      ],
      H(
        T(
          'Har bir qavsni bitta kasrga keltiring.',
          'Приведите каждую скобку к одной дроби.',
          'Turn each bracket into a single fraction.',
        ),
        T(
          '$b^2-4a^2$ ning ishorasini almashtirib, umumiy maxraj $4a^2-b^2$ ni oling.',
          'Поменяйте знак у $b^2-4a^2$ и возьмите общий знаменатель $4a^2-b^2$.',
          'Change the sign of $b^2-4a^2$ and use the common denominator $4a^2-b^2$.',
        ),
        S('$\\frac{-4a}{4a^2-b^2}:\\frac{8a^2}{4a^2-b^2}$'),
      ),
      // value at a = 3, b = 1
      '(lambda a, b: (Rational(2, 2*a - b) + Rational(6*b, b*b - 4*a*a) - Rational(4, 2*a + b))/(1 + Rational(4*a*a + b*b, 4*a*a - b*b)))(3, 1)',
      '-1/6',
    ),
  ),
  past(
    55,
    'att-parameters',
    3,
    mc(
      T(
        "$y=ax^2+bx+c$ funksiya grafigi rasmda berilgan. Quyidagi mulohazalardan qaysilari to'g'ri?\nI. $ac<0$\nII. $a(b^2-4ac)>0$\nIII. $ab<0$",
        'График функции $y=ax^2+bx+c$ дан на рисунке. Какие из утверждений верны?\nI. $ac<0$\nII. $a(b^2-4ac)>0$\nIII. $ab<0$',
        'The graph of $y=ax^2+bx+c$ is shown in the picture. Which statements are true?\nI. $ac<0$\nII. $a(b^2-4ac)>0$\nIII. $ab<0$',
      ),
      opt('I, II va III', 'I, II и III', 'I, II and III'),
      [
        opt('faqat I va II', 'только I и II', 'only I and II'),
        opt('faqat I va III', 'только I и III', 'only I and III'),
        opt('faqat II va III', 'только II и III', 'only II and III'),
      ],
      [
        T(
          "Tarmoqlar yuqoriga: $a>0$. $Oy$ o'qini manfiy nuqtada kesadi: $c<0$. Demak $ac<0$ — I to'g'ri.",
          'Ветви вверх: $a>0$. Ось $Oy$ пересекается в отрицательной точке: $c<0$. Значит $ac<0$ — I верно.',
          'It opens upwards: $a>0$. It meets the $y$-axis at a negative point: $c<0$. So $ac<0$ and I is true.',
        ),
        T(
          "Grafik $Ox$ ni ikki nuqtada kesadi, demak $D=b^2-4ac>0$; $a>0$ bilan $a(b^2-4ac)>0$ — II to'g'ri.",
          'График пересекает $Ox$ в двух точках, значит $D=b^2-4ac>0$; вместе с $a>0$ получаем $a(b^2-4ac)>0$ — II верно.',
          'The graph meets the $x$-axis twice, so $D=b^2-4ac>0$; with $a>0$ we get $a(b^2-4ac)>0$ and II is true.',
        ),
        T(
          "Uchi $Oy$ dan o'ngda: $-\\frac{b}{2a}>0$, demak $b<0$ va $ab<0$ — III to'g'ri.",
          'Вершина правее $Oy$: $-\\frac{b}{2a}>0$, значит $b<0$ и $ab<0$ — III верно.',
          'The vertex is to the right of the $y$-axis: $-\\frac{b}{2a}>0$, so $b<0$ and $ab<0$; III is true.',
        ),
      ],
      H(
        T(
          '$a$, $b$, $c$ va diskriminantning ishorasini grafikdan aniqlang.',
          'Определите по графику знаки $a$, $b$, $c$ и дискриминанта.',
          'Read the signs of $a$, $b$, $c$ and of the discriminant from the graph.',
        ),
        T(
          "$b^2-4ac$ ning ishorasi $Ox$ bilan kesishish nuqtalari soniga bog'liq.",
          'Знак $b^2-4ac$ связан с числом точек пересечения с $Ox$.',
          'The sign of $b^2-4ac$ depends on the number of common points with the $x$-axis.',
        ),
        S('$a>0,\\ b<0,\\ c<0,\\ D>0$'),
      ),
    ),
    {
      figure: fig(
        "Tarmoqlari yuqoriga qaragan parabola Ox o'qini −1 va 3 atrofida kesadi, uchi o'ngda va pastda",
        'Парабола с ветвями вверх пересекает ось Ox по обе стороны от нуля, вершина справа внизу',
        'A parabola opening upwards meets the x-axis on both sides of zero; its vertex is on the right, below the axis',
        [
          { t: 'axes', x: [-2.5, 4.5], y: [-2.8, 3] },
          { t: 'curve', p: graph((x) => ((x + 1) * (x - 3)) / 2, -2.05, 4.05) },
          tx(0, 0, '0', 'sw'),
        ],
        240,
      ),
    },
  ),
  past(
    56,
    'att-trigonometry',
    5,
    mcn(
      T(
        '$\\cos 7x\\cos 4x-\\sin 5x\\sin 2x=\\frac{1}{2}\\cos 2x$ tenglama $[-\\pi;\\pi]$ kesmada nechta ildizga ega?',
        'Сколько корней имеет уравнение $\\cos 7x\\cos 4x-\\sin 5x\\sin 2x=\\frac{1}{2}\\cos 2x$ на отрезке $[-\\pi;\\pi]$?',
        'How many roots does $\\cos 7x\\cos 4x-\\sin 5x\\sin 2x=\\frac{1}{2}\\cos 2x$ have on $[-\\pi,\\pi]$?',
      ),
      22,
      [18, 20, 24],
      [
        S(
          '$\\frac{1}{2}(\\cos 11x+\\cos 3x)-\\frac{1}{2}(\\cos 3x-\\cos 7x)=\\frac{1}{2}\\cos 2x$',
        ),
        S('$\\cos 11x+\\cos 7x=\\cos 2x\\Rightarrow 2\\cos 9x\\cos 2x=\\cos 2x$'),
        T(
          '$\\cos 2x=0$: $x=\\frac{\\pi}{4}+\\frac{\\pi k}{2}$ — kesmada $4$ ta ildiz: $\\pm\\frac{\\pi}{4}$, $\\pm\\frac{3\\pi}{4}$.',
          '$\\cos 2x=0$: $x=\\frac{\\pi}{4}+\\frac{\\pi k}{2}$ — на отрезке $4$ корня: $\\pm\\frac{\\pi}{4}$, $\\pm\\frac{3\\pi}{4}$.',
          '$\\cos 2x=0$: $x=\\frac{\\pi}{4}+\\frac{\\pi k}{2}$ gives $4$ roots: $\\pm\\frac{\\pi}{4}$, $\\pm\\frac{3\\pi}{4}$.',
        ),
        T(
          '$\\cos 9x=\\frac{1}{2}$: davr $\\frac{2\\pi}{9}$, kesmada $9$ ta davr, har birida $2$ ta ildiz, jami $18$ ta (chegaralarda $\\cos 9x=-1$).',
          '$\\cos 9x=\\frac{1}{2}$: период $\\frac{2\\pi}{9}$, на отрезке $9$ периодов по $2$ корня, всего $18$ (на концах $\\cos 9x=-1$).',
          '$\\cos 9x=\\frac{1}{2}$: the period is $\\frac{2\\pi}{9}$, there are $9$ periods with $2$ roots each, $18$ in total (at the ends $\\cos 9x=-1$).',
        ),
        T(
          "$x=\\pm\\frac{\\pi}{4},\\pm\\frac{3\\pi}{4}$ da $\\cos 9x=\\pm\\frac{\\sqrt{2}}{2}\\ne\\frac{1}{2}$, umumiy ildiz yo'q. Jami $4+18=22$.",
          'При $x=\\pm\\frac{\\pi}{4},\\pm\\frac{3\\pi}{4}$ $\\cos 9x=\\pm\\frac{\\sqrt{2}}{2}\\ne\\frac{1}{2}$, общих корней нет. Всего $4+18=22$.',
          'At $x=\\pm\\frac{\\pi}{4},\\pm\\frac{3\\pi}{4}$ $\\cos 9x=\\pm\\frac{\\sqrt{2}}{2}\\ne\\frac{1}{2}$, so there are no common roots. In total $4+18=22$.',
        ),
      ],
      H(
        T(
          "Ko'paytmalarni yig'indi va ayirmaga aylantiring.",
          'Преобразуйте произведения в суммы и разности.',
          'Turn the products into sums and differences.',
        ),
        T(
          "$\\cos 2x$ ni qavsdan tashqariga chiqaring, unga bo'lib yubormang.",
          'Вынесите $\\cos 2x$ за скобки, но не делите на него.',
          'Factor out $\\cos 2x$; do not divide by it.',
        ),
        S('$\\cos 2x\\,(2\\cos 9x-1)=0$'),
      ),
      `[cos(k*pi/2) for k in [-4,-3,-2,-1,0,1,2,3,4]].count(0) + [cos((2*a + b)*pi/3) for a in ${pyRange(-13, 13)} for b in [0, 1]].count(Rational(1, 2))`,
    ),
  ),
  past(
    57,
    'att-integral',
    3,
    mc(
      T(
        'Integralni hisoblang: $\\int\\limits_0^1 3x\\sqrt{1+x^2}\\,dx$.',
        'Вычислите интеграл: $\\int\\limits_0^1 3x\\sqrt{1+x^2}\\,dx$.',
        'Evaluate the integral $\\int\\limits_0^1 3x\\sqrt{1+x^2}\\,dx$.',
      ),
      '$2\\sqrt{2}-1$',
      ['$2\\sqrt{2}+1$', '$3\\sqrt{2}-1$', '$\\sqrt{2}-1$'],
      [
        T(
          "$t=1+x^2$ almashtirish: $dt=2x\\,dx$, ya'ni $3x\\,dx=\\frac{3}{2}dt$.",
          'Замена $t=1+x^2$: $dt=2x\\,dx$, то есть $3x\\,dx=\\frac{3}{2}dt$.',
          'Substitute $t=1+x^2$: $dt=2x\\,dx$, so $3x\\,dx=\\frac{3}{2}dt$.',
        ),
        T(
          'Chegaralar: $x=0$ da $t=1$, $x=1$ da $t=2$.',
          'Пределы: при $x=0$ $t=1$, при $x=1$ $t=2$.',
          'Limits: $x=0$ gives $t=1$, $x=1$ gives $t=2$.',
        ),
        S(
          '$\\frac{3}{2}\\int\\limits_1^2\\sqrt{t}\\,dt=\\frac{3}{2}\\cdot\\frac{2}{3}t\\sqrt{t}\\,\\Big|_1^2=2\\sqrt{2}-1$',
        ),
      ],
      H(
        T(
          'Ildiz ostidagi ifodaning hosilasi integral ostida bormi?',
          'Есть ли под интегралом производная подкоренного выражения?',
          'Does the derivative of the expression under the root appear in the integrand?',
        ),
        T(
          "$t=1+x^2$ almashtirish kiriting va chegaralarni ham o'zgartiring.",
          'Введите замену $t=1+x^2$ и измените пределы.',
          'Substitute $t=1+x^2$ and change the limits too.',
        ),
        S('$\\frac{3}{2}\\int\\limits_1^2\\sqrt{t}\\,dt$'),
      ),
      '(3*x*sqrt(1 + x**2)).integrate((x, 0, 1))',
      '2*sqrt(2) - 1',
    ),
  ),
  past(
    58,
    'att-triangles',
    2,
    mc(
      T(
        "Arg'imchoq arqonining uzunligi $4$ m. Bir tomonga arqon vertikaldan $60^\\circ$ og'ib, bola $B_2$ nuqtada, ikkinchi tomonga $30^\\circ$ og'ib, $B_1$ nuqtada bo'ladi. $B_2$ va $B_1$ nuqtalarning yerdan balandliklari farqini (metrda) toping.",
        'Длина верёвки качелей $4$ м. При отклонении от вертикали на $60^\\circ$ в одну сторону ребёнок находится в точке $B_2$, а на $30^\\circ$ в другую — в точке $B_1$. Найдите разность высот точек $B_2$ и $B_1$ над землёй (в метрах).',
        'The rope of a swing is $4$ m long. When it makes $60^\\circ$ with the vertical on one side the child is at $B_2$; when it makes $30^\\circ$ on the other side the child is at $B_1$. Find the difference of the heights of $B_2$ and $B_1$ above the ground (in metres).',
      ),
      '$2\\sqrt{3}-2$',
      ['$2-\\sqrt{3}$', '$4-2\\sqrt{3}$', '$\\sqrt{3}-1$'],
      [
        T(
          'Osilish nuqtasidan $B_2$ gacha vertikal masofa: $4\\cos 60^\\circ=2$ m.',
          'Расстояние по вертикали от точки подвеса до $B_2$: $4\\cos 60^\\circ=2$ м.',
          'The vertical distance from the pivot to $B_2$ is $4\\cos 60^\\circ=2$ m.',
        ),
        T(
          'Osilish nuqtasidan $B_1$ gacha: $4\\cos 30^\\circ=2\\sqrt{3}$ m.',
          'До точки $B_1$: $4\\cos 30^\\circ=2\\sqrt{3}$ м.',
          'To $B_1$ it is $4\\cos 30^\\circ=2\\sqrt{3}$ m.',
        ),
        T(
          'Osilish nuqtasi umumiy, demak balandliklar farqi $2\\sqrt{3}-2$ m ($B_2$ balandroq).',
          'Точка подвеса общая, поэтому разность высот $2\\sqrt{3}-2$ м ($B_2$ выше).',
          'The pivot is the same, so the heights differ by $2\\sqrt{3}-2$ m ($B_2$ is higher).',
        ),
      ],
      H(
        T(
          "Balandliklarni yerdan emas, osilish nuqtasidan pastga qarab o'lchang.",
          'Измеряйте не от земли, а вниз от точки подвеса.',
          'Measure downwards from the pivot, not from the ground.',
        ),
        T(
          'Arqon — gipotenuza, vertikal proyeksiya — burchakka yopishgan katet.',
          'Верёвка — гипотенуза, вертикальная проекция — прилежащий катет.',
          'The rope is the hypotenuse; its vertical projection is the adjacent leg.',
        ),
        S('$4\\cos 30^\\circ-4\\cos 60^\\circ$'),
      ),
      // heights by the Pythagorean theorem from the horizontal offsets
      'sqrt(16 - (4*sin(pi/6))**2) - sqrt(16 - (4*sin(pi/3))**2)',
      '2*sqrt(3) - 2',
    ),
    {
      figure: fig(
        "Osilgan arg'imchoq: arqon 4 m, chapga 60° og'ganda B₂, o'ngga 30° og'ganda B₁ nuqta",
        'Качели: верёвка 4 м, при отклонении на 60° влево точка B₂, на 30° вправо — B₁',
        'A swing with a 4 m rope: point B₂ at 60° to the left, point B₁ at 30° to the right',
        [
          sg([-1.2, 0], [1.2, 0], { bold: true }),
          sg([0, 0], [-3.464, -2]),
          sg([0, 0], [2, -3.464]),
          dash([0, 0], [0, -4]),
          { t: 'arc', c: [0, 0], rx: 4, ry: 4, from: 210, to: 300, dash: true },
          ang([0, 0], [-3.464, -2], [0, -4], '60°'),
          ang([0, 0], [0, -4], [2, -3.464], undefined, 2),
          tx(0.65, -2.3, '30°'),
          dot([-3.464, -2]),
          dot([2, -3.464]),
          tx(-3.464, -2, 'B₂', 'w'),
          tx(2, -3.464, 'B₁', 'e'),
          tx(1.25, -1.9, '4', 'e'),
          tx(-1.9, -0.9, '4', 'nw'),
        ],
        240,
      ),
    },
  ),
  past(
    59,
    'att-binomial',
    3,
    mcn(
      T(
        "$\\left(x^3-\\frac{2}{x^2}\\right)^n$ yoyilmasidagi barcha hadlar koeffitsiyentlarining o'rta arifmetigi $0{,}2$ ga teng. Yoyilmada nechta had bor?",
        'Среднее арифметическое коэффициентов всех членов разложения $\\left(x^3-\\frac{2}{x^2}\\right)^n$ равно $0{,}2$. Сколько членов в разложении?',
        'The arithmetic mean of the coefficients of all terms in the expansion of $\\left(x^3-\\frac{2}{x^2}\\right)^n$ is $0.2$. How many terms does the expansion have?',
      ),
      5,
      [4, 6, 10],
      [
        T(
          "Koeffitsiyentlar yig'indisi $x=1$ dagi qiymatga teng: $(1-2)^n=(-1)^n$.",
          'Сумма коэффициентов равна значению при $x=1$: $(1-2)^n=(-1)^n$.',
          'The sum of the coefficients is the value at $x=1$: $(1-2)^n=(-1)^n$.',
        ),
        T(
          "Yoyilmada $n+1$ ta had bor, demak o'rta arifmetik $\\frac{(-1)^n}{n+1}=\\frac{1}{5}$.",
          'В разложении $n+1$ член, значит среднее равно $\\frac{(-1)^n}{n+1}=\\frac{1}{5}$.',
          'The expansion has $n+1$ terms, so the mean is $\\frac{(-1)^n}{n+1}=\\frac{1}{5}$.',
        ),
        T(
          "O'rta qiymat musbat, demak $n$ juft; $n+1=5$, $n=4$ (juft — mos). Hadlar soni $5$.",
          'Среднее положительно, значит $n$ чётно; $n+1=5$, $n=4$ (чётно, подходит). Членов $5$.',
          'The mean is positive, so $n$ is even; $n+1=5$, $n=4$ (even, fits). There are $5$ terms.',
        ),
      ],
      H(
        T(
          "Koeffitsiyentlar yig'indisini topish uchun $x$ ga qanday qiymat berish kerak?",
          'Какое значение надо дать $x$, чтобы получить сумму коэффициентов?',
          'Which value of $x$ gives the sum of the coefficients?',
        ),
        T(
          "$n$-darajali binom yoyilmasida $n+1$ ta had bo'ladi.",
          'В разложении бинома степени $n$ содержится $n+1$ член.',
          'The expansion of a binomial to the power $n$ has $n+1$ terms.',
        ),
        S('$\\frac{(-1)^n}{n+1}=\\frac{1}{5}$'),
      ),
      '[n + 1 for n in [1,2,3,4,5,6,7,8,9,10,11,12] if ((x**3 - 2/x**2)**n).subs(x, 1)/Integer(n + 1) == Rational(1, 5)][0]',
    ),
  ),
  past(
    60,
    'att-combinatorics',
    3,
    mcn(
      T(
        "Futbol jamoasida $1$ darvozabon, bir qatorda $3$ himoyachi, bir qatorda $5$ yarim himoyachi va bir qatorda $2$ hujumchi bor. Darvozabonning joyi o'zgarmaydi, qolganlar faqat o'z qatorida joy almashadi. Yarim himoyachilar Hasan va Husan yonma-yon turmasligi kerak. O'yinchilarni necha xil usulda joylashtirish mumkin?",
        'В футбольной команде вратарь, ряд из $3$ защитников, ряд из $5$ полузащитников и ряд из $2$ нападающих. Вратарь не меняет места, остальные переставляются только внутри своего ряда. Полузащитники Хасан и Хусан не должны стоять рядом. Сколькими способами можно расставить игроков?',
        'A football team has a goalkeeper, a row of $3$ defenders, a row of $5$ midfielders and a row of $2$ forwards. The goalkeeper stays in place; the others may change places only within their row. The midfielders Hasan and Husan must not stand next to each other. In how many ways can the players be placed?',
      ),
      864,
      [144, 432, 576],
      [
        T(
          'Himoyachilar: $3!=6$ usul, hujumchilar: $2!=2$ usul, darvozabon: $1$ usul.',
          'Защитники: $3!=6$ способов, нападающие: $2!=2$, вратарь: $1$ способ.',
          'Defenders: $3!=6$ ways, forwards: $2!=2$ ways, goalkeeper: $1$ way.',
        ),
        T(
          "Yarim himoyachilar jami $5!=120$ usulda turadi. Hasan va Husan yonma-yon bo'lgan holatlar: $2\\cdot 4!=48$.",
          'Полузащитники всего: $5!=120$. Хасан и Хусан рядом: $2\\cdot 4!=48$.',
          'Midfielders: $5!=120$ ways in all. Hasan and Husan are side by side in $2\\cdot 4!=48$ of them.',
        ),
        S('$120-48=72$'),
        S('$6\\cdot 2\\cdot 72=864$'),
      ],
      H(
        T(
          "Har bir qatorni alohida sanab, natijalarni ko'paytiring.",
          'Сосчитайте каждый ряд отдельно и перемножьте результаты.',
          'Count each row separately and multiply the results.',
        ),
        T(
          '«Yonma-yon emas» = barcha joylashuvlar minus yonma-yon turganlari.',
          '«Не рядом» = все расстановки минус те, где они рядом.',
          "'Not adjacent' = all arrangements minus those where they are adjacent.",
        ),
        S('$2!\\cdot 3!\\cdot(5!-2\\cdot 4!)$'),
      ),
      // places of Hasan and Husan by enumeration, the other three midfielders in 3! ways
      '[1 for a in [1,2,3,4,5] for b in [1,2,3,4,5] if Abs(a - b) > 1].count(1)*6*6*2',
    ),
  ),
  past(
    61,
    'att-integral',
    4,
    mcf(
      T(
        "$y=\\frac{x^2}{2}$, $y=8$ va $x=0$ chiziqlar bilan chegaralangan birinchi chorakdagi sohani $y=kx$ to'g'ri chiziq yuzalari nisbati $2:1$ bo'lgan ikki qismga bo'ladi. $k$ ning barcha qiymatlari yig'indisini toping.",
        'Область в первой четверти, ограниченную линиями $y=\\frac{x^2}{2}$, $y=8$ и $x=0$, прямая $y=kx$ делит на две части с отношением площадей $2:1$. Найдите сумму всех значений $k$.',
        'The region in the first quadrant bounded by $y=\\frac{x^2}{2}$, $y=8$ and $x=0$ is divided by the line $y=kx$ into two parts with areas in the ratio $2:1$. Find the sum of all values of $k$.',
      ),
      [27, 4],
      [
        [9, 2],
        [9, 4],
        [6, 1],
      ],
      [
        T(
          'Parabola $y=8$ ni $x=4$ da kesadi. Soha yuzi: $\\int\\limits_0^4\\left(8-\\frac{x^2}{2}\\right)dx=32-\\frac{32}{3}=\\frac{64}{3}$.',
          'Парабола пересекает $y=8$ при $x=4$. Площадь: $\\int\\limits_0^4\\left(8-\\frac{x^2}{2}\\right)dx=32-\\frac{32}{3}=\\frac{64}{3}$.',
          'The parabola meets $y=8$ at $x=4$. The area is $\\int\\limits_0^4\\left(8-\\frac{x^2}{2}\\right)dx=32-\\frac{32}{3}=\\frac{64}{3}$.',
        ),
        T(
          "$k\\ge 2$ bo'lsa, chiziq $y=8$ ni $x=\\frac{8}{k}\\le 4$ da kesadi va yuzi $\\frac{1}{2}\\cdot 8\\cdot\\frac{8}{k}=\\frac{32}{k}$ bo'lgan uchburchak ajratadi.",
          'При $k\\ge 2$ прямая пересекает $y=8$ в точке $x=\\frac{8}{k}\\le 4$ и отсекает треугольник площади $\\frac{1}{2}\\cdot 8\\cdot\\frac{8}{k}=\\frac{32}{k}$.',
          'If $k\\ge 2$ the line meets $y=8$ at $x=\\frac{8}{k}\\le 4$ and cuts off a triangle of area $\\frac{1}{2}\\cdot 8\\cdot\\frac{8}{k}=\\frac{32}{k}$.',
        ),
        S(
          '$\\frac{32}{k}=\\frac{64}{9}\\Rightarrow k=\\frac{9}{2};\\qquad\\frac{32}{k}=\\frac{128}{9}\\Rightarrow k=\\frac{9}{4}$',
        ),
        T(
          "$0<k<2$ bo'lsa, parabola bilan chiziq orasidagi qism $\\int\\limits_0^{2k}\\left(kx-\\frac{x^2}{2}\\right)dx=\\frac{2k^3}{3}<\\frac{16}{3}$, bu $\\frac{64}{9}$ dan kichik, demak boshqa qiymat yo'q.",
          'При $0<k<2$ часть между прямой и параболой равна $\\int\\limits_0^{2k}\\left(kx-\\frac{x^2}{2}\\right)dx=\\frac{2k^3}{3}<\\frac{16}{3}$, это меньше $\\frac{64}{9}$, других значений нет.',
          'If $0<k<2$ the part between the line and the parabola is $\\int\\limits_0^{2k}\\left(kx-\\frac{x^2}{2}\\right)dx=\\frac{2k^3}{3}<\\frac{16}{3}$, less than $\\frac{64}{9}$, so there are no other values.',
        ),
        S('$\\frac{9}{2}+\\frac{9}{4}=\\frac{27}{4}$'),
      ],
      H(
        T(
          'Butun soha yuzini toping va uning uchdan birini hisoblang.',
          'Найдите площадь всей области и треть от неё.',
          'Find the area of the region and one third of it.',
        ),
        T(
          "$Oy$ o'qi yonidagi qism — uchburchak; u kichik ham, katta ham qism bo'lishi mumkin.",
          'Часть у оси $Oy$ — треугольник; он может быть и меньшей, и большей частью.',
          'The part next to the $y$-axis is a triangle; it can be the smaller or the larger part.',
        ),
        S(
          '$\\frac{32}{k}=\\frac{1}{3}\\cdot\\frac{64}{3},\\quad\\frac{32}{k}=\\frac{2}{3}\\cdot\\frac{64}{3}$',
        ),
      ),
      sumL(
        '[solve(Eq((8 - k*x).integrate((x, 0, 8/k)), n*(8 - x**2/2).integrate((x, 0, 4))/3), k)[0] for n in [1, 2]]',
      ),
    ),
    {
      figure: fig(
        "y = x²/2 parabola, y = 8 va x = 0 bilan chegaralangan soha bo'yalgan; y = kx chiziq uni ikkiga bo'ladi",
        'Закрашена область между y = x²/2, y = 8 и x = 0; прямая y = kx делит её на две части',
        'The region between y = x²/2, y = 8 and x = 0 is shaded; the line y = kx divides it',
        [
          { t: 'axes', x: [-1.5, 6], y: [-1, 9.6] },
          { t: 'curve', p: [...graph((x) => (x * x) / 2, 0, 4), [0, 8]], shade: true },
          { t: 'curve', p: graph((x) => (x * x) / 2, 0, 4.25) },
          sg([0, 8], [5.4, 8]),
          sg([0, 0], [2.05, 9.225]),
          tx(0, 8, '8', 'w'),
          tx(2.05, 9.225, 'y = kx', 'e'),
          tx(3.2, 5.12, 'y = x²/2', 'se'),
        ],
        240,
      ),
    },
  ),
  past(
    62,
    'att-derivative',
    4,
    mcn(
      T(
        "$f(x)=\\begin{cases}ax+12,&x\\ge -2\\\\bx^2,&x<-2\\end{cases}$ funksiya $x=-2$ nuqtada hosilaga ega. $f'(a)+f'(b)$ ni toping.",
        "Функция $f(x)=\\begin{cases}ax+12,&x\\ge -2\\\\bx^2,&x<-2\\end{cases}$ имеет производную в точке $x=-2$. Найдите $f'(a)+f'(b)$.",
        "The function $f(x)=\\begin{cases}ax+12,&x\\ge -2\\\\bx^2,&x<-2\\end{cases}$ has a derivative at $x=-2$. Find $f'(a)+f'(b)$.",
      ),
      30,
      [18, 24, -6],
      [
        T(
          'Hosilalar tengligi: $a=2b\\cdot(-2)=-4b$.',
          'Равенство производных: $a=2b\\cdot(-2)=-4b$.',
          'Equal derivatives: $a=2b\\cdot(-2)=-4b$.',
        ),
        T(
          "Uzluksizlik: $-2a+12=4b$. $a=-4b$ ni qo'yamiz: $8b+12=4b$, $b=-3$, $a=12$.",
          'Непрерывность: $-2a+12=4b$. Подставим $a=-4b$: $8b+12=4b$, $b=-3$, $a=12$.',
          'Continuity: $-2a+12=4b$. Substitute $a=-4b$: $8b+12=4b$, $b=-3$, $a=12$.',
        ),
        T(
          "$a=12\\ge -2$: $f'(12)=a=12$. $b=-3<-2$: $f'(-3)=2b\\cdot b=2\\cdot 9=18$.",
          "$a=12\\ge -2$: $f'(12)=a=12$. $b=-3<-2$: $f'(-3)=2b\\cdot b=2\\cdot 9=18$.",
          "$a=12\\ge -2$: $f'(12)=a=12$. $b=-3<-2$: $f'(-3)=2b\\cdot b=2\\cdot 9=18$.",
        ),
        S("$f'(a)+f'(b)=12+18=30$"),
      ],
      H(
        T(
          '$x=-2$ da ikki shart yozing: uzluksizlik va hosilalar tengligi.',
          'Запишите при $x=-2$ два условия: непрерывность и равенство производных.',
          'Write two conditions at $x=-2$: continuity and equal derivatives.',
        ),
        T(
          "$a$ va $b$ topilgach, har biri qaysi bo'lakka tushishini aniqlang.",
          'Найдя $a$ и $b$, определите, на какой участок попадает каждое число.',
          'Once $a$ and $b$ are found, decide which piece each of them falls into.',
        ),
        S("$a=12,\\ b=-3:\\ f'(12)=a,\\ f'(-3)=2b\\cdot(-3)$"),
      ),
      '(lambda s: s[a] + 2*s[b]*s[b])(solve([Eq(-2*a + 12, 4*b), Eq(a, -4*b)], [a, b]))',
    ),
  ),
  past(
    63,
    'att-equations',
    3,
    mcn(
      T(
        "$\\frac{\\sqrt{x^2-5x+8}}{3-x}\\ge 1$ tengsizlikning butun yechimlari yig'indisini toping.",
        'Найдите сумму целых решений неравенства $\\frac{\\sqrt{x^2-5x+8}}{3-x}\\ge 1$.',
        'Find the sum of the integer solutions of $\\frac{\\sqrt{x^2-5x+8}}{3-x}\\ge 1$.',
      ),
      3,
      [2, 5, 6],
      [
        T(
          '$x^2-5x+8$ ning diskriminanti $25-32<0$, demak ildiz doim aniqlangan va musbat.',
          'Дискриминант $x^2-5x+8$ равен $25-32<0$, значит корень всегда определён и положителен.',
          'The discriminant of $x^2-5x+8$ is $25-32<0$, so the root is always defined and positive.',
        ),
        T(
          "Kasr $1$ dan kichik emas, demak $3-x>0$, $x<3$. Ikkala tomonni $3-x$ ga ko'paytiramiz: $\\sqrt{x^2-5x+8}\\ge 3-x$.",
          'Дробь не меньше $1$, значит $3-x>0$, $x<3$. Умножаем на $3-x$: $\\sqrt{x^2-5x+8}\\ge 3-x$.',
          'The fraction is at least $1$, so $3-x>0$, $x<3$. Multiply by $3-x$: $\\sqrt{x^2-5x+8}\\ge 3-x$.',
        ),
        S('$x^2-5x+8\\ge 9-6x+x^2\\Rightarrow x\\ge 1$'),
        T(
          "Yechim $1\\le x<3$; butun sonlar $1$ va $2$, yig'indisi $3$.",
          'Решение $1\\le x<3$; целые числа $1$ и $2$, сумма $3$.',
          'The solution is $1\\le x<3$; the integers are $1$ and $2$, their sum is $3$.',
        ),
      ],
      H(
        T(
          "Maxrajning ishorasi qanday bo'lishi kerak?",
          'Какой знак должен быть у знаменателя?',
          'What sign must the denominator have?',
        ),
        T(
          "Maxraj musbat bo'lganda unga ko'paytirib, ikkala tomonni kvadratga oshiring.",
          'При положительном знаменателе умножьте на него и возведите обе части в квадрат.',
          'With a positive denominator multiply by it and square both sides.',
        ),
        S('$x<3,\\quad x^2-5x+8\\ge(3-x)^2$'),
      ),
      sumL(`[n for n in ${pyRange(-9, 9)} if n != 3 and sqrt(n*n - 5*n + 8)/(3 - n) >= 1]`),
    ),
  ),
  past(
    64,
    'att-combinatorics',
    2,
    mcn(
      T(
        "Ikki shaxmatchi $3$ ta partiya o'ynadi: g'alaba $1$ ball, durang $0{,}5$ ball, mag'lubiyat $0$ ball. Umumiy hisob $1{,}5:1{,}5$ bo'ldi, uchinchi partiyada Rustam yutgani ma'lum. Partiyalar natijalari ketma-ketligi necha xil bo'lishi mumkin?",
        'Два шахматиста сыграли $3$ партии: победа — $1$ очко, ничья — $0{,}5$, поражение — $0$. Итоговый счёт $1{,}5:1{,}5$, причём третью партию выиграл Рустам. Сколько различных последовательностей результатов партий возможно?',
        'Two chess players played $3$ games: a win gives $1$ point, a draw $0.5$, a loss $0$. The final score is $1.5:1.5$, and Rustam won the third game. How many different sequences of game results are possible?',
      ),
      2,
      [3, 4, 5],
      [
        T(
          'Rustam jami $1{,}5$ ball oldi, uchinchi partiyada $1$ ball, demak dastlabki ikki partiyada $0{,}5$ ball.',
          'Рустам набрал $1{,}5$ очка, из них $1$ в третьей партии, значит в первых двух — $0{,}5$ очка.',
          'Rustam has $1.5$ points, $1$ of them from the third game, so $0.5$ points from the first two.',
        ),
        T(
          "$0{,}5$ ball ikki partiyada faqat bitta durang va bitta mag'lubiyat bilan chiqadi.",
          '$0{,}5$ очка в двух партиях даёт только одна ничья и одно поражение.',
          'In two games $0.5$ points come only from one draw and one loss.',
        ),
        T(
          "Ular ikki tartibda bo'lishi mumkin: durang — mag'lubiyat yoki mag'lubiyat — durang. Javob: $2$.",
          'Возможны два порядка: ничья — поражение или поражение — ничья. Ответ: $2$.',
          'There are two orders: draw then loss, or loss then draw. Answer: $2$.',
        ),
      ],
      H(
        T(
          "Uchinchi partiya natijasi ma'lum; uni hisobdan ayiring.",
          'Результат третьей партии известен; вычтите его из счёта.',
          'The result of the third game is known; take it off the score.',
        ),
        T(
          'Rustam dastlabki ikki partiyada necha ball olgan?',
          'Сколько очков набрал Рустам в первых двух партиях?',
          'How many points did Rustam get in the first two games?',
        ),
        T(
          "Bitta durang va bitta mag'lubiyatning tartiblarini sanang.",
          'Сосчитайте порядки одной ничьей и одного поражения.',
          'Count the orders of one draw and one loss.',
        ),
      ),
      '[1 for a in [0, Rational(1,2), 1] for b in [0, Rational(1,2), 1] if a + b + 1 == Rational(3,2)].count(1)',
    ),
  ),
  past(
    65,
    'att-quadrilaterals',
    4,
    mcn(
      T(
        '$ABCD$ teng yonli trapetsiyada $BC\\parallel AD$, $AB=CD=2\\sqrt{5}$, $\\angle BAD=\\alpha$, $\\operatorname{tg}\\alpha=3$. $AB$ tomonda $E$ nuqta olingan: $AE=\\frac{1}{6}AB$, $DE=5$. Trapetsiyaning yuzini toping.',
        'В равнобедренной трапеции $ABCD$ $BC\\parallel AD$, $AB=CD=2\\sqrt{5}$, $\\angle BAD=\\alpha$, $\\operatorname{tg}\\alpha=3$. На стороне $AB$ взята точка $E$: $AE=\\frac{1}{6}AB$, $DE=5$. Найдите площадь трапеции.',
        'In the isosceles trapezoid $ABCD$ $BC\\parallel AD$, $AB=CD=2\\sqrt{5}$, $\\angle BAD=\\alpha$, $\\tan\\alpha=3$. Point $E$ on $AB$ satisfies $AE=\\frac{1}{6}AB$, $DE=5$. Find the area of the trapezoid.',
      ),
      16,
      [12, 20, 24],
      [
        T(
          '$\\operatorname{tg}\\alpha=3$: $\\cos\\alpha=\\frac{1}{\\sqrt{10}}$, $\\sin\\alpha=\\frac{3}{\\sqrt{10}}$. Balandlik $h=2\\sqrt{5}\\cdot\\frac{3}{\\sqrt{10}}=3\\sqrt{2}$, $AB$ ning $AD$ dagi proyeksiyasi $2\\sqrt{5}\\cdot\\frac{1}{\\sqrt{10}}=\\sqrt{2}$.',
          '$\\operatorname{tg}\\alpha=3$: $\\cos\\alpha=\\frac{1}{\\sqrt{10}}$, $\\sin\\alpha=\\frac{3}{\\sqrt{10}}$. Высота $h=2\\sqrt{5}\\cdot\\frac{3}{\\sqrt{10}}=3\\sqrt{2}$, проекция $AB$ на $AD$ равна $2\\sqrt{5}\\cdot\\frac{1}{\\sqrt{10}}=\\sqrt{2}$.',
          '$\\tan\\alpha=3$: $\\cos\\alpha=\\frac{1}{\\sqrt{10}}$, $\\sin\\alpha=\\frac{3}{\\sqrt{10}}$. The height is $h=2\\sqrt{5}\\cdot\\frac{3}{\\sqrt{10}}=3\\sqrt{2}$ and the projection of $AB$ on $AD$ is $2\\sqrt{5}\\cdot\\frac{1}{\\sqrt{10}}=\\sqrt{2}$.',
        ),
        T(
          '$E$ ning $AD$ dan balandligi $\\frac{h}{6}=\\frac{\\sqrt{2}}{2}$, $E$ ning $AD$ dagi proyeksiyasi $P$ uchun $AP=\\frac{\\sqrt{2}}{6}$.',
          'Высота точки $E$ над $AD$ равна $\\frac{h}{6}=\\frac{\\sqrt{2}}{2}$, для проекции $P$ точки $E$ на $AD$ имеем $AP=\\frac{\\sqrt{2}}{6}$.',
          'The height of $E$ above $AD$ is $\\frac{h}{6}=\\frac{\\sqrt{2}}{2}$, and its projection $P$ on $AD$ satisfies $AP=\\frac{\\sqrt{2}}{6}$.',
        ),
        S(
          '$PD=\\sqrt{5^2-\\frac{1}{2}}=\\sqrt{\\frac{49}{2}}=\\frac{7\\sqrt{2}}{2},\\quad AD=\\frac{\\sqrt{2}}{6}+\\frac{7\\sqrt{2}}{2}=\\frac{11\\sqrt{2}}{3}$',
        ),
        S('$BC=AD-2\\sqrt{2}=\\frac{5\\sqrt{2}}{3}$'),
        S('$S=\\frac{AD+BC}{2}\\cdot h=\\frac{8\\sqrt{2}}{3}\\cdot 3\\sqrt{2}=16$'),
      ],
      H(
        T(
          '$\\operatorname{tg}\\alpha$ dan $\\sin\\alpha$ va $\\cos\\alpha$ ni toping, keyin balandlikni hisoblang.',
          'Из $\\operatorname{tg}\\alpha$ найдите $\\sin\\alpha$ и $\\cos\\alpha$, затем высоту.',
          'From $\\tan\\alpha$ find $\\sin\\alpha$ and $\\cos\\alpha$, then the height.',
        ),
        T(
          '$E$ dan $AD$ ga perpendikulyar tushiring va $DE=5$ dan foydalaning.',
          'Опустите из $E$ перпендикуляр на $AD$ и используйте $DE=5$.',
          'Drop a perpendicular from $E$ to $AD$ and use $DE=5$.',
        ),
        S('$h=3\\sqrt{2},\\ AD=\\frac{11\\sqrt{2}}{3},\\ BC=AD-2\\sqrt{2}$'),
      ),
      // law of cosines in triangle AED for AD
      '(lambda d: (d - sqrt(2))*3*sqrt(2))(max(solve(Eq(x**2 + Rational(5,9) - 2*x*sqrt(5)/3/sqrt(10), 25), x)))',
    ),
    {
      figure: fig(
        'Teng yonli ABCD trapetsiya, AB = CD = 2√5, E nuqta AB da A ga yaqin, DE = 5, A burchak α',
        'Равнобедренная трапеция ABCD, AB = CD = 2√5, E на AB ближе к A, DE = 5, угол A равен α',
        'Isosceles trapezoid ABCD, AB = CD = 2√5, E on AB near A, DE = 5, angle A is α',
        [
          poly([
            [0, 0],
            [1.414, 4.243],
            [3.771, 4.243],
            [5.185, 0],
          ]),
          sg([0.236, 0.707], [5.185, 0]),
          ang([0, 0], [5.185, 0], [1.414, 4.243], 'α'),
          tx(0, 0, 'A', 'sw'),
          tx(1.414, 4.243, 'B', 'nw'),
          tx(3.771, 4.243, 'C', 'ne'),
          tx(5.185, 0, 'D', 'se'),
          tx(0.236, 0.707, 'E', 'w'),
          tx(0.85, 2.55, '2√5', 'w'),
          tx(4.45, 2.2, '2√5', 'e'),
          tx(2.9, 0.327, '5', 'n'),
        ],
      ),
    },
  ),
  past(
    66,
    'att-parameters',
    4,
    mcn(
      T(
        "$x^2-6|x+1|=a$ tenglama kamida $3$ ta yechimga ega bo'ladigan barcha butun $a$ lar yig'indisini toping.",
        'Найдите сумму всех целых $a$, при которых уравнение $x^2-6|x+1|=a$ имеет не менее $3$ решений.',
        'Find the sum of all integers $a$ for which the equation $x^2-6|x+1|=a$ has at least $3$ solutions.',
      ),
      -5,
      [-6, -3, -2],
      [
        T(
          '$f(x)=x^2-6|x+1|$. $x\\ge -1$ da $f=x^2-6x-6=(x-3)^2-15$; $x<-1$ da $f=x^2+6x+6=(x+3)^2-3$.',
          '$f(x)=x^2-6|x+1|$. При $x\\ge -1$ $f=x^2-6x-6=(x-3)^2-15$; при $x<-1$ $f=x^2+6x+6=(x+3)^2-3$.',
          '$f(x)=x^2-6|x+1|$. For $x\\ge -1$ $f=x^2-6x-6=(x-3)^2-15$; for $x<-1$ $f=x^2+6x+6=(x+3)^2-3$.',
        ),
        T(
          'Demak $f$ ning minimumlari: $f(3)=-15$, $f(-3)=-3$; ular orasidagi maksimum $f(-1)=1$.',
          'Значит, минимумы: $f(3)=-15$, $f(-3)=-3$; между ними максимум $f(-1)=1$.',
          'So the minima are $f(3)=-15$ and $f(-3)=-3$; between them there is a maximum $f(-1)=1$.',
        ),
        T(
          "$y=a$ gorizontal chiziq grafikni: $-3<a<1$ da $4$ marta, $a=-3$ va $a=1$ da $3$ marta, boshqa hollarda ko'pi bilan $2$ marta kesadi.",
          'Прямая $y=a$ пересекает график: при $-3<a<1$ — $4$ раза, при $a=-3$ и $a=1$ — $3$ раза, иначе не более $2$ раз.',
          'The line $y=a$ meets the graph $4$ times for $-3<a<1$, $3$ times for $a=-3$ and $a=1$, and at most twice otherwise.',
        ),
        S('$-3-2-1+0+1=-5$'),
      ],
      H(
        T(
          '$y=x^2-6|x+1|$ grafigini va $y=a$ gorizontal chiziqni tasavvur qiling.',
          'Представьте график $y=x^2-6|x+1|$ и горизонтальную прямую $y=a$.',
          'Imagine the graph of $y=x^2-6|x+1|$ and the horizontal line $y=a$.',
        ),
        T(
          'Modulni ochib, ikkala parabolaning uchlarini va ular tutashgan nuqtani toping.',
          'Раскройте модуль, найдите вершины двух парабол и точку их стыка.',
          'Remove the absolute value; find the vertices of the two parabolas and the point where they join.',
        ),
        S('$f(-3)=-3,\\ f(-1)=1:\\quad -3\\le a\\le 1$'),
      ),
      sumL(
        `[a for a in ${pyRange(-20, 8)} if a >= min([n**2 - 6*Abs(n + 1) for n in [-7,-6,-5,-4,-3,-2]]) and a <= (-1)**2]`,
      ),
    ),
  ),
  past(
    67,
    'att-trigonometry',
    4,
    mc(
      T(
        "$2\\sin^2x+\\sin x+\\frac{1}{\\sin x}+\\frac{2}{\\sin^2x}=6$ tenglamaning $[-\\pi;\\pi]$ kesmadagi ildizlari yig'indisini toping.",
        'Найдите сумму корней уравнения $2\\sin^2x+\\sin x+\\frac{1}{\\sin x}+\\frac{2}{\\sin^2x}=6$ на отрезке $[-\\pi;\\pi]$.',
        'Find the sum of the roots of $2\\sin^2x+\\sin x+\\frac{1}{\\sin x}+\\frac{2}{\\sin^2x}=6$ on $[-\\pi,\\pi]$.',
      ),
      '$-\\frac{\\pi}{2}$',
      ['$0$', '$\\frac{\\pi}{2}$', '$-\\pi$'],
      [
        T(
          '$t=\\sin x+\\frac{1}{\\sin x}$ deb olamiz, u holda $\\sin^2x+\\frac{1}{\\sin^2x}=t^2-2$.',
          'Пусть $t=\\sin x+\\frac{1}{\\sin x}$, тогда $\\sin^2x+\\frac{1}{\\sin^2x}=t^2-2$.',
          'Let $t=\\sin x+\\frac{1}{\\sin x}$; then $\\sin^2x+\\frac{1}{\\sin^2x}=t^2-2$.',
        ),
        S('$2(t^2-2)+t=6\\Rightarrow 2t^2+t-10=0\\Rightarrow t=2,\\ t=-\\frac{5}{2}$'),
        T(
          '$t=2$: $(\\sin x-1)^2=0$, $\\sin x=1$, $x=\\frac{\\pi}{2}$.',
          '$t=2$: $(\\sin x-1)^2=0$, $\\sin x=1$, $x=\\frac{\\pi}{2}$.',
          '$t=2$: $(\\sin x-1)^2=0$, $\\sin x=1$, $x=\\frac{\\pi}{2}$.',
        ),
        T(
          "$t=-\\frac{5}{2}$: $2\\sin^2x+5\\sin x+2=0$, $\\sin x=-\\frac{1}{2}$ ($\\sin x=-2$ bo'lmaydi), $x=-\\frac{\\pi}{6}$ va $x=-\\frac{5\\pi}{6}$.",
          '$t=-\\frac{5}{2}$: $2\\sin^2x+5\\sin x+2=0$, $\\sin x=-\\frac{1}{2}$ ($\\sin x=-2$ невозможно), $x=-\\frac{\\pi}{6}$ и $x=-\\frac{5\\pi}{6}$.',
          '$t=-\\frac{5}{2}$: $2\\sin^2x+5\\sin x+2=0$, $\\sin x=-\\frac{1}{2}$ ($\\sin x=-2$ is impossible), $x=-\\frac{\\pi}{6}$ and $x=-\\frac{5\\pi}{6}$.',
        ),
        S('$\\frac{\\pi}{2}-\\frac{\\pi}{6}-\\frac{5\\pi}{6}=-\\frac{\\pi}{2}$'),
      ],
      H(
        T(
          "O'zaro teskari ifodalarni juftlab guruhlang.",
          'Сгруппируйте взаимно обратные выражения парами.',
          'Group the reciprocal expressions in pairs.',
        ),
        S('$t=\\sin x+\\frac{1}{\\sin x}$'),
        T(
          '$2t^2+t-10=0$; keyin $\\sin x=1$ va $\\sin x=-\\frac{1}{2}$ ni yeching.',
          '$2t^2+t-10=0$; затем решите $\\sin x=1$ и $\\sin x=-\\frac{1}{2}$.',
          '$2t^2+t-10=0$; then solve $\\sin x=1$ and $\\sin x=-\\frac{1}{2}$.',
        ),
      ),
      sumL(
        '[k*pi/6 for k in [-5,-4,-3,-2,-1,1,2,3,4,5] if simplify((lambda u: 2*u**2 + u + 1/u + 2/u**2 - 6)(sin(k*pi/6))) == 0]',
      ),
      '-pi/2',
    ),
  ),
];
