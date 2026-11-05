import type { Localized } from '../schema';
import type { Draft, SkillDef } from '../gen/types';
import { frac, poly, pN, sN, cv } from '../gen/text';
import { mc, num, opt, T } from '../school/kit';

/** Same text in all three languages (pure formulas). */
const S = (s: string) => T(s, s, s);
const par = (n: number) => (n < 0 ? `${pN(n)}` : String(n));
const m$ = (v: number | string) => `$${v}$`;
/** "between n and n+1" option. */
const between = (n: number) =>
  opt(`$${n}$ va $${n + 1}$ orasida`, `между $${n}$ и $${n + 1}$`, `between $${n}$ and $${n + 1}$`);
const lastDigit = (a: number, n: number) => {
  let d = 1;
  for (let i = 0; i < n; i++) d = (d * a) % 10;
  return d;
};

// ───────────────────────────── Milliy sertifikat: closed tasks ─────────────────────────────
const msClosed: SkillDef = {
  id: 'ms-closed-tasks',
  title: T(
    'Yopiq (test) topshiriqlar strategiyasi',
    'Стратегия закрытых (тестовых) заданий',
    'Strategy for closed (multiple-choice) tasks',
  ),
  theory: T(
    "Milliy sertifikat testining yopiq topshiriqlarida to'rtta javob varianti beriladi va faqat bittasi to'g'ri. Bu formatda masalani to'liq yechish shart emas — to'g'ri variantni topish kifoya. Asosiy usullar: 1) variantlarni o'rniga qo'yish: tenglamaga har bir variantni qo'yib tekshiring, ko'pincha bu to'liq yechishdan tezroq; 2) chiqarib tashlash: ishora, juft-toqlik, oxirgi raqam, birlik (sm, sm², %) yoki aniqlanish sohasiga mos kelmaydigan variantlarni darhol o'chiring; 3) baholash: $49<50<64$ bo'lgani uchun $7<\\sqrt{50}<8$; javobning tartibini (o'nlar, yuzlar) taxminan hisoblang; 4) vaqtni boshqarish: avval oson topshiriqlarni bajaring, bitta savolga 2–3 daqiqadan ortiq sarflamang, qiyinini belgilab keyin qayting. Misol: $x^2-7x+10=0$ ning ildizi qaysi: $-2$, $5$, $-5$, $7$? Manfiy sonlarda barcha hadlar musbat — ular chiqadi; $x=5$: $25-35+10=0$ — to'g'ri. Tipik tuzoqlar: chalg'ituvchi variantlar odatda tipik xatoga mos keladi (narx o'rniga chegirma summasi, chet ildiz, gipotenuza o'rniga katetlar yig'indisi), shuning uchun tanlangan variantni shartga qo'yib tekshiring.",
    'В закрытых заданиях Национального сертификата даны четыре варианта ответа, верен ровно один. Решать задачу полностью не обязательно — достаточно найти верный вариант. Основные приёмы: 1) подстановка вариантов: подставьте каждый вариант в уравнение — часто это быстрее полного решения; 2) исключение: сразу вычёркивайте варианты с неверным знаком, чётностью, последней цифрой, единицами измерения (см, см², %) или вне области определения; 3) оценка: так как $49<50<64$, то $7<\\sqrt{50}<8$; прикидывайте порядок ответа (десятки, сотни); 4) управление временем: сначала решайте лёгкие задания, не тратьте на один вопрос больше 2–3 минут, трудный пометьте и вернитесь позже. Пример: какое число — корень $x^2-7x+10=0$: $-2$, $5$, $-5$, $7$? При отрицательных $x$ все слагаемые положительны — они отпадают; $x=5$: $25-35+10=0$ — верно. Типичные ловушки: неверные варианты обычно соответствуют типичной ошибке (сумма скидки вместо цены, посторонний корень, сумма катетов вместо гипотенузы), поэтому проверяйте выбранный вариант подстановкой в условие.',
    'In the closed tasks of the National Certificate exam there are four answer choices and exactly one is correct. You do not have to solve the problem completely — you only need to find the right choice. Main techniques: 1) substituting the options: plug each choice into the equation — often faster than solving; 2) elimination: cross out choices with the wrong sign, parity, last digit, units (cm, cm², %) or outside the domain; 3) estimation: since $49<50<64$, we have $7<\\sqrt{50}<8$; estimate the order of magnitude (tens, hundreds) of the answer; 4) time management: do the easy tasks first, never spend more than 2–3 minutes on one question, mark a hard one and come back later. Example: which number is a root of $x^2-7x+10=0$: $-2$, $5$, $-5$, $7$? For negative $x$ every term is positive, so those drop out; $x=5$: $25-35+10=0$ — correct. Typical traps: wrong choices usually match a typical mistake (the discount instead of the price, an extraneous root, the sum of the legs instead of the hypotenuse), so always check the chosen option against the condition.',
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = r.int(2, 6);
        const q = p + r.int(1, 7);
        const s = p + q;
        const eq = `${poly([1, 'x^2'], [-s, 'x'], [p * q, ''])} = 0`;
        return mc(
          T(
            `Qaysi son $${eq}$ tenglamaning ildizi?`,
            `Какое из чисел является корнем уравнения $${eq}$?`,
            `Which number is a root of the equation $${eq}$?`,
          ),
          m$(q),
          [m$(-q), m$(-p), m$(s)],
          [
            T(
              `Manfiy variantlar chiqadi: $x<0$ da $x^2$, $-${cv(s, 'x')}$ va $${p * q}$ hammasi musbat, yig'indi $0$ bo'lmaydi.`,
              `Отрицательные варианты отпадают: при $x<0$ слагаемые $x^2$, $-${cv(s, 'x')}$ и $${p * q}$ положительны, сумма не равна $0$.`,
              `Negative choices drop out: for $x<0$ the terms $x^2$, $-${cv(s, 'x')}$ and $${p * q}$ are all positive, so the sum is not $0$.`,
            ),
            T(
              `$x = ${s}$: $${s}^2 - ${s}\\cdot ${s} + ${p * q} = ${p * q} \\ne 0$. $x = ${q}$: $${q * q} - ${s * q} + ${p * q} = 0$ — to'g'ri.`,
              `$x = ${s}$: $${s}^2 - ${s}\\cdot ${s} + ${p * q} = ${p * q} \\ne 0$. $x = ${q}$: $${q * q} - ${s * q} + ${p * q} = 0$ — верно.`,
              `$x = ${s}$: $${s}^2 - ${s}\\cdot ${s} + ${p * q} = ${p * q} \\ne 0$. $x = ${q}$: $${q * q} - ${s * q} + ${p * q} = 0$ — correct.`,
            ),
          ],
          [
            T(
              "Tenglamani yechish shart emas — variantlarni qo'yib ko'ring.",
              'Решать уравнение не обязательно — подставьте варианты.',
              'You do not need to solve it — substitute the options.',
            ),
            T(
              "Manfiy son qo'yilganda har bir had qanday ishorali bo'ladi?",
              'Какой знак у каждого слагаемого при отрицательном $x$?',
              'What sign does each term have when $x$ is negative?',
            ),
            T(`$x = ${q}$ ni tekshiring.`, `Проверьте $x = ${q}$.`, `Check $x = ${q}$.`),
          ],
          `Max(*solve(x**2 - ${s}*x + ${p * q}, x))`,
          String(q),
        );
      }
      if (kind === 1) {
        const n = r.int(2, 12);
        const N = r.int(n * n + 1, (n + 1) * (n + 1) - 1);
        return mc(
          T(
            `$\\sqrt{${N}}$ qaysi ikki butun son orasida joylashgan?`,
            `Между какими целыми числами находится $\\sqrt{${N}}$?`,
            `Between which two integers does $\\sqrt{${N}}$ lie?`,
          ),
          between(n),
          [between(n - 1), between(n + 1), between(n + 2)],
          [
            T(
              `Baholaymiz: $${N}$ ga eng yaqin to'liq kvadratlar $${n}^2 = ${n * n}$ va $${n + 1}^2 = ${(n + 1) * (n + 1)}$.`,
              `Оцениваем: ближайшие к $${N}$ полные квадраты — $${n}^2 = ${n * n}$ и $${n + 1}^2 = ${(n + 1) * (n + 1)}$.`,
              `Estimate: the perfect squares nearest to $${N}$ are $${n}^2 = ${n * n}$ and $${n + 1}^2 = ${(n + 1) * (n + 1)}$.`,
            ),
            S(
              `$${n * n} < ${N} < ${(n + 1) * (n + 1)} \\Rightarrow ${n} < \\sqrt{${N}} < ${n + 1}$`,
            ),
          ],
          [
            T(
              'Ildizni aniq hisoblash shart emas — baholang.',
              'Точно вычислять корень не нужно — оцените его.',
              'No need to compute the root exactly — estimate it.',
            ),
            T(
              `$${N}$ ga yaqin to'liq kvadratlarni toping.`,
              `Найдите полные квадраты рядом с $${N}$.`,
              `Find the perfect squares close to $${N}$.`,
            ),
            S(`$${n * n} < ${N} < ${(n + 1) * (n + 1)}$`),
          ],
          `floor(sqrt(${N}))`,
          String(n),
        );
      }
      const A = 100 * r.int(2, 30);
      const pct = r.pick([10, 15, 20, 25, 30, 35, 40]);
      const res = (A * (100 - pct)) / 100;
      return mc(
        T(
          `Tovar narxi $${A}$ so'm edi. Narx ${pct}% ga kamaytirildi. Yangi narx qancha?`,
          `Товар стоил $${A}$ сум. Цену снизили на ${pct}%. Какова новая цена?`,
          `An item cost $${A}$ soums. The price was reduced by ${pct}%. What is the new price?`,
        ),
        m$(res),
        [m$((A * pct) / 100), m$((A * (100 + pct)) / 100), m$(A - pct), m$(res - 10)],
        [
          T(
            `Baholash: yangi narx $${A}$ dan kichik, lekin $${A / 2}$ dan katta bo'lishi kerak (chegirma 50% dan kam). Bu $${(A * pct) / 100}$ (chegirma summasi) va $${(A * (100 + pct)) / 100}$ ni chiqaradi.`,
            `Оценка: новая цена меньше $${A}$, но больше $${A / 2}$ (скидка меньше 50%). Это исключает $${(A * pct) / 100}$ (сумма скидки) и $${(A * (100 + pct)) / 100}$.`,
            `Estimate: the new price is below $${A}$ but above $${A / 2}$ (the discount is under 50%). This rules out $${(A * pct) / 100}$ (the discount itself) and $${(A * (100 + pct)) / 100}$.`,
          ),
          S(`$${A}\\cdot\\frac{100 - ${pct}}{100} = ${A}\\cdot ${(100 - pct) / 100} = ${res}$`),
        ],
        [
          T(
            "Avval javob qaysi oraliqda bo'lishi kerakligini baholang.",
            'Сначала оцените, в каком диапазоне должен быть ответ.',
            'First estimate the range the answer must be in.',
          ),
          T(
            `Chegirmadan keyin narxning ${100 - pct}% i qoladi.`,
            `После скидки остаётся ${100 - pct}% цены.`,
            `After the discount, ${100 - pct}% of the price remains.`,
          ),
          S(`$${A}\\cdot ${(100 - pct) / 100}$`),
        ],
        `${A}*(100 - ${pct})/100`,
        String(res),
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const b = r.int(0, 5);
        const k = r.int(2, 5);
        const root = b + k;
        const a = k * k - root;
        const ext = b + 1 - k;
        const L = poly([1, 'x'], [a, '']);
        const R = poly([1, 'x'], [-b, '']);
        return mc(
          T(
            `Tenglamani yeching: $\\sqrt{${L}} = ${R}$.`,
            `Решите уравнение $\\sqrt{${L}} = ${R}$.`,
            `Solve the equation $\\sqrt{${L}} = ${R}$.`,
          ),
          m$(root),
          [
            m$(ext),
            opt(`$${ext}$ va $${root}$`, `$${ext}$ и $${root}$`, `$${ext}$ and $${root}$`),
            m$(root + 1),
          ],
          [
            T(
              `Variantlarni qo'yamiz. $x = ${root}$: chap tomon $\\sqrt{${root + a}} = ${k}$, o'ng tomon $${root} - ${b} = ${k}$ — to'g'ri.`,
              `Подставляем варианты. $x = ${root}$: слева $\\sqrt{${root + a}} = ${k}$, справа $${root} - ${b} = ${k}$ — верно.`,
              `Substitute the options. $x = ${root}$: left side $\\sqrt{${root + a}} = ${k}$, right side $${root} - ${b} = ${k}$ — correct.`,
            ),
            T(
              `$x = ${ext}$: o'ng tomon $${ext} - ${b} = ${ext - b} < 0$, ildiz esa manfiy bo'lmaydi — bu chet ildiz. Shuning uchun "ikkala son" varianti ham noto'g'ri.`,
              `$x = ${ext}$: справа $${ext} - ${b} = ${ext - b} < 0$, а корень неотрицателен — это посторонний корень. Поэтому вариант «оба числа» тоже неверен.`,
              `$x = ${ext}$: the right side is $${ext} - ${b} = ${ext - b} < 0$, but a square root is never negative — an extraneous root. So the "both numbers" choice is wrong too.`,
            ),
          ],
          [
            T(
              "Kvadratga ko'tarish o'rniga variantlarni qo'yib ko'ring.",
              'Вместо возведения в квадрат подставьте варианты.',
              'Instead of squaring, try substituting the options.',
            ),
            T(
              "O'ng tomon manfiy bo'lmasligi kerak.",
              'Правая часть должна быть неотрицательной.',
              'The right side must be non-negative.',
            ),
            T(`$x = ${root}$ ni tekshiring.`, `Проверьте $x = ${root}$.`, `Check $x = ${root}$.`),
          ],
          `Max(*solve(sqrt(x + ${par(a)}) - (x - ${b}), x))`,
          String(root),
        );
      }
      const [a0, b0, c0] = r.pick([
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
      ] as const);
      const m = r.int(1, 4);
      const [a, b, c] = [a0 * m, b0 * m, c0 * m];
      return mc(
        T(
          `To'g'ri burchakli uchburchakning katetlari $${a}$ va $${b}$. Gipotenuzani toping.`,
          `Катеты прямоугольного треугольника равны $${a}$ и $${b}$. Найдите гипотенузу.`,
          `The legs of a right triangle are $${a}$ and $${b}$. Find the hypotenuse.`,
        ),
        m$(c),
        [m$(a + b), m$(c + 1), m$(c - 1)],
        [
          T(
            `Chiqarib tashlash: gipotenuza katetlar yig'indisidan kichik ($c < ${a + b}$), demak $${a + b}$ chiqadi.`,
            `Исключение: гипотенуза меньше суммы катетов ($c < ${a + b}$), значит $${a + b}$ отпадает.`,
            `Elimination: the hypotenuse is shorter than the sum of the legs ($c < ${a + b}$), so $${a + b}$ is out.`,
          ),
          S(
            `$c^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c * c} = ${c}^2 \\Rightarrow c = ${c}$`,
          ),
        ],
        [
          T(
            "Uchburchak tengsizligi bilan bitta variantni darhol o'chiring.",
            'Неравенством треугольника сразу исключите один вариант.',
            'Use the triangle inequality to cross out one choice at once.',
          ),
          T(
            'Pifagor teoremasi: $c^2 = a^2 + b^2$.',
            'Теорема Пифагора: $c^2 = a^2 + b^2$.',
            'Pythagorean theorem: $c^2 = a^2 + b^2$.',
          ),
          S(`$${a * a} + ${b * b} = ${c * c}$`),
        ],
        `sqrt(${a}**2 + ${b}**2)`,
        String(c),
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const b = r.pick([2, 3]);
        const k = b === 2 ? r.int(3, 9) : r.int(2, 5);
        const N = r.int(b ** k + 1, b ** (k + 1) - 1);
        return mc(
          T(
            `$\\log_{${b}} ${N}$ qaysi ikki butun son orasida?`,
            `Между какими целыми числами находится $\\log_{${b}} ${N}$?`,
            `Between which two integers does $\\log_{${b}} ${N}$ lie?`,
          ),
          between(k),
          [between(k - 1), between(k + 1), between(k + 2)],
          [
            T(
              `Baholaymiz: $${b}^{${k}} = ${b ** k}$ va $${b}^{${k + 1}} = ${b ** (k + 1)}$.`,
              `Оцениваем: $${b}^{${k}} = ${b ** k}$ и $${b}^{${k + 1}} = ${b ** (k + 1)}$.`,
              `Estimate: $${b}^{${k}} = ${b ** k}$ and $${b}^{${k + 1}} = ${b ** (k + 1)}$.`,
            ),
            S(
              `$${b ** k} < ${N} < ${b ** (k + 1)} \\Rightarrow ${k} < \\log_{${b}} ${N} < ${k + 1}$`,
            ),
          ],
          [
            T(
              `$${b}$ ning darajalarini yozib chiqing.`,
              `Выпишите степени числа $${b}$.`,
              `List the powers of $${b}$.`,
            ),
            T(
              `$${N}$ qaysi ikki daraja orasida?`,
              `Между какими степенями лежит $${N}$?`,
              `Which two powers is $${N}$ between?`,
            ),
            S(`$${b}^{${k}} < ${N} < ${b}^{${k + 1}}$`),
          ],
          `floor(log(${N}, ${b}))`,
          String(k),
        );
      }
      if (kind === 1) {
        const A = 100 * r.int(2, 50);
        const pct = r.pick([10, 20, 30, 40, 50]);
        const res = (A * (10000 - pct * pct)) / 10000;
        return mc(
          T(
            `Tovar narxi $${A}$ so'm. Avval narx ${pct}% ga oshirildi, keyin yangi narx ${pct}% ga kamaytirildi. Oxirgi narx qancha?`,
            `Товар стоил $${A}$ сум. Сначала цену повысили на ${pct}%, затем новую цену снизили на ${pct}%. Какова итоговая цена?`,
            `An item costs $${A}$ soums. Its price was first raised by ${pct}%, then the new price was cut by ${pct}%. What is the final price?`,
          ),
          m$(res),
          [m$(A), m$((A * (10000 + pct * pct)) / 10000), m$((A * (100 - pct)) / 100)],
          [
            T(
              `Chiqarib tashlash: kamaytirish kattaroq narxdan olinadi, shuning uchun oxirgi narx $${A}$ dan kichik — $${A}$ va undan kattasi chiqadi.`,
              `Исключение: снижение берётся от большей цены, поэтому итог меньше $${A}$ — $${A}$ и большее значение отпадают.`,
              `Elimination: the cut is taken from the larger price, so the result is below $${A}$ — $${A}$ and the larger value drop out.`,
            ),
            S(
              `$${A}\\cdot ${(100 + pct) / 100}\\cdot ${(100 - pct) / 100} = ${A}\\cdot ${(10000 - pct * pct) / 10000} = ${res}$`,
            ),
          ],
          [
            T(
              "Oshirish va kamaytirish bir-birini yo'qqa chiqaradimi?",
              'Компенсируют ли повышение и снижение друг друга?',
              'Do the increase and the decrease cancel each other?',
            ),
            S(`$(1 + ${pct / 100})(1 - ${pct / 100}) = 1 - ${pct / 100}^2$`),
            S(`$${A}\\cdot ${(10000 - pct * pct) / 10000}$`),
          ],
          `${A}*(1 + S(${pct})/100)*(1 - S(${pct})/100)`,
          String(res),
        );
      }
      const a1 = r.int(-5, 10);
      const d = r.int(2, 7);
      const n = r.int(8, 20);
      const sum = (k: number) => (k * (2 * a1 + (k - 1) * d)) / 2;
      const an = a1 + (n - 1) * d;
      return mc(
        T(
          `Arifmetik progressiyada $a_1 = ${a1}$, $d = ${d}$. Dastlabki $${n}$ ta hadning yig'indisini toping.`,
          `В арифметической прогрессии $a_1 = ${a1}$, $d = ${d}$. Найдите сумму первых $${n}$ членов.`,
          `In an arithmetic progression $a_1 = ${a1}$ and $d = ${d}$. Find the sum of the first $${n}$ terms.`,
        ),
        m$(sum(n)),
        [m$(sum(n - 1)), m$(sum(n + 1)), m$(n * (a1 + an))],
        [
          T(
            `$a_{${n}} = ${a1} + ${n - 1}\\cdot ${d} = ${an}$. Baholash: yig'indi $\\approx$ hadlar soni $\\times$ o'rta had $= ${n}\\cdot\\frac{${a1} + ${an}}{2}$.`,
            `$a_{${n}} = ${a1} + ${n - 1}\\cdot ${d} = ${an}$. Оценка: сумма $\\approx$ число членов $\\times$ средний член $= ${n}\\cdot\\frac{${a1} + ${an}}{2}$.`,
            `$a_{${n}} = ${a1} + ${n - 1}\\cdot ${d} = ${an}$. Estimate: sum $\\approx$ number of terms $\\times$ middle term $= ${n}\\cdot\\frac{${a1} + ${an}}{2}$.`,
          ),
          T(
            `$S_{${n}} = \\frac{(${a1} + ${an})\\cdot ${n}}{2} = ${sum(n)}$. $${n * (a1 + an)}$ — ikkiga bo'lish unutilgan tuzoq.`,
            `$S_{${n}} = \\frac{(${a1} + ${an})\\cdot ${n}}{2} = ${sum(n)}$. $${n * (a1 + an)}$ — ловушка: забыли деление на 2.`,
            `$S_{${n}} = \\frac{(${a1} + ${an})\\cdot ${n}}{2} = ${sum(n)}$. $${n * (a1 + an)}$ is the trap of forgetting to divide by 2.`,
          ),
        ],
        [
          T(
            'Avval oxirgi hadni toping.',
            'Сначала найдите последний член.',
            'First find the last term.',
          ),
          S(`$S_n = \\frac{(a_1 + a_n)\\,n}{2}$`),
          S(`$a_{${n}} = ${an}$`),
        ],
        `${n}*(2*${par(a1)} + ${n - 1}*${d})/2`,
        String(sum(n)),
      );
    },
  },
};

// ───────────────────────────── Milliy sertifikat: open tasks ─────────────────────────────
const sumOf = (list: string) => `(lambda t: t[0] + t[1])(${list} + [0])`;

const msOpen: SkillDef = {
  id: 'ms-open-tasks',
  title: T(
    'Ochiq topshiriqlar: yechimni yozish va javobni tekshirish',
    'Открытые задания: запись решения и проверка ответа',
    'Open tasks: writing the solution and checking the answer',
  ),
  theory: T(
    "Ochiq topshiriqda javob variantlari yo'q: yechimni o'zingiz yozasiz va son javob kiritasiz, shuning uchun tekshiruv majburiy qadam. Yechimni yozish tartibi: 1) aniqlanish sohasini (ODZ) yozing: maxraj $\\ne 0$, ildiz ostidagi ifoda $\\ge 0$, logarifm argumenti $>0$, asos $>0$ va $\\ne 1$; 2) teng kuchli almashtirishlar bilan tenglamani yeching; 3) har bir topilgan ildizni sohaga va dastlabki tenglamaga qo'yib tekshiring; 4) savolga aynan javob bering (ildizlar yig'indisi, eng kattasi va h.k.). Kvadratga ko'tarish, maxrajdan qutulish va logarifmlarni birlashtirish chet ildizlar paydo qiladi. Misol: $\\sqrt{x+3}=x-3$. Kvadratga ko'taramiz: $x^2-7x+6=0$, $x=1$ yoki $x=6$. Tekshiruv: $x=1$ da o'ng tomon $-2<0$ — chet ildiz; $x=6$: $\\sqrt9=3$ — to'g'ri. Javob: $6$. Tipik xatolar: chet ildizni javobga qo'shish ($1+6=7$ deb yozish), $\\log_x$ da $x=1$ asosni tekshirmaslik, maxrajni nolga aylantiradigan sonni qoldirish.",
    'В открытом задании вариантов нет: вы записываете решение и вводите числовой ответ, поэтому проверка — обязательный шаг. Порядок записи решения: 1) выпишите ОДЗ: знаменатель $\\ne 0$, подкоренное выражение $\\ge 0$, аргумент логарифма $>0$, основание $>0$ и $\\ne 1$; 2) решите уравнение равносильными преобразованиями; 3) каждый найденный корень проверьте по ОДЗ и подстановкой в исходное уравнение; 4) ответьте ровно на вопрос (сумма корней, наибольший корень и т.д.). Возведение в квадрат, освобождение от знаменателя и объединение логарифмов порождают посторонние корни. Пример: $\\sqrt{x+3}=x-3$. Возводим в квадрат: $x^2-7x+6=0$, $x=1$ или $x=6$. Проверка: при $x=1$ правая часть $-2<0$ — посторонний корень; $x=6$: $\\sqrt9=3$ — верно. Ответ: $6$. Типичные ошибки: включить посторонний корень в ответ (записать $1+6=7$), не проверить основание $x=1$ в $\\log_x$, оставить число, обращающее знаменатель в ноль.',
    'An open task has no answer choices: you write the solution and enter a number, so checking is a required step. How to write the solution: 1) state the domain: denominator $\\ne 0$, expression under a root $\\ge 0$, argument of a logarithm $>0$, base $>0$ and $\\ne 1$; 2) solve with equivalent transformations; 3) check every root against the domain and by substitution into the original equation; 4) answer exactly what is asked (sum of roots, largest root, etc.). Squaring, clearing denominators and combining logarithms create extraneous roots. Example: $\\sqrt{x+3}=x-3$. Squaring gives $x^2-7x+6=0$, so $x=1$ or $x=6$. Check: at $x=1$ the right side is $-2<0$ — extraneous; $x=6$: $\\sqrt9=3$ — correct. Answer: $6$. Typical mistakes: adding the extraneous root to the answer (writing $1+6=7$), not checking the base $x=1$ in $\\log_x$, keeping a number that makes a denominator zero.',
  ),
  templates: {
    easy: (r) => {
      if (r.int(0, 1) === 0) {
        const s = r.int(-6, 9);
        let q = r.int(-6, 9);
        while (q === s) q = r.int(-6, 9);
        const both = q > s;
        const ans = both ? q + s : s;
        const eq = `${cv(pN(poly([1, 'x'], [-q, ''])), '\\sqrt')}{${poly([1, 'x'], [-s, ''])}} = 0`;
        return num(
          T(
            `$${eq}$ tenglamaning ildizlari yig'indisini toping.`,
            `Найдите сумму корней уравнения $${eq}$.`,
            `Find the sum of the roots of $${eq}$.`,
          ),
          ans,
          [
            T(
              `Soha: $x \\ge ${s}$. Ko'paytma nolga teng: $x = ${q}$ yoki $x = ${s}$.`,
              `ОДЗ: $x \\ge ${s}$. Произведение равно нулю: $x = ${q}$ или $x = ${s}$.`,
              `Domain: $x \\ge ${s}$. A product is zero: $x = ${q}$ or $x = ${s}$.`,
            ),
            both
              ? T(
                  `Ikkala son sohaga kiradi: yig'indi $${q} + ${par(s)} = ${ans}$.`,
                  `Оба числа входят в ОДЗ: сумма $${q} + ${par(s)} = ${ans}$.`,
                  `Both numbers are in the domain: the sum is $${q} + ${par(s)} = ${ans}$.`,
                )
              : T(
                  `$x = ${q} < ${s}$ — ildiz ostida manfiy son, chet ildiz. Javob: $${s}$.`,
                  `$x = ${q} < ${s}$ — под корнем отрицательное число, посторонний корень. Ответ: $${s}$.`,
                  `$x = ${q} < ${s}$ puts a negative number under the root — extraneous. Answer: $${s}$.`,
                ),
          ],
          [
            T(
              'Avval aniqlanish sohasini yozing.',
              'Сначала выпишите ОДЗ.',
              'First write down the domain.',
            ),
            T(
              "Har bir ko'paytuvchini nolga tenglang.",
              'Приравняйте каждый множитель к нулю.',
              'Set each factor equal to zero.',
            ),
            T(
              `$x = ${q}$ sohaga ($x \\ge ${s}$) kiradimi?`,
              `Входит ли $x = ${q}$ в ОДЗ ($x \\ge ${s}$)?`,
              `Is $x = ${q}$ in the domain ($x \\ge ${s}$)?`,
            ),
          ],
          sumOf(`[v for v in solve((x - ${par(q)})*sqrt(x - ${par(s)}), x) if v >= ${s}]`),
        );
      }
      const a = r.int(-6, 8);
      let root = r.int(-6, 9);
      while (root === a) root = r.int(-6, 9);
      const N = poly([1, 'x^2'], [-(root + a), 'x'], [root * a, '']);
      const D = poly([1, 'x'], [-a, '']);
      return num(
        T(
          `$\\frac{${N}}{${D}} = 0$ tenglamaning ildizlari yig'indisini toping.`,
          `Найдите сумму корней уравнения $\\frac{${N}}{${D}} = 0$.`,
          `Find the sum of the roots of $\\frac{${N}}{${D}} = 0$.`,
        ),
        root,
        [
          T(
            `Soha: $x \\ne ${a}$. Surat nolga teng: $${N} = 0$, ildizlar $${a}$ va $${root}$.`,
            `ОДЗ: $x \\ne ${a}$. Числитель равен нулю: $${N} = 0$, корни $${a}$ и $${root}$.`,
            `Domain: $x \\ne ${a}$. The numerator is zero: $${N} = 0$ has roots $${a}$ and $${root}$.`,
          ),
          T(
            `$x = ${a}$ maxrajni nolga aylantiradi — chet ildiz. Javob: $${root}$ (tuzoq: $${root + a}$).`,
            `$x = ${a}$ обращает знаменатель в ноль — посторонний корень. Ответ: $${root}$ (ловушка: $${root + a}$).`,
            `$x = ${a}$ makes the denominator zero — extraneous. Answer: $${root}$ (trap: $${root + a}$).`,
          ),
        ],
        [
          T(
            "Kasr qachon nolga teng bo'ladi?",
            'Когда дробь равна нулю?',
            'When is a fraction equal to zero?',
          ),
          T(
            'Surat $0$, maxraj esa $0$ emas.',
            'Числитель равен $0$, а знаменатель не равен $0$.',
            'The numerator is $0$ and the denominator is not.',
          ),
          T(
            `Suratning ildizlaridan birini maxraj taqiqlaydi: $x \\ne ${a}$.`,
            `Один из корней числителя запрещён знаменателем: $x \\ne ${a}$.`,
            `The denominator forbids one of the numerator's roots: $x \\ne ${a}$.`,
          ),
        ],
        sumOf(`solve((x**2 - ${par(root + a)}*x + ${par(root * a)})/(x - ${par(a)}), x)`),
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const b = r.int(0, 6);
        const k = r.int(2, 6);
        const root = b + k;
        const a = k * k - root;
        const ext = b + 1 - k;
        const L = poly([1, 'x'], [a, '']);
        const R = poly([1, 'x'], [-b, '']);
        return num(
          T(
            `$\\sqrt{${L}} = ${R}$ tenglamani yeching. Bir nechta ildiz bo'lsa, ularning yig'indisini yozing.`,
            `Решите уравнение $\\sqrt{${L}} = ${R}$. Если корней несколько, запишите их сумму.`,
            `Solve $\\sqrt{${L}} = ${R}$. If there are several roots, give their sum.`,
          ),
          root,
          [
            T(
              `Soha: $${R} \\ge 0$. Kvadratga ko'taramiz: $${L} = ${pN(R)}^2$, ya'ni $${poly([1, 'x^2'], [-(2 * b + 1), 'x'], [b * b - a, ''])} = 0$, ildizlar $${ext}$ va $${root}$.`,
              `Условие: $${R} \\ge 0$. Возводим в квадрат: $${L} = ${pN(R)}^2$, т.е. $${poly([1, 'x^2'], [-(2 * b + 1), 'x'], [b * b - a, ''])} = 0$, корни $${ext}$ и $${root}$.`,
              `Condition: $${R} \\ge 0$. Squaring: $${L} = ${pN(R)}^2$, i.e. $${poly([1, 'x^2'], [-(2 * b + 1), 'x'], [b * b - a, ''])} = 0$ with roots $${ext}$ and $${root}$.`,
            ),
            T(
              `Tekshiruv: $x = ${ext}$ da o'ng tomon $${ext - b} < 0$ — chet ildiz; $x = ${root}$: $\\sqrt{${k * k}} = ${k}$ — to'g'ri. Javob: $${root}$.`,
              `Проверка: при $x = ${ext}$ правая часть $${ext - b} < 0$ — посторонний корень; $x = ${root}$: $\\sqrt{${k * k}} = ${k}$ — верно. Ответ: $${root}$.`,
              `Check: at $x = ${ext}$ the right side is $${ext - b} < 0$ — extraneous; $x = ${root}$: $\\sqrt{${k * k}} = ${k}$ — correct. Answer: $${root}$.`,
            ),
          ],
          [
            T(
              "Kvadratga ko'tarishdan oldin o'ng tomon manfiy bo'lmasligi shartini yozing.",
              'Перед возведением в квадрат запишите условие неотрицательности правой части.',
              'Before squaring, write the condition that the right side is non-negative.',
            ),
            T(
              `Kvadratga ko'taring: $${L} = ${pN(R)}^2$ — bu kvadrat tenglama, uning ikkala ildizini toping.`,
              `Возведите в квадрат: $${L} = ${pN(R)}^2$ — это квадратное уравнение; найдите оба его корня.`,
              `Square both sides: $${L} = ${pN(R)}^2$ is a quadratic equation; find both of its roots.`,
            ),
            T(
              `Har bir ildizni $${R} \\ge 0$ shartiga qo'yib tekshiring: kichik ildiz $${ext}$ chet ildiz bo'lib chiqadi.`,
              `Проверьте каждый корень условием $${R} \\ge 0$: меньший корень $${ext}$ окажется посторонним.`,
              `Check each root against $${R} \\ge 0$: the smaller root $${ext}$ turns out to be extraneous.`,
            ),
          ],
          sumOf(`solve(sqrt(x + ${par(a)}) - (x - ${b}), x)`),
        );
      }
      const a = r.int(-5, 6);
      const i = r.int(0, 2);
      const j = r.int(i + 1, 3);
      const u = 2 ** i;
      const delta = 2 ** j - u;
      const b = a - delta;
      const c = i + j;
      const ans = a + u;
      const ext = a - 2 ** j;
      const E1 = poly([1, 'x'], [-a, '']);
      const E2 = poly([1, 'x'], [-b, '']);
      return num(
        T(
          `$\\log_2(${E1}) + \\log_2(${E2}) = ${c}$ tenglamani yeching. Bir nechta ildiz bo'lsa, yig'indisini yozing.`,
          `Решите уравнение $\\log_2(${E1}) + \\log_2(${E2}) = ${c}$. Если корней несколько, запишите их сумму.`,
          `Solve $\\log_2(${E1}) + \\log_2(${E2}) = ${c}$. If there are several roots, give their sum.`,
        ),
        ans,
        [
          T(
            `Soha: $x > ${a}$ va $x > ${b}$, ya'ni $x > ${a}$. Logarifmlarni birlashtiramiz: $(${E1})(${E2}) = 2^{${c}} = ${2 ** c}$, ildizlar $${ext}$ va $${ans}$.`,
            `ОДЗ: $x > ${a}$ и $x > ${b}$, т.е. $x > ${a}$. Объединяем логарифмы: $(${E1})(${E2}) = 2^{${c}} = ${2 ** c}$, корни $${ext}$ и $${ans}$.`,
            `Domain: $x > ${a}$ and $x > ${b}$, i.e. $x > ${a}$. Combine the logs: $(${E1})(${E2}) = 2^{${c}} = ${2 ** c}$, roots $${ext}$ and $${ans}$.`,
          ),
          T(
            `$x = ${ext}$ sohaga kirmaydi (logarifm argumenti manfiy). Tekshiruv: $\\log_2 ${u} + \\log_2 ${2 ** j} = ${i} + ${j} = ${c}$. Javob: $${ans}$.`,
            `$x = ${ext}$ не входит в ОДЗ (аргумент логарифма отрицателен). Проверка: $\\log_2 ${u} + \\log_2 ${2 ** j} = ${i} + ${j} = ${c}$. Ответ: $${ans}$.`,
            `$x = ${ext}$ is outside the domain (negative log argument). Check: $\\log_2 ${u} + \\log_2 ${2 ** j} = ${i} + ${j} = ${c}$. Answer: $${ans}$.`,
          ),
        ],
        [
          T(
            "Logarifm argumentlari musbat bo'lishi kerak.",
            'Аргументы логарифмов должны быть положительны.',
            'The arguments of the logarithms must be positive.',
          ),
          S(`$\\log_2 A + \\log_2 B = \\log_2(AB)$`),
          T(
            `Ildizlar $${ext}$ va $${ans}$; qaysi biri $x > ${a}$ ni qanoatlantiradi?`,
            `Корни $${ext}$ и $${ans}$; какой удовлетворяет $x > ${a}$?`,
            `The roots are $${ext}$ and $${ans}$; which satisfies $x > ${a}$?`,
          ),
        ],
        sumOf(`[v for v in solve((x - ${par(a)})*(x - ${par(b)}) - 2**${c}, x) if v > ${a}]`),
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const a = r.int(-4, 5);
        let root = r.int(-6, 8);
        while (root === a) root = r.int(-6, 8);
        const M = r.nz(-9, 9);
        const P = a * root + M;
        const Q = a + root;
        const D = poly([1, 'x'], [-a, '']);
        const eq = `\\frac{${poly([1, 'x^2'], [P, ''])}}{${D}} = \\frac{${poly([Q, 'x'], [M, ''])}}{${D}}`;
        const quad = poly([1, 'x^2'], [-Q, 'x'], [P - M, '']);
        return num(
          T(
            `$${eq}$ tenglamaning ildizlari yig'indisini toping.`,
            `Найдите сумму корней уравнения $${eq}$.`,
            `Find the sum of the roots of $${eq}$.`,
          ),
          root,
          [
            T(
              `Soha: $x \\ne ${a}$. Maxrajlar teng, suratlarni tenglaymiz: $${quad} = 0$.`,
              `ОДЗ: $x \\ne ${a}$. Знаменатели равны, приравниваем числители: $${quad} = 0$.`,
              `Domain: $x \\ne ${a}$. The denominators are equal, so equate numerators: $${quad} = 0$.`,
            ),
            T(
              `Viet: ildizlar $${a}$ va $${root}$ (yig'indi $${Q}$, ko'paytma $${P - M}$). $x = ${a}$ sohaga kirmaydi, javob $${root}$, $${Q}$ emas.`,
              `Виет: корни $${a}$ и $${root}$ (сумма $${Q}$, произведение $${P - M}$). $x = ${a}$ не входит в ОДЗ, ответ $${root}$, а не $${Q}$.`,
              `Vieta: the roots are $${a}$ and $${root}$ (sum $${Q}$, product $${P - M}$). $x = ${a}$ is excluded, so the answer is $${root}$, not $${Q}$.`,
            ),
          ],
          [
            T(
              "Maxraj nolga teng bo'lmasligi kerak — buni yozib qo'ying.",
              'Знаменатель не равен нулю — запишите это.',
              'The denominator cannot be zero — write that down.',
            ),
            S(`$${quad} = 0$`),
            T(
              `Kvadrat tenglamaning ildizlaridan biri $${a}$ ga teng emasmi?`,
              `Не равен ли один из корней $${a}$?`,
              `Is one of the roots equal to $${a}$?`,
            ),
          ],
          sumOf(
            `solve((x**2 + ${par(P)})/(x - ${par(a)}) - (${Q}*x + ${par(M)})/(x - ${par(a)}), x)`,
          ),
        );
      }
      const root = r.int(2, 9);
      let other = r.pick([1, -r.int(1, 6)]);
      if (other === -root) other = 1;
      const A = root + other;
      const B = root * other;
      const arg = poly([A, 'x'], [-B, '']);
      return num(
        T(
          `$\\log_x(${arg}) = 2$ tenglamani yeching. Bir nechta ildiz bo'lsa, yig'indisini yozing.`,
          `Решите уравнение $\\log_x(${arg}) = 2$. Если корней несколько, запишите их сумму.`,
          `Solve $\\log_x(${arg}) = 2$. If there are several roots, give their sum.`,
        ),
        root,
        [
          T(
            `Soha: asos $x > 0$, $x \\ne 1$, argument $${arg} > 0$. Ta'rif bo'yicha: $x^2 = ${arg}$, ya'ni $${poly([1, 'x^2'], [-A, 'x'], [B, ''])} = 0$, ildizlar $${other}$ va $${root}$.`,
            `ОДЗ: основание $x > 0$, $x \\ne 1$, аргумент $${arg} > 0$. По определению: $x^2 = ${arg}$, т.е. $${poly([1, 'x^2'], [-A, 'x'], [B, ''])} = 0$, корни $${other}$ и $${root}$.`,
            `Domain: base $x > 0$, $x \\ne 1$, argument $${arg} > 0$. By definition $x^2 = ${arg}$, i.e. $${poly([1, 'x^2'], [-A, 'x'], [B, ''])} = 0$ with roots $${other}$ and $${root}$.`,
          ),
          T(
            `$x = ${other}$ asos bo'la olmaydi ${pN(other === 1 ? 'asos $1$ ga teng' : 'asos manfiy')}. $x = ${root}$: $\\log_{${root}} ${root * root} = 2$ — to'g'ri. Javob: $${root}$.`,
            `$x = ${other}$ не может быть основанием ${pN(other === 1 ? 'основание равно $1$' : 'основание отрицательно')}. $x = ${root}$: $\\log_{${root}} ${root * root} = 2$ — верно. Ответ: $${root}$.`,
            `$x = ${other}$ cannot be a base ${pN(other === 1 ? 'the base equals $1$' : 'the base is negative')}. $x = ${root}$: $\\log_{${root}} ${root * root} = 2$ — correct. Answer: $${root}$.`,
          ),
        ],
        [
          T(
            "Logarifm asosiga qanday shartlar qo'yiladi?",
            'Какие условия накладываются на основание логарифма?',
            'What conditions must the base of a logarithm satisfy?',
          ),
          S(`$\\log_x M = 2 \\iff x^2 = M$`),
          T(
            `Ildizlar $${other}$ va $${root}$; $x > 0$, $x \\ne 1$ shartini tekshiring.`,
            `Корни $${other}$ и $${root}$; проверьте условие $x > 0$, $x \\ne 1$.`,
            `The roots are $${other}$ and $${root}$; check $x > 0$, $x \\ne 1$.`,
          ),
        ],
        sumOf(`[v for v in solve(x**2 - ${par(A)}*x + ${par(B)}, x) if v > 0 and v != 1]`),
      );
    },
  },
};

// ───────────────────────────── Abituriyent: test strategy ─────────────────────────────
const abStrategy: SkillDef = {
  id: 'ab-test-strategy',
  title: T(
    'Test vaqtini boshqarish va variantlarni chiqarib tashlash',
    'Управление временем и исключение вариантов',
    'Managing test time and eliminating options',
  ),
  theory: T(
    "Abituriyent testida vaqt cheklangan, shuning uchun har bir savolga o'rtacha 2 daqiqa ajrating: bir daqiqada yo'l topilmasa, savolni belgilab o'tib keting va oxirida qayting. Tez chiqarib tashlash usullari: 1) oxirgi raqam: $a\\cdot b$ ning oxirgi raqami faqat $a$ va $b$ ning oxirgi raqamlariga bog'liq; darajalarning oxirgi raqamlari davriy ($7^1,7^2,7^3,7^4$ uchun $7,9,3,1$); 2) bo'linish belgilari: $9$ ga (va $3$ ga) bo'linish raqamlar yig'indisi bilan tekshiriladi; 3) juft-toqlik va ishora; 4) tartibni baholash: $\\sqrt{50}\\approx7$, $\\frac{11}{12}$ va $\\frac{12}{13}$ dan $1$ ga yaqinrog'i kattaroq; 5) maxsus qiymat: ayniyatni tanlashda $x=1$ ni qo'ying va har bir variantni hisoblang. Misol: $37\\cdot27$ qaysi: $989$, $999$, $1009$, $1008$? Natija $9$ ga bo'linadi va $9$ bilan tugaydi ($7\\cdot7=49$) — faqat $999$. Tipik xatolar: uzun hisob bilan vaqtni yo'qotish, javob tartibini tekshirmaslik, bo'linish belgisini $3$ va $9$ uchun adashtirish.",
    'На абитуриентском тесте время ограничено, поэтому в среднем отводите на вопрос 2 минуты: если за минуту путь не найден, пометьте вопрос и вернитесь в конце. Приёмы быстрого исключения: 1) последняя цифра: последняя цифра $a\\cdot b$ зависит только от последних цифр $a$ и $b$; последние цифры степеней периодичны ($7^1,7^2,7^3,7^4$ дают $7,9,3,1$); 2) признаки делимости: на $9$ (и на $3$) проверяют по сумме цифр; 3) чётность и знак; 4) оценка порядка: $\\sqrt{50}\\approx7$, из $\\frac{11}{12}$ и $\\frac{12}{13}$ больше та, что ближе к $1$; 5) частное значение: выбирая тождество, подставьте $x=1$ и вычислите каждый вариант. Пример: чему равно $37\\cdot27$: $989$, $999$, $1009$, $1008$? Результат делится на $9$ и оканчивается на $9$ ($7\\cdot7=49$) — подходит только $999$. Типичные ошибки: терять время на длинные вычисления, не проверять порядок ответа, путать признаки делимости на $3$ и на $9$.',
    'Time is limited on the university entrance test, so budget about 2 minutes per question: if you see no way in after a minute, mark the question and come back at the end. Fast elimination tricks: 1) last digit: the last digit of $a\\cdot b$ depends only on the last digits of $a$ and $b$; last digits of powers repeat ($7^1,7^2,7^3,7^4$ end in $7,9,3,1$); 2) divisibility rules: divisibility by $9$ (and by $3$) is checked with the digit sum; 3) parity and sign; 4) magnitude estimation: $\\sqrt{50}\\approx7$, and of $\\frac{11}{12}$ and $\\frac{12}{13}$ the one closer to $1$ is larger; 5) special values: when choosing an identity, plug in $x=1$ and evaluate every option. Example: which is $37\\cdot27$: $989$, $999$, $1009$, $1008$? The product is divisible by $9$ and ends in $9$ ($7\\cdot7=49$) — only $999$ fits. Typical mistakes: losing time on long computations, not checking the order of magnitude, mixing up the divisibility rules for $3$ and $9$.',
  ),
  templates: {
    easy: (r) => {
      if (r.int(0, 1) === 0) {
        const a = r.pick([2, 3, 4, 7, 8, 9]);
        const n = r.int(11, 60);
        const d = lastDigit(a, n);
        const cyc = [1, 2, 3, 4].map((k) => lastDigit(a, k));
        const rem = n % 4 === 0 ? 4 : n % 4;
        const others = [...new Set([...cyc, 1, 5, 0, 6])].filter((v) => v !== d);
        return mc(
          T(
            `$${a}^{${n}}$ sonining oxirgi raqami nechaga teng?`,
            `Какой последней цифрой оканчивается число $${a}^{${n}}$?`,
            `What is the last digit of $${a}^{${n}}$?`,
          ),
          m$(d),
          others.slice(0, 3).map(m$),
          [
            T(
              `Oxirgi raqamlar davriy: $${a}^1, ${a}^2, ${a}^3, ${a}^4$ uchun $${cyc.join(', ')}$, so'ng takrorlanadi (davr $4$ ga bo'linadi).`,
              `Последние цифры периодичны: $${a}^1, ${a}^2, ${a}^3, ${a}^4$ дают $${cyc.join(', ')}$, затем повтор (период делит $4$).`,
              `Last digits repeat: $${a}^1, ${a}^2, ${a}^3, ${a}^4$ end in $${cyc.join(', ')}$, then the pattern repeats (the period divides $4$).`,
            ),
            T(
              `$${n} = 4\\cdot ${Math.floor((n - 1) / 4)} + ${rem}$, demak oxirgi raqam $${a}^{${rem}}$ niki kabi: $${d}$.`,
              `$${n} = 4\\cdot ${Math.floor((n - 1) / 4)} + ${rem}$, значит последняя цифра как у $${a}^{${rem}}$: $${d}$.`,
              `$${n} = 4\\cdot ${Math.floor((n - 1) / 4)} + ${rem}$, so the last digit is that of $${a}^{${rem}}$: $${d}$.`,
            ),
          ],
          [
            T(
              'Darajani hisoblamang — faqat oxirgi raqamni kuzating.',
              'Не вычисляйте степень — следите только за последней цифрой.',
              'Do not compute the power — track only the last digit.',
            ),
            T(
              `$${a}$ ning dastlabki to'rtta darajasining oxirgi raqamlarini yozing.`,
              `Выпишите последние цифры первых четырёх степеней $${a}$.`,
              `Write the last digits of the first four powers of $${a}$.`,
            ),
            T(
              `$${n}$ ni $4$ ga bo'lgandagi qoldiqni toping.`,
              `Найдите остаток от деления $${n}$ на $4$.`,
              `Find the remainder of $${n}$ divided by $4$.`,
            ),
          ],
          `S(${a})**${n} - 10*floor(S(${a})**${n}/10)`,
          String(d),
        );
      }
      const a = r.int(13, 49);
      const b = r.pick([18, 27, 36, 45, 54, 63, 72]);
      const P = a * b;
      return mc(
        T(
          `Hisoblamasdan toping: $${a}\\cdot ${b}$ ga teng son qaysi?`,
          `Не вычисляя полностью, найдите: чему равно $${a}\\cdot ${b}$?`,
          `Without full computation, find the value of $${a}\\cdot ${b}$.`,
        ),
        m$(P),
        [m$(P + 10), m$(P - 10), m$(P + 9)],
        [
          T(
            `$${b}$ soni $9$ ga bo'linadi, demak ko'paytma ham $9$ ga bo'linadi: $${P + 10}$ va $${P - 10}$ ning raqamlar yig'indisi $9$ ga karrali emas — ular chiqadi.`,
            `$${b}$ делится на $9$, значит и произведение делится на $9$: у $${P + 10}$ и $${P - 10}$ сумма цифр не кратна $9$ — они отпадают.`,
            `$${b}$ is divisible by $9$, so the product is too: the digit sums of $${P + 10}$ and $${P - 10}$ are not multiples of $9$ — they drop out.`,
          ),
          T(
            `Oxirgi raqam: $${a % 10}\\cdot ${b % 10} = ${(a % 10) * (b % 10)}$, ko'paytma $${P % 10}$ bilan tugaydi — $${P + 9}$ chiqadi. Javob: $${P}$.`,
            `Последняя цифра: $${a % 10}\\cdot ${b % 10} = ${(a % 10) * (b % 10)}$, произведение оканчивается на $${P % 10}$ — $${P + 9}$ отпадает. Ответ: $${P}$.`,
            `Last digit: $${a % 10}\\cdot ${b % 10} = ${(a % 10) * (b % 10)}$, so the product ends in $${P % 10}$ — $${P + 9}$ is out. Answer: $${P}$.`,
          ),
        ],
        [
          T(
            `$${b}$ qaysi songa bo'linadi?`,
            `На какое число делится $${b}$?`,
            `What number divides $${b}$?`,
          ),
          T(
            "$9$ ga bo'linish belgisi — raqamlar yig'indisi.",
            'Признак делимости на $9$ — сумма цифр.',
            'Divisibility by $9$ — use the digit sum.',
          ),
          T(
            `Qolgan ikki variantni oxirgi raqam bilan ajrating: $${a % 10}\\cdot ${b % 10}$ ning oxirgi raqami.`,
            `Оставшиеся два варианта различите по последней цифре: последняя цифра $${a % 10}\\cdot ${b % 10}$.`,
            `Separate the last two options by their last digit: the last digit of $${a % 10}\\cdot ${b % 10}$.`,
          ),
        ],
        `${a}*${b}`,
        String(P),
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const ns = r
          .shuffle([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19])
          .slice(0, 4);
        const inverse = r.int(0, 1) === 1;
        const best = inverse ? Math.min(...ns) : Math.max(...ns);
        const f = (n: number) => (inverse ? `\\frac{${n + 1}}{${n}}` : `\\frac{${n}}{${n + 1}}`);
        const rest = ns.filter((n) => n !== best);
        const vals = ns.map((n) =>
          inverse ? `Rational(${n + 1}, ${n})` : `Rational(${n}, ${n + 1})`,
        );
        return mc(
          T(
            `Qaysi kasr eng katta: $${ns.map(f).join('$, $')}$?`,
            `Какая дробь наибольшая: $${ns.map(f).join('$, $')}$?`,
            `Which fraction is the largest: $${ns.map(f).join('$, $')}$?`,
          ),
          m$(f(best)),
          rest.map((n) => m$(f(n))),
          [
            inverse
              ? T(
                  `$\\frac{n+1}{n} = 1 + \\frac{1}{n}$: qo'shimcha $\\frac{1}{n}$ qancha katta bo'lsa, kasr shuncha katta, ya'ni $n$ eng kichik bo'lishi kerak.`,
                  `$\\frac{n+1}{n} = 1 + \\frac{1}{n}$: чем больше добавка $\\frac{1}{n}$, тем больше дробь, т.е. $n$ должно быть наименьшим.`,
                  `$\\frac{n+1}{n} = 1 + \\frac{1}{n}$: the larger the extra $\\frac{1}{n}$, the larger the fraction, so $n$ must be smallest.`,
                )
              : T(
                  `$\\frac{n}{n+1} = 1 - \\frac{1}{n+1}$: $1$ dan farq qancha kichik bo'lsa, kasr shuncha katta, ya'ni $n$ eng katta bo'lishi kerak.`,
                  `$\\frac{n}{n+1} = 1 - \\frac{1}{n+1}$: чем меньше отличие от $1$, тем больше дробь, т.е. $n$ должно быть наибольшим.`,
                  `$\\frac{n}{n+1} = 1 - \\frac{1}{n+1}$: the smaller the gap to $1$, the larger the fraction, so $n$ must be largest.`,
                ),
            T(
              `Javob: $${f(best)}$ — umumiy maxrajga keltirish shart emas.`,
              `Ответ: $${f(best)}$ — приводить к общему знаменателю не нужно.`,
              `Answer: $${f(best)}$ — no common denominator needed.`,
            ),
          ],
          [
            T(
              'Kasrlarni $1$ bilan solishtiring.',
              'Сравните дроби с $1$.',
              'Compare each fraction with $1$.',
            ),
            S(
              inverse
                ? `$\\frac{n+1}{n} = 1 + \\frac{1}{n}$`
                : `$\\frac{n}{n+1} = 1 - \\frac{1}{n+1}$`,
            ),
            T(
              inverse
                ? 'Eng kichik maxrajli kasrni tanlang.'
                : 'Eng katta maxrajli kasrni tanlang.',
              inverse
                ? 'Выберите дробь с наименьшим знаменателем.'
                : 'Выберите дробь с наибольшим знаменателем.',
              inverse
                ? 'Pick the fraction with the smallest denominator.'
                : 'Pick the fraction with the largest denominator.',
            ),
          ],
          `Max(${vals.join(', ')})`,
          inverse ? `${best + 1}/${best}` : `${best}/${best + 1}`,
        );
      }
      const a = r.int(2, 9);
      if (r.int(0, 1) === 0) {
        const e = `(x + ${a})^2 - (x - ${a})^2`;
        return mc(
          T(`Ifodani soddalashtiring: $${e}$.`, `Упростите выражение $${e}$.`, `Simplify $${e}$.`),
          m$(`${cv(4 * a, 'x')}`),
          [m$(`${cv(2 * a, 'x')}`), m$(`${2 * a * a}`), m$(`${cv(4 * a, 'x')}^2`)],
          [
            T(
              `Maxsus qiymat: $x = 1$ ni qo'yamiz: $${(1 + a) ** 2} - ${(1 - a) ** 2} = ${4 * a}$. Variantlar: $${4 * a}$, $${2 * a}$, $${2 * a * a}$, $${4 * a}$ — $x = 2$ bilan ham tekshiramiz: $${(2 + a) ** 2 - (2 - a) ** 2}$, bu faqat $${cv(4 * a, 'x')}$ ga mos.`,
              `Частное значение: подставим $x = 1$: $${(1 + a) ** 2} - ${(1 - a) ** 2} = ${4 * a}$. Варианты дают $${4 * a}$, $${2 * a}$, $${2 * a * a}$, $${4 * a}$ — проверим ещё $x = 2$: $${(2 + a) ** 2 - (2 - a) ** 2}$, подходит только $${cv(4 * a, 'x')}$.`,
              `Special value: plug in $x = 1$: $${(1 + a) ** 2} - ${(1 - a) ** 2} = ${4 * a}$. The options give $${4 * a}$, $${2 * a}$, $${2 * a * a}$, $${4 * a}$ — check $x = 2$ too: $${(2 + a) ** 2 - (2 - a) ** 2}$, which only $${cv(4 * a, 'x')}$ matches.`,
            ),
            S(`$(x + ${a})^2 - (x - ${a})^2 = (2x)(${2 * a}) = ${cv(4 * a, 'x')}$`),
          ],
          [
            T(
              'Ochib chiqmasdan, $x$ ga oddiy qiymat bering.',
              'Не раскрывая скобки, подставьте простое значение $x$.',
              'Without expanding, plug in a simple value of $x$.',
            ),
            T(
              "$x = 1$ va $x = 2$ ni qo'yib ko'ring.",
              'Попробуйте $x = 1$ и $x = 2$.',
              'Try $x = 1$ and $x = 2$.',
            ),
            S(`$A^2 - B^2 = (A - B)(A + B)$`),
          ],
          `((x + ${a})**2 - (x - ${a})**2).subs(x, 1)`,
          String(4 * a),
        );
      }
      const e = `(x + ${a})^2 - x(x + ${2 * a})`;
      return mc(
        T(`Ifodani soddalashtiring: $${e}$.`, `Упростите выражение $${e}$.`, `Simplify $${e}$.`),
        m$(a * a),
        [m$(`${cv(2 * a, 'x')}`), m$(`${a * a} + ${cv(2 * a, 'x')}`), m$(0)],
        [
          T(
            `Maxsus qiymat: $x = 0$ da ifoda $${a * a} - 0 = ${a * a}$; bu $${cv(2 * a, 'x')}$ va $0$ ni chiqaradi. $x = 1$ da: $${(1 + a) ** 2} - ${1 + 2 * a} = ${a * a}$ — $${a * a} + ${cv(2 * a, 'x')}$ ham chiqadi.`,
            `Частное значение: при $x = 0$ выражение равно $${a * a} - 0 = ${a * a}$; это исключает $${cv(2 * a, 'x')}$ и $0$. При $x = 1$: $${(1 + a) ** 2} - ${1 + 2 * a} = ${a * a}$ — отпадает и $${a * a} + ${cv(2 * a, 'x')}$.`,
            `Special value: at $x = 0$ the expression is $${a * a} - 0 = ${a * a}$, ruling out $${cv(2 * a, 'x')}$ and $0$. At $x = 1$: $${(1 + a) ** 2} - ${1 + 2 * a} = ${a * a}$ — so $${a * a} + ${cv(2 * a, 'x')}$ is out too.`,
          ),
          S(`$x^2 + ${cv(2 * a, 'x')} + ${a * a} - x^2 - ${cv(2 * a, 'x')} = ${a * a}$`),
        ],
        [
          T("$x = 0$ ni qo'yib ko'ring.", 'Подставьте $x = 0$.', 'Plug in $x = 0$.'),
          T(
            'Qolgan variantlarni $x = 1$ bilan tekshiring.',
            'Оставшиеся варианты проверьте при $x = 1$.',
            'Check the remaining options at $x = 1$.',
          ),
          S(`$(x + ${a})^2 = x^2 + ${cv(2 * a, 'x')} + ${a * a}$`),
        ],
        `((x + ${a})**2 - x*(x + ${2 * a})).subs(x, 1)`,
        String(a * a),
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        let dg: number[] = [];
        let s0 = 0;
        do {
          dg = [r.int(1, 9), r.int(0, 9), r.int(0, 9), r.int(0, 9)];
          s0 = dg.reduce((u, v) => u + v, 0);
        } while (s0 % 9 === 0);
        const need = 9 - (s0 % 9);
        const numTex = `\\overline{${dg[0]}${dg[1]}a${dg[2]}${dg[3]}}`;
        const others = r
          .shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((v) => v !== need))
          .slice(0, 3);
        return mc(
          T(
            `$${numTex}$ besh xonali son $9$ ga bo'linadi. $a$ raqamini toping.`,
            `Пятизначное число $${numTex}$ делится на $9$. Найдите цифру $a$.`,
            `The five-digit number $${numTex}$ is divisible by $9$. Find the digit $a$.`,
          ),
          m$(need),
          others.map(m$),
          [
            T(
              `$9$ ga bo'linish belgisi: raqamlar yig'indisi $${dg.join(' + ')} + a = ${s0} + a$ $9$ ga karrali bo'lishi kerak.`,
              `Признак делимости на $9$: сумма цифр $${dg.join(' + ')} + a = ${s0} + a$ должна делиться на $9$.`,
              `Divisibility by $9$: the digit sum $${dg.join(' + ')} + a = ${s0} + a$ must be a multiple of $9$.`,
            ),
            T(
              `$${s0}$ dan keyingi $9$ ga karrali son $${s0 + need}$, demak $a = ${need}$ (yagona raqam).`,
              `Ближайшее кратное $9$ после $${s0}$ — $${s0 + need}$, значит $a = ${need}$ (единственная цифра).`,
              `The next multiple of $9$ after $${s0}$ is $${s0 + need}$, so $a = ${need}$ (the only digit that works).`,
            ),
          ],
          [
            T(
              "Sonni $9$ ga bo'lmang — belgidan foydalaning.",
              'Не делите число на $9$ — используйте признак.',
              'Do not divide by $9$ — use the rule.',
            ),
            T(
              "Ma'lum raqamlar yig'indisini toping.",
              'Найдите сумму известных цифр.',
              'Add up the known digits.',
            ),
            T(
              `$${s0} + a$ qachon $9$ ga bo'linadi?`,
              `Когда $${s0} + a$ делится на $9$?`,
              `When is $${s0} + a$ divisible by $9$?`,
            ),
          ],
          `9*ceiling(Rational(${s0}, 9)) - ${s0}`,
          String(need),
        );
      }
      if (kind === 1) {
        const sq = new Set([4, 9, 16, 25, 36, 49, 64, 81]);
        let a = 0;
        let b = 0;
        let v = 0;
        do {
          a = r.int(2, 99);
          b = r.int(2, 99);
          v = Math.sqrt(a) + Math.sqrt(b);
        } while (sq.has(a) || sq.has(b) || a === b || Math.abs(v - Math.round(v)) > 0.3);
        const n = Math.round(v);
        const fa = Math.floor(Math.sqrt(a));
        const fb = Math.floor(Math.sqrt(b));
        return mc(
          T(
            `$\\sqrt{${a}} + \\sqrt{${b}}$ ga eng yaqin butun son qaysi?`,
            `Какое целое число ближе всего к $\\sqrt{${a}} + \\sqrt{${b}}$?`,
            `Which integer is closest to $\\sqrt{${a}} + \\sqrt{${b}}$?`,
          ),
          m$(n),
          [m$(n - 1), m$(n + 1), m$(n + 2)],
          [
            T(
              `Baholaymiz: $${fa}^2 = ${fa * fa} < ${a} < ${(fa + 1) ** 2}$, demak $\\sqrt{${a}} \\approx ${Math.sqrt(a).toFixed(1)}$; xuddi shunday $\\sqrt{${b}} \\approx ${Math.sqrt(b).toFixed(1)}$.`,
              `Оцениваем: $${fa}^2 = ${fa * fa} < ${a} < ${(fa + 1) ** 2}$, значит $\\sqrt{${a}} \\approx ${Math.sqrt(a).toFixed(1)}$; аналогично $\\sqrt{${b}} \\approx ${Math.sqrt(b).toFixed(1)}$.`,
              `Estimate: $${fa}^2 = ${fa * fa} < ${a} < ${(fa + 1) ** 2}$, so $\\sqrt{${a}} \\approx ${Math.sqrt(a).toFixed(1)}$; likewise $\\sqrt{${b}} \\approx ${Math.sqrt(b).toFixed(1)}$ (between $${fb}$ and $${fb + 1}$).`,
            ),
            T(
              `Yig'indi $\\approx ${v.toFixed(1)}$, eng yaqin butun son $${n}$.`,
              `Сумма $\\approx ${v.toFixed(1)}$, ближайшее целое $${n}$.`,
              `The sum is $\\approx ${v.toFixed(1)}$, so the nearest integer is $${n}$.`,
            ),
          ],
          [
            T(
              "Har bir ildizni yaqin to'liq kvadratlar orqali baholang.",
              'Оцените каждый корень через ближайшие полные квадраты.',
              'Estimate each root using nearby perfect squares.',
            ),
            S(`$${fa} < \\sqrt{${a}} < ${fa + 1}$, $${fb} < \\sqrt{${b}} < ${fb + 1}$`),
            T(
              "Taxminiy qiymatlarni bir xonagacha qo'shing.",
              'Сложите приближения с точностью до десятых.',
              'Add the approximations to one decimal place.',
            ),
          ],
          `floor(sqrt(${a}) + sqrt(${b}) + S(1)/2)`,
          String(n),
        );
      }
      const a = r.pick([2, 3, 7, 8]);
      let b = r.pick([2, 3, 4, 7, 9]);
      if (b === a) b = 9;
      const n = r.int(10, 40);
      const m = r.int(10, 40);
      const da = lastDigit(a, n);
      const db = lastDigit(b, m);
      const d = (da + db) % 10;
      const others = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
        .filter((v) => v !== d)
        .sort((u, w) => Math.abs(u - d) - Math.abs(w - d))
        .slice(0, 3);
      return mc(
        T(
          `$${a}^{${n}} + ${b}^{${m}}$ yig'indining oxirgi raqamini toping.`,
          `Найдите последнюю цифру суммы $${a}^{${n}} + ${b}^{${m}}$.`,
          `Find the last digit of $${a}^{${n}} + ${b}^{${m}}$.`,
        ),
        m$(d),
        others.map(m$),
        [
          T(
            `Oxirgi raqamlar davri $4$ ga bo'linadi: $${a}^{${n}}$ ning oxirgi raqami $${a}^{${n % 4 || 4}}$ niki kabi, ya'ni $${da}$; $${b}^{${m}}$ niki $${b}^{${m % 4 || 4}}$ kabi, ya'ni $${db}$.`,
            `Период последних цифр делит $4$: $${a}^{${n}}$ оканчивается как $${a}^{${n % 4 || 4}}$, т.е. на $${da}$; $${b}^{${m}}$ — как $${b}^{${m % 4 || 4}}$, т.е. на $${db}$.`,
            `The period of last digits divides $4$: $${a}^{${n}}$ ends like $${a}^{${n % 4 || 4}}$, i.e. in $${da}$; $${b}^{${m}}$ ends like $${b}^{${m % 4 || 4}}$, i.e. in $${db}$.`,
          ),
          T(
            `$${da} + ${db} = ${da + db}$, oxirgi raqam $${d}$.`,
            `$${da} + ${db} = ${da + db}$, последняя цифра $${d}$.`,
            `$${da} + ${db} = ${da + db}$, so the last digit is $${d}$.`,
          ),
        ],
        [
          T(
            "Har bir qo'shiluvchining faqat oxirgi raqamini toping.",
            'Найдите только последнюю цифру каждого слагаемого.',
            'Find only the last digit of each term.',
          ),
          T(
            "Darajani $4$ ga bo'lgandagi qoldiqdan foydalaning.",
            'Используйте остаток показателя при делении на $4$.',
            'Use the remainder of the exponent divided by $4$.',
          ),
          S(`$${da} + ${db}$`),
        ],
        `(S(${a})**${n} + S(${b})**${m}) - 10*floor((S(${a})**${n} + S(${b})**${m})/10)`,
        String(d),
      );
    },
  },
};

// ───────────────────────────── GRE: Quantitative Comparison ─────────────────────────────
const QC = [
  opt('A miqdor katta', 'Величина A больше', 'Quantity A is greater'),
  opt('B miqdor katta', 'Величина B больше', 'Quantity B is greater'),
  opt('Ikkala miqdor teng', 'Величины равны', 'The two quantities are equal'),
  opt(
    "Munosabatni aniqlab bo'lmaydi",
    'Соотношение определить нельзя',
    'The relationship cannot be determined',
  ),
];
const QC_NAME: Record<number, Localized> = {
  1: T('A miqdor katta', 'величина A больше', 'Quantity A is greater'),
  2: T('B miqdor katta', 'величина B больше', 'Quantity B is greater'),
  3: T('miqdorlar teng', 'величины равны', 'the quantities are equal'),
  4: T(
    "munosabatni aniqlab bo'lmaydi",
    'соотношение определить нельзя',
    'the relationship cannot be determined',
  ),
};
const sgnCode = 'lambda d: 1 if d > 0 else (2 if d < 0 else 3)';
/** Code of A − B for a constant difference. */
const qc1 = (diff: string) => `${pN(sgnCode)}(${diff})`;
/** Code from A − B evaluated at two admissible points: 4 when the signs differ. */
const qc2 = (vars: string, diff: string, s1: string, s2: string) =>
  `(lambda c, f: (lambda s, t: 4 if s != t else s)(c(f(${s1})), c(f(${s2}))))(${sgnCode}, lambda ${vars}: ${diff})`;

function qc(
  cond: Localized | null,
  qa: Localized | string,
  qb: Localized | string,
  code: number,
  stepList: Localized[],
  hints: [Localized, Localized, Localized],
  verify: string,
): Draft {
  const A = typeof qa === 'string' ? S(qa) : qa;
  const B = typeof qb === 'string' ? S(qb) : qb;
  const c = cond ? cond : T('', '', '');
  const pre = (l: 'uz' | 'ru' | 'en') => (c[l] ? `${c[l]} ` : '');
  return mc(
    T(
      `${pre('uz')}A miqdor: ${A.uz}. B miqdor: ${B.uz}. Miqdorlarni taqqoslang.`,
      `${pre('ru')}Величина A: ${A.ru}. Величина B: ${B.ru}. Сравните величины.`,
      `${pre('en')}Quantity A: ${A.en}. Quantity B: ${B.en}. Compare the two quantities.`,
    ),
    QC[code - 1] as string,
    QC.filter((_, i) => i !== code - 1),
    [
      ...stepList,
      T(
        `Javob: ${QC_NAME[code]!.uz}.`,
        `Ответ: ${QC_NAME[code]!.ru}.`,
        `Answer: ${QC_NAME[code]!.en}.`,
      ),
    ],
    hints,
    verify,
    String(code),
  );
}
const cmpCode = (a: number, b: number) => (a > b ? 1 : a < b ? 2 : 3);

const greQC: SkillDef = {
  id: 'gre-u4-t3-s1',
  title: T(
    'Miqdorlarni taqqoslash (Quantitative Comparison)',
    'Сравнение величин (Quantitative Comparison)',
    'Quantitative Comparison',
  ),
  theory: T(
    "GRE ning Quantitative Comparison savollarida ikki miqdor — A va B — beriladi va har doim bir xil to'rtta javob bor: A katta, B katta, ular teng yoki munosabatni aniqlab bo'lmaydi. Strategiya: 1) aniq qiymatni hisoblash shart emas — ko'pincha $A-B$ ning ishorasini yoki $\\frac{A}{B}$ ni $1$ bilan solishtirish yetarli; 2) ikkala miqdorga bir xil amal qo'llash mumkin (bir xil sonni qo'shish, musbat songa ko'paytirish, ikkalasi musbat bo'lsa kvadratga ko'tarish), lekin manfiy songa ko'paytirib bo'lmaydi; 3) o'zgaruvchi bo'lsa, shartga mos turli qiymatlarni sinab ko'ring: musbat, manfiy, $0$, $1$, kasr ($\\frac12$), katta son. Agar ikki qiymat turli natija bersa — javob «aniqlab bo'lmaydi». Misol: $x>0$, A: $x^2$, B: $x$. $x=2$ da $4>2$, $x=\\frac12$ da $\\frac14<\\frac12$ — aniqlab bo'lmaydi. Tipik tuzoqlar: faqat butun musbat sonlarni sinash, $|x|$ va manfiy sonlarni unutish, faqat raqamlar bilan berilgan savolda «aniqlab bo'lmaydi»ni tanlash (son miqdorlar doim taqqoslanadi).",
    'В вопросах Quantitative Comparison на GRE даны две величины — A и B — и всегда одни и те же четыре ответа: A больше, B больше, они равны или соотношение определить нельзя. Стратегия: 1) точное значение вычислять не обязательно — часто достаточно знака $A-B$ или сравнения $\\frac{A}{B}$ с $1$; 2) к обеим величинам можно применять одинаковые действия (прибавить одно число, умножить на положительное число, возвести в квадрат, если обе положительны), но нельзя умножать на отрицательное число; 3) если есть переменная, пробуйте разные допустимые значения: положительное, отрицательное, $0$, $1$, дробь ($\\frac12$), большое число. Если два значения дают разный результат — ответ «определить нельзя». Пример: $x>0$, A: $x^2$, B: $x$. При $x=2$: $4>2$, при $x=\\frac12$: $\\frac14<\\frac12$ — определить нельзя. Типичные ловушки: проверять только целые положительные числа, забывать про $|x|$ и отрицательные значения, выбирать «нельзя определить» в задаче только с числами (числа всегда сравнимы).',
    'GRE Quantitative Comparison questions give two quantities, A and B, and always the same four answers: A is greater, B is greater, they are equal, or the relationship cannot be determined. Strategy: 1) you rarely need exact values — the sign of $A-B$, or comparing $\\frac{A}{B}$ with $1$, is usually enough; 2) you may apply the same operation to both quantities (add the same number, multiply by a positive number, square when both are positive), but never multiply by a negative number; 3) when there is a variable, test different admissible values: positive, negative, $0$, $1$, a fraction ($\\frac12$), a large number. If two values give different outcomes, the answer is "cannot be determined". Example: $x>0$, A: $x^2$, B: $x$. At $x=2$: $4>2$; at $x=\\frac12$: $\\frac14<\\frac12$ — cannot be determined. Typical traps: testing only positive integers, forgetting $|x|$ and negative values, and choosing "cannot be determined" when only numbers are involved (numbers can always be compared).',
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 3);
      if (kind === 0) {
        const vals = r.shuffle([12, 15, 20, 25, 30, 40, 60, 75, 80]);
        const p = vals[0]!;
        const q = vals[1]!;
        const eq = r.int(0, 1) === 0;
        const p2 = eq ? q : p + 5;
        const q2 = eq ? p : q;
        const A = (p * q) / 100;
        const B = (p2 * q2) / 100;
        const code = cmpCode(A, B);
        const pc = (x: number, y: number) =>
          T(`$${y}$ ning ${x}% i`, `${x}% от $${y}$`, `${x}% of $${y}$`);
        return qc(
          null,
          pc(p, q),
          pc(p2, q2),
          code,
          [
            T(
              `$${p}\\%\\cdot ${q} = \\frac{${p}\\cdot ${q}}{100} = ${A}$.`,
              `$${p}\\%\\cdot ${q} = \\frac{${p}\\cdot ${q}}{100} = ${A}$.`,
              `$${p}\\%\\cdot ${q} = \\frac{${p}\\cdot ${q}}{100} = ${A}$.`,
            ),
            eq
              ? T(
                  `B: $\\frac{${q}\\cdot ${p}}{100} = ${B}$ — ko'paytma bir xil, hisoblamasa ham bo'ladi.`,
                  `B: $\\frac{${q}\\cdot ${p}}{100} = ${B}$ — произведение то же, можно было не считать.`,
                  `B: $\\frac{${q}\\cdot ${p}}{100} = ${B}$ — the same product, no computation needed.`,
                )
              : S(`B: $\\frac{${p2}\\cdot ${q2}}{100} = ${B}$`),
          ],
          [
            T(
              '$p\\%$ dan $q$ — bu $\\frac{pq}{100}$.',
              '$p\\%$ от $q$ — это $\\frac{pq}{100}$.',
              '$p\\%$ of $q$ means $\\frac{pq}{100}$.',
            ),
            T(
              'Ikkala miqdorni bir xil shaklda yozing.',
              'Запишите обе величины в одном виде.',
              'Write both quantities in the same form.',
            ),
            T(
              "Suratlardagi ko'paytmalarni solishtiring.",
              'Сравните произведения в числителях.',
              'Compare the products in the numerators.',
            ),
          ],
          qc1(`S(${p})*${q}/100 - S(${p2})*${q2}/100`),
        );
      }
      if (kind === 1) {
        const [a, b] = r.pick([
          [2, 3],
          [2, 5],
          [3, 4],
          [3, 5],
          [2, 4],
          [4, 5],
          [2, 6],
          [3, 6],
        ] as const);
        const swap = r.int(0, 1) === 1;
        const [x, y] = swap ? [b, a] : [a, b];
        const vA = x ** y;
        const vB = y ** x;
        return qc(
          null,
          m$(`${x}^{${y}}`),
          m$(`${y}^{${x}}`),
          cmpCode(vA, vB),
          [
            S(`$${x}^{${y}} = ${vA}$, $${y}^{${x}} = ${vB}$`),
            T(
              `Kichik sonlar uchun to'g'ridan-to'g'ri hisoblash eng tez yo'l.`,
              'Для небольших чисел быстрее всего посчитать напрямую.',
              'For small numbers, direct computation is fastest.',
            ),
          ],
          [
            T('Darajalarni hisoblang.', 'Вычислите степени.', 'Compute the powers.'),
            S(`$${x}^{${y}}$`),
            S(`$${y}^{${x}}$`),
          ],
          qc1(`${x}**${y} - ${y}**${x}`),
        );
      }
      if (kind === 2) {
        const a = r.int(2, 30);
        let b = r.int(2, 30);
        if (b === a) b = a + 1;
        const swap = r.int(0, 1) === 1;
        const L = m$(`\\sqrt{${a}} + \\sqrt{${b}}`);
        const R = m$(`\\sqrt{${a + b}}`);
        return qc(
          null,
          swap ? R : L,
          swap ? L : R,
          swap ? 2 : 1,
          [
            T(
              `Ikkala miqdor musbat, ularni kvadratga ko'taramiz: $(\\sqrt{${a}} + \\sqrt{${b}})^2 = ${a + b} + 2\\sqrt{${a * b}}$ va $(\\sqrt{${a + b}})^2 = ${a + b}$.`,
              `Обе величины положительны, возведём их в квадрат: $(\\sqrt{${a}} + \\sqrt{${b}})^2 = ${a + b} + 2\\sqrt{${a * b}}$ и $(\\sqrt{${a + b}})^2 = ${a + b}$.`,
              `Both quantities are positive, so square them: $(\\sqrt{${a}} + \\sqrt{${b}})^2 = ${a + b} + 2\\sqrt{${a * b}}$ and $(\\sqrt{${a + b}})^2 = ${a + b}$.`,
            ),
            T(
              `$2\\sqrt{${a * b}} > 0$, demak $\\sqrt{${a}} + \\sqrt{${b}}$ katta.`,
              `$2\\sqrt{${a * b}} > 0$, значит $\\sqrt{${a}} + \\sqrt{${b}}$ больше.`,
              `$2\\sqrt{${a * b}} > 0$, so $\\sqrt{${a}} + \\sqrt{${b}}$ is larger.`,
            ),
          ],
          [
            T(
              `Ikkala miqdor musbatmi: A — ${swap ? R : L}, B — ${swap ? L : R}?`,
              `Обе величины положительны: A — ${swap ? R : L}, B — ${swap ? L : R}?`,
              `Are both quantities positive: A is ${swap ? R : L}, B is ${swap ? L : R}?`,
            ),
            T(
              `Musbat miqdorlarni kvadratga ko'tarish tartibni saqlaydi: $(\\sqrt{${a + b}})^2 = ${a + b}$.`,
              `Возведение положительных величин в квадрат сохраняет порядок: $(\\sqrt{${a + b}})^2 = ${a + b}$.`,
              `Squaring positive quantities preserves their order: $(\\sqrt{${a + b}})^2 = ${a + b}$.`,
            ),
            S(`$(\\sqrt{a} + \\sqrt{b})^2 = a + b + 2\\sqrt{ab}$`),
          ],
          qc1(
            swap
              ? `sqrt(${a + b}) - sqrt(${a}) - sqrt(${b})`
              : `sqrt(${a}) + sqrt(${b}) - sqrt(${a + b})`,
          ),
        );
      }
      const p = r.int(2, 15);
      let q = r.int(2, 15);
      if (q === p) q = p + 2;
      const code = p < q ? 2 : 1;
      return qc(
        null,
        m$(`\\frac{${p}}{${q}}`),
        m$(`\\frac{${p + 1}}{${q + 1}}`),
        code,
        [
          T(
            `Ayirma: $\\frac{${p}}{${q}} - \\frac{${p + 1}}{${q + 1}} = \\frac{${p}\\cdot ${q + 1} - ${p + 1}\\cdot ${q}}{${q}\\cdot ${q + 1}} = \\frac{${p - q}}{${q * (q + 1)}}$.`,
            `Разность: $\\frac{${p}}{${q}} - \\frac{${p + 1}}{${q + 1}} = \\frac{${p}\\cdot ${q + 1} - ${p + 1}\\cdot ${q}}{${q}\\cdot ${q + 1}} = \\frac{${p - q}}{${q * (q + 1)}}$.`,
            `Difference: $\\frac{${p}}{${q}} - \\frac{${p + 1}}{${q + 1}} = \\frac{${p}\\cdot ${q + 1} - ${p + 1}\\cdot ${q}}{${q}\\cdot ${q + 1}} = \\frac{${p - q}}{${q * (q + 1)}}$.`,
          ),
          T(
            `Ayirma ${p < q ? 'manfiy' : 'musbat'}.`,
            `Разность ${p < q ? 'отрицательна' : 'положительна'}.`,
            `The difference is ${p < q ? 'negative' : 'positive'}.`,
          ),
        ],
        [
          T(
            "Kasrlarni ko'paytirib (krest usuli) solishtiring.",
            'Сравните дроби перекрёстным умножением.',
            'Compare the fractions by cross-multiplying.',
          ),
          S(`$${p}\\cdot ${q + 1}$ vs $${p + 1}\\cdot ${q}$`),
          T(
            `Ayirma $${p} - ${q}$ ishorasiga bog'liq.`,
            `Разность зависит от знака $${p} - ${q}$.`,
            `The difference has the sign of $${p} - ${q}$.`,
          ),
        ],
        qc1(`Rational(${p}, ${q}) - Rational(${p + 1}, ${q + 1})`),
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const conds = [
          { tex: 'x > 1', code: 1, s: ['2', '3'] },
          { tex: '0 < x < 1', code: 2, s: ['S(1)/2', 'S(1)/3'] },
          { tex: 'x > 0', code: 4, s: ['S(1)/2', '2'] },
        ];
        const c = r.pick(conds);
        const [n, m] = r.pick([
          [2, 1],
          [3, 1],
          [3, 2],
          [4, 2],
          [5, 3],
        ] as const);
        const swap = r.int(0, 1) === 1;
        const pw = (k: number) => (k === 1 ? 'x' : `x^{${k}}`);
        const code = c.code === 4 ? 4 : swap ? 3 - c.code : c.code;
        const [ea, eb] = swap ? [m, n] : [n, m];
        return qc(
          T(`$${c.tex}$.`, `$${c.tex}$.`, `$${c.tex}$.`),
          m$(pw(ea)),
          m$(pw(eb)),
          code,
          [
            T(
              `$x^{${n}} - x^{${m}} = x^{${m}}(x^{${n - m}} - 1)$; $x > 0$ da ishora $x^{${n - m}} - 1$ ga, ya'ni $x$ va $1$ ning taqqoslanishiga bog'liq.`,
              `$x^{${n}} - x^{${m}} = x^{${m}}(x^{${n - m}} - 1)$; при $x > 0$ знак зависит от $x^{${n - m}} - 1$, т.е. от сравнения $x$ с $1$.`,
              `$x^{${n}} - x^{${m}} = x^{${m}}(x^{${n - m}} - 1)$; for $x > 0$ the sign depends on $x^{${n - m}} - 1$, i.e. on comparing $x$ with $1$.`,
            ),
            c.code === 4
              ? T(
                  `$x = 2$ da $x^{${n}} > x^{${m}}$, $x = \\frac12$ da $x^{${n}} < x^{${m}}$ — natija turlicha.`,
                  `При $x = 2$: $x^{${n}} > x^{${m}}$, при $x = \\frac12$: $x^{${n}} < x^{${m}}$ — результаты разные.`,
                  `At $x = 2$: $x^{${n}} > x^{${m}}$; at $x = \\frac12$: $x^{${n}} < x^{${m}}$ — different outcomes.`,
                )
              : T(
                  `$${c.tex}$ da $x^{${n}} ${c.code === 1 ? '>' : '<'} x^{${m}}$ (masalan, $x = ${c.code === 1 ? '2' : '\\frac12'}$).`,
                  `При $${c.tex}$: $x^{${n}} ${c.code === 1 ? '>' : '<'} x^{${m}}$ (например, $x = ${c.code === 1 ? '2' : '\\frac12'}$).`,
                  `For $${c.tex}$: $x^{${n}} ${c.code === 1 ? '>' : '<'} x^{${m}}$ (e.g. $x = ${c.code === 1 ? '2' : '\\frac12'}$).`,
                ),
          ],
          [
            T(
              "Shartga mos bir nechta qiymatni sinab ko'ring.",
              'Попробуйте несколько допустимых значений.',
              'Try several admissible values.',
            ),
            T(
              'Kasr ($\\frac12$) va $1$ dan katta sonni alohida tekshiring.',
              'Отдельно проверьте дробь ($\\frac12$) и число больше $1$.',
              'Check a fraction ($\\frac12$) and a number greater than $1$ separately.',
            ),
            S(`$x^{${n}} - x^{${m}} = x^{${m}}(x^{${n - m}} - 1)$`),
          ],
          qc2('x', `x**${ea} - x**${eb}`, c.s[0]!, c.s[1]!),
        );
      }
      if (kind === 1) {
        const c = r.int(2, 9);
        const sub = r.int(0, 2);
        const cond = T('$x < 0$.', '$x < 0$.', '$x < 0$.');
        if (sub === 0) {
          return qc(
            cond,
            m$(`${cv(c, 'x')}^2`),
            m$(`${cv(c, 'x')}^3`),
            1,
            [
              T(
                `$x < 0$ da $x^2 > 0$, $x^3 < 0$, demak $${cv(c, 'x')}^2 > 0 > ${cv(c, 'x')}^3$.`,
                `При $x < 0$: $x^2 > 0$, $x^3 < 0$, значит $${cv(c, 'x')}^2 > 0 > ${cv(c, 'x')}^3$.`,
                `For $x < 0$: $x^2 > 0$ and $x^3 < 0$, so $${cv(c, 'x')}^2 > 0 > ${cv(c, 'x')}^3$.`,
              ),
            ],
            [
              T('Ishoralarni tahlil qiling.', 'Проанализируйте знаки.', 'Analyse the signs.'),
              T(
                'Juft daraja musbat, toq daraja manfiy son uchun manfiy.',
                'Чётная степень положительна, нечётная степень отрицательного числа отрицательна.',
                'An even power is positive; an odd power of a negative number is negative.',
              ),
              T("$x = -1$ ni qo'ying.", 'Подставьте $x = -1$.', 'Try $x = -1$.'),
            ],
            qc2('x', `${c}*x**2 - ${c}*x**3`, '-1', '-S(1)/2'),
          );
        }
        if (sub === 1) {
          return qc(
            cond,
            m$(`${c}|x|`),
            m$(`-${cv(c, 'x')}`),
            3,
            [
              T(
                `$x < 0$ da $|x| = -x$, demak $${c}|x| = -${cv(c, 'x')}$.`,
                `При $x < 0$: $|x| = -x$, значит $${c}|x| = -${cv(c, 'x')}$.`,
                `For $x < 0$: $|x| = -x$, so $${c}|x| = -${cv(c, 'x')}$.`,
              ),
            ],
            [
              T(
                "Modul ta'rifini eslang.",
                'Вспомните определение модуля.',
                'Recall the definition of absolute value.',
              ),
              S('$|x| = -x$ ($x < 0$)'),
              T('$x = -3$ bilan tekshiring.', 'Проверьте при $x = -3$.', 'Check with $x = -3$.'),
            ],
            qc2('x', `${c}*Abs(x) + ${c}*x`, '-1', '-5'),
          );
        }
        return qc(
          cond,
          m$('x^2'),
          m$(`-${cv(c, 'x')}`),
          4,
          [
            T(
              `$x^2 - (-${cv(c, 'x')}) = x(x + ${c})$. $x = -${2 * c}$ da musbat ($A$ katta), $x = -\\frac{${c}}{2}$ da manfiy ($B$ katta).`,
              `$x^2 - (-${cv(c, 'x')}) = x(x + ${c})$. При $x = -${2 * c}$ положительно (A больше), при $x = -\\frac{${c}}{2}$ отрицательно (B больше).`,
              `$x^2 - (-${cv(c, 'x')}) = x(x + ${c})$. At $x = -${2 * c}$ it is positive (A greater); at $x = -\\frac{${c}}{2}$ it is negative (B greater).`,
            ),
          ],
          [
            T(
              "Ayirmani ko'paytuvchilarga ajrating.",
              'Разложите разность на множители.',
              'Factor the difference.',
            ),
            S(`$x(x + ${c})$`),
            T(
              `$x$ ni $-${c}$ dan kichik va $-${c}$ bilan $0$ orasida tanlab ko'ring.`,
              `Возьмите $x$ меньше $-${c}$ и между $-${c}$ и $0$.`,
              `Try $x$ below $-${c}$ and between $-${c}$ and $0$.`,
            ),
          ],
          qc2('x', `x**2 + ${c}*x`, `-${2 * c}`, `-S(${c})/2`),
        );
      }
      const xv = r.int(-9, 12);
      let yv = r.int(-9, 12);
      if (yv === xv) yv = xv - 3;
      const s = xv + yv;
      const d = xv - yv;
      const sys = `x + y = ${s},\\ x - y = ${d}`;
      return qc(
        T(`$${sys}$.`, `$${sys}$.`, `$${sys}$.`),
        m$('x'),
        m$('y'),
        cmpCode(xv, yv),
        [
          T(
            `Hisoblash shart emas: $x - y = ${d}$ ${d > 0 ? 'musbat' : 'manfiy'}.`,
            `Вычислять не нужно: $x - y = ${d}$ ${d > 0 ? 'положительно' : 'отрицательно'}.`,
            `No need to solve: $x - y = ${d}$ is ${d > 0 ? 'positive' : 'negative'}.`,
          ),
          S(`$x = \\frac{${s} + ${par(d)}}{2} = ${xv}$, $y = \\frac{${s} - ${par(d)}}{2} = ${yv}$`),
        ],
        [
          T(
            'Ikkinchi tenglama aynan $A - B$ ni beradi.',
            'Второе уравнение даёт ровно $A - B$.',
            'The second equation gives exactly $A - B$.',
          ),
          S(`$A - B = x - y$`),
          T(
            `$${d}$ ning ishorasiga qarang.`,
            `Посмотрите на знак $${d}$.`,
            `Look at the sign of $${d}$.`,
          ),
        ],
        qc1(`(lambda q: q[x] - q[y])(solve([x + y - ${par(s)}, x - y - ${par(d)}], [x, y]))`),
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.int(3, 12);
        let b = r.int(3, 12);
        if (b === a) b = a + 2;
        const lo = Math.abs(a - b);
        const hi = a + b;
        const mode = r.int(0, 2);
        const m = mode === 0 ? lo : mode === 1 ? hi + r.int(0, 3) : r.int(lo + 1, hi - 1);
        const code = mode === 0 ? 1 : mode === 1 ? 2 : 4;
        return qc(
          T(
            `Uchburchakning ikki tomoni $${a}$ va $${b}$.`,
            `Две стороны треугольника равны $${a}$ и $${b}$.`,
            `Two sides of a triangle are $${a}$ and $${b}$.`,
          ),
          T('uchinchi tomon uzunligi', 'длина третьей стороны', 'the length of the third side'),
          m$(m),
          code,
          [
            T(
              `Uchburchak tengsizligi: $${lo} < c < ${hi}$.`,
              `Неравенство треугольника: $${lo} < c < ${hi}$.`,
              `Triangle inequality: $${lo} < c < ${hi}$.`,
            ),
            code === 4
              ? T(
                  `$${m}$ bu oraliq ichida: $c$ undan katta ham, kichik ham bo'lishi mumkin.`,
                  `$${m}$ лежит внутри интервала: $c$ может быть и больше, и меньше.`,
                  `$${m}$ lies inside the interval: $c$ can be larger or smaller.`,
                )
              : T(
                  `$${m}$ oraliqdan ${code === 1 ? 'chapda' : "o'ngda"} — har doim ${code === 1 ? '$c$ katta' : '$c$ kichik'}.`,
                  `$${m}$ лежит ${code === 1 ? 'левее' : 'правее'} интервала — всегда ${code === 1 ? '$c$ больше' : '$c$ меньше'}.`,
                  `$${m}$ lies ${code === 1 ? 'to the left of' : 'to the right of'} the interval — $c$ is always ${code === 1 ? 'larger' : 'smaller'}.`,
                ),
          ],
          [
            T(
              "Uchinchi tomon qaysi oraliqda bo'ladi?",
              'В каком интервале лежит третья сторона?',
              'What interval must the third side lie in?',
            ),
            S(`$|a - b| < c < a + b$`),
            T(
              `$${m}$ ni $${lo}$ va $${hi}$ bilan solishtiring.`,
              `Сравните $${m}$ с $${lo}$ и $${hi}$.`,
              `Compare $${m}$ with $${lo}$ and $${hi}$.`,
            ),
          ],
          qc2('x', `x - ${m}`, `${lo} + S(1)/100`, `${hi} - S(1)/100`),
        );
      }
      if (kind === 1) {
        const k = r.int(1, 6);
        const mode = r.int(0, 2);
        const conds = [
          { t: T('$xy < 0$.', '$xy < 0$.', '$xy < 0$.'), code: 2, s: ['1, -2', '-3, 5'] },
          { t: T('$xy > 0$.', '$xy > 0$.', '$xy > 0$.'), code: 1, s: ['1, 2', '-3, -5'] },
          {
            t: T(
              '$x$ va $y$ — noldan farqli sonlar.',
              '$x$ и $y$ — ненулевые числа.',
              '$x$ and $y$ are nonzero numbers.',
            ),
            code: 4,
            s: ['1, 2', '1, -2'],
          },
        ];
        const c = conds[mode]!;
        const ky = k === 1 ? 'y' : `${cv(k, 'y')}`;
        return qc(
          c.t,
          m$(`(x + ${ky})^2`),
          m$(`(x - ${ky})^2`),
          c.code,
          [
            S(`$(x + ${ky})^2 - (x - ${ky})^2 = ${4 * k}xy$`),
            T(
              c.code === 4
                ? "$xy$ ning ishorasi noma'lum: $x = 1, y = 2$ da A katta, $x = 1, y = -2$ da B katta."
                : `Ayirmaning ishorasi $xy$ niki bilan bir xil: ${c.code === 1 ? 'musbat' : 'manfiy'}.`,
              c.code === 4
                ? 'Знак $xy$ неизвестен: при $x = 1, y = 2$ больше A, при $x = 1, y = -2$ больше B.'
                : `Знак разности совпадает со знаком $xy$: ${c.code === 1 ? 'положительна' : 'отрицательна'}.`,
              c.code === 4
                ? 'The sign of $xy$ is unknown: at $x = 1, y = 2$ A is greater; at $x = 1, y = -2$ B is greater.'
                : `The difference has the sign of $xy$: ${c.code === 1 ? 'positive' : 'negative'}.`,
            ),
          ],
          [
            T(
              'Kvadratlarni ochmasdan, ayirmani toping.',
              'Найдите разность величин.',
              'Find the difference of the quantities.',
            ),
            S(`$A^2 - B^2 = (A - B)(A + B)$`),
            T(
              `Ayirma $${4 * k}xy$ — shart $xy$ haqida nima deydi?`,
              `Разность $${4 * k}xy$ — что условие говорит об $xy$?`,
              `The difference is $${4 * k}xy$ — what does the condition say about $xy$?`,
            ),
          ],
          qc2('x, y', `(x + ${k}*y)**2 - (x - ${k}*y)**2`, c.s[0]!, c.s[1]!),
        );
      }
      const k = r.int(2, 9);
      const m = r.int(-k, k);
      const mode = r.int(0, 2);
      const conds = [
        {
          t: T('$n$ — toq butun son.', '$n$ — нечётное целое число.', '$n$ is an odd integer.'),
          s: ['1', '3'],
          v: [-k],
        },
        {
          t: T('$n$ — juft butun son.', '$n$ — чётное целое число.', '$n$ is an even integer.'),
          s: ['2', '4'],
          v: [k],
        },
        {
          t: T('$n$ — butun son.', '$n$ — целое число.', '$n$ is an integer.'),
          s: ['1', '2'],
          v: [-k, k],
        },
      ];
      const c = conds[mode]!;
      const codes = [...new Set(c.v.map((v) => cmpCode(v, m)))];
      const code = codes.length > 1 ? 4 : codes[0]!;
      return qc(
        c.t,
        m$(`${k}\\cdot(-1)^n`),
        m$(m),
        code,
        [
          T(
            `$(-1)^n = 1$ juft $n$ da, $-1$ toq $n$ da; demak A ${c.v.map((v) => `$${v}$`).join(' yoki ')}.`,
            `$(-1)^n = 1$ при чётном $n$ и $-1$ при нечётном; значит A равно ${c.v.map((v) => `$${v}$`).join(' или ')}.`,
            `$(-1)^n = 1$ for even $n$ and $-1$ for odd $n$; so A equals ${c.v.map((v) => `$${v}$`).join(' or ')}.`,
          ),
          T(
            `Har bir mumkin qiymatni $${m}$ bilan solishtiramiz.`,
            `Сравниваем каждое возможное значение с $${m}$.`,
            `Compare each possible value with $${m}$.`,
          ),
        ],
        [
          T(
            '$(-1)^n$ qanday qiymatlar qabul qiladi?',
            'Какие значения принимает $(-1)^n$?',
            'What values can $(-1)^n$ take?',
          ),
          T(
            'Shart $n$ ning juft-toqligini aniqlaydimi?',
            'Определяет ли условие чётность $n$?',
            'Does the condition fix the parity of $n$?',
          ),
          T(
            `A ning mumkin qiymatlari: $\\pm ${k}$.`,
            `Возможные значения A: $\\pm ${k}$.`,
            `Possible values of A: $\\pm ${k}$.`,
          ),
        ],
        qc2('n', `${k}*(-1)**n -${pN(m)}`, c.s[0]!, c.s[1]!),
      );
    },
  },
};

// ───────────────────────────── GMAT: Data Sufficiency ─────────────────────────────
const DS = [
  opt(
    "(1) ning o'zi yetarli, (2) ning o'zi yetarli emas",
    'Утверждения (1) отдельно достаточно, (2) отдельно — нет',
    'Statement (1) ALONE is sufficient, but statement (2) alone is not',
  ),
  opt(
    "(2) ning o'zi yetarli, (1) ning o'zi yetarli emas",
    'Утверждения (2) отдельно достаточно, (1) отдельно — нет',
    'Statement (2) ALONE is sufficient, but statement (1) alone is not',
  ),
  opt(
    'Ikkalasi birgalikda yetarli, lekin hech biri alohida yetarli emas',
    'Оба вместе достаточны, но ни одно по отдельности не достаточно',
    'BOTH statements TOGETHER are sufficient, but NEITHER alone is',
  ),
  opt(
    "Har bir tasdiqning o'zi alohida yetarli",
    'Каждого утверждения по отдельности достаточно',
    'EACH statement ALONE is sufficient',
  ),
  opt(
    'Ikkalasi birgalikda ham yetarli emas',
    'Даже вместе утверждений недостаточно',
    'Statements (1) and (2) TOGETHER are NOT sufficient',
  ),
];
const DS_NAME: Record<number, Localized> = {
  1: T('faqat (1) yetarli', 'достаточно только (1)', 'only (1) is sufficient'),
  2: T('faqat (2) yetarli', 'достаточно только (2)', 'only (2) is sufficient'),
  3: T('ikkalasi birgalikda yetarli', 'достаточно обоих вместе', 'both together are sufficient'),
  4: T('har biri alohida yetarli', 'каждого по отдельности достаточно', 'each alone is sufficient'),
  5: T('birgalikda ham yetarli emas', 'даже вместе недостаточно', 'not sufficient even together'),
};
const dsDecide = 'lambda u, v, c: 4 if u and v else (1 if u else (2 if v else (3 if c else 5)))';
/** "What is x?" — sufficient iff every solution gives the same x. */
const dsX = (e1: string, e2: string) =>
  `(lambda g: ${pN(dsDecide)}(g([${e1}]), g([${e2}]), g([${e1}, ${e2}])))(lambda e: (lambda t: Max(*t) == Min(*t))([s[x] for s in solve(e, x, dict=True)]))`;
/** Target in x, y — sufficient iff the target has no free symbols after solving. */
const dsXY = (target: string, e1: string, e2: string) =>
  `(lambda g: ${pN(dsDecide)}(g([${e1}]), g([${e2}]), g([${e1}, ${e2}])))(lambda e: not ${pN(target)}.subs(solve(e, [x, y], dict=True)[0]).free_symbols)`;

function ds(
  r: { shuffle: <U>(a: readonly U[]) => U[] },
  q: Localized,
  s1: Localized,
  s2: Localized,
  code: number,
  stepList: Localized[],
  hints: [Localized, Localized, Localized],
  verify: string,
): Draft {
  return mc(
    T(
      `${q.uz} (1) ${s1.uz}; (2) ${s2.uz}.`,
      `${q.ru} (1) ${s1.ru}; (2) ${s2.ru}.`,
      `${q.en} (1) ${s1.en}; (2) ${s2.en}.`,
    ),
    DS[code - 1] as string,
    r.shuffle(DS.filter((_, i) => i !== code - 1)).slice(0, 3),
    [
      ...stepList,
      T(
        `Javob: ${DS_NAME[code]!.uz}.`,
        `Ответ: ${DS_NAME[code]!.ru}.`,
        `Answer: ${DS_NAME[code]!.en}.`,
      ),
    ],
    hints,
    verify,
    String(code),
  );
}

const gmatDS: SkillDef = {
  id: 'gmat-u2-t1-s1',
  title: T(
    "Ma'lumotlar yetarliligi (Data Sufficiency)",
    'Достаточность данных (Data Sufficiency)',
    'Data Sufficiency',
  ),
  theory: T(
    "GMAT ning Data Sufficiency savolida savol va ikkita tasdiq beriladi. Javobni topish shart emas — faqat ma'lumot yetarlimi, shuni aniqlash kerak. Standart javoblar: (1) ning o'zi yetarli; (2) ning o'zi yetarli; ikkalasi birgalikda yetarli, lekin alohida emas; har biri alohida yetarli; birgalikda ham yetarli emas. Algoritm: 1) savolni aniqlang: «qiymat» savoli bitta son talab qiladi; 2) (1) ni alohida tekshiring — yagona javob chiqsa, yetarli; 3) (1) ni unutib, (2) ni alohida tekshiring; 4) agar ikkalasi ham yetarli bo'lmasa, ularni birlashtiring. Foydali fakt: ikki noma'lumli ikkita mustaqil chiziqli tenglama yagona yechim beradi, lekin proporsional tenglamalar yangi ma'lumot bermaydi. Ba'zan bitta tenglama ifodani to'liq aniqlaydi: $2x+2y=10$ dan $x+y=5$, garchi $x$ va $y$ alohida noma'lum bo'lsa ham. Misol: $x$ = ? (1) $x^2=9$ — ikki qiymat $\\pm3$, yetarli emas; (2) $x>0$ — yetarli emas; birgalikda $x=3$ — javob C. Tipik xatolar: (2) ni tekshirganda (1) dagi ma'lumotdan foydalanish, $x^2=9$ ning manfiy ildizini unutish, yechimni oxirigacha hisoblab vaqt yo'qotish.",
    'В вопросе Data Sufficiency на GMAT даны вопрос и два утверждения. Находить ответ не нужно — требуется лишь понять, достаточно ли данных. Стандартные ответы: достаточно только (1); достаточно только (2); достаточно обоих вместе, но не по отдельности; каждого по отдельности достаточно; даже вместе недостаточно. Алгоритм: 1) уточните вопрос: вопрос о «значении» требует единственного числа; 2) проверьте (1) отдельно — если ответ единственный, его достаточно; 3) забудьте (1) и проверьте (2) отдельно; 4) если ни одного не достаточно, объедините их. Полезный факт: два независимых линейных уравнения с двумя неизвестными дают единственное решение, а пропорциональные уравнения новой информации не дают. Иногда одно уравнение полностью определяет выражение: из $2x+2y=10$ следует $x+y=5$, хотя $x$ и $y$ по отдельности неизвестны. Пример: $x$ = ? (1) $x^2=9$ — два значения $\\pm3$, недостаточно; (2) $x>0$ — недостаточно; вместе $x=3$ — ответ C. Типичные ошибки: использовать данные из (1) при проверке (2), забывать отрицательный корень $x^2=9$, тратить время на полное решение.',
    'A GMAT Data Sufficiency question gives a question and two statements. You do not need the answer — only whether the data are sufficient. Standard answers: (1) alone is sufficient; (2) alone is sufficient; both together are sufficient but neither alone; each alone is sufficient; not sufficient even together. Algorithm: 1) pin down the question: a "value" question needs a single number; 2) test (1) alone — if it gives a unique answer, it is sufficient; 3) forget (1) and test (2) alone; 4) if neither suffices, combine them. Useful fact: two independent linear equations in two unknowns give a unique solution, but proportional equations add no information. Sometimes one equation fixes an expression completely: $2x+2y=10$ gives $x+y=5$ even though $x$ and $y$ separately are unknown. Example: $x$ = ? (1) $x^2=9$ — two values $\\pm3$, not sufficient; (2) $x>0$ — not sufficient; together $x=3$ — answer C. Typical mistakes: using information from (1) while testing (2), forgetting the negative root of $x^2=9$, and wasting time solving to the end.',
  ),
  templates: {
    easy: (r) => {
      const x0 = r.nz(-9, 9);
      const k = Math.abs(x0);
      const a = r.int(2, 9);
      const b = r.nz(-9, 9);
      const lin = {
        t: S(`$${poly([a, 'x'], [b, ''])} = ${a * x0 + b}$`),
        e: `${a}*x + ${par(b)} - ${par(a * x0 + b)}`,
      };
      const a2 = r.int(2, 6);
      const e2 = r.nz(-6, 6);
      const lin2 = {
        t: S(`$${a2}(${poly([1, 'x'], [e2, ''])}) = ${a2 * (x0 + e2)}$`),
        e: `${a2}*(x + ${par(e2)}) - ${par(a2 * (x0 + e2))}`,
      };
      const sq = { t: S(`$x^2 = ${k * k}$`), e: `x**2 - ${k * k}` };
      let o = r.nz(-6, 6);
      if (o === k || o === -k) o = k + 1;
      const sq2 = {
        t: S(`$${poly([1, 'x^2'], [-(x0 + o), 'x'], [x0 * o, ''])} = 0$`),
        e: `x**2 - ${par(x0 + o)}*x + ${par(x0 * o)}`,
      };
      const t3 = r.int(2, 5);
      const sq3 = { t: S(`$${cv(t3, 'x')}^2 = ${t3 * k * k}$`), e: `${t3}*x**2 - ${t3 * k * k}` };
      const variant = r.int(0, 4);
      const [s1, s2, code] = (
        [
          [lin, sq, 1],
          [sq, lin, 2],
          [lin, lin2, 4],
          [sq, sq2, 3],
          [sq, sq3, 5],
        ] as const
      )[variant]!;
      const desc = (s: typeof lin) =>
        s === lin || s === lin2
          ? T(
              `${s.t.uz} — chiziqli tenglama, yagona yechim $x = ${x0}$: yetarli.`,
              `${s.t.ru} — линейное уравнение, единственное решение $x = ${x0}$: достаточно.`,
              `${s.t.en} — a linear equation with the single solution $x = ${x0}$: sufficient.`,
            )
          : s === sq2
            ? T(
                `${s.t.uz}: $x = ${x0}$ yoki $x = ${o}$ — ikki qiymat, yetarli emas.`,
                `${s.t.ru}: $x = ${x0}$ или $x = ${o}$ — два значения, недостаточно.`,
                `${s.t.en}: $x = ${x0}$ or $x = ${o}$ — two values, not sufficient.`,
              )
            : T(
                `${s.t.uz}: $x = \\pm ${k}$ — ikki qiymat, yetarli emas.`,
                `${s.t.ru}: $x = \\pm ${k}$ — два значения, недостаточно.`,
                `${s.t.en}: $x = \\pm ${k}$ — two values, not sufficient.`,
              );
      const together =
        code === 3
          ? T(
              `Birgalikda: umumiy ildiz faqat $x = ${x0}$ — yetarli.`,
              `Вместе: общий корень только $x = ${x0}$ — достаточно.`,
              `Together: the only common root is $x = ${x0}$ — sufficient.`,
            )
          : code === 5
            ? T(
                `Birgalikda: ikkinchi tenglama birinchisiga teng kuchli, baribir $x = \\pm ${k}$ — yetarli emas.`,
                `Вместе: второе уравнение равносильно первому, всё равно $x = \\pm ${k}$ — недостаточно.`,
                `Together: the second equation is equivalent to the first, still $x = \\pm ${k}$ — not sufficient.`,
              )
            : T(
                'Kamida bitta tasdiq alohida yetarli, birlashtirish shart emas.',
                'Хотя бы одно утверждение достаточно само, объединять не нужно.',
                'At least one statement suffices alone, so no need to combine.',
              );
      return ds(
        r,
        T('$x$ ning qiymati nechaga teng?', 'Чему равно $x$?', 'What is the value of $x$?'),
        s1.t,
        s2.t,
        code,
        [desc(s1), desc(s2), together],
        [
          T(
            `(1) ni alohida oling: ${s1.t.uz} — u $x$ ning nechta qiymatini beradi?`,
            `Возьмите (1) отдельно: ${s1.t.ru} — сколько значений $x$ оно даёт?`,
            `Take (1) alone: ${s1.t.en} — how many values of $x$ does it give?`,
          ),
          T(
            `(1) ni unutib, (2) ni tekshiring: ${s2.t.uz} — bitta qiymatmi yoki ikkita?`,
            `Забудьте (1) и проверьте (2): ${s2.t.ru} — одно значение или два?`,
            `Forget (1) and test (2): ${s2.t.en} — one value or two?`,
          ),
          variant === 2
            ? T(
                `(1): $${cv(a, 'x')} = ${a * x0}$; (2): $${poly([1, 'x'], [e2, ''])} = ${x0 + e2}$ — ikkalasi chiziqli.`,
                `(1): $${cv(a, 'x')} = ${a * x0}$; (2): $${poly([1, 'x'], [e2, ''])} = ${x0 + e2}$ — оба линейные.`,
                `(1): $${cv(a, 'x')} = ${a * x0}$; (2): $${poly([1, 'x'], [e2, ''])} = ${x0 + e2}$ — both are linear.`,
              )
            : variant === 3
              ? T(
                  `$x^2 = ${k * k}$ dan $x = \\pm ${k}$; ikkinchisi $(x ${sN(-x0)})(x ${sN(-o)}) = 0$ — umumiy ildizni qidiring.`,
                  `Из $x^2 = ${k * k}$ имеем $x = \\pm ${k}$; второе — $(x ${sN(-x0)})(x ${sN(-o)}) = 0$; ищите общий корень.`,
                  `$x^2 = ${k * k}$ gives $x = \\pm ${k}$; the other is $(x ${sN(-x0)})(x ${sN(-o)}) = 0$ — look for a common root.`,
                )
              : variant === 4
                ? T(
                    `$${t3}x^2 = ${t3 * k * k}$ ni $${t3}$ ga bo'lsak, yana $x^2 = ${k * k}$ chiqadi.`,
                    `Разделив $${t3}x^2 = ${t3 * k * k}$ на $${t3}$, снова получим $x^2 = ${k * k}$.`,
                    `Dividing $${t3}x^2 = ${t3 * k * k}$ by $${t3}$ gives $x^2 = ${k * k}$ again.`,
                  )
                : T(
                    `$x^2 = ${k * k}$ dan $x = \\pm ${k}$; chiziqli tenglamadan esa $${cv(a, 'x')} = ${a * x0}$.`,
                    `Из $x^2 = ${k * k}$ имеем $x = \\pm ${k}$, а из линейного уравнения $${cv(a, 'x')} = ${a * x0}$.`,
                    `$x^2 = ${k * k}$ gives $x = \\pm ${k}$, while the linear equation gives $${cv(a, 'x')} = ${a * x0}$.`,
                  ),
        ],
        dsX(s1.e, s2.e),
      );
    },
    medium: (r) => {
      const xv = r.int(-6, 9);
      const yv = r.int(-6, 9);
      const variant = r.int(0, 5);
      if (variant === 5) {
        const p = r.int(2, 7);
        let q = r.int(2, 7);
        if (q === p) q = p + 1;
        const tt = r.int(1, 4);
        const X = p * tt;
        const Y = q * tt;
        const e1 = { t: S(`$${cv(q, 'x')} = ${cv(p, 'y')}$`), e: `${q}*x - ${p}*y` };
        const e2 = { t: S(`$x + y = ${X + Y}$`), e: `x + y - ${par(X + Y)}` };
        const swap = r.int(0, 1) === 1;
        const [s1, s2] = swap ? [e2, e1] : [e1, e2];
        return ds(
          r,
          T(
            '$y \\ne 0$. $\\frac{x}{y}$ nechaga teng?',
            '$y \\ne 0$. Чему равно $\\frac{x}{y}$?',
            '$y \\ne 0$. What is $\\frac{x}{y}$?',
          ),
          s1.t,
          s2.t,
          swap ? 2 : 1,
          [
            T(
              `$${cv(q, 'x')} = ${cv(p, 'y')} \\Rightarrow \\frac{x}{y} = ${frac(p, q)}$ — yetarli.`,
              `$${cv(q, 'x')} = ${cv(p, 'y')} \\Rightarrow \\frac{x}{y} = ${frac(p, q)}$ — достаточно.`,
              `$${cv(q, 'x')} = ${cv(p, 'y')} \\Rightarrow \\frac{x}{y} = ${frac(p, q)}$ — sufficient.`,
            ),
            T(
              `$x + y = ${X + Y}$ dan nisbat aniqlanmaydi (masalan, $x = ${X + Y - 1}, y = 1$ yoki $x = 1, y = ${X + Y - 1}$).`,
              `Из $x + y = ${X + Y}$ отношение не определяется (например, $x = ${X + Y - 1}, y = 1$ или $x = 1, y = ${X + Y - 1}$).`,
              `$x + y = ${X + Y}$ does not fix the ratio (e.g. $x = ${X + Y - 1}, y = 1$ or $x = 1, y = ${X + Y - 1}$).`,
            ),
          ],
          [
            T(
              "Savol nisbat haqida — $x$ va $y$ ning o'zi shart emas.",
              'Вопрос об отношении — сами $x$ и $y$ не нужны.',
              'The question asks for a ratio — $x$ and $y$ themselves are not needed.',
            ),
            S(`$${cv(q, 'x')} = ${cv(p, 'y')} \\Rightarrow \\frac{x}{y} = \\frac{${p}}{${q}}$`),
            T(
              "Yig'indi nisbatni aniqlaydimi? Ikki misol keltiring.",
              'Определяет ли сумма отношение? Приведите два примера.',
              'Does the sum fix the ratio? Try two examples.',
            ),
          ],
          dsXY('x/y', s1.e, s2.e),
        );
      }
      const c = r.int(2, 5);
      const m = r.int(2, 4);
      const L = (cx: number, cy: number) => ({
        t: S(`$${poly([cx, 'x'], [cy, 'y'])} = ${cx * xv + cy * yv}$`),
        e: `${cx}*x + ${par(cy)}*y - ${par(cx * xv + cy * yv)}`,
      });
      const sets = [
        [L(1, c), L(c, 1), 3],
        [L(m, m), L(1, -1), 1],
        [L(1, -1), L(m, m), 2],
        [L(1, c), L(2, 2 * c), 5],
        [L(m, m), L(m + 1, m + 1), 4],
      ] as const;
      const [s1, s2, code] = sets[variant]!;
      const notes: Record<number, Localized[]> = {
        3: [
          T(
            `Har bir tenglama alohida $x + y$ ni aniqlamaydi (ikki noma'lum, bitta tenglama).`,
            `Каждое уравнение отдельно не определяет $x + y$ (два неизвестных, одно уравнение).`,
            `Neither equation alone fixes $x + y$ (two unknowns, one equation).`,
          ),
          T(
            `Birgalikda qo'shamiz: $${c + 1}(x + y) = ${(c + 1) * (xv + yv)}$, $x + y = ${xv + yv}$ — yetarli.`,
            `Вместе сложим: $${c + 1}(x + y) = ${(c + 1) * (xv + yv)}$, $x + y = ${xv + yv}$ — достаточно.`,
            `Together, add them: $${c + 1}(x + y) = ${(c + 1) * (xv + yv)}$, $x + y = ${xv + yv}$ — sufficient.`,
          ),
        ],
        1: [
          T(
            `(1): $${m}(x + y) = ${m * (xv + yv)}$, $x + y = ${xv + yv}$ — yetarli.`,
            `(1): $${m}(x + y) = ${m * (xv + yv)}$, $x + y = ${xv + yv}$ — достаточно.`,
            `(1): $${m}(x + y) = ${m * (xv + yv)}$, so $x + y = ${xv + yv}$ — sufficient.`,
          ),
          T(
            "(2): ayirma yig'indini aniqlamaydi — yetarli emas.",
            '(2): разность не определяет сумму — недостаточно.',
            '(2): the difference does not determine the sum — not sufficient.',
          ),
        ],
        2: [
          T(
            "(1): ayirma yig'indini aniqlamaydi — yetarli emas.",
            '(1): разность не определяет сумму — недостаточно.',
            '(1): the difference does not determine the sum — not sufficient.',
          ),
          T(
            `(2): $${m}(x + y) = ${m * (xv + yv)}$, $x + y = ${xv + yv}$ — yetarli.`,
            `(2): $${m}(x + y) = ${m * (xv + yv)}$, $x + y = ${xv + yv}$ — достаточно.`,
            `(2): $${m}(x + y) = ${m * (xv + yv)}$, so $x + y = ${xv + yv}$ — sufficient.`,
          ),
        ],
        5: [
          T(
            "(1) alohida yetarli emas: bitta tenglama, ikki noma'lum.",
            '(1) отдельно недостаточно: одно уравнение, два неизвестных.',
            '(1) alone is not sufficient: one equation, two unknowns.',
          ),
          T(
            "(2) — bu (1) ning $2$ ga ko'paytirilgani, yangi ma'lumot yo'q: birgalikda ham yetarli emas.",
            '(2) — это (1), умноженное на $2$, новой информации нет: даже вместе недостаточно.',
            '(2) is just (1) times $2$, adding no information: not sufficient even together.',
          ),
        ],
        4: [
          T(
            `(1): $${m}(x + y) = ${m * (xv + yv)}$ — yetarli.`,
            `(1): $${m}(x + y) = ${m * (xv + yv)}$ — достаточно.`,
            `(1): $${m}(x + y) = ${m * (xv + yv)}$ — sufficient.`,
          ),
          T(
            `(2): $${m + 1}(x + y) = ${(m + 1) * (xv + yv)}$ — ham yetarli; ikkalasi $x + y = ${xv + yv}$ beradi.`,
            `(2): $${m + 1}(x + y) = ${(m + 1) * (xv + yv)}$ — тоже достаточно; оба дают $x + y = ${xv + yv}$.`,
            `(2): $${m + 1}(x + y) = ${(m + 1) * (xv + yv)}$ — also sufficient; both give $x + y = ${xv + yv}$.`,
          ),
        ],
      };
      return ds(
        r,
        T('$x + y$ nechaga teng?', 'Чему равно $x + y$?', 'What is the value of $x + y$?'),
        s1.t,
        s2.t,
        code,
        notes[code]!,
        [
          T(
            `Savol $x + y$ haqida: ${s1.t.uz} yoki ${s2.t.uz} ni $k(x + y) = \\dots$ ko'rinishiga keltirib bo'ladimi?`,
            `Вопрос об $x + y$: можно ли записать ${s1.t.ru} или ${s2.t.ru} в виде $k(x + y) = \\dots$?`,
            `The question asks for $x + y$: can ${s1.t.en} or ${s2.t.en} be written as $k(x + y) = \\dots$?`,
          ),
          T(
            `Har bir tasdiqni alohida tekshiring: $x$ va $y$ oldidagi koeffitsiyentlar tengmi? So'ng ${s1.t.uz} va ${s2.t.uz} proporsionalmi yoki mustaqilmi?`,
            `Проверьте каждое утверждение отдельно: равны ли коэффициенты при $x$ и $y$? Затем: ${s1.t.ru} и ${s2.t.ru} пропорциональны или независимы?`,
            `Test each statement alone: are the coefficients of $x$ and $y$ equal? Then: are ${s1.t.en} and ${s2.t.en} proportional or independent?`,
          ),
          [3, 5].includes(code)
            ? T(
                `Ikkala tenglamani qo'shing yoki birini ikkinchisiga bo'ling: ${code === 3 ? `koeffitsiyentlar yig'indisi $${c + 1}$ ga teng` : `(2) ni $2$ ga bo'ling`}.`,
                `Сложите уравнения или разделите одно на другое: ${code === 3 ? `сумма коэффициентов равна $${c + 1}$` : `разделите (2) на $2$`}.`,
                `Add the equations or divide one by the other: ${code === 3 ? `the coefficients add up to $${c + 1}$` : `divide (2) by $2$`}.`,
              )
            : T(
                `$${m}x + ${m}y = ${m}(x + y)$ — chap tomonni shu ko'rinishda yozing.`,
                `$${m}x + ${m}y = ${m}(x + y)$ — запишите левую часть так.`,
                `$${m}x + ${m}y = ${m}(x + y)$ — rewrite the left side this way.`,
              ),
        ],
        dsXY('x + y', s1.e, s2.e),
      );
    },
    hard: (r) => {
      if (r.int(0, 2) === 0) {
        const pos = r.int(0, 1) === 1;
        const rp = r.int(1, 8);
        const rn = pos ? r.int(1, 8) : -r.int(1, 8);
        const other = rn === rp ? rp + 1 : rn;
        const qd = `${poly([1, 'x^2'], [-(rp + other), 'x'], [rp * other, ''])} = 0`;
        const code = pos ? 5 : 3;
        return ds(
          r,
          T('$x$ nechaga teng?', 'Чему равно $x$?', 'What is the value of $x$?'),
          S(`$${qd}$`),
          S('$x > 0$'),
          code,
          [
            T(
              `(1): ildizlar $${other}$ va $${rp}$ — ikki qiymat, yetarli emas. (2): faqat ishora — yetarli emas.`,
              `(1): корни $${other}$ и $${rp}$ — два значения, недостаточно. (2): только знак — недостаточно.`,
              `(1): the roots are $${other}$ and $${rp}$ — two values, not sufficient. (2): only a sign — not sufficient.`,
            ),
            pos
              ? T(
                  'Birgalikda: ikkala ildiz ham musbat, $x$ hali ham ikki qiymatli.',
                  'Вместе: оба корня положительны, у $x$ по-прежнему два значения.',
                  'Together: both roots are positive, so $x$ still has two values.',
                )
              : T(
                  `Birgalikda: musbat ildiz faqat $${rp}$ — yetarli.`,
                  `Вместе: положительный корень только $${rp}$ — достаточно.`,
                  `Together: the only positive root is $${rp}$ — sufficient.`,
                ),
          ],
          [
            T(
              `(1) $${qd}$: Viyet bo'yicha ildizlar yig'indisi $${rp + other}$, ko'paytmasi $${rp * other}$ — ildizlar nechta?`,
              `(1) $${qd}$: по Виету сумма корней $${rp + other}$, произведение $${rp * other}$ — сколько корней?`,
              `(1) $${qd}$: by Vieta the roots add up to $${rp + other}$ and multiply to $${rp * other}$ — how many roots?`,
            ),
            T(
              `(2) $x > 0$ faqat ishorani beradi; birgalikda: ko'paytma $${rp * other}$ ${rp * other > 0 ? 'musbat — ildizlar bir xil ishorali' : 'manfiy — ildizlar har xil ishorali'}.`,
              `(2) $x > 0$ даёт только знак; вместе: произведение $${rp * other}$ ${rp * other > 0 ? 'положительно — корни одного знака' : 'отрицательно — корни разных знаков'}.`,
              `(2) $x > 0$ gives only a sign; together: the product $${rp * other}$ is ${rp * other > 0 ? 'positive — the roots have the same sign' : 'negative — the roots have opposite signs'}.`,
            ),
            T(
              `$(x ${sN(-other)})(x ${sN(-rp)}) = 0$: ildizlardan nechtasi musbat?`,
              `$(x ${sN(-other)})(x ${sN(-rp)}) = 0$: сколько корней положительны?`,
              `$(x ${sN(-other)})(x ${sN(-rp)}) = 0$: how many roots are positive?`,
            ),
          ],
          `${pN(dsDecide)}((lambda t: Max(*t) == Min(*t))(solve(x**2 - ${par(rp + other)}*x + ${par(rp * other)}, x)), 1 > 2, (lambda t: Max(*t) == Min(*t))([v for v in solve(x**2 - ${par(rp + other)}*x + ${par(rp * other)}, x) if v > 0]))`,
        );
      }
      const xv = r.int(3, 15);
      let yv = r.int(2, 14);
      if (yv === xv) yv = xv - 1;
      const per = {
        t: T(
          `perimetri $${2 * (xv + yv)}$`,
          `периметр равен $${2 * (xv + yv)}$`,
          `its perimeter is $${2 * (xv + yv)}$`,
        ),
        e: `2*x + 2*y - ${2 * (xv + yv)}`,
      };
      const variant = r.int(0, 2);
      const second = [
        {
          t: T(
            `diagonali $\\sqrt{${xv * xv + yv * yv}}$`,
            `диагональ равна $\\sqrt{${xv * xv + yv * yv}}$`,
            `its diagonal is $\\sqrt{${xv * xv + yv * yv}}$`,
          ),
          e: `x**2 + y**2 - ${xv * xv + yv * yv}`,
          code: 3,
        },
        {
          t: T(
            `bo'yi enidan $${Math.abs(xv - yv)}$ ga ${xv > yv ? 'uzun' : 'qisqa'}`,
            `длина ${xv > yv ? 'больше' : 'меньше'} ширины на $${Math.abs(xv - yv)}$`,
            `its length is $${Math.abs(xv - yv)}$ ${xv > yv ? 'more' : 'less'} than its width`,
          ),
          e: `x - y - ${par(xv - yv)}`,
          code: 3,
        },
        {
          t: T(
            `bo'yi va eni yig'indisi $${xv + yv}$`,
            `сумма длины и ширины равна $${xv + yv}$`,
            `the sum of its length and width is $${xv + yv}$`,
          ),
          e: `x + y - ${xv + yv}`,
          code: 5,
        },
      ][variant]!;
      const uzT = T(
        `$x$ — bo'yi, $y$ — eni bo'lgan to'g'ri to'rtburchak yuzi nechaga teng?`,
        `Чему равна площадь прямоугольника с длиной $x$ и шириной $y$?`,
        `What is the area of a rectangle with length $x$ and width $y$?`,
      );
      return ds(
        r,
        uzT,
        per.t,
        second.t,
        second.code,
        [
          T(
            `(1): $x + y = ${xv + yv}$ — yuz $xy$ aniqlanmaydi (masalan, $1\\cdot ${xv + yv - 1}$ yoki $2\\cdot ${xv + yv - 2}$). (2) ham alohida bitta shart beradi — yetarli emas.`,
            `(1): $x + y = ${xv + yv}$ — площадь $xy$ не определена (например, $1\\cdot ${xv + yv - 1}$ или $2\\cdot ${xv + yv - 2}$). (2) отдельно тоже даёт одно условие — недостаточно.`,
            `(1): $x + y = ${xv + yv}$ — the area $xy$ is not fixed (e.g. $1\\cdot ${xv + yv - 1}$ or $2\\cdot ${xv + yv - 2}$). (2) alone also gives one condition — not sufficient.`,
          ),
          second.code === 3
            ? T(
                `Birgalikda: $x = ${xv}$, $y = ${yv}$ (yoki ${variant === 0 ? "o'rin almashgan" : 'yagona'}), yuz $${xv * yv}$ — yetarli.`,
                `Вместе: $x = ${xv}$, $y = ${yv}$ ${pN(variant === 0 ? 'или наоборот' : 'единственно')}, площадь $${xv * yv}$ — достаточно.`,
                `Together: $x = ${xv}$, $y = ${yv}$ ${pN(variant === 0 ? 'or swapped' : 'uniquely')}, area $${xv * yv}$ — sufficient.`,
              )
            : T(
                "(2) — bu (1) ning boshqacha ifodasi: birgalikda ham yangi ma'lumot yo'q.",
                '(2) — это (1), записанное иначе: вместе тоже нет новой информации.',
                '(2) restates (1): no new information even together.',
              ),
        ],
        [
          T(
            `Yuz uchun $xy$ kerak. (1): $2x + 2y = ${2 * (xv + yv)}$, ya'ni $x + y = ${xv + yv}$ — bu $xy$ ni aniqlaydimi?`,
            `Для площади нужно $xy$. (1): $2x + 2y = ${2 * (xv + yv)}$, т. е. $x + y = ${xv + yv}$ — определяет ли это $xy$?`,
            `The area is $xy$. (1): $2x + 2y = ${2 * (xv + yv)}$, i.e. $x + y = ${xv + yv}$ — does that fix $xy$?`,
          ),
          [
            S(`$(x + y)^2 = x^2 + y^2 + 2xy$, $x^2 + y^2 = ${xv * xv + yv * yv}$`),
            S(`$x + y = ${xv + yv}$, $x - y = ${xv - yv}$`),
            S(`$x + y = ${xv + yv}$`),
          ][variant]!,
          [
            T(
              `$2xy = ${(xv + yv) ** 2} - ${xv * xv + yv * yv}$ — birgalikda $xy$ aniqlanadimi?`,
              `$2xy = ${(xv + yv) ** 2} - ${xv * xv + yv * yv}$ — определяется ли $xy$ вместе?`,
              `$2xy = ${(xv + yv) ** 2} - ${xv * xv + yv * yv}$ — is $xy$ fixed together?`,
            ),
            T(
              `Tenglamalarni qo'shing: $2x = ${2 * xv}$ — $x$ va $y$ alohida topiladi.`,
              `Сложите уравнения: $2x = ${2 * xv}$ — $x$ и $y$ находятся по отдельности.`,
              `Add the equations: $2x = ${2 * xv}$ — $x$ and $y$ are found separately.`,
            ),
            T(
              `(2) dagi $x + y = ${xv + yv}$ — bu (1) ning $2$ ga bo'lingani. Yangi ma'lumot bormi?`,
              `$x + y = ${xv + yv}$ из (2) — это (1), делённое на $2$. Есть ли новая информация?`,
              `$x + y = ${xv + yv}$ in (2) is (1) divided by $2$. Is there any new information?`,
            ),
          ][variant]!,
        ],
        dsXY('x*y', per.e, second.e),
      );
    },
  },
};

export const examSkills: SkillDef[] = [msClosed, msOpen, abStrategy, greQC, gmatDS];
