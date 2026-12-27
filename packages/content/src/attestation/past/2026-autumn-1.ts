/** Attestation, autumn 2026 (9–10 November): questions 1–24. */
import type { Figure, FigureItem, Pt } from '../../figure';
import { H, S, T, mcf, mcn, pyRange } from '../../programs/bank-kit';
import { mc, opt } from '../../school/kit';
import type { Localized } from '../../schema';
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
const dot = (x: number, y: number): FigureItem => ({ t: 'dot', at: [x, y] });
/** w × h street grid */
const grid = (w: number, h: number): FigureItem[] => [
  ...Array.from({ length: w + 1 }, (_, i) => sg([i, 0], [i, h])),
  ...Array.from({ length: h + 1 }, (_, i) => sg([0, i], [w, i])),
];
const fig = (uz: string, ru: string, en: string, items: FigureItem[], w?: number): Figure => ({
  alt: { uz, ru, en },
  items,
  ...(w ? { w } : {}),
});
const meters = (n: number) => T(`${n} m`, `${n} м`, `${n} m`);
/** SymPy text: sum of a list */
const sumL = (list: string) =>
  `(lambda g, t: g(g, t))(lambda g, t: 0 if t == [] else t[0] + g(g, t[1:]), ${list})`;

export const autumn2026a: PastItem[] = [
  past(
    1,
    'att-numbers',
    2,
    mcn(
      T(
        "To'rtta ikki xonali sonning birlar xonasidagi raqamlari mos ravishda $9$, $5$, $4$ va $2$. Har bir son o'nliklargacha yaxlitlanganda $30$ chiqadi. Shu sonlarning eng kichigi bilan eng kattasining yig'indisini toping.",
        'Последние цифры четырёх двузначных чисел равны соответственно $9$, $5$, $4$ и $2$. При округлении до десятков каждое число даёт $30$. Найдите сумму наименьшего и наибольшего из этих чисел.',
        'The units digits of four two-digit numbers are $9$, $5$, $4$ and $2$. Rounded to the nearest ten, each number gives $30$. Find the sum of the smallest and the largest of them.',
      ),
      59,
      [57, 58, 60],
      [
        T(
          "O'nliklargacha yaxlitlashda $30$ chiqadigan sonlar: $25,26,\\ldots,34$.",
          'При округлении до десятков $30$ дают числа $25,26,\\ldots,34$.',
          'The numbers that round to $30$ are $25,26,\\ldots,34$.',
        ),
        T(
          "Birlar raqami $9$ va $5$ bo'lsa, yuqoriga yaxlitlanadi, demak o'nliklar raqami $2$: $29$ va $25$.",
          'Цифры $9$ и $5$ округляются вверх, значит цифра десятков $2$: числа $29$ и $25$.',
          'Units digits $9$ and $5$ round up, so the tens digit is $2$: the numbers are $29$ and $25$.',
        ),
        T(
          "Birlar raqami $4$ va $2$ bo'lsa, pastga yaxlitlanadi, demak o'nliklar raqami $3$: $34$ va $32$.",
          'Цифры $4$ и $2$ округляются вниз, значит цифра десятков $3$: числа $34$ и $32$.',
          'Units digits $4$ and $2$ round down, so the tens digit is $3$: the numbers are $34$ and $32$.',
        ),
        T(
          'Eng kichigi $25$, eng kattasi $34$: $25+34=59$.',
          'Наименьшее число $25$, наибольшее $34$: $25+34=59$.',
          'The smallest is $25$ and the largest is $34$: $25+34=59$.',
        ),
      ],
      H(
        T(
          'Qaysi raqamlarda son yuqoriga, qaysilarida pastga yaxlitlanishini ajrating.',
          'Разделите цифры: при каких число округляется вверх, при каких вниз.',
          'Separate the digits that round up from those that round down.',
        ),
        T(
          "$5$ dan boshlab yuqoriga yaxlitlanadi: bunda o'nliklar raqami $3$ dan bitta kichik.",
          'Начиная с $5$ округляют вверх: тогда цифра десятков на единицу меньше $3$.',
          'From $5$ on we round up, so the tens digit is one less than $3$.',
        ),
        T(
          "Sonlar $29$, $25$, $34$, $32$; eng kichigi va eng kattasini qo'shing.",
          'Числа $29$, $25$, $34$, $32$; сложите наименьшее и наибольшее.',
          'The numbers are $29$, $25$, $34$, $32$; add the smallest and the largest.',
        ),
      ),
      '(lambda L: min(L) + max(L))([10*a + b for a in [1,2,3,4,5,6,7,8,9] for b in [9,5,4,2] if floor(Rational(10*a + b, 10) + Rational(1,2)) == 3])',
    ),
  ),
  past(
    2,
    'att-numbers',
    3,
    mcn(
      T(
        'Hisoblang: $\\left(\\frac{\\sqrt[6]{20}\\cdot\\sqrt[6]{16}}{\\sqrt[6]{5}}\\cdot\\left(\\frac{3^{\\frac{1}{3}}\\cdot 3^{\\frac{1}{4}}}{\\sqrt[12]{3}}\\right)^2-\\frac{4\\sin 21^\\circ\\cos 21^\\circ}{\\sin 42^\\circ}\\right)\\cdot\\log_4 6\\cdot\\log_6 0{,}25$.',
        'Вычислите: $\\left(\\frac{\\sqrt[6]{20}\\cdot\\sqrt[6]{16}}{\\sqrt[6]{5}}\\cdot\\left(\\frac{3^{\\frac{1}{3}}\\cdot 3^{\\frac{1}{4}}}{\\sqrt[12]{3}}\\right)^2-\\frac{4\\sin 21^\\circ\\cos 21^\\circ}{\\sin 42^\\circ}\\right)\\cdot\\log_4 6\\cdot\\log_6 0{,}25$.',
        'Compute $\\left(\\frac{\\sqrt[6]{20}\\cdot\\sqrt[6]{16}}{\\sqrt[6]{5}}\\cdot\\left(\\frac{3^{\\frac{1}{3}}\\cdot 3^{\\frac{1}{4}}}{\\sqrt[12]{3}}\\right)^2-\\frac{4\\sin 21^\\circ\\cos 21^\\circ}{\\sin 42^\\circ}\\right)\\cdot\\log_4 6\\cdot\\log_6 0.25$.',
      ),
      -4,
      [4, -2, 2],
      [
        S(
          '$\\frac{\\sqrt[6]{20}\\cdot\\sqrt[6]{16}}{\\sqrt[6]{5}}=\\sqrt[6]{\\frac{20\\cdot 16}{5}}=\\sqrt[6]{64}=2$',
        ),
        S(
          '$\\left(3^{\\frac{1}{3}+\\frac{1}{4}-\\frac{1}{12}}\\right)^2=\\left(3^{\\frac{1}{2}}\\right)^2=3$',
        ),
        T(
          'Ikkilangan burchak sinusi: $4\\sin 21^\\circ\\cos 21^\\circ=2\\sin 42^\\circ$, demak kasr $2$ ga teng.',
          'Синус двойного угла: $4\\sin 21^\\circ\\cos 21^\\circ=2\\sin 42^\\circ$, значит дробь равна $2$.',
          'By the double-angle formula $4\\sin 21^\\circ\\cos 21^\\circ=2\\sin 42^\\circ$, so the fraction equals $2$.',
        ),
        S('$\\log_4 6\\cdot\\log_6\\frac{1}{4}=\\log_4\\frac{1}{4}=-1$'),
        S('$(2\\cdot 3-2)\\cdot(-1)=-4$'),
      ],
      H(
        T(
          "Ifodani to'rt qismga bo'lib, har birini alohida soddalashtiring.",
          'Разбейте выражение на четыре части и упростите каждую отдельно.',
          'Split the expression into four parts and simplify each one separately.',
        ),
        T(
          '$\\sin 2\\alpha=2\\sin\\alpha\\cos\\alpha$ va $\\log_a b\\cdot\\log_b c=\\log_a c$ formulalari kerak.',
          'Нужны формулы $\\sin 2\\alpha=2\\sin\\alpha\\cos\\alpha$ и $\\log_a b\\cdot\\log_b c=\\log_a c$.',
          'Use $\\sin 2\\alpha=2\\sin\\alpha\\cos\\alpha$ and $\\log_a b\\cdot\\log_b c=\\log_a c$.',
        ),
        T(
          "Qavs ichida $2\\cdot 3-2$, logarifmlar ko'paytmasi $-1$.",
          'В скобках $2\\cdot 3-2$, произведение логарифмов равно $-1$.',
          'The bracket is $2\\cdot 3-2$ and the product of the logarithms is $-1$.',
        ),
      ),
      '((20*16)**Rational(1,6)/5**Rational(1,6)*(3**Rational(1,3)*3**Rational(1,4)/3**Rational(1,12))**2 - 4*sin(7*pi/60)*cos(7*pi/60)/sin(7*pi/30))*log(6)/log(4)*log(Rational(1,4))/log(6)',
    ),
  ),
  past(
    3,
    'att-expressions',
    3,
    mc(
      T(
        '$a>0$, $b>0$, $a\\ne b$. Ifodani soddalashtiring: $\\left(\\frac{a\\sqrt{a}+b\\sqrt{b}}{\\sqrt{a}+\\sqrt{b}}-\\sqrt{ab}\\right):(a-b)+\\frac{2\\sqrt{b}}{\\sqrt{a}+\\sqrt{b}}$.',
        '$a>0$, $b>0$, $a\\ne b$. Упростите выражение: $\\left(\\frac{a\\sqrt{a}+b\\sqrt{b}}{\\sqrt{a}+\\sqrt{b}}-\\sqrt{ab}\\right):(a-b)+\\frac{2\\sqrt{b}}{\\sqrt{a}+\\sqrt{b}}$.',
        'Let $a>0$, $b>0$, $a\\ne b$. Simplify $\\left(\\frac{a\\sqrt{a}+b\\sqrt{b}}{\\sqrt{a}+\\sqrt{b}}-\\sqrt{ab}\\right):(a-b)+\\frac{2\\sqrt{b}}{\\sqrt{a}+\\sqrt{b}}$.',
      ),
      '$1$',
      ['$0$', '$2$', '$\\sqrt{a}-\\sqrt{b}$'],
      [
        T(
          '$\\sqrt{a}=x$, $\\sqrt{b}=y$ deb belgilaymiz: $a\\sqrt{a}+b\\sqrt{b}=x^3+y^3=(x+y)(x^2-xy+y^2)$.',
          'Обозначим $\\sqrt{a}=x$, $\\sqrt{b}=y$: $a\\sqrt{a}+b\\sqrt{b}=x^3+y^3=(x+y)(x^2-xy+y^2)$.',
          'Put $\\sqrt{a}=x$, $\\sqrt{b}=y$: $a\\sqrt{a}+b\\sqrt{b}=x^3+y^3=(x+y)(x^2-xy+y^2)$.',
        ),
        T(
          'Qavs ichi: $x^2-xy+y^2-xy=(x-y)^2$.',
          'В скобках: $x^2-xy+y^2-xy=(x-y)^2$.',
          'The bracket is $x^2-xy+y^2-xy=(x-y)^2$.',
        ),
        T(
          "$a-b=x^2-y^2=(x-y)(x+y)$ ga bo'lamiz: $\\frac{(x-y)^2}{(x-y)(x+y)}=\\frac{x-y}{x+y}$.",
          'Делим на $a-b=x^2-y^2=(x-y)(x+y)$: $\\frac{(x-y)^2}{(x-y)(x+y)}=\\frac{x-y}{x+y}$.',
          'Divide by $a-b=x^2-y^2=(x-y)(x+y)$: $\\frac{(x-y)^2}{(x-y)(x+y)}=\\frac{x-y}{x+y}$.',
        ),
        S('$\\frac{x-y}{x+y}+\\frac{2y}{x+y}=\\frac{x+y}{x+y}=1$'),
      ],
      H(
        T(
          'Ildizlarni yangi harflar bilan belgilang, shunda ildizsiz kasr chiqadi.',
          'Обозначьте корни новыми буквами, тогда получится дробь без корней.',
          'Replace the roots by new letters to get a fraction without roots.',
        ),
        T(
          "Kublar yig'indisi va kvadratlar ayirmasi formulalarini qo'llang.",
          'Примените формулы суммы кубов и разности квадратов.',
          'Use the sum of cubes and the difference of squares.',
        ),
        S('$\\frac{x-y}{x+y}+\\frac{2y}{x+y}$'),
      ),
      '(lambda a, b: ((a*sqrt(a) + b*sqrt(b))/(sqrt(a) + sqrt(b)) - sqrt(a*b))/(a - b) + 2*sqrt(b)/(sqrt(a) + sqrt(b)))(4, 9)',
      '1',
    ),
  ),
  past(
    4,
    'att-numbers',
    3,
    mcn(
      T(
        '$x$ va $y$ natural sonlar uchun $\\text{EKUB}(x;y)=5$, $\\text{EKUK}(x;y)=180$ va $x+\\frac{60}{y}=48$. $x-y$ ni toping.',
        'Для натуральных чисел $x$ и $y$ известно: $\\text{НОД}(x;y)=5$, $\\text{НОК}(x;y)=180$ и $x+\\frac{60}{y}=48$. Найдите $x-y$.',
        'For natural numbers $x$ and $y$ the GCD is $5$, the LCM is $180$ and $x+\\frac{60}{y}=48$. Find $x-y$.',
      ),
      25,
      [15, -25, 35],
      [
        T(
          "Ikki sonning ko'paytmasi EKUB va EKUK ko'paytmasiga teng: $xy=5\\cdot 180=900$.",
          'Произведение двух чисел равно произведению их НОД и НОК: $xy=5\\cdot 180=900$.',
          'The product of two numbers equals the product of their GCD and LCM: $xy=5\\cdot 180=900$.',
        ),
        T(
          "Tenglamani $y$ ga ko'paytiramiz: $xy+60=48y$, ya'ni $900+60=48y$, $y=20$.",
          'Умножим уравнение на $y$: $xy+60=48y$, то есть $900+60=48y$, $y=20$.',
          'Multiply the equation by $y$: $xy+60=48y$, that is $900+60=48y$, so $y=20$.',
        ),
        S('$x=900:20=45$'),
        T(
          "$45$ va $20$ ning umumiy bo'luvchisi $5$, eng kichik umumiy karralisi $180$ — shart bajariladi. $x-y=45-20=25$.",
          'Для $45$ и $20$ наибольший общий делитель $5$, наименьшее общее кратное $180$ — условие выполнено. $x-y=45-20=25$.',
          'For $45$ and $20$ the GCD is $5$ and the LCM is $180$, so the condition holds. $x-y=45-20=25$.',
        ),
      ],
      H(
        T(
          "$xy$ ko'paytmani EKUB va EKUK orqali toping.",
          'Найдите произведение $xy$ через НОД и НОК.',
          'Find the product $xy$ from the GCD and the LCM.',
        ),
        T(
          "Berilgan tenglikning ikkala tomonini $y$ ga ko'paytiring.",
          'Умножьте обе части данного равенства на $y$.',
          'Multiply both sides of the given equality by $y$.',
        ),
        S('$900+60=48y$'),
      ),
      '[900/Integer(n) - n for n in [5,10,15,20,30,45,60,90,180] if 900/Integer(n) + 60/Integer(n) == 48][0]',
    ),
  ),
  past(
    5,
    'att-word-problems',
    4,
    mcn(
      T(
        "Oltin va kumushning nisbati $3:2$ bo'lgan qotishmaga bir miqdor kumush qo'shib eritildi. Hosil bo'lgan qotishmaning $20\\%$ i ajratib olindi, qolganiga $78$ g oltin qo'shildi. Natijada $250$ g qotishma hosil bo'ldi, uning $40\\%$ i kumush. Boshida necha gramm kumush qo'shilgan?",
        'К сплаву, в котором золото и серебро относятся как $3:2$, добавили некоторое количество серебра. От полученного сплава отделили $20\\%$, а к остатку добавили $78$ г золота. Получилось $250$ г сплава, содержащего $40\\%$ серебра. Сколько граммов серебра добавили вначале?',
        'Some silver was added to an alloy of gold and silver in the ratio $3:2$. Then $20\\%$ of the new alloy was removed and $78$ g of gold was added to the rest. The result is $250$ g of an alloy with $40\\%$ silver. How many grams of silver were added at the start?',
      ),
      65,
      [60, 75, 85],
      [
        T(
          'Oxirgi qotishmada kumush $250\\cdot 0{,}4=100$ g, oltin $150$ g.',
          'В последнем сплаве серебра $250\\cdot 0{,}4=100$ г, золота $150$ г.',
          'The final alloy has $250\\cdot 0.4=100$ g of silver and $150$ g of gold.',
        ),
        T(
          "$78$ g oltin qo'shilishidan oldin oltin $150-78=72$ g, kumush $100$ g bo'lgan.",
          'До добавления $78$ г золота было $150-78=72$ г золота и $100$ г серебра.',
          'Before the $78$ g of gold there were $150-78=72$ g of gold and $100$ g of silver.',
        ),
        T(
          "Bu $20\\%$ olingandan keyingi qism, ya'ni $80\\%$. To'liq qotishmada oltin $72:0{,}8=90$ g, kumush $100:0{,}8=125$ g.",
          'Это $80\\%$ сплава. В целом сплаве золота $72:0{,}8=90$ г, серебра $100:0{,}8=125$ г.',
          'This is $80\\%$ of the alloy. The whole alloy had $72:0.8=90$ g of gold and $100:0.8=125$ g of silver.',
        ),
        T(
          "Oltin miqdori kumush qo'shilganda o'zgarmagan. Nisbat $3:2$ bo'lgani uchun dastlabki kumush $90\\cdot\\frac{2}{3}=60$ g.",
          'Количество золота при добавлении серебра не менялось. При отношении $3:2$ серебра вначале было $90\\cdot\\frac{2}{3}=60$ г.',
          'The amount of gold did not change when silver was added. With the ratio $3:2$ the original silver was $90\\cdot\\frac{2}{3}=60$ g.',
        ),
        T(
          "Qo'shilgan kumush: $125-60=65$ g.",
          'Добавили серебра: $125-60=65$ г.',
          'Silver added: $125-60=65$ g.',
        ),
      ],
      H(
        T(
          'Masalani oxiridan boshlab, orqaga qarab yeching.',
          'Решайте задачу с конца.',
          'Work backwards from the end.',
        ),
        T(
          'Qotishmadan qism ajratib olinganda oltin ham, kumush ham bir xil ulushda kamayadi.',
          'Когда от сплава отделяют часть, золото и серебро уменьшаются в одной и той же доле.',
          'When a part of the alloy is removed, gold and silver decrease in the same proportion.',
        ),
        T(
          "To'liq qotishmada $90$ g oltin va $125$ g kumush bo'lgan; dastlabki kumush oltinning $\\frac{2}{3}$ qismi.",
          'В целом сплаве было $90$ г золота и $125$ г серебра; вначале серебро составляло $\\frac{2}{3}$ от золота.',
          'The whole alloy had $90$ g of gold and $125$ g of silver; the original silver was $\\frac{2}{3}$ of the gold.',
        ),
      ),
      'solve([Eq(Rational(4,5)*3*k + 78, 150), Eq(Rational(4,5)*(2*k + x), 100)], [k, x])[x]',
    ),
  ),
  past(
    6,
    'att-word-problems',
    3,
    mcn(
      T(
        'Birinchi ishchi bir soatda ikkinchisidan $4$ ta kam detal yasaydi. Ikkinchi ishchi $120$ ta detalga birinchi ishchi $128$ ta detalga sarflaganidan $2$ soat kam vaqt sarflaydi. Ikkinchi ishchi bir soatda nechta detal yasaydi?',
        'Первый рабочий делает за час на $4$ детали меньше второго. На $120$ деталей второй тратит на $2$ часа меньше, чем первый на $128$ деталей. Сколько деталей в час делает второй рабочий?',
        'The first worker makes $4$ fewer parts per hour than the second. The second needs $2$ hours less for $120$ parts than the first needs for $128$ parts. How many parts per hour does the second worker make?',
      ),
      20,
      [16, 24, 12],
      [
        T(
          'Ikkinchi ishchi soatiga $x$ ta, birinchisi $x-4$ ta detal yasasin ($x>4$).',
          'Пусть второй рабочий делает $x$ деталей в час, первый $x-4$ ($x>4$).',
          'Let the second worker make $x$ parts per hour and the first $x-4$ ($x>4$).',
        ),
        T(
          'Vaqtlar farqi: $\\frac{128}{x-4}-\\frac{120}{x}=2$.',
          'Разность времён: $\\frac{128}{x-4}-\\frac{120}{x}=2$.',
          'The difference of the times is $\\frac{128}{x-4}-\\frac{120}{x}=2$.',
        ),
        S('$128x-120(x-4)=2x(x-4)\\Rightarrow x^2-8x-240=0$'),
        T(
          '$x_1=20$, $x_2=-12$ (yaramaydi). Tekshirish: $\\frac{128}{16}-\\frac{120}{20}=8-6=2$. Javob: $20$.',
          '$x_1=20$, $x_2=-12$ (не подходит). Проверка: $\\frac{128}{16}-\\frac{120}{20}=8-6=2$. Ответ: $20$.',
          '$x_1=20$, $x_2=-12$ (rejected). Check: $\\frac{128}{16}-\\frac{120}{20}=8-6=2$. Answer: $20$.',
        ),
      ],
      H(
        T(
          "So'ralgan unumdorlikni $x$ deb, ikkala ishchining vaqtini yozing.",
          'Обозначьте искомую производительность через $x$ и выразите время обоих рабочих.',
          'Let the required rate be $x$ and write the time of each worker.',
        ),
        T(
          'Vaqt = ish : unumdorlik. Katta vaqtdan kichigini ayiring.',
          'Время = работа : производительность. Из большего времени вычтите меньшее.',
          'Time = work : rate. Subtract the smaller time from the larger one.',
        ),
        S('$x^2-8x-240=0$'),
      ),
      'max(solve(Eq(128/(x - 4) - 120/x, 2), x))',
    ),
  ),
  past(
    7,
    'att-word-problems',
    3,
    mcn(
      T(
        "Birinchi quvur minutiga ikkinchisidan $5$ litr kam suv o'tkazadi. Ikkinchi quvur $375$ litrli idishni birinchi quvur $500$ litrli idishni to'ldirganidan $10$ minut tez to'ldiradi. Ikkinchi quvur minutiga necha litr suv o'tkazadi?",
        'Первая труба пропускает в минуту на $5$ литров меньше второй. Вторая труба наполняет бак в $375$ литров на $10$ минут быстрее, чем первая бак в $500$ литров. Сколько литров в минуту пропускает вторая труба?',
        'The first pipe lets through $5$ litres per minute less than the second. The second pipe fills a $375$-litre tank $10$ minutes faster than the first fills a $500$-litre tank. How many litres per minute does the second pipe let through?',
      ),
      25,
      [15, 20, 30],
      [
        T(
          "Ikkinchi quvur minutiga $x$ litr, birinchisi $x-5$ litr o'tkazsin ($x>5$).",
          'Пусть вторая труба пропускает $x$ литров в минуту, первая $x-5$ ($x>5$).',
          'Let the second pipe pass $x$ litres per minute and the first $x-5$ ($x>5$).',
        ),
        S('$\\frac{500}{x-5}-\\frac{375}{x}=10$'),
        S('$500x-375(x-5)=10x(x-5)\\Rightarrow 2x^2-35x-375=0$'),
        S('$D=35^2+4\\cdot 2\\cdot 375=4225=65^2,\\quad x=\\frac{35+65}{4}=25$'),
        T(
          'Ikkinchi ildiz $-7{,}5$ manfiy, yaramaydi. Tekshirish: $\\frac{500}{20}-\\frac{375}{25}=25-15=10$.',
          'Второй корень $-7{,}5$ отрицателен и не подходит. Проверка: $\\frac{500}{20}-\\frac{375}{25}=25-15=10$.',
          'The other root $-7.5$ is negative and is rejected. Check: $\\frac{500}{20}-\\frac{375}{25}=25-15=10$.',
        ),
      ],
      H(
        T(
          "Ikkinchi quvurning tezligini $x$ deb belgilang va to'ldirish vaqtlarini yozing.",
          'Обозначьте скорость второй трубы через $x$ и запишите время наполнения.',
          'Let the rate of the second pipe be $x$ and write both filling times.',
        ),
        T(
          'Vaqt = hajm : tezlik; vaqtlar farqi $10$ minut.',
          'Время = объём : скорость; разность времён $10$ минут.',
          'Time = volume : rate; the times differ by $10$ minutes.',
        ),
        S('$2x^2-35x-375=0$'),
      ),
      'max(solve(Eq(500/(x - 5) - 375/x, 10), x))',
    ),
  ),
  past(
    8,
    'att-word-problems',
    4,
    mcn(
      T(
        "Oralig'i $12$ km bo'lgan $A$ va $B$ punktlardan velosipedchi va piyoda bir vaqtda bir-biriga qarab yo'lga chiqdi, ular $20$ minutdan keyin uchrashdi. Velosipedchi $A$ dan, piyoda $B$ dan chiqqan. Velosipedchi $B$ ga yetib borganidan $1$ soat $36$ minut o'tgach piyoda $A$ ga yetib keldi. Piyodaning tezligi necha km/soat?",
        'Из пунктов $A$ и $B$, расстояние между которыми $12$ км, одновременно навстречу друг другу отправились велосипедист (из $A$) и пешеход (из $B$); они встретились через $20$ минут. Пешеход пришёл в $A$ на $1$ час $36$ минут позже, чем велосипедист приехал в $B$. Найдите скорость пешехода в км/ч.',
        'A cyclist from $A$ and a walker from $B$ start at the same time towards each other; the distance $AB$ is $12$ km and they meet after $20$ minutes. The walker reaches $A$ $1$ hour $36$ minutes after the cyclist reaches $B$. Find the speed of the walker in km/h.',
      ),
      6,
      [4, 5, 8],
      [
        T(
          'Tezliklar piyodaniki $u$, velosipedchiniki $v$ km/soat. $20$ minut $=\\frac{1}{3}$ soat: $\\frac{u+v}{3}=12$, demak $v=36-u$.',
          'Пусть скорость пешехода $u$, велосипедиста $v$ км/ч. $20$ минут $=\\frac{1}{3}$ часа: $\\frac{u+v}{3}=12$, откуда $v=36-u$.',
          'Let the speeds be $u$ (walker) and $v$ (cyclist) km/h. $20$ minutes is $\\frac{1}{3}$ h: $\\frac{u+v}{3}=12$, so $v=36-u$.',
        ),
        T(
          "Butun yo'l uchun: $\\frac{12}{u}-\\frac{12}{v}=1{,}6$ (chunki $1$ soat $36$ minut $=1{,}6$ soat).",
          'На весь путь: $\\frac{12}{u}-\\frac{12}{v}=1{,}6$ (так как $1$ ч $36$ мин $=1{,}6$ ч).',
          'For the whole way: $\\frac{12}{u}-\\frac{12}{v}=1.6$ (since $1$ h $36$ min $=1.6$ h).',
        ),
        T(
          '$12(36-2u)=1{,}6\\cdot u(36-u)\\Rightarrow u^2-51u+270=0$',
          '$12(36-2u)=1{,}6\\cdot u(36-u)\\Rightarrow u^2-51u+270=0$',
          '$12(36-2u)=1.6\\cdot u(36-u)\\Rightarrow u^2-51u+270=0$',
        ),
        T(
          "$u=6$ yoki $u=45$. $u<36$ bo'lishi kerak, demak $u=6$, $v=30$. Tekshirish: $\\frac{12}{6}-\\frac{12}{30}=2-0{,}4=1{,}6$.",
          '$u=6$ или $u=45$. Так как $u<36$, то $u=6$, $v=30$. Проверка: $\\frac{12}{6}-\\frac{12}{30}=2-0{,}4=1{,}6$.',
          '$u=6$ or $u=45$. Since $u<36$, we get $u=6$, $v=30$. Check: $\\frac{12}{6}-\\frac{12}{30}=2-0.4=1.6$.',
        ),
      ],
      H(
        T(
          "Uchrashuvgacha ikkalasi birga butun $AB$ masofani bosib o'tgan.",
          'До встречи они вместе прошли всё расстояние $AB$.',
          'Up to the meeting they covered the whole distance $AB$ together.',
        ),
        T(
          "Tezliklar yig'indisini toping, keyin butun yo'lga ketgan vaqtlar farqini yozing.",
          'Найдите сумму скоростей, затем запишите разность времён на весь путь.',
          'Find the sum of the speeds, then write the difference of the times for the whole way.',
        ),
        T(
          '$\\frac{12}{u}-\\frac{12}{36-u}=1{,}6$',
          '$\\frac{12}{u}-\\frac{12}{36-u}=1{,}6$',
          '$\\frac{12}{u}-\\frac{12}{36-u}=1.6$',
        ),
      ),
      '[s for s in solve(Eq(12/x - 12/(36 - x), Rational(8,5)), x) if s < 36][0]',
    ),
  ),
  past(
    9,
    'att-progressions',
    4,
    mcn(
      T(
        "O'suvchi geometrik progressiyada $b_1+b_2+b_3=26$ va $b_1^2+b_2^2+b_3^2=364$. Dastlabki beshta had yig'indisi $S_5$ ni toping.",
        'В возрастающей геометрической прогрессии $b_1+b_2+b_3=26$ и $b_1^2+b_2^2+b_3^2=364$. Найдите сумму первых пяти членов $S_5$.',
        'In an increasing geometric progression $b_1+b_2+b_3=26$ and $b_1^2+b_2^2+b_3^2=364$. Find the sum $S_5$ of the first five terms.',
      ),
      242,
      [121, 364, 728],
      [
        S('$b_1(1+q+q^2)=26,\\quad b_1^2(1+q^2+q^4)=364$'),
        T(
          "$1+q^2+q^4=(1+q+q^2)(1-q+q^2)$. Ikkinchi tenglikni birinchisiga bo'lamiz: $b_1(1-q+q^2)=14$.",
          '$1+q^2+q^4=(1+q+q^2)(1-q+q^2)$. Делим второе равенство на первое: $b_1(1-q+q^2)=14$.',
          '$1+q^2+q^4=(1+q+q^2)(1-q+q^2)$. Dividing the second equality by the first gives $b_1(1-q+q^2)=14$.',
        ),
        S('$\\frac{1+q+q^2}{1-q+q^2}=\\frac{26}{14}=\\frac{13}{7}\\Rightarrow 3q^2-10q+3=0$'),
        T(
          "$q=3$ yoki $q=\\frac{1}{3}$. Progressiya o'suvchi, demak $q=3$, $b_1=\\frac{26}{13}=2$.",
          '$q=3$ или $q=\\frac{1}{3}$. Прогрессия возрастает, значит $q=3$, $b_1=\\frac{26}{13}=2$.',
          '$q=3$ or $q=\\frac{1}{3}$. The progression increases, so $q=3$ and $b_1=\\frac{26}{13}=2$.',
        ),
        S('$S_5=\\frac{2(3^5-1)}{3-1}=243-1=242$'),
      ],
      H(
        T(
          'Ikkala shartni $b_1$ va $q$ orqali yozing.',
          'Запишите оба условия через $b_1$ и $q$.',
          'Write both conditions in terms of $b_1$ and $q$.',
        ),
        T(
          "$1+q^2+q^4$ ni ko'paytuvchilarga ajrating va tengliklarni bir-biriga bo'ling.",
          'Разложите $1+q^2+q^4$ на множители и разделите равенства.',
          'Factor $1+q^2+q^4$ and divide the equalities.',
        ),
        T(
          '$q=3$, $b_1=2$; $S_5=\\frac{b_1(q^5-1)}{q-1}$.',
          '$q=3$, $b_1=2$; $S_5=\\frac{b_1(q^5-1)}{q-1}$.',
          '$q=3$, $b_1=2$; $S_5=\\frac{b_1(q^5-1)}{q-1}$.',
        ),
      ),
      '(lambda m: 26*(1 + m + m**2 + m**3 + m**4)/(1 + m + m**2))(max(solve(Eq(676*(1 - q + q**2), 364*(1 + q + q**2)), q)))',
    ),
  ),
  past(
    10,
    'att-equations',
    3,
    mcn(
      T(
        '$\\begin{cases}x^3-y^3=316\\\\x^2+xy+y^2=79\\end{cases}$ sistemadan $|x+y|$ ni toping.',
        'Из системы $\\begin{cases}x^3-y^3=316\\\\x^2+xy+y^2=79\\end{cases}$ найдите $|x+y|$.',
        'Find $|x+y|$ from the system $\\begin{cases}x^3-y^3=316\\\\x^2+xy+y^2=79\\end{cases}$.',
      ),
      10,
      [4, 6, 8],
      [
        T(
          'Kublar ayirmasi: $x^3-y^3=(x-y)(x^2+xy+y^2)$, demak $(x-y)\\cdot 79=316$, $x-y=4$.',
          'Разность кубов: $x^3-y^3=(x-y)(x^2+xy+y^2)$, значит $(x-y)\\cdot 79=316$, $x-y=4$.',
          'Difference of cubes: $x^3-y^3=(x-y)(x^2+xy+y^2)$, so $(x-y)\\cdot 79=316$ and $x-y=4$.',
        ),
        S('$x^2+xy+y^2=(x-y)^2+3xy\\Rightarrow 16+3xy=79\\Rightarrow xy=21$'),
        S('$(x+y)^2=(x-y)^2+4xy=16+84=100$'),
        T(
          '$|x+y|=10$. Masalan, $x=7$, $y=3$: $343-27=316$, $49+21+9=79$.',
          '$|x+y|=10$. Например, $x=7$, $y=3$: $343-27=316$, $49+21+9=79$.',
          '$|x+y|=10$. For example $x=7$, $y=3$: $343-27=316$ and $49+21+9=79$.',
        ),
      ],
      H(
        T(
          "Birinchi tenglamaning chap tomonini ko'paytuvchilarga ajrating.",
          'Разложите левую часть первого уравнения на множители.',
          'Factor the left-hand side of the first equation.',
        ),
        T(
          "$x-y$ ma'lum bo'lgach, $xy$ ni ikkinchi tenglamadan toping.",
          'Когда известно $x-y$, найдите $xy$ из второго уравнения.',
          'Once $x-y$ is known, find $xy$ from the second equation.',
        ),
        S('$(x+y)^2=(x-y)^2+4xy$'),
      ),
      `max([Abs(a + b) for a in ${pyRange(-9, 9)} for b in ${pyRange(-9, 9)} if a**3 - b**3 == 316 and a*a + a*b + b*b == 79])`,
    ),
  ),
  past(
    11,
    'att-trigonometry',
    4,
    mcn(
      T(
        '$4\\sin 3x\\sin x-2\\cos 2x+1=0$ tenglama $[-\\pi;\\pi]$ kesmada nechta ildizga ega?',
        'Сколько корней имеет уравнение $4\\sin 3x\\sin x-2\\cos 2x+1=0$ на отрезке $[-\\pi;\\pi]$?',
        'How many roots does the equation $4\\sin 3x\\sin x-2\\cos 2x+1=0$ have on the interval $[-\\pi,\\pi]$?',
      ),
      8,
      [4, 6, 10],
      [
        S('$2\\sin 3x\\sin x=\\cos 2x-\\cos 4x$'),
        T(
          "Tenglama: $2\\cos 2x-2\\cos 4x-2\\cos 2x+1=0$, ya'ni $\\cos 4x=\\frac{1}{2}$.",
          'Уравнение: $2\\cos 2x-2\\cos 4x-2\\cos 2x+1=0$, то есть $\\cos 4x=\\frac{1}{2}$.',
          'The equation becomes $2\\cos 2x-2\\cos 4x-2\\cos 2x+1=0$, that is $\\cos 4x=\\frac{1}{2}$.',
        ),
        T(
          '$x=\\pm\\frac{\\pi}{12}+\\frac{\\pi k}{2}$, $k$ — butun son.',
          '$x=\\pm\\frac{\\pi}{12}+\\frac{\\pi k}{2}$, $k$ — целое число.',
          '$x=\\pm\\frac{\\pi}{12}+\\frac{\\pi k}{2}$, where $k$ is an integer.',
        ),
        T(
          '$\\cos 4x$ ning davri $\\frac{\\pi}{2}$; $[-\\pi;\\pi]$ da $4$ ta davr bor, har birida $2$ ta ildiz. Chegaralarda $\\cos(\\pm 4\\pi)=1$, ular ildiz emas. Jami $4\\cdot 2=8$.',
          'Период $\\cos 4x$ равен $\\frac{\\pi}{2}$; на $[-\\pi;\\pi]$ помещается $4$ периода, в каждом $2$ корня. На концах $\\cos(\\pm 4\\pi)=1$, они не корни. Всего $4\\cdot 2=8$.',
          'The period of $\\cos 4x$ is $\\frac{\\pi}{2}$; $[-\\pi,\\pi]$ holds $4$ periods with $2$ roots each. At the ends $\\cos(\\pm 4\\pi)=1$, so they are not roots. In total $4\\cdot 2=8$.',
        ),
      ],
      H(
        T(
          "Sinuslar ko'paytmasini kosinuslar ayirmasiga aylantiring.",
          'Преобразуйте произведение синусов в разность косинусов.',
          'Turn the product of sines into a difference of cosines.',
        ),
        T(
          "Hosil bo'lgan sodda tenglamaning davrini aniqlang va kesmada nechta davr borligini sanang.",
          'Определите период полученного простого уравнения и сосчитайте периоды на отрезке.',
          'Find the period of the simple equation you get and count the periods on the interval.',
        ),
        S('$\\cos 4x=\\frac{1}{2}$'),
      ),
      `[simplify(4*sin(k*pi/4)*sin(k*pi/12) - 2*cos(k*pi/6) + 1) for k in ${pyRange(-12, 12)}].count(0)`,
    ),
  ),
  past(
    12,
    'att-equations',
    4,
    mcn(
      T(
        "$\\frac{24\\cdot 3^{x-1}+8}{9^x-3\\cdot 3^{x-1}-2}\\ge 1$ tengsizlikning butun yechimlari yig'indisini toping.",
        'Найдите сумму целых решений неравенства $\\frac{24\\cdot 3^{x-1}+8}{9^x-3\\cdot 3^{x-1}-2}\\ge 1$.',
        'Find the sum of the integer solutions of $\\frac{24\\cdot 3^{x-1}+8}{9^x-3\\cdot 3^{x-1}-2}\\ge 1$.',
      ),
      3,
      [1, 2, 6],
      [
        T(
          '$3^x=t$ ($t>0$) deb olamiz: surat $8t+8=8(t+1)$, maxraj $t^2-t-2=(t-2)(t+1)$.',
          'Пусть $3^x=t$ ($t>0$): числитель $8t+8=8(t+1)$, знаменатель $t^2-t-2=(t-2)(t+1)$.',
          'Let $3^x=t$ ($t>0$): the numerator is $8t+8=8(t+1)$, the denominator $t^2-t-2=(t-2)(t+1)$.',
        ),
        T(
          "$t+1>0$ bo'lgani uchun qisqartiramiz: $\\frac{8}{t-2}\\ge 1$, ya'ni $\\frac{10-t}{t-2}\\ge 0$.",
          'Так как $t+1>0$, сокращаем: $\\frac{8}{t-2}\\ge 1$, то есть $\\frac{10-t}{t-2}\\ge 0$.',
          'Since $t+1>0$, we cancel it: $\\frac{8}{t-2}\\ge 1$, that is $\\frac{10-t}{t-2}\\ge 0$.',
        ),
        S('$2<t\\le 10\\Rightarrow 2<3^x\\le 10$'),
        T(
          "$3^0=1$ va $3^3=27$ mos emas, $3^1=3$ va $3^2=9$ mos. Butun yechimlar $1$ va $2$, yig'indisi $3$.",
          '$3^0=1$ и $3^3=27$ не подходят, $3^1=3$ и $3^2=9$ подходят. Целые решения $1$ и $2$, их сумма $3$.',
          '$3^0=1$ and $3^3=27$ do not fit, $3^1=3$ and $3^2=9$ do. The integer solutions are $1$ and $2$; their sum is $3$.',
        ),
      ],
      H(
        T(
          '$3^x$ ni yangi harf bilan belgilang.',
          'Введите новую переменную вместо $3^x$.',
          'Introduce a new variable for $3^x$.',
        ),
        T(
          "Surat va maxrajni ko'paytuvchilarga ajrating, umumiy musbat ko'paytuvchini qisqartiring.",
          'Разложите числитель и знаменатель на множители и сократите общий положительный множитель.',
          'Factor the numerator and denominator and cancel the common positive factor.',
        ),
        S('$2<3^x\\le 10$'),
      ),
      sumL(
        `[n for n in ${pyRange(-4, 5)} if (8*Integer(3)**n + 8)/(Integer(9)**n - Integer(3)**n - 2) >= 1]`,
      ),
    ),
  ),
  past(
    13,
    'att-binomial',
    4,
    mcn(
      T(
        '$m$ va $n$ natural sonlar. $\\left(x+\\frac{6}{x^m}\\right)^n$ yoyilmasining ozod hadi $84$ ga teng. $m+n$ ni toping.',
        '$m$ и $n$ — натуральные числа. Свободный член разложения $\\left(x+\\frac{6}{x^m}\\right)^n$ равен $84$. Найдите $m+n$.',
        'Let $m$ and $n$ be natural numbers. The constant term of the expansion of $\\left(x+\\frac{6}{x^m}\\right)^n$ is $84$. Find $m+n$.',
      ),
      27,
      [15, 20, 28],
      [
        S('$T_{k+1}=C_n^k x^{n-k}\\cdot\\frac{6^k}{x^{mk}}=C_n^k\\cdot 6^k\\cdot x^{n-k-mk}$'),
        T(
          'Ozod hadda $n-k=mk$, koeffitsiyent esa $C_n^k\\cdot 6^k=84$.',
          'Для свободного члена $n-k=mk$, а коэффициент $C_n^k\\cdot 6^k=84$.',
          'For the constant term $n-k=mk$, and the coefficient is $C_n^k\\cdot 6^k=84$.',
        ),
        T(
          "$84=6\\cdot 14$ soni $36$ ga bo'linmaydi, $k=0$ da esa koeffitsiyent $1$. Demak $k=1$ va $6n=84$, $n=14$.",
          '$84=6\\cdot 14$ не делится на $36$, а при $k=0$ коэффициент равен $1$. Значит $k=1$, $6n=84$, $n=14$.',
          '$84=6\\cdot 14$ is not divisible by $36$, and $k=0$ gives the coefficient $1$. Hence $k=1$, $6n=84$, $n=14$.',
        ),
        S('$m=n-1=13,\\quad m+n=13+14=27$'),
      ],
      H(
        T(
          'Yoyilmaning umumiy hadini yozing va $x$ ning darajasini toping.',
          'Запишите общий член разложения и найдите степень $x$.',
          'Write the general term and find the power of $x$.',
        ),
        T(
          "$84$ soni $6$ ning qaysi eng katta darajasiga bo'linadi?",
          'На какую наибольшую степень числа $6$ делится $84$?',
          'What is the greatest power of $6$ that divides $84$?',
        ),
        S('$k=1:\\ 6n=84,\\ n-1=m$'),
      ),
      '[n + (n - k)/Integer(k) for n in [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16] for k in [1, 2] if (6*n if k == 1 else 18*n*(n - 1)) == 84][0]',
    ),
  ),
  past(
    14,
    'att-parameters',
    3,
    mcn(
      T(
        "$|x+2|=5-|x-a|$ tenglama kamida bitta haqiqiy yechimga ega. $a$ ning barcha butun qiymatlari yig'indisini toping.",
        'Уравнение $|x+2|=5-|x-a|$ имеет хотя бы одно действительное решение. Найдите сумму всех целых значений $a$.',
        'The equation $|x+2|=5-|x-a|$ has at least one real solution. Find the sum of all integer values of $a$.',
      ),
      -22,
      [-18, -15, -28],
      [
        T(
          "Tenglama: $|x+2|+|x-a|=5$. Chap tomon son o'qida $x$ dan $-2$ gacha va $a$ gacha masofalar yig'indisi.",
          'Уравнение: $|x+2|+|x-a|=5$. Слева — сумма расстояний на числовой оси от $x$ до $-2$ и до $a$.',
          'The equation is $|x+2|+|x-a|=5$. The left side is the sum of the distances from $x$ to $-2$ and to $a$ on the number line.',
        ),
        T(
          "Bu yig'indining eng kichik qiymati $|a+2|$ ($x$ nuqta $-2$ va $a$ orasida), eng katta qiymati yo'q.",
          'Наименьшее значение этой суммы равно $|a+2|$ (когда $x$ между $-2$ и $a$), наибольшего нет.',
          'The least value of this sum is $|a+2|$ (when $x$ is between $-2$ and $a$); there is no greatest value.',
        ),
        T(
          "Yechim bo'lishi uchun $|a+2|\\le 5$, ya'ni $-7\\le a\\le 3$.",
          'Решение есть, когда $|a+2|\\le 5$, то есть $-7\\le a\\le 3$.',
          'A solution exists when $|a+2|\\le 5$, that is $-7\\le a\\le 3$.',
        ),
        S('$-7-6-5-4-3-2-1+0+1+2+3=-22$'),
      ],
      H(
        T(
          "Modullarni bir tomonga yig'ing va ularni masofa deb tushuning.",
          'Соберите модули в одной части и понимайте их как расстояния.',
          'Collect the absolute values on one side and read them as distances.',
        ),
        T(
          "$|x+2|+|x-a|$ yig'indining eng kichik qiymati qanday?",
          'Каково наименьшее значение суммы $|x+2|+|x-a|$?',
          'What is the least value of $|x+2|+|x-a|$?',
        ),
        S('$|a+2|\\le 5$'),
      ),
      sumL(
        `[a for a in ${pyRange(-10, 10)} if min([Abs(x + 2) + Abs(x - a) for x in ${pyRange(-10, 10)}]) <= 5]`,
      ),
    ),
  ),
  past(
    15,
    'att-equations',
    4,
    mcn(
      T(
        "$\\sqrt{x^4-22x^2+121}<9-x$ tengsizlikning butun yechimlari yig'indisini toping.",
        'Найдите сумму целых решений неравенства $\\sqrt{x^4-22x^2+121}<9-x$.',
        'Find the sum of the integer solutions of $\\sqrt{x^4-22x^2+121}<9-x$.',
      ),
      -6,
      [-9, -5, -3],
      [
        T(
          "Ildiz ostida to'la kvadrat: $x^4-22x^2+121=(x^2-11)^2$, demak $|x^2-11|<9-x$.",
          'Под корнем полный квадрат: $x^4-22x^2+121=(x^2-11)^2$, значит $|x^2-11|<9-x$.',
          'Under the root is a perfect square: $x^4-22x^2+121=(x^2-11)^2$, so $|x^2-11|<9-x$.',
        ),
        T(
          'Bu $\\begin{cases}x^2-11<9-x\\\\x^2-11>x-9\\end{cases}$ sistemaga teng kuchli.',
          'Это равносильно системе $\\begin{cases}x^2-11<9-x\\\\x^2-11>x-9\\end{cases}$.',
          'This is equivalent to the system $\\begin{cases}x^2-11<9-x\\\\x^2-11>x-9\\end{cases}$.',
        ),
        T(
          'Birinchisi: $x^2+x-20<0$, $-5<x<4$. Ikkinchisi: $x^2-x-2>0$, $x<-1$ yoki $x>2$.',
          'Первое: $x^2+x-20<0$, $-5<x<4$. Второе: $x^2-x-2>0$, $x<-1$ или $x>2$.',
          'First: $x^2+x-20<0$, so $-5<x<4$. Second: $x^2-x-2>0$, so $x<-1$ or $x>2$.',
        ),
        T(
          "Yechim: $-5<x<-1$ yoki $2<x<4$. Butun sonlar $-4,-3,-2,3$, yig'indisi $-6$.",
          'Решение: $-5<x<-1$ или $2<x<4$. Целые числа $-4,-3,-2,3$, их сумма $-6$.',
          'The solution is $-5<x<-1$ or $2<x<4$. The integers are $-4,-3,-2,3$ and their sum is $-6$.',
        ),
      ],
      H(
        T(
          "Ildiz ostidagi ifoda to'la kvadrat emasmi?",
          'Не является ли подкоренное выражение полным квадратом?',
          'Is the expression under the root a perfect square?',
        ),
        T(
          '$\\sqrt{A^2}=|A|$; $|A|<B$ esa $-B<A<B$ degani.',
          '$\\sqrt{A^2}=|A|$, а $|A|<B$ означает $-B<A<B$.',
          '$\\sqrt{A^2}=|A|$, and $|A|<B$ means $-B<A<B$.',
        ),
        T(
          '$x^2+x-20<0$ va $x^2-x-2>0$ ni birga yeching.',
          'Решите вместе $x^2+x-20<0$ и $x^2-x-2>0$.',
          'Solve $x^2+x-20<0$ together with $x^2-x-2>0$.',
        ),
      ),
      sumL(`[n for n in ${pyRange(-9, 9)} if sqrt(n**4 - 22*n**2 + 121) < 9 - n]`),
    ),
  ),
  past(
    16,
    'att-combinatorics',
    4,
    mcn(
      T(
        "Rasmda ko'chalar to'ri tasvirlangan. $B$ chorraha va $CD$ ko'cha bo'lagi yopiq. $A$ dan $K$ ga eng qisqa yo'l bilan necha xil usulda borish mumkin?",
        'На рисунке изображена сетка улиц. Перекрёсток $B$ и участок $CD$ закрыты. Сколькими способами можно пройти из $A$ в $K$ кратчайшим путём?',
        'The picture shows a street grid. The crossing $B$ and the segment $CD$ are closed. In how many ways can one go from $A$ to $K$ by a shortest path?',
      ),
      105,
      [87, 99, 120],
      [
        T(
          "Eng qisqa yo'lda $5$ marta o'ngga va $5$ marta yuqoriga yuriladi: jami $C_{10}^5=252$ ta yo'l.",
          'Кратчайший путь состоит из $5$ шагов вправо и $5$ вверх: всего $C_{10}^5=252$ пути.',
          'A shortest path has $5$ steps right and $5$ steps up: $C_{10}^5=252$ paths in total.',
        ),
        T(
          "$B$ orqali o'tadiganlar ($B$ — $2$ o'ngga, $2$ yuqoriga): $C_4^2\\cdot C_6^3=6\\cdot 20=120$.",
          'Через $B$ ($2$ вправо, $2$ вверх): $C_4^2\\cdot C_6^3=6\\cdot 20=120$.',
          'Through $B$ ($2$ right, $2$ up): $C_4^2\\cdot C_6^3=6\\cdot 20=120$.',
        ),
        T(
          "$CD$ orqali ($C$ — $2$ o'ngga, $4$ yuqoriga; $D$ dan $K$ gacha $2$ o'ngga, $1$ yuqoriga): $C_6^2\\cdot C_3^1=15\\cdot 3=45$.",
          'Через $CD$ ($C$ — $2$ вправо, $4$ вверх; от $D$ до $K$ $2$ вправо, $1$ вверх): $C_6^2\\cdot C_3^1=15\\cdot 3=45$.',
          'Through $CD$ ($C$ is $2$ right, $4$ up; from $D$ to $K$ $2$ right, $1$ up): $C_6^2\\cdot C_3^1=15\\cdot 3=45$.',
        ),
        T(
          "Ham $B$, ham $CD$ orqali: $B$ dan $C$ ga faqat bitta yo'l, demak $6\\cdot 1\\cdot 3=18$.",
          'И через $B$, и через $CD$: от $B$ до $C$ один путь, значит $6\\cdot 1\\cdot 3=18$.',
          'Through both $B$ and $CD$: only one path from $B$ to $C$, so $6\\cdot 1\\cdot 3=18$.',
        ),
        S('$252-(120+45-18)=252-147=105$'),
      ],
      H(
        T(
          "Avval barcha eng qisqa yo'llarni sanang, keyin taqiqlanganlarini ayiring.",
          'Сначала сосчитайте все кратчайшие пути, затем вычтите запрещённые.',
          'Count all the shortest paths first, then subtract the forbidden ones.',
        ),
        T(
          "Taqiqlangan ikki turni qo'shganda ikkalasidan ham o'tadigan yo'llar ikki marta sanaladi.",
          'При сложении двух запрещённых видов пути, проходящие через оба места, считаются дважды.',
          'When you add the two forbidden kinds, paths through both places are counted twice.',
        ),
        S('$C_{10}^5-(C_4^2C_6^3+C_6^2C_3^1-C_4^2C_3^1)$'),
      ),
      '(lambda g: g(g, 5, 5))(lambda g, x, y: 0 if x < 0 or y < 0 or (x, y) == (2, 2) else 1 if x + y == 0 else (0 if (x, y) == (3, 4) else g(g, x - 1, y)) + g(g, x, y - 1))',
    ),
    {
      figure: fig(
        "5×5 katakli to'r: A chap pastda, K o'ng yuqorida, B nuqta A dan 2 o'ngga va 2 yuqoriga, yopiq CD bo'lak 4-qatorda",
        'Сетка 5×5: A внизу слева, K вверху справа, точка B на 2 вправо и 2 вверх от A, закрытый участок CD на 4-й линии',
        'A 5×5 grid: A at the lower left, K at the upper right, B is 2 right and 2 up from A, the closed segment CD is on line 4',
        [
          ...grid(5, 5),
          sg([2, 4], [3, 4], { bold: true }),
          dot(0, 0),
          dot(5, 5),
          dot(2, 2),
          dot(2, 4),
          dot(3, 4),
          tx(0, 0, 'A', 'sw'),
          tx(5, 5, 'K', 'ne'),
          tx(2, 2, 'B', 'sw'),
          tx(2, 4, 'C', 'nw'),
          tx(3, 4, 'D', 'ne'),
        ],
        240,
      ),
    },
  ),
  past(
    17,
    'att-probability',
    3,
    mcf(
      T(
        "Rasmdagi ko'chalar to'rida $A$ dan $D$ ga eng qisqa yo'llardan biri tasodifiy tanlanadi (hammasi teng ehtimolli). Yo'l $BC$ bo'lakdan o'tish ehtimolini toping.",
        'В сетке улиц на рисунке случайно выбирают один из кратчайших путей из $A$ в $D$ (все пути равновероятны). Найдите вероятность того, что путь проходит по участку $BC$.',
        'In the street grid one of the shortest paths from $A$ to $D$ is chosen at random (all are equally likely). Find the probability that the path passes along the segment $BC$.',
      ),
      [9, 35],
      [
        [6, 35],
        [3, 14],
        [12, 35],
      ],
      [
        T(
          "Hamma eng qisqa yo'llar: $4$ qadam o'ngga, $4$ qadam yuqoriga, $C_8^4=70$ ta.",
          'Всех кратчайших путей ($4$ шага вправо и $4$ вверх): $C_8^4=70$.',
          'All shortest paths ($4$ steps right, $4$ up): $C_8^4=70$.',
        ),
        T(
          "$A$ dan $B$ ga ($2$ o'ngga, $2$ yuqoriga): $C_4^2=6$ ta yo'l.",
          'Из $A$ в $B$ ($2$ вправо, $2$ вверх): $C_4^2=6$ путей.',
          'From $A$ to $B$ ($2$ right, $2$ up): $C_4^2=6$ paths.',
        ),
        T(
          "$C$ dan $D$ ga ($1$ o'ngga, $2$ yuqoriga): $C_3^1=3$ ta yo'l.",
          'Из $C$ в $D$ ($1$ вправо, $2$ вверх): $C_3^1=3$ пути.',
          'From $C$ to $D$ ($1$ right, $2$ up): $C_3^1=3$ paths.',
        ),
        S('$P=\\frac{6\\cdot 3}{70}=\\frac{18}{70}=\\frac{9}{35}$'),
      ],
      H(
        T(
          "Ehtimollik = qulay yo'llar soni : barcha yo'llar soni.",
          'Вероятность = число подходящих путей : число всех путей.',
          'Probability = number of favourable paths : number of all paths.',
        ),
        T(
          "Qulay yo'l uch qismdan iborat: $A\\to B$, $B\\to C$, $C\\to D$.",
          'Подходящий путь состоит из трёх частей: $A\\to B$, $B\\to C$, $C\\to D$.',
          'A favourable path has three parts: $A\\to B$, $B\\to C$, $C\\to D$.',
        ),
        S('$P=\\frac{C_4^2\\cdot C_3^1}{C_8^4}$'),
      ),
      '1 - (lambda g: g(g, 4, 4))(lambda g, x, y: 0 if x < 0 or y < 0 else 1 if x + y == 0 else (0 if (x, y) == (3, 2) else g(g, x - 1, y)) + g(g, x, y - 1))/Integer(70)',
    ),
    {
      figure: fig(
        "4×4 katakli to'r: A chap pastda, D o'ng yuqorida, BC bo'lak o'rta gorizontal chiziqda, B markazda",
        'Сетка 4×4: A внизу слева, D вверху справа, участок BC на средней горизонтали, B в центре',
        'A 4×4 grid: A at the lower left, D at the upper right, segment BC on the middle horizontal line, B is the centre',
        [
          ...grid(4, 4),
          sg([2, 2], [3, 2], { bold: true }),
          dot(0, 0),
          dot(4, 4),
          dot(2, 2),
          dot(3, 2),
          tx(0, 0, 'A', 'sw'),
          tx(4, 4, 'D', 'ne'),
          tx(2, 2, 'B', 'sw'),
          tx(3, 2, 'C', 'se'),
        ],
        220,
      ),
    },
  ),
  past(
    18,
    'att-derivative',
    4,
    mcn(
      T(
        "$f(x)=\\begin{cases}2x+b,&x\\le a\\\\ax^2+3,&x>a\\end{cases}$ funksiya $x=a$ nuqtada differensiallanuvchi. $f'(b)$ ning mumkin bo'lgan barcha qiymatlari yig'indisini toping.",
        "Функция $f(x)=\\begin{cases}2x+b,&x\\le a\\\\ax^2+3,&x>a\\end{cases}$ дифференцируема в точке $x=a$. Найдите сумму всех возможных значений $f'(b)$.",
        "The function $f(x)=\\begin{cases}2x+b,&x\\le a\\\\ax^2+3,&x>a\\end{cases}$ is differentiable at $x=a$. Find the sum of all possible values of $f'(b)$.",
      ),
      -4,
      [4, -8, 12],
      [
        T(
          'Bir tomonli hosilalar teng: $2=2a\\cdot a$, demak $a=1$ yoki $a=-1$.',
          'Односторонние производные равны: $2=2a\\cdot a$, значит $a=1$ или $a=-1$.',
          'The one-sided derivatives are equal: $2=2a\\cdot a$, so $a=1$ or $a=-1$.',
        ),
        T(
          'Uzluksizlik: $2a+b=a\\cdot a^2+3$, demak $b=a^3-2a+3$.',
          'Непрерывность: $2a+b=a\\cdot a^2+3$, значит $b=a^3-2a+3$.',
          'Continuity: $2a+b=a\\cdot a^2+3$, so $b=a^3-2a+3$.',
        ),
        T(
          "$a=1$: $b=2$. $b>a$, shuning uchun $f'(b)=2ab=4$.",
          "$a=1$: $b=2$. Так как $b>a$, $f'(b)=2ab=4$.",
          "$a=1$: $b=2$. Since $b>a$, $f'(b)=2ab=4$.",
        ),
        T(
          "$a=-1$: $b=-1+2+3=4$. $b>a$, $f'(b)=2ab=-8$.",
          "$a=-1$: $b=-1+2+3=4$. Здесь тоже $b>a$, $f'(b)=2ab=-8$.",
          "$a=-1$: $b=-1+2+3=4$. Again $b>a$, $f'(b)=2ab=-8$.",
        ),
        S('$4-8=-4$'),
      ],
      H(
        T(
          "Differensiallanuvchi funksiya uzluksiz va chap hamda o'ng hosilalari teng.",
          'Дифференцируемая функция непрерывна, а левая и правая производные равны.',
          'A differentiable function is continuous and its left and right derivatives are equal.',
        ),
        T(
          '$a$ ning ikki qiymati chiqadi; har biri uchun $b$ ni toping.',
          'Для $a$ получаются два значения; для каждого найдите $b$.',
          'There are two values of $a$; find $b$ for each of them.',
        ),
        T(
          "Ikkala holda $b>a$, demak $f'(b)=2ab$.",
          "В обоих случаях $b>a$, значит $f'(b)=2ab$.",
          "In both cases $b>a$, so $f'(b)=2ab$.",
        ),
      ),
      sumL('[(lambda b: 2*a*b if b > a else 2)(a**3 - 2*a + 3) for a in solve(Eq(2*x*x, 2), x)]'),
    ),
  ),
  past(
    19,
    'att-derivative',
    4,
    mcn(
      T(
        "$250$ o'rinli zalda tadbir chiptasi $130$ ming so'm. Bu narxda oyiga $5$ ta tadbir o'tadi, har biriga $50$ kishi keladi. Narx har $10$ ming so'mga tushirilganda har bir tadbirga keluvchilar $10$ kishiga, oylik tadbirlar soni $1$ taga ortadi. Oylik tushum eng katta bo'lishi uchun har bir tadbirga necha kishi kelishi kerak?",
        'Билет на мероприятие в зале на $250$ мест стоит $130$ тысяч сумов. При такой цене в месяц проходит $5$ мероприятий по $50$ гостей. При каждом снижении цены на $10$ тысяч сумов число гостей на мероприятии растёт на $10$, а число мероприятий в месяц — на $1$. Сколько гостей должно быть на каждом мероприятии, чтобы месячная выручка была наибольшей?',
        'A ticket to an event in a hall with $250$ seats costs $130$ thousand soums. At this price there are $5$ events a month with $50$ guests each. Each price cut of $10$ thousand soums adds $10$ guests per event and $1$ event per month. How many guests per event give the greatest monthly revenue?',
      ),
      120,
      [100, 110, 130],
      [
        T(
          'Narx $k$ marta tushirilsin: narx $130-10k$, mehmonlar $50+10k$, tadbirlar $5+k$ ($0\\le k\\le 13$).',
          'Пусть цену снизили $k$ раз: цена $130-10k$, гостей $50+10k$, мероприятий $5+k$ ($0\\le k\\le 13$).',
          'Let the price be cut $k$ times: the price is $130-10k$, guests $50+10k$, events $5+k$ ($0\\le k\\le 13$).',
        ),
        S('$R(k)=(130-10k)(50+10k)(5+k)=100(13-k)(5+k)^2$'),
        S("$R'(k)=100(5+k)\\left(2(13-k)-(5+k)\\right)=100(5+k)(21-3k)$"),
        T(
          "$R'(k)=0$: $k=7$. $k<7$ da tushum o'sadi, $k>7$ da kamayadi, demak bu maksimum.",
          "$R'(k)=0$ при $k=7$. При $k<7$ выручка растёт, при $k>7$ убывает, значит это максимум.",
          "$R'(k)=0$ at $k=7$. Revenue grows for $k<7$ and falls for $k>7$, so this is the maximum.",
        ),
        T(
          "Mehmonlar soni $50+10\\cdot 7=120$, bu $250$ o'rindan ko'p emas.",
          'Число гостей $50+10\\cdot 7=120$, это не больше $250$ мест.',
          'The number of guests is $50+10\\cdot 7=120$, which does not exceed $250$ seats.',
        ),
      ],
      H(
        T(
          'Narx necha marta tushirilganini $k$ deb belgilang.',
          'Обозначьте через $k$, сколько раз снизили цену.',
          'Let $k$ be the number of price cuts.',
        ),
        T(
          'Tushum = narx $\\times$ mehmonlar $\\times$ tadbirlar. Uni $k$ ning funksiyasi qilib, hosilasini oling.',
          'Выручка = цена $\\times$ гости $\\times$ мероприятия. Запишите её как функцию от $k$ и возьмите производную.',
          'Revenue = price $\\times$ guests $\\times$ events. Write it as a function of $k$ and differentiate.',
        ),
        S('$R(k)=100(13-k)(5+k)^2,\\quad 21-3k=0$'),
      ),
      '[50 + 10*k for k in [0,1,2,3,4,5,6,7,8,9,10,11,12] if (13 - k)*(5 + k)**2 == max([(13 - c)*(5 + c)**2 for c in [0,1,2,3,4,5,6,7,8,9,10,11,12]])][0]',
    ),
  ),
  past(
    20,
    'att-integral',
    3,
    mc(
      T(
        'Hisoblang: $\\int\\limits_1^3\\big||3x-6|-3\\big|\\,dx$.',
        'Вычислите: $\\int\\limits_1^3\\big||3x-6|-3\\big|\\,dx$.',
        'Compute $\\int\\limits_1^3\\big||3x-6|-3\\big|\\,dx$.',
      ),
      '$3$',
      ['$2$', '$\\frac{9}{2}$', '$6$'],
      [
        T(
          '$1\\le x\\le 3$ da $|3x-6|\\le 3$, demak $\\big||3x-6|-3\\big|=3-|3x-6|$.',
          'При $1\\le x\\le 3$ имеем $|3x-6|\\le 3$, значит $\\big||3x-6|-3\\big|=3-|3x-6|$.',
          'For $1\\le x\\le 3$ we have $|3x-6|\\le 3$, so $\\big||3x-6|-3\\big|=3-|3x-6|$.',
        ),
        T(
          '$1\\le x\\le 2$ da funksiya $3x-3$, $2\\le x\\le 3$ da $9-3x$.',
          'При $1\\le x\\le 2$ функция равна $3x-3$, при $2\\le x\\le 3$ равна $9-3x$.',
          'On $1\\le x\\le 2$ the function is $3x-3$, on $2\\le x\\le 3$ it is $9-3x$.',
        ),
        T(
          'Grafik — uchburchak: asosi $[1;3]$ kesma (uzunligi $2$), uchi $(2;3)$ nuqtada, balandligi $3$.',
          'График — треугольник с основанием $[1;3]$ (длина $2$) и вершиной $(2;3)$, высота $3$.',
          'The graph is a triangle with base $[1,3]$ (length $2$) and vertex $(2,3)$, height $3$.',
        ),
        S('$\\int\\limits_1^3\\big||3x-6|-3\\big|\\,dx=\\frac{2\\cdot 3}{2}=3$'),
      ],
      H(
        T(
          'Ichki modul nolga aylanadigan nuqtani toping va kesmani ikkiga ajrating.',
          'Найдите нуль внутреннего модуля и разбейте отрезок на два.',
          'Find where the inner absolute value is zero and split the interval in two.',
        ),
        T(
          'Integral musbat funksiya ostidagi yuzaga teng; grafikni chizing.',
          'Интеграл неотрицательной функции равен площади под графиком; постройте график.',
          'The integral of a non-negative function is the area under its graph; draw the graph.',
        ),
        T(
          "Asosi $2$, balandligi $3$ bo'lgan uchburchak yuzi.",
          'Площадь треугольника с основанием $2$ и высотой $3$.',
          'The area of a triangle with base $2$ and height $3$.',
        ),
      ),
      '(3*x - 3).integrate((x, 1, 2)) + (9 - 3*x).integrate((x, 2, 3))',
      '3',
    ),
  ),
  past(
    21,
    'att-integral',
    4,
    mcf(
      T(
        "$y=\\frac{x^2}{4}$ parabola, $y=4$ va $x=0$ to'g'ri chiziqlar birinchi chorakda soha chegaralaydi. $y=ax$ ($a>1$) to'g'ri chiziq bu sohani yuzalari $1:2$ nisbatda bo'lgan ikki qismga bo'ladi. $a$ ning barcha qiymatlari yig'indisini toping.",
        'Парабола $y=\\frac{x^2}{4}$ и прямые $y=4$, $x=0$ ограничивают область в первой четверти. Прямая $y=ax$ ($a>1$) делит эту область на две части, площади которых относятся как $1:2$. Найдите сумму всех значений $a$.',
        'The parabola $y=\\frac{x^2}{4}$ and the lines $y=4$, $x=0$ bound a region in the first quadrant. The line $y=ax$ ($a>1$) divides it into two parts with areas in the ratio $1:2$. Find the sum of all values of $a$.',
      ),
      [27, 8],
      [
        [9, 4],
        [9, 8],
        [3, 1],
      ],
      [
        T(
          'Soha yuzi: $\\int\\limits_0^4\\left(4-\\frac{x^2}{4}\\right)dx=16-\\frac{16}{3}=\\frac{32}{3}$.',
          'Площадь области: $\\int\\limits_0^4\\left(4-\\frac{x^2}{4}\\right)dx=16-\\frac{16}{3}=\\frac{32}{3}$.',
          'The area of the region is $\\int\\limits_0^4\\left(4-\\frac{x^2}{4}\\right)dx=16-\\frac{16}{3}=\\frac{32}{3}$.',
        ),
        T(
          "$a>1$ bo'lgani uchun $y=ax$ chiziq $y=4$ ni $x=\\frac{4}{a}<4$ nuqtada kesadi va $Oy$ tomonda to'g'ri burchakli uchburchak ajratadi: $S_1=\\frac{1}{2}\\cdot 4\\cdot\\frac{4}{a}=\\frac{8}{a}$.",
          'Так как $a>1$, прямая $y=ax$ пересекает $y=4$ в точке $x=\\frac{4}{a}<4$ и отсекает у оси $Oy$ прямоугольный треугольник: $S_1=\\frac{1}{2}\\cdot 4\\cdot\\frac{4}{a}=\\frac{8}{a}$.',
          'Since $a>1$, the line $y=ax$ meets $y=4$ at $x=\\frac{4}{a}<4$ and cuts off a right triangle next to $Oy$: $S_1=\\frac{1}{2}\\cdot 4\\cdot\\frac{4}{a}=\\frac{8}{a}$.',
        ),
        T(
          "Uchburchak butun yuzaning $\\frac{1}{3}$ yoki $\\frac{2}{3}$ qismi bo'lishi mumkin.",
          'Треугольник может составлять $\\frac{1}{3}$ или $\\frac{2}{3}$ всей площади.',
          'The triangle can be $\\frac{1}{3}$ or $\\frac{2}{3}$ of the whole area.',
        ),
        S(
          '$\\frac{8}{a}=\\frac{32}{9}\\Rightarrow a=\\frac{9}{4};\\qquad\\frac{8}{a}=\\frac{64}{9}\\Rightarrow a=\\frac{9}{8}$',
        ),
        T(
          "Ikkala qiymat ham $1$ dan katta. Yig'indi: $\\frac{9}{4}+\\frac{9}{8}=\\frac{27}{8}$.",
          'Оба значения больше $1$. Сумма: $\\frac{9}{4}+\\frac{9}{8}=\\frac{27}{8}$.',
          'Both values exceed $1$. Their sum is $\\frac{9}{4}+\\frac{9}{8}=\\frac{27}{8}$.',
        ),
      ],
      H(
        T(
          'Avval butun soha yuzini integral bilan toping.',
          'Сначала найдите площадь всей области интегралом.',
          'First find the area of the whole region with an integral.',
        ),
        T(
          "To'g'ri chiziq ajratgan qismlardan biri uchburchak; $1:2$ nisbat ikki xil bo'lishi mumkin.",
          'Одна из частей — треугольник; отношение $1:2$ возможно в двух вариантах.',
          'One of the parts is a triangle; the ratio $1:2$ can occur in two ways.',
        ),
        S(
          '$\\frac{8}{a}=\\frac{1}{3}\\cdot\\frac{32}{3},\\quad\\frac{8}{a}=\\frac{2}{3}\\cdot\\frac{32}{3}$',
        ),
      ),
      sumL(
        '[solve(Eq((4 - a*x).integrate((x, 0, 4/a)), k*(4 - x**2/4).integrate((x, 0, 4))/3), a)[0] for k in [1, 2]]',
      ),
    ),
    {
      figure: fig(
        "y = x²/4 parabola, y = 4 va x = 0 bilan chegaralangan soha bo'yalgan, koordinatalar boshidan y = ax chiziq o'tadi",
        'Закрашена область между параболой y = x²/4 и прямыми y = 4, x = 0; через начало координат проведена прямая y = ax',
        'The region between y = x²/4, y = 4 and x = 0 is shaded; the line y = ax passes through the origin',
        [
          { t: 'axes', x: [-1, 5], y: [-0.6, 5] },
          {
            t: 'curve',
            p: [...Array.from({ length: 21 }, (_, i): Pt => [i / 5, (i / 5) ** 2 / 4]), [0, 4]],
            shade: true,
          },
          { t: 'curve', p: Array.from({ length: 23 }, (_, i): Pt => [i / 5, (i / 5) ** 2 / 4]) },
          sg([0, 4], [5, 4]),
          sg([0, 0], [2.1, 4.725]),
          tx(0, 4, '4', 'w'),
          tx(2.1, 4.725, 'y = ax', 'e'),
          tx(3.2, 2.56, 'y = x²/4', 'se'),
        ],
      ),
    },
  ),
  past(
    22,
    'att-triangles',
    2,
    mcn(
      T(
        'Rasmda $d_1\\parallel d_2$, $\\alpha+\\beta=220^\\circ$. $x$ burchakni toping.',
        'На рисунке $d_1\\parallel d_2$, $\\alpha+\\beta=220^\\circ$. Найдите угол $x$.',
        'In the picture $d_1\\parallel d_2$ and $\\alpha+\\beta=220^\\circ$. Find the angle $x$.',
      ),
      40,
      [30, 50, 60],
      [
        T(
          "$CA$ va $KD$ kesishgan nuqta $E$ bo'lsin. Vertikal burchaklar teng: $\\angle KEA=x$.",
          'Пусть $CA$ и $KD$ пересекаются в точке $E$. Вертикальные углы равны: $\\angle KEA=x$.',
          'Let $CA$ and $KD$ meet at $E$. Vertical angles are equal: $\\angle KEA=x$.',
        ),
        T(
          '$d_1\\parallel d_2$, $CA$ kesuvchi: $\\angle FCA$ va $\\angle KAC$ ichki bir tomonli, demak $\\angle KAE=180^\\circ-\\alpha$.',
          'При $d_1\\parallel d_2$ и секущей $CA$ углы $\\angle FCA$ и $\\angle KAC$ — внутренние односторонние, значит $\\angle KAE=180^\\circ-\\alpha$.',
          'With $d_1\\parallel d_2$ and transversal $CA$, $\\angle FCA$ and $\\angle KAC$ are co-interior, so $\\angle KAE=180^\\circ-\\alpha$.',
        ),
        T(
          '$\\beta$ — $KAE$ uchburchakning $K$ uchidagi tashqi burchagi: $\\beta=x+(180^\\circ-\\alpha)$.',
          '$\\beta$ — внешний угол треугольника $KAE$ при вершине $K$: $\\beta=x+(180^\\circ-\\alpha)$.',
          '$\\beta$ is the exterior angle of triangle $KAE$ at $K$: $\\beta=x+(180^\\circ-\\alpha)$.',
        ),
        S('$x=\\alpha+\\beta-180^\\circ=220^\\circ-180^\\circ=40^\\circ$'),
      ],
      H(
        T(
          '$K$, $A$ va kesishish nuqtasidan iborat uchburchakka qarang.',
          'Рассмотрите треугольник с вершинами $K$, $A$ и точкой пересечения.',
          'Look at the triangle formed by $K$, $A$ and the intersection point.',
        ),
        T(
          "Uchburchakning tashqi burchagi unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng.",
          'Внешний угол треугольника равен сумме двух внутренних, не смежных с ним.',
          'An exterior angle of a triangle equals the sum of the two remote interior angles.',
        ),
        S('$\\beta=x+180^\\circ-\\alpha$'),
      ),
      '(lambda a: 180 - (180 - a) - (180 - (220 - a)))(60)',
      { show: (v) => `$${v}^\\circ$` },
    ),
    {
      figure: fig(
        'd₁ va d₂ parallel; C nuqta d₁ da, K va A nuqtalar d₂ da; CA va KD kesmalar kesishadi, ular orasidagi burchak x; C dagi burchak α, K dagi tashqi burchak β',
        'Прямые d₁ и d₂ параллельны; C на d₁, K и A на d₂; CA и KD пересекаются под углом x; угол α при C, внешний угол β при K',
        'Lines d₁ and d₂ are parallel; C is on d₁, K and A on d₂; CA and KD cross at the angle x; angle α is at C, the exterior angle β at K',
        [
          sg([-1.5, 3], [8, 3]),
          sg([-1.5, 0], [8, 0]),
          sg([0, 0], [7, 2.548]),
          sg([2.5, 0], [4.232, 3]),
          { t: 'angle', v: [4.232, 3], a: [0, 3], b: [2.5, 0], s: 'α' },
          { t: 'angle', v: [0, 0], a: [-1.5, 0], b: [7, 2.548], s: 'β' },
          { t: 'angle', v: [3.165, 1.152], a: [4.232, 3], b: [7, 2.548], s: 'x' },
          tx(1.2, 3, 'F', 'n'),
          tx(4.232, 3, 'C', 'n'),
          tx(7, 2.548, 'D', 'se'),
          tx(0, 0, 'K', 's'),
          tx(2.5, 0, 'A', 's'),
          tx(8, 3, 'd₁', 'e'),
          tx(8, 0, 'd₂', 'e'),
          dot(1.2, 3),
        ],
        320,
      ),
    },
  ),
  past(
    23,
    'att-vectors',
    2,
    mcn(
      T(
        "$\\vec a(1;-3)$ va $\\vec b(-1;-3)$ vektorlar berilgan. $\\vec a-2\\vec b$ va $k\\vec a-\\vec b$ vektorlar perpendikulyar bo'lsa, $k$ ni toping.",
        'Даны векторы $\\vec a(1;-3)$ и $\\vec b(-1;-3)$. Векторы $\\vec a-2\\vec b$ и $k\\vec a-\\vec b$ перпендикулярны. Найдите $k$.',
        'Given the vectors $\\vec a=(1,-3)$ and $\\vec b=(-1,-3)$. The vectors $\\vec a-2\\vec b$ and $k\\vec a-\\vec b$ are perpendicular. Find $k$.',
      ),
      2,
      [-2, 1, 3],
      [
        T(
          '$\\vec a-2\\vec b=(1+2;\\,-3+6)=(3;3)$',
          '$\\vec a-2\\vec b=(1+2;\\,-3+6)=(3;3)$',
          '$\\vec a-2\\vec b=(1+2,\\,-3+6)=(3,3)$',
        ),
        T(
          '$k\\vec a-\\vec b=(k+1;\\,-3k+3)$',
          '$k\\vec a-\\vec b=(k+1;\\,-3k+3)$',
          '$k\\vec a-\\vec b=(k+1,\\,-3k+3)$',
        ),
        T(
          "Perpendikulyar vektorlarning skalyar ko'paytmasi nolga teng: $3(k+1)+3(-3k+3)=0$.",
          'Скалярное произведение перпендикулярных векторов равно нулю: $3(k+1)+3(-3k+3)=0$.',
          'The dot product of perpendicular vectors is zero: $3(k+1)+3(-3k+3)=0$.',
        ),
        S('$12-6k=0\\Rightarrow k=2$'),
      ],
      H(
        T(
          'Ikkala vektorning koordinatalarini toping.',
          'Найдите координаты обоих векторов.',
          'Find the coordinates of both vectors.',
        ),
        T(
          "Perpendikulyarlik sharti: skalyar ko'paytma nolga teng.",
          'Условие перпендикулярности: скалярное произведение равно нулю.',
          'Condition for perpendicularity: the dot product is zero.',
        ),
        S('$3(k+1)+3(3-3k)=0$'),
      ),
      'solve(Eq((1 + 2)*(k + 1) + (-3 + 6)*(3 - 3*k), 0), k)[0]',
    ),
  ),
  past(
    24,
    'att-triangles',
    3,
    mc(
      T(
        "$18$ m uzunlikdagi arqon shiftga osilgan, uning pastki uchi $K_1$ yerdan $3$ m balandlikda. Arqon taranglangan holda og'dirilganda uchi $K_2$ yerdan $4$ m balandlikka ko'tarildi. $K_1K_2$ masofani toping.",
        'Верёвка длиной $18$ м подвешена к потолку, её нижний конец $K_1$ находится на высоте $3$ м. Натянутую верёвку отклонили, и конец оказался в точке $K_2$ на высоте $4$ м. Найдите расстояние $K_1K_2$.',
        'A rope $18$ m long hangs from the ceiling; its lower end $K_1$ is $3$ m above the ground. The taut rope is swung aside so that its end is at $K_2$, $4$ m above the ground. Find the distance $K_1K_2$.',
      ),
      opt('$6$ m', '$6$ м', '$6$ m'),
      [
        opt('$5$ m', '$5$ м', '$5$ m'),
        opt('$7$ m', '$7$ м', '$7$ m'),
        opt('$\\sqrt{37}$ m', '$\\sqrt{37}$ м', '$\\sqrt{37}$ m'),
      ],
      [
        T(
          'Shift balandligi $18+3=21$ m. $K_2$ dan shiftgacha vertikal masofa $21-4=17$ m.',
          'Высота потолка $18+3=21$ м. От $K_2$ до потолка по вертикали $21-4=17$ м.',
          'The ceiling is $18+3=21$ m high. The vertical distance from $K_2$ to the ceiling is $21-4=17$ m.',
        ),
        T(
          'Arqon — gipotenuza ($18$ m), $17$ m — katet. $K_2$ dan vertikalgacha masofa $d$: $d^2=18^2-17^2=35$.',
          'Верёвка — гипотенуза ($18$ м), $17$ м — катет. Расстояние $d$ от $K_2$ до вертикали: $d^2=18^2-17^2=35$.',
          'The rope is the hypotenuse ($18$ m) and $17$ m is a leg. The distance $d$ from $K_2$ to the vertical satisfies $d^2=18^2-17^2=35$.',
        ),
        T(
          '$K_1$ va $K_2$ balandliklari farqi $4-3=1$ m: $K_1K_2=\\sqrt{d^2+1^2}=\\sqrt{36}=6$ m.',
          'Разность высот $K_1$ и $K_2$ равна $4-3=1$ м: $K_1K_2=\\sqrt{d^2+1^2}=\\sqrt{36}=6$ м.',
          'The heights of $K_1$ and $K_2$ differ by $4-3=1$ m: $K_1K_2=\\sqrt{d^2+1^2}=\\sqrt{36}=6$ m.',
        ),
      ],
      H(
        T(
          'Shift balandligini toping va $K_2$ dan vertikalga perpendikulyar tushiring.',
          'Найдите высоту потолка и опустите из $K_2$ перпендикуляр на вертикаль.',
          'Find the height of the ceiling and drop a perpendicular from $K_2$ to the vertical.',
        ),
        T(
          "Pifagor teoremasi ikki marta qo'llanadi.",
          'Теорема Пифагора применяется дважды.',
          'Use the Pythagorean theorem twice.',
        ),
        S('$K_1K_2^2=(18^2-17^2)+1^2$'),
      ),
      'sqrt(18**2 - 17**2 + 1)',
      '6',
    ),
    {
      figure: fig(
        "Shiftdan osilgan 18 m arqonning vertikal va og'ma holati; K₁ yerdan 3 m, K₂ yerdan 4 m balandlikda",
        'Верёвка 18 м, подвешенная к потолку, в вертикальном и отклонённом положении; K₁ на высоте 3 м, K₂ на высоте 4 м',
        'An 18 m rope hanging from the ceiling in the vertical and the swung position; K₁ is 3 m and K₂ is 4 m above the ground',
        [
          sg([-3, 21], [9, 21], { bold: true }),
          sg([-3, 0], [9, 0], { bold: true }),
          sg([0, 21], [0, 3]),
          sg([0, 21], [5.916, 4]),
          sg([0, 3], [5.916, 4], { dash: true }),
          sg([0, 3], [0, 0], { dash: true }),
          sg([5.916, 4], [5.916, 0], { dash: true }),
          dot(0, 3),
          dot(5.916, 4),
          tx(0, 3, 'K₁', 'w'),
          tx(5.916, 4, 'K₂', 'ne'),
          tx(0, 12, meters(18), 'w'),
          tx(0, 1.5, meters(3), 'w'),
          tx(5.916, 2, meters(4), 'e'),
        ],
      ),
    },
  ),
];
