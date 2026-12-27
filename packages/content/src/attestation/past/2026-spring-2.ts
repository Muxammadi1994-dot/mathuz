/** Attestation, spring 2026 (27–29 April, retakes in May): questions 22–40. */
import type { Figure, FigureItem, Pt } from '../../figure';
import { H, S, T, mcf, mcn } from '../../programs/bank-kit';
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
/** SymPy text: sum of a list */
const sumL = (list: string) =>
  `(lambda g, t: g(g, t))(lambda g, t: 0 if t == [] else t[0] + g(g, t[1:]), ${list})`;
export const spring2026b: PastItem[] = [
  past(
    22,
    'att-probability',
    4,
    mc(
      T(
        "Ali, Behruz va Usmon quvlashmachoq o'ynaydi, har galda bir o'yinchi boshqasini quvlaydi va navbat quvlangan o'yinchiga o'tadi. Ali $60\\%$ ehtimol bilan Behruzni, $40\\%$ bilan Usmonni; Behruz $80\\%$ bilan Alini, $20\\%$ bilan Usmonni; Usmon $40\\%$ bilan Alini, $60\\%$ bilan Behruzni quvlaydi. Birinchi galda Ali quvlaydi. To'rtinchi galda yana Ali quvlashi ehtimolini toping.",
        'Али, Бехруз и Усмон играют в догонялки: в каждом туре один игрок гонится за другим, и очередь переходит к тому, за кем гнались. Али выбирает Бехруза с вероятностью $60\\%$, Усмона — $40\\%$; Бехруз выбирает Али — $80\\%$, Усмона — $20\\%$; Усмон выбирает Али — $40\\%$, Бехруза — $60\\%$. Первым гонится Али. Найдите вероятность того, что в четвёртом туре снова гонится Али.',
        'Ali, Behruz and Usmon play tag: in each round one player chases another and the turn passes to the chased player. Ali chases Behruz with probability $60\\%$ and Usmon with $40\\%$; Behruz chases Ali with $80\\%$ and Usmon with $20\\%$; Usmon chases Ali with $40\\%$ and Behruz with $60\\%$. Ali starts. Find the probability that Ali is the chaser again in the fourth round.',
      ),
      opt('$0{,}24$', '$0{,}24$', '$0.24$'),
      [
        opt('$0{,}25$', '$0{,}25$', '$0.25$'),
        opt('$0{,}32$', '$0{,}32$', '$0.32$'),
        opt('$0{,}64$', '$0{,}64$', '$0.64$'),
      ],
      [
        T(
          "To'rtinchi galda Ali bo'lishi uchun navbat uch marta o'tadi: Ali → ? → ? → Ali. Hech kim o'zini quvlamaydi, demak uchinchi galda ham, ikkinchi galda ham Ali emas.",
          'Чтобы в четвёртом туре был Али, очередь переходит трижды: Али → ? → ? → Али. Никто не гонится за собой, значит ни во втором, ни в третьем туре Али нет.',
          'For Ali to have the fourth turn the turn passes three times: Ali → ? → ? → Ali. Nobody chases himself, so Ali has neither the second nor the third turn.',
        ),
        T(
          'Ali → Behruz → Usmon → Ali: $0{,}6\\cdot 0{,}2\\cdot 0{,}4=0{,}048$.',
          'Али → Бехруз → Усмон → Али: $0{,}6\\cdot 0{,}2\\cdot 0{,}4=0{,}048$.',
          'Ali → Behruz → Usmon → Ali: $0.6\\cdot 0.2\\cdot 0.4=0.048$.',
        ),
        T(
          'Ali → Usmon → Behruz → Ali: $0{,}4\\cdot 0{,}6\\cdot 0{,}8=0{,}192$.',
          'Али → Усмон → Бехруз → Али: $0{,}4\\cdot 0{,}6\\cdot 0{,}8=0{,}192$.',
          'Ali → Usmon → Behruz → Ali: $0.4\\cdot 0.6\\cdot 0.8=0.192$.',
        ),
        T('$0{,}048+0{,}192=0{,}24$', '$0{,}048+0{,}192=0{,}24$', '$0.048+0.192=0.24$'),
      ],
      H(
        T(
          "Navbat o'tishlarini zanjir ko'rinishida yozing.",
          'Запишите переходы очереди в виде цепочки.',
          'Write the passes of the turn as a chain.',
        ),
        T(
          "Uchta o'tishda Alidan Aliga qaytadigan faqat ikkita zanjir bor.",
          'За три перехода из Али в Али ведут только две цепочки.',
          'Only two chains lead from Ali back to Ali in three passes.',
        ),
        T(
          '$0{,}6\\cdot 0{,}2\\cdot 0{,}4+0{,}4\\cdot 0{,}6\\cdot 0{,}8$',
          '$0{,}6\\cdot 0{,}2\\cdot 0{,}4+0{,}4\\cdot 0{,}6\\cdot 0{,}8$',
          '$0.6\\cdot 0.2\\cdot 0.4+0.4\\cdot 0.6\\cdot 0.8$',
        ),
      ),
      '(lambda p: (lambda g: g(g, 0, 3))(lambda g, s, n: Integer(1 if s == 0 else 0) if n == 0 else p[s][0]*g(g, 0, n-1) + p[s][1]*g(g, 1, n-1) + p[s][2]*g(g, 2, n-1)))([[0,3,2],[4,0,1],[2,3,0]])/125',
      '6/25',
    ),
  ),
  past(
    23,
    'att-derivative',
    3,
    mcf(
      T(
        "$f(x)=\\sqrt{\\frac{1-x}{1-x^2}}$ bo'lsa, $f'(0)$ ni toping.",
        "Дана функция $f(x)=\\sqrt{\\frac{1-x}{1-x^2}}$. Найдите $f'(0)$.",
        "Given $f(x)=\\sqrt{\\frac{1-x}{1-x^2}}$, find $f'(0)$.",
      ),
      [-1, 2],
      [
        [1, 2],
        [-1, 1],
        [1, 1],
      ],
      [
        T(
          '$1-x^2=(1-x)(1+x)$, demak $x=0$ atrofida $f(x)=\\frac{1}{\\sqrt{1+x}}=(1+x)^{-\\frac{1}{2}}$.',
          '$1-x^2=(1-x)(1+x)$, поэтому вблизи $x=0$ $f(x)=\\frac{1}{\\sqrt{1+x}}=(1+x)^{-\\frac{1}{2}}$.',
          '$1-x^2=(1-x)(1+x)$, so near $x=0$ $f(x)=\\frac{1}{\\sqrt{1+x}}=(1+x)^{-\\frac{1}{2}}$.',
        ),
        S("$f'(x)=-\\frac{1}{2}(1+x)^{-\\frac{3}{2}}$"),
        S("$f'(0)=-\\frac{1}{2}$"),
      ],
      H(
        T(
          'Hosila olishdan oldin kasrni qisqartiring.',
          'Сократите дробь до дифференцирования.',
          'Reduce the fraction before differentiating.',
        ),
        S('$1-x^2=(1-x)(1+x)$'),
        S("$f(x)=(1+x)^{-\\frac{1}{2}},\\quad f'(x)=-\\frac{1}{2}(1+x)^{-\\frac{3}{2}}$"),
      ),
      'sqrt((1 - x)/(1 - x**2)).diff(x).subs(x, 0)',
    ),
  ),
  past(
    24,
    'att-round-solids',
    2,
    mcn(
      T(
        "Silindr shaklidagi idishda $2000$ sm³ suv bor, suv balandligi $16$ sm. Suvga detal tashlandi, u to'liq botdi va suv $12$ sm ko'tarildi. Detal hajmini (sm³) toping.",
        'В цилиндрическом сосуде $2000$ см³ воды, высота воды $16$ см. В воду опустили деталь, она погрузилась полностью, и уровень поднялся на $12$ см. Найдите объём детали (см³).',
        'A cylindrical vessel holds $2000$ cm³ of water, $16$ cm deep. A part is dropped in, it sinks completely and the level rises by $12$ cm. Find the volume of the part (cm³).',
      ),
      1500,
      [750, 850, 1200],
      [
        T(
          'Asos yuzi: $S=\\frac{2000}{16}=125$ sm².',
          'Площадь основания: $S=\\frac{2000}{16}=125$ см².',
          'The base area is $S=\\frac{2000}{16}=125$ cm².',
        ),
        T(
          'Detal hajmi siqib chiqarilgan suv hajmiga teng: $125\\cdot 12=1500$ sm³.',
          'Объём детали равен объёму вытесненной воды: $125\\cdot 12=1500$ см³.',
          'The volume of the part equals the displaced water: $125\\cdot 12=1500$ cm³.',
        ),
      ],
      H(
        T(
          'Suv hajmi va balandligidan idish asosining yuzini toping.',
          'По объёму и высоте воды найдите площадь основания.',
          'Find the base area from the volume and depth of the water.',
        ),
        T(
          "Ko'tarilgan qatlam hajmi detal hajmiga teng.",
          'Объём поднявшегося слоя равен объёму детали.',
          'The volume of the added layer equals the volume of the part.',
        ),
        S('$\\frac{2000}{16}\\cdot 12$'),
      ),
      'solve(Eq(x/12, Rational(2000, 16)), x)[0]',
    ),
  ),
  past(
    25,
    'att-quadrilaterals',
    4,
    mc(
      T(
        "$ABCD$ to'rtburchakda $AB=6$, $AD=DC=5$, $\\angle B=\\angle C=45^\\circ$ (rasm). $BC$ ni toping.",
        'В четырёхугольнике $ABCD$ $AB=6$, $AD=DC=5$, $\\angle B=\\angle C=45^\\circ$ (рисунок). Найдите $BC$.',
        'In quadrilateral $ABCD$ $AB=6$, $AD=DC=5$, $\\angle B=\\angle C=45^\\circ$ (see the picture). Find $BC$.',
      ),
      '$9\\sqrt{2}$',
      ['$8$', '$9$', '$8\\sqrt{2}$'],
      [
        T(
          '$A$ va $D$ dan $BC$ ga $AH$ va $DK$ balandliklarni tushiramiz: $AH=BH=\\frac{6}{\\sqrt{2}}=3\\sqrt{2}$, $DK=KC=\\frac{5}{\\sqrt{2}}=\\frac{5\\sqrt{2}}{2}$.',
          'Опустим на $BC$ высоты $AH$ и $DK$: $AH=BH=\\frac{6}{\\sqrt{2}}=3\\sqrt{2}$, $DK=KC=\\frac{5}{\\sqrt{2}}=\\frac{5\\sqrt{2}}{2}$.',
          'Drop the heights $AH$ and $DK$ to $BC$: $AH=BH=\\frac{6}{\\sqrt{2}}=3\\sqrt{2}$, $DK=KC=\\frac{5}{\\sqrt{2}}=\\frac{5\\sqrt{2}}{2}$.',
        ),
        T(
          'Balandliklar farqi $3\\sqrt{2}-\\frac{5\\sqrt{2}}{2}=\\frac{\\sqrt{2}}{2}$.',
          'Разность высот $3\\sqrt{2}-\\frac{5\\sqrt{2}}{2}=\\frac{\\sqrt{2}}{2}$.',
          'The heights differ by $3\\sqrt{2}-\\frac{5\\sqrt{2}}{2}=\\frac{\\sqrt{2}}{2}$.',
        ),
        S(
          '$HK=\\sqrt{AD^2-\\left(\\frac{\\sqrt{2}}{2}\\right)^2}=\\sqrt{25-\\frac{1}{2}}=\\frac{7\\sqrt{2}}{2}$',
        ),
        S('$BC=3\\sqrt{2}+\\frac{7\\sqrt{2}}{2}+\\frac{5\\sqrt{2}}{2}=9\\sqrt{2}$'),
      ],
      H(
        T(
          '$A$ va $D$ dan $BC$ ga perpendikulyarlar tushiring.',
          'Опустите из $A$ и $D$ перпендикуляры на $BC$.',
          'Drop perpendiculars from $A$ and $D$ to $BC$.',
        ),
        T(
          "$45^\\circ$ li to'g'ri burchakli uchburchaklarda katetlar teng.",
          'В прямоугольных треугольниках с углом $45^\\circ$ катеты равны.',
          'In right triangles with a $45^\\circ$ angle the legs are equal.',
        ),
        S('$BC=BH+HK+KC,\\quad HK=\\sqrt{25-\\frac{1}{2}}$'),
      ),
      // extend BA and CD to a right isosceles triangle with leg s: (s - 6)^2 + (s - 5)^2 = 25
      'max(solve(Eq((s - 6)**2 + (s - 5)**2, 25), s))*sqrt(2)',
      '9*sqrt(2)',
    ),
    {
      figure: fig(
        "ABCD to'rtburchak: AB = 6, AD = 5, DC = 5, B va C burchaklar 45°",
        'Четырёхугольник ABCD: AB = 6, AD = 5, DC = 5, углы B и C по 45°',
        'Quadrilateral ABCD: AB = 6, AD = 5, DC = 5, angles B and C are 45°',
        [
          poly([
            [0, 0],
            [4.243, 4.243],
            [9.192, 3.536],
            [12.728, 0],
          ]),
          ang([0, 0], [4.243, 4.243], [12.728, 0], '45°'),
          ang([12.728, 0], [9.192, 3.536], [0, 0], '45°'),
          tx(4.243, 4.243, 'A', 'n'),
          tx(0, 0, 'B', 'sw'),
          tx(12.728, 0, 'C', 'se'),
          tx(9.192, 3.536, 'D', 'ne'),
          tx(2.12, 2.12, '6', 'nw'),
          tx(6.72, 3.89, '5', 'n'),
          tx(10.96, 1.77, '5', 'ne'),
        ],
      ),
    },
  ),
  past(
    26,
    'att-quadrilaterals',
    2,
    mc(
      T(
        "Har bir mulohazaning to'g'ri yoki noto'g'riligini aniqlang.\n1. Tekislikdagi ikkita turli nuqta orqali faqat bitta to'g'ri chiziq o'tkazish mumkin.\n2. Parallelogrammda $d_1^2+d_2^2=2(a^2+b^2)$ ($a$, $b$ — tomonlar, $d_1$, $d_2$ — diagonallar).\n3. Piramida hajmi $V=S\\cdot H$ formula bilan topiladi ($S$ — asos yuzi, $H$ — balandlik).",
        'Определите, верно ли каждое утверждение.\n1. Через две различные точки плоскости можно провести только одну прямую.\n2. В параллелограмме $d_1^2+d_2^2=2(a^2+b^2)$ ($a$, $b$ — стороны, $d_1$, $d_2$ — диагонали).\n3. Объём пирамиды вычисляют по формуле $V=S\\cdot H$ ($S$ — площадь основания, $H$ — высота).',
        'Decide whether each statement is true or false.\n1. Only one straight line passes through two different points of a plane.\n2. In a parallelogram $d_1^2+d_2^2=2(a^2+b^2)$ ($a$, $b$ are the sides, $d_1$, $d_2$ the diagonals).\n3. The volume of a pyramid is $V=S\\cdot H$ ($S$ is the base area, $H$ the height).',
      ),
      opt(
        "1 — to'g'ri, 2 — to'g'ri, 3 — noto'g'ri",
        '1 — верно, 2 — верно, 3 — неверно',
        '1 — true, 2 — true, 3 — false',
      ),
      [
        opt(
          "1 — to'g'ri, 2 — noto'g'ri, 3 — noto'g'ri",
          '1 — верно, 2 — неверно, 3 — неверно',
          '1 — true, 2 — false, 3 — false',
        ),
        opt(
          "1 — to'g'ri, 2 — noto'g'ri, 3 — to'g'ri",
          '1 — верно, 2 — неверно, 3 — верно',
          '1 — true, 2 — false, 3 — true',
        ),
        opt(
          "1 — noto'g'ri, 2 — to'g'ri, 3 — to'g'ri",
          '1 — неверно, 2 — верно, 3 — верно',
          '1 — false, 2 — true, 3 — true',
        ),
      ],
      [
        T(
          "1 — to'g'ri: bu to'g'ri chiziq haqidagi aksioma.",
          '1 — верно: это аксиома о прямой.',
          '1 is true: this is the axiom about a line.',
        ),
        T(
          "2 — to'g'ri. $\\vec{d_1}=\\vec a+\\vec b$, $\\vec{d_2}=\\vec a-\\vec b$: kvadratlarini qo'shsak, $2a^2+2b^2$ chiqadi.",
          '2 — верно. $\\vec{d_1}=\\vec a+\\vec b$, $\\vec{d_2}=\\vec a-\\vec b$: сложив их квадраты, получим $2a^2+2b^2$.',
          '2 is true. $\\vec{d_1}=\\vec a+\\vec b$, $\\vec{d_2}=\\vec a-\\vec b$: adding the squares gives $2a^2+2b^2$.',
        ),
        T(
          "3 — noto'g'ri: piramida uchun $V=\\frac{1}{3}SH$; $V=SH$ — prizma hajmi.",
          '3 — неверно: для пирамиды $V=\\frac{1}{3}SH$, а $V=SH$ — объём призмы.',
          '3 is false: for a pyramid $V=\\frac{1}{3}SH$; $V=SH$ is the volume of a prism.',
        ),
      ],
      H(
        T(
          "Har bir formulani darslikdagi bilan solishtiring, ko'paytuvchilarga e'tibor bering.",
          'Сравните каждую формулу с известной, обратите внимание на множители.',
          'Compare each formula with the known one and watch the factors.',
        ),
        T(
          "Diagonallar tengligini kvadrat misolida sinab ko'ring; hajmni prizma bilan solishtiring.",
          'Проверьте равенство с диагоналями на квадрате, а объём сравните с призмой.',
          'Test the diagonal identity on a square and compare the volume with a prism.',
        ),
        T(
          'Kvadratda: $d^2+d^2=4a^2$. Piramida hajmi prizmanikidan $3$ marta kichik.',
          'Для квадрата $d^2+d^2=4a^2$. Объём пирамиды в $3$ раза меньше объёма призмы.',
          'For a square $d^2+d^2=4a^2$. A pyramid has $3$ times less volume than the prism.',
        ),
      ),
    ),
  ),
  past(
    27,
    'att-quadrilaterals',
    4,
    mc(
      T(
        '$ABCD$ teng yonli trapetsiyada $BC=6$, $AD=8$, $AB=CD$. $AE$ va $CF$ — $BD$ diagonalga tushirilgan perpendikulyarlar, $BE:FD=2:3$. $CF$ ni toping.',
        'В равнобедренной трапеции $ABCD$ $BC=6$, $AD=8$, $AB=CD$. $AE$ и $CF$ — перпендикуляры к диагонали $BD$, $BE:FD=2:3$. Найдите $CF$.',
        'In the isosceles trapezoid $ABCD$ $BC=6$, $AD=8$, $AB=CD$. $AE$ and $CF$ are perpendiculars to the diagonal $BD$, and $BE:FD=2:3$. Find $CF$.',
      ),
      '$\\sqrt{15}$',
      ['$\\frac{3\\sqrt{15}}{2}$', '$\\frac{3\\sqrt{5}}{2}$', '$2\\sqrt{5}$'],
      [
        T(
          '$BE=2t$, $FD=3t$, $EF=z$. $\\angle CBF=\\angle ADE$, demak $\\triangle CBF\\sim\\triangle ADE$: $\\frac{BF}{DE}=\\frac{BC}{AD}=\\frac{3}{4}$.',
          'Пусть $BE=2t$, $FD=3t$, $EF=z$. $\\angle CBF=\\angle ADE$, значит $\\triangle CBF\\sim\\triangle ADE$: $\\frac{BF}{DE}=\\frac{BC}{AD}=\\frac{3}{4}$.',
          'Let $BE=2t$, $FD=3t$, $EF=z$. $\\angle CBF=\\angle ADE$, so $\\triangle CBF\\sim\\triangle ADE$: $\\frac{BF}{DE}=\\frac{BC}{AD}=\\frac{3}{4}$.',
        ),
        S('$4(2t+z)=3(3t+z)\\Rightarrow z=t,\\quad BF=3t=FD$'),
        T(
          "$F$ — $BD$ ning o'rtasi va $CF\\perp BD$, demak $CD=BC=6$.",
          '$F$ — середина $BD$ и $CF\\perp BD$, значит $CD=BC=6$.',
          '$F$ is the midpoint of $BD$ and $CF\\perp BD$, so $CD=BC=6$.',
        ),
        T(
          'Balandlik: $h^2=6^2-\\left(\\frac{8-6}{2}\\right)^2=35$; $BD^2=35+7^2=84$, $BF^2=\\frac{84}{4}=21$.',
          'Высота: $h^2=6^2-\\left(\\frac{8-6}{2}\\right)^2=35$; $BD^2=35+7^2=84$, $BF^2=\\frac{84}{4}=21$.',
          'Height: $h^2=6^2-\\left(\\frac{8-6}{2}\\right)^2=35$; $BD^2=35+7^2=84$, $BF^2=\\frac{84}{4}=21$.',
        ),
        S('$CF=\\sqrt{BC^2-BF^2}=\\sqrt{36-21}=\\sqrt{15}$'),
      ],
      H(
        T(
          "$CBF$ va $ADE$ — o'xshash to'g'ri burchakli uchburchaklar.",
          '$CBF$ и $ADE$ — подобные прямоугольные треугольники.',
          '$CBF$ and $ADE$ are similar right triangles.',
        ),
        T(
          "$F$ nuqta $BD$ ni qanday bo'lishini toping, undan $CD$ ni aniqlang.",
          'Выясните, как точка $F$ делит $BD$, и найдите $CD$.',
          'Find how $F$ divides $BD$ and deduce $CD$.',
        ),
        S('$CD=6,\\quad BD^2=84,\\quad CF^2=36-21$'),
      ),
      // height from C in the isosceles triangle BCD with area 1/2*6*h
      '(lambda h: 6*h/sqrt(h**2 + 49))(sqrt(36 - 1))',
      'sqrt(15)',
    ),
    {
      figure: fig(
        'Teng yonli ABCD trapetsiya: BC = 6, AD = 8; AE va CF kesmalar BD diagonalga perpendikulyar',
        'Равнобедренная трапеция ABCD: BC = 6, AD = 8; AE и CF перпендикулярны диагонали BD',
        'Isosceles trapezoid ABCD: BC = 6, AD = 8; AE and CF are perpendicular to the diagonal BD',
        [
          poly([
            [0, 0],
            [1, 5.916],
            [7, 5.916],
            [8, 0],
          ]),
          sg([1, 5.916], [8, 0]),
          dash([0, 0], [3.333, 3.944]),
          dash([7, 5.916], [4.5, 2.958]),
          right([3.333, 3.944], [0, 0], [1, 5.916]),
          right([4.5, 2.958], [7, 5.916], [8, 0]),
          { t: 'tick', a: [0, 0], b: [1, 5.916] },
          { t: 'tick', a: [7, 5.916], b: [8, 0] },
          tx(0, 0, 'A', 'sw'),
          tx(1, 5.916, 'B', 'nw'),
          tx(7, 5.916, 'C', 'ne'),
          tx(8, 0, 'D', 'se'),
          tx(3.333, 3.944, 'E', 'ne'),
          tx(4.5, 2.958, 'F', 'sw'),
          tx(4, 5.916, '6', 'n'),
          tx(4, 0, '8', 's'),
        ],
      ),
    },
  ),
  past(
    28,
    'att-circles',
    2,
    mc(
      T(
        'Aylanada $AB$ vatar $6$ ga teng, $AnB$ yoy $120^\\circ$ (rasm). Aylana radiusini toping.',
        'В окружности хорда $AB$ равна $6$, дуга $AnB$ равна $120^\\circ$ (рисунок). Найдите радиус окружности.',
        'In a circle the chord $AB$ is $6$ and the arc $AnB$ is $120^\\circ$ (see the picture). Find the radius of the circle.',
      ),
      '$2\\sqrt{3}$',
      ['$3\\sqrt{2}$', '$6$', '$\\frac{2(\\sqrt{3}+\\sqrt{2})}{3}$'],
      [
        T(
          '$O$ — markaz. Yoy $120^\\circ$, demak $\\angle AOB=120^\\circ$, $OA=OB=R$.',
          '$O$ — центр. Дуга $120^\\circ$, значит $\\angle AOB=120^\\circ$, $OA=OB=R$.',
          'Let $O$ be the centre. The arc is $120^\\circ$, so $\\angle AOB=120^\\circ$ and $OA=OB=R$.',
        ),
        T(
          "$O$ dan $AB$ ga perpendikulyar vatarni va burchakni teng ikkiga bo'ladi: $\\frac{AB}{2}=R\\sin 60^\\circ$.",
          'Перпендикуляр из $O$ к $AB$ делит хорду и угол пополам: $\\frac{AB}{2}=R\\sin 60^\\circ$.',
          'The perpendicular from $O$ to $AB$ halves the chord and the angle: $\\frac{AB}{2}=R\\sin 60^\\circ$.',
        ),
        S('$R=\\frac{3}{\\frac{\\sqrt{3}}{2}}=\\frac{6}{\\sqrt{3}}=2\\sqrt{3}$'),
      ],
      H(
        T(
          'Yoy markaziy burchakni beradi.',
          'Дуга задаёт центральный угол.',
          'The arc gives the central angle.',
        ),
        T(
          "Teng yonli $AOB$ uchburchakda balandlik o'tkazing.",
          'Проведите высоту в равнобедренном треугольнике $AOB$.',
          'Draw the height of the isosceles triangle $AOB$.',
        ),
        S('$3=R\\sin 60^\\circ$'),
      ),
      // law of cosines in AOB
      '[r for r in solve(Eq(2*r**2 - 2*r**2*cos(2*pi/3), 36), r) if r > 0][0]',
      '2*sqrt(3)',
    ),
    {
      figure: fig(
        "Aylana va AB vatar, AB = 6; o'ng yuqoridagi AnB yoy 120°",
        'Окружность и хорда AB = 6; дуга AnB справа вверху равна 120°',
        'A circle with chord AB = 6; the arc AnB at the upper right is 120°',
        [
          { t: 'circle', c: [0, 0], r: 3.464 },
          sg(pol(3.464, 100), pol(3.464, -20)),
          dot([0, 0]),
          dot(pol(3.464, 100)),
          dot(pol(3.464, -20)),
          lb(pol(3.464, 100), 'A', 'n'),
          lb(pol(3.464, -20), 'B', 'e'),
          lb(pol(3.464, 40), 'n', 'ne'),
          lb(pol(1.732, 40), '6', 'ne'),
          tx(0, 0, 'O', 'sw'),
        ],
        220,
      ),
    },
  ),
  past(
    29,
    'att-triangles',
    2,
    mcn(
      T(
        'Rasmdagi ikki gorizontal chiziq parallel. $x$ burchakni (gradusda) toping.',
        'Две горизонтальные прямые на рисунке параллельны. Найдите угол $x$ (в градусах).',
        'The two horizontal lines in the picture are parallel. Find the angle $x$ (in degrees).',
      ),
      130,
      [120, 125, 135],
      [
        T(
          "Yuqoridagi chiziqni o'ngga davom ettiramiz — burchak uchi bilan birga uchburchak hosil bo'ladi.",
          'Продолжим верхнюю прямую вправо — вместе с вершиной угла получится треугольник.',
          'Extend the upper line to the right; together with the top vertex it forms a triangle.',
        ),
        T(
          "Parallel chiziqlarda bir tomonli ichki burchaklar yig'indisi $180^\\circ$: uchburchakning o'ng burchagi $180^\\circ-120^\\circ=60^\\circ$.",
          'Сумма односторонних углов при параллельных прямых $180^\\circ$: правый угол треугольника $180^\\circ-120^\\circ=60^\\circ$.',
          'Co-interior angles add up to $180^\\circ$: the right angle of the triangle at the line is $180^\\circ-120^\\circ=60^\\circ$.',
        ),
        T(
          '$x$ — uchburchakning tashqi burchagi: $x=70^\\circ+60^\\circ=130^\\circ$.',
          '$x$ — внешний угол треугольника: $x=70^\\circ+60^\\circ=130^\\circ$.',
          '$x$ is an exterior angle of the triangle: $x=70^\\circ+60^\\circ=130^\\circ$.',
        ),
      ],
      H(
        T(
          'Yuqori chiziqni davom ettirib, uchburchak hosil qiling.',
          'Продолжите верхнюю прямую и получите треугольник.',
          'Extend the upper line to form a triangle.',
        ),
        T(
          'Parallel chiziqlar va $120^\\circ$ li burchakdan uchburchakning ikkinchi burchagini toping.',
          'Из параллельности и угла $120^\\circ$ найдите второй угол треугольника.',
          'Use the parallel lines and the $120^\\circ$ angle to find the second angle of the triangle.',
        ),
        S('$x=70^\\circ+(180^\\circ-120^\\circ)$'),
      ),
      '180 - (180 - 70 - (180 - 120))',
    ),
    {
      figure: fig(
        'Siniq chiziq: yuqori gorizontal nur bilan x burchak, uchida 70°, pastki gorizontal nur bilan 120°',
        'Ломаная: угол x с верхним горизонтальным лучом, 70° при вершине, 120° с нижним горизонтальным лучом',
        'A broken line: angle x with the upper horizontal ray, 70° at the top, 120° with the lower horizontal ray',
        [
          sg([-5, 0], [0, 0]),
          sg([0, 0], [2.571, 3.064]),
          sg([2.571, 3.064], [6.071, -2.998]),
          sg([6.071, -2.998], [11, -2.998]),
          ang([0, 0], [2.571, 3.064], [-5, 0], 'x'),
          ang([2.571, 3.064], [0, 0], [6.071, -2.998], '70°'),
          ang([6.071, -2.998], [11, -2.998], [2.571, 3.064], '120°'),
        ],
        320,
      ),
    },
  ),
  past(
    30,
    'att-derivative',
    4,
    mcn(
      T(
        "Balandligi $9$ m bo'lgan ekran devorga osilgan, uning pastki cheti kuzatuvchi ko'zi sathidan $3$ m yuqorida (rasm). Kuzatuvchi devordan necha metr uzoqda tursa, ekranni eng katta $\\alpha$ burchak ostida ko'radi?",
        'Экран высотой $9$ м висит на стене, его нижний край на $3$ м выше уровня глаз зрителя (рисунок). На каком расстоянии от стены (в метрах) зритель видит экран под наибольшим углом $\\alpha$?',
        'A screen $9$ m high hangs on a wall; its lower edge is $3$ m above the eye level of a viewer (see the picture). At what distance from the wall (in metres) does the viewer see the screen at the largest angle $\\alpha$?',
      ),
      6,
      [4, 8, 9],
      [
        T(
          "Kuzatuvchi devordan $x$ m uzoqda. Pastki chet $\\operatorname{tg}\\beta=\\frac{3}{x}$, yuqori chet $\\operatorname{tg}(\\alpha+\\beta)=\\frac{12}{x}$ burchak ostida ko'rinadi.",
          'Пусть зритель на расстоянии $x$ м. Нижний край виден под углом $\\operatorname{tg}\\beta=\\frac{3}{x}$, верхний — $\\operatorname{tg}(\\alpha+\\beta)=\\frac{12}{x}$.',
          'Let the distance be $x$ m. The lower edge is seen at $\\tan\\beta=\\frac{3}{x}$, the upper one at $\\tan(\\alpha+\\beta)=\\frac{12}{x}$.',
        ),
        T(
          '$\\operatorname{tg}\\alpha=\\frac{\\frac{12}{x}-\\frac{3}{x}}{1+\\frac{36}{x^2}}=\\frac{9}{x+\\frac{36}{x}}$',
          '$\\operatorname{tg}\\alpha=\\frac{\\frac{12}{x}-\\frac{3}{x}}{1+\\frac{36}{x^2}}=\\frac{9}{x+\\frac{36}{x}}$',
          '$\\tan\\alpha=\\frac{\\frac{12}{x}-\\frac{3}{x}}{1+\\frac{36}{x^2}}=\\frac{9}{x+\\frac{36}{x}}$',
        ),
        T(
          "$x+\\frac{36}{x}\\ge 2\\sqrt{36}=12$, tenglik $x=6$ da. Maxraj eng kichik bo'lganda burchak eng katta: $x=6$ m.",
          '$x+\\frac{36}{x}\\ge 2\\sqrt{36}=12$, равенство при $x=6$. Угол наибольший, когда знаменатель наименьший: $x=6$ м.',
          '$x+\\frac{36}{x}\\ge 2\\sqrt{36}=12$ with equality at $x=6$. The angle is largest when the denominator is smallest: $x=6$ m.',
        ),
      ],
      H(
        T(
          'Burchakning tangensini masofa $x$ orqali yozing.',
          'Выразите тангенс угла через расстояние $x$.',
          'Express the tangent of the angle by the distance $x$.',
        ),
        T(
          "Ikki burchak ayirmasi tangensi formulasini qo'llang.",
          'Примените формулу тангенса разности.',
          'Use the tangent of a difference formula.',
        ),
        T(
          '$\\operatorname{tg}\\alpha=\\frac{9}{x+\\frac{36}{x}}$, $x+\\frac{36}{x}$ ni eng kichik qiling',
          '$\\operatorname{tg}\\alpha=\\frac{9}{x+\\frac{36}{x}}$, сделайте $x+\\frac{36}{x}$ наименьшим',
          '$\\tan\\alpha=\\frac{9}{x+\\frac{36}{x}}$, make $x+\\frac{36}{x}$ smallest',
        ),
      ),
      '[r for r in solve((9*x/(x**2 + 36)).diff(x), x) if r > 0][0]',
    ),
    {
      figure: fig(
        "Devorda 9 m li ekran, pasti ko'z sathidan 3 m yuqorida; kuzatuvchi devordan x masofada, ekran α burchak ostida ko'rinadi",
        'Экран 9 м на стене, низ на 3 м выше уровня глаз; зритель на расстоянии x, экран виден под углом α',
        'A 9 m screen on the wall, 3 m above eye level; the viewer is at distance x and sees it at angle α',
        [
          sg([0, 0], [0, 3]),
          sg([0, 3], [0, 12], { bold: true }),
          dash([0, 0], [8, 0]),
          sg([8, 0], [0, 3]),
          sg([8, 0], [0, 12]),
          right([0, 0], [8, 0], [0, 12]),
          ang([8, 0], [0, 12], [0, 3], 'α'),
          dot([8, 0]),
          tx(0, 1.5, '3', 'w'),
          tx(0, 7.5, '9', 'w'),
          tx(4, 0, 'x', 's'),
        ],
        220,
      ),
    },
  ),
  past(
    31,
    'att-integral',
    3,
    mc(
      T(
        "$A=\\int\\limits_{\\frac{\\pi}{6}}^{\\frac{\\pi}{4}}\\frac{2}{1-\\cos 2x}\\,dx$ bo'lsa, $(A+1)^2$ ni toping.",
        'Пусть $A=\\int\\limits_{\\frac{\\pi}{6}}^{\\frac{\\pi}{4}}\\frac{2}{1-\\cos 2x}\\,dx$. Найдите $(A+1)^2$.',
        'Let $A=\\int\\limits_{\\frac{\\pi}{6}}^{\\frac{\\pi}{4}}\\frac{2}{1-\\cos 2x}\\,dx$. Find $(A+1)^2$.',
      ),
      '$3$',
      ['$\\sqrt{3}-1$', '$\\sqrt{3}$', '$4-2\\sqrt{3}$'],
      [
        S('$1-\\cos 2x=2\\sin^2x\\Rightarrow\\frac{2}{1-\\cos 2x}=\\frac{1}{\\sin^2x}$'),
        T(
          '$A=-\\operatorname{ctg}x\\,\\Big|_{\\frac{\\pi}{6}}^{\\frac{\\pi}{4}}=-1+\\sqrt{3}$',
          '$A=-\\operatorname{ctg}x\\,\\Big|_{\\frac{\\pi}{6}}^{\\frac{\\pi}{4}}=-1+\\sqrt{3}$',
          '$A=-\\cot x\\,\\Big|_{\\frac{\\pi}{6}}^{\\frac{\\pi}{4}}=-1+\\sqrt{3}$',
        ),
        S('$(A+1)^2=(\\sqrt{3})^2=3$'),
      ],
      H(
        T(
          'Maxrajni yarim burchak formulasi bilan soddalashtiring.',
          'Упростите знаменатель по формуле половинного угла.',
          'Simplify the denominator with the half-angle formula.',
        ),
        S('$1-\\cos 2x=2\\sin^2x$'),
        T(
          "$A=-\\operatorname{ctg}\\frac{\\pi}{4}+\\operatorname{ctg}\\frac{\\pi}{6}$, so'ng $1$ qo'shib kvadratga oshiring",
          '$A=-\\operatorname{ctg}\\frac{\\pi}{4}+\\operatorname{ctg}\\frac{\\pi}{6}$, затем прибавьте $1$ и возведите в квадрат',
          '$A=-\\cot\\frac{\\pi}{4}+\\cot\\frac{\\pi}{6}$, then add $1$ and square',
        ),
      ),
      // substitution u = tan(x): dx/sin^2 x = du/u^2
      'expand(((1/u**2).integrate((u, tan(pi/6), tan(pi/4))) + 1)**2)',
      '3',
    ),
  ),
  past(
    32,
    'att-combinatorics',
    4,
    mcn(
      T(
        "Qiz otasining kompyuter parolini topmoqchi. Ota: «Parol — uch xonali natural son». Qiz: «$780$?» Ota: «Bu sondagi hech bir raqam parolda yo'q». Qiz: «$456$?» Ota: «Bu raqamlardan faqat bittasi parolda bor». Parolda raqamlar takrorlanishi mumkin. Qiz parolni ko'pi bilan necha urinishda albatta topadi?",
        'Дочь хочет узнать пароль компьютера отца. Отец: «Пароль — трёхзначное натуральное число». Дочь: «$780$?» Отец: «Ни одной цифры этого числа в пароле нет». Дочь: «$456$?» Отец: «Из этих цифр в пароле есть только одна». Цифры в пароле могут повторяться. За какое наибольшее число попыток дочь наверняка подберёт пароль?',
        "A girl wants to find the password of her father's computer. Father: 'It is a three-digit natural number.' Girl: '$780$?' Father: 'None of these digits is in the password.' Girl: '$456$?' Father: 'Only one of these digits is in the password.' Digits may repeat. In at most how many attempts will she certainly find the password?",
      ),
      183,
      [144, 147, 153],
      [
        T(
          "$7$, $8$, $0$ yo'q. Qolgan raqamlar: $1$, $2$, $3$, $9$ va $4$, $5$, $6$ dan aynan bittasi.",
          'Цифр $7$, $8$, $0$ нет. Остаются $1$, $2$, $3$, $9$ и ровно одна из $4$, $5$, $6$.',
          'There are no $7$, $8$, $0$. The remaining digits are $1$, $2$, $3$, $9$ and exactly one of $4$, $5$, $6$.',
        ),
        T(
          "Parolda, masalan, $4$ bor bo'lsin: raqamlar $\\{1,2,3,9,4\\}$ dan, jami $5^3=125$ ta; $4$ qatnashmaganlari $4^3=64$ ta.",
          'Пусть в пароле есть $4$: цифры из $\\{1,2,3,9,4\\}$, всего $5^3=125$ чисел; без $4$ — $4^3=64$.',
          'Suppose $4$ is in the password: digits from $\\{1,2,3,9,4\\}$ give $5^3=125$ numbers; $4^3=64$ of them have no $4$.',
        ),
        S('$125-64=61$'),
        T(
          '$5$ va $6$ uchun ham shunday: $3\\cdot 61=183$.',
          'Для $5$ и $6$ то же самое: $3\\cdot 61=183$.',
          'The same holds for $5$ and $6$: $3\\cdot 61=183$.',
        ),
      ],
      H(
        T(
          "Parolda qaysi raqamlar bo'lishi mumkinligini yozib chiqing.",
          'Выпишите цифры, которые могут быть в пароле.',
          'Write down the digits that may be in the password.',
        ),
        T(
          '$4$ qatnashgan sonlarni «hammasi minus $4$ siz» usulida sanang ($4$ takrorlanishi mumkin).',
          'Числа с цифрой $4$ сосчитайте как «все минус без $4$» ($4$ может повторяться).',
          "Count the numbers with a $4$ as 'all minus those without $4$' ($4$ may repeat).",
        ),
        S('$3\\cdot(5^3-4^3)$'),
      ),
      '(lambda D: [1 for a in D for b in D for c in D if [1 if n in [a, b, c] else 0 for n in [4, 5, 6]].count(1) == 1].count(1))([1,2,3,4,5,6,9])',
    ),
  ),
  past(
    33,
    'att-expressions',
    3,
    mcn(
      T(
        "$P(x)$ ko'phad uchun $P(x-1)=\\frac{x+1}{P(2)}$ tenglik o'rinli. $P(6)\\cdot P(4)$ ni toping.",
        'Для многочлена $P(x)$ верно равенство $P(x-1)=\\frac{x+1}{P(2)}$. Найдите $P(6)\\cdot P(4)$.',
        'A polynomial $P(x)$ satisfies $P(x-1)=\\frac{x+1}{P(2)}$. Find $P(6)\\cdot P(4)$.',
      ),
      12,
      [8, 24, 48],
      [
        T(
          '$x=3$: $P(2)=\\frac{4}{P(2)}$, demak $(P(2))^2=4$.',
          '$x=3$: $P(2)=\\frac{4}{P(2)}$, значит $(P(2))^2=4$.',
          '$x=3$: $P(2)=\\frac{4}{P(2)}$, so $(P(2))^2=4$.',
        ),
        T(
          '$x=7$: $P(6)=\\frac{8}{P(2)}$; $x=5$: $P(4)=\\frac{6}{P(2)}$.',
          '$x=7$: $P(6)=\\frac{8}{P(2)}$; $x=5$: $P(4)=\\frac{6}{P(2)}$.',
          '$x=7$: $P(6)=\\frac{8}{P(2)}$; $x=5$: $P(4)=\\frac{6}{P(2)}$.',
        ),
        S('$P(6)\\cdot P(4)=\\frac{48}{(P(2))^2}=\\frac{48}{4}=12$'),
      ],
      H(
        T(
          '$P(2)$ ni topish uchun $x$ ga qanday qiymat berish kerak?',
          'Какое $x$ подставить, чтобы получить $P(2)$?',
          'Which $x$ gives $P(2)$ on the left?',
        ),
        T(
          "$P(2)$ ning ishorasi muhim emas — ko'paytmada uning kvadrati chiqadi.",
          'Знак $P(2)$ не важен — в произведение входит его квадрат.',
          'The sign of $P(2)$ does not matter: the product contains its square.',
        ),
        S('$\\frac{8\\cdot 6}{(P(2))^2},\\quad(P(2))^2=4$'),
      ),
      '(lambda c: Rational(7 + 1)/c*Rational(5 + 1)/c)(max(solve(Eq(x, 4/x), x)))',
    ),
  ),
  past(
    34,
    'att-triangles',
    3,
    mc(
      T(
        '$ABC$ uchburchakda $\\angle C=30^\\circ$, $\\angle A=45^\\circ$, $BD$ — bissektrisa, $AD=5\\sqrt{2}$. $CD=x$ ni toping.',
        'В треугольнике $ABC$ $\\angle C=30^\\circ$, $\\angle A=45^\\circ$, $BD$ — биссектриса, $AD=5\\sqrt{2}$. Найдите $CD=x$.',
        'In triangle $ABC$ $\\angle C=30^\\circ$, $\\angle A=45^\\circ$, $BD$ is a bisector and $AD=5\\sqrt{2}$. Find $CD=x$.',
      ),
      '$10$',
      ['$5$', '$5\\sqrt{3}$', '$10\\sqrt{2}$'],
      [
        T(
          '$D$ dan $AB$ va $BC$ tomonlarga $DK$ va $DL$ perpendikulyarlar tushiramiz. $D$ bissektrisada, demak $DK=DL$.',
          'Опустим из $D$ перпендикуляры $DK$ и $DL$ на $AB$ и $BC$. Точка $D$ на биссектрисе, поэтому $DK=DL$.',
          'Drop perpendiculars $DK$ and $DL$ from $D$ to $AB$ and $BC$. $D$ is on the bisector, so $DK=DL$.',
        ),
        S('$DK=AD\\sin 45^\\circ=5\\sqrt{2}\\cdot\\frac{\\sqrt{2}}{2}=5$'),
        T(
          '$CDL$ uchburchakda $30^\\circ$ qarshisidagi katet gipotenuzaning yarmi: $x=2\\cdot DL=10$.',
          'В треугольнике $CDL$ катет против $30^\\circ$ равен половине гипотенузы: $x=2\\cdot DL=10$.',
          'In triangle $CDL$ the leg opposite $30^\\circ$ is half the hypotenuse: $x=2\\cdot DL=10$.',
        ),
      ],
      H(
        T(
          'Bissektrisadagi nuqta burchak tomonlaridan teng uzoqlikda.',
          'Точка биссектрисы равноудалена от сторон угла.',
          'A point of the bisector is equidistant from the sides of the angle.',
        ),
        T(
          '$D$ dan $AB$ va $BC$ ga perpendikulyarlar tushiring.',
          'Опустите из $D$ перпендикуляры на $AB$ и $BC$.',
          'Drop perpendiculars from $D$ to $AB$ and $BC$.',
        ),
        S('$5\\sqrt{2}\\sin 45^\\circ=x\\sin 30^\\circ$'),
      ),
      // bisector theorem: CD/AD = CB/AB = sin45/sin30
      '5*sqrt(2)*sin(pi/4)/sin(pi/6)',
      '10',
    ),
    {
      figure: fig(
        'ABC uchburchak: C burchak 30°, A burchak 45°, BD bissektrisa, AD = 5√2, CD = x',
        'Треугольник ABC: угол C 30°, угол A 45°, BD — биссектриса, AD = 5√2, CD = x',
        'Triangle ABC: angle C 30°, angle A 45°, BD is the bisector, AD = 5√2, CD = x',
        [
          poly([
            [0, 0],
            [10.823, 6.248],
            [17.071, 0],
          ]),
          sg([10.823, 6.248], [10, 0]),
          ang([0, 0], [17.071, 0], [10.823, 6.248], '30°'),
          ang([17.071, 0], [10.823, 6.248], [0, 0], '45°'),
          ang([10.823, 6.248], [0, 0], [10, 0], undefined, 2),
          ang([10.823, 6.248], [10, 0], [17.071, 0], undefined, 2),
          tx(0, 0, 'C', 'w'),
          tx(10.823, 6.248, 'B', 'n'),
          tx(17.071, 0, 'A', 'e'),
          tx(10, 0, 'D', 's'),
          tx(5, 0, 'x', 's'),
          tx(13.7, 0, '5√2', 's'),
        ],
        320,
      ),
    },
  ),
  past(
    35,
    'att-progressions',
    3,
    mcn(
      T(
        "O'suvchi arifmetik progressiyada $a_1+a_2+a_3=24$, $a_1^2+a_2^2+a_3^2=224$. $a_1+a_2+a_3+a_4+a_5$ ni toping.",
        'В возрастающей арифметической прогрессии $a_1+a_2+a_3=24$, $a_1^2+a_2^2+a_3^2=224$. Найдите $a_1+a_2+a_3+a_4+a_5$.',
        'In an increasing arithmetic progression $a_1+a_2+a_3=24$ and $a_1^2+a_2^2+a_3^2=224$. Find $a_1+a_2+a_3+a_4+a_5$.',
      ),
      60,
      [56, 58, 64],
      [
        S('$3a_2=24\\Rightarrow a_2=8$'),
        S('$(8-d)^2+8^2+(8+d)^2=192+2d^2=224\\Rightarrow d^2=16$'),
        T(
          "Progressiya o'suvchi, demak $d=4$: $4;\\ 8;\\ 12;\\ 16;\\ 20$.",
          'Прогрессия возрастающая, значит $d=4$: $4;\\ 8;\\ 12;\\ 16;\\ 20$.',
          'The progression is increasing, so $d=4$: $4,\\ 8,\\ 12,\\ 16,\\ 20$.',
        ),
        S('$5a_3=5\\cdot 12=60$'),
      ],
      H(
        T(
          "Uchta ketma-ket hadning yig'indisi o'rtadagi hadning $3$ barobari.",
          'Сумма трёх соседних членов равна утроенному среднему.',
          'The sum of three consecutive terms is three times the middle one.',
        ),
        T(
          "Hadlarni $a_2-d$, $a_2$, $a_2+d$ ko'rinishida yozing.",
          'Запишите члены как $a_2-d$, $a_2$, $a_2+d$.',
          'Write the terms as $a_2-d$, $a_2$, $a_2+d$.',
        ),
        S('$a_2=8,\\ d=4,\\ S_5=5a_3$'),
      ),
      '[5*a + 10*d for a in [-9,-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8] for d in [1,2,3,4,5,6,7,8,9] if 3*a + 3*d == 24 and a**2 + (a + d)**2 + (a + 2*d)**2 == 224][0]',
    ),
  ),
  past(
    36,
    'att-combinatorics',
    4,
    mcn(
      T(
        "Telefon klaviaturasida to'rt qator bor: $1\\ 2\\ 3$; $4\\ 5\\ 6$; $7\\ 8\\ 9$; $*\\ 0\\ \\#$. Zaynab telefon kodini unutgan, lekin quyidagilarni eslaydi: kod $3$ ta belgidan iborat, belgilar faqat raqamlar, har bir qatordan ko'pi bilan bitta belgi olingan. Kodning nechta varianti bor?",
        'На клавиатуре телефона четыре ряда: $1\\ 2\\ 3$; $4\\ 5\\ 6$; $7\\ 8\\ 9$; $*\\ 0\\ \\#$. Зайнаб забыла код телефона, но помнит: код состоит из $3$ символов, все символы — цифры, из каждого ряда взято не более одного символа. Сколько существует вариантов кода?',
        'A phone keypad has four rows: $1\\ 2\\ 3$; $4\\ 5\\ 6$; $7\\ 8\\ 9$; $*\\ 0\\ \\#$. Zaynab forgot her phone code but remembers that it has $3$ symbols, all of them digits, with at most one symbol from each row. How many codes are possible?',
      ),
      324,
      [216, 280, 320],
      [
        T(
          "Uchta turli qator tanlanadi. Birinchi uch qatordan: $3\\cdot 3\\cdot 3=27$ xil raqamlar to'plami.",
          'Выбираются три разных ряда. Из первых трёх рядов: $3\\cdot 3\\cdot 3=27$ наборов цифр.',
          'Three different rows are used. From the first three rows: $3\\cdot 3\\cdot 3=27$ sets of digits.',
        ),
        T(
          'Oxirgi qatorda faqat $0$ raqam. $0$ va qolgan uch qatordan ikkitasi: $C_3^2\\cdot 3\\cdot 3=27$.',
          'В последнем ряду цифра только $0$. $0$ и два из трёх остальных рядов: $C_3^2\\cdot 3\\cdot 3=27$.',
          'The last row has only the digit $0$. With $0$ and two of the other three rows: $C_3^2\\cdot 3\\cdot 3=27$.',
        ),
        T(
          "Jami $54$ to'plam; uchta turli raqam $3!=6$ tartibda teriladi: $54\\cdot 6=324$.",
          'Всего $54$ набора; три разные цифры набираются в $3!=6$ порядках: $54\\cdot 6=324$.',
          'There are $54$ sets; three different digits can be typed in $3!=6$ orders: $54\\cdot 6=324$.',
        ),
      ],
      H(
        T(
          'Avval qaysi qatorlardan foydalanilganini tanlang, tartibni keyin hisobga oling.',
          'Сначала выберите ряды, порядок учтите потом.',
          'Choose the rows first and take the order into account later.',
        ),
        T(
          "$0$ qatnashgan va qatnashmagan hollarni alohida ko'ring.",
          'Рассмотрите отдельно случаи с $0$ и без $0$.',
          'Treat the cases with and without $0$ separately.',
        ),
        S('$(3^3+C_3^2\\cdot 3^2)\\cdot 3!$'),
      ),
      '(lambda D: [1 for a in D for b in D for c in D if floor((a+2)/3) != floor((b+2)/3) and floor((a+2)/3) != floor((c+2)/3) and floor((b+2)/3) != floor((c+2)/3)].count(1))([Integer(n) for n in [0,1,2,3,4,5,6,7,8,9]])',
    ),
    { also: ['2025-autumn'] },
  ),
  past(
    37,
    'att-equations',
    5,
    mcf(
      T(
        "$5\\sqrt{x-1}+5\\sqrt{x+3}-2\\sqrt{(x-1)(x+3)}=2x+8$ tenglama ildizlarining yig'indisini toping.",
        'Найдите сумму корней уравнения $5\\sqrt{x-1}+5\\sqrt{x+3}-2\\sqrt{(x-1)(x+3)}=2x+8$.',
        'Find the sum of the roots of $5\\sqrt{x-1}+5\\sqrt{x+3}-2\\sqrt{(x-1)(x+3)}=2x+8$.',
      ),
      [97, 36],
      [
        [61, 36],
        [1, 1],
        [25, 36],
      ],
      [
        T(
          '$t=\\sqrt{x-1}+\\sqrt{x+3}$, $x\\ge 1$. U holda $t^2=2x+2+2\\sqrt{(x-1)(x+3)}$.',
          '$t=\\sqrt{x-1}+\\sqrt{x+3}$, $x\\ge 1$. Тогда $t^2=2x+2+2\\sqrt{(x-1)(x+3)}$.',
          'Let $t=\\sqrt{x-1}+\\sqrt{x+3}$, $x\\ge 1$. Then $t^2=2x+2+2\\sqrt{(x-1)(x+3)}$.',
        ),
        S('$5t=(2x+2+2\\sqrt{(x-1)(x+3)})+6=t^2+6\\Rightarrow t=2,\\ t=3$'),
        T(
          '$(\\sqrt{x+3}-\\sqrt{x-1})\\cdot t=4$, demak $\\sqrt{x-1}=\\frac{1}{2}\\left(t-\\frac{4}{t}\\right)$.',
          '$(\\sqrt{x+3}-\\sqrt{x-1})\\cdot t=4$, поэтому $\\sqrt{x-1}=\\frac{1}{2}\\left(t-\\frac{4}{t}\\right)$.',
          '$(\\sqrt{x+3}-\\sqrt{x-1})\\cdot t=4$, so $\\sqrt{x-1}=\\frac{1}{2}\\left(t-\\frac{4}{t}\\right)$.',
        ),
        T(
          '$t=2$: $\\sqrt{x-1}=0$, $x=1$. $t=3$: $\\sqrt{x-1}=\\frac{5}{6}$, $x=\\frac{61}{36}$.',
          '$t=2$: $\\sqrt{x-1}=0$, $x=1$. $t=3$: $\\sqrt{x-1}=\\frac{5}{6}$, $x=\\frac{61}{36}$.',
          '$t=2$: $\\sqrt{x-1}=0$, $x=1$. $t=3$: $\\sqrt{x-1}=\\frac{5}{6}$, $x=\\frac{61}{36}$.',
        ),
        S('$1+\\frac{61}{36}=\\frac{97}{36}$'),
      ],
      H(
        T(
          "Ikki ildiz yig'indisini yangi noma'lum deb oling.",
          'Примите сумму двух корней за новую неизвестную.',
          'Take the sum of the two roots as a new unknown.',
        ),
        S('$t^2=2x+2+2\\sqrt{(x-1)(x+3)}$'),
        S('$t^2-5t+6=0,\\quad\\sqrt{x-1}=\\frac{1}{2}\\left(t-\\frac{4}{t}\\right)$'),
      ),
      sumL(
        '[r for r in [Rational(n, 36) for n in [36, 37, 45, 52, 61, 72, 85, 100]] if simplify(5*sqrt(r - 1) + 5*sqrt(r + 3) - 2*sqrt((r - 1)*(r + 3)) - 2*r - 8) == 0]',
      ),
    ),
  ),
  past(
    38,
    'att-triangles',
    2,
    mcn(
      T(
        "$ABC$ uchburchakda $AB\\perp BC$, $AB=6$ sm. $E$ nuqta $BC$ da, $EC=8$ sm; $D$ — $AC$ ning o'rtasi. $DEC$ uchburchak yuzini (sm²) toping.",
        'В треугольнике $ABC$ $AB\\perp BC$, $AB=6$ см. Точка $E$ на $BC$, $EC=8$ см; $D$ — середина $AC$. Найдите площадь треугольника $DEC$ (см²).',
        'In triangle $ABC$ $AB\\perp BC$ and $AB=6$ cm. Point $E$ is on $BC$ with $EC=8$ cm; $D$ is the midpoint of $AC$. Find the area of triangle $DEC$ (cm²).',
      ),
      12,
      [10, 14, 16],
      [
        T(
          "$D$ dan $BC$ ga $DH$ perpendikulyar tushiramiz: $DH\\parallel AB$ va $D$ — o'rta nuqta, demak $DH$ — o'rta chiziq.",
          'Опустим перпендикуляр $DH$ на $BC$: $DH\\parallel AB$ и $D$ — середина, значит $DH$ — средняя линия.',
          'Drop the perpendicular $DH$ to $BC$: $DH\\parallel AB$ and $D$ is a midpoint, so $DH$ is a midline.',
        ),
        S('$DH=\\frac{AB}{2}=3$'),
        S('$S=\\frac{1}{2}\\cdot EC\\cdot DH=\\frac{1}{2}\\cdot 8\\cdot 3=12$'),
      ],
      H(
        T(
          '$EC$ asosga tushirilgan balandlikni toping.',
          'Найдите высоту, проведённую к основанию $EC$.',
          'Find the height to the base $EC$.',
        ),
        T(
          "$D$ — o'rta nuqta, demak o'rta chiziq xossasi ishlaydi.",
          '$D$ — середина, работает свойство средней линии.',
          '$D$ is a midpoint, so use the midline property.',
        ),
        S('$S=\\frac{1}{2}\\cdot 8\\cdot\\frac{6}{2}$'),
      ),
      // half of the area of triangle AEC
      'Rational(1, 2)*Rational(8*6, 2)',
    ),
    {
      figure: fig(
        "To'g'ri burchakli ABC uchburchak: B to'g'ri burchak, AB = 6, D — AC o'rtasi, EC = 8, DEC uchburchak bo'yalgan",
        'Прямоугольный треугольник ABC: угол B прямой, AB = 6, D — середина AC, EC = 8, треугольник DEC закрашен',
        'Right triangle ABC: right angle at B, AB = 6, D is the midpoint of AC, EC = 8, triangle DEC is shaded',
        [
          poly([
            [0, 6],
            [0, 0],
            [12, 0],
          ]),
          poly(
            [
              [4, 0],
              [6, 3],
              [12, 0],
            ],
            true,
          ),
          right([0, 0], [0, 6], [12, 0]),
          { t: 'tick', a: [0, 6], b: [6, 3], n: 2 },
          { t: 'tick', a: [6, 3], b: [12, 0], n: 2 },
          tx(0, 6, 'A', 'n'),
          tx(0, 0, 'B', 'sw'),
          tx(12, 0, 'C', 'e'),
          tx(6, 3, 'D', 'ne'),
          tx(4, 0, 'E', 's'),
          tx(0, 3, '6', 'w'),
          tx(8, 0, '8', 's'),
        ],
        290,
      ),
    },
  ),
  past(
    39,
    'att-triangles',
    3,
    mcn(
      T(
        "Ikki o'yinchi devordan $AC=6$ m va $BD=14$ m uzoqlikda turibdi, $CD=15$ m (rasm). $A$ dagi o'yinchi basketbol to'pini devorga urib, $B$ dagi o'yinchiga uzatadi. To'p bosib o'tadigan eng qisqa yo'l necha metr?",
        'Два игрока стоят на расстояниях $AC=6$ м и $BD=14$ м от стены, $CD=15$ м (рисунок). Игрок $A$ передаёт баскетбольный мяч игроку $B$, ударяя его о стену. Сколько метров составляет кратчайший путь мяча?',
        'Two players stand $AC=6$ m and $BD=14$ m from a wall, $CD=15$ m (see the picture). Player $A$ passes a basketball to player $B$ by bouncing it off the wall. How many metres is the shortest path of the ball?',
      ),
      25,
      [20, 21, 30],
      [
        T(
          "$A$ nuqtani devorga nisbatan akslantiramiz: $A'$, $A'C=6$. Devordagi istalgan $X$ nuqta uchun $AX=A'X$.",
          "Отразим точку $A$ относительно стены: $A'$, $A'C=6$. Для любой точки $X$ стены $AX=A'X$.",
          "Reflect $A$ in the wall: $A'$ with $A'C=6$. For every point $X$ of the wall $AX=A'X$.",
        ),
        T(
          "Yo'l $AX+XB=A'X+XB\\ge A'B$, tenglik $X$ nuqta $A'B$ kesmada bo'lganda.",
          "Путь $AX+XB=A'X+XB\\ge A'B$, равенство — когда $X$ лежит на отрезке $A'B$.",
          "The path is $AX+XB=A'X+XB\\ge A'B$, with equality when $X$ lies on the segment $A'B$.",
        ),
        S("$A'B=\\sqrt{15^2+(6+14)^2}=\\sqrt{225+400}=25$"),
      ],
      H(
        T(
          "Siniq chiziqni to'g'ri kesmaga aylantirish uchun simmetriyadan foydalaning.",
          'Превратите ломаную в отрезок с помощью симметрии.',
          'Use a reflection to turn the broken line into a segment.',
        ),
        T(
          '$A$ ni devorga nisbatan akslantiring va $B$ bilan tutashtiring.',
          'Отразите $A$ относительно стены и соедините с $B$.',
          'Reflect $A$ in the wall and join the image to $B$.',
        ),
        S('$\\sqrt{15^2+(6+14)^2}$'),
      ),
      // the bounce point splits CD in the ratio 6 : 14
      '(lambda t: sqrt(36 + t**2) + sqrt(196 + (15 - t)**2))(Rational(15*6, 20))',
    ),
    {
      figure: fig(
        "CD devor, AC va BD unga perpendikulyar: AC = 6 m, BD = 14 m, CD = 15 m; to'p devorga urilib qaytadi",
        'Стена CD, AC и BD перпендикулярны ей: AC = 6 м, BD = 14 м, CD = 15 м; мяч отскакивает от стены',
        'Wall CD with AC and BD perpendicular to it: AC = 6 m, BD = 14 m, CD = 15 m; the ball bounces off the wall',
        [
          sg([-2, 0], [17, 0], { bold: true }),
          dash([0, 0], [0, 6]),
          dash([15, 0], [15, 14]),
          sg([0, 6], [4.5, 0]),
          sg([4.5, 0], [15, 14]),
          right([0, 0], [4.5, 0], [0, 6]),
          right([15, 0], [4.5, 0], [15, 14]),
          dot([0, 6]),
          dot([15, 14]),
          dot([4.5, 0]),
          tx(0, 6, 'A', 'n'),
          tx(15, 14, 'B', 'n'),
          tx(0, 0, 'C', 's'),
          tx(15, 0, 'D', 's'),
          tx(0, 3, '6', 'w'),
          tx(15, 7, '14', 'e'),
          tx(8.5, 0, '15', 's'),
        ],
        250,
      ),
    },
  ),
  past(
    40,
    'att-integral',
    4,
    mcn(
      T(
        'Uzluksiz $f(x)=\\begin{cases}6-\\frac{3x^2}{2},&x<2\\\\ax-b,&x\\ge 2\\end{cases}$ funksiya uchun $\\int\\limits_0^4f(x)dx=\\int\\limits_2^6f(x)dx$. $a+b$ ni toping.',
        'Для непрерывной функции $f(x)=\\begin{cases}6-\\frac{3x^2}{2},&x<2\\\\ax-b,&x\\ge 2\\end{cases}$ верно $\\int\\limits_0^4f(x)dx=\\int\\limits_2^6f(x)dx$. Найдите $a+b$.',
        'The continuous function $f(x)=\\begin{cases}6-\\frac{3x^2}{2},&x<2\\\\ax-b,&x\\ge 2\\end{cases}$ satisfies $\\int\\limits_0^4f(x)dx=\\int\\limits_2^6f(x)dx$. Find $a+b$.',
      ),
      4,
      [1, 2, 3],
      [
        T(
          'Uzluksizlik $x=2$ da: $6-6=2a-b$, $b=2a$. Demak $x\\ge 2$ da $f(x)=a(x-2)$.',
          'Непрерывность при $x=2$: $6-6=2a-b$, $b=2a$. Значит, при $x\\ge 2$ $f(x)=a(x-2)$.',
          'Continuity at $x=2$: $6-6=2a-b$, so $b=2a$ and $f(x)=a(x-2)$ for $x\\ge 2$.',
        ),
        T(
          'Ikkala tomondan umumiy $\\int\\limits_2^4$ ni ayiramiz: $\\int\\limits_0^2f(x)dx=\\int\\limits_4^6f(x)dx$.',
          'Вычтем из обеих частей общий $\\int\\limits_2^4$: $\\int\\limits_0^2f(x)dx=\\int\\limits_4^6f(x)dx$.',
          'Subtract the common part $\\int\\limits_2^4$: $\\int\\limits_0^2f(x)dx=\\int\\limits_4^6f(x)dx$.',
        ),
        S(
          '$\\int\\limits_0^2\\left(6-\\frac{3x^2}{2}\\right)dx=12-4=8,\\quad\\int\\limits_4^6a(x-2)dx=8a-2a=6a$',
        ),
        S('$6a=8,\\ a=\\frac{4}{3},\\ b=\\frac{8}{3},\\ a+b=4$'),
      ],
      H(
        T(
          "Uzluksizlikdan $a$ va $b$ orasidagi bog'lanishni toping.",
          'Из непрерывности найдите связь между $a$ и $b$.',
          'Use continuity to relate $a$ and $b$.',
        ),
        T(
          'Integrallarning umumiy qismini qisqartiring.',
          'Сократите общую часть интегралов.',
          'Cancel the common part of the integrals.',
        ),
        S('$b=2a,\\quad\\int\\limits_0^2f(x)dx=\\int\\limits_4^6a(x-2)dx$'),
      ),
      '(lambda s: s[a] + s[b])(solve([Eq(2*a - b, 0), Eq((6 - 3*x**2/2).integrate((x, 0, 2)) + (a*x - b).integrate((x, 2, 4)), (a*x - b).integrate((x, 2, 6)))], [a, b]))',
    ),
  ),
];
