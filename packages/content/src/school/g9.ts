import type { Draft, SkillDef } from '../gen/types';
import type { Rng } from '../gen/rng';
import { fmt, frac, fracPlain, poly, pN, sN, cv } from '../gen/text';
import { mc, num, opt, T } from './kit';

/** Same text in all three languages (pure formulas). */
const S = (s: string) => T(s, s, s);
const par = (n: number) => (n < 0 ? `${pN(n)}` : String(n));

function surd(n: number): [number, number] {
  let c = 1;
  let m = n;
  for (let k = 2; k * k <= m; k++)
    while (m % (k * k) === 0) {
      m /= k * k;
      c *= k;
    }
  return [c, m];
}
/** LaTeX for c0 * sqrt(n), simplified. */
function rad(c0: number, n: number): string {
  const [c, m] = surd(n);
  const k = c0 * c;
  if (m === 1 || k === 0) return String(m === 1 ? k : 0);
  return `${cv(k === 1 ? '' : k === -1 ? '-' : k, '\\sqrt')}{${m}}`;
}

// ───────────────────────────── Quadratic inequalities ─────────────────────────────
/** Interval option in uz/ru (semicolon) and en (comma) notation. */
function iv(kind: 'in' | 'inC' | 'out' | 'outC', p: number, q: number): string {
  const make = (sep: string) => {
    if (kind === 'in') return `$(${p}${sep} ${q})$`;
    if (kind === 'inC') return `$[${p}${sep} ${q}]$`;
    if (kind === 'out') return `$(-\\infty${sep} ${p})\\cup(${q}${sep} +\\infty)$`;
    return `$(-\\infty${sep} ${p}]\\cup[${q}${sep} +\\infty)$`;
  };
  return opt(make(';'), make(';'), make(','));
}

const quadIneq: SkillDef = {
  id: 'g9-quadratic-ineq',
  title: T('Kvadrat tengsizliklar', 'Квадратные неравенства', 'Quadratic inequalities'),
  theory: T(
    "Kvadrat tengsizlik — $ax^2+bx+c>0$ (yoki $<,\\ \\ge,\\ \\le$) ko'rinishidagi tengsizlik, $a\\ne0$. Yechish algoritmi: 1) $ax^2+bx+c=0$ tenglamaning ildizlarini toping; 2) parabola tarmoqlari yo'nalishini aniqlang ($a>0$ — yuqoriga); 3) son o'qida ildizlarni belgilab, ishoralarni qo'ying. $a>0$ va ildizlar $x_1<x_2$ bo'lsa: $ax^2+bx+c<0 \\iff x_1<x<x_2$, $ax^2+bx+c>0 \\iff x<x_1$ yoki $x>x_2$. Agar $D<0$ va $a>0$ bo'lsa, uchhad barcha $x$ da musbat. Misol: $x^2-5x+6\\le0$; ildizlar $2$ va $3$, javob $[2;3]$, butun yechimlar $2$ va $3$. Parametrli masala: $x^2+mx+9>0$ barcha $x$ da bajarilishi uchun $D=m^2-36<0$, ya'ni $-6<m<6$. Tipik xatolar: $a<0$ bo'lganda tengsizlikni $-1$ ga ko'paytirib, belgini o'zgartirmaslik; qat'iy va noqat'iy tengsizlikda chegaralarni adashtirish. Kvadrat tengsizliklar funksiyaning aniqlanish sohasi, parametrli tenglamalar va Milliy sertifikat testlarida doim uchraydi.",
    'Квадратное неравенство — неравенство вида $ax^2+bx+c>0$ (или $<,\\ \\ge,\\ \\le$), $a\\ne0$. Алгоритм: 1) найдите корни уравнения $ax^2+bx+c=0$; 2) определите направление ветвей параболы ($a>0$ — вверх); 3) отметьте корни на числовой прямой и расставьте знаки. При $a>0$ и корнях $x_1<x_2$: $ax^2+bx+c<0 \\iff x_1<x<x_2$, $ax^2+bx+c>0 \\iff x<x_1$ или $x>x_2$. Если $D<0$ и $a>0$, трёхчлен положителен при всех $x$. Пример: $x^2-5x+6\\le0$; корни $2$ и $3$, ответ $[2;3]$, целые решения $2$ и $3$. Задача с параметром: $x^2+mx+9>0$ при всех $x$, если $D=m^2-36<0$, т.е. $-6<m<6$. Типичные ошибки: при $a<0$ умножить на $-1$ и не поменять знак неравенства; путать концы при строгом и нестрогом неравенстве. Квадратные неравенства встречаются в задачах на область определения, с параметром и на экзамене.',
    'A quadratic inequality has the form $ax^2+bx+c>0$ (or $<,\\ \\ge,\\ \\le$) with $a\\ne0$. Method: 1) find the roots of $ax^2+bx+c=0$; 2) note which way the parabola opens ($a>0$ — upward); 3) mark the roots on a number line and fill in the signs. For $a>0$ with roots $x_1<x_2$: $ax^2+bx+c<0 \\iff x_1<x<x_2$, and $ax^2+bx+c>0 \\iff x<x_1$ or $x>x_2$. If $D<0$ and $a>0$, the trinomial is positive for every $x$. Example: $x^2-5x+6\\le0$ has roots $2$ and $3$, so the solution is $[2,3]$ and the integer solutions are $2$ and $3$. Parameter problem: $x^2+mx+9>0$ for all $x$ exactly when $D=m^2-36<0$, i.e. $-6<m<6$. Typical mistakes: multiplying by $-1$ when $a<0$ without flipping the sign, and mixing up endpoints for strict vs non-strict inequalities. Quadratic inequalities appear in domain problems, parameter problems and on the exam.',
  ),
  templates: {
    easy: (r) => {
      const p = r.int(-9, 6);
      const q = p + r.int(1, 8);
      const sign = r.pick(['<', '>', '\\le', '\\ge'] as const);
      const e = `${poly([1, 'x^2'], [-(p + q), 'x'], [p * q, ''])} ${sign} 0`;
      const kinds = { '<': 'in', '\\le': 'inC', '>': 'out', '\\ge': 'outC' } as const;
      const k = kinds[sign];
      const all = ['in', 'inC', 'out', 'outC'] as const;
      return mc(
        T(
          `Tengsizlikni yeching: $${e}$`,
          `Решите неравенство: $${e}$`,
          `Solve the inequality $${e}$.`,
        ),
        iv(k, p, q),
        [...all.filter((t) => t !== k).map((t) => iv(t, p, q)), iv(k, -q, -p), iv(k, p - 1, q + 1)],
        [
          T(
            `$${poly([1, 'x^2'], [-(p + q), 'x'], [p * q, ''])} = 0$ ning ildizlari: $x_1 = ${p}$, $x_2 = ${q}$ (Viet: yig'indi $${p + q}$, ko'paytma $${p * q}$).`,
            `Корни $${poly([1, 'x^2'], [-(p + q), 'x'], [p * q, ''])} = 0$: $x_1 = ${p}$, $x_2 = ${q}$ (Виет: сумма $${p + q}$, произведение $${p * q}$).`,
            `The roots of $${poly([1, 'x^2'], [-(p + q), 'x'], [p * q, ''])} = 0$ are $x_1 = ${p}$, $x_2 = ${q}$ (Vieta: sum $${p + q}$, product $${p * q}$).`,
          ),
          k === 'in' || k === 'inC'
            ? T(
                `Parabola tarmoqlari yuqoriga, u ildizlar orasida manfiy: ${k === 'inC' ? 'chegaralar kiradi' : 'chegaralar kirmaydi'}.`,
                `Ветви параболы вверх, она отрицательна между корнями: ${k === 'inC' ? 'концы включаются' : 'концы не включаются'}.`,
                `The parabola opens upward and is negative between the roots; the endpoints are ${k === 'inC' ? 'included' : 'excluded'}.`,
              )
            : T(
                `Parabola tarmoqlari yuqoriga, u ildizlardan tashqarida musbat: ${k === 'outC' ? 'chegaralar kiradi' : 'chegaralar kirmaydi'}.`,
                `Ветви параболы вверх, она положительна вне корней: ${k === 'outC' ? 'концы включаются' : 'концы не включаются'}.`,
                `The parabola opens upward and is positive outside the roots; the endpoints are ${k === 'outC' ? 'included' : 'excluded'}.`,
              ),
        ],
        [
          T(
            'Avval mos tenglamaning ildizlarini toping.',
            'Сначала найдите корни соответствующего уравнения.',
            'First find the roots of the related equation.',
          ),
          T(`Ildizlar: $${p}$ va $${q}$.`, `Корни: $${p}$ и $${q}$.`, `Roots: $${p}$ and $${q}$.`),
          T(
            "Parabola qayerda $x$ o'qidan pastda, qayerda yuqorida?",
            'Где парабола ниже оси $x$, а где выше?',
            'Where is the parabola below the $x$-axis and where above?',
          ),
        ],
        `Min(*solve(x**2 -${pN(p + q)}*x ${sN(p * q)}, x))`,
        String(p),
      );
    },
    medium: (r) => {
      const p = r.int(-8, 5);
      const q = p + r.int(2, 9);
      const neg = r.int(0, 1) === 1;
      const ask = r.int(0, 2);
      const strict = ask === 1;
      const pos = poly([1, 'x^2'], [-(p + q), 'x'], [p * q, '']);
      const shown = neg
        ? `${poly([-1, 'x^2'], [p + q, 'x'], [-p * q, ''])} ${strict ? '>' : '\\ge'} 0`
        : `${pos} ${strict ? '<' : '\\le'} 0`;
      const E = `x**2 -${pN(p + q)}*x ${sN(p * q)}`;
      const cnt = strict ? q - p - 1 : q - p + 1;
      const sum = ((p + q) * (q - p + 1)) / 2;
      const v = ask === 2 ? sum : cnt;
      const lo = strict ? p + 1 : p;
      const hi = strict ? q - 1 : q;
      return num(
        T(
          `$${shown}$ tengsizlikning ${ask === 2 ? "butun yechimlari yig'indisini" : 'butun yechimlari sonini'} toping.`,
          `Найдите ${ask === 2 ? 'сумму целых решений' : 'количество целых решений'} неравенства $${shown}$.`,
          `Find the ${ask === 2 ? 'sum' : 'number'} of integer solutions of $${shown}$.`,
        ),
        v,
        [
          neg
            ? T(
                `$-1$ ga ko'paytiramiz va belgini almashtiramiz: $${pos} ${strict ? '<' : '\\le'} 0$.`,
                `Умножаем на $-1$ и меняем знак: $${pos} ${strict ? '<' : '\\le'} 0$.`,
                `Multiply by $-1$ and flip the sign: $${pos} ${strict ? '<' : '\\le'} 0$.`,
              )
            : T(
                `Ildizlar: $x_1 = ${p}$, $x_2 = ${q}$.`,
                `Корни: $x_1 = ${p}$, $x_2 = ${q}$.`,
                `Roots: $x_1 = ${p}$, $x_2 = ${q}$.`,
              ),
          T(
            `Yechim: $${strict ? `(${p}; ${q})` : `[${p}; ${q}]`}$, butun yechimlar $${lo}$ dan $${hi}$ gacha.`,
            `Решение: $${strict ? `(${p}; ${q})` : `[${p}; ${q}]`}$, целые решения от $${lo}$ до $${hi}$.`,
            `Solution: $${strict ? `(${p}, ${q})` : `[${p}, ${q}]`}$; integer solutions run from $${lo}$ to $${hi}$.`,
          ),
          ask === 2
            ? S(
                `$${lo} + ${par(lo + 1)} + \\dots + ${par(hi)} = \\frac{(${lo} + ${par(hi)})\\cdot ${hi - lo + 1}}{2} = ${fmt(sum)}$`,
              )
            : S(`$${hi} - ${par(lo)} + 1 = ${cnt}$`),
        ],
        [
          neg
            ? T(
                "Bosh koeffitsiyent manfiy — avval $-1$ ga ko'paytiring.",
                'Старший коэффициент отрицателен — сначала умножьте на $-1$.',
                'The leading coefficient is negative — multiply by $-1$ first.',
              )
            : T(
                'Mos tenglamaning ildizlarini toping.',
                'Найдите корни соответствующего уравнения.',
                'Find the roots of the related equation.',
              ),
          T(
            `Ildizlar $${p}$ va $${q}$; yechim ular orasida.`,
            `Корни $${p}$ и $${q}$; решение между ними.`,
            `The roots are $${p}$ and $${q}$; the solution lies between them.`,
          ),
          strict
            ? T(
                "Tengsizlik qat'iy — chegaralar kirmaydi.",
                'Неравенство строгое — концы не входят.',
                'Strict inequality — endpoints are excluded.',
              )
            : T(
                "Tengsizlik noqat'iy — chegaralar ham kiradi.",
                'Неравенство нестрогое — концы входят.',
                'Non-strict inequality — endpoints are included.',
              ),
        ],
        ask === 2
          ? `(lambda t: (Min(*t) + Max(*t))*(Max(*t) - Min(*t) + 1)/2)(solve(${E}, x))`
          : `(lambda t: Max(*t) - Min(*t) ${strict ? '- 1' : '+ 1'})(solve(${E}, x))`,
      );
    },
    hard: (r) => {
      const a = r.int(1, 3);
      const c = r.int(1, 12);
      const N = 4 * a * c;
      const B = Math.sqrt(N);
      const cnt = Number.isInteger(B) ? 2 * B - 1 : 2 * Math.floor(B) + 1;
      const ax = a === 1 ? 'x^2' : `${cv(a, 'x')}^2`;
      const noRoots = r.int(0, 1) === 0;
      const lead = noRoots
        ? T(
            `$${ax} + mx + ${c} = 0$ tenglama haqiqiy ildizlarga ega bo'lmaydigan $m$ ning nechta butun qiymati bor?`,
            `При скольких целых $m$ уравнение $${ax} + mx + ${c} = 0$ не имеет действительных корней?`,
            `For how many integers $m$ does $${ax} + mx + ${c} = 0$ have no real roots?`,
          )
        : T(
            `$${ax} + mx + ${c} > 0$ tengsizlik barcha $x$ larda bajariladigan $m$ ning nechta butun qiymati bor?`,
            `При скольких целых $m$ неравенство $${ax} + mx + ${c} > 0$ выполняется при всех $x$?`,
            `For how many integers $m$ does $${ax} + mx + ${c} > 0$ hold for every $x$?`,
          );
      const bound = Number.isInteger(B) ? String(B) : `\\sqrt{${N}}`;
      return num(
        lead,
        cnt,
        [
          noRoots
            ? T(
                `Ildiz yo'q $\\iff D < 0$: $D = m^2 - 4\\cdot ${a}\\cdot ${c} = m^2 - ${N}$.`,
                `Корней нет $\\iff D < 0$: $D = m^2 - 4\\cdot ${a}\\cdot ${c} = m^2 - ${N}$.`,
                `No roots $\\iff D < 0$: $D = m^2 - 4\\cdot ${a}\\cdot ${c} = m^2 - ${N}$.`,
              )
            : T(
                `$a = ${a} > 0$ bo'lgani uchun shart $D < 0$: $D = m^2 - ${N}$.`,
                `Так как $a = ${a} > 0$, условие $D < 0$: $D = m^2 - ${N}$.`,
                `Since $a = ${a} > 0$, the condition is $D < 0$: $D = m^2 - ${N}$.`,
              ),
          S(`$m^2 < ${N} \\iff -${bound} < m < ${bound}$`),
          T(
            `Butun $m$: $${-Math.ceil(B) + 1}$ dan $${Math.ceil(B) - 1}$ gacha, jami $${cnt}$ ta.`,
            `Целые $m$: от $${-Math.ceil(B) + 1}$ до $${Math.ceil(B) - 1}$, всего $${cnt}$.`,
            `Integers $m$ from $${-Math.ceil(B) + 1}$ to $${Math.ceil(B) - 1}$: $${cnt}$ in total.`,
          ),
        ],
        [
          noRoots
            ? T(
                "Kvadrat tenglama qachon ildizga ega bo'lmaydi?",
                'Когда квадратное уравнение не имеет корней?',
                'When does a quadratic have no real roots?',
              )
            : T(
                "Parabola qachon butunlay $x$ o'qidan yuqorida bo'ladi?",
                'Когда парабола целиком выше оси $x$?',
                'When is a parabola entirely above the $x$-axis?',
              ),
          S(`$D = m^2 - 4\\cdot ${a}\\cdot ${c} < 0$`),
          T(
            `$m^2 < ${N}$ ni qanoatlantiruvchi butun sonlarni sanang.`,
            `Посчитайте целые $m$ с $m^2 < ${N}$.`,
            `Count integers with $m^2 < ${N}$.`,
          ),
        ],
        `(lambda t: ceiling(Max(*t)) - floor(Min(*t)) - 1)(solve(m**2 - 4*${a}*${c}, m))`,
      );
    },
  },
};

// ───────────────────────────── Non-linear systems ─────────────────────────────
function pair(r: { nz: (a: number, b: number) => number }): [number, number] {
  const u = r.nz(-8, 9);
  let v = r.nz(-8, 9);
  while (v === u || v === -u) v = r.nz(-8, 9);
  return [u, v];
}

const nonlinearSystems: SkillDef = {
  id: 'g9-nonlinear-systems',
  title: T(
    'Nochiziqli tenglamalar sistemalari',
    'Системы нелинейных уравнений',
    'Non-linear systems',
  ),
  theory: T(
    "Nochiziqli sistemada kamida bitta tenglama ikkinchi yoki undan yuqori darajali bo'ladi. Asosiy usullar: 1) o'rniga qo'yish: chiziqli tenglamadan $y$ ni ifodalab, ikkinchisiga qo'yish; 2) Viet teoremasi: $x+y=s$, $xy=p$ bo'lsa, $x$ va $y$ — $t^2-st+p=0$ ning ildizlari; 3) qo'shish/ayirish va ko'paytuvchilarga ajratish: $x^2-y^2=(x-y)(x+y)$; 4) yangi o'zgaruvchi kiritish. Foydali ayniyat: $x^2+y^2=(x+y)^2-2xy$. Misol: $\\begin{cases}x+y=7\\\\ x^2+y^2=25\\end{cases}$ dan $xy=\\frac{49-25}{2}=12$, demak $(x,y)=(3,4)$ yoki $(4,3)$. Grafik ma'no: yechimlar — chiziqlar (aylana, parabola, to'g'ri chiziq) kesishish nuqtalari, shuning uchun bir nechta yechim bo'lishi mumkin. Tipik xatolar: simmetrik sistemaning ikkinchi yechimini ($x$ va $y$ almashgan) unutish; ikkala tomonni noma'lumli ifodaga bo'lib, yechim yo'qotish. Bu sistemalar matnli masalalarda (to'g'ri to'rtburchak yuzi va perimetri), geometriya va Milliy sertifikat testlarida uchraydi.",
    'В нелинейной системе хотя бы одно уравнение второй или более высокой степени. Основные методы: 1) подстановка: выразить $y$ из линейного уравнения и подставить во второе; 2) теорема Виета: если $x+y=s$, $xy=p$, то $x$ и $y$ — корни $t^2-st+p=0$; 3) сложение/вычитание и разложение на множители: $x^2-y^2=(x-y)(x+y)$; 4) замена переменных. Полезное тождество: $x^2+y^2=(x+y)^2-2xy$. Пример: из $\\begin{cases}x+y=7\\\\ x^2+y^2=25\\end{cases}$ получаем $xy=\\frac{49-25}{2}=12$, значит $(x,y)=(3,4)$ или $(4,3)$. Графический смысл: решения — точки пересечения линий (окружности, параболы, прямой), поэтому решений может быть несколько. Типичные ошибки: забыть второе решение симметричной системы ($x$ и $y$ меняются местами); делить на выражение с неизвестной и терять решения. Такие системы встречаются в текстовых задачах (площадь и периметр прямоугольника), геометрии и на экзамене.',
    'A non-linear system has at least one equation of degree two or higher. Main methods: 1) substitution — express $y$ from a linear equation and plug it in; 2) Vieta: if $x+y=s$ and $xy=p$, then $x$ and $y$ are the roots of $t^2-st+p=0$; 3) adding/subtracting and factoring: $x^2-y^2=(x-y)(x+y)$; 4) a change of variables. Useful identity: $x^2+y^2=(x+y)^2-2xy$. Example: from $\\begin{cases}x+y=7\\\\ x^2+y^2=25\\end{cases}$ we get $xy=\\frac{49-25}{2}=12$, so $(x,y)=(3,4)$ or $(4,3)$. Graphically, solutions are intersection points of curves (circle, parabola, line), so there may be several. Typical mistakes: forgetting the second solution of a symmetric system (with $x$ and $y$ swapped), or dividing by an expression with the unknown and losing solutions. Such systems appear in word problems (area and perimeter of a rectangle), geometry and exam questions.',
  ),
  templates: {
    easy: (r) => {
      const [u, v] = pair(r);
      const s = u + v;
      const p = u * v;
      const big = Math.max(u, v);
      const sys = `\\begin{cases} x + y = ${s} \\\\ xy = ${p} \\end{cases}`;
      return num(
        T(
          `Sistemani yeching: $${sys}$. Javobda $x$ ning eng katta qiymatini yozing.`,
          `Решите систему $${sys}$. В ответе укажите наибольшее значение $x$.`,
          `Solve the system $${sys}$. Give the largest possible value of $x$.`,
        ),
        big,
        [
          T(
            `Viet teoremasiga ko'ra $x$ va $y$ — $${poly([1, 't^2'], [-s, 't'], [p, ''])} = 0$ ning ildizlari.`,
            `По теореме Виета $x$ и $y$ — корни $${poly([1, 't^2'], [-s, 't'], [p, ''])} = 0$.`,
            `By Vieta, $x$ and $y$ are the roots of $${poly([1, 't^2'], [-s, 't'], [p, ''])} = 0$.`,
          ),
          T(
            `$t_1 = ${u}$, $t_2 = ${v}$: $(x; y) = (${u}; ${v})$ yoki $(${v}; ${u})$.`,
            `$t_1 = ${u}$, $t_2 = ${v}$: $(x; y) = (${u}; ${v})$ или $(${v}; ${u})$.`,
            `$t_1 = ${u}$, $t_2 = ${v}$: $(x, y) = (${u}, ${v})$ or $(${v}, ${u})$.`,
          ),
          T(
            `$x$ ning eng katta qiymati $${big}$.`,
            `Наибольшее значение $x$ равно $${big}$.`,
            `The largest value of $x$ is $${big}$.`,
          ),
        ],
        [
          T(
            "Yig'indi va ko'paytma berilgan — Viet teoremasini eslang.",
            'Даны сумма и произведение — вспомните теорему Виета.',
            "Sum and product are given — think of Vieta's formulas.",
          ),
          T(
            `$x$ va $y$ — $${poly([1, 't^2'], [-s, 't'], [p, ''])} = 0$ tenglamaning ildizlari.`,
            `$x$ и $y$ — корни уравнения $${poly([1, 't^2'], [-s, 't'], [p, ''])} = 0$.`,
            `$x$ and $y$ are the roots of $${poly([1, 't^2'], [-s, 't'], [p, ''])} = 0$.`,
          ),
          T(
            "Ikkala yechimni ham yozing: $x$ va $y$ o'rin almashishi mumkin.",
            'Запишите оба решения: $x$ и $y$ можно поменять местами.',
            'Write both solutions: $x$ and $y$ can swap.',
          ),
        ],
        `Max(*[t[0] for t in solve([x + y -${pN(s)}, x*y -${pN(p)}], [x, y])])`,
      );
    },
    medium: (r) => {
      const [u, v] = pair(r);
      const s = u + v;
      const A = u * u + v * v;
      const p = u * v;
      const sys = `\\begin{cases} x^2 + y^2 = ${A} \\\\ x + y = ${s} \\end{cases}`;
      return num(
        T(
          `$${sys}$ sistemaning yechimi $(x; y)$ bo'lsa, $xy$ ni toping.`,
          `Пусть $(x; y)$ — решение системы $${sys}$. Найдите $xy$.`,
          `If $(x, y)$ solves $${sys}$, find $xy$.`,
        ),
        p,
        [
          S(`$(x + y)^2 = x^2 + y^2 + 2xy$`),
          S(`$${par(s)}^2 = ${A} + 2xy \\Rightarrow 2xy = ${s * s - A} \\Rightarrow xy = ${p}$`),
        ],
        [
          T(
            `Sistemani to'liq yechish shart emas: $x^2 + y^2 = ${A}$ va $x + y = ${s}$ dan $xy$ ni to'g'ridan-to'g'ri toping.`,
            `Решать систему полностью не обязательно: $xy$ находится прямо из $x^2 + y^2 = ${A}$ и $x + y = ${s}$.`,
            `You don't need to solve the system completely: get $xy$ straight from $x^2 + y^2 = ${A}$ and $x + y = ${s}$.`,
          ),
          T(
            `Ikkinchi tenglamani kvadratga ko'taring: $(x + y)^2 = ${par(s)}^2$.`,
            `Возведите второе уравнение в квадрат: $(x + y)^2 = ${par(s)}^2$.`,
            `Square the second equation: $(x + y)^2 = ${par(s)}^2$.`,
          ),
          S(`$x^2 + y^2 + 2xy = ${s * s}$, $x^2 + y^2 = ${A}$`),
        ],
        `(lambda t: t[0][0]*t[0][1])(solve([x**2 + y**2 - ${A}, x + y -${pN(s)}], [x, y]))`,
      );
    },
    hard: (r) => {
      const [u, v] = pair(r);
      if (r.int(0, 1) === 0) {
        const d = u - v;
        const A = u * u - v * v;
        const s = u + v;
        const sys = `\\begin{cases} x^2 - y^2 = ${A} \\\\ x - y = ${d} \\end{cases}`;
        return num(
          T(
            `Sistemani yeching va $xy$ ni toping: $${sys}$`,
            `Решите систему и найдите $xy$: $${sys}$`,
            `Solve the system and find $xy$: $${sys}$`,
          ),
          u * v,
          [
            T(
              `$x^2 - y^2 = (x - y)(x + y)$, shuning uchun $${d}(x + y) = ${A}$, $x + y = ${s}$.`,
              `$x^2 - y^2 = (x - y)(x + y)$, поэтому $${d}(x + y) = ${A}$, $x + y = ${s}$.`,
              `$x^2 - y^2 = (x - y)(x + y)$, so $${d}(x + y) = ${A}$ and $x + y = ${s}$.`,
            ),
            S(
              `$\\begin{cases} x + y = ${s} \\\\ x - y = ${d} \\end{cases} \\Rightarrow x = ${u},\\ y = ${v}$`,
            ),
            S(`$xy = ${u}\\cdot ${par(v)} = ${u * v}$`),
          ],
          [
            T(
              "Birinchi tenglamani ko'paytuvchilarga ajrating.",
              'Разложите первое уравнение на множители.',
              'Factor the first equation.',
            ),
            T(
              `$x - y = ${d}$ ni qo'ying va $x + y$ ni toping.`,
              `Подставьте $x - y = ${d}$ и найдите $x + y$.`,
              `Substitute $x - y = ${d}$ to get $x + y$.`,
            ),
            T(
              "Hosil bo'lgan chiziqli sistemani yeching.",
              'Решите полученную линейную систему.',
              'Solve the resulting linear system.',
            ),
          ],
          `(lambda t: t[0][0]*t[0][1])(solve([x**2 - y**2 -${pN(A)}, x - y -${pN(d)}], [x, y]))`,
        );
      }
      const p = u * v;
      const A = u * u + v * v;
      const m = Math.abs(u + v);
      const sys = `\\begin{cases} xy = ${p} \\\\ x^2 + y^2 = ${A} \\end{cases}`;
      return num(
        T(
          `$${sys}$ sistemaning barcha yechimlari uchun $x + y$ ning eng katta qiymatini toping.`,
          `Найдите наибольшее значение $x + y$ среди решений системы $${sys}$.`,
          `Find the largest value of $x + y$ over all solutions of $${sys}$.`,
        ),
        m,
        [
          S(`$(x + y)^2 = x^2 + y^2 + 2xy = ${A} + 2\\cdot ${par(p)} = ${A + 2 * p}$`),
          S(`$x + y = \\pm ${m}$`),
          T(
            `Eng katta qiymat $${m}$ (masalan, $(x; y) = (${u + v >= 0 ? u : -u}; ${u + v >= 0 ? v : -v})$).`,
            `Наибольшее значение $${m}$ (например, $(x; y) = (${u + v >= 0 ? u : -u}; ${u + v >= 0 ? v : -v})$).`,
            `The largest value is $${m}$ (e.g. $(x, y) = (${u + v >= 0 ? u : -u}, ${u + v >= 0 ? v : -v})$).`,
          ),
        ],
        [
          T(
            '$x + y$ ni bevosita topishga harakat qiling.',
            'Попробуйте найти $x + y$ напрямую.',
            'Try to find $x + y$ directly.',
          ),
          S('$(x+y)^2 = x^2 + y^2 + 2xy$'),
          T(
            'Kvadrat ildiz ikki ishorali qiymat beradi.',
            'Корень даёт два значения с разными знаками.',
            'The square root gives two values of opposite sign.',
          ),
        ],
        `Max(*[t[0] + t[1] for t in solve([x*y -${pN(p)}, x**2 + y**2 - ${A}], [x, y])])`,
      );
    },
  },
};

// ───────────────────────────── Arithmetic sequences ─────────────────────────────
const arithProg: SkillDef = {
  id: 'g9-arith-prog',
  title: T('Arifmetik progressiya', 'Арифметическая прогрессия', 'Arithmetic sequences'),
  theory: T(
    "Arifmetik progressiya — har bir hadi oldingisiga bir xil $d$ sonni (ayirmani) qo'shish bilan hosil bo'ladigan ketma-ketlik: $a_{n+1}=a_n+d$. $n$-hadi formulasi: $a_n=a_1+(n-1)d$. Xarakteristik xossa: $a_n=\\frac{a_{n-1}+a_{n+1}}{2}$. Dastlabki $n$ ta had yig'indisi: $S_n=\\frac{a_1+a_n}{2}\\cdot n=\\frac{2a_1+(n-1)d}{2}\\cdot n$. Ikki had ma'lum bo'lsa: $a_k-a_m=(k-m)d$. Misol: $a_3=7$, $a_8=22$ bo'lsa, $5d=15$, $d=3$, $a_1=1$, $S_{10}=\\frac{2+27}{2}\\cdot10=145$. Yana bir klassik masala: barcha ikki xonali $7$ ga karrali sonlar yig'indisi: $14,21,\\dots,98$ — $13$ ta had, $S=\\frac{14+98}{2}\\cdot13=728$. Tipik xatolar: $a_n=a_1+nd$ deb yozish ($n-1$ o'rniga $n$); hadlar sonini noto'g'ri sanash ($\\frac{98-14}{7}+1$, $+1$ unutiladi). Arifmetik progressiya chiziqli funksiya, foizsiz to'lovlar, sport mashg'ulotlari rejasi kabi masalalarda va Milliy sertifikatda muntazam uchraydi.",
    'Арифметическая прогрессия — последовательность, в которой каждый член получается из предыдущего прибавлением одного и того же числа $d$ (разности): $a_{n+1}=a_n+d$. Формула $n$-го члена: $a_n=a_1+(n-1)d$. Характеристическое свойство: $a_n=\\frac{a_{n-1}+a_{n+1}}{2}$. Сумма первых $n$ членов: $S_n=\\frac{a_1+a_n}{2}\\cdot n=\\frac{2a_1+(n-1)d}{2}\\cdot n$. Если известны два члена: $a_k-a_m=(k-m)d$. Пример: $a_3=7$, $a_8=22$, тогда $5d=15$, $d=3$, $a_1=1$, $S_{10}=\\frac{2+27}{2}\\cdot10=145$. Классика: сумма всех двузначных чисел, кратных $7$: $14,21,\\dots,98$ — $13$ членов, $S=\\frac{14+98}{2}\\cdot13=728$. Типичные ошибки: писать $a_n=a_1+nd$ ($n$ вместо $n-1$); неверно считать число членов ($\\frac{98-14}{7}+1$ — забывают $+1$). Арифметическая прогрессия связана с линейной функцией и встречается в задачах о равномерных изменениях и на экзамене.',
    'An arithmetic sequence adds the same number $d$ (the common difference) to get each next term: $a_{n+1}=a_n+d$. The $n$-th term is $a_n=a_1+(n-1)d$. Characteristic property: $a_n=\\frac{a_{n-1}+a_{n+1}}{2}$. The sum of the first $n$ terms: $S_n=\\frac{a_1+a_n}{2}\\cdot n=\\frac{2a_1+(n-1)d}{2}\\cdot n$. If two terms are known: $a_k-a_m=(k-m)d$. Example: $a_3=7$, $a_8=22$ give $5d=15$, $d=3$, $a_1=1$ and $S_{10}=\\frac{2+27}{2}\\cdot10=145$. Classic: the sum of all two-digit multiples of $7$: $14,21,\\dots,98$ — $13$ terms, $S=\\frac{14+98}{2}\\cdot13=728$. Typical mistakes: writing $a_n=a_1+nd$ ($n$ instead of $n-1$) and miscounting the terms ($\\frac{98-14}{7}+1$ — the $+1$ is forgotten). Arithmetic sequences are linked to linear functions and appear in problems about steady change and on the exam.',
  ),
  templates: {
    easy: (r) => {
      const a1 = r.int(-15, 20);
      const d = r.nz(-6, 8);
      const n = r.int(6, 40);
      const v = a1 + (n - 1) * d;
      return num(
        T(
          `Arifmetik progressiyada $a_1 = ${a1}$, $d = ${d}$. $a_{${n}}$ ni toping.`,
          `В арифметической прогрессии $a_1 = ${a1}$, $d = ${d}$. Найдите $a_{${n}}$.`,
          `An arithmetic sequence has $a_1 = ${a1}$ and $d = ${d}$. Find $a_{${n}}$.`,
        ),
        v,
        [S('$a_n = a_1 + (n - 1)d$'), S(`$a_{${n}} = ${a1} + ${n - 1}\\cdot ${par(d)} = ${v}$`)],
        [
          T(
            '$n$-had formulasini eslang.',
            'Вспомните формулу $n$-го члена.',
            'Recall the $n$-th term formula.',
          ),
          T(
            `$a_1$ dan $a_{${n}}$ gacha $${n - 1}$ marta $d$ qo'shiladi.`,
            `От $a_1$ до $a_{${n}}$ прибавляют $d$ ровно $${n - 1}$ раз.`,
            `From $a_1$ to $a_{${n}}$ you add $d$ exactly $${n - 1}$ times.`,
          ),
          S(`$${a1} + ${n - 1}\\cdot ${par(d)}$`),
        ],
        `${a1} + (${n} - 1)*${pN(d)}`,
      );
    },
    medium: (r) => {
      const a1 = r.int(-10, 15);
      const d = r.nz(-5, 7);
      const m = r.int(2, 6);
      const k = m + r.int(2, 8);
      const n = k + r.int(3, 15);
      const am = a1 + (m - 1) * d;
      const ak = a1 + (k - 1) * d;
      const v = a1 + (n - 1) * d;
      return num(
        T(
          `Arifmetik progressiyada $a_{${m}} = ${am}$, $a_{${k}} = ${ak}$. $a_{${n}}$ ni toping.`,
          `В арифметической прогрессии $a_{${m}} = ${am}$, $a_{${k}} = ${ak}$. Найдите $a_{${n}}$.`,
          `In an arithmetic sequence $a_{${m}} = ${am}$ and $a_{${k}} = ${ak}$. Find $a_{${n}}$.`,
        ),
        v,
        [
          S(
            `$a_{${k}} - a_{${m}} = ${cv(k - m, 'd')} \\Rightarrow ${ak - am} = ${cv(k - m, 'd')} \\Rightarrow d = ${d}$`,
          ),
          S(`$a_{${n}} = a_{${k}} + ${cv(n - k, 'd')} = ${ak} + ${n - k}\\cdot ${par(d)} = ${v}$`),
        ],
        [
          T(
            'Ikki had orasidagi farq nechta $d$ ga teng?',
            'Сколько разностей $d$ между двумя членами?',
            'How many steps $d$ lie between the two given terms?',
          ),
          S(`$a_{${k}} - a_{${m}} = (${k} - ${m})d$`),
          T(
            `$d$ ni topib, $a_{${k}}$ dan $${n - k}$ qadam yuring.`,
            `Найдите $d$ и сделайте $${n - k}$ шагов от $a_{${k}}$.`,
            `Find $d$, then step $${n - k}$ times from $a_{${k}}$.`,
          ),
        ],
        `(lambda t: t[x] + (${n} - 1)*t[y])(solve([x + ${m - 1}*y -${pN(am)}, x + ${k - 1}*y -${pN(ak)}], [x, y]))`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const k = r.int(3, 13);
        const three = r.int(0, 2) === 0;
        const lo = three ? 100 : 10;
        const hi = three ? 999 : 99;
        const first = Math.ceil(lo / k) * k;
        const last = Math.floor(hi / k) * k;
        const cnt = (last - first) / k + 1;
        const v = ((first + last) * cnt) / 2;
        const range = three
          ? T('uch xonali', 'трёхзначных', 'three-digit')
          : T('ikki xonali', 'двузначных', 'two-digit');
        return num(
          T(
            `$${k}$ ga karrali barcha ${range.uz} natural sonlar yig'indisini toping.`,
            `Найдите сумму всех ${range.ru} натуральных чисел, кратных $${k}$.`,
            `Find the sum of all ${range.en} natural numbers divisible by $${k}$.`,
          ),
          v,
          [
            T(
              `Bu sonlar $d = ${k}$ bo'lgan arifmetik progressiya: $${first}, ${first + k}, \\dots, ${last}$.`,
              `Эти числа образуют арифметическую прогрессию с $d = ${k}$: $${first}, ${first + k}, \\dots, ${last}$.`,
              `These numbers form an arithmetic sequence with $d = ${k}$: $${first}, ${first + k}, \\dots, ${last}$.`,
            ),
            T(
              `Hadlar soni: $n = \\frac{${last} - ${first}}{${k}} + 1 = ${cnt}$.`,
              `Число членов: $n = \\frac{${last} - ${first}}{${k}} + 1 = ${cnt}$.`,
              `Number of terms: $n = \\frac{${last} - ${first}}{${k}} + 1 = ${cnt}$.`,
            ),
            S(`$S = \\frac{${first} + ${last}}{2}\\cdot ${cnt} = ${v}$`),
          ],
          [
            T(
              `Eng kichik va eng katta ${range.uz} karrali sonni toping.`,
              `Найдите наименьшее и наибольшее ${three ? 'трёхзначное' : 'двузначное'} кратное.`,
              `Find the smallest and largest ${range.en} multiples.`,
            ),
            T(
              `Hadlar sonini hisoblashda $+1$ ni unutmang.`,
              `Считая число членов, не забудьте $+1$.`,
              `Don't forget the $+1$ when counting terms.`,
            ),
            S('$S_n = \\frac{a_1 + a_n}{2}\\cdot n$'),
          ],
          `(${first} + ${last})*(${last} - ${first} + ${k})/(2*${k})`,
        );
      }
      const a1 = r.int(-12, 15);
      const d = r.nz(-4, 6);
      const m = r.int(2, 5);
      const k = m + r.int(2, 6);
      const n = r.int(8, 20);
      const am = a1 + (m - 1) * d;
      const ak = a1 + (k - 1) * d;
      const an = a1 + (n - 1) * d;
      const v = ((a1 + an) * n) / 2;
      return num(
        T(
          `Arifmetik progressiyada $a_{${m}} = ${am}$, $a_{${k}} = ${ak}$. Dastlabki $${n}$ ta had yig'indisini toping.`,
          `В арифметической прогрессии $a_{${m}} = ${am}$, $a_{${k}} = ${ak}$. Найдите сумму первых $${n}$ членов.`,
          `In an arithmetic sequence $a_{${m}} = ${am}$ and $a_{${k}} = ${ak}$. Find the sum of the first $${n}$ terms.`,
        ),
        v,
        [
          S(`$${cv(k - m, 'd')} = ${ak} - ${par(am)} = ${ak - am} \\Rightarrow d = ${d}$`),
          S(
            `$a_1 = a_{${m}} - ${cv(m - 1, 'd')} = ${a1}$, $a_{${n}} = ${a1} + ${n - 1}\\cdot ${par(d)} = ${an}$`,
          ),
          S(`$S_{${n}} = \\frac{${a1} + ${par(an)}}{2}\\cdot ${n} = ${v}$`),
        ],
        [
          T('Avval $d$ ni toping.', 'Сначала найдите $d$.', 'First find $d$.'),
          T(
            'Keyin $a_1$ va $a_n$ ni toping.',
            'Затем найдите $a_1$ и $a_n$.',
            'Then find $a_1$ and $a_n$.',
          ),
          S('$S_n = \\frac{a_1 + a_n}{2}\\cdot n$'),
        ],
        `(lambda t: ${n}*(2*t[x] + (${n} - 1)*t[y])/2)(solve([x + ${m - 1}*y -${pN(am)}, x + ${k - 1}*y -${pN(ak)}], [x, y]))`,
      );
    },
  },
};

// ───────────────────────────── Geometric sequences ─────────────────────────────
const geomProg: SkillDef = {
  id: 'g9-geom-prog',
  title: T('Geometrik progressiya', 'Геометрическая прогрессия', 'Geometric sequences'),
  theory: T(
    "Geometrik progressiya — noldan farqli hadlari har biri oldingisini bir xil $q\\ne0$ songa (maxrajga) ko'paytirish bilan hosil bo'ladigan ketma-ketlik: $b_{n+1}=b_nq$. $n$-hadi: $b_n=b_1q^{n-1}$. Xossa: $b_n^2=b_{n-1}b_{n+1}$. Dastlabki $n$ ta had yig'indisi ($q\\ne1$): $S_n=\\frac{b_1(q^n-1)}{q-1}$. Cheksiz kamayuvchi progressiya ($|q|<1$) yig'indisi: $S=\\frac{b_1}{1-q}$. Ikki had ma'lum bo'lsa: $\\frac{b_k}{b_m}=q^{k-m}$. Misol: $b_2=6$, $b_5=162$ bo'lsa, $q^3=27$, $q=3$, $b_1=2$, $S_4=\\frac{2(81-1)}{2}=80$. Davriy kasr: $0{,}(36)=\\frac{36}{100}+\\frac{36}{100^2}+\\dots=\\frac{36/100}{1-1/100}=\\frac{36}{99}=\\frac{4}{11}$. Tipik xatolar: $b_n=b_1q^n$ deb yozish; manfiy $q$ da ishorani yo'qotish ($(-2)^4=16$, $(-2)^5=-32$); $|q|\\ge1$ bo'lganda cheksiz yig'indi formulasini qo'llash. Geometrik progressiya murakkab foizlar, aholi o'sishi, radioaktiv parchalanish va Milliy sertifikat masalalarida qo'llaniladi.",
    'Геометрическая прогрессия — последовательность ненулевых чисел, каждое из которых получается умножением предыдущего на одно и то же число $q\\ne0$ (знаменатель): $b_{n+1}=b_nq$. $n$-й член: $b_n=b_1q^{n-1}$. Свойство: $b_n^2=b_{n-1}b_{n+1}$. Сумма первых $n$ членов ($q\\ne1$): $S_n=\\frac{b_1(q^n-1)}{q-1}$. Сумма бесконечно убывающей прогрессии ($|q|<1$): $S=\\frac{b_1}{1-q}$. Если известны два члена: $\\frac{b_k}{b_m}=q^{k-m}$. Пример: $b_2=6$, $b_5=162$, тогда $q^3=27$, $q=3$, $b_1=2$, $S_4=\\frac{2(81-1)}{2}=80$. Периодическая дробь: $0{,}(36)=\\frac{36}{100}+\\frac{36}{100^2}+\\dots=\\frac{36/100}{1-1/100}=\\frac{36}{99}=\\frac{4}{11}$. Типичные ошибки: писать $b_n=b_1q^n$; терять знак при отрицательном $q$ ($(-2)^4=16$, $(-2)^5=-32$); применять формулу бесконечной суммы при $|q|\\ge1$. Геометрическая прогрессия описывает сложные проценты, рост населения, радиоактивный распад и встречается на экзамене.',
    'A geometric sequence consists of non-zero terms, each obtained by multiplying the previous one by the same number $q\\ne0$ (the common ratio): $b_{n+1}=b_nq$. The $n$-th term is $b_n=b_1q^{n-1}$. Property: $b_n^2=b_{n-1}b_{n+1}$. Sum of the first $n$ terms ($q\\ne1$): $S_n=\\frac{b_1(q^n-1)}{q-1}$. Sum of an infinite decreasing sequence ($|q|<1$): $S=\\frac{b_1}{1-q}$. If two terms are known: $\\frac{b_k}{b_m}=q^{k-m}$. Example: $b_2=6$, $b_5=162$ give $q^3=27$, $q=3$, $b_1=2$ and $S_4=\\frac{2(81-1)}{2}=80$. Repeating decimal: $0.(36)=\\frac{36}{100}+\\frac{36}{100^2}+\\dots=\\frac{36/100}{1-1/100}=\\frac{36}{99}=\\frac{4}{11}$. Typical mistakes: writing $b_n=b_1q^n$, losing the sign for negative $q$ ($(-2)^4=16$, $(-2)^5=-32$), and using the infinite-sum formula when $|q|\\ge1$. Geometric sequences model compound interest, population growth and radioactive decay, and appear on the exam.',
  ),
  templates: {
    easy: (r) => {
      const b1 = r.nz(-5, 7);
      const q = r.pick([2, 3, -2, -3, 4, 5]);
      const n = r.int(3, Math.abs(q) >= 4 ? 5 : 7);
      const v = b1 * q ** (n - 1);
      return num(
        T(
          `Geometrik progressiyada $b_1 = ${b1}$, $q = ${q}$. $b_{${n}}$ ni toping.`,
          `В геометрической прогрессии $b_1 = ${b1}$, $q = ${q}$. Найдите $b_{${n}}$.`,
          `A geometric sequence has $b_1 = ${b1}$ and $q = ${q}$. Find $b_{${n}}$.`,
        ),
        v,
        [
          S('$b_n = b_1 q^{n-1}$'),
          S(
            `$b_{${n}} = ${b1}\\cdot ${par(q)}^{${n - 1}} = ${b1}\\cdot ${par(q ** (n - 1))} = ${v}$`,
          ),
        ],
        [
          T(
            `$n$-had formulasi: $b_n = b_1 q^{n-1}$, bu yerda $b_1 = ${b1}$, $q = ${q}$.`,
            `Формула $n$-го члена: $b_n = b_1 q^{n-1}$, здесь $b_1 = ${b1}$, $q = ${q}$.`,
            `The $n$-th term formula: $b_n = b_1 q^{n-1}$ with $b_1 = ${b1}$, $q = ${q}$.`,
          ),
          T(
            `Daraja ko'rsatkichi $n - 1 = ${n - 1}$: $b_{${n}} = ${b1}\\cdot ${par(q)}^{${n - 1}}$.`,
            `Показатель степени $n - 1 = ${n - 1}$: $b_{${n}} = ${b1}\\cdot ${par(q)}^{${n - 1}}$.`,
            `The exponent is $n - 1 = ${n - 1}$: $b_{${n}} = ${b1}\\cdot ${par(q)}^{${n - 1}}$.`,
          ),
          q < 0
            ? T(
                `$${par(q)}^{${n - 1}} = ${q ** (n - 1)}$ — manfiy sonning ${(n - 1) % 2 === 0 ? 'juft darajasi musbat' : 'toq darajasi manfiy'}.`,
                `$${par(q)}^{${n - 1}} = ${q ** (n - 1)}$ — ${(n - 1) % 2 === 0 ? 'чётная' : 'нечётная'} степень отрицательного числа ${(n - 1) % 2 === 0 ? 'положительна' : 'отрицательна'}.`,
                `$${par(q)}^{${n - 1}} = ${q ** (n - 1)}$ — an ${(n - 1) % 2 === 0 ? 'even' : 'odd'} power of a negative number is ${(n - 1) % 2 === 0 ? 'positive' : 'negative'}.`,
              )
            : S(`$${q}^{${n - 1}} = ${q ** (n - 1)}$`),
        ],
        `${b1}*${pN(q)}**(${n} - 1)`,
      );
    },
    medium: (r) => {
      const b1 = r.int(1, 6) * r.pick([1, -1]);
      const q = r.pick([2, 3]);
      const askFirst = r.int(0, 1) === 0;
      const n = askFirst ? 1 : r.int(6, 8);
      const b2 = b1 * q;
      const b5 = b1 * q ** 4;
      const v = b1 * q ** (n - 1);
      return num(
        T(
          `Geometrik progressiyada $b_2 = ${b2}$, $b_5 = ${b5}$. $b_{${n}}$ ni toping.`,
          `В геометрической прогрессии $b_2 = ${b2}$, $b_5 = ${b5}$. Найдите $b_{${n}}$.`,
          `In a geometric sequence $b_2 = ${b2}$ and $b_5 = ${b5}$. Find $b_{${n}}$.`,
        ),
        v,
        [
          S(`$\\frac{b_5}{b_2} = q^3 = \\frac{${b5}}{${b2}} = ${q ** 3} \\Rightarrow q = ${q}$`),
          askFirst
            ? S(`$b_1 = \\frac{b_2}{q} = \\frac{${b2}}{${q}} = ${b1}$`)
            : S(`$b_{${n}} = b_2 q^{${n - 2}} = ${b2}\\cdot ${q}^{${n - 2}} = ${v}$`),
        ],
        [
          T(
            `Ikki hadning nisbati maxrajning darajasi: $\\frac{b_5}{b_2} = \\frac{${b5}}{${b2}}$.`,
            `Отношение двух членов — степень знаменателя: $\\frac{b_5}{b_2} = \\frac{${b5}}{${b2}}$.`,
            `The ratio of two terms is a power of $q$: $\\frac{b_5}{b_2} = \\frac{${b5}}{${b2}}$.`,
          ),
          S(`$q^{5-2} = q^3 = ${q ** 3}$`),
          askFirst
            ? T(
                `$b_1 = b_2 : q = ${b2} : q$.`,
                `$b_1 = b_2 : q = ${b2} : q$.`,
                `$b_1 = b_2 / q = ${b2} / q$.`,
              )
            : T(
                `$b_2$ dan $${n - 2}$ marta $q$ ga ko'paytiring.`,
                `Умножьте $b_2$ на $q$ ещё $${n - 2}$ раз.`,
                `Multiply $b_2$ by $q$ another $${n - 2}$ times.`,
              ),
        ],
        `${b2}*(Rational(${b5}, ${b2}))**Rational(${n - 2}, 3)`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const b1 = r.int(1, 6);
        const q = r.pick([2, 3, -2]);
        const n = r.int(4, q === 3 ? 6 : 8);
        const v = (b1 * (q ** n - 1)) / (q - 1);
        return num(
          T(
            `Geometrik progressiyada $b_1 = ${b1}$, $q = ${q}$. Dastlabki $${n}$ ta had yig'indisini toping.`,
            `В геометрической прогрессии $b_1 = ${b1}$, $q = ${q}$. Найдите сумму первых $${n}$ членов.`,
            `A geometric sequence has $b_1 = ${b1}$ and $q = ${q}$. Find the sum of its first $${n}$ terms.`,
          ),
          v,
          [
            S('$S_n = \\frac{b_1(q^n - 1)}{q - 1}$'),
            S(
              `$S_{${n}} = \\frac{${b1}\\cdot (${par(q)}^{${n}} - 1)}{${q} - 1} = \\frac{${b1}\\cdot ${par(q ** n - 1)}}{${q - 1}} = ${v}$`,
            ),
          ],
          [
            T(
              "Yig'indi formulasini eslang.",
              'Вспомните формулу суммы.',
              'Recall the sum formula.',
            ),
            S(`$${par(q)}^{${n}} = ${q ** n}$`),
            T(
              `Maxraj: $q - 1 = ${q - 1}$.`,
              `Знаменатель: $q - 1 = ${q - 1}$.`,
              `Denominator: $q - 1 = ${q - 1}$.`,
            ),
          ],
          `${b1}*(${pN(q)}**${n} - 1)/(${q} - 1)`,
        );
      }
      if (kind === 1) {
        const m = r.int(2, 6);
        const sgn = r.pick([1, -1]);
        const b1 = r.int(2, 30);
        const den = m - sgn;
        const v = (b1 * m) / den;
        const qL = sgn > 0 ? `\\frac{1}{${m}}` : `-\\frac{1}{${m}}`;
        return num(
          T(
            `Cheksiz kamayuvchi geometrik progressiyada $b_1 = ${b1}$, $q = ${qL}$. Uning yig'indisini toping.`,
            `Бесконечно убывающая геометрическая прогрессия: $b_1 = ${b1}$, $q = ${qL}$. Найдите её сумму.`,
            `An infinite decreasing geometric sequence has $b_1 = ${b1}$ and $q = ${qL}$. Find its sum.`,
          ),
          v,
          [
            S('$S = \\frac{b_1}{1 - q}$'),
            S(
              `$S = \\frac{${b1}}{1 ${sgn > 0 ? '-' : '+'} \\frac{1}{${m}}} = \\frac{${b1}}{\\frac{${den}}{${m}}} = ${frac(b1 * m, den)}$`,
            ),
          ],
          [
            T(
              `$|q| < 1$, shuning uchun cheksiz yig'indi mavjud.`,
              `$|q| < 1$, поэтому бесконечная сумма существует.`,
              `$|q| < 1$, so the infinite sum exists.`,
            ),
            S('$S = \\frac{b_1}{1 - q}$'),
            S(`$1 -${pN(qL)} = \\frac{${den}}{${m}}$`),
          ],
          `${b1}/(1 -${pN(sgn)}*Rational(1, ${m}))`,
          fracPlain(b1 * m, den),
        );
      }
      let ab = r.int(10, 98);
      if (ab % 11 === 0) ab += 1;
      const d = ab < 10 ? `0${ab}` : String(ab);
      return num(
        T(
          `Davriy kasrni oddiy kasrga aylantiring: $0{,}(${d})$. Javobni qisqarmas kasr ko'rinishida yozing.`,
          `Обратите периодическую дробь в обыкновенную: $0{,}(${d})$. Запишите ответ несократимой дробью.`,
          `Write the repeating decimal $0.(${d})$ as a fraction in lowest terms.`,
        ),
        ab / 99,
        [
          T(
            `$0{,}(${d}) = \\frac{${ab}}{100} + \\frac{${ab}}{100^2} + \\dots$ — $b_1 = \\frac{${ab}}{100}$, $q = \\frac{1}{100}$ bo'lgan cheksiz geometrik progressiya.`,
            `$0{,}(${d}) = \\frac{${ab}}{100} + \\frac{${ab}}{100^2} + \\dots$ — бесконечная геометрическая прогрессия с $b_1 = \\frac{${ab}}{100}$, $q = \\frac{1}{100}$.`,
            `$0.(${d}) = \\frac{${ab}}{100} + \\frac{${ab}}{100^2} + \\dots$ — an infinite geometric series with $b_1 = \\frac{${ab}}{100}$, $q = \\frac{1}{100}$.`,
          ),
          S(`$S = \\frac{${ab}/100}{1 - 1/100} = \\frac{${ab}}{99} = ${frac(ab, 99)}$`),
        ],
        [
          T(
            "Davriy kasrni cheksiz yig'indi sifatida yozing.",
            'Запишите дробь как бесконечную сумму.',
            'Write the decimal as an infinite sum.',
          ),
          T(
            `Har bir keyingi had $100$ marta kichik: $q = \\frac{1}{100}$.`,
            `Каждый следующий член в $100$ раз меньше: $q = \\frac{1}{100}$.`,
            `Each term is $100$ times smaller: $q = \\frac{1}{100}$.`,
          ),
          T(
            `Natija $\\frac{${ab}}{99}$ — uni qisqartiring.`,
            `Получится $\\frac{${ab}}{99}$ — сократите.`,
            `You get $\\frac{${ab}}{99}$ — reduce it.`,
          ),
        ],
        `Rational(${ab}, 100)/(1 - Rational(1, 100))`,
        fracPlain(ab, 99),
      );
    },
  },
};

// ───────────────────────────── Combinatorics ─────────────────────────────
/** Falling product n·(n-1)·…·(n-k+1): value and its written form. */
function falling(n: number, k: number): [number, string] {
  const f = Array.from({ length: k }, (_, i) => n - i);
  return [f.reduce((a, b) => a * b, 1), f.join('\\cdot ')];
}
function comb(n: number, k: number): [number, string, string] {
  const [top, topS] = falling(n, k);
  const [bot, botS] = falling(k, k);
  return [
    top / bot,
    `\\frac{${topS}}{${botS}}`,
    `${pN(topS.replace(/\\cdot /g, '*'))}/${pN(botS.replace(/\\cdot /g, '*'))}`,
  ];
}

const combinatorics: SkillDef = {
  id: 'g9-combinatorics',
  title: T('Kombinatorika asoslari', 'Основы комбинаторики', 'Counting principles'),
  theory: T(
    "Ko'paytirish qoidasi: birinchi tanlov $m$ usulda, undan keyin ikkinchisi $n$ usulda bajarilsa, juftlik $m\\cdot n$ usulda tanlanadi. Qo'shish qoidasi: bir-birini istisno qiluvchi variantlar soni qo'shiladi. O'rin almashtirishlar: $n$ ta turli elementni qatorga terish $P_n=n!=1\\cdot2\\cdots n$ usulda. O'rinlashtirishlar (tartib muhim): $n$ tadan $k$ tasini tanlab joylashtirish $A_n^k=n(n-1)\\cdots(n-k+1)=\\frac{n!}{(n-k)!}$. Guruhlashlar (tartib muhim emas): $C_n^k=\\frac{n!}{k!(n-k)!}$. Misol: $10$ kishi o'zaro bir martadan qo'l berib ko'rishsa, $C_{10}^2=\\frac{10\\cdot9}{2}=45$ ta qo'l berish; $8$ sportchidan oltin, kumush, bronza egalari $A_8^3=8\\cdot7\\cdot6=336$ usulda. «Kamida bitta» shartida qulay usul: hammasidan teskari hodisani ayirish. Tipik xatolar: tartib muhim emas bo'lganda $A$ ishlatish (har bir juftni ikki marta sanash), raqamlardan son tuzishda $0$ birinchi o'rinda tura olmasligini unutish. Kombinatorika ehtimollar nazariyasining asosi va Milliy sertifikatda alohida bo'lim sifatida beriladi.",
    'Правило умножения: если первый выбор можно сделать $m$ способами, а после него второй — $n$ способами, то пару можно выбрать $m\\cdot n$ способами. Правило сложения: числа взаимоисключающих вариантов складываются. Перестановки: $n$ различных элементов можно расставить в ряд $P_n=n!=1\\cdot2\\cdots n$ способами. Размещения (порядок важен): $A_n^k=n(n-1)\\cdots(n-k+1)=\\frac{n!}{(n-k)!}$. Сочетания (порядок не важен): $C_n^k=\\frac{n!}{k!(n-k)!}$. Пример: $10$ человек обмениваются рукопожатиями по разу — $C_{10}^2=\\frac{10\\cdot9}{2}=45$; распределить золото, серебро и бронзу среди $8$ спортсменов можно $A_8^3=8\\cdot7\\cdot6=336$ способами. Для условия «хотя бы один» удобно из общего числа вычесть противоположные случаи. Типичные ошибки: использовать $A$, когда порядок не важен (каждая пара считается дважды); забывать, что $0$ не может стоять на первом месте числа. Комбинаторика — основа теории вероятностей и отдельный раздел экзамена.',
    'Multiplication rule: if the first choice can be made in $m$ ways and then the second in $n$ ways, the pair can be chosen in $m\\cdot n$ ways. Addition rule: counts of mutually exclusive cases are added. Permutations: $n$ distinct objects can be lined up in $P_n=n!=1\\cdot2\\cdots n$ ways. Arrangements (order matters): $A_n^k=n(n-1)\\cdots(n-k+1)=\\frac{n!}{(n-k)!}$. Combinations (order does not matter): $C_n^k=\\frac{n!}{k!(n-k)!}$. Example: if $10$ people each shake hands once, there are $C_{10}^2=\\frac{10\\cdot9}{2}=45$ handshakes; gold, silver and bronze among $8$ athletes can be awarded in $A_8^3=8\\cdot7\\cdot6=336$ ways. For "at least one" conditions, subtract the complementary cases from the total. Typical mistakes: using $A$ when order does not matter (counting each pair twice) and forgetting that $0$ cannot be the first digit of a number. Combinatorics is the basis of probability and a separate section of the exam.',
  ),
  templates: {
    easy: (r) => {
      if (r.int(0, 1) === 0) {
        const a = r.int(2, 9);
        const b = r.int(2, 9);
        const c = r.int(2, 6);
        const v = a * b * c;
        return num(
          T(
            `Oshxonada $${a}$ xil birinchi taom, $${b}$ xil ikkinchi taom va $${c}$ xil ichimlik bor. Birinchi, ikkinchi taom va ichimlikdan iborat tushlikni necha usulda tanlash mumkin?`,
            `В столовой $${a}$ первых блюд, $${b}$ вторых и $${c}$ напитков. Сколькими способами можно составить обед из первого, второго и напитка?`,
            `A canteen offers $${a}$ soups, $${b}$ main courses and $${c}$ drinks. How many different lunches of one soup, one main and one drink are possible?`,
          ),
          v,
          [
            T(
              "Har bir tanlov boshqalariga bog'liq emas — ko'paytirish qoidasi.",
              'Выборы независимы — правило умножения.',
              'The choices are independent — use the multiplication rule.',
            ),
            S(`$${a}\\cdot ${b}\\cdot ${c} = ${v}$`),
          ],
          [
            T(
              'Bitta birinchi taom uchun nechta davom ettirish bor?',
              'Сколько вариантов продолжения для одного первого блюда?',
              'For one soup, how many ways can you continue?',
            ),
            T(
              "Ko'paytirish qoidasini qo'llang.",
              'Примените правило умножения.',
              'Apply the multiplication rule.',
            ),
            S(`$${a}\\cdot ${b}\\cdot ${c}$`),
          ],
          `${a}*${b}*${c}`,
        );
      }
      const n = r.int(3, 8);
      const [v, s] = falling(n, n);
      return num(
        T(
          `$${n}$ nafar o'quvchini bir qatorga necha usulda tizish mumkin?`,
          `Сколькими способами можно выстроить в ряд $${n}$ учеников?`,
          `In how many ways can $${n}$ students stand in a row?`,
        ),
        v,
        [
          T(
            `Birinchi o'ringa $${n}$ ta, ikkinchisiga $${n - 1}$ ta, ... nomzod: $P_{${n}} = ${n}!$.`,
            `На первое место $${n}$ кандидатов, на второе $${n - 1}$, ...: $P_{${n}} = ${n}!$.`,
            `There are $${n}$ choices for the first place, $${n - 1}$ for the second, …: $P_{${n}} = ${n}!$.`,
          ),
          S(`$${n}! = ${s} = ${v}$`),
        ],
        [
          T(
            "Birinchi o'ringa nechta o'quvchi qo'yish mumkin?",
            'Сколько учеников можно поставить на первое место?',
            'How many students can stand first?',
          ),
          T(
            'Har safar nomzodlar bittaga kamayadi.',
            'Каждый раз кандидатов становится на одного меньше.',
            'Each time there is one fewer candidate.',
          ),
          S(`$${n}!$`),
        ],
        s.replace(/\\cdot /g, '*'),
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.int(5, 20);
        const [v, sL, sP] = comb(n, 2);
        return num(
          T(
            `Shaxmat turnirida $${n}$ ishtirokchi bor, har biri boshqalar bilan bir martadan o'ynaydi. Jami nechta o'yin bo'ladi?`,
            `В шахматном турнире $${n}$ участников, каждый играет с каждым по одному разу. Сколько всего партий?`,
            `A chess tournament has $${n}$ players and everyone plays everyone else once. How many games are played?`,
          ),
          v,
          [
            T(
              "Har bir o'yin — ikki o'yinchidan iborat juftlik, tartib muhim emas.",
              'Каждая партия — пара игроков, порядок не важен.',
              'Each game is a pair of players; order does not matter.',
            ),
            S(`$C_{${n}}^2 = ${sL} = ${v}$`),
          ],
          [
            T('Tartib muhimmi?', 'Важен ли порядок?', 'Does order matter?'),
            T(
              `Har bir o'yinchi $${n - 1}$ ta o'yin o'ynaydi, lekin har bir o'yin ikki marta sanaladi.`,
              `Каждый играет $${n - 1}$ партий, но каждая партия считается дважды.`,
              `Each player plays $${n - 1}$ games, but each game is counted twice.`,
            ),
            S(`$\\frac{${n}\\cdot ${n - 1}}{2}$`),
          ],
          sP,
        );
      }
      if (kind === 1) {
        const n = r.int(5, 15);
        const k = r.int(2, 3);
        const [v, s] = falling(n, k);
        const roles =
          k === 2
            ? T(
                "sardor va uning o'rinbosarini",
                'старосту и его заместителя',
                'a captain and a vice-captain',
              )
            : T(
                "rais, o'rinbosar va kotibni",
                'председателя, заместителя и секретаря',
                'a president, a vice-president and a secretary',
              );
        return num(
          T(
            `$${n}$ kishilik guruhdan ${roles.uz} necha usulda saylash mumkin?`,
            `Сколькими способами из группы в $${n}$ человек можно выбрать ${roles.ru}?`,
            `In how many ways can ${roles.en} be chosen from a group of $${n}$ people?`,
          ),
          v,
          [
            T(
              "Lavozimlar har xil — tartib muhim: o'rinlashtirish.",
              'Должности разные — порядок важен: размещения.',
              'The roles differ, so order matters: arrangements.',
            ),
            S(`$A_{${n}}^{${k}} = ${s} = ${v}$`),
          ],
          [
            T(
              'Birinchi lavozimga nechta nomzod bor?',
              'Сколько кандидатов на первую должность?',
              'How many candidates are there for the first role?',
            ),
            T(
              'Keyingi lavozimga bittaga kam nomzod qoladi.',
              'На следующую должность кандидатов на одного меньше.',
              'The next role has one fewer candidate.',
            ),
            S(`$${s}$`),
          ],
          s.replace(/\\cdot /g, '*'),
        );
      }
      const d = r.int(5, 9);
      const [v, s] = falling(d, 3);
      const digits = Array.from({ length: d }, (_, i) => i + 1).join(', ');
      return num(
        T(
          `$${digits}$ raqamlaridan foydalanib, raqamlari takrorlanmaydigan nechta uch xonali son tuzish mumkin?`,
          `Сколько трёхзначных чисел с различными цифрами можно составить из цифр $${digits}$?`,
          `How many three-digit numbers with distinct digits can be formed from the digits $${digits}$?`,
        ),
        v,
        [
          T(
            `Yuzlar xonasiga $${d}$ ta, o'nlar xonasiga $${d - 1}$ ta, birlar xonasiga $${d - 2}$ ta raqam.`,
            `На место сотен $${d}$ цифр, десятков — $${d - 1}$, единиц — $${d - 2}$.`,
            `$${d}$ choices for hundreds, $${d - 1}$ for tens, $${d - 2}$ for units.`,
          ),
          S(`$${s} = ${v}$`),
        ],
        [
          T(
            "Raqamlar orasida $0$ yo'q, shuning uchun har qanday raqam birinchi tura oladi.",
            'Среди цифр нет $0$, поэтому любая может стоять первой.',
            'There is no $0$, so any digit may come first.',
          ),
          T(
            'Har bir xona uchun nechta raqam qoladi?',
            'Сколько цифр остаётся для каждого разряда?',
            'How many digits remain for each place?',
          ),
          S(`$A_{${d}}^3$`),
        ],
        s.replace(/\\cdot /g, '*'),
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const B = r.int(5, 10);
        const G = r.int(4, 9);
        const a = r.int(2, 3);
        const b = r.int(1, 2);
        const [cb, cbL, cbP] = comb(B, a);
        const [cg, cgL, cgP] = comb(G, b);
        const v = cb * cg;
        return num(
          T(
            `Sinfda $${B}$ o'g'il va $${G}$ qiz bor. $${a}$ o'g'il va $${b}$ qizdan iborat guruhni necha usulda tuzish mumkin?`,
            `В классе $${B}$ мальчиков и $${G}$ девочек. Сколькими способами можно составить группу из $${a}$ мальчиков и $${b}$ девочек?`,
            `A class has $${B}$ boys and $${G}$ girls. In how many ways can a group of $${a}$ boys and $${b}$ girl${b > 1 ? 's' : ''} be formed?`,
          ),
          v,
          [
            S(`$C_{${B}}^{${a}} = ${cbL} = ${cb}$, $C_{${G}}^{${b}} = ${cgL} = ${cg}$`),
            T(
              `Ko'paytirish qoidasi: $${cb}\\cdot ${cg} = ${v}$.`,
              `Правило умножения: $${cb}\\cdot ${cg} = ${v}$.`,
              `Multiplication rule: $${cb}\\cdot ${cg} = ${v}$.`,
            ),
          ],
          [
            T(
              'Guruh ichida tartib muhimmi?',
              'Важен ли порядок внутри группы?',
              'Does order matter inside the group?',
            ),
            T(
              "O'g'illarni va qizlarni alohida tanlang.",
              'Выберите мальчиков и девочек отдельно.',
              'Choose the boys and the girls separately.',
            ),
            S(`$C_{${B}}^{${a}}\\cdot C_{${G}}^{${b}}$`),
          ],
          `${cbP}*${cgP}`,
        );
      }
      const n = r.int(7, 12);
      const g = r.int(3, n - 3);
      const k = 3;
      const [all, allL, allP] = comb(n, k);
      const [none, noneL, noneP] = comb(n - g, k);
      const v = all - none;
      return num(
        T(
          `$${n}$ ta o'quvchidan $${g}$ tasi a'lochi. Kamida bitta a'lochi qatnashgan $${k}$ kishilik guruhni necha usulda tanlash mumkin?`,
          `Из $${n}$ учеников $${g}$ — отличники. Сколькими способами можно выбрать группу из $${k}$ человек, в которой есть хотя бы один отличник?`,
          `Of $${n}$ students, $${g}$ are top students. How many groups of $${k}$ contain at least one top student?`,
        ),
        v,
        [
          S(`$C_{${n}}^{3} = ${allL} = ${all}$`),
          T(
            `A'lochisiz guruhlar: $C_{${n - g}}^{3} = ${noneL} = ${none}$.`,
            `Групп без отличников: $C_{${n - g}}^{3} = ${noneL} = ${none}$.`,
            `Groups with no top student: $C_{${n - g}}^{3} = ${noneL} = ${none}$.`,
          ),
          S(`$${all} - ${none} = ${v}$`),
        ],
        [
          T(
            '«Kamida bitta» — teskari holatni sanash qulayroq.',
            '«Хотя бы один» — удобнее посчитать противоположное.',
            '"At least one" — it is easier to count the opposite.',
          ),
          T(
            "Barcha guruhlardan a'lochisiz guruhlarni ayiring.",
            'Вычтите из всех групп группы без отличников.',
            'Subtract the groups with no top students from all groups.',
          ),
          S(`$C_{${n}}^3 - C_{${n - g}}^3$`),
        ],
        `${allP} - ${noneP}`,
      );
    },
  },
};

// ───────────────────────────── Vectors ─────────────────────────────
const vectors: SkillDef = {
  id: 'g9-vectors',
  title: T('Vektorlar', 'Векторы', 'Vectors'),
  theory: T(
    "Vektor — yo'nalishga ega kesma. $A(x_1;y_1)$, $B(x_2;y_2)$ bo'lsa, $\\vec{AB}=(x_2-x_1;\\ y_2-y_1)$, uzunligi $|\\vec{AB}|=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$. Amallar koordinatalar bo'yicha bajariladi: $\\vec a+\\vec b=(a_1+b_1;\\ a_2+b_2)$, $k\\vec a=(ka_1;\\ ka_2)$. Skalyar ko'paytma: $\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos\\varphi=a_1b_1+a_2b_2$. Vektorlar perpendikulyar $\\iff \\vec a\\cdot\\vec b=0$. Burchak: $\\cos\\varphi=\\frac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}$. Yig'indi uzunligi: $|\\vec a+\\vec b|^2=|\\vec a|^2+|\\vec b|^2+2|\\vec a||\\vec b|\\cos\\varphi$. Misol: $|\\vec a|=3$, $|\\vec b|=5$, $\\varphi=120^\\circ$ bo'lsa, $|\\vec a+\\vec b|^2=9+25-15=19$, $|\\vec a+\\vec b|=\\sqrt{19}$. Tipik xatolar: $\\vec{AB}$ koordinatalarini «boshidan oxirini» emas, «oxiridan boshini» ayirish o'rniga teskari olish; $|\\vec a+\\vec b|=|\\vec a|+|\\vec b|$ deb yozish (bu faqat bir yo'nalishdagi vektorlar uchun to'g'ri). Vektorlar fizika (kuch, tezlik), koordinatalar geometriyasi va Milliy sertifikat testlarida qo'llaniladi.",
    'Вектор — направленный отрезок. Если $A(x_1;y_1)$, $B(x_2;y_2)$, то $\\vec{AB}=(x_2-x_1;\\ y_2-y_1)$, длина $|\\vec{AB}|=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$. Действия выполняются покоординатно: $\\vec a+\\vec b=(a_1+b_1;\\ a_2+b_2)$, $k\\vec a=(ka_1;\\ ka_2)$. Скалярное произведение: $\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos\\varphi=a_1b_1+a_2b_2$. Векторы перпендикулярны $\\iff \\vec a\\cdot\\vec b=0$. Угол: $\\cos\\varphi=\\frac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}$. Длина суммы: $|\\vec a+\\vec b|^2=|\\vec a|^2+|\\vec b|^2+2|\\vec a||\\vec b|\\cos\\varphi$. Пример: $|\\vec a|=3$, $|\\vec b|=5$, $\\varphi=120^\\circ$, тогда $|\\vec a+\\vec b|^2=9+25-15=19$, $|\\vec a+\\vec b|=\\sqrt{19}$. Типичные ошибки: вычитать координаты в обратном порядке (нужно «конец минус начало»); писать $|\\vec a+\\vec b|=|\\vec a|+|\\vec b|$ (верно только для сонаправленных векторов). Векторы применяются в физике (силы, скорости), координатной геометрии и на экзамене.',
    'A vector is a directed segment. For $A(x_1,y_1)$ and $B(x_2,y_2)$: $\\vec{AB}=(x_2-x_1,\\ y_2-y_1)$ and $|\\vec{AB}|=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$. Operations work coordinate-wise: $\\vec a+\\vec b=(a_1+b_1,\\ a_2+b_2)$, $k\\vec a=(ka_1,\\ ka_2)$. Dot product: $\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos\\varphi=a_1b_1+a_2b_2$. Vectors are perpendicular $\\iff \\vec a\\cdot\\vec b=0$. Angle: $\\cos\\varphi=\\frac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}$. Length of a sum: $|\\vec a+\\vec b|^2=|\\vec a|^2+|\\vec b|^2+2|\\vec a||\\vec b|\\cos\\varphi$. Example: $|\\vec a|=3$, $|\\vec b|=5$, $\\varphi=120^\\circ$ give $|\\vec a+\\vec b|^2=9+25-15=19$, so $|\\vec a+\\vec b|=\\sqrt{19}$. Typical mistakes: subtracting coordinates in the wrong order (it is end minus start) and writing $|\\vec a+\\vec b|=|\\vec a|+|\\vec b|$ (true only for vectors in the same direction). Vectors are used in physics (forces, velocities), coordinate geometry and on the exam.',
  ),
  templates: {
    easy: (r) => {
      if (r.int(0, 1) === 0) {
        const [p, q] = r.pick([
          [3, 4],
          [6, 8],
          [5, 12],
          [8, 15],
          [9, 12],
          [12, 16],
          [7, 24],
        ]) as [number, number];
        const swap = r.int(0, 1) === 1;
        const dx = (swap ? q : p) * r.pick([1, -1]);
        const dy = (swap ? p : q) * r.pick([1, -1]);
        const x1 = r.int(-6, 6);
        const y1 = r.int(-6, 6);
        const x2 = x1 + dx;
        const y2 = y1 + dy;
        const v = Math.hypot(p, q);
        return num(
          T(
            `$A(${x1}; ${y1})$ va $B(${x2}; ${y2})$ berilgan. $\\vec{AB}$ vektor uzunligini toping.`,
            `Даны $A(${x1}; ${y1})$ и $B(${x2}; ${y2})$. Найдите длину вектора $\\vec{AB}$.`,
            `Given $A(${x1}, ${y1})$ and $B(${x2}, ${y2})$, find the length of $\\vec{AB}$.`,
          ),
          v,
          [
            S(`$\\vec{AB} = (${x2} - ${par(x1)};\\ ${y2} - ${par(y1)}) = (${dx};\\ ${dy})$`),
            S(
              `$|\\vec{AB}| = \\sqrt{${par(dx)}^2 + ${par(dy)}^2} = \\sqrt{${dx * dx + dy * dy}} = ${v}$`,
            ),
          ],
          [
            T(
              'Vektor koordinatalari: oxiri minus boshi.',
              'Координаты вектора: конец минус начало.',
              'Vector coordinates: end minus start.',
            ),
            S('$|\\vec{a}| = \\sqrt{a_1^2 + a_2^2}$'),
            S(`$\\sqrt{${dx * dx} + ${dy * dy}}$`),
          ],
          `sqrt((${x2} -${pN(x1)})**2 + (${y2} -${pN(y1)})**2)`,
        );
      }
      const a1 = r.int(-5, 6);
      const a2 = r.int(-5, 6);
      const b1 = r.int(-5, 6);
      const b2 = r.int(-5, 6);
      const k = r.nz(-3, 4);
      const l = r.nz(-3, 4);
      const first = r.int(0, 1) === 0;
      const v = first ? k * a1 + l * b1 : k * a2 + l * b2;
      const comb2 = `${k === 1 ? '' : k === -1 ? '-' : k}\\vec{a} ${l < 0 ? '-' : '+'} ${Math.abs(l) === 1 ? '' : Math.abs(l)}\\vec{b}`;
      return num(
        T(
          `$\\vec{a} = (${a1}; ${a2})$, $\\vec{b} = (${b1}; ${b2})$. $\\vec{c} = ${comb2}$ vektorning ${first ? 'abssissasini (birinchi koordinatasini)' : 'ordinatasini (ikkinchi koordinatasini)'} toping.`,
          `$\\vec{a} = (${a1}; ${a2})$, $\\vec{b} = (${b1}; ${b2})$. Найдите ${first ? 'абсциссу (первую координату)' : 'ординату (вторую координату)'} вектора $\\vec{c} = ${comb2}$.`,
          `$\\vec{a} = (${a1}, ${a2})$ and $\\vec{b} = (${b1}, ${b2})$. Find the ${first ? 'first ($x$-)' : 'second ($y$-)'} coordinate of $\\vec{c} = ${comb2}$.`,
        ),
        v,
        [
          T(
            "Amallar koordinatalar bo'yicha bajariladi.",
            'Действия выполняются покоординатно.',
            'Operations are done coordinate-wise.',
          ),
          S(
            `$c_${first ? 1 : 2} = ${k}\\cdot ${par(first ? a1 : a2)} + ${par(l)}\\cdot ${par(first ? b1 : b2)} = ${v}$`,
          ),
        ],
        [
          T(
            `Faqat ${first ? 'birinchi' : 'ikkinchi'} koordinatalar kerak.`,
            `Нужны только ${first ? 'первые' : 'вторые'} координаты.`,
            `Only the ${first ? 'first' : 'second'} coordinates matter.`,
          ),
          S('$k\\vec{a} + l\\vec{b} = (ka_1 + lb_1;\\ ka_2 + lb_2)$'),
          S(`$${k}\\cdot ${par(first ? a1 : a2)} + ${par(l)}\\cdot ${par(first ? b1 : b2)}$`),
        ],
        `${k}*${pN(first ? a1 : a2)} ${sN(l)}*${pN(first ? b1 : b2)}`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const a1 = r.nz(-7, 7);
        const a2 = r.nz(-7, 7);
        const b1 = r.nz(-7, 7);
        const b2 = r.nz(-7, 7);
        const v = a1 * b1 + a2 * b2;
        return num(
          T(
            `$\\vec{a} = (${a1}; ${a2})$ va $\\vec{b} = (${b1}; ${b2})$ vektorlarning skalyar ko'paytmasini toping.`,
            `Найдите скалярное произведение векторов $\\vec{a} = (${a1}; ${a2})$ и $\\vec{b} = (${b1}; ${b2})$.`,
            `Find the dot product of $\\vec{a} = (${a1}, ${a2})$ and $\\vec{b} = (${b1}, ${b2})$.`,
          ),
          v,
          [
            S('$\\vec{a}\\cdot\\vec{b} = a_1b_1 + a_2b_2$'),
            S(
              `$${a1}\\cdot ${par(b1)} + ${par(a2)}\\cdot ${par(b2)} = ${a1 * b1} + ${par(a2 * b2)} = ${v}$`,
            ),
          ],
          [
            T(
              "Skalyar ko'paytmaning koordinatali formulasini eslang.",
              'Вспомните формулу скалярного произведения в координатах.',
              'Recall the coordinate formula for the dot product.',
            ),
            T(
              "Mos koordinatalarni ko'paytirib, qo'shing.",
              'Перемножьте соответствующие координаты и сложите.',
              'Multiply matching coordinates and add.',
            ),
            S(`$${a1 * b1} + ${par(a2 * b2)}$`),
          ],
          `${a1}*${pN(b1)} ${sN(a2)}*${pN(b2)}`,
        );
      }
      const a2 = r.nz(-6, 6);
      const b1 = r.nz(-6, 6);
      const b2 = r.nz(-6, 6);
      const v = (-a2 * b2) / b1;
      return num(
        T(
          `$\\vec{a} = (m; ${a2})$ va $\\vec{b} = (${b1}; ${b2})$ vektorlar perpendikulyar bo'ladigan $m$ ni toping.`,
          `При каком $m$ векторы $\\vec{a} = (m; ${a2})$ и $\\vec{b} = (${b1}; ${b2})$ перпендикулярны?`,
          `For what $m$ are $\\vec{a} = (m, ${a2})$ and $\\vec{b} = (${b1}, ${b2})$ perpendicular?`,
        ),
        v,
        [
          T(
            'Perpendikulyarlik sharti: $\\vec{a}\\cdot\\vec{b} = 0$.',
            'Условие перпендикулярности: $\\vec{a}\\cdot\\vec{b} = 0$.',
            'Perpendicular means $\\vec{a}\\cdot\\vec{b} = 0$.',
          ),
          S(
            `$${cv(b1, 'm')} + ${par(a2)}\\cdot ${par(b2)} = 0 \\Rightarrow ${cv(b1, 'm')} = ${-a2 * b2} \\Rightarrow m = ${frac(-a2 * b2, b1)}$`,
          ),
        ],
        [
          T(
            "Perpendikulyar vektorlarning skalyar ko'paytmasi nimaga teng?",
            'Чему равно скалярное произведение перпендикулярных векторов?',
            'What is the dot product of perpendicular vectors?',
          ),
          S(`$m\\cdot ${par(b1)} + ${par(a2)}\\cdot ${par(b2)} = 0$`),
          T(
            "Hosil bo'lgan chiziqli tenglamani yeching.",
            'Решите полученное линейное уравнение.',
            'Solve the resulting linear equation.',
          ),
        ],
        `solve(y*${pN(b1)} ${sN(a2)}*${pN(b2)}, y)[0]`,
        fracPlain(-a2 * b2, b1),
      );
    },
    hard: (r) => {
      const a = r.int(2, 9);
      let b = r.int(2, 9);
      if (b === a) b++;
      const phi = r.pick([60, 120]);
      const plus = r.int(0, 1) === 0;
      const cs = phi === 60 ? 1 : -1; // 2ab·cos φ = ±ab
      const sg = plus ? 1 : -1;
      const N = a * a + b * b + sg * cs * a * b;
      const vec = plus ? '\\vec{a} + \\vec{b}' : '\\vec{a} - \\vec{b}';
      const dis = [
        rad(1, a * a + b * b),
        rad(1, a * a + b * b - sg * cs * a * b),
        String(plus ? a + b : Math.abs(a - b)),
        rad(1, a * a + b * b + 2 * sg * cs * a * b),
        rad(1, N + 1),
        `${N}`,
      ];
      return mc(
        T(
          `$|\\vec{a}| = ${a}$, $|\\vec{b}| = ${b}$, vektorlar orasidagi burchak $${phi}^\\circ$. $|${vec}|$ ni toping.`,
          `$|\\vec{a}| = ${a}$, $|\\vec{b}| = ${b}$, угол между векторами $${phi}^\\circ$. Найдите $|${vec}|$.`,
          `$|\\vec{a}| = ${a}$, $|\\vec{b}| = ${b}$ and the angle between them is $${phi}^\\circ$. Find $|${vec}|$.`,
        ),
        `$${rad(1, N)}$`,
        dis.map((s) => `$${s}$`),
        [
          S(
            `$|${vec}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 ${plus ? '+' : '-'} 2|\\vec{a}||\\vec{b}|\\cos ${phi}^\\circ$`,
          ),
          S(
            `$= ${a * a} + ${b * b} ${plus ? '+' : '-'} 2\\cdot ${a}\\cdot ${b}\\cdot \\left(${cs > 0 ? '' : '-'}\\frac{1}{2}\\right) = ${N}$`,
          ),
          S(`$|${vec}| = \\sqrt{${N}}${rad(1, N) === `\\sqrt{${N}}` ? '' : ` = ${rad(1, N)}`}$`),
        ],
        [
          T(
            "Vektorni o'ziga skalyar ko'paytiring: $|\\vec{v}|^2 = \\vec{v}\\cdot\\vec{v}$.",
            'Умножьте вектор скалярно сам на себя: $|\\vec{v}|^2 = \\vec{v}\\cdot\\vec{v}$.',
            'Dot the vector with itself: $|\\vec{v}|^2 = \\vec{v}\\cdot\\vec{v}$.',
          ),
          S(
            `$\\vec{a}\\cdot\\vec{b} = ${a}\\cdot ${b}\\cdot \\cos ${phi}^\\circ = ${(cs * a * b) / 2}$`,
          ),
          S(`$\\cos ${phi}^\\circ = ${cs > 0 ? '' : '-'}\\frac{1}{2}$`),
        ],
        `sqrt(${a}**2 + ${b}**2 ${plus ? '+' : '-'} 2*${a}*${b}*cos(${phi}*pi/180))`,
        `sqrt(${N})`,
      );
    },
  },
};

// ───────────────────────────── Laws of sines and cosines ─────────────────────────────
const COS_TRI: [number, number, 60 | 120, number][] = [
  [3, 8, 60, 7],
  [5, 8, 60, 7],
  [5, 21, 60, 19],
  [7, 15, 60, 13],
  [8, 15, 60, 13],
  [16, 21, 60, 19],
  [3, 5, 120, 7],
  [7, 8, 120, 13],
  [5, 16, 120, 19],
  [11, 24, 120, 31],
  [6, 10, 120, 14],
];

/** Law of cosines: the third side from two sides and the included angle (60° or 120°). */
function cosLawSide(r: Rng): Draft {
  const [a0, b0, C, c0] = r.pick(COS_TRI);
  const k = r.int(1, 3);
  const [a, b, c] = [a0 * k, b0 * k, c0 * k];
  const cos = C === 60 ? '\\frac{1}{2}' : '\\left(-\\frac{1}{2}\\right)';
  return num(
    T(
      `Uchburchakda $a = ${a}$, $b = ${b}$, ular orasidagi burchak $C = ${C}^\\circ$. $c$ tomonni toping.`,
      `В треугольнике $a = ${a}$, $b = ${b}$, угол между ними $C = ${C}^\\circ$. Найдите сторону $c$.`,
      `In a triangle $a = ${a}$, $b = ${b}$ and the included angle is $C = ${C}^\\circ$. Find side $c$.`,
    ),
    c,
    [
      S(
        `$c^2 = a^2 + b^2 - 2ab\\cos C = ${a * a} + ${b * b} - 2\\cdot ${a}\\cdot ${b}\\cdot ${cos}$`,
      ),
      S(`$c^2 = ${a * a + b * b} ${C === 60 ? '-' : '+'} ${a * b} = ${c * c}$, $c = ${c}$`),
    ],
    [
      T(
        'Kosinuslar teoremasini yozing.',
        'Запишите теорему косинусов.',
        'Write the law of cosines.',
      ),
      S(`$\\cos ${C}^\\circ = ${C === 60 ? '\\frac{1}{2}' : '-\\frac{1}{2}'}$`),
      S(`$2ab\\cos C = ${C === 60 ? '' : '-'}${a * b}$`),
    ],
    `sqrt(${a}**2 + ${b}**2 - 2*${a}*${b}*cos(${C}*pi/180))`,
  );
}

/** Area from two sides and the included angle (30° or 150°): one formula. */
function areaSAS(r: Rng): Draft {
  const a = r.int(3, 16);
  const b = r.int(3, 16);
  const C = r.pick([30, 150]);
  const v = (a * b) / 4;
  return num(
    T(
      `Uchburchakning ikki tomoni $${a}$ va $${b}$, ular orasidagi burchak $${C}^\\circ$. Uchburchak yuzini toping.`,
      `Две стороны треугольника равны $${a}$ и $${b}$, угол между ними $${C}^\\circ$. Найдите площадь треугольника.`,
      `Two sides of a triangle are $${a}$ and $${b}$ with an included angle of $${C}^\\circ$. Find its area.`,
    ),
    v,
    [
      S(
        `$S = \\frac{1}{2}ab\\sin C$, $\\sin ${C}^\\circ = \\frac{1}{2}$${C === 150 ? ' $(\\sin 150^\\circ = \\sin 30^\\circ)$' : ''}`,
      ),
      S(`$S = \\frac{1}{2}\\cdot ${a}\\cdot ${b}\\cdot \\frac{1}{2} = ${fmt(v)}$`),
    ],
    [
      T(
        `Ikki tomon $${a}$, $${b}$ va ular orasidagi $${C}^\\circ$ burchak orqali yuza formulasini eslang.`,
        `Вспомните формулу площади через две стороны $${a}$, $${b}$ и угол $${C}^\\circ$ между ними.`,
        `Recall the area formula with the two sides $${a}$, $${b}$ and the included angle $${C}^\\circ$.`,
      ),
      S(`$S = \\frac{1}{2}ab\\sin C = \\frac{1}{2}\\cdot ${a}\\cdot ${b}\\cdot\\sin ${C}^\\circ$`),
      C === 150
        ? S('$\\sin 150^\\circ = \\sin(180^\\circ - 30^\\circ) = \\frac{1}{2}$')
        : S('$\\sin 30^\\circ = \\frac{1}{2}$'),
    ],
    `Rational(1, 2)*${a}*${b}*sin(${C}*pi/180)`,
    fracPlain(a * b, 4),
  );
}

const sineCosineLaw: SkillDef = {
  id: 'g9-sine-cosine-law',
  title: T(
    'Sinuslar va kosinuslar teoremasi',
    'Теоремы синусов и косинусов',
    'Laws of sines and cosines',
  ),
  theory: T(
    "Kosinuslar teoremasi: uchburchakda $c^2=a^2+b^2-2ab\\cos C$. U ikki tomon va ular orasidagi burchak bo'yicha uchinchi tomonni, uch tomon bo'yicha esa burchakni topishga imkon beradi: $\\cos C=\\frac{a^2+b^2-c^2}{2ab}$. Agar $\\cos C<0$ bo'lsa, $C$ o'tmas burchak. Sinuslar teoremasi: $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}=2R$, $R$ — tashqi chizilgan aylana radiusi. Yuza: $S=\\frac12ab\\sin C$. Muhim qiymatlar: $\\sin30^\\circ=\\frac12$, $\\sin45^\\circ=\\frac{\\sqrt2}{2}$, $\\sin60^\\circ=\\frac{\\sqrt3}{2}$, $\\cos60^\\circ=\\frac12$, $\\cos120^\\circ=-\\frac12$, $\\sin(180^\\circ-\\alpha)=\\sin\\alpha$. Misol: $a=3$, $b=5$, $C=120^\\circ$ bo'lsa, $c^2=9+25-2\\cdot3\\cdot5\\cdot(-\\frac12)=49$, $c=7$. Tipik xatolar: $\\cos120^\\circ$ ning manfiy ishorasini unutish; sinuslar teoremasida tomonni o'zi qarshisidagi emas, boshqa burchak bilan juftlash. Bu teoremalar har qanday uchburchakni «yechish», masofani bilvosita o'lchash (geodeziya, navigatsiya) va Milliy sertifikat geometriya masalalarida qo'llaniladi.",
    'Теорема косинусов: в треугольнике $c^2=a^2+b^2-2ab\\cos C$. Она позволяет по двум сторонам и углу между ними найти третью сторону, а по трём сторонам — угол: $\\cos C=\\frac{a^2+b^2-c^2}{2ab}$. Если $\\cos C<0$, угол $C$ тупой. Теорема синусов: $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}=2R$, где $R$ — радиус описанной окружности. Площадь: $S=\\frac12ab\\sin C$. Важные значения: $\\sin30^\\circ=\\frac12$, $\\sin45^\\circ=\\frac{\\sqrt2}{2}$, $\\sin60^\\circ=\\frac{\\sqrt3}{2}$, $\\cos60^\\circ=\\frac12$, $\\cos120^\\circ=-\\frac12$, $\\sin(180^\\circ-\\alpha)=\\sin\\alpha$. Пример: $a=3$, $b=5$, $C=120^\\circ$, тогда $c^2=9+25-2\\cdot3\\cdot5\\cdot(-\\frac12)=49$, $c=7$. Типичные ошибки: забыть знак минус у $\\cos120^\\circ$; в теореме синусов брать не противолежащий угол. Теоремы применяются для «решения» любых треугольников, косвенного измерения расстояний (геодезия, навигация) и в задачах экзамена.',
    'Law of cosines: in any triangle $c^2=a^2+b^2-2ab\\cos C$. It gives the third side from two sides and the included angle, and an angle from three sides: $\\cos C=\\frac{a^2+b^2-c^2}{2ab}$. If $\\cos C<0$, angle $C$ is obtuse. Law of sines: $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}=2R$, where $R$ is the circumradius. Area: $S=\\frac12ab\\sin C$. Key values: $\\sin30^\\circ=\\frac12$, $\\sin45^\\circ=\\frac{\\sqrt2}{2}$, $\\sin60^\\circ=\\frac{\\sqrt3}{2}$, $\\cos60^\\circ=\\frac12$, $\\cos120^\\circ=-\\frac12$, $\\sin(180^\\circ-\\alpha)=\\sin\\alpha$. Example: $a=3$, $b=5$, $C=120^\\circ$ give $c^2=9+25-2\\cdot3\\cdot5\\cdot(-\\frac12)=49$, so $c=7$. Typical mistakes: dropping the minus sign of $\\cos120^\\circ$, and pairing a side with the wrong angle in the law of sines (it must be the opposite angle). These laws "solve" any triangle, measure distances indirectly (surveying, navigation) and appear in exam geometry problems.',
  ),
  templates: {
    // easy: one area formula; the law of cosines (two steps, a 120° trap) is a hard task.
    easy: (r) => areaSAS(r),
    medium: (r) => {
      const [A, B] = r.pick([
        [30, 45],
        [30, 60],
        [45, 60],
        [60, 45],
        [45, 30],
        [60, 30],
        [30, 120],
      ]) as [number, number];
      const a = 6 * r.int(1, 4);
      const sv: Record<number, [number, number, number]> = {
        30: [1, 1, 2],
        45: [1, 2, 2],
        60: [1, 3, 2],
        120: [1, 3, 2],
        135: [1, 2, 2],
      };
      // sin x = c·√m / d ; b = a · sinB / sinA
      const [, mB, dB] = sv[B]!;
      const [, mA, dA] = sv[A]!;
      // b = a · (√mB / dB) / (√mA / dA) = a·dA/dB · √(mB·mA) / mA
      const coefNum = a * dA;
      const coefDen = dB * mA;
      const [cs, rest] = surd(mB * mA);
      const c0 = (coefNum * cs) / coefDen;
      const correct = rad(c0, rest);
      const pool = [
        rad(a, 2),
        rad(a, 3),
        rad(a / 2, 6),
        rad(a / 3, 6),
        rad(a / 2, 2),
        rad(a / 3, 3),
        String(a),
        String(2 * a),
        rad(a / 2, 3),
      ];
      const sinT = (x: number) =>
        x === 30
          ? '\\frac{1}{2}'
          : x === 45 || x === 135
            ? '\\frac{\\sqrt{2}}{2}'
            : '\\frac{\\sqrt{3}}{2}';
      return mc(
        T(
          `$\\triangle ABC$ da $BC = ${a}$, $\\angle A = ${A}^\\circ$, $\\angle B = ${B}^\\circ$. $AC$ ni toping.`,
          `В $\\triangle ABC$ $BC = ${a}$, $\\angle A = ${A}^\\circ$, $\\angle B = ${B}^\\circ$. Найдите $AC$.`,
          `In $\\triangle ABC$, $BC = ${a}$, $\\angle A = ${A}^\\circ$ and $\\angle B = ${B}^\\circ$. Find $AC$.`,
        ),
        `$${correct}$`,
        pool.map((s) => `$${s}$`),
        [
          T(
            `Sinuslar teoremasi: $\\frac{BC}{\\sin A} = \\frac{AC}{\\sin B}$ ($BC$ — $A$ qarshisida, $AC$ — $B$ qarshisida).`,
            `Теорема синусов: $\\frac{BC}{\\sin A} = \\frac{AC}{\\sin B}$ ($BC$ лежит против $A$, $AC$ — против $B$).`,
            `Law of sines: $\\frac{BC}{\\sin A} = \\frac{AC}{\\sin B}$ ($BC$ is opposite $A$, $AC$ is opposite $B$).`,
          ),
          S(
            `$AC = \\frac{${a}\\cdot \\sin ${B}^\\circ}{\\sin ${A}^\\circ} = \\frac{${a}\\cdot ${sinT(B)}}{${sinT(A)}} = ${correct}$`,
          ),
        ],
        [
          T(
            'Qaysi tomon qaysi burchak qarshisida yotadi?',
            'Какая сторона лежит против какого угла?',
            'Which side is opposite which angle?',
          ),
          S('$\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$'),
          S(`$\\sin ${A}^\\circ = ${sinT(A)}$, $\\sin ${B}^\\circ = ${sinT(B)}$`),
        ],
        `${a}*sin(${B}*pi/180)/sin(${A}*pi/180)`,
        rest === 1 ? String(c0) : `${c0}*sqrt(${rest})`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const a = r.int(3, 12);
        const b = r.int(3, 12);
        const c = r.int(Math.max(a, b) + 1, a + b - 1);
        const numr = a * a + b * b - c * c;
        const den = 2 * a * b;
        if (numr === 0) return sineCosineLaw.templates.hard(r, 'hard');
        return num(
          T(
            `Uchburchak tomonlari $${a}$, $${b}$ va $${c}$. Eng katta burchagining kosinusini toping.`,
            `Стороны треугольника равны $${a}$, $${b}$ и $${c}$. Найдите косинус наибольшего угла.`,
            `A triangle has sides $${a}$, $${b}$ and $${c}$. Find the cosine of its largest angle.`,
          ),
          numr / den,
          [
            T(
              `Eng katta burchak eng katta tomon ($${c}$) qarshisida.`,
              `Наибольший угол лежит против наибольшей стороны ($${c}$).`,
              `The largest angle is opposite the longest side ($${c}$).`,
            ),
            S(
              `$\\cos C = \\frac{${a}^2 + ${b}^2 - ${c}^2}{2\\cdot ${a}\\cdot ${b}} = \\frac{${numr}}{${den}} = ${frac(numr, den)}$`,
            ),
            numr < 0
              ? T(
                  "Kosinus manfiy — burchak o'tmas.",
                  'Косинус отрицателен — угол тупой.',
                  'The cosine is negative, so the angle is obtuse.',
                )
              : T(
                  "Kosinus musbat — uchburchak o'tkir burchakli.",
                  'Косинус положителен — треугольник остроугольный.',
                  'The cosine is positive, so the triangle is acute.',
                ),
          ],
          [
            T('Qaysi burchak eng katta?', 'Какой угол наибольший?', 'Which angle is the largest?'),
            S('$\\cos C = \\frac{a^2 + b^2 - c^2}{2ab}$'),
            S(`$${a * a} + ${b * b} - ${c * c} = ${numr}$`),
          ],
          `Rational(${a}**2 + ${b}**2 - ${c}**2, 2*${a}*${b})`,
          fracPlain(numr, den),
        );
      }
      return cosLawSide(r);
    },
  },
};

// ───────────────────────────── Regular polygons ─────────────────────────────
const NICE_N = [3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36];

const regularPolygons: SkillDef = {
  id: 'g9-regular-polygons',
  title: T("Muntazam ko'pburchaklar", 'Правильные многоугольники', 'Regular polygons'),
  theory: T(
    "Muntazam ko'pburchak — barcha tomonlari va barcha burchaklari teng qavariq ko'pburchak. $n$-burchak ichki burchaklari yig'indisi $180^\\circ(n-2)$, muntazam $n$-burchakning har bir ichki burchagi $\\frac{180^\\circ(n-2)}{n}$, tashqi burchagi $\\frac{360^\\circ}{n}$ (tashqi burchaklar yig'indisi doim $360^\\circ$). Diagonallar soni: $\\frac{n(n-3)}{2}$. Har qanday muntazam ko'pburchakka tashqi va ichki aylana chizish mumkin: $a=2R\\sin\\frac{180^\\circ}{n}$, $r=\\frac{a}{2\\tan\\frac{180^\\circ}{n}}$. Xususiy hollar: teng tomonli uchburchak $a=R\\sqrt3$, $r=\\frac{a\\sqrt3}{6}$, $R=2r$; kvadrat $a=R\\sqrt2$; muntazam oltiburchak $a=R$, yuzi $S=\\frac{3\\sqrt3}{2}a^2$ (oltita teng tomonli uchburchak). Misol: ichki burchagi $150^\\circ$ bo'lsa, tashqi burchak $30^\\circ$, $n=\\frac{360}{30}=12$. Tipik xatolar: ichki va tashqi burchakni adashtirish; diagonallar sonini $n(n-3)$ deb, $2$ ga bo'lmaslik. Muntazam ko'pburchaklar parket, arxitektura naqshlari va Milliy sertifikat geometriya masalalarida uchraydi.",
    'Правильный многоугольник — выпуклый многоугольник, у которого все стороны и все углы равны. Сумма внутренних углов $n$-угольника $180^\\circ(n-2)$, каждый внутренний угол правильного $n$-угольника $\\frac{180^\\circ(n-2)}{n}$, внешний — $\\frac{360^\\circ}{n}$ (сумма внешних углов всегда $360^\\circ$). Число диагоналей: $\\frac{n(n-3)}{2}$. Около любого правильного многоугольника можно описать окружность и вписать в него окружность: $a=2R\\sin\\frac{180^\\circ}{n}$, $r=\\frac{a}{2\\tan\\frac{180^\\circ}{n}}$. Частные случаи: равносторонний треугольник $a=R\\sqrt3$, $r=\\frac{a\\sqrt3}{6}$, $R=2r$; квадрат $a=R\\sqrt2$; правильный шестиугольник $a=R$, площадь $S=\\frac{3\\sqrt3}{2}a^2$ (шесть равносторонних треугольников). Пример: внутренний угол $150^\\circ$, тогда внешний $30^\\circ$, $n=\\frac{360}{30}=12$. Типичные ошибки: путать внутренний и внешний углы; считать число диагоналей равным $n(n-3)$, забыв разделить на $2$. Правильные многоугольники встречаются в паркетах, архитектурных орнаментах и задачах экзамена.',
    'A regular polygon is a convex polygon with all sides and all angles equal. The interior angles of an $n$-gon add up to $180^\\circ(n-2)$; each interior angle of a regular $n$-gon is $\\frac{180^\\circ(n-2)}{n}$ and each exterior angle $\\frac{360^\\circ}{n}$ (exterior angles always total $360^\\circ$). Number of diagonals: $\\frac{n(n-3)}{2}$. Every regular polygon has a circumscribed and an inscribed circle: $a=2R\\sin\\frac{180^\\circ}{n}$, $r=\\frac{a}{2\\tan\\frac{180^\\circ}{n}}$. Special cases: equilateral triangle $a=R\\sqrt3$, $r=\\frac{a\\sqrt3}{6}$, $R=2r$; square $a=R\\sqrt2$; regular hexagon $a=R$ and area $S=\\frac{3\\sqrt3}{2}a^2$ (six equilateral triangles). Example: an interior angle of $150^\\circ$ means an exterior angle of $30^\\circ$, so $n=\\frac{360}{30}=12$. Typical mistakes: mixing up interior and exterior angles, and counting diagonals as $n(n-3)$ without dividing by $2$. Regular polygons appear in tilings, architectural patterns and exam geometry.',
  ),
  templates: {
    easy: (r) => {
      const n = r.pick(NICE_N);
      if (r.int(0, 1) === 0) {
        const v = (180 * (n - 2)) / n;
        return num(
          T(
            `Muntazam ${n}-burchakning ichki burchagini toping (gradusda).`,
            `Найдите внутренний угол правильного ${n}-угольника (в градусах).`,
            `Find the interior angle of a regular ${n}-gon in degrees.`,
          ),
          v,
          [
            S(`$180^\\circ(n - 2) = 180^\\circ\\cdot ${n - 2} = ${180 * (n - 2)}^\\circ$`),
            T(
              `Barcha burchaklar teng: $${180 * (n - 2)}^\\circ : ${n} = ${v}^\\circ$.`,
              `Все углы равны: $${180 * (n - 2)}^\\circ : ${n} = ${v}^\\circ$.`,
              `All angles are equal: $${180 * (n - 2)}^\\circ / ${n} = ${v}^\\circ$.`,
            ),
          ],
          [
            T(
              "Ko'pburchak ichki burchaklari yig'indisini eslang.",
              'Вспомните сумму внутренних углов многоугольника.',
              'Recall the interior angle sum of a polygon.',
            ),
            S('$180^\\circ(n - 2)$'),
            T(
              `Yig'indini $${n}$ ga bo'ling.`,
              `Разделите сумму на $${n}$.`,
              `Divide the sum by $${n}$.`,
            ),
          ],
          `180*(${n} - 2)/${n}`,
        );
      }
      const ext = 360 / n;
      return num(
        T(
          `Muntazam ko'pburchakning tashqi burchagi $${ext}^\\circ$. Uning nechta tomoni bor?`,
          `Внешний угол правильного многоугольника равен $${ext}^\\circ$. Сколько у него сторон?`,
          `Each exterior angle of a regular polygon is $${ext}^\\circ$. How many sides does it have?`,
        ),
        n,
        [
          T(
            "Tashqi burchaklar yig'indisi har doim $360^\\circ$.",
            'Сумма внешних углов всегда $360^\\circ$.',
            'The exterior angles always add up to $360^\\circ$.',
          ),
          S(`$n = \\frac{360^\\circ}{${ext}^\\circ} = ${n}$`),
        ],
        [
          T(
            "Tashqi burchaklar yig'indisi nechaga teng?",
            'Чему равна сумма внешних углов?',
            'What is the sum of the exterior angles?',
          ),
          T(
            'Barcha tashqi burchaklar teng.',
            'Все внешние углы равны.',
            'All exterior angles are equal.',
          ),
          S(`$360 : ${ext}$`),
        ],
        `360/${ext}`,
      );
    },
    medium: (r) => {
      const n = r.pick(NICE_N.filter((t) => t > 4));
      if (r.int(0, 1) === 0) {
        const intA = (180 * (n - 2)) / n;
        return num(
          T(
            `Muntazam ko'pburchakning ichki burchagi $${intA}^\\circ$. Uning nechta diagonali bor?`,
            `Внутренний угол правильного многоугольника равен $${intA}^\\circ$. Сколько у него диагоналей?`,
            `Each interior angle of a regular polygon is $${intA}^\\circ$. How many diagonals does it have?`,
          ),
          (n * (n - 3)) / 2,
          [
            S(
              `$\\text{ext} = 180^\\circ - ${intA}^\\circ = ${180 - intA}^\\circ$, $n = \\frac{360^\\circ}{${180 - intA}^\\circ} = ${n}$`,
            ),
            S(`$\\frac{n(n - 3)}{2} = \\frac{${n}\\cdot ${n - 3}}{2} = ${(n * (n - 3)) / 2}$`),
          ],
          [
            T(
              `Avval tashqi burchakni toping: $180^\\circ - ${intA}^\\circ$.`,
              `Сначала найдите внешний угол: $180^\\circ - ${intA}^\\circ$.`,
              `First find the exterior angle: $180^\\circ - ${intA}^\\circ$.`,
            ),
            T(
              `Tomonlar soni $n = 360^\\circ : ${180 - intA}^\\circ$.`,
              `Число сторон $n = 360^\\circ : ${180 - intA}^\\circ$.`,
              `Number of sides $n = 360^\\circ / ${180 - intA}^\\circ$.`,
            ),
            T(
              `$n = ${n}$; diagonallar soni $\\frac{n(n-3)}{2}$.`,
              `$n = ${n}$; число диагоналей $\\frac{n(n-3)}{2}$.`,
              `$n = ${n}$; the number of diagonals is $\\frac{n(n-3)}{2}$.`,
            ),
          ],
          `(lambda k: k*(k - 3)/2)(360/(180 - Rational(${180 * (n - 2)}, ${n})))`,
        );
      }
      const v = 180 * (n - 2);
      return num(
        T(
          `Muntazam ko'pburchakning tashqi burchagi $${360 / n}^\\circ$. Uning ichki burchaklari yig'indisini toping.`,
          `Внешний угол правильного многоугольника равен $${360 / n}^\\circ$. Найдите сумму его внутренних углов.`,
          `Each exterior angle of a regular polygon is $${360 / n}^\\circ$. Find the sum of its interior angles.`,
        ),
        v,
        [
          S(`$n = \\frac{360^\\circ}{${360 / n}^\\circ} = ${n}$`),
          S(`$180^\\circ(n - 2) = 180^\\circ\\cdot ${n - 2} = ${v}^\\circ$`),
        ],
        [
          T('Tomonlar sonini toping.', 'Найдите число сторон.', 'Find the number of sides.'),
          S(`$n = 360 : ${360 / n}$`),
          S('$180^\\circ(n - 2)$'),
        ],
        `180*(360/${360 / n} - 2)`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 3);
      const k = r.int(1, 8);
      const cases = [
        {
          c: (3 * (2 * k) * (2 * k)) / 2,
          m: 3,
          stem: T(
            `Muntazam oltiburchakning tomoni $${2 * k}$. Uning yuzini toping.`,
            `Сторона правильного шестиугольника равна $${2 * k}$. Найдите его площадь.`,
            `A regular hexagon has side $${2 * k}$. Find its area.`,
          ),
          steps: [
            T(
              "Oltiburchak markazdan oltita teng tomonli uchburchakka bo'linadi.",
              'Шестиугольник делится из центра на шесть равносторонних треугольников.',
              'The hexagon splits into six equilateral triangles from its centre.',
            ),
            S(
              `$S = 6\\cdot \\frac{${2 * k}^2\\sqrt{3}}{4} = \\frac{3\\sqrt{3}}{2}\\cdot ${4 * k * k} = ${rad(6 * k * k, 3)}$`,
            ),
          ],
          hints: [
            T(
              `Markazni uchlar bilan tutashtiring: tomoni $${2 * k}$ bo'lgan oltita teng tomonli uchburchak hosil bo'ladi.`,
              `Соедините центр с вершинами: получится шесть равносторонних треугольников со стороной $${2 * k}$.`,
              `Join the centre to the vertices: you get six equilateral triangles with side $${2 * k}$.`,
            ),
            S(`$S_{\\triangle} = \\frac{a^2\\sqrt{3}}{4}$, $a = ${2 * k}$`),
            S(`$S = 6\\cdot\\frac{${2 * k}^2\\sqrt{3}}{4}$`),
          ],
          ver: `6*${2 * k}**2*sqrt(3)/4`,
        },
        {
          c: k,
          m: 3,
          stem: T(
            `Radiusi $${k}$ bo'lgan aylanaga muntazam uchburchak ichki chizilgan. Uning tomonini toping.`,
            `В окружность радиуса $${k}$ вписан правильный треугольник. Найдите его сторону.`,
            `An equilateral triangle is inscribed in a circle of radius $${k}$. Find its side.`,
          ),
          steps: [
            S('$a = 2R\\sin\\frac{180^\\circ}{3} = 2R\\sin 60^\\circ = R\\sqrt{3}$'),
            S(`$a = ${rad(k, 3)}$`),
          ],
          hints: [
            S(`$a = 2R\\sin\\frac{180^\\circ}{n}$, $R = ${k}$, $n = 3$`),
            S(`$a = 2\\cdot ${k}\\cdot\\sin 60^\\circ$, $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$`),
            S(`$a = R\\sqrt{3}$, $R = ${k}$`),
          ],
          ver: `2*${k}*sin(pi/3)`,
        },
        {
          c: k,
          m: 3,
          stem: T(
            `Muntazam uchburchakning tomoni $${6 * k}$. Unga ichki chizilgan aylana radiusini toping.`,
            `Сторона правильного треугольника равна $${6 * k}$. Найдите радиус вписанной окружности.`,
            `An equilateral triangle has side $${6 * k}$. Find the radius of its inscribed circle.`,
          ),
          steps: [
            T(
              `Balandlik $h = \\frac{${cv(6 * k, '\\sqrt')}{3}}{2} = ${rad(3 * k, 3)}$; markaz uni $2:1$ nisbatda bo'ladi.`,
              `Высота $h = \\frac{${cv(6 * k, '\\sqrt')}{3}}{2} = ${rad(3 * k, 3)}$; центр делит её в отношении $2:1$.`,
              `The height is $h = \\frac{${cv(6 * k, '\\sqrt')}{3}}{2} = ${rad(3 * k, 3)}$; the centre divides it in ratio $2:1$.`,
            ),
            S(`$r = \\frac{h}{3} = \\frac{a\\sqrt{3}}{6} = ${rad(k, 3)}$`),
          ],
          hints: [
            T(
              `Tomoni $${6 * k}$ bo'lgan muntazam uchburchakda ichki aylana markazi — medianalar kesishish nuqtasi.`,
              `В правильном треугольнике со стороной $${6 * k}$ центр вписанной окружности — точка пересечения медиан.`,
              `In the equilateral triangle with side $${6 * k}$ the incentre is where the medians meet.`,
            ),
            T(
              `$r$ — balandlikning uchdan biri; balandlik $h = \\frac{${6 * k}\\cdot\\sqrt{3}}{2}$.`,
              `$r$ — треть высоты; высота $h = \\frac{${6 * k}\\cdot\\sqrt{3}}{2}$.`,
              `$r$ is one third of the height; the height is $h = \\frac{${6 * k}\\cdot\\sqrt{3}}{2}$.`,
            ),
            S(`$r = \\frac{a\\sqrt{3}}{6} = \\frac{${6 * k}\\sqrt{3}}{6}$`),
          ],
          ver: `${6 * k}/(2*tan(pi/3))`,
        },
        {
          c: k,
          m: 2,
          stem: T(
            `Radiusi $${k}$ bo'lgan aylanaga kvadrat ichki chizilgan. Kvadrat tomonini toping.`,
            `В окружность радиуса $${k}$ вписан квадрат. Найдите сторону квадрата.`,
            `A square is inscribed in a circle of radius $${k}$. Find the side of the square.`,
          ),
          steps: [
            T(
              `Kvadrat diagonali aylana diametriga teng: $d = ${2 * k}$.`,
              `Диагональ квадрата равна диаметру: $d = ${2 * k}$.`,
              `The diagonal of the square is the diameter: $d = ${2 * k}$.`,
            ),
            S(`$a = \\frac{d}{\\sqrt{2}} = \\frac{${2 * k}}{\\sqrt{2}} = ${rad(k, 2)}$`),
          ],
          hints: [
            T(
              'Kvadrat diagonali aylanaga nisbatan qanday?',
              'Чем является диагональ квадрата для окружности?',
              'What is the diagonal of the square for the circle?',
            ),
            T(
              `Diagonal — diametr: $d = 2\\cdot ${k}$; kvadratda $d = a\\sqrt{2}$.`,
              `Диагональ — это диаметр: $d = 2\\cdot ${k}$; у квадрата $d = a\\sqrt{2}$.`,
              `The diagonal is the diameter: $d = 2\\cdot ${k}$; for a square $d = a\\sqrt{2}$.`,
            ),
            S(`$a = \\frac{${2 * k}}{\\sqrt{2}}$`),
          ],
          ver: `2*${k}*sin(pi/4)`,
        },
      ];
      const cs = cases[kind]!;
      const other = cs.m === 2 ? 3 : 2;
      const correct = rad(cs.c, cs.m);
      return mc(
        cs.stem,
        `$${correct}$`,
        [
          rad(cs.c, other),
          rad(2 * cs.c, cs.m),
          String(cs.c),
          rad(cs.c, 6),
          String(cs.c * cs.m),
          rad(cs.c + 1, cs.m),
        ].map((s) => `$${s}$`),
        cs.steps,
        cs.hints as [ReturnType<typeof T>, ReturnType<typeof T>, ReturnType<typeof T>],
        cs.ver,
        `${cs.c}*sqrt(${cs.m})`,
      );
    },
  },
};

export const grade9Skills: SkillDef[] = [
  quadIneq,
  nonlinearSystems,
  arithProg,
  geomProg,
  combinatorics,
  vectors,
  sineCosineLaw,
  regularPolygons,
];
