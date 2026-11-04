/**
 * Milliy sertifikat practice bank: plane geometry and solid geometry.
 * Original exam-style generators; every answer is re-computed by SymPy (`verify`).
 */
import type { Localized } from '../schema';
import type { Draft, SkillDef } from '../gen/types';
import type { Rng } from '../gen/rng';
import { BANK, H, S, T, deg, kinds, mc, mcf, mcn, piOpt, sqOpt, type Hints3 } from './bank-kit';
import { cv } from '../gen/text';

const TRIPLE: [number, number, number][] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [6, 8, 10],
  [9, 12, 15],
  [20, 21, 29],
  [12, 16, 20],
];
const scaled = (r: Rng, maxC = 60): [number, number, number] => {
  for (;;) {
    const [a, b, c] = r.pick(TRIPLE);
    const k = r.int(1, 4);
    if (c * k <= maxC) return r.int(0, 1) ? [a * k, b * k, c * k] : [b * k, a * k, c * k];
  }
};
/** MC with k·π options, padded with further multiples of π when distractors coincide. */
function mcp(
  stem: Localized,
  correct: string,
  ds: string[],
  st: Localized[],
  h: Hints3,
  verify: string,
  target: string,
): Draft {
  const k = Number(/^\$(\d*)\\pi\$$/.exec(correct)?.[1] || 1);
  const pad = [2 * k, k + 1, 3 * k, k + 2, 4 * k].map(piOpt);
  return mc(stem, correct, [...ds, ...pad], st, h, verify, target);
}
const unit = (cm: boolean) => (cm ? T('sm', 'см', 'cm') : T('m', 'м', 'm'));
/** Simplified root k√n. */
const simpRoot = (N: number): [number, number] => {
  let k = 1;
  let n = N;
  for (let d = 2; d * d <= n; d++)
    while (n % (d * d) === 0) {
      n /= d * d;
      k *= d;
    }
  return [k, n];
};
const rootOpt = (N: number) => {
  const [k, n] = simpRoot(N);
  return sqOpt(k, n);
};

// ───────────────────────────── 5. Planimetry ─────────────────────────────

function triAngles(r: Rng): Draft {
  const iso = r.int(0, 1) === 0;
  if (iso) {
    const v = 2 * r.int(10, 80);
    const base = (180 - v) / 2;
    return mcn(
      T(
        `Teng yonli uchburchakning uchidagi burchagi $${deg(v)}$. Asosidagi burchagini toping.`,
        `Угол при вершине равнобедренного треугольника равен $${deg(v)}$. Найдите угол при основании.`,
        `The vertex angle of an isosceles triangle is $${deg(v)}$. Find a base angle.`,
      ),
      base,
      [180 - v, v / 2, 180 - 2 * v, 90 - v],
      [
        T(
          "Teng yonli uchburchakda asosdagi burchaklar teng, burchaklar yig'indisi $180^\\circ$.",
          'В равнобедренном треугольнике углы при основании равны, сумма углов $180^\\circ$.',
          'In an isosceles triangle the base angles are equal; the angles add to $180^\\circ$.',
        ),
        S(`$\\frac{180^\\circ - ${deg(v)}}{2} = ${deg(base)}$`),
      ],
      H(
        T("Burchaklar yig'indisi qancha?", 'Чему равна сумма углов?', 'What is the angle sum?'),
        T(
          'Asosdagi ikki burchak teng.',
          'Два угла при основании равны.',
          'The two base angles are equal.',
        ),
        S(`$2x + ${deg(v)} = 180^\\circ$`),
      ),
      `(180 - ${v})/S(2)`,
      { show: (x) => `$${deg(x)}$`, pos: true },
    );
  }
  const A = r.int(20, 90);
  const B = r.int(20, 160 - A);
  const ext = r.int(0, 1) === 0;
  const C = 180 - A - B;
  return mcn(
    ext
      ? T(
          `Uchburchakning ikki burchagi $${deg(A)}$ va $${deg(B)}$. Uchinchi burchakka qo'shni tashqi burchakni toping.`,
          `Два угла треугольника равны $${deg(A)}$ и $${deg(B)}$. Найдите внешний угол при третьей вершине.`,
          `Two angles of a triangle are $${deg(A)}$ and $${deg(B)}$. Find the exterior angle at the third vertex.`,
        )
      : T(
          `Uchburchakning ikki burchagi $${deg(A)}$ va $${deg(B)}$. Uchinchi burchagini toping.`,
          `Два угла треугольника равны $${deg(A)}$ и $${deg(B)}$. Найдите третий угол.`,
          `Two angles of a triangle are $${deg(A)}$ and $${deg(B)}$. Find the third angle.`,
        ),
    ext ? A + B : C,
    ext ? [C, 180 - A, 360 - A - B, A + B - 10] : [A + B, 180 - A, 90 - A, C + 10],
    [
      ext
        ? T(
            "Tashqi burchak unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng.",
            'Внешний угол равен сумме двух внутренних, не смежных с ним.',
            'An exterior angle equals the sum of the two non-adjacent interior angles.',
          )
        : T(
            "Uchburchak burchaklari yig'indisi $180^\\circ$.",
            'Сумма углов треугольника $180^\\circ$.',
            'The angles of a triangle add up to $180^\\circ$.',
          ),
      ext
        ? S(`$${deg(A)} + ${deg(B)} = ${deg(A + B)}$`)
        : S(`$180^\\circ - ${deg(A)} - ${deg(B)} = ${deg(C)}$`),
    ],
    H(
      T("Burchaklar yig'indisi teoremasi.", 'Теорема о сумме углов.', 'The angle sum theorem.'),
      ext
        ? T(
            "Tashqi va ichki burchak yig'indisi $180^\\circ$.",
            'Внешний и смежный внутренний в сумме $180^\\circ$.',
            'An exterior and its adjacent interior angle add to $180^\\circ$.',
          )
        : S(`$${deg(A)} + ${deg(B)} + x = 180^\\circ$`),
      S(ext ? `$${deg(A)} + ${deg(B)}$` : `$180^\\circ - ${deg(A + B)}$`),
    ),
    ext ? `${A} + ${B}` : `180 - ${A} - ${B}`,
    { show: (x) => `$${deg(x)}$`, pos: true },
  );
}

function pythLeg(r: Rng): Draft {
  const [a, b, c] = scaled(r);
  const cm = r.int(0, 1) === 0;
  const u = unit(cm);
  const askHyp = r.int(0, 2) === 0;
  if (askHyp)
    return mcn(
      T(
        `To'g'ri burchakli uchburchakning katetlari $${a}$ ${u.uz} va $${b}$ ${u.uz}. Gipotenuzasini toping.`,
        `Катеты прямоугольного треугольника равны $${a}$ ${u.ru} и $${b}$ ${u.ru}. Найдите гипотенузу.`,
        `The legs of a right triangle are $${a}$ ${u.en} and $${b}$ ${u.en}. Find the hypotenuse.`,
      ),
      c,
      [a + b, c + 1, Math.abs(b - a) + c, (a + b) / 2 + c / 2 + 1],
      [
        S(`$c = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a * a + b * b}} = ${c}$`),
        T(
          `Tekshiruv: gipotenuza eng uzun tomon va $c < ${a} + ${b}$.`,
          `Проверка: гипотенуза — наибольшая сторона и $c < ${a} + ${b}$.`,
          `Check: the hypotenuse is the longest side and $c < ${a} + ${b}$.`,
        ),
      ],
      H(
        T('Pifagor teoremasi.', 'Теорема Пифагора.', 'The Pythagorean theorem.'),
        S('$c^2 = a^2 + b^2$'),
        S(`$${a * a} + ${b * b} = ${c * c}$`),
      ),
      `sqrt(${a}**2 + ${b}**2)`,
      { pos: true },
    );
  return mcn(
    T(
      `To'g'ri burchakli uchburchakning gipotenuzasi $${c}$ ${u.uz}, bir kateti $${a}$ ${u.uz}. Ikkinchi katetini toping.`,
      `Гипотенуза прямоугольного треугольника равна $${c}$ ${u.ru}, один из катетов — $${a}$ ${u.ru}. Найдите второй катет.`,
      `The hypotenuse of a right triangle is $${c}$ ${u.en} and one leg is $${a}$ ${u.en}. Find the other leg.`,
    ),
    b,
    [c - a, c + a, b + 1, b - 1],
    [
      S(`$b = \\sqrt{${c}^2 - ${a}^2} = \\sqrt{${c * c} - ${a * a}} = \\sqrt{${b * b}} = ${b}$`),
      T(
        `Tuzoq: $${c} - ${a} = ${c - a}$ — tomonlar emas, ularning kvadratlari ayriladi.`,
        `Ловушка: $${c} - ${a} = ${c - a}$ — вычитаются квадраты сторон, а не стороны.`,
        `Trap: $${c} - ${a} = ${c - a}$ — subtract the squares, not the sides.`,
      ),
    ],
    H(S('$a^2 + b^2 = c^2$'), S(`$b^2 = ${c}^2 - ${a}^2$`), S(`$b^2 = ${b * b}$`)),
    `sqrt(${c}**2 - ${a}**2)`,
    { pos: true },
  );
}

function areas(r: Rng): Draft {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const a = r.int(3, 20);
    let b = r.int(4, 30);
    while (b === a) b = r.int(4, 30);
    let h = r.int(2, 15);
    if (((a + b) * h) % 2) h++;
    const Sx = ((a + b) * h) / 2;
    return mcn(
      T(
        `Trapetsiyaning asoslari $${a}$ va $${b}$, balandligi $${h}$. Uning yuzini toping.`,
        `Основания трапеции равны $${a}$ и $${b}$, высота $${h}$. Найдите её площадь.`,
        `A trapezoid has bases $${a}$ and $${b}$ and height $${h}$. Find its area.`,
      ),
      Sx,
      [(a + b) * h, a * b * h, ((a + b) * h) / 2 + h, (a * b) / 2],
      [
        S(`$S = \\frac{a + b}{2}\\cdot h$`),
        S(`$S = \\frac{${a} + ${b}}{2}\\cdot ${h} = ${(a + b) / 2}\\cdot ${h} = ${Sx}$`),
      ],
      H(
        T(
          "Trapetsiya yuzi — o'rta chiziq × balandlik.",
          'Площадь трапеции — средняя линия × высота.',
          'Trapezoid area = midline × height.',
        ),
        S(`$\\frac{${a} + ${b}}{2}$`),
        S(`$${(a + b) / 2}\\cdot ${h}$`),
      ),
      `(${a} + ${b})*${h}/S(2)`,
      { pos: true },
    );
  }
  if (kind === 1) {
    const d1 = 2 * r.int(2, 12);
    let d2 = r.int(3, 20);
    while (d2 === d1) d2 = r.int(3, 20);
    return mcn(
      T(
        `Rombning diagonallari $${d1}$ va $${d2}$. Rombning yuzini toping.`,
        `Диагонали ромба равны $${d1}$ и $${d2}$. Найдите площадь ромба.`,
        `The diagonals of a rhombus are $${d1}$ and $${d2}$. Find its area.`,
      ),
      (d1 * d2) / 2,
      [d1 * d2, d1 + d2, (d1 * d2) / 4, 2 * (d1 + d2)],
      [S('$S = \\frac{d_1d_2}{2}$'), S(`$S = \\frac{${d1}\\cdot ${d2}}{2} = ${(d1 * d2) / 2}$`)],
      H(
        T(
          "Rombning diagonallari o'zaro perpendikulyar.",
          'Диагонали ромба перпендикулярны.',
          'The diagonals of a rhombus are perpendicular.',
        ),
        S('$S = \\frac{d_1d_2}{2}$'),
        S(`$\\frac{${d1 * d2}}{2}$`),
      ),
      `${d1}*${d2}/S(2)`,
      { pos: true },
    );
  }
  const a = r.int(3, 20);
  const h = 2 * r.int(2, 10);
  return mcn(
    T(
      `Uchburchakning bir tomoni $${a}$, unga tushirilgan balandlik $${h}$. Uchburchak yuzini toping.`,
      `Сторона треугольника равна $${a}$, высота, проведённая к ней, — $${h}$. Найдите площадь треугольника.`,
      `A side of a triangle is $${a}$ and the height to it is $${h}$. Find the area of the triangle.`,
    ),
    (a * h) / 2,
    [a * h, a + h, (a * h) / 4, 2 * a * h],
    [S('$S = \\frac12 ah$'), S(`$S = \\frac12\\cdot ${a}\\cdot ${h} = ${(a * h) / 2}$`)],
    H(
      T(
        'Uchburchak yuzi formulasi.',
        'Формула площади треугольника.',
        'The triangle area formula.',
      ),
      T('Yarmini oling!', 'Не забудьте половину!', 'Remember the half!'),
      S(`$\\frac{${a * h}}{2}$`),
    ),
    `S(1)/2*${a}*${h}`,
    { pos: true },
  );
}

function circleArea(r: Rng): Draft {
  const R = r.int(2, 12);
  const kind = r.int(0, 2);
  if (kind === 2)
    return mcp(
      T(
        `Aylananing uzunligi $${cv(2 * R, '\\pi')}$. Doira yuzini toping.`,
        `Длина окружности равна $${cv(2 * R, '\\pi')}$. Найдите площадь круга.`,
        `The circumference of a circle is $${cv(2 * R, '\\pi')}$. Find the area of the disc.`,
      ),
      piOpt(R * R),
      [piOpt(4 * R * R), piOpt(2 * R), piOpt(2 * R * R)],
      [
        S(`$2\\pi R = ${cv(2 * R, '\\pi')} \\Rightarrow R = ${R}$`),
        S(`$S = \\pi R^2 = ${cv(R * R, '\\pi')}$`),
      ],
      H(
        T('Avval radiusni toping.', 'Сначала найдите радиус.', 'Find the radius first.'),
        S('$C = 2\\pi R$'),
        S('$S = \\pi R^2$'),
      ),
      `pi*(S(${2 * R})/2)**2`,
      `${R * R}*pi`,
    );
  const diam = kind === 1;
  return mcp(
    diam
      ? T(
          `Doiraning diametri $${2 * R}$. Uning yuzini toping.`,
          `Диаметр круга равен $${2 * R}$. Найдите его площадь.`,
          `A disc has diameter $${2 * R}$. Find its area.`,
        )
      : T(
          `Doiraning radiusi $${R}$. Aylana uzunligini toping.`,
          `Радиус окружности равен $${R}$. Найдите длину окружности.`,
          `A circle has radius $${R}$. Find its circumference.`,
        ),
    diam ? piOpt(R * R) : piOpt(2 * R),
    diam
      ? [piOpt(4 * R * R), piOpt(2 * R), piOpt(2 * R * R)]
      : [piOpt(R * R), piOpt(R), piOpt(4 * R)],
    diam
      ? [
          S(`$R = \\frac{${2 * R}}{2} = ${R}$`),
          S(`$S = \\pi R^2 = ${cv(R * R, '\\pi')}$`),
          T(
            `Tuzoq: diametrni kvadratga ko'tarish ($${cv(4 * R * R, '\\pi')}$).`,
            `Ловушка: возвести в квадрат диаметр ($${cv(4 * R * R, '\\pi')}$).`,
            `Trap: squaring the diameter ($${cv(4 * R * R, '\\pi')}$).`,
          ),
        ]
      : [S(`$C = 2\\pi R = 2\\pi\\cdot ${R} = ${cv(2 * R, '\\pi')}$`)],
    H(
      diam
        ? T(
            'Radius — diametrning yarmi.',
            'Радиус — половина диаметра.',
            'The radius is half the diameter.',
          )
        : S('$C = 2\\pi R$'),
      diam ? S('$S = \\pi R^2$') : S(`$2\\cdot ${R}$`),
      diam ? S(`$${R}^2\\pi$`) : S(`$${cv(2 * R, '\\pi')}$`),
    ),
    diam ? `pi*(S(${2 * R})/2)**2` : `2*pi*${R}`,
    diam ? `${R * R}*pi` : `${2 * R}*pi`,
  );
}

function inscribedAngle(r: Rng): Draft {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const c = 2 * r.int(15, 85);
    return mcn(
      T(
        `Aylanadagi markaziy burchak $${deg(c)}$. Shu yoyga tiralgan ichki chizilgan burchakni toping.`,
        `Центральный угол окружности равен $${deg(c)}$. Найдите вписанный угол, опирающийся на ту же дугу.`,
        `A central angle of a circle is $${deg(c)}$. Find the inscribed angle subtending the same arc.`,
      ),
      c / 2,
      // Mistakes: not halving (c), doubling instead (2c), the inscribed angle on the other arc
      // (180 − c/2), the supplement of the central angle (180 − c); only angles below 180°.
      [c, 180 - c / 2, 2 * c, 180 - c].filter((d) => d > 0 && d < 180),
      [
        T(
          'Ichki chizilgan burchak shu yoyga tiralgan markaziy burchakning yarmiga teng.',
          'Вписанный угол равен половине центрального, опирающегося на ту же дугу.',
          'An inscribed angle is half the central angle on the same arc.',
        ),
        S(`$\\frac{${deg(c)}}{2} = ${deg(c / 2)}$`),
      ],
      H(
        T(
          'Ikki burchak bir yoyga tiraladi.',
          'Оба угла опираются на одну дугу.',
          'Both angles subtend the same arc.',
        ),
        T('Qaysi biri katta?', 'Какой из них больше?', 'Which one is larger?'),
        S(`$\\frac{${c}}{2}$`),
      ),
      `S(${c})/2`,
      { show: (x) => `$${deg(x)}$`, pos: true },
    );
  }
  if (kind === 1) {
    const a = r.int(20, 80);
    return mcn(
      T(
        `$AB$ — aylana diametri, $C$ aylanadagi nuqta. $\\angle CAB = ${deg(a)}$ bo'lsa, $\\angle CBA$ ni toping.`,
        `$AB$ — диаметр окружности, $C$ — точка окружности. Если $\\angle CAB = ${deg(a)}$, найдите $\\angle CBA$.`,
        `$AB$ is a diameter and $C$ lies on the circle. If $\\angle CAB = ${deg(a)}$, find $\\angle CBA$.`,
      ),
      90 - a,
      // Mistakes (all still possible angles of a right triangle, i.e. below 90°): taking the
      // triangle as isosceles (a), using the central angle 2a, assuming a 45°–45° right triangle,
      // and subtracting a twice (90 − 2a).
      [a, 2 * a, 45, 90 - 2 * a].filter((d) => d > 0 && d < 90),
      [
        T(
          "Diametrga tiralgan ichki chizilgan burchak to'g'ri: $\\angle ACB = 90^\\circ$.",
          'Вписанный угол, опирающийся на диаметр, прямой: $\\angle ACB = 90^\\circ$.',
          'An inscribed angle on a diameter is right: $\\angle ACB = 90^\\circ$.',
        ),
        S(`$\\angle CBA = 180^\\circ - 90^\\circ - ${deg(a)} = ${deg(90 - a)}$`),
      ],
      H(
        T(
          'Diametrga tiralgan burchak nechaga teng?',
          'Чему равен угол, опирающийся на диаметр?',
          'What is the angle on a diameter?',
        ),
        S('$\\angle ACB = 90^\\circ$'),
        S(`$90^\\circ - ${deg(a)}$`),
      ),
      `180 - 90 - ${a}`,
      { show: (x) => `$${deg(x)}$`, pos: true },
    );
  }
  const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
  const ang = 180 - 360 / n;
  return mcn(
    T(
      `Muntazam ${n} burchakning ichki burchagini toping.`,
      `Найдите внутренний угол правильного ${n}-угольника.`,
      `Find an interior angle of a regular ${n}-gon.`,
    ),
    ang,
    [360 / n, (180 * n) / (n + 2), 180 - 180 / n, ang - 10],
    [
      S(`$\\frac{180^\\circ(n - 2)}{n} = \\frac{180^\\circ\\cdot ${n - 2}}{${n}} = ${deg(ang)}$`),
      T(
        `Yoki: tashqi burchak $\\frac{360^\\circ}{${n}} = ${deg(360 / n)}$, ichki $180^\\circ - ${deg(360 / n)}$.`,
        `Или: внешний угол $\\frac{360^\\circ}{${n}} = ${deg(360 / n)}$, внутренний $180^\\circ - ${deg(360 / n)}$.`,
        `Or: the exterior angle is $\\frac{360^\\circ}{${n}} = ${deg(360 / n)}$, interior $180^\\circ - ${deg(360 / n)}$.`,
      ),
    ],
    H(
      T(
        "Tashqi burchaklar yig'indisi $360^\\circ$.",
        'Сумма внешних углов $360^\\circ$.',
        'The exterior angles add to $360^\\circ$.',
      ),
      S(`$\\frac{360^\\circ}{${n}}$`),
      S(`$180^\\circ - ${deg(360 / n)}$`),
    ),
    `180*(${n} - 2)/S(${n})`,
    { show: (x) => `$${deg(x)}$`, pos: true },
  );
}

function rightTriangleParts(r: Rng): Draft {
  const k = r.pick([5, 10, 15]);
  const [a, b, c] = r.int(0, 1) ? [3 * k, 4 * k, 5 * k] : [4 * k, 3 * k, 5 * k];
  const kind = r.int(0, 2);
  const h = (a * b) / c;
  if (kind === 0)
    return mcn(
      T(
        `To'g'ri burchakli uchburchakning katetlari $${a}$ va $${b}$. Gipotenuzaga tushirilgan balandlikni toping.`,
        `Катеты прямоугольного треугольника равны $${a}$ и $${b}$. Найдите высоту, проведённую к гипотенузе.`,
        `The legs of a right triangle are $${a}$ and $${b}$. Find the height to the hypotenuse.`,
      ),
      h,
      [c / 2, (a + b) / 2, (a * b) / 2, h + k],
      [
        S(`$c = \\sqrt{${a * a} + ${b * b}} = ${c}$`),
        T(
          `Yuzni ikki usulda yozamiz: $\\frac12ab = \\frac12ch \\Rightarrow h = \\frac{ab}{c} = \\frac{${a}\\cdot ${b}}{${c}} = ${h}$.`,
          `Площадь двумя способами: $\\frac12ab = \\frac12ch \\Rightarrow h = \\frac{ab}{c} = \\frac{${a}\\cdot ${b}}{${c}} = ${h}$.`,
          `Area two ways: $\\frac12ab = \\frac12ch \\Rightarrow h = \\frac{ab}{c} = \\frac{${a}\\cdot ${b}}{${c}} = ${h}$.`,
        ),
      ],
      H(
        T(
          'Avval gipotenuzani toping.',
          'Сначала найдите гипотенузу.',
          'First find the hypotenuse.',
        ),
        T(
          'Yuzni ikki xil yozing.',
          'Запишите площадь двумя способами.',
          'Write the area in two ways.',
        ),
        S('$h = \\frac{ab}{c}$'),
      ),
      `${a}*${b}/sqrt(${a}**2 + ${b}**2)`,
      { pos: true },
    );
  if (kind === 1) {
    const pr = (a * a) / c;
    return mcn(
      T(
        `To'g'ri burchakli uchburchakning gipotenuzasi $${c}$, bir kateti $${a}$. Shu katetning gipotenuzadagi proyeksiyasini toping.`,
        `Гипотенуза прямоугольного треугольника равна $${c}$, катет — $${a}$. Найдите проекцию этого катета на гипотенузу.`,
        `A right triangle has hypotenuse $${c}$ and a leg $${a}$. Find the projection of that leg onto the hypotenuse.`,
      ),
      pr,
      [c - pr, (b * b) / c + 1, a / 2, h],
      [
        T(
          "Katet — gipotenuza va uning proyeksiyasi o'rta proporsionali: $a^2 = c\\cdot a_c$.",
          'Катет — среднее пропорциональное гипотенузы и его проекции: $a^2 = c\\cdot a_c$.',
          'A leg is the geometric mean of the hypotenuse and its projection: $a^2 = c\\cdot a_c$.',
        ),
        S(`$a_c = \\frac{${a}^2}{${c}} = \\frac{${a * a}}{${c}} = ${pr}$`),
      ],
      H(
        T(
          "O'rta proporsional munosabat.",
          'Среднее пропорциональное.',
          'The geometric-mean relation.',
        ),
        S('$a^2 = c\\cdot a_c$'),
        S(`$\\frac{${a * a}}{${c}}$`),
      ),
      `S(${a})**2/${c}`,
      { pos: true },
    );
  }
  return mcn(
    T(
      `To'g'ri burchakli uchburchakning katetlari $${a}$ va $${b}$. Unga tashqi chizilgan aylana radiusini toping.`,
      `Катеты прямоугольного треугольника равны $${a}$ и $${b}$. Найдите радиус описанной окружности.`,
      `The legs of a right triangle are $${a}$ and $${b}$. Find the radius of its circumscribed circle.`,
    ),
    c / 2,
    [c, (a + b - c) / 2, h, (a + b) / 2],
    [
      S(`$c = \\sqrt{${a * a} + ${b * b}} = ${c}$`),
      T(
        `To'g'ri burchakli uchburchakda tashqi aylana markazi gipotenuza o'rtasida: $R = \\frac{c}{2} = ${c / 2}$.`,
        `У прямоугольного треугольника центр описанной окружности — середина гипотенузы: $R = \\frac{c}{2} = ${c / 2}$.`,
        `In a right triangle the circumcentre is the midpoint of the hypotenuse: $R = \\frac{c}{2} = ${c / 2}$.`,
      ),
    ],
    H(
      T(
        'Gipotenuza tashqi aylananing diametri.',
        'Гипотенуза — диаметр описанной окружности.',
        'The hypotenuse is a diameter of the circumcircle.',
      ),
      S(`$c = ${c}$`),
      S('$R = \\frac{c}{2}$'),
    ),
    `sqrt(${a}**2 + ${b}**2)/2`,
    { pos: true },
  );
}

function similarArea(r: Rng): Draft {
  for (;;) {
    const m = r.int(1, 5);
    const n = r.int(2, 7);
    if (m === n || m * 2 === n * 1) continue;
    const S1 = m * m * r.int(1, 6);
    const S2 = (S1 * n * n) / (m * m);
    const linear = (S1 * n) / m;
    return mcn(
      T(
        `Ikki o'xshash uchburchak mos tomonlarining nisbati $${m} : ${n}$. Birinchi uchburchak yuzi $${S1}$. Ikkinchisining yuzini toping.`,
        `Сходственные стороны двух подобных треугольников относятся как $${m} : ${n}$. Площадь первого равна $${S1}$. Найдите площадь второго.`,
        `Corresponding sides of two similar triangles are in the ratio $${m} : ${n}$. The first has area $${S1}$. Find the area of the second.`,
      ),
      S2,
      [linear, (S1 * n * n * n) / (m * m * m), S1 + n - m, S2 / 2],
      [
        T(
          "O'xshash figuralar yuzlarining nisbati o'xshashlik koeffitsiyentining kvadratiga teng.",
          'Отношение площадей подобных фигур равно квадрату коэффициента подобия.',
          'The ratio of areas of similar figures is the square of the similarity ratio.',
        ),
        S(
          `$S_2 = ${S1}\\cdot\\left(\\frac{${n}}{${m}}\\right)^2 = ${S1}\\cdot\\frac{${n * n}}{${m * m}} = ${S2}$`,
        ),
        T(
          `Tuzoq: chiziqli nisbatni qo'llash ($${linear}$).`,
          `Ловушка: использовать линейное отношение ($${linear}$).`,
          `Trap: using the linear ratio ($${linear}$).`,
        ),
      ],
      H(
        T(
          "Yuzlar qanday nisbatda o'zgaradi?",
          'Как меняется отношение площадей?',
          'How does the area ratio change?',
        ),
        S('$\\frac{S_2}{S_1} = k^2$'),
        S(`$k = \\frac{${n}}{${m}}$`),
      ),
      `${S1}*(S(${n})/${m})**2`,
      { pos: true },
    );
  }
}

function areaSinAngle(r: Rng): Draft {
  const C = r.pick([30, 150, 60, 120, 45, 135, 90]);
  let a = r.int(2, 16);
  let b = r.int(2, 16);
  while ((a * b) % 4) {
    a = r.int(2, 16);
    b = r.int(2, 16);
  }
  const q = (a * b) / 4;
  const rt = C === 60 || C === 120 ? 3 : C === 45 || C === 135 ? 2 : 1;
  const coef = C === 90 ? 2 * q : q;
  return mc(
    T(
      `Uchburchakning ikki tomoni $${a}$ va $${b}$, ular orasidagi burchak $${deg(C)}$. Uchburchak yuzini toping.`,
      `Две стороны треугольника равны $${a}$ и $${b}$, угол между ними $${deg(C)}$. Найдите площадь треугольника.`,
      `Two sides of a triangle are $${a}$ and $${b}$ with an included angle of $${deg(C)}$. Find the area.`,
    ),
    sqOpt(coef, rt),
    rt === 1
      ? C === 90
        ? [sqOpt(4 * q, 1), sqOpt(q, 1), sqOpt(q, 3)]
        : [sqOpt(2 * q, 1), sqOpt(q, 3), sqOpt(4 * q, 1)]
      : [sqOpt(2 * q, rt), sqOpt(q, 1), sqOpt(2 * q, 1)],
    [
      S('$S = \\frac12 ab\\sin C$'),
      S(
        `$\\sin ${deg(C)} = ${C === 90 ? '1' : rt === 1 ? '\\frac12' : `\\frac{\\sqrt{${rt}}}{2}`}$`,
      ),
      S(
        `$S = \\frac12\\cdot ${a}\\cdot ${b}\\cdot\\sin ${deg(C)} = ${sqOpt(coef, rt).slice(1, -1)}$`,
      ),
    ],
    H(
      T(
        'Ikki tomon va ular orasidagi burchak orqali yuz formulasi.',
        'Формула площади через две стороны и угол между ними.',
        'The area formula via two sides and the included angle.',
      ),
      S(`$\\sin ${deg(C)} = \\sin ${deg(C > 90 ? 180 - C : C)}$`),
      S(`$\\frac12\\cdot ${a * b}\\cdot\\sin ${deg(C)}$`),
    ),
    `S(${a})*${b}*sin(pi*${C}/180)/2`,
    rt === 1 ? String(coef) : `${coef}*sqrt(${rt})`,
  );
}

function polygonSides(r: Rng): Draft {
  const n = r.int(5, 20);
  const askN = r.int(0, 1) === 0;
  const sum = 180 * (n - 2);
  if (askN)
    return mcn(
      T(
        `Qavariq ko'pburchak ichki burchaklarining yig'indisi $${deg(sum)}$. Uning nechta tomoni bor?`,
        `Сумма внутренних углов выпуклого многоугольника равна $${deg(sum)}$. Сколько у него сторон?`,
        `The interior angles of a convex polygon add up to $${deg(sum)}$. How many sides does it have?`,
      ),
      n,
      [n - 2, n + 2, n - 1, sum / 360],
      [S(`$180^\\circ(n - 2) = ${deg(sum)} \\Rightarrow n - 2 = ${n - 2} \\Rightarrow n = ${n}$`)],
      H(
        S('$180^\\circ(n - 2)$'),
        S(`$n - 2 = \\frac{${sum}}{180}$`),
        T("Ikkini qo'shing.", 'Прибавьте 2.', 'Add 2.'),
      ),
      `solve(Eq(180*(x - 2), ${sum}), x)[0]`,
      { pos: true },
    );
  const d = (n * (n - 3)) / 2;
  return mcn(
    T(
      `Qavariq ${n} burchakning nechta diagonali bor?`,
      `Сколько диагоналей у выпуклого ${n}-угольника?`,
      `How many diagonals does a convex ${n}-gon have?`,
    ),
    d,
    [n * (n - 3), (n * (n - 1)) / 2, n - 3, d + n],
    [
      T(
        `Har bir uchdan $n - 3 = ${n - 3}$ ta diagonal chiqadi; har biri ikki marta sanaladi.`,
        `Из каждой вершины выходит $n - 3 = ${n - 3}$ диагоналей; каждая посчитана дважды.`,
        `Each vertex sends $n - 3 = ${n - 3}$ diagonals; each one is counted twice.`,
      ),
      S(`$\\frac{n(n - 3)}{2} = \\frac{${n}\\cdot ${n - 3}}{2} = ${d}$`),
    ],
    H(
      T(
        'Bitta uchdan nechta diagonal chiqadi?',
        'Сколько диагоналей выходит из одной вершины?',
        'How many diagonals leave one vertex?',
      ),
      T(
        'Ikki marta sanalganini hisobga oling.',
        'Учтите двойной счёт.',
        'Account for double counting.',
      ),
      S('$\\frac{n(n - 3)}{2}$'),
    ),
    `${n}*(${n} - 3)/S(2)`,
    { pos: true },
  );
}

function chordTangent(r: Rng): Draft {
  const [a, b, c] = scaled(r, 50);
  const chord = r.int(0, 1) === 0;
  if (chord)
    return mcn(
      T(
        `Radiusi $${c}$ bo'lgan aylanada markazdan $${a}$ masofada vatar o'tkazilgan. Vatar uzunligini toping.`,
        `В окружности радиуса $${c}$ проведена хорда на расстоянии $${a}$ от центра. Найдите длину хорды.`,
        `In a circle of radius $${c}$ a chord is drawn at distance $${a}$ from the centre. Find the chord length.`,
      ),
      2 * b,
      [b, 2 * (c - a), c + a, 2 * c],
      [
        T(
          "Markazdan vatarga perpendikulyar uni teng ikkiga bo'ladi.",
          'Перпендикуляр из центра делит хорду пополам.',
          'The perpendicular from the centre bisects the chord.',
        ),
        S(`$\\frac{l}{2} = \\sqrt{${c}^2 - ${a}^2} = ${b} \\Rightarrow l = ${2 * b}$`),
        T(
          `Tuzoq: yarim vatarni ($${b}$) javob deb olish.`,
          `Ловушка: принять за ответ половину хорды ($${b}$).`,
          `Trap: answering with half the chord ($${b}$).`,
        ),
      ],
      H(
        T(
          "Radius, masofa va yarim vatar to'g'ri burchakli uchburchak hosil qiladi.",
          'Радиус, расстояние и половина хорды образуют прямоугольный треугольник.',
          'Radius, distance and half-chord form a right triangle.',
        ),
        S(`$\\sqrt{${c * c} - ${a * a}}$`),
        T("Ikkiga ko'paytiring.", 'Умножьте на 2.', 'Multiply by 2.'),
      ),
      `2*sqrt(${c}**2 - ${a}**2)`,
      { pos: true },
    );
  return mcn(
    T(
      `Radiusi $${a}$ bo'lgan aylana markazidan $${c}$ masofadagi nuqtadan aylanaga urinma o'tkazilgan. Urinma kesmasining uzunligini toping.`,
      `Из точки на расстоянии $${c}$ от центра окружности радиуса $${a}$ проведена касательная. Найдите длину отрезка касательной.`,
      `From a point at distance $${c}$ from the centre of a circle of radius $${a}$ a tangent is drawn. Find the length of the tangent segment.`,
    ),
    b,
    [c - a, c + a, 2 * b, b + 1],
    [
      T(
        "Urinish nuqtasiga o'tkazilgan radius urinmaga perpendikulyar.",
        'Радиус в точку касания перпендикулярен касательной.',
        'The radius to the point of tangency is perpendicular to the tangent.',
      ),
      S(`$t = \\sqrt{${c}^2 - ${a}^2} = \\sqrt{${c * c - a * a}} = ${b}$`),
    ],
    H(
      T("To'g'ri burchak qayerda?", 'Где прямой угол?', 'Where is the right angle?'),
      S('$t^2 + r^2 = d^2$'),
      S(`$\\sqrt{${c * c} - ${a * a}}$`),
    ),
    `sqrt(${c}**2 - ${a}**2)`,
    { pos: true },
  );
}

function rhombus(r: Rng): Draft {
  const [p, q, s] = scaled(r, 40);
  const d1 = 2 * p;
  const d2 = 2 * q;
  const area = (d1 * d2) / 2;
  return mcn(
    T(
      `Rombning tomoni $${s}$, bir diagonali $${d1}$. Romb yuzini toping.`,
      `Сторона ромба равна $${s}$, одна из диагоналей — $${d1}$. Найдите площадь ромба.`,
      `A rhombus has side $${s}$ and one diagonal $${d1}$. Find its area.`,
    ),
    area,
    [d1 * s, d1 * d2, area / 2, s * s],
    [
      T(
        "Diagonallar kesishib, to'g'ri burchak ostida teng ikkiga bo'linadi: yarim diagonallar va tomon — to'g'ri burchakli uchburchak.",
        'Диагонали пересекаются под прямым углом и делятся пополам: половины диагоналей и сторона — прямоугольный треугольник.',
        'The diagonals bisect each other at right angles: half-diagonals and a side form a right triangle.',
      ),
      S(`$\\frac{d_2}{2} = \\sqrt{${s}^2 - ${p}^2} = ${q} \\Rightarrow d_2 = ${d2}$`),
      S(`$S = \\frac{${d1}\\cdot ${d2}}{2} = ${area}$`),
    ],
    H(
      T('Ikkinchi diagonalni toping.', 'Найдите вторую диагональ.', 'Find the other diagonal.'),
      S(`$\\left(\\frac{d_2}{2}\\right)^2 = ${s}^2 - ${p}^2$`),
      S('$S = \\frac{d_1d_2}{2}$'),
    ),
    `${d1}*2*sqrt(${s}**2 - (S(${d1})/2)**2)/2`,
    { pos: true },
  );
}

function isoTrapezoid(r: Rng): Draft {
  const [x, h, c] = scaled(r, 40);
  const a = r.int(2, 15);
  const b = a + 2 * x;
  const area = ((a + b) / 2) * h;
  return mcn(
    T(
      `Teng yonli trapetsiyaning asoslari $${a}$ va $${b}$, yon tomoni $${c}$. Trapetsiya yuzini toping.`,
      `Основания равнобедренной трапеции равны $${a}$ и $${b}$, боковая сторона — $${c}$. Найдите площадь трапеции.`,
      `An isosceles trapezoid has bases $${a}$ and $${b}$ and legs $${c}$. Find its area.`,
    ),
    area,
    [((a + b) / 2) * c, (a + b) * h, ((a + b) / 2) * x, area + h],
    [
      T(
        `Kichik asos uchlaridan balandliklar tushiramiz: katta asosdan har tomonda $\\frac{${b} - ${a}}{2} = ${x}$ qoladi.`,
        `Опустим высоты из концов меньшего основания: с каждой стороны отсекается $\\frac{${b} - ${a}}{2} = ${x}$.`,
        `Drop heights from the ends of the shorter base: each side cuts off $\\frac{${b} - ${a}}{2} = ${x}$.`,
      ),
      S(`$h = \\sqrt{${c}^2 - ${x}^2} = ${h}$`),
      S(`$S = \\frac{${a} + ${b}}{2}\\cdot ${h} = ${area}$`),
      T(
        `Tuzoq: yon tomonni balandlik deb olish ($${((a + b) / 2) * c}$).`,
        `Ловушка: принять боковую сторону за высоту ($${((a + b) / 2) * c}$).`,
        `Trap: taking the leg as the height ($${((a + b) / 2) * c}$).`,
      ),
    ],
    H(
      T(
        'Balandlikni toping — u yon tomonga teng emas.',
        'Найдите высоту — она не равна боковой стороне.',
        'Find the height — it is not the leg.',
      ),
      S(`$\\frac{${b} - ${a}}{2} = ${x}$`),
      S(`$h = \\sqrt{${c * c} - ${x * x}}$`),
    ),
    `(${a} + ${b})/S(2)*sqrt(${c}**2 - (S(${b} - ${a})/2)**2)`,
    { pos: true },
  );
}

const HERON: [number, number, number, number][] = [
  [13, 14, 15, 84],
  [5, 5, 6, 12],
  [5, 5, 8, 12],
  [10, 13, 13, 60],
  [9, 10, 17, 36],
  [7, 15, 20, 42],
  [13, 20, 21, 126],
  [11, 13, 20, 66],
  [10, 17, 21, 84],
  [8, 15, 17, 60],
  [15, 15, 18, 108],
  [17, 17, 16, 120],
];
function heron(r: Rng): Draft {
  const [a, b, c, ar] = r.pick(HERON);
  const k = r.int(1, 2);
  const [A, B, Cc, Ar] = [a * k, b * k, c * k, ar * k * k];
  const p = (A + B + Cc) / 2;
  const askR = r.int(0, 2) === 0 && Number.isInteger(Ar / p);
  if (askR) {
    const rr = Ar / p;
    return mcn(
      T(
        `Uchburchak tomonlari $${A}$, $${B}$ va $${Cc}$. Unga ichki chizilgan aylana radiusini toping.`,
        `Стороны треугольника равны $${A}$, $${B}$ и $${Cc}$. Найдите радиус вписанной окружности.`,
        `A triangle has sides $${A}$, $${B}$ and $${Cc}$. Find the radius of its inscribed circle.`,
      ),
      rr,
      [(2 * Ar) / p, Ar / (2 * p), Ar / (A + B + Cc) + 1, rr + 1],
      [
        S(`$p = \\frac{${A} + ${B} + ${Cc}}{2} = ${p}$`),
        S(`$S = \\sqrt{${p}\\cdot ${p - A}\\cdot ${p - B}\\cdot ${p - Cc}} = ${Ar}$`),
        S(`$r = \\frac{S}{p} = \\frac{${Ar}}{${p}} = ${rr}$`),
      ],
      H(
        T(
          'Geron formulasi bilan yuzni toping.',
          'Найдите площадь по формуле Герона.',
          "Find the area with Heron's formula.",
        ),
        S('$S = \\sqrt{p(p - a)(p - b)(p - c)}$'),
        S('$r = \\frac{S}{p}$'),
      ),
      `sqrt(S(${p})*(${p} - ${A})*(${p} - ${B})*(${p} - ${Cc}))/${p}`,
      { pos: true },
    );
  }
  return mcn(
    T(
      `Uchburchak tomonlari $${A}$, $${B}$ va $${Cc}$. Uning yuzini toping.`,
      `Стороны треугольника равны $${A}$, $${B}$ и $${Cc}$. Найдите его площадь.`,
      `A triangle has sides $${A}$, $${B}$ and $${Cc}$. Find its area.`,
    ),
    Ar,
    [2 * Ar, Ar / 2, (A * B) / 2, Ar + p],
    [
      S(`$p = \\frac{${A} + ${B} + ${Cc}}{2} = ${p}$`),
      S(
        `$S = \\sqrt{p(p - a)(p - b)(p - c)} = \\sqrt{${p}\\cdot ${p - A}\\cdot ${p - B}\\cdot ${p - Cc}} = \\sqrt{${Ar * Ar}} = ${Ar}$`,
      ),
    ],
    H(
      T(
        'Uchala tomon berilgan — Geron formulasi.',
        'Даны три стороны — формула Герона.',
        "All three sides are given — use Heron's formula.",
      ),
      S(`$p = ${p}$`),
      S(`$\\sqrt{${p}\\cdot ${p - A}\\cdot ${p - B}\\cdot ${p - Cc}}$`),
    ),
    `sqrt(S(${p})*(${p} - ${A})*(${p} - ${B})*(${p} - ${Cc}))`,
    { pos: true },
  );
}

const COSLAW: [number, number, number, 60 | 120][] = [
  [3, 8, 7, 60],
  [5, 8, 7, 60],
  [3, 5, 7, 120],
  [7, 8, 13, 120],
  [5, 21, 19, 60],
  [8, 15, 13, 60],
  [7, 15, 13, 60],
  [16, 5, 19, 120],
  [6, 10, 14, 120],
  [5, 16, 19, 120],
  [3, 8, 7, 60],
  [8, 5, 7, 60],
];
function cosLaw(r: Rng): Draft {
  const [a, b, c, C] = r.pick(COSLAW);
  const k = r.int(1, 2);
  const [A, B] = [a * k, b * k];
  const cc = c * k;
  const other = C === 60 ? A * A + B * B + A * B : A * A + B * B - A * B;
  return mc(
    T(
      `Uchburchakning ikki tomoni $${A}$ va $${B}$, ular orasidagi burchak $${deg(C)}$. Uchinchi tomonini toping.`,
      `Две стороны треугольника равны $${A}$ и $${B}$, угол между ними $${deg(C)}$. Найдите третью сторону.`,
      `Two sides of a triangle are $${A}$ and $${B}$ with an included angle of $${deg(C)}$. Find the third side.`,
    ),
    `$${cc}$`,
    [rootOpt(other), rootOpt(A * A + B * B), `$${A + B}$`, `$${cc + 1}$`],
    [
      S(`$c^2 = a^2 + b^2 - 2ab\\cos C$`),
      S(
        `$c^2 = ${A * A} + ${B * B} - 2\\cdot ${A}\\cdot ${B}\\cdot\\left(${C === 60 ? '\\frac12' : '-\\frac12'}\\right) = ${cc * cc}$`,
      ),
      S(`$c = ${cc}$`),
      T(
        `Tuzoq: $\\cos ${deg(C)}$ ishorasini adashtirish $${rootOpt(other).slice(1, -1)}$ ni beradi.`,
        `Ловушка: ошибка в знаке $\\cos ${deg(C)}$ даёт $${rootOpt(other).slice(1, -1)}$.`,
        `Trap: a sign slip in $\\cos ${deg(C)}$ gives $${rootOpt(other).slice(1, -1)}$.`,
      ),
    ],
    H(
      T('Kosinuslar teoremasi.', 'Теорема косинусов.', 'The law of cosines.'),
      S(`$\\cos ${deg(C)} = ${C === 60 ? '\\frac12' : '-\\frac12'}$`),
      S(`$c^2 = ${cc * cc}$`),
    ),
    `sqrt(${A}**2 + ${B}**2 - 2*${A}*${B}*cos(pi*${C}/180))`,
    String(cc),
  );
}

function areaParts(r: Rng): Draft {
  for (;;) {
    const m = r.int(1, 4);
    const n = r.int(1, 4);
    const p = r.int(1, 4);
    const q = r.int(1, 4);
    const den = (m + n) * (p + q);
    const Sx = den * r.int(1, 4);
    const ans = (Sx * m * p) / den;
    if (m === n && p === q) continue;
    return mcn(
      T(
        `$ABC$ uchburchak yuzi $${Sx}$. $AB$ tomonda $M$ nuqta $AM : MB = ${m} : ${n}$, $AC$ tomonda $N$ nuqta $AN : NC = ${p} : ${q}$ nisbatda olingan. $AMN$ uchburchak yuzini toping.`,
        `Площадь треугольника $ABC$ равна $${Sx}$. На стороне $AB$ взята точка $M$, $AM : MB = ${m} : ${n}$, на стороне $AC$ — точка $N$, $AN : NC = ${p} : ${q}$. Найдите площадь треугольника $AMN$.`,
        `Triangle $ABC$ has area $${Sx}$. Point $M$ on $AB$ has $AM : MB = ${m} : ${n}$ and point $N$ on $AC$ has $AN : NC = ${p} : ${q}$. Find the area of triangle $AMN$.`,
      ),
      ans,
      [(Sx * m) / (m + n), (Sx * p) / (p + q), (Sx * m * p) / (n * q), Sx - ans],
      [
        T(
          "Umumiy burchakli uchburchaklar yuzlarining nisbati shu burchakni tashkil etuvchi tomonlar ko'paytmalari nisbatiga teng.",
          'Площади треугольников с общим углом относятся как произведения сторон, заключающих этот угол.',
          'Triangles sharing an angle have areas in the ratio of the products of the sides forming it.',
        ),
        S(
          `$\\frac{S_{AMN}}{S_{ABC}} = \\frac{AM}{AB}\\cdot\\frac{AN}{AC} = \\frac{${m}}{${m + n}}\\cdot\\frac{${p}}{${p + q}}$`,
        ),
        S(`$S_{AMN} = ${Sx}\\cdot\\frac{${m * p}}{${den}} = ${ans}$`),
      ],
      H(
        S('$S = \\frac12\\cdot AM\\cdot AN\\cdot\\sin A$'),
        S(`$\\frac{AM}{AB} = \\frac{${m}}{${m + n}}$`),
        S(`$\\frac{AN}{AC} = \\frac{${p}}{${p + q}}$`),
      ),
      `${Sx}*S(${m})/(${m} + ${n})*S(${p})/(${p} + ${q})`,
      { pos: true },
    );
  }
}

const msPlanimetry: SkillDef = {
  id: 'ms-planimetry',
  title: T(
    "Planimetriya: uchburchak, to'rtburchak, aylana",
    'Планиметрия: треугольники, четырёхугольники, окружность',
    'Plane geometry: triangles, quadrilaterals, circles',
  ),
  theory: T(
    "Uchburchak: burchaklar yig'indisi $180^\\circ$, tashqi burchak qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng. Yuz: $S = \\frac12 ah = \\frac12 ab\\sin C = \\sqrt{p(p - a)(p - b)(p - c)}$, $r = \\frac{S}{p}$. To'g'ri burchakli uchburchak: $c^2 = a^2 + b^2$; $h = \\frac{ab}{c}$; $a^2 = c\\cdot a_c$; tashqi aylana radiusi $R = \\frac{c}{2}$. Kosinuslar teoremasi: $c^2 = a^2 + b^2 - 2ab\\cos C$. O'xshashlik: koeffitsiyent $k$ bo'lsa, perimetrlar $k$, yuzlar $k^2$ marta. To'rtburchaklar: trapetsiya $S = \\frac{a + b}{2}h$, romb $S = \\frac{d_1d_2}{2}$ (diagonallar perpendikulyar va teng ikkiga bo'linadi). Ko'pburchak: ichki burchaklar yig'indisi $180^\\circ(n - 2)$, diagonallar soni $\\frac{n(n - 3)}{2}$. Aylana: $C = 2\\pi R$, $S = \\pi R^2$; ichki chizilgan burchak markaziy burchakning yarmi; diametrga tiralgan burchak $90^\\circ$; vatarga markazdan tushirilgan perpendikulyar uni teng ikkiga bo'ladi; urinma urinish nuqtasidagi radiusga perpendikulyar. Misol: tomoni 10, diagonali 12 bo'lgan romb: yarim diagonallar 6 va 8, $S = \\frac{12\\cdot 16}{2} = 96$. Tipik xatolar: diametrni radius deb olish, yuz nisbatida $k$ ni kvadratga ko'tarmaslik, yon tomonni balandlik deb olish.",
    'Треугольник: сумма углов $180^\\circ$, внешний угол равен сумме двух внутренних, не смежных с ним. Площадь: $S = \\frac12 ah = \\frac12 ab\\sin C = \\sqrt{p(p - a)(p - b)(p - c)}$, $r = \\frac{S}{p}$. Прямоугольный треугольник: $c^2 = a^2 + b^2$; $h = \\frac{ab}{c}$; $a^2 = c\\cdot a_c$; радиус описанной окружности $R = \\frac{c}{2}$. Теорема косинусов: $c^2 = a^2 + b^2 - 2ab\\cos C$. Подобие с коэффициентом $k$: периметры в $k$, площади в $k^2$ раз. Четырёхугольники: трапеция $S = \\frac{a + b}{2}h$, ромб $S = \\frac{d_1d_2}{2}$ (диагонали перпендикулярны и делятся пополам). Многоугольник: сумма внутренних углов $180^\\circ(n - 2)$, число диагоналей $\\frac{n(n - 3)}{2}$. Окружность: $C = 2\\pi R$, $S = \\pi R^2$; вписанный угол равен половине центрального; угол, опирающийся на диаметр, — $90^\\circ$; перпендикуляр из центра делит хорду пополам; касательная перпендикулярна радиусу в точке касания. Пример: ромб со стороной 10 и диагональю 12: половины диагоналей 6 и 8, $S = \\frac{12\\cdot 16}{2} = 96$. Типичные ошибки: диаметр вместо радиуса, не возвести $k$ в квадрат для площадей, принять боковую сторону за высоту.',
    'Triangle: the angles add to $180^\\circ$; an exterior angle equals the sum of the two non-adjacent interior angles. Area: $S = \\frac12 ah = \\frac12 ab\\sin C = \\sqrt{p(p - a)(p - b)(p - c)}$, $r = \\frac{S}{p}$. Right triangle: $c^2 = a^2 + b^2$; $h = \\frac{ab}{c}$; $a^2 = c\\cdot a_c$; circumradius $R = \\frac{c}{2}$. Law of cosines: $c^2 = a^2 + b^2 - 2ab\\cos C$. Similarity with ratio $k$: perimeters scale by $k$, areas by $k^2$. Quadrilaterals: trapezoid $S = \\frac{a + b}{2}h$, rhombus $S = \\frac{d_1d_2}{2}$ (diagonals perpendicular and bisect each other). Polygon: interior angle sum $180^\\circ(n - 2)$, number of diagonals $\\frac{n(n - 3)}{2}$. Circle: $C = 2\\pi R$, $S = \\pi R^2$; an inscribed angle is half the central angle; an angle on a diameter is $90^\\circ$; the perpendicular from the centre bisects a chord; a tangent is perpendicular to the radius at the point of contact. Example: a rhombus with side 10 and diagonal 12: half-diagonals 6 and 8, $S = \\frac{12\\cdot 16}{2} = 96$. Typical mistakes: using the diameter as the radius, not squaring $k$ for areas, taking the leg as the height.',
  ),
  perLevel: BANK,
  templates: {
    easy: kinds(triAngles, pythLeg, areas, circleArea, inscribedAngle),
    medium: kinds(rightTriangleParts, similarArea, areaSinAngle, polygonSides, chordTangent),
    hard: kinds(rhombus, isoTrapezoid, heron, cosLaw, areaParts),
  },
};

// ───────────────────────────── 6. Stereometry ─────────────────────────────

function cube(r: Rng): Draft {
  const a = r.int(2, 12);
  const kind = r.int(0, 2);
  if (kind === 0)
    return mcn(
      T(
        `Kubning qirrasi $${a}$. Kubning to'la sirti yuzini toping.`,
        `Ребро куба равно $${a}$. Найдите площадь полной поверхности куба.`,
        `The edge of a cube is $${a}$. Find its total surface area.`,
      ),
      6 * a * a,
      [4 * a * a, a ** 3, 12 * a, 8 * a * a],
      [
        T(
          `Kubning $6$ ta yog'i bor, har biri yuzi $${a}^2 = ${a * a}$ bo'lgan kvadrat.`,
          `У куба $6$ граней, каждая — квадрат площади $${a}^2 = ${a * a}$.`,
          `A cube has $6$ faces, each a square of area $${a}^2 = ${a * a}$.`,
        ),
        S(`$S = 6a^2 = 6\\cdot ${a * a} = ${6 * a * a}$`),
      ],
      H(
        T(
          "Kubning nechta yog'i bor?",
          'Сколько граней у куба?',
          'How many faces does a cube have?',
        ),
        S('$S = 6a^2$'),
        S(`$6\\cdot ${a}^2$`),
      ),
      `6*${a}**2`,
      { pos: true },
    );
  if (kind === 1) {
    const V = a ** 3;
    return mcn(
      T(
        `Kubning hajmi $${V}$. Uning to'la sirti yuzini toping.`,
        `Объём куба равен $${V}$. Найдите площадь его полной поверхности.`,
        `A cube has volume $${V}$. Find its total surface area.`,
      ),
      6 * a * a,
      [a * a, 4 * a * a, 6 * a, V / 6],
      [S(`$a = \\sqrt[3]{${V}} = ${a}$`), S(`$S = 6a^2 = ${6 * a * a}$`)],
      H(
        T('Avval qirrani toping.', 'Сначала найдите ребро.', 'Find the edge first.'),
        S(`$a^3 = ${V}$`),
        S('$S = 6a^2$'),
      ),
      `6*(S(${V})**(S(1)/3))**2`,
      { pos: true },
    );
  }
  return mc(
    T(
      `Kubning qirrasi $${a}$. Kubning diagonalini toping.`,
      `Ребро куба равно $${a}$. Найдите диагональ куба.`,
      `The edge of a cube is $${a}$. Find the space diagonal of the cube.`,
    ),
    sqOpt(a, 3),
    [sqOpt(a, 2), sqOpt(3 * a, 1), sqOpt(2 * a, 1)],
    [
      S(`$d^2 = a^2 + a^2 + a^2 = 3a^2 \\Rightarrow d = a\\sqrt3 = ${cv(a, '\\sqrt')}3$`),
      T(
        `$${cv(a, '\\sqrt')}2$ — yog' diagonali, kub diagonali emas.`,
        `$${cv(a, '\\sqrt')}2$ — диагональ грани, а не куба.`,
        `$${cv(a, '\\sqrt')}2$ is a face diagonal, not the space diagonal.`,
      ),
    ],
    H(
      T(
        "Uch o'lchov bo'yicha Pifagor teoremasi.",
        'Теорема Пифагора в трёх измерениях.',
        'Pythagoras in three dimensions.',
      ),
      S('$d^2 = a^2 + b^2 + c^2$'),
      S(`$d = ${cv(a, '\\sqrt')}3$`),
    ),
    `sqrt(3*${a}**2)`,
    `${a}*sqrt(3)`,
  );
}

const BOX: [number, number, number, number][] = [
  [2, 3, 6, 7],
  [1, 4, 8, 9],
  [2, 6, 9, 11],
  [4, 4, 7, 9],
  [3, 4, 12, 13],
  [2, 10, 11, 15],
  [6, 6, 7, 11],
  [1, 2, 2, 3],
  [4, 8, 8, 12],
  [2, 5, 14, 15],
  [6, 9, 18, 21],
];
function box(r: Rng): Draft {
  const [a, b, c, d] = r.pick(BOX);
  const k = r.int(1, 2);
  const [A, B, Cc, D] = [a * k, b * k, c * k, d * k];
  const askV = r.int(0, 1) === 0;
  if (askV)
    return mcn(
      T(
        `To'g'ri burchakli parallelepipedning o'lchamlari $${A}$, $${B}$ va $${Cc}$. Uning hajmini toping.`,
        `Измерения прямоугольного параллелепипеда равны $${A}$, $${B}$ и $${Cc}$. Найдите его объём.`,
        `A rectangular box measures $${A}$, $${B}$ and $${Cc}$. Find its volume.`,
      ),
      A * B * Cc,
      [2 * (A * B + B * Cc + A * Cc), A + B + Cc, (A * B * Cc) / 2, A * B + Cc],
      [S(`$V = abc = ${A}\\cdot ${B}\\cdot ${Cc} = ${A * B * Cc}$`)],
      H(
        T(
          "Hajm — uch o'lchov ko'paytmasi.",
          'Объём — произведение трёх измерений.',
          'Volume is the product of the three dimensions.',
        ),
        S('$V = abc$'),
        S(`$${A}\\cdot ${B}\\cdot ${Cc}$`),
      ),
      `${A}*${B}*${Cc}`,
      { pos: true },
    );
  return mcn(
    T(
      `To'g'ri burchakli parallelepipedning o'lchamlari $${A}$, $${B}$ va $${Cc}$. Uning diagonalini toping.`,
      `Измерения прямоугольного параллелепипеда равны $${A}$, $${B}$ и $${Cc}$. Найдите его диагональ.`,
      `A rectangular box measures $${A}$, $${B}$ and $${Cc}$. Find its space diagonal.`,
    ),
    D,
    [A + B + Cc, D + 1, A + Cc, D - 1],
    [S(`$d = \\sqrt{${A}^2 + ${B}^2 + ${Cc}^2} = \\sqrt{${A * A + B * B + Cc * Cc}} = ${D}$`)],
    H(
      S('$d^2 = a^2 + b^2 + c^2$'),
      S(`$${A * A} + ${B * B} + ${Cc * Cc}$`),
      S(`$\\sqrt{${D * D}}$`),
    ),
    `sqrt(${A}**2 + ${B}**2 + ${Cc}**2)`,
    { pos: true },
  );
}

function cylinder(r: Rng): Draft {
  const R = r.int(1, 8);
  const h = r.int(2, 12);
  const lateral = r.int(0, 1) === 0;
  if (lateral)
    return mcp(
      T(
        `Silindr asosining radiusi $${R}$, balandligi $${h}$. Yon sirti yuzini toping.`,
        `Радиус основания цилиндра $${R}$, высота $${h}$. Найдите площадь боковой поверхности.`,
        `A cylinder has base radius $${R}$ and height $${h}$. Find its lateral surface area.`,
      ),
      piOpt(2 * R * h),
      [piOpt(R * h), piOpt(R * R * h), piOpt(2 * R * h + 2 * R * R)],
      [
        T(
          `$S_{\\text{yon}} = 2\\pi Rh = 2\\pi\\cdot ${R}\\cdot ${h} = ${cv(2 * R * h, '\\pi')}$`,
          `$S_{\\text{бок}} = 2\\pi Rh = 2\\pi\\cdot ${R}\\cdot ${h} = ${cv(2 * R * h, '\\pi')}$`,
          `$S_{\\text{lat}} = 2\\pi Rh = 2\\pi\\cdot ${R}\\cdot ${h} = ${cv(2 * R * h, '\\pi')}$`,
        ),
      ],
      H(
        T(
          "Yon sirt yoyilmasi — to'g'ri to'rtburchak.",
          'Развёртка боковой поверхности — прямоугольник.',
          'The lateral surface unrolls into a rectangle.',
        ),
        T(
          'Uning tomonlari: $2\\pi R$ va $h$.',
          'Его стороны: $2\\pi R$ и $h$.',
          'Its sides are $2\\pi R$ and $h$.',
        ),
        S(`$2\\pi\\cdot ${R}\\cdot ${h}$`),
      ),
      `2*pi*${R}*${h}`,
      `${2 * R * h}*pi`,
    );
  return mcp(
    T(
      `Silindr asosining radiusi $${R}$, balandligi $${h}$. Silindr hajmini toping.`,
      `Радиус основания цилиндра $${R}$, высота $${h}$. Найдите объём цилиндра.`,
      `A cylinder has base radius $${R}$ and height $${h}$. Find its volume.`,
    ),
    piOpt(R * R * h),
    [piOpt(2 * R * h), piOpt(R * h), piOpt(4 * R * R * h)],
    [S(`$V = \\pi R^2h = \\pi\\cdot ${R * R}\\cdot ${h} = ${cv(R * R * h, '\\pi')}$`)],
    H(
      T(
        'Hajm = asos yuzi × balandlik.',
        'Объём = площадь основания × высота.',
        'Volume = base area × height.',
      ),
      S(`$\\pi R^2 = ${cv(R * R, '\\pi')}$`),
      S(`$${cv(R * R, '\\pi')}\\cdot ${h}$`),
    ),
    `pi*${R}**2*${h}`,
    `${R * R * h}*pi`,
  );
}

function cone(r: Rng): Draft {
  let R = r.int(1, 9);
  let h = r.int(2, 12);
  while ((R * R * h) % 3) {
    R = r.int(1, 9);
    h = r.int(2, 12);
  }
  const V = (R * R * h) / 3;
  return mcp(
    T(
      `Konus asosining radiusi $${R}$, balandligi $${h}$. Konus hajmini toping.`,
      `Радиус основания конуса $${R}$, высота $${h}$. Найдите объём конуса.`,
      `A cone has base radius $${R}$ and height $${h}$. Find its volume.`,
    ),
    piOpt(V),
    [piOpt(R * R * h), piOpt(2 * V), piOpt(R * h)],
    [
      S(`$V = \\frac13\\pi R^2h = \\frac13\\pi\\cdot ${R * R}\\cdot ${h} = ${cv(V, '\\pi')}$`),
      T(
        `Tuzoq: $\\frac13$ ni unutish ($${cv(R * R * h, '\\pi')}$ — silindr hajmi).`,
        `Ловушка: забыть $\\frac13$ ($${cv(R * R * h, '\\pi')}$ — объём цилиндра).`,
        `Trap: forgetting the $\\frac13$ ($${cv(R * R * h, '\\pi')}$ is the cylinder volume).`,
      ),
    ],
    H(
      T(
        'Konus hajmi xuddi shunday silindrning uchdan biri.',
        'Объём конуса — треть объёма такого же цилиндра.',
        'A cone holds one third of the matching cylinder.',
      ),
      S('$V = \\frac13\\pi R^2h$'),
      S(`$\\frac{${R * R}\\cdot ${h}}{3}\\pi$`),
    ),
    `pi*${R}**2*${h}/S(3)`,
    `${V}*pi`,
  );
}

function sphere(r: Rng): Draft {
  const vol = r.int(0, 1) === 0;
  if (vol) {
    const R = 3 * r.int(1, 3);
    const V = (4 * R ** 3) / 3;
    return mcp(
      T(
        `Sharning radiusi $${R}$. Shar hajmini toping.`,
        `Радиус шара равен $${R}$. Найдите объём шара.`,
        `A ball has radius $${R}$. Find its volume.`,
      ),
      piOpt(V),
      [piOpt(4 * R * R), piOpt(R ** 3), piOpt(V * 2)],
      [S(`$V = \\frac43\\pi R^3 = \\frac43\\pi\\cdot ${R ** 3} = ${cv(V, '\\pi')}$`)],
      H(
        S('$V = \\frac43\\pi R^3$'),
        S(`$${R}^3 = ${R ** 3}$`),
        S(`$\\frac{4\\cdot ${R ** 3}}{3}\\pi$`),
      ),
      `S(4)/3*pi*${R}**3`,
      `${V}*pi`,
    );
  }
  const R = r.int(1, 10);
  return mcp(
    T(
      `Sharning radiusi $${R}$. Shar (sfera) sirtining yuzini toping.`,
      `Радиус шара равен $${R}$. Найдите площадь поверхности сферы.`,
      `A sphere has radius $${R}$. Find its surface area.`,
    ),
    piOpt(4 * R * R),
    [piOpt(R * R), piOpt(2 * R * R), piOpt(8 * R * R)],
    [S(`$S = 4\\pi R^2 = 4\\pi\\cdot ${R * R} = ${cv(4 * R * R, '\\pi')}$`)],
    H(
      T(
        "Sfera yuzi to'rtta katta doira yuziga teng.",
        'Площадь сферы равна четырём площадям большого круга.',
        'A sphere has the area of four great circles.',
      ),
      S('$S = 4\\pi R^2$'),
      S(`$4\\cdot ${cv(R * R, '\\pi')}$`),
    ),
    `4*pi*${R}**2`,
    `${4 * R * R}*pi`,
  );
}

function coneSlant(r: Rng): Draft {
  const [R, h, l] = scaled(r, 30);
  const kind = r.int(0, 2);
  if (kind === 0)
    return mcp(
      T(
        `Konusning yasovchisi $${l}$, asosining radiusi $${R}$. Konus yon sirtining yuzini toping.`,
        `Образующая конуса равна $${l}$, радиус основания — $${R}$. Найдите площадь боковой поверхности конуса.`,
        `A cone has slant height $${l}$ and base radius $${R}$. Find its lateral surface area.`,
      ),
      piOpt(R * l),
      [piOpt(R * h), piOpt(2 * R * l), piOpt(R * l + R * R)],
      [S(`$S = \\pi Rl = \\pi\\cdot ${R}\\cdot ${l} = ${cv(R * l, '\\pi')}$`)],
      H(
        S('$S_{yon} = \\pi Rl$'),
        T(
          'Bu yerda $l$ — yasovchi, balandlik emas.',
          'Здесь $l$ — образующая, а не высота.',
          'Here $l$ is the slant height, not the height.',
        ),
        S(`$\\pi\\cdot ${R}\\cdot ${l}$`),
      ),
      `pi*${R}*${l}`,
      `${R * l}*pi`,
    );
  if (kind === 1)
    return mcp(
      T(
        `Konusning yasovchisi $${l}$, asosining radiusi $${R}$. Konusning to'la sirti yuzini toping.`,
        `Образующая конуса равна $${l}$, радиус основания — $${R}$. Найдите площадь полной поверхности конуса.`,
        `A cone has slant height $${l}$ and base radius $${R}$. Find its total surface area.`,
      ),
      piOpt(R * (R + l)),
      [piOpt(R * l), piOpt(R * (R + h)), piOpt(2 * R * (R + l))],
      [S(`$S = \\pi R(R + l) = \\pi\\cdot ${R}\\cdot(${R} + ${l}) = ${cv(R * (R + l), '\\pi')}$`)],
      H(
        T(
          "To'la sirt = yon sirt + asos.",
          'Полная поверхность = боковая + основание.',
          'Total surface = lateral + base.',
        ),
        S(`$\\pi Rl + \\pi R^2$`),
        S(`$${cv(R * l, '\\pi')} + ${cv(R * R, '\\pi')}$`),
      ),
      `pi*${R}*${l} + pi*${R}**2`,
      `${R * (R + l)}*pi`,
    );
  const V = (R * R * h) / 3;
  return mcn(
    T(
      `Konusning yasovchisi $${l}$, asosining radiusi $${R}$. Konus hajmining $\\pi$ ga nisbatini toping.`,
      `Образующая конуса равна $${l}$, радиус основания — $${R}$. Найдите объём конуса, делённый на $\\pi$.`,
      `A cone has slant height $${l}$ and base radius $${R}$. Find its volume divided by $\\pi$.`,
    ),
    V,
    [R * R * h, (R * R * l) / 3, (R * h) / 3, 2 * V],
    [
      S(`$h = \\sqrt{${l}^2 - ${R}^2} = ${h}$`),
      S(`$\\frac{V}{\\pi} = \\frac13 R^2h = \\frac{${R * R}\\cdot ${h}}{3} = ${V}$`),
      T(
        `Tuzoq: yasovchini balandlik deb olish ($\\frac{${R * R}\\cdot ${l}}{3}$).`,
        `Ловушка: принять образующую за высоту ($\\frac{${R * R}\\cdot ${l}}{3}$).`,
        `Trap: using the slant height as the height ($\\frac{${R * R}\\cdot ${l}}{3}$).`,
      ),
    ],
    H(
      T('Avval balandlikni toping.', 'Сначала найдите высоту.', 'Find the height first.'),
      S('$h^2 + R^2 = l^2$'),
      S('$V = \\frac13\\pi R^2h$'),
    ),
    `S(${R})**2*sqrt(${l}**2 - ${R}**2)/3`,
    { pos: true },
  );
}

function pyramid(r: Rng): Draft {
  const [x, h, ap] = scaled(r, 30);
  const a = 2 * x;
  const askV = r.int(0, 1) === 0;
  if (askV)
    return mcn(
      T(
        `Muntazam to'rtburchakli piramida asosining tomoni $${a}$, balandligi $${h}$. Piramida hajmini toping.`,
        `Сторона основания правильной четырёхугольной пирамиды $${a}$, высота $${h}$. Найдите объём пирамиды.`,
        `A regular square pyramid has base side $${a}$ and height $${h}$. Find its volume.`,
      ),
      (a * a * h) / 3,
      [a * a * h, (a * a * h) / 2, (a * h) / 3, (4 * a * h) / 3],
      [S(`$V = \\frac13 a^2h = \\frac13\\cdot ${a * a}\\cdot ${h} = ${(a * a * h) / 3}$`)],
      H(
        T(
          '$V = \\frac13 S_{\\text{asos}}h$',
          '$V = \\frac13 S_{\\text{осн}}h$',
          '$V = \\frac13 S_{\\text{base}}h$',
        ),
        S(`$S = ${a}^2 = ${a * a}$`),
        S(`$\\frac{${a * a}\\cdot ${h}}{3}$`),
      ),
      `S(1)/3*${a}**2*${h}`,
      { pos: true },
    );
  return mcn(
    T(
      `Muntazam to'rtburchakli piramida asosining tomoni $${a}$, balandligi $${h}$. Yon sirtining yuzini toping.`,
      `Сторона основания правильной четырёхугольной пирамиды $${a}$, высота $${h}$. Найдите площадь боковой поверхности.`,
      `A regular square pyramid has base side $${a}$ and height $${h}$. Find its lateral surface area.`,
    ),
    2 * a * ap,
    [2 * a * h, 4 * a * ap, a * ap, 2 * a * ap + a * a],
    [
      T(
        `Apofema: asos markazidan tomon o'rtasigacha $\\frac{${a}}{2} = ${x}$, demak $l = \\sqrt{${h}^2 + ${x}^2} = ${ap}$.`,
        `Апофема: от центра основания до середины стороны $\\frac{${a}}{2} = ${x}$, значит $l = \\sqrt{${h}^2 + ${x}^2} = ${ap}$.`,
        `Apothem: from the base centre to the side midpoint is $\\frac{${a}}{2} = ${x}$, so $l = \\sqrt{${h}^2 + ${x}^2} = ${ap}$.`,
      ),
      S(`$S = 4\\cdot\\frac12\\cdot ${a}\\cdot ${ap} = ${2 * a * ap}$`),
    ],
    H(
      T(
        "Yon yoqlar — to'rtta teng uchburchak.",
        'Боковые грани — четыре равных треугольника.',
        'The lateral faces are four equal triangles.',
      ),
      T(
        'Uchburchak balandligi — apofema, uni Pifagor bilan toping.',
        'Высота грани — апофема, найдите её по Пифагору.',
        'The face height is the apothem — use Pythagoras.',
      ),
      S(`$l = \\sqrt{${h * h} + ${x * x}}$`),
    ),
    `4*S(1)/2*${a}*sqrt(${h}**2 + (S(${a})/2)**2)`,
    { pos: true },
  );
}

function scaling(r: Rng): Draft {
  const k = r.int(2, 5);
  const shape = r.int(0, 2);
  if (shape === 0)
    return mcn(
      T(
        `Shar radiusi $${k}$ marta oshirilsa, uning hajmi necha marta oshadi?`,
        `Во сколько раз увеличится объём шара, если его радиус увеличить в $${k}$ раз?`,
        `If the radius of a ball is multiplied by $${k}$, how many times larger does its volume become?`,
      ),
      k ** 3,
      [k, k * k, 3 * k, k ** 3 / 3],
      [
        S(
          `$\\frac{V_2}{V_1} = \\frac{\\frac43\\pi(${k}R)^3}{\\frac43\\pi R^3} = ${k}^3 = ${k ** 3}$`,
        ),
      ],
      H(
        T(
          'Hajm uzunlikning kubiga proporsional.',
          'Объём пропорционален кубу линейного размера.',
          'Volume is proportional to the cube of length.',
        ),
        S('$V = \\frac43\\pi R^3$'),
        S(`$${k}^3$`),
      ),
      `(S(${k}))**3`,
      { pos: true },
    );
  const m = r.int(2, 4);
  const sd = r.int(0, 1) === 0;
  const ans: [number, number] = sd ? [k * k, m] : [k, m * m];
  const fig = shape === 1 ? T('silindr', 'цилиндра', 'cylinder') : T('konus', 'конуса', 'cone');
  return mcf(
    sd
      ? T(
          `${fig.uz.charAt(0).toUpperCase() + fig.uz.slice(1)} asosining radiusi $${k}$ marta oshirilib, balandligi $${m}$ marta kamaytirildi. Hajmi necha marta o'zgaradi (yangi hajm : eski hajm)?`,
          `Радиус основания ${fig.ru} увеличили в $${k}$ раз, а высоту уменьшили в $${m}$ раз. Найдите отношение нового объёма к старому.`,
          `The base radius of a ${fig.en} is multiplied by $${k}$ and its height divided by $${m}$. Find the ratio new volume : old volume.`,
        )
      : T(
          `${fig.uz.charAt(0).toUpperCase() + fig.uz.slice(1)} balandligi $${k}$ marta oshirilib, asosining radiusi $${m}$ marta kamaytirildi. Hajmi necha marta o'zgaradi (yangi hajm : eski hajm)?`,
          `Высоту ${fig.ru} увеличили в $${k}$ раз, а радиус основания уменьшили в $${m}$ раз. Найдите отношение нового объёма к старому.`,
          `The height of a ${fig.en} is multiplied by $${k}$ and its base radius divided by $${m}$. Find the ratio new volume : old volume.`,
        ),
    ans,
    sd
      ? [
          [k, m],
          [k * k, m * m],
          [k, m * m],
        ]
      : [
          [k, m],
          [k * k, m],
          [k * k, m * m],
        ],
    [
      T(
        `Hajm $V \\sim R^2h$: radius kvadratda, balandlik birinchi darajada qatnashadi.`,
        `Объём $V \\sim R^2h$: радиус входит в квадрате, высота — в первой степени.`,
        `Volume $V \\sim R^2h$: the radius enters squared, the height to the first power.`,
      ),
      sd
        ? S(`$\\frac{V_2}{V_1} = \\frac{${k}^2}{${m}} = \\frac{${k * k}}{${m}}$`)
        : S(`$\\frac{V_2}{V_1} = \\frac{${k}}{${m}^2} = \\frac{${k}}{${m * m}}$`),
    ],
    H(
      S(shape === 1 ? '$V = \\pi R^2h$' : '$V = \\frac13\\pi R^2h$'),
      T(
        "Radius necha marta o'zgarsa, asos yuzi uning kvadrati marta o'zgaradi.",
        'Площадь основания меняется в квадрат раз от изменения радиуса.',
        'The base area changes by the square of the radius factor.',
      ),
      S(sd ? `$\\frac{${k}^2}{${m}}$` : `$\\frac{${k}}{${m}^2}$`),
    ),
    sd ? `(S(${k}))**2/${m}` : `S(${k})/${m}**2`,
  );
}

function axialSquare(r: Rng): Draft {
  const R = r.int(1, 7);
  const Sq = 4 * R * R;
  return mcp(
    T(
      `Silindrning o'q kesimi yuzi $${Sq}$ bo'lgan kvadrat. Silindr hajmini toping.`,
      `Осевое сечение цилиндра — квадрат площадью $${Sq}$. Найдите объём цилиндра.`,
      `The axial section of a cylinder is a square of area $${Sq}$. Find the volume of the cylinder.`,
    ),
    piOpt(2 * R ** 3),
    [piOpt(R ** 3), piOpt(4 * R ** 3), piOpt(Sq * R)],
    [
      T(
        `O'q kesim — tomonlari $2R$ va $h$ bo'lgan to'g'ri to'rtburchak; kvadrat bo'lsa $h = 2R$.`,
        `Осевое сечение — прямоугольник со сторонами $2R$ и $h$; если это квадрат, то $h = 2R$.`,
        `The axial section is a rectangle with sides $2R$ and $h$; a square means $h = 2R$.`,
      ),
      S(`$(2R)^2 = ${Sq} \\Rightarrow 2R = ${2 * R},\\ R = ${R},\\ h = ${2 * R}$`),
      S(`$V = \\pi R^2h = \\pi\\cdot ${R * R}\\cdot ${2 * R} = ${cv(2 * R ** 3, '\\pi')}$`),
    ],
    H(
      T(
        "O'q kesimning tomonlari nimaga teng?",
        'Чему равны стороны осевого сечения?',
        'What are the sides of the axial section?',
      ),
      S('$2R = h$'),
      S(`$R = ${R}$`),
    ),
    `pi*${R}**2*sqrt(${Sq})`,
    `${2 * R ** 3}*pi`,
  );
}

function prismTri(r: Rng): Draft {
  const [a, b, c] = scaled(r, 26);
  const h = r.int(2, 12);
  const askV = r.int(0, 1) === 0;
  if (askV)
    return mcn(
      T(
        `To'g'ri prizmaning asosi katetlari $${a}$ va $${b}$ bo'lgan to'g'ri burchakli uchburchak, balandligi $${h}$. Prizma hajmini toping.`,
        `Основание прямой призмы — прямоугольный треугольник с катетами $${a}$ и $${b}$, высота призмы $${h}$. Найдите объём призмы.`,
        `A right prism has a right-triangle base with legs $${a}$ and $${b}$ and height $${h}$. Find its volume.`,
      ),
      (a * b * h) / 2,
      [a * b * h, (a * b * h) / 3, (a + b + c) * h, (a * b) / 2 + h],
      [
        T(
          `$S_{\\text{asos}} = \\frac12\\cdot ${a}\\cdot ${b} = ${(a * b) / 2}$`,
          `$S_{\\text{осн}} = \\frac12\\cdot ${a}\\cdot ${b} = ${(a * b) / 2}$`,
          `$S_{\\text{base}} = \\frac12\\cdot ${a}\\cdot ${b} = ${(a * b) / 2}$`,
        ),
        S(`$V = ${(a * b) / 2}\\cdot ${h} = ${(a * b * h) / 2}$`),
      ],
      H(
        T(
          'Prizma hajmi = asos yuzi × balandlik.',
          'Объём призмы = площадь основания × высота.',
          'Prism volume = base area × height.',
        ),
        S(`$\\frac12\\cdot ${a}\\cdot ${b}$`),
        S(`$${(a * b) / 2}\\cdot ${h}$`),
      ),
      `S(${a})*${b}/2*${h}`,
      { pos: true },
    );
  return mcn(
    T(
      `To'g'ri prizmaning asosi katetlari $${a}$ va $${b}$ bo'lgan to'g'ri burchakli uchburchak, balandligi $${h}$. Prizma yon sirti yuzini toping.`,
      `Основание прямой призмы — прямоугольный треугольник с катетами $${a}$ и $${b}$, высота $${h}$. Найдите площадь боковой поверхности призмы.`,
      `A right prism has a right-triangle base with legs $${a}$ and $${b}$ and height $${h}$. Find its lateral surface area.`,
    ),
    (a + b + c) * h,
    [(a + b) * h, (a * b * h) / 2, (a + b + c) * h + a * b, 3 * c * h],
    [
      S(`$c = \\sqrt{${a * a} + ${b * b}} = ${c}$`),
      T(
        `$S_{\\text{yon}} = Ph = (${a} + ${b} + ${c})\\cdot ${h} = ${(a + b + c) * h}$`,
        `$S_{\\text{бок}} = Ph = (${a} + ${b} + ${c})\\cdot ${h} = ${(a + b + c) * h}$`,
        `$S_{\\text{lat}} = Ph = (${a} + ${b} + ${c})\\cdot ${h} = ${(a + b + c) * h}$`,
      ),
    ],
    H(
      T(
        'Yon sirt = asos perimetri × balandlik.',
        'Боковая поверхность = периметр основания × высота.',
        'Lateral area = base perimeter × height.',
      ),
      T('Gipotenuzani toping.', 'Найдите гипотенузу.', 'Find the hypotenuse.'),
      S(`$P = ${a} + ${b} + ${c}$`),
    ),
    `(${a} + ${b} + sqrt(${a}**2 + ${b}**2))*${h}`,
    { pos: true },
  );
}

function inscribedSolid(r: Rng): Draft {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const a = 6 * r.int(1, 2);
    const V = a ** 3 / 6;
    return mcp(
      T(
        `Qirrasi $${a}$ bo'lgan kubga shar ichki chizilgan. Shar hajmini toping.`,
        `В куб с ребром $${a}$ вписан шар. Найдите объём шара.`,
        `A ball is inscribed in a cube with edge $${a}$. Find the volume of the ball.`,
      ),
      piOpt(V),
      [piOpt(8 * V), piOpt(4 * V), piOpt(a * a)],
      [
        S(`$R = \\frac{a}{2} = ${a / 2}$`),
        S(`$V = \\frac43\\pi R^3 = \\frac43\\pi\\cdot ${(a / 2) ** 3} = ${cv(V, '\\pi')}$`),
        T(
          `Tuzoq: $R = a = ${a}$ deb olish ($${cv(8 * V, '\\pi')}$).`,
          `Ловушка: взять $R = a = ${a}$ ($${cv(8 * V, '\\pi')}$).`,
          `Trap: taking $R = a = ${a}$ ($${cv(8 * V, '\\pi')}$).`,
        ),
      ],
      H(
        T(
          'Ichki chizilgan shar kubning yoqlariga urinadi.',
          'Вписанный шар касается граней куба.',
          'The inscribed ball touches the faces of the cube.',
        ),
        S('$2R = a$'),
        S('$V = \\frac43\\pi R^3$'),
      ),
      `S(4)/3*pi*(S(${a})/2)**3`,
      `${V}*pi`,
    );
  }
  if (kind === 1) {
    const a = 2 * r.int(1, 5);
    const V = a ** 3 / 4;
    return mcp(
      T(
        `Qirrasi $${a}$ bo'lgan kubga silindr ichki chizilgan (asoslari kubning qarama-qarshi yoqlarida). Silindr hajmini toping.`,
        `В куб с ребром $${a}$ вписан цилиндр (основания лежат на противоположных гранях). Найдите объём цилиндра.`,
        `A cylinder is inscribed in a cube with edge $${a}$ (its bases lie on opposite faces). Find the cylinder's volume.`,
      ),
      piOpt(V),
      [piOpt(a ** 3), piOpt(V * 2), piOpt(V * 3)],
      [
        S(`$R = \\frac{a}{2} = ${a / 2},\\ h = a = ${a}$`),
        S(`$V = \\pi R^2h = \\pi\\cdot ${(a / 2) ** 2}\\cdot ${a} = ${cv(V, '\\pi')}$`),
      ],
      H(
        T(
          "Silindr asosi kub yog'iga ichki chizilgan doira.",
          'Основание цилиндра — круг, вписанный в грань куба.',
          'The base of the cylinder is the disc inscribed in a face.',
        ),
        S(`$R = ${a / 2}$, $h = ${a}$`),
        S('$V = \\pi R^2h$'),
      ),
      `pi*(S(${a})/2)**2*${a}`,
      `${V}*pi`,
    );
  }
  const R = r.int(1, 5);
  const h = 2 * R;
  // cylinder circumscribed about a ball: V_cyl : V_ball = 3 : 2
  const Vb = (4 * R ** 3) / 3;
  const Vc = 2 * R ** 3;
  return mcf(
    T(
      `Radiusi $${R}$ bo'lgan shar silindrga ichki chizilgan (silindrning asoslari va yon sirtiga urinadi). Silindr hajmining shar hajmiga nisbatini toping.`,
      `Шар радиуса $${R}$ вписан в цилиндр (касается оснований и боковой поверхности). Найдите отношение объёма цилиндра к объёму шара.`,
      `A ball of radius $${R}$ is inscribed in a cylinder (touching both bases and the side). Find the ratio of the cylinder's volume to the ball's volume.`,
    ),
    [3, 2],
    [
      [2, 3],
      [4, 3],
      [2, 1],
    ],
    [
      S(`$R = ${R},\\ h = 2R = ${h}$`),
      S(
        `$V_{c} = \\pi R^2\\cdot 2R = ${cv(Vc, '\\pi')},\\quad V_{s} = \\frac43\\pi R^3 = ${cv(frac2(Vb), '\\pi')}$`,
      ),
      S(`$\\frac{${cv(Vc, '\\pi')}}{${cv(frac2(Vb), '\\pi')}} = \\frac32$`),
    ],
    H(
      T(
        'Silindr balandligi shar diametriga teng.',
        'Высота цилиндра равна диаметру шара.',
        'The height of the cylinder equals the diameter of the ball.',
      ),
      S('$V_c = 2\\pi R^3$'),
      S('$V_s = \\frac43\\pi R^3$'),
    ),
    `(pi*${R}**2*${h})/(S(4)/3*pi*${R}**3)`,
  );
}
const frac2 = (v: number) => (Number.isInteger(v) ? String(v) : `\\frac{${Math.round(v * 3)}}{3}`);

function pyramidEdge(r: Rng): Draft {
  // square pyramid, base side a = 2m, lateral edge b: h² = b² − 2m²
  const cands: [number, number, number][] = [];
  for (let m = 1; m <= 8; m++)
    for (let b = m + 1; b <= 20; b++) {
      const h2 = b * b - 2 * m * m;
      const h = Math.round(Math.sqrt(h2));
      if (h > 0 && h * h === h2 && (4 * m * m * h) % 3 === 0) cands.push([m, b, h]);
    }
  const [m, b, h] = r.pick(cands);
  const a = 2 * m;
  const V = (a * a * h) / 3;
  return mcn(
    T(
      `Muntazam to'rtburchakli piramida asosining tomoni $${a}$, yon qirrasi $${b}$. Piramida hajmini toping.`,
      `Сторона основания правильной четырёхугольной пирамиды равна $${a}$, боковое ребро — $${b}$. Найдите объём пирамиды.`,
      `A regular square pyramid has base side $${a}$ and lateral edge $${b}$. Find its volume.`,
    ),
    V,
    [(a * a * b) / 3, a * a * h, (a * a * h) / 2, V + a],
    [
      T(
        `Asos diagonalining yarmi: $\\frac{${cv(a, '\\sqrt')}2}{2} = ${cv(m, '\\sqrt')}2$; balandlik asos markaziga tushadi.`,
        `Половина диагонали основания: $\\frac{${cv(a, '\\sqrt')}2}{2} = ${cv(m, '\\sqrt')}2$; высота падает в центр основания.`,
        `Half the base diagonal: $\\frac{${cv(a, '\\sqrt')}2}{2} = ${cv(m, '\\sqrt')}2$; the height lands at the centre of the base.`,
      ),
      S(`$h = \\sqrt{${b}^2 - (${cv(m, '\\sqrt')}2)^2} = \\sqrt{${b * b} - ${2 * m * m}} = ${h}$`),
      S(`$V = \\frac13\\cdot ${a}^2\\cdot ${h} = ${V}$`),
    ],
    H(
      T(
        "Yon qirra, balandlik va yarim diagonal to'g'ri burchakli uchburchak tashkil qiladi.",
        'Боковое ребро, высота и половина диагонали образуют прямоугольный треугольник.',
        'The lateral edge, the height and half the diagonal form a right triangle.',
      ),
      S(`$\\frac{d}{2} = ${cv(m, '\\sqrt')}2$`),
      S('$V = \\frac13 a^2h$'),
    ),
    `S(${a})**2*sqrt(${b}**2 - 2*${m}**2)/3`,
    { pos: true },
  );
}

const DISPLACE: [number, number, number][] = [
  [3, 3, 4],
  [3, 6, 1],
  [6, 6, 8],
  [6, 12, 2],
  [9, 9, 12],
  [9, 18, 3],
  [12, 12, 16],
  [12, 24, 4],
];
function displacement(r: Rng): Draft {
  const [b, R, h] = r.pick(DISPLACE);
  return mcn(
    T(
      `Asosining radiusi $${R}$ sm bo'lgan silindrsimon idishda suv bor. Unga radiusi $${b}$ sm bo'lgan metall shar to'liq botirildi. Suv sathi necha sm ko'tariladi?`,
      `В цилиндрическом сосуде с радиусом основания $${R}$ см находится вода. В неё полностью погрузили металлический шар радиуса $${b}$ см. На сколько сантиметров поднимется уровень воды?`,
      `A cylindrical vessel with base radius $${R}$ cm contains water. A metal ball of radius $${b}$ cm is fully submerged. By how many centimetres does the water level rise?`,
    ),
    h,
    [b ** 3 / (R * R), (4 * b * b) / (3 * R), (4 * b ** 3) / (R * R), 2 * h],
    [
      T(
        "Ko'tarilgan suv hajmi shar hajmiga teng.",
        'Объём поднявшейся воды равен объёму шара.',
        'The volume of the raised water equals the volume of the ball.',
      ),
      S(
        `$\\pi R^2\\Delta h = \\frac43\\pi r^3 \\Rightarrow \\Delta h = \\frac{4r^3}{3R^2} = \\frac{4\\cdot ${b ** 3}}{3\\cdot ${R * R}} = ${h}$`,
      ),
    ],
    H(
      T(
        "Arximed: botirilgan jism o'z hajmicha suvni siqib chiqaradi.",
        'Погружённое тело вытесняет свой объём воды.',
        'A submerged body displaces its own volume of water.',
      ),
      S('$\\pi R^2\\Delta h = \\frac43\\pi r^3$'),
      S(`$\\Delta h = \\frac{4\\cdot ${b}^3}{3\\cdot ${R}^2}$`),
    ),
    `S(4)/3*${b}**3/${R}**2`,
    { pos: true },
  );
}

function coneCut(r: Rng): Draft {
  const [m, n] = r.pick<[number, number]>([
    [1, 2],
    [1, 3],
    [2, 3],
    [1, 4],
    [3, 4],
  ]);
  const V = n ** 3 * r.int(1, 4);
  const top = (V * m ** 3) / n ** 3;
  const askFrustum = r.int(0, 1) === 0;
  const ans = askFrustum ? V - top : top;
  return mcn(
    T(
      `Hajmi $${V}$ bo'lgan konus asosiga parallel tekislik bilan kesildi. Tekislik balandlikni uchidan hisoblaganda $${m} : ${n - m}$ nisbatda bo'ladi. ${askFrustum ? "Hosil bo'lgan kesik konus" : 'Kesilgan kichik konus'} hajmini toping.`,
      `Конус объёмом $${V}$ рассекли плоскостью, параллельной основанию; она делит высоту в отношении $${m} : ${n - m}$, считая от вершины. Найдите объём ${askFrustum ? 'получившегося усечённого конуса' : 'отсечённого малого конуса'}.`,
      `A cone of volume $${V}$ is cut by a plane parallel to the base, dividing the height in the ratio $${m} : ${n - m}$ from the apex. Find the volume of the ${askFrustum ? 'resulting frustum' : 'small cone cut off'}.`,
    ),
    ans,
    askFrustum
      ? [top, V - (V * m) / n, V - (V * m * m) / (n * n), V / 2]
      : [V - top, (V * m) / n, (V * m * m) / (n * n), V / 2],
    [
      T(
        `Kichik konus kattasiga o'xshash, koeffitsiyent $k = \\frac{${m}}{${n}}$.`,
        `Малый конус подобен большому с коэффициентом $k = \\frac{${m}}{${n}}$.`,
        `The small cone is similar to the big one with ratio $k = \\frac{${m}}{${n}}$.`,
      ),
      S(`$V_{k} = V\\cdot k^3 = ${V}\\cdot\\frac{${m ** 3}}{${n ** 3}} = ${top}$`),
      ...(askFrustum ? [S(`$${V} - ${top} = ${V - top}$`)] : []),
    ],
    H(
      T(
        "O'xshash jismlar hajmlari nisbati — $k^3$.",
        'Объёмы подобных тел относятся как $k^3$.',
        'Volumes of similar solids are in the ratio $k^3$.',
      ),
      S(`$k = \\frac{${m}}{${n}}$`),
      S(`$${V}\\cdot\\left(\\frac{${m}}{${n}}\\right)^3$`),
    ),
    askFrustum ? `${V} - ${V}*(S(${m})/${n})**3` : `${V}*(S(${m})/${n})**3`,
    { pos: true },
  );
}

const SECTOR: [number, number][] = [
  [1, 2],
  [1, 3],
  [2, 3],
  [1, 4],
  [3, 4],
  [1, 5],
  [2, 5],
  [3, 5],
  [4, 5],
  [1, 6],
  [5, 6],
  [3, 8],
  [5, 8],
];
function coneSector(r: Rng): Draft {
  const [p, q] = r.pick(SECTOR);
  const k = r.int(1, 4);
  const R = p * k;
  const l = q * k;
  const ang = (360 * p) / q;
  const askAngle = r.int(0, 1) === 0;
  if (askAngle)
    return mcn(
      T(
        `Konus asosining radiusi $${R}$, yasovchisi $${l}$. Konus yon sirti yoyilmasi bo'lgan sektorning markaziy burchagini toping.`,
        `Радиус основания конуса $${R}$, образующая $${l}$. Найдите центральный угол сектора — развёртки боковой поверхности конуса.`,
        `A cone has base radius $${R}$ and slant height $${l}$. Find the central angle of the sector obtained by unrolling its lateral surface.`,
      ),
      ang,
      [(180 * p) / q, (360 * q) / p, 360 - ang, (90 * p) / q],
      [
        T(
          `Sektor yoyining uzunligi asos aylanasiga teng: $\\frac{\\varphi}{360^\\circ}\\cdot 2\\pi l = 2\\pi R$.`,
          `Длина дуги сектора равна длине окружности основания: $\\frac{\\varphi}{360^\\circ}\\cdot 2\\pi l = 2\\pi R$.`,
          `The arc of the sector equals the base circumference: $\\frac{\\varphi}{360^\\circ}\\cdot 2\\pi l = 2\\pi R$.`,
        ),
        S(
          `$\\varphi = 360^\\circ\\cdot\\frac{R}{l} = 360^\\circ\\cdot\\frac{${R}}{${l}} = ${deg(ang)}$`,
        ),
      ],
      H(
        T(
          'Yoyilganda asos aylanasi sektor yoyiga aylanadi.',
          'При развёртке окружность основания становится дугой сектора.',
          'When unrolled, the base circle becomes the arc of the sector.',
        ),
        T(
          'Sektor radiusi — yasovchi.',
          'Радиус сектора — образующая.',
          'The sector radius is the slant height.',
        ),
        S(`$\\varphi = 360^\\circ\\cdot\\frac{${R}}{${l}}$`),
      ),
      `solve(Eq(x/S(360)*2*pi*${l}, 2*pi*${R}), x)[0]`,
      { show: (v) => `$${deg(v)}$`, pos: true },
    );
  return mcn(
    T(
      `Konusning yon sirti yoyilmasi radiusi $${l}$ va markaziy burchagi $${deg(ang)}$ bo'lgan sektor. Konus asosining radiusini toping.`,
      `Развёртка боковой поверхности конуса — сектор радиуса $${l}$ с центральным углом $${deg(ang)}$. Найдите радиус основания конуса.`,
      `The lateral surface of a cone unrolls into a sector of radius $${l}$ with central angle $${deg(ang)}$. Find the base radius of the cone.`,
    ),
    R,
    [l - R, (l * ang) / 180, 2 * R, l],
    [
      S(
        `$2\\pi R = \\frac{${ang}}{360}\\cdot 2\\pi\\cdot ${l} \\Rightarrow R = \\frac{${ang}\\cdot ${l}}{360} = ${R}$`,
      ),
    ],
    H(
      T(
        'Asos aylanasi uzunligi sektor yoyi uzunligiga teng.',
        'Длина окружности основания равна длине дуги сектора.',
        'The base circumference equals the arc length.',
      ),
      S(`$\\frac{${ang}}{360}\\cdot 2\\pi\\cdot ${l}$`),
      S(`$R = \\frac{${ang}}{360}\\cdot ${l}$`),
    ),
    `solve(Eq(2*pi*x, S(${ang})/360*2*pi*${l}), x)[0]`,
    { pos: true },
  );
}

const msStereometry: SkillDef = {
  id: 'ms-stereometry',
  title: T(
    'Stereometriya: prizma, piramida, silindr, konus, shar',
    'Стереометрия: призма, пирамида, цилиндр, конус, шар',
    'Solid geometry: prism, pyramid, cylinder, cone, sphere',
  ),
  theory: T(
    "Asosiy formulalar. Kub: $V = a^3$, $S = 6a^2$, diagonal $a\\sqrt3$. To'g'ri burchakli parallelepiped: $V = abc$, $d^2 = a^2 + b^2 + c^2$. Prizma: $V = S_{asos}h$, $S_{yon} = Ph$. Piramida: $V = \\frac13 S_{asos}h$; muntazam piramidada $S_{yon} = \\frac12 P\\cdot l$ ($l$ — apofema); balandlik, apofema va yon qirra Pifagor teoremasi bilan bog'lanadi. Silindr: $V = \\pi R^2h$, $S_{yon} = 2\\pi Rh$. Konus: $V = \\frac13\\pi R^2h$, $S_{yon} = \\pi Rl$, $l^2 = R^2 + h^2$. Shar: $V = \\frac43\\pi R^3$, $S = 4\\pi R^2$. O'xshash jismlar: chiziqli o'lchamlar $k$ marta o'zgarsa, yuzlar $k^2$, hajmlar $k^3$ marta o'zgaradi. Kombinatsiyalar: kubga ichki chizilgan shar $R = \\frac{a}{2}$; o'q kesimi kvadrat bo'lgan silindrda $h = 2R$. Misol: radiusi 3 sm shar radiusi 3 sm silindrsimon idishdagi suvga botirilsa, $\\Delta h = \\frac{4\\cdot 27}{3\\cdot 9} = 4$ sm. Tipik xatolar: konus va piramidada $\\frac13$ ni unutish, yasovchini balandlik deb olish, diametrni radius o'rniga qo'yish.",
    'Основные формулы. Куб: $V = a^3$, $S = 6a^2$, диагональ $a\\sqrt3$. Прямоугольный параллелепипед: $V = abc$, $d^2 = a^2 + b^2 + c^2$. Призма: $V = S_{\\text{осн}}h$, $S_{\\text{бок}} = Ph$. Пирамида: $V = \\frac13 S_{\\text{осн}}h$; у правильной пирамиды $S_{\\text{бок}} = \\frac12 P\\cdot l$ ($l$ — апофема); высота, апофема и боковое ребро связаны теоремой Пифагора. Цилиндр: $V = \\pi R^2h$, $S_{\\text{бок}} = 2\\pi Rh$. Конус: $V = \\frac13\\pi R^2h$, $S_{\\text{бок}} = \\pi Rl$, $l^2 = R^2 + h^2$. Шар: $V = \\frac43\\pi R^3$, $S = 4\\pi R^2$. Подобные тела: если линейные размеры меняются в $k$ раз, площади — в $k^2$, объёмы — в $k^3$ раз. Комбинации: шар, вписанный в куб, $R = \\frac{a}{2}$; у цилиндра с квадратным осевым сечением $h = 2R$. Пример: шар радиуса 3 см погружают в цилиндрический сосуд радиуса 3 см: $\\Delta h = \\frac{4\\cdot 27}{3\\cdot 9} = 4$ см. Типичные ошибки: забыть $\\frac13$ у конуса и пирамиды, принять образующую за высоту, подставить диаметр вместо радиуса.',
    'Key formulas. Cube: $V = a^3$, $S = 6a^2$, diagonal $a\\sqrt3$. Rectangular box: $V = abc$, $d^2 = a^2 + b^2 + c^2$. Prism: $V = S_{base}h$, $S_{lat} = Ph$. Pyramid: $V = \\frac13 S_{base}h$; for a regular pyramid $S_{lat} = \\frac12 P\\cdot l$ ($l$ is the apothem); height, apothem and lateral edge are linked by Pythagoras. Cylinder: $V = \\pi R^2h$, $S_{lat} = 2\\pi Rh$. Cone: $V = \\frac13\\pi R^2h$, $S_{lat} = \\pi Rl$, $l^2 = R^2 + h^2$. Ball: $V = \\frac43\\pi R^3$, $S = 4\\pi R^2$. Similar solids: if lengths scale by $k$, areas scale by $k^2$ and volumes by $k^3$. Combinations: a ball inscribed in a cube has $R = \\frac{a}{2}$; a cylinder with a square axial section has $h = 2R$. Example: a ball of radius 3 cm submerged in a cylindrical vessel of radius 3 cm raises the water by $\\Delta h = \\frac{4\\cdot 27}{3\\cdot 9} = 4$ cm. Typical mistakes: forgetting $\\frac13$ for cones and pyramids, using the slant height as the height, plugging in the diameter instead of the radius.',
  ),
  perLevel: BANK,
  templates: {
    easy: kinds(cube, box, cylinder, cone, sphere),
    medium: kinds(coneSlant, pyramid, scaling, axialSquare, prismTri),
    hard: kinds(inscribedSolid, pyramidEdge, displacement, coneCut, coneSector),
  },
};

export const nationalGeometrySkills: SkillDef[] = [msPlanimetry, msStereometry];
