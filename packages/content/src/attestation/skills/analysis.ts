/**
 * Teachers' attestation, specification rows 15–21: combinatorics, probability, Newton's binomial, derivative, integral.
 */
import type { Figure } from '../../figure';
import type { Draft, SkillDef } from '../../gen/types';
import type { Rng } from '../../gen/rng';
import { cv, poly, sN } from '../../gen/text';
import {
  C,
  FACT,
  H,
  S,
  T,
  fact,
  frac,
  mc,
  mcf,
  mcn,
  piOpt,
  pyRange,
} from '../../programs/bank-kit';

const CP = (n: number | string, k: number | string) =>
  `(${FACT})(${n})/((${FACT})(${k})*(${FACT})((${n})-(${k})))`;

// ───────────── combinatorics ─────────────

function withRepetition(r: Rng): Draft {
  const n = r.int(3, 6);
  const k = r.int(4, 9);
  const ans = C(n + k - 1, k);
  const [uz, ru, en] = r.pick([
    ['ruchka', 'ручек', 'pens'],
    ['daftar', 'тетрадей', 'notebooks'],
    ['shirinlik', 'пирожных', 'cakes'],
    ['gul', 'цветов', 'flowers'],
  ] as const);
  return mcn(
    T(
      `Do'konda $${n}$ xil ${uz} bor (har biridan yetarlicha). $${k}$ ta ${uz}ni necha xil usulda tanlash mumkin?`,
      `В магазине $${n}$ вида ${ru} (каждого вида достаточно). Сколькими способами можно выбрать $${k}$ штук?`,
      `A shop sells $${n}$ kinds of ${en} (plenty of each). In how many ways can $${k}$ of them be chosen?`,
    ),
    ans,
    [n ** k > 99999 ? C(n + k, k) : n ** k, k ** n, C(Math.max(n, k), Math.min(n, k)), C(n + k, k)],
    [
      T(
        'Tartib ahamiyatsiz, turlar takrorlanishi mumkin: takrorli gruppalash.',
        'Порядок не важен, виды могут повторяться: сочетания с повторениями.',
        'The order does not matter and kinds may repeat: combinations with repetition.',
      ),
      T(
        `$${k}$ ta buyumni va turlarni ajratuvchi $${n - 1}$ ta to'siqni bir qatorga qo'yamiz.`,
        `Ставим в ряд $${k}$ предметов и $${n - 1}$ перегородок между видами.`,
        `Put the $${k}$ items and $${n - 1}$ bars separating the kinds in a row.`,
      ),
      S(`$C_{${n + k - 1}}^{${n - 1}}=${ans}$`),
    ],
    H(
      T(
        'Bir xil turdan bir nechta olish mumkinmi?',
        'Можно ли взять несколько штук одного вида?',
        'May several items of the same kind be taken?',
      ),
      T(
        "Turlarni ajratuvchi to'siqlarni tasavvur qiling.",
        'Представьте перегородки между видами.',
        'Imagine bars between the kinds.',
      ),
      S(`$C_{${n}+${k}-1}^{${k}}$`),
    ),
    CP(n + k - 1, k),
    { pos: true },
  );
}

function notAdjacent(r: Rng): Draft {
  const n = r.int(5, 8);
  const together = r.int(0, 1) === 1;
  const tog = 2 * fact(n - 1);
  const ans = together ? tog : fact(n) - tog;
  const who = r.pick([
    [
      `$${n}$ o'quvchi bir qatorga turadi. Ali va Vali `,
      `$${n}$ учеников встают в ряд. Сколько способов, при которых Али и Вали `,
      `$${n}$ students stand in a row. In how many ways are Ali and Vali `,
    ],
    [
      `Javonga $${n}$ xil kitob qo'yiladi. Algebra va geometriya kitoblari `,
      `На полку ставят $${n}$ разных книг. Сколько способов, при которых учебники алгебры и геометрии `,
      `$${n}$ different books are put on a shelf. In how many ways are the algebra and geometry books `,
    ],
  ]) as [string, string, string];
  return mcn(
    T(
      `${who[0]}${together ? 'yonma-yon turadigan' : 'yonma-yon turmaydigan'} usullar nechta?`,
      `${who[1]}${together ? 'стоят рядом' : 'не стоят рядом'}?`,
      `${who[2]}${together ? 'next to each other' : 'not next to each other'}?`,
    ),
    ans,
    [together ? fact(n) - tog : tog, fact(n), fact(n - 1), fact(n) - fact(n - 1)],
    [
      T(
        `Ikkalasini bitta "blok" deb olamiz: $${n - 1}!$ joylashuv, blok ichida $2$ tartib: $2\\cdot ${n - 1}!=${tog}$.`,
        `Считаем их одним «блоком»: $${n - 1}!$ расстановок, внутри блока $2$ порядка: $2\\cdot ${n - 1}!=${tog}$.`,
        `Treat the two as one block: $${n - 1}!$ arrangements with $2$ orders inside: $2\\cdot ${n - 1}!=${tog}$.`,
      ),
      together
        ? T(
            `Shart aynan shuni so'raydi: $${tog}$.`,
            `Именно это и спрашивается: $${tog}$.`,
            `That is exactly what is asked: $${tog}$.`,
          )
        : T(
            `Barcha joylashuvlardan ayiramiz: $${n}!-${tog}=${fact(n)}-${tog}=${ans}$.`,
            `Вычитаем из всех расстановок: $${n}!-${tog}=${fact(n)}-${tog}=${ans}$.`,
            `Subtract from all arrangements: $${n}!-${tog}=${fact(n)}-${tog}=${ans}$.`,
          ),
    ],
    H(
      T(
        'Avval ular yonma-yon turgan holni sanang.',
        'Сначала посчитайте случай, когда они рядом.',
        'First count the case when they stand together.',
      ),
      T(
        "Ikki o'quvchini bitta blok deb qarang.",
        'Рассмотрите двух учеников как один блок.',
        'Treat the two students as one block.',
      ),
      together ? S(`$2\\cdot ${n - 1}!$`) : S(`$${n}!-2\\cdot ${n - 1}!$`),
    ),
    // pairs of places times the arrangements of the others
    `[1 for i in ${pyRange(1, n)} for j in ${pyRange(1, n)} if i != j and ${together ? 'Abs(i-j) == 1' : 'Abs(i-j) > 1'}].count(1)*(${FACT})(${n - 2})`,
    { pos: true },
  );
}

function distinctDigits(r: Rng): Draft {
  const k = r.int(3, 4);
  const m = r.int(5, 9); // digits 0…m
  const by5 = r.int(0, 1) === 1;
  const rest = Array.from({ length: k - 2 }, (_, i) => m - 1 - i).reduce((a, b) => a * b, 1);
  const zero = m * rest;
  const other = (m - 1) * rest;
  const ends = by5 ? [5] : [2, 4, 6, 8].filter((d) => d <= m);
  const e = ends.length;
  const ans = zero + e * other;
  const set = `0, 1, \\ldots, ${m}`;
  const endsText = ends.map((d) => `$${d}$`).join(', ');
  const rows = e === 1 ? `$${other}$` : `$${e}\\cdot ${other}=${e * other}$`;
  return mcn(
    T(
      `$${set}$ raqamlaridan har birini ko'pi bilan bir marta ishlatib, ${by5 ? "$5$ ga bo'linadigan" : 'juft'} $${k}$ xonali sonlardan nechtasini tuzish mumkin?`,
      `Сколько ${by5 ? 'кратных $5$' : 'чётных'} $${k}$-значных чисел можно составить из цифр $${set}$, используя каждую не более одного раза?`,
      `How many $${k}$-digit numbers that are ${by5 ? 'divisible by $5$' : 'even'} can be made from the digits $${set}$ using each at most once?`,
    ),
    ans,
    [(e + 1) * zero, (e + 1) * other, ans - zero, ans + other],
    [
      T(
        `Oxirgi raqam $0$: birinchi o'ringa $${m}$ ta tanlov, jami $${zero}$ ta son.`,
        `Последняя цифра $0$: на первое место $${m}$ вариантов, всего $${zero}$ чисел.`,
        `Last digit $0$: $${m}$ choices for the first place, $${zero}$ numbers in total.`,
      ),
      T(
        `Oxirgi raqam ${endsText}: birinchi o'ringa $0$ va shu raqam mumkin emas, $${m - 1}$ ta tanlov; jami ${rows}.`,
        `Последняя цифра ${endsText}: на первое место нельзя ставить $0$ и эту цифру, $${m - 1}$ вариантов; всего ${rows}.`,
        `Last digit ${endsText}: the first place can be neither $0$ nor that digit, $${m - 1}$ choices; ${rows} in total.`,
      ),
      S(`$${zero}+${e * other}=${ans}$`),
    ],
    H(
      T(
        "Eng ko'p cheklov bor xonadan boshlang.",
        'Начните с разряда, где больше всего ограничений.',
        'Start with the most restricted place.',
      ),
      T(
        "Oxirgi raqam nol bo'lgan va bo'lmagan hollarni ajrating.",
        'Разделите случаи: последняя цифра ноль и не ноль.',
        'Split into cases: last digit zero and not zero.',
      ),
      T(
        `Nol bilan tugaydiganlari $${zero}$ ta; qolganlarini qo'shing.`,
        `Оканчивающихся нулём $${zero}$; прибавьте остальные.`,
        `Those ending in zero: $${zero}$; add the others.`,
      ),
    ),
    k === 3
      ? `[1 for a in ${pyRange(1, m)} for b in ${pyRange(0, m)} for c in [${[0, ...ends].join(',')}] if a != b and a != c and b != c].count(1)`
      : `[1 for a in ${pyRange(1, m)} for b in ${pyRange(0, m)} for d in ${pyRange(0, m)} for c in [${[0, ...ends].join(',')}] if a != b and a != c and b != c and a != d and b != d and c != d].count(1)`,
    { pos: true },
  );
}

// ───────────── probability ─────────────

function urns(r: Rng): [number, number][] {
  const total = r.pick([8, 9, 10, 12]);
  const good = r
    .shuffle(Array.from({ length: total - 2 }, (_, i) => i + 2).filter((x) => x < total))
    .slice(0, 3);
  return good.map((g) => [g, total - g]);
}

function totalProbability(r: Rng): Draft {
  const u = urns(r);
  const n = u[0]![0] + u[0]![1];
  const s = u.reduce((a, x) => a + x[0], 0);
  const list = (red: string, blue: string) =>
    u.map((x) => `$${x[0]}$ ${red}, $${x[1]}$ ${blue}`).join('; ');
  return mcf(
    T(
      `Uchta qutida sharlar bor: ${list('ta qizil', "ta ko'k")}. Tavakkaliga bitta quti, undan bitta shar olinadi. Shar qizil chiqish ehtimolini toping.`,
      `В трёх коробках лежат шары: ${list('красных', 'синих')}. Наугад выбирают коробку и из неё один шар. Найдите вероятность того, что шар красный.`,
      `Three boxes contain balls: ${list('red', 'blue')}. A box is chosen at random and one ball is drawn from it. Find the probability that the ball is red.`,
    ),
    [s, 3 * n],
    [
      [3 * n - s, 3 * n],
      [u[0]![0], n],
      [s, 3 * n + 3],
      [s - 1, 3 * n],
    ],
    [
      T(
        "To'la ehtimollik formulasi: $P(A)=\\sum P(H_i)P(A|H_i)$, bu yerda $P(H_i)=\\frac{1}{3}$.",
        'Формула полной вероятности: $P(A)=\\sum P(H_i)P(A|H_i)$, здесь $P(H_i)=\\frac{1}{3}$.',
        'Total probability: $P(A)=\\sum P(H_i)P(A|H_i)$ with $P(H_i)=\\frac{1}{3}$.',
      ),
      S(
        `$P(A)=\\frac{1}{3}\\left(${u.map((x) => `\\frac{${x[0]}}{${n}}`).join('+')}\\right)=${frac(s, 3 * n)}$`,
      ),
    ],
    H(
      T(
        'Tajriba ikki bosqichli: avval quti, keyin shar.',
        'Опыт двухэтапный: сначала коробка, потом шар.',
        'There are two stages: first the box, then the ball.',
      ),
      T(
        'Har bir quti uchun shartli ehtimolni yozing.',
        'Запишите условную вероятность для каждой коробки.',
        'Write the conditional probability for each box.',
      ),
      S('$P(A)=\\frac{1}{3}(p_1+p_2+p_3)$'),
    ),
    `Rational(1,3)*(${u.map((x) => `Rational(${x[0]},${n})`).join('+')})`,
  );
}

function bayes(r: Rng): Draft {
  const u = urns(r);
  const n = u[0]![0] + u[0]![1];
  const s = u.reduce((a, x) => a + x[0], 0);
  const i = r.int(0, 2);
  const g = u[i]![0];
  const ord = [
    T('birinchi', 'первого', 'first'),
    T('ikkinchi', 'второго', 'second'),
    T('uchinchi', 'третьего', 'third'),
  ][i]!;
  const list = (good: string, bad: string) =>
    u.map((x) => `$${x[0]}$ ${good}, $${x[1]}$ ${bad}`).join('; ');
  return mcf(
    T(
      `Uchta qutida detallar bor: ${list('ta yaroqli', 'ta yaroqsiz')}. Tavakkaliga olingan qutidan tavakkaliga olingan detal yaroqli chiqdi. U ${ord.uz} qutidan bo'lish ehtimolini toping.`,
      `В трёх ящиках лежат детали: ${list('годных', 'бракованных')}. Из наугад выбранного ящика наугад взятая деталь оказалась годной. Найдите вероятность, что она из ${ord.ru} ящика.`,
      `Three boxes contain parts: ${list('good', 'faulty')}. A part drawn at random from a randomly chosen box turned out to be good. Find the probability that it came from the ${ord.en} box.`,
    ),
    [g, s],
    [
      [g, n],
      [g, 3 * n],
      [s - g, s],
      [1, 3],
      [g + 1, s],
    ],
    [
      T(
        `Yaroqli detal chiqish to'la ehtimoli: $\\frac{1}{3}\\cdot\\frac{${s}}{${n}}$.`,
        `Полная вероятность годной детали: $\\frac{1}{3}\\cdot\\frac{${s}}{${n}}$.`,
        `Total probability of a good part: $\\frac{1}{3}\\cdot\\frac{${s}}{${n}}$.`,
      ),
      T(
        `Bayes formulasi: $P(H|A)=\\frac{P(H)P(A|H)}{P(A)}$.`,
        `Формула Байеса: $P(H|A)=\\frac{P(H)P(A|H)}{P(A)}$.`,
        `Bayes' formula: $P(H|A)=\\frac{P(H)P(A|H)}{P(A)}$.`,
      ),
      S(
        `$\\frac{\\frac{1}{3}\\cdot\\frac{${g}}{${n}}}{\\frac{1}{3}\\cdot\\frac{${s}}{${n}}}=${frac(g, s) === `\\frac{${g}}{${s}}` ? '' : `\\frac{${g}}{${s}}=`}${frac(g, s)}$`,
      ),
    ],
    H(
      T(
        "Natija ma'lum, sabab so'ralyapti: bu Bayes masalasi.",
        'Результат известен, спрашивают причину: это задача Байеса.',
        'The result is known and the cause is asked: a Bayes problem.',
      ),
      T(
        "Avval yaroqli detal chiqishining to'la ehtimolini toping.",
        'Сначала найдите полную вероятность годной детали.',
        'First find the total probability of a good part.',
      ),
      T(
        "Qutilar teng ehtimolli va detallar soni teng bo'lsa, yaroqlilar ulushini oling.",
        'При равновероятных ящиках с равным числом деталей берите долю среди годных.',
        'With equally likely boxes of equal size take the share among the good parts.',
      ),
    ),
    `(lambda v: v[${i}]/(v[0]+v[1]+v[2]))([${u.map((x) => `Rational(1,3)*Rational(${x[0]},${n})`).join(', ')}])`,
  );
}

function bernoulli(r: Rng): Draft {
  const [p, q] = r.pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4]] as const); // prettier-ignore
  const n = r.int(3, 5);
  const k = r.int(1, n - 1);
  const den = q ** n;
  const numr = C(n, k) * p ** k * (q - p) ** (n - k);
  return mcf(
    T(
      `Mergan nishonga bitta o'qda $${frac(p, q)}$ ehtimol bilan tegadi. $${n}$ ta o'qdan roppa-rosa $${k}$ tasi tegish ehtimolini toping.`,
      `Стрелок попадает в цель одним выстрелом с вероятностью $${frac(p, q)}$. Найдите вероятность ровно $${k}$ попаданий при $${n}$ выстрелах.`,
      `A marksman hits the target with probability $${frac(p, q)}$ per shot. Find the probability of exactly $${k}$ hits in $${n}$ shots.`,
    ),
    [numr, den],
    [
      [p ** k * (q - p) ** (n - k), den],
      [C(n, k) * p ** k, den],
      [den - numr, den],
      [C(n, k) * (q - p) ** k * p ** (n - k), den],
    ],
    [
      S(`$P_{${n}}(${k})=C_{${n}}^{${k}}p^{${k}}(1-p)^{${n - k}}$`),
      S(`$C_{${n}}^{${k}}=${C(n, k)},\\quad p=${frac(p, q)},\\quad 1-p=${frac(q - p, q)}$`),
      S(
        `$${C(n, k)}\\cdot\\left(${frac(p, q)}\\right)^{${k}}\\cdot\\left(${frac(q - p, q)}\\right)^{${n - k}}=${frac(numr, den)}$`,
      ),
    ],
    H(
      T(
        "O'qlar bir-biriga bog'liq emas: Bernulli sxemasi.",
        'Выстрелы независимы: схема Бернулли.',
        'The shots are independent: a Bernoulli scheme.',
      ),
      T(
        "Qaysi o'qlar tegishini necha usulda tanlash mumkinligini unutmang.",
        'Не забудьте число способов выбрать, какие выстрелы попали.',
        'Do not forget the number of ways to choose which shots hit.',
      ),
      S(`$C_{${n}}^{${k}}\\cdot p^{${k}}(1-p)^{${n - k}}$`),
    ),
    `(((1-x)*1 + x*y)**${n}).expand().coeff(y, ${k}).subs(x, Rational(${p},${q}))`,
  );
}

// ───────────── binomial ─────────────

function greatestCoefficient(r: Rng): Draft {
  const n = r.int(4, 13);
  const mid = Math.floor(n / 2);
  const ans = C(n, mid);
  return mcn(
    T(
      `$(x+y)^n$ yoyilmasidagi binomial koeffitsiyentlar yig'indisi $${2 ** n}$ ga teng. Eng katta koeffitsiyentni toping.`,
      `Сумма биномиальных коэффициентов разложения $(x+y)^n$ равна $${2 ** n}$. Найдите наибольший коэффициент.`,
      `The binomial coefficients in $(x+y)^n$ add up to $${2 ** n}$. Find the greatest coefficient.`,
    ),
    ans,
    [C(n, mid - 1), C(n + 1, mid), n, 2 ** (n - 1)],
    [
      T(
        `$x=y=1$ desak, yig'indi $2^n=${2 ** n}$, demak $n=${n}$.`,
        `При $x=y=1$ сумма равна $2^n=${2 ** n}$, значит $n=${n}$.`,
        `With $x=y=1$ the sum is $2^n=${2 ** n}$, so $n=${n}$.`,
      ),
      T(
        `Eng katta koeffitsiyent o'rtada: $C_{${n}}^{${mid}}=${ans}$.`,
        `Наибольший коэффициент в середине: $C_{${n}}^{${mid}}=${ans}$.`,
        `The greatest coefficient is in the middle: $C_{${n}}^{${mid}}=${ans}$.`,
      ),
    ],
    H(
      T(
        "Yig'indini topish uchun $x=y=1$ qo'ying.",
        'Чтобы найти сумму, подставьте $x=y=1$.',
        'To get the sum put $x=y=1$.',
      ),
      T(
        'Paskal uchburchagi qatorida eng katta son qayerda turadi?',
        'Где в строке треугольника Паскаля стоит наибольшее число?',
        "Where is the greatest number in a row of Pascal's triangle?",
      ),
      S(`$C_{${n}}^{${mid}}$`),
    ),
    `Max(*[((1+x)**${n}).expand().coeff(x, k) for k in ${pyRange(0, n)}])`,
    { pos: true },
  );
}

function freeTerm(r: Rng): Draft {
  const [a, b] = r.pick([[1, 1], [2, 1], [1, 2], [3, 1], [2, 3], [3, 2]] as const); // prettier-ignore
  const c = r.pick([1, 1, 2, -1, 3]);
  const s = a + b;
  const n = s * r.int(s > 3 ? 1 : 2, s > 3 ? 2 : s === 2 ? 4 : 3);
  const k = (a * n) / s;
  const ans = C(n, k) * c ** k;
  if (Math.abs(ans) > 20000) return freeTerm(r);
  const X = (e: number) => (e === 1 ? 'x' : `x^${e}`);
  const second = `\\frac{${Math.abs(c)}}{${X(b)}}`;
  return mcn(
    T(
      `$\\left(${X(a)}${c < 0 ? '-' : '+'}${second}\\right)^{${n}}$ yoyilmasida $x$ qatnashmagan hadni toping.`,
      `Найдите член разложения $\\left(${X(a)}${c < 0 ? '-' : '+'}${second}\\right)^{${n}}$, не содержащий $x$.`,
      `Find the term independent of $x$ in the expansion of $\\left(${X(a)}${c < 0 ? '-' : '+'}${second}\\right)^{${n}}$.`,
    ),
    ans,
    [C(n, k), -ans, C(n, k - 1) * c ** (k - 1), k * 10, ans + n],
    [
      S(
        `$T_{k+1}=C_{${n}}^{k}\\left(${X(a)}\\right)^{${n}-k}\\left(${c < 0 ? '-' : ''}${second}\\right)^{k}$`,
      ),
      T(
        `$x$ ning darajasi: $${a === 1 ? '' : `${a}`}${a === 1 ? `${n}-k` : `(${n}-k)`}-${b === 1 ? '' : b}k=0\\Rightarrow k=${k}$.`,
        `Степень $x$: $${a === 1 ? '' : `${a}`}${a === 1 ? `${n}-k` : `(${n}-k)`}-${b === 1 ? '' : b}k=0\\Rightarrow k=${k}$.`,
        `Exponent of $x$: $${a === 1 ? '' : `${a}`}${a === 1 ? `${n}-k` : `(${n}-k)`}-${b === 1 ? '' : b}k=0\\Rightarrow k=${k}$.`,
      ),
      S(
        c === 1
          ? `$C_{${n}}^{${k}}=${ans}$`
          : `$C_{${n}}^{${k}}\\cdot ${c < 0 ? `(${c})` : c}^{${k}}=${C(n, k)}\\cdot ${c ** k < 0 ? `(${c ** k})` : c ** k}=${ans}$`.replace(
              '\\cdot 1=',
              '=',
            ),
      ),
    ],
    H(
      T(
        'Umumiy had formulasini yozing.',
        'Запишите формулу общего члена.',
        'Write the general term.',
      ),
      T(
        '$x$ ning umumiy darajasini nolga tenglang.',
        'Приравняйте общую степень $x$ к нулю.',
        'Set the total exponent of $x$ equal to zero.',
      ),
      S(`$k=${k}$`),
    ),
    `((x**${a + b} ${sN(c)})**${n}).expand().coeff(x, ${b * n})`,
  );
}

function productCoefficient(r: Rng): Draft {
  const n = r.int(5, 8);
  const a = r.pick([1, 2, -1, -2]);
  const b = r.nz(-3, 3);
  const k = r.int(2, 3);
  const c1 = C(n, k) * a ** k;
  const c2 = C(n, k - 1) * a ** (k - 1);
  const ans = c1 + b * c2;
  if (ans === 0) return productCoefficient(r);
  const f1 = `(1${a < 0 ? '-' : '+'}${cv(Math.abs(a), 'x')})^{${n}}`;
  const f2 = `(1${b < 0 ? '-' : '+'}${cv(Math.abs(b), 'x')})`;
  return mcn(
    T(
      `$${f2}${f1}$ ko'phadni yoyganda $x^${k}$ oldidagi koeffitsiyentni toping.`,
      `Найдите коэффициент при $x^${k}$ в разложении $${f2}${f1}$.`,
      `Find the coefficient of $x^${k}$ in the expansion of $${f2}${f1}$.`,
    ),
    ans,
    [c1, c1 - b * c2, c2, -ans],
    [
      T(
        `$${f1}$ da $x^${k}$ koeffitsiyenti $${c1}$, ${k - 1 === 1 ? '$x$' : `$x^${k - 1}$`} koeffitsiyenti $${c2}$.`,
        `В $${f1}$ коэффициент при $x^${k}$ равен $${c1}$, при ${k - 1 === 1 ? '$x$' : `$x^${k - 1}$`} равен $${c2}$.`,
        `In $${f1}$ the coefficient of $x^${k}$ is $${c1}$ and that of ${k - 1 === 1 ? '$x$' : `$x^${k - 1}$`} is $${c2}$.`,
      ),
      T(
        `Birinchi qavsdagi $1$ va $${cv(b, 'x')}$ ga ko'paytirib yig'amiz.`,
        `Умножаем на $1$ и на $${cv(b, 'x')}$ из первой скобки и складываем.`,
        `Multiply by $1$ and by $${cv(b, 'x')}$ from the first bracket and add.`,
      ),
      S(
        `$${c1}${b < 0 ? '-' : '+'}${Math.abs(b) === 1 ? '' : `${Math.abs(b)}\\cdot `}${c2 < 0 ? `(${c2})` : c2}=${ans}$`,
      ),
    ],
    H(
      T(
        `$x^${k}$ ikki yo'l bilan hosil bo'ladi. Qanday?`,
        `$x^${k}$ получается двумя способами. Какими?`,
        `$x^${k}$ arises in two ways. Which ones?`,
      ),
      T(
        "Katta darajali qavsni to'liq yoyish shart emas, faqat ikki hadi kerak.",
        'Полностью раскрывать скобку не нужно, хватит двух членов.',
        'There is no need for the full expansion: two terms are enough.',
      ),
      S(
        `$C_{${n}}^{${k}}\\cdot a^{${k}}+b\\cdot C_{${n}}^{${k - 1}}\\cdot a^{${k - 1}},\\; a=${a},\\; b=${b}$`,
      ),
    ),
    `((1 ${sN(b)}*x)*(1 ${sN(a)}*x)**${n}).expand().coeff(x, ${k})`,
  );
}

// ───────────── derivative ─────────────

function limitFactor(r: Rng): Draft {
  const p = r.nz(-5, 5);
  const q = r.int(-7, 7);
  const s = r.int(-7, 7);
  if (q === p || s === p || q === s) return limitFactor(r);
  const [n, d] = [p - q, p - s];
  const qd = (u: number, v: number) => poly([1, 'x^2'], [-(u + v), 'x'], [u * v, '']);
  return mcf(
    T(
      `$\\lim\\limits_{x\\to ${p}}\\frac{${qd(p, q)}}{${qd(p, s)}}$ ni hisoblang.`,
      `Вычислите $\\lim\\limits_{x\\to ${p}}\\frac{${qd(p, q)}}{${qd(p, s)}}$.`,
      `Compute $\\lim\\limits_{x\\to ${p}}\\frac{${qd(p, q)}}{${qd(p, s)}}$.`,
    ),
    [n, d],
    [[d, n], [-n, d], [1, 1], [n + 1, d], [n - 1, d]], // prettier-ignore
    [
      T(
        `$x=${p}$ da surat va maxraj nolga teng: $\\frac{0}{0}$ aniqmaslik.`,
        `При $x=${p}$ числитель и знаменатель равны нулю: неопределённость $\\frac{0}{0}$.`,
        `At $x=${p}$ both parts are zero: the form $\\frac{0}{0}$.`,
      ),
      S(
        `$\\frac{(x${sN(-p)})(x${q === 0 ? '' : sN(-q)})}{(x${sN(-p)})(x${s === 0 ? '' : sN(-s)})}\\to\\frac{${n}}{${d}}${frac(n, d) === `\\frac{${n}}{${d}}` ? '' : `=${frac(n, d)}`}$`,
      ),
    ],
    H(
      T(
        `Avval $x=${p}$ ni qo'yib ko'ring.`,
        `Сначала подставьте $x=${p}$.`,
        `First substitute $x=${p}$.`,
      ),
      T(
        "Surat va maxrajni ko'paytuvchilarga ajratib qisqartiring.",
        'Разложите числитель и знаменатель и сократите.',
        'Factor both parts and cancel.',
      ),
      T(
        'Lopital qoidasi ham ishlaydi: hosilalar nisbatini oling.',
        'Подходит и правило Лопиталя: отношение производных.',
        "L'Hôpital's rule also works: the ratio of the derivatives.",
      ),
    ),
    `((x**2 - (${p + q})*x + ${p * q}).diff(x)/(x**2 - (${p + s})*x + ${p * s}).diff(x)).subs(x, ${p})`.replace(
      /\+ -/g,
      '- ',
    ),
  );
}

function differentiable(r: Rng): Draft {
  // f = x^2 + ax (x<=c), bx + d (x>c): find a+b? choose: x<=c: x²+a, x>c: bx + d -> b=2c, a = b c + d - c²
  const c = r.int(1, 5);
  const d = r.int(-9, 9);
  const b = 2 * c;
  const a = b * c + d - c * c;
  const ans = a + b;
  const pw = (l: 'uz' | 'ru' | 'en') =>
    `f(x)=\\begin{cases}x^2+a, & x\\le ${c}\\\\ bx${d === 0 ? '' : sN(d)}, & x>${c}\\end{cases}${l === 'en' ? '' : ''}`;
  return mcn(
    T(
      `$${pw('uz')}$ funksiya $x=${c}$ nuqtada differensiallanuvchi. $a+b$ ni toping.`,
      `Функция $${pw('ru')}$ дифференцируема в точке $x=${c}$. Найдите $a+b$.`,
      `The function $${pw('en')}$ is differentiable at $x=${c}$. Find $a+b$.`,
    ),
    ans,
    [a, b, a - b, ans + c],
    [
      T(
        `Hosilalar teng: $2\\cdot ${c}=b$, demak $b=${b}$.`,
        `Производные равны: $2\\cdot ${c}=b$, значит $b=${b}$.`,
        `The one-sided derivatives are equal: $2\\cdot ${c}=b$, so $b=${b}$.`,
      ),
      T(
        `Uzluksizlik: $${c}^2+a=${b}\\cdot ${c}${d === 0 ? '' : sN(d)}\\Rightarrow a=${a}$.`,
        `Непрерывность: $${c}^2+a=${b}\\cdot ${c}${d === 0 ? '' : sN(d)}\\Rightarrow a=${a}$.`,
        `Continuity: $${c}^2+a=${b}\\cdot ${c}${d === 0 ? '' : sN(d)}\\Rightarrow a=${a}$.`,
      ),
      S(`$a+b=${a}+${b}=${ans}$`),
    ],
    H(
      T(
        "Differensiallanuvchi funksiya uzluksiz ham bo'ladi: ikkita shart bor.",
        'Дифференцируемая функция непрерывна: условий два.',
        'A differentiable function is also continuous: there are two conditions.',
      ),
      T(
        `$x=${c}$ da ikki bo'lakning qiymatlari va hosilalarini tenglang.`,
        `Приравняйте в $x=${c}$ значения и производные двух частей.`,
        `Equate the values and the derivatives of the two parts at $x=${c}$.`,
      ),
      S(`$b=2\\cdot ${c},\\quad ${c * c}+a=${cv(c, 'b')}${d === 0 ? '' : sN(d)}$`),
    ),
    `(lambda s: s[x] + s[y])(solve([Eq(2*${c}, y), Eq(${c * c} + x, ${c}*y ${sN(d)})], [x, y]))`,
  );
}

const curvePts = (f: (x: number) => number, a: number, b: number, n = 24): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = a + ((b - a) * i) / n;
    return [Number(x.toFixed(3)), Number(f(x).toFixed(3))];
  });

function inscribedRectangle(r: Rng): Draft {
  const k = r.int(1, 4);
  const a = r.pick([1, 2, 3]);
  const c = 3 * a * k * k;
  const ans = 4 * a * k ** 3;
  // drawing in the k = 1 scale: y = 3 - x²
  const figure: Figure = {
    alt: T(
      "Ox o'qi ustidagi parabola va unga ichki chizilgan, bir tomoni Ox o'qida yotgan to'g'ri to'rtburchak",
      'Парабола над осью Ox и вписанный в неё прямоугольник со стороной на оси Ox',
      'A parabola above the x-axis with an inscribed rectangle whose side lies on the axis',
    ),
    items: [
      { t: 'axes', x: [-2.4, 2.4], y: [-0.5, 3.7] },
      { t: 'curve', p: curvePts((x) => 3 - x * x, -1.85, 1.85) },
      { t: 'poly', p: [[-1, 0], [1, 0], [1, 2], [-1, 2]], shade: true }, // prettier-ignore
    ],
  };
  return {
    ...mcn(
      T(
        `$y=${poly([c, ''], [-a, 'x^2'])}$ parabola va $Ox$ o'qi orasiga bir tomoni $Ox$ o'qida yotgan to'g'ri to'rtburchak ichki chizilgan. Uning eng katta yuzini toping.`,
        `Между параболой $y=${poly([c, ''], [-a, 'x^2'])}$ и осью $Ox$ вписан прямоугольник со стороной на оси $Ox$. Найдите его наибольшую площадь.`,
        `A rectangle with a side on the $x$-axis is inscribed between the parabola $y=${poly([c, ''], [-a, 'x^2'])}$ and the axis. Find its greatest area.`,
      ),
      ans,
      [ans / 2, 2 * a * k * k, ans + 2 * k, 2 * ans],
      [
        T(
          `O'ng uch $(x;y)$ bo'lsa, yuz $S(x)=2x(${poly([c, ''], [-a, 'x^2'])})=${poly([2 * c, 'x'], [-2 * a, 'x^3'])}$.`,
          `Если правая вершина $(x;y)$, то $S(x)=2x(${poly([c, ''], [-a, 'x^2'])})=${poly([2 * c, 'x'], [-2 * a, 'x^3'])}$.`,
          `With the right vertex $(x,y)$ the area is $S(x)=2x(${poly([c, ''], [-a, 'x^2'])})=${poly([2 * c, 'x'], [-2 * a, 'x^3'])}$.`,
        ),
        S(`$S'(x)=${poly([2 * c, ''], [-6 * a, 'x^2'])}=0\\Rightarrow x=${k}$`),
        S(`$S(${k})=2\\cdot ${k}\\cdot ${2 * a * k * k}=${ans}$`),
      ],
      H(
        T(
          "Parabola $Oy$ o'qiga nisbatan simmetrik.",
          'Парабола симметрична относительно оси $Oy$.',
          'The parabola is symmetric about the $y$-axis.',
        ),
        T(
          "Yuzni bitta o'zgaruvchi $x$ orqali yozing va hosilasini oling.",
          'Запишите площадь через $x$ и возьмите производную.',
          'Write the area through $x$ and differentiate.',
        ),
        S(`$S(x)=${poly([2 * c, 'x'], [-2 * a, 'x^3'])}$`),
      ),
      `Max(*[(2*x*(${c} - ${a}*x**2)).subs(x, v) for v in solve((2*x*(${c} - ${a}*x**2)).diff(x), x)])`,
      { pos: true },
    ),
    figure,
  };
}

// ───────────── integral ─────────────

function definite(r: Rng): Draft {
  const a = r.pick([3, 6]);
  const b = 2 * r.nz(-3, 3);
  const c = r.int(-5, 5);
  const lo = r.int(-1, 1);
  const hi = lo + r.int(1, 3);
  const F = (x: number) => (a / 3) * x ** 3 + (b / 2) * x * x + c * x;
  const ans = F(hi) - F(lo);
  const f = poly([a, 'x^2'], [b, 'x'], [c, '']);
  const g = poly([a / 3, 'x^3'], [b / 2, 'x^2'], [c, 'x']);
  return mcn(
    T(
      `$\\int\\limits_{${lo}}^{${hi}}(${f})\\,dx$ ni hisoblang.`,
      `Вычислите $\\int\\limits_{${lo}}^{${hi}}(${f})\\,dx$.`,
      `Compute $\\int\\limits_{${lo}}^{${hi}}(${f})\\,dx$.`,
    ),
    ans,
    [F(hi), F(hi) + F(lo), -ans, ans + 2],
    [
      S(`$F(x)=${g}$`),
      S(`$F(${hi})-F(${lo})=${F(hi)}-${F(lo) < 0 ? `(${F(lo)})` : F(lo)}=${ans}$`),
    ],
    H(
      T("Boshlang'ich funksiyani toping.", 'Найдите первообразную.', 'Find an antiderivative.'),
      T(
        "Nyuton–Leybnis formulasini qo'llang.",
        'Примените формулу Ньютона–Лейбница.',
        'Apply the Newton–Leibniz formula.',
      ),
      S(`$F(x)=${g}$`),
    ),
    `(${a}*x**2 ${sN(b)}*x ${sN(c)}).integrate((x, ${lo}, ${hi}))`,
  );
}

function areaBetween(r: Rng): Draft {
  const x1 = r.int(-4, 2);
  const d = r.int(2, 6);
  const x2 = x1 + d;
  const a = r.pick([1, 1, 2, 3]);
  const m = r.nz(-3, 3);
  // parabola a x² + b x + c, line m x + n; difference a(x-x1)(x-x2)
  const n = r.int(-4, 6);
  const b = -a * (x1 + x2) + m;
  const c = a * x1 * x2 + n;
  return mcf(
    T(
      `$y=${poly([a, 'x^2'], [b, 'x'], [c, ''])}$ parabola va $y=${poly([m, 'x'], [n, ''])}$ to'g'ri chiziq bilan chegaralangan soha yuzini toping.`,
      `Найдите площадь фигуры, ограниченной параболой $y=${poly([a, 'x^2'], [b, 'x'], [c, ''])}$ и прямой $y=${poly([m, 'x'], [n, ''])}$.`,
      `Find the area bounded by the parabola $y=${poly([a, 'x^2'], [b, 'x'], [c, ''])}$ and the line $y=${poly([m, 'x'], [n, ''])}$.`,
    ),
    [a * d ** 3, 6],
    [
      [a * d ** 3, 3],
      [a * d * d, 2],
      [d ** 3 + 1, 6],
      [a * d ** 3, 12],
    ],
    [
      T(
        `Kesishish nuqtalari: $${poly([a, 'x^2'], [b - m, 'x'], [c - n, ''])}=0\\Rightarrow x_1=${x1},\\; x_2=${x2}$.`,
        `Точки пересечения: $${poly([a, 'x^2'], [b - m, 'x'], [c - n, ''])}=0\\Rightarrow x_1=${x1},\\; x_2=${x2}$.`,
        `Intersection points: $${poly([a, 'x^2'], [b - m, 'x'], [c - n, ''])}=0\\Rightarrow x_1=${x1},\\; x_2=${x2}$.`,
      ),
      T(
        `Parabola va to'g'ri chiziq orasidagi yuz: $S=\\frac{|a|(x_2-x_1)^3}{6}$.`,
        `Площадь между параболой и прямой: $S=\\frac{|a|(x_2-x_1)^3}{6}$.`,
        `Area between a parabola and a line: $S=\\frac{|a|(x_2-x_1)^3}{6}$.`,
      ),
      S(`$S=\\frac{${a === 1 ? '' : `${a}\\cdot `}${d}^3}{6}=${frac(a * d ** 3, 6)}$`),
    ],
    H(
      T(
        'Avval kesishish nuqtalarining abssissalarini toping.',
        'Сначала найдите абсциссы точек пересечения.',
        'First find where the graphs meet.',
      ),
      T(
        'Yuqoridagi funksiyadan pastdagisini ayirib integrallang.',
        'Проинтегрируйте разность верхней и нижней функций.',
        'Integrate the upper function minus the lower one.',
      ),
      S('$S=\\frac{|a|(x_2-x_1)^3}{6}$'),
    ),
    `(-(${a})*x**2 ${sN(m - b)}*x ${sN(n - c)}).integrate((x, ${x1}, ${x2}))`,
  );
}

function revolution(r: Rng): Draft {
  const a = r.pick([1, 1, 2, 3]);
  const p = r.int(1, 4);
  const num = a * a * p ** 5;
  const lx = (n: number, d: number) => {
    const f = frac(n, d);
    return f.includes('frac') ? `$${f}\\pi$` : piOpt(Number(f));
  };
  const f = poly([-a, 'x^2'], [a * p, 'x']);
  return mc(
    T(
      `$y=${f}$ parabola va $Ox$ o'qi bilan chegaralangan sohani $Ox$ o'qi atrofida aylantirishdan hosil bo'lgan jism hajmini toping.`,
      `Фигура, ограниченная параболой $y=${f}$ и осью $Ox$, вращается вокруг оси $Ox$. Найдите объём полученного тела.`,
      `The region bounded by $y=${f}$ and the $x$-axis is rotated about the $x$-axis. Find the volume of the solid.`,
    ),
    lx(num, 30),
    [...new Set([lx(num, 15), lx(a * p ** 3, 6), lx(num, 20), lx(num + 1, 30)])]
      .filter((v) => v !== lx(num, 30))
      .slice(0, 3),
    [
      S(`$${f}=0\\Rightarrow x=0,\\; x=${p}$`),
      S(
        `$V=\\pi\\int\\limits_0^{${p}}(${f})^2dx=\\pi\\int\\limits_0^{${p}}(${poly([a * a, 'x^4'], [-2 * a * a * p, 'x^3'], [a * a * p * p, 'x^2'])})dx$`,
      ),
      S(`$V=${lx(num, 30).replace(/\$/g, '')}$`),
    ],
    H(
      T(
        'Aylanish jismi hajmi formulasini eslang.',
        'Вспомните формулу объёма тела вращения.',
        'Recall the formula for a solid of revolution.',
      ),
      T(
        "Chegaralar parabolaning $Ox$ bilan kesishish nuqtalari; funksiyani kvadratga ko'tarishni unutmang.",
        'Пределы — точки пересечения с $Ox$; не забудьте возвести функцию в квадрат.',
        'The limits are the intersections with the axis; remember to square the function.',
      ),
      S(`$V=\\pi\\int\\limits_0^{${p}}y^2dx$`),
    ),
    `pi*((${-a}*x**2 + ${a * p}*x)**2).integrate((x, 0, ${p}))`,
    `${num}*pi/30`,
  );
}

export const attAnalysisSkills: SkillDef[] = [
  {
    id: 'att-combinatorics',
    title: T('Kombinatorika', 'Комбинаторика', 'Combinatorics'),
    theory: T(
      '15-savol. To\'rt savol bering: tartib muhimmi? takrorlanish mumkinmi?\n• Tartib muhim, takror yo\'q: $A_n^k=\\frac{n!}{(n-k)!}$.\n• Tartib muhim emas, takror yo\'q: $C_n^k=\\frac{n!}{k!(n-k)!}$.\n• Tartib muhim, takror bor: $n^k$.\n• Tartib muhim emas, takror bor: $C_{n+k-1}^{k}$ ("4 xil ruchkadan 7 ta" turi 2025-yilda bir necha variantda tushgan).\n"Yonma-yon" shartida blok usuli, "yonma-yon emas" shartida hammasidan ayirish usuli ishlaydi. Raqamli masalalarda eng cheklangan xonadan boshlang; nol birinchi o\'rinda turmaydi.',
      'Задание 15. Задайте вопросы: важен ли порядок? возможны ли повторения?\n• Порядок важен, без повторений: $A_n^k=\\frac{n!}{(n-k)!}$.\n• Порядок не важен, без повторений: $C_n^k=\\frac{n!}{k!(n-k)!}$.\n• Порядок важен, с повторениями: $n^k$.\n• Порядок не важен, с повторениями: $C_{n+k-1}^{k}$ (тип «7 ручек из 4 видов» встречался в 2025 году в нескольких вариантах).\nУсловие «рядом» — метод блока, «не рядом» — вычитание из всех. В задачах о цифрах начинайте с самого ограниченного разряда; ноль не стоит на первом месте.',
      'Question 15. Ask yourself: does the order matter? may things repeat?\n• Order matters, no repetition: $A_n^k=\\frac{n!}{(n-k)!}$.\n• Order does not matter, no repetition: $C_n^k=\\frac{n!}{k!(n-k)!}$.\n• Order matters, repetition allowed: $n^k$.\n• Order does not matter, repetition allowed: $C_{n+k-1}^{k}$ (the type "7 pens of 4 kinds" came up in several 2025 papers).\n"Next to each other" calls for a block, "not next to each other" for subtraction from the total. With digits start at the most restricted place; zero cannot come first.',
    ),
    templates: { easy: withRepetition, medium: notAdjacent, hard: distinctDigits },
  },
  {
    id: 'att-probability',
    title: T(
      "To'la ehtimollik, Bayes, Bernulli",
      'Полная вероятность, Байес, Бернулли',
      'Total probability, Bayes, Bernoulli',
    ),
    theory: T(
      '16-savol; spetsifikatsiyada aynan shu uch formula ko\'rsatilgan.\n• To\'la ehtimollik: $P(A)=P(H_1)P(A|H_1)+\\ldots+P(H_n)P(A|H_n)$.\n• Bayes: $P(H_i|A)=\\frac{P(H_i)P(A|H_i)}{P(A)}$. Natija ma\'lum, sabab so\'ralsa ishlatiladi.\n• Bernulli: $P_n(k)=C_n^kp^k(1-p)^{n-k}$. "Kamida bitta" uchun $1-(1-p)^n$.\nQanday ajratamiz: "... chiqish ehtimoli" — to\'la ehtimollik; "yaroqli chiqdi, u birinchi qutidan bo\'lish ehtimoli" — Bayes; "$n$ marta takrorlandi, $k$ marta ro\'y berdi" — Bernulli.',
      'Задание 16; в спецификации названы именно эти три формулы.\n• Полная вероятность: $P(A)=P(H_1)P(A|H_1)+\\ldots+P(H_n)P(A|H_n)$.\n• Байес: $P(H_i|A)=\\frac{P(H_i)P(A|H_i)}{P(A)}$. Нужна, когда результат известен, а спрашивают причину.\n• Бернулли: $P_n(k)=C_n^kp^k(1-p)^{n-k}$. Для «хотя бы один раз» берите $1-(1-p)^n$.\nКак различать: «вероятность, что деталь годная» — полная вероятность; «деталь оказалась годной, вероятность, что она из первого ящика» — Байес; «опыт повторили $n$ раз, событие произошло $k$ раз» — Бернулли.',
      'Question 16; the specification names exactly these three formulas.\n• Total probability: $P(A)=P(H_1)P(A|H_1)+\\ldots+P(H_n)P(A|H_n)$.\n• Bayes: $P(H_i|A)=\\frac{P(H_i)P(A|H_i)}{P(A)}$. Use it when the result is known and the cause is asked.\n• Bernoulli: $P_n(k)=C_n^kp^k(1-p)^{n-k}$. For "at least once" take $1-(1-p)^n$.\nHow to tell them apart: "the probability that the part is good" is total probability; "the part is good, what is the probability that it came from box one" is Bayes; "repeated $n$ times, happened $k$ times" is Bernoulli.',
    ),
    templates: { easy: totalProbability, medium: bayes, hard: bernoulli },
  },
  {
    id: 'att-binomial',
    title: T('Nyuton binomi', 'Бином Ньютона', "Newton's binomial"),
    theory: T(
      '17-savol. $(a+b)^n=\\sum_{k=0}^{n}C_n^ka^{n-k}b^k$, umumiy had $T_{k+1}=C_n^ka^{n-k}b^k$.\n• Binomial koeffitsiyentlar yig\'indisi $2^n$; ko\'phad koeffitsiyentlari yig\'indisi $x=1$ dagi qiymat.\n• Eng katta binomial koeffitsiyent o\'rtada: $n$ juft bo\'lsa $C_n^{n/2}$.\n• Ozod had: umumiy haddagi $x$ darajasini nolga tenglang.\n• $C_n^k=C_n^{n-k}$, $C_n^k+C_n^{k+1}=C_{n+1}^{k+1}$.\nTuzoq: "5-had" uchun $k=4$; "binomial koeffitsiyent" bilan "had koeffitsiyenti" $(2x-1)^n$ kabi yoyilmada farq qiladi.',
      'Задание 17. $(a+b)^n=\\sum_{k=0}^{n}C_n^ka^{n-k}b^k$, общий член $T_{k+1}=C_n^ka^{n-k}b^k$.\n• Сумма биномиальных коэффициентов $2^n$; сумма коэффициентов многочлена — его значение при $x=1$.\n• Наибольший биномиальный коэффициент в середине: при чётном $n$ это $C_n^{n/2}$.\n• Свободный член: приравняйте степень $x$ в общем члене к нулю.\n• $C_n^k=C_n^{n-k}$, $C_n^k+C_n^{k+1}=C_{n+1}^{k+1}$.\nЛовушка: для «5-го члена» $k=4$; «биномиальный коэффициент» и «коэффициент члена» в разложении вроде $(2x-1)^n$ различаются.',
      'Question 17. $(a+b)^n=\\sum_{k=0}^{n}C_n^ka^{n-k}b^k$, general term $T_{k+1}=C_n^ka^{n-k}b^k$.\n• The binomial coefficients add up to $2^n$; the coefficients of the polynomial add up to its value at $x=1$.\n• The greatest binomial coefficient is in the middle: $C_n^{n/2}$ for even $n$.\n• Constant term: set the exponent of $x$ in the general term to zero.\n• $C_n^k=C_n^{n-k}$, $C_n^k+C_n^{k+1}=C_{n+1}^{k+1}$.\nTrap: the "5th term" has $k=4$; in expansions such as $(2x-1)^n$ a binomial coefficient differs from the coefficient of the term.',
    ),
    templates: { easy: greatestCoefficient, medium: freeTerm, hard: productCoefficient },
  },
  {
    id: 'att-derivative',
    title: T(
      'Limit, hosila va tatbiqlari',
      'Предел, производная и применение',
      'Limits, derivatives and applications',
    ),
    theory: T(
      "18–19-savollar.\n• $\\frac{0}{0}$ ko'rinishdagi limitda ko'paytuvchini qisqartiring yoki Lopital qoidasini qo'llang; $\\lim\\limits_{x\\to 0}\\frac{\\sin x}{x}=1$, $\\lim\\limits_{x\\to\\infty}\\left(1+\\frac{1}{x}\\right)^x=e$.\n• Bo'lakli funksiya nuqtada differensiallanuvchi bo'lishi uchun ikki shart kerak: qiymatlar teng (uzluksizlik) va hosilalar teng.\n• O'sish: $f'(x)>0$. Ekstremum: $f'$ ishorasi almashadigan nuqta. $f'$ grafigi berilganda uning noli emas, ishorasi muhim.\n• Eng katta qiymat masalasi: miqdorni bitta o'zgaruvchi orqali yozing, hosilani nolga tenglang, chegaralarni tekshiring.\nMurakkab funksiya: $(f(g(x)))'=f'(g(x))\\cdot g'(x)$.",
      "Задания 18–19.\n• В пределе вида $\\frac{0}{0}$ сократите множитель или примените правило Лопиталя; $\\lim\\limits_{x\\to 0}\\frac{\\sin x}{x}=1$, $\\lim\\limits_{x\\to\\infty}\\left(1+\\frac{1}{x}\\right)^x=e$.\n• Кусочная функция дифференцируема в точке при двух условиях: равны значения (непрерывность) и равны производные.\n• Возрастание: $f'(x)>0$. Экстремум: точка, где $f'$ меняет знак. Если дан график $f'$, важен не нуль, а знак.\n• Задача на наибольшее значение: выразите величину через одну переменную, приравняйте производную к нулю, проверьте границы.\nСложная функция: $(f(g(x)))'=f'(g(x))\\cdot g'(x)$.",
      "Questions 18–19.\n• For a $\\frac{0}{0}$ limit cancel the factor or use L'Hôpital's rule; $\\lim\\limits_{x\\to 0}\\frac{\\sin x}{x}=1$, $\\lim\\limits_{x\\to\\infty}\\left(1+\\frac{1}{x}\\right)^x=e$.\n• A piecewise function is differentiable at a point under two conditions: equal values (continuity) and equal derivatives.\n• Increasing: $f'(x)>0$. Extremum: a point where $f'$ changes sign. Given the graph of $f'$, its sign matters, not only its zero.\n• Greatest value problems: write the quantity through one variable, set the derivative to zero, check the ends.\nComposite function: $(f(g(x)))'=f'(g(x))\\cdot g'(x)$.",
    ),
    templates: { easy: limitFactor, medium: differentiable, hard: inscribedRectangle },
  },
  {
    id: 'att-integral',
    title: T('Integral, yuza va hajm', 'Интеграл, площадь и объём', 'Integral, area and volume'),
    theory: T(
      "20–21-savollar.\n• Nyuton–Leybnis: $\\int\\limits_a^bf(x)dx=F(b)-F(a)$.\n• Simmetrik kesmada toq funksiya integrali $0$, juft funksiyaniki $2\\int\\limits_0^a$. Bu ko'p uchraydigan qisqa yo'l.\n• Ikki grafik orasidagi yuz: $\\int\\limits_a^b(f-g)dx$, bunda $f\\ge g$. Parabola va to'g'ri chiziq uchun tezkor formula: $S=\\frac{|a|(x_2-x_1)^3}{6}$.\n• $Ox$ atrofida aylanish jismi hajmi: $V=\\pi\\int\\limits_a^bf^2(x)dx$.\n• $\\left(\\int\\limits_a^xf(t)dt\\right)'=f(x)$ — 2025–2026-yil savollarida limit bilan birga keladi.\nTuzoq: $Ox$ ostidagi yuzni manfiy qoldirish.",
      "Задания 20–21.\n• Ньютон–Лейбниц: $\\int\\limits_a^bf(x)dx=F(b)-F(a)$.\n• На симметричном отрезке интеграл нечётной функции $0$, чётной — $2\\int\\limits_0^a$. Частый короткий путь.\n• Площадь между графиками: $\\int\\limits_a^b(f-g)dx$, где $f\\ge g$. Для параболы и прямой быстрая формула: $S=\\frac{|a|(x_2-x_1)^3}{6}$.\n• Объём тела вращения вокруг $Ox$: $V=\\pi\\int\\limits_a^bf^2(x)dx$.\n• $\\left(\\int\\limits_a^xf(t)dt\\right)'=f(x)$ — в заданиях 2025–2026 встречается вместе с пределом.\nЛовушка: оставить площадь под осью $Ox$ отрицательной.",
      "Questions 20–21.\n• Newton–Leibniz: $\\int\\limits_a^bf(x)dx=F(b)-F(a)$.\n• On a symmetric interval an odd function integrates to $0$ and an even one to $2\\int\\limits_0^a$: a frequent shortcut.\n• Area between graphs: $\\int\\limits_a^b(f-g)dx$ with $f\\ge g$. For a parabola and a line there is a quick formula: $S=\\frac{|a|(x_2-x_1)^3}{6}$.\n• Volume of revolution about the $x$-axis: $V=\\pi\\int\\limits_a^bf^2(x)dx$.\n• $\\left(\\int\\limits_a^xf(t)dt\\right)'=f(x)$ comes up in the 2025–2026 papers together with a limit.\nTrap: leaving an area below the axis negative.",
    ),
    templates: { easy: definite, medium: areaBetween, hard: revolution },
  },
];
