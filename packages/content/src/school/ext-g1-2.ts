import type { SkillDef } from '../gen/types';
import { mc, num, opt, T } from './kit';

/* ---------- small helpers for grade 1–2 word problems ---------- */

/** Same text in all three languages (pure math lines). */
const S = (x: string) => T(x, x, x);

type Forms3 = [string, string, string];
type Obj = { uz: string; ru: Forms3; en: [string, string] };
type Kid = { uz: string; ru: string; gen: string; f: boolean };

/** Russian noun agreement with a number: 1 яблоко, 2 яблока, 5 яблок. */
const ruW = (n: number, f: Forms3) => {
  const a = n % 10;
  const b = n % 100;
  if (a === 1 && b !== 11) return f[0];
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return f[1];
  return f[2];
};
const ruN = (n: number, f: Forms3) => `${n} ${ruW(n, f)}`;
const enN = (n: number, f: [string, string]) => `${n} ${n === 1 ? f[0] : f[1]}`;
/** Russian past-tense verb agreed with the kid's gender: купил → купила. */
const v = (k: Kid, verb: string) => (k.f ? `${verb}а` : verb);
const he = (k: Kid) => (k.f ? 'she' : 'he');
const He = (k: Kid) => (k.f ? 'She' : 'He');

const SUM: Forms3 = ['сум', 'сума', 'сумов'];
const sumRu = (n: number) => ruN(n, SUM);

const OBJ: Obj[] = [
  { uz: 'olma', ru: ['яблоко', 'яблока', 'яблок'], en: ['apple', 'apples'] },
  { uz: 'kitob', ru: ['книга', 'книги', 'книг'], en: ['book', 'books'] },
  { uz: 'qalam', ru: ['карандаш', 'карандаша', 'карандашей'], en: ['pencil', 'pencils'] },
  { uz: 'konfet', ru: ['конфета', 'конфеты', 'конфет'], en: ['candy', 'candies'] },
  { uz: 'koptok', ru: ['мяч', 'мяча', 'мячей'], en: ['ball', 'balls'] },
  { uz: 'daftar', ru: ['тетрадь', 'тетради', 'тетрадей'], en: ['notebook', 'notebooks'] },
  { uz: "yong'oq", ru: ['орех', 'ореха', 'орехов'], en: ['nut', 'nuts'] },
  { uz: 'marka', ru: ['марка', 'марки', 'марок'], en: ['stamp', 'stamps'] },
];
const KIDS: Kid[] = [
  { uz: 'Ali', ru: 'Али', gen: 'Али', f: false },
  { uz: 'Malika', ru: 'Малика', gen: 'Малики', f: true },
  { uz: 'Dilshod', ru: 'Дильшод', gen: 'Дильшода', f: false },
  { uz: 'Madina', ru: 'Мадина', gen: 'Мадины', f: true },
  { uz: 'Jasur', ru: 'Жасур', gen: 'Жасура', f: false },
  { uz: 'Nodira', ru: 'Нодира', gen: 'Нодиры', f: true },
  { uz: 'Bobur', ru: 'Бобур', gen: 'Бобура', f: false },
  { uz: 'Zarina', ru: 'Зарина', gen: 'Зарины', f: true },
];
const seqTex = (xs: (number | string)[]) => xs.join(',\\ ');

/* =============================== GRADE 1 =============================== */

const money: SkillDef = {
  id: 'g1-money',
  title: T("Pul: so'm", 'Деньги: сум', 'Money: sum'),
  theory: T(
    "O'zbekistonning puli — so'm. Pul tangalar va qog'oz pullardan iborat. Bir nechta tangadagi pulni bilish uchun ularning qiymatlarini qo'shamiz: $5$ so'mlik va $2$ so'mlik tanga birga $5+2=7$ so'm. Qaytim — to'langan puldan narsaning narxini ayirish: $10$ so'm berib, $6$ so'mlik daftar olsak, qaytim $10-6=4$ so'm. Bir xil summani turli tangalar bilan to'lash mumkin: $10=5+5=5+2+2+1$. Tipik xato: tangalar sonini pul miqdori bilan adashtirish — $3$ ta tanga $3$ so'm degani emas, har bir tanganing qiymatini qo'shish kerak.",
    'Деньги Узбекистана — сум. Деньги бывают монетами и бумажными купюрами. Чтобы узнать, сколько денег в нескольких монетах, складываем их достоинства: монеты $5$ сумов и $2$ сума вместе дают $5+2=7$ сумов. Сдача — это разность между отданными деньгами и ценой: дали $10$ сумов за тетрадь ценой $6$ сумов, сдача $10-6=4$ сума. Одну и ту же сумму можно набрать разными монетами: $10=5+5=5+2+2+1$. Типичная ошибка: путать количество монет с суммой денег — $3$ монеты не значит $3$ сума, нужно сложить достоинства монет.',
    "The money of Uzbekistan is the sum. Money comes as coins and paper notes. To find how much several coins are worth, add their values: a $5$ sum coin and a $2$ sum coin together make $5+2=7$ sum. Change is the money paid minus the price: pay $10$ sum for a notebook costing $6$ sum and the change is $10-6=4$ sum. The same amount can be made with different coins: $10=5+5=5+2+2+1$. Typical mistake: confusing the number of coins with the amount of money — $3$ coins do not mean $3$ sum; add up each coin's value.",
  ),
  templates: {
    easy: (r) => {
      const k = r.pick(KIDS);
      const three = r.int(0, 1) === 1;
      const xs = three
        ? [r.pick([5, 10]), r.pick([2, 5]), r.pick([1, 2])]
        : [r.pick([2, 5, 10]), r.pick([1, 2, 5])];
      const tot = xs.reduce((a, b) => a + b, 0);
      const plus = xs.join('+');
      const uzL = xs.map((x) => `${x} so'mlik`).join(', ');
      const ruL = xs.map((x) => `${sumRu(x)}`).join(', ');
      const enL = xs.map((x) => `${x} sum`).join(', ');
      return num(
        T(
          `${k.uz}da tangalar bor: ${uzL}. ${k.uz}da jami necha so'm bor?`,
          `У ${k.gen} есть монеты: ${ruL}. Сколько всего сумов у ${k.gen}?`,
          `${k.uz} has coins of ${enL}. How many sum does ${he(k)} have in total?`,
        ),
        tot,
        [
          T(
            "Jami pulni topish uchun tangalarning qiymatlarini qo'shamiz.",
            'Чтобы найти всю сумму, складываем достоинства монет.',
            'To find the total, add the values of the coins.',
          ),
          T(`$${plus}=${tot}$ so'm`, `$${plus}=${tot}$ сумов`, `$${plus}=${tot}$ sum`),
        ],
        [
          T(
            `${k.uz}ning tangalari sonini emas, ularning qiymatini hisoblang.`,
            `Считайте не количество монет у ${k.gen}, а их достоинство.`,
            `Count the values of ${k.uz}'s coins, not how many coins there are.`,
          ),
          T(
            "Eng katta tangadan boshlab qo'shing.",
            'Складывайте, начиная с самой крупной монеты.',
            'Start adding from the biggest coin.',
          ),
          S(`$${plus}$`),
        ],
        plus,
      );
    },
    medium: (r) => {
      const k = r.pick(KIDS);
      const o = r.pick(OBJ);
      const paid = r.pick([10, 20]);
      const price = r.int(paid === 10 ? 3 : 11, paid - 1);
      const ch = paid - price;
      return num(
        T(
          `${k.uz} ${price} so'mlik ${o.uz} sotib oldi va sotuvchiga ${paid} so'm berdi. ${k.uz} necha so'm qaytim oladi?`,
          `${k.ru} ${v(k, 'купил')} ${o.ru[0]} за ${sumRu(price)} и ${v(k, 'дал')} продавцу ${sumRu(paid)}. Сколько сумов сдачи ${v(k, 'получил')} ${k.ru}?`,
          `${k.uz} bought a ${o.en[0]} for ${price} sum and gave the seller ${paid} sum. How much change, in sum, does ${he(k)} get?`,
        ),
        ch,
        [
          T(
            'Qaytim = berilgan pul $-$ narx.',
            'Сдача = отданные деньги $-$ цена.',
            'Change = money paid $-$ price.',
          ),
          T(
            `$${paid}-${price}=${ch}$ so'm`,
            `$${paid}-${price}=${ch}$ сумов`,
            `$${paid}-${price}=${ch}$ sum`,
          ),
        ],
        [
          T(
            `Qaysi summa katta: ${k.uz} bergan $${paid}$ so'mmi yoki ${o.uz} narxi $${price}$ so'mmi?`,
            `Что больше: $${paid}$ сумов, которые ${v(k, 'дал')} ${k.ru}, или цена: $${price}$ сумов?`,
            `Which is bigger: the $${paid}$ sum ${k.uz} paid or the price of the ${o.en[0]}, $${price}$ sum?`,
          ),
          T(
            'Kattasidan kichigini ayiring.',
            'Из большего вычтите меньшее.',
            'Subtract the smaller from the bigger.',
          ),
          S(`$${paid}-${price}$`),
        ],
        `${paid}-${price}`,
      );
    },
    hard: (r) => {
      const n = r.int(11, 19);
      const c10 = Math.floor(n / 10);
      let rest = n - 10 * c10;
      const c5 = Math.floor(rest / 5);
      rest -= 5 * c5;
      const c2 = Math.floor(rest / 2);
      const c1 = rest - 2 * c2;
      const tot = c10 + c5 + c2 + c1;
      const parts: string[] = [];
      for (const [c, val] of [
        [c10, 10],
        [c5, 5],
        [c2, 2],
        [c1, 1],
      ] as const)
        for (let i = 0; i < c; i++) parts.push(`${val}`);
      const plus = parts.join('+');
      return num(
        T(
          `$1$, $2$, $5$ va $10$ so'mlik tangalar bor. ${n} so'mni eng kamida nechta tanga bilan to'lash mumkin?`,
          `Есть монеты по $1$, $2$, $5$ и $10$ сумов. Каким наименьшим числом монет можно заплатить ${sumRu(n)}?`,
          `There are coins of $1$, $2$, $5$ and $10$ sum. What is the smallest number of coins that make ${n} sum?`,
        ),
        tot,
        [
          T(
            "Tangalar kam bo'lishi uchun avval eng katta tangalarni olamiz, keyin qolganini kichiklari bilan to'ldiramiz.",
            'Чтобы монет было меньше, сначала берём самые крупные монеты, потом добираем остаток мелкими.',
            'To use few coins, take the biggest coins first, then fill the rest with smaller ones.',
          ),
          S(`$${n}=${plus}$`),
          T(
            `Tangalarni sanaymiz: jami ${tot} ta.`,
            `Считаем монеты: всего ${tot}.`,
            `Count the coins: ${tot} in total.`,
          ),
        ],
        [
          T(
            "Eng katta tangadan boshlang: unga nechta $10$ so'mlik sig'adi?",
            'Начните с самой крупной монеты: сколько монет по $10$ сумов поместится?',
            'Start with the biggest coin: how many $10$ sum coins fit?',
          ),
          T(
            "Qolgan summani $5$, $2$ va $1$ so'mliklar bilan to'ldiring.",
            'Остаток доберите монетами $5$, $2$ и $1$ сум.',
            'Make up the rest with $5$, $2$ and $1$ sum coins.',
          ),
          S(`$${n}=${plus}$`),
        ],
        `${c10}+${c5}+${c2}+${c1}`,
      );
    },
  },
};

const wordProblems1: SkillDef = {
  id: 'g1-word-problems',
  title: T('Bir amalli matnli masalalar', 'Задачи в одно действие', 'One-step word problems'),
  theory: T(
    "Matnli masalada shart (nima ma'lum) va savol (nimani topish kerak) bo'ladi. Avval qaysi amal kerakligini aniqlaymiz. «Yana berdi», «qo'shildi», «jami», «hammasi» — qo'shish: $6$ olma bor edi, yana $3$ ta berishdi, $6+3=9$ olma. «Berib yubordi», «yeb qo'ydi», «qoldi», «qanchaga ko'p» — ayirish: $9$ ta qalamdan $4$ tasini berdi, $9-4=5$ ta qoldi. Javobni so'z bilan yozamiz: «$5$ ta qalam qoldi». Tipik xato: «qanchaga ko'p» savolida sonlarni qo'shib yuborish — farqni topish uchun ayirish kerak.",
    'В текстовой задаче есть условие (что известно) и вопрос (что нужно найти). Сначала решаем, какое действие нужно. «Ещё дали», «добавили», «всего» — сложение: было $6$ яблок, дали ещё $3$, стало $6+3=9$. «Отдал», «съел», «осталось», «на сколько больше» — вычитание: из $9$ карандашей отдал $4$, осталось $9-4=5$. Ответ записываем словами: «Осталось $5$ карандашей». Типичная ошибка: в вопросе «на сколько больше» сложить числа — чтобы найти разницу, нужно вычитать.',
    'A word problem has a condition (what is known) and a question (what to find). First decide which operation is needed. "Was given more", "added", "in total", "altogether" mean addition: $6$ apples and $3$ more make $6+3=9$. "Gave away", "ate", "left", "how many more" mean subtraction: from $9$ pencils $4$ were given away, $9-4=5$ are left. Write the answer in words: "$5$ pencils are left". Typical mistake: adding the numbers in a "how many more" question — the difference is found by subtracting.',
  ),
  templates: {
    easy: (r) => {
      const k = r.pick(KIDS);
      const o = r.pick(OBJ);
      const a = r.int(3, 12);
      const b = r.int(2, 20 - a);
      const c = a + b;
      return num(
        T(
          `${k.uz}da ${a} ta ${o.uz} bor edi. Unga yana ${b} ta ${o.uz} berishdi. ${k.uz}da nechta ${o.uz} bo'ldi?`,
          `У ${k.gen} было ${ruN(a, o.ru)}. ${k.f ? 'Ей' : 'Ему'} дали ещё ${ruN(b, o.ru)}. Сколько ${o.ru[2]} стало у ${k.gen}?`,
          `${k.uz} had ${enN(a, o.en)}. ${He(k)} was given ${b} more. How many ${o.en[1]} does ${he(k)} have now?`,
        ),
        c,
        [
          T(
            "«Yana berishdi» — narsalar ko'paydi, demak, qo'shamiz.",
            '«Дали ещё» — предметов стало больше, значит, складываем.',
            '"Given more" — there are now more, so we add.',
          ),
          S(`$${a}+${b}=${c}$`),
          T(`Javob: ${c} ta ${o.uz}.`, `Ответ: ${ruN(c, o.ru)}.`, `Answer: ${enN(c, o.en)}.`),
        ],
        [
          T(
            "Narsalar ko'paydimi yoki kamaydimi?",
            'Предметов стало больше или меньше?',
            'Did the number of things grow or shrink?',
          ),
          T(
            "Ko'paygan bo'lsa — qo'shish kerak.",
            'Если стало больше — нужно сложение.',
            'If it grew, use addition.',
          ),
          S(`$${a}+${b}$`),
        ],
        `${a}+${b}`,
      );
    },
    medium: (r) => {
      const k = r.pick(KIDS);
      const o = r.pick(OBJ);
      const a = r.int(9, 20);
      const b = r.int(2, a - 2);
      const c = a - b;
      const cmp = r.int(0, 1) === 1;
      const k2 = r.pick(KIDS.filter((x) => x !== k));
      return num(
        cmp
          ? T(
              `${k.uz}da ${a} ta ${o.uz}, ${k2.uz}da esa ${b} ta ${o.uz} bor. ${k.uz}da ${k2.uz}dagidan nechta ko'p ${o.uz} bor?`,
              `У ${k.gen} ${ruN(a, o.ru)}, а у ${k2.gen} — ${ruN(b, o.ru)}. На сколько ${o.ru[2]} у ${k.gen} больше, чем у ${k2.gen}?`,
              `${k.uz} has ${enN(a, o.en)} and ${k2.uz} has ${enN(b, o.en)}. How many more ${o.en[1]} does ${k.uz} have than ${k2.uz}?`,
            )
          : T(
              `${k.uz}da ${a} ta ${o.uz} bor edi. U ${b} tasini do'stlariga berdi. ${k.uz}da nechta ${o.uz} qoldi?`,
              `У ${k.gen} было ${ruN(a, o.ru)}. ${k.ru} ${v(k, 'отдал')} друзьям ${b}. Сколько ${o.ru[2]} осталось у ${k.gen}?`,
              `${k.uz} had ${enN(a, o.en)}. ${He(k)} gave ${b} of them to friends. How many ${o.en[1]} are left?`,
            ),
        c,
        [
          cmp
            ? T(
                "«Nechta ko'p» — farqni topamiz: kattasidan kichigini ayiramiz.",
                '«На сколько больше» — находим разницу: из большего вычитаем меньшее.',
                '"How many more" — find the difference: subtract the smaller from the larger.',
              )
            : T(
                '«Berdi», «qoldi» — narsalar kamaydi, demak, ayiramiz.',
                '«Отдал», «осталось» — предметов стало меньше, значит, вычитаем.',
                '"Gave away", "left" — there are fewer now, so we subtract.',
              ),
          S(`$${a}-${b}=${c}$`),
        ],
        [
          T(
            "Savolni diqqat bilan o'qing: nimani topish kerak?",
            'Внимательно прочитайте вопрос: что нужно найти?',
            'Read the question carefully: what must you find?',
          ),
          cmp
            ? T(
                'Farq ayirish orqali topiladi.',
                'Разница находится вычитанием.',
                'A difference is found by subtracting.',
              )
            : T(
                'Narsalar kamaygan — ayirish kerak.',
                'Предметов стало меньше — нужно вычитание.',
                'There are fewer things — subtract.',
              ),
          S(`$${a}-${b}$`),
        ],
        `${a}-${b}`,
      );
    },
    hard: (r) => {
      const k = r.pick(KIDS);
      const o = r.pick(OBJ);
      const left = r.int(3, 10);
      const gave = r.int(2, 20 - left);
      const start = left + gave;
      const mode = r.int(0, 1);
      if (mode === 0)
        return num(
          T(
            `${k.uz} ${gave} ta ${o.uz}ni ukasiga berdi, shundan keyin unda ${left} ta ${o.uz} qoldi. ${k.uz}da avval nechta ${o.uz} bo'lgan?`,
            `${k.ru} ${v(k, 'отдал')} брату ${ruN(gave, o.ru)}, и у ${k.gen} осталось ${ruN(left, o.ru)}. Сколько ${o.ru[2]} было у ${k.gen} сначала?`,
            `${k.uz} gave ${enN(gave, o.en)} to a little brother and then had ${enN(left, o.en)} left. How many ${o.en[1]} did ${he(k)} have at first?`,
          ),
          start,
          [
            T(
              "Avval bo'lgan narsalar ikki qismga bo'lindi: berilganlari va qolganlari.",
              'Всё, что было сначала, разделилось на две части: отданное и оставшееся.',
              'What there was at first split into two parts: given away and left.',
            ),
            T(
              "Shuning uchun so'zda «berdi» bo'lsa ham, qo'shamiz:",
              'Поэтому, хотя в тексте «отдал», мы складываем:',
              'So even though the text says "gave", we add:',
            ),
            S(`$${gave}+${left}=${start}$`),
          ],
          [
            T(
              "Avval ko'proq edimi yoki kamroq?",
              'Сначала было больше или меньше?',
              'Was there more or less at first?',
            ),
            T(
              'Avvalgi son = berilgani + qolgani.',
              'Было = отдал + осталось.',
              'At first = given away + left.',
            ),
            S(`$${gave}+${left}$`),
          ],
          `${gave}+${left}`,
        );
      return num(
        T(
          `Savatda ${left} ta ${o.uz} bor edi. Unga yana bir nechta ${o.uz} solishgach, ${start} ta bo'ldi. Nechta ${o.uz} solishdi?`,
          `В корзине было ${ruN(left, o.ru)}. Когда туда положили ещё несколько, стало ${start}. Сколько ${o.ru[2]} положили?`,
          `A basket had ${enN(left, o.en)}. After some more were put in, there were ${start}. How many ${o.en[1]} were put in?`,
        ),
        gave,
        [
          T(
            `Bo'lgan ${start} ta ichida eski ${left} ta va yangi solinganlar bor.`,
            `Среди ${start} есть старые ${left} и новые, которые положили.`,
            `The ${start} now include the old ${left} and the new ones.`,
          ),
          T(
            "Noma'lum qismni topish uchun butundan ma'lum qismni ayiramiz:",
            'Чтобы найти неизвестную часть, из целого вычитаем известную часть:',
            'To find the unknown part, subtract the known part from the whole:',
          ),
          S(`$${start}-${left}=${gave}$`),
        ],
        [
          T(
            'Qaysi son butun, qaysi biri qism?',
            'Какое число — целое, а какое — часть?',
            'Which number is the whole and which is a part?',
          ),
          T(
            "Butundan ma'lum qismni ayiring.",
            'Из целого вычтите известную часть.',
            'Subtract the known part from the whole.',
          ),
          S(`$${start}-${left}$`),
        ],
        `${start}-${left}`,
      );
    },
  },
};

const SHAPES: { tex: string; uz: string; ru: string; en: string }[] = [
  { tex: '\\bigcirc', uz: 'doira', ru: 'круг', en: 'circle' },
  { tex: '\\triangle', uz: 'uchburchak', ru: 'треугольник', en: 'triangle' },
  { tex: '\\square', uz: 'kvadrat', ru: 'квадрат', en: 'square' },
  { tex: '\\star', uz: 'yulduzcha', ru: 'звёздочка', en: 'star' },
];

const patterns: SkillDef = {
  id: 'g1-patterns',
  title: T(
    'Qonuniyatlar va ketma-ketliklar',
    'Закономерности и последовательности',
    'Patterns and sequences',
  ),
  theory: T(
    "Ketma-ketlik — ma'lum qoida bo'yicha tuzilgan sonlar yoki shakllar qatori. Qoidani topish uchun qo'shni hadlarni solishtiramiz: $2, 4, 6, 8, \\dots$ da har safar $2$ qo'shiladi, keyingi son $8+2=10$. $15, 12, 9, \\dots$ da har safar $3$ ayiriladi, keyingisi $9-3=6$. Shakllar takrorlanishi mumkin: $\\bigcirc\\ \\triangle\\ \\bigcirc\\ \\triangle\\ \\dots$ — bu yerda ikki shakl navbatlashadi. Tipik xato: faqat birinchi ikki sonni ko'rib qoidani topish — qoida qatorning hamma joyida bajarilishini tekshiring.",
    'Последовательность — это ряд чисел или фигур, построенный по правилу. Чтобы найти правило, сравниваем соседние члены: в $2, 4, 6, 8, \\dots$ каждый раз прибавляется $2$, следующее число $8+2=10$. В $15, 12, 9, \\dots$ каждый раз вычитается $3$, следующее $9-3=6$. Фигуры могут повторяться: $\\bigcirc\\ \\triangle\\ \\bigcirc\\ \\triangle\\ \\dots$ — здесь чередуются две фигуры. Типичная ошибка: искать правило только по первым двум числам — проверьте, что правило выполняется во всём ряду.',
    'A sequence is a row of numbers or shapes built by a rule. To find the rule, compare neighbouring terms: in $2, 4, 6, 8, \\dots$ we add $2$ each time, so the next number is $8+2=10$. In $15, 12, 9, \\dots$ we subtract $3$ each time, so the next is $9-3=6$. Shapes can repeat: $\\bigcirc\\ \\triangle\\ \\bigcirc\\ \\triangle\\ \\dots$ — two shapes take turns. Typical mistake: guessing the rule from the first two numbers only — check that the rule works along the whole row.',
  ),
  templates: {
    easy: (r) => {
      const d = r.pick([1, 2, -1, -2] as const);
      const s = d > 0 ? r.int(0, 20 - 4 * d) : r.int(-4 * d, 20);
      const xs = [0, 1, 2, 3].map((i) => s + i * d);
      const ans = s + 4 * d;
      const up = d > 0;
      const ad = Math.abs(d);
      return num(
        T(
          `Qatordagi keyingi sonni toping: $${seqTex(xs)},\\ \\dots$`,
          `Найдите следующее число ряда: $${seqTex(xs)},\\ \\dots$`,
          `Find the next number: $${seqTex(xs)},\\ \\dots$`,
        ),
        ans,
        [
          up
            ? T(
                `Har bir son oldingisidan $${ad}$ ga katta.`,
                `Каждое число на $${ad}$ больше предыдущего.`,
                `Each number is $${ad}$ more than the one before.`,
              )
            : T(
                `Har bir son oldingisidan $${ad}$ ga kichik.`,
                `Каждое число на $${ad}$ меньше предыдущего.`,
                `Each number is $${ad}$ less than the one before.`,
              ),
          S(up ? `$${xs[3]}+${ad}=${ans}$` : `$${xs[3]}-${ad}=${ans}$`),
        ],
        [
          T(
            'Birinchi ikki sonni solishtiring.',
            'Сравните первые два числа.',
            'Compare the first two numbers.',
          ),
          T(
            'Sonlar oshyaptimi yoki kamayyaptimi, va qanchaga?',
            'Числа растут или уменьшаются, и на сколько?',
            'Are the numbers going up or down, and by how much?',
          ),
          S(up ? `$${xs[3]}+${ad}$` : `$${xs[3]}-${ad}$`),
        ],
        up ? `${s}+4*${ad}` : `${s}-4*${ad}`,
      );
    },
    medium: (r) => {
      const d = r.pick([2, 3, 5, -2, -3] as const);
      const len = 5;
      const s = d > 0 ? r.int(0, 20 - 4 * d) : r.int(-4 * d, 20);
      const xs = Array.from({ length: len }, (_, i) => s + i * d);
      const i = r.int(1, 3);
      const ans = xs[i] as number;
      const shown = xs.map((x, k) => (k === i ? '\\square' : x));
      const ad = Math.abs(d);
      const up = d > 0;
      return num(
        T(
          `Bo'sh joyga qaysi son yoziladi: $${seqTex(shown)}$?`,
          `Какое число пропущено: $${seqTex(shown)}$?`,
          `Which number is missing: $${seqTex(shown)}$?`,
        ),
        ans,
        [
          T(
            `Qoida: har safar $${ad}$ ${up ? "qo'shiladi" : 'ayiriladi'}.`,
            `Правило: каждый раз ${up ? 'прибавляется' : 'вычитается'} $${ad}$.`,
            `Rule: ${up ? 'add' : 'subtract'} $${ad}$ each time.`,
          ),
          S(up ? `$${xs[i - 1]}+${ad}=${ans}$` : `$${xs[i - 1]}-${ad}=${ans}$`),
          T(
            `Tekshirish: $${ans}${up ? '+' : '-'}${ad}=${xs[i + 1]}$ ✓`,
            `Проверка: $${ans}${up ? '+' : '-'}${ad}=${xs[i + 1]}$ ✓`,
            `Check: $${ans}${up ? '+' : '-'}${ad}=${xs[i + 1]}$ ✓`,
          ),
        ],
        [
          T(
            "Yonma-yon turgan ikki ma'lum sonni toping va farqini hisoblang.",
            'Найдите два известных соседних числа и их разницу.',
            'Find two known neighbouring numbers and their difference.',
          ),
          T(
            "Bo'sh joydan oldingi songa qoidani qo'llang.",
            'Примените правило к числу перед пропуском.',
            'Apply the rule to the number before the gap.',
          ),
          S(up ? `$${xs[i - 1]}+${ad}$` : `$${xs[i - 1]}-${ad}$`),
        ],
        up ? `${s}+${i}*${ad}` : `${s}-${i}*${ad}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        // growing differences: +1, +2, +3, +4 …
        const s = r.int(1, 6);
        const d0 = r.int(1, 2);
        const xs = [s];
        for (let i = 0; i < 3; i++) xs.push((xs[i] as number) + d0 + i);
        const ans = (xs[3] as number) + d0 + 3;
        const diffs = [0, 1, 2].map((i) => d0 + i);
        return num(
          T(
            `Qonuniyatni toping va keyingi sonni yozing: $${seqTex(xs)},\\ \\dots$`,
            `Найдите закономерность и следующее число: $${seqTex(xs)},\\ \\dots$`,
            `Find the pattern and the next number: $${seqTex(xs)},\\ \\dots$`,
          ),
          ans,
          [
            T(
              `Qo'shni sonlar farqlari: $${diffs.join(',\\ ')}$ — har safar $1$ ga ortadi.`,
              `Разности соседних чисел: $${diffs.join(',\\ ')}$ — каждый раз на $1$ больше.`,
              `Differences between neighbours: $${diffs.join(',\\ ')}$ — each is $1$ more.`,
            ),
            T(
              `Keyingi farq $${d0 + 3}$, demak, $${xs[3]}+${d0 + 3}=${ans}$.`,
              `Следующая разность $${d0 + 3}$, значит, $${xs[3]}+${d0 + 3}=${ans}$.`,
              `The next difference is $${d0 + 3}$, so $${xs[3]}+${d0 + 3}=${ans}$.`,
            ),
          ],
          [
            T(
              "Qo'shni sonlar orasidagi farqlarni yozib chiqing.",
              'Выпишите разности между соседними числами.',
              'Write down the differences between neighbours.',
            ),
            T(
              "Farqlar bir xilmi? Ular qanday o'zgaradi?",
              'Разности одинаковые? Как они меняются?',
              'Are the differences equal? How do they change?',
            ),
            S(`$${xs[3]}+${d0 + 3}$`),
          ],
          `${xs[3]}+${d0 + 3}`,
        );
      }
      // repeating shapes: which shape stands at position n?
      const sh = r.shuffle(SHAPES);
      const p = r.pick([2, 3] as const);
      const unit = sh.slice(0, p);
      const n = r.int(9, 15);
      const q = Math.floor((n - 1) / p);
      const pos = n - p * q; // 1..p
      const shown = Array.from({ length: 2 * p }, (_, i) => unit[i % p]!.tex);
      const ans = unit[pos - 1]!;
      const others = SHAPES.filter((x) => x !== ans).map((x) => opt(x.uz, x.ru, x.en));
      return mc(
        T(
          `Shakllar shu tartibda takrorlanadi: $${shown.join('\\ ')}\\ \\dots$ ${n}-o'rinda qaysi shakl turadi?`,
          `Фигуры повторяются так: $${shown.join('\\ ')}\\ \\dots$ Какая фигура стоит на ${n}-м месте?`,
          `The shapes repeat like this: $${shown.join('\\ ')}\\ \\dots$ Which shape is in position ${n}?`,
        ),
        opt(ans.uz, ans.ru, ans.en),
        others,
        [
          T(
            `Takrorlanuvchi guruhda ${p} ta shakl bor.`,
            `В повторяющейся группе ${p} фигуры.`,
            `The repeating group has ${p} shapes.`,
          ),
          T(
            `${q} ta to'liq guruh $${p}\\cdot${q}=${p * q}$ o'rinni egallaydi; ${n}-o'rin keyingi guruhning ${pos}-shakli: $${n}-${p * q}=${pos}$.`,
            `${q} полных групп занимают $${p}\\cdot${q}=${p * q}$ мест; ${n}-е место — это ${pos}-я фигура следующей группы: $${n}-${p * q}=${pos}$.`,
            `${q} full groups take $${p}\\cdot${q}=${p * q}$ places; position ${n} is shape ${pos} of the next group: $${n}-${p * q}=${pos}$.`,
          ),
          T(
            `Guruhning ${pos}-shakli — ${ans.uz}.`,
            `${pos}-я фигура группы — ${ans.ru}.`,
            `Shape ${pos} of the group is the ${ans.en}.`,
          ),
        ],
        [
          T(
            'Qaysi shakllar guruhi takrorlanyapti?',
            'Какая группа фигур повторяется?',
            'Which group of shapes repeats?',
          ),
          T(
            `Guruhlarni ${p} tadan sanab, ${n} gacha boring.`,
            `Отсчитывайте группы по ${p}, пока не дойдёте до ${n}.`,
            `Count in groups of ${p} until you reach ${n}.`,
          ),
          S(`$${n}-${p * q}=${pos}$`),
        ],
        `${n}-${p}*${q}`,
        `${pos}`,
      );
    },
  },
};

/* =============================== GRADE 2 =============================== */

const orderBrackets: SkillDef = {
  id: 'g2-order-brackets',
  title: T(
    'Qavsli ifodalar va amallar tartibi',
    'Выражения со скобками и порядок действий',
    'Brackets and the order of operations',
  ),
  theory: T(
    "Amallar tartibi: $1)$ avval qavs ichidagi amal bajariladi; $2)$ keyin ko'paytirish va bo'lish; $3)$ oxirida qo'shish va ayirish, chapdan o'ngga. Masalan, $50-(20+10)=50-30=20$, lekin qavssiz $50-20+10=30+10=40$ — natijalar har xil! Ko'paytirish qo'shishdan oldin: $5+3\\cdot4=5+12=17$, $(5+3)\\cdot4=8\\cdot4=32$. Tipik xato: $30-10+5$ ni $30-15$ deb hisoblash — qavs bo'lmasa, qo'shish va ayirish faqat chapdan o'ngga bajariladi: $20+5=25$.",
    'Порядок действий: $1)$ сначала выполняют действие в скобках; $2)$ затем умножение и деление; $3)$ в конце сложение и вычитание слева направо. Например, $50-(20+10)=50-30=20$, а без скобок $50-20+10=30+10=40$ — результаты разные! Умножение выполняют раньше сложения: $5+3\\cdot4=5+12=17$, но $(5+3)\\cdot4=8\\cdot4=32$. Типичная ошибка: считать $30-10+5$ как $30-15$ — без скобок сложение и вычитание идут только слева направо: $20+5=25$.',
    'Order of operations: $1)$ first do what is inside brackets; $2)$ then multiplication and division; $3)$ last, addition and subtraction from left to right. For example, $50-(20+10)=50-30=20$, but without brackets $50-20+10=30+10=40$ — different results! Multiplication comes before addition: $5+3\\cdot4=5+12=17$, but $(5+3)\\cdot4=8\\cdot4=32$. Typical mistake: working out $30-10+5$ as $30-15$ — without brackets, addition and subtraction go strictly left to right: $20+5=25$.',
  ),
  templates: {
    easy: (r) => {
      const minus = r.int(0, 1) === 1;
      const b = r.int(10, 40);
      const c = r.int(5, 30);
      if (minus) {
        const a = r.int(b + c + 5, 99);
        const ans = a - (b + c);
        return num(
          S(`$${a}-(${b}+${c})=\\ ?$`),
          ans,
          [
            T(
              `Avval qavs ichidagi amal: $${b}+${c}=${b + c}$.`,
              `Сначала действие в скобках: $${b}+${c}=${b + c}$.`,
              `First the brackets: $${b}+${c}=${b + c}$.`,
            ),
            S(`$${a}-${b + c}=${ans}$`),
          ],
          [
            T('Qavs nimani bildiradi?', 'Что означают скобки?', 'What do the brackets mean?'),
            T(
              'Qavs ichini birinchi hisoblang.',
              'Сначала вычислите то, что в скобках.',
              'Work out the brackets first.',
            ),
            S(`$${a}-${b + c}$`),
          ],
          `${a}-(${b}+${c})`,
        );
      }
      const bb = Math.max(b, c) + r.int(5, 20);
      const a = r.int(10, 99 - (bb - c));
      const ans = a + (bb - c);
      return num(
        S(`$${a}+(${bb}-${c})=\\ ?$`),
        ans,
        [
          T(
            `Avval qavs ichidagi amal: $${bb}-${c}=${bb - c}$.`,
            `Сначала действие в скобках: $${bb}-${c}=${bb - c}$.`,
            `First the brackets: $${bb}-${c}=${bb - c}$.`,
          ),
          S(`$${a}+${bb - c}=${ans}$`),
        ],
        [
          T('Qavs nimani bildiradi?', 'Что означают скобки?', 'What do the brackets mean?'),
          T(
            'Qavs ichini birinchi hisoblang.',
            'Сначала вычислите то, что в скобках.',
            'Work out the brackets first.',
          ),
          S(`$${a}+${bb - c}$`),
        ],
        `${a}+(${bb}-${c})`,
      );
    },
    medium: (r) => {
      const b = r.int(2, 5);
      const c = r.int(2, 9);
      const plus = r.int(0, 1) === 1;
      const a = plus ? r.int(10, 99 - b * c) : r.int(b * c + 5, 90);
      const ans = plus ? a + b * c : a - b * c;
      const sg = plus ? '+' : '-';
      return num(
        S(`$${a}${sg}${b}\\cdot ${c}=\\ ?$`),
        ans,
        [
          T(
            `Qavs yo'q, shuning uchun avval ko'paytirish: $${b}\\cdot ${c}=${b * c}$.`,
            `Скобок нет, поэтому сначала умножение: $${b}\\cdot ${c}=${b * c}$.`,
            `No brackets, so multiplication first: $${b}\\cdot ${c}=${b * c}$.`,
          ),
          S(`$${a}${sg}${b * c}=${ans}$`),
        ],
        [
          T(
            "Qaysi amal birinchi bajariladi: qo'shish/ayirishmi yoki ko'paytirishmi?",
            'Какое действие выполняется первым: сложение/вычитание или умножение?',
            'Which comes first: adding/subtracting or multiplying?',
          ),
          T(
            "Ko'paytirishni birinchi bajaring.",
            'Сначала выполните умножение.',
            'Do the multiplication first.',
          ),
          S(`$${a}${sg}${b * c}$`),
        ],
        `${a}${sg}${b}*${c}`,
      );
    },
    hard: (r) => {
      const mode = r.int(0, 1);
      if (mode === 0) {
        const a = r.int(2, 9);
        const b = r.int(2, 9);
        const c = r.pick([2, 3, 4, 5]);
        const prod = (a + b) * c;
        const d = r.int(3, Math.min(prod - 1, 30));
        const ans = prod - d;
        return num(
          S(`$(${a}+${b})\\cdot ${c}-${d}=\\ ?$`),
          ans,
          [
            T(
              `1) Qavs: $${a}+${b}=${a + b}$.`,
              `1) Скобки: $${a}+${b}=${a + b}$.`,
              `1) Brackets: $${a}+${b}=${a + b}$.`,
            ),
            T(
              `2) Ko'paytirish: $${a + b}\\cdot ${c}=${prod}$.`,
              `2) Умножение: $${a + b}\\cdot ${c}=${prod}$.`,
              `2) Multiplication: $${a + b}\\cdot ${c}=${prod}$.`,
            ),
            T(
              `3) Ayirish: $${prod}-${d}=${ans}$.`,
              `3) Вычитание: $${prod}-${d}=${ans}$.`,
              `3) Subtraction: $${prod}-${d}=${ans}$.`,
            ),
          ],
          [
            T(
              'Amallar tartibini raqamlab chiqing.',
              'Пронумеруйте порядок действий.',
              'Number the operations in order.',
            ),
            T(
              "Qavs → ko'paytirish → ayirish.",
              'Скобки → умножение → вычитание.',
              'Brackets → multiplication → subtraction.',
            ),
            S(`$${prod}-${d}$`),
          ],
          `(${a}+${b})*${c}-${d}`,
        );
      }
      // difference between the expression with and without brackets
      const a = r.int(50, 99);
      const b = r.int(10, 30);
      const c = r.int(5, 20);
      const w = a - (b + c);
      const wo = a - b + c;
      const diff = wo - w;
      return num(
        T(
          `$${a}-${b}+${c}$ va $${a}-(${b}+${c})$ ifodalarning qiymatlari bir-biridan qanchaga farq qiladi?`,
          `На сколько отличаются значения выражений $${a}-${b}+${c}$ и $${a}-(${b}+${c})$?`,
          `By how much do the values of $${a}-${b}+${c}$ and $${a}-(${b}+${c})$ differ?`,
        ),
        diff,
        [
          T(
            `Qavssiz — chapdan o'ngga: $${a}-${b}=${a - b}$, $${a - b}+${c}=${wo}$.`,
            `Без скобок — слева направо: $${a}-${b}=${a - b}$, $${a - b}+${c}=${wo}$.`,
            `Without brackets, left to right: $${a}-${b}=${a - b}$, $${a - b}+${c}=${wo}$.`,
          ),
          T(
            `Qavs bilan: $${b}+${c}=${b + c}$, $${a}-${b + c}=${w}$.`,
            `Со скобками: $${b}+${c}=${b + c}$, $${a}-${b + c}=${w}$.`,
            `With brackets: $${b}+${c}=${b + c}$, $${a}-${b + c}=${w}$.`,
          ),
          T(
            `Farq: $${wo}-${w}=${diff}$.`,
            `Разность: $${wo}-${w}=${diff}$.`,
            `Difference: $${wo}-${w}=${diff}$.`,
          ),
        ],
        [
          T(
            'Ikkala ifodani alohida hisoblang.',
            'Вычислите оба выражения отдельно.',
            'Work out both expressions separately.',
          ),
          T(
            "Qavssizda amallar chapdan o'ngga bajariladi.",
            'Без скобок действия выполняются слева направо.',
            'Without brackets, work left to right.',
          ),
          S(`$${wo}-${w}$`),
        ],
        `(${a}-${b}+${c})-(${a}-(${b}+${c}))`,
      );
    },
  },
};

const lengthUnits: SkillDef = {
  id: 'g2-length-units',
  title: T(
    'Uzunlik birliklari: sm, dm, m',
    'Единицы длины: см, дм, м',
    'Units of length: cm, dm, m',
  ),
  theory: T(
    "Uzunlik birliklari: santimetr (sm), detsimetr (dm) va metr (m). $1$ dm $=10$ sm, $1$ m $=10$ dm $=100$ sm. Katta birlikdan kichigiga o'tishda ko'paytiramiz: $4$ dm $=4\\cdot10=40$ sm, $3$ m $=300$ sm. Kichigidan kattasiga — bo'lamiz: $70$ sm $=7$ dm. Aralash yozuv: $2$ dm $5$ sm $=20+5=25$ sm; $1$ m $3$ dm $=13$ dm. Uzunliklarni qo'shish yoki solishtirishdan oldin ularni bir xil birlikka keltiramiz. Tipik xato: $1$ m ni $10$ sm deb o'ylash — aslida $1$ m $=100$ sm.",
    'Единицы длины: сантиметр (см), дециметр (дм) и метр (м). $1$ дм $=10$ см, $1$ м $=10$ дм $=100$ см. При переходе от крупной единицы к мелкой умножаем: $4$ дм $=4\\cdot10=40$ см, $3$ м $=300$ см. От мелкой к крупной — делим: $70$ см $=7$ дм. Составная запись: $2$ дм $5$ см $=20+5=25$ см; $1$ м $3$ дм $=13$ дм. Прежде чем складывать или сравнивать длины, переводим их в одинаковые единицы. Типичная ошибка: считать, что $1$ м $=10$ см — на самом деле $1$ м $=100$ см.',
    'Units of length: the centimetre (cm), the decimetre (dm) and the metre (m). $1$ dm $=10$ cm, $1$ m $=10$ dm $=100$ cm. Going from a bigger unit to a smaller one, multiply: $4$ dm $=4\\cdot10=40$ cm, $3$ m $=300$ cm. From smaller to bigger, divide: $70$ cm $=7$ dm. Mixed form: $2$ dm $5$ cm $=20+5=25$ cm; $1$ m $3$ dm $=13$ dm. Before adding or comparing lengths, change them into the same unit. Typical mistake: thinking $1$ m is $10$ cm — in fact $1$ m $=100$ cm.',
  ),
  templates: {
    easy: (r) => {
      const mode = r.pick(['dm-sm', 'm-dm', 'm-sm', 'sm-dm'] as const);
      const n = r.int(2, 9);
      const U = {
        sm: ['sm', 'см', 'cm'],
        dm: ['dm', 'дм', 'dm'],
        m: ['m', 'м', 'm'],
      } as const;
      const [from, to] = mode.split('-') as ['dm' | 'm' | 'sm', 'sm' | 'dm'];
      const factor = mode === 'm-sm' ? 100 : 10;
      const val = from === 'sm' ? n * 10 : n;
      const ans = from === 'sm' ? n : n * factor;
      const L3 = (i: 0 | 1 | 2) =>
        [
          `${val} ${U[from][i]}`,
          `${U[to][i]}`,
          from === 'sm' ? `$${val}:10=${ans}$` : `$${val}\\cdot ${factor}=${ans}$`,
        ] as const;
      const rel =
        mode === 'm-sm'
          ? T('$1$ m $=100$ sm.', '$1$ м $=100$ см.', '$1$ m $=100$ cm.')
          : mode === 'm-dm'
            ? T('$1$ m $=10$ dm.', '$1$ м $=10$ дм.', '$1$ m $=10$ dm.')
            : T('$1$ dm $=10$ sm.', '$1$ дм $=10$ см.', '$1$ dm $=10$ cm.');
      return num(
        T(
          `${L3(0)[0]} necha ${L3(0)[1]} bo'ladi?`,
          `Сколько ${L3(1)[1]} в ${L3(1)[0]}?`,
          `How many ${L3(2)[1]} are in ${L3(2)[0]}?`,
        ),
        ans,
        [
          rel,
          T(
            from === 'sm'
              ? `Kichik birlikdan kattasiga — bo'lamiz: ${L3(0)[2]}.`
              : `Katta birlikdan kichigiga — ko'paytiramiz: ${L3(0)[2]}.`,
            from === 'sm'
              ? `От мелкой единицы к крупной — делим: ${L3(1)[2]}.`
              : `От крупной единицы к мелкой — умножаем: ${L3(1)[2]}.`,
            from === 'sm'
              ? `From a smaller unit to a bigger one we divide: ${L3(2)[2]}.`
              : `From a bigger unit to a smaller one we multiply: ${L3(2)[2]}.`,
          ),
        ],
        [
          T(
            "Bu ikki birlik orasidagi bog'lanishni eslang.",
            'Вспомните, как связаны эти две единицы.',
            'Recall how these two units are related.',
          ),
          rel,
          S(L3(0)[2].replace(/=\d+\$$/, '$')),
        ],
        from === 'sm' ? `${val}/10` : `${val}*${factor}`,
      );
    },
    medium: (r) => {
      const mode = r.int(0, 1);
      const a = r.int(1, 9);
      const b = r.int(1, 9);
      if (mode === 0) {
        const ans = 10 * a + b;
        return num(
          T(
            `$${a}$ dm $${b}$ sm — necha santimetr?`,
            `$${a}$ дм $${b}$ см — это сколько сантиметров?`,
            `How many centimetres is $${a}$ dm $${b}$ cm?`,
          ),
          ans,
          [
            T(
              `$${a}$ dm $=${a}\\cdot10=${10 * a}$ sm.`,
              `$${a}$ дм $=${a}\\cdot10=${10 * a}$ см.`,
              `$${a}$ dm $=${a}\\cdot10=${10 * a}$ cm.`,
            ),
            T(
              `$${10 * a}+${b}=${ans}$ sm.`,
              `$${10 * a}+${b}=${ans}$ см.`,
              `$${10 * a}+${b}=${ans}$ cm.`,
            ),
          ],
          [
            T(
              '$1$ dm necha santimetr?',
              'Сколько сантиметров в $1$ дм?',
              'How many centimetres are in $1$ dm?',
            ),
            T(
              "Detsimetrlarni santimetrga aylantirib, qolgan santimetrlarni qo'shing.",
              'Переведите дециметры в сантиметры и прибавьте оставшиеся сантиметры.',
              'Convert the decimetres to centimetres and add the extra centimetres.',
            ),
            S(`$${10 * a}+${b}$`),
          ],
          `10*${a}+${b}`,
        );
      }
      const m = r.int(1, 9);
      const ans = 10 * m + b;
      return num(
        T(
          `$${m}$ m $${b}$ dm — necha detsimetr?`,
          `$${m}$ м $${b}$ дм — это сколько дециметров?`,
          `How many decimetres is $${m}$ m $${b}$ dm?`,
        ),
        ans,
        [
          T(
            `$${m}$ m $=${m}\\cdot10=${10 * m}$ dm.`,
            `$${m}$ м $=${m}\\cdot10=${10 * m}$ дм.`,
            `$${m}$ m $=${m}\\cdot10=${10 * m}$ dm.`,
          ),
          T(
            `$${10 * m}+${b}=${ans}$ dm.`,
            `$${10 * m}+${b}=${ans}$ дм.`,
            `$${10 * m}+${b}=${ans}$ dm.`,
          ),
        ],
        [
          T(
            '$1$ m necha detsimetr?',
            'Сколько дециметров в $1$ м?',
            'How many decimetres are in $1$ m?',
          ),
          T(
            "Metrlarni detsimetrga aylantirib, qolgan detsimetrlarni qo'shing.",
            'Переведите метры в дециметры и прибавьте оставшиеся дециметры.',
            'Convert the metres to decimetres and add the extra decimetres.',
          ),
          S(`$${10 * m}+${b}$`),
        ],
        `10*${m}+${b}`,
      );
    },
    hard: (r) => {
      const mode = r.int(0, 1);
      if (mode === 0) {
        const a = r.int(2, 7);
        const b = r.int(1, 9);
        const cut = 10 * a + b;
        const ans = 100 - cut;
        return num(
          T(
            `Arqonning uzunligi $1$ m. Undan $${a}$ dm $${b}$ sm kesib olindi. Necha santimetr arqon qoldi?`,
            `Длина верёвки $1$ м. От неё отрезали $${a}$ дм $${b}$ см. Сколько сантиметров верёвки осталось?`,
            `A rope is $1$ m long. A piece of $${a}$ dm $${b}$ cm is cut off. How many centimetres of rope are left?`,
          ),
          ans,
          [
            T(
              'Hammasini santimetrga keltiramiz: $1$ m $=100$ sm.',
              'Переводим всё в сантиметры: $1$ м $=100$ см.',
              'Change everything to centimetres: $1$ m $=100$ cm.',
            ),
            T(
              `$${a}$ dm $${b}$ sm $=${10 * a}+${b}=${cut}$ sm.`,
              `$${a}$ дм $${b}$ см $=${10 * a}+${b}=${cut}$ см.`,
              `$${a}$ dm $${b}$ cm $=${10 * a}+${b}=${cut}$ cm.`,
            ),
            T(
              `$100-${cut}=${ans}$ sm qoldi.`,
              `Осталось $100-${cut}=${ans}$ см.`,
              `$100-${cut}=${ans}$ cm are left.`,
            ),
          ],
          [
            T(
              'Avval barcha uzunliklarni bir xil birlikka keltiring.',
              'Сначала переведите все длины в одинаковые единицы.',
              'First change all lengths to the same unit.',
            ),
            T(
              '$1$ m necha santimetr?',
              'Сколько сантиметров в $1$ м?',
              'How many centimetres are in $1$ m?',
            ),
            S(`$100-${cut}$`),
          ],
          `100-(10*${a}+${b})`,
        );
      }
      const a1 = r.int(1, 4);
      const b1 = r.int(1, 9);
      const a2 = r.int(1, 4);
      const b2 = r.int(10 - b1, 9);
      const s1 = 10 * a1 + b1;
      const s2 = 10 * a2 + b2;
      const ans = s1 + s2;
      return num(
        T(
          `Bir tasma $${a1}$ dm $${b1}$ sm, ikkinchisi $${a2}$ dm $${b2}$ sm. Ikkalasi birgalikda necha santimetr?`,
          `Одна лента $${a1}$ дм $${b1}$ см, другая $${a2}$ дм $${b2}$ см. Сколько сантиметров в обеих лентах вместе?`,
          `One ribbon is $${a1}$ dm $${b1}$ cm and another is $${a2}$ dm $${b2}$ cm. How many centimetres are they together?`,
        ),
        ans,
        [
          T(
            `Santimetrga keltiramiz: $${s1}$ sm va $${s2}$ sm.`,
            `Переводим в сантиметры: $${s1}$ см и $${s2}$ см.`,
            `Change to centimetres: $${s1}$ cm and $${s2}$ cm.`,
          ),
          T(
            `$${s1}+${s2}=${ans}$ sm ($=${Math.floor(ans / 10)}$ dm $${ans % 10}$ sm).`,
            `$${s1}+${s2}=${ans}$ см ($=${Math.floor(ans / 10)}$ дм $${ans % 10}$ см).`,
            `$${s1}+${s2}=${ans}$ cm ($=${Math.floor(ans / 10)}$ dm $${ans % 10}$ cm).`,
          ),
        ],
        [
          T(
            'Har bir uzunlikni santimetrda yozing.',
            'Запишите каждую длину в сантиметрах.',
            'Write each length in centimetres.',
          ),
          T(
            "Santimetrlar $10$ dan oshsa, ular yangi detsimetr hosil qiladi — shuning uchun santimetrda qo'shish qulay.",
            'Если сантиметров больше $10$, они дают новый дециметр — поэтому удобно складывать в сантиметрах.',
            'Centimetres over $10$ make a new decimetre — so it is easier to add in centimetres.',
          ),
          S(`$${s1}+${s2}$`),
        ],
        `(10*${a1}+${b1})+(10*${a2}+${b2})`,
      );
    },
  },
};

const POLY: { n: number; uz: string; ru: string; ruGen: string; en: string }[] = [
  { n: 3, uz: 'uchburchak', ru: 'треугольник', ruGen: 'треугольника', en: 'triangle' },
  {
    n: 4,
    uz: "to'rtburchak",
    ru: 'четырёхугольник',
    ruGen: 'четырёхугольника',
    en: 'quadrilateral',
  },
  { n: 5, uz: 'beshburchak', ru: 'пятиугольник', ruGen: 'пятиугольника', en: 'pentagon' },
  { n: 6, uz: 'oltiburchak', ru: 'шестиугольник', ruGen: 'шестиугольника', en: 'hexagon' },
];

const rightAngle: SkillDef = {
  id: 'g2-right-angle',
  title: T(
    "To'g'ri burchak va ko'pburchaklar",
    'Прямой угол и многоугольники',
    'Right angles and polygons',
  ),
  theory: T(
    "Burchak bitta nuqtadan chiqqan ikki nurdan hosil bo'ladi. Daftar varag'ining burchagi — to'g'ri burchak; uni chizg'ich-uchburchak bilan tekshiramiz. To'g'ri burchakdan kichigi o'tkir, kattasi o'tmas burchak. Ko'pburchakning tomonlari, uchlari va burchaklari soni teng: uchburchakda $3$ tadan, to'rtburchakda $4$ tadan, beshburchakda $5$ tadan. To'g'ri to'rtburchak va kvadratning $4$ ta burchagi ham to'g'ri. Masalan, $2$ ta kvadratda $2\\cdot4=8$ ta to'g'ri burchak bor. Tipik xato: har qanday to'rtburchakni to'g'ri to'rtburchak deb o'ylash — burchaklari to'g'ri bo'lishi shart.",
    'Угол образуют два луча, выходящих из одной точки. Угол листа тетради — прямой угол; его проверяют угольником. Угол меньше прямого — острый, больше прямого — тупой. У многоугольника число сторон, вершин и углов одинаково: у треугольника по $3$, у четырёхугольника по $4$, у пятиугольника по $5$. У прямоугольника и квадрата все $4$ угла прямые. Например, у $2$ квадратов $2\\cdot4=8$ прямых углов. Типичная ошибка: считать любой четырёхугольник прямоугольником — у прямоугольника все углы должны быть прямыми.',
    'An angle is formed by two rays coming out of one point. The corner of a notebook page is a right angle; we check it with a set square. An angle smaller than a right angle is acute, a bigger one is obtuse. A polygon has the same number of sides, vertices and angles: a triangle has $3$ of each, a quadrilateral $4$, a pentagon $5$. A rectangle and a square have all $4$ angles right. For example, $2$ squares have $2\\cdot4=8$ right angles. Typical mistake: calling every quadrilateral a rectangle — a rectangle must have all its angles right.',
  ),
  templates: {
    easy: (r) => {
      const p = r.pick(POLY);
      const what = r.pick(['side', 'vertex', 'angle'] as const);
      const W = {
        side: ['tomoni', 'сторон', 'sides'],
        vertex: ['uchi', 'вершин', 'vertices'],
        angle: ['burchagi', 'углов', 'angles'],
      }[what];
      return num(
        T(
          `${p.uz[0]!.toUpperCase()}${p.uz.slice(1)}ning nechta ${W[0]} bor?`,
          `Сколько ${W[1]} у ${p.ruGen}?`,
          `How many ${W[2]} does a ${p.en} have?`,
        ),
        p.n,
        [
          T(
            `Nomi aytib turibdi: «${p.uz}» — ${p.n} ta burchak.`,
            `Название подсказывает: «${p.ru}» — фигура с ${p.n} углами.`,
            `A ${p.en} is a polygon with ${p.n} angles.`,
          ),
          T(
            `Ko'pburchakda tomonlar, uchlar va burchaklar soni teng, demak, ${p.n} ta.`,
            `У многоугольника сторон, вершин и углов поровну, значит, ${p.n}.`,
            `A polygon has as many sides and vertices as angles, so ${p.n}.`,
          ),
        ],
        [
          T(
            'Shaklni chizib, uchlarini sanang.',
            'Нарисуйте фигуру и посчитайте вершины.',
            'Draw the shape and count its corners.',
          ),
          T(
            "Shakl nomidagi songa e'tibor bering.",
            'Обратите внимание на число в названии фигуры.',
            'Look at the number hidden in the name.',
          ),
          T(`«${p.uz}» — ${p.n}.`, `«${p.ru}» — ${p.n}.`, `${p.en} — ${p.n}.`),
        ],
        `${p.n}`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const k = r.int(2, 9);
        const sq = r.int(0, 1) === 1;
        return num(
          T(
            `Stolda ${k} ta ${sq ? 'kvadrat' : "to'g'ri to'rtburchak"} bor. Ularda jami nechta to'g'ri burchak bor?`,
            `На столе ${k} ${sq ? ruW(k, ['квадрат', 'квадрата', 'квадратов']) : ruW(k, ['прямоугольник', 'прямоугольника', 'прямоугольников'])}. Сколько у них всего прямых углов?`,
            `There are ${k} ${sq ? 'squares' : 'rectangles'} on the table. How many right angles do they have in total?`,
          ),
          4 * k,
          [
            T(
              `Har bir ${sq ? 'kvadrat' : "to'g'ri to'rtburchak"}da $4$ ta to'g'ri burchak.`,
              `У каждого ${sq ? 'квадрата' : 'прямоугольника'} $4$ прямых угла.`,
              `Each ${sq ? 'square' : 'rectangle'} has $4$ right angles.`,
            ),
            S(`$${k}\\cdot 4=${4 * k}$`),
          ],
          [
            T(
              `Bitta ${sq ? 'kvadrat' : "to'g'ri to'rtburchak"}da nechta to'g'ri burchak bor?`,
              `Сколько прямых углов у одного ${sq ? 'квадрата' : 'прямоугольника'}?`,
              `How many right angles does one ${sq ? 'square' : 'rectangle'} have?`,
            ),
            T(`${k} marta $4$ ni oling.`, `Возьмите $4$ ${k} раз.`, `Take $4$, ${k} times.`),
            S(`$${k}\\cdot 4$`),
          ],
          `${k}*4`,
        );
      }
      const a = r.int(1, 5);
      const b = r.int(1, 5);
      const ans = 3 * a + 4 * b;
      return num(
        T(
          `Rasmda ${a} ta uchburchak va ${b} ta to'rtburchak bor. Ularning hammasida jami nechta burchak bor?`,
          `На рисунке ${a} ${ruW(a, ['треугольник', 'треугольника', 'треугольников'])} и ${b} ${ruW(b, ['четырёхугольник', 'четырёхугольника', 'четырёхугольников'])}. Сколько у них всего углов?`,
          `A picture has ${a} ${a === 1 ? 'triangle' : 'triangles'} and ${b} ${b === 1 ? 'quadrilateral' : 'quadrilaterals'}. How many angles do they have altogether?`,
        ),
        ans,
        [
          T(
            `Uchburchaklarda: $${a}\\cdot3=${3 * a}$ ta burchak.`,
            `У треугольников: $${a}\\cdot3=${3 * a}$ углов.`,
            `Triangles: $${a}\\cdot3=${3 * a}$ angles.`,
          ),
          T(
            `To'rtburchaklarda: $${b}\\cdot4=${4 * b}$ ta burchak.`,
            `У четырёхугольников: $${b}\\cdot4=${4 * b}$ углов.`,
            `Quadrilaterals: $${b}\\cdot4=${4 * b}$ angles.`,
          ),
          S(`$${3 * a}+${4 * b}=${ans}$`),
        ],
        [
          T(
            "Uchburchakda nechta, to'rtburchakda nechta burchak bor?",
            'Сколько углов у треугольника и у четырёхугольника?',
            'How many angles do a triangle and a quadrilateral have?',
          ),
          T(
            "Har bir tur shakllar burchaklarini alohida hisoblab, qo'shing.",
            'Посчитайте углы каждого вида фигур отдельно и сложите.',
            'Count the angles of each kind of shape separately, then add.',
          ),
          S(`$${a}\\cdot3+${b}\\cdot4$`),
        ],
        `${a}*3+${b}*4`,
      );
    },
    hard: (r) => {
      const k = r.int(1, 4);
      const sq = r.int(0, 1) === 1;
      const askRight = r.int(0, 1) === 1;
      const ans = askRight ? 4 - k : 4 + k;
      const sheetUz = sq ? 'kvadrat' : "to'g'ri to'rtburchak";
      const sheetRu = sq ? 'квадратного' : 'прямоугольного';
      const sheetEn = sq ? 'square' : 'rectangular';
      return num(
        T(
          `${sheetUz[0]!.toUpperCase()}${sheetUz.slice(1)} shaklidagi qog'ozning ${k} ta burchagi to'g'ri chiziq bo'ylab qirqib tashlandi. Hosil bo'lgan shaklda ${askRight ? "nechta to'g'ri burchak qoldi" : 'nechta burchak bor'}?`,
          `У ${sheetRu} листа бумаги по прямой линии отрезали ${k} ${ruW(k, ['уголок', 'уголка', 'уголков'])}. ${askRight ? 'Сколько прямых углов осталось у получившейся фигуры' : 'Сколько углов у получившейся фигуры'}?`,
          `${k} ${k === 1 ? 'corner was' : 'corners were'} cut off a ${sheetEn} sheet of paper along straight lines. ${askRight ? 'How many right angles are left in the new shape' : 'How many angles does the new shape have'}?`,
        ),
        ans,
        [
          T(
            `Varaqda avval $4$ ta burchak bor edi, hammasi to'g'ri.`,
            'Сначала у листа было $4$ угла, все прямые.',
            'At first the sheet had $4$ angles, all of them right.',
          ),
          T(
            "Bitta burchakni qirqsak, u yo'qoladi, lekin uning o'rnida $2$ ta yangi (to'g'ri bo'lmagan) burchak paydo bo'ladi — burchaklar soni $1$ taga ko'payadi.",
            'Если отрезать один угол, он исчезает, но вместо него появляются $2$ новых (не прямых) угла — углов становится на $1$ больше.',
            'Cutting off one corner removes it but creates $2$ new (not right) angles in its place — one more angle in total.',
          ),
          askRight
            ? T(
                `Qolgan to'g'ri burchaklar: $4-${k}=${ans}$.`,
                `Осталось прямых углов: $4-${k}=${ans}$.`,
                `Right angles left: $4-${k}=${ans}$.`,
              )
            : T(
                `Burchaklar soni: $4+${k}=${ans}$.`,
                `Число углов: $4+${k}=${ans}$.`,
                `Number of angles: $4+${k}=${ans}$.`,
              ),
        ],
        [
          T(
            "Qog'ozni chizib, burchakni qirqib ko'ring.",
            'Нарисуйте лист и «отрежьте» уголок.',
            'Draw the sheet and "cut" a corner.',
          ),
          T(
            "Qirqilgan joyda nechta yangi burchak paydo bo'ladi? Ular to'g'rimi?",
            'Сколько новых углов появляется на месте разреза? Они прямые?',
            'How many new angles appear at the cut? Are they right angles?',
          ),
          S(askRight ? `$4-${k}$` : `$4-${k}+2\\cdot${k}$`),
        ],
        askRight ? `4-${k}` : `4-${k}+2*${k}`,
      );
    },
  },
};

const wordProblems2: SkillDef = {
  id: 'g2-word-problems',
  title: T('Ikki amalli masalalar', 'Задачи в два действия', 'Two-step word problems'),
  theory: T(
    "Ikki amalli masalani bitta amal bilan yechib bo'lmaydi: avval savolga kerakli oraliq sonni topamiz, keyin javobni. Masala: «Birinchi qutida $25$ ta qalam, ikkinchisida undan $8$ ta ko'p. Ikkala qutida nechta qalam?» $1)$ $25+8=33$ — ikkinchi qutida; $2)$ $25+33=58$ — ikkalasida. Yechimni ifoda bilan ham yozish mumkin: $25+(25+8)=58$. Qisqa yozuv yoki chizma tuzib olish yordam beradi. Tipik xato: masalani bir amal bilan yechib, oraliq javobni ($33$) yakuniy javob deb yozish — savolni qayta o'qing.",
    'Задачу в два действия нельзя решить одним действием: сначала находим промежуточное число, нужное для ответа, затем сам ответ. Задача: «В первой коробке $25$ карандашей, во второй на $8$ больше. Сколько карандашей в двух коробках?» $1)$ $25+8=33$ — во второй; $2)$ $25+33=58$ — в обеих. Решение можно записать выражением: $25+(25+8)=58$. Помогает краткая запись или схема. Типичная ошибка: решить задачу одним действием и записать промежуточный ответ ($33$) как окончательный — перечитайте вопрос.',
    'A two-step problem cannot be solved with one operation: first find an in-between number that the question needs, then the answer. Problem: "The first box has $25$ pencils, the second has $8$ more. How many pencils are in both boxes?" $1)$ $25+8=33$ in the second box; $2)$ $25+33=58$ in both. The solution can be written as one expression: $25+(25+8)=58$. A short note or diagram helps. Typical mistake: stopping after one step and giving the in-between number ($33$) as the answer — re-read the question.',
  ),
  templates: {
    easy: (r) => {
      const k = r.pick(KIDS);
      const o = r.pick(OBJ);
      const a = r.int(20, 50);
      const b = r.int(10, 40);
      const c = r.int(5, a + b - 10);
      const ans = a + b - c;
      return num(
        T(
          `${k.uz}da ${a} ta ${o.uz} bor edi. U yana ${b} ta ${o.uz} oldi, keyin ${c} tasini sinfdoshlariga berdi. ${k.uz}da nechta ${o.uz} qoldi?`,
          `У ${k.gen} было ${ruN(a, o.ru)}. ${k.ru} ${v(k, 'получил')} ещё ${b}, а потом ${v(k, 'отдал')} ${c} одноклассникам. Сколько ${o.ru[2]} осталось у ${k.gen}?`,
          `${k.uz} had ${enN(a, o.en)}. ${He(k)} got ${b} more, then gave ${c} to classmates. How many ${o.en[1]} are left?`,
        ),
        ans,
        [
          T(
            `1) Olgandan keyin: $${a}+${b}=${a + b}$ ta.`,
            `1) После получения: $${a}+${b}=${a + b}$.`,
            `1) After getting more: $${a}+${b}=${a + b}$.`,
          ),
          T(
            `2) Berganidan keyin: $${a + b}-${c}=${ans}$ ta.`,
            `2) После того как ${v(k, 'отдал')}: $${a + b}-${c}=${ans}$.`,
            `2) After giving: $${a + b}-${c}=${ans}$.`,
          ),
        ],
        [
          T(
            'Masalada ikkita voqea bor: nima oldi va nima berdi?',
            'В задаче два события: что получил и что отдал?',
            'There are two events: what was received and what was given?',
          ),
          T(
            "Avval qo'shing, keyin ayiring.",
            'Сначала сложите, потом вычтите.',
            'Add first, then subtract.',
          ),
          S(`$${a + b}-${c}$`),
        ],
        `${a}+${b}-${c}`,
      );
    },
    medium: (r) => {
      const o = r.pick(OBJ);
      const a = r.int(15, 45);
      const d = r.int(3, 15);
      const more = r.int(0, 1) === 1;
      const second = more ? a + d : a - d;
      const ans = a + second;
      return num(
        T(
          `Birinchi qutida ${a} ta ${o.uz}, ikkinchisida undan ${d} ta ${more ? "ko'p" : 'kam'}. Ikkala qutida jami nechta ${o.uz} bor?`,
          `В первой коробке ${ruN(a, o.ru)}, во второй на ${d} ${more ? 'больше' : 'меньше'}. Сколько ${o.ru[2]} в двух коробках вместе?`,
          `The first box has ${enN(a, o.en)}; the second has ${d} ${more ? 'more' : 'fewer'}. How many ${o.en[1]} are in both boxes together?`,
        ),
        ans,
        [
          T(
            `1) Ikkinchi qutida: $${a}${more ? '+' : '-'}${d}=${second}$ ta.`,
            `1) Во второй коробке: $${a}${more ? '+' : '-'}${d}=${second}$.`,
            `1) Second box: $${a}${more ? '+' : '-'}${d}=${second}$.`,
          ),
          T(
            `2) Ikkalasida: $${a}+${second}=${ans}$ ta.`,
            `2) В обеих: $${a}+${second}=${ans}$.`,
            `2) Both boxes: $${a}+${second}=${ans}$.`,
          ),
        ],
        [
          T(
            'Ikkinchi qutida nechta ekanini darhol bilamizmi?',
            'Известно ли сразу, сколько во второй коробке?',
            'Do we know straight away how many are in the second box?',
          ),
          T(
            `Avval ikkinchi qutini toping: ${more ? "«ko'p» — qo'shamiz" : '«kam» — ayiramiz'}.`,
            `Сначала найдите вторую коробку: ${more ? '«больше» — прибавляем' : '«меньше» — вычитаем'}.`,
            `First find the second box: ${more ? '"more" means add' : '"fewer" means subtract'}.`,
          ),
          S(`$${a}+${second}$`),
        ],
        `${a}+(${a}${more ? '+' : '-'}${d})`,
      );
    },
    hard: (r) => {
      const k = r.pick(KIDS);
      const o = r.pick(OBJ);
      const bags = r.int(2, 5);
      const each = r.int(3, 9);
      const tot = bags * each;
      const mode = r.int(0, 1);
      if (mode === 0) {
        const c = r.int(2, tot - 2);
        const ans = tot - c;
        return num(
          T(
            `${k.uz}da ${bags} ta xalta bor, har birida ${each} tadan ${o.uz}. U ${c} ta ${o.uz}ni do'stiga berdi. ${k.uz}da nechta ${o.uz} qoldi?`,
            `У ${k.gen} ${bags} ${ruW(bags, ['мешочек', 'мешочка', 'мешочков'])}, в каждом по ${ruN(each, o.ru)}. ${k.ru} ${v(k, 'отдал')} другу ${c}. Сколько ${o.ru[2]} осталось у ${k.gen}?`,
            `${k.uz} has ${bags} bags with ${enN(each, o.en)} in each. ${He(k)} gave ${c} to a friend. How many ${o.en[1]} are left?`,
          ),
          ans,
          [
            T(
              `1) Hammasi: $${bags}\\cdot ${each}=${tot}$ ta.`,
              `1) Всего: $${bags}\\cdot ${each}=${tot}$.`,
              `1) In total: $${bags}\\cdot ${each}=${tot}$.`,
            ),
            T(
              `2) Qoldi: $${tot}-${c}=${ans}$ ta.`,
              `2) Осталось: $${tot}-${c}=${ans}$.`,
              `2) Left: $${tot}-${c}=${ans}$.`,
            ),
          ],
          [
            T(
              'Teng guruhlar soni va har biridagi narsalar soni berilgan — qaysi amal?',
              'Даны число одинаковых групп и сколько в каждой — какое действие?',
              'You know the number of equal groups and how many are in each — which operation?',
            ),
            T(
              "Avval ko'paytirib jamini toping, keyin berilganini ayiring.",
              'Сначала умножением найдите всё количество, потом вычтите отданное.',
              'First multiply to find the total, then subtract what was given.',
            ),
            S(`$${bags}\\cdot ${each}-${c}$`),
          ],
          `${bags}*${each}-${c}`,
        );
      }
      const price = r.int(2, 9);
      const n = r.int(2, 5);
      const paid = r.pick([50, 100]);
      const cost = n * price;
      const ans = paid - cost;
      return num(
        T(
          `Bitta ${o.uz} ${price} so'm turadi. ${k.uz} ${n} ta ${o.uz} sotib olib, ${paid} so'm berdi. Qancha qaytim oladi (so'mda)?`,
          `${o.ru[0][0]!.toUpperCase()}${o.ru[0].slice(1)} стоит ${sumRu(price)}. ${k.ru} ${v(k, 'купил')} ${ruN(n, o.ru)} и ${v(k, 'дал')} ${sumRu(paid)}. Сколько сумов сдачи ${he(k) === 'she' ? 'она получит' : 'он получит'}?`,
          `One ${o.en[0]} costs ${price} sum. ${k.uz} buys ${n} ${o.en[1]} and pays ${paid} sum. How much change, in sum, does ${he(k)} get?`,
        ),
        ans,
        [
          T(
            `1) Xarid narxi: $${n}\\cdot ${price}=${cost}$ so'm.`,
            `1) Стоимость покупки: $${n}\\cdot ${price}=${cost}$ сумов.`,
            `1) Cost of the purchase: $${n}\\cdot ${price}=${cost}$ sum.`,
          ),
          T(
            `2) Qaytim: $${paid}-${cost}=${ans}$ so'm.`,
            `2) Сдача: $${paid}-${cost}=${ans}$ сумов.`,
            `2) Change: $${paid}-${cost}=${ans}$ sum.`,
          ),
        ],
        [
          T(
            "Avval hamma xarid necha so'm turishini toping.",
            'Сначала узнайте, сколько стоит вся покупка.',
            'First find how much the whole purchase costs.',
          ),
          T(
            'Narx $\\times$ soni = qiymat; keyin qaytimni toping.',
            'Цена $\\times$ количество = стоимость; затем найдите сдачу.',
            'Price $\\times$ quantity = cost; then find the change.',
          ),
          S(`$${paid}-${cost}$`),
        ],
        `${paid}-${n}*${price}`,
      );
    },
  },
};

const unknownNumber: SkillDef = {
  id: 'g2-unknown-number',
  title: T("Noma'lum sonni topish", 'Нахождение неизвестного числа', 'Finding the unknown number'),
  theory: T(
    "Noma'lum sonni $\\square$ yoki $x$ harfi bilan belgilaymiz. Qoidalar: noma'lum qo'shiluvchi = yig'indi $-$ ma'lum qo'shiluvchi: $\\square+25=60 \\Rightarrow \\square=60-25=35$. Noma'lum kamayuvchi = ayirma $+$ ayriluvchi: $\\square-18=40 \\Rightarrow \\square=40+18=58$. Noma'lum ayriluvchi = kamayuvchi $-$ ayirma: $70-\\square=45 \\Rightarrow \\square=70-45=25$. Har doim tekshiring: topilgan sonni o'rniga qo'yib, tenglik to'g'ri chiqishini ko'ring ($35+25=60$ ✓). Tipik xato: $\\square-18=40$ da $40-18$ ni hisoblash — kamayuvchi ayirmadan katta, shuning uchun qo'shish kerak.",
    'Неизвестное число обозначаем $\\square$ или буквой $x$. Правила: неизвестное слагаемое = сумма $-$ известное слагаемое: $\\square+25=60 \\Rightarrow \\square=60-25=35$. Неизвестное уменьшаемое = разность $+$ вычитаемое: $\\square-18=40 \\Rightarrow \\square=40+18=58$. Неизвестное вычитаемое = уменьшаемое $-$ разность: $70-\\square=45 \\Rightarrow \\square=70-45=25$. Всегда делайте проверку: подставьте найденное число и убедитесь, что равенство верно ($35+25=60$ ✓). Типичная ошибка: в $\\square-18=40$ вычислять $40-18$ — уменьшаемое больше разности, поэтому нужно сложить.',
    'We mark the unknown number with $\\square$ or the letter $x$. Rules: unknown addend = sum $-$ known addend: $\\square+25=60 \\Rightarrow \\square=60-25=35$. Unknown minuend = difference $+$ subtrahend: $\\square-18=40 \\Rightarrow \\square=40+18=58$. Unknown subtrahend = minuend $-$ difference: $70-\\square=45 \\Rightarrow \\square=70-45=25$. Always check by putting the number back in and seeing that the equality holds ($35+25=60$ ✓). Typical mistake: in $\\square-18=40$ working out $40-18$ — the number we start from is bigger than the result, so we must add.',
  ),
  templates: {
    easy: (r) => {
      const x = r.int(5, 60);
      const a = r.int(5, 99 - x);
      const s = x + a;
      const left = r.int(0, 1) === 1;
      const eq = left ? `\\square+${a}=${s}` : `${a}+\\square=${s}`;
      return num(
        T(
          `Noma'lum sonni toping: $${eq}$`,
          `Найдите неизвестное число: $${eq}$`,
          `Find the unknown number: $${eq}$`,
        ),
        x,
        [
          T(
            "Noma'lum qo'shiluvchi = yig'indi $-$ ma'lum qo'shiluvchi.",
            'Неизвестное слагаемое = сумма $-$ известное слагаемое.',
            'Unknown addend = sum $-$ known addend.',
          ),
          S(`$\\square=${s}-${a}=${x}$`),
          T(
            `Tekshirish: $${x}+${a}=${s}$ ✓`,
            `Проверка: $${x}+${a}=${s}$ ✓`,
            `Check: $${x}+${a}=${s}$ ✓`,
          ),
        ],
        [
          T(
            "Bu yerda yig'indi qaysi son?",
            'Какое число здесь сумма?',
            'Which number is the sum here?',
          ),
          T(
            "Yig'indidan ma'lum qo'shiluvchini ayiring.",
            'Из суммы вычтите известное слагаемое.',
            'Subtract the known addend from the sum.',
          ),
          S(`$${s}-${a}$`),
        ],
        `${s}-${a}`,
      );
    },
    medium: (r) => {
      const minuend = r.int(0, 1) === 1;
      if (minuend) {
        const a = r.int(5, 40);
        const d = r.int(5, 99 - a);
        const x = d + a;
        return num(
          T(
            `Noma'lum sonni toping: $\\square-${a}=${d}$`,
            `Найдите неизвестное число: $\\square-${a}=${d}$`,
            `Find the unknown number: $\\square-${a}=${d}$`,
          ),
          x,
          [
            T(
              "Noma'lum kamayuvchi = ayirma $+$ ayriluvchi.",
              'Неизвестное уменьшаемое = разность $+$ вычитаемое.',
              'Unknown minuend = difference $+$ subtrahend.',
            ),
            S(`$\\square=${d}+${a}=${x}$`),
            T(
              `Tekshirish: $${x}-${a}=${d}$ ✓`,
              `Проверка: $${x}-${a}=${d}$ ✓`,
              `Check: $${x}-${a}=${d}$ ✓`,
            ),
          ],
          [
            T(
              "Qaysi son kattaroq bo'lishi kerak: $\\square$ mi yoki $" + d + '$ mi?',
              'Какое число должно быть больше: $\\square$ или $' + d + '$?',
              'Which must be bigger: $\\square$ or $' + d + '$?',
            ),
            T(
              "Ayirma va ayriluvchini qo'shing.",
              'Сложите разность и вычитаемое.',
              'Add the difference and the subtrahend.',
            ),
            S(`$${d}+${a}$`),
          ],
          `${d}+${a}`,
        );
      }
      const m = r.int(30, 99);
      const x = r.int(5, m - 5);
      const d = m - x;
      return num(
        T(
          `Noma'lum sonni toping: $${m}-\\square=${d}$`,
          `Найдите неизвестное число: $${m}-\\square=${d}$`,
          `Find the unknown number: $${m}-\\square=${d}$`,
        ),
        x,
        [
          T(
            "Noma'lum ayriluvchi = kamayuvchi $-$ ayirma.",
            'Неизвестное вычитаемое = уменьшаемое $-$ разность.',
            'Unknown subtrahend = minuend $-$ difference.',
          ),
          S(`$\\square=${m}-${d}=${x}$`),
          T(
            `Tekshirish: $${m}-${x}=${d}$ ✓`,
            `Проверка: $${m}-${x}=${d}$ ✓`,
            `Check: $${m}-${x}=${d}$ ✓`,
          ),
        ],
        [
          T(
            `$${m}$ dan qancha ayirsak, $${d}$ qoladi?`,
            `Сколько нужно вычесть из $${m}$, чтобы осталось $${d}$?`,
            `How much must be taken from $${m}$ to leave $${d}$?`,
          ),
          T(
            'Kamayuvchidan ayirmani ayiring.',
            'Из уменьшаемого вычтите разность.',
            'Subtract the difference from the minuend.',
          ),
          S(`$${m}-${d}$`),
        ],
        `${m}-${d}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const b = r.int(20, 50);
        const c = r.int(10, 40);
        const a = r.int(5, Math.min(b + c - 5, 45));
        const x = b + c - a;
        return num(
          T(
            `Noma'lum sonni toping: $\\square+${a}=${b}+${c}$`,
            `Найдите неизвестное число: $\\square+${a}=${b}+${c}$`,
            `Find the unknown number: $\\square+${a}=${b}+${c}$`,
          ),
          x,
          [
            T(
              `Avval o'ng tomonni hisoblaymiz: $${b}+${c}=${b + c}$.`,
              `Сначала вычислим правую часть: $${b}+${c}=${b + c}$.`,
              `First work out the right side: $${b}+${c}=${b + c}$.`,
            ),
            T(
              `$\\square+${a}=${b + c}$, demak, $\\square=${b + c}-${a}=${x}$.`,
              `$\\square+${a}=${b + c}$, значит, $\\square=${b + c}-${a}=${x}$.`,
              `$\\square+${a}=${b + c}$, so $\\square=${b + c}-${a}=${x}$.`,
            ),
            T(
              `Tekshirish: $${x}+${a}=${b + c}$ ✓`,
              `Проверка: $${x}+${a}=${b + c}$ ✓`,
              `Check: $${x}+${a}=${b + c}$ ✓`,
            ),
          ],
          [
            T(
              "O'ng tomondagi yig'indini hisoblang.",
              'Найдите сумму в правой части.',
              'Work out the sum on the right side.',
            ),
            T(
              "Endi noma'lum qo'shiluvchini toping.",
              'Теперь найдите неизвестное слагаемое.',
              'Now find the unknown addend.',
            ),
            S(`$${b + c}-${a}$`),
          ],
          `${b}+${c}-${a}`,
        );
      }
      const k = r.pick(KIDS);
      const x = r.int(10, 50);
      const a = r.int(5, 40);
      const b = r.int(5, x + a - 5);
      const res = x + a - b;
      return num(
        T(
          `${k.uz} bir son o'yladi. Unga ${a} ni qo'shib, natijadan ${b} ni ayirgan edi, ${res} chiqdi. ${k.uz} qaysi sonni o'ylagan?`,
          `${k.ru} ${v(k, 'задумал')} число. ${k.f ? 'Она' : 'Он'} ${v(k, 'прибавил')} к нему ${a}, из результата ${v(k, 'вычел').replace('вычела', 'вычла')} ${b} и ${v(k, 'получил')} ${res}. Какое число ${v(k, 'задумал')} ${k.ru}?`,
          `${k.uz} thought of a number, added ${a}, then subtracted ${b} and got ${res}. What number did ${he(k)} think of?`,
        ),
        x,
        [
          T(
            `Oxiridan boshlab teskari amallarni bajaramiz: ayirishga teskari — qo'shish: $${res}+${b}=${res + b}$.`,
            `Идём с конца и выполняем обратные действия: обратное к вычитанию — сложение: $${res}+${b}=${res + b}$.`,
            `Work backwards with opposite operations: undo the subtraction by adding: $${res}+${b}=${res + b}$.`,
          ),
          T(
            `Qo'shishga teskari — ayirish: $${res + b}-${a}=${x}$.`,
            `Обратное к сложению — вычитание: $${res + b}-${a}=${x}$.`,
            `Undo the addition by subtracting: $${res + b}-${a}=${x}$.`,
          ),
          T(
            `Tekshirish: $${x}+${a}-${b}=${res}$ ✓`,
            `Проверка: $${x}+${a}-${b}=${res}$ ✓`,
            `Check: $${x}+${a}-${b}=${res}$ ✓`,
          ),
        ],
        [
          T(
            'Tenglama tuzing: $\\square+' + a + '-' + b + '=' + res + '$.',
            'Составьте равенство: $\\square+' + a + '-' + b + '=' + res + '$.',
            'Write it as $\\square+' + a + '-' + b + '=' + res + '$.',
          ),
          T(
            'Oxirgi amaldan boshlab orqaga qayting.',
            'Идите назад, начиная с последнего действия.',
            'Go backwards, starting from the last step.',
          ),
          S(`$${res}+${b}-${a}$`),
        ],
        `${res}+${b}-${a}`,
      );
    },
  },
};

export const ext1_2Skills: SkillDef[] = [
  money,
  wordProblems1,
  patterns,
  orderBrackets,
  lengthUnits,
  rightAngle,
  wordProblems2,
  unknownNumber,
];
