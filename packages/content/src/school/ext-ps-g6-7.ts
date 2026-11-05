/**
 * Problem-solving methods strand, grades 6–7: segment models for parts and fractions, parity and
 * invariants, word problems by equations (table → equation), systematic listing and casework, the
 * pigeonhole principle. Answers are numeric; verify expressions re-compute them independently
 * (an equation solved by SymPy, a brute-force count, or a simulation of the moves).
 */
import type { SkillDef } from '../gen/types';
import { cv, frac, fracPlain } from '../gen/text';
import { num, T } from './kit';

const S = (s: string) => T(s, s, s);
const ruN = (n: number, f: readonly string[]) => {
  const m = Math.abs(n) % 100;
  const d = m % 10;
  return (m >= 11 && m <= 14 ? f[2] : d === 1 ? f[0] : d >= 2 && d <= 4 ? f[1] : f[2])!;
};
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
/** A left fold of `op` over the numbers as a SymPy lambda: f(f(f(a,b),c),d). */
const foldPy = (nums: number[], op: string) => {
  let e = `Integer(${nums[0]})`;
  for (const v of nums.slice(1)) e = `f(${e},${v})`;
  return `(lambda f: ${e})(lambda u, v: ${op})`;
};

/* =====================================================================
 * Parts and fractions with segment models (grade 6)
 * ===================================================================== */
const fractionModels: SkillDef = {
  id: 'g6-fraction-models',
  title: T(
    "Bo'laklar va kasrlarga doir masalalar: kesmalar modeli",
    'Задачи на части и дроби: схемы отрезками',
    'Parts and fractions with segment models',
  ),
  theory: T(
    `Kasr va nisbatga doir masalalarda butunni kesma bilan tasvirlab, uni maxraj sonicha teng bo'laklarga bo'lamiz — shunda «$\\frac{2}{5}$ qismi», «qolganining $\\frac14$ qismi», «$3:4$ nisbatda» kabi so'zlar rasmga aylanadi va har bir bo'lakka qancha to'g'ri kelishi ko'rinadi. Asosiy qadamlar: 1) qaysi kattalik butun (qaysi «qolgan»dan kasr olinmoqda) — aniqlang; 2) butunni teng bo'laklarga bo'lib, ma'lum qismni belgilang; 3) bitta bo'lakning qiymatini toping; 4) so'ralganini hisoblang va tekshiring. Namunaviy masala: kitobning birinchi kuni $\\frac13$ qismi, ikkinchi kuni qolganining $\\frac14$ qismi o'qildi va $60$ bet qoldi. Kitob necha betli? Kesmani $3$ bo'lakka bo'lamiz: $1$ bo'lak o'qildi, $2$ bo'lak qoldi. Qolgan $2$ bo'lakni $4$ ga bo'lish qulay bo'lishi uchun butunni $6$ bo'lakka bo'lamiz: birinchi kuni $2$ bo'lak, qolgan $4$ bo'lakdan $1$ tasi ikkinchi kuni o'qildi, qoldi $3$ bo'lak $=60$ bet. Bitta bo'lak $60:3=20$, kitob $6\\cdot20=120$ bet. Tekshirish: $120\\cdot\\frac13=40$, qoldi $80$, $80\\cdot\\frac14=20$, qoldi $60$ ✓. Nisbat masalasi: $70$ ni $3:4$ nisbatda bo'lish — $3+4=7$ bo'lak, bittasi $10$, qismlar $30$ va $40$. «$A$ son $B$ ning $\\frac35$ qismi va undan $18$ ga kichik» — $B$ $5$ bo'lak, $A$ $3$ bo'lak, farq $2$ bo'lak $=18$. Tipik xatolar: «qolganining» kasrini butundan olish; kasrlarni turli butunlardan olib, ularni qo'shib yuborish ($\\frac13+\\frac14$ ni butunning qismi deb hisoblash); nisbatda bo'laklar sonini emas, bitta bo'lakni javob deb yozish.`,
    `В задачах на дроби и отношения целое изображают отрезком и делят на столько равных частей, каков знаменатель, — тогда слова «$\\frac{2}{5}$ части», «$\\frac14$ остатка», «в отношении $3:4$» превращаются в рисунок и видно, сколько приходится на каждую часть. Основные шаги: 1) определите, что является целым (от какого «остатка» берётся дробь); 2) разделите целое на равные части и отметьте известную часть; 3) найдите значение одной части; 4) вычислите искомое и проверьте. Образец: в первый день прочитали $\\frac13$ книги, во второй — $\\frac14$ остатка, и осталось $60$ страниц. Сколько страниц в книге? Делим отрезок на $3$ части: $1$ прочитана, $2$ остались. Чтобы остаток удобно делился на $4$, разделим целое на $6$ частей: в первый день $2$ части, из оставшихся $4$ частей $1$ прочитана во второй день, осталось $3$ части $=60$ страниц. Одна часть $60:3=20$, в книге $6\\cdot20=120$ страниц. Проверка: $120\\cdot\\frac13=40$, осталось $80$, $80\\cdot\\frac14=20$, осталось $60$ ✓. Задача на отношение: разделить $70$ в отношении $3:4$ — $3+4=7$ частей, одна $10$, части $30$ и $40$. «Число $A$ составляет $\\frac35$ числа $B$ и меньше его на $18$» — $B$ это $5$ частей, $A$ — $3$, разность $2$ части $=18$. Типичные ошибки: брать дробь «от остатка» от всего целого; складывать дроби, взятые от разных целых (считать $\\frac13+\\frac14$ частью целого); записывать в ответ одну часть вместо искомой величины.`,
    `In fraction and ratio problems draw the whole as a segment and cut it into as many equal parts as the denominator says — then "$\\frac{2}{5}$ of it", "$\\frac14$ of the rest", "in the ratio $3:4$" become a picture, and you can see what each part is worth. Key steps: 1) decide what the whole is (which "rest" a fraction is taken of); 2) cut the whole into equal parts and mark the known piece; 3) find the value of one part; 4) compute what is asked and check. Model problem: on day one $\\frac13$ of a book was read, on day two $\\frac14$ of the rest, and $60$ pages were left. How many pages does the book have? Cut the segment into $3$ parts: $1$ read, $2$ left. So that the rest splits into quarters, cut the whole into $6$ parts instead: $2$ parts on day one, $1$ of the remaining $4$ parts on day two, and $3$ parts $=60$ pages are left. One part is $60:3=20$, the book has $6\\cdot20=120$ pages. Check: $120\\cdot\\frac13=40$, $80$ left, $80\\cdot\\frac14=20$, $60$ left ✓. A ratio problem: split $70$ in the ratio $3:4$ — $3+4=7$ parts, one is $10$, the shares are $30$ and $40$. "$A$ is $\\frac35$ of $B$ and $18$ less than it" — $B$ is $5$ parts, $A$ is $3$, the difference of $2$ parts is $18$. Typical mistakes: taking a fraction "of the rest" of the whole; adding fractions of different wholes (treating $\\frac13+\\frac14$ as a part of the whole); giving one part as the answer instead of the quantity asked.`,
  ),
  templates: {
    easy: (r) => {
      if (r.int(0, 1) === 0) {
        let a = r.int(1, 7);
        let b = r.int(2, 9);
        if (a === b) b++;
        const g = gcd(a, b);
        a /= g;
        b /= g;
        const part = r.int(3, 15);
        const tot = (a + b) * part;
        const big = Math.max(a, b) * part;
        return num(
          T(
            `${tot} kg mevani ikki do'konga ${a}:${b} nisbatda taqsimlashdi. Ko'proq meva olgan do'konga necha kg meva berildi?`,
            `${tot} кг фруктов распределили между двумя магазинами в отношении ${a}:${b}. Сколько килограммов получил магазин, которому досталось больше?`,
            `${tot} kg of fruit were shared between two shops in the ratio ${a}:${b}. How many kg did the shop with the larger share get?`,
          ),
          big,
          [
            T(
              `Kesma $${a} + ${b} = ${a + b}$ ta teng bo'lakdan iborat.`,
              `Отрезок состоит из $${a} + ${b} = ${a + b}$ равных частей.`,
              `The segment consists of $${a} + ${b} = ${a + b}$ equal parts.`,
            ),
            S(`$${tot} : ${a + b} = ${part}$`),
            T(
              `Katta ulush: $${Math.max(a, b)}\\cdot ${part} = ${big}$ kg. Tekshirish: $${a * part} + ${b * part} = ${tot}$.`,
              `Большая доля: $${Math.max(a, b)}\\cdot ${part} = ${big}$ кг. Проверка: $${a * part} + ${b * part} = ${tot}$.`,
              `The larger share: $${Math.max(a, b)}\\cdot ${part} = ${big}$ kg. Check: $${a * part} + ${b * part} = ${tot}$.`,
            ),
          ],
          [
            T(
              "Nisbatni kesmada tasvirlang: nechta teng bo'lak hosil bo'ladi?",
              'Изобразите отношение на отрезке: сколько получается равных частей?',
              'Draw the ratio on a segment: how many equal parts are there?',
            ),
            T(
              "Avval bitta bo'lakning qiymatini toping.",
              'Сначала найдите значение одной части.',
              'First find the value of one part.',
            ),
            S(`$${tot} : (${a} + ${b})\\cdot ${Math.max(a, b)}$`),
          ],
          `${Math.max(a, b)}*solve(Eq(${a}*x + ${b}*x, ${tot}), x)[0]`,
        );
      }
      const n = r.int(3, 9);
      let m = r.int(1, n - 1);
      while (gcd(m, n) !== 1) m--;
      const part = r.int(3, 12);
      const B = n * part;
      const A = m * part;
      return num(
        T(
          `Ikki sonning yig'indisi ${A + B} ga teng. Birinchi son ikkinchisining $\\frac{${m}}{${n}}$ qismini tashkil qiladi. Ikkinchi sonni toping.`,
          `Сумма двух чисел равна ${A + B}. Первое число составляет $\\frac{${m}}{${n}}$ второго. Найдите второе число.`,
          `Two numbers add up to ${A + B}. The first is $\\frac{${m}}{${n}}$ of the second. Find the second number.`,
        ),
        B,
        [
          T(
            `Ikkinchi son — ${n} bo'lak, birinchisi — ${m} bo'lak; jami $${m} + ${n} = ${m + n}$ bo'lak.`,
            `Второе число — ${n} частей, первое — ${m}; всего $${m} + ${n} = ${m + n}$.`,
            `The second number is ${n} parts, the first is ${m}; $${m} + ${n} = ${m + n}$ parts in all.`,
          ),
          S(`$${A + B} : ${m + n} = ${part}$`),
          T(
            `Ikkinchi son: $${n}\\cdot ${part} = ${B}$. Tekshirish: $${B}\\cdot \\frac{${m}}{${n}} = ${A}$, $${A} + ${B} = ${A + B}$.`,
            `Второе число: $${n}\\cdot ${part} = ${B}$. Проверка: $${B}\\cdot \\frac{${m}}{${n}} = ${A}$, $${A} + ${B} = ${A + B}$.`,
            `The second number: $${n}\\cdot ${part} = ${B}$. Check: $${B}\\cdot \\frac{${m}}{${n}} = ${A}$, $${A} + ${B} = ${A + B}$.`,
          ),
        ],
        [
          T(
            `Ikkinchi sonni ${n} ta teng bo'lakka bo'ling. Birinchisi nechta bo'lak?`,
            `Разделите второе число на ${n} равных частей. Сколько частей в первом?`,
            `Split the second number into ${n} equal parts. How many parts is the first?`,
          ),
          T(
            "Yig'indiga jami nechta bo'lak to'g'ri keladi?",
            'Сколько всего частей приходится на сумму?',
            'How many parts make up the sum?',
          ),
          S(`$${A + B} : (${m} + ${n})\\cdot ${n}$`),
        ],
        `solve(Eq(x + Rational(${m}, ${n})*x, ${A + B}), x)[0]`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const q = r.int(3, 9);
        let p = r.int(1, q - 1);
        while (gcd(p, q) !== 1) p--;
        const part = r.int(2, 20) * (r.int(0, 1) ? 1 : 5);
        const x0 = q * part;
        const L = (q - p) * part;
        return num(
          T(
            `Sayyoh rejalashtirilgan yo'lning $\\frac{${p}}{${q}}$ qismini bosib o'tdi. Unga yana ${L} km yo'l qoldi. Butun yo'l necha km?`,
            `Турист прошёл $\\frac{${p}}{${q}}$ намеченного пути. Ему осталось пройти ${L} км. Какова длина всего пути (км)?`,
            `A hiker has covered $\\frac{${p}}{${q}}$ of the planned route. ${L} km are left. How long is the whole route (km)?`,
          ),
          x0,
          [
            T(
              `Butun yo'l — ${q} bo'lak, o'tilgani ${p} bo'lak, qolgani $${q} - ${p} = ${q - p}$ bo'lak $= ${L}$ km.`,
              `Весь путь — ${q} частей, пройдено ${p}, осталось $${q} - ${p} = ${q - p}$ $= ${L}$ км.`,
              `The whole route is ${q} parts, ${p} covered, $${q} - ${p} = ${q - p}$ parts $= ${L}$ km left.`,
            ),
            S(`$${L} : ${q - p} = ${part}$`),
            T(
              `Butun yo'l: $${q}\\cdot ${part} = ${x0}$ km. Tekshirish: $${x0} - ${x0}\\cdot \\frac{${p}}{${q}} = ${L}$.`,
              `Весь путь: $${q}\\cdot ${part} = ${x0}$ км. Проверка: $${x0} - ${x0}\\cdot \\frac{${p}}{${q}} = ${L}$.`,
              `The whole route: $${q}\\cdot ${part} = ${x0}$ km. Check: $${x0} - ${x0}\\cdot \\frac{${p}}{${q}} = ${L}$.`,
            ),
          ],
          [
            T(
              "Yo'lni kesma bilan chizib, uni teng bo'laklarga bo'ling. Qolgan yo'l nechta bo'lak?",
              'Начертите путь отрезком и разделите на равные части. Сколько частей осталось?',
              'Draw the route as a segment cut into equal parts. How many parts are left?',
            ),
            T(
              `Qolgan ${L} km nechta bo'lakka to'g'ri keladi?`,
              `На сколько частей приходятся оставшиеся ${L} км?`,
              `How many parts do the remaining ${L} km make?`,
            ),
            S(`$${L} : (${q} - ${p})\\cdot ${q}$`),
          ],
          `solve(Eq(x - Rational(${p}, ${q})*x, ${L}), x)[0]`,
        );
      }
      const n = r.int(3, 9);
      let m = r.int(1, n - 1);
      while (gcd(m, n) !== 1) m--;
      const part = r.int(2, 15);
      const d = (n - m) * part;
      const askA = r.int(0, 1) === 0;
      const ans = askA ? m * part : n * part;
      return num(
        T(
          `Birinchi sinf o'tqazgan ko'chatlar soni ikkinchi sinf ko'chatlarining $\\frac{${m}}{${n}}$ qismini tashkil qiladi va undan ${d} taga kam. ${askA ? 'Birinchi' : 'Ikkinchi'} sinf nechta ko'chat o'tqazgan?`,
          `Первый класс посадил саженцы: их число составляет $\\frac{${m}}{${n}}$ числа саженцев второго класса и на ${d} меньше его. Сколько саженцев посадил ${askA ? 'первый' : 'второй'} класс?`,
          `Class 1 planted seedlings: their number is $\\frac{${m}}{${n}}$ of the number planted by class 2 and ${d} less. How many seedlings did class ${askA ? 1 : 2} plant?`,
        ),
        ans,
        [
          T(
            `Ikkinchi sinf — ${n} bo'lak, birinchisi — ${m} bo'lak; farq $${n} - ${m} = ${n - m}$ bo'lak $= ${d}$.`,
            `Второй класс — ${n} частей, первый — ${m}; разность $${n} - ${m} = ${n - m}$ $= ${d}$.`,
            `Class 2 is ${n} parts, class 1 is ${m}; the difference of $${n} - ${m} = ${n - m}$ parts $= ${d}$.`,
          ),
          S(`$${d} : ${n - m} = ${part}$`),
          T(
            `Birinchi sinf: $${m}\\cdot ${part} = ${m * part}$, ikkinchi: $${n}\\cdot ${part} = ${n * part}$. Tekshirish: $${n * part} - ${m * part} = ${d}$.`,
            `Первый класс: $${m}\\cdot ${part} = ${m * part}$, второй: $${n}\\cdot ${part} = ${n * part}$. Проверка: $${n * part} - ${m * part} = ${d}$.`,
            `Class 1: $${m}\\cdot ${part} = ${m * part}$, class 2: $${n}\\cdot ${part} = ${n * part}$. Check: $${n * part} - ${m * part} = ${d}$.`,
          ),
        ],
        [
          T(
            `Ikkinchi sinf ko'chatlarini ${n} bo'lak deb chizing. Birinchisi nechta bo'lak?`,
            `Изобразите саженцы второго класса как ${n} частей. Сколько частей у первого?`,
            `Draw class 2's seedlings as ${n} parts. How many parts is class 1?`,
          ),
          T(
            `Farq ${d} nechta bo'lakka to'g'ri keladi?`,
            `Скольким частям соответствует разность ${d}?`,
            `How many parts does the difference ${d} make?`,
          ),
          S(`$${d} : (${n} - ${m})$`),
        ],
        askA
          ? `${m}*solve(Eq(${n}*x - ${m}*x, ${d}), x)[0]`
          : `${n}*solve(Eq(${n}*x - ${m}*x, ${d}), x)[0]`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const fr: [number, number][] = [
          [1, 2],
          [1, 3],
          [2, 3],
          [1, 4],
          [3, 4],
          [2, 5],
          [1, 5],
          [3, 5],
        ];
        const [p1, q1] = r.pick(fr);
        const [p2, q2] = r.pick(fr);
        // whole = q1·q2·k parts so that every share is whole
        const k = r.int(1, 6);
        const x0 = q1 * q2 * k * (r.int(0, 1) ? 1 : 2);
        const r1 = (x0 / q1) * (q1 - p1);
        const r2 = (r1 / q2) * (q2 - p2);
        return num(
          T(
            `Kitobning birinchi kuni $\\frac{${p1}}{${q1}}$ qismi, ikkinchi kuni qolgan qismining $\\frac{${p2}}{${q2}}$ qismi o'qildi. Yana ${r2} bet o'qilmay qoldi. Kitob necha betli?`,
            `В первый день прочитали $\\frac{${p1}}{${q1}}$ книги, во второй — $\\frac{${p2}}{${q2}}$ остатка. Непрочитанными остались ${r2} ${ruN(r2, ['страница', 'страницы', 'страниц'])}. Сколько страниц в книге?`,
            `On day one $\\frac{${p1}}{${q1}}$ of a book was read, on day two $\\frac{${p2}}{${q2}}$ of the rest. ${r2} pages are still unread. How many pages does the book have?`,
          ),
          x0,
          [
            T(
              `Ikkinchi kundan keyin birinchi kun qolganining $1 - \\frac{${p2}}{${q2}} = \\frac{${q2 - p2}}{${q2}}$ qismi qoldi: $${r2} : \\frac{${q2 - p2}}{${q2}} = ${r1}$ bet.`,
              `После второго дня осталось $1 - \\frac{${p2}}{${q2}} = \\frac{${q2 - p2}}{${q2}}$ остатка первого дня: $${r2} : \\frac{${q2 - p2}}{${q2}} = ${r1}$ страниц.`,
              `After day two, $1 - \\frac{${p2}}{${q2}} = \\frac{${q2 - p2}}{${q2}}$ of the day-one rest remained: $${r2} : \\frac{${q2 - p2}}{${q2}} = ${r1}$ pages.`,
            ),
            T(
              `${r1} bet — butun kitobning $1 - \\frac{${p1}}{${q1}} = \\frac{${q1 - p1}}{${q1}}$ qismi: $${r1} : \\frac{${q1 - p1}}{${q1}} = ${x0}$ bet.`,
              `${r1} — это $1 - \\frac{${p1}}{${q1}} = \\frac{${q1 - p1}}{${q1}}$ всей книги: $${r1} : \\frac{${q1 - p1}}{${q1}} = ${x0}$ страниц.`,
              `${r1} pages are $1 - \\frac{${p1}}{${q1}} = \\frac{${q1 - p1}}{${q1}}$ of the whole book: $${r1} : \\frac{${q1 - p1}}{${q1}} = ${x0}$ pages.`,
            ),
            T(
              `Tekshirish: $${x0} - ${(x0 * p1) / q1} = ${r1}$, $${r1} - ${(r1 * p2) / q2} = ${r2}$ ✓.`,
              `Проверка: $${x0} - ${(x0 * p1) / q1} = ${r1}$, $${r1} - ${(r1 * p2) / q2} = ${r2}$ ✓.`,
              `Check: $${x0} - ${(x0 * p1) / q1} = ${r1}$, $${r1} - ${(r1 * p2) / q2} = ${r2}$ ✓.`,
            ),
          ],
          [
            T(
              'Ikkinchi kasr qaysi butundan olinmoqda — butun kitobdanmi yoki qolgan qismidanmi?',
              'От какого целого берётся вторая дробь — от всей книги или от остатка?',
              'Which whole is the second fraction taken of — the book or the rest?',
            ),
            T(
              'Oxiridan boshlang: qolgan betlar birinchi kundan keyingi qoldiqning qanday qismi?',
              'Начните с конца: какую часть остатка после первого дня составляют оставшиеся страницы?',
              'Start from the end: what fraction of the day-one rest are the pages left?',
            ),
            S(`$${r2} : \\frac{${q2 - p2}}{${q2}} : \\frac{${q1 - p1}}{${q1}}$`),
          ],
          `solve(Eq(x*(1 - Rational(${p1}, ${q1}))*(1 - Rational(${p2}, ${q2})), ${r2}), x)[0]`,
        );
      }
      const pairs: [number, number][] = [
        [2, 3],
        [2, 5],
        [3, 4],
        [3, 5],
        [4, 5],
        [4, 6],
        [3, 6],
        [2, 4],
        [4, 8],
        [3, 8],
        [5, 10],
        [4, 10],
      ];
      const [a, b] = r.pick(pairs);
      const l = (a * b) / gcd(a, b);
      const restParts = l - l / a - l / b;
      const k = r.int(1, 5);
      const x0 = l * k;
      const c = restParts * k;
      return num(
        T(
          `Sinf o'quvchilarining $\\frac{1}{${a}}$ qismi muzeyga, $\\frac{1}{${b}}$ qismi teatrga, qolgan ${c} nafari stadionga bordi. Sinfda necha o'quvchi bor?`,
          `$\\frac{1}{${a}}$ учеников класса пошли в музей, $\\frac{1}{${b}}$ — в театр, а остальные ${c} — на стадион. Сколько учеников в классе?`,
          `$\\frac{1}{${a}}$ of the pupils of a class went to a museum, $\\frac{1}{${b}}$ to a theatre, and the remaining ${c} to a stadium. How many pupils are in the class?`,
        ),
        x0,
        [
          T(
            `Ikkala kasr ham butun sinfdan olingan. Sinfni $${l}$ bo'lakka bo'lamiz: muzey $${l / a}$, teatr $${l / b}$ bo'lak.`,
            `Обе дроби взяты от всего класса. Делим класс на $${l}$ частей: музей — $${l / a}$, театр — $${l / b}$.`,
            `Both fractions are of the whole class. Cut the class into $${l}$ parts: museum $${l / a}$, theatre $${l / b}$.`,
          ),
          T(
            `Stadion: $${l} - ${l / a} - ${l / b} = ${restParts}$ bo'lak $= ${c}$; bitta bo'lak $${c} : ${restParts} = ${k}$.`,
            `Стадион: $${l} - ${l / a} - ${l / b} = ${restParts}$ $= ${c}$; одна часть $${c} : ${restParts} = ${k}$.`,
            `Stadium: $${l} - ${l / a} - ${l / b} = ${restParts}$ parts $= ${c}$; one part is $${c} : ${restParts} = ${k}$.`,
          ),
          T(
            `Sinfda $${l}\\cdot ${k} = ${x0}$ o'quvchi. Tekshirish: $${x0 / a} + ${x0 / b} + ${c} = ${x0}$.`,
            `В классе $${l}\\cdot ${k} = ${x0}$ учеников. Проверка: $${x0 / a} + ${x0 / b} + ${c} = ${x0}$.`,
            `The class has $${l}\\cdot ${k} = ${x0}$ pupils. Check: $${x0 / a} + ${x0 / b} + ${c} = ${x0}$.`,
          ),
        ],
        [
          T(
            `Butunni ${a} ga ham, ${b} ga ham bo'linadigan sondagi teng bo'laklarga bo'ling.`,
            `Разделите целое на число частей, которое делится и на ${a}, и на ${b}.`,
            `Cut the whole into a number of parts divisible by both ${a} and ${b}.`,
          ),
          T(
            "Stadionga borganlar nechta bo'lak?",
            'Сколько частей составляют ушедшие на стадион?',
            'How many parts went to the stadium?',
          ),
          S(`$${c} : (1 - \\frac{1}{${a}} - \\frac{1}{${b}})$`),
        ],
        `solve(Eq(x - x/${a} - x/${b}, ${c}), x)[0]`,
      );
    },
  },
};

/* =====================================================================
 * Parity and invariants (grade 6)
 * ===================================================================== */
const parity: SkillDef = {
  id: 'g6-parity',
  title: T('Juft-toqlik va invariantlar', 'Чётность и инварианты', 'Parity and invariants'),
  theory: T(
    `Olimpiada masalalarining ko'pchiligi «o'zgarmas narsani topish» g'oyasiga tayanadi. Juft-toqlik qoidalari: juft ± juft = juft, toq ± toq = juft, juft ± toq = toq; bir nechta sonlar yig'indisi juft bo'lishi uchun undagi toq qo'shiluvchilar soni juft bo'lishi kerak. Almashinish: biror narsa har qadamda ikki holat orasida almashsa (rang, yo'nalish, chap–o'ng), $n$ qadamdan keyingi holat $n$ ning juft-toqligiga bog'liq; masalan, yopiq zanjirdagi tishli g'ildiraklar soni toq bo'lsa, ular aylana olmaydi. Invariant — ruxsat etilgan amallar bajarilganda o'zgarmaydigan kattalik (yig'indi, uning juft-toqligi, qoldiq, ko'paytma). Usul: 1) amalni yozing; 2) undan keyin nima o'zgarmasligini toping; 3) boshlang'ich va oxirgi holatdagi invariantni solishtiring — mos kelmasa, maqsadga erishib bo'lmaydi, mos kelsa, javob invariantdan topiladi. Namunaviy masala: taxtada $1, 2, \\dots, 10$ sonlari yozilgan. Har qadamda ikki son o'chirilib, o'rniga ularning yig'indisi yoziladi. Oxirida qanday son qoladi? Har qadamda sonlar yig'indisi o'zgarmaydi — invariant. Boshida $1+2+\\dots+10=55$, demak, oxirgi son $55$ — tartib qanday bo'lmasin. Agar o'rniga ayirma yozilsa, yig'indi juft songa o'zgaradi ($a+b$ o'rniga $a-b$, farq $2b$), ya'ni yig'indining juft-toqligi invariant: $55$ toq, shuning uchun oxirida $0$ qolishi mumkin emas. Boshqa invariant: $a, b$ o'rniga $ab+a+b$ yozilsa, $(a+1)(b+1)$ ko'paytma saqlanadi. Ikki tomonlama sanash: har birida $d$ tadan qo'l berishgan $n$ kishida qo'l berishlar soni $\\frac{nd}{2}$ — har bir qo'l berish ikki marta sanaladi, shuning uchun $nd$ juft bo'lishi shart. Tipik xatolar: bir nechta misolni sinab, «doim shunday» deb xulosa qilish; invariant o'rniga o'zgaradigan kattalikni tanlash; qo'l berishlarni ikki marta sanash.`,
    `Многие олимпиадные задачи опираются на идею «найти то, что не меняется». Правила чётности: чёт ± чёт = чёт, нечёт ± нечёт = чёт, чёт ± нечёт = нечёт; сумма нескольких чисел чётна тогда и только тогда, когда нечётных слагаемых чётное число. Чередование: если что-то на каждом шаге переходит между двумя состояниями (цвет, направление, лево–право), то состояние после $n$ шагов зависит от чётности $n$; например, замкнутая цепь из нечётного числа шестерёнок вращаться не может. Инвариант — величина, не меняющаяся при разрешённых операциях (сумма, её чётность, остаток, произведение). Метод: 1) запишите операцию; 2) найдите, что после неё не меняется; 3) сравните инвариант в начале и в цели — если не совпадает, цель недостижима, если совпадает, ответ находится из инварианта. Образец: на доске написаны числа $1, 2, \\dots, 10$. За ход стирают два числа и записывают их сумму. Какое число останется в конце? Сумма чисел на каждом ходу не меняется — инвариант. В начале $1+2+\\dots+10=55$, значит, в конце останется $55$ — в каком бы порядке ни действовать. Если записывать разность, сумма меняется на чётное число ($a-b$ вместо $a+b$, разница $2b$), т.е. инвариантна чётность суммы: $55$ нечётно, поэтому в конце не может остаться $0$. Другой инвариант: если вместо $a, b$ писать $ab+a+b$, сохраняется произведение $(a+1)(b+1)$. Двойной подсчёт: если каждый из $n$ человек пожал руку ровно $d$ другим, рукопожатий $\\frac{nd}{2}$ — каждое считается дважды, поэтому $nd$ обязано быть чётным. Типичные ошибки: проверить несколько примеров и заключить «так всегда»; выбрать в качестве инварианта меняющуюся величину; считать рукопожатия дважды.`,
    `Many olympiad problems rest on the idea "find what does not change". Parity rules: even ± even = even, odd ± odd = even, even ± odd = odd; a sum is even exactly when the number of odd terms is even. Alternation: if something switches between two states at every step (colour, direction, left–right), the state after $n$ steps depends on the parity of $n$; for example, a closed chain of an odd number of gears cannot turn. An invariant is a quantity unchanged by the allowed moves (a sum, its parity, a remainder, a product). Method: 1) write down the move; 2) find what stays the same after it; 3) compare the invariant at the start and at the goal — if they differ the goal is impossible, if they agree the answer follows from the invariant. Model problem: the numbers $1, 2, \\dots, 10$ are on a board. A move erases two numbers and writes their sum. What number is left at the end? The sum of the numbers never changes — an invariant. At the start $1+2+\\dots+10=55$, so $55$ is left at the end, whatever the order. If the difference is written instead, the sum changes by an even number ($a-b$ instead of $a+b$ differs by $2b$), so the parity of the sum is invariant: $55$ is odd, so $0$ can never be left. Another invariant: writing $ab+a+b$ instead of $a, b$ keeps the product of all $(x+1)$, because $(a+1)(b+1)=ab+a+b+1$. Double counting: if each of $n$ people shook hands with exactly $d$ others, there were $\\frac{nd}{2}$ handshakes — each is counted twice, so $nd$ must be even. Typical mistakes: trying a few examples and concluding "it is always so"; choosing a quantity that changes as the invariant; counting handshakes twice.`,
  ),
  templates: {
    easy: (r) => {
      const n = r.int(5, 20);
      const Ssum = (n * (n + 1)) / 2;
      const kind = r.int(0, 2);
      const c = r.int(1, 5);
      const [opUz, opRu, opEn, final, opPy, inv] =
        kind === 0
          ? ([
              "ularning yig'indisi",
              'их сумму',
              'their sum',
              Ssum,
              'u+v',
              T(
                "Sonlar yig'indisi o'zgarmaydi",
                'Сумма чисел не меняется',
                'The sum of the numbers does not change',
              ),
            ] as const)
          : kind === 1
            ? ([
                `ularning yig'indisidan ${c} kam son`,
                `их сумму, уменьшенную на ${c}`,
                `their sum minus ${c}`,
                Ssum - c * (n - 1),
                `u+v-${c}`,
                T(
                  `Har qadamda yig'indi ${c} ga kamayadi, sonlar soni esa 1 ga`,
                  `На каждом ходу сумма уменьшается на ${c}, а количество чисел — на 1`,
                  `Each move lowers the sum by ${c} and the count of numbers by 1`,
                ),
              ] as const)
            : ([
                `ularning yig'indisidan ${c} ko'p son`,
                `их сумму, увеличенную на ${c}`,
                `their sum plus ${c}`,
                Ssum + c * (n - 1),
                `u+v+${c}`,
                T(
                  `Har qadamda yig'indi ${c} ga ortadi, sonlar soni esa 1 ga kamayadi`,
                  `На каждом ходу сумма растёт на ${c}, а количество чисел уменьшается на 1`,
                  `Each move raises the sum by ${c} and lowers the count of numbers by 1`,
                ),
              ] as const);
      const steps = [
        T(
          `${inv.uz}${kind ? '' : ' — bu invariant'}. Boshlang'ich yig'indi: $1 + 2 + \\dots + ${n} = \\frac{${n}\\cdot ${n + 1}}{2} = ${Ssum}$.`,
          `${inv.ru}${kind ? '' : ' — это инвариант'}. Начальная сумма: $1 + 2 + \\dots + ${n} = \\frac{${n}\\cdot ${n + 1}}{2} = ${Ssum}$.`,
          `${inv.en}${kind ? '' : ' — it is an invariant'}. The starting sum: $1 + 2 + \\dots + ${n} = \\frac{${n}\\cdot ${n + 1}}{2} = ${Ssum}$.`,
        ),
      ];
      if (kind)
        steps.push(
          T(
            `Bitta son qolguncha $${n} - 1 = ${n - 1}$ qadam bajariladi, ya'ni «yig'indi ${kind === 1 ? '−' : '+'} ${c}·(qadamlar soni)» o'zgarmaydi.`,
            `До одного числа выполняется $${n} - 1 = ${n - 1}$ ходов, так что «сумма ${kind === 1 ? '−' : '+'} ${c}·(число ходов)» постоянна.`,
            `It takes $${n} - 1 = ${n - 1}$ moves to reach one number, so "sum ${kind === 1 ? '−' : '+'} ${c}·(moves)" is fixed.`,
          ),
          S(`$${Ssum} ${kind === 1 ? '-' : '+'} ${c}\\cdot ${n - 1} = ${final}$`),
        );
      steps.push(
        T(
          `Javob amallar tartibiga bog'liq emas: $${final}$.`,
          `Ответ не зависит от порядка действий: $${final}$.`,
          `The answer does not depend on the order: $${final}$.`,
        ),
      );
      return num(
        T(
          `Taxtada $1, 2, \\dots, ${n}$ sonlari yozilgan. Har qadamda ixtiyoriy ikki son o'chirilib, o'rniga ${opUz} yoziladi. Taxtada bitta son qolguncha shunday davom etiladi. Qaysi son qoladi?`,
          `На доске написаны числа $1, 2, \\dots, ${n}$. За ход стирают любые два числа и записывают вместо них ${opRu}. Так продолжают, пока не останется одно число. Какое число останется?`,
          `The numbers $1, 2, \\dots, ${n}$ are written on a board. A move erases any two numbers and writes ${opEn} instead. This goes on until one number is left. Which number is it?`,
        ),
        final,
        steps,
        [
          T(
            "Bitta qadamda taxtadagi sonlar yig'indisi qanday o'zgaradi?",
            'Как меняется сумма чисел на доске за один ход?',
            'How does the sum of the numbers change in one move?',
          ),
          T(
            `Nechta qadam bajariladi? Sonlar soni har safar 1 ga kamayadi.`,
            'Сколько ходов будет сделано? Количество чисел каждый раз уменьшается на 1.',
            'How many moves are made? The count of numbers drops by 1 each time.',
          ),
          S(`$1 + 2 + \\dots + ${n}$`),
        ],
        foldPy(range(1, n), opPy),
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const n = r.int(5, 24);
        let d = r.int(2, Math.min(9, n - 1));
        if ((n * d) % 2) d--;
        const ctx = r.int(0, 1);
        return num(
          ctx === 0
            ? T(
                `Uchrashuvda ${n} kishi qatnashdi va ularning har biri boshqalardan aynan ${d} kishi bilan qo'l berib ko'rishdi. Jami nechta qo'l berish bo'lgan?`,
                `На встрече было ${n} ${ruN(n, ['человек', 'человека', 'человек'])}, и каждый пожал руку ровно ${d} другим. Сколько всего было рукопожатий?`,
                `${n} people met and each shook hands with exactly ${d} of the others. How many handshakes were there in total?`,
              )
            : T(
                `Turnirda ${n} ta jamoa qatnashdi va har bir jamoa aynan ${d} ta o'yin o'tkazdi (har o'yinda ikki jamoa). Jami nechta o'yin bo'lgan?`,
                `В турнире ${n % 10 === 1 && n % 100 !== 11 ? 'участвовала' : 'участвовали'} ${n} ${ruN(n, ['команда', 'команды', 'команд'])}, и каждая сыграла ровно ${d} ${ruN(d, ['матч', 'матча', 'матчей'])} (в каждом матче две команды). Сколько всего было матчей?`,
                `${n} teams took part in a tournament and each played exactly ${d} games (two teams per game). How many games were played in total?`,
              ),
          (n * d) / 2,
          [
            T(
              `Har bir ishtirokchi bo'yicha sanaymiz: $${n}\\cdot ${d} = ${n * d}$.`,
              `Считаем по участникам: $${n}\\cdot ${d} = ${n * d}$.`,
              `Count by participants: $${n}\\cdot ${d} = ${n * d}$.`,
            ),
            T(
              `Har bir ${ctx === 0 ? "qo'l berish" : "o'yin"} ikki ishtirokchida sanaldi — ikki marta: $${n * d} : 2 = ${(n * d) / 2}$.`,
              `${ctx === 0 ? 'Каждое рукопожатие посчитано' : 'Каждый матч посчитан'} у двух участников — дважды: $${n * d} : 2 = ${(n * d) / 2}$.`,
              `Each ${ctx === 0 ? 'handshake' : 'game'} was counted for both participants — twice: $${n * d} : 2 = ${(n * d) / 2}$.`,
            ),
            T(
              `Shu sababli $n\\cdot d$ doim juft; agar $n$ va $d$ ikkalasi toq bo'lsa, bunday holat mumkin emas.`,
              `Поэтому $n\\cdot d$ всегда чётно; при нечётных $n$ и $d$ такое невозможно.`,
              `That is why $n\\cdot d$ is always even; with $n$ and $d$ both odd it is impossible.`,
            ),
          ],
          [
            T(
              `Har bir ishtirokchi nechtada qatnashgan? Hammasini qo'shing.`,
              'Сколько раз участвовал каждый? Сложите по всем участникам.',
              'How many does each participant take part in? Add over everyone.',
            ),
            T(
              `Bunda har bir ${ctx === 0 ? "qo'l berish" : "o'yin"} necha marta sanaladi?`,
              `Сколько раз при этом считается ${ctx === 0 ? 'каждое рукопожатие' : 'каждый матч'}?`,
              `How many times is each ${ctx === 0 ? 'handshake' : 'game'} counted then?`,
            ),
            S(`$${n}\\cdot ${d} : 2$`),
          ],
          `${n}*${d}/2`,
        );
      }
      const n = r.int(5, 16);
      const L = r.pick([1, 2, 3]);
      const askPos = r.int(0, 1) === 1;
      const total = n + 1;
      const pos = Math.floor((n + 1) / 2);
      const ans = askPos ? pos : total;
      const list = range(-n, n).join(',');
      return num(
        T(
          `Chigirtka son o'qining $0$ nuqtasidan chiqib, ${n} marta sakradi; har bir sakrash uzunligi ${L} ga teng, chapga yoki o'ngga. Oxirgi sakrashdan keyin u ${askPos ? 'nechta turli musbat' : 'nechta turli'} nuqtada bo'lishi mumkin?`,
          `Кузнечик стартует из точки $0$ числовой прямой и делает ${n} прыжков длины ${L} влево или вправо. В скольких различных ${askPos ? 'положительных ' : ''}точках он может оказаться после последнего прыжка?`,
          `A grasshopper starts at $0$ on the number line and makes ${n} jumps of length ${L}, each to the left or right. At how many different ${askPos ? 'positive ' : ''}points can it be after the last jump?`,
        ),
        ans,
        [
          T(
            `Agar $k$ ta sakrash o'ngga bo'lsa, oxirgi nuqta $${L === 1 ? '' : `${L}\\cdot `}(k - (${n} - k)) = ${L === 1 ? '' : `${L}\\cdot `}(2k - ${n})$. Demak, $2k - ${n}$ ning juft-toqligi ${n} niki bilan bir xil.`,
            `Если вправо $k$ прыжков, конечная точка $${L === 1 ? '' : `${L}\\cdot `}(k - (${n} - k)) = ${L === 1 ? '' : `${L}\\cdot `}(2k - ${n})$. Значит, чётность $2k - ${n}$ совпадает с чётностью ${n}.`,
            `With $k$ jumps to the right, the end point is $${L === 1 ? '' : `${L}\\cdot `}(k - (${n} - k)) = ${L === 1 ? '' : `${L}\\cdot `}(2k - ${n})$. So $2k - ${n}$ has the same parity as ${n}.`,
          ),
          T(
            `$k = 0, 1, \\dots, ${n}$ — jami $${n + 1}$ ta nuqta: $2k - ${n}$ soni $-${n}$ dan $${n}$ gacha ${n % 2 ? 'toq' : 'juft'} qiymatlarni oladi.`,
            `$k = 0, 1, \\dots, ${n}$ — всего $${n + 1}$ точек: $2k - ${n}$ принимает ${n % 2 ? 'нечётные' : 'чётные'} значения от $-${n}$ до $${n}$.`,
            `$k = 0, 1, \\dots, ${n}$ — $${n + 1}$ points in all: $2k - ${n}$ takes the ${n % 2 ? 'odd' : 'even'} values from $-${n}$ to $${n}$.`,
          ),
          ...(askPos
            ? [
                T(
                  `Musbatlari: $2k - ${n} > 0$, ya'ni $k > ${n / 2}$ — jami $${pos}$ ta.`,
                  `Положительные: $2k - ${n} > 0$, т.е. $k > ${n / 2}$ — всего $${pos}$.`,
                  `Positive ones: $2k - ${n} > 0$, i.e. $k > ${n / 2}$ — $${pos}$ of them.`,
                ),
              ]
            : []),
        ],
        [
          T(
            "Har bir sakrash koordinatani bir xil qadamga o'zgartiradi. Oxirgi nuqta juftmi yoki toqmi (qadam birligida)?",
            'Каждый прыжок меняет координату на один шаг. Какой чётности конечная точка (в шагах)?',
            'Each jump changes the position by one step. What parity does the end point have (in steps)?',
          ),
          T(
            "O'ngga sakrashlar sonini $k$ deb oling va oxirgi nuqtani $k$ orqali yozing.",
            'Обозначьте число прыжков вправо через $k$ и выразите конечную точку.',
            'Let $k$ be the number of jumps to the right and write the end point in terms of $k$.',
          ),
          S(`$2k - ${n}$`),
        ],
        askPos
          ? `[p > 0 and floor(Rational(p + ${n}, 2))*2 == p + ${n} for p in [${list}]].count(True)`
          : `[floor(Rational(p + ${n}, 2))*2 == p + ${n} for p in [${list}]].count(True)`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const cnt = r.int(3, 5);
        const nums = Array.from({ length: cnt }, () => r.int(1, 6)).sort((a, b) => a - b);
        const prod = nums.reduce((p, v) => p * (v + 1), 1);
        return num(
          T(
            `Taxtada $${nums.join(', ')}$ sonlari yozilgan. Har qadamda ikki son $a$ va $b$ o'chirilib, o'rniga $ab + a + b$ yoziladi. Bitta son qolganda u nechaga teng bo'ladi?`,
            `На доске написаны числа $${nums.join(', ')}$. За ход стирают два числа $a$ и $b$ и записывают $ab + a + b$. Чему будет равно последнее оставшееся число?`,
            `The numbers $${nums.join(', ')}$ are on a board. A move erases two numbers $a$ and $b$ and writes $ab + a + b$. What is the last number left?`,
          ),
          prod - 1,
          [
            T(
              "Invariant izlaymiz: $ab + a + b + 1 = (a + 1)(b + 1)$. Demak, barcha sonlarga 1 qo'shib ko'paytirsak, ko'paytma o'zgarmaydi.",
              'Ищем инвариант: $ab + a + b + 1 = (a + 1)(b + 1)$. Значит, произведение всех чисел, увеличенных на 1, не меняется.',
              'Look for an invariant: $ab + a + b + 1 = (a + 1)(b + 1)$. So the product of all the numbers plus 1 does not change.',
            ),
            S(`$${nums.map((v) => v + 1).join('\\cdot ')} = ${prod}$`),
            T(
              `Oxirida bitta son $z$: $z + 1 = ${prod}$, $z = ${prod - 1}$ (tartibga bog'liq emas).`,
              `В конце одно число $z$: $z + 1 = ${prod}$, $z = ${prod - 1}$ (порядок не важен).`,
              `At the end there is one number $z$: $z + 1 = ${prod}$, $z = ${prod - 1}$ (the order does not matter).`,
            ),
          ],
          [
            T(
              "Ifodaga 1 qo'shib ko'ring: $ab + a + b + 1$ ni ko'paytuvchilarga ajratish mumkinmi?",
              'Прибавьте 1: можно ли разложить $ab + a + b + 1$ на множители?',
              'Add 1: can $ab + a + b + 1$ be factored?',
            ),
            T(
              "Qaysi kattalik har qadamda o'zgarmay qoladi?",
              'Какая величина не меняется на каждом ходу?',
              'Which quantity stays the same at every move?',
            ),
            S(`$${nums.map((v) => `(${v} + 1)`).join('')} - 1$`),
          ],
          foldPy(nums, 'u*v + u + v'),
        );
      }
      const pool = [2, 3, 4, 6, 12, 5, 10, 20];
      const cnt = r.int(3, 4);
      const nums = r
        .shuffle(pool)
        .slice(0, cnt)
        .sort((a, b) => a - b);
      let num0 = 0;
      let den0 = 1;
      for (const v of nums) {
        num0 = num0 * v + den0;
        den0 *= v;
        const g = gcd(num0, den0);
        num0 /= g;
        den0 /= g;
      }
      // final = 1 / (sum of 1/x) = den0 / num0
      const ansTex = frac(den0, num0);
      return num(
        T(
          `Taxtada $${nums.join(', ')}$ sonlari yozilgan. Har qadamda ikki son $a$ va $b$ o'chirilib, o'rniga $\\frac{ab}{a + b}$ yoziladi. Bitta son qolganda u nechaga teng bo'ladi?`,
          `На доске написаны числа $${nums.join(', ')}$. За ход стирают два числа $a$ и $b$ и записывают $\\frac{ab}{a + b}$. Чему будет равно последнее оставшееся число?`,
          `The numbers $${nums.join(', ')}$ are on a board. A move erases two numbers $a$ and $b$ and writes $\\frac{ab}{a + b}$. What is the last number left?`,
        ),
        den0 / num0,
        [
          T(
            "Invariant: $\\frac{a + b}{ab} = \\frac{1}{a} + \\frac{1}{b}$, ya'ni yangi sonning teskarisi teskarilar yig'indisiga teng. Demak, teskari sonlar yig'indisi o'zgarmaydi.",
            'Инвариант: $\\frac{a + b}{ab} = \\frac{1}{a} + \\frac{1}{b}$, т.е. обратное к новому числу равно сумме обратных. Значит, сумма обратных чисел не меняется.',
            'Invariant: $\\frac{a + b}{ab} = \\frac{1}{a} + \\frac{1}{b}$, so the reciprocal of the new number is the sum of the reciprocals. The sum of reciprocals does not change.',
          ),
          S(`$${nums.map((v) => `\\frac{1}{${v}}`).join(' + ')} = ${frac(num0, den0)}$`),
          T(
            `Oxirgi son $z$: $\\frac{1}{z} = ${frac(num0, den0)}$, $z = ${ansTex}$.`,
            `Последнее число $z$: $\\frac{1}{z} = ${frac(num0, den0)}$, $z = ${ansTex}$.`,
            `The last number $z$: $\\frac{1}{z} = ${frac(num0, den0)}$, $z = ${ansTex}$.`,
          ),
        ],
        [
          T(
            'Yangi sonning teskarisini yozing: $\\frac{a + b}{ab}$ ni soddalashtiring.',
            'Запишите число, обратное новому: упростите $\\frac{a + b}{ab}$.',
            'Write the reciprocal of the new number: simplify $\\frac{a + b}{ab}$.',
          ),
          T(
            "Qaysi yig'indi har qadamda saqlanadi?",
            'Какая сумма сохраняется на каждом ходу?',
            'Which sum is preserved at every move?',
          ),
          S(`$1 : (${nums.map((v) => `\\frac{1}{${v}}`).join(' + ')})$`),
        ],
        foldPy(nums, 'u*v/(u + v)'),
        fracPlain(den0, num0),
      );
    },
  },
};

/* =====================================================================
 * Word problems by equations (grade 7)
 * ===================================================================== */
const wordEquations: SkillDef = {
  id: 'g7-word-equations',
  title: T(
    'Matnli masalalarni tenglama tuzib yechish',
    'Решение текстовых задач с помощью уравнений',
    'Solving word problems with equations',
  ),
  theory: T(
    `Tenglama tuzib yechish — arifmetik usul qiyin bo'lganda universal yo'l. Reja: 1) noma'lumni tanlang va belgilang ($x$ — odatda so'ralgan kattalik yoki eng kichigi), birligini yozing; 2) qolgan kattaliklarni $x$ orqali ifodalang — buning uchun harakat, ish, narx jadvali juda qulay (qatorlar — ishtirokchilar, ustunlar — $v, t, s$ yoki $p, t, A$); 3) bir kattalikni ikki xil ifodalab, ularni tenglang — bu tenglama («masofalar teng», «jami ish $1$ ga teng», «yig'indi berilgan»); 4) tenglamani yeching; 5) ildizni ma'no bo'yicha tekshiring (natural, musbat, shartga mos) va savolga javob bering. Namunaviy masala: kater oqim bo'yicha $3$ soatda o'tgan masofani oqimga qarshi $4$ soatda o'tadi. Oqim tezligi $2$ km/soat. Katerning o'z tezligini toping. $x$ km/soat — o'z tezligi. Jadval: oqim bo'yicha — $x+2$ | $3$ | $3(x+2)$; oqimga qarshi — $x-2$ | $4$ | $4(x-2)$. Masofalar teng: $3(x+2)=4(x-2)$, $3x+6=4x-8$, $x=14$. Tekshirish: $3\\cdot16=48$, $4\\cdot12=48$ ✓. Ish masalalarida butun ish $1$ deb olinadi: hovuzni birinchi quvur $a$ soatda to'ldirsa, uning unumdorligi $\\frac1a$; birgalikda $\\frac1a+\\frac1b$. Aralashma masalalarida modda miqdori saqlanadi: $m$ kg eritmadagi $p\\%$ tuz — $\\frac{p}{100}m$ kg, suv qo'shilsa ham tuz o'zgarmaydi. Tipik xatolar: $x$ nimani bildirishini yozmaslik; birliklarni (minut va soat) aralashtirish; tenglamani yechib, savolda boshqa kattalik so'ralganini unutish; ma'nosiz ildizni (manfiy tezlik, kasr son odamlar) javobga qoldirish.`,
    `Составление уравнения — универсальный путь, когда арифметический способ труден. План: 1) выберите и обозначьте неизвестное ($x$ — обычно искомая величина или наименьшая), укажите единицы; 2) выразите остальные величины через $x$ — для этого очень удобна таблица движения, работы, цены (строки — участники, столбцы — $v, t, s$ или $p, t, A$); 3) выразите одну величину двумя способами и приравняйте — это уравнение («расстояния равны», «вся работа равна $1$», «сумма известна»); 4) решите уравнение; 5) проверьте корень по смыслу (натуральный, положительный, удовлетворяет условию) и ответьте на вопрос. Образец: катер за $3$ ч по течению проходит то же расстояние, что за $4$ ч против течения. Скорость течения $2$ км/ч. Найдите собственную скорость катера. $x$ км/ч — собственная скорость. Таблица: по течению — $x+2$ | $3$ | $3(x+2)$; против — $x-2$ | $4$ | $4(x-2)$. Расстояния равны: $3(x+2)=4(x-2)$, $3x+6=4x-8$, $x=14$. Проверка: $3\\cdot16=48$, $4\\cdot12=48$ ✓. В задачах на работу всю работу принимают за $1$: если первая труба наполняет бассейн за $a$ ч, её производительность $\\frac1a$; вместе $\\frac1a+\\frac1b$. В задачах на смеси сохраняется количество вещества: в $m$ кг $p\\%$-го раствора $\\frac{p}{100}m$ кг соли, и при доливании воды соль не меняется. Типичные ошибки: не записать, что обозначает $x$; смешивать единицы (минуты и часы); решив уравнение, забыть, что спрашивали другую величину; оставить в ответе бессмысленный корень (отрицательную скорость, дробное число людей).`,
    `Setting up an equation is the universal route when arithmetic gets hard. Plan: 1) choose and name the unknown ($x$ — usually the quantity asked for or the smallest one) with its unit; 2) express the other quantities through $x$ — a motion / work / price table is ideal for this (rows — participants, columns — $v, t, s$ or $p, t, A$); 3) express one quantity in two ways and set them equal — that is the equation ("the distances are equal", "the whole job is $1$", "the sum is given"); 4) solve it; 5) check the root for meaning (natural, positive, fits the condition) and answer the question asked. Model problem: a boat covers in $3$ h downstream the same distance as in $4$ h upstream. The current is $2$ km/h. Find the boat's own speed. Let $x$ km/h be its own speed. Table: downstream — $x+2$ | $3$ | $3(x+2)$; upstream — $x-2$ | $4$ | $4(x-2)$. The distances are equal: $3(x+2)=4(x-2)$, $3x+6=4x-8$, $x=14$. Check: $3\\cdot16=48$, $4\\cdot12=48$ ✓. In work problems the whole job is $1$: if pipe one fills a pool in $a$ h, its rate is $\\frac1a$; together $\\frac1a+\\frac1b$. In mixture problems the amount of the substance is conserved: $m$ kg of a $p\\%$ solution contain $\\frac{p}{100}m$ kg of salt, and adding water does not change the salt. Typical mistakes: not writing what $x$ stands for; mixing units (minutes and hours); solving the equation and forgetting that a different quantity was asked; leaving a meaningless root (negative speed, a fraction of a person) in the answer.`,
  ),
  templates: {
    easy: (r) => {
      if (r.int(0, 1) === 0) {
        const a = r.int(4, 9);
        const b = r.int(2, a - 1);
        const n = r.int(8, 20);
        const x0 = r.int(1, n - 1);
        const T0 = a * x0 + b * (n - x0);
        return num(
          T(
            `Do'kondan jami ${n} ta buyum: ${a} ming so'mdan daftarlar va ${b} ming so'mdan ruchkalar sotib olindi, hammasi ${T0} ming so'm. Nechta daftar olingan? Tenglama tuzing.`,
            `В магазине купили всего ${n} предметов: тетради по ${a} тыс. сум и ручки по ${b} тыс. сум, всего на ${T0} тыс. сум. Сколько купили тетрадей? Составьте уравнение.`,
            `${n} items were bought in all: notebooks at ${a} thousand sum and pens at ${b} thousand sum, for ${T0} thousand sum. How many notebooks were bought? Set up an equation.`,
          ),
          x0,
          [
            T(
              `$x$ — daftarlar soni, unda ruchkalar $${n} - x$. Qiymatlar: $${a}x$ va $${b}(${n} - x)$.`,
              `$x$ — число тетрадей, тогда ручек $${n} - x$. Стоимости: $${a}x$ и $${b}(${n} - x)$.`,
              `Let $x$ be the number of notebooks; then there are $${n} - x$ pens. Costs: $${a}x$ and $${b}(${n} - x)$.`,
            ),
            S(`$${a}x + ${b}(${n} - x) = ${T0}$, $${cv(a - b, 'x')} = ${T0 - b * n}$, $x = ${x0}$`),
            T(
              `Tekshirish: $${a}\\cdot ${x0} + ${b}\\cdot ${n - x0} = ${T0}$ ✓.`,
              `Проверка: $${a}\\cdot ${x0} + ${b}\\cdot ${n - x0} = ${T0}$ ✓.`,
              `Check: $${a}\\cdot ${x0} + ${b}\\cdot ${n - x0} = ${T0}$ ✓.`,
            ),
          ],
          [
            T(
              'Daftarlar sonini $x$ deb oling. Ruchkalar soni qanday ifodalanadi?',
              'Обозначьте число тетрадей через $x$. Как выразить число ручек?',
              'Let the number of notebooks be $x$. How do you write the number of pens?',
            ),
            T(
              "Jami qiymatni ikki qismdan yig'ib, berilgan songa tenglang.",
              'Сложите стоимости двух частей и приравняйте к данной сумме.',
              'Add the costs of the two parts and set equal to the total.',
            ),
            S(`$${a}x + ${b}(${n} - x) = ${T0}$`),
          ],
          `solve(Eq(${a}*x + ${b}*(${n} - x), ${T0}), x)[0]`,
        );
      }
      let s = 8;
      let x0 = 4;
      let k = 3;
      let F = 32;
      for (let i = 0; i < 100; i++) {
        s = r.int(3, 14);
        x0 = r.int(1, 12);
        k = r.int(2, 4);
        F = k * (s + x0) - x0;
        if (F - s >= 20 && F <= 60) break;
      }
      if (F - s < 20 || F > 60) [s, x0, k, F] = [8, 4, 3, 32];
      return num(
        T(
          `Otasi ${F} yoshda, o'g'li ${s} yoshda. Necha yildan keyin otasi o'g'lidan ${k} marta katta bo'ladi?`,
          `Отцу ${F} ${ruN(F, ['год', 'года', 'лет'])}, сыну ${s} ${ruN(s, ['год', 'года', 'лет'])}. Через сколько лет отец будет старше сына в ${k} ${ruN(k, ['раз', 'раза', 'раз'])}?`,
          `A father is ${F} and his son is ${s}. In how many years will the father be ${k} times as old as the son?`,
        ),
        x0,
        [
          T(
            `$x$ yildan keyin: otasi $${F} + x$, o'g'li $${s} + x$ yoshda.`,
            `Через $x$ лет отцу $${F} + x$, сыну $${s} + x$.`,
            `In $x$ years the father is $${F} + x$ and the son $${s} + x$.`,
          ),
          S(`$${F} + x = ${k}(${s} + x)$, $${F} - ${k * s} = ${cv(k - 1, 'x')}$, $x = ${x0}$`),
          T(
            `Tekshirish: $${F + x0} = ${k}\\cdot ${s + x0}$ ✓.`,
            `Проверка: $${F + x0} = ${k}\\cdot ${s + x0}$ ✓.`,
            `Check: $${F + x0} = ${k}\\cdot ${s + x0}$ ✓.`,
          ),
        ],
        [
          T(
            "Yillar sonini $x$ deb oling: o'shanda har biri necha yoshda bo'ladi?",
            'Обозначьте число лет через $x$: сколько тогда будет каждому?',
            'Let the number of years be $x$: how old will each be then?',
          ),
          T(
            '«$k$ marta katta» shartini tenglama qilib yozing.',
            'Запишите условие «в $k$ раз старше» уравнением.',
            'Write "$k$ times as old" as an equation.',
          ),
          S(`$${F} + x = ${k}(${s} + x)$`),
        ],
        `solve(Eq(${F} + x, ${k}*(${s} + x)), x)[0]`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const u = r.int(1, 4);
        const t1 = r.int(2, 6);
        const t2 = t1 + r.int(1, 2);
        let v = (u * (t1 + t2)) / (t2 - t1);
        let uu = u;
        if (!Number.isInteger(v)) {
          uu = 2 * u;
          v = (uu * (t1 + t2)) / (t2 - t1);
        }
        return num(
          T(
            `Kater oqim bo'yicha ${t1} soatda o'tgan masofani oqimga qarshi ${t2} soatda o'tadi. Daryo oqimining tezligi ${uu} km/soat. Katerning o'z tezligini toping (km/soat).`,
            `Катер за ${t1} ч по течению проходит то же расстояние, что за ${t2} ч против течения. Скорость течения ${uu} км/ч. Найдите собственную скорость катера (км/ч).`,
            `A boat covers in ${t1} h downstream the same distance as in ${t2} h upstream. The current is ${uu} km/h. Find the boat's own speed (km/h).`,
          ),
          v,
          [
            T(
              `$x$ — o'z tezligi. Jadval: oqim bo'yicha $x + ${uu}$ | ${t1} | $${t1}(x + ${uu})$; qarshi $x - ${uu}$ | ${t2} | $${t2}(x - ${uu})$.`,
              `$x$ — собственная скорость. Таблица: по течению $x + ${uu}$ | ${t1} | $${t1}(x + ${uu})$; против $x - ${uu}$ | ${t2} | $${t2}(x - ${uu})$.`,
              `$x$ — own speed. Table: downstream $x + ${uu}$ | ${t1} | $${t1}(x + ${uu})$; upstream $x - ${uu}$ | ${t2} | $${t2}(x - ${uu})$.`,
            ),
            T(
              `Masofalar teng: $${t1}(x + ${uu}) = ${t2}(x - ${uu})$, $${t1 * uu + t2 * uu} = ${t2 - t1 === 1 ? '' : t2 - t1}x$, $x = ${v}$.`,
              `Расстояния равны: $${t1}(x + ${uu}) = ${t2}(x - ${uu})$, $${t1 * uu + t2 * uu} = ${t2 - t1 === 1 ? '' : t2 - t1}x$, $x = ${v}$.`,
              `The distances are equal: $${t1}(x + ${uu}) = ${t2}(x - ${uu})$, $${t1 * uu + t2 * uu} = ${t2 - t1 === 1 ? '' : t2 - t1}x$, $x = ${v}$.`,
            ),
            T(
              `Tekshirish: $${t1}\\cdot ${v + uu} = ${t1 * (v + uu)}$, $${t2}\\cdot ${v - uu} = ${t2 * (v - uu)}$ ✓.`,
              `Проверка: $${t1}\\cdot ${v + uu} = ${t1 * (v + uu)}$, $${t2}\\cdot ${v - uu} = ${t2 * (v - uu)}$ ✓.`,
              `Check: $${t1}\\cdot ${v + uu} = ${t1 * (v + uu)}$, $${t2}\\cdot ${v - uu} = ${t2 * (v - uu)}$ ✓.`,
            ),
          ],
          [
            T(
              "O'z tezligini $x$ deb oling. Oqim bo'yicha va qarshi tezliklar qanday?",
              'Обозначьте собственную скорость через $x$. Каковы скорости по течению и против?',
              'Let the own speed be $x$. What are the speeds downstream and upstream?',
            ),
            T(
              'Qaysi kattalik ikkala qatorda bir xil? Shundan tenglama tuzing.',
              'Какая величина одинакова в обеих строках? Составьте из этого уравнение.',
              'Which quantity is the same in both rows? Build the equation from it.',
            ),
            S(`$${t1}(x + ${uu}) = ${t2}(x - ${uu})$`),
          ],
          `solve(Eq(${t1}*(x + ${uu}), ${t2}*(x - ${uu})), x)[0]`,
        );
      }
      let v1 = 60;
      let v2 = 40;
      let h = 1;
      let s = 120;
      for (let i = 0; i < 100; i++) {
        v2 = r.int(3, 7) * 10;
        v1 = v2 + r.pick([10, 15, 20, 30]);
        h = r.pick([1, 2]);
        s = (h * v1 * v2) / (v1 - v2);
        if (Number.isInteger(s) && s <= 600) break;
      }
      if (!Number.isInteger(s) || s > 600) [v1, v2, h, s] = [60, 40, 1, 120];
      return num(
        T(
          `A shahardan B shaharga bir vaqtda avtomobil ${v1} km/soat va avtobus ${v2} km/soat tezlik bilan yo'lga chiqdi. Avtomobil B ga avtobusdan ${h} soat oldin yetib keldi. A va B orasidagi masofani toping (km).`,
          `Из города A в город B одновременно выехали автомобиль со скоростью ${v1} км/ч и автобус со скоростью ${v2} км/ч. Автомобиль прибыл в B на ${h} ч раньше автобуса. Найдите расстояние между A и B (км).`,
          `A car at ${v1} km/h and a bus at ${v2} km/h left town A for town B at the same time. The car reached B ${h} h earlier than the bus. Find the distance from A to B (km).`,
        ),
        s,
        [
          T(
            `$x$ km — masofa. Jadval: avtomobil ${v1} | $\\frac{x}{${v1}}$ | $x$; avtobus ${v2} | $\\frac{x}{${v2}}$ | $x$.`,
            `$x$ км — расстояние. Таблица: автомобиль ${v1} | $\\frac{x}{${v1}}$ | $x$; автобус ${v2} | $\\frac{x}{${v2}}$ | $x$.`,
            `$x$ km — the distance. Table: car ${v1} | $\\frac{x}{${v1}}$ | $x$; bus ${v2} | $\\frac{x}{${v2}}$ | $x$.`,
          ),
          T(
            `Vaqtlar farqi: $\\frac{x}{${v2}} - \\frac{x}{${v1}} = ${h}$; ${(v1 * v2) / gcd(v1, v2)} ga ko'paytiramiz: $${cv((v1 * v2) / gcd(v1, v2) / v2, 'x')} - ${cv((v1 * v2) / gcd(v1, v2) / v1, 'x')} = ${(h * v1 * v2) / gcd(v1, v2)}$, $x = ${s}$.`,
            `Разность времён: $\\frac{x}{${v2}} - \\frac{x}{${v1}} = ${h}$; умножаем на ${(v1 * v2) / gcd(v1, v2)}: $${cv((v1 * v2) / gcd(v1, v2) / v2, 'x')} - ${cv((v1 * v2) / gcd(v1, v2) / v1, 'x')} = ${(h * v1 * v2) / gcd(v1, v2)}$, $x = ${s}$.`,
            `Difference of times: $\\frac{x}{${v2}} - \\frac{x}{${v1}} = ${h}$; multiply by ${(v1 * v2) / gcd(v1, v2)}: $${cv((v1 * v2) / gcd(v1, v2) / v2, 'x')} - ${cv((v1 * v2) / gcd(v1, v2) / v1, 'x')} = ${(h * v1 * v2) / gcd(v1, v2)}$, $x = ${s}$.`,
          ),
          T(
            `Tekshirish: $${s} : ${v2} - ${s} : ${v1} = ${s / v2} - ${s / v1} = ${h}$ ✓.`,
            `Проверка: $${s} : ${v2} - ${s} : ${v1} = ${s / v2} - ${s / v1} = ${h}$ ✓.`,
            `Check: $${s} : ${v2} - ${s} : ${v1} = ${s / v2} - ${s / v1} = ${h}$ ✓.`,
          ),
        ],
        [
          T(
            'Masofani $x$ deb oling va har bir transportning vaqtini $x$ orqali yozing.',
            'Обозначьте расстояние через $x$ и выразите время каждого.',
            'Let the distance be $x$ and write each travel time in terms of $x$.',
          ),
          T(
            'Qaysi vaqt katta va qanchaga? Shu farqdan tenglama tuzing.',
            'Какое время больше и на сколько? Из этой разности составьте уравнение.',
            'Which time is longer and by how much? Build the equation from that difference.',
          ),
          S(`$\\frac{x}{${v2}} - \\frac{x}{${v1}} = ${h}$`),
        ],
        `solve(Eq(x/${v2} - x/${v1}, ${h}), x)[0]`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        let a = 6;
        let b = 3;
        let t = 2;
        let y = 2;
        for (let i = 0; i < 200; i++) {
          a = r.int(4, 15);
          b = r.int(2, 12);
          t = r.int(1, a - 1);
          y = ((a - t) * b) / (a + b);
          if (a !== b && Number.isInteger(y) && y > 0) break;
        }
        if (!Number.isInteger(y) || a === b) [a, b, t, y] = [6, 3, 2, 2];
        return num(
          T(
            `Hovuzni birinchi quvur ${a} soatda, ikkinchisi ${b} soatda to'ldiradi. Avval ${t} soat faqat birinchi quvur ishladi, so'ng ikkinchisi ham ochildi. Ikkala quvur birgalikda necha soat ishlab, hovuzni to'ldirdi?`,
            `Первая труба наполняет бассейн за ${a} ч, вторая — за ${b} ч. Сначала ${t} ч работала только первая труба, потом открыли и вторую. Сколько часов трубы работали вместе, чтобы наполнить бассейн?`,
            `Pipe 1 fills a pool in ${a} h, pipe 2 in ${b} h. First only pipe 1 ran for ${t} h, then pipe 2 was opened too. How many hours did the pipes run together to fill the pool?`,
          ),
          y,
          [
            T(
              `Butun ish — $1$. Unumdorliklar: $\\frac{1}{${a}}$ va $\\frac{1}{${b}}$. $x$ — birga ishlagan vaqt.`,
              `Вся работа — $1$. Производительности: $\\frac{1}{${a}}$ и $\\frac{1}{${b}}$. $x$ — время совместной работы.`,
              `The whole job is $1$. Rates: $\\frac{1}{${a}}$ and $\\frac{1}{${b}}$. Let $x$ be the time together.`,
            ),
            S(`$\\frac{${t}}{${a}} + x\\left(\\frac{1}{${a}} + \\frac{1}{${b}}\\right) = 1$`),
            T(
              `$x\\cdot \\frac{${a + b}}{${a * b}} = \\frac{${a - t}}{${a}}$, $x = \\frac{${a - t}\\cdot ${b}}{${a + b}} = ${y}$.`,
              `$x\\cdot \\frac{${a + b}}{${a * b}} = \\frac{${a - t}}{${a}}$, $x = \\frac{${a - t}\\cdot ${b}}{${a + b}} = ${y}$.`,
              `$x\\cdot \\frac{${a + b}}{${a * b}} = \\frac{${a - t}}{${a}}$, $x = \\frac{${a - t}\\cdot ${b}}{${a + b}} = ${y}$.`,
            ),
            T(
              `Tekshirish: birinchi quvur jami $${t + y}$ soat — $\\frac{${t + y}}{${a}}$, ikkinchisi $\\frac{${y}}{${b}}$; yig'indisi $1$ ✓.`,
              `Проверка: первая труба работала $${t + y}$ ч — $\\frac{${t + y}}{${a}}$, вторая $\\frac{${y}}{${b}}$; в сумме $1$ ✓.`,
              `Check: pipe 1 ran $${t + y}$ h — $\\frac{${t + y}}{${a}}$, pipe 2 $\\frac{${y}}{${b}}$; together $1$ ✓.`,
            ),
          ],
          [
            T(
              "Butun ishni 1 deb oling. Har bir quvur 1 soatda hovuzning qancha qismini to'ldiradi?",
              'Примите всю работу за 1. Какую часть бассейна наполняет каждая труба за 1 ч?',
              'Take the whole job as 1. What part of the pool does each pipe fill in 1 h?',
            ),
            T(
              "Birinchi quvur yolg'iz qancha ish bajardi? Qolgan ishni birgalikdagi unumdorlikka bo'ling.",
              'Какую часть сделала первая труба одна? Остаток разделите на совместную производительность.',
              'How much did pipe 1 do alone? Divide the rest by the joint rate.',
            ),
            S(`$\\frac{${t}}{${a}} + x\\left(\\frac{1}{${a}} + \\frac{1}{${b}}\\right) = 1$`),
          ],
          `solve(Eq(Rational(${t}, ${a}) + x*(Rational(1, ${a}) + Rational(1, ${b})), 1), x)[0]`,
        );
      }
      let m = 20;
      let p = 15;
      let q = 10;
      let w = 10;
      for (let i = 0; i < 200; i++) {
        m = r.int(1, 12) * 5;
        p = r.int(8, 30);
        q = r.int(4, p - 2);
        w = (m * (p - q)) / q;
        if (Number.isInteger(w) && w > 0 && w <= 200) break;
      }
      if (!Number.isInteger(w) || w <= 0 || w > 200) [m, p, q, w] = [20, 15, 10, 10];
      const salt = (m * p) / 100;
      const saltTex = String(salt).replace('.', '{,}');
      const saltEn = String(salt);
      return num(
        T(
          `${m} kg ${p}% li tuz eritmasi bor. Eritma ${q}% li bo'lishi uchun unga necha kg toza suv qo'shish kerak?`,
          `Имеется ${m} кг ${p}%-го раствора соли. Сколько килограммов чистой воды нужно добавить, чтобы раствор стал ${q}%-м?`,
          `There are ${m} kg of a ${p}% salt solution. How many kg of pure water must be added to make it a ${q}% solution?`,
        ),
        w,
        [
          T(
            `Tuz miqdori o'zgarmaydi: $${m}\\cdot ${p} : 100 = ${saltTex}$ kg. $x$ kg — qo'shiladigan suv, yangi massa $${m} + x$.`,
            `Масса соли не меняется: $${m}\\cdot ${p} : 100 = ${saltTex}$ кг. $x$ кг — добавляемая вода, новая масса $${m} + x$.`,
            `The amount of salt does not change: $${m}\\cdot ${p} : 100 = ${saltEn}$ kg. Let $x$ kg of water be added; the new mass is $${m} + x$.`,
          ),
          S(
            `$\\frac{${q}}{100}(${m} + x) = \\frac{${p}}{100}\\cdot ${m}$, $${q}(${m} + x) = ${m * p}$, $x = ${w}$`,
          ),
          T(
            `Tekshirish: $${saltTex} : ${m + w}\\cdot 100 = ${q}$% ✓.`,
            `Проверка: $${saltTex} : ${m + w}\\cdot 100 = ${q}$% ✓.`,
            `Check: $${saltEn} : ${m + w}\\cdot 100 = ${q}$% ✓.`,
          ),
        ],
        [
          T(
            "Suv qo'shilganda qaysi kattalik o'zgarmaydi?",
            'Какая величина не меняется при доливании воды?',
            'What stays the same when water is added?',
          ),
          T(
            'Tuz miqdorini eski va yangi eritma orqali ikki xil yozib, tenglang.',
            'Запишите массу соли через старый и новый раствор и приравняйте.',
            'Write the salt via the old and the new solution and set them equal.',
          ),
          S(`$\\frac{${q}}{100}(${m} + x) = \\frac{${p}}{100}\\cdot ${m}$`),
        ],
        `solve(Eq(Rational(${q}, 100)*(${m} + x), Rational(${p}, 100)*${m}), x)[0]`,
      );
    },
  },
};

/* =====================================================================
 * Systematic listing and casework (grade 7)
 * ===================================================================== */
const D10 = '[0,1,2,3,4,5,6,7,8,9]';
const D9 = '[1,2,3,4,5,6,7,8,9]';
const casework: SkillDef = {
  id: 'g7-casework',
  title: T(
    'Tartibli sanab chiqish va hollarga ajratish',
    'Систематический перебор и разбор случаев',
    'Systematic listing and casework',
  ),
  theory: T(
    `«Nechta?» degan savolga ishonchli javob berish uchun variantlarni tartib bilan sanab chiqamiz yoki ularni hollarga ajratamiz. Tartibli sanash: variantlarni biror qoida bo'yicha (o'sish tartibida, «lug'at» tartibida, daraxt ko'rinishida) yozamiz — shunda hech biri tushib qolmaydi va takrorlanmaydi. Hollarga ajratish: barcha variantlarni bir-biri bilan kesishmaydigan va birgalikda hammasini qamrab oladigan guruhlarga bo'lamiz, har bir guruhni alohida sanab, natijalarni qo'shamiz. Hollar odatda eng «qiyin» shart bo'yicha tanlanadi: birinchi raqam, oxirgi raqam (juftlik, 0 bo'lishi), eng katta tomon. Namunaviy masala: raqamlari yig'indisi $4$ ga teng nechta uch xonali son bor? Birinchi raqam bo'yicha hollar: $a=4$: $400$ — $1$ ta; $a=3$: $310, 301$ — $2$ ta; $a=2$: $220, 211, 202$ — $3$ ta; $a=1$: $130, 121, 112, 103$ — $4$ ta. Jami $1+2+3+4=10$. Ikkinchi namuna: $0, 1, 2, 3, 4$ raqamlaridan (takrorlamay) nechta uch xonali juft son tuzish mumkin? Oxirgi raqam bo'yicha: oxiri $0$ — birinchi raqam $4$ usul, o'rtasi $3$ usul: $12$; oxiri $2$ yoki $4$ — birinchi raqam $0$ emas va oxirgisidan farqli: $3$ usul, o'rtasi $3$ usul: $2\\cdot9=18$. Jami $30$. «$0$» alohida hol bo'lishiga e'tibor bering — u birinchi o'rinda tura olmaydi. Uchburchaklar soni: perimetri $P$ bo'lgan butun tomonli uchburchaklarni $a\\le b\\le c$ shartida, eng katta tomon $c$ bo'yicha sanaymiz ($a+b>c$). Tipik xatolar: hollar kesishib qolishi (ba'zi variantlar ikki marta sanaladi); biror holni unutish; $0$ ning birinchi o'rinda turishiga yo'l qo'yish; tartib muhim bo'lmaganda $a\\times b$ va $b\\times a$ ni alohida sanash.`,
    `Чтобы надёжно ответить на вопрос «сколько?», варианты перебирают по порядку или разбивают на случаи. Систематический перебор: варианты выписывают по правилу (по возрастанию, в «словарном» порядке, деревом) — тогда ни один не теряется и не повторяется. Разбор случаев: все варианты делят на непересекающиеся группы, вместе покрывающие все варианты, считают каждую группу отдельно и складывают результаты. Случаи обычно выбирают по самому «трудному» условию: первая цифра, последняя цифра (чётность, ноль), наибольшая сторона. Образец: сколько трёхзначных чисел с суммой цифр $4$? Случаи по первой цифре: $a=4$: $400$ — $1$; $a=3$: $310, 301$ — $2$; $a=2$: $220, 211, 202$ — $3$; $a=1$: $130, 121, 112, 103$ — $4$. Всего $1+2+3+4=10$. Второй образец: сколько трёхзначных чётных чисел можно составить из цифр $0, 1, 2, 3, 4$ без повторений? По последней цифре: последняя $0$ — первая цифра $4$ способа, средняя $3$: $12$; последняя $2$ или $4$ — первая не $0$ и не равна последней: $3$ способа, средняя $3$: $2\\cdot9=18$. Всего $30$. Обратите внимание: «$0$» — отдельный случай, он не может стоять первым. Число треугольников с целыми сторонами и периметром $P$ считают при $a\\le b\\le c$ по наибольшей стороне $c$ ($a+b>c$). Типичные ошибки: пересекающиеся случаи (варианты считаются дважды); забытый случай; ноль на первом месте; раздельный счёт $a\\times b$ и $b\\times a$, когда порядок не важен.`,
    `To answer "how many?" reliably, list the options in a fixed order or split them into cases. Systematic listing: write the options by a rule (increasing, in "dictionary" order, as a tree) so that none is lost or repeated. Casework: split all options into groups that do not overlap and together cover everything, count each group and add. Cases are usually chosen by the "hardest" condition: the first digit, the last digit (parity, zero), the largest side. Model problem: how many three-digit numbers have digit sum $4$? Cases by the first digit: $a=4$: $400$ — $1$; $a=3$: $310, 301$ — $2$; $a=2$: $220, 211, 202$ — $3$; $a=1$: $130, 121, 112, 103$ — $4$. In all $1+2+3+4=10$. Second model: how many even three-digit numbers can be made from the digits $0, 1, 2, 3, 4$ without repetition? By the last digit: last $0$ — $4$ choices for the first digit, $3$ for the middle: $12$; last $2$ or $4$ — the first digit is neither $0$ nor the last one: $3$ choices, middle $3$: $2\\cdot9=18$. In all $30$. Note that $0$ is a separate case — it cannot come first. Triangles with whole sides and perimeter $P$ are counted with $a\\le b\\le c$ by the largest side $c$ ($a+b>c$). Typical mistakes: overlapping cases (some options counted twice); a forgotten case; a zero in the first place; counting $a\\times b$ and $b\\times a$ separately when order does not matter.`,
  ),
  templates: {
    easy: (r) => {
      if (r.int(0, 1) === 0) {
        const k = r.int(2, 17);
        const cases: string[] = [];
        for (let a = 1; a <= 9; a++) if (k - a >= 0 && k - a <= 9) cases.push(`${a}${k - a}`);
        return num(
          T(
            `Raqamlari yig'indisi ${k} ga teng bo'lgan nechta ikki xonali son bor?`,
            `Сколько существует двузначных чисел, сумма цифр которых равна ${k}?`,
            `How many two-digit numbers have digit sum ${k}?`,
          ),
          cases.length,
          [
            T(
              `O'nliklar raqami $a$ bo'yicha tartib bilan: $a = 1, \\dots, 9$, birliklar $${k} - a$ esa $0$ dan $9$ gacha bo'lishi kerak.`,
              `По порядку по цифре десятков $a = 1, \\dots, 9$; цифра единиц $${k} - a$ должна быть от $0$ до $9$.`,
              `In order by the tens digit $a = 1, \\dots, 9$; the units digit $${k} - a$ must be from $0$ to $9$.`,
            ),
            S(`$${cases.join(', ')}$`),
            T(`Jami: ${cases.length} ta.`, `Всего: ${cases.length}.`, `In all: ${cases.length}.`),
          ],
          [
            T(
              "O'nliklar raqamini 1 dan boshlab tartib bilan tanlang.",
              'Перебирайте цифру десятков по порядку, начиная с 1.',
              'Go through the tens digit in order starting from 1.',
            ),
            T(
              "Birliklar raqami 9 dan katta bo'la olmaydi va manfiy ham bo'lmaydi.",
              'Цифра единиц не больше 9 и не отрицательна.',
              'The units digit is at most 9 and not negative.',
            ),
            S(`$a + b = ${k}$`),
          ],
          `[a + b == ${k} for a in ${D9} for b in ${D10}].count(True)`,
        );
      }
      const d = r.int(1, 8);
      const nums: string[] = [];
      for (let t = 1; t <= 9; t++) if (t - d >= 0) nums.push(`${t}${t - d}`);
      const sign = r.int(0, 1) === 0;
      return num(
        sign
          ? T(
              `O'nliklar raqami birliklar raqamidan ${d} ga katta bo'lgan nechta ikki xonali son bor?`,
              `Сколько существует двузначных чисел, у которых цифра десятков на ${d} больше цифры единиц?`,
              `How many two-digit numbers have a tens digit ${d} greater than the units digit?`,
            )
          : T(
              `Birliklar raqami o'nliklar raqamidan ${d} ga katta bo'lgan nechta ikki xonali son bor?`,
              `Сколько существует двузначных чисел, у которых цифра единиц на ${d} больше цифры десятков?`,
              `How many two-digit numbers have a units digit ${d} greater than the tens digit?`,
            ),
        sign ? nums.length : 9 - d,
        sign
          ? [
              T(
                `Birliklar raqami $b = 0, 1, \\dots$ bo'yicha sanaymiz, o'nliklar $b + ${d} \\le 9$.`,
                `Перебираем цифру единиц $b = 0, 1, \\dots$; десятки $b + ${d} \\le 9$.`,
                `Go through the units digit $b = 0, 1, \\dots$; the tens digit $b + ${d} \\le 9$.`,
              ),
              S(`$${nums.join(', ')}$`),
              T(`Jami: ${nums.length} ta.`, `Всего: ${nums.length}.`, `In all: ${nums.length}.`),
            ]
          : [
              T(
                `O'nliklar raqami $a \\ge 1$ (nol bo'lolmaydi), birliklar $a + ${d} \\le 9$, ya'ni $a \\le ${9 - d}$.`,
                `Цифра десятков $a \\ge 1$ (не ноль), единиц $a + ${d} \\le 9$, т.е. $a \\le ${9 - d}$.`,
                `The tens digit $a \\ge 1$ (not zero), the units $a + ${d} \\le 9$, so $a \\le ${9 - d}$.`,
              ),
              T(
                `$a = 1, \\dots, ${9 - d}$ — jami ${9 - d} ta.`,
                `$a = 1, \\dots, ${9 - d}$ — всего ${9 - d}.`,
                `$a = 1, \\dots, ${9 - d}$ — ${9 - d} in all.`,
              ),
            ],
        [
          T(
            "Bir raqamni tanlasangiz, ikkinchisi aniqlanadi. Qaysi raqamni tartib bilan o'zgartirish qulay?",
            'Выбрав одну цифру, вы определяете другую. Какую цифру удобно перебирать?',
            'Choosing one digit fixes the other. Which digit is convenient to go through?',
          ),
          T(
            "O'nliklar raqami 0 bo'la olmasligini unutmang.",
            'Не забудьте, что цифра десятков не может быть нулём.',
            'Remember that the tens digit cannot be zero.',
          ),
          S(sign ? `$a - b = ${d}$` : `$b - a = ${d}$`),
        ],
        sign
          ? `[a - b == ${d} for a in ${D9} for b in ${D10}].count(True)`
          : `[b - a == ${d} for a in ${D9} for b in ${D10}].count(True)`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const k = r.int(3, 9);
        const parts = range(1, k).map((a) => k - a + 1);
        const tot = parts.reduce((s, v) => s + v, 0);
        return num(
          T(
            `Raqamlari yig'indisi ${k} ga teng bo'lgan nechta uch xonali son bor? Birinchi raqam bo'yicha hollarga ajrating.`,
            `Сколько существует трёхзначных чисел с суммой цифр ${k}? Разберите случаи по первой цифре.`,
            `How many three-digit numbers have digit sum ${k}? Split into cases by the first digit.`,
          ),
          tot,
          [
            T(
              `Birinchi raqam $a = 1, \\dots, ${k}$. Qolgan ikki raqam yig'indisi $${k} - a$; ular uchun $${k} - a + 1$ ta variant (ikkinchi raqam $0, 1, \\dots, ${k} - a$).`,
              `Первая цифра $a = 1, \\dots, ${k}$. Сумма двух других $${k} - a$; для них $${k} - a + 1$ вариантов (вторая цифра $0, 1, \\dots, ${k} - a$).`,
              `The first digit $a = 1, \\dots, ${k}$. The other two add up to $${k} - a$, giving $${k} - a + 1$ options (the second digit $0, 1, \\dots, ${k} - a$).`,
            ),
            S(`$${parts.join(' + ')} = ${tot}$`),
          ],
          [
            T(
              `Birinchi raqam $a$ ni tanlang ($1$ dan $${k}$ gacha): qolgan ikki raqam yig'indisi $${k} - a$.`,
              `Выберите первую цифру $a$ (от $1$ до $${k}$): сумма двух остальных равна $${k} - a$.`,
              `Fix the first digit $a$ (from $1$ to $${k}$): the other two add up to $${k} - a$.`,
            ),
            T(
              `Yig'indisi $m$ bo'lgan raqamlar juftlari ($0$ dan boshlab) $m + 1$ ta; masalan $a = 1$ da $${k}$ ta.`,
              `Пар цифр (начиная с $0$) с суммой $m$ ровно $m + 1$; например, при $a = 1$ их $${k}$.`,
              `There are $m + 1$ digit pairs (starting from $0$) adding up to $m$; e.g. for $a = 1$ there are $${k}$.`,
            ),
            T(
              `Hollarni qo'shing: $${parts.join(' + ')}$.`,
              `Сложите по всем случаям: $${parts.join(' + ')}$.`,
              `Add over all cases: $${parts.join(' + ')}$.`,
            ),
          ],
          `[a + b + c == ${k} for a in ${D9} for b in ${D10} for c in ${D10}].count(True)`,
        );
      }
      const P = r.int(7, 24);
      const rows: string[] = [];
      let cnt = 0;
      for (let c = Math.ceil(P / 3); c < P / 2; c++) {
        const ab: string[] = [];
        for (let a = 1; a <= c; a++) {
          const b = P - c - a;
          if (b >= a && b <= c && a + b > c) ab.push(`(${a}; ${b}; ${c})`);
        }
        if (ab.length) {
          rows.push(`c = ${c}: ${ab.join(', ')}`);
          cnt += ab.length;
        }
      }
      if (!cnt) return casework.templates.medium(r, 'medium');
      const L = range(1, Math.floor(P / 2)).join(',');
      const rowsEn = rows.map((x) => x.replace(/; /g, ', '));
      return num(
        T(
          `Tomonlari natural sonlar bo'lgan va perimetri ${P} ga teng nechta turli uchburchak bor? (Tomonlari bir xil bo'lgan uchburchaklar bitta hisoblanadi.)`,
          `Сколько существует различных треугольников с натуральными сторонами и периметром ${P}? (Треугольники с одинаковыми сторонами считаются одним.)`,
          `How many different triangles with whole-number sides have perimeter ${P}? (Triangles with the same sides count as one.)`,
        ),
        cnt,
        [
          T(
            `Tomonlarni $a \\le b \\le c$ deb tartiblaymiz. Shart: $a + b > c$, ya'ni $c < ${P} : 2$; va $c \\ge ${P} : 3$. Eng katta tomon $c$ bo'yicha hollar:`,
            `Упорядочим стороны: $a \\le b \\le c$. Условие $a + b > c$ даёт $c < ${P} : 2$, а $c \\ge ${P} : 3$. Случаи по наибольшей стороне $c$:`,
            `Order the sides $a \\le b \\le c$. The condition $a + b > c$ gives $c < ${P} : 2$, and $c \\ge ${P} : 3$. Cases by the largest side $c$:`,
          ),
          T(`$${rows.join('$; $')}$`, `$${rows.join('$; $')}$`, `$${rowsEn.join('$; $')}$`),
          T(`Jami: ${cnt} ta.`, `Всего: ${cnt}.`, `In all: ${cnt}.`),
        ],
        [
          T(
            "Tomonlarni o'sish tartibida yozing: $a \\le b \\le c$. Eng katta tomon qanday chegaralarda?",
            'Запишите стороны по возрастанию: $a \\le b \\le c$. В каких пределах наибольшая сторона?',
            'Write the sides in increasing order $a \\le b \\le c$. Between which bounds is the largest side?',
          ),
          T(
            "Uchburchak tengsizligi: ikki kichik tomon yig'indisi eng kattasidan katta.",
            'Неравенство треугольника: сумма двух меньших сторон больше наибольшей.',
            'Triangle inequality: the two shorter sides add up to more than the longest.',
          ),
          S(`$${Math.ceil(P / 3)} \\le c < ${P / 2}$`),
        ],
        `[a <= b and b <= ${P} - a - b and a + b > ${P} - a - b for a in [${L}] for b in [${L}]].count(True)`,
      );
    },
    hard: (r) => {
      const five = r.int(0, 2) === 0;
      const extra = r
        .shuffle(five ? [1, 2, 3, 4, 6, 7, 8, 9] : [1, 2, 3, 4, 5, 6, 7, 8, 9])
        .slice(0, r.int(3, 4));
      const digs = [0, ...(five ? [5] : []), ...extra].sort((a, b) => a - b);
      const n = digs.length;
      const ends = five ? [0, 5] : digs.filter((d) => d % 2 === 0);
      const caseTxt: string[] = [];
      let tot = 0;
      for (const e of ends) {
        const firstOpts = e === 0 ? n - 1 : n - 2;
        const mid = n - 2;
        tot += firstOpts * mid;
        caseTxt.push(`${e}: ${firstOpts}\\cdot ${mid} = ${firstOpts * mid}`);
      }
      const L = `[${digs.join(',')}]`;
      const cond = five ? `(c == 0 or c == 5)` : `floor(Rational(c, 2))*2 == c`;
      return num(
        T(
          `$${digs.join(', ')}$ raqamlaridan (raqamlarni takrorlamay) ${five ? "5 ga bo'linadigan nechta uch xonali son" : 'nechta uch xonali juft son'} tuzish mumkin?`,
          `Сколько трёхзначных ${five ? 'чисел, делящихся на 5,' : 'чётных чисел'} можно составить из цифр $${digs.join(', ')}$ без повторения цифр?`,
          `How many three-digit ${five ? 'multiples of 5' : 'even numbers'} can be made from the digits $${digs.join(', ')}$ without repeating a digit?`,
        ),
        tot,
        [
          T(
            `Oxirgi raqam bo'yicha hollarga ajratamiz: ${ends.join(', ')}. Agar oxiri $0$ bo'lsa, birinchi raqam qolgan $${n - 1}$ tadan; aks holda birinchi raqam $0$ ham, oxirgisi ham bo'lolmaydi — $${n - 2}$ ta. O'rtadagisi har doim $${n - 2}$ ta.`,
            `Разбираем случаи по последней цифре: ${ends.join(', ')}. Если последняя $0$, первая — любая из $${n - 1}$ оставшихся; иначе первая не $0$ и не последняя — $${n - 2}$ варианта. Средняя всегда $${n - 2}$.`,
            `Split by the last digit: ${ends.join(', ')}. If it is $0$, the first digit is any of the other $${n - 1}$; otherwise the first digit is neither $0$ nor the last — $${n - 2}$ options. The middle always has $${n - 2}$.`,
          ),
          S(`$${caseTxt.join('$; $')}$`),
          T(
            `Hollar kesishmaydi, qo'shamiz: jami $${tot}$ ta.`,
            `Случаи не пересекаются, складываем: всего $${tot}$.`,
            `The cases do not overlap, so add: $${tot}$ in all.`,
          ),
        ],
        [
          T(
            `Eng «qiyin» shart oxirgi raqamda: u faqat ${ends.join(', ')} bo'lishi mumkin. Shu bo'yicha hollarga ajrating.`,
            `Самое «трудное» условие — на последнюю цифру: она может быть только ${ends.join(', ')}. Разберите случаи по ней.`,
            `The hardest condition is on the last digit: it can only be ${ends.join(', ')}. Split into cases by it.`,
          ),
          T(
            `$0$ birinchi o'rinda tura olmaydi — oxiri $0$ bo'lgan holni alohida ko'ring; jami $${n}$ ta raqam bor.`,
            `$0$ не может стоять первым — рассмотрите случай с последней цифрой $0$ отдельно; всего цифр $${n}$.`,
            `$0$ cannot come first — treat the case ending in $0$ separately; there are $${n}$ digits.`,
          ),
          T(
            `Har bir holda birinchi va o'rta raqam variantlarini ko'paytiring: oxiri $0$ bo'lsa $${n - 1}\\cdot ${n - 2}$, aks holda $${n - 2}\\cdot ${n - 2}$.`,
            `В каждом случае перемножьте варианты первой и средней цифры: при последней $0$ — $${n - 1}\\cdot ${n - 2}$, иначе $${n - 2}\\cdot ${n - 2}$.`,
            `In each case multiply the choices for the first and middle digits: ending in $0$ gives $${n - 1}\\cdot ${n - 2}$, otherwise $${n - 2}\\cdot ${n - 2}$.`,
          ),
        ],
        `[a != 0 and a != b and b != c and a != c and ${cond} for a in ${L} for b in ${L} for c in ${L}].count(True)`,
      );
    },
  },
};

/* =====================================================================
 * The pigeonhole principle (grade 7)
 * ===================================================================== */
const COLORS = [
  T('qora', 'чёрных', 'black'),
  T('oq', 'белых', 'white'),
  T('qizil', 'красных', 'red'),
  T("ko'k", 'синих', 'blue'),
  T('yashil', 'зелёных', 'green'),
];
const pigeonhole: SkillDef = {
  id: 'g7-pigeonhole',
  title: T('Dirixle prinsipi', 'Принцип Дирихле', 'The pigeonhole principle'),
  theory: T(
    `Dirixle prinsipi: agar $n$ ta qafasga $n+1$ ta quyon joylashtirilsa, kamida bitta qafasda kamida ikkita quyon bo'ladi. Umumlashgan shakli: $N$ ta narsa $k$ ta qutiga taqsimlansa, qaysidir qutida kamida $\\lceil N:k\\rceil$ ta narsa bo'ladi (bo'lishni yuqoriga yaxlitlab). Isbot teskarisidan: hamma qutida kamroq bo'lsa, jami $N$ dan kam bo'lardi. Usulning qiyin qismi — «quyonlar» va «qafaslar»ni to'g'ri tanlash: oylar, hafta kunlari, ranglar, bo'lishdagi qoldiqlar, juftlar. «Kafolatlash uchun eng kamida nechta olish kerak?» masalalari eng yomon hol orqali yechiladi: biz eng omadsiz bo'lsak, nima bo'ladi — va undan bitta ko'p olamiz. Namunaviy masala: qorong'i xonadagi qutida $5$ ta qora, $7$ ta oq va $4$ ta qizil paypoq bor. Bir xil rangdagi juftlik bo'lishini kafolatlash uchun eng kamida nechta paypoq olish kerak? Eng yomon holda har rangdan bittadan — $3$ ta, juftlik yo'q; $4$-paypoq albatta biror rang bilan juft hosil qiladi (ranglar — qafaslar, paypoqlar — quyonlar). Javob $4$. Ikkita oq paypoqni kafolatlash uchun esa eng yomon holda avval hamma qora va qizillar ($5+4=9$) va bitta oq chiqadi, demak $9+2=11$ ta. Sonlar bilan: istalgan $k+1$ ta butun son orasida ayirmasi $k$ ga bo'linadigan ikkitasi bor, chunki $k$ ga bo'lishdagi qoldiqlar faqat $k$ xil. $1$ dan $2n$ gacha sonlardan $n+1$ tasini olsak, albatta ikkita qo'shni son chiqadi: qafaslar $\\{1,2\\}, \\{3,4\\}, \\dots$ Tipik xatolar: eng yomon holni emas, «o'rtacha» holni ko'rish; javobga «$+1$» ni qo'shishni unutish; rangdagi paypoqlar soni yetarli emasligini hisobga olmaslik.`,
    `Принцип Дирихле: если в $n$ клеток посадить $n+1$ кролика, то хотя бы в одной клетке окажутся хотя бы два кролика. Обобщение: если $N$ предметов разложить по $k$ ящикам, то в каком-то ящике окажется не меньше $\\lceil N:k\\rceil$ предметов (деление с округлением вверх). Доказательство от противного: если бы во всех ящиках было меньше, всего было бы меньше $N$. Трудная часть метода — правильно выбрать «кроликов» и «клетки»: месяцы, дни недели, цвета, остатки от деления, пары. Задачи «сколько наименьшее число нужно взять, чтобы гарантировать…» решают через худший случай: что будет, если нам максимально не повезёт, — и берут на один больше. Образец: в тёмной комнате в ящике $5$ чёрных, $7$ белых и $4$ красных носка. Сколько носков нужно взять наименьшее, чтобы среди них гарантированно оказалась пара одного цвета? В худшем случае по одному каждого цвета — $3$ носка, пары нет; $4$-й носок обязательно образует пару (цвета — клетки, носки — кролики). Ответ $4$. А чтобы гарантировать два белых носка, в худшем случае сначала попадутся все чёрные и красные ($5+4=9$) и один белый, значит, нужно $9+2=11$. С числами: среди любых $k+1$ целых чисел есть два с разностью, делящейся на $k$, потому что остатков от деления на $k$ всего $k$. Если из чисел от $1$ до $2n$ взять $n+1$, обязательно найдутся два соседних: клетки $\\{1,2\\}, \\{3,4\\}, \\dots$ Типичные ошибки: рассматривать «средний», а не худший случай; забыть «$+1$» в ответе; не учесть, что носков какого-то цвета может не хватить.`,
    `The pigeonhole principle: if $n+1$ rabbits are put into $n$ cages, some cage holds at least two rabbits. General form: if $N$ objects are put into $k$ boxes, some box holds at least $\\lceil N:k\\rceil$ objects (division rounded up). Proof by contradiction: if every box held fewer, the total would be less than $N$. The hard part is choosing the "pigeons" and the "holes": months, weekdays, colours, remainders, pairs. "What is the least number you must take to guarantee…" problems are solved through the worst case: what happens if we are as unlucky as possible — then take one more. Model problem: a drawer in a dark room has $5$ black, $7$ white and $4$ red socks. What is the least number of socks you must take to be sure of a pair of the same colour? In the worst case you get one of each colour — $3$ socks and no pair; the $4$th sock must match one of them (colours are holes, socks are pigeons). The answer is $4$. To be sure of two white socks, in the worst case all the black and red ones come first ($5+4=9$) plus one white, so you need $9+2=11$. With numbers: among any $k+1$ integers two have a difference divisible by $k$, because there are only $k$ remainders on division by $k$. Taking $n+1$ of the numbers $1$ to $2n$ always gives two neighbours: holes $\\{1,2\\}, \\{3,4\\}, \\dots$ Typical mistakes: looking at an "average" case instead of the worst one; forgetting the "$+1$"; ignoring that a colour may run out.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0 || kind === 2) {
        const k = kind === 0 ? 12 : 7;
        const N = r.int(k + 2, 6 * k);
        const ans = Math.ceil(N / k);
        const [what, whatRu, whatEn] =
          kind === 0
            ? ['xil oyda', 'в одном месяце', 'in the same month']
            : ['xil hafta kunida', 'в один день недели', 'on the same day of the week'];
        return num(
          T(
            `Maktabda ${N} nafar o'quvchi bor. Qanday eng katta $k$ son uchun «kamida $k$ nafar o'quvchi bir ${what} tug'ilgan» deb aniq aytish mumkin?`,
            `В школе ${N} ${ruN(N, ['ученик', 'ученика', 'учеников'])}. При каком наибольшем $k$ можно утверждать, что хотя бы $k$ учеников родились ${whatRu}?`,
            `A school has ${N} pupils. What is the largest $k$ for which you can be sure that at least $k$ pupils were born ${whatEn}?`,
          ),
          ans,
          [
            T(
              `Qafaslar — ${k} ta ${kind === 0 ? 'oy' : 'hafta kuni'}, quyonlar — ${N} o'quvchi.`,
              `Клетки — ${k} ${kind === 0 ? 'месяцев' : 'дней недели'}, кролики — ${N} ${ruN(N, ['ученик', 'ученика', 'учеников'])}.`,
              `Holes — ${k} ${kind === 0 ? 'months' : 'weekdays'}, pigeons — ${N} pupils.`,
            ),
            T(
              `Hammasida $${ans - 1}$ tadan ko'p bo'lmasa, jami $${k}\\cdot ${ans - 1} = ${k * (ans - 1)} < ${N}$ bo'lardi — ziddiyat. Demak, qaysidir birida kamida $${ans}$ ta.`,
              `Если бы везде было не больше $${ans - 1}$, всего было бы $${k}\\cdot ${ans - 1} = ${k * (ans - 1)} < ${N}$ — противоречие. Значит, где-то не меньше $${ans}$.`,
              `If each had at most $${ans - 1}$, the total would be $${k}\\cdot ${ans - 1} = ${k * (ans - 1)} < ${N}$ — a contradiction. So some has at least $${ans}$.`,
            ),
            T(
              `Bu son aniq: o'quvchilarni teng taqsimlab, hech qayerda $${ans}$ dan ko'p bo'lmasligiga erishish mumkin.`,
              `Больше гарантировать нельзя: распределив учеников равномерно, можно добиться, чтобы нигде не было больше $${ans}$.`,
              `No more can be guaranteed: spreading the pupils evenly keeps every group at most $${ans}$.`,
            ),
          ],
          [
            T(
              "Nima «qafas», nima «quyon» bo'ladi?",
              'Что здесь «клетки», а что «кролики»?',
              'What are the holes and what are the pigeons?',
            ),
            T(
              `${N} ni ${k} ga bo'ling va qoldiq bor-yo'qligiga qarang.`,
              `Разделите ${N} на ${k} и посмотрите на остаток.`,
              `Divide ${N} by ${k} and look at the remainder.`,
            ),
            S(`$\\lceil ${N} : ${k} \\rceil$`),
          ],
          `floor(Rational(${N} - 1, ${k})) + 1`,
        );
      }
      const k = r.int(3, 5);
      const cols = COLORS.slice(0, k);
      const counts = cols.map(() => r.int(2, 9));
      const list = cols.map((c, i) => ({ c, n: counts[i]! }));
      const fmtL = (l: 'uz' | 'ru' | 'en') => list.map((x) => `${x.n} ${x.c[l]}`).join(', ');
      return num(
        T(
          `Qorong'i xonadagi qutida ${fmtL('uz')} paypoq bor. Bir xil rangdagi juftlik bo'lishini kafolatlash uchun eng kamida nechta paypoq olish kerak?`,
          `В тёмной комнате в ящике лежат носки: ${fmtL('ru')}. Какое наименьшее число носков нужно взять, чтобы среди них гарантированно была пара одного цвета?`,
          `A drawer in a dark room holds ${fmtL('en')} socks. What is the least number of socks you must take to be sure of a pair of the same colour?`,
        ),
        k + 1,
        [
          T(
            `Eng yomon hol: har rangdan bittadan — $${k}$ ta paypoq va juftlik yo'q.`,
            `Худший случай: по одному носку каждого цвета — $${k}$ носков, пары нет.`,
            `Worst case: one sock of each colour — $${k}$ socks and no pair.`,
          ),
          T(
            `Keyingi paypoq ${k} ta rangdan biriga tushadi — juftlik albatta hosil bo'ladi: $${k} + 1 = ${k + 1}$.`,
            `Следующий носок попадает в один из ${k} цветов — пара обязательно появится: $${k} + 1 = ${k + 1}$.`,
            `The next sock falls into one of the ${k} colours — a pair must appear: $${k} + 1 = ${k + 1}$.`,
          ),
        ],
        [
          T(
            'Eng omadsiz holni tasavvur qiling: qancha olib ham juftlik chiqmasligi mumkin?',
            'Представьте самый неудачный случай: сколько можно взять и не получить пару?',
            'Imagine the unluckiest case: how many can you take without a pair?',
          ),
          T(
            'Ranglar — qafaslar, paypoqlar — quyonlar.',
            'Цвета — клетки, носки — кролики.',
            'Colours are holes, socks are pigeons.',
          ),
          T(
            'Har rangdagi paypoqlar soni bu yerda muhimmi?',
            'Важно ли здесь, сколько носков каждого цвета?',
            'Does the number of socks of each colour matter here?',
          ),
        ],
        `${k} + 1`,
      );
    },
    medium: (r) => {
      const k = r.int(3, 4);
      const cols = COLORS.slice(0, k);
      const counts = cols.map(() => r.int(2, 12));
      const kind = r.int(0, 1);
      const fmtL = (l: 'uz' | 'ru' | 'en') =>
        cols.map((c, i) => `${counts[i]} ${l === 'en' ? c.en : c[l]}`).join(', ');
      const ballsUz = 'shar';
      if (kind === 0) {
        const mx = Math.max(...counts);
        const m = r.int(3, Math.max(3, Math.min(6, mx)));
        const worst = counts.map((c) => Math.min(c, m - 1));
        const ans = worst.reduce((s, v) => s + v, 0) + 1;
        return num(
          T(
            `Xaltada ${fmtL('uz')} ${ballsUz} bor. Ko'rmasdan olinganda bir xil rangdagi kamida ${m} ta shar bo'lishini kafolatlash uchun eng kamida nechta shar olish kerak?`,
            `В мешке шары: ${fmtL('ru')}. Какое наименьшее число шаров нужно вынуть не глядя, чтобы среди них гарантированно было не меньше ${m} шаров одного цвета?`,
            `A bag holds ${fmtL('en')} balls. What is the least number of balls you must draw without looking to be sure of at least ${m} balls of one colour?`,
          ),
          ans,
          [
            T(
              `Eng yomon hol: har rangdan ${m - 1} tadan ko'p emas (agar shuncha bo'lsa): $${worst.join(' + ')} = ${ans - 1}$ ta shar — hali ${m} ta bir xil yo'q.`,
              `Худший случай: каждого цвета не больше ${m - 1} (если столько есть): $${worst.join(' + ')} = ${ans - 1}$ шаров — ещё нет ${m} одного цвета.`,
              `Worst case: at most ${m - 1} of each colour (if there are that many): $${worst.join(' + ')} = ${ans - 1}$ balls — still no ${m} of one colour.`,
            ),
            T(
              `Keyingi shar ${m - 1} tasi olingan rangga tushadi: $${ans - 1} + 1 = ${ans}$.`,
              `Следующий шар попадёт в цвет, которого уже ${m - 1}: $${ans - 1} + 1 = ${ans}$.`,
              `The next ball lands in a colour that already has ${m - 1}: $${ans - 1} + 1 = ${ans}$.`,
            ),
          ],
          [
            T(
              `Eng omadsiz holda har rangdan nechta shar chiqishi mumkin, lekin ${m} tadan kam?`,
              `Сколько шаров каждого цвета может выпасть в худшем случае, но меньше ${m}?`,
              `In the worst case, how many of each colour can come out while staying below ${m}?`,
            ),
            T(
              `Qaysi rangda ${m - 1} tadan kam shar bor? U rang to'liq chiqib ketishi mumkin.`,
              `В каком цвете меньше ${m - 1} шаров? Этот цвет может выйти целиком.`,
              `Which colour has fewer than ${m - 1} balls? It may come out completely.`,
            ),
            S(`$${counts.map((c) => `\\min(${c}, ${m - 1})`).join(' + ')} + 1$`),
          ],
          `${counts.map((c) => `Min(${c}, ${m - 1})`).join(' + ')} + 1`,
        );
      }
      const tot = counts.reduce((s, v) => s + v, 0);
      const mn = Math.min(...counts);
      const ans = tot - mn + 1;
      return num(
        T(
          `Xaltada ${fmtL('uz')} ${ballsUz} bor. Ko'rmasdan olinganda har bir rangdan kamida bittadan shar bo'lishini kafolatlash uchun eng kamida nechta shar olish kerak?`,
          `В мешке шары: ${fmtL('ru')}. Какое наименьшее число шаров нужно вынуть не глядя, чтобы среди них гарантированно был хотя бы один шар каждого цвета?`,
          `A bag holds ${fmtL('en')} balls. What is the least number you must draw without looking to be sure of at least one ball of every colour?`,
        ),
        ans,
        [
          T(
            `Eng yomon hol: eng kam sharli rang (${mn} ta) umuman chiqmaydi, qolganlari hammasi chiqadi: $${tot} - ${mn} = ${tot - mn}$.`,
            `Худший случай: цвет с наименьшим числом шаров (${mn}) не выпадает совсем, а все остальные выпадают: $${tot} - ${mn} = ${tot - mn}$.`,
            `Worst case: the colour with the fewest balls (${mn}) never appears, all the others do: $${tot} - ${mn} = ${tot - mn}$.`,
          ),
          T(
            `Keyingi shar faqat o'sha rangdan bo'lishi mumkin: $${tot - mn} + 1 = ${ans}$.`,
            `Следующий шар может быть только этого цвета: $${tot - mn} + 1 = ${ans}$.`,
            `The next ball can only be of that colour: $${tot - mn} + 1 = ${ans}$.`,
          ),
        ],
        [
          T(
            'Eng omadsiz holda qaysi rang eng uzoq vaqt chiqmay qolishi mumkin?',
            'Какой цвет в худшем случае может дольше всех не появляться?',
            'In the worst case, which colour can stay missing the longest?',
          ),
          T(
            "Boshqa ranglarning hammasi chiqib bo'lgunicha o'sha rang chiqmasligi mumkin.",
            'Этот цвет может не появиться, пока не выйдут все шары остальных цветов.',
            'That colour may not show until every ball of the other colours is out.',
          ),
          S(`$${tot} - ${mn} + 1$`),
        ],
        `${counts.join(' + ')} - Min(${counts.join(', ')}) + 1`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const k = r.int(5, 15);
        return num(
          T(
            `Eng kamida nechta butun son olinganda, ular orasida ayirmasi ${k} ga bo'linadigan ikkita son albatta topiladi?`,
            `Какое наименьшее количество целых чисел нужно взять, чтобы среди них обязательно нашлись два, разность которых делится на ${k}?`,
            `What is the least number of integers you must take so that two of them surely have a difference divisible by ${k}?`,
          ),
          k + 1,
          [
            T(
              `Qafaslar — ${k} ga bo'lishdagi qoldiqlar: $0, 1, \\dots, ${k - 1}$ — jami ${k} ta. Bir xil qoldiqli ikki sonning ayirmasi ${k} ga bo'linadi.`,
              `Клетки — остатки от деления на ${k}: $0, 1, \\dots, ${k - 1}$ — всего ${k}. Разность двух чисел с одинаковым остатком делится на ${k}.`,
              `Holes — remainders on division by ${k}: $0, 1, \\dots, ${k - 1}$ — ${k} in all. Two numbers with the same remainder differ by a multiple of ${k}.`,
            ),
            T(
              `$${k} + 1$ ta son bo'lsa, ikkitasi bir qoldiqqa tushadi. $${k}$ ta son yetmaydi: $0, 1, \\dots, ${k - 1}$ — hamma qoldiqlar har xil. Javob: $${k + 1}$.`,
              `При $${k} + 1$ числах два попадут в один остаток. $${k}$ чисел мало: $0, 1, \\dots, ${k - 1}$ — все остатки разные. Ответ: $${k + 1}$.`,
              `With $${k} + 1$ numbers, two share a remainder. $${k}$ numbers are not enough: $0, 1, \\dots, ${k - 1}$ have distinct remainders. Answer: $${k + 1}$.`,
            ),
          ],
          [
            T(
              `Ayirma ${k} ga qachon bo'linadi? ${k} ga bo'lishdagi qoldiqlarni ko'ring.`,
              `Когда разность делится на ${k}? Посмотрите на остатки от деления на ${k}.`,
              `When is a difference divisible by ${k}? Look at remainders on division by ${k}.`,
            ),
            T(
              'Nechta turli qoldiq bor? Ular — qafaslar.',
              'Сколько различных остатков? Это клетки.',
              'How many different remainders are there? They are the holes.',
            ),
            T(
              "Javobga bitta ko'p olishni unutmang va kamroq son yetmasligini misol bilan ko'rsating.",
              'Не забудьте взять на одно больше и покажите примером, что меньше не хватит.',
              'Take one more, and show by an example that fewer is not enough.',
            ),
          ],
          `${k} + 1`,
        );
      }
      if (kind === 1) {
        const n = r.int(5, 25);
        const N = 2 * n;
        return num(
          T(
            `$1, 2, \\dots, ${N}$ sonlaridan eng kamida nechtasini olganda, ular orasida yig'indisi ${N + 1} ga teng ikkita son albatta bo'ladi?`,
            `Какое наименьшее количество чисел из $1, 2, \\dots, ${N}$ нужно взять, чтобы среди них обязательно нашлись два с суммой ${N + 1}?`,
            `What is the least number of the numbers $1, 2, \\dots, ${N}$ you must take so that two of them surely add up to ${N + 1}?`,
          ),
          n + 1,
          [
            T(
              `Qafaslar — yig'indisi ${N + 1} bo'lgan juftlar: $\\{1, ${N}\\}, \\{2, ${N - 1}\\}, \\dots, \\{${n}, ${n + 1}\\}$ — jami ${n} ta.`,
              `Клетки — пары с суммой ${N + 1}: $\\{1, ${N}\\}, \\{2, ${N - 1}\\}, \\dots, \\{${n}, ${n + 1}\\}$ — всего ${n}.`,
              `Holes — the pairs with sum ${N + 1}: $\\{1, ${N}\\}, \\{2, ${N - 1}\\}, \\dots, \\{${n}, ${n + 1}\\}$ — ${n} in all.`,
            ),
            T(
              `$${n} + 1$ ta son olsak, ikkitasi bitta juftga tushadi. $${n}$ ta yetmaydi: $1, 2, \\dots, ${n}$ ning ikkitasining yig'indisi ${N + 1} dan kichik. Javob: $${n + 1}$.`,
              `Взяв $${n} + 1$ чисел, два попадут в одну пару. $${n}$ чисел мало: у любых двух из $1, 2, \\dots, ${n}$ сумма меньше ${N + 1}. Ответ: $${n + 1}$.`,
              `Taking $${n} + 1$ numbers puts two in one pair. $${n}$ are not enough: any two of $1, 2, \\dots, ${n}$ add up to less than ${N + 1}. Answer: $${n + 1}$.`,
            ),
          ],
          [
            T(
              `Yig'indisi ${N + 1} bo'lgan juftlarni yozing — ular qafaslar bo'ladi.`,
              `Выпишите пары с суммой ${N + 1} — это клетки.`,
              `List the pairs with sum ${N + 1} — they are the holes.`,
            ),
            T(
              "Nechta juft hosil bo'ladi? Har bir son aynan bitta juftga kiradi.",
              'Сколько получилось пар? Каждое число входит ровно в одну.',
              'How many pairs are there? Each number is in exactly one.',
            ),
            T(
              "Kamroq son yetmasligini misol bilan ko'rsating.",
              'Покажите примером, что меньшего количества не хватит.',
              'Show by an example that fewer is not enough.',
            ),
          ],
          `${N}/2 + 1`,
        );
      }
      const N = r.int(9, 40);
      const holes = Math.ceil(N / 2);
      return num(
        T(
          `$1, 2, \\dots, ${N}$ sonlaridan eng kamida nechtasini olganda, ular orasida albatta ikkita qo'shni son (farqi 1 ga teng) bo'ladi?`,
          `Какое наименьшее количество чисел из $1, 2, \\dots, ${N}$ нужно взять, чтобы среди них обязательно нашлись два соседних (отличающихся на 1)?`,
          `What is the least number of the numbers $1, 2, \\dots, ${N}$ you must take so that two of them are surely neighbours (differ by 1)?`,
        ),
        holes + 1,
        [
          T(
            `Qafaslar: $\\{1, 2\\}, \\{3, 4\\}, \\dots$${N % 2 ? `, $\\{${N}\\}$` : ''} — jami $${holes}$ ta. Bitta qafasdagi ikki son qo'shni.`,
            `Клетки: $\\{1, 2\\}, \\{3, 4\\}, \\dots$${N % 2 ? `, $\\{${N}\\}$` : ''} — всего $${holes}$. Два числа из одной клетки — соседние.`,
            `Holes: $\\{1, 2\\}, \\{3, 4\\}, \\dots$${N % 2 ? `, $\\{${N}\\}$` : ''} — $${holes}$ in all. Two numbers from one hole are neighbours.`,
          ),
          T(
            `$${holes} + 1$ ta son olsak, ikkitasi bir qafasga tushadi. $${holes}$ ta toq son $1, 3, 5, \\dots$ esa qo'shni emas. Javob: $${holes + 1}$.`,
            `При $${holes} + 1$ числах два попадут в одну клетку, а $${holes}$ нечётных чисел $1, 3, 5, \\dots$ соседних не содержат. Ответ: $${holes + 1}$.`,
            `With $${holes} + 1$ numbers two share a hole, while the $${holes}$ odd numbers $1, 3, 5, \\dots$ contain no neighbours. Answer: $${holes + 1}$.`,
          ),
        ],
        [
          T(
            "Qo'shni sonlarni juft-juft qilib qafaslarga joylang.",
            'Разбейте числа на пары соседних — это клетки.',
            'Group the numbers into pairs of neighbours — those are the holes.',
          ),
          T(
            `Juftlar soni qancha? ${N} toq bo'lsa, oxirgisi yolg'iz qoladi.`,
            `Сколько пар? Если ${N} нечётно, последнее число остаётся одно.`,
            `How many pairs? If ${N} is odd, the last number is alone.`,
          ),
          T(
            "Qo'shni bo'lmagan eng ko'p sonlar to'plamini misol qilib keltiring.",
            'Приведите пример самого большого набора без соседних чисел.',
            'Give the largest set without neighbours as an example.',
          ),
        ],
        `ceiling(Rational(${N}, 2)) + 1`,
      );
    },
  },
};

export const ps6_7Skills: SkillDef[] = [
  fractionModels,
  parity,
  wordEquations,
  casework,
  pigeonhole,
];
