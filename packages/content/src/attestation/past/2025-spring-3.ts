/** Attestation, spring 2025: questions 41–61. */
import { H, S, T, mcf, mcn } from '../../programs/bank-kit';
import { mc } from '../../school/kit';
import { past, type PastItem } from './types';

/** Same formula in three languages: English gets the decimal point and commas in coordinates. */
const M = (s: string) => T(s, s, s.replace(/\{,\}/g, '.').replace(/;/g, ','));
const oM = (s: string) => JSON.stringify(M(s));

export const spring2025p3: PastItem[] = [
  past(
    41,
    'att-progressions',
    3,
    mcn(
      T(
        "Arifmetik progressiyaning dastlabki $15$ ta hadi yig'indisi $180$ ga teng. Uning uchinchi, oltinchi va to'qqizinchi hadlari (shu tartibda) geometrik progressiya tashkil etadi. Birinchi hadini toping.",
        'Сумма первых $15$ членов арифметической прогрессии равна $180$. Её третий, шестой и девятый члены (в этом порядке) образуют геометрическую прогрессию. Найдите первый член.',
        'The sum of the first $15$ terms of an arithmetic progression is $180$. Its third, sixth and ninth terms (in this order) form a geometric progression. Find the first term.',
      ),
      12,
      [10, 11, 13],
      [
        T(
          '$S_{15}=15a_8=180$, demak $a_8=12$.',
          '$S_{15}=15a_8=180$, значит $a_8=12$.',
          '$S_{15}=15a_8=180$, so $a_8=12$.',
        ),
        T(
          'Geometrik progressiya sharti: $a_6^2=a_3\\cdot a_9$. Arifmetik progressiyada esa $a_3=a_6-3d$, $a_9=a_6+3d$.',
          'Условие геометрической прогрессии: $a_6^2=a_3\\cdot a_9$. В арифметической прогрессии $a_3=a_6-3d$, $a_9=a_6+3d$.',
          'Geometric condition: $a_6^2=a_3\\cdot a_9$. In the arithmetic progression $a_3=a_6-3d$ and $a_9=a_6+3d$.',
        ),
        S('$a_6^2=(a_6-3d)(a_6+3d)=a_6^2-9d^2\\;\\Rightarrow\\; d=0$'),
        T(
          "Progressiya o'zgarmas, hamma hadi teng: $a_1=a_8=12$.",
          'Прогрессия постоянная, все члены равны: $a_1=a_8=12$.',
          'The progression is constant, so $a_1=a_8=12$.',
        ),
      ],
      H(
        T(
          '$a_3$, $a_6$, $a_9$ — arifmetik progressiyada ham teng oraliqda turgan hadlar.',
          '$a_3$, $a_6$, $a_9$ стоят через равные промежутки и в арифметической прогрессии.',
          '$a_3$, $a_6$, $a_9$ are equally spaced in the arithmetic progression too.',
        ),
        T(
          '$a_6^2=a_3\\cdot a_9$ shartni $a_6$ va $d$ orqali yozing.',
          'Запишите условие $a_6^2=a_3\\cdot a_9$ через $a_6$ и $d$.',
          'Write $a_6^2=a_3\\cdot a_9$ through $a_6$ and $d$.',
        ),
        T(
          '$d=0$, $S_{15}=15a_1=180$.',
          '$d=0$, $S_{15}=15a_1=180$.',
          '$d=0$, so $S_{15}=15a_1=180$.',
        ),
      ),
      '(lambda a: [a.subs(d,t) for t in solve((a+5*d)**2-(a+2*d)*(a+8*d),d)][0])(12-7*d)',
    ),
  ),
  past(
    42,
    'att-polyhedra',
    3,
    mc(
      T(
        "$ABCDA_1B_1C_1D_1$ kubda $F$ nuqta $BB_1$ qirraning o'rtasi, $AF=4\\sqrt{6}$. Kubning yon sirtini toping.",
        'В кубе $ABCDA_1B_1C_1D_1$ точка $F$ — середина ребра $BB_1$, $AF=4\\sqrt{6}$. Найдите площадь боковой поверхности куба.',
        'In cube $ABCDA_1B_1C_1D_1$, $F$ is the midpoint of edge $BB_1$ and $AF=4\\sqrt{6}$. Find the lateral surface area of the cube.',
      ),
      oM('$307{,}2$'),
      [oM('$307{,}5$'), oM('$308{,}5$'), oM('$308{,}2$')],
      [
        T(
          "Qirra $a$ bo'lsin. $ABF$ — to'g'ri burchakli uchburchak: $AB=a$, $BF=\\frac{a}{2}$.",
          'Пусть ребро равно $a$. Треугольник $ABF$ прямоугольный: $AB=a$, $BF=\\frac{a}{2}$.',
          'Let the edge be $a$. Triangle $ABF$ is right-angled with $AB=a$, $BF=\\frac{a}{2}$.',
        ),
        S('$AF^2=a^2+\\frac{a^2}{4}=\\frac{5a^2}{4}=(4\\sqrt{6})^2=96$'),
        M('$a^2=\\frac{96\\cdot 4}{5}=76{,}8$'),
        T(
          "Yon sirt — to'rtta kvadrat: $4a^2=4\\cdot 76{,}8=307{,}2$.",
          'Боковая поверхность — четыре квадрата: $4a^2=4\\cdot 76{,}8=307{,}2$.',
          'The lateral surface is four squares: $4a^2=4\\cdot 76.8=307.2$.',
        ),
      ],
      H(
        T(
          "$AF$ qaysi to'g'ri burchakli uchburchakning gipotenuzasi?",
          'Гипотенузой какого прямоугольного треугольника является $AF$?',
          'Of which right triangle is $AF$ the hypotenuse?',
        ),
        T(
          "Pifagor teoremasini $ABF$ uchburchakka qo'llang. $a$ ni emas, $a^2$ ni topish yetarli.",
          'Примените теорему Пифагора к треугольнику $ABF$. Достаточно найти $a^2$, а не $a$.',
          'Use the Pythagorean theorem in triangle $ABF$. It is enough to find $a^2$, not $a$.',
        ),
        T(
          '$\\frac{5a^2}{4}=96$, $S_{yon}=4a^2$.',
          '$\\frac{5a^2}{4}=96$, $S_{\\text{бок}}=4a^2$.',
          '$\\frac{5a^2}{4}=96$, $S_{lat}=4a^2$.',
        ),
      ),
      '4*[t**2 for t in solve(t**2+(t/2)**2-(4*sqrt(6))**2,t) if t>0][0]',
      '1536/5',
    ),
    {
      figure: {
        alt: {
          uz: "ABCDA₁B₁C₁D₁ kub, F nuqta BB₁ qirraning o'rtasi, AF kesma",
          ru: 'Куб ABCDA₁B₁C₁D₁, F — середина ребра BB₁, отрезок AF',
          en: 'Cube ABCDA₁B₁C₁D₁ with F the midpoint of BB₁ and segment AF',
        },
        items: [
          {
            t: 'poly',
            p: [
              [0, 0],
              [4, 0],
              [4, 4],
              [0, 4],
            ],
          },
          { t: 'seg', a: [0, 4], b: [1.4, 5.4] },
          { t: 'seg', a: [1.4, 5.4], b: [5.4, 5.4] },
          { t: 'seg', a: [5.4, 5.4], b: [4, 4] },
          { t: 'seg', a: [5.4, 5.4], b: [5.4, 1.4] },
          { t: 'seg', a: [5.4, 1.4], b: [4, 0] },
          { t: 'seg', a: [0, 0], b: [1.4, 1.4], dash: true },
          { t: 'seg', a: [1.4, 1.4], b: [5.4, 1.4], dash: true },
          { t: 'seg', a: [1.4, 1.4], b: [1.4, 5.4], dash: true },
          { t: 'seg', a: [0, 0], b: [1.4, 3.4], bold: true },
          { t: 'dot', at: [1.4, 3.4] },
          { t: 'text', at: [0, 0], s: 'A', pos: 'sw' },
          { t: 'text', at: [4, 0], s: 'D', pos: 'se' },
          { t: 'text', at: [5.4, 1.4], s: 'C', pos: 'e' },
          { t: 'text', at: [1.4, 1.4], s: 'B', pos: 'se' },
          { t: 'text', at: [0, 4], s: 'A₁', pos: 'w' },
          { t: 'text', at: [4, 4], s: 'D₁', pos: 'se' },
          { t: 'text', at: [5.4, 5.4], s: 'C₁', pos: 'ne' },
          { t: 'text', at: [1.4, 5.4], s: 'B₁', pos: 'n' },
          { t: 'text', at: [1.4, 3.4], s: 'F', pos: 'e' },
        ],
      },
    },
  ),
  past(
    43,
    'att-polyhedra',
    4,
    mc(
      T(
        "Qirrasi $4$ ga teng muntazam tetraedr asosiga ichki chizilgan aylana markazi orqali yon yog'iga parallel tekislik o'tkazilgan. Kesim yuzini toping.",
        'Через центр окружности, вписанной в основание правильного тетраэдра с ребром $4$, проведена плоскость, параллельная боковой грани. Найдите площадь сечения.',
        'Through the centre of the circle inscribed in the base of a regular tetrahedron with edge $4$ a plane is drawn parallel to a lateral face. Find the area of the cross-section.',
      ),
      '$\\frac{16}{3\\sqrt{3}}$',
      ['$\\frac{8}{3\\sqrt{3}}$', '$\\frac{5}{3\\sqrt{3}}$', '$\\frac{7}{3\\sqrt{3}}$'],
      [
        T(
          "Tekislik $SBC$ yoqqa parallel bo'lsin. U $AB$, $AC$, $AS$ qirralarni kesadi, kesim $SBC$ ga o'xshash, ya'ni muntazam uchburchak.",
          'Пусть плоскость параллельна грани $SBC$. Она пересекает рёбра $AB$, $AC$, $AS$, сечение подобно $SBC$, то есть это правильный треугольник.',
          'Let the plane be parallel to face $SBC$. It meets the edges $AB$, $AC$, $AS$, and the section is similar to $SBC$, i.e. an equilateral triangle.',
        ),
        T(
          "Asos markazi $O$ — medianalar kesishgan nuqta, u $A$ dan tushgan medianani uchidan boshlab $2:1$ nisbatda bo'ladi. Demak, o'xshashlik koeffitsiyenti $\\frac{2}{3}$.",
          'Центр основания $O$ — точка пересечения медиан, она делит медиану из $A$ в отношении $2:1$ от вершины. Значит, коэффициент подобия $\\frac{2}{3}$.',
          'The centre $O$ of the base is the centroid; it divides the median from $A$ in the ratio $2:1$ from the vertex. So the similarity ratio is $\\frac{2}{3}$.',
        ),
        T(
          'Kesim tomoni: $4\\cdot\\frac{2}{3}=\\frac{8}{3}$.',
          'Сторона сечения: $4\\cdot\\frac{2}{3}=\\frac{8}{3}$.',
          'Side of the section: $4\\cdot\\frac{2}{3}=\\frac{8}{3}$.',
        ),
        S(
          '$S=\\frac{\\sqrt{3}}{4}\\cdot\\left(\\frac{8}{3}\\right)^2=\\frac{16\\sqrt{3}}{9}=\\frac{16}{3\\sqrt{3}}$',
        ),
      ],
      H(
        T(
          "Yon yoqqa parallel kesim shu yoqqa o'xshash uchburchak bo'ladi.",
          'Сечение, параллельное грани, — подобный ей треугольник.',
          'A section parallel to a face is a triangle similar to that face.',
        ),
        T(
          "O'xshashlik koeffitsiyentini asosdagi mediana bo'yicha toping.",
          'Найдите коэффициент подобия по медиане основания.',
          'Find the similarity ratio along the median of the base.',
        ),
        T(
          "Kesim — tomoni $\\frac{8}{3}$ bo'lgan muntazam uchburchak.",
          'Сечение — правильный треугольник со стороной $\\frac{8}{3}$.',
          'The section is an equilateral triangle with side $\\frac{8}{3}$.',
        ),
      ),
      'sqrt(3)/4*4**2*(1-Rational(1,3))**2',
      '16/(3*sqrt(3))',
    ),
    {
      figure: {
        alt: {
          uz: "SABC tetraedr, asos markazi O orqali SBC yoqqa parallel o'tkazilgan uchburchak kesim",
          ru: 'Тетраэдр SABC и треугольное сечение через центр основания O, параллельное грани SBC',
          en: 'Tetrahedron SABC and a triangular section through the base centre O parallel to face SBC',
        },
        items: [
          {
            t: 'poly',
            p: [
              [-0.955, -0.404],
              [0.956, 0.404],
              [-0.57, 2.312],
            ],
            shade: true,
            dash: true,
          },
          { t: 'seg', a: [-1.711, 0.404], b: [-0.577, -0.808] },
          { t: 'seg', a: [-0.577, -0.808], b: [2.289, 0.404] },
          { t: 'seg', a: [-1.711, 0.404], b: [2.289, 0.404], dash: true },
          { t: 'seg', a: [0, 3.266], b: [-1.711, 0.404] },
          { t: 'seg', a: [0, 3.266], b: [-0.577, -0.808] },
          { t: 'seg', a: [0, 3.266], b: [2.289, 0.404] },
          { t: 'seg', a: [-0.955, -0.404], b: [-0.57, 2.312], bold: true },
          { t: 'dot', at: [0, 0] },
          { t: 'text', at: [0, 3.266], s: 'S', pos: 'n' },
          { t: 'text', at: [-1.711, 0.404], s: 'A', pos: 'w' },
          { t: 'text', at: [-0.577, -0.808], s: 'B', pos: 's' },
          { t: 'text', at: [2.289, 0.404], s: 'C', pos: 'e' },
          { t: 'text', at: [0, 0], s: 'O', pos: 'se' },
        ],
      },
    },
  ),
  past(
    44,
    'att-parameters',
    3,
    mc(
      T(
        "$y=x^2-x-4$ funksiya grafigiga $x=2$ to'g'ri chiziqqa nisbatan simmetrik bo'lgan grafik tenglamasini toping.",
        'Найдите уравнение графика, симметричного графику функции $y=x^2-x-4$ относительно прямой $x=2$.',
        'Find the equation of the graph symmetric to the graph of $y=x^2-x-4$ about the line $x=2$.',
      ),
      '$y=x^2-7x+8$',
      ['$y=x^2+7x+8$', '$y=x^2+7x-8$', '$y=x^2-7x-8$'],
      [
        T(
          "$x=2$ ga nisbatan simmetriyada $(x;y)$ nuqta $(4-x;y)$ ga o'tadi, chunki $\\frac{x+x'}{2}=2$.",
          "При симметрии относительно $x=2$ точка $(x;y)$ переходит в $(4-x;y)$, так как $\\frac{x+x'}{2}=2$.",
          "Reflection in $x=2$ sends $(x,y)$ to $(4-x,y)$ because $\\frac{x+x'}{2}=2$.",
        ),
        T(
          "Demak, $x$ o'rniga $4-x$ qo'yamiz: $y=(4-x)^2-(4-x)-4$.",
          'Значит, вместо $x$ подставляем $4-x$: $y=(4-x)^2-(4-x)-4$.',
          'So replace $x$ by $4-x$: $y=(4-x)^2-(4-x)-4$.',
        ),
        S('$y=16-8x+x^2-4+x-4=x^2-7x+8$'),
        T(
          "Tekshirish: uchlari $x=\\frac{1}{2}$ va $x=\\frac{7}{2}$, o'rtasi $x=2$.",
          'Проверка: вершины при $x=\\frac{1}{2}$ и $x=\\frac{7}{2}$, их середина $x=2$.',
          'Check: the vertices are at $x=\\frac{1}{2}$ and $x=\\frac{7}{2}$, with midpoint $x=2$.',
        ),
      ],
      H(
        T(
          "Simmetriyada nuqtaning ordinatasi o'zgarmaydi, absissasi o'zgaradi.",
          'При этой симметрии ордината точки не меняется, меняется абсцисса.',
          'This reflection keeps the ordinate and changes the abscissa.',
        ),
        T(
          "$x$ va uning tasviri $x'$ ning o'rta arifmetigi $2$ ga teng.",
          "Среднее арифметическое $x$ и его образа $x'$ равно $2$.",
          "The mean of $x$ and its image $x'$ is $2$.",
        ),
        S('$y=(4-x)^2-(4-x)-4$'),
      ),
      '(lambda t: (4-t)**2-(4-t)-4)(10)',
      '10**2-7*10+8',
    ),
  ),
  past(
    45,
    'att-parameters',
    2,
    mc(
      T(
        '$y=x^2-6x+7$ va $y=-x^2-4x-5$ parabolalar uchlari orasidagi masofani toping.',
        'Найдите расстояние между вершинами парабол $y=x^2-6x+7$ и $y=-x^2-4x-5$.',
        'Find the distance between the vertices of the parabolas $y=x^2-6x+7$ and $y=-x^2-4x-5$.',
      ),
      '$\\sqrt{26}$',
      ['$\\sqrt{23}$', '$2\\sqrt{6}$', '$5$'],
      [
        T(
          '$y=x^2-6x+7=(x-3)^2-2$: uchi $(3;-2)$.',
          '$y=x^2-6x+7=(x-3)^2-2$: вершина $(3;-2)$.',
          '$y=x^2-6x+7=(x-3)^2-2$: the vertex is $(3,-2)$.',
        ),
        T(
          '$y=-x^2-4x-5=-(x+2)^2-1$: uchi $(-2;-1)$.',
          '$y=-x^2-4x-5=-(x+2)^2-1$: вершина $(-2;-1)$.',
          '$y=-x^2-4x-5=-(x+2)^2-1$: the vertex is $(-2,-1)$.',
        ),
        S('$d=\\sqrt{(3+2)^2+(-2+1)^2}=\\sqrt{25+1}=\\sqrt{26}$'),
      ],
      H(
        T(
          'Har bir parabolaning uchini toping.',
          'Найдите вершину каждой параболы.',
          'Find the vertex of each parabola.',
        ),
        T(
          "To'liq kvadrat ajrating yoki $x_0=-\\frac{b}{2a}$ dan foydalaning.",
          'Выделите полный квадрат или используйте $x_0=-\\frac{b}{2a}$.',
          'Complete the square or use $x_0=-\\frac{b}{2a}$.',
        ),
        T(
          'Ikki nuqta orasidagi masofa: $(3;-2)$ va $(-2;-1)$.',
          'Расстояние между точками $(3;-2)$ и $(-2;-1)$.',
          'The distance between $(3,-2)$ and $(-2,-1)$.',
        ),
      ),
      '(lambda f,g: (lambda a,b: sqrt((a-b)**2+(f.subs(x,a)-g.subs(x,b))**2))(solve(f.diff(x),x)[0],solve(g.diff(x),x)[0]))(x**2-6*x+7,-x**2-4*x-5)',
      'sqrt(26)',
    ),
  ),
  past(
    46,
    'att-trigonometry',
    3,
    mc(
      T(
        "$1-\\sin x-\\cos 2x=0$ tenglamaning $[0;2\\pi]$ kesmadagi yechimlari yig'indisini toping.",
        'Найдите сумму решений уравнения $1-\\sin x-\\cos 2x=0$ на отрезке $[0;2\\pi]$.',
        'Find the sum of the solutions of $1-\\sin x-\\cos 2x=0$ on the interval $[0,2\\pi]$.',
      ),
      '$4\\pi$',
      ['$\\frac{19\\pi}{6}$', '$2\\pi$', '$\\frac{11\\pi}{6}$'],
      [
        T(
          '$1-\\cos 2x=2\\sin^2x$, demak $2\\sin^2x-\\sin x=0$, $\\sin x(2\\sin x-1)=0$.',
          '$1-\\cos 2x=2\\sin^2x$, значит $2\\sin^2x-\\sin x=0$, $\\sin x(2\\sin x-1)=0$.',
          '$1-\\cos 2x=2\\sin^2x$, so $2\\sin^2x-\\sin x=0$, i.e. $\\sin x(2\\sin x-1)=0$.',
        ),
        T(
          '$\\sin x=0$: $x=0,\\ \\pi,\\ 2\\pi$.',
          '$\\sin x=0$: $x=0,\\ \\pi,\\ 2\\pi$.',
          '$\\sin x=0$: $x=0,\\ \\pi,\\ 2\\pi$.',
        ),
        T(
          '$\\sin x=\\frac{1}{2}$: $x=\\frac{\\pi}{6},\\ \\frac{5\\pi}{6}$.',
          '$\\sin x=\\frac{1}{2}$: $x=\\frac{\\pi}{6},\\ \\frac{5\\pi}{6}$.',
          '$\\sin x=\\frac{1}{2}$: $x=\\frac{\\pi}{6},\\ \\frac{5\\pi}{6}$.',
        ),
        S('$0+\\pi+2\\pi+\\frac{\\pi}{6}+\\frac{5\\pi}{6}=4\\pi$'),
      ],
      H(
        T(
          '$\\cos 2x$ ni $\\sin x$ orqali yozing.',
          'Выразите $\\cos 2x$ через $\\sin x$.',
          'Express $\\cos 2x$ through $\\sin x$.',
        ),
        T(
          "$\\sin x$ ga bo'lib yubormang: qavsdan chiqaring, aks holda ildizlar yo'qoladi.",
          'Не делите на $\\sin x$, а вынесите за скобку, иначе потеряете корни.',
          'Do not divide by $\\sin x$; factor it out, otherwise roots are lost.',
        ),
        T(
          '$\\sin x=0$ va $\\sin x=\\frac{1}{2}$, kesma uchlari $0$ va $2\\pi$ ham kiradi.',
          '$\\sin x=0$ и $\\sin x=\\frac{1}{2}$, концы $0$ и $2\\pi$ тоже входят.',
          '$\\sin x=0$ and $\\sin x=\\frac{1}{2}$; the endpoints $0$ and $2\\pi$ count too.',
        ),
      ),
      '(lambda s: s[0]+s[1]+s[2]+s[3]+s[4])([k*pi/6 for k in [0,1,2,3,4,5,6,7,8,9,10,11,12] if 1-sin(k*pi/6)-cos(k*pi/3)==0])',
      '4*pi',
    ),
  ),
  past(
    47,
    'att-numbers',
    4,
    mcn(
      T(
        "$3^{79821}+6$ sonini $17$ ga bo'lgandagi qoldiqni toping.",
        'Найдите остаток от деления числа $3^{79821}+6$ на $17$.',
        'Find the remainder when $3^{79821}+6$ is divided by $17$.',
      ),
      1,
      [11, 12, 13],
      [
        T(
          "$17$ tub son, Fermaning kichik teoremasiga ko'ra $3^{16}\\equiv 1\\pmod{17}$.",
          '$17$ — простое число, по малой теореме Ферма $3^{16}\\equiv 1\\pmod{17}$.',
          "$17$ is prime, so by Fermat's little theorem $3^{16}\\equiv 1\\pmod{17}$.",
        ),
        T(
          '$79821=16\\cdot 4988+13$, demak $3^{79821}\\equiv 3^{13}\\pmod{17}$.',
          '$79821=16\\cdot 4988+13$, значит $3^{79821}\\equiv 3^{13}\\pmod{17}$.',
          '$79821=16\\cdot 4988+13$, so $3^{79821}\\equiv 3^{13}\\pmod{17}$.',
        ),
        T(
          '$3^4=81\\equiv 13\\equiv -4$, $3^8\\equiv 16\\equiv -1$, $3^{12}\\equiv 4$, $3^{13}\\equiv 12\\pmod{17}$.',
          '$3^4=81\\equiv 13\\equiv -4$, $3^8\\equiv 16\\equiv -1$, $3^{12}\\equiv 4$, $3^{13}\\equiv 12\\pmod{17}$.',
          '$3^4=81\\equiv 13\\equiv -4$, $3^8\\equiv 16\\equiv -1$, $3^{12}\\equiv 4$, $3^{13}\\equiv 12\\pmod{17}$.',
        ),
        T(
          '$12+6=18=17+1$, qoldiq $1$.',
          '$12+6=18=17+1$, остаток $1$.',
          '$12+6=18=17+1$, so the remainder is $1$.',
        ),
      ],
      H(
        T(
          "Avval faqat $3^{79821}$ ning qoldig'ini toping.",
          'Сначала найдите остаток только от $3^{79821}$.',
          'First find the remainder of $3^{79821}$ alone.',
        ),
        T(
          "$3^{16}\\equiv 1\\pmod{17}$, shuning uchun ko'rsatkichni $16$ ga bo'ling.",
          '$3^{16}\\equiv 1\\pmod{17}$, поэтому разделите показатель на $16$.',
          '$3^{16}\\equiv 1\\pmod{17}$, so divide the exponent by $16$.',
        ),
        T(
          "$3^{13}\\equiv 12\\pmod{17}$; oxirida $6$ ni qo'shishni unutmang.",
          '$3^{13}\\equiv 12\\pmod{17}$; не забудьте прибавить $6$.',
          '$3^{13}\\equiv 12\\pmod{17}$; do not forget to add $6$.',
        ),
      ),
      '(lambda r: r(r(r(Integer(3)**4988)**16*3**13)+6))(lambda m: m-17*(m//17))',
    ),
  ),
  past(
    48,
    'att-polyhedra',
    3,
    mcn(
      T(
        "Asosi $16\\times 24$ sm bo'lgan to'g'ri burchakli parallelepiped idishda ozroq suv bor. Unga qirrasi $12$ sm bo'lgan kub qo'yildi: kub idish tubiga tegib turadi va suv sathi kubning yarmigacha ko'tarildi. Dastlabki suv sathi necha sm edi?",
        'В сосуде в форме прямоугольного параллелепипеда с основанием $16\\times 24$ см немного воды. На дно поставили куб с ребром $12$ см, и вода поднялась до половины куба. Каким был первоначальный уровень воды (в см)?',
        'A rectangular tank with base $16\\times 24$ cm holds a little water. A cube with edge $12$ cm is placed on the bottom, and the water rises to half the height of the cube. What was the original water level (in cm)?',
      ),
      3.75,
      [2.75, 6, 2.25],
      [
        T(
          "Kub qo'yilgandan keyin sath $12:2=6$ sm. Suv va kubning suvdagi qismi birga $16\\cdot 24\\cdot 6=2304\\ \\text{sm}^3$ hajm egallaydi.",
          'После погружения уровень равен $12:2=6$ см. Вода и погружённая часть куба вместе занимают $16\\cdot 24\\cdot 6=2304\\ \\text{см}^3$.',
          'After the cube is placed the level is $12:2=6$ cm. The water and the submerged part of the cube together take $16\\cdot 24\\cdot 6=2304\\ \\text{cm}^3$.',
        ),
        T(
          'Kubning suvdagi qismi: $12\\cdot 12\\cdot 6=864\\ \\text{sm}^3$. Suv hajmi: $2304-864=1440\\ \\text{sm}^3$.',
          'Погружённая часть куба: $12\\cdot 12\\cdot 6=864\\ \\text{см}^3$. Объём воды: $2304-864=1440\\ \\text{см}^3$.',
          'Submerged part of the cube: $12\\cdot 12\\cdot 6=864\\ \\text{cm}^3$. Volume of water: $2304-864=1440\\ \\text{cm}^3$.',
        ),
        T(
          'Dastlabki sath: $h=\\frac{1440}{16\\cdot 24}=\\frac{1440}{384}=3{,}75$ sm.',
          'Первоначальный уровень: $h=\\frac{1440}{16\\cdot 24}=\\frac{1440}{384}=3{,}75$ см.',
          'Original level: $h=\\frac{1440}{16\\cdot 24}=\\frac{1440}{384}=3.75$ cm.',
        ),
      ],
      H(
        T(
          "Suv hajmi o'zgarmaydi.",
          'Объём воды не меняется.',
          'The volume of water does not change.',
        ),
        T(
          "Yangi sathgacha bo'lgan hajmdan kubning suvdagi qismini ayiring.",
          'Из объёма до нового уровня вычтите погружённую часть куба.',
          'Take the volume up to the new level and remove the submerged part of the cube.',
        ),
        S('$16\\cdot 24\\cdot h=16\\cdot 24\\cdot 6-12\\cdot 12\\cdot 6$'),
      ),
      'solve(Eq(16*24*(6-h),12*12*6),h)[0]',
    ),
  ),
  past(
    49,
    'att-word-problems',
    2,
    mcn(
      T(
        "Mijoz bankka yillik $60\\%$ (oddiy foiz) bilan pul qo'ydi va $4$ oydan keyin foizi bilan birga $330\\,000$ so'm oldi. Dastlab necha so'm qo'ygan?",
        'Клиент положил деньги в банк под $60\\%$ годовых (простые проценты) и через $4$ месяца получил вместе с процентами $330\\,000$ сумов. Сколько сумов он положил?',
        'A client put money in a bank at $60\\%$ per year (simple interest) and after $4$ months received $330\\,000$ soums including interest. How many soums did the client deposit?',
      ),
      275000,
      [270000, 273000, 277000],
      [
        T(
          'Yiliga $60\\%$, demak oyiga $60\\%:12=5\\%$.',
          'За год $60\\%$, значит за месяц $60\\%:12=5\\%$.',
          '$60\\%$ per year means $60\\%:12=5\\%$ per month.',
        ),
        T(
          "$4$ oyda $4\\cdot 5\\%=20\\%$ foiz qo'shiladi: $x$ so'm $1{,}2x$ ga aylanadi.",
          'За $4$ месяца добавится $4\\cdot 5\\%=20\\%$: сумма $x$ превратится в $1{,}2x$.',
          'In $4$ months $4\\cdot 5\\%=20\\%$ is added: $x$ becomes $1.2x$.',
        ),
        T(
          "$1{,}2x=330\\,000$, $x=275\\,000$ so'm.",
          '$1{,}2x=330\\,000$, $x=275\\,000$ сумов.',
          '$1.2x=330\\,000$, $x=275\\,000$ soums.',
        ),
      ],
      H(
        T(
          'Bir oylik foiz qancha?',
          'Какой процент начисляется за месяц?',
          'What is the monthly rate?',
        ),
        T(
          "$330\\,000$ so'm dastlabki pulning necha foizi?",
          'Сколько процентов от начальной суммы составляют $330\\,000$ сумов?',
          'What percent of the initial sum is $330\\,000$ soums?',
        ),
        T(
          "$120\\%$ — $330\\,000$ so'm, $100\\%$ — ?",
          '$120\\%$ — $330\\,000$ сумов, $100\\%$ — ?',
          '$120\\%$ is $330\\,000$ soums; what is $100\\%$?',
        ),
      ),
      'solve(Eq(x+x*Rational(60,100)*Rational(4,12),330000),x)[0]',
      { show: (v) => `$${v / 1000}\\,000$` },
    ),
  ),
  past(
    50,
    'att-word-problems',
    2,
    mc(
      T(
        "Birinchi jo'mrakdan sekundiga $15^\\circ$C li $4$ ml, ikkinchisidan sekundiga $19^\\circ$C li $5$ ml suv oqadi. Ikkala jo'mrak birga $20$ sekund ochilsa, aralashma harorati necha gradus bo'ladi?",
        'Из первого крана за секунду вытекает $4$ мл воды температурой $15^\\circ$C, из второго — $5$ мл температурой $19^\\circ$C. Оба крана открыты вместе $20$ секунд. Какой будет температура смеси (в градусах)?',
        'The first tap gives $4$ ml of water at $15^\\circ$C per second, the second $5$ ml at $19^\\circ$C per second. Both are open together for $20$ seconds. What is the temperature of the mixture (in degrees)?',
      ),
      '$17\\frac{2}{9}$',
      ['$16\\frac{1}{9}$', '$17\\frac{1}{9}$', '$16\\frac{2}{9}$'],
      [
        T(
          '$20$ sekundda: birinchisidan $4\\cdot 20=80$ ml, ikkinchisidan $5\\cdot 20=100$ ml suv.',
          'За $20$ секунд: из первого $4\\cdot 20=80$ мл, из второго $5\\cdot 20=100$ мл.',
          'In $20$ seconds: $4\\cdot 20=80$ ml from the first tap and $5\\cdot 20=100$ ml from the second.',
        ),
        T(
          "Aralashma harorati — hajmlar bo'yicha o'rtacha: $t=\\frac{80\\cdot 15+100\\cdot 19}{80+100}$.",
          'Температура смеси — среднее, взвешенное по объёмам: $t=\\frac{80\\cdot 15+100\\cdot 19}{80+100}$.',
          'The temperature of the mixture is the average weighted by volume: $t=\\frac{80\\cdot 15+100\\cdot 19}{80+100}$.',
        ),
        S('$t=\\frac{1200+1900}{180}=\\frac{3100}{180}=\\frac{155}{9}=17\\frac{2}{9}$'),
      ],
      H(
        T(
          "Oddiy o'rtacha $17^\\circ$ emas: suv miqdorlari har xil.",
          'Это не простое среднее $17^\\circ$: количества воды разные.',
          'It is not the plain average $17^\\circ$: the amounts of water differ.',
        ),
        T(
          "Vaznli o'rta arifmetikni toping, vazn — suv hajmi.",
          'Найдите взвешенное среднее, вес — объём воды.',
          'Find the weighted mean with the volumes as weights.',
        ),
        S('$t=\\frac{4\\cdot 15+5\\cdot 19}{4+5}$'),
      ),
      'solve(Eq(80*(t-15),100*(19-t)),t)[0]',
      '155/9',
    ),
  ),
  past(
    51,
    'att-parameters',
    3,
    mc(
      T(
        "$y=x^2+5x+3$ funksiya grafigiga $y=2$ to'g'ri chiziqqa nisbatan simmetrik bo'lgan grafik tenglamasini toping.",
        'Найдите уравнение графика, симметричного графику функции $y=x^2+5x+3$ относительно прямой $y=2$.',
        'Find the equation of the graph symmetric to the graph of $y=x^2+5x+3$ about the line $y=2$.',
      ),
      '$y=-x^2-5x+1$',
      ['$y=x^2-5x+1$', '$y=-x^2+5x-1$', '$y=x^2-5x-1$'],
      [
        T(
          "$y=2$ ga nisbatan simmetriyada $(x;y)$ nuqta $(x;4-y)$ ga o'tadi, chunki $\\frac{y+y'}{2}=2$.",
          "При симметрии относительно $y=2$ точка $(x;y)$ переходит в $(x;4-y)$, так как $\\frac{y+y'}{2}=2$.",
          "Reflection in $y=2$ sends $(x,y)$ to $(x,4-y)$ because $\\frac{y+y'}{2}=2$.",
        ),
        S('$4-y=x^2+5x+3$'),
        S('$y=4-x^2-5x-3=-x^2-5x+1$'),
      ],
      H(
        T(
          "Bu simmetriyada absissa o'zgarmaydi, ordinata o'zgaradi.",
          'При этой симметрии абсцисса не меняется, меняется ордината.',
          'This reflection keeps the abscissa and changes the ordinate.',
        ),
        T(
          "$y$ va uning tasviri $y'$ ning o'rta arifmetigi $2$ ga teng.",
          "Среднее арифметическое $y$ и его образа $y'$ равно $2$.",
          "The mean of $y$ and its image $y'$ is $2$.",
        ),
        S("$y'=4-(x^2+5x+3)$"),
      ),
      '(lambda t: 2-((t**2+5*t+3)-2))(10)',
      '-10**2-5*10+1',
    ),
  ),
  past(
    52,
    'att-expressions',
    4,
    mcf(
      T(
        "$P(x)$ va $Q(x)$ ko'phadlar uchun $\\frac{Q(x)+4x+10}{P(x)+1}=x^2+1$. $Q(x-1)$ ni $x-3$ ga bo'lgandagi qoldiq $10$ ga teng. $P(x)$ ni $x-2$ ga bo'lgandagi qoldiqni toping.",
        'Для многочленов $P(x)$ и $Q(x)$ верно $\\frac{Q(x)+4x+10}{P(x)+1}=x^2+1$. Остаток от деления $Q(x-1)$ на $x-3$ равен $10$. Найдите остаток от деления $P(x)$ на $x-2$.',
        'Polynomials $P(x)$ and $Q(x)$ satisfy $\\frac{Q(x)+4x+10}{P(x)+1}=x^2+1$. The remainder of $Q(x-1)$ on division by $x-3$ is $10$. Find the remainder of $P(x)$ on division by $x-2$.',
      ),
      [23, 5],
      [
        [25, 8],
        [28, 5],
        [5, 24],
      ],
      [
        T(
          "Bezu teoremasi: $Q(x-1)$ ni $x-3$ ga bo'lgandagi qoldiq $Q(3-1)=Q(2)=10$.",
          'По теореме Безу остаток от деления $Q(x-1)$ на $x-3$ равен $Q(3-1)=Q(2)=10$.',
          'By the remainder theorem, $Q(x-1)$ divided by $x-3$ leaves $Q(3-1)=Q(2)=10$.',
        ),
        T(
          "Izlangan qoldiq $P(2)$. Tenglikka $x=2$ ni qo'yamiz: $\\frac{Q(2)+8+10}{P(2)+1}=5$.",
          'Искомый остаток — $P(2)$. Подставим $x=2$: $\\frac{Q(2)+8+10}{P(2)+1}=5$.',
          'The required remainder is $P(2)$. Put $x=2$: $\\frac{Q(2)+8+10}{P(2)+1}=5$.',
        ),
        S('$\\frac{28}{P(2)+1}=5\\;\\Rightarrow\\; P(2)=\\frac{28}{5}-1=\\frac{23}{5}$'),
      ],
      H(
        T(
          "Bezu teoremasi bilan ikkala qoldiqni ko'phad qiymati sifatida yozing.",
          'По теореме Безу запишите оба остатка как значения многочленов.',
          'Use the remainder theorem to write both remainders as values of the polynomials.',
        ),
        T(
          "$Q(x-1)$ da $x=3$ qo'yilsa, $Q$ ning qaysi nuqtadagi qiymati chiqadi?",
          'Если в $Q(x-1)$ подставить $x=3$, в какой точке получится значение $Q$?',
          'If $x=3$ is put into $Q(x-1)$, at which point is $Q$ evaluated?',
        ),
        S('$\\frac{10+4\\cdot 2+10}{P(2)+1}=2^2+1$'),
      ),
      'solve(Eq((10+4*2+10),(2**2+1)*(p+1)),p)[0]',
    ),
  ),
  past(
    53,
    'att-probability',
    2,
    mcf(
      T(
        "Birinchi idishda $4$ ta qizil va $4$ ta ko'k, ikkinchisida $3$ ta qizil va $4$ ta ko'k, uchinchisida $5$ ta qizil va $3$ ta ko'k shar bor. Tavakkaliga bitta idish tanlanib, undan bitta shar olindi. Uning qizil bo'lish ehtimolini toping.",
        'В первой урне $4$ красных и $4$ синих шара, во второй $3$ красных и $4$ синих, в третьей $5$ красных и $3$ синих. Наугад выбирают урну и достают один шар. Найдите вероятность того, что он красный.',
        'The first urn has $4$ red and $4$ blue balls, the second $3$ red and $4$ blue, the third $5$ red and $3$ blue. An urn is chosen at random and one ball is drawn. Find the probability that it is red.',
      ),
      [29, 56],
      [
        [1, 3],
        [12, 23],
        [1, 2],
      ],
      [
        T(
          'Har bir idishdan qizil shar chiqish ehtimoli: $\\frac{4}{8}$, $\\frac{3}{7}$, $\\frac{5}{8}$.',
          'Вероятности красного шара по урнам: $\\frac{4}{8}$, $\\frac{3}{7}$, $\\frac{5}{8}$.',
          'The chances of red from each urn are $\\frac{4}{8}$, $\\frac{3}{7}$, $\\frac{5}{8}$.',
        ),
        T(
          'Har bir idish $\\frac{1}{3}$ ehtimol bilan tanlanadi: $P=\\frac{1}{3}\\left(\\frac{4}{8}+\\frac{3}{7}+\\frac{5}{8}\\right)$.',
          'Каждая урна выбирается с вероятностью $\\frac{1}{3}$: $P=\\frac{1}{3}\\left(\\frac{4}{8}+\\frac{3}{7}+\\frac{5}{8}\\right)$.',
          'Each urn is chosen with probability $\\frac{1}{3}$: $P=\\frac{1}{3}\\left(\\frac{4}{8}+\\frac{3}{7}+\\frac{5}{8}\\right)$.',
        ),
        S('$P=\\frac{1}{3}\\cdot\\frac{28+24+35}{56}=\\frac{87}{168}=\\frac{29}{56}$'),
      ],
      H(
        T(
          "Sharlarni bir idishga aralashtirib bo'lmaydi: idishlarda sharlar soni har xil.",
          'Нельзя просто смешать все шары: в урнах их разное количество.',
          'You cannot just mix all the balls: the urns hold different numbers of them.',
        ),
        T(
          "To'la ehtimollik formulasini qo'llang.",
          'Примените формулу полной вероятности.',
          'Use the total probability formula.',
        ),
        S('$P=\\frac{1}{3}\\left(\\frac{4}{8}+\\frac{3}{7}+\\frac{5}{8}\\right)$'),
      ),
      '(lambda u: (u[0]+u[1]+u[2])/3)([Rational(a,a+b) for a,b in [(4,4),(3,4),(5,3)]])',
    ),
  ),
  past(
    54,
    'att-circles',
    3,
    mc(
      T(
        "Radiusi $R$ bo'lgan aylanaga muntazam to'rtburchak, oltiburchak va sakkizburchak ichki chizilgan, ularning tomonlari mos ravishda $a$, $b$, $c$. $a^2+b^2+c^2$ ni $R$ orqali ifodalang.",
        'В окружность радиуса $R$ вписаны правильные четырёхугольник, шестиугольник и восьмиугольник со сторонами $a$, $b$, $c$ соответственно. Выразите $a^2+b^2+c^2$ через $R$.',
        'A regular quadrilateral, hexagon and octagon with sides $a$, $b$, $c$ respectively are inscribed in a circle of radius $R$. Express $a^2+b^2+c^2$ through $R$.',
      ),
      '$R^2(5-\\sqrt{2})$',
      ['$R^2(2+\\sqrt{5})$', '$R^2(2-\\sqrt{5})$', '$R^2(5+\\sqrt{2})$'],
      [
        T(
          "Ichki chizilgan muntazam $n$ burchak tomoni markaziy burchagi $\\frac{360^\\circ}{n}$ bo'lgan vatar. Kosinuslar teoremasi: $a_n^2=2R^2\\left(1-\\cos\\frac{360^\\circ}{n}\\right)$.",
          'Сторона вписанного правильного $n$-угольника — хорда с центральным углом $\\frac{360^\\circ}{n}$. По теореме косинусов $a_n^2=2R^2\\left(1-\\cos\\frac{360^\\circ}{n}\\right)$.',
          'A side of an inscribed regular $n$-gon is a chord with central angle $\\frac{360^\\circ}{n}$. By the cosine rule $a_n^2=2R^2\\left(1-\\cos\\frac{360^\\circ}{n}\\right)$.',
        ),
        S('$a^2=2R^2(1-\\cos 90^\\circ)=2R^2,\\quad b^2=2R^2(1-\\cos 60^\\circ)=R^2$'),
        S('$c^2=2R^2(1-\\cos 45^\\circ)=R^2(2-\\sqrt{2})$'),
        S('$a^2+b^2+c^2=R^2(2+1+2-\\sqrt{2})=R^2(5-\\sqrt{2})$'),
      ],
      H(
        T(
          'Har bir tomon — shu aylananing vatari. Uning markaziy burchagi qancha?',
          'Каждая сторона — хорда этой окружности. Каков её центральный угол?',
          'Each side is a chord of this circle. What is its central angle?',
        ),
        T(
          "Kosinuslar teoremasini qo'llang: markaziy burchaklar $90^\\circ$, $60^\\circ$, $45^\\circ$.",
          'Примените теорему косинусов: центральные углы $90^\\circ$, $60^\\circ$, $45^\\circ$.',
          'Use the cosine rule; the central angles are $90^\\circ$, $60^\\circ$, $45^\\circ$.',
        ),
        S('$a_n^2=2R^2\\left(1-\\cos\\frac{360^\\circ}{n}\\right)$'),
      ),
      '(2*sin(pi/4))**2+(2*sin(pi/6))**2+(2*sin(pi/8))**2',
      '5-sqrt(2)',
    ),
  ),
  past(
    55,
    'att-binomial',
    4,
    mcn(
      T(
        "$\\left(\\sqrt[3]{x}+\\frac{1}{x}\\right)^n$ yoyilmasining boshidan $5$-hadi $x$ ga bog'liq emas. Yoyilmaning eng katta binomial koeffitsiyentini toping.",
        'В разложении $\\left(\\sqrt[3]{x}+\\frac{1}{x}\\right)^n$ пятый от начала член не зависит от $x$. Найдите наибольший биномиальный коэффициент разложения.',
        'In the expansion of $\\left(\\sqrt[3]{x}+\\frac{1}{x}\\right)^n$ the fifth term from the beginning does not depend on $x$. Find the largest binomial coefficient of the expansion.',
      ),
      12870,
      [13800, 9056, 12150],
      [
        T(
          '$5$-hadda $k=4$: $T_5=C_n^4\\left(x^{1/3}\\right)^{n-4}\\left(x^{-1}\\right)^4=C_n^4\\,x^{\\frac{n-4}{3}-4}$.',
          'Для пятого члена $k=4$: $T_5=C_n^4\\left(x^{1/3}\\right)^{n-4}\\left(x^{-1}\\right)^4=C_n^4\\,x^{\\frac{n-4}{3}-4}$.',
          'For the fifth term $k=4$: $T_5=\\binom{n}{4}\\left(x^{1/3}\\right)^{n-4}\\left(x^{-1}\\right)^4=\\binom{n}{4}x^{\\frac{n-4}{3}-4}$.',
        ),
        T(
          "Had $x$ ga bog'liq emas: $\\frac{n-4}{3}-4=0$, $n=16$.",
          'Член не зависит от $x$: $\\frac{n-4}{3}-4=0$, $n=16$.',
          'The term is free of $x$: $\\frac{n-4}{3}-4=0$, $n=16$.',
        ),
        T(
          "$n=16$ juft, eng katta koeffitsiyent o'rtada: $C_{16}^{8}=12870$.",
          '$n=16$ чётное, наибольший коэффициент посередине: $C_{16}^{8}=12870$.',
          '$n=16$ is even, so the largest coefficient is the middle one: $\\binom{16}{8}=12870$.',
        ),
      ],
      H(
        T(
          'Umumiy had: $T_{k+1}=C_n^k a^{n-k}b^k$. $5$-had uchun $k$ nechaga teng?',
          'Общий член: $T_{k+1}=C_n^k a^{n-k}b^k$. Чему равно $k$ для пятого члена?',
          'General term: $T_{k+1}=\\binom{n}{k}a^{n-k}b^k$. What is $k$ for the fifth term?',
        ),
        T(
          "$x$ ning ko'rsatkichini nolga tenglang va $n$ ni toping.",
          'Приравняйте показатель при $x$ к нулю и найдите $n$.',
          'Set the exponent of $x$ to zero and find $n$.',
        ),
        T(
          '$n=16$, eng katta koeffitsiyent $C_{16}^{8}$.',
          '$n=16$, наибольший коэффициент $C_{16}^{8}$.',
          '$n=16$, the largest coefficient is $\\binom{16}{8}$.',
        ),
      ),
      'max(((1+x)**solve(Rational(1,3)*(n-4)-4,n)[0]).expand().as_poly(x).all_coeffs())',
    ),
  ),
  past(
    56,
    'att-combinatorics',
    3,
    mcn(
      T(
        "$6$ ta aktyor va $4$ ta aktrisadan $6$ kishilik guruh tuziladi. Guruhda kamida $2$ ta aktrisa bo'ladigan necha xil guruh bor?",
        'Из $6$ актёров и $4$ актрис составляют группу из $6$ человек. Сколько существует групп, в которых не менее $2$ актрис?',
        'A group of $6$ people is formed from $6$ actors and $4$ actresses. How many such groups include at least $2$ actresses?',
      ),
      185,
      [180, 225, 105],
      [
        T(
          'Jami $10$ kishidan $6$ kishilik guruhlar: $C_{10}^6=210$.',
          'Всего групп по $6$ из $10$ человек: $C_{10}^6=210$.',
          'All groups of $6$ out of $10$ people: $\\binom{10}{6}=210$.',
        ),
        T(
          'Aktrisasiz guruhlar: $C_6^6=1$. Bitta aktrisali guruhlar: $C_4^1\\cdot C_6^5=4\\cdot 6=24$.',
          'Групп без актрис: $C_6^6=1$. С одной актрисой: $C_4^1\\cdot C_6^5=4\\cdot 6=24$.',
          'Groups with no actress: $\\binom{6}{6}=1$. With one actress: $\\binom{4}{1}\\cdot\\binom{6}{5}=4\\cdot 6=24$.',
        ),
        S('$210-1-24=185$'),
        T(
          'Tekshirish: $C_4^2C_6^4+C_4^3C_6^3+C_4^4C_6^2=90+80+15=185$.',
          'Проверка: $C_4^2C_6^4+C_4^3C_6^3+C_4^4C_6^2=90+80+15=185$.',
          'Check: $\\binom{4}{2}\\binom{6}{4}+\\binom{4}{3}\\binom{6}{3}+\\binom{4}{4}\\binom{6}{2}=90+80+15=185$.',
        ),
      ],
      H(
        T(
          '«Kamida $2$» ning teskarisi: $0$ yoki $1$ ta aktrisa.',
          'Противоположное к «не менее $2$»: $0$ или $1$ актриса.',
          'The opposite of “at least $2$” is $0$ or $1$ actress.',
        ),
        T(
          'Barcha guruhlardan mos kelmaydiganlarini ayiring.',
          'Из всех групп вычтите неподходящие.',
          'Remove the unsuitable groups from all groups.',
        ),
        T(
          '$C_{10}^6-C_6^6-C_4^1C_6^5$',
          '$C_{10}^6-C_6^6-C_4^1C_6^5$',
          '$\\binom{10}{6}-\\binom{6}{6}-\\binom{4}{1}\\binom{6}{5}$',
        ),
      ),
      '(lambda p,q: p.coeff(x,2)*q.coeff(x,4)+p.coeff(x,3)*q.coeff(x,3)+p.coeff(x,4)*q.coeff(x,2))(((1+x)**4).expand(),((1+x)**6).expand())',
    ),
  ),
  past(
    57,
    'att-trigonometry',
    3,
    mc(
      T(
        'Tengsizlikni yeching ($k\\in\\mathbb{Z}$): $\\cos^2x\\le\\frac{\\sqrt{2}}{2}+\\sin^2x$.',
        'Решите неравенство ($k\\in\\mathbb{Z}$): $\\cos^2x\\le\\frac{\\sqrt{2}}{2}+\\sin^2x$.',
        'Solve the inequality ($k\\in\\mathbb{Z}$): $\\cos^2x\\le\\frac{\\sqrt{2}}{2}+\\sin^2x$.',
      ),
      '$\\frac{\\pi}{8}+\\pi k\\le x\\le\\frac{7\\pi}{8}+\\pi k$',
      [
        '$\\frac{\\pi}{4}+\\pi k\\le x\\le\\frac{7\\pi}{4}+\\pi k$',
        '$-\\frac{\\pi}{8}+\\pi k\\le x\\le\\frac{\\pi}{8}+\\pi k$',
        '$\\frac{\\pi}{8}+2\\pi k\\le x\\le\\frac{7\\pi}{8}+2\\pi k$',
      ],
      [
        S(
          '$\\cos^2x-\\sin^2x\\le\\frac{\\sqrt{2}}{2}\\;\\Leftrightarrow\\;\\cos 2x\\le\\frac{\\sqrt{2}}{2}$',
        ),
        T(
          'Birlik aylanada $\\cos t\\le\\frac{\\sqrt{2}}{2}$ sharti $\\frac{\\pi}{4}\\le t\\le\\frac{7\\pi}{4}$ yoyda bajariladi, davri $2\\pi$.',
          'На единичной окружности $\\cos t\\le\\frac{\\sqrt{2}}{2}$ на дуге $\\frac{\\pi}{4}\\le t\\le\\frac{7\\pi}{4}$, период $2\\pi$.',
          'On the unit circle $\\cos t\\le\\frac{\\sqrt{2}}{2}$ holds on the arc $\\frac{\\pi}{4}\\le t\\le\\frac{7\\pi}{4}$, with period $2\\pi$.',
        ),
        S('$\\frac{\\pi}{4}+2\\pi k\\le 2x\\le\\frac{7\\pi}{4}+2\\pi k$'),
        T(
          "$2$ ga bo'lamiz: $\\frac{\\pi}{8}+\\pi k\\le x\\le\\frac{7\\pi}{8}+\\pi k$, $k\\in\\mathbb{Z}$.",
          'Делим на $2$: $\\frac{\\pi}{8}+\\pi k\\le x\\le\\frac{7\\pi}{8}+\\pi k$, $k\\in\\mathbb{Z}$.',
          'Divide by $2$: $\\frac{\\pi}{8}+\\pi k\\le x\\le\\frac{7\\pi}{8}+\\pi k$, $k\\in\\mathbb{Z}$.',
        ),
      ],
      H(
        T(
          "$\\sin^2x$ ni chap tomonga o'tkazib, ikkilangan burchak formulasini qo'llang.",
          'Перенесите $\\sin^2x$ влево и примените формулу двойного угла.',
          'Move $\\sin^2x$ to the left and use the double-angle formula.',
        ),
        T(
          '$\\cos t\\le\\frac{\\sqrt{2}}{2}$ yoyini birlik aylanada belgilang ($t=2x$).',
          'Отметьте дугу $\\cos t\\le\\frac{\\sqrt{2}}{2}$ на единичной окружности ($t=2x$).',
          'Mark the arc $\\cos t\\le\\frac{\\sqrt{2}}{2}$ on the unit circle ($t=2x$).',
        ),
        T(
          "$\\frac{\\pi}{4}+2\\pi k\\le 2x\\le\\frac{7\\pi}{4}+2\\pi k$ ni $2$ ga bo'ling.",
          'Разделите $\\frac{\\pi}{4}+2\\pi k\\le 2x\\le\\frac{7\\pi}{4}+2\\pi k$ на $2$.',
          'Divide $\\frac{\\pi}{4}+2\\pi k\\le 2x\\le\\frac{7\\pi}{4}+2\\pi k$ by $2$.',
        ),
      ),
    ),
  ),
  past(
    58,
    'att-numbers',
    2,
    mc(
      T(
        'Hisoblang: $\\sqrt{\\left(\\sqrt{5}-\\frac{5}{2}\\right)^2}+\\sqrt[3]{\\left(\\sqrt{5}-\\frac{3}{2}\\right)^3}$.',
        'Вычислите: $\\sqrt{\\left(\\sqrt{5}-\\frac{5}{2}\\right)^2}+\\sqrt[3]{\\left(\\sqrt{5}-\\frac{3}{2}\\right)^3}$.',
        'Compute $\\sqrt{\\left(\\sqrt{5}-\\frac{5}{2}\\right)^2}+\\sqrt[3]{\\left(\\sqrt{5}-\\frac{3}{2}\\right)^3}$.',
      ),
      '$1$',
      ['$2\\sqrt{5}-4$', '$0$', '$4-2\\sqrt{5}$'],
      [
        S('$\\sqrt{a^2}=|a|,\\quad\\sqrt[3]{b^3}=b$'),
        T(
          '$\\sqrt{5}<\\sqrt{6{,}25}=\\frac{5}{2}$, demak $\\left|\\sqrt{5}-\\frac{5}{2}\\right|=\\frac{5}{2}-\\sqrt{5}$.',
          '$\\sqrt{5}<\\sqrt{6{,}25}=\\frac{5}{2}$, значит $\\left|\\sqrt{5}-\\frac{5}{2}\\right|=\\frac{5}{2}-\\sqrt{5}$.',
          '$\\sqrt{5}<\\sqrt{6.25}=\\frac{5}{2}$, so $\\left|\\sqrt{5}-\\frac{5}{2}\\right|=\\frac{5}{2}-\\sqrt{5}$.',
        ),
        S('$\\frac{5}{2}-\\sqrt{5}+\\sqrt{5}-\\frac{3}{2}=1$'),
      ],
      H(
        T(
          'Juft va toq darajali ildiz bir xil soddalashmaydi.',
          'Корни чётной и нечётной степени упрощаются по-разному.',
          'Even and odd roots simplify differently.',
        ),
        T(
          '$\\sqrt{a^2}=|a|$. $\\sqrt{5}$ va $\\frac{5}{2}$ ni solishtiring.',
          '$\\sqrt{a^2}=|a|$. Сравните $\\sqrt{5}$ и $\\frac{5}{2}$.',
          '$\\sqrt{a^2}=|a|$. Compare $\\sqrt{5}$ and $\\frac{5}{2}$.',
        ),
        S('$\\left(\\frac{5}{2}-\\sqrt{5}\\right)+\\left(\\sqrt{5}-\\frac{3}{2}\\right)$'),
      ),
      'sqrt((sqrt(5)-Rational(5,2))**2)+((sqrt(5)-Rational(3,2))**3)**Rational(1,3)',
      '1',
    ),
  ),
  past(
    59,
    'att-probability',
    3,
    mcf(
      T(
        "Iqtisodiy o'sish yuqori, o'rtacha va past bo'lish ehtimollari $0{,}3$, $0{,}5$ va $0{,}2$. Dollar narxi oshish ehtimoli yuqori o'sish davrida $0{,}7$, o'rtacha o'sish davrida $0{,}4$, past o'sish davrida $0{,}2$. Hozir dollar narxi oshmoqda. Hozirgi davr yuqori o'sish davri bo'lish ehtimolini toping.",
        'Вероятности высокого, среднего и низкого экономического роста равны $0{,}3$, $0{,}5$ и $0{,}2$. Курс доллара растёт с вероятностью $0{,}7$ при высоком росте экономики, $0{,}4$ при среднем и $0{,}2$ при низком. Сейчас курс доллара растёт. Найдите вероятность того, что сейчас период высокого роста.',
        'The probabilities of high, medium and low economic growth are $0.3$, $0.5$ and $0.2$. The dollar rises with probability $0.7$ in a period of high growth, $0.4$ in medium and $0.2$ in low growth. The dollar is rising now. Find the probability that this is a period of high growth.',
      ),
      [7, 15],
      [
        [18, 25],
        [3, 25],
        [15, 82],
      ],
      [
        M('$P(H_1)P(A\\mid H_1)=0{,}3\\cdot 0{,}7=0{,}21$'),
        M('$0{,}5\\cdot 0{,}4=0{,}20,\\quad 0{,}2\\cdot 0{,}2=0{,}04$'),
        T(
          "To'la ehtimollik: $P(A)=0{,}21+0{,}20+0{,}04=0{,}45$.",
          'Полная вероятность: $P(A)=0{,}21+0{,}20+0{,}04=0{,}45$.',
          'Total probability: $P(A)=0.21+0.20+0.04=0.45$.',
        ),
        T(
          'Bayes formulasi: $P(H_1\\mid A)=\\frac{0{,}21}{0{,}45}=\\frac{7}{15}$.',
          'Формула Байеса: $P(H_1\\mid A)=\\frac{0{,}21}{0{,}45}=\\frac{7}{15}$.',
          "Bayes' formula: $P(H_1\\mid A)=\\frac{0.21}{0.45}=\\frac{7}{15}$.",
        ),
      ],
      H(
        T(
          "Natija ma'lum (dollar oshmoqda), sababi (davr turi) so'ralmoqda.",
          'Результат известен (доллар растёт), спрашивают о причине (тип периода).',
          'The outcome is known (the dollar rises); the cause (type of period) is asked.',
        ),
        T(
          "Uch davr uchun ehtimollar ko'paytmasini toping va qo'shing.",
          'Для трёх периодов найдите произведения вероятностей и сложите.',
          'For the three periods find the products of probabilities and add them.',
        ),
        M(
          '$P(H_1\\mid A)=\\frac{0{,}3\\cdot 0{,}7}{0{,}3\\cdot 0{,}7+0{,}5\\cdot 0{,}4+0{,}2\\cdot 0{,}2}$',
        ),
      ),
      '(lambda a,b,c: Rational(a,a+b+c))(3*7,5*4,2*2)',
    ),
  ),
  past(
    60,
    'att-numbers',
    3,
    mcn(
      T(
        '$x$, $y$, $z$ natural sonlar uchun EKUB$(x;y)=12$, $5x=9y$ va $7x=12z$. $x+y-z$ ni toping.',
        'Для натуральных $x$, $y$, $z$ НОД$(x;y)=12$, $5x=9y$ и $7x=12z$. Найдите $x+y-z$.',
        'For natural numbers $x$, $y$, $z$ we have $\\gcd(x,y)=12$, $5x=9y$ and $7x=12z$. Find $x+y-z$.',
      ),
      105,
      [102, 103, 104],
      [
        T(
          "$5x=9y$ dan $\\frac{x}{y}=\\frac{9}{5}$. $9$ va $5$ o'zaro tub, demak $x=9k$, $y=5k$ va EKUB$(x;y)=k=12$.",
          'Из $5x=9y$ получаем $\\frac{x}{y}=\\frac{9}{5}$. Числа $9$ и $5$ взаимно просты, значит $x=9k$, $y=5k$ и НОД$(x;y)=k=12$.',
          'From $5x=9y$ we get $\\frac{x}{y}=\\frac{9}{5}$. Since $9$ and $5$ are coprime, $x=9k$, $y=5k$ and $\\gcd(x,y)=k=12$.',
        ),
        S('$x=9\\cdot 12=108,\\quad y=5\\cdot 12=60$'),
        S('$z=\\frac{7x}{12}=\\frac{7\\cdot 108}{12}=63$'),
        S('$x+y-z=108+60-63=105$'),
      ],
      H(
        T(
          '$5x=9y$ dan $x:y$ nisbatni toping.',
          'Из $5x=9y$ найдите отношение $x:y$.',
          'Find the ratio $x:y$ from $5x=9y$.',
        ),
        T(
          "$x=9k$, $y=5k$ bo'lsa, EKUB nimaga teng?",
          'Если $x=9k$, $y=5k$, чему равен НОД?',
          'If $x=9k$, $y=5k$, what is the GCD?',
        ),
        T(
          '$k=12$: $x=108$, $y=60$, $z=\\frac{7x}{12}$.',
          '$k=12$: $x=108$, $y=60$, $z=\\frac{7x}{12}$.',
          '$k=12$: $x=108$, $y=60$, $z=\\frac{7x}{12}$.',
        ),
      ),
      '[9*k+5*k-Rational(7*9*k,12) for k in [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16] if Integer(9*k).gcd(5*k)==12][0]',
    ),
  ),
  past(
    61,
    'att-round-solids',
    4,
    mc(
      T(
        "Yotiq silindrsimon idishda suv bor, suv sathi o'qdan pastda. Asos markazi $O$, asos radiusi $R=8$, $O$ dan suv sathigacha masofa $OA=4\\sqrt{2}$, silindr balandligi (uzunligi) $h=2$. Suv hajmini toping.",
        'В горизонтально лежащем цилиндрическом сосуде вода, её уровень ниже оси. $O$ — центр основания, радиус основания $R=8$, расстояние от $O$ до поверхности воды $OA=4\\sqrt{2}$, высота (длина) цилиндра $h=2$. Найдите объём воды.',
        'A cylindrical vessel lies on its side and holds water whose level is below the axis. $O$ is the centre of the base, the base radius is $R=8$, the distance from $O$ to the water surface is $OA=4\\sqrt{2}$, and the height (length) of the cylinder is $h=2$. Find the volume of water.',
      ),
      '$32(\\pi-2)$',
      ['$32(\\pi-3)$', '$36(\\pi-2)$', '$36(\\pi-3)$'],
      [
        T(
          'Suvning asosdagi kesimi — doira segmenti. Vatar uchi $B$ uchun $\\cos\\angle AOB=\\frac{OA}{R}=\\frac{4\\sqrt{2}}{8}=\\frac{\\sqrt{2}}{2}$, demak $\\angle AOB=45^\\circ$, markaziy burchak $90^\\circ$.',
          'Сечение воды плоскостью основания — круговой сегмент. Для конца хорды $B$: $\\cos\\angle AOB=\\frac{OA}{R}=\\frac{4\\sqrt{2}}{8}=\\frac{\\sqrt{2}}{2}$, значит $\\angle AOB=45^\\circ$, центральный угол $90^\\circ$.',
          'The water meets the base in a circular segment. For the chord end $B$: $\\cos\\angle AOB=\\frac{OA}{R}=\\frac{4\\sqrt{2}}{8}=\\frac{\\sqrt{2}}{2}$, so $\\angle AOB=45^\\circ$ and the central angle is $90^\\circ$.',
        ),
        T(
          'Sektor yuzi $\\frac{\\pi R^2}{4}=16\\pi$, uchburchak yuzi $\\frac{R^2}{2}=32$.',
          'Площадь сектора $\\frac{\\pi R^2}{4}=16\\pi$, площадь треугольника $\\frac{R^2}{2}=32$.',
          'The sector has area $\\frac{\\pi R^2}{4}=16\\pi$ and the triangle $\\frac{R^2}{2}=32$.',
        ),
        T(
          'Segment yuzi: $S=16\\pi-32=16(\\pi-2)$.',
          'Площадь сегмента: $S=16\\pi-32=16(\\pi-2)$.',
          'Area of the segment: $S=16\\pi-32=16(\\pi-2)$.',
        ),
        S('$V=S\\cdot h=16(\\pi-2)\\cdot 2=32(\\pi-2)$'),
      ],
      H(
        T(
          "Suv — asosi doira segmenti bo'lgan to'g'ri jism.",
          'Вода — прямое тело, в основании которого круговой сегмент.',
          'The water is a right solid whose base is a circular segment.',
        ),
        T(
          'Segment yuzi — sektor va uchburchak yuzlari ayirmasi. Markaziy burchakni $OA$ va $R$ dan toping.',
          'Площадь сегмента — разность площадей сектора и треугольника. Центральный угол найдите по $OA$ и $R$.',
          'The segment is a sector minus a triangle. Find the central angle from $OA$ and $R$.',
        ),
        T(
          'Markaziy burchak $90^\\circ$: $V=\\left(\\frac{\\pi R^2}{4}-\\frac{R^2}{2}\\right)h$.',
          'Центральный угол $90^\\circ$: $V=\\left(\\frac{\\pi R^2}{4}-\\frac{R^2}{2}\\right)h$.',
          'The central angle is $90^\\circ$: $V=\\left(\\frac{\\pi R^2}{4}-\\frac{R^2}{2}\\right)h$.',
        ),
      ),
      '2*2*(sqrt(64-x**2)).integrate((x,4*sqrt(2),8))',
      '32*(pi-2)',
    ),
    {
      figure: {
        alt: {
          uz: "Silindr asosi: markazi O, radiusi 8, pastki segment suv bilan to'lgan, OA suv sathiga perpendikulyar va 4√2 ga teng",
          ru: 'Основание цилиндра: центр O, радиус 8, нижний сегмент заполнен водой, OA перпендикулярно поверхности воды и равно 4√2',
          en: 'Base of the cylinder: centre O, radius 8, the lower segment is filled with water, OA is perpendicular to the water surface and equals 4√2',
        },
        w: 240,
        items: [
          { t: 'circle', c: [0, 0], r: 8 },
          {
            t: 'curve',
            p: Array.from({ length: 19 }, (_, i) => {
              const w = ((225 + 5 * i) * Math.PI) / 180;
              return [
                Number((8 * Math.cos(w)).toFixed(3)),
                Number((8 * Math.sin(w)).toFixed(3)),
              ] as [number, number];
            }),
            shade: true,
          },
          { t: 'seg', a: [-5.657, -5.657], b: [5.657, -5.657] },
          { t: 'seg', a: [0, 0], b: [0, -5.657] },
          { t: 'seg', a: [0, 0], b: [5.657, -5.657] },
          { t: 'right', v: [0, -5.657], a: [0, 0], b: [-5.657, -5.657] },
          { t: 'dot', at: [0, 0] },
          { t: 'text', at: [0, 0], s: 'O', pos: 'n' },
          { t: 'text', at: [0, -5.657], s: 'A', pos: 's' },
          { t: 'text', at: [5.657, -5.657], s: 'B', pos: 'se' },
          { t: 'text', at: [0, -2.8], s: '4√2', pos: 'w' },
          { t: 'text', at: [2.9, -2.8], s: '8', pos: 'ne' },
        ],
      },
    },
  ),
];
