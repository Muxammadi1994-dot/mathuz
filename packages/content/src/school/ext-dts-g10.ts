/**
 * DTS / Milliy sertifikat additions, grade 10: graphs and properties of trigonometric functions,
 * basic trigonometric inequalities, radical inequalities (and harder radical equations), the limit of
 * a function and continuity. Angles are handled exactly as integer multiples of π/72.
 */
import type { SkillDef } from '../gen/types';
import type { Rng } from '../gen/rng';
import { frac, fracPlain, gcd, poly, pN, sN, cv } from '../gen/text';
import { mc, num, opt, T } from './kit';

/* ---------- small local helpers ---------- */
const S = (s: string) => T(s, s, s);
const lin = (a: number, b: number, v = 'x') => poly([a, v], [b, '']);
const ints = (lo: number, hi: number) =>
  Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).join(',');
const U = 72; // π = 72 units
/** n·π/72 in LaTeX */
function piT(n: number): string {
  if (n === 0) return '0';
  const g = gcd(Math.abs(n), U);
  const p = n / g;
  const q = U / g;
  const ap = Math.abs(p);
  const top = ap === 1 ? '\\pi' : `${ap}\\pi`;
  return `${p < 0 ? '-' : ''}${q === 1 ? top : `\\frac{${top}}{${q}}`}`;
}
/** n·π/72 in SymPy (no "/" so it can be a target) */
function piPy(n: number): string {
  if (n === 0) return '0';
  const g = gcd(Math.abs(n), U);
  const p = n / g;
  const q = U / g;
  return q === 1 ? `${p}*pi` : `Rational(${p},${q})*pi`;
}
/** period term: 2\pi n, \pi n, \frac{2\pi n}{3} */
function perT(per: number): string {
  const g = gcd(per, U);
  const p = per / g;
  const q = U / g;
  const top = p === 1 ? '\\pi n' : `${p}\\pi n`;
  return q === 1 ? top : `\\frac{${top}}{${q}}`;
}
const withPer = (a: number, per: number) => (a === 0 ? perT(per) : `${piT(a)}+${perT(per)}`);
/** interval with period as a localized option */
function ivOpt(L: number, R: number, cl: boolean, cr: boolean, per: number) {
  const body = (sep: string) =>
    `$\\left${cl ? '[' : '('}${withPer(L, per)}${sep}\\ ${withPer(R, per)}\\right${cr ? ']' : ')'}$`;
  return opt(body(';'), body(';'), body(','));
}
/** interval text without period, localized pieces */
const ivTex = (L: string, R: string, cl: boolean, cr: boolean, sep: string) =>
  `${cl ? '[' : '('}${L}${sep} ${R}${cr ? ']' : ')'}`;
/** \frac{n}{d} followed by its reduced form when that differs */
const fr = (n: number, d: number) => {
  const red = frac(n, d);
  return red === `\\frac{${n}}{${d}}` ? red : `\\frac{${n}}{${d}}=${red}`;
};
/** (x - p), or x when p = 0 */
const px = (p: number) => (p === 0 ? 'x' : `(${lin(1, -p)})`);
const approx = (n: number) => (Math.round(n * 100) / 100).toFixed(2);

interface TrigVal {
  tex: string;
  half: string;
  py: string;
  v: number;
  asin: number;
  acos: number;
}
const SINCOS: TrigVal[] = [
  { tex: '\\frac12', half: '\\frac14', py: 'Rational(1,2)', v: 0.5, asin: 12, acos: 24 },
  {
    tex: '\\frac{\\sqrt2}{2}',
    half: '\\frac{\\sqrt2}{4}',
    py: 'sqrt(2)/2',
    v: Math.SQRT1_2,
    asin: 18,
    acos: 18,
  },
  {
    tex: '\\frac{\\sqrt3}{2}',
    half: '\\frac{\\sqrt3}{4}',
    py: 'sqrt(3)/2',
    v: Math.sqrt(3) / 2,
    asin: 24,
    acos: 12,
  },
  { tex: '-\\frac12', half: '-\\frac14', py: '-Rational(1,2)', v: -0.5, asin: -12, acos: 48 },
  {
    tex: '-\\frac{\\sqrt2}{2}',
    half: '-\\frac{\\sqrt2}{4}',
    py: '-sqrt(2)/2',
    v: -Math.SQRT1_2,
    asin: -18,
    acos: 54,
  },
  {
    tex: '-\\frac{\\sqrt3}{2}',
    half: '-\\frac{\\sqrt3}{4}',
    py: '-sqrt(3)/2',
    v: -Math.sqrt(3) / 2,
    asin: -24,
    acos: 60,
  },
  { tex: '0', half: '0', py: '0', v: 0, asin: 0, acos: 36 },
];
interface TanVal {
  tex: string;
  py: string;
  v: number;
  atan: number;
}
const TANS: TanVal[] = [
  { tex: '1', py: '1', v: 1, atan: 18 },
  { tex: '\\sqrt3', py: 'sqrt(3)', v: Math.sqrt(3), atan: 24 },
  { tex: '\\frac{\\sqrt3}{3}', py: 'sqrt(3)/3', v: Math.sqrt(3) / 3, atan: 12 },
  { tex: '-1', py: '-1', v: -1, atan: -18 },
  { tex: '-\\sqrt3', py: '-sqrt(3)', v: -Math.sqrt(3), atan: -24 },
  { tex: '-\\frac{\\sqrt3}{3}', py: '-sqrt(3)/3', v: -Math.sqrt(3) / 3, atan: -12 },
  { tex: '0', py: '0', v: 0, atan: 0 },
];
type Rel = '>' | '\\ge' | '<' | '\\le';
const RELS: Rel[] = ['>', '\\ge', '<', '\\le'];
const isGt = (r: Rel) => r === '>' || r === '\\ge';
const isClosed = (r: Rel) => r === '\\ge' || r === '\\le';
const FLIP: Record<Rel, Rel> = { '>': '<', '\\ge': '\\le', '<': '>', '\\le': '\\ge' };
/** function name in LaTeX (\tan becomes tg in uz/ru via the language pass) */
const FN = { sin: '\\sin', cos: '\\cos', tan: '\\tan' } as const;
type Fn = keyof typeof FN;

/** Base solution interval (in units, without the period) of f(t) rel a. */
function baseInterval(f: Fn, rel: Rel, a: { asin?: number; acos?: number; atan?: number }) {
  if (f === 'sin') {
    const al = a.asin!;
    return isGt(rel) ? { L: al, R: U - al, per: 2 * U } : { L: -U - al, R: al, per: 2 * U };
  }
  if (f === 'cos') {
    const be = a.acos!;
    return isGt(rel) ? { L: -be, R: be, per: 2 * U } : { L: be, R: 2 * U - be, per: 2 * U };
  }
  const g = a.atan!;
  return isGt(rel) ? { L: g, R: U / 2, per: U } : { L: -U / 2, R: g, per: U };
}

/** MC for f(k x) rel a (k = 1, 2 or 3). */
function trigIneqMc(
  r: Rng,
  f: Fn,
  k: number,
  rel: Rel,
  stemExpr: string,
  rhsTex: string,
  reduce?: { uz: string; ru: string; en: string },
  fixed?: TrigVal | TanVal,
) {
  const val: TrigVal | TanVal = fixed ?? (f === 'tan' ? r.pick(TANS) : r.pick(SINCOS.slice(0, 6)));
  const a = val as TrigVal & TanVal;
  const { L, R, per } = baseInterval(f, rel, a);
  const cl = isClosed(rel);
  const clL = f === 'tan' ? (isGt(rel) ? cl : false) : cl;
  const clR = f === 'tan' ? (isGt(rel) ? false : cl) : cl;
  const xL = L / k;
  const xR = R / k;
  const xPer = per / k;
  const right = rhsTex || a.tex;
  const correct = ivOpt(xL, xR, clL, clR, xPer);
  const other = baseInterval(f, FLIP[rel], a);
  const dis: string[] = [
    ivOpt(other.L / k, other.R / k, clL, clR, xPer),
    ivOpt(xL, xR, clL, clR, f === 'tan' ? 2 * xPer : xPer / 2),
    ivOpt(xL, xR, !clL, f === 'tan' ? clR : !clR, xPer),
  ];
  if (f === 'sin')
    dis.push(
      ivOpt(-a.asin / k, a.asin / k, clL, clR, xPer),
      ivOpt(R / k, L / k + xPer, clL, clR, xPer),
    );
  else if (f === 'cos')
    dis.push(ivOpt(a.acos / k, (U - a.acos) / k, clL, clR, xPer), ivOpt(xR, xL, clL, clR, xPer));
  else
    dis.push(
      ivOpt(xL, (isGt(rel) ? U : -U) / k, clL, clR, xPer),
      ivOpt(L / k, R / k, true, true, xPer),
    );
  if (k !== 1) dis.push(ivOpt(L, R, clL, clR, per));
  const relPy = isGt(rel) ? '>' : '<';
  const F = (z: string) => `${f}(${k === 1 ? '' : `${k}*`}${z})`;
  const verify =
    f === 'tan'
      ? isGt(rel)
        ? `(lambda L,R: L if (${F('L')}-(${a.py})==0 and cos(${k}*R)==0 and ${F('(L+R)/2')} > ${a.py}) else 99)(${piPy(xL)},${piPy(xR)})`
        : `(lambda L,R: L if (cos(${k}*L)==0 and ${F('R')}-(${a.py})==0 and ${F('(L+R)/2')} < ${a.py}) else 99)(${piPy(xL)},${piPy(xR)})`
      : `(lambda L,R: L if (${F('L')}-(${a.py})==0 and ${F('R')}-(${a.py})==0 and ${F('(L+R)/2')} ${relPy} ${a.py}) else 99)(${piPy(xL)},${piPy(xR)})`;
  const t = k === 1 ? 'x' : `${k}x`;
  const arc = f === 'sin' ? '\\arcsin' : f === 'cos' ? '\\arccos' : '\\arctan';
  const arcVal = piT(f === 'sin' ? a.asin : f === 'cos' ? a.acos : a.atan);
  const baseIv = (sep: string) => ivTex(withPer(L, per), withPer(R, per), clL, clR, sep);
  const steps = [
    ...(reduce ? [T(reduce.uz, reduce.ru, reduce.en)] : []),
    T(
      `$${arc}\\left(${a.tex}\\right)=${arcVal}$. ${f === 'tan' ? `$\\tan$ ning davri $\\pi$, u har bir $\\left(-\\frac{\\pi}{2}+\\pi n;\\ \\frac{\\pi}{2}+\\pi n\\right)$ oraliqda o'sadi.` : `Birlik aylanada $${FN[f]} t=${a.tex}$ bo'lgan nuqtalarni belgilaymiz va tengsizlik bajariladigan yoyni olamiz.`}`,
      `$${arc}\\left(${a.tex}\\right)=${arcVal}$. ${f === 'tan' ? `Период $\\tan$ равен $\\pi$, на каждом промежутке $\\left(-\\frac{\\pi}{2}+\\pi n;\\ \\frac{\\pi}{2}+\\pi n\\right)$ функция возрастает.` : `Отмечаем на единичной окружности точки, где $${FN[f]} t=${a.tex}$, и берём дугу, на которой неравенство выполняется.`}`,
      `$${arc}\\left(${a.tex}\\right)=${arcVal}$. ${f === 'tan' ? `$\\tan$ has period $\\pi$ and increases on every interval $\\left(-\\frac{\\pi}{2}+\\pi n,\\ \\frac{\\pi}{2}+\\pi n\\right)$.` : `Mark the points of the unit circle where $${FN[f]} t=${a.tex}$ and take the arc where the inequality holds.`}`,
    ),
    T(
      `${k === 1 ? '' : `$t=${t}$: `}$${baseIv(';')}$, $n\\in\\mathbb{Z}$.`,
      `${k === 1 ? '' : `$t=${t}$: `}$${baseIv(';')}$, $n\\in\\mathbb{Z}$.`,
      `${k === 1 ? '' : `$t=${t}$: `}$${baseIv(',')}$, $n\\in\\mathbb{Z}$.`,
    ),
    ...(k === 1
      ? []
      : [
          T(
            `$${k}$ ga bo'lamiz (davr ham $${k}$ ga bo'linadi): $${ivTex(withPer(xL, xPer), withPer(xR, xPer), clL, clR, ';')}$.`,
            `Делим на $${k}$ (период тоже делится на $${k}$): $${ivTex(withPer(xL, xPer), withPer(xR, xPer), clL, clR, ';')}$.`,
            `Divide by $${k}$ (the period is divided too): $${ivTex(withPer(xL, xPer), withPer(xR, xPer), clL, clR, ',')}$.`,
          ),
        ]),
  ];
  const hints: [ReturnType<typeof T>, ReturnType<typeof T>, ReturnType<typeof T>] = [
    f === 'tan'
      ? T(
          `${reduce ? `${reduce.uz} ` : ''}Tangenslar o'qida $\\tan t=${a.tex}$ ni belgilang: $\\tan t ${rel} ${a.tex}$ bo'lgan qismni oling.`,
          `${reduce ? `${reduce.ru} ` : ''}Отметьте $\\tan t=${a.tex}$ на оси тангенсов и возьмите часть, где $\\tan t ${rel} ${a.tex}$.`,
          `${reduce ? `${reduce.en} ` : ''}Mark $\\tan t=${a.tex}$ on the tangent line and take the part where $\\tan t ${rel} ${a.tex}$.`,
        )
      : T(
          `${reduce ? `${reduce.uz} ` : ''}Birlik aylanada $${FN[f]} t=${a.tex}$ to'g'ri chizig'ini chizing va $${FN[f]} t ${rel} ${a.tex}$ bo'lgan yoyni oling.`,
          `${reduce ? `${reduce.ru} ` : ''}Проведите на единичной окружности прямую $${FN[f]} t=${a.tex}$ и возьмите дугу, где $${FN[f]} t ${rel} ${a.tex}$.`,
          `${reduce ? `${reduce.en} ` : ''}Draw the line $${FN[f]} t=${a.tex}$ on the unit circle and take the arc where $${FN[f]} t ${rel} ${a.tex}$.`,
        ),
    T(
      `$${arc}\\left(${a.tex}\\right)=${arcVal}$. Yoyni soat strelkasiga qarshi yo'nalishda yozing: chap uch o'ng uchdan kichik bo'lsin.`,
      `$${arc}\\left(${a.tex}\\right)=${arcVal}$. Записывайте дугу против часовой стрелки: левый конец меньше правого.`,
      `$${arc}\\left(${a.tex}\\right)=${arcVal}$. Write the arc counter-clockwise: the left end must be smaller than the right one.`,
    ),
    k === 1
      ? T(
          `Davrni unutmang: ${f === 'tan' ? '$\\pi n$' : '$2\\pi n$'}; chegaralar ${cl ? 'kiradi' : 'kirmaydi'}.`,
          `Не забудьте период: ${f === 'tan' ? '$\\pi n$' : '$2\\pi n$'}; концы ${cl ? 'входят' : 'не входят'}.`,
          `Do not forget the period ${f === 'tan' ? '$\\pi n$' : '$2\\pi n$'}; the ends are ${cl ? 'included' : 'excluded'}.`,
        )
      : T(
          `Avval $t=${t}$ uchun yeching, so'ng hammasini (davrni ham) $${k}$ ga bo'ling.`,
          `Сначала решите для $t=${t}$, затем разделите всё (и период) на $${k}$.`,
          `Solve for $t=${t}$ first, then divide everything (the period too) by $${k}$.`,
        ),
  ];
  return mc(
    T(
      `Tengsizlikni yeching: $${stemExpr} ${rel} ${right}$.`,
      `Решите неравенство $${stemExpr} ${rel} ${right}$.`,
      `Solve $${stemExpr} ${rel} ${right}$.`,
    ),
    correct,
    dis,
    steps,
    hints,
    verify,
    piPy(xL),
  );
}

/* =====================================================================
 * Graphs and properties of trigonometric functions
 * ===================================================================== */
const trigGraphs: SkillDef = {
  id: 'g10-trig-graphs',
  title: T(
    'Trigonometrik funksiyalar grafiklari va xossalari',
    'Графики и свойства тригонометрических функций',
    'Graphs and properties of trigonometric functions',
  ),
  theory: T(
    `$y=\\sin x$ va $y=\\cos x$ grafiklari — sinusoidalar. Ikkalasi ham butun son o'qida aniqlangan, qiymatlar sohasi $[-1;1]$, eng kichik musbat davri $2\\pi$. $\\sin x$ — toq funksiya (grafik koordinatalar boshiga nisbatan simmetrik), nollari $x=\\pi n$; u $\\left[-\\frac{\\pi}{2}+2\\pi n;\\ \\frac{\\pi}{2}+2\\pi n\\right]$ da o'sadi, $\\left[\\frac{\\pi}{2}+2\\pi n;\\ \\frac{3\\pi}{2}+2\\pi n\\right]$ da kamayadi, eng katta qiymati $1$ ($x=\\frac{\\pi}{2}+2\\pi n$ da). $\\cos x$ — juft funksiya (grafik $Oy$ ga nisbatan simmetrik), nollari $x=\\frac{\\pi}{2}+\\pi n$; u $[2\\pi n;\\ \\pi+2\\pi n]$ da kamayadi, $[-\\pi+2\\pi n;\\ 2\\pi n]$ da o'sadi; $\\cos x=\\sin\\left(x+\\frac{\\pi}{2}\\right)$, ya'ni kosinusoida — chapga $\\frac{\\pi}{2}$ ga surilgan sinusoida. $y=\\tan x$: aniqlanish sohasi $x\\ne\\frac{\\pi}{2}+\\pi n$, qiymatlar sohasi — barcha sonlar, davri $\\pi$, toq, har bir $\\left(-\\frac{\\pi}{2}+\\pi n;\\ \\frac{\\pi}{2}+\\pi n\\right)$ oraliqda o'sadi; $x=\\frac{\\pi}{2}+\\pi n$ — vertikal asimptotalar. $y=\\cot x$: $x\\ne\\pi n$, davri $\\pi$, har bir $(\\pi n;\\ \\pi+\\pi n)$ da kamayadi. Almashtirishlar: $y=A\\sin(kx+b)+c$ uchun amplituda $|A|$, qiymatlar sohasi $[c-|A|;\\ c+|A|]$, davri $T=\\frac{2\\pi}{|k|}$ ($\\tan(kx+b)$ uchun $\\frac{\\pi}{|k|}$); grafik $y=\\sin x$ dan $Ox$ bo'ylab $|k|$ marta siqish, $-\\frac bk$ ga surish, $Oy$ bo'ylab $|A|$ marta cho'zish va $c$ ga ko'tarish orqali olinadi. Misol: $y=3\\sin\\left(2x-\\frac{\\pi}{3}\\right)+1$ ning davri $\\pi$, qiymatlar sohasi $[-2;4]$. Yig'indining davri qo'shiluvchilar davrlarining eng kichik umumiy karralisi: $\\sin2x+\\cos3x$ uchun $\\pi$ va $\\frac{2\\pi}{3}$ dan $T=2\\pi$. Qiymatlarni taqqoslash monotonlikka asoslanadi: $\\left[0;\\frac{\\pi}{2}\\right]$ da $\\sin$ o'sadi, shuning uchun $\\sin1<\\sin1{,}5$; $\\sin2=\\sin(\\pi-2)\\approx\\sin1{,}14$. Tipik xatolar: $\\sin kx$ davrini $2\\pi k$ deb olish; $\\tan$ davrini $2\\pi$ deb hisoblash; $A<0$ da qiymatlar sohasini $[c+A;\\ c-A]$ o'rniga noto'g'ri yozish; davrga $b$ ta'sir qiladi deb o'ylash.`,
    `Графики $y=\\sin x$ и $y=\\cos x$ — синусоиды. Обе функции определены на всей прямой, множество значений $[-1;1]$, наименьший положительный период $2\\pi$. $\\sin x$ — нечётная функция (график симметричен относительно начала координат), нули $x=\\pi n$; она возрастает на $\\left[-\\frac{\\pi}{2}+2\\pi n;\\ \\frac{\\pi}{2}+2\\pi n\\right]$, убывает на $\\left[\\frac{\\pi}{2}+2\\pi n;\\ \\frac{3\\pi}{2}+2\\pi n\\right]$, наибольшее значение $1$ (при $x=\\frac{\\pi}{2}+2\\pi n$). $\\cos x$ — чётная функция (график симметричен относительно $Oy$), нули $x=\\frac{\\pi}{2}+\\pi n$; убывает на $[2\\pi n;\\ \\pi+2\\pi n]$, возрастает на $[-\\pi+2\\pi n;\\ 2\\pi n]$; $\\cos x=\\sin\\left(x+\\frac{\\pi}{2}\\right)$, т.е. косинусоида — синусоида, сдвинутая влево на $\\frac{\\pi}{2}$. $y=\\tan x$: область определения $x\\ne\\frac{\\pi}{2}+\\pi n$, множество значений — все числа, период $\\pi$, нечётная, возрастает на каждом $\\left(-\\frac{\\pi}{2}+\\pi n;\\ \\frac{\\pi}{2}+\\pi n\\right)$; прямые $x=\\frac{\\pi}{2}+\\pi n$ — вертикальные асимптоты. $y=\\cot x$: $x\\ne\\pi n$, период $\\pi$, убывает на каждом $(\\pi n;\\ \\pi+\\pi n)$. Преобразования: для $y=A\\sin(kx+b)+c$ амплитуда $|A|$, множество значений $[c-|A|;\\ c+|A|]$, период $T=\\frac{2\\pi}{|k|}$ (для $\\tan(kx+b)$ — $\\frac{\\pi}{|k|}$); график получают из $y=\\sin x$ сжатием к $Oy$ в $|k|$ раз, сдвигом на $-\\frac bk$ вдоль $Ox$, растяжением в $|A|$ раз вдоль $Oy$ и подъёмом на $c$. Пример: у $y=3\\sin\\left(2x-\\frac{\\pi}{3}\\right)+1$ период $\\pi$, множество значений $[-2;4]$. Период суммы — наименьшее общее кратное периодов слагаемых: для $\\sin2x+\\cos3x$ из $\\pi$ и $\\frac{2\\pi}{3}$ получаем $T=2\\pi$. Сравнение значений опирается на монотонность: на $\\left[0;\\frac{\\pi}{2}\\right]$ синус возрастает, поэтому $\\sin1<\\sin1{,}5$; $\\sin2=\\sin(\\pi-2)\\approx\\sin1{,}14$. Типичные ошибки: считать период $\\sin kx$ равным $2\\pi k$; считать период тангенса $2\\pi$; при $A<0$ неверно записывать множество значений; думать, что сдвиг $b$ меняет период.`,
    `The graphs of $y=\\sin x$ and $y=\\cos x$ are sine waves. Both are defined for all $x$, have range $[-1,1]$ and least positive period $2\\pi$. $\\sin x$ is odd (symmetric about the origin) with zeros $x=\\pi n$; it increases on $\\left[-\\frac{\\pi}{2}+2\\pi n,\\ \\frac{\\pi}{2}+2\\pi n\\right]$, decreases on $\\left[\\frac{\\pi}{2}+2\\pi n,\\ \\frac{3\\pi}{2}+2\\pi n\\right]$ and reaches its maximum $1$ at $x=\\frac{\\pi}{2}+2\\pi n$. $\\cos x$ is even (symmetric about the $y$-axis) with zeros $x=\\frac{\\pi}{2}+\\pi n$; it decreases on $[2\\pi n,\\ \\pi+2\\pi n]$ and increases on $[-\\pi+2\\pi n,\\ 2\\pi n]$; $\\cos x=\\sin\\left(x+\\frac{\\pi}{2}\\right)$, so the cosine curve is the sine curve moved left by $\\frac{\\pi}{2}$. $y=\\tan x$: domain $x\\ne\\frac{\\pi}{2}+\\pi n$, range all real numbers, period $\\pi$, odd, increasing on each $\\left(-\\frac{\\pi}{2}+\\pi n,\\ \\frac{\\pi}{2}+\\pi n\\right)$; the lines $x=\\frac{\\pi}{2}+\\pi n$ are vertical asymptotes. $y=\\cot x$: $x\\ne\\pi n$, period $\\pi$, decreasing on each $(\\pi n,\\ \\pi+\\pi n)$. Transformations: for $y=A\\sin(kx+b)+c$ the amplitude is $|A|$, the range is $[c-|A|,\\ c+|A|]$ and the period is $T=\\frac{2\\pi}{|k|}$ (for $\\tan(kx+b)$ it is $\\frac{\\pi}{|k|}$); the graph comes from $y=\\sin x$ by squeezing horizontally by $|k|$, shifting by $-\\frac bk$, stretching vertically by $|A|$ and lifting by $c$. Example: $y=3\\sin\\left(2x-\\frac{\\pi}{3}\\right)+1$ has period $\\pi$ and range $[-2,4]$. The period of a sum is the least common multiple of the periods: for $\\sin2x+\\cos3x$, from $\\pi$ and $\\frac{2\\pi}{3}$ we get $T=2\\pi$. Comparing values relies on monotonicity: $\\sin$ increases on $\\left[0,\\frac{\\pi}{2}\\right]$, so $\\sin1<\\sin1.5$; $\\sin2=\\sin(\\pi-2)\\approx\\sin1.14$. Typical mistakes: taking the period of $\\sin kx$ as $2\\pi k$; taking the period of $\\tan$ as $2\\pi$; writing the range wrongly when $A<0$; thinking the shift $b$ changes the period.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const f = r.pick<Fn>(['sin', 'cos', 'tan']);
        const k = r.pick([2, 3, 4, 6]);
        const A = r.pick([1, 2, 3, -2, -1, 5]);
        const b = r.pick([0, 12, 18, 24, -12, -18]);
        const arg = `${k}x${b === 0 ? '' : b > 0 ? `+${piT(b)}` : piT(b)}`;
        const fx = `${A === 1 ? '' : A === -1 ? '-' : A}${FN[f]}\\left(${arg}\\right)`;
        const base = f === 'tan' ? U : 2 * U;
        const Tn = base / k;
        const ptx = (n: number) => `$${piT(n)}$`;
        const argPy = `${k}*x${b === 0 ? '' : `+${piPy(b)}`}`;
        const F = (z: string) => `${f}(${argPy.replace('x', z)})`;
        return mc(
          T(
            `$y=${fx}$ funksiyaning eng kichik musbat davrini toping.`,
            `Найдите наименьший положительный период функции $y=${fx}$.`,
            `Find the least positive period of $y=${fx}$.`,
          ),
          ptx(Tn),
          [
            ptx(base * k),
            ptx(f === 'tan' ? (2 * U) / k : U / k),
            ptx(base),
            ptx((2 * base) / k),
            ptx(base / (2 * k)),
          ],
          [
            T(
              `$${FN[f]} t$ ning davri $${piT(base)}$; $t=${arg}$ da $x$ ning koeffitsiyenti $${k}$.`,
              `Период $${FN[f]} t$ равен $${piT(base)}$; в $t=${arg}$ коэффициент при $x$ равен $${k}$.`,
              `$${FN[f]} t$ has period $${piT(base)}$; in $t=${arg}$ the coefficient of $x$ is $${k}$.`,
            ),
            S(
              `$T=\\frac{${piT(base)}}{${k}}${`\\frac{${piT(base)}}{${k}}` === piT(Tn) ? '' : `=${piT(Tn)}`}$`,
            ),
            A === 1 && b === 0
              ? T(
                  "Grafik faqat gorizontal siqiladi — boshqa almashtirish yo'q.",
                  'График только сжимается по горизонтали — других преобразований нет.',
                  'The graph is only squeezed horizontally — there are no other changes.',
                )
              : T(
                  `${A === 1 ? '' : `$${A}$ ko'paytuvchi${b === 0 ? '' : ' va '}`}${b === 0 ? '' : `$${piT(b)}$ siljish`} davrga ta'sir qilmaydi.`,
                  `${A === 1 ? '' : `Множитель $${A}$${b === 0 ? '' : ' и '}`}${b === 0 ? '' : `${A === 1 ? 'Сдвиг' : 'сдвиг'} $${piT(b)}$`} на период не влия${A !== 1 && b !== 0 ? 'ют' : 'ет'}.`,
                  `${A === 1 ? '' : `The factor $${A}$${b === 0 ? '' : ' and '}`}${b === 0 ? '' : `${A === 1 ? 'The' : 'the'} shift $${piT(b)}$`} ${A !== 1 && b !== 0 ? 'do' : 'does'} not affect the period.`,
                ),
          ],
          [
            T(
              `$${FN[f]} x$ ning asosiy davrini eslang.`,
              `Вспомните основной период $${FN[f]} x$.`,
              `Recall the basic period of $${FN[f]} x$.`,
            ),
            T(
              "$x$ oldidagi koeffitsiyent grafikni gorizontal siqadi — davr shu songa bo'linadi.",
              'Коэффициент при $x$ сжимает график по горизонтали — период делится на него.',
              'The coefficient of $x$ squeezes the graph horizontally — the period is divided by it.',
            ),
            T(
              "Amplituda va siljish davrni o'zgartirmaydi.",
              'Амплитуда и сдвиг период не меняют.',
              'The amplitude and the shift do not change the period.',
            ),
          ],
          `(lambda T: T if simplify(${F('(x+T)')}-${F('x')})==0 and simplify(${F('(x+T/2)')}-${F('x')})!=0 else 0)(${piPy(Tn)})`,
          piPy(Tn),
        );
      }
      if (kind === 1) {
        const f = r.pick<Fn>(['sin', 'cos']);
        const A = r.nz(-6, 6);
        const k = r.int(1, 4);
        const c = r.int(-6, 6);
        const big = r.int(0, 1) === 1;
        const ans = big ? c + Math.abs(A) : c - Math.abs(A);
        const fx = `${A === 1 ? '' : A === -1 ? '-' : A}${FN[f]} ${k === 1 ? 'x' : `${k}x`}${c === 0 ? '' : sN(c)}`;
        return num(
          T(
            `$y=${fx}$ funksiyaning eng ${big ? 'katta' : 'kichik'} qiymatini toping.`,
            `Найдите ${big ? 'наибольшее' : 'наименьшее'} значение функции $y=${fx}$.`,
            `Find the ${big ? 'largest' : 'smallest'} value of $y=${fx}$.`,
          ),
          ans,
          [
            S(`$-1\\le ${FN[f]} ${k === 1 ? 'x' : `${k}x`}\\le 1$`),
            T(
              `$${A}$ ga ko'paytirsak: $${-Math.abs(A)}\\le ${A === 1 ? '' : A === -1 ? '-' : A}${FN[f]} ${k === 1 ? 'x' : `${k}x`}\\le ${Math.abs(A)}$${A < 0 ? " (manfiy songa ko'paytirishda chegaralar o'rin almashadi)" : ''}.`,
              `Умножая на $${A}$: $${-Math.abs(A)}\\le ${A === 1 ? '' : A === -1 ? '-' : A}${FN[f]} ${k === 1 ? 'x' : `${k}x`}\\le ${Math.abs(A)}$${A < 0 ? ' (при умножении на отрицательное число границы меняются местами)' : ''}.`,
              `Multiplying by $${A}$: $${-Math.abs(A)}\\le ${A === 1 ? '' : A === -1 ? '-' : A}${FN[f]} ${k === 1 ? 'x' : `${k}x`}\\le ${Math.abs(A)}$${A < 0 ? ' (multiplying by a negative number swaps the bounds)' : ''}.`,
            ),
            T(
              `$${c}$ ni qo'shib: $${c - Math.abs(A)}\\le y\\le ${c + Math.abs(A)}$. Javob: $${ans}$.`,
              `Прибавляя $${c}$: $${c - Math.abs(A)}\\le y\\le ${c + Math.abs(A)}$. Ответ: $${ans}$.`,
              `Adding $${c}$: $${c - Math.abs(A)}\\le y\\le ${c + Math.abs(A)}$. Answer: $${ans}$.`,
            ),
          ],
          [
            T(
              `$${FN[f]}$ qiymatlari qaysi oraliqda yotadi?`,
              `В каких пределах лежат значения $${FN[f]}$?`,
              `Between which bounds does $${FN[f]}$ lie?`,
            ),
            T(
              "Tengsizlikni amplitudaga ko'paytiring (ishorasiga e'tibor bering), so'ng ozod hadni qo'shing.",
              'Умножьте неравенство на амплитуду (следите за знаком), затем прибавьте свободный член.',
              'Multiply the bounds by the amplitude (mind its sign), then add the constant.',
            ),
            T(
              "$x$ oldidagi koeffitsiyent qiymatlar sohasiga ta'sir qilmaydi.",
              'Коэффициент при $x$ на множество значений не влияет.',
              'The coefficient of $x$ does not change the range.',
            ),
          ],
          `${big ? 'Max' : 'Min'}(*[${A}*${f}(t)${sN(c)} for t in [0,pi/2,pi,3*pi/2]])`,
        );
      }
      const f = r.pick<Fn>(['sin', 'cos']);
      const inc = r.int(0, 1) === 1;
      const shift = r.pick([0, 0, 2 * U, -2 * U]);
      const I: [number, number][] = [
        [-U / 2, U / 2],
        [U / 2, (3 * U) / 2],
        [0, U],
        [-U, 0],
      ];
      const goodIdx = f === 'sin' ? (inc ? 0 : 1) : inc ? 3 : 2;
      const ivs = I.map(([l, rr]) => [l + shift, rr + shift] as [number, number]);
      const o = ([l, rr]: [number, number]) =>
        opt(
          `$[${piT(l)};\\ ${piT(rr)}]$`,
          `$[${piT(l)};\\ ${piT(rr)}]$`,
          `$[${piT(l)},\\ ${piT(rr)}]$`,
        );
      const [gl, gr] = ivs[goodIdx]!;
      const d = f === 'sin' ? 'cos' : '-sin';
      return mc(
        T(
          `$y=${FN[f]} x$ funksiya qaysi kesmada ${inc ? "o'sadi" : 'kamayadi'}?`,
          `На каком отрезке функция $y=${FN[f]} x$ ${inc ? 'возрастает' : 'убывает'}?`,
          `On which segment does $y=${FN[f]} x$ ${inc ? 'increase' : 'decrease'}?`,
        ),
        o(ivs[goodIdx]!),
        ivs.filter((_, i) => i !== goodIdx).map(o),
        [
          f === 'sin'
            ? T(
                `$\\sin x$ $\\left[-\\frac{\\pi}{2}+2\\pi n;\\ \\frac{\\pi}{2}+2\\pi n\\right]$ da o'sadi va $\\left[\\frac{\\pi}{2}+2\\pi n;\\ \\frac{3\\pi}{2}+2\\pi n\\right]$ da kamayadi.`,
                `$\\sin x$ возрастает на $\\left[-\\frac{\\pi}{2}+2\\pi n;\\ \\frac{\\pi}{2}+2\\pi n\\right]$ и убывает на $\\left[\\frac{\\pi}{2}+2\\pi n;\\ \\frac{3\\pi}{2}+2\\pi n\\right]$.`,
                `$\\sin x$ increases on $\\left[-\\frac{\\pi}{2}+2\\pi n,\\ \\frac{\\pi}{2}+2\\pi n\\right]$ and decreases on $\\left[\\frac{\\pi}{2}+2\\pi n,\\ \\frac{3\\pi}{2}+2\\pi n\\right]$.`,
              )
            : T(
                `$\\cos x$ $[2\\pi n;\\ \\pi+2\\pi n]$ da kamayadi va $[-\\pi+2\\pi n;\\ 2\\pi n]$ da o'sadi.`,
                `$\\cos x$ убывает на $[2\\pi n;\\ \\pi+2\\pi n]$ и возрастает на $[-\\pi+2\\pi n;\\ 2\\pi n]$.`,
                `$\\cos x$ decreases on $[2\\pi n,\\ \\pi+2\\pi n]$ and increases on $[-\\pi+2\\pi n,\\ 2\\pi n]$.`,
              ),
          T(
            `${shift === 0 ? '$n=0$' : `$n=${shift / (2 * U)}$`} da kerakli kesma: $[${piT(gl)};\\ ${piT(gr)}]$.`,
            `При ${shift === 0 ? '$n=0$' : `$n=${shift / (2 * U)}$`} получаем нужный отрезок: $[${piT(gl)};\\ ${piT(gr)}]$.`,
            `For ${shift === 0 ? '$n=0$' : `$n=${shift / (2 * U)}$`} we get the segment $[${piT(gl)},\\ ${piT(gr)}]$.`,
          ),
          T(
            "Qolgan kesmalarda funksiya yo monoton emas, yo teskari yo'nalishda o'zgaradi.",
            'На остальных отрезках функция либо не монотонна, либо меняется в другую сторону.',
            'On the other segments the function is either not monotonic or changes the other way.',
          ),
        ],
        [
          T(
            `$y=${FN[f]} x$ grafigini chizing yoki birlik aylanadan foydalaning.`,
            `Нарисуйте график $y=${FN[f]} x$ или используйте единичную окружность.`,
            `Sketch $y=${FN[f]} x$ or use the unit circle.`,
          ),
          T(
            `Eng kichik qiymat nuqtasidan eng katta qiymat nuqtasigacha funksiya o'sadi.`,
            'От точки минимума до точки максимума функция возрастает.',
            'From a minimum point to a maximum point the function increases.',
          ),
          T(
            'Har bir kesmaning uchlaridagi qiymatlarni solishtiring.',
            'Сравните значения на концах каждого отрезка.',
            'Compare the values at the ends of each segment.',
          ),
        ],
        `(lambda L,R: L if Min(*[${d}(L+(R-L)*j/4)*(${inc ? 1 : -1}) for j in [1,2,3]]) > 0 else 99)(${piPy(gl)},${piPy(gr)})`,
        piPy(gl),
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const f = r.pick<Fn>(['sin', 'cos']);
        const A2 = r.pick([2, 3, 4, 5, 6, 7, 8, 10, -3, -5, -6]); // A = A2/2
        const c = r.int(-5, 5);
        const k = r.int(1, 4);
        const Aabs = Math.abs(A2) / 2;
        const cnt = 2 * Math.floor(Aabs) + 1;
        const Atex = Number.isInteger(A2 / 2)
          ? A2 / 2 === 1
            ? ''
            : A2 / 2 === -1
              ? '-'
              : String(A2 / 2)
          : String(A2 / 2);
        const fx = `${Atex}${FN[f]} ${k === 1 ? 'x' : `${k}x`}${c === 0 ? '' : sN(c)}`;
        return num(
          T(
            `$y=${fx}$ funksiya nechta butun qiymat qabul qiladi?`,
            `Сколько целых значений принимает функция $y=${fx}$?`,
            `How many integer values does $y=${fx}$ take?`,
          ),
          cnt,
          [
            T(
              `Qiymatlar sohasi: $[${c}-${Aabs};\\ ${c}+${Aabs}]=[${c - Aabs};\\ ${c + Aabs}]$.`,
              `Множество значений: $[${c}-${Aabs};\\ ${c}+${Aabs}]=[${c - Aabs};\\ ${c + Aabs}]$.`,
              `Range: $[${c}-${Aabs},\\ ${c}+${Aabs}]=[${c - Aabs},\\ ${c + Aabs}]$.`,
            ),
            T(
              `Funksiya uzluksiz, shuning uchun bu kesmadagi har bir qiymatni qabul qiladi.`,
              'Функция непрерывна, поэтому принимает каждое значение этого отрезка.',
              'The function is continuous, so it takes every value of this segment.',
            ),
            T(
              `Butun sonlar: $${Math.ceil(c - Aabs)}$ dan $${Math.floor(c + Aabs)}$ gacha — $${cnt}$ ta.`,
              `Целые числа: от $${Math.ceil(c - Aabs)}$ до $${Math.floor(c + Aabs)}$ — $${cnt}$.`,
              `Integers from $${Math.ceil(c - Aabs)}$ to $${Math.floor(c + Aabs)}$ — ${cnt} of them.`,
            ),
          ],
          [
            T(
              `Avval $y=${fx}$ ning qiymatlar sohasini toping: $${FN[f]}$ faqat $[-1;1]$ da o'zgaradi.`,
              `Сначала найдите множество значений $y=${fx}$: $${FN[f]}$ меняется только на $[-1;1]$.`,
              `First find the range of $y=${fx}$: $${FN[f]}$ only ranges over $[-1,1]$.`,
            ),
            T(
              `Amplituda $|A|=${String(Aabs)}$, markaziy chiziq $y=${c}$.`,
              `Амплитуда $|A|=${String(Aabs)}$, средняя линия $y=${c}$.`,
              `Amplitude $|A|=${String(Aabs)}$, midline $y=${c}$.`,
            ),
            T(
              `$[${c - Aabs};\\ ${c + Aabs}]$ dagi butun sonlarni sanang${Number.isInteger(Aabs) ? '' : " — amplituda kasr, ehtiyot bo'ling"}.`,
              `Посчитайте целые числа отрезка $[${c - Aabs};\\ ${c + Aabs}]$${Number.isInteger(Aabs) ? '' : ' — амплитуда дробная, будьте внимательны'}.`,
              `Count the integers in $[${c - Aabs},\\ ${c + Aabs}]$${Number.isInteger(Aabs) ? '' : ' — the amplitude is a fraction, be careful'}.`,
            ),
          ],
          `[(${c}-Abs(Rational(${A2},2)) <= v <= ${c}+Abs(Rational(${A2},2))) for v in [${ints(c - 7, c + 7)}]].count(True)`,
        );
      }
      if (kind === 1) {
        for (;;) {
          const f1 = r.pick<Fn>(['sin', 'cos', 'tan']);
          const f2 = r.pick<Fn>(['sin', 'cos']);
          const p = r.int(1, 6);
          const q = r.int(1, 6);
          if (p === q) continue;
          const T1 = (f1 === 'tan' ? U : 2 * U) / p;
          const T2 = (2 * U) / q;
          if (!Number.isInteger(T1) || !Number.isInteger(T2)) continue;
          const lcm = (T1 * T2) / gcd(T1, T2);
          const fx = `${FN[f1]} ${p === 1 ? 'x' : `${p}x`}+${FN[f2]} ${q === 1 ? 'x' : `${q}x`}`;
          const cands = [
            ...new Set([lcm, T1, T2, (T1 * T2) / U > 0 ? 2 * U : 2 * U, lcm * 2, Math.max(T1, T2)]),
          ];
          const dis = cands.filter((v) => v !== lcm);
          if (dis.length < 3) dis.push(lcm / 2, lcm * 3);
          const ptx = (n: number) => `$${piT(n)}$`;
          const ver = `Min(*[v for v in [${[lcm, ...dis].map(piPy).join(',')}] if simplify(${f1}(${p}*(x+v))-${f1}(${p}*x))==0 and simplify(${f2}(${q}*(x+v))-${f2}(${q}*x))==0])`;
          return mc(
            T(
              `$y=${fx}$ funksiyaning eng kichik musbat davrini toping.`,
              `Найдите наименьший положительный период функции $y=${fx}$.`,
              `Find the least positive period of $y=${fx}$.`,
            ),
            ptx(lcm),
            dis.map(ptx),
            [
              T(
                `Davrlar: $T_1=${piT(T1)}$, $T_2=${piT(T2)}$.`,
                `Периоды: $T_1=${piT(T1)}$, $T_2=${piT(T2)}$.`,
                `Periods: $T_1=${piT(T1)}$, $T_2=${piT(T2)}$.`,
              ),
              T(
                `Yig'indining davri — ikkalasiga ham karrali eng kichik son: $T=${piT(lcm)}$ (u $T_1$ ning $${lcm / T1}$, $T_2$ ning $${lcm / T2}$ barobari).`,
                `Период суммы — наименьшее число, кратное обоим: $T=${piT(lcm)}$ (это $${lcm / T1}T_1$ и $${lcm / T2}T_2$).`,
                `The period of the sum is the least number that is a multiple of both: $T=${piT(lcm)}$ (that is $${lcm / T1}T_1$ and $${lcm / T2}T_2$).`,
              ),
            ],
            [
              T(
                "Har bir qo'shiluvchining davrini alohida toping.",
                'Найдите период каждого слагаемого отдельно.',
                'Find the period of each term separately.',
              ),
              T(
                "Yig'indi takrorlanishi uchun ikkala qo'shiluvchi bir vaqtda takrorlanishi kerak.",
                'Сумма повторяется, когда повторяются оба слагаемых одновременно.',
                'The sum repeats when both terms repeat at the same time.',
              ),
              T(
                'Davrlarning eng kichik umumiy karralisini toping.',
                'Найдите наименьшее общее кратное периодов.',
                'Find the least common multiple of the periods.',
              ),
            ],
            ver,
            piPy(lcm),
          );
        }
      }
      const f = r.pick<Fn>(['sin', 'cos']);
      const k = r.pick([1, 2, 3, 4, 6]);
      const A = r.pick([1, 2, 3, -1, -2, -3]);
      // θ0 where f takes its maximum (if A>0) or minimum (if A<0): kx = θ0 + 2πn
      const th = f === 'sin' ? (A > 0 ? U / 2 : (3 * U) / 2) : A > 0 ? 0 : U;
      let cnt = 0;
      const xs: number[] = [];
      for (let n = -3; n <= 15; n++) {
        const xv = (th + 2 * U * n) / k;
        if (xv >= 0 && xv <= 2 * U) {
          cnt++;
          xs.push(xv);
        }
      }
      const fx = `${A === 1 ? '' : A === -1 ? '-' : A}${FN[f]} ${k === 1 ? 'x' : `${k}x`}`;
      return num(
        T(
          `$y=${fx}$ funksiya $[0; 2\\pi]$ kesmaning nechta nuqtasida o'zining eng katta qiymatini qabul qiladi?`,
          `В скольких точках отрезка $[0; 2\\pi]$ функция $y=${fx}$ принимает наибольшее значение?`,
          `At how many points of $[0, 2\\pi]$ does $y=${fx}$ reach its largest value?`,
        ),
        cnt,
        [
          T(
            `Eng katta qiymat $${Math.abs(A)}$; u $${FN[f]} ${k === 1 ? 'x' : `${k}x`}=${A > 0 ? 1 : -1}$ bo'lganda erishiladi: $${k === 1 ? 'x' : `${k}x`}=${withPer(th, 2 * U)}$.`,
            `Наибольшее значение $${Math.abs(A)}$ достигается при $${FN[f]} ${k === 1 ? 'x' : `${k}x`}=${A > 0 ? 1 : -1}$: $${k === 1 ? 'x' : `${k}x`}=${withPer(th, 2 * U)}$.`,
            `The largest value $${Math.abs(A)}$ is reached when $${FN[f]} ${k === 1 ? 'x' : `${k}x`}=${A > 0 ? 1 : -1}$: $${k === 1 ? 'x' : `${k}x`}=${withPer(th, 2 * U)}$.`,
          ),
          T(
            `$x=${withPer(th / k, (2 * U) / k)}$; $[0; 2\\pi]$ ga tushadiganlari: $${xs.map(piT).join(';\\ ')}$.`,
            `$x=${withPer(th / k, (2 * U) / k)}$; в отрезок $[0; 2\\pi]$ попадают: $${xs.map(piT).join(';\\ ')}$.`,
            `$x=${withPer(th / k, (2 * U) / k)}$; those in $[0, 2\\pi]$: $${xs.map(piT).join(',\\ ')}$.`,
          ),
          T(`Jami: $${cnt}$ ta nuqta.`, `Всего: $${cnt}$ точек.`, `In total: ${cnt} points.`),
        ],
        [
          T(
            `Eng katta qiymat qayerda erishiladi? ${A < 0 ? "Amplituda manfiy ekaniga e'tibor bering." : ''}`,
            `Где достигается наибольшее значение? ${A < 0 ? 'Обратите внимание на отрицательную амплитуду.' : ''}`,
            `Where is the largest value reached? ${A < 0 ? 'Note the negative amplitude.' : ''}`,
          ),
          T(
            'Umumiy yechimni yozib, $x$ ni ifodalang.',
            'Запишите общее решение и выразите $x$.',
            'Write the general solution and express $x$.',
          ),
          T(
            '$n$ ning qaysi butun qiymatlarida $x$ kesmaga tushishini tekshiring, uchlarini ham.',
            'Проверьте, при каких целых $n$ значение $x$ попадает в отрезок, включая концы.',
            'Check which integers $n$ put $x$ inside the segment, ends included.',
          ),
        ],
        `[(0 <= (${piPy(th)}+2*pi*nn)/${k} <= 2*pi) for nn in [${ints(-3, 15)}]].count(True)`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const k = r.pick([1, 2, 3, 4, 6]);
        const A = r.int(1, 6);
        const c = r.int(-5, 5);
        const M = c + A;
        const m = c - A;
        const Tn = (2 * U) / k;
        const f = r.pick<Fn>(['sin', 'cos']);
        return num(
          T(
            `$y=A${FN[f]} kx+c$ ($A>0$, $k>0$) funksiyaning eng katta qiymati $${M}$, eng kichik qiymati $${m}$, eng kichik musbat davri $${piT(Tn)}$. $A+k+c$ ni toping.`,
            `Наибольшее значение функции $y=A${FN[f]} kx+c$ ($A>0$, $k>0$) равно $${M}$, наименьшее $${m}$, наименьший положительный период $${piT(Tn)}$. Найдите $A+k+c$.`,
            `The function $y=A${FN[f]} kx+c$ ($A>0$, $k>0$) has largest value $${M}$, smallest value $${m}$ and least positive period $${piT(Tn)}$. Find $A+k+c$.`,
          ),
          A + k + c,
          [
            S(`$A=\\frac{${M}-${pN(m)}}{2}=${A}$, $c=\\frac{${M}${sN(m)}}{2}=${c}$`),
            S(`$\\frac{2\\pi}{k}=${piT(Tn)} \\Rightarrow k=${k}$`),
            S(`$A+k+c=${A}+${k}${sN(c)}=${A + k + c}$`),
          ],
          [
            T(
              'Eng katta va eng kichik qiymatlar $c+A$ va $c-A$ ga teng.',
              'Наибольшее и наименьшее значения равны $c+A$ и $c-A$.',
              'The largest and smallest values are $c+A$ and $c-A$.',
            ),
            T(
              'Ikki tenglamadan $A$ va $c$ ni toping.',
              'Найдите $A$ и $c$ из двух уравнений.',
              'Find $A$ and $c$ from the two equations.',
            ),
            T(
              'Davr formulasi: $T=\\frac{2\\pi}{k}$.',
              'Формула периода: $T=\\frac{2\\pi}{k}$.',
              'The period formula: $T=\\frac{2\\pi}{k}$.',
            ),
          ],
          `(${M}-${pN(m)})/2+(${M}${sN(m)})/2+2*pi/(${piPy(Tn)})`,
        );
      }
      if (kind === 1) {
        const form = r.int(0, 1); // 0: cos^2 x + q sin x + c ; 1: cos 2x + q sin x + c
        const q = r.nz(-5, 5);
        const c = r.int(-4, 4);
        const big = r.int(0, 1) === 1;
        // g(t) = a t^2 + q t + b on [-1, 1]
        const a = form === 0 ? -1 : -2;
        const b = 1 + c;
        const g = (t: number) => a * t * t + q * t + b;
        const t0 = -q / (2 * a);
        const inside = Math.abs(t0) < 1;
        let ans: number;
        let ansStr: string;
        let at: string;
        if (big) {
          if (inside) {
            // max = b - q^2/(4a)
            const nu = 4 * a * b - q * q;
            const de = 4 * a;
            ans = nu / de;
            ansStr = fracPlain(nu, de);
            at = frac(-q, 2 * a);
          } else {
            const tt = Math.sign(t0);
            ans = g(tt);
            ansStr = String(ans);
            at = String(tt);
          }
        } else {
          const tt = g(-1) < g(1) ? -1 : 1;
          ans = g(tt);
          ansStr = String(ans);
          at = String(tt);
        }
        const fx = `${form === 0 ? '\\cos^2x' : '\\cos2x'}${q === 1 ? '+' : q === -1 ? '-' : sN(q)}\\sin x${c === 0 ? '' : sN(c)}`;
        const gt = poly([a, 't^2'], [q, 't'], [b, '']);
        return num(
          T(
            `$y=${fx}$ funksiyaning eng ${big ? 'katta' : 'kichik'} qiymatini toping.`,
            `Найдите ${big ? 'наибольшее' : 'наименьшее'} значение функции $y=${fx}$.`,
            `Find the ${big ? 'largest' : 'smallest'} value of $y=${fx}$.`,
          ),
          ans,
          [
            T(
              `${form === 0 ? '$\\cos^2x=1-\\sin^2x$' : '$\\cos2x=1-2\\sin^2x$'}; $t=\\sin x$, $t\\in[-1;1]$: $y=${gt}$.`,
              `${form === 0 ? '$\\cos^2x=1-\\sin^2x$' : '$\\cos2x=1-2\\sin^2x$'}; $t=\\sin x$, $t\\in[-1;1]$: $y=${gt}$.`,
              `${form === 0 ? '$\\cos^2x=1-\\sin^2x$' : '$\\cos2x=1-2\\sin^2x$'}; $t=\\sin x$, $t\\in[-1,1]$: $y=${gt}$.`,
            ),
            T(
              `Parabola tarmoqlari pastga, uchi $t_0=${frac(-q, 2 * a)}$ ${inside ? '— $[-1;1]$ ichida' : '— $[-1;1]$ dan tashqarida'}.`,
              `Ветви параболы вниз, вершина $t_0=${frac(-q, 2 * a)}$ ${inside ? '— внутри $[-1;1]$' : '— вне $[-1;1]$'}.`,
              `The parabola opens downwards; its vertex $t_0=${frac(-q, 2 * a)}$ is ${inside ? 'inside' : 'outside'} $[-1,1]$.`,
            ),
            T(
              `Eng ${big ? 'katta' : 'kichik'} qiymat $t=${at}$ da: $y=${frac(Math.round(ans * 8), 8)}$.`,
              `${big ? 'Наибольшее' : 'Наименьшее'} значение при $t=${at}$: $y=${frac(Math.round(ans * 8), 8)}$.`,
              `The ${big ? 'largest' : 'smallest'} value is at $t=${at}$: $y=${frac(Math.round(ans * 8), 8)}$.`,
            ),
          ],
          [
            T(
              `$y=${fx}$ ni faqat $\\sin x$ orqali ifodalang: ${form === 0 ? '$\\cos^2x=1-\\sin^2x$' : '$\\cos2x=1-2\\sin^2x$'}.`,
              `Выразите $y=${fx}$ только через $\\sin x$: ${form === 0 ? '$\\cos^2x=1-\\sin^2x$' : '$\\cos2x=1-2\\sin^2x$'}.`,
              `Express $y=${fx}$ through $\\sin x$ only: ${form === 0 ? '$\\cos^2x=1-\\sin^2x$' : '$\\cos2x=1-2\\sin^2x$'}.`,
            ),
            T(
              `$t=\\sin x$ almashtirish: $y=${gt}$, $t\\in[-1;1]$.`,
              `Замена $t=\\sin x$: $y=${gt}$, $t\\in[-1;1]$.`,
              `The substitution $t=\\sin x$ gives $y=${gt}$ with $t\\in[-1,1]$.`,
            ),
            T(
              `Parabola uchi $t_0=${frac(-q, 2 * a)}$ kesmaga tushadimi — tekshiring, $t=\\pm1$ uchlarni ham hisobga oling.`,
              `Попадает ли вершина $t_0=${frac(-q, 2 * a)}$ в отрезок? Учтите и концы $t=\\pm1$.`,
              `Does the vertex $t_0=${frac(-q, 2 * a)}$ lie in the segment? Consider the ends $t=\\pm1$ too.`,
            ),
          ],
          `(lambda g: ${big ? 'Max' : 'Min'}(g.subs(t,-1),g.subs(t,1),*[g.subs(t,v) for v in solve(g.diff(t),t) if -1<=v<=1]))(${form === 0 ? '1-t**2' : '1-2*t**2'}${sN(q)}*t${sN(c)})`,
          ansStr,
        );
      }
      const f = r.pick<Fn>(['sin', 'cos']);
      const args = r.shuffle([1, 2, 3, 4, 5, 6]).slice(0, 4);
      const big = r.int(0, 1) === 1;
      const val = (v: number) => (f === 'sin' ? Math.sin(v) : Math.cos(v));
      const sorted = [...args].sort((u, w) => val(u) - val(w));
      const best = big ? sorted[3]! : sorted[0]!;
      const o = (v: number) => `$${FN[f]} ${v}$`;
      return mc(
        T(
          `Qaysi son eng ${big ? 'katta' : 'kichik'}?`,
          `Какое из чисел ${big ? 'наибольшее' : 'наименьшее'}?`,
          `Which number is the ${big ? 'largest' : 'smallest'}?`,
        ),
        o(best),
        args.filter((v) => v !== best).map(o),
        [
          T(
            `Argumentlar radianlarda: $\\pi\\approx3{,}14$, $\\frac{\\pi}{2}\\approx1{,}57$, $\\frac{3\\pi}{2}\\approx4{,}71$, $2\\pi\\approx6{,}28$.`,
            `Аргументы в радианах: $\\pi\\approx3{,}14$, $\\frac{\\pi}{2}\\approx1{,}57$, $\\frac{3\\pi}{2}\\approx4{,}71$, $2\\pi\\approx6{,}28$.`,
            `The arguments are radians: $\\pi\\approx3.14$, $\\frac{\\pi}{2}\\approx1.57$, $\\frac{3\\pi}{2}\\approx4.71$, $2\\pi\\approx6.28$.`,
          ),
          T(
            `Birlik aylanada nuqtalarni joylashtirib, qiymatlarni baholaymiz: ${args.map((v) => `$${FN[f]} ${v}\\approx${approx(val(v))}$`).join(', ')}.`,
            `Расположив точки на единичной окружности, оцениваем: ${args.map((v) => `$${FN[f]} ${v}\\approx${approx(val(v))}$`).join(', ')}.`,
            `Placing the points on the unit circle we estimate: ${args.map((v) => `$${FN[f]} ${v}\\approx${approx(val(v))}$`).join(', ')}.`,
          ),
          T(
            `Eng ${big ? 'katta' : 'kichik'}: $${FN[f]} ${best}$.`,
            `${big ? 'Наибольшее' : 'Наименьшее'}: $${FN[f]} ${best}$.`,
            `The ${big ? 'largest' : 'smallest'} is $${FN[f]} ${best}$.`,
          ),
        ],
        [
          T(
            'Argumentlar gradusda emas, radianda ekanini unutmang.',
            'Помните, что аргументы в радианах, а не в градусах.',
            'Remember the arguments are in radians, not degrees.',
          ),
          T(
            `Har bir sonning qaysi chorakda yotishini aniqlang — ${f === 'sin' ? 'sinus' : 'kosinus'} ishorasi shunga bog'liq.`,
            `Определите четверть каждого числа — от неё зависит знак ${f === 'sin' ? 'синуса' : 'косинуса'}.`,
            `Find the quadrant of each number — the sign of the ${f === 'sin' ? 'sine' : 'cosine'} depends on it.`,
          ),
          T(
            "Keltirish formulalari va monotonlik yordamida bir xil chorakka o'tkazib solishtiring.",
            'С помощью формул приведения и монотонности сведите к одной четверти и сравните.',
            'Use reduction formulas and monotonicity to compare within one quadrant.',
          ),
        ],
        `${big ? 'Max' : 'Min'}(${args.map((v) => `${f}(${v})`).join(',')})`,
        `${f}(${best})`,
      );
    },
  },
};

/* =====================================================================
 * Basic trigonometric inequalities
 * ===================================================================== */
/** integer points of [lo, hi] satisfying a predicate, with the values shown */
function intPoints(lo: number, hi: number, val: (v: number) => number, ok: (y: number) => boolean) {
  const all: number[] = [];
  for (let v = lo; v <= hi; v++) all.push(v);
  return { all, good: all.filter((v) => ok(val(v))) };
}
const relJs = (rel: Rel, y: number, a: number) =>
  rel === '>'
    ? y > a + 1e-12
    : rel === '\\ge'
      ? y >= a - 1e-12
      : rel === '<'
        ? y < a - 1e-12
        : y <= a + 1e-12;
const relPyS = (rel: Rel) => (rel === '>' ? '>' : rel === '\\ge' ? '>=' : rel === '<' ? '<' : '<=');

const trigIneq: SkillDef = {
  id: 'g10-trig-ineq',
  title: T(
    'Eng sodda trigonometrik tengsizliklar',
    'Простейшие тригонометрические неравенства',
    'Basic trigonometric inequalities',
  ),
  theory: T(
    `Eng sodda trigonometrik tengsizliklar birlik aylana yoki grafik yordamida yechiladi. $\\sin x>a$ ($|a|<1$): aylanada $y=a$ to'g'ri chiziqdan yuqoridagi yoy, uning uchlari $\\arcsin a$ va $\\pi-\\arcsin a$; javob $\\arcsin a+2\\pi n<x<\\pi-\\arcsin a+2\\pi n$. $\\sin x<a$: pastki yoy, uni soat strelkasiga qarshi yo'nalishda yozamiz: $-\\pi-\\arcsin a+2\\pi n<x<\\arcsin a+2\\pi n$. $\\cos x>a$: $x=a$ to'g'ri chiziqdan o'ngdagi yoy: $-\\arccos a+2\\pi n<x<\\arccos a+2\\pi n$; $\\cos x<a$: $\\arccos a+2\\pi n<x<2\\pi-\\arccos a+2\\pi n$. $\\tan x>a$: davr $\\pi$, $\\arctan a+\\pi n<x<\\frac{\\pi}{2}+\\pi n$; $\\tan x<a$: $-\\frac{\\pi}{2}+\\pi n<x<\\arctan a+\\pi n$ ($\\frac{\\pi}{2}+\\pi n$ nuqtalar hech qachon kirmaydi). Noqat'iy tengsizlikda ($\\ge$, $\\le$) yoy uchlari kiradi. $|a|>1$ bo'lsa javob darhol: $\\sin x<2$ — barcha $x$, $\\sin x>2$ — yechim yo'q. 1-misol: $\\sin x\\ge\\frac12$: $\\frac{\\pi}{6}+2\\pi n\\le x\\le\\frac{5\\pi}{6}+2\\pi n$. 2-misol: $\\cos x<-\\frac{\\sqrt2}{2}$: $\\arccos\\left(-\\frac{\\sqrt2}{2}\\right)=\\frac{3\\pi}{4}$, javob $\\frac{3\\pi}{4}+2\\pi n<x<\\frac{5\\pi}{4}+2\\pi n$. 3-misol: $\\sin2x>\\frac{\\sqrt3}{2}$: $t=2x$, $\\frac{\\pi}{3}+2\\pi n<2x<\\frac{2\\pi}{3}+2\\pi n$, ya'ni $\\frac{\\pi}{6}+\\pi n<x<\\frac{\\pi}{3}+\\pi n$ — davr ham ikkiga bo'linadi. Murakkabroq tengsizliklar soddasiga keltiriladi: $\\sin x\\cos x>\\frac14$ $\\iff$ $\\sin2x>\\frac12$; $\\sin x+\\cos x>1$ $\\iff$ $\\sqrt2\\sin\\left(x+\\frac{\\pi}{4}\\right)>1$; $2\\sin^2x-\\sin x-1<0$ da $t=\\sin x$: $-\\frac12<t<1$. Kesmadagi butun yechimlarni sanashda $\\frac{\\pi}{6}\\approx0{,}52$, $\\frac{\\pi}{3}\\approx1{,}05$, $\\frac{\\pi}{2}\\approx1{,}57$, $\\pi\\approx3{,}14$ kabi taqribiy qiymatlardan foydalaning. Tipik xatolar: $\\sin x<a$ javobini $(\\pi-\\arcsin a;\\ \\arcsin a)$ ko'rinishida — chap uchi o'ngdan katta qilib yozish; $\\tan x$ uchun $2\\pi n$ davr olish; $\\sin2x$ dan $x$ ga o'tishda davrni bo'lmaslik; $\\arcsin$ va $\\arccos$ ni almashtirib yuborish.`,
    `Простейшие тригонометрические неравенства решают по единичной окружности или по графику. $\\sin x>a$ ($|a|<1$): дуга окружности выше прямой $y=a$ с концами $\\arcsin a$ и $\\pi-\\arcsin a$; ответ $\\arcsin a+2\\pi n<x<\\pi-\\arcsin a+2\\pi n$. $\\sin x<a$: нижняя дуга, записываем её против часовой стрелки: $-\\pi-\\arcsin a+2\\pi n<x<\\arcsin a+2\\pi n$. $\\cos x>a$: дуга правее прямой $x=a$: $-\\arccos a+2\\pi n<x<\\arccos a+2\\pi n$; $\\cos x<a$: $\\arccos a+2\\pi n<x<2\\pi-\\arccos a+2\\pi n$. $\\tan x>a$: период $\\pi$, $\\arctan a+\\pi n<x<\\frac{\\pi}{2}+\\pi n$; $\\tan x<a$: $-\\frac{\\pi}{2}+\\pi n<x<\\arctan a+\\pi n$ (точки $\\frac{\\pi}{2}+\\pi n$ никогда не входят). В нестрогом неравенстве ($\\ge$, $\\le$) концы дуги входят. Если $|a|>1$, ответ сразу: $\\sin x<2$ — любое $x$, $\\sin x>2$ — решений нет. Пример 1: $\\sin x\\ge\\frac12$: $\\frac{\\pi}{6}+2\\pi n\\le x\\le\\frac{5\\pi}{6}+2\\pi n$. Пример 2: $\\cos x<-\\frac{\\sqrt2}{2}$: $\\arccos\\left(-\\frac{\\sqrt2}{2}\\right)=\\frac{3\\pi}{4}$, ответ $\\frac{3\\pi}{4}+2\\pi n<x<\\frac{5\\pi}{4}+2\\pi n$. Пример 3: $\\sin2x>\\frac{\\sqrt3}{2}$: $t=2x$, $\\frac{\\pi}{3}+2\\pi n<2x<\\frac{2\\pi}{3}+2\\pi n$, т.е. $\\frac{\\pi}{6}+\\pi n<x<\\frac{\\pi}{3}+\\pi n$ — период тоже делится на два. Более сложные неравенства сводят к простейшим: $\\sin x\\cos x>\\frac14$ $\\iff$ $\\sin2x>\\frac12$; $\\sin x+\\cos x>1$ $\\iff$ $\\sqrt2\\sin\\left(x+\\frac{\\pi}{4}\\right)>1$; в $2\\sin^2x-\\sin x-1<0$ замена $t=\\sin x$ даёт $-\\frac12<t<1$. Считая целые решения на отрезке, пользуйтесь приближениями $\\frac{\\pi}{6}\\approx0{,}52$, $\\frac{\\pi}{3}\\approx1{,}05$, $\\frac{\\pi}{2}\\approx1{,}57$, $\\pi\\approx3{,}14$. Типичные ошибки: записывать ответ $\\sin x<a$ как $(\\pi-\\arcsin a;\\ \\arcsin a)$ — левый конец больше правого; брать период $2\\pi n$ для тангенса; не делить период при переходе от $\\sin2x$ к $x$; путать $\\arcsin$ и $\\arccos$.`,
    `Basic trigonometric inequalities are solved with the unit circle or a graph. $\\sin x>a$ ($|a|<1$): the arc above the line $y=a$, with ends $\\arcsin a$ and $\\pi-\\arcsin a$; answer $\\arcsin a+2\\pi n<x<\\pi-\\arcsin a+2\\pi n$. $\\sin x<a$: the lower arc, written counter-clockwise: $-\\pi-\\arcsin a+2\\pi n<x<\\arcsin a+2\\pi n$. $\\cos x>a$: the arc to the right of $x=a$: $-\\arccos a+2\\pi n<x<\\arccos a+2\\pi n$; $\\cos x<a$: $\\arccos a+2\\pi n<x<2\\pi-\\arccos a+2\\pi n$. $\\tan x>a$: period $\\pi$, $\\arctan a+\\pi n<x<\\frac{\\pi}{2}+\\pi n$; $\\tan x<a$: $-\\frac{\\pi}{2}+\\pi n<x<\\arctan a+\\pi n$ (the points $\\frac{\\pi}{2}+\\pi n$ are never included). For non-strict signs ($\\ge$, $\\le$) the ends of the arc are included. If $|a|>1$ the answer is immediate: $\\sin x<2$ holds for all $x$, $\\sin x>2$ never. Example 1: $\\sin x\\ge\\frac12$: $\\frac{\\pi}{6}+2\\pi n\\le x\\le\\frac{5\\pi}{6}+2\\pi n$. Example 2: $\\cos x<-\\frac{\\sqrt2}{2}$: $\\arccos\\left(-\\frac{\\sqrt2}{2}\\right)=\\frac{3\\pi}{4}$, answer $\\frac{3\\pi}{4}+2\\pi n<x<\\frac{5\\pi}{4}+2\\pi n$. Example 3: $\\sin2x>\\frac{\\sqrt3}{2}$: with $t=2x$, $\\frac{\\pi}{3}+2\\pi n<2x<\\frac{2\\pi}{3}+2\\pi n$, so $\\frac{\\pi}{6}+\\pi n<x<\\frac{\\pi}{3}+\\pi n$ — the period is halved too. Harder inequalities reduce to basic ones: $\\sin x\\cos x>\\frac14$ $\\iff$ $\\sin2x>\\frac12$; $\\sin x+\\cos x>1$ $\\iff$ $\\sqrt2\\sin\\left(x+\\frac{\\pi}{4}\\right)>1$; in $2\\sin^2x-\\sin x-1<0$ the substitution $t=\\sin x$ gives $-\\frac12<t<1$. When counting integer solutions on a segment use $\\frac{\\pi}{6}\\approx0.52$, $\\frac{\\pi}{3}\\approx1.05$, $\\frac{\\pi}{2}\\approx1.57$, $\\pi\\approx3.14$. Typical mistakes: writing the answer to $\\sin x<a$ as $(\\pi-\\arcsin a,\\ \\arcsin a)$ with the left end larger than the right; using period $2\\pi n$ for the tangent; not dividing the period when passing from $\\sin2x$ to $x$; mixing up $\\arcsin$ and $\\arccos$.`,
  ),
  templates: {
    easy: (r) => {
      const f = r.pick<Fn>(['sin', 'cos', 'sin', 'cos', 'tan']);
      const rel = r.pick(RELS);
      return trigIneqMc(r, f, 1, rel, `${FN[f]} x`, '');
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const f = r.pick<Fn>(['sin', 'cos', 'tan']);
        const rel = r.pick(RELS);
        const val = f === 'tan' ? r.pick(TANS) : r.pick(SINCOS);
        const seg =
          r.int(0, 1) === 0
            ? { lo: 0, hi: 6, tex: '[0; 2\\pi]', en: '[0, 2\\pi]' }
            : { lo: -3, hi: 3, tex: '[-\\pi; \\pi]', en: '[-\\pi, \\pi]' };
        const fn = f === 'sin' ? Math.sin : f === 'cos' ? Math.cos : Math.tan;
        const { all, good } = intPoints(seg.lo, seg.hi, fn, (y) => relJs(rel, y, val.v));
        return num(
          T(
            `$${FN[f]} x ${rel} ${val.tex}$ tengsizlikning $${seg.tex}$ kesmadagi butun yechimlari nechta?`,
            `Сколько целых решений неравенства $${FN[f]} x ${rel} ${val.tex}$ принадлежит отрезку $${seg.tex}$?`,
            `How many integer solutions of $${FN[f]} x ${rel} ${val.tex}$ lie in $${seg.en}$?`,
          ),
          good.length,
          [
            T(
              `Kesmadagi butun sonlar: $${all.join(';\\ ')}$ (chunki $2\\pi\\approx6{,}28$, $\\pi\\approx3{,}14$).`,
              `Целые числа отрезка: $${all.join(';\\ ')}$ (так как $2\\pi\\approx6{,}28$, $\\pi\\approx3{,}14$).`,
              `Integers of the segment: $${all.join(',\\ ')}$ (since $2\\pi\\approx6.28$, $\\pi\\approx3.14$).`,
            ),
            T(
              `Qiymatlar: ${all.map((v) => `$${FN[f]} ${v}\\approx${approx(fn(v))}$`).join(', ')}; $${val.tex}\\approx${approx(val.v)}$.`,
              `Значения: ${all.map((v) => `$${FN[f]} ${v}\\approx${approx(fn(v))}$`).join(', ')}; $${val.tex}\\approx${approx(val.v)}$.`,
              `Values: ${all.map((v) => `$${FN[f]} ${v}\\approx${approx(fn(v))}$`).join(', ')}; $${val.tex}\\approx${approx(val.v)}$.`,
            ),
            T(
              `Shartni qanoatlantiradi: ${good.length ? `$${good.join(';\\ ')}$` : 'hech biri'} — $${good.length}$ ta.`,
              `Условию удовлетворяют: ${good.length ? `$${good.join(';\\ ')}$` : 'ни одно'} — $${good.length}$.`,
              `Satisfying the condition: ${good.length ? `$${good.join(',\\ ')}$` : 'none'} — ${good.length}.`,
            ),
          ],
          [
            T(
              `Avval $${FN[f]} x ${rel} ${val.tex}$ ni birlik aylanada yeching.`,
              `Сначала решите $${FN[f]} x ${rel} ${val.tex}$ на единичной окружности.`,
              `First solve $${FN[f]} x ${rel} ${val.tex}$ on the unit circle.`,
            ),
            T(
              `$${seg.tex}$ ning butun nuqtalari (radianlarda): $${all.join(';\\ ')}$ — ularni aylanada joylashtiring.`,
              `Целые точки $${seg.tex}$ (в радианах): $${all.join(';\\ ')}$ — расположите их на окружности.`,
              `The integer points of $${seg.en}$ (in radians): $${all.join(',\\ ')}$ — place them on the circle.`,
            ),
            T(
              `$${val.tex}\\approx${approx(val.v)}$ — har bir butun nuqtada $${FN[f]}$ qiymatini shu son bilan solishtiring.`,
              `$${val.tex}\\approx${approx(val.v)}$ — сравните с этим числом значение $${FN[f]}$ в каждой целой точке.`,
              `$${val.tex}\\approx${approx(val.v)}$ — compare the value of $${FN[f]}$ at each integer point with it.`,
            ),
          ],
          `[(${f}(v) ${relPyS(rel)} ${val.py}) for v in [${all.join(',')}]].count(True)`,
        );
      }
      if (kind === 1) {
        const f = r.pick<Fn>(['sin', 'cos', 'tan']);
        const k = r.int(2, 3);
        const rel = r.pick(RELS);
        return trigIneqMc(r, f, k, rel, `${FN[f]} ${k}x`, '');
      }
      const v = r.int(0, 4);
      const rel = r.pick(RELS);
      if (v <= 1) {
        // sin x cos x  rel  a/2   /   2 sin x cos x  rel  a
        const val = r.pick(SINCOS.slice(0, 6));
        const expr = v === 0 ? '\\sin x\\cos x' : '2\\sin x\\cos x';
        const rhs = v === 0 ? val.half : val.tex;
        const red =
          v === 0
            ? {
                uz: `$\\sin x\\cos x=\\frac12\\sin2x$, demak $\\sin2x ${rel} ${val.tex}$.`,
                ru: `$\\sin x\\cos x=\\frac12\\sin2x$, поэтому $\\sin2x ${rel} ${val.tex}$.`,
                en: `$\\sin x\\cos x=\\frac12\\sin2x$, so $\\sin2x ${rel} ${val.tex}$.`,
              }
            : {
                uz: `$2\\sin x\\cos x=\\sin2x$, demak $\\sin2x ${rel} ${val.tex}$.`,
                ru: `$2\\sin x\\cos x=\\sin2x$, поэтому $\\sin2x ${rel} ${val.tex}$.`,
                en: `$2\\sin x\\cos x=\\sin2x$, so $\\sin2x ${rel} ${val.tex}$.`,
              };
        return trigIneqMc(r, 'sin', 2, rel, expr, rhs, red, val);
      }
      const val = r.pick(SINCOS.slice(0, 6));
      const expr = v === 2 ? '\\cos^2x-\\sin^2x' : v === 3 ? '2\\cos^2x-1' : '1-2\\sin^2x';
      const red = {
        uz: `$${expr}=\\cos2x$, demak $\\cos2x ${rel} ${val.tex}$.`,
        ru: `$${expr}=\\cos2x$, поэтому $\\cos2x ${rel} ${val.tex}$.`,
        en: `$${expr}=\\cos2x$, so $\\cos2x ${rel} ${val.tex}$.`,
      };
      return trigIneqMc(r, 'cos', 2, rel, expr, val.tex, red, val);
    },
    hard: (r) => {
      const kind = r.int(0, 1);
      if (kind === 0) {
        // quadratic in t = sin x / cos x with roots from halves
        for (;;) {
          const f = r.pick<Fn>(['sin', 'cos']);
          const h1 = r.pick([-4, -2, -1, 0, 1, 2]);
          const h2 = r.pick([-2, -1, 0, 1, 2, 4]);
          if (h1 >= h2) continue;
          if (h1 % 2 !== 0 && h2 % 2 !== 0) continue; // keep integer coefficients small: (2t - h1)(t - h2/2)…
          // (2t - h1)(2t - h2) / g
          let A = 4;
          let B = -2 * (h1 + h2);
          let C = h1 * h2;
          const g = gcd(gcd(A, Math.abs(B)), Math.abs(C));
          A /= g;
          B /= g;
          C /= g;
          const neg = r.int(0, 1) === 1;
          const rel: Rel = neg ? r.pick(['<', '\\le'] as Rel[]) : r.pick(['>', '\\ge'] as Rel[]);
          const fn = f === 'sin' ? Math.sin : Math.cos;
          const q = (y: number) => A * y * y + B * y + C;
          const seg =
            r.int(0, 1) === 0
              ? { lo: 0, hi: 6, tex: '[0; 2\\pi]', en: '[0, 2\\pi]' }
              : { lo: -3, hi: 3, tex: '[-\\pi; \\pi]', en: '[-\\pi, \\pi]' };
          const { all, good } = intPoints(seg.lo, seg.hi, fn, (y) => relJs(rel, q(y), 0));
          const tPoly = poly([A, `${FN[f]}^2x`], [B, `${FN[f]} x`], [C, '']);
          const qt = poly([A, 't^2'], [B, 't'], [C, '']);
          const t1 = frac(h1, 2);
          const t2 = frac(h2, 2);
          const tSet = (sep: string) =>
            neg
              ? `${t1}${rel === '<' ? '<' : '\\le'} t${rel === '<' ? '<' : '\\le'}${t2}`
              : `t${rel === '>' ? '<' : '\\le'}${t1}${sep === ';' ? ' yoki ' : ' or '}t${rel === '>' ? '>' : '\\ge'}${t2}`;
          return num(
            T(
              `$${tPoly} ${rel} 0$ tengsizlikning $${seg.tex}$ kesmadagi butun yechimlari nechta?`,
              `Сколько целых решений неравенства $${tPoly} ${rel} 0$ принадлежит отрезку $${seg.tex}$?`,
              `How many integer solutions of $${tPoly} ${rel} 0$ lie in $${seg.en}$?`,
            ),
            good.length,
            [
              T(
                `$t=${FN[f]} x$: $${qt} ${rel} 0$, ildizlar $t_1=${t1}$, $t_2=${t2}$.`,
                `$t=${FN[f]} x$: $${qt} ${rel} 0$, корни $t_1=${t1}$, $t_2=${t2}$.`,
                `$t=${FN[f]} x$: $${qt} ${rel} 0$, roots $t_1=${t1}$, $t_2=${t2}$.`,
              ),
              T(
                `Yechim: ${neg ? `$${tSet(';')}$` : `$${tSet(';').replace(' yoki ', '$ yoki $')}$`}, bundan tashqari $-1\\le t\\le1$.`,
                `Решение: ${neg ? `$${tSet(';')}$` : `$${tSet(';').replace(' yoki ', '$ или $')}$`}, причём $-1\\le t\\le1$.`,
                `Solution: ${neg ? `$${tSet(',')}$` : `$${tSet(',').replace(' or ', '$ or $')}$`}, with $-1\\le t\\le1$.`,
              ),
              T(
                `Butun nuqtalardagi qiymatlar: ${all.map((v) => `$${FN[f]} ${v}\\approx${approx(fn(v))}$`).join(', ')}.`,
                `Значения в целых точках: ${all.map((v) => `$${FN[f]} ${v}\\approx${approx(fn(v))}$`).join(', ')}.`,
                `Values at the integer points: ${all.map((v) => `$${FN[f]} ${v}\\approx${approx(fn(v))}$`).join(', ')}.`,
              ),
              T(
                `Mos keladi: ${good.length ? `$${good.join(';\\ ')}$` : 'hech biri'} — $${good.length}$ ta.`,
                `Подходят: ${good.length ? `$${good.join(';\\ ')}$` : 'ни одно'} — $${good.length}$.`,
                `Suitable: ${good.length ? `$${good.join(',\\ ')}$` : 'none'} — ${good.length}.`,
              ),
            ],
            [
              T(
                `$t=${FN[f]} x$ almashtirish: $${qt} ${rel} 0$.`,
                `Замена $t=${FN[f]} x$: $${qt} ${rel} 0$.`,
                `Substitute $t=${FN[f]} x$: $${qt} ${rel} 0$.`,
              ),
              T(
                `Kvadrat uchhadning ildizlari $${t1}$ va $${t2}$; $-1\\le t\\le1$ ni hisobga oling.`,
                `Корни квадратного трёхчлена — $${t1}$ и $${t2}$; учтите $-1\\le t\\le1$.`,
                `The roots of the quadratic are $${t1}$ and $${t2}$; remember $-1\\le t\\le1$.`,
              ),
              T(
                `$${tSet(';').replace(' yoki ', '\\ \\text{yoki}\\ ')}$ — $${seg.tex}$ dagi har bir butun $x$ uchun $${FN[f]} x$ ni baholang.`,
                `$${tSet(';').replace(' yoki ', '\\ \\text{или}\\ ')}$ — оцените $${FN[f]} x$ для каждого целого $x$ из $${seg.tex}$.`,
                `$${tSet(',').replace(' or ', '\\ \\text{or}\\ ')}$ — estimate $${FN[f]} x$ for each integer $x$ in $${seg.en}$.`,
              ),
            ],
            `[(${A}*${f}(v)**2${sN(B)}*${f}(v)${sN(C)} ${relPyS(rel)} 0) for v in [${all.join(',')}]].count(True)`,
          );
        }
      }
      // a sin x + b cos x  rel  c  via an auxiliary angle
      const P = r.pick(PHASE);
      const rel = r.pick(RELS);
      const gt = isGt(rel);
      const cl = isClosed(rel);
      const [L, R] = gt ? [P.L, P.R] : [P.R, P.L + 2 * U];
      const correct = ivOpt(L, R, cl, cl, 2 * U);
      const dis = [
        ivOpt(gt ? P.R : P.L, gt ? P.L + 2 * U : P.R, cl, cl, 2 * U),
        ivOpt(L, R, cl, cl, U),
        ivOpt(L, R, !cl, !cl, 2 * U),
        ivOpt(L + 2 * P.phase, R + 2 * P.phase, cl, cl, 2 * U),
        ivOpt(L - 2 * P.phase, R - 2 * P.phase, cl, cl, 2 * U),
      ];
      return mc(
        T(
          `Tengsizlikni yeching: $${P.tex} ${rel} ${P.c}$.`,
          `Решите неравенство $${P.tex} ${rel} ${P.c}$.`,
          `Solve $${P.tex} ${rel} ${P.c}$.`,
        ),
        correct,
        dis,
        [
          T(
            `Yordamchi burchak: $${P.tex}=${P.aux}$.`,
            `Вспомогательный угол: $${P.tex}=${P.aux}$.`,
            `Auxiliary angle: $${P.tex}=${P.aux}$.`,
          ),
          T(
            `$${P.simple} ${rel} ${P.sv}$; $t=${P.targ}$ uchun: $${ivTex(withPer(P.tL(gt), 2 * U), withPer(P.tR(gt), 2 * U), cl, cl, ';')}$.`,
            `$${P.simple} ${rel} ${P.sv}$; для $t=${P.targ}$: $${ivTex(withPer(P.tL(gt), 2 * U), withPer(P.tR(gt), 2 * U), cl, cl, ';')}$.`,
            `$${P.simple} ${rel} ${P.sv}$; for $t=${P.targ}$: $${ivTex(withPer(P.tL(gt), 2 * U), withPer(P.tR(gt), 2 * U), cl, cl, ',')}$.`,
          ),
          T(
            `$x=t${P.phase > 0 ? '-' : '+'}${piT(Math.abs(P.phase))}$: $${ivTex(withPer(L, 2 * U), withPer(R, 2 * U), cl, cl, ';')}$.`,
            `$x=t${P.phase > 0 ? '-' : '+'}${piT(Math.abs(P.phase))}$: $${ivTex(withPer(L, 2 * U), withPer(R, 2 * U), cl, cl, ';')}$.`,
            `$x=t${P.phase > 0 ? '-' : '+'}${piT(Math.abs(P.phase))}$: $${ivTex(withPer(L, 2 * U), withPer(R, 2 * U), cl, cl, ',')}$.`,
          ),
        ],
        [
          T(
            `$${P.tex}$ ni bitta trigonometrik funksiyaga keltiring: $a\\sin x+b\\cos x=\\sqrt{a^2+b^2}\\,\\sin(x+\\varphi)$.`,
            `Приведите $${P.tex}$ к одной тригонометрической функции: $a\\sin x+b\\cos x=\\sqrt{a^2+b^2}\\,\\sin(x+\\varphi)$.`,
            `Rewrite $${P.tex}$ as a single trigonometric function: $a\\sin x+b\\cos x=\\sqrt{a^2+b^2}\\,\\sin(x+\\varphi)$.`,
          ),
          T(
            `$${P.tex}=${P.aux}$, ya'ni $${P.simple} ${rel} ${P.sv}$, bunda $t=${P.targ}$.`,
            `$${P.tex}=${P.aux}$, т. е. $${P.simple} ${rel} ${P.sv}$, где $t=${P.targ}$.`,
            `$${P.tex}=${P.aux}$, i.e. $${P.simple} ${rel} ${P.sv}$ with $t=${P.targ}$.`,
          ),
          T(
            `$t$ uchun yoyni ${cl ? 'uchlari bilan' : 'uchlarisiz'} yozing, so'ng $x=t${P.phase > 0 ? '-' : '+'}${piT(Math.abs(P.phase))}$.`,
            `Запишите дугу для $t$ ${cl ? 'с концами' : 'без концов'}, затем $x=t${P.phase > 0 ? '-' : '+'}${piT(Math.abs(P.phase))}$.`,
            `Write the arc for $t$ ${cl ? 'with its ends' : 'without its ends'}, then $x=t${P.phase > 0 ? '-' : '+'}${piT(Math.abs(P.phase))}$.`,
          ),
        ],
        `(lambda L,R: L if (simplify(${P.py('L')}-(${P.cpy}))==0 and simplify(${P.py('R')}-(${P.cpy}))==0 and ${P.py('(L+R)/2')} ${gt ? '>' : '<'} ${P.cpy}) else 99)(${piPy(L)},${piPy(R)})`,
        piPy(L),
      );
    },
  },
};

interface Phase {
  tex: string;
  c: string;
  cpy: string;
  aux: string;
  simple: string;
  sv: string;
  targ: string;
  phase: number;
  /** x-interval for ">" (L, R) */
  L: number;
  R: number;
  tL: (gt: boolean) => number;
  tR: (gt: boolean) => number;
  py: (z: string) => string;
}
/** a sin x + b cos x = c problems; L, R: solution of ">" in x (units) */
const mkPhase = (
  tex: string,
  c: string,
  cpy: string,
  aux: string,
  simple: string,
  sv: string,
  targ: string,
  phase: number,
  tLgt: number,
  tRgt: number,
  pyF: (z: string) => string,
): Phase => ({
  tex,
  c,
  cpy,
  aux,
  simple,
  sv,
  targ,
  phase,
  L: tLgt - phase,
  R: tRgt - phase,
  tL: (gt) => (gt ? tLgt : tRgt),
  tR: (gt) => (gt ? tRgt : tLgt + 2 * U),
  py: pyF,
});
const PHASE: Phase[] = [
  mkPhase(
    '\\sin x-\\cos x',
    '0',
    '0',
    '\\sqrt2\\sin\\left(x-\\frac{\\pi}{4}\\right)',
    '\\sin t',
    '0',
    'x-\\frac{\\pi}{4}',
    -18,
    0,
    U,
    (z) => `sin(${z})-cos(${z})`,
  ),
  mkPhase(
    '\\sin x+\\cos x',
    '1',
    '1',
    '\\sqrt2\\sin\\left(x+\\frac{\\pi}{4}\\right)',
    '\\sin t',
    '\\frac{\\sqrt2}{2}',
    'x+\\frac{\\pi}{4}',
    18,
    18,
    54,
    (z) => `sin(${z})+cos(${z})`,
  ),
  mkPhase(
    '\\sqrt3\\sin x+\\cos x',
    '1',
    '1',
    '2\\sin\\left(x+\\frac{\\pi}{6}\\right)',
    '\\sin t',
    '\\frac12',
    'x+\\frac{\\pi}{6}',
    12,
    12,
    60,
    (z) => `sqrt(3)*sin(${z})+cos(${z})`,
  ),
  mkPhase(
    '\\sin x-\\sqrt3\\cos x',
    '1',
    '1',
    '2\\sin\\left(x-\\frac{\\pi}{3}\\right)',
    '\\sin t',
    '\\frac12',
    'x-\\frac{\\pi}{3}',
    -24,
    12,
    60,
    (z) => `sin(${z})-sqrt(3)*cos(${z})`,
  ),
  mkPhase(
    '\\sin x+\\sqrt3\\cos x',
    '\\sqrt3',
    'sqrt(3)',
    '2\\sin\\left(x+\\frac{\\pi}{3}\\right)',
    '\\sin t',
    '\\frac{\\sqrt3}{2}',
    'x+\\frac{\\pi}{3}',
    24,
    24,
    48,
    (z) => `sin(${z})+sqrt(3)*cos(${z})`,
  ),
  mkPhase(
    '\\sin x+\\cos x',
    '-1',
    '-1',
    '\\sqrt2\\sin\\left(x+\\frac{\\pi}{4}\\right)',
    '\\sin t',
    '-\\frac{\\sqrt2}{2}',
    'x+\\frac{\\pi}{4}',
    18,
    -18,
    90,
    (z) => `sin(${z})+cos(${z})`,
  ),
  mkPhase(
    '\\sqrt3\\sin x-\\cos x',
    '1',
    '1',
    '2\\sin\\left(x-\\frac{\\pi}{6}\\right)',
    '\\sin t',
    '\\frac12',
    'x-\\frac{\\pi}{6}',
    -12,
    12,
    60,
    (z) => `sqrt(3)*sin(${z})-cos(${z})`,
  ),
];

/* =====================================================================
 * Radical inequalities and harder radical equations
 * ===================================================================== */
const irrationalIneq: SkillDef = {
  id: 'g10-irrational-ineq',
  title: T(
    'Irratsional tengsizliklar va murakkabroq irratsional tenglamalar',
    'Иррациональные неравенства и более сложные иррациональные уравнения',
    'Radical inequalities and harder radical equations',
  ),
  theory: T(
    `Irratsional tengsizlik va tenglamalarda birinchi qadam — aniqlanish sohasi: juft darajali ildiz ostidagi ifoda manfiy bo'lmasligi kerak. Asosiy ekvivalent o'tishlar. 1) $\\sqrt{f}<g$ $\\iff$ $f\\ge0$, $g>0$, $f<g^2$ (o'ng tomon musbat bo'lmasa, yechim yo'q). 2) $\\sqrt{f}>g$ $\\iff$ $\\begin{cases}g<0\\\\f\\ge0\\end{cases}$ yoki $\\begin{cases}g\\ge0\\\\f>g^2\\end{cases}$ — ikki holat birlashtiriladi; ko'p uchraydigan xato — $g<0$ holatini tashlab yuborish. 3) $\\sqrt f<\\sqrt g$ $\\iff$ $0\\le f<g$. 4) $\\sqrt f\\ge c$ ($c<0$) — butun aniqlanish sohasi, $\\sqrt f<c$ ($c\\le0$) — yechim yo'q. Kvadratga ko'tarish faqat ikkala tomon nomanfiy bo'lganda ekvivalent! 1-misol: $\\sqrt{x+2}<x$. Shartlar: $x+2\\ge0$, $x>0$, $x+2<x^2$, ya'ni $(x-2)(x+1)>0$; javob $x>2$. 2-misol: $\\sqrt{x+7}>x+1$. $x+1<0$ va $x\\ge-7$ bo'lsa — $[-7;-1)$; $x+1\\ge0$ bo'lsa $x+7>x^2+2x+1$, $x^2+x-6<0$, $-3<x<2$, ya'ni $[-1;2)$. Javob: $[-7;2)$. Ko'paytma ko'rinishidagi ifodalar: $(x-3)\\sqrt{x-5}=0$ — $x=3$ aniqlanish sohasiga kirmaydi ($3-5<0$), yagona ildiz $x=5$; $(x-1)\\sqrt{4-x}\\ge0$ — $x=4$ (ildiz nolga teng) va $1\\le x\\le4$. Almashtirish: $x^2-3x+\\sqrt{x^2-3x+5}=7$ da $t=\\sqrt{x^2-3x+5}\\ge0$: $t^2+t-12=0$, $t=3$ ($t=-4$ chet), so'ng $x^2-3x-4=0$, $x=4$ yoki $x=-1$. Ildizlar yig'indisi monoton: $\\sqrt{x+1}+\\sqrt{x+6}$ o'suvchi, shuning uchun $\\sqrt{x+1}+\\sqrt{x+6}\\ge5$ ning yechimi $x\\ge3$. Tipik xatolar: aniqlanish sohasini tekshirmaslik; manfiy o'ng tomonda kvadratga ko'tarish; $\\sqrt f\\cdot g\\ge0$ da $g\\ge0$ deb yozib, $f=0$ nuqtalarni yo'qotish; $t<0$ ildizni olib qolish.`,
    `В иррациональных неравенствах и уравнениях первый шаг — область определения: подкоренное выражение корня чётной степени неотрицательно. Основные равносильные переходы. 1) $\\sqrt{f}<g$ $\\iff$ $f\\ge0$, $g>0$, $f<g^2$ (если правая часть не положительна, решений нет). 2) $\\sqrt{f}>g$ $\\iff$ $\\begin{cases}g<0\\\\f\\ge0\\end{cases}$ или $\\begin{cases}g\\ge0\\\\f>g^2\\end{cases}$ — два случая объединяются; частая ошибка — потерять случай $g<0$. 3) $\\sqrt f<\\sqrt g$ $\\iff$ $0\\le f<g$. 4) $\\sqrt f\\ge c$ ($c<0$) — вся область определения, $\\sqrt f<c$ ($c\\le0$) — решений нет. Возведение в квадрат равносильно, только когда обе части неотрицательны! Пример 1: $\\sqrt{x+2}<x$. Условия: $x+2\\ge0$, $x>0$, $x+2<x^2$, т.е. $(x-2)(x+1)>0$; ответ $x>2$. Пример 2: $\\sqrt{x+7}>x+1$. При $x+1<0$, $x\\ge-7$ — промежуток $[-7;-1)$; при $x+1\\ge0$: $x+7>x^2+2x+1$, $x^2+x-6<0$, $-3<x<2$, т.е. $[-1;2)$. Ответ: $[-7;2)$. Произведения: $(x-3)\\sqrt{x-5}=0$ — $x=3$ не входит в область определения ($3-5<0$), единственный корень $x=5$; $(x-1)\\sqrt{4-x}\\ge0$ — $x=4$ (корень равен нулю) и $1\\le x\\le4$. Замена: в $x^2-3x+\\sqrt{x^2-3x+5}=7$ положим $t=\\sqrt{x^2-3x+5}\\ge0$: $t^2+t-12=0$, $t=3$ ($t=-4$ посторонний), затем $x^2-3x-4=0$, $x=4$ или $x=-1$. Сумма корней монотонна: $\\sqrt{x+1}+\\sqrt{x+6}$ возрастает, поэтому решение $\\sqrt{x+1}+\\sqrt{x+6}\\ge5$ — это $x\\ge3$. Типичные ошибки: не учитывать область определения; возводить в квадрат при отрицательной правой части; в $\\sqrt f\\cdot g\\ge0$ писать только $g\\ge0$ и терять точки $f=0$; оставлять корень $t<0$.`,
    `In radical inequalities and equations the first step is the domain: the expression under an even root must be non-negative. Main equivalences. 1) $\\sqrt{f}<g$ $\\iff$ $f\\ge0$, $g>0$, $f<g^2$ (if the right side is not positive there are no solutions). 2) $\\sqrt{f}>g$ $\\iff$ $\\begin{cases}g<0\\\\f\\ge0\\end{cases}$ or $\\begin{cases}g\\ge0\\\\f>g^2\\end{cases}$ — the two cases are combined; a common mistake is to lose the case $g<0$. 3) $\\sqrt f<\\sqrt g$ $\\iff$ $0\\le f<g$. 4) $\\sqrt f\\ge c$ with $c<0$ holds on the whole domain, $\\sqrt f<c$ with $c\\le0$ never. Squaring is an equivalence only when both sides are non-negative! Example 1: $\\sqrt{x+2}<x$. Conditions: $x+2\\ge0$, $x>0$, $x+2<x^2$, i.e. $(x-2)(x+1)>0$; answer $x>2$. Example 2: $\\sqrt{x+7}>x+1$. For $x+1<0$, $x\\ge-7$ we get $[-7,-1)$; for $x+1\\ge0$: $x+7>x^2+2x+1$, $x^2+x-6<0$, $-3<x<2$, i.e. $[-1,2)$. Answer: $[-7,2)$. Products: $(x-3)\\sqrt{x-5}=0$ — $x=3$ is outside the domain ($3-5<0$), so the only root is $x=5$; $(x-1)\\sqrt{4-x}\\ge0$ — $x=4$ (the root is zero) and $1\\le x\\le4$. Substitution: in $x^2-3x+\\sqrt{x^2-3x+5}=7$ put $t=\\sqrt{x^2-3x+5}\\ge0$: $t^2+t-12=0$, $t=3$ ($t=-4$ is extraneous), then $x^2-3x-4=0$, $x=4$ or $x=-1$. Sums of roots are monotonic: $\\sqrt{x+1}+\\sqrt{x+6}$ increases, so $\\sqrt{x+1}+\\sqrt{x+6}\\ge5$ means $x\\ge3$. Typical mistakes: ignoring the domain; squaring with a negative right side; writing only $g\\ge0$ in $\\sqrt f\\cdot g\\ge0$ and losing the points where $f=0$; keeping a root $t<0$.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.int(1, 3);
        const b = r.int(-6, 6);
        const c = r.int(2, 5);
        const strict = r.int(0, 1) === 1;
        const ok = (v: number) =>
          a * v + b >= 0 && (strict ? Math.sqrt(a * v + b) < c : Math.sqrt(a * v + b) <= c);
        const lo = Math.ceil(-b / a) - 2;
        const hi = Math.floor((c * c - b) / a) + 2;
        const sol: number[] = [];
        for (let v = lo; v <= hi; v++) if (ok(v)) sol.push(v);
        const rel = strict ? '<' : '\\le';
        const f = lin(a, b);
        return num(
          T(
            `$\\sqrt{${f}} ${rel} ${c}$ tengsizlik nechta butun yechimga ega?`,
            `Сколько целых решений имеет неравенство $\\sqrt{${f}} ${rel} ${c}$?`,
            `How many integer solutions does $\\sqrt{${f}} ${rel} ${c}$ have?`,
          ),
          sol.length,
          [
            T(
              `Aniqlanish sohasi: $${f}\\ge0$. Ikkala tomon nomanfiy — kvadratga ko'taramiz: $${f} ${rel} ${c * c}$.`,
              `ОДЗ: $${f}\\ge0$. Обе части неотрицательны — возводим в квадрат: $${f} ${rel} ${c * c}$.`,
              `Domain: $${f}\\ge0$. Both sides are non-negative, so square: $${f} ${rel} ${c * c}$.`,
            ),
            T(
              `Demak $0\\le ${f} ${rel} ${c * c}$, ya'ni $${frac(-b, a)}\\le x ${rel} ${frac(c * c - b, a)}$.`,
              `Итак, $0\\le ${f} ${rel} ${c * c}$, т.е. $${frac(-b, a)}\\le x ${rel} ${frac(c * c - b, a)}$.`,
              `So $0\\le ${f} ${rel} ${c * c}$, i.e. $${frac(-b, a)}\\le x ${rel} ${frac(c * c - b, a)}$.`,
            ),
            T(
              `Butun yechimlar: $${sol[0]}$ dan $${sol[sol.length - 1]}$ gacha — $${sol.length}$ ta.`,
              `Целые решения: от $${sol[0]}$ до $${sol[sol.length - 1]}$ — $${sol.length}$.`,
              `Integer solutions from $${sol[0]}$ to $${sol[sol.length - 1]}$ — ${sol.length} of them.`,
            ),
          ],
          [
            T(
              `Avval aniqlanish sohasi: $${f}\\ge0$, ya'ni $x\\ge${frac(-b, a)}$.`,
              `Сначала ОДЗ: $${f}\\ge0$, т. е. $x\\ge${frac(-b, a)}$.`,
              `First the domain: $${f}\\ge0$, i.e. $x\\ge${frac(-b, a)}$.`,
            ),
            T(
              `O'ng tomon $${c}$ musbat — kvadratga ko'taring: $${f} ${rel} ${c * c}$.`,
              `Правая часть $${c}$ положительна — возведите в квадрат: $${f} ${rel} ${c * c}$.`,
              `The right side $${c}$ is positive, so square: $${f} ${rel} ${c * c}$.`,
            ),
            T(
              `$${frac(-b, a)}\\le x ${rel} ${frac(c * c - b, a)}$ — oraliqdagi butun sonlarni sanang.`,
              `$${frac(-b, a)}\\le x ${rel} ${frac(c * c - b, a)}$ — сосчитайте целые числа в промежутке.`,
              `$${frac(-b, a)}\\le x ${rel} ${frac(c * c - b, a)}$ — count the integers in it.`,
            ),
          ],
          `[(${a}*v${sN(b)}>=0 and sqrt(${a}*v${sN(b)}) ${strict ? '<' : '<='} ${c}) for v in [${ints(lo, hi)}]].count(True)`,
        );
      }
      if (kind === 1) {
        const a = r.int(-6, 6);
        const c = r.pick([-3, -2, -1, 0, 1, 2, 3, 4]);
        const strict = r.int(0, 1) === 1 || c < 0;
        const rel = strict ? '>' : '\\ge';
        const ok = (v: number) =>
          v - a >= 0 && (strict ? Math.sqrt(v - a) > c : Math.sqrt(v - a) >= c);
        let ans = a;
        while (!ok(ans)) ans++;
        const f = lin(1, -a);
        return num(
          T(
            `$\\sqrt{${f}} ${rel} ${c}$ tengsizlikning eng kichik butun yechimini toping.`,
            `Найдите наименьшее целое решение неравенства $\\sqrt{${f}} ${rel} ${c}$.`,
            `Find the smallest integer solution of $\\sqrt{${f}} ${rel} ${c}$.`,
          ),
          ans,
          c < 0
            ? [
                T(
                  `O'ng tomon manfiy, ildiz esa doim nomanfiy — tengsizlik butun aniqlanish sohasida bajariladi.`,
                  'Правая часть отрицательна, а корень всегда неотрицателен — неравенство верно на всей ОДЗ.',
                  'The right side is negative and a root is never negative — the inequality holds on the whole domain.',
                ),
                S(`$${f}\\ge0 \\Rightarrow x\\ge ${a}$`),
                T(
                  `Eng kichik butun yechim: $${ans}$.`,
                  `Наименьшее целое решение: $${ans}$.`,
                  `The smallest integer solution is $${ans}$.`,
                ),
              ]
            : [
                T(
                  `Ikkala tomon nomanfiy — kvadratga ko'taramiz: $${f} ${rel} ${c * c}$ (bu $${f}\\ge0$ ni ham ta'minlaydi${c === 0 && !strict ? '' : ''}).`,
                  `Обе части неотрицательны — возводим в квадрат: $${f} ${rel} ${c * c}$ (это обеспечивает и $${f}\\ge0$).`,
                  `Both sides are non-negative — square: $${f} ${rel} ${c * c}$ (which also guarantees $${f}\\ge0$).`,
                ),
                S(`$x ${rel} ${a + c * c}$`),
                T(
                  `Eng kichik butun yechim: $${ans}$.`,
                  `Наименьшее целое решение: $${ans}$.`,
                  `The smallest integer solution is $${ans}$.`,
                ),
              ],
          [
            T(
              `Aniqlanish sohasi: $${f}\\ge0$, ya'ni $x\\ge${a}$.`,
              `ОДЗ: $${f}\\ge0$, т. е. $x\\ge${a}$.`,
              `Domain: $${f}\\ge0$, i.e. $x\\ge${a}$.`,
            ),
            c < 0
              ? T(
                  `O'ng tomon $${c}$ manfiy, ildiz esa manfiy bo'lmaydi — sohadagi har bir $x$ yechim.`,
                  `Правая часть $${c}$ отрицательна, а корень не бывает отрицательным — подходит любой $x$ из ОДЗ.`,
                  `The right side $${c}$ is negative and a root is never negative — every $x$ of the domain works.`,
                )
              : T(
                  `O'ng tomon $${c}\\ge0$ — kvadratga ko'taring: $${f} ${rel} ${c * c}$.`,
                  `Правая часть $${c}\\ge0$ — возведите в квадрат: $${f} ${rel} ${c * c}$.`,
                  `The right side $${c}\\ge0$, so square: $${f} ${rel} ${c * c}$.`,
                ),
            c < 0
              ? S(`$x\\ge${a}$`)
              : T(
                  `$x ${rel} ${a + c * c}$ — ${strict ? "tengsizlik qat'iy, chegara kirmaydi" : 'chegara ham kiradi'}.`,
                  `$x ${rel} ${a + c * c}$ — ${strict ? 'неравенство строгое, граница не входит' : 'граница входит'}.`,
                  `$x ${rel} ${a + c * c}$ — ${strict ? 'the inequality is strict, the boundary is excluded' : 'the boundary is included'}.`,
                ),
          ],
          `Min(*[v for v in [${ints(a, a + 20)}] if v${sN(-a)}>=0 and sqrt(v${sN(-a)}) ${strict ? '>' : '>='} ${c}])`,
        );
      }
      const q = r.int(-6, 6);
      const p = q + r.nz(-5, 5);
      const both = p > q;
      const sum = both ? p + q : q;
      const f = lin(1, -q);
      return num(
        T(
          `$${px(p)}\\sqrt{${f}}=0$ tenglama ildizlarining yig'indisini toping.`,
          `Найдите сумму корней уравнения $${px(p)}\\sqrt{${f}}=0$.`,
          `Find the sum of the roots of $${px(p)}\\sqrt{${f}}=0$.`,
        ),
        sum,
        [
          T(
            `Aniqlanish sohasi: $${f}\\ge0$${q === 0 ? '' : `, ya'ni $x\\ge${q}$`}.`,
            `ОДЗ: $${f}\\ge0$${q === 0 ? '' : `, т.е. $x\\ge${q}$`}.`,
            `Domain: $${f}\\ge0$${q === 0 ? '' : `, i.e. $x\\ge${q}$`}.`,
          ),
          T(
            `Ko'paytma nolga teng: $x=${p}$ yoki $x=${q}$.`,
            `Произведение равно нулю: $x=${p}$ или $x=${q}$.`,
            `A product is zero: $x=${p}$ or $x=${q}$.`,
          ),
          both
            ? T(
                `Ikkala son ham sohaga tegishli. Yig'indi: $${p}${sN(q)}=${sum}$.`,
                `Оба числа входят в ОДЗ. Сумма: $${p}${sN(q)}=${sum}$.`,
                `Both numbers are in the domain. Sum: $${p}${sN(q)}=${sum}$.`,
              )
            : T(
                `$x=${p}$ da $${q === 0 ? p : `${p}${sN(-q)}`}<0$ — ildiz ma'noga ega emas. Yagona ildiz $x=${q}$, yig'indi $${sum}$.`,
                `При $x=${p}$: $${q === 0 ? p : `${p}${sN(-q)}`}<0$ — корень не определён. Единственный корень $x=${q}$, сумма $${sum}$.`,
                `At $x=${p}$: $${q === 0 ? p : `${p}${sN(-q)}`}<0$ — the square root is not defined there. The only root is $x=${q}$, sum $${sum}$.`,
              ),
        ],
        [
          T(
            `Ko'paytma nolga teng, agar ko'paytuvchilardan biri nolga teng bo'lsa va ikkinchisi ma'noga ega bo'lsa: soha $${f}\\ge0$.`,
            `Произведение равно нулю, если один множитель равен нулю, а другой при этом имеет смысл: ОДЗ $${f}\\ge0$.`,
            `A product is zero when one factor is zero and the other makes sense: the domain is $${f}\\ge0$.`,
          ),
          T(
            `Nomzodlar $${px(p)}=0$ va $${f}=0$ dan chiqadi; har birini soha bilan tekshiring.`,
            `Кандидаты получаются из $${px(p)}=0$ и $${f}=0$; проверьте каждого по ОДЗ.`,
            `The candidates come from $${px(p)}=0$ and $${f}=0$; check each against the domain.`,
          ),
          T(
            `$x=${p}$ da ildiz ostida $${p - q}$ — ${both ? "ma'noga ega" : 'manfiy, bu nuqta ildiz emas'}.`,
            `При $x=${p}$ под корнем $${p - q}$ — ${both ? 'корень определён' : 'отрицательно, это не корень'}.`,
            `At $x=${p}$ the radicand is $${p - q}$ — ${both ? 'defined' : 'negative, so it is not a root'}.`,
          ),
        ],
        `(lambda L: L[0]+(L[1] if L[1:] else 0))([v for v in [${q},${p}] if v${sN(-q)}>=0])`,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        // smallest integer solution of sqrt(x + a) < x - b
        for (;;) {
          const a = r.int(-4, 12);
          const b = r.int(-4, 6);
          const ok = (v: number) => v + a >= 0 && v - b > 0 && Math.sqrt(v + a) < v - b - 1e-12;
          let v0 = -30;
          while (v0 < 60 && !ok(v0)) v0++;
          if (v0 >= 60) continue;
          const f = lin(1, a);
          const g = lin(1, -b);
          return num(
            T(
              `$\\sqrt{${f}}<${g}$ tengsizlikning eng kichik butun yechimini toping.`,
              `Найдите наименьшее целое решение неравенства $\\sqrt{${f}}<${g}$.`,
              `Find the smallest integer solution of $\\sqrt{${f}}<${g}$.`,
            ),
            v0,
            [
              T(
                `Shartlar: $${f}\\ge0$, $${g}>0$ va $${f}<(${g})^2$.`,
                `Условия: $${f}\\ge0$, $${g}>0$ и $${f}<(${g})^2$.`,
                `Conditions: $${f}\\ge0$, $${g}>0$ and $${f}<(${g})^2$.`,
              ),
              T(
                `Uchinchisi: $${poly([1, 'x^2'], [-(2 * b + 1), 'x'], [b * b - a, ''])}>0$; u $x\\ge${-a}$ va $x>${b}$ shartlar bilan birga olinadi.`,
                `Третье: $${poly([1, 'x^2'], [-(2 * b + 1), 'x'], [b * b - a, ''])}>0$; его берём вместе с $x\\ge${-a}$ и $x>${b}$.`,
                `The third: $${poly([1, 'x^2'], [-(2 * b + 1), 'x'], [b * b - a, ''])}>0$, taken together with $x\\ge${-a}$ and $x>${b}$.`,
              ),
              T(
                `Butun sonlarni tekshiramiz: $x=${v0}$ da $\\sqrt{${v0 + a}}<${v0 - b}$ — to'g'ri${v0 - 1 + a >= 0 ? `, $x=${v0 - 1}$ da esa yo'q` : ''}.`,
                `Проверяем целые числа: при $x=${v0}$ $\\sqrt{${v0 + a}}<${v0 - b}$ — верно${v0 - 1 + a >= 0 ? `, а при $x=${v0 - 1}$ — нет` : ''}.`,
                `Checking integers: at $x=${v0}$, $\\sqrt{${v0 + a}}<${v0 - b}$ holds${v0 - 1 + a >= 0 ? `, at $x=${v0 - 1}$ it does not` : ''}.`,
              ),
            ],
            [
              T(
                `O'ng tomon $${g}$ musbat bo'lishi shart ($x>${b}$), ildiz ostida esa $${f}\\ge0$.`,
                `Правая часть $${g}$ обязана быть положительной ($x>${b}$), а под корнем $${f}\\ge0$.`,
                `The right side $${g}$ must be positive ($x>${b}$), and the radicand $${f}\\ge0$.`,
              ),
              T(
                `Shu shartda kvadratga ko'taring: $${f}<(${g})^2$, ya'ni $${poly([1, 'x^2'], [-(2 * b + 1), 'x'], [b * b - a, ''])}>0$.`,
                `При этом условии возведите в квадрат: $${f}<(${g})^2$, т. е. $${poly([1, 'x^2'], [-(2 * b + 1), 'x'], [b * b - a, ''])}>0$.`,
                `Under that condition square: $${f}<(${g})^2$, i.e. $${poly([1, 'x^2'], [-(2 * b + 1), 'x'], [b * b - a, ''])}>0$.`,
              ),
              T(
                `$x>${b}$ va $x\\ge${-a}$ bilan birga butun sonlarni $x=${Math.max(b + 1, -a)}$ dan boshlab tekshiring.`,
                `Вместе с $x>${b}$ и $x\\ge${-a}$ проверяйте целые числа, начиная с $x=${Math.max(b + 1, -a)}$.`,
                `Together with $x>${b}$ and $x\\ge${-a}$, test integers starting from $x=${Math.max(b + 1, -a)}$.`,
              ),
            ],
            `Min(*[v for v in [${ints(v0 - 8, v0 + 8)}] if v${sN(a)}>=0 and v${sN(-b)}>0 and sqrt(v${sN(a)}) < v${sN(-b)}])`,
          );
        }
      }
      if (kind === 1) {
        // sqrt(x + a) > x + b: integers satisfying
        for (;;) {
          const a = r.int(-3, 10);
          const b = r.int(-4, 4);
          const ok = (v: number) => v + a >= 0 && Math.sqrt(v + a) > v + b + 1e-12;
          const sol: number[] = [];
          for (let v = -15; v <= 30; v++) if (ok(v)) sol.push(v);
          if (sol.length < 2 || sol.length > 20) continue;
          const f = lin(1, a);
          const g = lin(1, b);
          return num(
            T(
              `$\\sqrt{${f}}>${g}$ tengsizlik nechta butun yechimga ega?`,
              `Сколько целых решений имеет неравенство $\\sqrt{${f}}>${g}$?`,
              `How many integer solutions does $\\sqrt{${f}}>${g}$ have?`,
            ),
            sol.length,
            [
              T(
                `1-holat: $${g}<0$ va $${f}\\ge0$ — tengsizlik o'z-o'zidan bajariladi: ${-a < -b ? `$${-a}\\le x<${-b}$` : "bunday $x$ yo'q"}.`,
                `Случай 1: $${g}<0$ и $${f}\\ge0$ — неравенство выполняется автоматически: ${-a < -b ? `$${-a}\\le x<${-b}$` : 'таких $x$ нет'}.`,
                `Case 1: $${g}<0$ and $${f}\\ge0$ — the inequality holds automatically: ${-a < -b ? `$${-a}\\le x<${-b}$` : 'no such $x$'}.`,
              ),
              T(
                `2-holat: $${g}\\ge0$, kvadratga ko'taramiz: $${poly([1, 'x^2'], [2 * b - 1, 'x'], [b * b - a, ''])}<0$.`,
                `Случай 2: $${g}\\ge0$, возводим в квадрат: $${poly([1, 'x^2'], [2 * b - 1, 'x'], [b * b - a, ''])}<0$.`,
                `Case 2: $${g}\\ge0$; squaring: $${poly([1, 'x^2'], [2 * b - 1, 'x'], [b * b - a, ''])}<0$.`,
              ),
              T(
                `Ikki holatni birlashtirib, butun yechimlar: $${sol.join(';\\ ')}$ — $${sol.length}$ ta.`,
                `Объединяя оба случая, целые решения: $${sol.join(';\\ ')}$ — $${sol.length}$.`,
                `Combining both cases, the integer solutions are $${sol.join(',\\ ')}$ — ${sol.length}.`,
              ),
            ],
            [
              T(
                `O'ng tomon $${g}$ manfiy bo'lishi mumkin: $${g}<0$, $${f}\\ge0$ holatini alohida ko'ring.`,
                `Правая часть $${g}$ может быть отрицательной: случай $${g}<0$, $${f}\\ge0$ рассмотрите отдельно.`,
                `The right side $${g}$ can be negative: treat the case $${g}<0$, $${f}\\ge0$ separately.`,
              ),
              T(
                `$${g}\\ge0$ bo'lganda kvadratga ko'taring: $${f}>(${g})^2$.`,
                `При $${g}\\ge0$ возведите в квадрат: $${f}>(${g})^2$.`,
                `For $${g}\\ge0$ square both sides: $${f}>(${g})^2$.`,
              ),
              T(
                `1-holat: ${-a < -b ? `$${-a}\\le x<${-b}$` : "yechim yo'q"}; 2-holat: $${poly([1, 'x^2'], [2 * b - 1, 'x'], [b * b - a, ''])}<0$, $x\\ge${-b}$ — birlashtiring.`,
                `Случай 1: ${-a < -b ? `$${-a}\\le x<${-b}$` : 'решений нет'}; случай 2: $${poly([1, 'x^2'], [2 * b - 1, 'x'], [b * b - a, ''])}<0$, $x\\ge${-b}$ — объедините.`,
                `Case 1: ${-a < -b ? `$${-a}\\le x<${-b}$` : 'no solutions'}; case 2: $${poly([1, 'x^2'], [2 * b - 1, 'x'], [b * b - a, ''])}<0$, $x\\ge${-b}$ — combine them.`,
              ),
            ],
            `[(v${sN(a)}>=0 and sqrt(v${sN(a)}) > v${sN(b)}) for v in [${ints(sol[0]! - 3, sol[sol.length - 1]! + 3)}]].count(True)`,
          );
        }
      }
      for (;;) {
        const c = r.int(1, 3);
        const a = c + r.int(1, 3);
        const b = r.int(-6, 6);
        const d = r.int(-6, 12);
        const ok = (v: number) => a * v + b >= 0 && a * v + b <= c * v + d;
        const sol: number[] = [];
        for (let v = -20; v <= 30; v++) if (ok(v)) sol.push(v);
        if (sol.length < 2 || sol.length > 20) continue;
        const f = lin(a, b);
        const g = lin(c, d);
        return num(
          T(
            `$\\sqrt{${f}}\\le\\sqrt{${g}}$ tengsizlik nechta butun yechimga ega?`,
            `Сколько целых решений имеет неравенство $\\sqrt{${f}}\\le\\sqrt{${g}}$?`,
            `How many integer solutions does $\\sqrt{${f}}\\le\\sqrt{${g}}$ have?`,
          ),
          sol.length,
          [
            T(
              `$\\sqrt f\\le\\sqrt g \\iff 0\\le f\\le g$: $0\\le ${f}\\le ${g}$.`,
              `$\\sqrt f\\le\\sqrt g \\iff 0\\le f\\le g$: $0\\le ${f}\\le ${g}$.`,
              `$\\sqrt f\\le\\sqrt g \\iff 0\\le f\\le g$: $0\\le ${f}\\le ${g}$.`,
            ),
            S(
              `$x\\ge ${frac(-b, a)}$, $${cv(a - c === 1 ? '' : a - c, 'x')}\\le ${d - b}${a - c === 1 ? '' : ` \\Rightarrow x\\le ${frac(d - b, a - c)}`}$`,
            ),
            T(
              `Butun yechimlar: $${sol[0]}$ dan $${sol[sol.length - 1]}$ gacha — $${sol.length}$ ta.`,
              `Целые решения: от $${sol[0]}$ до $${sol[sol.length - 1]}$ — $${sol.length}$.`,
              `Integer solutions from $${sol[0]}$ to $${sol[sol.length - 1]}$ — ${sol.length}.`,
            ),
          ],
          [
            T(
              `Ikkala tomon ham ildiz — kvadratga ko'taring: $0\\le ${f}\\le ${g}$.`,
              `Обе части — корни, возведите в квадрат: $0\\le ${f}\\le ${g}$.`,
              `Both sides are roots, so square: $0\\le ${f}\\le ${g}$.`,
            ),
            T(
              `Kichik tomondagi ildiz ostida $${f}\\ge0$, ya'ni $x\\ge ${frac(-b, a)}$.`,
              `Под корнем меньшей части $${f}\\ge0$, т. е. $x\\ge ${frac(-b, a)}$.`,
              `The radicand on the smaller side: $${f}\\ge0$, i.e. $x\\ge ${frac(-b, a)}$.`,
            ),
            T(
              `$${f}\\le ${g}$ dan $${cv(a - c, 'x')}\\le ${d - b}$ — ikki tomonlama tengsizlikning butun yechimlarini sanang.`,
              `Из $${f}\\le ${g}$: $${cv(a - c, 'x')}\\le ${d - b}$ — посчитайте целые решения двойного неравенства.`,
              `From $${f}\\le ${g}$: $${cv(a - c, 'x')}\\le ${d - b}$ — count the integer solutions of the double inequality.`,
            ),
          ],
          `[(${a}*v${sN(b)}>=0 and ${c}*v${sN(d)}>=0 and sqrt(${a}*v${sN(b)}) <= sqrt(${c}*v${sN(d)})) for v in [${ints(sol[0]! - 3, sol[sol.length - 1]! + 3)}]].count(True)`,
        );
      }
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        for (;;) {
          const p = r.int(-6, 6);
          const q = r.int(-6, 6);
          if (p === q) continue;
          const variant = r.int(0, 1); // 0: (x-p)√(q-x) ≥ 0 ; 1: (x-p)√(x-q) ≤ 0
          const ok = (v: number) =>
            variant === 0
              ? q - v >= 0 && (v - p) * Math.sqrt(q - v) >= 0
              : v - q >= 0 && (v - p) * Math.sqrt(v - q) <= 0;
          const sol: number[] = [];
          for (let v = -15; v <= 15; v++) if (ok(v)) sol.push(v);
          const e =
            variant === 0
              ? `${px(p)}\\sqrt{${poly([q, ''], [-1, 'x'])}}\\ge0`
              : `${px(p)}\\sqrt{${lin(1, -q)}}\\le0`;
          const lone = variant === 0 ? p > q : p < q;
          return num(
            T(
              `$${e}$ tengsizlik nechta butun yechimga ega?`,
              `Сколько целых решений имеет неравенство $${e}$?`,
              `How many integer solutions does $${e}$ have?`,
            ),
            sol.length,
            [
              T(
                `Aniqlanish sohasi: $x${variant === 0 ? '\\le' : '\\ge'}${q}$. $x=${q}$ da ildiz nolga teng — tengsizlik bajariladi.`,
                `ОДЗ: $x${variant === 0 ? '\\le' : '\\ge'}${q}$. При $x=${q}$ корень равен нулю — неравенство выполнено.`,
                `Domain: $x${variant === 0 ? '\\le' : '\\ge'}${q}$. At $x=${q}$ the root is zero, so the inequality holds.`,
              ),
              T(
                `Qolgan nuqtalarda ildiz musbat, demak $${lin(1, -p)}${variant === 0 ? '\\ge' : '\\le'}0$, ya'ni $x${variant === 0 ? '\\ge' : '\\le'}${p}$.`,
                `В остальных точках корень положителен, значит, $${lin(1, -p)}${variant === 0 ? '\\ge' : '\\le'}0$, т.е. $x${variant === 0 ? '\\ge' : '\\le'}${p}$.`,
                `Elsewhere the root is positive, so $${lin(1, -p)}${variant === 0 ? '\\ge' : '\\le'}0$, i.e. $x${variant === 0 ? '\\ge' : '\\le'}${p}$.`,
              ),
              lone
                ? T(
                    `Bu soha bilan kesishmaydi, shuning uchun yechim faqat $x=${q}$ — $1$ ta.`,
                    `С ОДЗ это не пересекается, поэтому решение только $x=${q}$ — одно.`,
                    `That does not meet the domain, so the only solution is $x=${q}$ — one.`,
                  )
                : T(
                    `Yechim: $${variant === 0 ? `[${p}; ${q}]` : `[${q}; ${p}]`}$, butun sonlar — $${sol.length}$ ta.`,
                    `Решение: $${variant === 0 ? `[${p}; ${q}]` : `[${q}; ${p}]`}$, целых чисел — $${sol.length}$.`,
                    `Solution: $${variant === 0 ? `[${p}, ${q}]` : `[${q}, ${p}]`}$, which has ${sol.length} integers.`,
                  ),
            ],
            [
              T(
                `Avval aniqlanish sohasi: $x${variant === 0 ? '\\le' : '\\ge'}${q}$.`,
                `Сначала ОДЗ: $x${variant === 0 ? '\\le' : '\\ge'}${q}$.`,
                `First the domain: $x${variant === 0 ? '\\le' : '\\ge'}${q}$.`,
              ),
              T(
                `$x=${q}$ da ildiz nolga teng — bu nuqtani alohida tekshiring.`,
                `При $x=${q}$ корень равен нулю — проверьте эту точку отдельно.`,
                `At $x=${q}$ the root is zero — check that point separately.`,
              ),
              T(
                `Qolgan nuqtalarda ildiz musbat, shart $${lin(1, -p)}${variant === 0 ? '\\ge' : '\\le'}0$ ga keladi.`,
                `В остальных точках корень положителен, условие сводится к $${lin(1, -p)}${variant === 0 ? '\\ge' : '\\le'}0$.`,
                `Elsewhere the root is positive, so the condition becomes $${lin(1, -p)}${variant === 0 ? '\\ge' : '\\le'}0$.`,
              ),
            ],
            variant === 0
              ? `[(${q}-v>=0 and (v${sN(-p)})*sqrt(${q}-v)>=0) for v in [${ints(-15, 15)}]].count(True)`
              : `[(v${sN(-q)}>=0 and (v${sN(-p)})*sqrt(v${sN(-q)})<=0) for v in [${ints(-15, 15)}]].count(True)`,
          );
        }
      }
      if (kind === 1) {
        for (;;) {
          const t0 = r.int(1, 5);
          const u = r.int(-6, 6);
          const v = r.int(-6, 6);
          if (u === v) continue;
          const p = -(u + v);
          const q = u * v + t0 * t0;
          const rr = t0 * (t0 + 1) - q;
          const big = Math.max(u, v);
          const inner = poly([1, 'x^2'], [p, 'x']);
          const rad = poly([1, 'x^2'], [p, 'x'], [q, '']);
          const lhs = `${inner}+\\sqrt{${rad}}`;
          if (inner === '0') continue;
          return num(
            T(
              `$${lhs}=${rr}$ tenglamaning katta ildizini toping.`,
              `Найдите больший корень уравнения $${lhs}=${rr}$.`,
              `Find the larger root of $${lhs}=${rr}$.`,
            ),
            big,
            [
              T(
                `$t=\\sqrt{${rad}}\\ge0$, u holda $${inner}=t^2${sN(-q)}$: $t^2+t${sN(-q - rr)}=0$.`,
                `$t=\\sqrt{${rad}}\\ge0$, тогда $${inner}=t^2${sN(-q)}$: $t^2+t${sN(-q - rr)}=0$.`,
                `Let $t=\\sqrt{${rad}}\\ge0$; then $${inner}=t^2${sN(-q)}$: $t^2+t${sN(-q - rr)}=0$.`,
              ),
              T(
                `$t=${t0}$ yoki $t=${-t0 - 1}$; manfiy $t$ chet ildiz.`,
                `$t=${t0}$ или $t=${-t0 - 1}$; отрицательное $t$ — постороннее.`,
                `$t=${t0}$ or $t=${-t0 - 1}$; the negative $t$ is extraneous.`,
              ),
              T(
                `$${rad}=${t0 * t0}$: $${poly([1, 'x^2'], [p, 'x'], [q - t0 * t0, ''])}=0$, $x=${u}$ yoki $x=${v}$. Katta ildiz: $${big}$.`,
                `$${rad}=${t0 * t0}$: $${poly([1, 'x^2'], [p, 'x'], [q - t0 * t0, ''])}=0$, $x=${u}$ или $x=${v}$. Больший корень: $${big}$.`,
                `$${rad}=${t0 * t0}$: $${poly([1, 'x^2'], [p, 'x'], [q - t0 * t0, ''])}=0$, $x=${u}$ or $x=${v}$. The larger root is $${big}$.`,
              ),
            ],
            [
              T(
                `Ildiz ostidagi $${rad}$ tashqaridagi $${inner}$ dan $${q}$ ga farq qiladi.`,
                `Подкоренное $${rad}$ отличается от $${inner}$ вне корня на $${q}$.`,
                `The radicand $${rad}$ differs from the outside part $${inner}$ by $${q}$.`,
              ),
              T(
                `$t=\\sqrt{${rad}}\\ge0$ deb belgilang: $t^2+t${sN(-q - rr)}=0$.`,
                `Обозначьте $t=\\sqrt{${rad}}\\ge0$: $t^2+t${sN(-q - rr)}=0$.`,
                `Let $t=\\sqrt{${rad}}\\ge0$: $t^2+t${sN(-q - rr)}=0$.`,
              ),
              T(
                `$t=${-t0 - 1}<0$ ni tashlang; $t=${t0}$ dan $${rad}=${t0 * t0}$.`,
                `Отбросьте $t=${-t0 - 1}<0$; из $t=${t0}$: $${rad}=${t0 * t0}$.`,
                `Discard $t=${-t0 - 1}<0$; $t=${t0}$ gives $${rad}=${t0 * t0}$.`,
              ),
            ],
            `Max(*[v for v in [${ints(-12, 12)}] if v**2${sN(p)}*v${sN(q)}>=0 and v**2${sN(p)}*v+sqrt(v**2${sN(p)}*v${sN(q)})==${rr}])`,
          );
        }
      }
      for (;;) {
        const a = r.int(-4, 6);
        const b = a + r.int(2, 9);
        const c = r.int(3, 8);
        const strict = r.int(0, 1) === 1;
        const ok = (v: number) =>
          v + a >= 0 &&
          v + b >= 0 &&
          (strict
            ? Math.sqrt(v + a) + Math.sqrt(v + b) > c + 1e-12
            : Math.sqrt(v + a) + Math.sqrt(v + b) >= c - 1e-12);
        let v0 = -a;
        while (v0 < 60 && !ok(v0)) v0++;
        if (v0 >= 60 || v0 === -a) continue;
        const rel = strict ? '>' : '\\ge';
        const e = `\\sqrt{${lin(1, a)}}+\\sqrt{${lin(1, b)}}`;
        return num(
          T(
            `$${e} ${rel} ${c}$ tengsizlikning eng kichik butun yechimini toping.`,
            `Найдите наименьшее целое решение неравенства $${e} ${rel} ${c}$.`,
            `Find the smallest integer solution of $${e} ${rel} ${c}$.`,
          ),
          v0,
          [
            T(
              `Aniqlanish sohasi: $x\\ge${-a}$. Chap tomon — ikki o'suvchi funksiya yig'indisi, demak u o'suvchi.`,
              `ОДЗ: $x\\ge${-a}$. Левая часть — сумма двух возрастающих функций, значит, возрастает.`,
              `Domain: $x\\ge${-a}$. The left side is a sum of two increasing functions, hence increasing.`,
            ),
            T(
              `Shuning uchun yechim $[x_0; +\\infty)$ ko'rinishida; butun nuqtalarni tekshiramiz: $x=${v0 - 1}$ da $\\sqrt{${v0 - 1 + a}}+\\sqrt{${v0 - 1 + b}}\\approx${approx(Math.sqrt(v0 - 1 + a) + Math.sqrt(v0 - 1 + b))}$.`,
              `Поэтому решение имеет вид $[x_0; +\\infty)$; проверяем целые точки: при $x=${v0 - 1}$ $\\sqrt{${v0 - 1 + a}}+\\sqrt{${v0 - 1 + b}}\\approx${approx(Math.sqrt(v0 - 1 + a) + Math.sqrt(v0 - 1 + b))}$.`,
              `So the solution is a ray $[x_0, +\\infty)$; checking integers: at $x=${v0 - 1}$, $\\sqrt{${v0 - 1 + a}}+\\sqrt{${v0 - 1 + b}}\\approx${approx(Math.sqrt(v0 - 1 + a) + Math.sqrt(v0 - 1 + b))}$.`,
            ),
            T(
              `$x=${v0}$ da $\\sqrt{${v0 + a}}+\\sqrt{${v0 + b}}\\approx${approx(Math.sqrt(v0 + a) + Math.sqrt(v0 + b))}$ — shart bajariladi. Javob: $${v0}$.`,
              `При $x=${v0}$ $\\sqrt{${v0 + a}}+\\sqrt{${v0 + b}}\\approx${approx(Math.sqrt(v0 + a) + Math.sqrt(v0 + b))}$ — условие выполнено. Ответ: $${v0}$.`,
              `At $x=${v0}$, $\\sqrt{${v0 + a}}+\\sqrt{${v0 + b}}\\approx${approx(Math.sqrt(v0 + a) + Math.sqrt(v0 + b))}$ — the condition holds. Answer: $${v0}$.`,
            ),
          ],
          [
            T(
              `Soha: $x\\ge${-a}$. $${e}$ — ikki o'suvchi ildiz yig'indisi: u o'suvchimi, kamayuvchimi?`,
              `ОДЗ: $x\\ge${-a}$. $${e}$ — сумма двух возрастающих корней: она возрастает или убывает?`,
              `Domain: $x\\ge${-a}$. $${e}$ is a sum of two increasing roots: is it increasing or decreasing?`,
            ),
            T(
              `O'suvchi funksiya uchun yechim — nur; $x=${-a}$ dan boshlab butun nuqtalarda qiymatni $${c}$ bilan solishtiring.`,
              `Для возрастающей функции решение — луч; начиная с $x=${-a}$, сравнивайте значение в целых точках с $${c}$.`,
              `For an increasing function the solution is a ray; from $x=${-a}$ on, compare the value at each integer with $${c}$.`,
            ),
            T(
              `$x=${v0 - 1}$ da $\\sqrt{${v0 - 1 + a}}+\\sqrt{${v0 - 1 + b}}\\approx${approx(Math.sqrt(v0 - 1 + a) + Math.sqrt(v0 - 1 + b))}$ — hali yetmaydi.`,
              `При $x=${v0 - 1}$: $\\sqrt{${v0 - 1 + a}}+\\sqrt{${v0 - 1 + b}}\\approx${approx(Math.sqrt(v0 - 1 + a) + Math.sqrt(v0 - 1 + b))}$ — ещё мало.`,
              `At $x=${v0 - 1}$: $\\sqrt{${v0 - 1 + a}}+\\sqrt{${v0 - 1 + b}}\\approx${approx(Math.sqrt(v0 - 1 + a) + Math.sqrt(v0 - 1 + b))}$ — not yet enough.`,
            ),
          ],
          `Min(*[v for v in [${ints(-a, v0 + 6)}] if v${sN(a)}>=0 and v${sN(b)}>=0 and sqrt(v${sN(a)})+sqrt(v${sN(b)}) ${strict ? '>' : '>='} ${c}])`,
        );
      }
    },
  },
};

/* =====================================================================
 * The limit of a function and continuity
 * ===================================================================== */
const lim = (to: string) => `\\lim\\limits_{x\\to ${to}}`;
const limits: SkillDef = {
  id: 'g10-limits',
  title: T(
    'Funksiya limiti va uzluksizligi',
    'Предел функции и непрерывность',
    'The limit of a function and continuity',
  ),
  theory: T(
    `$x$ son $a$ ga yaqinlashganda ($x\\ne a$) $f(x)$ qiymatlari $L$ soniga istalgancha yaqin bo'lsa, $L$ — funksiyaning $a$ nuqtadagi limiti: $${lim('a')}f(x)=L$. Muhimi: limit $f(a)$ ning o'zi bilan emas, $a$ atrofidagi qiymatlar bilan aniqlanadi; $f$ ning $a$ da aniqlanmagan bo'lishi ham mumkin. Masalan, $f(x)=\\frac{x^2-4}{x-2}$ $x=2$ da aniqlanmagan, lekin $x\\ne2$ da $f(x)=x+2$, shuning uchun $${lim('2')}f(x)=4$. Funksiya $a$ nuqtada uzluksiz, agar $f(a)$ mavjud va $${lim('a')}f(x)=f(a)$ bo'lsa; grafik bu nuqtada «uzilmaydi». Ko'phadlar, ratsional funksiyalar (maxraj nolga aylanmaydigan nuqtalarda), $\\sqrt x$, $\\sin x$, $\\cos x$ aniqlanish sohasida uzluksiz — ularning limiti oddiy qo'yish bilan topiladi: $${lim('3')}\\frac{x^2+1}{x-1}=\\frac{10}{2}=5$. $\\frac00$ noaniqlik: 1) surat va maxrajni ko'paytuvchilarga ajratib, umumiy $(x-a)$ ko'paytuvchini qisqartiring: $${lim('3')}\\frac{x^2-5x+6}{x^2-9}=${lim('3')}\\frac{x-2}{x+3}=\\frac16$; 2) ildizli ifodalarda qo'shmasiga ko'paytiring: $${lim('4')}\\frac{\\sqrt{x+5}-3}{x-4}=${lim('4')}\\frac{1}{\\sqrt{x+5}+3}=\\frac16$. Birinchi ajoyib limit: $${lim('0')}\\frac{\\sin x}{x}=1$, bundan $${lim('0')}\\frac{\\sin kx}{x}=k$, $${lim('0')}\\frac{1-\\cos x}{x^2}=\\frac12$. Cheksizlikdagi limit: ratsional funksiyada surat va maxrajni $x$ ning eng yuqori darajasiga bo'ling: darajalar teng bo'lsa — bosh koeffitsiyentlar nisbati ($${lim('\\infty')}\\frac{3x^2-x}{2x^2+5}=\\frac32$), surat darajasi kichik bo'lsa — $0$, katta bo'lsa — limit cheksiz. $\\sqrt{x^2+px}-x$ ko'rinishida qo'shmaga ko'paytiriladi: limit $\\frac p2$. Limit — hosilaga qadam: $f'(x_0)=${lim('x_0')}\\frac{f(x)-f(x_0)}{x-x_0}$, bu har doim $\\frac00$ ko'rinishdagi limit. Tipik xatolar: $\\frac00$ ni $0$ yoki $1$ deb yozish; cheksizlikda ozod hadlar nisbatini olish; qisqartirishda ishorani yo'qotish ($\\frac{x-3}{3-x}=-1$); bo'lakli funksiyada faqat bitta tomonni tekshirish.`,
    `Если при приближении $x$ к $a$ ($x\\ne a$) значения $f(x)$ сколь угодно близки к числу $L$, то $L$ — предел функции в точке $a$: $${lim('a')}f(x)=L$. Важно: предел определяется значениями около $a$, а не самим $f(a)$; функция может быть в точке $a$ даже не определена. Например, $f(x)=\\frac{x^2-4}{x-2}$ не определена при $x=2$, но при $x\\ne2$ $f(x)=x+2$, поэтому $${lim('2')}f(x)=4$. Функция непрерывна в точке $a$, если $f(a)$ существует и $${lim('a')}f(x)=f(a)$; график в этой точке «не рвётся». Многочлены, рациональные функции (там, где знаменатель не равен нулю), $\\sqrt x$, $\\sin x$, $\\cos x$ непрерывны на области определения — их пределы находят подстановкой: $${lim('3')}\\frac{x^2+1}{x-1}=\\frac{10}{2}=5$. Неопределённость $\\frac00$: 1) разложите числитель и знаменатель на множители и сократите общий множитель $(x-a)$: $${lim('3')}\\frac{x^2-5x+6}{x^2-9}=${lim('3')}\\frac{x-2}{x+3}=\\frac16$; 2) для выражений с корнями домножьте на сопряжённое: $${lim('4')}\\frac{\\sqrt{x+5}-3}{x-4}=${lim('4')}\\frac{1}{\\sqrt{x+5}+3}=\\frac16$. Первый замечательный предел: $${lim('0')}\\frac{\\sin x}{x}=1$, отсюда $${lim('0')}\\frac{\\sin kx}{x}=k$, $${lim('0')}\\frac{1-\\cos x}{x^2}=\\frac12$. Предел на бесконечности: у рациональной функции делим числитель и знаменатель на старшую степень $x$: при равных степенях — отношение старших коэффициентов ($${lim('\\infty')}\\frac{3x^2-x}{2x^2+5}=\\frac32$), если степень числителя меньше — $0$, если больше — предел бесконечен. Выражение $\\sqrt{x^2+px}-x$ домножают на сопряжённое: предел равен $\\frac p2$. Предел — шаг к производной: $f'(x_0)=${lim('x_0')}\\frac{f(x)-f(x_0)}{x-x_0}$, это всегда предел вида $\\frac00$. Типичные ошибки: писать, что $\\frac00$ равно $0$ или $1$; брать на бесконечности отношение свободных членов; терять знак при сокращении ($\\frac{x-3}{3-x}=-1$); у кусочной функции проверять только одну сторону.`,
    `If, as $x$ approaches $a$ ($x\\ne a$), the values $f(x)$ get arbitrarily close to a number $L$, then $L$ is the limit of $f$ at $a$: $${lim('a')}f(x)=L$. Important: the limit depends on the values near $a$, not on $f(a)$ itself; $f$ may even be undefined at $a$. For example, $f(x)=\\frac{x^2-4}{x-2}$ is undefined at $x=2$, but $f(x)=x+2$ for $x\\ne2$, so $${lim('2')}f(x)=4$. A function is continuous at $a$ if $f(a)$ exists and $${lim('a')}f(x)=f(a)$; the graph has no break there. Polynomials, rational functions (where the denominator is not zero), $\\sqrt x$, $\\sin x$, $\\cos x$ are continuous on their domains, so their limits are found by substitution: $${lim('3')}\\frac{x^2+1}{x-1}=\\frac{10}{2}=5$. The indeterminate form $\\frac00$: 1) factor the numerator and denominator and cancel the common factor $(x-a)$: $${lim('3')}\\frac{x^2-5x+6}{x^2-9}=${lim('3')}\\frac{x-2}{x+3}=\\frac16$; 2) with roots, multiply by the conjugate: $${lim('4')}\\frac{\\sqrt{x+5}-3}{x-4}=${lim('4')}\\frac{1}{\\sqrt{x+5}+3}=\\frac16$. The first remarkable limit: $${lim('0')}\\frac{\\sin x}{x}=1$, hence $${lim('0')}\\frac{\\sin kx}{x}=k$ and $${lim('0')}\\frac{1-\\cos x}{x^2}=\\frac12$. Limits at infinity: divide a rational function by the highest power of $x$: equal degrees give the ratio of the leading coefficients ($${lim('\\infty')}\\frac{3x^2-x}{2x^2+5}=\\frac32$), a lower numerator degree gives $0$, a higher one an infinite limit. For $\\sqrt{x^2+px}-x$ multiply by the conjugate: the limit is $\\frac p2$. The limit is the step towards the derivative: $f'(x_0)=${lim('x_0')}\\frac{f(x)-f(x_0)}{x-x_0}$, always a limit of the form $\\frac00$. Typical mistakes: writing $\\frac00$ as $0$ or $1$; taking the ratio of constant terms at infinity; losing a sign when cancelling ($\\frac{x-3}{3-x}=-1$); checking only one side of a piecewise function.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        for (;;) {
          const a = r.int(-4, 5);
          const p = r.nz(-4, 4);
          const q = r.int(-9, 9);
          const d = r.int(-5, 5);
          if (a + d === 0) continue;
          const numv = a * a + p * a + q;
          const den = a + d;
          const ans = fracPlain(numv, den);
          const f = `\\frac{${poly([1, 'x^2'], [p, 'x'], [q, ''])}}{${lin(1, d)}}`;
          return num(
            T(
              `Limitni hisoblang: $${lim(String(a))}${f}$.`,
              `Вычислите предел $${lim(String(a))}${f}$.`,
              `Evaluate $${lim(String(a))}${f}$.`,
            ),
            numv / den,
            [
              T(
                `$x=${a}$ da maxraj $${a}${sN(d)}=${den}\\ne0$ — funksiya bu nuqtada uzluksiz.`,
                `При $x=${a}$ знаменатель $${a}${sN(d)}=${den}\\ne0$ — функция в этой точке непрерывна.`,
                `At $x=${a}$ the denominator is $${a}${sN(d)}=${den}\\ne0$ — the function is continuous there.`,
              ),
              T(
                `Shuning uchun limit — qo'yish natijasi: $\\frac{${pN(a)}^2${sN(p)}\\cdot ${pN(a)}${sN(q)}}{${den}}=${frac(numv, den)}$.`,
                `Поэтому предел равен значению: $\\frac{${pN(a)}^2${sN(p)}\\cdot ${pN(a)}${sN(q)}}{${den}}=${frac(numv, den)}$.`,
                `So the limit is the value: $\\frac{${pN(a)}^2${sN(p)}\\cdot ${pN(a)}${sN(q)}}{${den}}=${frac(numv, den)}$.`,
              ),
            ],
            [
              T(
                `Avval $x=${a}$ ni qo'yib ko'ring: noaniqlik bormi?`,
                `Сначала подставьте $x=${a}$: есть ли неопределённость?`,
                `First substitute $x=${a}$: is there an indeterminate form?`,
              ),
              T(
                `Maxraj $x=${a}$ da $${a}${sN(d)}=${den}\\ne0$ — ratsional funksiya bu nuqtada uzluksiz.`,
                `Знаменатель при $x=${a}$ равен $${a}${sN(d)}=${den}\\ne0$ — рациональная функция здесь непрерывна.`,
                `The denominator at $x=${a}$ is $${a}${sN(d)}=${den}\\ne0$ — the rational function is continuous there.`,
              ),
              T(
                `Uzluksiz funksiyaning limiti uning qiymatiga teng: suratni $x=${a}$ da hisoblang.`,
                `Предел непрерывной функции равен её значению: вычислите числитель при $x=${a}$.`,
                `The limit of a continuous function equals its value: evaluate the numerator at $x=${a}$.`,
              ),
            ],
            `((x**2${sN(p)}*x${sN(q)})/(x${sN(d)})).subs(x,${a})`,
            ans,
          );
        }
      }
      if (kind === 1) {
        const a = r.int(-6, 6);
        let b = r.int(-6, 6);
        if (b === a) b = a + 1;
        const nume = poly([1, 'x^2'], [-(a + b), 'x'], [a * b, '']);
        const den = lin(1, -a);
        return num(
          T(
            `Limitni hisoblang: $${lim(String(a))}\\frac{${nume}}{${den}}$.`,
            `Вычислите предел $${lim(String(a))}\\frac{${nume}}{${den}}$.`,
            `Evaluate $${lim(String(a))}\\frac{${nume}}{${den}}$.`,
          ),
          a - b,
          [
            T(
              `$x=${a}$ da $\\frac00$ noaniqlik.`,
              `При $x=${a}$ неопределённость $\\frac00$.`,
              `At $x=${a}$ we get $\\frac00$.`,
            ),
            S(`$${nume}=${a === 0 ? 'x' : `(${lin(1, -a)})`}${b === 0 ? 'x' : `(${lin(1, -b)})`}$`),
            S(`$${lim(String(a))}${b === 0 ? 'x' : `(${lin(1, -b)})`}=${a}${sN(-b)}=${a - b}$`),
          ],
          [
            T(
              `$x=${a}$ ni to'g'ridan-to'g'ri qo'yish $\\frac00$ beradi — bu javob emas.`,
              `Прямая подстановка $x=${a}$ даёт $\\frac00$ — это не ответ.`,
              `Direct substitution of $x=${a}$ gives $\\frac00$ — that is not an answer.`,
            ),
            T(
              `$${nume}$ ni ko'paytuvchilarga ajrating: unda $${den}$ ko'paytuvchi bor.`,
              `Разложите $${nume}$ на множители: в нём есть множитель $${den}$.`,
              `Factor $${nume}$: it contains the factor $${den}$.`,
            ),
            T(
              `Qisqartirgandan keyin $${b === 0 ? 'x' : lin(1, -b)}$ qoladi — unga $x=${a}$ ni qo'ying.`,
              `После сокращения остаётся $${b === 0 ? 'x' : lin(1, -b)}$ — подставьте в него $x=${a}$.`,
              `After cancelling, $${b === 0 ? 'x' : lin(1, -b)}$ remains — substitute $x=${a}$.`,
            ),
          ],
          `factor((x**2${sN(-(a + b))}*x${sN(a * b)})/(x${sN(-a)})).subs(x,${a})`,
        );
      }
      const a = r.nz(-6, 6);
      const d = r.nz(-6, 6);
      const deg = r.int(0, 2); // 0: equal degrees; 1: lower numerator
      const n1 = r.int(-9, 9);
      const n0 = r.int(-9, 9);
      const d1 = r.int(-9, 9);
      const d0 = r.nz(-9, 9);
      const numer = deg === 1 ? poly([a, 'x'], [n0, '']) : poly([a, 'x^2'], [n1, 'x'], [n0, '']);
      const denom = poly([d, 'x^2'], [d1, 'x'], [d0, '']);
      const val = deg === 1 ? 0 : a / d;
      const ans = deg === 1 ? '0' : fracPlain(a, d);
      return num(
        T(
          `Limitni hisoblang: $${lim('\\infty')}\\frac{${numer}}{${denom}}$.`,
          `Вычислите предел $${lim('\\infty')}\\frac{${numer}}{${denom}}$.`,
          `Evaluate $${lim('\\infty')}\\frac{${numer}}{${denom}}$.`,
        ),
        val,
        [
          T(
            "Surat va maxrajni $x^2$ ga bo'lamiz.",
            'Делим числитель и знаменатель на $x^2$.',
            'Divide the numerator and the denominator by $x^2$.',
          ),
          deg === 1
            ? S(
                `$\\frac{\\frac{${a}}{x}${n0 === 0 ? '' : `${n0 > 0 ? '+' : '-'}\\frac{${Math.abs(n0)}}{x^2}`}}{${d}${d1 === 0 ? '' : `${d1 > 0 ? '+' : '-'}\\frac{${Math.abs(d1)}}{x}`}${d0 > 0 ? '+' : '-'}\\frac{${Math.abs(d0)}}{x^2}} \\to \\frac{0}{${d}}=0$`,
              )
            : S(
                `$\\frac{${a}${n1 === 0 ? '' : `${n1 > 0 ? '+' : '-'}\\frac{${Math.abs(n1)}}{x}`}${n0 === 0 ? '' : `${n0 > 0 ? '+' : '-'}\\frac{${Math.abs(n0)}}{x^2}`}}{${d}${d1 === 0 ? '' : `${d1 > 0 ? '+' : '-'}\\frac{${Math.abs(d1)}}{x}`}${d0 > 0 ? '+' : '-'}\\frac{${Math.abs(d0)}}{x^2}} \\to \\frac{${a}}{${d}}$`,
              ),
          T(
            `$\\frac{k}{x}\\to0$ va $\\frac{k}{x^2}\\to0$. Javob: $${deg === 1 ? '0' : frac(a, d)}$.`,
            `$\\frac{k}{x}\\to0$ и $\\frac{k}{x^2}\\to0$. Ответ: $${deg === 1 ? '0' : frac(a, d)}$.`,
            `$\\frac{k}{x}\\to0$ and $\\frac{k}{x^2}\\to0$. Answer: $${deg === 1 ? '0' : frac(a, d)}$.`,
          ),
        ],
        [
          T(
            'Cheksizlikda eng yuqori darajali hadlar hal qiladi.',
            'На бесконечности всё решают старшие степени.',
            'At infinity the highest powers decide.',
          ),
          T(
            "Surat va maxrajni $x$ ning eng katta darajasiga bo'ling.",
            'Разделите числитель и знаменатель на старшую степень $x$.',
            'Divide the numerator and denominator by the highest power of $x$.',
          ),
          T(
            'Surat va maxraj darajalarini solishtiring.',
            'Сравните степени числителя и знаменателя.',
            'Compare the degrees of the numerator and the denominator.',
          ),
        ],
        `factor(((${deg === 1 ? `${a}*x${sN(n0)}` : `${a}*x**2${sN(n1)}*x${sN(n0)}`})/(${d}*x**2${sN(d1)}*x${sN(d0)})).subs(x,1/t)).subs(t,0)`,
        ans,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        for (;;) {
          const a = r.int(-5, 5);
          const b = r.int(-6, 6);
          const c = r.int(-6, 6);
          if (b === a || c === a || b === c) continue;
          const nume = poly([1, 'x^2'], [-(a + b), 'x'], [a * b, '']);
          const deno = poly([1, 'x^2'], [-(a + c), 'x'], [a * c, '']);
          const fb = b === 0 ? 'x' : `(${lin(1, -b)})`;
          const fc = c === 0 ? 'x' : `(${lin(1, -c)})`;
          const fa = a === 0 ? 'x' : `(${lin(1, -a)})`;
          return num(
            T(
              `Limitni hisoblang: $${lim(String(a))}\\frac{${nume}}{${deno}}$.`,
              `Вычислите предел $${lim(String(a))}\\frac{${nume}}{${deno}}$.`,
              `Evaluate $${lim(String(a))}\\frac{${nume}}{${deno}}$.`,
            ),
            (a - b) / (a - c),
            [
              T(
                `$x=${a}$ da $\\frac00$. Ko'paytuvchilarga ajratamiz: $\\frac{${fa}${fb}}{${fa}${fc}}=\\frac{${b === 0 ? 'x' : lin(1, -b)}}{${c === 0 ? 'x' : lin(1, -c)}}$ ($x\\ne${a}$).`,
                `При $x=${a}$ — $\\frac00$. Раскладываем: $\\frac{${fa}${fb}}{${fa}${fc}}=\\frac{${b === 0 ? 'x' : lin(1, -b)}}{${c === 0 ? 'x' : lin(1, -c)}}$ ($x\\ne${a}$).`,
                `At $x=${a}$ we get $\\frac00$. Factor: $\\frac{${fa}${fb}}{${fa}${fc}}=\\frac{${b === 0 ? 'x' : lin(1, -b)}}{${c === 0 ? 'x' : lin(1, -c)}}$ ($x\\ne${a}$).`,
              ),
              S(
                `$\\frac{${a}${sN(-b)}}{${a}${sN(-c)}}=\\frac{${a - b}}{${a - c}}=${frac(a - b, a - c)}$`,
              ),
            ],
            [
              T(
                "Qo'yish $\\frac00$ beradi — surat ham, maxraj ham $x-a$ ga bo'linadi.",
                'Подстановка даёт $\\frac00$ — и числитель, и знаменатель делятся на $x-a$.',
                'Substitution gives $\\frac00$ — both parts are divisible by $x-a$.',
              ),
              T(
                "Ikkala kvadrat uchhadni ko'paytuvchilarga ajrating.",
                'Разложите оба квадратных трёхчлена на множители.',
                'Factor both quadratics.',
              ),
              T(
                "Umumiy ko'paytuvchini qisqartirib, qo'ying.",
                'Сократите общий множитель и подставьте.',
                'Cancel the common factor and substitute.',
              ),
            ],
            `factor((x**2${sN(-(a + b))}*x${sN(a * b)})/(x**2${sN(-(a + c))}*x${sN(a * c)})).subs(x,${a})`,
            fracPlain(a - b, a - c),
          );
        }
      }
      if (kind === 1) {
        const q = r.int(1, 6);
        const a = r.int(1, 3);
        const x0 = r.int(-4, 6);
        const b = q * q - a * x0;
        const inv = r.int(0, 1) === 1;
        const rad = `\\sqrt{${lin(a, b)}}-${q}`;
        const den = lin(1, -x0);
        const f = inv ? `\\frac{${den}}{${rad}}` : `\\frac{${rad}}{${den}}`;
        const ansN = inv ? 2 * q : a;
        const ansD = inv ? a : 2 * q;
        return num(
          T(
            `Limitni hisoblang: $${lim(String(x0))}${f}$.`,
            `Вычислите предел $${lim(String(x0))}${f}$.`,
            `Evaluate $${lim(String(x0))}${f}$.`,
          ),
          ansN / ansD,
          [
            T(
              `$x=${x0}$ da $\\sqrt{${q * q}}-${q}=0$ — $\\frac00$ noaniqlik. Qo'shmaga ko'paytiramiz: $(\\sqrt{${lin(a, b)}}-${q})(\\sqrt{${lin(a, b)}}+${q})=${lin(a, b - q * q)}${a === 1 ? '' : `=${a}(${den})`}$.`,
              `При $x=${x0}$ $\\sqrt{${q * q}}-${q}=0$ — неопределённость $\\frac00$. Умножаем на сопряжённое: $(\\sqrt{${lin(a, b)}}-${q})(\\sqrt{${lin(a, b)}}+${q})=${lin(a, b - q * q)}${a === 1 ? '' : `=${a}(${den})`}$.`,
              `At $x=${x0}$, $\\sqrt{${q * q}}-${q}=0$ — the form $\\frac00$. Multiply by the conjugate: $(\\sqrt{${lin(a, b)}}-${q})(\\sqrt{${lin(a, b)}}+${q})=${lin(a, b - q * q)}${a === 1 ? '' : `=${a}(${den})`}$.`,
            ),
            S(
              inv
                ? `$${f}=\\frac{\\sqrt{${lin(a, b)}}+${q}}{${a}}$`
                : `$${f}=\\frac{${a}}{\\sqrt{${lin(a, b)}}+${q}}$`,
            ),
            S(
              inv
                ? `$\\frac{${q}+${q}}{${a}}=${frac(2 * q, a)}$`
                : `$\\frac{${a}}{${q}+${q}}=${frac(a, 2 * q)}$`,
            ),
          ],
          [
            T(
              "Qo'yish $\\frac00$ beradi; ildiz tufayli ko'paytuvchilarga ajratish qiyin.",
              'Подстановка даёт $\\frac00$; из-за корня разложить трудно.',
              'Substitution gives $\\frac00$; the root makes factoring awkward.',
            ),
            T(
              "Surat va maxrajni ildizli ifodaning qo'shmasiga ko'paytiring.",
              'Домножьте числитель и знаменатель на сопряжённое выражение.',
              'Multiply the numerator and the denominator by the conjugate.',
            ),
            T(
              "$(\\sqrt A-B)(\\sqrt A+B)=A-B^2$ dan so'ng qisqartiring.",
              'После $(\\sqrt A-B)(\\sqrt A+B)=A-B^2$ сократите.',
              'After $(\\sqrt A-B)(\\sqrt A+B)=A-B^2$, cancel.',
            ),
          ],
          `((${inv ? `(x${sN(-x0)})/(sqrt(${a}*x${sN(b)})-${q})` : `(sqrt(${a}*x${sN(b)})-${q})/(x${sN(-x0)})`}).subs(x,${x0}+Rational(1,10**9))).evalf(30)`,
          fracPlain(ansN, ansD),
        );
      }
      const v = r.int(0, 1);
      if (v === 0) {
        for (;;) {
          const a = r.nz(-4, 4);
          const p = r.int(-6, 6);
          const q = r.int(-6, 6);
          if ((a * a + p - q) % a !== 0) continue;
          const k = (a * a + p - q) / a;
          if (k === 0) continue;
          return num(
            T(
              `$f(x)=\\begin{cases} ${poly([1, 'x^2'], [p, ''])}, & x<${a} \\\\ ${poly([1, 'kx'], [q, ''])}, & x\\ge ${a} \\end{cases}$ funksiya $x=${a}$ nuqtada uzluksiz bo'ladigan $k$ ni toping.`,
              `Найдите $k$, при котором функция $f(x)=\\begin{cases} ${poly([1, 'x^2'], [p, ''])}, & x<${a} \\\\ ${poly([1, 'kx'], [q, ''])}, & x\\ge ${a} \\end{cases}$ непрерывна в точке $x=${a}$.`,
              `Find $k$ for which $f(x)=\\begin{cases} ${poly([1, 'x^2'], [p, ''])}, & x<${a} \\\\ ${poly([1, 'kx'], [q, ''])}, & x\\ge ${a} \\end{cases}$ is continuous at $x=${a}$.`,
            ),
            k,
            [
              T(
                `Chapdan limit: $${pN(a)}^2${sN(p)}=${a * a + p}$. O'ngdan limit va $f(${a})$: $${cv(a, 'k')}${sN(q)}$.`,
                `Предел слева: $${pN(a)}^2${sN(p)}=${a * a + p}$. Предел справа и $f(${a})$: $${cv(a, 'k')}${sN(q)}$.`,
                `Left limit: $${pN(a)}^2${sN(p)}=${a * a + p}$. Right limit and $f(${a})$: $${cv(a, 'k')}${sN(q)}$.`,
              ),
              S(`$${cv(a, 'k')}${sN(q)}=${a * a + p} \\Rightarrow k=${k}$`),
            ],
            [
              T(
                "Uzluksizlik: chap va o'ng limitlar hamda funksiya qiymati teng.",
                'Непрерывность: пределы слева и справа и значение функции равны.',
                'Continuity: the left and right limits and the value are equal.',
              ),
              T(
                "Har bir bo'lakni $x=a$ da hisoblang.",
                'Вычислите каждый кусок при $x=a$.',
                'Evaluate each piece at $x=a$.',
              ),
              T(
                "Hosil bo'lgan tenglikdan $k$ ni toping.",
                'Найдите $k$ из полученного равенства.',
                'Find $k$ from the resulting equality.',
              ),
            ],
            `solve(k*${pN(a)}${sN(q)}-(${pN(a)}**2${sN(p)}),k)[0]`,
          );
        }
      }
      const a = r.nz(-6, 6);
      const cube = r.int(0, 1) === 1;
      const nume = cube ? `x^3${sN(-a * a * a)}` : `x^2-${a * a}`;
      const ans = cube ? 3 * a * a : 2 * a;
      return num(
        T(
          `$f(x)=\\begin{cases} \\frac{${nume}}{${lin(1, -a)}}, & x\\ne ${a} \\\\ m, & x=${a} \\end{cases}$ funksiya uzluksiz bo'ladigan $m$ ni toping.`,
          `Найдите $m$, при котором функция $f(x)=\\begin{cases} \\frac{${nume}}{${lin(1, -a)}}, & x\\ne ${a} \\\\ m, & x=${a} \\end{cases}$ непрерывна.`,
          `Find $m$ for which $f(x)=\\begin{cases} \\frac{${nume}}{${lin(1, -a)}}, & x\\ne ${a} \\\\ m, & x=${a} \\end{cases}$ is continuous.`,
        ),
        ans,
        [
          T(
            `$x\\ne${a}$ da funksiya uzluksiz; $x=${a}$ da $m=${lim(String(a))}f(x)$ bo'lishi kerak.`,
            `При $x\\ne${a}$ функция непрерывна; в точке $x=${a}$ нужно $m=${lim(String(a))}f(x)$.`,
            `For $x\\ne${a}$ the function is continuous; at $x=${a}$ we need $m=${lim(String(a))}f(x)$.`,
          ),
          S(
            cube
              ? `$\\frac{${nume}}{${lin(1, -a)}}=${poly([1, 'x^2'], [a, 'x'], [a * a, ''])}$`
              : `$\\frac{${nume}}{${lin(1, -a)}}=${lin(1, a)}$`,
          ),
          S(
            cube
              ? `$m=${pN(a)}^2${sN(a)}\\cdot ${pN(a)}+${a * a}=${ans}$`
              : `$m=${a}${sN(a)}=${ans}$`,
          ),
        ],
        [
          T(
            `Uzluksizlik uchun $f(${a})=m$ limitga teng bo'lishi kerak: $m=${lim(String(a))}\\frac{${nume}}{${lin(1, -a)}}$.`,
            `Для непрерывности $f(${a})=m$ должно равняться пределу: $m=${lim(String(a))}\\frac{${nume}}{${lin(1, -a)}}$.`,
            `For continuity $f(${a})=m$ must equal the limit: $m=${lim(String(a))}\\frac{${nume}}{${lin(1, -a)}}$.`,
          ),
          T(
            `$${nume}$ ni ${cube ? 'kublar ayirmasi' : 'kvadratlar ayirmasi'} formulasi bilan ajrating: $${lin(1, -a)}$ ko'paytuvchi qisqaradi.`,
            `Разложите $${nume}$ по формуле ${cube ? 'разности кубов' : 'разности квадратов'}: множитель $${lin(1, -a)}$ сократится.`,
            `Factor $${nume}$ as a difference of ${cube ? 'cubes' : 'squares'}: the factor $${lin(1, -a)}$ cancels.`,
          ),
          T(
            `Qisqartirgach $${cube ? poly([1, 'x^2'], [a, 'x'], [a * a, '']) : lin(1, a)}$ qoladi — $x=${a}$ ni qo'ying.`,
            `После сокращения остаётся $${cube ? poly([1, 'x^2'], [a, 'x'], [a * a, '']) : lin(1, a)}$ — подставьте $x=${a}$.`,
            `After cancelling, $${cube ? poly([1, 'x^2'], [a, 'x'], [a * a, '']) : lin(1, a)}$ remains — substitute $x=${a}$.`,
          ),
        ],
        `factor((x**${cube ? 3 : 2}-(${a})**${cube ? 3 : 2})/(x${sN(-a)})).subs(x,${a})`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const v = r.int(0, 2);
        const k = r.int(2, 7);
        let m = r.int(1, 6);
        if (m === k) m++;
        if (v === 0) {
          return num(
            T(
              `Limitni hisoblang: $${lim('0')}\\frac{\\sin${k}x}{${m === 1 ? '' : m}x}$.`,
              `Вычислите предел $${lim('0')}\\frac{\\sin${k}x}{${m === 1 ? '' : m}x}$.`,
              `Evaluate $${lim('0')}\\frac{\\sin${k}x}{${m === 1 ? '' : m}x}$.`,
            ),
            k / m,
            [
              S(
                `$\\frac{\\sin${k}x}{${m === 1 ? '' : m}x}=\\frac{${k}}{${m}}\\cdot\\frac{\\sin${k}x}{${k}x}$`,
              ),
              T(
                `$t=${k}x\\to0$ da $\\frac{\\sin t}{t}\\to1$. Javob: $${frac(k, m)}$.`,
                `При $t=${k}x\\to0$ $\\frac{\\sin t}{t}\\to1$. Ответ: $${frac(k, m)}$.`,
                `As $t=${k}x\\to0$, $\\frac{\\sin t}{t}\\to1$. Answer: $${frac(k, m)}$.`,
              ),
            ],
            [
              T(
                'Birinchi ajoyib limitni eslang.',
                'Вспомните первый замечательный предел.',
                'Recall the first remarkable limit.',
              ),
              T(
                "Maxrajda sinus argumentining o'zi bo'lishi uchun ifodani o'zgartiring.",
                'Преобразуйте так, чтобы в знаменателе стоял аргумент синуса.',
                'Rewrite so that the denominator equals the argument of the sine.',
              ),
              T(
                "Qolgan son ko'paytuvchini chiqarib yozing.",
                'Вынесите оставшийся числовой множитель.',
                'Pull out the remaining numeric factor.',
              ),
            ],
            `((sin(${k}*x))/(${m}*x)).subs(x,Rational(1,10**8)).evalf(30)`,
            fracPlain(k, m),
          );
        }
        if (v === 1) {
          return num(
            T(
              `Limitni hisoblang: $${lim('0')}\\frac{\\tan${k}x}{\\sin ${m === 1 ? '' : m}x}$.`,
              `Вычислите предел $${lim('0')}\\frac{\\tan${k}x}{\\sin ${m === 1 ? '' : m}x}$.`,
              `Evaluate $${lim('0')}\\frac{\\tan${k}x}{\\sin ${m === 1 ? '' : m}x}$.`,
            ),
            k / m,
            [
              S(
                `$\\frac{\\tan${k}x}{\\sin ${m === 1 ? '' : m}x}=\\frac{\\tan${k}x}{${k}x}\\cdot\\frac{${m === 1 ? '' : m}x}{\\sin ${m === 1 ? '' : m}x}\\cdot\\frac{${k}}{${m}}$`,
              ),
              T(
                `$\\frac{\\tan t}{t}\\to1$, $\\frac{t}{\\sin t}\\to1$. Javob: $${frac(k, m)}$.`,
                `$\\frac{\\tan t}{t}\\to1$, $\\frac{t}{\\sin t}\\to1$. Ответ: $${frac(k, m)}$.`,
                `$\\frac{\\tan t}{t}\\to1$, $\\frac{t}{\\sin t}\\to1$. Answer: $${frac(k, m)}$.`,
              ),
            ],
            [
              T(
                'Kichik $t$ da $\\sin t\\approx t$ va $\\tan t\\approx t$.',
                'При малых $t$: $\\sin t\\approx t$, $\\tan t\\approx t$.',
                'For small $t$: $\\sin t\\approx t$ and $\\tan t\\approx t$.',
              ),
              T(
                "Har bir trigonometrik funksiyani o'z argumentiga bo'lib-ko'paytiring.",
                'Каждую функцию поделите и умножьте на её аргумент.',
                'Divide and multiply each function by its own argument.',
              ),
              T(
                'Argumentlar nisbatini hisoblang.',
                'Найдите отношение аргументов.',
                'Compute the ratio of the arguments.',
              ),
            ],
            `((tan(${k}*x))/(sin(${m}*x))).subs(x,Rational(1,10**8)).evalf(30)`,
            fracPlain(k, m),
          );
        }
        return num(
          T(
            `Limitni hisoblang: $${lim('0')}\\frac{1-\\cos${k}x}{x^2}$.`,
            `Вычислите предел $${lim('0')}\\frac{1-\\cos${k}x}{x^2}$.`,
            `Evaluate $${lim('0')}\\frac{1-\\cos${k}x}{x^2}$.`,
          ),
          (k * k) / 2,
          [
            S(`$1-\\cos${k}x=2\\sin^2\\frac{${k}x}{2}$`),
            S(
              `$\\frac{2\\sin^2\\frac{${k}x}{2}}{x^2}=2\\cdot\\left(\\frac{\\sin\\frac{${k}x}{2}}{\\frac{${k}x}{2}}\\right)^2\\cdot\\frac{${k * k}}{4}$`,
            ),
            T(
              `Limit: $2\\cdot1\\cdot\\frac{${k * k}}{4}=${frac(k * k, 2)}$.`,
              `Предел: $2\\cdot1\\cdot\\frac{${k * k}}{4}=${frac(k * k, 2)}$.`,
              `Limit: $2\\cdot1\\cdot\\frac{${k * k}}{4}=${frac(k * k, 2)}$.`,
            ),
          ],
          [
            T(
              '$1-\\cos\\alpha$ ni sinus orqali ifodalang.',
              'Выразите $1-\\cos\\alpha$ через синус.',
              'Express $1-\\cos\\alpha$ through the sine.',
            ),
            S('$1-\\cos\\alpha=2\\sin^2\\frac{\\alpha}{2}$'),
            T(
              "So'ng birinchi ajoyib limitdan foydalaning.",
              'Затем примените первый замечательный предел.',
              'Then use the first remarkable limit.',
            ),
          ],
          `((1-cos(${k}*x))/x**2).subs(x,Rational(1,10**8)).evalf(30)`,
          fracPlain(k * k, 2),
        );
      }
      if (kind === 1) {
        const p = r.nz(-9, 9);
        const two = r.int(0, 1) === 1;
        const s = two ? r.nz(-6, 6) : 0;
        const q = two ? r.int(-9, 9) : 0;
        const e = two
          ? `\\sqrt{${poly([1, 'x^2'], [p, 'x'], [q, ''])}}-\\sqrt{${poly([1, 'x^2'], [s, 'x'])}}`
          : `\\sqrt{${poly([1, 'x^2'], [p, 'x'])}}-x`;
        const nu = p - s;
        return num(
          T(
            `Limitni hisoblang: $${lim('+\\infty')}\\left(${e}\\right)$.`,
            `Вычислите предел $${lim('+\\infty')}\\left(${e}\\right)$.`,
            `Evaluate $${lim('+\\infty')}\\left(${e}\\right)$.`,
          ),
          nu / 2,
          [
            T(
              "$\\infty-\\infty$ noaniqlik: qo'shmaga ko'paytirib bo'lamiz.",
              'Неопределённость $\\infty-\\infty$: умножаем и делим на сопряжённое.',
              'The form $\\infty-\\infty$: multiply and divide by the conjugate.',
            ),
            S(
              two
                ? `$\\frac{(${poly([1, 'x^2'], [p, 'x'], [q, ''])})-(${poly([1, 'x^2'], [s, 'x'])})}{\\sqrt{${poly([1, 'x^2'], [p, 'x'], [q, ''])}}+\\sqrt{${poly([1, 'x^2'], [s, 'x'])}}}=\\frac{${poly([nu, 'x'], [q, ''])}}{\\sqrt{${poly([1, 'x^2'], [p, 'x'], [q, ''])}}+\\sqrt{${poly([1, 'x^2'], [s, 'x'])}}}$`
                : `$\\frac{${poly([1, 'x^2'], [p, 'x'])}-x^2}{\\sqrt{${poly([1, 'x^2'], [p, 'x'])}}+x}=\\frac{${cv(p, 'x')}}{\\sqrt{${poly([1, 'x^2'], [p, 'x'])}}+x}$`,
            ),
            T(
              `$x$ ga bo'lamiz: maxraj $\\to1+1=2$. Javob: $${frac(nu, 2)}$.`,
              `Делим на $x$: знаменатель $\\to1+1=2$. Ответ: $${frac(nu, 2)}$.`,
              `Divide by $x$: the denominator $\\to1+1=2$. Answer: $${frac(nu, 2)}$.`,
            ),
          ],
          [
            T(
              "Ikki katta son ayirmasi — $\\infty-\\infty$; to'g'ridan-to'g'ri hisoblab bo'lmaydi.",
              'Разность двух больших чисел — $\\infty-\\infty$; напрямую не вычислить.',
              'A difference of two huge numbers is $\\infty-\\infty$; you cannot compute it directly.',
            ),
            T(
              '$(\\sqrt A-\\sqrt B)(\\sqrt A+\\sqrt B)=A-B$ dan foydalaning.',
              'Используйте $(\\sqrt A-\\sqrt B)(\\sqrt A+\\sqrt B)=A-B$.',
              'Use $(\\sqrt A-\\sqrt B)(\\sqrt A+\\sqrt B)=A-B$.',
            ),
            T(
              "So'ng surat va maxrajni $x$ ga bo'ling.",
              'Затем разделите числитель и знаменатель на $x$.',
              'Then divide the numerator and the denominator by $x$.',
            ),
          ],
          two
            ? `(sqrt(x**2${sN(p)}*x${sN(q)})-sqrt(x**2${sN(s)}*x)).subs(x,10**9).evalf(40)`
            : `(sqrt(x**2${sN(p)}*x)-x).subs(x,10**9).evalf(40)`,
          fracPlain(nu, 2),
        );
      }
      for (;;) {
        const a = r.nz(-4, 4);
        const sC = r.int(-5, 5);
        const tC = r.int(-6, 6);
        const val = a * a + sC * a + tC;
        if (val === 0) continue;
        // numerator (x - a)(x^2 + s x + t)
        const c3 = [1, sC - a, tC - a * sC, -a * tC];
        const nume = poly([c3[0]!, 'x^3'], [c3[1]!, 'x^2'], [c3[2]!, 'x'], [c3[3]!, '']);
        const deno = `x^2-${a * a}`;
        return num(
          T(
            `Limitni hisoblang: $${lim(String(a))}\\frac{${nume}}{${deno}}$.`,
            `Вычислите предел $${lim(String(a))}\\frac{${nume}}{${deno}}$.`,
            `Evaluate $${lim(String(a))}\\frac{${nume}}{${deno}}$.`,
          ),
          val / (2 * a),
          [
            T(
              `$x=${a}$ da surat ham, maxraj ham nolga teng — $\\frac00$; demak ikkalasi $${lin(1, -a)}$ ga bo'linadi.`,
              `При $x=${a}$ и числитель, и знаменатель равны нулю — $\\frac00$; значит, оба делятся на $${lin(1, -a)}$.`,
              `At $x=${a}$ both parts vanish — $\\frac00$; so both are divisible by $${lin(1, -a)}$.`,
            ),
            S(
              `$\\frac{(${lin(1, -a)})(${poly([1, 'x^2'], [sC, 'x'], [tC, ''])})}{(${lin(1, -a)})(${lin(1, a)})}=\\frac{${poly([1, 'x^2'], [sC, 'x'], [tC, ''])}}{${lin(1, a)}}$`,
            ),
            S(
              `$\\frac{${pN(a)}^2${sN(sC)}\\cdot ${pN(a)}${sN(tC)}}{${a}${sN(a)}}=${fr(val, 2 * a)}$`,
            ),
          ],
          [
            T(
              `$x=${a}$ ni qo'yish $\\frac00$ beradi — umumiy ko'paytuvchi $${lin(1, -a)}$ ni qidiring.`,
              `Подстановка $x=${a}$ даёт $\\frac00$ — ищите общий множитель $${lin(1, -a)}$.`,
              `Substituting $x=${a}$ gives $\\frac00$ — look for the common factor $${lin(1, -a)}$.`,
            ),
            T(
              `Suratni $${lin(1, -a)}$ ga Gorner sxemasi bilan bo'ling, maxraj: $${deno}=(${lin(1, -a)})(${lin(1, a)})$.`,
              `Разделите числитель на $${lin(1, -a)}$ по схеме Горнера, знаменатель: $${deno}=(${lin(1, -a)})(${lin(1, a)})$.`,
              `Divide the numerator by $${lin(1, -a)}$ with Horner's scheme; the denominator is $${deno}=(${lin(1, -a)})(${lin(1, a)})$.`,
            ),
            T(
              `Qisqartirgach $\\frac{${poly([1, 'x^2'], [sC, 'x'], [tC, ''])}}{${lin(1, a)}}$ qoladi — $x=${a}$ ni qo'ying.`,
              `После сокращения остаётся $\\frac{${poly([1, 'x^2'], [sC, 'x'], [tC, ''])}}{${lin(1, a)}}$ — подставьте $x=${a}$.`,
              `After cancelling, $\\frac{${poly([1, 'x^2'], [sC, 'x'], [tC, ''])}}{${lin(1, a)}}$ remains — substitute $x=${a}$.`,
            ),
          ],
          `factor((x**3${sN(c3[1]!)}*x**2${sN(c3[2]!)}*x${sN(c3[3]!)})/(x**2-${a * a})).subs(x,${a})`,
          fracPlain(val, 2 * a),
        );
      }
    },
  },
};

export const dts10Skills: SkillDef[] = [trigGraphs, trigIneq, irrationalIneq, limits];
