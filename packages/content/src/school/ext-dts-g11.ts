/**
 * DTS / Milliy sertifikat additions, grade 11 solid geometry: plane sections of a cube, prism and
 * pyramid; frustums of a pyramid and a cone; spheres inscribed in and circumscribed about solids.
 */
import type { SkillDef } from '../gen/types';
import { frac, fracPlain, gcd, cv } from '../gen/text';
import { mc, num, T } from './kit';

/* ---------- small local helpers ---------- */
const S = (s: string) => T(s, s, s);
/** Pythagorean triples (a, b, c) with a² + b² = c² */
const PY: [number, number, number][] = [
  [3, 4, 5],
  [4, 3, 5],
  [6, 8, 10],
  [8, 6, 10],
  [5, 12, 13],
  [12, 5, 13],
  [9, 12, 15],
  [12, 9, 15],
  [8, 15, 17],
  [15, 8, 17],
  [12, 16, 20],
  [16, 12, 20],
  [7, 24, 25],
  [24, 7, 25],
];
/** n/d · \pi in LaTeX */
const piT = (n: number, d = 1) => {
  const f = frac(n, d);
  return `$${cv(f === '1' ? '' : f === '-1' ? '-' : f, '\\pi')}$`;
};
const piS = (n: number, d = 1) => {
  const g = gcd(n, d);
  return d / g === 1 ? `${n / g}*pi` : `Rational(${n / g},${d / g})*pi`;
};
/** n/d · \sqrt{k} in LaTeX (inside $…$) and SymPy */
const radT = (n: number, d: number, k: number) => {
  const f = frac(n, d);
  const root = `\\sqrt{${k}}`;
  return `$${f === '1' ? root : f.startsWith('\\frac') ? `${f}${root}` : `${f}${root}`}$`;
};
const radS = (n: number, d: number, k: number) => {
  const g = gcd(n, d);
  return d / g === 1 ? `${n / g}*sqrt(${k})` : `Rational(${n / g},${d / g})*sqrt(${k})`;
};
const ansFrac = (n: number, d: number) => fracPlain(n, d);

/* =====================================================================
 * Plane sections of polyhedra
 * ===================================================================== */
interface CubeSec {
  uz: string;
  ru: string;
  en: string;
  /** area = (n/d)·a²·√k */
  n: number;
  d: number;
  k: number;
  how: [string, string, string];
  py: (a: number) => string;
}
const CUBE_SECS: CubeSec[] = [
  {
    uz: "$A$, $C$ va $D_1$ uchlardan o'tuvchi",
    ru: 'проходящего через вершины $A$, $C$ и $D_1$',
    en: 'through the vertices $A$, $C$ and $D_1$',
    n: 1,
    d: 2,
    k: 3,
    how: [
      'Kesim — $ACD_1$ uchburchak; uning tomonlari yoqlar diagonallari: $a\\sqrt2$. Demak u teng tomonli.',
      'Сечение — треугольник $ACD_1$; его стороны — диагонали граней, равные $a\\sqrt2$, поэтому он равносторонний.',
      'The section is triangle $ACD_1$; its sides are face diagonals $a\\sqrt2$, so it is equilateral.',
    ],
    py: (a) => `sqrt(3)/4*(${a}*sqrt(2))**2`,
  },
  {
    uz: "$AB$, $AD$ va $AA_1$ qirralarning o'rtalaridan o'tuvchi",
    ru: 'проходящего через середины рёбер $AB$, $AD$ и $AA_1$',
    en: 'through the midpoints of the edges $AB$, $AD$ and $AA_1$',
    n: 1,
    d: 8,
    k: 3,
    how: [
      'Kesim — teng tomonli uchburchak, tomoni yarim qirralar gipotenuzasi: $\\frac{a\\sqrt2}{2}$.',
      'Сечение — равносторонний треугольник со стороной $\\frac{a\\sqrt2}{2}$ (гипотенуза половин рёбер).',
      'The section is an equilateral triangle with side $\\frac{a\\sqrt2}{2}$ (hypotenuse of two half-edges).',
    ],
    py: (a) => `sqrt(3)/4*(${a}*sqrt(2)/2)**2`,
  },
  {
    uz: "$AB$, $BC$, $CC_1$, $C_1D_1$, $D_1A_1$, $A_1A$ qirralarning o'rtalaridan o'tuvchi",
    ru: 'проходящего через середины рёбер $AB$, $BC$, $CC_1$, $C_1D_1$, $D_1A_1$, $A_1A$',
    en: 'through the midpoints of the edges $AB$, $BC$, $CC_1$, $C_1D_1$, $D_1A_1$, $A_1A$',
    n: 3,
    d: 4,
    k: 3,
    how: [
      'Kesim — muntazam oltiburchak, tomoni $\\frac{a\\sqrt2}{2}$; u oltita teng tomonli uchburchakdan iborat.',
      'Сечение — правильный шестиугольник со стороной $\\frac{a\\sqrt2}{2}$; он состоит из шести равносторонних треугольников.',
      'The section is a regular hexagon with side $\\frac{a\\sqrt2}{2}$, made of six equilateral triangles.',
    ],
    py: (a) => `6*sqrt(3)/4*(${a}*sqrt(2)/2)**2`,
  },
  {
    uz: "$AA_1$ va $CC_1$ qirralardan o'tuvchi (diagonal)",
    ru: 'проходящего через рёбра $AA_1$ и $CC_1$ (диагонального)',
    en: 'through the edges $AA_1$ and $CC_1$ (the diagonal section)',
    n: 1,
    d: 1,
    k: 2,
    how: [
      "Kesim — $AA_1C_1C$ to'g'ri to'rtburchak: tomonlari $a$ va $AC=a\\sqrt2$.",
      'Сечение — прямоугольник $AA_1C_1C$ со сторонами $a$ и $AC=a\\sqrt2$.',
      'The section is rectangle $AA_1C_1C$ with sides $a$ and $AC=a\\sqrt2$.',
    ],
    py: (a) => `${a}*${a}*sqrt(2)`,
  },
];

const sections: SkillDef = {
  id: 'g11-sections',
  title: T(
    "Ko'pyoqlarning tekislik bilan kesimlari",
    'Сечения многогранников плоскостью',
    'Plane sections of polyhedra',
  ),
  theory: T(
    `Ko'pyoqning kesimi — kesuvchi tekislik ko'pyoq yoqlaridan kesib olgan ko'pburchak. Kesim yasash qoidalari: 1) bir yoqda yotgan ikki nuqta kesma bilan tutashtiriladi; 2) parallel yoqlarni tekislik parallel to'g'ri chiziqlar bo'yicha kesadi; 3) kesuvchi tekislik qirraga parallel bo'lsa, bu qirra yotgan yoqni unga parallel kesma bo'yicha kesadi; 4) kerak bo'lsa, «izlar» usuli: kesim tekisligi va asos tekisligining kesishish chizig'i yasaladi. Qirrasi $a$ bo'lgan kubning asosiy kesimlari: diagonal kesim ($AA_1C_1C$) — tomonlari $a$ va $a\\sqrt2$ bo'lgan to'g'ri to'rtburchak, yuzi $a^2\\sqrt2$; $A$, $C$, $D_1$ uchlardan o'tuvchi kesim — tomoni $a\\sqrt2$ bo'lgan teng tomonli uchburchak, yuzi $\\frac{\\sqrt3}{4}(a\\sqrt2)^2=\\frac{\\sqrt3}{2}a^2$; bir uchdagi uch qirraning o'rtalaridan o'tuvchi kesim — tomoni $\\frac{a\\sqrt2}{2}$ bo'lgan teng tomonli uchburchak; olti qirraning o'rtalaridan o'tuvchi kesim — muntazam oltiburchak, yuzi $\\frac{3\\sqrt3}{4}a^2$. To'g'ri burchakli parallelepipedda ikki qarama-qarshi yon qirra orqali kesim — to'g'ri to'rtburchak $d\\times h$, bunda $d=\\sqrt{a^2+b^2}$. Piramidaning asosga parallel kesimi asosga o'xshash: tekislik balandlikni uchdan hisoblaganda $k=\\frac{h_1}{h}$ nisbatda kessa, kesim yuzi $S_1=k^2S$, kesilgan kichik piramida hajmi $k^3V$. Muntazam to'rtburchakli piramidaning diagonal kesimi — asosi $a\\sqrt2$ (asos diagonali), balandligi $h$ (piramida balandligi) bo'lgan uchburchak. Muntazam uchburchakli piramidada yon qirra va balandlik orqali kesim: asosi — asos medianasi $\\frac{a\\sqrt3}{2}$, balandligi $h$. Misol: kub qirrasi $4$, tekislik $A$, $C$ va $BB_1$ ning $BM=1$ nuqtasi $M$ dan o'tadi. $AC=4\\sqrt2$, $O$ — $AC$ o'rtasi, $BO=2\\sqrt2$, $MO=\\sqrt{8+1}=3$ ($MO\\perp AC$), $S=\\frac12\\cdot4\\sqrt2\\cdot3=6\\sqrt2$. Tipik xatolar: kesim yuzini chiziqli nisbatga ko'paytirish ($k^2$ o'rniga $k$); kesim uchburchagi balandligi o'rniga qirrani olish; kubning yoq diagonalini $a\\sqrt3$ deb hisoblash (bu fazoviy diagonal).`,
    `Сечение многогранника — многоугольник, который секущая плоскость высекает на его гранях. Правила построения: 1) две точки одной грани соединяют отрезком; 2) параллельные грани плоскость пересекает по параллельным прямым; 3) если секущая плоскость параллельна ребру, то грань, содержащую это ребро, она пересекает по параллельному ему отрезку; 4) при необходимости — метод следов: строят линию пересечения секущей плоскости с плоскостью основания. Основные сечения куба с ребром $a$: диагональное ($AA_1C_1C$) — прямоугольник со сторонами $a$ и $a\\sqrt2$, площадь $a^2\\sqrt2$; через вершины $A$, $C$, $D_1$ — равносторонний треугольник со стороной $a\\sqrt2$, площадь $\\frac{\\sqrt3}{4}(a\\sqrt2)^2=\\frac{\\sqrt3}{2}a^2$; через середины трёх рёбер при одной вершине — равносторонний треугольник со стороной $\\frac{a\\sqrt2}{2}$; через середины шести рёбер — правильный шестиугольник площадью $\\frac{3\\sqrt3}{4}a^2$. В прямоугольном параллелепипеде сечение через два противоположных боковых ребра — прямоугольник $d\\times h$, где $d=\\sqrt{a^2+b^2}$. Сечение пирамиды, параллельное основанию, подобно основанию: если плоскость делит высоту так, что от вершины $k=\\frac{h_1}{h}$, то площадь сечения $S_1=k^2S$, а объём отсечённой пирамиды $k^3V$. Диагональное сечение правильной четырёхугольной пирамиды — треугольник с основанием $a\\sqrt2$ (диагональ основания) и высотой $h$ (высота пирамиды). В правильной треугольной пирамиде сечение через боковое ребро и высоту: основание — медиана основания $\\frac{a\\sqrt3}{2}$, высота $h$. Пример: ребро куба $4$, плоскость проходит через $A$, $C$ и точку $M$ ребра $BB_1$ с $BM=1$. $AC=4\\sqrt2$, $O$ — середина $AC$, $BO=2\\sqrt2$, $MO=\\sqrt{8+1}=3$ ($MO\\perp AC$), $S=\\frac12\\cdot4\\sqrt2\\cdot3=6\\sqrt2$. Типичные ошибки: умножать площадь на линейное отношение ($k$ вместо $k^2$); брать ребро вместо высоты треугольника сечения; считать диагональ грани куба равной $a\\sqrt3$ (это диагональ куба).`,
    `A section of a polyhedron is the polygon a cutting plane carves out of its faces. Construction rules: 1) join two points lying in the same face; 2) the plane cuts parallel faces along parallel lines; 3) if the plane is parallel to an edge, it cuts each face containing that edge along a parallel segment; 4) if needed, use traces: construct the line where the cutting plane meets the plane of the base. Main sections of a cube with edge $a$: the diagonal section ($AA_1C_1C$) is a rectangle $a\\times a\\sqrt2$ with area $a^2\\sqrt2$; the section through $A$, $C$, $D_1$ is an equilateral triangle with side $a\\sqrt2$ and area $\\frac{\\sqrt3}{4}(a\\sqrt2)^2=\\frac{\\sqrt3}{2}a^2$; through the midpoints of three edges at one vertex — an equilateral triangle with side $\\frac{a\\sqrt2}{2}$; through the midpoints of six edges — a regular hexagon of area $\\frac{3\\sqrt3}{4}a^2$. In a rectangular box the section through two opposite lateral edges is a rectangle $d\\times h$ with $d=\\sqrt{a^2+b^2}$. A section of a pyramid parallel to the base is similar to the base: if it cuts the height at ratio $k=\\frac{h_1}{h}$ from the apex, its area is $S_1=k^2S$ and the small pyramid cut off has volume $k^3V$. The diagonal section of a regular square pyramid is a triangle with base $a\\sqrt2$ (the base diagonal) and height $h$ (the pyramid height). In a regular triangular pyramid the section through a lateral edge and the height has base equal to the median of the base $\\frac{a\\sqrt3}{2}$ and height $h$. Example: a cube with edge $4$ is cut by the plane through $A$, $C$ and the point $M$ of $BB_1$ with $BM=1$. $AC=4\\sqrt2$; $O$ is the midpoint of $AC$, $BO=2\\sqrt2$, $MO=\\sqrt{8+1}=3$ ($MO\\perp AC$), $S=\\frac12\\cdot4\\sqrt2\\cdot3=6\\sqrt2$. Typical mistakes: scaling an area by the linear ratio ($k$ instead of $k^2$); using an edge instead of the height of the section triangle; taking the face diagonal of a cube as $a\\sqrt3$ (that is the space diagonal).`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [a, b, d] = r.pick(PY.slice(0, 10));
        const h = r.int(2, 12);
        return num(
          T(
            `To'g'ri burchakli parallelepipedning asos tomonlari $${a}$ va $${b}$, balandligi $${h}$. Ikki qarama-qarshi yon qirrasidan o'tuvchi diagonal kesim yuzini toping.`,
            `Стороны основания прямоугольного параллелепипеда $${a}$ и $${b}$, высота $${h}$. Найдите площадь диагонального сечения, проходящего через два противоположных боковых ребра.`,
            `A rectangular box has base sides $${a}$ and $${b}$ and height $${h}$. Find the area of the diagonal section through two opposite lateral edges.`,
          ),
          d * h,
          [
            T(
              `Kesim — to'g'ri to'rtburchak: bir tomoni yon qirra $${h}$, ikkinchisi asos diagonali.`,
              `Сечение — прямоугольник: одна сторона — боковое ребро $${h}$, другая — диагональ основания.`,
              `The section is a rectangle: one side is the lateral edge $${h}$, the other is the base diagonal.`,
            ),
            S(`$d=\\sqrt{${a}^2+${b}^2}=\\sqrt{${a * a + b * b}}=${d}$`),
            S(`$S=${d}\\cdot ${h}=${d * h}$`),
          ],
          [
            T(
              `Kesim — to'g'ri to'rtburchak: bir tomoni yon qirra $${h}$, ikkinchisi $${a}\\times${b}$ asosning diagonali.`,
              `Сечение — прямоугольник: одна сторона — боковое ребро $${h}$, другая — диагональ основания $${a}\\times${b}$.`,
              `The section is a rectangle: one side is the lateral edge $${h}$, the other is the diagonal of the $${a}\\times${b}$ base.`,
            ),
            S(`$d=\\sqrt{${a}^2+${b}^2}=\\sqrt{${a * a + b * b}}$`),
            S(`$d=${d}$, $S=d\\cdot ${h}$`),
          ],
          `sqrt(${a}**2+${b}**2)*${h}`,
        );
      }
      if (kind === 1) {
        const m = r.int(1, 4);
        const n = r.int(1, 4);
        const s = m + n;
        const Sb = s * s * r.int(1, 6);
        const ans = (Sb * m * m) / (s * s);
        return num(
          T(
            `Piramida asosining yuzi $${Sb}$. Asosga parallel tekislik piramida balandligini uchidan hisoblaganda $${m}:${n}$ nisbatda bo'ladi. Kesim yuzini toping.`,
            `Площадь основания пирамиды равна $${Sb}$. Плоскость, параллельная основанию, делит высоту в отношении $${m}:${n}$, считая от вершины. Найдите площадь сечения.`,
            `A pyramid has base area $${Sb}$. A plane parallel to the base divides the height in the ratio $${m}:${n}$ counting from the apex. Find the area of the section.`,
          ),
          ans,
          [
            T(
              `Kesim asosga o'xshash, o'xshashlik koeffitsiyenti $k=\\frac{${m}}{${m}+${n}}=${frac(m, s)}$.`,
              `Сечение подобно основанию с коэффициентом $k=\\frac{${m}}{${m}+${n}}=${frac(m, s)}$.`,
              `The section is similar to the base with ratio $k=\\frac{${m}}{${m}+${n}}=${frac(m, s)}$.`,
            ),
            T(
              `Yuzlar nisbati $k^2$: $S_1=${Sb}\\cdot\\left(${frac(m, s)}\\right)^2=${ans}$.`,
              `Площади относятся как $k^2$: $S_1=${Sb}\\cdot\\left(${frac(m, s)}\\right)^2=${ans}$.`,
              `Areas scale by $k^2$: $S_1=${Sb}\\cdot\\left(${frac(m, s)}\\right)^2=${ans}$.`,
            ),
          ],
          [
            T(
              `Parallel kesim yuzi $${Sb}$ bo'lgan asosga o'xshash ko'pburchak.`,
              `Параллельное сечение — многоугольник, подобный основанию площади $${Sb}$.`,
              `A parallel section is a polygon similar to the base of area $${Sb}$.`,
            ),
            T(
              `O'xshashlik koeffitsiyenti — uchdan kesimgacha masofaning butun balandlikka nisbati: $k=\\frac{${m}}{${m}+${n}}$.`,
              `Коэффициент подобия — отношение расстояния от вершины до сечения ко всей высоте: $k=\\frac{${m}}{${m}+${n}}$.`,
              `The ratio is the distance from the apex to the section over the whole height: $k=\\frac{${m}}{${m}+${n}}$.`,
            ),
            T(
              `Yuz chiziqli o'lchamning kvadratiga proporsional: $S_1=${Sb}\\cdot\\left(${frac(m, s)}\\right)^2$.`,
              `Площадь пропорциональна квадрату линейного размера: $S_1=${Sb}\\cdot\\left(${frac(m, s)}\\right)^2$.`,
              `Area is proportional to the square of a length: $S_1=${Sb}\\cdot\\left(${frac(m, s)}\\right)^2$.`,
            ),
          ],
          `${Sb}*Rational(${m},${s})**2`,
        );
      }
      const a = r.int(2, 12);
      return mc(
        T(
          `Kubning qirrasi $${a}$. Uning $AA_1$ va $CC_1$ qirralaridan o'tuvchi diagonal kesimi yuzini toping.`,
          `Ребро куба равно $${a}$. Найдите площадь его диагонального сечения, проходящего через рёбра $AA_1$ и $CC_1$.`,
          `A cube has edge $${a}$. Find the area of its diagonal section through the edges $AA_1$ and $CC_1$.`,
        ),
        radT(a * a, 1, 2),
        [
          `$${a * a}$`,
          radT(a * a, 1, 3),
          `$${2 * a * a}$`,
          radT(a * a, 2, 2),
          radT(2 * a * a, 1, 2),
        ],
        [
          T(
            `Kesim — $AA_1C_1C$ to'g'ri to'rtburchak, tomonlari $AA_1=${a}$ va $AC$.`,
            `Сечение — прямоугольник $AA_1C_1C$ со сторонами $AA_1=${a}$ и $AC$.`,
            `The section is rectangle $AA_1C_1C$ with sides $AA_1=${a}$ and $AC$.`,
          ),
          S(`$AC=${a}\\sqrt2$ (yoq diagonali / диагональ грани / face diagonal)`),
          S(`$S=${a}\\cdot ${a}\\sqrt2=${a * a}\\sqrt2$`),
        ],
        [
          T(
            `Kesim $AA_1C_1C$ qanday to'rtburchak? Uning bir tomoni $AA_1=${a}$.`,
            `Какой четырёхугольник $AA_1C_1C$ получается в сечении? Одна его сторона $AA_1=${a}$.`,
            `What kind of quadrilateral is the section $AA_1C_1C$? One side is $AA_1=${a}$.`,
          ),
          T(
            `Ikkinchi tomon $AC$ — tomoni $${a}$ bo'lgan kvadrat diagonali, u $\\sqrt2$ marta uzun.`,
            `Вторая сторона $AC$ — диагональ квадрата со стороной $${a}$, она в $\\sqrt2$ раз длиннее.`,
            `The other side $AC$ is the diagonal of a square with side $${a}$, $\\sqrt2$ times longer.`,
          ),
          T(
            `$S=${a}\\cdot ${a}\\sqrt2$; yoq diagonalini fazoviy diagonal $${a}\\sqrt3$ bilan adashtirmang.`,
            `$S=${a}\\cdot ${a}\\sqrt2$; не путайте диагональ грани с диагональю куба $${a}\\sqrt3$.`,
            `$S=${a}\\cdot ${a}\\sqrt2$; do not confuse the face diagonal with the space diagonal $${a}\\sqrt3$.`,
          ),
        ],
        `${a}*${a}*sqrt(2)`,
        radS(a * a, 1, 2),
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.pick([2, 4, 6, 8, 10, 12]);
        const sec = r.pick(CUBE_SECS.slice(0, 3));
        const opt = (s: CubeSec) => radT(s.n * a * a, s.d, s.k);
        const others = CUBE_SECS.filter((s) => s !== sec).map(opt);
        return mc(
          T(
            `$ABCDA_1B_1C_1D_1$ kubning qirrasi $${a}$. Kubning ${sec.uz} tekislik bilan kesimi yuzini toping.`,
            `Ребро куба $ABCDA_1B_1C_1D_1$ равно $${a}$. Найдите площадь сечения куба плоскостью, ${sec.ru}.`,
            `The cube $ABCDA_1B_1C_1D_1$ has edge $${a}$. Find the area of its section by the plane ${sec.en}.`,
          ),
          opt(sec),
          [
            ...others,
            radT(sec.n * a * a, sec.d, 2),
            `$${frac(sec.n * a * a, sec.d)}$`,
            radT(2 * sec.n * a * a, sec.d, sec.k),
          ],
          [
            T(...sec.how),
            T(
              `Teng tomonli uchburchak yuzi $\\frac{\\sqrt3}{4}t^2$ ($t$ — tomon)${sec.d === 4 ? '; oltiburchak — oltita shunday uchburchak' : ''}.`,
              `Площадь равностороннего треугольника $\\frac{\\sqrt3}{4}t^2$ ($t$ — сторона)${sec.d === 4 ? '; шестиугольник — шесть таких треугольников' : ''}.`,
              `An equilateral triangle with side $t$ has area $\\frac{\\sqrt3}{4}t^2$${sec.d === 4 ? '; the hexagon is six such triangles' : ''}.`,
            ),
            S(`$S=${opt(sec).slice(1, -1)}$`),
          ],
          [
            T(
              `Avval kesim qanday ko'pburchak ekanini aniqlang: uning tomonlari qirrasi $${a}$ bo'lgan kub yoqlarida yotadi.`,
              `Сначала определите, какой многоугольник получается в сечении: его стороны лежат в гранях куба с ребром $${a}$.`,
              `First decide which polygon the section is: its sides lie in the faces of the cube with edge $${a}$.`,
            ),
            T(
              `Har bir tomon — yoqdagi to'g'ri burchakli uchburchak gipotenuzasi: $t=${sec === CUBE_SECS[0] ? a : a / 2 === 1 ? '' : a / 2}\\sqrt2$.`,
              `Каждая сторона — гипотенуза прямоугольного треугольника на грани: $t=${sec === CUBE_SECS[0] ? a : a / 2 === 1 ? '' : a / 2}\\sqrt2$.`,
              `Each side is the hypotenuse of a right triangle in a face: $t=${sec === CUBE_SECS[0] ? a : a / 2 === 1 ? '' : a / 2}\\sqrt2$.`,
            ),
            T(
              `Teng tomonli uchburchak yuzi $\\frac{\\sqrt3}{4}t^2$${sec.d === 4 ? ', oltiburchakda oltita shunday uchburchak' : ''}; $t^2=${sec === CUBE_SECS[0] ? 2 * a * a : (a * a) / 2}$.`,
              `Площадь равностороннего треугольника $\\frac{\\sqrt3}{4}t^2$${sec.d === 4 ? ', в шестиугольнике шесть таких треугольников' : ''}; $t^2=${sec === CUBE_SECS[0] ? 2 * a * a : (a * a) / 2}$.`,
              `An equilateral triangle has area $\\frac{\\sqrt3}{4}t^2$${sec.d === 4 ? ', the hexagon has six of them' : ''}; $t^2=${sec === CUBE_SECS[0] ? 2 * a * a : (a * a) / 2}$.`,
            ),
          ],
          sec.py(a),
          radS(sec.n * a * a, sec.d, sec.k),
        );
      }
      if (kind === 1) {
        const [m, h, l] = r.pick(PY);
        return num(
          T(
            `Muntazam to'rtburchakli piramida asosining diagonali $${2 * m}$, yon qirrasi $${l}$. Piramidaning diagonal kesimi (uch va asosning ikki qarama-qarshi uchidan o'tuvchi) yuzini toping.`,
            `Диагональ основания правильной четырёхугольной пирамиды равна $${2 * m}$, боковое ребро $${l}$. Найдите площадь диагонального сечения (через вершину и две противоположные вершины основания).`,
            `A regular square pyramid has base diagonal $${2 * m}$ and lateral edge $${l}$. Find the area of its diagonal section (through the apex and two opposite base vertices).`,
          ),
          m * h,
          [
            T(
              `Kesim — teng yonli uchburchak: asosi $${2 * m}$, yon tomonlari $${l}$; uning balandligi — piramida balandligi.`,
              `Сечение — равнобедренный треугольник с основанием $${2 * m}$ и боковыми сторонами $${l}$; его высота — высота пирамиды.`,
              `The section is an isosceles triangle with base $${2 * m}$ and legs $${l}$; its height is the pyramid height.`,
            ),
            S(`$h=\\sqrt{${l}^2-${m}^2}=\\sqrt{${l * l - m * m}}=${h}$`),
            S(`$S=\\frac12\\cdot ${2 * m}\\cdot ${h}=${m * h}$`),
          ],
          [
            T(
              `Kesim — asosi $${2 * m}$, yon tomonlari $${l}$ bo'lgan teng yonli uchburchak; uning balandligi nima?`,
              `Сечение — равнобедренный треугольник с основанием $${2 * m}$ и боковыми сторонами $${l}$; что является его высотой?`,
              `The section is an isosceles triangle with base $${2 * m}$ and legs $${l}$; what is its height?`,
            ),
            T(
              `Piramida balandligi diagonallar kesishgan nuqtaga tushadi: yarim diagonal $${m}$, gipotenuza — yon qirra $${l}$.`,
              `Высота пирамиды падает в точку пересечения диагоналей: половина диагонали $${m}$, гипотенуза — боковое ребро $${l}$.`,
              `The pyramid height drops to where the diagonals meet: half the diagonal is $${m}$, the hypotenuse is the lateral edge $${l}$.`,
            ),
            S(`$h=\\sqrt{${l}^2-${m}^2}=${h}$, $S=\\frac12\\cdot ${2 * m}\\cdot h$`),
          ],
          `Rational(1,2)*${2 * m}*sqrt(${l}**2-${m}**2)`,
        );
      }
      for (;;) {
        const [p, q, c] = r.pick(PY);
        const H = r.int(1, 12);
        const s2 = p * p * q * q + c * c * H * H;
        const s = Math.round(Math.sqrt(s2));
        if (s * s !== s2) continue;
        const area = s / 2;
        return num(
          T(
            `To'g'ri prizmaning asosi — katetlari $AC=${p}$, $BC=${q}$ bo'lgan to'g'ri burchakli $ABC$ uchburchak, yon qirrasi $${H}$. Prizmaning $AB$ va $C_1$ dan o'tuvchi kesimi yuzini toping.`,
            `Основание прямой призмы — прямоугольный треугольник $ABC$ с катетами $AC=${p}$, $BC=${q}$, боковое ребро $${H}$. Найдите площадь сечения призмы плоскостью, проходящей через $AB$ и $C_1$.`,
            `A right prism has as base the right triangle $ABC$ with legs $AC=${p}$, $BC=${q}$ and lateral edge $${H}$. Find the area of the section through $AB$ and $C_1$.`,
          ),
          area,
          [
            T(
              `$AB=${c}$. $C$ dan $AB$ ga balandlik $CK=\\frac{${p}\\cdot ${q}}{${c}}=${frac(p * q, c)}$.`,
              `$AB=${c}$. Высота из $C$ на $AB$: $CK=\\frac{${p}\\cdot ${q}}{${c}}=${frac(p * q, c)}$.`,
              `$AB=${c}$. The height from $C$ to $AB$ is $CK=\\frac{${p}\\cdot ${q}}{${c}}=${frac(p * q, c)}$.`,
            ),
            T(
              `Uch perpendikulyar teoremasiga ko'ra $C_1K\\perp AB$: $C_1K=\\sqrt{CK^2+${H}^2}=${frac(s, c)}$.`,
              `По теореме о трёх перпендикулярах $C_1K\\perp AB$: $C_1K=\\sqrt{CK^2+${H}^2}=${frac(s, c)}$.`,
              `By the three-perpendicular theorem $C_1K\\perp AB$: $C_1K=\\sqrt{CK^2+${H}^2}=${frac(s, c)}$.`,
            ),
            S(`$S=\\frac12\\cdot ${c}\\cdot ${frac(s, c)}=${frac(s, 2)}$`),
          ],
          [
            T(
              `Kesim — $ABC_1$ uchburchak; uning asosi $AB=\\sqrt{${p}^2+${q}^2}$.`,
              `Сечение — треугольник $ABC_1$ с основанием $AB=\\sqrt{${p}^2+${q}^2}$.`,
              `The section is triangle $ABC_1$ with base $AB=\\sqrt{${p}^2+${q}^2}$.`,
            ),
            T(
              `$C_1$ dan $AB$ ga balandlik $C$ dan tushirilgan $CK=\\frac{${p}\\cdot ${q}}{AB}$ bilan bir nuqtaga tushadi.`,
              `Высота из $C_1$ на $AB$ падает в ту же точку, что и высота $CK=\\frac{${p}\\cdot ${q}}{AB}$ из $C$.`,
              `The height from $C_1$ to $AB$ meets $AB$ at the foot of $CK=\\frac{${p}\\cdot ${q}}{AB}$ from $C$.`,
            ),
            S(`$AB=${c}$, $CK=${frac(p * q, c)}$, $C_1K=\\sqrt{CK^2+${H}^2}$`),
          ],
          `Rational(1,2)*${c}*sqrt((Rational(${p * q},${c}))**2+${H}**2)`,
          ansFrac(s, 2),
        );
      }
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const m = r.int(1, 3);
        const n = r.int(1, 3);
        const s = m + n;
        const V = s * s * s * r.int(1, 3);
        const small = (V * m * m * m) / (s * s * s);
        return num(
          T(
            `Piramida hajmi $${V}$. Asosga parallel tekislik balandlikni uchidan hisoblaganda $${m}:${n}$ nisbatda bo'ladi. Hosil bo'lgan kesik piramida (pastki qism) hajmini toping.`,
            `Объём пирамиды равен $${V}$. Плоскость, параллельная основанию, делит высоту в отношении $${m}:${n}$, считая от вершины. Найдите объём получившейся усечённой пирамиды (нижней части).`,
            `A pyramid has volume $${V}$. A plane parallel to the base divides the height in the ratio $${m}:${n}$ from the apex. Find the volume of the resulting frustum (the lower part).`,
          ),
          V - small,
          [
            T(
              `Kesilgan kichik piramida berilganiga o'xshash, $k=${frac(m, s)}$.`,
              `Отсечённая пирамида подобна данной с $k=${frac(m, s)}$.`,
              `The small pyramid cut off is similar to the given one with $k=${frac(m, s)}$.`,
            ),
            S(`$V_1=k^3V=${V}\\cdot\\left(${frac(m, s)}\\right)^3=${small}$`),
            S(`$V_2=${V}-${small}=${V - small}$`),
          ],
          [
            T(
              `Uchdagi kichik piramida butun piramidaga o'xshash, $k=\\frac{${m}}{${m}+${n}}$.`,
              `Маленькая пирамида у вершины подобна всей пирамиде с $k=\\frac{${m}}{${m}+${n}}$.`,
              `The small pyramid at the apex is similar to the whole one with $k=\\frac{${m}}{${m}+${n}}$.`,
            ),
            T(
              `Hajmlar $k^3$ ga proporsional: $V_1=${V}\\cdot\\left(${frac(m, s)}\\right)^3$.`,
              `Объёмы относятся как $k^3$: $V_1=${V}\\cdot\\left(${frac(m, s)}\\right)^3$.`,
              `Volumes scale by $k^3$: $V_1=${V}\\cdot\\left(${frac(m, s)}\\right)^3$.`,
            ),
            T(
              `$V_1=${small}$; pastki qism — $${V}$ dan $V_1$ ning ayirmasi.`,
              `$V_1=${small}$; нижняя часть — разность $${V}$ и $V_1$.`,
              `$V_1=${small}$; the lower part is $${V}$ minus $V_1$.`,
            ),
          ],
          `${V}-${V}*Rational(${m},${s})**3`,
        );
      }
      if (kind === 1) {
        const [a, t, mo] = r.pick([
          [4, 1, 3],
          [8, 2, 6],
          [8, 7, 9],
          [12, 3, 9],
          [12, 7, 11],
          [16, 4, 12],
          [20, 5, 15],
        ] as [number, number, number][]);
        const coef = (a * mo) / 2;
        return mc(
          T(
            `$ABCDA_1B_1C_1D_1$ kubning qirrasi $${a}$. $M$ nuqta $BB_1$ qirrada, $BM=${t}$. Kubning $A$, $C$, $M$ nuqtalardan o'tuvchi kesimi yuzini toping.`,
            `Ребро куба $ABCDA_1B_1C_1D_1$ равно $${a}$. Точка $M$ лежит на ребре $BB_1$, $BM=${t}$. Найдите площадь сечения куба плоскостью $ACM$.`,
            `The cube $ABCDA_1B_1C_1D_1$ has edge $${a}$. Point $M$ lies on $BB_1$ with $BM=${t}$. Find the area of the section through $A$, $C$ and $M$.`,
          ),
          radT(coef, 1, 2),
          [radT(a * mo, 1, 2), radT(a * t, 2, 2), `$${coef}$`, radT(a * a, 2, 2), radT(coef, 1, 3)],
          [
            T(
              `Kesim — teng yonli $ACM$ uchburchak ($AM=CM$). $AC=${a}\\sqrt2$, $O$ — $AC$ o'rtasi, $BO=${a / 2}\\sqrt2$.`,
              `Сечение — равнобедренный треугольник $ACM$ ($AM=CM$). $AC=${a}\\sqrt2$, $O$ — середина $AC$, $BO=${a / 2}\\sqrt2$.`,
              `The section is the isosceles triangle $ACM$ ($AM=CM$). $AC=${a}\\sqrt2$; $O$ is the midpoint of $AC$, $BO=${a / 2}\\sqrt2$.`,
            ),
            T(
              `$MO\\perp AC$, $\\triangle MBO$ to'g'ri burchakli: $MO=\\sqrt{${(a * a) / 2}+${t * t}}=${mo}$.`,
              `$MO\\perp AC$, $\\triangle MBO$ прямоугольный: $MO=\\sqrt{${(a * a) / 2}+${t * t}}=${mo}$.`,
              `$MO\\perp AC$ and $\\triangle MBO$ is right-angled: $MO=\\sqrt{${(a * a) / 2}+${t * t}}=${mo}$.`,
            ),
            S(`$S=\\frac12\\cdot ${a}\\sqrt2\\cdot ${mo}=${coef}\\sqrt2$`),
          ],
          [
            T(
              `Kesim — $ACM$ uchburchak: $AM=CM$ (ikkalasi ham $${a}$ va $${t}$ katetli uchburchak gipotenuzasi), $AC=${a}\\sqrt2$.`,
              `Сечение — треугольник $ACM$: $AM=CM$ (обе — гипотенузы треугольников с катетами $${a}$ и $${t}$), $AC=${a}\\sqrt2$.`,
              `The section is triangle $ACM$: $AM=CM$ (both are hypotenuses of triangles with legs $${a}$ and $${t}$), $AC=${a}\\sqrt2$.`,
            ),
            T(
              `Teng yonli uchburchakda balandlik $MO$ asos o'rtasi $O$ ga tushadi; $BO=${a / 2}\\sqrt2$, $BM=${t}$.`,
              `В равнобедренном треугольнике высота $MO$ падает в середину $O$ основания; $BO=${a / 2}\\sqrt2$, $BM=${t}$.`,
              `In an isosceles triangle the height $MO$ hits the midpoint $O$ of the base; $BO=${a / 2}\\sqrt2$, $BM=${t}$.`,
            ),
            S(`$MO=\\sqrt{${(a * a) / 2}+${t * t}}=${mo}$`),
          ],
          `Rational(1,2)*${a}*sqrt(2)*sqrt(Rational(${a * a},2)+${t * t})`,
          radS(coef, 1, 2),
        );
      }
      const a = r.int(2, 12);
      const H = r.int(2, 12);
      return mc(
        T(
          `Muntazam uchburchakli piramida $SABC$ asosining tomoni $${a}$, balandligi $${H}$. Piramidaning $SA$ yon qirrasi va balandligi orqali o'tuvchi kesimi yuzini toping.`,
          `Сторона основания правильной треугольной пирамиды $SABC$ равна $${a}$, высота $${H}$. Найдите площадь сечения, проходящего через боковое ребро $SA$ и высоту пирамиды.`,
          `A regular triangular pyramid $SABC$ has base side $${a}$ and height $${H}$. Find the area of the section through the lateral edge $SA$ and the height.`,
        ),
        radT(a * H, 4, 3),
        [
          radT(a * H, 2, 3),
          radT(a * H, 4, 2),
          `$${frac(a * H, 2)}$`,
          radT(a * H, 1, 3),
          radT(a * H, 6, 3),
        ],
        [
          T(
            `Balandlik asos markazi $O$ ga tushadi; $AO$ davomi $BC$ ning o'rtasi $K$ dan o'tadi. Kesim — $SAK$ uchburchak.`,
            `Высота падает в центр $O$ основания; продолжение $AO$ проходит через середину $K$ стороны $BC$. Сечение — треугольник $SAK$.`,
            `The height lands at the centre $O$; the line $AO$ passes through the midpoint $K$ of $BC$. The section is triangle $SAK$.`,
          ),
          T(
            `$AK$ — asos medianasi: $AK=\\frac{${a}\\sqrt3}{2}$; $SO=${H}$ — $SAK$ uchburchak balandligi.`,
            `$AK$ — медиана основания: $AK=\\frac{${a}\\sqrt3}{2}$; $SO=${H}$ — высота треугольника $SAK$.`,
            `$AK$ is a median of the base: $AK=\\frac{${a}\\sqrt3}{2}$; $SO=${H}$ is the height of triangle $SAK$.`,
          ),
          S(
            `$S=\\frac12\\cdot\\frac{${a}\\sqrt3}{2}\\cdot ${H}=${radT(a * H, 4, 3).slice(1, -1)}$`,
          ),
        ],
        [
          T(
            `Kesim tekisligi $S$, $A$ va asos markazidan o'tadi, $BC$ ni o'rtasi $K$ da kesadi: kesim — $SAK$.`,
            `Плоскость сечения проходит через $S$, $A$ и центр основания и пересекает $BC$ в середине $K$: сечение — $SAK$.`,
            `The plane passes through $S$, $A$ and the centre of the base and cuts $BC$ at its midpoint $K$: the section is $SAK$.`,
          ),
          T(
            `$AK$ — tomoni $${a}$ bo'lgan muntazam uchburchak medianasi: $AK=\\frac{${a}\\sqrt3}{2}$.`,
            `$AK$ — медиана правильного треугольника со стороной $${a}$: $AK=\\frac{${a}\\sqrt3}{2}$.`,
            `$AK$ is a median of the equilateral triangle with side $${a}$: $AK=\\frac{${a}\\sqrt3}{2}$.`,
          ),
          T(
            `$SAK$ uchburchagining balandligi — piramida balandligi $SO=${H}$: $S=\\frac12\\cdot AK\\cdot ${H}$.`,
            `Высота треугольника $SAK$ — высота пирамиды $SO=${H}$: $S=\\frac12\\cdot AK\\cdot ${H}$.`,
            `The height of triangle $SAK$ is the pyramid height $SO=${H}$: $S=\\frac12\\cdot AK\\cdot ${H}$.`,
          ),
        ],
        `Rational(1,2)*${a}*sqrt(3)/2*${H}`,
        radS(a * H, 4, 3),
      );
    },
  },
};

/* =====================================================================
 * Frustums of a pyramid and a cone
 * ===================================================================== */
const frustum: SkillDef = {
  id: 'g11-frustum',
  title: T(
    'Kesik piramida va kesik konus',
    'Усечённая пирамида и усечённый конус',
    'Frustums of a pyramid and a cone',
  ),
  theory: T(
    `Kesik piramida — piramidaning asosi va asosga parallel kesim orasidagi qismi. Uning ikki asosi o'xshash ko'pburchaklar, yon yoqlari — trapetsiyalar, balandligi $h$ — asoslar orasidagi masofa. Hajmi: $V=\\frac h3\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)$, bu yerda $S_1$, $S_2$ — asoslar yuzlari. Muntazam kesik piramidada yon yoqlar teng teng yonli trapetsiyalar, ularning balandligi — apofema $m$; yon sirt $S_{yon}=\\frac12(P_1+P_2)\\,m$. Muntazam to'rtburchakli kesik piramidada (asos tomonlari $a>b$): apofema $m^2=h^2+\\left(\\frac{a-b}{2}\\right)^2$, yon qirra $e^2=h^2+\\frac{(a-b)^2}{2}$ (asos diagonallari yarmlarining ayirmasi $\\frac{(a-b)\\sqrt2}{2}$). Kesik konus — konusning asosi va unga parallel kesim orasidagi qismi: radiuslar $R>r$, balandlik $h$, yasovchi $l$, $l^2=h^2+(R-r)^2$. Hajmi $V=\\frac{\\pi h}{3}\\left(R^2+Rr+r^2\\right)$, yon sirti $S_{yon}=\\pi(R+r)l$, to'la sirti $S=\\pi(R+r)l+\\pi R^2+\\pi r^2$. Kesik jismni to'liq piramida (konus)gacha to'ldirish foydali: kesilgan kichik jism o'xshash, $k=\\frac rR$, shuning uchun to'liq konus balandligi $H=\\frac{hR}{R-r}$, kichik konus hajmi $k^3V$. 1-misol: asos yuzlari $4$ va $16$, balandlik $6$: $V=\\frac63(4+16+8)=56$. 2-misol: $R=5$, $r=2$, $h=4$: $l=\\sqrt{16+9}=5$, $S_{yon}=35\\pi$, $V=\\frac{4\\pi}{3}(25+10+4)=52\\pi$. Tipik xatolar: hajmni prizmadagidek $\\frac{S_1+S_2}{2}\\cdot h$ deb hisoblash; $\\sqrt{S_1S_2}$ o'rniga $S_1S_2$ olish; yon sirtda yasovchi o'rniga balandlikni ishlatish; apofema va yon qirrani adashtirish.`,
    `Усечённая пирамида — часть пирамиды между основанием и параллельным ему сечением. Её два основания — подобные многоугольники, боковые грани — трапеции, высота $h$ — расстояние между основаниями. Объём: $V=\\frac h3\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)$, где $S_1$, $S_2$ — площади оснований. В правильной усечённой пирамиде боковые грани — равные равнобедренные трапеции, их высота — апофема $m$; боковая поверхность $S_{бок}=\\frac12(P_1+P_2)\\,m$. В правильной четырёхугольной усечённой пирамиде (стороны оснований $a>b$): апофема $m^2=h^2+\\left(\\frac{a-b}{2}\\right)^2$, боковое ребро $e^2=h^2+\\frac{(a-b)^2}{2}$ (разность полудиагоналей оснований равна $\\frac{(a-b)\\sqrt2}{2}$). Усечённый конус — часть конуса между основанием и параллельным сечением: радиусы $R>r$, высота $h$, образующая $l$, $l^2=h^2+(R-r)^2$. Объём $V=\\frac{\\pi h}{3}\\left(R^2+Rr+r^2\\right)$, боковая поверхность $S_{бок}=\\pi(R+r)l$, полная $S=\\pi(R+r)l+\\pi R^2+\\pi r^2$. Полезно достраивать усечённое тело до полной пирамиды (конуса): отсечённое тело подобно, $k=\\frac rR$, поэтому высота полного конуса $H=\\frac{hR}{R-r}$, объём малого конуса $k^3V$. Пример 1: площади оснований $4$ и $16$, высота $6$: $V=\\frac63(4+16+8)=56$. Пример 2: $R=5$, $r=2$, $h=4$: $l=\\sqrt{16+9}=5$, $S_{бок}=35\\pi$, $V=\\frac{4\\pi}{3}(25+10+4)=52\\pi$. Типичные ошибки: считать объём как у призмы $\\frac{S_1+S_2}{2}\\cdot h$; брать $S_1S_2$ вместо $\\sqrt{S_1S_2}$; использовать в боковой поверхности высоту вместо образующей; путать апофему с боковым ребром.`,
    `A frustum of a pyramid is the part of a pyramid between the base and a section parallel to it. Its two bases are similar polygons, the lateral faces are trapezoids, and the height $h$ is the distance between the bases. Volume: $V=\\frac h3\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)$, where $S_1$, $S_2$ are the base areas. In a regular frustum the lateral faces are equal isosceles trapezoids whose height is the apothem $m$; the lateral area is $S_{lat}=\\frac12(P_1+P_2)\\,m$. In a regular square frustum with base sides $a>b$: apothem $m^2=h^2+\\left(\\frac{a-b}{2}\\right)^2$, lateral edge $e^2=h^2+\\frac{(a-b)^2}{2}$ (the half-diagonals differ by $\\frac{(a-b)\\sqrt2}{2}$). A frustum of a cone is the part of a cone between the base and a parallel section: radii $R>r$, height $h$, slant height $l$ with $l^2=h^2+(R-r)^2$. Volume $V=\\frac{\\pi h}{3}\\left(R^2+Rr+r^2\\right)$, lateral area $S_{lat}=\\pi(R+r)l$, total area $S=\\pi(R+r)l+\\pi R^2+\\pi r^2$. It helps to complete the frustum to the full pyramid (cone): the piece cut off is similar with $k=\\frac rR$, so the full cone has height $H=\\frac{hR}{R-r}$ and the small cone has volume $k^3V$. Example 1: base areas $4$ and $16$, height $6$: $V=\\frac63(4+16+8)=56$. Example 2: $R=5$, $r=2$, $h=4$: $l=\\sqrt{16+9}=5$, $S_{lat}=35\\pi$, $V=\\frac{4\\pi}{3}(25+10+4)=52\\pi$. Typical mistakes: computing the volume like a prism, $\\frac{S_1+S_2}{2}\\cdot h$; using $S_1S_2$ instead of $\\sqrt{S_1S_2}$; using the height instead of the slant height in the lateral area; confusing the apothem with the lateral edge.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = r.int(2, 8);
        let q = r.int(1, 7);
        if (q >= p) q = p - 1;
        const h = r.int(2, 12);
        const sum = p * p + q * q + p * q;
        return num(
          T(
            `Kesik piramida asoslarining yuzlari $${p * p}$ va $${q * q}$, balandligi $${h}$. Uning hajmini toping.`,
            `Площади оснований усечённой пирамиды равны $${p * p}$ и $${q * q}$, высота $${h}$. Найдите её объём.`,
            `A frustum of a pyramid has base areas $${p * p}$ and $${q * q}$ and height $${h}$. Find its volume.`,
          ),
          (h * sum) / 3,
          [
            S(`$\\sqrt{S_1S_2}=\\sqrt{${p * p}\\cdot ${q * q}}=${p * q}$`),
            S(
              `$V=\\frac{${h}}{3}\\left(${p * p}+${q * q}+${p * q}\\right)=\\frac{${h}\\cdot ${sum}}{3}=${frac(h * sum, 3)}$`,
            ),
          ],
          [
            T(
              `Kesik piramida hajmi: $V=\\frac h3\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)$, bu yerda $S_1=${p * p}$, $S_2=${q * q}$, $h=${h}$.`,
              `Объём усечённой пирамиды: $V=\\frac h3\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)$, где $S_1=${p * p}$, $S_2=${q * q}$, $h=${h}$.`,
              `Frustum volume: $V=\\frac h3\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)$ with $S_1=${p * p}$, $S_2=${q * q}$, $h=${h}$.`,
            ),
            S(`$\\sqrt{S_1S_2}=\\sqrt{${p * p}\\cdot ${q * q}}=${p * q}$`),
            S(`$V=\\frac{${h}}{3}\\left(${p * p}+${q * q}+${p * q}\\right)$`),
          ],
          `Rational(${h},3)*(${p * p}+${q * q}+sqrt(${p * p}*${q * q}))`,
          ansFrac(h * sum, 3),
        );
      }
      if (kind === 1) {
        const R = r.int(2, 8);
        const rr = r.int(1, R - 1);
        const h = r.int(1, 9);
        const sum = R * R + R * rr + rr * rr;
        return mc(
          T(
            `Kesik konus asoslarining radiuslari $${R}$ va $${rr}$, balandligi $${h}$. Uning hajmini toping.`,
            `Радиусы оснований усечённого конуса равны $${R}$ и $${rr}$, высота $${h}$. Найдите его объём.`,
            `A frustum of a cone has base radii $${R}$ and $${rr}$ and height $${h}$. Find its volume.`,
          ),
          piT(h * sum, 3),
          [
            piT(h * sum),
            piT(h * (R * R + rr * rr), 3),
            piT(h * (R * R + rr * rr), 2),
            piT(h * (R + rr) * (R + rr), 3),
            piT(h * sum, 6),
          ],
          [
            S(`$V=\\frac{\\pi h}{3}\\left(R^2+Rr+r^2\\right)$`),
            S(
              `$V=\\frac{${h}\\pi}{3}\\left(${R * R}+${R * rr}+${rr * rr}\\right)=\\frac{${h}\\cdot ${sum}}{3}\\pi$`,
            ),
            S(`$V=${piT(h * sum, 3).slice(1, -1)}$`),
          ],
          [
            T(
              `Kesik konus hajmi: $V=\\frac{\\pi h}{3}\\left(R^2+Rr+r^2\\right)$, bu yerda $R=${R}$, $r=${rr}$, $h=${h}$.`,
              `Объём усечённого конуса: $V=\\frac{\\pi h}{3}\\left(R^2+Rr+r^2\\right)$, где $R=${R}$, $r=${rr}$, $h=${h}$.`,
              `Frustum volume: $V=\\frac{\\pi h}{3}\\left(R^2+Rr+r^2\\right)$ with $R=${R}$, $r=${rr}$, $h=${h}$.`,
            ),
            T(
              `Qavs ichida: $${R}^2+${R}\\cdot ${rr}+${rr}^2=${sum}$.`,
              `В скобках: $${R}^2+${R}\\cdot ${rr}+${rr}^2=${sum}$.`,
              `In the bracket: $${R}^2+${R}\\cdot ${rr}+${rr}^2=${sum}$.`,
            ),
            T(
              `$V=\\frac{${h}\\cdot ${sum}}{3}\\pi$ — $\\frac13$ ko'paytuvchini unutmang.`,
              `$V=\\frac{${h}\\cdot ${sum}}{3}\\pi$ — не забудьте множитель $\\frac13$.`,
              `$V=\\frac{${h}\\cdot ${sum}}{3}\\pi$ — do not forget the factor $\\frac13$.`,
            ),
          ],
          `pi*${h}/3*(${R}**2+${R}*${rr}+${rr}**2)`,
          piS(h * sum, 3),
        );
      }
      const [d, h, l] = r.pick(PY);
      const rr = r.int(1, 8);
      const R = rr + d;
      return num(
        T(
          `Kesik konus asoslarining radiuslari $${R}$ va $${rr}$, balandligi $${h}$. Uning yasovchisini toping.`,
          `Радиусы оснований усечённого конуса равны $${R}$ и $${rr}$, высота $${h}$. Найдите его образующую.`,
          `A frustum of a cone has base radii $${R}$ and $${rr}$ and height $${h}$. Find its slant height.`,
        ),
        l,
        [
          T(
            `O'q kesimi — teng yonli trapetsiya; yasovchi, balandlik va radiuslar ayirmasi to'g'ri burchakli uchburchak hosil qiladi.`,
            'Осевое сечение — равнобедренная трапеция; образующая, высота и разность радиусов образуют прямоугольный треугольник.',
            'The axial section is an isosceles trapezoid; the slant height, the height and the difference of the radii form a right triangle.',
          ),
          S(`$R-r=${R}-${rr}=${d}$`),
          S(`$l=\\sqrt{${h}^2+${d}^2}=\\sqrt{${h * h + d * d}}=${l}$`),
        ],
        [
          T(
            `O'q kesimi — asoslari $2\\cdot ${R}$ va $2\\cdot ${rr}$ bo'lgan teng yonli trapetsiya; kichik asos uchidan perpendikulyar tushiring.`,
            `Осевое сечение — равнобедренная трапеция с основаниями $2\\cdot ${R}$ и $2\\cdot ${rr}$; опустите перпендикуляр из конца меньшего основания.`,
            `The axial section is an isosceles trapezoid with bases $2\\cdot ${R}$ and $2\\cdot ${rr}$; drop a perpendicular from an end of the smaller base.`,
          ),
          T(
            `To'g'ri burchakli uchburchak katetlari: balandlik $${h}$ va $R-r=${R}-${rr}$; yasovchi — gipotenuza.`,
            `Катеты прямоугольного треугольника: высота $${h}$ и $R-r=${R}-${rr}$; образующая — гипотенуза.`,
            `The right triangle has legs $${h}$ (the height) and $R-r=${R}-${rr}$; the slant height is the hypotenuse.`,
          ),
          S(`$l=\\sqrt{${h}^2+${d}^2}$`),
        ],
        `sqrt(${h}**2+(${R}-${rr})**2)`,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [u, h, m] = r.pick(PY);
        const b = r.int(1, 8);
        const a = b + 2 * u;
        const Sl = 2 * (a + b) * m;
        return num(
          T(
            `Muntazam to'rtburchakli kesik piramida asoslarining tomonlari $${a}$ va $${b}$, balandligi $${h}$. Uning yon sirtini toping.`,
            `Стороны оснований правильной четырёхугольной усечённой пирамиды равны $${a}$ и $${b}$, высота $${h}$. Найдите площадь её боковой поверхности.`,
            `A regular square frustum has base sides $${a}$ and $${b}$ and height $${h}$. Find its lateral surface area.`,
          ),
          Sl,
          [
            T(
              `Apofema: $m=\\sqrt{h^2+\\left(\\frac{a-b}{2}\\right)^2}=\\sqrt{${h}^2+${u}^2}=${m}$.`,
              `Апофема: $m=\\sqrt{h^2+\\left(\\frac{a-b}{2}\\right)^2}=\\sqrt{${h}^2+${u}^2}=${m}$.`,
              `Apothem: $m=\\sqrt{h^2+\\left(\\frac{a-b}{2}\\right)^2}=\\sqrt{${h}^2+${u}^2}=${m}$.`,
            ),
            T(
              `Bitta yon yoq — trapetsiya: $\\frac{${a}+${b}}{2}\\cdot ${m}=${((a + b) * m) / 2}$.`,
              `Одна боковая грань — трапеция: $\\frac{${a}+${b}}{2}\\cdot ${m}=${((a + b) * m) / 2}$.`,
              `One lateral face is a trapezoid: $\\frac{${a}+${b}}{2}\\cdot ${m}=${((a + b) * m) / 2}$.`,
            ),
            S(`$S_{yon}=4\\cdot ${((a + b) * m) / 2}=${Sl}$`),
          ],
          [
            T(
              `Yon yoqlar — asoslari $${a}$ va $${b}$ bo'lgan to'rtta teng trapetsiya; ularning balandligi — apofema.`,
              `Боковые грани — четыре равные трапеции с основаниями $${a}$ и $${b}$; их высота — апофема.`,
              `The lateral faces are four equal trapezoids with bases $${a}$ and $${b}$; their height is the apothem.`,
            ),
            T(
              `Apofema: $m=\\sqrt{${h}^2+\\left(\\frac{${a}-${b}}{2}\\right)^2}=\\sqrt{${h}^2+${u}^2}$.`,
              `Апофема: $m=\\sqrt{${h}^2+\\left(\\frac{${a}-${b}}{2}\\right)^2}=\\sqrt{${h}^2+${u}^2}$.`,
              `Apothem: $m=\\sqrt{${h}^2+\\left(\\frac{${a}-${b}}{2}\\right)^2}=\\sqrt{${h}^2+${u}^2}$.`,
            ),
            S(`$m=${m}$, $S_{yon}=4\\cdot\\frac{${a}+${b}}{2}\\cdot ${m}$`),
          ],
          `4*(${a}+${b})/2*sqrt(${h}**2+(Rational(${a}-${b},2))**2)`,
        );
      }
      if (kind === 1) {
        const a = r.int(3, 10);
        const b = r.int(1, a - 1);
        const h = r.int(2, 12);
        const sum = a * a + b * b + a * b;
        return num(
          T(
            `Muntazam to'rtburchakli kesik piramida asoslarining tomonlari $${a}$ va $${b}$, balandligi $${h}$. Uning hajmini toping.`,
            `Стороны оснований правильной четырёхугольной усечённой пирамиды равны $${a}$ и $${b}$, высота $${h}$. Найдите её объём.`,
            `A regular square frustum has base sides $${a}$ and $${b}$ and height $${h}$. Find its volume.`,
          ),
          (h * sum) / 3,
          [
            T(
              `Asoslar — kvadratlar: $S_1=${a * a}$, $S_2=${b * b}$, $\\sqrt{S_1S_2}=${a * b}$.`,
              `Основания — квадраты: $S_1=${a * a}$, $S_2=${b * b}$, $\\sqrt{S_1S_2}=${a * b}$.`,
              `The bases are squares: $S_1=${a * a}$, $S_2=${b * b}$, $\\sqrt{S_1S_2}=${a * b}$.`,
            ),
            S(`$V=\\frac{${h}}{3}\\left(${a * a}+${b * b}+${a * b}\\right)=${frac(h * sum, 3)}$`),
          ],
          [
            T(
              `Asoslar — tomonlari $${a}$ va $${b}$ bo'lgan kvadratlar; $V=\\frac h3\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)$.`,
              `Основания — квадраты со сторонами $${a}$ и $${b}$; $V=\\frac h3\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)$.`,
              `The bases are squares with sides $${a}$ and $${b}$; $V=\\frac h3\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)$.`,
            ),
            S(
              `$S_1=${a}^2=${a * a}$, $S_2=${b}^2=${b * b}$, $\\sqrt{S_1S_2}=${a}\\cdot ${b}=${a * b}$`,
            ),
            S(`$V=\\frac{${h}}{3}\\left(${a * a}+${b * b}+${a * b}\\right)$`),
          ],
          `Rational(${h},3)*(${a}**2+${b}**2+sqrt(${a * a}*${b * b}))`,
          ansFrac(h * sum, 3),
        );
      }
      const [d, h, l] = r.pick(PY);
      const rr = r.int(1, 8);
      const R = rr + d;
      const lat = (R + rr) * l;
      return mc(
        T(
          `Kesik konus asoslarining radiuslari $${R}$ va $${rr}$, balandligi $${h}$. Uning yon sirtini toping.`,
          `Радиусы оснований усечённого конуса равны $${R}$ и $${rr}$, высота $${h}$. Найдите площадь его боковой поверхности.`,
          `A frustum of a cone has base radii $${R}$ and $${rr}$ and height $${h}$. Find its lateral surface area.`,
        ),
        piT(lat),
        [
          piT((R + rr) * h),
          piT((R - rr) * l),
          piT(2 * lat),
          piT(lat + R * R + rr * rr),
          piT((R + rr) * l, 2),
        ],
        [
          S(`$l=\\sqrt{${h}^2+(${R}-${rr})^2}=\\sqrt{${h * h + d * d}}=${l}$`),
          S(`$S_{yon}=\\pi(R+r)l=\\pi\\cdot ${R + rr}\\cdot ${l}=${piT(lat).slice(1, -1)}$`),
        ],
        [
          T(
            `$S_{yon}=\\pi(R+r)l$ — yasovchi kerak, balandlik $${h}$ emas.`,
            `$S_{бок}=\\pi(R+r)l$ — нужна образующая, а не высота $${h}$.`,
            `$S_{lat}=\\pi(R+r)l$ — it needs the slant height, not the height $${h}$.`,
          ),
          S(`$l=\\sqrt{${h}^2+(${R}-${rr})^2}$`),
          T(
            `$l=${l}$; $S_{yon}=\\pi\\cdot(${R}+${rr})\\cdot ${l}$.`,
            `$l=${l}$; $S_{бок}=\\pi\\cdot(${R}+${rr})\\cdot ${l}$.`,
            `$l=${l}$; $S_{lat}=\\pi\\cdot(${R}+${rr})\\cdot ${l}$.`,
          ),
        ],
        `pi*(${R}+${rr})*sqrt(${h}**2+(${R}-${rr})**2)`,
        piS(lat),
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = r.int(2, 8);
        let q = r.int(1, 7);
        if (q >= p) q = p - 1;
        const sum = p * p + q * q + p * q;
        const h = r.int(1, 9);
        const V = (h * sum) / 3;
        if (!Number.isInteger(V)) {
          // make the volume an integer by scaling the height
          const h3 = 3 * h;
          return frustumHeight(p, q, h3, sum);
        }
        return frustumHeight(p, q, h, sum);
      }
      if (kind === 1) {
        const [k, e, h] = r.pick([
          [2, 3, 1],
          [4, 6, 2],
          [6, 9, 3],
          [4, 9, 7],
          [6, 11, 7],
          [8, 12, 4],
          [8, 18, 14],
        ] as [number, number, number][]);
        const b = r.int(1, 6);
        const a = b + 2 * k;
        const sum = a * a + b * b + a * b;
        return num(
          T(
            `Muntazam to'rtburchakli kesik piramida asoslarining tomonlari $${a}$ va $${b}$, yon qirrasi $${e}$. Uning hajmini toping.`,
            `Стороны оснований правильной четырёхугольной усечённой пирамиды равны $${a}$ и $${b}$, боковое ребро $${e}$. Найдите её объём.`,
            `A regular square frustum has base sides $${a}$ and $${b}$ and lateral edge $${e}$. Find its volume.`,
          ),
          (h * sum) / 3,
          [
            T(
              `Diagonal kesim — teng yonli trapetsiya: asoslari $${a}\\sqrt2$ va $${cv(b, '\\sqrt2')}$; yarim ayirma $\\frac{(${a}-${b})\\sqrt2}{2}=${k}\\sqrt2$.`,
              `Диагональное сечение — равнобедренная трапеция с основаниями $${a}\\sqrt2$ и $${cv(b, '\\sqrt2')}$; полуразность $\\frac{(${a}-${b})\\sqrt2}{2}=${k}\\sqrt2$.`,
              `The diagonal section is an isosceles trapezoid with bases $${a}\\sqrt2$ and $${cv(b, '\\sqrt2')}$; the half-difference is $\\frac{(${a}-${b})\\sqrt2}{2}=${k}\\sqrt2$.`,
            ),
            S(`$h=\\sqrt{${e}^2-(${k}\\sqrt2)^2}=\\sqrt{${e * e}-${2 * k * k}}=${h}$`),
            S(`$V=\\frac{${h}}{3}\\left(${a * a}+${b * b}+${a * b}\\right)=${frac(h * sum, 3)}$`),
          ],
          [
            T(
              `Balandlikni diagonal kesimdan toping: u — asoslari $${a}\\sqrt2$ va $${cv(b, '\\sqrt2')}$, yon tomoni $${e}$ bo'lgan teng yonli trapetsiya.`,
              `Высоту найдите из диагонального сечения — равнобедренной трапеции с основаниями $${a}\\sqrt2$, $${cv(b, '\\sqrt2')}$ и боковой стороной $${e}$.`,
              `Get the height from the diagonal section: an isosceles trapezoid with bases $${a}\\sqrt2$, $${cv(b, '\\sqrt2')}$ and leg $${e}$.`,
            ),
            T(
              `Yarim diagonallar ayirmasi $${k}\\sqrt2$; $h=\\sqrt{${e}^2-(${k}\\sqrt2)^2}$.`,
              `Разность полудиагоналей $${k}\\sqrt2$; $h=\\sqrt{${e}^2-(${k}\\sqrt2)^2}$.`,
              `The half-diagonals differ by $${k}\\sqrt2$; $h=\\sqrt{${e}^2-(${k}\\sqrt2)^2}$.`,
            ),
            S(`$h=${h}$, $V=\\frac{${h}}{3}\\left(${a * a}+${b * b}+${a * b}\\right)$`),
          ],
          `sqrt(${e}**2-(Rational(${a}-${b},2)*sqrt(2))**2)/3*(${a}**2+${b}**2+${a}*${b})`,
          ansFrac(h * sum, 3),
        );
      }
      const R = r.int(3, 9);
      const rr = r.int(1, R - 1);
      if (r.int(0, 1) === 0) {
        const nu = R ** 3 - rr ** 3;
        const de = R ** 3;
        return num(
          T(
            `Kesik konus asoslarining radiuslari $${R}$ va $${rr}$. U to'liq konusdan asosga parallel tekislik bilan kesib olingan. Kesik konus hajmining to'liq konus hajmiga nisbatini toping.`,
            `Радиусы оснований усечённого конуса равны $${R}$ и $${rr}$. Он получен из полного конуса сечением, параллельным основанию. Найдите отношение объёма усечённого конуса к объёму полного конуса.`,
            `A conical frustum has base radii $${R}$ and $${rr}$; it was cut from a full cone by a plane parallel to the base. Find the ratio of the frustum's volume to the volume of the full cone.`,
          ),
          nu / de,
          [
            T(
              `Kesilgan kichik konus to'liq konusga o'xshash: $k=\\frac rR=${frac(rr, R)}$.`,
              `Отсечённый конус подобен полному: $k=\\frac rR=${frac(rr, R)}$.`,
              `The small cone cut off is similar to the full one: $k=\\frac rR=${frac(rr, R)}$.`,
            ),
            S(`$\\frac{V_{kichik}}{V}=k^3=${frac(rr ** 3, R ** 3)}$`),
            S(`$\\frac{V_{kesik}}{V}=1-${frac(rr ** 3, R ** 3)}=${frac(nu, de)}$`),
          ],
          [
            T(
              `Kesik konusni to'liq konusgacha to'ldiring: kesilgan kichik konus va to'liq konus o'xshash, $k=\\frac{${rr}}{${R}}$.`,
              `Достройте усечённый конус до полного: отсечённый малый конус подобен полному, $k=\\frac{${rr}}{${R}}$.`,
              `Complete the frustum to the full cone: the small cone cut off is similar to it, $k=\\frac{${rr}}{${R}}$.`,
            ),
            T(
              `Hajmlar nisbati — $k^3$: $\\frac{V_{kichik}}{V}=\\left(\\frac{${rr}}{${R}}\\right)^3$.`,
              `Объёмы относятся как $k^3$: $\\frac{V_{мал}}{V}=\\left(\\frac{${rr}}{${R}}\\right)^3$.`,
              `Volumes scale by $k^3$: $\\frac{V_{small}}{V}=\\left(\\frac{${rr}}{${R}}\\right)^3$.`,
            ),
            T(
              `$\\frac{V_{kesik}}{V}=1-${frac(rr ** 3, R ** 3)}$`,
              `$\\frac{V_{усеч}}{V}=1-${frac(rr ** 3, R ** 3)}$`,
              `$\\frac{V_{frustum}}{V}=1-${frac(rr ** 3, R ** 3)}$`,
            ),
          ],
          `1-Rational(${rr},${R})**3`,
          ansFrac(nu, de),
        );
      }
      const d = R - rr;
      const h = d * r.int(1, 4);
      const H = (h * R) / d;
      return num(
        T(
          `Kesik konus asoslarining radiuslari $${R}$ va $${rr}$, balandligi $${h}$. Kesik konusni to'liq konusgacha to'ldirsak, to'liq konus balandligi qancha bo'ladi?`,
          `Радиусы оснований усечённого конуса равны $${R}$ и $${rr}$, высота $${h}$. Какова высота полного конуса, если достроить усечённый конус?`,
          `A conical frustum has base radii $${R}$ and $${rr}$ and height $${h}$. If it is completed to a full cone, what is the height of that cone?`,
        ),
        H,
        [
          T(
            `To'liq konus balandligi $H$, kichik konus balandligi $H-${h}$. O'xshashlik: $\\frac{H-${h}}{H}=\\frac{${rr}}{${R}}$.`,
            `Высота полного конуса $H$, малого — $H-${h}$. Подобие: $\\frac{H-${h}}{H}=\\frac{${rr}}{${R}}$.`,
            `Let the full cone have height $H$; the small one has $H-${h}$. Similarity: $\\frac{H-${h}}{H}=\\frac{${rr}}{${R}}$.`,
          ),
          S(`$${R}(H-${h})=${cv(rr, 'H')} \\Rightarrow ${cv(R - rr, 'H')}=${R * h}$`),
          S(`$H=\\frac{${R * h}}{${R - rr}}=${H}$`),
        ],
        [
          T(
            `To'liq konus balandligi $H$ bo'lsin; kesilgan kichik konusniki $H-${h}$, radiuslari $${R}$ va $${rr}$.`,
            `Пусть высота полного конуса $H$; у отсечённого малого — $H-${h}$, радиусы $${R}$ и $${rr}$.`,
            `Let the full cone have height $H$; the small cone cut off has $H-${h}$, and the radii are $${R}$ and $${rr}$.`,
          ),
          T(
            `O'q kesimidagi o'xshash uchburchaklar: $\\frac{H-${h}}{H}=\\frac{${rr}}{${R}}$.`,
            `Подобные треугольники осевого сечения: $\\frac{H-${h}}{H}=\\frac{${rr}}{${R}}$.`,
            `Similar triangles in the axial section: $\\frac{H-${h}}{H}=\\frac{${rr}}{${R}}$.`,
          ),
          S(`$${R}(H-${h})=${cv(rr, 'H')} \\Rightarrow ${cv(R - rr, 'H')}=${R * h}$`),
        ],
        `solve(${R}*(k-${h})-${rr}*k,k)[0]`,
      );
    },
  },
};

/** Find the height of a frustum from its volume and base areas. */
function frustumHeight(p: number, q: number, h: number, sum: number) {
  const V = (h * sum) / 3;
  return num(
    T(
      `Kesik piramida asoslarining yuzlari $${p * p}$ va $${q * q}$, hajmi $${V}$. Uning balandligini toping.`,
      `Площади оснований усечённой пирамиды равны $${p * p}$ и $${q * q}$, объём $${V}$. Найдите её высоту.`,
      `A frustum of a pyramid has base areas $${p * p}$ and $${q * q}$ and volume $${V}$. Find its height.`,
    ),
    h,
    [
      S(`$S_1+S_2+\\sqrt{S_1S_2}=${p * p}+${q * q}+${p * q}=${sum}$`),
      S(`$${V}=\\frac h3\\cdot ${sum} \\Rightarrow h=\\frac{3\\cdot ${V}}{${sum}}=${h}$`),
    ],
    [
      T(
        `$V=\\frac h3\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)$ dan $h$ ni ifodalang: $S_1=${p * p}$, $S_2=${q * q}$, $V=${V}$.`,
        `Выразите $h$ из $V=\\frac h3\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)$: $S_1=${p * p}$, $S_2=${q * q}$, $V=${V}$.`,
        `Solve $V=\\frac h3\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)$ for $h$: $S_1=${p * p}$, $S_2=${q * q}$, $V=${V}$.`,
      ),
      S(`$S_1+S_2+\\sqrt{S_1S_2}=${p * p}+${q * q}+\\sqrt{${p * p}\\cdot ${q * q}}$`),
      S(
        `$S_1+S_2+\\sqrt{S_1S_2}=${sum}$, $${V}=\\frac h3\\cdot ${sum}$, $h=\\frac{3\\cdot ${V}}{${sum}}$`,
      ),
    ],
    `solve(k/3*(${p * p}+${q * q}+sqrt(${p * p}*${q * q}))-${V},k)[0]`,
  );
}

/* =====================================================================
 * Spheres inscribed in and circumscribed about solids
 * ===================================================================== */
const BOX: [number, number, number, number][] = [
  [1, 2, 2, 3],
  [2, 3, 6, 7],
  [1, 4, 8, 9],
  [4, 4, 7, 9],
  [2, 6, 9, 11],
  [6, 6, 7, 11],
  [2, 10, 11, 15],
  [3, 4, 12, 13],
  [2, 5, 14, 15],
  [8, 9, 12, 17],
];
const spheres: SkillDef = {
  id: 'g11-spheres',
  title: T(
    'Jismlarga ichki va tashqi chizilgan sharlar',
    'Вписанные и описанные шары',
    'Spheres inscribed in and circumscribed about solids',
  ),
  theory: T(
    `Ko'pyoqqa tashqi chizilgan sfera uning barcha uchlaridan o'tadi; markazi barcha uchlardan teng uzoqlikda. Ichki chizilgan sfera barcha yoqlarga urinadi; markazi barcha yoqlardan teng uzoqlikda. To'g'ri burchakli parallelepipedga tashqi chizilgan sfera radiusi diagonalning yarmi: $R=\\frac12\\sqrt{a^2+b^2+c^2}$. Kub (qirra $a$): ichki shar $r=\\frac a2$, tashqi shar $R=\\frac{a\\sqrt3}{2}$, qirralarga urinuvchi shar $\\frac{a\\sqrt2}{2}$. Prizmaga shar ichki chizilishi uchun asosga aylana ichki chizilishi va $h=2r$ bo'lishi kerak; to'g'ri prizmaga tashqi shar asosga aylana tashqi chizilsa mavjud: $R^2=\\rho^2+\\left(\\frac h2\\right)^2$ ($\\rho$ — asosga tashqi chizilgan aylana radiusi). Muntazam piramidada ikkala sharning markazi balandlikda yotadi. Tashqi shar: yon qirra $l$, balandlik $h$ bo'lsa, $R=\\frac{l^2}{2h}$ (yoki $R=\\frac{\\rho^2+h^2}{2h}$). Ichki shar: apofema orqali o'q kesimida — teng yonli uchburchakka ichki chizilgan aylana; muntazam to'rtburchakli piramidada $r=\\frac{\\frac a2\\cdot h}{\\frac a2+m}$ ($m$ — apofema). Umumiy formula: sharni ichki chizish mumkin bo'lgan ko'pyoq uchun $r=\\frac{3V}{S_{to'la}}$. Aylanma jismlar: silindrga shar ichki chizilsa $h=2r$ (teng tomonli silindr), silindrga tashqi shar $R^2=r^2+\\left(\\frac h2\\right)^2$; konusga ichki shar radiusi — o'q kesimi uchburchagiga ichki chizilgan aylana radiusi $\\frac{rh}{r+l}$, tashqi shar $R=\\frac{l^2}{2h}$. Arximed: shar hajmi unga tashqi chizilgan silindr hajmining $\\frac23$ qismi. 1-misol: qirralari $2$, $3$, $6$ bo'lgan quti: $d=7$, $R=3{,}5$. 2-misol: $r=3$, $h=4$, $l=5$ bo'lgan konus: ichki shar radiusi $\\frac{12}{8}=1{,}5$, tashqi shar $R=\\frac{25}{8}$. Tipik xatolar: kubning tashqi shari radiusini $\\frac a2$ deb olish; konusda $l$ o'rniga $h$ yoki $r$ ni ishlatish; diametr va radiusni adashtirish.`,
    `Сфера, описанная около многогранника, проходит через все его вершины; её центр равноудалён от вершин. Вписанная сфера касается всех граней; её центр равноудалён от граней. Радиус сферы, описанной около прямоугольного параллелепипеда, — половина диагонали: $R=\\frac12\\sqrt{a^2+b^2+c^2}$. Куб (ребро $a$): вписанный шар $r=\\frac a2$, описанный $R=\\frac{a\\sqrt3}{2}$, касающийся рёбер $\\frac{a\\sqrt2}{2}$. В призму можно вписать шар, если в основание вписывается окружность и $h=2r$; около прямой призмы шар описывается, если около основания описывается окружность: $R^2=\\rho^2+\\left(\\frac h2\\right)^2$ ($\\rho$ — радиус окружности, описанной около основания). В правильной пирамиде центры обоих шаров лежат на высоте. Описанный шар: при боковом ребре $l$ и высоте $h$ $R=\\frac{l^2}{2h}$ (или $R=\\frac{\\rho^2+h^2}{2h}$). Вписанный шар — в сечении через апофемы это окружность, вписанная в равнобедренный треугольник; в правильной четырёхугольной пирамиде $r=\\frac{\\frac a2\\cdot h}{\\frac a2+m}$ ($m$ — апофема). Общая формула для многогранника, в который вписан шар: $r=\\frac{3V}{S_{полн}}$. Тела вращения: в цилиндр вписан шар, если $h=2r$ (равносторонний цилиндр), описанный около цилиндра шар: $R^2=r^2+\\left(\\frac h2\\right)^2$; шар, вписанный в конус, имеет радиус окружности, вписанной в осевое сечение, $\\frac{rh}{r+l}$, описанный — $R=\\frac{l^2}{2h}$. Архимед: объём шара составляет $\\frac23$ объёма описанного цилиндра. Пример 1: коробка с рёбрами $2$, $3$, $6$: $d=7$, $R=3{,}5$. Пример 2: конус с $r=3$, $h=4$, $l=5$: вписанный шар $\\frac{12}{8}=1{,}5$, описанный $R=\\frac{25}{8}$. Типичные ошибки: брать радиус описанного около куба шара равным $\\frac a2$; использовать в конусе $h$ или $r$ вместо $l$; путать диаметр и радиус.`,
    `A sphere circumscribed about a polyhedron passes through all its vertices; its centre is equidistant from them. An inscribed sphere touches all faces; its centre is equidistant from the faces. The sphere around a rectangular box has radius half the diagonal: $R=\\frac12\\sqrt{a^2+b^2+c^2}$. Cube with edge $a$: inscribed ball $r=\\frac a2$, circumscribed $R=\\frac{a\\sqrt3}{2}$, the one touching the edges $\\frac{a\\sqrt2}{2}$. A ball fits inside a prism when the base has an inscribed circle and $h=2r$; a ball goes around a right prism when the base has a circumscribed circle: $R^2=\\rho^2+\\left(\\frac h2\\right)^2$ ($\\rho$ is the circumradius of the base). In a regular pyramid both centres lie on the height. Circumscribed ball: with lateral edge $l$ and height $h$, $R=\\frac{l^2}{2h}$ (or $R=\\frac{\\rho^2+h^2}{2h}$). Inscribed ball: in the section through the apothems it is the circle inscribed in an isosceles triangle; for a regular square pyramid $r=\\frac{\\frac a2\\cdot h}{\\frac a2+m}$ ($m$ is the apothem). General formula for a polyhedron with an inscribed ball: $r=\\frac{3V}{S_{total}}$. Solids of revolution: a ball fits in a cylinder when $h=2r$ (an equilateral cylinder); the ball around a cylinder has $R^2=r^2+\\left(\\frac h2\\right)^2$; the ball inscribed in a cone has the inradius of the axial section, $\\frac{rh}{r+l}$, and the circumscribed one $R=\\frac{l^2}{2h}$. Archimedes: a ball has $\\frac23$ of the volume of the circumscribed cylinder. Example 1: a box with edges $2$, $3$, $6$: $d=7$, $R=3.5$. Example 2: a cone with $r=3$, $h=4$, $l=5$: inscribed ball $\\frac{12}{8}=1.5$, circumscribed $R=\\frac{25}{8}$. Typical mistakes: taking the circumradius of a cube as $\\frac a2$; using $h$ or $r$ instead of $l$ in a cone; mixing up diameter and radius.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [a, b, c, d] = r.pick(BOX);
        const k = r.int(1, 2);
        const [A, B, C, D] = r.shuffle([a * k, b * k, c * k]).concat([d * k]) as [
          number,
          number,
          number,
          number,
        ];
        return num(
          T(
            `To'g'ri burchakli parallelepipedning o'lchamlari $${A}$, $${B}$, $${C}$. Unga tashqi chizilgan sfera radiusini toping.`,
            `Измерения прямоугольного параллелепипеда равны $${A}$, $${B}$, $${C}$. Найдите радиус описанной около него сферы.`,
            `A rectangular box measures $${A}$, $${B}$, $${C}$. Find the radius of its circumscribed sphere.`,
          ),
          D / 2,
          [
            T(
              'Sfera markazi — diagonallar kesishgan nuqta, radiusi diagonalning yarmi.',
              'Центр сферы — точка пересечения диагоналей, радиус — половина диагонали.',
              'The centre is where the diagonals meet; the radius is half the diagonal.',
            ),
            S(`$d=\\sqrt{${A}^2+${B}^2+${C}^2}=\\sqrt{${A * A + B * B + C * C}}=${D}$`),
            S(`$R=\\frac{${D}}{2}=${D / 2}$`),
          ],
          [
            T(
              `Tashqi sfera $${A}\\times${B}\\times${C}$ parallelepipedning barcha uchlaridan o'tadi: qarama-qarshi uchlar diametr uchlari.`,
              `Описанная сфера проходит через все вершины параллелепипеда $${A}\\times${B}\\times${C}$: противоположные вершины — концы диаметра.`,
              `The circumscribed sphere passes through every vertex of the $${A}\\times${B}\\times${C}$ box: opposite vertices are the ends of a diameter.`,
            ),
            S(`$d^2=${A}^2+${B}^2+${C}^2=${A * A + B * B + C * C}$`),
            S(`$d=${D}$, $R=\\frac d2$`),
          ],
          `sqrt(${A}**2+${B}**2+${C}**2)/2`,
        );
      }
      if (kind === 1) {
        const a = r.int(1, 10);
        const inner = r.int(0, 1) === 1;
        const n = inner ? a * a : 3 * a * a;
        return mc(
          T(
            `Kubning qirrasi $${a}$. Kubga ${inner ? 'ichki' : 'tashqi'} chizilgan sfera yuzini toping.`,
            `Ребро куба равно $${a}$. Найдите площадь сферы, ${inner ? 'вписанной в куб' : 'описанной около куба'}.`,
            `A cube has edge $${a}$. Find the area of the sphere ${inner ? 'inscribed in' : 'circumscribed about'} the cube.`,
          ),
          piT(n),
          [
            piT(inner ? 3 * a * a : a * a),
            piT(4 * a * a),
            piT(2 * a * a),
            piT(12 * a * a),
            piT(n, 2),
            piT(inner ? 2 * a * a : 6 * a * a),
          ],
          [
            inner
              ? T(
                  `Ichki sfera yoqlarga urinadi: diametri qirraga teng, $r=${frac(a, 2)}$.`,
                  `Вписанная сфера касается граней: диаметр равен ребру, $r=${frac(a, 2)}$.`,
                  `The inscribed sphere touches the faces: its diameter is the edge, $r=${frac(a, 2)}$.`,
                )
              : T(
                  `Tashqi sfera uchlardan o'tadi: diametri kub diagonaliga teng, $R=\\frac{${a === 1 ? '' : a}\\sqrt3}{2}$.`,
                  `Описанная сфера проходит через вершины: диаметр равен диагонали куба, $R=\\frac{${a === 1 ? '' : a}\\sqrt3}{2}$.`,
                  `The circumscribed sphere passes through the vertices: its diameter is the space diagonal, $R=\\frac{${a === 1 ? '' : a}\\sqrt3}{2}$.`,
                ),
            S(
              `$S=4\\pi R^2=4\\pi\\cdot ${inner ? frac(a * a, 4) : frac(3 * a * a, 4)}=${piT(n).slice(1, -1)}$`,
            ),
          ],
          [
            inner
              ? T(
                  `Ichki sfera qirrasi $${a}$ bo'lgan kub yoqlariga urinadi: diametr — qarama-qarshi yoqlar orasidagi masofa.`,
                  `Вписанная сфера касается граней куба с ребром $${a}$: диаметр — расстояние между противоположными гранями.`,
                  `The inscribed sphere touches the faces of the cube with edge $${a}$: the diameter is the distance between opposite faces.`,
                )
              : T(
                  `Tashqi sfera qirrasi $${a}$ bo'lgan kub uchlaridan o'tadi: diametr — kub diagonali.`,
                  `Описанная сфера проходит через вершины куба с ребром $${a}$: диаметр — диагональ куба.`,
                  `The circumscribed sphere passes through the vertices of the cube with edge $${a}$: the diameter is the space diagonal.`,
                ),
            inner ? S(`$2R=${a}$`) : S(`$2R=${a === 1 ? '' : a}\\sqrt3$`),
            S(`$S=4\\pi R^2$, $R^2=${inner ? frac(a * a, 4) : frac(3 * a * a, 4)}$`),
          ],
          inner ? `4*pi*(Rational(${a},2))**2` : `4*pi*(${a}*sqrt(3)/2)**2`,
          `${n}*pi`,
        );
      }
      const k = r.int(1, 12);
      const V = 2 * k;
      return num(
        T(
          `Shar hajmi $${V}$. Shu sharga tashqi chizilgan silindr hajmini toping.`,
          `Объём шара равен $${V}$. Найдите объём цилиндра, описанного около этого шара.`,
          `A ball has volume $${V}$. Find the volume of the cylinder circumscribed about it.`,
        ),
        3 * k,
        [
          T(
            'Silindr radiusi shar radiusiga $R$ ga, balandligi diametrga $2R$ ga teng.',
            'Радиус цилиндра равен радиусу шара $R$, высота — диаметру $2R$.',
            'The cylinder has radius $R$ and height $2R$.',
          ),
          S(`$V_{sil}=\\pi R^2\\cdot2R=2\\pi R^3,\\quad V_{shar}=\\frac43\\pi R^3$`),
          S(
            `$\\frac{V_{sil}}{V_{shar}}=\\frac{2}{\\frac43}=\\frac32 \\Rightarrow V_{sil}=\\frac32\\cdot ${V}=${3 * k}$`,
          ),
        ],
        [
          T(
            `Silindr hajmi $${V}$ bo'lgan sharni o'rab oladi: radiusi $R$, balandligi $2R$.`,
            `Цилиндр описан около шара объёма $${V}$: его радиус $R$, высота $2R$.`,
            `The cylinder wraps the ball of volume $${V}$: its radius is $R$, its height $2R$.`,
          ),
          T(
            `$V_{sil}=2\\pi R^3$, $V_{shar}=\\frac43\\pi R^3=${V}$ — nisbatini toping, $R$ qisqaradi.`,
            `$V_{\\text{ц}}=2\\pi R^3$, $V_{\\text{ш}}=\\frac43\\pi R^3=${V}$ — найдите отношение, $R$ сократится.`,
            `$V_{cyl}=2\\pi R^3$, $V_{ball}=\\frac43\\pi R^3=${V}$ — take the ratio, $R$ cancels.`,
          ),
          T(
            `$\\frac{V_{sil}}{V_{shar}}=\\frac32$, $V_{sil}=\\frac32\\cdot ${V}$`,
            `$\\frac{V_{\\text{ц}}}{V_{\\text{ш}}}=\\frac32$, $V_{\\text{ц}}=\\frac32\\cdot ${V}$`,
            `$\\frac{V_{cyl}}{V_{ball}}=\\frac32$, $V_{cyl}=\\frac32\\cdot ${V}$`,
          ),
        ],
        `(lambda R: pi*R**2*2*R)((${V}/(Rational(4,3)*pi))**Rational(1,3))`,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [rr, h, l] = r.pick(PY);
        return num(
          T(
            `Konusning asos radiusi $${rr}$, balandligi $${h}$. Konusga ichki chizilgan shar radiusini toping.`,
            `Радиус основания конуса равен $${rr}$, высота $${h}$. Найдите радиус шара, вписанного в конус.`,
            `A cone has base radius $${rr}$ and height $${h}$. Find the radius of the ball inscribed in it.`,
          ),
          (rr * h) / (rr + l),
          [
            T(
              `O'q kesimi — asosi $${2 * rr}$, yon tomonlari $l=\\sqrt{${rr}^2+${h}^2}=${l}$ bo'lgan teng yonli uchburchak.`,
              `Осевое сечение — равнобедренный треугольник с основанием $${2 * rr}$ и боковыми сторонами $l=\\sqrt{${rr}^2+${h}^2}=${l}$.`,
              `The axial section is an isosceles triangle with base $${2 * rr}$ and legs $l=\\sqrt{${rr}^2+${h}^2}=${l}$.`,
            ),
            T(
              `Shar radiusi — shu uchburchakka ichki chizilgan aylana radiusi: $\\rho=\\frac{S}{p}=\\frac{${rr}\\cdot ${h}}{${rr}+${l}}$.`,
              `Радиус шара — радиус окружности, вписанной в этот треугольник: $\\rho=\\frac{S}{p}=\\frac{${rr}\\cdot ${h}}{${rr}+${l}}$.`,
              `The ball's radius is the inradius of this triangle: $\\rho=\\frac{S}{p}=\\frac{${rr}\\cdot ${h}}{${rr}+${l}}$.`,
            ),
            S(`$\\rho=\\frac{${rr * h}}{${rr + l}}=${frac(rr * h, rr + l)}$`),
          ],
          [
            T(
              `Konusning o'q kesimi — asosi $${2 * rr}$, balandligi $${h}$ bo'lgan teng yonli uchburchak.`,
              `Осевое сечение конуса — равнобедренный треугольник с основанием $${2 * rr}$ и высотой $${h}$.`,
              `The axial section of the cone is an isosceles triangle with base $${2 * rr}$ and height $${h}$.`,
            ),
            T(
              `Shar kesimda shu uchburchakka ichki chizilgan aylana: $\\rho=\\frac{S}{p}$, yon tomon $l=\\sqrt{${rr}^2+${h}^2}$.`,
              `В сечении шар — окружность, вписанная в этот треугольник: $\\rho=\\frac{S}{p}$, боковая сторона $l=\\sqrt{${rr}^2+${h}^2}$.`,
              `In the section the ball is the circle inscribed in this triangle: $\\rho=\\frac{S}{p}$, the leg is $l=\\sqrt{${rr}^2+${h}^2}$.`,
            ),
            S(`$l=${l}$, $S=${rr}\\cdot ${h}$, $p=${rr}+${l}$`),
          ],
          `Rational(${rr}*${h},1)/(${rr}+sqrt(${rr}**2+${h}**2))`,
          ansFrac(rr * h, rr + l),
        );
      }
      if (kind === 1) {
        const [d, h, l] = r.pick(PY);
        const pyr = r.int(0, 1) === 1;
        return num(
          pyr
            ? T(
                `Muntazam to'rtburchakli piramida asosining diagonali $${2 * d}$, balandligi $${h}$. Piramidaga tashqi chizilgan shar radiusini toping.`,
                `Диагональ основания правильной четырёхугольной пирамиды равна $${2 * d}$, высота $${h}$. Найдите радиус шара, описанного около пирамиды.`,
                `A regular square pyramid has base diagonal $${2 * d}$ and height $${h}$. Find the radius of the circumscribed ball.`,
              )
            : T(
                `Konusning asos radiusi $${d}$, balandligi $${h}$. Konusga tashqi chizilgan shar radiusini toping.`,
                `Радиус основания конуса равен $${d}$, высота $${h}$. Найдите радиус шара, описанного около конуса.`,
                `A cone has base radius $${d}$ and height $${h}$. Find the radius of the circumscribed ball.`,
              ),
          (l * l) / (2 * h),
          [
            T(
              `Markaz balandlikda; ${pyr ? 'yon qirra' : 'yasovchi'} $l=\\sqrt{${d}^2+${h}^2}=${l}$.`,
              `Центр лежит на высоте; ${pyr ? 'боковое ребро' : 'образующая'} $l=\\sqrt{${d}^2+${h}^2}=${l}$.`,
              `The centre lies on the height; the ${pyr ? 'lateral edge' : 'slant height'} is $l=\\sqrt{${d}^2+${h}^2}=${l}$.`,
            ),
            T(
              `Markazdan uchgacha va asos uchigacha masofa $R$: $(${h}-R)^2+${d}^2=R^2 \\Rightarrow R=\\frac{${h}^2+${d}^2}{2\\cdot ${h}}=\\frac{l^2}{2h}$.`,
              `Расстояния от центра до вершины и до точки основания равны $R$: $(${h}-R)^2+${d}^2=R^2 \\Rightarrow R=\\frac{${h}^2+${d}^2}{2\\cdot ${h}}=\\frac{l^2}{2h}$.`,
              `The centre is $R$ from the apex and from a base point: $(${h}-R)^2+${d}^2=R^2 \\Rightarrow R=\\frac{${h}^2+${d}^2}{2\\cdot ${h}}=\\frac{l^2}{2h}$.`,
            ),
            S(`$R=\\frac{${l * l}}{${2 * h}}=${frac(l * l, 2 * h)}$`),
          ],
          [
            T(
              `Shar markazi uzunligi $${h}$ bo'lgan balandlik ustida yotadi; asosdagi nuqta markazdan $${d}$ masofada.`,
              `Центр шара лежит на высоте длины $${h}$; точка основания удалена от центра основания на $${d}$.`,
              `The centre of the ball lies on the height of length $${h}$; a base point is $${d}$ from the centre of the base.`,
            ),
            T(
              `Markazdan uchgacha va asos nuqtasigacha masofalar teng: $(${h}-R)^2+${d}^2=R^2$.`,
              `Расстояния от центра до вершины и до точки основания равны: $(${h}-R)^2+${d}^2=R^2$.`,
              `The distances from the centre to the apex and to a base point are equal: $(${h}-R)^2+${d}^2=R^2$.`,
            ),
            T(
              `Kerakli to'g'ri burchakli uchburchakning katetlari: $${d}$ va $h-R$.`,
              `Катеты нужного прямоугольного треугольника: $${d}$ и $h-R$.`,
              `The legs of the right triangle you need are $${d}$ and $h-R$.`,
            ),
          ],
          `solve((${h}-R)**2+${d}**2-R**2,R)[0]`.replace(/R/g, 'k'),
          ansFrac(l * l, 2 * h),
        );
      }
      const [rr, hh, R] = r.pick(PY);
      return num(
        T(
          `Silindrning asos radiusi $${rr}$, balandligi $${2 * hh}$. Silindrga tashqi chizilgan shar radiusini toping.`,
          `Радиус основания цилиндра равен $${rr}$, высота $${2 * hh}$. Найдите радиус шара, описанного около цилиндра.`,
          `A cylinder has base radius $${rr}$ and height $${2 * hh}$. Find the radius of the circumscribed ball.`,
        ),
        R,
        [
          T(
            "Shar markazi — silindr o'qining o'rtasi.",
            'Центр шара — середина оси цилиндра.',
            "The centre of the ball is the midpoint of the cylinder's axis.",
          ),
          S(
            `$R=\\sqrt{r^2+\\left(\\frac h2\\right)^2}=\\sqrt{${rr}^2+${hh}^2}=\\sqrt{${rr * rr + hh * hh}}=${R}$`,
          ),
        ],
        [
          T(
            `Silindrning o'q kesimi — $${2 * rr}\\times${2 * hh}$ to'g'ri to'rtburchak.`,
            `Осевое сечение цилиндра — прямоугольник $${2 * rr}\\times${2 * hh}$.`,
            `The axial section is a $${2 * rr}\\times${2 * hh}$ rectangle.`,
          ),
          T(
            `Shar diametri — shu to'g'ri to'rtburchakning diagonali; radius uchun yarim o'lchamlar $${rr}$ va $${hh}$ yetarli.`,
            `Диаметр шара — диагональ этого прямоугольника; для радиуса достаточно половин $${rr}$ и $${hh}$.`,
            `The diameter of the ball is the diagonal of this rectangle; for the radius use the halves $${rr}$ and $${hh}$.`,
          ),
          S(`$R^2=${rr}^2+${hh}^2=${rr * rr + hh * hh}$`),
        ],
        `sqrt(${rr}**2+(${2 * hh}/2)**2)`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [u, h, m] = r.pick(PY);
        return num(
          T(
            `Muntazam to'rtburchakli piramida asosining tomoni $${2 * u}$, balandligi $${h}$. Piramidaga ichki chizilgan shar radiusini toping.`,
            `Сторона основания правильной четырёхугольной пирамиды равна $${2 * u}$, высота $${h}$. Найдите радиус вписанного в пирамиду шара.`,
            `A regular square pyramid has base side $${2 * u}$ and height $${h}$. Find the radius of the inscribed ball.`,
          ),
          (u * h) / (u + m),
          [
            T(
              `Apofemalar orqali kesim — teng yonli uchburchak: asosi $${2 * u}$, balandligi $${h}$, yon tomoni (apofema) $m=\\sqrt{${h}^2+${u}^2}=${m}$.`,
              `Сечение через апофемы — равнобедренный треугольник с основанием $${2 * u}$, высотой $${h}$ и боковой стороной (апофемой) $m=\\sqrt{${h}^2+${u}^2}=${m}$.`,
              `The section through the apothems is an isosceles triangle with base $${2 * u}$, height $${h}$ and legs (apothems) $m=\\sqrt{${h}^2+${u}^2}=${m}$.`,
            ),
            T(
              `Shar radiusi — bu uchburchakning ichki aylanasi radiusi: $r=\\frac{S}{p}=\\frac{${u}\\cdot ${h}}{${u}+${m}}$.`,
              `Радиус шара — радиус вписанной окружности этого треугольника: $r=\\frac{S}{p}=\\frac{${u}\\cdot ${h}}{${u}+${m}}$.`,
              `The ball's radius is the inradius of this triangle: $r=\\frac{S}{p}=\\frac{${u}\\cdot ${h}}{${u}+${m}}$.`,
            ),
            S(`$r=\\frac{${u * h}}{${u + m}}=${frac(u * h, u + m)}$`),
          ],
          [
            T(
              `Piramidani qarama-qarshi apofemalardan o'tuvchi tekislik bilan kesing: asosi $${2 * u}$, balandligi $${h}$ bo'lgan teng yonli uchburchak.`,
              `Рассеките пирамиду плоскостью через апофемы противоположных граней: получится равнобедренный треугольник с основанием $${2 * u}$ и высотой $${h}$.`,
              `Cut the pyramid by the plane through opposite apothems: an isosceles triangle with base $${2 * u}$ and height $${h}$.`,
            ),
            T(
              `Shar — shu uchburchakning ichki aylanasi: $r=\\frac{S}{p}$, apofema $m=\\sqrt{${h}^2+${u}^2}$.`,
              `Шар — вписанная окружность этого треугольника: $r=\\frac{S}{p}$, апофема $m=\\sqrt{${h}^2+${u}^2}$.`,
              `The ball is the incircle of this triangle: $r=\\frac{S}{p}$, apothem $m=\\sqrt{${h}^2+${u}^2}$.`,
            ),
            S(`$m=${m}$, $S=${u}\\cdot ${h}$, $p=${u}+${m}$`),
          ],
          `Rational(${u}*${h},1)/(${u}+sqrt(${h}**2+${u}**2))`,
          ansFrac(u * h, u + m),
        );
      }
      if (kind === 1) {
        const [p, q, c] = r.pick(PY);
        const k = r.int(1, 2);
        const P = p * k;
        const Q = q * k;
        const C = c * k;
        const rad2 = P + Q - C; // = 2r = h
        const V = (P * Q * rad2) / 2;
        return num(
          T(
            `To'g'ri prizmaning asosi — katetlari $${P}$ va $${Q}$ bo'lgan to'g'ri burchakli uchburchak. Prizmaga shar ichki chizilgan. Prizma hajmini toping.`,
            `Основание прямой призмы — прямоугольный треугольник с катетами $${P}$ и $${Q}$. В призму вписан шар. Найдите объём призмы.`,
            `A right prism has a right-triangle base with legs $${P}$ and $${Q}$, and a ball is inscribed in it. Find the volume of the prism.`,
          ),
          V,
          [
            T(
              `Shar radiusi asosga ichki chizilgan aylana radiusiga teng: gipotenuza $${C}$, $r=\\frac{${P}+${Q}-${C}}{2}=${rad2 / 2}$.`,
              `Радиус шара равен радиусу окружности, вписанной в основание: гипотенуза $${C}$, $r=\\frac{${P}+${Q}-${C}}{2}=${rad2 / 2}$.`,
              `The ball's radius equals the inradius of the base: hypotenuse $${C}$, $r=\\frac{${P}+${Q}-${C}}{2}=${rad2 / 2}$.`,
            ),
            T(
              `Shar ikkala asosga urinadi, demak $h=2r=${rad2}$.`,
              `Шар касается обоих оснований, поэтому $h=2r=${rad2}$.`,
              `The ball touches both bases, so $h=2r=${rad2}$.`,
            ),
            S(`$V=\\frac12\\cdot ${P}\\cdot ${Q}\\cdot ${rad2}=${V}$`),
          ],
          [
            T(
              `Ichki shar yon yoqlarga urinadi — uning radiusi katetlari $${P}$ va $${Q}$ bo'lgan asosning ichki aylanasi radiusi; ikkala asosga ham urinadi.`,
              `Вписанный шар касается боковых граней — его радиус равен радиусу окружности, вписанной в основание с катетами $${P}$ и $${Q}$; он касается и обоих оснований.`,
              `The inscribed ball touches the lateral faces — its radius is the inradius of the base with legs $${P}$ and $${Q}$; it touches both bases too.`,
            ),
            T(
              `Gipotenuza $\\sqrt{${P}^2+${Q}^2}$; to'g'ri burchakli uchburchakda $r=\\frac{a+b-c}{2}$.`,
              `Гипотенуза $\\sqrt{${P}^2+${Q}^2}$; в прямоугольном треугольнике $r=\\frac{a+b-c}{2}$.`,
              `The hypotenuse is $\\sqrt{${P}^2+${Q}^2}$; a right triangle has $r=\\frac{a+b-c}{2}$.`,
            ),
            T(
              `$c=${C}$, $r=${rad2 / 2}$; prizma balandligi shar diametri $${rad2}$.`,
              `$c=${C}$, $r=${rad2 / 2}$; высота призмы равна диаметру шара $${rad2}$.`,
              `$c=${C}$, $r=${rad2 / 2}$; the prism height is the diameter $${rad2}$.`,
            ),
          ],
          `Rational(1,2)*${P}*${Q}*(${P}+${Q}-sqrt(${P}**2+${Q}**2))`,
        );
      }
      const rho = r.int(1, 9);
      const h = r.int(1, 12);
      const nu = rho * rho + h * h;
      const de = 2 * h;
      return num(
        T(
          `Muntazam uchburchakli piramida asosiga tashqi chizilgan aylana radiusi $${rho}$, piramida balandligi $${h}$. Piramidaga tashqi chizilgan shar radiusini toping.`,
          `Радиус окружности, описанной около основания правильной треугольной пирамиды, равен $${rho}$, высота пирамиды $${h}$. Найдите радиус описанного шара.`,
          `In a regular triangular pyramid the circumradius of the base is $${rho}$ and the height is $${h}$. Find the radius of the circumscribed ball.`,
        ),
        nu / de,
        [
          T(
            `Shar markazi $O_1$ balandlikda, uchdan $R$ masofada: $O_1O=|${h}-R|$, $OA=${rho}$.`,
            `Центр шара $O_1$ лежит на высоте на расстоянии $R$ от вершины: $O_1O=|${h}-R|$, $OA=${rho}$.`,
            `The centre $O_1$ lies on the height at distance $R$ from the apex: $O_1O=|${h}-R|$, $OA=${rho}$.`,
          ),
          S(`$(${h}-R)^2+${rho}^2=R^2 \\Rightarrow ${2 * h}R=${h * h}+${rho * rho}$`),
          S(`$R=\\frac{${nu}}{${de}}=${frac(nu, de)}$`),
        ],
        [
          T(
            `Markaz $${h}$ uzunlikdagi balandlikda yotadi; asos uchi asos markazidan $${rho}$ masofada.`,
            `Центр лежит на высоте длины $${h}$; вершина основания удалена от центра основания на $${rho}$.`,
            `The centre lies on the height of length $${h}$; a base vertex is $${rho}$ from the centre of the base.`,
          ),
          T(
            `Markazdan uchgacha va asos uchigacha masofalar teng: $(${h}-R)^2+${rho}^2=R^2$.`,
            `Расстояния от центра до вершины пирамиды и до вершины основания равны: $(${h}-R)^2+${rho}^2=R^2$.`,
            `The centre is equally far from the apex and from a base vertex: $(${h}-R)^2+${rho}^2=R^2$.`,
          ),
          T(
            "Markaz asosdan pastda ham bo'lishi mumkin — kvadratdagi tenglama buni hisobga oladi.",
            'Центр может оказаться и ниже основания — уравнение с квадратом это учитывает.',
            'The centre may even be below the base — the squared equation handles that.',
          ),
        ],
        `solve((${h}-k)**2+${rho}**2-k**2,k)[0]`,
        ansFrac(nu, de),
      );
    },
  },
};

export const dts11Skills: SkillDef[] = [sections, frustum, spheres];
