/** SAT Algebra: additional task kinds (see SkillDef.extra). Every answer is re-computed by SymPy. */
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
  lineIn,
  mc,
  mcf,
  mcn,
  num,
  poly,
  sN,
  withFig,
  xy,
  type Draft,
  type Extra,
  type Pt,
  type Rng,
} from './kit';

const lin = (a: number, b: number, v = 'x') => poly([a, v], [b, '']);
/** ax + by with signs */
const axby = (a: number, b: number) => poly([a, 'x'], [b, 'y']);

// ───────────────────────────── one variable ─────────────────────────────

function exprValue(r: Rng): Draft {
  const a = r.int(2, 7);
  const k = r.int(2, 5);
  const v = r.int(3, 15);
  const b = r.nz(-9, 9);
  // k(ax + b) = kv → ax + b = v
  return num(
    T(
      `$${lin(k * a, k * b)} = ${k * v}$ bo'lsa, $${lin(a, b)}$ ning qiymati nechaga teng?`,
      `Если $${lin(k * a, k * b)} = ${k * v}$, чему равно значение $${lin(a, b)}$?`,
      `If $${lin(k * a, k * b)} = ${k * v}$, what is the value of $${lin(a, b)}$?`,
    ),
    v,
    [
      T(
        `Chap tomonda ${k} ni qavsdan chiqaramiz: $${k}(${lin(a, b)}) = ${k * v}$.`,
        `Вынесем ${k} за скобку: $${k}(${lin(a, b)}) = ${k * v}$.`,
        `Factor out ${k} on the left: $${k}(${lin(a, b)}) = ${k * v}$.`,
      ),
      T(
        `Ikkala tomonni ${k} ga bo'lamiz: $${lin(a, b)} = ${v}$. $x$ ni topish shart emas.`,
        `Делим обе части на ${k}: $${lin(a, b)} = ${v}$. Сам $x$ искать не нужно.`,
        `Divide both sides by ${k}: $${lin(a, b)} = ${v}$. There is no need to find $x$.`,
      ),
    ],
    H(
      T(
        `So'ralgan ifoda tenglamaning chap tomoniga o'xshaydi. Nimasi bilan farq qiladi?`,
        `Нужное выражение похоже на левую часть. Чем они отличаются?`,
        `The expression you need looks like the left side. How do they differ?`,
      ),
      S(`$${lin(k * a, k * b)} = ${k}(${lin(a, b)})$`),
      T(
        `Ikkala tomonni ${k} ga bo'ling.`,
        `Разделите обе части на ${k}.`,
        `Divide both sides by ${k}.`,
      ),
    ),
    `${a}*solve(${k * a}*x + ${k * b} - ${k * v}, x)[0] + ${b}`.replace('+ -', '- '),
  );
}

function feePlusRate(r: Rng): Draft {
  const fee = r.int(3, 12) * 5;
  const rate = r.int(8, 35);
  const n = r.int(4, 14);
  const total = fee + rate * n;
  return num(
    T(
      `Klub bir martalik ${fee} dollar a'zolik to'lovi va har oy ${rate} dollar oladi. Necha oydan keyin jami to'lov ${total} dollar bo'ladi?`,
      `Клуб берёт разовый взнос ${fee} долларов и ${rate} долларов за каждый месяц. Через сколько месяцев общая плата составит ${total} долларов?`,
      `A club charges a one-time registration fee of ${fee} dollars plus ${rate} dollars per month. After how many months will the total amount charged be ${total} dollars?`,
    ),
    n,
    [
      S(`$${rate}m + ${fee} = ${total}$`),
      S(`$${rate}m = ${total} - ${fee} = ${rate * n}$`),
      S(`$m = \\frac{${rate * n}}{${rate}} = ${n}$`),
    ],
    H(
      T(
        `«one-time» to'lov faqat bir marta qo'shiladi, «per month» esa oylar soniga ko'paytiriladi.`,
        `«one-time» прибавляется один раз, «per month» умножается на число месяцев.`,
        `The one-time fee is added once; the monthly charge is multiplied by the number of months.`,
      ),
      S(`$${rate}m + ${fee} = ${total}$`),
      T(
        `Avval ${fee} ni ayiring, keyin ${rate} ga bo'ling.`,
        `Сначала вычтите ${fee}, потом разделите на ${rate}.`,
        `Subtract ${fee} first, then divide by ${rate}.`,
      ),
    ),
    `solve(${rate}*m + ${fee} - ${total}, m)[0]`,
  );
}

function fractionEq(r: Rng): Draft {
  const p = r.pick([3, 4, 5, 6]);
  const q = r.pick([2, 3, 4, 5].filter((x) => x !== p));
  const a = r.int(-6, 8);
  // x/p + (x + a)/q = c with an integer solution
  const l = (p * q) / gcd(p, q);
  const x = p * r.nz(-6, 9);
  const c = x / p + (x + a) / q;
  if (!Number.isInteger(c) || x === 0 || a === 0) return fractionEq(r);
  const A = l / p;
  const B = l / q;
  return num(
    T(
      `$\\frac{x}{${p}} + \\frac{${lin(1, a)}}{${q}} = ${c}$ tenglamaning yechimi qaysi?`,
      `Каково решение уравнения $\\frac{x}{${p}} + \\frac{${lin(1, a)}}{${q}} = ${c}$?`,
      `What is the solution to the equation $\\frac{x}{${p}} + \\frac{${lin(1, a)}}{${q}} = ${c}$?`,
    ),
    x,
    [
      T(
        `Ikkala tomonni umumiy maxraj ${l} ga ko'paytiramiz: $${cv(A, 'x')} + ${cv(B, `(${lin(1, a)})`)} = ${c * l}$.`,
        `Умножаем обе части на общий знаменатель ${l}: $${cv(A, 'x')} + ${cv(B, `(${lin(1, a)})`)} = ${c * l}$.`,
        `Multiply both sides by the common denominator ${l}: $${cv(A, 'x')} + ${cv(B, `(${lin(1, a)})`)} = ${c * l}$.`,
      ),
      S(`$${lin(A + B, B * a)} = ${c * l}$`),
      S(`$${cv(A + B, 'x')} = ${c * l - B * a}$, $x = ${x}$`),
    ],
    H(
      T(
        `Kasrlardan qutulish uchun umumiy maxrajga ko'paytiring.`,
        `Избавьтесь от дробей: умножьте на общий знаменатель.`,
        `Clear the fractions by multiplying by a common denominator.`,
      ),
      S(`$${cv(A, 'x')} + ${cv(B, `(${lin(1, a)})`)} = ${l}\\cdot ${c < 0 ? `(${c})` : c}$`),
      S(`$${lin(A + B, B * a)} = ${c * l}$`),
    ),
    `solve(x/${p} + (x + (${a}))/${q} - (${c}), x)[0]`,
  );
}

function whichEqTank(r: Rng): Draft {
  const rate = r.int(3, 9);
  const t = r.int(6, 20);
  const left = r.int(4, 15) * 5;
  const start = left + rate * t;
  const w = (a: string) => `$${a}$`;
  return mc(
    T(
      `Idishda ${start} gallon suv bor va undan har daqiqada ${rate} gallon suv oqib chiqadi. $t$ daqiqadan keyin idishda ${left} gallon qolsa, vaziyatni qaysi tenglama ifodalaydi?`,
      `В баке ${start} галлонов воды, каждую минуту вытекает ${rate} галлонов. Через $t$ минут в баке осталось ${left} галлонов. Какое уравнение описывает ситуацию?`,
      `A tank contains ${start} gallons of water. Water drains from the tank at a rate of ${rate} gallons per minute. If ${left} gallons remain after $t$ minutes, which equation represents this situation?`,
    ),
    w(`${start} - ${rate}t = ${left}`),
    [
      w(`${start} + ${rate}t = ${left}`),
      w(`${left} - ${rate}t = ${start}`),
      w(`${rate}t - ${left} = ${start}`),
    ],
    [
      T(
        `$t$ daqiqada $${rate}t$ gallon chiqib ketadi, demak qolgani $${start} - ${rate}t$.`,
        `За $t$ минут вытечет $${rate}t$ галлонов, останется $${start} - ${rate}t$.`,
        `In $t$ minutes $${rate}t$ gallons drain, so $${start} - ${rate}t$ gallons remain.`,
      ),
      S(`$${start} - ${rate}t = ${left}$, $t = ${t}$`),
    ],
    H(
      T(
        `«drains» — kamayadi, «remain» — qolgani.`,
        `«drains» — убывает, «remain» — остаётся.`,
        `"Drains" means the amount decreases; "remain" is what is left.`,
      ),
      T(
        `Boshlang'ich miqdordan oqib chiqqanini ayiring.`,
        `Из начального количества вычтите вытекшее.`,
        `Subtract the drained amount from the starting amount.`,
      ),
      T(`Oqib chiqqan suv: $${rate}t$.`, `Вытекло: $${rate}t$.`, `Amount drained: $${rate}t$.`),
    ),
    `solve(Eq(${start} - ${rate}*t, ${left}), t)[0]`,
    String(t),
  );
}

function noSolutionK(r: Rng): Draft {
  const a = r.int(2, 7);
  const b = r.nz(-6, 6);
  const c = r.nz(-9, 9);
  const d = a * b + r.nz(-8, 8);
  const k = a + c;
  if (k === 0 || d === 0 || Math.abs(k) === 1) return noSolutionK(r);
  const left = `${a}(${lin(1, b)})${c < 0 ? ' - ' : ' + '}${Math.abs(c) === 1 ? '' : Math.abs(c)}x`;
  return num(
    T(
      `$${left} = kx${sN(d)}$ tenglamada $k$ — o'zgarmas son. $k$ ning qaysi qiymatida tenglamaning yechimi yo'q?`,
      `В уравнении $${left} = kx${sN(d)}$ число $k$ — постоянная. При каком значении $k$ уравнение не имеет решений?`,
      `In the equation $${left} = kx${sN(d)}$, $k$ is a constant. For what value of $k$ does the equation have no solution?`,
    ),
    k,
    [
      T(
        `Chap tomonni soddalashtiramiz: $${lin(k, a * b)}$.`,
        `Упрощаем левую часть: $${lin(k, a * b)}$.`,
        `Simplify the left side: $${lin(k, a * b)}$.`,
      ),
      T(
        `Yechim bo'lmasligi uchun $x$ oldidagi sonlar teng, ozod hadlar har xil bo'lishi kerak: $${a * b} \\ne ${d}$ bajariladi.`,
        `Решений нет, если коэффициенты при $x$ равны, а свободные члены различны: $${a * b} \\ne ${d}$ выполнено.`,
        `There is no solution when the $x$-coefficients are equal and the constants differ; $${a * b} \\ne ${d}$ holds.`,
      ),
      S(`$k = ${k}$`),
    ],
    H(
      T(
        `Yechim yo'q bo'lsa, $x$ lar qisqarib, noto'g'ri tenglik qoladi.`,
        `Если решений нет, $x$ сокращается и остаётся неверное равенство.`,
        `With no solution, the $x$-terms cancel and a false statement remains.`,
      ),
      T(
        `Chap tomonda qavsni oching va o'xshash hadlarni jamlang.`,
        `Раскройте скобки слева и приведите подобные.`,
        `Distribute on the left and combine like terms.`,
      ),
      T(
        `$k$ chap tomondagi $x$ koeffitsiyentiga teng: $${a}${sN(c)}$.`,
        `$k$ равно коэффициенту при $x$ слева: $${a}${sN(c)}$.`,
        `$k$ equals the $x$-coefficient on the left: $${a}${sN(c)}$.`,
      ),
    ),
    `expand(${a}*(x + (${b})) + (${c})*x).coeff(x, 1)`,
  );
}

function countSolutions(r: Rng): Draft {
  const a = r.int(2, 6);
  const b = r.nz(-7, 7);
  const kind = r.pick([0, 1, 2] as const);
  const c = r.int(2, 5);
  // a·c x + ... on both sides
  const left = `${c}(${lin(a, b)})`;
  const right =
    kind === 2
      ? lin(a * c, b * c)
      : kind === 0
        ? lin(a * c, b * c + r.int(1, 6))
        : lin(a * c + r.nz(-3, 3), b * c);
  if (kind === 1 && right.startsWith(lin(a * c, 0))) return countSolutions(r);
  const names = O(
    ["Yechim yo'q", 'Нет решений', 'Zero'],
    ['Aynan bitta', 'Ровно одно', 'Exactly one'],
    ["Cheksiz ko'p", 'Бесконечно много', 'Infinitely many'],
    ['Aynan ikkita', 'Ровно два', 'Exactly two'],
  );
  const why = [
    T(
      `$x$ qisqaradi, lekin ozod hadlar teng emas — yechim yo'q.`,
      `$x$ сокращается, но свободные члены не равны — решений нет.`,
      `The $x$-terms cancel but the constants differ, so there is no solution.`,
    ),
    T(
      `$x$ oldidagi sonlar har xil — aynan bitta yechim.`,
      `Коэффициенты при $x$ различны — ровно одно решение.`,
      `The $x$-coefficients differ, so there is exactly one solution.`,
    ),
    T(
      `Ikkala tomon aynan bir xil ifoda — istalgan $x$ yechim bo'ladi.`,
      `Обе части — одно и то же выражение, подходит любой $x$.`,
      `Both sides are the same expression, so every $x$ is a solution.`,
    ),
  ][kind];
  const py = `expand(${c}*(${a}*x + (${b})) - (${right.replace(/(\d)x/g, '$1*x')}))`;
  return mc(
    T(
      `$${left} = ${right}$ tenglama nechta yechimga ega?`,
      `Сколько решений имеет уравнение $${left} = ${right}$?`,
      `How many solutions does the equation $${left} = ${right}$ have?`,
    ),
    names[kind]!,
    names.filter((_, i) => i !== kind),
    [
      T(
        `Qavsni ochamiz: $${lin(a * c, b * c)} = ${right}$.`,
        `Раскрываем скобки: $${lin(a * c, b * c)} = ${right}$.`,
        `Distribute: $${lin(a * c, b * c)} = ${right}$.`,
      ),
      why!,
    ],
    H(
      T(
        `Yechish shart emas: ikkala tomonni $ax + b$ ko'rinishiga keltirib taqqoslang.`,
        `Решать не нужно: приведите обе части к виду $ax + b$ и сравните.`,
        `No need to solve: write both sides as $ax + b$ and compare.`,
      ),
      S(`$${left} = ${lin(a * c, b * c)}$`),
      T(
        `$x$ koeffitsiyentlari tengmi? Ozod hadlar-chi?`,
        `Равны ли коэффициенты при $x$? А свободные члены?`,
        `Are the $x$-coefficients equal? What about the constants?`,
      ),
    ),
    // 0: x cancels, constant stays; 1: x stays; 2: everything cancels
    `(lambda e: 2 if e == 0 else (1 if e.coeff(x, 1) != 0 else 0))(${py})`,
    String(kind),
  );
}

function infiniteSum(r: Rng): Draft {
  const p = r.int(2, 9);
  const a = r.int(2, 6);
  const b = r.nz(-8, 8);
  const q = p * b;
  return num(
    T(
      `$p(${lin(a, b)}) = ${p * a}x + q$ tenglamada $p$ va $q$ — o'zgarmas sonlar. Tenglama cheksiz ko'p yechimga ega. $p + q$ ning qiymati nechaga teng?`,
      `В уравнении $p(${lin(a, b)}) = ${p * a}x + q$ числа $p$ и $q$ — постоянные. Уравнение имеет бесконечно много решений. Чему равно $p + q$?`,
      `In the equation $p(${lin(a, b)}) = ${p * a}x + q$, $p$ and $q$ are constants. If the equation has infinitely many solutions, what is the value of $p + q$?`,
    ),
    p + q,
    [
      S(
        `$p(${lin(a, b)}) = ${a}px${b < 0 ? ' - ' : ' + '}${Math.abs(b) === 1 ? '' : Math.abs(b)}p$`,
      ),
      S(`$${a}p = ${p * a} \\Rightarrow p = ${p}$`),
      S(`$q = ${b < 0 ? '-' : ''}${Math.abs(b) === 1 ? '' : `${Math.abs(b)}\\cdot `}${p} = ${q}$`),
      S(`$p + q = ${p}${sN(q)} = ${p + q}$`),
    ],
    H(
      T(
        `Cheksiz ko'p yechim — ikkala tomon bir xil ifoda degani.`,
        `Бесконечно много решений — обе части тождественно равны.`,
        `Infinitely many solutions means both sides are the same expression.`,
      ),
      T(
        `$x$ oldidagi sonlarni tenglang: $${a}p = ${p * a}$.`,
        `Приравняйте коэффициенты при $x$: $${a}p = ${p * a}$.`,
        `Match the $x$-coefficients: $${a}p = ${p * a}$.`,
      ),
      T(
        `Keyin ozod hadlarni tenglang, oxirida yig'indini toping.`,
        `Затем приравняйте свободные члены и найдите сумму.`,
        `Then match the constants, and finally add.`,
      ),
    ),
    `(lambda p: p + p*(${b}))(solve(${a}*p - ${p * a}, p)[0])`,
  );
}

function groupValue(r: Rng): Draft {
  const h = r.nz(-8, 8);
  const v = r.nz(-9, 12);
  const a = r.int(5, 12);
  const b = r.int(2, a - 2);
  const g = `(${lin(1, h)})`;
  const total = (a - b) * v;
  return num(
    T(
      `$${a}${g} = ${b}${g}${sN(total)}$ bo'lsa, $${lin(1, h)}$ ning qiymati nechaga teng?`,
      `Если $${a}${g} = ${b}${g}${sN(total)}$, чему равно значение $${lin(1, h)}$?`,
      `If $${a}${g} = ${b}${g}${sN(total)}$, what is the value of $${lin(1, h)}$?`,
    ),
    v,
    [
      T(
        `$${lin(1, h)}$ ni bitta noma'lum deb olamiz: $u = ${lin(1, h)}$.`,
        `Обозначим $u = ${lin(1, h)}$.`,
        `Treat $${lin(1, h)}$ as one unknown: $u = ${lin(1, h)}$.`,
      ),
      S(`$${a}u - ${b}u = ${total}$, $${a - b}u = ${total}$, $u = ${v}$`),
    ],
    H(
      T(
        `Qavslarni ochish shart emas: bir xil qavsga e'tibor bering.`,
        `Скобки раскрывать не нужно: заметьте одинаковое выражение.`,
        `Do not distribute: notice the repeated expression.`,
      ),
      S(`$u = ${lin(1, h)}$, $${a}u = ${b}u${sN(total)}$`),
      S(`$${a - b}u = ${total}$`),
    ),
    `solve(${a}*(x + (${h})) - ${b}*(x + (${h})) - (${total}), x)[0] + (${h})`,
  );
}

// ───────────────────────────── linear functions ─────────────────────────────

function tableRule(r: Rng): Draft {
  const m = r.nz(-6, 7);
  const b = r.nz(-9, 12);
  const x0 = r.int(1, 3);
  const d = r.int(1, 3);
  const xs = [x0, x0 + d, x0 + 2 * d];
  if (Math.abs(m) === 1) return tableRule(r);
  return mc(
    T(
      `Jadvalda $f$ chiziqli funksiyaning $x$ ning uchta qiymatidagi qiymatlari berilgan. $f$ qaysi tenglama bilan berilgan? ${xy(
        xs,
        xs.map((x) => m * x + b),
      )}`,
      `В таблице даны значения линейной функции $f$ при трёх значениях $x$. Какая формула задаёт $f$? ${xy(
        xs,
        xs.map((x) => m * x + b),
      )}`,
      `For the linear function $f$, the table shows three values of $x$ and their corresponding values of $f(x)$. Which equation defines $f$? ${xy(
        xs,
        xs.map((x) => m * x + b),
      )}`,
    ),
    `$f(x) = ${lin(m, b)}$`,
    [
      `$f(x) = ${lin(m, m * xs[0]! + b)}$`,
      `$f(x) = ${lin(b, m)}$`,
      `$f(x) = ${lin(-m, b)}$`,
      `$f(x) = ${lin(m * d, b)}$`,
      `$f(x) = ${lin(m + 1, b)}$`,
    ],
    [
      S(`$\\frac{f(${xs[1]}) - f(${xs[0]})}{${xs[1]} - ${xs[0]}} = \\frac{${m * d}}{${d}} = ${m}$`),
      S(`$b = ${m * xs[0]! + b} - ${m < 0 ? `(${m})` : m}\\cdot ${xs[0]} = ${b}$`),
      S(`$f(x) = ${lin(m, b)}$`),
    ],
    H(
      T(
        `Burchak koeffitsiyenti: $f$ ning o'zgarishini $x$ ning o'zgarishiga bo'ling.`,
        `Угловой коэффициент: изменение $f$ делим на изменение $x$.`,
        `Slope: divide the change in $f(x)$ by the change in $x$.`,
      ),
      T(
        `Yoki tezroq: jadvaldagi bitta juftlikni variantlarga qo'yib ko'ring.`,
        `Или быстрее: подставьте пару из таблицы в варианты.`,
        `Or faster: test a pair from the table in the choices.`,
      ),
      S(`$m = \\frac{${m * d}}{${d}}$`),
    ),
    `solve([Eq(m*${xs[0]} + b, ${m * xs[0]! + b}), Eq(m*${xs[1]} + b, ${m * xs[1]! + b})], [m, b])[m]*100 + solve([Eq(m*${xs[0]} + b, ${m * xs[0]! + b}), Eq(m*${xs[1]} + b, ${m * xs[1]! + b})], [m, b])[b]`,
    String(m * 100 + b),
  );
}

const STORIES: {
  uz: (m: string, b: string) => string;
  ru: (m: string, b: string) => string;
  en: (m: string, b: string) => string;
  slope: [string, string, string];
  start: [string, string, string];
  total: [string, string, string];
  other: [string, string, string];
}[] = [
  {
    uz: (m, b) =>
      `$P(w) = ${m}w + ${b}$ funksiya ekilganidan $w$ hafta o'tgan o'simlik balandligini (santimetr) beradi.`,
    ru: (m, b) =>
      `Функция $P(w) = ${m}w + ${b}$ задаёт высоту растения (в сантиметрах) через $w$ недель после посадки.`,
    en: (m, b) =>
      `The function $P(w) = ${m}w + ${b}$ gives the height, in centimeters, of a plant $w$ weeks after it was planted.`,
    slope: [
      "O'simlik har hafta shuncha santimetr o'sadi",
      'На столько сантиметров растение вырастает за неделю',
      'The plant grows this many centimeters each week',
    ],
    start: [
      "O'simlikning ekilgan paytdagi balandligi (sm)",
      'Высота растения при посадке (см)',
      'The height, in centimeters, of the plant when it was planted',
    ],
    total: [
      "O'simlikning eng katta balandligi (sm)",
      'Наибольшая высота растения (см)',
      'The greatest height, in centimeters, the plant reaches',
    ],
    other: [
      "O'simlik o'sishdan to'xtaydigan hafta",
      'Неделя, когда растение перестаёт расти',
      'The number of weeks until the plant stops growing',
    ],
  },
  {
    uz: (m, b) =>
      `$C(n) = ${m}n + ${b}$ funksiya $n$ ta futbolka bosib chiqarish narxini (dollar) beradi.`,
    ru: (m, b) =>
      `Функция $C(n) = ${m}n + ${b}$ задаёт стоимость (в долларах) печати $n$ футболок.`,
    en: (m, b) =>
      `The function $C(n) = ${m}n + ${b}$ gives the total cost, in dollars, of printing $n$ T-shirts.`,
    slope: [
      "Har bir qo'shimcha futbolka uchun narx (dollar)",
      'Цена каждой дополнительной футболки (в долларах)',
      'The cost, in dollars, of each additional T-shirt',
    ],
    start: [
      "Futbolkalar soniga bog'liq bo'lmagan doimiy to'lov (dollar)",
      'Постоянная плата, не зависящая от числа футболок (в долларах)',
      'The fixed cost, in dollars, that does not depend on the number of T-shirts',
    ],
    total: [
      `$n$ ta futbolkaning umumiy narxi (dollar)`,
      `Полная стоимость $n$ футболок (в долларах)`,
      `The total cost, in dollars, of $n$ T-shirts`,
    ],
    other: [
      'Bosib chiqarilgan futbolkalar soni',
      'Число напечатанных футболок',
      'The number of T-shirts printed',
    ],
  },
];

function interpret(r: Rng): Draft {
  const st = r.pick(STORIES);
  const m = r.int(2, 9);
  const b = r.int(11, 60);
  const askSlope = r.int(0, 1) === 0;
  const v = askSlope ? m : b;
  const [ok, bad] = askSlope ? [st.slope, st.start] : [st.start, st.slope];
  const q = (a: string, x: string) => `${a} ${x}`;
  return mc(
    T(
      q(st.uz(`${m}`, `${b}`), `Bu masalada $${v}$ soni nimani bildiradi?`),
      q(st.ru(`${m}`, `${b}`), `Что означает число $${v}$ в этой задаче?`),
      q(st.en(`${m}`, `${b}`), `What is the best interpretation of $${v}$ in this context?`),
    ),
    O(ok)[0]!,
    O(bad, st.total, st.other),
    [
      askSlope
        ? T(
            `$${v}$ — o'zgaruvchi oldidagi son: o'zgaruvchi 1 ga oshsa, funksiya $${v}$ ga oshadi.`,
            `$${v}$ — коэффициент при переменной: она растёт на 1, функция — на $${v}$.`,
            `$${v}$ multiplies the variable: when the variable increases by 1, the function increases by $${v}$.`,
          )
        : T(
            `$${v}$ — o'zgaruvchi $0$ bo'lgandagi qiymat, ya'ni boshlang'ich qiymat.`,
            `$${v}$ — значение при нуле, то есть начальное значение.`,
            `$${v}$ is the value when the variable is $0$, that is, the starting value.`,
          ),
    ],
    H(
      T(
        `Hisoblash kerak emas. Bu son o'zgaruvchiga ko'paytirilganmi yoki alohida turibdimi?`,
        `Считать не нужно. Это число умножают на переменную или оно стоит отдельно?`,
        `Nothing to calculate. Is this number multiplied by the variable or does it stand alone?`,
      ),
      T(
        `Ko'paytirilgan son — har birlikka o'zgarish, alohida son — boshlang'ich qiymat.`,
        `Множитель — изменение на единицу, отдельное число — начальное значение.`,
        `A multiplier is the change per unit; a separate number is the starting value.`,
      ),
      T(
        `O'zgaruvchi o'rniga $0$ va $1$ qo'yib, natijalarni solishtiring.`,
        `Подставьте $0$ и $1$ и сравните результаты.`,
        `Substitute $0$ and $1$ and compare the results.`,
      ),
    ),
    askSlope ? `(${m}*1 + ${b}) - (${m}*0 + ${b})` : `${m}*0 + ${b}`,
    String(v),
  );
}

function twoValues(r: Rng): Draft {
  const m = r.nz(-7, 8);
  const b = r.int(-15, 20);
  const x1 = r.int(1, 5);
  const x2 = x1 + r.int(2, 6);
  const x3 = x2 + r.int(3, 12);
  const y = (x: number) => m * x + b;
  if (Math.abs(m) === 1) return twoValues(r);
  return num(
    T(
      `$h$ chiziqli funksiya uchun $h(${x1}) = ${y(x1)}$ va $h(${x2}) = ${y(x2)}$. $h(${x3})$ ning qiymati nechaga teng?`,
      `Для линейной функции $h$ известно, что $h(${x1}) = ${y(x1)}$ и $h(${x2}) = ${y(x2)}$. Чему равно $h(${x3})$?`,
      `For the linear function $h$, $h(${x1}) = ${y(x1)}$ and $h(${x2}) = ${y(x2)}$. What is the value of $h(${x3})$?`,
    ),
    y(x3),
    [
      S(
        `$m = \\frac{${y(x2)} - ${pn(y(x1))}}{${x2} - ${x1}} = \\frac{${y(x2) - y(x1)}}{${x2 - x1}} = ${m}$`,
      ),
      S(
        `$h(${x3}) = h(${x2}) + ${pn(m)}\\cdot (${x3} - ${x2}) = ${y(x2)}${sN(m * (x3 - x2))} = ${y(x3)}$`,
      ),
    ],
    H(
      T(
        `Avval burchak koeffitsiyentini ikki qiymatdan toping.`,
        `Сначала найдите угловой коэффициент по двум значениям.`,
        `First find the slope from the two given values.`,
      ),
      S(`$m = \\frac{${y(x2) - y(x1)}}{${x2 - x1}}$`),
      T(
        `$x$ ${x2} dan ${x3} gacha ${x3 - x2} ga oshadi — qiymatni shunga mos o'zgartiring.`,
        `$x$ растёт от ${x2} до ${x3}, на ${x3 - x2}, — измените значение соответственно.`,
        `From ${x2} to ${x3}, $x$ increases by ${x3 - x2}; change the value accordingly.`,
      ),
    ),
    `(lambda s: s[m]*${x3} + s[b])(solve([Eq(m*${x1} + b, ${y(x1)}), Eq(m*${x2} + b, ${y(x2)})], [m, b]))`,
  );
}
const pn = (n: number) => (n < 0 ? `(${n})` : String(n));

function graphLine(r: Rng): Draft {
  const dx = r.pick([1, 2, 3, 4]);
  const dy = r.nz(-4, 4);
  const b = r.int(-3, 3);
  const g = gcd(dx, dy);
  const [p, q] = [dy / g, dx / g];
  if (b === 0 || Math.abs(b + dy) > 5 || Math.abs(p / q) === 1) return graphLine(r);
  const f = (n: number, d: number) => {
    const k = frac(n, d);
    return k === '1' ? 'x' : k === '-1' ? '-x' : `${k}x`;
  };
  const e = (n: number, d: number, c: number) => `$y = ${f(n, d)}${sN(c)}$`;
  const w: Pt = [-6, 6];
  return withFig(
    mc(
      T(
        `Koordinatalar tekisligida $k$ to'g'ri chiziq ko'rsatilgan. $k$ ning tenglamasi qaysi?`,
        `В координатной плоскости показана прямая $k$, проходящая через $(0, ${b})$ и $(${dx}, ${b + dy})$. Какое у неё уравнение?`,
        `The graph of line $k$ is shown in the xy-plane. The line passes through the points $(0, ${b})$ and $(${dx}, ${b + dy})$. Which equation defines line $k$?`,
      ),
      e(p, q, b),
      [e(-p, q, b), e(q, p, b), e(p, q, -b), e(-q, p, b)],
      [
        T(
          `Chiziq $y$ o'qini $(0, ${b})$ nuqtada kesadi, demak $b = ${b}$.`,
          `Прямая пересекает ось $y$ в точке $(0, ${b})$, значит, $b = ${b}$.`,
          `The line crosses the $y$-axis at $(0, ${b})$, so $b = ${b}$.`,
        ),
        S(`$m = \\frac{${b + dy} - ${pn(b)}}{${dx} - 0} = ${frac(dy, dx)}$`),
        S(e(p, q, b)),
      ],
      H(
        T(
          `$y$ o'qi bilan kesishgan joy $b$ ni beradi.`,
          `Пересечение с осью $y$ даёт $b$.`,
          `The $y$-intercept gives $b$.`,
        ),
        T(
          `Belgilangan ikki nuqta orasida: necha katak yuqoriga (pastga) va necha katak o'ngga?`,
          `Между двумя отмеченными точками: сколько клеток вверх (вниз) и сколько вправо?`,
          `Between the two marked points, how far up (or down) and how far right?`,
        ),
        T(
          `Chiziq o'ngga qarab ${dy > 0 ? "ko'tariladi — qiyalik musbat" : 'pasayadi — qiyalik manfiy'}.`,
          `Прямая ${dy > 0 ? 'поднимается — наклон положительный' : 'опускается — наклон отрицательный'}.`,
          `The line ${dy > 0 ? 'rises, so the slope is positive' : 'falls, so the slope is negative'}.`,
        ),
      ),
      `Rational(${b + dy} - (${b}), ${dx})`,
      fracPlain(dy, dx),
    ),
    T(
      `$(0; ${b})$ va $(${dx}; ${b + dy})$ nuqtalardan o'tuvchi to'g'ri chiziq`,
      `Прямая через точки (0; ${b}) и (${dx}; ${b + dy})`,
      `A line through (0, ${b}) and (${dx}, ${b + dy})`,
    ),
    [
      { t: 'axes', x: w, y: w, grid: 1, num: 2 },
      lineIn(dy / dx, b, [-5.7, 5.7], [-5.7, 5.7]),
      dot([0, b]),
      dot([dx, b + dy]),
    ],
  );
}

function shiftedIntercept(r: Rng): Draft {
  const m = r.pick([2, 3, 4, 5, -2, -3, -4]);
  const b = r.int(-9, 9);
  const s = r.int(2, 9);
  const down = r.int(0, 1) === 0;
  const k = down ? -s : s;
  // x-intercept of g(x) = f(x) + k
  const x0 = -(b + k) / m;
  if (!Number.isInteger(x0) || x0 === 0 || b === 0) return shiftedIntercept(r);
  return num(
    T(
      `$f$ funksiya $f(x) = ${lin(m, b)}$ bilan berilgan. $g$ ning grafigi $f$ grafigini ${s} birlik ${down ? 'pastga' : 'yuqoriga'} siljitish natijasida hosil bo'lgan. $g$ grafigi $x$ o'qini $(a, 0)$ nuqtada kessa, $a$ nechaga teng?`,
      `Функция $f$ задана формулой $f(x) = ${lin(m, b)}$. График $g$ получен сдвигом графика $f$ на ${s} единиц ${down ? 'вниз' : 'вверх'}. График $g$ пересекает ось $x$ в точке $(a, 0)$. Чему равно $a$?`,
      `The function $f$ is defined by $f(x) = ${lin(m, b)}$. The graph of $y = g(x)$ in the xy-plane is the result of shifting the graph of $y = f(x)$ ${down ? 'down' : 'up'} ${s} units. If the $x$-intercept of the graph of $g$ is $(a, 0)$, what is the value of $a$?`,
    ),
    x0,
    [
      S(`$g(x) = ${lin(m, b)}${sN(k)} = ${lin(m, b + k)}$`),
      S(`$${lin(m, b + k)} = 0 \\Rightarrow x = ${x0}$`),
    ],
    H(
      T(
        `${down ? 'Pastga' : 'Yuqoriga'} siljitish formulaga $${k > 0 ? '+' : ''}${k}$ qo'shadi.`,
        `Сдвиг ${down ? 'вниз' : 'вверх'} прибавляет к формуле $${k}$.`,
        `Shifting ${down ? 'down' : 'up'} adds $${k}$ to the formula.`,
      ),
      S(`$g(x) = f(x)${sN(k)}$`),
      T(
        `$x$ o'qida $y = 0$: $${lin(m, b + k)} = 0$.`,
        `На оси $x$: $y = 0$, то есть $${lin(m, b + k)} = 0$.`,
        `On the $x$-axis $y = 0$: $${lin(m, b + k)} = 0$.`,
      ),
    ),
    `solve(${m}*x + (${b}) + (${k}), x)[0]`,
  );
}

function paramTable(r: Rng): Draft {
  const m = r.pick([2, 3, 4, 5, 6, -2, -3, -4]);
  const step = r.int(2, 4);
  const v = r.int(-6, 14);
  // h(k) = v, h(k + step) = v + m*step, h(k + n) = ?
  const n = step + r.int(2, 7);
  return num(
    T(
      `Jadvalda $h$ chiziqli funksiyaning ikki qiymati berilgan, bu yerda $k$ — o'zgarmas son. ${xy(['k', `k + ${step}`], [v, v + m * step], 'x', 'h(x)')} $h(k + ${n})$ ning qiymati nechaga teng?`,
      `В таблице даны два значения линейной функции $h$, где $k$ — постоянная. ${xy(['k', `k + ${step}`], [v, v + m * step], 'x', 'h(x)')} Чему равно $h(k + ${n})$?`,
      `The table gives two values of $x$ and their corresponding values of $h(x)$, where $h$ is a linear function and $k$ is a constant. ${xy(['k', `k + ${step}`], [v, v + m * step], 'x', 'h(x)')} What is the value of $h(k + ${n})$?`,
    ),
    v + m * n,
    [
      T(
        `$x$ ${step} ga oshganda $h$ ning o'zgarishi: $${v + m * step} - ${pn(v)} = ${m * step}$, demak qiyalik $${m}$.`,
        `Когда $x$ растёт на ${step}, $h$ меняется на $${v + m * step} - ${pn(v)} = ${m * step}$, наклон $${m}$.`,
        `When $x$ increases by ${step}, $h$ changes by $${v + m * step} - ${pn(v)} = ${m * step}$, so the slope is $${m}$.`,
      ),
      S(`$h(k + ${n}) = ${v} + ${pn(m)}\\cdot ${n} = ${v + m * n}$`),
    ],
    H(
      T(
        `$k$ ni topib bo'lmaydi va kerak ham emas: faqat $x$ ning o'zgarishi muhim.`,
        `Найти $k$ нельзя и не нужно: важно только изменение $x$.`,
        `You cannot find $k$, and you do not need it: only the change in $x$ matters.`,
      ),
      S(`$m = \\frac{${m * step}}{${step}}$`),
      T(
        `$k$ dan $k + ${n}$ gacha $x$ ${n} ga oshadi.`,
        `От $k$ до $k + ${n}$ значение $x$ растёт на ${n}.`,
        `From $k$ to $k + ${n}$, $x$ increases by ${n}.`,
      ),
    ),
    `${v} + ${n}*Rational(${m * step}, ${step})`,
  );
}

function unitChange(r: Rng): Draft {
  const p = r.int(2, 9);
  const q = r.pick([4, 5, 8, 10, 6]);
  const k = r.int(3, 9);
  const g = gcd(p, q);
  if (g === q || p === q) return unitChange(r);
  const b = r.int(10, 60);
  const up = r.int(0, 1) === 0;
  const ans = (up ? 1 : -1) * p * k + b;
  return num(
    T(
      `$y$ miqdori $x$ ga chiziqli bog'liq: $x$ har ${q} ga oshganda $y$ ${p} ga ${up ? 'oshadi' : 'kamayadi'}. $x = 0$ da $y = ${b}$. $x = ${q * k}$ da $y$ nechaga teng?`,
      `Величина $y$ линейно зависит от $x$: на каждые ${q} единиц роста $x$ величина $y$ ${up ? 'растёт' : 'уменьшается'} на ${p}. При $x = 0$ имеем $y = ${b}$. Чему равен $y$ при $x = ${q * k}$?`,
      `The relationship between $x$ and $y$ is linear. For every increase of ${q} in the value of $x$, the value of $y$ ${up ? 'increases' : 'decreases'} by ${p}. When $x = 0$, $y = ${b}$. What is the value of $y$ when $x = ${q * k}$?`,
    ),
    ans,
    [
      T(
        `$x$ ning ${q} lik qadamlari soni: $\\frac{${q * k}}{${q}} = ${k}$.`,
        `Число шагов по ${q}: $\\frac{${q * k}}{${q}} = ${k}$.`,
        `Number of steps of ${q}: $\\frac{${q * k}}{${q}} = ${k}$.`,
      ),
      S(`$y = ${b} ${up ? '+' : '-'} ${p}\\cdot ${k} = ${ans}$`),
    ],
    H(
      T(
        `$x = ${q * k}$ gacha ${q} lik qadamdan nechta bor?`,
        `Сколько шагов по ${q} до $x = ${q * k}$?`,
        `How many steps of ${q} are there up to $x = ${q * k}$?`,
      ),
      T(
        `Burchak koeffitsiyenti ${up ? '' : 'manfiy: '}$${frac(up ? p : -p, q)}$.`,
        `Угловой коэффициент $${frac(up ? p : -p, q)}$.`,
        `The slope is $${frac(up ? p : -p, q)}$.`,
      ),
      S(`$y = ${b} ${up ? '+' : '-'} ${p}\\cdot \\frac{${q * k}}{${q}}$`),
    ),
    `${b} + Rational(${up ? p : -p}, ${q})*${q * k}`,
  );
}

// ───────────────────────────── two variables ─────────────────────────────

const SHOP: [string, string, string, string, string, string][] = [
  ['chiroq', 'soat', 'ламп', 'часов', 'lamps', 'clocks'],
  ['daftar', 'albom', 'тетрадей', 'альбомов', 'notebooks', 'albums'],
  ['stul', 'stol', 'стульев', 'столов', 'chairs', 'tables'],
  ['atirgul', 'lola', 'роз', 'тюльпанов', 'roses', 'tulips'],
];

function whichCombo(r: Rng): Draft {
  const s = r.pick(SHOP);
  const a = r.int(4, 19);
  const b = a + r.int(2, 11);
  const x = r.int(5, 20);
  const y = r.int(3, 15);
  const n = a * x + b * y;
  if (x === y) return whichCombo(r);
  return mc(
    T(
      `Do'kon har bir ${s[0]}ni ${a} dollardan, har bir ${s[1]}ni ${b} dollardan sotadi. Kecha $x$ ta ${s[0]} va $y$ ta ${s[1]}dan jami ${n} dollar tushdi. Bu bog'lanishni qaysi tenglama ifodalaydi?`,
      `Магазин продаёт по ${a} и по ${b} долларов два вида товара. Вчера продали $x$ ${s[2]} по ${a} долларов и $y$ ${s[3]} по ${b} долларов, всего на ${n} долларов. Какое уравнение описывает эту зависимость?`,
      `A store sells ${s[4]} for ${a} dollars each and ${s[5]} for ${b} dollars each. Yesterday the store sold $x$ ${s[4]} and $y$ ${s[5]} for a total of ${n} dollars. Which equation represents this relationship?`,
    ),
    `$${a}x + ${b}y = ${n}$`,
    [`$${b}x + ${a}y = ${n}$`, `$x + y = ${n}$`, `$${a + b}(x + y) = ${n}$`],
    [
      T(
        `$x$ ta ${s[0]}dan $${a}x$, $y$ ta ${s[1]}dan $${b}y$ dollar tushadi.`,
        `Первый товар даёт $${a}x$ долларов, второй — $${b}y$.`,
        `The ${s[4]} bring in $${a}x$ dollars and the ${s[5]} bring in $${b}y$ dollars.`,
      ),
      S(`$${a}x + ${b}y = ${n}$`),
    ],
    H(
      T(
        `Narxni soniga ko'paytiring.`,
        `Умножьте цену на количество.`,
        `Multiply each price by the number sold.`,
      ),
      T(`Qaysi narx $x$ ga tegishli?`, `Какая цена относится к $x$?`, `Which price goes with $x$?`),
      S(`$${a}x + ${b}y = \\ldots$`),
    ),
    `${a}*${x} + ${b}*${y}`,
    String(n),
  );
}

function pointOnLine(r: Rng): Draft {
  const a = r.int(2, 9);
  const b = r.nz(-8, 9);
  const x = r.nz(-6, 7);
  const y = r.nz(-6, 7);
  const c = a * x + b * y;
  if (Math.abs(b) === 1) return pointOnLine(r);
  return num(
    T(
      `$(${x}, k)$ nuqta $${axby(a, b)} = ${c}$ to'g'ri chiziqda yotadi. $k$ ning qiymati nechaga teng?`,
      `Точка $(${x}, k)$ лежит на прямой $${axby(a, b)} = ${c}$. Чему равно $k$?`,
      `In the xy-plane, the point $(${x}, k)$ lies on the graph of $${axby(a, b)} = ${c}$. What is the value of $k$?`,
    ),
    y,
    [
      S(`$${a}\\cdot ${pn(x)}${b < 0 ? ' - ' : ' + '}${Math.abs(b)}k = ${c}$`),
      S(`$${cv(b, 'k')} = ${c - a * x} \\Rightarrow k = ${y}$`),
    ],
    H(
      T(
        `Nuqta chiziqda yotsa, koordinatalari tenglamani qanoatlantiradi.`,
        `Если точка лежит на прямой, её координаты подходят в уравнение.`,
        `If a point lies on the line, its coordinates satisfy the equation.`,
      ),
      T(
        `$x = ${x}$, $y = k$ ni qo'ying.`,
        `Подставьте $x = ${x}$, $y = k$.`,
        `Substitute $x = ${x}$ and $y = k$.`,
      ),
      S(`$${a * x}${b < 0 ? ' - ' : ' + '}${Math.abs(b)}k = ${c}$`),
    ),
    `solve(${a}*(${x}) + (${b})*k - (${c}), k)[0]`,
  );
}

function perpIntercept(r: Rng): Draft {
  const p = r.pick([2, 3, 4, 5]);
  const q = r.pick([1, 2, 3].filter((x) => gcd(x, p) === 1));
  const neg = r.int(0, 1) === 0;
  // given slope ±q/p, perpendicular ∓p/q
  const n = neg ? -q : q;
  const x0 = q * r.nz(-3, 3);
  const y0 = r.int(-6, 9);
  const b0 = r.nz(-9, 9);
  const mP = -p / n;
  const ans = y0 - mP * x0;
  if (ans === 0 || y0 === 0) return perpIntercept(r);
  return num(
    T(
      `$j$ to'g'ri chiziq $y = ${frac(n, p)}x${sN(b0)}$ tenglama bilan berilgan. $k$ to'g'ri chiziq $j$ ga perpendikulyar va $(${x0}, ${y0})$ nuqtadan o'tadi. $k$ ning $y$ o'qi bilan kesishish nuqtasi $(0, b)$ bo'lsa, $b$ nechaga teng?`,
      `Прямая $j$ задана уравнением $y = ${frac(n, p)}x${sN(b0)}$. Прямая $k$ перпендикулярна $j$ и проходит через точку $(${x0}, ${y0})$. Прямая $k$ пересекает ось $y$ в точке $(0, b)$. Чему равно $b$?`,
      `Line $j$ is defined by $y = ${frac(n, p)}x${sN(b0)}$. Line $k$ is perpendicular to line $j$ in the xy-plane and passes through the point $(${x0}, ${y0})$. If the $y$-intercept of line $k$ is $(0, b)$, what is the value of $b$?`,
    ),
    ans,
    [
      T(
        `Perpendikulyar chiziqning qiyaligi — teskari son, ishorasi qarama-qarshi: $${frac(-p, n)}$.`,
        `Наклон перпендикуляра — обратное число с другим знаком: $${frac(-p, n)}$.`,
        `The perpendicular slope is the negative reciprocal: $${frac(-p, n)}$.`,
      ),
      S(`$${y0} = ${frac(-p, n)}\\cdot ${pn(x0)} + b$`),
      S(`$b = ${y0} - ${pn(mP * x0)} = ${ans}$`),
    ],
    H(
      T(
        `Perpendikulyar chiziqlarda qiyaliklar ko'paytmasi $-1$ ga teng.`,
        `У перпендикулярных прямых произведение наклонов равно $-1$.`,
        `The slopes of perpendicular lines multiply to $-1$.`,
      ),
      S(`$m_k = ${frac(-p, n)}$`),
      T(
        `$(${x0}, ${y0})$ ni $y = m_k x + b$ ga qo'ying.`,
        `Подставьте $(${x0}, ${y0})$ в $y = m_k x + b$.`,
        `Substitute $(${x0}, ${y0})$ into $y = m_k x + b$.`,
      ),
    ),
    `${y0} - (-1/Rational(${n}, ${p}))*(${x0})`,
  );
}

function parallelStandard(r: Rng): Draft {
  const a = r.int(2, 7);
  const b = r.pick([2, 3, 4, 5, 7].filter((x) => gcd(x, a) === 1));
  const c = r.int(5, 30);
  const x0 = b * r.nz(-2, 2);
  const y0 = r.nz(-7, 8);
  // slope -a/b, through (x0, y0): y = -a/b x + y0 + a x0 / b
  const k = y0 + (a * x0) / b;
  if (k === 0) return parallelStandard(r);
  const e = (n: number, d: number, i: number) => `$y = ${frac(n, d)}x${sN(i)}$`;
  return mc(
    T(
      `$t$ to'g'ri chiziq $${a}x + ${b}y = ${c}$ chiziqqa parallel va $(${x0}, ${y0})$ nuqtadan o'tadi. $t$ ning tenglamasi qaysi?`,
      `Прямая $t$ параллельна прямой $${a}x + ${b}y = ${c}$ и проходит через точку $(${x0}, ${y0})$. Какое у неё уравнение?`,
      `In the xy-plane, line $t$ is parallel to the graph of $${a}x + ${b}y = ${c}$ and passes through the point $(${x0}, ${y0})$. Which equation defines line $t$?`,
    ),
    e(-a, b, k),
    [e(a, b, k), e(b, a, k), e(-a, b, -k), e(-b, a, k), e(-a, b, k + 1)],
    [
      S(`$${a}x + ${b}y = ${c} \\Rightarrow y = ${frac(-a, b)}x + ${frac(c, b)}$`),
      T(
        `Parallel chiziqning qiyaligi ham $${frac(-a, b)}$.`,
        `У параллельной прямой тот же наклон $${frac(-a, b)}$.`,
        `A parallel line has the same slope, $${frac(-a, b)}$.`,
      ),
      S(`$b = ${y0} - ${pn((-a * x0) / b)} = ${k}$`),
    ],
    H(
      T(
        `Berilgan tenglamani $y = mx + b$ ko'rinishiga keltiring.`,
        `Приведите данное уравнение к виду $y = mx + b$.`,
        `Rewrite the given equation as $y = mx + b$.`,
      ),
      S(`$m = -\\frac{A}{B} = ${frac(-a, b)}$`),
      T(
        `Nuqtani qo'yib, $b$ ni toping.`,
        `Подставьте точку и найдите $b$.`,
        `Use the point to find $b$.`,
      ),
    ),
    `${y0} - Rational(${-a}, ${b})*(${x0})`,
    String(k),
  );
}

function perpSlopeStandard(r: Rng): Draft {
  const a = r.int(2, 11);
  const b = r.nz(-9, 9);
  const c = r.int(3, 25);
  if (Math.abs(b) === 1 || gcd(a, b) > 1) return perpSlopeStandard(r);
  // slope of line: -a/b, perpendicular: b/a
  return mcf(
    T(
      `$p$ to'g'ri chiziq $${axby(a, b)} = ${c}$ tenglama bilan berilgan. $r$ to'g'ri chiziq $p$ ga perpendikulyar. $r$ ning burchak koeffitsiyenti nechaga teng?`,
      `Прямая $p$ задана уравнением $${axby(a, b)} = ${c}$. Прямая $r$ перпендикулярна прямой $p$. Чему равен угловой коэффициент прямой $r$?`,
      `Line $p$ is defined by $${axby(a, b)} = ${c}$. Line $r$ is perpendicular to line $p$ in the xy-plane. What is the slope of line $r$?`,
    ),
    [b, a],
    [
      [-a, b],
      [-b, a],
      [a, b],
    ],
    [S(`$m_p = -\\frac{A}{B} = ${frac(-a, b)}$`), S(`$m_r = -\\frac{1}{m_p} = ${frac(b, a)}$`)],
    H(
      T(
        `Avval $p$ ning qiyaligini toping, keyin perpendikulyarnikini.`,
        `Сначала найдите наклон $p$, потом перпендикуляра.`,
        `Find the slope of $p$ first, then the perpendicular slope.`,
      ),
      S(`$Ax + By = C \\Rightarrow m = -\\frac{A}{B}$`),
      S(`$m_r = -1 : \\left(${frac(-a, b)}\\right)$`),
    ),
    `-1/Rational(${-a}, ${b})`,
  );
}

function axesTriangle(r: Rng): Draft {
  const x0 = r.int(3, 12);
  const y0 = r.int(3, 12);
  const g = gcd(x0, y0);
  const a = y0 / g;
  const b = x0 / g;
  const c = (x0 * y0) / g;
  const area = (x0 * y0) / 2;
  if (x0 === y0) return axesTriangle(r);
  const m = Math.max(x0, y0) + 2;
  return withFig(
    num(
      T(
        `$${axby(a, b)} = ${c}$ to'g'ri chiziq va koordinata o'qlari uchburchak hosil qiladi. Uchburchakning yuzi necha kvadrat birlik?`,
        `Прямая $${axby(a, b)} = ${c}$ и оси координат образуют треугольник. Чему равна его площадь в квадратных единицах?`,
        `In the xy-plane, the graph of $${axby(a, b)} = ${c}$, the $x$-axis, and the $y$-axis form a triangle. What is the area, in square units, of the triangle?`,
      ),
      area,
      [
        S(`$y = 0 \\Rightarrow x = \\frac{${c}}{${a}} = ${x0}$`),
        S(`$x = 0 \\Rightarrow y = \\frac{${c}}{${b}} = ${y0}$`),
        S(`$\\frac{1}{2}\\cdot ${x0}\\cdot ${y0} = ${area}$`),
      ],
      H(
        T(
          `Chiziq o'qlarni kesadigan nuqtalarni toping.`,
          `Найдите точки пересечения прямой с осями.`,
          `Find where the line crosses each axis.`,
        ),
        T(
          `$x$ o'qida $y = 0$, $y$ o'qida $x = 0$.`,
          `На оси $x$ имеем $y = 0$, на оси $y$ имеем $x = 0$.`,
          `On the $x$-axis $y = 0$; on the $y$-axis $x = 0$.`,
        ),
        T(
          `Katetlar: ${x0} va ${y0}. Yuza — ko'paytmaning yarmi.`,
          `Катеты ${x0} и ${y0}. Площадь — половина произведения.`,
          `The legs are ${x0} and ${y0}. The area is half their product.`,
        ),
      ),
      `Rational(1, 2)*Rational(${c}, ${a})*Rational(${c}, ${b})`,
    ),
    T(
      `Koordinata o'qlari va to'g'ri chiziq hosil qilgan uchburchak`,
      `Треугольник, образованный осями и прямой`,
      `Triangle formed by the axes and the line`,
    ),
    [
      {
        t: 'poly',
        p: [
          [0, 0],
          [x0, 0],
          [0, y0],
        ],
        shade: true,
      },
      { t: 'axes', x: [-1, m], y: [-1, m] },
      lineIn(-y0 / x0, y0, [-1, m], [-1, m]),
    ],
    240,
  );
}

function interceptParam(r: Rng): Draft {
  const p = r.int(2, 9);
  const q = r.int(2, 9);
  if (p === q || gcd(p, q) > 1) return interceptParam(r);
  // ax + by = c, x-intercept (p, 0), y-intercept (0, q): a/b = q/p
  return num(
    T(
      `$ax + by = c$ tenglamada $a$, $b$ va $c$ — musbat o'zgarmas sonlar. Uning grafigi $x$ o'qini $(${p}, 0)$, $y$ o'qini $(0, ${q})$ nuqtada kesadi. $\\frac{a}{b}$ ning qiymati nechaga teng?`,
      `В уравнении $ax + by = c$ числа $a$, $b$ и $c$ — положительные постоянные. График пересекает ось $x$ в точке $(${p}, 0)$, а ось $y$ — в точке $(0, ${q})$. Чему равно $\\frac{a}{b}$?`,
      `In the equation $ax + by = c$, $a$, $b$, and $c$ are positive constants. The graph of the equation in the xy-plane has an $x$-intercept of $(${p}, 0)$ and a $y$-intercept of $(0, ${q})$. What is the value of $\\frac{a}{b}$?`,
    ),
    q / p,
    [
      S(`$${p}a = c$, $${q}b = c$`),
      S(`$${p}a = ${q}b \\Rightarrow \\frac{a}{b} = \\frac{${q}}{${p}}$`),
      T(
        `Tekshiruv: qiyalik $-\\frac{a}{b}$ ham $-\\frac{${q}}{${p}}$ ga teng.`,
        `Проверка: наклон $-\\frac{a}{b}$ тоже равен $-\\frac{${q}}{${p}}$.`,
        `Check: the slope $-\\frac{a}{b}$ is also $-\\frac{${q}}{${p}}$.`,
      ),
    ],
    H(
      T(
        `Ikkala nuqtani tenglamaga qo'ying.`,
        `Подставьте обе точки в уравнение.`,
        `Substitute both points into the equation.`,
      ),
      S(`$a\\cdot ${p} = c$, $b\\cdot ${q} = c$`),
      T(
        `Ikkala ifoda $c$ ga teng, demak o'zaro teng.`,
        `Оба выражения равны $c$, значит, равны между собой.`,
        `Both equal $c$, so they equal each other.`,
      ),
    ),
    `solve(${p}*a - ${q}, a)[0]`,
    fracPlain(q, p),
  );
}

// ───────────────────────────── systems ─────────────────────────────

const sys = (e1: string, e2: string) => `$\\begin{cases} ${e1} \\\\ ${e2} \\end{cases}$`;

function sysAsk(r: Rng): Draft {
  const x = r.nz(-6, 8);
  const y = r.nz(-6, 8);
  const a = r.int(3, 8);
  const b = r.nz(-5, 6);
  const c = r.int(1, a - 1);
  const d = r.nz(-5, 6);
  // subtracting gives the asked expression directly
  const p = a - c;
  const q = b - d;
  if (q === 0 || a * d === b * c) return sysAsk(r);
  const e1 = `${axby(a, b)} = ${a * x + b * y}`;
  const e2 = `${axby(c, d)} = ${c * x + d * y}`;
  const v = p * x + q * y;
  return num(
    T(
      `Berilgan sistemaning yechimi $(x, y)$. $${axby(p, q)}$ ning qiymati nechaga teng? ${sys(e1, e2)}`,
      `Решение данной системы — $(x, y)$. Чему равно значение $${axby(p, q)}$? ${sys(e1, e2)}`,
      `The solution to the given system of equations is $(x, y)$. What is the value of $${axby(p, q)}$? ${sys(e1, e2)}`,
    ),
    v,
    [
      T(
        `Birinchi tenglamadan ikkinchisini ayiramiz.`,
        `Вычтем второе уравнение из первого.`,
        `Subtract the second equation from the first.`,
      ),
      S(`$${axby(p, q)} = ${a * x + b * y} - ${pn(c * x + d * y)} = ${v}$`),
    ],
    H(
      T(
        `$x$ va $y$ ni alohida topish shart emas.`,
        `Искать $x$ и $y$ по отдельности не обязательно.`,
        `You may not need $x$ and $y$ separately.`,
      ),
      T(
        `So'ralgan ifodani tenglamalarni qo'shib yoki ayirib hosil qilib bo'ladimi?`,
        `Можно ли получить нужное выражение сложением или вычитанием уравнений?`,
        `Can you get the expression by adding or subtracting the equations?`,
      ),
      S(`$${a}x - ${cv(c, 'x')} = ${cv(p, 'x')}$`),
    ),
    `(lambda s: ${p}*s[x] + (${q})*s[y])(solve([Eq(${a}*x + (${b})*y, ${a * x + b * y}), Eq(${c}*x + (${d})*y, ${c * x + d * y})], [x, y]))`,
  );
}

function whichSystem(r: Rng): Draft {
  const a = r.int(3, 9);
  const b = a + r.int(2, 8);
  const x = r.int(8, 40);
  const y = r.int(8, 40);
  const n = x + y;
  const t = a * x + b * y;
  if (x === y) return whichSystem(r);
  return mc(
    T(
      `Teatrda bolalar chiptasi ${a} dollar, kattalar chiptasi ${b} dollar. Jami ${n} ta chipta ${t} dollarga sotildi. $x$ ta bolalar va $y$ ta kattalar chiptasi sotilgan bo'lsa, vaziyatni qaysi sistema ifodalaydi?`,
      `Детский билет в театр стоит ${a} долларов, взрослый — ${b} долларов. Всего продали ${n} билетов на ${t} долларов. Если детских было $x$, а взрослых $y$, какая система описывает ситуацию?`,
      `At a theater, child tickets cost ${a} dollars each and adult tickets cost ${b} dollars each. A total of ${n} tickets were sold for ${t} dollars. If $x$ child tickets and $y$ adult tickets were sold, which system of equations represents this situation?`,
    ),
    sys(`x + y = ${n}`, `${a}x + ${b}y = ${t}`),
    [
      sys(`x + y = ${n}`, `${b}x + ${a}y = ${t}`),
      sys(`x + y = ${t}`, `${a}x + ${b}y = ${n}`),
      sys(`${a}x + ${b}y = ${n}`, `${b}x + ${a}y = ${t}`),
    ],
    [
      T(
        `Chiptalar soni: $x + y = ${n}$.`,
        `Количество билетов: $x + y = ${n}$.`,
        `Number of tickets: $x + y = ${n}$.`,
      ),
      T(
        `Pul: $${a}x + ${b}y = ${t}$.`,
        `Деньги: $${a}x + ${b}y = ${t}$.`,
        `Money: $${a}x + ${b}y = ${t}$.`,
      ),
    ],
    H(
      T(
        `Ikkita narsa berilgan: chiptalar soni va tushgan pul.`,
        `Даны две величины: число билетов и выручка.`,
        `Two totals are given: the number of tickets and the money.`,
      ),
      T(
        `Soni tenglamasida narxlar qatnashmaydi.`,
        `В уравнении для количества цен нет.`,
        `The equation for the number of tickets has no prices in it.`,
      ),
      T(
        `$x$ — bolalar chiptasi, uning narxi ${a}.`,
        `$x$ — детские билеты по ${a}.`,
        `$x$ counts child tickets, which cost ${a} each.`,
      ),
    ),
    `(lambda s: s[x])(solve([Eq(x + y, ${n}), Eq(${a}*x + ${b}*y, ${t})], [x, y]))`,
    String(x),
  );
}

function sysGraph(r: Rng): Draft {
  const x = r.nz(-3, 4);
  const y = r.nz(-3, 4);
  const m1 = r.pick([1, 2, -1, -2]);
  const m2 = r.pick([0.5, -0.5, 1, -1, -2, 2].filter((m) => m !== m1));
  const b1 = y - m1 * x;
  const b2 = y - m2 * x;
  if (Math.abs(b1) > 5 || Math.abs(b2) > 5 || !Number.isInteger(b2) || x === y || b1 === b2)
    return sysGraph(r);
  const P = (a: number, b: number) => `$(${a}, ${b})$`;
  const w: Pt = [-6, 6];
  return withFig(
    mc(
      T(
        `Ikki chiziqli tenglamadan iborat sistemaning grafigi ko'rsatilgan. Chiziqlarning $y$ o'qi bilan kesishish nuqtalari $(0, ${b1})$ va $(0, ${b2})$. Sistemaning yechimi qaysi nuqta?`,
        `Показан график системы двух линейных уравнений. Прямые пересекают ось $y$ в точках $(0, ${b1})$ и $(0, ${b2})$. Какая точка — решение системы?`,
        `The graph of a system of two linear equations is shown. The $y$-intercepts of the lines are $(0, ${b1})$ and $(0, ${b2})$. What is the solution $(x, y)$ to the system?`,
      ),
      P(x, y),
      [P(y, x), P(0, b1), P(0, b2), P(-x, y), P(x, -y)],
      [
        T(
          `Sistemaning yechimi — ikkala chiziqda yotgan nuqta, ya'ni kesishish nuqtasi.`,
          `Решение системы — точка, лежащая на обеих прямых, то есть точка пересечения.`,
          `The solution is the point that lies on both lines: their point of intersection.`,
        ),
        T(
          `Chizmadan o'qiymiz: $x = ${x}$, $y = ${y}$.`,
          `Читаем по графику: $x = ${x}$, $y = ${y}$.`,
          `Read it from the graph: $x = ${x}$, $y = ${y}$.`,
        ),
      ],
      H(
        T(
          `Yechim ikkala tenglamani bir vaqtda qanoatlantiradi.`,
          `Решение удовлетворяет обоим уравнениям сразу.`,
          `The solution satisfies both equations at once.`,
        ),
        T(`Chiziqlar qayerda kesishadi?`, `Где пересекаются прямые?`, `Where do the lines cross?`),
        T(
          `Avval $x$ (gorizontal), keyin $y$ (vertikal) yoziladi.`,
          `Сначала пишется $x$ (по горизонтали), потом $y$.`,
          `Write $x$ (horizontal) first, then $y$ (vertical).`,
        ),
      ),
      `(lambda s: 10*s[x] + s[y])(solve([Eq(y, ${m1}*x + (${b1})), Eq(y, Rational(${m2 * 2}, 2)*x + (${b2}))], [x, y]))`,
      String(10 * x + y),
    ),
    T(
      `Ikki to'g'ri chiziq (${x}; ${y}) nuqtada kesishadi`,
      `Две прямые пересекаются в точке (${x}; ${y})`,
      `Two lines that cross at (${x}, ${y})`,
    ),
    [
      { t: 'axes', x: w, y: w, grid: 1, num: 2 },
      lineIn(m1, b1, [-5.7, 5.7], [-5.7, 5.7]),
      lineIn(m2, b2, [-5.7, 5.7], [-5.7, 5.7]),
    ],
  );
}

function sysMultiple(r: Rng): Draft {
  const x = r.int(-4, 9);
  const y = r.nz(-5, 7);
  const a = r.int(2, 5);
  const b = r.int(2, 6);
  const c = r.int(2, 7);
  const d = -r.int(1, 5);
  const k = r.int(2, 6);
  if (x === 0 || a * d === b * c) return sysMultiple(r);
  return num(
    T(
      `$(x, y)$ berilgan sistemaning yechimi bo'lsa, $${k}x$ ning qiymati nechaga teng? ${sys(`${axby(a, b)} = ${a * x + b * y}`, `${axby(c, d)} = ${c * x + d * y}`)}`,
      `Если $(x, y)$ — решение данной системы, чему равно $${k}x$? ${sys(`${axby(a, b)} = ${a * x + b * y}`, `${axby(c, d)} = ${c * x + d * y}`)}`,
      `If $(x, y)$ is the solution to the given system of equations, what is the value of $${k}x$? ${sys(`${axby(a, b)} = ${a * x + b * y}`, `${axby(c, d)} = ${c * x + d * y}`)}`,
    ),
    k * x,
    [
      T(
        `$y$ ni yo'qotamiz: birinchisini $${-d}$ ga, ikkinchisini $${b}$ ga ko'paytirib qo'shamiz.`,
        `Исключаем $y$: первое умножаем на $${-d}$, второе на $${b}$ и складываем.`,
        `Eliminate $y$: multiply the first equation by $${-d}$ and the second by $${b}$, then add.`,
      ),
      S(`$${-d * a + b * c}x = ${(-d * a + b * c) * x} \\Rightarrow x = ${x}$`),
      T(
        `So'ralgan narsa $x$ emas: $${k}x = ${k * x}$.`,
        `Спрашивают не $x$: $${k}x = ${k * x}$.`,
        `The question asks for $${k}x$, not $x$: $${k}x = ${k * x}$.`,
      ),
    ],
    H(
      T(
        `$y$ oldidagi ishoralar qarama-qarshi — qo'shish usuli qulay.`,
        `Знаки при $y$ противоположны — удобен метод сложения.`,
        `The $y$-terms have opposite signs, so elimination works well.`,
      ),
      S(`$${-d * a + b * c}x = ${(-d * a + b * c) * x}$`),
      T(
        `Oxirida $x$ ni ${k} ga ko'paytirishni unutmang.`,
        `Не забудьте в конце умножить $x$ на ${k}.`,
        `Remember to multiply $x$ by ${k} at the end.`,
      ),
    ),
    `${k}*(lambda s: s[x])(solve([Eq(${a}*x + ${b}*y, ${a * x + b * y}), Eq(${c}*x + (${d})*y, ${c * x + d * y})], [x, y]))`,
  );
}

function infiniteSys(r: Rng): Draft {
  const a = r.int(2, 5);
  const b = r.int(2, 7);
  const c = r.int(3, 11);
  const k = r.int(2, 5);
  if (gcd(gcd(a, b), c) > 1) return infiniteSys(r);
  return num(
    T(
      `Berilgan sistemada $p$ va $q$ — o'zgarmas sonlar. Sistema cheksiz ko'p yechimga ega bo'lsa, $p + q$ nechaga teng? ${sys(`${axby(a, b)} = ${c}`, `px + ${b * k}y = q`)}`,
      `В данной системе $p$ и $q$ — постоянные. Если система имеет бесконечно много решений, чему равно $p + q$? ${sys(`${axby(a, b)} = ${c}`, `px + ${b * k}y = q`)}`,
      `In the given system of equations, $p$ and $q$ are constants. If the system has infinitely many solutions, what is the value of $p + q$? ${sys(`${axby(a, b)} = ${c}`, `px + ${b * k}y = q`)}`,
    ),
    k * (a + c),
    [
      T(
        `Ikkala tenglama bitta to'g'ri chiziqni bildirishi kerak. $y$ koeffitsiyentlaridan: $\\frac{${b * k}}{${b}} = ${k}$.`,
        `Оба уравнения должны задавать одну прямую. По коэффициентам при $y$: $\\frac{${b * k}}{${b}} = ${k}$.`,
        `Both equations must describe the same line. From the $y$-coefficients: $\\frac{${b * k}}{${b}} = ${k}$.`,
      ),
      S(`$p = ${k}\\cdot ${a} = ${k * a}$, $q = ${k}\\cdot ${c} = ${k * c}$`),
      S(`$p + q = ${k * (a + c)}$`),
    ],
    H(
      T(
        `Cheksiz ko'p yechim — tenglamalar bir-biriga karrali.`,
        `Бесконечно много решений — уравнения пропорциональны.`,
        `Infinitely many solutions: one equation is a multiple of the other.`,
      ),
      T(
        `$${b}y$ nechaga ko'paytirilsa $${b * k}y$ bo'ladi?`,
        `На сколько умножили $${b}y$, чтобы получить $${b * k}y$?`,
        `By what number is $${b}y$ multiplied to get $${b * k}y$?`,
      ),
      T(
        `Birinchi tenglamaning hamma hadini ${k} ga ko'paytiring.`,
        `Умножьте все члены первого уравнения на ${k}.`,
        `Multiply every term of the first equation by ${k}.`,
      ),
    ),
    `(lambda t: t*${a} + t*${c})(solve(${b}*t - ${b * k}, t)[0])`,
  );
}

function noSolutionSys(r: Rng): Draft {
  const a = r.int(2, 9);
  const b = r.int(2, 9);
  const c = r.int(2, 7);
  // ax - by = d ;  cx = ky + e  → no solution when a/c = b/k
  const k = (b * c) / a;
  if (gcd(b * c, a) !== 1 && Number.isInteger(k) && r.int(0, 2) > 0) return noSolutionSys(r);
  const d = r.int(3, 17);
  const e = r.int(3, 17);
  if (gcd(a, b) > 1 || a === c || d * c === e * a) return noSolutionSys(r);
  return num(
    T(
      `Berilgan sistemada $k$ — o'zgarmas son. Sistemaning yechimi bo'lmasa, $k$ nechaga teng? ${sys(`${a}x - ${b}y = ${d}`, `${c}x = ky + ${e}`)}`,
      `В данной системе $k$ — постоянная. Если система не имеет решений, чему равно $k$? ${sys(`${a}x - ${b}y = ${d}`, `${c}x = ky + ${e}`)}`,
      `In the given system of equations, $k$ is a constant. If the system has no solution, what is the value of $k$? ${sys(`${a}x - ${b}y = ${d}`, `${c}x = ky + ${e}`)}`,
    ),
    k,
    [
      T(
        `Ikkinchi tenglamani bir xil ko'rinishga keltiramiz: $${c}x - ky = ${e}$.`,
        `Приводим второе уравнение к тому же виду: $${c}x - ky = ${e}$.`,
        `Write the second equation in the same form: $${c}x - ky = ${e}$.`,
      ),
      S(
        `$\\frac{${a}}{${c}} = \\frac{${b}}{k} \\Rightarrow k = \\frac{${b * c}}{${a}}${gcd(b * c, a) > 1 ? ` = ${frac(b * c, a)}` : ''}$`,
      ),
      T(
        `Ozod hadlar nisbati boshqa: $\\frac{${d}}{${e}} \\ne \\frac{${a}}{${c}}$, demak chiziqlar ustma-ust tushmaydi.`,
        `Отношение свободных членов другое: $\\frac{${d}}{${e}} \\ne \\frac{${a}}{${c}}$, прямые не совпадают.`,
        `The constants have a different ratio, $\\frac{${d}}{${e}} \\ne \\frac{${a}}{${c}}$, so the lines do not coincide.`,
      ),
    ],
    H(
      T(
        `Yechim yo'q — chiziqlar parallel va har xil.`,
        `Решений нет — прямые параллельны и различны.`,
        `No solution means the lines are parallel and distinct.`,
      ),
      T(
        `Avval ikkala tenglamani $Ax + By = C$ ko'rinishiga keltiring.`,
        `Сначала приведите оба уравнения к виду $Ax + By = C$.`,
        `First put both equations in the form $Ax + By = C$.`,
      ),
      S(`$\\frac{${a}}{${c}} = \\frac{${b}}{k}$`),
    ),
    `solve(${a}*k - ${b * c}, k)[0]`,
    fracPlain(b * c, a),
  );
}

function mixture(r: Rng): Draft {
  const p = r.pick([10, 15, 20, 25]);
  const q = r.pick([40, 45, 50, 60]);
  const x = r.int(2, 12) * 5;
  const y = r.int(2, 12) * 5;
  const n = x + y;
  const m = (p * x + q * y) / n;
  if (!Number.isInteger(m) || x === y || m === 30 + p) return mixture(r);
  return num(
    T(
      `Kimyogar ${p} % li va ${q} % li tuz eritmalarini aralashtirib, ${n} millilitr ${m} % li eritma tayyorlamoqchi. ${q} % li eritmadan necha millilitr kerak?`,
      `Химик смешивает ${p}%-й и ${q}%-й растворы соли, чтобы получить ${n} миллилитров ${m}%-го раствора. Сколько миллилитров ${q}%-го раствора нужно?`,
      `A chemist will mix a solution that is ${p}% salt by volume with a solution that is ${q}% salt by volume to make ${n} milliliters of a solution that is ${m}% salt by volume. How many milliliters of the ${q}% solution are needed?`,
    ),
    y,
    [
      S(`$x + y = ${n}$`),
      S(`$${p}x + ${q}y = ${m}\\cdot ${n} = ${m * n}$`),
      S(
        `$${p}(${n} - y) + ${q}y = ${m * n} \\Rightarrow ${q - p}y = ${m * n - p * n} \\Rightarrow y = ${y}$`,
      ),
    ],
    H(
      T(
        `Ikki tenglama tuzing: umumiy hajm va tuz miqdori.`,
        `Составьте два уравнения: общий объём и количество соли.`,
        `Write two equations: total volume and amount of salt.`,
      ),
      S(`$x + y = ${n}$, $${p}x + ${q}y = ${m}\\cdot ${n}$`),
      S(`$x = ${n} - y$`),
    ),
    `solve(${p}*(${n} - y) + ${q}*y - ${m * n}, y)[0]`,
  );
}

function lineOfSolutions(r: Rng): Draft {
  const b = r.int(2, 6);
  const a = r.int(1, 7);
  const c = r.int(2, 11);
  const k = r.int(2, 5);
  if (gcd(a, b) > 1 || gcd(c, b) > 1) return lineOfSolutions(r);
  const P = (n: number, d: number, s: number) => {
    const f = frac(n, d);
    const body = f === '1' ? 'r' : f === '-1' ? '-r' : `${f}r`;
    return `$\\left(r, ${body}${s > 0 ? '+' : '-'} ${frac(Math.abs(c), b)}\\right)$`;
  };
  return mc(
    T(
      `Har bir haqiqiy $r$ uchun quyidagi nuqtalardan qaysi biri berilgan sistemadagi har bir tenglamaning grafigida yotadi? ${sys(`${axby(a, b)} = ${c}`, `${axby(a * k, b * k)} = ${c * k}`)}`,
      `Какая из точек лежит на графике каждого уравнения данной системы при любом действительном $r$? ${sys(`${axby(a, b)} = ${c}`, `${axby(a * k, b * k)} = ${c * k}`)}`,
      `For each real number $r$, which of the following points lies on the graph of each equation in the xy-plane for the given system? ${sys(`${axby(a, b)} = ${c}`, `${axby(a * k, b * k)} = ${c * k}`)}`,
    ),
    P(-a, b, 1),
    [P(a, b, 1), P(-b, a, 1), P(-a, b, -1), P(b, a, 1)],
    [
      T(
        `Ikkinchi tenglama — birinchisining ${k} baravari, demak bitta chiziq.`,
        `Второе уравнение — первое, умноженное на ${k}: прямая одна.`,
        `The second equation is ${k} times the first, so both describe one line.`,
      ),
      S(`$x = r$: $${b}y = ${c} - ${cv(a, 'r')}$`),
      S(`$y = ${frac(-a, b) === '-1' ? '-r' : `${frac(-a, b)}r`} + ${frac(c, b)}$`),
    ],
    H(
      T(
        `$x$ o'rniga $r$ qo'yib, $y$ ni $r$ orqali ifodalang.`,
        `Подставьте $x = r$ и выразите $y$ через $r$.`,
        `Substitute $x = r$ and express $y$ in terms of $r$.`,
      ),
      S(`$${a === 1 ? '' : a}r + ${b}y = ${c}$`),
      T(
        `$${b}y$ ni bir tomonda qoldirib, ${b} ga bo'ling.`,
        `Оставьте $${b}y$ в одной части и разделите на ${b}.`,
        `Isolate $${b}y$ and divide by ${b}.`,
      ),
    ),
    // value of y at r = 1 for the correct option
    `solve(${a} + ${b}*y - ${c}, y)[0]`,
    fracPlain(c - a, b),
  );
}

// ───────────────────────────── inequalities ─────────────────────────────

function whichIneq(r: Rng): Draft {
  const least = r.int(0, 1) === 0;
  const p = r.int(6, 18);
  const b = r.int(4, 15) * 5;
  const n = r.int(20, 60) * 10;
  const s = least ? '\\ge' : '\\le';
  const o = least ? '\\le' : '\\ge';
  return mc(
    least
      ? T(
          `Talaba har hafta stipendiyadan ${b} dollar va har ish soati uchun ${p} dollar oladi. U haftasiga kamida ${n} dollar topmoqchi. $h$ — ish soatlari soni bo'lsa, vaziyatni qaysi tengsizlik ifodalaydi?`,
          `Студент получает ${b} долларов стипендии в неделю и ${p} долларов за каждый час работы. Он хочет получать не менее ${n} долларов в неделю. Какое неравенство описывает ситуацию, если $h$ — число часов?`,
          `Each week a student receives a stipend of ${b} dollars and earns ${p} dollars for each hour worked. The student wants to receive at least ${n} dollars per week. Which inequality represents this situation, where $h$ is the number of hours worked per week?`,
        )
      : T(
          `Zalni ijaraga olish ${b} dollar, bundan tashqari har bir mehmon uchun ${p} dollar to'lanadi. Byudjet ko'pi bilan ${n} dollar. $g$ — mehmonlar soni bo'lsa, vaziyatni qaysi tengsizlik ifodalaydi?`,
          `Аренда зала стоит ${b} долларов и ещё ${p} долларов за каждого гостя. Бюджет — не более ${n} долларов. Какое неравенство описывает ситуацию, если $g$ — число гостей?`,
          `Renting a hall costs ${b} dollars plus ${p} dollars per guest. The budget for the event is at most ${n} dollars. Which inequality represents this situation, where $g$ is the number of guests?`,
        ),
    `$${p}${least ? 'h' : 'g'} + ${b} ${s} ${n}$`,
    [
      `$${p}${least ? 'h' : 'g'} + ${b} ${o} ${n}$`,
      `$${b}${least ? 'h' : 'g'} + ${p} ${s} ${n}$`,
      `$${b}${least ? 'h' : 'g'} + ${p} ${o} ${n}$`,
    ],
    [
      least
        ? T(
            `«at least» — kamida, ya'ni $\\ge$. Jami: $${p}h + ${b}$.`,
            `«at least» — не менее, то есть $\\ge$. Всего: $${p}h + ${b}$.`,
            `"At least" means $\\ge$. The total is $${p}h + ${b}$.`,
          )
        : T(
            `«at most» — ko'pi bilan, ya'ni $\\le$. Jami: $${p}g + ${b}$.`,
            `«at most» — не более, то есть $\\le$. Всего: $${p}g + ${b}$.`,
            `"At most" means $\\le$. The total is $${p}g + ${b}$.`,
          ),
    ],
    H(
      T(
        `Qaysi son o'zgaruvchiga ko'paytiriladi, qaysi biri bir marta qo'shiladi?`,
        `Какое число умножается на переменную, а какое прибавляется один раз?`,
        `Which number is multiplied by the variable, and which is added once?`,
      ),
      T(
        `«at least» — $\\ge$, «at most» — $\\le$.`,
        `«at least» — $\\ge$, «at most» — $\\le$.`,
        `"At least" is $\\ge$; "at most" is $\\le$.`,
      ),
      T(
        `Jami miqdor: $${p}\\cdot$ (soni) $+ ${b}$.`,
        `Всего: $${p}\\cdot$ (количество) $+ ${b}$.`,
        `Total: $${p}\\cdot$ (number) $+ ${b}$.`,
      ),
    ),
    least ? `ceiling(Rational(${n} - ${b}, ${p}))` : `floor(Rational(${n} - ${b}, ${p}))`,
    String(least ? Math.ceil((n - b) / p) : Math.floor((n - b) / p)),
  );
}

function elevator(r: Rng): Draft {
  const cap = r.int(12, 24) * 50;
  const w = r.int(140, 190);
  const box = r.int(22, 48);
  const n = Math.floor((cap - w) / box);
  if ((cap - w) % box === 0) return elevator(r);
  return num(
    T(
      `Yuk lifti ko'pi bilan ${cap} funt ko'tara oladi. ${w} funtli ishchi har biri ${box} funt bo'lgan qutilarni olib chiqmoqda. Ishchi bilan birga liftga eng ko'pi bilan nechta quti sig'adi?`,
      `Грузовой лифт поднимает не более ${cap} фунтов. Рабочий весом ${w} фунтов везёт коробки по ${box} фунтов. Какое наибольшее число коробок можно взять вместе с рабочим?`,
      `A freight elevator can hold at most ${cap} pounds. A worker who weighs ${w} pounds will ride the elevator with boxes that weigh ${box} pounds each. What is the maximum number of boxes the worker can take in one trip?`,
    ),
    n,
    [
      S(`$${w} + ${box}n \\le ${cap}$`),
      S(`$n \\le \\frac{${cap - w}}{${box}} \\approx ${((cap - w) / box).toFixed(1)}$`),
      T(
        `Quti butun son va chegaradan oshmasligi kerak — pastga yaxlitlaymiz: $${n}$.`,
        `Коробок целое число, превышать нельзя — округляем вниз: $${n}$.`,
        `The number of boxes is whole and must not exceed the limit, so round down: $${n}$.`,
      ),
    ],
    H(
      T(
        `Ishchining og'irligini ham hisobga oling.`,
        `Учтите и вес рабочего.`,
        `Include the worker's weight.`,
      ),
      S(`$${w} + ${box}n \\le ${cap}$`),
      T(`Natijani pastga yaxlitlang.`, `Результат округлите вниз.`, `Round the result down.`),
    ),
    `floor(Rational(${cap - w}, ${box}))`,
  );
}

function pointInSystem(r: Rng): Draft {
  const m1 = r.pick([1, 2, 3]);
  const b1 = r.int(-3, 3);
  const m2 = r.pick([-1, -2, -3]);
  const b2 = r.int(4, 10);
  const ok = (x: number, y: number) => y > m1 * x + b1 && y < m2 * x + b2;
  const pts: Pt[] = [];
  for (let x = -5; x <= 5; x++) for (let y = -8; y <= 12; y++) pts.push([x, y]);
  const good = pts.filter(([x, y]) => ok(x, y) && x !== 0 && Math.abs(y) < 9);
  const half = pts.filter(
    ([x, y]) => !ok(x, y) && (y > m1 * x + b1 || y < m2 * x + b2) && Math.abs(y) < 10,
  );
  const g = r.pick(good);
  const bad = r.shuffle(half).slice(0, 3);
  const P = ([x, y]: Pt) => `$(${x}, ${y})$`;
  return mc(
    T(
      `Quyidagi $(x, y)$ nuqtalardan qaysi biri berilgan tengsizliklar sistemasining yechimi? ${sys(`y > ${lin(m1, b1)}`, `y < ${lin(m2, b2)}`)}`,
      `Какая точка $(x, y)$ является решением данной системы неравенств? ${sys(`y > ${lin(m1, b1)}`, `y < ${lin(m2, b2)}`)}`,
      `Which point $(x, y)$ is a solution to the given system of inequalities in the xy-plane? ${sys(`y > ${lin(m1, b1)}`, `y < ${lin(m2, b2)}`)}`,
    ),
    P(g),
    bad.map(P),
    [
      T(
        `Har bir nuqtani ikkala tengsizlikka qo'yib tekshiramiz.`,
        `Проверяем каждую точку в обоих неравенствах.`,
        `Test each point in both inequalities.`,
      ),
      S(
        `$${g[1]} > ${m1 === 1 ? '' : `${m1}\\cdot `}${pn(g[0])}${b1 ? sN(b1) : ''} = ${m1 * g[0] + b1}$, $${g[1]} < ${m2 === -1 ? '-' : `${m2}\\cdot `}${pn(g[0])}${sN(b2)} = ${m2 * g[0] + b2}$`,
      ),
      T(
        `Qolgan nuqtalarda tengsizliklardan kamida bittasi buziladi.`,
        `Для остальных точек нарушено хотя бы одно неравенство.`,
        `Each other point fails at least one inequality.`,
      ),
    ],
    H(
      T(
        `Yechim ikkala tengsizlikni ham bajarishi shart.`,
        `Решение обязано удовлетворять обоим неравенствам.`,
        `A solution must satisfy both inequalities.`,
      ),
      T(
        `Birinchi tengsizlik buzilsa, ikkinchisini tekshirib o'tirmang.`,
        `Если первое не выполнено, второе можно не проверять.`,
        `If the first one fails, skip to the next point.`,
      ),
      T(
        `Desmosda ikkala tengsizlikni yozsangiz, bo'yalgan umumiy soha ko'rinadi.`,
        `В Desmos введите оба неравенства: видна общая область.`,
        `In Desmos, type both inequalities and look at the overlap.`,
      ),
    ),
    `1 if (${g[1]} > ${m1}*(${g[0]}) + (${b1})) and (${g[1]} < ${m2}*(${g[0]}) + ${b2}) else 0`,
    '1',
  );
}

function shadedRegion(r: Rng): Draft {
  const m = r.pick([1, 2, -1, -2, 0.5, -0.5]);
  const b = r.nz(-3, 3);
  const above = r.int(0, 1) === 0;
  const w = 5.5;
  const n = Math.round(m * 2);
  const f = frac(n, 2);
  const e = `${f === '1' ? 'x' : f === '-1' ? '-x' : `${f}x`}${sN(b)}`;
  const Y = (x: number) => m * x + b;
  // the half-plane inside the window (clip the boundary, then add the corners on the shaded side)
  const cut = lineIn(m, b, [-w, w], [-w, w]) as { a: Pt; b: Pt };
  const corners: Pt[] = [
    [-w, -w],
    [w, -w],
    [w, w],
    [-w, w],
  ];
  const side = corners.filter(([x, y]) => (above ? y > Y(x) : y < Y(x)));
  const c = [cut.a, cut.b, ...side];
  const cx = c.reduce((s, q) => s + q[0], 0) / c.length;
  const cy = c.reduce((s, q) => s + q[1], 0) / c.length;
  const region = c.sort(
    (p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx),
  );
  const op = (up: boolean, eq: boolean) => (up ? (eq ? '\\ge' : '>') : eq ? '\\le' : '<');
  const q = (up: boolean, eq: boolean) => `$y ${op(up, eq)} ${e}$`;
  return withFig(
    mc(
      T(
        `Bo'yalgan soha (chegara chizig'i bilan birga) qaysi tengsizlikning yechimlarini ko'rsatadi? Chegara $y$ o'qini $(0, ${b})$ nuqtada kesadi.`,
        `Решения какого неравенства показывает закрашенная область вместе с границей? Граница пересекает ось $y$ в точке $(0, ${b})$ и имеет наклон $${f}$.`,
        `The shaded region, including its boundary, represents the solutions to an inequality. The boundary line has a slope of $${f}$ and a $y$-intercept of $(0, ${b})$. Which inequality is represented by the graph?`,
      ),
      q(above, true),
      [q(!above, true), q(above, false), q(!above, false)],
      [
        T(
          `Chegara chizig'i: $y = ${e}$. U uzluksiz chizilgan, demak belgi tenglikni ham o'z ichiga oladi.`,
          `Граница: $y = ${e}$. Она сплошная, значит, равенство включено.`,
          `The boundary is $y = ${e}$. It is solid, so equality is included.`,
        ),
        T(
          `Bo'yalgan soha chiziqdan ${above ? 'yuqorida: $\\ge$' : 'pastda: $\\le$'}.`,
          `Область ${above ? 'выше прямой: $\\ge$' : 'ниже прямой: $\\le$'}.`,
          `The region is ${above ? 'above the line: $\\ge$' : 'below the line: $\\le$'}.`,
        ),
      ],
      H(
        T(
          `Soha chiziqdan yuqoridami yoki pastdami?`,
          `Область выше или ниже прямой?`,
          `Is the region above or below the line?`,
        ),
        T(
          `Uzluksiz chiziq — $\\le$ yoki $\\ge$, punktir — $<$ yoki $>$.`,
          `Сплошная линия — $\\le$ или $\\ge$, пунктир — $<$ или $>$.`,
          `A solid line means $\\le$ or $\\ge$; a dashed line means $<$ or $>$.`,
        ),
        T(
          `Bo'yalgan sohadan bitta nuqta olib tekshiring.`,
          `Возьмите точку из области и проверьте.`,
          `Test one point from the shaded region.`,
        ),
      ),
      // test point far on the shaded side: 1 when the inequality holds there
      `1 if (${above ? 50 : -50} ${above ? '>=' : '<='} Rational(${n}, 2)*0 + (${b})) else 0`,
      '1',
    ),
    T(
      `y = mx + b to'g'ri chizig'idan ${above ? 'yuqoridagi' : 'pastdagi'} bo'yalgan soha`,
      `Закрашенная область ${above ? 'выше' : 'ниже'} прямой`,
      `Shaded region ${above ? 'above' : 'below'} a line`,
    ),
    [
      { t: 'poly', p: region, shade: true },
      { t: 'axes', x: [-6, 6], y: [-6, 6], grid: 1, num: 2 },
      lineIn(m, b, [-w, w], [-w, w]),
    ],
  );
}

function minOfType(r: Rng): Draft {
  const a = r.int(6, 12);
  const b = a + r.int(4, 12);
  const n = r.int(30, 80);
  const total = n * a + r.int(4, n - 5) * (b - a) + r.int(1, b - a - 1);
  const ans = Math.ceil((total - a * n) / (b - a));
  if (ans >= n || ans < 3) return minOfType(r);
  return num(
    T(
      `Tadbirda ${a} dollarlik oddiy va ${b} dollarlik VIP chiptalar sotiladi. Jami roppa-rosa ${n} ta chipta sotiladi va kamida ${total} dollar tushishi kerak. Kamida nechta VIP chipta sotilishi kerak?`,
      `На мероприятие продают обычные билеты по ${a} долларов и VIP-билеты по ${b} долларов. Всего продадут ровно ${n} билетов, и выручка должна быть не менее ${total} долларов. Какое наименьшее число VIP-билетов нужно продать?`,
      `Tickets for an event cost ${a} dollars for general admission and ${b} dollars for VIP admission. Exactly ${n} tickets will be sold, and the total sales must be at least ${total} dollars. What is the minimum number of VIP tickets that must be sold?`,
    ),
    ans,
    [
      S(`$${a}(${n} - v) + ${b}v \\ge ${total}$`),
      S(`$${b - a}v \\ge ${total} - ${a * n} = ${total - a * n}$`),
      T(
        `$v \\ge ${((total - a * n) / (b - a)).toFixed(2)}$, yuqoriga yaxlitlaymiz: $${ans}$.`,
        `$v \\ge ${((total - a * n) / (b - a)).toFixed(2)}$, округляем вверх: $${ans}$.`,
        `$v \\ge ${((total - a * n) / (b - a)).toFixed(2)}$, so round up: $${ans}$.`,
      ),
    ],
    H(
      T(
        `VIP chiptalar soni $v$ bo'lsa, oddiylari $${n} - v$.`,
        `Если VIP-билетов $v$, то обычных $${n} - v$.`,
        `If there are $v$ VIP tickets, there are $${n} - v$ general tickets.`,
      ),
      S(`$${a}(${n} - v) + ${b}v \\ge ${total}$`),
      T(
        `«minimum» — javobni yuqoriga yaxlitlang.`,
        `«minimum» — ответ округляется вверх.`,
        `For a minimum, round the answer up.`,
      ),
    ),
    `ceiling(Rational(${total - a * n}, ${b - a}))`,
  );
}

function intCount(r: Rng): Draft {
  const a = r.pick([2, 3, 4, 5]);
  const b = r.nz(-9, 9);
  const lo = r.int(-20, 0);
  const hi = lo + r.int(15, 40);
  // lo < ax + b <= hi
  const from = Math.floor((lo - b) / a) + 1;
  const to = Math.floor((hi - b) / a);
  const n = to - from + 1;
  if (n < 3 || lo === 0) return intCount(r);
  return num(
    T(
      `$${lo} < ${lin(a, b)} \\le ${hi}$ tengsizlikni nechta butun $x$ qanoatlantiradi?`,
      `Сколько целых $x$ удовлетворяют неравенству $${lo} < ${lin(a, b)} \\le ${hi}$?`,
      `How many integer values of $x$ satisfy the inequality $${lo} < ${lin(a, b)} \\le ${hi}$?`,
    ),
    n,
    [
      S(`$${lo - b} < ${a}x \\le ${hi - b}$`),
      S(`$${frac(lo - b, a)} < x \\le ${frac(hi - b, a)}$`),
      T(
        `Butun sonlar: $${from}$ dan $${to}$ gacha, soni $${to} - ${pn(from)} + 1 = ${n}$.`,
        `Целые числа от $${from}$ до $${to}$, их $${to} - ${pn(from)} + 1 = ${n}$.`,
        `The integers run from $${from}$ to $${to}$, which is $${to} - ${pn(from)} + 1 = ${n}$ values.`,
      ),
    ],
    H(
      T(
        `Amallarni uchala qismda bir vaqtda bajaring.`,
        `Выполняйте действия сразу во всех трёх частях.`,
        `Do the same operation to all three parts.`,
      ),
      S(`$${lo - b} < ${a}x \\le ${hi - b}$`),
      T(
        `Chap chegara kirmaydi, o'ng chegara kiradi. Sanashda $+1$ ni unutmang.`,
        `Левая граница не входит, правая входит. При подсчёте не забудьте $+1$.`,
        `The left end is excluded and the right end is included. Remember the $+1$ when counting.`,
      ),
    ),
    `floor(Rational(${hi - b}, ${a})) - floor(Rational(${lo - b}, ${a}))`,
  );
}

function yCoords(r: Rng): Draft {
  const m = r.int(2, 5);
  const b = r.nz(-7, 7);
  const p = r.int(2, 4);
  const x0 = r.int(1, 6);
  const c = p * x0;
  const v = m * x0 + b;
  if (v === x0 || v === b || v <= 0) return yCoords(r);
  return mc(
    T(
      `Berilgan sistemani qanoatlantiruvchi barcha $(x, y)$ nuqtalarning $y$ koordinatalari to'plami qaysi? ${sys(`y > ${lin(m, b)}`, `${p}x > ${c}`)}`,
      `Какое множество состоит из $y$-координат всех точек, удовлетворяющих системе? ${sys(`y > ${lin(m, b)}`, `${p}x > ${c}`)}`,
      `Which of the following consists of the $y$-coordinates of all the points that satisfy the given system of inequalities? ${sys(`y > ${lin(m, b)}`, `${p}x > ${c}`)}`,
    ),
    `$y > ${v}$`,
    [`$y > ${x0}$`, `$y > ${b}$`, `$y > ${m * c + b}$`, `$y > ${c}$`, `$y > ${v + m}$`],
    [
      S(`$${p}x > ${c} \\Rightarrow x > ${x0}$`),
      T(
        `$x > ${x0}$ bo'lganda $${lin(m, b)} > ${v}$, demak $y > ${v}$. ${v} dan katta har bir $y$ uchun mos $x$ topiladi.`,
        `При $x > ${x0}$ имеем $${lin(m, b)} > ${v}$, значит, $y > ${v}$. Для любого такого $y$ найдётся подходящий $x$.`,
        `For $x > ${x0}$, $${lin(m, b)} > ${v}$, so $y > ${v}$. Every such $y$ has a suitable $x$.`,
      ),
    ],
    H(
      T(
        `Avval ikkinchi tengsizlikdan $x$ ni toping.`,
        `Сначала найдите $x$ из второго неравенства.`,
        `Solve the second inequality for $x$ first.`,
      ),
      T(
        `$x$ chegarasida $${lin(m, b)}$ nechaga teng?`,
        `Чему равно $${lin(m, b)}$ на границе по $x$?`,
        `What is $${lin(m, b)}$ at the boundary value of $x$?`,
      ),
      S(`$y > ${m}\\cdot ${x0}${sN(b)}$`),
    ),
    `${m}*solve(${p}*x - ${c}, x)[0] + (${b})`,
    String(v),
  );
}

export const ALGEBRA_EXTRA: Record<string, Extra> = {
  'sat-alg-linear-eq-1': {
    easy: [exprValue, feePlusRate],
    medium: [fractionEq, whichEqTank, groupValue],
    hard: [noSolutionK, countSolutions, infiniteSum],
  },
  'sat-alg-linear-func': {
    easy: [tableRule, interpret],
    medium: [twoValues, graphLine, unitChange],
    hard: [shiftedIntercept, paramTable],
  },
  'sat-alg-linear-eq-2': {
    easy: [whichCombo, pointOnLine],
    medium: [perpIntercept, parallelStandard],
    hard: [perpSlopeStandard, axesTriangle, interceptParam],
  },
  'sat-alg-systems': {
    easy: [whichSystem, sysGraph],
    medium: [sysAsk, sysMultiple],
    hard: [infiniteSys, noSolutionSys, mixture, lineOfSolutions],
  },
  'sat-alg-inequalities': {
    easy: [whichIneq, elevator],
    medium: [pointInSystem, shadedRegion],
    hard: [minOfType, intCount, yCoords],
  },
};
