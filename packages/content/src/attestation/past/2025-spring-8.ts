/** Attestation, spring 2025: questions 141–159. */
import type { FigureItem, Pt } from '../../figure';
import { H, S, T, mcf, mcn, opt, pyRange } from '../../programs/bank-kit';
import { mc } from '../../school/kit';
import { past, type PastItem } from './types';

type Side = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';
const seg = (a: Pt, b: Pt, o: { dash?: boolean; arrow?: boolean; bold?: boolean } = {}) =>
  ({ t: 'seg', a, b, ...o }) satisfies FigureItem;
const txt = (at: Pt, s: string, pos?: Side) =>
  ({ t: 'text', at, s, ...(pos ? { pos } : {}) }) satisfies FigureItem;
const poly = (p: Pt[], shade = false) =>
  ({ t: 'poly', p, ...(shade ? { shade } : {}) }) satisfies FigureItem;
/** Regular octagon ABCDEFGH, A at 112.5°, clockwise. */
const OCT = [0, 1, 2, 3, 4, 5, 6, 7].map((i): Pt => {
  const t = ((112.5 - 45 * i) * Math.PI) / 180;
  return [3 * Math.cos(t), 3 * Math.sin(t)];
});
const OCT_POS: Side[] = ['n', 'n', 'e', 'e', 's', 's', 'w', 'w'];
const tf = (a: boolean, b: boolean, c: boolean) => {
  const w = (l: 0 | 1 | 2) =>
    [a, b, c]
      .map(
        (v, i) =>
          `${i + 1} — ${
            [
              ["to'g'ri", 'верно', 'true'],
              ["noto'g'ri", 'неверно', 'false'],
            ][v ? 0 : 1]![l]
          }`,
      )
      .join(', ');
  return opt(w(0), w(1), w(2));
};

export const spring2025h: PastItem[] = [
  past(
    141,
    'att-vectors',
    3,
    mc(
      T(
        '$ABCDEFGH$ — muntazam sakkizburchak, $\\vec{AH}=\\vec x$, $\\vec{AE}=\\vec y$. $\\vec{DC}+\\vec{CB}+\\vec{BA}$ vektorni $\\vec x$ va $\\vec y$ orqali ifodalang.',
        '$ABCDEFGH$ — правильный восьмиугольник, $\\vec{AH}=\\vec x$, $\\vec{AE}=\\vec y$. Выразите вектор $\\vec{DC}+\\vec{CB}+\\vec{BA}$ через $\\vec x$ и $\\vec y$.',
        '$ABCDEFGH$ is a regular octagon, $\\vec{AH}=\\vec x$, $\\vec{AE}=\\vec y$. Express $\\vec{DC}+\\vec{CB}+\\vec{BA}$ through $\\vec x$ and $\\vec y$.',
      ),
      '$\\vec x-\\vec y$',
      ['$\\vec x+\\vec y$', '$\\vec y-\\vec x$', '$-\\vec x-\\vec y$'],
      [
        S('$\\vec{DC}+\\vec{CB}+\\vec{BA}=\\vec{DA}$'),
        T(
          "$AE$ va $DH$ — qarama-qarshi uchlarni tutashtiruvchi eng katta diagonallar; ular teng va markazda teng ikkiga bo'linadi. Demak $ADEH$ — to'g'ri to'rtburchak.",
          '$AE$ и $DH$ — наибольшие диагонали, соединяющие противоположные вершины; они равны и делятся центром пополам. Значит, $ADEH$ — прямоугольник.',
          '$AE$ and $DH$ are the longest diagonals joining opposite vertices; they are equal and bisect each other at the centre. So $ADEH$ is a rectangle.',
        ),
        T(
          "To'g'ri to'rtburchakda $\\vec{DA}=\\vec{EH}$.",
          'В прямоугольнике $\\vec{DA}=\\vec{EH}$.',
          'In the rectangle $\\vec{DA}=\\vec{EH}$.',
        ),
        S('$\\vec{EH}=\\vec{AH}-\\vec{AE}=\\vec x-\\vec y$'),
      ],
      H(
        T(
          "Ketma-ket vektorlarni qo'shing: yig'indi qaysi nuqtadan qaysi nuqtaga boradi?",
          'Сложите последовательные векторы: откуда и куда идёт сумма?',
          'Add the consecutive vectors: from which point to which does the sum go?',
        ),
        T(
          "$A$, $D$, $E$, $H$ nuqtalar to'g'ri to'rtburchak hosil qiladi. $\\vec{DA}$ ga teng vektorni toping.",
          'Точки $A$, $D$, $E$, $H$ образуют прямоугольник. Найдите вектор, равный $\\vec{DA}$.',
          'The points $A$, $D$, $E$, $H$ form a rectangle. Find a vector equal to $\\vec{DA}$.',
        ),
        S('$\\vec{DA}=\\vec{EH}=\\vec{AH}-\\vec{AE}$'),
      ),
      // first coordinates (vertices at 0°, 45°, …): DA − (x − y) = 0, plus the same for the second coordinate
      'Abs((1-cos(3*pi/4))-((cos(7*pi/4)-1)-(cos(pi)-1)))+Abs((0-sin(3*pi/4))-(sin(7*pi/4)-sin(pi)))',
      '0',
    ),
    {
      figure: {
        alt: {
          uz: 'ABCDEFGH muntazam sakkizburchak, A uchidan chiqqan AH = x va AE = y vektorlar',
          ru: 'Правильный восьмиугольник ABCDEFGH с векторами AH = x и AE = y из вершины A',
          en: 'Regular octagon ABCDEFGH with vectors AH = x and AE = y drawn from A',
        },
        items: [
          poly(OCT),
          seg(OCT[0]!, OCT[7]!, { arrow: true, bold: true }),
          seg(OCT[0]!, OCT[4]!, { arrow: true, bold: true }),
          ...OCT.map((p, i) => txt(p, 'ABCDEFGH'[i]!, OCT_POS[i])),
          txt([(OCT[0]![0] + OCT[7]![0]) / 2, (OCT[0]![1] + OCT[7]![1]) / 2], 'x', 'nw'),
          txt([0, 0], 'y', 'ne'),
        ],
      },
    },
  ),
  past(
    142,
    'att-triangles',
    3,
    mcf(
      T(
        "To'g'ri burchakli uchburchakning bir kateti $13$ ga teng. Medianalar kesishgan nuqtadan ikkinchi katetgacha bo'lgan masofani toping.",
        'Один катет прямоугольного треугольника равен $13$. Найдите расстояние от точки пересечения медиан до другого катета.',
        'One leg of a right triangle is $13$. Find the distance from the intersection point of the medians to the other leg.',
      ),
      [13, 3],
      [
        [13, 2],
        [5, 1],
        [10, 1],
      ],
      [
        T(
          "To'g'ri burchak uchi $C(0;0)$, $CA=13$: $A(13;0)$, $B(0;b)$.",
          'Вершина прямого угла $C(0;0)$, $CA=13$: $A(13;0)$, $B(0;b)$.',
          'Put the right angle at $C(0,0)$ with $CA=13$: $A(13,0)$, $B(0,b)$.',
        ),
        T(
          "Medianalar kesishgan nuqta koordinatalari uchlar koordinatalarining o'rta arifmetigi: $G\\left(\\frac{0+13+0}{3};\\frac{0+0+b}{3}\\right)$.",
          'Координаты точки пересечения медиан — средние арифметические координат вершин: $G\\left(\\frac{0+13+0}{3};\\frac{0+0+b}{3}\\right)$.',
          'The coordinates of the centroid are the means of the coordinates of the vertices: $G\\left(\\frac{0+13+0}{3},\\frac{0+0+b}{3}\\right)$.',
        ),
        T(
          "Ikkinchi katet $CB$ — $Oy$ o'qida. $G$ dan unga masofa $G$ ning absissasi: $\\frac{13}{3}$.",
          'Второй катет $CB$ лежит на оси $Oy$. Расстояние от $G$ до него равно абсциссе $G$: $\\frac{13}{3}$.',
          'The other leg $CB$ lies on the $y$-axis. The distance from $G$ to it is the abscissa of $G$: $\\frac{13}{3}$.',
        ),
      ],
      H(
        T(
          "Uchburchakni koordinatalar tekisligiga joylashtiring: katetlar o'qlarda yotsin.",
          'Поместите треугольник в систему координат так, чтобы катеты лежали на осях.',
          'Place the triangle so that its legs lie on the coordinate axes.',
        ),
        T(
          "Medianalar kesishgan nuqta medianani uchidan boshlab $2:1$ nisbatda bo'ladi.",
          'Точка пересечения медиан делит медиану в отношении $2:1$, считая от вершины.',
          'The centroid divides each median in the ratio $2:1$ from the vertex.',
        ),
        T(
          'Masofa $13$ uzunlikdagi katetning uchdan bir qismi.',
          'Расстояние равно трети катета длины $13$.',
          'The distance is one third of the leg of length $13$.',
        ),
      ),
      // intersection of the medians from A(13;0) and B(0;6)
      '(lambda s: s[x])(solve([Eq(y,-3*(x-13)/13),Eq(y,6-6*x*2/13)],[x,y]))',
    ),
    {
      figure: {
        alt: {
          uz: "To'g'ri burchakli ABC uchburchak, AC = 13, medianalar G nuqtada kesishadi, G dan BC gacha perpendikulyar",
          ru: 'Прямоугольный треугольник ABC, AC = 13, медианы пересекаются в точке G, перпендикуляр из G на BC',
          en: 'Right triangle ABC with AC = 13; the medians meet at G; the perpendicular from G to BC',
        },
        items: [
          poly([
            [0, 0],
            [13, 0],
            [0, 9],
          ]),
          seg([13, 0], [0, 4.5]),
          seg([0, 9], [6.5, 0]),
          seg([0, 0], [6.5, 4.5]),
          seg([4.333, 3], [0, 3], { dash: true, bold: true }),
          { t: 'right', v: [0, 0], a: [13, 0], b: [0, 9] },
          { t: 'dot', at: [4.333, 3] },
          txt([0, 0], 'C', 'sw'),
          txt([13, 0], 'A', 'se'),
          txt([0, 9], 'B', 'n'),
          txt([4.333, 3], 'G', 'ne'),
          txt([6.5, 0], '13', 's'),
          txt([0, 3], '?', 'w'),
        ],
      },
    },
  ),
  past(
    143,
    'att-word-problems',
    4,
    mcn(
      T(
        "Ikki piyoda $20$ km masofaga birga yo'lga chiqdi. Birinchisi manzilga ikkinchisidan $2{,}5$ soat avval yetdi. Birinchi piyoda tezligini $2$ km/soat ga kamaytirsa, uning tezligi ikkinchisinikidan $1{,}5$ marta katta bo'ladi. Birinchi piyodaning tezligini (km/soat) toping.",
        'Два пешехода одновременно вышли в пункт на расстоянии $20$ км. Первый пришёл на $2{,}5$ часа раньше второго. Если первый уменьшит скорость на $2$ км/ч, она будет в $1{,}5$ раза больше скорости второго. Найдите скорость первого пешехода (км/ч).',
        'Two walkers set out together to a place $20$ km away. The first arrived $2.5$ hours before the second. If the first walked $2$ km/h slower, that speed would be $1.5$ times the speed of the second. Find the speed of the first walker (km/h).',
      ),
      8,
      [5, 6, 7],
      [
        T(
          "Ikkinchi piyodaning tezligi $u$ bo'lsin, birinchisiniki $1{,}5u+2$.",
          'Пусть скорость второго $u$, тогда скорость первого $1{,}5u+2$.',
          'Let the second walk at $u$; then the first walks at $1.5u+2$.',
        ),
        T(
          "Vaqtlar farqi: $\\frac{20}{u}-\\frac{20}{1{,}5u+2}=2{,}5$. Ikkala tomonni $2{,}5$ ga bo'lamiz: $\\frac{8}{u}-\\frac{8}{1{,}5u+2}=1$.",
          'Разность времён: $\\frac{20}{u}-\\frac{20}{1{,}5u+2}=2{,}5$. Разделим на $2{,}5$: $\\frac{8}{u}-\\frac{8}{1{,}5u+2}=1$.',
          'Difference of times: $\\frac{20}{u}-\\frac{20}{1.5u+2}=2.5$. Divide by $2.5$: $\\frac{8}{u}-\\frac{8}{1.5u+2}=1$.',
        ),
        T(
          '$8(0{,}5u+2)=u(1{,}5u+2)\\Rightarrow 1{,}5u^2-2u-16=0\\Rightarrow u=4$ (manfiy ildiz mos kelmaydi).',
          '$8(0{,}5u+2)=u(1{,}5u+2)\\Rightarrow 1{,}5u^2-2u-16=0\\Rightarrow u=4$ (отрицательный корень не подходит).',
          '$8(0.5u+2)=u(1.5u+2)\\Rightarrow 1.5u^2-2u-16=0\\Rightarrow u=4$ (the negative root is rejected).',
        ),
        T(
          'Birinchi piyoda: $1{,}5\\cdot 4+2=8$ km/soat. Tekshirish: $\\frac{20}{4}-\\frac{20}{8}=2{,}5$.',
          'Первый пешеход: $1{,}5\\cdot 4+2=8$ км/ч. Проверка: $\\frac{20}{4}-\\frac{20}{8}=2{,}5$.',
          'The first walker: $1.5\\cdot 4+2=8$ km/h. Check: $\\frac{20}{4}-\\frac{20}{8}=2.5$.',
        ),
      ],
      H(
        T(
          'Birinchi tezlikni ikkinchi tezlik orqali yozing.',
          'Выразите скорость первого через скорость второго.',
          'Express the first speed through the second.',
        ),
        T(
          'Ikki vaqtning farqi $2{,}5$ soat ekanidan tenglama tuzing.',
          'Составьте уравнение: разность времён равна $2{,}5$ часа.',
          'Write an equation: the times differ by $2.5$ hours.',
        ),
        T(
          '$\\frac{20}{u}-\\frac{20}{1{,}5u+2}=2{,}5$',
          '$\\frac{20}{u}-\\frac{20}{1{,}5u+2}=2{,}5$',
          '$\\frac{20}{u}-\\frac{20}{1.5u+2}=2.5$',
        ),
      ),
      '[s for s in solve(Eq(20/((x-2)*Rational(2,3))-20/x,Rational(5,2)),x) if s>2][0]',
    ),
  ),
  past(
    144,
    'att-numbers',
    3,
    mc(
      T(
        '$\\sqrt{17-4\\sqrt{9+4\\sqrt{5}}}$ ni hisoblang.',
        'Вычислите $\\sqrt{17-4\\sqrt{9+4\\sqrt{5}}}$.',
        'Compute $\\sqrt{17-4\\sqrt{9+4\\sqrt{5}}}$.',
      ),
      '$\\sqrt{5}-2$',
      ['$\\sqrt{5}+2$', '$2-\\sqrt{5}$', '$-\\sqrt{5}-2$'],
      [
        S(
          '$9+4\\sqrt{5}=5+2\\cdot 2\\sqrt{5}+4=\\left(\\sqrt{5}+2\\right)^2\\Rightarrow\\sqrt{9+4\\sqrt{5}}=\\sqrt{5}+2$',
        ),
        S('$17-4\\left(\\sqrt{5}+2\\right)=9-4\\sqrt{5}=\\left(\\sqrt{5}-2\\right)^2$'),
        T(
          '$\\sqrt{\\left(\\sqrt{5}-2\\right)^2}=\\left|\\sqrt{5}-2\\right|=\\sqrt{5}-2$, chunki $\\sqrt{5}>2$.',
          '$\\sqrt{\\left(\\sqrt{5}-2\\right)^2}=\\left|\\sqrt{5}-2\\right|=\\sqrt{5}-2$, так как $\\sqrt{5}>2$.',
          '$\\sqrt{\\left(\\sqrt{5}-2\\right)^2}=\\left|\\sqrt{5}-2\\right|=\\sqrt{5}-2$ because $\\sqrt{5}>2$.',
        ),
      ],
      H(
        T(
          "Ichki ildizdan boshlang: $9+4\\sqrt{5}$ to'la kvadrat.",
          'Начните с внутреннего корня: $9+4\\sqrt{5}$ — полный квадрат.',
          'Start with the inner root: $9+4\\sqrt{5}$ is a perfect square.',
        ),
        T(
          "$9\\pm 4\\sqrt{5}$ ni $(a\\pm b)^2$ ko'rinishida yozing va $\\sqrt{a^2}=|a|$ ni unutmang.",
          'Запишите $9\\pm 4\\sqrt{5}$ в виде $(a\\pm b)^2$ и помните, что $\\sqrt{a^2}=|a|$.',
          'Write $9\\pm 4\\sqrt{5}$ as $(a\\pm b)^2$ and remember $\\sqrt{a^2}=|a|$.',
        ),
        S('$17-4\\left(\\sqrt{5}+2\\right)=9-4\\sqrt{5}$'),
      ),
      'sqrt(17-4*sqrt(9+4*sqrt(5)))',
      'sqrt(5)-2',
    ),
  ),
  past(
    145,
    'att-quadrilaterals',
    3,
    mc(
      T(
        "Qaysi mulohazalar to'g'ri?\n1) Qarama-qarshi tomonlari yig'indilari teng bo'lgan har qanday to'rtburchakka tashqi aylana chizish mumkin.\n2) Tomonlari $a$, $b$, $c$ va perimetri $p$ bo'lgan uchburchakning yuzi $S=\\sqrt{p(p-a)(p-b)(p-c)}$.\n3) Qarama-qarshi burchaklari yig'indisi $180^\\circ$ bo'lgan to'rtburchakka tashqi aylana chizish mumkin.",
        'Какие утверждения верны?\n1) Около любого четырёхугольника, у которого суммы противоположных сторон равны, можно описать окружность.\n2) Площадь треугольника со сторонами $a$, $b$, $c$ и периметром $p$ равна $S=\\sqrt{p(p-a)(p-b)(p-c)}$.\n3) Около четырёхугольника, у которого сумма противоположных углов равна $180^\\circ$, можно описать окружность.',
        'Which statements are true?\n1) A circle can be circumscribed about any quadrilateral whose sums of opposite sides are equal.\n2) The area of a triangle with sides $a$, $b$, $c$ and perimeter $p$ is $S=\\sqrt{p(p-a)(p-b)(p-c)}$.\n3) A circle can be circumscribed about a quadrilateral whose opposite angles add up to $180^\\circ$.',
      ),
      opt('Faqat 3', 'Только 3', 'Only 3'),
      [
        opt('1, 2 va 3', '1, 2 и 3', '1, 2 and 3'),
        opt('2 va 3', '2 и 3', '2 and 3'),
        opt('Faqat 2', 'Только 2', 'Only 2'),
      ],
      [
        T(
          "1) Bu shart ichki aylana chizish mumkinligini bildiradi. Kvadrat bo'lmagan rombda tomonlar yig'indilari teng, lekin tashqi aylana yo'q — noto'g'ri.",
          '1) Это условие вписанной окружности. У ромба, не являющегося квадратом, суммы сторон равны, но описать окружность нельзя — неверно.',
          '1) This is the condition for an inscribed circle. A rhombus that is not a square has equal sums of sides but no circumscribed circle: false.',
        ),
        T(
          "2) Geron formulasida $p$ — perimetr emas, yarim perimetr: $p=\\frac{a+b+c}{2}$ — noto'g'ri.",
          '2) В формуле Герона $p$ — не периметр, а полупериметр: $p=\\frac{a+b+c}{2}$ — неверно.',
          "2) In Heron's formula $p$ is the semiperimeter, $p=\\frac{a+b+c}{2}$, not the perimeter: false.",
        ),
        T(
          "3) Bu tashqi aylana chizish mumkinligining zarur va yetarli sharti — to'g'ri. Javob: faqat 3.",
          '3) Это необходимое и достаточное условие существования описанной окружности — верно. Ответ: только 3.',
          '3) This is the necessary and sufficient condition for a circumscribed circle: true. The answer is: only 3.',
        ),
      ],
      H(
        T(
          'Ichki va tashqi chizilgan aylana shartlarini farqlang.',
          'Различайте условия вписанной и описанной окружностей.',
          'Tell apart the conditions for an inscribed and a circumscribed circle.',
        ),
        T(
          'Geron formulasidagi $p$ harfi nimani bildiradi?',
          'Что обозначает буква $p$ в формуле Герона?',
          "What does the letter $p$ mean in Heron's formula?",
        ),
        T(
          'Tashqi aylana — burchaklar sharti, ichki aylana — tomonlar sharti.',
          'Описанная окружность — условие на углы, вписанная — условие на стороны.',
          'A circumscribed circle needs a condition on angles, an inscribed one on sides.',
        ),
      ),
    ),
  ),
  past(
    146,
    'att-equations',
    2,
    mc(
      T(
        "Mulohazalarning to'g'ri yoki noto'g'riligini aniqlang ($a$, $b$, $c$, $d$ — haqiqiy sonlar, maxrajlar noldan farqli).\n1) $a>b$ va $c>0$ bo'lsa, $ac-bc>0$.\n2) $a>b$ va $c>d$ bo'lsa, $a+c>b+d$.\n3) $a>b$ bo'lsa, $\\frac{1}{a}>\\frac{1}{b}$.",
        'Определите, верны ли утверждения ($a$, $b$, $c$, $d$ — действительные числа, знаменатели не равны нулю).\n1) Если $a>b$ и $c>0$, то $ac-bc>0$.\n2) Если $a>b$ и $c>d$, то $a+c>b+d$.\n3) Если $a>b$, то $\\frac{1}{a}>\\frac{1}{b}$.',
        'Decide whether the statements are true ($a$, $b$, $c$, $d$ are real numbers, denominators are not zero).\n1) If $a>b$ and $c>0$, then $ac-bc>0$.\n2) If $a>b$ and $c>d$, then $a+c>b+d$.\n3) If $a>b$, then $\\frac{1}{a}>\\frac{1}{b}$.',
      ),
      tf(true, true, false),
      [tf(false, true, true), tf(true, false, false), tf(true, true, true)],
      [
        T(
          "1) $ac-bc=(a-b)c$. $a-b>0$ va $c>0$, ko'paytma musbat — to'g'ri.",
          '1) $ac-bc=(a-b)c$. $a-b>0$ и $c>0$, произведение положительно — верно.',
          '1) $ac-bc=(a-b)c$. Both $a-b>0$ and $c>0$, so the product is positive: true.',
        ),
        T(
          "2) $(a+c)-(b+d)=(a-b)+(c-d)>0$ — to'g'ri: bir xil ishorali tengsizliklarni hadma-had qo'shish mumkin.",
          '2) $(a+c)-(b+d)=(a-b)+(c-d)>0$ — верно: неравенства одного знака можно складывать почленно.',
          '2) $(a+c)-(b+d)=(a-b)+(c-d)>0$: true, inequalities of the same direction may be added.',
        ),
        T(
          "3) Kontrmisol: $a=2$, $b=1$: $2>1$, lekin $\\frac{1}{2}<1$ — noto'g'ri.",
          '3) Контрпример: $a=2$, $b=1$: $2>1$, но $\\frac{1}{2}<1$ — неверно.',
          '3) Counterexample: $a=2$, $b=1$: $2>1$ but $\\frac{1}{2}<1$: false.',
        ),
      ],
      H(
        T(
          'Har bir tengsizlikda ayirmaning ishorasini tekshiring.',
          'В каждом случае проверьте знак разности.',
          'In each case check the sign of the difference.',
        ),
        T(
          "Shubhali mulohazada aniq sonlarni qo'yib ko'ring.",
          'В сомнительном утверждении подставьте конкретные числа.',
          'Try concrete numbers in a doubtful statement.',
        ),
        T(
          'Musbat sonlarda kattasining teskarisi kichik.',
          'Для положительных чисел обратное к большему меньше.',
          'For positive numbers the larger one has the smaller reciprocal.',
        ),
      ),
    ),
  ),
  past(
    147,
    'att-word-problems',
    3,
    mcn(
      T(
        "Maktabda $1000$ ta o'quvchi bor. So'rovnomada shu kuni maktabga kelgan hamma o'quvchi to'rt nomzoddan bittasiga ovoz berdi. $1$-nomzodga ovoz berganlar $40\\%$. Qolganlarning $30\\%$ i $2$-nomzodga, $40\\%$ i $3$-nomzodga, qolgan $162$ ta o'quvchi $4$-nomzodga ovoz berdi. Shu kuni maktabga nechta o'quvchi kelmagan?",
        'В школе $1000$ учеников. В опросе каждый ученик, пришедший в этот день в школу, проголосовал за одного из четырёх кандидатов. За $1$-го кандидата проголосовали $40\\%$. Из остальных $30\\%$ выбрали $2$-го, $40\\%$ — $3$-го, а последние $162$ ученика — $4$-го кандидата. Сколько учеников не пришли в школу в этот день?',
        'A school has $1000$ students. In a poll every student present that day voted for one of four candidates. $40\\%$ voted for candidate $1$. Of the rest $30\\%$ chose candidate $2$, $40\\%$ candidate $3$, and the last $162$ students chose candidate $4$. How many students were absent that day?',
      ),
      100,
      [64, 72, 80],
      [
        T(
          "Kelgan o'quvchilar $x$ ta. $1$-nomzoddan keyin $60\\%$, ya'ni $0{,}6x$ qoladi.",
          'Пусть пришли $x$ учеников. После $1$-го кандидата остаётся $60\\%$, то есть $0{,}6x$.',
          'Let $x$ students be present. After candidate $1$ there remain $60\\%$, that is $0.6x$.',
        ),
        T(
          '$4$-nomzodga qolganlarning $100\\%-30\\%-40\\%=30\\%$ i ovoz berdi: $0{,}3\\cdot 0{,}6x=0{,}18x$.',
          'За $4$-го проголосовали $100\\%-30\\%-40\\%=30\\%$ остатка: $0{,}3\\cdot 0{,}6x=0{,}18x$.',
          'Candidate $4$ got $100\\%-30\\%-40\\%=30\\%$ of the rest: $0.3\\cdot 0.6x=0.18x$.',
        ),
        T(
          '$0{,}18x=162\\Rightarrow x=900$.',
          '$0{,}18x=162\\Rightarrow x=900$.',
          '$0.18x=162\\Rightarrow x=900$.',
        ),
        T(
          'Kelmaganlar: $1000-900=100$ ta.',
          'Не пришли: $1000-900=100$ учеников.',
          'Absent: $1000-900=100$ students.',
        ),
      ],
      H(
        T(
          "Kelgan o'quvchilar sonini $x$ deb belgilang.",
          'Обозначьте число пришедших учеников через $x$.',
          'Let $x$ be the number of students present.',
        ),
        T(
          'Ikkinchi va uchinchi foizlar butundan emas, qoldiqdan olingan.',
          'Второй и третий проценты берутся не от целого, а от остатка.',
          'The second and third percentages are taken of the rest, not of the whole.',
        ),
        T(
          '$0{,}6x\\cdot 0{,}3=162$, javob $1000-x$.',
          '$0{,}6x\\cdot 0{,}3=162$, ответ $1000-x$.',
          '$0.6x\\cdot 0.3=162$, the answer is $1000-x$.',
        ),
      ),
      '1000-solve(Eq(x-40*x/100-(60*x/100)*30/100-(60*x/100)*40/100,162),x)[0]',
    ),
  ),
  past(
    148,
    'att-integral',
    2,
    mcn(
      T(
        '$[-4;4]$ kesmada uzluksiz $f(x)$ funksiya uchun $f(-x)=f(x)$ va $\\int_0^3f(x)dx=6$. $\\int_0^3f(-x)dx+\\int_{-3}^3f(x)dx$ ni hisoblang.',
        'Для непрерывной на отрезке $[-4;4]$ функции $f(x)$ верно $f(-x)=f(x)$ и $\\int_0^3f(x)dx=6$. Вычислите $\\int_0^3f(-x)dx+\\int_{-3}^3f(x)dx$.',
        'A function $f(x)$ continuous on $[-4,4]$ satisfies $f(-x)=f(x)$ and $\\int_0^3f(x)dx=6$. Compute $\\int_0^3f(-x)dx+\\int_{-3}^3f(x)dx$.',
      ),
      18,
      [6, 12, 24],
      [
        T(
          '$f(-x)=f(x)$, demak birinchi integral: $\\int_0^3f(-x)dx=\\int_0^3f(x)dx=6$.',
          '$f(-x)=f(x)$, поэтому первый интеграл: $\\int_0^3f(-x)dx=\\int_0^3f(x)dx=6$.',
          '$f(-x)=f(x)$, so the first integral is $\\int_0^3f(-x)dx=\\int_0^3f(x)dx=6$.',
        ),
        T(
          "Juft funksiyaning grafigi $Oy$ o'qiga nisbatan simmetrik: $\\int_{-3}^3f(x)dx=2\\int_0^3f(x)dx=12$.",
          'График чётной функции симметричен относительно оси $Oy$: $\\int_{-3}^3f(x)dx=2\\int_0^3f(x)dx=12$.',
          'The graph of an even function is symmetric about the $y$-axis: $\\int_{-3}^3f(x)dx=2\\int_0^3f(x)dx=12$.',
        ),
        T("Yig'indi: $6+12=18$.", 'Сумма: $6+12=18$.', 'The sum: $6+12=18$.'),
      ],
      H(
        T(
          '$f(-x)=f(x)$ sharti funksiya haqida nima deydi?',
          'Что говорит о функции условие $f(-x)=f(x)$?',
          'What does $f(-x)=f(x)$ say about the function?',
        ),
        T(
          "Juft funksiya uchun $[-a;a]$ dagi integral $[0;a]$ dagi integral bilan qanday bog'langan?",
          'Как для чётной функции интеграл по $[-a;a]$ связан с интегралом по $[0;a]$?',
          'For an even function how is the integral over $[-a,a]$ related to that over $[0,a]$?',
        ),
        S('$\\int_0^3f(x)dx+2\\int_0^3f(x)dx$'),
      ),
      // sample even function f = 2x²/3 with integral 6 on [0;3]
      '(2*x**2/3).integrate((x,0,3))+(2*x**2/3).integrate((x,-3,3))',
    ),
  ),
  past(
    149,
    'att-numbers',
    3,
    mcn(
      T(
        "Hech biri ikkinchisiga bo'linmaydigan $x$ va $y$ natural sonlar uchun $\\text{EKUB}(x;y)=72$, $\\text{EKUK}(x;y)=432$. $x+y$ ni toping.",
        'Для натуральных чисел $x$ и $y$, ни одно из которых не делится на другое, $\\text{НОД}(x;y)=72$, $\\text{НОК}(x;y)=432$. Найдите $x+y$.',
        'Natural numbers $x$ and $y$, neither of which divides the other, satisfy $\\gcd(x,y)=72$ and $\\operatorname{lcm}(x,y)=432$. Find $x+y$.',
      ),
      360,
      [252, 288, 420],
      [
        T(
          "$x=72m$, $y=72n$, $m$ va $n$ o'zaro tub. Unda $\\text{EKUK}(x;y)=72mn$.",
          '$x=72m$, $y=72n$, $m$ и $n$ взаимно просты. Тогда $\\text{НОК}(x;y)=72mn$.',
          'Write $x=72m$, $y=72n$ with $m$, $n$ coprime. Then $\\operatorname{lcm}(x,y)=72mn$.',
        ),
        S('$72mn=432\\Rightarrow mn=6$'),
        T(
          "O'zaro tub juftliklar: $(1;6)$ va $(2;3)$. $(1;6)$ da bir son ikkinchisiga bo'linadi, shuning uchun $(2;3)$ qoladi.",
          'Взаимно простые пары: $(1;6)$ и $(2;3)$. При $(1;6)$ одно число делится на другое, поэтому остаётся $(2;3)$.',
          'The coprime pairs are $(1,6)$ and $(2,3)$. With $(1,6)$ one number divides the other, so $(2,3)$ remains.',
        ),
        S('$x+y=72\\cdot(2+3)=144+216=360$'),
      ],
      H(
        T(
          "Sonlarni $72m$ va $72n$ ko'rinishida yozing.",
          'Запишите числа в виде $72m$ и $72n$.',
          'Write the numbers as $72m$ and $72n$.',
        ),
        T(
          "$mn$ ni toping. Bo'linmaslik sharti qaysi juftlikni chiqarib tashlaydi?",
          'Найдите $mn$. Какую пару исключает условие неделимости?',
          'Find $mn$. Which pair is excluded by the non-divisibility condition?',
        ),
        S('$mn=6,\\quad x+y=72(m+n)$'),
      ),
      `[72*(m+n) for m in ${pyRange(1, 6)} for n in ${pyRange(1, 6)} if Integer(72*m).gcd(72*n)==72 and Integer(72*m).lcm(72*n)==432 and m<n and n//m*m!=n][0]`,
    ),
  ),
  past(
    150,
    'att-progressions',
    4,
    mcn(
      T(
        "Geometrik progressiyaning dastlabki uchta hadi yig'indisi $14$. Birinchi hadga $15$, ikkinchisiga $11$, uchinchisiga $5$ qo'shilsa, arifmetik progressiyaning ketma-ket uchta hadi hosil bo'ladi. Geometrik progressiya dastlabki uchta hadi kvadratlarining yig'indisini toping.",
        'Сумма первых трёх членов геометрической прогрессии равна $14$. Если к первому прибавить $15$, ко второму $11$, к третьему $5$, получатся три последовательных члена арифметической прогрессии. Найдите сумму квадратов первых трёх членов геометрической прогрессии.',
        'The sum of the first three terms of a geometric progression is $14$. If $15$ is added to the first, $11$ to the second and $5$ to the third, they become three consecutive terms of an arithmetic progression. Find the sum of the squares of the first three terms of the geometric progression.',
      ),
      84,
      [68, 80, 196],
      [
        T(
          'Hadlar $a$, $b$, $c$. Arifmetik progressiya sharti: $(a+15)+(c+5)=2(b+11)\\Rightarrow a+c=2b+2$.',
          'Члены $a$, $b$, $c$. Условие арифметической прогрессии: $(a+15)+(c+5)=2(b+11)\\Rightarrow a+c=2b+2$.',
          'Let the terms be $a$, $b$, $c$. The arithmetic condition: $(a+15)+(c+5)=2(b+11)\\Rightarrow a+c=2b+2$.',
        ),
        S('$a+b+c=14\\Rightarrow 3b+2=14\\Rightarrow b=4,\\quad a+c=10$'),
        T(
          'Geometrik progressiya sharti: $ac=b^2=16$. Demak hadlar $2,4,8$ yoki $8,4,2$.',
          'Условие геометрической прогрессии: $ac=b^2=16$. Значит, члены $2,4,8$ или $8,4,2$.',
          'The geometric condition: $ac=b^2=16$. So the terms are $2,4,8$ or $8,4,2$.',
        ),
        T(
          'Ikkala holda ham $2^2+4^2+8^2=4+16+64=84$.',
          'В обоих случаях $2^2+4^2+8^2=4+16+64=84$.',
          'In both cases $2^2+4^2+8^2=4+16+64=84$.',
        ),
      ],
      H(
        T(
          "Arifmetik progressiyada o'rta hadning ikkilangani chetki hadlar yig'indisiga teng.",
          'В арифметической прогрессии удвоенный средний член равен сумме крайних.',
          'In an arithmetic progression twice the middle term equals the sum of the outer ones.',
        ),
        T(
          "Bu shartni va yig'indini birlashtirib, avval o'rta hadni toping.",
          'Объедините это условие с суммой и сначала найдите средний член.',
          'Combine this with the given sum and find the middle term first.',
        ),
        S('$b=4,\\quad a+c=10,\\quad ac=b^2$'),
      ),
      '(lambda s: s[0]**2+s[1]**2+s[2]**2)(solve([Eq(a+b+c,14),Eq(a*c,b**2),Eq(a+15+c+5,2*(b+11))],[a,b,c])[0])',
    ),
  ),
  past(
    151,
    'att-numbers',
    2,
    mcn(
      T(
        "$43^{43}-17^{17}$ ayirmani $10$ ga bo'lgandagi qoldiqni toping.",
        'Найдите остаток от деления разности $43^{43}-17^{17}$ на $10$.',
        'Find the remainder when $43^{43}-17^{17}$ is divided by $10$.',
      ),
      0,
      [1, 2, 3],
      [
        T(
          "$10$ ga bo'lgandagi qoldiq — sonning oxirgi raqami. $3$ va $7$ bilan tugovchi sonlar darajalarining oxirgi raqami $4$ davr bilan takrorlanadi: $3,9,7,1$ va $7,9,3,1$.",
          'Остаток при делении на $10$ — последняя цифра. Последние цифры степеней чисел, оканчивающихся на $3$ и $7$, повторяются с периодом $4$: $3,9,7,1$ и $7,9,3,1$.',
          'The remainder modulo $10$ is the last digit. The last digits of powers of numbers ending in $3$ and $7$ repeat with period $4$: $3,9,7,1$ and $7,9,3,1$.',
        ),
        T(
          '$43=4\\cdot 10+3$: $43^{43}$ ning oxirgi raqami $3^3=27$ niki kabi — $7$.',
          '$43=4\\cdot 10+3$: последняя цифра $43^{43}$ такая же, как у $3^3=27$, — $7$.',
          '$43=4\\cdot 10+3$: the last digit of $43^{43}$ is that of $3^3=27$, that is $7$.',
        ),
        T(
          '$17=4\\cdot 4+1$: $17^{17}$ ning oxirgi raqami $7$.',
          '$17=4\\cdot 4+1$: последняя цифра $17^{17}$ — $7$.',
          '$17=4\\cdot 4+1$: the last digit of $17^{17}$ is $7$.',
        ),
        T(
          'Oxirgi raqamlar teng, ayirma $0$ bilan tugaydi: qoldiq $0$.',
          'Последние цифры равны, разность оканчивается на $0$: остаток $0$.',
          'The last digits are equal, so the difference ends in $0$: the remainder is $0$.',
        ),
      ],
      H(
        T(
          'Ikkala darajaning oxirgi raqamini toping.',
          'Найдите последнюю цифру каждой степени.',
          'Find the last digit of each power.',
        ),
        T(
          "Oxirgi raqamlar $4$ davr bilan takrorlanadi: ko'rsatkichlarni $4$ ga bo'ling.",
          'Последние цифры повторяются с периодом $4$: разделите показатели на $4$.',
          'The last digits repeat with period $4$: divide the exponents by $4$.',
        ),
        S('$43^{43}\\to 3^3,\\quad 17^{17}\\to 7^1$'),
      ),
      '(lambda v: v - 10*floor(v/10))(Integer(43)**43-Integer(17)**17)',
    ),
  ),
  past(
    152,
    'att-equations',
    3,
    mcn(
      T(
        "$x+4>\\sqrt{-x^2-8x-12}$ tengsizlikning butun yechimlari yig'indisini toping.",
        'Найдите сумму целых решений неравенства $x+4>\\sqrt{-x^2-8x-12}$.',
        'Find the sum of the integer solutions of $x+4>\\sqrt{-x^2-8x-12}$.',
      ),
      -2,
      [-3, -1, -5],
      [
        T(
          'Aniqlanish sohasi: $-x^2-8x-12\\ge 0\\Rightarrow(x+2)(x+6)\\le 0\\Rightarrow -6\\le x\\le -2$.',
          'Область определения: $-x^2-8x-12\\ge 0\\Rightarrow(x+2)(x+6)\\le 0\\Rightarrow -6\\le x\\le -2$.',
          'Domain: $-x^2-8x-12\\ge 0\\Rightarrow(x+2)(x+6)\\le 0\\Rightarrow -6\\le x\\le -2$.',
        ),
        T(
          "O'ng tomon manfiy emas, demak $x+4>0$, ya'ni $-4<x\\le -2$. Butun sonlardan $-3$ va $-2$ qoladi.",
          'Правая часть неотрицательна, значит $x+4>0$, то есть $-4<x\\le -2$. Из целых остаются $-3$ и $-2$.',
          'The right side is not negative, so $x+4>0$, that is $-4<x\\le -2$. The integers left are $-3$ and $-2$.',
        ),
        T(
          "$x=-3$: $1>\\sqrt{3}$ — noto'g'ri. $x=-2$: $2>0$ — to'g'ri.",
          '$x=-3$: $1>\\sqrt{3}$ — неверно. $x=-2$: $2>0$ — верно.',
          '$x=-3$: $1>\\sqrt{3}$ is false. $x=-2$: $2>0$ is true.',
        ),
        T(
          "Yagona butun yechim $-2$, yig'indi ham $-2$.",
          'Единственное целое решение $-2$, сумма тоже $-2$.',
          'The only integer solution is $-2$, so the sum is $-2$.',
        ),
      ],
      H(
        T(
          "Avval ildiz ostidagi ifoda manfiy bo'lmaydigan $x$ larni toping.",
          'Сначала найдите $x$, при которых подкоренное выражение неотрицательно.',
          'First find where the expression under the root is not negative.',
        ),
        T(
          "Chap tomon ham musbat bo'lishi kerak. Qolgan butun sonlarni birma-bir tekshiring.",
          'Левая часть тоже должна быть положительной. Проверьте оставшиеся целые числа.',
          'The left side must be positive too. Check the remaining integers one by one.',
        ),
        T(
          'Faqat $x=-3$ va $x=-2$ ni tekshirish kifoya.',
          'Достаточно проверить $x=-3$ и $x=-2$.',
          'It is enough to check $x=-3$ and $x=-2$.',
        ),
      ),
      '(lambda t: t[0]+t[1])([x for x in [-6,-5,-4,-3,-2] if x+4 > sqrt(-x*x-8*x-12)]+[0,0])',
    ),
  ),
  past(
    153,
    'att-equations',
    3,
    mcn(
      T(
        "$\\log_3\\left(4\\cdot 3^{x-1}-1\\right)=2x-1$ tenglama ildizlarining yig'indisini toping.",
        'Найдите сумму корней уравнения $\\log_3\\left(4\\cdot 3^{x-1}-1\\right)=2x-1$.',
        'Find the sum of the roots of $\\log_3\\left(4\\cdot 3^{x-1}-1\\right)=2x-1$.',
      ),
      1,
      [0, -1, 2],
      [
        T(
          "Logarifm ta'rifiga ko'ra: $4\\cdot 3^{x-1}-1=3^{2x-1}$.",
          'По определению логарифма: $4\\cdot 3^{x-1}-1=3^{2x-1}$.',
          'By the definition of the logarithm: $4\\cdot 3^{x-1}-1=3^{2x-1}$.',
        ),
        T(
          '$3^x=t>0$ deb olamiz: $\\frac{4t}{3}-1=\\frac{t^2}{3}\\Rightarrow t^2-4t+3=0$.',
          'Обозначим $3^x=t>0$: $\\frac{4t}{3}-1=\\frac{t^2}{3}\\Rightarrow t^2-4t+3=0$.',
          'Put $3^x=t>0$: $\\frac{4t}{3}-1=\\frac{t^2}{3}\\Rightarrow t^2-4t+3=0$.',
        ),
        S('$t_1=1\\Rightarrow x_1=0,\\qquad t_2=3\\Rightarrow x_2=1$'),
        T(
          "Logarifm ostidagi ifoda $3^{2x-1}>0$ ga teng, demak ikkala ildiz ham yaroqli. Yig'indi $0+1=1$.",
          'Выражение под логарифмом равно $3^{2x-1}>0$, поэтому подходят оба корня. Сумма $0+1=1$.',
          'The argument of the logarithm equals $3^{2x-1}>0$, so both roots are valid. The sum is $0+1=1$.',
        ),
      ],
      H(
        T(
          "Logarifmdan darajaga o'ting.",
          'Перейдите от логарифма к степени.',
          'Pass from the logarithm to a power.',
        ),
        T(
          '$t=3^x$ almashtirish kvadrat tenglama beradi.',
          'Замена $t=3^x$ даёт квадратное уравнение.',
          'The substitution $t=3^x$ gives a quadratic equation.',
        ),
        S('$t^2-4t+3=0,\\quad x=\\log_3t$'),
      ),
      '(lambda s: log(s[0]*s[1])/log(3))(solve(Eq(4*x/3-1,x**2/3),x))',
    ),
  ),
  past(
    154,
    'att-polyhedra',
    4,
    mcf(
      T(
        'Uchburchakli piramida asosining tomonlari $25$, $29$, $36$, balandligi $6$. Balandlik asosga ichki chizilgan aylana markaziga tushadi. Piramidaga ichki chizilgan shar radiusini toping.',
        'Стороны основания треугольной пирамиды равны $25$, $29$, $36$, высота равна $6$ и падает в центр окружности, вписанной в основание. Найдите радиус шара, вписанного в пирамиду.',
        'The base of a triangular pyramid has sides $25$, $29$, $36$; the height is $6$ and falls at the incentre of the base. Find the radius of the ball inscribed in the pyramid.',
      ),
      [8, 3],
      [
        [3, 1],
        [2, 1],
        [10, 3],
      ],
      [
        T(
          'Asos: yarim perimetr $p=\\frac{25+29+36}{2}=45$, $S=\\sqrt{45\\cdot 20\\cdot 16\\cdot 9}=360$, ichki aylana radiusi $r=\\frac{S}{p}=\\frac{360}{45}=8$.',
          'Основание: полупериметр $p=\\frac{25+29+36}{2}=45$, $S=\\sqrt{45\\cdot 20\\cdot 16\\cdot 9}=360$, радиус вписанной окружности $r=\\frac{S}{p}=\\frac{360}{45}=8$.',
          'Base: semiperimeter $p=\\frac{25+29+36}{2}=45$, $S=\\sqrt{45\\cdot 20\\cdot 16\\cdot 9}=360$, inradius $r=\\frac{S}{p}=\\frac{360}{45}=8$.',
        ),
        T(
          "Yon yoqlarning balandliklari teng: $\\sqrt{6^2+8^2}=10$. Yon sirt: $p\\cdot 10=450$, to'la sirt: $360+450=810$.",
          'Высоты боковых граней равны: $\\sqrt{6^2+8^2}=10$. Боковая поверхность: $p\\cdot 10=450$, полная: $360+450=810$.',
          'All slant heights are equal: $\\sqrt{6^2+8^2}=10$. Lateral area: $p\\cdot 10=450$, total area: $360+450=810$.',
        ),
        S('$V=\\frac{1}{3}\\cdot 360\\cdot 6=720$'),
        T(
          "Ichki shar uchun $V=\\frac{1}{3}\\cdot S_t\\cdot R$ ($S_t$ — to'la sirt): $R=\\frac{3\\cdot 720}{810}=\\frac{8}{3}$.",
          'Для вписанного шара $V=\\frac{1}{3}\\cdot S_t\\cdot R$ ($S_t$ — полная поверхность): $R=\\frac{3\\cdot 720}{810}=\\frac{8}{3}$.',
          'For the inscribed ball $V=\\frac{1}{3}\\cdot S_t\\cdot R$ ($S_t$ is the total area): $R=\\frac{3\\cdot 720}{810}=\\frac{8}{3}$.',
        ),
      ],
      H(
        T(
          "Ichki shar markazini uchlar bilan tutashtirsak, piramida balandligi $R$ bo'lgan to'rtta piramidaga ajraladi.",
          'Соединив центр вписанного шара с вершинами, разобьём пирамиду на четыре пирамиды высоты $R$.',
          'Joining the centre of the ball to the vertices splits the pyramid into four pyramids of height $R$.',
        ),
        T(
          "Hajm va to'la sirtni toping. Yon yoqlar balandligi — Pifagor teoremasidan.",
          'Найдите объём и полную поверхность. Высоты боковых граней — по теореме Пифагора.',
          'Find the volume and the total surface area. The slant heights come from the Pythagorean theorem.',
        ),
        S('$R=\\frac{3V}{S_t},\\quad V=\\frac{1}{3}\\cdot 360\\cdot 6$'),
      ),
      // axial right triangle with legs 8 and 6: the centre is at distance x from the base and from the slant height
      'solve(Eq(8*6/Rational(2), 8*x/2+sqrt(8**2+6**2)*x/2),x)[0]',
    ),
  ),
  past(
    155,
    'att-derivative',
    3,
    mcn(
      T(
        "Usti ochiq, asosining tomonlari $x$ va $2x$, balandligi $y$ bo'lgan to'g'ri burchakli quti yasash kerak. Uning hajmi $36\\ \\text{sm}^3$. Bunga eng kamida necha $\\text{sm}^2$ metall ketadi?",
        'Нужно изготовить открытую сверху прямоугольную коробку со сторонами основания $x$ и $2x$ и высотой $y$. Её объём $36\\ \\text{см}^3$. Сколько $\\text{см}^2$ металла потребуется самое меньшее?',
        'An open-top rectangular box has base sides $x$ and $2x$, height $y$ and volume $36\\ \\text{cm}^3$. What is the least amount of metal (in $\\text{cm}^2$) needed?',
      ),
      54,
      [36, 48, 72],
      [
        S('$V=2x\\cdot x\\cdot y=36\\Rightarrow y=\\frac{18}{x^2}$'),
        T(
          'Usti ochiq, shuning uchun asos bitta: $S=2x^2+2\\cdot xy+2\\cdot 2xy=2x^2+6xy=2x^2+\\frac{108}{x}$.',
          'Верха нет, поэтому основание одно: $S=2x^2+2\\cdot xy+2\\cdot 2xy=2x^2+6xy=2x^2+\\frac{108}{x}$.',
          'There is no top, so only one base counts: $S=2x^2+2\\cdot xy+2\\cdot 2xy=2x^2+6xy=2x^2+\\frac{108}{x}$.',
        ),
        T(
          "$S'(x)=4x-\\frac{108}{x^2}=0\\Rightarrow x^3=27\\Rightarrow x=3$. $x<3$ da $S'<0$, $x>3$ da $S'>0$ — minimum.",
          "$S'(x)=4x-\\frac{108}{x^2}=0\\Rightarrow x^3=27\\Rightarrow x=3$. При $x<3$ $S'<0$, при $x>3$ $S'>0$ — минимум.",
          "$S'(x)=4x-\\frac{108}{x^2}=0\\Rightarrow x^3=27\\Rightarrow x=3$. $S'<0$ for $x<3$ and $S'>0$ for $x>3$: a minimum.",
        ),
        S('$S(3)=2\\cdot 9+\\frac{108}{3}=18+36=54$'),
      ],
      H(
        T(
          'Hajmdan $y$ ni $x$ orqali ifodalang.',
          'Выразите $y$ через $x$ из объёма.',
          'Express $y$ through $x$ from the volume.',
        ),
        T(
          "Sirt yuzini yozing (ustki yoq yo'q) va hosilasini nolga tenglang.",
          'Запишите площадь поверхности (верхней грани нет) и приравняйте производную к нулю.',
          'Write the surface area (there is no top) and set its derivative to zero.',
        ),
        S('$S(x)=2x^2+\\frac{108}{x},\\quad x=3$'),
      ),
      '(lambda f: f.subs(x,[s for s in solve(f.diff(x),x) if s.is_real][0]))(2*x**2+6*x*18/x**2)',
    ),
    {
      figure: {
        alt: {
          uz: "Usti ochiq to'g'ri burchakli quti, o'lchamlari 2x, x va y",
          ru: 'Открытая сверху прямоугольная коробка с размерами 2x, x и y',
          en: 'An open-top rectangular box with dimensions 2x, x and y',
        },
        items: [
          poly([
            [0, 0],
            [6, 0],
            [6, 2],
            [0, 2],
          ]),
          seg([6, 0], [7.9, 1.5]),
          seg([7.9, 1.5], [7.9, 3.5]),
          seg([6, 2], [7.9, 3.5]),
          seg([0, 2], [1.9, 3.5]),
          seg([1.9, 3.5], [7.9, 3.5]),
          seg([0, 0], [1.9, 1.5], { dash: true }),
          seg([1.9, 1.5], [7.9, 1.5], { dash: true }),
          seg([1.9, 1.5], [1.9, 3.5], { dash: true }),
          txt([3, 0], '2x', 's'),
          txt([6.95, 0.75], 'x', 'se'),
          txt([7.9, 2.5], 'y', 'e'),
        ],
      },
    },
  ),
  past(
    156,
    'att-derivative',
    4,
    mcn(
      T(
        "Rasmda $y=x^2+ax+b$ parabola va unga $A$ nuqtada urinuvchi $y=-x$ to'g'ri chiziq tasvirlangan. $|AO|=3\\sqrt{2}$ bo'lsa, $a\\cdot b$ ni toping.",
        'На рисунке изображены парабола $y=x^2+ax+b$ и прямая $y=-x$, касающаяся её в точке $A$. $|AO|=3\\sqrt{2}$. Найдите $a\\cdot b$.',
        'The picture shows the parabola $y=x^2+ax+b$ and the line $y=-x$ tangent to it at $A$. If $|AO|=3\\sqrt{2}$, find $a\\cdot b$.',
      ),
      45,
      [14, 15, 63],
      [
        T(
          '$A$ nuqta $y=-x$ da: $A(-t;t)$, $t>0$ (rasmda $A$ ikkinchi chorakda). $|AO|=t\\sqrt{2}=3\\sqrt{2}\\Rightarrow t=3$, $A(-3;3)$.',
          'Точка $A$ на прямой $y=-x$: $A(-t;t)$, $t>0$ (на рисунке $A$ во второй четверти). $|AO|=t\\sqrt{2}=3\\sqrt{2}\\Rightarrow t=3$, $A(-3;3)$.',
          'Point $A$ is on $y=-x$: $A(-t,t)$, $t>0$ (in the picture $A$ is in the second quadrant). $|AO|=t\\sqrt{2}=3\\sqrt{2}\\Rightarrow t=3$, $A(-3,3)$.',
        ),
        T(
          "Urinish nuqtasida $x^2+ax+b=-x$, ya'ni $x^2+(a+1)x+b=0$ tenglama $x=-3$ karrali ildizga ega: $x^2+(a+1)x+b=(x+3)^2$.",
          'В точке касания уравнение $x^2+ax+b=-x$, то есть $x^2+(a+1)x+b=0$, имеет кратный корень $x=-3$: $x^2+(a+1)x+b=(x+3)^2$.',
          'At the point of tangency $x^2+ax+b=-x$, that is $x^2+(a+1)x+b=0$, has the double root $x=-3$: $x^2+(a+1)x+b=(x+3)^2$.',
        ),
        S('$a+1=6\\Rightarrow a=5,\\quad b=9$'),
        S('$a\\cdot b=5\\cdot 9=45$'),
      ],
      H(
        T(
          "$A$ nuqta $y=-x$ to'g'ri chiziqda. $|AO|$ dan uning koordinatalarini toping.",
          'Точка $A$ лежит на прямой $y=-x$. Найдите её координаты по $|AO|$.',
          'Point $A$ is on the line $y=-x$. Find its coordinates from $|AO|$.',
        ),
        T(
          "Urinish — parabola va to'g'ri chiziq tenglamasi karrali ildizga ega degani.",
          'Касание означает, что общее уравнение параболы и прямой имеет кратный корень.',
          'Tangency means the common equation of the parabola and the line has a double root.',
        ),
        S('$x^2+(a+1)x+b=(x+3)^2$'),
      ),
      // f(-3) = 3 and f'(-3) = -1
      '(lambda s: s[a]*s[b])(solve([Eq(9-3*a+b,3),Eq(2*(-3)+a,-1)],[a,b]))',
    ),
    {
      figure: {
        alt: {
          uz: "y = x² + ax + b parabola va unga ikkinchi chorakdagi A nuqtada urinuvchi y = −x to'g'ri chiziq",
          ru: 'Парабола y = x² + ax + b и прямая y = −x, касающаяся её в точке A во второй четверти',
          en: 'The parabola y = x² + ax + b and the line y = −x tangent to it at A in the second quadrant',
        },
        w: 320,
        items: [
          { t: 'axes', x: [-7, 4], y: [-2, 11] },
          {
            t: 'curve',
            p: Array.from({ length: 41 }, (_, i): Pt => {
              const x = -5.2 + i * 0.135;
              return [x, x * x + 5 * x + 9];
            }),
          },
          seg([-6.5, 6.5], [1.8, -1.8]),
          { t: 'dot', at: [-3, 3] },
          txt([-3, 3], 'A', 'sw'),
          txt([0, 0], 'O', 'sw'),
          txt([0.2, 9.8], 'y = x² + ax + b', 'e'),
          txt([1.8, -1.6], 'y = −x', 'e'),
        ],
      },
    },
  ),
  past(
    157,
    'att-expressions',
    4,
    mcn(
      T(
        "Koeffitsiyentlari butun bo'lgan $P(x)$ va $Q(x)$ ko'phadlarning bosh koeffitsiyentlari mos ravishda $2$ va $3$, ikkalasi ham birinchi darajali. $P(x)\\cdot Q(x)=ax^2+(2a-1)x+a-2$ bo'lsa, $P(2)+Q(-3)$ ni toping.",
        'Многочлены $P(x)$ и $Q(x)$ первой степени с целыми коэффициентами имеют старшие коэффициенты $2$ и $3$ соответственно. $P(x)\\cdot Q(x)=ax^2+(2a-1)x+a-2$. Найдите $P(2)+Q(-3)$.',
        'Linear polynomials $P(x)$ and $Q(x)$ with integer coefficients have leading coefficients $2$ and $3$ respectively. If $P(x)\\cdot Q(x)=ax^2+(2a-1)x+a-2$, find $P(2)+Q(-3)$.',
      ),
      0,
      [-1, 1, 3],
      [
        T(
          "Ko'paytmaning bosh koeffitsiyenti $a=2\\cdot 3=6$. Demak $P(x)\\cdot Q(x)=6x^2+11x+4$.",
          'Старший коэффициент произведения $a=2\\cdot 3=6$. Значит, $P(x)\\cdot Q(x)=6x^2+11x+4$.',
          'The leading coefficient of the product is $a=2\\cdot 3=6$, so $P(x)\\cdot Q(x)=6x^2+11x+4$.',
        ),
        T(
          '$D=121-96=25$, ildizlar $-\\frac{1}{2}$ va $-\\frac{4}{3}$: $6x^2+11x+4=(2x+1)(3x+4)$.',
          '$D=121-96=25$, корни $-\\frac{1}{2}$ и $-\\frac{4}{3}$: $6x^2+11x+4=(2x+1)(3x+4)$.',
          '$D=121-96=25$, the roots are $-\\frac{1}{2}$ and $-\\frac{4}{3}$: $6x^2+11x+4=(2x+1)(3x+4)$.',
        ),
        T(
          'Koeffitsiyentlar butun, demak $P(x)=2x+1$, $Q(x)=3x+4$.',
          'Коэффициенты целые, значит $P(x)=2x+1$, $Q(x)=3x+4$.',
          'The coefficients are integers, so $P(x)=2x+1$ and $Q(x)=3x+4$.',
        ),
        S('$P(2)+Q(-3)=5+(-9+4)=5-5=0$'),
      ],
      H(
        T(
          "Ko'paytmaning bosh koeffitsiyenti nimaga teng?",
          'Чему равен старший коэффициент произведения?',
          'What is the leading coefficient of the product?',
        ),
        T(
          "$a$ ni topgach, kvadrat uchhadni ko'paytuvchilarga ajrating.",
          'Найдя $a$, разложите квадратный трёхчлен на множители.',
          'Once you know $a$, factor the quadratic.',
        ),
        S('$6x^2+11x+4=(2x+1)(3x+4)$'),
      ),
      `[(4+p)+(-9+q) for p in ${pyRange(-4, 4)} for q in ${pyRange(-4, 4)} if p*q==6-2 and 2*q+3*p==2*6-1][0]`,
    ),
  ),
  past(
    158,
    'att-quadrilaterals',
    5,
    mcf(
      T(
        '$ABCD$ trapetsiyada $AB\\parallel DC$, $AC$ va $BD$ diagonallar $O$ nuqtada kesishadi. $BOC$ — teng tomonli uchburchak, $AB=5$, $DC=3$. $BC$ yon tomonni toping.',
        'В трапеции $ABCD$ $AB\\parallel DC$, диагонали $AC$ и $BD$ пересекаются в точке $O$. Треугольник $BOC$ равносторонний, $AB=5$, $DC=3$. Найдите боковую сторону $BC$.',
        'In trapezoid $ABCD$, $AB\\parallel DC$ and the diagonals $AC$ and $BD$ meet at $O$. Triangle $BOC$ is equilateral, $AB=5$, $DC=3$. Find the leg $BC$.',
      ),
      [15, 7],
      [
        [12, 7],
        [5, 2],
        [16, 7],
      ],
      [
        T(
          '$AB\\parallel DC$, shuning uchun $\\triangle AOB\\sim\\triangle COD$ va $\\frac{AO}{OC}=\\frac{AB}{DC}=\\frac{5}{3}$.',
          '$AB\\parallel DC$, поэтому $\\triangle AOB\\sim\\triangle COD$ и $\\frac{AO}{OC}=\\frac{AB}{DC}=\\frac{5}{3}$.',
          '$AB\\parallel DC$, so $\\triangle AOB\\sim\\triangle COD$ and $\\frac{AO}{OC}=\\frac{AB}{DC}=\\frac{5}{3}$.',
        ),
        T(
          "$BO=OC=BC=3t$ bo'lsin, unda $AO=5t$. $\\angle AOB=180^\\circ-60^\\circ=120^\\circ$ (qo'shni burchaklar).",
          'Пусть $BO=OC=BC=3t$, тогда $AO=5t$. $\\angle AOB=180^\\circ-60^\\circ=120^\\circ$ (смежные углы).',
          'Let $BO=OC=BC=3t$; then $AO=5t$. $\\angle AOB=180^\\circ-60^\\circ=120^\\circ$ (adjacent angles).',
        ),
        T(
          '$AOB$ uchburchakda kosinuslar teoremasi: $AB^2=25t^2+9t^2+15t^2=49t^2=25\\Rightarrow t=\\frac{5}{7}$.',
          'Теорема косинусов в треугольнике $AOB$: $AB^2=25t^2+9t^2+15t^2=49t^2=25\\Rightarrow t=\\frac{5}{7}$.',
          'Cosine rule in triangle $AOB$: $AB^2=25t^2+9t^2+15t^2=49t^2=25\\Rightarrow t=\\frac{5}{7}$.',
        ),
        S('$BC=3t=\\frac{15}{7}$'),
      ],
      H(
        T(
          "Diagonallar trapetsiyada asoslarga proporsional bo'laklarga ajraladi.",
          'Диагонали трапеции делятся точкой пересечения пропорционально основаниям.',
          'The diagonals of a trapezoid are divided in the ratio of the bases.',
        ),
        T(
          '$OC=3t$, $AO=5t$ deb oling. $AOB$ burchak necha gradus?',
          'Возьмите $OC=3t$, $AO=5t$. Сколько градусов угол $AOB$?',
          'Take $OC=3t$, $AO=5t$. How many degrees is the angle $AOB$?',
        ),
        S('$25=(5t)^2+(3t)^2+5t\\cdot 3t,\\quad BC=3t$'),
      ),
      // from triangle COD: OC = x, OD = 3x/5, angle 120°, CD = 3
      '[s for s in solve(Eq(x**2+(3*x/5)**2+x*(3*x/5),9),x) if s>0][0]',
    ),
    {
      figure: {
        alt: {
          uz: "ABCD trapetsiya, AB = 5, DC = 3, diagonallar O nuqtada kesishadi, BOC teng tomonli uchburchak bo'yalgan",
          ru: 'Трапеция ABCD, AB = 5, DC = 3, диагонали пересекаются в O, равносторонний треугольник BOC закрашен',
          en: 'Trapezoid ABCD with AB = 5, DC = 3; the diagonals meet at O; the equilateral triangle BOC is shaded',
        },
        w: 320,
        items: [
          poly([
            [0, 0],
            [5, 0],
            [5.306, 2.121],
            [2.306, 2.121],
          ]),
          poly(
            [
              [5, 0],
              [3.316, 1.326],
              [5.306, 2.121],
            ],
            true,
          ),
          seg([0, 0], [5.306, 2.121]),
          seg([5, 0], [2.306, 2.121]),
          txt([0, 0], 'A', 'sw'),
          txt([5, 0], 'B', 'se'),
          txt([5.306, 2.121], 'C', 'ne'),
          txt([2.306, 2.121], 'D', 'nw'),
          txt([3.316, 1.326], 'O', 's'),
          txt([2.5, 0], '5', 's'),
          txt([3.8, 2.121], '3', 'n'),
        ],
      },
    },
  ),
  past(
    159,
    'att-derivative',
    3,
    mcn(
      T(
        "To'g'ri to'rtburchakning bir tomoni $Ox$ o'qida, qolgan ikki uchi $y=2x$ va $x+y=18$ to'g'ri chiziqlarda yotadi (rasm). Uning yuzining eng katta qiymatini toping.",
        'Одна сторона прямоугольника лежит на оси $Ox$, две другие вершины — на прямых $y=2x$ и $x+y=18$ (рисунок). Найдите наибольшее значение его площади.',
        'One side of a rectangle lies on the $x$-axis and the other two vertices are on the lines $y=2x$ and $x+y=18$ (see the picture). Find the greatest value of its area.',
      ),
      54,
      [36, 48, 72],
      [
        T(
          "Balandlik $h$ bo'lsin. Yuqori uchlar: $2x=h\\Rightarrow x_1=\\frac{h}{2}$ va $x_2=18-h$.",
          'Пусть высота $h$. Верхние вершины: $2x=h\\Rightarrow x_1=\\frac{h}{2}$ и $x_2=18-h$.',
          'Let the height be $h$. The upper vertices have $2x=h\\Rightarrow x_1=\\frac{h}{2}$ and $x_2=18-h$.',
        ),
        T(
          'Asos: $x_2-x_1=18-\\frac{3h}{2}$. Yuza: $S(h)=18h-\\frac{3h^2}{2}$, $0<h<12$.',
          'Основание: $x_2-x_1=18-\\frac{3h}{2}$. Площадь: $S(h)=18h-\\frac{3h^2}{2}$, $0<h<12$.',
          'Base: $x_2-x_1=18-\\frac{3h}{2}$. Area: $S(h)=18h-\\frac{3h^2}{2}$, $0<h<12$.',
        ),
        T(
          "$S'(h)=18-3h=0\\Rightarrow h=6$ — parabola uchi, maksimum.",
          "$S'(h)=18-3h=0\\Rightarrow h=6$ — вершина параболы, максимум.",
          "$S'(h)=18-3h=0\\Rightarrow h=6$, the vertex of the parabola, a maximum.",
        ),
        S('$S(6)=18\\cdot 6-\\frac{3\\cdot 36}{2}=108-54=54$'),
      ],
      H(
        T(
          'Balandlikni $h$ deb olib, yuqori uchlarning absissalarini toping.',
          'Обозначьте высоту $h$ и найдите абсциссы верхних вершин.',
          'Call the height $h$ and find the abscissas of the upper vertices.',
        ),
        T(
          'Yuza $h$ ning kvadrat funksiyasi: uning eng katta qiymatini toping.',
          'Площадь — квадратичная функция от $h$: найдите её наибольшее значение.',
          'The area is a quadratic function of $h$: find its greatest value.',
        ),
        S('$S(h)=h\\left(18-\\frac{3h}{2}\\right),\\quad h=6$'),
      ),
      // through the abscissa x of the left side: height 2x, right side at 18 - 2x
      '(lambda f: f.subs(x,solve(f.diff(x),x)[0]))(2*x*((18-2*x)-x))',
    ),
    {
      figure: {
        alt: {
          uz: "y = 2x va x + y = 18 to'g'ri chiziqlar hamda Ox o'qi hosil qilgan uchburchakka ichki chizilgan bo'yalgan to'g'ri to'rtburchak",
          ru: 'Закрашенный прямоугольник, вписанный в треугольник между прямыми y = 2x, x + y = 18 и осью Ox',
          en: 'A shaded rectangle inscribed in the triangle formed by the lines y = 2x, x + y = 18 and the x-axis',
        },
        w: 340,
        items: [
          { t: 'axes', x: [-3, 23], y: [-3, 16] },
          seg([-1, -2], [7.5, 15]),
          seg([3.5, 14.5], [20, -2]),
          poly(
            [
              [2, 0],
              [2, 4],
              [14, 4],
              [14, 0],
            ],
            true,
          ),
          txt([7.5, 15], 'y = 2x', 'e'),
          txt([13, 5.4], 'x + y = 18', 'ne'),
          txt([18, 0], '18', 'sw'),
        ],
      },
    },
  ),
];
