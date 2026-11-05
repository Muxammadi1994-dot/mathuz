import type { Localized } from '../schema';
import type { SkillDef } from '../gen/types';
import { fmt, gcd, pN, sN, cv } from '../gen/text';
import { num, T } from '../school/kit';

/* ---------- small local helpers ---------- */
/** Same text in all three languages (pure formulas). */
const Z = (s: string) => T(s, s, s);
/** Thousands grouping inside math mode. */
const g3 = (n: number) => {
  const s = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
  return n < 0 ? `-${s}` : s;
};
/** Decimal for math mode (uz/ru use a comma). */
const dc = (n: number) => fmt(n).replace('.', '{,}');
const dp = (n: number) => fmt(n);
/** Degrees → radians as a LaTeX multiple of pi. */
function rad(deg: number): string {
  if (deg === 0) return '0';
  const g = gcd(deg, 180);
  const n = deg / g;
  const d = 180 / g;
  const a = Math.abs(n);
  const top = a === 1 ? '\\pi' : `${cv(a, '\\pi')}`;
  const s = n < 0 ? '-' : '';
  return d === 1 ? `${s}${top}` : `${s}\\frac{${top}}{${d}}`;
}
const Dg = '^\\circ';

/* =====================================================================
 * Selecting roots on an interval
 * ===================================================================== */
interface TrigEq {
  eq: string;
  /** Reduction to elementary equations (formulas only). */
  work: string;
  /** Roots on one turn [0°; 360°). */
  res: number[];
  /** Optional remark about an excluded root. */
  note?: Localized;
}

const EASY_EQ: TrigEq[] = [
  { eq: '2\\sin x=1', work: '\\sin x=\\frac12', res: [30, 150] },
  { eq: '2\\sin x=-1', work: '\\sin x=-\\frac12', res: [210, 330] },
  { eq: '2\\cos x=1', work: '\\cos x=\\frac12', res: [60, 300] },
  { eq: '2\\cos x=-1', work: '\\cos x=-\\frac12', res: [120, 240] },
  { eq: '\\tan x=1', work: '\\tan x=1', res: [45, 225] },
  { eq: '\\tan x=-1', work: '\\tan x=-1', res: [135, 315] },
  { eq: '2\\cos x=\\sqrt2', work: '\\cos x=\\frac{\\sqrt2}{2}', res: [45, 315] },
  { eq: '2\\sin x=\\sqrt3', work: '\\sin x=\\frac{\\sqrt3}{2}', res: [60, 120] },
  { eq: '\\sqrt3\\tan x=3', work: '\\tan x=\\sqrt3', res: [60, 240] },
];

const MEDIUM_EQ: TrigEq[] = [
  {
    eq: '2\\sin^2x-\\sin x-1=0',
    work: 't=\\sin x:\\ 2t^2-t-1=0\\Rightarrow t=1,\\ t=-\\frac12',
    res: [90, 210, 330],
  },
  {
    eq: '2\\cos^2x-\\cos x-1=0',
    work: 't=\\cos x:\\ 2t^2-t-1=0\\Rightarrow t=1,\\ t=-\\frac12',
    res: [0, 120, 240],
  },
  {
    eq: '2\\cos^2x+\\cos x-1=0',
    work: 't=\\cos x:\\ 2t^2+t-1=0\\Rightarrow t=\\frac12,\\ t=-1',
    res: [60, 180, 300],
  },
  {
    eq: '2\\sin^2x+\\sin x-1=0',
    work: 't=\\sin x:\\ 2t^2+t-1=0\\Rightarrow t=\\frac12,\\ t=-1',
    res: [30, 150, 270],
  },
  {
    eq: '2\\sin^2x+3\\cos x=0',
    work: '2-2\\cos^2x+3\\cos x=0\\Rightarrow 2\\cos^2x-3\\cos x-2=0\\Rightarrow \\cos x=-\\frac12\\ (\\cos x=2>1)',
    res: [120, 240],
  },
  {
    eq: '\\cos 2x+\\sin x=0',
    work: '1-2\\sin^2x+\\sin x=0\\Rightarrow \\sin x=1,\\ \\sin x=-\\frac12',
    res: [90, 210, 330],
  },
  {
    eq: '\\sin 2x=\\cos x',
    work: '\\cos x\\,(2\\sin x-1)=0\\Rightarrow \\cos x=0,\\ \\sin x=\\frac12',
    res: [30, 90, 150, 270],
  },
  {
    eq: '\\cos 2x=\\cos x',
    work: '2\\cos^2x-\\cos x-1=0\\Rightarrow \\cos x=1,\\ \\cos x=-\\frac12',
    res: [0, 120, 240],
  },
  {
    eq: '2\\cos^2x=\\sqrt3\\sin\\left(\\frac{\\pi}{2}+x\\right)',
    work: '2\\cos^2x=\\sqrt3\\cos x\\Rightarrow \\cos x\\,(2\\cos x-\\sqrt3)=0\\Rightarrow \\cos x=0,\\ \\cos x=\\frac{\\sqrt3}{2}',
    res: [30, 90, 270, 330],
  },
];

const HARD_EQ: TrigEq[] = [
  {
    eq: '\\cos 2x=1-\\cos\\left(\\frac{\\pi}{2}-x\\right)',
    work: '1-2\\sin^2x=1-\\sin x\\Rightarrow \\sin x\\,(2\\sin x-1)=0\\Rightarrow \\sin x=0,\\ \\sin x=\\frac12',
    res: [0, 30, 150, 180],
  },
  {
    eq: '\\sin 2x+\\sqrt2\\sin x=0',
    work: '\\sin x\\,(2\\cos x+\\sqrt2)=0\\Rightarrow \\sin x=0,\\ \\cos x=-\\frac{\\sqrt2}{2}',
    res: [0, 135, 180, 225],
  },
  {
    eq: '4^{\\cos x}-3\\cdot2^{\\cos x}+2=0',
    work: 't=2^{\\cos x}>0:\\ t^2-3t+2=0\\Rightarrow t=1,\\ t=2\\Rightarrow \\cos x=0,\\ \\cos x=1',
    res: [0, 90, 270],
  },
  {
    eq: '\\frac{2\\sin^2x-\\sin x}{2\\cos x-\\sqrt3}=0',
    work: '\\sin x\\,(2\\sin x-1)=0,\\ \\cos x\\ne\\frac{\\sqrt3}{2}\\Rightarrow \\sin x=0,\\ \\sin x=\\frac12',
    res: [0, 150, 180],
    note: T(
      `$x=\\frac{\\pi}{6}+2\\pi k$ ildizlar chiqarib tashlanadi, chunki ularda maxraj $0$ ga teng.`,
      `Корни $x=\\frac{\\pi}{6}+2\\pi k$ отбрасываются: в них знаменатель равен $0$.`,
      `The roots $x=\\frac{\\pi}{6}+2\\pi k$ are discarded: the denominator vanishes there.`,
    ),
  },
  {
    eq: '\\sin 2x=2\\sin x-\\cos x+1',
    work: '2\\sin x\\cos x-2\\sin x+\\cos x-1=0\\Rightarrow (\\cos x-1)(2\\sin x+1)=0',
    res: [0, 210, 330],
  },
  {
    eq: '\\cos^2x-\\frac12\\sin 2x=0',
    work: '\\cos x\\,(\\cos x-\\sin x)=0\\Rightarrow \\cos x=0,\\ \\tan x=1',
    res: [45, 90, 225, 270],
  },
  {
    eq: '2\\sin\\left(x+\\frac{\\pi}{3}\\right)+\\cos 2x=\\sqrt3\\cos x+1',
    work: '\\sin x+\\sqrt3\\cos x+1-2\\sin^2x=\\sqrt3\\cos x+1\\Rightarrow \\sin x\\,(1-2\\sin x)=0',
    res: [0, 30, 150, 180],
  },
  {
    eq: '\\frac{\\cos 2x+\\sin x}{\\cos x}=0',
    work: '2\\sin^2x-\\sin x-1=0,\\ \\cos x\\ne0\\Rightarrow \\sin x=1,\\ \\sin x=-\\frac12',
    res: [210, 330],
    note: T(
      `$\\sin x=1$ da $\\cos x=0$ — bu ildizlar chiqarib tashlanadi.`,
      `При $\\sin x=1$ имеем $\\cos x=0$ — эти корни отбрасываются.`,
      `When $\\sin x=1$ we get $\\cos x=0$, so those roots are discarded.`,
    ),
  },
];

function rootsIn(res: number[], A: number, B: number): number[] {
  const out: number[] = [];
  for (const r of res)
    for (let k = Math.ceil((A - r) / 360); r + 360 * k <= B; k++) out.push(r + 360 * k);
  return out.sort((a, b) => a - b);
}
const fam = (res: number[]) => `(lambda f:${res.map((r) => `f(${r})`).join('+')})`;
const countV = (res: number[], A: number, B: number) =>
  `${fam(res)}(lambda r:floor(S(${B}-r)/360)-ceiling(S(${A}-r)/360)+1)`;
const sumV = (res: number[], A: number, B: number) =>
  `${fam(res)}(lambda r:(lambda p,q:(q-p+1)*(r+180*(p+q)))(ceiling(S(${A}-r)/360),floor(S(${B}-r)/360)))`;
const minV = (res: number[], A: number, B: number) =>
  `Min(*[r+360*ceiling(S(${A}-r)/360) for r in [${res.join(',')}] if r+360*ceiling(S(${A}-r)/360)<=${B}])`;
const maxV = (res: number[], A: number, B: number) =>
  `Max(*[r+360*floor(S(${B}-r)/360) for r in [${res.join(',')}] if r+360*floor(S(${B}-r)/360)>=${A}])`;

function rootDraft(e: TrigEq, A: number, B: number, ask: 'count' | 'sum' | 'min' | 'max') {
  const roots = rootsIn(e.res, A, B);
  const iv = `\\left[${rad(A)};\\ ${rad(B)}\\right]`;
  const ivEn = `\\left[${rad(A)},\\ ${rad(B)}\\right]`;
  const base = e.res.map(rad).join(';\\ ');
  const list = roots.map(rad).join(';\\ ');
  const listDeg = roots.map((x) => `${x}${Dg}`).join(';\\ ');
  const value =
    ask === 'count'
      ? roots.length
      : ask === 'sum'
        ? roots.reduce((a, b) => a + b, 0)
        : ask === 'min'
          ? (roots[0] as number)
          : (roots[roots.length - 1] as number);
  const verify =
    ask === 'count'
      ? countV(e.res, A, B)
      : ask === 'sum'
        ? sumV(e.res, A, B)
        : ask === 'min'
          ? minV(e.res, A, B)
          : maxV(e.res, A, B);
  const q = {
    count: T(
      `$${iv}$ kesmaga tegishli ildizlar sonini toping.`,
      `Найдите число корней, принадлежащих отрезку $${iv}$.`,
      `How many roots lie in the interval $${ivEn}$?`,
    ),
    sum: T(
      `$${iv}$ kesmaga tegishli ildizlar yig'indisini toping. Javobni gradusda yozing.`,
      `Найдите сумму корней, принадлежащих отрезку $${iv}$. Ответ запишите в градусах.`,
      `Find the sum of the roots lying in $${ivEn}$. Give the answer in degrees.`,
    ),
    min: T(
      `$${iv}$ kesmaga tegishli eng kichik ildizni toping. Javobni gradusda yozing.`,
      `Найдите наименьший корень, принадлежащий отрезку $${iv}$. Ответ запишите в градусах.`,
      `Find the smallest root lying in $${ivEn}$. Give the answer in degrees.`,
    ),
    max: T(
      `$${iv}$ kesmaga tegishli eng katta ildizni toping. Javobni gradusda yozing.`,
      `Найдите наибольший корень, принадлежащий отрезку $${iv}$. Ответ запишите в градусах.`,
      `Find the greatest root lying in $${ivEn}$. Give the answer in degrees.`,
    ),
  }[ask];
  const stem = T(
    `$${e.eq}$ tenglama berilgan. ${q.uz}`,
    `Дано уравнение $${e.eq}$. ${q.ru}`,
    `Consider the equation $${e.eq}$. ${q.en}`,
  );
  const steps: Localized[] = [
    Z(`$${e.work}$`),
    T(
      `Bir aylanada $[0;\\ 2\\pi)$ ildizlar: $${base}$; qolganlari $2\\pi k$ qo'shish bilan hosil bo'ladi.`,
      `На одном обороте $[0;\\ 2\\pi)$ корни: $${base}$; остальные получаются прибавлением $2\\pi k$.`,
      `On one turn $[0,\\ 2\\pi)$ the roots are $${base}$; all others differ by $2\\pi k$.`,
    ),
  ];
  if (e.note) steps.push(e.note);
  steps.push(
    T(
      `Kesmadagi ildizlar: $${list}$, ya'ni $${listDeg}$.`,
      `Корни на отрезке: $${list}$, т.е. $${listDeg}$.`,
      `Roots in the interval: $${list}$, i.e. $${listDeg}$.`,
    ),
  );
  const fin = {
    count: T(
      `Ildizlar soni: $${value}$.`,
      `Число корней: $${value}$.`,
      `Number of roots: $${value}$.`,
    ),
    sum: T(
      `Yig'indi: $${roots.join('+').replace(/\+-/g, '-')}=${value}$.`,
      `Сумма: $${roots.join('+').replace(/\+-/g, '-')}=${value}$.`,
      `Sum: $${roots.join('+').replace(/\+-/g, '-')}=${value}$.`,
    ),
    min: T(
      `Eng kichigi: $${value}${Dg}$.`,
      `Наименьший: $${value}${Dg}$.`,
      `The smallest is $${value}${Dg}$.`,
    ),
    max: T(
      `Eng kattasi: $${value}${Dg}$.`,
      `Наибольший: $${value}${Dg}$.`,
      `The greatest is $${value}${Dg}$.`,
    ),
  }[ask];
  steps.push(fin);
  return num(
    stem,
    value,
    steps,
    [
      T(
        `Avval tenglamani eng sodda trigonometrik tenglamalarga keltiring.`,
        `Сначала сведите уравнение к простейшим тригонометрическим.`,
        `First reduce the equation to elementary trigonometric equations.`,
      ),
      T(
        `Hosil bo'lgan tenglamalar: $${e.work.split('\\Rightarrow').pop() ?? ''}$. Ularning $[0;2\\pi)$ dagi yechimlarini birlik aylanada toping.`,
        `Получаем: $${e.work.split('\\Rightarrow').pop() ?? ''}$. Найдите их решения на $[0;2\\pi)$ по единичной окружности.`,
        `You get $${e.work.split('\\Rightarrow').pop() ?? ''}$. Find their solutions on $[0,2\\pi)$ using the unit circle.`,
      ),
      T(
        `Har bir seriyaga $\\pm2\\pi$ qo'shib, $${iv}$ ga tushganlarini yozing (chegaralar ham kiradi).`,
        `Прибавляя к каждой серии $\\pm2\\pi$, выпишите корни, попавшие в $${iv}$ (концы включены).`,
        `Add $\\pm2\\pi$ to each series and list the roots that fall into $${ivEn}$ (endpoints included).`,
      ),
    ],
    verify,
  );
}

function pickInterval(r: { int: (a: number, b: number) => number }, minW: number, maxW: number) {
  const A = 90 * r.int(-4, 4);
  const B = A + 90 * r.int(minW, maxW);
  return [A, B] as const;
}

const rootSelection: SkillDef = {
  id: 'ege-root-selection',
  title: T(
    'Tenglama ildizlarini oraliqdan tanlash',
    'Отбор корней уравнения на промежутке',
    'Selecting roots of an equation on an interval',
  ),
  theory: T(
    `EGE profil 13-topshirig'ining b) bandida tenglama ildizlaridan berilgan kesmaga tegishlilarini tanlash talab qilinadi. Usul: 1) tenglamani eng sodda tenglamalarga keltiring (almashtirish $t=\\sin x$, ikki karrali burchak $\\cos 2x=1-2\\sin^2x$, $\\sin 2x=2\\sin x\\cos x$, keltirish formulalari, ko'paytuvchilarga ajratish); 2) yechim seriyalarini yozing, masalan $\\sin x=\\frac12 \\Rightarrow x=\\frac{\\pi}{6}+2\\pi k$ yoki $x=\\frac{5\\pi}{6}+2\\pi k$; 3) ildizlarni tanlang: birlik aylanada kesmani yoy sifatida belgilash, son o'qida sanash yoki $k$ uchun qo'sh tengsizlik yechish: $a\\le x_0+2\\pi k\\le b$. Misol: $2\\cos^2x+\\cos x-1=0$, $t=\\cos x$: $t=\\frac12$ yoki $t=-1$. Seriyalar: $\\pm\\frac{\\pi}{3}+2\\pi k$, $\\pi+2\\pi k$. $\\left[\\pi;\\frac{5\\pi}{2}\\right]$ kesmada: $\\pi,\\ \\frac{5\\pi}{3},\\ \\frac{7\\pi}{3}$ — uchta ildiz. Tipik xatolar: kasr ko'rinishidagi tenglamada maxrajni nolga aylantiruvchi ildizlarni chiqarib tashlamaslik; $|\\cos x|\\le1$ shartini unutish ($\\cos x=2$ yechimga ega emas); kesma chegarasidagi ildizni tashlab yuborish; $\\tan x$ seriyasining davri $\\pi$ ekanini unutish. Maslahat: har bir topilgan ildizni gradusga o'tkazib tekshirib ko'ring ($\\pi=180^\\circ$).`,
    `В пункте б) задания 13 профильного ЕГЭ нужно отобрать корни уравнения, принадлежащие отрезку. Метод: 1) сведите уравнение к простейшим (замена $t=\\sin x$, формулы двойного угла $\\cos 2x=1-2\\sin^2x$, $\\sin 2x=2\\sin x\\cos x$, формулы приведения, разложение на множители); 2) запишите серии решений, например $\\sin x=\\frac12 \\Rightarrow x=\\frac{\\pi}{6}+2\\pi k$ или $x=\\frac{5\\pi}{6}+2\\pi k$; 3) отберите корни: дугой на единичной окружности, перебором на числовой прямой или решением двойного неравенства для $k$: $a\\le x_0+2\\pi k\\le b$. Пример: $2\\cos^2x+\\cos x-1=0$, $t=\\cos x$: $t=\\frac12$ или $t=-1$. Серии: $\\pm\\frac{\\pi}{3}+2\\pi k$, $\\pi+2\\pi k$. На отрезке $\\left[\\pi;\\frac{5\\pi}{2}\\right]$: $\\pi,\\ \\frac{5\\pi}{3},\\ \\frac{7\\pi}{3}$ — три корня. Типичные ошибки: не исключить корни, обращающие знаменатель в ноль; забыть, что $|\\cos x|\\le1$ ($\\cos x=2$ решений не имеет); потерять корень на конце отрезка; забыть, что период серии $\\tan x$ равен $\\pi$. Совет: переведите найденные корни в градусы ($\\pi=180^\\circ$) и проверьте их попадание в отрезок.`,
    `Part b) of task 13 of the profile EGE asks for the roots of an equation that lie in a given interval. Method: 1) reduce the equation to elementary ones (substitution $t=\\sin x$, double-angle formulas $\\cos 2x=1-2\\sin^2x$, $\\sin 2x=2\\sin x\\cos x$, reduction formulas, factoring); 2) write the solution series, e.g. $\\sin x=\\frac12 \\Rightarrow x=\\frac{\\pi}{6}+2\\pi k$ or $x=\\frac{5\\pi}{6}+2\\pi k$; 3) select the roots: mark the interval as an arc of the unit circle, count along the number line, or solve the double inequality $a\\le x_0+2\\pi k\\le b$ for integer $k$. Example: $2\\cos^2x+\\cos x-1=0$, $t=\\cos x$ gives $t=\\frac12$ or $t=-1$. Series: $\\pm\\frac{\\pi}{3}+2\\pi k$ and $\\pi+2\\pi k$. In $\\left[\\pi,\\frac{5\\pi}{2}\\right]$ we get $\\pi,\\ \\frac{5\\pi}{3},\\ \\frac{7\\pi}{3}$ — three roots. Typical mistakes: keeping roots that make a denominator zero; forgetting $|\\cos x|\\le1$ ($\\cos x=2$ has no solutions); losing a root at an endpoint; forgetting that the $\\tan x$ series has period $\\pi$. Exam tip: convert each root to degrees ($\\pi=180^\\circ$) to double-check that it lies in the interval.`,
  ),
  templates: {
    easy: (r) => {
      const e = r.pick(EASY_EQ);
      let [A, B] = pickInterval(r, 2, 6);
      while (rootsIn(e.res, A, B).length === 0) [A, B] = pickInterval(r, 2, 6);
      return rootDraft(e, A, B, 'count');
    },
    medium: (r) => {
      const e = r.pick(MEDIUM_EQ);
      let [A, B] = pickInterval(r, 3, 6);
      while (rootsIn(e.res, A, B).length === 0) [A, B] = pickInterval(r, 3, 6);
      return rootDraft(e, A, B, r.pick(['count', 'count', 'min', 'max'] as const));
    },
    hard: (r) => {
      const e = r.pick(HARD_EQ);
      let [A, B] = pickInterval(r, 3, 6);
      while (rootsIn(e.res, A, B).length === 0) [A, B] = pickInterval(r, 3, 6);
      return rootDraft(e, A, B, r.pick(['count', 'sum', 'min', 'max'] as const));
    },
  },
};

/* =====================================================================
 * Financial problems
 * ===================================================================== */
const CUR = T("so'm", 'сум', 'sum');

/** Annuity loan S for n years at p% with integer payment X. */
function annuity(p: number, n: number, k: number) {
  const q = 100 + p;
  const qn = q ** n;
  const N = 100 * (qn - 100 ** n);
  const D = qn * p;
  const g = gcd(D, N);
  let unit = N / g;
  let xu = D / g;
  while (unit < 1_000_000) {
    unit *= 10;
    xu *= 10;
  }
  return { S: unit * k, X: xu * k };
}

function annuityDraft(p: number, n: number, k: number, askOver: boolean) {
  const { S, X } = annuity(p, n, k);
  const b = `${dp(1 + p / 100)}`;
  const bz = dc(1 + p / 100);
  const value = askOver ? n * X - S : X;
  const verify = `S(${S})*Rational(${100 + p},100)**${n}*Rational(${p},100)/(Rational(${100 + p},100)**${n}-1)${askOver ? `*${n}-${S}` : ''}`;
  const qUz = askOver ? "jami ortiqcha to'lov (foizlar) qancha" : "har yillik to'lov $X$ ni toping";
  const qRu = askOver ? 'найдите общую переплату' : 'найдите ежегодный платёж $X$';
  const qEn = askOver
    ? 'find the total overpayment (interest paid)'
    : 'find the annual payment $X$';
  return num(
    T(
      `Bankdan $${g3(S)}$ ${CUR.uz} kredit $${n}$ yilga olindi. Har yil boshida qarz $${p}\\%$ ga oshadi, so'ng mijoz bir xil $X$ ${CUR.uz} to'laydi; $${n}$ ta to'lovdan keyin qarz to'liq yopiladi. ${qUz.charAt(0).toUpperCase() + qUz.slice(1)}${askOver ? '?' : '.'}`,
      `В банке взят кредит $${g3(S)}$ ${CUR.ru} на $${n}$ года. Каждый год долг увеличивается на $${p}\\%$, после чего клиент вносит одинаковый платёж $X$ ${CUR.ru}; после $${n}$ платежей долг погашен полностью. ${qRu.charAt(0).toUpperCase() + qRu.slice(1)}.`,
      `A loan of $${g3(S)}$ ${CUR.en} is taken for $${n}$ years. Each year the debt grows by $${p}\\%$, then the client pays the same amount $X$ ${CUR.en}; after $${n}$ payments the debt is fully repaid. ${qEn.charAt(0).toUpperCase() + qEn.slice(1)}.`,
    ),
    value,
    [
      T(
        `$b=1+\\frac{${p}}{100}=${bz}$. Oxirgi to'lovdan keyin qarz $0$: $S b^{${n}}-X(b^{${n - 1}}+\\dots+1)=0$.`,
        `$b=1+\\frac{${p}}{100}=${bz}$. После последнего платежа долг $0$: $S b^{${n}}-X(b^{${n - 1}}+\\dots+1)=0$.`,
        `$b=1+\\frac{${p}}{100}=${b}$. After the last payment the debt is $0$: $S b^{${n}}-X(b^{${n - 1}}+\\dots+1)=0$.`,
      ),
      Z(`$X=\\frac{S\\,b^{${n}}(b-1)}{b^{${n}}-1}=${g3(X)}$`),
      ...(askOver
        ? [
            T(
              `Ortiqcha to'lov: $${n}\\cdot${g3(X)}-${g3(S)}=${g3(value)}$.`,
              `Переплата: $${n}\\cdot${g3(X)}-${g3(S)}=${g3(value)}$.`,
              `Overpayment: $${n}\\cdot${g3(X)}-${g3(S)}=${g3(value)}$.`,
            ),
          ]
        : []),
    ],
    [
      T(
        `Qarzni har yil oxirida yozing ($S=${g3(S)}$, $b=${bz}$): $S\\cdot b-X$, keyin $(Sb-X)b-X$, …`,
        `Запишите долг после каждого года ($S=${g3(S)}$, $b=${bz}$): $S\\cdot b-X$, затем $(Sb-X)b-X$, …`,
        `Write the debt after each year ($S=${g3(S)}$, $b=${b}$): $S\\cdot b-X$, then $(Sb-X)b-X$, …`,
      ),
      T(
        `$${n}$-yildan keyin qarz nolga teng — $X$ ga nisbatan chiziqli tenglama hosil bo'ladi.`,
        `После $${n}$-го года долг равен нулю — получится линейное уравнение относительно $X$.`,
        `After year $${n}$ the debt is zero — a linear equation in $X$.`,
      ),
      T(
        `$X=\\frac{S b^{${n}}(b-1)}{b^{${n}}-1}$, $b=${bz}$.${askOver ? " Ortiqcha to'lov $=nX-S$." : ''}`,
        `$X=\\frac{S b^{${n}}(b-1)}{b^{${n}}-1}$, $b=${bz}$.${askOver ? ' Переплата $=nX-S$.' : ''}`,
        `$X=\\frac{S b^{${n}}(b-1)}{b^{${n}}-1}$, $b=${b}$.${askOver ? ' Overpayment $=nX-S$.' : ''}`,
      ),
    ],
    verify,
  );
}

const economic: SkillDef = {
  id: 'ege-economic',
  title: T(
    'Iqtisodiy mazmundagi masala (kredit, omonat)',
    'Экономическая задача (кредиты, вклады)',
    'Financial problems (loans and deposits)',
  ),
  theory: T(
    `Murakkab foiz: omonat har yil $p\\%$ ga oshsa, $n$ yildan keyin $S_n=S\\left(1+\\frac{p}{100}\\right)^n$. Belgilash $b=1+\\frac{p}{100}$ hisobni soddalashtiradi. Annuitet (teng to'lovli) kredit: har yili qarz $b$ marta oshadi, so'ng $X$ to'lanadi. $n$ to'lovdan keyin qarz nol: $Sb^n=X(b^{n-1}+\\dots+b+1)$, demak $X=\\frac{Sb^n(b-1)}{b^n-1}$. Misol: $S=2\\,100\\,000$, $p=10\\%$, $n=2$: $X=\\frac{2\\,100\\,000\\cdot1{,}21\\cdot0{,}1}{0{,}21}=1\\,210\\,000$, ortiqcha to'lov $2X-S=320\\,000$. Differensial to'lov: qarz har oy bir xil miqdorga ($\\frac{S}{n}$) kamayadi, foiz esa qolgan qarzdan hisoblanadi. Foizlar yig'indisi $\\frac{r}{100}\\cdot\\frac{S}{n}(n+(n-1)+\\dots+1)=\\frac{rS(n+1)}{200}$, jami to'lov $S\\left(1+\\frac{r(n+1)}{200}\\right)$. Birinchi (eng katta) to'lov: $\\frac{S}{n}+\\frac{r}{100}S$. Tipik xatolar: foizni dastlabki summadan emas, joriy qarzdan hisoblash kerakligini unutish; to'lovlar soni va yillar sonini adashtirish; murakkab foiz o'rniga oddiy foiz qo'llash. Maslahat: qarzni jadval ko'rinishida (yil — qarz — to'lov) yozing va hisoblarni $b$ orqali qiling, faqat oxirida sonlarni qo'ying.`,
    `Сложные проценты: если вклад ежегодно растёт на $p\\%$, то через $n$ лет $S_n=S\\left(1+\\frac{p}{100}\\right)^n$. Обозначение $b=1+\\frac{p}{100}$ упрощает выкладки. Аннуитетный кредит (равные платежи): каждый год долг умножается на $b$, затем вносится $X$. После $n$ платежей долг равен нулю: $Sb^n=X(b^{n-1}+\\dots+b+1)$, откуда $X=\\frac{Sb^n(b-1)}{b^n-1}$. Пример: $S=2\\,100\\,000$, $p=10\\%$, $n=2$: $X=\\frac{2\\,100\\,000\\cdot1{,}21\\cdot0{,}1}{0{,}21}=1\\,210\\,000$, переплата $2X-S=320\\,000$. Дифференцированные платежи: долг каждый месяц уменьшается на одну и ту же величину $\\frac{S}{n}$, а проценты начисляются на остаток. Сумма процентов $\\frac{r}{100}\\cdot\\frac{S}{n}(n+(n-1)+\\dots+1)=\\frac{rS(n+1)}{200}$, всего выплачено $S\\left(1+\\frac{r(n+1)}{200}\\right)$. Первый (наибольший) платёж: $\\frac{S}{n}+\\frac{r}{100}S$. Типичные ошибки: начислять проценты на исходную сумму, а не на текущий долг; путать число платежей и число лет; применять простые проценты вместо сложных. Совет: ведите таблицу (год — долг — платёж), считайте в буквах через $b$ и подставляйте числа в конце.`,
    `Compound interest: if a deposit grows by $p\\%$ every year, after $n$ years $S_n=S\\left(1+\\frac{p}{100}\\right)^n$. Writing $b=1+\\frac{p}{100}$ simplifies the algebra. Annuity loan (equal payments): each year the debt is multiplied by $b$, then $X$ is paid. After $n$ payments the debt is zero: $Sb^n=X(b^{n-1}+\\dots+b+1)$, so $X=\\frac{Sb^n(b-1)}{b^n-1}$. Example: $S=2\\,100\\,000$, $p=10\\%$, $n=2$: $X=\\frac{2\\,100\\,000\\cdot1.21\\cdot0.1}{0.21}=1\\,210\\,000$, overpayment $2X-S=320\\,000$. Differentiated payments: the debt decreases each month by the same amount $\\frac{S}{n}$ and interest is charged on the remaining debt. Total interest is $\\frac{r}{100}\\cdot\\frac{S}{n}(n+(n-1)+\\dots+1)=\\frac{rS(n+1)}{200}$, so the total paid is $S\\left(1+\\frac{r(n+1)}{200}\\right)$. The first (largest) payment is $\\frac{S}{n}+\\frac{r}{100}S$. Typical mistakes: charging interest on the original amount instead of the current debt; confusing the number of payments with the number of years; using simple instead of compound interest. Exam tip: keep a table (year — debt — payment), work with the letter $b$ and substitute numbers only at the end.`,
  ),
  templates: {
    easy: (r) => {
      const S = 1_000_000 * r.int(1, 20);
      const p = r.pick([10, 20, 30]);
      const n = r.int(2, 3);
      const askInt = r.int(0, 1) === 1;
      const fin = (S * (100 + p) ** n) / 100 ** n;
      const value = askInt ? fin - S : fin;
      const bz = dc(1 + p / 100);
      const b = dp(1 + p / 100);
      return num(
        T(
          `Omonatga $${g3(S)}$ ${CUR.uz} qo'yildi. Bank har yil oxirida omonatni $${p}\\%$ ga oshiradi (murakkab foiz). ${askInt ? `$${n}$ yilda qancha foiz daromad olinadi?` : `$${n}$ yildan keyin omonatda qancha pul bo'ladi?`}`,
          `На вклад положили $${g3(S)}$ ${CUR.ru}. В конце каждого года банк увеличивает вклад на $${p}\\%$ (сложные проценты). ${askInt ? `Какой доход принесёт вклад за $${n}$ года?` : `Сколько денег будет на вкладе через $${n}$ года?`}`,
          `A deposit of $${g3(S)}$ ${CUR.en} is made. At the end of each year the bank increases it by $${p}\\%$ (compound interest). ${askInt ? `How much interest is earned in $${n}$ years?` : `How much money is in the account after $${n}$ years?`}`,
        ),
        value,
        [
          T(
            `Har yil omonat $${bz}$ marta oshadi: $S_${n}=${g3(S)}\\cdot${bz}^${n}$.`,
            `Каждый год вклад умножается на $${bz}$: $S_${n}=${g3(S)}\\cdot${bz}^${n}$.`,
            `Each year the deposit is multiplied by $${b}$: $S_${n}=${g3(S)}\\cdot${b}^${n}$.`,
          ),
          T(
            `$S_${n}=${g3(fin)}$${askInt ? `; daromad $${g3(fin)}-${g3(S)}=${g3(value)}$` : ''}.`,
            `$S_${n}=${g3(fin)}$${askInt ? `; доход $${g3(fin)}-${g3(S)}=${g3(value)}$` : ''}.`,
            `$S_${n}=${g3(fin)}$${askInt ? `; interest $${g3(fin)}-${g3(S)}=${g3(value)}$` : ''}.`,
          ),
        ],
        [
          T(
            `Murakkab foiz formulasini eslang: $S_n=S\\left(1+\\frac{p}{100}\\right)^n$.`,
            `Вспомните формулу сложных процентов: $S_n=S\\left(1+\\frac{p}{100}\\right)^n$.`,
            `Recall the compound interest formula $S_n=S\\left(1+\\frac{p}{100}\\right)^n$.`,
          ),
          T(
            `Bu yerda ko'paytuvchi $b=${bz}$, daraja $n=${n}$.`,
            `Здесь множитель $b=${bz}$, показатель $n=${n}$.`,
            `Here the factor is $b=${b}$ and $n=${n}$.`,
          ),
          askInt
            ? T(
                `Daromad = yakuniy summa − boshlang'ich summa.`,
                `Доход = итоговая сумма − начальная сумма.`,
                `Interest = final amount − initial amount.`,
              )
            : T(
                `$${g3(S)}$ ni $${bz}$ ga $${n}$ marta ko'paytiring.`,
                `Умножьте $${g3(S)}$ на $${bz}$ ровно $${n}$ раза.`,
                `Multiply $${g3(S)}$ by $${b}$ exactly $${n}$ times.`,
              ),
        ],
        `S(${S})*Rational(${100 + p},100)**${n}${askInt ? `-${S}` : ''}`,
      );
    },
    medium: (r) => {
      if (r.int(0, 2) > 0) {
        return annuityDraft(r.pick([10, 20, 25, 50]), 2, r.int(1, 5), r.int(0, 1) === 1);
      }
      const p = r.pick([5, 6, 8, 10, 12, 15, 20, 25]);
      const f = r.pick([2, 3]);
      const value = Math.ceil(Math.log(f) / Math.log(1 + p / 100));
      const b = 1 + p / 100;
      const lo = Number((b ** (value - 1)).toFixed(3));
      const hi = Number((b ** value).toFixed(3));
      const fw = T(
        f === 2 ? 'ikki' : 'uch',
        f === 2 ? 'вдвое' : 'втрое',
        f === 2 ? 'double' : 'triple',
      );
      return num(
        T(
          `Omonat har yil $${p}\\%$ ga oshadi (murakkab foiz). Kamida necha to'liq yildan keyin omonat ${fw.uz} barobardan kam bo'lmaydi?`,
          `Вклад ежегодно увеличивается на $${p}\\%$ (сложные проценты). Через какое наименьшее целое число лет вклад вырастет не менее чем ${fw.ru}?`,
          `A deposit grows by $${p}\\%$ per year (compound interest). After how many whole years at least will it ${fw.en} (or more)?`,
        ),
        value,
        [
          T(
            `Shart: $${dc(b)}^n\\ge${f}$.`,
            `Условие: $${dc(b)}^n\\ge${f}$.`,
            `Condition: $${dp(b)}^n\\ge${f}$.`,
          ),
          T(
            `$${dc(b)}^{${value - 1}}\\approx${dc(lo)}<${f}$, $${dc(b)}^{${value}}\\approx${dc(hi)}\\ge${f}$, demak $n=${value}$.`,
            `$${dc(b)}^{${value - 1}}\\approx${dc(lo)}<${f}$, $${dc(b)}^{${value}}\\approx${dc(hi)}\\ge${f}$, значит $n=${value}$.`,
            `$${dp(b)}^{${value - 1}}\\approx${dp(lo)}<${f}$ and $${dp(b)}^{${value}}\\approx${dp(hi)}\\ge${f}$, so $n=${value}$.`,
          ),
        ],
        [
          T(
            `$n$ yildan keyin omonat $S\\cdot${dc(b)}^n$ ga teng.`,
            `Через $n$ лет вклад равен $S\\cdot${dc(b)}^n$.`,
            `After $n$ years the deposit equals $S\\cdot${dp(b)}^n$.`,
          ),
          T(
            `$S$ qisqaradi: $${dc(b)}^n\\ge${f}$ tengsizlikni yeching.`,
            `$S$ сокращается: решите $${dc(b)}^n\\ge${f}$.`,
            `$S$ cancels: solve $${dp(b)}^n\\ge${f}$.`,
          ),
          T(
            `$${dc(b)}$ ning ketma-ket darajalarini hisoblang yoki $n\\ge\\log_{${dc(b)}}${f}$ dan foydalaning.`,
            `Вычисляйте последовательные степени $${dc(b)}$ или используйте $n\\ge\\log_{${dc(b)}}${f}$.`,
            `Compute successive powers of $${dp(b)}$ or use $n\\ge\\log_{${dp(b)}}${f}$.`,
          ),
        ],
        `ceiling(log(${f})/log(Rational(${100 + p},100)))`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 4);
      if (kind === 4) return annuityDraft(r.pick([10, 20, 50]), 3, r.int(1, 4), r.int(0, 1) === 1);
      const hints = [
        T(
          `Differensial to'lovda qarz har oy $\\frac{S}{n}$ ga kamayadi; foiz qolgan qarzdan olinadi.`,
          `При дифференцированных платежах долг каждый месяц уменьшается на $\\frac{S}{n}$; проценты начисляются на остаток.`,
          `With differentiated payments the debt drops by $\\frac{S}{n}$ each month; interest is charged on the remaining debt.`,
        ),
        T(
          `Qoldiqlar: $S,\\ \\frac{n-1}{n}S,\\ \\dots,\\ \\frac{1}{n}S$; foizlar yig'indisi $\\frac{r}{100}\\cdot\\frac{S}{n}\\cdot\\frac{n(n+1)}{2}$.`,
          `Остатки: $S,\\ \\frac{n-1}{n}S,\\ \\dots,\\ \\frac{1}{n}S$; сумма процентов $\\frac{r}{100}\\cdot\\frac{S}{n}\\cdot\\frac{n(n+1)}{2}$.`,
          `Balances: $S,\\ \\frac{n-1}{n}S,\\ \\dots,\\ \\frac{1}{n}S$; total interest $\\frac{r}{100}\\cdot\\frac{S}{n}\\cdot\\frac{n(n+1)}{2}$.`,
        ),
        T(
          `Ortiqcha to'lov ulushi: $\\frac{r(n+1)}{2}\\%$ — shu formuladan noma'lumni toping.`,
          `Переплата в процентах: $\\frac{r(n+1)}{2}\\%$ — найдите из неё неизвестное.`,
          `The overpayment as a percentage is $\\frac{r(n+1)}{2}\\%$ — solve for the unknown.`,
        ),
      ] as const;
      const intro = (n: number, r0: string) =>
        T(
          `Kredit $${n}$ oyga olindi. Har oy boshida qarz ${r0} ga oshadi, oy oxirida to'lov qilinadi; har bir to'lovdan keyin qarz oldingi oyga nisbatan bir xil miqdorga kamayadi.`,
          `Кредит взят на $${n}$ месяцев. В начале каждого месяца долг возрастает на ${r0}, в конце месяца вносится платёж; после каждого платежа долг уменьшается на одну и ту же величину по сравнению с предыдущим месяцем.`,
          `A loan is taken for $${n}$ months. At the start of each month the debt grows by ${r0}, and a payment is made at the end of the month; after every payment the debt is smaller than the previous month's by the same amount.`,
        );
      if (kind === 0) {
        const n = r.int(6, 24);
        const rr = r.int(1, 3);
        const S = 1_000_000 * r.int(2, 12);
        const value = S + (S * rr * (n + 1)) / 200;
        const it = intro(n, `$${rr}\\%$`);
        return num(
          T(
            `${it.uz} Kredit summasi $${g3(S)}$ ${CUR.uz}. Jami qancha to'lanadi?`,
            `${it.ru} Сумма кредита $${g3(S)}$ ${CUR.ru}. Сколько всего будет выплачено?`,
            `${it.en} The loan is $${g3(S)}$ ${CUR.en}. How much is paid in total?`,
          ),
          value,
          [
            T(
              `Foizlar: $\\frac{${rr}}{100}\\cdot\\frac{${g3(S)}}{${n}}\\cdot\\frac{${n}\\cdot${n + 1}}{2}=${g3(value - S)}$.`,
              `Проценты: $\\frac{${rr}}{100}\\cdot\\frac{${g3(S)}}{${n}}\\cdot\\frac{${n}\\cdot${n + 1}}{2}=${g3(value - S)}$.`,
              `Interest: $\\frac{${rr}}{100}\\cdot\\frac{${g3(S)}}{${n}}\\cdot\\frac{${n}\\cdot${n + 1}}{2}=${g3(value - S)}$.`,
            ),
            T(
              `Jami: $${g3(S)}+${g3(value - S)}=${g3(value)}$.`,
              `Всего: $${g3(S)}+${g3(value - S)}=${g3(value)}$.`,
              `Total: $${g3(S)}+${g3(value - S)}=${g3(value)}$.`,
            ),
          ],
          [hints[0], hints[1], hints[2]],
          `S(${S})+Rational(${rr},100)*Rational(${S},${n})*${n}*${n + 1}/2`,
        );
      }
      if (kind === 3) {
        const n = r.int(5, 20);
        const rr = r.int(1, 4);
        const S = n * 100_000 * r.int(2, 9);
        const value = S / n + (S * rr) / 100;
        const it = intro(n, `$${rr}\\%$`);
        return num(
          T(
            `${it.uz} Kredit summasi $${g3(S)}$ ${CUR.uz}. Eng katta oylik to'lovni toping.`,
            `${it.ru} Сумма кредита $${g3(S)}$ ${CUR.ru}. Найдите наибольший ежемесячный платёж.`,
            `${it.en} The loan is $${g3(S)}$ ${CUR.en}. Find the largest monthly payment.`,
          ),
          value,
          [
            T(
              `To'lov = $\\frac{S}{n}$ + joriy qarz foizi; qarz eng katta bo'lgan birinchi oyda to'lov eng katta.`,
              `Платёж = $\\frac{S}{n}$ + проценты на текущий долг; наибольший — в первый месяц, когда долг максимален.`,
              `Payment = $\\frac{S}{n}$ + interest on the current debt; it is largest in the first month, when the debt is largest.`,
            ),
            Z(
              `$\\frac{${g3(S)}}{${n}}+\\frac{${rr}}{100}\\cdot${g3(S)}=${g3(S / n)}+${g3((S * rr) / 100)}=${g3(value)}$`,
            ),
          ],
          [
            hints[0],
            T(
              `Har oy to'lov: asosiy qarzdan $\\frac{S}{n}$ va foizlar.`,
              `Каждый платёж: $\\frac{S}{n}$ основного долга плюс проценты.`,
              `Each payment: $\\frac{S}{n}$ of principal plus interest.`,
            ),
            T(
              `Birinchi oyda foiz butun $S$ dan olinadi.`,
              `В первый месяц проценты берутся со всей суммы $S$.`,
              `In the first month interest is charged on the whole $S$.`,
            ),
          ],
          `Rational(${S},${n})+Rational(${rr},100)*${S}`,
        );
      }
      // kind 1: find n; kind 2: find r
      let n = r.int(5, 30);
      const rr = r.int(1, 4);
      if (rr % 2 === 1 && n % 2 === 0) n += 1;
      const o = (rr * (n + 1)) / 2;
      if (kind === 1) {
        const iN = (l: 'uz' | 'ru' | 'en') => intro(0, `$${rr}\\%$`)[l].replace(/\$0\$/, '$n$');
        return num(
          T(
            `${iN('uz')} Jami to'lov kredit summasidan $${o}\\%$ ga ko'p bo'ldi. $n$ ni toping.`,
            `${iN('ru')} Общая сумма выплат оказалась на $${o}\\%$ больше суммы кредита. Найдите $n$.`,
            `${iN('en')} The total paid turned out to be $${o}\\%$ more than the loan. Find $n$.`,
          ),
          n,
          [Z(`$\\frac{${rr}(n+1)}{2}=${o}$`), Z(`$n+1=${(2 * o) / rr}$, $n=${n}$`)],
          [hints[0], hints[1], hints[2]],
          `solve(Eq(Rational(${rr},2)*(n+1),${o}),n)[0]`,
        );
      }
      const it = intro(n, '$r\\%$');
      return num(
        T(
          `${it.uz} Jami to'lov kredit summasidan $${o}\\%$ ga ko'p bo'ldi. $r$ ni toping.`,
          `${it.ru} Общая сумма выплат оказалась на $${o}\\%$ больше суммы кредита. Найдите $r$.`,
          `${it.en} The total paid turned out to be $${o}\\%$ more than the loan. Find $r$.`,
        ),
        rr,
        [Z(`$\\frac{r\\cdot(${n}+1)}{2}=${o}$`), Z(`$r=\\frac{2\\cdot${o}}{${n + 1}}=${rr}$`)],
        [hints[0], hints[1], hints[2]],
        `solve(Eq(r*${n + 1}/2,${o}),r)[0]`,
      );
    },
  },
};

/* =====================================================================
 * Problems with a parameter
 * ===================================================================== */
const pm = (k: number) => (k < 0 ? `-${-k}` : `+${k}`);
/** Signed term k·v with 1 and 0 handled: +x, -3x, '' */
const cx = (k: number, v = 'x') =>
  k === 0 ? '' : `${k < 0 ? '-' : '+'}${Math.abs(k) === 1 ? '' : Math.abs(k)}${v}`;

const parameter: SkillDef = {
  id: 'ege-parameter',
  title: T('Parametrli masalalar', 'Задачи с параметром', 'Problems with a parameter'),
  theory: T(
    `Parametrli masalada $a$ ning har bir qiymati uchun alohida tenglama hosil bo'ladi; $a$ ning qaysi qiymatlarida yechimlar soni yoki xossasi shartni qanoatlantirishini topish kerak. Asosiy usullar. 1) Analitik: kvadrat uchhad $x^2+px+q$ uchun $D=p^2-4q$; $D=0$ — bitta ildiz, $D>0$ — ikkita. Viyet teoremasi: $x_1+x_2=-p$, $x_1x_2=q$; ikkala ildiz musbat $\\iff D\\ge0,\\ x_1x_2>0,\\ x_1+x_2>0$. Bosh koeffitsiyentda parametr bo'lsa, $a=0$ holini alohida ko'ring (tenglama chiziqli bo'ladi!). 2) Grafik: $f(x)=a$ tenglamaning yechimlar soni $y=f(x)$ grafigi va gorizontal $y=a$ to'g'ri chiziqning kesishish nuqtalari soniga teng. Misol: $|x^2-4x|=a$. Grafik — parabolaning manfiy qismi yuqoriga aks ettirilgan, "o'rkach" balandligi $4$. $a=4$ da $3$ ta yechim, $0<a<4$ da $4$ ta, $a>4$ yoki $a=0$ da $2$ ta. 3) Geometrik: tizim $x^2+y^2=a$, $|x|+|y|=k$ — aylana va kvadrat; yechimlar soni ularning kesishish nuqtalari. Tipik xatolar: $a=0$ holini yo'qotish, kasr maxrajining nolini hisobga olmaslik, qat'iy/noqat'iy tengsizlikni adashtirish. Maslahat: avval grafik chizing, so'ng chegaraviy qiymatlarni analitik tekshiring.`,
    `В задаче с параметром каждому значению $a$ соответствует своё уравнение; нужно найти, при каких $a$ число решений или их свойства удовлетворяют условию. Основные методы. 1) Аналитический: для трёхчлена $x^2+px+q$ дискриминант $D=p^2-4q$; $D=0$ — один корень, $D>0$ — два. Теорема Виета: $x_1+x_2=-p$, $x_1x_2=q$; оба корня положительны $\\iff D\\ge0,\\ x_1x_2>0,\\ x_1+x_2>0$. Если параметр стоит при старшем коэффициенте, отдельно рассмотрите $a=0$ (уравнение становится линейным!). 2) Графический: число решений $f(x)=a$ равно числу точек пересечения графика $y=f(x)$ с горизонталью $y=a$. Пример: $|x^2-4x|=a$. График — парабола, у которой отрицательная часть отражена вверх, высота «горба» $4$. При $a=4$ — $3$ решения, при $0<a<4$ — $4$, при $a>4$ или $a=0$ — $2$. 3) Геометрический: система $x^2+y^2=a$, $|x|+|y|=k$ — окружность и квадрат; число решений — число их общих точек. Типичные ошибки: потерять случай $a=0$, не учесть нули знаменателя, перепутать строгие и нестрогие неравенства. Совет: сначала нарисуйте картинку, затем проверьте граничные значения аналитически.`,
    `In a parameter problem every value of $a$ gives its own equation; you must find the values of $a$ for which the number of solutions (or their properties) satisfy a condition. Main methods. 1) Analytic: for $x^2+px+q$ the discriminant is $D=p^2-4q$; $D=0$ gives one root, $D>0$ two. Vieta: $x_1+x_2=-p$, $x_1x_2=q$; both roots are positive $\\iff D\\ge0,\\ x_1x_2>0,\\ x_1+x_2>0$. If the parameter multiplies the leading term, treat $a=0$ separately (the equation becomes linear!). 2) Graphical: the number of solutions of $f(x)=a$ equals the number of intersections of $y=f(x)$ with the horizontal line $y=a$. Example: $|x^2-4x|=a$. The graph is a parabola whose negative part is reflected upward, with a "hump" of height $4$. For $a=4$ there are $3$ solutions, for $0<a<4$ four, for $a>4$ or $a=0$ two. 3) Geometric: the system $x^2+y^2=a$, $|x|+|y|=k$ is a circle and a square; the number of solutions is the number of common points. Typical mistakes: losing the case $a=0$, ignoring zeros of a denominator, mixing strict and non-strict inequalities. Exam tip: draw the picture first, then check the boundary values analytically.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = 2 * r.nz(-6, 6);
        const value = (p * p) / 4;
        return num(
          T(
            `$a$ ning qanday qiymatida $x^2${cx(p)}+a=0$ tenglama yagona ildizga ega?`,
            `При каком значении $a$ уравнение $x^2${cx(p)}+a=0$ имеет единственный корень?`,
            `For which value of $a$ does $x^2${cx(p)}+a=0$ have exactly one root?`,
          ),
          value,
          [
            Z(`$D=${pN(p)}^2-4a=${p * p}-4a$`),
            T(
              `Yagona ildiz $\\iff D=0$: $a=${value}$.`,
              `Единственный корень $\\iff D=0$: $a=${value}$.`,
              `Exactly one root $\\iff D=0$: $a=${value}$.`,
            ),
          ],
          [
            T(
              `Kvadrat tenglama qachon bitta ildizga ega?`,
              `Когда квадратное уравнение имеет один корень?`,
              `When does a quadratic have a single root?`,
            ),
            T(
              `Diskriminant nolga teng bo'lishi kerak.`,
              `Дискриминант должен быть равен нулю.`,
              `The discriminant must be zero.`,
            ),
            Z(`$${p * p}-4a=0$`),
          ],
          `solve(Eq(${pN(p)}**2-4*a,0),a)[0]`,
        );
      }
      if (kind === 1) {
        const m = r.int(1, 6);
        const divs: number[] = [];
        for (let d = 1; d <= m * m; d++) if ((m * m) % d === 0 && d <= 12) divs.push(d);
        const c = r.pick(divs) * (r.int(0, 1) ? 1 : -1);
        const b = 2 * m * (r.int(0, 1) ? 1 : -1);
        const value = (m * m) / c;
        return num(
          T(
            `$ax^2${pm(b)}x${pm(c)}=0$ tenglama aynan bitta ildizga ega bo'ladigan $a$ ning barcha qiymatlari yig'indisini toping.`,
            `Найдите сумму всех значений $a$, при которых уравнение $ax^2${pm(b)}x${pm(c)}=0$ имеет ровно один корень.`,
            `Find the sum of all values of $a$ for which $ax^2${pm(b)}x${pm(c)}=0$ has exactly one root.`,
          ),
          value,
          [
            T(
              `$a=0$: $${cv(b, 'x')}${pm(c)}=0$ — chiziqli, bitta ildiz. Demak $a=0$ mos.`,
              `$a=0$: $${cv(b, 'x')}${pm(c)}=0$ — линейное, один корень. Значит, $a=0$ подходит.`,
              `$a=0$: $${cv(b, 'x')}${pm(c)}=0$ is linear with one root, so $a=0$ works.`,
            ),
            T(
              `$a\\ne0$: $D=${b * b}-4a\\cdot ${pN(c)}=0\\Rightarrow a=${value}$. Yig'indi: $0${sN(value)}=${value}$.`,
              `$a\\ne0$: $D=${b * b}-4a\\cdot ${pN(c)}=0\\Rightarrow a=${value}$. Сумма: $0${sN(value)}=${value}$.`,
              `$a\\ne0$: $D=${b * b}-4a\\cdot ${pN(c)}=0\\Rightarrow a=${value}$. Sum: $0${sN(value)}=${value}$.`,
            ),
          ],
          [
            T(
              `$ax^2${pm(b)}x${pm(c)}=0$ da bosh koeffitsiyent $a$ nolga teng bo'lishi mumkinmi?`,
              `Может ли старший коэффициент $a$ в $ax^2${pm(b)}x${pm(c)}=0$ быть равен нулю?`,
              `Can the leading coefficient $a$ of $ax^2${pm(b)}x${pm(c)}=0$ be zero?`,
            ),
            T(
              `$a=0$ da tenglama chiziqli bo'ladi — u ham bitta ildizga ega.`,
              `При $a=0$ уравнение линейное — у него тоже один корень.`,
              `For $a=0$ the equation is linear — it also has one root.`,
            ),
            T(
              `$a\\ne0$ da $D=0$ shartini yozing: $D=${b * b}-4a\\cdot ${pN(c)}$.`,
              `При $a\\ne0$ запишите условие $D=0$: $D=${b * b}-4a\\cdot ${pN(c)}$.`,
              `For $a\\ne0$ write the condition $D=0$: $D=${b * b}-4a\\cdot ${pN(c)}$.`,
            ),
          ],
          `0+solve(Eq(${pN(b)}**2-4*a*${pN(c)},0),a)[0]`,
        );
      }
      const p = r.nz(-9, 9);
      const L = -r.int(0, 10);
      const R = r.int(25, 40);
      const top = Math.ceil((p * p) / 4) - 1;
      const value = Math.min(R, top) - L + 1;
      return num(
        T(
          `$x^2${cx(p)}+a=0$ tenglama ikkita turli ildizga ega bo'ladigan $[${L};\\ ${R}]$ kesmadagi butun $a$ lar nechta?`,
          `Сколько целых $a$ из отрезка $[${L};\\ ${R}]$, при которых уравнение $x^2${cx(p)}+a=0$ имеет два различных корня?`,
          `How many integers $a$ in $[${L},\\ ${R}]$ make $x^2${cx(p)}+a=0$ have two distinct roots?`,
        ),
        value,
        [
          T(
            `$D=${p * p}-4a>0\\iff a<${p * p}/4=${dc((p * p) / 4)}$.`,
            `$D=${p * p}-4a>0\\iff a<${p * p}/4=${dc((p * p) / 4)}$.`,
            `$D=${p * p}-4a>0\\iff a<${p * p}/4=${dp((p * p) / 4)}$.`,
          ),
          T(
            `Butun $a$: $${L}\\le a\\le${Math.min(R, top)}$, soni $${Math.min(R, top)}-${pN(L)}+1=${value}$.`,
            `Целые $a$: $${L}\\le a\\le${Math.min(R, top)}$, их $${Math.min(R, top)}-${pN(L)}+1=${value}$.`,
            `Integers: $${L}\\le a\\le${Math.min(R, top)}$, that is $${Math.min(R, top)}-${pN(L)}+1=${value}$.`,
          ),
        ],
        [
          T(
            `Ikki turli ildiz $\\iff D>0$.`,
            `Два различных корня $\\iff D>0$.`,
            `Two distinct roots $\\iff D>0$.`,
          ),
          Z(`$D=${p * p}-4a$`),
          T(
            `$a<${dc((p * p) / 4)}$ va $a\\ge${L}$ bo'lgan butun sonlarni sanang.`,
            `Посчитайте целые числа с $a<${dc((p * p) / 4)}$ и $a\\ge${L}$.`,
            `Count the integers with $a<${dp((p * p) / 4)}$ and $a\\ge${L}$.`,
          ),
        ],
        `Min(${R},ceiling(Rational(${p * p},4))-1)-${pN(L)}+1`,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const k = r.int(1, 4);
        const L = r.int(-8, 2);
        const R = L + 2 * k + r.int(3, 10);
        const lo = L + k;
        const hi = R - k;
        const cnt = hi - lo + 1;
        const askSum = r.int(0, 1) === 1;
        const value = askSum ? ((lo + hi) * cnt) / 2 : cnt;
        const w = askSum
          ? T("yig'indisini", 'сумму', 'the sum')
          : T('sonini', 'количество', 'the number');
        return num(
          T(
            `$x^2-2ax+a^2-${k * k}=0$ tenglamaning ikkala ildizi $[${L};\\ ${R}]$ kesmada yotadigan butun $a$ lar ${w.uz} toping.`,
            `Найдите ${w.ru} целых $a$, при которых оба корня уравнения $x^2-2ax+a^2-${k * k}=0$ лежат на отрезке $[${L};\\ ${R}]$.`,
            `Find ${w.en} of integers $a$ for which both roots of $x^2-2ax+a^2-${k * k}=0$ lie in $[${L},\\ ${R}]$.`,
          ),
          value,
          [
            Z(`$(x-a)^2=${k * k}\\Rightarrow x_1=a-${k},\\ x_2=a+${k}$`),
            Z(`$${L}\\le a-${k},\\ a+${k}\\le${R}\\Rightarrow ${lo}\\le a\\le${hi}$`),
            T(
              askSum
                ? `Yig'indi: $\\frac{(${lo}${sN(hi)})\\cdot${cnt}}{2}=${value}$.`
                : `Butun qiymatlar soni: $${hi}-${pN(lo)}+1=${value}$.`,
              askSum
                ? `Сумма: $\\frac{(${lo}${sN(hi)})\\cdot${cnt}}{2}=${value}$.`
                : `Количество целых: $${hi}-${pN(lo)}+1=${value}$.`,
              askSum
                ? `Sum: $\\frac{(${lo}${sN(hi)})\\cdot${cnt}}{2}=${value}$.`
                : `Number of integers: $${hi}-${pN(lo)}+1=${value}$.`,
            ),
          ],
          [
            T(
              `Chap tomonni to'liq kvadratga keltiring.`,
              `Выделите полный квадрат в левой части.`,
              `Complete the square on the left.`,
            ),
            Z(`$(x-a)^2=${k * k}$`),
            T(
              `Kichik ildiz $\\ge${L}$, katta ildiz $\\le${R}$ bo'lishi kerak.`,
              `Меньший корень $\\ge${L}$, больший $\\le${R}$.`,
              `The smaller root must be $\\ge${L}$ and the larger $\\le${R}$.`,
            ),
          ],
          askSum
            ? `(lambda p,q:(p+q)*(q-p+1)/2)(${L}+${k},${R}-${k})`
            : `(${R}-${k})-(${L}+${k})+1`,
        );
      }
      if (kind === 1) {
        const m = r.int(3, 11);
        const c = r.int(-6, 6);
        const neg = r.int(0, 1) === 1;
        const value = Math.ceil((m * m) / 4) - 1;
        const sg = neg
          ? T('manfiy', 'отрицательных', 'negative')
          : T('musbat', 'положительных', 'positive');
        return num(
          T(
            `$x^2${neg ? '+' : '-'}${m}x+a${pm(-c).replace('+0', '').replace('-0', '')}=0$ tenglama ikkita turli ${sg.uz} ildizga ega bo'ladigan butun $a$ lar nechta?`,
            `Сколько существует целых $a$, при которых уравнение $x^2${neg ? '+' : '-'}${m}x+a${pm(-c).replace('+0', '').replace('-0', '')}=0$ имеет два различных ${sg.ru} корня?`,
            `How many integers $a$ make $x^2${neg ? '+' : '-'}${m}x+a${pm(-c).replace('+0', '').replace('-0', '')}=0$ have two distinct ${sg.en} roots?`,
          ),
          value,
          [
            T(
              `Viyet: $x_1+x_2=${neg ? -m : m}$ ${pN(neg ? 'manfiy' : 'musbat')}, $x_1x_2=a${pm(-c).replace('+0', '').replace('-0', '')}>0\\Rightarrow a>${c}$.`,
              `Виет: $x_1+x_2=${neg ? -m : m}$ ${pN(neg ? 'отрицательна' : 'положительна')}, $x_1x_2=a${pm(-c).replace('+0', '').replace('-0', '')}>0\\Rightarrow a>${c}$.`,
              `Vieta: $x_1+x_2=${neg ? -m : m}$ ${pN(neg ? 'negative' : 'positive')}, $x_1x_2=a${pm(-c).replace('+0', '').replace('-0', '')}>0\\Rightarrow a>${c}$.`,
            ),
            T(
              `$D=${m * m}-4(a${pm(-c).replace('+0', '').replace('-0', '')})>0\\Rightarrow a<${c}+${dc((m * m) / 4)}$. Butun $a$: $${c + 1},\\dots,${c + value}$ — jami $${value}$ ta.`,
              `$D=${m * m}-4(a${pm(-c).replace('+0', '').replace('-0', '')})>0\\Rightarrow a<${c}+${dc((m * m) / 4)}$. Целые $a$: $${c + 1},\\dots,${c + value}$ — всего $${value}$.`,
              `$D=${m * m}-4(a${pm(-c).replace('+0', '').replace('-0', '')})>0\\Rightarrow a<${c}+${dp((m * m) / 4)}$. Integers: $${c + 1},\\dots,${c + value}$ — $${value}$ in total.`,
            ),
          ],
          [
            T(
              `Ikkala ildiz bir xil ishorali $\\iff$ ko'paytma musbat.`,
              `Корни одного знака $\\iff$ произведение положительно.`,
              `Both roots have the same sign $\\iff$ their product is positive.`,
            ),
            T(
              `Yig'indining ishorasi ildizlar ishorasini aniqlaydi; $D>0$ ni ham unutmang.`,
              `Знак суммы определяет знак корней; не забудьте про $D>0$.`,
              `The sign of the sum gives the sign of the roots; do not forget $D>0$.`,
            ),
            T(
              `$${c}<a<${c}+${dc((m * m) / 4)}$ oraliqdagi butun sonlarni sanang.`,
              `Посчитайте целые числа в интервале $${c}<a<${c}+${dc((m * m) / 4)}$.`,
              `Count the integers in $${c}<a<${c}+${dp((m * m) / 4)}$.`,
            ),
          ],
          `ceiling(Rational(${m * m},4)+${c})-${c}-1`,
        );
      }
      const m = r.nz(-7, 7);
      const value = m * m;
      return num(
        T(
          `$a$ ning qanday qiymatida $|x^2${cx(-2 * m)}|=a$ tenglama aynan uchta ildizga ega?`,
          `При каком значении $a$ уравнение $|x^2${cx(-2 * m)}|=a$ имеет ровно три корня?`,
          `For which $a$ does $|x^2${cx(-2 * m)}|=a$ have exactly three roots?`,
        ),
        value,
        [
          T(
            `$y=|x^2${cx(-2 * m)}|$ grafigi: nollari $0$ va $${2 * m}$, ular orasidagi "o'rkach" cho'qqisi $x=${m}$ da, balandligi $|${m * m}-${2 * m * m}|=${value}$.`,
            `График $y=|x^2${cx(-2 * m)}|$: нули $0$ и $${2 * m}$, вершина «горба» между ними при $x=${m}$, высота $|${m * m}-${2 * m * m}|=${value}$.`,
            `Graph of $y=|x^2${cx(-2 * m)}|$: zeros $0$ and $${2 * m}$, the "hump" between them peaks at $x=${m}$ with height $|${m * m}-${2 * m * m}|=${value}$.`,
          ),
          T(
            `$y=a$ chiziq uchta nuqtada kesishadi faqat o'rkach cho'qqisidan o'tganda: $a=${value}$.`,
            `Прямая $y=a$ пересекает график в трёх точках только через вершину горба: $a=${value}$.`,
            `The line $y=a$ meets the graph in three points only through the top of the hump: $a=${value}$.`,
          ),
        ],
        [
          T(
            `$y=|f(x)|$ grafigini chizing: manfiy qism yuqoriga aks etadi.`,
            `Постройте график $y=|f(x)|$: отрицательная часть отражается вверх.`,
            `Sketch $y=|f(x)|$: the negative part is reflected upward.`,
          ),
          T(
            `Parabola uchi $x=${m}$ da.`,
            `Вершина параболы при $x=${m}$.`,
            `The vertex of the parabola is at $x=${m}$.`,
          ),
          T(
            `Gorizontal chiziq qaysi balandlikda grafikka 3 marta tegadi?`,
            `На какой высоте горизонталь пересекает график 3 раза?`,
            `At what height does a horizontal line meet the graph 3 times?`,
          ),
        ],
        `Abs((x**2-2*${pN(m)}*x).subs(x,${m}))`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const d = r.int(2, 5);
        const p = r.int(-6, 4);
        const q = p + 2 * d;
        const D2 = d * d;
        const sub = r.int(0, 1);
        const N = D2 + r.int(5, 30);
        const value = sub === 0 ? N - D2 : (D2 * (D2 - 1)) / 2;
        const f = `x^2${cx(-(p + q))}${p * q === 0 ? '' : pm(p * q)}`;
        const fS = `(x**2-${pN(p + q)}*x${sN(p * q)})`;
        const qq =
          sub === 0
            ? T(
                `$[1;\\ ${N}]$ kesmadagi qancha butun $a$ uchun tenglama aynan ikkita ildizga ega?`,
                `При скольких целых $a$ из отрезка $[1;\\ ${N}]$ уравнение имеет ровно два корня?`,
                `For how many integers $a$ in $[1,\\ ${N}]$ does the equation have exactly two roots?`,
              )
            : T(
                `Tenglama aynan to'rtta ildizga ega bo'ladigan barcha butun $a$ lar yig'indisini toping.`,
                `Найдите сумму всех целых $a$, при которых уравнение имеет ровно четыре корня.`,
                `Find the sum of all integers $a$ for which the equation has exactly four roots.`,
              );
        return num(
          T(
            `$|${f}|=a$ tenglama berilgan. ${qq.uz}`,
            `Дано уравнение $|${f}|=a$. ${qq.ru}`,
            `Consider $|${f}|=a$. ${qq.en}`,
          ),
          value,
          [
            T(
              `$${f}=${p === 0 ? 'x' : `(x${pm(-p)})`}(x${pm(-q)})$; nollari $${p}$ va $${q}$, uchi $x=${p + d}$ da, qiymati $-${D2}$. Demak $|\\dots|$ grafigining o'rkachi balandligi $${D2}$.`,
              `$${f}=${p === 0 ? 'x' : `(x${pm(-p)})`}(x${pm(-q)})$; нули $${p}$ и $${q}$, вершина при $x=${p + d}$, значение $-${D2}$. Значит, высота «горба» графика модуля равна $${D2}$.`,
              `$${f}=${p === 0 ? 'x' : `(x${pm(-p)})`}(x${pm(-q)})$; zeros $${p}$ and $${q}$, vertex at $x=${p + d}$ with value $-${D2}$. So the hump of the modulus graph has height $${D2}$.`,
            ),
            T(
              `$0<a<${D2}$ — 4 ildiz, $a=${D2}$ — 3 ildiz, $a>${D2}$ — 2 ildiz.`,
              `$0<a<${D2}$ — 4 корня, $a=${D2}$ — 3 корня, $a>${D2}$ — 2 корня.`,
              `$0<a<${D2}$: 4 roots; $a=${D2}$: 3 roots; $a>${D2}$: 2 roots.`,
            ),
            sub === 0
              ? T(
                  `$a=${D2 + 1},\\dots,${N}$: $${N}-${D2}=${value}$ ta.`,
                  `$a=${D2 + 1},\\dots,${N}$: всего $${N}-${D2}=${value}$.`,
                  `$a=${D2 + 1},\\dots,${N}$: $${N}-${D2}=${value}$ values.`,
                )
              : Z(`$1+2+\\dots+${D2 - 1}=${value}$`),
          ],
          [
            T(
              `Kvadrat uchhadni ko'paytuvchilarga ajrating va uchini toping.`,
              `Разложите трёхчлен на множители и найдите вершину.`,
              `Factor the quadratic and find its vertex.`,
            ),
            T(
              `Modul grafigida uchdagi manfiy qiymat musbat cho'qqiga aylanadi.`,
              `В графике модуля отрицательное значение в вершине становится «горбом».`,
              `In the modulus graph the negative vertex value becomes a positive peak.`,
            ),
            T(
              `$y=a$ chizig'ini o'rkach balandligi bilan solishtiring.`,
              `Сравните прямую $y=a$ с высотой горба.`,
              `Compare the line $y=a$ with the height of the hump.`,
            ),
          ],
          sub === 0
            ? `${N}-Abs(${fS}.subs(x,Rational(${p + q},2)))`
            : `(lambda h:h*(h-1)/2)(Abs(${fS}.subs(x,Rational(${p + q},2))))`,
        );
      }
      if (kind === 1) {
        const k = 2 * r.int(1, 6);
        const sub = r.int(0, 1);
        const K = k * k;
        const value = sub === 0 ? (3 * K) / 2 : K - K / 2 - 1;
        const sys = `\\begin{cases}x^2+y^2=a\\\\ |x|+|y|=${k}\\end{cases}`;
        const qq =
          sub === 0
            ? T(
                `tizim aynan to'rtta yechimga ega bo'ladigan $a$ ning barcha qiymatlari yig'indisini toping.`,
                `найдите сумму всех значений $a$, при которых система имеет ровно четыре решения.`,
                `find the sum of all values of $a$ for which the system has exactly four solutions.`,
              )
            : T(
                `tizim aynan sakkizta yechimga ega bo'ladigan butun $a$ lar nechta?`,
                `сколько существует целых $a$, при которых система имеет ровно восемь решений?`,
                `how many integers $a$ give the system exactly eight solutions?`,
              );
        return num(
          T(
            `$${sys}$ — ${qq.uz}`,
            `Для системы $${sys}$ ${qq.ru}`,
            `For the system $${sys}$, ${qq.en}`,
          ),
          value,
          [
            T(
              `$|x|+|y|=${k}$ — uchlari $(\\pm${k};0)$, $(0;\\pm${k})$ bo'lgan kvadrat; $x^2+y^2=a$ — radiusi $\\sqrt a$ aylana.`,
              `$|x|+|y|=${k}$ — квадрат с вершинами $(\\pm${k};0)$, $(0;\\pm${k})$; $x^2+y^2=a$ — окружность радиуса $\\sqrt a$.`,
              `$|x|+|y|=${k}$ is a square with vertices $(\\pm${k},0)$, $(0,\\pm${k})$; $x^2+y^2=a$ is a circle of radius $\\sqrt a$.`,
            ),
            T(
              `4 yechim: aylana tomonlarga urinadi ($\\sqrt a=\\frac{${k}}{\\sqrt2}$, $a=${K / 2}$) yoki uchlardan o'tadi ($a=${K}$). Oraliqda $${K / 2}<a<${K}$ — 8 yechim.`,
              `4 решения: окружность касается сторон ($\\sqrt a=\\frac{${k}}{\\sqrt2}$, $a=${K / 2}$) или проходит через вершины ($a=${K}$). При $${K / 2}<a<${K}$ — 8 решений.`,
              `4 solutions: the circle touches the sides ($\\sqrt a=\\frac{${k}}{\\sqrt2}$, $a=${K / 2}$) or passes through the vertices ($a=${K}$). For $${K / 2}<a<${K}$ there are 8 solutions.`,
            ),
            sub === 0
              ? Z(`$${K / 2}+${K}=${value}$`)
              : T(
                  `Butun $a$: $${K / 2 + 1},\\dots,${K - 1}$ — $${value}$ ta.`,
                  `Целые $a$: $${K / 2 + 1},\\dots,${K - 1}$ — всего $${value}$.`,
                  `Integers $a$: $${K / 2 + 1},\\dots,${K - 1}$ — $${value}$ of them.`,
                ),
          ],
          [
            T(
              `Har bir tenglamani koordinata tekisligida tasvirlang.`,
              `Изобразите каждое уравнение на координатной плоскости.`,
              `Draw each equation in the coordinate plane.`,
            ),
            T(
              `Kvadrat markazidan tomongacha masofa $\\frac{${k}}{\\sqrt2}$, uchigacha $${k}$.`,
              `Расстояние от центра квадрата до стороны $\\frac{${k}}{\\sqrt2}$, до вершины $${k}$.`,
              `The distance from the centre to a side is $\\frac{${k}}{\\sqrt2}$, to a vertex $${k}$.`,
            ),
            T(
              `Aylana radiusi shu ikki masofa orasida bo'lsa, har bir tomon bilan 2 ta umumiy nuqta.`,
              `Если радиус между этими расстояниями, с каждой стороной 2 общие точки.`,
              `If the radius lies between these distances, the circle meets each side twice.`,
            ),
          ],
          sub === 0
            ? `Rational(${k},1)**2/2+${k}**2`
            : `ceiling(S(${K}))-floor(Rational(${K},2))-1`,
        );
      }
      const mm = r.nz(-8, 8);
      let c = r.nz(-8, 8);
      if (c === mm) c = mm + 1 === 0 ? mm + 2 : mm + 1;
      const askProd = r.int(0, 1) === 1;
      const value = askProd ? mm * c : mm + c;
      const fr = `\\frac{x^2-(a${pm(mm)})x${cx(mm, 'a')}}{x${pm(-c)}}`;
      return num(
        T(
          `$${fr}=0$ tenglama aynan bitta ildizga ega bo'ladigan $a$ ning barcha qiymatlari ${askProd ? "ko'paytmasini" : "yig'indisini"} toping.`,
          `Найдите ${askProd ? 'произведение' : 'сумму'} всех значений $a$, при которых уравнение $${fr}=0$ имеет ровно один корень.`,
          `Find the ${askProd ? 'product' : 'sum'} of all values of $a$ for which $${fr}=0$ has exactly one root.`,
        ),
        value,
        [
          T(
            `Surat: $(x-a)(x${pm(-mm)})=0\\Rightarrow x=a,\\ x=${mm}$; shart $x\\ne${c}$.`,
            `Числитель: $(x-a)(x${pm(-mm)})=0\\Rightarrow x=a,\\ x=${mm}$; условие $x\\ne${c}$.`,
            `Numerator: $(x-a)(x${pm(-mm)})=0\\Rightarrow x=a,\\ x=${mm}$; condition $x\\ne${c}$.`,
          ),
          T(
            `$x=${mm}$ doim ildiz ($${mm}\\ne${c}$). Bitta ildiz: $a=${mm}$ (ildizlar ustma-ust) yoki $a=${c}$ (ildiz chiqarib tashlanadi).`,
            `$x=${mm}$ — всегда корень ($${mm}\\ne${c}$). Ровно один корень: $a=${mm}$ (корни совпали) или $a=${c}$ (корень выколот).`,
            `$x=${mm}$ is always a root ($${mm}\\ne${c}$). Exactly one root: $a=${mm}$ (roots coincide) or $a=${c}$ (the root is excluded).`,
          ),
          Z(askProd ? `$${mm}\\cdot ${pN(c)}=${value}$` : `$${mm}${sN(c)}=${value}$`),
        ],
        [
          T(
            `Suratni ko'paytuvchilarga ajrating.`,
            `Разложите числитель на множители.`,
            `Factor the numerator.`,
          ),
          T(
            `Kasr nolga teng $\\iff$ surat $=0$ va maxraj $\\ne0$.`,
            `Дробь равна нулю $\\iff$ числитель $=0$, знаменатель $\\ne0$.`,
            `A fraction is zero $\\iff$ numerator $=0$ and denominator $\\ne0$.`,
          ),
          T(
            `Ikki holni ko'ring: ildizlar ustma-ust tushadi yoki bittasi maxrajni nolga aylantiradi.`,
            `Рассмотрите два случая: корни совпадают или один из них обнуляет знаменатель.`,
            `Consider two cases: the roots coincide, or one of them makes the denominator zero.`,
          ),
        ],
        askProd ? `${pN(mm)}*${pN(c)}` : `${pN(mm)}${sN(c)}`,
      );
    },
  },
};

/* =====================================================================
 * Number theory
 * ===================================================================== */
function cycle(a: number, m: number): number[] {
  const out = [a % m];
  for (;;) {
    const nx = ((out[out.length - 1] as number) * a) % m;
    if (nx === out[0]) return out;
    out.push(nx);
  }
}

const numberTheory: SkillDef = {
  id: 'ege-number-theory',
  title: T('Sonlar nazariyasi masalalari', 'Задачи на теорию чисел', 'Number theory problems'),
  theory: T(
    `EGE 19-topshirig'i butun sonlar xossalariga asoslanadi. Bo'linish: $a$ son $b$ ga bo'linadi, agar $a=bk$. Qoldiqli bo'lish: $a=bq+r$, $0\\le r<b$. Qoldiqlar arifmetikasi: yig'indi, ko'paytma va daraja qoldig'i qo'shiluvchilar/ko'paytuvchilar qoldiqlari orqali topiladi. Darajaning qoldiqlari davriy: masalan, $3^n$ ning $7$ ga bo'lishdagi qoldiqlari $3,2,6,4,5,1$ — davri $6$, shuning uchun $3^{2026}$: $2026=6\\cdot337+4$, qoldiq $3^4\\equiv4$. Oxirgi raqam — $10$ ga bo'lishdagi qoldiq, oxirgi ikki raqam — $100$ ga bo'lishdagi qoldiq (agar $\\gcd(a,10)=1$ bo'lsa, $a^{20}\\equiv1\\pmod{100}$). $[A;B]$ dagi $k$ ga karralilar soni: $\\left\\lfloor\\frac{B}{k}\\right\\rfloor-\\left\\lfloor\\frac{A-1}{k}\\right\\rfloor$. Inklyuziya–eksklyuziya: $a$ ga ham, $b$ ga ham bo'linmaydiganlar soni $N-\\lfloor N/a\\rfloor-\\lfloor N/b\\rfloor+\\lfloor N/\\mathrm{EKUK}\\rfloor$. Bo'luvchilar soni: $N=p^\\alpha q^\\beta r^\\gamma$ bo'lsa, $(\\alpha+1)(\\beta+1)(\\gamma+1)$. $N!$ oxiridagi nollar: $\\lfloor N/5\\rfloor+\\lfloor N/25\\rfloor+\\lfloor N/125\\rfloor+\\dots$. Turli natural sonlar yig'indisi $S$ bo'lsa, qo'shiluvchilar soni $n$ uchun $1+2+\\dots+n\\le S$. Tipik xatolar: davrni noto'g'ri topish, chegaradagi sonni sanamaslik, EKUK o'rniga ko'paytmani olish. Maslahat: kichik misollarda tekshiring va bahoni misol bilan tasdiqlang.`,
    `Задание 19 ЕГЭ опирается на свойства целых чисел. Делимость: $a$ делится на $b$, если $a=bk$. Деление с остатком: $a=bq+r$, $0\\le r<b$. Арифметика остатков: остаток суммы, произведения и степени находится по остаткам слагаемых/множителей. Остатки степеней периодичны: например, остатки $3^n$ при делении на $7$ — $3,2,6,4,5,1$, период $6$, поэтому для $3^{2026}$: $2026=6\\cdot337+4$, остаток $3^4\\equiv4$. Последняя цифра — остаток от деления на $10$, две последние — на $100$ (при $\\text{НОД}(a,10)=1$ верно $a^{20}\\equiv1\\pmod{100}$). Число кратных $k$ на $[A;B]$: $\\left\\lfloor\\frac{B}{k}\\right\\rfloor-\\left\\lfloor\\frac{A-1}{k}\\right\\rfloor$. Включения–исключения: не делящихся ни на $a$, ни на $b$ среди $1..N$: $N-\\lfloor N/a\\rfloor-\\lfloor N/b\\rfloor+\\lfloor N/\\text{НОК}\\rfloor$. Число делителей $N=p^\\alpha q^\\beta r^\\gamma$: $(\\alpha+1)(\\beta+1)(\\gamma+1)$. Нули в конце $N!$: $\\lfloor N/5\\rfloor+\\lfloor N/25\\rfloor+\\lfloor N/125\\rfloor+\\dots$. Если сумма $n$ различных натуральных чисел равна $S$, то $1+2+\\dots+n\\le S$. Типичные ошибки: неверно найденный период, потеря граничного числа, произведение вместо НОК. Совет: проверяйте на малых примерах, а оценку подтверждайте примером.`,
    `Task 19 of the EGE is about properties of integers. Divisibility: $b$ divides $a$ if $a=bk$. Division with remainder: $a=bq+r$, $0\\le r<b$. Remainder arithmetic: the remainder of a sum, product or power is found from the remainders of its parts. Remainders of powers are periodic: e.g. $3^n$ mod $7$ gives $3,2,6,4,5,1$ with period $6$, so for $3^{2026}$: $2026=6\\cdot337+4$ and the remainder is $3^4\\equiv4$. The last digit is the remainder mod $10$; the last two digits are the remainder mod $100$ (if $\\gcd(a,10)=1$ then $a^{20}\\equiv1\\pmod{100}$). Multiples of $k$ in $[A,B]$: $\\left\\lfloor\\frac{B}{k}\\right\\rfloor-\\left\\lfloor\\frac{A-1}{k}\\right\\rfloor$. Inclusion–exclusion: numbers in $1..N$ divisible by neither $a$ nor $b$: $N-\\lfloor N/a\\rfloor-\\lfloor N/b\\rfloor+\\lfloor N/\\mathrm{lcm}\\rfloor$. Number of divisors of $N=p^\\alpha q^\\beta r^\\gamma$: $(\\alpha+1)(\\beta+1)(\\gamma+1)$. Trailing zeros of $N!$: $\\lfloor N/5\\rfloor+\\lfloor N/25\\rfloor+\\lfloor N/125\\rfloor+\\dots$. If $n$ distinct natural numbers sum to $S$, then $1+2+\\dots+n\\le S$. Typical mistakes: a wrong period, losing a boundary number, using the product instead of the lcm. Exam tip: test on small cases, and back up every bound with an example.`,
  ),
  templates: {
    easy: (r) => {
      if (r.int(0, 2) < 2) {
        const m = r.pick([3, 4, 5, 7, 9, 10, 11, 13]);
        let a = r.int(2, 9);
        while (m !== 10 && gcd(a, m) !== 1) a = r.int(2, 9);
        if (a % m === 0 || a % m === 1) a = m === 10 ? 7 : a + 1 === m ? 2 : a + 1;
        while (m !== 10 && gcd(a, m) !== 1) a++;
        const n = r.int(50, 2030);
        const cyc = cycle(a, m);
        const t = cyc.length;
        const idx = n % t === 0 ? t : n % t;
        const value = cyc[idx - 1] as number;
        const last = m === 10;
        return num(
          last
            ? T(
                `$${a}^{${n}}$ sonining oxirgi raqamini toping.`,
                `Найдите последнюю цифру числа $${a}^{${n}}$.`,
                `Find the last digit of $${a}^{${n}}$.`,
              )
            : T(
                `$${a}^{${n}}$ ni $${m}$ ga bo'lgandagi qoldiqni toping.`,
                `Найдите остаток от деления $${a}^{${n}}$ на $${m}$.`,
                `Find the remainder when $${a}^{${n}}$ is divided by $${m}$.`,
              ),
          value,
          [
            T(
              `$${a}^1,${a}^2,\\dots$ ning $${m}$ ga bo'lishdagi qoldiqlari: $${cyc.join(',')}$ — davri $${t}$.`,
              `Остатки $${a}^1,${a}^2,\\dots$ при делении на $${m}$: $${cyc.join(',')}$ — период $${t}$.`,
              `Remainders of $${a}^1,${a}^2,\\dots$ mod $${m}$: $${cyc.join(',')}$ — period $${t}$.`,
            ),
            T(
              `$${n}=${t}\\cdot${Math.floor((n - idx) / t)}+${idx}$, demak javob davrdagi $${idx}$-qoldiq: $${value}$.`,
              `$${n}=${t}\\cdot${Math.floor((n - idx) / t)}+${idx}$, значит ответ — $${idx}$-й остаток периода: $${value}$.`,
              `$${n}=${t}\\cdot${Math.floor((n - idx) / t)}+${idx}$, so the answer is the $${idx}$-th remainder in the cycle: $${value}$.`,
            ),
          ],
          [
            T(
              `Kichik darajalarning qoldiqlarini yozib chiqing.`,
              `Выпишите остатки небольших степеней.`,
              `List the remainders of small powers.`,
            ),
            T(
              `Qoldiqlar takrorlanadi — davr uzunligi $${t}$.`,
              `Остатки повторяются — длина периода $${t}$.`,
              `The remainders repeat with period $${t}$.`,
            ),
            T(
              `$${n}$ ni $${t}$ ga bo'lgandagi qoldiqdan foydalaning.`,
              `Используйте остаток от деления $${n}$ на $${t}$.`,
              `Use the remainder of $${n}$ divided by $${t}$.`,
            ),
          ],
          `(lambda v:v-${m}*floor(v/${m}))(Integer(${a})**${n})`,
        );
      }
      const k = r.int(6, 19);
      const A = r.int(10, 300);
      const B = A + r.int(200, 900);
      const value = Math.floor(B / k) - Math.floor((A - 1) / k);
      return num(
        T(
          `$${A}$ dan $${B}$ gacha (ikkalasi ham kiradi) nechta son $${k}$ ga bo'linadi?`,
          `Сколько чисел от $${A}$ до $${B}$ (включительно) делятся на $${k}$?`,
          `How many numbers from $${A}$ to $${B}$ inclusive are divisible by $${k}$?`,
        ),
        value,
        [
          T(
            `$1..${B}$ da: $\\lfloor ${B}/${k}\\rfloor=${Math.floor(B / k)}$; $1..${A - 1}$ da: $\\lfloor ${A - 1}/${k}\\rfloor=${Math.floor((A - 1) / k)}$.`,
            `Среди $1..${B}$: $\\lfloor ${B}/${k}\\rfloor=${Math.floor(B / k)}$; среди $1..${A - 1}$: $\\lfloor ${A - 1}/${k}\\rfloor=${Math.floor((A - 1) / k)}$.`,
            `In $1..${B}$: $\\lfloor ${B}/${k}\\rfloor=${Math.floor(B / k)}$; in $1..${A - 1}$: $\\lfloor ${A - 1}/${k}\\rfloor=${Math.floor((A - 1) / k)}$.`,
          ),
          Z(`$${Math.floor(B / k)}-${Math.floor((A - 1) / k)}=${value}$`),
        ],
        [
          T(
            `$1$ dan $N$ gacha $k$ ga karralilar soni $\\lfloor N/k\\rfloor$.`,
            `Среди чисел от $1$ до $N$ кратных $k$ ровно $\\lfloor N/k\\rfloor$.`,
            `There are $\\lfloor N/k\\rfloor$ multiples of $k$ among $1..N$.`,
          ),
          T(
            `$[${A};${B}]$ dagi sonlar = $1..${B}$ dagilar − $1..${A - 1}$ dagilar.`,
            `На $[${A};${B}]$ = на $1..${B}$ минус на $1..${A - 1}$.`,
            `Count in $[${A},${B}]$ = count in $1..${B}$ minus count in $1..${A - 1}$.`,
          ),
          T(
            `$${A - 1}$ ni olish kerak, $${A}$ ni emas — aks holda $${A}$ yo'qolishi mumkin.`,
            `Вычитайте до $${A - 1}$, а не до $${A}$ — иначе можно потерять $${A}$.`,
            `Subtract up to $${A - 1}$, not $${A}$ — otherwise $${A}$ may be lost.`,
          ),
        ],
        `floor(S(${B})/${k})-ceiling(S(${A})/${k})+1`,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const k = r.int(7, 23);
        const rem = r.int(0, k - 1);
        const first = rem + k * Math.ceil((100 - rem) / k);
        const last = rem + k * Math.floor((999 - rem) / k);
        const cnt = (last - first) / k + 1;
        const value = ((first + last) * cnt) / 2;
        const cond =
          rem === 0
            ? T(`$${k}$ ga bo'linadigan`, `делящихся на $${k}$`, `divisible by $${k}$`)
            : T(
                `$${k}$ ga bo'lganda $${rem}$ qoldiq beradigan`,
                `дающих остаток $${rem}$ при делении на $${k}$`,
                `leaving remainder $${rem}$ when divided by $${k}$`,
              );
        return num(
          T(
            `${cond.uz} barcha uch xonali sonlar yig'indisini toping.`,
            `Найдите сумму всех трёхзначных чисел, ${cond.ru}.`,
            `Find the sum of all three-digit numbers ${cond.en}.`,
          ),
          value,
          [
            T(
              `Bu sonlar arifmetik progressiya: birinchisi $${first}$, oxirgisi $${last}$, ayirma $${k}$; soni $\\frac{${last}-${first}}{${k}}+1=${cnt}$.`,
              `Эти числа — арифметическая прогрессия: первое $${first}$, последнее $${last}$, разность $${k}$; количество $\\frac{${last}-${first}}{${k}}+1=${cnt}$.`,
              `These numbers form an arithmetic progression: first $${first}$, last $${last}$, difference $${k}$; count $\\frac{${last}-${first}}{${k}}+1=${cnt}$.`,
            ),
            Z(`$S=\\frac{(${first}${sN(last)})\\cdot${cnt}}{2}=${value}$`),
          ],
          [
            T(
              `Sonlar $${cv(k, 'm')}+${rem}$ ko'rinishida — arifmetik progressiya.`,
              `Числа имеют вид $${cv(k, 'm')}+${rem}$ — арифметическая прогрессия.`,
              `The numbers have the form $${cv(k, 'm')}+${rem}$ — an arithmetic progression.`,
            ),
            T(
              `$100$ dan katta yoki teng eng kichigini va $999$ dan kichik yoki teng eng kattasini toping.`,
              `Найдите наименьшее $\\ge100$ и наибольшее $\\le999$.`,
              `Find the smallest one $\\ge100$ and the largest one $\\le999$.`,
            ),
            Z(`$S_n=\\frac{(a_1+a_n)n}{2}$`),
          ],
          `(lambda p,q:(p+q)*((q-p)/${k}+1)/2)(${rem}+${k}*ceiling(S(100-${rem})/${k}),${rem}+${k}*floor(S(999-${rem})/${k}))`,
        );
      }
      if (kind === 1) {
        const [m1, m2] = r.pick([
          [3, 5],
          [3, 7],
          [4, 5],
          [4, 7],
          [5, 6],
          [5, 7],
          [5, 8],
          [5, 9],
          [6, 7],
          [7, 8],
          [7, 9],
          [8, 9],
          [3, 11],
          [4, 9],
        ] as const);
        const r1 = r.int(1, m1 - 1);
        const r2 = r.int(1, m2 - 1);
        let n0 = r1;
        while (n0 % m2 !== r2) n0 += m1;
        const three = r.int(0, 1) === 1;
        const M = m1 * m2;
        const value = three ? n0 + M * Math.ceil((100 - n0) / M) : n0;
        const ks = Array.from({ length: m2 }, (_, i) => i).join(',');
        const base = `Min(*[${r1}+${m1}*k for k in [${ks}] if floor(S(${r1 - r2}+${m1}*k)/${m2})==S(${r1 - r2}+${m1}*k)/${m2}])`;
        return num(
          T(
            `$${m1}$ ga bo'lganda $${r1}$, $${m2}$ ga bo'lganda $${r2}$ qoldiq beradigan eng kichik ${three ? 'uch xonali' : 'natural'} sonni toping.`,
            `Найдите наименьшее ${three ? 'трёхзначное' : 'натуральное'} число, которое при делении на $${m1}$ даёт остаток $${r1}$, а при делении на $${m2}$ — остаток $${r2}$.`,
            `Find the smallest ${three ? 'three-digit' : 'natural'} number that leaves remainder $${r1}$ when divided by $${m1}$ and remainder $${r2}$ when divided by $${m2}$.`,
          ),
          value,
          [
            T(
              `$${cv(m1, 'k')}+${r1}$ ko'rinishidagi sonlarni tekshiramiz: $${n0}$ ni $${m2}$ ga bo'lganda qoldiq $${r2}$ — mos.`,
              `Перебираем числа вида $${cv(m1, 'k')}+${r1}$: $${n0}$ при делении на $${m2}$ даёт остаток $${r2}$ — подходит.`,
              `Check numbers of the form $${cv(m1, 'k')}+${r1}$: $${n0}$ leaves remainder $${r2}$ mod $${m2}$ — it works.`,
            ),
            T(
              `Barcha yechimlar: $${n0}+${cv(M, 't')}$ (chunki $\\mathrm{EKUK}(${m1},${m2})=${M}$)${three ? `; $100$ dan katta eng kichigi $${value}$` : ''}.`,
              `Все решения: $${n0}+${cv(M, 't')}$ (так как $\\text{НОК}(${m1},${m2})=${M}$)${three ? `; наименьшее трёхзначное — $${value}$` : ''}.`,
              `All solutions: $${n0}+${cv(M, 't')}$ (since $\\mathrm{lcm}(${m1},${m2})=${M}$)${three ? `; the smallest three-digit one is $${value}$` : ''}.`,
            ),
          ],
          [
            T(
              `Birinchi shartni qanoatlantiruvchi sonlarni yozing: $${r1},\\ ${r1 + m1},\\ ${r1 + 2 * m1},\\dots$`,
              `Выпишите числа, удовлетворяющие первому условию: $${r1},\\ ${r1 + m1},\\ ${r1 + 2 * m1},\\dots$`,
              `List numbers satisfying the first condition: $${r1},\\ ${r1 + m1},\\ ${r1 + 2 * m1},\\dots$`,
            ),
            T(
              `Ulardan $${m2}$ ga bo'lganda $${r2}$ qoldiq beradiganini toping.`,
              `Найдите среди них дающее остаток $${r2}$ при делении на $${m2}$.`,
              `Find the one that leaves remainder $${r2}$ mod $${m2}$.`,
            ),
            T(
              `Yechimlar $${M}$ qadam bilan takrorlanadi.`,
              `Решения повторяются с шагом $${M}$.`,
              `Solutions repeat every $${M}$.`,
            ),
          ],
          three ? `(lambda v:v+${M}*ceiling(S(100-v)/${M}))(${base})` : base,
        );
      }
      const [a, b] = r.pick([
        [2, 3],
        [2, 5],
        [3, 5],
        [3, 7],
        [4, 6],
        [6, 9],
        [4, 10],
        [5, 7],
        [6, 10],
        [3, 4],
      ] as const);
      const N = r.int(100, 999);
      const l = (a * b) / gcd(a, b);
      const fa = Math.floor(N / a);
      const fb = Math.floor(N / b);
      const fl = Math.floor(N / l);
      const value = N - fa - fb + fl;
      return num(
        T(
          `$1$ dan $${N}$ gacha bo'lgan sonlardan nechtasi na $${a}$ ga, na $${b}$ ga bo'linmaydi?`,
          `Сколько чисел от $1$ до $${N}$ не делятся ни на $${a}$, ни на $${b}$?`,
          `How many numbers from $1$ to $${N}$ are divisible by neither $${a}$ nor $${b}$?`,
        ),
        value,
        [
          T(
            `$${a}$ ga: $${fa}$, $${b}$ ga: $${fb}$, ikkalasiga (ya'ni $${l}$ ga): $${fl}$.`,
            `На $${a}$: $${fa}$, на $${b}$: $${fb}$, на оба (т.е. на $${l}$): $${fl}$.`,
            `By $${a}$: $${fa}$; by $${b}$: $${fb}$; by both (i.e. by $${l}$): $${fl}$.`,
          ),
          Z(`$${N}-${fa}-${fb}+${fl}=${value}$`),
        ],
        [
          T(
            `Teskari hisoblang: bo'linadiganlarni ayiring.`,
            `Считайте от противного: вычтите делящиеся.`,
            `Count the complement: subtract the divisible ones.`,
          ),
          T(
            `Ikkala songa bo'linadiganlar ikki marta ayirildi — ularni qaytaring.`,
            `Делящиеся на оба числа вычтены дважды — добавьте их обратно.`,
            `Numbers divisible by both were subtracted twice — add them back.`,
          ),
          T(
            `Ikkalasiga bo'linish $\\iff$ $\\mathrm{EKUK}(${a},${b})=${l}$ ga bo'linish.`,
            `Делится на оба $\\iff$ делится на $\\text{НОК}(${a},${b})=${l}$.`,
            `Divisible by both $\\iff$ divisible by $\\mathrm{lcm}(${a},${b})=${l}$.`,
          ),
        ],
        `${N}-floor(S(${N})/${a})-floor(S(${N})/${b})+floor(S(${N})/${l})`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 3);
      if (kind === 0) {
        const N = r.int(100, 999);
        const parts = [5, 25, 125, 625].map((d) => Math.floor(N / d));
        const value = parts.reduce((x, y) => x + y, 0);
        return num(
          T(
            `$${N}!$ soni nechta nol bilan tugaydi?`,
            `Сколькими нулями оканчивается число $${N}!$?`,
            `How many zeros does $${N}!$ end with?`,
          ),
          value,
          [
            T(
              `Nollar soni = ko'paytmadagi $5$ ko'paytuvchilar soni (ikkilar ko'proq).`,
              `Число нулей = число множителей $5$ в разложении (двоек больше).`,
              `Zeros = number of factors $5$ in the product (there are more 2s).`,
            ),
            Z(
              `$\\lfloor\\frac{${N}}{5}\\rfloor+\\lfloor\\frac{${N}}{25}\\rfloor+\\lfloor\\frac{${N}}{125}\\rfloor+\\lfloor\\frac{${N}}{625}\\rfloor=${parts.join('+')}=${value}$`,
            ),
          ],
          [
            T(
              `Har bir nol $2\\cdot5$ juftligidan hosil bo'ladi.`,
              `Каждый ноль даёт пара $2\\cdot5$.`,
              `Each zero comes from a pair $2\\cdot5$.`,
            ),
            T(
              `$1$ dan $${N}$ gacha $5$ ga, $25$ ga, $125$ ga karralilarni alohida sanang.`,
              `Посчитайте отдельно кратные $5$, $25$, $125$ среди чисел от $1$ до $${N}$.`,
              `Count the multiples of $5$, $25$, $125$ from $1$ to $${N}$ separately.`,
            ),
            T(
              `$25$ ga karrali son ikki marta $5$ beradi — shuning uchun qo'shamiz: $\\lfloor\\frac{${N}}{5}\\rfloor+\\lfloor\\frac{${N}}{25}\\rfloor+\\lfloor\\frac{${N}}{125}\\rfloor$${N >= 625 ? '$+\\dots$' : ''}.`,
              `Кратное $25$ даёт две пятёрки — поэтому складываем: $\\lfloor\\frac{${N}}{5}\\rfloor+\\lfloor\\frac{${N}}{25}\\rfloor+\\lfloor\\frac{${N}}{125}\\rfloor$${N >= 625 ? '$+\\dots$' : ''}.`,
              `A multiple of $25$ gives two fives — hence the sum $\\lfloor\\frac{${N}}{5}\\rfloor+\\lfloor\\frac{${N}}{25}\\rfloor+\\lfloor\\frac{${N}}{125}\\rfloor$${N >= 625 ? '$+\\dots$' : ''}.`,
            ),
          ],
          `floor(S(${N})/5)+floor(S(${N})/25)+floor(S(${N})/125)+floor(S(${N})/625)`,
        );
      }
      if (kind === 1) {
        const [p, q, s] = r.pick([
          [2, 3, 5],
          [2, 3, 7],
          [2, 5, 7],
          [3, 5, 7],
          [2, 3, 11],
        ] as const);
        let al = r.int(1, 5);
        let be = r.int(1, 4);
        let ga = r.int(1, 2);
        while (p ** al * q ** be * s ** ga > 2_000_000) {
          if (al > 1) al--;
          else if (be > 1) be--;
          else ga = 1;
        }
        const N = p ** al * q ** be * s ** ga;
        const value = (al + 1) * (be + 1) * (ga + 1);
        return num(
          T(
            `$${N}$ sonining nechta natural bo'luvchisi bor?`,
            `Сколько натуральных делителей у числа $${N}$?`,
            `How many natural divisors does $${N}$ have?`,
          ),
          value,
          [
            Z(`$${N}=${p}^{${al}}\\cdot${q}^{${be}}\\cdot${s}^{${ga}}$`),
            T(
              `Bo'luvchi $${p}^x${q}^y${s}^z$, $0\\le x\\le${al}$, $0\\le y\\le${be}$, $0\\le z\\le${ga}$: $${al + 1}\\cdot${be + 1}\\cdot${ga + 1}=${value}$.`,
              `Делитель $${p}^x${q}^y${s}^z$, $0\\le x\\le${al}$, $0\\le y\\le${be}$, $0\\le z\\le${ga}$: $${al + 1}\\cdot${be + 1}\\cdot${ga + 1}=${value}$.`,
              `A divisor is $${p}^x${q}^y${s}^z$ with $0\\le x\\le${al}$, $0\\le y\\le${be}$, $0\\le z\\le${ga}$: $${al + 1}\\cdot${be + 1}\\cdot${ga + 1}=${value}$.`,
            ),
          ],
          [
            T(
              `$${N}$ ni tub ko'paytuvchilarga ajrating: unda $${p}$, $${q}$, $${s}$ qatnashadi.`,
              `Разложите $${N}$ на простые множители: в нём участвуют $${p}$, $${q}$, $${s}$.`,
              `Factor $${N}$ into primes: they are $${p}$, $${q}$, $${s}$.`,
            ),
            T(
              `Har bir tub son bo'luvchida $0$ dan uning darajasigacha qatnashadi: $${N}=${p}^{${al}}\\cdot${q}^{${be}}\\cdot${s}^{${ga}}$.`,
              `Каждое простое входит в делитель в степени от $0$ до своей: $${N}=${p}^{${al}}\\cdot${q}^{${be}}\\cdot${s}^{${ga}}$.`,
              `Each prime enters a divisor with exponent from $0$ up to its own: $${N}=${p}^{${al}}\\cdot${q}^{${be}}\\cdot${s}^{${ga}}$.`,
            ),
            Z(`$(\\alpha+1)(\\beta+1)(\\gamma+1)=(${al}+1)(${be}+1)(${ga}+1)$`),
          ],
          `(${al}+1)*(${be}+1)*(${ga}+1)`,
        );
      }
      if (kind === 2) {
        const Sm = r.int(100, 2000);
        const n = Math.floor((Math.sqrt(8 * Sm + 1) - 1) / 2);
        const t = (n * (n + 1)) / 2;
        return num(
          T(
            `Bir nechta turli natural sonlar yig'indisi $${Sm}$ ga teng. Qo'shiluvchilar soni eng ko'pi bilan nechta bo'lishi mumkin?`,
            `Сумма нескольких различных натуральных чисел равна $${Sm}$. Какое наибольшее количество слагаемых может быть?`,
            `Several distinct natural numbers add up to $${Sm}$. What is the greatest possible number of terms?`,
          ),
          n,
          [
            T(
              `$n$ ta turli natural son yig'indisi kamida $1+2+\\dots+n=\\frac{n(n+1)}{2}$. $\\frac{${n}\\cdot${n + 1}}{2}=${t}\\le${Sm}$, $\\frac{${n + 1}\\cdot${n + 2}}{2}=${((n + 1) * (n + 2)) / 2}>${Sm}$.`,
              `Сумма $n$ различных натуральных не меньше $1+2+\\dots+n=\\frac{n(n+1)}{2}$. $\\frac{${n}\\cdot${n + 1}}{2}=${t}\\le${Sm}$, $\\frac{${n + 1}\\cdot${n + 2}}{2}=${((n + 1) * (n + 2)) / 2}>${Sm}$.`,
              `The sum of $n$ distinct naturals is at least $1+2+\\dots+n=\\frac{n(n+1)}{2}$. $\\frac{${n}\\cdot${n + 1}}{2}=${t}\\le${Sm}$, $\\frac{${n + 1}\\cdot${n + 2}}{2}=${((n + 1) * (n + 2)) / 2}>${Sm}$.`,
            ),
            T(
              `Misol: $1,2,\\dots,${n - 1}$ va $${n + Sm - t}$ — yig'indi $${Sm}$. Javob: $${n}$.`,
              `Пример: $1,2,\\dots,${n - 1}$ и $${n + Sm - t}$ — сумма $${Sm}$. Ответ: $${n}$.`,
              `Example: $1,2,\\dots,${n - 1}$ and $${n + Sm - t}$ — sum $${Sm}$. Answer: $${n}$.`,
            ),
          ],
          [
            T(
              `Eng kichik mumkin bo'lgan yig'indini baholang.`,
              `Оцените наименьшую возможную сумму.`,
              `Estimate the smallest possible sum.`,
            ),
            Z(`$\\frac{n(n+1)}{2}\\le${Sm}$`),
            T(
              `Bahodan keyin misol keltiring: ortiqchani eng katta songa qo'shing.`,
              `После оценки приведите пример: излишек добавьте к наибольшему числу.`,
              `After the bound give an example: add the surplus to the largest number.`,
            ),
          ],
          `floor((sqrt(8*${Sm}+1)-1)/2)`,
        );
      }
      const a = r.pick([3, 7, 9, 11, 13, 17, 19, 21, 23, 27, 29, 31, 33, 37]);
      const n = r.int(100, 3000);
      const e = n % 20;
      let v = 1;
      for (let i = 0; i < e; i++) v = (v * a) % 100;
      return num(
        T(
          `$${a}^{${n}}$ sonining oxirgi ikki raqamidan tuzilgan sonni toping.`,
          `Найдите число, образованное двумя последними цифрами числа $${a}^{${n}}$.`,
          `Find the number formed by the last two digits of $${a}^{${n}}$.`,
        ),
        v,
        [
          T(
            `$\\gcd(${a},100)=1$, shuning uchun $${a}^{20}\\equiv1\\pmod{100}$. $${n}=20\\cdot${(n - e) / 20}+${e}$.`,
            `$\\text{НОД}(${a},100)=1$, поэтому $${a}^{20}\\equiv1\\pmod{100}$. $${n}=20\\cdot${(n - e) / 20}+${e}$.`,
            `$\\gcd(${a},100)=1$, so $${a}^{20}\\equiv1\\pmod{100}$. $${n}=20\\cdot${(n - e) / 20}+${e}$.`,
          ),
          T(
            `$${a}^{${n}}\\equiv${a}^{${e}}\\equiv${v}\\pmod{100}$ — oxirgi ikki raqam $${String(v).padStart(2, '0')}$.`,
            `$${a}^{${n}}\\equiv${a}^{${e}}\\equiv${v}\\pmod{100}$ — последние две цифры $${String(v).padStart(2, '0')}$.`,
            `$${a}^{${n}}\\equiv${a}^{${e}}\\equiv${v}\\pmod{100}$ — the last two digits are $${String(v).padStart(2, '0')}$.`,
          ),
        ],
        [
          T(
            `Oxirgi ikki raqam — $100$ ga bo'lishdagi qoldiq.`,
            `Две последние цифры — остаток от деления на $100$.`,
            `The last two digits are the remainder mod $100$.`,
          ),
          T(
            `$10$ bilan o'zaro tub son uchun $a^{20}\\equiv1\\pmod{100}$.`,
            `Для числа, взаимно простого с $10$, $a^{20}\\equiv1\\pmod{100}$.`,
            `For $a$ coprime to $10$, $a^{20}\\equiv1\\pmod{100}$.`,
          ),
          T(
            `Darajani $20$ ga bo'lib, qoldiq darajani ketma-ket ko'paytirib hisoblang (har qadamda faqat oxirgi ikki raqamni saqlang).`,
            `Разделите показатель на $20$ и вычислите остаточную степень, храня на каждом шаге только две последние цифры.`,
            `Reduce the exponent mod $20$ and compute the remaining power, keeping only the last two digits at each step.`,
          ),
        ],
        `(lambda v:v-100*floor(v/100))(Integer(${a})**${n})`,
      );
    },
  },
};

/* =====================================================================
 * OGE practical problems
 * ===================================================================== */
const practical: SkillDef = {
  id: 'oge-practical',
  title: T(
    'Amaliy mazmundagi masalalar (reja, jadval, tarif)',
    'Практико-ориентированные задачи (план, таблица, тариф)',
    'Real-life context problems (plans, tables, tariffs)',
  ),
  theory: T(
    `OGE ning 1–5-topshiriqlari hayotiy vaziyatga asoslanadi: kvartira yoki uchastka rejasi, tariflar jadvali, hisoblagich ko'rsatkichlari, chegirmalar. Asosiy g'oyalar. Masshtab $1:k$: rejadagi $1$ sm haqiqatda $k$ sm; uzunlik $l$ sm bo'lsa, haqiqiy uzunlik $\\frac{l\\cdot k}{100}$ m. Yuzalar masshtabning kvadrati bilan o'zgaradi. Foiz: narx $p\\%$ ga kamaysa, yangi narx $X\\left(1-\\frac{p}{100}\\right)$; oshsa — $X\\left(1+\\frac{p}{100}\\right)$. Tarif: to'lov = sarf $\\times$ narx; sarf = joriy ko'rsatkich − oldingi ko'rsatkich. Ikki tarifli hisoblagich: kunduzgi va tungi sarf alohida narxda. Taksi yoki mobil aloqa: abonent to'lovi + limitdan ortiq har bir birlik uchun to'lov, ya'ni $F+c\\cdot\\max(0,\\ t-k)$. Butun sonli yaxlitlash: kafel, o'ram, seksiya kabi narsalar faqat butun dona sotiladi — doim yuqoriga yaxlitlang: $\\lceil 7{,}2\\rceil=8$. Misol: xona $3{,}6\\times4{,}2$ m, kafel $30\\times30$ sm, qutida $10$ dona: $12\\cdot14=168$ kafel, $17$ quti. Tipik xatolar: sm va m ni aralashtirish, yaxlitlashni pastga qilish, sarf o'rniga hisoblagich ko'rsatkichining o'zini ko'paytirish. Maslahat: birliklarni bir xil qilib oling va har bir oraliq natijani yozib boring.`,
    `Задания 1–5 ОГЭ основаны на жизненной ситуации: план квартиры или участка, таблица тарифов, показания счётчика, скидки. Основные идеи. Масштаб $1:k$: $1$ см на плане — это $k$ см на местности; длина $l$ см на плане соответствует $\\frac{l\\cdot k}{100}$ м. Площади меняются в квадрат масштаба. Проценты: при снижении цены на $p\\%$ новая цена $X\\left(1-\\frac{p}{100}\\right)$, при повышении — $X\\left(1+\\frac{p}{100}\\right)$. Тариф: плата = расход $\\times$ цена; расход = текущее показание − предыдущее. Двухтарифный счётчик: дневной и ночной расход по разным ценам. Такси или мобильная связь: абонентская плата + оплата сверх лимита, т.е. $F+c\\cdot\\max(0,\\ t-k)$. Округление: плитка, рулоны, секции продаются целыми — округляйте вверх: $\\lceil 7{,}2\\rceil=8$. Пример: комната $3{,}6\\times4{,}2$ м, плитка $30\\times30$ см, в упаковке $10$ штук: $12\\cdot14=168$ плиток, $17$ упаковок. Типичные ошибки: смешать см и м, округлить вниз, умножить на само показание счётчика вместо расхода. Совет: приведите все величины к одним единицам и записывайте промежуточные результаты.`,
    `OGE tasks 1–5 are built around a real-life situation: a plan of a flat or plot, a tariff table, meter readings, discounts. Key ideas. Scale $1:k$: $1$ cm on the plan is $k$ cm in reality; a length of $l$ cm on the plan is $\\frac{l\\cdot k}{100}$ m. Areas scale with the square of the scale factor. Percentages: after a $p\\%$ discount the price is $X\\left(1-\\frac{p}{100}\\right)$; after a $p\\%$ increase it is $X\\left(1+\\frac{p}{100}\\right)$. Tariffs: charge = consumption $\\times$ price; consumption = current reading − previous reading. A two-rate meter bills day and night consumption at different prices. Taxi or phone plans: a base fee plus a charge per unit over the allowance, i.e. $F+c\\cdot\\max(0,\\ t-k)$. Rounding: tiles, rolls and fence sections are sold whole — always round up: $\\lceil 7.2\\rceil=8$. Example: a room $3.6\\times4.2$ m, tiles $30\\times30$ cm, $10$ per pack: $12\\cdot14=168$ tiles, so $17$ packs. Typical mistakes: mixing cm and m, rounding down, multiplying the meter reading itself instead of the consumption. Exam tip: convert everything to the same units and write down each intermediate result.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const P = r.int(1000, 9000);
        const C = P + r.int(80, 400);
        const t = r.pick([450, 600, 800, 1000]);
        const value = (C - P) * t;
        return num(
          T(
            `Elektr hisoblagichi oy boshida $${P}$ kVt·soat, oy oxirida $${C}$ kVt·soat ko'rsatdi. $1$ kVt·soat narxi $${t}$ so'm. Oy uchun qancha to'lash kerak?`,
            `Счётчик электроэнергии в начале месяца показывал $${P}$ кВт·ч, в конце — $${C}$ кВт·ч. Цена $1$ кВт·ч — $${t}$ сум. Сколько нужно заплатить за месяц?`,
            `An electricity meter read $${P}$ kWh at the start of the month and $${C}$ kWh at the end. $1$ kWh costs $${t}$ sum. How much must be paid for the month?`,
          ),
          value,
          [
            T(
              `Sarf: $${C}-${P}=${C - P}$ kVt·soat.`,
              `Расход: $${C}-${P}=${C - P}$ кВт·ч.`,
              `Consumption: $${C}-${P}=${C - P}$ kWh.`,
            ),
            Z(`$${C - P}\\cdot${t}=${g3(value)}$`),
          ],
          [
            T(
              `Avval sarfni toping: to'lov ko'rsatkichning o'zi uchun emas, $${P}$ dan $${C}$ gacha ishlatilgan energiya uchun.`,
              `Сначала найдите расход: платят не за само показание, а за энергию от $${P}$ до $${C}$.`,
              `First find the consumption: you pay not for the reading itself but for the energy used from $${P}$ to $${C}$.`,
            ),
            T(
              `Sarf = oxirgi ko'rsatkich − birinchi ko'rsatkich: $${C}-${P}$.`,
              `Расход = конечное показание − начальное: $${C}-${P}$.`,
              `Consumption = final reading − initial reading: $${C}-${P}$.`,
            ),
            T(
              `Sarf $${C - P}$ kVt·soatni narx $${t}$ so'mga ko'paytiring.`,
              `Умножьте расход $${C - P}$ кВт·ч на цену $${t}$ сум.`,
              `Multiply the consumption $${C - P}$ kWh by the price $${t}$ sum.`,
            ),
          ],
          `(${C}-${P})*${t}`,
        );
      }
      if (kind === 1) {
        const X = 1000 * r.int(20, 400);
        const p = r.pick([5, 10, 15, 20, 25, 30, 40]);
        const value = (X * (100 - p)) / 100;
        return num(
          T(
            `Narxi $${g3(X)}$ so'm bo'lgan muzlatkichga $${p}\\%$ chegirma e'lon qilindi. Chegirmadan keyin u necha so'm turadi?`,
            `На холодильник ценой $${g3(X)}$ сум объявлена скидка $${p}\\%$. Сколько он стоит со скидкой?`,
            `A fridge priced at $${g3(X)}$ sum is offered at a $${p}\\%$ discount. What is the price after the discount?`,
          ),
          value,
          [
            Z(`$${g3(X)}\\cdot\\frac{${p}}{100}=${g3(X - value)}$`),
            Z(`$${g3(X)}-${g3(X - value)}=${g3(value)}$`),
          ],
          [
            T(
              `Chegirma miqdorini toping.`,
              `Найдите размер скидки.`,
              `Find the amount of the discount.`,
            ),
            T(
              `$${p}\\%$ — bu narxning $\\frac{${p}}{100}$ qismi.`,
              `$${p}\\%$ — это $\\frac{${p}}{100}$ цены.`,
              `$${p}\\%$ is $\\frac{${p}}{100}$ of the price.`,
            ),
            T(
              `Yoki birdaniga: $${g3(X)}\\cdot${dc(1 - p / 100)}$.`,
              `Или сразу: $${g3(X)}\\cdot${dc(1 - p / 100)}$.`,
              `Or at once: $${g3(X)}\\cdot${dp(1 - p / 100)}$.`,
            ),
          ],
          `${X}*(1-Rational(${p},100))`,
        );
      }
      const k = r.pick([100, 200, 250, 400, 500]);
      const l2 = r.int(3, 24);
      const l = l2 / 2;
      const value = (l * k) / 100;
      return num(
        T(
          `Kvartira rejasi $1:${k}$ masshtabda chizilgan. Rejada xona uzunligi $${dc(l)}$ sm. Haqiqiy uzunlik necha metr?`,
          `План квартиры выполнен в масштабе $1:${k}$. Длина комнаты на плане $${dc(l)}$ см. Какова её настоящая длина в метрах?`,
          `A flat plan is drawn at scale $1:${k}$. A room is $${dp(l)}$ cm long on the plan. What is its real length in metres?`,
        ),
        value,
        [
          T(
            `Haqiqiy uzunlik: $${dc(l)}\\cdot${k}=${dc(l * k)}$ sm.`,
            `Настоящая длина: $${dc(l)}\\cdot${k}=${dc(l * k)}$ см.`,
            `Real length: $${dp(l)}\\cdot${k}=${dp(l * k)}$ cm.`,
          ),
          T(
            `$${dc(l * k)}$ sm $=${dc(value)}$ m.`,
            `$${dc(l * k)}$ см $=${dc(value)}$ м.`,
            `$${dp(l * k)}$ cm $=${dp(value)}$ m.`,
          ),
        ],
        [
          T(
            `Masshtab $1:${k}$: rejadagi $1$ sm haqiqatda $${k}$ sm.`,
            `Масштаб $1:${k}$: $1$ см на плане — это $${k}$ см в натуре.`,
            `Scale $1:${k}$: $1$ cm on the plan is $${k}$ cm in reality.`,
          ),
          T(
            `Rejadagi uzunlikni $${k}$ ga ko'paytiring.`,
            `Умножьте длину на плане на $${k}$.`,
            `Multiply the plan length by $${k}$.`,
          ),
          T(`$1$ m $=100$ sm.`, `$1$ м $=100$ см.`, `$1$ m $=100$ cm.`),
        ],
        `Rational(${l2},2)*${k}/100`,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        let D = 0;
        let N = 0;
        let t = 0;
        let td = 0;
        let tn = 0;
        let value = 0;
        while (value <= 0) {
          D = 10 * r.int(10, 30);
          N = 10 * r.int(5, 25);
          t = r.pick([600, 650, 700, 800]);
          td = t + r.pick([50, 100, 150]);
          tn = t - r.pick([200, 250, 300]);
          value = (D + N) * t - (D * td + N * tn);
        }
        return num(
          T(
            `Oilada oyiga kunduzi $${D}$ kVt·soat, tunda $${N}$ kVt·soat elektr sarflanadi. Bir tarifli hisoblagichda $1$ kVt·soat $${t}$ so'm; ikki tariflida kunduzi $${td}$ so'm, tunda $${tn}$ so'm. Ikki tarifli hisoblagich oyiga necha so'm tejaydi?`,
            `Семья расходует в месяц $${D}$ кВт·ч днём и $${N}$ кВт·ч ночью. При однотарифном счётчике $1$ кВт·ч стоит $${t}$ сум; при двухтарифном — днём $${td}$ сум, ночью $${tn}$ сум. Сколько сум в месяц экономит двухтарифный счётчик?`,
            `A family uses $${D}$ kWh by day and $${N}$ kWh at night each month. With a single-rate meter $1$ kWh costs $${t}$ sum; with a two-rate meter it is $${td}$ sum by day and $${tn}$ sum at night. How many sum per month does the two-rate meter save?`,
          ),
          value,
          [
            T(
              `Bir tarif: $(${D}+${N})\\cdot${t}=${g3((D + N) * t)}$; ikki tarif: $${D}\\cdot${td}+${N}\\cdot${tn}=${g3(D * td + N * tn)}$.`,
              `Один тариф: $(${D}+${N})\\cdot${t}=${g3((D + N) * t)}$; два тарифа: $${D}\\cdot${td}+${N}\\cdot${tn}=${g3(D * td + N * tn)}$.`,
              `Single rate: $(${D}+${N})\\cdot${t}=${g3((D + N) * t)}$; two rates: $${D}\\cdot${td}+${N}\\cdot${tn}=${g3(D * td + N * tn)}$.`,
            ),
            Z(`$${g3((D + N) * t)}-${g3(D * td + N * tn)}=${g3(value)}$`),
          ],
          [
            T(
              `Har bir tarif bo'yicha to'lovni alohida hisoblang.`,
              `Посчитайте оплату по каждому тарифу отдельно.`,
              `Compute the bill for each option separately.`,
            ),
            T(
              `Ikki tarifda kunduzgi va tungi sarf turli narxda.`,
              `При двух тарифах дневной и ночной расход оплачиваются по разным ценам.`,
              `With two rates, day and night use are priced differently.`,
            ),
            T(`Tejash = farq.`, `Экономия = разность.`, `Saving = difference.`),
          ],
          `(${D}+${N})*${t}-(${D}*${td}+${N}*${tn})`,
        );
      }
      if (kind === 1) {
        const t = r.pick([20, 25, 30, 40, 50]);
        const a = r.int(8, 20);
        const b = r.int(8, 20);
        const n = r.pick([8, 10, 12, 15, 20]);
        const tiles = a * b;
        const value = Math.ceil(tiles / n);
        return num(
          T(
            `Xona poli $${dc((a * t) / 100)}\\times${dc((b * t) / 100)}$ m to'g'ri to'rtburchak. U $${t}\\times${t}$ sm kvadrat kafellar bilan qoplanadi, bir qutida $${n}$ ta kafel. Kamida nechta quti kerak?`,
            `Пол комнаты — прямоугольник $${dc((a * t) / 100)}\\times${dc((b * t) / 100)}$ м. Его покрывают квадратной плиткой $${t}\\times${t}$ см, в упаковке $${n}$ плиток. Какое наименьшее число упаковок нужно?`,
            `A floor is a $${dp((a * t) / 100)}\\times${dp((b * t) / 100)}$ m rectangle. It is covered with $${t}\\times${t}$ cm square tiles, $${n}$ per pack. What is the least number of packs needed?`,
          ),
          value,
          [
            T(
              `Bir tomonda $${dc((a * t) / 100)}:${dc(t / 100)}=${a}$, ikkinchisida $${b}$ ta kafel; jami $${a}\\cdot${b}=${tiles}$.`,
              `Вдоль одной стороны $${a}$ плиток, вдоль другой $${b}$; всего $${a}\\cdot${b}=${tiles}$.`,
              `Along one side there are $${a}$ tiles and along the other $${b}$; in total $${a}\\cdot${b}=${tiles}$.`,
            ),
            T(
              `$${tiles}:${n}\\approx${dc(Number((tiles / n).toFixed(2)))}$ — yuqoriga yaxlitlaymiz: $${value}$ quti.`,
              `$${tiles}:${n}\\approx${dc(Number((tiles / n).toFixed(2)))}$ — округляем вверх: $${value}$ упаковок.`,
              `$${tiles}:${n}\\approx${dp(Number((tiles / n).toFixed(2)))}$ — round up: $${value}$ packs.`,
            ),
          ],
          [
            T(
              `Metrni santimetrga o'tkazing.`,
              `Переведите метры в сантиметры.`,
              `Convert metres to centimetres.`,
            ),
            T(
              `Har bir tomonga nechta kafel sig'adi?`,
              `Сколько плиток укладывается вдоль каждой стороны?`,
              `How many tiles fit along each side?`,
            ),
            T(
              `Quti butun sotiladi — bo'linmani yuqoriga yaxlitlang.`,
              `Упаковки продаются целыми — округляйте частное вверх.`,
              `Packs are sold whole — round the quotient up.`,
            ),
          ],
          `ceiling(Rational(${a * t}*${b * t},${t * t})/${n})`,
        );
      }
      const tt = r.int(15, 40);
      const cos = ['A', 'B', 'C'].map((name) => ({
        name,
        F: 1000 * r.int(5, 15),
        k: r.pick([0, 5, 10]),
        c: 100 * r.int(5, 15),
      }));
      const costs = cos.map((o) => o.F + o.c * Math.max(0, tt - o.k));
      const value = Math.min(...costs);
      const desc = (l: 'uz' | 'ru' | 'en') =>
        cos
          .map((o) =>
            l === 'uz'
              ? `${o.name}: $${g3(o.F)}$ so'm${o.k ? ` (birinchi $${o.k}$ daqiqa shu narxga kiradi)` : ''}, keyin daqiqasi $${o.c}$ so'm`
              : l === 'ru'
                ? `${o.name}: $${g3(o.F)}$ сум${o.k ? ` (первые $${o.k}$ мин включены)` : ''}, далее $${o.c}$ сум/мин`
                : `${o.name}: $${g3(o.F)}$ sum${o.k ? ` (first $${o.k}$ min included)` : ''}, then $${o.c}$ sum/min`,
          )
          .join('; ');
      return num(
        T(
          `Uch taksi kompaniyasi tariflari: ${desc('uz')}. Safar $${tt}$ daqiqa davom etadi. Eng arzon kompaniyada safar necha so'm turadi?`,
          `Тарифы трёх служб такси: ${desc('ru')}. Поездка длится $${tt}$ минут. Сколько сум стоит поездка в самой дешёвой службе?`,
          `Three taxi companies charge: ${desc('en')}. The trip lasts $${tt}$ minutes. How much does the trip cost with the cheapest company?`,
        ),
        value,
        [
          Z(
            cos
              .map(
                (o, i) =>
                  `${o.name}: $${g3(o.F)}+${o.c}\\cdot${Math.max(0, tt - o.k)}=${g3(costs[i] as number)}$`,
              )
              .join('; '),
          ),
          T(
            `Eng kichigi: $${g3(value)}$ so'm.`,
            `Наименьшая: $${g3(value)}$ сум.`,
            `The smallest: $${g3(value)}$ sum.`,
          ),
        ],
        [
          T(
            `$${tt}$ daqiqalik safar narxini har bir kompaniya uchun alohida hisoblang: boshlang'ich to'lov + ortiqcha daqiqalar.`,
            `Посчитайте стоимость поездки на $${tt}$ минут в каждой службе отдельно: начальная плата + оплата сверх включённых минут.`,
            `Compute the cost of the $${tt}$-minute trip for each company separately: base fee + the minutes beyond those included.`,
          ),
          T(
            `Haq to'lanadigan daqiqalar: ${cos.map((o) => `${o.name} — $${tt}${o.k ? `-${o.k}` : ''}$`).join(', ')}; ularni daqiqa narxiga ko'paytiring.`,
            `Оплачиваемые минуты: ${cos.map((o) => `${o.name} — $${tt}${o.k ? `-${o.k}` : ''}$`).join(', ')}; умножьте их на цену минуты.`,
            `Paid minutes: ${cos.map((o) => `${o.name} — $${tt}${o.k ? `-${o.k}` : ''}$`).join(', ')}; multiply them by the per-minute price.`,
          ),
          T(
            `Uch natijani solishtiring, masalan ${cos[0]!.name}: $${g3(cos[0]!.F)}+${cos[0]!.c}\\cdot${Math.max(0, tt - cos[0]!.k)}$.`,
            `Сравните три результата, например ${cos[0]!.name}: $${g3(cos[0]!.F)}+${cos[0]!.c}\\cdot${Math.max(0, tt - cos[0]!.k)}$.`,
            `Compare the three results, e.g. ${cos[0]!.name}: $${g3(cos[0]!.F)}+${cos[0]!.c}\\cdot${Math.max(0, tt - cos[0]!.k)}$.`,
          ),
        ],
        `Min(${cos.map((o) => `${o.F}+${o.c}*Max(0,${tt}-${o.k})`).join(',')})`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 3);
      if (kind === 0) {
        const F = 5000 * r.int(4, 12);
        const M = r.pick([100, 200, 300]);
        const c = r.pick([100, 150, 200]);
        const u = r.pick([150, 200, 250, 300]);
        const U = 10 * r.int(15, 50);
        const a = F + c * Math.max(0, U - M);
        const b = u * U;
        const value = 12 * Math.min(a, b);
        return num(
          T(
            `Mobil operatorning ikki tarifi bor. "Abonent": oyiga $${g3(F)}$ so'm, unga $${M}$ daqiqa kiradi, har bir ortiqcha daqiqa $${c}$ so'm. "Daqiqali": abonent to'lovi yo'q, har daqiqa $${u}$ so'm. Abonent oyiga $${U}$ daqiqa gaplashadi va arzonroq tarifni tanlaydi. U bir yilda necha so'm to'laydi?`,
            `У оператора два тарифа. «Абонентский»: $${g3(F)}$ сум в месяц, включено $${M}$ минут, каждая сверх — $${c}$ сум. «Поминутный»: без абонентской платы, минута — $${u}$ сум. Абонент разговаривает $${U}$ минут в месяц и выбирает более дешёвый тариф. Сколько сум он заплатит за год?`,
            `A phone operator has two plans. "Subscription": $${g3(F)}$ sum per month including $${M}$ minutes, each extra minute $${c}$ sum. "Per-minute": no fee, $${u}$ sum per minute. A customer talks $${U}$ minutes per month and chooses the cheaper plan. How much does he pay in a year?`,
          ),
          value,
          [
            T(
              `"Abonent": $${g3(F)}+${c}\\cdot${Math.max(0, U - M)}=${g3(a)}$; "Daqiqali": $${u}\\cdot${U}=${g3(b)}$ (oyiga).`,
              `«Абонентский»: $${g3(F)}+${c}\\cdot${Math.max(0, U - M)}=${g3(a)}$; «Поминутный»: $${u}\\cdot${U}=${g3(b)}$ (в месяц).`,
              `"Subscription": $${g3(F)}+${c}\\cdot${Math.max(0, U - M)}=${g3(a)}$; "Per-minute": $${u}\\cdot${U}=${g3(b)}$ (per month).`,
            ),
            T(
              `Arzoni $${g3(Math.min(a, b))}$; yiliga $12\\cdot${g3(Math.min(a, b))}=${g3(value)}$.`,
              `Дешевле $${g3(Math.min(a, b))}$; за год $12\\cdot${g3(Math.min(a, b))}=${g3(value)}$.`,
              `The cheaper is $${g3(Math.min(a, b))}$; per year $12\\cdot${g3(Math.min(a, b))}=${g3(value)}$.`,
            ),
          ],
          [
            T(
              `Har bir tarif bo'yicha oylik to'lovni hisoblang.`,
              `Найдите месячную плату по каждому тарифу.`,
              `Compute the monthly cost under each plan.`,
            ),
            T(
              `Limitdan ortiq daqiqalar: $\\max(0;\\ ${U}-${M})$.`,
              `Минуты сверх лимита: $\\max(0;\\ ${U}-${M})$.`,
              `Minutes over the allowance: $\\max(0,\\ ${U}-${M})$.`,
            ),
            T(
              `Arzonini tanlab, $12$ ga ko'paytiring.`,
              `Выберите меньшую и умножьте на $12$.`,
              `Take the smaller and multiply by $12$.`,
            ),
          ],
          `12*Min(${F}+${c}*Max(0,${U}-${M}),${u}*${U})`,
        );
      }
      if (kind === 1) {
        const a = r.int(15, 40);
        const b = r.int(15, 40);
        const g = r.int(3, 5);
        const s2 = r.pick([4, 5, 6]);
        const s = s2 / 2;
        const P = 10000 * r.int(15, 40);
        const L = 2 * (a + b) - g;
        const sec = Math.ceil(L / s);
        const value = sec * P;
        return num(
          T(
            `Uchastka $${a}\\times${b}$ m to'g'ri to'rtburchak. Uni $${g}$ m darvozadan tashqari butun perimetr bo'ylab panjara bilan o'rash kerak. Panjara uzunligi $${dc(s)}$ m bo'lgan seksiyalarda sotiladi, bir seksiya $${g3(P)}$ so'm. Panjara narxi kamida necha so'm?`,
            `Участок — прямоугольник $${a}\\times${b}$ м. Его нужно огородить по всему периметру, кроме ворот шириной $${g}$ м. Забор продаётся секциями длиной $${dc(s)}$ м по $${g3(P)}$ сум за секцию. Какова наименьшая стоимость забора?`,
            `A plot is a $${a}\\times${b}$ m rectangle. It must be fenced along the whole perimeter except for a $${g}$ m gate. Fencing comes in $${dp(s)}$ m sections at $${g3(P)}$ sum each. What is the least cost of the fence?`,
          ),
          value,
          [
            T(
              `Panjara uzunligi: $2(${a}+${b})-${g}=${L}$ m; seksiyalar: $${L}:${dc(s)}\\approx${dc(Number((L / s).toFixed(2)))}\\to${sec}$.`,
              `Длина забора: $2(${a}+${b})-${g}=${L}$ м; секций: $${L}:${dc(s)}\\approx${dc(Number((L / s).toFixed(2)))}\\to${sec}$.`,
              `Fence length: $2(${a}+${b})-${g}=${L}$ m; sections: $${L}:${dp(s)}\\approx${dp(Number((L / s).toFixed(2)))}\\to${sec}$.`,
            ),
            Z(`$${sec}\\cdot${g3(P)}=${g3(value)}$`),
          ],
          [
            T(
              `To'g'ri to'rtburchak perimetrini toping va darvozani ayiring.`,
              `Найдите периметр и вычтите ширину ворот.`,
              `Find the perimeter and subtract the gate.`,
            ),
            T(
              `Seksiyalar sonini yuqoriga yaxlitlang.`,
              `Число секций округлите вверх.`,
              `Round the number of sections up.`,
            ),
            T(
              `Seksiyalar sonini narxga ko'paytiring.`,
              `Умножьте число секций на цену.`,
              `Multiply sections by price.`,
            ),
          ],
          `ceiling(S(2*(${a}+${b})-${g})/Rational(${s2},2))*${P}`,
        );
      }
      if (kind === 2) {
        const V = 10 * r.int(10, 30);
        const t = 100 * r.int(5, 20);
        const p = r.pick([10, 20, 25]);
        const q = r.pick([10, 20, 30]);
        const V2 = (V * (100 - q)) / 100;
        const t2 = (t * (100 + p)) / 100;
        const value = V2 * t2;
        return num(
          T(
            `Yanvarda oila $${V}$ m³ gaz ishlatdi, $1$ m³ narxi $${t}$ so'm edi. Fevralda gaz narxi $${p}\\%$ ga oshdi, oila esa sarfni $${q}\\%$ ga kamaytirdi. Fevral uchun to'lov necha so'm?`,
            `В январе семья израсходовала $${V}$ м³ газа по цене $${t}$ сум за м³. В феврале цена выросла на $${p}\\%$, а семья сократила расход на $${q}\\%$. Сколько сум составила оплата за февраль?`,
            `In January a family used $${V}$ m³ of gas at $${t}$ sum per m³. In February the price rose by $${p}\\%$ and the family cut its use by $${q}\\%$. What was the February bill in sum?`,
          ),
          value,
          [
            T(
              `Fevral sarfi: $${V}\\cdot${dc(1 - q / 100)}=${V2}$ m³; yangi narx: $${t}\\cdot${dc(1 + p / 100)}=${t2}$ so'm.`,
              `Расход в феврале: $${V}\\cdot${dc(1 - q / 100)}=${V2}$ м³; новая цена: $${t}\\cdot${dc(1 + p / 100)}=${t2}$ сум.`,
              `February use: $${V}\\cdot${dp(1 - q / 100)}=${V2}$ m³; new price: $${t}\\cdot${dp(1 + p / 100)}=${t2}$ sum.`,
            ),
            Z(`$${V2}\\cdot${t2}=${g3(value)}$`),
          ],
          [
            T(
              `Sarf va narxning o'zgarishini alohida hisoblang.`,
              `Посчитайте изменение расхода и цены отдельно.`,
              `Compute the change in use and in price separately.`,
            ),
            T(
              `$${q}\\%$ ga kamayish — $${dc(1 - q / 100)}$ ga ko'paytirish; $${p}\\%$ ga oshish — $${dc(1 + p / 100)}$ ga ko'paytirish.`,
              `Уменьшение на $${q}\\%$ — умножение на $${dc(1 - q / 100)}$; рост на $${p}\\%$ — на $${dc(1 + p / 100)}$.`,
              `A $${q}\\%$ decrease means multiplying by $${dp(1 - q / 100)}$; a $${p}\\%$ increase by $${dp(1 + p / 100)}$.`,
            ),
            T(
              `Yangi sarfni yangi narxga ko'paytiring.`,
              `Умножьте новый расход на новую цену.`,
              `Multiply the new usage by the new price.`,
            ),
          ],
          `${V}*(1-Rational(${q},100))*${t}*(1+Rational(${p},100))`,
        );
      }
      const dims = [2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6];
      const a1 = r.pick(dims);
      const b1 = r.pick(dims);
      const a2 = r.pick(dims);
      const b2 = r.pick(dims);
      const P = 5000 * r.int(12, 30);
      const area = a1 * b1 + a2 * b2;
      const value = area * P;
      return num(
        T(
          `Kvartira rejasida ikki xona bor: yotoqxona $${dc(a1)}\\times${dc(b1)}$ m va mehmonxona $${dc(a2)}\\times${dc(b2)}$ m. Ikkala xonaga laminat yotqiziladi, $1$ m² narxi $${g3(P)}$ so'm. Laminat necha so'm turadi?`,
          `На плане квартиры две комнаты: спальня $${dc(a1)}\\times${dc(b1)}$ м и гостиная $${dc(a2)}\\times${dc(b2)}$ м. В обеих комнатах кладут ламинат по $${g3(P)}$ сум за м². Сколько стоит ламинат?`,
          `A flat plan shows two rooms: a bedroom $${dp(a1)}\\times${dp(b1)}$ m and a living room $${dp(a2)}\\times${dp(b2)}$ m. Laminate costing $${g3(P)}$ sum per m² is laid in both rooms. How much does the laminate cost?`,
        ),
        value,
        [
          T(
            `Yuza: $${dc(a1)}\\cdot${dc(b1)}+${dc(a2)}\\cdot${dc(b2)}=${dc(a1 * b1)}+${dc(a2 * b2)}=${dc(area)}$ m².`,
            `Площадь: $${dc(a1)}\\cdot${dc(b1)}+${dc(a2)}\\cdot${dc(b2)}=${dc(a1 * b1)}+${dc(a2 * b2)}=${dc(area)}$ м².`,
            `Area: $${dp(a1)}\\cdot${dp(b1)}+${dp(a2)}\\cdot${dp(b2)}=${dp(a1 * b1)}+${dp(a2 * b2)}=${dp(area)}$ m².`,
          ),
          T(
            `$${dc(area)}\\cdot${g3(P)}=${g3(value)}$ so'm.`,
            `$${dc(area)}\\cdot${g3(P)}=${g3(value)}$ сум.`,
            `$${dp(area)}\\cdot${g3(P)}=${g3(value)}$ sum.`,
          ),
        ],
        [
          T(
            `Har bir xonaning yuzini toping: $${dc(a1)}\\cdot${dc(b1)}$ va $${dc(a2)}\\cdot${dc(b2)}$.`,
            `Найдите площадь каждой комнаты: $${dc(a1)}\\cdot${dc(b1)}$ и $${dc(a2)}\\cdot${dc(b2)}$.`,
            `Find the area of each room: $${dp(a1)}\\cdot${dp(b1)}$ and $${dp(a2)}\\cdot${dp(b2)}$.`,
          ),
          T(
            `Yuzalarni qo'shing: $${dc(a1 * b1)}+${dc(a2 * b2)}$.`,
            `Сложите площади: $${dc(a1 * b1)}+${dc(a2 * b2)}$.`,
            `Add the areas: $${dp(a1 * b1)}+${dp(a2 * b2)}$.`,
          ),
          T(
            `Umumiy yuza $${dc(area)}$ m² ni $1$ m² narxi $${g3(P)}$ so'mga ko'paytiring.`,
            `Умножьте общую площадь $${dc(area)}$ м² на цену $1$ м² — $${g3(P)}$ сум.`,
            `Multiply the total area $${dp(area)}$ m² by the price $${g3(P)}$ sum per m².`,
          ),
        ],
        `(Rational(${a1 * 2},2)*Rational(${b1 * 2},2)+Rational(${a2 * 2},2)*Rational(${b2 * 2},2))*${P}`,
      );
    },
  },
};

export const egeSkills: SkillDef[] = [rootSelection, economic, parameter, numberTheory, practical];
