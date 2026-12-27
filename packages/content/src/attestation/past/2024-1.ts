/** Attestation, 2024: questions 1–19. */
import type { Figure, FigureItem, Pt } from '../../figure';
import { H, S, T, mcn, pyRange } from '../../programs/bank-kit';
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
/** Points of the graph y = f(x) on [a; b]. */
const gr = (f: (x: number) => number, a: number, b: number, n = 24): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = a + ((b - a) * i) / n;
    return [Number(x.toFixed(3)), Number(f(x).toFixed(3))];
  });
/** Option of a true/false table: tf('101') = 1 true, 2 false, 3 true. */
const tf = (s: string) => {
  const row = (yes: string, no: string) =>
    [...s].map((c, i) => `${i + 1} — ${c === '1' ? yes : no}`).join(', ');
  return opt(row("to'g'ri", "noto'g'ri"), row('верно', 'неверно'), row('true', 'false'));
};

export const y2024p1: PastItem[] = [
  past(
    1,
    'att-equations',
    2,
    mc(
      T(
        "Mulohazalarning to'g'ri yoki noto'g'riligini aniqlang:\n1) $a>b$ va $c>0$ bo'lsa, $ac-bc>0$;\n2) $a>b$ va $c>d$ bo'lsa, $a+c>b+d$;\n3) $a>b>0$ bo'lsa, $\\frac{1}{a}-\\frac{1}{b}>0$.",
        'Определите, верны ли утверждения:\n1) если $a>b$ и $c>0$, то $ac-bc>0$;\n2) если $a>b$ и $c>d$, то $a+c>b+d$;\n3) если $a>b>0$, то $\\frac{1}{a}-\\frac{1}{b}>0$.',
        'Decide whether each statement is true:\n1) if $a>b$ and $c>0$, then $ac-bc>0$;\n2) if $a>b$ and $c>d$, then $a+c>b+d$;\n3) if $a>b>0$, then $\\frac{1}{a}-\\frac{1}{b}>0$.',
      ),
      tf('110'),
      [tf('111'), tf('100'), tf('011')],
      [
        T(
          "1) $ac-bc=c(a-b)$ — ikki musbat sonning ko'paytmasi, demak musbat. To'g'ri.",
          '1) $ac-bc=c(a-b)$ — произведение двух положительных чисел, оно положительно. Верно.',
          '1) $ac-bc=c(a-b)$ is a product of two positive numbers, so it is positive. True.',
        ),
        T(
          "2) $(a+c)-(b+d)=(a-b)+(c-d)$ — ikki musbat sonning yig'indisi. To'g'ri.",
          '2) $(a+c)-(b+d)=(a-b)+(c-d)$ — сумма двух положительных чисел. Верно.',
          '2) $(a+c)-(b+d)=(a-b)+(c-d)$ is a sum of two positive numbers. True.',
        ),
        T(
          "3) $\\frac{1}{a}-\\frac{1}{b}=\\frac{b-a}{ab}<0$, chunki $b-a<0$, $ab>0$. Noto'g'ri.",
          '3) $\\frac{1}{a}-\\frac{1}{b}=\\frac{b-a}{ab}<0$, так как $b-a<0$, $ab>0$. Неверно.',
          '3) $\\frac{1}{a}-\\frac{1}{b}=\\frac{b-a}{ab}<0$ because $b-a<0$ and $ab>0$. False.',
        ),
      ],
      H(
        T(
          'Har bir mulohazada ayirmaning ishorasini tekshiring.',
          'В каждом утверждении проверьте знак разности.',
          'In each statement check the sign of the difference.',
        ),
        T(
          "Ayirmani ko'paytuvchilarga ajrating yoki umumiy maxrajga keltiring.",
          'Разложите разность на множители или приведите к общему знаменателю.',
          'Factor the difference or bring it to a common denominator.',
        ),
        S('$\\frac{1}{a}-\\frac{1}{b}=\\frac{b-a}{ab}$'),
      ),
    ),
    { also: ['2025-spring'] },
  ),
  past(
    2,
    'att-numbers',
    2,
    mcn(
      T(
        'Hisoblang: $\\left(23.76:5.4+2\\frac{2}{3}:\\frac{8}{15}\\right):5\\frac{2}{9}$.',
        'Вычислите: $\\left(23.76:5.4+2\\frac{2}{3}:\\frac{8}{15}\\right):5\\frac{2}{9}$.',
        'Compute $\\left(23.76:5.4+2\\frac{2}{3}:\\frac{8}{15}\\right):5\\frac{2}{9}$.',
      ),
      1.8,
      [1.6, 2.4, 0.9],
      [
        S('$23.76:5.4=237.6:54=4.4$'),
        S('$2\\frac{2}{3}:\\frac{8}{15}=\\frac{8}{3}\\cdot\\frac{15}{8}=5$'),
        S('$4.4+5=9.4=\\frac{47}{5}$'),
        S('$\\frac{47}{5}:5\\frac{2}{9}=\\frac{47}{5}\\cdot\\frac{9}{47}=\\frac{9}{5}=1.8$'),
      ],
      H(
        T(
          "Qavs ichida avval ikkala bo'lishni bajaring.",
          'В скобках сначала выполните оба деления.',
          'Inside the brackets do both divisions first.',
        ),
        T(
          "Kasrga bo'lish — teskari kasrga ko'paytirish; aralash sonlarni noto'g'ri kasrga aylantiring.",
          'Деление на дробь — умножение на обратную; смешанные числа переведите в неправильные дроби.',
          'Dividing by a fraction is multiplying by its reciprocal; turn mixed numbers into improper fractions.',
        ),
        S('$(4.4+5)\\cdot\\frac{9}{47}$'),
      ),
      '(Rational(2376,540)+Rational(8,3)/Rational(8,15))/(5+Rational(2,9))',
    ),
  ),
  past(
    3,
    'att-parameters',
    2,
    mcn(
      T(
        "$f(x)=mx+2$ va $g(x)=4x+m$ funksiyalar berilgan. $g^{-1}(f(2))=3$ bo'lsa, $m$ ni toping.",
        'Даны функции $f(x)=mx+2$ и $g(x)=4x+m$. Найдите $m$, если $g^{-1}(f(2))=3$.',
        'Given $f(x)=mx+2$ and $g(x)=4x+m$ with $g^{-1}(f(2))=3$, find $m$.',
      ),
      10,
      [14, 8, 5],
      [
        T(
          "Teskari funksiya ta'rifi: $g^{-1}(f(2))=3$ bo'lsa, $f(2)=g(3)$.",
          'По определению обратной функции: если $g^{-1}(f(2))=3$, то $f(2)=g(3)$.',
          'By the definition of an inverse function, $g^{-1}(f(2))=3$ means $f(2)=g(3)$.',
        ),
        S('$f(2)=2m+2,\\quad g(3)=12+m$'),
        S('$2m+2=12+m,\\quad m=10$'),
      ],
      H(
        T(
          '$g^{-1}(y)=x$ yozuvi $g(x)=y$ ni bildiradi.',
          'Запись $g^{-1}(y)=x$ означает $g(x)=y$.',
          'The notation $g^{-1}(y)=x$ means $g(x)=y$.',
        ),
        T(
          "Teskari funksiyani topmasdan, tenglikning ikkala tomoniga $g$ ni qo'llang.",
          'Не находя обратной функции, примените $g$ к обеим частям равенства.',
          'Without finding the inverse, apply $g$ to both sides.',
        ),
        S('$f(2)=g(3)$'),
      ),
      'solve(Eq((2*m+2-m)/4,3),m)[0]',
    ),
  ),
  past(
    4,
    'att-quadrilaterals',
    3,
    mc(
      T(
        '$ABCD$ trapetsiyada $BC\\parallel AD$, $AB=BC=CD$ va $\\angle ACD=120^\\circ$. Trapetsiyaning burchaklarini toping.',
        'В трапеции $ABCD$ $BC\\parallel AD$, $AB=BC=CD$ и $\\angle ACD=120^\\circ$. Найдите углы трапеции.',
        'In trapezoid $ABCD$ we have $BC\\parallel AD$, $AB=BC=CD$ and $\\angle ACD=120^\\circ$. Find the angles of the trapezoid.',
      ),
      opt(
        '$40^\\circ$ va $140^\\circ$ (ikkitadan)',
        '$40^\\circ$ и $140^\\circ$ (по два)',
        '$40^\\circ$ and $140^\\circ$ (two of each)',
      ),
      [
        opt(
          '$30^\\circ$ va $150^\\circ$ (ikkitadan)',
          '$30^\\circ$ и $150^\\circ$ (по два)',
          '$30^\\circ$ and $150^\\circ$ (two of each)',
        ),
        opt(
          '$60^\\circ$ va $120^\\circ$ (ikkitadan)',
          '$60^\\circ$ и $120^\\circ$ (по два)',
          '$60^\\circ$ and $120^\\circ$ (two of each)',
        ),
        opt(
          '$45^\\circ$ va $135^\\circ$ (ikkitadan)',
          '$45^\\circ$ и $135^\\circ$ (по два)',
          '$45^\\circ$ and $135^\\circ$ (two of each)',
        ),
      ],
      [
        T(
          "$AB=BC$ bo'lgani uchun $\\angle BAC=\\angle BCA=\\alpha$. $BC\\parallel AD$ dan $\\angle CAD=\\angle BCA=\\alpha$.",
          'Так как $AB=BC$, $\\angle BAC=\\angle BCA=\\alpha$. Из $BC\\parallel AD$ следует $\\angle CAD=\\angle BCA=\\alpha$.',
          'Since $AB=BC$, $\\angle BAC=\\angle BCA=\\alpha$. From $BC\\parallel AD$ we get $\\angle CAD=\\angle BCA=\\alpha$.',
        ),
        T(
          'Trapetsiya teng yonli ($AB=CD$), demak $\\angle D=\\angle A=2\\alpha$.',
          'Трапеция равнобедренная ($AB=CD$), поэтому $\\angle D=\\angle A=2\\alpha$.',
          'The trapezoid is isosceles ($AB=CD$), so $\\angle D=\\angle A=2\\alpha$.',
        ),
        S('$\\triangle ACD:\\ \\alpha+120^\\circ+2\\alpha=180^\\circ,\\quad\\alpha=20^\\circ$'),
        T(
          'Katta asosdagi burchaklar $2\\alpha=40^\\circ$, kichik asosdagilari $180^\\circ-40^\\circ=140^\\circ$.',
          'Углы при большем основании $2\\alpha=40^\\circ$, при меньшем $180^\\circ-40^\\circ=140^\\circ$.',
          'The angles at the longer base are $2\\alpha=40^\\circ$, at the shorter base $180^\\circ-40^\\circ=140^\\circ$.',
        ),
      ],
      H(
        T(
          '$ABC$ teng yonli uchburchak — uning asosidagi burchaklarni belgilang.',
          'Треугольник $ABC$ равнобедренный — обозначьте углы при его основании.',
          'Triangle $ABC$ is isosceles — denote its base angles.',
        ),
        T(
          "$AC$ diagonal $A$ burchakni teng ikkiga bo'ladi. Buni parallellikdan tekshiring.",
          'Диагональ $AC$ делит угол $A$ пополам. Проверьте это через параллельность.',
          'The diagonal $AC$ bisects the angle $A$. Check it using the parallel sides.',
        ),
        S('$\\alpha+120^\\circ+2\\alpha=180^\\circ$'),
      ),
      'solve(Eq(d/2+120+d,180),d)[0]',
      '40',
    ),
    {
      figure: fig(
        'ABCD trapetsiya, AB = BC = CD, AC diagonal, ACD burchak 120°',
        'Трапеция ABCD, AB = BC = CD, диагональ AC, угол ACD равен 120°',
        'Trapezoid ABCD with AB = BC = CD, diagonal AC and angle ACD of 120°',
        [
          {
            t: 'poly',
            p: [
              [0, 0],
              [3.064, 2.571],
              [7.064, 2.571],
              [10.128, 0],
            ],
          },
          sg([0, 0], [7.064, 2.571]),
          { t: 'tick', a: [0, 0], b: [3.064, 2.571], n: 1 },
          { t: 'tick', a: [3.064, 2.571], b: [7.064, 2.571], n: 1 },
          { t: 'tick', a: [7.064, 2.571], b: [10.128, 0], n: 1 },
          { t: 'angle', v: [7.064, 2.571], a: [0, 0], b: [10.128, 0], s: '120°' },
          tx(0, 0, 'A', 'sw'),
          tx(3.064, 2.571, 'B', 'nw'),
          tx(7.064, 2.571, 'C', 'ne'),
          tx(10.128, 0, 'D', 'se'),
        ],
        300,
      ),
    },
  ),
  past(
    5,
    'att-numbers',
    2,
    mcn(
      T(
        'Hisoblang: $\\frac{(5\\sqrt{3}+\\sqrt{50})(5-\\sqrt{24})}{\\sqrt{75}-5\\sqrt{2}}$.',
        'Вычислите: $\\frac{(5\\sqrt{3}+\\sqrt{50})(5-\\sqrt{24})}{\\sqrt{75}-5\\sqrt{2}}$.',
        'Compute $\\frac{(5\\sqrt{3}+\\sqrt{50})(5-\\sqrt{24})}{\\sqrt{75}-5\\sqrt{2}}$.',
      ),
      1,
      [5, 25, 2],
      [
        S('$\\sqrt{50}=5\\sqrt{2},\\quad\\sqrt{75}=5\\sqrt{3},\\quad\\sqrt{24}=2\\sqrt{6}$'),
        S(
          '$\\frac{5(\\sqrt{3}+\\sqrt{2})}{5(\\sqrt{3}-\\sqrt{2})}=\\frac{(\\sqrt{3}+\\sqrt{2})^2}{3-2}=5+2\\sqrt{6}$',
        ),
        S('$(5+2\\sqrt{6})(5-2\\sqrt{6})=25-24=1$'),
      ],
      H(
        T(
          "Ildizlardan to'la kvadratlarni chiqaring.",
          'Вынесите полные квадраты из-под корней.',
          'Take the perfect squares out of the roots.',
        ),
        T(
          "Kasrning surat va maxrajini $\\sqrt{3}+\\sqrt{2}$ ga ko'paytiring.",
          'Умножьте числитель и знаменатель дроби на $\\sqrt{3}+\\sqrt{2}$.',
          'Multiply the numerator and the denominator by $\\sqrt{3}+\\sqrt{2}$.',
        ),
        S('$(5+2\\sqrt{6})(5-2\\sqrt{6})$'),
      ),
      '(5*sqrt(3)+sqrt(50))*(5-sqrt(24))/(sqrt(75)-5*sqrt(2))',
    ),
  ),
  past(
    6,
    'att-derivative',
    3,
    mcn(
      T(
        "$y=f(x)$ funksiya grafigiga $x_0=3$ nuqtada o'tkazilgan urinma koordinata o'qlarini $(1; 0)$ va $(0; -2)$ nuqtalarda kesadi. $g(x)=x\\cdot f^2(x)$ bo'lsa, $g'(3)$ ni toping.",
        "Касательная к графику $y=f(x)$ в точке $x_0=3$ пересекает оси координат в точках $(1; 0)$ и $(0; -2)$. Найдите $g'(3)$, если $g(x)=x\\cdot f^2(x)$.",
        "The tangent to the graph of $y=f(x)$ at $x_0=3$ meets the axes at $(1, 0)$ and $(0, -2)$. If $g(x)=x\\cdot f^2(x)$, find $g'(3)$.",
      ),
      64,
      [48, 40, 24],
      [
        T(
          "Urinma: $y=2x-2$ (burchak koeffitsiyenti $\\frac{0+2}{1-0}=2$). Demak $f'(3)=2$, $f(3)=2\\cdot 3-2=4$.",
          "Касательная: $y=2x-2$ (угловой коэффициент $\\frac{0+2}{1-0}=2$). Значит, $f'(3)=2$, $f(3)=2\\cdot 3-2=4$.",
          "The tangent is $y=2x-2$ (its slope is $\\frac{0+2}{1-0}=2$). Hence $f'(3)=2$ and $f(3)=2\\cdot 3-2=4$.",
        ),
        S("$g'(x)=f^2(x)+x\\cdot 2f(x)f'(x)$"),
        S("$g'(3)=4^2+3\\cdot 2\\cdot 4\\cdot 2=16+48=64$"),
      ],
      H(
        T(
          "Urinma tenglamasini tuzib, $f(3)$ va $f'(3)$ ni toping.",
          "Составьте уравнение касательной и найдите $f(3)$ и $f'(3)$.",
          "Write the equation of the tangent and find $f(3)$ and $f'(3)$.",
        ),
        T(
          "$g$ ni ko'paytma va murakkab funksiya sifatida differensiallang.",
          'Дифференцируйте $g$ как произведение и сложную функцию.',
          'Differentiate $g$ using the product rule and the chain rule.',
        ),
        S("$g'(3)=f^2(3)+2\\cdot 3\\cdot f(3)f'(3)$"),
      ),
      '(x*(2*x-2)**2).diff(x).subs(x,3)',
    ),
    {
      figure: fig(
        'y = f(x) grafigi va x = 3 dagi urinma; urinma Ox ni 1 da, Oy ni −2 da kesadi',
        'График y = f(x) и касательная в точке x = 3; она пересекает Ox в 1, а Oy в −2',
        'Graph y = f(x) with its tangent at x = 3; the tangent meets the x-axis at 1 and the y-axis at −2',
        [
          { t: 'axes', x: [-2.5, 6], y: [-4.2, 9] },
          { t: 'curve', p: gr((x) => 4 + 2 * (x - 3) + 0.5 * (x - 3) ** 2, -1.9, 4.5) },
          sg([-0.9, -3.8], [5, 8]),
          sg([3, 0], [3, 4], { dash: true }),
          { t: 'dot', at: [3, 4] },
          tx(1, 0, '1', 'se'),
          tx(3, 0, '3', 's'),
          tx(0, -2, '−2', 'w'),
          tx(-1.3, 6.9, 'y = f(x)', 'n'),
        ],
        230,
      ),
    },
  ),
  past(
    7,
    'att-round-solids',
    2,
    mc(
      T(
        "Silindr o'q kesimining diagonali $20\\sqrt{3}$ ga teng va asos tekisligi bilan $60^\\circ$ li burchak tashkil qiladi. Silindr asosining radiusini toping.",
        'Диагональ осевого сечения цилиндра равна $20\\sqrt{3}$ и образует с плоскостью основания угол $60^\\circ$. Найдите радиус основания цилиндра.',
        'The diagonal of the axial section of a cylinder is $20\\sqrt{3}$ and makes an angle of $60^\\circ$ with the base plane. Find the base radius.',
      ),
      '$5\\sqrt{3}$',
      ['$10\\sqrt{3}$', '$15$', '$\\frac{15}{2}$'],
      [
        T(
          "O'q kesimi — tomonlari $2R$ va $H$ bo'lgan to'g'ri to'rtburchak. Diagonal va $2R$ orasidagi burchak $60^\\circ$.",
          'Осевое сечение — прямоугольник со сторонами $2R$ и $H$. Угол между диагональю и $2R$ равен $60^\\circ$.',
          'The axial section is a rectangle with sides $2R$ and $H$. The angle between the diagonal and $2R$ is $60^\\circ$.',
        ),
        S('$2R=20\\sqrt{3}\\cos 60^\\circ=10\\sqrt{3}$'),
        S('$R=5\\sqrt{3}$'),
      ],
      H(
        T(
          "O'q kesimidagi to'g'ri burchakli uchburchakni qarang.",
          'Рассмотрите прямоугольный треугольник в осевом сечении.',
          'Look at the right triangle in the axial section.',
        ),
        T(
          'Asos diametri — $60^\\circ$ li burchakka yopishgan katet.',
          'Диаметр основания — катет, прилежащий к углу $60^\\circ$.',
          'The diameter of the base is the leg adjacent to the $60^\\circ$ angle.',
        ),
        S('$2R=20\\sqrt{3}\\cos 60^\\circ$'),
      ),
      // via the height
      'sqrt((20*sqrt(3))**2-(20*sqrt(3)*sin(pi/3))**2)/2',
      '5*sqrt(3)',
    ),
    {
      figure: fig(
        "Silindr va o'q kesimining diagonali: 20√3, asos bilan 60°",
        'Цилиндр и диагональ осевого сечения: 20√3, угол с основанием 60°',
        'Cylinder with the diagonal of its axial section: 20√3, at 60° to the base',
        [
          { t: 'arc', c: [0, 3.464], rx: 1, ry: 0.28 },
          { t: 'arc', c: [0, 0], rx: 1, ry: 0.28, from: 180, to: 360 },
          { t: 'arc', c: [0, 0], rx: 1, ry: 0.28, from: 0, to: 180, dash: true },
          sg([-1, 0], [-1, 3.464]),
          sg([1, 0], [1, 3.464]),
          sg([-1, 0], [1, 0], { dash: true }),
          sg([-1, 3.464], [1, 3.464], { dash: true }),
          sg([-1, 0], [1, 3.464], { dash: true }),
          { t: 'angle', v: [-1, 0], a: [1, 0], b: [1, 3.464] },
          tx(-0.25, 0.52, '60°'),
          tx(0, 1.732, '20√3', 'nw'),
        ],
        180,
      ),
    },
  ),
  past(
    8,
    'att-triangles',
    2,
    mcn(
      T(
        "Burchak tomonlarini ikkita parallel to'g'ri chiziq kesadi. Ular burchakning bir tomonida uchidan boshlab $4$ va $2$ ga teng kesmalar ajratadi. Parallel to'g'ri chiziqlarning burchak ichidagi kesmalari $3$ va $x$. $x$ ni toping.",
        'Стороны угла пересечены двумя параллельными прямыми. На одной стороне угла они отсекают, считая от вершины, отрезки $4$ и $2$. Отрезки параллельных прямых внутри угла равны $3$ и $x$. Найдите $x$.',
        'Two parallel lines cross the sides of an angle. On one side they cut off, counting from the vertex, segments $4$ and $2$. The parts of the parallel lines inside the angle are $3$ and $x$. Find $x$.',
      ),
      4.5,
      [6, 1.5, 5],
      [
        T(
          "Parallel to'g'ri chiziqlar ikkita o'xshash uchburchak hosil qiladi; ularning burchak uchidan chiqqan mos tomonlari $4$ va $4+2=6$.",
          'Параллельные прямые отсекают два подобных треугольника; их соответственные стороны от вершины угла равны $4$ и $4+2=6$.',
          'The parallel lines cut off two similar triangles; their corresponding sides from the vertex are $4$ and $4+2=6$.',
        ),
        S('$\\frac{x}{3}=\\frac{6}{4}$'),
        S('$x=3\\cdot\\frac{3}{2}=4.5$'),
      ],
      H(
        T(
          "Chizmadagi ikki o'xshash uchburchakni toping.",
          'Найдите на рисунке два подобных треугольника.',
          'Find two similar triangles in the figure.',
        ),
        T(
          "Katta uchburchakning tomoni $2$ emas, balki ikki kesmaning yig'indisi.",
          'Сторона большего треугольника — не $2$, а сумма двух отрезков.',
          'The side of the larger triangle is not $2$ but the sum of both segments.',
        ),
        S('$\\frac{x}{3}=\\frac{4+2}{4}$'),
      ),
      'solve(Eq(4*x,3*(4+2)),x)[0]',
    ),
    {
      figure: fig(
        "Burchak va uni kesuvchi ikki parallel to'g'ri chiziq: 4 va 2 kesmalar, 3 va x kesmalar",
        'Угол и две параллельные прямые: отрезки 4 и 2 на стороне, отрезки 3 и x на прямых',
        'An angle crossed by two parallel lines: segments 4 and 2 on a side, 3 and x on the lines',
        [
          sg([0, 0], [6.8, 2.209]),
          sg([0, 0], [6.8, -3.153]),
          sg([3.804, 1.9], [3.804, -2.4]),
          sg([5.706, 2.5], [5.706, -3.3]),
          tx(1.9, 0.62, '4', 'n'),
          tx(4.75, 1.54, '2', 'n'),
          tx(3.804, -0.2, '3', 'w'),
          tx(5.706, -0.4, 'x', 'w'),
        ],
        240,
      ),
    },
  ),
  past(
    9,
    'att-triangles',
    3,
    mc(
      T(
        "Ikki kesma $O$ nuqtada kesishadi va ikki uchburchak hosil qiladi. Birinchisi to'g'ri burchakli: gipotenuzasi $6$, $O$ ning qarshisidagi kateti $2\\sqrt{5}$. Ikkinchisining $O$ uchidan chiqqan tomonlari $6$ va $3$, uchinchi tomoni $x$. $x$ ni toping.",
        'Два отрезка пересекаются в точке $O$ и образуют два треугольника. Первый прямоугольный: гипотенуза $6$, катет против угла $O$ равен $2\\sqrt{5}$. Во втором стороны, выходящие из $O$, равны $6$ и $3$, третья сторона $x$. Найдите $x$.',
        'Two segments meet at $O$ and form two triangles. The first is right-angled with hypotenuse $6$ and the leg opposite $O$ equal to $2\\sqrt{5}$. In the second the sides from $O$ are $6$ and $3$ and the third side is $x$. Find $x$.',
      ),
      '$\\sqrt{21}$',
      ['$\\sqrt{69}$', '$3\\sqrt{5}$', '$3\\sqrt{3}$'],
      [
        T(
          'Birinchi uchburchakning ikkinchi kateti: $\\sqrt{6^2-(2\\sqrt{5})^2}=\\sqrt{36-20}=4$, demak $\\cos O=\\frac{4}{6}=\\frac{2}{3}$.',
          'Второй катет первого треугольника: $\\sqrt{6^2-(2\\sqrt{5})^2}=\\sqrt{36-20}=4$, значит, $\\cos O=\\frac{4}{6}=\\frac{2}{3}$.',
          'The other leg of the first triangle is $\\sqrt{6^2-(2\\sqrt{5})^2}=\\sqrt{36-20}=4$, so $\\cos O=\\frac{4}{6}=\\frac{2}{3}$.',
        ),
        T(
          'Ikkinchi uchburchakning $O$ burchagi vertikal burchak, shuning uchun unga teng.',
          'Угол $O$ второго треугольника вертикальный, поэтому он такой же.',
          'The angle at $O$ in the second triangle is vertical to it, so it is equal.',
        ),
        T(
          'Kosinuslar teoremasi: $x^2=6^2+3^2-2\\cdot 6\\cdot 3\\cdot\\frac{2}{3}=45-24=21$, $x=\\sqrt{21}$.',
          'Теорема косинусов: $x^2=6^2+3^2-2\\cdot 6\\cdot 3\\cdot\\frac{2}{3}=45-24=21$, $x=\\sqrt{21}$.',
          'By the cosine rule $x^2=6^2+3^2-2\\cdot 6\\cdot 3\\cdot\\frac{2}{3}=45-24=21$, so $x=\\sqrt{21}$.',
        ),
      ],
      H(
        T(
          'Kesishuvchi kesmalar hosil qilgan vertikal burchaklar teng.',
          'Вертикальные углы при пересечении отрезков равны.',
          'Vertical angles formed by the segments are equal.',
        ),
        T(
          "To'g'ri burchakli uchburchakdan burchak kosinusini toping, keyin kosinuslar teoremasini qo'llang.",
          'Найдите косинус угла из прямоугольного треугольника, затем примените теорему косинусов.',
          'Find the cosine from the right triangle, then use the cosine rule.',
        ),
        S('$x^2=6^2+3^2-2\\cdot 6\\cdot 3\\cos O$'),
      ),
      // coordinates: (-6; 0) and (-2; -sqrt5)
      'sqrt((-6+2)**2+(sqrt(5))**2)',
      'sqrt(21)',
    ),
    {
      figure: fig(
        "O nuqtada kesishgan ikki kesma: o'ngda to'g'ri burchakli uchburchak (6 va 2√5), chapda tomonlari 6, 3 va x bo'lgan uchburchak",
        'Два отрезка, пересекающиеся в O: справа прямоугольный треугольник (6 и 2√5), слева треугольник со сторонами 6, 3 и x',
        'Two segments meeting at O: a right triangle (6 and 2√5) on the right and a triangle with sides 6, 3 and x on the left',
        [
          sg([-6, 0], [4, 0]),
          sg([4, 4.472], [-2, -2.236]),
          sg([4, 0], [4, 4.472]),
          sg([-6, 0], [-2, -2.236]),
          { t: 'right', v: [4, 0], a: [4, 4.472], b: [0, 0] },
          tx(0, 0, 'O', 'se'),
          tx(2, 2.236, '6', 'nw'),
          tx(4, 1.7, '2√5', 'w'),
          tx(-3, 0, '6', 'n'),
          tx(-1, -1.118, '3', 'se'),
          tx(-4, -1.118, 'x', 'sw'),
        ],
        280,
      ),
    },
  ),
  past(
    10,
    'att-round-solids',
    3,
    mc(
      T(
        'Kesik konusning balandligi $63$, yasovchisi $65$, yon sirtining yuzi $2600\\pi$. Katta va kichik asoslarining radiuslari $R$ va $r$ ni toping.',
        'Высота усечённого конуса $63$, образующая $65$, площадь боковой поверхности $2600\\pi$. Найдите радиусы большего и меньшего оснований $R$ и $r$.',
        'A truncated cone has height $63$, slant height $65$ and lateral area $2600\\pi$. Find the radii $R$ and $r$ of the larger and the smaller base.',
      ),
      '$R=28,\\ r=12$',
      ['$R=30,\\ r=14$', '$R=26,\\ r=14$', '$R=24,\\ r=16$'],
      [
        T(
          "O'q kesimidagi to'g'ri burchakli uchburchakdan: $R-r=\\sqrt{65^2-63^2}=\\sqrt{256}=16$.",
          'Из прямоугольного треугольника в осевом сечении: $R-r=\\sqrt{65^2-63^2}=\\sqrt{256}=16$.',
          'From the right triangle in the axial section $R-r=\\sqrt{65^2-63^2}=\\sqrt{256}=16$.',
        ),
        T(
          'Yon sirt: $\\pi(R+r)l=2600\\pi$, demak $R+r=\\frac{2600}{65}=40$.',
          'Боковая поверхность: $\\pi(R+r)l=2600\\pi$, значит, $R+r=\\frac{2600}{65}=40$.',
          'The lateral area is $\\pi(R+r)l=2600\\pi$, so $R+r=\\frac{2600}{65}=40$.',
        ),
        S('$R=\\frac{40+16}{2}=28,\\quad r=\\frac{40-16}{2}=12$'),
      ],
      H(
        T(
          '$R-r$ va $R+r$ ni alohida toping.',
          'Найдите отдельно $R-r$ и $R+r$.',
          'Find $R-r$ and $R+r$ separately.',
        ),
        T(
          "Yon sirt formulasi: $S=\\pi(R+r)l$; balandlik, yasovchi va $R-r$ Pifagor teoremasi bilan bog'langan.",
          'Формула боковой поверхности: $S=\\pi(R+r)l$; высота, образующая и $R-r$ связаны теоремой Пифагора.',
          'Lateral area: $S=\\pi(R+r)l$; the height, the slant height and $R-r$ are linked by the Pythagorean theorem.',
        ),
        S('$R-r=\\sqrt{65^2-63^2},\\quad R+r=2600:65$'),
      ),
      '(lambda r: 100*(r+16)+r)(solve(Eq((2*r+sqrt(65**2-63**2))*65,2600),r)[0])',
      '2812',
    ),
    {
      figure: fig(
        'Kesik konus: balandligi 63, yasovchisi 65',
        'Усечённый конус: высота 63, образующая 65',
        'Truncated cone with height 63 and slant height 65',
        [
          { t: 'arc', c: [0, 0], rx: 2.8, ry: 0.6, from: 180, to: 360 },
          { t: 'arc', c: [0, 0], rx: 2.8, ry: 0.6, from: 0, to: 180, dash: true },
          { t: 'arc', c: [0, 6.3], rx: 1.2, ry: 0.26 },
          sg([-2.8, 0], [-1.2, 6.3]),
          sg([2.8, 0], [1.2, 6.3]),
          sg([1.2, 6.3], [1.2, 0], { dash: true }),
          sg([0, 0], [2.8, 0], { dash: true }),
          sg([0, 6.3], [1.2, 6.3]),
          { t: 'right', v: [1.2, 0], a: [1.2, 6.3], b: [0, 0] },
          tx(1.2, 3.1, '63', 'w'),
          tx(2, 3.15, '65', 'e'),
          tx(1.9, -0.55, 'R', 's'),
          tx(0.6, 6.5, 'r', 'n'),
        ],
        190,
      ),
    },
  ),
  past(
    11,
    'att-equations',
    2,
    mc(
      T(
        'Tenglamalar sistemasini yeching: $\\begin{cases}3x+2y=720\\\\ 2x+2y=600\\end{cases}$',
        'Решите систему уравнений: $\\begin{cases}3x+2y=720\\\\ 2x+2y=600\\end{cases}$',
        'Solve the system of equations $\\begin{cases}3x+2y=720\\\\ 2x+2y=600\\end{cases}$',
      ),
      '$(120, 180)$',
      ['$(180, 120)$', '$(100, 200)$', '$(140, 160)$'],
      [
        T(
          'Birinchi tenglamadan ikkinchisini ayiramiz: $x=720-600=120$.',
          'Вычтем из первого уравнения второе: $x=720-600=120$.',
          'Subtract the second equation from the first: $x=720-600=120$.',
        ),
        S('$2\\cdot 120+2y=600,\\quad 2y=360,\\quad y=180$'),
        T(
          'Tekshirish: $3\\cdot 120+2\\cdot 180=360+360=720$. Javob: $(120, 180)$.',
          'Проверка: $3\\cdot 120+2\\cdot 180=360+360=720$. Ответ: $(120, 180)$.',
          'Check: $3\\cdot 120+2\\cdot 180=360+360=720$. Answer: $(120, 180)$.',
        ),
      ],
      H(
        T(
          'Ikkala tenglamada $2y$ bor — undan foydalaning.',
          'В обоих уравнениях есть $2y$ — воспользуйтесь этим.',
          'Both equations contain $2y$ — use this.',
        ),
        T(
          'Bir tenglamadan ikkinchisini ayiring.',
          'Вычтите одно уравнение из другого.',
          'Subtract one equation from the other.',
        ),
        S('$x=720-600,\\quad y=300-x$'),
      ),
      // Cramer
      '1000*((720*2-600*2)/Integer(3*2-2*2))+(3*600-2*720)/Integer(2)',
      '120180',
    ),
  ),
  past(
    12,
    'att-triangles',
    3,
    mcn(
      T(
        "$ABC$ uchburchakda $AB=8\\sqrt{2}$, $BC=10$, $\\angle A=45^\\circ$ va $C$ burchak o'tmas. Uchburchakning yuzini toping.",
        'В треугольнике $ABC$ $AB=8\\sqrt{2}$, $BC=10$, $\\angle A=45^\\circ$, угол $C$ тупой. Найдите площадь треугольника.',
        'In triangle $ABC$ we have $AB=8\\sqrt{2}$, $BC=10$, $\\angle A=45^\\circ$ and the angle $C$ is obtuse. Find the area of the triangle.',
      ),
      8,
      [56, 24, 16],
      [
        T(
          "$B$ dan $AC$ to'g'ri chiziqqa $BH$ balandlik tushiramiz. $\\angle A=45^\\circ$, demak $BH=AH=8\\sqrt{2}\\sin 45^\\circ=8$.",
          'Опустим из $B$ высоту $BH$ на прямую $AC$. $\\angle A=45^\\circ$, поэтому $BH=AH=8\\sqrt{2}\\sin 45^\\circ=8$.',
          'Drop the height $BH$ from $B$ to the line $AC$. As $\\angle A=45^\\circ$, $BH=AH=8\\sqrt{2}\\sin 45^\\circ=8$.',
        ),
        S('$CH=\\sqrt{BC^2-BH^2}=\\sqrt{100-64}=6$'),
        T(
          "$C$ burchak o'tmas, shuning uchun $H$ nuqta $AC$ ning davomida: $AC=AH-CH=8-6=2$.",
          'Угол $C$ тупой, поэтому $H$ лежит на продолжении $AC$: $AC=AH-CH=8-6=2$.',
          'The angle $C$ is obtuse, so $H$ lies on the extension of $AC$: $AC=AH-CH=8-6=2$.',
        ),
        S('$S=\\frac{1}{2}AC\\cdot BH=\\frac{1}{2}\\cdot 2\\cdot 8=8$'),
      ],
      H(
        T(
          "$B$ uchdan balandlik tushiring. $C$ burchak o'tmas bo'lsa, u qayerga tushadi?",
          'Проведите высоту из $B$. Куда она попадает, если угол $C$ тупой?',
          'Draw the height from $B$. Where does it fall if the angle $C$ is obtuse?',
        ),
        T(
          '$45^\\circ$ li burchakdan balandlikni, Pifagor teoremasidan $CH$ ni toping.',
          'Высоту найдите из угла $45^\\circ$, а $CH$ — по теореме Пифагора.',
          'Find the height from the $45^\\circ$ angle and $CH$ from the Pythagorean theorem.',
        ),
        S('$AC=AH-CH,\\quad S=\\frac{1}{2}AC\\cdot BH$'),
      ),
      // cosine rule, smaller root
      'min(solve(c**2-16*c+128-100,c))*8*sqrt(2)*sin(pi/4)/2',
    ),
    {
      figure: fig(
        "ABC uchburchak: AB = 8√2, BC = 10, A burchak 45°, C burchak o'tmas",
        'Треугольник ABC: AB = 8√2, BC = 10, угол A равен 45°, угол C тупой',
        'Triangle ABC with AB = 8√2, BC = 10, angle A of 45° and obtuse angle C',
        [
          {
            t: 'poly',
            p: [
              [0, 0],
              [8, 8],
              [2, 0],
            ],
          },
          { t: 'angle', v: [0, 0], a: [2, 0], b: [8, 8] },
          tx(0, 0, 'A', 'sw'),
          tx(8, 8, 'B', 'ne'),
          tx(2, 0, 'C', 'se'),
          tx(4, 4, '8√2', 'nw'),
          tx(5, 4, '10', 'se'),
          tx(1.4, 0.5, '45°'),
        ],
        230,
      ),
    },
  ),
  past(
    13,
    'att-quadrilaterals',
    3,
    mc(
      T(
        "Mulohazalarning to'g'ri yoki noto'g'riligini aniqlang:\n1) o'xshash ko'pburchaklar perimetrlarining nisbati mos tomonlar nisbatiga teng: $\\frac{P_1}{P_2}=\\frac{a_1}{a_2}$;\n2) muntazam piramidaning yon sirti $S=p\\cdot l$, bunda $p$ — asosning yarim perimetri, $l$ — yon qirra;\n3) tomoni $a$ bo'lgan muntazam $n$ burchakka ichki chizilgan aylana radiusi $r=\\frac{a}{2\\tan\\frac{360^\\circ}{n}}$.",
        'Определите, верны ли утверждения:\n1) отношение периметров подобных многоугольников равно отношению соответственных сторон: $\\frac{P_1}{P_2}=\\frac{a_1}{a_2}$;\n2) боковая поверхность правильной пирамиды $S=p\\cdot l$, где $p$ — полупериметр основания, $l$ — боковое ребро;\n3) радиус окружности, вписанной в правильный $n$-угольник со стороной $a$, равен $r=\\frac{a}{2\\tan\\frac{360^\\circ}{n}}$.',
        'Decide whether each statement is true:\n1) the ratio of the perimeters of similar polygons equals the ratio of corresponding sides: $\\frac{P_1}{P_2}=\\frac{a_1}{a_2}$;\n2) the lateral area of a regular pyramid is $S=p\\cdot l$, where $p$ is the semiperimeter of the base and $l$ is the lateral edge;\n3) the inradius of a regular $n$-gon with side $a$ is $r=\\frac{a}{2\\tan\\frac{360^\\circ}{n}}$.',
      ),
      tf('100'),
      [tf('110'), tf('101'), tf('111')],
      [
        T(
          "1) O'xshash ko'pburchaklarda har bir tomon $k$ marta o'zgaradi, demak perimetr ham $k$ marta o'zgaradi. To'g'ri.",
          '1) В подобных многоугольниках каждая сторона изменяется в $k$ раз, значит, и периметр — в $k$ раз. Верно.',
          '1) In similar polygons every side changes by the factor $k$, so the perimeter does too. True.',
        ),
        T(
          "2) Yon yoqning yuzi $\\frac{1}{2}ah$, bunda $h$ — apofema. $S=p\\cdot h$ bo'ladi, yon qirra apofemadan uzun. Noto'g'ri.",
          '2) Площадь боковой грани $\\frac{1}{2}ah$, где $h$ — апофема. Поэтому $S=p\\cdot h$, а боковое ребро длиннее апофемы. Неверно.',
          '2) The area of a lateral face is $\\frac{1}{2}ah$, where $h$ is the slant height of the face. So $S=p\\cdot h$, and the lateral edge is longer than $h$. False.',
        ),
        T(
          "3) Markazdan tomonga tushirilgan perpendikulyar va radius orasidagi burchak $\\frac{180^\\circ}{n}$, demak $r=\\frac{a}{2\\tan\\frac{180^\\circ}{n}}$. Noto'g'ri.",
          '3) Угол между перпендикуляром из центра к стороне и радиусом равен $\\frac{180^\\circ}{n}$, поэтому $r=\\frac{a}{2\\tan\\frac{180^\\circ}{n}}$. Неверно.',
          '3) The angle between the perpendicular from the centre to a side and the radius is $\\frac{180^\\circ}{n}$, so $r=\\frac{a}{2\\tan\\frac{180^\\circ}{n}}$. False.',
        ),
      ],
      H(
        T(
          "Formuladagi har bir belgi nimani bildirishiga e'tibor bering.",
          'Обратите внимание, что означает каждая буква в формуле.',
          'Pay attention to what each letter in the formulas means.',
        ),
        T(
          "3-formulani kvadratda ($n=4$, $r=\\frac{a}{2}$) sinab ko'ring.",
          'Проверьте формулу 3 на квадрате ($n=4$, $r=\\frac{a}{2}$).',
          'Test formula 3 on a square ($n=4$, $r=\\frac{a}{2}$).',
        ),
        T(
          'Muntazam piramida: yon sirt = yarim perimetr × apofema; $n$ burchak: $r=\\frac{a}{2\\tan(180^\\circ:n)}$.',
          'Правильная пирамида: боковая поверхность = полупериметр × апофема; $n$-угольник: $r=\\frac{a}{2\\tan(180^\\circ:n)}$.',
          'Regular pyramid: lateral area = semiperimeter × slant height of a face; $n$-gon: $r=\\frac{a}{2\\tan(180^\\circ:n)}$.',
        ),
      ),
    ),
  ),
  past(
    14,
    'att-integral',
    4,
    mcn(
      T(
        "Chizmada $[-2; 2]$ kesmada $y=f(x)$ grafigi va $Ox$ o'qi bilan chegaralangan sohalar yuzlari belgilangan: $S_1=6$, $S_3=5$, $S_4=1$. $\\int_0^2 x\\cdot f(x^2-2)dx=9$ bo'lsa, $S_2$ ni toping.",
        'На рисунке обозначены площади областей между графиком $y=f(x)$ и осью $Ox$ на отрезке $[-2; 2]$: $S_1=6$, $S_3=5$, $S_4=1$. Найдите $S_2$, если $\\int_0^2 x\\cdot f(x^2-2)dx=9$.',
        'The figure shows the areas of the regions between the graph of $y=f(x)$ and the $x$-axis on $[-2, 2]$: $S_1=6$, $S_3=5$, $S_4=1$. If $\\int_0^2 x\\cdot f(x^2-2)dx=9$, find $S_2$.',
      ),
      8,
      [6, 10, 7],
      [
        T(
          '$t=x^2-2$, $dt=2x\\,dx$; $x=0$ da $t=-2$, $x=2$ da $t=2$: $\\int_0^2 x f(x^2-2)dx=\\frac{1}{2}\\int_{-2}^{2}f(t)dt$.',
          '$t=x^2-2$, $dt=2x\\,dx$; при $x=0$ $t=-2$, при $x=2$ $t=2$: $\\int_0^2 x f(x^2-2)dx=\\frac{1}{2}\\int_{-2}^{2}f(t)dt$.',
          '$t=x^2-2$, $dt=2x\\,dx$; $x=0$ gives $t=-2$ and $x=2$ gives $t=2$: $\\int_0^2 x f(x^2-2)dx=\\frac{1}{2}\\int_{-2}^{2}f(t)dt$.',
        ),
        S('$\\int_{-2}^{2}f(t)dt=2\\cdot 9=18$'),
        T(
          '$Ox$ dan yuqoridagi yuzlar musbat, pastdagisi manfiy ishora bilan kiradi: $S_1+S_2+S_3-S_4=18$.',
          'Площади выше $Ox$ входят со знаком плюс, ниже — со знаком минус: $S_1+S_2+S_3-S_4=18$.',
          'Areas above the axis enter with a plus sign and the one below with a minus sign: $S_1+S_2+S_3-S_4=18$.',
        ),
        S('$6+S_2+5-1=18,\\quad S_2=8$'),
      ],
      H(
        T(
          "Integralda $x^2-2$ ni yangi o'zgaruvchi bilan almashtiring.",
          'Замените в интеграле $x^2-2$ новой переменной.',
          'Replace $x^2-2$ in the integral by a new variable.',
        ),
        T(
          "$Ox$ o'qidan pastdagi soha integralga qanday ishora bilan kiradi?",
          'С каким знаком входит в интеграл область ниже оси $Ox$?',
          'With what sign does the region below the axis enter the integral?',
        ),
        S('$\\frac{1}{2}(S_1+S_2+S_3-S_4)=9$'),
      ),
      'solve(Eq(Rational(1,2)*(6+s+5-1),9),s)[0]',
    ),
    {
      figure: fig(
        "y = f(x) grafigi −2 dan 2 gacha: S₁, S₂, S₃ sohalar o'qdan yuqorida, S₄ soha 1 va 2 orasida pastda",
        'График y = f(x) от −2 до 2: области S₁, S₂, S₃ выше оси, S₄ — ниже оси между 1 и 2',
        'Graph y = f(x) from −2 to 2: regions S₁, S₂, S₃ above the axis and S₄ below it between 1 and 2',
        [
          {
            t: 'curve',
            p: gr((x) => 0.45 * (x ** 3 - x ** 2 - 4 * x + 4), -2, 2, 40),
            shade: true,
          },
          { t: 'axes', x: [-2.6, 2.8], y: [-1, 3.6] },
          { t: 'curve', p: gr((x) => 0.45 * (x ** 3 - x ** 2 - 4 * x + 4), -2, 2, 40) },
          sg([-1, 0], [-1, 2.7], { dash: true }),
          tx(-2, 0, '−2', 's'),
          tx(1, 0, '1', 'sw'),
          tx(2, 0, '2', 'se'),
          tx(-1.35, 0.85, 'S₁'),
          tx(-0.5, 1.1, 'S₂'),
          tx(0.35, 0.6, 'S₃'),
          tx(1.55, -0.45, 'S₄', 's'),
          tx(0.1, 2.4, 'y = f(x)', 'ne'),
        ],
        300,
      ),
    },
  ),
  past(
    15,
    'att-integral',
    3,
    mc(
      T(
        "$y'=2\\sqrt{y}$ differensial tenglamaning $y(1)=4$ boshlang'ich shartni qanoatlantiruvchi yechimini toping ($x\\ge -1$).",
        "Найдите решение дифференциального уравнения $y'=2\\sqrt{y}$, удовлетворяющее условию $y(1)=4$ ($x\\ge -1$).",
        "Find the solution of the differential equation $y'=2\\sqrt{y}$ that satisfies $y(1)=4$ ($x\\ge -1$).",
      ),
      '$y=(x+1)^2$',
      ['$y=4x^2$', '$y=(x+3)^2$', '$y=x^2+3$'],
      [
        T(
          "O'zgaruvchilarni ajratamiz: $\\frac{dy}{2\\sqrt{y}}=dx$.",
          'Разделяем переменные: $\\frac{dy}{2\\sqrt{y}}=dx$.',
          'Separate the variables: $\\frac{dy}{2\\sqrt{y}}=dx$.',
        ),
        T(
          'Integrallaymiz: $\\sqrt{y}=x+C$.',
          'Интегрируем: $\\sqrt{y}=x+C$.',
          'Integrate: $\\sqrt{y}=x+C$.',
        ),
        T(
          'Shartdan: $\\sqrt{4}=1+C$, $C=1$. Demak $y=(x+1)^2$.',
          'Из условия: $\\sqrt{4}=1+C$, $C=1$. Значит, $y=(x+1)^2$.',
          'From the condition $\\sqrt{4}=1+C$, so $C=1$ and $y=(x+1)^2$.',
        ),
        T(
          "Tekshirish: $y'=2(x+1)=2\\sqrt{y}$ ($x\\ge -1$).",
          "Проверка: $y'=2(x+1)=2\\sqrt{y}$ ($x\\ge -1$).",
          "Check: $y'=2(x+1)=2\\sqrt{y}$ for $x\\ge -1$.",
        ),
      ],
      H(
        T(
          "$y$ li ifodalarni bir tomonga, $x$ li ifodalarni ikkinchi tomonga o'tkazing.",
          'Соберите всё с $y$ в одной части, с $x$ — в другой.',
          'Collect everything with $y$ on one side and with $x$ on the other.',
        ),
        T(
          "$(\\sqrt{y})'=\\frac{1}{2\\sqrt{y}}$ ekanidan foydalaning.",
          "Используйте $(\\sqrt{y})'=\\frac{1}{2\\sqrt{y}}$.",
          "Use $(\\sqrt{y})'=\\frac{1}{2\\sqrt{y}}$.",
        ),
        S('$\\sqrt{y}=x+C,\\quad\\sqrt{4}=1+C$'),
      ),
      // value of the solution at x = 2
      '((x+[c for c in solve((1+c)**2-4,c) if 1+c>0][0])**2).subs(x,2)',
      '9',
    ),
  ),
  past(
    16,
    'att-numbers',
    3,
    mcn(
      T(
        '$x$ va $y$ natural sonlar uchun $x+y=150$ va $\\gcd(x; y)=30$. $xy$ ning eng katta qiymatini toping.',
        'Для натуральных чисел $x$ и $y$ верно $x+y=150$ и $\\gcd(x; y)=30$. Найдите наибольшее значение $xy$.',
        'Natural numbers $x$ and $y$ satisfy $x+y=150$ and $\\gcd(x, y)=30$. Find the greatest value of $xy$.',
      ),
      5400,
      [3600, 5625, 4500],
      [
        T(
          "$x=30m$, $y=30n$, bunda $m$ va $n$ o'zaro tub. $30(m+n)=150$, $m+n=5$.",
          '$x=30m$, $y=30n$, где $m$ и $n$ взаимно просты. $30(m+n)=150$, $m+n=5$.',
          '$x=30m$, $y=30n$ with $m$, $n$ coprime. $30(m+n)=150$, so $m+n=5$.',
        ),
        T(
          'Juftliklar: $(1; 4)$ — $xy=30\\cdot 120=3600$; $(2; 3)$ — $xy=60\\cdot 90=5400$.',
          'Пары: $(1; 4)$ — $xy=30\\cdot 120=3600$; $(2; 3)$ — $xy=60\\cdot 90=5400$.',
          'The pairs are $(1, 4)$ with $xy=30\\cdot 120=3600$ and $(2, 3)$ with $xy=60\\cdot 90=5400$.',
        ),
        T(
          'Eng katta qiymat $5400$.',
          'Наибольшее значение $5400$.',
          'The greatest value is $5400$.',
        ),
      ],
      H(
        T(
          "Ikkala son ham $30$ ga bo'linadi: ularni $30m$ va $30n$ deb yozing.",
          'Оба числа делятся на $30$: запишите их как $30m$ и $30n$.',
          'Both numbers are divisible by $30$: write them as $30m$ and $30n$.',
        ),
        T(
          "$m+n$ ni toping va o'zaro tub juftliklarni ko'rib chiqing.",
          'Найдите $m+n$ и переберите взаимно простые пары.',
          'Find $m+n$ and go through the coprime pairs.',
        ),
        S('$xy=900mn,\\quad m+n=5$'),
      ),
      `max([x*(150-x) for x in ${pyRange(1, 75)} if Integer(x).gcd(150-x)==30])`,
    ),
  ),
  past(
    17,
    'att-polyhedra',
    4,
    mcn(
      T(
        "Muntazam uchburchakli piramidaga konus ichki chizilgan: konus asosi piramida asosiga ichki chizilgan doira, uchi piramida uchi bilan ustma-ust. Konus asosining radiusi $3$, o'q kesimining uchidagi burchagi $60^\\circ$. Piramida hajmini toping.",
        'В правильную треугольную пирамиду вписан конус: его основание — круг, вписанный в основание пирамиды, а вершина совпадает с вершиной пирамиды. Радиус основания конуса $3$, угол при вершине осевого сечения $60^\\circ$. Найдите объём пирамиды.',
        'A cone is inscribed in a regular triangular pyramid: its base is the circle inscribed in the base of the pyramid and the vertices coincide. The base radius of the cone is $3$ and the apex angle of its axial section is $60^\\circ$. Find the volume of the pyramid.',
      ),
      81,
      [27, 243, 54],
      [
        T(
          "Konusning o'q kesimi — burchagi $60^\\circ$ bo'lgan teng yonli uchburchak, yarim burchagi $30^\\circ$: $H=3\\cot 30^\\circ=3\\sqrt{3}$.",
          'Осевое сечение конуса — равнобедренный треугольник с углом $60^\\circ$, половина угла $30^\\circ$: $H=3\\cot 30^\\circ=3\\sqrt{3}$.',
          'The axial section of the cone is an isosceles triangle with apex angle $60^\\circ$, half of it is $30^\\circ$: $H=3\\cot 30^\\circ=3\\sqrt{3}$.',
        ),
        T(
          "Asos — ichki chizilgan aylana radiusi $r=\\frac{a\\sqrt{3}}{6}=3$ bo'lgan muntazam uchburchak: $a=6\\sqrt{3}$.",
          'Основание — правильный треугольник, радиус вписанной окружности которого $r=\\frac{a\\sqrt{3}}{6}=3$: $a=6\\sqrt{3}$.',
          'The base is an equilateral triangle with inradius $r=\\frac{a\\sqrt{3}}{6}=3$, so $a=6\\sqrt{3}$.',
        ),
        S('$S=\\frac{a^2\\sqrt{3}}{4}=\\frac{108\\sqrt{3}}{4}=27\\sqrt{3}$'),
        S('$V=\\frac{1}{3}SH=\\frac{1}{3}\\cdot 27\\sqrt{3}\\cdot 3\\sqrt{3}=81$'),
      ],
      H(
        T(
          'Piramida va konusning balandligi umumiy.',
          'Высота у пирамиды и конуса общая.',
          'The pyramid and the cone have the same height.',
        ),
        T(
          'Muntazam uchburchak tomonini ichki chizilgan aylana radiusi orqali toping: $r=\\frac{a\\sqrt{3}}{6}$.',
          'Найдите сторону правильного треугольника через радиус вписанной окружности: $r=\\frac{a\\sqrt{3}}{6}$.',
          'Find the side of the equilateral triangle from its inradius: $r=\\frac{a\\sqrt{3}}{6}$.',
        ),
        S(
          '$V=\\frac{1}{3}\\cdot\\frac{a^2\\sqrt{3}}{4}\\cdot H,\\quad a=6\\sqrt{3},\\ H=3\\cot 30^\\circ$',
        ),
      ),
      // base area = r * semiperimeter = 3*sqrt(3)*r^2
      '3*sqrt(3)*3**2*(3/tan(pi/6))/3',
    ),
    {
      figure: fig(
        'Uchburchakli piramida va unga ichki chizilgan konus: radius 3, uchidagi burchak 60°',
        'Треугольная пирамида и вписанный в неё конус: радиус 3, угол при вершине 60°',
        'Triangular pyramid with an inscribed cone: radius 3, apex angle 60°',
        [
          sg([-5.796, 0.621], [4.243, 1.697], { dash: true }),
          sg([-5.796, 0.621], [1.553, -2.318]),
          sg([1.553, -2.318], [4.243, 1.697]),
          sg([0, 5.196], [-5.796, 0.621]),
          sg([0, 5.196], [1.553, -2.318]),
          sg([0, 5.196], [4.243, 1.697]),
          { t: 'arc', c: [0, 0], rx: 3, ry: 1.2, dash: true },
          sg([0, 5.196], [-3, 0], { dash: true }),
          sg([0, 5.196], [3, 0], { dash: true }),
          sg([0, 0], [-3, 0], { dash: true }),
          { t: 'dot', at: [0, 0] },
          { t: 'angle', v: [0, 5.196], a: [-3, 0], b: [3, 0] },
          tx(-1.5, 0, '3', 'n'),
          tx(0.6, 5.3, '60°', 'e'),
        ],
        270,
      ),
    },
  ),
  past(
    18,
    'att-integral',
    4,
    mc(
      T(
        "$2x\\sqrt{1-y^2}=y'(x^2+1)$ differensial tenglamaning umumiy yechimini toping ($|y|<1$).",
        "Найдите общее решение дифференциального уравнения $2x\\sqrt{1-y^2}=y'(x^2+1)$ ($|y|<1$).",
        "Find the general solution of the differential equation $2x\\sqrt{1-y^2}=y'(x^2+1)$ ($|y|<1$).",
      ),
      '$y=\\sin(\\ln(x^2+1)+C)$',
      ['$y=\\ln(\\sin(x^2+1))+C$', '$y=\\sin(x^2+1)+C$', '$y=\\arcsin(\\ln(x^2+1)+C)$'],
      [
        T(
          "O'zgaruvchilarni ajratamiz: $\\frac{dy}{\\sqrt{1-y^2}}=\\frac{2x\\,dx}{x^2+1}$.",
          'Разделяем переменные: $\\frac{dy}{\\sqrt{1-y^2}}=\\frac{2x\\,dx}{x^2+1}$.',
          'Separate the variables: $\\frac{dy}{\\sqrt{1-y^2}}=\\frac{2x\\,dx}{x^2+1}$.',
        ),
        T(
          "Chap tomon integrali $\\arcsin y$. O'ngda surat maxrajning hosilasi: $\\ln(x^2+1)$.",
          'Интеграл левой части $\\arcsin y$. Справа числитель — производная знаменателя: $\\ln(x^2+1)$.',
          'The left side integrates to $\\arcsin y$. On the right the numerator is the derivative of the denominator: $\\ln(x^2+1)$.',
        ),
        S('$\\arcsin y=\\ln(x^2+1)+C$'),
        S('$y=\\sin(\\ln(x^2+1)+C)$'),
      ],
      H(
        T(
          "$y'=\\frac{dy}{dx}$ deb yozib, o'zgaruvchilarni ajrating.",
          "Запишите $y'=\\frac{dy}{dx}$ и разделите переменные.",
          "Write $y'=\\frac{dy}{dx}$ and separate the variables.",
        ),
        T(
          "$\\int\\frac{dy}{\\sqrt{1-y^2}}$ — jadval integrali; $\\int\\frac{u'}{u}dx=\\ln|u|+C$.",
          "$\\int\\frac{dy}{\\sqrt{1-y^2}}$ — табличный интеграл; $\\int\\frac{u'}{u}dx=\\ln|u|+C$.",
          "$\\int\\frac{dy}{\\sqrt{1-y^2}}$ is a standard integral; $\\int\\frac{u'}{u}dx=\\ln|u|+C$.",
        ),
        S('$\\arcsin y=\\ln(x^2+1)+C$'),
      ),
      // C = 0, x = 1: both sides of the equation
      'sin(log(x**2+1)).diff(x).subs(x,1)*(1+1)',
      '2*sqrt(1-sin(log(2))**2)',
    ),
  ),
  past(
    19,
    'att-circles',
    4,
    mcn(
      T(
        "To'g'ri burchakli trapetsiyaga aylana ichki chizilgan. Aylana asoslarga perpendikulyar yon tomonga uning uchidan $15$ masofada, katta asosga esa o'tkir burchak uchidan $25$ masofada urinadi. Trapetsiyaning yuzini toping.",
        'В прямоугольную трапецию вписана окружность. Она касается боковой стороны, перпендикулярной основаниям, на расстоянии $15$ от её конца, а большего основания — на расстоянии $25$ от вершины острого угла. Найдите площадь трапеции.',
        'A circle is inscribed in a right trapezoid. It touches the leg perpendicular to the bases at distance $15$ from its endpoint and the longer base at distance $25$ from the vertex of the acute angle. Find the area of the trapezoid.',
      ),
      960,
      [900, 1200, 480],
      [
        T(
          "To'g'ri burchak uchidan urinish nuqtasigacha masofa radiusga teng, demak $r=15$ va balandlik $h=2r=30$.",
          'Расстояние от вершины прямого угла до точки касания равно радиусу, значит, $r=15$, высота $h=2r=30$.',
          'The distance from the vertex of a right angle to the point of tangency equals the radius, so $r=15$ and the height is $h=2r=30$.',
        ),
        T(
          "Og'ma yon tomonning uchlaridan markazga o'tkazilgan kesmalar perpendikulyar (bissektrisalar), $r$ — to'g'ri burchak uchidan tushirilgan balandlik: $r^2=25e$, $e=\\frac{225}{25}=9$.",
          'Отрезки из концов наклонной стороны к центру перпендикулярны (биссектрисы), $r$ — высота из прямого угла: $r^2=25e$, $e=\\frac{225}{25}=9$.',
          'The segments from the ends of the slanted leg to the centre are perpendicular (bisectors), and $r$ is the altitude to the hypotenuse: $r^2=25e$, $e=\\frac{225}{25}=9$.',
        ),
        T(
          'Asoslar: $15+25=40$ va $15+9=24$.',
          'Основания: $15+25=40$ и $15+9=24$.',
          'The bases are $15+25=40$ and $15+9=24$.',
        ),
        S('$S=\\frac{40+24}{2}\\cdot 30=960$'),
      ],
      H(
        T(
          "Bir nuqtadan aylanaga o'tkazilgan urinma kesmalari teng. To'g'ri burchak yonidagi kesma nimaga teng?",
          'Отрезки касательных из одной точки равны. Чему равен отрезок у прямого угла?',
          'Tangent segments from one point are equal. What is the segment at a right angle equal to?',
        ),
        T(
          "Og'ma yon tomon urinish nuqtasida $25$ va $e$ kesmalarga bo'linadi, $r^2=25e$.",
          'Наклонная сторона делится точкой касания на отрезки $25$ и $e$, $r^2=25e$.',
          'The point of tangency splits the slanted leg into segments $25$ and $e$ with $r^2=25e$.',
        ),
        S('$S=\\frac{(r+25)+(r+e)}{2}\\cdot 2r$'),
      ),
      // slanted leg: (25+e)^2 = 30^2 + (25-e)^2
      '(lambda e: (15+25+15+e)/2*30)(solve(Eq((25+e)**2,900+(25-e)**2),e)[0])',
    ),
    {
      figure: fig(
        "To'g'ri burchakli trapetsiyaga ichki chizilgan aylana, urinish nuqtalari belgilangan, 15 va 25 kesmalar",
        'Окружность, вписанная в прямоугольную трапецию; отмечены точки касания и отрезки 15 и 25',
        'Circle inscribed in a right trapezoid; the points of tangency and the segments 15 and 25 are marked',
        [
          {
            t: 'poly',
            p: [
              [0, 0],
              [40, 0],
              [24, 30],
              [0, 30],
            ],
          },
          { t: 'circle', c: [15, 15], r: 15 },
          { t: 'dot', at: [0, 15] },
          { t: 'dot', at: [15, 0] },
          { t: 'dot', at: [15, 30] },
          { t: 'dot', at: [28.235, 22.059] },
          { t: 'right', v: [0, 0], a: [0, 30], b: [40, 0] },
          { t: 'right', v: [0, 30], a: [0, 0], b: [24, 30] },
          tx(0, 22.5, '15', 'w'),
          tx(27.5, 0, '25', 's'),
        ],
        250,
      ),
    },
  ),
];
