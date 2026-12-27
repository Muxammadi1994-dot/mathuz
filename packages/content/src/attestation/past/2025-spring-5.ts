/** Attestation, spring 2025: questions 81–100. */
import type { FigureItem, Pt } from '../../figure';
import { H, S, T, mcf, mcn, piOpt, pyRange, sqOpt } from '../../programs/bank-kit';
import { mc } from '../../school/kit';
import { past, type PastItem } from './types';

type Side = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';
const seg = (a: Pt, b: Pt, o: { dash?: boolean; arrow?: boolean; bold?: boolean } = {}) =>
  ({ t: 'seg', a, b, ...o }) satisfies FigureItem;
const txt = (at: Pt, s: string, pos?: Side) =>
  ({ t: 'text', at, s, ...(pos ? { pos } : {}) }) satisfies FigureItem;
const poly = (p: Pt[], shade = false) =>
  ({ t: 'poly', p, ...(shade ? { shade } : {}) }) satisfies FigureItem;

export const spring2025e: PastItem[] = [
  past(
    81,
    'att-quadrilaterals',
    3,
    mcf(
      T(
        "$ABCD$ to'g'ri to'rtburchakda $AB=6$, $BC=8$. $AB$ tomonda $E$, $BC$ tomonda $F$ nuqta shunday olinganki, $EF\\parallel AC$ va $EBF$ uchburchak perimetrining $AEFCD$ beshburchak perimetriga nisbati $3:7$. $EF$ ni toping.",
        'В прямоугольнике $ABCD$ $AB=6$, $BC=8$. На сторонах $AB$ и $BC$ взяты точки $E$ и $F$ так, что $EF\\parallel AC$, а периметр треугольника $EBF$ относится к периметру пятиугольника $AEFCD$ как $3:7$. Найдите $EF$.',
        'In rectangle $ABCD$, $AB=6$ and $BC=8$. Points $E$ on $AB$ and $F$ on $BC$ are such that $EF\\parallel AC$ and the perimeters of triangle $EBF$ and pentagon $AEFCD$ are in the ratio $3:7$. Find $EF$.',
      ),
      [14, 3],
      [
        [5, 1],
        [13, 3],
        [4, 1],
      ],
      [
        T(
          "$AC=\\sqrt{6^2+8^2}=10$. $EF\\parallel AC$, shuning uchun $\\triangle EBF\\sim\\triangle ABC$. O'xshashlik koeffitsiyenti $k$ bo'lsin: $BE=6k$, $BF=8k$, $EF=10k$.",
          '$AC=\\sqrt{6^2+8^2}=10$. Так как $EF\\parallel AC$, то $\\triangle EBF\\sim\\triangle ABC$. Пусть коэффициент подобия $k$: $BE=6k$, $BF=8k$, $EF=10k$.',
          '$AC=\\sqrt{6^2+8^2}=10$. Since $EF\\parallel AC$, $\\triangle EBF\\sim\\triangle ABC$. Let the ratio be $k$: $BE=6k$, $BF=8k$, $EF=10k$.',
        ),
        S('$P_{EBF}=6k+8k+10k=24k$'),
        S('$P_{AEFCD}=(6-6k)+10k+(8-8k)+6+8=28-4k$'),
        S(
          '$\\frac{24k}{28-4k}=\\frac{3}{7}\\Rightarrow 168k=84-12k\\Rightarrow k=\\frac{84}{180}=\\frac{7}{15}$',
        ),
        S('$EF=10k=10\\cdot\\frac{7}{15}=\\frac{14}{3}$'),
      ],
      H(
        T(
          "Kesilgan uchburchak $ABC$ uchburchakka o'xshash.",
          'Отсечённый треугольник подобен треугольнику $ABC$.',
          'The triangle cut off is similar to triangle $ABC$.',
        ),
        T(
          'Ikkala perimetrni bitta $k$ koeffitsiyent orqali yozing.',
          'Запишите оба периметра через один коэффициент $k$.',
          'Write both perimeters through one ratio $k$.',
        ),
        S('$\\frac{24k}{28-4k}=\\frac{3}{7},\\quad EF=10k$'),
      ),
      'solve(Eq(7*(x+6*x/10+8*x/10), 3*(2*(6+8)-6*x/10-8*x/10+x)), x)[0]',
    ),
    {
      figure: {
        alt: {
          uz: "ABCD to'g'ri to'rtburchak, AC diagonal va unga parallel EF kesma",
          ru: 'Прямоугольник ABCD, диагональ AC и параллельный ей отрезок EF',
          en: 'Rectangle ABCD with diagonal AC and segment EF parallel to it',
        },
        items: [
          poly([
            [0, 0],
            [0, 6],
            [8, 6],
            [8, 0],
          ]),
          poly(
            [
              [0, 3.2],
              [0, 6],
              [3.733, 6],
            ],
            true,
          ),
          seg([0, 0], [8, 6], { dash: true }),
          txt([0, 0], 'A', 'sw'),
          txt([0, 6], 'B', 'nw'),
          txt([8, 6], 'C', 'ne'),
          txt([8, 0], 'D', 'se'),
          txt([0, 3.2], 'E', 'w'),
          txt([3.733, 6], 'F', 'n'),
        ],
      },
    },
  ),
  past(
    82,
    'att-circles',
    3,
    mc(
      T(
        'Rombning bir uchi yarim doira markazida, qolgan uchta uchi yarim aylanada yotadi. Yarim doira yuzining romb yuziga nisbatini toping.',
        'Одна вершина ромба лежит в центре полукруга, а три другие — на полуокружности. Найдите отношение площади полукруга к площади ромба.',
        'One vertex of a rhombus is the centre of a half-disc and the other three lie on the semicircle. Find the ratio of the area of the half-disc to the area of the rhombus.',
      ),
      '$\\frac{\\pi}{\\sqrt{3}}$',
      ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{\\sqrt{2}}$', '$\\frac{\\pi}{3}$'],
      [
        T(
          '$O$ — markaz, $OABC$ — romb, $R$ — radius. $A$, $B$, $C$ aylanada, demak $OA=OB=OC=R$; romb tomonlari ham $R$ ga teng.',
          'Пусть $O$ — центр, $OABC$ — ромб, $R$ — радиус. Точки $A$, $B$, $C$ на окружности, поэтому $OA=OB=OC=R$; стороны ромба тоже равны $R$.',
          'Let $O$ be the centre, $OABC$ the rhombus and $R$ the radius. $A$, $B$, $C$ are on the circle, so $OA=OB=OC=R$; the sides of the rhombus also equal $R$.',
        ),
        T(
          "$OAB$ va $OBC$ uchburchaklarning hamma tomoni $R$, ya'ni ular muntazam: $S_{OABC}=2\\cdot\\frac{R^2\\sqrt{3}}{4}=\\frac{R^2\\sqrt{3}}{2}$.",
          'Все стороны треугольников $OAB$ и $OBC$ равны $R$, то есть они правильные: $S_{OABC}=2\\cdot\\frac{R^2\\sqrt{3}}{4}=\\frac{R^2\\sqrt{3}}{2}$.',
          'All sides of triangles $OAB$ and $OBC$ equal $R$, so they are equilateral: $S_{OABC}=2\\cdot\\frac{R^2\\sqrt{3}}{4}=\\frac{R^2\\sqrt{3}}{2}$.',
        ),
        T(
          'Yarim doira yuzi $\\frac{\\pi R^2}{2}$, nisbat $\\frac{\\pi R^2}{2}:\\frac{R^2\\sqrt{3}}{2}=\\frac{\\pi}{\\sqrt{3}}$.',
          'Площадь полукруга $\\frac{\\pi R^2}{2}$, отношение $\\frac{\\pi R^2}{2}:\\frac{R^2\\sqrt{3}}{2}=\\frac{\\pi}{\\sqrt{3}}$.',
          'The half-disc has area $\\frac{\\pi R^2}{2}$, so the ratio is $\\frac{\\pi R^2}{2}:\\frac{R^2\\sqrt{3}}{2}=\\frac{\\pi}{\\sqrt{3}}$.',
        ),
      ],
      H(
        T(
          'Rombning markazdan chiquvchi diagonali ham radiusga teng.',
          'Диагональ ромба, выходящая из центра, тоже равна радиусу.',
          'The diagonal of the rhombus from the centre also equals the radius.',
        ),
        T(
          'Bu diagonal rombni qanday ikkita uchburchakka ajratadi?',
          'На какие два треугольника эта диагональ делит ромб?',
          'What two triangles does this diagonal make?',
        ),
        T(
          'Romb yuzi: $2\\cdot\\frac{R^2\\sqrt{3}}{4}$.',
          'Площадь ромба: $2\\cdot\\frac{R^2\\sqrt{3}}{4}$.',
          'Area of the rhombus: $2\\cdot\\frac{R^2\\sqrt{3}}{4}$.',
        ),
      ),
      '(pi/2)/sin(2*pi/3)',
      'pi/sqrt(3)',
    ),
    {
      figure: {
        alt: {
          uz: 'Yarim doira, uning markazi O va unga ichki chizilgan OABC romb',
          ru: 'Полукруг с центром O и ромб OABC в нём',
          en: 'Half-disc with centre O and rhombus OABC inside it',
        },
        items: [
          { t: 'arc', c: [0, 0], rx: 4, ry: 4, from: 0, to: 180 },
          seg([-4, 0], [4, 0]),
          poly(
            [
              [0, 0],
              [3.464, 2],
              [0, 4],
              [-3.464, 2],
            ],
            true,
          ),
          txt([0, 0], 'O', 's'),
          txt([3.464, 2], 'A', 'ne'),
          txt([0, 4], 'B', 'n'),
          txt([-3.464, 2], 'C', 'nw'),
        ],
      },
    },
  ),
  past(
    83,
    'att-round-solids',
    4,
    mc(
      T(
        "Radiusi $4\\sqrt{3}$ bo'lgan yarim sharga silindr ichki chizilgan: bir asosi yarim shar asosida, ikkinchi asosining aylanasi sferada. Bunday silindr hajmining eng katta qiymatini toping.",
        'В полушар радиуса $4\\sqrt{3}$ вписан цилиндр: одно основание лежит на основании полушара, окружность другого — на сфере. Найдите наибольший возможный объём такого цилиндра.',
        'A cylinder is inscribed in a half-ball of radius $4\\sqrt{3}$: one base lies on the base of the half-ball and the circle of the other base lies on the sphere. Find the greatest possible volume of the cylinder.',
      ),
      piOpt(128),
      [piOpt(126), piOpt(124), piOpt(130)],
      [
        T(
          "Silindr balandligi $h$, radiusi $r$ bo'lsin. O'q kesimda $r^2+h^2=(4\\sqrt{3})^2=48$.",
          'Пусть высота цилиндра $h$, радиус $r$. В осевом сечении $r^2+h^2=(4\\sqrt{3})^2=48$.',
          'Let the cylinder have height $h$ and radius $r$. In the axial section $r^2+h^2=(4\\sqrt{3})^2=48$.',
        ),
        S('$V(h)=\\pi r^2h=\\pi(48-h^2)h=\\pi(48h-h^3),\\quad 0<h<4\\sqrt{3}$'),
        T(
          "$V'(h)=\\pi(48-3h^2)=0\\Rightarrow h=4$. $h<4$ da hosila musbat, $h>4$ da manfiy — bu maksimum.",
          "$V'(h)=\\pi(48-3h^2)=0\\Rightarrow h=4$. При $h<4$ производная положительна, при $h>4$ отрицательна — это максимум.",
          "$V'(h)=\\pi(48-3h^2)=0\\Rightarrow h=4$. The derivative is positive for $h<4$ and negative for $h>4$, so this is the maximum.",
        ),
        S('$V=\\pi(48-16)\\cdot 4=128\\pi$'),
      ],
      H(
        T(
          "O'q kesimni chizing: $r$, $h$ va shar radiusi to'g'ri burchakli uchburchak hosil qiladi.",
          'Нарисуйте осевое сечение: $r$, $h$ и радиус шара образуют прямоугольный треугольник.',
          'Draw the axial section: $r$, $h$ and the radius of the ball form a right triangle.',
        ),
        T(
          'Hajmni faqat $h$ ning funksiyasi qilib yozing va hosilasini oling.',
          'Запишите объём как функцию только от $h$ и найдите производную.',
          'Write the volume as a function of $h$ only and differentiate.',
        ),
        S('$V(h)=\\pi(48h-h^3),\\quad 48-3h^2=0$'),
      ),
      '(lambda f: max([f.subs(x,s) for s in solve(f.diff(x),x)]))(pi*(48-x**2)*x)',
      '128*pi',
    ),
    {
      figure: {
        alt: {
          uz: "Yarim shar va silindrning o'q kesimi: yarim doiraga ichki chizilgan to'g'ri to'rtburchak",
          ru: 'Осевое сечение полушара и цилиндра: прямоугольник в полукруге',
          en: 'Axial section of the half-ball and the cylinder: a rectangle in a half-disc',
        },
        items: [
          { t: 'arc', c: [0, 0], rx: 6.928, ry: 6.928, from: 0, to: 180 },
          seg([-6.928, 0], [6.928, 0]),
          poly(
            [
              [-5.657, 0],
              [5.657, 0],
              [5.657, 4],
              [-5.657, 4],
            ],
            true,
          ),
          seg([0, 0], [5.657, 4], { dash: true }),
          txt([2.6, 1.95], '4√3', 'nw'),
          txt([2.8, 0], 'r', 's'),
          txt([5.657, 1.8], 'h', 'w'),
        ],
      },
    },
  ),
  past(
    84,
    'att-binomial',
    3,
    mcf(
      T(
        "$\\left(x^3+\\frac{y^2}{2x}\\right)^9$ yoyilmasida $kx^7y^n$ ko'rinishdagi had bor. $k$ koeffitsiyentni toping.",
        'В разложении $\\left(x^3+\\frac{y^2}{2x}\\right)^9$ есть член вида $kx^7y^n$. Найдите коэффициент $k$.',
        'The expansion of $\\left(x^3+\\frac{y^2}{2x}\\right)^9$ contains a term of the form $kx^7y^n$. Find the coefficient $k$.',
      ),
      [63, 16],
      [
        [61, 16],
        [59, 16],
        [57, 16],
      ],
      [
        T(
          'Umumiy had: $T_{m+1}=C_9^m\\left(x^3\\right)^{9-m}\\left(\\frac{y^2}{2x}\\right)^m=\\frac{C_9^m}{2^m}x^{27-4m}y^{2m}$.',
          'Общий член: $T_{m+1}=C_9^m\\left(x^3\\right)^{9-m}\\left(\\frac{y^2}{2x}\\right)^m=\\frac{C_9^m}{2^m}x^{27-4m}y^{2m}$.',
          'General term: $T_{m+1}=C_9^m\\left(x^3\\right)^{9-m}\\left(\\frac{y^2}{2x}\\right)^m=\\frac{C_9^m}{2^m}x^{27-4m}y^{2m}$.',
        ),
        T(
          "$x$ ning darajasi $7$ bo'lishi kerak: $27-4m=7\\Rightarrow m=5$ (bunda $n=2m=10$).",
          'Степень $x$ должна быть равна $7$: $27-4m=7\\Rightarrow m=5$ (тогда $n=2m=10$).',
          'The power of $x$ must be $7$: $27-4m=7\\Rightarrow m=5$ (then $n=2m=10$).',
        ),
        S('$k=\\frac{C_9^5}{2^5}=\\frac{126}{32}=\\frac{63}{16}$'),
      ],
      H(
        T(
          'Yoyilmaning umumiy hadini yozing.',
          'Запишите общий член разложения.',
          'Write the general term of the expansion.',
        ),
        T(
          "$x$ ning darajalarini yig'ing va $7$ ga tenglang.",
          'Соберите степени $x$ и приравняйте показатель к $7$.',
          'Collect the powers of $x$ and set the exponent equal to $7$.',
        ),
        S('$27-4m=7,\\quad k=\\frac{C_9^m}{2^m}$'),
      ),
      '((x**3+y**2/(2*x))**9).expand().coeff(x,7).coeff(y,10)',
    ),
  ),
  past(
    85,
    'att-integral',
    3,
    mc(
      T(
        "$y=x^2+4$, $y=2$, $x=0$ va $x=2$ chiziqlar bilan chegaralangan shakl $Oy$ o'qi atrofida aylantirildi. Hosil bo'lgan jism hajmini toping.",
        'Фигура, ограниченная линиями $y=x^2+4$, $y=2$, $x=0$ и $x=2$, вращается вокруг оси $Oy$. Найдите объём полученного тела.',
        'The region bounded by $y=x^2+4$, $y=2$, $x=0$ and $x=2$ is rotated about the $y$-axis. Find the volume of the solid.',
      ),
      piOpt(16),
      [piOpt(24), piOpt(18), piOpt(14)],
      [
        T(
          "$x=2$ da $y=8$. Shaklni o'rab turgan to'g'ri to'rtburchak ($0\\le x\\le 2$, $2\\le y\\le 8$) aylanib, radiusi $2$, balandligi $6$ bo'lgan silindr hosil qiladi: $V_1=\\pi\\cdot 2^2\\cdot 6=24\\pi$.",
          'При $x=2$ имеем $y=8$. Прямоугольник $0\\le x\\le 2$, $2\\le y\\le 8$, содержащий фигуру, при вращении даёт цилиндр радиуса $2$ и высоты $6$: $V_1=\\pi\\cdot 2^2\\cdot 6=24\\pi$.',
          'At $x=2$ we have $y=8$. The rectangle $0\\le x\\le 2$, $2\\le y\\le 8$ containing the region gives a cylinder of radius $2$ and height $6$: $V_1=\\pi\\cdot 2^2\\cdot 6=24\\pi$.',
        ),
        T(
          "Parabola ustidagi bo'sh qism uchun $x^2=y-4$, $4\\le y\\le 8$: $V_2=\\pi\\int_4^8(y-4)dy=\\pi\\cdot\\frac{4^2}{2}=8\\pi$.",
          'Для пустой части над параболой $x^2=y-4$, $4\\le y\\le 8$: $V_2=\\pi\\int_4^8(y-4)dy=\\pi\\cdot\\frac{4^2}{2}=8\\pi$.',
          'For the empty part above the parabola $x^2=y-4$, $4\\le y\\le 8$: $V_2=\\pi\\int_4^8(y-4)dy=\\pi\\cdot\\frac{4^2}{2}=8\\pi$.',
        ),
        S('$V=V_1-V_2=24\\pi-8\\pi=16\\pi$'),
      ],
      H(
        T(
          "Shaklni chizing: u to'g'ri to'rtburchakdan parabola ustidagi qismni olib tashlash bilan hosil bo'ladi.",
          'Нарисуйте фигуру: она получается из прямоугольника удалением части над параболой.',
          'Sketch the region: it is a rectangle with the part above the parabola removed.',
        ),
        T(
          "$Oy$ atrofida aylanganda hajm $\\pi\\int x^2dy$ bo'ladi, bu yerda $x^2=y-4$.",
          'При вращении вокруг $Oy$ объём равен $\\pi\\int x^2dy$, где $x^2=y-4$.',
          'For rotation about the $y$-axis the volume is $\\pi\\int x^2dy$ with $x^2=y-4$.',
        ),
        S('$V=\\pi\\cdot 2^2\\cdot 6-\\pi\\int_4^8(y-4)dy$'),
      ),
      '(2*pi*x*(x**2+4-2)).integrate((x,0,2))',
      '16*pi',
    ),
    {
      figure: {
        alt: {
          uz: "y = x² + 4 parabola, y = 2 va x = 2 to'g'ri chiziqlar hamda Oy o'qi orasidagi bo'yalgan soha",
          ru: 'Закрашенная область между параболой y = x² + 4, прямыми y = 2, x = 2 и осью Oy',
          en: 'Shaded region between the parabola y = x² + 4, the lines y = 2, x = 2 and the y-axis',
        },
        items: [
          { t: 'axes', x: [-1, 4], y: [-0.6, 9] },
          {
            t: 'curve',
            shade: true,
            p: [
              [0, 2],
              [2, 2],
              ...Array.from({ length: 21 }, (_, i): Pt => [2 - i / 10, (2 - i / 10) ** 2 + 4]),
            ],
          },
          {
            t: 'curve',
            p: Array.from({ length: 29 }, (_, i): Pt => [i / 10 - 0.7, (i / 10 - 0.7) ** 2 + 4]),
          },
          seg([-0.7, 2], [3.4, 2]),
          seg([2, 0], [2, 8]),
          txt([0, 2], '2', 'sw'),
          txt([0, 4], '4', 'sw'),
          txt([2, 0], '2', 's'),
        ],
      },
    },
  ),
  past(
    86,
    'att-derivative',
    5,
    mc(
      T(
        "To'g'ri to'rtburchak shaklidagi qog'ozning kichik tomoni $12$. Bir burchagi qarama-qarshi katta tomonga tekkuncha buklandi (rasmga qarang), $x$ — buklash chizig'ining kichik tomondagi uchidan shu tomonning ikkinchi uchigacha bo'lgan masofa. $x$ ning qanday qiymatida bo'yalgan uchburchakning yuzi eng kichik bo'ladi?",
        'Меньшая сторона прямоугольного листа равна $12$. Один угол листа загнули так, что он коснулся противоположной большей стороны (см. рисунок); $x$ — расстояние от конца линии сгиба на меньшей стороне до другого конца этой стороны. При каком $x$ площадь закрашенного треугольника наименьшая?',
        'The shorter side of a rectangular sheet is $12$. One corner is folded until it touches the opposite longer side (see the picture); $x$ is the distance from the end of the crease on the shorter side to the other end of that side. For which $x$ is the area of the shaded triangle the smallest?',
      ),
      '$4$',
      ['$3$', '$6$', '$4\\sqrt{3}$'],
      [
        T(
          "Buklangan burchak tushgan nuqta $P$, uning yonidagi uch $K$ bo'lsin. Buklanganda uzunlik saqlanadi: uchburchakning bir kateti $12-x$. Unda $PK=\\sqrt{(12-x)^2-x^2}=\\sqrt{144-24x}$.",
          'Пусть угол попал в точку $P$, а ближайшая вершина листа — $K$. При сгибании длины сохраняются: один катет треугольника равен $12-x$. Тогда $PK=\\sqrt{(12-x)^2-x^2}=\\sqrt{144-24x}$.',
          'Let the corner land at $P$ and let $K$ be the nearest vertex of the sheet. Folding keeps lengths, so one leg of the triangle is $12-x$. Then $PK=\\sqrt{(12-x)^2-x^2}=\\sqrt{144-24x}$.',
        ),
        T(
          "Ikkinchi katet $y$. Uning yuqori uchidan pastki tomonga $12$ ga teng perpendikulyar tushiramiz. $P$ dagi burchak $90^\\circ$ bo'lgani uchun hosil bo'lgan uchburchak yonidagi uchburchakka o'xshash: $\\frac{y}{12-x}=\\frac{12}{PK}$.",
          'Второй катет — $y$. Из его верхнего конца опустим перпендикуляр длины $12$ на нижнюю сторону. Угол при $P$ прямой, поэтому полученный треугольник подобен соседнему: $\\frac{y}{12-x}=\\frac{12}{PK}$.',
          'Let the other leg be $y$. Drop the perpendicular of length $12$ from its upper end to the lower side. The angle at $P$ is right, so this triangle is similar to the neighbouring one: $\\frac{y}{12-x}=\\frac{12}{PK}$.',
        ),
        S('$S(x)=\\frac{1}{2}(12-x)y=\\frac{6(12-x)^2}{\\sqrt{144-24x}},\\quad 0\\le x<6$'),
        T(
          "$S$ va $g(x)=\\frac{(12-x)^4}{6-x}$ bir vaqtda eng kichik bo'ladi: $g'(x)=\\frac{(12-x)^3\\left(-4(6-x)+(12-x)\\right)}{(6-x)^2}=\\frac{3(12-x)^3(x-4)}{(6-x)^2}$.",
          "$S$ и $g(x)=\\frac{(12-x)^4}{6-x}$ достигают минимума одновременно: $g'(x)=\\frac{(12-x)^3\\left(-4(6-x)+(12-x)\\right)}{(6-x)^2}=\\frac{3(12-x)^3(x-4)}{(6-x)^2}$.",
          "$S$ and $g(x)=\\frac{(12-x)^4}{6-x}$ are smallest at the same point: $g'(x)=\\frac{(12-x)^3\\left(-4(6-x)+(12-x)\\right)}{(6-x)^2}=\\frac{3(12-x)^3(x-4)}{(6-x)^2}$.",
        ),
        T(
          "$x<4$ da $g'<0$, $4<x<6$ da $g'>0$. Demak yuza $x=4$ da eng kichik (u $32\\sqrt{3}$ ga teng).",
          "При $x<4$ $g'<0$, при $4<x<6$ $g'>0$. Значит, площадь наименьшая при $x=4$ (она равна $32\\sqrt{3}$).",
          "For $x<4$ we have $g'<0$ and for $4<x<6$ we have $g'>0$. So the area is smallest at $x=4$ (it equals $32\\sqrt{3}$).",
        ),
      ],
      H(
        T(
          "Bo'yalgan uchburchak to'g'ri burchakli; bitta kateti $12-x$.",
          'Закрашенный треугольник прямоугольный, один его катет $12-x$.',
          'The shaded triangle is right-angled and one leg is $12-x$.',
        ),
        T(
          "Ikkinchi katetni o'xshash uchburchaklardan toping va yuzani $x$ ning funksiyasi qilib yozing.",
          'Найдите второй катет из подобия и запишите площадь как функцию от $x$.',
          'Find the other leg from similar triangles and write the area as a function of $x$.',
        ),
        T(
          '$\\frac{(12-x)^4}{6-x}$ ning eng kichik qiymatini hosila bilan toping.',
          'Найдите минимум $\\frac{(12-x)^4}{6-x}$ с помощью производной.',
          'Use the derivative to minimise $\\frac{(12-x)^4}{6-x}$.',
        ),
      ),
      '[s for s in solve(((12-x)**4/(6-x)).diff(x),x) if s<6][0]',
      '4',
    ),
    {
      figure: {
        alt: {
          uz: "To'g'ri to'rtburchak qog'oz, o'ng yuqori burchagi pastki tomonga buklangan; buklangan uchburchak bo'yalgan",
          ru: 'Прямоугольный лист, правый верхний угол загнут на нижнюю сторону; загнутый треугольник закрашен',
          en: 'A rectangular sheet with the top right corner folded onto the lower side; the folded triangle is shaded',
        },
        w: 320,
        items: [
          seg([7.27, 12], [0, 12]),
          seg([0, 12], [0, 0]),
          seg([0, 0], [20, 0]),
          seg([20, 0], [20, 3]),
          seg([7.27, 12], [20, 12], { dash: true }),
          seg([20, 12], [20, 3], { dash: true }),
          poly(
            [
              [7.27, 12],
              [20, 3],
              [11.515, 0],
            ],
            true,
          ),
          { t: 'right', v: [11.515, 0], a: [7.27, 12], b: [20, 3] },
          txt([0, 6], '12', 'w'),
          txt([20, 1.5], 'x', 'e'),
          txt([11.515, 0], 'P', 's'),
          txt([20, 0], 'K', 's'),
        ],
      },
    },
  ),
  past(
    87,
    'att-round-solids',
    3,
    mc(
      T(
        "Kesik konus o'q kesimining diagonallari o'zaro perpendikulyar. Yasovchisi $10$ sm, balandligi $8$ sm bo'lsa, yon sirtining yuzini ($\\text{sm}^2$) toping.",
        'Диагонали осевого сечения усечённого конуса взаимно перпендикулярны. Образующая равна $10$ см, высота $8$ см. Найдите площадь боковой поверхности (в $\\text{см}^2$).',
        'The diagonals of the axial section of a truncated cone are perpendicular. The slant height is $10$ cm and the height is $8$ cm. Find the lateral surface area in $\\text{cm}^2$.',
      ),
      piOpt(80),
      [piOpt(75), piOpt(84), piOpt(88)],
      [
        T(
          "O'q kesim — asoslari $2R$ va $2r$ bo'lgan teng yonli trapetsiya.",
          'Осевое сечение — равнобедренная трапеция с основаниями $2R$ и $2r$.',
          'The axial section is an isosceles trapezoid with bases $2R$ and $2r$.',
        ),
        T(
          "Teng yonli trapetsiyada diagonallar perpendikulyar bo'lsa, ular asoslar bilan $45^\\circ$ burchak hosil qiladi va balandlik o'rta chiziqqa teng: $h=\\frac{2R+2r}{2}=R+r=8$.",
          'В равнобедренной трапеции с перпендикулярными диагоналями диагонали образуют с основаниями угол $45^\\circ$, поэтому высота равна средней линии: $h=\\frac{2R+2r}{2}=R+r=8$.',
          'In an isosceles trapezoid with perpendicular diagonals each diagonal makes $45^\\circ$ with the bases, so the height equals the midline: $h=\\frac{2R+2r}{2}=R+r=8$.',
        ),
        S('$S=\\pi(R+r)\\cdot l=\\pi\\cdot 8\\cdot 10=80\\pi$'),
        T(
          'Tekshirish: $R-r=\\sqrt{10^2-8^2}=6$, demak $R=7$, $r=1$.',
          'Проверка: $R-r=\\sqrt{10^2-8^2}=6$, значит $R=7$, $r=1$.',
          'Check: $R-r=\\sqrt{10^2-8^2}=6$, so $R=7$, $r=1$.',
        ),
      ],
      H(
        T(
          "Yon sirt formulasida $R$ va $r$ ning faqat yig'indisi kerak.",
          'В формуле боковой поверхности нужна только сумма $R$ и $r$.',
          'The lateral area formula needs only the sum of $R$ and $r$.',
        ),
        T(
          "Diagonallari perpendikulyar teng yonli trapetsiyada balandlik o'rta chiziqqa teng.",
          'В равнобедренной трапеции с перпендикулярными диагоналями высота равна средней линии.',
          'In an isosceles trapezoid with perpendicular diagonals the height equals the midline.',
        ),
        S('$R+r=h,\\quad S=\\pi(R+r)l$'),
      ),
      '10*pi*(lambda s: s[0]+s[1])(solve([Eq(x+y,8),Eq((x-y)**2+64,100)],[x,y])[0])',
      '80*pi',
    ),
    {
      figure: {
        alt: {
          uz: "Kesik konusning o'q kesimi: diagonallari perpendikulyar bo'lgan teng yonli trapetsiya",
          ru: 'Осевое сечение усечённого конуса: равнобедренная трапеция с перпендикулярными диагоналями',
          en: 'Axial section of the truncated cone: an isosceles trapezoid with perpendicular diagonals',
        },
        items: [
          poly([
            [-7, 0],
            [7, 0],
            [1, 8],
            [-1, 8],
          ]),
          seg([-7, 0], [1, 8]),
          seg([7, 0], [-1, 8]),
          { t: 'right', v: [0, 7], a: [-7, 0], b: [7, 0] },
          txt([4, 4], '10', 'ne'),
        ],
      },
    },
  ),
  past(
    88,
    'att-binomial',
    3,
    mcn(
      T(
        "$(m-2n^3)^7=m^7+\\ldots+am^pn^6+\\ldots$ bo'lsa, $a+p$ ni toping.",
        'Известно, что $(m-2n^3)^7=m^7+\\ldots+am^pn^6+\\ldots$. Найдите $a+p$.',
        'Given $(m-2n^3)^7=m^7+\\ldots+am^pn^6+\\ldots$, find $a+p$.',
      ),
      89,
      [86, 87, 88],
      [
        T(
          'Umumiy had: $C_7^k m^{7-k}\\left(-2n^3\\right)^k=C_7^k(-2)^k m^{7-k}n^{3k}$.',
          'Общий член: $C_7^k m^{7-k}\\left(-2n^3\\right)^k=C_7^k(-2)^k m^{7-k}n^{3k}$.',
          'General term: $C_7^k m^{7-k}\\left(-2n^3\\right)^k=C_7^k(-2)^k m^{7-k}n^{3k}$.',
        ),
        S('$3k=6\\Rightarrow k=2,\\quad p=7-2=5$'),
        S('$a=C_7^2\\cdot(-2)^2=21\\cdot 4=84$'),
        S('$a+p=84+5=89$'),
      ],
      H(
        T(
          "$n^6$ yoyilmaning qaysi hadida paydo bo'ladi?",
          'В каком члене разложения появляется $n^6$?',
          'In which term of the expansion does $n^6$ appear?',
        ),
        T(
          'Umumiy hadda $n$ ning darajasi $3k$ ga teng.',
          'В общем члене показатель степени $n$ равен $3k$.',
          'In the general term the exponent of $n$ is $3k$.',
        ),
        S('$k=2:\\quad a=C_7^2\\cdot(-2)^2,\\quad p=7-2$'),
      ),
      '((m-2*n**3)**7).expand().coeff(n,6).subs(m,1)+7-6/3',
    ),
  ),
  past(
    89,
    'att-parameters',
    3,
    mcn(
      T(
        "Har qanday $x$ uchun $f(x-1)+f(2x)=14-f(3x-1)$ bo'lsa, $f(2)+f(0)+f(-1)$ ni toping.",
        'Для любого $x$ верно $f(x-1)+f(2x)=14-f(3x-1)$. Найдите $f(2)+f(0)+f(-1)$.',
        'For every $x$, $f(x-1)+f(2x)=14-f(3x-1)$. Find $f(2)+f(0)+f(-1)$.',
      ),
      14,
      [10, 12, 13],
      [
        T(
          "$x=0$: $f(-1)+f(0)=14-f(-1)$, ya'ni $2f(-1)+f(0)=14$.",
          '$x=0$: $f(-1)+f(0)=14-f(-1)$, то есть $2f(-1)+f(0)=14$.',
          '$x=0$: $f(-1)+f(0)=14-f(-1)$, that is $2f(-1)+f(0)=14$.',
        ),
        T(
          "$x=1$: $f(0)+f(2)=14-f(2)$, ya'ni $f(0)+2f(2)=14$.",
          '$x=1$: $f(0)+f(2)=14-f(2)$, то есть $f(0)+2f(2)=14$.',
          '$x=1$: $f(0)+f(2)=14-f(2)$, that is $f(0)+2f(2)=14$.',
        ),
        T(
          "Ikki tenglikni qo'shib, $2$ ga bo'lamiz: $f(-1)+f(0)+f(2)=\\frac{14+14}{2}=14$.",
          'Сложим равенства и разделим на $2$: $f(-1)+f(0)+f(2)=\\frac{14+14}{2}=14$.',
          'Add the equalities and divide by $2$: $f(-1)+f(0)+f(2)=\\frac{14+14}{2}=14$.',
        ),
      ],
      H(
        T(
          "$x$ o'rniga argumentlari $-1$, $0$, $2$ chiqadigan sonlarni qo'ying.",
          'Подставьте вместо $x$ числа, при которых аргументы равны $-1$, $0$, $2$.',
          'Substitute values of $x$ that give the arguments $-1$, $0$, $2$.',
        ),
        T("$x=0$ va $x=1$ ni sinab ko'ring.", 'Попробуйте $x=0$ и $x=1$.', 'Try $x=0$ and $x=1$.'),
        S('$2f(-1)+f(0)=14,\\quad f(0)+2f(2)=14$'),
      ),
      '(lambda s: simplify(s[a]+b+s[c]))(solve([Eq(c+b,14-c),Eq(b+a,14-a)],[a,c]))',
    ),
  ),
  past(
    90,
    'att-numbers',
    2,
    mcn(
      T(
        "$x$ natural son va $\\text{EKUB}(3x;21x)+\\text{EKUK}(4x+8;x+2)=99$ bo'lsa, $x$ ni toping.",
        '$x$ — натуральное число и $\\text{НОД}(3x;21x)+\\text{НОК}(4x+8;x+2)=99$. Найдите $x$.',
        'For a natural number $x$, $\\gcd(3x,21x)+\\operatorname{lcm}(4x+8,x+2)=99$. Find $x$.',
      ),
      13,
      [10, 11, 12],
      [
        T(
          "$21x=7\\cdot 3x$, ya'ni $21x$ soni $3x$ ga bo'linadi: $\\text{EKUB}(3x;21x)=3x$.",
          '$21x=7\\cdot 3x$, то есть $21x$ делится на $3x$: $\\text{НОД}(3x;21x)=3x$.',
          '$21x=7\\cdot 3x$, so $21x$ is divisible by $3x$ and $\\gcd(3x,21x)=3x$.',
        ),
        T(
          "$4x+8=4(x+2)$, ya'ni $4x+8$ soni $x+2$ ga bo'linadi: $\\text{EKUK}(4x+8;x+2)=4x+8$.",
          '$4x+8=4(x+2)$, то есть $4x+8$ делится на $x+2$: $\\text{НОК}(4x+8;x+2)=4x+8$.',
          '$4x+8=4(x+2)$, so $4x+8$ is divisible by $x+2$ and $\\operatorname{lcm}(4x+8,x+2)=4x+8$.',
        ),
        S('$3x+4x+8=99\\Rightarrow 7x=91\\Rightarrow x=13$'),
      ],
      H(
        T(
          "Har bir juftlikda bir son ikkinchisiga bo'linadimi?",
          'Делится ли в каждой паре одно число на другое?',
          'In each pair, is one number divisible by the other?',
        ),
        T(
          "Bir son ikkinchisiga bo'linsa, EKUB — kichigi, EKUK — kattasi.",
          'Если одно число делится на другое, НОД равен меньшему, а НОК — большему.',
          'If one number divides the other, the GCD is the smaller one and the LCM the larger one.',
        ),
        S('$3x+(4x+8)=99$'),
      ),
      `[x for x in ${pyRange(1, 30)} if Integer(3*x).gcd(21*x)+Integer(4*x+8).lcm(x+2)==99][0]`,
    ),
  ),
  past(
    91,
    'att-round-solids',
    2,
    mcf(
      T(
        "Eni $4$, bo'yi $6$ bo'lgan to'g'ri to'rtburchak avval eni atrofida, keyin bo'yi atrofida $360^\\circ$ ga aylantirildi. Birinchi jism hajmining ikkinchi jism hajmiga nisbatini toping.",
        'Прямоугольник шириной $4$ и длиной $6$ повернули на $360^\\circ$ сначала вокруг ширины, затем вокруг длины. Найдите отношение объёма первого тела к объёму второго.',
        'A rectangle of width $4$ and length $6$ is rotated through $360^\\circ$ first about its width and then about its length. Find the ratio of the first volume to the second.',
      ),
      [3, 2],
      [
        [4, 3],
        [2, 1],
        [5, 4],
      ],
      [
        T(
          "Eni atrofida aylantirsak, $r=6$, $h=4$ bo'lgan silindr hosil bo'ladi: $V_1=\\pi\\cdot 6^2\\cdot 4=144\\pi$.",
          'При вращении вокруг ширины получаем цилиндр с $r=6$, $h=4$: $V_1=\\pi\\cdot 6^2\\cdot 4=144\\pi$.',
          'Rotation about the width gives a cylinder with $r=6$, $h=4$: $V_1=\\pi\\cdot 6^2\\cdot 4=144\\pi$.',
        ),
        T(
          "Bo'yi atrofida aylantirsak, $r=4$, $h=6$: $V_2=\\pi\\cdot 4^2\\cdot 6=96\\pi$.",
          'При вращении вокруг длины $r=4$, $h=6$: $V_2=\\pi\\cdot 4^2\\cdot 6=96\\pi$.',
          'Rotation about the length gives $r=4$, $h=6$: $V_2=\\pi\\cdot 4^2\\cdot 6=96\\pi$.',
        ),
        S('$\\frac{V_1}{V_2}=\\frac{144\\pi}{96\\pi}=\\frac{3}{2}$'),
      ],
      H(
        T(
          "Ikkala holda ham silindr hosil bo'ladi.",
          'В обоих случаях получается цилиндр.',
          'Both times the solid is a cylinder.',
        ),
        T(
          "Aylanish o'qi bo'lgan tomon — balandlik, ikkinchi tomon — radius.",
          'Сторона, лежащая на оси вращения, — высота, другая сторона — радиус.',
          'The side on the axis is the height and the other side is the radius.',
        ),
        S('$\\frac{V_1}{V_2}=\\frac{\\pi\\cdot 6^2\\cdot 4}{\\pi\\cdot 4^2\\cdot 6}$'),
      ),
      '(36*pi*x**0).integrate((x,0,4))/(16*pi*x**0).integrate((x,0,6))',
    ),
  ),
  past(
    92,
    'att-numbers',
    3,
    mcn(
      T(
        "$18^{2895}+6$ sonini $16$ ga bo'lgandagi qoldiqni toping.",
        'Найдите остаток от деления числа $18^{2895}+6$ на $16$.',
        'Find the remainder when $18^{2895}+6$ is divided by $16$.',
      ),
      6,
      [1, 2, 4],
      [
        T(
          '$18=2\\cdot 9$, shuning uchun $18^{2895}=2^{2895}\\cdot 9^{2895}$.',
          '$18=2\\cdot 9$, поэтому $18^{2895}=2^{2895}\\cdot 9^{2895}$.',
          '$18=2\\cdot 9$, so $18^{2895}=2^{2895}\\cdot 9^{2895}$.',
        ),
        T(
          "$2895>4$, demak $2^{2895}$ soni $2^4=16$ ga bo'linadi va $18^{2895}$ ning qoldig'i $0$.",
          '$2895>4$, значит $2^{2895}$ делится на $2^4=16$, и остаток числа $18^{2895}$ равен $0$.',
          '$2895>4$, so $2^{2895}$ is divisible by $2^4=16$ and $18^{2895}$ leaves remainder $0$.',
        ),
        T(
          "Yig'indining qoldig'i: $0+6=6$.",
          'Остаток суммы: $0+6=6$.',
          'The remainder of the sum is $0+6=6$.',
        ),
      ],
      H(
        T(
          "$18$ va $16$ ning umumiy ko'paytuvchisi bormi?",
          'Есть ли у $18$ и $16$ общий множитель?',
          'Do $18$ and $16$ have a common factor?',
        ),
        T(
          "$16=2^4$: $18^{2895}$ da nechta $2$ ko'paytuvchi bor?",
          '$16=2^4$: сколько множителей $2$ содержит $18^{2895}$?',
          '$16=2^4$: how many factors $2$ does $18^{2895}$ have?',
        ),
        T(
          "$18^{2895}$ soni $16$ ga qoldiqsiz bo'linadi, faqat $6$ qoladi.",
          '$18^{2895}$ делится на $16$ без остатка, остаётся только $6$.',
          '$18^{2895}$ is divisible by $16$, so only $6$ is left.',
        ),
      ),
      '(lambda v: v - 16*floor(v/16))(Integer(18)**2895+6)',
    ),
  ),
  past(
    93,
    'att-round-solids',
    2,
    mcf(
      T(
        "Konus balandligining o'rtasidan asosga parallel tekislik o'tkazildi (rasm). Kesilgan kichik konus hajmining katta konus hajmiga nisbatini toping.",
        'Через середину высоты конуса проведена плоскость, параллельная основанию (рисунок). Найдите отношение объёма отсечённого малого конуса к объёму большого конуса.',
        'A plane parallel to the base passes through the midpoint of the height of a cone (see the picture). Find the ratio of the volume of the small cone cut off to the volume of the large cone.',
      ),
      [1, 8],
      [
        [1, 4],
        [3, 4],
        [7, 8],
      ],
      [
        T(
          "Kesim asosga parallel, shuning uchun kichik konus katta konusga o'xshash.",
          'Сечение параллельно основанию, поэтому малый конус подобен большому.',
          'The section is parallel to the base, so the small cone is similar to the large one.',
        ),
        T(
          "O'xshashlik koeffitsiyenti balandliklar nisbatiga teng: $k=\\frac{h}{2h}=\\frac{1}{2}$.",
          'Коэффициент подобия равен отношению высот: $k=\\frac{h}{2h}=\\frac{1}{2}$.',
          'The ratio of similarity is the ratio of the heights: $k=\\frac{h}{2h}=\\frac{1}{2}$.',
        ),
        T(
          "O'xshash jismlar hajmlari nisbati $k^3$: $\\left(\\frac{1}{2}\\right)^3=\\frac{1}{8}$.",
          'Объёмы подобных тел относятся как $k^3$: $\\left(\\frac{1}{2}\\right)^3=\\frac{1}{8}$.',
          'Volumes of similar solids are in the ratio $k^3$: $\\left(\\frac{1}{2}\\right)^3=\\frac{1}{8}$.',
        ),
      ],
      H(
        T(
          "Kichik va katta konuslar o'xshash.",
          'Малый и большой конусы подобны.',
          'The small and the large cones are similar.',
        ),
        T(
          "Hajmlar nisbati o'xshashlik koeffitsiyentining nechanchi darajasiga teng?",
          'Какой степени коэффициента подобия равно отношение объёмов?',
          'Which power of the similarity ratio gives the ratio of volumes?',
        ),
        S('$\\frac{V_1}{V_2}=\\left(\\frac{h}{2h}\\right)^3$'),
      ),
      '((x/2)**2).integrate((x,0,1))/((x/2)**2).integrate((x,0,2))',
    ),
    {
      figure: {
        alt: {
          uz: "Konus, balandligining o'rtasidan o'tuvchi asosga parallel kesim, balandlik bo'laklari h va h",
          ru: 'Конус с сечением, параллельным основанию, через середину высоты; отрезки высоты h и h',
          en: 'A cone with a section parallel to the base at half the height; the parts of the height are h and h',
        },
        w: 230,
        items: [
          { t: 'arc', c: [0, 0], rx: 3, ry: 0.7, from: 180, to: 360 },
          { t: 'arc', c: [0, 0], rx: 3, ry: 0.7, from: 0, to: 180, dash: true },
          { t: 'arc', c: [0, 3.5], rx: 1.5, ry: 0.35, from: 180, to: 360 },
          { t: 'arc', c: [0, 3.5], rx: 1.5, ry: 0.35, from: 0, to: 180, dash: true },
          seg([-3, 0], [0, 7]),
          seg([3, 0], [0, 7]),
          seg([0, 0], [0, 7], { dash: true }),
          { t: 'dot', at: [0, 0] },
          { t: 'dot', at: [0, 3.5] },
          txt([0, 5], 'h', 'e'),
          txt([0, 1.6], 'h', 'e'),
        ],
      },
    },
  ),
  past(
    94,
    'att-equations',
    4,
    mcn(
      T(
        '$9^x-2^{\\frac{2x+1}{2}}<2^{\\frac{2x+7}{2}}-3^{2x-1}$ tengsizlikning $[-10;10]$ kesmada nechta butun yechimi bor?',
        'Сколько целых решений имеет неравенство $9^x-2^{\\frac{2x+1}{2}}<2^{\\frac{2x+7}{2}}-3^{2x-1}$ на отрезке $[-10;10]$?',
        'How many integer solutions does $9^x-2^{\\frac{2x+1}{2}}<2^{\\frac{2x+7}{2}}-3^{2x-1}$ have on $[-10,10]$?',
      ),
      12,
      [9, 10, 11],
      [
        T(
          'Asoslari bir xil hadlarni guruhlaymiz: $9^x+\\frac{9^x}{3}<2^x\\sqrt{2}+8\\cdot 2^x\\sqrt{2}$.',
          'Группируем степени с одинаковым основанием: $9^x+\\frac{9^x}{3}<2^x\\sqrt{2}+8\\cdot 2^x\\sqrt{2}$.',
          'Collect powers with equal bases: $9^x+\\frac{9^x}{3}<2^x\\sqrt{2}+8\\cdot 2^x\\sqrt{2}$.',
        ),
        S(
          '$\\frac{4}{3}\\cdot 9^x<9\\sqrt{2}\\cdot 2^x\\Rightarrow\\left(\\frac{9}{2}\\right)^x<\\frac{27\\sqrt{2}}{4}$',
        ),
        T(
          "O'ng tomon $\\frac{9}{2}$ ning darajasi: $\\left(\\frac{9}{2}\\right)^{\\frac{3}{2}}=\\frac{27}{2\\sqrt{2}}=\\frac{27\\sqrt{2}}{4}$.",
          'Правая часть — степень числа $\\frac{9}{2}$: $\\left(\\frac{9}{2}\\right)^{\\frac{3}{2}}=\\frac{27}{2\\sqrt{2}}=\\frac{27\\sqrt{2}}{4}$.',
          'The right side is a power of $\\frac{9}{2}$: $\\left(\\frac{9}{2}\\right)^{\\frac{3}{2}}=\\frac{27}{2\\sqrt{2}}=\\frac{27\\sqrt{2}}{4}$.',
        ),
        T(
          '$\\frac{9}{2}>1$, demak $x<\\frac{3}{2}$. Kesmadagi butun yechimlar: $-10,-9,\\ldots,0,1$ — jami $12$ ta.',
          '$\\frac{9}{2}>1$, значит $x<\\frac{3}{2}$. Целые решения на отрезке: $-10,-9,\\ldots,0,1$ — всего $12$.',
          '$\\frac{9}{2}>1$, so $x<\\frac{3}{2}$. The integers on the interval are $-10,-9,\\ldots,0,1$, that is $12$ numbers.',
        ),
      ],
      H(
        T(
          "$9^x$ va $3^{2x-1}$ ni bir tomonga, $2$ ning darajalarini ikkinchi tomonga o'tkazing.",
          'Перенесите $9^x$ и $3^{2x-1}$ в одну часть, степени $2$ — в другую.',
          'Move $9^x$ and $3^{2x-1}$ to one side and the powers of $2$ to the other.',
        ),
        T(
          "Ikkala tomonni $2^x$ ga bo'ling: $\\left(\\frac{9}{2}\\right)^x$ hosil bo'ladi.",
          'Разделите обе части на $2^x$: получится $\\left(\\frac{9}{2}\\right)^x$.',
          'Divide both sides by $2^x$ to get $\\left(\\frac{9}{2}\\right)^x$.',
        ),
        S('$\\left(\\frac{9}{2}\\right)^x<\\left(\\frac{9}{2}\\right)^{\\frac{3}{2}}$'),
      ),
      `[1 for x in ${pyRange(-10, 10)} if Integer(9)**x-2**(Rational(2*x+1,2)) < 2**(Rational(2*x+7,2))-Integer(3)**(2*x-1)].count(1)`,
    ),
  ),
  past(
    95,
    'att-numbers',
    4,
    mc(
      T(
        '$\\sqrt{5-\\sqrt{7-\\sqrt{24}}}\\cdot\\sqrt{5+\\sqrt{7+\\sqrt{24}}}\\cdot\\sqrt{5+\\sqrt{7-\\sqrt{24}}}\\cdot\\sqrt{5-\\sqrt{7+\\sqrt{24}}}$ ni hisoblang.',
        'Вычислите $\\sqrt{5-\\sqrt{7-\\sqrt{24}}}\\cdot\\sqrt{5+\\sqrt{7+\\sqrt{24}}}\\cdot\\sqrt{5+\\sqrt{7-\\sqrt{24}}}\\cdot\\sqrt{5-\\sqrt{7+\\sqrt{24}}}$.',
        'Compute $\\sqrt{5-\\sqrt{7-\\sqrt{24}}}\\cdot\\sqrt{5+\\sqrt{7+\\sqrt{24}}}\\cdot\\sqrt{5+\\sqrt{7-\\sqrt{24}}}\\cdot\\sqrt{5-\\sqrt{7+\\sqrt{24}}}$.',
      ),
      sqOpt(10, 3),
      [sqOpt(2, 15), sqOpt(4, 15), sqOpt(6, 15)],
      [
        T(
          "Birinchi va uchinchi ko'paytuvchi — qo'shma ifodalar: $\\sqrt{5^2-\\left(7-\\sqrt{24}\\right)}=\\sqrt{18+\\sqrt{24}}$.",
          'Первый и третий множители сопряжённые: $\\sqrt{5^2-\\left(7-\\sqrt{24}\\right)}=\\sqrt{18+\\sqrt{24}}$.',
          'The first and third factors are conjugate: $\\sqrt{5^2-\\left(7-\\sqrt{24}\\right)}=\\sqrt{18+\\sqrt{24}}$.',
        ),
        T(
          "Ikkinchi va to'rtinchi ko'paytuvchi uchun: $\\sqrt{5^2-\\left(7+\\sqrt{24}\\right)}=\\sqrt{18-\\sqrt{24}}$.",
          'Для второго и четвёртого: $\\sqrt{5^2-\\left(7+\\sqrt{24}\\right)}=\\sqrt{18-\\sqrt{24}}$.',
          'For the second and fourth: $\\sqrt{5^2-\\left(7+\\sqrt{24}\\right)}=\\sqrt{18-\\sqrt{24}}$.',
        ),
        S(
          '$\\sqrt{\\left(18+\\sqrt{24}\\right)\\left(18-\\sqrt{24}\\right)}=\\sqrt{324-24}=\\sqrt{300}=10\\sqrt{3}$',
        ),
      ],
      H(
        T(
          "Ichki ildizi bir xil bo'lgan ko'paytuvchilarni juftlang.",
          'Сгруппируйте множители с одинаковым внутренним корнем.',
          'Pair the factors with the same inner root.',
        ),
        T(
          "$(a-b)(a+b)=a^2-b^2$ formulasini ikki marta qo'llang.",
          'Дважды примените формулу $(a-b)(a+b)=a^2-b^2$.',
          'Use $(a-b)(a+b)=a^2-b^2$ twice.',
        ),
        S('$\\sqrt{18+\\sqrt{24}}\\cdot\\sqrt{18-\\sqrt{24}}$'),
      ),
      'sqrt(5-sqrt(7-sqrt(24)))*sqrt(5+sqrt(7+sqrt(24)))*sqrt(5+sqrt(7-sqrt(24)))*sqrt(5-sqrt(7+sqrt(24)))',
      '10*sqrt(3)',
    ),
  ),
  past(
    96,
    'att-numbers',
    4,
    mc(
      T(
        '$\\sqrt{3+\\sqrt{4-\\sqrt{12}}}-\\sqrt{3-\\sqrt{4+\\sqrt{12}}}$ ni hisoblang.',
        'Вычислите $\\sqrt{3+\\sqrt{4-\\sqrt{12}}}-\\sqrt{3-\\sqrt{4+\\sqrt{12}}}$.',
        'Compute $\\sqrt{3+\\sqrt{4-\\sqrt{12}}}-\\sqrt{3-\\sqrt{4+\\sqrt{12}}}$.',
      ),
      '$\\sqrt{2}$',
      ['$0$', '$1$', '$\\sqrt{3}$'],
      [
        S(
          '$4\\pm\\sqrt{12}=4\\pm 2\\sqrt{3}=\\left(\\sqrt{3}\\pm 1\\right)^2\\Rightarrow\\sqrt{4+\\sqrt{12}}=\\sqrt{3}+1,\\ \\sqrt{4-\\sqrt{12}}=\\sqrt{3}-1$',
        ),
        T(
          'Ifoda $\\sqrt{2+\\sqrt{3}}-\\sqrt{2-\\sqrt{3}}$ ga keladi.',
          'Выражение принимает вид $\\sqrt{2+\\sqrt{3}}-\\sqrt{2-\\sqrt{3}}$.',
          'The expression becomes $\\sqrt{2+\\sqrt{3}}-\\sqrt{2-\\sqrt{3}}$.',
        ),
        T(
          'Bu son musbat, kvadrati: $(2+\\sqrt{3})+(2-\\sqrt{3})-2\\sqrt{4-3}=4-2=2$.',
          'Это число положительно, его квадрат: $(2+\\sqrt{3})+(2-\\sqrt{3})-2\\sqrt{4-3}=4-2=2$.',
          'This number is positive and its square is $(2+\\sqrt{3})+(2-\\sqrt{3})-2\\sqrt{4-3}=4-2=2$.',
        ),
        T(
          'Demak javob $\\sqrt{2}$.',
          'Значит, ответ $\\sqrt{2}$.',
          'So the answer is $\\sqrt{2}$.',
        ),
      ],
      H(
        T(
          "Ichki ildiz ostida to'la kvadrat yashiringan.",
          'Под внутренним корнем скрыт полный квадрат.',
          'There is a perfect square under the inner root.',
        ),
        S('$4\\pm 2\\sqrt{3}=\\left(\\sqrt{3}\\pm 1\\right)^2$'),
        T(
          "$\\sqrt{2+\\sqrt{3}}-\\sqrt{2-\\sqrt{3}}$ ni kvadratga ko'taring.",
          'Возведите в квадрат $\\sqrt{2+\\sqrt{3}}-\\sqrt{2-\\sqrt{3}}$.',
          'Square $\\sqrt{2+\\sqrt{3}}-\\sqrt{2-\\sqrt{3}}$.',
        ),
      ),
      'sqrt(3+sqrt(4-sqrt(12)))-sqrt(3-sqrt(4+sqrt(12)))',
      'sqrt(2)',
    ),
  ),
  past(
    97,
    'att-numbers',
    3,
    mcn(
      T(
        "$3^{100}+4^{100}$ yig'indini $7$ ga bo'lgandagi qoldiqni toping.",
        'Найдите остаток от деления суммы $3^{100}+4^{100}$ на $7$.',
        'Find the remainder when $3^{100}+4^{100}$ is divided by $7$.',
      ),
      1,
      [2, 3, 4],
      [
        T(
          "$4\\equiv -3\\pmod 7$ va daraja juft: $4^{100}\\equiv 3^{100}\\pmod 7$. Demak yig'indi $\\equiv 2\\cdot 3^{100}$.",
          '$4\\equiv -3\\pmod 7$, показатель чётный: $4^{100}\\equiv 3^{100}\\pmod 7$. Значит, сумма $\\equiv 2\\cdot 3^{100}$.',
          '$4\\equiv -3\\pmod 7$ and the exponent is even, so $4^{100}\\equiv 3^{100}\\pmod 7$ and the sum is $\\equiv 2\\cdot 3^{100}$.',
        ),
        T(
          '$3^3=27\\equiv -1$, shuning uchun $3^6\\equiv 1\\pmod 7$. $100=6\\cdot 16+4$, demak $3^{100}\\equiv 3^4=81\\equiv 4\\pmod 7$.',
          '$3^3=27\\equiv -1$, поэтому $3^6\\equiv 1\\pmod 7$. $100=6\\cdot 16+4$, значит $3^{100}\\equiv 3^4=81\\equiv 4\\pmod 7$.',
          '$3^3=27\\equiv -1$, so $3^6\\equiv 1\\pmod 7$. Since $100=6\\cdot 16+4$, $3^{100}\\equiv 3^4=81\\equiv 4\\pmod 7$.',
        ),
        T(
          '$2\\cdot 4=8\\equiv 1\\pmod 7$: qoldiq $1$.',
          '$2\\cdot 4=8\\equiv 1\\pmod 7$: остаток $1$.',
          '$2\\cdot 4=8\\equiv 1\\pmod 7$: the remainder is $1$.',
        ),
      ],
      H(
        T(
          "$3$ ning darajalarini $7$ ga bo'lgandagi qoldiqlar takrorlanadi.",
          'Остатки степеней числа $3$ при делении на $7$ повторяются.',
          'The remainders of the powers of $3$ modulo $7$ repeat.',
        ),
        T(
          '$3^6\\equiv 1\\pmod 7$ dan foydalaning.',
          'Воспользуйтесь тем, что $3^6\\equiv 1\\pmod 7$.',
          'Use $3^6\\equiv 1\\pmod 7$.',
        ),
        S('$3^{100}\\equiv 3^4,\\quad 4^{100}\\equiv 3^{100}\\pmod 7$'),
      ),
      '(lambda v: v - 7*floor(v/7))(Integer(3)**100+Integer(4)**100)',
    ),
  ),
  past(
    98,
    'att-probability',
    4,
    mcf(
      T(
        'Anvar va Sardor soat 9:00 dan 10:00 gacha uchrashishga kelishishdi. Har biri shu oraliqda tasodifiy vaqtda keladi, ikkinchisini $15$ minut kutadi va kelmasa ketadi. Ular uchrashmasligi ehtimolini toping.',
        'Анвар и Сардор договорились встретиться между 9:00 и 10:00. Каждый приходит в случайный момент этого часа, ждёт другого $15$ минут и уходит. Найдите вероятность того, что они не встретятся.',
        'Anvar and Sardor agree to meet between 9:00 and 10:00. Each arrives at a random moment of this hour, waits $15$ minutes for the other and leaves. Find the probability that they do not meet.',
      ),
      [9, 16],
      [
        [7, 16],
        [5, 16],
        [11, 16],
      ],
      [
        T(
          "Kelish vaqtlari $x$ va $y$ minut ($0\\le x,y\\le 60$) — tomoni $60$ bo'lgan kvadratning nuqtasi. Hamma hollar yuzi $60^2=3600$.",
          'Моменты прихода $x$ и $y$ минут ($0\\le x,y\\le 60$) — точка квадрата со стороной $60$. Площадь всех случаев $60^2=3600$.',
          'The arrival times $x$ and $y$ minutes ($0\\le x,y\\le 60$) give a point of a square with side $60$. The total area is $60^2=3600$.',
        ),
        T(
          "Ular $|x-y|>15$ bo'lganda uchrashmaydi. Bu kvadrat burchaklaridagi katetlari $60-15=45$ bo'lgan ikkita teng to'g'ri burchakli uchburchak.",
          'Они не встретятся, если $|x-y|>15$. Это два равных прямоугольных треугольника в углах квадрата с катетами $60-15=45$.',
          'They do not meet when $|x-y|>15$: two equal right triangles in the corners of the square with legs $60-15=45$.',
        ),
        S('$S=2\\cdot\\frac{45^2}{2}=2025$'),
        S('$P=\\frac{2025}{3600}=\\left(\\frac{45}{60}\\right)^2=\\frac{9}{16}$'),
      ],
      H(
        T(
          'Ikki kelish vaqtini tekislikdagi bitta nuqta deb qarang.',
          'Рассмотрите два момента прихода как одну точку плоскости.',
          'Treat the two arrival times as one point of the plane.',
        ),
        T(
          'Uchrashmaslik sharti: $|x-y|>15$. Kvadratda shu sohani chizing.',
          'Условие невстречи: $|x-y|>15$. Изобразите эту область в квадрате.',
          'They miss each other when $|x-y|>15$. Draw this region in the square.',
        ),
        S('$P=\\frac{45^2}{60^2}$'),
      ),
      '2*(x-Rational(1,4)).integrate((x,Rational(1,4),1))',
    ),
  ),
  past(
    100,
    'att-word-problems',
    5,
    mcf(
      T(
        "Bo'sh idishni birinchi jo'mrak yolg'iz o'zi $9$ soatda, ikkinchisi $6$ soatda to'ldiradi. Uchinchi jo'mrak idish tubidan balandlikning $\\frac{1}{3}$ qismida o'rnatilgan va to'la idishdagi suvni o'z sathigacha $12$ soatda tushiradi. Uchala jo'mrak birga ochilsa, bo'sh idish necha soatda to'ladi?",
        'Первый кран один наполняет пустой бак за $9$ часов, второй — за $6$ часов. Третий кран установлен на высоте $\\frac{1}{3}$ бака от дна и спускает воду из полного бака до своего уровня за $12$ часов. За сколько часов наполнится пустой бак, если открыть все три крана?',
        'The first tap alone fills an empty tank in $9$ hours and the second in $6$ hours. The third tap is fixed at $\\frac{1}{3}$ of the height from the bottom and drains a full tank down to its own level in $12$ hours. In how many hours is the empty tank filled if all three taps are open?',
      ),
      [21, 5],
      [
        [16, 5],
        [19, 5],
        [24, 5],
      ],
      [
        T(
          "Idish hajmi $1$. Birinchi ikki jo'mrakning birgalikdagi unumi $\\frac{1}{9}+\\frac{1}{6}=\\frac{5}{18}$ (soatiga).",
          'Объём бака $1$. Общая производительность первых двух кранов $\\frac{1}{9}+\\frac{1}{6}=\\frac{5}{18}$ в час.',
          'Let the tank have volume $1$. The first two taps together give $\\frac{1}{9}+\\frac{1}{6}=\\frac{5}{18}$ per hour.',
        ),
        T(
          "Suv uchinchi jo'mrakka yetguncha u ishlamaydi. Pastki $\\frac{1}{3}$ qism to'lish vaqti: $\\frac{1}{3}:\\frac{5}{18}=\\frac{6}{5}$ soat.",
          'Пока вода не дошла до третьего крана, он не работает. Нижняя $\\frac{1}{3}$ часть наполнится за $\\frac{1}{3}:\\frac{5}{18}=\\frac{6}{5}$ часа.',
          'The third tap does nothing until the water reaches it. The lower $\\frac{1}{3}$ is filled in $\\frac{1}{3}:\\frac{5}{18}=\\frac{6}{5}$ hours.',
        ),
        T(
          "Uchinchi jo'mrak $12$ soatda $\\frac{2}{3}$ qismni chiqaradi, unumi $\\frac{2}{3}:12=\\frac{1}{18}$.",
          'Третий кран выпускает $\\frac{2}{3}$ бака за $12$ часов, его производительность $\\frac{2}{3}:12=\\frac{1}{18}$.',
          'The third tap drains $\\frac{2}{3}$ of the tank in $12$ hours, so its rate is $\\frac{2}{3}:12=\\frac{1}{18}$.',
        ),
        T(
          'Yuqori $\\frac{2}{3}$ qism: $\\frac{2}{3}:\\left(\\frac{5}{18}-\\frac{1}{18}\\right)=\\frac{2}{3}:\\frac{2}{9}=3$ soat.',
          'Верхние $\\frac{2}{3}$ бака: $\\frac{2}{3}:\\left(\\frac{5}{18}-\\frac{1}{18}\\right)=\\frac{2}{3}:\\frac{2}{9}=3$ часа.',
          'The upper $\\frac{2}{3}$: $\\frac{2}{3}:\\left(\\frac{5}{18}-\\frac{1}{18}\\right)=\\frac{2}{3}:\\frac{2}{9}=3$ hours.',
        ),
        T(
          'Jami: $\\frac{6}{5}+3=\\frac{21}{5}$ soat.',
          'Всего: $\\frac{6}{5}+3=\\frac{21}{5}$ часа.',
          'In total: $\\frac{6}{5}+3=\\frac{21}{5}$ hours.',
        ),
      ],
      H(
        T(
          "Ishni ikki bosqichga ajrating: suv uchinchi jo'mrakkacha va undan yuqorida.",
          'Разбейте процесс на два этапа: ниже третьего крана и выше него.',
          'Split the process into two stages: below the third tap and above it.',
        ),
        T(
          "Uchinchi jo'mrak $12$ soatda butun idishni emas, faqat o'zidan yuqoridagi qismini chiqaradi.",
          'За $12$ часов третий кран выпускает не весь бак, а только часть выше себя.',
          'In $12$ hours the third tap drains only the part above it, not the whole tank.',
        ),
        S('$t=\\frac{1}{3}:\\frac{5}{18}+\\frac{2}{3}:\\left(\\frac{5}{18}-\\frac{1}{18}\\right)$'),
      ),
      '(lambda p: Rational(1,3)/p + Rational(2,3)/(p-Rational(2,3)/12))(Rational(1,9)+Rational(1,6))',
    ),
    {
      figure: {
        alt: {
          uz: "Balandligi 3h bo'lgan idish: 1- va 2-jo'mrak suv quyadi, 3-jo'mrak tubidan h balandlikda suvni chiqaradi",
          ru: 'Бак высотой 3h: краны 1 и 2 наливают воду, кран 3 на высоте h от дна выпускает её',
          en: 'A tank of height 3h: taps 1 and 2 pour water in, tap 3 at height h lets it out',
        },
        w: 250,
        items: [
          seg([0, 6], [0, 0], { bold: true }),
          seg([0, 0], [5, 0], { bold: true }),
          seg([5, 0], [5, 6], { bold: true }),
          seg([-0.6, 6], [0.6, 6]),
          seg([0.6, 6], [0.6, 5.1], { arrow: true }),
          seg([-0.6, 4], [0.6, 4]),
          seg([0.6, 4], [0.6, 3.1], { arrow: true }),
          seg([5, 2], [5.9, 2]),
          seg([5.9, 2], [5.9, 1.1], { arrow: true }),
          seg([0, 2], [5, 2], { dash: true }),
          txt([-0.6, 6], '1', 'w'),
          txt([-0.6, 4], '2', 'w'),
          txt([5.9, 2], '3', 'ne'),
          txt([5, 0.9], 'h', 'w'),
          txt([5, 4], '2h', 'w'),
        ],
      },
    },
  ),
];
