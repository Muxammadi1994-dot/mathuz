import type { SkillDef } from '../gen/types';
import { frac, fracPlain, gcd, poly, term, pN, sN, cv } from '../gen/text';
import { num, T } from './kit';

/** n-th root sign; the square root is written without an index. */
const rootN = (n: number) => (n === 2 ? '\\sqrt' : `\\sqrt[${n}]`);

/* ---------- small local helpers ---------- */
const D = '^\\circ';
/** Same text in all three languages (pure formulas). */
const S = (s: string) => T(s, s, s);
/** coefficient in front of a symbol: 1 → '', -1 → '-' */
const co = (k: number) => (k === 1 ? '' : k === -1 ? '-' : String(k));
/** a value that is a multiple of 1/2 as LaTeX */
const half = (v: number) => frac(Math.round(v * 2), 2);
const ROMAN = ['I', 'II', 'III', 'IV'];
const QUARTER = [
  '0<\\alpha<\\frac{\\pi}{2}',
  '\\frac{\\pi}{2}<\\alpha<\\pi',
  '\\pi<\\alpha<\\frac{3\\pi}{2}',
  '\\frac{3\\pi}{2}<\\alpha<2\\pi',
];
const SIN_SIGN = [1, 1, -1, -1];
const COS_SIGN = [1, -1, -1, 1];
const TRIPLES: [number, number, number][] = [
  [3, 4, 5],
  [4, 3, 5],
  [5, 12, 13],
  [12, 5, 13],
  [8, 15, 17],
  [15, 8, 17],
  [7, 24, 25],
  [24, 7, 25],
  [20, 21, 29],
  [21, 20, 29],
];
const pw = (b: number, e: number) => (e >= 0 ? `${b ** e}` : `\\frac{1}{${b ** -e}}`);
const pwS = (b: number, e: number) => (e >= 0 ? `${b ** e}` : `Rational(1,${b ** -e})`);

/* =====================================================================
 * Trigonometric functions
 * ===================================================================== */
const SIN_RAT: [number, number][] = [
  [0, 0],
  [30, 0.5],
  [90, 1],
  [150, 0.5],
  [180, 0],
  [210, -0.5],
  [270, -1],
  [330, -0.5],
];
const COS_RAT: [number, number][] = [
  [0, 1],
  [60, 0.5],
  [90, 0],
  [120, -0.5],
  [180, -1],
  [240, -0.5],
  [300, 0.5],
  [360, 1],
];

const trigFunctions: SkillDef = {
  id: 'g10-trig-functions',
  title: T('Trigonometrik funksiyalar', 'Тригонометрические функции', 'Trigonometric functions'),
  theory: T(
    `Birlik aylanada $P_\\alpha$ nuqta $(1;0)$ nuqtani $\\alpha$ burchakka burish natijasi bo'lsin. Uning koordinatalari: $\\cos\\alpha=x$, $\\sin\\alpha=y$, $\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}$. Radian o'lchov: $180^\\circ=\\pi$, ya'ni $1^\\circ=\\frac{\\pi}{180}$. Asosiy qiymatlar: $\\sin30^\\circ=\\frac12$, $\\sin45^\\circ=\\frac{\\sqrt2}{2}$, $\\sin60^\\circ=\\frac{\\sqrt3}{2}$, $\\cos60^\\circ=\\frac12$, $\\tan45^\\circ=1$. Ishoralar: I chorakda hammasi musbat, II da faqat $\\sin$, III da faqat $\\tan$, IV da faqat $\\cos$ musbat. Xossalar: $-1\\le\\sin x\\le1$, $-1\\le\\cos x\\le1$; $\\sin$ va $\\cos$ davri $2\\pi$, $\\tan$ davri $\\pi$; $\\sin(-x)=-\\sin x$ (toq), $\\cos(-x)=\\cos x$ (juft). Asosiy ayniyat: $\\sin^2\\alpha+\\cos^2\\alpha=1$. Misol: $\\sin\\alpha=\\frac35$, $\\frac{\\pi}{2}<\\alpha<\\pi$ bo'lsa, $\\cos^2\\alpha=1-\\frac{9}{25}=\\frac{16}{25}$, II chorakda $\\cos\\alpha<0$, demak $\\cos\\alpha=-\\frac45$, $\\tan\\alpha=-\\frac34$. Tipik xato: ildiz chiqarishda chorak ishorasini hisobga olmaslik.`,
    `Пусть точка $P_\\alpha$ единичной окружности получена поворотом точки $(1;0)$ на угол $\\alpha$. Её координаты: $\\cos\\alpha=x$, $\\sin\\alpha=y$, $\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}$. Радианная мера: $180^\\circ=\\pi$, т.е. $1^\\circ=\\frac{\\pi}{180}$. Основные значения: $\\sin30^\\circ=\\frac12$, $\\sin45^\\circ=\\frac{\\sqrt2}{2}$, $\\sin60^\\circ=\\frac{\\sqrt3}{2}$, $\\cos60^\\circ=\\frac12$, $\\tan45^\\circ=1$. Знаки: в I четверти все положительны, во II — только $\\sin$, в III — только $\\tan$, в IV — только $\\cos$. Свойства: $-1\\le\\sin x\\le1$, $-1\\le\\cos x\\le1$; период $\\sin$ и $\\cos$ равен $2\\pi$, период $\\tan$ — $\\pi$; $\\sin(-x)=-\\sin x$ (нечётная), $\\cos(-x)=\\cos x$ (чётная). Основное тождество: $\\sin^2\\alpha+\\cos^2\\alpha=1$. Пример: если $\\sin\\alpha=\\frac35$, $\\frac{\\pi}{2}<\\alpha<\\pi$, то $\\cos^2\\alpha=1-\\frac{9}{25}=\\frac{16}{25}$, во II четверти $\\cos\\alpha<0$, значит $\\cos\\alpha=-\\frac45$, $\\tan\\alpha=-\\frac34$. Типичная ошибка: при извлечении корня забыть про знак в данной четверти.`,
    `Let $P_\\alpha$ be the point of the unit circle obtained by rotating $(1;0)$ through the angle $\\alpha$. Its coordinates are $\\cos\\alpha=x$, $\\sin\\alpha=y$, and $\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}$. Radian measure: $180^\\circ=\\pi$, so $1^\\circ=\\frac{\\pi}{180}$. Key values: $\\sin30^\\circ=\\frac12$, $\\sin45^\\circ=\\frac{\\sqrt2}{2}$, $\\sin60^\\circ=\\frac{\\sqrt3}{2}$, $\\cos60^\\circ=\\frac12$, $\\tan45^\\circ=1$. Signs: in quadrant I all are positive, in II only $\\sin$, in III only $\\tan$, in IV only $\\cos$. Properties: $-1\\le\\sin x\\le1$, $-1\\le\\cos x\\le1$; $\\sin$ and $\\cos$ have period $2\\pi$, $\\tan$ has period $\\pi$; $\\sin(-x)=-\\sin x$ (odd), $\\cos(-x)=\\cos x$ (even). Main identity: $\\sin^2\\alpha+\\cos^2\\alpha=1$. Example: if $\\sin\\alpha=\\frac35$ and $\\frac{\\pi}{2}<\\alpha<\\pi$, then $\\cos^2\\alpha=1-\\frac{9}{25}=\\frac{16}{25}$; in quadrant II $\\cos\\alpha<0$, so $\\cos\\alpha=-\\frac45$ and $\\tan\\alpha=-\\frac34$. Typical mistake: ignoring the sign of the quadrant after taking the square root.`,
  ),
  templates: {
    easy: (r) => {
      const [al, s] = r.pick(SIN_RAT);
      const [be, c] = r.pick(COS_RAT);
      const a = r.int(2, 9);
      const b = r.nz(-8, 8);
      const v = a * s + b * c;
      const e = `${a}\\sin ${al}${D}${term(b, `\\cos ${be}${D}`)}`;
      return num(
        T(`Hisoblang: $${e}$`, `Вычислите: $${e}$`, `Compute $${e}$.`),
        v,
        [
          T(
            `Jadvaldan: $\\sin ${al}${D}=${half(s)}$, $\\cos ${be}${D}=${half(c)}$.`,
            `По таблице: $\\sin ${al}${D}=${half(s)}$, $\\cos ${be}${D}=${half(c)}$.`,
            `From the table: $\\sin ${al}${D}=${half(s)}$, $\\cos ${be}${D}=${half(c)}$.`,
          ),
          T(
            `$${a}\\cdot ${pN(half(s))}${sN(b)}\\cdot ${pN(half(c))}=${half(v)}$`,
            `$${a}\\cdot ${pN(half(s))}${sN(b)}\\cdot ${pN(half(c))}=${half(v)}$`,
            `$${a}\\cdot ${pN(half(s))}${sN(b)}\\cdot ${pN(half(c))}=${half(v)}$`,
          ),
        ],
        [
          T(
            `$${al}${D}$ va $${be}${D}$ burchaklarni birlik aylanada belgilang.`,
            `Отметьте углы $${al}${D}$ и $${be}${D}$ на единичной окружности.`,
            `Mark the angles $${al}${D}$ and $${be}${D}$ on the unit circle.`,
          ),
          T(
            `$${al}${D}$ nuqtaning ordinatasi $\\sin$, $${be}${D}$ nuqtaning abssissasi $\\cos$.`,
            `Ордината точки $${al}${D}$ — это $\\sin$, абсцисса точки $${be}${D}$ — это $\\cos$.`,
            `The $y$-coordinate of the point at $${al}${D}$ is $\\sin$; the $x$-coordinate at $${be}${D}$ is $\\cos$.`,
          ),
          T(
            `$\\sin ${al}${D}=${half(s)}$, $\\cos ${be}${D}=${half(c)}$; endi $${a}$ va $${b}$ ga ko'paytirib qo'shing.`,
            `$\\sin ${al}${D}=${half(s)}$, $\\cos ${be}${D}=${half(c)}$; теперь умножьте на $${a}$ и $${b}$ и сложите.`,
            `$\\sin ${al}${D}=${half(s)}$, $\\cos ${be}${D}=${half(c)}$; now multiply by $${a}$ and $${b}$ and add.`,
          ),
        ],
        `${a}*sin(pi*${al}/180)${sN(b)}*cos(pi*${be}/180)`,
        fracPlain(Math.round(v * 2), 2),
      );
    },
    medium: (r) => {
      const [p, q, c] = r.pick(TRIPLES);
      const Q = r.int(1, 3);
      const givenSin = r.int(0, 1) === 0;
      const askTan = r.int(0, 1) === 0;
      const sS = SIN_SIGN[Q] as number;
      const sC = COS_SIGN[Q] as number;
      const sNum = givenSin ? sS * p : sS * q;
      const cNum = givenSin ? sC * q : sC * p;
      const gNum = givenSin ? sNum : cNum;
      const gF = givenSin ? '\\sin' : '\\cos';
      const oF = givenSin ? '\\cos' : '\\sin';
      const oNum = givenSin ? cNum : sNum;
      const oSign = givenSin ? sC : sS;
      const aF = askTan ? '\\tan' : oF;
      const ansNum = askTan ? sNum : oNum;
      const ansDen = askTan ? cNum : c;
      const G = `Rational(${gNum},${c})`;
      const other = `${oSign}*sqrt(1-${G}**2)`;
      const verify = askTan ? (givenSin ? `${G}/${pN(other)}` : `${pN(other)}/${G}`) : other;
      const st = `$${gF}\\alpha=${frac(gNum, c)}$, $${QUARTER[Q]}$`;
      const signW =
        oSign > 0 ? T('musbat', 'положителен', 'positive') : T('manfiy', 'отрицателен', 'negative');
      return num(
        T(
          `${st} bo'lsa, $${aF}\\alpha$ ni toping.`,
          `Найдите $${aF}\\alpha$, если ${st}.`,
          `Given ${st}, find $${aF}\\alpha$.`,
        ),
        ansNum / ansDen,
        [
          T(
            `$${oF}^2\\alpha=1-${gF}^2\\alpha=1-\\frac{${p * p}}{${c * c}}=\\frac{${q * q}}{${c * c}}$, $|${oF}\\alpha|=\\frac{${q}}{${c}}$.`,
            `$${oF}^2\\alpha=1-${gF}^2\\alpha=1-\\frac{${p * p}}{${c * c}}=\\frac{${q * q}}{${c * c}}$, $|${oF}\\alpha|=\\frac{${q}}{${c}}$.`,
            `$${oF}^2\\alpha=1-${gF}^2\\alpha=1-\\frac{${p * p}}{${c * c}}=\\frac{${q * q}}{${c * c}}$, so $|${oF}\\alpha|=\\frac{${q}}{${c}}$.`,
          ),
          T(
            `${ROMAN[Q]} chorakda $${oF}\\alpha$ ${signW.uz}: $${oF}\\alpha=${frac(oNum, c)}$.`,
            `В ${ROMAN[Q]} четверти $${oF}\\alpha$ ${signW.ru}: $${oF}\\alpha=${frac(oNum, c)}$.`,
            `In quadrant ${ROMAN[Q]}, $${oF}\\alpha$ is ${signW.en}: $${oF}\\alpha=${frac(oNum, c)}$.`,
          ),
          ...(askTan
            ? [
                T(
                  `$\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}=${frac(sNum, cNum)}$`,
                  `$\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}=${frac(sNum, cNum)}$`,
                  `$\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}=${frac(sNum, cNum)}$`,
                ),
              ]
            : []),
        ],
        [
          T(
            `Asosiy ayniyat: $\\sin^2\\alpha+\\cos^2\\alpha=1$, bunda $${gF}\\alpha=${frac(gNum, c)}$.`,
            `Основное тождество: $\\sin^2\\alpha+\\cos^2\\alpha=1$, где $${gF}\\alpha=${frac(gNum, c)}$.`,
            `The Pythagorean identity $\\sin^2\\alpha+\\cos^2\\alpha=1$ with $${gF}\\alpha=${frac(gNum, c)}$.`,
          ),
          T(
            `$${oF}^2\\alpha=1-\\frac{${p * p}}{${c * c}}$ ni hisoblang${askTan ? ", so'ng $\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}$" : ''}.`,
            `Вычислите $${oF}^2\\alpha=1-\\frac{${p * p}}{${c * c}}$${askTan ? ', затем $\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}$' : ''}.`,
            `Compute $${oF}^2\\alpha=1-\\frac{${p * p}}{${c * c}}$${askTan ? ', then $\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}$' : ''}.`,
          ),
          T(
            `Ishorani ${ROMAN[Q]} chorak bo'yicha tanlang.`,
            `Знак выберите по ${ROMAN[Q]} четверти.`,
            `Choose the sign according to quadrant ${ROMAN[Q]}.`,
          ),
        ],
        verify,
        fracPlain(ansNum, ansDen),
      );
    },
    hard: (r) => {
      const k = r.int(1, 4);
      let m = r.nz(-(4 * k - 1), 4 * k - 1);
      if (Math.abs(m) > 7) m = m > 0 ? 7 : -7;
      const askMax = r.int(0, 1) === 0;
      const y = `y=${co(k)}\\cos 2x${term(m, '\\sin x')}`;
      const quad = `-${cv(2 * k, 't')}^2${term(m, 't')}+${k}`;
      const maxN = 8 * k * k + m * m;
      const minV = -k - Math.abs(m);
      const f = `(${k}*(1-2*t**2)${sN(m)}*t)`;
      const verify = askMax
        ? `maximum(${f}, t)`
        : `Min(*[${f}.subs(t,v) for v in [-1,1]+solve(${f}.diff(t),t)])`;
      const w = askMax
        ? T('eng katta', 'наибольшее', 'greatest')
        : T('eng kichik', 'наименьшее', 'least');
      return num(
        T(
          `$${y}$ funksiyaning ${w.uz} qiymatini toping.`,
          `Найдите ${w.ru} значение функции $${y}$.`,
          `Find the ${w.en} value of the function $${y}$.`,
        ),
        askMax ? maxN / (8 * k) : minV,
        [
          T(
            `$\\cos 2x=1-2\\sin^2x$, $t=\\sin x\\in[-1;1]$: $y=${quad}$.`,
            `$\\cos 2x=1-2\\sin^2x$, $t=\\sin x\\in[-1;1]$: $y=${quad}$.`,
            `$\\cos 2x=1-2\\sin^2x$; with $t=\\sin x\\in[-1;1]$: $y=${quad}$.`,
          ),
          T(
            `Parabola uchi $t_0=${frac(m, 4 * k)}\\in(-1;1)$, $y(t_0)=${frac(maxN, 8 * k)}$; chetlarda $y(1)=${m - k}$, $y(-1)=${-m - k}$.`,
            `Вершина параболы $t_0=${frac(m, 4 * k)}\\in(-1;1)$, $y(t_0)=${frac(maxN, 8 * k)}$; на концах $y(1)=${m - k}$, $y(-1)=${-m - k}$.`,
            `Vertex $t_0=${frac(m, 4 * k)}\\in(-1;1)$, $y(t_0)=${frac(maxN, 8 * k)}$; at the ends $y(1)=${m - k}$, $y(-1)=${-m - k}$.`,
          ),
          T(
            askMax
              ? `Shoxlari pastga, eng katta qiymat uchda: $${frac(maxN, 8 * k)}$.`
              : `Shoxlari pastga, eng kichik qiymat kesma chetida: $${minV}$.`,
            askMax
              ? `Ветви вниз, наибольшее значение в вершине: $${frac(maxN, 8 * k)}$.`
              : `Ветви вниз, наименьшее значение на конце отрезка: $${minV}$.`,
            askMax
              ? `The parabola opens downward, so the maximum is at the vertex: $${frac(maxN, 8 * k)}$.`
              : `The parabola opens downward, so the minimum is at an endpoint: $${minV}$.`,
          ),
        ],
        [
          T(
            `$${y}$ da $\\cos 2x$ ni $\\sin x$ orqali ifodalang: $\\cos 2x=1-2\\sin^2x$.`,
            `Выразите $\\cos 2x$ в $${y}$ через $\\sin x$: $\\cos 2x=1-2\\sin^2x$.`,
            `In $${y}$ express $\\cos 2x$ through $\\sin x$: $\\cos 2x=1-2\\sin^2x$.`,
          ),
          T(
            `$t=\\sin x$ almashtirish: $y=${quad}$; $t$ faqat $[-1;1]$ da o'zgaradi.`,
            `Замена $t=\\sin x$: $y=${quad}$; $t$ меняется только на $[-1;1]$.`,
            `The substitution $t=\\sin x$ gives $y=${quad}$; $t$ only ranges over $[-1;1]$.`,
          ),
          T(
            `Parabola uchi $t_0=${frac(m, 4 * k)}$ va chetlar $t=\\pm1$ dagi qiymatlarni solishtiring.`,
            `Сравните значения в вершине $t_0=${frac(m, 4 * k)}$ и на концах $t=\\pm1$.`,
            `Compare the values at the vertex $t_0=${frac(m, 4 * k)}$ and at the endpoints $t=\\pm1$.`,
          ),
        ],
        verify,
        askMax ? fracPlain(maxN, 8 * k) : String(minV),
      );
    },
  },
};

/* =====================================================================
 * Trigonometric identities
 * ===================================================================== */
const trigIdentities: SkillDef = {
  id: 'g10-trig-identities',
  title: T('Trigonometrik formulalar', 'Тригонометрические формулы', 'Trigonometric identities'),
  theory: T(
    `Qo'shish formulalari: $\\sin(\\alpha\\pm\\beta)=\\sin\\alpha\\cos\\beta\\pm\\cos\\alpha\\sin\\beta$, $\\cos(\\alpha\\pm\\beta)=\\cos\\alpha\\cos\\beta\\mp\\sin\\alpha\\sin\\beta$, $\\tan(\\alpha+\\beta)=\\frac{\\tan\\alpha+\\tan\\beta}{1-\\tan\\alpha\\tan\\beta}$. Ikkilangan burchak: $\\sin2\\alpha=2\\sin\\alpha\\cos\\alpha$, $\\cos2\\alpha=\\cos^2\\alpha-\\sin^2\\alpha=1-2\\sin^2\\alpha=2\\cos^2\\alpha-1$. Keltirish formulalari: $\\sin(180^\\circ-\\alpha)=\\sin\\alpha$, $\\cos(180^\\circ-\\alpha)=-\\cos\\alpha$, $\\sin(90^\\circ-\\alpha)=\\cos\\alpha$. Agar $\\tan\\alpha$ ma'lum bo'lsa, $\\frac{a\\sin\\alpha+b\\cos\\alpha}{c\\sin\\alpha+d\\cos\\alpha}$ kasrning surat va maxrajini $\\cos\\alpha$ ga bo'lamiz: $\\frac{a\\tan\\alpha+b}{c\\tan\\alpha+d}$. Misol: $2\\sin15^\\circ\\cos15^\\circ=\\sin30^\\circ=\\frac12$. Misol: $\\tan\\alpha=2$ bo'lsa, $\\frac{\\sin\\alpha+\\cos\\alpha}{\\sin\\alpha-\\cos\\alpha}=\\frac{2+1}{2-1}=3$. Tipik xato: $\\sin2\\alpha$ ni $2\\sin\\alpha$ deb yozish yoki $\\cos(\\alpha+\\beta)$ formulasida ishorani adashtirish.`,
    `Формулы сложения: $\\sin(\\alpha\\pm\\beta)=\\sin\\alpha\\cos\\beta\\pm\\cos\\alpha\\sin\\beta$, $\\cos(\\alpha\\pm\\beta)=\\cos\\alpha\\cos\\beta\\mp\\sin\\alpha\\sin\\beta$, $\\tan(\\alpha+\\beta)=\\frac{\\tan\\alpha+\\tan\\beta}{1-\\tan\\alpha\\tan\\beta}$. Двойной угол: $\\sin2\\alpha=2\\sin\\alpha\\cos\\alpha$, $\\cos2\\alpha=\\cos^2\\alpha-\\sin^2\\alpha=1-2\\sin^2\\alpha=2\\cos^2\\alpha-1$. Формулы приведения: $\\sin(180^\\circ-\\alpha)=\\sin\\alpha$, $\\cos(180^\\circ-\\alpha)=-\\cos\\alpha$, $\\sin(90^\\circ-\\alpha)=\\cos\\alpha$. Если известен $\\tan\\alpha$, то в дроби $\\frac{a\\sin\\alpha+b\\cos\\alpha}{c\\sin\\alpha+d\\cos\\alpha}$ делим числитель и знаменатель на $\\cos\\alpha$: $\\frac{a\\tan\\alpha+b}{c\\tan\\alpha+d}$. Пример: $2\\sin15^\\circ\\cos15^\\circ=\\sin30^\\circ=\\frac12$. Пример: при $\\tan\\alpha=2$ имеем $\\frac{\\sin\\alpha+\\cos\\alpha}{\\sin\\alpha-\\cos\\alpha}=\\frac{2+1}{2-1}=3$. Типичная ошибка: писать $\\sin2\\alpha=2\\sin\\alpha$ или путать знак в формуле $\\cos(\\alpha+\\beta)$.`,
    `Addition formulas: $\\sin(\\alpha\\pm\\beta)=\\sin\\alpha\\cos\\beta\\pm\\cos\\alpha\\sin\\beta$, $\\cos(\\alpha\\pm\\beta)=\\cos\\alpha\\cos\\beta\\mp\\sin\\alpha\\sin\\beta$, $\\tan(\\alpha+\\beta)=\\frac{\\tan\\alpha+\\tan\\beta}{1-\\tan\\alpha\\tan\\beta}$. Double angle: $\\sin2\\alpha=2\\sin\\alpha\\cos\\alpha$, $\\cos2\\alpha=\\cos^2\\alpha-\\sin^2\\alpha=1-2\\sin^2\\alpha=2\\cos^2\\alpha-1$. Reduction formulas: $\\sin(180^\\circ-\\alpha)=\\sin\\alpha$, $\\cos(180^\\circ-\\alpha)=-\\cos\\alpha$, $\\sin(90^\\circ-\\alpha)=\\cos\\alpha$. If $\\tan\\alpha$ is known, divide the numerator and denominator of $\\frac{a\\sin\\alpha+b\\cos\\alpha}{c\\sin\\alpha+d\\cos\\alpha}$ by $\\cos\\alpha$: $\\frac{a\\tan\\alpha+b}{c\\tan\\alpha+d}$. Example: $2\\sin15^\\circ\\cos15^\\circ=\\sin30^\\circ=\\frac12$. Example: if $\\tan\\alpha=2$, then $\\frac{\\sin\\alpha+\\cos\\alpha}{\\sin\\alpha-\\cos\\alpha}=\\frac{2+1}{2-1}=3$. Typical mistakes: writing $\\sin2\\alpha=2\\sin\\alpha$, or getting the sign wrong in $\\cos(\\alpha+\\beta)$.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 4);
      const k = r.int(2, 9);
      let e: string;
      let fml: string;
      let res: string;
      let val: number;
      let verify: string;
      const rad = (d: number) => `pi*${d}/180`;
      if (kind === 0) {
        const [th, v] = r.pick([
          [15, 0.5],
          [75, 0.5],
          [105, -0.5],
          [165, -0.5],
          [45, 1],
          [135, -1],
        ] as [number, number][]);
        // 2θ: 30,150,210,330,90,270 → sin: 1/2,1/2,-1/2,-1/2,1,-1 (105→210, 165→330, 135→270)
        e = `${2 * k}\\sin ${th}${D}\\cos ${th}${D}`;
        fml = `${k}\\cdot 2\\sin ${th}${D}\\cos ${th}${D}=${k}\\sin ${2 * th}${D}`;
        res = `${k}\\cdot ${pN(half(v))}`;
        val = k * v;
        verify = `${2 * k}*sin(${rad(th)})*cos(${rad(th)})`;
      } else if (kind === 1) {
        const [th, v] = r.pick([
          [30, 0.5],
          [60, -0.5],
          [120, -0.5],
          [150, 0.5],
          [90, -1],
        ] as [number, number][]);
        e = `${k}(\\cos^2 ${th}${D}-\\sin^2 ${th}${D})`;
        fml = `${k}\\cos ${2 * th}${D}`;
        res = `${k}\\cdot ${pN(half(v))}`;
        val = k * v;
        verify = `${k}*(cos(${rad(th)})**2-sin(${rad(th)})**2)`;
      } else if (kind === 2) {
        const [S, v] = r.pick([
          [30, 0.5],
          [90, 1],
          [150, 0.5],
          [210, -0.5],
        ] as [number, number][]);
        const a = r.int(1, Math.min(S - 1, 80));
        const b = S - a;
        e = `${k}(\\sin ${a}${D}\\cos ${b}${D}+\\cos ${a}${D}\\sin ${b}${D})`;
        fml = `${k}\\sin(${a}${D}+${b}${D})=${k}\\sin ${S}${D}`;
        res = `${k}\\cdot ${pN(half(v))}`;
        val = k * v;
        verify = `${k}*(sin(${rad(a)})*cos(${rad(b)})+cos(${rad(a)})*sin(${rad(b)}))`;
      } else if (kind === 3) {
        const [S, v] = r.pick([
          [60, 0.5],
          [120, -0.5],
          [180, -1],
          [90, 0],
        ] as [number, number][]);
        const a = r.int(1, S - 1);
        const b = S - a;
        e = `${k}(\\cos ${a}${D}\\cos ${b}${D}-\\sin ${a}${D}\\sin ${b}${D})`;
        fml = `${k}\\cos(${a}${D}+${b}${D})=${k}\\cos ${S}${D}`;
        res = `${k}\\cdot ${pN(half(v))}`;
        val = k * v;
        verify = `${k}*(cos(${rad(a)})*cos(${rad(b)})-sin(${rad(a)})*sin(${rad(b)}))`;
      } else {
        const b = r.int(5, 60);
        const a = b + 30;
        e = `${k}(\\sin ${a}${D}\\cos ${b}${D}-\\cos ${a}${D}\\sin ${b}${D})`;
        fml = `${k}\\sin(${a}${D}-${b}${D})=${k}\\sin 30${D}`;
        res = `${k}\\cdot\\frac12`;
        val = k / 2;
        verify = `${k}*(sin(${rad(a)})*cos(${rad(b)})-cos(${rad(a)})*sin(${rad(b)}))`;
      }
      return num(
        T(`Hisoblang: $${e}$`, `Вычислите: $${e}$`, `Compute $${e}$.`),
        val,
        [
          T(
            `Formulani qo'llaymiz: $${fml}$`,
            `Применяем формулу: $${fml}$`,
            `Apply the formula: $${fml}$`,
          ),
          T(`$=${res}=${half(val)}$`, `$=${res}=${half(val)}$`, `$=${res}=${half(val)}$`),
        ],
        [
          T(
            "Ifoda qaysi formulaning o'ng tomoniga o'xshaydi?",
            'Правую часть какой формулы напоминает выражение?',
            'Which formula has this expression as one side?',
          ),
          T(
            "Qo'shish yoki ikkilangan burchak formulasini eslang.",
            'Вспомните формулы сложения и двойного угла.',
            'Recall the addition and double-angle formulas.',
          ),
          T(
            `Natijada bitta jadval burchagi hosil bo'ladi: $${fml}$.`,
            `В итоге получится табличный угол: $${fml}$.`,
            `You get a single table angle: $${fml}$.`,
          ),
        ],
        verify,
        fracPlain(Math.round(val * 2), 2),
      );
    },
    medium: (r) => {
      const [tp, tq] = r.pick([
        [2, 1],
        [3, 1],
        [-2, 1],
        [-3, 1],
        [1, 2],
        [3, 2],
        [-1, 3],
        [4, 1],
        [-1, 2],
        [2, 3],
      ] as [number, number][]);
      let A = r.nz(-5, 5);
      const B = r.nz(-5, 5);
      const C = r.nz(-5, 5);
      let Dd = r.nz(-5, 5);
      if (C * tp + Dd * tq === 0) Dd += Dd > 0 ? 1 : -1;
      if (A * tp + B * tq === 0) A += 1;
      if (A === 0) A = 2;
      const nn = A * tp + B * tq;
      const dd = C * tp + Dd * tq;
      const tl = frac(tp, tq);
      const e = `\\frac{${co(A)}\\sin\\alpha${term(B, '\\cos\\alpha')}}{${co(C)}\\sin\\alpha${term(Dd, '\\cos\\alpha')}}`;
      const tt = `\\frac{${A}\\cdot ${pN(tl)}${term(B, '')}}{${C}\\cdot ${pN(tl)}${term(Dd, '')}}`;
      const R = `sqrt(${tp * tp + tq * tq})`;
      return num(
        T(
          `$\\tan\\alpha=${tl}$ bo'lsa, $${e}$ ni hisoblang.`,
          `Вычислите $${e}$, если $\\tan\\alpha=${tl}$.`,
          `Given $\\tan\\alpha=${tl}$, compute $${e}$.`,
        ),
        nn / dd,
        [
          T(
            `Surat va maxrajni $\\cos\\alpha\\ne0$ ga bo'lamiz: $\\frac{${co(A)}\\tan\\alpha${term(B, '')}}{${co(C)}\\tan\\alpha${term(Dd, '')}}$.`,
            `Делим числитель и знаменатель на $\\cos\\alpha\\ne0$: $\\frac{${co(A)}\\tan\\alpha${term(B, '')}}{${co(C)}\\tan\\alpha${term(Dd, '')}}$.`,
            `Divide numerator and denominator by $\\cos\\alpha\\ne0$: $\\frac{${co(A)}\\tan\\alpha${term(B, '')}}{${co(C)}\\tan\\alpha${term(Dd, '')}}$.`,
          ),
          T(`$${tt}=${frac(nn, dd)}$`, `$${tt}=${frac(nn, dd)}$`, `$${tt}=${frac(nn, dd)}$`),
        ],
        [
          T(
            '$\\sin\\alpha$ va $\\cos\\alpha$ ni alohida topish shart emas.',
            'Находить $\\sin\\alpha$ и $\\cos\\alpha$ по отдельности не нужно.',
            'You do not need $\\sin\\alpha$ and $\\cos\\alpha$ separately.',
          ),
          T(
            "Kasrning surat va maxrajini $\\cos\\alpha$ ga bo'ling.",
            'Разделите числитель и знаменатель на $\\cos\\alpha$.',
            'Divide the numerator and denominator by $\\cos\\alpha$.',
          ),
          T(
            `$\\frac{\\sin\\alpha}{\\cos\\alpha}=\\tan\\alpha=${tl}$ ni qo'ying.`,
            `Подставьте $\\frac{\\sin\\alpha}{\\cos\\alpha}=\\tan\\alpha=${tl}$.`,
            `Substitute $\\frac{\\sin\\alpha}{\\cos\\alpha}=\\tan\\alpha=${tl}$.`,
          ),
        ],
        `(${A}*${tp}/${R}${sN(B)}*${tq}/${R})/(${C}*${tp}/${R}${sN(Dd)}*${tq}/${R})`,
        fracPlain(nn, dd),
      );
    },
    hard: (r) => {
      if (r.int(0, 2) === 0) {
        // tan(α+β) or tan(α−β)
        const p = r.nz(-4, 5);
        let q = r.nz(-4, 5);
        const plus = r.int(0, 1) === 0;
        if (plus && p * q === 1) q = q + 1 === 0 ? 2 : q + 1;
        if (!plus && p * q === -1) q = q + 1 === 0 ? 2 : q + 1;
        if (q === 0) q = 2;
        const nn = plus ? p + q : p - q;
        const dd = plus ? 1 - p * q : 1 + p * q;
        const sgn = plus ? '+' : '-';
        const isg = plus ? '-' : '+';
        return num(
          T(
            `$\\tan\\alpha=${p}$, $\\tan\\beta=${q}$ bo'lsa, $\\tan(\\alpha${sgn}\\beta)$ ni toping.`,
            `Найдите $\\tan(\\alpha${sgn}\\beta)$, если $\\tan\\alpha=${p}$, $\\tan\\beta=${q}$.`,
            `Given $\\tan\\alpha=${p}$ and $\\tan\\beta=${q}$, find $\\tan(\\alpha${sgn}\\beta)$.`,
          ),
          nn / dd,
          [
            T(
              `$\\tan(\\alpha${sgn}\\beta)=\\frac{\\tan\\alpha${sgn}\\tan\\beta}{1${isg}\\tan\\alpha\\tan\\beta}$`,
              `$\\tan(\\alpha${sgn}\\beta)=\\frac{\\tan\\alpha${sgn}\\tan\\beta}{1${isg}\\tan\\alpha\\tan\\beta}$`,
              `$\\tan(\\alpha${sgn}\\beta)=\\frac{\\tan\\alpha${sgn}\\tan\\beta}{1${isg}\\tan\\alpha\\tan\\beta}$`,
            ),
            T(
              `$=\\frac{${p}${sgn}${pN(q)}}{1${isg}${pN(p)}\\cdot ${pN(q)}}=\\frac{${nn}}{${dd}}=${frac(nn, dd)}$`,
              `$=\\frac{${p}${sgn}${pN(q)}}{1${isg}${pN(p)}\\cdot ${pN(q)}}=\\frac{${nn}}{${dd}}=${frac(nn, dd)}$`,
              `$=\\frac{${p}${sgn}${pN(q)}}{1${isg}${pN(p)}\\cdot ${pN(q)}}=\\frac{${nn}}{${dd}}=${frac(nn, dd)}$`,
            ),
          ],
          [
            T(
              "Tangens uchun qo'shish formulasini yozing.",
              'Запишите формулу тангенса суммы (разности).',
              'Write the tangent addition formula.',
            ),
            T(
              `Maxrajda ishora teskari: $1${isg}\\tan\\alpha\\tan\\beta$.`,
              `В знаменателе знак противоположный: $1${isg}\\tan\\alpha\\tan\\beta$.`,
              `The denominator has the opposite sign: $1${isg}\\tan\\alpha\\tan\\beta$.`,
            ),
            T(
              `Surat: $${nn}$, maxraj: $${dd}$.`,
              `Числитель: $${nn}$, знаменатель: $${dd}$.`,
              `Numerator: $${nn}$, denominator: $${dd}$.`,
            ),
          ],
          `(Integer(${p})${sgn}Integer(${q}))/(1${isg}Integer(${p})*Integer(${q}))`,
          fracPlain(nn, dd),
        );
      }
      // double angle with a quadrant
      const [p, q, c] = r.pick(TRIPLES);
      const Q = r.int(1, 3);
      const givenSin = r.int(0, 1) === 0;
      const askSin = r.int(0, 1) === 0;
      const sS = SIN_SIGN[Q] as number;
      const sC = COS_SIGN[Q] as number;
      const sNum = givenSin ? sS * p : sS * q;
      const cNum = givenSin ? sC * q : sC * p;
      const gNum = givenSin ? sNum : cNum;
      const gF = givenSin ? '\\sin' : '\\cos';
      const oF = givenSin ? '\\cos' : '\\sin';
      const oNum = givenSin ? cNum : sNum;
      const oSign = givenSin ? sC : sS;
      const ansN = askSin ? 2 * sNum * cNum : cNum * cNum - sNum * sNum;
      const ansD = c * c;
      const G = `Rational(${gNum},${c})`;
      const O = `(${oSign}*sqrt(1-${G}**2))`;
      const verify = askSin ? `2*${G}*${O}` : givenSin ? `1-2*${G}**2` : `2*${G}**2-1`;
      const st = `$${gF}\\alpha=${frac(gNum, c)}$, $${QUARTER[Q]}$`;
      const aF = askSin ? '\\sin 2\\alpha' : '\\cos 2\\alpha';
      const last = askSin
        ? `\\sin2\\alpha=2\\cdot ${pN(frac(sNum, c))}\\cdot ${pN(frac(cNum, c))}=${frac(ansN, ansD)}`
        : `\\cos2\\alpha=\\cos^2\\alpha-\\sin^2\\alpha=\\frac{${cNum * cNum}-${sNum * sNum}}{${ansD}}=${frac(ansN, ansD)}`;
      return num(
        T(
          `${st} bo'lsa, $${aF}$ ni toping.`,
          `Найдите $${aF}$, если ${st}.`,
          `Given ${st}, find $${aF}$.`,
        ),
        ansN / ansD,
        [
          T(
            `$|${oF}\\alpha|=\\sqrt{1-\\frac{${p * p}}{${c * c}}}=\\frac{${q}}{${c}}$; ${ROMAN[Q]} chorakda $${oF}\\alpha=${frac(oNum, c)}$.`,
            `$|${oF}\\alpha|=\\sqrt{1-\\frac{${p * p}}{${c * c}}}=\\frac{${q}}{${c}}$; в ${ROMAN[Q]} четверти $${oF}\\alpha=${frac(oNum, c)}$.`,
            `$|${oF}\\alpha|=\\sqrt{1-\\frac{${p * p}}{${c * c}}}=\\frac{${q}}{${c}}$; in quadrant ${ROMAN[Q]}, $${oF}\\alpha=${frac(oNum, c)}$.`,
          ),
          T(`$${last}$`, `$${last}$`, `$${last}$`),
        ],
        [
          T(
            `Ikkilangan burchak formulasini yozing: $${askSin ? '\\sin2\\alpha=2\\sin\\alpha\\cos\\alpha' : '\\cos2\\alpha=\\cos^2\\alpha-\\sin^2\\alpha'}$.`,
            `Запишите формулу двойного угла: $${askSin ? '\\sin2\\alpha=2\\sin\\alpha\\cos\\alpha' : '\\cos2\\alpha=\\cos^2\\alpha-\\sin^2\\alpha'}$.`,
            `Write the double-angle formula: $${askSin ? '\\sin2\\alpha=2\\sin\\alpha\\cos\\alpha' : '\\cos2\\alpha=\\cos^2\\alpha-\\sin^2\\alpha'}$.`,
          ),
          T(
            `$${oF}\\alpha$ ni asosiy ayniyatdan toping.`,
            `Найдите $${oF}\\alpha$ из основного тождества.`,
            `Find $${oF}\\alpha$ from the Pythagorean identity.`,
          ),
          T(
            `${ROMAN[Q]} chorakdagi ishorani unutmang.`,
            `Не забудьте знак в ${ROMAN[Q]} четверти.`,
            `Do not forget the sign in quadrant ${ROMAN[Q]}.`,
          ),
        ],
        verify,
        fracPlain(ansN, ansD),
      );
    },
  },
};

/* =====================================================================
 * Trigonometric equations
 * ===================================================================== */
interface BaseEq {
  f: 'sin' | 'cos' | 'tan';
  sign: 1 | -1;
  surd: 1 | 2 | 3;
  den: 1 | 2 | 3;
  root: number;
}
const BASE_EQ: BaseEq[] = [
  { f: 'sin', sign: 1, surd: 1, den: 2, root: 30 },
  { f: 'sin', sign: -1, surd: 1, den: 2, root: 210 },
  { f: 'sin', sign: 1, surd: 2, den: 2, root: 45 },
  { f: 'sin', sign: -1, surd: 2, den: 2, root: 225 },
  { f: 'sin', sign: 1, surd: 3, den: 2, root: 60 },
  { f: 'sin', sign: -1, surd: 3, den: 2, root: 240 },
  { f: 'sin', sign: -1, surd: 1, den: 1, root: 270 },
  { f: 'cos', sign: 1, surd: 1, den: 2, root: 60 },
  { f: 'cos', sign: -1, surd: 1, den: 2, root: 120 },
  { f: 'cos', sign: 1, surd: 2, den: 2, root: 45 },
  { f: 'cos', sign: -1, surd: 2, den: 2, root: 135 },
  { f: 'cos', sign: 1, surd: 3, den: 2, root: 30 },
  { f: 'cos', sign: -1, surd: 3, den: 2, root: 150 },
  { f: 'cos', sign: -1, surd: 1, den: 1, root: 180 },
  { f: 'tan', sign: 1, surd: 1, den: 1, root: 45 },
  { f: 'tan', sign: -1, surd: 1, den: 1, root: 135 },
  { f: 'tan', sign: 1, surd: 3, den: 1, root: 60 },
  { f: 'tan', sign: -1, surd: 3, den: 1, root: 120 },
  { f: 'tan', sign: 1, surd: 3, den: 3, root: 30 },
  { f: 'tan', sign: -1, surd: 3, den: 3, root: 150 },
];
const surdTex = (s: number) => (s === 1 ? '' : `\\sqrt{${s}}`);
function eqParts(e: BaseEq, k: number, arg: string, argS: string) {
  const L = e.den * k;
  const rhsAbs = e.surd === 1 ? String(k) : `${k === 1 ? '' : k}${surdTex(e.surd)}`;
  const tex = `${co(L)}\\${e.f} ${arg}=${e.sign < 0 ? '-' : ''}${rhsAbs}`;
  const surdS = e.surd === 1 ? '1' : `sqrt(${e.surd})`;
  const sym = `Eq(${L}*${e.f}(${argS}),${e.sign * k}*${surdS})`;
  const vAbs =
    e.surd === 1
      ? e.den === 1
        ? '1'
        : `\\frac{1}{${e.den}}`
      : e.den === 1
        ? surdTex(e.surd)
        : `\\frac{${surdTex(e.surd)}}{${e.den}}`;
  const val = `${e.sign < 0 ? '-' : ''}${vAbs}`;
  return { tex, sym, val };
}
function eqSecond(e: BaseEq): number | null {
  if (e.f === 'tan') return e.root + 180;
  if (e.surd === 1 && e.den === 1) return null;
  if (e.f === 'sin') return (540 - e.root) % 360;
  return 360 - e.root;
}

const trigEquations: SkillDef = {
  id: 'g10-trig-equations',
  title: T('Trigonometrik tenglamalar', 'Тригонометрические уравнения', 'Trigonometric equations'),
  theory: T(
    `Eng sodda tenglamalar: $\\sin x=a$ ($|a|\\le1$): $x=(-1)^n\\arcsin a+\\pi n$; $\\cos x=a$ ($|a|\\le1$): $x=\\pm\\arccos a+2\\pi n$; $\\tan x=a$: $x=\\arctan a+\\pi n$, $n\\in\\mathbb Z$. Xususiy hollar: $\\sin x=0\\Rightarrow x=\\pi n$, $\\cos x=0\\Rightarrow x=\\frac{\\pi}{2}+\\pi n$, $\\sin x=1\\Rightarrow x=\\frac{\\pi}{2}+2\\pi n$. $|a|>1$ bo'lsa, $\\sin x=a$ va $\\cos x=a$ ning yechimi yo'q. $\\sin kx=a$ tenglamada avval $u=kx$ ni topamiz, so'ng $k$ ga bo'lamiz. Kvadrat tenglamaga keltiriladigan tenglamalar: $\\cos^2x=1-\\sin^2x$ almashtirib, $t=\\sin x$ uchun kvadrat tenglama yechamiz va $|t|\\le1$ shartini tekshiramiz. Misol: $2\\cos^2x-3\\sin x=0\\Rightarrow 2\\sin^2x+3\\sin x-2=0$, $t=\\frac12$ yoki $t=-2$ (yaroqsiz); $[0^\\circ;360^\\circ)$ da $x=30^\\circ,150^\\circ$. Tipik xato: $\\sin x=\\frac12$ ning faqat bitta yechimini yozib, ikkinchi seriyani ($180^\\circ-30^\\circ$) unutish.`,
    `Простейшие уравнения: $\\sin x=a$ ($|a|\\le1$): $x=(-1)^n\\arcsin a+\\pi n$; $\\cos x=a$ ($|a|\\le1$): $x=\\pm\\arccos a+2\\pi n$; $\\tan x=a$: $x=\\arctan a+\\pi n$, $n\\in\\mathbb Z$. Частные случаи: $\\sin x=0\\Rightarrow x=\\pi n$, $\\cos x=0\\Rightarrow x=\\frac{\\pi}{2}+\\pi n$, $\\sin x=1\\Rightarrow x=\\frac{\\pi}{2}+2\\pi n$. При $|a|>1$ уравнения $\\sin x=a$ и $\\cos x=a$ решений не имеют. В уравнении $\\sin kx=a$ сначала находим $u=kx$, затем делим на $k$. Уравнения, сводящиеся к квадратным: заменяем $\\cos^2x=1-\\sin^2x$, решаем квадратное уравнение относительно $t=\\sin x$ и проверяем условие $|t|\\le1$. Пример: $2\\cos^2x-3\\sin x=0\\Rightarrow 2\\sin^2x+3\\sin x-2=0$, $t=\\frac12$ или $t=-2$ (посторонний); на $[0^\\circ;360^\\circ)$: $x=30^\\circ,150^\\circ$. Типичная ошибка: для $\\sin x=\\frac12$ записать только одну серию и забыть вторую ($180^\\circ-30^\\circ$).`,
    `Basic equations: $\\sin x=a$ ($|a|\\le1$): $x=(-1)^n\\arcsin a+\\pi n$; $\\cos x=a$ ($|a|\\le1$): $x=\\pm\\arccos a+2\\pi n$; $\\tan x=a$: $x=\\arctan a+\\pi n$, $n\\in\\mathbb Z$. Special cases: $\\sin x=0\\Rightarrow x=\\pi n$, $\\cos x=0\\Rightarrow x=\\frac{\\pi}{2}+\\pi n$, $\\sin x=1\\Rightarrow x=\\frac{\\pi}{2}+2\\pi n$. If $|a|>1$, the equations $\\sin x=a$ and $\\cos x=a$ have no solutions. For $\\sin kx=a$, first solve for $u=kx$, then divide by $k$. Equations reducible to quadratics: replace $\\cos^2x=1-\\sin^2x$, solve the quadratic in $t=\\sin x$, and check $|t|\\le1$. Example: $2\\cos^2x-3\\sin x=0\\Rightarrow 2\\sin^2x+3\\sin x-2=0$, so $t=\\frac12$ or $t=-2$ (rejected); on $[0^\\circ;360^\\circ)$: $x=30^\\circ,150^\\circ$. Typical mistake: for $\\sin x=\\frac12$ writing only one series of solutions and forgetting the second one ($180^\\circ-30^\\circ$).`,
  ),
  templates: {
    easy: (r) => {
      const e = r.pick(BASE_EQ);
      const k = r.int(1, 3);
      const { tex, sym, val } = eqParts(e, k, 'x', 'x');
      const P = e.f === 'tan' ? 'pi' : '2*pi';
      const second = eqSecond(e);
      const list = second === null ? `${e.root}${D}` : `${e.root}${D}, ${second}${D}`;
      return num(
        T(
          `$${tex}$ tenglamaning eng kichik musbat ildizini gradusda toping.`,
          `Найдите наименьший положительный корень уравнения $${tex}$ (в градусах).`,
          `Find the smallest positive root of $${tex}$ in degrees.`,
        ),
        e.root,
        [
          T(`$\\${e.f} x=${val}$`, `$\\${e.f} x=${val}$`, `$\\${e.f} x=${val}$`),
          T(
            `$(0^\\circ;360^\\circ]$ oraliqdagi yechimlar: $${list}$. Eng kichigi: $${e.root}${D}$.`,
            `Решения на $(0^\\circ;360^\\circ]$: $${list}$. Наименьшее: $${e.root}${D}$.`,
            `Solutions in $(0^\\circ;360^\\circ]$: $${list}$. The smallest is $${e.root}${D}$.`,
          ),
        ],
        [
          T(
            `Tenglamani $\\${e.f} x=a$ ko'rinishiga keltiring.`,
            `Приведите уравнение к виду $\\${e.f} x=a$.`,
            `Rewrite the equation as $\\${e.f} x=a$.`,
          ),
          T(
            `$\\${e.f} x=${val}$. Jadvalni va birlik aylanani eslang.`,
            `$\\${e.f} x=${val}$. Вспомните таблицу и единичную окружность.`,
            `$\\${e.f} x=${val}$. Recall the table and the unit circle.`,
          ),
          T(
            `Ishora qaysi choraklarni beradi? Musbat burchaklardan eng kichigini oling.`,
            `В каких четвертях такой знак? Возьмите наименьший положительный угол.`,
            `Which quadrants have this sign? Take the smallest positive angle.`,
          ),
        ],
        `180/pi*Min(*[s+${P} if s<=0 else s for s in solve(${sym},x)])`,
      );
    },
    medium: (r) => {
      const e = r.pick(BASE_EQ);
      const m = r.int(2, 6);
      const { tex, sym, val } = eqParts(e, 1, `${cv(m, 'x')}`, `${m}*x`);
      const P = e.f === 'tan' ? `pi/${m}` : `2*pi/${m}`;
      const ans = e.root / m;
      const ansTex = frac(e.root, m);
      return num(
        T(
          `$${tex}$ tenglamaning eng kichik musbat ildizini gradusda toping.`,
          `Найдите наименьший положительный корень уравнения $${tex}$ (в градусах).`,
          `Find the smallest positive root of $${tex}$ in degrees.`,
        ),
        ans,
        [
          T(
            `$u=${cv(m, 'x')}$ deymiz: $\\${e.f} u=${val}$, eng kichik musbat $u=${e.root}${D}$.`,
            `Пусть $u=${cv(m, 'x')}$: $\\${e.f} u=${val}$, наименьшее положительное $u=${e.root}${D}$.`,
            `Let $u=${cv(m, 'x')}$: $\\${e.f} u=${val}$; the smallest positive $u$ is $${e.root}${D}$.`,
          ),
          T(
            `$x=\\frac{u}{${m}}=\\frac{${e.root}${D}}{${m}}=${ansTex}${D}$`,
            `$x=\\frac{u}{${m}}=\\frac{${e.root}${D}}{${m}}=${ansTex}${D}$`,
            `$x=\\frac{u}{${m}}=\\frac{${e.root}${D}}{${m}}=${ansTex}${D}$`,
          ),
        ],
        [
          T(
            `$u=${cv(m, 'x')}$ belgilash kiriting.`,
            `Введите замену $u=${cv(m, 'x')}$.`,
            `Introduce $u=${cv(m, 'x')}$.`,
          ),
          T(
            `$\\${e.f} u=${val}$ ning eng kichik musbat yechimini toping.`,
            `Найдите наименьшее положительное решение $\\${e.f} u=${val}$.`,
            `Find the smallest positive solution of $\\${e.f} u=${val}$.`,
          ),
          T(
            `$x>0$ eng kichik bo'lishi uchun $u$ ham eng kichik musbat bo'lishi kerak; so'ng $${m}$ ga bo'ling.`,
            `Наименьшему $x>0$ соответствует наименьшее $u>0$; затем разделите на $${m}$.`,
            `The smallest $x>0$ corresponds to the smallest $u>0$; then divide by $${m}$.`,
          ),
        ],
        `180/pi*Min(*[s+${P} if s<=0 else s for s in solve(${sym},x)])`,
        Number.isInteger(ans) ? undefined : fracPlain(e.root, m),
      );
    },
    hard: (r) => {
      const VALID = [0.5, -0.5, 1, -1, 0];
      const BAD = [2, -2, 1.5, -1.5];
      const r1 = r.pick(VALID);
      let r2 = r.pick([...VALID, ...BAD]);
      while (r2 === r1 || r2 === -r1) r2 = r.pick([...VALID, ...BAD]);
      const fam = r.pick(['sin', 'cos'] as const);
      // 4(t-r1)(t-r2) = A t^2 + B t + C
      let A = 4;
      let B = -4 * (r1 + r2);
      let C = 4 * r1 * r2;
      const g = [A, B, C].reduce((x, y) => {
        let a = Math.abs(x);
        let b = Math.abs(y);
        while (b) [a, b] = [b, a % b];
        return a;
      });
      A /= g;
      B /= g;
      C /= g;
      // f = sin: A sin^2 + B sin + C = 0 → A cos^2 - B sin - (A + C) = 0
      const other = fam === 'sin' ? 'cos' : 'sin';
      const A2 = A;
      const B2 = -B;
      const C2 = -(A + C);
      const eq = `${poly([A2, `\\${other}^2 x`], [B2, `\\${fam} x`], [C2, ''])}=0`;
      const tq = `${poly([A, 't^2'], [B, 't'], [C, ''])}=0`;
      const roots = (v: number): number[] => {
        if (fam === 'sin') {
          if (v === 1) return [90];
          if (v === -1) return [270];
          if (v === 0) return [0, 180];
          if (v === 0.5) return [30, 150];
          return [210, 330];
        }
        if (v === 1) return [0];
        if (v === -1) return [180];
        if (v === 0) return [90, 270];
        if (v === 0.5) return [60, 300];
        return [120, 240];
      };
      const ok = [r1, r2].filter((v) => Math.abs(v) <= 1);
      const bad = [r1, r2].filter((v) => Math.abs(v) > 1);
      const all = ok.flatMap(roots).sort((a, b) => a - b);
      const sum = all.reduce((a, b) => a + b, 0);
      const tl = [r1, r2].map(half).join(';\\ ');
      const verify = `180/pi*(x+y).func(*[s+2*pi if s<0 else s for w in solve(Eq(${A2}*(1-t**2)${sN(B2)}*t${sN(C2)},0),t) if Abs(w)<=1 for L in [solve(Eq(${fam}(x),w),x)] for s in L if s<2*pi and not (s<0 and s+2*pi in L)])`;
      return num(
        T(
          `$${eq}$ tenglamaning $[0^\\circ;360^\\circ)$ oraliqdagi ildizlari yig'indisini (gradusda) toping.`,
          `Найдите сумму корней уравнения $${eq}$, принадлежащих промежутку $[0^\\circ;360^\\circ)$ (в градусах).`,
          `Find the sum (in degrees) of the roots of $${eq}$ that lie in $[0^\\circ;360^\\circ)$.`,
        ),
        sum,
        [
          T(
            `$\\${other}^2x=1-\\${fam}^2x$, $t=\\${fam} x$: $${tq}$, $t=${tl}$.`,
            `$\\${other}^2x=1-\\${fam}^2x$, $t=\\${fam} x$: $${tq}$, $t=${tl}$.`,
            `$\\${other}^2x=1-\\${fam}^2x$, $t=\\${fam} x$: $${tq}$, so $t=${tl}$.`,
          ),
          T(
            bad.length
              ? `$|t|\\le1$ bo'lishi kerak, $t=${half(bad[0] as number)}$ yaroqsiz.`
              : `Ikkala qiymat ham $|t|\\le1$ shartini qanoatlantiradi.`,
            bad.length
              ? `Нужно $|t|\\le1$, значение $t=${half(bad[0] as number)}$ не подходит.`
              : `Оба значения удовлетворяют условию $|t|\\le1$.`,
            bad.length
              ? `We need $|t|\\le1$, so $t=${half(bad[0] as number)}$ is rejected.`
              : `Both values satisfy $|t|\\le1$.`,
          ),
          T(
            `Ildizlar: $${all.map((a) => `${a}${D}`).join(', ')}$; yig'indi $${sum}${D}$.`,
            `Корни: $${all.map((a) => `${a}${D}`).join(', ')}$; сумма $${sum}${D}$.`,
            `Roots: $${all.map((a) => `${a}${D}`).join(', ')}$; the sum is $${sum}${D}$.`,
          ),
        ],
        [
          T(
            `Tenglamani bitta funksiya — $\\${fam} x$ orqali yozing.`,
            `Запишите уравнение через одну функцию — $\\${fam} x$.`,
            `Rewrite the equation in terms of one function, $\\${fam} x$.`,
          ),
          T(
            `$\\${other}^2x=1-\\${fam}^2x$ dan foydalaning: $t=\\${fam} x$ uchun $${tq}$.`,
            `Используйте $\\${other}^2x=1-\\${fam}^2x$: для $t=\\${fam} x$ получится $${tq}$.`,
            `Use $\\${other}^2x=1-\\${fam}^2x$: with $t=\\${fam} x$ you get $${tq}$.`,
          ),
          T(
            `$t=${tl}$; $|t|\\le1$ ni tekshiring va har bir $t$ uchun oraliqdagi barcha burchaklarni yozing.`,
            `$t=${tl}$; проверьте $|t|\\le1$ и для каждого $t$ выпишите все углы из промежутка.`,
            `$t=${tl}$; check $|t|\\le1$ and list all angles in the interval for each $t$.`,
          ),
        ],
        verify,
      );
    },
  },
};

/* =====================================================================
 * Rational exponents and nth roots
 * ===================================================================== */
const powersRoots: SkillDef = {
  id: 'g10-powers-roots',
  title: T(
    "Ratsional ko'rsatkichli daraja, n-darajali ildiz",
    'Степень с рациональным показателем, корень n-й степени',
    'Rational exponents and nth roots',
  ),
  theory: T(
    `$a$ sonning $n$-darajali ildizi deb $b^n=a$ bo'ladigan $b$ soniga aytiladi: $\\sqrt[n]{a}=b$. Juft $n$ uchun $a\\ge0$ va $\\sqrt[n]{a}\\ge0$; toq $n$ uchun $\\sqrt[3]{-8}=-2$. Ratsional ko'rsatkich: $a^{\\frac{m}{n}}=\\sqrt[n]{a^m}$ ($a>0$), $a^{-k}=\\frac{1}{a^k}$, $a^0=1$. Xossalar: $a^p\\cdot a^q=a^{p+q}$, $\\frac{a^p}{a^q}=a^{p-q}$, $(a^p)^q=a^{pq}$, $\\sqrt[n]{ab}=\\sqrt[n]{a}\\sqrt[n]{b}$, $\\sqrt[n]{\\sqrt[k]{a}}=\\sqrt[nk]{a}$. Misol: $8^{\\frac23}=(\\sqrt[3]{8})^2=2^2=4$; $\\sqrt[3]{4}\\cdot\\sqrt[3]{16}=\\sqrt[3]{64}=4$; $27^{-\\frac13}=\\frac13$. Ifodalarni soddalashtirishda barcha sonlarni bir asosga (masalan, $4=2^2$, $8=2^3$) keltirish qulay. Qisqa ko'paytirish formulalari ham ishlaydi: $a-b=(a^{\\frac12}-b^{\\frac12})(a^{\\frac12}+b^{\\frac12})$. Tipik xato: $8^{\\frac23}$ ni $8\\cdot\\frac23$ deb hisoblash yoki $\\sqrt[n]{a+b}=\\sqrt[n]{a}+\\sqrt[n]{b}$ deb yozish.`,
    `Корнем $n$-й степени из $a$ называют число $b$, для которого $b^n=a$: $\\sqrt[n]{a}=b$. При чётном $n$ требуется $a\\ge0$ и $\\sqrt[n]{a}\\ge0$; при нечётном $n$, например, $\\sqrt[3]{-8}=-2$. Рациональный показатель: $a^{\\frac{m}{n}}=\\sqrt[n]{a^m}$ ($a>0$), $a^{-k}=\\frac{1}{a^k}$, $a^0=1$. Свойства: $a^p\\cdot a^q=a^{p+q}$, $\\frac{a^p}{a^q}=a^{p-q}$, $(a^p)^q=a^{pq}$, $\\sqrt[n]{ab}=\\sqrt[n]{a}\\sqrt[n]{b}$, $\\sqrt[n]{\\sqrt[k]{a}}=\\sqrt[nk]{a}$. Пример: $8^{\\frac23}=(\\sqrt[3]{8})^2=2^2=4$; $\\sqrt[3]{4}\\cdot\\sqrt[3]{16}=\\sqrt[3]{64}=4$; $27^{-\\frac13}=\\frac13$. При упрощении удобно приводить все числа к одному основанию ($4=2^2$, $8=2^3$). Работают и формулы сокращённого умножения: $a-b=(a^{\\frac12}-b^{\\frac12})(a^{\\frac12}+b^{\\frac12})$. Типичная ошибка: считать $8^{\\frac23}$ как $8\\cdot\\frac23$ или писать $\\sqrt[n]{a+b}=\\sqrt[n]{a}+\\sqrt[n]{b}$.`,
    `The $n$th root of $a$ is the number $b$ with $b^n=a$: $\\sqrt[n]{a}=b$. For even $n$ we need $a\\ge0$ and take $\\sqrt[n]{a}\\ge0$; for odd $n$, e.g. $\\sqrt[3]{-8}=-2$. Rational exponents: $a^{\\frac{m}{n}}=\\sqrt[n]{a^m}$ ($a>0$), $a^{-k}=\\frac{1}{a^k}$, $a^0=1$. Rules: $a^p\\cdot a^q=a^{p+q}$, $\\frac{a^p}{a^q}=a^{p-q}$, $(a^p)^q=a^{pq}$, $\\sqrt[n]{ab}=\\sqrt[n]{a}\\sqrt[n]{b}$, $\\sqrt[n]{\\sqrt[k]{a}}=\\sqrt[nk]{a}$. Example: $8^{\\frac23}=(\\sqrt[3]{8})^2=2^2=4$; $\\sqrt[3]{4}\\cdot\\sqrt[3]{16}=\\sqrt[3]{64}=4$; $27^{-\\frac13}=\\frac13$. When simplifying, rewrite all numbers with a common base ($4=2^2$, $8=2^3$). Factoring identities still apply: $a-b=(a^{\\frac12}-b^{\\frac12})(a^{\\frac12}+b^{\\frac12})$. Typical mistakes: computing $8^{\\frac23}$ as $8\\cdot\\frac23$, or writing $\\sqrt[n]{a+b}=\\sqrt[n]{a}+\\sqrt[n]{b}$.`,
  ),
  templates: {
    easy: (r) => {
      const b = r.int(2, 5);
      const n = b <= 3 ? r.pick([2, 3, 4]) : r.pick([2, 3]);
      const a = b ** n;
      let p = r.nz(-3, 3);
      if (n === 2 && Math.abs(p) === 2) p = p > 0 ? 3 : -3;
      if (p % n === 0) p = p > 0 ? p - 1 || 1 : p + 1 || -1;
      const exp = frac(p, n);
      const vNum = p > 0 ? b ** p : 1;
      const vDen = p > 0 ? 1 : b ** -p;
      return num(
        T(`Hisoblang: $${a}^{${exp}}$`, `Вычислите: $${a}^{${exp}}$`, `Compute $${a}^{${exp}}$.`),
        vNum / vDen,
        [
          T(
            `$${a}=${b}^{${n}}$, shuning uchun $${a}^{${exp}}=\\left(${b}^{${n}}\\right)^{${exp}}=${b}^{${p}}$.`,
            `$${a}=${b}^{${n}}$, поэтому $${a}^{${exp}}=\\left(${b}^{${n}}\\right)^{${exp}}=${b}^{${p}}$.`,
            `$${a}=${b}^{${n}}$, so $${a}^{${exp}}=\\left(${b}^{${n}}\\right)^{${exp}}=${b}^{${p}}$.`,
          ),
          T(
            `$${b}^{${p}}=${frac(vNum, vDen)}$`,
            `$${b}^{${p}}=${frac(vNum, vDen)}$`,
            `$${b}^{${p}}=${frac(vNum, vDen)}$`,
          ),
        ],
        [
          T(
            `$${a}$ ni biror sonning $${n}$-darajasi sifatida yozing.`,
            `Запишите $${a}$ как $${n}$-ю степень некоторого числа.`,
            `Write $${a}$ as a power of some number with exponent $${n}$.`,
          ),
          T(
            `$${a}^{${exp}}=\\left(${b}^{${n}}\\right)^{${exp}}$: darajani darajaga ko'tarishda ko'rsatkichlar ko'paytiriladi.`,
            `$${a}^{${exp}}=\\left(${b}^{${n}}\\right)^{${exp}}$: при возведении степени в степень показатели перемножаются.`,
            `$${a}^{${exp}}=\\left(${b}^{${n}}\\right)^{${exp}}$: a power of a power multiplies the exponents.`,
          ),
          p < 0
            ? T(
                `$${n}\\cdot${pN(exp)}=${p}$; manfiy ko'rsatkich teskari sonni beradi: $${b}^{${p}}=\\frac{1}{${b}^{${-p}}}$.`,
                `$${n}\\cdot${pN(exp)}=${p}$; отрицательный показатель даёт обратное число: $${b}^{${p}}=\\frac{1}{${b}^{${-p}}}$.`,
                `$${n}\\cdot${pN(exp)}=${p}$; a negative exponent gives the reciprocal: $${b}^{${p}}=\\frac{1}{${b}^{${-p}}}$.`,
              )
            : T(
                `$${n}\\cdot${exp}=${p}$: qoldi $${b}^{${p}}$ ni hisoblash.`,
                `$${n}\\cdot${exp}=${p}$: осталось вычислить $${b}^{${p}}$.`,
                `$${n}\\cdot${exp}=${p}$: it remains to compute $${b}^{${p}}$.`,
              ),
        ],
        `Integer(${a})**Rational(${p},${n})`,
        fracPlain(vNum, vDen),
      );
    },
    medium: (r) => {
      const c = r.pick([2, 3, 5, 6, 10]);
      const n = c <= 3 ? r.pick([3, 4]) : 3;
      const i = r.int(1, n - 1);
      const a = c ** i;
      const b = c ** (n - i);
      const k = r.int(1, 4);
      const div = r.int(0, 2) === 0;
      if (div) {
        // k * root(c^(n+i)) / root(c^i) = k*c
        const big = c ** (n + i);
        const e = `\\frac{${co(k)}${rootN(n)}{${big}}}{${rootN(n)}{${a}}}`;
        return num(
          T(`Hisoblang: $${e}$`, `Вычислите: $${e}$`, `Compute $${e}$.`),
          k * c,
          [
            T(
              `$\\frac{${rootN(n)}{x}}{${rootN(n)}{y}}=${rootN(n)}{\\frac{x}{y}}$: $${rootN(n)}{\\frac{${big}}{${a}}}=${rootN(n)}{${c ** n}}=${c}$.`,
              `$\\frac{${rootN(n)}{x}}{${rootN(n)}{y}}=${rootN(n)}{\\frac{x}{y}}$: $${rootN(n)}{\\frac{${big}}{${a}}}=${rootN(n)}{${c ** n}}=${c}$.`,
              `$\\frac{${rootN(n)}{x}}{${rootN(n)}{y}}=${rootN(n)}{\\frac{x}{y}}$: $${rootN(n)}{\\frac{${big}}{${a}}}=${rootN(n)}{${c ** n}}=${c}$.`,
            ),
            k === 1
              ? T(`Javob: $${c}$`, `Ответ: $${c}$`, `Answer: $${c}$`)
              : T(
                  `$${k}\\cdot${c}=${k * c}$`,
                  `$${k}\\cdot${c}=${k * c}$`,
                  `$${k}\\cdot${c}=${k * c}$`,
                ),
          ],
          [
            T(
              "Ildizlarning bo'linmasini bitta ildiz ostiga yig'ing.",
              'Запишите частное корней под одним корнем.',
              'Combine the quotient of roots under one root.',
            ),
            T(
              `$${big}:${a}=${c ** n}$.`,
              `$${big}:${a}=${c ** n}$.`,
              `$${big}\\div${a}=${c ** n}$.`,
            ),
            T(`$${c ** n}=${c}^{${n}}$.`, `$${c ** n}=${c}^{${n}}$.`, `$${c ** n}=${c}^{${n}}$.`),
          ],
          `${k}*Integer(${big})**Rational(1,${n})/Integer(${a})**Rational(1,${n})`,
        );
      }
      const e = `${co(k)}${rootN(n)}{${a}}\\cdot${rootN(n)}{${b}}`;
      return num(
        T(`Hisoblang: $${e}$`, `Вычислите: $${e}$`, `Compute $${e}$.`),
        k * c,
        [
          T(
            `$${rootN(n)}{${a}}\\cdot${rootN(n)}{${b}}=${rootN(n)}{${a}\\cdot${b}}=${rootN(n)}{${c ** n}}=${c}$`,
            `$${rootN(n)}{${a}}\\cdot${rootN(n)}{${b}}=${rootN(n)}{${a}\\cdot${b}}=${rootN(n)}{${c ** n}}=${c}$`,
            `$${rootN(n)}{${a}}\\cdot${rootN(n)}{${b}}=${rootN(n)}{${a}\\cdot${b}}=${rootN(n)}{${c ** n}}=${c}$`,
          ),
          k === 1
            ? T(`Javob: $${c}$`, `Ответ: $${c}$`, `Answer: $${c}$`)
            : T(
                `$${k}\\cdot${c}=${k * c}$`,
                `$${k}\\cdot${c}=${k * c}$`,
                `$${k}\\cdot${c}=${k * c}$`,
              ),
        ],
        [
          T(
            `$${rootN(n)}{${a}}$ va $${rootN(n)}{${b}}$ — bir xil darajali ildizlar, ularni ko'paytirish mumkin${k === 1 ? '' : `; $${k}$ ko'paytuvchi oldinda qoladi`}.`,
            `$${rootN(n)}{${a}}$ и $${rootN(n)}{${b}}$ — корни одной степени, их можно перемножить${k === 1 ? '' : `; множитель $${k}$ остаётся впереди`}.`,
            `$${rootN(n)}{${a}}$ and $${rootN(n)}{${b}}$ have the same index, so they can be multiplied${k === 1 ? '' : `; the factor $${k}$ stays in front`}.`,
          ),
          T(
            `$${rootN(n)}{x}\\cdot${rootN(n)}{y}=${rootN(n)}{xy}$, $${a}\\cdot${b}=${c ** n}$.`,
            `$${rootN(n)}{x}\\cdot${rootN(n)}{y}=${rootN(n)}{xy}$, $${a}\\cdot${b}=${c ** n}$.`,
            `$${rootN(n)}{x}\\cdot${rootN(n)}{y}=${rootN(n)}{xy}$, and $${a}\\cdot${b}=${c ** n}$.`,
          ),
          T(`$${c ** n}=${c}^{${n}}$.`, `$${c ** n}=${c}^{${n}}$.`, `$${c ** n}=${c}^{${n}}$.`),
        ],
        `${k}*Integer(${a})**Rational(1,${n})*Integer(${b})**Rational(1,${n})`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        // (a^{3/2} - b^{3/2})/(a^{1/2} - b^{1/2}) - (ab)^{1/2} = a + b
        const a = r.pick([2, 3, 5, 6, 7, 10, 11, 13]);
        let b = r.pick([2, 3, 5, 6, 7, 10, 11, 13]);
        if (b === a) b = a === 13 ? 11 : 13;
        const e = `\\frac{${a}^{\\frac32}-${b}^{\\frac32}}{${a}^{\\frac12}-${b}^{\\frac12}}-(${a}\\cdot${b})^{\\frac12}`;
        return num(
          T(`Hisoblang: $${e}$`, `Вычислите: $${e}$`, `Compute $${e}$.`),
          a + b,
          [
            T(
              `$u=${a}^{\\frac12}$, $v=${b}^{\\frac12}$: surat $u^3-v^3=(u-v)(u^2+uv+v^2)$.`,
              `$u=${a}^{\\frac12}$, $v=${b}^{\\frac12}$: числитель $u^3-v^3=(u-v)(u^2+uv+v^2)$.`,
              `Let $u=${a}^{\\frac12}$, $v=${b}^{\\frac12}$: the numerator is $u^3-v^3=(u-v)(u^2+uv+v^2)$.`,
            ),
            T(
              `Qisqartirgandan keyin $u^2+uv+v^2-uv=u^2+v^2=${a}+${b}=${a + b}$.`,
              `После сокращения $u^2+uv+v^2-uv=u^2+v^2=${a}+${b}=${a + b}$.`,
              `After cancelling: $u^2+uv+v^2-uv=u^2+v^2=${a}+${b}=${a + b}$.`,
            ),
          ],
          [
            T(
              'Sonlar ildizdan chiqmaydi — formuladan foydalaning.',
              'Корни не извлекаются — используйте формулу.',
              'The roots are irrational — use an identity.',
            ),
            T(
              `$${a}^{\\frac32}=(${a}^{\\frac12})^3$. Kublar ayirmasi formulasini eslang.`,
              `$${a}^{\\frac32}=(${a}^{\\frac12})^3$. Вспомните формулу разности кубов.`,
              `$${a}^{\\frac32}=(${a}^{\\frac12})^3$. Recall the difference of cubes.`,
            ),
            T(
              `$(${a}\\cdot${b})^{\\frac12}=uv$ — u qisqarib ketadi.`,
              `$(${a}\\cdot${b})^{\\frac12}=uv$ — оно сократится.`,
              `$(${a}\\cdot${b})^{\\frac12}=uv$ — it cancels out.`,
            ),
          ],
          `(Integer(${a})**Rational(3,2)-Integer(${b})**Rational(3,2))/(sqrt(${a})-sqrt(${b}))-sqrt(${a * b})`,
        );
      }
      const c = r.pick([2, 3, 5]);
      const m = r.int(1, 5);
      const n = r.int(1, 4);
      const eT = r.int(-2, c === 5 ? 2 : 3);
      const k = m + n - eT;
      const ex2 = frac(m, 2);
      const ex3 = frac(n, 3);
      const e = `\\frac{${c * c}^{${ex2}}\\cdot ${c ** 3}^{${ex3}}}{${c}^{${k}}}`;
      return num(
        T(`Hisoblang: $${e}$`, `Вычислите: $${e}$`, `Compute $${e}$.`),
        c ** eT,
        [
          T(
            `$${c * c}^{${ex2}}=${c}^{${m}}$, $${c ** 3}^{${ex3}}=${c}^{${n}}$.`,
            `$${c * c}^{${ex2}}=${c}^{${m}}$, $${c ** 3}^{${ex3}}=${c}^{${n}}$.`,
            `$${c * c}^{${ex2}}=${c}^{${m}}$, $${c ** 3}^{${ex3}}=${c}^{${n}}$.`,
          ),
          T(
            `$${c}^{${m}+${n}-${pN(k)}}=${c}^{${eT}}=${pw(c, eT)}$`,
            `$${c}^{${m}+${n}-${pN(k)}}=${c}^{${eT}}=${pw(c, eT)}$`,
            `$${c}^{${m}+${n}-${pN(k)}}=${c}^{${eT}}=${pw(c, eT)}$`,
          ),
        ],
        [
          T(
            `Barcha sonlarni $${c}$ asosga keltiring.`,
            `Приведите все числа к основанию $${c}$.`,
            `Rewrite every number as a power of $${c}$.`,
          ),
          T(
            `$${c * c}=${c}^2$, $${c ** 3}=${c}^3$; ko'rsatkichlarni ko'paytiring.`,
            `$${c * c}=${c}^2$, $${c ** 3}=${c}^3$; перемножьте показатели.`,
            `$${c * c}=${c}^2$, $${c ** 3}=${c}^3$; multiply the exponents.`,
          ),
          T(
            `Ko'paytirishda ko'rsatkichlar qo'shiladi, bo'lishda ayiriladi: $${m}+${n}-${pN(k)}$.`,
            `При умножении показатели складываются, при делении вычитаются: $${m}+${n}-${pN(k)}$.`,
            `Exponents add when multiplying and subtract when dividing: $${m}+${n}-${pN(k)}$.`,
          ),
        ],
        `Integer(${c * c})**Rational(${m},2)*Integer(${c ** 3})**Rational(${n},3)/Integer(${c})**${pN(k)}`,
        eT >= 0 ? undefined : `1/${c ** -eT}`,
      );
    },
  },
};

/* =====================================================================
 * Exponential functions and equations
 * ===================================================================== */
const exponential: SkillDef = {
  id: 'g10-exponential',
  title: T(
    "Ko'rsatkichli funksiya va tenglamalar",
    'Показательная функция и уравнения',
    'Exponential functions and equations',
  ),
  theory: T(
    `$y=a^x$ ($a>0$, $a\\ne1$) ko'rsatkichli funksiya deyiladi. Uning aniqlanish sohasi — barcha haqiqiy sonlar, qiymatlar sohasi — $(0;+\\infty)$, grafigi $(0;1)$ nuqtadan o'tadi. $a>1$ da funksiya o'suvchi, $0<a<1$ da kamayuvchi. Shu sababli $a^{f(x)}=a^{g(x)}\\iff f(x)=g(x)$. Yechish usullari: 1) bir asosga keltirish: $4^{x+1}=8^{x-1}\\Rightarrow 2^{2x+2}=2^{3x-3}\\Rightarrow x=5$; 2) yangi o'zgaruvchi: $4^x-6\\cdot2^x+8=0$, $t=2^x>0$: $t^2-6t+8=0$, $t=2$ yoki $4$, $x=1$ yoki $x=2$; 3) umumiy ko'paytuvchini qavsdan chiqarish: $3^{x+1}+3^x=36\\Rightarrow 3^x\\cdot4=36\\Rightarrow x=2$. Muhim: $t=a^x$ har doim musbat, shuning uchun $t\\le0$ ildizlar chetlashtiriladi. Tipik xato: $\\left(\\frac12\\right)^{x}=2^{x}$ deb yozish — aslida $\\left(\\frac12\\right)^x=2^{-x}$.`,
    `Функция $y=a^x$ ($a>0$, $a\\ne1$) называется показательной. Её область определения — все действительные числа, область значений — $(0;+\\infty)$, график проходит через точку $(0;1)$. При $a>1$ функция возрастает, при $0<a<1$ убывает. Поэтому $a^{f(x)}=a^{g(x)}\\iff f(x)=g(x)$. Методы решения: 1) приведение к одному основанию: $4^{x+1}=8^{x-1}\\Rightarrow 2^{2x+2}=2^{3x-3}\\Rightarrow x=5$; 2) замена: $4^x-6\\cdot2^x+8=0$, $t=2^x>0$: $t^2-6t+8=0$, $t=2$ или $4$, $x=1$ или $x=2$; 3) вынесение общего множителя: $3^{x+1}+3^x=36\\Rightarrow 3^x\\cdot4=36\\Rightarrow x=2$. Важно: $t=a^x$ всегда положительно, поэтому корни $t\\le0$ отбрасываются. Типичная ошибка: писать $\\left(\\frac12\\right)^{x}=2^{x}$ — на самом деле $\\left(\\frac12\\right)^x=2^{-x}$.`,
    `The function $y=a^x$ ($a>0$, $a\\ne1$) is called exponential. Its domain is all real numbers, its range is $(0;+\\infty)$, and its graph passes through $(0;1)$. For $a>1$ it is increasing, for $0<a<1$ decreasing. Hence $a^{f(x)}=a^{g(x)}\\iff f(x)=g(x)$. Methods: 1) a common base: $4^{x+1}=8^{x-1}\\Rightarrow 2^{2x+2}=2^{3x-3}\\Rightarrow x=5$; 2) substitution: $4^x-6\\cdot2^x+8=0$ with $t=2^x>0$ gives $t^2-6t+8=0$, $t=2$ or $4$, so $x=1$ or $x=2$; 3) factoring out: $3^{x+1}+3^x=36\\Rightarrow 3^x\\cdot4=36\\Rightarrow x=2$. Important: $t=a^x$ is always positive, so roots with $t\\le0$ are discarded. Typical mistake: writing $\\left(\\frac12\\right)^{x}=2^{x}$ — in fact $\\left(\\frac12\\right)^x=2^{-x}$.`,
  ),
  templates: {
    easy: (r) => {
      const b = r.pick([2, 3, 5]);
      const kx = r.int(1, 3);
      let x0 = r.int(-2, 5);
      const maxE = b === 2 ? 7 : b === 3 ? 4 : 3;
      let s = r.int(-6, 6);
      let e = kx * x0 + s;
      if (e > maxE || e < -3) {
        s = r.int(-3, maxE) - kx * x0;
        e = kx * x0 + s;
      }
      if (x0 === 0 && s === 0) {
        x0 = 1;
        e = kx + s;
      }
      const ex = poly([kx, 'x'], [s, '']);
      return num(
        T(
          `Tenglamani yeching: $${b}^{${ex}}=${pw(b, e)}$`,
          `Решите уравнение: $${b}^{${ex}}=${pw(b, e)}$`,
          `Solve $${b}^{${ex}}=${pw(b, e)}$.`,
        ),
        x0,
        [
          T(
            `$${pw(b, e)}=${b}^{${e}}$, demak $${ex}=${e}$.`,
            `$${pw(b, e)}=${b}^{${e}}$, значит $${ex}=${e}$.`,
            `$${pw(b, e)}=${b}^{${e}}$, hence $${ex}=${e}$.`,
          ),
          T(`$x=${x0}$`, `$x=${x0}$`, `$x=${x0}$`),
        ],
        [
          T(
            `O'ng tomonni $${b}$ ning darajasi sifatida yozing.`,
            `Запишите правую часть как степень числа $${b}$.`,
            `Write the right side as a power of $${b}$.`,
          ),
          T(
            `$${pw(b, e)}=${b}^{${e}}$. Asoslar teng bo'lsa, ko'rsatkichlar ham teng.`,
            `$${pw(b, e)}=${b}^{${e}}$. При равных основаниях равны и показатели.`,
            `$${pw(b, e)}=${b}^{${e}}$. Equal bases mean equal exponents.`,
          ),
          T(`$${ex}=${e}$ ni yeching.`, `Решите $${ex}=${e}$.`, `Solve $${ex}=${e}$.`),
        ],
        `[w for w in solve(Eq(${b}**(${kx}*x${sN(s)}),${pwS(b, e)}),x) if w.is_real][0]`,
      );
    },
    medium: (r) => {
      const b = r.pick([2, 3, 5]);
      let p = r.int(1, 3);
      let q = r.int(1, 3);
      const sig = r.pick([1, -1]);
      if (sig === 1 && p === q) q = p === 3 ? 1 : p + 1;
      if (b === 5) {
        p = Math.min(p, 2);
        q = Math.min(q, 2);
        if (sig === 1 && p === q) q = 3 - p;
      }
      let x0 = r.int(-3, 5);
      let m = r.int(-4, 4);
      let n = 0;
      for (let i = 0; i < 40; i++) {
        const lhs = p * (x0 + m);
        if (lhs % q === 0) {
          n = (sig * lhs) / q - x0;
          if (Math.abs(n) <= 9) break;
        }
        m = r.int(-4, 4);
        x0 = r.int(-3, 5);
      }
      if ((p * (x0 + m)) % q !== 0) {
        m = q * 2 - x0;
        n = (sig * p * (x0 + m)) / q - x0;
      }
      const L = b ** p;
      const R = b ** q;
      const leftE = poly([1, 'x'], [m, '']);
      const rightE = poly([1, 'x'], [n, '']);
      const rBase = sig === 1 ? `${R}` : `\\left(\\frac{1}{${R}}\\right)`;
      const rBaseS = sig === 1 ? `${R}` : `Rational(1,${R})`;
      const eq = `${L}^{${leftE}}=${rBase}^{${rightE}}`;
      const mulE = (c: number, e: string) => (c === 1 ? e : c === -1 ? `-${pN(e)}` : `${c}(${e})`);
      const lhsE = mulE(p, leftE);
      const rhsE = mulE(sig * q, rightE);
      return num(
        T(`Tenglamani yeching: $${eq}$`, `Решите уравнение: $${eq}$`, `Solve $${eq}$.`),
        x0,
        [
          T(
            `Bir asosga: $${b}^{${lhsE}}=${b}^{${rhsE}}$.`,
            `К одному основанию: $${b}^{${lhsE}}=${b}^{${rhsE}}$.`,
            `Common base: $${b}^{${lhsE}}=${b}^{${rhsE}}$.`,
          ),
          T(
            `$${lhsE}=${rhsE}\\Rightarrow x=${x0}$`,
            `$${lhsE}=${rhsE}\\Rightarrow x=${x0}$`,
            `$${lhsE}=${rhsE}\\Rightarrow x=${x0}$`,
          ),
        ],
        [
          T(
            `$${L}$ va $${R}$ — bitta sonning darajalari.`,
            `$${L}$ и $${R}$ — степени одного числа.`,
            `$${L}$ and $${R}$ are powers of the same number.`,
          ),
          T(
            `$${L}=${b}^{${p}}$, $${sig === 1 ? R : `\\frac{1}{${R}}`}=${b}^{${sig * q}}$.`,
            `$${L}=${b}^{${p}}$, $${sig === 1 ? R : `\\frac{1}{${R}}`}=${b}^{${sig * q}}$.`,
            `$${L}=${b}^{${p}}$, $${sig === 1 ? R : `\\frac{1}{${R}}`}=${b}^{${sig * q}}$.`,
          ),
          T(
            `Ko'rsatkichlarni tenglashtirib, chiziqli tenglamani yeching: $${lhsE}=${rhsE}$.`,
            `Приравняйте показатели и решите линейное уравнение: $${lhsE}=${rhsE}$.`,
            `Equate the exponents and solve the linear equation: $${lhsE}=${rhsE}$.`,
          ),
        ],
        `solve(Eq((x${sN(m)})*log(${L}),(x${sN(n)})*log(${rBaseS})),x)[0]`,
      );
    },
    hard: (r) => {
      const b = r.pick([2, 3, 5]);
      const maxE = b === 5 ? 2 : 3;
      const e1 = r.int(0, maxE);
      const twoPos = r.int(0, 2) > 0;
      let t2: number;
      let e2 = -1;
      if (twoPos) {
        e2 = r.int(0, maxE);
        if (e2 === e1) e2 = e1 === maxE ? 0 : e1 + 1;
        t2 = b ** e2;
      } else t2 = -r.int(1, 6);
      const t1 = b ** e1;
      const S = t1 + t2;
      const P = t1 * t2;
      const lin = (c: number, body: string) =>
        c === 0
          ? ''
          : `${c < 0 ? ' - ' : ' + '}${Math.abs(c) === 1 ? '' : `${Math.abs(c)}\\cdot `}${body}`;
      const eq = `${b * b}^x${lin(-S, `${b}^x`)}${term(P, '')}=0`;
      const tq = `${poly([1, 't^2'], [-S, 't'], [P, ''])}=0`;
      const sum = twoPos ? e1 + e2 : e1;
      return num(
        T(
          `$${eq}$ tenglamaning ildizlari yig'indisini toping (ildiz bitta bo'lsa — o'zini).`,
          `Найдите сумму корней уравнения $${eq}$ (если корень один — его самого).`,
          `Find the sum of the roots of $${eq}$ (if there is one root, give it).`,
        ),
        sum,
        [
          T(
            `$${b * b}^x=(${b}^x)^2$, $t=${b}^x>0$: $${tq}$, $t_1=${t1}$, $t_2=${t2}$.`,
            `$${b * b}^x=(${b}^x)^2$, $t=${b}^x>0$: $${tq}$, $t_1=${t1}$, $t_2=${t2}$.`,
            `$${b * b}^x=(${b}^x)^2$, $t=${b}^x>0$: $${tq}$, $t_1=${t1}$, $t_2=${t2}$.`,
          ),
          T(
            twoPos
              ? `$${b}^x=${t1}\\Rightarrow x=${e1}$; $${b}^x=${t2}\\Rightarrow x=${e2}$. Yig'indi: $${sum}$.`
              : `$${b}^x=${t1}\\Rightarrow x=${e1}$; $${b}^x=${t2}<0$ — yechim yo'q. Javob: $${sum}$.`,
            twoPos
              ? `$${b}^x=${t1}\\Rightarrow x=${e1}$; $${b}^x=${t2}\\Rightarrow x=${e2}$. Сумма: $${sum}$.`
              : `$${b}^x=${t1}\\Rightarrow x=${e1}$; $${b}^x=${t2}<0$ — решений нет. Ответ: $${sum}$.`,
            twoPos
              ? `$${b}^x=${t1}\\Rightarrow x=${e1}$; $${b}^x=${t2}\\Rightarrow x=${e2}$. Sum: $${sum}$.`
              : `$${b}^x=${t1}\\Rightarrow x=${e1}$; $${b}^x=${t2}<0$ has no solution. Answer: $${sum}$.`,
          ),
        ],
        [
          T(
            `$${b * b}^x$ ni $${b}^x$ orqali ifodalang.`,
            `Выразите $${b * b}^x$ через $${b}^x$.`,
            `Express $${b * b}^x$ through $${b}^x$.`,
          ),
          T(
            `$t=${b}^x$ almashtirish kvadrat tenglama beradi: $${tq}$.`,
            `Замена $t=${b}^x$ даёт квадратное уравнение $${tq}$.`,
            `The substitution $t=${b}^x$ gives the quadratic $${tq}$.`,
          ),
          T(
            `$t_1=${t1}$, $t_2=${t2}$; $t>0$ bo'lishi kerak — manfiy ildizni tashlang.`,
            `$t_1=${t1}$, $t_2=${t2}$; должно быть $t>0$ — отрицательный корень отбросьте.`,
            `$t_1=${t1}$, $t_2=${t2}$; we need $t>0$ — discard a negative root.`,
          ),
        ],
        `(x+y).func(*[w for w in solve(Eq(${b * b}**x-${pN(S)}*${b}**x${sN(P)},0),x) if w.is_real])`,
      );
    },
  },
};

/* =====================================================================
 * Logarithms
 * ===================================================================== */
const isPowerOf = (v: number, b: number) => {
  let x = v;
  while (x > 1 && x % b === 0) x /= b;
  return x === 1;
};
const logarithms: SkillDef = {
  id: 'g10-logarithms',
  title: T('Logarifm va uning xossalari', 'Логарифм и его свойства', 'Logarithms'),
  theory: T(
    `$b$ sonning $a$ asosli logarifmi ($a>0$, $a\\ne1$, $b>0$) — $a$ ni $b$ hosil qilish uchun ko'tarish kerak bo'lgan daraja: $\\log_a b=c\\iff a^c=b$. Asosiy ayniyat: $a^{\\log_a b}=b$. Xossalar: $\\log_a(xy)=\\log_a x+\\log_a y$, $\\log_a\\frac{x}{y}=\\log_a x-\\log_a y$, $\\log_a x^k=k\\log_a x$, $\\log_{a^p}x=\\frac1p\\log_a x$, o'tish formulasi $\\log_a b=\\frac{\\log_c b}{\\log_c a}$, bundan $\\log_a b\\cdot\\log_b c=\\log_a c$. Xususan $\\log_a 1=0$, $\\log_a a=1$, $\\lg b=\\log_{10}b$, $\\ln b=\\log_e b$. Misollar: $\\log_2 32=5$, $\\log_8 4=\\frac23$ (chunki $8^{\\frac23}=4$), $\\log_6 4+\\log_6 9=\\log_6 36=2$, $3^{2\\log_3 5}=25$. Tipik xato: $\\log_a(x+y)=\\log_a x+\\log_a y$ deb yozish — bu noto'g'ri; yig'indi emas, ko'paytmaning logarifmi yig'indiga teng.`,
    `Логарифм числа $b$ по основанию $a$ ($a>0$, $a\\ne1$, $b>0$) — это показатель степени, в которую надо возвести $a$, чтобы получить $b$: $\\log_a b=c\\iff a^c=b$. Основное тождество: $a^{\\log_a b}=b$. Свойства: $\\log_a(xy)=\\log_a x+\\log_a y$, $\\log_a\\frac{x}{y}=\\log_a x-\\log_a y$, $\\log_a x^k=k\\log_a x$, $\\log_{a^p}x=\\frac1p\\log_a x$, формула перехода $\\log_a b=\\frac{\\log_c b}{\\log_c a}$, откуда $\\log_a b\\cdot\\log_b c=\\log_a c$. В частности $\\log_a 1=0$, $\\log_a a=1$, $\\lg b=\\log_{10}b$, $\\ln b=\\log_e b$. Примеры: $\\log_2 32=5$, $\\log_8 4=\\frac23$ (так как $8^{\\frac23}=4$), $\\log_6 4+\\log_6 9=\\log_6 36=2$, $3^{2\\log_3 5}=25$. Типичная ошибка: писать $\\log_a(x+y)=\\log_a x+\\log_a y$ — это неверно; сумме логарифмов равен логарифм произведения, а не суммы.`,
    `The logarithm of $b$ to base $a$ ($a>0$, $a\\ne1$, $b>0$) is the exponent to which $a$ must be raised to get $b$: $\\log_a b=c\\iff a^c=b$. Basic identity: $a^{\\log_a b}=b$. Rules: $\\log_a(xy)=\\log_a x+\\log_a y$, $\\log_a\\frac{x}{y}=\\log_a x-\\log_a y$, $\\log_a x^k=k\\log_a x$, $\\log_{a^p}x=\\frac1p\\log_a x$, change of base $\\log_a b=\\frac{\\log_c b}{\\log_c a}$, hence $\\log_a b\\cdot\\log_b c=\\log_a c$. In particular $\\log_a 1=0$, $\\log_a a=1$, $\\lg b=\\log_{10}b$, $\\ln b=\\log_e b$. Examples: $\\log_2 32=5$, $\\log_8 4=\\frac23$ (since $8^{\\frac23}=4$), $\\log_6 4+\\log_6 9=\\log_6 36=2$, $3^{2\\log_3 5}=25$. Typical mistake: writing $\\log_a(x+y)=\\log_a x+\\log_a y$ — false; the sum of logs is the log of a product, not of a sum.`,
  ),
  templates: {
    easy: (r) => {
      const c = r.pick([2, 3, 5]);
      const u = r.int(1, c === 5 ? 2 : 3);
      const maxW = c === 2 ? 7 : c === 3 ? 4 : 3;
      let w = r.nz(-2, maxW);
      if (w === u && r.int(0, 1) === 0) w = w === maxW ? -1 : w + 1;
      const base = c ** u;
      const N = pw(c, w);
      return num(
        T(
          `Hisoblang: $\\log_{${base}} ${N}$`,
          `Вычислите: $\\log_{${base}} ${N}$`,
          `Compute $\\log_{${base}} ${N}$.`,
        ),
        w / u,
        [
          T(
            `$${base}=${c}^{${u}}$, $${N}=${c}^{${w}}$.`,
            `$${base}=${c}^{${u}}$, $${N}=${c}^{${w}}$.`,
            `$${base}=${c}^{${u}}$, $${N}=${c}^{${w}}$.`,
          ),
          T(
            `$(${c}^{${u}})^{x}=${c}^{${w}}\\Rightarrow ${cv(u, 'x')}=${w}\\Rightarrow x=${frac(w, u)}$`,
            `$(${c}^{${u}})^{x}=${c}^{${w}}\\Rightarrow ${cv(u, 'x')}=${w}\\Rightarrow x=${frac(w, u)}$`,
            `$(${c}^{${u}})^{x}=${c}^{${w}}\\Rightarrow ${cv(u, 'x')}=${w}\\Rightarrow x=${frac(w, u)}$`,
          ),
        ],
        [
          T(
            `Ta'rif: $${base}^x=${N}$ bo'ladigan $x$ ni toping.`,
            `По определению найдите $x$, при котором $${base}^x=${N}$.`,
            `By definition, find $x$ with $${base}^x=${N}$.`,
          ),
          T(
            `Ikkala sonni $${c}$ ning darajasi sifatida yozing.`,
            `Запишите оба числа как степени $${c}$.`,
            `Write both numbers as powers of $${c}$.`,
          ),
          T(`$${cv(u, 'x')}=${w}$.`, `$${cv(u, 'x')}=${w}$.`, `$${cv(u, 'x')}=${w}$.`),
        ],
        `log(${pwS(c, w)},${base})`,
        fracPlain(w, u),
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const opts: [number, number, number, number][] = [];
        for (const b of [6, 10, 12, 14, 15, 18, 20])
          for (const v of [1, 2, 3]) {
            const N = b ** v;
            if (N > 400) continue;
            for (let p = 2; p < N; p++)
              if (N % p === 0 && !isPowerOf(p, b) && !isPowerOf(N / p, b) && p < N / p)
                opts.push([b, v, p, N / p]);
          }
        const [b, v, p, q] = r.pick(opts);
        return num(
          T(
            `Hisoblang: $\\log_{${b}} ${p}+\\log_{${b}} ${q}$`,
            `Вычислите: $\\log_{${b}} ${p}+\\log_{${b}} ${q}$`,
            `Compute $\\log_{${b}} ${p}+\\log_{${b}} ${q}$.`,
          ),
          v,
          [
            T(
              `$\\log_{${b}} ${p}+\\log_{${b}} ${q}=\\log_{${b}}(${p}\\cdot${q})=\\log_{${b}} ${p * q}$`,
              `$\\log_{${b}} ${p}+\\log_{${b}} ${q}=\\log_{${b}}(${p}\\cdot${q})=\\log_{${b}} ${p * q}$`,
              `$\\log_{${b}} ${p}+\\log_{${b}} ${q}=\\log_{${b}}(${p}\\cdot${q})=\\log_{${b}} ${p * q}$`,
            ),
            T(
              `$${p * q}=${b}^{${v}}$, javob $${v}$.`,
              `$${p * q}=${b}^{${v}}$, ответ $${v}$.`,
              `$${p * q}=${b}^{${v}}$, so the answer is $${v}$.`,
            ),
          ],
          [
            T(
              'Har bir logarifm alohida butun son emas.',
              'Каждый логарифм по отдельности не целый.',
              'Neither logarithm is a whole number by itself.',
            ),
            T(
              "Bir xil asosli logarifmlar yig'indisi — ko'paytmaning logarifmi.",
              'Сумма логарифмов с одним основанием — логарифм произведения.',
              'A sum of logs with the same base is the log of the product.',
            ),
            T(
              `$${p}\\cdot${q}=${p * q}$.`,
              `$${p}\\cdot${q}=${p * q}$.`,
              `$${p}\\cdot${q}=${p * q}$.`,
            ),
          ],
          `log(${p},${b})+log(${q},${b})`,
        );
      }
      if (kind === 1) {
        const b = r.pick([2, 3, 5, 6, 7]);
        const v = r.int(1, b <= 3 ? 3 : 2);
        let q = r.int(2, 9);
        while (isPowerOf(q, b)) q++;
        const big = b ** v * q;
        return num(
          T(
            `Hisoblang: $\\log_{${b}} ${big}-\\log_{${b}} ${q}$`,
            `Вычислите: $\\log_{${b}} ${big}-\\log_{${b}} ${q}$`,
            `Compute $\\log_{${b}} ${big}-\\log_{${b}} ${q}$.`,
          ),
          v,
          [
            T(
              `$\\log_{${b}} ${big}-\\log_{${b}} ${q}=\\log_{${b}}\\frac{${big}}{${q}}=\\log_{${b}} ${b ** v}$`,
              `$\\log_{${b}} ${big}-\\log_{${b}} ${q}=\\log_{${b}}\\frac{${big}}{${q}}=\\log_{${b}} ${b ** v}$`,
              `$\\log_{${b}} ${big}-\\log_{${b}} ${q}=\\log_{${b}}\\frac{${big}}{${q}}=\\log_{${b}} ${b ** v}$`,
            ),
            T(`$=${v}$`, `$=${v}$`, `$=${v}$`),
          ],
          [
            T(
              "Ayirmani bitta logarifmga yig'ing.",
              'Соберите разность в один логарифм.',
              'Combine the difference into a single log.',
            ),
            T(
              "Logarifmlar ayirmasi — bo'linmaning logarifmi.",
              'Разность логарифмов — логарифм частного.',
              'A difference of logs is the log of the quotient.',
            ),
            T(
              `$${big}:${q}=${b ** v}$.`,
              `$${big}:${q}=${b ** v}$.`,
              `$${big}\\div${q}=${b ** v}$.`,
            ),
          ],
          `log(${big},${b})-log(${q},${b})`,
        );
      }
      const a = r.pick([2, 3, 5]);
      let mm = r.pick([3, 5, 7, 11, 13, 6, 10]);
      if (mm === a) mm = 7;
      const k = r.int(2, a === 5 ? 3 : 4);
      return num(
        T(
          `Hisoblang: $\\log_{${a}} ${mm}\\cdot\\log_{${mm}} ${a ** k}$`,
          `Вычислите: $\\log_{${a}} ${mm}\\cdot\\log_{${mm}} ${a ** k}$`,
          `Compute $\\log_{${a}} ${mm}\\cdot\\log_{${mm}} ${a ** k}$.`,
        ),
        k,
        [
          T(
            `O'tish formulasi: $\\log_{${a}} ${mm}\\cdot\\log_{${mm}} ${a ** k}=\\log_{${a}} ${a ** k}$.`,
            `Формула перехода: $\\log_{${a}} ${mm}\\cdot\\log_{${mm}} ${a ** k}=\\log_{${a}} ${a ** k}$.`,
            `Change of base: $\\log_{${a}} ${mm}\\cdot\\log_{${mm}} ${a ** k}=\\log_{${a}} ${a ** k}$.`,
          ),
          T(
            `$\\log_{${a}} ${a}^{${k}}=${k}$`,
            `$\\log_{${a}} ${a}^{${k}}=${k}$`,
            `$\\log_{${a}} ${a}^{${k}}=${k}$`,
          ),
        ],
        [
          T(
            `Har bir logarifmni o'nli (yoki natural) logarifmlar nisbati sifatida yozing.`,
            'Запишите каждый логарифм как отношение десятичных логарифмов.',
            'Write each log as a ratio of common (or natural) logs.',
          ),
          T(
            `$\\frac{\\lg ${mm}}{\\lg ${a}}\\cdot\\frac{\\lg ${a ** k}}{\\lg ${mm}}$ — $\\lg ${mm}$ qisqaradi.`,
            `$\\frac{\\lg ${mm}}{\\lg ${a}}\\cdot\\frac{\\lg ${a ** k}}{\\lg ${mm}}$ — $\\lg ${mm}$ сокращается.`,
            `$\\frac{\\lg ${mm}}{\\lg ${a}}\\cdot\\frac{\\lg ${a ** k}}{\\lg ${mm}}$ — $\\lg ${mm}$ cancels.`,
          ),
          T(`$${a ** k}=${a}^{${k}}$.`, `$${a ** k}=${a}^{${k}}$.`, `$${a ** k}=${a}^{${k}}$.`),
        ],
        `log(${mm},${a})*log(${a ** k},${mm})`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const k = r.nz(-3, 4);
        const p = r.int(2, 3);
        const q = r.int(1, 3);
        const s = r.nz(-3, 3);
        const arg = s > 0 ? `a^{${q}}b^{${s}}` : `\\frac{a^{${q}}}{b^{${-s}}}`;
        const nn = q + s * k;
        return num(
          T(
            `$\\log_a b=${k}$ bo'lsa, $\\log_{a^{${p}}}\\left(${arg}\\right)$ ni toping.`,
            `Найдите $\\log_{a^{${p}}}\\left(${arg}\\right)$, если $\\log_a b=${k}$.`,
            `Given $\\log_a b=${k}$, find $\\log_{a^{${p}}}\\left(${arg}\\right)$.`,
          ),
          nn / p,
          [
            T(
              `$\\log_{a^{${p}}}X=\\frac{1}{${p}}\\log_a X$, $\\log_a\\left(${arg}\\right)=${q}${term(s, '\\log_a b')}$.`,
              `$\\log_{a^{${p}}}X=\\frac{1}{${p}}\\log_a X$, $\\log_a\\left(${arg}\\right)=${q}${term(s, '\\log_a b')}$.`,
              `$\\log_{a^{${p}}}X=\\frac{1}{${p}}\\log_a X$ and $\\log_a\\left(${arg}\\right)=${q}${term(s, '\\log_a b')}$.`,
            ),
            T(
              `$\\frac{${q}${sN(s)}\\cdot ${pN(k)}}{${p}}=${frac(nn, p)}$`,
              `$\\frac{${q}${sN(s)}\\cdot ${pN(k)}}{${p}}=${frac(nn, p)}$`,
              `$\\frac{${q}${sN(s)}\\cdot ${pN(k)}}{${p}}=${frac(nn, p)}$`,
            ),
          ],
          [
            T(
              'Asosdagi darajani logarifm oldiga chiqaring.',
              'Вынесите степень основания за знак логарифма.',
              'Pull the power of the base out in front of the log.',
            ),
            T(
              "Ko'paytma (bo'linma) logarifmini yig'indiga (ayirmaga) yoying.",
              'Разложите логарифм произведения (частного) в сумму (разность).',
              'Split the log of a product (quotient) into a sum (difference).',
            ),
            T(
              `$\\log_a a=1$, $\\log_a b=${k}$ ni qo'ying.`,
              `Подставьте $\\log_a a=1$, $\\log_a b=${k}$.`,
              `Substitute $\\log_a a=1$ and $\\log_a b=${k}$.`,
            ),
          ],
          `log(Integer(2)**${q}*(Integer(2)**${pN(k)})**${pN(s)},Integer(2)**${p})`,
          fracPlain(nn, p),
        );
      }
      const c = r.pick([2, 3, 5, 7]);
      const k = r.int(2, 6);
      const p = r.int(2, 3);
      let m = r.int(2, 9);
      if (m === k) m++;
      const e = `${c}^{${p}\\log_{${c}} ${k}-\\log_{${c}} ${m}}`;
      return num(
        T(`Hisoblang: $${e}$`, `Вычислите: $${e}$`, `Compute $${e}$.`),
        k ** p / m,
        [
          T(
            `$${p}\\log_{${c}} ${k}-\\log_{${c}} ${m}=\\log_{${c}}\\frac{${k}^{${p}}}{${m}}=\\log_{${c}}\\frac{${k ** p}}{${m}}$`,
            `$${p}\\log_{${c}} ${k}-\\log_{${c}} ${m}=\\log_{${c}}\\frac{${k}^{${p}}}{${m}}=\\log_{${c}}\\frac{${k ** p}}{${m}}$`,
            `$${p}\\log_{${c}} ${k}-\\log_{${c}} ${m}=\\log_{${c}}\\frac{${k}^{${p}}}{${m}}=\\log_{${c}}\\frac{${k ** p}}{${m}}$`,
          ),
          T(
            `$${c}^{\\log_{${c}} X}=X$: javob $${frac(k ** p, m)}$.`,
            `$${c}^{\\log_{${c}} X}=X$: ответ $${frac(k ** p, m)}$.`,
            `$${c}^{\\log_{${c}} X}=X$, so the answer is $${frac(k ** p, m)}$.`,
          ),
        ],
        [
          T(
            "Avval ko'rsatkichni bitta logarifmga keltiring.",
            'Сначала сверните показатель в один логарифм.',
            'First combine the exponent into a single logarithm.',
          ),
          T(
            `$${p}\\log_{${c}} ${k}=\\log_{${c}} ${k}^{${p}}$.`,
            `$${p}\\log_{${c}} ${k}=\\log_{${c}} ${k}^{${p}}$.`,
            `$${p}\\log_{${c}} ${k}=\\log_{${c}} ${k}^{${p}}$.`,
          ),
          T(
            'Asosiy logarifmik ayniyat: $a^{\\log_a X}=X$.',
            'Основное логарифмическое тождество: $a^{\\log_a X}=X$.',
            'Use the basic identity $a^{\\log_a X}=X$.',
          ),
        ],
        `Integer(${c})**(${p}*log(${k},${c})-log(${m},${c}))`,
        fracPlain(k ** p, m),
      );
    },
  },
};

/* =====================================================================
 * Logarithmic equations and inequalities
 * ===================================================================== */
const logEquations: SkillDef = {
  id: 'g10-log-equations',
  title: T(
    'Logarifmik tenglama va tengsizliklar',
    'Логарифмические уравнения и неравенства',
    'Logarithmic equations and inequalities',
  ),
  theory: T(
    `Eng sodda tenglama: $\\log_a f(x)=c\\iff f(x)=a^c$ (bu yerda $f(x)>0$ avtomatik bajariladi). Murakkabroq tenglamalarda avval aniqlanish sohasini (ASni) yozamiz: barcha logarifm ostidagi ifodalar musbat. So'ng xossalar yordamida bitta logarifmga keltiramiz: $\\log_a f+\\log_a g=\\log_a(fg)$. Topilgan ildizlarni AS bo'yicha tekshirish shart. Yangi o'zgaruvchi: $\\log_2^2x-3\\log_2x+2=0$, $t=\\log_2x$: $t=1$ yoki $t=2$, $x=2$ yoki $x=4$. Tengsizliklar: $a>1$ da $\\log_a f(x)<c\\iff 0<f(x)<a^c$; $0<a<1$ da ishora almashadi: $\\log_{\\frac12}f(x)<c\\iff f(x)>\\left(\\frac12\\right)^c$. Misol: $\\log_2(x+1)+\\log_2(x+3)=3$: AS $x>-1$; $(x+1)(x+3)=8\\Rightarrow x^2+4x-5=0$, $x=1$ yoki $x=-5$; $x=-5$ AS ga kirmaydi, javob $x=1$. Tipik xato: AS ni tekshirmasdan begona ildizni javobga qo'shish yoki asos $1$ dan kichik bo'lganda tengsizlik belgisini almashtirmaslik.`,
    `Простейшее уравнение: $\\log_a f(x)=c\\iff f(x)=a^c$ (условие $f(x)>0$ при этом выполняется автоматически). В более сложных уравнениях сначала записываем ОДЗ: все выражения под логарифмами положительны. Затем с помощью свойств сводим к одному логарифму: $\\log_a f+\\log_a g=\\log_a(fg)$. Найденные корни обязательно проверяем по ОДЗ. Замена: $\\log_2^2x-3\\log_2x+2=0$, $t=\\log_2x$: $t=1$ или $t=2$, $x=2$ или $x=4$. Неравенства: при $a>1$ $\\log_a f(x)<c\\iff 0<f(x)<a^c$; при $0<a<1$ знак меняется: $\\log_{\\frac12}f(x)<c\\iff f(x)>\\left(\\frac12\\right)^c$. Пример: $\\log_2(x+1)+\\log_2(x+3)=3$: ОДЗ $x>-1$; $(x+1)(x+3)=8\\Rightarrow x^2+4x-5=0$, $x=1$ или $x=-5$; $x=-5$ не входит в ОДЗ, ответ $x=1$. Типичная ошибка: не проверить ОДЗ и записать посторонний корень, или не сменить знак неравенства при основании меньше $1$.`,
    `Basic equation: $\\log_a f(x)=c\\iff f(x)=a^c$ (then $f(x)>0$ holds automatically). For harder equations, first write the domain: every expression under a log must be positive. Then use the rules to reduce to one logarithm: $\\log_a f+\\log_a g=\\log_a(fg)$. Always check the roots against the domain. Substitution: $\\log_2^2x-3\\log_2x+2=0$ with $t=\\log_2x$ gives $t=1$ or $t=2$, so $x=2$ or $x=4$. Inequalities: for $a>1$, $\\log_a f(x)<c\\iff 0<f(x)<a^c$; for $0<a<1$ the sign flips: $\\log_{\\frac12}f(x)<c\\iff f(x)>\\left(\\frac12\\right)^c$. Example: $\\log_2(x+1)+\\log_2(x+3)=3$: domain $x>-1$; $(x+1)(x+3)=8\\Rightarrow x^2+4x-5=0$, $x=1$ or $x=-5$; $x=-5$ is outside the domain, so $x=1$. Typical mistakes: keeping an extraneous root without checking the domain, or not flipping the inequality when the base is less than $1$.`,
  ),
  templates: {
    easy: (r) => {
      const b = r.pick([2, 3, 5]);
      const k = r.int(1, b === 2 ? 5 : b === 3 ? 3 : 2);
      const a = r.int(1, 5);
      let x0 = r.int(-3, 8);
      let c = b ** k - a * x0;
      if (c === 0 || Math.abs(c) > 40) {
        x0 = Math.floor(b ** k / a) - 1;
        c = b ** k - a * x0;
      }
      const inner = poly([a, 'x'], [c, '']);
      return num(
        T(
          `Tenglamani yeching: $\\log_{${b}}(${inner})=${k}$`,
          `Решите уравнение: $\\log_{${b}}(${inner})=${k}$`,
          `Solve $\\log_{${b}}(${inner})=${k}$.`,
        ),
        x0,
        [
          T(
            `Ta'rif bo'yicha $${inner}=${b}^{${k}}=${b ** k}$.`,
            `По определению $${inner}=${b}^{${k}}=${b ** k}$.`,
            `By definition $${inner}=${b}^{${k}}=${b ** k}$.`,
          ),
          T(
            `$${cv(co(a), 'x')}=${b ** k - c}\\Rightarrow x=${x0}$ (tekshirish: $${b ** k}>0$).`,
            `$${cv(co(a), 'x')}=${b ** k - c}\\Rightarrow x=${x0}$ (проверка: $${b ** k}>0$).`,
            `$${cv(co(a), 'x')}=${b ** k - c}\\Rightarrow x=${x0}$ (check: $${b ** k}>0$).`,
          ),
        ],
        [
          T(
            "Logarifm ta'rifini eslang: $\\log_a f=c\\iff f=a^c$.",
            'Вспомните определение: $\\log_a f=c\\iff f=a^c$.',
            'Recall the definition: $\\log_a f=c\\iff f=a^c$.',
          ),
          T(`$${b}^{${k}}=${b ** k}$.`, `$${b}^{${k}}=${b ** k}$.`, `$${b}^{${k}}=${b ** k}$.`),
          T(
            `Chiziqli tenglama: $${inner}=${b ** k}$.`,
            `Линейное уравнение: $${inner}=${b ** k}$.`,
            `Linear equation: $${inner}=${b ** k}$.`,
          ),
        ],
        `solve(Eq(log(${a}*x${sN(c)},${b}),${k}),x)[0]`,
      );
    },
    medium: (r) => {
      const b = r.pick([2, 3]);
      const i = r.int(0, b === 2 ? 3 : 2);
      let j = r.int(0, b === 2 ? 3 : 2);
      if (j === i) j = i === 0 ? 1 : i - 1;
      const k = i + j;
      const x0 = r.int(-3, 6);
      const p = b ** i - x0;
      const q = b ** j - x0;
      const other = -(p + q) - x0;
      const f1 = poly([1, 'x'], [p, '']);
      const f2 = poly([1, 'x'], [q, '']);
      const quad = poly([1, 'x^2'], [p + q, 'x'], [p * q - b ** k, '']);
      const dom = Math.max(-p, -q);
      return num(
        T(
          `Tenglamani yeching: $\\log_{${b}}(${f1})+\\log_{${b}}(${f2})=${k}$`,
          `Решите уравнение: $\\log_{${b}}(${f1})+\\log_{${b}}(${f2})=${k}$`,
          `Solve $\\log_{${b}}(${f1})+\\log_{${b}}(${f2})=${k}$.`,
        ),
        x0,
        [
          T(
            `AS: $x>${dom}$. $(${f1})(${f2})=${b ** k}\\Rightarrow ${quad}=0$.`,
            `ОДЗ: $x>${dom}$. $(${f1})(${f2})=${b ** k}\\Rightarrow ${quad}=0$.`,
            `Domain: $x>${dom}$. $(${f1})(${f2})=${b ** k}\\Rightarrow ${quad}=0$.`,
          ),
          T(
            `Ildizlar: $x=${x0}$, $x=${other}$. $x=${other}$ AS ga kirmaydi. Javob: $${x0}$.`,
            `Корни: $x=${x0}$, $x=${other}$. $x=${other}$ не входит в ОДЗ. Ответ: $${x0}$.`,
            `Roots: $x=${x0}$, $x=${other}$. $x=${other}$ is outside the domain. Answer: $${x0}$.`,
          ),
        ],
        [
          T(
            `Avval AS: $${f1}>0$ va $${f2}>0$, ya'ni $x>${dom}$.`,
            `Сначала ОДЗ: $${f1}>0$ и $${f2}>0$, т. е. $x>${dom}$.`,
            `First the domain: $${f1}>0$ and $${f2}>0$, i.e. $x>${dom}$.`,
          ),
          T(
            `Logarifmlar yig'indisi — ko'paytmaning logarifmi: $(${f1})(${f2})=${b ** k}$.`,
            `Сумма логарифмов — логарифм произведения: $(${f1})(${f2})=${b ** k}$.`,
            `The sum of logs is the log of the product: $(${f1})(${f2})=${b ** k}$.`,
          ),
          T(
            `$${quad}=0$ ni yeching va faqat $x>${dom}$ shartini qanoatlantiruvchi ildizni qoldiring.`,
            `Решите $${quad}=0$ и оставьте только корень с $x>${dom}$.`,
            `Solve $${quad}=0$ and keep only the root with $x>${dom}$.`,
          ),
        ],
        `Max(*solve(Eq((x${sN(p)})*(x${sN(q)}),${b ** k}),x))`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const b = r.pick([2, 3]);
        const k = r.int(1, b === 2 ? 4 : 2);
        const a = r.int(1, 3);
        const c = r.int(-6, 6);
        const strict = r.int(0, 1) === 0;
        const half1 = r.int(0, 1) === 0;
        const inner = poly([a, 'x'], [-c, '']);
        const U = b ** k + c;
        const count = (strict ? Math.ceil(U / a) - 1 : Math.floor(U / a)) - Math.floor(c / a);
        const ineq = half1
          ? `\\log_{\\frac{1}{${b}}}(${inner})${strict ? '>' : '\\ge'}${-k}`
          : `\\log_{${b}}(${inner})${strict ? '<' : '\\le'}${k}`;
        const verify = strict
          ? `ceiling(Rational(${U},${a}))-1-floor(Rational(${c},${a}))`
          : `floor(Rational(${U},${a}))-floor(Rational(${c},${a}))`;
        const sgnU = strict ? '<' : '\\le';
        return num(
          T(
            `$${ineq}$ tengsizlikning butun yechimlari sonini toping.`,
            `Найдите количество целых решений неравенства $${ineq}$.`,
            `How many integer solutions does $${ineq}$ have?`,
          ),
          count,
          [
            T(
              half1
                ? `Asos $\\frac{1}{${b}}<1$, belgi almashadi: $0<${inner}${sgnU}\\left(\\frac{1}{${b}}\\right)^{${-k}}=${b ** k}$.`
                : `Asos $${b}>1$: $0<${inner}${sgnU}${b}^{${k}}=${b ** k}$.`,
              half1
                ? `Основание $\\frac{1}{${b}}<1$, знак меняется: $0<${inner}${sgnU}\\left(\\frac{1}{${b}}\\right)^{${-k}}=${b ** k}$.`
                : `Основание $${b}>1$: $0<${inner}${sgnU}${b}^{${k}}=${b ** k}$.`,
              half1
                ? `The base $\\frac{1}{${b}}<1$, so the sign flips: $0<${inner}${sgnU}\\left(\\frac{1}{${b}}\\right)^{${-k}}=${b ** k}$.`
                : `Base $${b}>1$: $0<${inner}${sgnU}${b}^{${k}}=${b ** k}$.`,
            ),
            T(
              `$${frac(c, a)}<x${sgnU}${frac(U, a)}$; butun sonlar soni: $${count}$.`,
              `$${frac(c, a)}<x${sgnU}${frac(U, a)}$; количество целых: $${count}$.`,
              `$${frac(c, a)}<x${sgnU}${frac(U, a)}$; number of integers: $${count}$.`,
            ),
          ],
          [
            T(
              `Logarifm ostida $${inner}>0$ bo'lishi shart; asos ${half1 ? `$\\frac{1}{${b}}<1$ — belgi teskari bo'ladi` : `$${b}>1$ — belgi saqlanadi`}.`,
              `Под логарифмом нужно $${inner}>0$; основание ${half1 ? `$\\frac{1}{${b}}<1$ — знак меняется` : `$${b}>1$ — знак сохраняется`}.`,
              `The log needs $${inner}>0$; the base ${half1 ? `$\\frac{1}{${b}}<1$, so the sign flips` : `$${b}>1$, so the sign is kept`}.`,
            ),
            T(
              `Qo'sh tengsizlik: $0<${inner}${sgnU}${b}^{${k}}$.`,
              `Двойное неравенство: $0<${inner}${sgnU}${b}^{${k}}$.`,
              `Double inequality: $0<${inner}${sgnU}${b}^{${k}}$.`,
            ),
            T(
              `$${frac(c, a)}<x${sgnU}${frac(U, a)}$ — oraliqdagi butun sonlarni sanang.`,
              `$${frac(c, a)}<x${sgnU}${frac(U, a)}$ — сосчитайте целые числа в промежутке.`,
              `$${frac(c, a)}<x${sgnU}${frac(U, a)}$ — count the integers in the interval.`,
            ),
          ],
          verify,
        );
      }
      const b = r.pick([2, 3, 5, 10]);
      const t1 = r.int(-2, 3);
      let t2 = r.int(-2, 3);
      if (t2 === t1) t2 = t1 === 3 ? -1 : t1 + 1;
      const B = -(t1 + t2);
      const C = t1 * t2;
      const lg = b === 10 ? '\\lg' : `\\log_{${b}}`;
      const eq = `${poly([1, `${lg}^2 x`], [B, `${lg} x`], [C, ''])}=0`;
      const s = t1 + t2;
      return num(
        T(
          `$${eq}$ tenglama ildizlarining ko'paytmasini toping.`,
          `Найдите произведение корней уравнения $${eq}$.`,
          `Find the product of the roots of $${eq}$.`,
        ),
        b ** s,
        [
          T(
            `$t=${lg} x$: $${poly([1, 't^2'], [B, 't'], [C, ''])}=0$, $t_1=${t1}$, $t_2=${t2}$.`,
            `$t=${lg} x$: $${poly([1, 't^2'], [B, 't'], [C, ''])}=0$, $t_1=${t1}$, $t_2=${t2}$.`,
            `$t=${lg} x$: $${poly([1, 't^2'], [B, 't'], [C, ''])}=0$, $t_1=${t1}$, $t_2=${t2}$.`,
          ),
          T(
            `$x_1=${b}^{${t1}}$, $x_2=${b}^{${t2}}$; $x_1x_2=${b}^{${s}}=${pw(b, s)}$.`,
            `$x_1=${b}^{${t1}}$, $x_2=${b}^{${t2}}$; $x_1x_2=${b}^{${s}}=${pw(b, s)}$.`,
            `$x_1=${b}^{${t1}}$, $x_2=${b}^{${t2}}$; $x_1x_2=${b}^{${s}}=${pw(b, s)}$.`,
          ),
        ],
        [
          T(
            `$t=${lg} x$ almashtirish: $${poly([1, 't^2'], [B, 't'], [C, ''])}=0$.`,
            `Замена $t=${lg} x$: $${poly([1, 't^2'], [B, 't'], [C, ''])}=0$.`,
            `Substitute $t=${lg} x$: $${poly([1, 't^2'], [B, 't'], [C, ''])}=0$.`,
          ),
          T(
            `Viyet teoremasi: $t_1+t_2=${s}$; har bir ildiz uchun $x=${b}^t$.`,
            `По теореме Виета $t_1+t_2=${s}$; для каждого корня $x=${b}^t$.`,
            `By Vieta $t_1+t_2=${s}$; each root gives $x=${b}^t$.`,
          ),
          T(
            `$x_1x_2=${b}^{t_1}\\cdot${b}^{t_2}=${b}^{t_1+t_2}$.`,
            `$x_1x_2=${b}^{t_1}\\cdot${b}^{t_2}=${b}^{t_1+t_2}$.`,
            `$x_1x_2=${b}^{t_1}\\cdot${b}^{t_2}=${b}^{t_1+t_2}$.`,
          ),
        ],
        `(x*y).func(*[Integer(${b})**w for w in solve(Eq(t**2${sN(B)}*t${sN(C)},0),t)])`,
        s >= 0 ? undefined : `1/${b ** -s}`,
      );
    },
  },
};

/* =====================================================================
 * Parallel lines and planes in space
 * ===================================================================== */
const spaceParallel: SkillDef = {
  id: 'g10-space-parallel',
  title: T(
    "Fazoda to'g'ri chiziq va tekisliklar parallelligi",
    'Параллельность прямых и плоскостей',
    'Parallel lines and planes in space',
  ),
  theory: T(
    `Fazoda ikki to'g'ri chiziq bir tekislikda yotib kesishmasa, ular parallel; bir tekislikda yotmasa — ayqash. To'g'ri chiziq va tekislik parallelligi alomati: agar $a$ to'g'ri chiziq $\\alpha$ tekislikdagi biror $b$ to'g'ri chiziqqa parallel bo'lsa ($a\\not\\subset\\alpha$), u holda $a\\parallel\\alpha$. Tekisliklar parallelligi alomati: bir tekislikdagi ikki kesishuvchi to'g'ri chiziq ikkinchi tekislikka parallel bo'lsa, tekisliklar parallel. Muhim xossalar: ikki parallel tekislikni uchinchi tekislik parallel to'g'ri chiziqlar bo'yicha kesadi; parallel tekisliklar orasidagi parallel kesmalar teng. Piramidaning asosga parallel kesimi asosga o'xshash bo'lib, o'xshashlik koeffitsiyenti $k=\\frac{SA_1}{SA}$, yuzlar nisbati $k^2$. Misol: $DABC$ tetraedrda $M$, $N$ — $DA$, $DB$ o'rtalari, $AB=10$ bo'lsa, $MN$ — $\\triangle DAB$ o'rta chizig'i: $MN=5$ va $MN\\parallel(ABC)$. Tipik xato: kesim yuzini chiziqli nisbat $k$ ga ko'paytirish — yuz $k^2$ marta o'zgaradi.`,
    `Две прямые в пространстве параллельны, если они лежат в одной плоскости и не пересекаются; если не лежат в одной плоскости — скрещиваются. Признак параллельности прямой и плоскости: если прямая $a$ ($a\\not\\subset\\alpha$) параллельна некоторой прямой $b$ плоскости $\\alpha$, то $a\\parallel\\alpha$. Признак параллельности плоскостей: если две пересекающиеся прямые одной плоскости параллельны другой плоскости, то плоскости параллельны. Важные свойства: две параллельные плоскости пересекаются третьей по параллельным прямым; отрезки параллельных прямых между параллельными плоскостями равны. Сечение пирамиды плоскостью, параллельной основанию, подобно основанию с коэффициентом $k=\\frac{SA_1}{SA}$, а площади относятся как $k^2$. Пример: в тетраэдре $DABC$ точки $M$, $N$ — середины $DA$, $DB$, $AB=10$; тогда $MN$ — средняя линия $\\triangle DAB$: $MN=5$ и $MN\\parallel(ABC)$. Типичная ошибка: умножать площадь сечения на линейный коэффициент $k$ — площадь меняется в $k^2$ раз.`,
    `Two lines in space are parallel if they lie in one plane and do not meet; if they do not lie in one plane they are skew. Line–plane test: if a line $a$ ($a\\not\\subset\\alpha$) is parallel to some line $b$ in plane $\\alpha$, then $a\\parallel\\alpha$. Plane–plane test: if two intersecting lines of one plane are parallel to another plane, the planes are parallel. Key facts: a third plane cuts two parallel planes along parallel lines; segments of parallel lines between parallel planes are equal. A section of a pyramid parallel to its base is similar to the base with ratio $k=\\frac{SA_1}{SA}$, and areas scale by $k^2$. Example: in tetrahedron $DABC$, let $M$, $N$ be the midpoints of $DA$, $DB$ and $AB=10$; then $MN$ is a midline of $\\triangle DAB$: $MN=5$ and $MN\\parallel(ABC)$. Typical mistake: scaling the section area by the linear ratio $k$ — area scales by $k^2$.`,
  ),
  templates: {
    easy: (r) => {
      const p = r.int(1, 4);
      let q = r.int(1, 4);
      while (gcd(p, q) > 1) q++;
      const AB = (p + q) * r.int(2, 6);
      const v = (AB * p) / (p + q);
      return num(
        T(
          `$DABC$ tetraedrda $M\\in DA$, $N\\in DB$ va $DM:MA=DN:NB=${p}:${q}$. $AB=${AB}$ bo'lsa, $MN$ ni toping.`,
          `В тетраэдре $DABC$ точки $M\\in DA$, $N\\in DB$, причём $DM:MA=DN:NB=${p}:${q}$. Найдите $MN$, если $AB=${AB}$.`,
          `In tetrahedron $DABC$, $M\\in DA$, $N\\in DB$ with $DM:MA=DN:NB=${p}:${q}$. If $AB=${AB}$, find $MN$.`,
        ),
        v,
        [
          T(
            `Teng nisbatlar sababli $MN\\parallel AB$ va $\\triangle DMN\\sim\\triangle DAB$, $k=\\frac{DM}{DA}=\\frac{${p}}{${p + q}}$.`,
            `Из равенства отношений $MN\\parallel AB$ и $\\triangle DMN\\sim\\triangle DAB$, $k=\\frac{DM}{DA}=\\frac{${p}}{${p + q}}$.`,
            `Equal ratios give $MN\\parallel AB$ and $\\triangle DMN\\sim\\triangle DAB$ with $k=\\frac{DM}{DA}=\\frac{${p}}{${p + q}}$.`,
          ),
          T(
            `$MN=${AB}\\cdot\\frac{${p}}{${p + q}}=${v}$`,
            `$MN=${AB}\\cdot\\frac{${p}}{${p + q}}=${v}$`,
            `$MN=${AB}\\cdot\\frac{${p}}{${p + q}}=${v}$`,
          ),
        ],
        [
          T(
            `$DAB$ uchburchak tekisligida ishlang: $MN\\parallel AB$, $AB=${AB}$.`,
            `Работайте в плоскости треугольника $DAB$: $MN\\parallel AB$, $AB=${AB}$.`,
            `Work in the plane of triangle $DAB$: $MN\\parallel AB$, $AB=${AB}$.`,
          ),
          T(
            `$DM:DA=${p}:${p + q}$ (butun kesma $${p}+${q}$ qism).`,
            `$DM:DA=${p}:${p + q}$ (весь отрезок — $${p}+${q}$ частей).`,
            `$DM:DA=${p}:${p + q}$ (the whole edge is $${p}+${q}$ parts).`,
          ),
          T(
            `O'xshash uchburchaklarda mos tomonlar nisbati $k$: $MN=${AB}\\cdot\\frac{${p}}{${p + q}}$.`,
            `В подобных треугольниках стороны относятся как $k$: $MN=${AB}\\cdot\\frac{${p}}{${p + q}}$.`,
            `In similar triangles corresponding sides are in ratio $k$: $MN=${AB}\\cdot\\frac{${p}}{${p + q}}$.`,
          ),
        ],
        `Rational(${AB * p},${p + q})`,
      );
    },
    medium: (r) => {
      const p = r.int(1, 3);
      let q = r.int(1, 4);
      while (gcd(p, q) > 1) q++;
      const S = (p + q) ** 2 * r.int(1, 5);
      const v = (S * p * p) / (p + q) ** 2;
      return num(
        T(
          `$SABC$ piramidada asosga parallel tekislik $SA$ qirrani $A_1$ nuqtada kesadi, $SA_1:A_1A=${p}:${q}$. Asos yuzi $${S}$ bo'lsa, kesim yuzini toping.`,
          `Плоскость, параллельная основанию пирамиды $SABC$, пересекает ребро $SA$ в точке $A_1$, $SA_1:A_1A=${p}:${q}$. Найдите площадь сечения, если площадь основания $${S}$.`,
          `A plane parallel to the base of pyramid $SABC$ meets edge $SA$ at $A_1$ with $SA_1:A_1A=${p}:${q}$. The base area is $${S}$. Find the area of the section.`,
        ),
        v,
        [
          T(
            `Kesim asosga o'xshash, $k=\\frac{SA_1}{SA}=\\frac{${p}}{${p + q}}$.`,
            `Сечение подобно основанию, $k=\\frac{SA_1}{SA}=\\frac{${p}}{${p + q}}$.`,
            `The section is similar to the base with $k=\\frac{SA_1}{SA}=\\frac{${p}}{${p + q}}$.`,
          ),
          T(
            `$S_1=k^2S=\\frac{${p * p}}{${(p + q) ** 2}}\\cdot${S}=${v}$`,
            `$S_1=k^2S=\\frac{${p * p}}{${(p + q) ** 2}}\\cdot${S}=${v}$`,
            `$S_1=k^2S=\\frac{${p * p}}{${(p + q) ** 2}}\\cdot${S}=${v}$`,
          ),
        ],
        [
          T(
            `Parallel kesim yuzi $${S}$ bo'lgan asosga o'xshash.`,
            `Параллельное сечение подобно основанию площади $${S}$.`,
            `A parallel section is similar to the base of area $${S}$.`,
          ),
          T(
            `O'xshashlik koeffitsiyenti $k=\\frac{${p}}{${p}+${q}}$.`,
            `Коэффициент подобия $k=\\frac{${p}}{${p}+${q}}$.`,
            `The similarity ratio is $k=\\frac{${p}}{${p}+${q}}$.`,
          ),
          T(
            `Yuzlar nisbati $k^2=\\frac{${p * p}}{${(p + q) ** 2}}$.`,
            `Площади относятся как $k^2=\\frac{${p * p}}{${(p + q) ** 2}}$.`,
            `Areas are in the ratio $k^2=\\frac{${p * p}}{${(p + q) ** 2}}$.`,
          ),
        ],
        `${S}*Rational(${p},${p + q})**2`,
      );
    },
    hard: (r) => {
      const p = r.int(1, 4);
      let q = r.int(1, 4);
      while (gcd(p, q) > 1) q++;
      const n = p + q;
      const AB = n * r.int(1, 5);
      let CD = n * r.int(1, 5);
      if (CD === AB) CD += n;
      const s1 = (CD * p) / n;
      const s2 = (AB * q) / n;
      const P = 2 * (s1 + s2);
      return num(
        T(
          `$ABCD$ tetraedrda $AB=${AB}$, $CD=${CD}$. $AC$ qirradagi $M$ nuqta orqali ($AM:MC=${p}:${q}$) $AB$ va $CD$ ga parallel tekislik o'tkazilgan. Kesim perimetrini toping.`,
          `В тетраэдре $ABCD$ $AB=${AB}$, $CD=${CD}$. Через точку $M$ ребра $AC$ ($AM:MC=${p}:${q}$) проведена плоскость, параллельная $AB$ и $CD$. Найдите периметр сечения.`,
          `In tetrahedron $ABCD$, $AB=${AB}$ and $CD=${CD}$. Through the point $M$ on $AC$ with $AM:MC=${p}:${q}$, a plane parallel to $AB$ and $CD$ is drawn. Find the perimeter of the section.`,
        ),
        P,
        [
          T(
            `Kesim — parallelogramm: tomonlari $CD$ ga va $AB$ ga parallel. $\\triangle ACD$ da: $\\frac{AM}{AC}=\\frac{${p}}{${n}}$, tomon $${CD}\\cdot\\frac{${p}}{${n}}=${s1}$.`,
            `Сечение — параллелограмм со сторонами, параллельными $CD$ и $AB$. В $\\triangle ACD$: $\\frac{AM}{AC}=\\frac{${p}}{${n}}$, сторона $${CD}\\cdot\\frac{${p}}{${n}}=${s1}$.`,
            `The section is a parallelogram with sides parallel to $CD$ and $AB$. In $\\triangle ACD$: $\\frac{AM}{AC}=\\frac{${p}}{${n}}$, so one side is $${CD}\\cdot\\frac{${p}}{${n}}=${s1}$.`,
          ),
          T(
            `$\\triangle CAB$ da: $\\frac{CM}{CA}=\\frac{${q}}{${n}}$, tomon $${AB}\\cdot\\frac{${q}}{${n}}=${s2}$. Perimetr $2(${s1}+${s2})=${P}$.`,
            `В $\\triangle CAB$: $\\frac{CM}{CA}=\\frac{${q}}{${n}}$, сторона $${AB}\\cdot\\frac{${q}}{${n}}=${s2}$. Периметр $2(${s1}+${s2})=${P}$.`,
            `In $\\triangle CAB$: $\\frac{CM}{CA}=\\frac{${q}}{${n}}$, so the other side is $${AB}\\cdot\\frac{${q}}{${n}}=${s2}$. Perimeter $2(${s1}+${s2})=${P}$.`,
          ),
        ],
        [
          T(
            `Tekislik $AB$ ga parallel bo'lsa, $ABC$ yoqni $AB$ ga parallel chiziq bo'yicha kesadi; $CD$ ga parallel bo'lgani uchun $ACD$ yoqni $CD$ ga parallel chiziq bo'yicha.`,
            `Плоскость, параллельная $AB$, пересекает грань $ABC$ по прямой, параллельной $AB$, а грань $ACD$ — по прямой, параллельной $CD$.`,
            `A plane parallel to $AB$ cuts face $ABC$ along a line parallel to $AB$, and face $ACD$ along a line parallel to $CD$.`,
          ),
          T(
            `Kesim — parallelogramm; $CD=${CD}$ ga parallel tomon uchun $\\frac{AM}{AC}=\\frac{${p}}{${n}}$, $AB=${AB}$ ga parallel tomon uchun $\\frac{CM}{CA}=\\frac{${q}}{${n}}$.`,
            `Сечение — параллелограмм; для стороны, параллельной $CD=${CD}$, берите $\\frac{AM}{AC}=\\frac{${p}}{${n}}$, для параллельной $AB=${AB}$ — $\\frac{CM}{CA}=\\frac{${q}}{${n}}$.`,
            `The section is a parallelogram; for the side parallel to $CD=${CD}$ use $\\frac{AM}{AC}=\\frac{${p}}{${n}}$, for the side parallel to $AB=${AB}$ use $\\frac{CM}{CA}=\\frac{${q}}{${n}}$.`,
          ),
          T(
            `Tomonlar $${s1}$ va $${s2}$; perimetr — ularning yig'indisining ikki hissasi.`,
            `Стороны $${s1}$ и $${s2}$; периметр — удвоенная их сумма.`,
            `The sides are $${s1}$ and $${s2}$; the perimeter is twice their sum.`,
          ),
        ],
        `2*(Rational(${CD * p},${n})+Rational(${AB * q},${n}))`,
      );
    },
  },
};

/* =====================================================================
 * Perpendicularity in space
 * ===================================================================== */
const isSq = (v: number) => Number.isInteger(Math.sqrt(v));
const SQ_PAIRS: [number, number, number][] = [];
for (let a = 1; a <= 20; a++)
  for (let h = 1; h <= 24; h++)
    if (isSq(h * h + 2 * a * a)) SQ_PAIRS.push([a, h, Math.sqrt(h * h + 2 * a * a)]);
const LEGS: [number, number, number][] = [];
for (let x = 1; x <= 40; x++)
  for (let y = 1; y <= 40; y++)
    if (isSq(x * x + y * y)) LEGS.push([x, y, Math.sqrt(x * x + y * y)]);
const CHAIN: [number, number, number, number, number][] = []; // c, m, b, h, d
for (const [c, m, b] of LEGS)
  if (b <= 40) for (const [h, m2, d] of LEGS) if (m2 === m && d <= 45) CHAIN.push([c, m, b, h, d]);

const spacePerpendicular: SkillDef = {
  id: 'g10-space-perpendicular',
  title: T(
    'Fazoda perpendikulyarlik',
    'Перпендикулярность в пространстве',
    'Perpendicularity in space',
  ),
  theory: T(
    `To'g'ri chiziq tekislikdagi ikki kesishuvchi to'g'ri chiziqqa perpendikulyar bo'lsa, u tekislikka perpendikulyar (alomat). Nuqtadan tekislikka tushirilgan perpendikulyar $AH$ — eng qisqa masofa; $AB$ og'ma, $HB$ — og'maning proyeksiyasi: $AB^2=AH^2+HB^2$. Uch perpendikulyar haqidagi teorema: tekislikdagi to'g'ri chiziq og'maning proyeksiyasiga perpendikulyar bo'lsa, og'maning o'ziga ham perpendikulyar (va aksincha). Bu nuqtadan to'g'ri chiziqqacha masofani topishda ishlatiladi. Kubda: qirra $a$, yoq diagonali $a\\sqrt2$, kub diagonali $a\\sqrt3$. Misol: $SA\\perp(ABCD)$, $ABCD$ — tomoni $a$ bo'lgan kvadrat; $AC=a\\sqrt2$ va $SC=\\sqrt{SA^2+2a^2}$. $S$ dan $BC$ gacha masofa: $AB\\perp BC$, demak (uch perpendikulyar) $SB\\perp BC$, masofa $SB=\\sqrt{SA^2+a^2}$. Tipik xato: nuqtadan to'g'ri chiziqqacha masofa sifatida perpendikulyar bo'lmagan kesmani olish.`,
    `Если прямая перпендикулярна двум пересекающимся прямым плоскости, то она перпендикулярна плоскости (признак). Перпендикуляр $AH$, опущенный из точки на плоскость, — кратчайшее расстояние; $AB$ — наклонная, $HB$ — её проекция: $AB^2=AH^2+HB^2$. Теорема о трёх перпендикулярах: прямая плоскости, перпендикулярная проекции наклонной, перпендикулярна и самой наклонной (и обратно). Её используют для нахождения расстояния от точки до прямой. В кубе с ребром $a$: диагональ грани $a\\sqrt2$, диагональ куба $a\\sqrt3$. Пример: $SA\\perp(ABCD)$, $ABCD$ — квадрат со стороной $a$; $AC=a\\sqrt2$ и $SC=\\sqrt{SA^2+2a^2}$. Расстояние от $S$ до $BC$: $AB\\perp BC$, значит (по теореме о трёх перпендикулярах) $SB\\perp BC$, расстояние равно $SB=\\sqrt{SA^2+a^2}$. Типичная ошибка: принимать за расстояние до прямой отрезок, не перпендикулярный ей.`,
    `If a line is perpendicular to two intersecting lines of a plane, it is perpendicular to the plane (the test). The perpendicular $AH$ from a point to a plane is the shortest distance; $AB$ is an oblique segment and $HB$ its projection: $AB^2=AH^2+HB^2$. Three perpendiculars theorem: a line in the plane that is perpendicular to the projection of an oblique is perpendicular to the oblique itself (and conversely). It is used to find the distance from a point to a line. In a cube with edge $a$: face diagonal $a\\sqrt2$, space diagonal $a\\sqrt3$. Example: $SA\\perp(ABCD)$, $ABCD$ a square of side $a$; then $AC=a\\sqrt2$ and $SC=\\sqrt{SA^2+2a^2}$. Distance from $S$ to $BC$: $AB\\perp BC$, so by the three perpendiculars theorem $SB\\perp BC$ and the distance is $SB=\\sqrt{SA^2+a^2}$. Typical mistake: taking a segment that is not perpendicular to the line as the distance.`,
  ),
  templates: {
    easy: (r) => {
      const [h, x, l] = r.pick(LEGS.filter(([a, , c]) => c <= 30 && a <= 25));
      const askProj = r.int(0, 1) === 0;
      if (askProj)
        return num(
          T(
            `$A$ nuqtadan tekislikka $AH=${h}$ perpendikulyar va $AB=${l}$ og'ma o'tkazilgan. Og'maning proyeksiyasi $HB$ ni toping.`,
            `Из точки $A$ к плоскости проведены перпендикуляр $AH=${h}$ и наклонная $AB=${l}$. Найдите проекцию наклонной $HB$.`,
            `From point $A$, the perpendicular $AH=${h}$ and the oblique $AB=${l}$ are drawn to a plane. Find the projection $HB$.`,
          ),
          x,
          [
            T(
              `$AH\\perp HB$, $\\triangle AHB$ to'g'ri burchakli: $HB^2=AB^2-AH^2=${l * l}-${h * h}=${x * x}$.`,
              `$AH\\perp HB$, $\\triangle AHB$ прямоугольный: $HB^2=AB^2-AH^2=${l * l}-${h * h}=${x * x}$.`,
              `$AH\\perp HB$, so $\\triangle AHB$ is right-angled: $HB^2=AB^2-AH^2=${l * l}-${h * h}=${x * x}$.`,
            ),
            T(`$HB=${x}$`, `$HB=${x}$`, `$HB=${x}$`),
          ],
          [
            T(
              `Perpendikulyar $AH=${h}$ tekislikdagi har qanday to'g'ri chiziqqa, jumladan $HB$ ga perpendikulyar.`,
              `Перпендикуляр $AH=${h}$ перпендикулярен любой прямой плоскости, в том числе $HB$.`,
              `The perpendicular $AH=${h}$ is perpendicular to every line in the plane, including $HB$.`,
            ),
            T(
              `$AHB$ to'g'ri burchakli uchburchak, gipotenuza — og'ma $AB=${l}$.`,
              `$AHB$ — прямоугольный треугольник, гипотенуза — наклонная $AB=${l}$.`,
              `$AHB$ is a right triangle with the oblique $AB=${l}$ as hypotenuse.`,
            ),
            S(`$HB^2=${l}^2-${h}^2=${l * l - h * h}$`),
          ],
          `sqrt(${l * l}-${h * h})`,
        );
      return num(
        T(
          `$A$ nuqtadan tekislikka $AH$ perpendikulyar va $AB=${l}$ og'ma o'tkazilgan, og'ma proyeksiyasi $HB=${x}$. $A$ nuqtadan tekislikkacha masofani toping.`,
          `Из точки $A$ к плоскости проведены перпендикуляр $AH$ и наклонная $AB=${l}$, проекция наклонной $HB=${x}$. Найдите расстояние от $A$ до плоскости.`,
          `From point $A$, the perpendicular $AH$ and the oblique $AB=${l}$ are drawn to a plane; the projection is $HB=${x}$. Find the distance from $A$ to the plane.`,
        ),
        h,
        [
          T(
            `Masofa — perpendikulyar uzunligi: $AH^2=AB^2-HB^2=${l * l}-${x * x}=${h * h}$.`,
            `Расстояние — длина перпендикуляра: $AH^2=AB^2-HB^2=${l * l}-${x * x}=${h * h}$.`,
            `The distance is the length of the perpendicular: $AH^2=AB^2-HB^2=${l * l}-${x * x}=${h * h}$.`,
          ),
          T(`$AH=${h}$`, `$AH=${h}$`, `$AH=${h}$`),
        ],
        [
          T(
            `Nuqtadan tekislikkacha masofa — perpendikulyar $AH$ uzunligi, og'ma esa $AB=${l}$.`,
            `Расстояние от точки до плоскости — длина перпендикуляра $AH$, а наклонная $AB=${l}$.`,
            `The distance from a point to a plane is the length of the perpendicular $AH$; the oblique is $AB=${l}$.`,
          ),
          T(
            `$\\triangle AHB$ da $\\angle H=90^\\circ$, katet $HB=${x}$.`,
            `В $\\triangle AHB$ угол $H$ прямой, катет $HB=${x}$.`,
            `In $\\triangle AHB$, $\\angle H=90^\\circ$ and the leg is $HB=${x}$.`,
          ),
          T(
            `$AH=\\sqrt{${l}^2-${x}^2}$.`,
            `$AH=\\sqrt{${l}^2-${x}^2}$.`,
            `$AH=\\sqrt{${l}^2-${x}^2}$.`,
          ),
        ],
        `sqrt(${l * l}-${x * x})`,
      );
    },
    medium: (r) => {
      const [a, h, d] = r.pick(SQ_PAIRS);
      return num(
        T(
          `$ABCD$ — tomoni $${a}$ ga teng kvadrat, $SA\\perp(ABCD)$, $SA=${h}$. $SC$ ni toping.`,
          `$ABCD$ — квадрат со стороной $${a}$, $SA\\perp(ABCD)$, $SA=${h}$. Найдите $SC$.`,
          `$ABCD$ is a square with side $${a}$, $SA\\perp(ABCD)$ and $SA=${h}$. Find $SC$.`,
        ),
        d,
        [
          T(
            `$AC$ — kvadrat diagonali: $AC^2=${a}^2+${a}^2=${2 * a * a}$.`,
            `$AC$ — диагональ квадрата: $AC^2=${a}^2+${a}^2=${2 * a * a}$.`,
            `$AC$ is the diagonal of the square: $AC^2=${a}^2+${a}^2=${2 * a * a}$.`,
          ),
          T(
            `$SA\\perp AC$: $SC^2=SA^2+AC^2=${h * h}+${2 * a * a}=${d * d}$, $SC=${d}$.`,
            `$SA\\perp AC$: $SC^2=SA^2+AC^2=${h * h}+${2 * a * a}=${d * d}$, $SC=${d}$.`,
            `$SA\\perp AC$: $SC^2=SA^2+AC^2=${h * h}+${2 * a * a}=${d * d}$, so $SC=${d}$.`,
          ),
        ],
        [
          T(
            `$SA=${h}$ tekislikka perpendikulyar, demak $AC$ ga ham: $\\triangle SAC$ to'g'ri burchakli.`,
            `$SA=${h}$ перпендикулярна плоскости, значит и прямой $AC$: $\\triangle SAC$ прямоугольный.`,
            `$SA=${h}$ is perpendicular to the plane, hence to $AC$: $\\triangle SAC$ is right-angled.`,
          ),
          T(
            `Avval tomoni $${a}$ bo'lgan kvadrat diagonali: $AC^2=${a}^2+${a}^2$.`,
            `Сначала диагональ квадрата со стороной $${a}$: $AC^2=${a}^2+${a}^2$.`,
            `First the diagonal of the square with side $${a}$: $AC^2=${a}^2+${a}^2$.`,
          ),
          S(`$SC^2=SA^2+AC^2=${h * h}+${2 * a * a}$`),
        ],
        `sqrt(${h * h}+2*${a * a})`,
      );
    },
    hard: (r) => {
      const [c, m, b, h, d] = r.pick(CHAIN);
      return num(
        T(
          `$ABC$ uchburchakda $AB=AC=${b}$, $BC=${2 * c}$. $SA\\perp(ABC)$, $SA=${h}$. $S$ nuqtadan $BC$ to'g'ri chiziqqacha masofani toping.`,
          `В треугольнике $ABC$ $AB=AC=${b}$, $BC=${2 * c}$. $SA\\perp(ABC)$, $SA=${h}$. Найдите расстояние от точки $S$ до прямой $BC$.`,
          `In triangle $ABC$, $AB=AC=${b}$ and $BC=${2 * c}$. $SA\\perp(ABC)$ and $SA=${h}$. Find the distance from $S$ to the line $BC$.`,
        ),
        d,
        [
          T(
            `$AM$ — balandlik va mediana ($M$ — $BC$ o'rtasi): $AM=\\sqrt{${b}^2-${c}^2}=${m}$.`,
            `$AM$ — высота и медиана ($M$ — середина $BC$): $AM=\\sqrt{${b}^2-${c}^2}=${m}$.`,
            `$AM$ is the altitude and median ($M$ the midpoint of $BC$): $AM=\\sqrt{${b}^2-${c}^2}=${m}$.`,
          ),
          T(
            `$AM\\perp BC$ — proyeksiya; uch perpendikulyar teoremasiga ko'ra $SM\\perp BC$.`,
            `$AM\\perp BC$ — проекция; по теореме о трёх перпендикулярах $SM\\perp BC$.`,
            `$AM\\perp BC$ is the projection; by the three perpendiculars theorem $SM\\perp BC$.`,
          ),
          T(
            `$SM=\\sqrt{${h}^2+${m}^2}=${d}$`,
            `$SM=\\sqrt{${h}^2+${m}^2}=${d}$`,
            `$SM=\\sqrt{${h}^2+${m}^2}=${d}$`,
          ),
        ],
        [
          T(
            `Masofa — $S$ dan $BC$ ga tushirilgan perpendikulyar. $AB=AC=${b}$ bo'lgani uchun uning asosi qayerda?`,
            `Расстояние — перпендикуляр из $S$ на $BC$. Где его основание, если $AB=AC=${b}$?`,
            `The distance is the perpendicular from $S$ to $BC$. Where is its foot, given $AB=AC=${b}$?`,
          ),
          T(
            `Teng yonli uchburchakda $A$ dan balandlik $BC$ ning o'rtasi $M$ ga tushadi: $BM=${c}$, $AM=\\sqrt{${b}^2-${c}^2}$.`,
            `В равнобедренном треугольнике высота из $A$ падает в середину $M$ стороны $BC$: $BM=${c}$, $AM=\\sqrt{${b}^2-${c}^2}$.`,
            `In an isosceles triangle the altitude from $A$ hits the midpoint $M$ of $BC$: $BM=${c}$, $AM=\\sqrt{${b}^2-${c}^2}$.`,
          ),
          T(
            `Uch perpendikulyar teoremasi: $SM\\perp BC$; $AM=${m}$, so'ng $\\triangle SAM$ da Pifagor.`,
            `Теорема о трёх перпендикулярах: $SM\\perp BC$; $AM=${m}$, затем Пифагор в $\\triangle SAM$.`,
            `Three perpendiculars: $SM\\perp BC$; $AM=${m}$, then Pythagoras in $\\triangle SAM$.`,
          ),
        ],
        `sqrt(${h * h}+${b * b}-${c * c})`,
      );
    },
  },
};

export const grade10Skills: SkillDef[] = [
  trigFunctions,
  trigIdentities,
  trigEquations,
  powersRoots,
  exponential,
  logarithms,
  logEquations,
  spaceParallel,
  spacePerpendicular,
];
