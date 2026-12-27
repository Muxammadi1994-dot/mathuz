/** Attestation, autumn 2026 (9–10 November): questions 25–46. */
import type { Figure, FigureItem, Pt } from '../../figure';
import { H, S, T, mcn, pyRange } from '../../programs/bank-kit';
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
/** point on the circle with centre 0 */
const pol = (r: number, d: number): Pt => [
  r3(r * Math.cos((d * Math.PI) / 180)),
  r3(r * Math.sin((d * Math.PI) / 180)),
];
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

export const autumn2026b: PastItem[] = [
  past(
    25,
    'att-triangles',
    4,
    mc(
      T(
        '$ABC$ uchburchakda $\\angle C=45^\\circ$, $\\angle B=75^\\circ$, $BC=4\\sqrt{6}$. $AA_1$ — mediana, $AH$ — balandlik. $AA_1H$ uchburchakning yuzini toping.',
        'В треугольнике $ABC$ $\\angle C=45^\\circ$, $\\angle B=75^\\circ$, $BC=4\\sqrt{6}$. $AA_1$ — медиана, $AH$ — высота. Найдите площадь треугольника $AA_1H$.',
        'In triangle $ABC$ $\\angle C=45^\\circ$, $\\angle B=75^\\circ$, $BC=4\\sqrt{6}$. $AA_1$ is a median and $AH$ is an altitude. Find the area of triangle $AA_1H$.',
      ),
      '$4+4\\sqrt{3}$',
      ['$2+2\\sqrt{3}$', '$8+4\\sqrt{3}$', '$4\\sqrt{3}$'],
      [
        T(
          '$\\angle A=180^\\circ-45^\\circ-75^\\circ=60^\\circ$. Sinuslar teoremasi: $AC=\\frac{BC\\sin 75^\\circ}{\\sin 60^\\circ}=8\\sqrt{2}\\cdot\\frac{\\sqrt{6}+\\sqrt{2}}{4}=4\\sqrt{3}+4$.',
          '$\\angle A=180^\\circ-45^\\circ-75^\\circ=60^\\circ$. По теореме синусов $AC=\\frac{BC\\sin 75^\\circ}{\\sin 60^\\circ}=8\\sqrt{2}\\cdot\\frac{\\sqrt{6}+\\sqrt{2}}{4}=4\\sqrt{3}+4$.',
          '$\\angle A=180^\\circ-45^\\circ-75^\\circ=60^\\circ$. By the law of sines $AC=\\frac{BC\\sin 75^\\circ}{\\sin 60^\\circ}=8\\sqrt{2}\\cdot\\frac{\\sqrt{6}+\\sqrt{2}}{4}=4\\sqrt{3}+4$.',
        ),
        T(
          "$ACH$ — teng yonli to'g'ri burchakli uchburchak ($\\angle C=45^\\circ$): $AH=CH=\\frac{AC}{\\sqrt{2}}=2\\sqrt{6}+2\\sqrt{2}$.",
          'Треугольник $ACH$ прямоугольный равнобедренный ($\\angle C=45^\\circ$): $AH=CH=\\frac{AC}{\\sqrt{2}}=2\\sqrt{6}+2\\sqrt{2}$.',
          'Triangle $ACH$ is right and isosceles ($\\angle C=45^\\circ$): $AH=CH=\\frac{AC}{\\sqrt{2}}=2\\sqrt{6}+2\\sqrt{2}$.',
        ),
        S('$CA_1=\\frac{BC}{2}=2\\sqrt{6},\\quad A_1H=CH-CA_1=2\\sqrt{2}$'),
        S(
          '$S=\\frac{1}{2}A_1H\\cdot AH=\\frac{1}{2}\\cdot 2\\sqrt{2}\\,(2\\sqrt{6}+2\\sqrt{2})=4\\sqrt{3}+4$',
        ),
      ],
      H(
        T(
          "$AA_1H$ to'g'ri burchakli uchburchak: $A_1H$ va $AH$ katetlarni toping.",
          'Треугольник $AA_1H$ прямоугольный: найдите катеты $A_1H$ и $AH$.',
          'Triangle $AA_1H$ is right-angled: find the legs $A_1H$ and $AH$.',
        ),
        T(
          "$\\angle C=45^\\circ$ bo'lgani uchun $AH=CH$; $AC$ ni sinuslar teoremasidan toping.",
          'Так как $\\angle C=45^\\circ$, то $AH=CH$; найдите $AC$ по теореме синусов.',
          'Since $\\angle C=45^\\circ$, $AH=CH$; find $AC$ by the law of sines.',
        ),
        S('$S=\\frac{1}{2}(CH-CA_1)\\cdot AH,\\quad CA_1=2\\sqrt{6}$'),
      ),
      '(lambda h: h*(h - 2*sqrt(6))/2)(4*sqrt(6)*tan(5*pi/12)/(1 + tan(5*pi/12)))',
      '4 + 4*sqrt(3)',
    ),
    {
      figure: fig(
        "ABC uchburchak: C burchak 45°, B burchak 75°, BC = 4√6; AA₁ mediana va AH balandlik orasidagi AA₁H uchburchak bo'yalgan",
        'Треугольник ABC: угол C 45°, угол B 75°, BC = 4√6; закрашен треугольник AA₁H между медианой AA₁ и высотой AH',
        'Triangle ABC: angle C 45°, angle B 75°, BC = 4√6; triangle AA₁H between the median AA₁ and the altitude AH is shaded',
        [
          poly([
            [0, 0],
            [9.798, 0],
            [7.727, 7.727],
          ]),
          poly(
            [
              [4.899, 0],
              [7.727, 0],
              [7.727, 7.727],
            ],
            true,
          ),
          right([7.727, 0], [4.899, 0], [7.727, 7.727]),
          ang([0, 0], [9.798, 0], [7.727, 7.727], '45°'),
          ang([9.798, 0], [0, 0], [7.727, 7.727], '75°'),
          tx(7.727, 7.727, 'A', 'n'),
          tx(9.798, 0, 'B', 'se'),
          tx(0, 0, 'C', 'sw'),
          tx(4.899, 0, 'A₁', 's'),
          tx(7.727, 0, 'H', 's'),
        ],
      ),
    },
  ),
  past(
    26,
    'att-circles',
    3,
    mc(
      T(
        '$ABC$ uchburchak aylanaga ichki chizilgan, $\\angle B=60^\\circ$, $AC=3\\sqrt{7}$. $B$ burchak bissektrisasi aylanani $D$ nuqtada kesadi. $AD$ ni toping.',
        'Треугольник $ABC$ вписан в окружность, $\\angle B=60^\\circ$, $AC=3\\sqrt{7}$. Биссектриса угла $B$ пересекает окружность в точке $D$. Найдите $AD$.',
        'Triangle $ABC$ is inscribed in a circle, $\\angle B=60^\\circ$, $AC=3\\sqrt{7}$. The bisector of angle $B$ meets the circle at $D$. Find $AD$.',
      ),
      '$\\sqrt{21}$',
      ['$\\sqrt{7}$', '$2\\sqrt{7}$', '$3\\sqrt{3}$'],
      [
        T(
          'Sinuslar teoremasi: $2R=\\frac{AC}{\\sin 60^\\circ}=\\frac{3\\sqrt{7}\\cdot 2}{\\sqrt{3}}=2\\sqrt{21}$.',
          'По теореме синусов $2R=\\frac{AC}{\\sin 60^\\circ}=\\frac{3\\sqrt{7}\\cdot 2}{\\sqrt{3}}=2\\sqrt{21}$.',
          'By the law of sines $2R=\\frac{AC}{\\sin 60^\\circ}=\\frac{3\\sqrt{7}\\cdot 2}{\\sqrt{3}}=2\\sqrt{21}$.',
        ),
        T(
          '$BD$ bissektrisa, demak $\\angle ABD=30^\\circ$ — $AD$ vatarga tiralgan ichki chizilgan burchak.',
          '$BD$ — биссектриса, значит вписанный угол, опирающийся на хорду $AD$, равен $\\angle ABD=30^\\circ$.',
          '$BD$ is the bisector, so the inscribed angle on the chord $AD$ is $\\angle ABD=30^\\circ$.',
        ),
        S('$AD=2R\\sin 30^\\circ=2\\sqrt{21}\\cdot\\frac{1}{2}=\\sqrt{21}$'),
      ],
      H(
        T(
          'Avval aylana radiusini toping.',
          'Сначала найдите радиус окружности.',
          'Find the radius of the circle first.',
        ),
        T(
          'Vatar uzunligi: $2R\\sin\\varphi$, bu yerda $\\varphi$ — vatarga tiralgan ichki chizilgan burchak.',
          'Длина хорды равна $2R\\sin\\varphi$, где $\\varphi$ — вписанный угол, опирающийся на хорду.',
          'A chord has length $2R\\sin\\varphi$, where $\\varphi$ is the inscribed angle on that chord.',
        ),
        S('$AD=2R\\sin 30^\\circ=R$'),
      ),
      // triangle ADC: AD = DC, angle D = 120 degrees
      'sqrt((3*sqrt(7))**2/(2 - 2*cos(2*pi/3)))',
      'sqrt(21)',
    ),
    {
      figure: fig(
        'Aylanaga ichki chizilgan ABC uchburchak, B burchak 60°, BD bissektrisa, AD vatar',
        'Треугольник ABC, вписанный в окружность, угол B 60°, биссектриса BD, хорда AD',
        'Triangle ABC inscribed in a circle, angle B 60°, bisector BD, chord AD',
        [
          { t: 'circle', c: [0, 0], r: 5 },
          poly([pol(5, 210), pol(5, 110), pol(5, 330)]),
          sg(pol(5, 110), pol(5, 270)),
          sg(pol(5, 210), pol(5, 270)),
          ang(pol(5, 110), pol(5, 210), pol(5, 270)),
          ang(pol(5, 110), pol(5, 270), pol(5, 330), undefined, 2),
          lb(pol(5, 210), 'A', 'w'),
          lb(pol(5, 110), 'B', 'n'),
          lb(pol(5, 330), 'C', 'e'),
          lb(pol(5, 270), 'D', 's'),
          tx(0.6, -2.5, '3√7', 'se'),
        ],
        240,
      ),
    },
  ),
  past(
    27,
    'att-quadrilaterals',
    4,
    mc(
      T(
        "$ABCD$ rombning $AC$ diagonalida $F$, $BD$ diagonalida $N$ nuqta olingan: $AF:FC=1:2$, $BN:ND=1:3$. $F$ va $N$ nuqtalar $BC$ tomonga perpendikulyar bitta to'g'ri chiziqda yotadi. $\\cos\\angle BAD=\\frac{1}{5}$, $NF=5$. Rombning yuzini toping.",
        'На диагоналях $AC$ и $BD$ ромба $ABCD$ взяты точки $F$ и $N$: $AF:FC=1:2$, $BN:ND=1:3$. Точки $F$ и $N$ лежат на одной прямой, перпендикулярной $BC$. $\\cos\\angle BAD=\\frac{1}{5}$, $NF=5$. Найдите площадь ромба.',
        'Points $F$ and $N$ lie on the diagonals $AC$ and $BD$ of rhombus $ABCD$: $AF:FC=1:2$, $BN:ND=1:3$. $F$ and $N$ lie on one line perpendicular to $BC$. $\\cos\\angle BAD=\\frac{1}{5}$, $NF=5$. Find the area of the rhombus.',
      ),
      '$60\\sqrt{6}$',
      ['$30\\sqrt{6}$', '$50\\sqrt{6}$', '$75\\sqrt{6}$'],
      [
        T(
          "$BC\\parallel AD$ tomonlar orasidagi balandlik $h$ bo'lsin. $NF\\perp BC$, demak $NF$ — $N$ va $F$ nuqtalarning $AD$ dan balandliklari farqi.",
          'Пусть $h$ — высота между сторонами $BC\\parallel AD$. Так как $NF\\perp BC$, то $NF$ — разность высот точек $N$ и $F$ над $AD$.',
          'Let $h$ be the height between the sides $BC\\parallel AD$. Since $NF\\perp BC$, $NF$ is the difference of the heights of $N$ and $F$ above $AD$.',
        ),
        T(
          '$AF=\\frac{1}{3}AC$, shuning uchun $F$ ning balandligi $\\frac{h}{3}$. $ND=\\frac{3}{4}BD$, shuning uchun $N$ ning balandligi $\\frac{3h}{4}$.',
          '$AF=\\frac{1}{3}AC$, поэтому высота точки $F$ равна $\\frac{h}{3}$. $ND=\\frac{3}{4}BD$, поэтому высота точки $N$ равна $\\frac{3h}{4}$.',
          '$AF=\\frac{1}{3}AC$, so $F$ is at height $\\frac{h}{3}$. $ND=\\frac{3}{4}BD$, so $N$ is at height $\\frac{3h}{4}$.',
        ),
        S('$NF=\\frac{3h}{4}-\\frac{h}{3}=\\frac{5h}{12}=5\\Rightarrow h=12$'),
        S(
          '$\\sin\\angle BAD=\\sqrt{1-\\frac{1}{25}}=\\frac{2\\sqrt{6}}{5},\\quad AB=\\frac{h}{\\sin\\angle BAD}=\\frac{60}{2\\sqrt{6}}=5\\sqrt{6}$',
        ),
        S('$S=AD\\cdot h=5\\sqrt{6}\\cdot 12=60\\sqrt{6}$'),
      ],
      H(
        T(
          '$NF$ kesma rombning balandligiga parallel. Nuqtalarning $AD$ dan balandliklarini solishtiring.',
          'Отрезок $NF$ параллелен высоте ромба. Сравните высоты точек над $AD$.',
          'The segment $NF$ is parallel to a height of the rhombus. Compare the heights of the points above $AD$.',
        ),
        T(
          "Diagonal bo'ylab nuqtaning balandligi uning uchdan masofasiga proporsional.",
          'Высота точки на диагонали пропорциональна её расстоянию от вершины.',
          'Along a diagonal the height of a point is proportional to its distance from the vertex.',
        ),
        S('$\\frac{3h}{4}-\\frac{h}{3}=5,\\quad S=\\frac{h^2}{\\sin\\angle BAD}$'),
      ),
      // the same through the half-diagonals p, q: NF^2 = p^2/9 + q^2/4, q^2 = 2p^2/3
      '(lambda p: 2*p*p*sqrt(Rational(2,3)))(5/sqrt(Rational(1,9) + Rational(2,3)/4))',
      '60*sqrt(6)',
    ),
    {
      figure: fig(
        "ABCD romb, AC va BD diagonallar; F nuqta AC da, N nuqta BD da, ular BC ga perpendikulyar to'g'ri chiziqda; bu chiziq BC ni E da kesadi",
        'Ромб ABCD с диагоналями; F на AC, N на BD, они лежат на прямой, перпендикулярной BC и пересекающей BC в точке E',
        'Rhombus ABCD with its diagonals; F on AC and N on BD lie on a line perpendicular to BC that meets BC at E',
        [
          poly([
            [0, 0],
            [2.449, 12],
            [14.697, 12],
            [12.247, 0],
          ]),
          sg([0, 0], [14.697, 12]),
          sg([2.449, 12], [12.247, 0]),
          sg([4.899, 12], [4.899, 0]),
          right([4.899, 12], [14.697, 12], [4.899, 0]),
          dot([4.899, 4]),
          dot([4.899, 9]),
          tx(0, 0, 'A', 'sw'),
          tx(2.449, 12, 'B', 'nw'),
          tx(14.697, 12, 'C', 'ne'),
          tx(12.247, 0, 'D', 'se'),
          tx(4.899, 12, 'E', 'n'),
          tx(4.899, 9, 'N', 'e'),
          tx(4.899, 4, 'F', 'se'),
          tx(4.899, 6.5, '5', 'e'),
        ],
      ),
    },
  ),
  past(
    28,
    'att-round-solids',
    2,
    mc(
      T(
        "Silindrga to'g'ri prizma ichki chizilgan, uning asosi — tomonlari $3$, $4$ va $5$ bo'lgan uchburchak. Silindrning balandligi $H=\\frac{4}{\\pi}$. Prizmaning hajmini toping.",
        'В цилиндр вписана прямая призма, основание которой — треугольник со сторонами $3$, $4$ и $5$. Высота цилиндра $H=\\frac{4}{\\pi}$. Найдите объём призмы.',
        'A right prism whose base is a triangle with sides $3$, $4$ and $5$ is inscribed in a cylinder of height $H=\\frac{4}{\\pi}$. Find the volume of the prism.',
      ),
      '$\\frac{24}{\\pi}$',
      ['$\\frac{12}{\\pi}$', '$\\frac{48}{\\pi}$', '$25$'],
      [
        T(
          "$3^2+4^2=5^2$, demak asos — to'g'ri burchakli uchburchak: $S=\\frac{3\\cdot 4}{2}=6$.",
          '$3^2+4^2=5^2$, значит основание — прямоугольный треугольник: $S=\\frac{3\\cdot 4}{2}=6$.',
          '$3^2+4^2=5^2$, so the base is a right triangle: $S=\\frac{3\\cdot 4}{2}=6$.',
        ),
        T(
          'Prizma silindrga ichki chizilgan, shuning uchun ularning balandliklari teng.',
          'Призма вписана в цилиндр, поэтому их высоты равны.',
          'The prism is inscribed in the cylinder, so their heights are equal.',
        ),
        S('$V=S\\cdot H=6\\cdot\\frac{4}{\\pi}=\\frac{24}{\\pi}$'),
      ],
      H(
        T(
          'Prizma hajmi: asos yuzi $\\times$ balandlik.',
          'Объём призмы: площадь основания $\\times$ высота.',
          'Volume of a prism: base area $\\times$ height.',
        ),
        T(
          "Asos to'g'ri burchakli uchburchak emasmi? Tomonlarini tekshiring.",
          'Не является ли основание прямоугольным треугольником? Проверьте стороны.',
          'Is the base a right triangle? Check its sides.',
        ),
        S('$V=\\frac{3\\cdot 4}{2}\\cdot\\frac{4}{\\pi}$'),
      ),
      // Heron's formula for 3, 4, 5
      'sqrt(6*(6 - 3)*(6 - 4)*(6 - 5))*4/pi',
      '24/pi',
    ),
  ),
  past(
    29,
    'att-round-solids',
    2,
    mc(
      T(
        "Asosi $10$ bo'lgan teng yonli uchburchak o'z simmetriya o'qi atrofida aylantirildi. Hosil bo'lgan jismning to'la sirti $90\\pi$. Uning hajmini toping.",
        'Равнобедренный треугольник с основанием $10$ вращают вокруг его оси симметрии. Полная поверхность полученного тела равна $90\\pi$. Найдите его объём.',
        'An isosceles triangle with base $10$ is rotated about its axis of symmetry. The total surface area of the solid is $90\\pi$. Find its volume.',
      ),
      '$100\\pi$',
      ['$75\\pi$', '$120\\pi$', '$300\\pi$'],
      [
        T(
          "Hosil bo'lgan jism — konus, uning asos radiusi $R=\\frac{10}{2}=5$.",
          'Полученное тело — конус с радиусом основания $R=\\frac{10}{2}=5$.',
          'The solid is a cone with base radius $R=\\frac{10}{2}=5$.',
        ),
        S('$\\pi R^2+\\pi Rl=90\\pi\\Rightarrow 25+5l=90\\Rightarrow l=13$'),
        S('$h=\\sqrt{l^2-R^2}=\\sqrt{169-25}=12$'),
        S('$V=\\frac{1}{3}\\pi R^2h=\\frac{1}{3}\\pi\\cdot 25\\cdot 12=100\\pi$'),
      ],
      H(
        T(
          "Aylantirishda qanday jism hosil bo'ladi va uning asos radiusi qancha?",
          'Какое тело получается и чему равен радиус его основания?',
          'What solid do you get and what is its base radius?',
        ),
        T(
          "To'la sirtdan yasovchini, keyin Pifagor teoremasidan balandlikni toping.",
          'Из полной поверхности найдите образующую, затем высоту по теореме Пифагора.',
          'Find the slant height from the surface area, then the height by the Pythagorean theorem.',
        ),
        S('$l=13,\\ h=12,\\ V=\\frac{1}{3}\\pi R^2h$'),
      ),
      '(lambda l: pi*25*sqrt(l**2 - 25)/3)((90 - 25)/Integer(5))',
      '100*pi',
    ),
  ),
  past(
    30,
    'att-quadrilaterals',
    4,
    mcn(
      T(
        "$ABCD$ trapetsiyada $BC\\parallel AD$, $BC=3$, $AD=4$; $E$ va $F$ — $AB$ va $CD$ yon tomonlarning o'rtalari. $K$ nuqta $CD$ tomonda yotadi, $AK$ kesma $EF$ ni $P$ nuqtada kesadi, $PF:PE=2:5$. $S_{AKD}=16$ bo'lsa, trapetsiyaning yuzini toping.",
        'В трапеции $ABCD$ $BC\\parallel AD$, $BC=3$, $AD=4$; $E$ и $F$ — середины боковых сторон $AB$ и $CD$. Точка $K$ лежит на стороне $CD$, отрезок $AK$ пересекает $EF$ в точке $P$, $PF:PE=2:5$. Найдите площадь трапеции, если $S_{AKD}=16$.',
        'In trapezoid $ABCD$ $BC\\parallel AD$, $BC=3$, $AD=4$; $E$ and $F$ are the midpoints of the legs $AB$ and $CD$. Point $K$ lies on $CD$, segment $AK$ meets $EF$ at $P$ and $PF:PE=2:5$. If $S_{AKD}=16$, find the area of the trapezoid.',
      ),
      42,
      [36, 40, 48],
      [
        T(
          "O'rta chiziq: $EF=\\frac{3+4}{2}=3{,}5$. $PF:PE=2:5$ dan $PF=1$, $PE=2{,}5$.",
          'Средняя линия $EF=\\frac{3+4}{2}=3{,}5$. Из $PF:PE=2:5$ получаем $PF=1$, $PE=2{,}5$.',
          'The midline is $EF=\\frac{3+4}{2}=3.5$. From $PF:PE=2:5$ we get $PF=1$, $PE=2.5$.',
        ),
        T(
          "$PF\\parallel AD$, demak $\\triangle KPF\\sim\\triangle KAD$, koeffitsiyent $\\frac{PF}{AD}=\\frac{1}{4}$, ya'ni $KF=\\frac{1}{4}KD$ va $FD=\\frac{3}{4}KD$.",
          '$PF\\parallel AD$, значит $\\triangle KPF\\sim\\triangle KAD$ с коэффициентом $\\frac{PF}{AD}=\\frac{1}{4}$: $KF=\\frac{1}{4}KD$, $FD=\\frac{3}{4}KD$.',
          '$PF\\parallel AD$, so $\\triangle KPF\\sim\\triangle KAD$ with ratio $\\frac{PF}{AD}=\\frac{1}{4}$: $KF=\\frac{1}{4}KD$, $FD=\\frac{3}{4}KD$.',
        ),
        T(
          "$FD=\\frac{1}{2}CD$ bo'lgani uchun $KD=\\frac{4}{3}\\cdot\\frac{1}{2}CD=\\frac{2}{3}CD$. $K$ ning $AD$ dan balandligi $\\frac{2}{3}h$, bu yerda $h$ — trapetsiya balandligi.",
          'Так как $FD=\\frac{1}{2}CD$, то $KD=\\frac{4}{3}\\cdot\\frac{1}{2}CD=\\frac{2}{3}CD$. Высота точки $K$ над $AD$ равна $\\frac{2}{3}h$, где $h$ — высота трапеции.',
          'As $FD=\\frac{1}{2}CD$, $KD=\\frac{4}{3}\\cdot\\frac{1}{2}CD=\\frac{2}{3}CD$. So $K$ is at height $\\frac{2}{3}h$ above $AD$, where $h$ is the height of the trapezoid.',
        ),
        S('$S_{AKD}=\\frac{1}{2}\\cdot 4\\cdot\\frac{2h}{3}=16\\Rightarrow h=12$'),
        T(
          '$S_{ABCD}=EF\\cdot h=3{,}5\\cdot 12=42$',
          '$S_{ABCD}=EF\\cdot h=3{,}5\\cdot 12=42$',
          '$S_{ABCD}=EF\\cdot h=3.5\\cdot 12=42$',
        ),
      ],
      H(
        T(
          "O'rta chiziqni toping va $PF$, $PE$ kesmalarni hisoblang.",
          'Найдите среднюю линию и отрезки $PF$, $PE$.',
          'Find the midline and the segments $PF$, $PE$.',
        ),
        T(
          "$KPF$ va $KAD$ uchburchaklar o'xshash.",
          'Треугольники $KPF$ и $KAD$ подобны.',
          'Triangles $KPF$ and $KAD$ are similar.',
        ),
        T(
          '$K$ ning balandligi $\\frac{2}{3}h$; $\\frac{1}{2}\\cdot 4\\cdot\\frac{2h}{3}=16$.',
          'Высота точки $K$ равна $\\frac{2}{3}h$; $\\frac{1}{2}\\cdot 4\\cdot\\frac{2h}{3}=16$.',
          'The height of $K$ is $\\frac{2}{3}h$; $\\frac{1}{2}\\cdot 4\\cdot\\frac{2h}{3}=16$.',
        ),
      ),
      // coordinates A(0,0), D(4,0), B(1,h), C(4,h): K = u(6,h) on CD
      '(lambda u: Rational(7,2)*16*2/(4*u))(solve(Eq(6*x, 4), x)[0])',
    ),
    {
      figure: fig(
        "ABCD trapetsiya, EF o'rta chiziq, K nuqta CD tomonda, AK kesma EF ni P nuqtada kesadi",
        'Трапеция ABCD, средняя линия EF, точка K на стороне CD, отрезок AK пересекает EF в точке P',
        'Trapezoid ABCD with midline EF; K is on CD and AK meets EF at P',
        [
          poly([
            [0, 0],
            [0.5, 3],
            [3.5, 3],
            [4, 0],
          ]),
          sg([0.25, 1.5], [3.75, 1.5]),
          sg([0, 0], [3.667, 2]),
          dot([2.75, 1.5]),
          tx(0, 0, 'A', 'sw'),
          tx(0.5, 3, 'B', 'nw'),
          tx(3.5, 3, 'C', 'ne'),
          tx(4, 0, 'D', 'se'),
          tx(0.25, 1.5, 'E', 'w'),
          tx(3.75, 1.5, 'F', 'e'),
          tx(3.667, 2, 'K', 'e'),
          tx(2.75, 1.5, 'P', 'nw'),
          tx(2, 3, '3', 'n'),
          tx(2, 0, '4', 's'),
        ],
      ),
    },
  ),
  past(
    31,
    'att-circles',
    5,
    mcn(
      T(
        'Aylanada $A$, $B$, $C$, $D$, $E$ nuqtalar shu tartibda olingan, $AD$ — diametr, $BC=CD=DE=5$, $AD=5\\sqrt{5}$. $BE$ va $AD$ kesmalar $K$ nuqtada kesishadi. $ABK$ uchburchakning yuzini toping.',
        'На окружности в указанном порядке взяты точки $A$, $B$, $C$, $D$, $E$; $AD$ — диаметр, $BC=CD=DE=5$, $AD=5\\sqrt{5}$. Отрезки $BE$ и $AD$ пересекаются в точке $K$. Найдите площадь треугольника $ABK$.',
        'Points $A$, $B$, $C$, $D$, $E$ lie on a circle in this order; $AD$ is a diameter, $BC=CD=DE=5$, $AD=5\\sqrt{5}$. Segments $BE$ and $AD$ meet at $K$. Find the area of triangle $ABK$.',
      ),
      18,
      [15, 20, 24],
      [
        T(
          "Uzunligi $5$ bo'lgan vatarga tiralgan ichki chizilgan burchak $\\varphi$ bo'lsin: $\\sin\\varphi=\\frac{5}{5\\sqrt{5}}=\\frac{1}{\\sqrt{5}}$, $\\cos\\varphi=\\frac{2}{\\sqrt{5}}$.",
          'Пусть $\\varphi$ — вписанный угол, опирающийся на хорду длины $5$: $\\sin\\varphi=\\frac{5}{5\\sqrt{5}}=\\frac{1}{\\sqrt{5}}$, $\\cos\\varphi=\\frac{2}{\\sqrt{5}}$.',
          'Let $\\varphi$ be the inscribed angle on a chord of length $5$: $\\sin\\varphi=\\frac{5}{5\\sqrt{5}}=\\frac{1}{\\sqrt{5}}$, $\\cos\\varphi=\\frac{2}{\\sqrt{5}}$.',
        ),
        T(
          '$\\angle BAD$ ikkita shunday vatarga ($BC$, $CD$) tiraladi: $\\angle BAD=2\\varphi$, $\\cos 2\\varphi=\\frac{4}{5}-\\frac{1}{5}=\\frac{3}{5}$, $\\sin 2\\varphi=\\frac{4}{5}$.',
          '$\\angle BAD$ опирается на две такие хорды ($BC$ и $CD$): $\\angle BAD=2\\varphi$, $\\cos 2\\varphi=\\frac{4}{5}-\\frac{1}{5}=\\frac{3}{5}$, $\\sin 2\\varphi=\\frac{4}{5}$.',
          '$\\angle BAD$ stands on two such chords ($BC$ and $CD$): $\\angle BAD=2\\varphi$, $\\cos 2\\varphi=\\frac{4}{5}-\\frac{1}{5}=\\frac{3}{5}$, $\\sin 2\\varphi=\\frac{4}{5}$.',
        ),
        T(
          '$AD$ diametr, demak $\\angle ABD=90^\\circ$ va $AB=AD\\cos 2\\varphi=3\\sqrt{5}$.',
          '$AD$ — диаметр, значит $\\angle ABD=90^\\circ$ и $AB=AD\\cos 2\\varphi=3\\sqrt{5}$.',
          '$AD$ is a diameter, so $\\angle ABD=90^\\circ$ and $AB=AD\\cos 2\\varphi=3\\sqrt{5}$.',
        ),
        T(
          '$\\angle DBE=\\varphi$, shuning uchun $\\angle ABK=90^\\circ-\\varphi$ va $\\angle AKB=180^\\circ-2\\varphi-(90^\\circ-\\varphi)=90^\\circ-\\varphi$. Demak $AK=AB=3\\sqrt{5}$.',
          '$\\angle DBE=\\varphi$, поэтому $\\angle ABK=90^\\circ-\\varphi$ и $\\angle AKB=180^\\circ-2\\varphi-(90^\\circ-\\varphi)=90^\\circ-\\varphi$. Значит $AK=AB=3\\sqrt{5}$.',
          '$\\angle DBE=\\varphi$, so $\\angle ABK=90^\\circ-\\varphi$ and $\\angle AKB=180^\\circ-2\\varphi-(90^\\circ-\\varphi)=90^\\circ-\\varphi$. Hence $AK=AB=3\\sqrt{5}$.',
        ),
        S(
          '$S_{ABK}=\\frac{1}{2}AB\\cdot AK\\cdot\\sin 2\\varphi=\\frac{1}{2}\\cdot 45\\cdot\\frac{4}{5}=18$',
        ),
      ],
      H(
        T(
          'Teng vatarlar teng ichki chizilgan burchaklarga mos keladi; bitta shunday burchakni $\\varphi$ deb oling.',
          'Равным хордам соответствуют равные вписанные углы; обозначьте такой угол через $\\varphi$.',
          'Equal chords give equal inscribed angles; call one such angle $\\varphi$.',
        ),
        T(
          "$ABK$ uchburchakning burchaklarini $\\varphi$ orqali yozing va u teng yonli ekanini ko'ring.",
          'Выразите углы треугольника $ABK$ через $\\varphi$ и убедитесь, что он равнобедренный.',
          'Express the angles of triangle $ABK$ through $\\varphi$ and see that it is isosceles.',
        ),
        S(
          '$S=\\frac{1}{2}AB^2\\sin 2\\varphi,\\quad AB=5\\sqrt{5}\\cos 2\\varphi,\\quad\\sin\\varphi=\\frac{1}{\\sqrt{5}}$',
        ),
      ),
      // coordinates on the circle, D at angle 0
      '(lambda c, s: (lambda p, q: (1 + p + (c - p)*q/(q + s))*q/2*Rational(125,4))(2*c*c - 1, 2*s*c))(Rational(3,5), Rational(4,5))',
    ),
    {
      figure: fig(
        "Aylanada A, B, C, D, E nuqtalar, AD diametr; BE va AD kesmalar K da kesishadi, ABK uchburchak bo'yalgan",
        'Точки A, B, C, D, E на окружности, AD — диаметр; BE и AD пересекаются в K, треугольник ABK закрашен',
        'Points A, B, C, D, E on a circle, AD is a diameter; BE and AD meet at K; triangle ABK is shaded',
        [
          { t: 'circle', c: [0, 0], r: 5 },
          poly([pol(5, 180), pol(5, 106.26), [1, 0]], true),
          sg(pol(5, 180), pol(5, 106.26)),
          sg(pol(5, 106.26), pol(5, 53.13)),
          sg(pol(5, 53.13), pol(5, 0)),
          sg(pol(5, 0), pol(5, -53.13)),
          sg(pol(5, 180), pol(5, 0)),
          sg(pol(5, 106.26), pol(5, -53.13)),
          lb(pol(5, 180), 'A', 'w'),
          lb(pol(5, 106.26), 'B', 'n'),
          lb(pol(5, 53.13), 'C', 'ne'),
          lb(pol(5, 0), 'D', 'e'),
          lb(pol(5, -53.13), 'E', 'se'),
          tx(1, 0, 'K', 'sw'),
        ],
        250,
      ),
    },
  ),
  past(
    32,
    'att-polyhedra',
    5,
    mcn(
      T(
        "$ABCDA_1B_1C_1D_1$ kubning qirrasi $6$. $M$ — $BB_1$ qirraning o'rtasi, $K$ nuqta $CD$ qirrada: $CK=2$, $KD=4$. Kubning $A$, $M$, $K$ nuqtalardan o'tuvchi tekislik bilan kesimi yuzini toping.",
        'Ребро куба $ABCDA_1B_1C_1D_1$ равно $6$. $M$ — середина ребра $BB_1$, точка $K$ лежит на ребре $CD$: $CK=2$, $KD=4$. Найдите площадь сечения куба плоскостью, проходящей через точки $A$, $M$, $K$.',
        'The edge of cube $ABCDA_1B_1C_1D_1$ is $6$. $M$ is the midpoint of $BB_1$ and $K$ lies on edge $CD$ with $CK=2$, $KD=4$. Find the area of the section of the cube by the plane through $A$, $M$, $K$.',
      ),
      28,
      [21, 24, 30],
      [
        T(
          "Tekislik parallel $ABB_1A_1$ va $DCC_1D_1$ yoqlarni parallel kesmalar bo'yicha kesadi: $CC_1$ da $N$ nuqta, $KN\\parallel AM$. $\\frac{CN}{CK}=\\frac{BM}{AB}=\\frac{1}{2}$, demak $CN=1$.",
          'Плоскость пересекает параллельные грани $ABB_1A_1$ и $DCC_1D_1$ по параллельным отрезкам: на $CC_1$ есть точка $N$, $KN\\parallel AM$. $\\frac{CN}{CK}=\\frac{BM}{AB}=\\frac{1}{2}$, значит $CN=1$.',
          'The plane cuts the parallel faces $ABB_1A_1$ and $DCC_1D_1$ along parallel segments: there is $N$ on $CC_1$ with $KN\\parallel AM$. $\\frac{CN}{CK}=\\frac{BM}{AB}=\\frac{1}{2}$, so $CN=1$.',
        ),
        T(
          "Kesim — $AMNK$ to'rtburchak. Uning asosdagi proyeksiyasi $ABCK$: $S_{ABCK}=36-\\frac{6\\cdot 4}{2}=24$.",
          'Сечение — четырёхугольник $AMNK$. Его проекция на основание — $ABCK$: $S_{ABCK}=36-\\frac{6\\cdot 4}{2}=24$.',
          'The section is the quadrilateral $AMNK$. Its projection onto the base is $ABCK$: $S_{ABCK}=36-\\frac{6\\cdot 4}{2}=24$.',
        ),
        T(
          "Tekislik asosni $AK=\\sqrt{36+16}=2\\sqrt{13}$ bo'yicha kesadi. $B$ dan $AK$ gacha masofa $d$: $S_{ABK}=\\frac{6\\cdot 6}{2}=18=\\frac{1}{2}\\cdot 2\\sqrt{13}\\cdot d$, $d=\\frac{18}{\\sqrt{13}}$.",
          'Плоскость пересекает основание по $AK=\\sqrt{36+16}=2\\sqrt{13}$. Расстояние $d$ от $B$ до $AK$: $S_{ABK}=\\frac{6\\cdot 6}{2}=18=\\frac{1}{2}\\cdot 2\\sqrt{13}\\cdot d$, $d=\\frac{18}{\\sqrt{13}}$.',
          'The plane meets the base along $AK=\\sqrt{36+16}=2\\sqrt{13}$. The distance $d$ from $B$ to $AK$: $S_{ABK}=\\frac{6\\cdot 6}{2}=18=\\frac{1}{2}\\cdot 2\\sqrt{13}\\cdot d$, $d=\\frac{18}{\\sqrt{13}}$.',
        ),
        T(
          'Kesim va asos orasidagi burchak $\\varphi$: $\\operatorname{tg}\\varphi=\\frac{BM}{d}=\\frac{\\sqrt{13}}{6}$, $\\cos\\varphi=\\frac{1}{\\sqrt{1+\\frac{13}{36}}}=\\frac{6}{7}$.',
          'Угол $\\varphi$ между сечением и основанием: $\\operatorname{tg}\\varphi=\\frac{BM}{d}=\\frac{\\sqrt{13}}{6}$, $\\cos\\varphi=\\frac{1}{\\sqrt{1+\\frac{13}{36}}}=\\frac{6}{7}$.',
          'The angle $\\varphi$ between the section and the base: $\\tan\\varphi=\\frac{BM}{d}=\\frac{\\sqrt{13}}{6}$, $\\cos\\varphi=\\frac{1}{\\sqrt{1+\\frac{13}{36}}}=\\frac{6}{7}$.',
        ),
        S('$S=\\frac{S_{ABCK}}{\\cos\\varphi}=24\\cdot\\frac{7}{6}=28$'),
      ],
      H(
        T(
          "Kesim qanday ko'pburchak? Parallel yoqlar parallel kesmalar bo'yicha kesiladi.",
          'Какой многоугольник получается в сечении? Параллельные грани пересекаются по параллельным отрезкам.',
          'What polygon is the section? Parallel faces are cut along parallel segments.',
        ),
        T(
          'Kesim yuzini uning asosdagi proyeksiyasi yuzi orqali toping: $S=\\frac{S_{pr}}{\\cos\\varphi}$.',
          'Найдите площадь сечения через площадь его проекции на основание: $S=\\frac{S_{pr}}{\\cos\\varphi}$.',
          'Find the area of the section from the area of its projection onto the base: $S=\\frac{S_{pr}}{\\cos\\varphi}$.',
        ),
        S('$S_{pr}=24,\\quad\\cos\\varphi=\\frac{6}{7}$'),
      ),
      // half the cross product of the diagonals AN = (6,6,1) and MK = (-2,6,-3)
      'sqrt((6*(-3) - 1*6)**2 + (1*(-2) - 6*(-3))**2 + (6*6 - 6*(-2))**2)/2',
    ),
    {
      figure: fig(
        "ABCDA₁B₁C₁D₁ kub, M nuqta BB₁ ning o'rtasi, K nuqta CD da, N nuqta CC₁ da; AMNK kesim bo'yalgan",
        'Куб ABCDA₁B₁C₁D₁, M — середина BB₁, K на CD, N на CC₁; сечение AMNK закрашено',
        'Cube ABCDA₁B₁C₁D₁, M is the midpoint of BB₁, K is on CD, N on CC₁; the section AMNK is shaded',
        [
          poly([pr(0, 0, 0), pr(6, 0, 0), pr(6, 0, 6), pr(0, 0, 6)]),
          poly([pr(0, 0, 6), pr(6, 0, 6), pr(6, 6, 6), pr(0, 6, 6)]),
          sg(pr(6, 0, 0), pr(6, 6, 0)),
          sg(pr(6, 6, 0), pr(6, 6, 6)),
          dash(pr(0, 0, 0), pr(0, 6, 0)),
          dash(pr(0, 6, 0), pr(6, 6, 0)),
          dash(pr(0, 6, 0), pr(0, 6, 6)),
          poly([pr(0, 0, 0), pr(6, 0, 3), pr(6, 6, 1), pr(4, 6, 0)], true),
          dot(pr(6, 0, 3)),
          dot(pr(4, 6, 0)),
          dot(pr(6, 6, 1)),
          lb(pr(0, 0, 0), 'A', 'sw'),
          lb(pr(6, 0, 0), 'B', 'se'),
          lb(pr(6, 6, 0), 'C', 'se'),
          lb(pr(0, 6, 0), 'D', 'nw'),
          lb(pr(0, 0, 6), 'A₁', 'w'),
          lb(pr(6, 0, 6), 'B₁', 'nw'),
          lb(pr(6, 6, 6), 'C₁', 'ne'),
          lb(pr(0, 6, 6), 'D₁', 'nw'),
          lb(pr(6, 0, 3), 'M', 'nw'),
          lb(pr(4, 6, 0), 'K', 'n'),
          lb(pr(6, 6, 1), 'N', 'e'),
        ],
      ),
    },
  ),
  past(
    33,
    'att-polyhedra',
    4,
    mc(
      T(
        "$SABCD$ muntazam to'rtburchakli piramidaning barcha qirralari $2$ ga teng. $K$ va $L$ — $AB$ va $AD$ qirralarning o'rtalari. $KL$ orqali $SA$ ga parallel tekislik o'tkazilgan. $C$ nuqtadan shu tekislikkacha bo'lgan masofani toping.",
        'Все рёбра правильной четырёхугольной пирамиды $SABCD$ равны $2$. $K$ и $L$ — середины рёбер $AB$ и $AD$. Через $KL$ проведена плоскость, параллельная $SA$. Найдите расстояние от точки $C$ до этой плоскости.',
        'All edges of the regular quadrilateral pyramid $SABCD$ equal $2$. $K$ and $L$ are the midpoints of $AB$ and $AD$. A plane through $KL$ is parallel to $SA$. Find the distance from $C$ to this plane.',
      ),
      '$\\frac{3}{2}$',
      ['$1$', '$\\sqrt{2}$', '$\\frac{3\\sqrt{2}}{4}$'],
      [
        T(
          '$AC=2\\sqrt{2}$ va $SA^2+SC^2=4+4=8=AC^2$, demak $\\angle ASC=90^\\circ$, $\\angle SAC=45^\\circ$.',
          '$AC=2\\sqrt{2}$ и $SA^2+SC^2=4+4=8=AC^2$, значит $\\angle ASC=90^\\circ$, $\\angle SAC=45^\\circ$.',
          '$AC=2\\sqrt{2}$ and $SA^2+SC^2=4+4=8=AC^2$, so $\\angle ASC=90^\\circ$, $\\angle SAC=45^\\circ$.',
        ),
        T(
          "$KL\\parallel BD$, $BD\\perp AC$ va $BD\\perp SO$, demak $KL\\perp(SAC)$. Shuning uchun izlangan masofa $SAC$ tekislikda o'lchanadi.",
          '$KL\\parallel BD$, $BD\\perp AC$ и $BD\\perp SO$, значит $KL\\perp(SAC)$. Поэтому искомое расстояние измеряется в плоскости $SAC$.',
          '$KL\\parallel BD$, $BD\\perp AC$ and $BD\\perp SO$, so $KL\\perp(SAC)$. Hence the distance is measured in the plane $SAC$.',
        ),
        T(
          '$KL$ kesma $AC$ ni $P$ da kesadi, $AP=\\frac{1}{4}AC$, demak $PC=\\frac{3}{4}\\cdot 2\\sqrt{2}=\\frac{3\\sqrt{2}}{2}$.',
          '$KL$ пересекает $AC$ в точке $P$, $AP=\\frac{1}{4}AC$, значит $PC=\\frac{3}{4}\\cdot 2\\sqrt{2}=\\frac{3\\sqrt{2}}{2}$.',
          '$KL$ meets $AC$ at $P$ with $AP=\\frac{1}{4}AC$, so $PC=\\frac{3}{4}\\cdot 2\\sqrt{2}=\\frac{3\\sqrt{2}}{2}$.',
        ),
        T(
          '$SAC$ da tekislik $P$ orqali $SA$ ga parallel chiziq beradi, u $AC$ bilan $45^\\circ$ burchak hosil qiladi: $d=PC\\sin 45^\\circ=\\frac{3\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{2}}{2}=\\frac{3}{2}$.',
          'В плоскости $SAC$ получаем прямую через $P$, параллельную $SA$; она образует с $AC$ угол $45^\\circ$: $d=PC\\sin 45^\\circ=\\frac{3\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{2}}{2}=\\frac{3}{2}$.',
          'In $SAC$ the plane gives the line through $P$ parallel to $SA$; it makes $45^\\circ$ with $AC$: $d=PC\\sin 45^\\circ=\\frac{3\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{2}}{2}=\\frac{3}{2}$.',
        ),
      ],
      H(
        T(
          "$KL$ to'g'ri chiziq $SAC$ tekislikka perpendikulyar ekanini isbotlang.",
          'Докажите, что прямая $KL$ перпендикулярна плоскости $SAC$.',
          'Prove that the line $KL$ is perpendicular to the plane $SAC$.',
        ),
        T(
          "Masalani $SAC$ uchburchakka keltiring: $AC$ dagi $P$ nuqta orqali $SA$ ga parallel chiziq o'tkazing.",
          'Сведите задачу к треугольнику $SAC$: через точку $P$ на $AC$ проведите прямую, параллельную $SA$.',
          'Reduce the task to triangle $SAC$: draw the line through $P$ on $AC$ parallel to $SA$.',
        ),
        S('$d=\\frac{3}{4}AC\\cdot\\sin 45^\\circ$'),
      ),
      // plane sqrt(2)x + sqrt(2)y - 2z = sqrt(2), C(2,2,0)
      'Abs(sqrt(2)*2 + sqrt(2)*2 - sqrt(2))/sqrt(2 + 2 + 4)',
      '3/2',
    ),
    {
      figure: fig(
        "SABCD muntazam piramida, K va L nuqtalar AB va AD qirralarning o'rtalari, KL va AC kesmalar o'tkazilgan",
        'Правильная пирамида SABCD, K и L — середины AB и AD, проведены KL и AC',
        'Regular pyramid SABCD, K and L are the midpoints of AB and AD; KL and AC are drawn',
        [
          sg(pr(0, 0, 0), pr(2, 0, 0)),
          sg(pr(2, 0, 0), pr(2, 2, 0)),
          dash(pr(0, 0, 0), pr(0, 2, 0)),
          dash(pr(0, 2, 0), pr(2, 2, 0)),
          dash(pr(0, 0, 0), pr(2, 2, 0)),
          sg(pr(1, 1, 1.414), pr(0, 0, 0)),
          sg(pr(1, 1, 1.414), pr(2, 0, 0)),
          sg(pr(1, 1, 1.414), pr(2, 2, 0)),
          dash(pr(1, 1, 1.414), pr(0, 2, 0)),
          dash(pr(1, 0, 0), pr(0, 1, 0)),
          dot(pr(1, 0, 0)),
          dot(pr(0, 1, 0)),
          lb(pr(0, 0, 0), 'A', 'sw'),
          lb(pr(2, 0, 0), 'B', 'se'),
          lb(pr(2, 2, 0), 'C', 'e'),
          lb(pr(0, 2, 0), 'D', 'se'),
          lb(pr(1, 1, 1.414), 'S', 'n'),
          lb(pr(1, 0, 0), 'K', 's'),
          lb(pr(0, 1, 0), 'L', 'e'),
        ],
      ),
    },
  ),
  past(
    34,
    'att-round-solids',
    4,
    mc(
      T(
        "Muntazam uchburchakli piramidaga shar ichki chizilgan. Asos tomoni $24$, yon yoqlar asosga $60^\\circ$ burchak ostida og'gan. Piramida balandligining o'rtasidan asosga parallel tekislik o'tkazilgan. Bu tekislik sharni kesganda hosil bo'lgan doiraning yuzini toping.",
        'В правильную треугольную пирамиду вписан шар. Сторона основания $24$, боковые грани наклонены к основанию под углом $60^\\circ$. Через середину высоты пирамиды проведена плоскость, параллельная основанию. Найдите площадь круга, по которому она пересекает шар.',
        'A ball is inscribed in a regular triangular pyramid. The base side is $24$ and the lateral faces make an angle of $60^\\circ$ with the base. A plane parallel to the base passes through the midpoint of the height. Find the area of the circle in which it cuts the ball.',
      ),
      '$12\\pi$',
      ['$8\\pi$', '$9\\pi$', '$16\\pi$'],
      [
        T(
          'Asosga ichki chizilgan aylana radiusi: $r=\\frac{24}{2\\sqrt{3}}=4\\sqrt{3}$.',
          'Радиус окружности, вписанной в основание: $r=\\frac{24}{2\\sqrt{3}}=4\\sqrt{3}$.',
          'The inradius of the base is $r=\\frac{24}{2\\sqrt{3}}=4\\sqrt{3}$.',
        ),
        T(
          'Piramida balandligi $H=r\\operatorname{tg}60^\\circ=12$. Shar markazi ikki yoqli burchak bissektrisasida: $\\rho=r\\operatorname{tg}30^\\circ=4$.',
          'Высота пирамиды $H=r\\operatorname{tg}60^\\circ=12$. Центр шара лежит на биссектрисе двугранного угла: $\\rho=r\\operatorname{tg}30^\\circ=4$.',
          'The height is $H=r\\tan 60^\\circ=12$. The centre of the ball lies on the bisector of the dihedral angle: $\\rho=r\\tan 30^\\circ=4$.',
        ),
        T(
          "Balandlik o'rtasi asosdan $6$, shar markazi $4$ masofada, demak markazdan tekislikkacha $6-4=2$.",
          'Середина высоты находится на расстоянии $6$ от основания, центр шара — на расстоянии $4$; от центра до плоскости $6-4=2$.',
          'The midpoint of the height is $6$ above the base and the centre is $4$ above it, so the plane is $6-4=2$ from the centre.',
        ),
        T(
          'Kesim radiusi: $\\rho_1^2=4^2-2^2=12$, yuzi $S=12\\pi$.',
          'Радиус сечения: $\\rho_1^2=4^2-2^2=12$, площадь $S=12\\pi$.',
          'The radius of the section: $\\rho_1^2=4^2-2^2=12$, so the area is $S=12\\pi$.',
        ),
      ],
      H(
        T(
          "Piramidani balandligi va apofemasidan o'tuvchi tekislikda qarang.",
          'Рассмотрите пирамиду в плоскости, проходящей через высоту и апофему.',
          'Look at the pyramid in the plane through its height and apothem.',
        ),
        T(
          'Shar markazi asos va yon yoq orasidagi burchak bissektrisasida yotadi.',
          'Центр шара лежит на биссектрисе угла между основанием и боковой гранью.',
          'The centre of the ball lies on the bisector of the angle between the base and a lateral face.',
        ),
        S('$H=12,\\ \\rho=4,\\ S=\\pi\\left(\\rho^2-\\left(\\frac{H}{2}-\\rho\\right)^2\\right)$'),
      ),
      '(lambda r: pi*((r*tan(pi/6))**2 - (r*tan(pi/3)/2 - r*tan(pi/6))**2))(24/(2*sqrt(3)))',
      '12*pi',
    ),
    {
      figure: fig(
        "Piramidaning SA yon qirra va SM apofema orqali o'tgan kesimi: SH balandlik, O markazli shar kesimi, balandlik o'rtasidan o'tgan gorizontal chiziq, M dagi burchak 60°",
        'Сечение пирамиды плоскостью через боковое ребро SA и апофему SM: высота SH, круг с центром O, горизонтальная прямая через середину высоты, угол при M 60°',
        'Section of the pyramid through the lateral edge SA and the apothem SM: height SH, circle with centre O, the horizontal line through the midpoint of the height, angle 60° at M',
        [
          poly([
            [-13.856, 0],
            [0, 12],
            [6.928, 0],
          ]),
          { t: 'circle', c: [0, 4], r: 4 },
          dash([0, 12], [0, 0]),
          dash([-6.928, 6], [3.464, 6]),
          sg([-3.464, 6], [3.464, 6], { bold: true }),
          ang([6.928, 0], [0, 0], [0, 12], '60°'),
          dot([0, 4]),
          tx(-13.856, 0, 'A', 'sw'),
          tx(6.928, 0, 'M', 'se'),
          tx(0, 12, 'S', 'n'),
          tx(0, 0, 'H', 's'),
          tx(0, 4, 'O', 'e'),
        ],
      ),
    },
  ),
  past(
    35,
    'att-word-problems',
    3,
    mcn(
      T(
        "Birinchi ishchi bir soatda ikkinchisidan $5$ ta kam detal yasaydi. U $56$ ta detalga ikkinchi ishchi $28$ ta detalga sarflaganidan $2$ soat $20$ minut ko'p vaqt sarflaydi. Birinchi ishchi bir soatda nechta detal yasaydi?",
        'Первый рабочий делает за час на $5$ деталей меньше второго. На $56$ деталей он тратит на $2$ часа $20$ минут больше, чем второй на $28$ деталей. Сколько деталей в час делает первый рабочий?',
        'The first worker makes $5$ fewer parts per hour than the second. For $56$ parts the first needs $2$ hours $20$ minutes more than the second needs for $28$ parts. How many parts per hour does the first worker make?',
      ),
      15,
      [10, 12, 20],
      [
        T(
          'Birinchi ishchi soatiga $x$ ta, ikkinchisi $x+5$ ta detal yasasin. $2$ soat $20$ minut $=\\frac{7}{3}$ soat.',
          'Пусть первый делает $x$ деталей в час, второй $x+5$. $2$ часа $20$ минут $=\\frac{7}{3}$ часа.',
          'Let the first make $x$ parts per hour and the second $x+5$. $2$ hours $20$ minutes is $\\frac{7}{3}$ hours.',
        ),
        S(
          '$\\frac{56}{x}-\\frac{28}{x+5}=\\frac{7}{3}\\Rightarrow\\frac{8}{x}-\\frac{4}{x+5}=\\frac{1}{3}$',
        ),
        S('$24(x+5)-12x=x(x+5)\\Rightarrow x^2-7x-120=0$'),
        T(
          '$x=15$ ($x=-8$ yaramaydi). Tekshirish: $\\frac{56}{15}-\\frac{28}{20}=\\frac{56}{15}-\\frac{21}{15}=\\frac{7}{3}$.',
          '$x=15$ ($x=-8$ не подходит). Проверка: $\\frac{56}{15}-\\frac{28}{20}=\\frac{56}{15}-\\frac{21}{15}=\\frac{7}{3}$.',
          '$x=15$ ($x=-8$ is rejected). Check: $\\frac{56}{15}-\\frac{28}{20}=\\frac{56}{15}-\\frac{21}{15}=\\frac{7}{3}$.',
        ),
      ],
      H(
        T(
          'Birinchi ishchining unumdorligini $x$ deb belgilang.',
          'Обозначьте производительность первого рабочего через $x$.',
          'Let $x$ be the rate of the first worker.',
        ),
        T(
          "Vaqtlar farqini soatlarda (kasr ko'rinishida) yozing.",
          'Запишите разность времён в часах (в виде дроби).',
          'Write the difference of the times in hours, as a fraction.',
        ),
        S('$\\frac{56}{x}-\\frac{28}{x+5}=\\frac{7}{3}$'),
      ),
      'max(solve(Eq(56/x - 28/(x + 5), Rational(7,3)), x))',
    ),
  ),
  past(
    36,
    'att-integral',
    3,
    mc(
      T(
        "$y=3\\sqrt{x}$ funksiya grafigi, $x=1$ to'g'ri chiziq va $Ox$ o'qi bilan chegaralangan soha $y=mx$ to'g'ri chiziq bilan yuzalari teng ikki qismga bo'lingan. $m$ ni toping.",
        'Область, ограниченная графиком $y=3\\sqrt{x}$, прямой $x=1$ и осью $Ox$, разделена прямой $y=mx$ на две части равной площади. Найдите $m$.',
        'The region bounded by the graph of $y=3\\sqrt{x}$, the line $x=1$ and the $x$-axis is divided by the line $y=mx$ into two parts of equal area. Find $m$.',
      ),
      '$2$',
      ['$1$', '$\\frac{3}{2}$', '$\\frac{4}{3}$'],
      [
        S('$S=\\int\\limits_0^1 3\\sqrt{x}\\,dx=2x\\sqrt{x}\\,\\Big|_0^1=2$'),
        T(
          "$y=mx$ chiziq ostidagi qism — katetlari $1$ va $m$ bo'lgan to'g'ri burchakli uchburchak: $S_1=\\frac{m}{2}$.",
          'Часть под прямой $y=mx$ — прямоугольный треугольник с катетами $1$ и $m$: $S_1=\\frac{m}{2}$.',
          'The part under the line $y=mx$ is a right triangle with legs $1$ and $m$: $S_1=\\frac{m}{2}$.',
        ),
        T(
          '$S_1=\\frac{S}{2}$: $\\frac{m}{2}=1$, $m=2$. $x=1$ da $mx=2<3$, demak chiziq $[0;1]$ da grafikdan pastda.',
          '$S_1=\\frac{S}{2}$: $\\frac{m}{2}=1$, $m=2$. При $x=1$ имеем $mx=2<3$, значит на $[0;1]$ прямая лежит ниже графика.',
          '$S_1=\\frac{S}{2}$: $\\frac{m}{2}=1$, $m=2$. At $x=1$ we have $mx=2<3$, so the line is below the graph on $[0,1]$.',
        ),
      ],
      H(
        T(
          'Butun soha yuzini integral bilan toping.',
          'Найдите площадь всей области с помощью интеграла.',
          'Find the area of the whole region with an integral.',
        ),
        T(
          'Chiziq ostidagi qism uchburchak: uning yuzini $m$ orqali yozing.',
          'Часть под прямой — треугольник: выразите его площадь через $m$.',
          'The part under the line is a triangle: write its area through $m$.',
        ),
        S('$\\frac{m}{2}=\\frac{1}{2}\\int\\limits_0^1 3\\sqrt{x}\\,dx$'),
      ),
      'solve(Eq((3*sqrt(x) - m*x).integrate((x, 0, 1)), (m*x).integrate((x, 0, 1))), m)[0]',
      '2',
    ),
  ),
  past(
    37,
    'att-parameters',
    3,
    mcn(
      T(
        "$|x-1|=4-|x-a|$ tenglama aynan $2$ ta yechimga ega. $a$ ning barcha butun qiymatlari yig'indisini toping.",
        'Уравнение $|x-1|=4-|x-a|$ имеет ровно $2$ решения. Найдите сумму всех целых значений $a$.',
        'The equation $|x-1|=4-|x-a|$ has exactly $2$ solutions. Find the sum of all integer values of $a$.',
      ),
      7,
      [9, 11, 14],
      [
        T(
          "Tenglama: $|x-1|+|x-a|=4$. $f(x)=|x-1|+|x-a|$ grafigining o'rta qismi gorizontal, balandligi $|a-1|$; chetlarida $f$ cheksiz o'sadi.",
          'Уравнение: $|x-1|+|x-a|=4$. Средняя часть графика $f(x)=|x-1|+|x-a|$ горизонтальна, на высоте $|a-1|$; по краям $f$ неограниченно растёт.',
          'The equation is $|x-1|+|x-a|=4$. The middle part of the graph of $f(x)=|x-1|+|x-a|$ is horizontal at height $|a-1|$; on both sides $f$ grows without bound.',
        ),
        T(
          "$|a-1|<4$ da $2$ ta yechim, $|a-1|=4$ da cheksiz ko'p, $|a-1|>4$ da yechim yo'q.",
          'При $|a-1|<4$ решений $2$, при $|a-1|=4$ бесконечно много, при $|a-1|>4$ решений нет.',
          'If $|a-1|<4$ there are $2$ solutions, if $|a-1|=4$ infinitely many, if $|a-1|>4$ none.',
        ),
        S('$|a-1|<4\\Rightarrow -3<a<5$'),
        S('$-2-1+0+1+2+3+4=7$'),
      ],
      H(
        T(
          "Modullarni bir tomonga yig'ib, chap tomonning grafigini tasavvur qiling.",
          'Соберите модули слева и представьте график левой части.',
          'Collect the absolute values on the left and imagine the graph of the left side.',
        ),
        T(
          "Gorizontal qismning balandligi $4$ dan past bo'lsa, nechta kesishish bo'ladi?",
          'Сколько пересечений, если горизонтальная часть ниже уровня $4$?',
          'How many intersections are there if the horizontal part is below the level $4$?',
        ),
        S('$|a-1|<4$'),
      ),
      sumL(
        `[a for a in ${pyRange(-9, 9)} if min([Abs(x - 1) + Abs(x - a) for x in ${pyRange(-9, 9)}]) < 4]`,
      ),
    ),
  ),
  past(
    38,
    'att-derivative',
    4,
    mcn(
      T(
        "$f(x)=\\begin{cases}x^2+a,&x\\le 1\\\\2x+b-1,&1<x\\le 3\\\\x^2-cx,&x>3\\end{cases}$ funksiya $x=1$ va $x=3$ nuqtalarda differensiallanuvchi. $f'(a)+f'(c)$ ni toping.",
        "Функция $f(x)=\\begin{cases}x^2+a,&x\\le 1\\\\2x+b-1,&1<x\\le 3\\\\x^2-cx,&x>3\\end{cases}$ дифференцируема в точках $x=1$ и $x=3$. Найдите $f'(a)+f'(c)$.",
        "The function $f(x)=\\begin{cases}x^2+a,&x\\le 1\\\\2x+b-1,&1<x\\le 3\\\\x^2-cx,&x>3\\end{cases}$ is differentiable at $x=1$ and $x=3$. Find $f'(a)+f'(c)$.",
      ),
      -12,
      [-16, -8, 12],
      [
        T(
          '$x=3$ da hosilalar teng: $2=2\\cdot 3-c$, demak $c=4$.',
          'Производные в точке $x=3$ равны: $2=2\\cdot 3-c$, значит $c=4$.',
          'The derivatives at $x=3$ are equal: $2=2\\cdot 3-c$, so $c=4$.',
        ),
        T(
          '$x=3$ da uzluksizlik: $6+b-1=9-3c=-3$, demak $b=-8$.',
          'Непрерывность в точке $x=3$: $6+b-1=9-3c=-3$, значит $b=-8$.',
          'Continuity at $x=3$: $6+b-1=9-3c=-3$, so $b=-8$.',
        ),
        T(
          '$x=1$ da uzluksizlik: $1+a=2+b-1$, demak $a=b=-8$ (hosilalar: $2\\cdot 1=2$ — mos).',
          'Непрерывность в точке $x=1$: $1+a=2+b-1$, значит $a=b=-8$ (производные: $2\\cdot 1=2$ — верно).',
          'Continuity at $x=1$: $1+a=2+b-1$, so $a=b=-8$ (derivatives: $2\\cdot 1=2$, correct).',
        ),
        T(
          "$a=-8\\le 1$: $f'(a)=2a=-16$. $c=4>3$: $f'(c)=2c-c=4$.",
          "$a=-8\\le 1$: $f'(a)=2a=-16$. $c=4>3$: $f'(c)=2c-c=4$.",
          "$a=-8\\le 1$: $f'(a)=2a=-16$. $c=4>3$: $f'(c)=2c-c=4$.",
        ),
        S("$f'(a)+f'(c)=-16+4=-12$"),
      ],
      H(
        T(
          'Har bir ulanish nuqtasida ikkita shart bor: uzluksizlik va hosilalar tengligi.',
          'В каждой точке стыка два условия: непрерывность и равенство производных.',
          'At each joining point there are two conditions: continuity and equal derivatives.',
        ),
        T(
          '$c$ ni $x=3$ dagi hosilalardan toping, keyin $b$ va $a$ ni.',
          'Найдите $c$ из производных при $x=3$, затем $b$ и $a$.',
          'Find $c$ from the derivatives at $x=3$, then $b$ and $a$.',
        ),
        T(
          "$c=4$, $a=b=-8$; $a$ birinchi, $c$ uchinchi bo'lakka tushadi.",
          '$c=4$, $a=b=-8$; $a$ попадает на первый участок, $c$ — на третий.',
          '$c=4$, $a=b=-8$; $a$ falls into the first piece and $c$ into the third.',
        ),
      ),
      '(lambda c: 2*(4 - 3*c) + (2*c - c))(solve(Eq(6 - c, 2), c)[0])',
    ),
  ),
  past(
    39,
    'att-triangles',
    2,
    mcn(
      T(
        "Rasmda $d_1\\parallel d_2\\parallel d_3$. Berilgan burchaklar bo'yicha $x$ ni toping.",
        'На рисунке $d_1\\parallel d_2\\parallel d_3$. По данным углам найдите $x$.',
        'In the picture $d_1\\parallel d_2\\parallel d_3$. Use the given angles to find $x$.',
      ),
      85,
      [75, 95, 105],
      [
        T(
          "$130^\\circ$ li burchakka qo'shni burchak $180^\\circ-130^\\circ=50^\\circ$.",
          'Угол, смежный с углом $130^\\circ$, равен $180^\\circ-130^\\circ=50^\\circ$.',
          'The angle adjacent to $130^\\circ$ is $180^\\circ-130^\\circ=50^\\circ$.',
        ),
        T(
          "$d_2\\parallel d_3$: ichki bir tomonli burchaklar yig'indisi $180^\\circ$, demak $d_2$ ostidagi burchak $180^\\circ-50^\\circ=130^\\circ$.",
          'Так как $d_2\\parallel d_3$, внутренние односторонние углы дают $180^\\circ$: угол под $d_2$ равен $180^\\circ-50^\\circ=130^\\circ$.',
          'Since $d_2\\parallel d_3$, co-interior angles add up to $180^\\circ$: the angle below $d_2$ is $180^\\circ-50^\\circ=130^\\circ$.',
        ),
        T(
          "$d_2$ dagi nuqta atrofidagi burchaklar yig'indisi $360^\\circ$: $x=360^\\circ-145^\\circ-130^\\circ=85^\\circ$.",
          'Сумма углов вокруг точки на $d_2$ равна $360^\\circ$: $x=360^\\circ-145^\\circ-130^\\circ=85^\\circ$.',
          'The angles around the point on $d_2$ add up to $360^\\circ$: $x=360^\\circ-145^\\circ-130^\\circ=85^\\circ$.',
        ),
      ],
      H(
        T(
          "$d_2$ dagi uch atrofida uchta burchak bor, ularning yig'indisi $360^\\circ$.",
          'Вокруг вершины на $d_2$ три угла, их сумма $360^\\circ$.',
          'There are three angles around the vertex on $d_2$; their sum is $360^\\circ$.',
        ),
        T(
          '$d_2$ ostidagi burchakni $d_2\\parallel d_3$ dan toping.',
          'Угол под прямой $d_2$ найдите из $d_2\\parallel d_3$.',
          'Find the angle below $d_2$ from $d_2\\parallel d_3$.',
        ),
        S('$x=360^\\circ-145^\\circ-130^\\circ$'),
      ),
      '(180 - 145) + (180 - 130)',
      { show: (v) => `$${v}^\\circ$` },
    ),
    {
      figure: fig(
        "Uchta parallel to'g'ri chiziq; siniq chiziqning uchi d₂ da: yuqori burchak 145°, d₃ dagi burchak 130°, chapdagi burchak x",
        'Три параллельные прямые; вершина ломаной на d₂: верхний угол 145°, угол на d₃ 130°, левый угол x',
        'Three parallel lines; the vertex of the broken line is on d₂: upper angle 145°, angle on d₃ 130°, left angle x',
        [
          sg([0, 4], [9, 4]),
          sg([5, 2], [9, 2]),
          sg([0, 0], [9, 0]),
          sg([2.144, 4], [5, 2]),
          sg([5, 2], [3.322, 0]),
          ang([5, 2], [9, 2], [2.144, 4], '145°'),
          ang([3.322, 0], [0, 0], [5, 2], '130°'),
          ang([5, 2], [2.144, 4], [3.322, 0], 'x', 2),
          tx(9, 4, 'd₁', 'e'),
          tx(9, 2, 'd₂', 'e'),
          tx(9, 0, 'd₃', 'e'),
        ],
        320,
      ),
    },
  ),
  past(
    40,
    'att-quadrilaterals',
    3,
    mcn(
      T(
        '$ABCD$ parallelogrammning $B$ burchagi bissektrisasi $CD$ tomonni $F$ nuqtada, $AD$ tomonning davomini $E$ nuqtada kesadi. $BF=18$, $FE=12$, $BC=15$. Parallelogrammning perimetrini toping.',
        'Биссектриса угла $B$ параллелограмма $ABCD$ пересекает сторону $CD$ в точке $F$, а продолжение стороны $AD$ — в точке $E$. $BF=18$, $FE=12$, $BC=15$. Найдите периметр параллелограмма.',
        'The bisector of angle $B$ of parallelogram $ABCD$ meets side $CD$ at $F$ and the extension of side $AD$ at $E$. $BF=18$, $FE=12$, $BC=15$. Find the perimeter of the parallelogram.',
      ),
      80,
      [70, 75, 90],
      [
        T(
          '$AB\\parallel CD$: $\\angle BFC=\\angle ABF=\\angle FBC$, demak $BCF$ teng yonli va $CF=BC=15$.',
          '$AB\\parallel CD$: $\\angle BFC=\\angle ABF=\\angle FBC$, значит треугольник $BCF$ равнобедренный и $CF=BC=15$.',
          '$AB\\parallel CD$: $\\angle BFC=\\angle ABF=\\angle FBC$, so triangle $BCF$ is isosceles and $CF=BC=15$.',
        ),
        T(
          '$DE\\parallel BC$, shuning uchun $\\triangle DFE\\sim\\triangle CFB$: $\\frac{DF}{CF}=\\frac{FE}{BF}=\\frac{12}{18}=\\frac{2}{3}$.',
          '$DE\\parallel BC$, поэтому $\\triangle DFE\\sim\\triangle CFB$: $\\frac{DF}{CF}=\\frac{FE}{BF}=\\frac{12}{18}=\\frac{2}{3}$.',
          '$DE\\parallel BC$, so $\\triangle DFE\\sim\\triangle CFB$: $\\frac{DF}{CF}=\\frac{FE}{BF}=\\frac{12}{18}=\\frac{2}{3}$.',
        ),
        S('$DF=\\frac{2}{3}\\cdot 15=10,\\quad CD=15+10=25$'),
        S('$P=2(BC+CD)=2(15+25)=80$'),
      ],
      H(
        T(
          '$BCF$ uchburchakning burchaklarini solishtiring.',
          'Сравните углы треугольника $BCF$.',
          'Compare the angles of triangle $BCF$.',
        ),
        T(
          "$DFE$ va $CFB$ uchburchaklar o'xshash.",
          'Треугольники $DFE$ и $CFB$ подобны.',
          'Triangles $DFE$ and $CFB$ are similar.',
        ),
        S('$CF=15,\\quad DF=\\frac{12}{18}\\cdot 15$'),
      ),
      // AE = AB as well (isosceles ABE): AB = AD + DE
      '2*(15 + 15 + 15*Rational(12, 18))',
    ),
    {
      figure: fig(
        'ABCD parallelogramm; B burchak bissektrisasi CD ni F da, AD ning davomini E da kesadi; BF = 18, FE = 12, BC = 15',
        'Параллелограмм ABCD; биссектриса угла B пересекает CD в F и продолжение AD в E; BF = 18, FE = 12, BC = 15',
        'Parallelogram ABCD; the bisector of angle B meets CD at F and the extension of AD at E; BF = 18, FE = 12, BC = 15',
        [
          poly([
            [-29.2, 14.4],
            [-4.2, 14.4],
            [0, 0],
            [-25, 0],
          ]),
          sg([-4.2, 14.4], [-22.2, -9.6]),
          sg([-25, 0], [-22.2, -9.6]),
          ang([-4.2, 14.4], [-29.2, 14.4], [-22.2, -9.6]),
          ang([-4.2, 14.4], [-22.2, -9.6], [0, 0], undefined, 2),
          tx(-29.2, 14.4, 'A', 'nw'),
          tx(-4.2, 14.4, 'B', 'ne'),
          tx(0, 0, 'C', 'se'),
          tx(-25, 0, 'D', 'w'),
          tx(-15, 0, 'F', 'se'),
          tx(-22.2, -9.6, 'E', 's'),
          tx(-9.6, 7.2, '18', 'nw'),
          tx(-18.6, -4.8, '12', 'se'),
          tx(-2.1, 7.2, '15', 'e'),
        ],
      ),
    },
  ),
  past(
    41,
    'att-integral',
    4,
    mc(
      T(
        'Hisoblang: $\\int\\limits_{\\pi/12}^{\\pi/3}2\\left|\\sin^2x-\\frac{1}{2}\\right|dx$.',
        'Вычислите: $\\int\\limits_{\\pi/12}^{\\pi/3}2\\left|\\sin^2x-\\frac{1}{2}\\right|dx$.',
        'Compute $\\int\\limits_{\\pi/12}^{\\pi/3}2\\left|\\sin^2x-\\frac{1}{2}\\right|dx$.',
      ),
      '$\\frac{3-\\sqrt{3}}{4}$',
      ['$\\frac{\\sqrt{3}-1}{4}$', '$\\frac{1+\\sqrt{3}}{4}$', '$\\frac{3+\\sqrt{3}}{4}$'],
      [
        S('$2\\sin^2x-1=-\\cos 2x\\Rightarrow 2\\left|\\sin^2x-\\frac{1}{2}\\right|=|\\cos 2x|$'),
        T(
          '$\\cos 2x=0$ nuqtasi: $x=\\frac{\\pi}{4}$. $\\left[\\frac{\\pi}{12};\\frac{\\pi}{4}\\right]$ da $\\cos 2x\\ge 0$, $\\left[\\frac{\\pi}{4};\\frac{\\pi}{3}\\right]$ da $\\cos 2x\\le 0$.',
          '$\\cos 2x=0$ при $x=\\frac{\\pi}{4}$. На $\\left[\\frac{\\pi}{12};\\frac{\\pi}{4}\\right]$ $\\cos 2x\\ge 0$, на $\\left[\\frac{\\pi}{4};\\frac{\\pi}{3}\\right]$ $\\cos 2x\\le 0$.',
          '$\\cos 2x=0$ at $x=\\frac{\\pi}{4}$. On $\\left[\\frac{\\pi}{12},\\frac{\\pi}{4}\\right]$ $\\cos 2x\\ge 0$, on $\\left[\\frac{\\pi}{4},\\frac{\\pi}{3}\\right]$ $\\cos 2x\\le 0$.',
        ),
        S(
          '$\\int\\limits_{\\pi/12}^{\\pi/4}\\cos 2x\\,dx=\\frac{1}{2}\\left(\\sin\\frac{\\pi}{2}-\\sin\\frac{\\pi}{6}\\right)=\\frac{1}{4}$',
        ),
        S(
          '$-\\int\\limits_{\\pi/4}^{\\pi/3}\\cos 2x\\,dx=-\\frac{1}{2}\\left(\\sin\\frac{2\\pi}{3}-\\sin\\frac{\\pi}{2}\\right)=\\frac{1}{2}-\\frac{\\sqrt{3}}{4}$',
        ),
        S('$\\frac{1}{4}+\\frac{1}{2}-\\frac{\\sqrt{3}}{4}=\\frac{3-\\sqrt{3}}{4}$'),
      ],
      H(
        T(
          'Modul ichidagi ifodani ikkilangan burchak orqali yozing.',
          'Запишите выражение под модулем через двойной угол.',
          'Write the expression inside the absolute value through the double angle.',
        ),
        T(
          'Modul ichi nolga aylanadigan nuqtada integralni ikkiga ajrating.',
          'Разбейте интеграл в точке, где выражение под модулем равно нулю.',
          'Split the integral where the expression inside is zero.',
        ),
        S(
          '$\\int\\limits_{\\pi/12}^{\\pi/4}\\cos 2x\\,dx-\\int\\limits_{\\pi/4}^{\\pi/3}\\cos 2x\\,dx$',
        ),
      ),
      '(1 - 2*sin(x)**2).integrate((x, pi/12, pi/4)) + (2*sin(x)**2 - 1).integrate((x, pi/4, pi/3))',
      '(3 - sqrt(3))/4',
    ),
  ),
  past(
    42,
    'att-numbers',
    3,
    mcn(
      T(
        '$A$ va $B$ natural sonlar uchun $\\text{EKUB}(5A;5B)=20$ va $\\text{EKUK}(6A;6B)=288$. $|A-B|$ ning eng kichik qiymatini toping.',
        'Для натуральных чисел $A$ и $B$ известно: $\\text{НОД}(5A;5B)=20$ и $\\text{НОК}(6A;6B)=288$. Найдите наименьшее значение $|A-B|$.',
        'For natural numbers $A$ and $B$ the GCD of $5A$ and $5B$ is $20$ and the LCM of $6A$ and $6B$ is $288$. Find the least value of $|A-B|$.',
      ),
      4,
      [8, 12, 44],
      [
        T(
          "Umumiy ko'paytuvchi tashqariga chiqadi: $\\text{EKUB}(A;B)=20:5=4$, $\\text{EKUK}(A;B)=288:6=48$.",
          'Общий множитель выносится: $\\text{НОД}(A;B)=20:5=4$, $\\text{НОК}(A;B)=288:6=48$.',
          'A common factor can be taken out: the GCD of $A$ and $B$ is $20:5=4$, their LCM is $288:6=48$.',
        ),
        T(
          "$A=4m$, $B=4n$, bunda $m$ va $n$ o'zaro tub. $AB=4\\cdot 48=192$, demak $mn=12$.",
          '$A=4m$, $B=4n$, где $m$ и $n$ взаимно просты. $AB=4\\cdot 48=192$, значит $mn=12$.',
          '$A=4m$, $B=4n$ with $m$ and $n$ coprime. $AB=4\\cdot 48=192$, so $mn=12$.',
        ),
        T(
          "O'zaro tub juftliklar: $1$ va $12$; $3$ va $4$. Mos ayirmalar: $4\\cdot 11=44$ va $4\\cdot 1=4$.",
          'Взаимно простые пары: $1$ и $12$; $3$ и $4$. Соответствующие разности: $4\\cdot 11=44$ и $4\\cdot 1=4$.',
          'The coprime pairs are $1$ and $12$; $3$ and $4$. The differences are $4\\cdot 11=44$ and $4\\cdot 1=4$.',
        ),
        T(
          'Eng kichik qiymat $4$ (sonlar $12$ va $16$).',
          'Наименьшее значение $4$ (числа $12$ и $16$).',
          'The least value is $4$ (the numbers $12$ and $16$).',
        ),
      ],
      H(
        T(
          "$A$ va $B$ ning o'zining EKUB va EKUK ini toping.",
          'Найдите НОД и НОК самих чисел $A$ и $B$.',
          'Find the GCD and LCM of $A$ and $B$ themselves.',
        ),
        T(
          "Sonlarni EKUB va o'zaro tub ko'paytuvchilar orqali yozing.",
          'Запишите числа через НОД и взаимно простые множители.',
          'Write the numbers through the GCD and coprime factors.',
        ),
        T(
          "$A=4m$, $B=4n$, $mn=12$, $m$ va $n$ o'zaro tub.",
          '$A=4m$, $B=4n$, $mn=12$, $m$ и $n$ взаимно просты.',
          '$A=4m$, $B=4n$, $mn=12$, $m$ and $n$ coprime.',
        ),
      ),
      '(lambda L: min([Abs(a - b) for a in L for b in L if Integer(5*a).gcd(5*b) == 20 and 36*a*b/Integer(6*a).gcd(6*b) == 288]))([1,2,3,4,6,8,12,16,24,48])',
    ),
  ),
  past(
    43,
    'att-parameters',
    2,
    mc(
      T(
        "Rasmda $y=ax^2+bx+c$ funksiya grafigi berilgan. Quyidagi mulohazalardan qaysilari to'g'ri?\nI. $a>0$\nII. $c<0$\nIII. $ab<0$",
        'На рисунке дан график функции $y=ax^2+bx+c$. Какие из утверждений верны?\nI. $a>0$\nII. $c<0$\nIII. $ab<0$',
        'The picture shows the graph of $y=ax^2+bx+c$. Which statements are true?\nI. $a>0$\nII. $c<0$\nIII. $ab<0$',
      ),
      opt('I, II va III', 'I, II и III', 'I, II and III'),
      [
        opt('faqat I va II', 'только I и II', 'only I and II'),
        opt('faqat I va III', 'только I и III', 'only I and III'),
        opt('faqat II va III', 'только II и III', 'only II and III'),
      ],
      [
        T(
          "Parabola tarmoqlari yuqoriga qaragan: $a>0$. I to'g'ri.",
          'Ветви параболы направлены вверх: $a>0$. I верно.',
          'The parabola opens upwards: $a>0$. I is true.',
        ),
        T(
          "$c=y(0)$; grafik $Oy$ o'qini $Ox$ dan pastda kesadi, demak $c<0$. II to'g'ri.",
          '$c=y(0)$; график пересекает ось $Oy$ ниже $Ox$, значит $c<0$. II верно.',
          '$c=y(0)$; the graph meets the $y$-axis below the $x$-axis, so $c<0$. II is true.',
        ),
        T(
          "Uchining absissasi $-\\frac{b}{2a}>0$, demak $a$ va $b$ turli ishorali: $ab<0$. III to'g'ri.",
          'Абсцисса вершины $-\\frac{b}{2a}>0$, значит $a$ и $b$ разных знаков: $ab<0$. III верно.',
          'The vertex has abscissa $-\\frac{b}{2a}>0$, so $a$ and $b$ have opposite signs: $ab<0$. III is true.',
        ),
      ],
      H(
        T(
          'Har bir koeffitsiyent grafikning qaysi xossasini belgilashini eslang.',
          'Вспомните, какое свойство графика определяет каждый коэффициент.',
          'Recall which property of the graph each coefficient controls.',
        ),
        T(
          "$c$ — $Oy$ o'qi bilan kesishish nuqtasi, $b$ ning ishorasi uchning joyiga bog'liq.",
          '$c$ — точка пересечения с осью $Oy$, знак $b$ зависит от положения вершины.',
          '$c$ is the intersection with the $y$-axis; the sign of $b$ depends on where the vertex is.',
        ),
        T(
          "$x_0=-\\frac{b}{2a}$ ning ishorasini rasmdan ko'ring.",
          'Посмотрите на рисунке знак $x_0=-\\frac{b}{2a}$.',
          'Read the sign of $x_0=-\\frac{b}{2a}$ from the picture.',
        ),
      ),
    ),
    {
      figure: fig(
        "Tarmoqlari yuqoriga qaragan parabola, uchi to'rtinchi chorakda, Ox o'qini ikki tomonda kesadi",
        'Парабола с ветвями вверх, вершина в четвёртой четверти, пересекает ось Ox по обе стороны от начала координат',
        'A parabola opening upwards with vertex in the fourth quadrant; it meets the x-axis on both sides of the origin',
        [
          { t: 'axes', x: [-2, 4], y: [-4, 3] },
          { t: 'curve', p: graph((x) => (x + 0.7) * (x - 2.7), -1.45, 3.45) },
          tx(0, 0, '0', 'sw'),
        ],
        220,
      ),
    },
  ),
  past(
    44,
    'att-vectors',
    3,
    mc(
      T(
        '$|\\vec a|=4$, $|\\vec b|=5$, $|\\vec a-\\vec b|=5$. $|2\\vec a+\\vec b|$ ni toping.',
        '$|\\vec a|=4$, $|\\vec b|=5$, $|\\vec a-\\vec b|=5$. Найдите $|2\\vec a+\\vec b|$.',
        '$|\\vec a|=4$, $|\\vec b|=5$, $|\\vec a-\\vec b|=5$. Find $|2\\vec a+\\vec b|$.',
      ),
      '$11$',
      ['$13$', '$\\sqrt{57}$', '$\\sqrt{105}$'],
      [
        S(
          '$|\\vec a-\\vec b|^2=|\\vec a|^2-2\\vec a\\cdot\\vec b+|\\vec b|^2\\Rightarrow 25=16-2\\vec a\\cdot\\vec b+25$',
        ),
        S('$\\vec a\\cdot\\vec b=8$'),
        S('$|2\\vec a+\\vec b|^2=4|\\vec a|^2+4\\vec a\\cdot\\vec b+|\\vec b|^2=64+32+25=121$'),
        S('$|2\\vec a+\\vec b|=\\sqrt{121}=11$'),
      ],
      H(
        T(
          "Vektor uzunligining kvadrati uning o'ziga skalyar ko'paytmasiga teng.",
          'Квадрат длины вектора равен его скалярному квадрату.',
          'The square of the length of a vector is its dot product with itself.',
        ),
        T(
          "$|\\vec a-\\vec b|^2$ dan skalyar ko'paytmani toping.",
          'Из $|\\vec a-\\vec b|^2$ найдите скалярное произведение.',
          'Find the dot product from $|\\vec a-\\vec b|^2$.',
        ),
        S('$|2\\vec a+\\vec b|^2=4\\cdot 16+4\\cdot 8+25$'),
      ),
      // coordinates: a = (4, 0), b = (2, y) with 4 + y^2 = 25
      'sqrt((2*4 + 2)**2 + (25 - 2**2))',
      '11',
    ),
  ),
  past(
    45,
    'att-round-solids',
    4,
    mc(
      T(
        "Radiusi $7$ bo'lgan sharga asosining tomoni $12$ bo'lgan muntazam uchburchakli piramida ichki chizilgan, shar markazi $O$ piramidadan tashqarida (asos ostida). Piramida balandligining o'rtasidan asosga parallel o'tkazilgan tekislik sharni qanday yuzali doira bo'yicha kesadi?",
        'В шар радиуса $7$ вписана правильная треугольная пирамида со стороной основания $12$, причём центр шара $O$ лежит вне пирамиды (под основанием). Через середину высоты пирамиды проведена плоскость, параллельная основанию. Найдите площадь сечения шара этой плоскостью.',
        'A regular triangular pyramid with base side $12$ is inscribed in a ball of radius $7$; the centre $O$ of the ball is outside the pyramid (below its base). A plane parallel to the base passes through the midpoint of the height. Find the area of the section of the ball by this plane.',
      ),
      '$33\\pi$',
      ['$40\\pi$', '$48\\pi$', '$49\\pi$'],
      [
        T(
          'Asosga tashqi chizilgan aylana radiusi: $r=\\frac{12}{\\sqrt{3}}=4\\sqrt{3}$.',
          'Радиус окружности, описанной около основания: $r=\\frac{12}{\\sqrt{3}}=4\\sqrt{3}$.',
          'The circumradius of the base is $r=\\frac{12}{\\sqrt{3}}=4\\sqrt{3}$.',
        ),
        T(
          'Shar markazidan asosgacha: $OH=\\sqrt{7^2-48}=1$.',
          'Расстояние от центра шара до основания: $OH=\\sqrt{7^2-48}=1$.',
          'The distance from the centre to the base is $OH=\\sqrt{7^2-48}=1$.',
        ),
        T(
          "Markaz asos ostida, demak piramida balandligi $SH=7-1=6$, uning o'rtasi asosdan $3$ masofada.",
          'Центр под основанием, поэтому высота пирамиды $SH=7-1=6$, её середина на расстоянии $3$ от основания.',
          'The centre is below the base, so the height is $SH=7-1=6$ and its midpoint is $3$ above the base.',
        ),
        T(
          'Markazdan kesuvchi tekislikkacha $1+3=4$. Kesim yuzi: $S=\\pi(7^2-4^2)=33\\pi$.',
          'От центра до секущей плоскости $1+3=4$. Площадь сечения $S=\\pi(7^2-4^2)=33\\pi$.',
          'The plane is $1+3=4$ from the centre. The area of the section is $S=\\pi(7^2-4^2)=33\\pi$.',
        ),
      ],
      H(
        T(
          "Shar markazidan asos tekisligigacha bo'lgan masofani toping.",
          'Найдите расстояние от центра шара до плоскости основания.',
          'Find the distance from the centre of the ball to the base plane.',
        ),
        T(
          'Piramida balandligi radius va shu masofa ayirmasiga teng (markaz asos ostida).',
          'Высота пирамиды равна разности радиуса и этого расстояния (центр под основанием).',
          'The height of the pyramid is the radius minus this distance (the centre is below the base).',
        ),
        S('$OH=1,\\ SH=6,\\ S=\\pi\\left(7^2-(1+3)^2\\right)$'),
      ),
      '(lambda d: pi*(49 - ((7 - d)/2 + d)**2))(sqrt(49 - (12/sqrt(3))**2))',
      '33*pi',
    ),
    {
      figure: fig(
        "Shar va piramidaning SA yon qirra va SH balandlik orqali o'tgan kesimi: O markaz asos ostida, balandlik o'rtasidan o'tgan gorizontal vatar ajratilgan",
        'Сечение шара и пирамиды плоскостью через ребро SA и высоту SH: центр O под основанием, выделена горизонтальная хорда через середину высоты',
        'Section of the ball and the pyramid through the edge SA and the height SH: the centre O is below the base; the horizontal chord through the midpoint of the height is marked',
        [
          { t: 'circle', c: [0, 0], r: 7 },
          poly([
            [-6.928, 1],
            [0, 7],
            [3.464, 1],
          ]),
          dash([0, 7], [0, 0]),
          sg([-5.745, 4], [5.745, 4], { bold: true }),
          dash([0, 0], [5.745, 4]),
          dot([0, 0]),
          tx(-6.928, 1, 'A', 'w'),
          tx(0, 7, 'S', 'n'),
          tx(3.464, 1, 'M', 'se'),
          tx(0, 1, 'H', 'sw'),
          tx(0, 0, 'O', 's'),
          tx(4.2, 2.925, '7', 'se'),
        ],
        250,
      ),
    },
  ),
  past(
    46,
    'att-word-problems',
    4,
    mcn(
      T(
        "Birinchi savatda $50$ ta qizil olma, ikkinchisida faqat yashil olmalar bor. Birinchi savatdagi olmalarning $40\\%$ i ikkinchi savatga solindi. So'ng ikkinchi savatdagi qizil olmalarning ham, yashil olmalarning ham $20\\%$ i birinchi savatga qaytarildi. Endi birinchi savatdagi qizil olmalar ikkinchi savatdagi yashil olmalardan $26$ ta ko'p. Boshida ikkinchi savatda nechta olma bo'lgan?",
        'В первой корзине $50$ красных яблок, во второй только зелёные. $40\\%$ яблок первой корзины переложили во вторую. Затем $20\\%$ красных и $20\\%$ зелёных яблок второй корзины вернули в первую. Теперь красных яблок в первой корзине на $26$ больше, чем зелёных во второй. Сколько яблок было во второй корзине вначале?',
        'The first basket holds $50$ red apples, the second only green ones. $40\\%$ of the apples of the first basket were moved to the second. Then $20\\%$ of the red and $20\\%$ of the green apples in the second basket were moved back to the first. Now the first basket has $26$ more red apples than the second has green ones. How many apples were in the second basket at the start?',
      ),
      10,
      [8, 12, 15],
      [
        T(
          "Ikkinchi savatda dastlab $x$ ta yashil olma bo'lsin. Unga $50\\cdot 0{,}4=20$ ta qizil olma qo'shildi, birinchisida $30$ ta qoldi.",
          'Пусть во второй корзине было $x$ зелёных яблок. Туда добавили $50\\cdot 0{,}4=20$ красных, в первой осталось $30$.',
          'Let the second basket have $x$ green apples at first. It received $50\\cdot 0.4=20$ red ones and $30$ remained in the first.',
        ),
        T(
          'Qaytarilgan qizil olmalar $20\\cdot 0{,}2=4$ ta: birinchi savatda $30+4=34$ ta qizil olma.',
          'Вернули $20\\cdot 0{,}2=4$ красных: в первой корзине стало $30+4=34$ красных.',
          '$20\\cdot 0.2=4$ red apples came back, so the first basket has $30+4=34$ red apples.',
        ),
        T(
          'Ikkinchi savatda $x-0{,}2x=0{,}8x$ ta yashil olma qoldi.',
          'Во второй корзине осталось $x-0{,}2x=0{,}8x$ зелёных.',
          'The second basket still has $x-0.2x=0.8x$ green apples.',
        ),
        T(
          '$34-0{,}8x=26\\Rightarrow 0{,}8x=8\\Rightarrow x=10$',
          '$34-0{,}8x=26\\Rightarrow 0{,}8x=8\\Rightarrow x=10$',
          '$34-0.8x=26\\Rightarrow 0.8x=8\\Rightarrow x=10$',
        ),
      ],
      H(
        T(
          'Qizil va yashil olmalarni alohida-alohida kuzatib boring.',
          'Следите отдельно за красными и зелёными яблоками.',
          'Keep track of the red and the green apples separately.',
        ),
        T(
          "Birinchi savatdagi qizil olmalar soni $x$ ga bog'liq emas.",
          'Число красных яблок в первой корзине не зависит от $x$.',
          'The number of red apples in the first basket does not depend on $x$.',
        ),
        T('$34-0{,}8x=26$', '$34-0{,}8x=26$', '$34-0.8x=26$'),
      ),
      'solve(Eq(50*Rational(3,5) + 50*Rational(2,5)/5, Rational(4,5)*x + 26), x)[0]',
    ),
  ),
];
