/** Attestation, spring 2025: questions 101–120. */
import type { FigureItem, Pt } from '../../figure';
import { FACT, H, S, T, mcf, mcn, opt, piOpt, pyRange, sqOpt } from '../../programs/bank-kit';
import { mc } from '../../school/kit';
import { past, type PastItem } from './types';

type Side = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';
const seg = (a: Pt, b: Pt, o: { dash?: boolean; arrow?: boolean; bold?: boolean } = {}) =>
  ({ t: 'seg', a, b, ...o }) satisfies FigureItem;
const txt = (at: Pt, s: string, pos?: Side) =>
  ({ t: 'text', at, s, ...(pos ? { pos } : {}) }) satisfies FigureItem;
const poly = (p: Pt[], shade = false) =>
  ({ t: 'poly', p, ...(shade ? { shade } : {}) }) satisfies FigureItem;
/** An interval (or union) in both notations. */
const iv = (s: string) => opt(s, s, s.replace(/;/g, ','));
/** Points of the ellipse c + u·cos t + v·sin t, t from a to b degrees. */
const ell = (c: Pt, u: Pt, v: Pt, a = 0, b = 360): Pt[] =>
  Array.from({ length: 37 }, (_, i): Pt => {
    const t = ((a + ((b - a) * i) / 36) * Math.PI) / 180;
    return [
      c[0] + u[0] * Math.cos(t) + v[0] * Math.sin(t),
      c[1] + u[1] * Math.cos(t) + v[1] * Math.sin(t),
    ];
  });
/** Tilted cylinder of question 120: axis at 35°, diameter 3, a : b = 4 : 5. */
const W = (35 * Math.PI) / 180;
const AX: Pt = [Math.cos(W), Math.sin(W)];
const UP: Pt = [-1.5 * Math.sin(W), 1.5 * Math.cos(W)];
const A120 = (3 * Math.cos(W)) / Math.sin(W);
const LEN = (A120 * 9) / 4;
const along = (d: number, k = 0): Pt => [AX[0] * d + UP[0] * k, AX[1] * d + UP[1] * k];

export const spring2025f: PastItem[] = [
  past(
    101,
    'att-word-problems',
    5,
    mcn(
      T(
        "$A$ jo'mrak idishni yuqoridan to'ldiradi, $B$ va $C$ jo'mraklar suvni chiqaradi. $C$ jo'mrak idish tubida, $B$ jo'mrak esa tubidan balandlikning $\\frac{1}{3}$ qismida o'rnatilgan. $A$ ning unumi $B$ va $C$ ning har birinikidan $3$ marta katta. Uchala jo'mrak birga ochilsa, bo'sh idish $15$ soatda to'ladi. $A$ jo'mrakning yolg'iz o'zi idishni necha soatda to'ldiradi?",
        'Кран $A$ наполняет бак сверху, краны $B$ и $C$ выпускают воду. Кран $C$ стоит у дна, кран $B$ — на высоте $\\frac{1}{3}$ бака от дна. Производительность $A$ в $3$ раза больше производительности каждого из кранов $B$ и $C$. Если открыть все три крана, пустой бак наполнится за $15$ часов. За сколько часов наполнит бак один кран $A$?',
        'Tap $A$ fills a tank from above, while taps $B$ and $C$ let water out. Tap $C$ is at the bottom and tap $B$ is at $\\frac{1}{3}$ of the height. The rate of $A$ is $3$ times the rate of each of $B$ and $C$. With all three taps open the empty tank is filled in $15$ hours. In how many hours does $A$ alone fill it?',
      ),
      6,
      [8, 10, 12],
      [
        T(
          "$B$ va $C$ ning unumi $v$, $A$ niki $3v$, idish hajmi $V$ bo'lsin.",
          'Пусть производительность $B$ и $C$ равна $v$, крана $A$ — $3v$, объём бака $V$.',
          'Let $B$ and $C$ have rate $v$, $A$ rate $3v$, and the tank volume $V$.',
        ),
        T(
          "Pastki $\\frac{V}{3}$ qismda faqat $A$ va $C$ ta'sir qiladi: tezlik $3v-v=2v$, vaqt $\\frac{V}{3}:2v=\\frac{V}{6v}$.",
          'В нижней части $\\frac{V}{3}$ действуют только $A$ и $C$: скорость $3v-v=2v$, время $\\frac{V}{3}:2v=\\frac{V}{6v}$.',
          'In the lower part $\\frac{V}{3}$ only $A$ and $C$ act: the rate is $3v-v=2v$ and the time $\\frac{V}{3}:2v=\\frac{V}{6v}$.',
        ),
        T(
          "Yuqori $\\frac{2V}{3}$ qismda uchalasi ta'sir qiladi: tezlik $3v-2v=v$, vaqt $\\frac{2V}{3v}$.",
          'В верхней части $\\frac{2V}{3}$ действуют все три: скорость $3v-2v=v$, время $\\frac{2V}{3v}$.',
          'In the upper part $\\frac{2V}{3}$ all three act: the rate is $3v-2v=v$ and the time $\\frac{2V}{3v}$.',
        ),
        S('$\\frac{V}{6v}+\\frac{2V}{3v}=\\frac{5V}{6v}=15\\Rightarrow\\frac{V}{v}=18$'),
        T(
          "$A$ ning yolg'iz o'zi: $\\frac{V}{3v}=\\frac{18}{3}=6$ soat.",
          'Один кран $A$: $\\frac{V}{3v}=\\frac{18}{3}=6$ часов.',
          'Tap $A$ alone: $\\frac{V}{3v}=\\frac{18}{3}=6$ hours.',
        ),
      ],
      H(
        T(
          "$B$ jo'mrak suv unga yetgandan keyingina ishlaydi.",
          'Кран $B$ начинает работать, только когда вода дойдёт до него.',
          'Tap $B$ works only after the water has reached it.',
        ),
        T(
          "To'lishni ikki bosqichga ajrating va har birida umumiy tezlikni toping.",
          'Разбейте наполнение на два этапа и найдите скорость на каждом.',
          'Split the filling into two stages and find the net rate of each.',
        ),
        S('$\\frac{V}{3}:2v+\\frac{2V}{3}:v=15$'),
      ),
      'solve(Eq(Rational(1,3)/(1/x-1/(3*x))+Rational(2,3)/(1/x-2/(3*x)),15),x)[0]',
    ),
    {
      figure: {
        alt: {
          uz: "Balandligi 3h bo'lgan idish: A jo'mrak yuqoridan suv quyadi, B tubidan h balandlikda, C tubida suvni chiqaradi",
          ru: 'Бак высотой 3h: кран A наливает воду сверху, B на высоте h от дна и C у дна выпускают её',
          en: 'A tank of height 3h: tap A pours water in at the top, B at height h and C at the bottom let it out',
        },
        w: 250,
        items: [
          seg([0, 6], [0, 0], { bold: true }),
          seg([0, 0], [5, 0], { bold: true }),
          seg([5, 0], [5, 6], { bold: true }),
          seg([-0.6, 6], [0.6, 6]),
          seg([0.6, 6], [0.6, 5.1], { arrow: true }),
          seg([5, 2], [5.9, 2]),
          seg([5.9, 2], [5.9, 1.1], { arrow: true }),
          seg([5, 0.1], [5.9, 0.1]),
          seg([5.9, 0.1], [5.9, -0.8], { arrow: true }),
          seg([0, 2], [5, 2], { dash: true }),
          txt([-0.6, 6], 'A', 'w'),
          txt([5.9, 2], 'B', 'ne'),
          txt([5.9, 0.1], 'C', 'ne'),
          txt([5, 1], 'h', 'w'),
          txt([5, 4], '2h', 'w'),
        ],
      },
    },
  ),
  past(
    102,
    'att-quadrilaterals',
    4,
    mc(
      T(
        "$ABCD$ trapetsiyada ($AD\\parallel BC$) $BD$ diagonalga $AM$ va $CN$ perpendikulyarlar tushirilgan. $BM:ND=2:3$, $BC=3$, $AD=4$ va $BD=2\\sqrt{5}$ bo'lsa, $CN$ ni toping.",
        'В трапеции $ABCD$ ($AD\\parallel BC$) к диагонали $BD$ проведены перпендикуляры $AM$ и $CN$. $BM:ND=2:3$, $BC=3$, $AD=4$, $BD=2\\sqrt{5}$. Найдите $CN$.',
        'In trapezoid $ABCD$ ($AD\\parallel BC$) perpendiculars $AM$ and $CN$ are drawn to the diagonal $BD$. $BM:ND=2:3$, $BC=3$, $AD=4$ and $BD=2\\sqrt{5}$. Find $CN$.',
      ),
      '$2$',
      ['$1$', '$\\sqrt{2}$', '$\\sqrt{3}$'],
      [
        T(
          "$\\angle CBD=\\angle ADB$ (ichki almashinuvchi), shuning uchun to'g'ri burchakli uchburchaklar o'xshash: $\\triangle BNC\\sim\\triangle DMA$ va $\\frac{BN}{DM}=\\frac{BC}{AD}=\\frac{3}{4}$.",
          '$\\angle CBD=\\angle ADB$ (накрест лежащие), поэтому прямоугольные треугольники подобны: $\\triangle BNC\\sim\\triangle DMA$ и $\\frac{BN}{DM}=\\frac{BC}{AD}=\\frac{3}{4}$.',
          '$\\angle CBD=\\angle ADB$ (alternate angles), so the right triangles are similar: $\\triangle BNC\\sim\\triangle DMA$ and $\\frac{BN}{DM}=\\frac{BC}{AD}=\\frac{3}{4}$.',
        ),
        T(
          "$BM=2k$, $ND=3k$, $MN=m$ bo'lsin. Unda $\\frac{2k+m}{3k+m}=\\frac{3}{4}\\Rightarrow 8k+4m=9k+3m\\Rightarrow m=k$.",
          'Пусть $BM=2k$, $ND=3k$, $MN=m$. Тогда $\\frac{2k+m}{3k+m}=\\frac{3}{4}\\Rightarrow 8k+4m=9k+3m\\Rightarrow m=k$.',
          'Let $BM=2k$, $ND=3k$, $MN=m$. Then $\\frac{2k+m}{3k+m}=\\frac{3}{4}\\Rightarrow 8k+4m=9k+3m\\Rightarrow m=k$.',
        ),
        S('$BD=2k+k+3k=6k=2\\sqrt{5}\\Rightarrow k=\\frac{\\sqrt{5}}{3},\\quad BN=3k=\\sqrt{5}$'),
        S('$CN=\\sqrt{BC^2-BN^2}=\\sqrt{9-5}=2$'),
      ],
      H(
        T(
          "$BNC$ va $DMA$ to'g'ri burchakli uchburchaklarni solishtiring.",
          'Сравните прямоугольные треугольники $BNC$ и $DMA$.',
          'Compare the right triangles $BNC$ and $DMA$.',
        ),
        T(
          '$BM=2k$, $ND=3k$ deb olib, $MN$ ni $k$ orqali toping.',
          'Обозначьте $BM=2k$, $ND=3k$ и выразите $MN$ через $k$.',
          'Put $BM=2k$, $ND=3k$ and express $MN$ through $k$.',
        ),
        S('$BD=6k,\\quad BN=3k,\\quad CN=\\sqrt{BC^2-BN^2}$'),
      ),
      '(lambda s: sqrt(9-(2*s[x]+s[y])**2))(solve([Eq(4*(2*x+y),3*(3*x+y)),Eq(5*x+y,2*sqrt(5))],[x,y]))',
      '2',
    ),
    {
      figure: {
        alt: {
          uz: 'ABCD trapetsiya, BD diagonalga tushirilgan AM va CN perpendikulyarlar',
          ru: 'Трапеция ABCD с перпендикулярами AM и CN к диагонали BD',
          en: 'Trapezoid ABCD with perpendiculars AM and CN to the diagonal BD',
        },
        items: [
          poly([
            [-0.667, 0],
            [0, 2.981],
            [3, 2.981],
            [3.333, 0],
          ]),
          seg([0, 2.981], [3.333, 0]),
          seg([-0.667, 0], [1.111, 1.988]),
          seg([3, 2.981], [1.667, 1.491]),
          { t: 'right', v: [1.111, 1.988], a: [-0.667, 0], b: [0, 2.981] },
          { t: 'right', v: [1.667, 1.491], a: [3, 2.981], b: [3.333, 0] },
          txt([-0.667, 0], 'A', 'sw'),
          txt([0, 2.981], 'B', 'nw'),
          txt([3, 2.981], 'C', 'ne'),
          txt([3.333, 0], 'D', 'se'),
          txt([1.111, 1.988], 'M', 'ne'),
          txt([1.667, 1.491], 'N', 'sw'),
        ],
      },
    },
  ),
  past(
    103,
    'att-equations',
    4,
    mcn(
      T(
        '$\\sqrt{-x^2+6x+5}>8-x$ tengsizlikning nechta butun yechimi bor?',
        'Сколько целых решений имеет неравенство $\\sqrt{-x^2+6x+5}>8-x$?',
        'How many integer solutions does $\\sqrt{-x^2+6x+5}>8-x$ have?',
      ),
      2,
      [0, 1, 3],
      [
        T(
          "Aniqlanish sohasi: $-x^2+6x+5\\ge 0\\Rightarrow 3-\\sqrt{14}\\le x\\le 3+\\sqrt{14}\\approx 6{,}74$. Bu yerda $8-x>0$, ikkala tomonni kvadratga ko'tarish mumkin.",
          'Область определения: $-x^2+6x+5\\ge 0\\Rightarrow 3-\\sqrt{14}\\le x\\le 3+\\sqrt{14}\\approx 6{,}74$. Здесь $8-x>0$, можно возвести обе части в квадрат.',
          'Domain: $-x^2+6x+5\\ge 0\\Rightarrow 3-\\sqrt{14}\\le x\\le 3+\\sqrt{14}\\approx 6.74$. There $8-x>0$, so both sides may be squared.',
        ),
        S('$-x^2+6x+5>64-16x+x^2\\Rightarrow 2x^2-22x+59<0$'),
        T(
          '$\\frac{11-\\sqrt{3}}{2}<x<\\frac{11+\\sqrt{3}}{2}$, taxminan $4{,}63<x<6{,}37$ — bu oraliq aniqlanish sohasida yotadi.',
          '$\\frac{11-\\sqrt{3}}{2}<x<\\frac{11+\\sqrt{3}}{2}$, приближённо $4{,}63<x<6{,}37$ — промежуток лежит в области определения.',
          '$\\frac{11-\\sqrt{3}}{2}<x<\\frac{11+\\sqrt{3}}{2}$, about $4.63<x<6.37$, which lies inside the domain.',
        ),
        T(
          'Butun yechimlar: $5$ va $6$ — ikkita.',
          'Целые решения: $5$ и $6$ — их два.',
          'The integer solutions are $5$ and $6$: two of them.',
        ),
      ],
      H(
        T(
          'Avval aniqlanish sohasini toping va $8-x$ ning ishorasiga qarang.',
          'Сначала найдите область определения и знак $8-x$.',
          'First find the domain and the sign of $8-x$ on it.',
        ),
        T(
          "Ikkala tomon manfiy bo'lmaganda tengsizlikni kvadratga ko'taring.",
          'Когда обе части неотрицательны, возведите неравенство в квадрат.',
          'When both sides are non-negative, square the inequality.',
        ),
        S('$2x^2-22x+59<0$'),
      ),
      `[1 for x in ${pyRange(0, 6)} if sqrt(-x*x+6*x+5) > 8-x].count(1)`,
    ),
  ),
  past(
    104,
    'att-vectors',
    3,
    mcn(
      T(
        '$\\vec a(x;4)$, $\\vec b(2;-3)$, $\\vec c(6;8)$ vektorlar berilgan, $\\vec a$ va $\\vec c$ kollinear. $|\\vec a+\\vec b|^2+|\\vec a-\\vec b|^2$ ni hisoblang.',
        'Даны векторы $\\vec a(x;4)$, $\\vec b(2;-3)$, $\\vec c(6;8)$, причём $\\vec a$ и $\\vec c$ коллинеарны. Вычислите $|\\vec a+\\vec b|^2+|\\vec a-\\vec b|^2$.',
        'Given the vectors $\\vec a(x,4)$, $\\vec b(2,-3)$, $\\vec c(6,8)$ with $\\vec a$ and $\\vec c$ collinear, compute $|\\vec a+\\vec b|^2+|\\vec a-\\vec b|^2$.',
      ),
      76,
      [72, 74, 78],
      [
        T(
          'Kollinearlik sharti: $\\frac{x}{6}=\\frac{4}{8}\\Rightarrow x=3$.',
          'Условие коллинеарности: $\\frac{x}{6}=\\frac{4}{8}\\Rightarrow x=3$.',
          'Collinearity: $\\frac{x}{6}=\\frac{4}{8}\\Rightarrow x=3$.',
        ),
        S('$|\\vec a|^2=3^2+4^2=25,\\quad |\\vec b|^2=2^2+(-3)^2=13$'),
        T(
          'Parallelogramm ayniyati: $|\\vec a+\\vec b|^2+|\\vec a-\\vec b|^2=2\\left(|\\vec a|^2+|\\vec b|^2\\right)=2\\cdot 38=76$.',
          'Тождество параллелограмма: $|\\vec a+\\vec b|^2+|\\vec a-\\vec b|^2=2\\left(|\\vec a|^2+|\\vec b|^2\\right)=2\\cdot 38=76$.',
          'Parallelogram law: $|\\vec a+\\vec b|^2+|\\vec a-\\vec b|^2=2\\left(|\\vec a|^2+|\\vec b|^2\\right)=2\\cdot 38=76$.',
        ),
      ],
      H(
        T(
          'Kollinear vektorlarning koordinatalari proporsional.',
          'Координаты коллинеарных векторов пропорциональны.',
          'Collinear vectors have proportional coordinates.',
        ),
        T(
          "Parallelogramm diagonallari kvadratlari yig'indisi haqidagi ayniyatni eslang.",
          'Вспомните тождество о сумме квадратов диагоналей параллелограмма.',
          'Recall the identity for the sum of squares of the diagonals of a parallelogram.',
        ),
        S('$2\\left(|\\vec a|^2+|\\vec b|^2\\right)$'),
      ),
      '(lambda t: (t+2)**2+(4-3)**2+(t-2)**2+(4+3)**2)(solve(Eq(8*x,4*6),x)[0])',
    ),
  ),
  past(
    105,
    'att-derivative',
    4,
    mc(
      T(
        "$ABCD$ to'g'ri to'rtburchakda $AB=6$. $BC$ tomonda $ED=AD$ bo'ladigan $E$ nuqta olinib, $ECD$ uchburchak qirqib tashlandi. $ABED$ to'rtburchak yuzining eng kichik qiymatini toping.",
        'В прямоугольнике $ABCD$ $AB=6$. На стороне $BC$ взяли точку $E$ так, что $ED=AD$, и отрезали треугольник $ECD$. Найдите наименьшую возможную площадь четырёхугольника $ABED$.',
        'In rectangle $ABCD$, $AB=6$. A point $E$ on $BC$ with $ED=AD$ is taken and triangle $ECD$ is cut off. Find the least possible area of quadrilateral $ABED$.',
      ),
      sqOpt(18, 3),
      [sqOpt(16, 3), sqOpt(14, 3), sqOpt(12, 3)],
      [
        T(
          "$AD=ED=x$ bo'lsin ($x>6$). $ECD$ uchburchakda $CD=6$, demak $EC=\\sqrt{x^2-36}$, $BE=x-\\sqrt{x^2-36}$.",
          'Пусть $AD=ED=x$ ($x>6$). В треугольнике $ECD$ $CD=6$, поэтому $EC=\\sqrt{x^2-36}$, $BE=x-\\sqrt{x^2-36}$.',
          'Let $AD=ED=x$ ($x>6$). In triangle $ECD$, $CD=6$, so $EC=\\sqrt{x^2-36}$ and $BE=x-\\sqrt{x^2-36}$.',
        ),
        T(
          "$ABED$ — to'g'ri burchakli trapetsiya: $S(x)=\\frac{BE+AD}{2}\\cdot 6=3\\left(2x-\\sqrt{x^2-36}\\right)$.",
          '$ABED$ — прямоугольная трапеция: $S(x)=\\frac{BE+AD}{2}\\cdot 6=3\\left(2x-\\sqrt{x^2-36}\\right)$.',
          '$ABED$ is a right trapezoid: $S(x)=\\frac{BE+AD}{2}\\cdot 6=3\\left(2x-\\sqrt{x^2-36}\\right)$.',
        ),
        T(
          "$S'(x)=3\\left(2-\\frac{x}{\\sqrt{x^2-36}}\\right)=0\\Rightarrow x^2=4(x^2-36)\\Rightarrow x^2=48,\\ x=4\\sqrt{3}$. Bu nuqtagacha $S'<0$, undan keyin $S'>0$ — minimum.",
          "$S'(x)=3\\left(2-\\frac{x}{\\sqrt{x^2-36}}\\right)=0\\Rightarrow x^2=4(x^2-36)\\Rightarrow x^2=48,\\ x=4\\sqrt{3}$. До этой точки $S'<0$, после неё $S'>0$ — минимум.",
          "$S'(x)=3\\left(2-\\frac{x}{\\sqrt{x^2-36}}\\right)=0\\Rightarrow x^2=4(x^2-36)\\Rightarrow x^2=48,\\ x=4\\sqrt{3}$. Before this point $S'<0$ and after it $S'>0$, so it is the minimum.",
        ),
        S('$S=3\\left(8\\sqrt{3}-\\sqrt{12}\\right)=3\\cdot 6\\sqrt{3}=18\\sqrt{3}$'),
      ],
      H(
        T(
          '$AD=x$ deb belgilang va $EC$ ni Pifagor teoremasidan toping.',
          'Обозначьте $AD=x$ и найдите $EC$ по теореме Пифагора.',
          'Put $AD=x$ and find $EC$ from the Pythagorean theorem.',
        ),
        T(
          '$ABED$ trapetsiya yuzini $x$ ning funksiyasi qilib yozing va hosilasini oling.',
          'Запишите площадь трапеции $ABED$ как функцию от $x$ и найдите производную.',
          'Write the area of trapezoid $ABED$ as a function of $x$ and differentiate.',
        ),
        S('$S(x)=3\\left(2x-\\sqrt{x^2-36}\\right),\\quad x^2=48$'),
      ),
      '(lambda f: f.subs(x,[s for s in solve(f.diff(x),x) if s>6][0]))(3*(2*x-sqrt(x**2-36)))',
      '18*sqrt(3)',
    ),
    {
      figure: {
        alt: {
          uz: "ABCD to'g'ri to'rtburchak, E nuqta BC tomonda, ED = AD, ABED trapetsiya bo'yalgan",
          ru: 'Прямоугольник ABCD, точка E на BC, ED = AD, трапеция ABED закрашена',
          en: 'Rectangle ABCD with E on BC and ED = AD; trapezoid ABED is shaded',
        },
        items: [
          poly([
            [0, 0],
            [0, 6],
            [9, 6],
            [9, 0],
          ]),
          poly(
            [
              [0, 0],
              [0, 6],
              [2.292, 6],
              [9, 0],
            ],
            true,
          ),
          { t: 'tick', a: [0, 0], b: [9, 0], n: 2 },
          { t: 'tick', a: [2.292, 6], b: [9, 0], n: 2 },
          txt([0, 0], 'A', 'sw'),
          txt([0, 6], 'B', 'nw'),
          txt([9, 6], 'C', 'ne'),
          txt([9, 0], 'D', 'se'),
          txt([2.292, 6], 'E', 'n'),
          txt([0, 3], '6', 'w'),
        ],
      },
    },
  ),
  past(
    106,
    'att-triangles',
    2,
    mcn(
      T(
        'Rasmda $a\\parallel b$. $\\alpha$ burchak necha gradus?',
        'На рисунке $a\\parallel b$. Сколько градусов составляет угол $\\alpha$?',
        'In the picture $a\\parallel b$. How many degrees is the angle $\\alpha$?',
      ),
      150,
      [120, 140, 160],
      [
        T(
          "Siniq chiziqning ikki ichki uchidan $a$ va $b$ ga parallel to'g'ri chiziqlar o'tkazamiz.",
          'Через две внутренние вершины ломаной проведём прямые, параллельные $a$ и $b$.',
          'Draw lines parallel to $a$ and $b$ through the two inner vertices of the broken line.',
        ),
        T(
          "$140^\\circ$ ga qo'shni burchak $180^\\circ-140^\\circ=40^\\circ$; almashinuvchi burchak sifatida u $100^\\circ$ li burchakning pastki qismi. Yuqori qismi: $100^\\circ-40^\\circ=60^\\circ$.",
          'Угол, смежный с $140^\\circ$, равен $180^\\circ-140^\\circ=40^\\circ$; как накрест лежащий он равен нижней части угла $100^\\circ$. Верхняя часть: $100^\\circ-40^\\circ=60^\\circ$.',
          'The angle adjacent to $140^\\circ$ is $180^\\circ-140^\\circ=40^\\circ$; as an alternate angle it equals the lower part of the $100^\\circ$ angle. The upper part is $100^\\circ-40^\\circ=60^\\circ$.',
        ),
        T(
          "To'g'ri burchakning pastki qismi ham $60^\\circ$ (almashinuvchi), yuqori qismi $90^\\circ-60^\\circ=30^\\circ$.",
          'Нижняя часть прямого угла тоже $60^\\circ$ (накрест лежащие), верхняя $90^\\circ-60^\\circ=30^\\circ$.',
          'The lower part of the right angle is also $60^\\circ$ (alternate angles), the upper part is $90^\\circ-60^\\circ=30^\\circ$.',
        ),
        T(
          "$a$ to'g'ri chiziqda $\\alpha$ ga qo'shni burchak $30^\\circ$, demak $\\alpha=180^\\circ-30^\\circ=150^\\circ$.",
          'На прямой $a$ угол, смежный с $\\alpha$, равен $30^\\circ$, значит $\\alpha=180^\\circ-30^\\circ=150^\\circ$.',
          'On the line $a$ the angle adjacent to $\\alpha$ is $30^\\circ$, so $\\alpha=180^\\circ-30^\\circ=150^\\circ$.',
        ),
      ],
      H(
        T(
          "Siniq chiziqning har bir uchidan $a$ ga parallel to'g'ri chiziq o'tkazing.",
          'Через каждую вершину ломаной проведите прямую, параллельную $a$.',
          'Through each vertex of the broken line draw a line parallel to $a$.',
        ),
        T(
          'Almashinuvchi burchaklar tengligidan pastdan yuqoriga qarab foydalaning.',
          'Используйте равенство накрест лежащих углов, двигаясь снизу вверх.',
          'Use equal alternate angles, moving from the bottom to the top.',
        ),
        S('$40^\\circ\\to 100^\\circ-40^\\circ\\to 90^\\circ-60^\\circ\\to 180^\\circ-30^\\circ$'),
      ),
      '180-(90-(100-(180-140)))',
    ),
    {
      figure: {
        alt: {
          uz: "Parallel a va b to'g'ri chiziqlar orasidagi siniq chiziq: b da 140°, keyin 100°, keyin to'g'ri burchak, a da α burchak",
          ru: 'Ломаная между параллельными прямыми a и b: у b угол 140°, затем 100°, затем прямой угол, у a угол α',
          en: 'A broken line between parallel lines a and b: 140° at b, then 100°, then a right angle, and α at a',
        },
        items: [
          seg([-2.2, 6.455], [6.4, 6.455]),
          seg([-2.2, 0], [6.4, 0]),
          seg([4, 0], [1.549, 2.057]),
          seg([1.549, 2.057], [3.049, 4.655]),
          seg([3.049, 4.655], [-0.069, 6.455]),
          { t: 'angle', v: [4, 0], a: [6, 0], b: [1.549, 2.057], s: '140°' },
          { t: 'angle', v: [1.549, 2.057], a: [4, 0], b: [3.049, 4.655], s: '100°' },
          { t: 'right', v: [3.049, 4.655], a: [1.549, 2.057], b: [-0.069, 6.455] },
          { t: 'angle', v: [-0.069, 6.455], a: [-2, 6.455], b: [3.049, 4.655], s: 'α' },
          txt([6.4, 6.455], 'a', 'n'),
          txt([6.4, 0], 'b', 'n'),
        ],
      },
    },
  ),
  past(
    107,
    'att-circles',
    4,
    mc(
      T(
        "To'g'ri burchakli uchburchakda gipotenuzaga tushirilgan balandlik uni ikki uchburchakka ajratadi; ularga ichki chizilgan aylanalarning radiuslari $2$ va $5$. Berilgan uchburchakka ichki chizilgan aylana radiusini toping.",
        'Высота, проведённая к гипотенузе прямоугольного треугольника, делит его на два треугольника; радиусы вписанных в них окружностей равны $2$ и $5$. Найдите радиус окружности, вписанной в данный треугольник.',
        'The altitude to the hypotenuse of a right triangle divides it into two triangles whose inradii are $2$ and $5$. Find the inradius of the given triangle.',
      ),
      '$\\sqrt{29}$',
      ['$3$', '$7$', '$\\sqrt{21}$'],
      [
        T(
          "Uchala uchburchak o'xshash (bittadan umumiy o'tkir burchak va to'g'ri burchak). Ularning gipotenuzalari mos ravishda $a$, $b$ (katetlar) va $c$.",
          'Все три треугольника подобны (общий острый угол и прямой угол). Их гипотенузы — соответственно $a$, $b$ (катеты) и $c$.',
          'All three triangles are similar (a common acute angle and a right angle). Their hypotenuses are $a$, $b$ (the legs) and $c$.',
        ),
        T(
          "O'xshash uchburchaklarda ichki aylana radiuslari ham tomonlarga proporsional: $\\frac{2}{a}=\\frac{5}{b}=\\frac{r}{c}=k$.",
          'В подобных треугольниках радиусы вписанных окружностей пропорциональны сторонам: $\\frac{2}{a}=\\frac{5}{b}=\\frac{r}{c}=k$.',
          'In similar triangles the inradii are proportional to the sides: $\\frac{2}{a}=\\frac{5}{b}=\\frac{r}{c}=k$.',
        ),
        T(
          "$a^2+b^2=c^2$ ni $k^2$ ga ko'paytiramiz: $2^2+5^2=r^2$.",
          'Умножим $a^2+b^2=c^2$ на $k^2$: $2^2+5^2=r^2$.',
          'Multiply $a^2+b^2=c^2$ by $k^2$: $2^2+5^2=r^2$.',
        ),
        S('$r=\\sqrt{4+25}=\\sqrt{29}$'),
      ],
      H(
        T(
          "Balandlik ajratgan uchburchaklar berilgan uchburchakka o'xshash.",
          'Треугольники, на которые делит высота, подобны данному.',
          'The two smaller triangles are similar to the given one.',
        ),
        T(
          "Radiuslar shu uchburchaklarning gipotenuzalariga proporsional. Pifagor teoremasini qo'llang.",
          'Радиусы пропорциональны гипотенузам этих треугольников. Примените теорему Пифагора.',
          'The inradii are proportional to the hypotenuses. Use the Pythagorean theorem.',
        ),
        S('$r^2=r_1^2+r_2^2$'),
      ),
      // legs 2k and 5k: the small triangle with hypotenuse 2k has inradius 2
      '(lambda k: (7-sqrt(29))*k/2)(solve(Eq((7-sqrt(29))*x/2*2/sqrt(29),2),x)[0])',
      'sqrt(29)',
    ),
    {
      figure: {
        alt: {
          uz: "To'g'ri burchakli uchburchak, gipotenuzaga tushirilgan balandlik va hosil bo'lgan ikki uchburchakka ichki chizilgan, radiuslari 2 va 5 bo'lgan aylanalar",
          ru: 'Прямоугольный треугольник с высотой к гипотенузе и окружностями радиусов 2 и 5, вписанными в две его части',
          en: 'Right triangle with the altitude to the hypotenuse and circles of radii 2 and 5 inscribed in the two parts',
        },
        w: 340,
        items: [
          poly([
            [0, 0],
            [0, 4],
            [10, 0],
          ]),
          seg([0, 0], [1.379, 3.448]),
          { t: 'right', v: [0, 0], a: [0, 4], b: [10, 0] },
          { t: 'right', v: [1.379, 3.448], a: [0, 0], b: [10, 0] },
          { t: 'circle', c: [0.5997, 3.1142], r: 0.5997 },
          { t: 'circle', c: [2.2146, 1.4994], r: 1.4994 },
          { t: 'dot', at: [0.5997, 3.1142] },
          { t: 'dot', at: [2.2146, 1.4994] },
          seg([2.2146, 1.4994], [2.2146, 0], { dash: true }),
          seg([0.5997, 3.1142], [0, 3.1142], { dash: true }),
          txt([2.2146, 0.8], '5', 'e'),
          txt([0.5997, 3.1142], '2', 'e'),
        ],
      },
    },
  ),
  past(
    108,
    'att-combinatorics',
    4,
    mcn(
      T(
        "O'n kishi ikkita turli mashinaga o'tiradi. Har bir mashinada haydovchi o'rni, uning yonidagi o'rin va orqada uchta o'rin bor. Ali, Vali va Kamol bitta mashinaning orqasiga, Guli, Lola va Barno ikkinchi mashinaning orqasiga o'tirishi kerak. Haydashni hamma biladi. Ularni necha xil usulda o'tqazish mumkin?",
        'Десять человек садятся в две разные машины. В каждой машине есть место водителя, место рядом с ним и три места сзади. Али, Вали и Камол должны сесть сзади в одной машине, Гули, Лола и Барно — сзади в другой. Водить умеют все. Сколькими способами их можно рассадить?',
        'Ten people get into two different cars. Each car has a driver seat, a front passenger seat and three back seats. Ali, Vali and Kamol must sit in the back of one car, and Guli, Lola and Barno in the back of the other. Everyone can drive. In how many ways can they be seated?',
      ),
      1728,
      [864, 3456, 288],
      [
        T(
          "Yigitlar o'tiradigan mashinani tanlash: $2$ usul.",
          'Выбор машины, в которой сидят юноши: $2$ способа.',
          'Choosing the car for the boys: $2$ ways.',
        ),
        T(
          "Yigitlarni orqadagi uchta o'ringa joylash: $3!=6$ usul; qizlarni ikkinchi mashina orqasiga: $3!=6$ usul.",
          'Рассадка юношей на трёх задних местах: $3!=6$ способов; девушек сзади в другой машине: $3!=6$ способов.',
          'Seating the boys on three back seats: $3!=6$ ways; the girls in the back of the other car: $3!=6$ ways.',
        ),
        T(
          "Qolgan $10-6=4$ kishi oldingi $4$ ta o'ringa (hamma haydashni biladi): $4!=24$ usul.",
          'Остальные $10-6=4$ человека занимают $4$ передних места (водить умеют все): $4!=24$ способа.',
          'The other $10-6=4$ people take the $4$ front seats (everyone can drive): $4!=24$ ways.',
        ),
        T(
          "Ko'paytirish qoidasi: $2\\cdot 6\\cdot 6\\cdot 24=1728$.",
          'Правило умножения: $2\\cdot 6\\cdot 6\\cdot 24=1728$.',
          'Multiplication rule: $2\\cdot 6\\cdot 6\\cdot 24=1728$.',
        ),
      ],
      H(
        T(
          "Tanlashni bosqichlarga ajrating: mashina, orqa o'rinlar, old o'rinlar.",
          'Разбейте рассадку на этапы: машина, задние места, передние места.',
          'Split the seating into stages: the car, the back seats, the front seats.',
        ),
        T(
          "Orqada uch kishi $3!$ usulda o'tiradi. Old o'rinlarga nechta kishi qoladi?",
          'Трое сзади садятся $3!$ способами. Сколько человек остаётся на передние места?',
          'Three people sit in the back in $3!$ ways. How many people are left for the front seats?',
        ),
        S('$2\\cdot 3!\\cdot 3!\\cdot 4!$'),
      ),
      `2*(${FACT})(3)**2*(${FACT})(4)`,
      { step: 144 },
    ),
  ),
  past(
    109,
    'att-trigonometry',
    3,
    mc(
      T(
        '$2\\cos^2x-1\\ge\\frac{1}{2}$ tengsizlikni $[0;\\pi]$ kesmada yeching.',
        'Решите неравенство $2\\cos^2x-1\\ge\\frac{1}{2}$ на отрезке $[0;\\pi]$.',
        'Solve $2\\cos^2x-1\\ge\\frac{1}{2}$ on the interval $[0,\\pi]$.',
      ),
      iv('$\\left[0;\\frac{\\pi}{6}\\right]\\cup\\left[\\frac{5\\pi}{6};\\pi\\right]$'),
      [
        iv('$\\left[0;\\frac{\\pi}{3}\\right]\\cup\\left[\\frac{2\\pi}{3};\\pi\\right]$'),
        iv('$\\left[0;\\frac{\\pi}{6}\\right]\\cup\\left[\\frac{2\\pi}{3};\\pi\\right]$'),
        iv('$\\left[0;\\frac{\\pi}{2}\\right]\\cup\\left[\\frac{2\\pi}{3};\\pi\\right]$'),
      ],
      [
        S('$2\\cos^2x-1=\\cos 2x\\Rightarrow\\cos 2x\\ge\\frac{1}{2}$'),
        T(
          "$0\\le x\\le\\pi$ bo'lsa, $0\\le 2x\\le 2\\pi$. Shu oraliqda $\\cos t\\ge\\frac{1}{2}$: $0\\le t\\le\\frac{\\pi}{3}$ yoki $\\frac{5\\pi}{3}\\le t\\le 2\\pi$.",
          'Если $0\\le x\\le\\pi$, то $0\\le 2x\\le 2\\pi$. На этом отрезке $\\cos t\\ge\\frac{1}{2}$ при $0\\le t\\le\\frac{\\pi}{3}$ или $\\frac{5\\pi}{3}\\le t\\le 2\\pi$.',
          'If $0\\le x\\le\\pi$ then $0\\le 2x\\le 2\\pi$. There $\\cos t\\ge\\frac{1}{2}$ for $0\\le t\\le\\frac{\\pi}{3}$ or $\\frac{5\\pi}{3}\\le t\\le 2\\pi$.',
        ),
        T(
          "$t=2x$ ni $2$ ga bo'lamiz: $0\\le x\\le\\frac{\\pi}{6}$ yoki $\\frac{5\\pi}{6}\\le x\\le\\pi$.",
          'Делим $t=2x$ на $2$: $0\\le x\\le\\frac{\\pi}{6}$ или $\\frac{5\\pi}{6}\\le x\\le\\pi$.',
          'Divide $t=2x$ by $2$: $0\\le x\\le\\frac{\\pi}{6}$ or $\\frac{5\\pi}{6}\\le x\\le\\pi$.',
        ),
      ],
      H(
        T(
          'Chap tomon — ikkilangan burchak kosinusi.',
          'Левая часть — косинус двойного угла.',
          'The left side is the cosine of a double angle.',
        ),
        T(
          "$2x$ qaysi oraliqda o'zgaradi? Birlik aylanada $\\cos t\\ge\\frac{1}{2}$ yoylarini belgilang.",
          'В каких пределах меняется $2x$? Отметьте на единичной окружности дуги, где $\\cos t\\ge\\frac{1}{2}$.',
          'In what range does $2x$ vary? Mark the arcs of the unit circle where $\\cos t\\ge\\frac{1}{2}$.',
        ),
        S('$2x\\in\\left[0;\\frac{\\pi}{3}\\right]\\cup\\left[\\frac{5\\pi}{3};2\\pi\\right]$'),
      ),
      // total length of the solution set
      '(lambda s: s[0]+(pi-s[1]))([v for v in solve(Eq(2*cos(x)**2-1,Rational(1,2)),x) if v<=pi])',
      'pi/3',
    ),
  ),
  past(
    110,
    'att-word-problems',
    3,
    mcn(
      T(
        "$A$ va $B$ shaharlar orasidagi masofa $120$ km. Poyezd $A$ dan $B$ ga ketayotib, yo'lning o'rtasida $10$ minut to'xtab qoldi. $B$ ga o'z vaqtida yetib borish uchun u qolgan yo'lda tezligini $12$ km/soat ga oshirdi. Poyezdning dastlabki tezligini (km/soat) toping.",
        'Расстояние между городами $A$ и $B$ равно $120$ км. Поезд, шедший из $A$ в $B$, на середине пути простоял $10$ минут. Чтобы прибыть в $B$ вовремя, остаток пути он шёл со скоростью на $12$ км/ч больше. Найдите первоначальную скорость поезда (км/ч).',
        'The distance between cities $A$ and $B$ is $120$ km. A train going from $A$ to $B$ was held for $10$ minutes halfway. To arrive on time it covered the rest $12$ km/h faster. Find its original speed (km/h).',
      ),
      60,
      [48, 50, 72],
      [
        T(
          "Dastlabki tezlik $v$ bo'lsin. Yo'lning ikkinchi yarmi $60$ km. $10$ minut $=\\frac{1}{6}$ soat vaqt tejalgan: $\\frac{60}{v}-\\frac{60}{v+12}=\\frac{1}{6}$.",
          'Пусть первоначальная скорость $v$. Вторая половина пути $60$ км. Сэкономлено $10$ минут $=\\frac{1}{6}$ часа: $\\frac{60}{v}-\\frac{60}{v+12}=\\frac{1}{6}$.',
          'Let the original speed be $v$. The second half is $60$ km, and $10$ minutes $=\\frac{1}{6}$ hour were saved: $\\frac{60}{v}-\\frac{60}{v+12}=\\frac{1}{6}$.',
        ),
        S('$\\frac{720}{v(v+12)}=\\frac{1}{6}\\Rightarrow v^2+12v-4320=0$'),
        S('$v=-6\\pm\\sqrt{36+4320}=-6\\pm 66\\Rightarrow v_1=60,\\ v_2=-72$'),
        T(
          'Tezlik musbat: $v=60$ km/soat. Tekshirish: $\\frac{60}{60}-\\frac{60}{72}=\\frac{1}{6}$.',
          'Скорость положительна: $v=60$ км/ч. Проверка: $\\frac{60}{60}-\\frac{60}{72}=\\frac{1}{6}$.',
          'The speed is positive: $v=60$ km/h. Check: $\\frac{60}{60}-\\frac{60}{72}=\\frac{1}{6}$.',
        ),
      ],
      H(
        T(
          "To'xtashda yo'qotilgan vaqt yo'lning ikkinchi yarmida tejaldi.",
          'Время, потерянное на остановке, сэкономлено на второй половине пути.',
          'The time lost at the stop was saved on the second half.',
        ),
        T(
          "Yo'lning ikkinchi yarmini ikki xil tezlikda o'tish vaqtlarini solishtiring. Minutni soatga aylantiring.",
          'Сравните время на второй половине пути при двух скоростях. Переведите минуты в часы.',
          'Compare the times for the second half at the two speeds. Convert minutes to hours.',
        ),
        S('$\\frac{60}{v}-\\frac{60}{v+12}=\\frac{1}{6}$'),
      ),
      '[s for s in solve(Eq(60/x-60/(x+12),Rational(1,6)),x) if s>0][0]',
    ),
  ),
  past(
    111,
    'att-numbers',
    4,
    mcn(
      T(
        "Sakkizta natural son berilgan: $7$, $10$, $10$, $a$, $b$, $c$, $d$, $e$. Ularning eng kichigi $7$, yagona modasi $13$, kengligi (eng katta va eng kichik son ayirmasi) $15$. Sonlarning tartibi hisobga olinmasa, o'rta arifmetigi butun son bo'ladigan nechta to'plam bor?",
        'Даны восемь натуральных чисел: $7$, $10$, $10$, $a$, $b$, $c$, $d$, $e$. Наименьшее из них $7$, единственная мода $13$, размах (разность наибольшего и наименьшего) $15$. Сколько существует таких наборов (порядок чисел не важен), у которых среднее арифметическое — целое число?',
        'Eight natural numbers are given: $7$, $10$, $10$, $a$, $b$, $c$, $d$, $e$. The smallest is $7$, the only mode is $13$ and the range (largest minus smallest) is $15$. Ignoring order, how many such sets have an integer mean?',
      ),
      2,
      [1, 3, 4],
      [
        T(
          'Eng katta son $7+15=22$ — u $a,b,c,d,e$ orasida.',
          'Наибольшее число $7+15=22$ — оно среди $a,b,c,d,e$.',
          'The largest number is $7+15=22$, and it is among $a,b,c,d,e$.',
        ),
        T(
          "$10$ ikki marta uchraydi, moda yagona $13$, demak $13$ kamida uch marta bor. Besh sondan to'rttasi ma'lum: $13,13,13,22$; beshinchisi $x$, $7\\le x\\le 22$.",
          '$10$ встречается дважды, а мода одна — $13$, значит $13$ встречается не менее трёх раз. Из пяти чисел известны четыре: $13,13,13,22$; пятое — $x$, $7\\le x\\le 22$.',
          '$10$ occurs twice and $13$ is the only mode, so $13$ occurs at least three times. Four of the five numbers are $13,13,13,22$; the fifth is $x$ with $7\\le x\\le 22$.',
        ),
        T(
          "Yig'indi: $7+10+10+13\\cdot 3+22+x=88+x$. O'rta arifmetik $\\frac{88+x}{8}=11+\\frac{x}{8}$.",
          'Сумма: $7+10+10+13\\cdot 3+22+x=88+x$. Среднее $\\frac{88+x}{8}=11+\\frac{x}{8}$.',
          'The sum is $7+10+10+13\\cdot 3+22+x=88+x$ and the mean $\\frac{88+x}{8}=11+\\frac{x}{8}$.',
        ),
        T(
          "$x$ soni $8$ ga bo'linishi kerak: $x=8$ yoki $x=16$. Ikkala holda ham moda $13$, demak $2$ ta to'plam.",
          '$x$ должно делиться на $8$: $x=8$ или $x=16$. В обоих случаях мода $13$, значит наборов $2$.',
          '$x$ must be divisible by $8$: $x=8$ or $x=16$. In both cases the mode is $13$, so there are $2$ sets.',
        ),
      ],
      H(
        T(
          'Kenglikdan eng katta sonni toping.',
          'Найдите наибольшее число по размаху.',
          'Find the largest number from the range.',
        ),
        T(
          "$10$ ikki marta bor. $13$ yagona moda bo'lishi uchun kamida necha marta uchrashi kerak?",
          '$10$ встречается дважды. Сколько раз минимум должно встретиться $13$, чтобы быть единственной модой?',
          '$10$ occurs twice. At least how many times must $13$ occur to be the only mode?',
        ),
        T(
          '$\\frac{88+x}{8}$ butun, $7\\le x\\le 22$.',
          '$\\frac{88+x}{8}$ — целое, $7\\le x\\le 22$.',
          '$\\frac{88+x}{8}$ is an integer and $7\\le x\\le 22$.',
        ),
      ),
      `[1 for x in ${pyRange(7, 22)} if (lambda t: t==floor(t))(Rational(7+10+10+39+22+x,8))].count(1)`,
    ),
  ),
  past(
    112,
    'att-triangles',
    3,
    mcn(
      T(
        "Uchta daraxt bir to'g'ri chiziqda turadi: birinchi va ikkinchi daraxt orasi $3$ m, ikkinchi va uchinchi daraxt orasi $4$ m. Bola birinchi daraxtdan $6$ m, uchinchi daraxtdan $8$ m uzoqlikda turibdi. U ikkinchi daraxtdan necha metr uzoqlikda?",
        'Три дерева стоят на одной прямой: между первым и вторым $3$ м, между вторым и третьим $4$ м. Мальчик стоит в $6$ м от первого дерева и в $8$ м от третьего. На каком расстоянии (в метрах) он от второго дерева?',
        'Three trees stand on one line: the first and second are $3$ m apart, the second and third $4$ m apart. A boy stands $6$ m from the first tree and $8$ m from the third. How many metres is he from the second tree?',
      ),
      6,
      [5, 7, 8],
      [
        T(
          '$A$, $B$, $C$ — daraxtlar, $P$ — bola: $AC=7$, $AP=6$, $CP=8$. $APC$ uchburchakda kosinuslar teoremasi: $8^2=6^2+7^2-2\\cdot 6\\cdot 7\\cos A$.',
          '$A$, $B$, $C$ — деревья, $P$ — мальчик: $AC=7$, $AP=6$, $CP=8$. Теорема косинусов в треугольнике $APC$: $8^2=6^2+7^2-2\\cdot 6\\cdot 7\\cos A$.',
          'Let $A$, $B$, $C$ be the trees and $P$ the boy: $AC=7$, $AP=6$, $CP=8$. The cosine rule in triangle $APC$: $8^2=6^2+7^2-2\\cdot 6\\cdot 7\\cos A$.',
        ),
        S('$84\\cos A=36+49-64=21\\Rightarrow\\cos A=\\frac{1}{4}$'),
        T(
          '$APB$ uchburchakda: $BP^2=6^2+3^2-2\\cdot 6\\cdot 3\\cdot\\frac{1}{4}=45-9=36$.',
          'В треугольнике $APB$: $BP^2=6^2+3^2-2\\cdot 6\\cdot 3\\cdot\\frac{1}{4}=45-9=36$.',
          'In triangle $APB$: $BP^2=6^2+3^2-2\\cdot 6\\cdot 3\\cdot\\frac{1}{4}=45-9=36$.',
        ),
        S('$BP=6$'),
      ],
      H(
        T(
          "Tomonlari $6$, $8$ va $7$ bo'lgan uchburchak chizing; ikkinchi daraxt uning $7$ li tomonida.",
          'Нарисуйте треугольник со сторонами $6$, $8$ и $7$; второе дерево лежит на стороне $7$.',
          'Draw the triangle with sides $6$, $8$, $7$; the second tree is on the side of length $7$.',
        ),
        T(
          'Birinchi daraxt oldidagi burchakni ikki uchburchakda kosinuslar teoremasi bilan yozing.',
          'Запишите теорему косинусов для угла у первого дерева в двух треугольниках.',
          'Write the cosine rule for the angle at the first tree in two triangles.',
        ),
        S('$\\cos A=\\frac{1}{4},\\quad BP^2=6^2+3^2-2\\cdot 6\\cdot 3\\cos A$'),
      ),
      // P = (p; q), trees (0;0), (3;0), (7;0)
      '(lambda p: sqrt((p-3)**2+36-p**2))(solve(Eq(36-x**2,64-(x-7)**2),x)[0])',
    ),
    {
      figure: {
        alt: {
          uz: "Bir to'g'ri chiziqdagi A, B, C nuqtalar (AB = 3, BC = 4) va ularga tutashtirilgan P nuqta: AP = 6, CP = 8",
          ru: 'Точки A, B, C на одной прямой (AB = 3, BC = 4) и точка P: AP = 6, CP = 8',
          en: 'Points A, B, C on a line (AB = 3, BC = 4) and a point P with AP = 6 and CP = 8',
        },
        items: [
          seg([0, 0], [7, 0]),
          seg([0, 0], [1.5, 5.809]),
          seg([7, 0], [1.5, 5.809]),
          seg([3, 0], [1.5, 5.809], { dash: true }),
          { t: 'dot', at: [0, 0] },
          { t: 'dot', at: [3, 0] },
          { t: 'dot', at: [7, 0] },
          { t: 'dot', at: [1.5, 5.809] },
          txt([0, 0], 'A', 'w'),
          txt([3, 0], 'B', 's'),
          txt([7, 0], 'C', 'e'),
          txt([1.5, 5.809], 'P', 'n'),
          txt([1.5, 0], '3', 's'),
          txt([5, 0], '4', 's'),
          txt([0.75, 2.9], '6', 'w'),
          txt([4.25, 2.9], '8', 'ne'),
          txt([2.25, 2.9], '?', 'e'),
        ],
      },
    },
  ),
  past(
    113,
    'att-triangles',
    2,
    mc(
      T(
        '$ABC$ muntazam uchburchakning $AC$ tomonida $E$ va $F$ nuqtalar olingan: $AE=EF=FC=4$. $BEF$ uchburchakning yuzini toping.',
        'На стороне $AC$ правильного треугольника $ABC$ взяты точки $E$ и $F$: $AE=EF=FC=4$. Найдите площадь треугольника $BEF$.',
        'Points $E$ and $F$ on side $AC$ of an equilateral triangle $ABC$ satisfy $AE=EF=FC=4$. Find the area of triangle $BEF$.',
      ),
      sqOpt(12, 3),
      [sqOpt(15, 3), sqOpt(18, 3), sqOpt(24, 3)],
      [
        T(
          '$AC=4+4+4=12$, $S_{ABC}=\\frac{12^2\\sqrt{3}}{4}=36\\sqrt{3}$.',
          '$AC=4+4+4=12$, $S_{ABC}=\\frac{12^2\\sqrt{3}}{4}=36\\sqrt{3}$.',
          '$AC=4+4+4=12$, $S_{ABC}=\\frac{12^2\\sqrt{3}}{4}=36\\sqrt{3}$.',
        ),
        T(
          '$ABE$, $BEF$, $BFC$ uchburchaklarning asoslari teng ($4$) va $B$ dan tushirilgan balandligi umumiy, shuning uchun yuzlari teng.',
          'У треугольников $ABE$, $BEF$, $BFC$ равные основания ($4$) и общая высота из $B$, поэтому их площади равны.',
          'Triangles $ABE$, $BEF$, $BFC$ have equal bases ($4$) and a common altitude from $B$, so their areas are equal.',
        ),
        S('$S_{BEF}=\\frac{1}{3}\\cdot 36\\sqrt{3}=12\\sqrt{3}$'),
      ],
      H(
        T(
          'Uchala kichik uchburchakning balandligi umumiy.',
          'У всех трёх маленьких треугольников общая высота.',
          'The three small triangles have a common altitude.',
        ),
        T(
          'Katta uchburchak yuzini toping va uni teng qismlarga ajrating.',
          'Найдите площадь большого треугольника и разделите её на равные части.',
          'Find the area of the large triangle and split it into equal parts.',
        ),
        S('$S_{BEF}=\\frac{1}{3}\\cdot\\frac{12^2\\sqrt{3}}{4}$'),
      ),
      'Rational(1,2)*4*sqrt(12**2-6**2)',
      '12*sqrt(3)',
    ),
    {
      figure: {
        alt: {
          uz: "ABC muntazam uchburchak, AC tomon E va F nuqtalar bilan uchta teng bo'lakka bo'lingan, BEF bo'yalgan",
          ru: 'Правильный треугольник ABC, сторона AC разделена точками E и F на три равные части, BEF закрашен',
          en: 'Equilateral triangle ABC with AC divided by E and F into three equal parts; BEF is shaded',
        },
        items: [
          poly([
            [0, 0],
            [6, 10.392],
            [12, 0],
          ]),
          poly(
            [
              [4, 0],
              [6, 10.392],
              [8, 0],
            ],
            true,
          ),
          txt([0, 0], 'A', 'w'),
          txt([6, 10.392], 'B', 'n'),
          txt([12, 0], 'C', 'e'),
          txt([4, 0], 'E', 's'),
          txt([8, 0], 'F', 's'),
          txt([2, 0], '4', 's'),
          txt([6, 0], '4', 's'),
          txt([10, 0], '4', 's'),
        ],
      },
    },
  ),
  past(
    114,
    'att-numbers',
    3,
    mcn(
      T(
        "$x$ va $y$ — o'zaro tub natural sonlar, $\\text{EKUK}(x;y)=378$ va $x(y+3)=420$. $x+y$ ni toping.",
        '$x$ и $y$ — взаимно простые натуральные числа, $\\text{НОК}(x;y)=378$ и $x(y+3)=420$. Найдите $x+y$.',
        '$x$ and $y$ are coprime natural numbers with $\\operatorname{lcm}(x,y)=378$ and $x(y+3)=420$. Find $x+y$.',
      ),
      41,
      [43, 45, 47],
      [
        T(
          "O'zaro tub sonlarning EKUKi ko'paytmasiga teng: $xy=378$.",
          'НОК взаимно простых чисел равен их произведению: $xy=378$.',
          'The LCM of coprime numbers is their product: $xy=378$.',
        ),
        S('$x(y+3)=xy+3x=378+3x=420\\Rightarrow x=14$'),
        S('$y=\\frac{378}{14}=27$'),
        T(
          "$14$ va $27$ haqiqatan ham o'zaro tub. $x+y=14+27=41$.",
          '$14$ и $27$ действительно взаимно просты. $x+y=14+27=41$.',
          '$14$ and $27$ are indeed coprime. $x+y=14+27=41$.',
        ),
      ],
      H(
        T(
          "O'zaro tub sonlarda EKUK nimaga teng?",
          'Чему равен НОК взаимно простых чисел?',
          'What is the LCM of two coprime numbers?',
        ),
        T(
          "Ikkinchi tenglikda qavsni oching va $xy$ ning qiymatini qo'ying.",
          'Раскройте скобки во втором равенстве и подставьте значение $xy$.',
          'Expand the second equality and substitute the value of $xy$.',
        ),
        S('$378+3x=420$'),
      ),
      `[x+y for x in ${pyRange(1, 60)} if 420-3*x==378 for y in [Rational(378,x)] if Integer(x).gcd(y)==1][0]`,
    ),
  ),
  past(
    115,
    'att-polyhedra',
    4,
    mc(
      T(
        "Uycha shaklidagi jism to'g'ri burchakli parallelepiped va uchburchakli prizma (tom) dan iborat: $AD=6$, $DC=8$, umumiy balandligi $7$, $\\angle NEK=\\angle NKE=45^\\circ$. Jismning to'la sirti yuzini toping.",
        'Тело в форме домика состоит из прямоугольного параллелепипеда и треугольной призмы (крыши): $AD=6$, $DC=8$, общая высота $7$, $\\angle NEK=\\angle NKE=45^\\circ$. Найдите площадь полной поверхности тела.',
        'A house-shaped solid consists of a cuboid and a triangular prism (the roof): $AD=6$, $DC=8$, the total height is $7$ and $\\angle NEK=\\angle NKE=45^\\circ$. Find the total surface area of the solid.',
      ),
      '$178+48\\sqrt{2}$',
      ['$162+36\\sqrt{2}$', '$64+48\\sqrt{2}$', '$192+72\\sqrt{2}$'],
      [
        T(
          "$ENK$ — gipotenuzasi $EK=6$ bo'lgan teng yonli to'g'ri burchakli uchburchak: balandligi $3$, $EN=NK=3\\sqrt{2}$. Devor balandligi $7-3=4$.",
          '$ENK$ — равнобедренный прямоугольный треугольник с гипотенузой $EK=6$: его высота $3$, $EN=NK=3\\sqrt{2}$. Высота стен $7-3=4$.',
          '$ENK$ is an isosceles right triangle with hypotenuse $EK=6$: its altitude is $3$ and $EN=NK=3\\sqrt{2}$. The walls are $7-3=4$ high.',
        ),
        T(
          'Asos: $6\\cdot 8=48$. Devorlar: $2\\cdot(6+8)\\cdot 4=112$.',
          'Основание: $6\\cdot 8=48$. Стены: $2\\cdot(6+8)\\cdot 4=112$.',
          'Base: $6\\cdot 8=48$. Walls: $2\\cdot(6+8)\\cdot 4=112$.',
        ),
        T(
          'Ikkita uchburchak: $2\\cdot\\frac{6\\cdot 3}{2}=18$. Tomning ikki qiyaligi: $2\\cdot 3\\sqrt{2}\\cdot 8=48\\sqrt{2}$.',
          'Два треугольника: $2\\cdot\\frac{6\\cdot 3}{2}=18$. Два ската крыши: $2\\cdot 3\\sqrt{2}\\cdot 8=48\\sqrt{2}$.',
          'Two triangles: $2\\cdot\\frac{6\\cdot 3}{2}=18$. Two roof slopes: $2\\cdot 3\\sqrt{2}\\cdot 8=48\\sqrt{2}$.',
        ),
        S('$S=48+112+18+48\\sqrt{2}=178+48\\sqrt{2}$'),
      ],
      H(
        T(
          "Sirtni qismlarga ajrating: asos, to'rt devor, ikki uchburchak, tomning ikki qiyaligi.",
          'Разбейте поверхность на части: основание, четыре стены, два треугольника, два ската.',
          'Split the surface: the base, four walls, two triangles and two roof slopes.',
        ),
        T(
          '$45^\\circ$ li uchburchakdan tom balandligini va devor balandligini toping.',
          'Из треугольника с углами $45^\\circ$ найдите высоту крыши и высоту стен.',
          'From the $45^\\circ$ triangle find the height of the roof and of the walls.',
        ),
        S(
          '$S=6\\cdot 8+2\\cdot(6+8)\\cdot 4+2\\cdot\\frac{6\\cdot 3}{2}+2\\cdot 3\\sqrt{2}\\cdot 8$',
        ),
      ),
      // two pentagonal faces + the band around the pentagon without the base counted twice
      '2*(6*4+Rational(1,2)*6*3)+8*(6+4+4+2*sqrt(3**2+3**2))',
      '178+48*sqrt(2)',
    ),
    {
      figure: {
        alt: {
          uz: 'Uycha shaklidagi jism: asosi 6 ga 8, umumiy balandligi 7, tom burchaklari 45°',
          ru: 'Тело в форме домика: основание 6 на 8, общая высота 7, углы крыши 45°',
          en: 'A house-shaped solid: base 6 by 8, total height 7, roof angles 45°',
        },
        w: 320,
        items: [
          poly([
            [0, 0],
            [6, 0],
            [6, 4],
            [3, 7],
            [0, 4],
          ]),
          seg([0, 4], [6, 4]),
          seg([6, 0], [8.6, 2.2]),
          seg([8.6, 2.2], [8.6, 6.2]),
          seg([6, 4], [8.6, 6.2]),
          seg([8.6, 6.2], [5.6, 9.2]),
          seg([3, 7], [5.6, 9.2]),
          seg([0, 0], [2.6, 2.2], { dash: true }),
          seg([2.6, 2.2], [8.6, 2.2], { dash: true }),
          seg([2.6, 2.2], [2.6, 6.2], { dash: true }),
          seg([0, 4], [2.6, 6.2], { dash: true }),
          seg([2.6, 6.2], [5.6, 9.2], { dash: true }),
          { t: 'angle', v: [0, 4], a: [6, 4], b: [3, 7] },
          txt([1.5, 4.38], '45°'),
          { t: 'angle', v: [6, 4], a: [0, 4], b: [3, 7], s: '45°' },
          seg([-1.6, 3.5], [-1.6, 7], { arrow: true }),
          seg([-1.6, 3.5], [-1.6, 0], { arrow: true }),
          seg([-1.6, 0], [0, 0], { dash: true }),
          seg([-1.6, 7], [3, 7], { dash: true }),
          txt([-1.6, 3.5], '7', 'w'),
          txt([3, 0], '6', 's'),
          txt([7.3, 1.1], '8', 'se'),
          txt([0, 0], 'A', 's'),
          txt([6, 0], 'D', 's'),
          txt([8.6, 2.2], 'C', 'e'),
          txt([2.6, 2.2], 'B', 'nw'),
          txt([0, 4], 'E', 'w'),
          txt([6, 4], 'K', 'se'),
          txt([3, 7], 'N', 'n'),
          txt([5.6, 9.2], 'M', 'n'),
          txt([8.6, 6.2], 'G', 'e'),
          txt([2.6, 6.2], 'F', 'se'),
        ],
      },
    },
  ),
  past(
    116,
    'att-numbers',
    3,
    mcn(
      T(
        "$2^{70}+3^{70}$ sonini $13$ ga bo'lgandagi qoldiqni toping.",
        'Найдите остаток от деления числа $2^{70}+3^{70}$ на $13$.',
        'Find the remainder when $2^{70}+3^{70}$ is divided by $13$.',
      ),
      0,
      [1, 2, 3],
      [
        T(
          '$2^{70}+3^{70}=4^{35}+9^{35}$.',
          '$2^{70}+3^{70}=4^{35}+9^{35}$.',
          '$2^{70}+3^{70}=4^{35}+9^{35}$.',
        ),
        T(
          "$n$ toq bo'lsa, $a^n+b^n$ yig'indi $a+b$ ga bo'linadi. Bu yerda $n=35$ toq, $a+b=4+9=13$.",
          'При нечётном $n$ сумма $a^n+b^n$ делится на $a+b$. Здесь $n=35$ нечётно, $a+b=4+9=13$.',
          'For odd $n$ the sum $a^n+b^n$ is divisible by $a+b$. Here $n=35$ is odd and $a+b=4+9=13$.',
        ),
        T(
          "Demak son $13$ ga qoldiqsiz bo'linadi: qoldiq $0$.",
          'Значит, число делится на $13$ без остатка: остаток $0$.',
          'So the number is divisible by $13$ and the remainder is $0$.',
        ),
      ],
      H(
        T(
          'Darajalarni $4$ va $9$ asosga keltiring.',
          'Приведите степени к основаниям $4$ и $9$.',
          'Rewrite the powers with bases $4$ and $9$.',
        ),
        T(
          "Toq $n$ uchun $a^n+b^n$ nimaga bo'linadi?",
          'На что делится $a^n+b^n$ при нечётном $n$?',
          'What divides $a^n+b^n$ when $n$ is odd?',
        ),
        S('$4^{35}+9^{35},\\quad 4+9=13$'),
      ),
      '(lambda v: v - 13*floor(v/13))(Integer(2)**70+Integer(3)**70)',
    ),
  ),
  past(
    117,
    'att-polyhedra',
    4,
    mcf(
      T(
        "Piramidaning asosi — gipotenuzasi $3$ dm, bir o'tkir burchagi $30^\\circ$ bo'lgan to'g'ri burchakli uchburchak. Hamma yon qirralari asos tekisligi bilan $60^\\circ$ burchak hosil qiladi. Piramida hajmini ($\\text{dm}^3$) toping.",
        'Основание пирамиды — прямоугольный треугольник с гипотенузой $3$ дм и острым углом $30^\\circ$. Все боковые рёбра образуют с плоскостью основания угол $60^\\circ$. Найдите объём пирамиды (в $\\text{дм}^3$).',
        'The base of a pyramid is a right triangle with hypotenuse $3$ dm and an acute angle of $30^\\circ$. All lateral edges make an angle of $60^\\circ$ with the base plane. Find the volume in $\\text{dm}^3$.',
      ),
      [27, 16],
      [
        [9, 4],
        [27, 8],
        [81, 8],
      ],
      [
        T(
          'Katetlar: $3\\sin 30^\\circ=\\frac{3}{2}$ va $3\\cos 30^\\circ=\\frac{3\\sqrt{3}}{2}$. Asos yuzi $S=\\frac{1}{2}\\cdot\\frac{3}{2}\\cdot\\frac{3\\sqrt{3}}{2}=\\frac{9\\sqrt{3}}{8}$.',
          'Катеты: $3\\sin 30^\\circ=\\frac{3}{2}$ и $3\\cos 30^\\circ=\\frac{3\\sqrt{3}}{2}$. Площадь основания $S=\\frac{1}{2}\\cdot\\frac{3}{2}\\cdot\\frac{3\\sqrt{3}}{2}=\\frac{9\\sqrt{3}}{8}$.',
          'The legs are $3\\sin 30^\\circ=\\frac{3}{2}$ and $3\\cos 30^\\circ=\\frac{3\\sqrt{3}}{2}$. The base area is $S=\\frac{1}{2}\\cdot\\frac{3}{2}\\cdot\\frac{3\\sqrt{3}}{2}=\\frac{9\\sqrt{3}}{8}$.',
        ),
        T(
          "Yon qirralar asosga bir xil og'ma, demak balandlik asosga tashqi chizilgan aylana markaziga, ya'ni gipotenuza o'rtasiga tushadi: $R=\\frac{3}{2}$.",
          'Боковые рёбра одинаково наклонены к основанию, поэтому высота падает в центр описанной окружности, то есть в середину гипотенузы: $R=\\frac{3}{2}$.',
          'The lateral edges are equally inclined, so the height falls at the circumcentre of the base, the midpoint of the hypotenuse: $R=\\frac{3}{2}$.',
        ),
        T(
          'Balandlik: $H=R\\cdot\\sqrt{3}=\\frac{3\\sqrt{3}}{2}$ ($60^\\circ$ ning tangensi $\\sqrt{3}$).',
          'Высота: $H=R\\cdot\\sqrt{3}=\\frac{3\\sqrt{3}}{2}$ (тангенс $60^\\circ$ равен $\\sqrt{3}$).',
          'Height: $H=R\\cdot\\sqrt{3}=\\frac{3\\sqrt{3}}{2}$ (the tangent of $60^\\circ$ is $\\sqrt{3}$).',
        ),
        S(
          '$V=\\frac{1}{3}\\cdot\\frac{9\\sqrt{3}}{8}\\cdot\\frac{3\\sqrt{3}}{2}=\\frac{81}{48}=\\frac{27}{16}$',
        ),
      ],
      H(
        T(
          "Yon qirralar bir xil og'ma bo'lsa, balandlik asosi qayerga tushadi?",
          'Куда падает высота, если боковые рёбра одинаково наклонены?',
          'Where does the height fall if all lateral edges are equally inclined?',
        ),
        T(
          "To'g'ri burchakli uchburchakda tashqi aylana markazi — gipotenuza o'rtasi.",
          'В прямоугольном треугольнике центр описанной окружности — середина гипотенузы.',
          'In a right triangle the circumcentre is the midpoint of the hypotenuse.',
        ),
        S('$H=\\frac{3}{2}\\cdot\\sqrt{3},\\quad V=\\frac{1}{3}SH$'),
      ),
      'Rational(1,3)*(3*cos(pi/6)*3*sin(pi/6)/2)*Rational(3,2)*tan(pi/3)',
    ),
  ),
  past(
    118,
    'att-derivative',
    4,
    mcf(
      T(
        'Rasmda $y=f(x)$ funksiya grafigi va uning $x=4$ nuqtadagi urinmasi berilgan. $\\lim\\limits_{x\\to 4}\\frac{f^2(x)-16}{x^2-16}$ ni hisoblang.',
        'На рисунке даны график функции $y=f(x)$ и касательная к нему в точке $x=4$. Вычислите $\\lim\\limits_{x\\to 4}\\frac{f^2(x)-16}{x^2-16}$.',
        'The picture shows the graph of $y=f(x)$ and its tangent at $x=4$. Compute $\\lim\\limits_{x\\to 4}\\frac{f^2(x)-16}{x^2-16}$.',
      ),
      [1, 2],
      [
        [1, 4],
        [1, 1],
        [2, 1],
      ],
      [
        T(
          "Rasmdan $f(4)=4$. Urinma $(-4;0)$ va $(4;4)$ nuqtalardan o'tadi: $f'(4)=\\frac{4-0}{4-(-4)}=\\frac{1}{2}$.",
          "Из рисунка $f(4)=4$. Касательная проходит через точки $(-4;0)$ и $(4;4)$: $f'(4)=\\frac{4-0}{4-(-4)}=\\frac{1}{2}$.",
          "From the picture $f(4)=4$. The tangent passes through $(-4,0)$ and $(4,4)$: $f'(4)=\\frac{4-0}{4-(-4)}=\\frac{1}{2}$.",
        ),
        S('$\\frac{f^2(x)-16}{x^2-16}=\\frac{f(x)-4}{x-4}\\cdot\\frac{f(x)+4}{x+4}$'),
        T(
          "$x\\to 4$ da birinchi ko'paytuvchi $f'(4)=\\frac{1}{2}$ ga, ikkinchisi $\\frac{4+4}{4+4}=1$ ga intiladi.",
          "При $x\\to 4$ первый множитель стремится к $f'(4)=\\frac{1}{2}$, второй — к $\\frac{4+4}{4+4}=1$.",
          "As $x\\to 4$ the first factor tends to $f'(4)=\\frac{1}{2}$ and the second to $\\frac{4+4}{4+4}=1$.",
        ),
        T(
          'Limit $\\frac{1}{2}\\cdot 1=\\frac{1}{2}$ ga teng.',
          'Предел равен $\\frac{1}{2}\\cdot 1=\\frac{1}{2}$.',
          'The limit equals $\\frac{1}{2}\\cdot 1=\\frac{1}{2}$.',
        ),
      ],
      H(
        T(
          'Urinmaning burchak koeffitsiyenti hosilaning qiymatini beradi.',
          'Угловой коэффициент касательной даёт значение производной.',
          'The slope of the tangent gives the value of the derivative.',
        ),
        T(
          "Surat va maxrajni kvadratlar ayirmasi sifatida ko'paytuvchilarga ajrating.",
          'Разложите числитель и знаменатель как разности квадратов.',
          'Factor the numerator and the denominator as differences of squares.',
        ),
        S("$f'(4)\\cdot\\frac{f(4)+4}{4+4}$"),
      ),
      '(factor((((x+4)/2)**2-16)/(x**2-16))).subs(x,4)',
    ),
    {
      figure: {
        alt: {
          uz: "y = f(x) grafigi va uning (4; 4) nuqtadagi urinmasi; urinma Ox o'qini −4 nuqtada kesadi",
          ru: 'График y = f(x) и касательная к нему в точке (4; 4); касательная пересекает ось Ox в точке −4',
          en: 'Graph of y = f(x) and its tangent at (4, 4); the tangent crosses the x-axis at −4',
        },
        w: 340,
        items: [
          { t: 'axes', x: [-6.5, 9], y: [-1.6, 7] },
          seg([-6, -1], [7, 5.5]),
          {
            t: 'curve',
            p: Array.from({ length: 28 }, (_, i): Pt => {
              const x = 1.5 + i * 0.17;
              return [x, 4 + 0.5 * (x - 4) - 0.12 * (x - 4) ** 2];
            }),
          },
          seg([4, 0], [4, 4], { dash: true }),
          seg([0, 4], [4, 4], { dash: true }),
          { t: 'dot', at: [4, 4] },
          { t: 'dot', at: [-4, 0] },
          txt([-4, 0], '−4', 'se'),
          txt([4, 0], '4', 's'),
          txt([0, 4], '4', 'w'),
          txt([6.1, 4.5], 'y = f(x)', 'se'),
        ],
      },
    },
  ),
  past(
    119,
    'att-round-solids',
    2,
    mc(
      T(
        "To'g'ri burchakli $ABC$ uchburchakda $AB=9$ — katet, $BC=41$ — gipotenuza. Uchburchak $AC$ katet atrofida aylantirildi. Hosil bo'lgan jism hajmini toping.",
        'В прямоугольном треугольнике $ABC$ $AB=9$ — катет, $BC=41$ — гипотенуза. Треугольник вращается вокруг катета $AC$. Найдите объём полученного тела.',
        'In a right triangle $ABC$, $AB=9$ is a leg and $BC=41$ is the hypotenuse. The triangle is rotated about the leg $AC$. Find the volume of the solid.',
      ),
      piOpt(1080),
      [piOpt(920), piOpt(1440), piOpt(720)],
      [
        S('$AC=\\sqrt{BC^2-AB^2}=\\sqrt{41^2-9^2}=\\sqrt{1681-81}=\\sqrt{1600}=40$'),
        T(
          "Aylanish natijasida radiusi $r=AB=9$, balandligi $h=AC=40$ bo'lgan konus hosil bo'ladi.",
          'При вращении получается конус с радиусом $r=AB=9$ и высотой $h=AC=40$.',
          'The rotation gives a cone with radius $r=AB=9$ and height $h=AC=40$.',
        ),
        S('$V=\\frac{1}{3}\\pi r^2h=\\frac{1}{3}\\pi\\cdot 81\\cdot 40=1080\\pi$'),
      ],
      H(
        T(
          "Aylanish o'qi bo'lgan katet — konus balandligi.",
          'Катет, вокруг которого вращают, — высота конуса.',
          'The leg on the axis is the height of the cone.',
        ),
        T(
          'Ikkinchi katetni Pifagor teoremasidan toping.',
          'Найдите второй катет по теореме Пифагора.',
          'Find the other leg from the Pythagorean theorem.',
        ),
        S('$V=\\frac{1}{3}\\pi\\cdot AB^2\\cdot AC$'),
      ),
      '(pi*(9*x/sqrt(41**2-81))**2).integrate((x,0,sqrt(41**2-81)))',
      '1080*pi',
    ),
  ),
  past(
    120,
    'att-round-solids',
    4,
    mcf(
      T(
        "Suv quyilgan silindr og'dirilganda suv sathi bir tomondan asosning chetiga yetdi (rasm). Suv hajmining bo'sh qism hajmiga nisbati $\\frac{2}{7}$ bo'lsa, $\\frac{b}{a}$ ni toping.",
        'Цилиндр с водой наклонили так, что с одной стороны уровень воды дошёл до края основания (рисунок). Отношение объёма воды к объёму пустой части равно $\\frac{2}{7}$. Найдите $\\frac{b}{a}$.',
        'A cylinder with water is tilted so that the water surface reaches the rim of the base on one side (see the picture). The ratio of the volume of water to the empty volume is $\\frac{2}{7}$. Find $\\frac{b}{a}$.',
      ),
      [5, 4],
      [
        [4, 5],
        [5, 2],
        [7, 4],
      ],
      [
        T(
          "Yasovchisi $a$ bo'lgan silindr bo'lagini suv sathi teng ikkiga bo'ladi (sath asosning chetidan qarama-qarshi yasovchigacha boradi), demak suv hajmi $\\frac{\\pi r^2a}{2}$.",
          'Поверхность воды делит часть цилиндра с образующей $a$ пополам (она идёт от края основания до противоположной образующей), поэтому объём воды $\\frac{\\pi r^2a}{2}$.',
          'The water surface halves the part of the cylinder of length $a$ (it goes from the rim of the base to the opposite side), so the volume of water is $\\frac{\\pi r^2a}{2}$.',
        ),
        T(
          'Silindr hajmi $\\pi r^2(a+b)$, suvning ulushi $\\frac{2}{2+7}=\\frac{2}{9}$.',
          'Объём цилиндра $\\pi r^2(a+b)$, доля воды $\\frac{2}{2+7}=\\frac{2}{9}$.',
          'The cylinder has volume $\\pi r^2(a+b)$ and the water is $\\frac{2}{2+7}=\\frac{2}{9}$ of it.',
        ),
        S(
          '$\\frac{a}{2(a+b)}=\\frac{2}{9}\\Rightarrow 9a=4a+4b\\Rightarrow 5a=4b\\Rightarrow\\frac{b}{a}=\\frac{5}{4}$',
        ),
      ],
      H(
        T(
          "Suv egallagan jism — uzunligi $a$ bo'lgan silindrning yarmi.",
          'Вода занимает половину цилиндра длиной $a$.',
          'The water takes half of a cylinder of length $a$.',
        ),
        T(
          'Suv butun silindrning qancha qismini egallaydi?',
          'Какую часть всего цилиндра занимает вода?',
          'What part of the whole cylinder is water?',
        ),
        S('$\\frac{a}{2(a+b)}=\\frac{2}{2+7}$'),
      ),
      'solve(Eq((Rational(1,2))/(1+x-Rational(1,2)),Rational(2,7)),x)[0]',
    ),
    {
      figure: {
        alt: {
          uz: "Og'dirilgan silindr: suv sathi asosning yuqori chetidan pastki yasovchigacha, yasovchi a va b bo'laklarga bo'lingan",
          ru: 'Наклонённый цилиндр: поверхность воды идёт от верхнего края основания до нижней образующей и делит её на отрезки a и b',
          en: 'A tilted cylinder: the water surface goes from the upper rim of the base to the lower side and splits it into a and b',
        },
        w: 320,
        items: [
          {
            t: 'curve',
            shade: true,
            p: [...ell(along(0, 1), UP, [-0.45 * AX[0], -0.45 * AX[1]], 0, 180), along(A120)],
          },
          { t: 'curve', p: ell(along(0, 1), UP, [0.45 * AX[0], 0.45 * AX[1]]) },
          { t: 'curve', p: ell(along(LEN, 1), UP, [0.45 * AX[0], 0.45 * AX[1]]) },
          seg(along(0), along(LEN)),
          seg(along(0, 2), along(LEN, 2)),
          seg(along(0, 2), along(A120)),
          seg([-2, 0], [8, 0]),
          { t: 'dot', at: along(A120) },
          txt(along(A120 / 2), 'a', 'se'),
          txt(along((A120 + LEN) / 2), 'b', 'se'),
        ],
      },
    },
  ),
];
