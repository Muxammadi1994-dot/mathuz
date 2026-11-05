import type { SkillDef } from '../gen/types';
import type { Rng } from '../gen/rng';
import type { Localized } from '../schema';
import { fmt, frac, fracPlain, poly, term, pN, sN, cv } from '../gen/text';
import { mc, num, opt, T } from './kit';

/* ---------- small local helpers ---------- */
/** Same text in all three languages (pure formulas). */
const S = (s: string) => T(s, s, s);
const D = '^\\circ';
/** signed constant: ' + 3' / ' - 3' */
const sg = (n: number) => term(n, '') || ' + 0';
const par = (n: number) => (n < 0 ? `${pN(n)}` : String(n));
/** \\frac{n}{d}, followed by its reduced form when that differs */
const fr = (n: number, d: number) => {
  const red = frac(n, d);
  return red === `\\frac{${n}}{${d}}` ? red : `\\frac{${n}}{${d}}=${red}`;
};
/** Point with coordinates: ';' in uz/ru, ',' in en. */
const ptL = (name: string, ...c: number[]) =>
  T(`${name}(${c.join('; ')})`, `${name}(${c.join('; ')})`, `${name}(${c.join(', ')})`);
/** (x - a) factor, plain x when a = 0 */
const fac = (v: string, a: number) => (a === 0 ? v : `${pN(poly([1, v], [-a, '']))}`);
/** (x - a)^2 */
const sq = (v: string, a: number) => (a === 0 ? `${v}^2` : `${pN(poly([1, v], [-a, '']))}^2`);
const TRI: [number, number, number][] = [
  [3, 4, 5],
  [4, 3, 5],
  [5, 12, 13],
  [12, 5, 13],
  [6, 8, 10],
  [8, 6, 10],
  [8, 15, 17],
  [15, 8, 17],
];

/* =====================================================================
 * Properties of functions: parity and monotonicity
 * ===================================================================== */
const PARITY = [
  opt('juft', 'чётная', 'even'),
  opt('toq', 'нечётная', 'odd'),
  opt('juft ham, toq ham emas', 'ни чётная, ни нечётная', 'neither even nor odd'),
  opt('ham juft, ham toq', 'и чётная, и нечётная', 'both even and odd'),
];

const functionProps: SkillDef = {
  id: 'g9-function-props',
  title: T(
    'Funksiya xossalari: juft-toqlik, monotonlik',
    'Свойства функций: чётность, монотонность',
    'Properties of functions: parity and monotonicity',
  ),
  theory: T(
    `Funksiya $f$ juft deyiladi, agar uning aniqlanish sohasi $0$ ga nisbatan simmetrik bo'lsa va barcha $x$ uchun $f(-x)=f(x)$ bo'lsa; juft funksiya grafigi $Oy$ o'qiga nisbatan simmetrik. Toq funksiya uchun $f(-x)=-f(x)$, grafigi koordinatalar boshiga nisbatan simmetrik. Masalan, $x^4-3x^2$ — juft, $x^3+2x$ — toq, $x^2+x$ — juft ham, toq ham emas. Funksiya oraliqda o'suvchi, agar $x_1<x_2$ dan $f(x_1)<f(x_2)$ kelib chiqsa, kamayuvchi — agar $f(x_1)>f(x_2)$ bo'lsa. $y=x^2-6x$ parabolaning uchi $x_0=3$ da, shuning uchun u $(-\\infty;3]$ da kamayadi, $[3;+\\infty)$ da o'sadi. Misol: $f$ toq va $x>0$ da $f(x)=x^2-4x$ bo'lsa, $f(-1)=-f(1)=-(1-4)=3$. Tipik xato: faqat bitta son uchun $f(-x)=f(x)$ ni tekshirib xulosa chiqarish yoki aniqlanish sohasining simmetrikligini unutish (masalan, $\\sqrt{x}$ na juft, na toq).`,
    `Функция $f$ называется чётной, если её область определения симметрична относительно $0$ и $f(-x)=f(x)$ для всех $x$; график чётной функции симметричен относительно оси $Oy$. Для нечётной функции $f(-x)=-f(x)$, её график симметричен относительно начала координат. Например, $x^4-3x^2$ — чётная, $x^3+2x$ — нечётная, $x^2+x$ — ни чётная, ни нечётная. Функция возрастает на промежутке, если из $x_1<x_2$ следует $f(x_1)<f(x_2)$, и убывает, если $f(x_1)>f(x_2)$. Вершина параболы $y=x^2-6x$ при $x_0=3$, поэтому она убывает на $(-\\infty;3]$ и возрастает на $[3;+\\infty)$. Пример: если $f$ нечётна и при $x>0$ $f(x)=x^2-4x$, то $f(-1)=-f(1)=-(1-4)=3$. Типичная ошибка: проверить $f(-x)=f(x)$ лишь для одного числа или забыть про симметричность области определения (например, $\\sqrt{x}$ ни чётная, ни нечётная).`,
    `A function $f$ is even if its domain is symmetric about $0$ and $f(-x)=f(x)$ for every $x$; its graph is symmetric about the $y$-axis. For an odd function $f(-x)=-f(x)$, and the graph is symmetric about the origin. For example, $x^4-3x^2$ is even, $x^3+2x$ is odd, and $x^2+x$ is neither. A function is increasing on an interval if $x_1<x_2$ implies $f(x_1)<f(x_2)$, and decreasing if $f(x_1)>f(x_2)$. The parabola $y=x^2-6x$ has its vertex at $x_0=3$, so it decreases on $(-\\infty,3]$ and increases on $[3,+\\infty)$. Example: if $f$ is odd and $f(x)=x^2-4x$ for $x>0$, then $f(-1)=-f(1)=-(1-4)=3$. Typical mistakes: checking $f(-x)=f(x)$ for a single number only, or forgetting that the domain must be symmetric (e.g. $\\sqrt{x}$ is neither even nor odd).`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      const a = r.nz(-5, 5);
      const b = r.nz(-6, 6);
      const c = r.int(-9, 9);
      let f: string;
      let fm: string;
      let sp: string;
      if (kind === 0) {
        f = poly([a, 'x^4'], [b, 'x^2'], [c, '']);
        fm = f;
        sp = `${a}*x**4${sN(b)}*x**2${sN(c)}`;
      } else if (kind === 1) {
        f = poly([a, 'x^3'], [b, 'x']);
        fm = poly([-a, 'x^3'], [-b, 'x']);
        sp = `${a}*x**3${sN(b)}*x`;
      } else {
        f = poly([a, 'x^2'], [b, 'x'], [c, '']);
        fm = poly([a, 'x^2'], [-b, 'x'], [c, '']);
        sp = `${a}*x**2${sN(b)}*x${sN(c)}`;
      }
      const concl = [
        T(
          `$f(-x)=f(x)$ barcha $x$ uchun, demak funksiya juft.`,
          `$f(-x)=f(x)$ при всех $x$, значит функция чётная.`,
          `$f(-x)=f(x)$ for all $x$, so the function is even.`,
        ),
        T(
          `$f(-x)=-${pN(f)}=-f(x)$, demak funksiya toq.`,
          `$f(-x)=-${pN(f)}=-f(x)$, значит функция нечётная.`,
          `$f(-x)=-${pN(f)}=-f(x)$, so the function is odd.`,
        ),
        T(
          `$f(-x)\\ne f(x)$ va $f(-x)\\ne -f(x)$ ($x$ li had ishorasini o'zgartiradi, $x^2$ li had esa yo'q), demak juft ham, toq ham emas.`,
          `$f(-x)\\ne f(x)$ и $f(-x)\\ne -f(x)$ (член с $x$ меняет знак, а с $x^2$ — нет), значит ни чётная, ни нечётная.`,
          `$f(-x)\\ne f(x)$ and $f(-x)\\ne -f(x)$ (the $x$-term changes sign, the $x^2$-term does not), so it is neither.`,
        ),
      ][kind] as Localized;
      return mc(
        T(
          `$f(x)=${f}$ funksiya qanday?`,
          `Какой является функция $f(x)=${f}$?`,
          `Is the function $f(x)=${f}$ even, odd or neither?`,
        ),
        PARITY[kind] as string,
        PARITY.filter((_, i) => i !== kind),
        [
          T(
            `Aniqlanish sohasi — barcha sonlar (simmetrik). $x$ ni $-x$ ga almashtiramiz: $f(-x)=${fm}$.`,
            `Область определения — все числа (симметрична). Заменим $x$ на $-x$: $f(-x)=${fm}$.`,
            `The domain is all real numbers (symmetric). Replace $x$ by $-x$: $f(-x)=${fm}$.`,
          ),
          concl,
        ],
        [
          T(
            `$f(x)=${f}$ da $x$ ni $-x$ ga almashtirib, $f(-x)$ ni hisoblang.`,
            `Замените $x$ на $-x$ в $f(x)=${f}$ и вычислите $f(-x)$.`,
            `Replace $x$ by $-x$ in $f(x)=${f}$ and compute $f(-x)$.`,
          ),
          T(
            `Juft darajalar ishorani saqlaydi, toq darajalar o'zgartiradi: $(-x)^2=x^2$, $(-x)^3=-x^3$.`,
            'Чётные степени сохраняют знак, нечётные — меняют: $(-x)^2=x^2$, $(-x)^3=-x^3$.',
            'Even powers keep the sign, odd powers flip it: $(-x)^2=x^2$, $(-x)^3=-x^3$.',
          ),
          T(
            `$f(-x)=${fm}$ ni $f(x)$ va $-f(x)$ bilan solishtiring.`,
            `Сравните $f(-x)=${fm}$ с $f(x)$ и с $-f(x)$.`,
            `Compare $f(-x)=${fm}$ with $f(x)$ and with $-f(x)$.`,
          ),
        ],
        `(lambda f: 1 if simplify(f.subs(x,-x)-f)==0 else (2 if simplify(f.subs(x,-x)+f)==0 else 3))(${sp})`,
        String(kind + 1),
      );
    },
    medium: (r) => {
      const odd = r.int(0, 1) === 1;
      const p = r.nz(-6, 6);
      const q = r.nz(-9, 9);
      const m = r.int(1, 6);
      const g = poly([1, 'x^2'], [p, 'x'], [q, '']);
      const gm = m * m + p * m + q;
      const v = odd ? -gm : gm;
      const w = odd ? T('toq', 'нечётная', 'odd') : T('juft', 'чётная', 'even');
      return num(
        T(
          `$f(x)$ — ${w.uz} funksiya va $x>0$ da $f(x)=${g}$. $f(${-m})$ ni toping.`,
          `$f(x)$ — ${w.ru} функция, и при $x>0$ $f(x)=${g}$. Найдите $f(${-m})$.`,
          `$f(x)$ is an ${w.en} function and $f(x)=${g}$ for $x>0$. Find $f(${-m})$.`,
        ),
        v,
        [
          T(
            `${odd ? '$f(-x)=-f(x)$' : '$f(-x)=f(x)$'}, shuning uchun $f(${-m})=${odd ? '-' : ''}f(${m})$.`,
            `${odd ? '$f(-x)=-f(x)$' : '$f(-x)=f(x)$'}, поэтому $f(${-m})=${odd ? '-' : ''}f(${m})$.`,
            `${odd ? '$f(-x)=-f(x)$' : '$f(-x)=f(x)$'}, so $f(${-m})=${odd ? '-' : ''}f(${m})$.`,
          ),
          S(`$f(${m})=${m * m}${sg(p * m)}${sg(q)}=${gm}$`),
          S(`$f(${-m})=${odd ? `-${pN(gm)}=` : ''}${v}$`),
        ],
        [
          T(
            `${w.uz} funksiya ta'rifini eslang.`,
            `Вспомните определение: функция ${w.ru}.`,
            `Recall the definition of an ${w.en} function.`,
          ),
          T(
            `$f(${-m})$ ni $f(${m})$ orqali ifodalang.`,
            `Выразите $f(${-m})$ через $f(${m})$.`,
            `Express $f(${-m})$ through $f(${m})$.`,
          ),
          T(
            `$f(${m})$ ni $x>0$ uchun berilgan formula bo'yicha hisoblang.`,
            `$f(${m})$ вычислите по формуле для $x>0$.`,
            `Compute $f(${m})$ with the formula valid for $x>0$.`,
          ),
        ],
        `${odd ? '-' : ''}(x**2${sN(p)}*x${sN(q)}).subs(x,${m})`,
      );
    },
    hard: (r) => {
      const k = r.pick([2, 4, 6, 8]);
      const p = r.int(1, 4);
      const q = p + r.int(1, 5);
      const askMax = r.int(0, 1) === 0;
      const g = (t: number) => t * t - k * t;
      const h = k / 2;
      const inside = h > p && h < q;
      const gMin = inside ? g(h) : Math.min(g(p), g(q));
      const gMax = Math.max(g(p), g(q));
      const v = askMax ? -gMin : -gMax;
      const w = askMax
        ? T('eng katta', 'наибольшее', 'greatest')
        : T('eng kichik', 'наименьшее', 'least');
      const verify = askMax
        ? `-Min(*[(x**2-${k}*x).subs(x,v) for v in [${p},${q}]+[v for v in solve((x**2-${k}*x).diff(x),x) if ${p}<=v<=${q}]])`
        : `-Max(*[(x**2-${k}*x).subs(x,v) for v in [${p},${q}]])`;
      const vals = `g(${p})=${g(p)},\\ g(${q})=${g(q)}${inside ? `,\\ g(${h})=${g(h)}` : ''}`;
      return num(
        T(
          `$f$ — butun son o'qida aniqlangan toq funksiya, $x\\ge0$ da $f(x)=x^2-${cv(k, 'x')}$. $f$ ning $[${-q}; ${-p}]$ kesmadagi ${w.uz} qiymatini toping.`,
          `$f$ — нечётная функция, определённая на всей прямой, и при $x\\ge0$ $f(x)=x^2-${cv(k, 'x')}$. Найдите ${w.ru} значение $f$ на отрезке $[${-q}; ${-p}]$.`,
          `$f$ is an odd function defined on all reals with $f(x)=x^2-${cv(k, 'x')}$ for $x\\ge0$. Find the ${w.en} value of $f$ on $[${-q}, ${-p}]$.`,
        ),
        v,
        [
          T(
            `$x<0$ da $f(x)=-f(-x)=-\\left((-x)^2+${cv(k, 'x')}\\right)=-x^2-${cv(k, 'x')}$. $t=-x\\in[${p}; ${q}]$ desak, $f(x)=-g(t)$, bunda $g(t)=t^2-${cv(k, 't')}$.`,
            `При $x<0$ $f(x)=-f(-x)=-\\left((-x)^2+${cv(k, 'x')}\\right)=-x^2-${cv(k, 'x')}$. Если $t=-x\\in[${p}; ${q}]$, то $f(x)=-g(t)$, где $g(t)=t^2-${cv(k, 't')}$.`,
            `For $x<0$: $f(x)=-f(-x)=-\\left((-x)^2+${cv(k, 'x')}\\right)=-x^2-${cv(k, 'x')}$. With $t=-x\\in[${p}, ${q}]$ we get $f(x)=-g(t)$, where $g(t)=t^2-${cv(k, 't')}$.`,
          ),
          T(
            `$g$ parabolasining uchi $t_0=${h}$${inside ? ' kesmaga tegishli' : ' kesmadan tashqarida'}: $${vals}$.`,
            `Вершина параболы $g$: $t_0=${h}$${inside ? ' лежит на отрезке' : ' вне отрезка'}: $${vals}$.`,
            `The vertex of $g$ is $t_0=${h}$, ${inside ? 'inside' : 'outside'} the segment: $${vals}$.`,
          ),
          askMax
            ? T(
                `$f$ ning eng katta qiymati $= -(\\min g) = -${pN(gMin)} = ${v}$.`,
                `Наибольшее значение $f$ равно $-(\\min g) = -${pN(gMin)} = ${v}$.`,
                `The greatest value of $f$ is $-(\\min g) = -${pN(gMin)} = ${v}$.`,
              )
            : T(
                `$f$ ning eng kichik qiymati $= -(\\max g) = -${pN(gMax)} = ${v}$.`,
                `Наименьшее значение $f$ равно $-(\\max g) = -${pN(gMax)} = ${v}$.`,
                `The least value of $f$ is $-(\\max g) = -${pN(gMax)} = ${v}$.`,
              ),
        ],
        [
          T(
            `Toqlikdan foydalanib, $x<0$ uchun formulani toping.`,
            'Используя нечётность, найдите формулу при $x<0$.',
            'Use oddness to get a formula for $x<0$.',
          ),
          T(
            `$f(x)=-g(-x)$: $f$ ning ${w.uz} qiymati $g$ ning ${askMax ? 'eng kichik' : 'eng katta'} qiymatiga qarama-qarshi.`,
            `$f(x)=-g(-x)$: ${w.ru} значение $f$ противоположно ${askMax ? 'наименьшему' : 'наибольшему'} значению $g$.`,
            `$f(x)=-g(-x)$: the ${w.en} value of $f$ is the negative of the ${askMax ? 'least' : 'greatest'} value of $g$.`,
          ),
          T(
            `$g$ ni $[${p}; ${q}]$ da tekshiring: parabola uchi va kesma uchlari.`,
            `Исследуйте $g$ на $[${p}; ${q}]$: вершина параболы и концы отрезка.`,
            `Study $g$ on $[${p}, ${q}]$: the vertex and the endpoints.`,
          ),
        ],
        verify,
      );
    },
  },
};

/* =====================================================================
 * The interval method
 * ===================================================================== */
const intervalMethod: SkillDef = {
  id: 'g9-interval-method',
  title: T('Intervallar usuli', 'Метод интервалов', 'The interval method'),
  theory: T(
    `Intervallar usuli $\\frac{(x-a)(x-b)}{x-c}\\ \\vee\\ 0$ kabi tengsizliklarni yechadi. Qadamlar: 1) surat va maxrajni ko'paytuvchilarga ajrating; 2) ularning nollarini son o'qida belgilang — suratning nollari noqat'iy tengsizlikda bo'yalgan (kiradi), maxrajning nollari doim bo'sh (kirmaydi); 3) eng o'ng intervalda ishora $+$ (bosh koeffitsiyentlar musbat bo'lsa), har bir oddiy nuqtadan o'tganda ishora almashadi, juft karrali nuqtada (masalan, $(x-2)^2$) almashmaydi. Misol: $\\frac{(x-1)(x+2)}{x-4}\\le0$. Nuqtalar $-2,\\ 1,\\ 4$; ishoralar o'ngdan: $+,\\ -,\\ +,\\ -$. Javob: $(-\\infty;-2]\\cup[1;4)$. Tipik xatolar: maxrajning nolini javobga qo'shish; tengsizlikni maxrajga ko'paytirib yuborish (uning ishorasi noma'lum); juft karrali nuqtada ishorani almashtirish.`,
    `Метод интервалов решает неравенства вида $\\frac{(x-a)(x-b)}{x-c}\\ \\vee\\ 0$. Шаги: 1) разложите числитель и знаменатель на множители; 2) отметьте их нули на числовой прямой — нули числителя при нестрогом неравенстве закрашены (входят), нули знаменателя всегда выколоты; 3) на крайнем правом интервале знак $+$ (если старшие коэффициенты положительны), при переходе через простую точку знак меняется, через точку чётной кратности (например, $(x-2)^2$) — не меняется. Пример: $\\frac{(x-1)(x+2)}{x-4}\\le0$. Точки $-2,\\ 1,\\ 4$; знаки справа налево: $+,\\ -,\\ +,\\ -$. Ответ: $(-\\infty;-2]\\cup[1;4)$. Типичные ошибки: включить нуль знаменателя в ответ; умножить неравенство на знаменатель (его знак неизвестен); поменять знак в точке чётной кратности.`,
    `The interval method solves inequalities like $\\frac{(x-a)(x-b)}{x-c}\\ \\vee\\ 0$. Steps: 1) factor the numerator and the denominator; 2) mark their zeros on a number line — zeros of the numerator are filled (included) for a non-strict inequality, zeros of the denominator are always open; 3) on the rightmost interval the sign is $+$ (when leading coefficients are positive); the sign flips at each simple point and does not flip at a point of even multiplicity (e.g. $(x-2)^2$). Example: $\\frac{(x-1)(x+2)}{x-4}\\le0$. Points $-2,\\ 1,\\ 4$; signs from the right: $+,\\ -,\\ +,\\ -$. Answer: $(-\\infty,-2]\\cup[1,4)$. Typical mistakes: including a zero of the denominator; multiplying by the denominator (its sign is unknown); flipping the sign at an even-multiplicity point.`,
  ),
  templates: {
    easy: (r) => {
      const a = r.int(-8, 8);
      let b = r.int(-8, 8);
      while (Math.abs(a - b) < 2) b = r.int(-8, 8);
      const strict = r.int(0, 1) === 1;
      const lo = Math.min(a, b);
      const hi = Math.max(a, b);
      const cnt = strict ? hi - lo - 1 : hi - lo;
      const e = `\\frac{${poly([1, 'x'], [-a, ''])}}{${poly([1, 'x'], [-b, ''])}} ${strict ? '<' : '\\le'} 0`;
      const set = (sep: string) =>
        `${lo === a && !strict ? '[' : '('}${lo}${sep} ${hi}${hi === a && !strict ? ']' : ')'}`;
      const iLo = lo === a && !strict ? lo : lo + 1;
      const iHi = hi === a && !strict ? hi : hi - 1;
      return num(
        T(
          `$${e}$ tengsizlikning nechta butun yechimi bor?`,
          `Сколько целых решений имеет неравенство $${e}$?`,
          `How many integer solutions does $${e}$ have?`,
        ),
        cnt,
        [
          T(
            `Surat nolga teng: $x=${a}$${strict ? '' : ' (kiradi)'}; maxraj nolga teng: $x=${b}$ (hech qachon kirmaydi).`,
            `Нуль числителя: $x=${a}$${strict ? '' : ' (входит)'}; нуль знаменателя: $x=${b}$ (никогда не входит).`,
            `Zero of the numerator: $x=${a}$${strict ? '' : ' (included)'}; zero of the denominator: $x=${b}$ (never included).`,
          ),
          T(
            `Kasr nuqtalar orasida manfiy: $x\\in${set(';')}$.`,
            `Дробь отрицательна между точками: $x\\in${set(';')}$.`,
            `The fraction is negative between the points: $x\\in${set(',')}$.`,
          ),
          T(
            `Butun yechimlar $${iLo}$ dan $${iHi}$ gacha: $${iHi}-${pN(iLo)}+1=${cnt}$ ta.`,
            `Целые решения от $${iLo}$ до $${iHi}$: $${iHi}-${pN(iLo)}+1=${cnt}$.`,
            `Integer solutions run from $${iLo}$ to $${iHi}$: $${iHi}-${pN(iLo)}+1=${cnt}$.`,
          ),
        ],
        [
          T(
            `Surat $${poly([1, 'x'], [-a, ''])}$ va maxraj $${poly([1, 'x'], [-b, ''])}$ ning nollarini toping.`,
            `Найдите нули числителя $${poly([1, 'x'], [-a, ''])}$ и знаменателя $${poly([1, 'x'], [-b, ''])}$.`,
            `Find the zeros of the numerator $${poly([1, 'x'], [-a, ''])}$ and the denominator $${poly([1, 'x'], [-b, ''])}$.`,
          ),
          T(
            `Maxrajning noli javobga hech qachon kirmaydi${strict ? '' : ', suratning noli esa kiradi (belgi $\\le$)'}.`,
            `Нуль знаменателя никогда не входит в ответ${strict ? '' : ', а нуль числителя входит (знак $\\le$)'}.`,
            `A zero of the denominator is never part of the answer${strict ? '' : ', while the zero of the numerator is (the sign is $\\le$)'}.`,
          ),
          T(
            `Kasr $${lo}$ va $${hi}$ orasida manfiy — bu oraliqdagi butun sonlarni sanang.`,
            `Дробь отрицательна между $${lo}$ и $${hi}$ — посчитайте целые числа в этом промежутке.`,
            `The fraction is negative between $${lo}$ and $${hi}$ — count the integers there.`,
          ),
        ],
        `Abs(solve(x-${pN(a)},x)[0]-solve(x-${pN(b)},x)[0])${strict ? '-1' : ''}`,
      );
    },
    medium: (r) => {
      const r1 = r.int(-9, 0);
      const r2 = r1 + r.int(1, 4);
      const r3 = r2 + r.int(1, 5);
      const kind = r.int(0, 2);
      const e =
        kind === 0
          ? `\\frac{${fac('x', r1)}${fac('x', r3)}}{${sq('x', r2)}} \\le 0`
          : `${fac('x', r1)}${sq('x', r2)}${fac('x', r3)} ${kind === 1 ? '\\le' : '<'} 0`;
      const cnt = kind === 0 ? r3 - r1 : kind === 1 ? r3 - r1 + 1 : r3 - r1 - 2;
      const set = (sep: string) =>
        kind === 0
          ? `[${r1}${sep} ${r2})\\cup(${r2}${sep} ${r3}]`
          : kind === 1
            ? `[${r1}${sep} ${r3}]`
            : `(${r1}${sep} ${r2})\\cup(${r2}${sep} ${r3})`;
      return num(
        T(
          `$${e}$ tengsizlikning nechta butun yechimi bor?`,
          `Сколько целых решений имеет неравенство $${e}$?`,
          `How many integer solutions does $${e}$ have?`,
        ),
        cnt,
        [
          T(
            `Nuqtalar: $${r1},\\ ${r2},\\ ${r3}$. $x=${r2}$ — juft karrali nuqta: undan o'tganda ishora almashmaydi.`,
            `Точки: $${r1},\\ ${r2},\\ ${r3}$. $x=${r2}$ — точка чётной кратности: знак через неё не меняется.`,
            `Points: $${r1},\\ ${r2},\\ ${r3}$. $x=${r2}$ has even multiplicity: the sign does not change there.`,
          ),
          T(
            `Ishoralar: $(${r3}; +\\infty)$ da $+$, $(${r1}; ${r3})$ da $-$ ($x=${r2}$ dan tashqari), $(-\\infty; ${r1})$ da $+$. Yechim: $${set(';')}$.`,
            `Знаки: на $(${r3}; +\\infty)$ $+$, на $(${r1}; ${r3})$ $-$ (кроме $x=${r2}$), на $(-\\infty; ${r1})$ $+$. Решение: $${set(';')}$.`,
            `Signs: $+$ on $(${r3}, +\\infty)$, $-$ on $(${r1}, ${r3})$ (except $x=${r2}$), $+$ on $(-\\infty, ${r1})$. Solution: $${set(',')}$.`,
          ),
          kind === 0
            ? T(
                `$[${r1}; ${r3}]$ dagi $${r3 - r1 + 1}$ ta butun sondan $${r2}$ chiqariladi (maxraj nolga aylanadi): $${cnt}$.`,
                `Из $${r3 - r1 + 1}$ целых чисел отрезка $[${r1}; ${r3}]$ исключаем $${r2}$ (знаменатель равен нулю): $${cnt}$.`,
                `Of the $${r3 - r1 + 1}$ integers in $[${r1}, ${r3}]$ we drop $${r2}$ (the denominator vanishes): $${cnt}$.`,
              )
            : kind === 1
              ? T(
                  `$[${r1}; ${r3}]$ dagi barcha butun sonlar: $${r3}-${pN(r1)}+1=${cnt}$.`,
                  `Все целые числа отрезка $[${r1}; ${r3}]$: $${r3}-${pN(r1)}+1=${cnt}$.`,
                  `All integers in $[${r1}, ${r3}]$: $${r3}-${pN(r1)}+1=${cnt}$.`,
                )
              : T(
                  `$(${r1}; ${r3})$ dagi $${r3 - r1 - 1}$ ta butun sondan $${r2}$ chiqariladi (ifoda $0$ ga teng, tengsizlik qat'iy): $${cnt}$.`,
                  `Из $${r3 - r1 - 1}$ целых чисел интервала $(${r1}; ${r3})$ исключаем $${r2}$ (там выражение равно $0$, а неравенство строгое): $${cnt}$.`,
                  `Of the $${r3 - r1 - 1}$ integers in $(${r1}, ${r3})$ we drop $${r2}$ (the expression is $0$ there and the inequality is strict): $${cnt}$.`,
                ),
        ],
        [
          T(
            'Barcha ko‘paytuvchilarning nollarini son o‘qida belgilang.',
            'Отметьте нули всех множителей на числовой прямой.',
            'Mark the zeros of all factors on a number line.',
          ),
          T(
            "Kvadrat ko'paytuvchi doim nomanfiy — u ishorani o'zgartirmaydi.",
            'Квадрат всегда неотрицателен — он не меняет знак.',
            'A squared factor is never negative — it does not change the sign.',
          ),
          T(
            `$x=${r2}$ nuqta javobga kiradimi — alohida tekshiring.`,
            `Отдельно проверьте, входит ли точка $x=${r2}$.`,
            `Check separately whether $x=${r2}$ belongs to the answer.`,
          ),
        ],
        `(lambda t: Max(*t)-Min(*t)${kind === 0 ? '' : kind === 1 ? '+1' : '-2'})(solve((x-${pN(r1)})*(x-${pN(r3)}),x))`,
      );
    },
    hard: (r) => {
      const [a, b, c] = r.shuffle([-8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8]) as [
        number,
        number,
        number,
      ];
      const ge = r.int(0, 1) === 0;
      const s = a + b;
      const pr = a * b;
      const nume = poly([1, 'x^2'], [-s, 'x'], [pr, '']);
      const e = `\\frac{${nume}}{${poly([1, 'x'], [-c, ''])}} ${ge ? '\\ge' : '\\le'} 0`;
      const list: number[] = [];
      let cnt = 0;
      for (let v = -10; v <= 10; v++) {
        if (v === c) continue;
        list.push(v);
        const val = ((v - a) * (v - b)) / (v - c);
        if (ge ? val >= 0 : val <= 0) cnt++;
      }
      const [p0, p1, p2] = [a, b, c].sort((u, w) => u - w) as [number, number, number];
      const cl = (p: number) => p !== c;
      const L = (p: number) => (cl(p) ? '[' : '(');
      const R = (p: number) => (cl(p) ? ']' : ')');
      const set = (sep: string) =>
        ge
          ? `${L(p0)}${p0}${sep} ${p1}${R(p1)}\\cup${L(p2)}${p2}${sep} +\\infty)`
          : `(-\\infty${sep} ${p0}${R(p0)}\\cup${L(p1)}${p1}${sep} ${p2}${R(p2)}`;
      return num(
        T(
          `$${e}$ tengsizlikning $[-10; 10]$ kesmadagi butun yechimlari sonini toping.`,
          `Найдите количество целых решений неравенства $${e}$, принадлежащих отрезку $[-10; 10]$.`,
          `Find the number of integer solutions of $${e}$ in the segment $[-10, 10]$.`,
        ),
        cnt,
        [
          T(
            `Surat: $${nume}=${fac('x', a)}${fac('x', b)}$ (Viet: yig'indi $${s}$, ko'paytma $${pr}$).`,
            `Числитель: $${nume}=${fac('x', a)}${fac('x', b)}$ (Виет: сумма $${s}$, произведение $${pr}$).`,
            `Numerator: $${nume}=${fac('x', a)}${fac('x', b)}$ (Vieta: sum $${s}$, product $${pr}$).`,
          ),
          T(
            `Nuqtalar $${p0},\\ ${p1},\\ ${p2}$ ($x=${c}$ bo'sh). Ishoralar o'ngdan: $+,\\ -,\\ +,\\ -$. Yechim: $${set(';')}$.`,
            `Точки $${p0},\\ ${p1},\\ ${p2}$ ($x=${c}$ выколота). Знаки справа налево: $+,\\ -,\\ +,\\ -$. Решение: $${set(';')}$.`,
            `Points $${p0},\\ ${p1},\\ ${p2}$ ($x=${c}$ open). Signs from the right: $+,\\ -,\\ +,\\ -$. Solution: $${set(',')}$.`,
          ),
          T(
            `$[-10; 10]$ dagi butun sonlarni sanaymiz: $${cnt}$ ta.`,
            `Считаем целые числа из $[-10; 10]$: $${cnt}$.`,
            `Counting the integers in $[-10, 10]$: $${cnt}$.`,
          ),
        ],
        [
          T(
            "Suratni ko'paytuvchilarga ajrating.",
            'Разложите числитель на множители.',
            'Factor the numerator.',
          ),
          T(
            `Uchta nuqtani belgilang; $x=${c}$ maxrajni nolga aylantiradi.`,
            `Отметьте три точки; $x=${c}$ обращает знаменатель в нуль.`,
            `Mark the three points; $x=${c}$ makes the denominator zero.`,
          ),
          T(
            'Javobdagi intervallarni $[-10; 10]$ bilan kesishtirib, butun sonlarni sanang.',
            'Пересеките ответ с $[-10; 10]$ и посчитайте целые числа.',
            'Intersect the answer with $[-10, 10]$ and count the integers.',
          ),
        ],
        `[((v**2-${pN(s)}*v${sN(pr)})/(v-${pN(c)}) ${ge ? '>=' : '<='} 0) for v in [${list.join(',')}]].count(True)`,
      );
    },
  },
};

/* =====================================================================
 * The equation of a line
 * ===================================================================== */
const lineEquation: SkillDef = {
  id: 'g9-line-equation',
  title: T("To'g'ri chiziq tenglamasi", 'Уравнение прямой', 'The equation of a line'),
  theory: T(
    `To'g'ri chiziq tenglamasi: $y=kx+b$ ($k$ — burchak koeffitsiyenti, $b$ — $Oy$ o'qi bilan kesishish ordinatasi) yoki umumiy ko'rinishda $ax+by+c=0$. $A(x_1;y_1)$ va $B(x_2;y_2)$ nuqtalardan o'tuvchi to'g'ri chiziq uchun $k=\\frac{y_2-y_1}{x_2-x_1}$, so'ng $b=y_1-kx_1$. Parallel to'g'ri chiziqlarda $k_1=k_2$, perpendikulyarlarda $k_1k_2=-1$. $M(x_0;y_0)$ nuqtadan $ax+by+c=0$ to'g'ri chiziqqacha masofa: $d=\\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$. Misol: $A(1;2)$, $B(3;8)$: $k=\\frac{8-2}{3-1}=3$, $b=2-3\\cdot1=-1$, ya'ni $y=3x-1$. Tipik xatolar: suratda $y_2-y_1$, maxrajda esa $x_1-x_2$ olish (ishora buziladi); perpendikulyarda $-\\frac{1}{k}$ o'rniga $\\frac{1}{k}$ olish; vertikal to'g'ri chiziq $x=\\text{const}$ ning $k$ si yo'qligini unutish.`,
    `Уравнение прямой: $y=kx+b$ ($k$ — угловой коэффициент, $b$ — ордината точки пересечения с осью $Oy$) или в общем виде $ax+by+c=0$. Для прямой через $A(x_1;y_1)$ и $B(x_2;y_2)$: $k=\\frac{y_2-y_1}{x_2-x_1}$, затем $b=y_1-kx_1$. Параллельные прямые: $k_1=k_2$, перпендикулярные: $k_1k_2=-1$. Расстояние от точки $M(x_0;y_0)$ до прямой $ax+by+c=0$: $d=\\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$. Пример: $A(1;2)$, $B(3;8)$: $k=\\frac{8-2}{3-1}=3$, $b=2-3\\cdot1=-1$, т.е. $y=3x-1$. Типичные ошибки: в числителе $y_2-y_1$, а в знаменателе $x_1-x_2$ (теряется знак); для перпендикуляра взять $\\frac{1}{k}$ вместо $-\\frac{1}{k}$; забыть, что вертикальная прямая $x=\\text{const}$ не имеет углового коэффициента.`,
    `A line can be written as $y=kx+b$ ($k$ is the slope, $b$ the $y$-intercept) or in general form $ax+by+c=0$. For the line through $A(x_1,y_1)$ and $B(x_2,y_2)$: $k=\\frac{y_2-y_1}{x_2-x_1}$, then $b=y_1-kx_1$. Parallel lines have $k_1=k_2$; perpendicular lines have $k_1k_2=-1$. The distance from $M(x_0,y_0)$ to $ax+by+c=0$ is $d=\\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$. Example: $A(1,2)$, $B(3,8)$: $k=\\frac{8-2}{3-1}=3$, $b=2-3\\cdot1=-1$, so $y=3x-1$. Typical mistakes: using $y_2-y_1$ on top but $x_1-x_2$ below (wrong sign); taking $\\frac{1}{k}$ instead of $-\\frac{1}{k}$ for a perpendicular; forgetting that a vertical line $x=\\text{const}$ has no slope.`,
  ),
  templates: {
    easy: (r) => {
      const k = r.nz(-4, 4);
      const b = r.int(-7, 7);
      const x1 = r.int(-5, 4);
      const x2 = x1 + r.int(1, 4);
      const y1 = k * x1 + b;
      const y2 = k * x2 + b;
      const askK = r.int(0, 1) === 0;
      const A = ptL('A', x1, y1);
      const B = ptL('B', x2, y2);
      const kS = `Rational(${pN(y2)}-${pN(y1)},${pN(x2)}-${pN(x1)})`;
      return num(
        T(
          `To'g'ri chiziq $${A.uz}$ va $${B.uz}$ nuqtalardan o'tadi, uning tenglamasi $y=kx+b$. $${askK ? 'k' : 'b'}$ ni toping.`,
          `Прямая проходит через точки $${A.ru}$ и $${B.ru}$, её уравнение $y=kx+b$. Найдите $${askK ? 'k' : 'b'}$.`,
          `A line passes through $${A.en}$ and $${B.en}$; its equation is $y=kx+b$. Find $${askK ? 'k' : 'b'}$.`,
        ),
        askK ? k : b,
        [
          S(
            `$k=\\frac{y_2-y_1}{x_2-x_1}=\\frac{${y2}-${pN(y1)}}{${x2}-${pN(x1)}}=\\frac{${y2 - y1}}{${x2 - x1}}=${k}$`,
          ),
          S(`$b=y_1-kx_1=${y1}-${pN(k)}\\cdot ${pN(x1)}=${b}$`),
          T(
            `Tenglama: $y=${poly([k, 'x'], [b, ''])}$.`,
            `Уравнение: $y=${poly([k, 'x'], [b, ''])}$.`,
            `Equation: $y=${poly([k, 'x'], [b, ''])}$.`,
          ),
        ],
        [
          T(
            'Burchak koeffitsiyenti — ordinatalar ayirmasining abssissalar ayirmasiga nisbati.',
            'Угловой коэффициент — отношение разности ординат к разности абсцисс.',
            'The slope is the change in $y$ divided by the change in $x$.',
          ),
          S(`$k=\\frac{${y2}-${pN(y1)}}{${x2}-${pN(x1)}}$`),
          T(
            `$b$ ni topish uchun $A$ nuqtani $y=kx+b$ ga qo'ying.`,
            'Чтобы найти $b$, подставьте точку $A$ в $y=kx+b$.',
            'To find $b$, substitute point $A$ into $y=kx+b$.',
          ),
        ],
        askK ? kS : `${pN(y1)}-${kS}*${pN(x1)}`,
      );
    },
    medium: (r) => {
      const k = r.pick([1, -1, 2, -2, 3, -3, 4, -4]);
      const m = r.int(-6, 6);
      const x0 = r.nz(-6, 6);
      let y0 = r.int(-6, 6);
      const perp = r.int(0, 1) === 1;
      if (!perp && y0 === k * x0 + m) y0++;
      const kTex = perp ? frac(-1, k) : String(k);
      const kP = (perp ? -k : k) < 0 ? `\\left(${kTex}\\right)` : kTex;
      const bN = perp ? y0 * k + x0 : y0 - k * x0;
      const bD = perp ? k : 1;
      const line = `y=${poly([k, 'x'], [m, ''])}`;
      const M = ptL('M', x0, y0);
      const rel = perp
        ? T('perpendikulyar', 'перпендикулярна', 'perpendicular')
        : T('parallel', 'параллельна', 'parallel');
      return num(
        T(
          `$l$ to'g'ri chiziq $${M.uz}$ nuqtadan o'tadi va $${line}$ ga ${rel.uz}. $l$ ning tenglamasi $y=kx+b$ bo'lsa, $b$ ni toping.`,
          `Прямая $l$ проходит через $${M.ru}$ и ${rel.ru} прямой $${line}$. Её уравнение $y=kx+b$. Найдите $b$.`,
          `Line $l$ passes through $${M.en}$ and is ${rel.en} to $${line}$. If $l$ is $y=kx+b$, find $b$.`,
        ),
        bN / bD,
        [
          perp
            ? T(
                `Perpendikulyarlik: $k\\cdot${k < 0 ? `${pN(k)}` : k}=-1$, $k=${kTex}$.`,
                `Перпендикулярность: $k\\cdot${k < 0 ? `${pN(k)}` : k}=-1$, $k=${kTex}$.`,
                `Perpendicular: $k\\cdot${k < 0 ? `${pN(k)}` : k}=-1$, so $k=${kTex}$.`,
              )
            : T(
                `Parallel to'g'ri chiziqlarda burchak koeffitsiyentlari teng: $k=${k}$.`,
                `У параллельных прямых угловые коэффициенты равны: $k=${k}$.`,
                `Parallel lines have equal slopes: $k=${k}$.`,
              ),
          S(
            `$${y0}=${kP}\\cdot ${pN(x0)}+b \\Rightarrow b=${y0}-${kP}\\cdot ${pN(x0)}=${frac(bN, bD)}$`,
          ),
        ],
        [
          perp
            ? T(
                'Perpendikulyar chiziqlar uchun $k_1k_2=-1$.',
                'Для перпендикулярных прямых $k_1k_2=-1$.',
                'For perpendicular lines $k_1k_2=-1$.',
              )
            : T(
                'Parallel chiziqlarning qiyaligi bir xil.',
                'У параллельных прямых одинаковый наклон.',
                'Parallel lines have the same slope.',
              ),
          S(`$k=${kTex}$`),
          T(
            `$M$ nuqta koordinatalarini $y=kx+b$ ga qo'ying.`,
            'Подставьте координаты $M$ в $y=kx+b$.',
            'Substitute the coordinates of $M$ into $y=kx+b$.',
          ),
        ],
        `${pN(y0)}-(${perp ? `Rational(-1,${k})` : k})*${pN(x0)}`,
        fracPlain(bN, bD),
      );
    },
    hard: (r) => {
      const variant = r.int(0, 1);
      if (variant === 0) {
        const [p, q, h] = r.pick(TRI);
        const a = p * (r.int(0, 1) ? 1 : -1);
        const b = q * (r.int(0, 1) ? 1 : -1);
        const x0 = r.int(-6, 6);
        const y0 = r.int(-6, 6);
        let c = r.int(-20, 20);
        if (a * x0 + b * y0 + c === 0) c++;
        const val = a * x0 + b * y0 + c;
        const line = `${poly([a, 'x'], [b, 'y'], [c, ''])}=0`;
        const M = ptL('M', x0, y0);
        return num(
          T(
            `$${M.uz}$ nuqtadan $${line}$ to'g'ri chiziqqacha masofani toping.`,
            `Найдите расстояние от точки $${M.ru}$ до прямой $${line}$.`,
            `Find the distance from $${M.en}$ to the line $${line}$.`,
          ),
          Math.abs(val) / h,
          [
            S(`$d=\\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$`),
            S(
              `$|${a}\\cdot ${pN(x0)}${sg(b)}\\cdot ${pN(y0)}${sg(c)}|=|${val}|=${Math.abs(val)},\\ \\sqrt{${a * a}+${b * b}}=${h}$`,
            ),
            S(`$d=${frac(Math.abs(val), h)}$`),
          ],
          [
            T(
              "Nuqtadan to'g'ri chiziqqacha masofa formulasini eslang.",
              'Вспомните формулу расстояния от точки до прямой.',
              'Recall the point-to-line distance formula.',
            ),
            S(`$\\sqrt{a^2+b^2}=\\sqrt{${a * a}+${b * b}}$`),
            T(
              "Modul ostidagi ifodaga nuqta koordinatalarini qo'ying.",
              'Подставьте координаты точки в выражение под модулем.',
              'Substitute the point into the expression inside the absolute value.',
            ),
          ],
          `Abs(${pN(a)}*${pN(x0)}${sN(b)}*${pN(y0)}${sN(c)})/sqrt(${pN(a)}**2+${pN(b)}**2)`,
          fracPlain(Math.abs(val), h),
        );
      }
      const a = r.nz(-6, 6);
      const b = r.nz(-6, 6);
      const c = r.nz(-12, 12);
      const line = `${poly([a, 'x'], [b, 'y'], [c, ''])}=0`;
      return num(
        T(
          `$${line}$ to'g'ri chiziq va koordinata o'qlari bilan chegaralangan uchburchak yuzini toping.`,
          `Найдите площадь треугольника, ограниченного прямой $${line}$ и осями координат.`,
          `Find the area of the triangle bounded by the line $${line}$ and the coordinate axes.`,
        ),
        (c * c) / (2 * Math.abs(a * b)),
        [
          T(
            `$y=0$ da $x=${frac(-c, a)}$; $x=0$ da $y=${frac(-c, b)}$.`,
            `При $y=0$: $x=${frac(-c, a)}$; при $x=0$: $y=${frac(-c, b)}$.`,
            `At $y=0$: $x=${frac(-c, a)}$; at $x=0$: $y=${frac(-c, b)}$.`,
          ),
          T(
            `Uchburchak to'g'ri burchakli, katetlari $${frac(Math.abs(c), Math.abs(a))}$ va $${frac(Math.abs(c), Math.abs(b))}$: $S=\\frac12\\cdot${frac(Math.abs(c), Math.abs(a))}\\cdot${frac(Math.abs(c), Math.abs(b))}=${frac(c * c, 2 * Math.abs(a * b))}$.`,
            `Треугольник прямоугольный, катеты $${frac(Math.abs(c), Math.abs(a))}$ и $${frac(Math.abs(c), Math.abs(b))}$: $S=\\frac12\\cdot${frac(Math.abs(c), Math.abs(a))}\\cdot${frac(Math.abs(c), Math.abs(b))}=${frac(c * c, 2 * Math.abs(a * b))}$.`,
            `It is a right triangle with legs $${frac(Math.abs(c), Math.abs(a))}$ and $${frac(Math.abs(c), Math.abs(b))}$: $S=\\frac12\\cdot${frac(Math.abs(c), Math.abs(a))}\\cdot${frac(Math.abs(c), Math.abs(b))}=${frac(c * c, 2 * Math.abs(a * b))}$.`,
          ),
        ],
        [
          T(
            "To'g'ri chiziqning o'qlar bilan kesishish nuqtalarini toping.",
            'Найдите точки пересечения прямой с осями.',
            'Find where the line meets the axes.',
          ),
          T(
            "Katetlar — kesishish nuqtalarigacha bo'lgan masofalar (modul bilan).",
            'Катеты — расстояния до точек пересечения (по модулю).',
            'The legs are the distances to these points (absolute values).',
          ),
          S('$S=\\frac12|x_0|\\cdot|y_0|$'),
        ],
        `Abs(solve(${pN(a)}*x${sN(c)},x)[0]*solve(${pN(b)}*y${sN(c)},y)[0])/2`,
        fracPlain(c * c, 2 * Math.abs(a * b)),
      );
    },
  },
};

/* =====================================================================
 * The equation of a circle
 * ===================================================================== */
const circleEquation: SkillDef = {
  id: 'g9-circle-equation',
  title: T('Aylana tenglamasi', 'Уравнение окружности', 'The equation of a circle'),
  theory: T(
    `Markazi $(a;b)$ nuqtada, radiusi $R$ bo'lgan aylana tenglamasi: $(x-a)^2+(y-b)^2=R^2$. U aylananing barcha nuqtalari markazdan $R$ masofada ekanini ifodalaydi (Pifagor teoremasi). Qavslar ochilgan ko'rinish $x^2+y^2+Dx+Ey+F=0$ dan to'la kvadrat ajratiladi: markaz $\\left(-\\frac D2;-\\frac E2\\right)$, $R^2=\\frac{D^2}{4}+\\frac{E^2}{4}-F$ (bu son musbat bo'lishi shart). Misol: $x^2+y^2-4x+6y-12=0 \\Rightarrow (x-2)^2+(y+3)^2=4+9+12=25$, markaz $(2;-3)$, $R=5$. Nuqta aylana ichida, ustida yoki tashqarisida — markazgacha masofani $R$ bilan solishtiriladi. Tipik xatolar: markaz ishorasini adashtirish ($(x+3)^2$ da $a=-3$); $R^2$ ni $R$ deb yozish; to'la kvadrat ajratganda qo'shilgan sonlarni o'ng tomonga qo'shmaslik.`,
    `Окружность с центром $(a;b)$ и радиусом $R$: $(x-a)^2+(y-b)^2=R^2$. Уравнение выражает, что все точки окружности удалены от центра на $R$ (теорема Пифагора). Из развёрнутого вида $x^2+y^2+Dx+Ey+F=0$ выделяют полные квадраты: центр $\\left(-\\frac D2;-\\frac E2\\right)$, $R^2=\\frac{D^2}{4}+\\frac{E^2}{4}-F$ (это число должно быть положительным). Пример: $x^2+y^2-4x+6y-12=0 \\Rightarrow (x-2)^2+(y+3)^2=4+9+12=25$, центр $(2;-3)$, $R=5$. Положение точки (внутри, на окружности, вне) определяют, сравнивая расстояние до центра с $R$. Типичные ошибки: путать знак координат центра (в $(x+3)^2$ $a=-3$); писать $R^2$ вместо $R$; при выделении квадрата не прибавить те же числа к правой части.`,
    `The circle with centre $(a,b)$ and radius $R$ is $(x-a)^2+(y-b)^2=R^2$: every point is at distance $R$ from the centre (Pythagoras). From the expanded form $x^2+y^2+Dx+Ey+F=0$ complete the squares: centre $\\left(-\\frac D2,-\\frac E2\\right)$, $R^2=\\frac{D^2}{4}+\\frac{E^2}{4}-F$ (this must be positive). Example: $x^2+y^2-4x+6y-12=0 \\Rightarrow (x-2)^2+(y+3)^2=4+9+12=25$, centre $(2,-3)$, $R=5$. To decide whether a point is inside, on or outside, compare its distance to the centre with $R$. Typical mistakes: wrong sign of the centre (in $(x+3)^2$, $a=-3$); writing $R^2$ instead of $R$; not adding the same numbers to the right side when completing squares.`,
  ),
  templates: {
    easy: (r) => {
      const a = r.int(-7, 7);
      const b = r.int(-7, 7);
      const R = r.int(2, 9);
      const ask = r.int(0, 2);
      const eq = `${sq('x', a)}+${sq('y', b)}=${R * R}`;
      const what = [
        T('radiusini', 'радиус', 'radius'),
        T('markazi abssissasini', 'абсциссу центра', 'x-coordinate of the centre'),
        T('markazi ordinatasini', 'ординату центра', 'y-coordinate of the centre'),
      ][ask] as Localized;
      const ans = [R, a, b][ask] as number;
      const C = ptL('', a, b);
      return num(
        T(
          `$${eq}$ aylananing ${what.uz} toping.`,
          `Найдите ${what.ru} окружности $${eq}$.`,
          `Find the ${what.en} of the circle $${eq}$.`,
        ),
        ans,
        [
          T(
            `$(x-a)^2+(y-b)^2=R^2$ bilan solishtiramiz: markaz $${C.uz}$, $R^2=${R * R}$.`,
            `Сравниваем с $(x-a)^2+(y-b)^2=R^2$: центр $${C.ru}$, $R^2=${R * R}$.`,
            `Compare with $(x-a)^2+(y-b)^2=R^2$: centre $${C.en}$, $R^2=${R * R}$.`,
          ),
          ask === 0
            ? S(`$R=\\sqrt{${R * R}}=${R}$`)
            : T(
                `Ishoraga e'tibor bering: ${ask === 1 ? `$${sq('x', a)}$ da $a=${a}$` : `$${sq('y', b)}$ da $b=${b}$`}.`,
                `Следите за знаком: ${ask === 1 ? `в $${sq('x', a)}$ $a=${a}$` : `в $${sq('y', b)}$ $b=${b}$`}.`,
                `Mind the sign: ${ask === 1 ? `in $${sq('x', a)}$, $a=${a}$` : `in $${sq('y', b)}$, $b=${b}$`}.`,
              ),
        ],
        ask === 0
          ? [
              T(
                `$${eq}$ ni $(x-a)^2+(y-b)^2=R^2$ bilan solishtiring: o'ng tomondagi son nima?`,
                `Сравните $${eq}$ с $(x-a)^2+(y-b)^2=R^2$: что стоит в правой части?`,
                `Compare $${eq}$ with $(x-a)^2+(y-b)^2=R^2$: what is on the right side?`,
              ),
              T(
                `O'ng tomonda $R^2=${R * R}$ turadi, $R$ emas.`,
                `Справа стоит $R^2=${R * R}$, а не $R$.`,
                `The right side is $R^2=${R * R}$, not $R$.`,
              ),
              T(
                `Radius musbat: $${R * R}$ dan kvadrat ildiz chiqaring.`,
                `Радиус положителен: извлеките корень из $${R * R}$.`,
                `The radius is positive: take the square root of $${R * R}$.`,
              ),
            ]
          : [
              T(
                `$${eq}$ ni $(x-a)^2+(y-b)^2=R^2$ bilan solishtiring: markaz — $(a; b)$.`,
                `Сравните $${eq}$ с $(x-a)^2+(y-b)^2=R^2$: центр — $(a; b)$.`,
                `Compare $${eq}$ with $(x-a)^2+(y-b)^2=R^2$: the centre is $(a, b)$.`,
              ),
              T(
                `$${ask === 1 ? sq('x', a) : sq('y', b)}$ qavsni $(${ask === 1 ? 'x' : 'y'}-\\ldots)^2$ ko'rinishida yozing.`,
                `Запишите $${ask === 1 ? sq('x', a) : sq('y', b)}$ в виде $(${ask === 1 ? 'x' : 'y'}-\\ldots)^2$.`,
                `Write $${ask === 1 ? sq('x', a) : sq('y', b)}$ in the form $(${ask === 1 ? 'x' : 'y'}-\\ldots)^2$.`,
              ),
              T(
                'Markaz koordinatasi qavsdagi sonning qarama-qarshi ishorasi bilan olinadi.',
                'Координата центра берётся с противоположным знаком к числу в скобке.',
                'The centre coordinate has the opposite sign of the number in the bracket.',
              ),
            ],
        ask === 0
          ? `sqrt(${R * R})`
          : ask === 1
            ? `solve(((x-${pN(a)})**2).diff(x),x)[0]`
            : `solve(((y-${pN(b)})**2).diff(y),y)[0]`,
      );
    },
    medium: (r) => {
      const a = r.nz(-6, 6);
      const b = r.int(-6, 6);
      const R = r.int(1, 9);
      const Dc = -2 * a;
      const Ec = -2 * b;
      const F = a * a + b * b - R * R;
      const askR = r.int(0, 1) === 0;
      const eq = `${poly([1, 'x^2'], [1, 'y^2'], [Dc, 'x'], [Ec, 'y'], [F, ''])}=0`;
      const C = ptL('', a, b);
      return num(
        T(
          `$${eq}$ aylananing ${askR ? 'radiusini' : "markazi koordinatalari yig'indisini"} toping.`,
          `Найдите ${askR ? 'радиус' : 'сумму координат центра'} окружности $${eq}$.`,
          `Find the ${askR ? 'radius' : 'sum of the coordinates of the centre'} of the circle $${eq}$.`,
        ),
        askR ? R : a + b,
        [
          T(
            `To'la kvadratlar ajratamiz: $${sq('x', a)}+${sq('y', b)}=${a * a + b * b}${sg(-F)}=${R * R}$.`,
            `Выделяем полные квадраты: $${sq('x', a)}+${sq('y', b)}=${a * a + b * b}${sg(-F)}=${R * R}$.`,
            `Complete the squares: $${sq('x', a)}+${sq('y', b)}=${a * a + b * b}${sg(-F)}=${R * R}$.`,
          ),
          T(
            `Markaz $${C.uz}$, $R=\\sqrt{${R * R}}=${R}$.`,
            `Центр $${C.ru}$, $R=\\sqrt{${R * R}}=${R}$.`,
            `Centre $${C.en}$, $R=\\sqrt{${R * R}}=${R}$.`,
          ),
          askR
            ? T(`Javob: $R=${R}$.`, `Ответ: $R=${R}$.`, `Answer: $R=${R}$.`)
            : S(`$${a}${sg(b)}=${a + b}$`),
        ],
        [
          T(
            `$x$ li va $y$ li hadlarni guruhlang.`,
            'Сгруппируйте слагаемые с $x$ и с $y$.',
            'Group the $x$-terms and the $y$-terms.',
          ),
          S(`$x^2${term(Dc, 'x')}=${sq('x', a)}-${a * a}$`),
          askR
            ? S(`$R^2=\\frac{D^2+E^2}{4}-F=\\frac{${pN(Dc)}^2+${pN(Ec)}^2}{4}-${pN(F)}$`)
            : T(
                `Markaz $\\left(-\\frac D2; -\\frac E2\\right)$, bu yerda $D=${Dc}$, $E=${Ec}$ — koordinatalarni qo'shing.`,
                `Центр $\\left(-\\frac D2; -\\frac E2\\right)$, здесь $D=${Dc}$, $E=${Ec}$ — сложите координаты.`,
                `Centre $\\left(-\\frac D2, -\\frac E2\\right)$ with $D=${Dc}$, $E=${Ec}$ — add the coordinates.`,
              ),
        ],
        askR
          ? `sqrt(Rational(${pN(Dc)}**2+${pN(Ec)}**2,4)-${pN(F)})`
          : `-Rational(${pN(Dc)}${sN(Ec)},2)`,
      );
    },
    hard: (r) => {
      const a = r.int(-5, 5);
      const b = r.int(-5, 5);
      const O = ptL('O', a, b);
      if (r.int(0, 1) === 0) {
        const [p0, q0, h] = r.pick(TRI.slice(0, 4));
        const p = p0 * (r.int(0, 1) ? 1 : -1);
        const q = q0 * (r.int(0, 1) ? 1 : -1);
        const R = r.int(1, 5);
        const s = r.int(0, 1) ? 1 : -1;
        const c = s * R * h - p * a - q * b;
        const val = p * a + q * b + c;
        const line = `${poly([p, 'x'], [q, 'y'], [c, ''])}=0`;
        return num(
          T(
            `Markazi $${O.uz}$ bo'lgan aylana $${line}$ to'g'ri chiziqqa urinadi. Aylana radiusini toping.`,
            `Окружность с центром $${O.ru}$ касается прямой $${line}$. Найдите радиус окружности.`,
            `A circle with centre $${O.en}$ is tangent to the line $${line}$. Find its radius.`,
          ),
          R,
          [
            T(
              "Urinma radiusga perpendikulyar, shuning uchun $R$ — markazdan to'g'ri chiziqqacha masofa.",
              'Касательная перпендикулярна радиусу, поэтому $R$ — расстояние от центра до прямой.',
              'A tangent is perpendicular to the radius, so $R$ is the distance from the centre to the line.',
            ),
            S(
              `$R=\\frac{|${p}\\cdot ${pN(a)}${sg(q)}\\cdot ${pN(b)}${sg(c)}|}{\\sqrt{${p * p}+${q * q}}}=\\frac{${Math.abs(val)}}{${h}}=${R}$`,
            ),
          ],
          [
            T(
              'Urinish nuqtasiga o‘tkazilgan radius urinmaga perpendikulyar.',
              'Радиус, проведённый в точку касания, перпендикулярен касательной.',
              'The radius to the point of tangency is perpendicular to the tangent.',
            ),
            T(
              "Nuqtadan to'g'ri chiziqqacha masofa formulasidan foydalaning.",
              'Используйте формулу расстояния от точки до прямой.',
              'Use the point-to-line distance formula.',
            ),
            S(`$\\sqrt{${p * p}+${q * q}}=${h}$`),
          ],
          `Abs(${pN(p)}*${pN(a)}${sN(q)}*${pN(b)}${sN(c)})/sqrt(${pN(p)}**2+${pN(q)}**2)`,
        );
      }
      const [w0, d0, R0] = r.pick(TRI);
      const k = r.int(1, 2);
      const [w, d, R] = [w0 * k, d0 * k, R0 * k];
      const yl = b + d * (r.int(0, 1) ? 1 : -1);
      const eq = `${sq('x', a)}+${sq('y', b)}=${R * R}`;
      return num(
        T(
          `$y=${yl}$ to'g'ri chiziq $${eq}$ aylanadan qanday uzunlikdagi vatar ajratadi?`,
          `Найдите длину хорды, которую прямая $y=${yl}$ высекает на окружности $${eq}$.`,
          `Find the length of the chord cut from the circle $${eq}$ by the line $y=${yl}$.`,
        ),
        2 * w,
        [
          T(
            `Markaz $${O.uz}$, $R=${R}$. Markazdan $y=${yl}$ gacha masofa $d=|${yl}-${pN(b)}|=${d}$.`,
            `Центр $${O.ru}$, $R=${R}$. Расстояние от центра до $y=${yl}$: $d=|${yl}-${pN(b)}|=${d}$.`,
            `Centre $${O.en}$, $R=${R}$. Distance from the centre to $y=${yl}$: $d=|${yl}-${pN(b)}|=${d}$.`,
          ),
          T(
            `Vatar yarmi: $\\sqrt{R^2-d^2}=\\sqrt{${R * R}-${d * d}}=${w}$, vatar $=2\\cdot${w}=${2 * w}$.`,
            `Половина хорды: $\\sqrt{R^2-d^2}=\\sqrt{${R * R}-${d * d}}=${w}$, хорда $=2\\cdot${w}=${2 * w}$.`,
            `Half the chord: $\\sqrt{R^2-d^2}=\\sqrt{${R * R}-${d * d}}=${w}$, so the chord is $2\\cdot${w}=${2 * w}$.`,
          ),
        ],
        [
          T(
            "Markazdan vatarga tushirilgan perpendikulyar vatarni teng ikkiga bo'ladi.",
            'Перпендикуляр из центра к хорде делит её пополам.',
            'The perpendicular from the centre to a chord bisects it.',
          ),
          T(
            `Markazdan $y=${yl}$ gacha masofa — ordinatalar ayirmasi moduli.`,
            `Расстояние от центра до $y=${yl}$ — модуль разности ординат.`,
            `The distance from the centre to $y=${yl}$ is the difference of $y$-coordinates.`,
          ),
          S('$\\frac{\\ell}{2}=\\sqrt{R^2-d^2}$'),
        ],
        `(lambda s: Max(*s)-Min(*s))(solve((x-${pN(a)})**2+(${yl}-${pN(b)})**2-${R * R},x))`,
      );
    },
  },
};

/* =====================================================================
 * Circumference, area of a disc and a sector
 * ===================================================================== */
const ANGLES = [30, 40, 45, 60, 72, 90, 120, 135, 150, 210, 240, 270, 300];
const kPi = T(
  "Javobni $k\\pi$ ko'rinishida yozing va $k$ ni kiriting.",
  'Запишите ответ в виде $k\\pi$ и введите $k$.',
  'Write the answer as $k\\pi$ and enter $k$.',
);

const circleMeasure: SkillDef = {
  id: 'g9-circle-measure',
  title: T(
    'Aylana uzunligi, doira va sektor yuzi',
    'Длина окружности, площадь круга и сектора',
    'Circumference, area of a disc and a sector',
  ),
  theory: T(
    `Radiusi $R$ bo'lgan aylana uzunligi $C=2\\pi R=\\pi d$, doira yuzi $S=\\pi R^2$. Markaziy burchagi $\\alpha^\\circ$ bo'lgan yoy uzunligi $\\ell=\\frac{\\pi R\\alpha}{180}$, sektor yuzi $S=\\frac{\\pi R^2\\alpha}{360}=\\frac{\\ell R}{2}$. Halqa (ikki konsentrik aylana orasidagi soha) yuzi $S=\\pi(R^2-r^2)$. Misol: $R=6$ sm, $\\alpha=120^\\circ$ bo'lsa, $\\ell=\\frac{\\pi\\cdot6\\cdot120}{180}=4\\pi$ sm, $S=\\frac{\\pi\\cdot36\\cdot120}{360}=12\\pi$ sm². Muntazam ko'pburchak uchun tashqi radius $R$, ichki radius $r$ va tomonning yarmi $\\frac a2$ to'g'ri burchakli uchburchak hosil qiladi: $R^2=r^2+\\frac{a^2}{4}$. Tipik xatolar: diametrni radius o'rniga qo'yish; sektor formulasida $360$ o'rniga $180$ olish (yoki aksincha); javobni $\\pi$ siz yozib, koeffitsiyentni noto'g'ri olish.`,
    `Длина окружности радиуса $R$: $C=2\\pi R=\\pi d$, площадь круга $S=\\pi R^2$. Длина дуги с центральным углом $\\alpha^\\circ$: $\\ell=\\frac{\\pi R\\alpha}{180}$, площадь сектора $S=\\frac{\\pi R^2\\alpha}{360}=\\frac{\\ell R}{2}$. Площадь кольца (между концентрическими окружностями) $S=\\pi(R^2-r^2)$. Пример: при $R=6$ см и $\\alpha=120^\\circ$: $\\ell=\\frac{\\pi\\cdot6\\cdot120}{180}=4\\pi$ см, $S=\\frac{\\pi\\cdot36\\cdot120}{360}=12\\pi$ см². У правильного многоугольника радиусы $R$, $r$ и половина стороны $\\frac a2$ образуют прямоугольный треугольник: $R^2=r^2+\\frac{a^2}{4}$. Типичные ошибки: подставлять диаметр вместо радиуса; путать $360$ и $180$ в формулах сектора и дуги; неверно выделять коэффициент при $\\pi$.`,
    `For a circle of radius $R$: circumference $C=2\\pi R=\\pi d$, disc area $S=\\pi R^2$. An arc with central angle $\\alpha^\\circ$ has length $\\ell=\\frac{\\pi R\\alpha}{180}$, and the sector has area $S=\\frac{\\pi R^2\\alpha}{360}=\\frac{\\ell R}{2}$. An annulus (between concentric circles) has area $S=\\pi(R^2-r^2)$. Example: $R=6$ cm, $\\alpha=120^\\circ$: $\\ell=\\frac{\\pi\\cdot6\\cdot120}{180}=4\\pi$ cm, $S=\\frac{\\pi\\cdot36\\cdot120}{360}=12\\pi$ cm². In a regular polygon the radii $R$, $r$ and half a side $\\frac a2$ form a right triangle: $R^2=r^2+\\frac{a^2}{4}$. Typical mistakes: using the diameter as the radius; mixing up $360$ and $180$ in the sector and arc formulas; misreading the coefficient of $\\pi$.`,
  ),
  templates: {
    easy: (r) => {
      const v = r.int(0, 3);
      const R = r.int(2, 15);
      if (v === 0)
        return num(
          T(
            `Radiusi ${R} sm bo'lgan doiraning yuzini toping (sm²). ${kPi.uz}`,
            `Найдите площадь круга радиуса ${R} см (в см²). ${kPi.ru}`,
            `Find the area of a disc of radius ${R} cm (in cm²). ${kPi.en}`,
          ),
          R * R,
          [S('$S=\\pi R^2$'), S(`$S=\\pi\\cdot${R}^2=${cv(R * R, '\\pi')}$`)],
          [
            T(
              'Doira yuzi formulasini eslang.',
              'Вспомните формулу площади круга.',
              'Recall the area formula.',
            ),
            S('$S=\\pi R^2$'),
            S(`$R^2=${R * R}$`),
          ],
          `pi*${R}**2/pi`,
        );
      if (v === 1)
        return num(
          T(
            `Radiusi ${R} sm bo'lgan aylana uzunligini toping (sm). ${kPi.uz}`,
            `Найдите длину окружности радиуса ${R} см (в см). ${kPi.ru}`,
            `Find the circumference of a circle of radius ${R} cm (in cm). ${kPi.en}`,
          ),
          2 * R,
          [S('$C=2\\pi R$'), S(`$C=2\\pi\\cdot${R}=${cv(2 * R, '\\pi')}$`)],
          [
            T(
              'Aylana uzunligi formulasini eslang.',
              'Вспомните формулу длины окружности.',
              'Recall the circumference formula.',
            ),
            S('$C=2\\pi R$'),
            S(`$2\\cdot${R}=${2 * R}$`),
          ],
          `2*pi*${R}/pi`,
        );
      if (v === 2) {
        const d = 2 * R;
        return num(
          T(
            `Diametri ${d} sm bo'lgan doiraning yuzini toping (sm²). ${kPi.uz}`,
            `Найдите площадь круга диаметра ${d} см (в см²). ${kPi.ru}`,
            `Find the area of a disc with diameter ${d} cm (in cm²). ${kPi.en}`,
          ),
          R * R,
          [
            T(
              `Radius $R=\\frac{${d}}{2}=${R}$.`,
              `Радиус $R=\\frac{${d}}{2}=${R}$.`,
              `Radius $R=\\frac{${d}}{2}=${R}$.`,
            ),
            S(`$S=\\pi R^2=${cv(R * R, '\\pi')}$`),
          ],
          [
            T(
              'Diametr — bu ikki radius.',
              'Диаметр — это два радиуса.',
              'A diameter is two radii.',
            ),
            S(`$R=${R}$`),
            S('$S=\\pi R^2$'),
          ],
          `pi*Rational(${d},2)**2/pi`,
        );
      }
      return num(
        T(
          `Aylana uzunligi $${cv(2 * R, '\\pi')}$ sm. Uning radiusini toping (sm).`,
          `Длина окружности равна $${cv(2 * R, '\\pi')}$ см. Найдите её радиус (в см).`,
          `A circle has circumference $${cv(2 * R, '\\pi')}$ cm. Find its radius (in cm).`,
        ),
        R,
        [S(`$2\\pi R=${cv(2 * R, '\\pi')}$`), S(`$R=\\frac{${cv(2 * R, '\\pi')}}{2\\pi}=${R}$`)],
        [
          T(
            'Aylana uzunligi formulasini yozing.',
            'Запишите формулу длины окружности.',
            'Write the circumference formula.',
          ),
          S(`$2\\pi R=${cv(2 * R, '\\pi')}$`),
          T(
            'Ikkala tomonni $2\\pi$ ga bo‘ling.',
            'Разделите обе части на $2\\pi$.',
            'Divide both sides by $2\\pi$.',
          ),
        ],
        `solve(2*pi*x-${2 * R}*pi,x)[0]`,
      );
    },
    medium: (r) => {
      const al = r.pick(ANGLES);
      const R = r.int(2, 12);
      const sector = r.int(0, 1) === 0;
      const n = sector ? al * R * R : al * R;
      const d = sector ? 360 : 180;
      return num(
        sector
          ? T(
              `Radiusi ${R} sm, markaziy burchagi $${al}${D}$ bo'lgan sektor yuzini toping (sm²). ${kPi.uz}`,
              `Найдите площадь сектора радиуса ${R} см с центральным углом $${al}${D}$ (в см²). ${kPi.ru}`,
              `Find the area of a sector of radius ${R} cm with central angle $${al}${D}$ (in cm²). ${kPi.en}`,
            )
          : T(
              `Radiusi ${R} sm aylananing $${al}${D}$ li yoyi uzunligini toping (sm). ${kPi.uz}`,
              `Найдите длину дуги окружности радиуса ${R} см с градусной мерой $${al}${D}$ (в см). ${kPi.ru}`,
              `Find the length of a $${al}${D}$ arc of a circle of radius ${R} cm (in cm). ${kPi.en}`,
            ),
        n / d,
        [
          S(sector ? '$S=\\frac{\\pi R^2\\alpha}{360}$' : '$\\ell=\\frac{\\pi R\\alpha}{180}$'),
          S(
            sector
              ? `$S=\\frac{\\pi\\cdot${R * R}\\cdot${al}}{360}=${cv(frac(n, d), '\\pi')}$`
              : `$\\ell=\\frac{\\pi\\cdot${R}\\cdot${al}}{180}=${cv(frac(n, d), '\\pi')}$`,
          ),
        ],
        [
          T(
            sector
              ? 'Sektor — doiraning $\\frac{\\alpha}{360}$ qismi.'
              : 'Yoy — aylananing $\\frac{\\alpha}{360}$ qismi.',
            sector
              ? 'Сектор — это $\\frac{\\alpha}{360}$ часть круга.'
              : 'Дуга — это $\\frac{\\alpha}{360}$ часть окружности.',
            sector
              ? 'A sector is the $\\frac{\\alpha}{360}$ part of the disc.'
              : 'An arc is the $\\frac{\\alpha}{360}$ part of the circle.',
          ),
          S(
            sector
              ? `$\\frac{${al}}{360}\\cdot\\pi\\cdot${R}^2$`
              : `$\\frac{${al}}{360}\\cdot2\\pi\\cdot${R}$`,
          ),
          T('Kasrni qisqartiring.', 'Сократите дробь.', 'Simplify the fraction.'),
        ],
        sector ? `Rational(${al},360)*${R}**2` : `Rational(${al},180)*${R}`,
        fracPlain(n, d),
      );
    },
    hard: (r) => {
      const v = r.int(0, 2);
      if (v === 0) {
        const n = r.pick([3, 4, 6]);
        const a = r.int(2, 12);
        const name = [
          T('muntazam uchburchakka', 'правильного треугольника', 'equilateral triangle'),
          T('kvadratga', 'квадрата', 'square'),
          T('muntazam oltiburchakka', 'правильного шестиугольника', 'regular hexagon'),
        ][n === 3 ? 0 : n === 4 ? 1 : 2] as Localized;
        return num(
          T(
            `Tomoni ${a} sm bo'lgan ${name.uz} tashqi va ichki aylanalar chizilgan. Ular orasidagi halqa yuzini toping (sm²). ${kPi.uz}`,
            `Около ${name.ru} со стороной ${a} см описана окружность, и в него вписана окружность. Найдите площадь кольца между ними (в см²). ${kPi.ru}`,
            `A ${name.en} with side ${a} cm has a circumscribed and an inscribed circle. Find the area of the ring between them (in cm²). ${kPi.en}`,
          ),
          (a * a) / 4,
          [
            T(
              `Markaz, tomon o'rtasi va uchi to'g'ri burchakli uchburchak hosil qiladi: $R^2=r^2+\\left(\\frac a2\\right)^2$.`,
              'Центр, середина стороны и вершина образуют прямоугольный треугольник: $R^2=r^2+\\left(\\frac a2\\right)^2$.',
              'The centre, the midpoint of a side and a vertex form a right triangle: $R^2=r^2+\\left(\\frac a2\\right)^2$.',
            ),
            S(
              `$S=\\pi(R^2-r^2)=\\pi\\cdot\\frac{a^2}{4}=\\frac{${a * a}}{4}\\pi=${cv(frac(a * a, 4), '\\pi')}$`,
            ),
          ],
          [
            S('$S_{\\text{halqa}}=\\pi(R^2-r^2)$'),
            T(
              '$R$ va $r$ ni alohida topish shart emas — faqat $R^2-r^2$ kerak.',
              'Не обязательно находить $R$ и $r$ по отдельности — нужна лишь разность $R^2-r^2$.',
              'You do not need $R$ and $r$ separately — only $R^2-r^2$.',
            ),
            T(
              "Tashqi radius, ichki radius (apofema) va tomon yarmini bitta uchburchakda ko'ring.",
              'Увидьте радиус, апофему и половину стороны в одном треугольнике.',
              'See the circumradius, the apothem and half a side in one right triangle.',
            ),
          ],
          `(${a}/(2*sin(pi/${n})))**2-(${a}/(2*tan(pi/${n})))**2`,
          fracPlain(a * a, 4),
        );
      }
      if (v === 1) {
        const [p, q] = r.pick(TRI);
        const k = r.int(1, 3);
        const A = p * k;
        const B = q * k;
        const C = Math.sqrt(A * A + B * B);
        const rr = (A + B - C) / 2;
        return num(
          T(
            `To'g'ri burchakli uchburchakning katetlari ${A} sm va ${B} sm. Unga ichki chizilgan doira yuzini toping (sm²). ${kPi.uz}`,
            `Катеты прямоугольного треугольника равны ${A} см и ${B} см. Найдите площадь вписанного круга (в см²). ${kPi.ru}`,
            `A right triangle has legs ${A} cm and ${B} cm. Find the area of its inscribed disc (in cm²). ${kPi.en}`,
          ),
          rr * rr,
          [
            T(
              `Gipotenuza $c=\\sqrt{${A}^2+${B}^2}=${C}$.`,
              `Гипотенуза $c=\\sqrt{${A}^2+${B}^2}=${C}$.`,
              `Hypotenuse $c=\\sqrt{${A}^2+${B}^2}=${C}$.`,
            ),
            S(`$r=\\frac{a+b-c}{2}=\\frac{${A}+${B}-${C}}{2}=${rr}$`),
            S(`$S=\\pi r^2=${cv(rr * rr, '\\pi')}$`),
          ],
          [
            T(
              `Avval gipotenuzani toping: $c=\\sqrt{${A}^2+${B}^2}$.`,
              `Сначала найдите гипотенузу: $c=\\sqrt{${A}^2+${B}^2}$.`,
              `Find the hypotenuse first: $c=\\sqrt{${A}^2+${B}^2}$.`,
            ),
            T(
              "To'g'ri burchakli uchburchakda $r=\\frac{a+b-c}{2}$.",
              'В прямоугольном треугольнике $r=\\frac{a+b-c}{2}$.',
              'In a right triangle $r=\\frac{a+b-c}{2}$.',
            ),
            S('$S=\\pi r^2$'),
          ],
          `(${pN(A)}${sN(B)}-sqrt(${A}**2+${B}**2))**2/4`,
        );
      }
      const al = r.pick(ANGLES);
      const R = r.int(2, 12);
      const lT = frac(al * R, 180);
      const sT = frac(al * R * R, 360);
      return num(
        T(
          `Sektor yoyining uzunligi $${cv(lT, '\\pi')}$ sm, sektor yuzi $${cv(sT, '\\pi')}$ sm². Doira radiusini toping (sm).`,
          `Длина дуги сектора равна $${cv(lT, '\\pi')}$ см, площадь сектора $${cv(sT, '\\pi')}$ см². Найдите радиус круга (в см).`,
          `A sector has arc length $${cv(lT, '\\pi')}$ cm and area $${cv(sT, '\\pi')}$ cm². Find the radius (in cm).`,
        ),
        R,
        [
          T(
            `$S=\\frac{\\pi R^2\\alpha}{360}=\\frac{R}{2}\\cdot\\frac{\\pi R\\alpha}{180}=\\frac{\\ell R}{2}$.`,
            `$S=\\frac{\\pi R^2\\alpha}{360}=\\frac{R}{2}\\cdot\\frac{\\pi R\\alpha}{180}=\\frac{\\ell R}{2}$.`,
            `$S=\\frac{\\pi R^2\\alpha}{360}=\\frac{R}{2}\\cdot\\frac{\\pi R\\alpha}{180}=\\frac{\\ell R}{2}$.`,
          ),
          S(`$R=\\frac{2S}{\\ell}=\\frac{2\\cdot${sT}\\pi}{${cv(lT, '\\pi')}}=${R}$`),
        ],
        [
          T(
            'Sektor yuzi va yoy uzunligi formulalarini solishtiring.',
            'Сравните формулы площади сектора и длины дуги.',
            'Compare the formulas for sector area and arc length.',
          ),
          S('$S=\\frac{\\ell R}{2}$'),
          T(
            'Burchakni topish shart emas: $R=\\frac{2S}{\\ell}$.',
            'Угол находить не нужно: $R=\\frac{2S}{\\ell}$.',
            'No need to find the angle: $R=\\frac{2S}{\\ell}$.',
          ),
        ],
        `2*Rational(${al * R * R},360)/Rational(${al * R},180)`,
      );
    },
  },
};

/* =====================================================================
 * Transformations: reflection, rotation, translation
 * ===================================================================== */
const transformations: SkillDef = {
  id: 'g9-transformations',
  title: T(
    "Harakatlar: simmetriya, burish, parallel ko'chirish",
    'Движения: симметрия, поворот, параллельный перенос',
    'Transformations: reflection, rotation, translation',
  ),
  theory: T(
    `Harakat — nuqtalar orasidagi masofani saqlovchi almashtirish; u kesmani teng kesmaga, burchakni teng burchakka o'tkazadi. Koordinatalarda: $Ox$ ga nisbatan simmetriya $(x;y)\\to(x;-y)$; $Oy$ ga nisbatan $(x;y)\\to(-x;y)$; koordinatalar boshiga nisbatan $(x;y)\\to(-x;-y)$; $y=x$ ga nisbatan $(x;y)\\to(y;x)$; $C(a;b)$ markazga nisbatan $(x;y)\\to(2a-x;2b-y)$; $\\vec p(m;n)$ vektorga parallel ko'chirish $(x;y)\\to(x+m;y+n)$; $O$ atrofida soat strelkasiga qarshi $90^\\circ$ ga burish $(x;y)\\to(-y;x)$, $180^\\circ$ ga — $(-x;-y)$. Misol: $A(2;5)$ ni $O$ atrofida $90^\\circ$ ga bursak, $A'(-5;2)$. Ikki markaziy simmetriya kompozitsiyasi parallel ko'chirishdir: $A''=A+2\\overrightarrow{O_1O_2}$. Tipik xatolar: $Ox$ va $Oy$ simmetriyalarini adashtirish; burish yo'nalishini (soat strelkasi bo'yicha yoki qarshi) chalkashtirish; nuqta atrofida burishda avval markazga nisbatan vektorni olmaslik.`,
    `Движение — преобразование, сохраняющее расстояния; оно переводит отрезок в равный отрезок, угол в равный угол. В координатах: симметрия относительно $Ox$: $(x;y)\\to(x;-y)$; относительно $Oy$: $(x;y)\\to(-x;y)$; относительно начала координат: $(x;y)\\to(-x;-y)$; относительно $y=x$: $(x;y)\\to(y;x)$; относительно центра $C(a;b)$: $(x;y)\\to(2a-x;2b-y)$; параллельный перенос на $\\vec p(m;n)$: $(x;y)\\to(x+m;y+n)$; поворот вокруг $O$ на $90^\\circ$ против часовой стрелки: $(x;y)\\to(-y;x)$, на $180^\\circ$: $(-x;-y)$. Пример: поворот $A(2;5)$ вокруг $O$ на $90^\\circ$ даёт $A'(-5;2)$. Композиция двух центральных симметрий — параллельный перенос: $A''=A+2\\overrightarrow{O_1O_2}$. Типичные ошибки: путать симметрии относительно $Ox$ и $Oy$; путать направление поворота; при повороте вокруг точки не перейти к вектору от центра.`,
    `A transformation that preserves distances is an isometry: it maps segments to equal segments and angles to equal angles. In coordinates: reflection in the $x$-axis $(x,y)\\to(x,-y)$; in the $y$-axis $(x,y)\\to(-x,y)$; in the origin $(x,y)\\to(-x,-y)$; in the line $y=x$: $(x,y)\\to(y,x)$; point symmetry about $C(a,b)$: $(x,y)\\to(2a-x,2b-y)$; translation by $\\vec p(m,n)$: $(x,y)\\to(x+m,y+n)$; rotation about $O$ by $90^\\circ$ counterclockwise: $(x,y)\\to(-y,x)$, by $180^\\circ$: $(-x,-y)$. Example: rotating $A(2,5)$ by $90^\\circ$ about $O$ gives $A'(-5,2)$. Two point symmetries in a row give a translation: $A''=A+2\\overrightarrow{O_1O_2}$. Typical mistakes: mixing up reflections in the two axes; confusing the direction of rotation; rotating about a point without first taking the vector from the centre.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 4);
      const x0 = r.nz(-9, 9);
      const y0 = r.nz(-9, 9);
      const p = r.nz(-6, 6);
      const q = r.nz(-6, 6);
      const askX = r.int(0, 1) === 0;
      const X = [x0, -x0, -x0, y0, x0 + p][kind] as number;
      const Y = [-y0, y0, -y0, x0, y0 + q][kind] as number;
      const XS = [`${pN(x0)}`, `-${pN(x0)}`, `-${pN(x0)}`, `${pN(y0)}`, `${pN(x0)}${sN(p)}`][
        kind
      ] as string;
      const YS = [`-${pN(y0)}`, `${pN(y0)}`, `-${pN(y0)}`, `${pN(x0)}`, `${pN(y0)}${sN(q)}`][
        kind
      ] as string;
      const name = [
        T(
          "$Ox$ o'qiga nisbatan simmetriya",
          'симметрии относительно оси $Ox$',
          'reflection in the $x$-axis',
        ),
        T(
          "$Oy$ o'qiga nisbatan simmetriya",
          'симметрии относительно оси $Oy$',
          'reflection in the $y$-axis',
        ),
        T(
          'koordinatalar boshiga nisbatan simmetriya',
          'симметрии относительно начала координат',
          'point reflection in the origin',
        ),
        T(
          "$y=x$ to'g'ri chizig'iga nisbatan simmetriya",
          'симметрии относительно прямой $y=x$',
          'reflection in the line $y=x$',
        ),
        T(
          `$\\vec a(${p}; ${q})$ vektorga parallel ko'chirish`,
          `параллельном переносе на вектор $\\vec a(${p}; ${q})$`,
          `translation by the vector $\\vec a(${p}, ${q})$`,
        ),
      ][kind] as Localized;
      const rule = (s: string) =>
        [
          `(x${s} y)\\to(x${s} -y)`,
          `(x${s} y)\\to(-x${s} y)`,
          `(x${s} y)\\to(-x${s} -y)`,
          `(x${s} y)\\to(y${s} x)`,
          `(x${s} y)\\to(x${sg(p)}${s} y${sg(q)})`,
        ][kind] as string;
      const A = ptL('A', x0, y0);
      const A1 = ptL("A'", X, Y);
      return num(
        T(
          `$${A.uz}$ nuqta ${name.uz} natijasida $A'$ nuqtaga o'tadi. $A'$ ning ${askX ? 'abssissasini' : 'ordinatasini'} toping.`,
          `При ${name.ru} точка $${A.ru}$ переходит в $A'$. Найдите ${askX ? 'абсциссу' : 'ординату'} точки $A'$.`,
          `Under the ${name.en}, the point $${A.en}$ goes to $A'$. Find the ${askX ? '$x$' : '$y$'}-coordinate of $A'$.`,
        ),
        askX ? X : Y,
        [
          T(`Qoida: $${rule(';')}$.`, `Правило: $${rule(';')}$.`, `Rule: $${rule(',')}$.`),
          T(`Demak, $${A1.uz}$.`, `Значит, $${A1.ru}$.`, `Hence $${A1.en}$.`),
        ],
        [
          T(
            `${name.uz.charAt(0).toUpperCase() + name.uz.slice(1)}da $${A.uz}$ nuqtaning qaysi koordinatasi o'zgaradi?`,
            `Какая координата точки $${A.ru}$ меняется при ${name.ru}?`,
            `Under the ${name.en}, which coordinate of $${A.en}$ changes?`,
          ),
          T(`Qoida: $${rule(';')}$.`, `Правило: $${rule(';')}$.`, `Rule: $${rule(',')}$.`),
          T(
            `$x=${x0}$, $y=${y0}$ ni qo'ying: $A'(${XS}; ${YS})$.`,
            `Подставьте $x=${x0}$, $y=${y0}$: $A'(${XS}; ${YS})$.`,
            `Substitute $x=${x0}$, $y=${y0}$: $A'(${XS}, ${YS})$.`,
          ),
        ],
        askX ? XS : YS,
      );
    },
    medium: (r) => {
      const origin = r.int(0, 1) === 0;
      const cx = origin ? 0 : r.int(-4, 4);
      const cy = origin ? 0 : r.int(-4, 4);
      const th = r.pick([90, -90, 180]);
      const x0 = r.int(-8, 8);
      let y0 = r.int(-8, 8);
      if (x0 === cx && y0 === cy) y0 += 3;
      const dx = x0 - cx;
      const dy = y0 - cy;
      const [ux, uy] = th === 90 ? [-dy, dx] : th === -90 ? [dy, -dx] : [-dx, -dy];
      const X = cx + ux;
      const Y = cy + uy;
      const askX = r.int(0, 1) === 0;
      const A = ptL('A', x0, y0);
      const Cp = ptL('C', cx, cy);
      const centre = origin
        ? T('koordinatalar boshi $O$', 'начала координат $O$', 'the origin $O$')
        : T(`$${Cp.uz}$ nuqta`, `точки $${Cp.ru}$`, `the point $${Cp.en}$`);
      const dir =
        th === 180
          ? T(`$180${D}$ ga`, `на $180${D}$`, `by $180${D}$`)
          : th === 90
            ? T(
                `soat strelkasiga qarshi $90${D}$ ga`,
                `на $90${D}$ против часовой стрелки`,
                `by $90${D}$ counterclockwise`,
              )
            : T(
                `soat strelkasi bo'yicha $90${D}$ ga`,
                `на $90${D}$ по часовой стрелке`,
                `by $90${D}$ clockwise`,
              );
      const rule = (s: string) =>
        th === 90
          ? `(u${s} v)\\to(-v${s} u)`
          : th === -90
            ? `(u${s} v)\\to(v${s} -u)`
            : `(u${s} v)\\to(-u${s} -v)`;
      const Cn = origin ? 'O' : 'C';
      const rad = `pi*${pN(th)}/180`;
      return num(
        T(
          `$${A.uz}$ nuqta ${centre.uz} atrofida ${dir.uz} burildi. Hosil bo'lgan $A'$ nuqtaning ${askX ? 'abssissasini' : 'ordinatasini'} toping.`,
          `Точку $${A.ru}$ повернули вокруг ${centre.ru} ${dir.ru}. Найдите ${askX ? 'абсциссу' : 'ординату'} полученной точки $A'$.`,
          `The point $${A.en}$ is rotated about ${centre.en} ${dir.en}. Find the ${askX ? '$x$' : '$y$'}-coordinate of the image $A'$.`,
        ),
        askX ? X : Y,
        [
          T(
            `$\\overrightarrow{${Cn}A}=(${dx}; ${dy})$.`,
            `$\\overrightarrow{${Cn}A}=(${dx}; ${dy})$.`,
            `$\\overrightarrow{${Cn}A}=(${dx}, ${dy})$.`,
          ),
          T(
            `Burish: $${rule(';')}$, ya'ni $\\overrightarrow{${Cn}A'}=(${ux}; ${uy})$.`,
            `Поворот: $${rule(';')}$, т.е. $\\overrightarrow{${Cn}A'}=(${ux}; ${uy})$.`,
            `Rotation: $${rule(',')}$, so $\\overrightarrow{${Cn}A'}=(${ux}, ${uy})$.`,
          ),
          T(
            `$A'=${Cn}+\\overrightarrow{${Cn}A'}=(${X}; ${Y})$.`,
            `$A'=${Cn}+\\overrightarrow{${Cn}A'}=(${X}; ${Y})$.`,
            `$A'=${Cn}+\\overrightarrow{${Cn}A'}=(${X}, ${Y})$.`,
          ),
        ],
        [
          origin
            ? T(
                `Markazdan nuqtaga vektor: $\\overrightarrow{OA}=(${x0}; ${y0})$ — uni burish kerak.`,
                `Вектор от центра к точке: $\\overrightarrow{OA}=(${x0}; ${y0})$ — его и нужно повернуть.`,
                `The vector from the centre to the point is $\\overrightarrow{OA}=(${x0}, ${y0})$ — rotate it.`,
              )
            : T(
                `Markazdan nuqtaga vektor: $\\overrightarrow{CA}=(${pN(x0)}-${pN(cx)}; ${pN(y0)}-${pN(cy)})=(${dx}; ${dy})$.`,
                `Вектор от центра к точке: $\\overrightarrow{CA}=(${pN(x0)}-${pN(cx)}; ${pN(y0)}-${pN(cy)})=(${dx}; ${dy})$.`,
                `The vector from the centre to the point: $\\overrightarrow{CA}=(${pN(x0)}-${pN(cx)}, ${pN(y0)}-${pN(cy)})=(${dx}, ${dy})$.`,
              ),
          T(
            `Vektorni ${dir.uz} buring: $${rule(';')}$.`,
            `Поверните вектор ${dir.ru}: $${rule(';')}$.`,
            `Rotate the vector ${dir.en}: $${rule(',')}$.`,
          ),
          T(
            `$\\overrightarrow{${Cn}A'}=(${ux}; ${uy})$ — uni $${Cn}(${cx}; ${cy})$ ga qo'shing.`,
            `$\\overrightarrow{${Cn}A'}=(${ux}; ${uy})$ — прибавьте его к $${Cn}(${cx}; ${cy})$.`,
            `$\\overrightarrow{${Cn}A'}=(${ux}, ${uy})$ — add it to $${Cn}(${cx}, ${cy})$.`,
          ),
        ],
        askX
          ? `${pN(cx)}+(${pN(x0)}-${pN(cx)})*cos(${rad})-(${pN(y0)}-${pN(cy)})*sin(${rad})`
          : `${pN(cy)}+(${pN(x0)}-${pN(cx)})*sin(${rad})+(${pN(y0)}-${pN(cy)})*cos(${rad})`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const ax = r.int(-6, 6);
        const ay = r.int(-6, 6);
        const o1x = r.int(-5, 5);
        const o1y = r.int(-5, 5);
        let o2x = r.int(-5, 5);
        const o2y = r.int(-5, 5);
        if (o1x === o2x && o1y === o2y) o2x += 2;
        const bx = 2 * o1x - ax;
        const by = 2 * o1y - ay;
        const cx = 2 * o2x - bx;
        const cy = 2 * o2y - by;
        const askX = r.int(0, 1) === 0;
        const A = ptL('A', ax, ay);
        const O1 = ptL('O_1', o1x, o1y);
        const O2 = ptL('O_2', o2x, o2y);
        return num(
          T(
            `$${A.uz}$ nuqta avval $${O1.uz}$ markazga nisbatan, so'ng $${O2.uz}$ markazga nisbatan simmetrik akslantirildi. Hosil bo'lgan $A''$ ning ${askX ? 'abssissasini' : 'ordinatasini'} toping.`,
            `Точку $${A.ru}$ отразили сначала относительно $${O1.ru}$, затем относительно $${O2.ru}$. Найдите ${askX ? 'абсциссу' : 'ординату'} полученной точки $A''$.`,
            `The point $${A.en}$ is reflected first in $${O1.en}$ and then in $${O2.en}$. Find the ${askX ? '$x$' : '$y$'}-coordinate of the result $A''$.`,
          ),
          askX ? cx : cy,
          [
            T(
              `$O_1$ — $AA'$ ning o'rtasi: $A'=(2\\cdot${par(o1x)}-${pN(ax)}; 2\\cdot${par(o1y)}-${pN(ay)})=(${bx}; ${by})$.`,
              `$O_1$ — середина $AA'$: $A'=(2\\cdot${par(o1x)}-${pN(ax)}; 2\\cdot${par(o1y)}-${pN(ay)})=(${bx}; ${by})$.`,
              `$O_1$ is the midpoint of $AA'$: $A'=(2\\cdot${par(o1x)}-${pN(ax)}, 2\\cdot${par(o1y)}-${pN(ay)})=(${bx}, ${by})$.`,
            ),
            T(
              `$A''=(2\\cdot${par(o2x)}-${pN(bx)}; 2\\cdot${par(o2y)}-${pN(by)})=(${cx}; ${cy})$.`,
              `$A''=(2\\cdot${par(o2x)}-${pN(bx)}; 2\\cdot${par(o2y)}-${pN(by)})=(${cx}; ${cy})$.`,
              `$A''=(2\\cdot${par(o2x)}-${pN(bx)}, 2\\cdot${par(o2y)}-${pN(by)})=(${cx}, ${cy})$.`,
            ),
            T(
              `Tekshiruv: $A''=A+2\\overrightarrow{O_1O_2}$ — kompozitsiya parallel ko'chirishdir.`,
              `Проверка: $A''=A+2\\overrightarrow{O_1O_2}$ — композиция есть параллельный перенос.`,
              `Check: $A''=A+2\\overrightarrow{O_1O_2}$ — the composition is a translation.`,
            ),
          ],
          [
            T(
              `Markaziy simmetriyada markaz — kesma o'rtasi: $O_1$ — $AA'$ ning o'rtasi, ya'ni $A'=2O_1-A=(2\\cdot${par(o1x)}-${pN(ax)}; 2\\cdot${par(o1y)}-${pN(ay)})$.`,
              `При центральной симметрии центр — середина отрезка: $O_1$ — середина $AA'$, т. е. $A'=2O_1-A=(2\\cdot${par(o1x)}-${pN(ax)}; 2\\cdot${par(o1y)}-${pN(ay)})$.`,
              `In a point symmetry the centre is the midpoint: $O_1$ is the midpoint of $AA'$, so $A'=2O_1-A=(2\\cdot${par(o1x)}-${pN(ax)}, 2\\cdot${par(o1y)}-${pN(ay)})$.`,
            ),
            T(
              `$A'(${bx}; ${by})$; endi $O_2$ — $A'A''$ ning o'rtasi: $A''=2O_2-A'$.`,
              `$A'(${bx}; ${by})$; теперь $O_2$ — середина $A'A''$: $A''=2O_2-A'$.`,
              `$A'(${bx}, ${by})$; now $O_2$ is the midpoint of $A'A''$: $A''=2O_2-A'$.`,
            ),
            T(
              `Yoki bir qadamda: $A''=A+2\\overrightarrow{O_1O_2}$, $\\overrightarrow{O_1O_2}=(${o2x - o1x}; ${o2y - o1y})$.`,
              `Или сразу: $A''=A+2\\overrightarrow{O_1O_2}$, $\\overrightarrow{O_1O_2}=(${o2x - o1x}; ${o2y - o1y})$.`,
              `Or in one step: $A''=A+2\\overrightarrow{O_1O_2}$, $\\overrightarrow{O_1O_2}=(${o2x - o1x}, ${o2y - o1y})$.`,
            ),
          ],
          askX ? `2*${pN(o2x)}-(2*${pN(o1x)}-${pN(ax)})` : `2*${pN(o2y)}-(2*${pN(o1y)}-${pN(ay)})`,
        );
      }
      const p = r.nz(-5, 5);
      const q = r.nz(-6, 6);
      const b = -2 * p;
      const c = p * p + q;
      const f = poly([1, 'x^2'], [b, 'x'], [c, '']);
      return num(
        T(
          `$y=${f}$ funksiya grafigi $y=x^2$ parabolani $\\vec a$ vektorga parallel ko'chirish natijasida hosil bo'lgan. $|\\vec a|^2$ ni toping.`,
          `График $y=${f}$ получен из параболы $y=x^2$ параллельным переносом на вектор $\\vec a$. Найдите $|\\vec a|^2$.`,
          `The graph of $y=${f}$ is obtained from $y=x^2$ by a translation by a vector $\\vec a$. Find $|\\vec a|^2$.`,
        ),
        p * p + q * q,
        [
          S(`$y=${f}=${sq('x', p)}${sg(q)}$`),
          T(
            `Parabola uchi $(0; 0)$ dan $(${p}; ${q})$ ga ko'chdi: $\\vec a=(${p}; ${q})$.`,
            `Вершина переместилась из $(0; 0)$ в $(${p}; ${q})$: $\\vec a=(${p}; ${q})$.`,
            `The vertex moved from $(0, 0)$ to $(${p}, ${q})$: $\\vec a=(${p}, ${q})$.`,
          ),
          S(`$|\\vec a|^2=${p * p}+${q * q}=${p * p + q * q}$`),
        ],
        [
          T(
            `$y=${f}$ da to'la kvadrat ajrating: $x$ oldidagi koeffitsiyentning yarmi $${-p}$.`,
            `Выделите полный квадрат в $y=${f}$: половина коэффициента при $x$ равна $${-p}$.`,
            `Complete the square in $y=${f}$: half the coefficient of $x$ is $${-p}$.`,
          ),
          T(
            `$y=${sq('x', p)}${sg(q)}$; parallel ko'chirish $y=x^2$ ning uchi $(0; 0)$ ni bu parabolaning uchiga o'tkazadi.`,
            `$y=${sq('x', p)}${sg(q)}$; перенос переводит вершину $(0; 0)$ параболы $y=x^2$ в вершину этой параболы.`,
            `$y=${sq('x', p)}${sg(q)}$; the translation maps the vertex $(0, 0)$ of $y=x^2$ to the vertex of this parabola.`,
          ),
          T(
            `$\\vec a=(${p}; ${q})$, $|\\vec a|^2=${pN(p)}^2+${pN(q)}^2$`,
            `$\\vec a=(${p}; ${q})$, $|\\vec a|^2=${pN(p)}^2+${pN(q)}^2$`,
            `$\\vec a=(${p}, ${q})$, $|\\vec a|^2=${pN(p)}^2+${pN(q)}^2$`,
          ),
        ],
        `(lambda v: v**2+((x**2${sN(b)}*x${sN(c)}).subs(x,v))**2)(solve((x**2${sN(b)}*x${sN(c)}).diff(x),x)[0])`,
      );
    },
  },
};

/* =====================================================================
 * Inverse trigonometric functions
 * ===================================================================== */
/** [latex, sympy, arcsin°, arccos°] */
const SC: [string, string, number, number][] = [
  ['0', '0', 0, 90],
  ['\\frac{1}{2}', 'Rational(1,2)', 30, 60],
  ['-\\frac{1}{2}', '-Rational(1,2)', -30, 120],
  ['\\frac{\\sqrt{2}}{2}', 'sqrt(2)/2', 45, 45],
  ['-\\frac{\\sqrt{2}}{2}', '-sqrt(2)/2', -45, 135],
  ['\\frac{\\sqrt{3}}{2}', 'sqrt(3)/2', 60, 30],
  ['-\\frac{\\sqrt{3}}{2}', '-sqrt(3)/2', -60, 150],
  ['1', '1', 90, 0],
  ['-1', '-1', -90, 180],
];
const TG: [string, string, number][] = [
  ['0', '0', 0],
  ['\\frac{\\sqrt{3}}{3}', 'sqrt(3)/3', 30],
  ['-\\frac{\\sqrt{3}}{3}', '-sqrt(3)/3', -30],
  ['1', '1', 45],
  ['-1', '-1', -45],
  ['\\sqrt{3}', 'sqrt(3)', 60],
  ['-\\sqrt{3}', '-sqrt(3)', -60],
];
const ARC_U = ['\\arcsin', '\\arccos', '\\operatorname{arctg}'];
const ARC_E = ['\\arcsin', '\\arccos', '\\arctan'];
const FN = ['\\sin', '\\cos', '\\operatorname{tg}'];
const FN_E = ['\\sin', '\\cos', '\\tan'];
const RANGE = [
  ['[-90^\\circ; 90^\\circ]', '[-90^\\circ, 90^\\circ]'],
  ['[0^\\circ; 180^\\circ]', '[0^\\circ, 180^\\circ]'],
  ['(-90^\\circ; 90^\\circ)', '(-90^\\circ, 90^\\circ)'],
];
interface Arc {
  fn: number;
  val: string;
  u: string;
  e: string;
  sp: string;
  deg: number;
}
function arc(r: Rng): Arc {
  const fn = r.int(0, 2);
  let val: string;
  let s: string;
  let deg: number;
  if (fn === 2) [val, s, deg] = r.pick(TG);
  else {
    const row = r.pick(SC);
    [val, s] = row;
    deg = fn === 0 ? row[2] : row[3];
  }
  const arg = val.length > 2 ? `\\left(${val}\\right)` : `(${val})`; // a function argument keeps its brackets
  return {
    fn,
    val,
    u: `${ARC_U[fn]}${arg}`,
    e: `${ARC_E[fn]}${arg}`,
    sp: `Min(*solve(${['sin', 'cos', 'tan'][fn]}(t)-${pN(s)},t))`,
    deg,
  };
}

const inverseTrig: SkillDef = {
  id: 'g10-inverse-trig',
  title: T(
    'Teskari trigonometrik funksiyalar',
    'Обратные тригонометрические функции',
    'Inverse trigonometric functions',
  ),
  theory: T(
    `$\\arcsin a$ ($|a|\\le1$) — $[-\\frac{\\pi}{2};\\frac{\\pi}{2}]$ oraliqdagi sinusi $a$ ga teng burchak; $\\arccos a$ — $[0;\\pi]$ dagi kosinusi $a$ ga teng burchak; $\\operatorname{arctg} a$ — $(-\\frac{\\pi}{2};\\frac{\\pi}{2})$ dagi tangensi $a$ ga teng burchak. Xossalar: $\\arcsin(-a)=-\\arcsin a$, $\\operatorname{arctg}(-a)=-\\operatorname{arctg} a$, $\\arccos(-a)=\\pi-\\arccos a$, $\\arcsin a+\\arccos a=\\frac{\\pi}{2}$. Misol: $\\arccos\\left(-\\frac12\\right)=180^\\circ-60^\\circ=120^\\circ$. $\\sin\\left(\\arccos\\frac35\\right)$: $\\alpha=\\arccos\\frac35\\in[0;\\pi]$, u yerda $\\sin\\alpha\\ge0$, shuning uchun $\\sin\\alpha=\\sqrt{1-\\frac{9}{25}}=\\frac45$. Tipik xatolar: $\\arcsin\\frac12=150^\\circ$ deb yozish (qiymat oraliqdan tashqarida); $\\arccos(-a)=-\\arccos a$ deb hisoblash; $|a|>1$ uchun $\\arcsin a$ ni hisoblashga urinish.`,
    `$\\arcsin a$ ($|a|\\le1$) — угол из $[-\\frac{\\pi}{2};\\frac{\\pi}{2}]$, синус которого равен $a$; $\\arccos a$ — угол из $[0;\\pi]$ с косинусом $a$; $\\operatorname{arctg} a$ — угол из $(-\\frac{\\pi}{2};\\frac{\\pi}{2})$ с тангенсом $a$. Свойства: $\\arcsin(-a)=-\\arcsin a$, $\\operatorname{arctg}(-a)=-\\operatorname{arctg} a$, $\\arccos(-a)=\\pi-\\arccos a$, $\\arcsin a+\\arccos a=\\frac{\\pi}{2}$. Пример: $\\arccos\\left(-\\frac12\\right)=180^\\circ-60^\\circ=120^\\circ$. $\\sin\\left(\\arccos\\frac35\\right)$: $\\alpha=\\arccos\\frac35\\in[0;\\pi]$, там $\\sin\\alpha\\ge0$, поэтому $\\sin\\alpha=\\sqrt{1-\\frac{9}{25}}=\\frac45$. Типичные ошибки: писать $\\arcsin\\frac12=150^\\circ$ (значение вне области значений); считать $\\arccos(-a)=-\\arccos a$; вычислять $\\arcsin a$ при $|a|>1$.`,
    `$\\arcsin a$ ($|a|\\le1$) is the angle in $[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$ whose sine is $a$; $\\arccos a$ is the angle in $[0,\\pi]$ whose cosine is $a$; $\\arctan a$ is the angle in $(-\\frac{\\pi}{2},\\frac{\\pi}{2})$ whose tangent is $a$. Properties: $\\arcsin(-a)=-\\arcsin a$, $\\arctan(-a)=-\\arctan a$, $\\arccos(-a)=\\pi-\\arccos a$, $\\arcsin a+\\arccos a=\\frac{\\pi}{2}$. Example: $\\arccos\\left(-\\frac12\\right)=180^\\circ-60^\\circ=120^\\circ$. For $\\sin\\left(\\arccos\\frac35\\right)$: $\\alpha=\\arccos\\frac35\\in[0,\\pi]$ where $\\sin\\alpha\\ge0$, so $\\sin\\alpha=\\sqrt{1-\\frac{9}{25}}=\\frac45$. Typical mistakes: writing $\\arcsin\\frac12=150^\\circ$ (outside the range); assuming $\\arccos(-a)=-\\arccos a$; trying to evaluate $\\arcsin a$ for $|a|>1$.`,
  ),
  templates: {
    easy: (r) => {
      const a = arc(r);
      const f = ['sin', 'cos', 'tg'][a.fn];
      return num(
        T(
          `Hisoblang: $${a.u}$. Javobni gradusda bering.`,
          `Вычислите $${a.u}$. Ответ дайте в градусах.`,
          `Evaluate $${a.e}$ in degrees.`,
        ),
        a.deg,
        [
          T(
            `$${ARC_U[a.fn]}$ qiymatlari $${RANGE[a.fn]?.[0]}$ oraliqda.`,
            `Значения $${ARC_U[a.fn]}$ лежат в $${RANGE[a.fn]?.[0]}$.`,
            `$${ARC_E[a.fn]}$ takes values in $${RANGE[a.fn]?.[1]}$.`,
          ),
          T(
            `$${FN[a.fn]} ${a.deg}${D}=${a.val}$ va $${a.deg}${D}$ shu oraliqda, demak javob $${a.deg}${D}$.`,
            `$${FN[a.fn]} ${a.deg}${D}=${a.val}$, и $${a.deg}${D}$ лежит в этом промежутке, значит ответ $${a.deg}${D}$.`,
            `$${FN_E[a.fn]} ${a.deg}${D}=${a.val}$ and $${a.deg}${D}$ is in that range, so the answer is $${a.deg}${D}$.`,
          ),
        ],
        [
          T(
            `$${ARC_U[a.fn]}$ ning qiymatlar sohasini eslang.`,
            `Вспомните область значений $${ARC_U[a.fn]}$.`,
            `Recall the range of $${ARC_E[a.fn]}$.`,
          ),
          T(
            `Shu oraliqda $${f}$ qiymati $${a.val}$ bo'lgan burchakni toping.`,
            `Найдите в этом промежутке угол, у которого $${f}$ равен $${a.val}$.`,
            `Find the angle in that range whose ${['sine', 'cosine', 'tangent'][a.fn]} is $${a.val}$.`,
          ),
          T(
            'Manfiy argument: $\\arcsin(-a)=-\\arcsin a$, $\\arccos(-a)=180^\\circ-\\arccos a$.',
            'Отрицательный аргумент: $\\arcsin(-a)=-\\arcsin a$, $\\arccos(-a)=180^\\circ-\\arccos a$.',
            'Negative argument: $\\arcsin(-a)=-\\arcsin a$, $\\arccos(-a)=180^\\circ-\\arccos a$.',
          ),
        ],
        `${a.sp}*180/pi`,
      );
    },
    medium: (r) => {
      const a = arc(r);
      let b = arc(r);
      while (b.fn === a.fn && b.val === a.val) b = arc(r);
      const c1 = r.int(1, 3);
      const c2 = r.int(1, 2);
      const sgn = r.int(0, 1) ? 1 : -1;
      const v = c1 * a.deg + sgn * c2 * b.deg;
      const co = (c: number) => (c === 1 ? '' : String(c));
      const eU = `${co(c1)}${a.u}${sgn > 0 ? '+' : '-'}${co(c2)}${b.u}`;
      const eE = `${co(c1)}${a.e}${sgn > 0 ? '+' : '-'}${co(c2)}${b.e}`;
      return num(
        T(
          `Hisoblang (gradusda): $${eU}$.`,
          `Вычислите (в градусах): $${eU}$.`,
          `Evaluate in degrees: $${eE}$.`,
        ),
        v,
        [
          T(`$${a.u}=${a.deg}${D}$`, `$${a.u}=${a.deg}${D}$`, `$${a.e}=${a.deg}${D}$`),
          T(`$${b.u}=${b.deg}${D}$`, `$${b.u}=${b.deg}${D}$`, `$${b.e}=${b.deg}${D}$`),
          S(
            `$${c1 === 1 ? '' : `${c1}\\cdot`}${par(a.deg)}${D}${sgn > 0 ? '+' : '-'}${c2 === 1 ? '' : `${c2}\\cdot`}${par(b.deg)}${D}=${v}${D}$`,
          ),
        ],
        [
          T(
            `Har bir arkfunksiyani alohida hisoblang: $${a.u}$ va $${b.u}$.`,
            `Вычислите каждую аркфункцию отдельно: $${a.u}$ и $${b.u}$.`,
            `Evaluate each inverse function separately: $${a.e}$ and $${b.e}$.`,
          ),
          T(
            'Qiymatlar sohalari: $\\arcsin$ — $[-90^\\circ; 90^\\circ]$, $\\arccos$ — $[0^\\circ; 180^\\circ]$, $\\operatorname{arctg}$ — $(-90^\\circ; 90^\\circ)$.',
            'Области значений: $\\arcsin$ — $[-90^\\circ; 90^\\circ]$, $\\arccos$ — $[0^\\circ; 180^\\circ]$, $\\operatorname{arctg}$ — $(-90^\\circ; 90^\\circ)$.',
            'Ranges: $\\arcsin$ — $[-90^\\circ, 90^\\circ]$, $\\arccos$ — $[0^\\circ, 180^\\circ]$, $\\arctan$ — $(-90^\\circ, 90^\\circ)$.',
          ),
          T(
            `Koeffitsiyentlar $${c1}$ va $${c2}$ ga ko'paytirib, ${sgn > 0 ? "qo'shing" : 'ayiring'}.`,
            `Умножьте на коэффициенты $${c1}$ и $${c2}$ и ${sgn > 0 ? 'сложите' : 'вычтите'}.`,
            `Multiply by the coefficients $${c1}$ and $${c2}$, then ${sgn > 0 ? 'add' : 'subtract'}.`,
          ),
        ],
        `(${c1}*${a.sp}${sgn > 0 ? '+' : '-'}${c2}*${b.sp})*180/pi`,
      );
    },
    hard: (r) => {
      const TR: [number, number, number][] = [
        [3, 4, 5],
        [4, 3, 5],
        [5, 12, 13],
        [12, 5, 13],
        [8, 15, 17],
        [15, 8, 17],
        [7, 24, 25],
        [24, 7, 25],
      ];
      const [p, q, c] = r.pick(TR);
      const s = r.int(0, 1) ? 1 : -1;
      const v = r.int(0, 3);
      const x = frac(s * p, c);
      const xs = `Rational(${s * p},${c})`;
      const exprU = [
        `\\sin\\left(\\arccos\\left(${x}\\right)\\right)`,
        `\\operatorname{tg}\\left(\\arccos\\left(${x}\\right)\\right)`,
        `\\operatorname{tg}\\left(\\arcsin\\left(${x}\\right)\\right)`,
        `\\cos\\left(2\\arcsin\\left(${x}\\right)\\right)`,
      ][v] as string;
      const exprE = exprU.replace(/\\operatorname\{tg\}/g, '\\tan');
      const [an, ad] = [
        [q, c],
        [s * q, p],
        [s * p, q],
        [c * c - 2 * p * p, c * c],
      ][v] as [number, number];
      const verify = [
        `sin(Min(*solve(cos(t)-${xs},t)))`,
        `tan(Min(*solve(cos(t)-${xs},t)))`,
        `tan(Min(*solve(sin(t)-${xs},t)))`,
        `cos(2*Min(*solve(sin(t)-${xs},t)))`,
      ][v] as string;
      const al =
        v <= 1 ? `\\alpha=\\arccos\\left(${x}\\right)` : `\\alpha=\\arcsin\\left(${x}\\right)`;
      const step2 =
        v <= 1
          ? T(
              `$\\alpha\\in[0;\\pi]$, u yerda $\\sin\\alpha\\ge0$: $\\sin\\alpha=\\sqrt{1-\\frac{${p * p}}{${c * c}}}=\\frac{${q}}{${c}}$.`,
              `$\\alpha\\in[0;\\pi]$, там $\\sin\\alpha\\ge0$: $\\sin\\alpha=\\sqrt{1-\\frac{${p * p}}{${c * c}}}=\\frac{${q}}{${c}}$.`,
              `$\\alpha\\in[0,\\pi]$ where $\\sin\\alpha\\ge0$: $\\sin\\alpha=\\sqrt{1-\\frac{${p * p}}{${c * c}}}=\\frac{${q}}{${c}}$.`,
            )
          : v === 2
            ? T(
                `$\\alpha\\in[-\\frac{\\pi}{2};\\frac{\\pi}{2}]$, u yerda $\\cos\\alpha\\ge0$: $\\cos\\alpha=\\sqrt{1-\\frac{${p * p}}{${c * c}}}=\\frac{${q}}{${c}}$.`,
                `$\\alpha\\in[-\\frac{\\pi}{2};\\frac{\\pi}{2}]$, там $\\cos\\alpha\\ge0$: $\\cos\\alpha=\\sqrt{1-\\frac{${p * p}}{${c * c}}}=\\frac{${q}}{${c}}$.`,
                `$\\alpha\\in[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$ where $\\cos\\alpha\\ge0$: $\\cos\\alpha=\\sqrt{1-\\frac{${p * p}}{${c * c}}}=\\frac{${q}}{${c}}$.`,
              )
            : S(`$\\cos2\\alpha=1-2\\sin^2\\alpha=1-2\\cdot\\frac{${p * p}}{${c * c}}$`);
      const step3 = [
        S(`$\\sin\\alpha=${frac(q, c)}$`),
        S(
          `$\\operatorname{tg}\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}=\\frac{${q}/${c}}{${s * p}/${c}}=${frac(s * q, p)}$`,
        ),
        S(
          `$\\operatorname{tg}\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}=\\frac{${s * p}/${c}}{${q}/${c}}=${frac(s * p, q)}$`,
        ),
        S(`$\\cos2\\alpha=${frac(an, ad)}$`),
      ][v] as Localized;
      return num(
        T(`Hisoblang: $${exprU}$.`, `Вычислите $${exprU}$.`, `Evaluate $${exprE}$.`),
        an / ad,
        [
          T(
            `$${al}$ deb belgilaymiz.`,
            `Обозначим $${al}$.`,
            `Let $${al.replace(/\\operatorname\{tg\}/g, '\\tan')}$.`,
          ),
          step2,
          step3,
        ],
        [
          T(
            `Arkfunksiyani $\\alpha$ burchak deb belgilang: $${al}$.`,
            `Обозначьте аркфункцию углом: $${al}$.`,
            `Name the angle: $${al}$.`,
          ),
          T(
            '$\\alpha$ qaysi oraliqda yotishini aniqlab, ildiz ishorasini tanlang.',
            'Определите, в каком промежутке лежит $\\alpha$, и выберите знак корня.',
            'Decide which interval $\\alpha$ lies in and choose the sign of the root.',
          ),
          T(
            'Asosiy ayniyat $\\sin^2\\alpha+\\cos^2\\alpha=1$ dan foydalaning.',
            'Используйте основное тождество $\\sin^2\\alpha+\\cos^2\\alpha=1$.',
            'Use $\\sin^2\\alpha+\\cos^2\\alpha=1$.',
          ),
        ],
        verify,
        fracPlain(an, ad),
      );
    },
  },
};

/* =====================================================================
 * Radical (irrational) equations
 * ===================================================================== */
const irrationalEq: SkillDef = {
  id: 'g10-irrational-eq',
  title: T('Irratsional tenglamalar', 'Иррациональные уравнения', 'Radical equations'),
  theory: T(
    `Irratsional tenglamada noma'lum ildiz ostida bo'ladi. Asosiy usul — ikkala tomonni darajaga ko'tarish: $\\sqrt{f(x)}=g(x) \\iff f(x)=g(x)^2$ va $g(x)\\ge0$. Kvadratga ko'tarish chet ildizlar paydo qilishi mumkin, shuning uchun topilgan ildizlarni albatta tekshiring. Misol: $\\sqrt{x+7}=x-5$. Kvadratga ko'taramiz: $x+7=x^2-10x+25$, $x^2-11x+18=0$, $x=9$ yoki $x=2$. Tekshiruv: $x=2$ da o'ng tomon $-3<0$ — chet ildiz; javob $x=9$. Ikki radikal bo'lsa, bittasini yolg'izlab, ikki marta kvadratga ko'tariladi yoki $\\sqrt{A}+\\sqrt{B}=c$ da $(\\sqrt A-\\sqrt B)(\\sqrt A+\\sqrt B)=A-B$ dan foydalaniladi. Toq darajali ildizda ($\\sqrt[3]{\\ }$) tekshiruv shart emas. Tipik xatolar: tekshiruvsiz javob berish; $\\sqrt{a}+\\sqrt{b}=\\sqrt{a+b}$ deb yozish; $(x-5)^2$ ni $x^2-25$ deb ochish.`,
    `В иррациональном уравнении неизвестное стоит под корнем. Основной метод — возведение обеих частей в степень: $\\sqrt{f(x)}=g(x) \\iff f(x)=g(x)^2$ и $g(x)\\ge0$. Возведение в квадрат может дать посторонние корни, поэтому найденные корни обязательно проверяют. Пример: $\\sqrt{x+7}=x-5$. Возводим в квадрат: $x+7=x^2-10x+25$, $x^2-11x+18=0$, $x=9$ или $x=2$. Проверка: при $x=2$ правая часть $-3<0$ — посторонний корень; ответ $x=9$. При двух радикалах один уединяют и возводят в квадрат дважды, либо для $\\sqrt{A}+\\sqrt{B}=c$ используют $(\\sqrt A-\\sqrt B)(\\sqrt A+\\sqrt B)=A-B$. Для корня нечётной степени ($\\sqrt[3]{\\ }$) проверка не нужна. Типичные ошибки: ответ без проверки; запись $\\sqrt{a}+\\sqrt{b}=\\sqrt{a+b}$; раскрытие $(x-5)^2$ как $x^2-25$.`,
    `In a radical equation the unknown is under a root. The main method is raising both sides to a power: $\\sqrt{f(x)}=g(x) \\iff f(x)=g(x)^2$ and $g(x)\\ge0$. Squaring can create extraneous roots, so always check the roots you find. Example: $\\sqrt{x+7}=x-5$. Squaring: $x+7=x^2-10x+25$, $x^2-11x+18=0$, so $x=9$ or $x=2$. Check: at $x=2$ the right side is $-3<0$ — extraneous; the answer is $x=9$. With two radicals, isolate one and square twice, or for $\\sqrt{A}+\\sqrt{B}=c$ use $(\\sqrt A-\\sqrt B)(\\sqrt A+\\sqrt B)=A-B$. For odd roots ($\\sqrt[3]{\\ }$) no check is needed. Typical mistakes: skipping the check; writing $\\sqrt{a}+\\sqrt{b}=\\sqrt{a+b}$; expanding $(x-5)^2$ as $x^2-25$.`,
  ),
  templates: {
    easy: (r) => {
      const a = r.int(1, 5);
      const x0 = r.int(-8, 12);
      if (r.int(0, 1) === 0) {
        const c = r.int(1, 9);
        const b = c * c - a * x0;
        const ins = poly([a, 'x'], [b, '']);
        return num(
          T(
            `Tenglamani yeching: $\\sqrt{${ins}}=${c}$.`,
            `Решите уравнение $\\sqrt{${ins}}=${c}$.`,
            `Solve $\\sqrt{${ins}}=${c}$.`,
          ),
          x0,
          [
            S(`$${ins}=${c}^2=${c * c}$`),
            S(`$${cv(a === 1 ? '' : a, 'x')}=${c * c}${sg(-b)}=${a * x0} \\Rightarrow x=${x0}$`),
            T(
              `Tekshiruv: $\\sqrt{${c * c}}=${c}$ — to'g'ri.`,
              `Проверка: $\\sqrt{${c * c}}=${c}$ — верно.`,
              `Check: $\\sqrt{${c * c}}=${c}$ — correct.`,
            ),
          ],
          [
            T(
              "Ikkala tomonni kvadratga ko'taring.",
              'Возведите обе части в квадрат.',
              'Square both sides.',
            ),
            S(`$${ins}=${c * c}$`),
            T(
              'Chiziqli tenglamani yeching va tekshiring.',
              'Решите линейное уравнение и проверьте.',
              'Solve the linear equation and check.',
            ),
          ],
          `solve(sqrt(${a}*x${sN(b)})-${c},x)[0]`,
        );
      }
      const c = r.nz(-4, 4);
      const b = c * c * c - a * x0;
      const ins = poly([a, 'x'], [b, '']);
      return num(
        T(
          `Tenglamani yeching: $\\sqrt[3]{${ins}}=${c}$.`,
          `Решите уравнение $\\sqrt[3]{${ins}}=${c}$.`,
          `Solve $\\sqrt[3]{${ins}}=${c}$.`,
        ),
        x0,
        [
          S(`$${ins}=${pN(c)}^3=${c * c * c}$`),
          S(`$${cv(a === 1 ? '' : a, 'x')}=${c * c * c}${sg(-b)}=${a * x0} \\Rightarrow x=${x0}$`),
          T(
            "Kub ildizda chet ildiz paydo bo'lmaydi.",
            'Для кубического корня посторонних корней не бывает.',
            'A cube root introduces no extraneous roots.',
          ),
        ],
        [
          T("Ikkala tomonni kubga ko'taring.", 'Возведите обе части в куб.', 'Cube both sides.'),
          S(`$${ins}=${pN(c)}^3$`),
          T(
            'Chiziqli tenglamani yeching.',
            'Решите линейное уравнение.',
            'Solve the linear equation.',
          ),
        ],
        `solve(${a}*x${sN(b)}-${pN(c)}**3,x)[0]`,
      );
    },
    medium: (r) => {
      const n = r.int(-5, 6);
      const s = r.int(2, 6);
      const R = n + s;
      const m = s * s - R;
      const other = n + 1 - s;
      const lhs = `\\sqrt{${poly([1, 'x'], [m, ''])}}`;
      const rhs = poly([1, 'x'], [-n, '']);
      const quad = poly([1, 'x^2'], [-(2 * n + 1), 'x'], [n * n - m, '']);
      return num(
        T(
          `Tenglamani yeching: $${lhs}=${rhs}$.`,
          `Решите уравнение $${lhs}=${rhs}$.`,
          `Solve $${lhs}=${rhs}$.`,
        ),
        R,
        [
          T(
            `Shart: $${rhs}\\ge0$. Kvadratga ko'taramiz: $${poly([1, 'x'], [m, ''])}=${sq('x', n)}$, ya'ni $${quad}=0$.`,
            `Условие: $${rhs}\\ge0$. Возводим в квадрат: $${poly([1, 'x'], [m, ''])}=${sq('x', n)}$, т.е. $${quad}=0$.`,
            `Condition: $${rhs}\\ge0$. Squaring: $${poly([1, 'x'], [m, ''])}=${sq('x', n)}$, i.e. $${quad}=0$.`,
          ),
          T(
            `Ildizlar: $x_1=${R}$, $x_2=${other}$.`,
            `Корни: $x_1=${R}$, $x_2=${other}$.`,
            `Roots: $x_1=${R}$, $x_2=${other}$.`,
          ),
          T(
            `$x=${other}$ da o'ng tomon $${other - n}<0$ — chet ildiz. Javob: $x=${R}$.`,
            `При $x=${other}$ правая часть $${other - n}<0$ — посторонний корень. Ответ: $x=${R}$.`,
            `At $x=${other}$ the right side is $${other - n}<0$ — extraneous. Answer: $x=${R}$.`,
          ),
        ],
        [
          T(
            `Ildiz manfiy bo'lmaydi, demak $${rhs}\\ge0$, ya'ni $x\\ge${n}$ bo'lishi kerak.`,
            `Корень неотрицателен, поэтому нужно $${rhs}\\ge0$, т.е. $x\\ge${n}$.`,
            `A square root is never negative, so we need $${rhs}\\ge0$, i.e. $x\\ge${n}$.`,
          ),
          T(
            `Kvadratga ko'taring: $${poly([1, 'x'], [m, ''])}=${sq('x', n)}$ — kvadrat tenglama hosil bo'ladi.`,
            `Возведите в квадрат: $${poly([1, 'x'], [m, ''])}=${sq('x', n)}$ — получится квадратное уравнение.`,
            `Square both sides: $${poly([1, 'x'], [m, ''])}=${sq('x', n)}$ gives a quadratic equation.`,
          ),
          T(
            `Uning ildizlaridan faqat $x\\ge${n}$ shartini qanoatlantiradiganini qoldiring.`,
            `Из его корней оставьте только тот, что удовлетворяет условию $x\\ge${n}$.`,
            `Of its roots keep only the one with $x\\ge${n}$.`,
          ),
        ],
        `Max(*solve(sqrt(x${sN(m)})-(x-${pN(n)}),x))`,
      );
    },
    hard: (r) => {
      const x0 = r.int(-9, 12);
      let u = r.int(1, 8);
      let v = r.int(0, 7);
      if (u === v) u++;
      const diff = r.int(0, 1) === 1;
      if (diff && u < v) [u, v] = [v, u];
      const a = u * u - x0;
      const b = v * v - x0;
      const A = `\\sqrt{${poly([1, 'x'], [a, ''])}}`;
      const B = `\\sqrt{${poly([1, 'x'], [b, ''])}}`;
      const c = diff ? u - v : u + v;
      const other = diff ? u + v : u - v;
      return num(
        T(
          `Tenglamani yeching: $${A}${diff ? '-' : '+'}${B}=${c}$.`,
          `Решите уравнение $${A}${diff ? '-' : '+'}${B}=${c}$.`,
          `Solve $${A}${diff ? '-' : '+'}${B}=${c}$.`,
        ),
        x0,
        [
          T(
            `$P=${A}$, $Q=${B}$ desak: $P^2-Q^2=${a}-${pN(b)}=${a - b}$.`,
            `Пусть $P=${A}$, $Q=${B}$: $P^2-Q^2=${a}-${pN(b)}=${a - b}$.`,
            `Let $P=${A}$, $Q=${B}$: $P^2-Q^2=${a}-${pN(b)}=${a - b}$.`,
          ),
          T(
            `$P${diff ? '-' : '+'}Q=${c}$ bo'lgani uchun $P${diff ? '+' : '-'}Q=\\frac{${a - b}}{${c}}=${other}$. Qo'shib: $2P=${c}${sN(other)}$, $P=${u}$.`,
            `Так как $P${diff ? '-' : '+'}Q=${c}$, то $P${diff ? '+' : '-'}Q=\\frac{${a - b}}{${c}}=${other}$. Складывая: $2P=${c}${sN(other)}$, $P=${u}$.`,
            `Since $P${diff ? '-' : '+'}Q=${c}$, we get $P${diff ? '+' : '-'}Q=\\frac{${a - b}}{${c}}=${other}$. Adding: $2P=${c}${sN(other)}$, $P=${u}$.`,
          ),
          T(
            `$${poly([1, 'x'], [a, ''])}=${u * u} \\Rightarrow x=${x0}$. Tekshiruv: $\\sqrt{${u * u}}${diff ? '-' : '+'}\\sqrt{${v * v}}=${c}$ — to'g'ri.`,
            `$${poly([1, 'x'], [a, ''])}=${u * u} \\Rightarrow x=${x0}$. Проверка: $\\sqrt{${u * u}}${diff ? '-' : '+'}\\sqrt{${v * v}}=${c}$ — верно.`,
            `$${poly([1, 'x'], [a, ''])}=${u * u} \\Rightarrow x=${x0}$. Check: $\\sqrt{${u * u}}${diff ? '-' : '+'}\\sqrt{${v * v}}=${c}$ — correct.`,
          ),
        ],
        [
          T(
            `Ildiz ostidagi ifodalar ayirmasi $x$ ga bog'liq emas: $(${poly([1, 'x'], [a, ''])})-(${poly([1, 'x'], [b, ''])})=${a - b}$.`,
            `Разность подкоренных выражений не зависит от $x$: $(${poly([1, 'x'], [a, ''])})-(${poly([1, 'x'], [b, ''])})=${a - b}$.`,
            `The difference of the radicands does not depend on $x$: $(${poly([1, 'x'], [a, ''])})-(${poly([1, 'x'], [b, ''])})=${a - b}$.`,
          ),
          S(`$(P-Q)(P+Q)=P^2-Q^2=${a - b}$, $P${diff ? '-' : '+'}Q=${c}$`),
          T(
            "$P+Q$ va $P-Q$ ni bilib, $P$ ni toping, so'ng $x$ ni.",
            'Зная $P+Q$ и $P-Q$, найдите $P$, затем $x$.',
            'Knowing $P+Q$ and $P-Q$, find $P$ and then $x$.',
          ),
        ],
        `solve(sqrt(x${sN(a)})${diff ? '-' : '+'}sqrt(x${sN(b)})-${c},x)[0]`,
      );
    },
  },
};

/* =====================================================================
 * Exponential inequalities
 * ===================================================================== */
const FLIP: Record<string, string> = { '>': '<', '<': '>', '\\ge': '\\le', '\\le': '\\ge' };
/** b^e as LaTeX number / sympy value */
const pwT = (b: number, e: number) => (e >= 0 ? `${b ** e}` : `\\frac{1}{${b ** -e}}`);
const pwS = (b: number, e: number) => (e >= 0 ? `${b ** e}` : `Rational(1,${b ** -e})`);

const expIneq: SkillDef = {
  id: 'g10-exp-ineq',
  title: T("Ko'rsatkichli tengsizliklar", 'Показательные неравенства', 'Exponential inequalities'),
  theory: T(
    `Ko'rsatkichli tengsizlikni yechish uchun ikkala tomonni bir xil asosga keltiramiz. Agar $a>1$ bo'lsa, $a^{f(x)}>a^{g(x)} \\iff f(x)>g(x)$ (belgi saqlanadi); agar $0<a<1$ bo'lsa, $a^{f(x)}>a^{g(x)} \\iff f(x)<g(x)$ (belgi teskarisiga o'zgaradi). Sonlarni darajaga keltirish: $8=2^3$, $\\frac19=3^{-2}$, $\\frac14=\\left(\\frac12\\right)^2$. Misol: $\\left(\\frac12\\right)^{x-1}\\ge\\frac18=\\left(\\frac12\\right)^3$; asos $<1$, shuning uchun $x-1\\le3$, $x\\le4$. Kvadrat ko'rinishdagi tengsizliklarda $t=a^x>0$ almashtirish qilinadi: $4^x-10\\cdot2^x+16\\le0 \\Rightarrow t^2-10t+16\\le0 \\Rightarrow 2\\le t\\le8 \\Rightarrow 1\\le x\\le3$. Tipik xatolar: asos $1$ dan kichik bo'lganda belgini o'zgartirmaslik; $t>0$ shartini unutish; $a^{x}\\cdot a^{y}$ ni $a^{xy}$ deb yozish.`,
    `Чтобы решить показательное неравенство, приводим обе части к одному основанию. Если $a>1$, то $a^{f(x)}>a^{g(x)} \\iff f(x)>g(x)$ (знак сохраняется); если $0<a<1$, то $a^{f(x)}>a^{g(x)} \\iff f(x)<g(x)$ (знак меняется). Запись чисел степенями: $8=2^3$, $\\frac19=3^{-2}$, $\\frac14=\\left(\\frac12\\right)^2$. Пример: $\\left(\\frac12\\right)^{x-1}\\ge\\frac18=\\left(\\frac12\\right)^3$; основание $<1$, поэтому $x-1\\le3$, $x\\le4$. В неравенствах квадратного вида делают замену $t=a^x>0$: $4^x-10\\cdot2^x+16\\le0 \\Rightarrow t^2-10t+16\\le0 \\Rightarrow 2\\le t\\le8 \\Rightarrow 1\\le x\\le3$. Типичные ошибки: не поменять знак при основании меньше $1$; забыть условие $t>0$; записать $a^{x}\\cdot a^{y}$ как $a^{xy}$.`,
    `To solve an exponential inequality, write both sides with the same base. If $a>1$, then $a^{f(x)}>a^{g(x)} \\iff f(x)>g(x)$ (the sign is kept); if $0<a<1$, then $a^{f(x)}>a^{g(x)} \\iff f(x)<g(x)$ (the sign flips). Rewriting numbers as powers: $8=2^3$, $\\frac19=3^{-2}$, $\\frac14=\\left(\\frac12\\right)^2$. Example: $\\left(\\frac12\\right)^{x-1}\\ge\\frac18=\\left(\\frac12\\right)^3$; the base is $<1$, so $x-1\\le3$, $x\\le4$. Quadratic-type inequalities use $t=a^x>0$: $4^x-10\\cdot2^x+16\\le0 \\Rightarrow t^2-10t+16\\le0 \\Rightarrow 2\\le t\\le8 \\Rightarrow 1\\le x\\le3$. Typical mistakes: not flipping the sign when the base is below $1$; forgetting $t>0$; writing $a^{x}\\cdot a^{y}$ as $a^{xy}$.`,
  ),
  templates: {
    easy: (r) => {
      const b = r.pick([2, 3, 5]);
      const inv = r.int(0, 1) === 1;
      const m = r.int(b === 5 ? -2 : -3, 3);
      const k = r.nz(-5, 5);
      const op = r.pick(['>', '<', '\\ge', '\\le']);
      const e = inv ? -m : m;
      const baseT = inv ? `\\left(\\frac{1}{${b}}\\right)` : String(b);
      const Bs = inv ? `Rational(1,${b})` : String(b);
      const ex = poly([1, 'x'], [k, '']);
      const eff = inv ? (FLIP[op] as string) : op;
      const bound = m - k;
      const least = eff === '>' || eff === '\\ge';
      const delta = eff === '>' ? 1 : eff === '<' ? -1 : 0;
      const ans = bound + delta;
      const w = least
        ? T('eng kichik', 'наименьшее', 'least')
        : T('eng katta', 'наибольшее', 'greatest');
      return num(
        T(
          `$${baseT}^{${ex}} ${op} ${pwT(b, e)}$ tengsizlikning ${w.uz} butun yechimini toping.`,
          `Найдите ${w.ru} целое решение неравенства $${baseT}^{${ex}} ${op} ${pwT(b, e)}$.`,
          `Find the ${w.en} integer solution of $${baseT}^{${ex}} ${op} ${pwT(b, e)}$.`,
        ),
        ans,
        [
          S(`$${pwT(b, e)}=${baseT}^{${m}}$`),
          inv
            ? T(
                `Asos $\\frac{1}{${b}}<1$, belgi o'zgaradi: $${ex} ${eff} ${m}$, $x ${eff} ${bound}$.`,
                `Основание $\\frac{1}{${b}}<1$, знак меняется: $${ex} ${eff} ${m}$, $x ${eff} ${bound}$.`,
                `The base $\\frac{1}{${b}}<1$, so the sign flips: $${ex} ${eff} ${m}$, $x ${eff} ${bound}$.`,
              )
            : T(
                `Asos $${b}>1$, belgi saqlanadi: $${ex} ${eff} ${m}$, $x ${eff} ${bound}$.`,
                `Основание $${b}>1$, знак сохраняется: $${ex} ${eff} ${m}$, $x ${eff} ${bound}$.`,
                `The base $${b}>1$, so the sign is kept: $${ex} ${eff} ${m}$, $x ${eff} ${bound}$.`,
              ),
          T(
            `${w.uz[0]?.toUpperCase()}${w.uz.slice(1)} butun yechim: $${ans}$.`,
            `${w.ru[0]?.toUpperCase()}${w.ru.slice(1)} целое решение: $${ans}$.`,
            `The ${w.en} integer solution: $${ans}$.`,
          ),
        ],
        [
          T(
            `O'ng tomon $${pwT(b, e)}$ ni $${baseT}$ ning darajasi ko'rinishida yozing.`,
            `Запишите правую часть $${pwT(b, e)}$ как степень $${baseT}$.`,
            `Write the right side $${pwT(b, e)}$ as a power of $${baseT}$.`,
          ),
          T(
            `$${pwT(b, e)}=${baseT}^{${m}}$; asos $${inv ? `\\frac{1}{${b}}<1` : `${b}>1`}$ — belgi ${inv ? "o'zgaradi" : 'saqlanadi'}.`,
            `$${pwT(b, e)}=${baseT}^{${m}}$; основание $${inv ? `\\frac{1}{${b}}<1` : `${b}>1`}$ — знак ${inv ? 'меняется' : 'сохраняется'}.`,
            `$${pwT(b, e)}=${baseT}^{${m}}$; the base is $${inv ? `\\frac{1}{${b}}<1` : `${b}>1`}$ — the sign is ${inv ? 'flipped' : 'kept'}.`,
          ),
          T(
            `$${ex} ${eff} ${m}$ — ${op === '<' || op === '>' ? "qat'iy tengsizlikda chegara kirmaydi" : 'chegara ham kiradi'}.`,
            `$${ex} ${eff} ${m}$ — ${op === '<' || op === '>' ? 'при строгом неравенстве граница не входит' : 'граница входит'}.`,
            `$${ex} ${eff} ${m}$ — ${op === '<' || op === '>' ? 'for a strict inequality the boundary is excluded' : 'the boundary is included'}.`,
          ),
        ],
        `log(${pwS(b, e)},${Bs})-${pN(k)}${sN(delta)}`,
      );
    },
    medium: (r) => {
      const b = r.pick([2, 3, 5]);
      const [lo, hi] = b === 2 ? [-4, 5] : b === 3 ? [-3, 4] : [-2, 3];
      const e1 = r.int(lo, hi - 1);
      const e2 = r.int(e1 + 1, hi);
      const inv = r.int(0, 1) === 1;
      const k = r.nz(-4, 4);
      let lC = r.int(0, 1) === 1;
      const rC = r.int(0, 1) === 1;
      if (e2 - e1 === 1 && !rC) lC = true;
      const closed = (lC ? 1 : 0) + (rC ? 1 : 0);
      const cnt = e2 - e1 - 1 + closed;
      const baseT = inv ? `\\left(\\frac{1}{${b}}\\right)` : String(b);
      const Bs = inv ? `Rational(1,${b})` : String(b);
      const ex = poly([1, 'x'], [k, '']);
      const o1 = lC ? '\\le' : '<';
      const o2 = rC ? '\\le' : '<';
      const shown = `${pwT(b, e1)} ${o1} ${baseT}^{${ex}} ${o2} ${pwT(b, e2)}`;
      const a1 = inv ? -e1 : e1;
      const a2 = inv ? -e2 : e2;
      const xl = (inv ? -e2 : e1) - k;
      const xh = (inv ? -e1 : e2) - k;
      const cl = inv ? rC : lC;
      const ch = inv ? lC : rC;
      const iv = (s: string) => `${cl ? '[' : '('}${xl}${s} ${xh}${ch ? ']' : ')'}`;
      return num(
        T(
          `$${shown}$ qo'sh tengsizlikning nechta butun yechimi bor?`,
          `Сколько целых решений имеет двойное неравенство $${shown}$?`,
          `How many integer solutions does $${shown}$ have?`,
        ),
        cnt,
        [
          S(`$${pwT(b, e1)}=${baseT}^{${a1}},\\ ${pwT(b, e2)}=${baseT}^{${a2}}$`),
          inv
            ? T(
                `Asos $<1$, belgilar teskari: $${a2} ${o2} ${ex} ${o1} ${a1}$, ya'ni $x\\in${iv(';')}$.`,
                `Основание $<1$, знаки меняются: $${a2} ${o2} ${ex} ${o1} ${a1}$, т.е. $x\\in${iv(';')}$.`,
                `The base is $<1$, so the signs flip: $${a2} ${o2} ${ex} ${o1} ${a1}$, i.e. $x\\in${iv(',')}$.`,
              )
            : T(
                `Asos $>1$: $${a1} ${o1} ${ex} ${o2} ${a2}$, ya'ni $x\\in${iv(';')}$.`,
                `Основание $>1$: $${a1} ${o1} ${ex} ${o2} ${a2}$, т.е. $x\\in${iv(';')}$.`,
                `The base is $>1$: $${a1} ${o1} ${ex} ${o2} ${a2}$, i.e. $x\\in${iv(',')}$.`,
              ),
          T(
            `Bu oraliqdagi butun sonlar soni: $${cnt}$.`,
            `Количество целых чисел в этом промежутке: $${cnt}$.`,
            `Number of integers in this interval: $${cnt}$.`,
          ),
        ],
        [
          T(
            `Chegaralar $${pwT(b, e1)}$ va $${pwT(b, e2)}$ ni $${baseT}$ ning darajalari ko'rinishida yozing.`,
            `Запишите границы $${pwT(b, e1)}$ и $${pwT(b, e2)}$ как степени $${baseT}$.`,
            `Write the bounds $${pwT(b, e1)}$ and $${pwT(b, e2)}$ as powers of $${baseT}$.`,
          ),
          T(
            `Ular $${baseT}^{${a1}}$ va $${baseT}^{${a2}}$; ${inv ? 'asos $1$ dan kichik — tengsizlik belgilari teskari bo‘ladi' : 'asos $1$ dan katta — belgilar saqlanadi'}.`,
            `Это $${baseT}^{${a1}}$ и $${baseT}^{${a2}}$; ${inv ? 'основание меньше $1$ — знаки неравенства меняются' : 'основание больше $1$ — знаки сохраняются'}.`,
            `They are $${baseT}^{${a1}}$ and $${baseT}^{${a2}}$; ${inv ? 'the base is less than $1$, so the signs reverse' : 'the base exceeds $1$, so the signs are kept'}.`,
          ),
          T(
            `${inv ? `$${a2} ${o2} ${ex} ${o1} ${a1}$` : `$${a1} ${o1} ${ex} ${o2} ${a2}$`} — qaysi chegaralar kirishini ($\\le$) kuzating.`,
            `${inv ? `$${a2} ${o2} ${ex} ${o1} ${a1}$` : `$${a1} ${o1} ${ex} ${o2} ${a2}$`} — следите, какие концы входят ($\\le$).`,
            `${inv ? `$${a2} ${o2} ${ex} ${o1} ${a1}$` : `$${a1} ${o1} ${ex} ${o2} ${a2}$`} — track which endpoints are included ($\\le$).`,
          ),
        ],
        `Abs(log(${pwS(b, e2)},${Bs})-log(${pwS(b, e1)},${Bs}))-1+${closed}`,
      );
    },
    hard: (r) => {
      const B = r.pick([2, 3]);
      const p = r.int(0, B === 2 ? 3 : 2);
      const strict = r.int(0, 1) === 1;
      const q = p + r.int(strict ? 2 : 1, 3);
      const Ssum = B ** p + B ** q;
      const P = B ** (p + q);
      const op = strict ? '<' : '\\le';
      const cnt = strict ? q - p - 1 : q - p + 1;
      const e = `${B * B}^x-${Ssum}\\cdot${B}^x+${P} ${op} 0`;
      return num(
        T(
          `$${e}$ tengsizlikning nechta butun yechimi bor?`,
          `Сколько целых решений имеет неравенство $${e}$?`,
          `How many integer solutions does $${e}$ have?`,
        ),
        cnt,
        [
          T(
            `$${B * B}^x=(${B}^x)^2$. $t=${B}^x>0$: $t^2-${cv(Ssum, 't')}+${P} ${op} 0$, ildizlar $t_1=${B ** p}$, $t_2=${B ** q}$.`,
            `$${B * B}^x=(${B}^x)^2$. Пусть $t=${B}^x>0$: $t^2-${cv(Ssum, 't')}+${P} ${op} 0$, корни $t_1=${B ** p}$, $t_2=${B ** q}$.`,
            `$${B * B}^x=(${B}^x)^2$. Let $t=${B}^x>0$: $t^2-${cv(Ssum, 't')}+${P} ${op} 0$ with roots $t_1=${B ** p}$, $t_2=${B ** q}$.`,
          ),
          S(
            `$${B ** p} ${op} ${B}^x ${op} ${B ** q} \\iff ${B}^{${p}} ${op} ${B}^x ${op} ${B}^{${q}} \\iff ${p} ${op} x ${op} ${q}$`,
          ),
          T(
            `Butun yechimlar soni: $${cnt}$.`,
            `Число целых решений: $${cnt}$.`,
            `Number of integer solutions: $${cnt}$.`,
          ),
        ],
        [
          T(
            `$${B * B}^x$ ni $${B}^x$ orqali ifodalang: $${B * B}^x=(${B}^x)^2$.`,
            `Выразите $${B * B}^x$ через $${B}^x$: $${B * B}^x=(${B}^x)^2$.`,
            `Express $${B * B}^x$ through $${B}^x$: $${B * B}^x=(${B}^x)^2$.`,
          ),
          T(
            `$t=${B}^x$: $t^2-${cv(Ssum, 't')}+${P} ${op} 0$; Viyet bo'yicha ildizlar yig'indisi $${Ssum}$, ko'paytmasi $${P}$.`,
            `$t=${B}^x$: $t^2-${cv(Ssum, 't')}+${P} ${op} 0$; по Виету сумма корней $${Ssum}$, произведение $${P}$.`,
            `$t=${B}^x$: $t^2-${cv(Ssum, 't')}+${P} ${op} 0$; by Vieta the roots add up to $${Ssum}$ and multiply to $${P}$.`,
          ),
          T(
            `$${B ** p} ${op} t ${op} ${B ** q}$ — ularni $${B}$ ning darajasi sifatida yozing.`,
            `$${B ** p} ${op} t ${op} ${B ** q}$ — запишите границы как степени $${B}$.`,
            `$${B ** p} ${op} t ${op} ${B ** q}$ — write the bounds as powers of $${B}$.`,
          ),
        ],
        `(lambda t: Max(*t)-Min(*t)${strict ? '-1' : '+1'})(solve((${B}**x)**2-${Ssum}*${B}**x+${P},x))`,
      );
    },
  },
};

/* =====================================================================
 * Dihedral angles and distances
 * ===================================================================== */
const dihedral: SkillDef = {
  id: 'g10-dihedral',
  title: T(
    'Ikki yoqli burchak va masofalar',
    'Двугранный угол и расстояния',
    'Dihedral angles and distances',
  ),
  theory: T(
    `Ikki yoqli burchak — umumiy qirraga ega ikki yarim tekislikdan hosil bo'lgan figura. U chiziqli burchagi bilan o'lchanadi: qirraning bitta nuqtasidan har bir yoqda qirraga perpendikulyar nurlar o'tkaziladi. Nuqtadan tekislikkacha masofa — perpendikulyar uzunligi. Uch perpendikulyar haqidagi teorema: $SA\\perp(ABC)$ va $AH\\perp BC$ bo'lsa, $SH\\perp BC$; demak $\\angle SHA$ — $BC$ qirrali ikki yoqli burchakning chiziqli burchagi. Yoqdagi $M$ nuqta qirradan $m$ masofada bo'lsa, u ikkinchi yoq tekisligidan $m\\sin\\alpha$ masofada yotadi. Misol: $SA\\perp(ABC)$, $\\angle C=90^\\circ$, $SA=4$, $AC=3$; u holda $SC\\perp BC$, $SC=5$, $\\operatorname{tg}\\varphi=\\frac43$. Muntazam piramidada asosdagi ikki yoqli burchak uchun $\\operatorname{tg}\\varphi=\\frac{h}{r}$ ($r$ — asosga ichki chizilgan aylana radiusi). Tipik xato: qirraga perpendikulyar bo'lmagan to'g'ri chiziqlar orasidagi burchakni chiziqli burchak deb olish.`,
    `Двугранный угол — фигура из двух полуплоскостей с общей границей (ребром). Он измеряется линейным углом: из одной точки ребра в каждой грани проводят лучи, перпендикулярные ребру. Расстояние от точки до плоскости — длина перпендикуляра. Теорема о трёх перпендикулярах: если $SA\\perp(ABC)$ и $AH\\perp BC$, то $SH\\perp BC$; значит $\\angle SHA$ — линейный угол двугранного угла при ребре $BC$. Если точка $M$ грани удалена от ребра на $m$, то до плоскости другой грани — на $m\\sin\\alpha$. Пример: $SA\\perp(ABC)$, $\\angle C=90^\\circ$, $SA=4$, $AC=3$; тогда $SC\\perp BC$, $SC=5$, $\\operatorname{tg}\\varphi=\\frac43$. В правильной пирамиде для угла при основании $\\operatorname{tg}\\varphi=\\frac{h}{r}$ ($r$ — радиус вписанной в основание окружности). Типичная ошибка: принять за линейный угол угол между прямыми, не перпендикулярными ребру.`,
    `A dihedral angle is formed by two half-planes with a common edge. It is measured by its plane (linear) angle: from one point of the edge draw, in each face, a ray perpendicular to the edge. The distance from a point to a plane is the length of the perpendicular. Theorem of three perpendiculars: if $SA\\perp(ABC)$ and $AH\\perp BC$, then $SH\\perp BC$, so $\\angle SHA$ is the plane angle of the dihedral angle at edge $BC$. If a point $M$ of one face is at distance $m$ from the edge, its distance to the other face’s plane is $m\\sin\\alpha$. Example: $SA\\perp(ABC)$, $\\angle C=90^\\circ$, $SA=4$, $AC=3$; then $SC\\perp BC$, $SC=5$, $\\tan\\varphi=\\frac43$. In a regular pyramid the dihedral angle at the base satisfies $\\tan\\varphi=\\frac{h}{r}$ ($r$ is the inradius of the base). Typical mistake: taking the angle between lines that are not perpendicular to the edge.`,
  ),
  templates: {
    easy: (r) => {
      const al = r.pick([30, 150, 90, 30]);
      const findD = r.int(0, 2) > 0 || al === 90;
      if (findD) {
        const m = al === 90 ? r.int(2, 25) : 2 * r.int(1, 20);
        const d = al === 90 ? m : m / 2;
        return num(
          T(
            `Ikki yoqli burchak $${al}${D}$ ga teng. Uning bir yog'idagi $M$ nuqta qirradan ${m} sm masofada. $M$ dan ikkinchi yoq tekisligigacha masofani toping (sm).`,
            `Двугранный угол равен $${al}${D}$. Точка $M$ одной грани удалена от ребра на ${m} см. Найдите расстояние от $M$ до плоскости другой грани (в см).`,
            `A dihedral angle equals $${al}${D}$. A point $M$ on one face is ${m} cm from the edge. Find the distance from $M$ to the plane of the other face (in cm).`,
          ),
          d,
          [
            T(
              `$MK\\perp$ qirra, $MH\\perp$ tekislik. Uch perpendikulyar teoremasiga ko'ra $HK\\perp$ qirra, $\\angle MKH$ — chiziqli burchak${al === 150 ? ' (yoki unga qo‘shni)' : ''}.`,
              `$MK\\perp$ ребру, $MH\\perp$ плоскости. По теореме о трёх перпендикулярах $HK\\perp$ ребру, $\\angle MKH$ — линейный угол${al === 150 ? ' (или смежный с ним)' : ''}.`,
              `$MK\\perp$ edge, $MH\\perp$ plane. By the three perpendiculars theorem $HK\\perp$ edge, so $\\angle MKH$ is the plane angle${al === 150 ? ' (or its supplement)' : ''}.`,
            ),
            S(`$MH=MK\\sin${al}${D}=${m}\\cdot${al === 90 ? '1' : '\\frac12'}=${d}$`),
          ],
          [
            T(
              `Qirraga $MK=${m}$ va ikkinchi yoqqa $MH$ perpendikulyarlarni tushiring: $\\angle MKH$ — $${al}${D}$ li chiziqli burchak${al === 150 ? ' (yoki unga qo‘shni $30^\\circ$)' : ''}.`,
              `Опустите перпендикуляры $MK=${m}$ на ребро и $MH$ на другую грань: $\\angle MKH$ — линейный угол $${al}${D}$${al === 150 ? ' (или смежный $30^\\circ$)' : ''}.`,
              `Drop $MK=${m}$ to the edge and $MH$ to the other face: $\\angle MKH$ is the $${al}${D}$ plane angle${al === 150 ? ' (or its supplement $30^\\circ$)' : ''}.`,
            ),
            T(
              `$MKH$ — to'g'ri burchakli uchburchak, gipotenuza $MK=${m}$: $MH=MK\\sin${al}${D}$.`,
              `$MKH$ — прямоугольный треугольник с гипотенузой $MK=${m}$: $MH=MK\\sin${al}${D}$.`,
              `$MKH$ is a right triangle with hypotenuse $MK=${m}$: $MH=MK\\sin${al}${D}$.`,
            ),
            S(`$MH=${m}\\cdot\\sin${al}${D}$, $\\sin${al}${D}=${al === 90 ? '1' : '\\frac12'}$`),
          ],
          `${m}*sin(pi*${al}/180)`,
        );
      }
      const d = r.int(1, 20);
      return num(
        T(
          `$${al}${D}$ li ikki yoqli burchakning bir yog'idagi $M$ nuqta ikkinchi yoq tekisligidan ${d} sm masofada. $M$ dan qirragacha masofani toping (sm).`,
          `Точка $M$ одной грани двугранного угла $${al}${D}$ удалена от плоскости другой грани на ${d} см. Найдите расстояние от $M$ до ребра (в см).`,
          `A point $M$ on one face of a $${al}${D}$ dihedral angle is ${d} cm from the plane of the other face. Find the distance from $M$ to the edge (in cm).`,
        ),
        2 * d,
        [
          T(
            `$MH=MK\\sin${al}${D}$, bunda $MK$ — qirragacha masofa.`,
            `$MH=MK\\sin${al}${D}$, где $MK$ — расстояние до ребра.`,
            `$MH=MK\\sin${al}${D}$, where $MK$ is the distance to the edge.`,
          ),
          S(`$MK=\\frac{${d}}{\\sin${al}${D}}=\\frac{${d}}{1/2}=${2 * d}$`),
        ],
        [
          T(
            `$MKH$ to'g'ri burchakli uchburchakda $MH=${d}$ — $${al}${D}$ li chiziqli burchak qarshisidagi katet, $MK$ — gipotenuza.`,
            `В прямоугольном треугольнике $MKH$ катет $MH=${d}$ лежит против линейного угла $${al}${D}$, $MK$ — гипотенуза.`,
            `In the right triangle $MKH$ the leg $MH=${d}$ is opposite the $${al}${D}$ plane angle; $MK$ is the hypotenuse.`,
          ),
          S(`$MH=MK\\sin${al}${D} \\Rightarrow MK=\\frac{${d}}{\\sin${al}${D}}$`),
          S(`$\\sin${al}${D}=\\frac12$`),
        ],
        `${d}/sin(pi*${al}/180)`,
      );
    },
    medium: (r) => {
      const [t0, t1, t2] = r.pick(TRI);
      const k = r.int(1, 3);
      const h = t0 * k;
      const p = t1 * k;
      const hyp = t2 * k;
      const v = r.int(0, 2);
      if (v === 1)
        return num(
          T(
            `$ABC$ uchburchakda $\\angle C=90${D}$, $SA\\perp(ABC)$, $SA=${h}$, $AC=${p}$. $BC$ qirrali $SBCA$ ikki yoqli burchak tangensini toping.`,
            `В треугольнике $ABC$ $\\angle C=90${D}$, $SA\\perp(ABC)$, $SA=${h}$, $AC=${p}$. Найдите тангенс двугранного угла $SBCA$ при ребре $BC$.`,
            `In triangle $ABC$, $\\angle C=90${D}$, $SA\\perp(ABC)$, $SA=${h}$, $AC=${p}$. Find the tangent of the dihedral angle $SBCA$ at edge $BC$.`,
          ),
          h / p,
          [
            T(
              `$AC\\perp BC$ va $SA\\perp(ABC)$ — uch perpendikulyar teoremasiga ko'ra $SC\\perp BC$; demak $\\angle SCA$ — chiziqli burchak.`,
              `$AC\\perp BC$ и $SA\\perp(ABC)$ — по теореме о трёх перпендикулярах $SC\\perp BC$; значит $\\angle SCA$ — линейный угол.`,
              `$AC\\perp BC$ and $SA\\perp(ABC)$, so by the three perpendiculars theorem $SC\\perp BC$; hence $\\angle SCA$ is the plane angle.`,
            ),
            S(`$\\operatorname{tg}\\angle SCA=\\frac{SA}{AC}=${fr(h, p)}$`),
          ],
          [
            T(
              `Chiziqli burchak uchun ikkala yoqda $BC$ ga perpendikulyarlar kerak: asosda $AC\\perp BC$, $AC=${p}$.`,
              `Для линейного угла нужны перпендикуляры к $BC$ в обеих гранях: в основании $AC\\perp BC$, $AC=${p}$.`,
              `The plane angle needs perpendiculars to $BC$ in both faces: in the base $AC\\perp BC$, $AC=${p}$.`,
            ),
            T(
              `$SA=${h}$ — perpendikulyar, uch perpendikulyar teoremasiga ko'ra $SC\\perp BC$: chiziqli burchak $\\angle SCA$.`,
              `$SA=${h}$ — перпендикуляр; по теореме о трёх перпендикулярах $SC\\perp BC$: линейный угол $\\angle SCA$.`,
              `$SA=${h}$ is a perpendicular; by the three perpendiculars theorem $SC\\perp BC$: the plane angle is $\\angle SCA$.`,
            ),
            T(
              `$SAC$ uchburchakda $A$ — to'g'ri burchak: $\\operatorname{tg}\\angle SCA=\\frac{SA}{AC}=\\frac{${h}}{${p}}$.`,
              `В треугольнике $SAC$ угол $A$ прямой: $\\operatorname{tg}\\angle SCA=\\frac{SA}{AC}=\\frac{${h}}{${p}}$.`,
              `In triangle $SAC$ the angle at $A$ is right: $\\tan\\angle SCA=\\frac{SA}{AC}=\\frac{${h}}{${p}}$.`,
            ),
          ],
          `Rational(${h},${p})`,
          fracPlain(h, p),
        );
      const rect = v === 2;
      return num(
        rect
          ? T(
              `$ABCD$ — to'g'ri to'rtburchak, $SA\\perp(ABCD)$, $SA=${h}$, $AD=${p}$. $S$ nuqtadan $CD$ to'g'ri chiziqqacha masofani toping.`,
              `$ABCD$ — прямоугольник, $SA\\perp(ABCD)$, $SA=${h}$, $AD=${p}$. Найдите расстояние от $S$ до прямой $CD$.`,
              `$ABCD$ is a rectangle, $SA\\perp(ABCD)$, $SA=${h}$, $AD=${p}$. Find the distance from $S$ to the line $CD$.`,
            )
          : T(
              `$ABC$ uchburchakda $\\angle C=90${D}$, $SA\\perp(ABC)$, $SA=${h}$, $AC=${p}$. $S$ nuqtadan $BC$ to'g'ri chiziqqacha masofani toping.`,
              `В треугольнике $ABC$ $\\angle C=90${D}$, $SA\\perp(ABC)$, $SA=${h}$, $AC=${p}$. Найдите расстояние от $S$ до прямой $BC$.`,
              `In triangle $ABC$, $\\angle C=90${D}$, $SA\\perp(ABC)$, $SA=${h}$, $AC=${p}$. Find the distance from $S$ to the line $BC$.`,
            ),
        hyp,
        [
          T(
            `$${rect ? 'AD\\perp CD' : 'AC\\perp BC'}$ va $SA$ — perpendikulyar, demak $${rect ? 'SD\\perp CD' : 'SC\\perp BC'}$ (uch perpendikulyar teoremasi). Izlangan masofa — $${rect ? 'SD' : 'SC'}$.`,
            `$${rect ? 'AD\\perp CD' : 'AC\\perp BC'}$ и $SA$ — перпендикуляр, значит $${rect ? 'SD\\perp CD' : 'SC\\perp BC'}$ (теорема о трёх перпендикулярах). Искомое расстояние — $${rect ? 'SD' : 'SC'}$.`,
            `$${rect ? 'AD\\perp CD' : 'AC\\perp BC'}$ and $SA$ is a perpendicular, so $${rect ? 'SD\\perp CD' : 'SC\\perp BC'}$ (three perpendiculars). The distance is $${rect ? 'SD' : 'SC'}$.`,
          ),
          S(`$${rect ? 'SD' : 'SC'}=\\sqrt{${h}^2+${p}^2}=\\sqrt{${h * h + p * p}}=${hyp}$`),
        ],
        [
          T(
            `Nuqtadan to'g'ri chiziqqacha masofa — perpendikulyar uzunligi. Asosda $${rect ? 'AD\\perp CD' : 'AC\\perp BC'}$, $${rect ? 'AD' : 'AC'}=${p}$.`,
            `Расстояние от точки до прямой — длина перпендикуляра. В основании $${rect ? 'AD\\perp CD' : 'AC\\perp BC'}$, $${rect ? 'AD' : 'AC'}=${p}$.`,
            `The distance from a point to a line is the length of the perpendicular. In the base $${rect ? 'AD\\perp CD' : 'AC\\perp BC'}$, $${rect ? 'AD' : 'AC'}=${p}$.`,
          ),
          T(
            `Uch perpendikulyar teoremasi: $${rect ? 'SD\\perp CD' : 'SC\\perp BC'}$, ya'ni masofa — $SA=${h}$ va $${rect ? 'AD' : 'AC'}=${p}$ katetli uchburchak gipotenuzasi $${rect ? 'SD' : 'SC'}$.`,
            `По теореме о трёх перпендикулярах $${rect ? 'SD\\perp CD' : 'SC\\perp BC'}$, т. е. расстояние — гипотенуза $${rect ? 'SD' : 'SC'}$ треугольника с катетами $SA=${h}$ и $${rect ? 'AD' : 'AC'}=${p}$.`,
            `By the three perpendiculars theorem $${rect ? 'SD\\perp CD' : 'SC\\perp BC'}$, so the distance is the hypotenuse $${rect ? 'SD' : 'SC'}$ of the triangle with legs $SA=${h}$ and $${rect ? 'AD' : 'AC'}=${p}$.`,
          ),
          S(`$${rect ? 'SD' : 'SC'}^2=${h}^2+${p}^2=${h * h + p * p}$`),
        ],
        `sqrt(${h}**2+${p}**2)`,
      );
    },
    hard: (r) => {
      const [t0, t1, t2] = r.pick(TRI);
      const k = r.int(1, 3);
      const rr = t0 * k;
      const h = t1 * k;
      const c = t2 * k;
      const a = 2 * rr;
      const v = r.int(0, 2);
      const what = [
        T(
          'asos markazi $O$ dan yon yoqqacha masofani',
          'расстояние от центра основания $O$ до боковой грани',
          'distance from the centre $O$ of the base to a lateral face',
        ),
        T(
          'asosdagi ikki yoqli burchak kosinusini',
          'косинус двугранного угла при основании',
          'cosine of the dihedral angle at the base',
        ),
        T('yon sirt yuzini', 'площадь боковой поверхности', 'lateral surface area'),
      ][v] as Localized;
      const [an, ad] = [
        [rr * h, c],
        [rr, c],
        [2 * a * c, 1],
      ][v] as [number, number];
      const steps = [
        T(
          `$M$ — $CD$ o'rtasi: $OM=${rr}$, $SO=${h}$, apofema $SM=\\sqrt{${rr}^2+${h}^2}=${c}$; $\\angle SMO$ — asosdagi chiziqli burchak.`,
          `$M$ — середина $CD$: $OM=${rr}$, $SO=${h}$, апофема $SM=\\sqrt{${rr}^2+${h}^2}=${c}$; $\\angle SMO$ — линейный угол при основании.`,
          `$M$ is the midpoint of $CD$: $OM=${rr}$, $SO=${h}$, slant height $SM=\\sqrt{${rr}^2+${h}^2}=${c}$; $\\angle SMO$ is the plane angle at the base.`,
        ),
        [
          T(
            `$CD\\perp(SOM)$, shuning uchun $SM$ ga perpendikulyar $OH$ — yoqqacha masofa: $OH=\\frac{OM\\cdot SO}{SM}=\\frac{${rr}\\cdot${h}}{${c}}=${frac(an, ad)}$.`,
            `$CD\\perp(SOM)$, поэтому перпендикуляр $OH$ к $SM$ — расстояние до грани: $OH=\\frac{OM\\cdot SO}{SM}=\\frac{${rr}\\cdot${h}}{${c}}=${frac(an, ad)}$.`,
            `$CD\\perp(SOM)$, so the perpendicular $OH$ to $SM$ is the distance to the face: $OH=\\frac{OM\\cdot SO}{SM}=\\frac{${rr}\\cdot${h}}{${c}}=${frac(an, ad)}$.`,
          ),
          S(`$\\cos\\angle SMO=\\frac{OM}{SM}=${fr(rr, c)}$`),
          S(`$S_{\\text{yon}}=\\frac12\\cdot P\\cdot SM=\\frac12\\cdot${4 * a}\\cdot${c}=${an}$`),
        ][v] as Localized,
      ];
      const verify = [
        `${rr}*${h}/sqrt(${rr}**2+${h}**2)`,
        `${rr}/sqrt(${rr}**2+${h}**2)`,
        `2*${a}*sqrt(${rr}**2+${h}**2)`,
      ][v] as string;
      return num(
        T(
          `Muntazam to'rtburchakli $SABCD$ piramidada asos tomoni ${a}, balandligi ${h}. Piramidaning ${what.uz} toping.`,
          `В правильной четырёхугольной пирамиде $SABCD$ сторона основания ${a}, высота ${h}. Найдите ${what.ru} пирамиды.`,
          `A regular square pyramid $SABCD$ has base side ${a} and height ${h}. Find the ${what.en}.`,
        ),
        an / ad,
        steps,
        [
          T(
            `Asos markazi $O$ va $CD$ tomon o'rtasi $M$ ni tutashtiring: $OM=\\frac{${a}}{2}$, $SO=${h}$.`,
            `Соедините центр основания $O$ с серединой $M$ стороны $CD$: $OM=\\frac{${a}}{2}$, $SO=${h}$.`,
            `Join the base centre $O$ to the midpoint $M$ of $CD$: $OM=\\frac{${a}}{2}$, $SO=${h}$.`,
          ),
          T(
            `$SOM$ — to'g'ri burchakli uchburchak: apofema $SM=\\sqrt{${rr}^2+${h}^2}$.`,
            `$SOM$ — прямоугольный треугольник: апофема $SM=\\sqrt{${rr}^2+${h}^2}$.`,
            `$SOM$ is a right triangle: the slant height is $SM=\\sqrt{${rr}^2+${h}^2}$.`,
          ),
          [
            T(
              `$SM=${c}$; masofa — $SOM$ ning gipotenuzaga tushirilgan balandligi: $OH=\\frac{OM\\cdot SO}{SM}$.`,
              `$SM=${c}$; расстояние — высота треугольника $SOM$ к гипотенузе: $OH=\\frac{OM\\cdot SO}{SM}$.`,
              `$SM=${c}$; the distance is the altitude of $SOM$ to the hypotenuse: $OH=\\frac{OM\\cdot SO}{SM}$.`,
            ),
            T(
              `$SM=${c}$; $\\cos\\angle SMO=\\frac{OM}{SM}$ — yopishgan katet gipotenuzaga nisbati.`,
              `$SM=${c}$; $\\cos\\angle SMO=\\frac{OM}{SM}$ — прилежащий катет к гипотенузе.`,
              `$SM=${c}$; $\\cos\\angle SMO=\\frac{OM}{SM}$ — adjacent over hypotenuse.`,
            ),
            T(
              `$SM=${c}$; yon sirt — to'rtta teng uchburchak: $S=4\\cdot\\frac12\\cdot${a}\\cdot SM$.`,
              `$SM=${c}$; боковая поверхность — четыре равных треугольника: $S=4\\cdot\\frac12\\cdot${a}\\cdot SM$.`,
              `$SM=${c}$; the lateral surface is four congruent triangles: $S=4\\cdot\\frac12\\cdot${a}\\cdot SM$.`,
            ),
          ][v] as Localized,
        ],
        verify,
        fracPlain(an, ad),
      );
    },
  },
};

/* =====================================================================
 * Correlation and association
 * ===================================================================== */
const CORR = [
  opt('kuchli musbat', 'сильная положительная', 'strong positive'),
  opt("o'rtacha musbat", 'умеренная положительная', 'moderate positive'),
  opt(
    "kuchsiz yoki chiziqli bog'liqlik yo'q",
    'слабая или линейной связи нет',
    'weak or no linear association',
  ),
  opt("o'rtacha manfiy", 'умеренная отрицательная', 'moderate negative'),
  opt('kuchli manfiy', 'сильная отрицательная', 'strong negative'),
];
const CTX = [
  T(
    "o'qishga sarflangan soat va test bali",
    'часы подготовки и балл за тест',
    'hours of study and test score',
  ),
  T(
    'havo harorati va isitish xarajati',
    'температура воздуха и расходы на отопление',
    'air temperature and heating cost',
  ),
  T("bo'y va oyoq kiyim o'lchami", 'рост и размер обуви', 'height and shoe size'),
  T('avtomobil yoshi va narxi', 'возраст автомобиля и его цена', 'age of a car and its price'),
  T(
    'kunlik qadamlar soni va uyqu soati',
    'число шагов за день и часы сна',
    'daily steps and hours of sleep',
  ),
  T('reklama xarajati va sotuvlar', 'расходы на рекламу и продажи', 'advertising spend and sales'),
  T("telefonda o'tkazilgan vaqt va baho", 'время в телефоне и оценка', 'screen time and grade'),
  T(
    'balandlik va havo bosimi',
    'высота над уровнем моря и давление воздуха',
    'altitude and air pressure',
  ),
];
/** Sympy helper: A = mean, M = deviations, D = dot product of 5-element lists. */
const stat = (X: number[], Y: number[], body: string) =>
  `(lambda X,Y: (lambda A: (lambda M,D: ${body})(lambda p: [v-A(p) for v in p], lambda u,w: u[0]*w[0]+u[1]*w[1]+u[2]*w[2]+u[3]*w[3]+u[4]*w[4]))(lambda p: (p[0]+p[1]+p[2]+p[3]+p[4])/S(5)))([${X.join(',')}],[${Y.join(',')}])`;
const list = (a: number[]) => a.join(',\\ ');

const correlation: SkillDef = {
  id: 'g10-correlation',
  title: T(
    "Korrelyatsiya va bog'liqlik",
    'Корреляция и зависимость',
    'Correlation and association',
  ),
  theory: T(
    `Ikki miqdor orasidagi chiziqli bog'liqlikni Pirson korrelyatsiya koeffitsiyenti o'lchaydi: $r=\\frac{\\sum(x-\\bar x)(y-\\bar y)}{\\sqrt{\\sum(x-\\bar x)^2\\cdot\\sum(y-\\bar y)^2}}$, $-1\\le r\\le1$. Ishora yo'nalishni ko'rsatadi: $r>0$ — biri o'sganda ikkinchisi ham o'sadi, $r<0$ — kamayadi. Kuch: $|r|\\ge0{,}7$ — kuchli, $0{,}3\\le|r|<0{,}7$ — o'rtacha, $|r|<0{,}3$ — kuchsiz (chiziqli bog'liqlik deyarli yo'q). Eng kichik kvadratlar usulidagi regressiya to'g'ri chizig'i $y=bx+a$: $b=\\frac{\\sum(x-\\bar x)(y-\\bar y)}{\\sum(x-\\bar x)^2}$, $a=\\bar y-b\\bar x$. Misol: $x$: $1,2,3,4,5$; $y$: $2,4,5,4,5$. $\\bar x=3$, $\\bar y=4$, $S_{xy}=6$, $S_{xx}=10$, $S_{yy}=6$; $r=\\frac{6}{\\sqrt{60}}\\approx0{,}77$, $b=0{,}6$, $a=2{,}2$. Tipik xatolar: korrelyatsiyani sabab-oqibat deb tushunish; $r$ ni regressiya qiyaligi $b$ bilan adashtirish; $|r|$ kichik bo'lsa, umuman bog'liqlik yo'q deb o'ylash (u nochiziqli bo'lishi mumkin).`,
    `Линейную связь двух величин измеряет коэффициент корреляции Пирсона: $r=\\frac{\\sum(x-\\bar x)(y-\\bar y)}{\\sqrt{\\sum(x-\\bar x)^2\\cdot\\sum(y-\\bar y)^2}}$, $-1\\le r\\le1$. Знак показывает направление: $r>0$ — при росте одной величины другая растёт, $r<0$ — убывает. Сила: $|r|\\ge0{,}7$ — сильная, $0{,}3\\le|r|<0{,}7$ — умеренная, $|r|<0{,}3$ — слабая (линейной связи почти нет). Прямая регрессии по методу наименьших квадратов $y=bx+a$: $b=\\frac{\\sum(x-\\bar x)(y-\\bar y)}{\\sum(x-\\bar x)^2}$, $a=\\bar y-b\\bar x$. Пример: $x$: $1,2,3,4,5$; $y$: $2,4,5,4,5$. $\\bar x=3$, $\\bar y=4$, $S_{xy}=6$, $S_{xx}=10$, $S_{yy}=6$; $r=\\frac{6}{\\sqrt{60}}\\approx0{,}77$, $b=0{,}6$, $a=2{,}2$. Типичные ошибки: считать корреляцию причинно-следственной связью; путать $r$ с наклоном $b$; при малом $|r|$ считать, что связи нет вовсе (она может быть нелинейной).`,
    `Pearson’s correlation coefficient measures the linear association of two variables: $r=\\frac{\\sum(x-\\bar x)(y-\\bar y)}{\\sqrt{\\sum(x-\\bar x)^2\\cdot\\sum(y-\\bar y)^2}}$, $-1\\le r\\le1$. The sign gives the direction: $r>0$ — as one grows the other tends to grow; $r<0$ — it tends to fall. Strength: $|r|\\ge0.7$ strong, $0.3\\le|r|<0.7$ moderate, $|r|<0.3$ weak (almost no linear association). The least-squares regression line $y=bx+a$ has $b=\\frac{\\sum(x-\\bar x)(y-\\bar y)}{\\sum(x-\\bar x)^2}$ and $a=\\bar y-b\\bar x$. Example: $x$: $1,2,3,4,5$; $y$: $2,4,5,4,5$. $\\bar x=3$, $\\bar y=4$, $S_{xy}=6$, $S_{xx}=10$, $S_{yy}=6$; $r=\\frac{6}{\\sqrt{60}}\\approx0.77$, $b=0.6$, $a=2.2$. Typical mistakes: reading correlation as causation; confusing $r$ with the slope $b$; concluding there is no relationship at all when $|r|$ is small (it may be non-linear).`,
  ),
  templates: {
    easy: (r) => {
      let r100 = r.nz(-99, 99);
      if ([30, 70, -30, -70].includes(r100)) r100 += 1;
      const v = r100 / 100;
      const code = v >= 0.7 ? 1 : v >= 0.3 ? 2 : v > -0.3 ? 3 : v > -0.7 ? 4 : 5;
      const ctx = r.pick(CTX);
      const sgnT =
        v > 0
          ? T(
              "$r>0$ — bog'liqlik musbat (biri o'sganda ikkinchisi ham o'sishga moyil).",
              '$r>0$ — связь положительная (при росте одной величины другая тоже растёт).',
              '$r>0$ — positive direction (as one grows, the other tends to grow).',
            )
          : T(
              "$r<0$ — bog'liqlik manfiy (biri o'sganda ikkinchisi kamayishga moyil).",
              '$r<0$ — связь отрицательная (при росте одной величины другая убывает).',
              '$r<0$ — negative direction (as one grows, the other tends to fall).',
            );
      return mc(
        T(
          `"${ctx.uz}" uchun korrelyatsiya koeffitsiyenti $r=${fmt(v)}$. Bog'liqlikni qanday tavsiflash mumkin?`,
          `Для пары «${ctx.ru}» коэффициент корреляции $r=${fmt(v)}$. Как охарактеризовать связь?`,
          `For "${ctx.en}" the correlation coefficient is $r=${fmt(v)}$. How is the association best described?`,
        ),
        CORR[code - 1] as string,
        CORR.filter((_, i) => i !== code - 1),
        [
          sgnT,
          T(
            `$|r|=${fmt(Math.abs(v))}$: $|r|\\ge0.7$ — kuchli, $0.3\\le|r|<0.7$ — o'rtacha, $|r|<0.3$ — kuchsiz.`,
            `$|r|=${fmt(Math.abs(v))}$: $|r|\\ge0.7$ — сильная, $0.3\\le|r|<0.7$ — умеренная, $|r|<0.3$ — слабая.`,
            `$|r|=${fmt(Math.abs(v))}$: $|r|\\ge0.7$ strong, $0.3\\le|r|<0.7$ moderate, $|r|<0.3$ weak.`,
          ),
        ],
        [
          T(
            `$r=${fmt(v)}$ ning ishorasi bog'liqlik yo'nalishini bildiradi: $r${v > 0 ? '>' : '<'}0$.`,
            `Знак $r=${fmt(v)}$ задаёт направление связи: $r${v > 0 ? '>' : '<'}0$.`,
            `The sign of $r=${fmt(v)}$ gives the direction: $r${v > 0 ? '>' : '<'}0$.`,
          ),
          T(
            `Kuchini $|r|=${fmt(Math.abs(v))}$ beradi — uni $0.3$ va $0.7$ bilan solishtiring.`,
            `Силу задаёт $|r|=${fmt(Math.abs(v))}$ — сравните его с $0.3$ и $0.7$.`,
            `The strength comes from $|r|=${fmt(Math.abs(v))}$ — compare it with $0.3$ and $0.7$.`,
          ),
          Math.abs(v) >= 0.7
            ? S(`$|r|=${fmt(Math.abs(v))}\\ge0.7$`)
            : Math.abs(v) >= 0.3
              ? S(`$0.3\\le${fmt(Math.abs(v))}<0.7$`)
              : S(`$|r|=${fmt(Math.abs(v))}<0.3$`),
        ],
        `(lambda v: 1 if v>=Rational(7,10) else (2 if v>=Rational(3,10) else (3 if v>-Rational(3,10) else (4 if v>-Rational(7,10) else 5))))(Rational(${r100},100))`,
        String(code),
      );
    },
    medium: (r) => {
      const x0 = r.int(1, 6);
      const h = r.int(1, 2);
      const X = [0, 1, 2, 3, 4].map((i) => x0 + h * i);
      const Y = [0, 1, 2, 3, 4].map(() => r.int(1, 20));
      const askB = r.int(0, 1) === 0;
      const sy = Y.reduce((s, y) => s + y, 0);
      const sxy = h * Y.reduce((s, y, i) => s + (i - 2) * y, 0);
      const sxx = 10 * h * h;
      const xm = x0 + 2 * h;
      // b = sxy/sxx ; a = sy/5 - b*xm = (sy*sxx - 5*sxy*xm) / (5*sxx)
      const [an, ad] = askB ? [sxy, sxx] : [sy * sxx - 5 * sxy * xm, 5 * sxx];
      return num(
        T(
          `Ma'lumotlar: $x$: $${list(X)}$; $y$: $${list(Y)}$. Eng kichik kvadratlar usulidagi $y=bx+a$ regressiya to'g'ri chizig'ining ${askB ? '$b$ burchak koeffitsiyentini' : '$a$ ozod hadini'} toping.`,
          `Данные: $x$: $${list(X)}$; $y$: $${list(Y)}$. Найдите ${askB ? 'угловой коэффициент $b$' : 'свободный член $a$'} прямой регрессии $y=bx+a$ (метод наименьших квадратов).`,
          `Data: $x$: $${list(X)}$; $y$: $${list(Y)}$. Find the ${askB ? 'slope $b$' : 'intercept $a$'} of the least-squares regression line $y=bx+a$.`,
        ),
        an / ad,
        [
          S(`$\\bar x=${xm},\\ \\bar y=${frac(sy, 5)}$`),
          S(`$S_{xy}=\\sum(x-\\bar x)(y-\\bar y)=${sxy},\\ S_{xx}=\\sum(x-\\bar x)^2=${sxx}$`),
          S(`$b=\\frac{S_{xy}}{S_{xx}}=\\frac{${sxy}}{${sxx}}=${frac(sxy, sxx)}$`),
          ...(askB
            ? []
            : [
                S(
                  `$a=\\bar y-b\\bar x=${frac(sy, 5)}-${sxy < 0 ? `\\left(${frac(sxy, sxx)}\\right)` : frac(sxy, sxx)}\\cdot${xm}=${frac(an, ad)}$`,
                ),
              ]),
        ],
        [
          T(
            `Avval o'rta qiymatlar: $\\bar x=${xm}$, $\\bar y=\\frac{${sy}}{5}$; ${askB ? '$b=\\frac{S_{xy}}{S_{xx}}$' : '$a=\\bar y-b\\bar x$'}.`,
            `Сначала средние: $\\bar x=${xm}$, $\\bar y=\\frac{${sy}}{5}$; ${askB ? '$b=\\frac{S_{xy}}{S_{xx}}$' : '$a=\\bar y-b\\bar x$'}.`,
            `First the means: $\\bar x=${xm}$, $\\bar y=\\frac{${sy}}{5}$; ${askB ? '$b=\\frac{S_{xy}}{S_{xx}}$' : '$a=\\bar y-b\\bar x$'}.`,
          ),
          T(
            `Chetlanishlar $x-\\bar x$: $${list(X.map((x) => x - xm))}$; $S_{xx}=${sxx}$.`,
            `Отклонения $x-\\bar x$: $${list(X.map((x) => x - xm))}$; $S_{xx}=${sxx}$.`,
            `Deviations $x-\\bar x$: $${list(X.map((x) => x - xm))}$; $S_{xx}=${sxx}$.`,
          ),
          askB
            ? S(`$S_{xy}=${sxy}$`)
            : T(
                `$b=\\frac{${sxy}}{${sxx}}$; to'g'ri chiziq $(\\bar x;\\bar y)$ nuqtadan o'tadi.`,
                `$b=\\frac{${sxy}}{${sxx}}$; прямая проходит через $(\\bar x;\\bar y)$.`,
                `$b=\\frac{${sxy}}{${sxx}}$; the line passes through $(\\bar x,\\bar y)$.`,
              ),
        ],
        stat(X, Y, askB ? 'D(M(X),M(Y))/D(M(X),M(X))' : 'A(Y)-A(X)*D(M(X),M(Y))/D(M(X),M(X))'),
        fracPlain(an, ad),
      );
    },
    hard: (r) => {
      const x0 = r.int(1, 10);
      const h = r.int(1, 3);
      const y0 = r.int(5, 20);
      const c = r.pick([1, -1, 2, -2, 3, -3]);
      const perm = r.shuffle([-2, -1, 0, 1, 2]);
      const X = [0, 1, 2, 3, 4].map((i) => x0 + h * i);
      const Y = perm.map((d) => y0 + c * d);
      const sum = perm.reduce((s, d, i) => s + (i - 2) * d, 0);
      const sxy = h * c * sum;
      const sxx = 10 * h * h;
      const syy = 10 * c * c;
      const val = Number(((Math.sign(c) * sum) / 10).toFixed(1));
      return num(
        T(
          `Ma'lumotlar: $x$: $${list(X)}$; $y$: $${list(Y)}$. Pirson korrelyatsiya koeffitsiyenti $r$ ni toping.`,
          `Данные: $x$: $${list(X)}$; $y$: $${list(Y)}$. Найдите коэффициент корреляции Пирсона $r$.`,
          `Data: $x$: $${list(X)}$; $y$: $${list(Y)}$. Find Pearson’s correlation coefficient $r$.`,
        ),
        val,
        [
          S(
            `$\\bar x=${x0 + 2 * h},\\ \\bar y=${y0};\\ x-\\bar x: ${list(X.map((x) => x - x0 - 2 * h))};\\ y-\\bar y: ${list(perm.map((d) => c * d))}$`,
          ),
          S(`$S_{xy}=${sxy},\\ S_{xx}=${sxx},\\ S_{yy}=${syy}$`),
          S(
            `$r=\\frac{${sxy}}{\\sqrt{${sxx}\\cdot${syy}}}=\\frac{${sxy}}{${Math.abs(10 * h * c)}}=${fmt(val)}$`,
          ),
        ],
        [
          T(
            `O'rta qiymatlar: $\\bar x=${x0 + 2 * h}$, $\\bar y=${y0}$; $r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}$.`,
            `Средние: $\\bar x=${x0 + 2 * h}$, $\\bar y=${y0}$; $r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}$.`,
            `The means: $\\bar x=${x0 + 2 * h}$, $\\bar y=${y0}$; $r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}$.`,
          ),
          T(
            `Chetlanishlar: $x-\\bar x$: $${list(X.map((x) => x - x0 - 2 * h))}$; $y-\\bar y$: $${list(perm.map((d) => c * d))}$ — ko'paytmalar va kvadratlarni qo'shing.`,
            `Отклонения: $x-\\bar x$: $${list(X.map((x) => x - x0 - 2 * h))}$; $y-\\bar y$: $${list(perm.map((d) => c * d))}$ — сложите произведения и квадраты.`,
            `Deviations: $x-\\bar x$: $${list(X.map((x) => x - x0 - 2 * h))}$; $y-\\bar y$: $${list(perm.map((d) => c * d))}$ — add up the products and the squares.`,
          ),
          S(`$S_{xy}=${sxy},\\ S_{xx}=${sxx},\\ S_{yy}=${syy}$`),
        ],
        stat(X, Y, 'D(M(X),M(Y))/sqrt(D(M(X),M(X))*D(M(Y),M(Y)))'),
      );
    },
  },
};

/* =====================================================================
 * Coordinates and vectors in space
 * ===================================================================== */
const QUAD: [number, number, number, number][] = [
  [1, 2, 2, 3],
  [2, 3, 6, 7],
  [1, 4, 8, 9],
  [4, 4, 7, 9],
  [2, 6, 9, 11],
  [6, 6, 7, 11],
  [3, 4, 12, 13],
  [2, 5, 14, 15],
  [2, 10, 11, 15],
  [8, 9, 12, 17],
];
const vecL = (name: string, v: number[]) =>
  T(`${name}(${v.join('; ')})`, `${name}(${v.join('; ')})`, `${name}(${v.join(', ')})`);
const dotS = (a: number[], b: number[]) => a.map((ai, i) => `${pN(ai)}*${pN(b[i])}`).join('+');
const dot = (a: number[], b: number[]) => a.reduce((s, ai, i) => s + ai * (b[i] as number), 0);

const spaceVectors: SkillDef = {
  id: 'g10-space-vectors',
  title: T(
    'Fazoda koordinatalar va vektorlar',
    'Координаты и векторы в пространстве',
    'Coordinates and vectors in space',
  ),
  theory: T(
    `Fazoda nuqta uchta koordinata bilan beriladi: $A(x;y;z)$. $A(x_1;y_1;z_1)$, $B(x_2;y_2;z_2)$ bo'lsa, $\\overrightarrow{AB}=(x_2-x_1;y_2-y_1;z_2-z_1)$, $|AB|=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$, kesma o'rtasi $\\left(\\frac{x_1+x_2}{2};\\frac{y_1+y_2}{2};\\frac{z_1+z_2}{2}\\right)$. Skalyar ko'paytma: $\\vec a\\cdot\\vec b=a_1b_1+a_2b_2+a_3b_3=|\\vec a||\\vec b|\\cos\\varphi$; $\\vec a\\perp\\vec b \\iff \\vec a\\cdot\\vec b=0$. $ax+by+cz+d=0$ tekislikning normal vektori $(a;b;c)$, $M(x_0;y_0;z_0)$ dan tekislikkacha masofa $\\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$. Misol: $A(1;2;-1)$, $B(3;-2;3)$: $\\overrightarrow{AB}=(2;-4;4)$, $|AB|=\\sqrt{4+16+16}=6$. Tipik xatolar: vektor koordinatalarini boshidan oxirini ayirib topish (teskari); $z$ koordinatani unutish; $\\cos\\varphi$ dan burchakka o'tishda ishorani hisobga olmaslik (manfiy kosinus — o'tmas burchak).`,
    `Точка в пространстве задаётся тремя координатами: $A(x;y;z)$. Для $A(x_1;y_1;z_1)$, $B(x_2;y_2;z_2)$: $\\overrightarrow{AB}=(x_2-x_1;y_2-y_1;z_2-z_1)$, $|AB|=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$, середина отрезка $\\left(\\frac{x_1+x_2}{2};\\frac{y_1+y_2}{2};\\frac{z_1+z_2}{2}\\right)$. Скалярное произведение: $\\vec a\\cdot\\vec b=a_1b_1+a_2b_2+a_3b_3=|\\vec a||\\vec b|\\cos\\varphi$; $\\vec a\\perp\\vec b \\iff \\vec a\\cdot\\vec b=0$. Нормальный вектор плоскости $ax+by+cz+d=0$ — $(a;b;c)$, расстояние от $M(x_0;y_0;z_0)$ до неё $\\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$. Пример: $A(1;2;-1)$, $B(3;-2;3)$: $\\overrightarrow{AB}=(2;-4;4)$, $|AB|=\\sqrt{4+16+16}=6$. Типичные ошибки: вычитать координаты конца из координат начала; забыть координату $z$; не учесть знак косинуса (отрицательный — тупой угол).`,
    `A point in space has three coordinates: $A(x,y,z)$. For $A(x_1,y_1,z_1)$ and $B(x_2,y_2,z_2)$: $\\overrightarrow{AB}=(x_2-x_1,y_2-y_1,z_2-z_1)$, $|AB|=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$, and the midpoint is $\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2},\\frac{z_1+z_2}{2}\\right)$. Dot product: $\\vec a\\cdot\\vec b=a_1b_1+a_2b_2+a_3b_3=|\\vec a||\\vec b|\\cos\\varphi$; $\\vec a\\perp\\vec b \\iff \\vec a\\cdot\\vec b=0$. The plane $ax+by+cz+d=0$ has normal vector $(a,b,c)$, and the distance from $M(x_0,y_0,z_0)$ to it is $\\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$. Example: $A(1,2,-1)$, $B(3,-2,3)$: $\\overrightarrow{AB}=(2,-4,4)$, $|AB|=\\sqrt{4+16+16}=6$. Typical mistakes: subtracting end from start; forgetting the $z$-coordinate; ignoring the sign of the cosine (negative means an obtuse angle).`,
  ),
  templates: {
    easy: (r) => {
      const [q0, q1, q2, L] = r.pick(QUAD);
      const d = r.shuffle([q0, q1, q2]).map((c) => c * (r.int(0, 1) ? 1 : -1));
      const A = [r.int(-5, 5), r.int(-5, 5), r.int(-5, 5)];
      const B = A.map((a, i) => a + (d[i] as number));
      const Ap = ptL('A', ...A);
      const Bp = ptL('B', ...B);
      const AB = vecL('\\overrightarrow{AB}', d);
      return num(
        T(
          `$${Ap.uz}$ va $${Bp.uz}$ nuqtalar orasidagi masofani toping.`,
          `Найдите расстояние между точками $${Ap.ru}$ и $${Bp.ru}$.`,
          `Find the distance between $${Ap.en}$ and $${Bp.en}$.`,
        ),
        L,
        [
          T(`$${AB.uz}$`, `$${AB.ru}$`, `$${AB.en}$`),
          S(
            `$|AB|=\\sqrt{${d.map((c) => `${c < 0 ? `${pN(c)}` : c}^2`).join('+')}}=\\sqrt{${L * L}}=${L}$`,
          ),
        ],
        [
          T(
            `Avval $\\overrightarrow{AB}$ ni toping (oxiridan boshini ayiring): $x$ bo'yicha $${pN(B[0])}-${pN(A[0])}$, $y$ va $z$ bo'yicha ham shunday.`,
            `Сначала найдите $\\overrightarrow{AB}$ (из конца вычтите начало): по $x$ это $${pN(B[0])}-${pN(A[0])}$, так же по $y$ и $z$.`,
            `First find $\\overrightarrow{AB}$ (end minus start): along $x$ it is $${pN(B[0])}-${pN(A[0])}$, likewise for $y$ and $z$.`,
          ),
          T(
            `$${AB.uz}$; $|AB|=\\sqrt{\\Delta x^2+\\Delta y^2+\\Delta z^2}$.`,
            `$${AB.ru}$; $|AB|=\\sqrt{\\Delta x^2+\\Delta y^2+\\Delta z^2}$.`,
            `$${AB.en}$; $|AB|=\\sqrt{\\Delta x^2+\\Delta y^2+\\Delta z^2}$.`,
          ),
          S(`$${d.map((c) => `${pN(c)}^2`).join('+')}=${L * L}$`),
        ],
        `sqrt(${A.map((a, i) => `(${pN(B[i])}-${pN(a)})**2`).join('+')})`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const a1 = r.nz(-5, 5);
        const a3 = r.nz(-5, 5);
        const b1 = r.nz(-5, 5);
        const b3 = r.nz(-5, 5);
        const b2 = r.pick([1, -1, 2, -2, 3, -3]);
        const s = a1 * b1 + a3 * b3;
        const a = T(
          `\\vec a(${a1}; m; ${a3})`,
          `\\vec a(${a1}; m; ${a3})`,
          `\\vec a(${a1}, m, ${a3})`,
        );
        const b = vecL('\\vec b', [b1, b2, b3]);
        return num(
          T(
            `$m$ ning qanday qiymatida $${a.uz}$ va $${b.uz}$ vektorlar perpendikulyar?`,
            `При каком $m$ векторы $${a.ru}$ и $${b.ru}$ перпендикулярны?`,
            `For which $m$ are $${a.en}$ and $${b.en}$ perpendicular?`,
          ),
          -s / b2,
          [
            S(
              `$\\vec a\\cdot\\vec b=${par(a1)}\\cdot ${pN(b1)}+m\\cdot ${pN(b2)}+${par(a3)}\\cdot ${pN(b3)}=${s}${term(b2, 'm')}$`,
            ),
            S(`$${s}${term(b2, 'm')}=0 \\Rightarrow m=${frac(-s, b2)}$`),
          ],
          [
            T(
              `Perpendikulyar vektorlarda $\\vec a\\cdot\\vec b=0$: mos koordinatalarni ko'paytiring — $${a1}$ va $${b1}$, $m$ va $${b2}$, $${a3}$ va $${b3}$.`,
              `У перпендикулярных векторов $\\vec a\\cdot\\vec b=0$: перемножьте соответствующие координаты — $${a1}$ и $${b1}$, $m$ и $${b2}$, $${a3}$ и $${b3}$.`,
              `Perpendicular vectors have $\\vec a\\cdot\\vec b=0$: multiply matching coordinates — $${a1}$ and $${b1}$, $m$ and $${b2}$, $${a3}$ and $${b3}$.`,
            ),
            S(`$${par(a1)}\\cdot ${pN(b1)}+m\\cdot ${pN(b2)}+${par(a3)}\\cdot ${pN(b3)}=0$`),
            S(`$${s}${term(b2, 'm')}=0$`),
          ],
          `solve(${pN(a1)}*${pN(b1)}+m*${pN(b2)}${sN(a3)}*${pN(b3)},m)[0]`,
          fracPlain(-s, b2),
        );
      }
      const a = [r.int(-5, 5), r.int(-5, 5), r.nz(-5, 5)];
      const b = [r.nz(-5, 5), r.int(-5, 5), r.int(-5, 5)];
      const aa = dot(a, a);
      const bb = dot(b, b);
      const av = vecL('\\vec a', a);
      const bv = vecL('\\vec b', b);
      const sum = a.map((x, i) => x + (b[i] as number));
      const dif = a.map((x, i) => x - (b[i] as number));
      return num(
        T(
          `$${av.uz}$, $${bv.uz}$. $(\\vec a+\\vec b)\\cdot(\\vec a-\\vec b)$ ni hisoblang.`,
          `$${av.ru}$, $${bv.ru}$. Вычислите $(\\vec a+\\vec b)\\cdot(\\vec a-\\vec b)$.`,
          `$${av.en}$, $${bv.en}$. Compute $(\\vec a+\\vec b)\\cdot(\\vec a-\\vec b)$.`,
        ),
        aa - bb,
        [
          T(
            `$\\vec a+\\vec b=${pN(sum.join('; '))}$, $\\vec a-\\vec b=${pN(dif.join('; '))}$.`,
            `$\\vec a+\\vec b=${pN(sum.join('; '))}$, $\\vec a-\\vec b=${pN(dif.join('; '))}$.`,
            `$\\vec a+\\vec b=${pN(sum.join(', '))}$, $\\vec a-\\vec b=${pN(dif.join(', '))}$.`,
          ),
          S(
            `$(\\vec a+\\vec b)\\cdot(\\vec a-\\vec b)=|\\vec a|^2-|\\vec b|^2=${aa}-${bb}=${aa - bb}$`,
          ),
        ],
        [
          T(
            "Qisqa ko'paytirish formulasi vektorlar uchun ham o'rinli: $(\\vec a+\\vec b)\\cdot(\\vec a-\\vec b)=\\vec a^2-\\vec b^2$.",
            'Формула разности квадратов верна и для векторов: $(\\vec a+\\vec b)\\cdot(\\vec a-\\vec b)=\\vec a^2-\\vec b^2$.',
            'The difference-of-squares identity also holds for vectors: $(\\vec a+\\vec b)\\cdot(\\vec a-\\vec b)=\\vec a^2-\\vec b^2$.',
          ),
          S(
            `$\\vec a^2=${a.map((c) => `${pN(c)}^2`).join('+')},\\ \\vec b^2=${b.map((c) => `${pN(c)}^2`).join('+')}$`,
          ),
          S(`$\\vec a^2=${aa},\\ \\vec b^2=${bb}$`),
        ],
        `${dotS(sum, dif)}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        let a = [1, 1, 0];
        let b = [0, 1, 1];
        for (let i = 0; i < 2000; i++) {
          const a2 = [r.int(-2, 2), r.int(-2, 2), r.int(-2, 2)];
          const b2 = [r.int(-2, 2), r.int(-2, 2), r.int(-2, 2)];
          const aa = dot(a2, a2);
          const bb = dot(b2, b2);
          const ab = dot(a2, b2);
          if (!aa || !bb || !ab) continue;
          const k = [1, 2, 3].find((t) => 4 * ab * ab === t * aa * bb);
          if (k) {
            a = a2;
            b = b2;
            break;
          }
        }
        const aa = dot(a, a);
        const bb = dot(b, b);
        const ab = dot(a, b);
        const k = [1, 2, 3].find((t) => 4 * ab * ab === t * aa * bb) as number;
        const base = [60, 45, 30][k - 1] as number;
        const deg = ab > 0 ? base : 180 - base;
        const cosT = `${ab < 0 ? '-' : ''}${['\\frac12', '\\frac{\\sqrt2}{2}', '\\frac{\\sqrt3}{2}'][k - 1]}`;
        const av = vecL('\\vec a', a);
        const bv = vecL('\\vec b', b);
        return num(
          T(
            `$${av.uz}$ va $${bv.uz}$ vektorlar orasidagi burchakni toping (gradusda).`,
            `Найдите угол между векторами $${av.ru}$ и $${bv.ru}$ (в градусах).`,
            `Find the angle between $${av.en}$ and $${bv.en}$ (in degrees).`,
          ),
          deg,
          [
            S(`$\\vec a\\cdot\\vec b=${ab},\\ |\\vec a|=\\sqrt{${aa}},\\ |\\vec b|=\\sqrt{${bb}}$`),
            S(
              `$\\cos\\varphi=\\frac{${ab}}{\\sqrt{${aa}}\\cdot\\sqrt{${bb}}}=\\frac{${ab}}{\\sqrt{${aa * bb}}}=${cosT}$`,
            ),
            S(`$\\varphi=${deg}${D}$`),
          ],
          [
            T(
              `$\\cos\\varphi=\\frac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}$, bunda $|\\vec a|=\\sqrt{${a.map((c) => `${pN(c)}^2`).join('+')}}$, $|\\vec b|=\\sqrt{${b.map((c) => `${pN(c)}^2`).join('+')}}$.`,
              `$\\cos\\varphi=\\frac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}$, где $|\\vec a|=\\sqrt{${a.map((c) => `${pN(c)}^2`).join('+')}}$, $|\\vec b|=\\sqrt{${b.map((c) => `${pN(c)}^2`).join('+')}}$.`,
              `$\\cos\\varphi=\\frac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}$ with $|\\vec a|=\\sqrt{${a.map((c) => `${pN(c)}^2`).join('+')}}$, $|\\vec b|=\\sqrt{${b.map((c) => `${pN(c)}^2`).join('+')}}$.`,
            ),
            T(
              `$\\vec a\\cdot\\vec b=${ab}$, $|\\vec a|=\\sqrt{${aa}}$, $|\\vec b|=\\sqrt{${bb}}$${ab < 0 ? " — kosinus manfiy, burchak o'tmas" : ''}.`,
              `$\\vec a\\cdot\\vec b=${ab}$, $|\\vec a|=\\sqrt{${aa}}$, $|\\vec b|=\\sqrt{${bb}}$${ab < 0 ? ' — косинус отрицателен, угол тупой' : ''}.`,
              `$\\vec a\\cdot\\vec b=${ab}$, $|\\vec a|=\\sqrt{${aa}}$, $|\\vec b|=\\sqrt{${bb}}$${ab < 0 ? ' — the cosine is negative, the angle is obtuse' : ''}.`,
            ),
            S(`$\\cos\\varphi=\\frac{${ab}}{\\sqrt{${aa * bb}}}=${cosT}$`),
          ],
          `Min(*solve(cos(t)-${pN(dotS(a, b))}/sqrt(${pN(dotS(a, a))}*${pN(dotS(b, b))}),t))*180/pi`,
        );
      }
      const [q0, q1, q2, L] = r.pick(QUAD);
      const n = r.shuffle([q0, q1, q2]).map((c) => c * (r.int(0, 1) ? 1 : -1));
      const P = [r.int(-5, 5), r.int(-5, 5), r.int(-5, 5)];
      let d0 = r.int(-15, 15);
      if (dot(n, P) + d0 === 0) d0++;
      const val = dot(n, P) + d0;
      const plane = `${poly([n[0] as number, 'x'], [n[1] as number, 'y'], [n[2] as number, 'z'], [d0, ''])}=0`;
      const M = ptL('M', ...P);
      return num(
        T(
          `$${M.uz}$ nuqtadan $${plane}$ tekislikkacha masofani toping.`,
          `Найдите расстояние от точки $${M.ru}$ до плоскости $${plane}$.`,
          `Find the distance from $${M.en}$ to the plane $${plane}$.`,
        ),
        Math.abs(val) / L,
        [
          S('$d=\\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$'),
          S(
            `$|${n.map((c, i) => `${c < 0 ? `${pN(c)}` : c}\\cdot${(P[i] as number) < 0 ? `${pN(P[i])}` : P[i]}`).join('+')}${sg(d0)}|=${Math.abs(val)},\\ \\sqrt{${n.map((c) => c * c).join('+')}}=${L}$`,
          ),
          S(`$d=${frac(Math.abs(val), L)}$`),
        ],
        [
          T(
            `Nuqtadan tekislikkacha masofa: $d=\\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$, bu yerda normal $(${n.join('; ')})$, $(x_0;y_0;z_0)=(${P.join('; ')})$.`,
            `Расстояние от точки до плоскости: $d=\\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$, здесь нормаль $(${n.join('; ')})$, $(x_0;y_0;z_0)=(${P.join('; ')})$.`,
            `Point-to-plane distance: $d=\\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$, here the normal is $(${n.join(', ')})$ and $(x_0,y_0,z_0)=(${P.join(', ')})$.`,
          ),
          S(`$\\sqrt{${n.map((c) => c * c).join('+')}}=${L}$`),
          T(
            "Modul ichiga nuqta koordinatalarini qo'ying.",
            'Подставьте координаты точки под модуль.',
            'Substitute the point inside the absolute value.',
          ),
        ],
        `Abs(${dotS(n, P)}${sN(d0)})/sqrt(${n.map((c) => `${pN(c)}**2`).join('+')})`,
        fracPlain(Math.abs(val), L),
      );
    },
  },
};

export const ext9_10Skills: SkillDef[] = [
  functionProps,
  intervalMethod,
  lineEquation,
  circleEquation,
  circleMeasure,
  transformations,
  inverseTrig,
  irrationalEq,
  expIneq,
  dihedral,
  correlation,
  spaceVectors,
];
