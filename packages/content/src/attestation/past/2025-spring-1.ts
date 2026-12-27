/** Attestation, spring 2025: questions 1–20. */
import { H, S, T, TG, TL, mcf, mcn } from '../../programs/bank-kit';
import { mc, opt } from '../../school/kit';
import { past, type PastItem } from './types';

/** Same formula in three languages: English gets the decimal point and commas in coordinates. */
const M = (s: string) => T(s, s, s.replace(/\{,\}/g, '.').replace(/;/g, ','));
const oM = (s: string) => JSON.stringify(M(s));
/** Points of the graph y = f(x) on [a; b]. */
const gr = (f: (x: number) => number, a: number, b: number, n = 24): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = a + ((b - a) * i) / n;
    return [Number(x.toFixed(3)), Number(f(x).toFixed(3))];
  });

export const spring2025p1: PastItem[] = [
  past(
    1,
    'att-quadrilaterals',
    4,
    mcf(
      T(
        '$ABCD$ trapetsiyaning $AB$ va $CD$ yon tomonlarida $E$ va $F$ nuqtalar olingan, $AF$ va $ED$ kesmalar $O$ nuqtada kesishadi. $AD:BC=2:1$, $AE:AB=1:2$, $FD:CD=2:3$ va trapetsiyaning yuzi $30$. $AOE$ uchburchakning yuzini toping.',
        'На боковых сторонах $AB$ и $CD$ трапеции $ABCD$ взяты точки $E$ и $F$, отрезки $AF$ и $ED$ пересекаются в точке $O$. $AD:BC=2:1$, $AE:AB=1:2$, $FD:CD=2:3$, площадь трапеции равна $30$. Найдите площадь треугольника $AOE$.',
        'Points $E$ and $F$ lie on the legs $AB$ and $CD$ of trapezoid $ABCD$; segments $AF$ and $ED$ meet at $O$. $AD:BC=2:1$, $AE:AB=1:2$, $FD:CD=2:3$ and the area of the trapezoid is $30$. Find the area of triangle $AOE$.',
      ),
      [10, 3],
      [
        [10, 1],
        [5, 2],
        [20, 3],
      ],
      [
        T(
          "$BC=a$, $AD=2a$, balandlik $h$ bo'lsin: $\\frac{a+2a}{2}h=30$, demak $ah=20$.",
          'Пусть $BC=a$, $AD=2a$, высота $h$: $\\frac{a+2a}{2}h=30$, значит $ah=20$.',
          'Let $BC=a$, $AD=2a$ and the height be $h$: $\\frac{a+2a}{2}h=30$, so $ah=20$.',
        ),
        T(
          '$E$ nuqta $AD$ dan $\\frac{h}{2}$ balandlikda, $F$ nuqta $\\frac{2h}{3}$ balandlikda: $S_{AED}=\\frac{2a\\cdot h/2}{2}=10$, $S_{AFD}=\\frac{2a\\cdot 2h/3}{2}=\\frac{40}{3}$.',
          'Точка $E$ на высоте $\\frac{h}{2}$ над $AD$, точка $F$ на высоте $\\frac{2h}{3}$: $S_{AED}=\\frac{2a\\cdot h/2}{2}=10$, $S_{AFD}=\\frac{2a\\cdot 2h/3}{2}=\\frac{40}{3}$.',
          'Point $E$ is at height $\\frac{h}{2}$ above $AD$ and $F$ at $\\frac{2h}{3}$: $S_{AED}=\\frac{2a\\cdot h/2}{2}=10$, $S_{AFD}=\\frac{2a\\cdot 2h/3}{2}=\\frac{40}{3}$.',
        ),
        T(
          "Koordinatalarda $A(0;0)$, $D(2a;0)$. $B$ ning absissasi $p$ bo'lsa, $E\\left(\\frac{p}{2};\\frac{h}{2}\\right)$, $F\\left(\\frac{2(p+a)+2a}{3};\\frac{2h}{3}\\right)$. $AF$ va $ED$ kesishgan $O$ nuqtaning balandligi $\\frac{h}{3}$.",
          'В координатах $A(0;0)$, $D(2a;0)$. Если абсцисса $B$ равна $p$, то $E\\left(\\frac{p}{2};\\frac{h}{2}\\right)$, $F\\left(\\frac{2(p+a)+2a}{3};\\frac{2h}{3}\\right)$. Высота точки $O$ пересечения $AF$ и $ED$ равна $\\frac{h}{3}$.',
          'In coordinates $A(0,0)$, $D(2a,0)$. If $B$ has abscissa $p$, then $E\\left(\\frac{p}{2},\\frac{h}{2}\\right)$, $F\\left(\\frac{2(p+a)+2a}{3},\\frac{2h}{3}\\right)$. The intersection $O$ of $AF$ and $ED$ is at height $\\frac{h}{3}$.',
        ),
        T(
          '$S_{AOD}=\\frac{2a\\cdot h/3}{2}=\\frac{20}{3}$, $S_{AOE}=S_{AED}-S_{AOD}=10-\\frac{20}{3}=\\frac{10}{3}$.',
          '$S_{AOD}=\\frac{2a\\cdot h/3}{2}=\\frac{20}{3}$, $S_{AOE}=S_{AED}-S_{AOD}=10-\\frac{20}{3}=\\frac{10}{3}$.',
          '$S_{AOD}=\\frac{2a\\cdot h/3}{2}=\\frac{20}{3}$, $S_{AOE}=S_{AED}-S_{AOD}=10-\\frac{20}{3}=\\frac{10}{3}$.',
        ),
      ],
      H(
        T(
          '$AOE$ uchburchakni $AED$ va $AOD$ uchburchaklar ayirmasi deb qarang.',
          'Рассмотрите треугольник $AOE$ как разность треугольников $AED$ и $AOD$.',
          'See triangle $AOE$ as the difference of triangles $AED$ and $AOD$.',
        ),
        T(
          'Hamma yuzani $AD$ asos va shu asosga tushirilgan balandliklar orqali yozing.',
          'Выразите все площади через основание $AD$ и высоты к нему.',
          'Write every area through the base $AD$ and the heights onto it.',
        ),
        T(
          '$E$, $F$ va $O$ ning $AD$ dan balandliklari: $\\frac{h}{2}$, $\\frac{2h}{3}$, $\\frac{h}{3}$.',
          'Высоты точек $E$, $F$ и $O$ над $AD$: $\\frac{h}{2}$, $\\frac{2h}{3}$, $\\frac{h}{3}$.',
          'The heights of $E$, $F$ and $O$ above $AD$ are $\\frac{h}{2}$, $\\frac{2h}{3}$, $\\frac{h}{3}$.',
        ),
      ),
      // A(0,0), D(4,0), B(1,10), C(3,10); O = AF ∩ ED
      '(lambda O: Abs(O[0]*5 - O[1]*Rational(1,2))/2)((lambda s: (s[x], s[y]))(solve([Eq(y*Rational(10,3), x*Rational(20,3)), Eq((y)*(Rational(1,2)-4), 5*(x-4))],[x,y])))',
    ),
    {
      figure: {
        alt: {
          uz: "ABCD trapetsiya, E yon tomon AB da, F yon tomon CD da, AF va ED kesmalar O da kesishadi, AOE uchburchak bo'yalgan",
          ru: 'Трапеция ABCD, E на стороне AB, F на стороне CD, отрезки AF и ED пересекаются в O, треугольник AOE закрашен',
          en: 'Trapezoid ABCD with E on AB and F on CD; AF and ED meet at O; triangle AOE is shaded',
        },
        items: [
          {
            t: 'poly',
            p: [
              [0, 0],
              [1.5, 4],
              [4.5, 4],
              [6, 0],
            ],
          },
          {
            t: 'poly',
            p: [
              [0, 0],
              [0.75, 2],
              [2.5, 1.333],
            ],
            shade: true,
          },
          { t: 'seg', a: [0, 0], b: [5, 2.667] },
          { t: 'seg', a: [0.75, 2], b: [6, 0] },
          { t: 'text', at: [0, 0], s: 'A', pos: 'sw' },
          { t: 'text', at: [1.5, 4], s: 'B', pos: 'nw' },
          { t: 'text', at: [4.5, 4], s: 'C', pos: 'ne' },
          { t: 'text', at: [6, 0], s: 'D', pos: 'se' },
          { t: 'text', at: [0.75, 2], s: 'E', pos: 'w' },
          { t: 'text', at: [5, 2.667], s: 'F', pos: 'e' },
          { t: 'text', at: [2.5, 1.333], s: 'O', pos: 's' },
        ],
      },
    },
  ),
  past(
    2,
    'att-triangles',
    3,
    mcn(
      T(
        "$ABC$ uchburchakning $AB$ tomonida $D$ nuqta olingan: $AD=4$, $DB=5$. $BC=12$, $AC=6$ bo'lsa, $CD$ ni toping.",
        'На стороне $AB$ треугольника $ABC$ взята точка $D$: $AD=4$, $DB=5$. $BC=12$, $AC=6$. Найдите $CD$.',
        'Point $D$ lies on side $AB$ of triangle $ABC$ with $AD=4$, $DB=5$. If $BC=12$ and $AC=6$, find $CD$.',
      ),
      8,
      [6, 7, 9],
      [
        T(
          '$AC^2=36$ va $AD\\cdot AB=4\\cdot 9=36$, demak $\\frac{AC}{AD}=\\frac{AB}{AC}$.',
          '$AC^2=36$ и $AD\\cdot AB=4\\cdot 9=36$, значит $\\frac{AC}{AD}=\\frac{AB}{AC}$.',
          '$AC^2=36$ and $AD\\cdot AB=4\\cdot 9=36$, so $\\frac{AC}{AD}=\\frac{AB}{AC}$.',
        ),
        T(
          "$A$ burchak umumiy, shuning uchun $\\triangle ACD\\sim\\triangle ABC$, o'xshashlik koeffitsiyenti $\\frac{AC}{AB}=\\frac{6}{9}=\\frac{2}{3}$.",
          'Угол $A$ общий, поэтому $\\triangle ACD\\sim\\triangle ABC$ с коэффициентом $\\frac{AC}{AB}=\\frac{6}{9}=\\frac{2}{3}$.',
          'Angle $A$ is common, so $\\triangle ACD\\sim\\triangle ABC$ with ratio $\\frac{AC}{AB}=\\frac{6}{9}=\\frac{2}{3}$.',
        ),
        S('$CD=\\frac{2}{3}\\cdot BC=\\frac{2}{3}\\cdot 12=8$'),
      ],
      H(
        T(
          '$AC^2$ va $AD\\cdot AB$ ni solishtiring.',
          'Сравните $AC^2$ и $AD\\cdot AB$.',
          'Compare $AC^2$ with $AD\\cdot AB$.',
        ),
        T(
          "$A$ burchagi umumiy bo'lgan ikki uchburchak o'xshash bo'ladimi?",
          'Подобны ли два треугольника с общим углом $A$?',
          'Are the two triangles with the common angle $A$ similar?',
        ),
        T(
          '$\\triangle ACD\\sim\\triangle ABC$, koeffitsiyent $\\frac{2}{3}$.',
          '$\\triangle ACD\\sim\\triangle ABC$, коэффициент $\\frac{2}{3}$.',
          '$\\triangle ACD\\sim\\triangle ABC$ with ratio $\\frac{2}{3}$.',
        ),
      ),
      'sqrt((5*36 + 4*144)*Rational(1,9) - 20)',
    ),
    {
      figure: {
        alt: {
          uz: 'ABC uchburchak, D nuqta AB tomonda, AD=4, DB=5, BC=12, AC=6, CD kesma',
          ru: 'Треугольник ABC, точка D на AB, AD=4, DB=5, BC=12, AC=6, отрезок CD',
          en: 'Triangle ABC with D on AB, AD=4, DB=5, BC=12, AC=6 and segment CD',
        },
        items: [
          {
            t: 'poly',
            p: [
              [0, 0],
              [9, 0],
              [-1.5, -5.809],
            ],
          },
          { t: 'seg', a: [4, 0], b: [-1.5, -5.809] },
          { t: 'text', at: [0, 0], s: 'A', pos: 'nw' },
          { t: 'text', at: [4, 0], s: 'D', pos: 'n' },
          { t: 'text', at: [9, 0], s: 'B', pos: 'ne' },
          { t: 'text', at: [-1.5, -5.809], s: 'C', pos: 'sw' },
          { t: 'text', at: [2, 0], s: '4', pos: 'n' },
          { t: 'text', at: [6.5, 0], s: '5', pos: 'n' },
          { t: 'text', at: [-0.75, -2.9], s: '6', pos: 'w' },
          { t: 'text', at: [3.75, -2.9], s: '12', pos: 'se' },
          { t: 'text', at: [1.25, -2.9], s: 'x', pos: 'nw' },
        ],
      },
    },
  ),
  past(
    3,
    'att-probability',
    3,
    mcf(
      T(
        "Uchta qutida detallar bor: birinchisida $5$ ta yaroqli va $5$ ta yaroqsiz, ikkinchisida $7$ ta yaroqli va $3$ ta yaroqsiz, uchinchisida $9$ ta yaroqli va $1$ ta yaroqsiz. Tavakkaliga tanlangan qutidan olingan detal yaroqli chiqdi. U birinchi qutidan olingan bo'lish ehtimolini toping.",
        'В трёх коробках лежат детали: в первой $5$ годных и $5$ бракованных, во второй $7$ годных и $3$ бракованные, в третьей $9$ годных и $1$ бракованная. Из наугад выбранной коробки достали деталь, она оказалась годной. Найдите вероятность того, что её достали из первой коробки.',
        'Three boxes hold parts: the first has $5$ good and $5$ defective, the second $7$ good and $3$ defective, the third $9$ good and $1$ defective. A part taken from a randomly chosen box turns out to be good. Find the probability that it came from the first box.',
      ),
      [5, 21],
      [
        [17, 18],
        [7, 18],
        [19, 22],
      ],
      [
        T(
          'Har bir quti $\\frac{1}{3}$ ehtimol bilan tanlanadi. Yaroqli detal chiqish ehtimollari: $P(A\\mid H_1)=\\frac{5}{10}$, $P(A\\mid H_2)=\\frac{7}{10}$, $P(A\\mid H_3)=\\frac{9}{10}$.',
          'Каждая коробка выбирается с вероятностью $\\frac{1}{3}$. Вероятности достать годную деталь: $P(A\\mid H_1)=\\frac{5}{10}$, $P(A\\mid H_2)=\\frac{7}{10}$, $P(A\\mid H_3)=\\frac{9}{10}$.',
          'Each box is chosen with probability $\\frac{1}{3}$. The chances of a good part are $P(A\\mid H_1)=\\frac{5}{10}$, $P(A\\mid H_2)=\\frac{7}{10}$, $P(A\\mid H_3)=\\frac{9}{10}$.',
        ),
        T(
          "To'la ehtimollik: $P(A)=\\frac{1}{3}\\left(\\frac{5}{10}+\\frac{7}{10}+\\frac{9}{10}\\right)=\\frac{1}{3}\\cdot\\frac{21}{10}=\\frac{7}{10}$.",
          'Полная вероятность: $P(A)=\\frac{1}{3}\\left(\\frac{5}{10}+\\frac{7}{10}+\\frac{9}{10}\\right)=\\frac{1}{3}\\cdot\\frac{21}{10}=\\frac{7}{10}$.',
          'Total probability: $P(A)=\\frac{1}{3}\\left(\\frac{5}{10}+\\frac{7}{10}+\\frac{9}{10}\\right)=\\frac{1}{3}\\cdot\\frac{21}{10}=\\frac{7}{10}$.',
        ),
        T(
          'Bayes formulasi: $P(H_1\\mid A)=\\frac{\\frac{1}{3}\\cdot\\frac{5}{10}}{\\frac{7}{10}}=\\frac{1}{6}\\cdot\\frac{10}{7}=\\frac{5}{21}$.',
          'Формула Байеса: $P(H_1\\mid A)=\\frac{\\frac{1}{3}\\cdot\\frac{5}{10}}{\\frac{7}{10}}=\\frac{1}{6}\\cdot\\frac{10}{7}=\\frac{5}{21}$.',
          "Bayes' formula: $P(H_1\\mid A)=\\frac{\\frac{1}{3}\\cdot\\frac{5}{10}}{\\frac{7}{10}}=\\frac{1}{6}\\cdot\\frac{10}{7}=\\frac{5}{21}$.",
        ),
      ],
      H(
        T(
          "Hodisa ro'y berdi, endi uning sababi (qaysi quti) ehtimoli so'ralmoqda.",
          'Событие уже произошло, ищем вероятность его причины (какая коробка).',
          'The event has happened; we need the probability of its cause (which box).',
        ),
        T(
          "Avval yaroqli detal chiqishining to'la ehtimolini toping, keyin Bayes formulasini qo'llang.",
          'Сначала найдите полную вероятность годной детали, затем примените формулу Байеса.',
          "First find the total probability of a good part, then use Bayes' formula.",
        ),
        S('$P(H_1\\mid A)=\\frac{P(H_1)\\cdot P(A\\mid H_1)}{P(A)}$'),
      ),
      '(lambda w: Rational(w[0],30)/(Rational(w[0],30)+Rational(w[1],30)+Rational(w[2],30)))([5,7,9])',
    ),
  ),
  past(
    4,
    'att-probability',
    2,
    mcf(
      T(
        "Birinchi idishda $5$ ta ko'k va $3$ ta qizil, ikkinchisida $4$ ta ko'k va $4$ ta qizil, uchinchisida $3$ ta ko'k va $5$ ta qizil shar bor. Tavakkaliga bitta idish tanlanib, undan bitta shar olindi. Sharning qizil bo'lish ehtimolini toping.",
        'В первой урне $5$ синих и $3$ красных шара, во второй $4$ синих и $4$ красных, в третьей $3$ синих и $5$ красных. Наугад выбирают урну и достают из неё один шар. Найдите вероятность того, что шар красный.',
        'The first urn has $5$ blue and $3$ red balls, the second $4$ blue and $4$ red, the third $3$ blue and $5$ red. An urn is chosen at random and one ball is drawn from it. Find the probability that the ball is red.',
      ),
      [1, 2],
      [
        [1, 4],
        [1, 3],
        [3, 4],
      ],
      [
        T(
          'Har bir idish $\\frac{1}{3}$ ehtimol bilan tanlanadi, har birida jami $8$ ta shar bor.',
          'Каждая урна выбирается с вероятностью $\\frac{1}{3}$, в каждой всего $8$ шаров.',
          'Each urn is chosen with probability $\\frac{1}{3}$ and holds $8$ balls.',
        ),
        T(
          'Qizil shar chiqish shartli ehtimollari: $\\frac{3}{8}$, $\\frac{4}{8}$, $\\frac{5}{8}$.',
          'Условные вероятности красного шара: $\\frac{3}{8}$, $\\frac{4}{8}$, $\\frac{5}{8}$.',
          'The conditional probabilities of a red ball are $\\frac{3}{8}$, $\\frac{4}{8}$, $\\frac{5}{8}$.',
        ),
        T(
          "To'la ehtimollik formulasi: $P=\\frac{1}{3}\\left(\\frac{3}{8}+\\frac{4}{8}+\\frac{5}{8}\\right)=\\frac{1}{3}\\cdot\\frac{12}{8}=\\frac{1}{2}$.",
          'По формуле полной вероятности: $P=\\frac{1}{3}\\left(\\frac{3}{8}+\\frac{4}{8}+\\frac{5}{8}\\right)=\\frac{1}{3}\\cdot\\frac{12}{8}=\\frac{1}{2}$.',
          'By the total probability formula: $P=\\frac{1}{3}\\left(\\frac{3}{8}+\\frac{4}{8}+\\frac{5}{8}\\right)=\\frac{1}{3}\\cdot\\frac{12}{8}=\\frac{1}{2}$.',
        ),
      ],
      H(
        T(
          'Uchta holni ajrating: birinchi, ikkinchi yoki uchinchi idish tanlandi.',
          'Разберите три случая: выбрана первая, вторая или третья урна.',
          'Split into three cases: the first, second or third urn was chosen.',
        ),
        T(
          "To'la ehtimollik formulasini eslang.",
          'Вспомните формулу полной вероятности.',
          'Recall the total probability formula.',
        ),
        S('$P=\\frac{1}{3}\\left(\\frac{3}{8}+\\frac{4}{8}+\\frac{5}{8}\\right)$'),
      ),
      'Rational([b<3+a for a in [0,1,2] for b in [0,1,2,3,4,5,6,7]].count(True),24)',
    ),
  ),
  past(
    5,
    'att-binomial',
    2,
    mcn(
      T(
        "$(x+y)^n$ yoyilmasidagi barcha koeffitsiyentlar yig'indisi $4096$ ga teng. Yoyilmaning eng katta koeffitsiyentini toping.",
        'Сумма всех коэффициентов разложения $(x+y)^n$ равна $4096$. Найдите наибольший коэффициент разложения.',
        'The sum of all coefficients in the expansion of $(x+y)^n$ is $4096$. Find the largest coefficient of the expansion.',
      ),
      924,
      [792, 864, 936],
      [
        T(
          "$x=y=1$ deb olsak, koeffitsiyentlar yig'indisi chiqadi: $2^n=4096=2^{12}$, demak $n=12$.",
          'При $x=y=1$ получаем сумму коэффициентов: $2^n=4096=2^{12}$, значит $n=12$.',
          'Putting $x=y=1$ gives the sum of the coefficients: $2^n=4096=2^{12}$, so $n=12$.',
        ),
        T(
          "$n=12$ juft, shuning uchun eng katta koeffitsiyent o'rtadagi hadda: $C_{12}^{6}$.",
          'Число $n=12$ чётное, поэтому наибольший коэффициент у среднего члена: $C_{12}^{6}$.',
          'Since $n=12$ is even, the largest coefficient belongs to the middle term: $\\binom{12}{6}$.',
        ),
        S(
          '$\\frac{12!}{6!\\cdot 6!}=\\frac{12\\cdot 11\\cdot 10\\cdot 9\\cdot 8\\cdot 7}{720}=924$',
        ),
      ],
      H(
        T(
          "Koeffitsiyentlar yig'indisini topish uchun $x$ va $y$ ga qanday qiymat berish kerak?",
          'Какие значения $x$ и $y$ дают сумму коэффициентов?',
          'Which values of $x$ and $y$ give the sum of the coefficients?',
        ),
        T(
          "$2^n=4096$ dan $n$ ni toping va o'rtadagi hadga qarang.",
          'Из $2^n=4096$ найдите $n$ и рассмотрите средний член.',
          'Find $n$ from $2^n=4096$ and look at the middle term.',
        ),
        T(
          'Eng katta koeffitsiyent $C_{12}^{6}$.',
          'Наибольший коэффициент $C_{12}^{6}$.',
          'The largest coefficient is $\\binom{12}{6}$.',
        ),
      ),
      'max(((1+x)**(log(4096)/log(2)).simplify()).expand().as_poly(x).all_coeffs())',
    ),
  ),
  past(
    6,
    'att-triangles',
    3,
    mc(
      T(
        "$ABC$ uchburchakning $AC$ tomonida $D$ nuqta olingan: $AD=24$, $DC=8$. $AB=BD$ va $\\angle ABD=120^\\circ$ bo'lsa, $BDC$ uchburchakning yuzini toping.",
        'На стороне $AC$ треугольника $ABC$ взята точка $D$: $AD=24$, $DC=8$. $AB=BD$ и $\\angle ABD=120^\\circ$. Найдите площадь треугольника $BDC$.',
        'Point $D$ lies on side $AC$ of triangle $ABC$ with $AD=24$, $DC=8$. If $AB=BD$ and $\\angle ABD=120^\\circ$, find the area of triangle $BDC$.',
      ),
      '$16\\sqrt{3}$',
      ['$18\\sqrt{3}$', '$15\\sqrt{3}$', '$24\\sqrt{3}$'],
      [
        T(
          '$ABD$ teng yonli, $\\angle A=\\angle D=\\frac{180^\\circ-120^\\circ}{2}=30^\\circ$.',
          'Треугольник $ABD$ равнобедренный, $\\angle A=\\angle D=\\frac{180^\\circ-120^\\circ}{2}=30^\\circ$.',
          'Triangle $ABD$ is isosceles, so $\\angle A=\\angle D=\\frac{180^\\circ-120^\\circ}{2}=30^\\circ$.',
        ),
        T(
          "$BH\\perp AD$ balandlik asosni teng ikkiga bo'ladi: $AH=12$.",
          'Высота $BH\\perp AD$ делит основание пополам: $AH=12$.',
          'The height $BH\\perp AD$ bisects the base: $AH=12$.',
        ),
        TL((l) => `$BH=AH\\cdot${TG[l]} 30^\\circ=12\\cdot\\frac{\\sqrt{3}}{3}=4\\sqrt{3}$`),
        T(
          '$BH$ — $BDC$ uchburchakning ham balandligi: $S_{BDC}=\\frac{1}{2}\\cdot DC\\cdot BH=\\frac{1}{2}\\cdot 8\\cdot 4\\sqrt{3}=16\\sqrt{3}$.',
          '$BH$ — высота и в треугольнике $BDC$: $S_{BDC}=\\frac{1}{2}\\cdot DC\\cdot BH=\\frac{1}{2}\\cdot 8\\cdot 4\\sqrt{3}=16\\sqrt{3}$.',
          '$BH$ is also the height of triangle $BDC$: $S_{BDC}=\\frac{1}{2}\\cdot DC\\cdot BH=\\frac{1}{2}\\cdot 8\\cdot 4\\sqrt{3}=16\\sqrt{3}$.',
        ),
      ],
      H(
        T(
          '$ABD$ va $BDC$ uchburchaklarning $B$ uchidan tushirilgan balandligi umumiy.',
          'У треугольников $ABD$ и $BDC$ общая высота из вершины $B$.',
          'Triangles $ABD$ and $BDC$ share the height from $B$.',
        ),
        T(
          "Teng yonli $ABD$ uchburchakda balandlik asosni ham, $120^\\circ$ li burchakni ham teng ikkiga bo'ladi.",
          'В равнобедренном треугольнике $ABD$ высота делит пополам и основание, и угол $120^\\circ$.',
          'In the isosceles triangle $ABD$ the height bisects both the base and the $120^\\circ$ angle.',
        ),
        T(
          'Balandlik $4\\sqrt{3}$ ga teng, $S=\\frac{1}{2}\\cdot DC\\cdot BH$.',
          'Высота равна $4\\sqrt{3}$, $S=\\frac{1}{2}\\cdot DC\\cdot BH$.',
          'The height is $4\\sqrt{3}$, and $S=\\frac{1}{2}\\cdot DC\\cdot BH$.',
        ),
      ),
      '4*[t for t in solve(2*(y**2-144)+y**2+144,y) if t>0][0]',
      '16*sqrt(3)',
    ),
    {
      figure: {
        alt: {
          uz: "ABC uchburchak, D nuqta AC tomonda, AB va BD teng, ABD burchak 120°, BDC uchburchak bo'yalgan",
          ru: 'Треугольник ABC, точка D на AC, AB равно BD, угол ABD 120°, треугольник BDC закрашен',
          en: 'Triangle ABC with D on AC, AB equals BD, angle ABD is 120°, triangle BDC is shaded',
        },
        w: 340,
        items: [
          {
            t: 'poly',
            p: [
              [0, 0],
              [12, 6.928],
              [32, 0],
            ],
          },
          {
            t: 'poly',
            p: [
              [24, 0],
              [12, 6.928],
              [32, 0],
            ],
            shade: true,
          },
          { t: 'tick', a: [0, 0], b: [12, 6.928] },
          { t: 'tick', a: [12, 6.928], b: [24, 0] },
          { t: 'angle', v: [12, 6.928], a: [0, 0], b: [24, 0], s: '120°' },
          { t: 'text', at: [0, 0], s: 'A', pos: 'sw' },
          { t: 'text', at: [12, 6.928], s: 'B', pos: 'n' },
          { t: 'text', at: [24, 0], s: 'D', pos: 's' },
          { t: 'text', at: [32, 0], s: 'C', pos: 'se' },
          { t: 'text', at: [12, 0], s: '24', pos: 's' },
          { t: 'text', at: [28, 0], s: '8', pos: 's' },
        ],
      },
    },
  ),
  past(
    7,
    'att-trigonometry',
    3,
    mc(
      T(
        '$\\sin 20^\\circ\\cdot\\sin 40^\\circ\\cdot\\sin 80^\\circ$ ni hisoblang.',
        'Вычислите $\\sin 20^\\circ\\cdot\\sin 40^\\circ\\cdot\\sin 80^\\circ$.',
        'Compute $\\sin 20^\\circ\\cdot\\sin 40^\\circ\\cdot\\sin 80^\\circ$.',
      ),
      '$\\frac{\\sqrt{3}}{8}$',
      ['$\\frac{\\sqrt{3}}{4}$', '$\\frac{\\sqrt{3}}{16}$', '$\\frac{\\sqrt{3}}{2}$'],
      [
        S(
          '$\\sin\\alpha\\cdot\\sin(60^\\circ-\\alpha)\\cdot\\sin(60^\\circ+\\alpha)=\\frac{1}{4}\\sin 3\\alpha$',
        ),
        T(
          "$\\alpha=20^\\circ$ bo'lsa, $60^\\circ-\\alpha=40^\\circ$, $60^\\circ+\\alpha=80^\\circ$.",
          'При $\\alpha=20^\\circ$: $60^\\circ-\\alpha=40^\\circ$, $60^\\circ+\\alpha=80^\\circ$.',
          'With $\\alpha=20^\\circ$: $60^\\circ-\\alpha=40^\\circ$, $60^\\circ+\\alpha=80^\\circ$.',
        ),
        S(
          '$\\frac{1}{4}\\sin 60^\\circ=\\frac{1}{4}\\cdot\\frac{\\sqrt{3}}{2}=\\frac{\\sqrt{3}}{8}$',
        ),
      ],
      H(
        T(
          '$40^\\circ$ va $80^\\circ$ ni $60^\\circ$ orqali yozing.',
          'Выразите $40^\\circ$ и $80^\\circ$ через $60^\\circ$.',
          'Write $40^\\circ$ and $80^\\circ$ through $60^\\circ$.',
        ),
        T(
          'Uchlangan burchak sinusi formulasini eslang.',
          'Вспомните формулу синуса тройного угла.',
          'Recall the triple-angle formula for sine.',
        ),
        S(
          '$\\sin\\alpha\\sin(60^\\circ-\\alpha)\\sin(60^\\circ+\\alpha)=\\frac{1}{4}\\sin 3\\alpha$',
        ),
      ),
      'sin(pi/9)*sin(2*pi/9)*sin(4*pi/9)',
      'sqrt(3)/8',
    ),
  ),
  past(
    8,
    'att-combinatorics',
    3,
    mcn(
      T(
        "Do'konda $4$ xil ruchka bor (har bir xilidan yetarlicha). $7$ ta ruchkani necha xil usulda tanlab olish mumkin?",
        'В магазине есть ручки $4$ видов (каждого вида достаточно). Сколькими способами можно выбрать $7$ ручек?',
        'A shop sells $4$ kinds of pens (plenty of each kind). In how many ways can one choose $7$ pens?',
      ),
      120,
      [56, 16384, 2401],
      [
        T(
          'Tartib muhim emas, bir xil ruchkadan bir nechta olish mumkin. Demak, bu takrorlanuvchi guruhlash.',
          'Порядок не важен, ручки одного вида могут повторяться. Это сочетания с повторениями.',
          'Order does not matter and kinds may repeat, so these are combinations with repetition.',
        ),
        T(
          "$x_1+x_2+x_3+x_4=7$ ($x_i\\ge 0$) yechimlari soni kerak: $7$ ta ruchka va $3$ ta to'siqni bir qatorga joylashtiramiz.",
          'Нужно число решений $x_1+x_2+x_3+x_4=7$ ($x_i\\ge 0$): располагаем в ряд $7$ ручек и $3$ перегородки.',
          'We count solutions of $x_1+x_2+x_3+x_4=7$ ($x_i\\ge 0$): put $7$ pens and $3$ dividers in a row.',
        ),
        T(
          '$C_{7+3}^{3}=C_{10}^{3}=\\frac{10\\cdot 9\\cdot 8}{6}=120$',
          '$C_{7+3}^{3}=C_{10}^{3}=\\frac{10\\cdot 9\\cdot 8}{6}=120$',
          '$\\binom{7+3}{3}=\\binom{10}{3}=\\frac{10\\cdot 9\\cdot 8}{6}=120$',
        ),
      ],
      H(
        T(
          "Har bir xildan nechta olinganini yozing: to'rtta sonning yig'indisi nechaga teng?",
          'Запишите, сколько ручек каждого вида взято: чему равна сумма четырёх чисел?',
          'Write how many pens of each kind are taken: what is the sum of the four numbers?',
        ),
        T(
          "Takrorlanuvchi guruhlash formulasini yoki «to'siqlar» usulini qo'llang.",
          'Примените формулу сочетаний с повторениями или метод перегородок.',
          'Use combinations with repetition or the stars-and-bars method.',
        ),
        T(
          '$n$ xildan $k$ ta tanlash: $C_{n+k-1}^{k}$.',
          'Выбор $k$ предметов из $n$ видов: $C_{n+k-1}^{k}$.',
          'Choosing $k$ items from $n$ kinds: $\\binom{n+k-1}{k}$.',
        ),
      ),
      '(lambda R: [a+b+c+d for a in R for b in R for c in R for d in R].count(7))([0,1,2,3,4,5,6,7])',
    ),
  ),
  past(
    9,
    'att-trigonometry',
    2,
    mc(
      T(
        "$\\sin 3x\\cdot\\cos 2x-\\cos 3x\\cdot\\sin 2x=\\frac{1}{2}$ tenglamaning $[0;\\pi]$ kesmadagi ildizlari yig'indisini toping.",
        'Найдите сумму корней уравнения $\\sin 3x\\cdot\\cos 2x-\\cos 3x\\cdot\\sin 2x=\\frac{1}{2}$ на отрезке $[0;\\pi]$.',
        'Find the sum of the roots of $\\sin 3x\\cdot\\cos 2x-\\cos 3x\\cdot\\sin 2x=\\frac{1}{2}$ on the interval $[0,\\pi]$.',
      ),
      '$\\pi$',
      ['$\\frac{3\\pi}{2}$', '$\\frac{2\\pi}{3}$', opt("ildizi yo'q", 'корней нет', 'no roots')],
      [
        T(
          'Chap tomon — ayirma sinusi: $\\sin(3x-2x)=\\sin x$.',
          'Левая часть — синус разности: $\\sin(3x-2x)=\\sin x$.',
          'The left side is the sine of a difference: $\\sin(3x-2x)=\\sin x$.',
        ),
        T(
          '$\\sin x=\\frac{1}{2}$ tenglama $[0;\\pi]$ kesmada ikkita ildizga ega: $x_1=\\frac{\\pi}{6}$, $x_2=\\frac{5\\pi}{6}$.',
          'Уравнение $\\sin x=\\frac{1}{2}$ на $[0;\\pi]$ имеет два корня: $x_1=\\frac{\\pi}{6}$, $x_2=\\frac{5\\pi}{6}$.',
          'On $[0,\\pi]$ the equation $\\sin x=\\frac{1}{2}$ has two roots: $x_1=\\frac{\\pi}{6}$, $x_2=\\frac{5\\pi}{6}$.',
        ),
        S('$\\frac{\\pi}{6}+\\frac{5\\pi}{6}=\\pi$'),
      ],
      H(
        T(
          'Chap tomonni bitta trigonometrik funksiyaga keltiring.',
          'Сведите левую часть к одной тригонометрической функции.',
          'Reduce the left side to a single trigonometric function.',
        ),
        S('$\\sin\\alpha\\cos\\beta-\\cos\\alpha\\sin\\beta=\\sin(\\alpha-\\beta)$'),
        T(
          "$\\sin x=\\frac{1}{2}$ ning $[0;\\pi]$ dagi ikkala ildizini qo'shing.",
          'Сложите оба корня уравнения $\\sin x=\\frac{1}{2}$ на $[0;\\pi]$.',
          'Add both roots of $\\sin x=\\frac{1}{2}$ on $[0,\\pi]$.',
        ),
      ),
      '(lambda s: s[0]+s[1])([k*pi/12 for k in [0,1,2,3,4,5,6,7,8,9,10,11,12] if Abs((sin(k*pi/4)*cos(k*pi/6)-cos(k*pi/4)*sin(k*pi/6)-0.5).evalf())<0.001])',
      'pi',
    ),
  ),
  past(
    10,
    'att-derivative',
    4,
    mcf(
      T(
        "$y=2x^2$, $y=4-x$ chiziqlar va $Oy$ o'qi bilan chegaralangan sohaga ($x\\ge 0$) to'g'ri to'rtburchak ichki chizilgan: bir tomoni $Oy$ o'qida, qolgan ikki uchi parabola va to'g'ri chiziqda yotadi. Uning eng katta yuzini toping.",
        'В область, ограниченную линиями $y=2x^2$, $y=4-x$ и осью $Oy$ ($x\\ge 0$), вписан прямоугольник: одна сторона лежит на оси $Oy$, две другие вершины — на параболе и на прямой. Найдите его наибольшую площадь.',
        'A rectangle is inscribed in the region bounded by $y=2x^2$, $y=4-x$ and the $Oy$ axis ($x\\ge 0$): one side lies on $Oy$, the other two vertices lie on the parabola and on the line. Find its largest area.',
      ),
      [44, 27],
      [
        [35, 22],
        [47, 26],
        [49, 35],
      ],
      [
        T(
          "O'ng tomonning absissasi $x$ bo'lsin. Eni $x$, balandligi $(4-x)-2x^2$.",
          'Пусть абсцисса правой стороны $x$. Ширина $x$, высота $(4-x)-2x^2$.',
          'Let the right side have abscissa $x$. The width is $x$, the height is $(4-x)-2x^2$.',
        ),
        S('$S(x)=x(4-x-2x^2)=4x-x^2-2x^3$'),
        T(
          "$S'(x)=4-2x-6x^2=0$, ya'ni $3x^2+x-2=0$. Musbat ildiz $x=\\frac{2}{3}$; bu nuqtada $S'$ ishorasi $+$ dan $-$ ga o'tadi, demak maksimum.",
          "$S'(x)=4-2x-6x^2=0$, то есть $3x^2+x-2=0$. Положительный корень $x=\\frac{2}{3}$; в нём $S'$ меняет знак с $+$ на $-$, значит это максимум.",
          "$S'(x)=4-2x-6x^2=0$, i.e. $3x^2+x-2=0$. The positive root is $x=\\frac{2}{3}$; there $S'$ changes sign from $+$ to $-$, so it is a maximum.",
        ),
        S(
          '$S\\left(\\frac{2}{3}\\right)=\\frac{2}{3}\\left(4-\\frac{2}{3}-\\frac{8}{9}\\right)=\\frac{2}{3}\\cdot\\frac{22}{9}=\\frac{44}{27}$',
        ),
      ],
      H(
        T(
          "Yuzni bitta $x$ o'zgaruvchi orqali yozing.",
          'Запишите площадь через одну переменную $x$.',
          'Write the area through one variable $x$.',
        ),
        T(
          "Balandlik — to'g'ri chiziq va parabola ordinatalari ayirmasi. Keyin hosila oling.",
          'Высота — разность ординат прямой и параболы. Затем возьмите производную.',
          'The height is the difference of the ordinates of the line and the parabola. Then differentiate.',
        ),
        T(
          '$S(x)=4x-x^2-2x^3$, maksimum $x=\\frac{2}{3}$ da.',
          '$S(x)=4x-x^2-2x^3$, максимум при $x=\\frac{2}{3}$.',
          '$S(x)=4x-x^2-2x^3$ has its maximum at $x=\\frac{2}{3}$.',
        ),
      ),
      '(lambda f: f.subs(x,[t for t in solve(f.diff(x),x) if t>0][0]))(x*(4-x-2*x**2))',
    ),
    {
      figure: {
        alt: {
          uz: "y=2x² parabola, y=4−x to'g'ri chiziq va ular orasida Oy o'qiga tiralgan bo'yalgan to'g'ri to'rtburchak",
          ru: 'Парабола y=2x², прямая y=4−x и закрашенный прямоугольник между ними, примыкающий к оси Oy',
          en: 'Parabola y=2x², line y=4−x and a shaded rectangle between them resting on the Oy axis',
        },
        items: [
          { t: 'axes', x: [-0.7, 4.6], y: [-0.6, 4.9], xl: 'x', yl: 'y' },
          {
            t: 'poly',
            p: [
              [0, 0.889],
              [0.667, 0.889],
              [0.667, 3.333],
              [0, 3.333],
            ],
            shade: true,
          },
          { t: 'curve', p: gr((x) => 2 * x * x, -0.5, 1.5) },
          { t: 'seg', a: [-0.4, 4.4], b: [4.4, -0.4] },
          { t: 'text', at: [1.5, 4.5], s: 'y = 2x²', pos: 'e' },
          { t: 'text', at: [2.7, 1.3], s: 'y = 4 − x', pos: 'ne' },
        ],
      },
    },
  ),
  past(
    11,
    'att-equations',
    3,
    mcn(
      T(
        'Nechta butun son $\\sqrt{-x^2+6x-4}>x-4$ tengsizlikni qanoatlantiradi?',
        'Сколько целых чисел удовлетворяют неравенству $\\sqrt{-x^2+6x-4}>x-4$?',
        'How many integers satisfy the inequality $\\sqrt{-x^2+6x-4}>x-4$?',
      ),
      4,
      [1, 2, 3],
      [
        T(
          "Aniqlanish sohasi: $-x^2+6x-4\\ge 0$, ya'ni $3-\\sqrt{5}\\le x\\le 3+\\sqrt{5}$. Butun sonlar: $1,\\ 2,\\ 3,\\ 4,\\ 5$.",
          'Область определения: $-x^2+6x-4\\ge 0$, то есть $3-\\sqrt{5}\\le x\\le 3+\\sqrt{5}$. Целые числа: $1,\\ 2,\\ 3,\\ 4,\\ 5$.',
          'Domain: $-x^2+6x-4\\ge 0$, i.e. $3-\\sqrt{5}\\le x\\le 3+\\sqrt{5}$. The integers are $1,\\ 2,\\ 3,\\ 4,\\ 5$.',
        ),
        T(
          "$x=1,\\ 2,\\ 3$ da o'ng tomon manfiy, chap tomon manfiy emas: tengsizlik to'g'ri.",
          'При $x=1,\\ 2,\\ 3$ правая часть отрицательна, левая неотрицательна: неравенство верно.',
          'For $x=1,\\ 2,\\ 3$ the right side is negative and the left side is not, so the inequality holds.',
        ),
        T(
          "$x=4$: $\\sqrt{4}=2>0$ — to'g'ri. $x=5$: $\\sqrt{1}=1>1$ — noto'g'ri.",
          '$x=4$: $\\sqrt{4}=2>0$ — верно. $x=5$: $\\sqrt{1}=1>1$ — неверно.',
          '$x=4$: $\\sqrt{4}=2>0$ is true. $x=5$: $\\sqrt{1}=1>1$ is false.',
        ),
        T(
          'Yechimlar: $1,\\ 2,\\ 3,\\ 4$ — jami $4$ ta.',
          'Решения: $1,\\ 2,\\ 3,\\ 4$ — всего $4$.',
          'The solutions are $1,\\ 2,\\ 3,\\ 4$, that is $4$ integers.',
        ),
      ],
      H(
        T(
          "Avval ildiz ostidagi ifoda manfiy bo'lmaydigan butun sonlarni toping.",
          'Сначала найдите целые числа, при которых подкоренное выражение неотрицательно.',
          'First find the integers for which the radicand is non-negative.',
        ),
        T(
          "O'ng tomon manfiy bo'lgan sonlarni alohida ko'ring: ular bevosita mos keladi.",
          'Отдельно рассмотрите числа, при которых правая часть отрицательна: они подходят сразу.',
          'Treat separately the numbers that make the right side negative: they fit at once.',
        ),
        T(
          "$x=4$ va $x=5$ ni bevosita qo'yib tekshiring.",
          'Числа $x=4$ и $x=5$ проверьте подстановкой.',
          'Check $x=4$ and $x=5$ by substitution.',
        ),
      ),
      '[(-t**2+6*t-4>=0 and sqrt(-t**2+6*t-4)>t-4) for t in [-3,-2,-1,0,1,2,3,4,5,6,7,8,9]].count(True)',
    ),
  ),
  past(
    12,
    'att-integral',
    3,
    mc(
      T(
        "$y=-x^2+2x$ parabola va $Ox$ o'qi bilan chegaralangan shakl $Ox$ o'qi atrofida aylantirilgan. Hosil bo'lgan jism hajmini toping.",
        'Фигуру, ограниченную параболой $y=-x^2+2x$ и осью $Ox$, вращают вокруг оси $Ox$. Найдите объём полученного тела.',
        'The region bounded by the parabola $y=-x^2+2x$ and the $Ox$ axis is rotated about $Ox$. Find the volume of the solid.',
      ),
      '$\\frac{16\\pi}{15}$',
      ['$\\frac{15\\pi}{14}$', '$\\frac{17\\pi}{16}$', '$\\frac{13\\pi}{12}$'],
      [
        T(
          "Parabola $Ox$ o'qini $x=0$ va $x=2$ da kesadi — integral chegaralari shular.",
          'Парабола пересекает ось $Ox$ при $x=0$ и $x=2$ — это пределы интегрирования.',
          'The parabola meets $Ox$ at $x=0$ and $x=2$; these are the limits of integration.',
        ),
        S('$V=\\pi\\int_0^2(2x-x^2)^2\\,dx=\\pi\\int_0^2(4x^2-4x^3+x^4)\\,dx$'),
        S(
          '$V=\\pi\\left(\\frac{4x^3}{3}-x^4+\\frac{x^5}{5}\\right)\\Big|_0^2=\\pi\\left(\\frac{32}{3}-16+\\frac{32}{5}\\right)=\\frac{16\\pi}{15}$',
        ),
      ],
      H(
        T(
          "Parabola $Ox$ o'qini qaysi nuqtalarda kesadi?",
          'В каких точках парабола пересекает ось $Ox$?',
          'Where does the parabola meet the $Ox$ axis?',
        ),
        S('$V=\\pi\\int_a^b f^2(x)\\,dx$'),
        S('$V=\\pi\\int_0^2(4x^2-4x^3+x^4)\\,dx$'),
      ),
      'pi*((2*x-x**2)**2).expand().integrate((x,0,2))',
      '16*pi/15',
    ),
  ),
  past(
    13,
    'att-triangles',
    3,
    mcn(
      T(
        '$a\\parallel b$. Rasmdagi siniq chiziq burchaklari $25^\\circ$, $80^\\circ$, $25^\\circ$, $x$ va $55^\\circ$ ga teng. $x$ ni (gradusda) toping.',
        '$a\\parallel b$. Углы ломаной на рисунке равны $25^\\circ$, $80^\\circ$, $25^\\circ$, $x$ и $55^\\circ$. Найдите $x$ (в градусах).',
        '$a\\parallel b$. The angles of the broken line in the figure are $25^\\circ$, $80^\\circ$, $25^\\circ$, $x$ and $55^\\circ$. Find $x$ (in degrees).',
      ),
      25,
      [20, 30, 35],
      [
        T(
          "$80^\\circ$ li burchak uchidan $a$ ga parallel to'g'ri chiziq o'tkazamiz. U burchakni $25^\\circ$ (ichki almashinuvchi) va $80^\\circ-25^\\circ=55^\\circ$ ga bo'ladi.",
          'Через вершину угла $80^\\circ$ проведём прямую, параллельную $a$. Она делит угол на $25^\\circ$ (накрест лежащий) и $80^\\circ-25^\\circ=55^\\circ$.',
          'Through the vertex of the $80^\\circ$ angle draw a line parallel to $a$. It splits the angle into $25^\\circ$ (alternate angle) and $80^\\circ-25^\\circ=55^\\circ$.',
        ),
        T(
          "Demak, ikkinchi bo'g'in $a$ va $b$ yo'nalishi bilan $55^\\circ$ burchak hosil qiladi. Oxirgi bo'g'in ham $b$ bilan $55^\\circ$ hosil qiladi, shuning uchun bu ikki bo'g'in parallel.",
          'Значит, второе звено образует с направлением $a$ и $b$ угол $55^\\circ$. Последнее звено тоже образует с $b$ угол $55^\\circ$, поэтому эти два звена параллельны.',
          'So the second link makes $55^\\circ$ with the direction of $a$ and $b$. The last link also makes $55^\\circ$ with $b$, hence these two links are parallel.',
        ),
        T(
          "Ularni uchinchi bo'g'in kesadi: $25^\\circ$ li burchak va $x$ — ichki almashinuvchi burchaklar, $x=25^\\circ$.",
          'Их пересекает третье звено: угол $25^\\circ$ и $x$ — накрест лежащие, $x=25^\\circ$.',
          'The third link crosses them: the $25^\\circ$ angle and $x$ are alternate angles, so $x=25^\\circ$.',
        ),
        T(
          "Tekshirish: o'ngga ochilgan burchaklar yig'indisi chapga ochilganlarnikiga teng: $25+25+55=80+x$.",
          'Проверка: сумма углов, раскрытых вправо, равна сумме углов, раскрытых влево: $25+25+55=80+x$.',
          'Check: the angles opening to the right and to the left have equal sums: $25+25+55=80+x$.',
        ),
      ],
      H(
        T(
          "Siniq chiziq uchlaridan $a$ ga parallel to'g'ri chiziqlar o'tkazing.",
          'Проведите через вершины ломаной прямые, параллельные $a$.',
          'Draw lines parallel to $a$ through the vertices of the broken line.',
        ),
        T(
          "O'ngga va chapga «ochilgan» burchaklar yig'indilarini solishtiring.",
          'Сравните суммы углов, «раскрытых» вправо и влево.',
          'Compare the sums of the angles opening to the right and to the left.',
        ),
        S('$80^\\circ+x=25^\\circ+25^\\circ+55^\\circ$'),
      ),
      '[t for t in solve(Eq(80+x,25+25+55),x)][0]',
    ),
    {
      figure: {
        alt: {
          uz: "a va b parallel to'g'ri chiziqlar orasidagi siniq chiziq, burchaklari 25°, 80°, 25°, x va 55°",
          ru: 'Ломаная между параллельными прямыми a и b с углами 25°, 80°, 25°, x и 55°',
          en: 'A broken line between parallel lines a and b with angles 25°, 80°, 25°, x and 55°',
        },
        items: [
          { t: 'seg', a: [-1.5, 0], b: [8, 0] },
          { t: 'seg', a: [-1.5, -9.944], b: [8, -9.944] },
          { t: 'seg', a: [0, 0], b: [5.438, -2.536] },
          { t: 'seg', a: [5.438, -2.536], b: [1.996, -7.451] },
          { t: 'seg', a: [1.996, -7.451], b: [6.326, -4.951] },
          { t: 'seg', a: [6.326, -4.951], b: [2.83, -9.944] },
          { t: 'angle', v: [0, 0], a: [5, 0], b: [5.438, -2.536] },
          { t: 'text', at: [2.9, -0.62], s: '25°' },
          { t: 'angle', v: [5.438, -2.536], a: [0, 0], b: [1.996, -7.451], s: '80°' },
          { t: 'angle', v: [1.996, -7.451], a: [5.438, -2.536], b: [6.326, -4.951] },
          { t: 'text', at: [1.996, -7.451], s: '25°', pos: 'w' },
          { t: 'angle', v: [6.326, -4.951], a: [1.996, -7.451], b: [2.83, -9.944] },
          { t: 'text', at: [6.326, -4.951], s: 'x', pos: 'e' },
          { t: 'angle', v: [2.83, -9.944], a: [8, -9.944], b: [6.326, -4.951], s: '55°' },
          { t: 'text', at: [7.6, 0], s: 'a', pos: 'n' },
          { t: 'text', at: [7.6, -9.944], s: 'b', pos: 's' },
        ],
      },
    },
  ),
  past(
    14,
    'att-derivative',
    4,
    mc(
      T(
        "$f(x)$ differensiallanuvchi funksiya, $g(x)=x^3f(x)$ kamayuvchi va barcha $x\\ne 0$ da $g'(x)<0$. Barcha $x\\ne 0$ uchun qaysi tengsizlik albatta to'g'ri?",
        "Функция $f(x)$ дифференцируема, $g(x)=x^3f(x)$ убывает, причём $g'(x)<0$ при всех $x\\ne 0$. Какое неравенство обязательно верно при всех $x\\ne 0$?",
        "The function $f(x)$ is differentiable, $g(x)=x^3f(x)$ is decreasing and $g'(x)<0$ for all $x\\ne 0$. Which inequality must hold for all $x\\ne 0$?",
      ),
      "$xf'(x)<-3f(x)$",
      ["$f(x)>f'(x)$", "$f'(x)>f(x)$", "$x^2f(x)>xf'(x)$"],
      [
        T(
          "Ko'paytma hosilasi: $g'(x)=3x^2f(x)+x^3f'(x)=x^2\\left(3f(x)+xf'(x)\\right)$.",
          "Производная произведения: $g'(x)=3x^2f(x)+x^3f'(x)=x^2\\left(3f(x)+xf'(x)\\right)$.",
          "Product rule: $g'(x)=3x^2f(x)+x^3f'(x)=x^2\\left(3f(x)+xf'(x)\\right)$.",
        ),
        T(
          "$x\\ne 0$ da $x^2>0$, shuning uchun $g'(x)<0$ dan $3f(x)+xf'(x)<0$, ya'ni $xf'(x)<-3f(x)$.",
          "При $x\\ne 0$ имеем $x^2>0$, поэтому из $g'(x)<0$ следует $3f(x)+xf'(x)<0$, то есть $xf'(x)<-3f(x)$.",
          "For $x\\ne 0$ we have $x^2>0$, so $g'(x)<0$ gives $3f(x)+xf'(x)<0$, i.e. $xf'(x)<-3f(x)$.",
        ),
        T(
          "Qolganlari har doim ham bajarilmaydi. $f(x)=-1$ (bunda $g=-x^3$) uchun $f'=0$: $f>f'$ va $x^2f>xf'$ noto'g'ri. $f(x)=-x^2$ (bunda $g=-x^5$) uchun $x=1$ da $f'=-2<f=-1$, ya'ni $f'>f$ noto'g'ri.",
          "Остальные верны не всегда. Для $f(x)=-1$ (тогда $g=-x^3$) $f'=0$: неравенства $f>f'$ и $x^2f>xf'$ неверны. Для $f(x)=-x^2$ (тогда $g=-x^5$) при $x=1$ имеем $f'=-2<f=-1$, то есть $f'>f$ неверно.",
          "The others may fail. For $f(x)=-1$ (then $g=-x^3$) $f'=0$, so $f>f'$ and $x^2f>xf'$ are false. For $f(x)=-x^2$ (then $g=-x^5$) at $x=1$ we get $f'=-2<f=-1$, so $f'>f$ is false.",
        ),
      ],
      H(
        T(
          'Kamayuvchi funksiya hosilasining ishorasi qanday?',
          'Какой знак у производной убывающей функции?',
          'What is the sign of the derivative of a decreasing function?',
        ),
        T(
          "$x^3f(x)$ ko'paytmadan hosila oling va $x^2$ ni qavsdan chiqaring.",
          'Продифференцируйте произведение $x^3f(x)$ и вынесите $x^2$ за скобку.',
          'Differentiate the product $x^3f(x)$ and factor out $x^2$.',
        ),
        S("$x^2\\left(3f(x)+xf'(x)\\right)<0$"),
      ),
    ),
  ),
  past(
    15,
    'att-combinatorics',
    3,
    mcn(
      T(
        "Maktab oshxonasida $4$ xil shirinlik bor (har biridan yetarlicha). O'quvchi $5$ ta shirinlikni necha xil usulda tanlashi mumkin?",
        'В школьной столовой есть $4$ вида пирожных (каждого вида достаточно). Сколькими способами ученик может выбрать $5$ пирожных?',
        'A school canteen has $4$ kinds of cakes (plenty of each). In how many ways can a pupil choose $5$ cakes?',
      ),
      56,
      [1024, 625, 120],
      [
        T(
          'Faqat har bir xildan nechta olingani muhim, tartib muhim emas: $x_1+x_2+x_3+x_4=5$, $x_i\\ge 0$.',
          'Важно лишь, сколько взято каждого вида, порядок не важен: $x_1+x_2+x_3+x_4=5$, $x_i\\ge 0$.',
          'Only the number of each kind matters, not the order: $x_1+x_2+x_3+x_4=5$, $x_i\\ge 0$.',
        ),
        T(
          'Bu $4$ xildan $5$ tadan takrorlanuvchi guruhlash: $C_{4+5-1}^{5}=C_{8}^{5}$.',
          'Это сочетания с повторениями из $4$ видов по $5$: $C_{4+5-1}^{5}=C_{8}^{5}$.',
          'These are combinations with repetition of $5$ items from $4$ kinds: $\\binom{4+5-1}{5}=\\binom{8}{5}$.',
        ),
        T(
          '$C_8^5=C_8^3=\\frac{8\\cdot 7\\cdot 6}{6}=56$',
          '$C_8^5=C_8^3=\\frac{8\\cdot 7\\cdot 6}{6}=56$',
          '$\\binom{8}{5}=\\binom{8}{3}=\\frac{8\\cdot 7\\cdot 6}{6}=56$',
        ),
      ],
      H(
        T(
          '$4^5$ tartibni ham hisobga oladi. Bu yerda tartib muhimmi?',
          '$4^5$ учитывает и порядок. Важен ли порядок здесь?',
          '$4^5$ also counts the order. Does the order matter here?',
        ),
        T(
          'Bir xil shirinlik takrorlanishi mumkin: takrorlanuvchi guruhlashni eslang.',
          'Один вид может повторяться: вспомните сочетания с повторениями.',
          'A kind may repeat: recall combinations with repetition.',
        ),
        T(
          '$C_{n+k-1}^{k}$, bunda $n=4$, $k=5$.',
          '$C_{n+k-1}^{k}$ при $n=4$, $k=5$.',
          '$\\binom{n+k-1}{k}$ with $n=4$, $k=5$.',
        ),
      ),
      '(lambda R: [a+b+c+d for a in R for b in R for c in R for d in R].count(5))([0,1,2,3,4,5])',
    ),
  ),
  past(
    16,
    'att-triangles',
    2,
    mcn(
      T(
        '$ABC$ uchburchakda $\\angle B=90^\\circ$, $AD$ — bissektrisa, $BD=4$, $AC=18$. $ADC$ uchburchakning yuzini toping.',
        'В треугольнике $ABC$ $\\angle B=90^\\circ$, $AD$ — биссектриса, $BD=4$, $AC=18$. Найдите площадь треугольника $ADC$.',
        'In triangle $ABC$, $\\angle B=90^\\circ$, $AD$ is a bisector, $BD=4$, $AC=18$. Find the area of triangle $ADC$.',
      ),
      36,
      [72, 18, 27],
      [
        T(
          'Bissektrisaning har bir nuqtasi burchak tomonlaridan teng uzoqlikda yotadi.',
          'Каждая точка биссектрисы равноудалена от сторон угла.',
          'Every point of an angle bisector is equidistant from the sides of the angle.',
        ),
        T(
          '$DB\\perp AB$ va $DB=4$, demak $D$ dan $AC$ gacha masofa ham $DK=4$.',
          '$DB\\perp AB$ и $DB=4$, значит расстояние от $D$ до $AC$ тоже $DK=4$.',
          '$DB\\perp AB$ and $DB=4$, so the distance from $D$ to $AC$ is also $DK=4$.',
        ),
        S('$S_{ADC}=\\frac{1}{2}\\cdot AC\\cdot DK=\\frac{1}{2}\\cdot 18\\cdot 4=36$'),
      ],
      H(
        T(
          '$ADC$ uchburchakda $AC$ ni asos deb oling. Balandlik qaysi kesma?',
          'Возьмите $AC$ за основание треугольника $ADC$. Какой отрезок — высота?',
          'Take $AC$ as the base of triangle $ADC$. Which segment is the height?',
        ),
        T(
          'Bissektrisa nuqtasi burchak tomonlaridan teng uzoqlikda.',
          'Точка биссектрисы равноудалена от сторон угла.',
          'A point of the bisector is equidistant from the sides of the angle.',
        ),
        T(
          'Balandlik $BD$ ga teng: $S=\\frac{1}{2}\\cdot AC\\cdot BD$.',
          'Высота равна $BD$: $S=\\frac{1}{2}\\cdot AC\\cdot BD$.',
          'The height equals $BD$: $S=\\frac{1}{2}\\cdot AC\\cdot BD$.',
        ),
      ),
      'Rational(1,2)*18*4',
    ),
    {
      figure: {
        alt: {
          uz: "B burchagi to'g'ri bo'lgan ABC uchburchak, AD bissektrisa, BD=4, AC=18, ADC qismi bo'yalgan",
          ru: 'Прямоугольный треугольник ABC с прямым углом B, биссектриса AD, BD=4, AC=18, часть ADC закрашена',
          en: 'Right triangle ABC with the right angle at B, bisector AD, BD=4, AC=18, part ADC is shaded',
        },
        items: [
          {
            t: 'poly',
            p: [
              [0, 0],
              [0, 5.477],
              [17.146, 0],
            ],
          },
          {
            t: 'poly',
            p: [
              [4, 0],
              [0, 5.477],
              [17.146, 0],
            ],
            shade: true,
          },
          { t: 'right', v: [0, 0], a: [0, 5], b: [4, 0] },
          { t: 'angle', v: [0, 5.477], a: [0, 0], b: [4, 0] },
          { t: 'angle', v: [0, 5.477], a: [4, 0], b: [17.146, 0] },
          { t: 'text', at: [0, 5.477], s: 'A', pos: 'n' },
          { t: 'text', at: [0, 0], s: 'B', pos: 'sw' },
          { t: 'text', at: [17.146, 0], s: 'C', pos: 'se' },
          { t: 'text', at: [4, 0], s: 'D', pos: 's' },
          { t: 'text', at: [2, 0], s: '4', pos: 's' },
          { t: 'text', at: [8.6, 2.74], s: '18', pos: 'ne' },
        ],
      },
    },
  ),
  past(
    17,
    'att-probability',
    2,
    mc(
      T(
        'Laboratoriyada $6$ ta avtomat va $4$ ta yarimavtomat hisoblash mashinasi bor. Ish davomida buzilmay ishlash ehtimoli avtomat uchun $0{,}95$, yarimavtomat uchun $0{,}8$. Talaba ishni tavakkaliga tanlangan mashinada bajaradi. Mashina ish tugaguncha buzilmaslik ehtimolini toping.',
        'В лаборатории $6$ автоматических и $4$ полуавтоматические счётные машины. Вероятность безотказной работы для автомата $0{,}95$, для полуавтомата $0{,}8$. Студент выполняет расчёт на наугад выбранной машине. Найдите вероятность того, что машина не выйдет из строя до конца расчёта.',
        'A laboratory has $6$ automatic and $4$ semi-automatic calculating machines. The probability of working without failure is $0.95$ for an automatic and $0.8$ for a semi-automatic machine. A student does the work on a randomly chosen machine. Find the probability that it does not fail before the work is done.',
      ),
      oM('$0{,}89$'),
      [oM('$0{,}76$'), oM('$0{,}19$'), oM('$0{,}04$')],
      [
        T(
          'Gipotezalar: $P(H_1)=\\frac{6}{10}=0{,}6$ (avtomat), $P(H_2)=\\frac{4}{10}=0{,}4$ (yarimavtomat).',
          'Гипотезы: $P(H_1)=\\frac{6}{10}=0{,}6$ (автомат), $P(H_2)=\\frac{4}{10}=0{,}4$ (полуавтомат).',
          'Hypotheses: $P(H_1)=\\frac{6}{10}=0.6$ (automatic), $P(H_2)=\\frac{4}{10}=0.4$ (semi-automatic).',
        ),
        T(
          "To'la ehtimollik formulasi: $P(A)=P(H_1)P(A\\mid H_1)+P(H_2)P(A\\mid H_2)$.",
          'Формула полной вероятности: $P(A)=P(H_1)P(A\\mid H_1)+P(H_2)P(A\\mid H_2)$.',
          'Total probability formula: $P(A)=P(H_1)P(A\\mid H_1)+P(H_2)P(A\\mid H_2)$.',
        ),
        M('$P(A)=0{,}6\\cdot 0{,}95+0{,}4\\cdot 0{,}8=0{,}57+0{,}32=0{,}89$'),
      ],
      H(
        T(
          'Ikki hol bor: avtomat yoki yarimavtomat tanlandi.',
          'Есть два случая: выбран автомат или полуавтомат.',
          'There are two cases: an automatic or a semi-automatic machine was chosen.',
        ),
        T(
          "Har bir holning ehtimolini toping va to'la ehtimollik formulasini qo'llang.",
          'Найдите вероятность каждого случая и примените формулу полной вероятности.',
          'Find the probability of each case and use the total probability formula.',
        ),
        M('$0{,}6\\cdot 0{,}95+0{,}4\\cdot 0{,}8$'),
      ),
      'Rational(6*95+4*80,1000)',
      '89/100',
    ),
  ),
  past(
    18,
    'att-numbers',
    2,
    mcn(
      T(
        "$2^{80}+3^{80}$ yig'indini $11$ ga bo'lgandagi qoldiqni toping.",
        'Найдите остаток от деления суммы $2^{80}+3^{80}$ на $11$.',
        'Find the remainder when $2^{80}+3^{80}$ is divided by $11$.',
      ),
      2,
      [0, 1, 10],
      [
        T(
          "$11$ tub son, $2$ va $3$ unga bo'linmaydi. Fermaning kichik teoremasi: $2^{10}\\equiv 1$, $3^{10}\\equiv 1\\pmod{11}$.",
          'Число $11$ простое, $2$ и $3$ на него не делятся. По малой теореме Ферма: $2^{10}\\equiv 1$, $3^{10}\\equiv 1\\pmod{11}$.',
          "$11$ is prime and does not divide $2$ or $3$. By Fermat's little theorem $2^{10}\\equiv 1$, $3^{10}\\equiv 1\\pmod{11}$.",
        ),
        S(
          '$2^{80}=\\left(2^{10}\\right)^8\\equiv 1,\\quad 3^{80}=\\left(3^{10}\\right)^8\\equiv 1\\pmod{11}$',
        ),
        T(
          "Yig'indining qoldig'i $1+1=2$.",
          'Остаток суммы: $1+1=2$.',
          'The remainder of the sum is $1+1=2$.',
        ),
      ],
      H(
        T(
          'Darajalar qoldiqlari davriy takrorlanadi.',
          'Остатки степеней повторяются периодически.',
          'Remainders of powers repeat periodically.',
        ),
        T(
          'Tub modul uchun Fermaning kichik teoremasini eslang: $a^{p-1}\\equiv 1\\pmod p$.',
          'Для простого модуля вспомните малую теорему Ферма: $a^{p-1}\\equiv 1\\pmod p$.',
          "For a prime modulus recall Fermat's little theorem: $a^{p-1}\\equiv 1\\pmod p$.",
        ),
        T(
          '$80=10\\cdot 8$, ikkala daraja ham $1$ qoldiq beradi.',
          '$80=10\\cdot 8$, обе степени дают остаток $1$.',
          '$80=10\\cdot 8$, so both powers leave remainder $1$.',
        ),
      ),
      '(lambda v: v-11*(v//11))(2**80+3**80)',
    ),
  ),
  past(
    19,
    'att-polyhedra',
    3,
    mc(
      T(
        "Piramida asosi tomonlari $6$, $8$ va $10$ bo'lgan uchburchak, balandligi asos ichiga tushadi. Asosidagi barcha ikki yoqli burchaklar $60^\\circ$ ga teng. Piramida hajmini toping.",
        'Основание пирамиды — треугольник со сторонами $6$, $8$ и $10$, высота падает внутрь основания. Все двугранные углы при основании равны $60^\\circ$. Найдите объём пирамиды.',
        'The base of a pyramid is a triangle with sides $6$, $8$ and $10$, and the height falls inside the base. All dihedral angles at the base are $60^\\circ$. Find the volume of the pyramid.',
      ),
      '$16\\sqrt{3}$',
      ['$16$', '$32$', '$48\\sqrt{3}$'],
      [
        T(
          'Asosdagi ikki yoqli burchaklar teng, shuning uchun balandlik asosi — ichki chizilgan aylana markazi.',
          'Двугранные углы при основании равны, поэтому основание высоты — центр вписанной окружности.',
          'The dihedral angles at the base are equal, so the foot of the height is the incentre of the base.',
        ),
        T(
          "$6^2+8^2=10^2$: asos to'g'ri burchakli, $S=\\frac{6\\cdot 8}{2}=24$, $r=\\frac{6+8-10}{2}=2$.",
          '$6^2+8^2=10^2$: основание прямоугольное, $S=\\frac{6\\cdot 8}{2}=24$, $r=\\frac{6+8-10}{2}=2$.',
          '$6^2+8^2=10^2$: the base is right-angled, $S=\\frac{6\\cdot 8}{2}=24$, $r=\\frac{6+8-10}{2}=2$.',
        ),
        TL((l) => `$h=r\\cdot${TG[l]} 60^\\circ=2\\sqrt{3}$`),
        S('$V=\\frac{1}{3}Sh=\\frac{1}{3}\\cdot 24\\cdot 2\\sqrt{3}=16\\sqrt{3}$'),
      ],
      H(
        T(
          'Uchi asosning qaysi nuqtasi ustida turadi?',
          'Над какой точкой основания находится вершина?',
          'Above which point of the base is the apex?',
        ),
        T(
          "Balandlik, ichki aylana radiusi va apofema to'g'ri burchakli uchburchak hosil qiladi.",
          'Высота, радиус вписанной окружности и апофема образуют прямоугольный треугольник.',
          'The height, the inradius and the slant height form a right triangle.',
        ),
        T(
          '$r=2$, $h=2\\sqrt{3}$, $V=\\frac{1}{3}Sh$.',
          '$r=2$, $h=2\\sqrt{3}$, $V=\\frac{1}{3}Sh$.',
          '$r=2$, $h=2\\sqrt{3}$, $V=\\frac{1}{3}Sh$.',
        ),
      ),
      '(lambda s: s*(2*s/(6+8+10))*tan(pi/3)/3)(sqrt(12*(12-6)*(12-8)*(12-10)))',
      '16*sqrt(3)',
    ),
  ),
  past(
    20,
    'att-numbers',
    3,
    mc(
      T(
        'Hisoblang: $\\sqrt{(\\sqrt{5}-\\sqrt{3})\\sqrt{\\sqrt{8+\\sqrt{60}}\\,(\\sqrt{5}+\\sqrt{3})}}$.',
        'Вычислите: $\\sqrt{(\\sqrt{5}-\\sqrt{3})\\sqrt{\\sqrt{8+\\sqrt{60}}\\,(\\sqrt{5}+\\sqrt{3})}}$.',
        'Compute $\\sqrt{(\\sqrt{5}-\\sqrt{3})\\sqrt{\\sqrt{8+\\sqrt{60}}\\,(\\sqrt{5}+\\sqrt{3})}}$.',
      ),
      '$\\sqrt{2}$',
      ['$2$', '$2\\sqrt{2}$', '$4$'],
      [
        S('$8+\\sqrt{60}=5+3+2\\sqrt{15}=(\\sqrt{5}+\\sqrt{3})^2$'),
        T(
          'Demak, $\\sqrt{8+\\sqrt{60}}=\\sqrt{5}+\\sqrt{3}$ va $\\sqrt{(\\sqrt{5}+\\sqrt{3})(\\sqrt{5}+\\sqrt{3})}=\\sqrt{5}+\\sqrt{3}$.',
          'Значит, $\\sqrt{8+\\sqrt{60}}=\\sqrt{5}+\\sqrt{3}$ и $\\sqrt{(\\sqrt{5}+\\sqrt{3})(\\sqrt{5}+\\sqrt{3})}=\\sqrt{5}+\\sqrt{3}$.',
          'So $\\sqrt{8+\\sqrt{60}}=\\sqrt{5}+\\sqrt{3}$ and $\\sqrt{(\\sqrt{5}+\\sqrt{3})(\\sqrt{5}+\\sqrt{3})}=\\sqrt{5}+\\sqrt{3}$.',
        ),
        S('$\\sqrt{(\\sqrt{5}-\\sqrt{3})(\\sqrt{5}+\\sqrt{3})}=\\sqrt{5-3}=\\sqrt{2}$'),
      ],
      H(
        T(
          'Eng ichki ildizdan boshlang: $\\sqrt{8+\\sqrt{60}}$.',
          'Начните с внутреннего корня: $\\sqrt{8+\\sqrt{60}}$.',
          'Start with the innermost root: $\\sqrt{8+\\sqrt{60}}$.',
        ),
        T(
          "$8+2\\sqrt{15}$ ni yig'indining kvadrati ko'rinishida yozing.",
          'Представьте $8+2\\sqrt{15}$ как квадрат суммы.',
          'Write $8+2\\sqrt{15}$ as the square of a sum.',
        ),
        S('$(\\sqrt{5}-\\sqrt{3})(\\sqrt{5}+\\sqrt{3})=5-3$'),
      ),
      'sqrt((sqrt(5)-sqrt(3))*sqrt(sqrt(8+sqrt(60))*(sqrt(5)+sqrt(3))))',
      'sqrt(2)',
    ),
  ),
];
