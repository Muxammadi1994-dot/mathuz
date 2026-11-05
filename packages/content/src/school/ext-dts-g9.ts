/**
 * DTS / Milliy sertifikat additions, grade 9: polynomial division, Bézout's theorem, rational roots and
 * higher-degree equations; equations with a parameter (linear, quadratic, Vieta conditions, systems).
 */
import type { SkillDef } from '../gen/types';
import { cv, frac, fracPlain, poly, pN, sN } from '../gen/text';
import { mc, num, T } from './kit';

/* ---------- small local helpers ---------- */
const S = (s: string) => T(s, s, s);
const lin = (a: number, b: number, v = 'x') => poly([a, v], [b, '']);
const xp = (n: number) => (n === 0 ? '' : n === 1 ? 'x' : `x^${n}`);
/** coefficients [a_n, …, a_0] of lead·∏(x - r) */
function fromRoots(roots: number[], lead = 1): number[] {
  let c = [lead];
  for (const r of roots) {
    const next = new Array<number>(c.length + 1).fill(0);
    c.forEach((v, i) => {
      next[i]! += v;
      next[i + 1]! -= v * r;
    });
    c = next;
  }
  return c;
}
/** LaTeX of a polynomial from [a_n, …, a_0] */
const pTex = (c: number[]) => poly(...c.map((v, i): [number, string] => [v, xp(c.length - 1 - i)]));
/** SymPy text of a polynomial from [a_n, …, a_0] */
const pPy = (c: number[]) =>
  c
    .map((v, i) => {
      const n = c.length - 1 - i;
      return n === 0 ? `(${v})` : `(${v})*x**${n}`;
    })
    .join('+');
/** P(a) written out as a substitution: 2\cdot (-1)^3 - 3\cdot (-1)^2 + 4 */
function substTex(c: number[], a: number): string {
  let out = '';
  c.forEach((v, i) => {
    if (v === 0) return;
    const n = c.length - 1 - i;
    const base = n === 0 ? '' : n === 1 ? pN(a) : `${pN(a)}^${n}`;
    const abs = Math.abs(v);
    const body = n === 0 ? String(abs) : abs === 1 ? base : `${abs}\\cdot ${base}`;
    out += out === '' ? (v < 0 ? `-${body}` : body) : v < 0 ? ` - ${body}` : ` + ${body}`;
  });
  return out || '0';
}
const evalP = (c: number[], a: number) => c.reduce((s, v) => s * a + v, 0);
/** Horner row for dividing by (x - a): [b_{n-1}, …, b_0, remainder] */
const horner = (c: number[], a: number) => {
  const out: number[] = [];
  let acc = 0;
  for (const v of c) {
    acc = acc * a + v;
    out.push(acc);
  }
  return out;
};
/** (x - a) factor, or x */
const fx = (a: number) => (a === 0 ? 'x' : `(${lin(1, -a)})`);
const distinct = (a: number[]) => new Set(a).size === a.length;
/** (m + a)(m + b) without "(m)" artifacts */
const pm2 = (a: number, b: number) => {
  const f = (v: number) => (v === 0 ? 'm' : `(m${sN(v)})`);
  return a === 0 && b === 0 ? 'm^2' : a === 0 ? `m${f(b)}` : `${f(a)}${f(b)}`;
};
/** "a·m +" prefix of a·m + n (empty when a = 0) */
const mn = (a: number) => (a === 0 ? '' : a === 1 ? 'm+' : a === -1 ? '-m+' : `${a}m+`);

/* =====================================================================
 * Polynomial division, Bézout's theorem, rational roots, higher-degree equations
 * ===================================================================== */
const polynomials: SkillDef = {
  id: 'g9-polynomials',
  title: T(
    "Ko'phadlarni bo'lish, Bezu teoremasi, yuqori darajali tenglamalar",
    'Деление многочленов, теорема Безу, уравнения высших степеней',
    "Polynomial division, Bézout's theorem and higher-degree equations",
  ),
  theory: T(
    `Ko'phadni ko'phadga qoldiqli bo'lish: ixtiyoriy $P(x)$ va $D(x)\\ne0$ uchun yagona $Q(x)$ (bo'linma) va $R(x)$ (qoldiq) mavjudki, $P(x)=D(x)\\cdot Q(x)+R(x)$ va $R$ ning darajasi $D$ ning darajasidan kichik. Bo'lish «burchak» usulida sonlarni bo'lishga o'xshab bajariladi, $x-a$ ga bo'lishda esa Gorner sxemasi qulay: bosh koeffitsiyent tushiriladi, so'ng har bir qadamda oldingi natija $a$ ga ko'paytirilib, navbatdagi koeffitsiyentga qo'shiladi; oxirgi son — qoldiq. Masalan, $x^3-4x^2+x+6$ ni $x-2$ ga bo'lamiz: $1,\\ 1\\cdot2-4=-2,\\ -2\\cdot2+1=-3,\\ -3\\cdot2+6=0$, ya'ni $x^3-4x^2+x+6=(x-2)(x^2-2x-3)$, qoldiq $0$. Bezu teoremasi: $P(x)$ ni $x-a$ ga bo'lishdagi qoldiq $P(a)$ ga teng. Natija: $a$ son $P(x)$ ning ildizi $\\iff$ $P(x)$ ko'phad $x-a$ ga qoldiqsiz bo'linadi. $(x-a)(x-b)$ ga bo'lishda qoldiq chiziqli: $R(x)=mx+n$, uni $P(a)=ma+n$, $P(b)=mb+n$ sistemadan topamiz. Ratsional ildizlar haqidagi teorema: butun koeffitsiyentli $a_nx^n+\\dots+a_0$ ko'phadning qisqarmas $\\frac pq$ ildizida $p$ son $a_0$ ning, $q$ son $a_n$ ning bo'luvchisi. Xususan, bosh koeffitsiyent $1$ bo'lsa, butun ildizlar ozod hadning bo'luvchilari orasida. Yuqori darajali tenglamani yechish rejasi: 1) ildizni bo'luvchilar orasidan tanlab toping; 2) $x-a$ ga bo'lib, darajani pasaytiring; 3) qolgan kvadrat tenglamani yeching. Masalan, $x^3-4x^2+x+6=0$ da $x=2$ ildiz, $x^2-2x-3=0$ dan $x=3$, $x=-1$. Boshqa usullar: guruhlash ($x^3+2x^2-9x-18=(x+2)(x^2-9)$), yangi o'zgaruvchi ($(x^2+x)^2-8(x^2+x)+12=0$ da $t=x^2+x$), juft-juft ko'paytirish ($(x+1)(x+2)(x+3)(x+4)=24$ da $(x^2+5x+4)(x^2+5x+6)=24$). Kubik tenglama $x^3+bx^2+cx+d=0$ uchun Viet: $x_1+x_2+x_3=-b$, $x_1x_2x_3=-d$. Tipik xatolar: Gorner sxemasida tushib qolgan darajaga $0$ yozmaslik; qoldiqni $P(-a)$ deb hisoblash; ratsional ildizda faqat butun bo'luvchilarni tekshirish; tenglamani $x$ ga bo'lib, $x=0$ ildizini yo'qotish.`,
    `Деление многочленов с остатком: для любых $P(x)$ и $D(x)\\ne0$ существуют единственные $Q(x)$ (частное) и $R(x)$ (остаток), такие что $P(x)=D(x)\\cdot Q(x)+R(x)$, а степень $R$ меньше степени $D$. Делят «уголком», как числа, а при делении на $x-a$ удобна схема Горнера: старший коэффициент сносится, затем на каждом шаге предыдущий результат умножается на $a$ и складывается со следующим коэффициентом; последнее число — остаток. Например, делим $x^3-4x^2+x+6$ на $x-2$: $1,\\ 1\\cdot2-4=-2,\\ -2\\cdot2+1=-3,\\ -3\\cdot2+6=0$, т.е. $x^3-4x^2+x+6=(x-2)(x^2-2x-3)$, остаток $0$. Теорема Безу: остаток от деления $P(x)$ на $x-a$ равен $P(a)$. Следствие: $a$ — корень $P(x)$ $\\iff$ $P(x)$ делится на $x-a$ без остатка. При делении на $(x-a)(x-b)$ остаток линейный: $R(x)=mx+n$; его находят из системы $P(a)=ma+n$, $P(b)=mb+n$. Теорема о рациональных корнях: если несократимая дробь $\\frac pq$ — корень многочлена $a_nx^n+\\dots+a_0$ с целыми коэффициентами, то $p$ — делитель $a_0$, а $q$ — делитель $a_n$. В частности, при старшем коэффициенте $1$ целые корни ищут среди делителей свободного члена. План решения уравнения высшей степени: 1) подберите корень среди делителей; 2) разделите на $x-a$ и понизьте степень; 3) решите оставшееся квадратное уравнение. Например, в $x^3-4x^2+x+6=0$ корень $x=2$, а из $x^2-2x-3=0$ получаем $x=3$, $x=-1$. Другие приёмы: группировка ($x^3+2x^2-9x-18=(x+2)(x^2-9)$), замена ($(x^2+x)^2-8(x^2+x)+12=0$, $t=x^2+x$), попарное перемножение ($(x+1)(x+2)(x+3)(x+4)=24$ даёт $(x^2+5x+4)(x^2+5x+6)=24$). Для кубического уравнения $x^3+bx^2+cx+d=0$ по Виету $x_1+x_2+x_3=-b$, $x_1x_2x_3=-d$. Типичные ошибки: не ставить $0$ на место пропущенной степени в схеме Горнера; считать остаток равным $P(-a)$; проверять для рационального корня только целые делители; делить уравнение на $x$ и терять корень $x=0$.`,
    `Division with remainder: for any $P(x)$ and $D(x)\\ne0$ there are unique $Q(x)$ (quotient) and $R(x)$ (remainder) with $P(x)=D(x)\\cdot Q(x)+R(x)$ and $\\deg R<\\deg D$. Long division works like division of numbers; for division by $x-a$ Horner's scheme is handy: bring down the leading coefficient, then at each step multiply the last result by $a$ and add the next coefficient; the last number is the remainder. For example, dividing $x^3-4x^2+x+6$ by $x-2$: $1,\\ 1\\cdot2-4=-2,\\ -2\\cdot2+1=-3,\\ -3\\cdot2+6=0$, so $x^3-4x^2+x+6=(x-2)(x^2-2x-3)$ with remainder $0$. Bézout's theorem: the remainder of $P(x)$ divided by $x-a$ equals $P(a)$. Corollary: $a$ is a root of $P(x)$ $\\iff$ $P(x)$ is divisible by $x-a$. Dividing by $(x-a)(x-b)$ leaves a linear remainder $R(x)=mx+n$, found from $P(a)=ma+n$, $P(b)=mb+n$. Rational root theorem: if a reduced fraction $\\frac pq$ is a root of $a_nx^n+\\dots+a_0$ with integer coefficients, then $p$ divides $a_0$ and $q$ divides $a_n$. In particular, with leading coefficient $1$ the integer roots are among the divisors of the constant term. Plan for a higher-degree equation: 1) find a root among the divisors; 2) divide by $x-a$ to lower the degree; 3) solve the remaining quadratic. For example, $x^3-4x^2+x+6=0$ has the root $x=2$, and $x^2-2x-3=0$ gives $x=3$, $x=-1$. Other tools: grouping ($x^3+2x^2-9x-18=(x+2)(x^2-9)$), substitution ($(x^2+x)^2-8(x^2+x)+12=0$ with $t=x^2+x$), pairing factors ($(x+1)(x+2)(x+3)(x+4)=24$ becomes $(x^2+5x+4)(x^2+5x+6)=24$). For a cubic $x^3+bx^2+cx+d=0$ Vieta gives $x_1+x_2+x_3=-b$, $x_1x_2x_3=-d$. Typical mistakes: skipping a $0$ for a missing power in Horner's scheme; taking the remainder as $P(-a)$; testing only integer divisors for a rational root; dividing an equation by $x$ and losing the root $x=0$.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const c = [r.int(1, 3), r.int(-5, 5), r.int(-6, 6), r.int(-9, 9)];
        const a = r.nz(-3, 3);
        const val = evalP(c, a);
        const P = pTex(c);
        return num(
          T(
            `$P(x)=${P}$ ko'phadni $${lin(1, -a)}$ ga bo'lishdagi qoldiqni toping.`,
            `Найдите остаток от деления многочлена $P(x)=${P}$ на $${lin(1, -a)}$.`,
            `Find the remainder when $P(x)=${P}$ is divided by $${lin(1, -a)}$.`,
          ),
          val,
          [
            T(
              `Bezu teoremasi: qoldiq $P(${a})$ ga teng.`,
              `По теореме Безу остаток равен $P(${a})$.`,
              `By Bézout's theorem the remainder is $P(${a})$.`,
            ),
            S(`$P(${a})=${substTex(c, a)}=${val}$`),
          ],
          [
            T(
              `$${lin(1, -a)}$ ga bo'lishdagi qoldiqni bo'lishni bajarmasdan topish mumkin (Bezu teoremasi).`,
              `Остаток от деления на $${lin(1, -a)}$ можно найти, не выполняя деления (теорема Безу).`,
              `The remainder on division by $${lin(1, -a)}$ can be found without dividing (Bézout's theorem).`,
            ),
            T(
              `$x-a$ ga bo'lishdagi qoldiq $P(a)$; bu yerda $${lin(1, -a)}=x-${pN(a)}$, ya'ni $a=${a}$.`,
              `Остаток от деления на $x-a$ равен $P(a)$; здесь $${lin(1, -a)}=x-${pN(a)}$, т. е. $a=${a}$.`,
              `The remainder on division by $x-a$ is $P(a)$; here $${lin(1, -a)}=x-${pN(a)}$, so $a=${a}$.`,
            ),
            S(`$P(${a})=${substTex(c, a)}$`),
          ],
          `(${pPy(c)}).subs(x,${a})`,
        );
      }
      if (kind === 1) {
        const c = [1, r.int(-5, 5), r.int(-8, 8)];
        const a = r.nz(-3, 3);
        const m = -evalP([...c, 0], a);
        const P = pTex([...c, 0]);
        return num(
          T(
            `$m$ ning qanday qiymatida $${P} + m$ ko'phad $${lin(1, -a)}$ ga qoldiqsiz bo'linadi?`,
            `При каком значении $m$ многочлен $${P} + m$ делится на $${lin(1, -a)}$ без остатка?`,
            `For which $m$ is $${P} + m$ divisible by $${lin(1, -a)}$?`,
          ),
          m,
          [
            T(
              `Qoldiqsiz bo'linish $\\iff$ $x=${a}$ — ildiz (Bezu teoremasi natijasi).`,
              `Делимость без остатка $\\iff$ $x=${a}$ — корень (следствие теоремы Безу).`,
              `Divisibility $\\iff$ $x=${a}$ is a root (corollary of Bézout's theorem).`,
            ),
            S(`$${substTex([...c, 0], a)} + m=0$`),
            S(`$${evalP([...c, 0], a)} + m=0 \\Rightarrow m=${m}$`),
          ],
          [
            T(
              `$${lin(1, -a)}$ ga qoldiqsiz bo'linish — qoldiq nolga teng degani.`,
              `Делимость на $${lin(1, -a)}$ без остатка означает, что остаток равен нулю.`,
              `Divisible by $${lin(1, -a)}$ means the remainder is zero.`,
            ),
            T(
              `Bezu teoremasi: qoldiq — $x=${a}$ dagi qiymat: $${substTex([...c, 0], a)} + m=0$.`,
              `По теореме Безу остаток — значение при $x=${a}$: $${substTex([...c, 0], a)} + m=0$.`,
              `By Bézout the remainder is the value at $x=${a}$: $${substTex([...c, 0], a)} + m=0$.`,
            ),
            S(`$${evalP([...c, 0], a)} + m=0$`),
          ],
          `solve((${pPy([...c, 0])}+m).subs(x,${a}),m)[0]`,
        );
      }
      for (;;) {
        const roots = r.shuffle([-4, -3, -2, -1, 1, 2, 3, 4]).slice(0, 3);
        const c = fromRoots(roots);
        const d = c[3]!;
        const cands = [];
        for (let v = 1; v <= Math.abs(d); v++)
          if (d % v === 0) for (const w of [v, -v]) if (!roots.includes(w)) cands.push(w);
        if (cands.length < 3) continue;
        const good = roots[0]!;
        const dis = r.shuffle(cands).slice(0, 3);
        const opts = [good, ...dis];
        return mc(
          T(
            `Qaysi son $${pTex(c)}=0$ tenglamaning ildizi?`,
            `Какое из чисел является корнем уравнения $${pTex(c)}=0$?`,
            `Which number is a root of $${pTex(c)}=0$?`,
          ),
          `$${good}$`,
          dis.map((v) => `$${v}$`),
          [
            T(
              `Butun ildizlar ozod had $${d}$ ning bo'luvchilari orasida.`,
              `Целые корни — среди делителей свободного члена $${d}$.`,
              `Integer roots are among the divisors of the constant term $${d}$.`,
            ),
            T(
              `Tekshiramiz: $P(${good})=${substTex(c, good)}=0$.`,
              `Проверяем: $P(${good})=${substTex(c, good)}=0$.`,
              `Check: $P(${good})=${substTex(c, good)}=0$.`,
            ),
            T(
              `Qolgan sonlarda $P(x)\\ne0$, masalan $P(${dis[0]})=${evalP(c, dis[0]!)}$.`,
              `Для остальных чисел $P(x)\\ne0$, например $P(${dis[0]})=${evalP(c, dis[0]!)}$.`,
              `For the others $P(x)\\ne0$, e.g. $P(${dis[0]})=${evalP(c, dis[0]!)}$.`,
            ),
          ],
          [
            T(
              `Butun ildizlar ozod had $${d}$ ning bo'luvchilari orasida — variantlarni tenglamaga qo'yib tekshiring.`,
              `Целые корни — среди делителей свободного члена $${d}$; подставьте варианты в уравнение.`,
              `Integer roots divide the constant term $${d}$ — substitute the options into the equation.`,
            ),
            T(
              `Ishoralarni diqqat bilan hisoblang, masalan: $P(${dis[0]})=${substTex(c, dis[0]!)}$.`,
              `Аккуратно со знаками, например: $P(${dis[0]})=${substTex(c, dis[0]!)}$.`,
              `Careful with signs, e.g. $P(${dis[0]})=${substTex(c, dis[0]!)}$.`,
            ),
            T(
              `Ildizda ko'phad qiymati aynan nolga teng; $P(${dis[0]})=${evalP(c, dis[0]!)}\\ne0$.`,
              `В корне значение многочлена равно нулю; $P(${dis[0]})=${evalP(c, dis[0]!)}\\ne0$.`,
              `At a root the polynomial value is exactly zero; $P(${dis[0]})=${evalP(c, dis[0]!)}\\ne0$.`,
            ),
          ],
          `[v for v in [${opts.join(',')}] if (${pPy(c)}).subs(x,v)==0][0]`,
          String(good),
        );
      }
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const c = [1, r.int(-6, 6), r.int(-9, 9), r.int(-12, 12)];
        const a = r.nz(-3, 3);
        const h = horner(c, a);
        const [b2, b1, b0, R] = h as [number, number, number, number];
        const askOne = r.int(0, 1) === 1;
        const ans = askOne ? b2 + b1 + b0 : b0;
        const Q = pTex([b2, b1, b0]);
        return num(
          askOne
            ? T(
                `$${pTex(c)}$ ni $${lin(1, -a)}$ ga bo'lishdagi to'liqsiz bo'linma $Q(x)$ bo'lsin. $Q(1)$ ni toping.`,
                `Пусть $Q(x)$ — неполное частное от деления $${pTex(c)}$ на $${lin(1, -a)}$. Найдите $Q(1)$.`,
                `Let $Q(x)$ be the quotient when $${pTex(c)}$ is divided by $${lin(1, -a)}$. Find $Q(1)$.`,
              )
            : T(
                `$${pTex(c)}$ ni $${lin(1, -a)}$ ga bo'lishdagi to'liqsiz bo'linmaning ozod hadini toping.`,
                `Найдите свободный член неполного частного от деления $${pTex(c)}$ на $${lin(1, -a)}$.`,
                `Find the constant term of the quotient when $${pTex(c)}$ is divided by $${lin(1, -a)}$.`,
              ),
          ans,
          [
            T(
              `Gorner sxemasi ($a=${a}$): koeffitsiyentlar $${c.join(';\\ ')}$.`,
              `Схема Горнера ($a=${a}$): коэффициенты $${c.join(';\\ ')}$.`,
              `Horner's scheme ($a=${a}$): coefficients $${c.join(',\\ ')}$.`,
            ),
            S(
              `$${b2};\\quad ${b2}\\cdot ${pN(a)}${sN(c[1]!)}=${b1};\\quad ${pN(b1)}\\cdot ${pN(a)}${sN(c[2]!)}=${b0};\\quad ${pN(b0)}\\cdot ${pN(a)}${sN(c[3]!)}=${R}$`,
            ),
            T(
              `Bo'linma $Q(x)=${Q}$, qoldiq $${R}$.`,
              `Частное $Q(x)=${Q}$, остаток $${R}$.`,
              `Quotient $Q(x)=${Q}$, remainder $${R}$.`,
            ),
            askOne
              ? S(`$Q(1)=${b2}${sN(b1)}${sN(b0)}=${ans}$`)
              : T(`Ozod had: $${b0}$.`, `Свободный член: $${b0}$.`, `Constant term: $${b0}$.`),
          ],
          [
            T(
              "$x-a$ ga bo'lish uchun Gorner sxemasidan foydalaning.",
              'Для деления на $x-a$ используйте схему Горнера.',
              "Use Horner's scheme to divide by $x-a$.",
            ),
            T(
              'Har qadamda: oldingi natija $\\times a$ + navbatdagi koeffitsiyent.',
              'На каждом шаге: предыдущий результат $\\times a$ + следующий коэффициент.',
              'At each step: previous result $\\times a$ + next coefficient.',
            ),
            T(
              "Oxirgi son — qoldiq, qolganlari — bo'linma koeffitsiyentlari.",
              'Последнее число — остаток, остальные — коэффициенты частного.',
              'The last number is the remainder; the others are the quotient coefficients.',
            ),
          ],
          `factor((${pPy(c)}-(${pPy(c)}).subs(x,${a}))/(x${sN(-a)})).subs(x,${askOne ? 1 : 0})`,
        );
      }
      if (kind === 1) {
        for (;;) {
          const roots = r.shuffle([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]).slice(0, 3);
          const c = fromRoots(roots);
          const sorted = [...roots].sort((u, v) => u - v);
          const ask = r.int(0, 2);
          const ans =
            ask === 0 ? sorted[2]! : ask === 1 ? sorted[0]! : roots.reduce((s, v) => s + v * v, 0);
          const small = sorted.find((v) => Math.abs(v) <= 3) ?? sorted[0]!;
          const rest = horner(c, small).slice(0, 3);
          const others = roots.filter((v) => v !== small);
          const w =
            ask === 0
              ? T('eng katta ildizini', 'наибольший корень', 'the largest root')
              : ask === 1
                ? T('eng kichik ildizini', 'наименьший корень', 'the smallest root')
                : T(
                    "ildizlari kvadratlarining yig'indisini",
                    'сумму квадратов корней',
                    'the sum of the squares of the roots',
                  );
          return num(
            T(
              `$${pTex(c)}=0$ tenglamaning ${w.uz} toping.`,
              `Найдите ${w.ru} уравнения $${pTex(c)}=0$.`,
              `Find ${w.en} of $${pTex(c)}=0$.`,
            ),
            ans,
            [
              T(
                `Ozod had $${c[3]}$ ning bo'luvchilarini sinaymiz: $P(${small})=0$, demak $x=${small}$ — ildiz.`,
                `Пробуем делители свободного члена $${c[3]}$: $P(${small})=0$, значит, $x=${small}$ — корень.`,
                `Try divisors of the constant term $${c[3]}$: $P(${small})=0$, so $x=${small}$ is a root.`,
              ),
              T(
                `$${lin(1, -small)}$ ga bo'lamiz: $${pTex(c)}=${fx(small)}(${pTex(rest)})$.`,
                `Делим на $${lin(1, -small)}$: $${pTex(c)}=${fx(small)}(${pTex(rest)})$.`,
                `Divide by $${lin(1, -small)}$: $${pTex(c)}=${fx(small)}(${pTex(rest)})$.`,
              ),
              T(
                `$${pTex(rest)}=0$ dan $x=${others[0]}$, $x=${others[1]}$. Ildizlar: $${sorted.join(';\\ ')}$.`,
                `Из $${pTex(rest)}=0$: $x=${others[0]}$, $x=${others[1]}$. Корни: $${sorted.join(';\\ ')}$.`,
                `From $${pTex(rest)}=0$: $x=${others[0]}$, $x=${others[1]}$. Roots: $${sorted.join(',\\ ')}$.`,
              ),
              ask === 2
                ? S(`$${roots.map((v) => `${pN(v)}^2`).join('+')}=${ans}$`)
                : T(`Javob: $${ans}$.`, `Ответ: $${ans}$.`, `Answer: $${ans}$.`),
            ],
            [
              T(
                "Bitta ildizni ozod hadning bo'luvchilari orasidan tanlang.",
                'Подберите один корень среди делителей свободного члена.',
                'Guess one root among the divisors of the constant term.',
              ),
              T(
                "Topilgan ildiz bo'yicha Gorner sxemasi bilan darajani pasaytiring.",
                'Понизьте степень схемой Горнера по найденному корню.',
                "Lower the degree with Horner's scheme using that root.",
              ),
              T(
                'Qolgan kvadrat tenglamani yeching.',
                'Решите оставшееся квадратное уравнение.',
                'Solve the remaining quadratic.',
              ),
            ],
            ask === 0
              ? `Max(*solve(${pPy(c)},x))`
              : ask === 1
                ? `Min(*solve(${pPy(c)},x))`
                : `(lambda s: s[0]**2+s[1]**2+s[2]**2)(solve(${pPy(c)},x))`,
          );
        }
      }
      const a = r.int(-4, 3);
      const b = a + r.int(1, 4);
      const m = r.nz(-6, 6);
      const n = r.int(-9, 9);
      const pa = m * a + n;
      const pb = m * b + n;
      const askM = r.int(0, 1) === 1;
      return num(
        T(
          `$P(x)$ ko'phadni $${lin(1, -a)}$ ga bo'lganda qoldiq $${pa}$, $${lin(1, -b)}$ ga bo'lganda qoldiq $${pb}$ chiqadi. $P(x)$ ni $${fx(a)}${fx(b)}$ ga bo'lishdagi qoldiq $mx+n$ bo'lsa, $${askM ? 'm' : 'n'}$ ni toping.`,
          `Остаток от деления $P(x)$ на $${lin(1, -a)}$ равен $${pa}$, а на $${lin(1, -b)}$ — $${pb}$. Остаток от деления $P(x)$ на $${fx(a)}${fx(b)}$ равен $mx+n$. Найдите $${askM ? 'm' : 'n'}$.`,
          `$P(x)$ leaves remainder $${pa}$ when divided by $${lin(1, -a)}$ and $${pb}$ when divided by $${lin(1, -b)}$. The remainder on division by $${fx(a)}${fx(b)}$ is $mx+n$. Find $${askM ? 'm' : 'n'}$.`,
        ),
        askM ? m : n,
        [
          T(
            `$P(x)=${fx(a)}${fx(b)}Q(x)+mx+n$. Bezu bo'yicha $P(${a})=${pa}$, $P(${b})=${pb}$.`,
            `$P(x)=${fx(a)}${fx(b)}Q(x)+mx+n$. По Безу $P(${a})=${pa}$, $P(${b})=${pb}$.`,
            `$P(x)=${fx(a)}${fx(b)}Q(x)+mx+n$. By Bézout $P(${a})=${pa}$, $P(${b})=${pb}$.`,
          ),
          S(`$\\begin{cases} ${mn(a)}n=${pa} \\\\ ${mn(b)}n=${pb} \\end{cases}$`),
          T(
            `Ayiramiz: $${cv(b - a, 'm')}=${pb - pa}$${b - a === 1 ? '' : `, $m=${m}$`}; so'ng $n=${n}$.`,
            `Вычитаем: $${cv(b - a, 'm')}=${pb - pa}$${b - a === 1 ? '' : `, $m=${m}$`}; затем $n=${n}$.`,
            `Subtract: $${cv(b - a, 'm')}=${pb - pa}$${b - a === 1 ? '' : `, $m=${m}$`}; then $n=${n}$.`,
          ),
        ],
        [
          T(
            `$${fx(a)}${fx(b)}$ ga bo'lishda qoldiq ko'pi bilan birinchi darajali: $P(x)=${fx(a)}${fx(b)}Q(x)+mx+n$.`,
            `При делении на $${fx(a)}${fx(b)}$ остаток не выше первой степени: $P(x)=${fx(a)}${fx(b)}Q(x)+mx+n$.`,
            `Dividing by $${fx(a)}${fx(b)}$ leaves a remainder of degree at most one: $P(x)=${fx(a)}${fx(b)}Q(x)+mx+n$.`,
          ),
          T(
            `Bo'luvchining ildizlari $x=${a}$ va $x=${b}$ ni qo'ying — $Q(x)$ qatnashgan had yo'qoladi.`,
            `Подставьте корни делителя $x=${a}$ и $x=${b}$ — слагаемое с $Q(x)$ обнулится.`,
            `Substitute the roots of the divisor, $x=${a}$ and $x=${b}$ — the term with $Q(x)$ vanishes.`,
          ),
          S(`$\\begin{cases} ${mn(a)}n=${pa} \\\\ ${mn(b)}n=${pb} \\end{cases}$`),
        ],
        `solve([m*${pN(a)}+n-${pN(pa)},m*${pN(b)}+n-${pN(pb)}],[m,n])[${askM ? 'm' : 'n'}]`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        for (;;) {
          const p = r.nz(-5, 5);
          const u1 = r.int(-6, 6);
          const u2 = r.int(-6, 6);
          const roots = [u1, -p - u1, u2, -p - u2];
          if (!distinct(roots)) continue;
          const t1 = u1 * u1 + p * u1;
          const t2 = u2 * u2 + p * u2;
          if (t1 === t2) continue;
          const A = t1 + t2;
          const B = t1 * t2;
          const inner = poly([1, 'x^2'], [p, 'x']);
          const eq = poly([1, `(${inner})^2`], [-A, `(${inner})`], [B, '']);
          const askMax = r.int(0, 1) === 1;
          const sorted = [...roots].sort((a, b) => a - b);
          const ans = askMax ? sorted[3]! : sorted[0]!;
          return num(
            T(
              `$${eq}=0$ tenglamaning ${askMax ? 'eng katta' : 'eng kichik'} ildizini toping.`,
              `Найдите ${askMax ? 'наибольший' : 'наименьший'} корень уравнения $${eq}=0$.`,
              `Find the ${askMax ? 'largest' : 'smallest'} root of $${eq}=0$.`,
            ),
            ans,
            [
              T(
                `$t=${inner}$ almashtirish: $${poly([1, 't^2'], [-A, 't'], [B, ''])}=0$, $t_1=${t1}$, $t_2=${t2}$.`,
                `Замена $t=${inner}$: $${poly([1, 't^2'], [-A, 't'], [B, ''])}=0$, $t_1=${t1}$, $t_2=${t2}$.`,
                `Substitute $t=${inner}$: $${poly([1, 't^2'], [-A, 't'], [B, ''])}=0$, $t_1=${t1}$, $t_2=${t2}$.`,
              ),
              S(
                `$${poly([1, 'x^2'], [p, 'x'], [-t1, ''])}=0 \\Rightarrow x=${roots[0]},\\ x=${roots[1]}$`,
              ),
              S(
                `$${poly([1, 'x^2'], [p, 'x'], [-t2, ''])}=0 \\Rightarrow x=${roots[2]},\\ x=${roots[3]}$`,
              ),
              T(
                `${askMax ? 'Eng katta' : 'Eng kichik'} ildiz: $${ans}$.`,
                `${askMax ? 'Наибольший' : 'Наименьший'} корень: $${ans}$.`,
                `The ${askMax ? 'largest' : 'smallest'} root is $${ans}$.`,
              ),
            ],
            [
              T(
                `Tenglamada $${inner}$ ifoda takrorlanmoqda.`,
                `В уравнении повторяется выражение $${inner}$.`,
                `The expression $${inner}$ repeats in the equation.`,
              ),
              T(
                `$t=${inner}$ almashtirish: $${poly([1, 't^2'], [-A, 't'], [B, ''])}=0$.`,
                `Замена $t=${inner}$: $${poly([1, 't^2'], [-A, 't'], [B, ''])}=0$.`,
                `Substitute $t=${inner}$: $${poly([1, 't^2'], [-A, 't'], [B, ''])}=0$.`,
              ),
              T(
                `$t_1=${t1}$, $t_2=${t2}$; har biri uchun $${inner}=t$ ni yeching.`,
                `$t_1=${t1}$, $t_2=${t2}$; для каждого решите $${inner}=t$.`,
                `$t_1=${t1}$, $t_2=${t2}$; for each solve $${inner}=t$.`,
              ),
            ],
            `${askMax ? 'Max' : 'Min'}(*solve((x**2${sN(p)}*x)**2${sN(-A)}*(x**2${sN(p)}*x)${sN(B)},x))`,
          );
        }
      }
      if (kind === 1) {
        for (;;) {
          const s = r.pick([-5, -3, -1, 1, 3, 5]);
          const r1 = r.int(-4, 4);
          const r2 = r.int(-4, 4);
          if (r1 === r2) continue;
          const c = fromRoots([r1, r2], 1);
          // (2x - s)(x^2 + c1 x + c0)
          const full = [2, 2 * c[1]! - s, 2 * c[2]! - s * c[1]!, -s * c[2]!];
          const ans = fracPlain(s, 2);
          return num(
            T(
              `$${pTex(full)}=0$ tenglama bitta butun bo'lmagan ratsional ildizga ega. Shu ildizni toping.`,
              `Уравнение $${pTex(full)}=0$ имеет один нецелый рациональный корень. Найдите его.`,
              `The equation $${pTex(full)}=0$ has exactly one rational root that is not an integer. Find it.`,
            ),
            s / 2,
            [
              T(
                `Ratsional ildiz $\\frac pq$ da $q$ — bosh koeffitsiyent $2$ ning bo'luvchisi, demak butun bo'lmagan ildiz maxraji $2$ ga teng: $\\pm\\frac12,\\ \\pm\\frac32,\\ \\dots$`,
                `У рационального корня $\\frac pq$ знаменатель $q$ делит старший коэффициент $2$, поэтому нецелый корень имеет вид $\\pm\\frac12,\\ \\pm\\frac32,\\ \\dots$`,
                `For a rational root $\\frac pq$, $q$ divides the leading coefficient $2$, so a non-integer root looks like $\\pm\\frac12,\\ \\pm\\frac32,\\ \\dots$`,
              ),
              T(
                `Ko'paytuvchilarga ajratamiz: $${pTex(full)}=(${lin(2, -s)})(${pTex(c)})$.`,
                `Раскладываем: $${pTex(full)}=(${lin(2, -s)})(${pTex(c)})$.`,
                `Factor: $${pTex(full)}=(${lin(2, -s)})(${pTex(c)})$.`,
              ),
              T(
                `$${pTex(c)}=0$ ning ildizlari butun: $${r1}$ va $${r2}$. Butun bo'lmagan ildiz: $${lin(2, -s)}=0$, $x=${frac(s, 2)}$.`,
                `Корни $${pTex(c)}=0$ целые: $${r1}$ и $${r2}$. Нецелый корень: $${lin(2, -s)}=0$, $x=${frac(s, 2)}$.`,
                `The roots of $${pTex(c)}=0$ are integers $${r1}$ and $${r2}$. The non-integer root: $${lin(2, -s)}=0$, $x=${frac(s, 2)}$.`,
              ),
            ],
            [
              T(
                `${full[3] ? '' : 'Avval $x$ ni qavsdan chiqaring. '}Ratsional ildizlar haqidagi teorema: surat ozod had $${full[3] || full[2]}$ ning, maxraj bosh koeffitsiyent $2$ ning bo'luvchisi.`,
                `${full[3] ? '' : 'Сначала вынесите $x$ за скобки. '}Теорема о рациональных корнях: числитель делит свободный член $${full[3] || full[2]}$, знаменатель — старший коэффициент $2$.`,
                `${full[3] ? '' : 'First factor out $x$. '}Rational root theorem: the numerator divides the constant term $${full[3] || full[2]}$, the denominator divides the leading coefficient $2$.`,
              ),
              T(
                `Maxraji $2$ bo'lgan nomzodlarni tekshiring: $\\pm\\frac{p}{2}$, bunda $p$ — $${full[3] || full[2]}$ ning toq bo'luvchisi.`,
                `Проверьте кандидатов со знаменателем $2$: $\\pm\\frac{p}{2}$, где $p$ — нечётный делитель $${full[3] || full[2]}$.`,
                `Test the candidates with denominator $2$: $\\pm\\frac{p}{2}$ with $p$ an odd divisor of $${full[3] || full[2]}$.`,
              ),
              T(
                `Ildiz topilgach, bo'ling: qolgan ko'paytuvchi $${pTex(c)}$, uning ildizlari butun.`,
                `Найдя корень, разделите: остаётся множитель $${pTex(c)}$ с целыми корнями.`,
                `Once you have a root, divide: the remaining factor $${pTex(c)}$ has integer roots.`,
              ),
            ],
            `[v for v in solve(${pPy(full)},x) if not v.is_integer][0]`,
            ans,
          );
        }
      }
      const a = r.int(-3, 3);
      const mm = r.int(1, 4);
      const s = mm * (mm + 3) + 1;
      const K = s * s - 1;
      const fac = (v: number) => (v === 0 ? 'x' : `(${lin(1, v)})`);
      const lhs = [0, 1, 2, 3].map((i) => fac(a + i)).join('');
      const x1 = mm - a;
      const x2 = -mm - 3 - a;
      const ans = x1 * x2;
      const tA = a * (a + 3);
      const tB = (a + 1) * (a + 2);
      const inner = poly([1, 'x^2'], [2 * a + 3, 'x']);
      return num(
        T(
          `$${lhs}=${K}$ tenglama haqiqiy ildizlarining ko'paytmasini toping.`,
          `Найдите произведение действительных корней уравнения $${lhs}=${K}$.`,
          `Find the product of the real roots of $${lhs}=${K}$.`,
        ),
        ans,
        [
          T(
            `Chetki va o'rta ko'paytuvchilarni juftlaymiz: $(${poly([1, 'x^2'], [2 * a + 3, 'x'], [tA, ''])})(${poly([1, 'x^2'], [2 * a + 3, 'x'], [tB, ''])})=${K}$.`,
            `Перемножим крайние и средние множители: $(${poly([1, 'x^2'], [2 * a + 3, 'x'], [tA, ''])})(${poly([1, 'x^2'], [2 * a + 3, 'x'], [tB, ''])})=${K}$.`,
            `Pair the outer and the inner factors: $(${poly([1, 'x^2'], [2 * a + 3, 'x'], [tA, ''])})(${poly([1, 'x^2'], [2 * a + 3, 'x'], [tB, ''])})=${K}$.`,
          ),
          T(
            `$y=${poly([1, 'x^2'], [2 * a + 3, 'x'], [tA + 1, ''])}$ desak: $(y-1)(y+1)=${K}$, $y^2=${K + 1}$, $y=\\pm${s}$.`,
            `Пусть $y=${poly([1, 'x^2'], [2 * a + 3, 'x'], [tA + 1, ''])}$: $(y-1)(y+1)=${K}$, $y^2=${K + 1}$, $y=\\pm${s}$.`,
            `Let $y=${poly([1, 'x^2'], [2 * a + 3, 'x'], [tA + 1, ''])}$: $(y-1)(y+1)=${K}$, $y^2=${K + 1}$, $y=\\pm${s}$.`,
          ),
          T(
            `$y=${s}$: $${poly([1, 'x^2'], [2 * a + 3, 'x'], [tA + 1 - s, ''])}=0$, $x=${x1}$ yoki $x=${x2}$. $y=-${s}$: $${poly([1, 'x^2'], [2 * a + 3, 'x'], [tA + 1 + s, ''])}=0$ — diskriminant manfiy, haqiqiy ildiz yo'q.`,
            `$y=${s}$: $${poly([1, 'x^2'], [2 * a + 3, 'x'], [tA + 1 - s, ''])}=0$, $x=${x1}$ или $x=${x2}$. $y=-${s}$: $${poly([1, 'x^2'], [2 * a + 3, 'x'], [tA + 1 + s, ''])}=0$ — дискриминант отрицателен, действительных корней нет.`,
            `$y=${s}$: $${poly([1, 'x^2'], [2 * a + 3, 'x'], [tA + 1 - s, ''])}=0$, $x=${x1}$ or $x=${x2}$. $y=-${s}$: $${poly([1, 'x^2'], [2 * a + 3, 'x'], [tA + 1 + s, ''])}=0$ has a negative discriminant — no real roots.`,
          ),
          S(`$${pN(x1)}\\cdot ${pN(x2)}=${ans}$`),
        ],
        [
          T(
            `To'rt ko'paytuvchini shunday juftlangki, ikkala juftda $${inner}$ ifoda hosil bo'lsin.`,
            `Сгруппируйте четыре множителя попарно так, чтобы в обеих парах получилось $${inner}$.`,
            `Pair the four factors so that both pairs contain $${inner}$.`,
          ),
          T(
            `Yangi o'zgaruvchi $y=${poly([1, 'x^2'], [2 * a + 3, 'x'], [tA + 1, ''])}$ kiriting: $(y-1)(y+1)=${K}$.`,
            `Введите новую переменную $y=${poly([1, 'x^2'], [2 * a + 3, 'x'], [tA + 1, ''])}$: $(y-1)(y+1)=${K}$.`,
            `Introduce $y=${poly([1, 'x^2'], [2 * a + 3, 'x'], [tA + 1, ''])}$: $(y-1)(y+1)=${K}$.`,
          ),
          T(
            `$y=\\pm${s}$; har bir hosil bo'lgan kvadrat tenglamaning diskriminantini tekshiring.`,
            `$y=\\pm${s}$; проверьте дискриминант каждого получившегося квадратного уравнения.`,
            `$y=\\pm${s}$; check the discriminant of each resulting quadratic.`,
          ),
        ],
        `(lambda s: s[0]*s[1])([v for v in solve(${[0, 1, 2, 3].map((i) => `(x${sN(a + i)})`).join('*')}-${K},x) if v.is_real])`,
      );
    },
  },
};

/* =====================================================================
 * Equations with a parameter
 * ===================================================================== */
const parameters: SkillDef = {
  id: 'g9-parameters',
  title: T('Parametrli tenglamalar', 'Уравнения с параметром', 'Equations with a parameter'),
  theory: T(
    `Parametr — qiymati tayinlangan, lekin bizga noma'lum bo'lgan harf ($a$, $m$, $k$). Parametrli tenglamani yechish — parametrning har bir qiymatida yechimlar qanday bo'lishini aniqlash. Chiziqli tenglama $ax=b$: 1) $a\\ne0$ — yagona ildiz $x=\\frac ba$; 2) $a=0$, $b=0$ — cheksiz ko'p yechim (har qanday $x$); 3) $a=0$, $b\\ne0$ — yechim yo'q. 1-misol: $(a^2-4)x=a+2$. $a=2$ da $0\\cdot x=4$ — yechim yo'q; $a=-2$ da $0\\cdot x=0$ — cheksiz ko'p yechim; qolgan $a$ larda $x=\\frac1{a-2}$. Kvadrat tenglama $ax^2+bx+c=0$: bosh koeffitsiyentda parametr bo'lsa, avval $a=0$ holatini alohida ko'ring (tenglama chiziqli bo'lib qoladi!). $a\\ne0$ da $D>0$ — ikki ildiz, $D=0$ — bitta ildiz, $D<0$ — ildiz yo'q. 2-misol: $(m-1)x^2+4x+1=0$ yagona ildizga ega bo'lgan $m$ lar: $m=1$ da $4x+1=0$ — bitta ildiz; $m\\ne1$ da $\\frac D4=4-(m-1)=0$, $m=5$. Javob: $m=1$ va $m=5$. Viet teoremasi bilan shartlar ($D\\ge0$ bo'lishi shart!): ildizlar turli ishorali $\\iff$ $x_1x_2=\\frac ca<0$; ikkala ildiz musbat $\\iff$ $D>0$ (yoki $D\\ge0$), $x_1+x_2>0$, $x_1x_2>0$; ikkala ildiz manfiy $\\iff$ $D\\ge0$, $x_1+x_2<0$, $x_1x_2>0$. Simmetrik ifodalar: $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$, $\\frac1{x_1}+\\frac1{x_2}=\\frac{x_1+x_2}{x_1x_2}$. 3-misol: $x^2-mx+2=0$ da $x_1^2+x_2^2=5$: $m^2-4=5$, $m=\\pm3$, $D=m^2-8=1>0$ — ikkalasi ham mos. Chiziqli sistema $\\begin{cases}a_1x+b_1y=c_1\\\\a_2x+b_2y=c_2\\end{cases}$: $\\frac{a_1}{a_2}\\ne\\frac{b_1}{b_2}$ — yagona yechim; $\\frac{a_1}{a_2}=\\frac{b_1}{b_2}\\ne\\frac{c_1}{c_2}$ — yechim yo'q; $\\frac{a_1}{a_2}=\\frac{b_1}{b_2}=\\frac{c_1}{c_2}$ — cheksiz ko'p. Tipik xatolar: $a=0$ holatini unutish; Viet formulalarini $D<0$ bo'lgan parametrda qo'llash; «yagona ildiz» shartini faqat $D=0$ deb hisoblash.`,
    `Параметр — буква ($a$, $m$, $k$), значение которой фиксировано, но неизвестно. Решить уравнение с параметром — выяснить, какие решения оно имеет при каждом значении параметра. Линейное уравнение $ax=b$: 1) $a\\ne0$ — единственный корень $x=\\frac ba$; 2) $a=0$, $b=0$ — бесконечно много решений (любое $x$); 3) $a=0$, $b\\ne0$ — решений нет. Пример 1: $(a^2-4)x=a+2$. При $a=2$: $0\\cdot x=4$ — решений нет; при $a=-2$: $0\\cdot x=0$ — бесконечно много решений; при остальных $a$: $x=\\frac1{a-2}$. Квадратное уравнение $ax^2+bx+c=0$: если параметр стоит при $x^2$, сначала отдельно рассмотрите $a=0$ (уравнение становится линейным!). При $a\\ne0$: $D>0$ — два корня, $D=0$ — один, $D<0$ — нет корней. Пример 2: при каких $m$ уравнение $(m-1)x^2+4x+1=0$ имеет единственный корень? При $m=1$: $4x+1=0$ — один корень; при $m\\ne1$: $\\frac D4=4-(m-1)=0$, $m=5$. Ответ: $m=1$ и $m=5$. Условия через теорему Виета (обязательно $D\\ge0$!): корни разных знаков $\\iff$ $x_1x_2=\\frac ca<0$; оба корня положительны $\\iff$ $D>0$ (или $D\\ge0$), $x_1+x_2>0$, $x_1x_2>0$; оба отрицательны $\\iff$ $D\\ge0$, $x_1+x_2<0$, $x_1x_2>0$. Симметрические выражения: $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$, $\\frac1{x_1}+\\frac1{x_2}=\\frac{x_1+x_2}{x_1x_2}$. Пример 3: в $x^2-mx+2=0$ $x_1^2+x_2^2=5$: $m^2-4=5$, $m=\\pm3$, $D=m^2-8=1>0$ — оба подходят. Линейная система $\\begin{cases}a_1x+b_1y=c_1\\\\a_2x+b_2y=c_2\\end{cases}$: $\\frac{a_1}{a_2}\\ne\\frac{b_1}{b_2}$ — единственное решение; $\\frac{a_1}{a_2}=\\frac{b_1}{b_2}\\ne\\frac{c_1}{c_2}$ — решений нет; $\\frac{a_1}{a_2}=\\frac{b_1}{b_2}=\\frac{c_1}{c_2}$ — бесконечно много. Типичные ошибки: забыть случай $a=0$; применять формулы Виета при значениях параметра, где $D<0$; считать условием «единственного корня» только $D=0$.`,
    `A parameter is a letter ($a$, $m$, $k$) whose value is fixed but unknown. Solving an equation with a parameter means finding what the solutions are for every value of the parameter. Linear equation $ax=b$: 1) $a\\ne0$ — one root $x=\\frac ba$; 2) $a=0$, $b=0$ — infinitely many solutions (any $x$); 3) $a=0$, $b\\ne0$ — no solutions. Example 1: $(a^2-4)x=a+2$. For $a=2$: $0\\cdot x=4$ — no solutions; for $a=-2$: $0\\cdot x=0$ — infinitely many; otherwise $x=\\frac1{a-2}$. Quadratic $ax^2+bx+c=0$: if the parameter multiplies $x^2$, treat $a=0$ separately first (the equation becomes linear!). For $a\\ne0$: $D>0$ — two roots, $D=0$ — one, $D<0$ — none. Example 2: for which $m$ does $(m-1)x^2+4x+1=0$ have exactly one root? For $m=1$: $4x+1=0$ — one root; for $m\\ne1$: $\\frac D4=4-(m-1)=0$, $m=5$. Answer: $m=1$ and $m=5$. Conditions via Vieta (with $D\\ge0$ required!): roots of opposite signs $\\iff$ $x_1x_2=\\frac ca<0$; both roots positive $\\iff$ $D>0$ (or $D\\ge0$), $x_1+x_2>0$, $x_1x_2>0$; both negative $\\iff$ $D\\ge0$, $x_1+x_2<0$, $x_1x_2>0$. Symmetric expressions: $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$, $\\frac1{x_1}+\\frac1{x_2}=\\frac{x_1+x_2}{x_1x_2}$. Example 3: in $x^2-mx+2=0$ with $x_1^2+x_2^2=5$: $m^2-4=5$, $m=\\pm3$, and $D=m^2-8=1>0$ — both work. A linear system $\\begin{cases}a_1x+b_1y=c_1\\\\a_2x+b_2y=c_2\\end{cases}$: $\\frac{a_1}{a_2}\\ne\\frac{b_1}{b_2}$ — one solution; $\\frac{a_1}{a_2}=\\frac{b_1}{b_2}\\ne\\frac{c_1}{c_2}$ — none; $\\frac{a_1}{a_2}=\\frac{b_1}{b_2}=\\frac{c_1}{c_2}$ — infinitely many. Typical mistakes: forgetting the case $a=0$; using Vieta for parameter values with $D<0$; taking "exactly one root" to mean only $D=0$.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = r.int(1, 7);
        const e = r.int(0, 1) === 1 ? p : -p;
        const none = r.int(0, 1) === 1;
        const ans = none ? e : -e;
        const rhs = `a${sN(e)}`;
        return num(
          none
            ? T(
                `$a$ ning qanday qiymatida $(a^2-${p * p})x=${rhs}$ tenglama yechimga ega emas?`,
                `При каком значении $a$ уравнение $(a^2-${p * p})x=${rhs}$ не имеет решений?`,
                `For which $a$ does $(a^2-${p * p})x=${rhs}$ have no solutions?`,
              )
            : T(
                `$a$ ning qanday qiymatida $(a^2-${p * p})x=${rhs}$ tenglama cheksiz ko'p yechimga ega?`,
                `При каком значении $a$ уравнение $(a^2-${p * p})x=${rhs}$ имеет бесконечно много решений?`,
                `For which $a$ does $(a^2-${p * p})x=${rhs}$ have infinitely many solutions?`,
              ),
          ans,
          [
            T(
              `$x$ oldidagi koeffitsiyent nolga teng: $a^2-${p * p}=0$, $a=\\pm${p}$. Qolgan $a$ larda yagona ildiz bor.`,
              `Коэффициент при $x$ равен нулю: $a^2-${p * p}=0$, $a=\\pm${p}$. При остальных $a$ корень единственный.`,
              `The coefficient of $x$ vanishes: $a^2-${p * p}=0$, $a=\\pm${p}$. For other $a$ there is one root.`,
            ),
            T(
              `$a=${-e}$: $0\\cdot x=0$ — cheksiz ko'p yechim. $a=${e}$: $0\\cdot x=${2 * e}$ — yechim yo'q.`,
              `$a=${-e}$: $0\\cdot x=0$ — бесконечно много решений. $a=${e}$: $0\\cdot x=${2 * e}$ — решений нет.`,
              `$a=${-e}$: $0\\cdot x=0$ — infinitely many solutions. $a=${e}$: $0\\cdot x=${2 * e}$ — no solutions.`,
            ),
            T(`Javob: $a=${ans}$.`, `Ответ: $a=${ans}$.`, `Answer: $a=${ans}$.`),
          ],
          [
            T(
              `$(a^2-${p * p})x=${rhs}$ yagona ildizga ega bo'lmasligi uchun $x$ oldidagi koeffitsiyent nolga teng bo'lishi kerak.`,
              `Чтобы $(a^2-${p * p})x=${rhs}$ не имело единственного корня, коэффициент при $x$ должен быть равен нулю.`,
              `For $(a^2-${p * p})x=${rhs}$ to lack a unique root, the coefficient of $x$ must be zero.`,
            ),
            T(
              `$a^2-${p * p}=0$ dan $a=\\pm${p}$; har birida o'ng tomon $${rhs}$ ni hisoblang.`,
              `Из $a^2-${p * p}=0$: $a=\\pm${p}$; для каждого вычислите правую часть $${rhs}$.`,
              `$a^2-${p * p}=0$ gives $a=\\pm${p}$; evaluate the right side $${rhs}$ for each.`,
            ),
            T(
              `$a=${-e}$ da $0\\cdot x=0$, $a=${e}$ da $0\\cdot x=${2 * e}$.`,
              `При $a=${-e}$: $0\\cdot x=0$, при $a=${e}$: $0\\cdot x=${2 * e}$.`,
              `At $a=${-e}$: $0\\cdot x=0$; at $a=${e}$: $0\\cdot x=${2 * e}$.`,
            ),
          ],
          `[v for v in solve(a**2-${p * p},a) if v${sN(e)} ${none ? '!=' : '=='} 0][0]`,
        );
      }
      if (kind === 1) {
        const a = r.int(1, 3);
        const t = r.nz(-5, 5);
        const b = 2 * a * t;
        const m = a * t * t;
        const lead = a === 1 ? 'x^2' : `${a}x^2`;
        return num(
          T(
            `$m$ ning qanday qiymatida $${lead}${b > 0 ? ' + ' : ' - '}${Math.abs(b)}x+m=0$ tenglama yagona ildizga ega?`,
            `При каком значении $m$ уравнение $${lead}${b > 0 ? ' + ' : ' - '}${Math.abs(b)}x+m=0$ имеет единственный корень?`,
            `For which $m$ does $${lead}${b > 0 ? ' + ' : ' - '}${Math.abs(b)}x+m=0$ have exactly one root?`,
          ),
          m,
          [
            T(
              `Bosh koeffitsiyent $${a}\\ne0$ — kvadrat tenglama; yagona ildiz $\\iff D=0$.`,
              `Старший коэффициент $${a}\\ne0$ — уравнение квадратное; единственный корень $\\iff D=0$.`,
              `The leading coefficient $${a}\\ne0$, so it is quadratic; one root $\\iff D=0$.`,
            ),
            S(`$D=${pN(b)}^2-4\\cdot ${a}\\cdot m=${b * b}-${4 * a}m=0$`),
            S(`$m=\\frac{${b * b}}{${4 * a}}=${m}$`),
          ],
          [
            T(
              `Bosh koeffitsiyent $${a}\\ne0$ — tenglama kvadrat; u bitta ildizga $D=0$ da ega.`,
              `Старший коэффициент $${a}\\ne0$ — уравнение квадратное; один корень при $D=0$.`,
              `The leading coefficient is $${a}\\ne0$, so it is quadratic; one root when $D=0$.`,
            ),
            S(`$D=${pN(b)}^2-4\\cdot ${a}\\cdot m$`),
            S(`$${b * b}-${4 * a}m=0$`),
          ],
          `solve(${pN(b)}**2-4*${a}*m,m)[0]`,
        );
      }
      const t = r.nz(-6, 6);
      const b = 2 * t;
      const X = t * t;
      const eq = `x^2${b > 0 ? ' + ' : ' - '}${Math.abs(b)}x+m=0`;
      return mc(
        T(
          `$m$ ning qanday qiymatlarida $${eq}$ tenglama ikki turli haqiqiy ildizga ega?`,
          `При каких значениях $m$ уравнение $${eq}$ имеет два различных действительных корня?`,
          `For which $m$ does $${eq}$ have two distinct real roots?`,
        ),
        `$m<${X}$`,
        [`$m>${X}$`, `$m\\le ${X}$`, `$m<${b * b}$`, `$m>${-X}$`, `$m<${Math.abs(b)}$`],
        [
          T(
            'Ikki turli ildiz $\\iff D>0$.',
            'Два различных корня $\\iff D>0$.',
            'Two distinct roots $\\iff D>0$.',
          ),
          S(`$D=${pN(b)}^2-4m=${b * b}-4m>0$`),
          S(`$4m<${b * b} \\Rightarrow m<${X}$`),
        ],
        [
          T(
            `$${eq}$ ning ildizlari soni diskriminant ishorasiga bog'liq: ikki turli ildiz uchun $D>0$.`,
            `Число корней $${eq}$ зависит от знака дискриминанта: для двух различных корней $D>0$.`,
            `The number of roots of $${eq}$ depends on the sign of the discriminant: two distinct roots need $D>0$.`,
          ),
          S(`$D=${pN(b)}^2-4m>0$`),
          T(
            `$${b * b}-4m>0$ — tengsizlikni $4$ ga bo'lishni unutmang.`,
            `$${b * b}-4m>0$ — не забудьте разделить на $4$.`,
            `$${b * b}-4m>0$ — remember to divide by $4$.`,
          ),
        ],
        `solve(${pN(b)}**2-4*m,m)[0]`,
        String(X),
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = r.int(-6, 6);
        const q = r.nz(-4, 4);
        const ans = 2 * p + q * q;
        const lead = p === 0 ? 'mx^2' : `(m${sN(-p)})x^2`;
        const eq = `${lead}${q > 0 ? ' + ' : ' - '}${Math.abs(2 * q)}x+1=0`;
        return num(
          T(
            `$${eq}$ tenglama yagona ildizga ega bo'ladigan barcha $m$ qiymatlarining yig'indisini toping.`,
            `Найдите сумму всех значений $m$, при которых уравнение $${eq}$ имеет единственный корень.`,
            `Find the sum of all values of $m$ for which $${eq}$ has exactly one root.`,
          ),
          ans,
          [
            T(
              `1-holat: $m=${p}$. Tenglama chiziqli: $${lin(2 * q, 1)}=0$ — bitta ildiz. Demak $m=${p}$ mos.`,
              `Случай 1: $m=${p}$. Уравнение линейное: $${lin(2 * q, 1)}=0$ — один корень. Значит, $m=${p}$ подходит.`,
              `Case 1: $m=${p}$. The equation is linear: $${lin(2 * q, 1)}=0$ — one root. So $m=${p}$ works.`,
            ),
            T(
              `2-holat: $m\\ne${p}$. $\\frac D4=${pN(q)}^2-(m${sN(-p)})\\cdot1=0 \\Rightarrow m=${p + q * q}$.`,
              `Случай 2: $m\\ne${p}$. $\\frac D4=${pN(q)}^2-(m${sN(-p)})\\cdot1=0 \\Rightarrow m=${p + q * q}$.`,
              `Case 2: $m\\ne${p}$. $\\frac D4=${pN(q)}^2-(m${sN(-p)})\\cdot1=0 \\Rightarrow m=${p + q * q}$.`,
            ),
            T(
              `Yig'indi: $${p}${sN(p + q * q)}=${ans}$.`,
              `Сумма: $${p}${sN(p + q * q)}=${ans}$.`,
              `Sum: $${p}${sN(p + q * q)}=${ans}$.`,
            ),
          ],
          [
            T(
              `Bosh koeffitsiyent $${p === 0 ? 'm' : `m${sN(-p)}`}$ nolga teng bo'lishi mumkin — bu holatda tenglama chiziqli: $${lin(2 * q, 1)}=0$.`,
              `Старший коэффициент $${p === 0 ? 'm' : `m${sN(-p)}`}$ может обратиться в нуль — тогда уравнение линейное: $${lin(2 * q, 1)}=0$.`,
              `The leading coefficient $${p === 0 ? 'm' : `m${sN(-p)}`}$ can vanish — then the equation is linear: $${lin(2 * q, 1)}=0$.`,
            ),
            T(
              `Kvadrat tenglama holatida yagona ildiz $\\iff \\frac D4=${pN(q)}^2-(m${sN(-p)})=0$.`,
              `В случае квадратного уравнения единственный корень $\\iff \\frac D4=${pN(q)}^2-(m${sN(-p)})=0$.`,
              `For a genuine quadratic, one root $\\iff \\frac D4=${pN(q)}^2-(m${sN(-p)})=0$.`,
            ),
            T(
              `Ikkala holatdan chiqqan $m$ qiymatlarini qo'shing: $${p}$ va $${p + q * q}$.`,
              `Сложите значения $m$ из обоих случаев: $${p}$ и $${p + q * q}$.`,
              `Add the values of $m$ from both cases: $${p}$ and $${p + q * q}$.`,
            ),
          ],
          `solve(m${sN(-p)},m)[0]+solve(${pN(q)}**2-(m${sN(-p)}),m)[0]`,
        );
      }
      if (kind === 1) {
        for (;;) {
          const m0 = r.int(1, 9);
          const c = r.int(-8, 6);
          if (c === 0) continue;
          if (m0 * m0 - 4 * c <= 0) continue;
          const S0 = m0 * m0 - 2 * c;
          const eq = `x^2-mx${sN(c)}=0`;
          return num(
            T(
              `$${eq}$ tenglamaning ildizlari $x_1^2+x_2^2=${S0}$ shartni qanoatlantiradi. $m$ ning musbat qiymatini toping.`,
              `Корни уравнения $${eq}$ удовлетворяют условию $x_1^2+x_2^2=${S0}$. Найдите положительное значение $m$.`,
              `The roots of $${eq}$ satisfy $x_1^2+x_2^2=${S0}$. Find the positive value of $m$.`,
            ),
            m0,
            [
              T(
                `Viet: $x_1+x_2=m$, $x_1x_2=${c}$.`,
                `По Виету: $x_1+x_2=m$, $x_1x_2=${c}$.`,
                `Vieta: $x_1+x_2=m$, $x_1x_2=${c}$.`,
              ),
              S(
                `$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=m^2${sN(-2 * c)}=${S0} \\Rightarrow m^2=${m0 * m0}$`,
              ),
              T(
                `$m=\\pm${m0}$. Tekshiruv: $D=m^2${sN(-4 * c)}=${m0 * m0 - 4 * c}>0$ — ildizlar bor. Musbat qiymat: $m=${m0}$.`,
                `$m=\\pm${m0}$. Проверка: $D=m^2${sN(-4 * c)}=${m0 * m0 - 4 * c}>0$ — корни есть. Положительное значение: $m=${m0}$.`,
                `$m=\\pm${m0}$. Check: $D=m^2${sN(-4 * c)}=${m0 * m0 - 4 * c}>0$ — the roots exist. Positive value: $m=${m0}$.`,
              ),
            ],
            [
              T(
                `Viyet: $x_1+x_2=m$, $x_1x_2=${c}$ — kvadratlar yig'indisini shular orqali ifodalang.`,
                `По Виету $x_1+x_2=m$, $x_1x_2=${c}$ — выразите через них сумму квадратов.`,
                `Vieta: $x_1+x_2=m$, $x_1x_2=${c}$ — express the sum of squares through them.`,
              ),
              S(`$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=m^2${sN(-2 * c)}=${S0}$`),
              T(
                `$m^2=${m0 * m0}$; topilgan $m$ da $D=m^2${sN(-4 * c)}\\ge0$ ekanini tekshiring.`,
                `$m^2=${m0 * m0}$; проверьте, что при найденном $m$ $D=m^2${sN(-4 * c)}\\ge0$.`,
                `$m^2=${m0 * m0}$; check that $D=m^2${sN(-4 * c)}\\ge0$ for the $m$ found.`,
              ),
            ],
            `Max(*[v for v in solve(m**2${sN(-2 * c)}-${S0},m) if v**2${sN(-4 * c)}>=0])`,
          );
        }
      }
      for (;;) {
        const r0 = r.nz(-6, 6);
        const s0 = r.nz(-6, 6);
        if (r0 === s0) continue;
        const c = r0 * s0;
        const m = -(r0 + s0);
        const askM = r.int(0, 1) === 1;
        const eq = `x^2+mx${sN(c)}=0`;
        return num(
          askM
            ? T(
                `$x=${r0}$ son $${eq}$ tenglamaning ildizi. $m$ ni toping.`,
                `Число $x=${r0}$ — корень уравнения $${eq}$. Найдите $m$.`,
                `$x=${r0}$ is a root of $${eq}$. Find $m$.`,
              )
            : T(
                `$x=${r0}$ son $${eq}$ tenglamaning ildizi. Ikkinchi ildizni toping.`,
                `Число $x=${r0}$ — корень уравнения $${eq}$. Найдите второй корень.`,
                `$x=${r0}$ is a root of $${eq}$. Find the other root.`,
              ),
          askM ? m : s0,
          [
            T(
              `Viet: $x_1x_2=${c}$, demak $x_2=\\frac{${c}}{${r0}}=${s0}$.`,
              `По Виету $x_1x_2=${c}$, поэтому $x_2=\\frac{${c}}{${r0}}=${s0}$.`,
              `Vieta: $x_1x_2=${c}$, so $x_2=\\frac{${c}}{${r0}}=${s0}$.`,
            ),
            S(`$x_1+x_2=-m \\Rightarrow m=-(${r0}${sN(s0)})=${m}$`),
            T(
              `Tekshiruv: $${pN(r0)}^2${sN(m)}\\cdot ${pN(r0)}${sN(c)}=0$.`,
              `Проверка: $${pN(r0)}^2${sN(m)}\\cdot ${pN(r0)}${sN(c)}=0$.`,
              `Check: $${pN(r0)}^2${sN(m)}\\cdot ${pN(r0)}${sN(c)}=0$.`,
            ),
          ],
          [
            T(
              `Ozod had $${c}$ ma'lum — u ildizlar ko'paytmasi, bitta ildiz $x_1=${r0}$.`,
              `Свободный член $${c}$ известен — это произведение корней, один корень $x_1=${r0}$.`,
              `The constant term $${c}$ is known — it is the product of the roots, and one root is $x_1=${r0}$.`,
            ),
            T(
              `Viyet: $${pN(r0)}\\cdot x_2=${c}$, ${askM ? 'so‘ng $x_1+x_2=-m$' : 'shundan $x_2$ ni toping'}.`,
              `По Виету: $${pN(r0)}\\cdot x_2=${c}$, ${askM ? 'затем $x_1+x_2=-m$' : 'отсюда найдите $x_2$'}.`,
              `Vieta: $${pN(r0)}\\cdot x_2=${c}$, ${askM ? 'then $x_1+x_2=-m$' : 'which gives $x_2$'}.`,
            ),
            askM
              ? T(
                  `Yoki $x=${r0}$ ni qo'ying: $${poly([r0 * r0, ''], [r0, 'm'], [c, ''])}=0$.`,
                  `Или подставьте $x=${r0}$: $${poly([r0 * r0, ''], [r0, 'm'], [c, ''])}=0$.`,
                  `Or substitute $x=${r0}$: $${poly([r0 * r0, ''], [r0, 'm'], [c, ''])}=0$.`,
                )
              : S(`$x_2=\\frac{${c}}{${r0}}$`),
          ],
          askM
            ? `solve(${pN(r0)}**2+m*${pN(r0)}${sN(c)},m)[0]`
            : `(lambda mm: [v for v in solve(x**2+mm*x${sN(c)},x) if v != ${r0}][0])(solve(${pN(r0)}**2+m*${pN(r0)}${sN(c)},m)[0])`,
        );
      }
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      const ms = Array.from({ length: 21 }, (_, i) => i - 10);
      if (kind === 0) {
        for (;;) {
          const u = r.int(-4, 4);
          const v = r.int(-3, 5);
          if (u >= v) continue;
          const pos = r.int(0, 1) === 1;
          const free = (m: number) => (u + v) * m - u * v;
          const ok = (m: number) =>
            pos ? (m - u) * (m - v) > 0 && m > 0 && free(m) > 0 : free(m) < 0;
          const cnt = ms.filter(ok).length;
          if (cnt < 1 || cnt > 19) continue;
          const eq = `${poly([1, 'x^2'], [-2, 'mx'], [u + v, 'm'], [-u * v, ''])}=0`;
          return num(
            pos
              ? T(
                  `$m\\in[-10; 10]$ ning nechta butun qiymatida $${eq}$ tenglama ikki turli musbat ildizga ega?`,
                  `При скольких целых $m\\in[-10; 10]$ уравнение $${eq}$ имеет два различных положительных корня?`,
                  `For how many integers $m\\in[-10, 10]$ does $${eq}$ have two distinct positive roots?`,
                )
              : T(
                  `$m\\in[-10; 10]$ ning nechta butun qiymatida $${eq}$ tenglamaning ildizlari turli ishorali?`,
                  `При скольких целых $m\\in[-10; 10]$ корни уравнения $${eq}$ имеют разные знаки?`,
                  `For how many integers $m\\in[-10, 10]$ does $${eq}$ have roots of opposite signs?`,
                ),
            cnt,
            pos
              ? [
                  S(
                    `$\\frac D4=m^2-${u + v === 0 ? poly([-u * v, '']) : `(${poly([u + v, 'm'], [-u * v, ''])})`}=${u === 0 ? 'm' : `(m${sN(-u)})`}${v === 0 ? 'm' : `(m${sN(-v)})`}$`,
                  ),
                  T(
                    `Shartlar: $\\frac D4>0$; $x_1+x_2=2m>0$; $x_1x_2=${poly([u + v, 'm'], [-u * v, ''])}>0$.`,
                    `Условия: $\\frac D4>0$; $x_1+x_2=2m>0$; $x_1x_2=${poly([u + v, 'm'], [-u * v, ''])}>0$.`,
                    `Conditions: $\\frac D4>0$; $x_1+x_2=2m>0$; $x_1x_2=${poly([u + v, 'm'], [-u * v, ''])}>0$.`,
                  ),
                  T(
                    `Uchala shartni qanoatlantiruvchi $[-10; 10]$ dagi butun $m$ lar: $${ms.filter(ok).join(';\\ ')}$ — $${cnt}$ ta.`,
                    `Целые $m$ из $[-10; 10]$, удовлетворяющие всем трём условиям: $${ms.filter(ok).join(';\\ ')}$ — $${cnt}$.`,
                    `Integers $m$ in $[-10, 10]$ meeting all three conditions: $${ms.filter(ok).join(',\\ ')}$ — ${cnt}.`,
                  ),
                ]
              : [
                  T(
                    `Ildizlar turli ishorali $\\iff$ $x_1x_2<0$ (bunda $D>0$ avtomatik bajariladi).`,
                    `Корни разных знаков $\\iff$ $x_1x_2<0$ (тогда $D>0$ автоматически).`,
                    `Opposite signs $\\iff$ $x_1x_2<0$ (then $D>0$ automatically).`,
                  ),
                  S(`$${poly([u + v, 'm'], [-u * v, ''])}<0$`),
                  T(
                    `Mos butun $m$ lar: $${ms.filter(ok).join(';\\ ')}$ — $${cnt}$ ta.`,
                    `Подходящие целые $m$: $${ms.filter(ok).join(';\\ ')}$ — $${cnt}$.`,
                    `Suitable integers $m$: $${ms.filter(ok).join(',\\ ')}$ — ${cnt}.`,
                  ),
                ],
            [
              T(
                `Viyet: $x_1+x_2=2m$, $x_1x_2=${poly([u + v, 'm'], [-u * v, ''])}$ — ishoralar shartini shular orqali yozing.`,
                `По Виету $x_1+x_2=2m$, $x_1x_2=${poly([u + v, 'm'], [-u * v, ''])}$ — запишите через них условия на знаки.`,
                `Vieta: $x_1+x_2=2m$, $x_1x_2=${poly([u + v, 'm'], [-u * v, ''])}$ — write the sign conditions with them.`,
              ),
              pos
                ? T(
                    `Ikki turli musbat ildiz: $2m>0$, $${poly([u + v, 'm'], [-u * v, ''])}>0$ va $\\frac D4=m^2-${u + v === 0 ? poly([-u * v, '']) : `(${poly([u + v, 'm'], [-u * v, ''])})`}>0$.`,
                    `Два различных положительных корня: $2m>0$, $${poly([u + v, 'm'], [-u * v, ''])}>0$ и $\\frac D4=m^2-${u + v === 0 ? poly([-u * v, '']) : `(${poly([u + v, 'm'], [-u * v, ''])})`}>0$.`,
                    `Two distinct positive roots: $2m>0$, $${poly([u + v, 'm'], [-u * v, ''])}>0$ and $\\frac D4=m^2-${u + v === 0 ? poly([-u * v, '']) : `(${poly([u + v, 'm'], [-u * v, ''])})`}>0$.`,
                  )
                : T(
                    `Turli ishorali ildizlar: $${poly([u + v, 'm'], [-u * v, ''])}<0$ — bunda diskriminant albatta musbat.`,
                    `Корни разных знаков: $${poly([u + v, 'm'], [-u * v, ''])}<0$ — тогда дискриминант обязательно положителен.`,
                    `Opposite signs: $${poly([u + v, 'm'], [-u * v, ''])}<0$ — then the discriminant is automatically positive.`,
                  ),
              T(
                `${pos ? `$\\frac D4=${u === 0 ? 'm' : `(m${sN(-u)})`}${v === 0 ? 'm' : `(m${sN(-v)})`}$; ` : ''}$[-10; 10]$ dagi butun $m$ larni sanang.`,
                `${pos ? `$\\frac D4=${u === 0 ? 'm' : `(m${sN(-u)})`}${v === 0 ? 'm' : `(m${sN(-v)})`}$; ` : ''}посчитайте целые $m$ из $[-10; 10]$.`,
                `${pos ? `$\\frac D4=${u === 0 ? 'm' : `(m${sN(-u)})`}${v === 0 ? 'm' : `(m${sN(-v)})`}$; ` : ''}count the integers $m$ in $[-10, 10]$.`,
              ),
            ],
            pos
              ? `[((m${sN(-u)})*(m${sN(-v)})>0 and m>0 and ${u + v}*m${sN(-u * v)}>0) for m in [${ms.join(',')}]].count(True)`
              : `[(${u + v}*m${sN(-u * v)}<0) for m in [${ms.join(',')}]].count(True)`,
          );
        }
      }
      if (kind === 1) {
        for (;;) {
          const p = r.int(-4, 4);
          const q = r.nz(-3, 3);
          const rr = r.int(-4, 4);
          const D4 = (m: number) => q * q - (m - p) * (m + rr);
          const ok = (m: number) => m !== p && D4(m) < 0;
          const cnt = ms.filter(ok).length;
          if (cnt < 2 || cnt > 18) continue;
          const lead = p === 0 ? 'mx^2' : `(m${sN(-p)})x^2`;
          const free = rr === 0 ? 'm' : `m${sN(rr)}`;
          const eq = `${lead}${q > 0 ? ' + ' : ' - '}${Math.abs(2 * q)}x+${free}=0`;
          return num(
            T(
              `$m\\in[-10; 10]$ ning nechta butun qiymatida $${eq}$ tenglama haqiqiy ildizga ega emas?`,
              `При скольких целых $m\\in[-10; 10]$ уравнение $${eq}$ не имеет действительных корней?`,
              `For how many integers $m\\in[-10, 10]$ does $${eq}$ have no real roots?`,
            ),
            cnt,
            [
              T(
                `$m=${p}$ da tenglama chiziqli: $${lin(2 * q, p + rr)}=0$ — ildiz bor, bu qiymat mos emas.`,
                `При $m=${p}$ уравнение линейное: $${lin(2 * q, p + rr)}=0$ — корень есть, значение не подходит.`,
                `At $m=${p}$ the equation is linear: $${lin(2 * q, p + rr)}=0$ — it has a root, so this value fails.`,
              ),
              T(
                `$m\\ne${p}$: $\\frac D4=${q * q}-${pm2(-p, rr)}<0$, ya'ni $${poly([1, 'm^2'], [rr - p, 'm'], [-p * rr - q * q, ''])}>0$.`,
                `$m\\ne${p}$: $\\frac D4=${q * q}-${pm2(-p, rr)}<0$, т.е. $${poly([1, 'm^2'], [rr - p, 'm'], [-p * rr - q * q, ''])}>0$.`,
                `$m\\ne${p}$: $\\frac D4=${q * q}-${pm2(-p, rr)}<0$, i.e. $${poly([1, 'm^2'], [rr - p, 'm'], [-p * rr - q * q, ''])}>0$.`,
              ),
              T(
                `$[-10; 10]$ dagi mos butun $m$ lar soni: $${cnt}$.`,
                `Число подходящих целых $m$ из $[-10; 10]$: $${cnt}$.`,
                `The number of suitable integers $m$ in $[-10, 10]$: ${cnt}.`,
              ),
            ],
            [
              T(
                `Bosh koeffitsiyent $m=${p}$ da nolga aylanadi — u holda $${lin(2 * q, p + rr)}=0$; bu qiymatni alohida tekshiring.`,
                `Старший коэффициент обращается в нуль при $m=${p}$ — тогда $${lin(2 * q, p + rr)}=0$; проверьте это значение отдельно.`,
                `The leading coefficient vanishes at $m=${p}$ — then $${lin(2 * q, p + rr)}=0$; check that value separately.`,
              ),
              T(
                `$m\\ne${p}$ da ildiz yo'q $\\iff \\frac D4=${q * q}-${pm2(-p, rr)}<0$.`,
                `При $m\\ne${p}$ корней нет $\\iff \\frac D4=${q * q}-${pm2(-p, rr)}<0$.`,
                `For $m\\ne${p}$ there are no real roots $\\iff \\frac D4=${q * q}-${pm2(-p, rr)}<0$.`,
              ),
              T(
                `$${poly([1, 'm^2'], [rr - p, 'm'], [-p * rr - q * q, ''])}>0$ — yechib, $[-10; 10]$ dagi butun sonlarni sanang.`,
                `$${poly([1, 'm^2'], [rr - p, 'm'], [-p * rr - q * q, ''])}>0$ — решите и посчитайте целые числа из $[-10; 10]$.`,
                `$${poly([1, 'm^2'], [rr - p, 'm'], [-p * rr - q * q, ''])}>0$ — solve it and count the integers in $[-10, 10]$.`,
              ),
            ],
            `[(m != ${p} and ${q * q}-(m${sN(-p)})*(m${sN(rr)})<0) for m in [${ms.join(',')}]].count(True)`,
          );
        }
      }
      const k = r.int(2, 6);
      const c1 = r.nz(-9, 9);
      const c2 = r.int(0, 1) === 1 ? c1 : -c1;
      const none = r.int(0, 1) === 1;
      // a = k: kx+ky=c1, kx+ky=c2 → infinite iff c1 = c2; a = -k: infinite iff c2 = -c1
      const infA = c2 === c1 ? k : -k;
      const ans = none ? -infA : infA;
      const sys = `\\begin{cases} ax+${k}y=${c1} \\\\ ${k}x+ay=${c2} \\end{cases}`;
      return num(
        none
          ? T(
              `$a$ ning qanday qiymatida $${sys}$ sistema yechimga ega emas?`,
              `При каком значении $a$ система $${sys}$ не имеет решений?`,
              `For which $a$ does the system $${sys}$ have no solutions?`,
            )
          : T(
              `$a$ ning qanday qiymatida $${sys}$ sistema cheksiz ko'p yechimga ega?`,
              `При каком значении $a$ система $${sys}$ имеет бесконечно много решений?`,
              `For which $a$ does the system $${sys}$ have infinitely many solutions?`,
            ),
        ans,
        [
          T(
            `Yagona yechim bo'lmasligi uchun $\\frac a${k}=\\frac ${k}a$, ya'ni $a^2=${k * k}$, $a=\\pm${k}$.`,
            `Решение не единственно, если $\\frac a${k}=\\frac ${k}a$, т.е. $a^2=${k * k}$, $a=\\pm${k}$.`,
            `The solution is not unique when $\\frac a${k}=\\frac ${k}a$, i.e. $a^2=${k * k}$, $a=\\pm${k}$.`,
          ),
          T(
            `$a=${k}$: $${k}x+${k}y=${c1}$ va $${k}x+${k}y=${c2}$ — ${c1 === c2 ? "bir xil tenglama (cheksiz ko'p yechim)" : "zid tenglamalar (yechim yo'q)"}.`,
            `$a=${k}$: $${k}x+${k}y=${c1}$ и $${k}x+${k}y=${c2}$ — ${c1 === c2 ? 'одно и то же уравнение (бесконечно много решений)' : 'противоречивые уравнения (решений нет)'}.`,
            `$a=${k}$: $${k}x+${k}y=${c1}$ and $${k}x+${k}y=${c2}$ — ${c1 === c2 ? 'the same equation (infinitely many solutions)' : 'contradictory equations (no solutions)'}.`,
          ),
          T(
            `$a=-${k}$: $-${k}x+${k}y=${c1}$ va $${k}x-${k}y=${c2}$ — ${c2 === -c1 ? "bir xil tenglama (cheksiz ko'p yechim)" : "zid tenglamalar (yechim yo'q)"}. Javob: $a=${ans}$.`,
            `$a=-${k}$: $-${k}x+${k}y=${c1}$ и $${k}x-${k}y=${c2}$ — ${c2 === -c1 ? 'одно и то же уравнение (бесконечно много решений)' : 'противоречивые уравнения (решений нет)'}. Ответ: $a=${ans}$.`,
            `$a=-${k}$: $-${k}x+${k}y=${c1}$ and $${k}x-${k}y=${c2}$ — ${c2 === -c1 ? 'the same equation (infinitely many solutions)' : 'contradictory equations (no solutions)'}. Answer: $a=${ans}$.`,
          ),
        ],
        [
          T(
            `Koeffitsiyentlar proporsional bo'lsa, yagona yechim yo'q: $\\frac a${k}=\\frac ${k}a$.`,
            `Решение не единственно, когда коэффициенты пропорциональны: $\\frac a${k}=\\frac ${k}a$.`,
            `The solution is not unique when the coefficients are proportional: $\\frac a${k}=\\frac ${k}a$.`,
          ),
          T(
            `$a^2=${k * k}$, ya'ni $a=\\pm${k}$; har birida tenglamalarni yozib, ozod hadlar $${c1}$ va $${c2}$ ni solishtiring.`,
            `$a^2=${k * k}$, т. е. $a=\\pm${k}$; для каждого запишите уравнения и сравните свободные члены $${c1}$ и $${c2}$.`,
            `$a^2=${k * k}$, i.e. $a=\\pm${k}$; for each write out the equations and compare the constants $${c1}$ and $${c2}$.`,
          ),
          T(
            `$a=${k}$ da ikkala tenglama $${k}x+${k}y$ ga ega; $a=-${k}$ da ikkinchisini $-1$ ga ko'paytiring.`,
            `При $a=${k}$ в обоих уравнениях $${k}x+${k}y$; при $a=-${k}$ умножьте второе на $-1$.`,
            `At $a=${k}$ both equations have $${k}x+${k}y$; at $a=-${k}$ multiply the second by $-1$.`,
          ),
        ],
        `[v for v in solve(a**2-${k * k},a) if v*${pN(c2)}-${k}*${pN(c1)} ${none ? '!=' : '=='} 0][0]`,
      );
    },
  },
};

export const dts9Skills: SkillDef[] = [polynomials, parameters];
