/** Teachers' attestation, specification rows 22–35: planimetry, vectors, solids. */
import type { Figure, FigureItem, Pt } from '../../figure';
import type { Draft, SkillDef } from '../../gen/types';
import type { Rng } from '../../gen/rng';
import { cv, sN } from '../../gen/text';
import { H, S, T, deg, frac, gcd, mc, mcf, mcn, piOpt, sqOpt } from '../../programs/bank-kit';

const rnd = (p: Pt): Pt => [Number(p[0].toFixed(3)), Number(p[1].toFixed(3))];
const seg = (a: Pt, b: Pt, o: { dash?: boolean; bold?: boolean } = {}): FigureItem => ({ t: 'seg', a: rnd(a), b: rnd(b), ...o }); // prettier-ignore
const txt = (at: Pt, s: string, pos?: 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'): FigureItem => ({ t: 'text', at: rnd(at), s, ...(pos ? { pos } : {}) }); // prettier-ignore
const mid = (a: Pt, b: Pt): Pt => rnd([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
const rad = (d: number) => (d * Math.PI) / 180;
/** Distinct option strings without the answer. */
const wrong = (ans: string, ds: string[]) => [...new Set(ds)].filter((x) => x !== ans).slice(0, 3);
/** k√n in lowest form. */
const root = (n: number): [number, number] => {
  let k = 1;
  for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) [n, k] = [n / (i * i), k * i];
  return [k, n];
};
const rt = (n: number) => sqOpt(...root(n));

// ───────────── triangles ─────────────

function zigzag(r: Rng): Draft {
  // a ∥ b, broken line: angles α (at a), x (vertex), β (at b): x = α + β
  const al = 5 * r.int(4, 11);
  const be = 5 * r.int(4, 11);
  const x = al + be;
  const ask = r.int(0, 1) === 1; // ask x or β
  const h1 = 2;
  const v: Pt = [h1 / Math.tan(rad(al)), 0];
  const A: Pt = [0, h1];
  const B: Pt = [v[0] - h1 / Math.tan(rad(be)), -h1];
  const right = Math.max(v[0], 1) + 1.6;
  const left = Math.min(0, B[0]) - 1.2;
  const figure: Figure = {
    alt: T(
      "Ikki parallel to'g'ri chiziq va ular orasidagi siniq chiziq",
      'Две параллельные прямые и ломаная между ними',
      'Two parallel lines and a broken line between them',
    ),
    items: [
      seg([left, h1], [right, h1]),
      seg([left, -h1], [right, -h1]),
      seg(A, v),
      seg(v, B),
      { t: 'angle', v: A, a: [right, h1], b: rnd(v), s: `${al}°` },
      { t: 'angle', v: rnd(B), a: [right, -h1], b: rnd(v), s: ask ? 'x' : `${be}°` },
      { t: 'angle', v: rnd(v), a: A, b: rnd(B), s: ask ? `${x}°` : 'x' },
      txt([right, h1], 'a', 'e'),
      txt([right, -h1], 'b', 'e'),
    ],
  };
  const ans = ask ? be : x;
  return {
    ...mcn(
      T(
        `Rasmda $a\\parallel b$. ${ask ? `Siniq chiziq uchidagi burchak $${deg(x)}$, uning $a$ bilan burchagi $${deg(al)}$` : `Siniq chiziq $a$ va $b$ bilan $${deg(al)}$ va $${deg(be)}$ li burchaklar hosil qiladi`}. $x$ burchakni toping (gradusda).`,
        `На рисунке $a\\parallel b$. ${ask ? `Угол при вершине ломаной $${deg(x)}$, её угол с прямой $a$ равен $${deg(al)}$` : `Ломаная образует с прямыми $a$ и $b$ углы $${deg(al)}$ и $${deg(be)}$`}. Найдите угол $x$ (в градусах).`,
        `In the figure $a\\parallel b$. ${ask ? `The angle at the vertex of the broken line is $${deg(x)}$ and its angle with $a$ is $${deg(al)}$` : `The broken line makes angles of $${deg(al)}$ and $${deg(be)}$ with $a$ and $b$`}. Find the angle $x$ in degrees.`,
      ),
      ans,
      ask ? [180 - x, x, al, be + 5] : [180 - x, Math.abs(al - be), 180 - al, x + 5],
      [
        T(
          "Sinish nuqtasidan $a$ va $b$ ga parallel to'g'ri chiziq o'tkazamiz.",
          'Через вершину ломаной проводим прямую, параллельную $a$ и $b$.',
          'Draw a line through the vertex parallel to $a$ and $b$.',
        ),
        T(
          "U burchakni ikki qismga bo'ladi, har biri ichki almashinuvchi burchakka teng.",
          'Она делит угол на две части, каждая равна накрест лежащему углу.',
          'It splits the angle into two parts, each equal to an alternate interior angle.',
        ),
        ask
          ? S(`$${deg(x)}=${deg(al)}+x\\Rightarrow x=${deg(be)}$`)
          : S(`$x=${deg(al)}+${deg(be)}=${deg(x)}$`),
      ],
      H(
        T(
          "Yordamchi parallel to'g'ri chiziq o'tkazing.",
          'Проведите вспомогательную параллельную прямую.',
          'Draw an auxiliary parallel line.',
        ),
        T(
          'Ichki almashinuvchi burchaklar teng.',
          'Накрест лежащие углы равны.',
          'Alternate interior angles are equal.',
        ),
        T(
          "O'rtadagi burchak ikki chetki burchak yig'indisiga teng.",
          'Средний угол равен сумме двух крайних.',
          'The middle angle equals the sum of the two outer ones.',
        ),
      ),
      // exterior angle of the triangle cut off by extending one side
      ask ? `solve(Eq(180 - (180 - ${al} - x), ${x}), x)[0]` : `180 - (180 - ${al} - ${be})`,
      { pos: true, step: 5 },
    ),
    figure,
  };
}

function bisectorArea(r: Rng): Draft {
  // BD : AC = cos A · tg(A/2) is at most 0.3, so AC has to be long enough
  const d = r.int(2, 8);
  const c = 2 * r.int(Math.ceil(1.75 * d), 3 * d);
  const ans = (d * c) / 2;
  // drawing: right angle at B, AB = 4, angle A = 60°
  const A: Pt = [0, 4];
  const B: Pt = [0, 0];
  const Cc: Pt = [6.93, 0];
  const D: Pt = [2.31, 0];
  const figure: Figure = {
    alt: T(
      "B burchagi to'g'ri ABC uchburchak, AD bissektrisa, ADC uchburchak bo'yalgan",
      'Прямоугольный треугольник ABC с прямым углом B, биссектриса AD, треугольник ADC закрашен',
      'Triangle ABC with a right angle at B, bisector AD, triangle ADC shaded',
    ),
    items: [
      { t: 'poly', p: [A, B, Cc] },
      { t: 'poly', p: [A, D, Cc], shade: true },
      { t: 'right', v: B, a: A, b: Cc },
      { t: 'angle', v: A, a: B, b: D },
      { t: 'angle', v: A, a: D, b: Cc },
      txt(A, 'A', 'n'),
      txt(B, 'B', 'sw'),
      txt(Cc, 'C', 'se'),
      txt(D, 'D', 's'),
      txt(mid(B, D), String(d), 's'),
      txt(mid(A, Cc), String(c), 'ne'),
    ],
  };
  return {
    ...mcn(
      T(
        `$ABC$ uchburchakda $\\angle B=90^\\circ$, $AD$ bissektrisa, $BD=${d}$, $AC=${c}$. $ADC$ uchburchak yuzini toping.`,
        `В треугольнике $ABC$ $\\angle B=90^\\circ$, $AD$ — биссектриса, $BD=${d}$, $AC=${c}$. Найдите площадь треугольника $ADC$.`,
        `In triangle $ABC$ $\\angle B=90^\\circ$, $AD$ is a bisector, $BD=${d}$ and $AC=${c}$. Find the area of triangle $ADC$.`,
      ),
      ans,
      [2 * ans, d + c, ans / 2, ans + d],
      [
        T(
          'Bissektrisa nuqtasi burchak tomonlaridan teng uzoqlikda yotadi.',
          'Точка биссектрисы равноудалена от сторон угла.',
          'A point of the bisector is equidistant from the sides of the angle.',
        ),
        T(
          `$D$ dan $AC$ gacha masofa $BD=${d}$ ga teng, bu $ADC$ uchburchakning $AC$ ga tushirilgan balandligi.`,
          `Расстояние от $D$ до $AC$ равно $BD=${d}$; это высота треугольника $ADC$ к $AC$.`,
          `The distance from $D$ to $AC$ equals $BD=${d}$, the height of triangle $ADC$ onto $AC$.`,
        ),
        S(`$S=\\frac{1}{2}\\cdot ${c}\\cdot ${d}=${ans}$`),
      ],
      H(
        T(
          '$D$ nuqtadan $AC$ ga perpendikulyar tushiring.',
          'Опустите из $D$ перпендикуляр на $AC$.',
          'Drop a perpendicular from $D$ to $AC$.',
        ),
        T(
          "Bissektrisaning masofa haqidagi xossasini qo'llang.",
          'Примените свойство биссектрисы о расстояниях.',
          'Use the distance property of a bisector.',
        ),
        S(`$S=\\frac{1}{2}AC\\cdot BD$`),
      ),
      // bisector theorem: DC = BD·AC/AB, area = DC·AB/2
      `simplify((${d}*${c}/x)*x/2)`,
      { pos: true },
    ),
    figure,
  };
}

function cevians(r: Rng): Draft {
  // BD:DC = m:n on BC, AE:EC = p:q on AC; O = AD ∩ BE; ask AO:OD
  const [m, n] = r.pick([[1, 2], [2, 1], [1, 3], [3, 2], [2, 3], [1, 1]] as const); // prettier-ignore
  const [p, q] = r.pick([[1, 2], [2, 1], [3, 1], [1, 3], [3, 2], [2, 5]] as const); // prettier-ignore
  // Menelaus for ADC and line B-O-E: (AO/OD)(DB/BC)(CE/EA) = 1
  const num = p * (m + n);
  const den = q * m;
  const g = gcd(num, den);
  const A: Pt = [1.8, 4];
  const B: Pt = [0, 0];
  const Cc: Pt = [6, 0];
  const D: Pt = rnd([(6 * m) / (m + n), 0]);
  const E: Pt = rnd([1.8 + (4.2 * p) / (p + q), 4 - (4 * p) / (p + q)]);
  const t = num / (num + den);
  const O: Pt = rnd([1.8 + (D[0] - 1.8) * t, 4 - 4 * t]);
  const ratio = (a: number, b: number) => {
    const k = gcd(a, b);
    return `$${a / k}:${b / k}$`;
  };
  const ans = ratio(num, den);
  return {
    ...mc(
      T(
        `$ABC$ uchburchakda $D\\in BC$, $BD:DC=${m}:${n}$; $E\\in AC$, $AE:EC=${p}:${q}$. $AD$ va $BE$ kesmalar $O$ da kesishadi. $AO:OD$ ni toping.`,
        `В треугольнике $ABC$ $D\\in BC$, $BD:DC=${m}:${n}$; $E\\in AC$, $AE:EC=${p}:${q}$. Отрезки $AD$ и $BE$ пересекаются в точке $O$. Найдите $AO:OD$.`,
        `In triangle $ABC$ $D\\in BC$ with $BD:DC=${m}:${n}$ and $E\\in AC$ with $AE:EC=${p}:${q}$. Segments $AD$ and $BE$ meet at $O$. Find $AO:OD$.`,
      ),
      ans,
      wrong(ans, [
        ratio(p, q),
        ratio(p * (m + n), q * n),
        ratio(num + den, den),
        ratio(p + m, q + n),
        ratio(num + 1, den),
      ]),
      [
        T(
          "$ADC$ uchburchak va $B$, $O$, $E$ nuqtalardan o'tuvchi to'g'ri chiziq uchun Menelay teoremasini yozamiz.",
          'Запишем теорему Менелая для треугольника $ADC$ и прямой через $B$, $O$, $E$.',
          "Apply Menelaus' theorem to triangle $ADC$ and the line through $B$, $O$, $E$.",
        ),
        S(`$\\frac{AO}{OD}\\cdot\\frac{DB}{BC}\\cdot\\frac{CE}{EA}=1$`),
        S(
          `$\\frac{AO}{OD}=\\frac{BC}{DB}\\cdot\\frac{EA}{CE}=\\frac{${m + n}}{${m}}\\cdot\\frac{${p}}{${q}}=${frac(num, den)}$`,
        ),
      ],
      H(
        T(
          "Uchburchak va kesuvchi to'g'ri chiziqni tanlang.",
          'Выберите треугольник и секущую прямую.',
          'Choose a triangle and a transversal line.',
        ),
        T(
          'Menelay teoremasi yoki $D$ dan $BE$ ga parallel chizish yordam beradi.',
          'Поможет теорема Менелая или прямая через $D$, параллельная $BE$.',
          "Use Menelaus' theorem or a line through $D$ parallel to $BE$.",
        ),
        S(`$\\frac{AO}{OD}=\\frac{BC}{BD}\\cdot\\frac{AE}{EC}$`),
      ),
      // coordinates: B(0,0), C(1,0), A(0,1)
      `(lambda t: t/(1 - t))(solve([Eq(x*Rational(${m},${m + n}), y*Rational(${p},${p + q})), Eq(1 - x, y*Rational(${q},${p + q}))], [x, y])[x])`,
      `${num / g}/${den / g}`,
    ),
    figure: {
      alt: T(
        'ABC uchburchak, AD va BE kesmalar O nuqtada kesishadi',
        'Треугольник ABC, отрезки AD и BE пересекаются в точке O',
        'Triangle ABC with segments AD and BE meeting at O',
      ),
      items: [
        { t: 'poly', p: [A, B, Cc] },
        seg(A, D),
        seg(B, E),
        txt(A, 'A', 'n'),
        txt(B, 'B', 'sw'),
        txt(Cc, 'C', 'se'),
        txt(D, 'D', 's'),
        txt(E, 'E', 'ne'),
        { t: 'dot', at: O },
        txt(O, 'O', 'se'),
      ],
    },
  };
}

// ───────────── quadrilaterals ─────────────

function trapezoidParts(r: Rng): Draft {
  const a = r.int(1, 7);
  const b = r.int(a + 1, 10);
  const whole = r.int(0, 1) === 1;
  const ans = whole ? (a + b) ** 2 : a * b;
  const [wB, wT] = [6, (6 * a) / b];
  const x0 = (6 - wT) * 0.4;
  const A: Pt = [0, 0];
  const D: Pt = [wB, 0];
  const B: Pt = rnd([x0, 3.4]);
  const Cc: Pt = rnd([x0 + wT, 3.4]);
  const O: Pt = rnd([(Cc[0] * b) / (a + b), (3.4 * b) / (a + b)]);
  return {
    ...mcn(
      T(
        `$ABCD$ trapetsiyaning diagonallari $O$ nuqtada kesishadi. Asoslarga yopishgan $BOC$ va $AOD$ uchburchaklar yuzlari $${a * a}$ va $${b * b}$. ${whole ? 'Trapetsiya' : '$AOB$ uchburchak'} yuzini toping.`,
        `Диагонали трапеции $ABCD$ пересекаются в точке $O$. Площади прилежащих к основаниям треугольников $BOC$ и $AOD$ равны $${a * a}$ и $${b * b}$. Найдите площадь ${whole ? 'трапеции' : 'треугольника $AOB$'}.`,
        `The diagonals of trapezoid $ABCD$ meet at $O$. The triangles $BOC$ and $AOD$ on the bases have areas $${a * a}$ and $${b * b}$. Find the area of ${whole ? 'the trapezoid' : 'triangle $AOB$'}.`,
      ),
      ans,
      whole
        ? [a * a + b * b, a * a + b * b + a * b, 2 * (a * a + b * b), ans + a]
        : [(a * a + b * b) / 2, a + b, 2 * a * b, ans + 1],
      [
        T(
          `$BOC\\sim AOD$, yuzlar nisbati $\\frac{${a * a}}{${b * b}}$, demak $\\frac{BO}{OD}=${frac(a, b)}$.`,
          `$BOC\\sim AOD$, отношение площадей $\\frac{${a * a}}{${b * b}}$, значит $\\frac{BO}{OD}=${frac(a, b)}$.`,
          `$BOC\\sim AOD$ with area ratio $\\frac{${a * a}}{${b * b}}$, so $\\frac{BO}{OD}=${frac(a, b)}$.`,
        ),
        T(
          `$AOB$ va $AOD$ ning balandligi umumiy: $S_{AOB}=${frac(a, b)}\\cdot ${b * b}=${a * b}$. Xuddi shunday $S_{COD}=${a * b}$.`,
          `У $AOB$ и $AOD$ общая высота: $S_{AOB}=${frac(a, b)}\\cdot ${b * b}=${a * b}$. Так же $S_{COD}=${a * b}$.`,
          `$AOB$ and $AOD$ share a height: $S_{AOB}=${frac(a, b)}\\cdot ${b * b}=${a * b}$. Likewise $S_{COD}=${a * b}$.`,
        ),
        ...(whole
          ? [S(`$S=${a * a}+${b * b}+2\\cdot ${a * b}=(${a}+${b})^2=${ans}$`)]
          : [
              T(
                `Umuman, $S_{AOB}=\\sqrt{S_1S_2}$.`,
                `В общем случае $S_{AOB}=\\sqrt{S_1S_2}$.`,
                `In general $S_{AOB}=\\sqrt{S_1S_2}$.`,
              ),
            ]),
      ],
      H(
        T(
          "Asoslarga yopishgan uchburchaklar o'xshash.",
          'Треугольники при основаниях подобны.',
          'The triangles on the bases are similar.',
        ),
        T(
          "O'xshashlik koeffitsiyenti yuzlar nisbatining kvadrat ildizi.",
          'Коэффициент подобия равен корню из отношения площадей.',
          'The ratio of similarity is the square root of the ratio of areas.',
        ),
        whole ? S('$S=(\\sqrt{S_1}+\\sqrt{S_2})^2$') : S('$S_{AOB}=\\sqrt{S_1\\cdot S_2}$'),
      ),
      whole
        ? `(lambda h: (${a} + ${b})*h/2)(2*Rational(${a * a},${a})*Rational(${a + b},${a}))`
        : `Rational(${b}*2*${a * b},2*${a + b})*Rational(${a + b},${b})`,
      { pos: true },
    ),
    figure: {
      alt: T(
        'ABCD trapetsiya, diagonallari O nuqtada kesishadi',
        'Трапеция ABCD, диагонали пересекаются в точке O',
        'Trapezoid ABCD with diagonals meeting at O',
      ),
      items: [
        { t: 'poly', p: [A, B, Cc, D] },
        seg(A, Cc),
        seg(B, D),
        txt(A, 'A', 'sw'),
        txt(B, 'B', 'nw'),
        txt(Cc, 'C', 'ne'),
        txt(D, 'D', 'se'),
        txt(O, 'O', 'n'),
      ],
    },
  };
}

function rectanglePoint(r: Rng): Draft {
  for (;;) {
    const [u, v, w, z] = [r.int(1, 8), r.int(1, 8), r.int(1, 8), r.int(1, 8)];
    // point P at (u, v) in a rectangle (u+w) x (v+z)
    const pa = u * u + v * v;
    const pb = u * u + z * z;
    const pc = w * w + z * z;
    const pd = w * w + v * v;
    const ok = [pa, pb, pc].every((n) => Number.isInteger(Math.sqrt(n)));
    if (!ok && !(root(pa)[1] <= 30 && root(pb)[1] <= 30 && root(pc)[1] <= 30)) continue;
    if (u === w || v === z || pd === pb) continue;
    const W = 6;
    const k = W / (u + w);
    const Hh = Math.min(5, Math.max(2.6, (v + z) * k));
    const P: Pt = rnd([u * k, (v / (v + z)) * Hh]);
    const show = (n: number) => rt(n).replace(/\$/g, '');
    const lab = (n: number) => {
      const [q, m] = root(n);
      return m === 1 ? String(q) : `${q === 1 ? '' : q}√${m}`;
    };
    const ans = rt(pd);
    return {
      ...mc(
        T(
          `$ABCD$ to'g'ri to'rtburchak ichidagi $P$ nuqta uchun $PA=${show(pa)}$, $PB=${show(pb)}$, $PC=${show(pc)}$. $PD$ ni toping.`,
          `Для точки $P$ внутри прямоугольника $ABCD$ $PA=${show(pa)}$, $PB=${show(pb)}$, $PC=${show(pc)}$. Найдите $PD$.`,
          `For a point $P$ inside rectangle $ABCD$ $PA=${show(pa)}$, $PB=${show(pb)}$ and $PC=${show(pc)}$. Find $PD$.`,
        ),
        ans,
        wrong(ans, [
          rt(pa + pc),
          rt(Math.abs(pa + pb - pc) || pb + 1),
          rt(pd + 3),
          rt(pb),
          rt(pd + 5),
          rt(pd + 1),
        ]),
        [
          T(
            "$P$ dan tomonlarga perpendikulyarlar tushirib, to'rtta masofaning kvadratini Pifagor teoremasi bilan yozamiz.",
            'Опускаем из $P$ перпендикуляры на стороны и записываем квадраты расстояний по теореме Пифагора.',
            'Drop perpendiculars from $P$ to the sides and write the squares of the distances by Pythagoras.',
          ),
          S('$PA^2+PC^2=PB^2+PD^2$'),
          S(`$PD^2=${pa}+${pc}-${pb}=${pd}\\Rightarrow PD=${show(pd)}$`),
        ],
        H(
          T(
            "Nuqtadan to'rtala tomonga perpendikulyar tushiring.",
            'Опустите из точки перпендикуляры на все стороны.',
            'Drop perpendiculars from the point to all four sides.',
          ),
          T(
            "Qarama-qarshi uchlargacha masofalar kvadratlari yig'indisini solishtiring.",
            'Сравните суммы квадратов расстояний до противоположных вершин.',
            'Compare the sums of the squares of the distances to opposite vertices.',
          ),
          S('$PA^2+PC^2=PB^2+PD^2$'),
        ),
        `sqrt(Integer(${w})**2 + Integer(${v})**2)`,
        root(pd)[1] === 1 ? String(root(pd)[0]) : `${root(pd)[0]}*sqrt(${root(pd)[1]})`,
      ),
      figure: {
        alt: T(
          "ABCD to'g'ri to'rtburchak va uning ichidagi P nuqta uchlar bilan tutashtirilgan",
          'Прямоугольник ABCD и точка P внутри, соединённая с вершинами',
          'Rectangle ABCD with an inner point P joined to the vertices',
        ),
        items: [
          { t: 'poly', p: [[0, 0], [0, Number(Hh.toFixed(3))], [W, Number(Hh.toFixed(3))], [W, 0]] }, // prettier-ignore
          seg(P, [0, 0]),
          seg(P, [0, Hh]),
          seg(P, [W, Hh]),
          seg(P, [W, 0], { dash: true }),
          txt([0, 0], 'A', 'sw'),
          txt([0, Hh], 'B', 'nw'),
          txt([W, Hh], 'C', 'ne'),
          txt([W, 0], 'D', 'se'),
          txt(P, 'P', 'e'),
          txt(mid(P, [W, 0]), '?', 'n'),
          ...(lab(pa).length < 5 ? [txt(mid(P, [0, 0]), lab(pa), 'e')] : []),
        ],
      },
    };
  }
}

function squareSemicircle(r: Rng): Draft {
  // square side a, semicircle on a side as diameter; tangent from the opposite corner: EF; known: tangent cuts side at a/4
  const k = r.int(1, 6);
  const a = 4 * k;
  const which = r.int(0, 1);
  // Square ABCD side 4k, semicircle with diameter AB inside; tangent from C meets AD at E: AE = k, CE = 5k
  const ans = which === 0 ? 5 * k : (a * (a - k)) / 2; // CE or area of triangle CDE
  const s = 4;
  const A: Pt = [0, 0];
  const B: Pt = [s, 0];
  const Cc: Pt = [s, s];
  const D: Pt = [0, s];
  const E: Pt = [0, 1];
  return {
    ...mcn(
      T(
        `$ABCD$ kvadratning tomoni $${a}$. $AB$ tomonni diametr qilib kvadrat ichiga yarim aylana chizilgan. $C$ uchidan yarim aylanaga o'tkazilgan urinma $AD$ ni $E$ nuqtada kesadi. ${which === 0 ? '$CE$ ni' : '$CDE$ uchburchak yuzini'} toping.`,
        `Сторона квадрата $ABCD$ равна $${a}$. На стороне $AB$ как на диаметре внутрь квадрата построена полуокружность. Касательная к ней из вершины $C$ пересекает $AD$ в точке $E$. Найдите ${which === 0 ? '$CE$' : 'площадь треугольника $CDE$'}.`,
        `Square $ABCD$ has side $${a}$. A semicircle with diameter $AB$ is drawn inside it. The tangent to it from $C$ meets $AD$ at $E$. Find ${which === 0 ? '$CE$' : 'the area of triangle $CDE$'}.`,
      ),
      ans,
      which === 0 ? [a, 6 * k, 5 * k + 1, 4 * k + 2] : [8 * k * k, 4 * k * k, ans + k, 12 * k * k],
      [
        T(
          `Bir nuqtadan o'tkazilgan urinmalar teng: urinish nuqtasi $K$ bo'lsa, $CK=CB=${a}$, $EK=EA=x$.`,
          `Отрезки касательных из одной точки равны: если $K$ — точка касания, то $CK=CB=${a}$, $EK=EA=x$.`,
          `Tangents from one point are equal: with $K$ the point of tangency $CK=CB=${a}$ and $EK=EA=x$.`,
        ),
        T(
          `$CDE$ to'g'ri burchakli: $(${a}+x)^2=${a}^2+(${a}-x)^2$.`,
          `Треугольник $CDE$ прямоугольный: $(${a}+x)^2=${a}^2+(${a}-x)^2$.`,
          `Triangle $CDE$ is right-angled: $(${a}+x)^2=${a}^2+(${a}-x)^2$.`,
        ),
        S(`$${4 * a}x=${a * a}\\Rightarrow x=${k}$`),
        which === 0
          ? S(`$CE=${a}+${k}=${ans}$`)
          : S(`$S=\\frac{1}{2}\\cdot ${a}\\cdot ${a - k}=${ans}$`),
      ],
      H(
        T(
          "Bir nuqtadan o'tkazilgan urinmalar haqida nima bilasiz?",
          'Что вы знаете о касательных из одной точки?',
          'What do you know about tangents from one point?',
        ),
        T(
          '$AE=x$ deb belgilab, $CDE$ uchburchakka Pifagor teoremasini yozing.',
          'Обозначьте $AE=x$ и примените теорему Пифагора к $CDE$.',
          'Let $AE=x$ and use Pythagoras in $CDE$.',
        ),
        S(`$x=\\frac{${a}}{4}$`),
      ),
      `(lambda t: ${which === 0 ? `sqrt(${a}**2 + (${a} - t)**2)` : `${a}*(${a} - t)/2`})([v for v in solve(Eq((${2 * k}*(x + ${a}))**2, ${4 * k * k}*(Integer(${a})**2 + (${a} - x)**2)), x) if v > 0 and v < ${a}][0])`,
      { pos: true },
    ),
    figure: {
      alt: T(
        'ABCD kvadrat, AB diametrli yarim aylana va C dan unga urinma CE',
        'Квадрат ABCD, полуокружность с диаметром AB и касательная CE из вершины C',
        'Square ABCD, a semicircle on diameter AB and the tangent CE from C',
      ),
      items: [
        { t: 'poly', p: [A, B, Cc, D] },
        { t: 'arc', c: [2, 0], rx: 2, ry: 2, from: 0, to: 180 },
        seg(Cc, E, { bold: true }),
        txt(A, 'A', 'sw'),
        txt(B, 'B', 'se'),
        txt(Cc, 'C', 'ne'),
        txt(D, 'D', 'nw'),
        txt(E, 'E', 'w'),
      ],
    },
  };
}

// ───────────── circles ─────────────

function chords(r: Rng): Draft {
  for (;;) {
    const a = r.int(2, 9);
    const b = r.int(2, 12);
    const c = r.int(2, 9);
    if ((a * b) % c || c === a || c === b) continue;
    const ans = (a * b) / c;
    if (ans === a || ans === b || ans > 30) continue;
    return mcn(
      T(
        `Aylananing $AB$ va $CD$ vatarlari $M$ nuqtada kesishadi. $AM=${a}$, $MB=${b}$, $CM=${c}$. $MD$ ni toping.`,
        `Хорды $AB$ и $CD$ окружности пересекаются в точке $M$. $AM=${a}$, $MB=${b}$, $CM=${c}$. Найдите $MD$.`,
        `Chords $AB$ and $CD$ of a circle meet at $M$. $AM=${a}$, $MB=${b}$, $CM=${c}$. Find $MD$.`,
      ),
      ans,
      [a + b - c, (a * c) / b, (b * c) / a, ans + 1],
      [
        T(
          "$AMC$ va $DMB$ uchburchaklar o'xshash (bir yoyga tiralgan burchaklar teng), shuning uchun $AM\\cdot MB=CM\\cdot MD$.",
          'Треугольники $AMC$ и $DMB$ подобны (вписанные углы на одной дуге равны), поэтому $AM\\cdot MB=CM\\cdot MD$.',
          'Triangles $AMC$ and $DMB$ are similar (inscribed angles on the same arc are equal), so $AM\\cdot MB=CM\\cdot MD$.',
        ),
        S(`$MD=\\frac{${a}\\cdot ${b}}{${c}}=${ans}$`),
      ],
      H(
        T(
          'Kesishuvchi vatarlar xossasini eslang.',
          'Вспомните свойство пересекающихся хорд.',
          'Recall the property of intersecting chords.',
        ),
        T(
          "Har bir vatar bo'laklarining ko'paytmasini yozing.",
          'Запишите произведения отрезков каждой хорды.',
          'Write the product of the parts of each chord.',
        ),
        S(`$${a}\\cdot ${b}=${c}\\cdot MD$`),
      ),
      `solve(Eq(${a}*${b}, ${c}*x), x)[0]`,
      { pos: true },
    );
  }
}

function incircleParts(r: Rng): Draft {
  const m = r.int(2, 12);
  const n = r.int(m + 1, 15);
  const ans = m * n;
  return mcn(
    T(
      `To'g'ri burchakli uchburchakka ichki chizilgan aylana gipotenuzani urinish nuqtasida $${m}$ va $${n}$ ga teng bo'laklarga ajratadi. Uchburchak yuzini toping.`,
      `Вписанная окружность делит гипотенузу прямоугольного треугольника точкой касания на отрезки $${m}$ и $${n}$. Найдите площадь треугольника.`,
      `The incircle of a right triangle touches the hypotenuse at a point dividing it into parts $${m}$ and $${n}$. Find the area of the triangle.`,
    ),
    ans,
    [ans / 2, 2 * ans, ((m + n) * m) / 2, ans + m],
    [
      T(
        `Katetlar $r+${m}$ va $r+${n}$ (urinma kesmalari teng).`,
        `Катеты равны $r+${m}$ и $r+${n}$ (отрезки касательных равны).`,
        `The legs are $r+${m}$ and $r+${n}$ (equal tangents).`,
      ),
      S(`$(r+${m})^2+(r+${n})^2=${m + n}^2\\Rightarrow r^2+${m + n}r=${m * n}$`),
      S(
        `$S=\\frac{(r+${m})(r+${n})}{2}=\\frac{r^2+${m + n}r+${m * n}}{2}=\\frac{${m * n}+${m * n}}{2}=${ans}$`,
      ),
    ],
    H(
      T(
        'Uchlardan aylanagacha urinma kesmalari teng.',
        'Отрезки касательных из вершин равны.',
        'Tangent segments from a vertex are equal.',
      ),
      T(
        'Katetlarni $r$ orqali yozib, Pifagor teoremasini ishlating.',
        'Выразите катеты через $r$ и примените теорему Пифагора.',
        'Write the legs through $r$ and use Pythagoras.',
      ),
      S(`$r^2+${m + n}r=${m}\\cdot ${n}$`),
    ),
    `(lambda t: (t + ${m})*(t + ${n})/2)(max(solve((x + ${m})**2 + (x + ${n})**2 - ${(m + n) ** 2}, x)))`,
    { pos: true },
  );
}

function commonTangent(r: Rng): Draft {
  const [p, q] = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [1, 5], [3, 5]] as const); // prettier-ignore
  const k = r.pick([1, 1, 1, 2]);
  const R = q * q * k;
  const rr = p * p * k;
  const ans = 2 * p * q * k;
  const sc = 2.4 / R;
  const [a, b] = [2.4, rr * sc];
  const d = 2 * Math.sqrt(a * b);
  return {
    ...mcn(
      T(
        `Radiuslari $${R}$ va $${rr}$ bo'lgan aylanalar tashqi tomondan urinadi. Ularning umumiy tashqi urinmasining urinish nuqtalari orasidagi $AB$ kesmani toping.`,
        `Окружности радиусов $${R}$ и $${rr}$ касаются внешним образом. Найдите отрезок $AB$ их общей внешней касательной между точками касания.`,
        `Circles of radii $${R}$ and $${rr}$ touch externally. Find the segment $AB$ of their common external tangent between the points of tangency.`,
      ),
      ans,
      [R + rr, R - rr, p * q * k, ans + 1],
      [
        T(
          `Markazlar orasidagi masofa $R+r=${R + rr}$.`,
          `Расстояние между центрами $R+r=${R + rr}$.`,
          `The distance between the centres is $R+r=${R + rr}$.`,
        ),
        T(
          `Kichik aylana markazidan $AB$ ga parallel o'tkazsak, kateti $R-r=${R - rr}$ bo'lgan to'g'ri burchakli uchburchak hosil bo'ladi.`,
          `Проводим через центр меньшей окружности прямую, параллельную $AB$: получаем прямоугольный треугольник с катетом $R-r=${R - rr}$.`,
          `Draw a line through the smaller centre parallel to $AB$: a right triangle with leg $R-r=${R - rr}$ appears.`,
        ),
        S(`$AB=\\sqrt{(R+r)^2-(R-r)^2}=2\\sqrt{Rr}=2\\sqrt{${R * rr}}=${ans}$`),
      ],
      H(
        T(
          'Markazlarni va urinish nuqtalarini tutashtiring.',
          'Соедините центры и точки касания.',
          'Join the centres and the points of tangency.',
        ),
        T(
          "To'g'ri burchakli trapetsiya hosil bo'ladi; balandligini Pifagor teoremasi bilan toping.",
          'Получится прямоугольная трапеция; её высоту найдите по теореме Пифагора.',
          'A right trapezoid appears; find its height by Pythagoras.',
        ),
        S('$AB=2\\sqrt{Rr}$'),
      ),
      `sqrt(Integer(${R + rr})**2 - Integer(${R - rr})**2)`,
      { pos: true },
    ),
    figure: {
      alt: T(
        'Tashqi urinuvchi ikki aylana va umumiy tashqi urinma AB',
        'Две внешне касающиеся окружности и общая внешняя касательная AB',
        'Two externally touching circles and their common tangent AB',
      ),
      items: [
        { t: 'circle', c: [0, a], r: a },
        { t: 'circle', c: rnd([d, b]), r: Number(b.toFixed(3)) },
        seg([-a, 0], [d + Math.max(b, 0.8), 0]),
        { t: 'dot', at: [0, 0] },
        { t: 'dot', at: rnd([d, 0]) },
        txt([0, 0], 'A', 's'),
        txt([d, 0], 'B', 's'),
        { t: 'dot', at: [0, a] },
        { t: 'dot', at: rnd([d, b]) },
        txt([0, a], String(R), 'n'),
        ...(b > 0.35 ? [txt([d, b], String(rr), 'n')] : []),
      ],
    },
  };
}

// ───────────── vectors ─────────────

const vec = (v: readonly number[]) =>
  T(`(${v.join('; ')})`, `(${v.join('; ')})`, `(${v.join(', ')})`);

function perpendicularParam(r: Rng): Draft {
  const m = r.nz(-6, 6);
  const a2 = r.nz(-4, 4);
  const b1 = r.pick([1, 2, -1, -2]);
  const a3 = r.nz(-4, 4);
  const b3 = r.nz(-4, 4);
  // a=(m, a2, a3)·b=(b1, b2, b3)=0
  const need = -(m * b1 + a3 * b3);
  if (need % a2 !== 0) return perpendicularParam(r);
  const b2 = need / a2;
  if (Math.abs(b2) > 12) return perpendicularParam(r);
  const b = vec([b1, b2, b3]);
  const c = a2 * b2 + a3 * b3;
  return mcn(
    T(
      `$\\vec a(m; ${a2}; ${a3})$ va $\\vec b${b.uz}$ vektorlar $m$ ning qanday qiymatida perpendikulyar?`,
      `При каком $m$ векторы $\\vec a(m; ${a2}; ${a3})$ и $\\vec b${b.ru}$ перпендикулярны?`,
      `For which $m$ are the vectors $\\vec a(m, ${a2}, ${a3})$ and $\\vec b${b.en}$ perpendicular?`,
    ),
    m,
    [-m, c, m + 1, m - 2],
    [
      T(
        'Perpendikulyarlik sharti: $\\vec a\\cdot\\vec b=0$.',
        'Условие перпендикулярности: $\\vec a\\cdot\\vec b=0$.',
        'Condition: $\\vec a\\cdot\\vec b=0$.',
      ),
      S(`$${cv(b1, 'm')}${c === 0 ? '' : sN(c)}=0\\Rightarrow m=${m}$`),
    ],
    H(
      T(
        "Skalyar ko'paytma nimaga teng bo'lishi kerak?",
        'Чему должно равняться скалярное произведение?',
        'What must the dot product equal?',
      ),
      T(
        "Mos koordinatalarni ko'paytirib qo'shing.",
        'Перемножьте соответствующие координаты и сложите.',
        'Multiply matching coordinates and add.',
      ),
      S(`$${cv(b1, 'm')}${c === 0 ? '' : sN(c)}=0$`),
    ),
    `solve(${b1}*x + ${a2}*(${b2}) + ${a3}*(${b3}), x)[0]`,
  );
}

function sumLength(r: Rng): Draft {
  const a = r.int(2, 8);
  const b = r.int(2, 8);
  const ang = r.pick([60, 120]);
  const minus = r.int(0, 1) === 1;
  const s = (ang === 60 ? 1 : -1) * (minus ? -1 : 1);
  const n = a * a + b * b + s * a * b;
  const ans = rt(n);
  const sign = minus ? '-' : '+';
  return mc(
    T(
      `$|\\vec a|=${a}$, $|\\vec b|=${b}$, ular orasidagi burchak $${deg(ang)}$. $|\\vec a${sign}\\vec b|$ ni toping.`,
      `$|\\vec a|=${a}$, $|\\vec b|=${b}$, угол между векторами $${deg(ang)}$. Найдите $|\\vec a${sign}\\vec b|$.`,
      `$|\\vec a|=${a}$, $|\\vec b|=${b}$ and the angle between them is $${deg(ang)}$. Find $|\\vec a${sign}\\vec b|$.`,
    ),
    ans,
    wrong(ans, [
      rt(a * a + b * b - s * a * b),
      rt(a * a + b * b),
      rt((a + b) ** 2),
      rt(n + 1),
      rt(n + 2),
    ]),
    [
      S(`$|\\vec a${sign}\\vec b|^2=|\\vec a|^2${sign}2\\,\\vec a\\cdot\\vec b+|\\vec b|^2$`),
      S(
        `$\\vec a\\cdot\\vec b=${a}\\cdot ${b}\\cdot\\cos ${deg(ang)}=${frac(ang === 60 ? a * b : -a * b, 2)}$`,
      ),
      S(
        `$${a * a}${s > 0 ? '+' : '-'}${a * b}+${b * b}=${n}\\Rightarrow ${ans.replace(/\$/g, '')}$`,
      ),
    ],
    H(
      T(
        "Uzunlikning kvadratini skalyar ko'paytma orqali yozing.",
        'Запишите квадрат длины через скалярное произведение.',
        'Write the squared length as a dot product.',
      ),
      S(`$\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos\\varphi$`),
      S(`$\\sqrt{${a}^2${s > 0 ? '+' : '-'}${a}\\cdot ${b}+${b}^2}$`),
    ),
    // coordinates: a on the x-axis
    `sqrt((${a} ${minus ? '-' : '+'} ${b}*cos(${ang}*pi/180))**2 + (${b}*sin(${ang}*pi/180))**2)`,
    root(n)[1] === 1 ? String(root(n)[0]) : `${root(n)[0]}*sqrt(${root(n)[1]})`,
  );
}

function pointPlane(r: Rng): Draft {
  const [a, b, c, n] = r.pick([[1, 2, 2, 3], [2, 1, 2, 3], [2, 3, 6, 7], [3, 4, 12, 13], [1, 4, 8, 9], [2, 6, 3, 7], [4, 4, 7, 9]] as const); // prettier-ignore
  const [sa, sb, sc] = [r.pick([1, -1]), r.pick([1, -1]), 1];
  const P = [r.int(-3, 4), r.int(-3, 4), r.int(-3, 4)];
  const dist = r.int(1, 5);
  const v = sa * a * P[0]! + sb * b * P[1]! + sc * c * P[2]!;
  const d = r.pick([1, -1]) * dist * n - v;
  if (d === 0) return pointPlane(r);
  const pl = `${cv(sa * a, 'x')}${sb * b < 0 ? '-' : '+'}${cv(b, 'y')}+${cv(c, 'z')}${sN(d)}=0`;
  const p = vec(P);
  return mcn(
    T(
      `$M${p.uz}$ nuqtadan $${pl}$ tekislikkacha masofani toping.`,
      `Найдите расстояние от точки $M${p.ru}$ до плоскости $${pl}$.`,
      `Find the distance from the point $M${p.en}$ to the plane $${pl}$.`,
    ),
    dist,
    [dist * n, n, dist + 1, dist + 2],
    [
      S('$\\rho=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$'),
      S(`$|Ax_0+By_0+Cz_0+D|=${dist * n}$`),
      S(`$\\sqrt{${a * a}+${b * b}+${c * c}}=${n},\\quad\\rho=\\frac{${dist * n}}{${n}}=${dist}$`),
    ],
    H(
      T(
        'Nuqtadan tekislikkacha masofa formulasini eslang.',
        'Вспомните формулу расстояния от точки до плоскости.',
        'Recall the formula for the distance to a plane.',
      ),
      T(
        "Suratda nuqta koordinatalari tekislik tenglamasiga qo'yiladi.",
        'В числителе координаты точки подставляются в уравнение плоскости.',
        'In the numerator the coordinates are put into the equation of the plane.',
      ),
      S(`$\\sqrt{${a * a}+${b * b}+${c * c}}=${n}$`),
    ),
    // foot of the perpendicular: M + t·n
    `(lambda t: Abs(t)*${n})(solve((${P[0]} ${sN(sa * a)}*x)*(${sa * a}) + (${P[1]} ${sN(sb * b)}*x)*(${sb * b}) + (${P[2]} + ${c}*x)*${c} ${sN(d)}, x)[0])`,
    { pos: true },
  );
}

// ───────────── polyhedra ─────────────

function boxFaces(r: Rng): Draft {
  const s = r
    .shuffle([1, 2, 3, 4, 5, 6, 7, 8])
    .slice(0, 3)
    .sort((x, y) => x - y);
  const [a, b, c] = s as [number, number, number];
  const ans = a * b * c;
  return mcn(
    T(
      `To'g'ri burchakli parallelepipedning bitta uchidan chiquvchi uch yog'i yuzlari $${a * b}$, $${b * c}$ va $${a * c}$. Hajmini toping.`,
      `Площади трёх граней прямоугольного параллелепипеда с общей вершиной равны $${a * b}$, $${b * c}$ и $${a * c}$. Найдите объём.`,
      `Three faces of a rectangular box that share a vertex have areas $${a * b}$, $${b * c}$ and $${a * c}$. Find the volume.`,
    ),
    ans,
    [a * b + b * c + a * c, 2 * (a * b + b * c + a * c), 2 * ans, ans + a],
    [
      T(
        "Qirralar $a$, $b$, $c$ bo'lsa, yuzlar ko'paytmasi $(abc)^2=V^2$.",
        'Если рёбра $a$, $b$, $c$, то произведение площадей $(abc)^2=V^2$.',
        'With edges $a$, $b$, $c$ the product of the areas is $(abc)^2=V^2$.',
      ),
      S(`$V=\\sqrt{${a * b}\\cdot ${b * c}\\cdot ${a * c}}=\\sqrt{${ans * ans}}=${ans}$`),
    ],
    H(
      T(
        'Yuzlarni qirralar orqali yozing.',
        'Выразите площади через рёбра.',
        'Write the areas through the edges.',
      ),
      T(
        "Uchala yuzni bir-biriga ko'paytiring.",
        'Перемножьте три площади.',
        'Multiply the three areas together.',
      ),
      S(`$V^2=${a * b}\\cdot ${b * c}\\cdot ${a * c}$`),
    ),
    `(lambda s: s[0][0]*s[0][1]*s[0][2])([v for v in solve([Eq(x*y, ${a * b}), Eq(y*z, ${b * c}), Eq(x*z, ${a * c})], [x, y, z]) if v[0] > 0])`,
    { pos: true },
  );
}

function pyramidVolume(r: Rng): Draft {
  const a = 2 * r.int(1, 6);
  const [ang, n] = r.pick([
    [45, 1],
    [60, 3],
  ] as const);
  // regular quadrilateral pyramid, dihedral angle at the base → h = a/2 · tan
  const num = (a * a * a) / 2; // a²·(a/2)
  const f = frac(num, 3);
  const show = (k: string) => (n === 1 ? `$${k}$` : k.startsWith('\\frac') ? `$${k}\\sqrt{3}$` : `$${k === '1' ? '' : k}\\sqrt{3}$`); // prettier-ignore
  const ans = show(f);
  const h = n === 1 ? 2.6 : 3.6;
  const P: Pt[] = [[0, 0], [4, 0], [5.6, 1.5], [1.6, 1.5]]; // prettier-ignore
  const O: Pt = [2.8, 0.75];
  const V: Pt = [2.8, 0.75 + h];
  const K: Pt = [4.8, 0.75];
  return {
    ...mc(
      T(
        `Muntazam to'rtburchakli piramida asosining tomoni $${a}$, yon yog'i asos tekisligi bilan $${deg(ang)}$ burchak tashkil qiladi. Hajmini toping.`,
        `Сторона основания правильной четырёхугольной пирамиды равна $${a}$, боковая грань наклонена к основанию под углом $${deg(ang)}$. Найдите объём.`,
        `A regular square pyramid has base side $${a}$; its lateral faces make an angle of $${deg(ang)}$ with the base. Find the volume.`,
      ),
      ans,
      wrong(ans, [
        show(String(num)),
        show(frac(num, 6)),
        show(frac(2 * num, 3)),
        show(frac(num + 3, 3)),
      ]),
      [
        T(
          `Balandlik asosi kvadrat markazida. Markazdan tomongacha masofa $\\frac{${a}}{2}=${a / 2}$.`,
          `Основание высоты — центр квадрата. Расстояние от центра до стороны $\\frac{${a}}{2}=${a / 2}$.`,
          `The height falls at the centre of the square. The distance from the centre to a side is $\\frac{${a}}{2}=${a / 2}$.`,
        ),
        T(
          `$h=${a / 2}\\cdot\\operatorname{tg}${deg(ang)}=${n === 1 ? a / 2 : `${a === 2 ? '' : a / 2}\\sqrt{3}`}$.`,
          `$h=${a / 2}\\cdot\\operatorname{tg}${deg(ang)}=${n === 1 ? a / 2 : `${a === 2 ? '' : a / 2}\\sqrt{3}`}$.`,
          `$h=${a / 2}\\cdot\\tan ${deg(ang)}=${n === 1 ? a / 2 : `${a === 2 ? '' : a / 2}\\sqrt{3}`}$.`,
        ),
        S(`$V=\\frac{1}{3}\\cdot ${a}^2\\cdot h=${ans.replace(/\$/g, '')}$`),
      ],
      H(
        T(
          "Yon yoq va asos orasidagi burchak qaysi to'g'ri burchakli uchburchakda ko'rinadi?",
          'В каком прямоугольном треугольнике виден угол между боковой гранью и основанием?',
          'In which right triangle is the angle between a face and the base visible?',
        ),
        T(
          'Uchburchak: balandlik, apofema va markazdan tomongacha masofa.',
          'Треугольник: высота, апофема и расстояние от центра до стороны.',
          'The triangle of the height, the slant height and the distance from the centre to a side.',
        ),
        T(
          `$h=\\frac{a}{2}\\operatorname{tg}${deg(ang)}$, $V=\\frac{1}{3}a^2h$`,
          `$h=\\frac{a}{2}\\operatorname{tg}${deg(ang)}$, $V=\\frac{1}{3}a^2h$`,
          `$h=\\frac{a}{2}\\tan ${deg(ang)}$, $V=\\frac{1}{3}a^2h$`,
        ),
      ),
      `Rational(1,3)*${a}**2*(${a}*tan(${ang}*pi/180)/2)`,
      n === 1 ? `${num}/3` : `${num}*sqrt(3)/3`,
    ),
    figure: {
      alt: T(
        "Muntazam to'rtburchakli piramida, balandligi va apofemasi",
        'Правильная четырёхугольная пирамида с высотой и апофемой',
        'A regular square pyramid with its height and slant height',
      ),
      items: [
        seg(P[0]!, P[1]!),
        seg(P[1]!, P[2]!),
        seg(P[2]!, P[3]!, { dash: true }),
        seg(P[3]!, P[0]!, { dash: true }),
        seg(V, P[0]!),
        seg(V, P[1]!),
        seg(V, P[2]!),
        seg(V, P[3]!, { dash: true }),
        seg(V, O, { dash: true }),
        seg(O, K, { dash: true }),
        seg(V, K),
        { t: 'angle', v: K, a: O, b: V, s: `${ang}°` },
        txt(mid(P[0]!, P[1]!), String(a), 's'),
      ],
    },
  };
}

function cubeSection(r: Rng): Draft {
  const k = r.int(1, 6);
  const a = 2 * k;
  const kind = r.int(0, 1);
  // midpoints of 3 edges at a vertex: equilateral side k√2, area √3/2 k²; or hexagon through 6 midpoints: 3√3 k²
  const ans = kind === 0 ? (k % 2 === 0 ? sqOpt((k * k) / 2, 3) : k === 1 ? '$\\frac{\\sqrt{3}}{2}$' : `$\\frac{${k * k}\\sqrt{3}}{2}$`) : sqOpt(3 * k * k, 3); // prettier-ignore
  const o: Pt = [1.5, 1.2];
  const s = 4;
  const at = (x: number, y: number, z: number): Pt => rnd([x * s + y * o[0], z * s + y * o[1]]);
  const e = (p: [number, number, number], q: [number, number, number], dash = false) => seg(at(...p), at(...q), { dash }); // prettier-ignore
  const cube: FigureItem[] = [
    e([0, 0, 0], [1, 0, 0]),
    e([1, 0, 0], [1, 1, 0]),
    e([1, 1, 0], [0, 1, 0], true),
    e([0, 1, 0], [0, 0, 0], true), // prettier-ignore
    e([0, 0, 1], [1, 0, 1]),
    e([1, 0, 1], [1, 1, 1]),
    e([1, 1, 1], [0, 1, 1]),
    e([0, 1, 1], [0, 0, 1]), // prettier-ignore
    e([0, 0, 0], [0, 0, 1]),
    e([1, 0, 0], [1, 0, 1]),
    e([1, 1, 0], [1, 1, 1]),
    e([0, 1, 0], [0, 1, 1], true), // prettier-ignore
  ];
  const sect: Pt[] =
    kind === 0
      ? [at(0.5, 0, 1), at(1, 0.5, 1), at(1, 0, 0.5)]
      : [at(0.5, 0, 0), at(1, 0.5, 0), at(1, 1, 0.5), at(0.5, 1, 1), at(0, 0.5, 1), at(0, 0, 0.5)];
  return {
    ...mc(
      kind === 0
        ? T(
            `Qirrasi $${a}$ bo'lgan kubning bir uchidan chiquvchi uchta qirrasi o'rtalari orqali tekislik o'tkazilgan. Kesim yuzini toping.`,
            `Через середины трёх рёбер куба с ребром $${a}$, выходящих из одной вершины, проведена плоскость. Найдите площадь сечения.`,
            `A plane passes through the midpoints of the three edges at one vertex of a cube with edge $${a}$. Find the area of the section.`,
          )
        : T(
            `Qirrasi $${a}$ bo'lgan kub markazidan diagonaliga perpendikulyar tekislik o'tkazilgan. Kesim yuzini toping.`,
            `Через центр куба с ребром $${a}$ проведена плоскость, перпендикулярная его диагонали. Найдите площадь сечения.`,
            `A plane through the centre of a cube with edge $${a}$ is perpendicular to its diagonal. Find the area of the section.`,
          ),
      ans,
      wrong(ans, [
        sqOpt(k * k, 3),
        sqOpt(6 * k * k, 3),
        sqOpt(3 * k * k, 2),
        `$${4 * k * k}$`,
        sqOpt(2 * k * k, 3),
      ]),
      kind === 0
        ? [
            T(
              `Kesim teng tomonli uchburchak: tomoni $\\sqrt{${k}^2+${k}^2}=${rt(2 * k * k).replace(/\$/g, '')}$.`,
              `Сечение — равносторонний треугольник со стороной $\\sqrt{${k}^2+${k}^2}=${rt(2 * k * k).replace(/\$/g, '')}$.`,
              `The section is an equilateral triangle with side $\\sqrt{${k}^2+${k}^2}=${rt(2 * k * k).replace(/\$/g, '')}$.`,
            ),
            S(`$S=\\frac{\\sqrt{3}}{4}\\cdot ${2 * k * k}=${ans.replace(/\$/g, '')}$`),
          ]
        : [
            T(
              "Tekislik oltita qirraning o'rtasidan o'tadi, kesim muntazam oltiburchak.",
              'Плоскость проходит через середины шести рёбер, сечение — правильный шестиугольник.',
              'The plane passes through the midpoints of six edges; the section is a regular hexagon.',
            ),
            T(
              `Tomoni $\\sqrt{${k}^2+${k}^2}=${rt(2 * k * k).replace(/\$/g, '')}$, tomon kvadrati $${2 * k * k}$.`,
              `Его сторона $\\sqrt{${k}^2+${k}^2}=${rt(2 * k * k).replace(/\$/g, '')}$, квадрат стороны $${2 * k * k}$.`,
              `Its side is $\\sqrt{${k}^2+${k}^2}=${rt(2 * k * k).replace(/\$/g, '')}$ and the square of the side is $${2 * k * k}$.`,
            ),
            S(`$S=\\frac{3\\sqrt{3}}{2}\\cdot ${2 * k * k}=${ans.replace(/\$/g, '')}$`),
          ],
      H(
        T(
          'Kesim tomonlari kub yoqlarida yotadi: shaklini aniqlang.',
          'Стороны сечения лежат на гранях куба: определите его форму.',
          'The sides of the section lie on the faces: find its shape.',
        ),
        T(
          "Tomoni yarim qirralar bo'yicha Pifagor teoremasidan topiladi.",
          'Сторона находится по теореме Пифагора из половин рёбер.',
          'Its side follows from Pythagoras on half-edges.',
        ),
        kind === 0 ? S('$S=\\frac{\\sqrt{3}}{4}s^2$') : S('$S=\\frac{3\\sqrt{3}}{2}s^2$'),
      ),
      // area through the projection on the base: S = S_proj / cos, cos = 1/√3
      kind === 0
        ? `Rational(${k * k},2)*sqrt(3)`
        : `(Integer(${a})**2 - 2*Rational(${k * k},2))*sqrt(3)`,
      kind === 0 ? `${k * k}*sqrt(3)/2` : `${3 * k * k}*sqrt(3)`,
    ),
    figure: {
      alt:
        kind === 0
          ? T(
              "Kub va uchta qirra o'rtalari orqali o'tgan uchburchak kesim",
              'Куб и треугольное сечение через середины трёх рёбер',
              'A cube with a triangular section through three midpoints',
            )
          : T(
              "Kub va uning markazi orqali o'tgan oltiburchak kesim",
              'Куб и шестиугольное сечение через его центр',
              'A cube with a hexagonal section through its centre',
            ),
      items: [...cube, { t: 'poly', p: sect, shade: true }],
    },
  };
}

// ───────────── round solids ─────────────

function coneUnfold(r: Rng): Draft {
  const [p, q] = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 5], [5, 6], [4, 5], [1, 6], [5, 8]] as const); // prettier-ignore
  const k = r.int(1, 4);
  const R = p * k;
  const l = q * k;
  const ans = (360 * p) / q;
  return mcn(
    T(
      `Konus asosining radiusi $${R}$, yasovchisi $${l}$. Yon sirti yoyilmasidagi sektor burchagini (gradusda) toping.`,
      `Радиус основания конуса $${R}$, образующая $${l}$. Найдите угол сектора (в градусах) в развёртке боковой поверхности.`,
      `A cone has base radius $${R}$ and slant height $${l}$. Find the angle, in degrees, of the sector obtained by unrolling its lateral surface.`,
    ),
    ans,
    [ans / 2, 360 - ans, (180 * p) / q + 30, ans + 30],
    [
      T(
        'Sektor yoyi asos aylanasi uzunligiga teng: $l\\alpha=2\\pi R$.',
        'Дуга сектора равна длине окружности основания: $l\\alpha=2\\pi R$.',
        'The arc of the sector equals the circumference of the base: $l\\alpha=2\\pi R$.',
      ),
      S(`$\\alpha=360^\\circ\\cdot\\frac{${R}}{${l}}=${deg(ans)}$`),
    ],
    H(
      T(
        'Yoyilmaning yoyi nimaga teng?',
        'Чему равна дуга развёртки?',
        'What is the arc of the sector equal to?',
      ),
      T(
        "To'liq aylana $360^\\circ$ bilan nisbat tuzing.",
        'Составьте пропорцию с полной окружностью $360^\\circ$.',
        'Set up a proportion with the full circle $360^\\circ$.',
      ),
      S('$\\alpha=360^\\circ\\cdot\\frac{R}{l}$'),
    ),
    `solve(Eq(2*pi*${l}*x/360, 2*pi*${R}), x)[0]`,
    { pos: true, step: 10 },
  );
}

function sphereInCone(r: Rng): Draft {
  const [a, h, l] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [4, 3, 5], [12, 5, 13], [15, 8, 17], [9, 12, 15], [12, 9, 15], [12, 16, 20], [7, 24, 25]] as const); // prettier-ignore
  const num = a * h;
  const den = a + l;
  const F = (n: number, d: number) => frac(n, d);
  const rr = num / den;
  const sc = 4 / Math.max(a, h);
  const [A, HH] = [a * sc, h * sc];
  return {
    ...mcf(
      T(
        `Konus asosining radiusi $${a}$, balandligi $${h}$. Konusga ichki chizilgan shar radiusini toping.`,
        `Радиус основания конуса $${a}$, высота $${h}$. Найдите радиус вписанного в конус шара.`,
        `A cone has base radius $${a}$ and height $${h}$. Find the radius of the inscribed sphere.`,
      ),
      [num, den],
      [
        [h, 2],
        [num, l],
        [h, 3],
        [num, 2 * den],
      ],
      [
        T(
          `Yasovchi: $l=\\sqrt{${a}^2+${h}^2}=${l}$.`,
          `Образующая: $l=\\sqrt{${a}^2+${h}^2}=${l}$.`,
          `Slant height: $l=\\sqrt{${a}^2+${h}^2}=${l}$.`,
        ),
        T(
          "O'q kesim teng yonli uchburchak, shar kesimi unga ichki chizilgan doira.",
          'Осевое сечение — равнобедренный треугольник, сечение шара — вписанный в него круг.',
          'The axial section is an isosceles triangle with the section of the sphere as its incircle.',
        ),
        S(`$r=\\frac{S}{p}=\\frac{${a}\\cdot ${h}}{${a}+${l}}=${F(num, den)}$`),
      ],
      H(
        T("O'q kesimni chizing.", 'Нарисуйте осевое сечение.', 'Draw the axial section.'),
        T(
          "Uchburchakka ichki chizilgan aylana radiusi: yuz bo'lingan yarim perimetr.",
          'Радиус вписанной окружности: площадь, делённая на полупериметр.',
          'The inradius is the area divided by the semiperimeter.',
        ),
        S('$r=\\frac{Rh}{R+l}$'),
      ),
      // tangent of half of the base angle
      `(lambda t: ${a}*t)([v for v in solve(Eq(2*x/(1 - x**2), Rational(${h},${a})), x) if v > 0][0])`,
    ),
    figure: {
      alt: T(
        "Konusning o'q kesimi: teng yonli uchburchak va unga ichki chizilgan doira",
        'Осевое сечение конуса: равнобедренный треугольник с вписанным кругом',
        'Axial section of the cone: an isosceles triangle with its incircle',
      ),
      items: [
        { t: 'poly', p: [rnd([-A, 0]), rnd([A, 0]), rnd([0, HH])] },
        { t: 'circle', c: rnd([0, rr * sc]), r: Number((rr * sc).toFixed(3)), shade: true },
        seg([0, 0], [0, HH], { dash: true }),
        txt([A / 2, 0], String(a), 's'),
      ],
    },
  };
}

function cylinderInSphere(r: Rng): Draft {
  const [a, b, R] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [9, 12, 15], [12, 9, 15]] as const); // prettier-ignore
  const h = 2 * b;
  const what = r.pick(['volume', 'lateral', 'ratio'] as const);
  const V = a * a * h;
  const L = 2 * a * h;
  if (what === 'ratio') {
    const n = 4 * R * R;
    const d = L;
    return mcf(
      T(
        `Asos radiusi $${a}$, balandligi $${h}$ bo'lgan silindrga tashqi shar chizilgan. Shar sirtining silindr yon sirtiga nisbatini toping.`,
        `Около цилиндра с радиусом основания $${a}$ и высотой $${h}$ описан шар. Найдите отношение площади поверхности шара к боковой поверхности цилиндра.`,
        `A sphere is circumscribed about a cylinder with base radius $${a}$ and height $${h}$. Find the ratio of the area of the sphere to the lateral area of the cylinder.`,
      ),
      [n, d],
      [
        [R * R, d],
        [2 * R * R, d],
        [n, d + 2 * a * a],
        [R, a],
      ],
      [
        S(`$R=\\sqrt{${a}^2+\\left(\\frac{${h}}{2}\\right)^2}=\\sqrt{${a * a}+${b * b}}=${R}$`),
        T(
          `Shar sirti $4\\pi R^2=${n}\\pi$, silindr yon sirti $2\\pi rh=${L}\\pi$.`,
          `Поверхность шара $4\\pi R^2=${n}\\pi$, боковая поверхность цилиндра $2\\pi rh=${L}\\pi$.`,
          `Area of the sphere $4\\pi R^2=${n}\\pi$, lateral area of the cylinder $2\\pi rh=${L}\\pi$.`,
        ),
        S(`$\\frac{${n}}{${d}}${frac(n, d) === `\\frac{${n}}{${d}}` ? '' : `=${frac(n, d)}`}$`),
      ],
      H(
        T("O'q kesimni chizing.", 'Нарисуйте осевое сечение.', 'Draw the axial section.'),
        T(
          "Shar markazi silindr balandligining o'rtasida.",
          'Центр шара — середина высоты цилиндра.',
          'The centre of the sphere is the midpoint of the height.',
        ),
        S('$R^2=r^2+\\left(\\frac{h}{2}\\right)^2$'),
      ),
      `4*pi*(Integer(${a})**2 + Rational(${h},2)**2)/(2*pi*${a}*${h})`,
    );
  }
  const k = what === 'volume' ? V : L;
  const name =
    what === 'volume'
      ? T('hajmini', 'объём', 'volume')
      : T('yon sirtini', 'боковую поверхность', 'lateral area');
  return mc(
    T(
      `Radiusi $${R}$ bo'lgan sharga balandligi $${h}$ ga teng silindr ichki chizilgan. Silindr ${name.uz} toping.`,
      `В шар радиуса $${R}$ вписан цилиндр высотой $${h}$. Найдите ${name.ru} цилиндра.`,
      `A cylinder of height $${h}$ is inscribed in a sphere of radius $${R}$. Find the ${name.en} of the cylinder.`,
    ),
    piOpt(k),
    [...new Set([what === 'volume' ? L : V, R * R * h, 2 * k, k / 2, k + a])]
      .filter((v) => v !== k && Number.isInteger(v))
      .slice(0, 3)
      .map(piOpt),
    [
      T(
        "O'q kesim — doiraga ichki chizilgan to'g'ri to'rtburchak, diagonali shar diametri.",
        'Осевое сечение — прямоугольник, вписанный в круг; его диагональ равна диаметру шара.',
        'The axial section is a rectangle inscribed in a circle; its diagonal is the diameter of the sphere.',
      ),
      S(`$r=\\sqrt{${R}^2-${b}^2}=${a}$`),
      what === 'volume'
        ? S(`$V=\\pi r^2h=\\pi\\cdot ${a * a}\\cdot ${h}=${V}\\pi$`)
        : S(`$S=2\\pi rh=2\\pi\\cdot ${a}\\cdot ${h}=${L}\\pi$`),
    ],
    H(
      T("O'q kesimni chizing.", 'Нарисуйте осевое сечение.', 'Draw the axial section.'),
      T(
        "Shar radiusi, silindr radiusi va yarim balandlik Pifagor teoremasi bilan bog'langan.",
        'Радиус шара, радиус цилиндра и половина высоты связаны теоремой Пифагора.',
        'The radii and half the height are related by Pythagoras.',
      ),
      S(`$r^2=${R}^2-${b}^2$`),
    ),
    what === 'volume'
      ? `pi*(Integer(${R})**2 - Rational(${h},2)**2)*${h}`
      : `2*pi*sqrt(Integer(${R})**2 - Rational(${h},2)**2)*${h}`,
    `${k}*pi`,
  );
}

export const attGeometrySkills: SkillDef[] = [
  {
    id: 'att-triangles',
    title: T('Burchaklar va uchburchaklar', 'Углы и треугольники', 'Angles and triangles'),
    theory: T(
      "22–25-savollar; planimetriya imtihondagi eng katta bo'lim (8 ta savol).\n• Parallel to'g'ri chiziqlar orasidagi siniq chiziq: sinish nuqtasidan yordamchi parallel o'tkazing.\n• Bissektrisa nuqtasi tomonlardan teng uzoqlikda; $\\frac{BD}{DC}=\\frac{AB}{AC}$.\n• Umumiy burchakli uchburchaklar: $AC^2=AD\\cdot AB$ bo'lsa, $\\triangle ACD\\sim\\triangle ABC$ (Styuartdan ancha tez).\n• Menelay: $\\frac{AO}{OD}\\cdot\\frac{DB}{BC}\\cdot\\frac{CE}{EA}=1$; Cheva: uch kesma bir nuqtada kesishish sharti.\n• Yuz: $S=\\frac{1}{2}ab\\sin C=pr=\\frac{abc}{4R}$; balandligi umumiy uchburchaklarning yuzlari asoslari kabi nisbatda.\nChizmadagi \"teng ko'rinadi\" degan taxminga ishonmang: rasm masshtabsiz bo'ladi.",
      'Задания 22–25; планиметрия — самый большой раздел (8 вопросов).\n• Ломаная между параллельными: проведите через вершину вспомогательную параллельную.\n• Точка биссектрисы равноудалена от сторон; $\\frac{BD}{DC}=\\frac{AB}{AC}$.\n• Треугольники с общим углом: если $AC^2=AD\\cdot AB$, то $\\triangle ACD\\sim\\triangle ABC$ (намного быстрее Стюарта).\n• Менелай: $\\frac{AO}{OD}\\cdot\\frac{DB}{BC}\\cdot\\frac{CE}{EA}=1$; Чева: условие пересечения трёх отрезков в одной точке.\n• Площадь: $S=\\frac{1}{2}ab\\sin C=pr=\\frac{abc}{4R}$; площади треугольников с общей высотой относятся как основания.\nНе верьте тому, что «на рисунке кажется равным»: чертёж не в масштабе.',
      'Questions 22–25; planimetry is the largest section (8 questions).\n• A broken line between parallels: draw an auxiliary parallel through its vertex.\n• A point of a bisector is equidistant from the sides; $\\frac{BD}{DC}=\\frac{AB}{AC}$.\n• Triangles with a common angle: if $AC^2=AD\\cdot AB$ then $\\triangle ACD\\sim\\triangle ABC$ (much faster than Stewart).\n• Menelaus: $\\frac{AO}{OD}\\cdot\\frac{DB}{BC}\\cdot\\frac{CE}{EA}=1$; Ceva: the condition for three segments to meet at a point.\n• Area: $S=\\frac{1}{2}ab\\sin C=pr=\\frac{abc}{4R}$; areas of triangles with a common height are in the ratio of their bases.\nDo not trust what "looks equal": the drawing is not to scale.',
    ),
    templates: { easy: zigzag, medium: bisectorArea, hard: cevians },
  },
  {
    id: 'att-quadrilaterals',
    title: T(
      "To'rtburchak va ko'pburchaklar",
      'Четырёхугольники и многоугольники',
      'Quadrilaterals and polygons',
    ),
    theory: T(
      "26–27-savollar.\n• Trapetsiya diagonallari: asoslardagi uchburchaklar o'xshash, yon tomonlardagilari tengdosh: $S_{AOB}=\\sqrt{S_1S_2}$, $S=(\\sqrt{S_1}+\\sqrt{S_2})^2$.\n• To'g'ri to'rtburchak va ixtiyoriy nuqta: $PA^2+PC^2=PB^2+PD^2$.\n• Kvadrat ichidagi yarim aylanaga urinma: urinma kesmalari teng, so'ng Pifagor; tomon $a$ bo'lsa, $AE=\\frac{a}{4}$, $CE=\\frac{5a}{4}$.\n• Muntazam oltiburchak oltita teng tomonli uchburchakdan iborat: $S=\\frac{3\\sqrt{3}}{2}a^2$.\n• Parallelogramm yuzi $ab\\sin\\alpha$, diagonallar orqali $\\frac{1}{2}d_1d_2\\sin\\varphi$.\nKo'p qismga bo'lingan shaklda yuzni bitta kichik uchburchak yuzi $S$ orqali yozing.",
      'Задания 26–27.\n• Диагонали трапеции: треугольники при основаниях подобны, при боковых сторонах равновелики: $S_{AOB}=\\sqrt{S_1S_2}$, $S=(\\sqrt{S_1}+\\sqrt{S_2})^2$.\n• Прямоугольник и любая точка: $PA^2+PC^2=PB^2+PD^2$.\n• Касательная к полуокружности в квадрате: отрезки касательных равны, затем Пифагор; при стороне $a$ $AE=\\frac{a}{4}$, $CE=\\frac{5a}{4}$.\n• Правильный шестиугольник состоит из шести равносторонних треугольников: $S=\\frac{3\\sqrt{3}}{2}a^2$.\n• Площадь параллелограмма $ab\\sin\\alpha$, через диагонали $\\frac{1}{2}d_1d_2\\sin\\varphi$.\nВ фигуре из многих частей выражайте всё через площадь $S$ одного маленького треугольника.',
      'Questions 26–27.\n• Diagonals of a trapezoid: the triangles on the bases are similar, those on the legs have equal areas: $S_{AOB}=\\sqrt{S_1S_2}$, $S=(\\sqrt{S_1}+\\sqrt{S_2})^2$.\n• A rectangle and any point: $PA^2+PC^2=PB^2+PD^2$.\n• A tangent to a semicircle in a square: equal tangents, then Pythagoras; with side $a$ $AE=\\frac{a}{4}$ and $CE=\\frac{5a}{4}$.\n• A regular hexagon consists of six equilateral triangles: $S=\\frac{3\\sqrt{3}}{2}a^2$.\n• Area of a parallelogram $ab\\sin\\alpha$, through the diagonals $\\frac{1}{2}d_1d_2\\sin\\varphi$.\nIn a figure cut into many parts write everything through the area $S$ of one small triangle.',
    ),
    templates: { easy: trapezoidParts, medium: rectanglePoint, hard: squareSemicircle },
  },
  {
    id: 'att-circles',
    title: T('Aylana va doira', 'Окружность и круг', 'Circles'),
    theory: T(
      "28–29-savollar.\n• Ichki chizilgan burchak o'zi tiralgan yoyning yarmiga teng; diametrga tiralgani $90^\\circ$.\n• Vatarlar: $AM\\cdot MB=CM\\cdot MD$. Urinma va kesuvchi: $MA^2=MB\\cdot MC$.\n• Bir nuqtadan o'tkazilgan urinmalar teng.\n• To'g'ri burchakli uchburchakda ichki aylana gipotenuzani $m$ va $n$ ga bo'lsa, $S=mn$; $r=\\frac{a+b-c}{2}$.\n• Tashqi urinuvchi aylanalarning umumiy tashqi urinmasi $2\\sqrt{Rr}$.\n• Sinuslar teoremasi: $\\frac{a}{\\sin A}=2R$.\n• Ichki chizilgan to'rtburchakda qarama-qarshi burchaklar yig'indisi $180^\\circ$; tashqi chizilganda qarama-qarshi tomonlar yig'indisi teng.",
      'Задания 28–29.\n• Вписанный угол равен половине дуги; опирающийся на диаметр равен $90^\\circ$.\n• Хорды: $AM\\cdot MB=CM\\cdot MD$. Касательная и секущая: $MA^2=MB\\cdot MC$.\n• Касательные из одной точки равны.\n• Если вписанная окружность делит гипотенузу на $m$ и $n$, то $S=mn$; $r=\\frac{a+b-c}{2}$.\n• Общая внешняя касательная внешне касающихся окружностей $2\\sqrt{Rr}$.\n• Теорема синусов: $\\frac{a}{\\sin A}=2R$.\n• Во вписанном четырёхугольнике суммы противоположных углов по $180^\\circ$; в описанном равны суммы противоположных сторон.',
      'Questions 28–29.\n• An inscribed angle is half of its arc; an angle on a diameter is $90^\\circ$.\n• Chords: $AM\\cdot MB=CM\\cdot MD$. Tangent and secant: $MA^2=MB\\cdot MC$.\n• Tangents from one point are equal.\n• If the incircle divides the hypotenuse into $m$ and $n$ then $S=mn$; $r=\\frac{a+b-c}{2}$.\n• The common external tangent of externally touching circles is $2\\sqrt{Rr}$.\n• Law of sines: $\\frac{a}{\\sin A}=2R$.\n• In a cyclic quadrilateral opposite angles add up to $180^\\circ$; in a tangential one the sums of opposite sides are equal.',
    ),
    templates: { easy: chords, medium: incircleParts, hard: commonTangent },
  },
  {
    id: 'att-vectors',
    title: T('Vektorlar va koordinatalar', 'Векторы и координаты', 'Vectors and coordinates'),
    theory: T(
      "30–31-savollar.\n• $\\vec a\\cdot\\vec b=x_1x_2+y_1y_2+z_1z_2=|\\vec a||\\vec b|\\cos\\varphi$; perpendikulyarlik: ko'paytma $0$; kollinearlik: koordinatalar proporsional.\n• $|\\vec a\\pm\\vec b|^2=|\\vec a|^2\\pm 2\\vec a\\cdot\\vec b+|\\vec b|^2$.\n• Nuqtadan $Ax+By+Cz+D=0$ tekislikkacha: $\\rho=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$.\n• Sfera $(x-a)^2+(y-b)^2+(z-c)^2=R^2$: markazni topish uchun to'liq kvadrat ajrating.\n• Kesmani $\\lambda$ nisbatda bo'luvchi nuqta: $x=\\frac{x_1+\\lambda x_2}{1+\\lambda}$.\nBurchak o'tkir bo'lishi uchun skalyar ko'paytma musbat bo'lishi yetarli emas: yo'nalishdosh hol ($\\varphi=0$) chiqarib tashlanadi.",
      'Задания 30–31.\n• $\\vec a\\cdot\\vec b=x_1x_2+y_1y_2+z_1z_2=|\\vec a||\\vec b|\\cos\\varphi$; перпендикулярность: произведение $0$; коллинеарность: координаты пропорциональны.\n• $|\\vec a\\pm\\vec b|^2=|\\vec a|^2\\pm 2\\vec a\\cdot\\vec b+|\\vec b|^2$.\n• От точки до плоскости $Ax+By+Cz+D=0$: $\\rho=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$.\n• Сфера $(x-a)^2+(y-b)^2+(z-c)^2=R^2$: центр находят выделением полных квадратов.\n• Точка, делящая отрезок в отношении $\\lambda$: $x=\\frac{x_1+\\lambda x_2}{1+\\lambda}$.\nДля острого угла мало положительного скалярного произведения: исключите сонаправленный случай ($\\varphi=0$).',
      'Questions 30–31.\n• $\\vec a\\cdot\\vec b=x_1x_2+y_1y_2+z_1z_2=|\\vec a||\\vec b|\\cos\\varphi$; perpendicular: the product is $0$; collinear: proportional coordinates.\n• $|\\vec a\\pm\\vec b|^2=|\\vec a|^2\\pm 2\\vec a\\cdot\\vec b+|\\vec b|^2$.\n• Distance to the plane $Ax+By+Cz+D=0$: $\\rho=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$.\n• Sphere $(x-a)^2+(y-b)^2+(z-c)^2=R^2$: complete the squares to find the centre.\n• The point dividing a segment in the ratio $\\lambda$: $x=\\frac{x_1+\\lambda x_2}{1+\\lambda}$.\nFor an acute angle a positive dot product is not enough: exclude the case of the same direction ($\\varphi=0$).',
    ),
    templates: { easy: perpendicularParam, medium: sumLength, hard: pointPlane },
  },
  {
    id: 'att-polyhedra',
    title: T(
      'Prizma, piramida va kesimlar',
      'Призма, пирамида и сечения',
      'Prisms, pyramids and sections',
    ),
    theory: T(
      '32–33-savollar.\n• Prizma: $V=S_{asos}h$; piramida: $V=\\frac{1}{3}S_{asos}h$.\n• Parallelepiped: $d^2=a^2+b^2+c^2$; uch yoq yuzidan $V=\\sqrt{S_1S_2S_3}$.\n• Muntazam piramidada "yon yoq va asos orasidagi burchak" — apofema va ichki radius orasidagi burchak; "yon qirra va asos" — qirra va tashqi radius orasidagi burchak. Bu ikkisini almashtirish eng ko\'p xato.\n• Kesim yuzi: $S_{kesim}=\\frac{S_{proyeksiya}}{\\cos\\varphi}$.\n• Umumiy balandlikli piramidalar hajmlari asos yuzlari kabi nisbatda; bir uchdan chiqqan qirralardagi bo\'laklar uchun $\\frac{V_1}{V}=\\frac{x}{a}\\cdot\\frac{y}{b}\\cdot\\frac{z}{c}$.\nNuqtadan tekislikkacha masofani ko\'pincha hajmni ikki xil yozib topish oson.',
      'Задания 32–33.\n• Призма: $V=S_{осн}h$; пирамида: $V=\\frac{1}{3}S_{осн}h$.\n• Параллелепипед: $d^2=a^2+b^2+c^2$; по трём граням $V=\\sqrt{S_1S_2S_3}$.\n• В правильной пирамиде «угол между боковой гранью и основанием» — угол между апофемой и радиусом вписанной окружности; «ребро и основание» — между ребром и радиусом описанной. Перепутать их — самая частая ошибка.\n• Площадь сечения: $S_{сеч}=\\frac{S_{пр}}{\\cos\\varphi}$.\n• Объёмы пирамид с общей высотой относятся как площади оснований; для частей рёбер из одной вершины $\\frac{V_1}{V}=\\frac{x}{a}\\cdot\\frac{y}{b}\\cdot\\frac{z}{c}$.\nРасстояние от точки до плоскости часто проще найти, записав объём двумя способами.',
      'Questions 32–33.\n• Prism: $V=S_{base}h$; pyramid: $V=\\frac{1}{3}S_{base}h$.\n• Box: $d^2=a^2+b^2+c^2$; from three faces $V=\\sqrt{S_1S_2S_3}$.\n• In a regular pyramid the angle between a lateral face and the base is formed by the slant height and the inradius; between an edge and the base, by the edge and the circumradius. Mixing them up is the most common mistake.\n• Area of a section: $S=\\frac{S_{proj}}{\\cos\\varphi}$.\n• Pyramids with a common height have volumes in the ratio of their bases; for parts of edges from one vertex $\\frac{V_1}{V}=\\frac{x}{a}\\cdot\\frac{y}{b}\\cdot\\frac{z}{c}$.\nThe distance from a point to a plane is often easiest to get by writing a volume in two ways.',
    ),
    templates: { easy: boxFaces, medium: pyramidVolume, hard: cubeSection },
  },
  {
    id: 'att-round-solids',
    title: T('Silindr, konus, shar', 'Цилиндр, конус, шар', 'Cylinder, cone, sphere'),
    theory: T(
      "34–35-savollar.\n• Silindr: $V=\\pi r^2h$, $S_{yon}=2\\pi rh$. Konus: $V=\\frac{1}{3}\\pi r^2h$, $S_{yon}=\\pi rl$. Shar: $V=\\frac{4}{3}\\pi R^3$, $S=4\\pi R^2$.\n• Konus yoyilmasi: sektor burchagi $360^\\circ\\cdot\\frac{r}{l}$. Sirt bo'ylab eng qisqa yo'l yoyilmada to'g'ri kesma bo'ladi.\n• Jismlar kombinatsiyasi: o'q kesimni chizing, masala planimetriyaga aylanadi.\n• Konusga ichki chizilgan shar: $r=\\frac{Rh}{R+l}$; silindrga tashqi shar: $R^2=r^2+\\left(\\frac{h}{2}\\right)^2$.\n• O'xshash jismlarda hajmlar nisbati $k^3$, sirtlar nisbati $k^2$: suv quyilgan konus masalalari shu yerdan.\nTuzoq: berilgan diametrni radius deb olish.",
      'Задания 34–35.\n• Цилиндр: $V=\\pi r^2h$, $S_{бок}=2\\pi rh$. Конус: $V=\\frac{1}{3}\\pi r^2h$, $S_{бок}=\\pi rl$. Шар: $V=\\frac{4}{3}\\pi R^3$, $S=4\\pi R^2$.\n• Развёртка конуса: угол сектора $360^\\circ\\cdot\\frac{r}{l}$. Кратчайший путь по поверхности — отрезок на развёртке.\n• Комбинации тел: рисуйте осевое сечение, задача станет планиметрической.\n• Шар, вписанный в конус: $r=\\frac{Rh}{R+l}$; описанный около цилиндра: $R^2=r^2+\\left(\\frac{h}{2}\\right)^2$.\n• У подобных тел отношение объёмов $k^3$, поверхностей $k^2$: отсюда задачи о воде в конусе.\nЛовушка: принять данный диаметр за радиус.',
      'Questions 34–35.\n• Cylinder: $V=\\pi r^2h$, lateral area $2\\pi rh$. Cone: $V=\\frac{1}{3}\\pi r^2h$, lateral area $\\pi rl$. Sphere: $V=\\frac{4}{3}\\pi R^3$, $S=4\\pi R^2$.\n• Unrolled cone: sector angle $360^\\circ\\cdot\\frac{r}{l}$. The shortest path on the surface is a straight segment on the net.\n• Combined solids: draw the axial section and the problem becomes plane geometry.\n• Sphere inscribed in a cone: $r=\\frac{Rh}{R+l}$; circumscribed about a cylinder: $R^2=r^2+\\left(\\frac{h}{2}\\right)^2$.\n• Similar solids: volumes in the ratio $k^3$, surfaces $k^2$; problems about water in a cone use this.\nTrap: taking a given diameter for the radius.',
    ),
    templates: { easy: coneUnfold, medium: sphereInCone, hard: cylinderInSphere },
  },
];
