/** Attestation, autumn 2025: questions 1–19. */
import type { Figure, FigureItem, Pt } from '../../figure';
import { H, S, T, mcf, mcn, pyRange, sumOf } from '../../programs/bank-kit';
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

export const autumn2025p1: PastItem[] = [
  past(
    1,
    'att-integral',
    4,
    mc(
      T(
        "$f(x)=ke^{x/2}$ $(k>0)$ funksiya grafigi, koordinata o'qlari va $x=2$ to'g'ri chiziq bilan chegaralangan soha $Ox$ o'qi atrofida aylantirildi. Hosil bo'lgan jismning hajmi son jihatdan shu sohaning yuziga teng bo'lsa, $k$ ni toping.",
        'Область, ограниченную графиком $f(x)=ke^{x/2}$ $(k>0)$, осями координат и прямой $x=2$, вращают вокруг оси $Ox$. Объём полученного тела численно равен площади этой области. Найдите $k$.',
        'The region bounded by the graph of $f(x)=ke^{x/2}$ $(k>0)$, the coordinate axes and the line $x=2$ is rotated about the $x$-axis. The volume of the solid is numerically equal to the area of the region. Find $k$.',
      ),
      '$\\frac{2}{\\pi(e+1)}$',
      ['$\\frac{1}{2\\pi(e-1)}$', '$\\frac{\\pi}{2e}$', '$\\frac{1}{\\pi e^2}$'],
      [
        T(
          'Sohaning yuzi: $S=\\int_0^2 ke^{x/2}dx=2k\\,e^{x/2}\\Big|_0^2=2k(e-1)$.',
          'Площадь области: $S=\\int_0^2 ke^{x/2}dx=2k\\,e^{x/2}\\Big|_0^2=2k(e-1)$.',
          'Area of the region: $S=\\int_0^2 ke^{x/2}dx=2k\\,e^{x/2}\\Big|_0^2=2k(e-1)$.',
        ),
        T(
          'Aylanish jismining hajmi: $V=\\pi\\int_0^2 f^2(x)dx=\\pi k^2\\int_0^2 e^x dx=\\pi k^2(e^2-1)$.',
          'Объём тела вращения: $V=\\pi\\int_0^2 f^2(x)dx=\\pi k^2\\int_0^2 e^x dx=\\pi k^2(e^2-1)$.',
          'Volume of the solid of revolution: $V=\\pi\\int_0^2 f^2(x)dx=\\pi k^2\\int_0^2 e^x dx=\\pi k^2(e^2-1)$.',
        ),
        T(
          "$V=S$ shartdan $\\pi k^2(e-1)(e+1)=2k(e-1)$. $k>0$ bo'lgani uchun ikkala tomonni $k(e-1)$ ga bo'lamiz: $\\pi k(e+1)=2$.",
          'Из условия $V=S$: $\\pi k^2(e-1)(e+1)=2k(e-1)$. Так как $k>0$, делим обе части на $k(e-1)$: $\\pi k(e+1)=2$.',
          'The condition $V=S$ gives $\\pi k^2(e-1)(e+1)=2k(e-1)$. Since $k>0$, divide both sides by $k(e-1)$: $\\pi k(e+1)=2$.',
        ),
        S('$k=\\frac{2}{\\pi(e+1)}$'),
      ],
      H(
        T(
          'Yuza va hajmni alohida-alohida $k$ orqali yozing.',
          'Выразите площадь и объём по отдельности через $k$.',
          'Write the area and the volume separately in terms of $k$.',
        ),
        T(
          '$S=\\int_0^2 f(x)dx$, $V=\\pi\\int_0^2 f^2(x)dx$ formulalaridan foydalaning.',
          'Используйте формулы $S=\\int_0^2 f(x)dx$ и $V=\\pi\\int_0^2 f^2(x)dx$.',
          'Use $S=\\int_0^2 f(x)dx$ and $V=\\pi\\int_0^2 f^2(x)dx$.',
        ),
        S('$2k(e-1)=\\pi k^2(e^2-1)$'),
      ),
      'exp(x/2).integrate((x,0,2))/(pi*exp(x).integrate((x,0,2)))',
      '2/(pi*(E+1))',
    ),
    {
      figure: fig(
        "y = f(x) o'suvchi grafik, x = 0 dan x = 2 gacha grafik ostidagi soha bo'yalgan",
        'Возрастающий график y = f(x), закрашена область под графиком от x = 0 до x = 2',
        'Increasing graph y = f(x) with the region under it from x = 0 to x = 2 shaded',
        [
          {
            t: 'curve',
            p: [[0, 0], ...gr((x) => 0.8 * Math.exp(x / 2), 0, 2), [2, 0]],
            shade: true,
          },
          { t: 'axes', x: [-0.9, 3.2], y: [-0.5, 3] },
          { t: 'curve', p: gr((x) => 0.8 * Math.exp(x / 2), -0.8, 2.5) },
          sg([2, 0], [2, 2.7]),
          tx(2, 0, '2', 's'),
          tx(0, 0, '0', 'sw'),
          tx(2.5, 2.79, 'y = f(x)', 'e'),
        ],
      ),
    },
  ),
  past(
    2,
    'att-quadrilaterals',
    2,
    mc(
      T(
        "Mulohazalarning to'g'ri yoki noto'g'riligini aniqlang:\n1) nurning boshidan boshlab shu nurga berilgan kesmaga teng bir nechta har xil kesma qo'yish mumkin;\n2) qo'shni tomonlari $a$ va $b$, ular orasidagi burchagi $\\alpha$ bo'lgan parallelogrammning yuzi $S=ab\\sin\\alpha$;\n3) radiusi $R$ bo'lgan sharning hajmi $V=\\frac{2}{3}\\pi R^3$.",
        'Определите, верны ли утверждения:\n1) на луче от его начала можно отложить несколько разных отрезков, равных данному;\n2) площадь параллелограмма с соседними сторонами $a$, $b$ и углом $\\alpha$ между ними равна $S=ab\\sin\\alpha$;\n3) объём шара радиуса $R$ равен $V=\\frac{2}{3}\\pi R^3$.',
        'Decide whether each statement is true:\n1) from the origin of a ray, several different segments equal to a given one can be laid off on the ray;\n2) the area of a parallelogram with adjacent sides $a$, $b$ and angle $\\alpha$ between them is $S=ab\\sin\\alpha$;\n3) the volume of a ball of radius $R$ is $V=\\frac{2}{3}\\pi R^3$.',
      ),
      tf('010'),
      [tf('100'), tf('011'), tf('111')],
      [
        T(
          "1) Kesmani qo'yish aksiomasi: nurning boshidan berilgan kesmaga teng faqat bitta kesma qo'yiladi. Mulohaza noto'g'ri.",
          '1) Аксиома откладывания отрезка: от начала луча можно отложить только один отрезок, равный данному. Утверждение неверно.',
          '1) By the segment axiom exactly one segment equal to a given one can be laid off from the origin of a ray. The statement is false.',
        ),
        T(
          "2) $b$ tomonga tushirilgan balandlik $h=a\\sin\\alpha$, shuning uchun $S=bh=ab\\sin\\alpha$. Mulohaza to'g'ri.",
          '2) Высота к стороне $b$ равна $h=a\\sin\\alpha$, поэтому $S=bh=ab\\sin\\alpha$. Утверждение верно.',
          '2) The height onto side $b$ is $h=a\\sin\\alpha$, so $S=bh=ab\\sin\\alpha$. The statement is true.',
        ),
        T(
          "3) Sharning hajmi $V=\\frac{4}{3}\\pi R^3$; $\\frac{2}{3}\\pi R^3$ — yarim sharning hajmi. Mulohaza noto'g'ri.",
          '3) Объём шара $V=\\frac{4}{3}\\pi R^3$; $\\frac{2}{3}\\pi R^3$ — это объём полушара. Утверждение неверно.',
          '3) The volume of a ball is $V=\\frac{4}{3}\\pi R^3$; $\\frac{2}{3}\\pi R^3$ is the volume of a hemisphere. The statement is false.',
        ),
      ],
      H(
        T(
          'Har bir mulohazani alohida tekshiring: aksioma, formula, formula.',
          'Проверьте каждое утверждение отдельно: аксиома, формула, формула.',
          'Check each statement separately: an axiom, a formula, a formula.',
        ),
        T(
          "Nurga uning boshidan kesma qo'yish yagonaligini va shar hajmidagi koeffitsiyentni eslang.",
          'Вспомните единственность откладывания отрезка на луче и коэффициент в объёме шара.',
          'Recall that laying off a segment on a ray is unique, and the coefficient in the volume of a ball.',
        ),
        T(
          'Shar: $V=\\frac{4}{3}\\pi R^3$, parallelogramm: $S=ah$, $h=b\\sin\\alpha$.',
          'Шар: $V=\\frac{4}{3}\\pi R^3$, параллелограмм: $S=ah$, $h=b\\sin\\alpha$.',
          'Ball: $V=\\frac{4}{3}\\pi R^3$; parallelogram: $S=ah$, $h=b\\sin\\alpha$.',
        ),
      ),
    ),
  ),
  past(
    3,
    'att-expressions',
    3,
    mcn(
      T(
        "$P(x)$ va $Q(x)$ ko'phadlar uchun $P(x)=(x-2)Q(x)+3x-1$. $P(x+2)$ ni $x-2$ ga bo'lgandagi qoldiq $25$ ga teng. $Q(x+5)$ ni $x+1$ ga bo'lgandagi qoldiqni toping.",
        'Для многочленов $P(x)$ и $Q(x)$ верно $P(x)=(x-2)Q(x)+3x-1$. Остаток от деления $P(x+2)$ на $x-2$ равен $25$. Найдите остаток от деления $Q(x+5)$ на $x+1$.',
        'Polynomials $P(x)$ and $Q(x)$ satisfy $P(x)=(x-2)Q(x)+3x-1$. The remainder of $P(x+2)$ on division by $x-2$ is $25$. Find the remainder of $Q(x+5)$ on division by $x+1$.',
      ),
      7,
      [5, -7, -5],
      [
        T(
          "Bezu teoremasi: $P(x+2)$ ni $x-2$ ga bo'lgandagi qoldiq uning $x=2$ dagi qiymati, ya'ni $P(4)=25$.",
          'Теорема Безу: остаток от деления $P(x+2)$ на $x-2$ — это значение при $x=2$, то есть $P(4)=25$.',
          'By the remainder theorem the remainder of $P(x+2)$ on division by $x-2$ is its value at $x=2$, that is $P(4)=25$.',
        ),
        T(
          'Xuddi shunday, izlangan qoldiq $Q(x+5)$ ning $x=-1$ dagi qiymati: $Q(4)$.',
          'Точно так же искомый остаток — значение $Q(x+5)$ при $x=-1$, то есть $Q(4)$.',
          'In the same way the required remainder is the value of $Q(x+5)$ at $x=-1$, that is $Q(4)$.',
        ),
        T(
          "Berilgan tenglikka $x=4$ ni qo'yamiz: $P(4)=2Q(4)+3\\cdot 4-1=2Q(4)+11$.",
          'Подставим $x=4$ в данное равенство: $P(4)=2Q(4)+3\\cdot 4-1=2Q(4)+11$.',
          'Put $x=4$ in the given identity: $P(4)=2Q(4)+3\\cdot 4-1=2Q(4)+11$.',
        ),
        S('$2Q(4)+11=25,\\quad Q(4)=7$'),
      ],
      H(
        T(
          "Ko'phadni $x-a$ ga bo'lgandagi qoldiq uning qaysi qiymatiga teng?",
          'Какому значению многочлена равен остаток от деления на $x-a$?',
          'Which value of a polynomial equals its remainder on division by $x-a$?',
        ),
        T(
          'Ikkala shartni ham $P$ va $Q$ ning bitta nuqtadagi qiymatlariga keltiring.',
          'Сведите оба условия к значениям $P$ и $Q$ в одной и той же точке.',
          'Reduce both conditions to values of $P$ and $Q$ at the same point.',
        ),
        S('$P(4)=25,\\quad P(4)=2Q(4)+11$'),
      ),
      'solve((4-2)*q+3*4-1-25,q)[0]',
    ),
  ),
  past(
    4,
    'att-probability',
    3,
    mc(
      T(
        "Auditor qonunbuzar firmadagi moliyaviy qoidabuzarlikni $0.9$ ehtimollik bilan aniqlaydi. Tekshirilayotgan $4$ ta firmaning hammasi qoidabuzar. Auditor ularning yarmidan ko'pida qoidabuzarlikni aniqlashi ehtimolini toping.",
        'Аудитор обнаруживает финансовое нарушение у фирмы-нарушителя с вероятностью $0.9$. Все $4$ проверяемые фирмы — нарушители. Найдите вероятность того, что нарушения будут обнаружены более чем у половины из них.',
        'An auditor detects a financial violation in a guilty firm with probability $0.9$. All $4$ audited firms are guilty. Find the probability that violations are detected in more than half of them.',
      ),
      '$0.9477$',
      ['$0.9286$', '$0.9621$', '$0.9186$'],
      [
        T(
          "To'rttaning yarmidan ko'pi — $3$ ta yoki $4$ ta firma. Tekshirishlar bog'liqmas, demak Bernulli formulasi qo'llanadi: $n=4$, $p=0.9$, $q=0.1$.",
          'Больше половины из четырёх — это $3$ или $4$ фирмы. Проверки независимы, применяем формулу Бернулли: $n=4$, $p=0.9$, $q=0.1$.',
          "More than half of four means $3$ or $4$ firms. The checks are independent, so use Bernoulli's formula with $n=4$, $p=0.9$, $q=0.1$.",
        ),
        S('$P_4(3)=C_4^3\\cdot 0.9^3\\cdot 0.1=4\\cdot 0.729\\cdot 0.1=0.2916$'),
        S('$P_4(4)=0.9^4=0.6561$'),
        S('$P=0.2916+0.6561=0.9477$'),
      ],
      H(
        T(
          "«Yarmidan ko'pi» $4$ tadan nechta firmani bildiradi?",
          'Сколько фирм из $4$ означает «больше половины»?',
          'How many of the $4$ firms is “more than half”?',
        ),
        T(
          "Bog'liqmas takroriy sinovlar uchun Bernulli formulasidan foydalaning.",
          'Используйте формулу Бернулли для независимых повторных испытаний.',
          "Use Bernoulli's formula for independent repeated trials.",
        ),
        S('$P=C_4^3\\cdot 0.9^3\\cdot 0.1+0.9^4$'),
      ),
      '1-(Rational(1,10)**4+4*Rational(9,10)*Rational(1,10)**3+6*Rational(9,10)**2*Rational(1,10)**2)',
      '0.9477',
    ),
  ),
  past(
    5,
    'att-polyhedra',
    3,
    mc(
      T(
        'Piramida asosining tomonlari $7$ dm, $8$ dm va $9$ dm. Hamma yon qirralari asos tekisligi bilan $60^\\circ$ li burchak tashkil qiladi. Piramida hajmini ($\\text{dm}^3$ da) toping.',
        'Стороны основания пирамиды равны $7$ дм, $8$ дм и $9$ дм. Все боковые рёбра образуют с плоскостью основания угол $60^\\circ$. Найдите объём пирамиды (в $\\text{дм}^3$).',
        'The sides of the base of a pyramid are $7$ dm, $8$ dm and $9$ dm. All lateral edges make an angle of $60^\\circ$ with the base plane. Find the volume of the pyramid (in $\\text{dm}^3$).',
      ),
      '$42\\sqrt{3}$',
      ['$35\\sqrt{15}$', '$28\\sqrt{15}$', '$56\\sqrt{3}$'],
      [
        T(
          'Yon qirralar asos bilan teng burchak tashkil qilsa, balandlik asosi asosga tashqi chizilgan aylananing markaziga tushadi.',
          'Если боковые рёбра одинаково наклонены к основанию, высота падает в центр описанной около основания окружности.',
          'If all lateral edges are equally inclined to the base, the height falls at the centre of the circumscribed circle of the base.',
        ),
        T(
          'Shuning uchun $H=R\\tan 60^\\circ=R\\sqrt{3}$, asos yuzi esa $S=\\frac{abc}{4R}$.',
          'Поэтому $H=R\\tan 60^\\circ=R\\sqrt{3}$, а площадь основания $S=\\frac{abc}{4R}$.',
          'Hence $H=R\\tan 60^\\circ=R\\sqrt{3}$, and the area of the base is $S=\\frac{abc}{4R}$.',
        ),
        T(
          '$V=\\frac{1}{3}SH=\\frac{1}{3}\\cdot\\frac{abc}{4R}\\cdot R\\sqrt{3}=\\frac{abc\\sqrt{3}}{12}$ — $R$ qisqarib ketadi.',
          '$V=\\frac{1}{3}SH=\\frac{1}{3}\\cdot\\frac{abc}{4R}\\cdot R\\sqrt{3}=\\frac{abc\\sqrt{3}}{12}$ — радиус $R$ сокращается.',
          '$V=\\frac{1}{3}SH=\\frac{1}{3}\\cdot\\frac{abc}{4R}\\cdot R\\sqrt{3}=\\frac{abc\\sqrt{3}}{12}$ — the radius $R$ cancels.',
        ),
        S('$V=\\frac{7\\cdot 8\\cdot 9\\cdot\\sqrt{3}}{12}=42\\sqrt{3}$'),
      ],
      H(
        T(
          'Piramida balandligining asosi qaysi nuqtaga tushadi?',
          'В какую точку падает высота пирамиды?',
          'At which point does the height of the pyramid fall?',
        ),
        T(
          'Asos yuzini tashqi chizilgan aylana radiusi orqali yozing: $S=\\frac{abc}{4R}$.',
          'Запишите площадь основания через радиус описанной окружности: $S=\\frac{abc}{4R}$.',
          'Write the area of the base through the circumradius: $S=\\frac{abc}{4R}$.',
        ),
        S('$V=\\frac{1}{3}\\cdot\\frac{abc}{4R}\\cdot R\\sqrt{3}$'),
      ),
      '(lambda s: s*(7*8*9/(4*s))*sqrt(3)/3)(sqrt(12*5*4*3))',
      '42*sqrt(3)',
    ),
    { also: ['2025-spring'] },
  ),
  past(
    6,
    'att-numbers',
    2,
    mcf(
      T(
        'Hisoblang: $\\frac{\\left(6-4\\frac{1}{2}\\right):0.03}{\\left(3\\frac{1}{20}-2.65\\right)\\cdot 4+\\frac{2}{5}}:3\\frac{1}{8}$.',
        'Вычислите: $\\frac{\\left(6-4\\frac{1}{2}\\right):0.03}{\\left(3\\frac{1}{20}-2.65\\right)\\cdot 4+\\frac{2}{5}}:3\\frac{1}{8}$.',
        'Compute: $\\frac{\\left(6-4\\frac{1}{2}\\right):0.03}{\\left(3\\frac{1}{20}-2.65\\right)\\cdot 4+\\frac{2}{5}}:3\\frac{1}{8}$.',
      ),
      [8, 1],
      [
        [25, 1],
        [25, 8],
        [8, 25],
      ],
      [
        T(
          'Surat: $\\left(6-4\\frac{1}{2}\\right):0.03=1.5:0.03=50$.',
          'Числитель: $\\left(6-4\\frac{1}{2}\\right):0.03=1.5:0.03=50$.',
          'Numerator: $\\left(6-4\\frac{1}{2}\\right):0.03=1.5:0.03=50$.',
        ),
        T(
          'Maxraj: $(3.05-2.65)\\cdot 4+0.4=0.4\\cdot 4+0.4=2$.',
          'Знаменатель: $(3.05-2.65)\\cdot 4+0.4=0.4\\cdot 4+0.4=2$.',
          'Denominator: $(3.05-2.65)\\cdot 4+0.4=0.4\\cdot 4+0.4=2$.',
        ),
        S('$\\frac{50}{2}:3\\frac{1}{8}=25:\\frac{25}{8}=25\\cdot\\frac{8}{25}=8$'),
      ],
      H(
        T(
          'Avval suratni, keyin maxrajni alohida hisoblang.',
          'Сначала отдельно вычислите числитель, затем знаменатель.',
          'Compute the numerator first, then the denominator.',
        ),
        T(
          "$4\\frac{1}{2}$, $3\\frac{1}{20}$ va $\\frac{2}{5}$ ni o'nli kasrga aylantirish qulay.",
          'Удобно перевести $4\\frac{1}{2}$, $3\\frac{1}{20}$ и $\\frac{2}{5}$ в десятичные дроби.',
          'It is convenient to turn $4\\frac{1}{2}$, $3\\frac{1}{20}$ and $\\frac{2}{5}$ into decimals.',
        ),
        S('$\\frac{50}{2}:\\frac{25}{8}$'),
      ),
      '((6-Rational(9,2))/Rational(3,100))/((Rational(61,20)-Rational(265,100))*4+Rational(2,5))/Rational(25,8)',
    ),
  ),
  past(
    7,
    'att-parameters',
    3,
    mcn(
      T(
        "$m$ ning qanday qiymatida $x^2-mx-m-1=0$ va $x^2-(m-1)x-m-6=0$ tenglamalar faqat bitta umumiy ildizga ega bo'ladi?",
        'При каком $m$ уравнения $x^2-mx-m-1=0$ и $x^2-(m-1)x-m-6=0$ имеют ровно один общий корень?',
        'For which $m$ do the equations $x^2-mx-m-1=0$ and $x^2-(m-1)x-m-6=0$ have exactly one common root?',
      ),
      4,
      [3, 2, 5],
      [
        T(
          'Umumiy ildiz ikkala tenglamani ham qanoatlantiradi, shuning uchun ularning chap tomonlarini tenglashtiramiz: $-mx-m-1=-mx+x-m-6$.',
          'Общий корень удовлетворяет обоим уравнениям, поэтому приравняем их левые части: $-mx-m-1=-mx+x-m-6$.',
          'A common root satisfies both equations, so equate their left sides: $-mx-m-1=-mx+x-m-6$.',
        ),
        T(
          "Bundan $x=5$ — yagona bo'lishi mumkin bo'lgan umumiy ildiz.",
          'Отсюда $x=5$ — единственный возможный общий корень.',
          'Hence $x=5$ is the only possible common root.',
        ),
        T(
          "Uni birinchi tenglamaga qo'yamiz: $25-5m-m-1=0$, $6m=24$, $m=4$.",
          'Подставим его в первое уравнение: $25-5m-m-1=0$, $6m=24$, $m=4$.',
          'Substitute it in the first equation: $25-5m-m-1=0$, $6m=24$, $m=4$.',
        ),
        T(
          'Tekshirish: $x^2-4x-5=0$ ning ildizlari $-1$ va $5$; $x^2-3x-10=0$ ning ildizlari $-2$ va $5$. Umumiysi faqat $5$.',
          'Проверка: корни $x^2-4x-5=0$ — это $-1$ и $5$; корни $x^2-3x-10=0$ — это $-2$ и $5$. Общий только $5$.',
          'Check: $x^2-4x-5=0$ has roots $-1$ and $5$; $x^2-3x-10=0$ has roots $-2$ and $5$. The only common one is $5$.',
        ),
      ],
      H(
        T(
          'Umumiy ildizda ikkala chap tomon ham nolga teng, demak ularning ayirmasi ham nolga teng.',
          'В общем корне обе левые части равны нулю, значит, и их разность равна нулю.',
          'At a common root both left sides are zero, so their difference is zero too.',
        ),
        T(
          "Bir tenglamadan ikkinchisini ayiring: $x^2$ va $mx$ yo'qoladi.",
          'Вычтите одно уравнение из другого: $x^2$ и $mx$ исчезнут.',
          'Subtract one equation from the other: $x^2$ and $mx$ disappear.',
        ),
        T(
          "$x=5$ ni birinchi tenglamaga qo'ying.",
          'Подставьте $x=5$ в первое уравнение.',
          'Substitute $x=5$ in the first equation.',
        ),
      ),
      'solve([x**2-m*x-m-1,x**2-(m-1)*x-m-6],[x,m])[0][1]',
    ),
  ),
  past(
    8,
    'att-derivative',
    3,
    mcf(
      T(
        "$d$ to'g'ri chiziq $y=f(x)$ funksiya grafigiga $(-4; 4)$ nuqtada urinadi va $Oy$ o'qini $(0; 10)$ nuqtada kesadi. $g(x)=\\sqrt{f(x)}+2x+1$ bo'lsa, $g'(-4)$ ni toping.",
        "Прямая $d$ касается графика $y=f(x)$ в точке $(-4; 4)$ и пересекает ось $Oy$ в точке $(0; 10)$. Найдите $g'(-4)$, если $g(x)=\\sqrt{f(x)}+2x+1$.",
        "The line $d$ touches the graph of $y=f(x)$ at the point $(-4, 4)$ and meets the $y$-axis at $(0, 10)$. If $g(x)=\\sqrt{f(x)}+2x+1$, find $g'(-4)$.",
      ),
      [19, 8],
      [
        [11, 4],
        [9, 4],
        [15, 8],
      ],
      [
        T(
          "Urinish nuqtasi grafikda yotadi: $f(-4)=4$. Hosila urinmaning burchak koeffitsiyentiga teng: $f'(-4)=\\frac{10-4}{0+4}=\\frac{3}{2}$.",
          "Точка касания лежит на графике: $f(-4)=4$. Производная равна угловому коэффициенту касательной: $f'(-4)=\\frac{10-4}{0+4}=\\frac{3}{2}$.",
          "The point of tangency lies on the graph: $f(-4)=4$. The derivative equals the slope of the tangent: $f'(-4)=\\frac{10-4}{0+4}=\\frac{3}{2}$.",
        ),
        T(
          "Murakkab funksiya hosilasi: $g'(x)=\\frac{f'(x)}{2\\sqrt{f(x)}}+2$.",
          "Производная сложной функции: $g'(x)=\\frac{f'(x)}{2\\sqrt{f(x)}}+2$.",
          "By the chain rule $g'(x)=\\frac{f'(x)}{2\\sqrt{f(x)}}+2$.",
        ),
        S("$g'(-4)=\\frac{3/2}{2\\sqrt{4}}+2=\\frac{3}{8}+2=\\frac{19}{8}$"),
      ],
      H(
        T(
          "Chizmadan $f(-4)$ va $f'(-4)$ ni toping.",
          "Найдите по рисунку $f(-4)$ и $f'(-4)$.",
          "Read $f(-4)$ and $f'(-4)$ from the picture.",
        ),
        T(
          'Urinmaning burchak koeffitsiyentini uning ikki nuqtasi orqali hisoblang, $\\sqrt{f(x)}$ ni murakkab funksiya sifatida differensiallang.',
          'Вычислите угловой коэффициент касательной по двум её точкам, $\\sqrt{f(x)}$ дифференцируйте как сложную функцию.',
          'Compute the slope of the tangent from two of its points and differentiate $\\sqrt{f(x)}$ by the chain rule.',
        ),
        S("$g'(-4)=\\frac{f'(-4)}{2\\sqrt{f(-4)}}+2$"),
      ),
      '(sqrt(Rational(3,2)*x+10)+2*x+1).diff(x).subs(x,-4)',
    ),
    {
      figure: fig(
        "y = f(x) grafigi va unga (−4; 4) nuqtada uringan d to'g'ri chiziq, d Oy o'qini 10 da kesadi",
        'График y = f(x) и касательная d в точке (−4; 4), d пересекает ось Oy в точке 10',
        'Graph y = f(x) and its tangent d at (−4, 4); d meets the y-axis at 10',
        [
          { t: 'axes', x: [-9, 6], y: [-3, 13.5] },
          { t: 'curve', p: gr((x) => 4 + 1.5 * (x + 4) - 0.12 * (x + 4) ** 2, -7.4, 5) },
          sg([-8.4, -2.6], [2, 13]),
          sg([-4, 0], [-4, 4], { dash: true }),
          sg([0, 4], [-4, 4], { dash: true }),
          { t: 'dot', at: [-4, 4] },
          { t: 'dot', at: [0, 10] },
          tx(-4, 0, '−4', 's'),
          tx(0, 4, '4', 'e'),
          tx(0, 10, '10', 'w'),
          tx(2, 13, 'd', 'e'),
          tx(3.4, 7.2, 'y = f(x)', 's'),
        ],
      ),
    },
  ),
  past(
    9,
    'att-equations',
    3,
    mcn(
      T(
        "$\\log_{0.2}(x^2-x-2)\\ge\\log_{0.2}(-x^2+5x+6)$ tengsizlikning butun yechimlari yig'indisini toping.",
        'Найдите сумму целых решений неравенства $\\log_{0.2}(x^2-x-2)\\ge\\log_{0.2}(-x^2+5x+6)$.',
        'Find the sum of the integer solutions of $\\log_{0.2}(x^2-x-2)\\ge\\log_{0.2}(-x^2+5x+6)$.',
      ),
      7,
      [3, 9, 6],
      [
        T(
          "Asos $0.2<1$ bo'lgani uchun logarifm kamayuvchi: tengsizlik belgisi o'zgaradi. Kichik argument musbat bo'lishi yetarli:\n$0<x^2-x-2\\le -x^2+5x+6$.",
          'Основание $0.2<1$, логарифм убывает — знак неравенства меняется. Достаточно потребовать положительности меньшего аргумента:\n$0<x^2-x-2\\le -x^2+5x+6$.',
          'The base $0.2<1$, so the logarithm is decreasing and the sign is reversed. It is enough that the smaller argument is positive:\n$0<x^2-x-2\\le -x^2+5x+6$.',
        ),
        S('$x^2-x-2>0:\\ (x+1)(x-2)>0,\\ x<-1\\ \\text{;}\\ x>2$'),
        S('$2x^2-6x-8\\le 0:\\ (x+1)(x-4)\\le 0,\\ -1\\le x\\le 4$'),
        T(
          "Kesishma: $2<x\\le 4$. Butun yechimlar $3$ va $4$, yig'indisi $7$.",
          'Пересечение: $2<x\\le 4$. Целые решения $3$ и $4$, их сумма $7$.',
          'Intersection: $2<x\\le 4$. The integer solutions are $3$ and $4$; their sum is $7$.',
        ),
      ],
      H(
        T(
          "Logarifm asosi $1$ dan kichik — tengsizlik belgisi qanday o'zgaradi?",
          'Основание логарифма меньше $1$ — как меняется знак неравенства?',
          'The base is less than $1$ — what happens to the inequality sign?',
        ),
        T(
          'Aniqlanish sohasini unutmang: kichik argument noldan katta.',
          'Не забудьте об области определения: меньший аргумент больше нуля.',
          'Remember the domain: the smaller argument must be positive.',
        ),
        S('$0<x^2-x-2\\le -x^2+5x+6$'),
      ),
      sumOf(
        `[v for v in ${pyRange(-10, 10)} if v*v-v-2>0 and -v*v+5*v+6>0 and v*v-v-2<=-v*v+5*v+6]`,
      ),
    ),
  ),
  past(
    10,
    'att-combinatorics',
    2,
    mcn(
      T(
        "Ota, ona va ularning $4$ farzandi to'g'ri to'rtburchak stol atrofida ovqatlanmoqchi. Stol atrofida $8$ ta stul bor: ikki chetida bittadan, ikki yonida uchtadan. Ota bilan ona stolning qarama-qarshi chetlaridagi ikki stulga, bolalar qolgan $6$ ta stulga o'tiradi. Oila nechta usulda joylasha oladi?",
        'Отец, мать и их $4$ детей садятся за прямоугольный стол. Вокруг стола $8$ стульев: по одному у торцов и по три вдоль сторон. Родители занимают два стула у противоположных торцов, дети — любые из остальных $6$ стульев. Сколькими способами может разместиться семья?',
        'A father, a mother and their $4$ children sit at a rectangular table with $8$ chairs: one at each end and three along each side. The parents take the two end chairs and the children take any of the other $6$ chairs. In how many ways can the family be seated?',
      ),
      720,
      [688, 640, 776],
      [
        T(
          "Ota va ona ikki chetdagi stulga $2!=2$ usulda o'tiradi.",
          'Родители садятся на два торцевых стула $2!=2$ способами.',
          'The parents take the two end chairs in $2!=2$ ways.',
        ),
        T(
          "To'rtta bola $6$ ta stuldan $4$ tasini egallaydi, tartib muhim: $A_6^4=6\\cdot 5\\cdot 4\\cdot 3=360$.",
          'Четверо детей занимают $4$ из $6$ стульев, порядок важен: $A_6^4=6\\cdot 5\\cdot 4\\cdot 3=360$.',
          'Four children occupy $4$ of the $6$ chairs and the order matters: $A_6^4=6\\cdot 5\\cdot 4\\cdot 3=360$.',
        ),
        T(
          "Ko'paytirish qoidasi: $2\\cdot 360=720$.",
          'Правило умножения: $2\\cdot 360=720$.',
          'By the multiplication rule $2\\cdot 360=720$.',
        ),
      ],
      H(
        T(
          'Avval ota-onani, keyin bolalarni joylashtiring.',
          'Сначала посадите родителей, потом детей.',
          'Seat the parents first, then the children.',
        ),
        T(
          "Bolalar har xil, stullar ham har xil: o'rinlashtirish formulasi kerak.",
          'Дети разные и стулья разные: нужна формула размещений.',
          'The children differ and so do the chairs: use arrangements.',
        ),
        S('$2!\\cdot A_6^4$'),
      ),
      `2*[1 for a in ${pyRange(1, 6)} for b in ${pyRange(1, 6)} for c in ${pyRange(1, 6)} for d in ${pyRange(1, 6)} if a!=b and a!=c and a!=d and b!=c and b!=d and c!=d].count(1)`,
    ),
    {
      figure: fig(
        "To'g'ri to'rtburchak stol: ikki chetida bittadan, ikki yonida uchtadan stul",
        'Прямоугольный стол: по одному стулу у торцов и по три вдоль длинных сторон',
        'Rectangular table with one chair at each end and three along each long side',
        [
          {
            t: 'poly',
            p: [
              [0, 0],
              [6, 0],
              [6, 2.6],
              [0, 2.6],
            ],
          },
          ...[1, 3, 5].flatMap((x): FigureItem[] => [
            {
              t: 'poly',
              p: [
                [x - 0.4, 2.9],
                [x + 0.4, 2.9],
                [x + 0.4, 3.5],
                [x - 0.4, 3.5],
              ],
            },
            {
              t: 'poly',
              p: [
                [x - 0.4, -0.3],
                [x + 0.4, -0.3],
                [x + 0.4, -0.9],
                [x - 0.4, -0.9],
              ],
            },
          ]),
          {
            t: 'poly',
            p: [
              [-0.9, 0.9],
              [-0.3, 0.9],
              [-0.3, 1.7],
              [-0.9, 1.7],
            ],
            shade: true,
          },
          {
            t: 'poly',
            p: [
              [6.3, 0.9],
              [6.9, 0.9],
              [6.9, 1.7],
              [6.3, 1.7],
            ],
            shade: true,
          },
        ],
        240,
      ),
    },
  ),
  past(
    11,
    'att-quadrilaterals',
    4,
    mcn(
      T(
        "$ABCD$ trapetsiyada $AB\\parallel CD$ va $BC$ yon tomon $5$ cm. $A$ va $D$ uchlardan $BC$ to'g'ri chiziqqacha masofalar mos ravishda $3$ cm va $7$ cm. Trapetsiyaning yuzini ($\\text{cm}^2$ da) toping.",
        'В трапеции $ABCD$ с основаниями $AB\\parallel CD$ боковая сторона $BC$ равна $5$ см. Расстояния от вершин $A$ и $D$ до прямой $BC$ равны $3$ см и $7$ см. Найдите площадь трапеции (в $\\text{см}^2$).',
        'In trapezoid $ABCD$ with $AB\\parallel CD$ the leg $BC$ is $5$ cm. The distances from $A$ and $D$ to the line $BC$ are $3$ cm and $7$ cm. Find the area of the trapezoid (in $\\text{cm}^2$).',
      ),
      25,
      [28, 21, 27],
      [
        T(
          '$AC$ diagonal trapetsiyani ikki uchburchakka ajratadi: $S_{ABC}=\\frac{1}{2}BC\\cdot 3=\\frac{15}{2}$.',
          'Диагональ $AC$ делит трапецию на два треугольника: $S_{ABC}=\\frac{1}{2}BC\\cdot 3=\\frac{15}{2}$.',
          'The diagonal $AC$ splits the trapezoid into two triangles: $S_{ABC}=\\frac{1}{2}BC\\cdot 3=\\frac{15}{2}$.',
        ),
        T(
          "$S_{BCD}=\\frac{1}{2}BC\\cdot 7=\\frac{35}{2}$. $AB\\parallel CD$ bo'lgani uchun $A$ va $B$ nuqtalar $CD$ dan bir xil uzoqlikda, demak $S_{ACD}=S_{BCD}=\\frac{35}{2}$.",
          '$S_{BCD}=\\frac{1}{2}BC\\cdot 7=\\frac{35}{2}$. Так как $AB\\parallel CD$, точки $A$ и $B$ одинаково удалены от $CD$, значит, $S_{ACD}=S_{BCD}=\\frac{35}{2}$.',
          '$S_{BCD}=\\frac{1}{2}BC\\cdot 7=\\frac{35}{2}$. Since $AB\\parallel CD$, the points $A$ and $B$ are equally far from $CD$, so $S_{ACD}=S_{BCD}=\\frac{35}{2}$.',
        ),
        S('$S=\\frac{15}{2}+\\frac{35}{2}=\\frac{3+7}{2}\\cdot 5=25$'),
      ],
      H(
        T(
          'Trapetsiyani diagonal bilan ikki uchburchakka ajrating.',
          'Разрежьте трапецию диагональю на два треугольника.',
          'Cut the trapezoid into two triangles by a diagonal.',
        ),
        T(
          '$ACD$ va $BCD$ uchburchaklarning yuzlari teng — nega?',
          'Площади треугольников $ACD$ и $BCD$ равны — почему?',
          'Triangles $ACD$ and $BCD$ have equal areas — why?',
        ),
        S('$S=S_{ABC}+S_{BCD}=\\frac{1}{2}\\cdot 5\\cdot 3+\\frac{1}{2}\\cdot 5\\cdot 7$'),
      ),
      // B(0,0), C(5,0), A(3,3), D(12,7): shoelace
      'Abs((3*0-0*3)+(0*0-5*0)+(5*7-12*0)+(12*3-3*7))/2',
    ),
    {
      also: ['2025-spring'],
      figure: fig(
        "ABCD trapetsiya: BC = 5, A va D uchlardan BC to'g'ri chiziqqa tushirilgan perpendikulyarlar 3 va 7",
        'Трапеция ABCD: BC = 5, перпендикуляры из A и D к прямой BC равны 3 и 7',
        'Trapezoid ABCD with BC = 5; the perpendiculars from A and D to line BC are 3 and 7',
        [
          {
            t: 'poly',
            p: [
              [-1.2, 3],
              [0, 0],
              [5, 0],
              [2.2, 7],
            ],
          },
          sg([-1.8, 0], [0, 0], { dash: true }),
          sg([-1.2, 3], [-1.2, 0], { dash: true }),
          sg([2.2, 7], [2.2, 0], { dash: true }),
          { t: 'right', v: [-1.2, 0], a: [-1.2, 3], b: [0, 0] },
          { t: 'right', v: [2.2, 0], a: [2.2, 7], b: [5, 0] },
          tx(-1.2, 3, 'A', 'w'),
          tx(0, 0, 'B', 's'),
          tx(5, 0, 'C', 'se'),
          tx(2.2, 7, 'D', 'n'),
          tx(-1.2, 1.4, '3', 'w'),
          tx(2.2, 3, '7', 'e'),
          tx(3.6, 0, '5', 's'),
        ],
        240,
      ),
    },
  ),
  past(
    12,
    'att-word-problems',
    3,
    mcn(
      T(
        "Daryo oqimi bo'ylab $A$, $B$, $C$ punktlar ketma-ket joylashgan, $AB=4$ km, $BC=14$ km. Qayiq soat $12{:}00$ da $B$ dan $A$ ga jo'nadi, $A$ ga yetib borib darhol ortga qaytdi va $14{:}00$ da $C$ ga yetib keldi. Oqim tezligi $5$ km/soat. Qayiqning turg'un suvdagi tezligini (km/soat) toping.",
        'По течению реки последовательно расположены пункты $A$, $B$, $C$; $AB=4$ км, $BC=14$ км. Катер вышел из $B$ в $A$ в $12{:}00$, дойдя до $A$, сразу повернул обратно и в $14{:}00$ прибыл в $C$. Скорость течения $5$ км/ч. Найдите скорость катера в стоячей воде (км/ч).',
        'Points $A$, $B$, $C$ lie in this order downstream along a river; $AB=4$ km, $BC=14$ km. A motorboat left $B$ for $A$ at $12{:}00$, turned back at $A$ at once and reached $C$ at $14{:}00$. The current is $5$ km/h. Find the speed of the boat in still water (km/h).',
      ),
      10,
      [12, 15, 12.5],
      [
        T(
          "Qayiq tezligi $v$ bo'lsin $(v>5)$. $B\\to A$: oqimga qarshi $4$ km. $A\\to C$: oqim bo'ylab $4+14=18$ km.",
          'Пусть скорость катера $v$ $(v>5)$. $B\\to A$: $4$ км против течения. $A\\to C$: $4+14=18$ км по течению.',
          'Let the speed be $v$ $(v>5)$. From $B$ to $A$: $4$ km upstream. From $A$ to $C$: $4+14=18$ km downstream.',
        ),
        T(
          "Butun yo'lga $2$ soat ketgan: $\\frac{4}{v-5}+\\frac{18}{v+5}=2$.",
          'На весь путь ушло $2$ часа: $\\frac{4}{v-5}+\\frac{18}{v+5}=2$.',
          'The whole trip took $2$ hours: $\\frac{4}{v-5}+\\frac{18}{v+5}=2$.',
        ),
        S('$4(v+5)+18(v-5)=2(v^2-25),\\quad v^2-11v+10=0$'),
        T(
          "$v=10$ yoki $v=1$. $v>5$ bo'lishi kerak, demak $v=10$ km/soat.",
          '$v=10$ или $v=1$. Должно быть $v>5$, поэтому $v=10$ км/ч.',
          '$v=10$ or $v=1$. Since $v>5$, the speed is $10$ km/h.',
        ),
      ],
      H(
        T(
          "Yo'lni ikki qismga ajrating: oqimga qarshi va oqim bo'ylab.",
          'Разбейте путь на две части: против течения и по течению.',
          'Split the trip into two parts: upstream and downstream.',
        ),
        T(
          "$A$ dan $C$ gacha masofa necha km? Ikkala vaqt yig'indisi nechaga teng?",
          'Сколько километров от $A$ до $C$? Чему равна сумма времён?',
          'How far is it from $A$ to $C$? What is the total time?',
        ),
        S('$\\frac{4}{v-5}+\\frac{18}{v+5}=2$'),
      ),
      'max(solve(Eq(4/(v-5)+18/(v+5),2),v))',
    ),
  ),
  past(
    13,
    'att-triangles',
    4,
    mc(
      T(
        "$ABC$ uchburchakda $AD$ — balandlik, $AE$ — mediana, $DE=5$ cm, $BC=12$ cm. Uchburchakning perimetri $32$ cm bo'lsa, $AD$ balandlikni toping.",
        'В треугольнике $ABC$ $AD$ — высота, $AE$ — медиана, $DE=5$ см, $BC=12$ см. Периметр треугольника равен $32$ см. Найдите высоту $AD$.',
        'In triangle $ABC$, $AD$ is an altitude and $AE$ is a median; $DE=5$ cm, $BC=12$ cm. The perimeter of the triangle is $32$ cm. Find the altitude $AD$.',
      ),
      opt('$4\\sqrt{3}$ cm', '$4\\sqrt{3}$ см', '$4\\sqrt{3}$ cm'),
      [
        opt('$9$ cm', '$9$ см', '$9$ cm'),
        opt('$2\\sqrt{2}$ cm', '$2\\sqrt{2}$ см', '$2\\sqrt{2}$ cm'),
        opt('$12$ cm', '$12$ см', '$12$ cm'),
      ],
      [
        T(
          "$E$ — $BC$ ning o'rtasi: $BE=EC=6$. Demak $BD=6-5=1$, $DC=6+5=11$.",
          '$E$ — середина $BC$: $BE=EC=6$. Значит, $BD=6-5=1$, $DC=6+5=11$.',
          '$E$ is the midpoint of $BC$: $BE=EC=6$. Hence $BD=6-5=1$ and $DC=6+5=11$.',
        ),
        T(
          'Pifagor teoremasi: $AC^2-AB^2=DC^2-BD^2=121-1=120$. Perimetrdan $AB+AC=32-12=20$.',
          'По теореме Пифагора $AC^2-AB^2=DC^2-BD^2=121-1=120$. Из периметра $AB+AC=32-12=20$.',
          'By the Pythagorean theorem $AC^2-AB^2=DC^2-BD^2=121-1=120$. From the perimeter $AB+AC=32-12=20$.',
        ),
        T(
          '$AC-AB=\\frac{120}{20}=6$, shuning uchun $AC=13$, $AB=7$.',
          '$AC-AB=\\frac{120}{20}=6$, поэтому $AC=13$, $AB=7$.',
          '$AC-AB=\\frac{120}{20}=6$, so $AC=13$ and $AB=7$.',
        ),
        S('$AD=\\sqrt{AB^2-BD^2}=\\sqrt{49-1}=4\\sqrt{3}$'),
      ],
      H(
        T(
          '$BD$ va $DC$ kesmalarning uzunliklarini toping.',
          'Найдите длины отрезков $BD$ и $DC$.',
          'Find the lengths of $BD$ and $DC$.',
        ),
        T(
          '$AC^2-AB^2$ ni $BD$ va $DC$ orqali yozing, $AB+AC$ ni esa perimetrdan toping.',
          'Выразите $AC^2-AB^2$ через $BD$ и $DC$, а $AB+AC$ найдите из периметра.',
          'Express $AC^2-AB^2$ through $BD$ and $DC$, and find $AB+AC$ from the perimeter.',
        ),
        S('$(AC-AB)\\cdot 20=11^2-1^2$'),
      ),
      // Heron for 7, 12, 13
      '2*sqrt(16*(16-7)*(16-12)*(16-13))/12',
      '4*sqrt(3)',
    ),
    {
      figure: fig(
        'ABC uchburchak, AD balandlik va AE mediana, DE = 5',
        'Треугольник ABC, высота AD и медиана AE, DE = 5',
        'Triangle ABC with altitude AD and median AE; DE = 5',
        [
          {
            t: 'poly',
            p: [
              [0, 0],
              [12, 0],
              [1, 6.928],
            ],
          },
          sg([1, 6.928], [1, 0]),
          sg([1, 6.928], [6, 0]),
          { t: 'right', v: [1, 0], a: [1, 6.928], b: [6, 0] },
          tx(1, 6.928, 'A', 'n'),
          tx(0, 0, 'B', 'sw'),
          tx(12, 0, 'C', 'se'),
          tx(1, 0, 'D', 's'),
          tx(6, 0, 'E', 's'),
          tx(3.5, 0, '5', 's'),
        ],
      ),
    },
  ),
  past(
    14,
    'att-word-problems',
    2,
    mcn(
      T(
        '$5$ nafar ayol bir ishni $20$ kunda, $5$ nafar erkak esa shu ishni $30$ kunda bajaradi. $2$ nafar ayol va $2$ nafar erkak birga shu ishni necha kunda tugatadi?',
        '$5$ женщин выполняют работу за $20$ дней, а $5$ мужчин — за $30$ дней. За сколько дней выполнят эту работу $2$ женщины и $2$ мужчины вместе?',
        '$5$ women do a job in $20$ days, and $5$ men do the same job in $30$ days. In how many days will $2$ women and $2$ men together do it?',
      ),
      30,
      [25, 20, 15],
      [
        T(
          'Bitta ayol bir kunda ishning $\\frac{1}{5\\cdot 20}=\\frac{1}{100}$ qismini, bitta erkak $\\frac{1}{5\\cdot 30}=\\frac{1}{150}$ qismini bajaradi.',
          'Одна женщина за день выполняет $\\frac{1}{5\\cdot 20}=\\frac{1}{100}$ работы, один мужчина — $\\frac{1}{5\\cdot 30}=\\frac{1}{150}$.',
          'One woman does $\\frac{1}{5\\cdot 20}=\\frac{1}{100}$ of the job per day and one man does $\\frac{1}{5\\cdot 30}=\\frac{1}{150}$.',
        ),
        T(
          '$2$ ayol va $2$ erkak bir kunda: $\\frac{2}{100}+\\frac{2}{150}=\\frac{3+2}{150}=\\frac{1}{30}$.',
          '$2$ женщины и $2$ мужчины за день: $\\frac{2}{100}+\\frac{2}{150}=\\frac{3+2}{150}=\\frac{1}{30}$.',
          '$2$ women and $2$ men per day: $\\frac{2}{100}+\\frac{2}{150}=\\frac{3+2}{150}=\\frac{1}{30}$.',
        ),
        T(
          'Butun ish $1:\\frac{1}{30}=30$ kunda tugaydi.',
          'Вся работа будет выполнена за $1:\\frac{1}{30}=30$ дней.',
          'The whole job takes $1:\\frac{1}{30}=30$ days.',
        ),
      ],
      H(
        T(
          'Bitta ishchining bir kunlik ishini toping.',
          'Найдите дневную работу одного человека.',
          'Find the daily work of one person.',
        ),
        T(
          "Ishchilar unumdorliklarini qo'shing.",
          'Сложите производительности работников.',
          'Add the rates of the workers.',
        ),
        S('$\\frac{2}{100}+\\frac{2}{150}$'),
      ),
      '1/(2/(Integer(5)*20)+2/(Integer(5)*30))',
    ),
    { also: ['2025-spring'] },
  ),
  past(
    15,
    'att-round-solids',
    3,
    mcf(
      T(
        'Konus asosi aylanasining uzunligi $10\\pi$ cm, balandligi $12$ cm. Konusga ichki chizilgan sharning radiusini (cm) toping.',
        'Длина окружности основания конуса $10\\pi$ см, высота $12$ см. Найдите радиус шара, вписанного в конус (в см).',
        'The circumference of the base of a cone is $10\\pi$ cm and its height is $12$ cm. Find the radius (in cm) of the ball inscribed in the cone.',
      ),
      [10, 3],
      [
        [3, 1],
        [4, 1],
        [11, 2],
      ],
      [
        T(
          '$2\\pi R=10\\pi$, demak $R=5$. Yasovchi: $l=\\sqrt{5^2+12^2}=13$.',
          '$2\\pi R=10\\pi$, значит, $R=5$. Образующая: $l=\\sqrt{5^2+12^2}=13$.',
          '$2\\pi R=10\\pi$, so $R=5$. The slant height is $l=\\sqrt{5^2+12^2}=13$.',
        ),
        T(
          "O'q kesimi — tomonlari $13$, $13$, $10$ bo'lgan uchburchak; shar radiusi shu uchburchakka ichki chizilgan aylana radiusiga teng.",
          'Осевое сечение — треугольник со сторонами $13$, $13$, $10$; радиус шара равен радиусу вписанной в него окружности.',
          'The axial section is a triangle with sides $13$, $13$, $10$; the radius of the ball is the inradius of this triangle.',
        ),
        S('$S=\\frac{10\\cdot 12}{2}=60,\\quad p=\\frac{13+13+10}{2}=18$'),
        S('$r=\\frac{S}{p}=\\frac{60}{18}=\\frac{10}{3}$'),
      ],
      H(
        T(
          "Konus va sharning o'q kesimini qarang.",
          'Рассмотрите осевое сечение конуса и шара.',
          'Look at the axial section of the cone and the ball.',
        ),
        T(
          'Uchburchakka ichki chizilgan aylana radiusi: $r=\\frac{S}{p}$.',
          'Радиус вписанной в треугольник окружности: $r=\\frac{S}{p}$.',
          'The inradius of a triangle is $r=\\frac{S}{p}$.',
        ),
        S('$r=\\frac{60}{18}$'),
      ),
      // distance from (0, r) to the line 12x + 5y = 60 equals r
      'solve(Eq((60-5*r)/13,r),r)[0]',
    ),
    {
      figure: fig(
        'Konus va unga ichki chizilgan shar: balandlik 12, asos radiusi 5',
        'Конус и вписанный в него шар: высота 12, радиус основания 5',
        'A cone with an inscribed ball; height 12, base radius 5',
        [
          sg([-5, 0], [0, 12]),
          sg([5, 0], [0, 12]),
          { t: 'arc', c: [0, 0], rx: 5, ry: 1, from: 180, to: 360 },
          { t: 'arc', c: [0, 0], rx: 5, ry: 1, from: 0, to: 180, dash: true },
          { t: 'circle', c: [0, 3.333], r: 3.333 },
          { t: 'arc', c: [0, 3.333], rx: 3.333, ry: 0.7, from: 180, to: 360 },
          { t: 'arc', c: [0, 3.333], rx: 3.333, ry: 0.7, from: 0, to: 180, dash: true },
          { t: 'dot', at: [0, 3.333] },
          sg([0, 12], [0, 0], { dash: true }),
          sg([0, 0], [5, 0], { dash: true }),
          tx(0, 8.7, '12', 'e'),
          tx(3.7, 0, '5', 'n'),
        ],
        280,
      ),
    },
  ),
  past(
    16,
    'att-round-solids',
    4,
    mc(
      T(
        "Konusning uchi va asosining $120^\\circ$ li yoyini tortib turgan vatari orqali tekislik o'tkazilgan. Tekislik asos bilan $45^\\circ$ li burchak hosil qiladi, asos radiusi $4$ cm. Kesim yuzini ($\\text{cm}^2$ da) toping.",
        'Через вершину конуса и хорду основания, стягивающую дугу $120^\\circ$, проведена плоскость. Она образует с основанием угол $45^\\circ$, радиус основания $4$ см. Найдите площадь сечения (в $\\text{см}^2$).',
        'A plane passes through the vertex of a cone and a chord of the base that subtends an arc of $120^\\circ$. It makes an angle of $45^\\circ$ with the base; the base radius is $4$ cm. Find the area of the section (in $\\text{cm}^2$).',
      ),
      '$4\\sqrt{6}$',
      ['$5\\sqrt{3}$', '$5\\sqrt{6}$', '$4\\sqrt{3}$'],
      [
        T(
          "$O$ — asos markazi, $AB$ — vatar, $M$ — uning o'rtasi. $\\angle AOB=120^\\circ$, shuning uchun $AB=2\\cdot 4\\sin 60^\\circ=4\\sqrt{3}$, $OM=4\\cos 60^\\circ=2$.",
          '$O$ — центр основания, $AB$ — хорда, $M$ — её середина. $\\angle AOB=120^\\circ$, поэтому $AB=2\\cdot 4\\sin 60^\\circ=4\\sqrt{3}$, $OM=4\\cos 60^\\circ=2$.',
          'Let $O$ be the centre of the base, $AB$ the chord and $M$ its midpoint. $\\angle AOB=120^\\circ$, so $AB=2\\cdot 4\\sin 60^\\circ=4\\sqrt{3}$ and $OM=4\\cos 60^\\circ=2$.',
        ),
        T(
          '$P$ — konus uchi. $OM\\perp AB$ va $PM\\perp AB$, demak $\\angle PMO=45^\\circ$ — tekisliklar orasidagi burchak.',
          '$P$ — вершина конуса. $OM\\perp AB$ и $PM\\perp AB$, значит, $\\angle PMO=45^\\circ$ — угол между плоскостями.',
          'Let $P$ be the vertex. $OM\\perp AB$ and $PM\\perp AB$, so $\\angle PMO=45^\\circ$ is the angle between the planes.',
        ),
        S('$PM=\\frac{OM}{\\cos 45^\\circ}=2\\sqrt{2}$'),
        S('$S=\\frac{1}{2}AB\\cdot PM=\\frac{1}{2}\\cdot 4\\sqrt{3}\\cdot 2\\sqrt{2}=4\\sqrt{6}$'),
      ],
      H(
        T(
          'Kesim — teng yonli uchburchak. Uning asosi va balandligini toping.',
          'Сечение — равнобедренный треугольник. Найдите его основание и высоту.',
          'The section is an isosceles triangle. Find its base and its height.',
        ),
        T(
          "Vatarning o'rtasidan markazgacha va konus uchigacha kesmalar o'tkazing — ular orasidagi burchak $45^\\circ$.",
          'Соедините середину хорды с центром и с вершиной конуса — угол между этими отрезками $45^\\circ$.',
          'Join the midpoint of the chord to the centre and to the vertex — the angle between these segments is $45^\\circ$.',
        ),
        S(
          '$S=\\frac{1}{2}\\cdot 2R\\sin 60^\\circ\\cdot\\frac{R\\cos 60^\\circ}{\\cos 45^\\circ}$',
        ),
      ),
      // A, B = (2, ±s, 0), P = (0, 0, 2): half of |MA x MP| doubled
      '(lambda s: sqrt((4*s)**2+(4*s)**2)/2)(2*sqrt(3))',
      '4*sqrt(6)',
    ),
    {
      figure: fig(
        "Konus: P uch, O asos markazi, AB vatar, M uning o'rtasi, PAB kesim bo'yalgan, PMO burchak 45°",
        'Конус: P — вершина, O — центр основания, AB — хорда, M — её середина, сечение PAB закрашено, угол PMO равен 45°',
        'Cone with vertex P, base centre O, chord AB with midpoint M; section PAB is shaded; angle PMO is 45°',
        [
          {
            t: 'poly',
            p: [
              [0, 2],
              [0, -1.3],
              [3.464, 0.65],
            ],
            shade: true,
          },
          sg([0, 2], [-3.04, 0.845]),
          sg([0, 2], [3.04, 0.845]),
          { t: 'arc', c: [0, 0], rx: 4, ry: 1.3, from: 139.5, to: 400.5 },
          { t: 'arc', c: [0, 0], rx: 4, ry: 1.3, from: 40.5, to: 139.5, dash: true },
          sg([0, 0], [1.732, -0.325], { dash: true }),
          sg([0, 2], [0, 0], { dash: true }),
          sg([0, 2], [1.732, -0.325]),
          { t: 'angle', v: [1.732, -0.325], a: [0, 0], b: [0, 2] },
          tx(0, 2, 'P', 'n'),
          tx(0, 0, 'O', 'w'),
          tx(0, -1.3, 'A', 's'),
          tx(3.464, 0.65, 'B', 'e'),
          tx(1.732, -0.325, 'M', 'se'),
        ],
      ),
    },
  ),
  past(
    17,
    'att-progressions',
    3,
    mcn(
      T(
        "Anvar $4$ ta qalam va $2$ ta yon daftar, Begzod $6$ ta qalam va $1$ ta yon daftar, Sardor $3$ ta qalam va $1$ ta yon daftar oldi. Bitta qalam $3000$ so'm. Anvar, Begzod va Sardor to'lagan pullar shu tartibda geometrik progressiya tashkil qiladi. Uchalasi jami necha so'm to'lagan?",
        'Анвар купил $4$ ручки и $2$ блокнота, Бегзод — $6$ ручек и $1$ блокнот, Сардор — $3$ ручки и $1$ блокнот. Ручка стоит $3000$ сумов. Суммы, уплаченные Анваром, Бегзодом и Сардором, в этом порядке образуют геометрическую прогрессию. Сколько сумов они заплатили вместе?',
        'Anvar bought $4$ pens and $2$ notebooks, Begzod $6$ pens and $1$ notebook, Sardor $3$ pens and $1$ notebook. A pen costs $3000$ sums. The amounts paid by Anvar, Begzod and Sardor, in this order, form a geometric progression. How many sums did they pay altogether?',
      ),
      111000,
      [87000, 99000, 75000],
      [
        T(
          "Yon daftar narxi $n$ ming so'm bo'lsin. To'lovlar (ming so'm): $12+2n$, $18+n$, $9+n$.",
          'Пусть блокнот стоит $n$ тысяч сумов. Платежи (тыс. сумов): $12+2n$, $18+n$, $9+n$.',
          'Let a notebook cost $n$ thousand sums. The payments (thousand sums) are $12+2n$, $18+n$, $9+n$.',
        ),
        T(
          "O'rta had xossasi: $(18+n)^2=(12+2n)(9+n)$, bundan $n^2-6n-216=0$.",
          'Свойство среднего члена: $(18+n)^2=(12+2n)(9+n)$, откуда $n^2-6n-216=0$.',
          'The middle-term property gives $(18+n)^2=(12+2n)(9+n)$, so $n^2-6n-216=0$.',
        ),
        T(
          "$n=18$ yoki $n=-12$; narx musbat, demak $n=18$. To'lovlar: $48$, $36$, $27$ ming so'm (maxraj $\\frac{3}{4}$).",
          '$n=18$ или $n=-12$; цена положительна, значит, $n=18$. Платежи: $48$, $36$, $27$ тысяч (знаменатель $\\frac{3}{4}$).',
          '$n=18$ or $n=-12$; the price is positive, so $n=18$. The payments are $48$, $36$, $27$ thousand (ratio $\\frac{3}{4}$).',
        ),
        T(
          "Jami: $48+36+27=111$ ming, ya'ni $111000$ so'm.",
          'Всего: $48+36+27=111$ тысяч, то есть $111000$ сумов.',
          'In total $48+36+27=111$ thousand, that is $111000$ sums.',
        ),
      ],
      H(
        T(
          "Yon daftar narxini noma'lum deb oling va uchta to'lovni yozing.",
          'Обозначьте цену блокнота и запишите три платежа.',
          'Denote the price of a notebook and write the three payments.',
        ),
        T(
          "Geometrik progressiyada o'rta hadning kvadrati chetki hadlar ko'paytmasiga teng.",
          'В геометрической прогрессии квадрат среднего члена равен произведению крайних.',
          'In a geometric progression the square of the middle term equals the product of the outer ones.',
        ),
        S('$(18+n)^2=(12+2n)(9+n)$'),
      ),
      '[(39+4*v)*1000 for v in solve((18+n)**2-(12+2*n)*(9+n),n) if v>0][0]',
    ),
  ),
  past(
    18,
    'att-derivative',
    2,
    mc(
      T(
        "Mulohazalarning to'g'ri yoki noto'g'riligini aniqlang:\n1) $2\\sin^2\\alpha=1+\\cos 2\\alpha$ — ayniyat;\n2) $f$ va $g$ differensiallanuvchi bo'lsa, $\\left(f(g(x))\\right)'=f'(g(x))\\cdot g'(x)$;\n3) $x\\ne 0$ da $\\int\\frac{1}{x}dx=\\ln|x|+C$.",
        "Определите, верны ли утверждения:\n1) $2\\sin^2\\alpha=1+\\cos 2\\alpha$ — тождество;\n2) если $f$ и $g$ дифференцируемы, то $\\left(f(g(x))\\right)'=f'(g(x))\\cdot g'(x)$;\n3) $\\int\\frac{1}{x}dx=\\ln|x|+C$ при $x\\ne 0$.",
        "Decide whether each statement is true:\n1) $2\\sin^2\\alpha=1+\\cos 2\\alpha$ is an identity;\n2) if $f$ and $g$ are differentiable, then $\\left(f(g(x))\\right)'=f'(g(x))\\cdot g'(x)$;\n3) $\\int\\frac{1}{x}dx=\\ln|x|+C$ for $x\\ne 0$.",
      ),
      tf('011'),
      [tf('010'), tf('111'), tf('000')],
      [
        T(
          "1) $\\cos 2\\alpha=1-2\\sin^2\\alpha$, demak $2\\sin^2\\alpha=1-\\cos 2\\alpha$. Masalan, $\\alpha=0$ da $0\\ne 2$. Mulohaza noto'g'ri.",
          '1) $\\cos 2\\alpha=1-2\\sin^2\\alpha$, поэтому $2\\sin^2\\alpha=1-\\cos 2\\alpha$. Например, при $\\alpha=0$ получаем $0\\ne 2$. Утверждение неверно.',
          '1) $\\cos 2\\alpha=1-2\\sin^2\\alpha$, so $2\\sin^2\\alpha=1-\\cos 2\\alpha$. For example, $\\alpha=0$ gives $0\\ne 2$. The statement is false.',
        ),
        T(
          "2) Bu murakkab funksiya hosilasi formulasi. Mulohaza to'g'ri.",
          '2) Это формула производной сложной функции. Утверждение верно.',
          '2) This is the chain rule. The statement is true.',
        ),
        T(
          "3) $x>0$ da $(\\ln x)'=\\frac{1}{x}$, $x<0$ da $(\\ln(-x))'=\\frac{-1}{-x}=\\frac{1}{x}$. Mulohaza to'g'ri.",
          "3) При $x>0$ $(\\ln x)'=\\frac{1}{x}$, при $x<0$ $(\\ln(-x))'=\\frac{-1}{-x}=\\frac{1}{x}$. Утверждение верно.",
          "3) For $x>0$ $(\\ln x)'=\\frac{1}{x}$, for $x<0$ $(\\ln(-x))'=\\frac{-1}{-x}=\\frac{1}{x}$. The statement is true.",
        ),
      ],
      H(
        T(
          "1-mulohazani $\\alpha=0$ da tekshirib ko'ring.",
          'Проверьте утверждение 1 при $\\alpha=0$.',
          'Test statement 1 at $\\alpha=0$.',
        ),
        T(
          'Integralni tekshirish uchun natijani differensiallang ($x>0$ va $x<0$ ni alohida).',
          'Чтобы проверить интеграл, продифференцируйте результат (отдельно $x>0$ и $x<0$).',
          'To check the integral, differentiate the result (separately for $x>0$ and $x<0$).',
        ),
        S('$2\\sin^2\\alpha=1-\\cos 2\\alpha$'),
      ),
    ),
  ),
  past(
    19,
    'att-equations',
    4,
    mcn(
      T(
        '$\\sqrt[5]{32x^2-32}+\\sqrt[5]{(x+1)^2}+\\sqrt[5]{(1-x)^2}=0$ tenglama nechta haqiqiy yechimga ega?',
        'Сколько действительных решений имеет уравнение $\\sqrt[5]{32x^2-32}+\\sqrt[5]{(x+1)^2}+\\sqrt[5]{(1-x)^2}=0$?',
        'How many real solutions does the equation $\\sqrt[5]{32x^2-32}+\\sqrt[5]{(x+1)^2}+\\sqrt[5]{(1-x)^2}=0$ have?',
      ),
      1,
      [2, 3, 0],
      [
        T(
          '$a=\\sqrt[5]{x+1}$, $b=\\sqrt[5]{x-1}$ deb belgilaymiz. $\\sqrt[5]{32(x+1)(x-1)}=2ab$, $\\sqrt[5]{(1-x)^2}=b^2$.',
          'Обозначим $a=\\sqrt[5]{x+1}$, $b=\\sqrt[5]{x-1}$. Тогда $\\sqrt[5]{32(x+1)(x-1)}=2ab$, $\\sqrt[5]{(1-x)^2}=b^2$.',
          'Let $a=\\sqrt[5]{x+1}$, $b=\\sqrt[5]{x-1}$. Then $\\sqrt[5]{32(x+1)(x-1)}=2ab$ and $\\sqrt[5]{(1-x)^2}=b^2$.',
        ),
        T(
          "Tenglama to'la kvadratga keladi: $a^2+2ab+b^2=0$, $(a+b)^2=0$, $a=-b$.",
          'Уравнение сводится к полному квадрату: $a^2+2ab+b^2=0$, $(a+b)^2=0$, $a=-b$.',
          'The equation becomes a perfect square: $a^2+2ab+b^2=0$, $(a+b)^2=0$, $a=-b$.',
        ),
        T(
          "Beshinchi darajaga ko'taramiz: $x+1=-(x-1)$, $2x=0$, $x=0$ — yagona yechim.",
          'Возводим в пятую степень: $x+1=-(x-1)$, $2x=0$, $x=0$ — единственное решение.',
          'Raise to the fifth power: $x+1=-(x-1)$, $2x=0$, so $x=0$ is the only solution.',
        ),
        T(
          'Tekshirish: $\\sqrt[5]{-32}+1+1=-2+2=0$. Javob: $1$ ta.',
          'Проверка: $\\sqrt[5]{-32}+1+1=-2+2=0$. Ответ: одно решение.',
          'Check: $\\sqrt[5]{-32}+1+1=-2+2=0$. Answer: one solution.',
        ),
      ],
      H(
        T(
          "$32x^2-32$ ni ko'paytuvchilarga ajrating.",
          'Разложите $32x^2-32$ на множители.',
          'Factor $32x^2-32$.',
        ),
        T(
          "$a=\\sqrt[5]{x+1}$, $b=\\sqrt[5]{x-1}$ almashtirishda chap tomon qaysi formulaga o'xshaydi?",
          'На какую формулу похожа левая часть после замены $a=\\sqrt[5]{x+1}$, $b=\\sqrt[5]{x-1}$?',
          'After the substitution $a=\\sqrt[5]{x+1}$, $b=\\sqrt[5]{x-1}$, which formula does the left side resemble?',
        ),
        S('$(a+b)^2=0\\ \\Rightarrow\\ x+1=1-x$'),
      ),
      'solve(Eq(x+1,1-x),x).count(0)',
    ),
  ),
];
