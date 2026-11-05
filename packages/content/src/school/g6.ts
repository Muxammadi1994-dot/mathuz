import type { SkillDef } from '../gen/types';
import type { Rng } from '../gen/rng';
import { fmt, frac, fracPlain, gcd, pN, sN, cv } from '../gen/text';
import { mc, num, T } from './kit';

/** Decimal for uz/ru (comma) and en (point). */
const dc = (x: number) => fmt(x).replace('.', '{,}');
const dp = (x: number) => fmt(x);
const fr = (a: number | string, b: number | string) => `\\frac{${a}}{${b}}`;
/** Mixed number w n/d as LaTeX. */
const mx = (w: number, n: number, d: number) =>
  n === 0 ? `${w}` : w === 0 ? fr(n, d) : `${w}${fr(n, d)}`;
/** Integer in brackets when negative: (-3). */
/** a/b, followed by its reduced form when different. */
const fred = (a: number, b: number) =>
  fr(a, b) === frac(a, b) ? fr(a, b) : `${fr(a, b)} = ${frac(a, b)}`;
const pn = (x: number) => (x < 0 ? `${pN(x)}` : `${x}`);
const properFrac = (r: Rng, dMin = 2, dMax = 9): [number, number] => {
  for (;;) {
    const d = r.int(dMin, dMax);
    const n = r.int(1, d - 1);
    if (gcd(n, d) === 1) return [n, d];
  }
};

const mixedNumbers: SkillDef = {
  id: 'g6-mixed-numbers',
  title: T('Aralash sonlar', 'Смешанные числа', 'Mixed numbers'),
  theory: T(
    "Aralash son butun qism va to'g'ri kasrdan iborat: $2\\frac{3}{5}=2+\\frac{3}{5}$. Uni noto'g'ri kasrga aylantirish uchun butun qismni maxrajga ko'paytirib, suratni qo'shamiz, maxraj o'zgarmaydi: $2\\frac{3}{5}=\\frac{2\\cdot5+3}{5}=\\frac{13}{5}$. Teskarisi — suratni maxrajga qoldiqli bo'lamiz: $\\frac{17}{4}=4\\frac{1}{4}$, chunki $17=4\\cdot4+1$. Qo'shish va ayirishda butun qismlar va kasr qismlar alohida hisoblanadi: $3\\frac{1}{2}+1\\frac{1}{3}=4\\frac{5}{6}$. Ayirishda kasr qism yetmasa, butundan bitta «qarz» olinadi: $5\\frac{1}{4}-2\\frac{3}{4}=4\\frac{5}{4}-2\\frac{3}{4}=2\\frac{2}{4}=2\\frac{1}{2}$. Ko'paytirish va bo'lishdan oldin aralash sonlarni albatta noto'g'ri kasrga aylantiring. Tipik xato: $2\\frac{1}{3}\\cdot3=6\\frac{1}{3}$ deb faqat butun qismni ko'paytirish (to'g'risi $7$) yoki $2\\frac{3}{5}$ ni $\\frac{23}{5}$ deb yozish.",
    'Смешанное число состоит из целой части и правильной дроби: $2\\frac{3}{5}=2+\\frac{3}{5}$. Чтобы перевести его в неправильную дробь, умножаем целую часть на знаменатель и прибавляем числитель, знаменатель не меняется: $2\\frac{3}{5}=\\frac{2\\cdot5+3}{5}=\\frac{13}{5}$. Обратно — делим числитель на знаменатель с остатком: $\\frac{17}{4}=4\\frac{1}{4}$, так как $17=4\\cdot4+1$. При сложении и вычитании целые и дробные части считают отдельно: $3\\frac{1}{2}+1\\frac{1}{3}=4\\frac{5}{6}$. Если при вычитании дробной части не хватает, «занимаем» единицу из целой: $5\\frac{1}{4}-2\\frac{3}{4}=4\\frac{5}{4}-2\\frac{3}{4}=2\\frac{2}{4}=2\\frac{1}{2}$. Перед умножением и делением обязательно переводите смешанные числа в неправильные дроби. Типичная ошибка: $2\\frac{1}{3}\\cdot3=6\\frac{1}{3}$ — умножена только целая часть (верно $7$), или запись $2\\frac{3}{5}$ как $\\frac{23}{5}$.',
    'A mixed number is a whole part plus a proper fraction: $2\\frac{3}{5}=2+\\frac{3}{5}$. To convert it to an improper fraction, multiply the whole part by the denominator and add the numerator; the denominator stays: $2\\frac{3}{5}=\\frac{2\\cdot5+3}{5}=\\frac{13}{5}$. The other way, divide the numerator by the denominator with remainder: $\\frac{17}{4}=4\\frac{1}{4}$ since $17=4\\cdot4+1$. When adding or subtracting, handle whole parts and fraction parts separately: $3\\frac{1}{2}+1\\frac{1}{3}=4\\frac{5}{6}$. If the fraction part is too small when subtracting, borrow one whole: $5\\frac{1}{4}-2\\frac{3}{4}=4\\frac{5}{4}-2\\frac{3}{4}=2\\frac{2}{4}=2\\frac{1}{2}$. Before multiplying or dividing, always convert mixed numbers to improper fractions. Typical mistake: $2\\frac{1}{3}\\cdot3=6\\frac{1}{3}$ — multiplying only the whole part (the answer is $7$), or reading $2\\frac{3}{5}$ as $\\frac{23}{5}$.',
  ),
  templates: {
    easy: (r) => {
      const w = r.int(1, 9);
      const [n, d] = properFrac(r, 2, 12);
      const N = w * d + n;
      if (r.int(0, 1) === 0) {
        return num(
          T(
            `$${mx(w, n, d)}$ ni noto'g'ri kasrga aylantiring.`,
            `Запишите $${mx(w, n, d)}$ в виде неправильной дроби.`,
            `Write $${mx(w, n, d)}$ as an improper fraction.`,
          ),
          N / d,
          [
            T(
              `$${w}\\cdot ${d} + ${n} = ${N}$ — yangi surat`,
              `$${w}\\cdot ${d} + ${n} = ${N}$ — новый числитель`,
              `$${w}\\cdot ${d} + ${n} = ${N}$ is the new numerator`,
            ),
            T(
              `$${mx(w, n, d)} = ${fr(N, d)}$`,
              `$${mx(w, n, d)} = ${fr(N, d)}$`,
              `$${mx(w, n, d)} = ${fr(N, d)}$`,
            ),
          ],
          [
            T("Maxraj o'zgaradimi?", 'Меняется ли знаменатель?', 'Does the denominator change?'),
            T(
              "Butun qismni maxrajga ko'paytiring.",
              'Умножьте целую часть на знаменатель.',
              'Multiply the whole part by the denominator.',
            ),
            T(
              `Natijaga suratni ($${n}$) qo'shing.`,
              `К результату прибавьте числитель ($${n}$).`,
              `Add the numerator ($${n}$) to the result.`,
            ),
          ],
          `${w} + Rational(${n}, ${d})`,
          fracPlain(N, d),
        );
      }
      return mc(
        T(
          `$${fr(N, d)}$ ni aralash son ko'rinishida yozing.`,
          `Запишите $${fr(N, d)}$ в виде смешанного числа.`,
          `Write $${fr(N, d)}$ as a mixed number.`,
        ),
        `$${mx(w, n, d)}$`,
        [mx(w + 1, n, d), mx(w, d - n, d), mx(n, w, d), mx(w - 1 || w + 2, n, d), mx(w, n, N)].map(
          (x) => `$${x}$`,
        ),
        [
          T(
            `$${N} : ${d} = ${w}$ (qoldiq $${n}$)`,
            `$${N} : ${d} = ${w}$ (остаток $${n}$)`,
            `$${N} : ${d} = ${w}$ (remainder $${n}$)`,
          ),
          T(
            `Butun qism $${w}$, kasr qism $${fr(n, d)}$: $${mx(w, n, d)}$`,
            `Целая часть $${w}$, дробная $${fr(n, d)}$: $${mx(w, n, d)}$`,
            `Whole part $${w}$, fraction part $${fr(n, d)}$: $${mx(w, n, d)}$`,
          ),
        ],
        [
          T(
            'Suratda maxraj necha marta butunicha bor?',
            'Сколько раз знаменатель целиком помещается в числителе?',
            'How many whole times does the denominator fit into the numerator?',
          ),
          T(
            `$${N}$ ni $${d}$ ga qoldiqli bo'ling.`,
            `Разделите $${N}$ на $${d}$ с остатком.`,
            `Divide $${N}$ by $${d}$ with remainder.`,
          ),
          T(
            "Bo'linma — butun qism, qoldiq — yangi surat.",
            'Частное — целая часть, остаток — новый числитель.',
            'The quotient is the whole part, the remainder the new numerator.',
          ),
        ],
        `Rational(${N}, ${d})`,
        fracPlain(N, d),
      );
    },
    medium: (r) => {
      const [n1, d1] = properFrac(r, 2, 8);
      const [n2, d2] = properFrac(r, 2, 8);
      const w1 = r.int(2, 9);
      const w2 = r.int(1, w1 - 1);
      const plus = r.int(0, 1) === 0;
      const A = w1 * d1 + n1;
      const B = w2 * d2 + n2;
      const L = (d1 * d2) / gcd(d1, d2);
      const num1 = A * (L / d1);
      const num2 = B * (L / d2);
      const res = plus ? num1 + num2 : num1 - num2;
      const sym = plus ? '+' : '-';
      const e = `${mx(w1, n1, d1)} ${sym} ${mx(w2, n2, d2)}`;
      return num(
        T(
          `Hisoblang: $${e}$ (javobni kasr ko'rinishida kiriting).`,
          `Вычислите: $${e}$ (ответ введите дробью).`,
          `Compute $${e}$ (enter the answer as a fraction).`,
        ),
        res / L,
        [
          T(
            `Noto'g'ri kasrlarga: $${fr(A, d1)} ${sym} ${fr(B, d2)}$`,
            `В неправильные дроби: $${fr(A, d1)} ${sym} ${fr(B, d2)}$`,
            `As improper fractions: $${fr(A, d1)} ${sym} ${fr(B, d2)}$`,
          ),
          T(
            `Umumiy maxraj $${L}$: $${fr(num1, L)} ${sym} ${fr(num2, L)} = ${fr(res, L)}$`,
            `Общий знаменатель $${L}$: $${fr(num1, L)} ${sym} ${fr(num2, L)} = ${fr(res, L)}$`,
            `Common denominator $${L}$: $${fr(num1, L)} ${sym} ${fr(num2, L)} = ${fr(res, L)}$`,
          ),
          T(`$= ${frac(res, L)}$`, `$= ${frac(res, L)}$`, `$= ${frac(res, L)}$`),
        ],
        [
          T(
            "Aralash sonlarni noto'g'ri kasrga aylantiring yoki butun va kasr qismlarni alohida hisoblang.",
            'Переведите смешанные числа в неправильные дроби или считайте целые и дробные части отдельно.',
            'Convert to improper fractions, or handle whole and fraction parts separately.',
          ),
          T(
            `Umumiy maxraj — $\\text{EKUK}(${d1};${d2}) = ${L}$.`,
            `Общий знаменатель — $\\text{НОК}(${d1};${d2}) = ${L}$.`,
            `The common denominator is $\\text{lcm}(${d1},${d2}) = ${L}$.`,
          ),
          T(
            `$${fr(A, d1)} = ${fr(num1, L)}$, $${fr(B, d2)} = ${fr(num2, L)}$.`,
            `$${fr(A, d1)} = ${fr(num1, L)}$, $${fr(B, d2)} = ${fr(num2, L)}$.`,
            `$${fr(A, d1)} = ${fr(num1, L)}$, $${fr(B, d2)} = ${fr(num2, L)}$.`,
          ),
        ],
        `Rational(${A}, ${d1}) ${sym} Rational(${B}, ${d2})`,
        fracPlain(res, L),
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const [n1, d1] = properFrac(r, 2, 6);
        const [n2, d2] = properFrac(r, 2, 6);
        const w1 = r.int(1, 4);
        const w2 = r.int(1, 3);
        const A = w1 * d1 + n1;
        const B = w2 * d2 + n2;
        const e = `${mx(w1, n1, d1)}\\cdot ${mx(w2, n2, d2)}`;
        return num(
          T(
            `Hisoblang: $${e}$ (javobni kasr ko'rinishida kiriting).`,
            `Вычислите: $${e}$ (ответ введите дробью).`,
            `Compute $${e}$ (enter the answer as a fraction).`,
          ),
          (A * B) / (d1 * d2),
          [
            T(
              `$${e} = ${fr(A, d1)}\\cdot ${fr(B, d2)}$`,
              `$${e} = ${fr(A, d1)}\\cdot ${fr(B, d2)}$`,
              `$${e} = ${fr(A, d1)}\\cdot ${fr(B, d2)}$`,
            ),
            T(
              `$= ${fr(`${A}\\cdot ${B}`, `${d1}\\cdot ${d2}`)} = ${frac(A * B, d1 * d2)}$`,
              `$= ${fr(`${A}\\cdot ${B}`, `${d1}\\cdot ${d2}`)} = ${frac(A * B, d1 * d2)}$`,
              `$= ${fr(`${A}\\cdot ${B}`, `${d1}\\cdot ${d2}`)} = ${frac(A * B, d1 * d2)}$`,
            ),
          ],
          [
            T(
              "Butun qismlarni alohida ko'paytirish mumkinmi? Yo'q!",
              'Можно ли умножать целые части отдельно? Нет!',
              'Can you multiply the whole parts separately? No!',
            ),
            T(
              "Ikkala sonni noto'g'ri kasrga aylantiring.",
              'Переведите оба числа в неправильные дроби.',
              'Convert both to improper fractions.',
            ),
            T(
              "Suratni suratga, maxrajni maxrajga ko'paytirib, qisqartiring.",
              'Умножьте числитель на числитель, знаменатель на знаменатель и сократите.',
              'Multiply tops and bottoms, then simplify.',
            ),
          ],
          `(${w1} + Rational(${n1}, ${d1}))*(${w2} + Rational(${n2}, ${d2}))`,
          fracPlain(A * B, d1 * d2),
        );
      }
      const d = r.pick([4, 6, 8, 10, 12]);
      const total = r.int(6, 12) * d + r.int(1, d - 1);
      const c1 = r.int(1, 3) * d + r.int(1, d - 1);
      const c2 = r.int(1, 3) * d + r.int(1, d - 1);
      const rest = total - c1 - c2;
      const m = (x: number) =>
        mx(Math.floor(x / d), x % d, d).replace(
          /\\frac\{(\d+)\}\{(\d+)\}/,
          (_s, a: string, b: string) => {
            const g = gcd(Number(a), Number(b));
            return fr(Number(a) / g, Number(b) / g);
          },
        );
      return num(
        T(
          `Arqonning uzunligi $${m(total)}$ m. Undan $${m(c1)}$ m va $${m(c2)}$ m kesib olindi. Necha metr arqon qoldi? (kasr ko'rinishida kiriting)`,
          `Длина верёвки $${m(total)}$ м. От неё отрезали $${m(c1)}$ м и $${m(c2)}$ м. Сколько метров осталось? (введите дробью)`,
          `A rope is $${m(total)}$ m long. Pieces of $${m(c1)}$ m and $${m(c2)}$ m are cut off. How many metres are left? (enter as a fraction)`,
        ),
        rest / d,
        [
          T(
            `Kesilgan qism: $${m(c1)} + ${m(c2)} = ${fr(c1 + c2, d)}$ m`,
            `Отрезали: $${m(c1)} + ${m(c2)} = ${fr(c1 + c2, d)}$ м`,
            `Cut off: $${m(c1)} + ${m(c2)} = ${fr(c1 + c2, d)}$ m`,
          ),
          T(
            `Qoldi: $${fr(total, d)} - ${fr(c1 + c2, d)} = ${fred(rest, d)}$ m`,
            `Осталось: $${fr(total, d)} - ${fr(c1 + c2, d)} = ${fred(rest, d)}$ м`,
            `Left: $${fr(total, d)} - ${fr(c1 + c2, d)} = ${fred(rest, d)}$ m`,
          ),
        ],
        [
          T(
            `Avval kesilgan qismlarni qo'shing: $${fr(c1, d)} + ${fr(c2, d)}$.`,
            `Сначала сложите отрезанные куски: $${fr(c1, d)} + ${fr(c2, d)}$.`,
            `First add the pieces cut off: $${fr(c1, d)} + ${fr(c2, d)}$.`,
          ),
          T(
            `Hammasini maxraji $${d}$ bo'lgan kasrlarga keltiring.`,
            `Приведите всё к знаменателю $${d}$.`,
            `Rewrite everything with denominator $${d}$.`,
          ),
          T(
            `Umumiy uzunlik $${fr(total, d)}$ dan kesilganini ayiring.`,
            `Вычтите отрезанное из общей длины $${fr(total, d)}$.`,
            `Subtract the cut length from the total $${fr(total, d)}$.`,
          ),
        ],
        `Rational(${total}, ${d}) - Rational(${c1}, ${d}) - Rational(${c2}, ${d})`,
        fracPlain(rest, d),
      );
    },
  },
};

const proportionality: SkillDef = {
  id: 'g6-proportionality',
  title: T(
    "To'g'ri va teskari proporsionallik",
    'Прямая и обратная пропорциональность',
    'Direct and inverse proportion',
  ),
  theory: T(
    "Ikki kattalik to'g'ri proporsional, agar biri necha marta ortsa, ikkinchisi ham shuncha marta ortsa: $y=kx$, nisbat $\\frac{y}{x}$ o'zgarmas. Masalan, $3$ kg olma $24\\,000$ so'm bo'lsa, $5$ kg: $24\\,000:3\\cdot5=40\\,000$ so'm. Ikki kattalik teskari proporsional, agar biri necha marta ortsa, ikkinchisi shuncha marta kamaysa: $x\\cdot y$ o'zgarmas. Masalan, $6$ ishchi ishni $10$ kunda bajarsa, $4$ ishchi: $6\\cdot10:4=15$ kunda. Proporsiya $a:b=c:d$ da chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng: $ad=bc$. Masalani yechishda avval bog'lanish turini aniqlang: «ko'proq — ko'proq» bo'lsa to'g'ri, «ko'proq — kamroq» bo'lsa teskari. Tipik xato: ishchilar va kunlar kabi teskari bog'lanishni to'g'ri proporsiya bilan yechish.",
    'Две величины прямо пропорциональны, если при увеличении одной в несколько раз другая увеличивается во столько же раз: $y=kx$, отношение $\\frac{y}{x}$ постоянно. Например, если $3$ кг яблок стоят $24\\,000$ сумов, то $5$ кг: $24\\,000:3\\cdot5=40\\,000$ сумов. Величины обратно пропорциональны, если при увеличении одной в несколько раз другая во столько же раз уменьшается: $x\\cdot y$ постоянно. Например, $6$ рабочих выполняют работу за $10$ дней, тогда $4$ рабочих — за $6\\cdot10:4=15$ дней. В пропорции $a:b=c:d$ произведение крайних членов равно произведению средних: $ad=bc$. Сначала определите тип зависимости: «больше — больше» — прямая, «больше — меньше» — обратная. Типичная ошибка: решать обратную зависимость (рабочие и дни) как прямую.',
    'Two quantities are directly proportional if when one is multiplied by some factor, the other is multiplied by the same factor: $y=kx$, the ratio $\\frac{y}{x}$ is constant. For example, if $3$ kg of apples cost $24\\,000$ soum, then $5$ kg cost $24\\,000:3\\cdot5=40\\,000$ soum. They are inversely proportional if when one is multiplied by a factor, the other is divided by it: $x\\cdot y$ is constant. For example, $6$ workers finish a job in $10$ days, so $4$ workers need $6\\cdot10:4=15$ days. In a proportion $a:b=c:d$, the product of the extremes equals the product of the means: $ad=bc$. First decide the type: "more gives more" is direct, "more gives less" is inverse. Typical mistake: solving an inverse situation (workers and days) as a direct one.',
  ),
  templates: {
    easy: (r) => {
      const p = r.int(2, 30) * 500;
      const n = r.int(2, 9);
      let m = r.int(2, 15);
      if (m === n) m += 1;
      const C = n * p;
      const v = m * p;
      const item = r.pick([
        ['kg uzum', 'кг винограда', 'kg of grapes'],
        ['ta daftar', 'тетрадей', 'notebooks'],
        ['m mato', 'м ткани', 'm of fabric'],
      ] as const);
      return num(
        T(
          `$${n}$ ${item[0]} $${C}$ so'm turadi. Xuddi shunday $${m}$ ${item[0]} necha so'm turadi?`,
          `$${n}$ ${item[1]} стоят $${C}$ сумов. Сколько стоят $${m}$ таких же ${item[1]}?`,
          `$${n}$ ${item[2]} cost $${C}$ soum. How much do $${m}$ ${item[2]} cost?`,
        ),
        v,
        [
          T(
            `Birining narxi: $${C} : ${n} = ${p}$ so'm`,
            `Цена единицы: $${C} : ${n} = ${p}$ сумов`,
            `Price of one unit: $${C} : ${n} = ${p}$ soum`,
          ),
          T(
            `$${p}\\cdot ${m} = ${v}$ so'm`,
            `$${p}\\cdot ${m} = ${v}$ сумов`,
            `$${p}\\cdot ${m} = ${v}$ soum`,
          ),
        ],
        [
          T(
            "Miqdor ortsa, narx qanday o'zgaradi?",
            'Как меняется стоимость при увеличении количества?',
            'How does the cost change when the amount grows?',
          ),
          T(
            "Bu to'g'ri proporsionallik: avval bir birlik narxini toping.",
            'Это прямая пропорциональность: найдите цену единицы.',
            'This is direct proportion: find the price of one unit.',
          ),
          T(
            `Bir birlik narxini $${m}$ ga ko'paytiring.`,
            `Умножьте цену единицы на $${m}$.`,
            `Multiply the unit price by $${m}$.`,
          ),
        ],
        `Rational(${C}, ${n})*${m}`,
      );
    },
    medium: (r) => {
      const w2 = r.int(2, 12);
      const v = r.int(2, 15);
      let w1 = r.int(2, 12);
      if (w1 === w2) w1 += 1;
      const total = w2 * v;
      if (total % w1 !== 0) {
        // speed–time version keeps the numbers whole
        const s1 = r.int(4, 12) * 10;
        const t1 = r.int(2, 6);
        const D = s1 * t1;
        const t2 = r.pick([2, 3, 4, 5, 6, 8].filter((x) => x !== t1 && D % x === 0));
        const s2 = D / t2;
        return num(
          T(
            `Poyezd $${s1}$ km/soat tezlik bilan yo'lni $${t1}$ soatda bosib o'tadi. Shu yo'lni $${t2}$ soatda o'tishi uchun qanday tezlik kerak (km/soat)?`,
            `Поезд со скоростью $${s1}$ км/ч проходит путь за $${t1}$ ч. С какой скоростью нужно ехать, чтобы пройти этот путь за $${t2}$ ч (км/ч)?`,
            `A train travelling at $${s1}$ km/h covers a route in $${t1}$ hours. What speed is needed to cover it in $${t2}$ hours (km/h)?`,
          ),
          s2,
          [
            T(
              `Tezlik va vaqt teskari proporsional; yo'l: $${s1}\\cdot ${t1} = ${D}$ km`,
              `Скорость и время обратно пропорциональны; путь: $${s1}\\cdot ${t1} = ${D}$ км`,
              `Speed and time are inversely proportional; distance: $${s1}\\cdot ${t1} = ${D}$ km`,
            ),
            T(
              `$${D} : ${t2} = ${s2}$ km/soat`,
              `$${D} : ${t2} = ${s2}$ км/ч`,
              `$${D} : ${t2} = ${s2}$ km/h`,
            ),
          ],
          [
            T(
              "Vaqt kamaysa, tezlik qanday o'zgaradi?",
              'Как меняется скорость, если время уменьшается?',
              'How must the speed change if the time decreases?',
            ),
            T(
              "Bu teskari proporsionallik: tezlik·vaqt o'zgarmas.",
              'Это обратная пропорциональность: скорость·время постоянно.',
              'This is inverse proportion: speed × time is constant.',
            ),
            T(
              `Yo'lni toping va $${t2}$ ga bo'ling.`,
              `Найдите путь и разделите на $${t2}$.`,
              `Find the distance and divide by $${t2}$.`,
            ),
          ],
          `Rational(${s1}*${t1}, ${t2})`,
        );
      }
      const d1 = total / w1;
      return num(
        T(
          `$${w1}$ nafar ishchi ishni $${d1}$ kunda bajaradi. Xuddi shunday ishlaydigan $${w2}$ nafar ishchi bu ishni necha kunda bajaradi?`,
          `$${w1}$ рабочих выполняют работу за $${d1}$ дней. За сколько дней выполнят ту же работу $${w2}$ рабочих с той же производительностью?`,
          `$${w1}$ workers finish a job in $${d1}$ days. How many days would $${w2}$ equally fast workers need?`,
        ),
        v,
        [
          T(
            `Ish hajmi (ishchi-kun): $${w1}\\cdot ${d1} = ${total}$`,
            `Объём работы (человеко-дней): $${w1}\\cdot ${d1} = ${total}$`,
            `Total work (worker-days): $${w1}\\cdot ${d1} = ${total}$`,
          ),
          T(
            `$${total} : ${w2} = ${v}$ kun`,
            `$${total} : ${w2} = ${v}$ дней`,
            `$${total} : ${w2} = ${v}$ days`,
          ),
        ],
        [
          T(
            "Ishchilar ko'paysa, kunlar soni qanday o'zgaradi?",
            'Как меняется число дней, если рабочих больше?',
            'What happens to the days if there are more workers?',
          ),
          T(
            "Bu teskari proporsionallik: ishchilar·kunlar o'zgarmas.",
            'Это обратная пропорциональность: рабочие·дни постоянно.',
            'This is inverse proportion: workers × days is constant.',
          ),
          T(
            `$${w1}\\cdot ${d1}$ ni $${w2}$ ga bo'ling.`,
            `Разделите $${w1}\\cdot ${d1}$ на $${w2}$.`,
            `Divide $${w1}\\cdot ${d1}$ by $${w2}$.`,
          ),
        ],
        `Rational(${w1}*${d1}, ${w2})`,
      );
    },
    hard: (r) => {
      const k = r.int(3, 20);
      const a = r.int(2, 6);
      const t = r.int(2, 8);
      let b = r.int(2, 9);
      if (b === a) b += 1;
      let s = r.int(2, 10);
      if (s === t) s += 1;
      const P = k * a * t;
      const v = k * b * s;
      return num(
        T(
          `$${a}$ ta bir xil stanok $${t}$ soatda $${P}$ ta detal tayyorlaydi. Shunday $${b}$ ta stanok $${s}$ soatda nechta detal tayyorlaydi?`,
          `$${a}$ одинаковых станка за $${t}$ ч изготавливают $${P}$ деталей. Сколько деталей изготовят $${b}$ таких станков за $${s}$ ч?`,
          `$${a}$ identical machines make $${P}$ parts in $${t}$ hours. How many parts will $${b}$ such machines make in $${s}$ hours?`,
        ),
        v,
        [
          T(
            `Bitta stanok 1 soatda: $${P} : (${a}\\cdot ${t}) = ${k}$ ta`,
            `Один станок за 1 ч: $${P} : (${a}\\cdot ${t}) = ${k}$`,
            `One machine per hour: $${P} : (${a}\\cdot ${t}) = ${k}$`,
          ),
          T(
            `$${b}$ ta stanok $${s}$ soatda: $${k}\\cdot ${b}\\cdot ${s} = ${v}$ ta`,
            `$${b}$ станков за $${s}$ ч: $${k}\\cdot ${b}\\cdot ${s} = ${v}$`,
            `$${b}$ machines in $${s}$ hours: $${k}\\cdot ${b}\\cdot ${s} = ${v}$`,
          ),
        ],
        [
          T(
            "Detallar soni stanoklar soniga ham, vaqtga ham to'g'ri proporsional.",
            'Число деталей прямо пропорционально и числу станков, и времени.',
            'The number of parts is directly proportional to both machines and time.',
          ),
          T(
            'Bitta stanok bir soatda nechta detal yasaydi?',
            'Сколько деталей делает один станок за час?',
            'How many parts does one machine make per hour?',
          ),
          T(
            `Shu sonni $${b}$ ga va $${s}$ ga ko'paytiring.`,
            `Умножьте это число на $${b}$ и на $${s}$.`,
            `Multiply that by $${b}$ and by $${s}$.`,
          ),
        ],
        `Rational(${P}, ${a}*${t})*${b}*${s}`,
      );
    },
  },
};

const scale: SkillDef = {
  id: 'g6-scale',
  title: T('Masshtab', 'Масштаб', 'Scale drawings'),
  theory: T(
    "Masshtab — xarita yoki chizmadagi uzunlikning haqiqiy uzunlikka nisbati. $1:n$ masshtab xaritadagi $1$ sm joyda $n$ sm ga teng ekanini bildiradi. Masalan, $1:100\\,000$ da $1$ sm $=100\\,000$ sm $=1$ km. Haqiqiy masofa = xaritadagi masofa $\\cdot\\ n$; xaritadagi masofa = haqiqiy masofa $:\\ n$. Birliklarni to'g'ri o'tkazing: $1$ m $=100$ sm, $1$ km $=100\\,000$ sm. Misol: masshtab $1:250\\,000$, xaritada $3{,}2$ sm: $3{,}2\\cdot250\\,000=800\\,000$ sm $=8$ km. Masshtabni topish: xaritada $4$ sm, haqiqatda $20$ km $=2\\,000\\,000$ sm, $n=2\\,000\\,000:4=500\\,000$. Yuzalar uchun masshtab kvadratga ko'tariladi: har bir o'lcham $n$ marta kattalashadi. Tipik xato: sm ni km ga o'tkazishni unutish yoki yuzani faqat bir marta $n$ ga ko'paytirish.",
    'Масштаб — отношение длины на карте или чертеже к действительной длине. Масштаб $1:n$ означает, что $1$ см на карте соответствует $n$ см на местности. Например, при $1:100\\,000$ $1$ см $=100\\,000$ см $=1$ км. Действительное расстояние = расстояние на карте $\\cdot\\ n$; расстояние на карте = действительное $:\\ n$. Правильно переводите единицы: $1$ м $=100$ см, $1$ км $=100\\,000$ см. Пример: масштаб $1:250\\,000$, на карте $3{,}2$ см: $3{,}2\\cdot250\\,000=800\\,000$ см $=8$ км. Нахождение масштаба: на карте $4$ см, на местности $20$ км $=2\\,000\\,000$ см, $n=2\\,000\\,000:4=500\\,000$. Для площадей масштаб возводится в квадрат: каждое измерение увеличивается в $n$ раз. Типичная ошибка: забыть перевести см в км или умножить площадь на $n$ только один раз.',
    'Scale is the ratio of a length on a map or drawing to the real length. A scale of $1:n$ means $1$ cm on the map stands for $n$ cm in reality. For example, at $1:100\\,000$, $1$ cm $=100\\,000$ cm $=1$ km. Real distance = map distance $\\cdot\\ n$; map distance = real distance $:\\ n$. Convert units carefully: $1$ m $=100$ cm, $1$ km $=100\\,000$ cm. Example: scale $1:250\\,000$ and $3.2$ cm on the map give $3.2\\cdot250\\,000=800\\,000$ cm $=8$ km. Finding the scale: $4$ cm on the map, $20$ km $=2\\,000\\,000$ cm in reality, so $n=2\\,000\\,000:4=500\\,000$. For areas the scale is squared, because each dimension grows $n$ times. Typical mistake: forgetting to convert cm to km, or multiplying an area by $n$ only once.',
  ),
  templates: {
    easy: (r) => {
      const k = r.pick([1, 2, 5, 10, 20, 25, 50]);
      const n = k * 100000;
      const d = r.int(2, 15);
      const v = d * k;
      return num(
        T(
          `Xarita masshtabi $1:${n}$. Xaritada ikki shahar orasi $${d}$ sm. Haqiqiy masofani toping (km).`,
          `Масштаб карты $1:${n}$. На карте расстояние между городами $${d}$ см. Найдите действительное расстояние (км).`,
          `A map has scale $1:${n}$. Two towns are $${d}$ cm apart on the map. Find the real distance (km).`,
        ),
        v,
        [
          T(
            `$${d}\\cdot ${n} = ${d * n}$ sm`,
            `$${d}\\cdot ${n} = ${d * n}$ см`,
            `$${d}\\cdot ${n} = ${d * n}$ cm`,
          ),
          T(
            `$1$ km $= 100\\,000$ sm: $${d * n} : 100\\,000 = ${v}$ km`,
            `$1$ км $= 100\\,000$ см: $${d * n} : 100\\,000 = ${v}$ км`,
            `$1$ km $= 100\\,000$ cm: $${d * n} : 100\\,000 = ${v}$ km`,
          ),
        ],
        [
          T(
            `$1:${n}$ masshtabda xaritadagi $1$ sm haqiqatda necha sm? Masofa xaritada $${d}$ sm.`,
            `При масштабе $1:${n}$ — сколько см на местности даёт $1$ см карты? На карте $${d}$ см.`,
            `At scale $1:${n}$, what does $1$ cm on the map stand for? The map distance is $${d}$ cm.`,
          ),
          T(
            `Xaritadagi masofani $${n}$ ga ko'paytiring.`,
            `Умножьте расстояние на карте на $${n}$.`,
            `Multiply the map distance by $${n}$.`,
          ),
          T(
            "Santimetrni kilometrga o'tkazing: $100\\,000$ ga bo'ling.",
            'Переведите сантиметры в километры: разделите на $100\\,000$.',
            'Convert cm to km: divide by $100\\,000$.',
          ),
        ],
        `${d}*${n}/Integer(100000)`,
      );
    },
    medium: (r) => {
      const k = r.pick([2, 4, 5, 10, 20, 25]);
      const n = k * 100000;
      const c10 = r.int(11, 150);
      const D = (c10 * k) / 10;
      const v = c10 / 10;
      return num(
        T(
          `Ikki qishloq orasidagi masofa $${dc(D)}$ km. $1:${n}$ masshtabli xaritada bu masofa necha sm bo'ladi?`,
          `Расстояние между сёлами $${dc(D)}$ км. Сколько сантиметров оно составит на карте масштаба $1:${n}$?`,
          `Two villages are $${dp(D)}$ km apart. How many cm is that on a map with scale $1:${n}$?`,
        ),
        v,
        [
          T(
            `$${dc(D)}$ km $= ${fmt(D * 100000)}$ sm`,
            `$${dc(D)}$ км $= ${fmt(D * 100000)}$ см`,
            `$${dp(D)}$ km $= ${fmt(D * 100000)}$ cm`,
          ),
          T(
            `$${fmt(D * 100000)} : ${n} = ${dc(v)}$ sm`,
            `$${fmt(D * 100000)} : ${n} = ${dc(v)}$ см`,
            `$${fmt(D * 100000)} : ${n} = ${dp(v)}$ cm`,
          ),
        ],
        [
          T(
            "Avval masofani santimetrga o'tkazing.",
            'Сначала переведите расстояние в сантиметры.',
            'First convert the distance to centimetres.',
          ),
          T(
            'Xaritadagi masofa haqiqiydan $' + n + '$ marta kichik.',
            'Расстояние на карте в $' + n + '$ раз меньше действительного.',
            'The map distance is $' + n + '$ times smaller.',
          ),
          T(
            `Yoki: $1$ sm xaritada $${k}$ km; $${dc(D)} : ${k}$.`,
            `Или: $1$ см на карте — $${k}$ км; $${dc(D)} : ${k}$.`,
            `Or: $1$ cm on the map is $${k}$ km; $${dp(D)} : ${k}$.`,
          ),
        ],
        `Rational(${c10}*${k}, 10)*100000/Integer(${n})`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const k = r.pick([2, 4, 5, 10, 20, 25, 50]);
        const c = r.int(2, 12);
        const D = c * k;
        const v = k * 100000;
        return num(
          T(
            `Xaritada $${c}$ sm kesma haqiqatda $${D}$ km masofaga mos keladi. Xarita masshtabi $1:n$ bo'lsa, $n$ ni toping.`,
            `Отрезок $${c}$ см на карте соответствует $${D}$ км на местности. Масштаб карты $1:n$. Найдите $n$.`,
            `A $${c}$ cm segment on a map represents $${D}$ km. The scale is $1:n$. Find $n$.`,
          ),
          v,
          [
            T(
              `$${D}$ km $= ${D * 100000}$ sm`,
              `$${D}$ км $= ${D * 100000}$ см`,
              `$${D}$ km $= ${D * 100000}$ cm`,
            ),
            T(
              `$n = ${D * 100000} : ${c} = ${v}$`,
              `$n = ${D * 100000} : ${c} = ${v}$`,
              `$n = ${D * 100000} : ${c} = ${v}$`,
            ),
          ],
          [
            T(
              'Ikkala uzunlikni bir xil birlikka keltiring.',
              'Приведите обе длины к одной единице.',
              'Express both lengths in the same unit.',
            ),
            T(
              "Kilometrni santimetrga o'tkazing ($\\cdot100\\,000$).",
              'Переведите километры в сантиметры ($\\cdot100\\,000$).',
              'Convert km to cm ($\\cdot100\\,000$).',
            ),
            T(
              `Haqiqiy uzunlikni $${c}$ ga bo'ling.`,
              `Разделите действительную длину на $${c}$.`,
              `Divide the real length by $${c}$.`,
            ),
          ],
          `${D}*100000/Integer(${c})`,
        );
      }
      const n = r.pick([100, 200, 500]);
      const a = r.int(2, 12);
      const b = r.int(2, 9);
      const A = (a * n) / 100;
      const B = (b * n) / 100;
      const v = A * B;
      return num(
        T(
          `$1:${n}$ masshtabli planda to'g'ri to'rtburchak shaklidagi maydonning o'lchamlari $${a}$ sm va $${b}$ sm. Maydonning haqiqiy yuzini toping ($\\text{m}^2$).`,
          `На плане масштаба $1:${n}$ прямоугольный участок имеет размеры $${a}$ см и $${b}$ см. Найдите действительную площадь участка ($\\text{м}^2$).`,
          `On a $1:${n}$ plan a rectangular plot measures $${a}$ cm by $${b}$ cm. Find its real area ($\\text{m}^2$).`,
        ),
        v,
        [
          T(
            `Haqiqiy o'lchamlar: $${a}\\cdot ${n} = ${a * n}$ sm $= ${A}$ m, $${b}\\cdot ${n} = ${b * n}$ sm $= ${B}$ m`,
            `Действительные размеры: $${a}\\cdot ${n} = ${a * n}$ см $= ${A}$ м, $${b}\\cdot ${n} = ${b * n}$ см $= ${B}$ м`,
            `Real sizes: $${a}\\cdot ${n} = ${a * n}$ cm $= ${A}$ m, $${b}\\cdot ${n} = ${b * n}$ cm $= ${B}$ m`,
          ),
          T(
            `$S = ${A}\\cdot ${B} = ${v}\\ \\text{m}^2$`,
            `$S = ${A}\\cdot ${B} = ${v}\\ \\text{м}^2$`,
            `$S = ${A}\\cdot ${B} = ${v}\\ \\text{m}^2$`,
          ),
        ],
        [
          T(
            "Yuzani planda hisoblab, $n$ ga ko'paytirish to'g'rimi? Yo'q.",
            'Можно ли посчитать площадь на плане и умножить на $n$? Нет.',
            'Can you find the plan area and multiply by $n$? No.',
          ),
          T(
            `Avval har bir tomonning haqiqiy uzunligini metrda toping: $${a}\\cdot ${n}$ sm va $${b}\\cdot ${n}$ sm.`,
            `Сначала найдите действительную длину каждой стороны в метрах: $${a}\\cdot ${n}$ см и $${b}\\cdot ${n}$ см.`,
            `First find each real side length in metres: $${a}\\cdot ${n}$ cm and $${b}\\cdot ${n}$ cm.`,
          ),
          T(
            "Haqiqiy tomonlarni ko'paytiring.",
            'Перемножьте действительные стороны.',
            'Multiply the real sides.',
          ),
        ],
        `(${a}*${n}/Integer(100))*(${b}*${n}/Integer(100))`,
      );
    },
  },
};

const integers: SkillDef = {
  id: 'g6-integers',
  title: T(
    'Musbat va manfiy sonlar',
    'Положительные и отрицательные числа',
    'Positive and negative numbers',
  ),
  theory: T(
    "Koordinata to'g'ri chizig'ida nol nuqtasidan o'ngda musbat sonlar, chapda manfiy sonlar joylashadi: $-3$ «minus uch» deb o'qiladi. Faqat ishorasi bilan farq qiladigan sonlar qarama-qarshi sonlar deyiladi: $5$ va $-5$; $0$ ning qarama-qarshisi o'zi. Butun sonlar: $\\dots,-2,-1,0,1,2,\\dots$. Har qanday manfiy son noldan kichik, nol esa har qanday musbat sondan kichik. Ikki sondan o'ngda turgani katta, shuning uchun $-3>-7$: $-3$ nolga yaqinroq. Manfiy sonlar haroratda ($-12^\\circ$C), dengiz sathidan pastlikda ($-50$ m), qarzda qo'llanadi. Harorat $-4^\\circ$ dan $6^\\circ$ ga ko'tarilsa, $-4+6=2^\\circ$. $-a$ dan $b$ gacha (ikkalasi ham kiradi) $a+b+1$ ta butun son bor. Tipik xato: $-7>-3$ deb o'ylash, chunki $7>3$.",
    'На координатной прямой справа от нуля расположены положительные числа, слева — отрицательные: $-3$ читается «минус три». Числа, отличающиеся только знаком, называются противоположными: $5$ и $-5$; число, противоположное $0$, — сам $0$. Целые числа: $\\dots,-2,-1,0,1,2,\\dots$. Любое отрицательное число меньше нуля, а нуль меньше любого положительного. Из двух чисел больше то, что правее, поэтому $-3>-7$: $-3$ ближе к нулю. Отрицательные числа встречаются в температуре ($-12^\\circ$C), глубине ниже уровня моря ($-50$ м), долгах. Если температура поднялась с $-4^\\circ$ на $6^\\circ$, получим $-4+6=2^\\circ$. От $-a$ до $b$ (оба включительно) ровно $a+b+1$ целых чисел. Типичная ошибка: считать $-7>-3$, потому что $7>3$.',
    'On the number line positive numbers are to the right of zero and negative numbers to the left: $-3$ reads "minus three". Numbers differing only in sign are opposites: $5$ and $-5$; the opposite of $0$ is $0$. The integers are $\\dots,-2,-1,0,1,2,\\dots$. Every negative number is less than zero, and zero is less than every positive number. Of two numbers, the one further right is greater, so $-3>-7$: $-3$ is closer to zero. Negative numbers describe temperatures ($-12^\\circ$C), depth below sea level ($-50$ m) and debts. If the temperature rises from $-4^\\circ$ by $6^\\circ$, it becomes $-4+6=2^\\circ$. From $-a$ to $b$ inclusive there are $a+b+1$ integers. Typical mistake: thinking $-7>-3$ because $7>3$.',
  ),
  templates: {
    easy: (r) => {
      const vals: number[] = [];
      for (let i = 0; vals.length < 4 && i < 200; i++) {
        const v = r.int(-30, 15);
        if (!vals.includes(v)) vals.push(v);
      }
      const want = r.pick(['max', 'min'] as const);
      const sorted = [...vals].sort((a, b) => a - b);
      const best = want === 'max' ? sorted[3]! : sorted[0]!;
      const list = r.shuffle(vals).join(';\\ ');
      const negs = vals.filter((v) => v < 0);
      const poss = vals.filter((v) => v >= 0);
      const word =
        want === 'max'
          ? ['eng kattasini', 'наибольшее', 'greatest']
          : ['eng kichigini', 'наименьшее', 'least'];
      return mc(
        T(
          `$${list}$ sonlaridan ${word[0]} toping.`,
          `Найдите ${word[1]} из чисел $${list}$.`,
          `Find the ${word[2]} of the numbers $${list}$.`,
        ),
        `$${best}$`,
        vals.filter((v) => v !== best).map((v) => `$${v}$`),
        [
          T(
            `Sonlarni o'sish tartibida joylashtiramiz: $${sorted.join(' < ')}$`,
            `Расположим числа по возрастанию: $${sorted.join(' < ')}$`,
            `Order the numbers: $${sorted.join(' < ')}$`,
          ),
          T(`Javob: $${best}$`, `Ответ: $${best}$`, `Answer: $${best}$`),
        ],
        [
          T(
            `$${list}$ ni koordinata to'g'ri chizig'ida tasavvur qiling: o'ngdagi son katta.`,
            `Представьте числа $${list}$ на координатной прямой: правее — больше.`,
            `Picture $${list.replace(/;/g, ',')}$ on the number line: further right is greater.`,
          ),
          T(
            negs.length && poss.length
              ? `Manfiylar ($${negs.join(';\\ ')}$) har qanday musbat yoki noldan ($${poss.join(';\\ ')}$) kichik; ${want === 'max' ? 'eng kattasini musbatlar' : 'eng kichigini manfiylar'} orasidan qidiring.`
              : `Hammasi ${negs.length ? 'manfiy' : 'manfiy emas'} — ${negs.length ? 'moduli kichigi katta' : 'oddiy sonlar kabi solishtiring'}.`,
            negs.length && poss.length
              ? `Отрицательные ($${negs.join(';\\ ')}$) меньше любого неотрицательного ($${poss.join(';\\ ')}$); ищите ${want === 'max' ? 'наибольшее среди неотрицательных' : 'наименьшее среди отрицательных'}.`
              : `Все числа ${negs.length ? 'отрицательные — больше то, у которого модуль меньше' : 'неотрицательные — сравните как обычно'}.`,
            negs.length && poss.length
              ? `The negatives ($${negs.join(',\\ ')}$) are less than every non-negative ($${poss.join(',\\ ')}$); look for the ${want === 'max' ? 'greatest among the non-negatives' : 'least among the negatives'}.`
              : `All the numbers are ${negs.length ? 'negative — the one with the smaller absolute value is greater' : 'non-negative — compare them as usual'}.`,
          ),
          T(
            'Ikki manfiy sondan moduli kichigi katta: $-3>-7$.',
            'Из двух отрицательных больше то, у которого модуль меньше: $-3>-7$.',
            'Of two negatives, the one with smaller size is greater: $-3>-7$.',
          ),
        ],
        `${want === 'max' ? 'Max' : 'Min'}(${vals.join(', ')})`,
        String(best),
      );
    },
    medium: (r) => {
      const t = r.int(-15, 3);
      const u = r.int(3, 14);
      const d = r.int(4, 20);
      const v = t + u - d;
      return num(
        T(
          `Ertalab havo harorati $${t}^\\circ$C edi. Kunduzi u $${u}^\\circ$ ga ko'tarildi, kechqurun esa $${d}^\\circ$ ga pasaydi. Kechqurun harorat necha gradus bo'ldi?`,
          `Утром температура была $${t}^\\circ$C. Днём она поднялась на $${u}^\\circ$, а вечером опустилась на $${d}^\\circ$. Какой стала температура вечером?`,
          `In the morning the temperature was $${t}^\\circ$C. During the day it rose by $${u}^\\circ$ and in the evening it fell by $${d}^\\circ$. What was the evening temperature?`,
        ),
        v,
        [
          T(
            `Kunduzi: $${t} + ${u} = ${t + u}^\\circ$`,
            `Днём: $${t} + ${u} = ${t + u}^\\circ$`,
            `Daytime: $${t} + ${u} = ${t + u}^\\circ$`,
          ),
          T(
            `Kechqurun: $${t + u} - ${d} = ${v}^\\circ$C`,
            `Вечером: $${t + u} - ${d} = ${v}^\\circ$C`,
            `Evening: $${t + u} - ${d} = ${v}^\\circ$C`,
          ),
        ],
        [
          T(
            "Ko'tarilish — qo'shish, pasayish — ayirish.",
            'Подъём — сложение, понижение — вычитание.',
            'A rise means add, a fall means subtract.',
          ),
          T(
            "Termometr shkalasi bo'ylab harakatlaning.",
            'Двигайтесь по шкале термометра.',
            'Move along the thermometer scale.',
          ),
          T(
            `$${t} + ${u} - ${d}$ ni hisoblang.`,
            `Вычислите $${t} + ${u} - ${d}$.`,
            `Compute $${t} + ${u} - ${d}$.`,
          ),
        ],
        `${t} + ${u} - ${d}`,
      );
    },
    hard: (r) => {
      const a = r.int(3, 40);
      const b = r.int(2, 40);
      const strict = r.int(0, 1) === 0;
      const v = strict ? a + b - 1 : a + b + 1;
      return num(
        strict
          ? T(
              `$-${a}$ va $${b}$ sonlari orasida nechta butun son bor (ularning o'zi kirmaydi)?`,
              `Сколько целых чисел расположено строго между $-${a}$ и $${b}$?`,
              `How many integers lie strictly between $-${a}$ and $${b}$?`,
            )
          : T(
              `$-${a} \\le x \\le ${b}$ tengsizlikni nechta butun son qanoatlantiradi?`,
              `Сколько целых чисел удовлетворяют неравенству $-${a} \\le x \\le ${b}$?`,
              `How many integers satisfy $-${a} \\le x \\le ${b}$?`,
            ),
        v,
        [
          T(
            `Manfiylar: $${strict ? `-${a - 1}, \\dots, -1` : `-${a}, \\dots, -1`}$ — $${strict ? a - 1 : a}$ ta; nol — $1$ ta; musbatlar: $${strict ? `1, \\dots, ${b - 1}` : `1, \\dots, ${b}`}$ — $${strict ? b - 1 : b}$ ta`,
            `Отрицательные: $${strict ? `-${a - 1}, \\dots, -1` : `-${a}, \\dots, -1`}$ — $${strict ? a - 1 : a}$; нуль — $1$; положительные: $${strict ? `1, \\dots, ${b - 1}` : `1, \\dots, ${b}`}$ — $${strict ? b - 1 : b}$`,
            `Negatives: $${strict ? `-${a - 1}, \\dots, -1` : `-${a}, \\dots, -1`}$ — $${strict ? a - 1 : a}$; zero — $1$; positives: $${strict ? `1, \\dots, ${b - 1}` : `1, \\dots, ${b}`}$ — $${strict ? b - 1 : b}$`,
          ),
          T(
            `Jami: $${strict ? a - 1 : a} + 1 + ${strict ? b - 1 : b} = ${v}$`,
            `Всего: $${strict ? a - 1 : a} + 1 + ${strict ? b - 1 : b} = ${v}$`,
            `Total: $${strict ? a - 1 : a} + 1 + ${strict ? b - 1 : b} = ${v}$`,
          ),
        ],
        [
          T(
            `$-${a}$ dan $${b}$ gacha butun sonlarni uch guruhga ajrating: manfiy, nol, musbat; ${strict ? `$-${a}$ va $${b}$ ning o'zi kirmaydi` : `$-${a}$ va $${b}$ ham kiradi`}.`,
            `Разбейте целые числа от $-${a}$ до $${b}$ на три группы: отрицательные, нуль, положительные; ${strict ? `сами $-${a}$ и $${b}$ не входят` : `$-${a}$ и $${b}$ входят`}.`,
            `Split the integers from $-${a}$ to $${b}$ into negatives, zero and positives; ${strict ? `$-${a}$ and $${b}$ themselves are excluded` : `$-${a}$ and $${b}$ are included`}.`,
          ),
          T(
            `Manfiylar: $${strict ? -(a - 1) : -a}$ dan $-1$ gacha; musbatlar: $1$ dan $${strict ? b - 1 : b}$ gacha.`,
            `Отрицательные: от $${strict ? -(a - 1) : -a}$ до $-1$; положительные: от $1$ до $${strict ? b - 1 : b}$.`,
            `Negatives: from $${strict ? -(a - 1) : -a}$ to $-1$; positives: from $1$ to $${strict ? b - 1 : b}$.`,
          ),
          T(
            'Nolni sanashni unutmang.',
            'Не забудьте посчитать нуль.',
            'Do not forget to count zero.',
          ),
        ],
        strict ? `${b} - (-${a}) - 1` : `${b} - (-${a}) + 1`,
      );
    },
  },
};

const absolute: SkillDef = {
  id: 'g6-absolute',
  title: T('Sonning moduli', 'Модуль числа', 'Absolute value'),
  theory: T(
    "Sonning moduli — koordinata to'g'ri chizig'ida shu sondan nolgacha bo'lgan masofa. U $|a|$ kabi belgilanadi: $|7|=7$, $|-7|=7$, $|0|=0$. Musbat son va nolning moduli o'ziga teng, manfiy sonning moduli unga qarama-qarshi songa teng: $a<0$ bo'lsa, $|a|=-a$. Modul hech qachon manfiy bo'lmaydi, qarama-qarshi sonlarning modullari teng. $|a-b|$ — koordinatalari $a$ va $b$ bo'lgan nuqtalar orasidagi masofa: $|-3-5|=8$. $|x|=4$ tenglama ikki ildizga ega: $x=4$ va $x=-4$; $|x-2|=5$ dan $x=7$ yoki $x=-3$. Modul ichidagi ifodani avval hisoblang, keyin modulni oling. Tipik xato: $|-3+1|$ ni $3+1=4$ deb hisoblash — to'g'risi $|-2|=2$; yoki $|x|=4$ ning faqat bitta ildizini yozish.",
    'Модуль числа — расстояние от этого числа до нуля на координатной прямой. Обозначение $|a|$: $|7|=7$, $|-7|=7$, $|0|=0$. Модуль положительного числа и нуля равен самому числу, модуль отрицательного — противоположному числу: если $a<0$, то $|a|=-a$. Модуль никогда не бывает отрицательным, модули противоположных чисел равны. $|a-b|$ — расстояние между точками с координатами $a$ и $b$: $|-3-5|=8$. Уравнение $|x|=4$ имеет два корня: $x=4$ и $x=-4$; из $|x-2|=5$ получаем $x=7$ или $x=-3$. Сначала вычислите выражение под модулем, потом берите модуль. Типичная ошибка: считать $|-3+1|=3+1=4$ — верно $|-2|=2$; или записывать только один корень уравнения $|x|=4$.',
    'The absolute value of a number is its distance from zero on the number line. It is written $|a|$: $|7|=7$, $|-7|=7$, $|0|=0$. A positive number or zero is its own absolute value; for a negative number it is the opposite: if $a<0$ then $|a|=-a$. Absolute value is never negative, and opposite numbers have equal absolute values. $|a-b|$ is the distance between the points $a$ and $b$: $|-3-5|=8$. The equation $|x|=4$ has two roots, $x=4$ and $x=-4$; from $|x-2|=5$ we get $x=7$ or $x=-3$. Evaluate the expression inside the bars first, then take the absolute value. Typical mistake: computing $|-3+1|$ as $3+1=4$ — it is $|-2|=2$; or writing only one root of $|x|=4$.',
  ),
  templates: {
    easy: (r) => {
      const a = r.nz(-50, 50);
      const b = r.int(-50, -1);
      const mul = r.int(0, 2) === 0;
      const v = mul ? Math.abs(a) * Math.abs(b) : Math.abs(a) + Math.abs(b);
      const e = mul ? `|${a}|\\cdot|${b}|` : `|${a}| + |${b}|`;
      return num(
        T(`Hisoblang: $${e}$`, `Вычислите: $${e}$`, `Compute $${e}$.`),
        v,
        [
          T(
            `$|${a}| = ${Math.abs(a)}$, $|${b}| = ${Math.abs(b)}$`,
            `$|${a}| = ${Math.abs(a)}$, $|${b}| = ${Math.abs(b)}$`,
            `$|${a}| = ${Math.abs(a)}$, $|${b}| = ${Math.abs(b)}$`,
          ),
          T(
            `$${Math.abs(a)} ${mul ? '\\cdot' : '+'} ${Math.abs(b)} = ${v}$`,
            `$${Math.abs(a)} ${mul ? '\\cdot' : '+'} ${Math.abs(b)} = ${v}$`,
            `$${Math.abs(a)} ${mul ? '\\cdot' : '+'} ${Math.abs(b)} = ${v}$`,
          ),
        ],
        [
          T(
            `Modul — noldan masofa: $${a}$ va $${b}$ noldan qancha uzoqda?`,
            `Модуль — расстояние до нуля: как далеко от нуля $${a}$ и $${b}$?`,
            `Absolute value is distance from zero: how far from zero are $${a}$ and $${b}$?`,
          ),
          T(
            `$${b}$ manfiy — uning modulini olish uchun minusni tashlang${a < 0 ? `; $${a}$ uchun ham` : ''}.`,
            `$${b}$ отрицательно — чтобы взять модуль, отбросьте минус${a < 0 ? `; у $${a}$ тоже` : ''}.`,
            `$${b}$ is negative — drop the minus sign to get its absolute value${a < 0 ? `; the same for $${a}$` : ''}.`,
          ),
          T(
            `$|${a}|$ va $|${b}|$ ni topib, ${mul ? "ko'paytiring" : "qo'shing"}.`,
            `Найдите $|${a}|$ и $|${b}|$ и ${mul ? 'перемножьте' : 'сложите'} их.`,
            `Find $|${a}|$ and $|${b}|$, then ${mul ? 'multiply' : 'add'}.`,
          ),
        ],
        mul ? `Abs(${a})*Abs(${b})` : `Abs(${a}) + Abs(${b})`,
      );
    },
    medium: (r) => {
      const a = r.int(-40, -5);
      const b = r.int(-20, 20);
      const c = r.int(-20, 20);
      const inner = b - c;
      const v = Math.abs(a) - Math.abs(inner);
      const e = `|${a}| - |${b} - ${pn(c)}|`;
      return num(
        T(`Hisoblang: $${e}$`, `Вычислите: $${e}$`, `Compute $${e}$.`),
        v,
        [
          T(
            `Modul ichini hisoblaymiz: $${b} - ${pn(c)} = ${inner}$, $|${inner}| = ${Math.abs(inner)}$`,
            `Вычисляем под модулем: $${b} - ${pn(c)} = ${inner}$, $|${inner}| = ${Math.abs(inner)}$`,
            `Inside the bars: $${b} - ${pn(c)} = ${inner}$, $|${inner}| = ${Math.abs(inner)}$`,
          ),
          T(
            `$|${a}| = ${-a}$; $${-a} - ${Math.abs(inner)} = ${v}$`,
            `$|${a}| = ${-a}$; $${-a} - ${Math.abs(inner)} = ${v}$`,
            `$|${a}| = ${-a}$; $${-a} - ${Math.abs(inner)} = ${v}$`,
          ),
        ],
        [
          T(
            'Modul ichidagi ayirmani avval hisoblang.',
            'Сначала вычислите разность под модулем.',
            'First compute the difference inside the bars.',
          ),
          T(
            `$${b} - ${pn(c)}$: manfiy sonni ayirish — qo'shishga teng.`,
            `$${b} - ${pn(c)}$: вычесть отрицательное — значит прибавить.`,
            `$${b} - ${pn(c)}$: subtracting a negative means adding.`,
          ),
          T(
            'Ikkala modulni topib, ayiring.',
            'Найдите оба модуля и вычтите.',
            'Find both absolute values and subtract.',
          ),
        ],
        `Abs(${a}) - Abs(${b} -${pN(c)})`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 2) {
        const n = r.int(3, 30);
        return num(
          T(
            `$|x| < ${n}$ tengsizlikni nechta butun son qanoatlantiradi?`,
            `Сколько целых чисел удовлетворяют неравенству $|x| < ${n}$?`,
            `How many integers satisfy $|x| < ${n}$?`,
          ),
          2 * n - 1,
          [
            T(
              `$|x| < ${n}$ $\\Leftrightarrow$ $-${n} < x < ${n}$: $-${n - 1}, \\dots, ${n - 1}$`,
              `$|x| < ${n}$ $\\Leftrightarrow$ $-${n} < x < ${n}$: $-${n - 1}, \\dots, ${n - 1}$`,
              `$|x| < ${n}$ means $-${n} < x < ${n}$: $-${n - 1}, \\dots, ${n - 1}$`,
            ),
            T(
              `$${n - 1} + 1 + ${n - 1} = ${2 * n - 1}$ ta`,
              `$${n - 1} + 1 + ${n - 1} = ${2 * n - 1}$`,
              `$${n - 1} + 1 + ${n - 1} = ${2 * n - 1}$`,
            ),
          ],
          [
            T(
              `Noldan masofasi $${n}$ dan kichik sonlar qaysilar?`,
              `Какие числа находятся от нуля ближе, чем на $${n}$?`,
              `Which numbers are closer than $${n}$ to zero?`,
            ),
            T(
              `Ular $-${n}$ va $${n}$ orasida (chegaralar kirmaydi).`,
              `Они между $-${n}$ и $${n}$ (концы не входят).`,
              `They lie between $-${n}$ and $${n}$, endpoints excluded.`,
            ),
            T(
              'Manfiylar, nol va musbatlarni sanang.',
              'Посчитайте отрицательные, нуль и положительные.',
              'Count the negatives, zero and positives.',
            ),
          ],
          `2*${n} - 1`,
        );
      }
      const a = r.nz(-12, 12);
      const b = r.int(2, 15);
      const big = kind === 0;
      const v = big ? a + b : a - b;
      const e = a < 0 ? `|x + ${-a}| = ${b}` : `|x - ${a}| = ${b}`;
      return num(
        big
          ? T(
              `$${e}$ tenglamaning katta ildizini toping.`,
              `Найдите больший корень уравнения $${e}$.`,
              `Find the larger root of $${e}$.`,
            )
          : T(
              `$${e}$ tenglamaning kichik ildizini toping.`,
              `Найдите меньший корень уравнения $${e}$.`,
              `Find the smaller root of $${e}$.`,
            ),
        v,
        [
          T(
            `$x - ${pn(a)} = ${b}$ yoki $x - ${pn(a)} = -${b}$`,
            `$x - ${pn(a)} = ${b}$ или $x - ${pn(a)} = -${b}$`,
            `$x - ${pn(a)} = ${b}$ or $x - ${pn(a)} = -${b}$`,
          ),
          T(
            `$x = ${a + b}$ yoki $x = ${a - b}$; ${big ? 'kattasi' : 'kichigi'} $${v}$`,
            `$x = ${a + b}$ или $x = ${a - b}$; ${big ? 'больший' : 'меньший'} $${v}$`,
            `$x = ${a + b}$ or $x = ${a - b}$; the ${big ? 'larger' : 'smaller'} is $${v}$`,
          ),
        ],
        [
          T(
            'Modul $' + b + "$ ga teng bo'lsa, ichidagi ifoda nimaga teng bo'lishi mumkin?",
            'Если модуль равен $' + b + '$, чему может равняться выражение внутри?',
            'If the absolute value is $' + b + '$, what can the inside equal?',
          ),
          T(
            `Ichidagi ifoda $${a < 0 ? `x + ${-a}` : `x - ${a}`}$ son o'qida $${a}$ dan $${b}$ birlik uzoqda: u $${b}$ yoki $-${b}$.`,
            `Выражение $${a < 0 ? `x + ${-a}` : `x - ${a}`}$ равно $${b}$ или $-${b}$: $x$ удалён от $${a}$ на $${b}$.`,
            `The inside $${a < 0 ? `x + ${-a}` : `x - ${a}`}$ equals $${b}$ or $-${b}$: $x$ is $${b}$ away from $${a}$.`,
          ),
          T(
            `Ikkala tenglamani yechib, ${big ? 'kattasini' : 'kichigini'} tanlang: $${a}$ ga $${b}$ ni ${big ? "qo'shing" : 'ayiring'}.`,
            `Решите оба уравнения и выберите ${big ? 'больший' : 'меньший'} корень: ${big ? 'прибавьте' : 'вычтите'} $${b}$ ${big ? 'к' : 'из'} $${a}$.`,
            `Solve both equations and pick the ${big ? 'larger' : 'smaller'} root: ${big ? 'add' : 'subtract'} $${b}$ ${big ? 'to' : 'from'} $${a}$.`,
          ),
        ],
        `${big ? 'Max' : 'Min'}(${a} + ${b}, ${a} - ${b})`,
      );
    },
  },
};

const rationalOps: SkillDef = {
  id: 'g6-rational-ops',
  title: T(
    'Ratsional sonlar ustida amallar',
    'Действия с рациональными числами',
    'Operations with rational numbers',
  ),
  theory: T(
    "Bir xil ishorali sonlarni qo'shishda modullar qo'shiladi va umumiy ishora qo'yiladi: $-8+(-3)=-11$. Har xil ishorali sonlarni qo'shishda katta moduldan kichigi ayiriladi va moduli katta sonning ishorasi qo'yiladi: $-8+3=-5$, $8+(-3)=5$. Ayirish qarama-qarshi sonni qo'shishga keltiriladi: $a-b=a+(-b)$, masalan $-8-(-3)=-8+3=-5$. Ko'paytirish va bo'lishda modullar ko'paytiriladi (bo'linadi); ishoralar bir xil bo'lsa natija musbat, har xil bo'lsa manfiy: $(-6)\\cdot(-4)=24$, $(-24):3=-8$. Kasrlarda ham shu qoidalar ishlaydi: $-\\frac{3}{4}+\\frac{1}{2}=-\\frac{3}{4}+\\frac{2}{4}=-\\frac{1}{4}$. Amallar tartibi o'zgarmaydi. Tipik xato: $-8-(-3)=-11$ deb yozish (aslida $-5$) yoki $(-2)\\cdot(-3)=-6$ deb ishorani noto'g'ri qo'yish.",
    'При сложении чисел с одинаковыми знаками модули складывают и ставят общий знак: $-8+(-3)=-11$. При сложении чисел с разными знаками из большего модуля вычитают меньший и ставят знак числа с большим модулем: $-8+3=-5$, $8+(-3)=5$. Вычитание сводится к сложению с противоположным числом: $a-b=a+(-b)$, например $-8-(-3)=-8+3=-5$. При умножении и делении модули перемножают (делят); если знаки одинаковые, результат положительный, если разные — отрицательный: $(-6)\\cdot(-4)=24$, $(-24):3=-8$. Для дробей правила те же: $-\\frac{3}{4}+\\frac{1}{2}=-\\frac{3}{4}+\\frac{2}{4}=-\\frac{1}{4}$. Порядок действий не меняется. Типичная ошибка: писать $-8-(-3)=-11$ (верно $-5$) или $(-2)\\cdot(-3)=-6$ — неверный знак.',
    'To add numbers with the same sign, add their absolute values and keep the sign: $-8+(-3)=-11$. To add numbers with different signs, subtract the smaller absolute value from the larger and take the sign of the one with the larger absolute value: $-8+3=-5$, $8+(-3)=5$. Subtraction becomes adding the opposite: $a-b=a+(-b)$, e.g. $-8-(-3)=-8+3=-5$. To multiply or divide, work with absolute values; equal signs give a positive result, different signs a negative one: $(-6)\\cdot(-4)=24$, $(-24):3=-8$. Fractions follow the same rules: $-\\frac{3}{4}+\\frac{1}{2}=-\\frac{3}{4}+\\frac{2}{4}=-\\frac{1}{4}$. The order of operations is unchanged. Typical mistake: writing $-8-(-3)=-11$ (it is $-5$) or $(-2)\\cdot(-3)=-6$ with the wrong sign.',
  ),
  templates: {
    easy: (r) => {
      const a = r.nz(-60, 60);
      const b = r.int(-60, -1);
      const plus = r.int(0, 1) === 0;
      const v = plus ? a + b : a - b;
      const e = `${a} ${plus ? '+' : '-'} ${pN(b)}`;
      return num(
        T(`Hisoblang: $${e}$`, `Вычислите: $${e}$`, `Compute $${e}$.`),
        v,
        [
          plus
            ? T(
                `Manfiy sonni qo'shish: $${a} ${sN(b)} = ${a} - ${-b}$`,
                `Прибавить отрицательное: $${a} ${sN(b)} = ${a} - ${-b}$`,
                `Adding a negative: $${a} ${sN(b)} = ${a} - ${-b}$`,
              )
            : T(
                `Ayirish — qarama-qarshini qo'shish: $${a} -${pN(b)} = ${a} + ${-b}$`,
                `Вычитание — сложение с противоположным: $${a} -${pN(b)} = ${a} + ${-b}$`,
                `Subtracting is adding the opposite: $${a} -${pN(b)} = ${a} + ${-b}$`,
              ),
          T(`$= ${v}$`, `$= ${v}$`, `$= ${v}$`),
        ],
        [
          T(
            plus
              ? `$${a}$ ga manfiy son $${b}$ qo'shilmoqda.`
              : `$${a}$ dan manfiy son $${b}$ ayirilmoqda.`,
            plus
              ? `К $${a}$ прибавляется отрицательное число $${b}$.`
              : `Из $${a}$ вычитается отрицательное число $${b}$.`,
            plus
              ? `A negative number $${b}$ is being added to $${a}$.`
              : `A negative number $${b}$ is being subtracted from $${a}$.`,
          ),
          T(
            plus ? `$+(-b)$ — bu $-b$: $${a} - ${-b}$.` : `$-(-b)$ — bu $+b$: $${a} + ${-b}$.`,
            plus ? `$+(-b)$ — это $-b$: $${a} - ${-b}$.` : `$-(-b)$ — это $+b$: $${a} + ${-b}$.`,
            plus
              ? `$+(-b)$ is the same as $-b$: $${a} - ${-b}$.`
              : `$-(-b)$ is the same as $+b$: $${a} + ${-b}$.`,
          ),
          T(
            `Ishora qoidalari: modullar $${Math.abs(a)}$ va $${-b}$ — ${(plus ? a < 0 : a > 0) ? "ishoralar bir xil, modullarni qo'shing" : 'ishoralar har xil, kattasidan kichigini ayiring'}.`,
            `Правила знаков: модули $${Math.abs(a)}$ и $${-b}$ — ${(plus ? a < 0 : a > 0) ? 'знаки одинаковые, сложите модули' : 'знаки разные, из большего модуля вычтите меньший'}.`,
            `Sign rules: the absolute values are $${Math.abs(a)}$ and $${-b}$ — ${(plus ? a < 0 : a > 0) ? 'same signs, add them' : 'different signs, subtract the smaller from the larger'}.`,
          ),
        ],
        `${a} ${plus ? '+' : '-'} ${pN(b)}`,
      );
    },
    medium: (r) => {
      const a = r.nz(-9, 9);
      let b = r.nz(-9, 9);
      if (Math.abs(b) === 1) b = 2 * b; // "9·1" is not a multiplication exercise
      let d = r.nz(-9, 9);
      if (Math.abs(d) === 1) d = 3 * d; // nor ": 1" a division one
      const k = r.nz(-9, 9);
      const c = d * k;
      const v = a * b + k;
      const e = `${pn(a)}\\cdot ${pn(b)} + ${pn(c)} : ${pn(d)}`;
      return num(
        T(`Hisoblang: $${e}$`, `Вычислите: $${e}$`, `Compute $${e}$.`),
        v,
        [
          T(
            `$${pn(a)}\\cdot ${pn(b)} = ${a * b}$; $${pn(c)} : ${pn(d)} = ${k}$`,
            `$${pn(a)}\\cdot ${pn(b)} = ${a * b}$; $${pn(c)} : ${pn(d)} = ${k}$`,
            `$${pn(a)}\\cdot ${pn(b)} = ${a * b}$; $${pn(c)} : ${pn(d)} = ${k}$`,
          ),
          T(
            `$${a * b} + ${pn(k)} = ${v}$`,
            `$${a * b} + ${pn(k)} = ${v}$`,
            `$${a * b} + ${pn(k)} = ${v}$`,
          ),
        ],
        [
          T(
            "Avval ko'paytirish va bo'lish, keyin qo'shish.",
            'Сначала умножение и деление, потом сложение.',
            'Multiply and divide first, then add.',
          ),
          T(
            'Ishoralar bir xil — musbat, har xil — manfiy.',
            'Знаки одинаковые — плюс, разные — минус.',
            'Same signs give plus, different signs give minus.',
          ),
          T(
            `$${a * b}$ va $${k}$ ni qo'shing.`,
            `Сложите $${a * b}$ и $${k}$.`,
            `Add $${a * b}$ and $${k}$.`,
          ),
        ],
        `${pN(a)}*${pN(b)} + Rational(${c}, ${d})`,
      );
    },
    hard: (r) => {
      const [a, b] = properFrac(r, 2, 9);
      let [c, d] = properFrac(r, 2, 9);
      if (d === b) [c, d] = properFrac(r, 2, 9);
      const L = (b * d) / gcd(b, d);
      const kind = r.int(0, 2);
      if (kind === 2) {
        const [e, f] = properFrac(r, 2, 6);
        const val = -(a * c) / (b * d) - e / f;
        const NN = -(a * c * f) - e * b * d;
        const DD = b * d * f;
        const ex = `\\left(-${fr(a, b)}\\right)\\cdot ${fr(c, d)} - ${fr(e, f)}`;
        return num(
          T(`Hisoblang: $${ex}$`, `Вычислите: $${ex}$`, `Compute $${ex}$.`),
          val,
          [
            T(
              `Ko'paytirish: $-${fr(a, b)}\\cdot ${fr(c, d)} = ${frac(-a * c, b * d)}$`,
              `Умножение: $-${fr(a, b)}\\cdot ${fr(c, d)} = ${frac(-a * c, b * d)}$`,
              `Multiply: $-${fr(a, b)}\\cdot ${fr(c, d)} = ${frac(-a * c, b * d)}$`,
            ),
            T(
              `$${frac(-a * c, b * d)} - ${fr(e, f)} = ${frac(NN, DD)}$`,
              `$${frac(-a * c, b * d)} - ${fr(e, f)} = ${frac(NN, DD)}$`,
              `$${frac(-a * c, b * d)} - ${fr(e, f)} = ${frac(NN, DD)}$`,
            ),
          ],
          [
            T(
              `Avval ko'paytirish: $-${fr(a, b)}\\cdot ${fr(c, d)}$ — ishoralar har xil, natija manfiy.`,
              `Сначала умножение: $-${fr(a, b)}\\cdot ${fr(c, d)}$ — знаки разные, результат отрицательный.`,
              `Multiply first: $-${fr(a, b)}\\cdot ${fr(c, d)}$ — different signs give a negative.`,
            ),
            T(
              `So'ng $${fr(e, f)}$ ni ayiring: manfiy sondan musbat sonni ayirish — modullarni qo'shib, minus qo'yish.`,
              `Затем вычтите $${fr(e, f)}$: из отрицательного вычесть положительное — сложить модули и поставить минус.`,
              `Then subtract $${fr(e, f)}$: negative minus positive means adding the absolute values and keeping the minus.`,
            ),
            T(
              `Ko'paytma $${frac(-a * c, b * d)}$; umumiy maxrajga keltiring.`,
              `Произведение равно $${frac(-a * c, b * d)}$; приведите к общему знаменателю.`,
              `The product is $${frac(-a * c, b * d)}$; use a common denominator.`,
            ),
          ],
          `(-Rational(${a}, ${b}))*Rational(${c}, ${d}) - Rational(${e}, ${f})`,
          fracPlain(NN, DD),
        );
      }
      const minus = kind === 1;
      const n1 = -a * (L / b);
      const n2 = c * (L / d);
      const res = n1 + n2;
      const ex = minus
        ? `-${fr(a, b)} - \\left(-${fr(c, d)}\\right)`
        : `-${fr(a, b)} + ${fr(c, d)}`;
      return num(
        T(`Hisoblang: $${ex}$`, `Вычислите: $${ex}$`, `Compute $${ex}$.`),
        res / L,
        [
          T(
            minus
              ? `$-(-${fr(c, d)}) = +${fr(c, d)}$; umumiy maxraj $${L}$`
              : `Umumiy maxraj $${L}$`,
            minus
              ? `$-(-${fr(c, d)}) = +${fr(c, d)}$; общий знаменатель $${L}$`
              : `Общий знаменатель $${L}$`,
            minus
              ? `$-(-${fr(c, d)}) = +${fr(c, d)}$; common denominator $${L}$`
              : `Common denominator $${L}$`,
          ),
          T(
            `$${fr(n1, L)} + ${fr(n2, L)} = ${fred(res, L)}$`,
            `$${fr(n1, L)} + ${fr(n2, L)} = ${fred(res, L)}$`,
            `$${fr(n1, L)} + ${fr(n2, L)} = ${fred(res, L)}$`,
          ),
        ],
        [
          T(
            minus
              ? "Manfiy sonni ayirish — qo'shishga aylantiring."
              : "Har xil ishorali sonlar qo'shilmoqda.",
            minus
              ? 'Вычитание отрицательного замените сложением.'
              : 'Складываются числа с разными знаками.',
            minus
              ? 'Turn subtracting a negative into adding.'
              : 'You are adding numbers with different signs.',
          ),
          T(
            `Kasrlarni $${L}$ maxrajga keltiring.`,
            `Приведите дроби к знаменателю $${L}$.`,
            `Rewrite both fractions over $${L}$.`,
          ),
          T(
            "Suratlarni ishorasi bilan qo'shing va qisqartiring.",
            'Сложите числители с учётом знаков и сократите.',
            'Add the signed numerators and simplify.',
          ),
        ],
        minus
          ? `-Rational(${a}, ${b}) - (-Rational(${c}, ${d}))`
          : `-Rational(${a}, ${b}) + Rational(${c}, ${d})`,
        fracPlain(res, L),
      );
    },
  },
};

const equations: SkillDef = {
  id: 'g6-equations',
  title: T('Tenglamalar yechish', 'Решение уравнений', 'Solving equations'),
  theory: T(
    "Tenglama — noma'lum qatnashgan tenglik; uni to'g'ri tenglikka aylantiradigan son tenglamaning ildizi deyiladi. Yechishda ikki asosiy qoidadan foydalanamiz: 1) qo'shiluvchini tenglikning bir qismidan ikkinchisiga qarama-qarshi ishora bilan o'tkazish mumkin; 2) ikkala qismni noldan farqli bir xil songa ko'paytirish yoki bo'lish mumkin. Misol: $3x+7=-8$ $\\Rightarrow$ $3x=-8-7=-15$ $\\Rightarrow$ $x=-5$. Noma'lum ikki tomonda bo'lsa, ularni bir tomonga yig'amiz: $5x-4=2x+11$ $\\Rightarrow$ $5x-2x=11+4$ $\\Rightarrow$ $3x=15$, $x=5$. Qavslar avval ochiladi: $2(x-3)=10$ $\\Rightarrow$ $2x-6=10$, $x=8$. Javobni tenglamaga qo'yib tekshiring. Tipik xato: hadni o'tkazganda ishorasini o'zgartirmaslik ($3x+7=-8$ dan $3x=-1$) yoki $3x=-15$ dan $x=-45$ deb ko'paytirish.",
    'Уравнение — равенство с неизвестным; число, обращающее его в верное равенство, называется корнем уравнения. При решении используют два правила: 1) слагаемое можно перенести из одной части в другую, изменив его знак; 2) обе части можно умножить или разделить на одно и то же ненулевое число. Пример: $3x+7=-8$ $\\Rightarrow$ $3x=-8-7=-15$ $\\Rightarrow$ $x=-5$. Если неизвестное есть в обеих частях, собираем его в одной: $5x-4=2x+11$ $\\Rightarrow$ $5x-2x=11+4$ $\\Rightarrow$ $3x=15$, $x=5$. Скобки сначала раскрывают: $2(x-3)=10$ $\\Rightarrow$ $2x-6=10$, $x=8$. Проверяйте ответ подстановкой. Типичная ошибка: при переносе не менять знак ($3x+7=-8$ даёт $3x=-1$) или из $3x=-15$ получать $x=-45$, умножая вместо деления.',
    'An equation is an equality with an unknown; a number that makes it true is a root (solution). Two rules are used: 1) a term can be moved to the other side if its sign is changed; 2) both sides can be multiplied or divided by the same non-zero number. Example: $3x+7=-8$ $\\Rightarrow$ $3x=-8-7=-15$ $\\Rightarrow$ $x=-5$. If the unknown appears on both sides, collect it on one side: $5x-4=2x+11$ $\\Rightarrow$ $5x-2x=11+4$ $\\Rightarrow$ $3x=15$, $x=5$. Expand brackets first: $2(x-3)=10$ $\\Rightarrow$ $2x-6=10$, $x=8$. Always check by substituting. Typical mistake: not changing the sign when moving a term ($3x+7=-8$ giving $3x=-1$), or turning $3x=-15$ into $x=-45$ by multiplying instead of dividing.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(2, 9) * r.pick([1, -1]);
      const x = r.nz(-10, 10);
      const b = r.nz(-20, 20);
      const c = a * x + b;
      const lhs = `${cv(a, 'x')} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`;
      return num(
        T(
          `Tenglamani yeching: $${lhs} = ${c}$`,
          `Решите уравнение: $${lhs} = ${c}$`,
          `Solve $${lhs} = ${c}$.`,
        ),
        x,
        [
          T(
            `$${cv(a, 'x')} = ${c} ${b < 0 ? '+' : '-'} ${Math.abs(b)} = ${c - b}$`,
            `$${cv(a, 'x')} = ${c} ${b < 0 ? '+' : '-'} ${Math.abs(b)} = ${c - b}$`,
            `$${cv(a, 'x')} = ${c} ${b < 0 ? '+' : '-'} ${Math.abs(b)} = ${c - b}$`,
          ),
          T(
            `$x = ${c - b} : ${pn(a)} = ${x}$`,
            `$x = ${c - b} : ${pn(a)} = ${x}$`,
            `$x = ${c - b} : ${pn(a)} = ${x}$`,
          ),
        ],
        [
          T(
            "Sonli hadni o'ng tomonga o'tkazing.",
            'Перенесите число в правую часть.',
            'Move the number term to the right side.',
          ),
          T(
            "O'tkazganda ishora o'zgaradi.",
            'При переносе знак меняется.',
            'Its sign changes when it moves.',
          ),
          T(
            `Ikkala tomonni $${a}$ ga bo'ling.`,
            `Разделите обе части на $${a}$.`,
            `Divide both sides by $${a}$.`,
          ),
        ],
        `solve(${a}*x ${sN(b)} -${pN(c)}, x)[0]`,
      );
    },
    medium: (r) => {
      const x = r.nz(-9, 9);
      if (r.int(0, 1) === 0) {
        const a = r.int(2, 9);
        let c = r.int(1, 8);
        if (c === a) c += 1;
        const b = r.nz(-15, 15);
        const d = a * x + b - c * x;
        const L = `${cv(a, 'x')} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`;
        const R = `${cv(c === 1 ? '' : c, 'x')} ${d < 0 ? '-' : '+'} ${Math.abs(d)}`;
        return num(
          T(
            `Tenglamani yeching: $${L} = ${R}$`,
            `Решите уравнение: $${L} = ${R}$`,
            `Solve $${L} = ${R}$.`,
          ),
          x,
          [
            T(
              `Noma'lumlarni chapga, sonlarni o'ngga: $${cv(a, 'x')} - ${cv(c, 'x')} = ${d} - ${pn(b)}$`,
              `Неизвестные влево, числа вправо: $${cv(a, 'x')} - ${cv(c, 'x')} = ${d} - ${pn(b)}$`,
              `Unknowns left, numbers right: $${cv(a, 'x')} - ${cv(c, 'x')} = ${d} - ${pn(b)}$`,
            ),
            T(
              `$${cv(a - c, 'x')} = ${d - b}$, $x = ${x}$`,
              `$${cv(a - c, 'x')} = ${d - b}$, $x = ${x}$`,
              `$${cv(a - c, 'x')} = ${d - b}$, so $x = ${x}$`,
            ),
          ],
          [
            T(
              "$x$ qatnashgan hadlarni bir tomonga yig'ing.",
              'Соберите слагаемые с $x$ в одной части.',
              'Collect the $x$ terms on one side.',
            ),
            T(
              `$${cv(c, 'x')}$ ni chapga, $${b}$ ni o'ngga ishorasini o'zgartirib o'tkazing.`,
              `Перенесите $${cv(c, 'x')}$ влево, а $${b}$ вправо, меняя знаки.`,
              `Move $${cv(c, 'x')}$ left and $${b}$ right, changing signs.`,
            ),
            T(
              `$${cv(a - c, 'x')} = ${d - b}$ — endi bo'ling.`,
              `$${cv(a - c, 'x')} = ${d - b}$ — теперь разделите.`,
              `$${cv(a - c, 'x')} = ${d - b}$ — now divide.`,
            ),
          ],
          `solve(${a}*x ${sN(b)} - (${c}*x ${sN(d)}), x)[0]`,
        );
      }
      const a = r.int(2, 9);
      const b = r.nz(-9, 9);
      const c = a * (x + b);
      const inner = `x ${b < 0 ? '-' : '+'} ${Math.abs(b)}`;
      return num(
        T(
          `Tenglamani yeching: $${a}(${inner}) = ${c}$`,
          `Решите уравнение: $${a}(${inner}) = ${c}$`,
          `Solve $${a}(${inner}) = ${c}$.`,
        ),
        x,
        [
          T(
            `Ikkala tomonni $${a}$ ga bo'lamiz: $${inner} = ${c / a}$`,
            `Делим обе части на $${a}$: $${inner} = ${c / a}$`,
            `Divide both sides by $${a}$: $${inner} = ${c / a}$`,
          ),
          T(
            `$x = ${c / a} - ${pn(b)} = ${x}$`,
            `$x = ${c / a} - ${pn(b)} = ${x}$`,
            `$x = ${c / a} - ${pn(b)} = ${x}$`,
          ),
        ],
        [
          T(
            "Qavsni ochish yoki avval bo'lish mumkin.",
            'Можно раскрыть скобки или сначала разделить.',
            'You can expand or divide first.',
          ),
          T(
            `$${c}$ ni $${a}$ ga bo'ling.`,
            `Разделите $${c}$ на $${a}$.`,
            `Divide $${c}$ by $${a}$.`,
          ),
          T(
            `So'ng $${b}$ ni o'ng tomonga ishorasini o'zgartirib o'tkazing.`,
            `Затем перенесите $${b}$ вправо, сменив знак.`,
            `Then move $${b}$ to the right, changing its sign.`,
          ),
        ],
        `solve(${a}*(x ${sN(b)}) -${pN(c)}, x)[0]`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [a, b] = r.pick([
          [2, 3],
          [3, 4],
          [2, 5],
          [3, 5],
          [4, 5],
          [3, 6],
          [4, 6],
          [2, 7],
          [5, 6],
        ] as const);
        const L = (a * b) / gcd(a, b);
        const x = L * r.nz(-6, 6);
        const c = x / a + x / b;
        return num(
          T(
            `Tenglamani yeching: $${fr('x', a)} + ${fr('x', b)} = ${c}$`,
            `Решите уравнение: $${fr('x', a)} + ${fr('x', b)} = ${c}$`,
            `Solve $${fr('x', a)} + ${fr('x', b)} = ${c}$.`,
          ),
          x,
          [
            T(
              `Ikkala tomonni $${L}$ ga ko'paytiramiz: $${cv(L / a, 'x')} + ${cv(L / b, 'x')} = ${c * L}$`,
              `Умножаем обе части на $${L}$: $${cv(L / a, 'x')} + ${cv(L / b, 'x')} = ${c * L}$`,
              `Multiply both sides by $${L}$: $${cv(L / a, 'x')} + ${cv(L / b, 'x')} = ${c * L}$`,
            ),
            T(
              `$${cv(L / a + L / b, 'x')} = ${c * L}$, $x = ${x}$`,
              `$${cv(L / a + L / b, 'x')} = ${c * L}$, $x = ${x}$`,
              `$${cv(L / a + L / b, 'x')} = ${c * L}$, so $x = ${x}$`,
            ),
          ],
          [
            T(
              "Kasrlardan qutulish uchun nimaga ko'paytirish kerak?",
              'На что умножить, чтобы избавиться от дробей?',
              'What should you multiply by to clear the fractions?',
            ),
            T(
              `Maxrajlarning EKUKi: $${L}$.`,
              `НОК знаменателей: $${L}$.`,
              `The LCM of the denominators: $${L}$.`,
            ),
            T(
              "O'xshash hadlarni jamlab, koeffitsiyentga bo'ling.",
              'Приведите подобные и разделите на коэффициент.',
              'Combine like terms and divide by the coefficient.',
            ),
          ],
          `solve(x/Integer(${a}) + x/Integer(${b}) -${pN(c)}, x)[0]`,
        );
      }
      if (kind === 1) {
        const a = r.int(2, 9);
        const x = r.int(-12, 25);
        const b = r.int(3, 40);
        const c = a * x - b;
        return num(
          T(
            `Men bir son o'yladim, uni $${a}$ ga ko'paytirib, natijadan $${b}$ ni ayirdim va $${c}$ hosil bo'ldi. Qaysi sonni o'yladim?`,
            `Я задумал число, умножил его на $${a}$, вычел $${b}$ и получил $${c}$. Какое число я задумал?`,
            `I think of a number, multiply it by $${a}$, subtract $${b}$ and get $${c}$. What was my number?`,
          ),
          x,
          [
            T(
              `Tenglama: $${cv(a, 'x')} - ${b} = ${c}$`,
              `Уравнение: $${cv(a, 'x')} - ${b} = ${c}$`,
              `Equation: $${cv(a, 'x')} - ${b} = ${c}$`,
            ),
            T(
              `$${cv(a, 'x')} = ${c} + ${b} = ${c + b}$, $x = ${x}$`,
              `$${cv(a, 'x')} = ${c} + ${b} = ${c + b}$, $x = ${x}$`,
              `$${cv(a, 'x')} = ${c} + ${b} = ${c + b}$, so $x = ${x}$`,
            ),
          ],
          [
            T(
              "O'ylangan sonni $x$ bilan belgilang va tenglama tuzing.",
              'Обозначьте число через $x$ и составьте уравнение.',
              'Call the number $x$ and write an equation.',
            ),
            T(
              `$${cv(a, 'x')} - ${b} = ${c}$`,
              `$${cv(a, 'x')} - ${b} = ${c}$`,
              `$${cv(a, 'x')} - ${b} = ${c}$`,
            ),
            T(
              `$${b}$ ni o'ngga o'tkazib, $${a}$ ga bo'ling.`,
              `Перенесите $${b}$ вправо и разделите на $${a}$.`,
              `Move $${b}$ to the right and divide by $${a}$.`,
            ),
          ],
          `solve(${a}*x - ${b} -${pN(c)}, x)[0]`,
        );
      }
      const n = r.int(-20, 40);
      const S = 3 * n + 3;
      return num(
        T(
          `Ketma-ket kelgan uchta butun sonning yig'indisi $${S}$ ga teng. Ularning eng kichigini toping.`,
          `Сумма трёх последовательных целых чисел равна $${S}$. Найдите наименьшее из них.`,
          `The sum of three consecutive integers is $${S}$. Find the smallest of them.`,
        ),
        n,
        [
          T(
            `Sonlar: $x$, $x+1$, $x+2$; $3x + 3 = ${S}$`,
            `Числа: $x$, $x+1$, $x+2$; $3x + 3 = ${S}$`,
            `The numbers are $x$, $x+1$, $x+2$; $3x + 3 = ${S}$`,
          ),
          T(
            `$3x = ${S - 3}$, $x = ${n}$`,
            `$3x = ${S - 3}$, $x = ${n}$`,
            `$3x = ${S - 3}$, so $x = ${n}$`,
          ),
        ],
        [
          T(
            'Eng kichik sonni $x$ deb belgilang.',
            'Обозначьте наименьшее число через $x$.',
            'Let the smallest number be $x$.',
          ),
          T(
            'Keyingilari $x+1$ va $x+2$.',
            'Следующие — $x+1$ и $x+2$.',
            'The next ones are $x+1$ and $x+2$.',
          ),
          T(
            `$x + (x+1) + (x+2) = ${S}$ ni yeching.`,
            `Решите $x + (x+1) + (x+2) = ${S}$.`,
            `Solve $x + (x+1) + (x+2) = ${S}$.`,
          ),
        ],
        `solve(3*x + 3 -${pN(S)}, x)[0]`,
      );
    },
  },
};

const coordPlane: SkillDef = {
  id: 'g6-coord-plane',
  title: T('Koordinata tekisligi', 'Координатная плоскость', 'The coordinate plane'),
  theory: T(
    "Koordinata tekisligi ikkita o'zaro perpendikulyar son o'qidan iborat: gorizontal $Ox$ (abssissalar o'qi) va vertikal $Oy$ (ordinatalar o'qi); ular $O(0;0)$ — koordinata boshida kesishadi. Har bir nuqtaning o'rni ikki son bilan beriladi: $A(x;y)$, avval abssissa $x$, keyin ordinata $y$. Masalan, $A(-3;2)$ ni topish uchun boshidan $3$ birlik chapga, $2$ birlik yuqoriga boramiz. O'qlar tekislikni to'rt chorakka ajratadi: I $(+;+)$, II $(-;+)$, III $(-;-)$, IV $(+;-)$. $Ox$ o'qidagi nuqtalarda $y=0$, $Oy$ o'qidagilarda $x=0$. Ordinatalari teng nuqtalar orasidagi masofa $|x_2-x_1|$: $A(-3;2)$, $B(5;2)$ uchun $AB=8$. $Ox$ ga nisbatan simmetrik nuqta: $(x;-y)$, $Oy$ ga nisbatan: $(-x;y)$. Tipik xato: koordinatalar o'rnini almashtirish — $(2;-3)$ va $(-3;2)$ turli nuqtalar.",
    'Координатная плоскость образована двумя перпендикулярными числовыми осями: горизонтальной $Ox$ (ось абсцисс) и вертикальной $Oy$ (ось ординат), пересекающимися в начале координат $O(0;0)$. Положение точки задаётся двумя числами: $A(x;y)$, сначала абсцисса $x$, затем ордината $y$. Например, чтобы построить $A(-3;2)$, идём от начала на $3$ единицы влево и на $2$ вверх. Оси делят плоскость на четыре четверти: I $(+;+)$, II $(-;+)$, III $(-;-)$, IV $(+;-)$. У точек на оси $Ox$ $y=0$, на оси $Oy$ $x=0$. Расстояние между точками с равными ординатами равно $|x_2-x_1|$: для $A(-3;2)$, $B(5;2)$ $AB=8$. Точка, симметричная относительно $Ox$: $(x;-y)$, относительно $Oy$: $(-x;y)$. Типичная ошибка: путать порядок координат — $(2;-3)$ и $(-3;2)$ разные точки.',
    'The coordinate plane is formed by two perpendicular number lines: the horizontal $x$-axis and the vertical $y$-axis, meeting at the origin $O(0;0)$. A point is located by two numbers $A(x;y)$: first the $x$-coordinate, then the $y$-coordinate. To plot $A(-3;2)$, go $3$ units left from the origin and $2$ units up. The axes split the plane into four quadrants: I $(+;+)$, II $(-;+)$, III $(-;-)$, IV $(+;-)$. Points on the $x$-axis have $y=0$; points on the $y$-axis have $x=0$. The distance between points with equal $y$-coordinates is $|x_2-x_1|$: for $A(-3;2)$, $B(5;2)$, $AB=8$. Reflecting in the $x$-axis gives $(x;-y)$, in the $y$-axis $(-x;y)$. Typical mistake: swapping the coordinates — $(2;-3)$ and $(-3;2)$ are different points.',
  ),
  templates: {
    easy: (r) => {
      const p = r.int(-9, 9);
      const x1 = r.int(-12, 5);
      const x2 = x1 + r.int(2, 14);
      const vert = r.int(0, 1) === 0;
      const [A, B] = vert ? [`(${p};${x1})`, `(${p};${x2})`] : [`(${x1};${p})`, `(${x2};${p})`];
      const v = x2 - x1;
      return num(
        T(
          `$A${A}$ va $B${B}$ nuqtalar orasidagi masofani toping.`,
          `Найдите расстояние между точками $A${A}$ и $B${B}$.`,
          `Find the distance between $A${A}$ and $B${B}$.`,
        ),
        v,
        [
          T(
            vert
              ? `Abssissalar teng — $AB$ vertikal kesma.`
              : `Ordinatalar teng — $AB$ gorizontal kesma.`,
            vert
              ? 'Абсциссы равны — отрезок $AB$ вертикальный.'
              : 'Ординаты равны — отрезок $AB$ горизонтальный.',
            vert
              ? 'Equal $x$-coordinates — $AB$ is vertical.'
              : 'Equal $y$-coordinates — $AB$ is horizontal.',
          ),
          T(
            `$AB = |${x2} - ${pn(x1)}| = ${v}$`,
            `$AB = |${x2} - ${pn(x1)}| = ${v}$`,
            `$AB = |${x2} - ${pn(x1)}| = ${v}$`,
          ),
        ],
        [
          T(
            'Qaysi koordinatalar bir xil?',
            'Какие координаты совпадают?',
            'Which coordinates are equal?',
          ),
          T(
            "Kesma o'qlardan biriga parallel — farq qiluvchi koordinatalarni ayiring.",
            'Отрезок параллелен оси — вычтите различающиеся координаты.',
            'The segment is parallel to an axis — subtract the differing coordinates.',
          ),
          T(
            `$|${x2} - ${pn(x1)}|$ ni hisoblang.`,
            `Вычислите $|${x2} - ${pn(x1)}|$.`,
            `Compute $|${x2} - ${pn(x1)}|$.`,
          ),
        ],
        `Abs(${x2} -${pN(x1)})`,
      );
    },
    medium: (r) => {
      const x1 = r.int(-8, 2);
      const y1 = r.int(-8, 2);
      const w = r.int(2, 10);
      const h = r.int(2, 9);
      const x2 = x1 + w;
      const y2 = y1 + h;
      const per = r.int(0, 1) === 0;
      const v = per ? 2 * (w + h) : w * h;
      const pts = `A(${x1};${y1}),\\ B(${x2};${y1}),\\ C(${x2};${y2}),\\ D(${x1};${y2})`;
      return num(
        per
          ? T(
              `$${pts}$ to'g'ri to'rtburchakning perimetrini toping.`,
              `Найдите периметр прямоугольника $${pts}$.`,
              `Find the perimeter of the rectangle $${pts}$.`,
            )
          : T(
              `$${pts}$ to'g'ri to'rtburchakning yuzini toping.`,
              `Найдите площадь прямоугольника $${pts}$.`,
              `Find the area of the rectangle $${pts}$.`,
            ),
        v,
        [
          T(
            `$AB = |${x2} - ${pn(x1)}| = ${w}$, $BC = |${y2} - ${pn(y1)}| = ${h}$`,
            `$AB = |${x2} - ${pn(x1)}| = ${w}$, $BC = |${y2} - ${pn(y1)}| = ${h}$`,
            `$AB = |${x2} - ${pn(x1)}| = ${w}$, $BC = |${y2} - ${pn(y1)}| = ${h}$`,
          ),
          per
            ? T(
                `$P = 2(${w} + ${h}) = ${v}$`,
                `$P = 2(${w} + ${h}) = ${v}$`,
                `$P = 2(${w} + ${h}) = ${v}$`,
              )
            : T(
                `$S = ${w}\\cdot ${h} = ${v}$`,
                `$S = ${w}\\cdot ${h} = ${v}$`,
                `$S = ${w}\\cdot ${h} = ${v}$`,
              ),
        ],
        [
          T(
            `Tomonlar o'qlarga parallel — uzunliklar koordinatalar ayirmasi: $AB = |${x2} - ${pn(x1)}|$.`,
            `Стороны параллельны осям — длины равны разностям координат: $AB = |${x2} - ${pn(x1)}|$.`,
            `The sides are parallel to the axes — lengths are coordinate differences: $AB = |${x2} - ${pn(x1)}|$.`,
          ),
          T(
            `$AB$ — gorizontal tomon, $BC$ — vertikal: $BC = |${y2} - ${pn(y1)}|$.`,
            `$AB$ — горизонтальная сторона, $BC$ — вертикальная: $BC = |${y2} - ${pn(y1)}|$.`,
            `$AB$ is horizontal, $BC$ is vertical: $BC = |${y2} - ${pn(y1)}|$.`,
          ),
          T(
            per ? `$P = 2(a + b) = 2(${w} + ${h})$` : `$S = a\\cdot b = ${w}\\cdot ${h}$`,
            per ? `$P = 2(a + b) = 2(${w} + ${h})$` : `$S = a\\cdot b = ${w}\\cdot ${h}$`,
            per ? `$P = 2(a + b) = 2(${w} + ${h})$` : `$S = a\\cdot b = ${w}\\cdot ${h}$`,
          ),
        ],
        per
          ? `2*(Abs(${x2} -${pN(x1)}) + Abs(${y2} -${pN(y1)}))`
          : `Abs(${x2} -${pN(x1)})*Abs(${y2} -${pN(y1)})`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const x1 = r.int(-7, 3);
        const y1 = r.int(-7, 3);
        const w = r.int(2, 10) * r.pick([1, -1]);
        const h = r.int(2, 9) * r.pick([1, -1]);
        const x2 = x1 + w;
        const y3 = y1 + h;
        const v = (Math.abs(w) * Math.abs(h)) / 2;
        const pts = `A(${x1};${y1}),\\ B(${x2};${y1}),\\ C(${x1};${y3})`;
        return num(
          T(
            `$${pts}$ uchburchakning yuzini toping.`,
            `Найдите площадь треугольника $${pts}$.`,
            `Find the area of triangle $${pts}$.`,
          ),
          v,
          [
            T(
              `$AB$ gorizontal, $AC$ vertikal — $A$ da to'g'ri burchak. $AB = ${Math.abs(w)}$, $AC = ${Math.abs(h)}$`,
              `$AB$ горизонтален, $AC$ вертикален — угол $A$ прямой. $AB = ${Math.abs(w)}$, $AC = ${Math.abs(h)}$`,
              `$AB$ is horizontal and $AC$ vertical — a right angle at $A$. $AB = ${Math.abs(w)}$, $AC = ${Math.abs(h)}$`,
            ),
            T(
              `$S = \\frac{1}{2}\\cdot ${Math.abs(w)}\\cdot ${Math.abs(h)} = ${dc(v)}$`,
              `$S = \\frac{1}{2}\\cdot ${Math.abs(w)}\\cdot ${Math.abs(h)} = ${dc(v)}$`,
              `$S = \\frac{1}{2}\\cdot ${Math.abs(w)}\\cdot ${Math.abs(h)} = ${dp(v)}$`,
            ),
          ],
          [
            T(
              `Nuqtalarni chizib ko'ring: $A$ va $B$ ning ordinatasi $${y1}$, $A$ va $C$ ning abssissasi $${x1}$ — qaysi tomonlar o'qlarga parallel?`,
              `Постройте точки: у $A$ и $B$ ордината $${y1}$, у $A$ и $C$ абсцисса $${x1}$ — какие стороны параллельны осям?`,
              `Plot the points: $A$ and $B$ share the $y$-coordinate $${y1}$, $A$ and $C$ the $x$-coordinate $${x1}$ — which sides are parallel to the axes?`,
            ),
            T(
              `Uchburchak to'g'ri burchakli; katetlar $AB = |${x2} - ${pn(x1)}|$ va $AC = |${y3} - ${pn(y1)}|$.`,
              `Треугольник прямоугольный; катеты $AB = |${x2} - ${pn(x1)}|$ и $AC = |${y3} - ${pn(y1)}|$.`,
              `It is a right triangle; the legs are $AB = |${x2} - ${pn(x1)}|$ and $AC = |${y3} - ${pn(y1)}|$.`,
            ),
            T(
              `Yuza = katetlar ko'paytmasining yarmi: $\\frac{1}{2}\\cdot ${Math.abs(w)}\\cdot ${Math.abs(h)}$.`,
              `Площадь = половина произведения катетов: $\\frac{1}{2}\\cdot ${Math.abs(w)}\\cdot ${Math.abs(h)}$.`,
              `Area = half the product of the legs: $\\frac{1}{2}\\cdot ${Math.abs(w)}\\cdot ${Math.abs(h)}$.`,
            ),
          ],
          `Abs(${x2} -${pN(x1)})*Abs(${y3} -${pN(y1)})/Integer(2)`,
        );
      }
      const a = r.nz(-9, 9);
      const b = r.nz(-9, 9);
      const axis = r.pick(['x', 'y'] as const);
      const [bx, by] = axis === 'x' ? [a, -b] : [-a, b];
      const v = axis === 'x' ? 2 * Math.abs(b) : 2 * Math.abs(a);
      return num(
        axis === 'x'
          ? T(
              `$A(${a};${b})$ nuqtaga $Ox$ o'qiga nisbatan simmetrik nuqta $B$. $AB$ uzunligini toping.`,
              `Точка $B$ симметрична $A(${a};${b})$ относительно оси $Ox$. Найдите длину $AB$.`,
              `$B$ is the reflection of $A(${a};${b})$ in the $x$-axis. Find the length of $AB$.`,
            )
          : T(
              `$A(${a};${b})$ nuqtaga $Oy$ o'qiga nisbatan simmetrik nuqta $B$. $AB$ uzunligini toping.`,
              `Точка $B$ симметрична $A(${a};${b})$ относительно оси $Oy$. Найдите длину $AB$.`,
              `$B$ is the reflection of $A(${a};${b})$ in the $y$-axis. Find the length of $AB$.`,
            ),
        v,
        [
          T(`$B(${bx};${by})$`, `$B(${bx};${by})$`, `$B(${bx};${by})$`),
          axis === 'x'
            ? T(
                `$AB = |${b} - ${pn(-b)}| = ${v}$`,
                `$AB = |${b} - ${pn(-b)}| = ${v}$`,
                `$AB = |${b} - ${pn(-b)}| = ${v}$`,
              )
            : T(
                `$AB = |${a} - ${pn(-a)}| = ${v}$`,
                `$AB = |${a} - ${pn(-a)}| = ${v}$`,
                `$AB = |${a} - ${pn(-a)}| = ${v}$`,
              ),
        ],
        [
          T(
            axis === 'x'
              ? "$Ox$ ga nisbatan simmetriyada qaysi koordinata ishorasini o'zgartiradi?"
              : "$Oy$ ga nisbatan simmetriyada qaysi koordinata ishorasini o'zgartiradi?",
            axis === 'x'
              ? 'Какая координата меняет знак при симметрии относительно $Ox$?'
              : 'Какая координата меняет знак при симметрии относительно $Oy$?',
            axis === 'x'
              ? 'Which coordinate changes sign when reflecting in the $x$-axis?'
              : 'Which coordinate changes sign when reflecting in the $y$-axis?',
          ),
          T(
            axis === 'x'
              ? `$B(x;-y)$, ya'ni $B(${bx};${by})$`
              : `$B(-x;y)$, ya'ni $B(${bx};${by})$`,
            axis === 'x'
              ? `$B(x;-y)$, т. е. $B(${bx};${by})$`
              : `$B(-x;y)$, т. е. $B(${bx};${by})$`,
            axis === 'x' ? `$B(x;-y)$, i.e. $B(${bx};${by})$` : `$B(-x;y)$, i.e. $B(${bx};${by})$`,
          ),
          T(
            `$A$ va $B$ o'qdan bir xil, $${Math.abs(axis === 'x' ? b : a)}$ masofada — masofa ikki baravar.`,
            `$A$ и $B$ удалены от оси на одно и то же расстояние $${Math.abs(axis === 'x' ? b : a)}$ — расстояние удваивается.`,
            `$A$ and $B$ are both $${Math.abs(axis === 'x' ? b : a)}$ from the axis — the distance doubles.`,
          ),
        ],
        axis === 'x' ? `Abs(${b} -${pN(-b)})` : `Abs(${a} -${pN(-a)})`,
      );
    },
  },
};

const circleIntro: SkillDef = {
  id: 'g6-circle-intro',
  title: T('Aylana va doira', 'Окружность и круг', 'Circle and disc'),
  theory: T(
    "Aylana — tekislikdagi markaz $O$ dan bir xil masofada yotgan nuqtalar to'plami; doira — aylana va uning ichidagi qism. Markazni aylana nuqtasi bilan tutashtiruvchi kesma radius $r$, markazdan o'tib aylananing ikki nuqtasini tutashtiruvchi kesma diametr $d=2r$. Har qanday aylana uzunligining diametrga nisbati bir xil son $\\pi\\approx3{,}14$. Aylana uzunligi $C=2\\pi r=\\pi d$, doira yuzi $S=\\pi r^2$. Misol: $r=5$ sm bo'lsa, $C=2\\cdot3{,}14\\cdot5=31{,}4$ sm, $S=3{,}14\\cdot25=78{,}5\\ \\text{sm}^2$. G'ildirak bir marta aylanganda $C=\\pi d$ masofani bosib o'tadi. Uzunlik bo'yicha radiusni topish: $r=C:(2\\pi)$. Tipik xato: radius va diametrni adashtirish, yuzaga $\\pi d^2$ yoki $2\\pi r$ formulasini qo'llash, birliklarni ($\\text{sm}$ va $\\text{sm}^2$) chalkashtirish.",
    'Окружность — множество точек плоскости, удалённых от центра $O$ на одно и то же расстояние; круг — окружность вместе с внутренней частью. Отрезок от центра до точки окружности — радиус $r$, отрезок через центр, соединяющий две точки окружности, — диаметр $d=2r$. Отношение длины любой окружности к её диаметру — одно и то же число $\\pi\\approx3{,}14$. Длина окружности $C=2\\pi r=\\pi d$, площадь круга $S=\\pi r^2$. Пример: при $r=5$ см $C=2\\cdot3{,}14\\cdot5=31{,}4$ см, $S=3{,}14\\cdot25=78{,}5\\ \\text{см}^2$. Колесо за один оборот проходит путь $C=\\pi d$. Радиус по длине окружности: $r=C:(2\\pi)$. Типичная ошибка: путать радиус и диаметр, использовать для площади $\\pi d^2$ или $2\\pi r$, путать единицы ($\\text{см}$ и $\\text{см}^2$).',
    'A circle is the set of points in a plane at the same distance from a centre $O$; a disc is the circle together with its interior. A segment from the centre to the circle is a radius $r$; a segment through the centre joining two points of the circle is a diameter $d=2r$. For every circle the ratio of circumference to diameter is the same number $\\pi\\approx3.14$. Circumference $C=2\\pi r=\\pi d$; area $S=\\pi r^2$. Example: for $r=5$ cm, $C=2\\cdot3.14\\cdot5=31.4$ cm and $S=3.14\\cdot25=78.5\\ \\text{cm}^2$. A wheel travels $C=\\pi d$ in one full turn. From the circumference, $r=C:(2\\pi)$. Typical mistake: mixing up radius and diameter, using $\\pi d^2$ or $2\\pi r$ for the area, or confusing units ($\\text{cm}$ vs $\\text{cm}^2$).',
  ),
  templates: {
    easy: (r) => {
      const useD = r.int(0, 1) === 0;
      const x = r.int(2, 30);
      const v = (useD ? 314 * x : 628 * x) / 100;
      return num(
        useD
          ? T(
              `Aylananing diametri $${x}$ sm. Uning uzunligini toping ($\\pi \\approx 3{,}14$).`,
              `Диаметр окружности $${x}$ см. Найдите её длину ($\\pi \\approx 3{,}14$).`,
              `A circle has diameter $${x}$ cm. Find its circumference ($\\pi \\approx 3.14$).`,
            )
          : T(
              `Aylananing radiusi $${x}$ sm. Uning uzunligini toping ($\\pi \\approx 3{,}14$).`,
              `Радиус окружности $${x}$ см. Найдите её длину ($\\pi \\approx 3{,}14$).`,
              `A circle has radius $${x}$ cm. Find its circumference ($\\pi \\approx 3.14$).`,
            ),
        v,
        [
          T(
            useD ? '$C = \\pi d$' : '$C = 2\\pi r$',
            useD ? '$C = \\pi d$' : '$C = 2\\pi r$',
            useD ? '$C = \\pi d$' : '$C = 2\\pi r$',
          ),
          T(
            `$C = ${useD ? '' : '2\\cdot '}3{,}14\\cdot ${x} = ${dc(v)}$ sm`,
            `$C = ${useD ? '' : '2\\cdot '}3{,}14\\cdot ${x} = ${dc(v)}$ см`,
            `$C = ${useD ? '' : '2\\cdot '}3.14\\cdot ${x} = ${dp(v)}$ cm`,
          ),
        ],
        [
          T(
            'Aylana uzunligi formulasini eslang.',
            'Вспомните формулу длины окружности.',
            'Recall the circumference formula.',
          ),
          T(
            useD ? 'Diametr berilgan: $C = \\pi d$.' : 'Radius berilgan: $C = 2\\pi r$.',
            useD ? 'Дан диаметр: $C = \\pi d$.' : 'Дан радиус: $C = 2\\pi r$.',
            useD ? 'The diameter is given: $C = \\pi d$.' : 'The radius is given: $C = 2\\pi r$.',
          ),
          T(
            `$3{,}14$ ni $${useD ? x : 2 * x}$ ga ko'paytiring.`,
            `Умножьте $3{,}14$ на $${useD ? x : 2 * x}$.`,
            `Multiply $3.14$ by $${useD ? x : 2 * x}$.`,
          ),
        ],
        useD ? `Rational(314, 100)*${x}` : `2*Rational(314, 100)*${x}`,
      );
    },
    medium: (r) => {
      const useD = r.int(0, 2) === 0;
      const rad = useD ? r.int(1, 10) : r.int(2, 20);
      const v = (314 * rad * rad) / 100;
      return num(
        useD
          ? T(
              `Doiraning diametri $${2 * rad}$ dm. Uning yuzini toping ($\\pi \\approx 3{,}14$, $\\text{dm}^2$).`,
              `Диаметр круга $${2 * rad}$ дм. Найдите его площадь ($\\pi \\approx 3{,}14$, $\\text{дм}^2$).`,
              `A disc has diameter $${2 * rad}$ dm. Find its area ($\\pi \\approx 3.14$, in $\\text{dm}^2$).`,
            )
          : T(
              `Doiraning radiusi $${rad}$ sm. Uning yuzini toping ($\\pi \\approx 3{,}14$, $\\text{sm}^2$).`,
              `Радиус круга $${rad}$ см. Найдите его площадь ($\\pi \\approx 3{,}14$, $\\text{см}^2$).`,
              `A disc has radius $${rad}$ cm. Find its area ($\\pi \\approx 3.14$, in $\\text{cm}^2$).`,
            ),
        v,
        [
          T(
            useD ? `$r = ${2 * rad} : 2 = ${rad}$; $S = \\pi r^2$` : '$S = \\pi r^2$',
            useD ? `$r = ${2 * rad} : 2 = ${rad}$; $S = \\pi r^2$` : '$S = \\pi r^2$',
            useD ? `$r = ${2 * rad} : 2 = ${rad}$; $S = \\pi r^2$` : '$S = \\pi r^2$',
          ),
          T(
            `$S = 3{,}14\\cdot ${rad}^2 = 3{,}14\\cdot ${rad * rad} = ${dc(v)}$`,
            `$S = 3{,}14\\cdot ${rad}^2 = 3{,}14\\cdot ${rad * rad} = ${dc(v)}$`,
            `$S = 3.14\\cdot ${rad}^2 = 3.14\\cdot ${rad * rad} = ${dp(v)}$`,
          ),
        ],
        [
          T(
            'Doira yuzi formulasini eslang.',
            'Вспомните формулу площади круга.',
            'Recall the area formula.',
          ),
          T(
            useD
              ? "Formulada radius kerak — diametrni ikkiga bo'ling."
              : "Radiusni kvadratga ko'taring.",
            useD
              ? 'В формуле нужен радиус — разделите диаметр пополам.'
              : 'Возведите радиус в квадрат.',
            useD ? 'The formula needs the radius — halve the diameter.' : 'Square the radius.',
          ),
          T(
            `$${rad}^2 = ${rad * rad}$ ni $3{,}14$ ga ko'paytiring.`,
            `Умножьте $${rad}^2 = ${rad * rad}$ на $3{,}14$.`,
            `Multiply $${rad}^2 = ${rad * rad}$ by $3.14$.`,
          ),
        ],
        `Rational(314, 100)*${rad}**2`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const d = r.pick([50, 60, 70, 80, 100]);
        const n = r.int(10, 200);
        const v = (314 * d * n) / 10000;
        return num(
          T(
            `Velosiped g'ildiragining diametri $${d}$ sm. G'ildirak $${n}$ marta aylanganda velosiped necha metr yo'l bosadi? ($\\pi \\approx 3{,}14$)`,
            `Диаметр колеса велосипеда $${d}$ см. Какой путь в метрах проедет велосипед, если колесо сделает $${n}$ оборотов? ($\\pi \\approx 3{,}14$)`,
            `A bicycle wheel has diameter $${d}$ cm. How many metres does the bike travel when the wheel turns $${n}$ times? ($\\pi \\approx 3.14$)`,
          ),
          v,
          [
            T(
              `Bir aylanishda: $C = 3{,}14\\cdot ${d} = ${dc((314 * d) / 100)}$ sm`,
              `За один оборот: $C = 3{,}14\\cdot ${d} = ${dc((314 * d) / 100)}$ см`,
              `One turn: $C = 3.14\\cdot ${d} = ${dp((314 * d) / 100)}$ cm`,
            ),
            T(
              `$${dc((314 * d) / 100)}\\cdot ${n} = ${dc((314 * d * n) / 100)}$ sm $= ${dc(v)}$ m`,
              `$${dc((314 * d) / 100)}\\cdot ${n} = ${dc((314 * d * n) / 100)}$ см $= ${dc(v)}$ м`,
              `$${dp((314 * d) / 100)}\\cdot ${n} = ${dp((314 * d * n) / 100)}$ cm $= ${dp(v)}$ m`,
            ),
          ],
          [
            T(
              "G'ildirak bir marta aylanganda qancha yo'l bosadi?",
              'Какой путь проходит колесо за один оборот?',
              'How far does the wheel go in one turn?',
            ),
            T(
              `Bu aylana uzunligi: $C = \\pi d$. Uni $${n}$ ga ko'paytiring.`,
              `Это длина окружности: $C = \\pi d$. Умножьте на $${n}$.`,
              `That is the circumference $C = \\pi d$. Multiply by $${n}$.`,
            ),
            T(
              "Santimetrni metrga o'tkazing: $100$ ga bo'ling.",
              'Переведите сантиметры в метры: разделите на $100$.',
              'Convert cm to m: divide by $100$.',
            ),
          ],
          `Rational(314, 100)*${d}*${n}/Integer(100)`,
        );
      }
      const rad = r.int(2, 40);
      const C = (628 * rad) / 100;
      return num(
        T(
          `Aylananing uzunligi $${dc(C)}$ sm. Uning radiusini toping ($\\pi \\approx 3{,}14$).`,
          `Длина окружности $${dc(C)}$ см. Найдите её радиус ($\\pi \\approx 3{,}14$).`,
          `A circle has circumference $${dp(C)}$ cm. Find its radius ($\\pi \\approx 3.14$).`,
        ),
        rad,
        [
          T(
            `$C = 2\\pi r$ dan $r = C : (2\\cdot 3{,}14) = ${dc(C)} : 6{,}28$`,
            `Из $C = 2\\pi r$: $r = C : (2\\cdot 3{,}14) = ${dc(C)} : 6{,}28$`,
            `From $C = 2\\pi r$: $r = C : (2\\cdot 3.14) = ${dp(C)} : 6.28$`,
          ),
          T(`$r = ${rad}$ sm`, `$r = ${rad}$ см`, `$r = ${rad}$ cm`),
        ],
        [
          T(
            'Aylana uzunligi formulasidan radiusni ifodalang.',
            'Выразите радиус из формулы длины окружности.',
            'Solve the circumference formula for $r$.',
          ),
          T('$r = C : (2\\pi)$', '$r = C : (2\\pi)$', '$r = C : (2\\pi)$'),
          T(
            `$2\\cdot3{,}14 = 6{,}28$; $${dc(C)} : 6{,}28$ ni hisoblang (vergulni ko'chiring).`,
            `$2\\cdot3{,}14 = 6{,}28$; вычислите $${dc(C)} : 6{,}28$ (перенесите запятую).`,
            `$2\\cdot3.14 = 6.28$; compute $${dp(C)} : 6.28$ (move the decimal point).`,
          ),
        ],
        `Rational(${Math.round(C * 100)}, 100)/(2*Rational(314, 100))`,
      );
    },
  },
};

export const grade6Skills: SkillDef[] = [
  mixedNumbers,
  proportionality,
  scale,
  integers,
  absolute,
  rationalOps,
  equations,
  coordPlane,
  circleIntro,
];
