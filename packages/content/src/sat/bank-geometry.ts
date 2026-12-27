/** SAT Geometry and Trigonometry: additional task kinds with drawings (see SkillDef.extra). */
import {
  H,
  O,
  S,
  T,
  concept,
  dot,
  frac,
  fracPlain,
  gcd,
  mc,
  mcf,
  num,
  poly,
  sN,
  seg,
  txt,
  withFig,
  type Draft,
  type Extra,
  type FigureItem,
  type Pt,
  type Rng,
} from './kit';

const lin = (a: number, b: number, v = 'x') => poly([a, v], [b, '']);
const rad = (d: number) => (d * Math.PI) / 180;
const at = (c: Pt, r: number, d: number): Pt => [
  Math.round((c[0] + r * Math.cos(rad(d))) * 1000) / 1000,
  Math.round((c[1] + r * Math.sin(rad(d))) * 1000) / 1000,
];
const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
/** "Figure not drawn to scale" as on the exam */
const NS = T('Chizma masshtabsiz.', 'Рисунок не в масштабе.', 'Note: Figure not drawn to scale.');
const ns = (a: string, b: string, c: string) =>
  T(`${a} ${NS.uz}`, `${b} ${NS.ru}`, `${c} ${NS.en}`);
/** (x − h)² + (y − k)² = n */
const circ = (h: number, k: number, n: number | string) => {
  const p = (v: string, t: number) => (t === 0 ? `${v}^2` : `(${lin(1, -t, v)})^2`);
  return `${p('x', h)} + ${p('y', k)} = ${n}`;
};
const TRIPLES: [number, number, number][] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
];

// ───────────────────────────── area and volume ─────────────────────────────

function lShape(r: Rng): Draft {
  const a = r.int(7, 14);
  const b = r.int(6, 12);
  const c = r.int(2, a - 3);
  const d = r.int(2, b - 3);
  if (a === b || c === d) return lShape(r);
  const area = a * b - c * d;
  const p: Pt[] = [
    [0, 0],
    [a, 0],
    [a, b - d],
    [a - c, b - d],
    [a - c, b],
    [0, b],
  ];
  return withFig(
    num(
      ns(
        `Shaklning hamma burchaklari to'g'ri burchak, o'lchamlari dyuymda berilgan. Shaklning yuzi necha kvadrat dyuym?`,
        `Все углы фигуры прямые, размеры даны в дюймах (${a}, ${b}, вырез ${c} на ${d}). Чему равна площадь фигуры в квадратных дюймах?`,
        `In the figure shown, all angles are right angles and the lengths are given in inches: the full width is ${a}, the full height is ${b}, and the missing corner measures ${c} by ${d}. What is the area, in square inches, of the figure?`,
      ),
      area,
      [S(`$${a}\\cdot ${b} = ${a * b}$`), S(`$${a * b} - ${c}\\cdot ${d} = ${area}$`)],
      H(
        T(
          `Shaklni butun to'g'ri to'rtburchakka to'ldiring.`,
          `Достройте фигуру до полного прямоугольника.`,
          `Complete the figure to a full rectangle.`,
        ),
        T(
          `Butunidan yetishmayotgan burchakni ayiring.`,
          `Из целого вычтите недостающий угол.`,
          `Subtract the missing corner from the whole.`,
        ),
        S(`$${a}\\cdot ${b} - ${c}\\cdot ${d}$`),
      ),
      `${a}*${b} - ${c}*${d}`,
    ),
    T(
      `Burchagi kesilgan to'g'ri to'rtburchak`,
      `Прямоугольник с вырезанным углом`,
      `Rectangle ${a} by ${b} with a ${c} by ${d} corner missing`,
    ),
    [
      { t: 'poly', p, shade: true },
      txt([a / 2, 0], String(a), 's'),
      txt([0, b / 2], String(b), 'w'),
      txt([a - c / 2, b - d], String(c), 'n'),
      txt([a - c, b - d / 2], String(d), 'e'),
    ],
    260,
  );
}

function boxHeight(r: Rng): Draft {
  const [a, b, h] = [r.int(3, 12), r.int(3, 12), r.int(2, 15)];
  return num(
    T(
      `To'g'ri burchakli quti asosining o'lchamlari ${a} sm va ${b} sm, hajmi ${a * b * h} kub santimetr. Qutining balandligi necha santimetr?`,
      `Основание прямоугольной коробки — ${a} см на ${b} см, объём равен ${a * b * h} кубических сантиметров. Какова высота коробки в сантиметрах?`,
      `A right rectangular prism has a base that measures ${a} centimeters by ${b} centimeters and a volume of ${a * b * h} cubic centimeters. What is the height, in centimeters, of the prism?`,
    ),
    h,
    [
      S(`$${a}\\cdot ${b}\\cdot h = ${a * b * h}$`),
      S(`$h = \\frac{${a * b * h}}{${a * b}} = ${h}$`),
    ],
    H(
      T(`Hajm formulasini yozing.`, `Запишите формулу объёма.`, `Write the volume formula.`),
      S(`$V = \\ell w h$`),
      T(
        `Hajmni asos yuziga bo'ling: asos yuzi ${a * b}.`,
        `Разделите объём на площадь основания ${a * b}.`,
        `Divide the volume by the area of the base, ${a * b}.`,
      ),
    ),
    `solve(${a}*${b}*h - ${a * b * h}, h)[0]`,
  );
}

function coneSphere(r: Rng): Draft {
  const cone = r.int(0, 1) === 0;
  if (cone) {
    const R = r.int(2, 9);
    const h = r.int(3, 15);
    if ((R * R * h) % 3 || R === h) return coneSphere(r);
    const k = (R * R * h) / 3;
    return num(
      T(
        `To'g'ri doiraviy konus asosining diametri ${2 * R} fut, balandligi ${h} fut. Hajmi $k\\pi$ kub fut bo'lsa, $k$ nechaga teng?`,
        `Диаметр основания прямого кругового конуса ${2 * R} футов, высота ${h} футов. Объём равен $k\\pi$ кубических футов. Чему равно $k$?`,
        `A right circular cone has a base diameter of ${2 * R} feet and a height of ${h} feet. The volume of the cone is $k\\pi$ cubic feet. What is the value of $k$?`,
      ),
      k,
      [
        S(`$r = \\frac{${2 * R}}{2} = ${R}$`),
        S(`$V = \\frac{1}{3}\\pi\\cdot ${R}^2\\cdot ${h} = ${k}\\pi$`),
      ],
      H(
        T(
          `Diametr berilgan, formulada esa radius bor.`,
          `Дан диаметр, а в формуле радиус.`,
          `The diameter is given, but the formula uses the radius.`,
        ),
        S(`$V = \\frac{1}{3}\\pi r^2 h$`),
        S(`$r = ${R}$, $h = ${h}$`),
      ),
      `Rational(1, 3)*Rational(${2 * R}, 2)**2*${h}`,
    );
  }
  const R = r.pick([3, 6, 9, 12, 15, 18]);
  const k = (4 * R ** 3) / 3;
  return num(
    T(
      `Sharning diametri ${2 * R} dyuym. Hajmi $k\\pi$ kub dyuym bo'lsa, $k$ nechaga teng?`,
      `Диаметр шара ${2 * R} дюймов. Объём равен $k\\pi$ кубических дюймов. Чему равно $k$?`,
      `A sphere has a diameter of ${2 * R} inches. The volume of the sphere is $k\\pi$ cubic inches. What is the value of $k$?`,
    ),
    k,
    [S(`$r = ${R}$`), S(`$V = \\frac{4}{3}\\pi\\cdot ${R}^3 = ${k}\\pi$`)],
    H(
      T(
        `Radius — diametrning yarmi.`,
        `Радиус — половина диаметра.`,
        `The radius is half the diameter.`,
      ),
      S(`$V = \\frac{4}{3}\\pi r^3$`),
      S(`$${R}^3 = ${R ** 3}$`),
    ),
    `Rational(4, 3)*Rational(${2 * R}, 2)**3`,
  );
}

function circleInSquare(r: Rng): Draft {
  const s = 2 * r.int(3, 14);
  const k = s / 2;
  const F = (a: string, b: string) => `$${a} - ${b}\\pi$`;
  const sq = s * s;
  return withFig(
    mc(
      T(
        `Tomoni ${s} bo'lgan kvadratga aylana ichki chizilgan. Bo'yalgan soha — kvadratning doiradan tashqaridagi qismi. Uning yuzi nechaga teng?`,
        `В квадрат со стороной ${s} вписана окружность. Закрашена часть квадрата вне круга. Какова её площадь?`,
        `A circle is inscribed in a square with side length ${s}, as shown. What is the area of the shaded region, which is inside the square and outside the circle?`,
      ),
      F(String(sq), k * k === 1 ? '' : String(k * k)),
      [
        F(String(sq), String(sq)),
        F(String(sq), String(s)),
        F(String(4 * s), String(k * k)),
        F(String(sq), String(2 * k * k)),
      ],
      [
        S(`$S = ${s}^2 = ${sq}$`),
        S(`$r = ${k}$, $\\pi r^2 = ${k * k}\\pi$`),
        S(F(String(sq), String(k * k))),
      ],
      H(
        T(
          `Bo'yalgan yuza = kvadrat minus doira.`,
          `Закрашенная площадь = квадрат минус круг.`,
          `Shaded area = square minus circle.`,
        ),
        T(
          `Aylananing diametri kvadrat tomoniga teng.`,
          `Диаметр окружности равен стороне квадрата.`,
          `The diameter of the circle equals the side of the square.`,
        ),
        S(`$r = \\frac{${s}}{2}$`),
      ),
      `${s}**2 - pi*Rational(${s}, 2)**2`,
      `${sq} - ${k * k}*pi`,
    ),
    T(
      `Kvadratga ichki chizilgan aylana`,
      `Окружность, вписанная в квадрат`,
      `Circle inscribed in a square`,
    ),
    [
      {
        t: 'poly',
        p: [
          [0, 0],
          [6, 0],
          [6, 6],
          [0, 6],
        ],
      },
      // the four corners outside the circle
      ...[0, 90, 180, 270].map(
        (q): FigureItem => ({
          t: 'poly',
          p: [
            at([3, 3], 3 * Math.SQRT2, q + 45),
            ...Array.from({ length: 19 }, (_, i) => at([3, 3], 3, q + 90 - i * 5)),
          ],
          shade: true,
        }),
      ),
      txt([3, 0], String(s), 's'),
    ],
    220,
  );
}
function cylinderFill(r: Rng): Draft {
  const R = r.int(2, 8);
  const h = r.int(6, 20);
  const p = r.pick([25, 40, 50, 60, 75, 80]);
  const v = (R * R * h * p) / 100;
  if (!Number.isInteger(v)) return cylinderFill(r);
  return num(
    T(
      `Silindr shaklidagi bakning radiusi ${R} metr, balandligi ${h} metr. Bakning ${p}% i suv bilan to'lgan. Suvning hajmi $k\\pi$ kub metr bo'lsa, $k$ nechaga teng?`,
      `Цилиндрический бак имеет радиус ${R} м и высоту ${h} м и заполнен водой на ${p}%. Объём воды равен $k\\pi$ кубических метров. Чему равно $k$?`,
      `A cylindrical tank has a radius of ${R} meters and a height of ${h} meters. The tank is filled with water to ${p}% of its capacity. The volume of the water is $k\\pi$ cubic meters. What is the value of $k$?`,
    ),
    v,
    [
      S(`$V = \\pi\\cdot ${R}^2\\cdot ${h} = ${R * R * h}\\pi$`),
      S(`$\\frac{${p}}{100}\\cdot ${R * R * h}\\pi = ${v}\\pi$`),
    ],
    H(
      T(
        `Avval butun bakning hajmini toping.`,
        `Сначала найдите объём всего бака.`,
        `First find the volume of the whole tank.`,
      ),
      S(`$V = \\pi r^2 h$`),
      T(`Shundan ${p}% ini oling.`, `Возьмите от него ${p}%.`, `Take ${p}% of it.`),
    ),
    `Rational(${p}, 100)*${R}**2*${h}`,
  );
}

function areaScale(r: Rng): Draft {
  const k = r.int(2, 9);
  const a = r.int(2, 30);
  const inv = r.int(0, 1) === 0;
  const p = r.int(3, 14) * 2;
  const big = a * k * k;
  return num(
    inv
      ? T(
          `$P$ va $Q$ ko'pburchaklar o'xshash. $P$ ning yuzi ${a}, $Q$ ning yuzi ${big} kvadrat birlik. $P$ ning perimetri ${p} bo'lsa, $Q$ ning perimetri nechaga teng?`,
          `Многоугольники $P$ и $Q$ подобны. Площадь $P$ равна ${a}, площадь $Q$ — ${big} кв. единиц. Если периметр $P$ равен ${p}, чему равен периметр $Q$?`,
          `Polygon $P$ is similar to polygon $Q$. The area of polygon $P$ is ${a} square units, and the area of polygon $Q$ is ${big} square units. If the perimeter of polygon $P$ is ${p} units, what is the perimeter, in units, of polygon $Q$?`,
        )
      : T(
          `Kattaroq to'g'ri to'rtburchakning har bir tomoni kichigining mos tomonidan ${k} marta uzun. Kichigining yuzi ${a} kvadrat fut. Kattasining yuzi necha kvadrat fut?`,
          `Каждая сторона большего прямоугольника в ${k} раз длиннее соответствующей стороны меньшего. Площадь меньшего ${a} кв. футов. Какова площадь большего в кв. футах?`,
          `The length of each side of rectangle $B$ is ${k} times the length of the corresponding side of rectangle $A$. If the area of rectangle $A$ is ${a} square feet, what is the area, in square feet, of rectangle $B$?`,
        ),
    inv ? p * k : big,
    inv
      ? [
          S(`$\\frac{${big}}{${a}} = ${k * k} = ${k}^2$`),
          T(
            `Yuzlar nisbati — o'xshashlik koeffitsiyentining kvadrati, perimetrlar nisbati — koeffitsiyentning o'zi: ${k}.`,
            `Отношение площадей — квадрат коэффициента, периметров — сам коэффициент: ${k}.`,
            `The area ratio is the square of the scale factor; the perimeter ratio is the scale factor itself: ${k}.`,
          ),
          S(`$${p}\\cdot ${k} = ${p * k}$`),
        ]
      : [
          T(
            `Uzunlik ${k} marta oshsa, yuza $${k}^2 = ${k * k}$ marta oshadi.`,
            `Если длины растут в ${k} раз, площадь растёт в $${k}^2 = ${k * k}$ раз.`,
            `If lengths are multiplied by ${k}, the area is multiplied by $${k}^2 = ${k * k}$.`,
          ),
          S(`$${a}\\cdot ${k * k} = ${big}$`),
        ],
    H(
      T(
        `Uzunlik va yuza bir xil marta o'zgarmaydi.`,
        `Длины и площади меняются в разное число раз.`,
        `Lengths and areas do not scale by the same factor.`,
      ),
      T(
        `Koeffitsiyent $k$ bo'lsa, yuza $k^2$ marta o'zgaradi.`,
        `При коэффициенте $k$ площадь меняется в $k^2$ раз.`,
        `If the scale factor is $k$, the area is multiplied by $k^2$.`,
      ),
      inv ? S(`$k = \\sqrt{\\frac{${big}}{${a}}}$`) : S(`$${a}\\cdot ${k}^2$`),
    ),
    inv ? `${p}*sqrt(Rational(${big}, ${a}))` : `${a}*${k}**2`,
  );
}

function prismSurface(r: Rng): Draft {
  const s = r.int(2, 9);
  const h = r.int(3, 15);
  if (s === h) return prismSurface(r);
  const v = s * s * h;
  return num(
    T(
      `Asosi kvadrat bo'lgan to'g'ri prizmaning balandligi ${h} santimetr, hajmi ${v} kub santimetr. Prizmaning to'la sirti necha kvadrat santimetr?`,
      `Высота прямой призмы с квадратным основанием ${h} см, объём ${v} кубических сантиметров. Какова полная поверхность призмы в квадратных сантиметрах?`,
      `A right square prism has a height of ${h} centimeters and a volume of ${v} cubic centimeters. What is the surface area, in square centimeters, of the prism?`,
    ),
    2 * s * s + 4 * s * h,
    [
      S(`$s^2 = \\frac{${v}}{${h}} = ${s * s} \\Rightarrow s = ${s}$`),
      S(`$2\\cdot ${s}^2 + 4\\cdot ${s}\\cdot ${h} = ${2 * s * s + 4 * s * h}$`),
    ],
    H(
      T(
        `Avval asosning tomonini toping.`,
        `Сначала найдите сторону основания.`,
        `First find the side of the base.`,
      ),
      S(`$s^2 h = V$`),
      T(
        `To'la sirt: ikkita kvadrat va to'rtta bir xil to'g'ri to'rtburchak.`,
        `Полная поверхность: два квадрата и четыре равных прямоугольника.`,
        `Surface area: two squares and four equal rectangles.`,
      ),
    ),
    `(lambda s: 2*s**2 + 4*s*${h})(sqrt(Rational(${v}, ${h})))`,
  );
}

// ───────────────────────────── lines, angles, triangles ─────────────────────────────

/** two horizontal parallel lines cut by a transversal with slope angle d */
function parallelFig(d: number, a: string, b: string, same: boolean): FigureItem[] {
  const k = 3 / Math.tan(rad(d));
  const P: Pt = [5 - k / 2, 0];
  const Q: Pt = [5 + k / 2, 3];
  const e = 1.4;
  const u: Pt = [Math.cos(rad(d)), Math.sin(rad(d))];
  return [
    seg([0.5, 0], [9.5, 0]),
    seg([0.5, 3], [9.5, 3]),
    seg([P[0] - u[0] * e, -u[1] * e], [Q[0] + u[0] * e, 3 + u[1] * e]),
    txt([9.6, 3], 'm', 'e'),
    txt([9.6, 0], 'n', 'e'),
    { t: 'angle', v: Q, a: [Q[0] + 2, 3], b: [Q[0] + u[0], 3 + u[1]], s: a },
    same
      ? { t: 'angle', v: P, a: [P[0] - 2, 0], b: [P[0] + u[0], u[1]], s: b }
      : { t: 'angle', v: P, a: [P[0] + 2, 0], b: [P[0] + u[0], u[1]], s: b },
  ];
}

function parallelAngles(r: Rng): Draft {
  const d = r.int(48, 80);
  const sup = r.int(0, 2) > 0;
  const v = sup ? 180 - d : d;
  return withFig(
    num(
      ns(
        `Chizmada $m$ to'g'ri chiziq $n$ ga parallel. $x$ ning qiymati nechaga teng? Yuqoridagi burchak $${d}^\\circ$, pastdagisi $x^\\circ$${sup ? ' (kesuvchining chap tomonida)' : ''}.`,
        `Прямая $m$ параллельна прямой $n$. Верхний угол равен $${d}^\\circ$, нижний — $x^\\circ$${sup ? ' (слева от секущей)' : ''}. Чему равен $x$?`,
        `In the figure, line $m$ is parallel to line $n$, and a third line intersects both. One of the angles formed with line $m$ measures $${d}^\\circ$, and the marked angle formed with line $n$${sup ? ', on the other side of the third line,' : ''} measures $x^\\circ$. What is the value of $x$?`,
      ),
      v,
      sup
        ? [
            T(
              `Mos burchaklar teng: pastda o'ng tomonda ham $${d}^\\circ$.`,
              `Соответственные углы равны: внизу справа тоже $${d}^\\circ$.`,
              `Corresponding angles are equal, so the lower angle on the right is also $${d}^\\circ$.`,
            ),
            S(`$x = 180 - ${d} = ${v}$`),
          ]
        : [
            T(
              `Parallel chiziqlarda mos burchaklar teng: $x = ${d}$.`,
              `При параллельных прямых соответственные углы равны: $x = ${d}$.`,
              `Corresponding angles of parallel lines are equal: $x = ${d}$.`,
            ),
          ],
      H(
        T(
          `Parallel chiziqlarni kesuvchi ikki xil burchak hosil qiladi: o'tkir va o'tmas.`,
          `Секущая образует углы двух величин: острые и тупые.`,
          `A line crossing parallel lines makes only two different angle sizes: acute and obtuse.`,
        ),
        T(
          `$x^\\circ$ o'tkirmi yoki o'tmasmi?`,
          `Угол $x^\\circ$ острый или тупой?`,
          `Is the angle marked $x^\\circ$ acute or obtuse?`,
        ),
        T(
          sup ? `Ikkalasining yig'indisi $180^\\circ$.` : `Bir xil turdagi burchaklar teng.`,
          sup ? `Их сумма $180^\\circ$.` : `Углы одного вида равны.`,
          sup ? `The two sizes add up to $180^\\circ$.` : `Angles of the same type are equal.`,
        ),
      ),
      sup ? `180 - ${d}` : `solve(x - ${d}, x)[0]`,
    ),
    T(
      `Ikki parallel to'g'ri chiziq va kesuvchi`,
      `Две параллельные прямые и секущая`,
      `Two parallel lines cut by a third line`,
    ),
    parallelFig(d, `${d}°`, 'x°', sup),
    320,
  );
}

function exteriorAngle(r: Rng): Draft {
  const a = r.int(35, 75);
  const b = r.int(35, 75);
  if (a === b) return exteriorAngle(r);
  const e = a + b;
  const A: Pt = [0, 0];
  const C: Pt = [6, 0];
  // angle A = a, exterior at C = e → triangle with A, C interior 180 − e
  const t = (6 * Math.sin(rad(e))) / Math.sin(rad(e - a));
  const B: Pt = at(A, t, a);
  return withFig(
    num(
      ns(
        `$ABC$ uchburchakda $AC$ tomon $D$ nuqtagacha davom ettirilgan. $A$ burchak $${a}^\\circ$, $B$ burchak $${b}^\\circ$. $BCD$ burchak $x^\\circ$ bo'lsa, $x$ nechaga teng?`,
        `В треугольнике $ABC$ сторона $AC$ продолжена до точки $D$. Угол $A$ равен $${a}^\\circ$, угол $B$ — $${b}^\\circ$, угол $BCD$ — $x^\\circ$. Чему равен $x$?`,
        `In triangle $ABC$, side $AC$ is extended to point $D$. The measure of angle $A$ is $${a}^\\circ$, the measure of angle $B$ is $${b}^\\circ$, and the measure of angle $BCD$ is $x^\\circ$. What is the value of $x$?`,
      ),
      e,
      [
        T(
          `Tashqi burchak unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng.`,
          `Внешний угол равен сумме двух несмежных с ним внутренних.`,
          `An exterior angle equals the sum of the two remote interior angles.`,
        ),
        S(`$x = ${a} + ${b} = ${e}$`),
      ],
      H(
        T(
          `$x^\\circ$ va $C$ burchak birga $180^\\circ$ ni beradi.`,
          `Угол $x^\\circ$ и угол $C$ вместе дают $180^\\circ$.`,
          `The angle $x^\\circ$ and angle $C$ of the triangle add up to $180^\\circ$.`,
        ),
        S(`$\\angle C = 180^\\circ - ${a}^\\circ - ${b}^\\circ$`),
        S(`$x = 180 - \\angle C$`),
      ),
      `180 - (180 - ${a} - ${b})`,
    ),
    T(
      `Uchburchak va uning tashqi burchagi`,
      `Треугольник и его внешний угол`,
      `Triangle with an exterior angle`,
    ),
    [
      { t: 'poly', p: [A, B, C] },
      seg(C, [9, 0]),
      { t: 'angle', v: A, a: C, b: B, s: `${a}°` },
      { t: 'angle', v: B, a: A, b: C, s: `${b}°` },
      { t: 'angle', v: C, a: [9, 0], b: B, s: 'x°' },
      txt(A, 'A', 'sw'),
      txt(B, 'B', 'n'),
      txt(C, 'C', 's'),
      txt([9, 0], 'D', 's'),
    ],
    300,
  );
}

function parallelAlgebra(r: Rng): Draft {
  const x = r.int(8, 24);
  const a = r.int(2, 5);
  const c = r.int(2, 5);
  const b = r.int(-15, 30);
  const v = a * x + b; // same-side interior: v + w = 180
  const d = 180 - v - c * x;
  if (v < 45 || v > 135 || v === 90 || b === 0 || d === 0 || Math.abs(d) > 60)
    return parallelAlgebra(r);
  return num(
    T(
      `Ikki parallel to'g'ri chiziqni uchinchisi kesib o'tadi. Kesuvchining bir tomonida, parallel chiziqlar orasida yotgan ikki burchak $(${lin(a, b)})^\\circ$ va $(${lin(c, d)})^\\circ$. $x$ nechaga teng?`,
      `Две параллельные прямые пересечены третьей. Два угла между параллельными прямыми по одну сторону от секущей равны $(${lin(a, b)})^\\circ$ и $(${lin(c, d)})^\\circ$. Чему равен $x$?`,
      `Two parallel lines are intersected by a third line. Two of the angles formed lie between the parallel lines on the same side of the third line and measure $(${lin(a, b)})^\\circ$ and $(${lin(c, d)})^\\circ$. What is the value of $x$?`,
    ),
    x,
    [
      T(
        `Ichki bir tomonli burchaklar yig'indisi $180^\\circ$.`,
        `Сумма внутренних односторонних углов $180^\\circ$.`,
        `Angles between parallel lines on the same side of the transversal add up to $180^\\circ$.`,
      ),
      S(`$${lin(a + c, b + d)} = 180$`),
      S(`$${a + c}x = ${180 - b - d} \\Rightarrow x = ${x}$`),
    ],
    H(
      T(`Chizma chizing.`, `Сделайте рисунок.`, `Draw a sketch.`),
      T(
        `Bu ikki burchak teng emas: biri o'tkir, biri o'tmas.`,
        `Эти углы не равны: один острый, другой тупой.`,
        `These two angles are not equal: one is acute and one is obtuse.`,
      ),
      S(`$(${lin(a, b)}) + (${lin(c, d)}) = 180$`),
    ),
    `solve(${a}*x + (${b}) + ${c}*x + (${d}) - 180, x)[0]`,
  );
}

function isosceles(r: Rng): Draft {
  const top = r.int(15, 65) * 2;
  const base = (180 - top) / 2;
  const ask = r.int(0, 1) === 0;
  const h = 3 / Math.tan(rad(top / 2));
  if (h > 9 || h < 1.4) return isosceles(r);
  const [A, B, C]: Pt[] = [
    [0, 0],
    [3, h],
    [6, 0],
  ];
  const given = ask ? top : base;
  return withFig(
    num(
      ns(
        `$ABC$ uchburchakda $AB = BC$. ${ask ? `$B$ burchak $${top}^\\circ$` : `$A$ burchak $${base}^\\circ$`}. ${ask ? '$A$' : '$B$'} burchak necha gradus?`,
        `В треугольнике $ABC$ $AB = BC$. ${ask ? `Угол $B$ равен $${top}^\\circ$` : `Угол $A$ равен $${base}^\\circ$`}. Сколько градусов в угле ${ask ? '$A$' : '$B$'}?`,
        `In triangle $ABC$, $AB = BC$. The measure of angle ${ask ? `$B$ is $${top}^\\circ$` : `$A$ is $${base}^\\circ$`}. What is the measure, in degrees, of angle ${ask ? '$A$' : '$B$'}?`,
      ),
      ask ? base : top,
      [
        T(
          `$AB = BC$, demak $A$ va $C$ burchaklar teng.`,
          `$AB = BC$, значит, углы $A$ и $C$ равны.`,
          `Since $AB = BC$, angles $A$ and $C$ are equal.`,
        ),
        ask
          ? S(`$\\frac{180^\\circ - ${top}^\\circ}{2} = ${base}^\\circ$`)
          : S(`$180^\\circ - 2\\cdot ${base}^\\circ = ${top}^\\circ$`),
      ],
      H(
        T(
          `Teng tomonlar qarshisida teng burchaklar yotadi.`,
          `Против равных сторон лежат равные углы.`,
          `Equal sides are opposite equal angles.`,
        ),
        T(
          `Uchburchak burchaklari yig'indisi $180^\\circ$.`,
          `Сумма углов треугольника $180^\\circ$.`,
          `The angles of a triangle add up to $180^\\circ$.`,
        ),
        ask
          ? S(`$2\\cdot\\angle A + ${top}^\\circ = 180^\\circ$`)
          : S(`$\\angle C = ${base}^\\circ$`),
      ),
      ask ? `solve(2*x + ${given} - 180, x)[0]` : `180 - 2*${given}`,
    ),
    T(`Teng yonli uchburchak`, `Равнобедренный треугольник`, `Isosceles triangle`),
    [
      { t: 'poly', p: [A!, B!, C!] },
      { t: 'tick', a: A!, b: B! },
      { t: 'tick', a: B!, b: C! },
      ask
        ? { t: 'angle', v: B!, a: A!, b: C!, s: `${top}°` }
        : { t: 'angle', v: A!, a: B!, b: C!, s: `${base}°` },
      txt(A!, 'A', 'sw'),
      txt(B!, 'B', 'n'),
      txt(C!, 'C', 'se'),
    ],
    240,
  );
}

function parallelInTriangle(r: Rng): Draft {
  const k = r.pick([2, 3, 4, 5]); // AC / AD numerator
  const m = r.int(1, k - 1);
  if (gcd(k, m) > 1) return parallelInTriangle(r);
  const u = r.int(2, 6);
  const v = r.int(2, 7);
  // AD = m·u, DB = (k − m)·u, DE = m·v, BC = k·v
  const AD = m * u;
  const DB = (k - m) * u;
  const DE = m * v;
  const BC = k * v;
  const t = m / k;
  const A: Pt = [2.2, 5];
  const B: Pt = [0, 0];
  const C: Pt = [7, 0];
  const P = (X: Pt): Pt => [A[0] + (X[0] - A[0]) * t, A[1] + (X[1] - A[1]) * t];
  const [D, E] = [P(B), P(C)];
  if (AD === DB) return parallelInTriangle(r);
  return withFig(
    num(
      ns(
        `$ABC$ uchburchakda $DE$ kesma $BC$ ga parallel. $AD = ${AD}$, $DB = ${DB}$ va $DE = ${DE}$ bo'lsa, $BC$ nechaga teng?`,
        `В треугольнике $ABC$ отрезок $DE$ параллелен $BC$. $AD = ${AD}$, $DB = ${DB}$, $DE = ${DE}$. Чему равна длина $BC$?`,
        `In triangle $ABC$, point $D$ is on side $AB$, point $E$ is on side $AC$, and $\\overline{DE}$ is parallel to $\\overline{BC}$. If $AD = ${AD}$, $DB = ${DB}$, and $DE = ${DE}$, what is the length of $\\overline{BC}$?`,
      ),
      BC,
      [
        T(
          `$ADE$ va $ABC$ uchburchaklar o'xshash.`,
          `Треугольники $ADE$ и $ABC$ подобны.`,
          `Triangles $ADE$ and $ABC$ are similar.`,
        ),
        S(`$AB = ${AD} + ${DB} = ${AD + DB}$`),
        S(`$\\frac{BC}{${DE}} = \\frac{${AD + DB}}{${AD}} \\Rightarrow BC = ${BC}$`),
      ],
      H(
        T(
          `Parallel kesma o'xshash uchburchak ajratadi.`,
          `Параллельный отрезок отсекает подобный треугольник.`,
          `A segment parallel to a side cuts off a similar triangle.`,
        ),
        T(
          `Butun tomon $AB$, $DB$ emas.`,
          `Нужна вся сторона $AB$, а не $DB$.`,
          `Use the whole side $AB$, not $DB$.`,
        ),
        S(`$\\frac{BC}{DE} = \\frac{AB}{AD}$`),
      ),
      `solve(x*${AD} - ${DE}*(${AD} + ${DB}), x)[0]`,
    ),
    T(
      `Uchburchak ichida asosga parallel kesma`,
      `Треугольник с отрезком, параллельным основанию`,
      `Triangle with a segment parallel to its base`,
    ),
    [
      { t: 'poly', p: [A, B, C] },
      seg(D, E),
      txt(A, 'A', 'n'),
      txt(B, 'B', 'sw'),
      txt(C, 'C', 'se'),
      txt(D, 'D', 'w'),
      txt(E, 'E', 'e'),
    ],
    260,
  );
}

function similarProof(r: Rng): Draft {
  const a = r.int(30, 80);
  const b = r.int(30, 80);
  const k = r.int(2, 4);
  if (a === b) return similarProof(r);
  const [s, t] = [r.int(3, 9), r.int(10, 16)];
  const o = O(
    [
      `$E$ burchak $${b}^\\circ$ ga teng`,
      `Угол $E$ равен $${b}^\\circ$`,
      `The measure of angle $E$ is $${b}^\\circ$.`,
    ],
    [
      `$DE = ${k * s}$, bu yerda $AB = ${s}$`,
      `$DE = ${k * s}$ при $AB = ${s}$`,
      `The length of $\\overline{AB}$ is ${s} and the length of $\\overline{DE}$ is ${k * s}.`,
    ],
    [
      `$BC = ${t}$ va $EF = ${t}$`,
      `$BC = ${t}$ и $EF = ${t}$`,
      `The length of $\\overline{BC}$ is ${t} and the length of $\\overline{EF}$ is ${t}.`,
    ],
    [
      `$ABC$ va $DEF$ uchburchaklarning perimetrlari teng`,
      `Периметры треугольников $ABC$ и $DEF$ равны`,
      `The perimeters of triangles $ABC$ and $DEF$ are equal.`,
    ],
  );
  return concept(
    T(
      `$ABC$ va $DEF$ uchburchaklarda $A$ va $D$ burchaklar $${a}^\\circ$ dan, $B$ burchak $${b}^\\circ$. Qaysi qo'shimcha ma'lumot $ABC$ va $DEF$ uchburchaklar o'xshashligini isbotlash uchun yetarli?`,
      `В треугольниках $ABC$ и $DEF$ углы $A$ и $D$ равны по $${a}^\\circ$, угол $B$ равен $${b}^\\circ$. Какого дополнительного условия достаточно, чтобы доказать подобие $ABC$ и $DEF$?`,
      `In triangles $ABC$ and $DEF$, angles $A$ and $D$ each have a measure of $${a}^\\circ$, and angle $B$ has a measure of $${b}^\\circ$. Which additional piece of information is sufficient to prove that triangle $ABC$ is similar to triangle $DEF$?`,
    ),
    o[0]!,
    o.slice(1),
    [
      T(
        `Ikki burchagi mos ravishda teng uchburchaklar o'xshash: $A = D$, $B = E$.`,
        `Треугольники с двумя равными углами подобны: $A = D$, $B = E$.`,
        `Two triangles with two pairs of equal angles are similar: $A = D$ and $B = E$.`,
      ),
      T(
        `Bitta burchak va bitta tomon juftligi yetarli emas.`,
        `Одного угла и одной пары сторон недостаточно.`,
        `One angle and one pair of sides are not enough.`,
      ),
    ],
    H(
      T(
        `O'xshashlikning qaysi alomati eng qisqa?`,
        `Какой признак подобия самый короткий?`,
        `What is the shortest test for similar triangles?`,
      ),
      T(
        `Ikki juft teng burchak yetarli.`,
        `Достаточно двух пар равных углов.`,
        `Two pairs of equal angles are enough.`,
      ),
      T(
        `Bir juft burchak allaqachon teng: $A$ va $D$.`,
        `Одна пара уже есть: $A$ и $D$.`,
        `One pair is already given: $A$ and $D$.`,
      ),
    ),
  );
}

// ───────────────────────────── right triangles and trigonometry ─────────────────────────────

const rightTri = (
  p: number,
  q: number,
  l: [string, string, string],
  names: [string, string, string],
): FigureItem[] => {
  // right angle at C (origin), leg CA = q along x, leg CB = p along y; scaled to a readable size
  const k = 6 / Math.max(p, q);
  const [w, h] = [Math.max(q * k, 2.4), Math.max(p * k, 2.4)];
  const C: Pt = [0, 0];
  const A: Pt = [w, 0];
  const B: Pt = [0, h];
  return [
    { t: 'poly', p: [C, A, B] },
    { t: 'right', v: C, a: A, b: B },
    txt(A, names[0], 'e'),
    txt(B, names[1], 'n'),
    txt(C, names[2], 'sw'),
    ...(l[0] ? [txt(mid(C, B), l[0], 'w')] : []),
    ...(l[1] ? [txt(mid(C, A), l[1], 's')] : []),
    ...(l[2] ? [txt(mid(A, B), l[2], 'ne')] : []),
  ];
};

function missingLeg(r: Rng): Draft {
  const [a, b, c] = r.pick(TRIPLES);
  const k = r.int(1, 4);
  const [x, y] = r.int(0, 1) ? [a * k, b * k] : [b * k, a * k];
  const z = c * k;
  if (z > 80) return missingLeg(r);
  return withFig(
    num(
      ns(
        `To'g'ri burchakli uchburchakning gipotenuzasi ${z}, bir kateti ${y}. $x$ bilan belgilangan ikkinchi katet nechaga teng?`,
        `Гипотенуза прямоугольного треугольника ${z}, один катет ${y}. Чему равен второй катет $x$?`,
        `In the right triangle shown, the hypotenuse has a length of ${z} and one leg has a length of ${y}. What is the value of $x$, the length of the other leg?`,
      ),
      x,
      [
        S(`$x^2 + ${y}^2 = ${z}^2$`),
        S(`$x^2 = ${z * z} - ${y * y} = ${x * x} \\Rightarrow x = ${x}$`),
      ],
      H(
        T(
          `Pifagor teoremasi: gipotenuza — to'g'ri burchak qarshisidagi tomon.`,
          `Теорема Пифагора: гипотенуза лежит против прямого угла.`,
          `Pythagorean theorem: the hypotenuse is opposite the right angle.`,
        ),
        S(`$x^2 + ${y}^2 = ${z}^2$`),
        S(`$x^2 = ${z * z} - ${y * y}$`),
      ),
      `sqrt(${z}**2 - ${y}**2)`,
    ),
    T(
      `Katetlari x va ${y}, gipotenuzasi ${z} bo'lgan uchburchak`,
      `Прямоугольный треугольник с катетами x и ${y}`,
      `Right triangle with legs x and ${y} and hypotenuse ${z}`,
    ),
    rightTri(x, y, ['x', String(y), String(z)], ['', '', '']).filter(
      (i) => i.t !== 'text' || i.s !== '',
    ),
    240,
  );
}

function trigSide(r: Rng): Draft {
  const [a, b, c] = r.pick(TRIPLES);
  const k = r.int(2, 9);
  const f = r.pick(['sin', 'cos', 'tan'] as const);
  const p: [number, number] = f === 'sin' ? [a, c] : f === 'cos' ? [b, c] : [a, b];
  // known: denominator side × k → find numerator side
  const known = p[1] * k;
  const ans = p[0] * k;
  const side = f === 'sin' ? ['AB', 'BC'] : f === 'cos' ? ['AB', 'AC'] : ['AC', 'BC'];
  return num(
    T(
      `$ABC$ uchburchakda $C$ — to'g'ri burchak, $${f === 'tan' ? '\\operatorname{tg}' : `\\${f}`} A = \\frac{${p[0]}}{${p[1]}}$ va $${side[0]} = ${known}$. $${side[1]}$ nechaga teng?`,
      `В треугольнике $ABC$ угол $C$ прямой, $${f === 'tan' ? '\\operatorname{tg}' : `\\${f}`} A = \\frac{${p[0]}}{${p[1]}}$ и $${side[0]} = ${known}$. Чему равна сторона $${side[1]}$?`,
      `In triangle $ABC$, angle $C$ is a right angle, $\\${f} A = \\frac{${p[0]}}{${p[1]}}$, and $${side[0]} = ${known}$. What is the length of $\\overline{${side[1]}}$?`,
    ),
    ans,
    [
      T(
        `$A$ burchak uchun: ${f === 'sin' ? 'qarshisidagi katet / gipotenuza' : f === 'cos' ? 'yopishgan katet / gipotenuza' : 'qarshisidagi katet / yopishgan katet'}.`,
        `Для угла $A$: ${f === 'sin' ? 'противолежащий катет / гипотенуза' : f === 'cos' ? 'прилежащий катет / гипотенуза' : 'противолежащий катет / прилежащий катет'}.`,
        `For angle $A$: ${f === 'sin' ? 'opposite over hypotenuse' : f === 'cos' ? 'adjacent over hypotenuse' : 'opposite over adjacent'}.`,
      ),
      S(
        `$\\frac{${side[1]}}{${known}} = \\frac{${p[0]}}{${p[1]}} \\Rightarrow ${side[1]} = ${ans}$`,
      ),
    ],
    H(
      T(
        `Uchburchak chizib, $A$ ga nisbatan tomonlarni belgilang.`,
        `Нарисуйте треугольник и отметьте стороны относительно угла $A$.`,
        `Draw the triangle and label the sides relative to angle $A$.`,
      ),
      T(
        `Bu nisbatda qaysi ikki tomon qatnashadi?`,
        `Какие две стороны входят в это отношение?`,
        `Which two sides does this ratio use?`,
      ),
      S(`$\\frac{${side[1]}}{${known}} = \\frac{${p[0]}}{${p[1]}}$`),
    ),
    `Rational(${p[0]}, ${p[1]})*${known}`,
  );
}

function complementary(r: Rng): Draft {
  const ang = r.int(0, 1) === 0;
  if (!ang) {
    const [a, b, c] = r.pick(TRIPLES);
    const v = r.int(0, 1) ? a : b;
    const o = v === a ? b : a;
    return mcf(
      T(
        `To'g'ri burchakli uchburchakning o'tkir burchaklari $x^\\circ$ va $y^\\circ$. $\\sin x^\\circ = \\frac{${v}}{${c}}$ bo'lsa, $\\cos y^\\circ$ nechaga teng?`,
        `Острые углы прямоугольного треугольника равны $x^\\circ$ и $y^\\circ$. Если $\\sin x^\\circ = \\frac{${v}}{${c}}$, чему равен $\\cos y^\\circ$?`,
        `The two acute angles of a right triangle have measures $x^\\circ$ and $y^\\circ$. If $\\sin x^\\circ = \\frac{${v}}{${c}}$, what is the value of $\\cos y^\\circ$?`,
      ),
      [v, c],
      [
        [o, c],
        [v, o],
        [c, v],
      ],
      [
        S(`$x + y = 90$`),
        T(
          `Bir o'tkir burchakning sinusi ikkinchisining kosinusiga teng: $\\cos y^\\circ = \\sin x^\\circ = \\frac{${v}}{${c}}$.`,
          `Синус одного острого угла равен косинусу другого: $\\cos y^\\circ = \\sin x^\\circ = \\frac{${v}}{${c}}$.`,
          `The sine of one acute angle equals the cosine of the other: $\\cos y^\\circ = \\sin x^\\circ = \\frac{${v}}{${c}}$.`,
        ),
      ],
      H(
        T(
          `O'tkir burchaklar yig'indisi nechaga teng?`,
          `Чему равна сумма острых углов?`,
          `What do the two acute angles add up to?`,
        ),
        S(`$\\sin x^\\circ = \\cos(90^\\circ - x^\\circ)$`),
        T(
          `Hisoblash kerak emas: $y = 90 - x$.`,
          `Считать не нужно: $y = 90 - x$.`,
          `No calculation is needed: $y = 90 - x$.`,
        ),
      ),
      `sqrt(1 - Rational(${o}, ${c})**2)`,
    );
  }
  // sin(ax + b) = cos(cx + d) → sum 90
  const x = r.int(4, 14);
  const a = r.int(2, 4);
  const c = r.int(1, 3);
  const b = r.int(-6, 20);
  const d = 90 - a * x - b - c * x;
  if (b === 0 || d === 0 || a * x + b <= 5 || c * x + d <= 5 || Math.abs(d) > 45)
    return complementary(r);
  return num(
    T(
      `$\\sin(${lin(a, b)})^\\circ = \\cos(${lin(c, d)})^\\circ$, ikkala burchak ham o'tkir. $x$ nechaga teng?`,
      `$\\sin(${lin(a, b)})^\\circ = \\cos(${lin(c, d)})^\\circ$, оба угла острые. Чему равен $x$?`,
      `If $\\sin(${lin(a, b)})^\\circ = \\cos(${lin(c, d)})^\\circ$ and both angles are acute, what is the value of $x$?`,
    ),
    x,
    [
      T(
        `O'tkir burchaklar uchun $\\sin P = \\cos Q$ bo'lsa, $P + Q = 90^\\circ$.`,
        `Для острых углов из $\\sin P = \\cos Q$ следует $P + Q = 90^\\circ$.`,
        `For acute angles, $\\sin P = \\cos Q$ means $P + Q = 90^\\circ$.`,
      ),
      S(`$${lin(a + c, b + d)} = 90 \\Rightarrow x = ${x}$`),
    ],
    H(
      T(
        `Sinus va kosinus qachon teng bo'ladi?`,
        `Когда синус одного угла равен косинусу другого?`,
        `When does the sine of one angle equal the cosine of another?`,
      ),
      S(`$\\sin P = \\cos(90^\\circ - P)$`),
      S(`$(${lin(a, b)}) + (${lin(c, d)}) = 90$`),
    ),
    `solve(${a}*x + (${b}) + ${c}*x + (${d}) - 90, x)[0]`,
  );
}

function similarTrig(r: Rng): Draft {
  const [a, b, c] = r.pick(TRIPLES);
  const k = r.int(2, 6);
  const f = r.pick(['sin', 'cos', 'tan'] as const);
  const v: [number, number] = f === 'sin' ? [a, c] : f === 'cos' ? [b, c] : [a, b];
  const fn = (l: 'uz' | 'en') => (f === 'tan' && l === 'uz' ? '\\operatorname{tg}' : `\\${f}`);
  return num(
    T(
      `$ABC$ va $FGH$ uchburchaklar o'xshash, $A$ uchi $F$ ga, $C$ uchi $H$ ga mos keladi, $C$ va $H$ — to'g'ri burchaklar. $FGH$ ning tomonlari $FG = ${c * k}$, $GH = ${a * k}$, $FH = ${b * k}$. $${fn('uz')} A$ nechaga teng?`,
      `Треугольники $ABC$ и $FGH$ подобны, $A$ соответствует $F$, $C$ соответствует $H$, углы $C$ и $H$ прямые. $FG = ${c * k}$, $GH = ${a * k}$, $FH = ${b * k}$. Чему равен $${fn('uz')} A$?`,
      `Triangle $ABC$ is similar to triangle $FGH$, where angle $A$ corresponds to angle $F$ and angles $C$ and $H$ are right angles. If $FG = ${c * k}$, $GH = ${a * k}$, and $FH = ${b * k}$, what is the value of $${fn('en')} A$?`,
    ),
    v[0] / v[1],
    [
      T(
        `Mos burchaklar teng: $\\angle A = \\angle F$, demak nisbatlar ham bir xil.`,
        `Соответственные углы равны: $\\angle A = \\angle F$, значит, и отношения одинаковы.`,
        `Corresponding angles are equal, $\\angle A = \\angle F$, so the ratios are the same.`,
      ),
      S(`$\\frac{${v[0] * k}}{${v[1] * k}} = \\frac{${v[0]}}{${v[1]}}$`),
    ],
    H(
      T(
        `$ABC$ ning tomonlari berilmagan va kerak ham emas.`,
        `Стороны $ABC$ не даны и не нужны.`,
        `The sides of $ABC$ are not given, and you do not need them.`,
      ),
      S(`$\\angle A = \\angle F$`),
      T(
        `$F$ burchakka nisbatan qarshisidagi katet — $GH$, yopishgani — $FH$.`,
        `Для угла $F$ противолежащий катет $GH$, прилежащий $FH$.`,
        `For angle $F$, the opposite leg is $GH$ and the adjacent leg is $FH$.`,
      ),
    ),
    `Rational(${v[0] * k}, ${v[1] * k})`,
    fracPlain(v[0], v[1]),
  );
}

function specialTriangle(r: Rng): Draft {
  const s = r.int(2, 20) * 2;
  const eq = r.int(0, 1) === 0;
  if (eq) {
    // equilateral triangle: area = s²√3/4
    const k = (s * s) / 4;
    return num(
      T(
        `Teng tomonli uchburchakning perimetri ${3 * s}. Yuzi $k\\sqrt{3}$ bo'lsa, $k$ nechaga teng?`,
        `Периметр равностороннего треугольника ${3 * s}. Площадь равна $k\\sqrt{3}$. Чему равно $k$?`,
        `An equilateral triangle has a perimeter of ${3 * s} units. The area of the triangle is $k\\sqrt{3}$ square units. What is the value of $k$?`,
      ),
      k,
      [
        S(`$s = \\frac{${3 * s}}{3} = ${s}$`),
        T(
          `Balandlik uchburchakni ikkita $30^\\circ$-$60^\\circ$-$90^\\circ$ uchburchakka bo'ladi: $h = ${s / 2}\\sqrt{3}$.`,
          `Высота делит его на два треугольника $30^\\circ$-$60^\\circ$-$90^\\circ$: $h = ${s / 2}\\sqrt{3}$.`,
          `The height splits it into two $30^\\circ$-$60^\\circ$-$90^\\circ$ triangles: $h = ${s / 2}\\sqrt{3}$.`,
        ),
        S(`$\\frac{1}{2}\\cdot ${s}\\cdot ${s / 2}\\sqrt{3} = ${k}\\sqrt{3}$`),
      ],
      H(
        T(
          `Perimetrdan tomonni toping.`,
          `Найдите сторону по периметру.`,
          `Find the side from the perimeter.`,
        ),
        T(
          `Balandlik o'tkazing — $30^\\circ$-$60^\\circ$-$90^\\circ$ uchburchak hosil bo'ladi.`,
          `Проведите высоту — получится треугольник $30^\\circ$-$60^\\circ$-$90^\\circ$.`,
          `Draw a height to make a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle.`,
        ),
        S(`$h = \\frac{${s}}{2}\\sqrt{3}$`),
      ),
      `Rational(1, 2)*${s}*sqrt(${s}**2 - Rational(${s}, 2)**2)/sqrt(3)`,
    );
  }
  // isosceles right triangle: hypotenuse s√2 ... perimeter 2s + s√2 → given hypotenuse h (even), leg = h/2·√2
  return num(
    T(
      `Teng yonli to'g'ri burchakli uchburchakning gipotenuzasi ${s}. Uchburchakning perimetri $${s} + k\\sqrt{2}$ bo'lsa, $k$ nechaga teng?`,
      `Гипотенуза равнобедренного прямоугольного треугольника ${s}. Периметр равен $${s} + k\\sqrt{2}$. Чему равно $k$?`,
      `An isosceles right triangle has a hypotenuse of length ${s}. The perimeter of the triangle is $${s} + k\\sqrt{2}$. What is the value of $k$?`,
    ),
    s,
    [
      S(`$2a^2 = ${s}^2 \\Rightarrow a = \\frac{${s}}{\\sqrt{2}} = ${s / 2}\\sqrt{2}$`),
      S(`$P = ${s} + 2\\cdot ${s / 2}\\sqrt{2}$, $k = ${s}$`),
    ],
    H(
      T(
        `Ikkala katet teng: $a$ va $a$.`,
        `Катеты равны: $a$ и $a$.`,
        `Both legs are equal: $a$ and $a$.`,
      ),
      S(`$a^2 + a^2 = c^2$`),
      T(
        `Perimetr — gipotenuza va ikkita katet.`,
        `Периметр — гипотенуза и два катета.`,
        `The perimeter is the hypotenuse plus two legs.`,
      ),
    ),
    `2*sqrt(Rational(${s}**2, 2))/sqrt(2)`,
  );
}

function trigFromOne(r: Rng): Draft {
  const [a, b, c] = r.pick(TRIPLES);
  const sw = r.int(0, 1) === 0;
  const [p, q] = sw ? [a, b] : [b, a];
  // cos A = q/c → tan A = p/q
  return mcf(
    T(
      `$ABC$ uchburchakda $C$ — to'g'ri burchak va $\\cos A = \\frac{${q}}{${c}}$. $\\operatorname{tg} B$ nechaga teng?`,
      `В треугольнике $ABC$ угол $C$ прямой и $\\cos A = \\frac{${q}}{${c}}$. Чему равен $\\operatorname{tg} B$?`,
      `In triangle $ABC$, angle $C$ is a right angle and $\\cos A = \\frac{${q}}{${c}}$. What is the value of $\\tan B$?`,
    ),
    [q, p],
    [
      [p, q],
      [p, c],
      [c, p],
      [q, c],
    ],
    [
      T(
        `$AC = ${q}$, $AB = ${c}$ deb olamiz, u holda $BC = \\sqrt{${c * c} - ${q * q}} = ${p}$.`,
        `Пусть $AC = ${q}$, $AB = ${c}$, тогда $BC = \\sqrt{${c * c} - ${q * q}} = ${p}$.`,
        `Let $AC = ${q}$ and $AB = ${c}$; then $BC = \\sqrt{${c * c} - ${q * q}} = ${p}$.`,
      ),
      T(
        `$B$ uchun qarshisidagi katet $AC$, yopishgani $BC$: $\\frac{${q}}{${p}}$.`,
        `Для угла $B$ противолежащий катет $AC$, прилежащий $BC$: $\\frac{${q}}{${p}}$.`,
        `For angle $B$, the opposite leg is $AC$ and the adjacent leg is $BC$: $\\frac{${q}}{${p}}$.`,
      ),
    ],
    H(
      T(
        `Uchburchak chizing va $\\cos A$ dan ikki tomonni belgilang.`,
        `Нарисуйте треугольник и по $\\cos A$ отметьте две стороны.`,
        `Draw the triangle and use $\\cos A$ to label two sides.`,
      ),
      T(
        `Uchinchi tomonni Pifagor teoremasidan toping.`,
        `Третью сторону найдите по теореме Пифагора.`,
        `Find the third side with the Pythagorean theorem.`,
      ),
      T(
        `So'ralgan burchak $A$ emas, $B$.`,
        `Спрашивают об угле $B$, а не $A$.`,
        `The question is about angle $B$, not $A$.`,
      ),
    ),
    `${q}/sqrt(${c}**2 - ${q}**2)`,
  );
}

function ladder(r: Rng): Draft {
  const [a, b, c] = r.pick(TRIPLES.slice(0, 4));
  const k = r.int(1, 3);
  const [h, d] = [Math.max(a, b) * k, Math.min(a, b) * k];
  const L = c * k;
  if (L > 60) return ladder(r);
  return withFig(
    num(
      T(
        `Devorga suyalgan ${L} futli narvonning pastki uchi devordan ${d} fut uzoqda. Narvonning yuqori uchi yerdan necha fut balandda?`,
        `Лестница длиной ${L} футов приставлена к стене, её нижний конец в ${d} футах от стены. На какой высоте (в футах) верхний конец?`,
        `A ladder that is ${L} feet long leans against a vertical wall. The bottom of the ladder is ${d} feet from the base of the wall. How many feet above the ground is the top of the ladder?`,
      ),
      h,
      [S(`$h^2 + ${d}^2 = ${L}^2$`), S(`$h = \\sqrt{${L * L} - ${d * d}} = ${h}$`)],
      H(
        T(
          `Devor va yer to'g'ri burchak hosil qiladi.`,
          `Стена и земля образуют прямой угол.`,
          `The wall and the ground form a right angle.`,
        ),
        T(`Narvon — gipotenuza.`, `Лестница — гипотенуза.`, `The ladder is the hypotenuse.`),
        S(`$h^2 + ${d}^2 = ${L}^2$`),
      ),
      `sqrt(${L}**2 - ${d}**2)`,
    ),
    T(`Devorga suyalgan narvon`, `Лестница у стены`, `Ladder leaning against a wall`),
    [
      seg([0, 0], [0, 6.6], { bold: true }),
      seg([-0.5, 0], [5, 0], { bold: true }),
      seg([0, 5.6], [3.2, 0]),
      { t: 'right', v: [0, 0], a: [1, 0], b: [0, 1] },
      txt([1.6, 2.9], String(L), 'ne'),
      txt([1.6, 0], String(d), 's'),
      txt([0, 2.8], '?', 'w'),
    ],
    210,
  );
}

// ───────────────────────────── circles ─────────────────────────────

function circleCenter(r: Rng): Draft {
  const h = r.nz(-9, 9);
  const k = r.nz(-9, 9);
  const R = r.int(2, 12);
  const P = (a: number, b: number, c: number) =>
    T(
      `Markaz $(${a}, ${b})$, radius $${c}$`,
      `Центр $(${a}, ${b})$, радиус $${c}$`,
      `Center $(${a}, ${b})$, radius $${c}$`,
    );
  return mc(
    T(
      `$${circ(h, k, R * R)}$ tenglama bilan berilgan aylananing markazi va radiusi qaysi?`,
      `Каковы центр и радиус окружности $${circ(h, k, R * R)}$?`,
      `What are the center and the radius of the circle in the xy-plane defined by $${circ(h, k, R * R)}$?`,
    ),
    P(h, k, R),
    [P(-h, -k, R), P(h, k, R * R), P(-h, -k, R * R)],
    [
      S(`$(x - h)^2 + (y - k)^2 = r^2$`),
      S(`$h = ${h}$, $k = ${k}$, $r = \\sqrt{${R * R}} = ${R}$`),
    ],
    H(
      T(
        `Standart ko'rinish bilan taqqoslang.`,
        `Сравните со стандартным видом.`,
        `Compare with the standard form.`,
      ),
      S(`$(x - h)^2 + (y - k)^2 = r^2$`),
      T(
        `Ishoralar teskari o'qiladi; o'ng tomonda radiusning kvadrati turibdi.`,
        `Знаки читаются наоборот; справа стоит квадрат радиуса.`,
        `Read the signs with the opposite sign; the right side is the radius squared.`,
      ),
    ),
    `(${h})*100 + (${k})*10 + sqrt(${R * R})`,
    String(h * 100 + k * 10 + R),
  );
}

function sectorArea(r: Rng): Draft {
  const R = r.int(3, 15);
  const d = r.pick([30, 40, 45, 60, 72, 80, 90, 100, 120, 135, 150]);
  const g = gcd(d, 360);
  const k = (R * R * d) / 360;
  if (!Number.isInteger(k) || k === 1) return sectorArea(r);
  const O0: Pt = [0, 0];
  const s = 20;
  return withFig(
    num(
      ns(
        `$O$ markazli aylananing radiusi ${R}, bo'yalgan sektorning markaziy burchagi $${d}^\\circ$. Sektorning yuzi $k\\pi$ bo'lsa, $k$ nechaga teng?`,
        `Радиус окружности с центром $O$ равен ${R}, центральный угол закрашенного сектора $${d}^\\circ$. Площадь сектора $k\\pi$. Чему равно $k$?`,
        `The circle shown has center $O$ and a radius of ${R}. The central angle of the shaded sector measures $${d}^\\circ$. The area of the sector is $k\\pi$. What is the value of $k$?`,
      ),
      k,
      [
        S(`$\\frac{${d}}{360} = \\frac{${d / g}}{${360 / g}}$`),
        S(`$\\frac{${d / g}}{${360 / g}}\\cdot \\pi\\cdot ${R}^2 = ${k}\\pi$`),
      ],
      H(
        T(
          `Sektor doiraning qancha qismi?`,
          `Какую часть круга занимает сектор?`,
          `What fraction of the circle is the sector?`,
        ),
        S(`$\\frac{${d}}{360}$`),
        T(
          `Shu qismni doira yuziga ko'paytiring: $\\pi r^2$.`,
          `Умножьте эту долю на площадь круга $\\pi r^2$.`,
          `Multiply that fraction by the area of the circle, $\\pi r^2$.`,
        ),
      ),
      `Rational(${d}, 360)*${R}**2`,
    ),
    T(`Doiradagi sektor`, `Сектор круга`, `Circle with a shaded sector`),
    [
      {
        t: 'poly',
        p: [O0, ...Array.from({ length: 31 }, (_, i) => at(O0, 3, s + (d * i) / 30))],
        shade: true,
      },
      { t: 'circle', c: O0, r: 3 },
      dot(O0),
      txt(O0, 'O', 'sw'),
      { t: 'angle', v: O0, a: at(O0, 3, s), b: at(O0, 3, s + d), s: `${d}°` },
    ],
    220,
  );
}

function completeSquare(r: Rng): Draft {
  const h = r.nz(-7, 7);
  const k = r.nz(-7, 7);
  const R = r.int(2, 10);
  const c = h * h + k * k - R * R;
  if (c === 0) return completeSquare(r);
  const m = r.int(2, 4);
  // scaled equation: m x² + m y² − 2mh x − 2mk y + mc = 0
  const e = poly([m, 'x^2'], [m, 'y^2'], [-2 * m * h, 'x'], [-2 * m * k, 'y'], [m * c, '']);
  return num(
    T(
      `$${e} = 0$ tenglama aylanani ifodalaydi. Aylananing diametri nechaga teng?`,
      `Уравнение $${e} = 0$ задаёт окружность. Чему равен её диаметр?`,
      `The equation $${e} = 0$ defines a circle in the xy-plane. What is the length of the diameter of the circle?`,
    ),
    2 * R,
    [
      S(`$${poly([1, 'x^2'], [1, 'y^2'], [-2 * h, 'x'], [-2 * k, 'y'], [c, ''])} = 0$`),
      S(`$${circ(h, k, `${-c}${sN(h * h)}${sN(k * k)}`)} = ${R * R}$`),
      S(`$r = ${R}$, $d = ${2 * R}$`),
    ],
    H(
      T(
        `Avval hamma hadni ${m} ga bo'ling.`,
        `Сначала разделите всё на ${m}.`,
        `First divide every term by ${m}.`,
      ),
      T(
        `To'la kvadrat ajrating: $x$ uchun ham, $y$ uchun ham.`,
        `Выделите полный квадрат по $x$ и по $y$.`,
        `Complete the square for $x$ and for $y$.`,
      ),
      T(
        `Radiusni topgach, 2 ga ko'paytirishni unutmang.`,
        `Найдя радиус, не забудьте умножить на 2.`,
        `After you find the radius, remember to double it.`,
      ),
    ),
    `2*sqrt((${h})**2 + (${k})**2 - Rational(${m * c}, ${m}))`,
  );
}

function radians(r: Rng): Draft {
  const q = r.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]);
  const p = r.int(1, 2 * q - 1);
  if (gcd(p, q) > 1) return radians(r);
  const d = (180 * p) / q;
  const toRad = r.int(0, 1) === 0;
  return toRad
    ? num(
        T(
          `Burchak $${d}^\\circ$ ga teng. U $k\\pi$ radian bo'lsa, $k$ nechaga teng?`,
          `Угол равен $${d}^\\circ$, или $k\\pi$ радиан. Чему равно $k$?`,
          `An angle has a measure of $${d}^\\circ$. The measure of the angle in radians is $k\\pi$. What is the value of $k$?`,
        ),
        p / q,
        [S(`$180^\\circ = \\pi$`), S(`$${d}\\cdot \\frac{\\pi}{180} = ${frac(p, q)}\\pi$`)],
        H(
          T(
            `$180^\\circ$ necha radian?`,
            `Сколько радиан в $180^\\circ$?`,
            `How many radians is $180^\\circ$?`,
          ),
          S(`$1^\\circ = \\frac{\\pi}{180}$`),
          S(`$k = \\frac{${d}}{180}$`),
        ),
        `Rational(${d}, 180)`,
        fracPlain(p, q),
      )
    : num(
        T(
          `Burchak $\\frac{${p === 1 ? '' : p}\\pi}{${q}}$ radianga teng. U necha gradus?`,
          `Угол равен $\\frac{${p === 1 ? '' : p}\\pi}{${q}}$ радиан. Сколько это градусов?`,
          `The measure of angle $A$ is $\\frac{${p === 1 ? '' : p}\\pi}{${q}}$ radians. What is the measure, in degrees, of angle $A$?`,
        ),
        d,
        [S(`$\\pi = 180^\\circ$`), S(`$\\frac{${p}\\cdot 180^\\circ}{${q}} = ${d}^\\circ$`)],
        H(
          T(
            `$\\pi$ radian necha gradus?`,
            `Сколько градусов в $\\pi$ радиан?`,
            `How many degrees is $\\pi$ radians?`,
          ),
          S(`$\\pi = 180^\\circ$`),
          T(
            `$\\pi$ o'rniga $180^\\circ$ qo'ying.`,
            `Подставьте $180^\\circ$ вместо $\\pi$.`,
            `Replace $\\pi$ with $180^\\circ$.`,
          ),
        ),
        `Rational(${p}*180, ${q})`,
      );
}

function tangentRadius(r: Rng): Draft {
  const [a, b, c] = r.pick(TRIPLES);
  const k = r.int(1, 4);
  const [R, t] = r.int(0, 1) ? [a * k, b * k] : [b * k, a * k];
  const o = c * k;
  if (o > 90 || R / t > 2.6 || t / R > 2.6) return tangentRadius(r);
  const g = 3 / R;
  const O0: Pt = [0, 0];
  const Tn: Pt = [0, 3];
  const P: Pt = [t * g, 3];
  return withFig(
    num(
      ns(
        `$PT$ to'g'ri chiziq $O$ markazli aylanaga $T$ nuqtada urinadi. $PT = ${t}$ va $OP = ${o}$ bo'lsa, aylananing radiusi nechaga teng?`,
        `Прямая $PT$ касается окружности с центром $O$ в точке $T$. $PT = ${t}$, $OP = ${o}$. Чему равен радиус?`,
        `In the figure, $\\overline{PT}$ is tangent to the circle with center $O$ at point $T$. If $PT = ${t}$ and $OP = ${o}$, what is the radius of the circle?`,
      ),
      R,
      [
        T(
          `Urinma urinish nuqtasidagi radiusga perpendikulyar: $OT \\perp PT$.`,
          `Касательная перпендикулярна радиусу: $OT \\perp PT$.`,
          `A tangent is perpendicular to the radius at the point of tangency: $OT \\perp PT$.`,
        ),
        S(`$r^2 + ${t}^2 = ${o}^2 \\Rightarrow r = \\sqrt{${o * o - t * t}} = ${R}$`),
      ],
      H(
        T(
          `Urinma va radius qanday burchak hosil qiladi?`,
          `Какой угол между касательной и радиусом?`,
          `What angle do a tangent and the radius make?`,
        ),
        T(
          `$OTP$ — to'g'ri burchakli uchburchak, $OP$ — gipotenuza.`,
          `Треугольник $OTP$ прямоугольный, $OP$ — гипотенуза.`,
          `Triangle $OTP$ is a right triangle with hypotenuse $OP$.`,
        ),
        S(`$r^2 + ${t}^2 = ${o}^2$`),
      ),
      `sqrt(${o}**2 - ${t}**2)`,
    ),
    T(`Aylana va unga urinma`, `Окружность и касательная`, `Circle with a tangent segment`),
    [
      { t: 'circle', c: O0, r: 3 },
      seg(O0, Tn),
      seg(Tn, P),
      seg(O0, P),
      { t: 'right', v: Tn, a: O0, b: P },
      dot(O0),
      txt(O0, 'O', 'sw'),
      txt(Tn, 'T', 'n'),
      txt(P, 'P', 'ne'),
    ],
    280,
  );
}

function inscribedAngle(r: Rng): Draft {
  const x = r.int(25, 70);
  const c = 2 * x;
  const inv = r.int(0, 1) === 0;
  const O0: Pt = [0, 0];
  const A = at(O0, 3, 270 - x);
  const B = at(O0, 3, 270 + x);
  const C = at(O0, 3, 75);
  return withFig(
    num(
      ns(
        `$A$, $B$ va $C$ nuqtalar $O$ markazli aylanada yotadi. ${inv ? `$ACB$ burchak $${x}^\\circ$ bo'lsa, $AOB$ markaziy burchak` : `$AOB$ markaziy burchak $${c}^\\circ$ bo'lsa, $ACB$ burchak`} necha gradus?`,
        `Точки $A$, $B$ и $C$ лежат на окружности с центром $O$. ${inv ? `Угол $ACB$ равен $${x}^\\circ$. Сколько градусов в угле $AOB$?` : `Угол $AOB$ равен $${c}^\\circ$. Сколько градусов в угле $ACB$?`}`,
        `Points $A$, $B$, and $C$ lie on the circle with center $O$ shown. If the measure of angle ${inv ? `$ACB$ is $${x}^\\circ$` : `$AOB$ is $${c}^\\circ$`}, what is the measure, in degrees, of angle ${inv ? '$AOB$' : '$ACB$'}?`,
      ),
      inv ? c : x,
      [
        T(
          `Ikkala burchak bitta $AB$ yoyga tiraladi: ichki chizilgan burchak markaziy burchakning yarmi.`,
          `Оба угла опираются на дугу $AB$: вписанный угол равен половине центрального.`,
          `Both angles intercept arc $AB$: the inscribed angle is half the central angle.`,
        ),
        inv
          ? S(`$2\\cdot ${x}^\\circ = ${c}^\\circ$`)
          : S(`$\\frac{${c}^\\circ}{2} = ${x}^\\circ$`),
      ],
      H(
        T(
          `Burchaklarning uchlari qayerda: markazdami yoki aylanadami?`,
          `Где вершины углов: в центре или на окружности?`,
          `Where are the vertices: at the center or on the circle?`,
        ),
        T(
          `Ikkalasi ham bitta yoyga tiraladi.`,
          `Оба опираются на одну дугу.`,
          `Both intercept the same arc.`,
        ),
        T(
          `Ichki chizilgan burchak — markaziy burchakning yarmi.`,
          `Вписанный угол — половина центрального.`,
          `An inscribed angle is half the central angle.`,
        ),
      ),
      inv ? `2*${x}` : `Rational(${c}, 2)`,
    ),
    T(
      `Aylanadagi markaziy va ichki chizilgan burchaklar`,
      `Центральный и вписанный углы`,
      `Central angle and inscribed angle in a circle`,
    ),
    [
      { t: 'circle', c: O0, r: 3 },
      seg(O0, A),
      seg(O0, B),
      seg(C, A),
      seg(C, B),
      dot(O0),
      txt(O0, 'O', 'n'),
      txt(A, 'A', 'sw'),
      txt(B, 'B', 'se'),
      txt(C, 'C', 'n'),
      inv
        ? { t: 'angle', v: C, a: A, b: B, s: `${x}°` }
        : { t: 'angle', v: O0, a: A, b: B, s: `${c}°` },
    ],
    220,
  );
}

function diameterEnds(r: Rng): Draft {
  const h = r.int(-6, 6);
  const k = r.nz(-6, 6);
  const [a, b] = r.pick([
    [1, 2],
    [2, 3],
    [1, 3],
    [3, 4],
    [2, 1],
    [4, 1],
    [3, 2],
    [5, 2],
  ] as [number, number][]);
  if (h === 0) return diameterEnds(r);
  const R2 = a * a + b * b;
  const [p, q] = [
    [h - a, k - b],
    [h + a, k + b],
  ] as [Pt, Pt];
  return mc(
    T(
      `Aylana diametrining uchlari $(${p[0]}, ${p[1]})$ va $(${q[0]}, ${q[1]})$. Aylananing tenglamasi qaysi?`,
      `Концы диаметра окружности — $(${p[0]}, ${p[1]})$ и $(${q[0]}, ${q[1]})$. Каково уравнение окружности?`,
      `In the xy-plane, a circle has a diameter with endpoints $(${p[0]}, ${p[1]})$ and $(${q[0]}, ${q[1]})$. Which equation represents this circle?`,
    ),
    `$${circ(h, k, R2)}$`,
    [`$${circ(h, k, 4 * R2)}$`, `$${circ(-h, -k, R2)}$`, `$${circ(-h, -k, 4 * R2)}$`],
    [
      T(
        `Markaz — diametrning o'rtasi: $(${h}, ${k})$.`,
        `Центр — середина диаметра: $(${h}, ${k})$.`,
        `The center is the midpoint of the diameter: $(${h}, ${k})$.`,
      ),
      S(
        `$r^2 = (${q[0]} - ${h < 0 ? `(${h})` : h})^2 + (${q[1]} - ${k < 0 ? `(${k})` : k})^2 = ${R2}$`,
      ),
      S(`$${circ(h, k, R2)}$`),
    ],
    H(
      T(
        `Markaz diametrning qayerida joylashgan?`,
        `Где на диаметре находится центр?`,
        `Where on the diameter is the center?`,
      ),
      T(
        `Radius kvadrati — markazdan uchgacha masofaning kvadrati.`,
        `Квадрат радиуса — квадрат расстояния от центра до конца диаметра.`,
        `The radius squared is the squared distance from the center to an endpoint.`,
      ),
      T(
        `Diametr bilan radiusni adashtirmang.`,
        `Не перепутайте диаметр и радиус.`,
        `Do not confuse the diameter with the radius.`,
      ),
    ),
    `(Rational(${p[0]} - (${q[0]}), 2))**2 + (Rational(${p[1]} - (${q[1]}), 2))**2`,
    String(R2),
  );
}

function circleShift(r: Rng): Draft {
  const h = r.nz(-5, 5);
  const k = r.nz(-5, 5);
  const R2 = r.int(5, 60);
  const s = r.int(2, 7);
  const right = r.int(0, 1) === 0;
  const h2 = h + (right ? s : -s);
  if (h2 === 0 || h2 === -h) return circleShift(r);
  return mc(
    T(
      `$A$ aylana $${circ(h, k, R2)}$ tenglama bilan berilgan. $B$ aylana $A$ ni ${s} birlik ${right ? "o'ngga" : 'chapga'} siljitib hosil qilingan. $B$ aylananing tenglamasi qaysi?`,
      `Окружность $A$ задана уравнением $${circ(h, k, R2)}$. Окружность $B$ получена сдвигом $A$ на ${s} единиц ${right ? 'вправо' : 'влево'}. Каково уравнение $B$?`,
      `Circle $A$ is defined by $${circ(h, k, R2)}$ in the xy-plane. Circle $B$ is obtained by translating circle $A$ ${s} units to the ${right ? 'right' : 'left'}. Which equation defines circle $B$?`,
    ),
    `$${circ(h2, k, R2)}$`,
    [
      `$${circ(h - (right ? s : -s), k, R2)}$`,
      `$${circ(h, k + (right ? s : -s), R2)}$`,
      `$${circ(h2, k, R2 + s)}$`,
      `$${circ(h, k, R2 + s)}$`,
    ],
    [
      T(
        `Radius o'zgarmaydi, markaz $(${h}, ${k})$ dan $(${h2}, ${k})$ ga o'tadi.`,
        `Радиус не меняется, центр переходит из $(${h}, ${k})$ в $(${h2}, ${k})$.`,
        `The radius stays the same; the center moves from $(${h}, ${k})$ to $(${h2}, ${k})$.`,
      ),
      S(`$${circ(h2, k, R2)}$`),
    ],
    H(
      T(
        `Siljitishda faqat markaz o'zgaradi.`,
        `При сдвиге меняется только центр.`,
        `A translation changes only the center.`,
      ),
      T(
        `Markazning $x$ koordinatasini ${s} ga ${right ? 'oshiring' : 'kamaytiring'}.`,
        `${right ? 'Увеличьте' : 'Уменьшите'} $x$ центра на ${s}.`,
        `${right ? 'Increase' : 'Decrease'} the $x$-coordinate of the center by ${s}.`,
      ),
      T(
        `Tenglamada markaz ishorasi teskari yoziladi.`,
        `В уравнении координата центра пишется с обратным знаком.`,
        `In the equation, the coordinate of the center appears with the opposite sign.`,
      ),
    ),
    `${h} ${right ? '+' : '-'} ${s}`,
    String(h2),
  );
}

export const GEOMETRY_EXTRA: Record<string, Extra> = {
  'sat-geo-area-volume': {
    easy: [lShape, boxHeight],
    medium: [coneSphere, cylinderFill],
    hard: [circleInSquare, areaScale, prismSurface],
  },
  'sat-geo-lines-angles': {
    easy: [parallelAngles, exteriorAngle],
    medium: [isosceles, parallelAlgebra],
    hard: [parallelInTriangle, similarProof],
  },
  'sat-geo-right-trig': {
    easy: [missingLeg, ladder],
    medium: [trigSide, complementary],
    hard: [similarTrig, trigFromOne, specialTriangle],
  },
  'sat-geo-circles': {
    easy: [circleCenter, radians],
    medium: [sectorArea, inscribedAngle],
    hard: [completeSquare, tangentRadius, diameterEnds, circleShift],
  },
};
