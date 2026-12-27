/** Attestation, spring 2025: questions 121–140. */
import type { FigureItem, Pt } from '../../figure';
import { H, S, T, mcf, mcn, opt, pyRange, sqOpt } from '../../programs/bank-kit';
import { mc } from '../../school/kit';
import { past, type PastItem } from './types';

type Side = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';
const seg = (a: Pt, b: Pt, o: { dash?: boolean; arrow?: boolean; bold?: boolean } = {}) =>
  ({ t: 'seg', a, b, ...o }) satisfies FigureItem;
const txt = (at: Pt, s: string, pos?: Side) =>
  ({ t: 'text', at, s, ...(pos ? { pos } : {}) }) satisfies FigureItem;
const poly = (p: Pt[], shade = false) =>
  ({ t: 'poly', p, ...(shade ? { shade } : {}) }) satisfies FigureItem;
/** Decimal comma for uz/ru, decimal point for en. */
const TL2 = (s: string) => T(s, s, s.replace(/\{,\}/g, '.'));
/** Points of a circle/ellipse arc from a to b degrees. */
const arcPts = (c: Pt, rx: number, ry: number, a: number, b: number, n = 24): Pt[] =>
  Array.from({ length: n + 1 }, (_, i): Pt => {
    const t = ((a + ((b - a) * i) / n) * Math.PI) / 180;
    return [c[0] + rx * Math.cos(t), c[1] + ry * Math.sin(t)];
  });
/** Cylinder (radius 3, height 8) with water up to 4, centred at x. */
const tank = (x: number): FigureItem[] => [
  {
    t: 'curve',
    shade: true,
    p: [...arcPts([x, 0], 3, 0.8, 180, 360), ...arcPts([x, 4], 3, 0.8, 0, 180)],
  },
  { t: 'arc', c: [x, 8], rx: 3, ry: 0.8 },
  { t: 'arc', c: [x, 4], rx: 3, ry: 0.8 },
  { t: 'arc', c: [x, 0], rx: 3, ry: 0.8, from: 180, to: 360 },
  { t: 'arc', c: [x, 0], rx: 3, ry: 0.8, from: 0, to: 180, dash: true },
  seg([x - 3, 0], [x - 3, 8]),
  seg([x + 3, 0], [x + 3, 8]),
];
/** Point at distance d and direction deg from p. */
const go = (p: Pt, d: number, deg: number): Pt => [
  p[0] + d * Math.cos((deg * Math.PI) / 180),
  p[1] + d * Math.sin((deg * Math.PI) / 180),
];
const HEX = [0, 1, 2, 3, 4, 5].map((i) => go([0, 0], 2, 60 * i));
const L138 = go([4, 0], (5 * Math.sin((110 * Math.PI) / 180)) / Math.sin(Math.PI / 18), 120);
const R138 = go([0, 0], (6 * Math.sin((100 * Math.PI) / 180)) / Math.sin(Math.PI / 9), 60);

export const spring2025g: PastItem[] = [
  past(
    121,
    'att-combinatorics',
    3,
    mcn(
      T(
        "O'n kishini ikkita besh o'rinli mashinaga taqsimlash kerak. $A$, $B$, $C$ birinchi mashinada, $K$, $D$, $G$ ikkinchi mashinada ketishi shart. Kim qaysi mashinada ketishini necha xil usulda belgilash mumkin (mashina ichidagi o'rinlar hisobga olinmaydi)?",
        'Десять человек нужно распределить по двум пятиместным машинам. $A$, $B$, $C$ должны ехать в первой машине, $K$, $D$, $G$ — во второй. Сколькими способами можно решить, кто в какой машине едет (места внутри машины не учитываются)?',
        'Ten people are to be split between two five-seat cars. $A$, $B$, $C$ must go in the first car and $K$, $D$, $G$ in the second. In how many ways can it be decided who goes in which car (seats inside a car do not matter)?',
      ),
      6,
      [4, 12, 24],
      [
        T(
          "Oltita odamning mashinasi ma'lum, $10-6=4$ kishi qoladi.",
          'Для шести человек машина известна, остаются $10-6=4$ человека.',
          'The car is fixed for six people; $10-6=4$ people are left.',
        ),
        T(
          "Birinchi mashinada $5-3=2$ ta bo'sh o'rin bor. $4$ kishidan $2$ kishini tanlaymiz: $C_4^2=\\frac{4\\cdot 3}{2}=6$.",
          'В первой машине $5-3=2$ свободных места. Выбираем $2$ человек из $4$: $C_4^2=\\frac{4\\cdot 3}{2}=6$.',
          'The first car has $5-3=2$ free seats. Choose $2$ people out of $4$: $C_4^2=\\frac{4\\cdot 3}{2}=6$.',
        ),
        T(
          'Qolgan ikki kishi ikkinchi mashinaga bir xil usulda tushadi. Javob: $6$.',
          'Оставшиеся двое однозначно едут во второй машине. Ответ: $6$.',
          'The remaining two go in the second car in one way. The answer is $6$.',
        ),
      ],
      H(
        T(
          'Mashinasi hali aniqlanmagan nechta kishi bor?',
          'Для скольких человек машина ещё не определена?',
          'For how many people is the car not yet decided?',
        ),
        T(
          "Birinchi mashinadagi bo'sh o'rinlarga kimlarni olishni tanlang.",
          'Выберите, кто займёт свободные места в первой машине.',
          'Choose who takes the free seats in the first car.',
        ),
        S('$C_4^2$'),
      ),
      '[1 for a in [1,2,3,4] for b in [1,2,3,4] if a<b].count(1)',
    ),
  ),
  past(
    122,
    'att-round-solids',
    5,
    mcf(
      T(
        "Balandligi $10$ dm bo'lgan silindr ichiga asosi va balandligi silindrniki bilan bir xil bo'lgan konus qo'yildi. Avval konus uchi yuqorida turganda silindr va konus orasiga $5$ dm balandlikkacha $V_1$ hajmli suv quyildi. Keyin konus uchi pastga qilib ag'darildi va suv qo'shildi: uning hajmi $V_2$, balandligi yana $5$ dm bo'ldi. $\\frac{V_1}{V_2}$ ni toping.",
        'В цилиндр высотой $10$ дм поместили конус с такими же основанием и высотой. Сначала, когда вершина конуса была вверху, между цилиндром и конусом налили воду объёмом $V_1$ до высоты $5$ дм. Затем конус перевернули вершиной вниз и долили воду: её объём стал $V_2$, а высота снова $5$ дм. Найдите $\\frac{V_1}{V_2}$.',
        'A cone with the same base and height as a cylinder of height $10$ dm is placed inside the cylinder. First, with the apex up, water of volume $V_1$ is poured between them to a height of $5$ dm. Then the cone is turned apex down and water is added: its volume becomes $V_2$ and its height is $5$ dm again. Find $\\frac{V_1}{V_2}$.',
      ),
      [5, 11],
      [
        [5, 12],
        [7, 11],
        [1, 2],
      ],
      [
        T(
          "Asos yuzi $S$ bo'lsin. $5$ dm balandlikkacha silindr hajmi $5S$, konusning to'la hajmi $\\frac{10S}{3}$.",
          'Пусть площадь основания $S$. Объём цилиндра до высоты $5$ дм равен $5S$, полный объём конуса $\\frac{10S}{3}$.',
          'Let the base area be $S$. The cylinder up to $5$ dm has volume $5S$ and the whole cone $\\frac{10S}{3}$.',
        ),
        T(
          'Balandlikning yarmida kesilgan kichik konus hajmi butun konusning $\\frac{1}{8}$ qismi: $\\frac{1}{8}\\cdot\\frac{10S}{3}=\\frac{5S}{12}$.',
          'Малый конус, отсечённый на половине высоты, составляет $\\frac{1}{8}$ всего конуса: $\\frac{1}{8}\\cdot\\frac{10S}{3}=\\frac{5S}{12}$.',
          'The small cone cut off at half the height is $\\frac{1}{8}$ of the whole cone: $\\frac{1}{8}\\cdot\\frac{10S}{3}=\\frac{5S}{12}$.',
        ),
        T(
          'Uchi yuqorida: suvda kesik konus turibdi, $V_1=5S-\\left(\\frac{10S}{3}-\\frac{5S}{12}\\right)=5S-\\frac{35S}{12}=\\frac{25S}{12}$.',
          'Вершина вверху: в воде стоит усечённый конус, $V_1=5S-\\left(\\frac{10S}{3}-\\frac{5S}{12}\\right)=5S-\\frac{35S}{12}=\\frac{25S}{12}$.',
          'Apex up: a truncated cone is in the water, $V_1=5S-\\left(\\frac{10S}{3}-\\frac{5S}{12}\\right)=5S-\\frac{35S}{12}=\\frac{25S}{12}$.',
        ),
        T(
          'Uchi pastda: suvda faqat kichik konus, $V_2=5S-\\frac{5S}{12}=\\frac{55S}{12}$.',
          'Вершина внизу: в воде только малый конус, $V_2=5S-\\frac{5S}{12}=\\frac{55S}{12}$.',
          'Apex down: only the small cone is in the water, $V_2=5S-\\frac{5S}{12}=\\frac{55S}{12}$.',
        ),
        S('$\\frac{V_1}{V_2}=\\frac{25}{55}=\\frac{5}{11}$'),
      ],
      H(
        T(
          "Suv hajmi — silindr bo'lagi hajmidan konusning suvdagi qismini ayirganga teng.",
          'Объём воды равен объёму части цилиндра минус погружённая часть конуса.',
          'The volume of water is the cylinder part minus the submerged part of the cone.',
        ),
        T(
          'Balandlikning yarmida kesilgan kichik konus butun konus hajmining qancha qismi?',
          'Какую часть объёма конуса составляет малый конус, отсечённый на половине высоты?',
          'What part of the cone is the small cone cut off at half the height?',
        ),
        S(
          '$V_1=5S-\\frac{7}{8}\\cdot\\frac{10S}{3},\\quad V_2=5S-\\frac{1}{8}\\cdot\\frac{10S}{3}$',
        ),
      ),
      '(1-(1-x/10)**2).integrate((x,0,5))/(1-(x/10)**2).integrate((x,0,5))',
    ),
    {
      figure: {
        alt: {
          uz: "Ikki silindr ichida konus: chapda uchi yuqorida, o'ngda uchi pastda; ikkalasida suv balandligi 5, silindr balandligi 10",
          ru: 'Два цилиндра с конусом внутри: слева вершина вверху, справа внизу; высота воды 5, высота цилиндра 10',
          en: 'Two cylinders with a cone inside: apex up on the left, apex down on the right; water height 5, cylinder height 10',
        },
        w: 400,
        items: [
          ...tank(0),
          ...tank(9),
          seg([-3, 0], [0, 8]),
          seg([3, 0], [0, 8]),
          seg([6, 8], [9, 0]),
          seg([12, 8], [9, 0]),
          seg([-3.8, 4], [-3.8, 8], { arrow: true }),
          seg([-3.8, 4], [-3.8, 0], { arrow: true }),
          seg([12.8, 2], [12.8, 4], { arrow: true }),
          seg([12.8, 2], [12.8, 0], { arrow: true }),
          txt([-3.8, 4], '10', 'w'),
          txt([12.8, 2], '5', 'e'),
          txt([0, -0.8], '1', 's'),
          txt([9, -0.8], '2', 's'),
        ],
      },
    },
  ),
  past(
    123,
    'att-binomial',
    4,
    mcn(
      T(
        "$\\left(x+\\frac{1}{y}\\right)^n$ yoyilmasining boshidan to'rtinchi va oxiridan to'rtinchi hadlari koeffitsiyentlarining ko'paytmasi $14400$ ga teng. Yoyilmaning eng katta koeffitsiyentini toping.",
        'Произведение коэффициентов четвёртого с начала и четвёртого с конца членов разложения $\\left(x+\\frac{1}{y}\\right)^n$ равно $14400$. Найдите наибольший коэффициент разложения.',
        'In the expansion of $\\left(x+\\frac{1}{y}\\right)^n$ the product of the coefficients of the fourth term from the beginning and the fourth term from the end is $14400$. Find the greatest coefficient of the expansion.',
      ),
      252,
      [120, 210, 462],
      [
        T(
          "Boshidan to'rtinchi hadning koeffitsiyenti $C_n^3$, oxiridan to'rtinchisiniki $C_n^{n-3}=C_n^3$.",
          'Коэффициент четвёртого члена с начала $C_n^3$, четвёртого с конца $C_n^{n-3}=C_n^3$.',
          'The fourth coefficient from the beginning is $C_n^3$ and from the end $C_n^{n-3}=C_n^3$.',
        ),
        S('$\\left(C_n^3\\right)^2=14400\\Rightarrow C_n^3=120$'),
        T(
          '$\\frac{n(n-1)(n-2)}{6}=120\\Rightarrow n(n-1)(n-2)=720=10\\cdot 9\\cdot 8$, demak $n=10$.',
          '$\\frac{n(n-1)(n-2)}{6}=120\\Rightarrow n(n-1)(n-2)=720=10\\cdot 9\\cdot 8$, значит $n=10$.',
          '$\\frac{n(n-1)(n-2)}{6}=120\\Rightarrow n(n-1)(n-2)=720=10\\cdot 9\\cdot 8$, so $n=10$.',
        ),
        T(
          "$n$ juft bo'lsa, eng katta koeffitsiyent o'rtada: $C_{10}^5=252$.",
          'При чётном $n$ наибольший коэффициент — средний: $C_{10}^5=252$.',
          'For even $n$ the middle coefficient is the greatest: $C_{10}^5=252$.',
        ),
      ],
      H(
        T(
          'Boshidan va oxiridan bir xil uzoqlikdagi hadlarning binomial koeffitsiyentlari teng.',
          'Биномиальные коэффициенты членов, равноудалённых от начала и конца, равны.',
          'Binomial coefficients equally far from the beginning and the end are equal.',
        ),
        T(
          '$C_n^3$ ning qiymatini toping, undan $n$ ni aniqlang.',
          'Найдите значение $C_n^3$, а по нему $n$.',
          'Find the value of $C_n^3$ and from it $n$.',
        ),
        S('$n(n-1)(n-2)=720,\\quad\\max=C_n^{n/2}$'),
      ),
      `(lambda m: ((1+x)**m).expand().coeff(x,m//2))([s for s in ${pyRange(3, 30)} if (s*(s-1)*(s-2))**2==14400*36][0])`,
    ),
  ),
  past(
    124,
    'att-trigonometry',
    3,
    mcn(
      T(
        '$\\cos 2x-5\\sin x-3=0$ tenglamaning $\\left[-\\frac{\\pi}{2};\\pi\\right]$ kesmada nechta ildizi bor?',
        'Сколько корней имеет уравнение $\\cos 2x-5\\sin x-3=0$ на отрезке $\\left[-\\frac{\\pi}{2};\\pi\\right]$?',
        'How many roots does $\\cos 2x-5\\sin x-3=0$ have on $\\left[-\\frac{\\pi}{2},\\pi\\right]$?',
      ),
      1,
      [2, 3, 4],
      [
        S(
          '$\\cos 2x=1-2\\sin^2x\\Rightarrow 1-2\\sin^2x-5\\sin x-3=0\\Rightarrow 2\\sin^2x+5\\sin x+2=0$',
        ),
        T(
          '$\\sin x=t$: $2t^2+5t+2=0$, $t_1=-\\frac{1}{2}$, $t_2=-2$. $t_2$ mos kelmaydi, chunki $|\\sin x|\\le 1$.',
          '$\\sin x=t$: $2t^2+5t+2=0$, $t_1=-\\frac{1}{2}$, $t_2=-2$. $t_2$ не подходит, так как $|\\sin x|\\le 1$.',
          '$\\sin x=t$: $2t^2+5t+2=0$, $t_1=-\\frac{1}{2}$, $t_2=-2$. $t_2$ is rejected because $|\\sin x|\\le 1$.',
        ),
        T(
          "$\\sin x=-\\frac{1}{2}$. $[0;\\pi]$ da sinus manfiy emas; $\\left[-\\frac{\\pi}{2};0\\right]$ da sinus o'sadi, shuning uchun bitta ildiz: $x=-\\frac{\\pi}{6}$.",
          '$\\sin x=-\\frac{1}{2}$. На $[0;\\pi]$ синус неотрицателен; на $\\left[-\\frac{\\pi}{2};0\\right]$ он возрастает, поэтому корень один: $x=-\\frac{\\pi}{6}$.',
          '$\\sin x=-\\frac{1}{2}$. On $[0,\\pi]$ the sine is not negative; on $\\left[-\\frac{\\pi}{2},0\\right]$ it increases, so there is one root: $x=-\\frac{\\pi}{6}$.',
        ),
      ],
      H(
        T(
          '$\\cos 2x$ ni $\\sin x$ orqali yozing.',
          'Выразите $\\cos 2x$ через $\\sin x$.',
          'Write $\\cos 2x$ through $\\sin x$.',
        ),
        T(
          "$t=\\sin x$ ga nisbatan kvadrat tenglama hosil bo'ladi; $|t|\\le 1$ ni unutmang.",
          'Получится квадратное уравнение относительно $t=\\sin x$; помните, что $|t|\\le 1$.',
          'You get a quadratic in $t=\\sin x$; remember $|t|\\le 1$.',
        ),
        T(
          '$\\sin x=-\\frac{1}{2}$ ning berilgan kesmadagi yechimlarini sanang.',
          'Сосчитайте решения $\\sin x=-\\frac{1}{2}$ на данном отрезке.',
          'Count the solutions of $\\sin x=-\\frac{1}{2}$ on the given interval.',
        ),
      ),
      `[1 for k in ${pyRange(-6, 12)} if cos(2*k*pi/12)-5*sin(k*pi/12)-3==0].count(1)`,
    ),
  ),
  past(
    125,
    'att-numbers',
    2,
    mcn(
      T(
        "$5^{70}+7^{50}$ yig'indini $12$ ga bo'lgandagi qoldiqni toping.",
        'Найдите остаток от деления суммы $5^{70}+7^{50}$ на $12$.',
        'Find the remainder when $5^{70}+7^{50}$ is divided by $12$.',
      ),
      2,
      [0, 1, 4],
      [
        S(
          '$5^2=25\\equiv 1\\pmod{12}\\Rightarrow 5^{70}=\\left(5^2\\right)^{35}\\equiv 1\\pmod{12}$',
        ),
        S(
          '$7^2=49\\equiv 1\\pmod{12}\\Rightarrow 7^{50}=\\left(7^2\\right)^{25}\\equiv 1\\pmod{12}$',
        ),
        T(
          "Yig'indining qoldig'i: $1+1=2$.",
          'Остаток суммы: $1+1=2$.',
          'The remainder of the sum is $1+1=2$.',
        ),
      ],
      H(
        T(
          "$5^2$ va $7^2$ ni $12$ ga bo'lib ko'ring.",
          'Разделите $5^2$ и $7^2$ на $12$.',
          'Divide $5^2$ and $7^2$ by $12$.',
        ),
        T(
          'Ikkala daraja ham juft: ularni kvadratning darajasi qilib yozing.',
          'Оба показателя чётные: запишите степени как степени квадратов.',
          'Both exponents are even: write the powers as powers of squares.',
        ),
        S('$5^{70}=25^{35},\\quad 7^{50}=49^{25}$'),
      ),
      '(lambda v: v - 12*floor(v/12))(Integer(5)**70+Integer(7)**50)',
    ),
  ),
  past(
    126,
    'att-polyhedra',
    4,
    mc(
      T(
        "Piramidaning asosi — tomonlari $7$, $8$ va $9$ bo'lgan uchburchak. Hamma yon qirralari asos tekisligi bilan $60^\\circ$ burchak hosil qiladi. Piramida hajmini toping.",
        'Основание пирамиды — треугольник со сторонами $7$, $8$ и $9$. Все боковые рёбра образуют с плоскостью основания угол $60^\\circ$. Найдите объём пирамиды.',
        'The base of a pyramid is a triangle with sides $7$, $8$, $9$. All lateral edges make an angle of $60^\\circ$ with the base plane. Find the volume of the pyramid.',
      ),
      sqOpt(42, 3),
      [sqOpt(21, 3), sqOpt(20, 3), sqOpt(84, 3)],
      [
        T(
          "Yon qirralar bir xil og'ma, demak balandlik asosga tashqi chizilgan aylana markaziga tushadi va $H=R\\cdot\\sqrt{3}$ ($60^\\circ$ ning tangensi).",
          'Боковые рёбра одинаково наклонены, поэтому высота падает в центр описанной окружности и $H=R\\cdot\\sqrt{3}$ (тангенс $60^\\circ$).',
          'The lateral edges are equally inclined, so the height falls at the circumcentre of the base and $H=R\\cdot\\sqrt{3}$ (the tangent of $60^\\circ$).',
        ),
        T(
          "$S$ — asos yuzi. $R=\\frac{abc}{4S}$, ya'ni $S\\cdot R=\\frac{abc}{4}=\\frac{7\\cdot 8\\cdot 9}{4}=126$.",
          '$S$ — площадь основания. $R=\\frac{abc}{4S}$, то есть $S\\cdot R=\\frac{abc}{4}=\\frac{7\\cdot 8\\cdot 9}{4}=126$.',
          'Let $S$ be the base area. $R=\\frac{abc}{4S}$, so $S\\cdot R=\\frac{abc}{4}=\\frac{7\\cdot 8\\cdot 9}{4}=126$.',
        ),
        S(
          '$V=\\frac{1}{3}S\\cdot H=\\frac{1}{3}\\cdot S\\cdot R\\cdot\\sqrt{3}=\\frac{126\\sqrt{3}}{3}=42\\sqrt{3}$',
        ),
      ],
      H(
        T(
          "Bir xil og'ma yon qirralar balandlik asosining o'rnini aniqlaydi.",
          'Одинаковый наклон боковых рёбер определяет основание высоты.',
          'Equal inclination of the lateral edges fixes the foot of the height.',
        ),
        T(
          '$R=\\frac{abc}{4S}$ formulasidan foydalaning; $S$ ni alohida hisoblash shart emas.',
          'Используйте формулу $R=\\frac{abc}{4S}$; отдельно вычислять $S$ не обязательно.',
          'Use $R=\\frac{abc}{4S}$; you do not have to compute $S$ separately.',
        ),
        S('$V=\\frac{1}{3}\\cdot\\frac{abc}{4}\\cdot\\sqrt{3}$'),
      ),
      '(lambda s: Rational(1,3)*s*(7*8*9/(4*s))*tan(pi/3))(sqrt(12*(12-7)*(12-8)*(12-9)))',
      '42*sqrt(3)',
    ),
  ),
  past(
    127,
    'att-expressions',
    3,
    mcn(
      T(
        "$(x^2-1)\\cdot P(x)+ax+b=3x^5-5x^3+4$ ayniyat bo'lsa ($P(x)$ — ko'phad, $a$ va $b$ — haqiqiy sonlar), $a\\cdot b$ ni toping.",
        'Верно тождество $(x^2-1)\\cdot P(x)+ax+b=3x^5-5x^3+4$, где $P(x)$ — многочлен, $a$ и $b$ — действительные числа. Найдите $a\\cdot b$.',
        'The identity $(x^2-1)\\cdot P(x)+ax+b=3x^5-5x^3+4$ holds, where $P(x)$ is a polynomial and $a$, $b$ are real numbers. Find $a\\cdot b$.',
      ),
      -8,
      [8, -6, 6],
      [
        T(
          "$x^2-1=0$ bo'ladigan $x=1$ va $x=-1$ ni qo'yamiz — $P(x)$ yo'qoladi.",
          'Подставим $x=1$ и $x=-1$, при которых $x^2-1=0$, — $P(x)$ исчезнет.',
          'Substitute $x=1$ and $x=-1$, where $x^2-1=0$, so $P(x)$ disappears.',
        ),
        S('$x=1:\\quad a+b=3-5+4=2$'),
        S('$x=-1:\\quad -a+b=-3+5+4=6$'),
        S('$2b=8\\Rightarrow b=4,\\quad a=2-4=-2,\\quad a\\cdot b=-8$'),
      ],
      H(
        T(
          "$P(x)$ noma'lum. Uni yo'qotadigan $x$ qiymatlari bormi?",
          '$P(x)$ неизвестен. При каких $x$ он исчезает?',
          '$P(x)$ is unknown. For which $x$ does it disappear?',
        ),
        T(
          "$x=1$ va $x=-1$ ni ayniyatning ikkala tomoniga qo'ying.",
          'Подставьте $x=1$ и $x=-1$ в обе части тождества.',
          'Substitute $x=1$ and $x=-1$ into both sides.',
        ),
        S('$a+b=2,\\quad -a+b=6$'),
      ),
      // remainder modulo x^2 = 1: 3x - 5x + 4
      '(lambda f: ((f.subs(x,1)-f.subs(x,-1))/2)*((f.subs(x,1)+f.subs(x,-1))/2))(3*x**5-5*x**3+4)',
    ),
  ),
  past(
    128,
    'att-integral',
    4,
    mcf(
      T(
        "$f(x)=\\begin{cases}x+1,& x>0\\\\ x,& x\\le 0\\end{cases}$ bo'lsa, $\\int_{-2}^{3}f(x+1)dx$ ni hisoblang.",
        'Дана функция $f(x)=\\begin{cases}x+1,& x>0\\\\ x,& x\\le 0\\end{cases}$. Вычислите $\\int_{-2}^{3}f(x+1)dx$.',
        'Let $f(x)=\\begin{cases}x+1,& x>0\\\\ x,& x\\le 0\\end{cases}$. Compute $\\int_{-2}^{3}f(x+1)dx$.',
      ),
      [23, 2],
      [
        [25, 2],
        [21, 2],
        [15, 2],
      ],
      [
        T(
          '$t=x+1$ almashtirish: $dt=dx$, chegaralar $-2\\to -1$, $3\\to 4$. Integral $\\int_{-1}^{4}f(t)dt$ ga teng.',
          'Замена $t=x+1$: $dt=dx$, пределы $-2\\to -1$, $3\\to 4$. Интеграл равен $\\int_{-1}^{4}f(t)dt$.',
          'Substitute $t=x+1$: $dt=dx$, limits $-2\\to -1$, $3\\to 4$. The integral equals $\\int_{-1}^{4}f(t)dt$.',
        ),
        T(
          "Formula $t=0$ da o'zgaradi: $\\int_{-1}^{0}t\\,dt+\\int_{0}^{4}(t+1)dt$.",
          'Формула меняется в точке $t=0$: $\\int_{-1}^{0}t\\,dt+\\int_{0}^{4}(t+1)dt$.',
          'The formula changes at $t=0$: $\\int_{-1}^{0}t\\,dt+\\int_{0}^{4}(t+1)dt$.',
        ),
        S('$-\\frac{1}{2}+\\left(\\frac{16}{2}+4\\right)=-\\frac{1}{2}+12=\\frac{23}{2}$'),
      ],
      H(
        T(
          '$t=x+1$ almashtirish bajaring va chegaralarni ham almashtiring.',
          'Сделайте замену $t=x+1$ и замените пределы.',
          'Substitute $t=x+1$ and change the limits too.',
        ),
        T(
          "Integralni funksiya formulasi o'zgaradigan nuqtada ikkiga ajrating.",
          'Разбейте интеграл в точке, где меняется формула функции.',
          'Split the integral where the formula of the function changes.',
        ),
        S('$\\int_{-1}^{0}t\\,dt+\\int_{0}^{4}(t+1)dt$'),
      ),
      '(x+1).integrate((x,-2,-1))+(x+2).integrate((x,-1,3))',
    ),
  ),
  past(
    129,
    'att-combinatorics',
    2,
    mcn(
      T(
        "Guruhda $7$ ta o'g'il bola va $4$ ta qiz bola bor. Ulardan aynan ikkitasi qiz bo'lgan $5$ kishini necha xil usulda tanlash mumkin?",
        'В группе $7$ мальчиков и $4$ девочки. Сколькими способами можно выбрать $5$ человек, среди которых ровно две девочки?',
        'A group has $7$ boys and $4$ girls. In how many ways can $5$ people be chosen so that exactly two of them are girls?',
      ),
      210,
      [41, 126, 420],
      [
        T(
          'Ikki qizni tanlash: $C_4^2=\\frac{4\\cdot 3}{2}=6$ usul.',
          'Выбор двух девочек: $C_4^2=\\frac{4\\cdot 3}{2}=6$ способов.',
          'Choosing two girls: $C_4^2=\\frac{4\\cdot 3}{2}=6$ ways.',
        ),
        T(
          "Qolgan $5-2=3$ kishi o'g'il bolalar: $C_7^3=\\frac{7\\cdot 6\\cdot 5}{6}=35$ usul.",
          'Остальные $5-2=3$ — мальчики: $C_7^3=\\frac{7\\cdot 6\\cdot 5}{6}=35$ способов.',
          'The other $5-2=3$ are boys: $C_7^3=\\frac{7\\cdot 6\\cdot 5}{6}=35$ ways.',
        ),
        T(
          "Ko'paytirish qoidasi: $6\\cdot 35=210$.",
          'Правило умножения: $6\\cdot 35=210$.',
          'Multiplication rule: $6\\cdot 35=210$.',
        ),
      ],
      H(
        T(
          "Qizlar va o'g'il bolalarni alohida tanlang.",
          'Выбирайте девочек и мальчиков отдельно.',
          'Choose the girls and the boys separately.',
        ),
        T(
          "Tanlash tartibi muhim emas — guruhlash (kombinatsiya) formulasini qo'llang.",
          'Порядок выбора не важен — примените формулу сочетаний.',
          'The order does not matter, so use combinations.',
        ),
        S('$C_4^2\\cdot C_7^3$'),
      ),
      '((1+x)**4).expand().coeff(x,2)*((1+x)**7).expand().coeff(x,3)',
    ),
  ),
  past(
    130,
    'att-quadrilaterals',
    4,
    mc(
      T(
        '$ABCD$ trapetsiyaning asoslari $AD=10$, $BC=6$. $AC+BD=40$ va $\\angle CAD=60^\\circ$. Trapetsiya yuzini toping.',
        'Основания трапеции $ABCD$: $AD=10$, $BC=6$. $AC+BD=40$ и $\\angle CAD=60^\\circ$. Найдите площадь трапеции.',
        'The bases of trapezoid $ABCD$ are $AD=10$ and $BC=6$; $AC+BD=40$ and $\\angle CAD=60^\\circ$. Find the area of the trapezoid.',
      ),
      sqOpt(84, 3),
      [sqOpt(81, 3), sqOpt(87, 3), sqOpt(90, 3)],
      [
        T(
          "$C$ dan $BD$ ga parallel to'g'ri chiziq o'tkazamiz; u $AD$ davomini $K$ da kesadi. $CK=BD$, $DK=BC=6$, $AK=16$.",
          'Проведём через $C$ прямую, параллельную $BD$; она пересечёт продолжение $AD$ в точке $K$. $CK=BD$, $DK=BC=6$, $AK=16$.',
          'Draw through $C$ the line parallel to $BD$; it meets the extension of $AD$ at $K$. $CK=BD$, $DK=BC=6$, $AK=16$.',
        ),
        T(
          '$ACK$ uchburchakning yuzi trapetsiya yuziga teng: balandliklar bir xil, $AK=AD+BC$.',
          'Площадь треугольника $ACK$ равна площади трапеции: высоты одинаковы и $AK=AD+BC$.',
          'Triangle $ACK$ has the same area as the trapezoid: equal heights and $AK=AD+BC$.',
        ),
        T(
          '$AC=d$, $CK=40-d$. Kosinuslar teoremasi: $(40-d)^2=d^2+16^2-2\\cdot 16d\\cdot\\frac{1}{2}$.',
          '$AC=d$, $CK=40-d$. Теорема косинусов: $(40-d)^2=d^2+16^2-2\\cdot 16d\\cdot\\frac{1}{2}$.',
          'Let $AC=d$, $CK=40-d$. Cosine rule: $(40-d)^2=d^2+16^2-2\\cdot 16d\\cdot\\frac{1}{2}$.',
        ),
        S('$1600-80d=256-16d\\Rightarrow 64d=1344\\Rightarrow d=21$'),
        S(
          '$S=\\frac{1}{2}\\cdot AC\\cdot AK\\cdot\\sin 60^\\circ=\\frac{1}{2}\\cdot 21\\cdot 16\\cdot\\frac{\\sqrt{3}}{2}=84\\sqrt{3}$',
        ),
      ],
      H(
        T(
          "Bir diagonalni parallel ko'chirib, tomonlari ikkala diagonal bo'lgan uchburchak hosil qiling.",
          'Параллельно перенесите одну диагональ, чтобы получить треугольник со сторонами-диагоналями.',
          'Shift one diagonal parallel to itself to get a triangle whose sides are the diagonals.',
        ),
        T(
          "Bu uchburchakning asosi $AD+BC$, yuzi trapetsiya yuziga teng. Kosinuslar teoremasini qo'llang.",
          'Основание этого треугольника $AD+BC$, а площадь равна площади трапеции. Примените теорему косинусов.',
          'Its base is $AD+BC$ and its area equals that of the trapezoid. Use the cosine rule.',
        ),
        S('$(40-d)^2=d^2+256-16d,\\quad S=\\frac{1}{2}d\\cdot 16\\cdot\\sin 60^\\circ$'),
      ),
      // C = (d/2; d*sqrt(3)/2), B = C - (6; 0), D = (10; 0)
      '(lambda d: (10+6)*d*sqrt(3)/4)([s for s in solve(Eq((x/2-16)**2+3*x**2/4,(40-x)**2),x)][0])',
      '84*sqrt(3)',
    ),
    {
      figure: {
        alt: {
          uz: "ABCD trapetsiya, AD = 10, BC = 6, diagonallari o'tkazilgan, CAD burchak 60°",
          ru: 'Трапеция ABCD, AD = 10, BC = 6, проведены диагонали, угол CAD равен 60°',
          en: 'Trapezoid ABCD with AD = 10, BC = 6, both diagonals drawn, angle CAD is 60°',
        },
        items: [
          poly([
            [0, 0],
            [4.5, 18.187],
            [10.5, 18.187],
            [10, 0],
          ]),
          seg([0, 0], [10.5, 18.187]),
          seg([4.5, 18.187], [10, 0]),
          { t: 'angle', v: [0, 0], a: [10, 0], b: [10.5, 18.187], s: '60°' },
          txt([0, 0], 'A', 'sw'),
          txt([4.5, 18.187], 'B', 'nw'),
          txt([10.5, 18.187], 'C', 'ne'),
          txt([10, 0], 'D', 'se'),
          txt([5, 0], '10', 's'),
          txt([7.5, 18.187], '6', 'n'),
        ],
      },
    },
  ),
  past(
    131,
    'att-numbers',
    3,
    mcn(
      T(
        '$M$ va $N$ natural sonlar uchun $\\text{EKUB}(M;N)=24$ va $M+N=264$. $|M-N|$ ning eng kichik qiymatini toping.',
        'Для натуральных чисел $M$ и $N$ $\\text{НОД}(M;N)=24$ и $M+N=264$. Найдите наименьшее значение $|M-N|$.',
        'For natural numbers $M$ and $N$, $\\gcd(M,N)=24$ and $M+N=264$. Find the least value of $|M-N|$.',
      ),
      24,
      [12, 36, 48],
      [
        T(
          "$M=24m$, $N=24n$, bu yerda $m$ va $n$ o'zaro tub.",
          '$M=24m$, $N=24n$, где $m$ и $n$ взаимно просты.',
          'Write $M=24m$, $N=24n$ with $m$ and $n$ coprime.',
        ),
        S('$24(m+n)=264\\Rightarrow m+n=11$'),
        T(
          "$|M-N|=24|m-n|$. Yig'indi toq, demak $m\\ne n$ va eng yaqin juftlik $m=5$, $n=6$ (o'zaro tub).",
          '$|M-N|=24|m-n|$. Сумма нечётна, значит $m\\ne n$, и ближайшая пара $m=5$, $n=6$ (взаимно просты).',
          '$|M-N|=24|m-n|$. The sum is odd, so $m\\ne n$ and the closest pair is $m=5$, $n=6$ (coprime).',
        ),
        T(
          'Eng kichik qiymat: $24\\cdot|5-6|=24$ (sonlar $120$ va $144$).',
          'Наименьшее значение: $24\\cdot|5-6|=24$ (числа $120$ и $144$).',
          'The least value is $24\\cdot|5-6|=24$ (the numbers are $120$ and $144$).',
        ),
      ],
      H(
        T(
          'Sonlarni EKUB orqali yozing: $M=24m$, $N=24n$.',
          'Запишите числа через НОД: $M=24m$, $N=24n$.',
          'Write the numbers through the GCD: $M=24m$, $N=24n$.',
        ),
        T(
          "$m+n$ ni toping va o'zaro tub, bir-biriga eng yaqin juftlikni tanlang.",
          'Найдите $m+n$ и выберите ближайшую друг к другу взаимно простую пару.',
          'Find $m+n$ and choose the closest coprime pair.',
        ),
        S('$m+n=11,\\quad |M-N|=24|m-n|$'),
      ),
      `min([abs(264-2*x) for x in ${pyRange(110, 154)} if Integer(x).gcd(264-x)==24])`,
    ),
  ),
  past(
    132,
    'att-trigonometry',
    3,
    mc(
      T(
        "Mulohazalarning qaysilari to'g'ri?\n1) To'g'ri burchakli uchburchakda $P=2(c+r)$ ($P$ — perimetr, $c$ — gipotenuza, $r$ — ichki chizilgan aylana radiusi).\n2) $\\sin x+\\sin y=2\\sin\\frac{x+y}{2}\\cos\\frac{x+y}{2}$\n3) $\\cos x\\cos y-\\sin x\\sin y=\\cos(x+y)$",
        'Какие утверждения верны?\n1) В прямоугольном треугольнике $P=2(c+r)$ ($P$ — периметр, $c$ — гипотенуза, $r$ — радиус вписанной окружности).\n2) $\\sin x+\\sin y=2\\sin\\frac{x+y}{2}\\cos\\frac{x+y}{2}$\n3) $\\cos x\\cos y-\\sin x\\sin y=\\cos(x+y)$',
        'Which statements are true?\n1) In a right triangle $P=2(c+r)$ ($P$ is the perimeter, $c$ the hypotenuse, $r$ the inradius).\n2) $\\sin x+\\sin y=2\\sin\\frac{x+y}{2}\\cos\\frac{x+y}{2}$\n3) $\\cos x\\cos y-\\sin x\\sin y=\\cos(x+y)$',
      ),
      opt(
        "1 — to'g'ri, 2 — noto'g'ri, 3 — to'g'ri",
        '1 — верно, 2 — неверно, 3 — верно',
        '1 — true, 2 — false, 3 — true',
      ),
      [
        opt(
          "1 — to'g'ri, 2 — to'g'ri, 3 — noto'g'ri",
          '1 — верно, 2 — верно, 3 — неверно',
          '1 — true, 2 — true, 3 — false',
        ),
        opt(
          "1 — noto'g'ri, 2 — to'g'ri, 3 — to'g'ri",
          '1 — неверно, 2 — верно, 3 — верно',
          '1 — false, 2 — true, 3 — true',
        ),
        opt(
          "1 — to'g'ri, 2 — to'g'ri, 3 — to'g'ri",
          '1 — верно, 2 — верно, 3 — верно',
          '1 — true, 2 — true, 3 — true',
        ),
      ],
      [
        T(
          "1) To'g'ri burchakli uchburchakda $r=\\frac{a+b-c}{2}$, ya'ni $a+b=c+2r$. $P=a+b+c=2c+2r=2(c+r)$ — to'g'ri.",
          '1) В прямоугольном треугольнике $r=\\frac{a+b-c}{2}$, то есть $a+b=c+2r$. $P=a+b+c=2c+2r=2(c+r)$ — верно.',
          '1) In a right triangle $r=\\frac{a+b-c}{2}$, so $a+b=c+2r$ and $P=a+b+c=2c+2r=2(c+r)$: true.',
        ),
        T(
          "2) $x=y=\\frac{\\pi}{2}$ da chap tomon $2$, o'ng tomon $2\\sin\\frac{\\pi}{2}\\cos\\frac{\\pi}{2}=0$ — noto'g'ri. To'g'ri formula: $\\sin x+\\sin y=2\\sin\\frac{x+y}{2}\\cos\\frac{x-y}{2}$.",
          '2) При $x=y=\\frac{\\pi}{2}$ слева $2$, справа $2\\sin\\frac{\\pi}{2}\\cos\\frac{\\pi}{2}=0$ — неверно. Правильная формула: $\\sin x+\\sin y=2\\sin\\frac{x+y}{2}\\cos\\frac{x-y}{2}$.',
          '2) At $x=y=\\frac{\\pi}{2}$ the left side is $2$ and the right side $2\\sin\\frac{\\pi}{2}\\cos\\frac{\\pi}{2}=0$: false. The correct formula is $\\sin x+\\sin y=2\\sin\\frac{x+y}{2}\\cos\\frac{x-y}{2}$.',
        ),
        T(
          "3) Bu yig'indi kosinusi formulasi — to'g'ri.",
          '3) Это формула косинуса суммы — верно.',
          '3) This is the cosine of a sum: true.',
        ),
      ],
      H(
        T(
          "Har bir formulani alohida tekshiring; noto'g'risini topish uchun qulay son qo'ying.",
          'Проверьте каждую формулу отдельно; чтобы найти неверную, подставьте удобные числа.',
          'Check each formula separately; to find a false one substitute convenient values.',
        ),
        T(
          "To'g'ri burchakli uchburchakda $r=\\frac{a+b-c}{2}$. Ikkinchi formulada $x=y$ ni sinab ko'ring.",
          'В прямоугольном треугольнике $r=\\frac{a+b-c}{2}$. Во второй формуле попробуйте $x=y$.',
          'In a right triangle $r=\\frac{a+b-c}{2}$. In the second formula try $x=y$.',
        ),
        S('$\\sin x+\\sin y=2\\sin\\frac{x+y}{2}\\cos\\frac{x-y}{2}$'),
      ),
    ),
  ),
  past(
    133,
    'att-quadrilaterals',
    4,
    mcf(
      T(
        "$ABCD$ parallelogrammning $A$ o'tkir burchagi bissektrisasi $BC$ tomonni $N$ nuqtada, $BD$ diagonalni $M$ nuqtada kesadi. $AB=6$, $NC=4$ va parallelogrammning kichik balandligi $3$ bo'lsa, $MBN$ uchburchakning yuzini toping.",
        'Биссектриса острого угла $A$ параллелограмма $ABCD$ пересекает сторону $BC$ в точке $N$, а диагональ $BD$ — в точке $M$. $AB=6$, $NC=4$, меньшая высота параллелограмма равна $3$. Найдите площадь треугольника $MBN$.',
        'The bisector of the acute angle $A$ of parallelogram $ABCD$ meets side $BC$ at $N$ and diagonal $BD$ at $M$. $AB=6$, $NC=4$ and the shorter height of the parallelogram is $3$. Find the area of triangle $MBN$.',
      ),
      [27, 8],
      [
        [27, 4],
        [9, 2],
        [45, 8],
      ],
      [
        T(
          '$\\angle BNA=\\angle NAD=\\angle BAN$ (almashinuvchi burchaklar va bissektrisa), demak $BN=AB=6$ va $BC=AD=6+4=10$.',
          '$\\angle BNA=\\angle NAD=\\angle BAN$ (накрест лежащие и биссектриса), значит $BN=AB=6$ и $BC=AD=6+4=10$.',
          '$\\angle BNA=\\angle NAD=\\angle BAN$ (alternate angles and the bisector), so $BN=AB=6$ and $BC=AD=6+4=10$.',
        ),
        T(
          'Kichik balandlik katta tomonga ($BC$ ga) tushadi: $S_{ABN}=\\frac{1}{2}\\cdot BN\\cdot 3=\\frac{1}{2}\\cdot 6\\cdot 3=9$.',
          'Меньшая высота проведена к большей стороне ($BC$): $S_{ABN}=\\frac{1}{2}\\cdot BN\\cdot 3=\\frac{1}{2}\\cdot 6\\cdot 3=9$.',
          'The shorter height is drawn to the longer side $BC$: $S_{ABN}=\\frac{1}{2}\\cdot BN\\cdot 3=\\frac{1}{2}\\cdot 6\\cdot 3=9$.',
        ),
        S(
          '$BN\\parallel AD\\Rightarrow\\triangle MBN\\sim\\triangle MDA,\\quad\\frac{NM}{MA}=\\frac{BN}{AD}=\\frac{6}{10}=\\frac{3}{5}$',
        ),
        T(
          '$MBN$ va $ABN$ uchburchaklarning $B$ dan tushirilgan balandligi umumiy, $NM=\\frac{3}{8}AN$: $S_{MBN}=\\frac{3}{8}\\cdot 9=\\frac{27}{8}$.',
          'У треугольников $MBN$ и $ABN$ общая высота из $B$, $NM=\\frac{3}{8}AN$: $S_{MBN}=\\frac{3}{8}\\cdot 9=\\frac{27}{8}$.',
          'Triangles $MBN$ and $ABN$ have a common altitude from $B$ and $NM=\\frac{3}{8}AN$: $S_{MBN}=\\frac{3}{8}\\cdot 9=\\frac{27}{8}$.',
        ),
      ],
      H(
        T(
          'Bissektrisa parallelogrammdan teng yonli uchburchak ajratadi.',
          'Биссектриса отсекает от параллелограмма равнобедренный треугольник.',
          'The bisector cuts an isosceles triangle off the parallelogram.',
        ),
        T(
          "$MBN$ va $MDA$ uchburchaklar o'xshash: $M$ nuqta $AN$ ni qanday nisbatda bo'ladi?",
          'Треугольники $MBN$ и $MDA$ подобны: в каком отношении $M$ делит $AN$?',
          'Triangles $MBN$ and $MDA$ are similar: in what ratio does $M$ divide $AN$?',
        ),
        S('$S_{MBN}=\\frac{BN}{BN+AD}\\cdot S_{ABN}$'),
      ),
      // A(0;0), B(3√3;3), N(3√3+6;3), D(10;0)
      '3*(3-(lambda s: s[y])(solve([Eq(3*x,(6+3*sqrt(3))*y),Eq(y*(3*sqrt(3)-10),3*(x-10))],[x,y])))',
    ),
    {
      figure: {
        alt: {
          uz: "ABCD parallelogramm, AN bissektrisa va BD diagonal M nuqtada kesishadi, MBN uchburchak bo'yalgan",
          ru: 'Параллелограмм ABCD, биссектриса AN и диагональ BD пересекаются в M, треугольник MBN закрашен',
          en: 'Parallelogram ABCD; the bisector AN and the diagonal BD meet at M; triangle MBN is shaded',
        },
        w: 340,
        items: [
          poly([
            [0, 0],
            [5.196, 3],
            [15.196, 3],
            [10, 0],
          ]),
          poly(
            [
              [5.196, 3],
              [11.196, 3],
              [6.998, 1.875],
            ],
            true,
          ),
          seg([0, 0], [11.196, 3]),
          seg([5.196, 3], [10, 0]),
          txt([0, 0], 'A', 'sw'),
          txt([5.196, 3], 'B', 'nw'),
          txt([15.196, 3], 'C', 'ne'),
          txt([10, 0], 'D', 'se'),
          txt([11.196, 3], 'N', 'n'),
          txt([6.998, 1.875], 'M', 's'),
          txt([2.6, 1.5], '6', 'nw'),
          txt([13.2, 3], '4', 'n'),
        ],
      },
    },
  ),
  past(
    134,
    'att-equations',
    4,
    mcn(
      T(
        "$\\frac{1}{2}\\log_3(-x-16)-\\log_3\\left(\\sqrt{-x}-4\\right)=1$ tenglamaning ildizi $x_0$ bo'lsa, $16-x_0$ ni toping.",
        'Корень уравнения $\\frac{1}{2}\\log_3(-x-16)-\\log_3\\left(\\sqrt{-x}-4\\right)=1$ равен $x_0$. Найдите $16-x_0$.',
        'The root of $\\frac{1}{2}\\log_3(-x-16)-\\log_3\\left(\\sqrt{-x}-4\\right)=1$ is $x_0$. Find $16-x_0$.',
      ),
      41,
      [39, 40, 42],
      [
        T(
          '$t=\\sqrt{-x}$ deb olamiz, $t>4$. $-x-16=t^2-16=(t-4)(t+4)$.',
          'Обозначим $t=\\sqrt{-x}$, $t>4$. $-x-16=t^2-16=(t-4)(t+4)$.',
          'Put $t=\\sqrt{-x}$, $t>4$. Then $-x-16=t^2-16=(t-4)(t+4)$.',
        ),
        T(
          "Tenglamani $2$ ga ko'paytiramiz: $\\log_3\\frac{(t-4)(t+4)}{(t-4)^2}=2\\Rightarrow\\frac{t+4}{t-4}=9$.",
          'Умножим уравнение на $2$: $\\log_3\\frac{(t-4)(t+4)}{(t-4)^2}=2\\Rightarrow\\frac{t+4}{t-4}=9$.',
          'Multiply the equation by $2$: $\\log_3\\frac{(t-4)(t+4)}{(t-4)^2}=2\\Rightarrow\\frac{t+4}{t-4}=9$.',
        ),
        T(
          '$t+4=9t-36\\Rightarrow t=5$ ($t>4$ shart bajariladi), demak $x_0=-t^2=-25$.',
          '$t+4=9t-36\\Rightarrow t=5$ (условие $t>4$ выполнено), значит $x_0=-t^2=-25$.',
          '$t+4=9t-36\\Rightarrow t=5$ (the condition $t>4$ holds), so $x_0=-t^2=-25$.',
        ),
        S('$16-x_0=16+25=41$'),
      ],
      H(
        T(
          '$t=\\sqrt{-x}$ almashtirish bajaring.',
          'Сделайте замену $t=\\sqrt{-x}$.',
          'Substitute $t=\\sqrt{-x}$.',
        ),
        T(
          "$t^2-16$ ni ko'paytuvchilarga ajrating va logarifmlar ayirmasini bitta logarifmga keltiring.",
          'Разложите $t^2-16$ на множители и сведите разность логарифмов к одному.',
          'Factor $t^2-16$ and write the difference of logarithms as one logarithm.',
        ),
        S('$\\frac{t+4}{t-4}=9,\\quad x_0=-t^2$'),
      ),
      '(lambda t: 16+t**2)([s for s in solve(Eq(x**2-16,9*(x-4)**2),x) if s>4][0])',
    ),
  ),
  past(
    135,
    'att-word-problems',
    2,
    mcn(
      T(
        "Omborda jami $50$ tonna apelsin va mandarin bor. Apelsinning $7\\%$ i, mandarinning $8\\%$ i chirigan; chirigan mevalar $3{,}8$ tonna. Omborda necha tonna apelsin bo'lgan?",
        'На складе всего $50$ тонн апельсинов и мандаринов. Испортилось $7\\%$ апельсинов и $8\\%$ мандаринов — всего $3{,}8$ тонны. Сколько тонн апельсинов было на складе?',
        'A warehouse holds $50$ tonnes of oranges and mandarins. $7\\%$ of the oranges and $8\\%$ of the mandarins have gone bad, $3.8$ tonnes in total. How many tonnes of oranges were there?',
      ),
      20,
      [24, 25, 30],
      [
        T(
          "Apelsin $x$ tonna bo'lsin, mandarin $50-x$ tonna.",
          'Пусть апельсинов $x$ тонн, тогда мандаринов $50-x$ тонн.',
          'Let there be $x$ tonnes of oranges and $50-x$ tonnes of mandarins.',
        ),
        TL2('$0{,}07x+0{,}08(50-x)=3{,}8$'),
        TL2('$4-0{,}01x=3{,}8\\Rightarrow 0{,}01x=0{,}2\\Rightarrow x=20$'),
        T(
          'Tekshirish: $20$ tonnaning $7\\%$ i $1{,}4$ tonna, $30$ tonnaning $8\\%$ i $2{,}4$ tonna, jami $3{,}8$ tonna.',
          'Проверка: $7\\%$ от $20$ т — $1{,}4$ т, $8\\%$ от $30$ т — $2{,}4$ т, вместе $3{,}8$ т.',
          'Check: $7\\%$ of $20$ t is $1.4$ t, $8\\%$ of $30$ t is $2.4$ t, together $3.8$ t.',
        ),
      ],
      H(
        T(
          "Bitta noma'lum kiriting: apelsin $x$, mandarin $50-x$.",
          'Введите одно неизвестное: апельсины $x$, мандарины $50-x$.',
          'Use one unknown: oranges $x$, mandarins $50-x$.',
        ),
        T(
          'Chirigan mevalar massasini ikki qismga ajratib yozing.',
          'Запишите массу испорченных фруктов как сумму двух частей.',
          'Write the mass of the bad fruit as a sum of two parts.',
        ),
        TL2('$0{,}07x+0{,}08(50-x)=3{,}8$'),
      ),
      '(lambda s: s[x])(solve([Eq(x+y,50),Eq(7*x+8*y,380)],[x,y]))',
    ),
  ),
  past(
    136,
    'att-triangles',
    3,
    mcn(
      T(
        "Rasmdagi ikki to'g'ri chiziq parallel, $\\beta$ bilan belgilangan ikki burchak teng, $\\gamma$ bilan belgilangan ikki burchak ham teng. $\\alpha$ burchak necha gradus?",
        'Две прямые на рисунке параллельны, два угла, отмеченные $\\beta$, равны, и два угла, отмеченные $\\gamma$, тоже равны. Сколько градусов составляет угол $\\alpha$?',
        'The two lines in the picture are parallel; the two angles marked $\\beta$ are equal and so are the two marked $\\gamma$. How many degrees is the angle $\\alpha$?',
      ),
      50,
      [10, 25, 40],
      [
        T(
          "$100^\\circ$ li burchak uchidan berilganlarga parallel to'g'ri chiziq o'tkazamiz.",
          'Через вершину угла $100^\\circ$ проведём прямую, параллельную данным.',
          'Draw a line parallel to the given ones through the vertex of the $100^\\circ$ angle.',
        ),
        T(
          'U burchakni $2\\beta$ va $2\\gamma$ ga ajratadi (almashinuvchi burchaklar): $2\\beta+2\\gamma=100^\\circ$.',
          'Она делит этот угол на $2\\beta$ и $2\\gamma$ (накрест лежащие углы): $2\\beta+2\\gamma=100^\\circ$.',
          'It splits the angle into $2\\beta$ and $2\\gamma$ (alternate angles): $2\\beta+2\\gamma=100^\\circ$.',
        ),
        T(
          "Xuddi shunday $\\alpha$ burchak uchidan o'tgan parallel to'g'ri chiziq uni $\\beta$ va $\\gamma$ ga ajratadi: $\\alpha=\\beta+\\gamma$.",
          'Точно так же прямая через вершину угла $\\alpha$ делит его на $\\beta$ и $\\gamma$: $\\alpha=\\beta+\\gamma$.',
          'In the same way a parallel through the vertex of $\\alpha$ splits it into $\\beta$ and $\\gamma$: $\\alpha=\\beta+\\gamma$.',
        ),
        S('$\\alpha=\\frac{100^\\circ}{2}=50^\\circ$'),
      ],
      H(
        T(
          "Ikkala ichki uchdan ham berilgan to'g'ri chiziqlarga parallel chiziq o'tkazing.",
          'Проведите через обе внутренние вершины прямые, параллельные данным.',
          'Draw parallels to the given lines through both inner vertices.',
        ),
        T(
          'Almashinuvchi burchaklar yordamida $100^\\circ$ ni $\\beta$ va $\\gamma$ orqali yozing.',
          'Выразите $100^\\circ$ через $\\beta$ и $\\gamma$ (накрест лежащие углы).',
          'Use alternate angles to write $100^\\circ$ through $\\beta$ and $\\gamma$.',
        ),
        S('$2\\beta+2\\gamma=100^\\circ,\\quad\\alpha=\\beta+\\gamma$'),
      ),
      '(lambda s: s[a]+b)(solve([Eq(2*a+2*b,100)],[a])).subs(b,17)',
    ),
    {
      figure: {
        alt: {
          uz: "Ikki parallel to'g'ri chiziq; yuqori va pastki nuqtalardan ikkitadan kesma chiqib, chapda α va o'rtada 100° burchak hosil qiladi",
          ru: 'Две параллельные прямые; из точек на них выходят по два отрезка, образуя слева угол α и в середине угол 100°',
          en: 'Two parallel lines; two segments from a point on each meet to form the angle α on the left and 100° in the middle',
        },
        w: 320,
        items: [
          seg([-3, 6], [9, 6]),
          seg([-3, 0], [9, 0]),
          seg([6, 6], [-0.394, 2.6]),
          seg([-0.394, 2.6], [6.041, 0]),
          seg([6, 6], [3.565, 2.391]),
          seg([3.565, 2.391], [6.041, 0]),
          { t: 'angle', v: [6, 6], a: [-3, 6], b: [-0.394, 2.6], s: 'β' },
          { t: 'angle', v: [6, 6], a: [-0.394, 2.6], b: [3.565, 2.391], s: 'β' },
          { t: 'angle', v: [6.041, 0], a: [-3, 0], b: [-0.394, 2.6], n: 2, s: 'γ' },
          { t: 'angle', v: [6.041, 0], a: [-0.394, 2.6], b: [3.565, 2.391], n: 2, s: 'γ' },
          { t: 'angle', v: [-0.394, 2.6], a: [6, 6], b: [6.041, 0], s: 'α' },
          { t: 'angle', v: [3.565, 2.391], a: [6, 6], b: [6.041, 0], s: '100°' },
        ],
      },
    },
  ),
  past(
    137,
    'att-circles',
    3,
    mcn(
      T(
        "Muntazam oltiburchak doiraga ichki chizilgan. Doiraning oltiburchakdan tashqaridagi (bo'yalgan) qismining yuzi $4\\pi-6\\sqrt{3}$. Oltiburchak perimetrini toping.",
        'Правильный шестиугольник вписан в круг. Площадь закрашенной части круга вне шестиугольника равна $4\\pi-6\\sqrt{3}$. Найдите периметр шестиугольника.',
        'A regular hexagon is inscribed in a disc. The shaded part of the disc outside the hexagon has area $4\\pi-6\\sqrt{3}$. Find the perimeter of the hexagon.',
      ),
      12,
      [6, 9, 15],
      [
        T(
          "Doira radiusi $R$ bo'lsa, unga ichki chizilgan muntazam oltiburchakning tomoni ham $R$; u $6$ ta muntazam uchburchakdan iborat: $S_6=6\\cdot\\frac{R^2\\sqrt{3}}{4}=\\frac{3\\sqrt{3}}{2}R^2$.",
          'Если радиус круга $R$, то сторона вписанного правильного шестиугольника тоже $R$; он состоит из $6$ правильных треугольников: $S_6=6\\cdot\\frac{R^2\\sqrt{3}}{4}=\\frac{3\\sqrt{3}}{2}R^2$.',
          'If the radius is $R$, the side of the inscribed regular hexagon is also $R$; it consists of $6$ equilateral triangles: $S_6=6\\cdot\\frac{R^2\\sqrt{3}}{4}=\\frac{3\\sqrt{3}}{2}R^2$.',
        ),
        T(
          "Bo'yalgan yuza: $\\pi R^2-\\frac{3\\sqrt{3}}{2}R^2=R^2\\left(\\pi-\\frac{3\\sqrt{3}}{2}\\right)$.",
          'Закрашенная площадь: $\\pi R^2-\\frac{3\\sqrt{3}}{2}R^2=R^2\\left(\\pi-\\frac{3\\sqrt{3}}{2}\\right)$.',
          'Shaded area: $\\pi R^2-\\frac{3\\sqrt{3}}{2}R^2=R^2\\left(\\pi-\\frac{3\\sqrt{3}}{2}\\right)$.',
        ),
        T(
          '$4\\pi-6\\sqrt{3}=4\\left(\\pi-\\frac{3\\sqrt{3}}{2}\\right)$, demak $R^2=4$, $R=2$.',
          '$4\\pi-6\\sqrt{3}=4\\left(\\pi-\\frac{3\\sqrt{3}}{2}\\right)$, значит $R^2=4$, $R=2$.',
          '$4\\pi-6\\sqrt{3}=4\\left(\\pi-\\frac{3\\sqrt{3}}{2}\\right)$, so $R^2=4$, $R=2$.',
        ),
        S('$P=6R=6\\cdot 2=12$'),
      ],
      H(
        T(
          "Bo'yalgan yuza — doira va oltiburchak yuzlarining ayirmasi.",
          'Закрашенная площадь — разность площадей круга и шестиугольника.',
          'The shaded area is the disc minus the hexagon.',
        ),
        T(
          'Ichki chizilgan muntazam oltiburchakning tomoni radiusga teng.',
          'Сторона вписанного правильного шестиугольника равна радиусу.',
          'The side of an inscribed regular hexagon equals the radius.',
        ),
        S('$R^2\\left(\\pi-\\frac{3\\sqrt{3}}{2}\\right)=4\\pi-6\\sqrt{3},\\quad P=6R$'),
      ),
      '6*sqrt(solve(Eq(6*(pi*x/6-x*sin(pi/3)/2),4*pi-6*sqrt(3)),x)[0])',
    ),
    {
      figure: {
        alt: {
          uz: "Doiraga ichki chizilgan muntazam oltiburchak, doiraning undan tashqari qismi bo'yalgan",
          ru: 'Правильный шестиугольник, вписанный в круг; часть круга вне шестиугольника закрашена',
          en: 'A regular hexagon inscribed in a disc; the part of the disc outside it is shaded',
        },
        w: 230,
        items: [
          { t: 'circle', c: [0, 0], r: 2 },
          poly(HEX),
          ...HEX.map(
            (_, i): FigureItem => ({
              t: 'curve',
              shade: true,
              p: arcPts([0, 0], 2, 2, 60 * i, 60 * i + 60, 12),
            }),
          ),
        ],
      },
    },
  ),
  past(
    138,
    'att-triangles',
    3,
    mc(
      T(
        "Ikki uchburchakning asoslari bir to'g'ri chiziqda yotadi. Chap uchburchakda burchaklar $10^\\circ$ va $110^\\circ$, o'ng uchburchakda $20^\\circ$ va $100^\\circ$ (rasm). Ularning umumiy (bo'yalgan) qismining asosi $4$. Shu qismning yuzini toping.",
        'Основания двух треугольников лежат на одной прямой. В левом треугольнике углы $10^\\circ$ и $110^\\circ$, в правом $20^\\circ$ и $100^\\circ$ (рисунок). Основание их общей (закрашенной) части равно $4$. Найдите её площадь.',
        'The bases of two triangles lie on one line. The left triangle has angles $10^\\circ$ and $110^\\circ$, the right one $20^\\circ$ and $100^\\circ$ (see the picture). The base of their common (shaded) part is $4$. Find its area.',
      ),
      sqOpt(4, 3),
      [sqOpt(8, 3), sqOpt(6, 3), sqOpt(12, 3)],
      [
        T(
          'Chap uchburchakning uchinchi burchagi: $180^\\circ-10^\\circ-110^\\circ=60^\\circ$.',
          'Третий угол левого треугольника: $180^\\circ-10^\\circ-110^\\circ=60^\\circ$.',
          'Third angle of the left triangle: $180^\\circ-10^\\circ-110^\\circ=60^\\circ$.',
        ),
        T(
          "O'ng uchburchakning uchinchi burchagi: $180^\\circ-20^\\circ-100^\\circ=60^\\circ$.",
          'Третий угол правого треугольника: $180^\\circ-20^\\circ-100^\\circ=60^\\circ$.',
          'Third angle of the right triangle: $180^\\circ-20^\\circ-100^\\circ=60^\\circ$.',
        ),
        T(
          "Bu ikki burchak bo'yalgan uchburchakning asosidagi burchaklardir, demak u muntazam va tomoni $4$.",
          'Эти два угла — углы при основании закрашенного треугольника, поэтому он правильный со стороной $4$.',
          'These two angles are the base angles of the shaded triangle, so it is equilateral with side $4$.',
        ),
        S('$S=\\frac{4^2\\sqrt{3}}{4}=4\\sqrt{3}$'),
      ],
      H(
        T(
          "Bo'yalgan uchburchakning asosidagi burchaklari ikki uchburchakning uchinchi burchaklaridir.",
          'Углы при основании закрашенного треугольника — третьи углы двух треугольников.',
          'The base angles of the shaded triangle are the third angles of the two triangles.',
        ),
        T(
          "Uchburchak burchaklari yig'indisi $180^\\circ$ ekanidan foydalaning.",
          'Используйте, что сумма углов треугольника равна $180^\\circ$.',
          'Use the fact that the angles of a triangle add up to $180^\\circ$.',
        ),
        T(
          'Muntazam uchburchak yuzi: $\\frac{a^2\\sqrt{3}}{4}$.',
          'Площадь правильного треугольника: $\\frac{a^2\\sqrt{3}}{4}$.',
          'Area of an equilateral triangle: $\\frac{a^2\\sqrt{3}}{4}$.',
        ),
      ),
      '(lambda a,b: 16*sin(a)*sin(b)/(2*sin(a+b)))(pi*(180-10-110)/180,pi*(180-20-100)/180)',
      '4*sqrt(3)',
    ),
    {
      figure: {
        alt: {
          uz: "Asoslari bir to'g'ri chiziqda yotgan ikki uchburchak kesishadi; umumiy qismi asosi 4 bo'lgan bo'yalgan uchburchak",
          ru: 'Два пересекающихся треугольника с основаниями на одной прямой; общая часть — закрашенный треугольник с основанием 4',
          en: 'Two overlapping triangles with bases on one line; the common part is a shaded triangle with base 4',
        },
        w: 320,
        items: [
          poly([[-1, 0], [4, 0], L138]),
          poly([[0, 0], [6, 0], R138]),
          poly(
            [
              [0, 0],
              [4, 0],
              [2, 3.464],
            ],
            true,
          ),
          { t: 'angle', v: [-1, 0], a: [4, 0], b: L138 },
          { t: 'angle', v: [6, 0], a: [0, 0], b: R138 },
          txt(L138, '10°', 'n'),
          txt(R138, '20°', 'n'),
          txt([-1, 0], '110°', 'w'),
          txt([6, 0], '100°', 'e'),
          txt([2, 0], '4', 's'),
        ],
      },
    },
  ),
  past(
    139,
    'att-word-problems',
    3,
    mcn(
      T(
        "$A$ va $B$ shaharlar orasi $40$ km. Ikki piyoda bir vaqtda bir-biriga qarab yo'lga chiqdi: birinchisi $A$ dan, ikkinchisi $B$ dan. Ikkinchi piyoda $A$ ga birinchisi $B$ ga yetganidan $100$ minut keyin yetdi. Birinchisining tezligi ikkinchisinikidan $2$ km/soat ortiq bo'lsa, birinchi piyodaning tezligini (km/soat) toping.",
        'Расстояние между городами $A$ и $B$ — $40$ км. Два пешехода одновременно вышли навстречу друг другу: первый из $A$, второй из $B$. Второй пришёл в $A$ через $100$ минут после того, как первый пришёл в $B$. Скорость первого на $2$ км/ч больше. Найдите скорость первого пешехода (км/ч).',
        'Cities $A$ and $B$ are $40$ km apart. Two walkers start towards each other at the same time, the first from $A$ and the second from $B$. The second reaches $A$ $100$ minutes after the first reaches $B$. The first is $2$ km/h faster. Find the speed of the first walker (km/h).',
      ),
      8,
      [6, 10, 12],
      [
        T(
          'Birinchi piyodaning tezligi $v$, ikkinchisiniki $v-2$. $100$ minut $=\\frac{5}{3}$ soat.',
          'Скорость первого $v$, второго $v-2$. $100$ минут $=\\frac{5}{3}$ часа.',
          'Let the first walk at $v$ and the second at $v-2$. $100$ minutes $=\\frac{5}{3}$ hours.',
        ),
        S('$\\frac{40}{v-2}-\\frac{40}{v}=\\frac{5}{3}$'),
        S('$\\frac{80}{v(v-2)}=\\frac{5}{3}\\Rightarrow v(v-2)=48\\Rightarrow v^2-2v-48=0$'),
        T(
          '$v_1=8$, $v_2=-6$. Tezlik musbat, demak $v=8$ km/soat (tekshirish: $\\frac{40}{6}-\\frac{40}{8}=\\frac{5}{3}$).',
          '$v_1=8$, $v_2=-6$. Скорость положительна, значит $v=8$ км/ч (проверка: $\\frac{40}{6}-\\frac{40}{8}=\\frac{5}{3}$).',
          '$v_1=8$, $v_2=-6$. The speed is positive, so $v=8$ km/h (check: $\\frac{40}{6}-\\frac{40}{8}=\\frac{5}{3}$).',
        ),
      ],
      H(
        T(
          "Ikkalasi ham butun $40$ km ni o'tadi; vaqtlar farqi ma'lum.",
          'Оба проходят все $40$ км; известна разность времён.',
          'Both cover the whole $40$ km and the difference of their times is known.',
        ),
        T(
          'Minutni soatga aylantiring va vaqtlar ayirmasini yozing.',
          'Переведите минуты в часы и запишите разность времён.',
          'Convert minutes to hours and write the difference of the times.',
        ),
        S('$\\frac{40}{v-2}-\\frac{40}{v}=\\frac{5}{3}$'),
      ),
      '[s for s in solve(Eq(40/(x-2)-40/x,Rational(100,60)),x) if s>0][0]',
    ),
  ),
  past(
    140,
    'att-triangles',
    3,
    mc(
      T(
        '$ABC$ uchburchakda $BD$ — bissektrisa, $\\angle BAC=30^\\circ$, $\\angle BCA=45^\\circ$, $DC=8\\sqrt{2}$. $AD$ ni toping.',
        'В треугольнике $ABC$ $BD$ — биссектриса, $\\angle BAC=30^\\circ$, $\\angle BCA=45^\\circ$, $DC=8\\sqrt{2}$. Найдите $AD$.',
        'In triangle $ABC$, $BD$ is the bisector, $\\angle BAC=30^\\circ$, $\\angle BCA=45^\\circ$ and $DC=8\\sqrt{2}$. Find $AD$.',
      ),
      '$16$',
      ['$12$', '$14$', '$16\\sqrt{2}$'],
      [
        T(
          'Bissektrisa xossasi: $\\frac{AD}{DC}=\\frac{AB}{BC}$.',
          'Свойство биссектрисы: $\\frac{AD}{DC}=\\frac{AB}{BC}$.',
          'Angle bisector theorem: $\\frac{AD}{DC}=\\frac{AB}{BC}$.',
        ),
        T(
          'Sinuslar teoremasi: $\\frac{AB}{\\sin 45^\\circ}=\\frac{BC}{\\sin 30^\\circ}\\Rightarrow\\frac{AB}{BC}=\\frac{\\sqrt{2}/2}{1/2}=\\sqrt{2}$.',
          'Теорема синусов: $\\frac{AB}{\\sin 45^\\circ}=\\frac{BC}{\\sin 30^\\circ}\\Rightarrow\\frac{AB}{BC}=\\frac{\\sqrt{2}/2}{1/2}=\\sqrt{2}$.',
          'Sine rule: $\\frac{AB}{\\sin 45^\\circ}=\\frac{BC}{\\sin 30^\\circ}\\Rightarrow\\frac{AB}{BC}=\\frac{\\sqrt{2}/2}{1/2}=\\sqrt{2}$.',
        ),
        S('$AD=DC\\cdot\\sqrt{2}=8\\sqrt{2}\\cdot\\sqrt{2}=16$'),
      ],
      H(
        T(
          "Bissektrisa qarshisidagi tomonni yon tomonlarga proporsional bo'laklarga ajratadi.",
          'Биссектриса делит противоположную сторону пропорционально прилежащим сторонам.',
          'A bisector divides the opposite side in the ratio of the adjacent sides.',
        ),
        T(
          '$AB:BC$ nisbatni sinuslar teoremasidan toping.',
          'Найдите отношение $AB:BC$ по теореме синусов.',
          'Find $AB:BC$ from the sine rule.',
        ),
        S('$AD=DC\\cdot\\frac{\\sin 45^\\circ}{\\sin 30^\\circ}$'),
      ),
      // height 1: AB = 2, BC = sqrt(2)
      '8*sqrt(2)*sqrt(3+1)/sqrt(1+1)',
      '16',
    ),
    {
      figure: {
        alt: {
          uz: 'ABC uchburchak, BD bissektrisa, A burchak 30°, C burchak 45°, DC = 8√2',
          ru: 'Треугольник ABC с биссектрисой BD, угол A равен 30°, угол C равен 45°, DC = 8√2',
          en: 'Triangle ABC with bisector BD, angle A = 30°, angle C = 45°, DC = 8√2',
        },
        w: 320,
        items: [
          poly([
            [0, 0],
            [17.32, 10],
            [27.31, 0],
          ]),
          seg([17.32, 10], [16, 0]),
          { t: 'angle', v: [17.32, 10], a: [0, 0], b: [16, 0] },
          { t: 'angle', v: [17.32, 10], a: [16, 0], b: [27.31, 0] },
          { t: 'angle', v: [0, 0], a: [16, 0], b: [17.32, 10], s: '30°' },
          { t: 'angle', v: [27.31, 0], a: [16, 0], b: [17.32, 10], s: '45°' },
          txt([0, 0], 'A', 'w'),
          txt([17.32, 10], 'B', 'n'),
          txt([27.31, 0], 'C', 'e'),
          txt([16, 0], 'D', 's'),
          txt([8, 0], '?', 's'),
          txt([21.7, 0], '8√2', 's'),
        ],
      },
    },
  ),
];
