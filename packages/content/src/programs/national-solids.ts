/**
 * Milliy sertifikat tasks 33–35: ONE solid, three questions, one shared list of six answers A–F
 * (matching). A draft carries the first question; `set` holds the other two. The builder stores the
 * three as `<id>-1`…`<id>-3` tagged `set:<id>` + `item:1`…`item:3`, with the same options in the same
 * order, and the exam builder gives a whole set to tasks 33, 34 and 35. In practice each question
 * stands alone (its text repeats the condition). Every answer is re-computed by SymPy (`verify`).
 */
import type { Localized } from '../schema';
import type { Draft, Level, SkillDef, Template } from '../gen/types';
import type { Rng } from '../gen/rng';
import { BANK, S, T, mc, piOpt } from './bank-kit';

/** One question about the solid. Its value is `value` or, with `pi`, `value`·π. */
interface Ask {
  rank: 1 | 2 | 3;
  ask: Localized;
  value: number;
  pi: boolean;
  idea: Localized;
  /** LaTeX: "V = \\frac13\\pi r^2h" and the same right side with numbers */
  formula: string;
  sub: string;
  /** a length found first, e.g. "l = \\sqrt{9^2 + 12^2} = 15" */
  pre?: string;
  verify: string;
}
interface Solid {
  cond: Localized;
  asks: Ask[];
  /** results of typical mistakes: [value, pi] */
  traps: [number, boolean][];
}

const show = (v: number, pi: boolean) => (pi ? piOpt(v) : `$${v}$`);
const val = (v: number, pi: boolean) => (pi ? (v === 1 ? '\\pi' : `${v}\\pi`) : String(v));
const whole = (v: number) => Math.abs(v - Math.round(v)) < 1e-9 && v > 0;

/** Easy sets take the basic questions, hard sets the most demanding ones, medium sets a mixture. */
function chooseAsks(r: Rng, asks: Ask[], lv: Level): Ask[] | null {
  const seen = new Set<string>();
  const distinct = r.shuffle(asks.filter((a) => whole(a.value))).filter((a) => {
    const k = show(Math.round(a.value), a.pi);
    return seen.has(k) ? false : (seen.add(k), true);
  });
  if (distinct.length < 3) return null;
  const by = [...distinct].sort((a, b) => a.rank - b.rank);
  const three =
    lv === 'easy' ? by.slice(0, 3) : lv === 'hard' ? by.slice(-3) : distinct.slice(0, 3);
  if (lv === 'hard' && !three.some((a) => a.rank === 3)) return null;
  if (lv === 'easy' && three.some((a) => a.rank === 3)) return null;
  return three.sort((a, b) => a.rank - b.rank);
}

function toSet(r: Rng, solid: Solid, lv: Level): Draft | null {
  const asks = chooseAsks(r, solid.asks, lv);
  if (!asks) return null;
  const options = asks.map((a) => show(Math.round(a.value), a.pi));
  const add = (v: number, pi: boolean) => {
    const o = show(Math.round(v), pi);
    if (options.length < 6 && whole(v) && !options.includes(o)) options.push(o);
  };
  // wrong answers: typical mistakes first, then right answers to questions that were not asked
  for (const [v, pi] of r.shuffle(solid.traps)) add(v, pi);
  for (const a of r.shuffle(solid.asks)) add(a.value, a.pi);
  if (options.length < 6) return null;
  const drafts = asks.map((a) => {
    const v = Math.round(a.value);
    const right = show(v, a.pi);
    const pre = a.pre ? [S(`$${a.pre}$`)] : [];
    const d = mc(
      T(
        `${solid.cond.uz} ${a.ask.uz}`,
        `${solid.cond.ru} ${a.ask.ru}`,
        `${solid.cond.en} ${a.ask.en}`,
      ),
      right,
      options.filter((o) => o !== right),
      [a.idea, ...pre, S(`$${a.formula} = ${a.sub} = ${val(v, a.pi)}$`)],
      [a.idea, S(`$${a.formula}$`), S(`$${a.pre ? `${a.pre},\\ ` : ''}${a.sub}$`)],
      a.verify,
      a.pi ? `${v}*pi` : String(v),
    );
    // mc() keeps four options; a set shows all six
    return { ...d, options: [right, ...options.filter((o) => o !== right)] };
  });
  const list = (l: keyof Localized) => asks.map((a, i) => `${i + 1}) ${a.ask[l]}`).join(' ');
  return {
    ...drafts[0]!,
    set: drafts.slice(1),
    setStem: T(
      `${solid.cond.uz} ${list('uz')}`,
      `${solid.cond.ru} ${list('ru')}`,
      `${solid.cond.en} ${list('en')}`,
    ),
  };
}

// ───────────────────────────── questions shared by several solids ─────────────────────────────

const ASK = {
  volume: T('Jism hajmini toping.', 'Найдите объём тела.', 'Find the volume of the solid.'),
  lateral: T(
    'Yon sirti yuzini toping.',
    'Найдите площадь боковой поверхности.',
    'Find the lateral surface area.',
  ),
  total: T(
    "To'la sirti yuzini toping.",
    'Найдите площадь полной поверхности.',
    'Find the total surface area.',
  ),
  axial: T(
    "O'q kesimi yuzini toping.",
    'Найдите площадь осевого сечения.',
    'Find the area of the axial section.',
  ),
};
const IDEA = {
  totalRound: T(
    "To'la sirt — yon sirt va asoslar yuzalari yig'indisi.",
    'Полная поверхность — сумма боковой поверхности и площадей оснований.',
    'The total surface is the lateral surface plus the areas of the bases.',
  ),
  half: T(
    "Balandlik o'rtasidan o'tgan parallel tekislik o'xshash jism kesadi: o'xshashlik koeffitsienti $\\frac12$, hajmlar nisbati $\\frac18$.",
    'Параллельная плоскость через середину высоты отсекает подобное тело: коэффициент подобия $\\frac12$, отношение объёмов $\\frac18$.',
    'A parallel plane through the midpoint of the height cuts off a similar solid: ratio $\\frac12$, volumes in the ratio $\\frac18$.',
  ),
};
const HALF_ASK = T(
  "Asosga parallel tekislik balandlik o'rtasidan o'tadi. Kesilgan kichik (uchini o'z ichiga olgan) jism hajmini toping.",
  'Плоскость, параллельная основанию, проходит через середину высоты. Найдите объём отсечённого меньшего тела (содержащего вершину).',
  'A plane parallel to the base passes through the midpoint of the height. Find the volume of the smaller solid cut off (the one containing the apex).',
);

/** Pythagorean triples (leg, leg, hypotenuse), both orders. */
const TRI: [number, number, number][] = (
  [
    [3, 4, 5],
    [6, 8, 10],
    [5, 12, 13],
    [9, 12, 15],
    [8, 15, 17],
    [12, 16, 20],
    [7, 24, 25],
    [15, 20, 25],
    [10, 24, 26],
    [20, 21, 29],
    [18, 24, 30],
  ] as [number, number, number][]
).flatMap(([a, b, c]): [number, number, number][] => [
  [a, b, c],
  [b, a, c],
]);

// ───────────────────────────── the solids ─────────────────────────────

/** Triangle (a, b, c) with altitude h on c (its foot lies on the side c), rotated about c. */
const ROT: [number, number, number, number][] = [
  [13, 15, 14, 12],
  [10, 10, 12, 8],
  [10, 10, 16, 6],
  [13, 13, 10, 12],
  [13, 13, 24, 5],
  [17, 10, 21, 8],
  [20, 13, 21, 12],
  [25, 17, 28, 15],
  [17, 17, 16, 15],
  [17, 17, 30, 8],
  [15, 20, 25, 12],
  [25, 26, 17, 24],
  [20, 37, 51, 12],
  [30, 30, 36, 24],
];
function rotatedTriangle(r: Rng): Solid {
  const [a, b, c, h] = r.pick(ROT);
  const s = (a + b + c) / 2;
  const hv = `2*sqrt(S(${a + b + c})/2*(S(${a + b + c})/2 - ${a})*(S(${a + b + c})/2 - ${b})*(S(${a + b + c})/2 - ${c}))/${c}`;
  const pre = `h = \\frac{2S}{${c}} = \\frac{2\\sqrt{${s}\\cdot ${s - a}\\cdot ${s - b}\\cdot ${s - c}}}{${c}} = ${h}`;
  const two = T(
    `Hosil bo'lgan jism — umumiy asosli ikki konus. Ularning asos radiusi uchburchakning $${c}$ ga teng tomoniga tushirilgan balandligi $h$.`,
    `Полученное тело — два конуса с общим основанием. Радиус основания равен высоте $h$ треугольника, проведённой к стороне $${c}$.`,
    `The solid is two cones with a common base. The base radius is the altitude $h$ of the triangle drawn to the side $${c}$.`,
  );
  return {
    cond: T(
      `Tomonlari $${a}$, $${b}$ va $${c}$ bo'lgan uchburchak $${c}$ ga teng tomoni atrofida aylantirildi.`,
      `Треугольник со сторонами $${a}$, $${b}$ и $${c}$ вращается вокруг стороны, равной $${c}$.`,
      `A triangle with sides $${a}$, $${b}$ and $${c}$ is rotated about its side of length $${c}$.`,
    ),
    asks: [
      {
        rank: 1,
        ask: T(
          "Jismning aylanish o'qiga perpendikulyar eng katta kesimi radiusini toping.",
          'Найдите радиус наибольшего сечения тела, перпендикулярного оси вращения.',
          'Find the radius of the largest section perpendicular to the axis of rotation.',
        ),
        value: h,
        pi: false,
        idea: two,
        formula: 'h = \\frac{2S}{c}',
        sub: `\\frac{2\\sqrt{${s}\\cdot ${s - a}\\cdot ${s - b}\\cdot ${s - c}}}{${c}}`,
        verify: hv,
      },
      {
        rank: 2,
        ask: ASK.volume,
        value: (h * h * c) / 3,
        pi: true,
        idea: two,
        pre,
        formula: 'V = \\frac13\\pi h^2(x + y) = \\frac13\\pi h^2c',
        sub: `\\frac13\\pi\\cdot ${h}^2\\cdot ${c}`,
        verify: `pi*(${hv})**2*${c}/3`,
      },
      {
        rank: 2,
        ask: T(
          'Jism sirtining yuzini toping.',
          'Найдите площадь поверхности тела.',
          'Find the surface area of the solid.',
        ),
        value: h * (a + b),
        pi: true,
        idea: T(
          "Sirt ikki konusning yon sirtlaridan iborat; umumiy asos jism ichida qoladi va qo'shilmaydi.",
          'Поверхность состоит из боковых поверхностей двух конусов; общее основание остаётся внутри и не считается.',
          'The surface consists of the lateral surfaces of the two cones; the common base is inside and is not counted.',
        ),
        pre,
        formula: 'S = \\pi ha + \\pi hb = \\pi h(a + b)',
        sub: `\\pi\\cdot ${h}\\cdot (${a} + ${b})`,
        verify: `pi*(${hv})*(${a} + ${b})`,
      },
      {
        rank: 3,
        ask: T(
          "Ikki konusga ichki chizilgan, ya'ni markazi aylanish o'qida bo'lib, uchburchakning qolgan ikki tomoniga urinadigan shar radiusini toping.",
          'Найдите радиус шара с центром на оси вращения, который касается двух других сторон треугольника.',
          'Find the radius of the ball whose centre is on the axis of rotation and which touches the other two sides of the triangle.',
        ),
        value: (c * h) / (a + b),
        pi: false,
        idea: T(
          'Markaz uchburchakni ikki qismga ajratadi, ularning balandliklari shar radiusi $\\rho$ ga teng: $S = \\frac12\\rho(a + b)$.',
          'Центр делит треугольник на два с высотами, равными радиусу шара $\\rho$: $S = \\frac12\\rho(a + b)$.',
          'The centre splits the triangle into two whose altitudes equal the radius $\\rho$: $S = \\frac12\\rho(a + b)$.',
        ),
        pre,
        formula: '\\rho = \\frac{2S}{a + b} = \\frac{ch}{a + b}',
        sub: `\\frac{${c}\\cdot ${h}}{${a} + ${b}}`,
        verify: `${c}*(${hv})/(${a} + ${b})`,
      },
      {
        rank: 3,
        ask: T(
          'Shu jism bilan bir xil hajmga ega va asos radiusi ham $h$ (uchburchak balandligi) ga teng silindr balandligini toping.',
          'Цилиндр имеет тот же объём и радиус основания, равный высоте $h$ треугольника. Найдите высоту цилиндра.',
          'A cylinder has the same volume and its base radius equals the altitude $h$ of the triangle. Find the height of the cylinder.',
        ),
        value: c / 3,
        pi: false,
        idea: T(
          'Hajmlarni tenglashtiring: $\\pi h^2H = \\frac13\\pi h^2c$.',
          'Приравняйте объёмы: $\\pi h^2H = \\frac13\\pi h^2c$.',
          'Set the volumes equal: $\\pi h^2H = \\frac13\\pi h^2c$.',
        ),
        formula: 'H = \\frac c3',
        sub: `\\frac{${c}}{3}`,
        verify: `(pi*(${hv})**2*${c}/3)/(pi*(${hv})**2)`,
      },
      {
        rank: 3,
        ask: T(
          "Jismning aylanish o'qidan o'tuvchi tekislik bilan kesimi yuzini toping.",
          'Найдите площадь сечения тела плоскостью, проходящей через ось вращения.',
          'Find the area of the section of the solid by a plane through the axis of rotation.',
        ),
        value: c * h,
        pi: false,
        idea: T(
          "Kesim — berilgan uchburchak va uning o'qqa nisbatan simmetrigi, ya'ni yuzi $2S$.",
          'Сечение — данный треугольник и симметричный ему относительно оси, то есть площадь $2S$.',
          'The section is the given triangle together with its mirror image in the axis, so its area is $2S$.',
        ),
        pre,
        formula: '2S = ch',
        sub: `${c}\\cdot ${h}`,
        verify: `${c}*(${hv})`,
      },
    ],
    traps: [
      [h * h * c, true],
      [h * (a + b + c), true],
      [h * (a + b + h), true],
      [(c * h) / 2, false],
      [2 * h * (a + b), true],
    ],
  };
}

function cone(r: Rng): Solid {
  const [R, h, l] = r.pick(TRI);
  const kind = r.int(0, 2);
  const cond = [
    T(
      `Konus asosining radiusi $${R}$, balandligi $${h}$ ga teng.`,
      `Радиус основания конуса равен $${R}$, высота — $${h}$.`,
      `A cone has base radius $${R}$ and height $${h}$.`,
    ),
    T(
      `Konus asosining radiusi $${R}$, yasovchisi $${l}$ ga teng.`,
      `Радиус основания конуса равен $${R}$, образующая — $${l}$.`,
      `A cone has base radius $${R}$ and slant height $${l}$.`,
    ),
    T(
      `Konusning balandligi $${h}$, yasovchisi $${l}$ ga teng.`,
      `Высота конуса равна $${h}$, образующая — $${l}$.`,
      `A cone has height $${h}$ and slant height $${l}$.`,
    ),
  ][kind]!;
  const pre = [
    `l = \\sqrt{${R}^2 + ${h}^2} = ${l}`,
    `h = \\sqrt{${l}^2 - ${R}^2} = ${h}`,
    `r = \\sqrt{${l}^2 - ${h}^2} = ${R}`,
  ][kind]!;
  const rv = kind === 2 ? `sqrt(${l}**2 - ${h}**2)` : `S(${R})`;
  const hv = kind === 1 ? `sqrt(${l}**2 - ${R}**2)` : `S(${h})`;
  const lv = kind === 0 ? `sqrt(${R}**2 + ${h}**2)` : `S(${l})`;
  const V = (R * R * h) / 3;
  const rho = (R * h) / (R + l);
  return {
    cond,
    asks: [
      {
        rank: 1,
        ask: ASK.volume,
        value: V,
        pi: true,
        idea: T(
          "Konus hajmi — asos yuzi va balandlik ko'paytmasining uchdan biri.",
          'Объём конуса — треть произведения площади основания на высоту.',
          'The volume of a cone is one third of the base area times the height.',
        ),
        ...(kind ? { pre } : {}),
        formula: 'V = \\frac13\\pi r^2h',
        sub: `\\frac13\\pi\\cdot ${R}^2\\cdot ${h}`,
        verify: `pi*(${rv})**2*(${hv})/3`,
      },
      {
        rank: 1,
        ask: ASK.lateral,
        value: R * l,
        pi: true,
        idea: T(
          'Yon sirt formulasida balandlik emas, yasovchi $l$ qatnashadi: $l^2 = r^2 + h^2$.',
          'В формуле боковой поверхности стоит образующая $l$, а не высота: $l^2 = r^2 + h^2$.',
          'The lateral surface uses the slant height $l$, not the height: $l^2 = r^2 + h^2$.',
        ),
        ...(kind !== 1 ? { pre } : {}),
        formula: 'S = \\pi rl',
        sub: `\\pi\\cdot ${R}\\cdot ${l}`,
        verify: `pi*(${rv})*(${lv})`,
      },
      {
        rank: 1,
        ask: ASK.axial,
        value: R * h,
        pi: false,
        idea: T(
          "O'q kesimi — asosi diametr $2r$, balandligi $h$ bo'lgan teng yonli uchburchak.",
          'Осевое сечение — равнобедренный треугольник с основанием $2r$ и высотой $h$.',
          'The axial section is an isosceles triangle with base $2r$ and height $h$.',
        ),
        ...(kind ? { pre } : {}),
        formula: 'S = \\frac12\\cdot 2r\\cdot h',
        sub: `${R}\\cdot ${h}`,
        verify: `(${rv})*(${hv})`,
      },
      {
        rank: 2,
        ask: ASK.total,
        value: R * (R + l),
        pi: true,
        idea: IDEA.totalRound,
        ...(kind !== 1 ? { pre } : {}),
        formula: 'S = \\pi r^2 + \\pi rl',
        sub: `\\pi\\cdot ${R}\\cdot (${R} + ${l})`,
        verify: `pi*(${rv})*((${rv}) + (${lv}))`,
      },
      {
        rank: 2,
        ask: HALF_ASK,
        value: V / 8,
        pi: true,
        idea: IDEA.half,
        ...(kind ? { pre } : {}),
        formula: 'V_1 = \\frac18\\cdot\\frac13\\pi r^2h',
        sub: `\\frac{${V}\\pi}{8}`,
        verify: `pi*((${rv})/2)**2*((${hv})/2)/3`,
      },
      {
        rank: 3,
        ask: T(
          'Konus yon sirti yoyilmasi — doiraviy sektor. Uning markaziy burchagini toping (gradusda).',
          'Развёртка боковой поверхности конуса — круговой сектор. Найдите его центральный угол (в градусах).',
          'The lateral surface unrolls into a circular sector. Find its central angle (in degrees).',
        ),
        value: (360 * R) / l,
        pi: false,
        idea: T(
          'Sektor radiusi — yasovchi $l$, yoyi esa asos aylanasi uzunligi $2\\pi r$.',
          'Радиус сектора — образующая $l$, а его дуга равна длине окружности основания $2\\pi r$.',
          'The radius of the sector is the slant height $l$ and its arc is the base circumference $2\\pi r$.',
        ),
        ...(kind !== 1 ? { pre } : {}),
        formula: '\\alpha = \\frac{r}{l}\\cdot 360^\\circ',
        sub: `\\frac{${R}}{${l}}\\cdot 360`,
        verify: `360*(${rv})/(${lv})`,
      },
      {
        rank: 3,
        ask: T(
          'Konusga ichki chizilgan shar radiusini toping.',
          'Найдите радиус шара, вписанного в конус.',
          'Find the radius of the ball inscribed in the cone.',
        ),
        value: rho,
        pi: false,
        idea: T(
          "Shar radiusi — o'q kesimiga ichki chizilgan aylana radiusi: $\\rho = \\frac{S}{p}$, bunda $S = rh$, $p = r + l$.",
          'Радиус шара — радиус окружности, вписанной в осевое сечение: $\\rho = \\frac{S}{p}$, где $S = rh$, $p = r + l$.',
          'The radius equals the inradius of the axial section: $\\rho = \\frac{S}{p}$ with $S = rh$ and $p = r + l$.',
        ),
        pre,
        formula: '\\rho = \\frac{rh}{r + l}',
        sub: `\\frac{${R}\\cdot ${h}}{${R} + ${l}}`,
        verify: `(${rv})*(${hv})/((${rv}) + (${lv}))`,
      },
      {
        rank: 3,
        ask: T(
          'Konusga ichki chizilgan shar sirtining yuzini toping.',
          'Найдите площадь поверхности шара, вписанного в конус.',
          'Find the surface area of the ball inscribed in the cone.',
        ),
        value: 4 * rho * rho,
        pi: true,
        idea: T(
          "Avval shar radiusini toping: u o'q kesimiga ichki chizilgan aylana radiusiga teng, $\\rho = \\frac{rh}{r + l}$.",
          'Сначала найдите радиус шара: он равен радиусу окружности, вписанной в осевое сечение, $\\rho = \\frac{rh}{r + l}$.',
          'First find the radius: it equals the inradius of the axial section, $\\rho = \\frac{rh}{r + l}$.',
        ),
        pre,
        formula: 'S = 4\\pi\\rho^2',
        sub: `4\\pi\\cdot \\left(\\frac{${R}\\cdot ${h}}{${R} + ${l}}\\right)^2`,
        verify: `4*pi*((${rv})*(${hv})/((${rv}) + (${lv})))**2`,
      },
    ],
    traps: [
      [R * R * h, true],
      [R * h, true],
      [2 * R * l, true],
      [2 * R * h, false],
      [V / 2, true],
      [(180 * R) / l, false],
    ],
  };
}

function cylinder(r: Rng): Solid {
  const [D, h, d] = r.pick(TRI.filter((t) => t[0] % 2 === 0));
  const R = D / 2;
  const kind = r.int(0, 1);
  const cond = kind
    ? T(
        `Silindr o'q kesimining diagonali $${d}$, balandligi $${h}$ ga teng.`,
        `Диагональ осевого сечения цилиндра равна $${d}$, а его высота — $${h}$.`,
        `The diagonal of the axial section of a cylinder is $${d}$ and its height is $${h}$.`,
      )
    : T(
        `Silindr asosining radiusi $${R}$, balandligi $${h}$ ga teng.`,
        `Радиус основания цилиндра равен $${R}$, высота — $${h}$.`,
        `A cylinder has base radius $${R}$ and height $${h}$.`,
      );
  const rv = kind ? `(sqrt(${d}**2 - ${h}**2)/2)` : `S(${R})`;
  const pre = `2r = \\sqrt{${d}^2 - ${h}^2} = ${D},\\ r = ${R}`;
  const p = kind ? { pre } : {};
  return {
    cond,
    asks: [
      {
        rank: 1,
        ask: ASK.volume,
        value: R * R * h,
        pi: true,
        idea: T(
          "Silindr hajmi — asos yuzi va balandlik ko'paytmasi.",
          'Объём цилиндра — произведение площади основания на высоту.',
          'The volume of a cylinder is the base area times the height.',
        ),
        ...p,
        formula: 'V = \\pi r^2h',
        sub: `\\pi\\cdot ${R}^2\\cdot ${h}`,
        verify: `pi*${rv}**2*${h}`,
      },
      {
        rank: 1,
        ask: ASK.lateral,
        value: D * h,
        pi: true,
        idea: T(
          "Yon sirt yoyilmasi — tomonlari $2\\pi r$ va $h$ bo'lgan to'g'ri to'rtburchak.",
          'Развёртка боковой поверхности — прямоугольник со сторонами $2\\pi r$ и $h$.',
          'The lateral surface unrolls into a rectangle with sides $2\\pi r$ and $h$.',
        ),
        ...p,
        formula: 'S = 2\\pi rh',
        sub: `2\\pi\\cdot ${R}\\cdot ${h}`,
        verify: `2*pi*${rv}*${h}`,
      },
      {
        rank: 1,
        ask: ASK.axial,
        value: D * h,
        pi: false,
        idea: T(
          "O'q kesimi — tomonlari diametr $2r$ va balandlik $h$ bo'lgan to'g'ri to'rtburchak.",
          'Осевое сечение — прямоугольник со сторонами $2r$ (диаметр) и $h$.',
          'The axial section is a rectangle with sides $2r$ (the diameter) and $h$.',
        ),
        ...p,
        formula: 'S = 2r\\cdot h',
        sub: `${D}\\cdot ${h}`,
        verify: `2*${rv}*${h}`,
      },
      {
        rank: 2,
        ask: ASK.total,
        value: 2 * R * (R + h),
        pi: true,
        idea: IDEA.totalRound,
        ...p,
        formula: 'S = 2\\pi rh + 2\\pi r^2',
        sub: `2\\pi\\cdot ${R}\\cdot (${h} + ${R})`,
        verify: `2*pi*${rv}*(${rv} + ${h})`,
      },
      {
        rank: 2,
        ask: T(
          "Asosi va balandligi silindrniki bilan bir xil bo'lgan konus hajmini toping.",
          'Найдите объём конуса с тем же основанием и той же высотой.',
          'Find the volume of the cone with the same base and the same height.',
        ),
        value: (R * R * h) / 3,
        pi: true,
        idea: T(
          "Asosi va balandligi bir xil bo'lsa, konus hajmi silindr hajmining uchdan biriga teng.",
          'При одинаковых основании и высоте объём конуса втрое меньше объёма цилиндра.',
          'With the same base and height the cone has one third of the volume of the cylinder.',
        ),
        ...p,
        formula: 'V = \\frac13\\pi r^2h',
        sub: `\\frac13\\pi\\cdot ${R}^2\\cdot ${h}`,
        verify: `pi*${rv}**2*${h}/3`,
      },
      {
        rank: 3,
        ask: T(
          'Silindrga tashqi chizilgan shar sirtining yuzini toping.',
          'Найдите площадь поверхности шара, описанного около цилиндра.',
          'Find the surface area of the ball circumscribed about the cylinder.',
        ),
        value: d * d,
        pi: true,
        idea: T(
          "Shar diametri silindr o'q kesimining diagonaliga teng: $d^2 = (2r)^2 + h^2$.",
          'Диаметр шара равен диагонали осевого сечения цилиндра: $d^2 = (2r)^2 + h^2$.',
          'The diameter of the ball equals the diagonal of the axial section: $d^2 = (2r)^2 + h^2$.',
        ),
        formula: 'S = 4\\pi\\left(\\frac d2\\right)^2 = \\pi d^2',
        sub: `\\pi\\cdot ${d}^2`,
        verify: `4*pi*(sqrt((2*${rv})**2 + ${h}**2)/2)**2`,
      },
      {
        rank: 3,
        ask: T(
          "Silindr o'qiga parallel tekislik asosidan $90^\\circ$ li yoy ajratadi. Kesim yuzining kvadratini toping.",
          'Плоскость, параллельная оси, отсекает от окружности основания дугу в $90^\\circ$. Найдите квадрат площади сечения.',
          'A plane parallel to the axis cuts an arc of $90^\\circ$ off the base circle. Find the square of the area of the section.',
        ),
        value: 2 * R * R * h * h,
        pi: false,
        idea: T(
          "Kesim — tomonlari vatar va $h$ bo'lgan to'g'ri to'rtburchak; $90^\\circ$ li yoyga tiralgan vatar $r\\sqrt2$ ga teng.",
          'Сечение — прямоугольник со сторонами: хорда и $h$; хорда, стягивающая дугу $90^\\circ$, равна $r\\sqrt2$.',
          'The section is a rectangle with sides the chord and $h$; a chord of a $90^\\circ$ arc equals $r\\sqrt2$.',
        ),
        ...p,
        formula: 'S^2 = (r\\sqrt2\\cdot h)^2 = 2r^2h^2',
        sub: `2\\cdot ${R}^2\\cdot ${h}^2`,
        verify: `(2*${rv}*sin(pi/4)*${h})**2`,
      },
    ],
    traps: [
      [D * D * h, true],
      [R * h, true],
      [R * (R + h), true],
      [R * h, false],
      [2 * d * d, true],
    ],
  };
}

function pyramid(r: Rng): Solid {
  const [u, h, f] = r.pick(TRI);
  const a = 2 * u;
  const kind = r.int(0, 1);
  const cond = kind
    ? T(
        `Muntazam to'rtburchakli piramidaning asos tomoni $${a}$, apofemasi $${f}$ ga teng.`,
        `Сторона основания правильной четырёхугольной пирамиды равна $${a}$, апофема — $${f}$.`,
        `A regular quadrilateral pyramid has base side $${a}$ and apothem $${f}$.`,
      )
    : T(
        `Muntazam to'rtburchakli piramidaning asos tomoni $${a}$, balandligi $${h}$ ga teng.`,
        `Сторона основания правильной четырёхугольной пирамиды равна $${a}$, высота — $${h}$.`,
        `A regular quadrilateral pyramid has base side $${a}$ and height $${h}$.`,
      );
  const hv = kind ? `sqrt(${f}**2 - (S(${a})/2)**2)` : `S(${h})`;
  const fv = kind ? `S(${f})` : `sqrt(${h}**2 + (S(${a})/2)**2)`;
  const preH = kind ? { pre: `h = \\sqrt{${f}^2 - ${u}^2} = ${h}` } : {};
  const preF = kind ? {} : { pre: `f = \\sqrt{${h}^2 + ${u}^2} = ${f}` };
  const V = (a * a * h) / 3;
  const rho = (u * h) / (u + f);
  return {
    cond,
    asks: [
      {
        rank: 1,
        ask: ASK.volume,
        value: V,
        pi: false,
        idea: T(
          "Piramida hajmi — asos yuzi va balandlik ko'paytmasining uchdan biri.",
          'Объём пирамиды — треть произведения площади основания на высоту.',
          'The volume of a pyramid is one third of the base area times the height.',
        ),
        ...preH,
        formula: 'V = \\frac13a^2h',
        sub: `\\frac13\\cdot ${a}^2\\cdot ${h}`,
        verify: `S(${a})**2*(${hv})/3`,
      },
      {
        rank: 1,
        ask: ASK.lateral,
        value: 2 * a * f,
        pi: false,
        idea: T(
          "Yon sirt — balandligi apofema $f$ bo'lgan to'rtta teng uchburchak; $f^2 = h^2 + \\left(\\frac a2\\right)^2$.",
          'Боковая поверхность — четыре равных треугольника с высотой $f$ (апофема); $f^2 = h^2 + \\left(\\frac a2\\right)^2$.',
          'The lateral surface is four equal triangles of height $f$ (the apothem); $f^2 = h^2 + \\left(\\frac a2\\right)^2$.',
        ),
        ...preF,
        formula: 'S = 4\\cdot\\frac12af = 2af',
        sub: `2\\cdot ${a}\\cdot ${f}`,
        verify: `2*${a}*(${fv})`,
      },
      {
        rank: 1,
        ask: ASK.total,
        value: a * a + 2 * a * f,
        pi: false,
        idea: T(
          "To'la sirt — asos (kvadrat) va to'rtta yon yoq yuzalari yig'indisi.",
          'Полная поверхность — сумма площадей основания (квадрата) и четырёх боковых граней.',
          'The total surface is the square base plus the four lateral faces.',
        ),
        ...preF,
        formula: 'S = a^2 + 2af',
        sub: `${a}^2 + 2\\cdot ${a}\\cdot ${f}`,
        verify: `S(${a})**2 + 2*${a}*(${fv})`,
      },
      {
        rank: 2,
        ask: T(
          "Piramidani uchi va asosning qarama-qarshi tomonlari o'rtalaridan o'tuvchi tekislik bilan kesim yuzini toping.",
          'Найдите площадь сечения, проходящего через вершину и середины противоположных сторон основания.',
          'Find the area of the section through the apex and the midpoints of two opposite sides of the base.',
        ),
        value: u * h,
        pi: false,
        idea: T(
          "Kesim — asosi $a$, balandligi piramida balandligi $h$ bo'lgan uchburchak.",
          'Сечение — треугольник с основанием $a$ и высотой, равной высоте пирамиды $h$.',
          'The section is a triangle with base $a$ whose height is the height $h$ of the pyramid.',
        ),
        ...preH,
        formula: 'S = \\frac12ah',
        sub: `\\frac12\\cdot ${a}\\cdot ${h}`,
        verify: `S(${a})*(${hv})/2`,
      },
      {
        rank: 2,
        ask: HALF_ASK,
        value: V / 8,
        pi: false,
        idea: IDEA.half,
        ...preH,
        formula: 'V_1 = \\frac18\\cdot\\frac13a^2h',
        sub: `\\frac{${V}}{8}`,
        verify: `(S(${a})/2)**2*((${hv})/2)/3`,
      },
      {
        rank: 3,
        ask: T(
          'Piramidaga ichki chizilgan shar radiusini toping.',
          'Найдите радиус шара, вписанного в пирамиду.',
          'Find the radius of the ball inscribed in the pyramid.',
        ),
        value: rho,
        pi: false,
        idea: T(
          "Shar markazi piramida balandligida yotadi; radius uchun $V = \\frac13\\rho S$ formula qulay ($S$ — to'la sirt).",
          'Центр шара лежит на высоте пирамиды; радиус удобно найти из $V = \\frac13\\rho S$ ($S$ — полная поверхность).',
          'The centre lies on the height of the pyramid; use $V = \\frac13\\rho S$, where $S$ is the total surface.',
        ),
        pre: kind ? `h = \\sqrt{${f}^2 - ${u}^2} = ${h}` : `f = \\sqrt{${h}^2 + ${u}^2} = ${f}`,
        formula: '\\rho = \\frac{3V}{S} = \\frac{a^2h}{a^2 + 2af}',
        sub: `\\frac{${a}\\cdot ${h}}{${a} + 2\\cdot ${f}}`,
        verify: `3*(S(${a})**2*(${hv})/3)/(S(${a})**2 + 2*${a}*(${fv}))`,
      },
      {
        rank: 3,
        ask: T(
          "Piramida asosiga ichki chizilgan aylana asosi, piramida uchi esa uchi bo'lgan konus hajmini toping.",
          'Найдите объём конуса, вписанного в пирамиду (его основание вписано в основание пирамиды, вершины совпадают).',
          'Find the volume of the cone inscribed in the pyramid (its base is inscribed in the base of the pyramid, the apexes coincide).',
        ),
        value: (u * u * h) / 3,
        pi: true,
        idea: T(
          'Kvadratga ichki chizilgan aylana radiusi tomonning yarmiga teng, konus balandligi — piramida balandligi.',
          'Радиус окружности, вписанной в квадрат, равен половине стороны; высота конуса — высота пирамиды.',
          'The circle inscribed in the square has radius half the side; the cone has the height of the pyramid.',
        ),
        ...preH,
        formula: 'V = \\frac13\\pi\\left(\\frac a2\\right)^2h',
        sub: `\\frac13\\pi\\cdot ${u}^2\\cdot ${h}`,
        verify: `pi*(S(${a})/2)**2*(${hv})/3`,
      },
    ],
    traps: [
      [a * a * h, false],
      [a * f, false],
      [4 * a * f, false],
      [a * a + a * f, false],
      [a * h, false],
      [V / 2, false],
    ],
  };
}

function trianglePrism(r: Rng): Solid {
  const [p, q, c] = r.pick(TRI.filter((t) => t[0] < t[1] && t[2] <= 25));
  const H = r.pick([5, 6, 8, 10, 12, 15]);
  const inr = (p + q - c) / 2;
  const cv = `sqrt(${p}**2 + ${q}**2)`;
  const pre = `c = \\sqrt{${p}^2 + ${q}^2} = ${c}`;
  return {
    cond: T(
      `To'g'ri prizmaning asosi — katetlari $${p}$ va $${q}$ bo'lgan to'g'ri burchakli uchburchak, prizma balandligi $${H}$ ga teng.`,
      `Основание прямой призмы — прямоугольный треугольник с катетами $${p}$ и $${q}$, высота призмы равна $${H}$.`,
      `The base of a right prism is a right triangle with legs $${p}$ and $${q}$; the height of the prism is $${H}$.`,
    ),
    asks: [
      {
        rank: 1,
        ask: ASK.volume,
        value: (p * q * H) / 2,
        pi: false,
        idea: T(
          "Prizma hajmi — asos yuzi va balandlik ko'paytmasi; asos yuzi katetlar ko'paytmasining yarmi.",
          'Объём призмы — произведение площади основания на высоту; площадь основания — половина произведения катетов.',
          'The volume is the base area times the height; the base area is half the product of the legs.',
        ),
        formula: 'V = \\frac12pq\\cdot H',
        sub: `\\frac12\\cdot ${p}\\cdot ${q}\\cdot ${H}`,
        verify: `S(${p})*${q}/2*${H}`,
      },
      {
        rank: 1,
        ask: ASK.lateral,
        value: (p + q + c) * H,
        pi: false,
        idea: T(
          "To'g'ri prizmaning yon sirti — asos perimetri va balandlik ko'paytmasi.",
          'Боковая поверхность прямой призмы — произведение периметра основания на высоту.',
          'The lateral surface of a right prism is the perimeter of the base times the height.',
        ),
        pre,
        formula: 'S = (p + q + c)H',
        sub: `(${p} + ${q} + ${c})\\cdot ${H}`,
        verify: `(${p} + ${q} + ${cv})*${H}`,
      },
      {
        rank: 1,
        ask: T(
          'Eng katta yon yoq yuzini toping.',
          'Найдите площадь наибольшей боковой грани.',
          'Find the area of the largest lateral face.',
        ),
        value: c * H,
        pi: false,
        idea: T(
          'Eng katta yon yoq asosning eng uzun tomoni — gipotenuzaga mos keladi.',
          'Наибольшая боковая грань проходит через самую длинную сторону основания — гипотенузу.',
          'The largest lateral face stands on the longest side of the base, the hypotenuse.',
        ),
        pre,
        formula: 'S = c\\cdot H',
        sub: `${c}\\cdot ${H}`,
        verify: `${cv}*${H}`,
      },
      {
        rank: 2,
        ask: ASK.total,
        value: (p + q + c) * H + p * q,
        pi: false,
        idea: T(
          "To'la sirt — yon sirt va ikkita asos yuzi yig'indisi.",
          'Полная поверхность — сумма боковой поверхности и площадей двух оснований.',
          'The total surface is the lateral surface plus the two bases.',
        ),
        pre,
        formula: 'S = (p + q + c)H + 2\\cdot\\frac12pq',
        sub: `${p + q + c}\\cdot ${H} + ${p}\\cdot ${q}`,
        verify: `(${p} + ${q} + ${cv})*${H} + ${p}*${q}`,
      },
      {
        rank: 3,
        ask: T(
          'Prizmaga tashqi chizilgan shar sirtining yuzini toping.',
          'Найдите площадь поверхности шара, описанного около призмы.',
          'Find the surface area of the ball circumscribed about the prism.',
        ),
        value: c * c + H * H,
        pi: true,
        idea: T(
          "Shar markazi — gipotenuzalar o'rtalarini tutashtiruvchi kesma o'rtasi: $(2R)^2 = c^2 + H^2$.",
          'Центр шара — середина отрезка, соединяющего середины гипотенуз: $(2R)^2 = c^2 + H^2$.',
          'The centre is the midpoint of the segment joining the midpoints of the hypotenuses: $(2R)^2 = c^2 + H^2$.',
        ),
        pre,
        formula: 'S = 4\\pi R^2 = \\pi(c^2 + H^2)',
        sub: `\\pi(${c}^2 + ${H}^2)`,
        verify: `4*pi*(sqrt((${cv})**2 + ${H}**2)/2)**2`,
      },
      {
        rank: 3,
        ask: T(
          'Prizmaga ichki chizilgan (asoslari prizma asoslariga ichki chizilgan) silindr hajmini toping.',
          'Найдите объём цилиндра, вписанного в призму (его основания вписаны в основания призмы).',
          'Find the volume of the cylinder inscribed in the prism (its bases are inscribed in the bases of the prism).',
        ),
        value: inr * inr * H,
        pi: true,
        idea: T(
          'Silindr radiusi — asosga ichki chizilgan aylana radiusi: $\\rho = \\frac{p + q - c}{2}$.',
          'Радиус цилиндра — радиус вписанной в основание окружности: $\\rho = \\frac{p + q - c}{2}$.',
          'The radius of the cylinder is the inradius of the base: $\\rho = \\frac{p + q - c}{2}$.',
        ),
        pre: `${pre},\\ \\rho = \\frac{${p} + ${q} - ${c}}{2} = ${inr}`,
        formula: 'V = \\pi\\rho^2H',
        sub: `\\pi\\cdot ${inr}^2\\cdot ${H}`,
        verify: `pi*(S(${p})*${q}/(${p} + ${q} + ${cv}))**2*${H}`,
      },
    ],
    traps: [
      [p * q * H, false],
      [(p + q) * H, false],
      [(p + q + c) * H + (p * q) / 2, false],
      [p * q + H * c, false],
      [4 * (c * c + H * H), true],
      [2 * inr * H, true],
    ],
  };
}

/** Isosceles trapezoid (a, b, leg c, height h, diagonal d) with whole-number elements. */
const TRAP: [number, number, number, number, number][] = [
  [14, 4, 13, 12, 15],
  [21, 11, 13, 12, 20],
  [25, 7, 15, 12, 20],
  [21, 9, 10, 8, 17],
  [28, 12, 17, 15, 25],
  [17, 3, 25, 24, 26],
  [25, 11, 25, 24, 30],
  [28, 8, 26, 24, 30],
];
function trapezoidPrism(r: Rng): Solid {
  const [a, b, c, h, d] = r.pick(TRAP);
  const H = r.pick([5, 6, 8, 10, 12, 15, 16, 20, 21]);
  const k = (a - b) / 2;
  const m = (a + b) / 2;
  const base = m * h;
  const P = a + b + 2 * c;
  const hv = `sqrt(${c}**2 - (S(${a} - ${b})/2)**2)`;
  const dv = `sqrt((S(${a} + ${b})/2)**2 + ${c}**2 - (S(${a} - ${b})/2)**2)`;
  const preH = `h = \\sqrt{${c}^2 - ${k}^2} = ${h}`;
  const preD = `${preH},\\ d = \\sqrt{${m}^2 + ${h}^2} = ${d}`;
  return {
    cond: T(
      `To'g'ri prizmaning asosi — asoslari $${a}$ va $${b}$, yon tomoni $${c}$ bo'lgan teng yonli trapetsiya. Prizma balandligi $${H}$ ga teng.`,
      `Основание прямой призмы — равнобедренная трапеция с основаниями $${a}$ и $${b}$ и боковой стороной $${c}$. Высота призмы равна $${H}$.`,
      `The base of a right prism is an isosceles trapezoid with bases $${a}$ and $${b}$ and legs $${c}$. The height of the prism is $${H}$.`,
    ),
    asks: [
      {
        rank: 1,
        ask: ASK.volume,
        value: base * H,
        pi: false,
        idea: T(
          "Avval trapetsiya balandligini toping: u yon tomon va asoslar ayirmasining yarmi bilan to'g'ri burchakli uchburchak hosil qiladi.",
          'Сначала найдите высоту трапеции: она образует прямоугольный треугольник с боковой стороной и половиной разности оснований.',
          'First find the height of the trapezoid: it forms a right triangle with the leg and half the difference of the bases.',
        ),
        pre: preH,
        formula: 'V = \\frac{a + b}{2}\\cdot h\\cdot H',
        sub: `${m}\\cdot ${h}\\cdot ${H}`,
        verify: `S(${a} + ${b})/2*${hv}*${H}`,
      },
      {
        rank: 1,
        ask: ASK.lateral,
        value: P * H,
        pi: false,
        idea: T(
          "To'g'ri prizmaning yon sirti — asos perimetri va balandlik ko'paytmasi.",
          'Боковая поверхность прямой призмы — произведение периметра основания на высоту.',
          'The lateral surface of a right prism is the perimeter of the base times the height.',
        ),
        formula: 'S = (a + b + 2c)H',
        sub: `(${a} + ${b} + 2\\cdot ${c})\\cdot ${H}`,
        verify: `(${a} + ${b} + 2*${c})*${H}`,
      },
      {
        rank: 2,
        ask: ASK.total,
        value: P * H + 2 * base,
        pi: false,
        idea: T(
          "To'la sirt — yon sirt va ikkita trapetsiya yuzi yig'indisi.",
          'Полная поверхность — сумма боковой поверхности и площадей двух трапеций.',
          'The total surface is the lateral surface plus the two trapezoids.',
        ),
        pre: preH,
        formula: 'S = (a + b + 2c)H + (a + b)h',
        sub: `${P}\\cdot ${H} + ${a + b}\\cdot ${h}`,
        verify: `(${a} + ${b} + 2*${c})*${H} + (${a} + ${b})*${hv}`,
      },
      {
        rank: 2,
        ask: T(
          "Prizmaning diagonal kesimi (asos diagonali orqali o'tuvchi, asosga perpendikulyar kesim) yuzini toping.",
          'Найдите площадь диагонального сечения призмы (через диагональ основания перпендикулярно основанию).',
          'Find the area of the diagonal section of the prism (through a diagonal of the base, perpendicular to the base).',
        ),
        value: d * H,
        pi: false,
        idea: T(
          "Kesim — tomonlari trapetsiya diagonali $d$ va $H$ bo'lgan to'g'ri to'rtburchak; teng yonli trapetsiyada $d^2 = h^2 + \\left(\\frac{a + b}{2}\\right)^2$.",
          'Сечение — прямоугольник со сторонами $d$ (диагональ трапеции) и $H$; в равнобедренной трапеции $d^2 = h^2 + \\left(\\frac{a + b}{2}\\right)^2$.',
          'The section is a rectangle with sides $d$ (the diagonal of the trapezoid) and $H$; in an isosceles trapezoid $d^2 = h^2 + \\left(\\frac{a + b}{2}\\right)^2$.',
        ),
        pre: preD,
        formula: 'S = d\\cdot H',
        sub: `${d}\\cdot ${H}`,
        verify: `${dv}*${H}`,
      },
      {
        rank: 2,
        ask: T(
          "Trapetsiya asoslari o'rtalari orqali o'tuvchi, prizma asosiga perpendikulyar kesim yuzini toping.",
          'Найдите площадь сечения, проходящего через середины оснований трапеции перпендикулярно основанию призмы.',
          'Find the area of the section through the midpoints of the parallel sides of the trapezoid, perpendicular to the base of the prism.',
        ),
        value: h * H,
        pi: false,
        idea: T(
          "Kesim — tomonlari trapetsiya balandligi $h$ va prizma balandligi $H$ bo'lgan to'g'ri to'rtburchak.",
          'Сечение — прямоугольник со сторонами: высота трапеции $h$ и высота призмы $H$.',
          'The section is a rectangle whose sides are the height $h$ of the trapezoid and the height $H$ of the prism.',
        ),
        pre: preH,
        formula: 'S = h\\cdot H',
        sub: `${h}\\cdot ${H}`,
        verify: `${hv}*${H}`,
      },
      {
        rank: 3,
        ask: T(
          'Prizma diagonalini toping.',
          'Найдите диагональ призмы.',
          'Find the diagonal of the prism.',
        ),
        value: Math.sqrt(d * d + H * H),
        pi: false,
        idea: T(
          "Prizma diagonali — katetlari asos diagonali $d$ va balandlik $H$ bo'lgan to'g'ri burchakli uchburchak gipotenuzasi.",
          'Диагональ призмы — гипотенуза прямоугольного треугольника с катетами $d$ (диагональ основания) и $H$.',
          'The diagonal of the prism is the hypotenuse of a right triangle with legs $d$ (the diagonal of the base) and $H$.',
        ),
        pre: preD,
        formula: 'D = \\sqrt{d^2 + H^2}',
        sub: `\\sqrt{${d}^2 + ${H}^2}`,
        verify: `sqrt((${dv})**2 + ${H}**2)`,
      },
      {
        rank: 3,
        ask: T(
          "Prizmaning yuqori asosidagi uzunroq asos va pastki asosidagi qisqaroq asos orqali o'tuvchi kesim yuzining kvadratini toping.",
          'Сечение проходит через большее основание трапеции в верхнем основании призмы и меньшее — в нижнем. Найдите квадрат площади сечения.',
          'A section passes through the longer parallel side in the top base and the shorter one in the bottom base. Find the square of its area.',
        ),
        value: m * m * (h * h + H * H),
        pi: false,
        idea: T(
          "Kesim — asoslari $a$ va $b$ bo'lgan trapetsiya; uning balandligi — katetlari $h$ va $H$ bo'lgan uchburchak gipotenuzasi.",
          'Сечение — трапеция с основаниями $a$ и $b$; её высота — гипотенуза треугольника с катетами $h$ и $H$.',
          'The section is a trapezoid with parallel sides $a$ and $b$; its height is the hypotenuse of a triangle with legs $h$ and $H$.',
        ),
        pre: preH,
        formula: 'S^2 = \\left(\\frac{a + b}{2}\\right)^2(h^2 + H^2)',
        sub: `${m}^2\\cdot (${h}^2 + ${H}^2)`,
        verify: `(S(${a} + ${b})/2)**2*((${hv})**2 + ${H}**2)`,
      },
    ],
    traps: [
      [2 * base * H, false],
      [(P * H) / 2, false],
      [P * H + base, false],
      [a * H, false],
      [m * H, false],
      [m * c * H, false],
    ],
  };
}

/** A cone or a cylinder (r, h) melted into a ball of radius R. */
const MELT_CONE: [number, number, number][] = [
  [2, 8, 2],
  [4, 2, 2],
  [3, 12, 3],
  [6, 3, 3],
  [4, 16, 4],
  [8, 4, 4],
  [5, 20, 5],
  [10, 5, 5],
  [6, 24, 6],
  [12, 6, 6],
  [9, 36, 9],
  [18, 9, 9],
  [10, 40, 10],
  [20, 10, 10],
  [12, 48, 12],
  [24, 12, 12],
];
const MELT_CYL: [number, number, number][] = [
  [3, 4, 3],
  [2, 9, 3],
  [6, 8, 6],
  [12, 2, 6],
  [4, 18, 6],
  [3, 32, 6],
  [9, 12, 9],
  [18, 3, 9],
  [6, 27, 9],
  [12, 16, 12],
  [24, 4, 12],
  [8, 36, 12],
];
function melted(r: Rng): Solid {
  const isCone = r.int(0, 1) === 1;
  const [q, h, R] = r.pick(isCone ? MELT_CONE : MELT_CYL);
  const vol = isCone ? (q * q * h) / 3 : q * q * h;
  const volTex = isCone ? `\\frac13\\pi\\cdot ${q}^2\\cdot ${h}` : `\\pi\\cdot ${q}^2\\cdot ${h}`;
  const vv = isCone ? `pi*${q}**2*S(${h})/3` : `pi*${q}**2*S(${h})`;
  const Rv = `(3*(${vv})/(4*pi))**(S(1)/3)`;
  const three = isCone
    ? `\\frac34\\cdot\\frac13\\cdot ${q}^2\\cdot ${h}`
    : `\\frac34\\cdot ${q}^2\\cdot ${h}`;
  const pre = `R^3 = ${three} = ${R ** 3},\\ R = ${R}`;
  return {
    cond: isCone
      ? T(
          `Asos radiusi $${q}$, balandligi $${h}$ bo'lgan metall konus eritilib, shar quyildi.`,
          `Металлический конус с радиусом основания $${q}$ и высотой $${h}$ переплавили в шар.`,
          `A metal cone with base radius $${q}$ and height $${h}$ is melted down and cast into a ball.`,
        )
      : T(
          `Asos radiusi $${q}$, balandligi $${h}$ bo'lgan metall silindr eritilib, shar quyildi.`,
          `Металлический цилиндр с радиусом основания $${q}$ и высотой $${h}$ переплавили в шар.`,
          `A metal cylinder with base radius $${q}$ and height $${h}$ is melted down and cast into a ball.`,
        ),
    asks: [
      {
        rank: 1,
        ask: T('Shar hajmini toping.', 'Найдите объём шара.', 'Find the volume of the ball.'),
        value: vol,
        pi: true,
        idea: T(
          "Eritilganda hajm o'zgarmaydi: shar hajmi dastlabki jism hajmiga teng.",
          'При переплавке объём не меняется: объём шара равен объёму исходного тела.',
          'Melting keeps the volume: the ball has the volume of the original solid.',
        ),
        formula: isCone ? 'V = \\frac13\\pi r^2h' : 'V = \\pi r^2h',
        sub: volTex,
        verify: vv,
      },
      {
        rank: 1,
        ask: T('Shar radiusini toping.', 'Найдите радиус шара.', 'Find the radius of the ball.'),
        value: R,
        pi: false,
        idea: T(
          'Hajmlar teng: $\\frac43\\pi R^3 = V$, bunda $V$ — dastlabki jism hajmi.',
          'Объёмы равны: $\\frac43\\pi R^3 = V$, где $V$ — объём исходного тела.',
          'The volumes are equal: $\\frac43\\pi R^3 = V$, where $V$ is the volume of the original solid.',
        ),
        formula: 'R = \\sqrt[3]{\\frac{3V}{4\\pi}}',
        sub: `\\sqrt[3]{${three}}`,
        verify: Rv,
      },
      {
        rank: 2,
        ask: T(
          'Shar sirtining yuzini toping.',
          'Найдите площадь поверхности шара.',
          'Find the surface area of the ball.',
        ),
        value: 4 * R * R,
        pi: true,
        idea: T(
          "Avval hajmlar tengligidan shar radiusini toping, keyin sirt formulasini qo'llang.",
          'Сначала найдите радиус шара из равенства объёмов, затем примените формулу поверхности.',
          'First find the radius from the equality of the volumes, then use the surface formula.',
        ),
        pre,
        formula: 'S = 4\\pi R^2',
        sub: `4\\pi\\cdot ${R}^2`,
        verify: `4*pi*(${Rv})**2`,
      },
      {
        rank: 2,
        ask: T(
          "Shar o'rniga radiusi $1$ ga teng nechta sharcha quyish mumkin edi?",
          'Сколько шариков радиуса $1$ можно было бы отлить вместо этого шара?',
          'How many balls of radius $1$ could be cast instead of this ball?',
        ),
        value: R ** 3,
        pi: false,
        idea: T(
          "Umumiy hajmni bitta sharcha hajmi $\\frac43\\pi$ ga bo'ling.",
          'Разделите весь объём на объём одного шарика $\\frac43\\pi$.',
          'Divide the total volume by the volume $\\frac43\\pi$ of one small ball.',
        ),
        formula: 'n = \\frac{V}{\\frac43\\pi} = \\frac{3V}{4\\pi}',
        sub: three,
        verify: `(${vv})/(4*pi/3)`,
      },
      {
        rank: 3,
        ask: T(
          "Shu sharga tashqi chizilgan silindrning to'la sirti yuzini toping.",
          'Найдите площадь полной поверхности цилиндра, описанного около этого шара.',
          'Find the total surface area of the cylinder circumscribed about this ball.',
        ),
        value: 6 * R * R,
        pi: true,
        idea: T(
          'Sharga tashqi chizilgan silindrning asos radiusi $R$, balandligi $2R$.',
          'У цилиндра, описанного около шара, радиус основания $R$, а высота $2R$.',
          'A cylinder circumscribed about a ball has base radius $R$ and height $2R$.',
        ),
        pre,
        formula: 'S = 2\\pi R\\cdot 2R + 2\\pi R^2 = 6\\pi R^2',
        sub: `6\\pi\\cdot ${R}^2`,
        verify: `2*pi*(${Rv})*(2*(${Rv})) + 2*pi*(${Rv})**2`,
      },
      {
        rank: 3,
        ask: T(
          "Shu shar markazidan radiusning yarmicha masofadagi tekislik bilan kesim yuzining $4$ ga ko'paytmasini toping.",
          'Плоскость удалена от центра шара на половину радиуса. Найдите площадь сечения, умноженную на $4$.',
          'A plane is at a distance of half the radius from the centre of the ball. Find four times the area of the section.',
        ),
        value: 3 * R * R,
        pi: true,
        idea: T(
          "Kesim — radiusi $\\rho$ bo'lgan doira: $\\rho^2 = R^2 - \\left(\\frac R2\\right)^2 = \\frac34R^2$.",
          'Сечение — круг радиуса $\\rho$: $\\rho^2 = R^2 - \\left(\\frac R2\\right)^2 = \\frac34R^2$.',
          'The section is a disc of radius $\\rho$ with $\\rho^2 = R^2 - \\left(\\frac R2\\right)^2 = \\frac34R^2$.',
        ),
        pre,
        formula: '4S = 4\\pi\\rho^2 = 3\\pi R^2',
        sub: `3\\pi\\cdot ${R}^2`,
        verify: `4*pi*((${Rv})**2 - ((${Rv})/2)**2)`,
      },
    ],
    traps: [
      [R * R, true],
      [isCone ? vol * 3 : vol / 3, true],
      [2 * R * R, true],
      [2 * R, false],
      [R * R, false],
    ],
  };
}

function cube(r: Rng): Solid {
  const a = r.pick([4, 6, 8, 10, 12]);
  const kind = r.int(0, 2);
  const cond = [
    T(`Kub qirrasi $${a}$ ga teng.`, `Ребро куба равно $${a}$.`, `The edge of a cube is $${a}$.`),
    T(
      `Kubning to'la sirti $${6 * a * a}$ ga teng.`,
      `Площадь полной поверхности куба равна $${6 * a * a}$.`,
      `The total surface area of a cube is $${6 * a * a}$.`,
    ),
    T(
      `Kub hajmi $${a ** 3}$ ga teng.`,
      `Объём куба равен $${a ** 3}$.`,
      `The volume of a cube is $${a ** 3}$.`,
    ),
  ][kind]!;
  const av = [`S(${a})`, `sqrt(S(${6 * a * a})/6)`, `S(${a ** 3})**(S(1)/3)`][kind]!;
  const p = [
    {},
    { pre: `a = \\sqrt{\\frac{${6 * a * a}}{6}} = ${a}` },
    { pre: `a = \\sqrt[3]{${a ** 3}} = ${a}` },
  ][kind]!;
  return {
    cond,
    asks: [
      {
        rank: 1,
        ask: T(
          'Kubga ichki chizilgan shar sirtining yuzini toping.',
          'Найдите площадь поверхности шара, вписанного в куб.',
          'Find the surface area of the ball inscribed in the cube.',
        ),
        value: a * a,
        pi: true,
        idea: T(
          'Ichki chizilgan shar diametri kub qirrasiga teng.',
          'Диаметр вписанного шара равен ребру куба.',
          'The diameter of the inscribed ball equals the edge of the cube.',
        ),
        ...p,
        formula: 'S = 4\\pi\\left(\\frac a2\\right)^2 = \\pi a^2',
        sub: `\\pi\\cdot ${a}^2`,
        verify: `4*pi*((${av})/2)**2`,
      },
      {
        rank: 1,
        ask: T(
          'Asoslari kubning qarama-qarshi yoqlariga ichki chizilgan silindr hajmini toping.',
          'Найдите объём цилиндра, основания которого вписаны в противоположные грани куба.',
          'Find the volume of the cylinder whose bases are inscribed in opposite faces of the cube.',
        ),
        value: a ** 3 / 4,
        pi: true,
        idea: T(
          'Silindr radiusi $\\frac a2$, balandligi $a$.',
          'Радиус цилиндра $\\frac a2$, высота $a$.',
          'The cylinder has radius $\\frac a2$ and height $a$.',
        ),
        ...p,
        formula: 'V = \\pi\\left(\\frac a2\\right)^2a',
        sub: `\\pi\\cdot ${a / 2}^2\\cdot ${a}`,
        verify: `pi*((${av})/2)**2*(${av})`,
      },
      {
        rank: 2,
        ask: T(
          'Kubga tashqi chizilgan shar sirtining yuzini toping.',
          'Найдите площадь поверхности шара, описанного около куба.',
          'Find the surface area of the ball circumscribed about the cube.',
        ),
        value: 3 * a * a,
        pi: true,
        idea: T(
          'Tashqi chizilgan shar diametri kub diagonaliga teng: $2R = a\\sqrt3$.',
          'Диаметр описанного шара равен диагонали куба: $2R = a\\sqrt3$.',
          'The diameter of the circumscribed ball equals the diagonal of the cube: $2R = a\\sqrt3$.',
        ),
        ...p,
        formula: 'S = 4\\pi R^2 = 3\\pi a^2',
        sub: `3\\pi\\cdot ${a}^2`,
        verify: `4*pi*(sqrt(3)*(${av})/2)**2`,
      },
      {
        rank: 2,
        ask: T(
          'Asoslari kubning qarama-qarshi yoqlariga tashqi chizilgan silindr hajmini toping.',
          'Найдите объём цилиндра, основания которого описаны около противоположных граней куба.',
          'Find the volume of the cylinder whose bases are circumscribed about opposite faces of the cube.',
        ),
        value: a ** 3 / 2,
        pi: true,
        idea: T(
          'Silindr radiusi — yoq diagonalining yarmi: $r = \\frac{a\\sqrt2}{2}$, balandligi $a$.',
          'Радиус цилиндра — половина диагонали грани: $r = \\frac{a\\sqrt2}{2}$, высота $a$.',
          'The radius is half the diagonal of a face, $r = \\frac{a\\sqrt2}{2}$, and the height is $a$.',
        ),
        ...p,
        formula: 'V = \\pi r^2a = \\frac{\\pi a^3}{2}',
        sub: `\\frac{\\pi\\cdot ${a}^3}{2}`,
        verify: `pi*((${av})*sqrt(2)/2)**2*(${av})`,
      },
      {
        rank: 3,
        ask: T(
          'Kubning barcha qirralariga urinadigan shar sirtining yuzini toping.',
          'Найдите площадь поверхности шара, касающегося всех рёбер куба.',
          'Find the surface area of the ball that touches all the edges of the cube.',
        ),
        value: 2 * a * a,
        pi: true,
        idea: T(
          "Bunday shar qirralarga ularning o'rtasida urinadi, diametri yoq diagonaliga teng: $2R = a\\sqrt2$.",
          'Такой шар касается рёбер в их серединах, его диаметр равен диагонали грани: $2R = a\\sqrt2$.',
          'Such a ball touches the edges at their midpoints; its diameter equals the diagonal of a face: $2R = a\\sqrt2$.',
        ),
        ...p,
        formula: 'S = 4\\pi R^2 = 2\\pi a^2',
        sub: `2\\pi\\cdot ${a}^2`,
        verify: `4*pi*(sqrt(2)*(${av})/2)**2`,
      },
      {
        rank: 3,
        ask: T(
          "Uchlari kub yoqlarining markazlarida bo'lgan oktaedr hajmini toping.",
          'Найдите объём октаэдра с вершинами в центрах граней куба.',
          'Find the volume of the octahedron whose vertices are the centres of the faces of the cube.',
        ),
        value: a ** 3 / 6,
        pi: false,
        idea: T(
          "Oktaedr — umumiy asosli ikki piramida: asosi yuzi $\\frac{a^2}{2}$ bo'lgan kvadrat, har birining balandligi $\\frac a2$.",
          'Октаэдр — две пирамиды с общим основанием: квадрат площади $\\frac{a^2}{2}$, высота каждой $\\frac a2$.',
          'The octahedron is two pyramids with a common square base of area $\\frac{a^2}{2}$, each of height $\\frac a2$.',
        ),
        ...p,
        formula: 'V = 2\\cdot\\frac13\\cdot\\frac{a^2}{2}\\cdot\\frac a2 = \\frac{a^3}{6}',
        sub: `\\frac{${a}^3}{6}`,
        verify: `2*((${av})**2/2)*((${av})/2)/3`,
      },
      {
        rank: 3,
        ask: T(
          "Uchlari kub uchlarida bo'lgan (qirralari yoq diagonallari) muntazam tetraedr hajmining $3$ ga ko'paytmasini toping.",
          'Правильный тетраэдр имеет вершины в вершинах куба (его рёбра — диагонали граней). Найдите его объём, умноженный на $3$.',
          'A regular tetrahedron has its vertices at vertices of the cube (its edges are diagonals of the faces). Find three times its volume.',
        ),
        value: a ** 3,
        pi: false,
        idea: T(
          "Kubdan hajmi $\\frac{a^3}{6}$ bo'lgan to'rtta burchak piramidasi kesiladi, tetraedr qoladi.",
          'От куба отрезаются четыре угловые пирамиды объёма $\\frac{a^3}{6}$, остаётся тетраэдр.',
          'Cutting four corner pyramids of volume $\\frac{a^3}{6}$ off the cube leaves the tetrahedron.',
        ),
        ...p,
        formula: '3V = 3\\left(a^3 - 4\\cdot\\frac{a^3}{6}\\right)',
        sub: `${a}^3`,
        verify: `3*(sqrt(2)*(${av}))**3/(6*sqrt(2))`,
      },
    ],
    traps: [
      [4 * a * a, true],
      [6 * a * a, true],
      [a ** 3, true],
      [a ** 3 / 2, false],
      [(a * a) / 4, true],
    ],
  };
}

/** Truncated cone: radii R > q, height h, slant height l. */
function frustum(r: Rng): Solid {
  const [k, h, l] = r.pick(TRI.filter((t) => t[0] <= 9 && t[2] <= 17));
  const q = r.pick([1, 2, 3, 4, 5, 6]);
  const R = q + k;
  const sq = R * R + R * q + q * q;
  const kind = r.int(0, 1);
  const hv = kind ? `sqrt(${l}**2 - (${R} - ${q})**2)` : `S(${h})`;
  const lv = kind ? `S(${l})` : `sqrt(${h}**2 + (${R} - ${q})**2)`;
  const preH = kind ? { pre: `h = \\sqrt{${l}^2 - ${k}^2} = ${h}` } : {};
  const preL = kind ? {} : { pre: `l = \\sqrt{${h}^2 + ${k}^2} = ${l}` };
  const cond = kind
    ? T(
        `Kesik konus asoslarining radiuslari $${R}$ va $${q}$, yasovchisi $${l}$ ga teng.`,
        `Радиусы оснований усечённого конуса равны $${R}$ и $${q}$, образующая — $${l}$.`,
        `A truncated cone has base radii $${R}$ and $${q}$ and slant height $${l}$.`,
      )
    : T(
        `Kesik konus asoslarining radiuslari $${R}$ va $${q}$, balandligi $${h}$ ga teng.`,
        `Радиусы оснований усечённого конуса равны $${R}$ и $${q}$, высота — $${h}$.`,
        `A truncated cone has base radii $${R}$ and $${q}$ and height $${h}$.`,
      );
  return {
    cond,
    asks: [
      {
        rank: 1,
        ask: ASK.lateral,
        value: (R + q) * l,
        pi: true,
        idea: T(
          "Yasovchi, balandlik va radiuslar ayirmasi to'g'ri burchakli uchburchak hosil qiladi: $l^2 = h^2 + (R - r)^2$.",
          'Образующая, высота и разность радиусов образуют прямоугольный треугольник: $l^2 = h^2 + (R - r)^2$.',
          'The slant height, the height and the difference of the radii form a right triangle: $l^2 = h^2 + (R - r)^2$.',
        ),
        ...preL,
        formula: 'S = \\pi(R + r)l',
        sub: `\\pi(${R} + ${q})\\cdot ${l}`,
        verify: `pi*(${R} + ${q})*(${lv})`,
      },
      {
        rank: 1,
        ask: ASK.axial,
        value: (R + q) * h,
        pi: false,
        idea: T(
          "O'q kesimi — asoslari $2R$ va $2r$, balandligi $h$ bo'lgan teng yonli trapetsiya.",
          'Осевое сечение — равнобедренная трапеция с основаниями $2R$ и $2r$ и высотой $h$.',
          'The axial section is an isosceles trapezoid with bases $2R$ and $2r$ and height $h$.',
        ),
        ...preH,
        formula: 'S = \\frac{2R + 2r}{2}\\cdot h',
        sub: `(${R} + ${q})\\cdot ${h}`,
        verify: `(${R} + ${q})*(${hv})`,
      },
      {
        rank: 2,
        ask: ASK.volume,
        value: (h * sq) / 3,
        pi: true,
        idea: T(
          'Kesik konus hajmi — katta va kichik konuslar hajmlari ayirmasi.',
          'Объём усечённого конуса — разность объёмов большого и малого конусов.',
          'The volume is the difference between the large cone and the small one cut off.',
        ),
        ...preH,
        formula: 'V = \\frac{\\pi h}{3}(R^2 + Rr + r^2)',
        sub: `\\frac{\\pi\\cdot ${h}}{3}(${R}^2 + ${R}\\cdot ${q} + ${q}^2)`,
        verify: `pi*(${hv})*(${R}**2 + ${R}*${q} + ${q}**2)/3`,
      },
      {
        rank: 2,
        ask: ASK.total,
        value: (R + q) * l + R * R + q * q,
        pi: true,
        idea: IDEA.totalRound,
        ...preL,
        formula: 'S = \\pi(R + r)l + \\pi R^2 + \\pi r^2',
        sub: `\\pi(${(R + q) * l} + ${R * R} + ${q * q})`,
        verify: `pi*((${R} + ${q})*(${lv}) + ${R}**2 + ${q}**2)`,
      },
      {
        rank: 3,
        ask: T(
          "Kesik konus hosil qilingan to'liq konusning balandligini toping.",
          'Найдите высоту полного конуса, из которого получен усечённый.',
          'Find the height of the full cone from which the truncated cone was obtained.',
        ),
        value: (h * R) / k,
        pi: false,
        idea: T(
          "Katta va kichik konuslar o'xshash: $\\frac{H}{H - h} = \\frac Rr$.",
          'Большой и малый конусы подобны: $\\frac{H}{H - h} = \\frac Rr$.',
          'The large and the small cones are similar: $\\frac{H}{H - h} = \\frac Rr$.',
        ),
        ...preH,
        formula: 'H = \\frac{hR}{R - r}',
        sub: `\\frac{${h}\\cdot ${R}}{${R} - ${q}}`,
        verify: `(${hv})*${R}/(${R} - ${q})`,
      },
      {
        rank: 3,
        ask: T(
          "Balandlik o'rtasidan o'tuvchi, asoslarga parallel kesim yuzining $4$ ga ko'paytmasini toping.",
          'Сечение параллельно основаниям и проходит через середину высоты. Найдите его площадь, умноженную на $4$.',
          'A section parallel to the bases passes through the midpoint of the height. Find four times its area.',
        ),
        value: (R + q) ** 2,
        pi: true,
        idea: T(
          "Kesim radiusi — o'q kesimidagi trapetsiya o'rta chizig'ining yarmi: $\\rho = \\frac{R + r}{2}$.",
          'Радиус сечения — половина средней линии трапеции в осевом сечении: $\\rho = \\frac{R + r}{2}$.',
          'The radius of the section is half the midline of the axial trapezoid: $\\rho = \\frac{R + r}{2}$.',
        ),
        formula: '4S = 4\\pi\\left(\\frac{R + r}{2}\\right)^2 = \\pi(R + r)^2',
        sub: `\\pi(${R} + ${q})^2`,
        verify: `4*pi*(S(${R} + ${q})/2)**2`,
      },
    ],
    traps: [
      [(R + q) * h, true],
      [h * sq, true],
      [2 * (R + q) * l, true],
      [(R * R - q * q) * h, true],
      [2 * (R + q) * h, false],
      [(R + q) * l + R * R, true],
    ],
  };
}

const SOLIDS = [
  rotatedTriangle,
  cone,
  cylinder,
  pyramid,
  trianglePrism,
  trapezoidPrism,
  melted,
  cube,
  frustum,
];
const set: Template = (r, lv) => {
  for (let i = 0; i < 200; i++) {
    const d = toSet(r, r.pick(SOLIDS)(r), lv);
    if (d) return d;
  }
  throw new Error('ms-solid-sets: no set');
};

const msSolidSets: SkillDef = {
  id: 'ms-solid-sets',
  title: T(
    'Moslashtirish (33–35): bitta jism, uch savol, A–F javoblar',
    'Соответствие (33–35): одно тело, три вопроса, ответы A–F',
    'Matching (33–35): one solid, three questions, answers A–F',
  ),
  theory: T(
    "33–35-topshiriqlarda bitta jism beriladi va u haqda uchta savol so'raladi; javoblar umumiy ro'yxatdan (A–F) tanlanadi, uchtasi ortiqcha. Tartib: 1) chizma chizing va berilganlarni belgilang; 2) hamma savolga kerak bo'ladigan uzunlikni (balandlik, yasovchi, apofema, diagonal) bir marta toping; 3) formulalarni qo'llang. Asosiy formulalar: konus — $V = \\frac13\\pi r^2h$, $S = \\pi rl$, $l^2 = r^2 + h^2$; silindr — $V = \\pi r^2h$, $S = 2\\pi rh$; shar — $V = \\frac43\\pi R^3$, $S = 4\\pi R^2$; piramida — $V = \\frac13S_0h$; to'g'ri prizma — $V = S_0H$, $S = PH$; kesik konus — $V = \\frac{\\pi h}{3}(R^2 + Rr + r^2)$, $S = \\pi(R + r)l$. Uchburchak tomoni atrofida aylansa, umumiy asosli ikki konus hosil bo'ladi. Ortiqcha javoblar odatda tipik xatolar: $\\frac13$ ni unutish, radius o'rniga diametr, yasovchi o'rniga balandlik.",
    'В заданиях 33–35 дано одно тело и три вопроса о нём; ответы выбираются из общего списка (A–F), три из них лишние. Порядок: 1) сделайте чертёж и отметьте данные; 2) один раз найдите длину, нужную для всех вопросов (высоту, образующую, апофему, диагональ); 3) примените формулы. Основные формулы: конус — $V = \\frac13\\pi r^2h$, $S = \\pi rl$, $l^2 = r^2 + h^2$; цилиндр — $V = \\pi r^2h$, $S = 2\\pi rh$; шар — $V = \\frac43\\pi R^3$, $S = 4\\pi R^2$; пирамида — $V = \\frac13S_0h$; прямая призма — $V = S_0H$, $S = PH$; усечённый конус — $V = \\frac{\\pi h}{3}(R^2 + Rr + r^2)$, $S = \\pi(R + r)l$. При вращении треугольника вокруг стороны получаются два конуса с общим основанием. Лишние ответы — обычно типичные ошибки: забыли $\\frac13$, взяли диаметр вместо радиуса или высоту вместо образующей.',
    'Tasks 33–35 describe one solid and ask three questions about it; the answers come from a common list (A–F), three of which are extra. Work in this order: 1) draw the solid and mark the data; 2) find once the length every question needs (height, slant height, apothem, diagonal); 3) apply the formulas. Key formulas: cone $V = \\frac13\\pi r^2h$, $S = \\pi rl$, $l^2 = r^2 + h^2$; cylinder $V = \\pi r^2h$, $S = 2\\pi rh$; ball $V = \\frac43\\pi R^3$, $S = 4\\pi R^2$; pyramid $V = \\frac13S_0h$; right prism $V = S_0H$, $S = PH$; truncated cone $V = \\frac{\\pi h}{3}(R^2 + Rr + r^2)$, $S = \\pi(R + r)l$. Rotating a triangle about a side gives two cones with a common base. The extra answers are usually typical mistakes: a forgotten $\\frac13$, the diameter instead of the radius, the height instead of the slant height.',
  ),
  perLevel: BANK,
  templates: { easy: set, medium: set, hard: set },
};

export const nationalSolidSkills: SkillDef[] = [msSolidSets];
