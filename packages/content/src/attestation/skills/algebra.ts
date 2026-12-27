/**
 * Teachers' attestation, specification rows 1–14: numbers, expressions, word problems, progressions, equations,
 * trigonometry, parameters. Every template is a task type that came up in 2024–2026, with new numbers.
 */
import type { Draft, SkillDef } from '../../gen/types';
import type { Rng } from '../../gen/rng';
import { cv, poly, sN } from '../../gen/text';
import {
  H,
  S,
  T,
  TL,
  frac,
  gcd,
  kinds,
  lcm,
  mcf,
  mcn,
  nOpt,
  par,
  pyRange,
} from '../../programs/bank-kit';

// ───────────── numbers ─────────────

function gcdLcm(r: Rng): Draft {
  const g = r.int(3, 12);
  const [p, q] = r.pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [2, 7]] as const); // prettier-ignore
  const [a, b] = [g * p, g * q];
  const l = g * p * q;
  return mcn(
    T(
      `Ikki sonning EKUBi $${g}$ ga, EKUKi $${l}$ ga teng. Sonlardan biri $${a}$. Ikkinchi sonni toping.`,
      `НОД двух чисел равен $${g}$, а НОК равно $${l}$. Одно из чисел $${a}$. Найдите второе число.`,
      `The GCD of two numbers is $${g}$ and their LCM is $${l}$. One of the numbers is $${a}$. Find the other.`,
    ),
    b,
    [l / g, l - a, g * (p + q), b + g],
    [
      T(
        'Ikki natural son uchun: $\\text{EKUB}\\cdot\\text{EKUK}=a\\cdot b$.',
        'Для двух натуральных чисел: $\\text{НОД}\\cdot\\text{НОК}=a\\cdot b$.',
        'For two natural numbers $\\text{GCD}\\cdot\\text{LCM}=a\\cdot b$.',
      ),
      S(`$b=\\frac{${g}\\cdot ${l}}{${a}}=${b}$`),
    ],
    H(
      T(
        "EKUB va EKUK ko'paytmasi haqidagi xossani eslang.",
        'Вспомните свойство произведения НОД и НОК.',
        'Recall the property of the product of the GCD and the LCM.',
      ),
      T(
        "Bu ko'paytma sonlarning o'zlari ko'paytmasiga teng.",
        'Это произведение равно произведению самих чисел.',
        'That product equals the product of the numbers themselves.',
      ),
      S(`$${a}\\cdot b=${g}\\cdot ${l}$`),
    ),
    `[n for n in [${b},${b}+${g},${b}-${g},${b}*2] if Integer(${a}).gcd(n)==${g} and Integer(${a}).lcm(n)==${l}][0]`,
    { pos: true },
  );
}

function trailingZeros(r: Rng): Draft {
  const n = r.pick([25, 30, 45, 50, 55, 60, 75, 80, 90, 100, 120, 124, 126]);
  const a = Math.floor(n / 5);
  const b = Math.floor(n / 25);
  const c = Math.floor(n / 125);
  const z = a + b + c;
  const sum = [a, b, ...(c ? [c] : [])].join('+');
  return mcn(
    T(
      `$1\\cdot 2\\cdot 3\\cdot\\ldots\\cdot ${n}$ ko'paytma nechta nol bilan tugaydi?`,
      `Сколькими нулями оканчивается произведение $1\\cdot 2\\cdot 3\\cdot\\ldots\\cdot ${n}$?`,
      `How many zeros does the product $1\\cdot 2\\cdot 3\\cdot\\ldots\\cdot ${n}$ end with?`,
    ),
    z,
    [a, z + 1, a + 2 * b, Math.floor(n / 10)],
    [
      T(
        "Har bir nol $2\\cdot 5$ ko'paytmadan chiqadi. $2$ lar ortiqcha, shuning uchun $5$ larni sanaymiz.",
        'Каждый ноль даёт произведение $2\\cdot 5$. Двоек больше, поэтому считаем пятёрки.',
        'Each zero comes from a product $2\\cdot 5$. There are plenty of $2$s, so count the $5$s.',
      ),
      T(
        `$5$ ga karralilar $${a}$ ta, $25$ ga karralilar yana $${b}$ ta beshlik beradi${c ? `, $125$ esa yana $${c}$ ta` : ''}.`,
        `Кратных $5$: $${a}$; кратные $25$ дают ещё $${b}$${c ? `, а $125$ ещё $${c}$` : ''}.`,
        `Multiples of $5$: $${a}$; multiples of $25$ give $${b}$ more${c ? `, and $125$ gives $${c}$ more` : ''}.`,
      ),
      S(`$${sum}=${z}$`),
    ],
    H(
      T(
        "Nol qaysi tub sonlar ko'paytmasidan hosil bo'ladi?",
        'Из произведения каких простых чисел получается ноль?',
        'Which two primes multiply to give a zero?',
      ),
      T(
        '$25$ ga karrali sonlarda ikkita beshlik borligini unutmang.',
        'Не забудьте: в числах, кратных $25$, две пятёрки.',
        'Remember: multiples of $25$ contain two fives.',
      ),
      S(
        `$\\left[\\frac{${n}}{5}\\right]+\\left[\\frac{${n}}{25}\\right]${c ? `+\\left[\\frac{${n}}{125}\\right]` : ''}$`,
      ),
    ),
    `floor(${n}/Integer(5))+floor(${n}/Integer(25))+floor(${n}/Integer(125))`,
  );
}

function commonRemainder(r: Rng): Draft {
  const [a, b, c] = r.pick([[4, 5, 6], [6, 8, 9], [5, 6, 8], [4, 6, 9], [8, 10, 12], [6, 10, 15], [3, 7, 8]] as const); // prettier-ignore
  const m = lcm(lcm(a, b), c);
  const q = r.int(1, Math.min(a, b, c) - 1);
  const ans = Math.ceil((100 - q) / m) * m + q;
  return mcn(
    T(
      `$${a}$, $${b}$ va $${c}$ ga bo'lganda har safar $${q}$ qoldiq qoladigan eng kichik uch xonali sonni toping.`,
      `Найдите наименьшее трёхзначное число, которое при делении на $${a}$, $${b}$ и $${c}$ каждый раз даёт остаток $${q}$.`,
      `Find the smallest three-digit number that leaves remainder $${q}$ when divided by $${a}$, by $${b}$ and by $${c}$.`,
    ),
    ans,
    [ans - q, ans + m, ans + q, ans + a],
    [
      T(
        `$n-${q}$ soni $${a}$, $${b}$, $${c}$ ning har biriga bo'linadi, demak EKUKka karrali.`,
        `Число $n-${q}$ делится на $${a}$, $${b}$ и $${c}$, то есть кратно их НОК.`,
        `$n-${q}$ is divisible by $${a}$, $${b}$ and $${c}$, so it is a multiple of their LCM.`,
      ),
      TL(
        (l) =>
          `$${l === 'uz' ? '\\text{EKUK}' : l === 'ru' ? '\\text{НОК}' : '\\text{LCM}'}(${[a, b, c].join(l === 'en' ? ', ' : '; ')})=${m}$, $n=${m}k${sN(q)}$`,
      ),
      T(
        `$n\\ge 100$ bo'ladigan eng kichik $k=${(ans - q) / m}$: $n=${ans}$.`,
        `Наименьшее $k$ с $n\\ge 100$: $k=${(ans - q) / m}$, $n=${ans}$.`,
        `The least $k$ with $n\\ge 100$ is $k=${(ans - q) / m}$: $n=${ans}$.`,
      ),
    ],
    H(
      T(
        "Sondan qoldiqni ayirsangiz, nima hosil bo'ladi?",
        'Что получится, если вычесть из числа остаток?',
        'What do you get when you subtract the remainder?',
      ),
      T(
        "Uchala bo'luvchining eng kichik umumiy karralisini toping.",
        'Найдите наименьшее общее кратное трёх делителей.',
        'Find the least common multiple of the three divisors.',
      ),
      S(`$n=${m}k${sN(q)}\\ge 100$`),
    ),
    `[n for n in [${q} + t*Integer(${a}).lcm(${b}).lcm(${c}) for t in ${pyRange(1, 40)}] if n >= 100][0]`,
    { pos: true },
  );
}

// ───────────── expressions ─────────────

function bezout(r: Rng): Draft {
  const k = r.int(2, 4);
  const a = r.nz(-4, 4);
  const b = r.nz(-7, 7);
  const c = r.nz(-9, 9);
  const t = r.nz(-3, 3);
  const P = (x: number) => k * x ** 3 + a * x ** 2 + b * x + c;
  const p = poly([k, 'x^3'], [a, 'x^2'], [b, 'x'], [c, '']);
  const ans = P(t);
  return mcn(
    T(
      `$P(x)=${p}$ ko'phadni $x${sN(-t)}$ ga bo'lgandagi qoldiqni toping.`,
      `Найдите остаток от деления многочлена $P(x)=${p}$ на $x${sN(-t)}$.`,
      `Find the remainder when $P(x)=${p}$ is divided by $x${sN(-t)}$.`,
    ),
    ans,
    [P(-t), c, ans - c, -ans],
    [
      T(
        `Bezu teoremasi: $P(x)$ ni $x-a$ ga bo'lgandagi qoldiq $P(a)$ ga teng. Bu yerda $a=${t}$.`,
        `Теорема Безу: остаток от деления $P(x)$ на $x-a$ равен $P(a)$. Здесь $a=${t}$.`,
        `Remainder theorem: dividing $P(x)$ by $x-a$ leaves $P(a)$. Here $a=${t}$.`,
      ),
      S(
        `$P(${t})=${k}\\cdot ${par(t ** 3)}${a < 0 ? '-' : '+'}${Math.abs(a) === 1 ? '' : `${Math.abs(a)}\\cdot `}${t * t}${b < 0 ? '-' : '+'}${Math.abs(b) === 1 ? '' : `${Math.abs(b)}\\cdot `}${par(t)}${sN(c)}=${ans}$`,
      ),
    ],
    H(
      T(
        "Ko'phadni ustun shaklida bo'lish shart emas.",
        'Делить столбиком не обязательно.',
        'Long division is not needed.',
      ),
      T(
        "Bo'luvchi nolga aylanadigan $x$ ni toping.",
        'Найдите $x$, при котором делитель равен нулю.',
        'Find the $x$ that makes the divisor zero.',
      ),
      S(`$P(${t})$`),
    ),
    `(${k}*x**3 ${sN(a)}*x**2 ${sN(b)}*x ${sN(c)}).subs(x, ${t})`,
  );
}

function reciprocalSum(r: Rng): Draft {
  const k = r.int(3, 9);
  const cube = r.int(0, 1) === 1;
  const ans = cube ? k ** 3 - 3 * k : k ** 4 - 4 * k * k + 2;
  const e = cube ? 3 : 4;
  return mcn(
    T(
      `$x+\\frac{1}{x}=${k}$ bo'lsa, $x^${e}+\\frac{1}{x^${e}}$ ni toping.`,
      `Дано $x+\\frac{1}{x}=${k}$. Найдите $x^${e}+\\frac{1}{x^${e}}$.`,
      `Given $x+\\frac{1}{x}=${k}$, find $x^${e}+\\frac{1}{x^${e}}$.`,
    ),
    ans,
    cube
      ? [k ** 3, k ** 3 - k, k ** 3 + 3 * k]
      : [k ** 4 - 2, (k * k - 2) ** 2, k ** 4 - 4 * k * k],
    cube
      ? [
          S('$\\left(x+\\frac{1}{x}\\right)^3=x^3+\\frac{1}{x^3}+3\\left(x+\\frac{1}{x}\\right)$'),
          S(`$x^3+\\frac{1}{x^3}=${k}^3-3\\cdot ${k}=${k ** 3}-${3 * k}=${ans}$`),
        ]
      : [
          S(`$x^2+\\frac{1}{x^2}=${k}^2-2=${k * k - 2}$`),
          S(`$x^4+\\frac{1}{x^4}=${k * k - 2}^2-2=${ans}$`),
        ],
    H(
      T(
        "$x$ ning o'zini topish shart emas.",
        'Находить сам $x$ не нужно.',
        'You do not need $x$ itself.',
      ),
      cube
        ? T(
            "Berilgan tenglikning ikkala tomonini kubga ko'taring.",
            'Возведите обе части равенства в куб.',
            'Cube both sides of the equality.',
          )
        : T(
            "Tenglikni ikki marta kvadratga ko'taring.",
            'Дважды возведите равенство в квадрат.',
            'Square the equality twice.',
          ),
      cube ? S(`$${k}^3-3\\cdot ${k}$`) : S(`$(${k}^2-2)^2-2$`),
    ),
    `(lambda s: (s**${e} + 1/s**${e}).expand())(solve(Eq(x + 1/x, ${k}), x)[0])`,
    { pos: true, step: k },
  );
}

function polyCoefficients(r: Rng): Draft {
  // P(x) = x^3 + a x^2 + b x + c, divisible by x - 1, remainder q at x + 1
  const a = r.nz(-6, 6);
  const b = r.nz(-7, 7);
  const c = -(1 + a + b);
  const q = -1 + a - b + c;
  if (c === 0 || a === b) return polyCoefficients(r);
  return mcn(
    T(
      `$P(x)=${poly([1, 'x^3'])}+ax^2+bx${sN(c)}$ ko'phad $x-1$ ga qoldiqsiz bo'linadi, $x+1$ ga bo'lganda $${q}$ qoldiq qoladi. $a$ ni toping.`,
      `Многочлен $P(x)=x^3+ax^2+bx${sN(c)}$ делится на $x-1$ без остатка, а при делении на $x+1$ даёт остаток $${q}$. Найдите $a$.`,
      `$P(x)=x^3+ax^2+bx${sN(c)}$ is divisible by $x-1$ and leaves remainder $${q}$ when divided by $x+1$. Find $a$.`,
    ),
    a,
    [b, -a, a + b, a - 1],
    [
      T(
        `Bezu teoremasidan: $P(1)=0$, ya'ni $a+b=${a + b}$.`,
        `По теореме Безу $P(1)=0$, то есть $a+b=${a + b}$.`,
        `By the remainder theorem $P(1)=0$, i.e. $a+b=${a + b}$.`,
      ),
      S(`$P(-1)=${q}\\Rightarrow -1+a-b${sN(c)}=${q}\\Rightarrow a-b=${a - b}$`),
      T(
        `Tengliklarni qo'shamiz: $2a=${2 * a}$, $a=${a}$.`,
        `Складываем равенства: $2a=${2 * a}$, $a=${a}$.`,
        `Add the equalities: $2a=${2 * a}$, $a=${a}$.`,
      ),
    ],
    H(
      T(
        'Ikki shart ikkita tenglama beradi.',
        'Два условия дают два уравнения.',
        'Two conditions give two equations.',
      ),
      T(
        "$x=1$ va $x=-1$ ni ko'phadga qo'ying.",
        'Подставьте $x=1$ и $x=-1$ в многочлен.',
        'Substitute $x=1$ and $x=-1$ into the polynomial.',
      ),
      T(
        "Hosil bo'lgan ikki tenglikni qo'shsangiz, $b$ yo'qoladi.",
        'Сложите два равенства, и $b$ исчезнет.',
        'Add the two equalities and $b$ disappears.',
      ),
    ),
    `solve([Eq(1 + x + y ${sN(c)}, 0), Eq(-1 + x - y ${sN(c)}, ${q})], [x, y])[x]`,
  );
}

// ───────────── word problems ─────────────

function jointWork(r: Rng): Draft {
  const [a, b, t] = r.pick([[6, 3, 2], [12, 6, 4], [15, 10, 6], [20, 5, 4], [12, 4, 3], [30, 20, 12], [24, 12, 8], [18, 9, 6], [30, 6, 5], [40, 10, 8], [28, 21, 12], [36, 18, 12]] as const); // prettier-ignore
  return mcn(
    T(
      `Hovuzni birinchi quvur $${a}$ soatda, ikkala quvur birga $${t}$ soatda to'ldiradi. Ikkinchi quvurning o'zi necha soatda to'ldiradi?`,
      `Первая труба наполняет бассейн за $${a}$ ч, а обе вместе за $${t}$ ч. За сколько часов наполнит бассейн одна вторая труба?`,
      `The first pipe fills a pool in $${a}$ hours; both pipes together fill it in $${t}$ hours. How long does the second pipe alone take?`,
    ),
    b,
    [a - t, a + t, 2 * t, b + 1],
    [
      T(
        `Bir soatda birinchi quvur hovuzning $\\frac{1}{${a}}$ qismini, ikkalasi $\\frac{1}{${t}}$ qismini to'ldiradi.`,
        `За час первая труба наполняет $\\frac{1}{${a}}$ бассейна, обе вместе $\\frac{1}{${t}}$.`,
        `In one hour the first pipe fills $\\frac{1}{${a}}$ of the pool and both fill $\\frac{1}{${t}}$.`,
      ),
      S(`$\\frac{1}{${t}}-\\frac{1}{${a}}=${frac(a - t, a * t)}$`),
      T(`Demak, $${b}$ soat.`, `Значит, $${b}$ ч.`, `So it takes $${b}$ hours.`),
    ],
    H(
      T('Butun ishni $1$ deb oling.', 'Примите всю работу за $1$.', 'Take the whole job as $1$.'),
      T(
        'Bir soatlik ish unumlarini ayiring.',
        'Вычтите производительности за один час.',
        'Subtract the hourly rates.',
      ),
      S(`$\\frac{1}{x}=\\frac{1}{${t}}-\\frac{1}{${a}}$`),
    ),
    `1/(Rational(1,${t}) - Rational(1,${a}))`,
    { pos: true },
  );
}

function mixture(r: Rng): Draft {
  for (;;) {
    const p = 5 * r.int(2, 6);
    const q = 5 * r.int(9, 16);
    const m = 5 * r.int(p / 5 + 1, q / 5 - 1);
    const M = 10 * r.int(3, 20);
    const x = (M * (q - m)) / (q - p);
    if (!Number.isInteger(x) || x === M / 2) continue;
    return mcn(
      T(
        `$${p}\\%$ li va $${q}\\%$ li eritmalar aralashtirilib, $${M}$ kg $${m}\\%$ li eritma tayyorlandi. $${p}\\%$ li eritmadan necha kilogramm olingan?`,
        `Смешав $${p}\\%$-ный и $${q}\\%$-ный растворы, получили $${M}$ кг $${m}\\%$-ного раствора. Сколько килограммов $${p}\\%$-ного раствора взяли?`,
        `A $${p}\\%$ and a $${q}\\%$ solution were mixed to obtain $${M}$ kg of a $${m}\\%$ solution. How many kilograms of the $${p}\\%$ solution were used?`,
      ),
      x,
      [M - x, M / 2, x + 5, x + 10],
      [
        T(
          `$x$ kg $${p}\\%$ li, $(${M}-x)$ kg $${q}\\%$ li eritma olingan bo'lsin. Erigan moddani tenglashtiramiz.`,
          `Пусть взяли $x$ кг $${p}\\%$-ного и $(${M}-x)$ кг $${q}\\%$-ного раствора. Приравняем количество вещества.`,
          `Let $x$ kg of the $${p}\\%$ and $(${M}-x)$ kg of the $${q}\\%$ solution be used. Equate the dissolved substance.`,
        ),
        S(`$${p}x+${q}(${M}-x)=${m}\\cdot ${M}$`),
        S(`$${q - p}x=${M * (q - m)}\\Rightarrow x=${x}$`),
      ],
      H(
        T(
          "Aralashtirishda erigan modda miqdori o'zgarmaydi.",
          'При смешивании количество вещества не меняется.',
          'Mixing does not change the amount of the substance.',
        ),
        T(
          "Bir eritmani $x$ deb olsangiz, ikkinchisi umumiy massadan qolgani bo'ladi.",
          'Если одного раствора $x$, то второго — остаток от общей массы.',
          'If one solution is $x$, the other is the rest of the total.',
        ),
        S(`$${p}x+${q}(${M}-x)=${m * M}$`),
      ),
      `solve(Eq(${p}*x + ${q}*(${M} - x), ${m * M}), x)[0]`,
      { pos: true },
    );
  }
}

function lateTrain(r: Rng): Draft {
  for (;;) {
    const v = 10 * r.int(4, 9);
    const d = r.pick([10, 12, 15, 20]);
    const t = r.pick([6, 10, 12, 15, 20, 24, 30]);
    const D = (t * v * (v + d)) / (60 * d);
    if (!Number.isInteger(D) || D < 60 || D > 400) continue;
    return mcn(
      T(
        `Poyezd yo'lda $${t}$ minut to'xtab qoldi. Jadvalga yetib olish uchun $${D}$ km masofada tezligini $${d}$ km/soatga oshirdi. Poyezdning jadval bo'yicha tezligini (km/soat) toping.`,
        `Поезд задержался в пути на $${t}$ мин. Чтобы наверстать, на перегоне $${D}$ км он увеличил скорость на $${d}$ км/ч. Найдите скорость поезда по расписанию (км/ч).`,
        `A train was held up for $${t}$ minutes. To make up the time it went $${d}$ km/h faster over $${D}$ km. Find its scheduled speed in km/h.`,
      ),
      v,
      [v + d, v - 10, v + 5, v + 2 * d],
      [
        T(
          `Jadvaldagi tezlik $x$ bo'lsin. Vaqtlar farqi $\\frac{${t}}{60}$ soat.`,
          `Пусть скорость по расписанию $x$. Разность времён равна $\\frac{${t}}{60}$ ч.`,
          `Let the scheduled speed be $x$. The times differ by $\\frac{${t}}{60}$ h.`,
        ),
        S(
          `$\\frac{${D}}{x}-\\frac{${D}}{x+${d}}=${frac(t, 60)}\\Rightarrow x(x+${d})=${v * (v + d)}$`,
        ),
        T(
          `Musbat ildiz: $x=${v}$.`,
          `Положительный корень: $x=${v}$.`,
          `The positive root is $x=${v}$.`,
        ),
      ],
      H(
        T(
          'Ikki holatda shu masofaga ketgan vaqtlarni solishtiring.',
          'Сравните время на этом перегоне в двух случаях.',
          'Compare the times over this distance in the two cases.',
        ),
        T(
          'Minutni soatga aylantirishni unutmang.',
          'Не забудьте перевести минуты в часы.',
          'Remember to convert minutes to hours.',
        ),
        S(`$\\frac{${D}}{x}-\\frac{${D}}{x+${d}}=\\frac{${t}}{60}$`),
      ),
      `max(solve(Eq(${D}/x - ${D}/(x + ${d}), Rational(${t},60)), x))`,
      { pos: true, step: 10 },
    );
  }
}

// ───────────── progressions ─────────────

function arithSum(r: Rng): Draft {
  const d = r.nz(-4, 6);
  const a1 = r.int(-10, 20);
  const [m, n] = r.pick([[3, 7], [4, 10], [5, 12], [2, 9], [6, 11]] as const); // prettier-ignore
  const k = m + n - 1;
  const at = (i: number) => a1 + (i - 1) * d;
  const s = (k * (at(m) + at(n))) / 2;
  if (!Number.isInteger(s)) return arithSum(r);
  return mcn(
    T(
      `Arifmetik progressiyada $a_{${m}}=${at(m)}$, $a_{${n}}=${at(n)}$. Dastlabki $${k}$ ta hadining yig'indisini toping.`,
      `В арифметической прогрессии $a_{${m}}=${at(m)}$, $a_{${n}}=${at(n)}$. Найдите сумму первых $${k}$ членов.`,
      `In an arithmetic progression $a_{${m}}=${at(m)}$ and $a_{${n}}=${at(n)}$. Find the sum of the first $${k}$ terms.`,
    ),
    s,
    [((k + 1) * (at(m) + at(n))) / 2, k * (at(m) + at(n)), s + d, s - d],
    [
      T(
        `$${m}+${n}=1+${k}$, shuning uchun $a_{${m}}+a_{${n}}=a_1+a_{${k}}$.`,
        `$${m}+${n}=1+${k}$, поэтому $a_{${m}}+a_{${n}}=a_1+a_{${k}}$.`,
        `$${m}+${n}=1+${k}$, so $a_{${m}}+a_{${n}}=a_1+a_{${k}}$.`,
      ),
      S(
        `$S_{${k}}=\\frac{a_1+a_{${k}}}{2}\\cdot ${k}=\\frac{${at(m) + at(n)}}{2}\\cdot ${k}=${s}$`,
      ),
    ],
    H(
      T(
        "Indekslar yig'indisiga e'tibor bering.",
        'Обратите внимание на сумму индексов.',
        'Look at the sum of the indices.',
      ),
      T(
        "Indekslari yig'indisi teng hadlar juftlari yig'indisi ham teng.",
        'Суммы пар членов с равной суммой индексов равны.',
        'Pairs of terms with equal index sums have equal sums.',
      ),
      S(`$S_{${k}}=\\frac{a_{${m}}+a_{${n}}}{2}\\cdot ${k}$`),
    ),
    `(lambda u: ${k}*(2*u[x] + ${k - 1}*u[y])/2)(solve([Eq(x + ${m - 1}*y, ${at(m)}), Eq(x + ${n - 1}*y, ${at(n)})], [x, y]))`,
  );
}

function geomSquares(r: Rng): Draft {
  const k = r.int(1, 3);
  const q = r.int(2, 4);
  const [a, b, c] = [k, k * q, k * q * q];
  const s = a + b + c;
  const s2 = a * a + b * b + c * c;
  return mcn(
    T(
      `Musbat hadli geometrik progressiyaning dastlabki uchta hadi yig'indisi $${s}$ ga, kvadratlari yig'indisi $${s2}$ ga teng. Ikkinchi hadini toping.`,
      `Сумма первых трёх членов геометрической прогрессии с положительными членами равна $${s}$, а сумма их квадратов равна $${s2}$. Найдите второй член.`,
      `The first three terms of a geometric progression with positive terms add up to $${s}$ and their squares add up to $${s2}$. Find the second term.`,
    ),
    b,
    [a, c, s - b, b + 1],
    [
      S('$b_1^2+b_2^2+b_3^2=(b_1+b_2+b_3)^2-2(b_1b_2+b_2b_3+b_1b_3)$'),
      T(
        "$b_1b_3=b_2^2$ bo'lgani uchun qavs ichi $b_2(b_1+b_2+b_3)$ ga teng.",
        'Так как $b_1b_3=b_2^2$, скобка равна $b_2(b_1+b_2+b_3)$.',
        'Since $b_1b_3=b_2^2$, the bracket equals $b_2(b_1+b_2+b_3)$.',
      ),
      S(
        `$${s2}=${s}^2-2\\cdot ${s}\\cdot b_2\\Rightarrow b_2=\\frac{${s * s}-${s2}}{${2 * s}}=${b}$`,
      ),
    ],
    H(
      T(
        "Yig'indining kvadratini yozib ko'ring.",
        'Запишите квадрат суммы.',
        'Write the square of the sum.',
      ),
      T(
        '$b_1b_3$ ni $b_2$ orqali ifodalang.',
        'Выразите $b_1b_3$ через $b_2$.',
        'Express $b_1b_3$ through $b_2$.',
      ),
      S(`$${s2}=${s * s}-${2 * s}b_2$`),
    ),
    `[v[0]*v[1] for v in solve([Eq(x*(1 + y + y**2), ${s}), Eq(x**2*(1 + y**2 + y**4), ${s2})], [x, y]) if v[0].is_real and v[1].is_real][0]`,
    { pos: true },
  );
}

function infiniteGeom(r: Rng): Draft {
  const [p, q] = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [1, 5]] as const); // prettier-ignore
  const b1 = (q - p) * r.int(1, 6);
  const s = (b1 * q) / (q - p);
  // sum of squares = b1^2/(1-q^2)
  const num2 = b1 * b1 * q * q;
  const den2 = q * q - p * p;
  return mcf(
    T(
      `Cheksiz kamayuvchi geometrik progressiyaning yig'indisi $${s}$ ga, hadlari kvadratlarining yig'indisi $${frac(num2, den2)}$ ga teng. Maxrajini toping.`,
      `Сумма бесконечно убывающей геометрической прогрессии равна $${s}$, а сумма квадратов её членов равна $${frac(num2, den2)}$. Найдите знаменатель прогрессии.`,
      `An infinite decreasing geometric progression has sum $${s}$, and the squares of its terms add up to $${frac(num2, den2)}$. Find its ratio.`,
    ),
    [p, q],
    [
      [q - p, q],
      [p, q + 1],
      [1, q + p],
      [q - p, q + p],
    ],
    [
      S(`$\\frac{b_1}{1-q}=${s},\\quad \\frac{b_1^2}{1-q^2}=${frac(num2, den2)}$`),
      T(
        `Birinchisini kvadratga ko'tarib, ikkinchisiga bo'lamiz: $\\frac{1-q^2}{(1-q)^2}=\\frac{1+q}{1-q}=${frac(q + p, q - p)}$.`,
        `Возводим первое в квадрат и делим на второе: $\\frac{1-q^2}{(1-q)^2}=\\frac{1+q}{1-q}=${frac(q + p, q - p)}$.`,
        `Square the first and divide by the second: $\\frac{1-q^2}{(1-q)^2}=\\frac{1+q}{1-q}=${frac(q + p, q - p)}$.`,
      ),
      S(`$q=${frac(p, q)}$`),
    ],
    H(
      T(
        'Hadlar kvadratlari ham geometrik progressiya, maxraji $q^2$.',
        'Квадраты членов тоже образуют прогрессию со знаменателем $q^2$.',
        'The squares also form a geometric progression, with ratio $q^2$.',
      ),
      T(
        "Birinchi yig'indining kvadratini ikkinchi yig'indiga bo'ling.",
        'Разделите квадрат первой суммы на вторую.',
        'Divide the square of the first sum by the second.',
      ),
      S('$\\frac{S^2}{S_2}=\\frac{1+q}{1-q}$'),
    ),
    `(lambda t: (t - 1)/(t + 1))(Integer(${s})**2/Rational(${num2},${den2}))`,
  );
}

// ───────────── equations ─────────────

function irrational(r: Rng): Draft {
  // sqrt(ax+b) = x - c, one true root, one extraneous
  for (;;) {
    const x1 = r.int(2, 12);
    const c = r.int(1, x1 - 1);
    const x2 = r.int(-6, c - 1);
    const a = x1 + x2 - 2 * c + 0; // x^2-(2c+a)x+c^2-b=0
    const A = x1 + x2 - 2 * c;
    const b = c * c - x1 * x2;
    if (A === 0 || a !== A || Math.abs(b) > 60 || A * x2 + b < 0) continue;
    const left = `\\sqrt{${poly([A, 'x'], [b, ''])}}`;
    return mcn(
      T(
        `$${left}=x-${c}$ tenglamani yeching.`,
        `Решите уравнение $${left}=x-${c}$.`,
        `Solve $${left}=x-${c}$.`,
      ),
      x1,
      [x2, x1 + x2, x1 - x2, x1 + 1],
      [
        T(
          `O'ng tomon manfiy bo'lmasligi kerak: $x\\ge ${c}$.`,
          `Правая часть неотрицательна: $x\\ge ${c}$.`,
          `The right side must be non-negative: $x\\ge ${c}$.`,
        ),
        S(
          `$${poly([A, 'x'], [b, ''])}=(x-${c})^2\\Rightarrow ${poly([1, 'x^2'], [-(x1 + x2), 'x'], [x1 * x2, ''])}=0$`,
        ),
        T(
          `Ildizlar $${x1}$ va $${x2}$; $${x2}<${c}$, bu chet ildiz. Javob: $${x1}$.`,
          `Корни $${x1}$ и $${x2}$; $${x2}<${c}$ — посторонний. Ответ: $${x1}$.`,
          `The roots are $${x1}$ and $${x2}$; $${x2}<${c}$ is extraneous. Answer: $${x1}$.`,
        ),
      ],
      H(
        T(
          "Kvadrat ildiz qiymati manfiy bo'la olmaydi.",
          'Значение корня не может быть отрицательным.',
          'A square root cannot be negative.',
        ),
        T(
          "Kvadratga ko'taring va topilgan ildizlarni tekshiring.",
          'Возведите в квадрат и проверьте найденные корни.',
          'Square both sides and check the roots you find.',
        ),
        S(`$${poly([1, 'x^2'], [-(x1 + x2), 'x'], [x1 * x2, ''])}=0,\\; x\\ge ${c}$`),
      ),
      `[v for v in solve(Eq(${A}*x ${sN(b)}, (x - ${c})**2), x) if v >= ${c}][0]`,
    );
  }
}

function logSum(r: Rng): Draft {
  const [a, k] = r.pick([[2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [6, 2], [2, 6], [5, 2]] as const); // prettier-ignore
  const n = a ** k;
  const divs = Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0 && d * d < n);
  const lo = r.pick(divs);
  const x = n / lo;
  const d = x - lo;
  return mcn(
    T(
      `$\\log_{${a}}x+\\log_{${a}}(x-${d})=${k}$ tenglamani yeching.`,
      `Решите уравнение $\\log_{${a}}x+\\log_{${a}}(x-${d})=${k}$.`,
      `Solve $\\log_{${a}}x+\\log_{${a}}(x-${d})=${k}$.`,
    ),
    x,
    [-lo, lo, x + d, a * k + d],
    [
      T(`Aniqlanish sohasi: $x>${d}$.`, `Область определения: $x>${d}$.`, `Domain: $x>${d}$.`),
      S(`$x(x-${d})=${a}^{${k}}=${n}\\Rightarrow ${poly([1, 'x^2'], [-d, 'x'], [-n, ''])}=0$`),
      T(
        `$x=${x}$ yoki $x=${-lo}$; ikkinchisi sohaga kirmaydi.`,
        `$x=${x}$ или $x=${-lo}$; второе не входит в область.`,
        `$x=${x}$ or $x=${-lo}$; the second is outside the domain.`,
      ),
    ],
    H(
      T(
        "Logarifmlar yig'indisi nimaning logarifmi?",
        'Логарифмом чего является сумма логарифмов?',
        'The sum of logarithms is the logarithm of what?',
      ),
      T(
        'Avval $x$ qanday qiymatlarni olishi mumkinligini yozing.',
        'Сначала запишите допустимые значения $x$.',
        'First write which values $x$ may take.',
      ),
      S(`$x(x-${d})=${n},\\; x>${d}$`),
    ),
    `max(solve(Eq(x*(x - ${d}), Integer(${a})**${k}), x))`,
  );
}

function cubicSystem(r: Rng): Draft {
  const y = r.nz(-3, 5);
  const d = r.int(1, 5);
  const x = y + d;
  if (x === 0 || x + y === 0) return cubicSystem(r);
  const s = x * x + x * y + y * y;
  const c = x ** 3 - y ** 3;
  return mcn(
    T(
      `$x^3-y^3=${c}$ va $x^2+xy+y^2=${s}$ bo'lsa, $xy$ ko'paytmani toping.`,
      `Дано $x^3-y^3=${c}$ и $x^2+xy+y^2=${s}$. Найдите произведение $xy$.`,
      `Given $x^3-y^3=${c}$ and $x^2+xy+y^2=${s}$, find the product $xy$.`,
    ),
    x * y,
    [d, x + y, s - d, x * y + d],
    [
      S(`$x^3-y^3=(x-y)(x^2+xy+y^2)\\Rightarrow x-y=\\frac{${c}}{${s}}=${d}$`),
      S(`$x^2+xy+y^2=(x-y)^2+3xy=${d * d}+3xy=${s}$`),
      S(`$xy=\\frac{${s}-${d * d}}{3}=${x * y}$`),
    ],
    H(
      T(
        "Kublar ayirmasini ko'paytuvchilarga ajrating.",
        'Разложите разность кубов на множители.',
        'Factor the difference of cubes.',
      ),
      T(
        "$x-y$ ni topgach, to'liqsiz kvadratni $(x-y)^2$ orqali yozing.",
        'Найдя $x-y$, выразите неполный квадрат через $(x-y)^2$.',
        'After finding $x-y$, write the second expression through $(x-y)^2$.',
      ),
      S(`$${s}=${d * d}+3xy$`),
    ),
    `(lambda t: t[0]*t[1])([v for v in solve([Eq(x - y, Rational(${c},${s})), Eq(x**2 + x*y + y**2, ${s})], [x, y])][0])`,
  );
}

// ───────────── trigonometry ─────────────

function tanCotSum(r: Rng): Draft {
  const k = r.int(3, 12);
  const sq = r.int(0, 1) === 1;
  const lhs = TL((l) =>
    l === 'en'
      ? `\\tan\\alpha+\\cot\\alpha=${k}`
      : `\\operatorname{tg}\\alpha+\\operatorname{ctg}\\alpha=${k}`,
  );
  const ask = sq ? '(\\sin\\alpha+\\cos\\alpha)^2' : '\\sin 2\\alpha';
  const ans: [number, number] = sq ? [k + 2, k] : [2, k];
  return mcf(
    T(
      `$${lhs.uz}$ bo'lsa, $${ask}$ ni toping.`,
      `Дано $${lhs.ru}$. Найдите $${ask}$.`,
      `Given $${lhs.en}$, find $${ask}$.`,
    ),
    ans,
    sq
      ? [
          [k + 1, k],
          [k - 2, k],
          [2, k],
        ]
      : [
          [1, k],
          [k, 2],
          [4, k],
        ],
    [
      S(
        '$\\frac{\\sin\\alpha}{\\cos\\alpha}+\\frac{\\cos\\alpha}{\\sin\\alpha}=\\frac{1}{\\sin\\alpha\\cos\\alpha}=\\frac{2}{\\sin 2\\alpha}$',
      ),
      S(`$\\frac{2}{\\sin 2\\alpha}=${k}\\Rightarrow\\sin 2\\alpha=${frac(2, k)}$`),
      ...(sq ? [S(`$(\\sin\\alpha+\\cos\\alpha)^2=1+\\sin 2\\alpha=${frac(k + 2, k)}$`)] : []),
    ],
    H(
      T(
        'Tangens va kotangensni sinus va kosinus orqali yozing.',
        'Запишите тангенс и котангенс через синус и косинус.',
        'Write tangent and cotangent through sine and cosine.',
      ),
      T(
        "Umumiy maxrajga keltirsangiz, surat $1$ bo'ladi.",
        'После приведения к общему знаменателю числитель равен $1$.',
        'With a common denominator the numerator becomes $1$.',
      ),
      S('$\\sin\\alpha\\cos\\alpha=\\frac{1}{2}\\sin 2\\alpha$'),
    ),
    // sin a cos a = 1/k solved for tan a
    `(lambda t: ${sq ? '(1 + t)**2/(1 + t**2)' : '2*t/(1 + t**2)'})(solve(Eq(x + 1/x, ${k}), x)[0])`,
  );
}

function rootCount(r: Rng): Draft {
  // (2 sin x - 1)(sin x + c) or with cos: roots on [0; 2π]
  const f = r.pick(['\\sin', '\\cos']);
  const s1 = r.pick([1, -1]); // root ±1/2
  const v2 = r.pick([1, -1, 2, -2, 3]);
  // (2t - s1)(t - v2) = 2t² - (2 v2 + s1) t + s1 v2
  const b = -(2 * v2 + s1);
  const c = s1 * v2;
  const n2 = Math.abs(v2) > 1 ? 0 : f === '\\sin' ? 1 : v2 === 1 ? 2 : 1;
  const ans = 2 + n2;
  return mcn(
    T(
      `$${poly([2, `${f}^2x`], [b, `${f} x`], [c, ''])}=0$ tenglama $[0;2\\pi]$ kesmada nechta ildizga ega?`,
      `Сколько корней имеет уравнение $${poly([2, `${f}^2x`], [b, `${f} x`], [c, ''])}=0$ на отрезке $[0;2\\pi]$?`,
      `How many roots does $${poly([2, `${f}^2x`], [b, `${f} x`], [c, ''])}=0$ have on $[0,2\\pi]$?`,
    ),
    ans,
    [1, 2, 3, 4, 5].filter((v) => v !== ans),
    [
      T(
        `$t=${f} x$, $|t|\\le 1$: $${poly([2, 't^2'], [b, 't'], [c, ''])}=0$, $t_1=${frac(s1, 2)}$, $t_2=${v2}$.`,
        `$t=${f} x$, $|t|\\le 1$: $${poly([2, 't^2'], [b, 't'], [c, ''])}=0$, $t_1=${frac(s1, 2)}$, $t_2=${v2}$.`,
        `$t=${f} x$, $|t|\\le 1$: $${poly([2, 't^2'], [b, 't'], [c, ''])}=0$, $t_1=${frac(s1, 2)}$, $t_2=${v2}$.`,
      ),
      T(
        `$${f} x=${frac(s1, 2)}$ kesmada $2$ ta ildiz beradi.`,
        `$${f} x=${frac(s1, 2)}$ даёт на отрезке $2$ корня.`,
        `$${f} x=${frac(s1, 2)}$ has $2$ roots on the interval.`,
      ),
      n2 === 0
        ? T(
            `$${f} x=${v2}$ yechimga ega emas, chunki $|${v2}|>1$.`,
            `$${f} x=${v2}$ не имеет решений, так как $|${v2}|>1$.`,
            `$${f} x=${v2}$ has no solution because $|${v2}|>1$.`,
          )
        : T(
            `$${f} x=${v2}$ yana $${n2}$ ta ildiz beradi${n2 === 2 ? ' ($0$ va $2\\pi$)' : ''}.`,
            `$${f} x=${v2}$ даёт ещё $${n2}$${n2 === 2 ? ' ($0$ и $2\\pi$)' : ''}.`,
            `$${f} x=${v2}$ gives $${n2}$ more${n2 === 2 ? ' ($0$ and $2\\pi$)' : ''}.`,
          ),
    ],
    H(
      T(
        "Yangi o'zgaruvchi kiriting va uning chegarasini yozing.",
        'Введите новую переменную и запишите её границы.',
        'Introduce a new variable and write its bounds.',
      ),
      T(
        'Kesmaning uchlari ham hisobga kiradi.',
        'Концы отрезка тоже учитываются.',
        'The end points of the interval count too.',
      ),
      S(`$${f} x=${frac(s1, 2)},\\quad ${f} x=${v2}$`),
    ),
    f === '\\sin'
      ? `(lambda g: g(${s1}/Integer(2)) + g(Integer(${v2})))(lambda v: 2 if Abs(v) < 1 else (1 if Abs(v) == 1 else 0))`
      : `(lambda g: g(${s1}/Integer(2)) + g(Integer(${v2})))(lambda v: 2 if v < 1 and v > -1 else (2 if v == 1 else (1 if v == -1 else 0)))`,
    { pos: true },
  );
}

function amplitude(r: Rng): Draft {
  const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10]] as const); // prettier-ignore
  const [p, q] = r.int(0, 1) ? [a, b] : [b, a];
  const s = r.pick([1, -1]);
  const k = r.nz(-6, 9);
  const max = r.int(0, 1) === 1;
  const ans = max ? k + c : k - c;
  return mcn(
    T(
      `$y=${poly([p, '\\sin x'], [s * q, '\\cos x'], [k, ''])}$ funksiyaning eng ${max ? 'katta' : 'kichik'} qiymatini toping.`,
      `Найдите ${max ? 'наибольшее' : 'наименьшее'} значение функции $y=${poly([p, '\\sin x'], [s * q, '\\cos x'], [k, ''])}$.`,
      `Find the ${max ? 'greatest' : 'least'} value of $y=${poly([p, '\\sin x'], [s * q, '\\cos x'], [k, ''])}$.`,
    ),
    ans,
    [max ? k + p + q : k - p - q, max ? k - c : k + c, max ? c : -c, k + p],
    [
      T(
        '$a\\sin x+b\\cos x$ ifoda $-\\sqrt{a^2+b^2}$ dan $\\sqrt{a^2+b^2}$ gacha barcha qiymatlarni oladi.',
        'Выражение $a\\sin x+b\\cos x$ принимает все значения от $-\\sqrt{a^2+b^2}$ до $\\sqrt{a^2+b^2}$.',
        '$a\\sin x+b\\cos x$ takes every value from $-\\sqrt{a^2+b^2}$ to $\\sqrt{a^2+b^2}$.',
      ),
      S(`$\\sqrt{${p}^2+${q}^2}=${c}$`),
      S(`$y_{\\${max ? 'max' : 'min'}}=${max ? c : -c}${sN(k)}=${ans}$`),
    ],
    H(
      T(
        'Yordamchi burchak kiritish usulini eslang.',
        'Вспомните метод вспомогательного угла.',
        'Recall the auxiliary-angle method.',
      ),
      T(
        "Sinus va kosinus bir vaqtda $1$ ga teng bo'la olmaydi.",
        'Синус и косинус не могут одновременно равняться $1$.',
        'Sine and cosine cannot both equal $1$ at the same time.',
      ),
      S(`$\\pm\\sqrt{${p}^2+${q}^2}${sN(k)}$`),
    ),
    // value at the critical point tan x = p/(±q)
    `${max ? 'max' : 'min'}([(${p}*e*${p} + ${q}*e*${q})/sqrt(${p}**2 + ${q}**2) ${sN(k)} for e in [1, -1]])`,
  );
}

// ───────────── parameters ─────────────

function equalRoots(r: Rng): Draft {
  const n = r.int(2, 9);
  const a = r.pick([1, 4, 9]);
  const s = Math.sqrt(a);
  const m = 2 * s * n;
  return mcn(
    T(
      `$m$ ning qanday musbat qiymatida $${cv(a, 'x^2')}-mx+${n * n}=0$ tenglama yagona ildizga ega?`,
      `При каком положительном $m$ уравнение $${cv(a, 'x^2')}-mx+${n * n}=0$ имеет единственный корень?`,
      `For which positive $m$ does $${cv(a, 'x^2')}-mx+${n * n}=0$ have exactly one root?`,
    ),
    m,
    [s * n, n * n, m * 2, m + 2],
    [
      T(
        'Yagona ildiz sharti: $D=0$.',
        'Условие единственного корня: $D=0$.',
        'Exactly one root means $D=0$.',
      ),
      S(`$m^2-4\\cdot ${a}\\cdot ${n * n}=0\\Rightarrow m^2=${m * m}$`),
      T(`$m>0$, demak $m=${m}$.`, `$m>0$, значит $m=${m}$.`, `$m>0$, so $m=${m}$.`),
    ],
    H(
      T('Diskriminantni yozing.', 'Запишите дискриминант.', 'Write the discriminant.'),
      T(
        'Diskriminant qachon yagona ildiz beradi?',
        'При каком дискриминанте корень один?',
        'Which discriminant gives a single root?',
      ),
      S(`$m^2=4\\cdot ${a}\\cdot ${n * n}$`),
    ),
    `max(solve(Eq(x**2 - 4*${a}*${n * n}, 0), x))`,
    { pos: true, step: 2 },
  );
}

function modulusSegment(r: Rng): Draft {
  const a = r.int(-6, 3);
  const len = r.int(3, 9);
  const b = a + len;
  const t = (v: number) => (v === 0 ? '|x|' : `|x${sN(-v)}|`);
  return mcn(
    T(
      `$${t(a)}+${t(b)}=${len}$ tenglamaning butun yechimlari nechta?`,
      `Сколько целых решений имеет уравнение $${t(a)}+${t(b)}=${len}$?`,
      `How many integer solutions does $${t(a)}+${t(b)}=${len}$ have?`,
    ),
    len + 1,
    [len, 2, len - 1, len + 2],
    [
      T(
        `Chap tomon — son o'qida $x$ dan $${a}$ va $${b}$ gacha masofalar yig'indisi.`,
        `Слева — сумма расстояний от $x$ до точек $${a}$ и $${b}$.`,
        `The left side is the sum of the distances from $x$ to $${a}$ and $${b}$.`,
      ),
      T(
        `Bu nuqtalar orasi $${len}$ ga teng, demak tenglik faqat $x\\in[${a};${b}]$ da bajariladi.`,
        `Расстояние между точками $${len}$, поэтому равенство верно ровно при $x\\in[${a};${b}]$.`,
        `The points are $${len}$ apart, so equality holds exactly for $x\\in[${a},${b}]$.`,
      ),
      T(
        `Kesmadagi butun sonlar: $${len}+1=${len + 1}$ ta.`,
        `Целых чисел на отрезке: $${len}+1=${len + 1}$.`,
        `Integers on the segment: $${len}+1=${len + 1}$.`,
      ),
    ],
    H(
      T(
        "Modulning geometrik ma'nosini eslang.",
        'Вспомните геометрический смысл модуля.',
        'Recall the geometric meaning of the absolute value.',
      ),
      T(
        "Nuqta kesma ichida bo'lsa, masofalar yig'indisi nimaga teng?",
        'Чему равна сумма расстояний, если точка внутри отрезка?',
        'What is the sum of the distances when the point is inside the segment?',
      ),
      S(`$${a}\\le x\\le ${b}$`),
    ),
    `[1 for n in ${pyRange(a - 4, b + 4)} if Abs(n ${sN(-a)}) + Abs(n ${sN(-b)}) == ${len}].count(1)`,
    { pos: true },
  );
}

function rootsInside(r: Rng): Draft {
  const k = r.int(1, 3);
  const lo = r.int(-6, 0);
  const cnt = r.int(2, 5);
  // lo < m-k, m+k < hi  → m from lo+k+1 to hi-k-1
  const hi = lo + 2 * k + cnt + 1;
  return mcn(
    T(
      `$x^2-2mx+m^2-${k * k}=0$ tenglamaning ikkala ildizi $(${lo};${hi})$ oraliqda yotadigan butun $m$ lar nechta?`,
      `Сколько целых $m$, при которых оба корня уравнения $x^2-2mx+m^2-${k * k}=0$ лежат в интервале $(${lo};${hi})$?`,
      `For how many integers $m$ do both roots of $x^2-2mx+m^2-${k * k}=0$ lie in the interval $(${lo},${hi})$?`,
    ),
    cnt,
    [cnt + 2 * k, cnt + 1, cnt - 1, cnt + 2],
    [
      S(`$(x-m)^2=${k * k}\\Rightarrow x_1=m-${k},\\; x_2=m+${k}$`),
      T(
        `Shart: $m-${k}>${lo}$ va $m+${k}<${hi}$, ya'ni $${lo + k}<m<${hi - k}$.`,
        `Условие: $m-${k}>${lo}$ и $m+${k}<${hi}$, то есть $${lo + k}<m<${hi - k}$.`,
        `Condition: $m-${k}>${lo}$ and $m+${k}<${hi}$, i.e. $${lo + k}<m<${hi - k}$.`,
      ),
      T(
        `Butun $m$: $${lo + k + 1}$ dan $${hi - k - 1}$ gacha, jami $${cnt}$ ta.`,
        `Целые $m$: от $${lo + k + 1}$ до $${hi - k - 1}$, всего $${cnt}$.`,
        `Integers $m$ from $${lo + k + 1}$ to $${hi - k - 1}$: $${cnt}$ of them.`,
      ),
    ],
    H(
      T(
        "Chap tomonda to'liq kvadrat bor.",
        'Слева есть полный квадрат.',
        'There is a perfect square on the left.',
      ),
      T(
        "Kichik ildizni chap chegara, katta ildizni o'ng chegara bilan solishtiring.",
        'Сравните меньший корень с левой границей, больший — с правой.',
        'Compare the smaller root with the left end and the larger with the right end.',
      ),
      S(`$${lo}<m-${k},\\quad m+${k}<${hi}$`),
    ),
    `[1 for n in ${pyRange(lo - 1, hi + 1)} if min(solve(x**2 - 2*n*x + n**2 - ${k * k}, x)) > ${lo} and max(solve(x**2 - 2*n*x + n**2 - ${k * k}, x)) < ${hi}].count(1)`,
    { pos: true },
  );
}

const th = (uz: string, ru: string, en: string) => T(uz, ru, en);

export const attAlgebraSkills: SkillDef[] = [
  {
    id: 'att-numbers',
    title: T(
      "Sonlar, bo'linish, daraja va ildiz",
      'Числа, делимость, степени и корни',
      'Numbers, divisibility, powers and roots',
    ),
    theory: th(
      "Imtihonning 1–3-savollari. Eng ko'p uchraydigan g'oyalar:\n• $\\text{EKUB}(a;b)\\cdot\\text{EKUK}(a;b)=ab$.\n• $n!$ oxiridagi nollar soni: $\\left[\\frac{n}{5}\\right]+\\left[\\frac{n}{25}\\right]+\\left[\\frac{n}{125}\\right]+\\ldots$\n• Bir nechta songa bo'lganda bir xil $r$ qoldiq qolsa: $n=\\text{EKUK}\\cdot k+r$.\n• $a^n$ ning oxirgi raqami 4 qadamda takrorlanadi.\n• $\\sqrt{a+2\\sqrt{b}}=\\sqrt{x}+\\sqrt{y}$, bunda $x+y=a$, $xy=b$.\nTuzoq: $25$, $125$ ga karrali sonlardagi qo'shimcha beshliklarni unutish.",
      'Задания 1–3 экзамена. Основные идеи:\n• $\\text{НОД}(a;b)\\cdot\\text{НОК}(a;b)=ab$.\n• Число нулей в конце $n!$: $\\left[\\frac{n}{5}\\right]+\\left[\\frac{n}{25}\\right]+\\left[\\frac{n}{125}\\right]+\\ldots$\n• Если при делении на несколько чисел остаётся один и тот же остаток $r$: $n=\\text{НОК}\\cdot k+r$.\n• Последняя цифра $a^n$ повторяется с периодом 4.\n• $\\sqrt{a+2\\sqrt{b}}=\\sqrt{x}+\\sqrt{y}$, где $x+y=a$, $xy=b$.\nЛовушка: забыть дополнительные пятёрки в числах, кратных $25$ и $125$.',
      'Exam questions 1–3. The ideas that come up most:\n• $\\text{GCD}(a,b)\\cdot\\text{LCM}(a,b)=ab$.\n• Zeros at the end of $n!$: $\\left[\\frac{n}{5}\\right]+\\left[\\frac{n}{25}\\right]+\\left[\\frac{n}{125}\\right]+\\ldots$\n• The same remainder $r$ for several divisors: $n=\\text{LCM}\\cdot k+r$.\n• The last digit of $a^n$ repeats every 4 steps.\n• $\\sqrt{a+2\\sqrt{b}}=\\sqrt{x}+\\sqrt{y}$ with $x+y=a$, $xy=b$.\nTrap: forgetting the extra fives in multiples of $25$ and $125$.',
    ),
    templates: { easy: gcdLcm, medium: trailingZeros, hard: commonRemainder },
  },
  {
    id: 'att-expressions',
    title: T(
      'Algebraik ifodalar va Bezu teoremasi',
      'Алгебраические выражения и теорема Безу',
      'Algebraic expressions and the remainder theorem',
    ),
    theory: th(
      "4–6-savollar. Bezu teoremasi: $P(x)$ ko'phadni $x-a$ ga bo'lgandagi qoldiq $P(a)$. $P(a)=0$ bo'lsa, ko'phad $x-a$ ga bo'linadi. $P(x)$ koeffitsiyentlari yig'indisi $P(1)$, ozod hadi $P(0)$.\nSimmetrik ifodalar: $x^2+\\frac{1}{x^2}=\\left(x+\\frac{1}{x}\\right)^2-2$, $x^3+\\frac{1}{x^3}=\\left(x+\\frac{1}{x}\\right)^3-3\\left(x+\\frac{1}{x}\\right)$.\nIfodani soddalashtirishda avval ko'paytuvchilarga ajrating, keyin qisqartiring; javob variantlarini qulay son qo'yib tekshirish — qonuniy va tez usul.\nTuzoq: $x+3$ ga bo'lganda $a=-3$ bo'ladi, $3$ emas.",
      'Задания 4–6. Теорема Безу: остаток от деления $P(x)$ на $x-a$ равен $P(a)$. Если $P(a)=0$, многочлен делится на $x-a$. Сумма коэффициентов равна $P(1)$, свободный член $P(0)$.\nСимметричные выражения: $x^2+\\frac{1}{x^2}=\\left(x+\\frac{1}{x}\\right)^2-2$, $x^3+\\frac{1}{x^3}=\\left(x+\\frac{1}{x}\\right)^3-3\\left(x+\\frac{1}{x}\\right)$.\nПри упрощении сначала раскладывайте на множители, потом сокращайте; проверка вариантов подстановкой удобного числа — законный и быстрый приём.\nЛовушка: при делении на $x+3$ берём $a=-3$, а не $3$.',
      'Questions 4–6. Remainder theorem: dividing $P(x)$ by $x-a$ leaves $P(a)$. If $P(a)=0$, the polynomial is divisible by $x-a$. The sum of the coefficients is $P(1)$, the constant term is $P(0)$.\nSymmetric expressions: $x^2+\\frac{1}{x^2}=\\left(x+\\frac{1}{x}\\right)^2-2$, $x^3+\\frac{1}{x^3}=\\left(x+\\frac{1}{x}\\right)^3-3\\left(x+\\frac{1}{x}\\right)$.\nTo simplify, factor first and cancel afterwards; checking the options with a convenient number is legitimate and fast.\nTrap: dividing by $x+3$ means $a=-3$, not $3$.',
    ),
    templates: { easy: bezout, medium: reciprocalSum, hard: polyCoefficients },
  },
  {
    id: 'att-word-problems',
    title: T('Matnli masalalar', 'Текстовые задачи', 'Word problems'),
    theory: th(
      "7–8-savollar; deyarli har sessiyada ish, quvur, qotishma va harakat masalalari tushadi.\n• Ish: unumlar qo'shiladi, $\\frac{1}{a}+\\frac{1}{b}=\\frac{1}{t}$.\n• Aralashma: $m_1p_1+m_2p_2=(m_1+m_2)p$.\n• Kechikish: $\\frac{S}{v}-\\frac{S}{v+d}=t$; minutni soatga aylantiring.\n• Uchrashuv: tezliklar qo'shiladi, quvib yetish: ayiriladi.\nJavobni shartga qo'yib tekshirish 10 soniya oladi va eng ko'p xatodan saqlaydi. Tenglama tuzishdan oldin nima $x$ ekanini aniq yozing: ko'pincha ildiz topiladi-yu, savolda boshqa kattalik so'raladi.",
      'Задания 7–8; почти в каждой сессии встречаются работа, трубы, сплавы и движение.\n• Работа: производительности складываются, $\\frac{1}{a}+\\frac{1}{b}=\\frac{1}{t}$.\n• Смеси: $m_1p_1+m_2p_2=(m_1+m_2)p$.\n• Опоздание: $\\frac{S}{v}-\\frac{S}{v+d}=t$; переводите минуты в часы.\n• При встречном движении скорости складываются, при погоне вычитаются.\nПроверка ответа по условию занимает 10 секунд и спасает от большинства ошибок. Перед уравнением чётко запишите, что такое $x$: часто находят корень, а спрашивают другую величину.',
      'Questions 7–8; almost every session has work, pipes, alloys and motion.\n• Work: rates add up, $\\frac{1}{a}+\\frac{1}{b}=\\frac{1}{t}$.\n• Mixtures: $m_1p_1+m_2p_2=(m_1+m_2)p$.\n• Making up a delay: $\\frac{S}{v}-\\frac{S}{v+d}=t$; convert minutes to hours.\n• Moving towards each other: speeds add; chasing: speeds subtract.\nChecking the answer against the condition takes 10 seconds and prevents most mistakes. Write clearly what $x$ is before the equation: often the root is found but another quantity is asked.',
    ),
    templates: { easy: jointWork, medium: mixture, hard: lateTrain },
  },
  {
    id: 'att-progressions',
    title: T('Progressiyalar', 'Прогрессии', 'Progressions'),
    theory: th(
      "9-savol. Arifmetik: $a_n=a_1+(n-1)d$, $S_n=\\frac{a_1+a_n}{2}n$; $m+n=p+q$ bo'lsa, $a_m+a_n=a_p+a_q$.\nGeometrik: $b_n=b_1q^{n-1}$, $S_n=\\frac{b_1(q^n-1)}{q-1}$; $m+n=p+q$ bo'lsa, $b_mb_n=b_pb_q$.\nCheksiz kamayuvchi ($|q|<1$): $S=\\frac{b_1}{1-q}$; hadlar kvadratlari maxraji $q^2$ bo'lgan progressiya tashkil qiladi: $S_2=\\frac{b_1^2}{1-q^2}$.\nImtihonda sevimli tur: uchta had yig'indisi va kvadratlari yig'indisi berilgan. Bunda $b_1b_3=b_2^2$ ishlatiladi va $q$ ni topish shart emas.",
      'Задание 9. Арифметическая: $a_n=a_1+(n-1)d$, $S_n=\\frac{a_1+a_n}{2}n$; если $m+n=p+q$, то $a_m+a_n=a_p+a_q$.\nГеометрическая: $b_n=b_1q^{n-1}$, $S_n=\\frac{b_1(q^n-1)}{q-1}$; если $m+n=p+q$, то $b_mb_n=b_pb_q$.\nБесконечно убывающая ($|q|<1$): $S=\\frac{b_1}{1-q}$; квадраты членов образуют прогрессию со знаменателем $q^2$: $S_2=\\frac{b_1^2}{1-q^2}$.\nЛюбимый тип экзамена: даны сумма трёх членов и сумма их квадратов. Используйте $b_1b_3=b_2^2$, находить $q$ не нужно.',
      'Question 9. Arithmetic: $a_n=a_1+(n-1)d$, $S_n=\\frac{a_1+a_n}{2}n$; if $m+n=p+q$ then $a_m+a_n=a_p+a_q$.\nGeometric: $b_n=b_1q^{n-1}$, $S_n=\\frac{b_1(q^n-1)}{q-1}$; if $m+n=p+q$ then $b_mb_n=b_pb_q$.\nInfinite decreasing ($|q|<1$): $S=\\frac{b_1}{1-q}$; the squares form a progression with ratio $q^2$: $S_2=\\frac{b_1^2}{1-q^2}$.\nA favourite of the exam: the sum of three terms and the sum of their squares are given. Use $b_1b_3=b_2^2$; there is no need to find $q$.',
    ),
    templates: { easy: arithSum, medium: geomSquares, hard: infiniteGeom },
  },
  {
    id: 'att-equations',
    title: T(
      'Tenglama, tengsizlik va sistemalar',
      'Уравнения, неравенства и системы',
      'Equations, inequalities and systems',
    ),
    theory: th(
      "10–14-savollar, imtihonning eng katta bo'lagi (5 ta savol).\n• Irratsional: $\\sqrt{f}=g\\Leftrightarrow g\\ge 0,\\ f=g^2$. Tengsizlik $\\sqrt{f}<g$: $f\\ge 0$, $g>0$, $f<g^2$. $\\sqrt{f}>g$ da $g<0$ holatini alohida ko'ring.\n• Logarifmik: avval aniqlanish sohasi, so'ng $\\log_a u+\\log_a v=\\log_a uv$. Asos $0<a<1$ bo'lsa, tengsizlik belgisi almashadi.\n• Ko'rsatkichli: $t=a^x>0$ almashtirish.\n• Sistemalar: $x^3-y^3=(x-y)(x^2+xy+y^2)$ kabi ko'paytmalarni izlang.\nTuzoq: chet ildizni javob deb belgilash — variantlar orasida u doim bor.",
      'Задания 10–14, самый большой блок (5 вопросов).\n• Иррациональные: $\\sqrt{f}=g\\Leftrightarrow g\\ge 0,\\ f=g^2$. Неравенство $\\sqrt{f}<g$: $f\\ge 0$, $g>0$, $f<g^2$. В $\\sqrt{f}>g$ отдельно рассмотрите $g<0$.\n• Логарифмические: сначала область определения, затем $\\log_a u+\\log_a v=\\log_a uv$. При $0<a<1$ знак неравенства меняется.\n• Показательные: замена $t=a^x>0$.\n• Системы: ищите разложения вроде $x^3-y^3=(x-y)(x^2+xy+y^2)$.\nЛовушка: выбрать посторонний корень — он всегда есть среди вариантов.',
      'Questions 10–14, the largest block (5 questions).\n• Irrational: $\\sqrt{f}=g\\Leftrightarrow g\\ge 0,\\ f=g^2$. Inequality $\\sqrt{f}<g$: $f\\ge 0$, $g>0$, $f<g^2$. For $\\sqrt{f}>g$ treat $g<0$ separately.\n• Logarithmic: domain first, then $\\log_a u+\\log_a v=\\log_a uv$. For $0<a<1$ the inequality sign flips.\n• Exponential: substitute $t=a^x>0$.\n• Systems: look for factorisations such as $x^3-y^3=(x-y)(x^2+xy+y^2)$.\nTrap: choosing the extraneous root, which is always among the options.',
    ),
    templates: { easy: irrational, medium: logSum, hard: cubicSystem },
  },
  {
    id: 'att-trigonometry',
    title: T('Trigonometriya', 'Тригонометрия', 'Trigonometry'),
    theory: TL((l) => {
      const [tg, ctg] =
        l === 'en' ? ['\\tan', '\\cot'] : ['\\operatorname{tg}', '\\operatorname{ctg}'];
      const f = `$${tg}\\alpha+${ctg}\\alpha=\\frac{2}{\\sin 2\\alpha}$, $(\\sin\\alpha\\pm\\cos\\alpha)^2=1\\pm\\sin 2\\alpha$, $\\sin\\alpha\\sin(60^\\circ-\\alpha)\\sin(60^\\circ+\\alpha)=\\frac{1}{4}\\sin 3\\alpha$`;
      return {
        uz: `Trigonometrik tenglama va ayniyatlar 10–14-savollar ichida keladi. Eslab qoling: ${f}.\n$a\\sin x+b\\cos x$ ning qiymatlari $[-\\sqrt{a^2+b^2};\\sqrt{a^2+b^2}]$ kesmani to'ldiradi.\nKesmadagi ildizlar sonini so'ragan savolda: $t=\\sin x$ deb oling, $|t|\\le 1$ shartini tekshiring, har bir $t$ uchun birlik aylanada nuqtalarni sanang va kesma uchlarini alohida qarang.\nTuzoq: tenglamani $\\cos x$ ga bo'lish ildizlarni yo'qotadi — ko'paytuvchi qilib qavsdan chiqaring.`,
        ru: `Тригонометрические уравнения и тождества входят в задания 10–14. Запомните: ${f}.\nЗначения $a\\sin x+b\\cos x$ заполняют отрезок $[-\\sqrt{a^2+b^2};\\sqrt{a^2+b^2}]$.\nЕсли спрашивают число корней на отрезке: положите $t=\\sin x$, проверьте $|t|\\le 1$, для каждого $t$ посчитайте точки на единичной окружности и отдельно рассмотрите концы отрезка.\nЛовушка: деление уравнения на $\\cos x$ теряет корни — выносите множитель за скобку.`,
        en: `Trigonometric equations and identities are part of questions 10–14. Remember: ${f}.\nThe values of $a\\sin x+b\\cos x$ fill $[-\\sqrt{a^2+b^2},\\sqrt{a^2+b^2}]$.\nWhen the number of roots on an interval is asked: put $t=\\sin x$, check $|t|\\le 1$, count the points on the unit circle for each $t$ and look at the end points separately.\nTrap: dividing the equation by $\\cos x$ loses roots; factor it out instead.`,
      }[l];
    }),
    templates: { easy: tanCotSum, medium: rootCount, hard: amplitude },
  },
  {
    id: 'att-parameters',
    title: T(
      'Parametr, modul va grafik',
      'Параметр, модуль и график',
      'Parameters, absolute value and graphs',
    ),
    theory: th(
      "Parametrli savollar 2025-yildan beri har sessiyada bor.\n• Ildizlar soni: $D>0$, $D=0$, $D<0$; avval bosh koeffitsiyent nol bo'ladigan holatni tekshiring.\n• Ildizlar joylashuvi: $f(x)=ax^2+bx+c$ ning ikkala ildizi $(p;q)$ da bo'lishi uchun $D\\ge 0$, $p<x_0<q$, $af(p)>0$, $af(q)>0$.\n• $|x-a|+|x-b|$ ning eng kichik qiymati $|a-b|$ bo'lib, u $[a;b]$ kesmaning hamma nuqtasida olinadi.\n• Parabola $y=ax^2+bx+c$: shoxlari $a$, $Oy$ bilan kesishishi $c$, uchi $-\\frac{b}{2a}$ — grafikdan ishoralarni shu uchta belgi bilan o'qing.\nGrafik chizish ko'pincha hisobdan tezroq.",
      'Задания с параметром встречаются в каждой сессии с 2025 года.\n• Число корней: $D>0$, $D=0$, $D<0$; сначала проверьте случай нулевого старшего коэффициента.\n• Расположение корней: оба корня $f(x)=ax^2+bx+c$ в $(p;q)$, если $D\\ge 0$, $p<x_0<q$, $af(p)>0$, $af(q)>0$.\n• Наименьшее значение $|x-a|+|x-b|$ равно $|a-b|$ и достигается во всех точках отрезка $[a;b]$.\n• Парабола $y=ax^2+bx+c$: ветви — знак $a$, пересечение с $Oy$ — $c$, вершина $-\\frac{b}{2a}$; по этим трём признакам читайте знаки с графика.\nЭскиз графика часто быстрее вычислений.',
      'Questions with a parameter have appeared in every session since 2025.\n• Number of roots: $D>0$, $D=0$, $D<0$; first check the case of a zero leading coefficient.\n• Position of roots: both roots of $f(x)=ax^2+bx+c$ are in $(p,q)$ when $D\\ge 0$, $p<x_0<q$, $af(p)>0$, $af(q)>0$.\n• The least value of $|x-a|+|x-b|$ is $|a-b|$, taken at every point of the segment $[a,b]$.\n• Parabola $y=ax^2+bx+c$: the branches show the sign of $a$, the $y$-intercept is $c$, the vertex is at $-\\frac{b}{2a}$; read the signs from the graph by these three facts.\nA sketch is often faster than algebra.',
    ),
    templates: { easy: equalRoots, medium: modulusSegment, hard: rootsInside },
  },
];
void [kinds, nOpt, gcd];
