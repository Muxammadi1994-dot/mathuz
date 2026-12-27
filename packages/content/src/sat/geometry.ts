import { GEOMETRY_EXTRA } from './bank-geometry';
import { withExtra } from './kit';
import { m, numeric } from '../gen/helpers';
import { L, frac, fracPlain, steps, pN, cv } from '../gen/text';
import type { SkillDef } from '../gen/types';

export const areaVolume: SkillDef = {
  id: 'sat-geo-area-volume',
  title: L('Yuza va hajm', 'Площадь и объём', 'Area and volume'),
  theory: L(
    "To'g'ri to'rtburchak yuzasi $S=ab$, uchburchak $S=\\frac{1}{2}ah$, doira $S=\\pi r^2$. Silindr hajmi $V=\\pi r^2h$, to'g'ri burchakli parallelepiped $V=abc$. Barcha o'lchamlar $k$ marta oshsa, yuza $k^2$, hajm $k^3$ marta oshadi.",
    'Площадь прямоугольника $S=ab$, треугольника $S=\\frac{1}{2}ah$, круга $S=\\pi r^2$. Объём цилиндра $V=\\pi r^2h$, прямоугольного параллелепипеда $V=abc$. Если все размеры увеличить в $k$ раз, площадь вырастет в $k^2$, объём — в $k^3$ раз.',
    'Rectangle area $A=lw$, triangle $A=\\frac{1}{2}bh$, circle $A=\\pi r^2$. Cylinder volume $V=\\pi r^2h$, rectangular prism $V=lwh$. Scaling every length by $k$ multiplies area by $k^2$ and volume by $k^3$.',
  ),
  templates: {
    easy: (r) => {
      const b = r.int(2, 15) * 2;
      const h = r.int(3, 20);
      const v = (b * h) / 2;
      return numeric(
        L(
          `Uchburchakning asosi ${m(b)} sm, balandligi ${m(h)} sm. Uning yuzi necha kvadrat santimetr?`,
          `Основание треугольника ${m(b)} см, высота ${m(h)} см. Чему равна его площадь в квадратных сантиметрах?`,
          `A triangle has a base of ${m(b)} cm and a height of ${m(h)} cm. What is its area, in square centimeters?`,
        ),
        v,
        steps(
          L(
            `${m(`S = \\frac{1}{2}\\cdot ${b}\\cdot ${h} = ${v}`)}`,
            `${m(`S = \\frac{1}{2}\\cdot ${b}\\cdot ${h} = ${v}`)}`,
            `${m(`A = \\frac{1}{2}\\cdot ${b}\\cdot ${h} = ${v}`)}`,
          ),
        ),
        [
          L(
            'Uchburchak yuzasi formulasini eslang.',
            'Вспомните формулу площади треугольника.',
            'Recall the triangle area formula.',
          ),
          L(
            `${m('S = \\frac{1}{2}ah')}.`,
            `${m('S = \\frac{1}{2}ah')}.`,
            `${m('A = \\frac{1}{2}bh')}.`,
          ),
          L(
            `${m(`\\frac{1}{2}\\cdot ${b}\\cdot ${h}`)} ni hisoblang.`,
            `Вычислите ${m(`\\frac{1}{2}\\cdot ${b}\\cdot ${h}`)}.`,
            `Compute ${m(`\\frac{1}{2}\\cdot ${b}\\cdot ${h}`)}.`,
          ),
        ],
        { verify: `Rational(${b}*${h}, 2)` },
      );
    },
    medium: (r) => {
      const rad = r.int(2, 9);
      const h = r.int(2, 12);
      const k = rad * rad * h;
      return numeric(
        L(
          `Silindrning radiusi ${m(rad)}, balandligi ${m(h)}. Uning hajmi ${m('k\\pi')} ga teng. $k$ ni toping.`,
          `Радиус цилиндра ${m(rad)}, высота ${m(h)}. Его объём равен ${m('k\\pi')}. Найдите $k$.`,
          `A right circular cylinder has radius ${m(rad)} and height ${m(h)}. Its volume is ${m('k\\pi')} cubic units. What is the value of $k$?`,
        ),
        k,
        steps(
          L(
            `${m(`V = \\pi r^2 h = \\pi\\cdot ${rad}^2\\cdot ${h}`)}`,
            `${m(`V = \\pi r^2 h = \\pi\\cdot ${rad}^2\\cdot ${h}`)}`,
            `${m(`V = \\pi r^2 h = \\pi\\cdot ${rad}^2\\cdot ${h}`)}`,
          ),
          L(
            `${m(`= ${cv(k, '\\pi')}`)}, ${m(`k = ${k}`)}`,
            `${m(`= ${cv(k, '\\pi')}`)}, ${m(`k = ${k}`)}`,
            `${m(`= ${cv(k, '\\pi')}`)}, so ${m(`k = ${k}`)}`,
          ),
        ),
        [
          L(
            'Silindr hajmi formulasi qanday?',
            'Какова формула объёма цилиндра?',
            'What is the volume formula for a cylinder?',
          ),
          L(`${m('V = \\pi r^2 h')}.`, `${m('V = \\pi r^2 h')}.`, `${m('V = \\pi r^2 h')}.`),
          L(
            `${m(`${rad}^2\\cdot ${h}`)} ni hisoblang.`,
            `Вычислите ${m(`${rad}^2\\cdot ${h}`)}.`,
            `Compute ${m(`${rad}^2\\cdot ${h}`)}.`,
          ),
        ],
        { verify: `${rad}**2*${h}` },
      );
    },
    hard: (r) => {
      const V = r.int(2, 30) * 10;
      const k = r.pick([2, 3, 4]);
      const v2 = V * k ** 3;
      return numeric(
        L(
          `To'g'ri burchakli qutining hajmi ${m(V)} sm³. Ikkinchi qutining uzunligi, eni va balandligi birinchisinikidan ${m(k)} marta katta. Ikkinchi qutining hajmi necha sm³?`,
          `Объём прямоугольной коробки ${m(V)} см³. Длина, ширина и высота второй коробки в ${m(k)} раза больше. Каков объём второй коробки в см³?`,
          `A rectangular box has a volume of ${m(V)} cubic centimeters. A second box has length, width, and height each ${m(k)} times those of the first. What is the volume of the second box, in cubic centimeters?`,
        ),
        v2,
        steps(
          L(
            `Hajm ${m(`${k}^3 = ${k ** 3}`)} marta oshadi.`,
            `Объём увеличится в ${m(`${k}^3 = ${k ** 3}`)} раз.`,
            `Volume scales by ${m(`${k}^3 = ${k ** 3}`)}.`,
          ),
          L(
            `${m(`${V}\\cdot ${k ** 3} = ${v2}`)}`,
            `${m(`${V}\\cdot ${k ** 3} = ${v2}`)}`,
            `${m(`${V}\\cdot ${k ** 3} = ${v2}`)}`,
          ),
        ),
        [
          L(
            "Uchala o'lcham ham kattalashadi — hajm necha marta o'zgaradi?",
            'Растут все три размера — во сколько раз изменится объём?',
            'All three dimensions grow — by what factor does volume change?',
          ),
          L(
            `${m(`(${cv(k, 'a')})(${cv(k, 'b')})(${cv(k, 'c')}) = ${k ** 3}abc`)}.`,
            `${m(`(${cv(k, 'a')})(${cv(k, 'b')})(${cv(k, 'c')}) = ${k ** 3}abc`)}.`,
            `${m(`(${cv(k, 'l')})(${cv(k, 'w')})(${cv(k, 'h')}) = ${k ** 3}lwh`)}.`,
          ),
          L(
            `${m(V)} ni ${m(k ** 3)} ga ko'paytiring.`,
            `Умножьте ${m(V)} на ${m(k ** 3)}.`,
            `Multiply ${m(V)} by ${m(k ** 3)}.`,
          ),
        ],
        { verify: `${V}*${k}**3` },
      );
    },
  },
};

export const linesAngles: SkillDef = {
  id: 'sat-geo-lines-angles',
  title: L(
    'Chiziqlar, burchaklar va uchburchaklar',
    'Прямые, углы и треугольники',
    'Lines, angles, and triangles',
  ),
  theory: L(
    "Uchburchak ichki burchaklari yig'indisi $180^\\circ$. Qo'shni burchaklar yig'indisi $180^\\circ$. Ikki parallel to'g'ri chiziqni kesuvchi kesganda ichki almashinuvchi burchaklar teng. O'xshash uchburchaklarda mos tomonlar proporsional.",
    'Сумма углов треугольника $180^\\circ$. Смежные углы в сумме дают $180^\\circ$. При пересечении двух параллельных прямых секущей накрест лежащие углы равны. В подобных треугольниках соответствующие стороны пропорциональны.',
    "A triangle's interior angles sum to $180^\\circ$. Angles forming a straight line sum to $180^\\circ$. When a transversal crosses parallel lines, alternate interior angles are equal. Similar triangles have proportional corresponding sides.",
  ),
  templates: {
    easy: (r) => {
      const a = r.int(25, 85);
      const b = r.int(20, 150 - a);
      const c = 180 - a - b;
      return numeric(
        L(
          `Uchburchakning ikki burchagi ${m(`${a}^\\circ`)} va ${m(`${b}^\\circ`)}. Uchinchi burchagi necha gradus?`,
          `Два угла треугольника равны ${m(`${a}^\\circ`)} и ${m(`${b}^\\circ`)}. Чему равен третий угол в градусах?`,
          `Two angles of a triangle measure ${m(`${a}^\\circ`)} and ${m(`${b}^\\circ`)}. What is the measure, in degrees, of the third angle?`,
        ),
        c,
        steps(
          L(
            `${m(`180 - ${a} - ${b} = ${c}`)}`,
            `${m(`180 - ${a} - ${b} = ${c}`)}`,
            `${m(`180 - ${a} - ${b} = ${c}`)}`,
          ),
        ),
        [
          L(
            "Uchburchak burchaklari yig'indisi nechaga teng?",
            'Чему равна сумма углов треугольника?',
            'What do the angles of a triangle add up to?',
          ),
          L(`${m('180^\\circ')}.`, `${m('180^\\circ')}.`, `${m('180^\\circ')}.`),
          L(
            `${m(`180 - ${a} - ${b}`)}.`,
            `${m(`180 - ${a} - ${b}`)}.`,
            `${m(`180 - ${a} - ${b}`)}.`,
          ),
        ],
        { verify: `180 - ${a} - ${b}` },
      );
    },
    medium: (r) => {
      const a = r.int(35, 145);
      return numeric(
        L(
          `Ikki parallel to'g'ri chiziqni kesuvchi kesib o'tgan. Hosil bo'lgan burchaklardan biri ${m(`${a}^\\circ`)}. Unga qo'shni (bir to'g'ri chiziqda yotuvchi) burchak necha gradus?`,
          `Две параллельные прямые пересечены секущей. Один из образовавшихся углов равен ${m(`${a}^\\circ`)}. Чему равен смежный с ним угол в градусах?`,
          `Two parallel lines are cut by a transversal. One of the angles formed measures ${m(`${a}^\\circ`)}. What is the measure, in degrees, of the angle that forms a straight line with it?`,
        ),
        180 - a,
        steps(
          L(
            `Qo'shni burchaklar: ${m(`180 - ${a} = ${180 - a}`)}`,
            `Смежные углы: ${m(`180 - ${a} = ${180 - a}`)}`,
            `Linear pair: ${m(`180 - ${a} = ${180 - a}`)}`,
          ),
        ),
        [
          L(
            "Bir to'g'ri chiziqdagi ikki burchak yig'indisi qancha?",
            'Чему равна сумма двух углов на одной прямой?',
            'What is the sum of two angles on a straight line?',
          ),
          L(`${m('180^\\circ')}.`, `${m('180^\\circ')}.`, `${m('180^\\circ')}.`),
          L(
            `${m(`180 - ${a}`)} ni hisoblang.`,
            `Вычислите ${m(`180 - ${a}`)}.`,
            `Compute ${m(`180 - ${a}`)}.`,
          ),
        ],
        { verify: `180 - ${a}` },
      );
    },
    hard: (r) => {
      const a = r.int(3, 9);
      const b = r.int(4, 12);
      const k = r.pick([2, 3, 4, 5]) / r.pick([1, 2]);
      const A2 = a * k;
      const B2 = b * k;
      return numeric(
        L(
          `${m('\\triangle ABC \\sim \\triangle DEF')}, bunda $A$ va $D$, $B$ va $E$ mos. ${m(`AB = ${a}`)}, ${m(`BC = ${b}`)}, ${m(`DE = ${A2}`)}. ${m('EF')} ni toping.`,
          `${m('\\triangle ABC \\sim \\triangle DEF')}, $A$ соответствует $D$, $B$ — $E$. ${m(`AB = ${a}`)}, ${m(`BC = ${b}`)}, ${m(`DE = ${A2}`)}. Найдите ${m('EF')}.`,
          `Triangle ${m('ABC')} is similar to triangle ${m('DEF')}, where $A$ corresponds to $D$ and $B$ corresponds to $E$. If ${m(`AB = ${a}`)}, ${m(`BC = ${b}`)}, and ${m(`DE = ${A2}`)}, what is ${m('EF')}?`,
        ),
        B2,
        steps(
          L(
            `O'xshashlik koeffitsiyenti: ${m(`\\frac{${A2}}{${a}} = ${k}`)}`,
            `Коэффициент подобия: ${m(`\\frac{${A2}}{${a}} = ${k}`)}`,
            `Scale factor: ${m(`\\frac{${A2}}{${a}} = ${k}`)}`,
          ),
          L(
            `${m(`EF = ${b}\\cdot ${k} = ${B2}`)}`,
            `${m(`EF = ${b}\\cdot ${k} = ${B2}`)}`,
            `${m(`EF = ${b}\\cdot ${k} = ${B2}`)}`,
          ),
        ),
        [
          L(
            'Qaysi tomonlar mos keladi?',
            'Какие стороны соответствуют друг другу?',
            'Which sides correspond?',
          ),
          L(
            `${m('AB')} ↔ ${m('DE')}, ${m('BC')} ↔ ${m('EF')}.`,
            `${m('AB')} ↔ ${m('DE')}, ${m('BC')} ↔ ${m('EF')}.`,
            `${m('AB')} ↔ ${m('DE')} and ${m('BC')} ↔ ${m('EF')}.`,
          ),
          L(
            `${m(`\\frac{EF}{${b}} = \\frac{${A2}}{${a}}`)} proporsiyani yeching.`,
            `Решите пропорцию ${m(`\\frac{EF}{${b}} = \\frac{${A2}}{${a}}`)}.`,
            `Solve ${m(`\\frac{EF}{${b}} = \\frac{${A2}}{${a}}`)}.`,
          ),
        ],
        { verify: `${b}*Rational(${A2 * 2}, ${a * 2})` },
      );
    },
  },
};

const triples: [number, number, number][] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
];

export const rightTriangles: SkillDef = {
  id: 'sat-geo-right-trig',
  title: L(
    "To'g'ri burchakli uchburchaklar va trigonometriya",
    'Прямоугольные треугольники и тригонометрия',
    'Right triangles and trigonometry',
  ),
  theory: L(
    'Pifagor teoremasi: $a^2+b^2=c^2$. $\\sin A=\\frac{\\text{qarshi}}{\\text{gipotenuza}}$, $\\cos A=\\frac{\\text{yopishgan}}{\\text{gipotenuza}}$, $\\tan A=\\frac{\\text{qarshi}}{\\text{yopishgan}}$. $30^\\circ$-$60^\\circ$-$90^\\circ$ uchburchakda tomonlar $1:\\sqrt3:2$. $\\sin x^\\circ=\\cos(90-x)^\\circ$.',
    'Теорема Пифагора: $a^2+b^2=c^2$. $\\sin A=\\frac{\\text{противолежащий}}{\\text{гипотенуза}}$, $\\cos A=\\frac{\\text{прилежащий}}{\\text{гипотенуза}}$, $\\tan A=\\frac{\\text{противолежащий}}{\\text{прилежащий}}$. В треугольнике $30^\\circ$-$60^\\circ$-$90^\\circ$ стороны относятся как $1:\\sqrt3:2$. $\\sin x^\\circ=\\cos(90-x)^\\circ$.',
    'Pythagorean theorem: $a^2+b^2=c^2$. $\\sin A=\\frac{\\text{opposite}}{\\text{hypotenuse}}$, $\\cos A=\\frac{\\text{adjacent}}{\\text{hypotenuse}}$, $\\tan A=\\frac{\\text{opposite}}{\\text{adjacent}}$. A $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle has sides in ratio $1:\\sqrt3:2$, and $\\sin x^\\circ=\\cos(90-x)^\\circ$.',
  ),
  templates: {
    easy: (r) => {
      const [a, b, c] = r.pick(triples);
      const k = r.int(1, 4);
      return numeric(
        L(
          `To'g'ri burchakli uchburchakning katetlari ${m(a * k)} va ${m(b * k)}. Gipotenuzani toping.`,
          `Катеты прямоугольного треугольника ${m(a * k)} и ${m(b * k)}. Найдите гипотенузу.`,
          `A right triangle has legs of length ${m(a * k)} and ${m(b * k)}. What is the length of the hypotenuse?`,
        ),
        c * k,
        steps(
          L(
            `${m(`c^2 = ${a * k}^2 + ${b * k}^2 = ${(c * k) ** 2}`)}`,
            `${m(`c^2 = ${a * k}^2 + ${b * k}^2 = ${(c * k) ** 2}`)}`,
            `${m(`c^2 = ${a * k}^2 + ${b * k}^2 = ${(c * k) ** 2}`)}`,
          ),
          L(`${m(`c = ${c * k}`)}`, `${m(`c = ${c * k}`)}`, `${m(`c = ${c * k}`)}`),
        ),
        [
          L(
            "Pifagor teoremasini qo'llang.",
            'Примените теорему Пифагора.',
            'Use the Pythagorean theorem.',
          ),
          L(
            `${m(`c^2 = ${a * k}^2 + ${b * k}^2`)}.`,
            `${m(`c^2 = ${a * k}^2 + ${b * k}^2`)}.`,
            `${m(`c^2 = ${a * k}^2 + ${b * k}^2`)}.`,
          ),
          L(
            `${m(`c^2 = ${(c * k) ** 2}`)} — kvadrat ildiz oling.`,
            `${m(`c^2 = ${(c * k) ** 2}`)} — извлеките корень.`,
            `${m(`c^2 = ${(c * k) ** 2}`)} — take the square root.`,
          ),
        ],
        { verify: `sqrt(${a * k}**2 + ${b * k}**2)` },
      );
    },
    medium: (r) => {
      const [a, b, c] = r.pick(triples);
      const k = r.int(1, 3);
      return numeric(
        L(
          `${m('ABC')} uchburchakda ${m('C')} burchak to'g'ri, ${m(`BC = ${a * k}`)}, ${m(`AC = ${b * k}`)}, ${m(`AB = ${c * k}`)}. ${m('\\sin A')} nechaga teng?`,
          `В треугольнике ${m('ABC')} угол ${m('C')} прямой, ${m(`BC = ${a * k}`)}, ${m(`AC = ${b * k}`)}, ${m(`AB = ${c * k}`)}. Чему равен ${m('\\sin A')}?`,
          `In triangle ${m('ABC')}, angle ${m('C')} is a right angle, ${m(`BC = ${a * k}`)}, ${m(`AC = ${b * k}`)}, and ${m(`AB = ${c * k}`)}. What is the value of ${m('\\sin A')}?`,
        ),
        a / c,
        steps(
          L(
            `${m('A')} ga qarshi katet ${m('BC')}, gipotenuza ${m('AB')}.`,
            `Противолежащий катет к ${m('A')} — ${m('BC')}, гипотенуза — ${m('AB')}.`,
            `The side opposite ${m('A')} is ${m('BC')}; the hypotenuse is ${m('AB')}.`,
          ),
          L(
            `${m(`\\sin A = \\frac{${a * k}}{${c * k}} = ${frac(a, c)}`)}`,
            `${m(`\\sin A = \\frac{${a * k}}{${c * k}} = ${frac(a, c)}`)}`,
            `${m(`\\sin A = \\frac{${a * k}}{${c * k}} = ${frac(a, c)}`)}`,
          ),
        ),
        [
          L(
            `${m('\\sin A = \\frac{\\text{qarshi katet}}{\\text{gipotenuza}}')}. To'g'ri burchak ${m('C')} da: ${m(`BC = ${a * k}`)}, ${m(`AC = ${b * k}`)}, ${m(`AB = ${c * k}`)} dan qaysi biri ${m('A')} ga qarshi?`,
            `${m('\\sin A = \\frac{\\text{прот. катет}}{\\text{гипотенуза}}')}. Прямой угол при ${m('C')}: какая из сторон ${m(`BC = ${a * k}`)}, ${m(`AC = ${b * k}`)}, ${m(`AB = ${c * k}`)} противолежит ${m('A')}?`,
            `${m('\\sin A = \\frac{\\text{opposite}}{\\text{hypotenuse}}')}. With the right angle at ${m('C')}, which of ${m(`BC = ${a * k}`)}, ${m(`AC = ${b * k}`)}, ${m(`AB = ${c * k}`)} is opposite ${m('A')}?`,
          ),
          L(
            `${m('A')} ga qarshi katet ${m(`BC = ${a * k}`)}; gipotenuza — to'g'ri burchak qarshisidagi ${m(`AB = ${c * k}`)}.`,
            `Против ${m('A')} лежит ${m(`BC = ${a * k}`)}; гипотенуза — сторона против прямого угла, ${m(`AB = ${c * k}`)}.`,
            `Opposite ${m('A')} is ${m(`BC = ${a * k}`)}; the hypotenuse, opposite the right angle, is ${m(`AB = ${c * k}`)}.`,
          ),
          L(
            `${m(`\\sin A = \\frac{${a * k}}{${c * k}}`)} — ${k > 1 ? `${m(k)} ga qisqartiring` : 'qisqarishini tekshiring'}.`,
            `${m(`\\sin A = \\frac{${a * k}}{${c * k}}`)} — ${k > 1 ? `сократите на ${m(k)}` : 'проверьте, сокращается ли дробь'}.`,
            `${m(`\\sin A = \\frac{${a * k}}{${c * k}}`)} — ${k > 1 ? `reduce by ${m(k)}` : 'check whether it reduces'}.`,
          ),
        ],
        { answer: fracPlain(a, c), verify: `Rational(${a * k}, ${c * k})` },
      );
    },
    hard: (r) => {
      const h = r.int(2, 12) * 2;
      const k = h / 2;
      return numeric(
        L(
          `To'g'ri burchakli uchburchakning bir burchagi ${m('30^\\circ')}, gipotenuzasi ${m(h)}. ${m('60^\\circ')} li burchak qarshisidagi katet ${m('k\\sqrt{3}')} ga teng. $k$ ni toping.`,
          `В прямоугольном треугольнике один угол ${m('30^\\circ')}, гипотенуза ${m(h)}. Катет, противолежащий углу ${m('60^\\circ')}, равен ${m('k\\sqrt{3}')}. Найдите $k$.`,
          `A right triangle has a ${m('30^\\circ')} angle and a hypotenuse of length ${m(h)}. The leg opposite the ${m('60^\\circ')} angle has length ${m('k\\sqrt{3}')}. What is the value of $k$?`,
        ),
        k,
        steps(
          L(
            `${m('30^\\circ')} qarshisidagi katet: ${m(`\\frac{${h}}{2} = ${k}`)}`,
            `Катет против ${m('30^\\circ')}: ${m(`\\frac{${h}}{2} = ${k}`)}`,
            `Leg opposite ${m('30^\\circ')}: ${m(`\\frac{${h}}{2} = ${k}`)}`,
          ),
          L(
            `${m('60^\\circ')} qarshisidagi katet: ${m(`${cv(k, '\\sqrt')}{3}`)}, ${m(`k = ${k}`)}`,
            `Катет против ${m('60^\\circ')}: ${m(`${cv(k, '\\sqrt')}{3}`)}, ${m(`k = ${k}`)}`,
            `Leg opposite ${m('60^\\circ')}: ${m(`${cv(k, '\\sqrt')}{3}`)}, so ${m(`k = ${k}`)}`,
          ),
        ),
        [
          L(
            '30-60-90 uchburchakda tomonlar nisbati qanday?',
            'Каково отношение сторон в треугольнике 30-60-90?',
            'What is the side ratio in a 30-60-90 triangle?',
          ),
          L(
            `${m('1 : \\sqrt{3} : 2')} — gipotenuza ${m('2')} ulush.`,
            `${m('1 : \\sqrt{3} : 2')} — гипотенуза ${m('2')} части.`,
            `${m('1 : \\sqrt{3} : 2')} — the hypotenuse is the ${m('2')} part.`,
          ),
          L(
            `Bir ulush ${m(`${h} \\div 2 = ${k}`)}.`,
            `Одна часть ${m(`${h} \\div 2 = ${k}`)}.`,
            `One part is ${m(`${h} \\div 2 = ${k}`)}.`,
          ),
        ],
        { verify: `${h}*sin(pi/3)/sqrt(3)` },
      );
    },
  },
};

export const circles: SkillDef = {
  id: 'sat-geo-circles',
  title: L('Aylanalar', 'Окружности', 'Circles'),
  theory: L(
    "Aylana uzunligi $C=2\\pi r$, doira yuzi $S=\\pi r^2$. Markaziy burchagi $\\theta^\\circ$ bo'lgan yoy uzunligi $\\frac{\\theta}{360}\\cdot 2\\pi r$. Aylana tenglamasi $(x-h)^2+(y-k)^2=r^2$; $x^2+y^2+Dx+Ey+F=0$ ko'rinishidan to'la kvadrat ajratib markaz va radius topiladi.",
    'Длина окружности $C=2\\pi r$, площадь круга $S=\\pi r^2$. Длина дуги с центральным углом $\\theta^\\circ$: $\\frac{\\theta}{360}\\cdot 2\\pi r$. Уравнение окружности $(x-h)^2+(y-k)^2=r^2$; из вида $x^2+y^2+Dx+Ey+F=0$ центр и радиус находят выделением полных квадратов.',
    'Circumference $C=2\\pi r$, area $A=\\pi r^2$. An arc with central angle $\\theta^\\circ$ has length $\\frac{\\theta}{360}\\cdot 2\\pi r$. A circle is $(x-h)^2+(y-k)^2=r^2$; from $x^2+y^2+Dx+Ey+F=0$, complete the square to find the center and radius.',
  ),
  templates: {
    easy: (r) => {
      const rad = r.int(2, 25);
      return numeric(
        L(
          `Aylananing radiusi ${m(rad)}. Uning uzunligi ${m('k\\pi')}. $k$ ni toping.`,
          `Радиус окружности ${m(rad)}. Её длина равна ${m('k\\pi')}. Найдите $k$.`,
          `A circle has radius ${m(rad)}. Its circumference is ${m('k\\pi')}. What is the value of $k$?`,
        ),
        2 * rad,
        steps(
          L(
            `${m(`C = 2\\pi\\cdot ${rad} = ${cv(2 * rad, '\\pi')}`)}`,
            `${m(`C = 2\\pi\\cdot ${rad} = ${cv(2 * rad, '\\pi')}`)}`,
            `${m(`C = 2\\pi\\cdot ${rad} = ${cv(2 * rad, '\\pi')}`)}`,
          ),
        ),
        [
          L(
            'Aylana uzunligi formulasi?',
            'Формула длины окружности?',
            'What is the circumference formula?',
          ),
          L(`${m('C = 2\\pi r')}.`, `${m('C = 2\\pi r')}.`, `${m('C = 2\\pi r')}.`),
          L(`${m(`2\\cdot ${rad}`)}.`, `${m(`2\\cdot ${rad}`)}.`, `${m(`2\\cdot ${rad}`)}.`),
        ],
        { verify: `2*${rad}` },
      );
    },
    medium: (r) => {
      const h = r.nz(-6, 6);
      const k = r.nz(-6, 6);
      const rad = r.int(2, 9);
      const D = -2 * h;
      const E = -2 * k;
      const F = h * h + k * k - rad * rad;
      const eq =
        `x^2 + y^2 ${D < 0 ? '-' : '+'} ${cv(Math.abs(D), 'x')} ${E < 0 ? '-' : '+'} ${cv(Math.abs(E), 'y')} ${F < 0 ? '-' : '+'} ${Math.abs(F)} = 0`.replace(
          '+ 0 = 0',
          '= 0',
        );
      return numeric(
        L(
          `${m(eq)} aylananing radiusini toping.`,
          `Найдите радиус окружности ${m(eq)}.`,
          `What is the radius of the circle defined by ${m(eq)}?`,
        ),
        rad,
        steps(
          L(
            `To'la kvadratlar: ${m(`(x ${h < 0 ? '+' : '-'} ${Math.abs(h)})^2 + (y ${k < 0 ? '+' : '-'} ${Math.abs(k)})^2 = ${rad * rad}`)}`,
            `Полные квадраты: ${m(`(x ${h < 0 ? '+' : '-'} ${Math.abs(h)})^2 + (y ${k < 0 ? '+' : '-'} ${Math.abs(k)})^2 = ${rad * rad}`)}`,
            `Complete the squares: ${m(`(x ${h < 0 ? '+' : '-'} ${Math.abs(h)})^2 + (y ${k < 0 ? '+' : '-'} ${Math.abs(k)})^2 = ${rad * rad}`)}`,
          ),
          L(
            `${m(`r = \\sqrt{${rad * rad}} = ${rad}`)}`,
            `${m(`r = \\sqrt{${rad * rad}} = ${rad}`)}`,
            `${m(`r = \\sqrt{${rad * rad}} = ${rad}`)}`,
          ),
        ),
        [
          L(
            "Tenglamani $(x-h)^2+(y-k)^2=r^2$ ko'rinishiga keltiring.",
            'Приведите уравнение к виду $(x-h)^2+(y-k)^2=r^2$.',
            'Rewrite in the form $(x-h)^2+(y-k)^2=r^2$.',
          ),
          L(
            `$x$ uchun: ${m(`x^2 ${D < 0 ? '-' : '+'} ${cv(Math.abs(D), 'x')} = (x ${h < 0 ? '+' : '-'} ${Math.abs(h)})^2 - ${h * h}`)}.`,
            `Для $x$: ${m(`x^2 ${D < 0 ? '-' : '+'} ${cv(Math.abs(D), 'x')} = (x ${h < 0 ? '+' : '-'} ${Math.abs(h)})^2 - ${h * h}`)}.`,
            `For $x$: ${m(`x^2 ${D < 0 ? '-' : '+'} ${cv(Math.abs(D), 'x')} = (x ${h < 0 ? '+' : '-'} ${Math.abs(h)})^2 - ${h * h}`)}.`,
          ),
          L(
            `O'ng tomonda ${m(`${h * h} + ${k * k} -${pN(F)}`)} hosil bo'ladi.`,
            `Справа получится ${m(`${h * h} + ${k * k} -${pN(F)}`)}.`,
            `The right side becomes ${m(`${h * h} + ${k * k} -${pN(F)}`)}.`,
          ),
        ],
        { verify: `sqrt(${h * h + k * k - F})` },
      );
    },
    hard: (r) => {
      const theta = r.pick([30, 45, 60, 72, 90, 120, 135, 150]);
      const rad = r.int(2, 18);
      const num = theta * 2 * rad;
      return numeric(
        L(
          `Radiusi ${m(rad)} bo'lgan aylanada markaziy burchagi ${m(`${theta}^\\circ`)} bo'lgan yoy uzunligi ${m('k\\pi')}. $k$ ni toping.`,
          `В окружности радиуса ${m(rad)} длина дуги с центральным углом ${m(`${theta}^\\circ`)} равна ${m('k\\pi')}. Найдите $k$.`,
          `In a circle with radius ${m(rad)}, an arc has a central angle of ${m(`${theta}^\\circ`)}. The length of the arc is ${m('k\\pi')}. What is the value of $k$?`,
        ),
        num / 360,
        steps(
          L(
            `${m(`\\frac{${theta}}{360}\\cdot 2\\pi\\cdot ${rad}`)}`,
            `${m(`\\frac{${theta}}{360}\\cdot 2\\pi\\cdot ${rad}`)}`,
            `${m(`\\frac{${theta}}{360}\\cdot 2\\pi\\cdot ${rad}`)}`,
          ),
          L(
            `${m(`= ${cv(frac(num, 360), '\\pi')}`)}`,
            `${m(`= ${cv(frac(num, 360), '\\pi')}`)}`,
            `${m(`= ${cv(frac(num, 360), '\\pi')}`)}`,
          ),
        ),
        [
          L(
            'Yoy aylananing qancha qismini tashkil qiladi?',
            'Какую часть окружности составляет дуга?',
            'What fraction of the circle is the arc?',
          ),
          L(
            `${m(`\\frac{${theta}}{360}`)} qismi. Butun aylana ${m(`${cv(2 * rad, '\\pi')}`)}.`,
            `${m(`\\frac{${theta}}{360}`)} часть. Вся окружность ${m(`${cv(2 * rad, '\\pi')}`)}.`,
            `${m(`\\frac{${theta}}{360}`)} of it. The whole circle is ${m(`${cv(2 * rad, '\\pi')}`)}.`,
          ),
          L(
            `${m(`\\frac{${theta}}{360}\\cdot ${2 * rad}`)} ni hisoblang.`,
            `Вычислите ${m(`\\frac{${theta}}{360}\\cdot ${2 * rad}`)}.`,
            `Compute ${m(`\\frac{${theta}}{360}\\cdot ${2 * rad}`)}.`,
          ),
        ],
        { answer: fracPlain(num, 360), verify: `Rational(${theta}, 360)*2*${rad}` },
      );
    },
  },
};

export const geometrySkills = withExtra(
  [areaVolume, linesAngles, rightTriangles, circles],
  GEOMETRY_EXTRA,
);
