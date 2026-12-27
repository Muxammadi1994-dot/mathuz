/** Attestation, spring 2025: questions 21–40. */
import { H, S, T, mcf, mcn } from '../../programs/bank-kit';
import { mc } from '../../school/kit';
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

export const spring2025p2: PastItem[] = [
  past(
    21,
    'att-triangles',
    4,
    mc(
      T(
        "$ABC$ uchburchakning og'irlik markazi $G$ nuqta, $AG\\perp CG$, $CG=15$, $BG=20$. $BGC$ uchburchakning yuzini toping.",
        'Точка $G$ — центр тяжести треугольника $ABC$, $AG\\perp CG$, $CG=15$, $BG=20$. Найдите площадь треугольника $BGC$.',
        '$G$ is the centroid of triangle $ABC$, $AG\\perp CG$, $CG=15$, $BG=20$. Find the area of triangle $BGC$.',
      ),
      '$\\frac{75\\sqrt{7}}{2}$',
      ['$\\frac{77\\sqrt{7}}{2}$', '$36\\sqrt{5}$', '$37\\sqrt{5}$'],
      [
        T(
          "$BM$ mediana bo'lsin ($M$ — $AC$ ning o'rtasi). $G$ medianani $2:1$ nisbatda bo'ladi: $GM=\\frac{1}{2}BG=10$.",
          'Пусть $BM$ — медиана ($M$ — середина $AC$). Точка $G$ делит её в отношении $2:1$: $GM=\\frac{1}{2}BG=10$.',
          'Let $BM$ be a median ($M$ is the midpoint of $AC$). $G$ divides it in the ratio $2:1$, so $GM=\\frac{1}{2}BG=10$.',
        ),
        T(
          "$\\angle AGC=90^\\circ$ bo'lgani uchun $GM$ gipotenuza $AC$ ning yarmiga teng: $AC=2\\cdot 10=20$.",
          'Так как $\\angle AGC=90^\\circ$, отрезок $GM$ равен половине гипотенузы $AC$: $AC=2\\cdot 10=20$.',
          'Since $\\angle AGC=90^\\circ$, $GM$ is half of the hypotenuse $AC$, so $AC=2\\cdot 10=20$.',
        ),
        S('$AG=\\sqrt{AC^2-CG^2}=\\sqrt{400-225}=\\sqrt{175}=5\\sqrt{7}$'),
        T(
          "Og'irlik markazi uchburchakni uchta tengdosh qismga bo'ladi: $S_{BGC}=S_{AGC}=\\frac{1}{2}\\cdot 15\\cdot 5\\sqrt{7}=\\frac{75\\sqrt{7}}{2}$.",
          'Центр тяжести делит треугольник на три равновеликие части: $S_{BGC}=S_{AGC}=\\frac{1}{2}\\cdot 15\\cdot 5\\sqrt{7}=\\frac{75\\sqrt{7}}{2}$.',
          'The centroid splits the triangle into three parts of equal area: $S_{BGC}=S_{AGC}=\\frac{1}{2}\\cdot 15\\cdot 5\\sqrt{7}=\\frac{75\\sqrt{7}}{2}$.',
        ),
      ],
      H(
        T(
          '$BGC$ va $AGC$ uchburchaklarning yuzlarini solishtiring.',
          'Сравните площади треугольников $BGC$ и $AGC$.',
          'Compare the areas of triangles $BGC$ and $AGC$.',
        ),
        T(
          "$BG$ ni davom ettiring: u $AC$ ni o'rtasida kesadi. To'g'ri burchak uchidan chiqqan mediana gipotenuzaning yarmiga teng.",
          'Продолжите $BG$ до середины $AC$. Медиана из вершины прямого угла равна половине гипотенузы.',
          'Extend $BG$ to the midpoint of $AC$. The median from the right angle is half of the hypotenuse.',
        ),
        T(
          '$AC=20$, $AG=\\sqrt{20^2-15^2}$, $S_{BGC}=\\frac{1}{2}\\cdot AG\\cdot CG$.',
          '$AC=20$, $AG=\\sqrt{20^2-15^2}$, $S_{BGC}=\\frac{1}{2}\\cdot AG\\cdot CG$.',
          '$AC=20$, $AG=\\sqrt{20^2-15^2}$, $S_{BGC}=\\frac{1}{2}\\cdot AG\\cdot CG$.',
        ),
      ),
      '[Abs(0*(-15)-15*t)/2 for t in solve(t**2+15**2-20**2,t) if t>0][0]',
      '75*sqrt(7)/2',
    ),
    {
      figure: {
        alt: {
          uz: "ABC uchburchak va uning og'irlik markazi G, AGC burchak to'g'ri, CG=15, BG=20, BGC uchburchak bo'yalgan",
          ru: 'Треугольник ABC и его центр тяжести G, угол AGC прямой, CG=15, BG=20, треугольник BGC закрашен',
          en: 'Triangle ABC with centroid G, angle AGC is right, CG=15, BG=20, triangle BGC is shaded',
        },
        items: [
          {
            t: 'poly',
            p: [
              [-13.229, 0],
              [0, 15],
              [13.229, -15],
            ],
          },
          {
            t: 'poly',
            p: [
              [0, 0],
              [0, 15],
              [13.229, -15],
            ],
            shade: true,
          },
          { t: 'seg', a: [0, 0], b: [-13.229, 0] },
          { t: 'right', v: [0, 0], a: [-13.229, 0], b: [0, 15] },
          { t: 'text', at: [-13.229, 0], s: 'A', pos: 'w' },
          { t: 'text', at: [0, 15], s: 'C', pos: 'n' },
          { t: 'text', at: [13.229, -15], s: 'B', pos: 'se' },
          { t: 'text', at: [0, 0], s: 'G', pos: 'sw' },
          { t: 'text', at: [0, 7.5], s: '15', pos: 'w' },
          { t: 'text', at: [6.6, -7.5], s: '20', pos: 'sw' },
        ],
      },
    },
  ),
  past(
    22,
    'att-equations',
    3,
    mcn(
      T(
        '$\\log_3(3^x-1)\\cdot\\log_3(3^{x+1}-3)=6$ tenglamaning nechta haqiqiy ildizi bor?',
        'Сколько действительных корней имеет уравнение $\\log_3(3^x-1)\\cdot\\log_3(3^{x+1}-3)=6$?',
        'How many real roots does the equation $\\log_3(3^x-1)\\cdot\\log_3(3^{x+1}-3)=6$ have?',
      ),
      2,
      [0, 1, 3],
      [
        T(
          '$3^{x+1}-3=3(3^x-1)$, demak $\\log_3(3^{x+1}-3)=1+\\log_3(3^x-1)$.',
          '$3^{x+1}-3=3(3^x-1)$, значит $\\log_3(3^{x+1}-3)=1+\\log_3(3^x-1)$.',
          '$3^{x+1}-3=3(3^x-1)$, so $\\log_3(3^{x+1}-3)=1+\\log_3(3^x-1)$.',
        ),
        T(
          '$t=\\log_3(3^x-1)$ belgilaymiz: $t(t+1)=6$, $t^2+t-6=0$, $t_1=2$, $t_2=-3$.',
          'Обозначим $t=\\log_3(3^x-1)$: $t(t+1)=6$, $t^2+t-6=0$, $t_1=2$, $t_2=-3$.',
          'Let $t=\\log_3(3^x-1)$: $t(t+1)=6$, $t^2+t-6=0$, $t_1=2$, $t_2=-3$.',
        ),
        T(
          '$t=2$: $3^x=1+9=10$, $x=\\log_3 10$. $t=-3$: $3^x=1+\\frac{1}{27}=\\frac{28}{27}$, $x=\\log_3\\frac{28}{27}$.',
          '$t=2$: $3^x=1+9=10$, $x=\\log_3 10$. $t=-3$: $3^x=1+\\frac{1}{27}=\\frac{28}{27}$, $x=\\log_3\\frac{28}{27}$.',
          '$t=2$: $3^x=1+9=10$, $x=\\log_3 10$. $t=-3$: $3^x=1+\\frac{1}{27}=\\frac{28}{27}$, $x=\\log_3\\frac{28}{27}$.',
        ),
        T(
          "Ikkalasida ham $3^x>1$, ya'ni aniqlanish sohasiga kiradi. Ildizlar soni $2$ ta.",
          'В обоих случаях $3^x>1$, то есть корни входят в область определения. Всего $2$ корня.',
          'In both cases $3^x>1$, so both lie in the domain. There are $2$ roots.',
        ),
      ],
      H(
        T(
          'Ikkinchi logarifm ostidan $3$ ni qavsdan chiqaring.',
          'Вынесите $3$ за скобку под вторым логарифмом.',
          'Factor $3$ out inside the second logarithm.',
        ),
        T(
          '$t=\\log_3(3^x-1)$ almashtirish kvadrat tenglama beradi.',
          'Замена $t=\\log_3(3^x-1)$ даёт квадратное уравнение.',
          'The substitution $t=\\log_3(3^x-1)$ gives a quadratic equation.',
        ),
        T(
          '$t(t+1)=6$ ning har bir ildizi uchun $3^x=1+3^t$ ni tekshiring.',
          'Для каждого корня $t(t+1)=6$ проверьте $3^x=1+3^t$.',
          'For each root of $t(t+1)=6$ check $3^x=1+3^t$.',
        ),
      ),
      '[Abs((log(t-1)*log(3*t-3)/log(3)**2-6).evalf())<0.0001 for t in [Integer(10),Rational(28,27),Integer(4),Rational(4,3)]].count(True)',
    ),
  ),
  past(
    23,
    'att-integral',
    4,
    mc(
      T(
        "$\\pi\\int_0^1\\frac{dx}{1+e^{-x}}=A$ bo'lsa, $\\int_{-1}^0\\frac{dx}{1+e^{-x}}$ ni $A$ orqali ifodalang.",
        'Если $\\pi\\int_0^1\\frac{dx}{1+e^{-x}}=A$, выразите $\\int_{-1}^0\\frac{dx}{1+e^{-x}}$ через $A$.',
        'If $\\pi\\int_0^1\\frac{dx}{1+e^{-x}}=A$, express $\\int_{-1}^0\\frac{dx}{1+e^{-x}}$ through $A$.',
      ),
      '$\\frac{\\pi-A}{\\pi}$',
      ['$\\frac{\\pi+A}{\\pi}$', '$\\frac{\\pi-A}{A}$', '$\\frac{\\pi+A}{A}$'],
      [
        T(
          'Ikkinchi integralda $x=-t$ almashtiramiz: $\\int_{-1}^0\\frac{dx}{1+e^{-x}}=\\int_0^1\\frac{dt}{1+e^{t}}$.',
          'Во втором интеграле сделаем замену $x=-t$: $\\int_{-1}^0\\frac{dx}{1+e^{-x}}=\\int_0^1\\frac{dt}{1+e^{t}}$.',
          'Substitute $x=-t$ in the second integral: $\\int_{-1}^0\\frac{dx}{1+e^{-x}}=\\int_0^1\\frac{dt}{1+e^{t}}$.',
        ),
        S('$\\frac{1}{1+e^{t}}+\\frac{1}{1+e^{-t}}=\\frac{1}{1+e^{t}}+\\frac{e^{t}}{e^{t}+1}=1$'),
        T(
          "Demak, ikki integral yig'indisi $\\int_0^1 1\\,dt=1$.",
          'Значит, сумма двух интегралов равна $\\int_0^1 1\\,dt=1$.',
          'So the two integrals add up to $\\int_0^1 1\\,dt=1$.',
        ),
        T(
          'Birinchi integral $\\frac{A}{\\pi}$ ga teng, ikkinchisi $1-\\frac{A}{\\pi}=\\frac{\\pi-A}{\\pi}$.',
          'Первый интеграл равен $\\frac{A}{\\pi}$, второй $1-\\frac{A}{\\pi}=\\frac{\\pi-A}{\\pi}$.',
          'The first integral is $\\frac{A}{\\pi}$, the second is $1-\\frac{A}{\\pi}=\\frac{\\pi-A}{\\pi}$.',
        ),
      ],
      H(
        T(
          "Ikkinchi integralni $[0;1]$ kesmaga o'tkazing.",
          'Переведите второй интеграл на отрезок $[0;1]$.',
          'Move the second integral to the interval $[0,1]$.',
        ),
        T(
          "$\\frac{1}{1+e^{t}}$ va $\\frac{1}{1+e^{-t}}$ yig'indisini hisoblang.",
          'Вычислите сумму $\\frac{1}{1+e^{t}}$ и $\\frac{1}{1+e^{-t}}$.',
          'Compute the sum of $\\frac{1}{1+e^{t}}$ and $\\frac{1}{1+e^{-t}}$.',
        ),
        T(
          "Ikki integral yig'indisi $1$ ga teng, birinchisi $\\frac{A}{\\pi}$.",
          'Сумма двух интегралов равна $1$, первый равен $\\frac{A}{\\pi}$.',
          'The two integrals add up to $1$, and the first one is $\\frac{A}{\\pi}$.',
        ),
      ),
      '(exp(x)/(1+exp(x))).integrate((x,-1,0))',
      '1-log((1+exp(1))/2)',
    ),
  ),
  past(
    24,
    'att-expressions',
    3,
    mcf(
      T(
        '$P(x)$ funksiya barcha $x\\ge 2$ uchun $(2x-3)\\cdot P(x-2)-(x+1)\\cdot P(x-3)=2x+3$ tenglikni qanoatlantiradi va $P(0)=5$. $P(-1)$ ni toping.',
        'Функция $P(x)$ при всех $x\\ge 2$ удовлетворяет равенству $(2x-3)\\cdot P(x-2)-(x+1)\\cdot P(x-3)=2x+3$, и $P(0)=5$. Найдите $P(-1)$.',
        'The function $P(x)$ satisfies $(2x-3)\\cdot P(x-2)-(x+1)\\cdot P(x-3)=2x+3$ for all $x\\ge 2$, and $P(0)=5$. Find $P(-1)$.',
      ),
      [-2, 3],
      [
        [2, 3],
        [1, 1],
        [1, 3],
      ],
      [
        T(
          "$P(0)$ va $P(-1)$ birga qatnashishi uchun $x-2=0$ va $x-3=-1$ bo'lishi kerak: $x=2$.",
          'Чтобы появились $P(0)$ и $P(-1)$, нужно $x-2=0$ и $x-3=-1$: $x=2$.',
          'To get $P(0)$ and $P(-1)$ together we need $x-2=0$ and $x-3=-1$: $x=2$.',
        ),
        S('$(2\\cdot 2-3)\\cdot P(0)-(2+1)\\cdot P(-1)=2\\cdot 2+3$'),
        S('$5-3P(-1)=7\\;\\Rightarrow\\; P(-1)=-\\frac{2}{3}$'),
      ],
      H(
        T(
          "$x$ ning qaysi qiymatida tenglikda $P(0)$ hosil bo'ladi?",
          'При каком $x$ в равенстве появляется $P(0)$?',
          'For which $x$ does $P(0)$ appear in the equality?',
        ),
        T(
          "$x-2=0$ bo'lganda $x-3$ nechaga teng?",
          'Чему равно $x-3$, если $x-2=0$?',
          'What is $x-3$ when $x-2=0$?',
        ),
        S('$P(0)-3P(-1)=7$'),
      ),
      'solve(Eq((2*2-3)*5-(2+1)*p,2*2+3),p)[0]',
    ),
  ),
  past(
    25,
    'att-integral',
    3,
    mcn(
      T(
        "$f(x)=\\begin{cases}2x+3, & x\\ge 2\\\\ 2x-5, & x<2\\end{cases}$ bo'lsa, $\\int_2^4 f(x-1)\\,dx$ ni hisoblang.",
        '$f(x)=\\begin{cases}2x+3, & x\\ge 2\\\\ 2x-5, & x<2\\end{cases}$. Вычислите $\\int_2^4 f(x-1)\\,dx$.',
        'Given $f(x)=\\begin{cases}2x+3, & x\\ge 2\\\\ 2x-5, & x<2\\end{cases}$, compute $\\int_2^4 f(x-1)\\,dx$.',
      ),
      6,
      [8, 9, 12],
      [
        T(
          '$t=x-1$ almashtirish: $x=2$ da $t=1$, $x=4$ da $t=3$. $\\int_2^4 f(x-1)\\,dx=\\int_1^3 f(t)\\,dt$.',
          'Замена $t=x-1$: при $x=2$ $t=1$, при $x=4$ $t=3$. $\\int_2^4 f(x-1)\\,dx=\\int_1^3 f(t)\\,dt$.',
          'Substitute $t=x-1$: $x=2$ gives $t=1$, $x=4$ gives $t=3$. So $\\int_2^4 f(x-1)\\,dx=\\int_1^3 f(t)\\,dt$.',
        ),
        T(
          "$t=2$ da formula o'zgaradi: $\\int_1^2(2t-5)\\,dt+\\int_2^3(2t+3)\\,dt$.",
          'При $t=2$ формула меняется: $\\int_1^2(2t-5)\\,dt+\\int_2^3(2t+3)\\,dt$.',
          'The formula changes at $t=2$: $\\int_1^2(2t-5)\\,dt+\\int_2^3(2t+3)\\,dt$.',
        ),
        S(
          '$\\left(t^2-5t\\right)\\Big|_1^2=-6+4=-2,\\qquad \\left(t^2+3t\\right)\\Big|_2^3=18-10=8$',
        ),
        S('$-2+8=6$'),
      ],
      H(
        T(
          "$t=x-1$ almashtirish qiling va chegaralarni ham o'zgartiring.",
          'Сделайте замену $t=x-1$ и пересчитайте пределы.',
          'Substitute $t=x-1$ and change the limits too.',
        ),
        T(
          "Yangi oraliqda funksiya formulasi qaysi nuqtada almashadi? Integralni shu nuqtada bo'ling.",
          'В какой точке нового отрезка меняется формула функции? Разбейте интеграл в этой точке.',
          'At which point of the new interval does the formula change? Split the integral there.',
        ),
        S('$\\int_1^2(2t-5)\\,dt+\\int_2^3(2t+3)\\,dt$'),
      ),
      '(2*(x-1)-5).integrate((x,2,3))+(2*(x-1)+3).integrate((x,3,4))',
    ),
  ),
  past(
    26,
    'att-combinatorics',
    2,
    mcn(
      T(
        "Guruhda $8$ ta o'g'il va $5$ ta qiz bola bor. Ichida roppa-rosa $2$ ta qiz bo'ladigan qilib $6$ ta bolani necha xil usulda ajratish mumkin?",
        'В группе $8$ мальчиков и $5$ девочек. Сколькими способами можно выбрать $6$ детей так, чтобы среди них было ровно $2$ девочки?',
        'A group has $8$ boys and $5$ girls. In how many ways can $6$ children be chosen so that exactly $2$ of them are girls?',
      ),
      700,
      [100, 640, 30],
      [
        T(
          '$2$ ta qizni $5$ tadan tanlaymiz: $C_5^2=10$.',
          'Выбираем $2$ девочек из $5$: $C_5^2=10$.',
          'Choose $2$ girls out of $5$: $\\binom{5}{2}=10$.',
        ),
        T(
          "Qolgan $6-2=4$ ta bola — o'g'il bolalar: $C_8^4=70$.",
          'Остальные $6-2=4$ — мальчики: $C_8^4=70$.',
          'The other $6-2=4$ children are boys: $\\binom{8}{4}=70$.',
        ),
        T(
          "Ko'paytirish qoidasi: $10\\cdot 70=700$.",
          'По правилу произведения: $10\\cdot 70=700$.',
          'By the product rule: $10\\cdot 70=700$.',
        ),
      ],
      H(
        T(
          "Guruhda nechta o'g'il bola bo'ladi?",
          'Сколько в выборке будет мальчиков?',
          'How many boys will be in the selection?',
        ),
        T(
          "Qizlarni va o'g'il bolalarni alohida tanlang, tartib muhim emas.",
          'Выбирайте девочек и мальчиков отдельно, порядок не важен.',
          'Choose the girls and the boys separately; order does not matter.',
        ),
        T('$C_5^2\\cdot C_8^4$', '$C_5^2\\cdot C_8^4$', '$\\binom{5}{2}\\cdot\\binom{8}{4}$'),
      ),
      '((1+x)**5).expand().coeff(x,2)*((1+x)**8).expand().coeff(x,4)',
    ),
  ),
  past(
    27,
    'att-numbers',
    3,
    mcn(
      T(
        "$a$ va $b$ natural sonlar uchun EKUB$(a;b)=6$, EKUK$(a;b)=60$. $a+b$ qabul qilishi mumkin bo'lgan barcha qiymatlar yig'indisini toping.",
        'Для натуральных $a$ и $b$ НОД$(a;b)=6$, НОК$(a;b)=60$. Найдите сумму всех возможных значений $a+b$.',
        'For natural numbers $a$ and $b$, $\\gcd(a,b)=6$ and $\\operatorname{lcm}(a,b)=60$. Find the sum of all possible values of $a+b$.',
      ),
      108,
      [66, 42, 160],
      [
        T(
          "$a=6m$, $b=6n$, bunda $m$ va $n$ o'zaro tub.",
          'Пусть $a=6m$, $b=6n$, где $m$ и $n$ взаимно просты.',
          'Let $a=6m$, $b=6n$ with $m$ and $n$ coprime.',
        ),
        T(
          'EKUK $=6mn=60$, demak $mn=10$.',
          'НОК $=6mn=60$, значит $mn=10$.',
          'The LCM is $6mn=60$, so $mn=10$.',
        ),
        T(
          "O'zaro tub juftliklar: $\\{1;10\\}$ va $\\{2;5\\}$. Mos yig'indilar: $6\\cdot 11=66$ va $6\\cdot 7=42$.",
          'Взаимно простые пары: $\\{1;10\\}$ и $\\{2;5\\}$. Суммы: $6\\cdot 11=66$ и $6\\cdot 7=42$.',
          'Coprime pairs: $\\{1,10\\}$ and $\\{2,5\\}$. The sums are $6\\cdot 11=66$ and $6\\cdot 7=42$.',
        ),
        S('$66+42=108$'),
      ],
      H(
        T(
          "Ikkala sonni ham $6$ ga bo'lib yuboring.",
          'Разделите оба числа на $6$.',
          'Divide both numbers by $6$.',
        ),
        T(
          "$a=6m$, $b=6n$ deb yozing: $m$ va $n$ ning ko'paytmasi qancha?",
          'Запишите $a=6m$, $b=6n$: чему равно произведение $m$ и $n$?',
          'Write $a=6m$, $b=6n$: what is the product of $m$ and $n$?',
        ),
        T(
          "$mn=10$ va $m,\\ n$ o'zaro tub: ikki juftlik bor.",
          '$mn=10$ и $m,\\ n$ взаимно просты: есть две пары.',
          '$mn=10$ with $m,\\ n$ coprime: there are two pairs.',
        ),
      ),
      '(lambda s: s[0]+s[1])([a+b for a in [6,12,18,24,30,36,42,48,54,60] for b in [6,12,18,24,30,36,42,48,54,60] if a<=b and Integer(a).gcd(b)==6 and Integer(a).lcm(b)==60])',
    ),
  ),
  past(
    28,
    'att-numbers',
    2,
    mcn(
      T(
        '$a$ va $b$ natural sonlar uchun EKUB$(a;b)=6$, EKUK$(a;b)=60$. $a+b$ ning eng katta qiymatini toping.',
        'Для натуральных $a$ и $b$ НОД$(a;b)=6$, НОК$(a;b)=60$. Найдите наибольшее значение $a+b$.',
        'For natural numbers $a$ and $b$, $\\gcd(a,b)=6$ and $\\operatorname{lcm}(a,b)=60$. Find the largest value of $a+b$.',
      ),
      66,
      [42, 82, 72],
      [
        T(
          "$ab=$ EKUB $\\cdot$ EKUK $=6\\cdot 60=360$, ikkala son ham $6$ ga bo'linadi: $a=6m$, $b=6n$, $mn=10$.",
          '$ab=$ НОД $\\cdot$ НОК $=6\\cdot 60=360$, оба числа делятся на $6$: $a=6m$, $b=6n$, $mn=10$.',
          '$ab=\\gcd\\cdot\\operatorname{lcm}=6\\cdot 60=360$ and both numbers are multiples of $6$: $a=6m$, $b=6n$, $mn=10$.',
        ),
        T(
          "$m$ va $n$ o'zaro tub: $\\{1;10\\}$ yoki $\\{2;5\\}$, ya'ni $\\{6;60\\}$ yoki $\\{12;30\\}$.",
          '$m$ и $n$ взаимно просты: $\\{1;10\\}$ или $\\{2;5\\}$, то есть $\\{6;60\\}$ или $\\{12;30\\}$.',
          '$m$ and $n$ are coprime: $\\{1,10\\}$ or $\\{2,5\\}$, i.e. $\\{6,60\\}$ or $\\{12,30\\}$.',
        ),
        T(
          "Yig'indilar $66$ va $42$. Eng kattasi $66$.",
          'Суммы равны $66$ и $42$. Наибольшая — $66$.',
          'The sums are $66$ and $42$. The largest is $66$.',
        ),
      ],
      H(
        T(
          "EKUB va EKUK ko'paytmasi sonlar ko'paytmasiga teng.",
          'Произведение НОД и НОК равно произведению чисел.',
          'The product of the GCD and the LCM equals the product of the numbers.',
        ),
        T(
          "Ko'paytma o'zgarmasa, sonlar bir-biridan uzoqlashgan sari yig'indi ortadi.",
          'При постоянном произведении сумма тем больше, чем дальше числа друг от друга.',
          'With a fixed product the sum grows as the numbers move apart.',
        ),
        T(
          "$a=6m$, $b=6n$, $mn=10$, $m$ va $n$ o'zaro tub.",
          '$a=6m$, $b=6n$, $mn=10$, $m$ и $n$ взаимно просты.',
          '$a=6m$, $b=6n$, $mn=10$ with $m$ and $n$ coprime.',
        ),
      ),
      'max([a+b for a in [6,12,18,24,30,36,42,48,54,60] for b in [6,12,18,24,30,36,42,48,54,60] if a<=b and Integer(a).gcd(b)==6 and Integer(a).lcm(b)==60])',
    ),
  ),
  past(
    29,
    'att-trigonometry',
    3,
    mc(
      T(
        "$\\cos^2x-\\frac{\\sqrt{2}}{2}\\le\\sin^2x$ tengsizlikning $[0;\\pi]$ kesmadagi eng katta va eng kichik yechimlari yig'indisini toping.",
        'Найдите сумму наибольшего и наименьшего решений неравенства $\\cos^2x-\\frac{\\sqrt{2}}{2}\\le\\sin^2x$ на отрезке $[0;\\pi]$.',
        'Find the sum of the largest and the smallest solutions of $\\cos^2x-\\frac{\\sqrt{2}}{2}\\le\\sin^2x$ on the interval $[0,\\pi]$.',
      ),
      '$\\pi$',
      ['$\\frac{\\pi}{6}$', '$\\frac{5\\pi}{6}$', '$\\frac{2\\pi}{3}$'],
      [
        S(
          '$\\cos^2x-\\sin^2x\\le\\frac{\\sqrt{2}}{2}\\;\\Leftrightarrow\\;\\cos 2x\\le\\frac{\\sqrt{2}}{2}$',
        ),
        T(
          '$x\\in[0;\\pi]$ da $2x\\in[0;2\\pi]$. Bu oraliqda $\\cos 2x\\le\\frac{\\sqrt{2}}{2}$ faqat $\\frac{\\pi}{4}\\le 2x\\le\\frac{7\\pi}{4}$ da bajariladi.',
          'При $x\\in[0;\\pi]$ имеем $2x\\in[0;2\\pi]$. Здесь $\\cos 2x\\le\\frac{\\sqrt{2}}{2}$ только при $\\frac{\\pi}{4}\\le 2x\\le\\frac{7\\pi}{4}$.',
          'For $x\\in[0,\\pi]$ we have $2x\\in[0,2\\pi]$, where $\\cos 2x\\le\\frac{\\sqrt{2}}{2}$ exactly when $\\frac{\\pi}{4}\\le 2x\\le\\frac{7\\pi}{4}$.',
        ),
        T(
          "Demak, $\\frac{\\pi}{8}\\le x\\le\\frac{7\\pi}{8}$; yig'indi $\\frac{\\pi}{8}+\\frac{7\\pi}{8}=\\pi$.",
          'Значит, $\\frac{\\pi}{8}\\le x\\le\\frac{7\\pi}{8}$; сумма $\\frac{\\pi}{8}+\\frac{7\\pi}{8}=\\pi$.',
          'So $\\frac{\\pi}{8}\\le x\\le\\frac{7\\pi}{8}$, and the sum is $\\frac{\\pi}{8}+\\frac{7\\pi}{8}=\\pi$.',
        ),
      ],
      H(
        T(
          "$\\sin^2x$ ni chap tomonga o'tkazing.",
          'Перенесите $\\sin^2x$ в левую часть.',
          'Move $\\sin^2x$ to the left side.',
        ),
        S('$\\cos^2x-\\sin^2x=\\cos 2x$'),
        S('$\\frac{\\pi}{4}\\le 2x\\le\\frac{7\\pi}{4}$'),
      ),
      '(lambda s: min(s)+max(s))([k*pi/16 for k in [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16] if (cos(k*pi/16)**2-sin(k*pi/16)**2-sqrt(2)/2).evalf()<0.000001])',
      'pi',
    ),
  ),
  past(
    30,
    'att-triangles',
    2,
    mcn(
      T(
        "Perimetri $63$ sm bo'lgan uchburchakdan asosiga parallel to'g'ri chiziq kichik uchburchak ajratadi. Kichik uchburchakning perimetri $21$ sm, yuzi $18\\ \\text{sm}^2$. Katta uchburchakning yuzini ($\\text{sm}^2$ da) toping.",
        'Прямая, параллельная основанию, отсекает от треугольника с периметром $63$ см меньший треугольник с периметром $21$ см и площадью $18\\ \\text{см}^2$. Найдите площадь большего треугольника (в $\\text{см}^2$).',
        'A line parallel to the base cuts off a smaller triangle from a triangle of perimeter $63$ cm. The smaller triangle has perimeter $21$ cm and area $18\\ \\text{cm}^2$. Find the area of the larger triangle (in $\\text{cm}^2$).',
      ),
      162,
      [63, 81, 144],
      [
        T(
          "Asosga parallel to'g'ri chiziq berilgan uchburchakka o'xshash uchburchak ajratadi.",
          'Прямая, параллельная основанию, отсекает подобный треугольник.',
          'A line parallel to the base cuts off a similar triangle.',
        ),
        T(
          "O'xshashlik koeffitsiyenti perimetrlar nisbatiga teng: $k=\\frac{63}{21}=3$.",
          'Коэффициент подобия равен отношению периметров: $k=\\frac{63}{21}=3$.',
          'The similarity ratio equals the ratio of the perimeters: $k=\\frac{63}{21}=3$.',
        ),
        T(
          'Yuzlar nisbati $k^2=9$, demak $S=18\\cdot 9=162$.',
          'Отношение площадей $k^2=9$, значит $S=18\\cdot 9=162$.',
          'The areas are in the ratio $k^2=9$, so $S=18\\cdot 9=162$.',
        ),
      ],
      H(
        T(
          "Kichik va katta uchburchaklar qanday bog'langan?",
          'Как связаны меньший и больший треугольники?',
          'How are the smaller and the larger triangles related?',
        ),
        T(
          'Perimetrlar nisbati $k$, yuzlar nisbati $k^2$.',
          'Периметры относятся как $k$, площади — как $k^2$.',
          'Perimeters are in the ratio $k$, areas in the ratio $k^2$.',
        ),
        S('$k=3,\\quad S=18\\cdot k^2$'),
      ),
      'solve(Eq(sqrt(x/18),Rational(63,21)),x)[0]',
    ),
  ),
  past(
    31,
    'att-combinatorics',
    2,
    mcn(
      T(
        '$2$ xil ruchka bor (har bir xilidan yetarlicha). $3$ ta ruchkani necha xil usulda olish mumkin?',
        'Есть ручки $2$ видов (каждого вида достаточно). Сколькими способами можно взять $3$ ручки?',
        'There are $2$ kinds of pens (plenty of each). In how many ways can one take $3$ pens?',
      ),
      4,
      [3, 5, 6],
      [
        T(
          'Tartib muhim emas, faqat birinchi xildan nechta olingani muhim: $0$, $1$, $2$ yoki $3$ ta.',
          'Порядок не важен, важно лишь число ручек первого вида: $0$, $1$, $2$ или $3$.',
          'Order does not matter; only the number of pens of the first kind matters: $0$, $1$, $2$ or $3$.',
        ),
        T(
          'Qolganlari ikkinchi xildan olinadi, demak $4$ xil usul bor.',
          'Остальные ручки второго вида, значит есть $4$ способа.',
          'The rest are of the second kind, so there are $4$ ways.',
        ),
        T(
          'Formula bilan tekshirish: $C_{2+3-1}^{3}=C_4^3=4$.',
          'Проверка по формуле: $C_{2+3-1}^{3}=C_4^3=4$.',
          'Check by the formula: $\\binom{2+3-1}{3}=\\binom{4}{3}=4$.',
        ),
      ],
      H(
        T(
          'Birinchi xil ruchkadan nechta olish mumkin?',
          'Сколько ручек первого вида можно взять?',
          'How many pens of the first kind can be taken?',
        ),
        T(
          "$x_1+x_2=3$ tenglamaning manfiy bo'lmagan butun yechimlarini sanang.",
          'Посчитайте неотрицательные целые решения $x_1+x_2=3$.',
          'Count the non-negative integer solutions of $x_1+x_2=3$.',
        ),
        T(
          '$C_{n+k-1}^{k}$, $n=2$, $k=3$.',
          '$C_{n+k-1}^{k}$, $n=2$, $k=3$.',
          '$\\binom{n+k-1}{k}$ with $n=2$, $k=3$.',
        ),
      ),
      '[a+b for a in [0,1,2,3] for b in [0,1,2,3]].count(3)',
    ),
  ),
  past(
    32,
    'att-triangles',
    3,
    mcn(
      T(
        "Uchburchak asosiga parallel to'g'ri chiziq yon tomonni uchidan hisoblaganda $3x$ va $8x$ kesmalarga bo'ladi. Ajralgan kichik uchburchak yuzi $S_1$, trapetsiya yuzi $S_2$ va $S_2-S_1=206$. $S_2$ ni toping.",
        'Прямая, параллельная основанию треугольника, делит боковую сторону, считая от вершины, на отрезки $3x$ и $8x$. Площадь отсечённого треугольника $S_1$, площадь трапеции $S_2$, причём $S_2-S_1=206$. Найдите $S_2$.',
        'A line parallel to the base of a triangle divides a side, counting from the apex, into segments $3x$ and $8x$. The small triangle has area $S_1$, the trapezoid has area $S_2$, and $S_2-S_1=206$. Find $S_2$.',
      ),
      224,
      [336, 112, 206],
      [
        T(
          "Kichik va katta uchburchak o'xshash, koeffitsiyent $\\frac{3x}{3x+8x}=\\frac{3}{11}$.",
          'Меньший и больший треугольники подобны с коэффициентом $\\frac{3x}{3x+8x}=\\frac{3}{11}$.',
          'The small and the large triangles are similar with ratio $\\frac{3x}{3x+8x}=\\frac{3}{11}$.',
        ),
        T(
          'Yuzlar nisbati $\\frac{9}{121}$: $S_1=9S$, katta uchburchak $121S$, trapetsiya $S_2=121S-9S=112S$.',
          'Отношение площадей $\\frac{9}{121}$: $S_1=9S$, большой треугольник $121S$, трапеция $S_2=121S-9S=112S$.',
          'The areas are in the ratio $\\frac{9}{121}$: $S_1=9S$, the large triangle is $121S$, the trapezoid is $S_2=121S-9S=112S$.',
        ),
        S('$S_2-S_1=112S-9S=103S=206\\;\\Rightarrow\\; S=2$'),
        S('$S_2=112\\cdot 2=224$'),
      ],
      H(
        T(
          "Kichik uchburchak butun uchburchakka o'xshash.",
          'Меньший треугольник подобен всему треугольнику.',
          'The small triangle is similar to the whole one.',
        ),
        T(
          "Yuzlar nisbati o'xshashlik koeffitsiyentining kvadratiga teng. Koeffitsiyent $3:8$ emas!",
          'Отношение площадей равно квадрату коэффициента подобия. Коэффициент — не $3:8$!',
          'The ratio of areas is the square of the similarity ratio, and that ratio is not $3:8$!',
        ),
        S('$S_1=9S,\\quad S_2=121S-9S=112S$'),
      ),
      'solve(Eq(x-x*Rational(9,121)/(1-Rational(9,121)),206),x)[0]',
    ),
    {
      figure: {
        alt: {
          uz: "Asosiga parallel kesma bilan bo'lingan uchburchak: yon tomon 3x va 8x, yuqori qismi S₁, quyi qismi S₂",
          ru: 'Треугольник, разделённый отрезком, параллельным основанию: сторона 3x и 8x, верхняя часть S₁, нижняя S₂',
          en: 'A triangle cut by a segment parallel to its base: side parts 3x and 8x, upper part S₁, lower part S₂',
        },
        items: [
          {
            t: 'poly',
            p: [
              [0, 0],
              [4, 6.6],
              [12, 0],
            ],
          },
          {
            t: 'poly',
            p: [
              [2.909, 4.8],
              [4, 6.6],
              [6.182, 4.8],
            ],
            shade: true,
          },
          { t: 'text', at: [3.4, 5.7], s: '3x', pos: 'w' },
          { t: 'text', at: [1.45, 2.4], s: '8x', pos: 'w' },
          { t: 'text', at: [4.3, 5.4], s: 'S₁' },
          { t: 'text', at: [5.2, 2.2], s: 'S₂' },
        ],
      },
    },
  ),
  past(
    33,
    'att-triangles',
    3,
    mc(
      T(
        "$a\\parallel b\\parallel c$. Rasmdagi ma'lumotlarga ko'ra $x$ burchakni toping.",
        '$a\\parallel b\\parallel c$. По данным рисунка найдите угол $x$.',
        '$a\\parallel b\\parallel c$. Find the angle $x$ from the data in the figure.',
      ),
      '$120^\\circ$',
      ['$60^\\circ$', '$150^\\circ$', '$80^\\circ$'],
      [
        T(
          "$b\\parallel c$: $b$ dagi $120^\\circ$ li burchak va $c$ dagi unga bir tomonli burchak yig'indisi $180^\\circ$. Demak, qisqa kesma $c$ ning o'ng tomoni bilan $60^\\circ$ hosil qiladi.",
          '$b\\parallel c$: угол $120^\\circ$ при $b$ и односторонний с ним угол при $c$ в сумме дают $180^\\circ$. Значит, короткий отрезок образует с правым лучом $c$ угол $60^\\circ$.',
          '$b\\parallel c$: the $120^\\circ$ angle at $b$ and the co-interior angle at $c$ add up to $180^\\circ$. So the short segment makes $60^\\circ$ with the right ray of $c$.',
        ),
        T(
          '$c$ dagi nuqtada yoyiq burchak: $180^\\circ-60^\\circ-60^\\circ=60^\\circ$ — uzun kesma va $c$ ning chap tomoni orasidagi burchak.',
          'При точке на $c$ развёрнутый угол: $180^\\circ-60^\\circ-60^\\circ=60^\\circ$ — угол между длинным отрезком и левым лучом $c$.',
          'At the point on $c$ there is a straight angle: $180^\\circ-60^\\circ-60^\\circ=60^\\circ$ is the angle between the long segment and the left ray of $c$.',
        ),
        T(
          "Chapdagi $120^\\circ$ li burchak uchidan $c$ ga parallel o'tkazamiz. U burchakni $60^\\circ$ (ichki almashinuvchi) va $120^\\circ-60^\\circ=60^\\circ$ ga bo'ladi.",
          'Через вершину левого угла $120^\\circ$ проведём прямую, параллельную $c$. Она делит угол на $60^\\circ$ (накрест лежащий) и $120^\\circ-60^\\circ=60^\\circ$.',
          'Through the vertex of the left $120^\\circ$ angle draw a parallel to $c$. It splits the angle into $60^\\circ$ (alternate angle) and $120^\\circ-60^\\circ=60^\\circ$.',
        ),
        T(
          'Shu parallel va $a$ orasida $60^\\circ$ va $x$ bir tomonli burchaklar: $x=180^\\circ-60^\\circ=120^\\circ$.',
          'Между этой прямой и $a$ углы $60^\\circ$ и $x$ односторонние: $x=180^\\circ-60^\\circ=120^\\circ$.',
          'Between this parallel and $a$ the angles $60^\\circ$ and $x$ are co-interior: $x=180^\\circ-60^\\circ=120^\\circ$.',
        ),
      ],
      H(
        T(
          'Pastdan boshlang: qisqa kesma $c$ bilan qanday burchak hosil qiladi?',
          'Начните снизу: какой угол образует короткий отрезок с $c$?',
          'Start from below: what angle does the short segment make with $c$?',
        ),
        T(
          "Chapdagi burchak uchidan parallel to'g'ri chiziq o'tkazing.",
          'Через вершину левого угла проведите параллельную прямую.',
          'Draw a parallel line through the vertex of the left angle.',
        ),
        T(
          "Bir tomonli burchaklar yig'indisi $180^\\circ$: $x+60^\\circ=180^\\circ$.",
          'Сумма односторонних углов $180^\\circ$: $x+60^\\circ=180^\\circ$.',
          'Co-interior angles add up to $180^\\circ$: $x+60^\\circ=180^\\circ$.',
        ),
      ),
      '180-(120-(180-60-(180-120)))',
      '120',
    ),
    {
      figure: {
        alt: {
          uz: "Uchta parallel to'g'ri chiziq a, b, c va ular orasidagi siniq chiziq: burchaklar x, 120°, 60°, 120°",
          ru: 'Три параллельные прямые a, b, c и ломаная между ними с углами x, 120°, 60°, 120°',
          en: 'Three parallel lines a, b, c and a broken line between them with angles x, 120°, 60°, 120°',
        },
        items: [
          { t: 'seg', a: [-0.5, 0], b: [8, 0] },
          { t: 'seg', a: [-0.5, -8.66], b: [8, -8.66] },
          { t: 'seg', a: [3.9, -5.196], b: [8, -5.196] },
          { t: 'seg', a: [2.5, 0], b: [0, -4.33] },
          { t: 'seg', a: [0, -4.33], b: [2.5, -8.66] },
          { t: 'seg', a: [2.5, -8.66], b: [4.5, -5.196] },
          { t: 'angle', v: [2.5, 0], a: [8, 0], b: [0, -4.33], s: 'x' },
          { t: 'angle', v: [0, -4.33], a: [2.5, 0], b: [2.5, -8.66], s: '120°' },
          { t: 'angle', v: [2.5, -8.66], a: [0, -4.33], b: [4.5, -5.196], s: '60°' },
          { t: 'angle', v: [4.5, -5.196], a: [8, -5.196], b: [2.5, -8.66], s: '120°' },
          { t: 'text', at: [8, 0], s: 'a', pos: 'e' },
          { t: 'text', at: [8, -5.196], s: 'b', pos: 'e' },
          { t: 'text', at: [8, -8.66], s: 'c', pos: 'e' },
        ],
      },
    },
  ),
  past(
    34,
    'att-polyhedra',
    3,
    mc(
      T(
        "Muntazam uchburchakli piramidaning apofemasi $6$ ga teng, yon yog'i asos tekisligi bilan $60^\\circ$ burchak hosil qiladi. Yon sirtini toping.",
        'Апофема правильной треугольной пирамиды равна $6$, боковая грань наклонена к плоскости основания под углом $60^\\circ$. Найдите площадь боковой поверхности.',
        'The slant height of a regular triangular pyramid is $6$, and a lateral face makes a $60^\\circ$ angle with the base plane. Find the lateral area.',
      ),
      '$54\\sqrt{3}$',
      ['$6\\sqrt{3}$', '$18\\sqrt{3}$', '$27\\sqrt{3}$'],
      [
        T(
          "Balandlik, apofema va asosga ichki chizilgan aylana radiusi to'g'ri burchakli uchburchak hosil qiladi: $r=6\\cos 60^\\circ=3$.",
          'Высота, апофема и радиус вписанной в основание окружности образуют прямоугольный треугольник: $r=6\\cos 60^\\circ=3$.',
          'The height, the slant height and the inradius of the base form a right triangle: $r=6\\cos 60^\\circ=3$.',
        ),
        T(
          'Muntazam uchburchakda $r=\\frac{a\\sqrt{3}}{6}$, demak $a=\\frac{6\\cdot 3}{\\sqrt{3}}=6\\sqrt{3}$.',
          'В правильном треугольнике $r=\\frac{a\\sqrt{3}}{6}$, значит $a=\\frac{6\\cdot 3}{\\sqrt{3}}=6\\sqrt{3}$.',
          'In an equilateral triangle $r=\\frac{a\\sqrt{3}}{6}$, so $a=\\frac{6\\cdot 3}{\\sqrt{3}}=6\\sqrt{3}$.',
        ),
        T(
          '$S_{yon}=\\frac{1}{2}\\cdot 3a\\cdot 6=\\frac{1}{2}\\cdot 18\\sqrt{3}\\cdot 6=54\\sqrt{3}$',
          '$S_{\\text{бок}}=\\frac{1}{2}\\cdot 3a\\cdot 6=\\frac{1}{2}\\cdot 18\\sqrt{3}\\cdot 6=54\\sqrt{3}$',
          '$S_{lat}=\\frac{1}{2}\\cdot 3a\\cdot 6=\\frac{1}{2}\\cdot 18\\sqrt{3}\\cdot 6=54\\sqrt{3}$',
        ),
      ],
      H(
        T(
          '$60^\\circ$ — apofema va uning asosdagi proyeksiyasi orasidagi burchak.',
          '$60^\\circ$ — угол между апофемой и её проекцией на основание.',
          '$60^\\circ$ is the angle between the slant height and its projection on the base.',
        ),
        T(
          'Apofemaning proyeksiyasi — asosga ichki chizilgan aylana radiusi. Undan asos tomonini toping.',
          'Проекция апофемы — радиус вписанной окружности основания. Найдите по нему сторону.',
          'The projection is the inradius of the base. Find the side from it.',
        ),
        T(
          '$a=6\\sqrt{3}$, yon sirt — uchta uchburchak: $3\\cdot\\frac{1}{2}\\cdot a\\cdot 6$.',
          '$a=6\\sqrt{3}$, боковая поверхность — три треугольника: $3\\cdot\\frac{1}{2}\\cdot a\\cdot 6$.',
          '$a=6\\sqrt{3}$; the lateral surface is three triangles: $3\\cdot\\frac{1}{2}\\cdot a\\cdot 6$.',
        ),
      ),
      '(lambda r: 3*sqrt(3)*r**2/cos(pi/3))(6*cos(pi/3))',
      '54*sqrt(3)',
    ),
  ),
  past(
    35,
    'att-probability',
    3,
    mcf(
      T(
        "Shifoxonaga kelgan bemorlarning $50\\%$ i $K$, $30\\%$ i $L$, $20\\%$ i $M$ kasallik bilan keladi. Tuzalish ehtimollari mos ravishda $0{,}7$, $0{,}8$ va $0{,}9$. Tasodifiy bemor to'liq tuzaldi. Uning $K$ kasallik bilan kelgan bo'lish ehtimolini toping.",
        'В больницу поступают $50\\%$ больных с болезнью $K$, $30\\%$ — с $L$, $20\\%$ — с $M$. Вероятности выздоровления равны соответственно $0{,}7$, $0{,}8$ и $0{,}9$. Случайный больной полностью выздоровел. Найдите вероятность того, что он поступил с болезнью $K$.',
        'A hospital receives $50\\%$ of its patients with disease $K$, $30\\%$ with $L$ and $20\\%$ with $M$. The recovery probabilities are $0.7$, $0.8$ and $0.9$ respectively. A random patient has fully recovered. Find the probability that the patient had disease $K$.',
      ),
      [5, 11],
      [
        [7, 11],
        [10, 11],
        [3, 11],
      ],
      [
        M('$P(K)P(A\\mid K)=0{,}5\\cdot 0{,}7=0{,}35$'),
        M(
          '$P(L)P(A\\mid L)=0{,}3\\cdot 0{,}8=0{,}24,\\quad P(M)P(A\\mid M)=0{,}2\\cdot 0{,}9=0{,}18$',
        ),
        T(
          "Tuzalishning to'la ehtimoli: $P(A)=0{,}35+0{,}24+0{,}18=0{,}77$.",
          'Полная вероятность выздоровления: $P(A)=0{,}35+0{,}24+0{,}18=0{,}77$.',
          'Total probability of recovery: $P(A)=0.35+0.24+0.18=0.77$.',
        ),
        T(
          'Bayes formulasi: $P(K\\mid A)=\\frac{0{,}35}{0{,}77}=\\frac{5}{11}$.',
          'Формула Байеса: $P(K\\mid A)=\\frac{0{,}35}{0{,}77}=\\frac{5}{11}$.',
          "Bayes' formula: $P(K\\mid A)=\\frac{0.35}{0.77}=\\frac{5}{11}$.",
        ),
      ],
      H(
        T(
          '$1000$ ta bemorni tasavvur qiling: har bir kasallikdan nechtasi tuzaladi?',
          'Представьте $1000$ больных: сколько выздоровеет с каждой болезнью?',
          'Imagine $1000$ patients: how many recover from each disease?',
        ),
        T(
          "Bayes formulasi: kerakli hol ehtimolini tuzalishning to'la ehtimoliga bo'ling.",
          'Формула Байеса: вероятность нужного случая делим на полную вероятность выздоровления.',
          "Bayes' formula: divide the probability of the wanted case by the total probability of recovery.",
        ),
        M('$\\frac{0{,}5\\cdot 0{,}7}{0{,}5\\cdot 0{,}7+0{,}3\\cdot 0{,}8+0{,}2\\cdot 0{,}9}$'),
      ),
      '(lambda a,b,c: Rational(a,a+b+c))(500*7//10,300*8//10,200*9//10)',
    ),
  ),
  past(
    36,
    'att-probability',
    3,
    mc(
      T(
        "Har bir o'qning nishonga tegish ehtimoli $0{,}6$. Ikki ovchining har biri ikkitadan o'q uzdi. $4$ ta o'qdan roppa-rosa bittasi nishonga tegish ehtimolini toping.",
        'Вероятность попадания при каждом выстреле $0{,}6$. Каждый из двух охотников сделал по два выстрела. Найдите вероятность того, что из $4$ выстрелов в цель попал ровно один.',
        'Each shot hits the target with probability $0.6$. Each of two hunters fires twice. Find the probability that exactly one of the $4$ shots hits the target.',
      ),
      oM('$0{,}1536$'),
      [oM('$0{,}0644$'), oM('$0{,}2046$'), oM('$0{,}1784$')],
      [
        T(
          "$4$ ta bog'liq bo'lmagan tajriba: $p=0{,}6$, $q=1-0{,}6=0{,}4$.",
          'Это $4$ независимых испытания: $p=0{,}6$, $q=1-0{,}6=0{,}4$.',
          'These are $4$ independent trials with $p=0.6$, $q=1-0.6=0.4$.',
        ),
        T(
          'Bernulli formulasi: $P_4(1)=C_4^1\\cdot p\\cdot q^3$.',
          'Формула Бернулли: $P_4(1)=C_4^1\\cdot p\\cdot q^3$.',
          "Bernoulli's formula: $P_4(1)=\\binom{4}{1}\\cdot p\\cdot q^3$.",
        ),
        M('$P_4(1)=4\\cdot 0{,}6\\cdot 0{,}4^3=2{,}4\\cdot 0{,}064=0{,}1536$'),
      ],
      H(
        T(
          "Jami nechta o'q uzilgan? Ular bir-biriga bog'liq emas.",
          'Сколько всего выстрелов? Они независимы.',
          'How many shots are there in all? They are independent.',
        ),
        T(
          "Bernulli formulasini qo'llang: bitta tegish, uchta xato.",
          'Примените формулу Бернулли: одно попадание, три промаха.',
          "Use Bernoulli's formula: one hit and three misses.",
        ),
        M('$4\\cdot 0{,}6\\cdot 0{,}4^3$'),
      ),
      '((Rational(2,5)+Rational(3,5)*x)**4).expand().coeff(x,1)',
      '96/625',
    ),
  ),
  past(
    37,
    'att-numbers',
    3,
    mc(
      T(
        "$xy=165$, $x$ va $y$ — o'zaro tub natural sonlar. $\\frac{\\text{EKUB}(x;y)+\\text{EKUK}(x;y)}{x+y}$ ning eng katta qiymatini toping.",
        '$xy=165$, $x$ и $y$ — взаимно простые натуральные числа. Найдите наибольшее значение $\\frac{\\text{НОД}(x;y)+\\text{НОК}(x;y)}{x+y}$.',
        '$xy=165$, where $x$ and $y$ are coprime natural numbers. Find the largest value of $\\frac{\\gcd(x,y)+\\operatorname{lcm}(x,y)}{x+y}$.',
      ),
      '$6\\frac{5}{13}$',
      ['$5\\frac{4}{13}$', '$7\\frac{8}{13}$', '$4\\frac{4}{13}$'],
      [
        T(
          "O'zaro tub sonlar uchun EKUB $=1$, EKUK $=xy=165$. Surat doim $166$.",
          'Для взаимно простых чисел НОД $=1$, НОК $=xy=165$. Числитель всегда $166$.',
          'For coprime numbers the GCD is $1$ and the LCM is $xy=165$. The numerator is always $166$.',
        ),
        T(
          "Kasr eng katta bo'lishi uchun $x+y$ eng kichik bo'lishi kerak. $165=3\\cdot 5\\cdot 11$ juftliklari: $1+165$, $3+55$, $5+33$, $11+15$.",
          'Дробь наибольшая, когда $x+y$ наименьшая. Пары для $165=3\\cdot 5\\cdot 11$: $1+165$, $3+55$, $5+33$, $11+15$.',
          'The fraction is largest when $x+y$ is smallest. The pairs for $165=3\\cdot 5\\cdot 11$ are $1+165$, $3+55$, $5+33$, $11+15$.',
        ),
        S('$\\min(x+y)=11+15=26$'),
        S('$\\frac{166}{26}=\\frac{83}{13}=6\\frac{5}{13}$'),
      ],
      H(
        T(
          "O'zaro tub sonlarning EKUB va EKUK i nimaga teng?",
          'Чему равны НОД и НОК взаимно простых чисел?',
          'What are the GCD and LCM of coprime numbers?',
        ),
        T(
          "Surat o'zgarmas, demak maxraj eng kichik bo'lishi kerak.",
          'Числитель постоянен, значит знаменатель должен быть наименьшим.',
          'The numerator is constant, so the denominator must be as small as possible.',
        ),
        T(
          '$x=11$, $y=15$: $\\frac{1+165}{26}$.',
          '$x=11$, $y=15$: $\\frac{1+165}{26}$.',
          '$x=11$, $y=15$: $\\frac{1+165}{26}$.',
        ),
      ),
      'max([(Integer(a).gcd(165//a)+Integer(a).lcm(165//a))/(a+165//a) for a in [1,3,5,11,15,33,55,165]])',
      '83/13',
    ),
  ),
  past(
    38,
    'att-integral',
    4,
    mc(
      T(
        "$y=2\\sqrt{x}$, $y=1$ va $x=0$ chiziqlar bilan chegaralangan shakl $Ox$ o'qi atrofida aylantirilgan. Hosil bo'lgan jism hajmini toping.",
        'Фигуру, ограниченную линиями $y=2\\sqrt{x}$, $y=1$ и $x=0$, вращают вокруг оси $Ox$. Найдите объём полученного тела.',
        'The region bounded by $y=2\\sqrt{x}$, $y=1$ and $x=0$ is rotated about the $Ox$ axis. Find the volume of the solid.',
      ),
      '$\\frac{\\pi}{8}$',
      ['$\\frac{\\pi}{4}$', '$\\frac{\\pi}{2}$', '$\\frac{\\pi}{16}$'],
      [
        T(
          'Kesishish nuqtasi: $2\\sqrt{x}=1$, $x=\\frac{1}{4}$. Demak, $0\\le x\\le\\frac{1}{4}$.',
          'Точка пересечения: $2\\sqrt{x}=1$, $x=\\frac{1}{4}$. Значит, $0\\le x\\le\\frac{1}{4}$.',
          'Intersection: $2\\sqrt{x}=1$, $x=\\frac{1}{4}$. So $0\\le x\\le\\frac{1}{4}$.',
        ),
        T(
          "Shu oraliqda $y=1$ chiziq $y=2\\sqrt{x}$ dan yuqorida, shuning uchun jism ichi bo'sh: tashqi radius $1$, ichki radius $2\\sqrt{x}$.",
          'На этом отрезке прямая $y=1$ лежит выше $y=2\\sqrt{x}$, поэтому тело с полостью: внешний радиус $1$, внутренний $2\\sqrt{x}$.',
          'On this interval the line $y=1$ is above $y=2\\sqrt{x}$, so the solid is hollow: outer radius $1$, inner radius $2\\sqrt{x}$.',
        ),
        S('$V=\\pi\\int_0^{1/4}\\left(1^2-(2\\sqrt{x})^2\\right)dx=\\pi\\int_0^{1/4}(1-4x)\\,dx$'),
        S(
          '$V=\\pi\\left(x-2x^2\\right)\\Big|_0^{1/4}=\\pi\\left(\\frac{1}{4}-\\frac{1}{8}\\right)=\\frac{\\pi}{8}$',
        ),
      ],
      H(
        T(
          "Shaklni chizing: u $y=1$ va egri chiziq orasida, $Ox$ o'qiga tegmaydi.",
          'Нарисуйте фигуру: она между $y=1$ и кривой и не прилегает к оси $Ox$.',
          'Sketch the region: it lies between $y=1$ and the curve, not next to the $Ox$ axis.',
        ),
        T(
          'Hajm — ikki aylanish jismi hajmlarining ayirmasi: $V=\\pi\\int(y_1^2-y_2^2)\\,dx$.',
          'Объём — разность объёмов двух тел вращения: $V=\\pi\\int(y_1^2-y_2^2)\\,dx$.',
          'The volume is the difference of two solids of revolution: $V=\\pi\\int(y_1^2-y_2^2)\\,dx$.',
        ),
        S('$V=\\pi\\int_0^{1/4}(1-4x)\\,dx$'),
      ),
      '(2*pi*y*(y/2)**2).integrate((y,0,1))',
      'pi/8',
    ),
    {
      figure: {
        alt: {
          uz: "y=2√x egri chiziq, y=1 to'g'ri chiziq va Oy o'qi orasidagi bo'yalgan soha",
          ru: 'Закрашенная область между кривой y=2√x, прямой y=1 и осью Oy',
          en: 'The shaded region between the curve y=2√x, the line y=1 and the Oy axis',
        },
        items: [
          { t: 'axes', x: [-0.15, 0.8], y: [-0.2, 1.8], xl: 'x', yl: 'y' },
          { t: 'curve', p: [[0, 1], ...gr((x) => 2 * Math.sqrt(x), 0, 0.25, 40)], shade: true },
          { t: 'curve', p: gr((x) => 2 * Math.sqrt(x), 0, 0.65, 60) },
          { t: 'seg', a: [-0.1, 1], b: [0.75, 1] },
          { t: 'text', at: [0.6, 1.55], s: 'y = 2√x', pos: 'nw' },
          { t: 'text', at: [0.6, 1], s: 'y = 1', pos: 's' },
        ],
      },
    },
  ),
  past(
    39,
    'att-equations',
    4,
    mc(
      T(
        'Tengsizlikni yeching: $\\sqrt{-x^2+6x-5}>2x-8$.',
        'Решите неравенство: $\\sqrt{-x^2+6x-5}>2x-8$.',
        'Solve the inequality $\\sqrt{-x^2+6x-5}>2x-8$.',
      ),
      oM('$[1;4{,}6)$'),
      [oM('$[4;5]$'), oM('$[4;4{,}6)$'), oM('$(3;4{,}6)$')],
      [
        T(
          "Aniqlanish sohasi: $-x^2+6x-5\\ge 0$, ya'ni $1\\le x\\le 5$.",
          'Область определения: $-x^2+6x-5\\ge 0$, то есть $1\\le x\\le 5$.',
          'Domain: $-x^2+6x-5\\ge 0$, i.e. $1\\le x\\le 5$.',
        ),
        T(
          '$1\\le x<4$ da $2x-8<0$, chap tomon esa manfiy emas: tengsizlik bajariladi.',
          'При $1\\le x<4$ $2x-8<0$, а левая часть неотрицательна: неравенство верно.',
          'For $1\\le x<4$ we have $2x-8<0$ while the left side is non-negative, so the inequality holds.',
        ),
        T(
          "$4\\le x\\le 5$ da kvadratga ko'taramiz: $-x^2+6x-5>4x^2-32x+64$, $5x^2-38x+69<0$, ildizlari $3$ va $4{,}6$. Demak, $4\\le x<4{,}6$.",
          'При $4\\le x\\le 5$ возводим в квадрат: $-x^2+6x-5>4x^2-32x+64$, $5x^2-38x+69<0$, корни $3$ и $4{,}6$. Значит, $4\\le x<4{,}6$.',
          'For $4\\le x\\le 5$ square both sides: $-x^2+6x-5>4x^2-32x+64$, $5x^2-38x+69<0$ with roots $3$ and $4.6$. So $4\\le x<4.6$.',
        ),
        T(
          'Birlashtiramiz: $x\\in[1;4{,}6)$.',
          'Объединяем: $x\\in[1;4{,}6)$.',
          'The union is $x\\in[1,4.6)$.',
        ),
      ],
      H(
        T(
          "O'ng tomon manfiy bo'lgan holni alohida ko'ring.",
          'Отдельно рассмотрите случай отрицательной правой части.',
          'Treat separately the case when the right side is negative.',
        ),
        T(
          "$x\\ge 4$ bo'lganda ikkala tomon manfiy emas, kvadratga ko'tarish mumkin.",
          'При $x\\ge 4$ обе части неотрицательны, можно возводить в квадрат.',
          'For $x\\ge 4$ both sides are non-negative and may be squared.',
        ),
        T(
          "$5x^2-38x+69<0$ yechimini aniqlanish sohasi bilan kesishtiring va $[1;4)$ ni qo'shing.",
          'Пересеките решение $5x^2-38x+69<0$ с областью определения и добавьте $[1;4)$.',
          'Intersect the solution of $5x^2-38x+69<0$ with the domain and add $[1,4)$.',
        ),
      ),
      'min(solve(-x**2+6*x-5,x))+max(solve(-x**2+6*x-5-(2*x-8)**2,x))',
      '28/5',
    ),
  ),
  past(
    40,
    'att-combinatorics',
    4,
    mcn(
      T(
        "$8$ nafar yo'lovchi bir vaqtda ikki qayiqqa joylashadi: biri $4$ o'rinli, ikkinchisi $6$ o'rinli. Kim qaysi qayiqda bo'lishini necha xil usulda taqsimlash mumkin?",
        '$8$ пассажиров одновременно размещаются в двух лодках: одна на $4$ места, другая на $6$ мест. Сколькими способами можно распределить, кто в какой лодке поедет?',
        '$8$ passengers get into two boats at the same time: one has $4$ seats, the other has $6$. In how many ways can it be decided who goes in which boat?',
      ),
      154,
      [45, 70, 126],
      [
        T(
          "$4$ o'rinli qayiqda $k$ kishi, ikkinchisida $8-k$ kishi bo'lsin: $k\\le 4$ va $8-k\\le 6$. Demak, $k=2,\\ 3,\\ 4$.",
          'Пусть в лодке на $4$ места $k$ человек, во второй $8-k$: $k\\le 4$ и $8-k\\le 6$. Значит, $k=2,\\ 3,\\ 4$.',
          'Let the $4$-seat boat carry $k$ people and the other $8-k$: $k\\le 4$ and $8-k\\le 6$. So $k=2,\\ 3,\\ 4$.',
        ),
        T(
          'Har bir $k$ uchun kichik qayiqqa odam tanlash yetarli: $C_8^k$ usul.',
          'Для каждого $k$ достаточно выбрать людей в малую лодку: $C_8^k$ способов.',
          'For each $k$ it is enough to choose the people for the small boat: $\\binom{8}{k}$ ways.',
        ),
        T(
          '$C_8^2+C_8^3+C_8^4=28+56+70=154$',
          '$C_8^2+C_8^3+C_8^4=28+56+70=154$',
          '$\\binom{8}{2}+\\binom{8}{3}+\\binom{8}{4}=28+56+70=154$',
        ),
      ],
      H(
        T(
          "Kichik qayiqda kamida nechta odam bo'lishi shart?",
          'Сколько человек минимум должно быть в малой лодке?',
          'What is the least number of people in the small boat?',
        ),
        T(
          "Hollarni kichik qayiqdagi odamlar soni bo'yicha ajrating va qo'shing.",
          'Разберите случаи по числу людей в малой лодке и сложите.',
          'Split into cases by the number of people in the small boat and add.',
        ),
        T(
          '$C_8^2+C_8^3+C_8^4$',
          '$C_8^2+C_8^3+C_8^4$',
          '$\\binom{8}{2}+\\binom{8}{3}+\\binom{8}{4}$',
        ),
      ),
      '(lambda R: [(a+b+c+d+e+f+g+h<=4 and 8-a-b-c-d-e-f-g-h<=6) for a in R for b in R for c in R for d in R for e in R for f in R for g in R for h in R].count(True))([0,1])',
    ),
  ),
];
