/** Attestation, spring 2025: questions 63–80. */
import { H, S, T, TG, TL, mcf, mcn } from '../../programs/bank-kit';
import { mc } from '../../school/kit';
import { past, type PastItem } from './types';

/** Same formula in three languages: English gets the decimal point and commas in coordinates. */
const M = (s: string) => T(s, s, s.replace(/\{,\}/g, '.').replace(/;/g, ','));
const oM = (s: string) => JSON.stringify(M(s));
/** Question 75: arc with centre B(7.4; 11.452) touching AC, angles in degrees. */
const arcB = (from: number, to: number): [number, number][] =>
  Array.from({ length: 13 }, (_, i) => {
    const w = ((from + ((to - from) * i) / 12) * Math.PI) / 180;
    return [
      Number((7.4 + 11.452 * Math.cos(w)).toFixed(3)),
      Number((11.452 + 11.452 * Math.sin(w)).toFixed(3)),
    ];
  });

export const spring2025p4: PastItem[] = [
  past(
    63,
    'att-numbers',
    2,
    mcn(
      T(
        "$12^{1479}+14^{1358}$ sonini $13$ ga bo'lgandagi qoldiqni toping.",
        'Найдите остаток от деления числа $12^{1479}+14^{1358}$ на $13$.',
        'Find the remainder when $12^{1479}+14^{1358}$ is divided by $13$.',
      ),
      0,
      [2, 7, 11],
      [
        S('$12\\equiv -1\\pmod{13},\\quad 14\\equiv 1\\pmod{13}$'),
        T(
          '$1479$ toq: $12^{1479}\\equiv(-1)^{1479}=-1$. Shuningdek, $14^{1358}\\equiv 1^{1358}=1$.',
          '$1479$ нечётное: $12^{1479}\\equiv(-1)^{1479}=-1$. Также $14^{1358}\\equiv 1^{1358}=1$.',
          '$1479$ is odd: $12^{1479}\\equiv(-1)^{1479}=-1$. Also $14^{1358}\\equiv 1^{1358}=1$.',
        ),
        T(
          "Yig'indi: $-1+1=0$, ya'ni son $13$ ga qoldiqsiz bo'linadi.",
          'Сумма: $-1+1=0$, то есть число делится на $13$ без остатка.',
          'The sum is $-1+1=0$, so the number is divisible by $13$.',
        ),
      ],
      H(
        T(
          '$12$ va $14$ sonlari $13$ dan qancha farq qiladi?',
          'На сколько $12$ и $14$ отличаются от $13$?',
          'How far are $12$ and $14$ from $13$?',
        ),
        T(
          "Asoslarni $13$ modul bo'yicha $\\pm 1$ ga almashtiring.",
          'Замените основания по модулю $13$ на $\\pm 1$.',
          'Replace the bases by $\\pm 1$ modulo $13$.',
        ),
        T(
          "$(-1)$ ning toq darajasi va $1$ ning darajasini qo'shing.",
          'Сложите нечётную степень $(-1)$ и степень $1$.',
          'Add the odd power of $(-1)$ and the power of $1$.',
        ),
      ),
      '(lambda v: v-13*(v//13))(Integer(12)**1479+Integer(14)**1358)',
    ),
  ),
  past(
    64,
    'att-equations',
    4,
    mc(
      T(
        'Tengsizlikni yeching: $\\log_{\\sqrt{3}}\\frac{x-1}{x+1}>\\log_3 4$.',
        'Решите неравенство: $\\log_{\\sqrt{3}}\\frac{x-1}{x+1}>\\log_3 4$.',
        'Solve the inequality $\\log_{\\sqrt{3}}\\frac{x-1}{x+1}>\\log_3 4$.',
      ),
      oM('$(-3;-1)$'),
      [oM('$(-2;1)$'), oM('$(0;3)$'), oM('$(-\\infty;-3)$')],
      [
        T(
          "Bir asosga o'tamiz: $\\log_{\\sqrt{3}}4^{1/2}=\\log_3 4$, ya'ni o'ng tomon $\\log_{\\sqrt{3}}2$ ga teng.",
          'Перейдём к одному основанию: $\\log_3 4=\\log_{\\sqrt{3}}4^{1/2}$, то есть правая часть равна $\\log_{\\sqrt{3}}2$.',
          'Use one base: $\\log_3 4=\\log_{\\sqrt{3}}4^{1/2}$, so the right side equals $\\log_{\\sqrt{3}}2$.',
        ),
        T(
          "Asos $\\sqrt{3}>1$, shuning uchun $\\frac{x-1}{x+1}>2$. Bunda kasr musbat, aniqlanish sohasi o'z-o'zidan bajariladi.",
          'Основание $\\sqrt{3}>1$, поэтому $\\frac{x-1}{x+1}>2$. Тогда дробь положительна и область определения учтена автоматически.',
          'The base $\\sqrt{3}>1$, so $\\frac{x-1}{x+1}>2$. The fraction is then positive, so the domain condition holds automatically.',
        ),
        S(
          '$\\frac{x-1-2(x+1)}{x+1}>0\\;\\Leftrightarrow\\;\\frac{-x-3}{x+1}>0\\;\\Leftrightarrow\\;\\frac{x+3}{x+1}<0$',
        ),
        T(
          'Intervallar usuli: $-3<x<-1$.',
          'Метод интервалов: $-3<x<-1$.',
          'By the interval method: $-3<x<-1$.',
        ),
      ],
      H(
        T(
          'Ikkala logarifmni bir xil asosga keltiring.',
          'Приведите оба логарифма к одному основанию.',
          'Bring both logarithms to the same base.',
        ),
        T(
          '$\\log_{\\sqrt{3}}b=2\\log_3 b$. Asos birdan katta, tengsizlik belgisi saqlanadi.',
          '$\\log_{\\sqrt{3}}b=2\\log_3 b$. Основание больше единицы, знак неравенства сохраняется.',
          '$\\log_{\\sqrt{3}}b=2\\log_3 b$. The base exceeds one, so the inequality sign is kept.',
        ),
        S('$\\frac{x-1}{x+1}>2$'),
      ),
      'solve((x-1)-2*(x+1),x)[0]+solve(x+1,x)[0]',
      '-3-1',
    ),
  ),
  past(
    65,
    'att-word-problems',
    3,
    mcn(
      T(
        "Korxona $300\\,000$ so'mlik mahsulot sotib oldi. Uning $20\\%$ i yaroqsiz chiqdi va $10\\%$ zarar bilan sotildi. Butun savdodan $20\\%$ foyda olish uchun qolgan mahsulot jami necha so'mga sotilgan?",
        'Предприятие купило товара на $300\\,000$ сумов. $20\\%$ товара оказалось некачественным и продано с убытком $10\\%$. За какую сумму продан остальной товар, если общая прибыль составила $20\\%$?',
        'A company bought goods for $300\\,000$ soums. $20\\%$ of the goods were faulty and were sold at a $10\\%$ loss. For how much was the rest sold if the overall profit was $20\\%$?',
      ),
      306000,
      [54000, 120000, 360000],
      [
        T(
          "$20\\%$ foyda uchun jami tushum: $300\\,000\\cdot 1{,}2=360\\,000$ so'm.",
          'При прибыли $20\\%$ общая выручка: $300\\,000\\cdot 1{,}2=360\\,000$ сумов.',
          'A $20\\%$ profit means a total income of $300\\,000\\cdot 1.2=360\\,000$ soums.',
        ),
        T(
          "Yaroqsiz mahsulot narxi $300\\,000\\cdot 0{,}2=60\\,000$, u $60\\,000\\cdot 0{,}9=54\\,000$ so'mga sotilgan.",
          'Некачественный товар стоил $300\\,000\\cdot 0{,}2=60\\,000$, продан за $60\\,000\\cdot 0{,}9=54\\,000$ сумов.',
          'The faulty goods cost $300\\,000\\cdot 0.2=60\\,000$ and were sold for $60\\,000\\cdot 0.9=54\\,000$ soums.',
        ),
        T(
          "Qolgan mahsulot: $360\\,000-54\\,000=306\\,000$ so'm.",
          'Остальной товар: $360\\,000-54\\,000=306\\,000$ сумов.',
          'The rest: $360\\,000-54\\,000=306\\,000$ soums.',
        ),
      ],
      H(
        T(
          "Avval jami tushum qancha bo'lishi kerakligini toping.",
          'Сначала найдите, какой должна быть общая выручка.',
          'First find the required total income.',
        ),
        T(
          'Yaroqsiz qismning tannarxini va sotilgan narxini hisoblang.',
          'Вычислите закупочную стоимость и цену продажи некачественной части.',
          'Work out the cost and the selling price of the faulty part.',
        ),
        T(
          'Qolgan qism = jami tushum − yaroqsiz qismdan tushum.',
          'Остальное = общая выручка − выручка за некачественную часть.',
          'The rest = total income − income from the faulty part.',
        ),
      ),
      'solve(Eq((x+60000-6000-300000)*100/300000,20),x)[0]',
      { show: (v) => `$${v / 1000}\\,000$` },
    ),
  ),
  past(
    66,
    'att-probability',
    4,
    mcf(
      T(
        "Ikki kishi soat $9$ va $10$ oralig'ida uchrashishga kelishdi. Har biri shu oraliqda tasodifiy paytda keladi, $15$ daqiqa kutadi va ketadi. Ularning uchrashish ehtimolini toping.",
        'Двое договорились встретиться между $9$ и $10$ часами. Каждый приходит в случайный момент этого часа, ждёт $15$ минут и уходит. Найдите вероятность того, что они встретятся.',
        "Two people agree to meet between $9$ and $10$ o'clock. Each arrives at a random moment of that hour, waits $15$ minutes and leaves. Find the probability that they meet.",
      ),
      [7, 16],
      [
        [7, 8],
        [9, 14],
        [2, 9],
      ],
      [
        T(
          "Kelish vaqtlari $x$ va $y$ (daqiqada) bo'lsin, $0\\le x,y\\le 60$. Barcha hollar — tomoni $60$ bo'lgan kvadrat, yuzi $3600$.",
          'Пусть $x$ и $y$ — времена прихода (в минутах), $0\\le x,y\\le 60$. Все случаи — квадрат со стороной $60$, площадь $3600$.',
          'Let $x$ and $y$ be the arrival times in minutes, $0\\le x,y\\le 60$. All outcomes form a square with side $60$ and area $3600$.',
        ),
        T(
          "Uchrashish sharti: $|x-y|\\le 15$ — kvadrat diagonali atrofidagi yo'lak.",
          'Условие встречи: $|x-y|\\le 15$ — полоса вдоль диагонали квадрата.',
          'They meet when $|x-y|\\le 15$, a strip along the diagonal of the square.',
        ),
        T(
          "Yo'lakdan tashqarida katetlari $45$ bo'lgan ikkita to'g'ri burchakli uchburchak qoladi: $2\\cdot\\frac{45^2}{2}=2025$.",
          'Вне полосы остаются два прямоугольных треугольника с катетами $45$: $2\\cdot\\frac{45^2}{2}=2025$.',
          'Outside the strip there are two right triangles with legs $45$: $2\\cdot\\frac{45^2}{2}=2025$.',
        ),
        S('$P=\\frac{3600-2025}{3600}=\\frac{1575}{3600}=\\frac{7}{16}$'),
      ],
      H(
        T(
          'Ikki kelish vaqtini tekislikdagi nuqta $(x;y)$ deb tasvirlang.',
          'Изобразите два времени прихода точкой $(x;y)$ на плоскости.',
          'Picture the two arrival times as a point $(x,y)$ in the plane.',
        ),
        T(
          "Geometrik ehtimollik: qulay soha yuzini butun kvadrat yuziga bo'ling.",
          'Геометрическая вероятность: площадь благоприятной области делим на площадь квадрата.',
          'Geometric probability: divide the favourable area by the area of the square.',
        ),
        S('$P=1-\\left(\\frac{45}{60}\\right)^2$'),
      ),
      '(x+Rational(1,4)).integrate((x,0,Rational(1,4)))+Rational(1,2)*Rational(1,2)+(1-x+Rational(1,4)).integrate((x,Rational(3,4),1))',
    ),
  ),
  past(
    67,
    'att-derivative',
    5,
    mc(
      T(
        "Tik turgan daraxtdan $2$ m masofada balandligi $16$ m bo'lgan vertikal tayanch o'rnatilgan. Narvon yerga va daraxtga tiralib, tayanchning uchiga tayanib turadi. Narvonning eng kichik uzunligini (m) toping.",
        'На расстоянии $2$ м от вертикального дерева стоит вертикальная опора высотой $16$ м. Лестница стоит на земле, касается дерева и опирается на верх опоры. Найдите наименьшую длину лестницы (в м).',
        'A vertical post $16$ m high stands $2$ m from an upright tree. A ladder stands on the ground, touches the tree and rests on the top of the post. Find the smallest possible length of the ladder (in m).',
      ),
      '$10\\sqrt{5}$',
      ['$10\\sqrt{3}$', '$8\\sqrt{3}$', '$12\\sqrt{5}$'],
      [
        T(
          "Narvon yer bilan $\\alpha$ burchak hosil qilsin. Tayanch uchidan yergacha bo'lgan qismi $\\frac{16}{\\sin\\alpha}$, daraxtgacha bo'lgan qismi $\\frac{2}{\\cos\\alpha}$.",
          'Пусть лестница образует с землёй угол $\\alpha$. Часть от верха опоры до земли $\\frac{16}{\\sin\\alpha}$, до дерева $\\frac{2}{\\cos\\alpha}$.',
          'Let the ladder make angle $\\alpha$ with the ground. The part from the post down to the ground is $\\frac{16}{\\sin\\alpha}$, the part to the tree is $\\frac{2}{\\cos\\alpha}$.',
        ),
        S(
          "$L(\\alpha)=\\frac{16}{\\sin\\alpha}+\\frac{2}{\\cos\\alpha},\\qquad L'(\\alpha)=-\\frac{16\\cos\\alpha}{\\sin^2\\alpha}+\\frac{2\\sin\\alpha}{\\cos^2\\alpha}$",
        ),
        TL(
          (l) =>
            `$L'(\\alpha)=0\\;\\Rightarrow\\;${TG[l]}^3\\alpha=8,\\ ${TG[l]}\\alpha=2,\\ \\sin\\alpha=\\frac{2}{\\sqrt{5}},\\ \\cos\\alpha=\\frac{1}{\\sqrt{5}}$`,
        ),
        T(
          '$\\alpha\\to 0$ va $\\alpha\\to 90^\\circ$ da $L\\to\\infty$, demak bu minimum: $L=8\\sqrt{5}+2\\sqrt{5}=10\\sqrt{5}$.',
          'При $\\alpha\\to 0$ и $\\alpha\\to 90^\\circ$ $L\\to\\infty$, значит это минимум: $L=8\\sqrt{5}+2\\sqrt{5}=10\\sqrt{5}$.',
          'As $\\alpha\\to 0$ and $\\alpha\\to 90^\\circ$ we have $L\\to\\infty$, so this is the minimum: $L=8\\sqrt{5}+2\\sqrt{5}=10\\sqrt{5}$.',
        ),
      ],
      H(
        T(
          "Tayanch uchi narvonni ikki qismga bo'ladi. Ularni yer bilan hosil qilgan burchak orqali yozing.",
          'Верх опоры делит лестницу на две части. Выразите их через угол с землёй.',
          'The top of the post splits the ladder into two parts. Write them through the angle with the ground.',
        ),
        T(
          '$L(\\alpha)$ funksiyaning minimumini hosila yordamida toping.',
          'Найдите минимум функции $L(\\alpha)$ с помощью производной.',
          'Find the minimum of $L(\\alpha)$ with the derivative.',
        ),
        TL((l) => `$L=\\frac{16}{\\sin\\alpha}+\\frac{2}{\\cos\\alpha},\\quad ${TG[l]}\\alpha=2$`),
      ),
      '(lambda f: sqrt(f.subs(x,[t for t in solve(f.diff(x),x) if t.is_positive][0])))((2+x)**2*(1+256/x**2))',
      '10*sqrt(5)',
    ),
    {
      figure: {
        alt: {
          uz: 'Vertikal daraxt, undan 2 m masofada 16 m balandlikdagi tayanch va uning uchiga tayangan narvon',
          ru: 'Вертикальное дерево, в 2 м от него опора высотой 16 м и лестница, опирающаяся на её верх',
          en: 'An upright tree, a 16 m post 2 m away and a ladder resting on top of the post',
        },
        w: 240,
        items: [
          { t: 'seg', a: [-2, 0], b: [12, 0] },
          { t: 'seg', a: [0, 0], b: [0, 23], bold: true },
          { t: 'seg', a: [2, 0], b: [2, 16] },
          { t: 'seg', a: [0, 20], b: [10, 0], bold: true },
          { t: 'dot', at: [2, 16] },
          { t: 'angle', v: [10, 0], a: [2, 0], b: [0, 20], s: 'α' },
          { t: 'right', v: [2, 0], a: [10, 0], b: [2, 16] },
          { t: 'text', at: [1, 0], s: '2', pos: 's' },
          { t: 'text', at: [2, 8], s: '16', pos: 'e' },
          { t: 'text', at: [4.6, 10.8], s: 'L', pos: 'ne' },
        ],
      },
    },
  ),
  past(
    68,
    'att-round-solids',
    3,
    mc(
      T(
        "Silindrga radiusi $3$ dm bo'lgan uchta teng shar joylashtirilgan: ikkitasi tubda bir-biriga va yon sirtga urinadi, uchinchisi ular ustida turib, ikkalasiga va yuqori asosga urinadi. Sharlar markazlari o'q kesimda yotadi. Silindr hajmini ($\\text{dm}^3$) toping.",
        'В цилиндр помещены три равных шара радиуса $3$ дм: два лежат на дне, касаясь друг друга и боковой поверхности, третий лежит на них и касается обоих шаров и верхнего основания. Центры шаров лежат в осевом сечении. Найдите объём цилиндра ($\\text{дм}^3$).',
        'Three equal balls of radius $3$ dm are placed in a cylinder: two lie on the bottom touching each other and the lateral surface, the third rests on them and touches the top base. The centres lie in an axial section. Find the volume of the cylinder (in $\\text{dm}^3$).',
      ),
      '$108\\pi(2+\\sqrt{3})$',
      ['$108\\pi(2-\\sqrt{3})$', '$104\\pi(2+\\sqrt{3})$', '$104\\pi$'],
      [
        T(
          'Pastdagi ikki shar diametrlari silindr asosining diametriga teng: $2R=6+6=12$, $R=6$.',
          'Два нижних шара вместе занимают диаметр основания: $2R=6+6=12$, $R=6$.',
          'The two lower balls together span the diameter of the base: $2R=6+6=12$, $R=6$.',
        ),
        T(
          'Uchta markaz tomoni $6$ ga teng muntazam uchburchak hosil qiladi, uning balandligi $\\frac{6\\sqrt{3}}{2}=3\\sqrt{3}$.',
          'Три центра образуют правильный треугольник со стороной $6$, его высота $\\frac{6\\sqrt{3}}{2}=3\\sqrt{3}$.',
          'The three centres form an equilateral triangle with side $6$ and height $\\frac{6\\sqrt{3}}{2}=3\\sqrt{3}$.',
        ),
        T(
          'Silindr balandligi: $H=3+3\\sqrt{3}+3=6+3\\sqrt{3}$.',
          'Высота цилиндра: $H=3+3\\sqrt{3}+3=6+3\\sqrt{3}$.',
          'Height of the cylinder: $H=3+3\\sqrt{3}+3=6+3\\sqrt{3}$.',
        ),
        S('$V=\\pi R^2H=36\\pi(6+3\\sqrt{3})=108\\pi(2+\\sqrt{3})$'),
      ],
      H(
        T(
          "O'q kesimga qarang: to'g'ri to'rtburchak ichida uchta aylana.",
          'Рассмотрите осевое сечение: три круга в прямоугольнике.',
          'Look at the axial section: three circles in a rectangle.',
        ),
        T(
          "Markazlarni tutashtiring: qanday uchburchak hosil bo'ladi?",
          'Соедините центры: какой треугольник получится?',
          'Join the centres: what triangle do you get?',
        ),
        S('$R=6,\\quad H=3+3\\sqrt{3}+3$'),
      ),
      'pi*6**2*(2*3+sqrt((3+3)**2-3**2))',
      '108*pi*(2+sqrt(3))',
    ),
    {
      figure: {
        alt: {
          uz: "Silindrning o'q kesimi: ikkita shar tubda, uchinchisi ular ustida",
          ru: 'Осевое сечение цилиндра: два шара на дне, третий лежит на них',
          en: 'Axial section of the cylinder: two balls on the bottom and the third on top of them',
        },
        w: 240,
        items: [
          {
            t: 'poly',
            p: [
              [-6, 0],
              [6, 0],
              [6, 11.196],
              [-6, 11.196],
            ],
          },
          { t: 'circle', c: [-3, 3], r: 3, shade: true },
          { t: 'circle', c: [3, 3], r: 3, shade: true },
          { t: 'circle', c: [0, 8.196], r: 3, shade: true },
          { t: 'dot', at: [-3, 3] },
          { t: 'dot', at: [3, 3] },
          { t: 'dot', at: [0, 8.196] },
          { t: 'seg', a: [0, 8.196], b: [3, 8.196] },
          { t: 'text', at: [1.5, 8.196], s: '3', pos: 'n' },
        ],
      },
    },
  ),
  past(
    69,
    'att-word-problems',
    2,
    mcn(
      T(
        'Ishni $5$ ta usta $20$ kunda, $5$ ta shogird esa $30$ kunda tugatadi. Shu ishni $2$ ta usta va $2$ ta shogird birgalikda necha kunda tugatadi?',
        'Работу $5$ мастеров выполняют за $20$ дней, а $5$ учеников — за $30$ дней. За сколько дней эту работу выполнят вместе $2$ мастера и $2$ ученика?',
        '$5$ masters finish a job in $20$ days, and $5$ apprentices finish it in $30$ days. In how many days will $2$ masters and $2$ apprentices finish it together?',
      ),
      30,
      [15, 22, 18],
      [
        T(
          'Bitta usta kuniga ishning $\\frac{1}{5\\cdot 20}=\\frac{1}{100}$, bitta shogird $\\frac{1}{5\\cdot 30}=\\frac{1}{150}$ qismini bajaradi.',
          'Один мастер за день выполняет $\\frac{1}{5\\cdot 20}=\\frac{1}{100}$ работы, один ученик $\\frac{1}{5\\cdot 30}=\\frac{1}{150}$.',
          'One master does $\\frac{1}{5\\cdot 20}=\\frac{1}{100}$ of the job per day, one apprentice $\\frac{1}{5\\cdot 30}=\\frac{1}{150}$.',
        ),
        S('$\\frac{2}{100}+\\frac{2}{150}=\\frac{6+4}{300}=\\frac{1}{30}$'),
        T(
          'Kuniga $\\frac{1}{30}$ qism bajariladi, demak $30$ kun kerak.',
          'За день выполняется $\\frac{1}{30}$ работы, значит нужно $30$ дней.',
          'Each day $\\frac{1}{30}$ of the job is done, so $30$ days are needed.',
        ),
      ],
      H(
        T(
          'Bitta usta va bitta shogirdning bir kunlik ishini toping.',
          'Найдите дневную выработку одного мастера и одного ученика.',
          'Find the daily output of one master and of one apprentice.',
        ),
        T(
          'Butun ishni $1$ deb oling. $5$ usta $20$ kunda — jami $100$ usta-kun.',
          'Примите всю работу за $1$. $5$ мастеров за $20$ дней — это $100$ мастеро-дней.',
          'Take the whole job as $1$. $5$ masters for $20$ days make $100$ master-days.',
        ),
        S('$2\\cdot\\frac{1}{100}+2\\cdot\\frac{1}{150}$'),
      ),
      'solve(Eq(2*x/100+2*x/150,1),x)[0]',
    ),
  ),
  past(
    70,
    'att-quadrilaterals',
    5,
    mc(
      T(
        "$ABCD$ to'g'ri burchakli trapetsiyaning balandligi $AB=6$, og'ma yon tomoni $CD$ katta asosi $AD$ ga teng. Kichik asos $BC$ ning qanday qiymatida trapetsiya yuzi eng kichik bo'ladi?",
        'В прямоугольной трапеции $ABCD$ высота $AB=6$, наклонная боковая сторона $CD$ равна большему основанию $AD$. При какой длине меньшего основания $BC$ площадь трапеции наименьшая?',
        'In a right trapezoid $ABCD$ the height is $AB=6$ and the slanted leg $CD$ equals the longer base $AD$. For which length of the shorter base $BC$ is the area smallest?',
      ),
      '$2\\sqrt{3}$',
      ['$10$', '$6$', '$3\\sqrt{5}$'],
      [
        T(
          "$BC=x$, $AD=CD=y$ bo'lsin. $C$ dan $AD$ ga balandlik tushiramiz: $(y-x)^2+36=y^2$.",
          'Пусть $BC=x$, $AD=CD=y$. Опустим высоту из $C$ на $AD$: $(y-x)^2+36=y^2$.',
          'Let $BC=x$, $AD=CD=y$. Drop the height from $C$ to $AD$: $(y-x)^2+36=y^2$.',
        ),
        S('$x^2-2xy+36=0\\;\\Rightarrow\\; y=\\frac{x^2+36}{2x}=\\frac{x}{2}+\\frac{18}{x}$'),
        S('$S(x)=\\frac{x+y}{2}\\cdot 6=3\\left(\\frac{3x}{2}+\\frac{18}{x}\\right)$'),
        T(
          "$S'(x)=3\\left(\\frac{3}{2}-\\frac{18}{x^2}\\right)=0$, $x^2=12$, $x=2\\sqrt{3}$. Bu nuqtada $S'$ ishorasi $-$ dan $+$ ga o'tadi — minimum. Bunda $y=4\\sqrt{3}>x$, shart bajariladi.",
          "$S'(x)=3\\left(\\frac{3}{2}-\\frac{18}{x^2}\\right)=0$, $x^2=12$, $x=2\\sqrt{3}$. Здесь $S'$ меняет знак с $-$ на $+$ — минимум. При этом $y=4\\sqrt{3}>x$, условие выполнено.",
          "$S'(x)=3\\left(\\frac{3}{2}-\\frac{18}{x^2}\\right)=0$, $x^2=12$, $x=2\\sqrt{3}$. There $S'$ changes sign from $-$ to $+$, a minimum. Then $y=4\\sqrt{3}>x$, as required.",
        ),
      ],
      H(
        T(
          'Kichik asosni $x$ deb belgilab, katta asosni $x$ orqali yozing.',
          'Обозначьте меньшее основание $x$ и выразите через него большее.',
          'Call the shorter base $x$ and express the longer base through it.',
        ),
        T(
          "$C$ dan balandlik tushirib, Pifagor teoremasini qo'llang.",
          'Опустите высоту из $C$ и примените теорему Пифагора.',
          'Drop the height from $C$ and use the Pythagorean theorem.',
        ),
        T(
          '$S(x)=3\\left(\\frac{3x}{2}+\\frac{18}{x}\\right)$ ning minimumini toping.',
          'Найдите минимум $S(x)=3\\left(\\frac{3x}{2}+\\frac{18}{x}\\right)$.',
          'Minimise $S(x)=3\\left(\\frac{3x}{2}+\\frac{18}{x}\\right)$.',
        ),
      ),
      '(lambda y: [t for t in solve((3*(x+y)).diff(x),x) if t>0][0])((x**2+36)/(2*x))',
      '2*sqrt(3)',
    ),
    {
      figure: {
        alt: {
          uz: "ABCD to'g'ri burchakli trapetsiya, AB=6 balandlik, BC=x, AD va CD y ga teng",
          ru: 'Прямоугольная трапеция ABCD, высота AB=6, BC=x, AD и CD равны y',
          en: 'Right trapezoid ABCD with height AB=6, BC=x, AD and CD equal to y',
        },
        w: 240,
        items: [
          {
            t: 'poly',
            p: [
              [0, 0],
              [0, 6],
              [3.464, 6],
              [6.928, 0],
            ],
          },
          { t: 'right', v: [0, 0], a: [0, 6], b: [6.928, 0] },
          { t: 'right', v: [0, 6], a: [0, 0], b: [3.464, 6] },
          { t: 'text', at: [0, 0], s: 'A', pos: 'sw' },
          { t: 'text', at: [0, 6], s: 'B', pos: 'nw' },
          { t: 'text', at: [3.464, 6], s: 'C', pos: 'ne' },
          { t: 'text', at: [6.928, 0], s: 'D', pos: 'se' },
          { t: 'text', at: [0, 3], s: '6', pos: 'w' },
          { t: 'text', at: [1.732, 6], s: 'x', pos: 'n' },
          { t: 'text', at: [3.464, 0], s: 'y', pos: 's' },
          { t: 'text', at: [5.196, 3], s: 'y', pos: 'ne' },
        ],
      },
    },
  ),
  past(
    71,
    'att-probability',
    3,
    mcf(
      T(
        "Birinchi korxona ikkinchisidan $2$ marta ko'p mahsulot chiqaradi. Birinchisi mahsulotining $60\\%$ i, ikkinchisining $84\\%$ i a'lo sifatli. Umumiy partiyadan tasodifan olingan mahsulot a'lo sifatli chiqdi. Uning birinchi korxonada ishlab chiqarilgan bo'lish ehtimolini toping.",
        'Первое предприятие выпускает в $2$ раза больше изделий, чем второе. У первого $60\\%$ изделий высшего качества, у второго $84\\%$. Случайно выбранное из общей партии изделие оказалось высшего качества. Найдите вероятность того, что его выпустило первое предприятие.',
        "The first factory makes $2$ times as many items as the second. $60\\%$ of the first factory's items and $84\\%$ of the second's are of top quality. An item taken at random from the joint batch is of top quality. Find the probability that it was made by the first factory.",
      ),
      [10, 17],
      [
        [11, 18],
        [12, 19],
        [13, 15],
      ],
      [
        T(
          'Gipotezalar: $P(H_1)=\\frac{2}{3}$, $P(H_2)=\\frac{1}{3}$.',
          'Гипотезы: $P(H_1)=\\frac{2}{3}$, $P(H_2)=\\frac{1}{3}$.',
          'Hypotheses: $P(H_1)=\\frac{2}{3}$, $P(H_2)=\\frac{1}{3}$.',
        ),
        T(
          "A'lo sifatli chiqish ehtimoli: $P(A)=\\frac{2}{3}\\cdot 0{,}6+\\frac{1}{3}\\cdot 0{,}84=0{,}4+0{,}28=0{,}68$.",
          'Вероятность высшего качества: $P(A)=\\frac{2}{3}\\cdot 0{,}6+\\frac{1}{3}\\cdot 0{,}84=0{,}4+0{,}28=0{,}68$.',
          'Probability of top quality: $P(A)=\\frac{2}{3}\\cdot 0.6+\\frac{1}{3}\\cdot 0.84=0.4+0.28=0.68$.',
        ),
        T(
          'Bayes formulasi: $P(H_1\\mid A)=\\frac{0{,}4}{0{,}68}=\\frac{40}{68}=\\frac{10}{17}$.',
          'Формула Байеса: $P(H_1\\mid A)=\\frac{0{,}4}{0{,}68}=\\frac{40}{68}=\\frac{10}{17}$.',
          "Bayes' formula: $P(H_1\\mid A)=\\frac{0.4}{0.68}=\\frac{40}{68}=\\frac{10}{17}$.",
        ),
      ],
      H(
        T(
          'Tasavvur qiling: birinchi korxona $200$ ta, ikkinchisi $100$ ta mahsulot chiqardi.',
          'Представьте: первое выпустило $200$ изделий, второе $100$.',
          'Imagine that the first factory made $200$ items and the second $100$.',
        ),
        T(
          "Har bir korxonaning a'lo sifatli mahsulotlari sonini toping.",
          'Найдите число изделий высшего качества у каждого предприятия.',
          'Find the number of top-quality items from each factory.',
        ),
        S('$\\frac{200\\cdot 60\\%}{200\\cdot 60\\%+100\\cdot 84\\%}$'),
      ),
      'Rational(200*60//100,200*60//100+100*84//100)',
    ),
  ),
  past(
    72,
    'att-expressions',
    3,
    mcn(
      T(
        "$P(x)$ ko'phadni $x-2$ ga bo'lgandagi qoldiq $3$ ga, $Q(x)$ ni $x-2$ ga bo'lgandagi qoldiq $-4$ ga teng. $x\\cdot P(x^2-2)-3\\cdot Q\\left(\\frac{x+4}{3}\\right)$ ko'phadni $x-2$ ga bo'lgandagi qoldiqni toping.",
        'Остаток от деления $P(x)$ на $x-2$ равен $3$, остаток от деления $Q(x)$ на $x-2$ равен $-4$. Найдите остаток от деления многочлена $x\\cdot P(x^2-2)-3\\cdot Q\\left(\\frac{x+4}{3}\\right)$ на $x-2$.',
        'Dividing $P(x)$ by $x-2$ leaves remainder $3$, dividing $Q(x)$ by $x-2$ leaves $-4$. Find the remainder of $x\\cdot P(x^2-2)-3\\cdot Q\\left(\\frac{x+4}{3}\\right)$ on division by $x-2$.',
      ),
      18,
      [19, 17, 16],
      [
        T(
          'Bezu teoremasi: $P(2)=3$, $Q(2)=-4$.',
          'По теореме Безу: $P(2)=3$, $Q(2)=-4$.',
          'By the remainder theorem: $P(2)=3$, $Q(2)=-4$.',
        ),
        T(
          'Izlangan qoldiq — ifodaning $x=2$ dagi qiymati: $2\\cdot P(2^2-2)-3\\cdot Q\\left(\\frac{2+4}{3}\\right)=2P(2)-3Q(2)$.',
          'Искомый остаток — значение выражения при $x=2$: $2\\cdot P(2^2-2)-3\\cdot Q\\left(\\frac{2+4}{3}\\right)=2P(2)-3Q(2)$.',
          'The remainder is the value of the expression at $x=2$: $2\\cdot P(2^2-2)-3\\cdot Q\\left(\\frac{2+4}{3}\\right)=2P(2)-3Q(2)$.',
        ),
        S('$2\\cdot 3-3\\cdot(-4)=6+12=18$'),
      ],
      H(
        T(
          "Ko'phadni $x-a$ ga bo'lgandagi qoldiq uning $x=a$ dagi qiymatiga teng.",
          'Остаток от деления многочлена на $x-a$ равен его значению при $x=a$.',
          'The remainder on division by $x-a$ equals the value at $x=a$.',
        ),
        T(
          '$x=2$ da $x^2-2$ va $\\frac{x+4}{3}$ nechaga teng?',
          'Чему равны $x^2-2$ и $\\frac{x+4}{3}$ при $x=2$?',
          'What are $x^2-2$ and $\\frac{x+4}{3}$ at $x=2$?',
        ),
        S('$2P(2)-3Q(2)$'),
      ),
      '(lambda p,q: (x*p.subs(x,x**2-2)-3*q.subs(x,(x+4)/3)).subs(x,2))(3+5*(x-2),-4+7*(x-2)*(x+1))',
    ),
  ),
  past(
    73,
    'att-quadrilaterals',
    3,
    mcf(
      T(
        '$ABCD$ kvadratning $AB$ tomonida $E$ ($AE=x$, $EB=3x$), $BC$ tomonida $F$ ($BF=x$, $FC=3x$) olingan. $AF$ va $EC$ kesmalar $O$ nuqtada kesishadi, $EO=a$, $OC=b$. $\\frac{a}{b}$ ni toping.',
        'На стороне $AB$ квадрата $ABCD$ взята точка $E$ ($AE=x$, $EB=3x$), на стороне $BC$ — точка $F$ ($BF=x$, $FC=3x$). Отрезки $AF$ и $EC$ пересекаются в точке $O$, $EO=a$, $OC=b$. Найдите $\\frac{a}{b}$.',
        'On side $AB$ of square $ABCD$ point $E$ is taken with $AE=x$, $EB=3x$, and on side $BC$ point $F$ with $BF=x$, $FC=3x$. Segments $AF$ and $EC$ meet at $O$, $EO=a$, $OC=b$. Find $\\frac{a}{b}$.',
      ),
      [1, 12],
      [
        [1, 6],
        [1, 8],
        [1, 10],
      ],
      [
        T(
          "$C$ dan $AB$ ga parallel to'g'ri chiziq o'tkazamiz, u $AF$ ning davomini $G$ da kessin.",
          'Через $C$ проведём прямую, параллельную $AB$; пусть она пересекает продолжение $AF$ в точке $G$.',
          'Through $C$ draw a line parallel to $AB$; let it meet the extension of $AF$ at $G$.',
        ),
        T(
          '$\\triangle ABF\\sim\\triangle GCF$: $\\frac{CG}{AB}=\\frac{FC}{BF}=3$, demak $CG=3\\cdot 4x=12x$.',
          '$\\triangle ABF\\sim\\triangle GCF$: $\\frac{CG}{AB}=\\frac{FC}{BF}=3$, значит $CG=3\\cdot 4x=12x$.',
          '$\\triangle ABF\\sim\\triangle GCF$: $\\frac{CG}{AB}=\\frac{FC}{BF}=3$, so $CG=3\\cdot 4x=12x$.',
        ),
        T(
          '$\\triangle AEO\\sim\\triangle GCO$: $\\frac{a}{b}=\\frac{EO}{OC}=\\frac{AE}{CG}=\\frac{x}{12x}=\\frac{1}{12}$.',
          '$\\triangle AEO\\sim\\triangle GCO$: $\\frac{a}{b}=\\frac{EO}{OC}=\\frac{AE}{CG}=\\frac{x}{12x}=\\frac{1}{12}$.',
          '$\\triangle AEO\\sim\\triangle GCO$: $\\frac{a}{b}=\\frac{EO}{OC}=\\frac{AE}{CG}=\\frac{x}{12x}=\\frac{1}{12}$.',
        ),
      ],
      H(
        T(
          "$a$ va $b$ mos tomon bo'ladigan ikkita o'xshash uchburchak yasang.",
          'Постройте два подобных треугольника, в которых $a$ и $b$ — соответственные стороны.',
          'Build two similar triangles in which $a$ and $b$ are corresponding sides.',
        ),
        T(
          "$C$ dan $AB$ ga parallel o'tkazib, $AF$ ni davom ettiring.",
          'Проведите через $C$ прямую, параллельную $AB$, и продолжите $AF$.',
          'Draw a parallel to $AB$ through $C$ and extend $AF$.',
        ),
        T(
          "Davomida hosil bo'lgan kesma $CG=12x$, $\\frac{a}{b}=\\frac{AE}{CG}$.",
          'Полученный отрезок $CG=12x$, $\\frac{a}{b}=\\frac{AE}{CG}$.',
          'The segment obtained is $CG=12x$, and $\\frac{a}{b}=\\frac{AE}{CG}$.',
        ),
      ),
      '(lambda s: s[t]/(1-s[t]))(solve([Eq(1+3*t,4*k),Eq(4-4*t,4-k)],[t,k]))',
    ),
    {
      figure: {
        alt: {
          uz: "ABCD kvadrat, E nuqta AB da, F nuqta BC da, AF va EC kesmalar O da kesishadi, bo'laklar x, 3x, x, 3x, a, b",
          ru: 'Квадрат ABCD, E на AB, F на BC, отрезки AF и EC пересекаются в O, части x, 3x, x, 3x, a, b',
          en: 'Square ABCD with E on AB and F on BC; AF and EC meet at O; the parts are x, 3x, x, 3x, a, b',
        },
        items: [
          {
            t: 'poly',
            p: [
              [0, 0],
              [0, 4],
              [4, 4],
              [4, 0],
            ],
          },
          { t: 'seg', a: [0, 4], b: [4, 3] },
          { t: 'seg', a: [1, 4], b: [4, 0] },
          { t: 'dot', at: [1.231, 3.692] },
          { t: 'text', at: [0, 4], s: 'A', pos: 'nw' },
          { t: 'text', at: [4, 4], s: 'B', pos: 'ne' },
          { t: 'text', at: [4, 0], s: 'C', pos: 'se' },
          { t: 'text', at: [0, 0], s: 'D', pos: 'sw' },
          { t: 'text', at: [1, 4], s: 'E', pos: 'n' },
          { t: 'text', at: [4, 3], s: 'F', pos: 'e' },
          { t: 'text', at: [1.231, 3.692], s: 'O', pos: 'sw' },
          { t: 'text', at: [0.5, 4], s: 'x', pos: 'n' },
          { t: 'text', at: [2.5, 4], s: '3x', pos: 'n' },
          { t: 'text', at: [4, 3.5], s: 'x', pos: 'e' },
          { t: 'text', at: [4, 1.5], s: '3x', pos: 'e' },
          { t: 'text', at: [1.24, 3.86], s: 'a', pos: 'e' },
          { t: 'text', at: [2.6, 1.85], s: 'b', pos: 'sw' },
        ],
      },
    },
  ),
  past(
    74,
    'att-triangles',
    3,
    mcn(
      T(
        "Uchburchak asosiga parallel to'g'ri chiziq yon tomonni uchidan boshlab $3:8$ nisbatda bo'ladi. Hosil bo'lgan to'rtburchak va kichik uchburchak yuzlarining ayirmasi $206$ ga teng. Katta uchburchakning yuzini toping.",
        'Прямая, параллельная основанию треугольника, делит боковую сторону в отношении $3:8$, считая от вершины. Разность площадей полученных четырёхугольника и меньшего треугольника равна $206$. Найдите площадь большего треугольника.',
        'A line parallel to the base of a triangle divides a side in the ratio $3:8$ counting from the apex. The areas of the resulting quadrilateral and the small triangle differ by $206$. Find the area of the large triangle.',
      ),
      242,
      [244, 240, 238],
      [
        T(
          "Kichik uchburchak kattasiga o'xshash, koeffitsiyent $\\frac{3}{3+8}=\\frac{3}{11}$, yuzlar nisbati $\\frac{9}{121}$.",
          'Меньший треугольник подобен большему с коэффициентом $\\frac{3}{3+8}=\\frac{3}{11}$, отношение площадей $\\frac{9}{121}$.',
          'The small triangle is similar to the large one with ratio $\\frac{3}{3+8}=\\frac{3}{11}$, so the areas are in the ratio $\\frac{9}{121}$.',
        ),
        T(
          "Katta uchburchak yuzi $121s$, kichigi $9s$, to'rtburchak $112s$ bo'lsin.",
          'Пусть площадь большего $121s$, меньшего $9s$, четырёхугольника $112s$.',
          'Let the large area be $121s$, the small one $9s$ and the quadrilateral $112s$.',
        ),
        S('$112s-9s=103s=206\\;\\Rightarrow\\; s=2$'),
        S('$121\\cdot 2=242$'),
      ],
      H(
        T(
          "Yon tomon $3+8$ ta teng bo'lakdan iborat deb oling.",
          'Считайте, что боковая сторона состоит из $3+8$ равных частей.',
          'Take the side as $3+8$ equal parts.',
        ),
        T(
          "O'xshash uchburchaklar yuzlari koeffitsiyent kvadratiga proporsional.",
          'Площади подобных треугольников относятся как квадрат коэффициента.',
          'Areas of similar triangles are in the ratio of the square of the coefficient.',
        ),
        S('$112s-9s=206,\\quad S=121s$'),
      ),
      'solve(Eq(x-2*x*Rational(3,11)**2,206),x)[0]',
    ),
  ),
  past(
    75,
    'att-derivative',
    5,
    mc(
      T(
        "$ABC$ uchburchakda $\\angle B=90^\\circ$, $AC=8\\pi$. Markazi $B$ da bo'lgan aylana $AC$ ga $E$ nuqtada urinadi va katetlarni $D$ va $F$ da kesadi. Uchburchakning doiradan tashqarida qolgan (bo'yalgan) qismi yuzining eng katta qiymatini toping.",
        'В треугольнике $ABC$ $\\angle B=90^\\circ$, $AC=8\\pi$. Окружность с центром $B$ касается $AC$ в точке $E$ и пересекает катеты в точках $D$ и $F$. Найдите наибольшую площадь части треугольника вне круга (закрашенной).',
        'In triangle $ABC$, $\\angle B=90^\\circ$ and $AC=8\\pi$. A circle with centre $B$ touches $AC$ at $E$ and meets the legs at $D$ and $F$. Find the largest possible area of the part of the triangle outside the circle (shaded).',
      ),
      '$16\\pi$',
      ['$14\\pi$', '$18\\pi$', '$12\\pi$'],
      [
        T(
          'Aylana radiusi $AC$ ga tushirilgan balandlikka teng: $BE=h$. Uchburchak yuzi $\\frac{1}{2}\\cdot 8\\pi\\cdot h=4\\pi h$.',
          'Радиус окружности равен высоте к $AC$: $BE=h$. Площадь треугольника $\\frac{1}{2}\\cdot 8\\pi\\cdot h=4\\pi h$.',
          'The radius equals the height onto $AC$: $BE=h$. The triangle has area $\\frac{1}{2}\\cdot 8\\pi\\cdot h=4\\pi h$.',
        ),
        T(
          '$\\angle B=90^\\circ$, demak uchburchak ichidagi sektor — chorak doira, yuzi $\\frac{\\pi h^2}{4}$.',
          '$\\angle B=90^\\circ$, значит сектор внутри треугольника — четверть круга площадью $\\frac{\\pi h^2}{4}$.',
          '$\\angle B=90^\\circ$, so the sector inside the triangle is a quarter of the disc, with area $\\frac{\\pi h^2}{4}$.',
        ),
        S("$S(h)=4\\pi h-\\frac{\\pi h^2}{4},\\quad S'(h)=4\\pi-\\frac{\\pi h}{2}=0,\\quad h=8$"),
        T(
          '$h\\le\\frac{AC}{2}=4\\pi\\approx 12{,}6$, demak $h=8$ mumkin. $S(8)=32\\pi-16\\pi=16\\pi$.',
          '$h\\le\\frac{AC}{2}=4\\pi\\approx 12{,}6$, значит $h=8$ возможно. $S(8)=32\\pi-16\\pi=16\\pi$.',
          '$h\\le\\frac{AC}{2}=4\\pi\\approx 12.6$, so $h=8$ is possible. $S(8)=32\\pi-16\\pi=16\\pi$.',
        ),
      ],
      H(
        T(
          "Bo'yalgan yuza — uchburchak va sektor yuzlarining ayirmasi.",
          'Закрашенная площадь — разность площадей треугольника и сектора.',
          'The shaded area is the triangle minus the sector.',
        ),
        T(
          'Ikkala yuzani $h=BE$ orqali yozing. Sektor burchagi $90^\\circ$.',
          'Выразите обе площади через $h=BE$. Угол сектора $90^\\circ$.',
          'Write both areas through $h=BE$. The sector angle is $90^\\circ$.',
        ),
        S('$S(h)=4\\pi h-\\frac{\\pi h^2}{4},\\quad h=8$'),
      ),
      '(lambda f: f.subs(x,solve(f.diff(x),x)[0]))(Rational(1,2)*8*pi*x-pi*x**2/4)',
      '16*pi',
    ),
    {
      figure: {
        alt: {
          uz: "B burchagi to'g'ri bo'lgan ABC uchburchak, markazi B dagi yoy AC ga E da urinadi, yoy va AC orasidagi qismlar bo'yalgan",
          ru: 'Прямоугольный треугольник ABC, дуга с центром B касается AC в точке E, части между дугой и AC закрашены',
          en: 'Right triangle ABC; an arc with centre B touches AC at E; the parts between the arc and AC are shaded',
        },
        w: 320,
        items: [
          {
            t: 'poly',
            p: [
              [0, 0],
              [7.4, 11.452],
              [25.13, 0],
            ],
          },
          { t: 'curve', p: [[0, 0], ...arcB(237.14, 270)], shade: true },
          { t: 'curve', p: [...arcB(270, 327.14), [25.13, 0]], shade: true },
          { t: 'curve', p: arcB(237.14, 327.14) },
          { t: 'right', v: [7.4, 11.452], a: [0, 0], b: [25.13, 0] },
          { t: 'text', at: [0, 0], s: 'A', pos: 'sw' },
          { t: 'text', at: [7.4, 11.452], s: 'B', pos: 'n' },
          { t: 'text', at: [25.13, 0], s: 'C', pos: 'se' },
          { t: 'text', at: [7.4, 0], s: 'E', pos: 's' },
          { t: 'text', at: [1.185, 1.833], s: 'D', pos: 'nw' },
          { t: 'text', at: [17.02, 5.24], s: 'F', pos: 'ne' },
        ],
      },
    },
  ),
  past(
    76,
    'att-circles',
    3,
    mcn(
      T(
        "$ABCD$ to'g'ri to'rtburchakda $AB=8$, $BC=15$. $ACD$ uchburchakka ichki chizilgan aylana markazi $O$. $OB$ masofani toping.",
        'В прямоугольнике $ABCD$ $AB=8$, $BC=15$. $O$ — центр окружности, вписанной в треугольник $ACD$. Найдите расстояние $OB$.',
        'In rectangle $ABCD$, $AB=8$ and $BC=15$. $O$ is the centre of the circle inscribed in triangle $ACD$. Find the distance $OB$.',
      ),
      13,
      [12, 14, 15],
      [
        S('$AC=\\sqrt{8^2+15^2}=17$'),
        T(
          "To'g'ri burchakli $ACD$ uchburchakda $r=\\frac{AD+CD-AC}{2}=\\frac{15+8-17}{2}=3$.",
          'В прямоугольном треугольнике $ACD$ $r=\\frac{AD+CD-AC}{2}=\\frac{15+8-17}{2}=3$.',
          'In the right triangle $ACD$: $r=\\frac{AD+CD-AC}{2}=\\frac{15+8-17}{2}=3$.',
        ),
        T(
          '$O$ nuqta $AD$ va $CD$ dan $3$ masofada, demak $AB$ dan $15-3=12$, $BC$ dan $8-3=5$ masofada.',
          'Точка $O$ на расстоянии $3$ от $AD$ и $CD$, значит до $AB$ расстояние $15-3=12$, до $BC$ $8-3=5$.',
          '$O$ is $3$ away from $AD$ and $CD$, so it is $15-3=12$ from $AB$ and $8-3=5$ from $BC$.',
        ),
        S('$OB=\\sqrt{12^2+5^2}=13$'),
      ],
      H(
        T(
          'Avval ichki chizilgan aylana radiusini toping.',
          'Сначала найдите радиус вписанной окружности.',
          'First find the inradius.',
        ),
        T(
          '$O$ dan $AB$ va $BC$ tomonlargacha masofalarni hisoblang.',
          'Вычислите расстояния от $O$ до сторон $AB$ и $BC$.',
          'Work out the distances from $O$ to the sides $AB$ and $BC$.',
        ),
        S('$OB=\\sqrt{(15-r)^2+(8-r)^2},\\quad r=3$'),
      ),
      '(lambda r: sqrt((15-r)**2+(8-r)**2))(15*8/(15+8+sqrt(15**2+8**2)))',
    ),
    {
      figure: {
        alt: {
          uz: "ABCD to'g'ri to'rtburchak, AC diagonal, ACD uchburchakka ichki chizilgan O markazli aylana",
          ru: 'Прямоугольник ABCD, диагональ AC, окружность с центром O, вписанная в треугольник ACD',
          en: 'Rectangle ABCD with diagonal AC and the circle with centre O inscribed in triangle ACD',
        },
        items: [
          {
            t: 'poly',
            p: [
              [0, 0],
              [0, 8],
              [15, 8],
              [15, 0],
            ],
          },
          { t: 'seg', a: [0, 0], b: [15, 8] },
          { t: 'circle', c: [12, 3], r: 3 },
          { t: 'dot', at: [12, 3] },
          { t: 'seg', a: [0, 8], b: [12, 3], dash: true },
          { t: 'text', at: [0, 0], s: 'A', pos: 'sw' },
          { t: 'text', at: [0, 8], s: 'B', pos: 'nw' },
          { t: 'text', at: [15, 8], s: 'C', pos: 'ne' },
          { t: 'text', at: [15, 0], s: 'D', pos: 'se' },
          { t: 'text', at: [12, 3], s: 'O', pos: 'e' },
          { t: 'text', at: [7.5, 8], s: '15', pos: 'n' },
          { t: 'text', at: [0, 4], s: '8', pos: 'w' },
        ],
      },
    },
  ),
  past(
    77,
    'att-trigonometry',
    2,
    mc(
      T(
        "$1+\\cos 2x-2\\sin^2x=1$ tenglamaning $[0;2\\pi]$ kesmadagi yechimlari yig'indisini toping.",
        'Найдите сумму решений уравнения $1+\\cos 2x-2\\sin^2x=1$ на отрезке $[0;2\\pi]$.',
        'Find the sum of the solutions of $1+\\cos 2x-2\\sin^2x=1$ on the interval $[0,2\\pi]$.',
      ),
      '$4\\pi$',
      ['$3\\pi$', oM('$3{,}5\\pi$'), oM('$4{,}5\\pi$')],
      [
        T(
          "$2\\sin^2x=1-\\cos 2x$, demak $1+\\cos 2x-1+\\cos 2x=1$, ya'ni $\\cos 2x=\\frac{1}{2}$.",
          '$2\\sin^2x=1-\\cos 2x$, значит $1+\\cos 2x-1+\\cos 2x=1$, то есть $\\cos 2x=\\frac{1}{2}$.',
          '$2\\sin^2x=1-\\cos 2x$, so $1+\\cos 2x-1+\\cos 2x=1$, i.e. $\\cos 2x=\\frac{1}{2}$.',
        ),
        S('$2x=\\pm\\frac{\\pi}{3}+2\\pi k,\\quad x=\\pm\\frac{\\pi}{6}+\\pi k$'),
        T(
          '$[0;2\\pi]$ da: $\\frac{\\pi}{6},\\ \\frac{5\\pi}{6},\\ \\frac{7\\pi}{6},\\ \\frac{11\\pi}{6}$.',
          'На $[0;2\\pi]$: $\\frac{\\pi}{6},\\ \\frac{5\\pi}{6},\\ \\frac{7\\pi}{6},\\ \\frac{11\\pi}{6}$.',
          'On $[0,2\\pi]$: $\\frac{\\pi}{6},\\ \\frac{5\\pi}{6},\\ \\frac{7\\pi}{6},\\ \\frac{11\\pi}{6}$.',
        ),
        S('$\\frac{\\pi+5\\pi+7\\pi+11\\pi}{6}=\\frac{24\\pi}{6}=4\\pi$'),
      ],
      H(
        T(
          'Hammasini $\\cos 2x$ orqali yozing.',
          'Выразите всё через $\\cos 2x$.',
          'Write everything through $\\cos 2x$.',
        ),
        S('$2\\sin^2x=1-\\cos 2x$'),
        T(
          "$\\cos 2x=\\frac{1}{2}$ ning $[0;2\\pi]$ da to'rtta ildizi bor.",
          'Уравнение $\\cos 2x=\\frac{1}{2}$ имеет на $[0;2\\pi]$ четыре корня.',
          '$\\cos 2x=\\frac{1}{2}$ has four roots on $[0,2\\pi]$.',
        ),
      ),
      '(lambda s: s[0]+s[1]+s[2]+s[3])([k*pi/12 for k in [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24] if Abs((cos(k*pi/6)-2*sin(k*pi/12)**2).evalf())<0.0001])',
      '4*pi',
    ),
  ),
  past(
    78,
    'att-numbers',
    2,
    mc(
      T(
        'Hisoblang: $\\frac{\\sqrt{10}-\\sqrt{2}+\\sqrt{20}-2}{\\sqrt{5}-1}$.',
        'Вычислите: $\\frac{\\sqrt{10}-\\sqrt{2}+\\sqrt{20}-2}{\\sqrt{5}-1}$.',
        'Compute $\\frac{\\sqrt{10}-\\sqrt{2}+\\sqrt{20}-2}{\\sqrt{5}-1}$.',
      ),
      '$2+\\sqrt{2}$',
      ['$1+\\sqrt{2}$', '$2-\\sqrt{2}$', '$\\sqrt{2}-1$'],
      [
        S(
          '$\\sqrt{10}-\\sqrt{2}=\\sqrt{2}(\\sqrt{5}-1),\\quad \\sqrt{20}-2=2\\sqrt{5}-2=2(\\sqrt{5}-1)$',
        ),
        T(
          "Suratda $\\sqrt{5}-1$ umumiy ko'paytuvchi: $(\\sqrt{5}-1)(\\sqrt{2}+2)$.",
          'В числителе общий множитель $\\sqrt{5}-1$: $(\\sqrt{5}-1)(\\sqrt{2}+2)$.',
          'The numerator has the common factor $\\sqrt{5}-1$: $(\\sqrt{5}-1)(\\sqrt{2}+2)$.',
        ),
        T(
          'Qisqartiramiz: $2+\\sqrt{2}$.',
          'Сокращаем: $2+\\sqrt{2}$.',
          'Cancel it to get $2+\\sqrt{2}$.',
        ),
      ],
      H(
        T(
          'Suratni ikki juftga ajratib guruhlang.',
          'Сгруппируйте числитель по парам.',
          'Group the numerator in pairs.',
        ),
        T(
          'Har bir juftdan maxrajdagi ayirmani hosil qiling.',
          'В каждой паре выделите разность из знаменателя.',
          'In each pair find the difference from the denominator.',
        ),
        S('$\\sqrt{2}(\\sqrt{5}-1)+2(\\sqrt{5}-1)$'),
      ),
      '(sqrt(10)-sqrt(2)+sqrt(20)-2)/(sqrt(5)-1)',
      '2+sqrt(2)',
    ),
  ),
  past(
    79,
    'att-numbers',
    3,
    mcf(
      T(
        'Hisoblang: $\\left(1\\frac{3}{4}:1{,}125-1{,}75:0{,}(6)\\right)\\cdot 1\\frac{5}{7}+2{,}8(3)$.',
        'Вычислите: $\\left(1\\frac{3}{4}:1{,}125-1{,}75:0{,}(6)\\right)\\cdot 1\\frac{5}{7}+2{,}8(3)$.',
        'Compute $\\left(1\\frac{3}{4}\\div 1.125-1.75\\div 0.\\overline{6}\\right)\\cdot 1\\frac{5}{7}+2.8\\overline{3}$.',
      ),
      [1, 1],
      [
        [89, 15],
        [86, 15],
        [91, 15],
      ],
      [
        T(
          'Hammasini oddiy kasrga aylantiramiz: $1{,}125=\\frac{9}{8}$, $1{,}75=\\frac{7}{4}$, $0{,}(6)=\\frac{2}{3}$, $2{,}8(3)=\\frac{283-28}{90}=\\frac{17}{6}$.',
          'Переведём всё в обыкновенные дроби: $1{,}125=\\frac{9}{8}$, $1{,}75=\\frac{7}{4}$, $0{,}(6)=\\frac{2}{3}$, $2{,}8(3)=\\frac{283-28}{90}=\\frac{17}{6}$.',
          'Turn everything into fractions: $1.125=\\frac{9}{8}$, $1.75=\\frac{7}{4}$, $0.\\overline{6}=\\frac{2}{3}$, $2.8\\overline{3}=\\frac{283-28}{90}=\\frac{17}{6}$.',
        ),
        S(
          '$\\frac{7}{4}\\cdot\\frac{8}{9}-\\frac{7}{4}\\cdot\\frac{3}{2}=\\frac{14}{9}-\\frac{21}{8}=\\frac{112-189}{72}=-\\frac{77}{72}$',
        ),
        S('$-\\frac{77}{72}\\cdot\\frac{12}{7}+\\frac{17}{6}=-\\frac{11}{6}+\\frac{17}{6}=1$'),
      ],
      H(
        T(
          "O'nli va davriy kasrlarni oddiy kasrga aylantiring.",
          'Переведите десятичные и периодические дроби в обыкновенные.',
          'Turn the decimals and repeating decimals into fractions.',
        ),
        T(
          '$0{,}(6)=\\frac{6}{9}$, $2{,}8(3)=\\frac{283-28}{90}$.',
          '$0{,}(6)=\\frac{6}{9}$, $2{,}8(3)=\\frac{283-28}{90}$.',
          '$0.\\overline{6}=\\frac{6}{9}$, $2.8\\overline{3}=\\frac{283-28}{90}$.',
        ),
        S('$\\left(\\frac{14}{9}-\\frac{21}{8}\\right)\\cdot\\frac{12}{7}+\\frac{17}{6}$'),
      ),
      '(Rational(7,4)/Rational(1125,1000)-Rational(175,100)/Rational(6,9))*Rational(12,7)+Rational(28,10)+Rational(3,90)',
    ),
  ),
  past(
    80,
    'att-equations',
    3,
    mcn(
      T(
        '$(\\sqrt{2}+1)^x+1<2(\\sqrt{2}-1)^x$ tengsizlikning $[-10;10]$ kesmada nechta butun yechimi bor?',
        'Сколько целых решений имеет неравенство $(\\sqrt{2}+1)^x+1<2(\\sqrt{2}-1)^x$ на отрезке $[-10;10]$?',
        'How many integer solutions does $(\\sqrt{2}+1)^x+1<2(\\sqrt{2}-1)^x$ have on the interval $[-10,10]$?',
      ),
      10,
      [9, 11, 12],
      [
        T(
          '$(\\sqrt{2}+1)(\\sqrt{2}-1)=1$, demak $t=(\\sqrt{2}+1)^x>0$ desak, $(\\sqrt{2}-1)^x=\\frac{1}{t}$.',
          '$(\\sqrt{2}+1)(\\sqrt{2}-1)=1$, поэтому при $t=(\\sqrt{2}+1)^x>0$ имеем $(\\sqrt{2}-1)^x=\\frac{1}{t}$.',
          '$(\\sqrt{2}+1)(\\sqrt{2}-1)=1$, so with $t=(\\sqrt{2}+1)^x>0$ we have $(\\sqrt{2}-1)^x=\\frac{1}{t}$.',
        ),
        S('$t+1<\\frac{2}{t}\\;\\Leftrightarrow\\; t^2+t-2<0\\;\\Leftrightarrow\\;(t+2)(t-1)<0$'),
        T(
          '$t>0$, demak $0<t<1$. Asos $\\sqrt{2}+1>1$, shuning uchun $x<0$.',
          'Так как $t>0$, то $0<t<1$. Основание $\\sqrt{2}+1>1$, поэтому $x<0$.',
          'As $t>0$, we get $0<t<1$. The base $\\sqrt{2}+1>1$, so $x<0$.',
        ),
        T(
          'Kesmadagi butun yechimlar: $-10,\\ -9,\\ \\ldots,\\ -1$ — jami $10$ ta.',
          'Целые решения на отрезке: $-10,\\ -9,\\ \\ldots,\\ -1$ — всего $10$.',
          'The integer solutions are $-10,\\ -9,\\ \\ldots,\\ -1$, that is $10$ of them.',
        ),
      ],
      H(
        T(
          "$\\sqrt{2}+1$ va $\\sqrt{2}-1$ ni ko'paytiring.",
          'Перемножьте $\\sqrt{2}+1$ и $\\sqrt{2}-1$.',
          'Multiply $\\sqrt{2}+1$ by $\\sqrt{2}-1$.',
        ),
        T(
          '$t=(\\sqrt{2}+1)^x$ almashtirish kvadrat tengsizlik beradi.',
          'Замена $t=(\\sqrt{2}+1)^x$ даёт квадратное неравенство.',
          'The substitution $t=(\\sqrt{2}+1)^x$ gives a quadratic inequality.',
        ),
        T(
          '$t^2+t-2<0$, $t>0$, bundan $x<0$.',
          '$t^2+t-2<0$, $t>0$, откуда $x<0$.',
          '$t^2+t-2<0$ with $t>0$ gives $x<0$.',
        ),
      ),
      '[((sqrt(2)+1)**t+1-2*(sqrt(2)-1)**t).evalf()<-0.000001 for t in [-10,-9,-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8,9,10]].count(True)',
    ),
  ),
];
