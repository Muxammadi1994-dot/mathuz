/** SAT Advanced Math: additional task kinds (see SkillDef.extra). Every answer is re-computed by SymPy. */
import {
  H,
  O,
  S,
  T,
  cv,
  dot,
  frac,
  fracPlain,
  gcd,
  mc,
  num,
  plot,
  poly,
  sN,
  withFig,
  xy,
  type Draft,
  type Extra,
  type Rng,
} from './kit';

const pn = (n: number) => (n < 0 ? `(${n})` : String(n));
const lin = (a: number, b: number, v = 'x') => poly([a, v], [b, '']);
const quad = (a: number, b: number, c: number, v = 'x') => poly([a, `${v}^2`], [b, v], [c, '']);
/** (x - h) as text, x² when h = 0 */
const br = (h: number, v = 'x') => (h === 0 ? v : `(${lin(1, -h, v)})`);
const EQUIV = (e: string) =>
  T(
    `Quyidagilardan qaysi biri $${e}$ ifodaga teng kuchli?`,
    `Какое выражение тождественно равно $${e}$?`,
    `Which expression is equivalent to $${e}$?`,
  );

// ───────────────────────────── equivalent expressions ─────────────────────────────

function commonFactor(r: Rng): Draft {
  const g = r.int(2, 6);
  const a = r.int(2, 7);
  const b = r.nz(-7, 7);
  const n = r.int(3, 5);
  const m = r.int(1, n - 1);
  if (gcd(a, b) > 1 || Math.abs(b) === 1) return commonFactor(r);
  const p = (k: number) => (k === 1 ? 'x' : `x^{${k}}`);
  const e = poly([g * a, p(n)], [g * b, p(m)]);
  const F = (k: number, c: number, d: number, q: number) =>
    `$${k}${p(m)}(${poly([c, p(q)], [d, ''])})$`;
  return mc(
    EQUIV(e),
    F(g, a, b, n - m),
    [
      F(g, a, -b, n - m),
      F(g, a, g * b, n - m),
      `$${g}${p(m)}(${poly([a, p(n)], [b, ''])})$`,
      F(g * a, 1, b, n - m),
    ],
    [
      T(
        `Umumiy ko'paytuvchi: $${g}${p(m)}$.`,
        `Общий множитель: $${g}${p(m)}$.`,
        `The common factor is $${g}${p(m)}$.`,
      ),
      S(`$${e} = ${g}${p(m)}(${poly([a, p(n - m)], [b, ''])})$`),
    ],
    H(
      T(
        `Ikkala hadda qatnashgan eng katta ko'paytuvchi qaysi?`,
        `Какой наибольший множитель есть в обоих членах?`,
        `What is the largest factor shared by both terms?`,
      ),
      T(
        `$x$ ning kichik darajasi qavsdan chiqadi, qolganida darajalar ayriladi.`,
        `За скобку выносится меньшая степень $x$, показатели вычитаются.`,
        `Take out the smaller power of $x$ and subtract exponents.`,
      ),
      T(
        `Javobni qavsni ochib tekshiring.`,
        `Проверьте ответ, раскрыв скобки.`,
        `Check by distributing.`,
      ),
    ),
    `(${g * a}*x**${n} + (${g * b})*x**${m}).subs(x, 2)`,
    String(g * a * 2 ** n + g * b * 2 ** m),
  );
}

function polyDiff(r: Rng): Draft {
  const [a, b, c] = [r.int(3, 9), r.nz(-9, 9), r.nz(-9, 9)];
  const [d, e, f] = [r.int(1, a - 1), r.nz(-9, 9), r.nz(-9, 9)];
  if (b === e || c === f || b + e === 0 || c + f === 0) return polyDiff(r);
  const t = `(${quad(a, b, c)}) - (${quad(d, e, f)})`;
  return mc(
    EQUIV(t),
    `$${quad(a - d, b - e, c - f)}$`,
    [
      `$${quad(a - d, b + e, c + f)}$`,
      `$${quad(a - d, b + e, c - f)}$`,
      `$${quad(a + d, b - e, c - f)}$`,
      `$${quad(a - d, b - e, c + f)}$`,
    ],
    [
      T(
        `Ikkinchi qavsdagi hamma hadning ishorasi o'zgaradi: $${quad(a, b, c)}${poly([-d, 'x^2'], [-e, 'x'], [-f, '']).replace(/^-/, ' - ')}$.`,
        `У всех членов второй скобки меняется знак: $${quad(a, b, c)}${poly([-d, 'x^2'], [-e, 'x'], [-f, '']).replace(/^-/, ' - ')}$.`,
        `Change the sign of every term in the second parentheses: $${quad(a, b, c)}${poly([-d, 'x^2'], [-e, 'x'], [-f, '']).replace(/^-/, ' - ')}$.`,
      ),
      S(`$${quad(a - d, b - e, c - f)}$`),
    ],
    H(
      T(
        `Minus ikkinchi qavsdagi har bir hadga tegishli.`,
        `Минус относится к каждому члену второй скобки.`,
        `The minus sign applies to every term in the second parentheses.`,
      ),
      T(
        `$x^2$ larni, $x$ larni va sonlarni alohida jamlang.`,
        `Отдельно сложите $x^2$, $x$ и числа.`,
        `Combine the $x^2$ terms, the $x$ terms and the constants separately.`,
      ),
      S(`$${a}x^2 - ${cv(d, 'x^2')} = ${cv(a - d, 'x^2')}$`),
    ),
    `(${a}*x**2 + (${b})*x + (${c}) - (${d}*x**2 + (${e})*x + (${f}))).subs(x, 10)`,
    String((a - d) * 100 + (b - e) * 10 + c - f),
  );
}

function radicalPower(r: Rng): Draft {
  const n = r.pick([3, 4, 5, 6, 7]);
  const p = r.int(2, 11);
  const k = r.int(1, 3);
  if (gcd(p, n) > 1 || p < 2) return radicalPower(r);
  // x^k · (x^p)^(1/n) = x^{(kn + p)/n}
  const N = k * n + p;
  const X = k === 1 ? 'x' : `x^{${k}}`;
  const pw = (a: number, b: number) =>
    gcd(a, b) === b ? `$x^{${a / b}}$` : `$x^{\\frac{${a / gcd(a, b)}}{${b / gcd(a, b)}}}$`;
  return mc(
    T(
      `$x > 0$ bo'lsa, qaysi ifoda $${X}\\sqrt[${n}]{x^{${p}}}$ ga teng kuchli?`,
      `Какое выражение тождественно равно $${X}\\sqrt[${n}]{x^{${p}}}$ при $x > 0$?`,
      `Which expression is equivalent to $${X}\\sqrt[${n}]{x^{${p}}}$, where $x > 0$?`,
    ),
    pw(N, n),
    [pw(k * p, n), pw(k * p + n, p), pw(k + p, n), pw(p, n), pw(N + 1, n)],
    [
      S(`$\\sqrt[${n}]{x^{${p}}} = x^{\\frac{${p}}{${n}}}$`),
      T(
        `Ko'paytirganda darajalar qo'shiladi: $${k} + \\frac{${p}}{${n}} = \\frac{${N}}{${n}}$.`,
        `При умножении показатели складываются: $${k} + \\frac{${p}}{${n}} = \\frac{${N}}{${n}}$.`,
        `When multiplying powers, add the exponents: $${k} + \\frac{${p}}{${n}} = \\frac{${N}}{${n}}$.`,
      ),
    ],
    H(
      T(
        `Ildizni kasr daraja ko'rinishida yozing.`,
        `Запишите корень как степень с дробным показателем.`,
        `Write the radical as a fractional exponent.`,
      ),
      S(`$\\sqrt[n]{x^m} = x^{\\frac{m}{n}}$, $x^a\\cdot x^b = x^{a+b}$`),
      S(`$${k} + \\frac{${p}}{${n}}$`),
    ),
    `${k} + Rational(${p}, ${n})`,
    fracPlain(N, n),
  );
}

function rationalSum(r: Rng): Draft {
  const a = r.int(1, 6);
  const b = r.nz(-6, 6);
  const p = r.int(2, 7);
  const q = r.int(2, 7);
  if (a === b || p === q) return rationalSum(r);
  // p/(x+a) + q/(x+b)
  const D = `(${lin(1, a)})(${lin(1, b)})`;
  const F = (c: number, d: number, den = D) => `$\\frac{${lin(c, d)}}{${den}}$`;
  return mc(
    EQUIV(`\\frac{${p}}{${lin(1, a)}} + \\frac{${q}}{${lin(1, b)}}`),
    F(p + q, p * b + q * a),
    [
      F(p + q, p * a + q * b),
      `$\\frac{${p + q}}{${D}}$`,
      `$\\frac{${p + q}}{${lin(2, a + b)}}$`,
      F(p + q, p + q),
    ],
    [
      T(`Umumiy maxraj: $${D}$.`, `Общий знаменатель: $${D}$.`, `Common denominator: $${D}$.`),
      S(
        `$\\frac{${p}(${lin(1, b)}) + ${q}(${lin(1, a)})}{${D}} = \\frac{${lin(p + q, p * b + q * a)}}{${D}}$`,
      ),
    ],
    H(
      T(
        `Kasrlarni umumiy maxrajga keltiring; maxrajlarni qo'shib bo'lmaydi.`,
        `Приведите к общему знаменателю; складывать знаменатели нельзя.`,
        `Use a common denominator; never add the denominators.`,
      ),
      T(
        `Birinchi kasr $${lin(1, b)}$ ga, ikkinchisi $${lin(1, a)}$ ga kengaytiriladi.`,
        `Первую дробь домножаем на $${lin(1, b)}$, вторую — на $${lin(1, a)}$.`,
        `Multiply the first fraction by $${lin(1, b)}$ and the second by $${lin(1, a)}$, top and bottom.`,
      ),
      S(`$${p}(${lin(1, b)}) + ${q}(${lin(1, a)})$`),
    ),
    `(${p}/(x + ${a}) + ${q}/(x + (${b}))).subs(x, 10)`,
    fracPlain(p * (10 + b) + q * (10 + a), (10 + a) * (10 + b)),
  );
}

function smallestFactor(r: Rng): Draft {
  const a = r.int(3, 16);
  const b = a + r.int(1, 10);
  const k = r.int(2, 5);
  return num(
    T(
      `$${cv(k, 'x^3')} + ${k * (a + b)}x^2 + ${k * a * b}x$ ifodaning ko'paytuvchilaridan biri $x + b$, bu yerda $b$ — musbat o'zgarmas son. $b$ ning mumkin bo'lgan eng kichik qiymati nechaga teng?`,
      `Один из множителей выражения $${cv(k, 'x^3')} + ${k * (a + b)}x^2 + ${k * a * b}x$ равен $x + b$, где $b$ — положительная постоянная. Каково наименьшее возможное значение $b$?`,
      `One of the factors of $${cv(k, 'x^3')} + ${k * (a + b)}x^2 + ${k * a * b}x$ is $x + b$, where $b$ is a positive constant. What is the smallest possible value of $b$?`,
    ),
    a,
    [
      S(`$${k}x(x^2 + ${a + b}x + ${a * b})$`),
      T(
        `Ko'paytmasi $${a * b}$, yig'indisi $${a + b}$ bo'lgan sonlar: ${a} va ${b}.`,
        `Числа с произведением $${a * b}$ и суммой $${a + b}$: ${a} и ${b}.`,
        `Two numbers with product $${a * b}$ and sum $${a + b}$: ${a} and ${b}.`,
      ),
      S(`$${k}x(x + ${a})(x + ${b})$, $b = ${a}$`),
    ],
    H(
      T(
        `Avval umumiy ko'paytuvchini qavsdan chiqaring.`,
        `Сначала вынесите общий множитель.`,
        `Factor out the common factor first.`,
      ),
      S(`$${k}x(x^2 + ${a + b}x + ${a * b})$`),
      T(
        `Ko'paytmasi ${a * b}, yig'indisi ${a + b} bo'lgan ikki sonni toping va kichigini oling.`,
        `Найдите два числа с произведением ${a * b} и суммой ${a + b}, возьмите меньшее.`,
        `Find two numbers with product ${a * b} and sum ${a + b}, then take the smaller.`,
      ),
    ),
    `min(solve(x**2 - ${a + b}*x + ${a * b}, x))`,
  );
}

function identityAB(r: Rng): Draft {
  const a = r.int(2, 7);
  const m = r.int(2, 7);
  const p = r.int(2, 6);
  const b = r.int(2, 9);
  const c = r.int(2, 8);
  // (ax + m)(p x² − b x + c) = apx³ + (mp − ab)x² + (ac − mb)x + mc
  const E2 = m * p - a * b;
  const E1 = a * c - m * b;
  if (E2 === 0 || E1 === 0) return identityAB(r);
  const right = poly([a * p, 'x^3'], [E2, 'x^2'], [E1, 'x'], [m * c, '']);
  return num(
    T(
      `$(ax + ${m})(${p}x^2 - bx + ${c}) = ${right}$ tenglik barcha $x$ uchun to'g'ri, $a$ va $b$ — o'zgarmas sonlar. $ab$ ning qiymati nechaga teng?`,
      `Равенство $(ax + ${m})(${p}x^2 - bx + ${c}) = ${right}$ верно при всех $x$, где $a$ и $b$ — постоянные. Чему равно $ab$?`,
      `The equation $(ax + ${m})(${p}x^2 - bx + ${c}) = ${right}$ is true for all $x$, where $a$ and $b$ are constants. What is the value of $ab$?`,
    ),
    a * b,
    [
      T(
        `$x^2$ oldidagi koeffitsiyentlarni tenglaymiz: chapda $${m}\\cdot ${p} - ab$.`,
        `Приравниваем коэффициенты при $x^2$: слева $${m}\\cdot ${p} - ab$.`,
        `Compare the $x^2$ coefficients: on the left it is $${m}\\cdot ${p} - ab$.`,
      ),
      S(`$${m * p} - ab = ${E2} \\Rightarrow ab = ${a * b}$`),
    ],
    H(
      T(
        `Tenglik barcha $x$ uchun to'g'ri — mos koeffitsiyentlar teng.`,
        `Равенство верно при всех $x$ — соответствующие коэффициенты равны.`,
        `If it is true for all $x$, matching coefficients are equal.`,
      ),
      T(
        `$ab$ ko'paytma qaysi daraja oldida paydo bo'ladi?`,
        `При какой степени появляется произведение $ab$?`,
        `In front of which power does the product $ab$ appear?`,
      ),
      S(`$x^2$: $${m}\\cdot ${p} - ab = ${E2}$`),
    ),
    `solve(${m * p} - y - (${E2}), y)[0]`,
  );
}

function remainderForm(r: Rng): Draft {
  const q = r.int(2, 7);
  const a = r.nz(-6, 6);
  const t = r.nz(-9, 9);
  const s = r.nz(-15, 15);
  // q x² + (qa + t) x + (ta + s) over (x + a) = qx + t + s/(x + a)
  const B = q * a + t;
  const C = t * a + s;
  if (B === 0 || C === 0) return remainderForm(r);
  return num(
    T(
      `$\\frac{${quad(q, B, C)}}{${lin(1, a)}} = ${cv(q, 'x')} + p + \\frac{k}{${lin(1, a)}}$ tenglik $x \\ne ${-a}$ bo'lgan barcha $x$ uchun to'g'ri, $p$ va $k$ — o'zgarmas sonlar. $k$ nechaga teng?`,
      `Равенство $\\frac{${quad(q, B, C)}}{${lin(1, a)}} = ${cv(q, 'x')} + p + \\frac{k}{${lin(1, a)}}$ верно при всех $x \\ne ${-a}$, где $p$ и $k$ — постоянные. Чему равно $k$?`,
      `The equation $\\frac{${quad(q, B, C)}}{${lin(1, a)}} = ${cv(q, 'x')} + p + \\frac{k}{${lin(1, a)}}$ is true for all $x \\ne ${-a}$, where $p$ and $k$ are constants. What is the value of $k$?`,
    ),
    s,
    [
      T(
        `Ikkala tomonni $${lin(1, a)}$ ga ko'paytiramiz: $${quad(q, B, C)} = (${cv(q, 'x')} + p)(${lin(1, a)}) + k$.`,
        `Умножаем на $${lin(1, a)}$: $${quad(q, B, C)} = (${cv(q, 'x')} + p)(${lin(1, a)}) + k$.`,
        `Multiply by $${lin(1, a)}$: $${quad(q, B, C)} = (${cv(q, 'x')} + p)(${lin(1, a)}) + k$.`,
      ),
      T(
        `$x = ${-a}$ qo'yamiz, qavs nolga aylanadi: $k = ${q}\\cdot ${pn(-a)}^2 ${B < 0 ? '-' : '+'} ${Math.abs(B)}\\cdot ${pn(-a)} ${C < 0 ? '-' : '+'} ${Math.abs(C)} = ${s}$.`,
        `Подставим $x = ${-a}$, скобка обращается в ноль: $k = ${q}\\cdot ${pn(-a)}^2 ${B < 0 ? '-' : '+'} ${Math.abs(B)}\\cdot ${pn(-a)} ${C < 0 ? '-' : '+'} ${Math.abs(C)} = ${s}$.`,
        `Substitute $x = ${-a}$, which makes the factor zero: $k = ${q}\\cdot ${pn(-a)}^2 ${B < 0 ? '-' : '+'} ${Math.abs(B)}\\cdot ${pn(-a)} ${C < 0 ? '-' : '+'} ${Math.abs(C)} = ${s}$.`,
      ),
    ],
    H(
      T(
        `$k$ — bo'lishdagi qoldiq.`,
        `$k$ — остаток от деления.`,
        `$k$ is the remainder of the division.`,
      ),
      T(
        `Qoldiqni topish uchun suratga maxrajni nolga aylantiradigan $x$ ni qo'ying.`,
        `Чтобы найти остаток, подставьте в числитель $x$, при котором знаменатель равен нулю.`,
        `To find the remainder, substitute the $x$ that makes the denominator zero into the numerator.`,
      ),
      S(`$x = ${-a}$`),
    ),
    `(${q}*x**2 + (${B})*x + (${C})).subs(x, ${-a})`,
  );
}

function expoSquares(r: Rng): Draft {
  const s = r.int(2, 6);
  const d = r.int(2, 9);
  if (s === d) return expoSquares(r);
  const n = s * d;
  return num(
    T(
      `$\\frac{x^{a^2}}{x^{b^2}} = x^{${n}}$, $x > 1$ va $a + b = ${s}$ bo'lsa, $a - b$ ning qiymati nechaga teng?`,
      `Если $\\frac{x^{a^2}}{x^{b^2}} = x^{${n}}$, $x > 1$ и $a + b = ${s}$, чему равно $a - b$?`,
      `If $\\frac{x^{a^2}}{x^{b^2}} = x^{${n}}$, $x > 1$, and $a + b = ${s}$, what is the value of $a - b$?`,
    ),
    d,
    [
      S(`$x^{a^2 - b^2} = x^{${n}} \\Rightarrow a^2 - b^2 = ${n}$`),
      S(`$(a + b)(a - b) = ${n}$`),
      S(`$a - b = \\frac{${n}}{${s}} = ${d}$`),
    ],
    H(
      T(
        `Bo'lishda darajalar ayriladi.`,
        `При делении показатели вычитаются.`,
        `When dividing powers, subtract the exponents.`,
      ),
      S(`$a^2 - b^2 = ${n}$`),
      S(`$a^2 - b^2 = (a + b)(a - b)$`),
    ),
    `solve(${s}*y - ${n}, y)[0]`,
  );
}

function partialFractions(r: Rng): Draft {
  const p = r.int(1, 7);
  const q = r.int(1, 7);
  const a = r.int(2, 9);
  const b = r.nz(-6, 9);
  // a/(x − p) + b/(x + q) = ((a + b)x + (aq − bp))/((x − p)(x + q))
  const A = a + b;
  const B = a * q - b * p;
  if (A === 0 || B === 0 || p === q || a === b) return partialFractions(r);
  return num(
    T(
      `$\\frac{a}{x - ${p}} + \\frac{b}{x + ${q}} = \\frac{${lin(A, B)}}{(x - ${p})(x + ${q})}$ tenglik $x \\ne ${p}$ va $x \\ne ${-q}$ bo'lgan barcha $x$ uchun to'g'ri, $a$ va $b$ — o'zgarmas sonlar. $a$ ning qiymati nechaga teng?`,
      `Равенство $\\frac{a}{x - ${p}} + \\frac{b}{x + ${q}} = \\frac{${lin(A, B)}}{(x - ${p})(x + ${q})}$ верно при всех $x \\ne ${p}$, $x \\ne ${-q}$, где $a$ и $b$ — постоянные. Чему равно $a$?`,
      `The equation $\\frac{a}{x - ${p}} + \\frac{b}{x + ${q}} = \\frac{${lin(A, B)}}{(x - ${p})(x + ${q})}$ is true for all $x \\ne ${p}$ and $x \\ne ${-q}$, where $a$ and $b$ are constants. What is the value of $a$?`,
    ),
    a,
    [
      S(`$a(x + ${q}) + b(x - ${p}) = ${lin(A, B)}$`),
      T(
        `$x = ${p}$ da $b$ li had yo'qoladi: $${p + q}a = ${A * p + B}$.`,
        `При $x = ${p}$ член с $b$ исчезает: $${p + q}a = ${A * p + B}$.`,
        `At $x = ${p}$ the $b$-term vanishes: $${p + q}a = ${A * p + B}$.`,
      ),
      S(`$a = ${a}$`),
    ],
    H(
      T(
        `Chap tomonni umumiy maxrajga keltirib, suratlarni tenglang.`,
        `Приведите левую часть к общему знаменателю и приравняйте числители.`,
        `Put the left side over a common denominator and equate numerators.`,
      ),
      S(`$a(x + ${q}) + b(x - ${p}) = ${lin(A, B)}$`),
      T(
        `$b$ li hadni nolga aylantiradigan $x$ ni qo'ying.`,
        `Подставьте $x$, при котором член с $b$ равен нулю.`,
        `Substitute the $x$ that makes the $b$-term zero.`,
      ),
    ),
    `(${A}*${p} + (${B}))/Rational(${p + q}, 1)`,
  );
}

// ───────────────────────────── nonlinear equations and systems ─────────────────────────────

function squareRoots(r: Rng): Draft {
  const h = r.int(1, 9);
  const s = r.int(h + 1, 14);
  const pos = r.int(0, 1) === 0;
  const ans = pos ? h + s : h - s;
  return num(
    T(
      `$(x - ${h})^2 = ${s * s}$ tenglamaning ${pos ? 'musbat' : 'manfiy'} yechimi qaysi?`,
      `Каково ${pos ? 'положительное' : 'отрицательное'} решение уравнения $(x - ${h})^2 = ${s * s}$?`,
      `What is the ${pos ? 'positive' : 'negative'} solution to the equation $(x - ${h})^2 = ${s * s}$?`,
    ),
    ans,
    [
      S(`$x - ${h} = \\pm ${s}$`),
      S(`$x = ${h + s}$, $x = ${h - s}$`),
      T(
        `So'ralgani: $${ans}$.`,
        `Нужное решение: $${ans}$.`,
        `The requested solution is $${ans}$.`,
      ),
    ],
    H(
      T(
        `Kvadrat ildiz chiqarganda ikki holat bor: $+$ va $-$.`,
        `При извлечении корня два случая: $+$ и $-$.`,
        `Taking the square root gives two cases: $+$ and $-$.`,
      ),
      S(`$x - ${h} = \\pm\\sqrt{${s * s}}$`),
      T(
        `Ikkala yechimni topib, ${pos ? 'musbatini' : 'manfiysini'} tanlang.`,
        `Найдите оба решения и выберите ${pos ? 'положительное' : 'отрицательное'}.`,
        `Find both solutions and choose the ${pos ? 'positive' : 'negative'} one.`,
      ),
    ),
    `${pos ? 'max' : 'min'}(solve((x - ${h})**2 - ${s * s}, x))`,
  );
}

function absSum(r: Rng): Draft {
  const a = r.pick([1, 1, 2, 3]);
  const c = r.int(2, 9);
  const k = r.nz(-6, 9);
  const h = a * k;
  const d = a * c;
  // |ax − h| = d → x = k ± c
  const [x1, x2] = [k + c, k - c];
  if (x1 === 0 || x2 === 0) return absSum(r);
  const E = `|${lin(a, -h)}| = ${d}$`;
  const P = (u: number, v: number) => `$${u}$, $${v}$`;
  return mc(
    T(
      `$${E} tenglamaning barcha yechimlari qaysi javobda?`,
      `В каком варианте указаны все решения уравнения $${E}?`,
      `What are all the solutions to the equation $${E}?`,
    ),
    P(x2, x1),
    [P(-x1, x1), P(-x1, -x2 === -x1 ? x2 + 1 : -x2), `$${x1}$`, `$${x2}$`],
    [
      S(`$${lin(a, -h)} = ${d}$ $\\Rightarrow$ $x = ${x1}$`),
      S(`$${lin(a, -h)} = -${d}$ $\\Rightarrow$ $x = ${x2}$`),
    ],
    H(
      T(
        `Moduli $${d}$ ga teng ikkita son bor.`,
        `Есть два числа, модуль которых равен $${d}$.`,
        `Two numbers have an absolute value of $${d}$.`,
      ),
      S(`$${lin(a, -h)} = ${d}$, $${lin(a, -h)} = -${d}$`),
      T(`Har birini alohida yeching.`, `Решите каждое отдельно.`, `Solve each one separately.`),
    ),
    `Rational(${h} + ${d}, ${a})*100 + Rational(${h} - ${d}, ${a})`,
    String(x1 * 100 + x2),
  );
}

function vietaSum(r: Rng): Draft {
  const a = r.int(2, 6);
  const b = r.nz(-19, 19);
  const c = -r.int(1, 15);
  if (Math.abs(b) < 3 || gcd(gcd(a, b), c) > 1) return vietaSum(r);
  const prod = r.int(0, 1) === 0;
  const [n, d] = prod ? [c, a] : [-b, a];
  return num(
    T(
      `$${quad(a, b, c)} = 0$ tenglama yechimlarining ${prod ? "ko'paytmasi" : "yig'indisi"} nechaga teng?`,
      `Чему ${prod ? 'равно произведение' : 'равна сумма'} решений уравнения $${quad(a, b, c)} = 0$?`,
      `What is the ${prod ? 'product' : 'sum'} of the solutions to the equation $${quad(a, b, c)} = 0$?`,
    ),
    n / d,
    [
      T(
        `Diskriminant musbat, demak ikkita haqiqiy yechim bor; ularni topish shart emas.`,
        `Дискриминант положителен, решений два; находить их не нужно.`,
        `The discriminant is positive, so there are two real solutions; you do not need to find them.`,
      ),
      prod
        ? S(`$x_1 x_2 = \\frac{c}{a} = ${frac(n, d)}$`)
        : S(`$x_1 + x_2 = -\\frac{b}{a} = ${frac(n, d)}$`),
    ],
    H(
      T(
        `Viyet teoremasini eslang.`,
        `Вспомните теорему Виета.`,
        `Use the relationship between the solutions and the coefficients.`,
      ),
      prod ? S(`$x_1 x_2 = \\frac{c}{a}$`) : S(`$x_1 + x_2 = -\\frac{b}{a}$`),
      S(`$a = ${a}$, $b = ${b}$, $c = ${c}$`),
    ),
    prod
      ? `(lambda s: s[0]*s[1])(solve(${a}*x**2 + (${b})*x + (${c}), x))`
      : `(lambda s: s[0] + s[1])(solve(${a}*x**2 + (${b})*x + (${c}), x))`,
    fracPlain(n, d),
  );
}

function radicalEq(r: Rng): Draft {
  // sqrt(x + a) = x − b, x − b = s ≥ 0, other root of the squared equation is extraneous
  const s = r.int(2, 7);
  const b = r.nz(-5, 6);
  const x = s + b;
  const a = s * s - x;
  // x² − (2b + 1)x + b² − a = 0, other root:
  const o = 2 * b + 1 - x;
  if (a === 0 || o - b >= 0 || x === 0) return radicalEq(r);
  return num(
    T(
      `$\\sqrt{${lin(1, a)}} = ${lin(1, -b)}$ tenglamaning yechimi qaysi?`,
      `Каково решение уравнения $\\sqrt{${lin(1, a)}} = ${lin(1, -b)}$?`,
      `What is the solution to the equation $\\sqrt{${lin(1, a)}} = ${lin(1, -b)}$?`,
    ),
    x,
    [
      S(`$${lin(1, a)} = (${lin(1, -b)})^2$`),
      S(`$${quad(1, -(2 * b + 1), b * b - a)} = 0 \\Rightarrow x = ${x}$, $x = ${o}$`),
      T(
        `$x = ${o}$ da o'ng tomon $${o - b}$ manfiy, ildiz esa manfiy bo'lmaydi — bu chet ildiz. Javob: $${x}$.`,
        `При $x = ${o}$ правая часть $${o - b}$ отрицательна, а корень — нет: посторонний корень. Ответ: $${x}$.`,
        `At $x = ${o}$ the right side is $${o - b}$, which is negative, but a square root is not: that solution is extraneous. The solution is $${x}$.`,
      ),
    ],
    H(
      T(
        `Ikkala tomonni kvadratga oshiring.`,
        `Возведите обе части в квадрат.`,
        `Square both sides.`,
      ),
      S(`$${lin(1, a)} = (${lin(1, -b)})^2$`),
      T(
        `Topilgan ikkala sonni dastlabki tenglamaga qo'yib tekshiring.`,
        `Оба числа проверьте в исходном уравнении.`,
        `Check both numbers in the original equation.`,
      ),
    ),
    `(lambda s: [t for t in s if t - (${b}) >= 0][0])(solve(x + (${a}) - (x - (${b}))**2, x))`,
  );
}

function rationalEq(r: Rng): Draft {
  // k/(x − a) = m/(x − b)  one solution
  const x = r.nz(-9, 12);
  const u = r.nz(-6, 6);
  const v = r.nz(-6, 6);
  const t = r.int(1, 4);
  const k = t * u;
  const m = t * v;
  const a = x - u;
  const b = x - v;
  if (u === v || a === 0 || b === 0 || k < 0 || m < 0) return rationalEq(r);
  return num(
    T(
      `$\\frac{${k}}{${lin(1, -a)}} = \\frac{${m}}{${lin(1, -b)}}$ tenglamaning yechimi qaysi?`,
      `Каково решение уравнения $\\frac{${k}}{${lin(1, -a)}} = \\frac{${m}}{${lin(1, -b)}}$?`,
      `What is the solution to the equation $\\frac{${k}}{${lin(1, -a)}} = \\frac{${m}}{${lin(1, -b)}}$?`,
    ),
    x,
    [
      S(`$${k === 1 ? '' : k}(${lin(1, -b)}) = ${m === 1 ? '' : m}(${lin(1, -a)})$`),
      S(`$${lin(k, -k * b)} = ${lin(m, -m * a)}$`),
      S(`$${cv(k - m, 'x')} = ${k * b - m * a} \\Rightarrow x = ${x}$`),
      T(
        `Maxrajlar nolga aylanmaydi, yechim to'g'ri keladi.`,
        `Знаменатели не обращаются в ноль, решение подходит.`,
        `Neither denominator is zero, so the solution is valid.`,
      ),
    ],
    H(
      T(
        `Proporsiya: krest-nakrest ko'paytiring.`,
        `Пропорция: перемножьте крест-накрест.`,
        `It is a proportion: cross multiply.`,
      ),
      S(`$${k}(${lin(1, -b)}) = ${m}(${lin(1, -a)})$`),
      T(
        `Oxirida maxraj nol bo'lmasligini tekshiring.`,
        `В конце проверьте, что знаменатель не равен нулю.`,
        `Finally, check that no denominator is zero.`,
      ),
    ),
    `solve(${k}/(x - (${a})) - ${m}/(x - (${b})), x)[0]`,
  );
}

const FORMULAS: {
  f: string;
  v: string;
  ok: string;
  bad: string[];
  what: [string, string, string];
  ver: string;
  val: string;
}[] = [
  {
    f: 'E = \\frac{1}{2}mv^2',
    v: 'm',
    ok: 'm = \\frac{2E}{v^2}',
    bad: ['m = \\frac{E}{2v^2}', 'm = 2Ev^2', 'm = \\frac{v^2}{2E}'],
    what: [
      'kinetik energiya $E$, massa $m$ va tezlik $v$',
      'кинетическую энергию $E$, массу $m$ и скорость $v$',
      'the kinetic energy $E$, the mass $m$, and the speed $v$ of an object',
    ],
    ver: 'solve(10 - Rational(1, 2)*m*4, m)[0]',
    val: '5',
  },
  {
    f: 'A = P(1 + rt)',
    v: 'r',
    ok: 'r = \\frac{A - P}{Pt}',
    bad: ['r = \\frac{A - 1}{Pt}', 'r = \\frac{A}{Pt} - P', 'r = \\frac{Pt}{A - P}'],
    what: [
      "yig'ilgan summa $A$, boshlang'ich summa $P$, stavka $r$ va vaqt $t$",
      'накопленную сумму $A$, начальную сумму $P$, ставку $r$ и время $t$',
      'the final amount $A$, the principal $P$, the interest rate $r$, and the time $t$',
    ],
    ver: 'solve(30 - 10*(1 + 4*r), r)[0]',
    val: '1/2',
  },
  {
    f: 'S = 2\\pi r^2 + 2\\pi rh',
    v: 'h',
    ok: 'h = \\frac{S}{2\\pi r} - r',
    bad: [
      'h = \\frac{S}{2\\pi r} + r',
      'h = \\frac{S - r}{2\\pi r}',
      'h = S - 2\\pi r^2 - 2\\pi r',
    ],
    what: [
      "silindrning to'la sirti $S$, radiusi $r$ va balandligi $h$",
      'полную поверхность $S$, радиус $r$ и высоту $h$ цилиндра',
      'the surface area $S$, the radius $r$, and the height $h$ of a right circular cylinder',
    ],
    ver: 'solve(20*pi - 2*pi*4 - 4*pi*h, h)[0]',
    val: '3',
  },
  {
    f: 'T = 2\\pi\\sqrt{\\frac{L}{g}}',
    v: 'L',
    ok: 'L = \\frac{gT^2}{4\\pi^2}',
    bad: ['L = \\frac{gT^2}{2\\pi}', 'L = \\frac{4\\pi^2 T^2}{g}', 'L = \\frac{gT}{4\\pi^2}'],
    what: [
      'mayatnikning tebranish davri $T$, uzunligi $L$ va erkin tushish tezlanishi $g$',
      'период $T$ и длину $L$ маятника и ускорение свободного падения $g$',
      'the period $T$ and the length $L$ of a pendulum and the acceleration due to gravity $g$',
    ],
    ver: 'solve(4*pi**2*y/10 - 4*pi**2*9, y)[0]',
    val: '90',
  },
  {
    f: '\\frac{1}{f} = \\frac{1}{a} + \\frac{1}{b}',
    v: 'b',
    ok: 'b = \\frac{af}{a - f}',
    bad: ['b = \\frac{af}{f - a}', 'b = \\frac{a - f}{af}', 'b = f - a'],
    what: [
      'linzaning fokus masofasi $f$, jismgacha masofa $a$ va tasvirgacha masofa $b$',
      'фокусное расстояние $f$ линзы, расстояние $a$ до предмета и $b$ до изображения',
      'the focal length $f$ of a lens, the distance $a$ to the object, and the distance $b$ to the image',
    ],
    ver: 'solve(Rational(1, 2) - Rational(1, 6) - 1/b, b)[0]',
    val: '3',
  },
  {
    f: 'V = \\frac{1}{3}\\pi r^2 h',
    v: 'r',
    ok: 'r = \\sqrt{\\frac{3V}{\\pi h}}',
    bad: [
      'r = \\frac{3V}{\\pi h}',
      'r = \\sqrt{\\frac{V}{3\\pi h}}',
      'r = \\frac{\\sqrt{3V}}{\\pi h}',
    ],
    what: [
      'konusning hajmi $V$, asosining radiusi $r$ va balandligi $h$',
      'объём $V$, радиус основания $r$ и высоту $h$ конуса',
      'the volume $V$, the radius $r$, and the height $h$ of a right circular cone',
    ],
    ver: 'max(solve(12*pi - Rational(1, 3)*pi*x**2*4, x))',
    val: '3',
  },
  {
    f: 'F = \\frac{9}{5}C + 32',
    v: 'C',
    ok: 'C = \\frac{5}{9}(F - 32)',
    bad: ['C = \\frac{5}{9}F - 32', 'C = \\frac{9}{5}(F - 32)', 'C = \\frac{5}{9}(F + 32)'],
    what: [
      'Farengeyt shkalasidagi harorat $F$ va Selsiy shkalasidagi harorat $C$',
      'температуру $F$ по Фаренгейту и $C$ по Цельсию',
      'a temperature $F$ in degrees Fahrenheit and the same temperature $C$ in degrees Celsius',
    ],
    ver: 'solve(212 - Rational(9, 5)*c - 32, c)[0]',
    val: '100',
  },
  {
    f: 'S = \\frac{n(a + b)}{2}',
    v: 'a',
    ok: 'a = \\frac{2S}{n} - b',
    bad: ['a = \\frac{2S - b}{n}', 'a = \\frac{S}{2n} - b', 'a = \\frac{2S}{n} + b'],
    what: [
      "arifmetik progressiya hadlari yig'indisi $S$, hadlar soni $n$, birinchi had $a$ va oxirgi had $b$",
      'сумму $S$ арифметической прогрессии, число членов $n$, первый член $a$ и последний член $b$',
      'the sum $S$ of an arithmetic sequence, the number of terms $n$, the first term $a$, and the last term $b$',
    ],
    ver: 'solve(30 - 4*(a + 11)/2, a)[0]',
    val: '4',
  },
];

function solveFormula(r: Rng): Draft {
  const F = r.pick(FORMULAS);
  return mc(
    T(
      `$${F.f}$ formula ${F.what[0]}ni bog'laydi, barcha o'zgaruvchilar musbat. Qaysi tenglama $${F.v}$ ni qolgan o'zgaruvchilar orqali to'g'ri ifodalaydi?`,
      `Формула $${F.f}$ связывает ${F.what[1]}; все величины положительны. Какое равенство верно выражает $${F.v}$ через остальные переменные?`,
      `The formula $${F.f}$ relates ${F.what[2]}, where all quantities are positive. Which equation correctly expresses $${F.v}$ in terms of the other variables?`,
    ),
    `$${F.ok}$`,
    F.bad.map((b) => `$${b}$`),
    [
      T(
        `$${F.v}$ qatnashgan hadni bir tomonda qoldiramiz, keyin $${F.v}$ ni ajratamiz.`,
        `Оставляем член с $${F.v}$ в одной части, затем выражаем $${F.v}$.`,
        `Isolate the term that contains $${F.v}$, then solve for $${F.v}$.`,
      ),
      S(`$${F.ok}$`),
    ],
    H(
      T(
        `$${F.v}$ dan boshqa hamma harfni son deb o'ylang.`,
        `Считайте все буквы, кроме $${F.v}$, числами.`,
        `Treat every letter except $${F.v}$ as a number.`,
      ),
      T(
        `$${F.v}$ ustidagi amallarni teskari tartibda bekor qiling.`,
        `Отменяйте действия над $${F.v}$ в обратном порядке.`,
        `Undo the operations on $${F.v}$ in reverse order.`,
      ),
      T(
        `Tekshirish: harflar o'rniga oson sonlar qo'yib, variantlarni solishtiring.`,
        `Проверка: подставьте простые числа и сравните варианты.`,
        `Check: plug in easy numbers and compare the choices.`,
      ),
    ),
    F.ver,
    F.val,
  );
}

function oneSolution(r: Rng): Draft {
  // a x² + bx + c = 0 has exactly one solution: c = b²/4a
  const a = r.pick([1, 2, 3, 4, 5, -1, -2, -4]);
  const b = r.nz(-15, 15);
  const s = r.nz(-9, 12);
  // ax² + bx = k  (moved) or ax² + bx + s = k
  const n = 4 * a * s - b * b;
  const d = 4 * a;
  if (Math.abs(b) < 3 || n === 0) return oneSolution(r);
  const L = quad(a, b, s);
  return num(
    T(
      `$${L} = k$ tenglamada $k$ — o'zgarmas son. Tenglama aynan bitta haqiqiy yechimga ega bo'lsa, $k$ nechaga teng?`,
      `В уравнении $${L} = k$ число $k$ — постоянная. Если уравнение имеет ровно одно действительное решение, чему равно $k$?`,
      `In the equation $${L} = k$, $k$ is a constant. If the equation has exactly one real solution, what is the value of $k$?`,
    ),
    n / d,
    [
      S(`$${cv(a, 'x^2')}${b < 0 ? ' - ' : ' + '}${Math.abs(b)}x + (${s} - k) = 0$`),
      S(`$D = ${pn(b)}^2 - 4\\cdot ${pn(a)}\\cdot (${s} - k) = 0$`),
      S(`$${s} - k = ${frac(b * b, d)} \\Rightarrow k = ${frac(n, d)}$`),
    ],
    H(
      T(
        `Aynan bitta haqiqiy yechim — diskriminant nolga teng.`,
        `Ровно одно решение — дискриминант равен нулю.`,
        `Exactly one real solution means the discriminant is zero.`,
      ),
      T(
        `Avval hammasini bir tomonga o'tkazing, $k$ ozod hadga kiradi.`,
        `Перенесите всё в одну часть: $k$ войдёт в свободный член.`,
        `Move everything to one side first: $k$ becomes part of the constant term.`,
      ),
      S(`$b^2 - 4ac = 0$, $c = ${s} - k$`),
    ),
    `solve((${b})**2 - 4*(${a})*(${s} - k), k)[0]`,
    fracPlain(n, d),
  );
}

function tangentLine(r: Rng): Draft {
  // y = mx + c tangent to y = ax² + bx + d
  const a = r.int(1, 3);
  const h = r.nz(-4, 4);
  const m = r.nz(-6, 6);
  const c = r.nz(-9, 9);
  // ax² + bx + d − (mx + c) = a(x − h)²
  const b = m - 2 * a * h;
  const d = a * h * h + c;
  if (b === 0 || d === 0) return tangentLine(r);
  return num(
    T(
      `$xy$ tekisligida $y = ${lin(m, 0)} + c$ to'g'ri chiziq $y = ${quad(a, b, d)}$ parabola bilan aynan bitta nuqtada kesishadi, $c$ — o'zgarmas son. $c$ nechaga teng?`,
      `Прямая $y = ${lin(m, 0)} + c$ пересекает параболу $y = ${quad(a, b, d)}$ ровно в одной точке, где $c$ — постоянная. Чему равно $c$?`,
      `In the xy-plane, the line $y = ${lin(m, 0)} + c$, where $c$ is a constant, intersects the parabola $y = ${quad(a, b, d)}$ at exactly one point. What is the value of $c$?`,
    ),
    c,
    [
      S(`$${quad(a, b, d)} = ${lin(m, 0)} + c$`),
      S(`$${quad(a, b - m, 0)}${sN(d)} - c = 0$`),
      S(
        `$D = ${pn(b - m)}^2 - 4\\cdot ${a}\\cdot (${d} - c) = 0 \\Rightarrow ${d} - c = ${a * h * h} \\Rightarrow c = ${c}$`,
      ),
    ],
    H(
      T(
        `Kesishish nuqtasida ikkala $y$ teng.`,
        `В точке пересечения значения $y$ равны.`,
        `At an intersection point the two $y$-values are equal.`,
      ),
      T(
        `Hosil bo'lgan kvadrat tenglama nechta yechimga ega bo'lishi kerak?`,
        `Сколько решений должно быть у полученного квадратного уравнения?`,
        `How many solutions should the resulting quadratic equation have?`,
      ),
      S(`$${pn(b - m)}^2 - 4\\cdot ${a}\\cdot (${d} - c) = 0$`),
    ),
    `solve((${b - m})**2 - 4*${a}*(${d} - c), c)[0]`,
  );
}

function lineParabola(r: Rng): Draft {
  // system: y = mx + k, y = ax² + bx + c, solutions x = p, q; asks for y at the larger / the product of x
  const a = r.pick([1, 1, 2]);
  const p = r.int(-6, 2);
  const q = r.int(p + 2, 8);
  const m = r.nz(-4, 5);
  const k = r.int(-8, 8);
  const b = m - a * (p + q);
  const c = k + a * p * q;
  if (b === 0 || c === 0 || k === 0 || q <= 0 || p * q === 0) return lineParabola(r);
  const s1 = `y = ${lin(m, k)}`;
  const s2 = `y = ${quad(a, b, c)}`;
  const sys = `$\\begin{cases} ${s1} \\\\ ${s2} \\end{cases}$`;
  return num(
    T(
      `Berilgan sistemaning yechimi $(x, y)$, bu yerda $x > 0$. $y$ ning qiymati nechaga teng? ${sys}`,
      `Решение данной системы — $(x, y)$, где $x > 0$. Чему равно $y$? ${sys}`,
      `The solution to the given system of equations is $(x, y)$, where $x > 0$. What is the value of $y$? ${sys}`,
    ),
    m * q + k,
    [
      S(`$${quad(a, b, c)} = ${lin(m, k)}$`),
      S(`$${quad(a, b - m, c - k)} = 0 \\Rightarrow ${a === 1 ? '' : a}${br(p)}${br(q)} = 0$`),
      S(`$x = ${p}$, $x = ${q}$`),
      T(
        `$x > 0$ shartidan $x = ${q}$, $y = ${m === 1 ? '' : m === -1 ? '-' : `${m}\\cdot `}${q}${sN(k)} = ${m * q + k}$.`,
        `Из условия $x > 0$: $x = ${q}$, $y = ${m === 1 ? '' : m === -1 ? '-' : `${m}\\cdot `}${q}${sN(k)} = ${m * q + k}$.`,
        `Since $x > 0$, $x = ${q}$ and $y = ${m === 1 ? '' : m === -1 ? '-' : `${m}\\cdot `}${q}${sN(k)} = ${m * q + k}$.`,
      ),
    ],
    H(
      T(
        `Ikkala tenglamaning o'ng tomonlarini tenglang.`,
        `Приравняйте правые части уравнений.`,
        `Set the right sides equal to each other.`,
      ),
      S(`$${quad(a, b - m, c - k)} = 0$`),
      T(
        `Ikki yechimdan $x > 0$ shartiga mosini oling va $y$ ni hisoblang — $x$ ni emas.`,
        `Возьмите решение с $x > 0$ и вычислите $y$, а не $x$.`,
        `Choose the solution with $x > 0$, then compute $y$, not $x$.`,
      ),
    ),
    `(lambda s: ${m}*max(s) + (${k}))(solve(${a}*x**2 + (${b - m})*x + (${c - k}), x))`,
  );
}

function noRealLeast(r: Rng): Draft {
  // ax² + bx + c = 0 has no real solution, c > b²/4a, least integer
  const a = r.int(2, 7);
  const b = r.nz(-19, 19);
  const lim = (b * b) / (4 * a);
  if (Math.abs(b) < 5) return noRealLeast(r);
  const ans = Math.floor(lim) + 1;
  return num(
    T(
      `$${poly([a, 'x^2'], [b, 'x'])} + c = 0$ tenglamada $c$ — butun o'zgarmas son. Tenglamaning haqiqiy yechimi bo'lmasa, $c$ ning mumkin bo'lgan eng kichik qiymati nechaga teng?`,
      `В уравнении $${poly([a, 'x^2'], [b, 'x'])} + c = 0$ число $c$ — целая постоянная. Если уравнение не имеет действительных решений, каково наименьшее возможное значение $c$?`,
      `In the equation $${poly([a, 'x^2'], [b, 'x'])} + c = 0$, $c$ is an integer constant. If the equation has no real solution, what is the least possible value of $c$?`,
    ),
    ans,
    [
      S(`$D = ${pn(b)}^2 - 4\\cdot ${a}c < 0$`),
      S(
        `$c > \\frac{${b * b}}{${4 * a}}${Number.isInteger(lim) ? ` = ${lim}` : ` \\approx ${lim.toFixed(2)}`}$`,
      ),
      T(
        `Shartni bajaradigan eng kichik butun son: $${ans}$.`,
        `Наименьшее подходящее целое число: $${ans}$.`,
        `The least integer that works is $${ans}$.`,
      ),
    ],
    H(
      T(
        `Haqiqiy yechim yo'q — diskriminant manfiy.`,
        `Действительных решений нет — дискриминант отрицателен.`,
        `No real solution means the discriminant is negative.`,
      ),
      S(`$${b * b} - ${4 * a}c < 0$`),
      T(
        `Tengsizlik qat'iy: chegaradagi son kirmaydi.`,
        `Неравенство строгое: граница не подходит.`,
        `The inequality is strict: the boundary value itself does not work.`,
      ),
    ),
    `floor(Rational(${b * b}, ${4 * a})) + 1`,
  );
}

function quadParamSum(r: Rng): Draft {
  // kx² − (ka... ) : x² − (p + q)x + pq = 0 with letters: sum of solutions of ax² + (ab + c)x + bc = 0 → k·(...)
  const m = r.int(3, 9);
  const n = r.int(2, 11);
  if (gcd(m, n) > 1) return quadParamSum(r);
  // m x² + (m b + n a) x + ab = 0 ... product of solutions = ab/m = k·ab
  return num(
    T(
      `$${m}x^2 + (${m}b + ${n}a)x + ${n}ab = 0$ tenglamada $a$ va $b$ — musbat o'zgarmas sonlar. Tenglama yechimlarining ko'paytmasi $kab$ ga teng, $k$ — o'zgarmas son. $k$ nechaga teng?`,
      `В уравнении $${m}x^2 + (${m}b + ${n}a)x + ${n}ab = 0$ числа $a$ и $b$ — положительные постоянные. Произведение решений равно $kab$, где $k$ — постоянная. Чему равно $k$?`,
      `In the equation $${m}x^2 + (${m}b + ${n}a)x + ${n}ab = 0$, $a$ and $b$ are positive constants. The product of the solutions to the equation is $kab$, where $k$ is a constant. What is the value of $k$?`,
    ),
    n / m,
    [
      T(
        `Yechimlar ko'paytmasi: ozod had bo'lingan bosh koeffitsiyent.`,
        `Произведение решений — свободный член, делённый на старший коэффициент.`,
        `The product of the solutions is the constant term divided by the leading coefficient.`,
      ),
      S(`$\\frac{${n}ab}{${m}} = ${frac(n, m)}ab \\Rightarrow k = ${frac(n, m)}$`),
    ],
    H(
      T(
        `Harflardan qo'rqmang: bu $Ax^2 + Bx + C = 0$ tenglama.`,
        `Не пугайтесь букв: это уравнение $Ax^2 + Bx + C = 0$.`,
        `Do not be afraid of the letters: this is $Ax^2 + Bx + C = 0$.`,
      ),
      S(`$x_1 x_2 = \\frac{C}{A}$`),
      S(`$A = ${m}$, $C = ${n}ab$`),
    ),
    `(lambda s: s[0]*s[1]/22)(solve(${m}*x**2 + (${m}*11 + ${n}*2)*x + ${n}*22, x))`,
    fracPlain(n, m),
  );
}

// ───────────────────────────── nonlinear functions ─────────────────────────────

function evalFunc(r: Rng): Draft {
  const a = r.int(2, 5);
  const b = r.nz(-7, 7);
  const c = r.nz(-12, 12);
  const x = -r.int(2, 5);
  const v = a * x * x + b * x + c;
  return num(
    T(
      `$f$ funksiya $f(x) = ${quad(a, b, c)}$ bilan berilgan. $f(${x})$ ning qiymati nechaga teng?`,
      `Функция $f$ задана формулой $f(x) = ${quad(a, b, c)}$. Чему равно $f(${x})$?`,
      `The function $f$ is defined by $f(x) = ${quad(a, b, c)}$. What is the value of $f(${x})$?`,
    ),
    v,
    [
      S(
        `$f(${x}) = ${a}\\cdot (${x})^2${b < 0 ? ' - ' : ' + '}${Math.abs(b) === 1 ? '' : `${Math.abs(b)}\\cdot `}(${x})${sN(c)}$`,
      ),
      S(`$= ${a * x * x}${sN(b * x)}${sN(c)} = ${v}$`),
    ],
    H(
      T(
        `$x$ o'rniga $${x}$ ni qavs ichida qo'ying.`,
        `Подставьте $${x}$ вместо $x$ в скобках.`,
        `Substitute $${x}$ for $x$, using parentheses.`,
      ),
      S(`$(${x})^2 = ${x * x}$`),
      T(
        `Manfiy songa ko'paytirganda ishoraga e'tibor bering.`,
        `Следите за знаком при умножении на отрицательное число.`,
        `Watch the sign when multiplying by a negative number.`,
      ),
    ),
    `(${a}*x**2 + (${b})*x + (${c})).subs(x, ${x})`,
  );
}

function expInterpret(r: Rng): Draft {
  const P = r.int(12, 95) * 100;
  const pct = r.int(2, 18);
  const up = r.int(0, 1) === 0;
  const f = (1 + ((up ? 1 : -1) * pct) / 100).toFixed(2);
  return mc(
    T(
      `$P(t) = ${P}(${f})^t$ funksiya shahar aholisining 2015-yildan $t$ yil keyingi sonini taxminan beradi. Bu masalada $${P}$ soni nimani bildiradi?`,
      `Функция $P(t) = ${P}(${f})^t$ приближённо задаёт население города через $t$ лет после 2015 года. Что означает число $${P}$?`,
      `The function $P(t) = ${P}(${f})^t$ models the population of a town $t$ years after 2015. What is the best interpretation of $${P}$ in this context?`,
    ),
    O([
      '2015-yildagi taxminiy aholi soni',
      'Приблизительное население города в 2015 году',
      'The estimated population of the town in 2015',
    ])[0]!,
    O(
      [
        "Aholining har yilgi o'zgarishi (kishi)",
        'Ежегодное изменение населения (человек)',
        'The estimated change in the population each year',
      ],
      [
        "Aholining har yilgi foiz o'zgarishi",
        'Ежегодное изменение населения в процентах',
        'The estimated percent change in the population each year',
      ],
      [
        '2015-yildan $t$ yil keyingi aholi soni',
        'Население через $t$ лет после 2015 года',
        'The estimated population of the town $t$ years after 2015',
      ],
    ),
    [
      S(`$P(0) = ${P}\\cdot (${f})^0 = ${P}$`),
      T(
        `$t = 0$ — 2015-yil, demak bu o'sha yildagi aholi soni.`,
        `$t = 0$ — это 2015 год, значит, это население в том году.`,
        `$t = 0$ corresponds to 2015, so this is the population in that year.`,
      ),
    ],
    H(
      T(
        `$t = 0$ qo'ying: nima hosil bo'ladi?`,
        `Подставьте $t = 0$: что получится?`,
        `Substitute $t = 0$. What do you get?`,
      ),
      T(
        `Istalgan musbat sonning nolinchi darajasi 1 ga teng.`,
        `Нулевая степень положительного числа равна 1.`,
        `Any positive number to the power 0 is 1.`,
      ),
      T(
        `$t$ — 2015-yildan keyin o'tgan yillar.`,
        `$t$ — число лет после 2015 года.`,
        `$t$ counts the years after 2015.`,
      ),
    ),
    `${P}*Rational(${Math.round(Number(f) * 100)}, 100)**0`,
    String(P),
  );
}

function expModel(r: Rng): Draft {
  const A = r.int(4, 48) * 50;
  const pct = r.pick([3, 4, 5, 6, 8, 12, 15, 20, 25, 30]);
  const up = r.int(0, 1) === 0;
  const f = (k: number) => String(Number(k.toFixed(2)));
  const F = (a: number, b: number) => `$f(t) = ${a}(${f(b)})^t$`;
  const q = pct / 100;
  return mc(
    T(
      `${up ? `Omonatga ${A} dollar qo'yildi, summa har yili ${pct}% ga oshadi` : `Uskunaning narxi ${A} dollar bo'lib, har yili ${pct}% ga arzonlashadi`}. $t$ yildan keyingi qiymatni (dollar) qaysi funksiya beradi?`,
      `${up ? `На вклад положили ${A} долларов, сумма каждый год растёт на ${pct}%` : `Оборудование стоило ${A} долларов и каждый год дешевеет на ${pct}%`}. Какая функция задаёт стоимость (в долларах) через $t$ лет?`,
      `${up ? `An account is opened with ${A} dollars, and its value increases by ${pct}% each year` : `A machine is purchased for ${A} dollars, and its value decreases by ${pct}% each year`}. Which function $f$ gives the value, in dollars, $t$ years later?`,
    ),
    F(A, up ? 1 + q : 1 - q),
    [
      F(A, up ? 1 - q : 1 + q),
      F(A, q),
      `$f(t) = ${A} ${up ? '+' : '-'} ${f(q)}t$`,
      F(A, up ? 1 + q / 10 : 1 - q / 10),
    ],
    [
      T(
        `Har yil qiymat $${100 + (up ? pct : -pct)}\\%$ bo'lib qoladi, ya'ni $${f(up ? 1 + q : 1 - q)}$ ga ko'payadi.`,
        `Каждый год остаётся $${100 + (up ? pct : -pct)}\\%$, то есть умножаем на $${f(up ? 1 + q : 1 - q)}$.`,
        `Each year the value becomes $${100 + (up ? pct : -pct)}\\%$ of the previous value, so multiply by $${f(up ? 1 + q : 1 - q)}$.`,
      ),
      S(F(A, up ? 1 + q : 1 - q)),
    ],
    H(
      T(
        `Foizga o'zgarish — ko'paytirish, ya'ni ko'rsatkichli model.`,
        `Изменение на процент — это умножение, то есть показательная модель.`,
        `A constant percent change means repeated multiplication: an exponential model.`,
      ),
      T(
        `Bir yildan keyin necha foizi qoladi?`,
        `Сколько процентов будет через год?`,
        `What percent of the value is there after one year?`,
      ),
      S(`$100\\% ${up ? '+' : '-'} ${pct}\\%$`),
    ),
    `(${A}*Rational(${100 + (up ? pct : -pct)}, 100)**2)`,
    fracPlain(Math.round(A * (100 + (up ? pct : -pct)) ** 2), 10000),
  );
}

function vertexFromRoots(r: Rng): Draft {
  const a = r.pick([1, 1, 2, -1, -2]);
  const p = r.int(-9, 4);
  const q = p + 2 * r.int(2, 6);
  const h = (p + q) / 2;
  const k = a * (h - p) * (h - q);
  if (p === 0 || q === 0 || h === 0) return vertexFromRoots(r);
  const F = `${a === 1 ? '' : a === -1 ? '-' : a}${br(p)}${br(q)}`;
  const mn = a > 0;
  return num(
    T(
      `$f(x) = ${F}$ funksiyaning ${mn ? 'eng kichik' : 'eng katta'} qiymati nechaga teng?`,
      `Каково ${mn ? 'наименьшее' : 'наибольшее'} значение функции $f(x) = ${F}$?`,
      `The function $f$ is defined by $f(x) = ${F}$. What is the ${mn ? 'minimum' : 'maximum'} value of $f(x)$?`,
    ),
    k,
    [
      T(
        `Nollari: $${p}$ va $${q}$. Uchi ularning o'rtasida: $x = ${h}$.`,
        `Нули: $${p}$ и $${q}$. Вершина посередине: $x = ${h}$.`,
        `The zeros are $${p}$ and $${q}$. The vertex is halfway between them: $x = ${h}$.`,
      ),
      S(
        `$f(${h}) = ${a === 1 ? '' : a === -1 ? '-' : `${a}\\cdot `}${pn(h - p)}\\cdot ${pn(h - q)} = ${k}$`,
      ),
    ],
    H(
      T(
        `Ko'paytuvchilardan parabolaning nollarini o'qing.`,
        `Прочитайте нули параболы по множителям.`,
        `Read the zeros of the parabola from the factors.`,
      ),
      S(`$x_0 = \\frac{${p} + ${pn(q)}}{2}$`),
      T(
        `Topilgan $x$ ni formulaga qo'ying — savol $y$ ni so'raydi.`,
        `Подставьте найденное $x$: спрашивают $y$.`,
        `Substitute this $x$: the question asks for the $y$-value.`,
      ),
    ),
    `(${a}*(x - (${p}))*(x - (${q}))).subs(x, Rational(${p + q}, 2))`,
  );
}

function parabolaGraph(r: Rng): Draft {
  const h = r.nz(-3, 3);
  const k = r.nz(-4, 4);
  const a = k > 0 ? -1 : 1;
  const F = (A: number, H: number, K: number) =>
    `$y = ${A === 1 ? '' : A === -1 ? '-' : A}(${lin(1, -H)})^2${sN(K)}$`;
  const f = (x: number) => a * (x - h) ** 2 + k;
  if (Math.abs(f(h + 1)) > 5) return parabolaGraph(r);
  return withFig(
    mc(
      T(
        `Uchi $(${h}, ${k})$ nuqtada bo'lgan parabola ko'rsatilgan. U qaysi tenglamaning grafigi?`,
        `Показана парабола с вершиной $(${h}, ${k})$, проходящая через точку $(${h + 1}, ${f(h + 1)})$. Графиком какого уравнения она является?`,
        `The graph shown is a parabola with vertex $(${h}, ${k})$ that passes through the point $(${h + 1}, ${f(h + 1)})$. Which equation is represented by the graph?`,
      ),
      F(a, h, k),
      [F(a, -h, k), F(-a, h, k), F(a, h, -k), F(a, k, h)],
      [
        S(`$y = a(x - h)^2 + k$, $(h, k) = (${h}, ${k})$`),
        T(
          `Shoxlari ${a > 0 ? 'yuqoriga' : 'pastga'} qaragan, $x$ bir birlik siljiganda $y$ ham bir birlikka o'zgaradi: $a = ${a}$.`,
          `Ветви ${a > 0 ? 'вверх' : 'вниз'}, на шаг 1 по $x$ приходится шаг 1 по $y$: $a = ${a}$.`,
          `It opens ${a > 0 ? 'upward' : 'downward'}, and one unit from the vertex $y$ changes by one unit: $a = ${a}$.`,
        ),
        S(F(a, h, k)),
      ],
      H(
        T(
          `Uchning koordinatalarini chizmadan o'qing.`,
          `Прочитайте координаты вершины.`,
          `Read the coordinates of the vertex.`,
        ),
        T(
          `Qavs ichida ishora teskari: uch $x = h$ da bo'lsa, $(x - h)^2$ yoziladi.`,
          `В скобке знак обратный: при вершине $x = h$ пишут $(x - h)^2$.`,
          `The sign inside the parentheses is opposite: for a vertex at $x = h$ write $(x - h)^2$.`,
        ),
        T(
          `Shoxlar ${a > 0 ? 'yuqoriga — oldidagi son musbat' : 'pastga — oldidagi son manfiy'}.`,
          `Ветви ${a > 0 ? 'вверх — коэффициент положителен' : 'вниз — коэффициент отрицателен'}.`,
          `It opens ${a > 0 ? 'up, so the leading coefficient is positive' : 'down, so the leading coefficient is negative'}.`,
        ),
      ),
      `solve(a*(${h + 1} - (${h}))**2 + (${k}) - (${f(h + 1)}), a)[0]`,
      String(a),
    ),
    T(
      `Uchi (${h}; ${k}) nuqtadagi parabola`,
      `Парабола с вершиной (${h}; ${k})`,
      `Parabola with vertex (${h}, ${k})`,
    ),
    [
      { t: 'axes', x: [-6, 6], y: [-6, 6], grid: 1, num: 2 },
      plot(f, [-5.7, 5.7], [-5.7, 5.7]),
      dot([h, k]),
      dot([h + 1, f(h + 1)]),
    ],
  );
}

function tableFactor(r: Rng): Draft {
  const z = r.nz(-4, 5);
  const xs: number[] = [];
  for (let x = z - r.int(1, 2); xs.length < 4; x++) xs.push(x);
  const o = z + r.pick([-7, 7, 9]);
  const g = r.pick([1, -1, 2]);
  const ys = xs.map((x) => g * (x - z) * (x - o) * (1 + ((x * x + 7) % 3)));
  if (ys.filter((y) => y === 0).length !== 1 || xs.includes(-z)) return tableFactor(r);
  const F = (c: number) => `$${lin(1, c)}$`;
  const at0 = ys[xs.indexOf(0)];
  const w = xs.find((x) => x !== z && x !== -z && x !== 0) ?? 9;
  const d1 = at0 !== undefined && at0 !== 0 && Math.abs(at0) !== Math.abs(z) ? at0 : z + 11;
  return mc(
    T(
      `Jadvalda $p$ ko'phadning $x$ ning ba'zi qiymatlaridagi qiymatlari berilgan. Qaysi ifoda $p(x)$ ning ko'paytuvchisi bo'lishi shart? ${xy(xs, ys, 'x', 'p(x)')}`,
      `В таблице даны некоторые значения многочлена $p$. Какое выражение обязательно является множителем $p(x)$? ${xy(xs, ys, 'x', 'p(x)')}`,
      `The table shows selected values of a polynomial function $p$. Which of the following must be a factor of $p(x)$? ${xy(xs, ys, 'x', 'p(x)')}`,
    ),
    F(-z),
    [F(z), F(-d1), F(-w), F(d1)],
    [
      T(
        `$p(${z}) = 0$, demak $${z}$ — ko'phadning noli.`,
        `$p(${z}) = 0$, значит, $${z}$ — корень многочлена.`,
        `$p(${z}) = 0$, so $${z}$ is a zero of the polynomial.`,
      ),
      T(
        `Nol $x = c$ bo'lsa, $x - c$ ko'paytuvchi: $${lin(1, -z)}$.`,
        `Если корень $x = c$, то множитель $x - c$: $${lin(1, -z)}$.`,
        `If $x = c$ is a zero, then $x - c$ is a factor: $${lin(1, -z)}$.`,
      ),
    ],
    H(
      T(
        `Jadvalda $p(x) = 0$ bo'lgan ustunni toping.`,
        `Найдите столбец, где $p(x) = 0$.`,
        `Find the column where $p(x) = 0$.`,
      ),
      T(
        `Nol va ko'paytuvchi bog'liq: $p(c) = 0$ bo'lsa, $x - c$ ko'paytuvchi.`,
        `Корень и множитель связаны: $p(c) = 0$ даёт множитель $x - c$.`,
        `Zeros and factors are linked: $p(c) = 0$ means $x - c$ is a factor.`,
      ),
      T(
        `Ishoraga e'tibor bering: $c$ manfiy bo'lsa, $x - c$ da plyus chiqadi.`,
        `Следите за знаком: при отрицательном $c$ получается плюс.`,
        `Mind the sign: a negative $c$ gives a plus sign.`,
      ),
    ),
    // the only zero of the table
    `[t for t in ${JSON.stringify(xs.map((x, i) => [x, ys[i]]))} if t[1] == 0][0][0]`,
    String(z),
  );
}

function revealMin(r: Rng): Draft {
  const a = r.pick([1, 1, 2, 3]);
  const u = r.int(1, 5) * 2;
  const v = r.int(1, 5) * 2;
  // f = a(x + u... ) zeros −u−v… ; choose zeros p < q with integer vertex
  const p = -(u + v);
  const q = v;
  const h = (p + q) / 2;
  const k = a * (h - p) * (h - q);
  if (h === 0 || !Number.isInteger(h)) return revealMin(r);
  const A = a === 1 ? '' : String(a);
  const b = -a * (p + q);
  const c = a * p * q;
  const ok = `$f(x) = ${A}(${lin(1, -h)})^2${sN(k)}$`;
  return mc(
    T(
      `$f(x) = ${A}${br(p)}${br(q)}$ funksiyaning eng kichik qiymatini qaysi teng kuchli ko'rinish o'zgarmas son yoki koeffitsiyent sifatida ko'rsatadi?`,
      `Функция задана формулой $f(x) = ${A}${br(p)}${br(q)}$. Какая из тождественных форм показывает наименьшее значение $f$ в виде постоянной или коэффициента?`,
      `The function $f$ is defined by $f(x) = ${A}${br(p)}${br(q)}$. Which of the following equivalent forms of $f(x)$ displays the minimum value of $f$ as a constant or coefficient?`,
    ),
    ok,
    [
      `$f(x) = ${quad(a, b, c)}$`,
      `$f(x) = ${A}x${br(-(b / a))}${sN(c)}$`,
      `$f(x) = ${a === 1 ? `x(${lin(1, -q)})${sN(-p)}${br(q)}` : `(${lin(a, -a * p)})${br(q)}`}$`,
    ],
    [
      T(
        `Eng kichik qiymat uchning $y$ koordinatasi, u faqat uch ko'rinishida — $a(x - h)^2 + k$ da ko'rinadi.`,
        `Наименьшее значение — это $y$ вершины, оно видно только в форме $a(x - h)^2 + k$.`,
        `The minimum is the $y$-coordinate of the vertex, which appears only in vertex form $a(x - h)^2 + k$.`,
      ),
      S(`$h = \\frac{${p} + ${q}}{2} = ${h}$, $k = f(${h}) = ${k}$`),
      S(ok),
    ],
    H(
      T(
        `Hamma variantlar $f$ ga teng kuchli. Savol: qaysi birida eng kichik qiymat ko'rinib turibdi?`,
        `Все варианты равны $f$. Вопрос: в каком наименьшее значение видно сразу?`,
        `All the choices are equivalent to $f$. The question is which one shows the minimum.`,
      ),
      T(
        `Uch ko'rinishi: $a(x - h)^2 + k$.`,
        `Форма с вершиной: $a(x - h)^2 + k$.`,
        `Vertex form: $a(x - h)^2 + k$.`,
      ),
      T(
        `Hisoblash deyarli kerak emas: qavsi kvadratga oshirilgan variantni qidiring.`,
        `Почти без вычислений: ищите вариант с квадратом скобки.`,
        `Almost no calculation is needed: look for the choice with a squared parenthesis.`,
      ),
    ),
    `(${a}*(x - (${p}))*(x - (${q}))).subs(x, Rational(${p + q}, 2))`,
    String(k),
  );
}

function growthPeriod(r: Rng): Draft {
  const A = r.int(2, 9) * 100;
  const n = r.pick([2, 3, 4]);
  const h = r.pick([4, 5, 6, 8, 10, 12]);
  const word = {
    2: ['ikki', 'удваивается', 'doubles'],
    3: ['uch', 'утраивается', 'triples'],
    4: ["to'rt", 'увеличивается в 4 раза', 'quadruples'],
  }[n]!;
  const day = 24 / h;
  const F = (e: string, b: number | string = n) => `$N(d) = ${A}(${b})^{${e}}$`;
  const ok = Number.isInteger(day) ? F(`${day}d`) : F(`\\frac{24d}{${h}}`);
  return mc(
    T(
      `Laboratoriyadagi bakteriyalar soni har ${h} soatda ${word[0]} baravar bo'ladi. Boshida ${A} ta bakteriya bor edi. $d$ kundan keyingi bakteriyalar sonini qaysi funksiya beradi?`,
      `Число бактерий ${word[1]} каждые ${h} часов. Сначала было ${A} бактерий. Какая функция задаёт их число через $d$ дней?`,
      `The number of bacteria in a sample ${word[2]} every ${h} hours. The sample initially contains ${A} bacteria. Which function gives the number of bacteria in the sample after $d$ days?`,
    ),
    ok,
    [F(`\\frac{d}{${h}}`), F(`${h}d`), F(`${24 * h}d`), F(`\\frac{${h}d}{24}`)],
    [
      T(
        `$d$ kun — $24d$ soat. Unda ${h} soatlik davrlar soni $\\frac{24d}{${h}}$.`,
        `$d$ дней — это $24d$ часов, то есть $\\frac{24d}{${h}}$ периодов по ${h} часов.`,
        `$d$ days is $24d$ hours, which contains $\\frac{24d}{${h}}$ periods of ${h} hours.`,
      ),
      S(ok),
    ],
    H(
      T(
        `Birliklar har xil: davr soatda, vaqt kunda berilgan.`,
        `Единицы разные: период в часах, время в днях.`,
        `The units differ: the period is in hours, the time is in days.`,
      ),
      T(
        `Daraja ko'rsatkichi — o'tgan davrlar soni.`,
        `Показатель степени — число прошедших периодов.`,
        `The exponent is the number of periods that have passed.`,
      ),
      T(
        `Tekshirish: bir kunda necha marta ${word[0]} baravar bo'ladi?`,
        `Проверка: сколько раз это произойдёт за сутки?`,
        `Check: how many times does this happen in one day?`,
      ),
    ),
    `Rational(24, ${h})`,
    fracPlain(24, h),
  );
}

function shiftVertex(r: Rng): Draft {
  const a = r.int(1, 4);
  const b2 = r.nz(-6, 6);
  const c = r.int(-9, 20);
  const s = r.nz(-6, 6);
  // f(x) = ax² + bx + c, vertex h = −b/2a with b = −2a·b2 → h = b2
  const b = -2 * a * b2;
  const x0 = b2 - s;
  if (x0 === 0 || c === 0 || x0 === b2) return shiftVertex(r);
  return num(
    T(
      `$f(x) = ${quad(a, b, c)}$ va $g(x) = f(${lin(1, s)})$. $g(x)$ qaysi $x$ da eng kichik qiymatiga erishadi?`,
      `Даны $f(x) = ${quad(a, b, c)}$ и $g(x) = f(${lin(1, s)})$. При каком $x$ функция $g(x)$ достигает наименьшего значения?`,
      `The function $f$ is defined by $f(x) = ${quad(a, b, c)}$, and $g(x) = f(${lin(1, s)})$. For what value of $x$ does $g(x)$ reach its minimum?`,
    ),
    x0,
    [
      S(`$x_f = -\\frac{b}{2a} = \\frac{${-b}}{${2 * a}} = ${b2}$`),
      S(`$${lin(1, s)} = ${b2} \\Rightarrow x = ${x0}$`),
    ],
    H(
      T(
        `Avval $f$ ning uchi qayerda ekanini toping.`,
        `Сначала найдите вершину $f$.`,
        `First find where $f$ has its vertex.`,
      ),
      S(`$x = -\\frac{b}{2a}$`),
      T(
        `$g$ eng kichik bo'lishi uchun qavs ichidagi $${lin(1, s)}$ shu qiymatga teng bo'lishi kerak.`,
        `$g$ минимальна, когда выражение $${lin(1, s)}$ равно этому значению.`,
        `$g$ is least when the input $${lin(1, s)}$ equals that value.`,
      ),
    ),
    `solve(2*${a}*(x + (${s})) + (${b}), x)[0]`,
  );
}

function symmetryModel(r: Rng): Draft {
  // h(t) = −a(t − h)² + k; given max at time T with height K and h(0) = c; h(T·2 ...) find a+… asks h at another time
  const a = r.pick([1, 2, 3, 4, 5]);
  const T0 = r.int(2, 6);
  const c = r.int(1, 12) * 2;
  const K = c + a * T0 * T0;
  const t = r.int(1, 2 * T0 - 1);
  if (t === T0) return symmetryModel(r);
  const v = K - a * (t - T0) ** 2;
  return num(
    T(
      `Jismning balandligi vaqtning kvadratik funksiyasi. Jism ${c} fut balandlikdan otildi va ${T0} soniyada ${K} futlik eng katta balandlikka erishdi. Modelga ko'ra ${t} soniyada u necha fut balandlikda bo'lgan?`,
      `Высота тела — квадратичная функция времени. Тело запустили с высоты ${c} футов, через ${T0} с оно достигло наибольшей высоты ${K} футов. На какой высоте (в футах) оно было через ${t} с по этой модели?`,
      `A quadratic function models the height, in feet, of an object above the ground as a function of time, in seconds, after launch. The object was launched from a height of ${c} feet and reached its maximum height of ${K} feet ${T0} seconds after launch. According to the model, what was the height, in feet, of the object ${t} ${t === 1 ? 'second' : 'seconds'} after launch?`,
    ),
    v,
    [
      T(
        `Uch ko'rinishi: $h(t) = a(t - ${T0})^2 + ${K}$.`,
        `Форма с вершиной: $h(t) = a(t - ${T0})^2 + ${K}$.`,
        `Vertex form: $h(t) = a(t - ${T0})^2 + ${K}$.`,
      ),
      S(`$h(0) = ${T0 * T0}a + ${K} = ${c} \\Rightarrow a = ${-a}$`),
      S(`$h(${t}) = ${-a}\\cdot ${pn(t - T0)}^2 + ${K} = ${v}$`),
    ],
    H(
      T(
        `Eng katta balandlik — parabola uchi. Uch ko'rinishidan foydalaning.`,
        `Наибольшая высота — вершина параболы. Используйте форму с вершиной.`,
        `The maximum height is the vertex. Use vertex form.`,
      ),
      S(`$h(t) = a(t - ${T0})^2 + ${K}$`),
      T(
        `$a$ ni $h(0) = ${c}$ shartidan toping.`,
        `Найдите $a$ из условия $h(0) = ${c}$.`,
        `Find $a$ from $h(0) = ${c}$.`,
      ),
    ),
    `(lambda s: s*(${t} - ${T0})**2 + ${K})(solve(a*${T0 * T0} + ${K} - ${c}, a)[0])`,
  );
}

function percentPeriod(r: Rng): Draft {
  // f(t) = A (1.ab)^{t/n}: value increases by p% every m months
  const p = r.int(2, 24);
  const n = r.pick([2, 3, 4, 6, 12]);
  const A = r.int(12, 90) * 10;
  const b = (1 + p / 100).toFixed(2);
  const k = 12 / n; // times per year
  const ans = n;
  return num(
    T(
      `$f(t) = ${A}(${b})^{${k === 1 ? '' : k}t}$ funksiya hisobdagi pulning $t$ yildan keyingi miqdorini (dollar) beradi. Modelga ko'ra pul har $m$ oyda ${p}% ga oshadi. $m$ ning qiymati nechaga teng?`,
      `Функция $f(t) = ${A}(${b})^{${k === 1 ? '' : k}t}$ задаёт сумму на счёте (в долларах) через $t$ лет. По этой модели сумма растёт на ${p}% каждые $m$ месяцев. Чему равно $m$?`,
      `The function $f(t) = ${A}(${b})^{${k === 1 ? '' : k}t}$ gives the value, in dollars, of an account $t$ years after it was opened. According to the model, the value of the account increases by ${p}% every $m$ months. What is the value of $m$?`,
    ),
    ans,
    [
      T(
        `$${b}$ ga bir marta ko'paytirish — ${p}% ga oshish. Buning uchun daraja 1 ga oshishi kerak.`,
        `Умножение на $${b}$ — рост на ${p}%. Для этого показатель должен вырасти на 1.`,
        `One multiplication by $${b}$ is a ${p}% increase, and it happens each time the exponent grows by 1.`,
      ),
      S(`$${k === 1 ? '' : k}t = 1 \\Rightarrow t = ${frac(1, k)}$`),
      T(
        `$${frac(1, k)}$ yil — bu $${n}$ oy.`,
        `$${frac(1, k)}$ года — это $${n}$ мес.`,
        `$${frac(1, k)}$ of a year is $${n}$ months.`,
      ),
    ],
    H(
      T(
        `Daraja ko'rsatkichi qachon 1 ga teng bo'ladi?`,
        `Когда показатель степени равен 1?`,
        `When does the exponent equal 1?`,
      ),
      S(`$${k === 1 ? '' : k}t = 1$`),
      T(
        `Topilgan yilni oyga aylantiring.`,
        `Переведите годы в месяцы.`,
        `Convert the years to months.`,
      ),
    ),
    `12*solve(${k}*t - 1, t)[0]`,
  );
}

export const ADVANCED_EXTRA: Record<string, Extra> = {
  'sat-adv-equivalent': {
    easy: [commonFactor, polyDiff],
    medium: [radicalPower, rationalSum, smallestFactor],
    hard: [identityAB, remainderForm, expoSquares, partialFractions],
  },
  'sat-adv-nonlinear-eq': {
    easy: [squareRoots, absSum],
    medium: [vietaSum, radicalEq, rationalEq, solveFormula],
    hard: [oneSolution, tangentLine, lineParabola, noRealLeast, quadParamSum],
  },
  'sat-adv-nonlinear-func': {
    easy: [evalFunc, expInterpret],
    medium: [expModel, vertexFromRoots, parabolaGraph, tableFactor],
    hard: [revealMin, growthPeriod, shiftVertex, symmetryModel, percentPeriod],
  },
};
