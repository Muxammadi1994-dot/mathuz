import type { Draft, SkillDef } from '../gen/types';
import type { Rng } from '../gen/rng';
import { fmt, frac, fracPlain, poly, pN, sN, cv } from '../gen/text';
import { num, T } from './kit';

/* ---------- small local helpers ---------- */
const Z = (s: string) => T(s, s, s);
/** Thousands grouping inside math mode. */
const g3 = (n: number) => {
  const s = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
  return n < 0 ? `-${s}` : s;
};
/** Decimal for math mode in uz/ru (comma). */
const dc = (n: number) => fmt(n).replace('.', '{,}');
const CUR = T("so'm", 'сум', 'soum');
/** Binomial coefficient C(n,k). */
const C = (n: number, k: number) => {
  let v = 1;
  for (let i = 1; i <= k; i++) v = (v * (n - k + i)) / i;
  return v;
};
/** Wraps a negative number in parentheses for products. */
const pr = (v: number) => (v < 0 ? `${pN(v)}` : String(v));

/* =====================================================================
 * Function study
 * ===================================================================== */
/** Local extremum of a cubic: derivative, critical points, sign change, value (a full study). */
function cubicExtremum(r: Rng): Draft {
  const a = r.int(1, 4);
  const c = r.int(-6, 6);
  const s = r.pick([1, -1]);
  const ask = r.int(0, 3);
  const f = poly([s, 'x^3'], [-3 * s * a * a, 'x'], [c, '']);
  const fp = poly([3 * s, 'x^2'], [-3 * s * a * a, '']);
  const sy = `${pN(s)}*(x**3-${3 * a * a}*x)${sN(c)}`;
  const xmax = -s * a;
  const xmin = s * a;
  const fmax = 2 * a ** 3 + c;
  const fmin = -2 * a ** 3 + c;
  const what = [
    T('maksimum nuqtasini', 'точку максимума', 'the point of local maximum'),
    T('minimum nuqtasini', 'точку минимума', 'the point of local minimum'),
    T(
      'maksimumini (maksimum nuqtadagi qiymatini)',
      'максимум (значение в точке максимума)',
      'the local maximum value',
    ),
    T(
      'minimumini (minimum nuqtadagi qiymatini)',
      'минимум (значение в точке минимума)',
      'the local minimum value',
    ),
  ][ask]!;
  const value = [xmax, xmin, fmax, fmin][ask]!;
  const verify = [
    `${s === 1 ? 'min' : 'max'}(solve(${pN(sy)}.diff(x),x))`,
    `${s === 1 ? 'max' : 'min'}(solve(${pN(sy)}.diff(x),x))`,
    `${pN(sy)}.subs(x,${xmax})`,
    `${pN(sy)}.subs(x,${xmin})`,
  ][ask]!;
  const signs = s === 1 ? '+,\\ -,\\ +' : '-,\\ +,\\ -';
  return num(
    T(
      `$f(x)=${f}$ funksiyaning ${what.uz} toping.`,
      `Найдите ${what.ru} функции $f(x)=${f}$.`,
      `Find ${what.en} of $f(x)=${f}$.`,
    ),
    value,
    [
      T(
        `$f'(x)=${fp}=0\\Rightarrow x^2=${a * a}$, $x=\\pm${a}$.`,
        `$f'(x)=${fp}=0\\Rightarrow x^2=${a * a}$, $x=\\pm${a}$.`,
        `$f'(x)=${fp}=0\\Rightarrow x^2=${a * a}$, $x=\\pm${a}$.`,
      ),
      T(
        `$f'$ ishoralari: $${signs}$. Maksimum nuqtasi $x=${xmax}$, minimum nuqtasi $x=${xmin}$.`,
        `Знаки $f'$: $${signs}$. Точка максимума $x=${xmax}$, точка минимума $x=${xmin}$.`,
        `Signs of $f'$: $${signs}$. Maximum at $x=${xmax}$, minimum at $x=${xmin}$.`,
      ),
      Z(`$f(${xmax})=${fmax}$, $f(${xmin})=${fmin}$.`),
    ],
    [
      T(
        'Hosilani topib, nolga tenglang.',
        'Найдите производную и приравняйте её к нулю.',
        'Find the derivative and set it equal to zero.',
      ),
      T(
        "Kritik nuqtalar atrofida $f'$ ishorasini aniqlang: $+\\to-$ maksimum, $-\\to+$ minimum.",
        "Определите знак $f'$ около критических точек: $+\\to-$ — максимум, $-\\to+$ — минимум.",
        "Check the sign of $f'$ around the critical points: $+\\to-$ is a maximum, $-\\to+$ a minimum.",
      ),
      ask < 2
        ? T(
            'Javob — $x$ ning qiymati (nuqta), funksiya qiymati emas.',
            'Ответ — значение $x$ (точка), а не значение функции.',
            'The answer is the value of $x$ (the point), not the function value.',
          )
        : T(
            "Topilgan nuqtani $f(x)$ ga qo'ying.",
            'Подставьте найденную точку в $f(x)$.',
            'Substitute the point into $f(x)$.',
          ),
    ],
    verify,
  );
}

/** Necessary condition of an extremum: f'(x0) = 0 gives the parameter (one substitution). */
function extremumParam(r: Rng): Draft {
  const x0 = r.nz(-3, 3);
  let a = r.int(-6, 6);
  if (a === -3 * x0) a += 1;
  const b = -3 * x0 * x0 - 2 * a * x0;
  const f = `x^3+ax^2${b === 0 ? '' : b < 0 ? `-${cv(-b, 'x')}` : `+${cv(b, 'x')}`}`;
  return num(
    T(
      `$f(x)=${f}$ funksiya $x=${x0}$ nuqtada ekstremumga ega. $a$ ni toping.`,
      `Функция $f(x)=${f}$ имеет экстремум в точке $x=${x0}$. Найдите $a$.`,
      `The function $f(x)=${f}$ has an extremum at $x=${x0}$. Find $a$.`,
    ),
    a,
    [
      Z(`$f'(x)=3x^2+2ax${b === 0 ? '' : b < 0 ? `-${-b}` : `+${b}`}$.`),
      T(
        `$f'(${x0})=${3 * x0 * x0}${2 * x0 < 0 ? '' : '+'}${2 * x0}a${b === 0 ? '' : b < 0 ? `-${-b}` : `+${b}`}=0\\Rightarrow a=${a}$.`,
        `$f'(${x0})=${3 * x0 * x0}${2 * x0 < 0 ? '' : '+'}${2 * x0}a${b === 0 ? '' : b < 0 ? `-${-b}` : `+${b}`}=0\\Rightarrow a=${a}$.`,
        `$f'(${x0})=${3 * x0 * x0}${2 * x0 < 0 ? '' : '+'}${2 * x0}a${b === 0 ? '' : b < 0 ? `-${-b}` : `+${b}`}=0\\Rightarrow a=${a}$.`,
      ),
      T(
        `Tekshiruv: ikkinchi kritik nuqta $x=${frac(b, 3 * x0)}\\ne${x0}$, demak $f'$ ishorasi $x=${x0}$ da o'zgaradi.`,
        `Проверка: вторая критическая точка $x=${frac(b, 3 * x0)}\\ne${x0}$, значит знак $f'$ в $x=${x0}$ меняется.`,
        `Check: the other critical point is $x=${frac(b, 3 * x0)}\\ne${x0}$, so $f'$ changes sign at $x=${x0}$.`,
      ),
    ],
    [
      T(
        `Ekstremum nuqtasida hosila nolga teng (zaruriy shart): $f(x)=${f}$ uchun $f'(${x0})=0$.`,
        `В точке экстремума производная равна нулю (необходимое условие): для $f(x)=${f}$ $f'(${x0})=0$.`,
        `At an extremum point the derivative is zero (necessary condition): for $f(x)=${f}$, $f'(${x0})=0$.`,
      ),
      T(
        `$f'(x)$ ni toping va $x=${x0}$ ni qo'ying.`,
        `Найдите $f'(x)$ и подставьте $x=${x0}$.`,
        `Find $f'(x)$ and substitute $x=${x0}$.`,
      ),
      T(
        "Hosil bo'lgan chiziqli tenglamani $a$ ga nisbatan yeching va $f'$ ishorasi o'zgarishini tekshiring.",
        "Решите полученное линейное уравнение относительно $a$ и проверьте смену знака $f'$.",
        "Solve the resulting linear equation for $a$ and check that $f'$ changes sign.",
      ),
    ],
    `solve(Eq((x**3+a*x**2${sN(b)}*x).diff(x).subs(x,${x0}),0),a)[0]`,
  );
}

const functionStudy: SkillDef = {
  id: 'g11-function-study',
  title: T(
    'Funksiyani tekshirish va grafigini yasash',
    'Исследование функции и построение графика',
    'Analysing and sketching functions',
  ),
  theory: T(
    "Funksiyani tekshirish rejasi: 1) aniqlanish sohasi $D(f)$; 2) juft-toqligi; 3) nollari va ishorasi saqlanadigan oraliqlar; 4) hosila $f'(x)$ va kritik nuqtalar ($f'(x)=0$ yoki hosila mavjud emas); 5) o'sish ($f'>0$) va kamayish ($f'<0$) oraliqlari; 6) ekstremumlar: hosila ishorasi $+$ dan $-$ ga o'zgarsa — maksimum, $-$ dan $+$ ga o'zgarsa — minimum; 7) asimptotalar va grafik eskizi. Kesmadagi eng katta va eng kichik qiymat kesma ichidagi kritik nuqtalar va kesma uchlaridagi qiymatlar orasidan tanlanadi. Misol: $f(x)=x^3-3x$, $f'(x)=3x^2-3=0\\Rightarrow x=\\pm1$; $f'$ ishoralari $+,-,+$, demak $x=-1$ — maksimum nuqtasi, $f(-1)=2$; $x=1$ — minimum nuqtasi, $f(1)=-2$. Funksiya $(-\\infty;-1]$ va $[1;+\\infty)$ da o'sadi, $[-1;1]$ da kamayadi. Tipik xatolar: $f'(x_0)=0$ bo'lsa, albatta ekstremum deb hisoblash ($f(x)=x^3$ da $x=0$ kritik nuqta, ammo ekstremum emas); ekstremum nuqtasi ($x$) bilan ekstremum qiymatini ($f(x)$) adashtirish; kesmada uchlardagi qiymatlarni tekshirmaslik.",
    "План исследования функции: 1) область определения $D(f)$; 2) чётность и нечётность; 3) нули и промежутки знакопостоянства; 4) производная $f'(x)$ и критические точки ($f'(x)=0$ или производная не существует); 5) промежутки возрастания ($f'>0$) и убывания ($f'<0$); 6) экстремумы: если знак производной меняется с $+$ на $-$ — максимум, с $-$ на $+$ — минимум; 7) асимптоты и эскиз графика. Наибольшее и наименьшее значения на отрезке выбираются среди значений в критических точках внутри отрезка и на его концах. Пример: $f(x)=x^3-3x$, $f'(x)=3x^2-3=0\\Rightarrow x=\\pm1$; знаки $f'$: $+,-,+$, значит $x=-1$ — точка максимума, $f(-1)=2$; $x=1$ — точка минимума, $f(1)=-2$. Функция возрастает на $(-\\infty;-1]$ и $[1;+\\infty)$, убывает на $[-1;1]$. Типичные ошибки: считать, что из $f'(x_0)=0$ обязательно следует экстремум (у $f(x)=x^3$ точка $x=0$ критическая, но не экстремум); путать точку экстремума ($x$) и значение экстремума ($f(x)$); забывать проверить концы отрезка.",
    "Plan for analysing a function: 1) domain $D(f)$; 2) even/odd symmetry; 3) zeros and intervals of constant sign; 4) derivative $f'(x)$ and critical points ($f'(x)=0$ or $f'$ undefined); 5) intervals of increase ($f'>0$) and decrease ($f'<0$); 6) extrema: if $f'$ changes sign from $+$ to $-$ it is a maximum, from $-$ to $+$ a minimum; 7) asymptotes and a sketch. The greatest and least values on a closed interval are chosen among the values at interior critical points and at the endpoints. Example: $f(x)=x^3-3x$, $f'(x)=3x^2-3=0\\Rightarrow x=\\pm1$; the signs of $f'$ are $+,-,+$, so $x=-1$ is a local maximum point with $f(-1)=2$ and $x=1$ is a local minimum point with $f(1)=-2$. The function increases on $(-\\infty,-1]$ and $[1,+\\infty)$ and decreases on $[-1,1]$. Typical mistakes: assuming $f'(x_0)=0$ always gives an extremum ($f(x)=x^3$ has a critical point at $x=0$ but no extremum); confusing the extremum point ($x$) with the extremum value ($f(x)$); forgetting to check the endpoints of the interval.",
  ),
  templates: {
    // easy: one derivative and one substitution; the full study of a cubic is a hard task.
    easy: (r) => extremumParam(r),
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const p = r.int(-4, 3);
        const q = p + 2 * r.int(1, 3);
        const c = r.int(-5, 5);
        const b = (-3 * (p + q)) / 2;
        const f = poly([1, 'x^3'], [b, 'x^2'], [3 * p * q, 'x'], [c, '']);
        const fp = poly([3, 'x^2'], [2 * b, 'x'], [3 * p * q, '']);
        const sy = `(x**3${sN(b)}*x**2${sN(3 * p * q)}*x${sN(c)}).diff(x)`;
        return num(
          T(
            `$f(x)=${f}$ funksiya kamayadigan oraliqda nechta butun son bor?`,
            `Сколько целых чисел содержит промежуток убывания функции $f(x)=${f}$?`,
            `How many integers lie in the interval on which $f(x)=${f}$ is decreasing?`,
          ),
          q - p + 1,
          [
            Z(`$f'(x)=${fp}=3(${poly([1, 'x'], [-p, ''])})(${poly([1, 'x'], [-q, ''])})$.`),
            T(
              `$f'(x)\\le0$ oraliq: $[${p};${q}]$. Butun sonlar: $${q}-${pN(p)}+1=${q - p + 1}$ ta.`,
              `$f'(x)\\le0$ на $[${p};${q}]$. Целых чисел: $${q}-${pN(p)}+1=${q - p + 1}$.`,
              `$f'(x)\\le0$ on $[${p},${q}]$. Integers: $${q}-${pN(p)}+1=${q - p + 1}$.`,
            ),
          ],
          [
            T(
              "Funksiya $f'(x)\\le0$ bo'lgan oraliqda kamayadi.",
              "Функция убывает там, где $f'(x)\\le0$.",
              "The function decreases where $f'(x)\\le0$.",
            ),
            T(
              `$f'(x)=${fp}$ kvadrat uchhadining ildizlarini toping.`,
              `Найдите корни квадратного трёхчлена $f'(x)=${fp}$.`,
              `Find the roots of the quadratic $f'(x)=${fp}$.`,
            ),
            T(
              "Parabola tarmoqlari yuqoriga: ildizlar orasida $f'<0$. Kesma uchlarini ham sanang.",
              "Ветви параболы направлены вверх: между корнями $f'<0$. Концы тоже считайте.",
              "The parabola opens upward, so $f'<0$ between the roots. Count the endpoints too.",
            ),
          ],
          `max(solve(${sy},x))-min(solve(${sy},x))+1`,
        );
      }
      const a = r.int(1, 3);
      const M = a + r.int(1, 3);
      const c = r.int(-5, 5);
      const askMax = r.int(0, 1) === 1;
      const f = poly([1, 'x^3'], [-3 * a * a, 'x'], [c, '']);
      const fa = -2 * a ** 3 + c;
      const fM = M ** 3 - 3 * a * a * M + c;
      const value = askMax ? Math.max(c, fM) : fa;
      const sy = `x**3-${3 * a * a}*x${sN(c)}`;
      return num(
        T(
          `$f(x)=${f}$ funksiyaning $[0;${M}]$ kesmadagi eng ${askMax ? 'katta' : 'kichik'} qiymatini toping.`,
          `Найдите наи${askMax ? 'большее' : 'меньшее'} значение функции $f(x)=${f}$ на отрезке $[0;${M}]$.`,
          `Find the ${askMax ? 'greatest' : 'least'} value of $f(x)=${f}$ on $[0,${M}]$.`,
        ),
        value,
        [
          T(
            `$f'(x)=3x^2-${3 * a * a}=0\\Rightarrow x=\\pm${a}$; kesmaga faqat $x=${a}$ tegishli.`,
            `$f'(x)=3x^2-${3 * a * a}=0\\Rightarrow x=\\pm${a}$; отрезку принадлежит только $x=${a}$.`,
            `$f'(x)=3x^2-${3 * a * a}=0\\Rightarrow x=\\pm${a}$; only $x=${a}$ lies in the interval.`,
          ),
          Z(`$f(0)=${c}$, $f(${a})=${fa}$, $f(${M})=${fM}$.`),
          T(
            `Eng ${askMax ? 'katta' : 'kichik'} qiymat: $${value}$.`,
            `Наи${askMax ? 'большее' : 'меньшее'} значение: $${value}$.`,
            `The ${askMax ? 'greatest' : 'least'} value is $${value}$.`,
          ),
        ],
        [
          T(
            'Kesmadagi kritik nuqtalarni toping.',
            'Найдите критические точки на отрезке.',
            'Find the critical points inside the interval.',
          ),
          T(
            'Funksiya qiymatlarini kritik nuqtada va kesma uchlarida hisoblang.',
            'Вычислите значения функции в критической точке и на концах отрезка.',
            'Evaluate the function at the critical point and at both endpoints.',
          ),
          T(
            `Uchta sondan eng ${askMax ? 'kattasini' : 'kichigini'} tanlang.`,
            `Выберите наи${askMax ? 'большее' : 'меньшее'} из трёх чисел.`,
            `Choose the ${askMax ? 'largest' : 'smallest'} of the three numbers.`,
          ),
        ],
        `${askMax ? 'Max' : 'Min'}(*[${pN(sy)}.subs(x,t) for t in [0,${a},${M}]])`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.int(1, 3);
        const m = 2 * a ** 3;
        const k = r.pick([m, -m, r.int(-m - 6, m + 6), r.int(-m + 1, m - 1)]);
        const cnt = Math.abs(k) < m ? 3 : Math.abs(k) === m ? 2 : 1;
        const g = poly([1, 'x^3'], [-3 * a * a, 'x']);
        return num(
          T(
            `$${g}=${k}$ tenglama nechta haqiqiy ildizga ega?`,
            `Сколько действительных корней имеет уравнение $${g}=${k}$?`,
            `How many real roots does the equation $${g}=${k}$ have?`,
          ),
          cnt,
          [
            T(
              `$g(x)=${g}$: $g'(x)=3x^2-${3 * a * a}=0\\Rightarrow x=\\pm${a}$; $g(-${a})=${m}$ — maksimum, $g(${a})=${-m}$ — minimum.`,
              `$g(x)=${g}$: $g'(x)=3x^2-${3 * a * a}=0\\Rightarrow x=\\pm${a}$; $g(-${a})=${m}$ — максимум, $g(${a})=${-m}$ — минимум.`,
              `$g(x)=${g}$: $g'(x)=3x^2-${3 * a * a}=0\\Rightarrow x=\\pm${a}$; $g(-${a})=${m}$ is the maximum, $g(${a})=${-m}$ the minimum.`,
            ),
            T(
              `$y=${k}$ to'g'ri chiziq grafikni ${cnt} nuqtada kesadi (${cnt === 3 ? `$-${m}<${k}<${m}$` : cnt === 2 ? 'ekstremum sathida urinadi' : "ekstremumlar oralig'idan tashqarida"}).`,
              `Прямая $y=${k}$ пересекает график в ${cnt} точк${cnt === 1 ? 'е' : 'ах'} (${cnt === 3 ? `$-${m}<${k}<${m}$` : cnt === 2 ? 'касается на уровне экстремума' : 'вне промежутка между экстремумами'}).`,
              `The line $y=${k}$ meets the graph at ${cnt} point${cnt === 1 ? '' : 's'} (${cnt === 3 ? `$-${m}<${k}<${m}$` : cnt === 2 ? 'it touches at an extremum level' : 'outside the range between the extrema'}).`,
            ),
          ],
          [
            T(
              `Chap tomondagi $g(x)=${g}$ funksiyaning grafigini tekshiring.`,
              `Исследуйте функцию $g(x)=${g}$ из левой части.`,
              `Analyse the left-hand side $g(x)=${g}$.`,
            ),
            T(
              'Lokal maksimum va minimum qiymatlarini toping.',
              'Найдите значения локального максимума и минимума.',
              'Find the local maximum and minimum values.',
            ),
            T(
              `Gorizontal $y=${k}$ chiziq grafikni necha marta kesishini sanang.`,
              `Посчитайте, сколько раз горизонталь $y=${k}$ пересекает график.`,
              `Count how many times the horizontal line $y=${k}$ meets the graph.`,
            ),
          ],
          `(x**3-${3 * a * a}*x-${pN(k)}).as_poly().count_roots()`,
        );
      }
      if (kind === 1) {
        const a = r.int(1, 5);
        const t = r.int(1, 6);
        const b = a * t * t;
        const f = `${cv(a === 1 ? '' : a, 'x')}+\\frac{${b}}{x}`;
        const sy = `(${a}*x+${b}/x)`;
        return num(
          T(
            `$f(x)=${f}$ funksiyaning $x>0$ dagi eng kichik qiymatini toping.`,
            `Найдите наименьшее значение функции $f(x)=${f}$ при $x>0$.`,
            `Find the least value of $f(x)=${f}$ for $x>0$.`,
          ),
          2 * a * t,
          [
            T(
              `$f'(x)=${a}-\\frac{${b}}{x^2}=0\\Rightarrow x^2=${t * t}$, $x=${t}$ ($x>0$).`,
              `$f'(x)=${a}-\\frac{${b}}{x^2}=0\\Rightarrow x^2=${t * t}$, $x=${t}$ ($x>0$).`,
              `$f'(x)=${a}-\\frac{${b}}{x^2}=0\\Rightarrow x^2=${t * t}$, $x=${t}$ ($x>0$).`,
            ),
            T(
              `$x=${t}$ da $f'$ ishorasi $-$ dan $+$ ga o'zgaradi: $f(${t})=${a * t}+${b / t}=${2 * a * t}$.`,
              `В $x=${t}$ знак $f'$ меняется с $-$ на $+$: $f(${t})=${a * t}+${b / t}=${2 * a * t}$.`,
              `At $x=${t}$ the sign of $f'$ changes from $-$ to $+$: $f(${t})=${a * t}+${b / t}=${2 * a * t}$.`,
            ),
          ],
          [
            T(
              "Hosilani toping: $\\left(\\frac{b}{x}\\right)'=-\\frac{b}{x^2}$.",
              "Найдите производную: $\\left(\\frac{b}{x}\\right)'=-\\frac{b}{x^2}$.",
              "Differentiate: $\\left(\\frac{b}{x}\\right)'=-\\frac{b}{x^2}$.",
            ),
            T(
              'Musbat kritik nuqtani toping — u yagona.',
              'Найдите положительную критическую точку — она единственная.',
              'Find the positive critical point — there is only one.',
            ),
            T(
              'Tekshirish: Koshi tengsizligi $ax+\\frac bx\\ge2\\sqrt{ab}$ ham shu javobni beradi.',
              'Проверка: неравенство Коши $ax+\\frac bx\\ge2\\sqrt{ab}$ даёт тот же ответ.',
              'Check: the AM–GM inequality $ax+\\frac bx\\ge2\\sqrt{ab}$ gives the same answer.',
            ),
          ],
          `${sy}.subs(x,max(solve(${sy}.diff(x),x)))`,
        );
      }
      return cubicExtremum(r);
    },
  },
};

/* =====================================================================
 * Areas and volumes with integrals
 * ===================================================================== */
const integralArea: SkillDef = {
  id: 'g11-integral-area',
  title: T(
    'Integral yordamida yuza va hajm hisoblash',
    'Вычисление площадей и объёмов с помощью интеграла',
    'Areas and volumes with integrals',
  ),
  theory: T(
    "Agar $[a;b]$ da $f(x)\\ge0$ bo'lsa, $y=f(x)$, $y=0$, $x=a$, $x=b$ bilan chegaralangan egri chiziqli trapetsiya yuzi $S=\\int_a^b f(x)\\,dx=F(b)-F(a)$ (Nyuton–Leybnits formulasi). Ikki egri chiziq orasidagi yuza: $S=\\int_a^b (f(x)-g(x))\\,dx$, bunda $[a;b]$ da $f(x)\\ge g(x)$, $a$ va $b$ odatda kesishish nuqtalari. $y=f(x)$ grafigi ostidagi figurani $Ox$ o'qi atrofida aylantirishdan hosil bo'lgan jism hajmi: $V=\\pi\\int_a^b f^2(x)\\,dx$. Misol: $y=x^2$ va $y=x$ chiziqlar $x=0$ va $x=1$ da kesishadi, $[0;1]$ da $x\\ge x^2$, shuning uchun $S=\\int_0^1(x-x^2)\\,dx=\\frac12-\\frac13=\\frac16$. $y=x$, $x\\in[0;3]$ ni aylantirsak, konus hosil bo'ladi: $V=\\pi\\int_0^3x^2\\,dx=9\\pi$. Tipik xatolar: funksiya manfiy bo'lgan qismda integralni yuza deb olish (moduli olinishi kerak); ayirmada qaysi funksiya yuqorida ekanini adashtirish; hajm formulasida $\\pi$ ni yoki kvadratni unutish.",
    'Если $f(x)\\ge0$ на $[a;b]$, то площадь криволинейной трапеции, ограниченной линиями $y=f(x)$, $y=0$, $x=a$, $x=b$, равна $S=\\int_a^b f(x)\\,dx=F(b)-F(a)$ (формула Ньютона–Лейбница). Площадь между двумя кривыми: $S=\\int_a^b (f(x)-g(x))\\,dx$, где $f(x)\\ge g(x)$ на $[a;b]$, а $a$ и $b$ обычно — точки пересечения. Объём тела, полученного вращением фигуры под графиком $y=f(x)$ вокруг оси $Ox$: $V=\\pi\\int_a^b f^2(x)\\,dx$. Пример: линии $y=x^2$ и $y=x$ пересекаются при $x=0$ и $x=1$, на $[0;1]$ $x\\ge x^2$, поэтому $S=\\int_0^1(x-x^2)\\,dx=\\frac12-\\frac13=\\frac16$. Вращая $y=x$, $x\\in[0;3]$, получаем конус: $V=\\pi\\int_0^3x^2\\,dx=9\\pi$. Типичные ошибки: принимать интеграл за площадь там, где функция отрицательна (нужен модуль); путать, какая функция сверху при вычитании; забывать $\\pi$ или квадрат в формуле объёма.',
    'If $f(x)\\ge0$ on $[a,b]$, the area of the region bounded by $y=f(x)$, $y=0$, $x=a$, $x=b$ is $S=\\int_a^b f(x)\\,dx=F(b)-F(a)$ (the Newton–Leibniz formula). The area between two curves is $S=\\int_a^b (f(x)-g(x))\\,dx$, where $f(x)\\ge g(x)$ on $[a,b]$ and $a$, $b$ are usually the intersection points. Rotating the region under $y=f(x)$ about the $x$-axis gives a solid of volume $V=\\pi\\int_a^b f^2(x)\\,dx$. Example: $y=x^2$ and $y=x$ meet at $x=0$ and $x=1$, and $x\\ge x^2$ on $[0,1]$, so $S=\\int_0^1(x-x^2)\\,dx=\\frac12-\\frac13=\\frac16$. Rotating $y=x$, $x\\in[0,3]$ gives a cone: $V=\\pi\\int_0^3x^2\\,dx=9\\pi$. Typical mistakes: treating the integral as area where the function is negative (take the absolute value); mixing up which curve is on top; forgetting $\\pi$ or the square in the volume formula.',
  ),
  templates: {
    easy: (r) => {
      if (r.int(0, 2) > 0) {
        const a = r.int(1, 3);
        const c = r.int(0, 6);
        const b = r.int(1, 3);
        const f = poly([a, 'x^2'], [c, '']);
        const F = poly([a, `\\frac{x^3}{3}`], [c, 'x']);
        const nn = a * b ** 3 + 3 * c * b;
        return num(
          T(
            `$y=${f}$, $y=0$, $x=0$, $x=${b}$ chiziqlar bilan chegaralangan figuraning yuzini toping.`,
            `Найдите площадь фигуры, ограниченной линиями $y=${f}$, $y=0$, $x=0$, $x=${b}$.`,
            `Find the area of the region bounded by $y=${f}$, $y=0$, $x=0$, $x=${b}$.`,
          ),
          nn / 3,
          [
            Z(`$S=\\int_0^{${b}}(${f})\\,dx=\\left.\\left(${F}\\right)\\right|_0^{${b}}$`),
            Z(`$S=${frac(a * b ** 3, 3)}${c ? `+${c * b}` : ''}=${frac(nn, 3)}$`),
          ],
          [
            T(
              '$[0;' + b + ']$ da funksiya musbat, demak yuza integralga teng.',
              'На $[0;' + b + ']$ функция положительна, значит площадь равна интегралу.',
              'The function is positive on $[0,' + b + ']$, so the area equals the integral.',
            ),
            T(
              "Boshlang'ich funksiya: $\\int x^2dx=\\frac{x^3}{3}$, $\\int c\\,dx=cx$.",
              'Первообразная: $\\int x^2dx=\\frac{x^3}{3}$, $\\int c\\,dx=cx$.',
              'Antiderivative: $\\int x^2dx=\\frac{x^3}{3}$, $\\int c\\,dx=cx$.',
            ),
            T(
              `$F(x)=${F}$; $F(${b})-F(0)$ ni hisoblang.`,
              `$F(x)=${F}$; вычислите $F(${b})-F(0)$.`,
              `$F(x)=${F}$; compute $F(${b})-F(0)$.`,
            ),
          ],
          `(${a}*x**2+${c}).integrate((x,0,${b}))`,
          fracPlain(nn, 3),
        );
      }
      const k = r.int(1, 3);
      const m = r.int(1, 4);
      const f = k === 1 ? `${m * m}-x^2` : `${k}(${m * m}-x^2)`;
      const v = 4 * k * m ** 3;
      return num(
        T(
          `$y=${f}$ parabola va $Ox$ o'qi bilan chegaralangan figuraning yuzini toping.`,
          `Найдите площадь фигуры, ограниченной параболой $y=${f}$ и осью $Ox$.`,
          `Find the area enclosed by the parabola $y=${f}$ and the $x$-axis.`,
        ),
        v / 3,
        [
          T(
            `$Ox$ bilan kesishish: $x=\\pm${m}$.`,
            `Пересечение с $Ox$: $x=\\pm${m}$.`,
            `It meets the $x$-axis at $x=\\pm${m}$.`,
          ),
          Z(
            `$S=\\int_{-${m}}^{${m}}${k === 1 ? '' : k}(${m * m}-x^2)\\,dx=${k === 1 ? '' : k}\\left(${2 * m ** 3}-\\frac{${2 * m ** 3}}{3}\\right)=${frac(v, 3)}$`,
          ),
        ],
        [
          T(
            'Integral chegaralari — parabolaning nollari.',
            'Пределы интегрирования — нули параболы.',
            'The limits of integration are the zeros of the parabola.',
          ),
          T(
            'Kesishish nuqtalari orasida parabola $Ox$ dan yuqorida.',
            'Между точками пересечения парабола выше оси $Ox$.',
            'Between those points the parabola is above the $x$-axis.',
          ),
          T(
            `Juftlikdan foydalaning: $\\int_{-${m}}^{${m}}=2\\int_0^{${m}}$.`,
            `Используйте чётность: $\\int_{-${m}}^{${m}}=2\\int_0^{${m}}$.`,
            `Use symmetry: $\\int_{-${m}}^{${m}}=2\\int_0^{${m}}$.`,
          ),
        ],
        `(${k}*(${m * m}-x**2)).integrate((x,-${m},${m}))`,
        fracPlain(v, 3),
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = r.int(-3, 2);
        const q = p + r.int(1, 4);
        const line = poly([p + q, 'x'], [-p * q, '']);
        const d = q - p;
        return num(
          T(
            `$y=x^2$ va $y=${line}$ chiziqlar bilan chegaralangan figuraning yuzini toping.`,
            `Найдите площадь фигуры, ограниченной линиями $y=x^2$ и $y=${line}$.`,
            `Find the area of the region bounded by $y=x^2$ and $y=${line}$.`,
          ),
          d ** 3 / 6,
          [
            T(
              `Kesishish: $x^2=${line}\\Rightarrow x=${p}$, $x=${q}$.`,
              `Пересечение: $x^2=${line}\\Rightarrow x=${p}$, $x=${q}$.`,
              `Intersection: $x^2=${line}\\Rightarrow x=${p}$, $x=${q}$.`,
            ),
            Z(
              `$S=\\int_{${p}}^{${q}}(${line}-x^2)\\,dx=\\int_{${p}}^{${q}}(x-${pN(p)})(${q}-x)\\,dx=\\frac{(${q}-${pN(p)})^3}{6}=${frac(d ** 3, 6)}$`,
            ),
          ],
          [
            T(
              'Avval kesishish nuqtalarini toping.',
              'Сначала найдите точки пересечения.',
              'First find the intersection points.',
            ),
            T(
              "Ular orasida to'g'ri chiziq paraboladan yuqorida.",
              'Между ними прямая лежит выше параболы.',
              'Between them the line lies above the parabola.',
            ),
            T(
              'Yuza $\\int(\\text{yuqori}-\\text{quyi})\\,dx$.',
              'Площадь $\\int(\\text{верхняя}-\\text{нижняя})\\,dx$.',
              'Area $=\\int(\\text{top}-\\text{bottom})\\,dx$.',
            ),
          ],
          `(${pN(p + q)}*x-${pN(p * q)}-x**2).integrate((x,${p},${q}))`,
          fracPlain(d ** 3, 6),
        );
      }
      const piHint = T(
        "Javobni $\\pi$ ga bo'lib yozing: $V=c\\pi$ bo'lsa, $c$ ni kiriting.",
        'Запишите ответ, делённый на $\\pi$: если $V=c\\pi$, введите $c$.',
        'Give the answer divided by $\\pi$: if $V=c\\pi$, enter $c$.',
      );
      if (kind === 1) {
        const k = r.int(1, 4);
        const h = r.int(1, 5);
        const nn = k * k * h ** 3;
        const f = k === 1 ? 'x' : `${cv(k, 'x')}`;
        return num(
          T(
            `$y=${f}$, $y=0$, $x=${h}$ chiziqlar bilan chegaralangan figura $Ox$ o'qi atrofida aylantirildi. Hosil bo'lgan jism hajmini toping. ${piHint.uz}`,
            `Фигуру, ограниченную линиями $y=${f}$, $y=0$, $x=${h}$, вращают вокруг оси $Ox$. Найдите объём тела. ${piHint.ru}`,
            `The region bounded by $y=${f}$, $y=0$, $x=${h}$ is rotated about the $x$-axis. Find the volume. ${piHint.en}`,
          ),
          nn / 3,
          [
            Z(
              `$V=\\pi\\int_0^{${h}}(${f})^2\\,dx=\\pi\\cdot${k * k}\\cdot\\frac{x^3}{3}\\Big|_0^{${h}}$`,
            ),
            Z(`$V=${cv(frac(nn, 3), '\\pi')}$, $c=${frac(nn, 3)}$`),
          ],
          [
            T(
              'Aylanish jismi hajmi: $V=\\pi\\int_a^b f^2(x)\\,dx$.',
              'Объём тела вращения: $V=\\pi\\int_a^b f^2(x)\\,dx$.',
              'Volume of revolution: $V=\\pi\\int_a^b f^2(x)\\,dx$.',
            ),
            T(
              `Chegaralar: $0$ dan $${h}$ gacha; $f^2=${cv(k * k, 'x')}^2$.`,
              `Пределы: от $0$ до $${h}$; $f^2=${cv(k * k, 'x')}^2$.`,
              `Limits: from $0$ to $${h}$; $f^2=${cv(k * k, 'x')}^2$.`,
            ),
            T(
              'Tekshiruv: bu konus, $V=\\frac13\\pi R^2H$.',
              'Проверка: это конус, $V=\\frac13\\pi R^2H$.',
              'Check: this is a cone, $V=\\frac13\\pi R^2H$.',
            ),
          ],
          `((${k}*x)**2).integrate((x,0,${h}))`,
          fracPlain(nn, 3),
        );
      }
      const a = r.int(1, 4);
      const b = r.int(1, 5);
      const nn = a * b * b;
      const f = a === 1 ? '\\sqrt{x}' : `\\sqrt{${cv(a, 'x')}}`;
      return num(
        T(
          `$y=${f}$, $y=0$, $x=${b}$ chiziqlar bilan chegaralangan figura $Ox$ o'qi atrofida aylantirildi. Jism hajmini toping. ${piHint.uz}`,
          `Фигуру, ограниченную линиями $y=${f}$, $y=0$, $x=${b}$, вращают вокруг оси $Ox$. Найдите объём тела. ${piHint.ru}`,
          `The region bounded by $y=${f}$, $y=0$, $x=${b}$ is rotated about the $x$-axis. Find the volume. ${piHint.en}`,
        ),
        nn / 2,
        [
          Z(`$V=\\pi\\int_0^{${b}}(${f})^2\\,dx=\\pi\\int_0^{${b}}${a === 1 ? '' : a}x\\,dx$`),
          Z(
            `$V=\\pi\\cdot${a}\\cdot\\frac{${b}^2}{2}=${cv(frac(nn, 2), '\\pi')}$, $c=${frac(nn, 2)}$`,
          ),
        ],
        [
          T(
            'Formula: $V=\\pi\\int_a^b f^2(x)\\,dx$.',
            'Формула: $V=\\pi\\int_a^b f^2(x)\\,dx$.',
            'Formula: $V=\\pi\\int_a^b f^2(x)\\,dx$.',
          ),
          T(
            `Ildiz kvadrati: $(${f})^2=${cv(a === 1 ? '' : a, 'x')}$.`,
            `Квадрат корня: $(${f})^2=${cv(a === 1 ? '' : a, 'x')}$.`,
            `Squaring the root: $(${f})^2=${cv(a === 1 ? '' : a, 'x')}$.`,
          ),
          T(
            `$\\int x\\,dx=\\frac{x^2}{2}$; chegaralar $0$ va $${b}$.`,
            `$\\int x\\,dx=\\frac{x^2}{2}$; пределы $0$ и $${b}$.`,
            `$\\int x\\,dx=\\frac{x^2}{2}$; limits $0$ and $${b}$.`,
          ),
        ],
        `(${a}*x).integrate((x,0,${b}))`,
        fracPlain(nn, 2),
      );
    },
    hard: (r) => {
      const kind = r.int(0, 3);
      if (kind === 0) {
        const k = r.int(1, 4);
        const v = k ** 4;
        return num(
          T(
            `$y=x^3$ va $y=${cv(k === 1 ? '' : k * k, 'x')}$ chiziqlar bilan chegaralangan figuraning yuzini toping.`,
            `Найдите площадь фигуры, ограниченной линиями $y=x^3$ и $y=${cv(k === 1 ? '' : k * k, 'x')}$.`,
            `Find the area of the region bounded by $y=x^3$ and $y=${cv(k === 1 ? '' : k * k, 'x')}$.`,
          ),
          v / 2,
          [
            T(
              `Kesishish: $x^3=${cv(k * k, 'x')}\\Rightarrow x=0,\\ \\pm${k}$. Figura ikki simmetrik bo'lakdan iborat.`,
              `Пересечение: $x^3=${cv(k * k, 'x')}\\Rightarrow x=0,\\ \\pm${k}$. Фигура состоит из двух симметричных частей.`,
              `Intersection: $x^3=${cv(k * k, 'x')}\\Rightarrow x=0,\\ \\pm${k}$. The region has two symmetric parts.`,
            ),
            Z(
              `$S=2\\int_0^{${k}}(${cv(k * k, 'x')}-x^3)\\,dx=2\\left(\\frac{${k ** 4}}{2}-\\frac{${k ** 4}}{4}\\right)=${frac(v, 2)}$`,
            ),
          ],
          [
            T(
              'Barcha kesishish nuqtalarini toping — ular uchta.',
              'Найдите все точки пересечения — их три.',
              'Find all intersection points — there are three.',
            ),
            T(
              `$[0;${k}]$ da $${cv(k * k, 'x')}\\ge x^3$, $[-${k};0]$ da aksincha.`,
              `На $[0;${k}]$ $${cv(k * k, 'x')}\\ge x^3$, на $[-${k};0]$ наоборот.`,
              `On $[0,${k}]$, $${cv(k * k, 'x')}\\ge x^3$; on $[-${k},0]$ it is the other way round.`,
            ),
            T(
              "Ikkala funksiya toq — yuzalar teng, bittasini ikkiga ko'paytiring.",
              'Обе функции нечётные — площади частей равны, удвойте одну.',
              'Both functions are odd, so the two parts are equal — double one of them.',
            ),
          ],
          `2*(${k * k}*x-x**3).integrate((x,0,${k}))`,
          fracPlain(v, 2),
        );
      }
      if (kind === 1) {
        const a = r.pick([3, 6]);
        const b = r.int(1, 6);
        const Sv = (a * b ** 3) / 3;
        return num(
          T(
            `$y=${cv(a, 'x')}^2$, $y=0$, $x=0$, $x=b$ ($b>0$) chiziqlar bilan chegaralangan figura yuzi $${Sv}$ ga teng. $b$ ni toping.`,
            `Площадь фигуры, ограниченной линиями $y=${cv(a, 'x')}^2$, $y=0$, $x=0$, $x=b$ ($b>0$), равна $${Sv}$. Найдите $b$.`,
            `The region bounded by $y=${cv(a, 'x')}^2$, $y=0$, $x=0$, $x=b$ ($b>0$) has area $${Sv}$. Find $b$.`,
          ),
          b,
          [
            Z(`$\\int_0^b ${cv(a, 'x')}^2\\,dx=${cv(a === 3 ? '' : a / 3, 'b')}^3$`),
            Z(
              `$${cv(a === 3 ? '' : a / 3, 'b')}^3=${Sv}\\Rightarrow b^3=${b ** 3}\\Rightarrow b=${b}$`,
            ),
          ],
          [
            T(
              'Yuzani $b$ orqali integral bilan ifodalang.',
              'Выразите площадь через $b$ с помощью интеграла.',
              'Express the area in terms of $b$ using an integral.',
            ),
            T(
              `$\\int ${cv(a, 'x')}^2dx=${cv(a === 3 ? '' : a / 3, 'x')}^3$.`,
              `$\\int ${cv(a, 'x')}^2dx=${cv(a === 3 ? '' : a / 3, 'x')}^3$.`,
              `$\\int ${cv(a, 'x')}^2dx=${cv(a === 3 ? '' : a / 3, 'x')}^3$.`,
            ),
            T(
              'Tenglamani yeching va kub ildiz chiqaring.',
              'Решите уравнение и извлеките кубический корень.',
              'Solve the equation by taking a cube root.',
            ),
          ],
          `[t for t in solve(Eq((${a}*x**2).integrate((x,0,b)),${Sv}),b) if t.is_real][0]`,
        );
      }
      if (kind === 2) {
        const m = r.int(1, 3);
        const nn = 2 * m ** 5;
        const line = m === 1 ? 'x' : `${cv(m, 'x')}`;
        return num(
          T(
            `$y=${line}$ va $y=x^2$ chiziqlar bilan chegaralangan figura $Ox$ o'qi atrofida aylantirildi. Hosil bo'lgan jism hajmini toping. Javobni $\\pi$ ga bo'lib yozing.`,
            `Фигуру, ограниченную линиями $y=${line}$ и $y=x^2$, вращают вокруг оси $Ox$. Найдите объём тела. Ответ запишите, делённый на $\\pi$.`,
            `The region bounded by $y=${line}$ and $y=x^2$ is rotated about the $x$-axis. Find the volume. Give the answer divided by $\\pi$.`,
          ),
          nn / 15,
          [
            T(
              `Kesishish: $x=0$, $x=${m}$. Jism — "konusdan paraboloid olib tashlangan" shakl: $V=\\pi\\int_0^{${m}}\\left(${pN(line)}^2-x^4\\right)dx$.`,
              `Пересечение: $x=0$, $x=${m}$. Тело — «конус без параболоида»: $V=\\pi\\int_0^{${m}}\\left(${pN(line)}^2-x^4\\right)dx$.`,
              `Intersection: $x=0$, $x=${m}$. The solid is a cone with a paraboloid removed: $V=\\pi\\int_0^{${m}}\\left(${pN(line)}^2-x^4\\right)dx$.`,
            ),
            Z(
              `$V=\\pi\\left(\\frac{${m * m}\\cdot${m ** 3}}{3}-\\frac{${m ** 5}}{5}\\right)=${cv(frac(nn, 15), '\\pi')}$`,
            ),
          ],
          [
            T(
              'Aylanish jismida tashqi va ichki radiuslar bor: $V=\\pi\\int(R^2-r^2)\\,dx$.',
              'У тела есть внешний и внутренний радиусы: $V=\\pi\\int(R^2-r^2)\\,dx$.',
              'The solid has an outer and an inner radius: $V=\\pi\\int(R^2-r^2)\\,dx$.',
            ),
            T(
              `$[0;${m}]$ da $${line}\\ge x^2$: $R=${line}$, $r=x^2$.`,
              `На $[0;${m}]$ $${line}\\ge x^2$: $R=${line}$, $r=x^2$.`,
              `On $[0,${m}]$, $${line}\\ge x^2$: $R=${line}$, $r=x^2$.`,
            ),
            T(
              'Xato: $\\pi\\int(R-r)^2dx$ deb yozmang — kvadratlar ayirmasi kerak.',
              'Ошибка: не пишите $\\pi\\int(R-r)^2dx$ — нужна разность квадратов.',
              'Pitfall: do not write $\\pi\\int(R-r)^2dx$ — you need a difference of squares.',
            ),
          ],
          `((${m}*x)**2-x**4).integrate((x,0,${m}))`,
          fracPlain(nn, 15),
        );
      }
      const s = r.int(1, 3);
      const p = r.int(0, 2 * s * s);
      const q = 2 * s * s - p;
      const nn = 8 * s ** 3;
      const f1 = poly([1, 'x^2'], [-p, '']);
      const f2 = poly([q, ''], [-1, 'x^2']);
      return num(
        T(
          `$y=${f1}$ va $y=${f2}$ parabolalar bilan chegaralangan figuraning yuzini toping.`,
          `Найдите площадь фигуры, ограниченной параболами $y=${f1}$ и $y=${f2}$.`,
          `Find the area enclosed by the parabolas $y=${f1}$ and $y=${f2}$.`,
        ),
        nn / 3,
        [
          T(
            `Kesishish: $${f1}=${f2}\\Rightarrow 2x^2=${p + q}\\Rightarrow x=\\pm${s}$.`,
            `Пересечение: $${f1}=${f2}\\Rightarrow 2x^2=${p + q}\\Rightarrow x=\\pm${s}$.`,
            `Intersection: $${f1}=${f2}\\Rightarrow 2x^2=${p + q}\\Rightarrow x=\\pm${s}$.`,
          ),
          Z(
            `$S=\\int_{-${s}}^{${s}}(${2 * s * s}-2x^2)\\,dx=${4 * s ** 3}-\\frac{${4 * s ** 3}}{3}=${frac(nn, 3)}$`,
          ),
        ],
        [
          T(
            'Ikki parabolaning kesishish nuqtalarini toping.',
            'Найдите точки пересечения двух парабол.',
            'Find where the two parabolas meet.',
          ),
          T(
            `Ular orasida $y=${f2}$ yuqorida turadi.`,
            `Между ними сверху находится $y=${f2}$.`,
            `Between them, $y=${f2}$ is on top.`,
          ),
          T(
            `Ayirma: $(${f2})-${pN(f1)}=${2 * s * s}-2x^2$; juftlikdan foydalaning.`,
            `Разность: $(${f2})-${pN(f1)}=${2 * s * s}-2x^2$; используйте чётность.`,
            `Difference: $(${f2})-${pN(f1)}=${2 * s * s}-2x^2$; use symmetry.`,
          ),
        ],
        `(${q}-x**2-(x**2-${p})).integrate((x,-${s},${s}))`,
        fracPlain(nn, 3),
      );
    },
  },
};

/* =====================================================================
 * Binomial theorem
 * ===================================================================== */
const binomial: SkillDef = {
  id: 'g11-binomial',
  title: T(
    'Nyuton binomi va kombinatorika',
    'Бином Ньютона и комбинаторика',
    'The binomial theorem',
  ),
  theory: T(
    "Nyuton binomi: $(a+b)^n=\\sum_{k=0}^{n}C_n^k a^{n-k}b^k$, bu yerda $C_n^k=\\frac{n!}{k!(n-k)!}$ — $n$ ta elementdan $k$ tadan guruhlashlar soni (binomial koeffitsiyent). Umumiy had: $T_{k+1}=C_n^k a^{n-k}b^k$ (hadlar $k=0$ dan boshlab sanaladi). Xossalar: $C_n^k=C_n^{n-k}$, $C_n^k+C_n^{k+1}=C_{n+1}^{k+1}$ (Paskal uchburchagi), $C_n^0+C_n^1+\\dots+C_n^n=2^n$; yoyilmada $n+1$ ta had bor. Ko'phad koeffitsiyentlari yig'indisi uning $x=1$ dagi qiymatiga teng. Misol: $(x+2)^5$ da $x^3$ oldidagi koeffitsiyent: $T_3=C_5^2x^3\\cdot2^2=10\\cdot4x^3$, ya'ni $40$. Misol: $\\left(x+\\frac1x\\right)^4$ ning ozod hadi: $x^{4-k}x^{-k}=x^0\\Rightarrow k=2$, $C_4^2=6$. Tipik xatolar: had raqami bilan $k$ ni adashtirish ($T_{k+1}$, $T_k$ emas); $b$ ning darajasini (va ishorasini) koeffitsiyentga kiritmaslik, masalan $(x-2)^5$ da $(-2)^k$.",
    'Бином Ньютона: $(a+b)^n=\\sum_{k=0}^{n}C_n^k a^{n-k}b^k$, где $C_n^k=\\frac{n!}{k!(n-k)!}$ — число сочетаний из $n$ по $k$ (биномиальный коэффициент). Общий член: $T_{k+1}=C_n^k a^{n-k}b^k$ (члены нумеруются с $k=0$). Свойства: $C_n^k=C_n^{n-k}$, $C_n^k+C_n^{k+1}=C_{n+1}^{k+1}$ (треугольник Паскаля), $C_n^0+C_n^1+\\dots+C_n^n=2^n$; в разложении $n+1$ член. Сумма коэффициентов многочлена равна его значению при $x=1$. Пример: в $(x+2)^5$ коэффициент при $x^3$: $T_3=C_5^2x^3\\cdot2^2=10\\cdot4x^3$, то есть $40$. Пример: свободный член $\\left(x+\\frac1x\\right)^4$: $x^{4-k}x^{-k}=x^0\\Rightarrow k=2$, $C_4^2=6$. Типичные ошибки: путать номер члена и $k$ ($T_{k+1}$, а не $T_k$); не включать в коэффициент степень (и знак) $b$, например в $(x-2)^5$ множитель $(-2)^k$.',
    "Binomial theorem: $(a+b)^n=\\sum_{k=0}^{n}C_n^k a^{n-k}b^k$, where $C_n^k=\\binom{n}{k}=\\frac{n!}{k!(n-k)!}$ is the number of ways to choose $k$ of $n$ items (a binomial coefficient). General term: $T_{k+1}=C_n^k a^{n-k}b^k$ (terms are counted from $k=0$). Properties: $C_n^k=C_n^{n-k}$, $C_n^k+C_n^{k+1}=C_{n+1}^{k+1}$ (Pascal's triangle), $C_n^0+C_n^1+\\dots+C_n^n=2^n$; the expansion has $n+1$ terms. The sum of the coefficients of a polynomial is its value at $x=1$. Example: in $(x+2)^5$ the coefficient of $x^3$ is from $T_3=C_5^2x^3\\cdot2^2=10\\cdot4x^3$, i.e. $40$. Example: the constant term of $\\left(x+\\frac1x\\right)^4$: $x^{4-k}x^{-k}=x^0\\Rightarrow k=2$, giving $C_4^2=6$. Typical mistakes: confusing the term number with $k$ (it is $T_{k+1}$, not $T_k$); leaving the power (and sign) of $b$ out of the coefficient, e.g. the factor $(-2)^k$ in $(x-2)^5$.",
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.int(5, 12);
        const k = r.int(2, 4);
        const v = C(n, k);
        let numStr = '';
        for (let i = 0; i < k; i++) numStr += (i ? '\\cdot' : '') + (n - i);
        let denStr = '';
        for (let i = 1; i <= k; i++) denStr += (i > 1 ? '\\cdot' : '') + i;
        return num(
          T(
            `$C_{${n}}^{${k}}$ ni hisoblang.`,
            `Вычислите $C_{${n}}^{${k}}$.`,
            `Compute $C_{${n}}^{${k}}=\\binom{${n}}{${k}}$.`,
          ),
          v,
          [
            Z(`$C_{${n}}^{${k}}=\\frac{${n}!}{${k}!\\cdot${n - k}!}=\\frac{${numStr}}{${denStr}}$`),
            Z(`$C_{${n}}^{${k}}=${v}$`),
          ],
          [
            T(
              'Formula: $C_n^k=\\frac{n!}{k!(n-k)!}$.',
              'Формула: $C_n^k=\\frac{n!}{k!(n-k)!}$.',
              'Formula: $C_n^k=\\frac{n!}{k!(n-k)!}$.',
            ),
            T(
              `$${n - k}!$ qisqaradi: suratda $${k}$ ta ko'paytuvchi qoladi.`,
              `$${n - k}!$ сокращается: в числителе остаётся $${k}$ множителя.`,
              `$${n - k}!$ cancels, leaving $${k}$ factors on top.`,
            ),
            T(
              `Suratni $${k}!$ ga bo'ling.`,
              `Разделите числитель на $${k}!$.`,
              `Divide the numerator by $${k}!$.`,
            ),
          ],
          `((x+1)**${n}).expand().coeff(x,${k})`,
        );
      }
      if (kind === 1) {
        const a = r.int(1, 3);
        const b = r.nz(-2, 3);
        const n = r.int(3, 6);
        const e = `${pN(poly([a, 'x'], [b, '']))}^{${n}}`;
        return num(
          T(
            `$${e}$ yoyilmasidagi barcha koeffitsiyentlar yig'indisini toping.`,
            `Найдите сумму всех коэффициентов разложения $${e}$.`,
            `Find the sum of all coefficients in the expansion of $${e}$.`,
          ),
          (a + b) ** n,
          [
            T(
              "Koeffitsiyentlar yig'indisi = ko'phadning $x=1$ dagi qiymati.",
              'Сумма коэффициентов = значение многочлена при $x=1$.',
              'Sum of coefficients = value of the polynomial at $x=1$.',
            ),
            Z(`$(${a}+${pr(b)})^{${n}}=${a + b}^{${n}}=${(a + b) ** n}$`),
          ],
          [
            T(
              'Qavslarni ochish shart emas.',
              'Раскрывать скобки не нужно.',
              'There is no need to expand.',
            ),
            T(
              "$x=1$ qo'yilganda har bir had o'z koeffitsiyentiga aylanadi.",
              'При $x=1$ каждый член становится своим коэффициентом.',
              'At $x=1$ every term becomes just its coefficient.',
            ),
            T(
              `$x=1$ ni qo'ying: $(${a}+${pr(b)})^{${n}}$.`,
              `Подставьте $x=1$: $(${a}+${pr(b)})^{${n}}$.`,
              `Substitute $x=1$: $(${a}+${pr(b)})^{${n}}$.`,
            ),
          ],
          `((${a}*x${sN(b)})**${n}).subs(x,1)`,
        );
      }
      const n = r.int(4, 10);
      const b = r.nz(-5, 5);
      const e = `${pN(poly([1, 'x'], [b, '']))}^{${n}}`;
      return num(
        T(
          `$${e}$ yoyilmasida $x^{${n - 1}}$ oldidagi koeffitsiyentni toping.`,
          `Найдите коэффициент при $x^{${n - 1}}$ в разложении $${e}$.`,
          `Find the coefficient of $x^{${n - 1}}$ in the expansion of $${e}$.`,
        ),
        n * b,
        [
          Z(`$T_2=C_{${n}}^{1}x^{${n - 1}}\\cdot ${pN(b)}^1$`),
          T(
            `Koeffitsiyent: $${n}\\cdot${pr(b)}=${n * b}$.`,
            `Коэффициент: $${n}\\cdot${pr(b)}=${n * b}$.`,
            `Coefficient: $${n}\\cdot${pr(b)}=${n * b}$.`,
          ),
        ],
        [
          T(
            'Umumiy had: $T_{k+1}=C_n^kx^{n-k}b^k$.',
            'Общий член: $T_{k+1}=C_n^kx^{n-k}b^k$.',
            'General term: $T_{k+1}=C_n^kx^{n-k}b^k$.',
          ),
          T(
            `$x^{${n - 1}}$ uchun $k=1$.`,
            `Для $x^{${n - 1}}$ нужно $k=1$.`,
            `For $x^{${n - 1}}$ you need $k=1$.`,
          ),
          T(
            `$C_{${n}}^1=${n}$; $b$ ning ishorasini unutmang.`,
            `$C_{${n}}^1=${n}$; не забудьте знак $b$.`,
            `$C_{${n}}^1=${n}$; keep the sign of $b$.`,
          ),
        ],
        `((x${sN(b)})**${n}).expand().coeff(x,${n - 1})`,
      );
    },
    medium: (r) => {
      if (r.int(0, 2) > 0) {
        const a = r.pick([1, 2, 3, -1, -2]);
        const b = r.nz(-3, 3);
        const n = r.int(4, 7);
        const k = r.int(1, n - 1);
        const j = n - k;
        const v = C(n, j) * a ** k * b ** j;
        const e = `${pN(poly([a, 'x'], [b, '']))}^{${n}}`;
        const xk = k === 1 ? 'x' : `x^{${k}}`;
        return num(
          T(
            `$${e}$ yoyilmasida $${xk}$ oldidagi koeffitsiyentni toping.`,
            `Найдите коэффициент при $${xk}$ в разложении $${e}$.`,
            `Find the coefficient of $${xk}$ in the expansion of $${e}$.`,
          ),
          v,
          [
            Z(`$T_{${j + 1}}=C_{${n}}^{${j}}(${cv(a, 'x')})^{${k}}\\cdot ${pN(b)}^{${j}}$`),
            Z(
              `$C_{${n}}^{${j}}\\cdot${pr(a)}^{${k}}\\cdot${pr(b)}^{${j}}=${C(n, j)}\\cdot${pr(a ** k)}\\cdot${pr(b ** j)}=${v}$`,
            ),
          ],
          [
            T(
              `Umumiy had: $T_{j+1}=C_{${n}}^{j}(${cv(a, 'x')})^{${n}-j}(${b})^{j}$.`,
              `Общий член: $T_{j+1}=C_{${n}}^{j}(${cv(a, 'x')})^{${n}-j}(${b})^{j}$.`,
              `General term: $T_{j+1}=C_{${n}}^{j}(${cv(a, 'x')})^{${n}-j}(${b})^{j}$.`,
            ),
            T(
              `$x$ ning darajasi $${n}-j=${k}$, demak $j=${j}$.`,
              `Степень $x$: $${n}-j=${k}$, значит $j=${j}$.`,
              `The power of $x$ is $${n}-j=${k}$, so $j=${j}$.`,
            ),
            T(
              `Koeffitsiyentga $${pr(a)}^{${k}}$ va $${pr(b)}^{${j}}$ ham kiradi.`,
              `В коэффициент входят также $${pr(a)}^{${k}}$ и $${pr(b)}^{${j}}$.`,
              `The coefficient also includes $${pr(a)}^{${k}}$ and $${pr(b)}^{${j}}$.`,
            ),
          ],
          `((${a}*x${sN(b)})**${n}).expand().coeff(x,${k})`,
        );
      }
      const B = r.int(5, 9);
      const G = r.int(4, 8);
      const i = r.int(1, 3);
      const j = r.int(1, 3);
      const v = C(B, i) * C(G, j);
      return num(
        T(
          `Sinfda $${B}$ o'g'il va $${G}$ qiz bor. $${i}$ o'g'il va $${j}$ qizdan iborat guruhni necha usulda tanlash mumkin?`,
          `В классе $${B}$ мальчиков и $${G}$ девочек. Сколькими способами можно выбрать группу из $${i}$ мальчиков и $${j}$ девочек?`,
          `A class has $${B}$ boys and $${G}$ girls. In how many ways can a group of $${i}$ boys and $${j}$ girls be chosen?`,
        ),
        v,
        [
          T(
            `O'g'illar: $C_{${B}}^{${i}}=${C(B, i)}$, qizlar: $C_{${G}}^{${j}}=${C(G, j)}$.`,
            `Мальчики: $C_{${B}}^{${i}}=${C(B, i)}$, девочки: $C_{${G}}^{${j}}=${C(G, j)}$.`,
            `Boys: $C_{${B}}^{${i}}=${C(B, i)}$, girls: $C_{${G}}^{${j}}=${C(G, j)}$.`,
          ),
          T(
            `Ko'paytirish qoidasi: $${C(B, i)}\\cdot${C(G, j)}=${v}$.`,
            `Правило произведения: $${C(B, i)}\\cdot${C(G, j)}=${v}$.`,
            `Product rule: $${C(B, i)}\\cdot${C(G, j)}=${v}$.`,
          ),
        ],
        [
          T(
            'Tartib muhim emas — bu guruhlashlar ($C_n^k$).',
            'Порядок не важен — это сочетания ($C_n^k$).',
            'Order does not matter — these are combinations ($C_n^k$).',
          ),
          T(
            "O'g'illar va qizlarni alohida tanlang.",
            'Выбирайте мальчиков и девочек отдельно.',
            'Choose the boys and the girls separately.',
          ),
          T(
            "Mustaqil tanlovlar soni ko'paytiriladi.",
            'Числа независимых выборов перемножаются.',
            'Numbers of independent choices multiply.',
          ),
        ],
        `((x+1)**${B}).expand().coeff(x,${i})*((x+1)**${G}).expand().coeff(x,${j})`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 2) {
        const n = r.int(5, 20);
        const v = C(n, 2);
        return num(
          T(
            `Turnirda har bir ishtirokchi qolganlarning har biri bilan bir martadan o'ynadi. Jami $${v}$ ta o'yin bo'ldi. Nechta ishtirokchi bor edi?`,
            `В турнире каждый участник сыграл с каждым по одному разу. Всего было сыграно $${v}$ партий. Сколько было участников?`,
            `In a tournament every player played every other player exactly once. There were $${v}$ games in total. How many players were there?`,
          ),
          n,
          [
            T(
              `O'yinlar soni $C_n^2=\\frac{n(n-1)}{2}=${v}$, ya'ni $n(n-1)=${2 * v}$.`,
              `Число партий $C_n^2=\\frac{n(n-1)}{2}=${v}$, т.е. $n(n-1)=${2 * v}$.`,
              `Number of games $C_n^2=\\frac{n(n-1)}{2}=${v}$, i.e. $n(n-1)=${2 * v}$.`,
            ),
            T(
              `$n^2-n-${2 * v}=0$, musbat ildiz $n=${n}$ ($${n}\\cdot${n - 1}=${2 * v}$).`,
              `$n^2-n-${2 * v}=0$, положительный корень $n=${n}$ ($${n}\\cdot${n - 1}=${2 * v}$).`,
              `$n^2-n-${2 * v}=0$; the positive root is $n=${n}$ ($${n}\\cdot${n - 1}=${2 * v}$).`,
            ),
          ],
          [
            T(
              "Har bir o'yin — ikki kishilik juftlik.",
              'Каждая партия — это пара участников.',
              'Each game is a pair of players.',
            ),
            T(
              'Juftliklar soni $C_n^2=\\frac{n(n-1)}{2}$.',
              'Число пар $C_n^2=\\frac{n(n-1)}{2}$.',
              'The number of pairs is $C_n^2=\\frac{n(n-1)}{2}$.',
            ),
            T(
              "Ketma-ket ikki sonning ko'paytmasi $" + 2 * v + "$ bo'ladigan $n$ ni toping.",
              'Найдите $n$, при котором произведение двух соседних чисел равно $' + 2 * v + '$.',
              'Find $n$ such that the product of two consecutive numbers is $' + 2 * v + '$.',
            ),
          ],
          `max(solve(Eq(n*(n-1)/2,${v}),n))`,
        );
      }
      const c = r.nz(-3, 3);
      const sq = kind === 0;
      const n = sq ? r.pick([3, 6, 9]) : r.pick([2, 4, 6, 8]);
      const k = sq ? (2 * n) / 3 : n / 2;
      const v = C(n, k) * c ** k;
      const first = sq ? 'x^2' : 'x';
      const e = `\\left(${first}${c < 0 ? '-' : '+'}\\frac{${Math.abs(c)}}{x}\\right)^{${n}}`;
      const pw = sq ? `2(${n}-k)-k=${2 * n}-3k` : `(${n}-k)-k=${n}-2k`;
      return num(
        T(
          `$${e}$ yoyilmasining ozod hadini ($x$ qatnashmagan hadini) toping.`,
          `Найдите свободный член (член, не содержащий $x$) разложения $${e}$.`,
          `Find the constant term (the term without $x$) of $${e}$.`,
        ),
        v,
        [
          T(
            `$T_{k+1}=C_{${n}}^{k}(${first})^{${n}-k}\\left(\\frac{${c}}{x}\\right)^k$, $x$ ning darajasi $${pw}$.`,
            `$T_{k+1}=C_{${n}}^{k}(${first})^{${n}-k}\\left(\\frac{${c}}{x}\\right)^k$, степень $x$ равна $${pw}$.`,
            `$T_{k+1}=C_{${n}}^{k}(${first})^{${n}-k}\\left(\\frac{${c}}{x}\\right)^k$; the power of $x$ is $${pw}$.`,
          ),
          Z(
            `$${pw}=0\\Rightarrow k=${k}$; $T_{${k + 1}}=C_{${n}}^{${k}}\\cdot${pr(c)}^{${k}}=${C(n, k)}\\cdot${pr(c ** k)}=${v}$`,
          ),
        ],
        [
          T(
            'Umumiy hadni yozing va $x$ ning darajasini $k$ orqali ifodalang.',
            'Запишите общий член и выразите степень $x$ через $k$.',
            'Write the general term and express the power of $x$ through $k$.',
          ),
          T(
            'Ozod hadda $x$ ning darajasi $0$ ga teng.',
            'У свободного члена степень $x$ равна $0$.',
            'In the constant term the power of $x$ is $0$.',
          ),
          T(
            `$k$ ni topib, $C_{${n}}^{k}\\cdot ${pN(c)}^k$ ni hisoblang.`,
            `Найдите $k$ и вычислите $C_{${n}}^{k}\\cdot ${pN(c)}^k$.`,
            `Find $k$ and compute $C_{${n}}^{k}\\cdot ${pN(c)}^k$.`,
          ),
        ],
        `((${sq ? 'x**2' : 'x'}${sN(c)}/x)**${n}).expand().coeff(x,0)`,
      );
    },
  },
};

/* =====================================================================
 * Variance and standard deviation
 * ===================================================================== */
const SD_PATTERNS: [number[], number][] = [
  [[-3, -1, 0, 1, 3], 2],
  [[-7, -1, 1, 7], 5],
  [[-1, -1, 1, 1], 1],
  [[-6, -2, 0, 2, 6], 4],
  [[-2, -2, -2, 2, 2, 2], 2], // (was [-2,-1,-1,1,1,2] with σ = 1, but its σ is √2)
];
const listUz = (v: number[]) => v.join('; ');
const listEn = (v: number[]) => v.join(', ');
const meanSqVerify = (v: number[]) =>
  `(S(0)+${v.map((x) => `(${x})**2`).join('+')})/${v.length}-((S(0)+${v.join('+')})/${v.length})**2`;

const dispersion: SkillDef = {
  id: 'g11-dispersion',
  title: T(
    'Dispersiya va standart chetlanish',
    'Дисперсия и стандартное отклонение',
    'Variance and standard deviation',
  ),
  theory: T(
    "$x_1,\\dots,x_n$ sonlar to'plamining o'rta qiymati $\\bar x=\\frac{x_1+\\dots+x_n}{n}$. Dispersiya — o'rta qiymatdan chetlanishlar kvadratlarining o'rtachasi: $D=\\frac{(x_1-\\bar x)^2+\\dots+(x_n-\\bar x)^2}{n}$. Qulay formula: $D=\\overline{x^2}-\\bar x^2$ (kvadratlar o'rtachasi minus o'rtacha kvadrati). Standart (o'rtacha kvadratik) chetlanish $\\sigma=\\sqrt D$ — ma'lumotlar o'rtacha qiymat atrofida qanchalik tarqoqligini ko'rsatadi. Tasodifiy miqdor uchun: $M(X)=\\sum p_ix_i$, $D(X)=\\sum p_i(x_i-M)^2=M(X^2)-M^2(X)$. Xossalar: $D(X+b)=D(X)$, $D(aX)=a^2D(X)$; binomial taqsimotda $D=npq$. Misol: $2,4,4,6$: $\\bar x=4$, $D=\\frac{4+0+0+4}{4}=2$, $\\sigma=\\sqrt2$. Tipik xatolar: chetlanishlarni kvadratga oshirmaslik (ularning yig'indisi doim $0$); $D(aX+b)=aD(X)$ deb yozish; $\\sigma$ o'rniga $D$ ni javob qilish.",
    'Среднее набора чисел $x_1,\\dots,x_n$: $\\bar x=\\frac{x_1+\\dots+x_n}{n}$. Дисперсия — среднее квадратов отклонений от среднего: $D=\\frac{(x_1-\\bar x)^2+\\dots+(x_n-\\bar x)^2}{n}$. Удобная формула: $D=\\overline{x^2}-\\bar x^2$ (среднее квадратов минус квадрат среднего). Стандартное (среднеквадратическое) отклонение $\\sigma=\\sqrt D$ показывает разброс данных вокруг среднего. Для случайной величины: $M(X)=\\sum p_ix_i$, $D(X)=\\sum p_i(x_i-M)^2=M(X^2)-M^2(X)$. Свойства: $D(X+b)=D(X)$, $D(aX)=a^2D(X)$; для биномиального распределения $D=npq$. Пример: $2,4,4,6$: $\\bar x=4$, $D=\\frac{4+0+0+4}{4}=2$, $\\sigma=\\sqrt2$. Типичные ошибки: не возводить отклонения в квадрат (их сумма всегда $0$); писать $D(aX+b)=aD(X)$; давать в ответ $D$ вместо $\\sigma$.',
    'The mean of $x_1,\\dots,x_n$ is $\\bar x=\\frac{x_1+\\dots+x_n}{n}$. The variance is the mean of the squared deviations from the mean: $D=\\frac{(x_1-\\bar x)^2+\\dots+(x_n-\\bar x)^2}{n}$. A handy formula: $D=\\overline{x^2}-\\bar x^2$ (mean of squares minus square of the mean). The standard deviation $\\sigma=\\sqrt D$ measures how spread out the data are around the mean. For a random variable: $M(X)=\\sum p_ix_i$, $D(X)=\\sum p_i(x_i-M)^2=M(X^2)-M^2(X)$. Properties: $D(X+b)=D(X)$, $D(aX)=a^2D(X)$; for a binomial distribution $D=npq$. Example: $2,4,4,6$: $\\bar x=4$, $D=\\frac{4+0+0+4}{4}=2$, $\\sigma=\\sqrt2$. Typical mistakes: not squaring the deviations (their sum is always $0$); writing $D(aX+b)=aD(X)$; giving $D$ when $\\sigma$ is asked.',
  ),
  templates: {
    easy: (r) => {
      const n = r.int(4, 6);
      const m = r.int(6, 15);
      let d: number[] = [];
      for (let t = 0; t < 50; t++) {
        d = Array.from({ length: n - 1 }, () => r.int(-4, 4));
        const last = -d.reduce((s, x) => s + x, 0);
        if (Math.abs(last) <= 5) {
          d.push(last);
          break;
        }
      }
      if (d.length !== n)
        d = n === 4 ? [-2, -1, 1, 2] : n === 5 ? [-2, -1, 0, 1, 2] : [-3, -1, 0, 0, 1, 3];
      const vals = d.map((x) => m + x);
      const ss = d.reduce((s, x) => s + x * x, 0);
      return num(
        T(
          `Sonlar to'plami: $${listUz(vals)}$. Uning dispersiyasini toping.`,
          `Дан набор чисел: $${listUz(vals)}$. Найдите его дисперсию.`,
          `Data set: $${listEn(vals)}$. Find its variance.`,
        ),
        ss / n,
        [
          T(
            `O'rta qiymat: $\\bar x=\\frac{${vals.reduce((s, x) => s + x, 0)}}{${n}}=${m}$; chetlanishlar: $${listUz(d)}$.`,
            `Среднее: $\\bar x=\\frac{${vals.reduce((s, x) => s + x, 0)}}{${n}}=${m}$; отклонения: $${listUz(d)}$.`,
            `Mean: $\\bar x=\\frac{${vals.reduce((s, x) => s + x, 0)}}{${n}}=${m}$; deviations: $${listEn(d)}$.`,
          ),
          Z(
            `$D=\\frac{${d.map((x) => `${x * x}`).join('+')}}{${n}}=\\frac{${ss}}{${n}}=${frac(ss, n)}$`,
          ),
        ],
        [
          T(
            `Avval o'rta qiymat: $\\bar x=\\frac{${vals.reduce((s, x) => s + x, 0)}}{${n}}$.`,
            `Сначала среднее: $\\bar x=\\frac{${vals.reduce((s, x) => s + x, 0)}}{${n}}$.`,
            `First the mean: $\\bar x=\\frac{${vals.reduce((s, x) => s + x, 0)}}{${n}}$.`,
          ),
          T(
            `Har bir sondan $${m}$ ni ayiring: chetlanishlar $${listUz(d)}$ — ularni kvadratga oshiring.`,
            `Вычтите $${m}$ из каждого числа: отклонения $${listUz(d)}$ — возведите их в квадрат.`,
            `Subtract $${m}$ from each value: the deviations are $${listEn(d)}$ — square them.`,
          ),
          T(
            `Kvadratlar yig'indisi $${ss}$ ni $n=${n}$ ga bo'ling.`,
            `Разделите сумму квадратов $${ss}$ на $n=${n}$.`,
            `Divide the sum of squares $${ss}$ by $n=${n}$.`,
          ),
        ],
        meanSqVerify(vals),
        fracPlain(ss, n),
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [pat, sd] = r.pick(SD_PATTERNS);
        const sc = r.int(1, 2);
        const m = r.int(10, 30);
        const vals = r.shuffle(pat.map((x) => m + sc * x));
        const devs = vals.map((v) => v - m);
        const ss = devs.reduce((s, x) => s + x * x, 0);
        const D = ss / vals.length;
        return num(
          T(
            `Sonlar to'plami: $${listUz(vals)}$. Standart chetlanishni toping.`,
            `Дан набор чисел: $${listUz(vals)}$. Найдите стандартное отклонение.`,
            `Data set: $${listEn(vals)}$. Find the standard deviation.`,
          ),
          sd * sc,
          [
            T(
              `$\\bar x=${m}$; chetlanishlar kvadratlari yig'indisi $${ss}$, $D=\\frac{${ss}}{${vals.length}}=${D}$.`,
              `$\\bar x=${m}$; сумма квадратов отклонений $${ss}$, $D=\\frac{${ss}}{${vals.length}}=${D}$.`,
              `$\\bar x=${m}$; sum of squared deviations $${ss}$, $D=\\frac{${ss}}{${vals.length}}=${D}$.`,
            ),
            Z(`$\\sigma=\\sqrt{${D}}=${sd * sc}$`),
          ],
          [
            T(
              `O'rta qiymat: $\\bar x=\\frac{${vals.reduce((s, x) => s + x, 0)}}{${vals.length}}=${m}$.`,
              `Среднее: $\\bar x=\\frac{${vals.reduce((s, x) => s + x, 0)}}{${vals.length}}=${m}$.`,
              `The mean: $\\bar x=\\frac{${vals.reduce((s, x) => s + x, 0)}}{${vals.length}}=${m}$.`,
            ),
            T(
              `Chetlanishlar $${listUz(devs)}$; dispersiya — ularning kvadratlari o'rtachasi: $D=\\frac{${ss}}{${vals.length}}$.`,
              `Отклонения $${listUz(devs)}$; дисперсия — среднее их квадратов: $D=\\frac{${ss}}{${vals.length}}$.`,
              `Deviations $${listEn(devs)}$; the variance is the mean of their squares: $D=\\frac{${ss}}{${vals.length}}$.`,
            ),
            T(
              `$D=${D}$, $\\sigma=\\sqrt D$ — dispersiyadan ildiz chiqaring.`,
              `$D=${D}$, $\\sigma=\\sqrt D$ — извлеките корень из дисперсии.`,
              `$D=${D}$, $\\sigma=\\sqrt D$ — take the square root of the variance.`,
            ),
          ],
          `sqrt(${meanSqVerify(vals)})`,
        );
      }
      if (kind === 1) {
        const D = r.int(2, 9);
        const a = r.nz(-5, 5);
        const b = r.int(-9, 9);
        const lin = poly([a, 'X'], [b, '']);
        return num(
          T(
            `$D(X)=${D}$. $D(${lin})$ ni toping.`,
            `$D(X)=${D}$. Найдите $D(${lin})$.`,
            `$D(X)=${D}$. Find $D(${lin})$.`,
          ),
          a * a * D,
          [
            T(
              `Qo'shiluvchi $${b}$ dispersiyani o'zgartirmaydi: $D(${lin})=D(${a === 1 ? '' : a === -1 ? '-' : a}X)$.`,
              `Слагаемое $${b}$ не меняет дисперсию: $D(${lin})=D(${a === 1 ? '' : a === -1 ? '-' : a}X)$.`,
              `Adding $${b}$ does not change the variance: $D(${lin})=D(${a === 1 ? '' : a === -1 ? '-' : a}X)$.`,
            ),
            Z(`$D(${a === 1 ? '' : a === -1 ? '-' : a}X)=${pr(a)}^2\\cdot${D}=${a * a * D}$`),
          ],
          [
            T(
              `$D(X+b)=D(X)$: ${b === 0 ? "qo'shiluvchi yo'q" : `qo'shiluvchi $${b}$ tarqoqlikni o'zgartirmaydi`}, $D(${lin})=D(${a === 1 ? '' : a === -1 ? '-' : a}X)$.`,
              `$D(X+b)=D(X)$: ${b === 0 ? 'слагаемого нет' : `слагаемое $${b}$ не меняет разброс`}, $D(${lin})=D(${a === 1 ? '' : a === -1 ? '-' : a}X)$.`,
              `$D(X+b)=D(X)$: ${b === 0 ? 'there is no shift' : `adding $${b}$ does not change the spread`}, so $D(${lin})=D(${a === 1 ? '' : a === -1 ? '-' : a}X)$.`,
            ),
            T(
              `$D(aX)=a^2D(X)$ — ko'paytuvchi $${a}$ kvadrat bilan chiqadi.`,
              `$D(aX)=a^2D(X)$ — множитель $${a}$ выносится в квадрате.`,
              `$D(aX)=a^2D(X)$ — the factor $${a}$ comes out squared.`,
            ),
            Z(`$${pr(a)}^2\\cdot${D}$`),
          ],
          `${pN(a)}**2*${D}`,
        );
      }
      const n = r.pick([10, 20, 25, 50]);
      const m = r.int(2, 20);
      const D = r.int(1, 30);
      const s1 = n * m;
      const s2 = n * (D + m * m);
      return num(
        T(
          `$${n}$ ta sondan iborat to'plam uchun $\\sum x_i=${s1}$, $\\sum x_i^2=${g3(s2)}$. Dispersiyani toping.`,
          `Для набора из $${n}$ чисел $\\sum x_i=${s1}$, $\\sum x_i^2=${g3(s2)}$. Найдите дисперсию.`,
          `For a set of $${n}$ numbers, $\\sum x_i=${s1}$ and $\\sum x_i^2=${g3(s2)}$. Find the variance.`,
        ),
        D,
        [
          Z(
            `$\\bar x=\\frac{${s1}}{${n}}=${m}$, $\\overline{x^2}=\\frac{${g3(s2)}}{${n}}=${D + m * m}$`,
          ),
          Z(`$D=\\overline{x^2}-\\bar x^2=${D + m * m}-${m * m}=${D}$`),
        ],
        [
          T(
            'Formula: $D=\\overline{x^2}-\\bar x^2$.',
            'Формула: $D=\\overline{x^2}-\\bar x^2$.',
            'Formula: $D=\\overline{x^2}-\\bar x^2$.',
          ),
          T(
            `O'rtachalarni toping: yig'indilarni $${n}$ ga bo'ling.`,
            `Найдите средние: разделите суммы на $${n}$.`,
            `Find the means by dividing the sums by $${n}$.`,
          ),
          T(
            "O'rta qiymat kvadratini kvadratlar o'rtachasidan ayiring.",
            'Вычтите квадрат среднего из среднего квадратов.',
            'Subtract the square of the mean from the mean of squares.',
          ),
        ],
        `Rational(${s2},${n})-Rational(${s1},${n})**2`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const x1 = r.int(-3, 1);
        const x2 = x1 + r.int(1, 3);
        const x3 = x2 + r.int(1, 4);
        const p1 = r.int(1, 6);
        const p2 = r.int(1, 8 - p1);
        const p3 = 10 - p1 - p2;
        const M10 = p1 * x1 + p2 * x2 + p3 * x3;
        const E2 = p1 * x1 * x1 + p2 * x2 * x2 + p3 * x3 * x3;
        const Dn = 10 * E2 - M10 * M10;
        const tbl = (d: (v: number) => string) =>
          `\\begin{array}{c|c|c|c} X & ${x1} & ${x2} & ${x3} \\\\ \\hline P & ${d(p1 / 10)} & ${d(p2 / 10)} & p \\end{array}`;
        return num(
          T(
            `Tasodifiy miqdor taqsimoti: $${tbl(dc)}$. $D(X)$ ni toping.`,
            `Закон распределения случайной величины: $${tbl(dc)}$. Найдите $D(X)$.`,
            `A random variable has the distribution $${tbl(fmt)}$. Find $D(X)$.`,
          ),
          Dn / 100,
          [
            T(
              `$p=1-${dc(p1 / 10)}-${dc(p2 / 10)}=${dc(p3 / 10)}$; $M(X)=${dc(M10 / 10)}$.`,
              `$p=1-${dc(p1 / 10)}-${dc(p2 / 10)}=${dc(p3 / 10)}$; $M(X)=${dc(M10 / 10)}$.`,
              `$p=1-${fmt(p1 / 10)}-${fmt(p2 / 10)}=${fmt(p3 / 10)}$; $M(X)=${fmt(M10 / 10)}$.`,
            ),
            T(
              `$M(X^2)=${dc(E2 / 10)}$; $D(X)=${dc(E2 / 10)}-${pN(dc(M10 / 10))}^2=${dc(Dn / 100)}$.`,
              `$M(X^2)=${dc(E2 / 10)}$; $D(X)=${dc(E2 / 10)}-${pN(dc(M10 / 10))}^2=${dc(Dn / 100)}$.`,
              `$M(X^2)=${fmt(E2 / 10)}$; $D(X)=${fmt(E2 / 10)}-${pN(fmt(M10 / 10))}^2=${fmt(Dn / 100)}$.`,
            ),
          ],
          [
            T(
              `Ehtimollar yig'indisi $1$ ga teng: $p=1-${dc(p1 / 10)}-${dc(p2 / 10)}$.`,
              `Сумма вероятностей равна $1$: $p=1-${dc(p1 / 10)}-${dc(p2 / 10)}$.`,
              `The probabilities sum to $1$: $p=1-${fmt(p1 / 10)}-${fmt(p2 / 10)}$.`,
            ),
            Z(`$M(X)=\\sum p_ix_i$, $M(X^2)=\\sum p_ix_i^2$ — $x_i$: $${x1}$, $${x2}$, $${x3}$`),
            T(
              `$M(X)=${dc(M10 / 10)}$, $M(X^2)=${dc(E2 / 10)}$; $D(X)=M(X^2)-M^2(X)$.`,
              `$M(X)=${dc(M10 / 10)}$, $M(X^2)=${dc(E2 / 10)}$; $D(X)=M(X^2)-M^2(X)$.`,
              `$M(X)=${fmt(M10 / 10)}$, $M(X^2)=${fmt(E2 / 10)}$; $D(X)=M(X^2)-M^2(X)$.`,
            ),
          ],
          `Rational(${E2},10)-Rational(${M10},10)**2`,
        );
      }
      if (kind === 1) {
        const n = r.int(4, 20);
        const k = r.int(1, 9);
        const D = (n * k * (10 - k)) / 100;
        return num(
          T(
            `Mergan nishonga $${n}$ marta o'q uzadi, har bir o'qda tekkizish ehtimoli $${dc(k / 10)}$. $X$ — tekkizishlar soni. $D(X)$ ni toping.`,
            `Стрелок делает $${n}$ выстрелов, вероятность попадания при каждом $${dc(k / 10)}$. $X$ — число попаданий. Найдите $D(X)$.`,
            `A shooter fires $${n}$ shots, each hitting with probability $${fmt(k / 10)}$. $X$ is the number of hits. Find $D(X)$.`,
          ),
          D,
          [
            T(
              `$X$ binomial taqsimlangan: $n=${n}$, $p=${dc(k / 10)}$, $q=${dc((10 - k) / 10)}$.`,
              `$X$ распределена биномиально: $n=${n}$, $p=${dc(k / 10)}$, $q=${dc((10 - k) / 10)}$.`,
              `$X$ is binomial: $n=${n}$, $p=${fmt(k / 10)}$, $q=${fmt((10 - k) / 10)}$.`,
            ),
            T(
              `$D(X)=npq=${n}\\cdot${dc(k / 10)}\\cdot${dc((10 - k) / 10)}=${dc(D)}$.`,
              `$D(X)=npq=${n}\\cdot${dc(k / 10)}\\cdot${dc((10 - k) / 10)}=${dc(D)}$.`,
              `$D(X)=npq=${n}\\cdot${fmt(k / 10)}\\cdot${fmt((10 - k) / 10)}=${fmt(D)}$.`,
            ),
          ],
          [
            T(
              "O'q uzishlar mustaqil va ehtimol bir xil — bu Bernulli sxemasi.",
              'Выстрелы независимы, вероятность одинакова — это схема Бернулли.',
              'Independent shots with equal probability — a Bernoulli scheme.',
            ),
            T(
              '$X$ — $n$ ta mustaqil tajribadagi muvaffaqiyatlar soni; har biri dispersiyasi $pq$.',
              '$X$ — сумма $n$ независимых индикаторов, у каждого дисперсия $pq$.',
              '$X$ is a sum of $n$ independent indicators, each with variance $pq$.',
            ),
            T('$D(X)=npq$, $q=1-p$.', '$D(X)=npq$, $q=1-p$.', '$D(X)=npq$, $q=1-p$.'),
          ],
          `${n}*Rational(${k},10)*Rational(${10 - k},10)`,
        );
      }
      const n = r.int(4, 11);
      const D = r.int(2, 12);
      const m = r.int(5, 30);
      return num(
        T(
          `$${n}$ ta sonning o'rta qiymati $${m}$, dispersiyasi $${D}$. To'plamga yana bitta $${m}$ soni qo'shildi. Yangi dispersiyani toping.`,
          `У $${n}$ чисел среднее $${m}$ и дисперсия $${D}$. К набору добавили ещё одно число $${m}$. Найдите новую дисперсию.`,
          `$${n}$ numbers have mean $${m}$ and variance $${D}$. One more number equal to $${m}$ is added. Find the new variance.`,
        ),
        (n * D) / (n + 1),
        [
          T(
            `O'rta qiymat o'zgarmaydi ($${m}$). Chetlanishlar kvadratlari yig'indisi: $${n}\\cdot${D}=${n * D}$, yangi son unga $0$ qo'shadi.`,
            `Среднее не меняется ($${m}$). Сумма квадратов отклонений: $${n}\\cdot${D}=${n * D}$, новое число добавляет $0$.`,
            `The mean stays $${m}$. The sum of squared deviations is $${n}\\cdot${D}=${n * D}$, and the new number adds $0$.`,
          ),
          Z(`$D_{\\text{new}}=\\frac{${n * D}}{${n + 1}}=${frac(n * D, n + 1)}$`),
        ],
        [
          T(
            "Yangi son o'rta qiymatga teng — o'rtacha qanday o'zgaradi?",
            'Новое число равно среднему — как изменится среднее?',
            'The new number equals the mean — how does the mean change?',
          ),
          T(
            "$D=\\frac{\\sum(x_i-\\bar x)^2}{n}$ dan kvadratlar yig'indisini toping.",
            'Из $D=\\frac{\\sum(x_i-\\bar x)^2}{n}$ найдите сумму квадратов.',
            'Use $D=\\frac{\\sum(x_i-\\bar x)^2}{n}$ to find the sum of squares.',
          ),
          T(
            `Endi yig'indini $${n + 1}$ ga bo'ling.`,
            `Теперь разделите сумму на $${n + 1}$.`,
            `Now divide that sum by $${n + 1}$.`,
          ),
        ],
        `Rational(${n * D},${n + 1})`,
        fracPlain(n * D, n + 1),
      );
    },
  },
};

/* =====================================================================
 * Financial mathematics
 * ===================================================================== */
const finance: SkillDef = {
  id: 'g11-finance',
  title: T(
    'Murakkab foizlar, kredit va omonat',
    'Сложные проценты, кредиты и вклады',
    'Compound interest, loans and deposits',
  ),
  theory: T(
    "Oddiy foiz: foiz har yili faqat boshlang'ich summadan hisoblanadi, $n$ yildan keyin $S_n=S\\left(1+\\frac{pn}{100}\\right)$. Murakkab foiz (kapitallashuv): foiz joriy summaga qo'shiladi, $S_n=S\\left(1+\\frac{p}{100}\\right)^n$ — bu maxraji $b=1+\\frac{p}{100}$ bo'lgan geometrik progressiya. Narx avval $p\\%$ ga oshib, keyin $q\\%$ ga kamaysa: $P\\cdot\\frac{100+p}{100}\\cdot\\frac{100-q}{100}$. Annuitet kredit: har yil qarz $b$ marta oshadi, so'ng teng $X$ to'lanadi; 2 yil uchun $Sb^2=Xb+X$, ya'ni $X=\\frac{Sb^2}{b+1}$. Differensial to'lov: asosiy qarz har oy $\\frac Sn$ ga kamayadi, jami to'lov $S\\left(1+\\frac{r(n+1)}{200}\\right)$. Misol: $1\\,000\\,000$ so'm $10\\%$ dan 2 yilga: oddiy foizda $1\\,200\\,000$, murakkab foizda $1\\,000\\,000\\cdot1{,}1^2=1\\,210\\,000$ so'm. Tipik xatolar: murakkab foiz o'rniga $p\\cdot n$ ni qo'llash; $+p\\%$ va $-p\\%$ bir-birini yo'qotadi deb o'ylash; foizni boshlang'ich emas, joriy qarzdan hisoblashni unutish.",
    'Простые проценты: проценты каждый год начисляются только на начальную сумму, через $n$ лет $S_n=S\\left(1+\\frac{pn}{100}\\right)$. Сложные проценты (капитализация): проценты прибавляются к текущей сумме, $S_n=S\\left(1+\\frac{p}{100}\\right)^n$ — это геометрическая прогрессия со знаменателем $b=1+\\frac{p}{100}$. Если цена выросла на $p\\%$, а затем снизилась на $q\\%$: $P\\cdot\\frac{100+p}{100}\\cdot\\frac{100-q}{100}$. Аннуитетный кредит: каждый год долг умножается на $b$, затем вносится одинаковый платёж $X$; на 2 года $Sb^2=Xb+X$, то есть $X=\\frac{Sb^2}{b+1}$. Дифференцированные платежи: основной долг каждый месяц уменьшается на $\\frac Sn$, всего выплачивается $S\\left(1+\\frac{r(n+1)}{200}\\right)$. Пример: $1\\,000\\,000$ сумов под $10\\%$ на 2 года: при простых процентах $1\\,200\\,000$, при сложных $1\\,000\\,000\\cdot1{,}1^2=1\\,210\\,000$ сумов. Типичные ошибки: применять $p\\cdot n$ вместо сложных процентов; считать, что $+p\\%$ и $-p\\%$ взаимно уничтожаются; начислять проценты на начальную сумму, а не на текущий долг.',
    'Simple interest is charged on the initial amount only, so after $n$ years $S_n=S\\left(1+\\frac{pn}{100}\\right)$. Compound interest adds the interest to the current amount: $S_n=S\\left(1+\\frac{p}{100}\\right)^n$ — a geometric progression with ratio $b=1+\\frac{p}{100}$. If a price rises by $p\\%$ and then falls by $q\\%$, it becomes $P\\cdot\\frac{100+p}{100}\\cdot\\frac{100-q}{100}$. Annuity loan: each year the debt is multiplied by $b$ and then an equal payment $X$ is made; for 2 years $Sb^2=Xb+X$, so $X=\\frac{Sb^2}{b+1}$. Differentiated payments: the principal drops by $\\frac Sn$ each month and the total paid is $S\\left(1+\\frac{r(n+1)}{200}\\right)$. Example: $1\\,000\\,000$ soum at $10\\%$ for 2 years gives $1\\,200\\,000$ with simple interest but $1\\,000\\,000\\cdot1.1^2=1\\,210\\,000$ soum with compound interest. Typical mistakes: using $p\\cdot n$ instead of compounding; thinking that $+p\\%$ and $-p\\%$ cancel out; charging interest on the initial amount instead of the current debt.',
  ),
  templates: {
    easy: (r) => {
      const S = 1_000_000 * r.int(1, 10);
      const simple = r.int(0, 1) === 0;
      if (simple) {
        const p = r.pick([5, 8, 10, 12, 15, 20]);
        const n = r.int(2, 5);
        const v = (S * (100 + p * n)) / 100;
        return num(
          T(
            `Omonatga $${g3(S)}$ ${CUR.uz} qo'yildi, yillik oddiy foiz $${p}\\%$. $${n}$ yildan keyin omonatda qancha pul bo'ladi?`,
            `На вклад положили $${g3(S)}$ ${CUR.ru} под $${p}\\%$ годовых (простые проценты). Сколько будет на вкладе через $${n}$ лет?`,
            `$${g3(S)}$ ${CUR.en} is deposited at $${p}\\%$ simple interest per year. How much is in the account after $${n}$ years?`,
          ),
          v,
          [
            T(
              `Har yili foiz: $${g3(S)}\\cdot\\frac{${p}}{100}=${g3((S * p) / 100)}$.`,
              `Ежегодный доход: $${g3(S)}\\cdot\\frac{${p}}{100}=${g3((S * p) / 100)}$.`,
              `Yearly interest: $${g3(S)}\\cdot\\frac{${p}}{100}=${g3((S * p) / 100)}$.`,
            ),
            Z(`$S_{${n}}=${g3(S)}+${n}\\cdot${g3((S * p) / 100)}=${g3(v)}$`),
          ],
          [
            T(
              "Oddiy foizda foiz har yili boshlang'ich summadan olinadi.",
              'При простых процентах доход каждый год считается от начальной суммы.',
              'With simple interest each year earns interest on the initial amount only.',
            ),
            T(
              'Formula: $S_n=S\\left(1+\\frac{pn}{100}\\right)$.',
              'Формула: $S_n=S\\left(1+\\frac{pn}{100}\\right)$.',
              'Formula: $S_n=S\\left(1+\\frac{pn}{100}\\right)$.',
            ),
            T(
              `Bir yillik foizni $${n}$ ga ko'paytirib, boshlang'ich summaga qo'shing.`,
              `Умножьте годовой доход на $${n}$ и прибавьте к начальной сумме.`,
              `Multiply one year's interest by $${n}$ and add the initial amount.`,
            ),
          ],
          `${S}*(1+Rational(${p * n},100))`,
        );
      }
      const p = r.pick([5, 10, 15, 20, 25]);
      const n = r.int(2, 3);
      const v = (S * (100 + p) ** n) / 100 ** n;
      return num(
        T(
          `Omonatga $${g3(S)}$ ${CUR.uz} qo'yildi. Bank har yil oxirida omonatni $${p}\\%$ ga oshiradi (murakkab foiz). $${n}$ yildan keyin omonatda qancha pul bo'ladi?`,
          `На вклад положили $${g3(S)}$ ${CUR.ru}. В конце каждого года банк увеличивает вклад на $${p}\\%$ (сложные проценты). Сколько будет на вкладе через $${n}$ года?`,
          `$${g3(S)}$ ${CUR.en} is deposited. At the end of each year the bank adds $${p}\\%$ (compound interest). How much is in the account after $${n}$ years?`,
        ),
        v,
        [
          T(
            `Har yili summa $${dc(1 + p / 100)}$ marta oshadi: $S_{${n}}=${g3(S)}\\cdot${dc(1 + p / 100)}^{${n}}$.`,
            `Каждый год сумма умножается на $${dc(1 + p / 100)}$: $S_{${n}}=${g3(S)}\\cdot${dc(1 + p / 100)}^{${n}}$.`,
            `Each year the amount is multiplied by $${fmt(1 + p / 100)}$: $S_{${n}}=${g3(S)}\\cdot${fmt(1 + p / 100)}^{${n}}$.`,
          ),
          Z(`$S_{${n}}=${g3(v)}$`),
        ],
        [
          T(
            'Murakkab foiz: $S_n=S\\left(1+\\frac{p}{100}\\right)^n$.',
            'Сложные проценты: $S_n=S\\left(1+\\frac{p}{100}\\right)^n$.',
            'Compound interest: $S_n=S\\left(1+\\frac{p}{100}\\right)^n$.',
          ),
          T(
            `Ko'paytuvchi $b=1+\\frac{${p}}{100}=${dc(1 + p / 100)}$.`,
            `Множитель $b=1+\\frac{${p}}{100}=${dc(1 + p / 100)}$.`,
            `The factor is $b=1+\\frac{${p}}{100}=${fmt(1 + p / 100)}$.`,
          ),
          T(
            `Summani yilma-yil $${n}$ marta ko'paytiring.`,
            `Умножайте сумму год за годом $${n}$ раза.`,
            `Multiply year by year, $${n}$ times.`,
          ),
        ],
        `${S}*Rational(${100 + p},100)**${n}`,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const P = 10_000 * r.int(2, 30);
        const p = r.pick([10, 20, 25, 30, 50]);
        const q = r.pick([10, 20, 25, 30, 50]);
        const v = (P * (100 + p) * (100 - q)) / 10_000;
        const mid = (P * (100 + p)) / 100;
        return num(
          T(
            `Mahsulot narxi $${g3(P)}$ ${CUR.uz} edi. Avval narx $${p}\\%$ ga oshirildi, so'ng yangi narx $${q}\\%$ ga kamaytirildi. Mahsulotning oxirgi narxini toping.`,
            `Товар стоил $${g3(P)}$ ${CUR.ru}. Сначала цену повысили на $${p}\\%$, затем новую цену снизили на $${q}\\%$. Найдите итоговую цену.`,
            `An item cost $${g3(P)}$ ${CUR.en}. Its price was raised by $${p}\\%$, then the new price was cut by $${q}\\%$. Find the final price.`,
          ),
          v,
          [
            Z(`$${g3(P)}\\cdot\\frac{${100 + p}}{100}=${g3(mid)}$`),
            Z(`$${g3(mid)}\\cdot\\frac{${100 - q}}{100}=${g3(v)}$`),
          ],
          [
            T(
              "Ikkinchi o'zgarish foizi yangi narxdan olinadi.",
              'Второе изменение считается от новой цены.',
              'The second change is a percentage of the new price.',
            ),
            T(
              `$+${p}\\%$ — $\\frac{${100 + p}}{100}$ ga, $-${q}\\%$ — $\\frac{${100 - q}}{100}$ ga ko'paytirish.`,
              `$+${p}\\%$ — умножение на $\\frac{${100 + p}}{100}$, $-${q}\\%$ — на $\\frac{${100 - q}}{100}$.`,
              `$+${p}\\%$ means multiplying by $\\frac{${100 + p}}{100}$, $-${q}\\%$ by $\\frac{${100 - q}}{100}$.`,
            ),
            T(
              "Ikkala ko'paytuvchini ketma-ket qo'llang.",
              'Примените оба множителя последовательно.',
              'Apply both factors one after the other.',
            ),
          ],
          `${P}*Rational(${100 + p},100)*Rational(${100 - q},100)`,
        );
      }
      const p = r.pick([10, 20, 25, 50]);
      const b = (100 + p) / 100;
      if (kind === 1) {
        const S = 100_000 * r.int(4, 40);
        const F = (S * (100 + p) ** 2) / 10_000;
        return num(
          T(
            `Omonat yiliga $${p}\\%$ murakkab foiz bilan o'sadi. $2$ yildan keyin omonatda $${g3(F)}$ ${CUR.uz} bo'ldi. Dastlab qancha pul qo'yilgan?`,
            `Вклад растёт на $${p}\\%$ в год (сложные проценты). Через $2$ года на вкладе стало $${g3(F)}$ ${CUR.ru}. Какую сумму положили вначале?`,
            `A deposit grows by $${p}\\%$ per year (compound interest). After $2$ years it holds $${g3(F)}$ ${CUR.en}. How much was deposited initially?`,
          ),
          S,
          [
            T(
              `$S\\cdot${dc(b)}^2=${g3(F)}$, $${dc(b)}^2=${dc(b * b)}$.`,
              `$S\\cdot${dc(b)}^2=${g3(F)}$, $${dc(b)}^2=${dc(b * b)}$.`,
              `$S\\cdot${fmt(b)}^2=${g3(F)}$, $${fmt(b)}^2=${fmt(b * b)}$.`,
            ),
            T(
              `$S=${g3(F)}:${dc(b * b)}=${g3(S)}$.`,
              `$S=${g3(F)}:${dc(b * b)}=${g3(S)}$.`,
              `$S=${g3(F)}\\div${fmt(b * b)}=${g3(S)}$.`,
            ),
          ],
          [
            T(
              'Yakuniy summa $S\\cdot b^2$ ga teng.',
              'Итоговая сумма равна $S\\cdot b^2$.',
              'The final amount equals $S\\cdot b^2$.',
            ),
            T(
              `$b=${dc(b)}$, $b^2=${dc(b * b)}$.`,
              `$b=${dc(b)}$, $b^2=${dc(b * b)}$.`,
              `$b=${fmt(b)}$, $b^2=${fmt(b * b)}$.`,
            ),
            T(
              "Yakuniy summani $b^2$ ga bo'ling (ayirmang!).",
              'Разделите итоговую сумму на $b^2$ (не вычитайте проценты!).',
              'Divide the final amount by $b^2$ (do not subtract percentages!).',
            ),
          ],
          `solve(Eq(k*Rational(${100 + p},100)**2,${F}),k)[0]`,
        );
      }
      const S = 1_000_000 * r.int(1, 10);
      const A = 100_000 * r.int(1, 9);
      const y1 = S * b;
      const v = (y1 + A) * b;
      return num(
        T(
          `Omonatga $${g3(S)}$ ${CUR.uz} qo'yildi, yillik murakkab foiz $${p}\\%$. Birinchi yil oxirida (foiz qo'shilgandan keyin) omonatga yana $${g3(A)}$ ${CUR.uz} qo'shildi. Ikkinchi yil oxirida omonatda qancha pul bo'ladi?`,
          `На вклад положили $${g3(S)}$ ${CUR.ru} под $${p}\\%$ годовых (сложные проценты). В конце первого года (после начисления процентов) вклад пополнили ещё на $${g3(A)}$ ${CUR.ru}. Сколько будет на вкладе в конце второго года?`,
          `$${g3(S)}$ ${CUR.en} is deposited at $${p}\\%$ compound interest per year. At the end of the first year (after interest) another $${g3(A)}$ ${CUR.en} is added. How much is in the account at the end of the second year?`,
        ),
        v,
        [
          T(
            `1-yil oxiri: $${g3(S)}\\cdot${dc(b)}+${g3(A)}=${g3(y1 + A)}$.`,
            `Конец 1-го года: $${g3(S)}\\cdot${dc(b)}+${g3(A)}=${g3(y1 + A)}$.`,
            `End of year 1: $${g3(S)}\\cdot${fmt(b)}+${g3(A)}=${g3(y1 + A)}$.`,
          ),
          T(
            `2-yil oxiri: $${g3(y1 + A)}\\cdot${dc(b)}=${g3(v)}$.`,
            `Конец 2-го года: $${g3(y1 + A)}\\cdot${dc(b)}=${g3(v)}$.`,
            `End of year 2: $${g3(y1 + A)}\\cdot${fmt(b)}=${g3(v)}$.`,
          ),
        ],
        [
          T('Yilma-yil hisoblang.', 'Считайте по годам.', 'Work year by year.'),
          T(
            `Birinchi yil: summa $${dc(b)}$ ga ko'payadi, so'ng to'ldirish qo'shiladi.`,
            `Первый год: сумма умножается на $${dc(b)}$, затем прибавляется пополнение.`,
            `Year 1: multiply by $${fmt(b)}$, then add the top-up.`,
          ),
          T(
            "Ikkinchi yilda foiz yangi (to'ldirilgan) summadan olinadi.",
            'Во второй год проценты начисляются на новую (пополненную) сумму.',
            'In year 2 interest is charged on the new (topped-up) amount.',
          ),
        ],
        `(${S}*Rational(${100 + p},100)+${A})*Rational(${100 + p},100)`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = r.pick([10, 20, 25, 50]);
        const j = r.int(1, 5);
        const S = (200 + p) * 10_000 * j;
        const X = (100 + p) ** 2 * 100 * j;
        const askOver = r.int(0, 1) === 1;
        const b = (100 + p) / 100;
        const value = askOver ? 2 * X - S : X;
        return num(
          T(
            `Bankdan $${g3(S)}$ ${CUR.uz} kredit $2$ yilga, yiliga $${p}\\%$ dan olindi. Har yil oxirida qarz $${p}\\%$ ga oshadi, so'ng mijoz bir xil $X$ summa to'laydi; ikki to'lovdan keyin qarz to'liq uziladi. ${askOver ? "Ortiqcha to'lovni (jami to'lov minus kredit) toping." : '$X$ ni toping.'}`,
            `В банке взят кредит $${g3(S)}$ ${CUR.ru} на $2$ года под $${p}\\%$ годовых. В конце каждого года долг возрастает на $${p}\\%$, затем клиент вносит одинаковый платёж $X$; после двух платежей долг погашен. ${askOver ? 'Найдите переплату (все выплаты минус сумма кредита).' : 'Найдите $X$.'}`,
            `A loan of $${g3(S)}$ ${CUR.en} is taken for $2$ years at $${p}\\%$ per year. At the end of each year the debt grows by $${p}\\%$, then the client pays the same amount $X$; after two payments the debt is cleared. ${askOver ? 'Find the overpayment (total paid minus the loan).' : 'Find $X$.'}`,
          ),
          value,
          [
            T(
              `$b=${dc(b)}$: $(${g3(S)}\\cdot${dc(b)}-X)\\cdot${dc(b)}-X=0\\Rightarrow X=\\frac{${g3(S)}\\cdot${dc(b * b)}}{${dc(1 + b)}}$.`,
              `$b=${dc(b)}$: $(${g3(S)}\\cdot${dc(b)}-X)\\cdot${dc(b)}-X=0\\Rightarrow X=\\frac{${g3(S)}\\cdot${dc(b * b)}}{${dc(1 + b)}}$.`,
              `$b=${fmt(b)}$: $(${g3(S)}\\cdot${fmt(b)}-X)\\cdot${fmt(b)}-X=0\\Rightarrow X=\\frac{${g3(S)}\\cdot${fmt(b * b)}}{${fmt(1 + b)}}$.`,
            ),
            T(
              `$X=${g3(X)}$${askOver ? `; ortiqcha to'lov $2\\cdot${g3(X)}-${g3(S)}=${g3(value)}$` : ''}.`,
              `$X=${g3(X)}$${askOver ? `; переплата $2\\cdot${g3(X)}-${g3(S)}=${g3(value)}$` : ''}.`,
              `$X=${g3(X)}$${askOver ? `; overpayment $2\\cdot${g3(X)}-${g3(S)}=${g3(value)}$` : ''}.`,
            ),
          ],
          [
            T(
              "Qarzni yilma-yil yozing: oshirish, so'ng to'lovni ayirish.",
              'Запишите долг по годам: увеличение, затем вычитание платежа.',
              'Track the debt year by year: grow it, then subtract the payment.',
            ),
            T(
              "Ikkinchi to'lovdan keyin qarz nol: $(Sb-X)b-X=0$.",
              'После второго платежа долг равен нулю: $(Sb-X)b-X=0$.',
              'After the second payment the debt is zero: $(Sb-X)b-X=0$.',
            ),
            T(
              "$X=\\frac{Sb^2}{b+1}$; sonlarni oxirida qo'ying.",
              '$X=\\frac{Sb^2}{b+1}$; подставляйте числа в конце.',
              '$X=\\frac{Sb^2}{b+1}$; substitute numbers at the end.',
            ),
          ],
          askOver
            ? `2*${S}*Rational(${100 + p},100)**2/(1+Rational(${100 + p},100))-${S}`
            : `${S}*Rational(${100 + p},100)**2/(1+Rational(${100 + p},100))`,
        );
      }
      if (kind === 1) {
        const n = r.int(6, 24);
        const rr = r.int(1, 3);
        const S = 1_000_000 * r.int(2, 12);
        const I = (S * rr * (n + 1)) / 200;
        return num(
          T(
            `Kredit $${g3(S)}$ ${CUR.uz} miqdorida $${n}$ oyga olindi. Har oy boshida qarz $${rr}\\%$ ga oshadi, oy oxirida to'lov qilinadi va qarz har oy bir xil miqdorga kamayadi (differensial to'lov). Jami qancha to'lanadi?`,
            `Кредит $${g3(S)}$ ${CUR.ru} взят на $${n}$ месяцев. В начале каждого месяца долг возрастает на $${rr}\\%$, в конце месяца вносится платёж, и долг каждый месяц уменьшается на одну и ту же величину (дифференцированные платежи). Сколько всего будет выплачено?`,
            `A loan of $${g3(S)}$ ${CUR.en} is taken for $${n}$ months. At the start of each month the debt grows by $${rr}\\%$; a payment is made at the end of the month and the debt decreases by the same amount every month (differentiated payments). How much is paid in total?`,
          ),
          S + I,
          [
            T(
              `Qoldiqlar: $S,\\ \\frac{${n - 1}}{${n}}S,\\dots,\\frac{1}{${n}}S$; foizlar: $\\frac{${rr}}{100}\\cdot\\frac{S}{${n}}\\cdot\\frac{${n}\\cdot${n + 1}}{2}=${g3(I)}$.`,
              `Остатки: $S,\\ \\frac{${n - 1}}{${n}}S,\\dots,\\frac{1}{${n}}S$; проценты: $\\frac{${rr}}{100}\\cdot\\frac{S}{${n}}\\cdot\\frac{${n}\\cdot${n + 1}}{2}=${g3(I)}$.`,
              `Balances: $S,\\ \\frac{${n - 1}}{${n}}S,\\dots,\\frac{1}{${n}}S$; interest: $\\frac{${rr}}{100}\\cdot\\frac{S}{${n}}\\cdot\\frac{${n}\\cdot${n + 1}}{2}=${g3(I)}$.`,
            ),
            T(
              `Jami: $${g3(S)}+${g3(I)}=${g3(S + I)}$.`,
              `Всего: $${g3(S)}+${g3(I)}=${g3(S + I)}$.`,
              `Total: $${g3(S)}+${g3(I)}=${g3(S + I)}$.`,
            ),
          ],
          [
            T(
              "Har oy asosiy qarzdan $\\frac{S}{n}$ va joriy qarz foizi to'lanadi.",
              'Каждый месяц платится $\\frac{S}{n}$ основного долга и проценты на текущий долг.',
              'Each month you pay $\\frac{S}{n}$ of principal plus interest on the current debt.',
            ),
            T(
              'Qoldiqlar arifmetik progressiya: $S,\\ \\frac{n-1}{n}S,\\dots,\\frac1nS$.',
              'Остатки образуют арифметическую прогрессию: $S,\\ \\frac{n-1}{n}S,\\dots,\\frac1nS$.',
              'The balances form an arithmetic progression: $S,\\ \\frac{n-1}{n}S,\\dots,\\frac1nS$.',
            ),
            T(
              "Foizlar yig'indisi: $\\frac{r}{100}\\cdot\\frac{S}{n}\\cdot\\frac{n(n+1)}{2}$; unga $S$ ni qo'shing.",
              'Сумма процентов: $\\frac{r}{100}\\cdot\\frac{S}{n}\\cdot\\frac{n(n+1)}{2}$; прибавьте $S$.',
              'Total interest: $\\frac{r}{100}\\cdot\\frac{S}{n}\\cdot\\frac{n(n+1)}{2}$; add $S$.',
            ),
          ],
          `${S}+Rational(${rr},100)*Rational(${S},${n})*${n}*${n + 1}/2`,
        );
      }
      const p = r.pick([5, 10, 15, 20, 25, 30, 40, 50]);
      const S = 10_000 * r.int(5, 60);
      const F = (S * (100 + p) ** 2) / 10_000;
      return num(
        T(
          `$${g3(S)}$ ${CUR.uz} omonat $2$ yilda murakkab foiz bilan $${g3(F)}$ ${CUR.uz} ga yetdi. Yillik foiz stavkasini ($\\%$ da) toping.`,
          `Вклад $${g3(S)}$ ${CUR.ru} за $2$ года по сложным процентам вырос до $${g3(F)}$ ${CUR.ru}. Найдите годовую процентную ставку (в $\\%$).`,
          `A deposit of $${g3(S)}$ ${CUR.en} grew to $${g3(F)}$ ${CUR.en} in $2$ years with compound interest. Find the annual rate (in $\\%$).`,
        ),
        p,
        [
          T(
            `$\\left(1+\\frac{p}{100}\\right)^2=\\frac{${g3(F)}}{${g3(S)}}=${dc(F / S)}$.`,
            `$\\left(1+\\frac{p}{100}\\right)^2=\\frac{${g3(F)}}{${g3(S)}}=${dc(F / S)}$.`,
            `$\\left(1+\\frac{p}{100}\\right)^2=\\frac{${g3(F)}}{${g3(S)}}=${fmt(F / S)}$.`,
          ),
          T(
            `$1+\\frac{p}{100}=\\sqrt{${dc(F / S)}}=${dc(1 + p / 100)}$, $p=${p}$.`,
            `$1+\\frac{p}{100}=\\sqrt{${dc(F / S)}}=${dc(1 + p / 100)}$, $p=${p}$.`,
            `$1+\\frac{p}{100}=\\sqrt{${fmt(F / S)}}=${fmt(1 + p / 100)}$, $p=${p}$.`,
          ),
        ],
        [
          T(
            'Tenglama tuzing: $S\\left(1+\\frac{p}{100}\\right)^2=F$.',
            'Составьте уравнение: $S\\left(1+\\frac{p}{100}\\right)^2=F$.',
            'Set up $S\\left(1+\\frac{p}{100}\\right)^2=F$.',
          ),
          T(
            `Ikkala tomonni $S=${g3(S)}$ ga bo'ling: $\\left(1+\\frac{p}{100}\\right)^2=\\frac{${g3(F)}}{${g3(S)}}$.`,
            `Разделите обе части на $S=${g3(S)}$: $\\left(1+\\frac{p}{100}\\right)^2=\\frac{${g3(F)}}{${g3(S)}}$.`,
            `Divide both sides by $S=${g3(S)}$: $\\left(1+\\frac{p}{100}\\right)^2=\\frac{${g3(F)}}{${g3(S)}}$.`,
          ),
          T(
            'Kvadrat ildiz chiqaring (musbat ildiz).',
            'Извлеките квадратный корень (положительный).',
            'Take the (positive) square root.',
          ),
        ],
        `max(solve(Eq(${S}*(1+p/100)**2,${F}),p))`,
      );
    },
  },
};

export const ext11Skills: SkillDef[] = [functionStudy, integralArea, binomial, dispersion, finance];
