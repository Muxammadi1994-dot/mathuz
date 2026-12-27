/** Attestation, spring 2025: format sample (questions 1–6). */
import { H, S, T, mcf, mcn, sqOpt } from '../../programs/bank-kit';
import { mc } from '../../school/kit';
import { past, type PastItem } from './types';

export const sample: PastItem[] = [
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
  ),
  past(
    3,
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
];
void sqOpt;
