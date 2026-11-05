import type { SkillDef } from '../gen/types';
import type { Rng } from '../gen/rng';
import type { Localized } from '../schema';
import { mc, num, opt, T } from './kit';
import type { Hints3 } from './kit';
import { pN } from '../gen/text';

/* ---------- helpers ---------- */

/** Same text in all three languages (pure math lines). */
const S = (x: string) => T(x, x, x);
type Forms3 = [string, string, string];
/** Russian noun agreement with a number: 1 яблоко, 2 яблока, 5 яблок. */
const ruW = (n: number, f: Forms3) => {
  const a = n % 10;
  const b = n % 100;
  if (a === 1 && b !== 11) return f[0];
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return f[1];
  return f[2];
};
const ruN = (n: number, f: Forms3) => `$${n}$ ${ruW(n, f)}`;
type Kid = { uz: string; ru: string; f: boolean };
const KIDS: Kid[] = [
  { uz: 'Ali', ru: 'Али', f: false },
  { uz: 'Malika', ru: 'Малика', f: true },
  { uz: 'Dilshod', ru: 'Дильшод', f: false },
  { uz: 'Madina', ru: 'Мадина', f: true },
  { uz: 'Jasur', ru: 'Жасур', f: false },
  { uz: 'Nodira', ru: 'Нодира', f: true },
  { uz: 'Bobur', ru: 'Бобур', f: false },
  { uz: 'Zarina', ru: 'Зарина', f: true },
];
/** Russian past-tense verb agreed with the kid's gender: купил → купила. */
const v = (k: Kid, verb: string) => (k.f ? `${verb}а` : verb);
const heRu = (k: Kid) => (k.f ? 'она' : 'он');
const heEn = (k: Kid) => (k.f ? 'she' : 'he');
const fr = (a: number | string, b: number | string) => `\\frac{${a}}{${b}}`;
const pad2 = (m: number) => (m < 10 ? `0${m}` : `${m}`);
const clock = (h: number, m: number) => `${h}{:}${pad2(m)}`;
/** A one-row table: headers (text) over values. */
const tbl = (heads: string[], vals: (number | string)[]) =>
  `$\\begin{array}{|${'c|'.repeat(heads.length)}}\\hline ${heads
    .map((h) => `\\text{${h}}`)
    .join(' & ')} \\\\ \\hline ${vals.join(' & ')} \\\\ \\hline \\end{array}$`;
const sum = (xs: number[]) => xs.reduce((p, q) => p + q, 0);

/** Multiple choice whose options are labelled categories; the verify expression returns the code (1-based). */
const codeMc = (
  stem: Localized,
  labels: string[],
  code: number,
  stepList: Localized[],
  hints: Hints3,
  verify: string,
) =>
  mc(
    stem,
    labels[code - 1]!,
    labels.filter((_, i) => i !== code - 1),
    stepList,
    hints,
    verify,
    String(code),
  );

/* =============================== GRADE 3 =============================== */

const mentalCalc: SkillDef = {
  id: 'g3-mental-calc',
  title: T(
    "Og'zaki hisoblash usullari",
    'Приёмы устных вычислений',
    'Mental calculation strategies',
  ),
  theory: T(
    "Og'zaki hisoblashda sonlarni qulay qismlarga ajratamiz yoki yaxlitlaymiz. 1) Yaxlitlash: $9$, $19$, $29$ kabi sonlarni $10$, $20$, $30$ ga yaxlitlab, keyin farqni tuzatamiz: $47+29=47+30-1=76$, $83-38=83-40+2=45$. 2) Xona qo'shiluvchilariga ajratish: $34\\cdot 3=30\\cdot 3+4\\cdot 3=90+12=102$. 3) Guruhlash: qo'shishda va ko'paytirishda sonlarning o'rnini almashtirsa bo'ladi, shuning uchun «yaxlit» juftlarni topamiz: $4\\cdot 17\\cdot 25=(4\\cdot 25)\\cdot 17=1700$, $36+58+64=(36+64)+58=158$. Tipik xato: yaxlitlagandan keyin tuzatishni noto'g'ri tomonga qilish — $83-38$ da $40$ ni ayirsak, ortiqcha ayirilgan $2$ ni qo'shish kerak, ayirish emas.",
    'При устных вычислениях числа удобно раскладывать на части или округлять. 1) Округление: числа вида $9$, $19$, $29$ округляем до $10$, $20$, $30$ и затем поправляем: $47+29=47+30-1=76$, $83-38=83-40+2=45$. 2) Разложение на разрядные слагаемые: $34\\cdot 3=30\\cdot 3+4\\cdot 3=90+12=102$. 3) Группировка: при сложении и умножении можно менять числа местами, поэтому ищем «круглые» пары: $4\\cdot 17\\cdot 25=(4\\cdot 25)\\cdot 17=1700$, $36+58+64=(36+64)+58=158$. Типичная ошибка: после округления делать поправку не в ту сторону — в $83-38$ мы вычли $40$, значит лишние $2$ нужно прибавить, а не вычесть.',
    'In mental calculation we split numbers into handy parts or round them. 1) Rounding: numbers like $9$, $19$, $29$ are rounded to $10$, $20$, $30$, then we correct: $47+29=47+30-1=76$, $83-38=83-40+2=45$. 2) Splitting into place values: $34\\cdot 3=30\\cdot 3+4\\cdot 3=90+12=102$. 3) Grouping: in addition and multiplication the order can be changed, so look for "round" pairs: $4\\cdot 17\\cdot 25=(4\\cdot 25)\\cdot 17=1700$, $36+58+64=(36+64)+58=158$. Typical mistake: correcting in the wrong direction after rounding — in $83-38$ we subtracted $40$, so the extra $2$ must be added back, not subtracted.',
  ),
  templates: {
    easy: (r) => {
      const t = r.int(1, 4);
      const d = r.int(1, 2);
      const b = 10 * t - d;
      const add = r.int(0, 1) === 0;
      const a = add ? r.int(21, 79) : r.int(b + 11, 99);
      const op = add ? '+' : '-';
      const res = add ? a + b : a - b;
      const mid = add ? a + 10 * t : a - 10 * t;
      return num(
        T(
          `Og'zaki hisoblang: $${a}${op}${b}$`,
          `Вычислите устно: $${a}${op}${b}$`,
          `Compute mentally: $${a}${op}${b}$`,
        ),
        res,
        [
          T(
            `$${b}$ ni yaxlitlaymiz: $${b}=${10 * t}-${d}$.`,
            `Округляем $${b}$: $${b}=${10 * t}-${d}$.`,
            `Round $${b}$: $${b}=${10 * t}-${d}$.`,
          ),
          add
            ? T(
                `$${a}+${10 * t}=${mid}$, ortiqcha qo'shilgan $${d}$ ni ayiramiz: $${mid}-${d}=${res}$.`,
                `$${a}+${10 * t}=${mid}$, лишние $${d}$ вычитаем: $${mid}-${d}=${res}$.`,
                `$${a}+${10 * t}=${mid}$; we added $${d}$ too many, so subtract: $${mid}-${d}=${res}$.`,
              )
            : T(
                `$${a}-${10 * t}=${mid}$, ortiqcha ayirilgan $${d}$ ni qaytarib qo'shamiz: $${mid}+${d}=${res}$.`,
                `$${a}-${10 * t}=${mid}$, лишние вычтенные $${d}$ прибавляем: $${mid}+${d}=${res}$.`,
                `$${a}-${10 * t}=${mid}$; we took away $${d}$ too many, so add back: $${mid}+${d}=${res}$.`,
              ),
        ],
        [
          T(
            `$${b}$ qaysi yaxlit songa yaqin?`,
            `К какому круглому числу близко $${b}$?`,
            `Which round number is close to $${b}$?`,
          ),
          T(
            `$${10 * t}$ bilan hisoblang, keyin $${d}$ ga tuzating.`,
            `Посчитайте с $${10 * t}$, потом поправьте на $${d}$.`,
            `Work with $${10 * t}$, then correct by $${d}$.`,
          ),
          S(`$${a}${op}${10 * t}=${mid}$`),
        ],
        `${a}${op}${b}`,
      );
    },
    medium: (r) => {
      const t = r.int(1, 9);
      const u = r.int(1, 9);
      const k = r.int(3, 9);
      const n = 10 * t + u;
      const p1 = 10 * t * k;
      const p2 = u * k;
      return num(
        T(
          `Xona qo'shiluvchilariga ajratib hisoblang: $${n}\\cdot ${k}$`,
          `Вычислите, разложив на разрядные слагаемые: $${n}\\cdot ${k}$`,
          `Compute by splitting into tens and ones: $${n}\\cdot ${k}$`,
        ),
        n * k,
        [S(`$${n}\\cdot ${k}=${10 * t}\\cdot ${k}+${u}\\cdot ${k}$`), S(`$=${p1}+${p2}=${n * k}$`)],
        [
          T(
            `$${n}$ ni o'nliklar va birliklarga ajrating.`,
            `Разложите $${n}$ на десятки и единицы.`,
            `Split $${n}$ into tens and ones.`,
          ),
          T(
            `$${10 * t}$ va $${u}$ ni alohida $${k}$ ga ko'paytiring.`,
            `Умножьте $${10 * t}$ и $${u}$ на $${k}$ по отдельности.`,
            `Multiply $${10 * t}$ and $${u}$ by $${k}$ separately.`,
          ),
          T(
            `$${p1}$ va $${p2}$ ni qo'shing.`,
            `Сложите $${p1}$ и $${p2}$.`,
            `Add $${p1}$ and $${p2}$.`,
          ),
        ],
        `${n}*${k}`,
      );
    },
    hard: (r) => {
      const mode = r.pick(['four', 'two', 'group'] as const);
      if (mode === 'group') {
        const a = r.int(11, 89);
        const c = 100 - a;
        const m = r.int(3, 9);
        let b = r.int(11, 10 * m - 11);
        if (b % 10 === 0) b += 1;
        const d = 10 * m - b;
        const res = 100 + 10 * m;
        return num(
          T(
            `Qulay usulda hisoblang: $${a}+${b}+${c}+${d}$`,
            `Вычислите удобным способом: $${a}+${b}+${c}+${d}$`,
            `Compute in a convenient way: $${a}+${b}+${c}+${d}$`,
          ),
          res,
          [
            T(
              `Qo'shiluvchilarni guruhlaymiz: $(${a}+${c})+(${b}+${d})$.`,
              `Группируем слагаемые: $(${a}+${c})+(${b}+${d})$.`,
              `Group the addends: $(${a}+${c})+(${b}+${d})$.`,
            ),
            S(`$=100+${10 * m}=${res}$`),
          ],
          [
            T(
              "Qaysi ikki son qo'shilganda yaxlit son chiqadi?",
              'Какие два числа в сумме дают круглое число?',
              'Which two numbers add up to a round number?',
            ),
            T(
              `$${a}$ ga $${c}$ ni, $${b}$ ga $${d}$ ni qo'shing.`,
              `Сложите $${a}$ с $${c}$, а $${b}$ с $${d}$.`,
              `Add $${a}$ to $${c}$ and $${b}$ to $${d}$.`,
            ),
            S(`$${a}+${c}=100,\\ ${b}+${d}=${10 * m}$`),
          ],
          `${a}+${b}+${c}+${d}`,
        );
      }
      const x = r.int(3, 49);
      const [p, q] = mode === 'four' ? [4, 25] : [2, 50];
      const first = r.int(0, 1) === 0;
      const expr = first ? `${p}\\cdot ${x}\\cdot ${q}` : `${q}\\cdot ${x}\\cdot ${p}`;
      return num(
        T(
          `Qulay usulda hisoblang: $${expr}$`,
          `Вычислите удобным способом: $${expr}$`,
          `Compute in a convenient way: $${expr}$`,
        ),
        p * q * x,
        [
          T(
            `Ko'paytuvchilar o'rnini almashtiramiz: $(${p}\\cdot ${q})\\cdot ${x}$.`,
            `Переставим множители: $(${p}\\cdot ${q})\\cdot ${x}$.`,
            `Rearrange the factors: $(${p}\\cdot ${q})\\cdot ${x}$.`,
          ),
          S(`$=100\\cdot ${x}=${100 * x}$`),
        ],
        [
          T(
            "Qaysi ikki ko'paytuvchi birgalikda yaxlit son beradi?",
            'Какие два множителя вместе дают круглое число?',
            'Which two factors together give a round number?',
          ),
          S(`$${p}\\cdot ${q}=100$`),
          T(
            `$100$ ni $${x}$ ga ko'paytiring.`,
            `Умножьте $100$ на $${x}$.`,
            `Multiply $100$ by $${x}$.`,
          ),
        ],
        `${p}*${x}*${q}`,
      );
    },
  },
};

const mult2: SkillDef = {
  id: 'g3-mult-2digit',
  title: T(
    "Ikki xonali sonni bir xonali songa ko'paytirish",
    'Умножение двузначного числа на однозначное',
    'Multiplying a two-digit number by a one-digit number',
  ),
  theory: T(
    "Ikki xonali sonni bir xonali songa ko'paytirish uchun uni o'nliklar va birliklarga ajratamiz va har birini alohida ko'paytiramiz, keyin natijalarni qo'shamiz: $(a+b)\\cdot c=a\\cdot c+b\\cdot c$. Masalan, $47\\cdot 6=40\\cdot 6+7\\cdot 6=240+42=282$. Ustun usulida avval birliklar ko'paytiriladi: $7\\cdot 6=42$, $2$ ni yozamiz, $4$ o'nlikni «yodda» saqlaymiz; keyin $4\\cdot 6=24$ o'nlik, unga $4$ ni qo'shamiz — $28$ o'nlik. Javob: $282$. Tekshirish uchun taxmin qilamiz: $47\\approx 50$, $50\\cdot 6=300$ — javob $300$ ga yaqin bo'lishi kerak. Tipik xato: yodda saqlangan o'nlikni qo'shishni unutish ($47\\cdot 6=242$).",
    'Чтобы умножить двузначное число на однозначное, раскладываем его на десятки и единицы, умножаем каждую часть и складываем: $(a+b)\\cdot c=a\\cdot c+b\\cdot c$. Например, $47\\cdot 6=40\\cdot 6+7\\cdot 6=240+42=282$. В столбик сначала умножаем единицы: $7\\cdot 6=42$, пишем $2$, а $4$ десятка «запоминаем»; затем $4\\cdot 6=24$ десятка и прибавляем запомненные $4$ — получаем $28$ десятков. Ответ: $282$. Для проверки делаем прикидку: $47\\approx 50$, $50\\cdot 6=300$ — ответ должен быть близок к $300$. Типичная ошибка: забыть прибавить запомненные десятки ($47\\cdot 6=242$).',
    'To multiply a two-digit number by a one-digit number, split it into tens and ones, multiply each part and add: $(a+b)\\cdot c=a\\cdot c+b\\cdot c$. For example, $47\\cdot 6=40\\cdot 6+7\\cdot 6=240+42=282$. In column form we first multiply the ones: $7\\cdot 6=42$, write $2$ and carry $4$ tens; then $4\\cdot 6=24$ tens plus the carried $4$ gives $28$ tens. Answer: $282$. Check with an estimate: $47\\approx 50$, $50\\cdot 6=300$ — the answer should be close to $300$. Typical mistake: forgetting to add the carried tens ($47\\cdot 6=242$).',
  ),
  templates: {
    easy: (r) => {
      // A non-zero ones digit: "40·4 = 40·4 + 0·4" is not a split.
      const t = r.int(1, 4);
      const u = r.int(1, 9);
      const n = 10 * t + u;
      const k = r.int(2, 4);
      return num(
        T(
          `Hisoblang: $${n}\\cdot ${k}$`,
          `Вычислите: $${n}\\cdot ${k}$`,
          `Compute $${n}\\cdot ${k}$.`,
        ),
        n * k,
        [
          S(`$${n}\\cdot ${k}=${10 * t}\\cdot ${k}+${u}\\cdot ${k}$`),
          S(`$=${10 * t * k}+${u * k}=${n * k}$`),
        ],
        [
          T(
            `$${n}$ ni o'nlik va birliklarga ajrating.`,
            `Разложите $${n}$ на десятки и единицы.`,
            `Split $${n}$ into tens and ones.`,
          ),
          S(`$${10 * t}\\cdot ${k}=${10 * t * k}$`),
          S(`$${u}\\cdot ${k}=${u * k}$`),
        ],
        `${n}*${k}`,
      );
    },
    medium: (r) => {
      const t = r.int(1, 9);
      const u = r.int(t === 1 ? 3 : 1, 9);
      const n = 10 * t + u;
      const k = r.int(3, 9);
      const ctx = r.pick(['sack', 'bus', 'pages'] as const);
      const stem =
        ctx === 'sack'
          ? T(
              `Bitta qopda $${n}$ kg kartoshka bor. $${k}$ ta shunday qopda necha kilogramm kartoshka bor?`,
              `В одном мешке $${n}$ кг картофеля. Сколько килограммов картофеля в $${k}$ таких мешках?`,
              `One sack holds $${n}$ kg of potatoes. How many kilograms are in $${k}$ such sacks?`,
            )
          : ctx === 'bus'
            ? T(
                `Bitta avtobusda $${n}$ ta o'rin bor. $${k}$ ta shunday avtobusda nechta o'rin bor?`,
                `В автобусе ${ruN(n, ['место', 'места', 'мест'])}. Сколько мест в $${k}$ таких автобусах?`,
                `A bus has $${n}$ seats. How many seats are there in $${k}$ such buses?`,
              )
            : T(
                `Bitta daftarda $${n}$ ta varaq bor. $${k}$ ta shunday daftarda nechta varaq bor?`,
                `В одной тетради ${ruN(n, ['лист', 'листа', 'листов'])}. Сколько листов в $${k}$ таких тетрадях?`,
                `One notebook has $${n}$ sheets. How many sheets are in $${k}$ such notebooks?`,
              );
      return num(
        stem,
        n * k,
        [
          T(
            `Bir xil qismlar ko'paytirish bilan topiladi: $${n}\\cdot ${k}$.`,
            `Одинаковые части считаем умножением: $${n}\\cdot ${k}$.`,
            `Equal groups mean multiplication: $${n}\\cdot ${k}$.`,
          ),
          S(`$${10 * t}\\cdot ${k}+${u}\\cdot ${k}=${10 * t * k}+${u * k}=${n * k}$`),
        ],
        [
          T(
            `$${k}$ ta bir xil guruh, har birida $${n}$ ta. Qaysi amal kerak?`,
            `$${k}$ одинаковых групп по $${n}$. Какое действие нужно?`,
            `$${k}$ equal groups of $${n}$. Which operation?`,
          ),
          T(
            `$${n}\\cdot ${k}$ ni xonalarga ajratib hisoblang.`,
            `Вычислите $${n}\\cdot ${k}$, разложив на разряды.`,
            `Compute $${n}\\cdot ${k}$ by splitting into tens and ones.`,
          ),
          S(`$${10 * t * k}+${u * k}$`),
        ],
        `${n}*${k}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const t = r.int(2, 9);
        const u = r.int(1, 9);
        const k = r.int(3, 9);
        const n = 10 * t + u;
        const p = n * k;
        return num(
          T(
            `Yashiringan raqamni toping: $${t}\\square\\cdot ${k}=${p}$`,
            `Найдите пропущенную цифру: $${t}\\square\\cdot ${k}=${p}$`,
            `Find the missing digit: $${t}\\square\\cdot ${k}=${p}$`,
          ),
          u,
          [
            T(
              `Noma'lum son $${p}:${k}=${n}$.`,
              `Неизвестное число равно $${p}:${k}=${n}$.`,
              `The unknown number is $${p}\\div ${k}=${n}$.`,
            ),
            T(
              `Demak, yashiringan raqam — $${u}$ (tekshirish: $${n}\\cdot ${k}=${p}$).`,
              `Значит, пропущена цифра $${u}$ (проверка: $${n}\\cdot ${k}=${p}$).`,
              `So the missing digit is $${u}$ (check: $${n}\\cdot ${k}=${p}$).`,
            ),
          ],
          [
            T(
              "Ko'paytmadan bitta ko'paytuvchini qanday topiladi?",
              'Как найти неизвестный множитель?',
              'How do you find an unknown factor?',
            ),
            T(
              `$${p}$ ni $${k}$ ga bo'ling.`,
              `Разделите $${p}$ на $${k}$.`,
              `Divide $${p}$ by $${k}$.`,
            ),
            T(
              `Yoki birliklarga qarang: $\\square\\cdot ${k}$ ning oxirgi raqami $${p % 10}$.`,
              `Или посмотрите на единицы: $\\square\\cdot ${k}$ оканчивается на $${p % 10}$.`,
              `Or look at the ones: $\\square\\cdot ${k}$ ends in $${p % 10}$.`,
            ),
          ],
          `${p}/${k}-${10 * t}`,
        );
      }
      const a = r.int(21, 69);
      const k = r.int(5, 9);
      const b = r.int(12, 39);
      const m = r.int(2, 4);
      const res = a * k - b * m;
      return num(
        T(
          `Ifodaning qiymatini toping: $${a}\\cdot ${k}-${b}\\cdot ${m}$`,
          `Найдите значение выражения: $${a}\\cdot ${k}-${b}\\cdot ${m}$`,
          `Find the value of $${a}\\cdot ${k}-${b}\\cdot ${m}$.`,
        ),
        res,
        [
          T(
            `Avval ko'paytirish: $${a}\\cdot ${k}=${a * k}$, $${b}\\cdot ${m}=${b * m}$.`,
            `Сначала умножение: $${a}\\cdot ${k}=${a * k}$, $${b}\\cdot ${m}=${b * m}$.`,
            `Multiply first: $${a}\\cdot ${k}=${a * k}$, $${b}\\cdot ${m}=${b * m}$.`,
          ),
          T(
            `Keyin ayirish: $${a * k}-${b * m}=${res}$.`,
            `Затем вычитание: $${a * k}-${b * m}=${res}$.`,
            `Then subtract: $${a * k}-${b * m}=${res}$.`,
          ),
        ],
        [
          T(
            'Amallar tartibini eslang.',
            'Вспомните порядок действий.',
            'Recall the order of operations.',
          ),
          T(
            "Ikkala ko'paytmani alohida hisoblang.",
            'Вычислите оба произведения отдельно.',
            'Work out both products separately.',
          ),
          S(`$${a * k}-${b * m}$`),
        ],
        `${a}*${k}-${b}*${m}`,
      );
    },
  },
};

const div2: SkillDef = {
  id: 'g3-div-2digit',
  title: T(
    "Ikki xonali sonni bir xonali songa bo'lish",
    'Деление двузначного числа на однозначное',
    'Dividing a two-digit number by a one-digit number',
  ),
  theory: T(
    "Ikki xonali sonni bir xonali songa bo'lish uchun bo'linuvchini shunday qo'shiluvchilarga ajratamizki, ularning har biri bo'luvchiga oson bo'linsin: $(a+b):c=a:c+b:c$. Masalan, $84:3=(60+24):3=20+8=28$; $96:4=(80+16):4=20+4=24$. Avval o'nliklardan bo'linadiganini olamiz, qolganini birliklar bilan birga bo'lamiz. Tekshirish ko'paytirish bilan: $28\\cdot 3=84$. Agar teng bo'linmasa, qoldiq qoladi va u bo'luvchidan kichik bo'ladi: $50:6=8$ (qoldiq $2$). Masalalarda «nechta kerak» deb so'ralsa, qoldiq uchun yana bitta qo'shiladi. Tipik xato: $84:3$ ni «$8:3$ va $4:3$» deb alohida bo'lish — raqamlarni emas, qulay qo'shiluvchilarni bo'lish kerak.",
    'Чтобы разделить двузначное число на однозначное, раскладываем делимое на такие слагаемые, каждое из которых легко делится на делитель: $(a+b):c=a:c+b:c$. Например, $84:3=(60+24):3=20+8=28$; $96:4=(80+16):4=20+4=24$. Сначала берём десятки, которые делятся, остаток делим вместе с единицами. Проверка умножением: $28\\cdot 3=84$. Если число не делится нацело, остаётся остаток, он меньше делителя: $50:6=8$ (ост. $2$). Если в задаче спрашивают «сколько нужно», для остатка добавляют ещё одну единицу. Типичная ошибка: делить $84:3$ «по цифрам» ($8:3$ и $4:3$) — делить нужно удобные слагаемые, а не цифры.',
    'To divide a two-digit number by a one-digit number, split the dividend into parts that each divide easily: $(a+b)\\div c=a\\div c+b\\div c$. For example, $84\\div 3=(60+24)\\div 3=20+8=28$; $96\\div 4=(80+16)\\div 4=20+4=24$. First take the tens that divide, then divide the rest together with the ones. Check by multiplying: $28\\cdot 3=84$. If the division is not exact, there is a remainder smaller than the divisor: $50\\div 6=8$ remainder $2$. When a problem asks "how many are needed", one more is added for the remainder. Typical mistake: dividing $84\\div 3$ digit by digit ($8\\div 3$ and $4\\div 3$) — split into convenient parts, not digits.',
  ),
  templates: {
    easy: (r) => {
      const k = r.int(2, 9);
      const qMax = Math.floor(99 / k);
      let q = r.int(10, qMax);
      // A quotient ending in 0 makes the split "80:8 + 0:8" meaningless.
      if (q % 10 === 0) q = q + 1 <= qMax ? q + 1 : q - 1;
      const n = k * q;
      const tq = Math.floor(q / 10);
      const uq = q % 10;
      return num(
        T(`Hisoblang: $${n}:${k}$`, `Вычислите: $${n}:${k}$`, `Compute $${n}\\div ${k}$.`),
        q,
        [
          T(
            `$${n}=${k * 10 * tq}+${k * uq}$ — ikkala qism ham $${k}$ ga bo'linadi.`,
            `$${n}=${k * 10 * tq}+${k * uq}$ — обе части делятся на $${k}$.`,
            `$${n}=${k * 10 * tq}+${k * uq}$ — both parts divide by $${k}$.`,
          ),
          T(
            `$${k * 10 * tq}:${k}+${k * uq}:${k}=${10 * tq}+${uq}=${q}$`,
            `$${k * 10 * tq}:${k}+${k * uq}:${k}=${10 * tq}+${uq}=${q}$`,
            `$${k * 10 * tq}\\div ${k}+${k * uq}\\div ${k}=${10 * tq}+${uq}=${q}$`,
          ),
        ],
        [
          T(
            `$${n}$ ni $${k}$ ga oson bo'linadigan ikki qismga ajrating.`,
            `Разложите $${n}$ на две части, удобные для деления на $${k}$.`,
            `Split $${n}$ into two parts that divide easily by $${k}$.`,
          ),
          T(
            `Birinchi qism: $${k * 10 * tq}$.`,
            `Первая часть: $${k * 10 * tq}$.`,
            `First part: $${k * 10 * tq}$.`,
          ),
          T(
            `Tekshiring: javobni $${k}$ ga ko'paytirsangiz $${n}$ chiqishi kerak.`,
            `Проверьте: ответ, умноженный на $${k}$, должен дать $${n}$.`,
            `Check: the answer times $${k}$ must give $${n}$.`,
          ),
        ],
        `${n}/${k}`,
      );
    },
    medium: (r) => {
      const k = r.int(2, 8);
      const q = r.int(11, Math.floor(99 / k));
      const n = k * q;
      const ribbon = r.int(0, 1) === 0;
      const ruParts = k < 5 ? 'равные части' : 'равных частей';
      const ruTeams = k < 5 ? 'равные команды' : 'равных команд';
      return num(
        ribbon
          ? T(
              `Uzunligi $${n}$ m bo'lgan arqon $${k}$ ta teng bo'lakka bo'lindi. Har bir bo'lak necha metr?`,
              `Верёвку длиной $${n}$ м разрезали на $${k}$ ${ruParts}. Какова длина каждой части (в метрах)?`,
              `A rope $${n}$ m long was cut into $${k}$ equal pieces. How many metres long is each piece?`,
            )
          : T(
              `$${n}$ nafar o'quvchi $${k}$ ta teng jamoaga bo'lindi. Har bir jamoada nechta o'quvchi bor?`,
              `${ruN(n, ['ученик', 'ученика', 'учеников'])} разделили на $${k}$ ${ruTeams}. Сколько учеников в каждой команде?`,
              `$${n}$ pupils were split into $${k}$ equal teams. How many pupils are in each team?`,
            ),
        q,
        [
          T(
            `Teng bo'laklarga ajratish — bo'lish: $${n}:${k}$.`,
            `Деление на равные части: $${n}:${k}$.`,
            `Sharing into equal parts is division: $${n}\\div ${k}$.`,
          ),
          T(
            `$${n}:${k}=${q}$, chunki $${q}\\cdot ${k}=${n}$.`,
            `$${n}:${k}=${q}$, так как $${q}\\cdot ${k}=${n}$.`,
            `$${n}\\div ${k}=${q}$, because $${q}\\cdot ${k}=${n}$.`,
          ),
        ],
        [
          T(
            "Teng bo'lishda qaysi amal ishlatiladi?",
            'Каким действием делят поровну?',
            'Which operation shares equally?',
          ),
          T(
            `$${n}$ ni $${k}$ ga bo'ling.`,
            `Разделите $${n}$ на $${k}$.`,
            `Divide $${n}$ by $${k}$.`,
          ),
          T(
            `$${k}$ ga ko'paytirganda $${n}$ beradigan sonni toping.`,
            `Найдите число, которое при умножении на $${k}$ даёт $${n}$.`,
            `Find the number that gives $${n}$ when multiplied by $${k}$.`,
          ),
        ],
        `${n}/${k}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const k = r.int(3, 9);
        let n = r.int(20, 99);
        if (n % k === 0) n += 1;
        const q = Math.floor(n / k);
        const rem = n - q * k;
        const boats = q + 1;
        return num(
          T(
            `$${n}$ nafar sayyoh daryodan o'tishi kerak. Bitta qayiqqa $${k}$ kishi sig'adi. Hamma o'tishi uchun kamida nechta qayiq kerak?`,
            `${ruN(n, ['турист', 'туриста', 'туристов'])} должны переправиться через реку. В лодку помещается ${ruN(k, ['человек', 'человека', 'человек'])}. Какое наименьшее число лодок нужно?`,
            `$${n}$ tourists must cross a river. A boat holds $${k}$ people. What is the least number of boats needed?`,
          ),
          boats,
          [
            T(
              `$${n}:${k}=${q}$ (qoldiq $${rem}$).`,
              `$${n}:${k}=${q}$ (ост. $${rem}$).`,
              `$${n}\\div ${k}=${q}$ remainder $${rem}$.`,
            ),
            T(
              `$${q}$ ta qayiq to'la, qolgan $${rem}$ kishi uchun yana bitta qayiq: $${q}+1=${boats}$.`,
              `$${q}$ лодок заполнены, для оставшихся $${rem}$ нужна ещё одна: $${q}+1=${boats}$.`,
              `$${q}$ boats are full; the remaining $${rem}$ need one more: $${q}+1=${boats}$.`,
            ),
          ],
          [
            T(
              `$${n}$ ni $${k}$ ga qoldiqli bo'ling.`,
              `Разделите $${n}$ на $${k}$ с остатком.`,
              `Divide $${n}$ by $${k}$ with remainder.`,
            ),
            T(
              "Qoldiqdagi odamlar qirg'oqda qolib ketmasin!",
              'Оставшиеся люди не должны остаться на берегу!',
              'The leftover people must not stay behind!',
            ),
            T("Bo'linmaga $1$ qo'shing.", 'Прибавьте к частному $1$.', 'Add $1$ to the quotient.'),
          ],
          `ceiling(Rational(${n},${k}))`,
        );
      }
      const k = r.int(3, 9);
      const rem = r.int(1, k - 1);
      const q = Math.floor((99 - rem) / k);
      const x = q * k + rem;
      return num(
        T(
          `$${k}$ ga bo'linganda qoldiq $${rem}$ bo'ladigan eng katta ikki xonali sonni toping.`,
          `Найдите наибольшее двузначное число, которое при делении на $${k}$ даёт остаток $${rem}$.`,
          `Find the greatest two-digit number that leaves remainder $${rem}$ when divided by $${k}$.`,
        ),
        x,
        [
          T(
            `Bunday son $${k}\\cdot q+${rem}$ ko'rinishida va $99$ dan oshmaydi: $${k}\\cdot q\\le ${99 - rem}$.`,
            `Такое число имеет вид $${k}\\cdot q+${rem}$ и не больше $99$: $${k}\\cdot q\\le ${99 - rem}$.`,
            `Such a number looks like $${k}\\cdot q+${rem}$ and is at most $99$: $${k}\\cdot q\\le ${99 - rem}$.`,
          ),
          T(
            `Eng katta $q=${q}$, son: $${k}\\cdot ${q}+${rem}=${x}$.`,
            `Наибольшее $q=${q}$, число: $${k}\\cdot ${q}+${rem}=${x}$.`,
            `The greatest $q=${q}$, number: $${k}\\cdot ${q}+${rem}=${x}$.`,
          ),
        ],
        [
          T(
            `Qoldiq $${rem}$ bo'lsa, sondan $${rem}$ ni ayirsak, $${k}$ ga bo'linadi.`,
            `Если остаток $${rem}$, то число минус $${rem}$ делится на $${k}$.`,
            `With remainder $${rem}$, the number minus $${rem}$ divides by $${k}$.`,
          ),
          T(
            `$${99 - rem}$ dan oshmaydigan eng katta $${k}$ ga karrali sonni toping.`,
            `Найдите наибольшее кратное $${k}$, не больше $${99 - rem}$.`,
            `Find the greatest multiple of $${k}$ not above $${99 - rem}$.`,
          ),
          T(
            `U $${q * k}$; endi $${rem}$ qo'shing.`,
            `Это $${q * k}$; прибавьте $${rem}$.`,
            `It is $${q * k}$; now add $${rem}$.`,
          ),
        ],
        `floor(Rational(${99 - rem},${k}))*${k}+${rem}`,
      );
    },
  },
};

type Item = { uz: string; ru: Forms3; acc: string; en: string };
const ITEMS: Item[] = [
  { uz: 'daftar', ru: ['тетрадь', 'тетради', 'тетрадей'], acc: 'тетради', en: 'notebooks' },
  { uz: 'ruchka', ru: ['ручку', 'ручки', 'ручек'], acc: 'ручки', en: 'pens' },
  { uz: 'qalam', ru: ['карандаш', 'карандаша', 'карандашей'], acc: 'карандаши', en: 'pencils' },
  { uz: 'kitob', ru: ['книгу', 'книги', 'книг'], acc: 'книги', en: 'books' },
  { uz: 'non', ru: ['лепёшку', 'лепёшки', 'лепёшек'], acc: 'лепёшки', en: 'flatbreads' },
];

const priceProblems: SkillDef = {
  id: 'g3-price-problems',
  title: T(
    'Narx, miqdor, qiymat masalalari',
    'Задачи на цену, количество, стоимость',
    'Price, quantity and cost problems',
  ),
  theory: T(
    "Narx — bitta narsaning puli, miqdor — nechta narsa olingani, qiymat — hammasi uchun to'langan pul. Ular orasidagi bog'lanish: $\\text{qiymat}=\\text{narx}\\cdot\\text{miqdor}$. Bundan: $\\text{narx}=\\text{qiymat}:\\text{miqdor}$, $\\text{miqdor}=\\text{qiymat}:\\text{narx}$. Masalan, daftar $800$ so'm turadi, $4$ ta daftar $800\\cdot 4=3200$ so'm. Agar $5$ ta ruchka $4500$ so'm bo'lsa, bittasi $4500:5=900$ so'm. Qaytim: berilgan puldan qiymat ayiriladi: $5000-3200=1800$ so'm. Bir nechta xarid bo'lsa, har birining qiymatini topib, keyin qo'shamiz. Tipik xato: narx va qiymatni adashtirish — $4$ ta daftar uchun narxni ko'paytirish kerak, bo'lish emas.",
    'Цена — сколько стоит одна вещь, количество — сколько вещей купили, стоимость — сколько заплатили за все. Связь между ними: $\\text{стоимость}=\\text{цена}\\cdot\\text{количество}$. Отсюда: $\\text{цена}=\\text{стоимость}:\\text{количество}$, $\\text{количество}=\\text{стоимость}:\\text{цена}$. Например, тетрадь стоит $800$ сумов, $4$ тетради стоят $800\\cdot 4=3200$ сумов. Если $5$ ручек стоят $4500$ сумов, то одна стоит $4500:5=900$ сумов. Сдача: из данных денег вычитают стоимость: $5000-3200=1800$ сумов. Если покупок несколько, находят стоимость каждой и складывают. Типичная ошибка: путать цену и стоимость — для $4$ тетрадей цену нужно умножать, а не делить.',
    "Price is what one item costs, quantity is how many items are bought, and cost is what is paid for all of them. They are linked by $\\text{cost}=\\text{price}\\cdot\\text{quantity}$. Hence $\\text{price}=\\text{cost}\\div\\text{quantity}$ and $\\text{quantity}=\\text{cost}\\div\\text{price}$. For example, a notebook costs $800$ so'm, so $4$ notebooks cost $800\\cdot 4=3200$ so'm. If $5$ pens cost $4500$ so'm, one pen costs $4500\\div 5=900$ so'm. Change: subtract the cost from the money given: $5000-3200=1800$ so'm. With several purchases, find each cost and add them. Typical mistake: mixing up price and cost — for $4$ notebooks multiply the price, do not divide.",
  ),
  templates: {
    easy: (r) => {
      const k = r.pick(KIDS);
      const it = r.pick(ITEMS);
      const p = 100 * r.int(3, 25);
      const q = r.int(2, 9);
      const c = p * q;
      return num(
        T(
          `${k.uz} har biri $${p}$ so'mdan $${q}$ ta ${it.uz} sotib oldi. U qancha so'm to'ladi?`,
          `${k.ru} ${v(k, 'купил')} $${q}$ ${ruW(q, it.ru)} по $${p}$ сумов. Сколько сумов ${heRu(k)} ${v(k, 'заплатил')}?`,
          `${k.uz} bought $${q}$ ${it.en} at $${p}$ so'm each. How many so'm did ${heEn(k)} pay?`,
        ),
        c,
        [
          T(
            'Qiymat = narx · miqdor.',
            'Стоимость = цена · количество.',
            'Cost = price · quantity.',
          ),
          S(`$${p}\\cdot ${q}=${c}$`),
        ],
        [
          T(
            'Bitta narsaning narxi va soni berilgan. Nimani topamiz?',
            'Даны цена одной вещи и количество. Что находим?',
            'The price of one item and the quantity are given. What do we find?',
          ),
          T(
            "Narxni miqdorga ko'paytiring.",
            'Умножьте цену на количество.',
            'Multiply the price by the quantity.',
          ),
          T(
            `$${p / 100}\\cdot ${q}=${(p / 100) * q}$ yuz.`,
            `$${p / 100}\\cdot ${q}=${(p / 100) * q}$ сотен.`,
            `$${p / 100}\\cdot ${q}=${(p / 100) * q}$ hundreds.`,
          ),
        ],
        `${p}*${q}`,
      );
    },
    medium: (r) => {
      const k = r.pick(KIDS);
      const it = r.pick(ITEMS);
      const p = 100 * r.int(3, 19);
      const q = r.int(2, 9);
      const c = p * q;
      if (r.int(0, 1) === 0) {
        return num(
          T(
            `${k.uz} har biri $${p}$ so'm turadigan ${it.uz}lardan $${c}$ so'mlik sotib oldi. U nechta ${it.uz} oldi?`,
            `${k.ru} ${v(k, 'потратил')} $${c}$ сумов на ${it.acc} по $${p}$ сумов за штуку. Сколько штук ${heRu(k)} ${v(k, 'купил')}?`,
            `${k.uz} spent $${c}$ so'm on ${it.en} costing $${p}$ so'm each. How many did ${heEn(k)} buy?`,
          ),
          q,
          [
            T(
              'Miqdor = qiymat : narx.',
              'Количество = стоимость : цена.',
              'Quantity = cost ÷ price.',
            ),
            T(`$${c}:${p}=${q}$`, `$${c}:${p}=${q}$`, `$${c}\\div ${p}=${q}$`),
          ],
          [
            T(
              "Hammasining puli va bittasining narxi ma'lum.",
              'Известны стоимость всех и цена одной.',
              'The total cost and the price of one are known.',
            ),
            T(
              "Qiymatni narxga bo'ling.",
              'Разделите стоимость на цену.',
              'Divide the cost by the price.',
            ),
            T(
              `$${p}$ ni nechaga ko'paytirsak $${c}$ chiqadi?`,
              `На сколько умножить $${p}$, чтобы получить $${c}$?`,
              `What times $${p}$ gives $${c}$?`,
            ),
          ],
          `${c}/${p}`,
        );
      }
      return num(
        T(
          `$${q}$ ta bir xil ${it.uz} $${c}$ so'm turadi. Bitta ${it.uz} necha so'm?`,
          `За $${q}$ ${ruW(q, it.ru)} одной цены заплатили $${c}$ сумов. Сколько сумов стоит одна штука?`,
          `$${q}$ identical ${it.en} cost $${c}$ so'm. How many so'm does one cost?`,
        ),
        p,
        [
          T(
            'Narx = qiymat : miqdor.',
            'Цена = стоимость : количество.',
            'Price = cost ÷ quantity.',
          ),
          T(`$${c}:${q}=${p}$`, `$${c}:${q}=${p}$`, `$${c}\\div ${q}=${p}$`),
        ],
        [
          T(
            'Bitta narsaning narxini topish kerak.',
            'Нужно найти цену одной вещи.',
            'We need the price of one item.',
          ),
          T(
            "Qiymatni miqdorga bo'ling.",
            'Разделите стоимость на количество.',
            'Divide the cost by the quantity.',
          ),
          T(
            `$${c / 100}:${q}$ yuz.`,
            `$${c / 100}:${q}$ сотен.`,
            `$${c / 100}\\div ${q}$ hundreds.`,
          ),
        ],
        `${c}/${q}`,
      );
    },
    hard: (r) => {
      const k = r.pick(KIDS);
      const [i1, i2] = r.shuffle(ITEMS);
      if (r.int(0, 1) === 0) {
        const p1 = 100 * r.int(3, 15);
        const p2 = 100 * r.int(3, 15);
        const a = r.int(2, 5);
        const b = r.int(2, 5);
        const tot = a * p1 + b * p2;
        const m = 5000 * (Math.floor(tot / 5000) + 1);
        const ch = m - tot;
        return num(
          T(
            `${k.uz} har biri $${p1}$ so'mdan $${a}$ ta ${i1!.uz} va har biri $${p2}$ so'mdan $${b}$ ta ${i2!.uz} oldi. U $${m}$ so'm berdi. Qancha qaytim oladi?`,
            `${k.ru} ${v(k, 'купил')} $${a}$ ${ruW(a, i1!.ru)} по $${p1}$ сумов и $${b}$ ${ruW(b, i2!.ru)} по $${p2}$ сумов. ${k.f ? 'Она дала' : 'Он дал'} $${m}$ сумов. Сколько сдачи ${heRu(k)} получит?`,
            `${k.uz} bought $${a}$ ${i1!.en} at $${p1}$ so'm each and $${b}$ ${i2!.en} at $${p2}$ so'm each, paying with $${m}$ so'm. How much change will ${heEn(k)} get?`,
          ),
          ch,
          [
            S(`$${p1}\\cdot ${a}=${a * p1},\\ ${p2}\\cdot ${b}=${b * p2}$`),
            T(
              `Jami: $${a * p1}+${b * p2}=${tot}$ so'm.`,
              `Всего: $${a * p1}+${b * p2}=${tot}$ сумов.`,
              `Total: $${a * p1}+${b * p2}=${tot}$ so'm.`,
            ),
            T(
              `Qaytim: $${m}-${tot}=${ch}$ so'm.`,
              `Сдача: $${m}-${tot}=${ch}$ сумов.`,
              `Change: $${m}-${tot}=${ch}$ so'm.`,
            ),
          ],
          [
            T(
              'Har bir xaridning qiymatini alohida toping.',
              'Найдите стоимость каждой покупки отдельно.',
              'Find the cost of each purchase separately.',
            ),
            T("Ikkala qiymatni qo'shing.", 'Сложите обе стоимости.', 'Add both costs.'),
            T(
              `$${m}$ dan jami qiymatni ayiring.`,
              `Вычтите общую стоимость из $${m}$.`,
              `Subtract the total from $${m}$.`,
            ),
          ],
          `${m}-(${a}*${p1}+${b}*${p2})`,
        );
      }
      const u = 100 * r.int(1, 5);
      const a = r.int(2, 6);
      let b = r.int(2, 9);
      if (b === a) b += 1;
      const p1 = b * u;
      const p2 = a * u;
      const money = a * p1;
      return num(
        T(
          `${k.uz}ning puli har biri $${p1}$ so'mlik $${a}$ ta ${i1!.uz}ga yetadi. Shu pulga har biri $${p2}$ so'mlik nechta ${i2!.uz} olsa bo'ladi?`,
          `На свои деньги ${k.ru} может купить ровно $${a}$ ${ruW(a, i1!.ru)} по $${p1}$ сумов. Сколько ${i2!.ru[2]} по $${p2}$ сумов можно купить на эти деньги?`,
          `${k.uz} has exactly enough money for $${a}$ ${i1!.en} at $${p1}$ so'm each. How many ${i2!.en} at $${p2}$ so'm each can be bought with this money?`,
        ),
        b,
        [
          T(
            `Pul: $${p1}\\cdot ${a}=${money}$ so'm.`,
            `Денег: $${p1}\\cdot ${a}=${money}$ сумов.`,
            `Money: $${p1}\\cdot ${a}=${money}$ so'm.`,
          ),
          T(
            `Miqdor: $${money}:${p2}=${b}$.`,
            `Количество: $${money}:${p2}=${b}$.`,
            `Quantity: $${money}\\div ${p2}=${b}$.`,
          ),
        ],
        [
          T(
            'Avval puli qancha ekanini toping.',
            'Сначала найдите, сколько всего денег.',
            'First find how much money there is.',
          ),
          T(
            'Qiymat = narx · miqdor, keyin miqdor = qiymat : narx.',
            'Стоимость = цена · количество, затем количество = стоимость : цена.',
            'Cost = price · quantity, then quantity = cost ÷ price.',
          ),
          T(
            `$${money}$ ni $${p2}$ ga bo'ling.`,
            `Разделите $${money}$ на $${p2}$.`,
            `Divide $${money}$ by $${p2}$.`,
          ),
        ],
        `${a}*${p1}/${p2}`,
      );
    },
  },
};

const DAYS = {
  uz: ['Du', 'Se', 'Cho', 'Pa', 'Ju'],
  ru: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
};
const DAYS_FULL = {
  uz: ['dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma'],
  ru: ['в понедельник', 'во вторник', 'в среду', 'в четверг', 'в пятницу'],
  en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
};
const TABLE_CTX = [
  T(
    'Jadvalda kutubxona har kuni bergan kitoblar soni:',
    'В таблице — сколько книг библиотека выдала за каждый день:',
    'The table shows how many books a library lent each day:',
  ),
  T(
    "Jadvalda do'konda har kuni sotilgan olma (kg):",
    'В таблице — сколько килограммов яблок магазин продал за каждый день:',
    'The table shows how many kilograms of apples a shop sold each day:',
  ),
  T(
    'Jadvalda har kuni maktab oshxonasida tushlik qilgan bolalar soni:',
    'В таблице — сколько детей обедало в школьной столовой каждый день:',
    'The table shows how many children had lunch in the school canteen each day:',
  ),
];
const tableStem = (ctx: Localized, vals: (number | string)[], ask: Localized) =>
  T(
    `${ctx.uz} ${tbl(DAYS.uz, vals)} ${ask.uz}`,
    `${ctx.ru} ${tbl(DAYS.ru, vals)} ${ask.ru}`,
    `${ctx.en} ${tbl(DAYS.en, vals)} ${ask.en}`,
  );

const SPORTS = [
  { uz: 'futbol', ru: 'футбол', en: 'football' },
  { uz: 'shaxmat', ru: 'шахматы', en: 'chess' },
  { uz: 'suzish', ru: 'плавание', en: 'swimming' },
  { uz: 'basketbol', ru: 'баскетбол', en: 'basketball' },
];

const tablesCharts: SkillDef = {
  id: 'g3-tables-charts',
  title: T('Jadval va diagrammalar', 'Таблицы и диаграммы', 'Tables and bar charts'),
  theory: T(
    "Jadval ma'lumotlarni qator va ustunlarga joylashtiradi: yuqorida nomlar (masalan, hafta kunlari), pastda sonlar. Ustunli diagrammada har bir son ustun balandligi bilan ko'rsatiladi; masshtab yoziladi, masalan «$1$ katak $=5$ o'quvchi». Shunda $6$ katak balandlikdagi ustun $6\\cdot 5=30$ o'quvchini bildiradi. Jadval bilan ishlash: kerakli katakni toping, sonlarni solishtiring («qancha ko'p» — ayirish: $45-28=17$), jamini toping (hammasini qo'shish), eng katta va eng kichigini aniqlang. Jami ma'lum bo'lsa, yetishmayotgan son ayirish bilan topiladi. Tipik xato: diagrammada kataklar sonini masshtabga ko'paytirmasdan javob berish.",
    'Таблица располагает данные по строкам и столбцам: сверху названия (например, дни недели), снизу числа. В столбчатой диаграмме каждое число показано высотой столбика; указывается масштаб, например «$1$ клетка $=5$ учеников». Тогда столбик высотой $6$ клеток означает $6\\cdot 5=30$ учеников. Работа с таблицей: найдите нужную клетку, сравните числа («на сколько больше» — вычитание: $45-28=17$), найдите сумму (сложите всё), определите наибольшее и наименьшее. Если известна сумма, недостающее число находят вычитанием. Типичная ошибка: отвечать числом клеток на диаграмме, не умножив его на масштаб.',
    'A table arranges data in rows and columns: names on top (for example, days of the week), numbers below. In a bar chart each number is shown by the height of a bar, and a scale is given, e.g. "$1$ square $=5$ pupils". Then a bar $6$ squares tall means $6\\cdot 5=30$ pupils. Working with a table: find the right cell, compare numbers ("how many more" means subtract: $45-28=17$), find the total (add everything), spot the greatest and the least. If the total is known, a missing number is found by subtraction. Typical mistake: answering with the number of squares on a chart without multiplying by the scale.',
  ),
  templates: {
    easy: (r) => {
      const vals = Array.from({ length: 5 }, () => r.int(12, 95));
      let [i, j] = r.shuffle([0, 1, 2, 3, 4]).slice(0, 2) as [number, number];
      if (vals[i]! === vals[j]!) vals[i] = vals[i]! + 3;
      if (vals[i]! < vals[j]!) [i, j] = [j, i];
      const a = vals[i]!;
      const b = vals[j]!;
      const ctx = r.pick(TABLE_CTX);
      return num(
        tableStem(
          ctx,
          vals,
          T(
            `${DAYS_FULL.uz[i]} kuni ${DAYS_FULL.uz[j]} kunidan qancha ko'p?`,
            `На сколько больше ${DAYS_FULL.ru[i]}, чем ${DAYS_FULL.ru[j]}?`,
            `How many more on ${DAYS_FULL.en[i]} than on ${DAYS_FULL.en[j]}?`,
          ),
        ),
        a - b,
        [
          T(
            `Jadvaldan: ${DAYS_FULL.uz[i]} — $${a}$, ${DAYS_FULL.uz[j]} — $${b}$.`,
            `Из таблицы: ${DAYS_FULL.ru[i]} — $${a}$, ${DAYS_FULL.ru[j]} — $${b}$.`,
            `From the table: ${DAYS_FULL.en[i]} — $${a}$, ${DAYS_FULL.en[j]} — $${b}$.`,
          ),
          S(`$${a}-${b}=${a - b}$`),
        ],
        [
          T(
            'Kerakli ikki katakni toping.',
            'Найдите две нужные клетки.',
            'Find the two cells you need.',
          ),
          T(
            "«Qancha ko'p» — ayirish bilan topiladi.",
            '«На сколько больше» находят вычитанием.',
            '"How many more" is found by subtraction.',
          ),
          S(`$${a}-${b}$`),
        ],
        `${a}-${b}`,
      );
    },
    medium: (r) => {
      const vals = Array.from({ length: 5 }, () => r.int(105, 390));
      const ctx = r.pick(TABLE_CTX);
      const s = sum(vals);
      return num(
        tableStem(
          ctx,
          vals,
          T(
            'Besh kunda jami qancha?',
            'Сколько всего за пять дней?',
            'What is the total for the five days?',
          ),
        ),
        s,
        [
          T(
            `Hamma sonlarni qo'shamiz: $${vals.join('+')}$.`,
            `Складываем все числа: $${vals.join('+')}$.`,
            `Add all the numbers: $${vals.join('+')}$.`,
          ),
          S(`$=${vals[0]! + vals[1]!}+${vals[2]! + vals[3]!}+${vals[4]}=${s}$`),
        ],
        [
          T("«Jami» degani — qo'shish.", '«Всего» значит сложить.', '"Total" means add.'),
          T(
            "Sonlarni juft-juft qo'shib boring.",
            'Складывайте числа парами.',
            'Add the numbers in pairs.',
          ),
          S(`$${vals[0]! + vals[1]!}+${vals[2]! + vals[3]!}+${vals[4]}$`),
        ],
        vals.join('+'),
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const sc = r.pick([2, 3, 5, 10]);
        const [s1, s2] = r.shuffle(SPORTS) as [(typeof SPORTS)[0], (typeof SPORTS)[0]];
        const a = r.int(4, 12);
        let b = r.int(2, 11);
        if (b === a) b -= 1;
        const both = r.int(0, 1) === 0;
        const ans = both ? (a + b) * sc : Math.abs(a - b) * sc;
        const [hi, lo] = a > b ? [s1, s2] : [s2, s1];
        const scaleUz = `Ustunli diagrammada $1$ katak $${sc}$ o'quvchini bildiradi. «${s1.uz}» ustuni $${a}$ katak, «${s2.uz}» ustuni $${b}$ katak.`;
        const scaleRu = `На столбчатой диаграмме $1$ клетка — это ${ruN(sc, ['ученик', 'ученика', 'учеников'])}. Столбик «${s1.ru}» — $${a}$ клеток в высоту, «${s2.ru}» — $${b}$.`;
        const scaleEn = `On a bar chart $1$ square stands for $${sc}$ pupils. The "${s1.en}" bar is $${a}$ squares tall and the "${s2.en}" bar is $${b}$ squares tall.`;
        return num(
          both
            ? T(
                `${scaleUz} Bu ikki sport turini jami nechta o'quvchi tanlagan?`,
                `${scaleRu} Сколько всего учеников выбрали эти два вида спорта?`,
                `${scaleEn} How many pupils chose these two sports altogether?`,
              )
            : T(
                `${scaleUz} «${hi.uz}»ni «${lo.uz}»dan nechta ko'p o'quvchi tanlagan?`,
                `${scaleRu} На сколько больше учеников выбрали «${hi.ru}», чем «${lo.ru}»?`,
                `${scaleEn} How many more pupils chose ${hi.en} than ${lo.en}?`,
              ),
          ans,
          [
            T(
              `O'quvchilar soni: $${a}\\cdot ${sc}=${a * sc}$ va $${b}\\cdot ${sc}=${b * sc}$.`,
              `Число учеников: $${a}\\cdot ${sc}=${a * sc}$ и $${b}\\cdot ${sc}=${b * sc}$.`,
              `Numbers of pupils: $${a}\\cdot ${sc}=${a * sc}$ and $${b}\\cdot ${sc}=${b * sc}$.`,
            ),
            both
              ? S(`$${a * sc}+${b * sc}=${ans}$`)
              : S(`$${Math.max(a, b) * sc}-${Math.min(a, b) * sc}=${ans}$`),
          ],
          [
            T(
              `Kataklar soni ($${a}$ va $${b}$) hali javob emas — masshtabni hisobga oling.`,
              `Число клеток ($${a}$ и $${b}$) — ещё не ответ, учтите масштаб.`,
              `The numbers of squares ($${a}$ and $${b}$) are not the answer yet — use the scale.`,
            ),
            T(
              `Har bir katak sonini $${sc}$ ga ko'paytiring.`,
              `Умножьте число клеток на $${sc}$.`,
              `Multiply each number of squares by $${sc}$.`,
            ),
            both
              ? T("Natijalarni qo'shing.", 'Сложите результаты.', 'Add the results.')
              : T('Natijalarni ayiring.', 'Вычтите результаты.', 'Subtract the results.'),
          ],
          both ? `(${a}+${b})*${sc}` : `Abs(${a}-${b})*${sc}`,
        );
      }
      const vals = Array.from({ length: 5 }, () => r.int(25, 99));
      const miss = r.int(0, 4);
      const tot = sum(vals);
      const known = vals.filter((_, i) => i !== miss);
      const shown = vals.map((x, i) => (i === miss ? '?' : x));
      const ctx = r.pick(TABLE_CTX);
      return num(
        tableStem(
          ctx,
          shown,
          T(
            `Besh kunda jami $${tot}$. ${DAYS_FULL.uz[miss]} kuni nechta bo'lgan?`,
            `За пять дней всего $${tot}$. Сколько было ${DAYS_FULL.ru[miss]}?`,
            `The total for five days is $${tot}$. How many were there on ${DAYS_FULL.en[miss]}?`,
          ),
        ),
        vals[miss]!,
        [
          T(
            `Ma'lum kunlar yig'indisi: $${known.join('+')}=${sum(known)}$.`,
            `Сумма известных дней: $${known.join('+')}=${sum(known)}$.`,
            `Sum of the known days: $${known.join('+')}=${sum(known)}$.`,
          ),
          S(`$${tot}-${sum(known)}=${vals[miss]}$`),
        ],
        [
          T(
            `Jami $${tot}$ — barcha kunlar yig'indisi, ${DAYS_FULL.uz[miss]} kuni ham shu ichida.`,
            `Всего $${tot}$ — это сумма всех пяти дней.`,
            `The total $${tot}$ is the sum of all days, ${DAYS_FULL.en[miss]} included.`,
          ),
          T(
            `To'rtta ma'lum sonni qo'shing: $${known.join('+')}$.`,
            `Сложите четыре известных числа: $${known.join('+')}$.`,
            `Add the four known numbers: $${known.join('+')}$.`,
          ),
          T(
            "Jamidan shu yig'indini ayiring.",
            'Вычтите эту сумму из общего числа.',
            'Subtract that sum from the total.',
          ),
        ],
        `${tot}-${pN(known.join('+'))}`,
      );
    },
  },
};

/* =============================== GRADE 4 =============================== */

const SIDE_LABELS = [
  opt('teng tomonli', 'равносторонний', 'equilateral'),
  opt('teng yonli', 'равнобедренный', 'isosceles'),
  opt('turli tomonli', 'разносторонний', 'scalene'),
  opt("bunday uchburchak yo'q", 'такого треугольника нет', 'no such triangle'),
];
const ANGLE_LABELS = [
  opt("o'tkir burchakli", 'остроугольный', 'acute'),
  opt("to'g'ri burchakli", 'прямоугольный', 'right'),
  opt("o'tmas burchakli", 'тупоугольный', 'obtuse'),
  opt("bunday uchburchak yo'q", 'такого треугольника нет', 'no such triangle'),
];

const triangles: SkillDef = {
  id: 'g4-triangles',
  title: T('Uchburchak turlari', 'Виды треугольников', 'Types of triangles'),
  theory: T(
    "Uchburchaklar tomonlariga ko'ra: teng tomonli (uchala tomon teng), teng yonli (ikki tomoni teng; ular yon tomonlar, uchinchisi asos) va turli tomonli (hamma tomonlar har xil). Burchaklariga ko'ra: o'tkir burchakli (hamma burchaklar $90^\\circ$ dan kichik), to'g'ri burchakli (bitta burchak $90^\\circ$), o'tmas burchakli (bitta burchak $90^\\circ$ dan katta). Uchburchak burchaklari yig'indisi doim $180^\\circ$: $60^\\circ+50^\\circ+70^\\circ=180^\\circ$. Perimetr — tomonlar yig'indisi: yon tomoni $7$ sm, asosi $4$ sm bo'lgan teng yonli uchburchakda $P=7+7+4=18$ sm. Har qanday tomon qolgan ikkitasining yig'indisidan kichik bo'lishi shart. Tipik xato: uchinchi burchakni tekshirmasdan turini aytish.",
    'По сторонам треугольники бывают: равносторонние (все три стороны равны), равнобедренные (две стороны равны — это боковые стороны, третья — основание) и разносторонние (все стороны разные). По углам: остроугольные (все углы меньше $90^\\circ$), прямоугольные (один угол $90^\\circ$), тупоугольные (один угол больше $90^\\circ$). Сумма углов треугольника всегда $180^\\circ$: $60^\\circ+50^\\circ+70^\\circ=180^\\circ$. Периметр — сумма сторон: в равнобедренном треугольнике с боковой стороной $7$ см и основанием $4$ см $P=7+7+4=18$ см. Любая сторона должна быть меньше суммы двух других. Типичная ошибка: определять вид треугольника, не проверив третий угол.',
    'By sides, triangles are equilateral (all three sides equal), isosceles (two equal sides, the legs; the third side is the base) and scalene (all sides different). By angles: acute (all angles less than $90^\\circ$), right (one angle is $90^\\circ$), obtuse (one angle greater than $90^\\circ$). The angles of a triangle always add up to $180^\\circ$: $60^\\circ+50^\\circ+70^\\circ=180^\\circ$. The perimeter is the sum of the sides: an isosceles triangle with legs $7$ cm and base $4$ cm has $P=7+7+4=18$ cm. Each side must be shorter than the sum of the other two. Typical mistake: naming the type without checking the third angle.',
  ),
  templates: {
    easy: (r) => {
      const kind = r.pick([1, 2, 3] as const);
      let s: number[];
      if (kind === 1) {
        const a = r.int(2, 15);
        s = [a, a, a];
      } else if (kind === 2) {
        const a = r.int(3, 12);
        let b = r.int(2, 2 * a - 1);
        if (b === a) b = a + 1;
        s = r.shuffle([a, a, b]);
      } else {
        const a = r.int(3, 8);
        const b = a + r.int(1, 4);
        let c = b + r.int(1, a - 1);
        if (a * a + b * b === c * c) c += 1;
        if (c >= a + b) c = a + b - 1;
        s = r.shuffle([a, b, c]);
      }
      const [a, b, c] = s as [number, number, number];
      const names = [
        ['teng tomonli', 'равносторонний', 'equilateral'],
        ['teng yonli', 'равнобедренный', 'isosceles'],
        ['turli tomonli', 'разносторонний', 'scalene'],
      ][kind - 1]!;
      return codeMc(
        T(
          `Uchburchak tomonlari $${a}$ sm, $${b}$ sm va $${c}$ sm. Bu qanday uchburchak?`,
          `Стороны треугольника $${a}$ см, $${b}$ см и $${c}$ см. Какой это треугольник?`,
          `The sides of a triangle are $${a}$ cm, $${b}$ cm and $${c}$ cm. What kind of triangle is it?`,
        ),
        SIDE_LABELS,
        kind,
        [
          T(
            `Tomonlarni solishtiramiz: $${a}, ${b}, ${c}$ — ${kind === 1 ? 'hammasi teng' : kind === 2 ? 'ikkitasi teng' : 'hammasi har xil'}.`,
            `Сравниваем стороны: $${a}, ${b}, ${c}$ — ${kind === 1 ? 'все равны' : kind === 2 ? 'две равны' : 'все разные'}.`,
            `Compare the sides: $${a}, ${b}, ${c}$ — ${kind === 1 ? 'all equal' : kind === 2 ? 'two are equal' : 'all different'}.`,
          ),
          T(
            `Demak, uchburchak ${names[0]}.`,
            `Значит, треугольник ${names[1]}.`,
            `So the triangle is ${names[2]}.`,
          ),
        ],
        [
          T(
            `Uchburchak tomonlar bo'yicha turlarga ajratiladi. Tomonlarni solishtiring: $${a}$ sm, $${b}$ sm, $${c}$ sm.`,
            `Треугольники различают по сторонам. Сравните стороны: $${a}$ см, $${b}$ см, $${c}$ см.`,
            `Triangles are classified by their sides. Compare the sides: $${a}$ cm, $${b}$ cm, $${c}$ cm.`,
          ),
          T(
            `Juftlarini tekshiring: $${a}$ va $${b}$, $${b}$ va $${c}$, $${a}$ va $${c}$ — nechta tomon teng?`,
            `Проверьте пары: $${a}$ и $${b}$, $${b}$ и $${c}$, $${a}$ и $${c}$ — сколько сторон равны?`,
            `Check the pairs: $${a}$ and $${b}$, $${b}$ and $${c}$, $${a}$ and $${c}$ — how many sides are equal?`,
          ),
          T(
            '3 ta teng — teng tomonli, 2 ta — teng yonli, 0 ta — turli tomonli.',
            '3 равны — равносторонний, 2 — равнобедренный, ни одной — разносторонний.',
            '3 equal — equilateral, 2 — isosceles, none — scalene.',
          ),
        ],
        `1 if (${a}==${b} and ${b}==${c}) else (2 if (${a}==${b} or ${b}==${c} or ${a}==${c}) else 3)`,
      );
    },
    medium: (r) => {
      const kind = r.pick([1, 2, 3] as const);
      let x: number;
      let y: number;
      if (kind === 2) {
        if (r.int(0, 1) === 0) {
          x = 90;
          y = 5 * r.int(3, 15);
        } else {
          x = 5 * r.int(3, 15);
          y = 90 - x;
        }
      } else if (kind === 1) {
        x = 5 * r.int(8, 17);
        y = 5 * r.int(Math.max(8, 19 - x / 5), Math.min(17, 35 - x / 5));
      } else {
        const big = 5 * r.int(19, 30);
        const small = 5 * r.int(2, (180 - big) / 5 - 2);
        if (r.int(0, 1) === 0) {
          x = big;
          y = small;
        } else {
          x = small;
          y = 180 - big - small;
        }
      }
      if (r.int(0, 1) === 0) [x, y] = [y, x];
      const z = 180 - x - y;
      const mx = Math.max(x, y, z);
      const names = [
        ["o'tkir burchakli", 'остроугольный', 'acute'],
        ["to'g'ri burchakli", 'прямоугольный', 'right'],
        ["o'tmas burchakli", 'тупоугольный', 'obtuse'],
      ][kind - 1]!;
      return codeMc(
        T(
          `Uchburchakning ikki burchagi $${x}^\\circ$ va $${y}^\\circ$. Bu qanday uchburchak?`,
          `Два угла треугольника равны $${x}^\\circ$ и $${y}^\\circ$. Какой это треугольник?`,
          `Two angles of a triangle are $${x}^\\circ$ and $${y}^\\circ$. What kind of triangle is it?`,
        ),
        ANGLE_LABELS,
        kind,
        [
          T(
            `Uchinchi burchak: $180^\\circ-${x}^\\circ-${y}^\\circ=${z}^\\circ$.`,
            `Третий угол: $180^\\circ-${x}^\\circ-${y}^\\circ=${z}^\\circ$.`,
            `Third angle: $180^\\circ-${x}^\\circ-${y}^\\circ=${z}^\\circ$.`,
          ),
          T(
            `Eng katta burchak $${mx}^\\circ$, shuning uchun uchburchak ${names[0]}.`,
            `Наибольший угол $${mx}^\\circ$, поэтому треугольник ${names[1]}.`,
            `The largest angle is $${mx}^\\circ$, so the triangle is ${names[2]}.`,
          ),
        ],
        [
          T(
            `Uchburchak burchaklari yig'indisi $180^\\circ$; ikkitasi ma'lum: $${x}^\\circ$ va $${y}^\\circ$.`,
            `Сумма углов треугольника $180^\\circ$; два угла известны: $${x}^\\circ$ и $${y}^\\circ$.`,
            `The angles of a triangle add up to $180^\\circ$; two are known: $${x}^\\circ$ and $${y}^\\circ$.`,
          ),
          T(
            `Uchinchi burchak: $180^\\circ-${x}^\\circ-${y}^\\circ$.`,
            `Третий угол: $180^\\circ-${x}^\\circ-${y}^\\circ$.`,
            `The third angle: $180^\\circ-${x}^\\circ-${y}^\\circ$.`,
          ),
          T(
            `Uchinchi burchak $${z}^\\circ$; eng katta burchak $${mx}^\\circ$ ni $90^\\circ$ bilan solishtiring.`,
            `Третий угол $${z}^\\circ$; сравните наибольший угол $${mx}^\\circ$ с $90^\\circ$.`,
            `The third angle is $${z}^\\circ$; compare the largest angle, $${mx}^\\circ$, with $90^\\circ$.`,
          ),
        ],
        `1 if Max(${x},${y},180-${x}-${y})<90 else (2 if Max(${x},${y},180-${x}-${y})==90 else 3)`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const x = r.int(2, 6);
        const y = r.int(2 * x, 15);
        const P = 2 * y + x;
        return num(
          T(
            `Teng yonli uchburchakning ikki tomoni $${x}$ sm va $${y}$ sm. Uning perimetrini toping (sm).`,
            `Две стороны равнобедренного треугольника равны $${x}$ см и $${y}$ см. Найдите его периметр (в см).`,
            `Two sides of an isosceles triangle are $${x}$ cm and $${y}$ cm. Find its perimeter (in cm).`,
          ),
          P,
          [
            T(
              `Agar yon tomonlar $${x}$ sm bo'lsa: $${x}+${x}=${2 * x}\\le ${y}$ — bunday uchburchak bo'lmaydi.`,
              `Если боковые стороны по $${x}$ см: $${x}+${x}=${2 * x}\\le ${y}$ — такого треугольника нет.`,
              `If the legs were $${x}$ cm: $${x}+${x}=${2 * x}\\le ${y}$ — no such triangle exists.`,
            ),
            T(
              `Demak, tomonlar $${y}, ${y}, ${x}$: $P=${y}+${y}+${x}=${P}$ sm.`,
              `Значит, стороны $${y}, ${y}, ${x}$: $P=${y}+${y}+${x}=${P}$ см.`,
              `So the sides are $${y}, ${y}, ${x}$: $P=${y}+${y}+${x}=${P}$ cm.`,
            ),
          ],
          [
            T(
              `Ikki variant: teng tomonlar $${x}$ sm yoki $${y}$ sm.`,
              `Два варианта: равные стороны по $${x}$ см или по $${y}$ см.`,
              `Two options: the equal sides are $${x}$ cm each or $${y}$ cm each.`,
            ),
            T(
              `Har bir tomon qolgan ikkitasining yig'indisidan kichik: $${x}+${x}$ ni $${y}$ bilan solishtiring.`,
              `Каждая сторона меньше суммы двух других: сравните $${x}+${x}$ с $${y}$.`,
              `Each side is less than the sum of the other two: compare $${x}+${x}$ with $${y}$.`,
            ),
            T(
              `$${x}+${x}=${2 * x}\\le ${y}$ — demak teng tomonlar $${y}$ sm, uchinchisi $${x}$ sm.`,
              `$${x}+${x}=${2 * x}\\le ${y}$ — значит, равные стороны по $${y}$ см, третья $${x}$ см.`,
              `$${x}+${x}=${2 * x}\\le ${y}$ — so the equal sides are $${y}$ cm and the third is $${x}$ cm.`,
            ),
          ],
          `2*${y}+${x}`,
        );
      }
      const L = r.int(5, 25);
      const b = r.int(2, 2 * L - 2);
      const P = 2 * L + b;
      return num(
        T(
          `Teng yonli uchburchakning perimetri $${P}$ sm, asosi $${b}$ sm. Yon tomonini toping (sm).`,
          `Периметр равнобедренного треугольника $${P}$ см, основание $${b}$ см. Найдите боковую сторону (в см).`,
          `An isosceles triangle has perimeter $${P}$ cm and base $${b}$ cm. Find the length of a leg (in cm).`,
        ),
        L,
        [
          T(
            `Ikki yon tomon birgalikda: $${P}-${b}=${P - b}$ sm.`,
            `Две боковые стороны вместе: $${P}-${b}=${P - b}$ см.`,
            `The two legs together: $${P}-${b}=${P - b}$ cm.`,
          ),
          T(
            `Bitta yon tomon: $${P - b}:2=${L}$ sm.`,
            `Одна боковая сторона: $${P - b}:2=${L}$ см.`,
            `One leg: $${P - b}\\div 2=${L}$ cm.`,
          ),
        ],
        [
          T(
            `Teng yonli uchburchakda ikki yon tomon teng: $${P}=2\\cdot\\text{yon tomon}+${b}$.`,
            `В равнобедренном треугольнике боковые стороны равны: $${P}=2\\cdot\\text{бок. сторона}+${b}$.`,
            `In an isosceles triangle the two legs are equal: $${P}=2\\cdot\\text{leg}+${b}$.`,
          ),
          T(
            `Ikki yon tomon birgalikda: $${P}-${b}$ sm.`,
            `Две боковые стороны вместе: $${P}-${b}$ см.`,
            `The two legs together: $${P}-${b}$ cm.`,
          ),
          T(
            `$${P - b}$ ni $2$ ga bo'ling.`,
            `Разделите $${P - b}$ на $2$.`,
            `Divide $${P - b}$ by $2$.`,
          ),
        ],
        `(${P}-${b})/2`,
      );
    },
  },
};

const circle: SkillDef = {
  id: 'g4-circle',
  title: T(
    'Aylana va doira, radius va diametr',
    'Окружность и круг, радиус и диаметр',
    'Circles: radius and diameter',
  ),
  theory: T(
    "Aylana — markazdan bir xil masofada yotgan nuqtalar chizig'i; doira — aylana va uning ichidagi qism. Aylanani sirkul bilan chizamiz. Radius $r$ — markazni aylananing nuqtasi bilan tutashtiruvchi kesma. Diametr $d$ — markazdan o'tib, aylananing ikki nuqtasini tutashtiruvchi kesma; u ikki radiusga teng: $d=2r$, $r=d:2$. Masalan, $r=7$ sm bo'lsa, $d=14$ sm; $d=18$ sm bo'lsa, $r=9$ sm. Kvadrat ichiga chizilgan, uning tomonlariga tegib turuvchi doiraning diametri kvadrat tomoniga teng. Bir qatorda tegib turgan $n$ ta bir xil doira $n$ ta diametr uzunligini egallaydi. Tipik xato: radius bilan diametrni adashtirish — diametr har doim radiusdan $2$ marta uzun.",
    'Окружность — линия из точек, находящихся на одинаковом расстоянии от центра; круг — окружность вместе с внутренней частью. Окружность чертят циркулем. Радиус $r$ — отрезок, соединяющий центр с точкой окружности. Диаметр $d$ — отрезок, проходящий через центр и соединяющий две точки окружности; он равен двум радиусам: $d=2r$, $r=d:2$. Например, при $r=7$ см $d=14$ см; при $d=18$ см $r=9$ см. Диаметр круга, вписанного в квадрат (касающегося его сторон), равен стороне квадрата. $n$ одинаковых кругов в ряд, касающихся друг друга, занимают $n$ диаметров. Типичная ошибка: путать радиус и диаметр — диаметр всегда в $2$ раза длиннее радиуса.',
    'A circle is the line of points at the same distance from the centre; a disc is the circle together with its inside. Circles are drawn with compasses. The radius $r$ joins the centre to a point of the circle. The diameter $d$ passes through the centre and joins two points of the circle; it equals two radii: $d=2r$, $r=d\\div 2$. For example, if $r=7$ cm then $d=14$ cm; if $d=18$ cm then $r=9$ cm. A circle drawn inside a square touching all its sides has diameter equal to the side of the square. $n$ equal circles touching in a row take up $n$ diameters. Typical mistake: mixing up radius and diameter — the diameter is always twice the radius.',
  ),
  templates: {
    easy: (r) => {
      const rad = r.int(2, 40);
      if (r.int(0, 1) === 0) {
        return num(
          T(
            `Aylananing radiusi $${rad}$ sm. Diametrini toping (sm).`,
            `Радиус окружности $${rad}$ см. Найдите диаметр (в см).`,
            `The radius of a circle is $${rad}$ cm. Find the diameter (in cm).`,
          ),
          2 * rad,
          [
            T(
              'Diametr ikki radiusga teng: $d=2r$.',
              'Диаметр равен двум радиусам: $d=2r$.',
              'The diameter is two radii: $d=2r$.',
            ),
            S(`$d=2\\cdot ${rad}=${2 * rad}$`),
          ],
          [
            T(
              "Diametr markazdan o'tadi.",
              'Диаметр проходит через центр.',
              'The diameter passes through the centre.',
            ),
            T(
              'Diametrda nechta radius bor?',
              'Сколько радиусов в диаметре?',
              'How many radii fit in a diameter?',
            ),
            S(`$2\\cdot ${rad}$`),
          ],
          `2*${rad}`,
        );
      }
      return num(
        T(
          `Doiraning diametri $${2 * rad}$ sm. Radiusini toping (sm).`,
          `Диаметр круга $${2 * rad}$ см. Найдите радиус (в см).`,
          `The diameter of a disc is $${2 * rad}$ cm. Find the radius (in cm).`,
        ),
        rad,
        [
          T(
            'Radius diametrning yarmi: $r=d:2$.',
            'Радиус — половина диаметра: $r=d:2$.',
            'The radius is half the diameter: $r=d\\div 2$.',
          ),
          T(`$r=${2 * rad}:2=${rad}$`, `$r=${2 * rad}:2=${rad}$`, `$r=${2 * rad}\\div 2=${rad}$`),
        ],
        [
          T(
            'Radius diametrdan uzunmi yoki qisqami?',
            'Радиус длиннее или короче диаметра?',
            'Is the radius longer or shorter than the diameter?',
          ),
          T(
            "Diametrni $2$ ga bo'ling.",
            'Разделите диаметр на $2$.',
            'Divide the diameter by $2$.',
          ),
          T(`$${2 * rad}:2$`, `$${2 * rad}:2$`, `$${2 * rad}\\div 2$`),
        ],
        `${2 * rad}/2`,
      );
    },
    medium: (r) => {
      const mode = r.pick(['row', 'rowBack', 'touch'] as const);
      if (mode === 'touch') {
        const a = r.int(2, 15);
        const b = r.int(2, 15);
        return num(
          T(
            `Radiuslari $${a}$ sm va $${b}$ sm bo'lgan ikki aylana tashqi tomondan bir-biriga tegib turibdi. Markazlari orasidagi masofani toping (sm).`,
            `Две окружности с радиусами $${a}$ см и $${b}$ см касаются друг друга снаружи. Найдите расстояние между их центрами (в см).`,
            `Two circles with radii $${a}$ cm and $${b}$ cm touch each other from outside. Find the distance between their centres (in cm).`,
          ),
          a + b,
          [
            T(
              "Markazlarni tutashtiruvchi kesma tegish nuqtasidan o'tadi va ikki radiusdan iborat.",
              'Отрезок между центрами проходит через точку касания и состоит из двух радиусов.',
              'The segment joining the centres passes through the touching point and consists of two radii.',
            ),
            S(`$${a}+${b}=${a + b}$`),
          ],
          [
            T(
              'Rasm chizing: ikki doira bir nuqtada tegadi.',
              'Сделайте рисунок: два круга касаются в одной точке.',
              'Draw a picture: two circles touch at one point.',
            ),
            T(
              'Birinchi markazdan tegish nuqtasigacha — bir radius, undan ikkinchi markazgacha — ikkinchi radius.',
              'От первого центра до точки касания — один радиус, оттуда до второго центра — другой.',
              'From the first centre to the touching point is one radius, from there to the second centre is the other.',
            ),
            T("Radiuslarni qo'shing.", 'Сложите радиусы.', 'Add the radii.'),
          ],
          `${a}+${b}`,
        );
      }
      const n = r.int(2, 6);
      const rad = r.int(2, 12);
      const len = 2 * n * rad;
      const back = mode === 'rowBack';
      return num(
        back
          ? T(
              `$${n}$ ta bir xil doira bir qatorga bir-biriga tegib terilgan. Qator uzunligi $${len}$ sm. Har bir doiraning radiusini toping (sm).`,
              `$${n}$ одинаковых кругов выложили в ряд вплотную друг к другу. Длина ряда $${len}$ см. Найдите радиус каждого круга (в см).`,
              `$${n}$ equal discs are laid in a row, touching each other. The row is $${len}$ cm long. Find the radius of each disc (in cm).`,
            )
          : T(
              `Radiusi $${rad}$ sm bo'lgan $${n}$ ta bir xil doira bir qatorga bir-biriga tegib terilgan. Qator uzunligini toping (sm).`,
              `$${n}$ одинаковых кругов радиусом $${rad}$ см выложили в ряд вплотную друг к другу. Найдите длину ряда (в см).`,
              `$${n}$ equal discs of radius $${rad}$ cm are laid in a row, touching each other. Find the length of the row (in cm).`,
            ),
        back ? rad : len,
        back
          ? [
              T(
                `Bitta doiraning diametri: $${len}:${n}=${2 * rad}$ sm.`,
                `Диаметр одного круга: $${len}:${n}=${2 * rad}$ см.`,
                `Diameter of one disc: $${len}\\div ${n}=${2 * rad}$ cm.`,
              ),
              T(
                `Radius: $${2 * rad}:2=${rad}$ sm.`,
                `Радиус: $${2 * rad}:2=${rad}$ см.`,
                `Radius: $${2 * rad}\\div 2=${rad}$ cm.`,
              ),
            ]
          : [
              T(
                `Bitta doiraning diametri: $2\\cdot ${rad}=${2 * rad}$ sm.`,
                `Диаметр одного круга: $2\\cdot ${rad}=${2 * rad}$ см.`,
                `Diameter of one disc: $2\\cdot ${rad}=${2 * rad}$ cm.`,
              ),
              T(
                `Qator — $${n}$ ta diametr: $${n}\\cdot ${2 * rad}=${len}$ sm.`,
                `Ряд — это $${n}$ диаметров: $${n}\\cdot ${2 * rad}=${len}$ см.`,
                `The row is $${n}$ diameters: $${n}\\cdot ${2 * rad}=${len}$ cm.`,
              ),
            ],
        [
          T(
            `Qator bo'ylab $${n}$ ta doiraning har biri qancha joy egallaydi?`,
            `Сколько места вдоль ряда занимает каждый из $${n}$ кругов?`,
            `How much room along the row does each of the $${n}$ discs take?`,
          ),
          back
            ? T(
                `Har bir doira bitta diametr egallaydi: $${len}$ sm — bu $${n}$ ta diametr.`,
                `Каждый круг занимает один диаметр: $${len}$ см — это $${n}$ диаметров.`,
                `Each disc takes up one diameter: $${len}$ cm is $${n}$ diameters.`,
              )
            : T(
                `Har bir doira bitta diametr egallaydi: diametr $2\\cdot ${rad}$ sm.`,
                `Каждый круг занимает один диаметр: диаметр $2\\cdot ${rad}$ см.`,
                `Each disc takes up one diameter: the diameter is $2\\cdot ${rad}$ cm.`,
              ),
          back
            ? T(
                `Uzunlikni $${n}$ ga, keyin $2$ ga bo'ling.`,
                `Разделите длину на $${n}$, потом на $2$.`,
                `Divide the length by $${n}$, then by $2$.`,
              )
            : T(
                `Diametrni $${n}$ ga ko'paytiring.`,
                `Умножьте диаметр на $${n}$.`,
                `Multiply the diameter by $${n}$.`,
              ),
        ],
        back ? `${len}/(2*${n})` : `2*${rad}*${n}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const rad = r.int(2, 15);
        const P = 8 * rad;
        return num(
          T(
            `Kvadrat ichiga uning to'rtala tomoniga tegib turuvchi doira chizilgan. Kvadratning perimetri $${P}$ sm. Doiraning radiusini toping (sm).`,
            `В квадрат вписан круг, касающийся всех четырёх его сторон. Периметр квадрата $${P}$ см. Найдите радиус круга (в см).`,
            `A disc is drawn inside a square touching all four sides. The perimeter of the square is $${P}$ cm. Find the radius of the disc (in cm).`,
          ),
          rad,
          [
            T(
              `Kvadrat tomoni: $${P}:4=${2 * rad}$ sm — bu doiraning diametri.`,
              `Сторона квадрата: $${P}:4=${2 * rad}$ см — это диаметр круга.`,
              `Side of the square: $${P}\\div 4=${2 * rad}$ cm — this is the diameter of the disc.`,
            ),
            T(
              `Radius: $${2 * rad}:2=${rad}$ sm.`,
              `Радиус: $${2 * rad}:2=${rad}$ см.`,
              `Radius: $${2 * rad}\\div 2=${rad}$ cm.`,
            ),
          ],
          [
            T(
              `Kvadratning tomonini toping: perimetr $${P}$ sm — to'rtta teng tomon.`,
              `Найдите сторону квадрата: периметр $${P}$ см — это четыре равные стороны.`,
              `Find the side of the square: the perimeter $${P}$ cm is four equal sides.`,
            ),
            T(
              'Doira qarama-qarshi tomonlarga tegadi — demak, diametr kvadrat tomoniga teng.',
              'Круг касается противоположных сторон — значит, диаметр равен стороне квадрата.',
              'The disc touches opposite sides, so its diameter equals the side of the square.',
            ),
            T(
              "Diametrni $2$ ga bo'ling.",
              'Разделите диаметр на $2$.',
              'Divide the diameter by $2$.',
            ),
          ],
          `${P}/8`,
        );
      }
      const n = r.int(2, 4);
      const rad = r.int(2, 9);
      const w = 2 * n * rad;
      const h = 2 * rad;
      const P = 2 * (w + h);
      return num(
        T(
          `To'g'ri to'rtburchak ichiga radiusi $${rad}$ sm bo'lgan $${n}$ ta doira bir qatorda joylashgan: ular bir-biriga va to'rtburchak tomonlariga tegib turibdi. To'rtburchakning perimetrini toping (sm).`,
          `В прямоугольник в один ряд уложены $${n}$ круга радиусом $${rad}$ см; они касаются друг друга и сторон прямоугольника. Найдите периметр прямоугольника (в см).`,
          `$${n}$ discs of radius $${rad}$ cm fit in a row inside a rectangle, touching each other and the sides of the rectangle. Find the perimeter of the rectangle (in cm).`,
        ),
        P,
        [
          T(
            `Uzunligi: $${n}$ ta diametr $=${n}\\cdot ${2 * rad}=${w}$ sm; eni: bitta diametr $=${h}$ sm.`,
            `Длина: $${n}$ диаметра $=${n}\\cdot ${2 * rad}=${w}$ см; ширина: один диаметр $=${h}$ см.`,
            `Length: $${n}$ diameters $=${n}\\cdot ${2 * rad}=${w}$ cm; width: one diameter $=${h}$ cm.`,
          ),
          T(
            `$P=2\\cdot(${w}+${h})=${P}$ sm.`,
            `$P=2\\cdot(${w}+${h})=${P}$ см.`,
            `$P=2\\cdot(${w}+${h})=${P}$ cm.`,
          ),
        ],
        [
          T(
            `Radiusi $${rad}$ sm bo'lgan doiraning diametri qancha?`,
            `Чему равен диаметр круга радиусом $${rad}$ см?`,
            `What is the diameter of a disc of radius $${rad}$ cm?`,
          ),
          T(
            `To'rtburchakning uzunligi — $${n}$ ta diametr, eni — bitta diametr.`,
            `Длина прямоугольника — $${n}$ диаметра, ширина — один диаметр.`,
            `The length of the rectangle is $${n}$ diameters, the width is one diameter.`,
          ),
          T(
            'Perimetr: $P=2\\cdot(\\text{uzunlik}+\\text{en})$.',
            'Периметр: $P=2\\cdot(\\text{длина}+\\text{ширина})$.',
            'Perimeter: $P=2\\cdot(\\text{length}+\\text{width})$.',
          ),
        ],
        `2*(2*${n}*${rad}+2*${rad})`,
      );
    },
  },
};

type Solid = {
  uz: string;
  ru: string;
  en: string;
  f: number;
  e: number;
  v: number;
  fv: string;
  ev: string;
  vv: string;
};
const SOLIDS: Solid[] = [
  { uz: 'kub', ru: 'куба', en: 'a cube', f: 6, e: 12, v: 8, fv: '4+2', ev: '3*4', vv: '2*4' },
  {
    uz: "to'g'ri burchakli parallelepiped",
    ru: 'прямоугольного параллелепипеда',
    en: 'a rectangular box',
    f: 6,
    e: 12,
    v: 8,
    fv: '4+2',
    ev: '3*4',
    vv: '2*4',
  },
  {
    uz: 'uchburchakli piramida',
    ru: 'треугольной пирамиды',
    en: 'a triangular pyramid',
    f: 4,
    e: 6,
    v: 4,
    fv: '3+1',
    ev: '2*3',
    vv: '3+1',
  },
  {
    uz: "to'rtburchakli piramida",
    ru: 'четырёхугольной пирамиды',
    en: 'a square-based pyramid',
    f: 5,
    e: 8,
    v: 5,
    fv: '4+1',
    ev: '2*4',
    vv: '4+1',
  },
];

const solids: SkillDef = {
  id: 'g4-solids',
  title: T(
    'Kub, parallelepiped, piramida',
    'Куб, параллелепипед, пирамида',
    'Cubes, boxes and pyramids',
  ),
  theory: T(
    "Fazoviy shakllar yoqlar (tekis sirtlar), qirralar (yoqlar tutashgan chiziqlar) va uchlardan (qirralar uchrashgan nuqtalar) iborat. To'g'ri burchakli parallelepiped (quti, g'isht): $6$ ta yoq — to'g'ri to'rtburchaklar, $12$ ta qirra, $8$ ta uch. Kub — hamma qirralari teng parallelepiped, yoqlari $6$ ta teng kvadrat. Piramidaning asosi ko'pburchak, yon yoqlari uchburchaklar: to'rtburchakli piramidada $5$ yoq, $8$ qirra, $5$ uch. Kubning qirralari uzunliklari yig'indisi $12a$: $a=5$ sm bo'lsa, $60$ sm. Parallelepipedniki $4\\cdot(a+b+c)$. Hajmi — undagi birlik kublar soni: $3\\times4\\times2$ quti $3\\cdot4\\cdot2=24$ ta kubdan iborat. Tipik xato: kubning yoqlarini $4$ ta deb sanash — pastki va ustki yoqlarni ham hisoblang.",
    'Пространственные фигуры состоят из граней (плоских поверхностей), рёбер (линий, где сходятся грани) и вершин (точек, где сходятся рёбра). Прямоугольный параллелепипед (коробка, кирпич): $6$ граней — прямоугольники, $12$ рёбер, $8$ вершин. Куб — параллелепипед с равными рёбрами, его грани — $6$ равных квадратов. Основание пирамиды — многоугольник, боковые грани — треугольники: у четырёхугольной пирамиды $5$ граней, $8$ рёбер, $5$ вершин. Сумма длин рёбер куба $12a$: при $a=5$ см это $60$ см. У параллелепипеда — $4\\cdot(a+b+c)$. Объём — число единичных кубиков: коробка $3\\times4\\times2$ состоит из $3\\cdot4\\cdot2=24$ кубиков. Типичная ошибка: считать у куба $4$ грани — не забудьте верхнюю и нижнюю.',
    'Solid shapes have faces (flat surfaces), edges (lines where faces meet) and vertices (points where edges meet). A rectangular box (cuboid, like a brick): $6$ rectangular faces, $12$ edges, $8$ vertices. A cube is a box with all edges equal; its faces are $6$ equal squares. A pyramid has a polygon base and triangular side faces: a square-based pyramid has $5$ faces, $8$ edges and $5$ vertices. The total edge length of a cube is $12a$: for $a=5$ cm it is $60$ cm; for a box it is $4\\cdot(a+b+c)$. Volume is the number of unit cubes inside: a $3\\times4\\times2$ box holds $3\\cdot4\\cdot2=24$ cubes. Typical mistake: counting only $4$ faces of a cube — remember the top and the bottom.',
  ),
  templates: {
    easy: (r) => {
      const s = r.pick(SOLIDS);
      const what = r.pick(['f', 'e', 'v'] as const);
      const W = {
        f: ["yog'i", 'граней', 'faces'],
        e: ['qirrasi', 'рёбер', 'edges'],
        v: ['uchi', 'вершин', 'vertices'],
      }[what];
      const val = s[what];
      const ver = { f: s.fv, e: s.ev, v: s.vv }[what];
      return num(
        T(
          `${s.uz[0]!.toUpperCase()}${s.uz.slice(1)}ning nechta ${W[0]} bor?`,
          `Сколько ${W[1]} у ${s.ru}?`,
          `How many ${W[2]} does ${s.en} have?`,
        ),
        val,
        [
          what === 'f'
            ? s.f === 6
              ? T(
                  'Yon tomondan $4$ ta yoq, yana ustki va pastki yoq.',
                  'Четыре боковые грани, плюс верхняя и нижняя.',
                  'Four side faces, plus the top and the bottom.',
                )
              : T(
                  `Asos — $1$ ta yoq, yon yoqlar — $${s.f - 1}$ ta uchburchak.`,
                  `Основание — $1$ грань, боковых граней-треугольников — $${s.f - 1}$.`,
                  `The base is $1$ face, plus $${s.f - 1}$ triangular side faces.`,
                )
            : what === 'e'
              ? s.e === 12
                ? T(
                    'Pastda $4$ ta, tepada $4$ ta, tik $4$ ta qirra.',
                    '$4$ ребра внизу, $4$ вверху и $4$ вертикальных.',
                    '$4$ edges at the bottom, $4$ at the top and $4$ upright ones.',
                  )
                : T(
                    `Asosda $${s.e / 2}$ ta qirra va uchga boruvchi $${s.e / 2}$ ta qirra.`,
                    `$${s.e / 2}$ рёбер в основании и $${s.e / 2}$ рёбер, идущих к вершине.`,
                    `$${s.e / 2}$ edges in the base and $${s.e / 2}$ edges going up to the apex.`,
                  )
              : s.v === 8
                ? T(
                    'Pastda $4$ ta va tepada $4$ ta uch.',
                    '$4$ вершины внизу и $4$ вверху.',
                    '$4$ vertices at the bottom and $4$ at the top.',
                  )
                : T(
                    `Asosda $${s.v - 1}$ ta uch va tepada bitta uch.`,
                    `$${s.v - 1}$ вершин в основании и одна наверху.`,
                    `$${s.v - 1}$ vertices in the base and one at the top.`,
                  ),
          S(`$${ver.replace('*', '\\cdot ')}=${val}$`),
        ],
        [
          T(
            `${s.uz[0]!.toUpperCase()}${s.uz.slice(1)}ni tasavvur qiling yoki chizing.`,
            `Представьте модель ${s.ru} или нарисуйте её.`,
            `Imagine or sketch ${s.en}.`,
          ),
          T(
            `Avval pastdagi ${{ f: 'yoqlarni', e: 'qirralarni', v: 'uchlarni' }[what]}, keyin yuqoridagilarini sanang.`,
            `Посчитайте сначала ${{ f: 'грани', e: 'рёбра', v: 'вершины' }[what]} внизу, потом вверху.`,
            `Count the ${W[2]} at the bottom first, then those above.`,
          ),
          T(
            `Hech bir ${{ f: 'yoqni', e: 'qirrani', v: 'uchni' }[what]} ikki marta sanamang.`,
            `Не считайте ${{ f: 'грань', e: 'ребро', v: 'вершину' }[what]} дважды.`,
            `Do not count any of the ${W[2]} twice.`,
          ),
        ],
        ver,
      );
    },
    medium: (r) => {
      const mode = r.pick(['cube', 'box', 'wire'] as const);
      if (mode === 'box') {
        const a = r.int(2, 15);
        const b = r.int(2, 15);
        const c = r.int(2, 15);
        const L = 4 * (a + b + c);
        return num(
          T(
            `To'g'ri burchakli parallelepipedning o'lchamlari $${a}$ sm, $${b}$ sm va $${c}$ sm. Barcha qirralari uzunliklarining yig'indisini toping (sm).`,
            `Измерения прямоугольного параллелепипеда $${a}$ см, $${b}$ см и $${c}$ см. Найдите сумму длин всех его рёбер (в см).`,
            `A rectangular box measures $${a}$ cm by $${b}$ cm by $${c}$ cm. Find the total length of all its edges (in cm).`,
          ),
          L,
          [
            T(
              `Har bir o'lchamdan $4$ tadan qirra bor: $4\\cdot(${a}+${b}+${c})$.`,
              `Рёбер каждой длины по $4$: $4\\cdot(${a}+${b}+${c})$.`,
              `There are $4$ edges of each length: $4\\cdot(${a}+${b}+${c})$.`,
            ),
            S(`$=4\\cdot ${a + b + c}=${L}$`),
          ],
          [
            T(
              'Parallelepipedda nechta qirra bor?',
              'Сколько рёбер у параллелепипеда?',
              'How many edges does a box have?',
            ),
            T(
              "$12$ ta qirra uchta guruhga bo'linadi, har birida $4$ ta teng qirra.",
              '$12$ рёбер делятся на три группы по $4$ равных.',
              'The $12$ edges form three groups of $4$ equal edges.',
            ),
            S(`$4\\cdot(${a}+${b}+${c})$`),
          ],
          `4*(${a}+${b}+${c})`,
        );
      }
      const a = r.int(2, 25);
      const back = mode === 'wire';
      return num(
        back
          ? T(
              `Uzunligi $${12 * a}$ sm bo'lgan simdan kub karkasi yasaldi (sim to'liq ishlatildi). Kubning qirrasi necha santimetr?`,
              `Из проволоки длиной $${12 * a}$ см сделали каркас куба (вся проволока ушла). Найдите ребро куба (в см).`,
              `A cube frame was made from $${12 * a}$ cm of wire (all of it was used). How long is an edge of the cube (in cm)?`,
            )
          : T(
              `Kubning qirrasi $${a}$ sm. Barcha qirralari uzunliklarining yig'indisini toping (sm).`,
              `Ребро куба $${a}$ см. Найдите сумму длин всех его рёбер (в см).`,
              `The edge of a cube is $${a}$ cm. Find the total length of all its edges (in cm).`,
            ),
        back ? a : 12 * a,
        [
          T(
            'Kubda $12$ ta teng qirra bor.',
            'У куба $12$ равных рёбер.',
            'A cube has $12$ equal edges.',
          ),
          back
            ? T(`$${12 * a}:12=${a}$`, `$${12 * a}:12=${a}$`, `$${12 * a}\\div 12=${a}$`)
            : S(`$12\\cdot ${a}=${12 * a}$`),
        ],
        [
          T(
            `Kubning nechta qirrasi bor? ${back ? `Sim uzunligi $${12 * a}$ sm ularning hammasiga ketdi.` : `Har biri $${a}$ sm.`}`,
            `Сколько рёбер у куба? ${back ? `На все они ушло $${12 * a}$ см проволоки.` : `Каждое по $${a}$ см.`}`,
            `How many edges does a cube have? ${back ? `All of them used $${12 * a}$ cm of wire.` : `Each is $${a}$ cm.`}`,
          ),
          T(
            'Hamma qirralari bir xil uzunlikda.',
            'Все рёбра одинаковой длины.',
            'All edges have the same length.',
          ),
          back
            ? T(
                "Sim uzunligini $12$ ga bo'ling.",
                'Разделите длину проволоки на $12$.',
                'Divide the wire length by $12$.',
              )
            : T(
                `$${a}$ ni $12$ ga ko'paytiring.`,
                `Умножьте $${a}$ на $12$.`,
                `Multiply $${a}$ by $12$.`,
              ),
        ],
        back ? `${12 * a}/12` : `12*${a}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 2) === 0) {
        const a = r.int(2, 9);
        const b = r.int(2, 9);
        const c = r.int(2, 6);
        return num(
          T(
            `Uzunligi $${a}$, eni $${b}$, balandligi $${c}$ ta birlik kubdan iborat quti birlik kublardan terildi. Nechta kub ishlatilgan?`,
            `Из единичных кубиков сложили коробку: длина — $${a}$ кубиков, ширина — $${b}$, высота — $${c}$. Сколько кубиков использовано?`,
            `A box is built from unit cubes: $${a}$ cubes long, $${b}$ wide and $${c}$ high. How many cubes are used?`,
          ),
          a * b * c,
          [
            T(
              `Bitta qatlamda: $${a}\\cdot ${b}=${a * b}$ ta kub.`,
              `В одном слое: $${a}\\cdot ${b}=${a * b}$ кубиков.`,
              `One layer: $${a}\\cdot ${b}=${a * b}$ cubes.`,
            ),
            T(
              `$${c}$ ta qatlam: $${a * b}\\cdot ${c}=${a * b * c}$.`,
              `$${c}$ слоя(ёв): $${a * b}\\cdot ${c}=${a * b * c}$.`,
              `$${c}$ layers: $${a * b}\\cdot ${c}=${a * b * c}$.`,
            ),
          ],
          [
            T(
              'Avval pastki qatlamdagi kublarni sanang.',
              'Сначала посчитайте кубики в нижнем слое.',
              'First count the cubes in the bottom layer.',
            ),
            T(
              "Qatlam — to'g'ri to'rtburchak: uzunlik · en.",
              'Слой — прямоугольник: длина · ширина.',
              'A layer is a rectangle: length · width.',
            ),
            T(
              "Qatlamlar soniga ko'paytiring.",
              'Умножьте на число слоёв.',
              'Multiply by the number of layers.',
            ),
          ],
          `${a}*${b}*${c}`,
        );
      }
      const n = r.int(3, 6);
      const k = r.pick([3, 2, 1, 0] as const);
      const m = n - 2;
      const val = k === 3 ? 8 : k === 2 ? 12 * m : k === 1 ? 6 * m * m : m * m * m;
      const ver =
        k === 3 ? '8' : k === 2 ? `12*(${n}-2)` : k === 1 ? `6*(${n}-2)**2` : `(${n}-2)**3`;
      const ask = {
        3: ['rosa uch tomoni', 'ровно с трёх сторон', 'on exactly three faces'],
        2: ['rosa ikki tomoni', 'ровно с двух сторон', 'on exactly two faces'],
        1: ['rosa bir tomoni', 'ровно с одной стороны', 'on exactly one face'],
        0: ['birorta ham tomoni', 'ни с одной стороны', 'on no face at all'],
      }[k];
      const why =
        k === 3
          ? T(
              "Uch tomoni bo'yalganlar — burchaklardagi kubchalar, kubda $8$ ta uch bor.",
              'С трёх сторон окрашены угловые кубики, а вершин у куба $8$.',
              'Three painted faces: the corner cubes, and a cube has $8$ corners.',
            )
          : k === 2
            ? T(
                `Ikki tomoni bo'yalganlar qirralarda, burchaklardan tashqari: har qirrada $${n}-2=${m}$ ta, qirralar $12$ ta.`,
                `С двух сторон — кубики на рёбрах, кроме угловых: на каждом ребре $${n}-2=${m}$, рёбер $12$.`,
                `Two painted faces: cubes along the edges, not corners — $${n}-2=${m}$ per edge, $12$ edges.`,
              )
            : k === 1
              ? T(
                  `Bir tomoni bo'yalganlar har bir yoqning o'rtasida: $${m}\\cdot ${m}=${m * m}$ ta, yoqlar $6$ ta.`,
                  `С одной стороны — кубики в середине каждой грани: $${m}\\cdot ${m}=${m * m}$, граней $6$.`,
                  `One painted face: the middle of each face, $${m}\\cdot ${m}=${m * m}$ cubes, and $6$ faces.`,
                )
              : T(
                  `Bo'yalmaganlar ichki kubni tashkil qiladi: o'lchami $${m}\\times${m}\\times${m}$.`,
                  `Неокрашенные образуют внутренний куб размером $${m}\\times${m}\\times${m}$.`,
                  `Unpainted cubes form an inner cube of size $${m}\\times${m}\\times${m}$.`,
                );
      return num(
        T(
          `$${n}\\times${n}\\times${n}$ o'lchamli kub birlik kubchalardan yig'ilib, tashqi tomondan to'liq bo'yaldi. Nechta kubchaning ${ask[0]} bo'yalgan${k === 0 ? ' emas' : ''}?`,
          `Куб $${n}\\times${n}\\times${n}$ сложили из единичных кубиков и целиком покрасили снаружи. Сколько кубиков окрашено ${ask[1]}?`,
          `A $${n}\\times${n}\\times${n}$ cube built from unit cubes is painted all over the outside. How many small cubes are painted ${ask[2]}?`,
        ),
        val,
        [why, S(`$${ver.replace(/\*\*/g, '^').replace(/\*/g, '\\cdot ')}=${val}$`)],
        [
          T(
            "Kubchalar qayerda turganiga qarab bo'yalgan tomonlar soni farq qiladi: burchak, qirra, yoq o'rtasi, ichki qism.",
            'Число окрашенных граней зависит от места кубика: угол, ребро, середина грани, внутри.',
            'The number of painted faces depends on where a cube sits: corner, edge, middle of a face, inside.',
          ),
          T(
            `Har bir qirrada burchaklarni olib tashlasak, $${n}-2=${m}$ ta kubcha qoladi.`,
            `На каждом ребре без угловых остаётся $${n}-2=${m}$ кубиков.`,
            `Removing the corners leaves $${n}-2=${m}$ cubes on each edge.`,
          ),
          k === 3
            ? T(
                'Kubning uchlarini sanang.',
                'Посчитайте вершины куба.',
                'Count the corners of the cube.',
              )
            : k === 2
              ? T(
                  `$${m}$ ni qirralar soniga ko'paytiring.`,
                  `Умножьте $${m}$ на число рёбер.`,
                  `Multiply $${m}$ by the number of edges.`,
                )
              : k === 1
                ? T(
                    `$${m}\\cdot ${m}$ ni yoqlar soniga ko'paytiring.`,
                    `Умножьте $${m}\\cdot ${m}$ на число граней.`,
                    `Multiply $${m}\\cdot ${m}$ by the number of faces.`,
                  )
                : T(
                    `Ichki kub: $${m}\\cdot ${m}\\cdot ${m}$.`,
                    `Внутренний куб: $${m}\\cdot ${m}\\cdot ${m}$.`,
                    `Inner cube: $${m}\\cdot ${m}\\cdot ${m}$.`,
                  ),
        ],
        ver,
      );
    },
  },
};

const fractionsCompare: SkillDef = {
  id: 'g4-fractions-compare',
  title: T(
    "Kasrlarni taqqoslash, bir xil maxrajli kasrlarni qo'shish",
    'Сравнение дробей, сложение дробей с одинаковыми знаменателями',
    'Comparing fractions, adding like fractions',
  ),
  theory: T(
    "Kasr $\\frac{a}{b}$ da $b$ — maxraj (butun nechta teng bo'lakka bo'lingan), $a$ — surat (nechta bo'lak olingan). Maxrajlari bir xil kasrlardan surati kattasi katta: $\\frac{5}{8}>\\frac{3}{8}$. Suratlari bir xil kasrlardan maxraji kichigi katta: $\\frac{2}{5}>\\frac{2}{7}$, chunki beshdan bir bo'lak yettidan bir bo'lakdan katta. Bir xil maxrajli kasrlarni qo'shish va ayirishda suratlar qo'shiladi (ayiriladi), maxraj o'zgarmaydi: $\\frac{2}{9}+\\frac{5}{9}=\\frac{7}{9}$, $\\frac{7}{9}-\\frac{4}{9}=\\frac{3}{9}$. Butun $1=\\frac{9}{9}$. Tipik xato: maxrajlarni ham qo'shish ($\\frac{2}{9}+\\frac{5}{9}\\ne\\frac{7}{18}$).",
    'В дроби $\\frac{a}{b}$ число $b$ — знаменатель (на сколько равных частей разделили целое), $a$ — числитель (сколько частей взяли). Из дробей с одинаковыми знаменателями больше та, у которой больше числитель: $\\frac{5}{8}>\\frac{3}{8}$. Из дробей с одинаковыми числителями больше та, у которой меньше знаменатель: $\\frac{2}{5}>\\frac{2}{7}$, ведь пятая часть больше седьмой. При сложении и вычитании дробей с одинаковыми знаменателями числители складывают (вычитают), а знаменатель оставляют: $\\frac{2}{9}+\\frac{5}{9}=\\frac{7}{9}$, $\\frac{7}{9}-\\frac{4}{9}=\\frac{3}{9}$. Целое $1=\\frac{9}{9}$. Типичная ошибка: складывать и знаменатели ($\\frac{2}{9}+\\frac{5}{9}\\ne\\frac{7}{18}$).',
    'In a fraction $\\frac{a}{b}$, $b$ is the denominator (how many equal parts the whole is cut into) and $a$ is the numerator (how many parts are taken). With equal denominators, the larger numerator gives the larger fraction: $\\frac{5}{8}>\\frac{3}{8}$. With equal numerators, the smaller denominator gives the larger fraction: $\\frac{2}{5}>\\frac{2}{7}$, because a fifth is bigger than a seventh. To add or subtract like fractions, add (subtract) the numerators and keep the denominator: $\\frac{2}{9}+\\frac{5}{9}=\\frac{7}{9}$, $\\frac{7}{9}-\\frac{4}{9}=\\frac{3}{9}$. The whole is $1=\\frac{9}{9}$. Typical mistake: adding the denominators too ($\\frac{2}{9}+\\frac{5}{9}\\ne\\frac{7}{18}$).',
  ),
  templates: {
    easy: (r) => {
      const n = r.int(5, 15);
      const add = r.int(0, 1) === 0;
      let a: number;
      let b: number;
      if (add) {
        a = r.int(1, n - 2);
        b = r.int(1, n - 1 - a);
      } else {
        a = r.int(3, n - 1);
        b = r.int(1, a - 1);
      }
      const res = add ? a + b : a - b;
      const op = add ? '+' : '-';
      return num(
        T(
          `Hisoblang: $${fr(a, n)}${op}${fr(b, n)}$ (javobni kasr ko'rinishida yozing)`,
          `Вычислите: $${fr(a, n)}${op}${fr(b, n)}$ (ответ запишите дробью)`,
          `Compute $${fr(a, n)}${op}${fr(b, n)}$ (write the answer as a fraction).`,
        ),
        res / n,
        [
          T(
            `Maxrajlar bir xil, suratlarni ${add ? "qo'shamiz" : 'ayiramiz'}: $${a}${op}${b}=${res}$.`,
            `Знаменатели одинаковые, числители ${add ? 'складываем' : 'вычитаем'}: $${a}${op}${b}=${res}$.`,
            `The denominators match, so ${add ? 'add' : 'subtract'} the numerators: $${a}${op}${b}=${res}$.`,
          ),
          S(`$${fr(a, n)}${op}${fr(b, n)}=${fr(res, n)}$`),
        ],
        [
          T('Maxrajlar bir xilmi?', 'Одинаковы ли знаменатели?', 'Are the denominators the same?'),
          T(
            `Faqat suratlar bilan ishlang, maxraj $${n}$ qoladi.`,
            `Работайте только с числителями, знаменатель $${n}$ остаётся.`,
            `Work with the numerators only; the denominator stays $${n}$.`,
          ),
          S(`$${a}${op}${b}$`),
        ],
        `Rational(${a},${n})${op}Rational(${b},${n})`,
        `${res}/${n}`,
      );
    },
    medium: (r) => {
      const sameDen = r.int(0, 1) === 0;
      const big = r.int(0, 1) === 0;
      let fs: [number, number][];
      if (sameDen) {
        const n = r.int(7, 15);
        fs = r
          .shuffle(Array.from({ length: n - 1 }, (_, i) => i + 1))
          .slice(0, 4)
          .map((a) => [a, n] as [number, number]);
      } else {
        const a = r.int(1, 5);
        fs = r
          .shuffle(Array.from({ length: 10 }, (_, i) => a + 1 + i))
          .slice(0, 4)
          .map((d) => [a, d] as [number, number]);
      }
      const val = (f: [number, number]) => f[0] / f[1];
      const sorted = [...fs].sort((p, q) => val(p) - val(q));
      const best = big ? sorted[3]! : sorted[0]!;
      const others = fs.filter((f) => f !== best);
      const tex = (f: [number, number]) => `$${fr(f[0], f[1])}$`;
      const list = fs.map((f) => fr(f[0], f[1])).join(',\\ ');
      return mc(
        big
          ? T(
              `Eng katta kasrni tanlang: $${list}$`,
              `Выберите наибольшую дробь: $${list}$`,
              `Choose the greatest fraction: $${list}$`,
            )
          : T(
              `Eng kichik kasrni tanlang: $${list}$`,
              `Выберите наименьшую дробь: $${list}$`,
              `Choose the smallest fraction: $${list}$`,
            ),
        tex(best),
        others.map(tex),
        [
          sameDen
            ? T(
                `Maxrajlar bir xil — suratlarni solishtiramiz: ${big ? 'eng katta' : 'eng kichik'} surat $${best[0]}$.`,
                `Знаменатели одинаковые — сравниваем числители: ${big ? 'наибольший' : 'наименьший'} числитель $${best[0]}$.`,
                `Same denominators — compare numerators: the ${big ? 'greatest' : 'smallest'} numerator is $${best[0]}$.`,
              )
            : T(
                `Suratlar bir xil — maxraj qancha ${big ? 'kichik' : 'katta'} bo'lsa, kasr shuncha ${big ? 'katta' : 'kichik'}: maxraj $${best[1]}$.`,
                `Числители одинаковые — чем ${big ? 'меньше' : 'больше'} знаменатель, тем ${big ? 'больше' : 'меньше'} дробь: знаменатель $${best[1]}$.`,
                `Same numerators — the ${big ? 'smaller' : 'larger'} the denominator, the ${big ? 'larger' : 'smaller'} the fraction: denominator $${best[1]}$.`,
              ),
          T(
            `Javob: $${fr(best[0], best[1])}$.`,
            `Ответ: $${fr(best[0], best[1])}$.`,
            `Answer: $${fr(best[0], best[1])}$.`,
          ),
        ],
        [
          T(
            `$${list}$ kasrlarida nimasi bir xil: surati yoki maxraji?`,
            `Что одинаково у дробей $${list}$: числитель или знаменатель?`,
            `What do $${list}$ share: numerator or denominator?`,
          ),
          sameDen
            ? T(
                "Bir xil bo'laklardan ko'prog'i olingan kasr katta.",
                'Больше та дробь, где взято больше одинаковых частей.',
                'The fraction with more of the same-sized parts is larger.',
              )
            : T(
                "Butun ko'p bo'lakka bo'linsa, har bir bo'lak kichrayadi.",
                'Чем на большее число частей делят целое, тем меньше каждая часть.',
                'The more parts the whole is cut into, the smaller each part.',
              ),
          T(
            sameDen
              ? `Suratlarni tartib bilan joylashtiring: $${fs.map((f) => f[0]).join(',\\ ')}$.`
              : `Maxrajlarni tartib bilan joylashtiring: $${fs.map((f) => f[1]).join(',\\ ')}$.`,
            sameDen
              ? `Расположите по порядку числители: $${fs.map((f) => f[0]).join(',\\ ')}$.`
              : `Расположите по порядку знаменатели: $${fs.map((f) => f[1]).join(',\\ ')}$.`,
            sameDen
              ? `Put the numerators in order: $${fs.map((f) => f[0]).join(',\\ ')}$.`
              : `Put the denominators in order: $${fs.map((f) => f[1]).join(',\\ ')}$.`,
          ),
        ],
        `${big ? 'Max' : 'Min'}(${fs.map((f) => `Rational(${f[0]},${f[1]})`).join(',')})`,
        `${best[0]}/${best[1]}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const k1 = r.pick(KIDS);
        const k2 = r.pick(KIDS.filter((k) => k !== k1));
        const n = r.int(6, 12);
        const a = r.int(1, n - 3);
        const b = r.int(1, n - a - 1);
        const left = n - a - b;
        return num(
          T(
            `Pirog $${n}$ ta teng bo'lakka kesildi. ${k1.uz} $${a}$ bo'lak, ${k2.uz} $${b}$ bo'lak yedi. Pirogning qancha qismi qoldi? (kasr bilan)`,
            `Пирог разрезали на $${n}$ равных кусков. ${k1.ru} ${v(k1, 'съел')} $${a}$, ${k2.ru} — $${b}$. Какая часть пирога осталась? (дробью)`,
            `A pie was cut into $${n}$ equal pieces. ${k1.uz} ate $${a}$ and ${k2.uz} ate $${b}$. What fraction of the pie is left?`,
          ),
          left / n,
          [
            T(
              `Yeyilgan qism: $${fr(a, n)}+${fr(b, n)}=${fr(a + b, n)}$.`,
              `Съедено: $${fr(a, n)}+${fr(b, n)}=${fr(a + b, n)}$.`,
              `Eaten: $${fr(a, n)}+${fr(b, n)}=${fr(a + b, n)}$.`,
            ),
            T(
              `Qoldi: $1-${fr(a + b, n)}=${fr(n, n)}-${fr(a + b, n)}=${fr(left, n)}$.`,
              `Осталось: $1-${fr(a + b, n)}=${fr(n, n)}-${fr(a + b, n)}=${fr(left, n)}$.`,
              `Left: $1-${fr(a + b, n)}=${fr(n, n)}-${fr(a + b, n)}=${fr(left, n)}$.`,
            ),
          ],
          [
            T(
              `Butun pirog — $${fr(n, n)}$.`,
              `Весь пирог — $${fr(n, n)}$.`,
              `The whole pie is $${fr(n, n)}$.`,
            ),
            T(
              `Avval yeyilgan qismni toping: $${fr(a, n)}+${fr(b, n)}$.`,
              `Сначала найдите съеденную часть: $${fr(a, n)}+${fr(b, n)}$.`,
              `First find the eaten part: $${fr(a, n)}+${fr(b, n)}$.`,
            ),
            T(
              `Butundan yeyilgan qismni ayiring: $${fr(n, n)}-${fr(a + b, n)}$.`,
              `Вычтите съеденную часть из целого: $${fr(n, n)}-${fr(a + b, n)}$.`,
              `Subtract the eaten part from the whole: $${fr(n, n)}-${fr(a + b, n)}$.`,
            ),
          ],
          `1-Rational(${a},${n})-Rational(${b},${n})`,
          `${left}/${n}`,
        );
      }
      const n = r.int(7, 20);
      const a = r.int(1, n - 3);
      const b = r.int(1, n - 1 - a);
      const x = a + b - 1;
      return num(
        T(
          `$${fr('x', n)}<${fr(a, n)}+${fr(b, n)}$ bo'ladigan eng katta natural $x$ ni toping.`,
          `Найдите наибольшее натуральное $x$, при котором $${fr('x', n)}<${fr(a, n)}+${fr(b, n)}$.`,
          `Find the greatest natural number $x$ such that $${fr('x', n)}<${fr(a, n)}+${fr(b, n)}$.`,
        ),
        x,
        [
          S(`$${fr(a, n)}+${fr(b, n)}=${fr(a + b, n)}$`),
          T(
            `Maxrajlar bir xil, demak $x<${a + b}$, eng kattasi $x=${x}$.`,
            `Знаменатели одинаковые, значит $x<${a + b}$, наибольшее $x=${x}$.`,
            `The denominators match, so $x<${a + b}$; the greatest is $x=${x}$.`,
          ),
        ],
        [
          T(
            "Avval o'ng tomonni hisoblang.",
            'Сначала вычислите правую часть.',
            'First work out the right-hand side.',
          ),
          T(
            "Maxrajlari teng kasrlarni suratlari bo'yicha solishtiring.",
            'Дроби с равными знаменателями сравнивают по числителям.',
            'Compare like fractions by their numerators.',
          ),
          T(
            `$x$ soni $${a + b}$ dan kichik bo'lishi kerak.`,
            `$x$ должен быть меньше $${a + b}$.`,
            `$x$ must be less than $${a + b}$.`,
          ),
        ],
        `${a}+${b}-1`,
      );
    },
  },
};

const wholeFromPart: SkillDef = {
  id: 'g4-whole-from-part',
  title: T(
    "Bo'lagiga ko'ra butunni topish",
    'Нахождение целого по его части',
    'Finding the whole from a part',
  ),
  theory: T(
    "Agar sonning $\\frac{1}{k}$ qismi $a$ ga teng bo'lsa, butun son $a\\cdot k$ bo'ladi, chunki butun $k$ ta shunday teng bo'lakdan iborat. Masalan, sonning $\\frac{1}{4}$ qismi $9$ ga teng — son $9\\cdot 4=36$. Agar sonning $\\frac{m}{k}$ qismi $a$ ga teng bo'lsa, avval bitta bo'lakni topamiz: $a:m$, keyin butunni: $(a:m)\\cdot k$. Masalan, kitobning $\\frac{3}{5}$ qismi $60$ bet: bitta bo'lak $60:3=20$ bet, butun kitob $20\\cdot 5=100$ bet. Agar $\\frac{1}{k}$ qism sarflanib, $a$ qolgan bo'lsa, qolgani $k-1$ ta bo'lak: bo'lak $a:(k-1)$. Tipik xato: butunni topish o'rniga bo'lakni topish — $9$ ni $4$ ga bo'lish emas, ko'paytirish kerak.",
    'Если $\\frac{1}{k}$ числа равна $a$, то всё число равно $a\\cdot k$, потому что целое состоит из $k$ таких равных частей. Например, $\\frac{1}{4}$ числа равна $9$ — число равно $9\\cdot 4=36$. Если $\\frac{m}{k}$ числа равны $a$, сначала находим одну часть: $a:m$, затем целое: $(a:m)\\cdot k$. Например, $\\frac{3}{5}$ книги — это $60$ страниц: одна часть $60:3=20$ страниц, вся книга $20\\cdot 5=100$ страниц. Если потратили $\\frac{1}{k}$ и осталось $a$, то остаток — это $k-1$ частей: одна часть $a:(k-1)$. Типичная ошибка: находить часть вместо целого — $9$ нужно умножить на $4$, а не разделить.',
    'If $\\frac{1}{k}$ of a number is $a$, the whole number is $a\\cdot k$, because the whole is made of $k$ such equal parts. For example, $\\frac{1}{4}$ of a number is $9$, so the number is $9\\cdot 4=36$. If $\\frac{m}{k}$ of a number is $a$, first find one part: $a\\div m$, then the whole: $(a\\div m)\\cdot k$. For example, $\\frac{3}{5}$ of a book is $60$ pages: one part is $60\\div 3=20$ pages, the whole book is $20\\cdot 5=100$ pages. If $\\frac{1}{k}$ was spent and $a$ is left, what is left is $k-1$ parts: one part is $a\\div(k-1)$. Typical mistake: finding a part instead of the whole — $9$ must be multiplied by $4$, not divided.',
  ),
  templates: {
    easy: (r) => {
      const k = r.int(2, 9);
      const a = r.int(2, 25);
      return num(
        T(
          `Sonning $${fr(1, k)}$ qismi $${a}$ ga teng. Sonni toping.`,
          `$${fr(1, k)}$ числа равна $${a}$. Найдите число.`,
          `$${fr(1, k)}$ of a number is $${a}$. Find the number.`,
        ),
        a * k,
        [
          T(
            `Butun son $${k}$ ta teng bo'lakdan iborat, har biri $${a}$.`,
            `Число состоит из $${k}$ равных частей, каждая равна $${a}$.`,
            `The number is made of $${k}$ equal parts, each equal to $${a}$.`,
          ),
          S(`$${a}\\cdot ${k}=${a * k}$`),
        ],
        [
          T(
            `$${fr(1, k)}$ — butunning nechadan bir qismi?`,
            `$${fr(1, k)}$ — какая это часть целого?`,
            `What part of the whole is $${fr(1, k)}$?`,
          ),
          T(
            `Butunda nechta shunday bo'lak bor? ($${k}$ ta)`,
            `Сколько таких частей в целом? ($${k}$)`,
            `How many such parts make the whole? ($${k}$)`,
          ),
          T(
            `$${a}$ ni $${k}$ ga ko'paytiring.`,
            `Умножьте $${a}$ на $${k}$.`,
            `Multiply $${a}$ by $${k}$.`,
          ),
        ],
        `${a}*${k}`,
      );
    },
    medium: (r) => {
      const k = r.int(3, 9);
      const m = r.int(2, k - 1);
      const t = r.int(3, 15);
      const a = m * t;
      const W = k * t;
      const ki = r.pick(KIDS);
      const book = r.int(0, 1) === 0;
      return num(
        book
          ? T(
              `${ki.uz} kitobning $${fr(m, k)}$ qismini o'qidi, bu $${a}$ bet. Kitobda necha bet bor?`,
              `${ki.ru} ${v(ki, 'прочитал')} $${fr(m, k)}$ книги — это ${ruN(a, ['страница', 'страницы', 'страниц'])}. Сколько страниц в книге?`,
              `${ki.uz} has read $${fr(m, k)}$ of a book, which is $${a}$ pages. How many pages are in the book?`,
            )
          : T(
              `Sonning $${fr(m, k)}$ qismi $${a}$ ga teng. Sonni toping.`,
              `$${fr(m, k)}$ числа равны $${a}$. Найдите число.`,
              `$${fr(m, k)}$ of a number is $${a}$. Find the number.`,
            ),
        W,
        [
          T(
            `Bitta bo'lak ($${fr(1, k)}$): $${a}:${m}=${t}$.`,
            `Одна часть ($${fr(1, k)}$): $${a}:${m}=${t}$.`,
            `One part ($${fr(1, k)}$): $${a}\\div ${m}=${t}$.`,
          ),
          T(
            `Butun: $${t}\\cdot ${k}=${W}$.`,
            `Целое: $${t}\\cdot ${k}=${W}$.`,
            `Whole: $${t}\\cdot ${k}=${W}$.`,
          ),
        ],
        [
          T(
            `$${a}$ — bu $${m}$ ta teng bo'lak.`,
            `$${a}$ — это $${m}$ равных частей.`,
            `$${a}$ is $${m}$ equal parts.`,
          ),
          T(
            `Bitta bo'lakni toping: $${a}$ ni $${m}$ ga bo'ling.`,
            `Найдите одну часть: разделите $${a}$ на $${m}$.`,
            `Find one part: divide $${a}$ by $${m}$.`,
          ),
          T(
            `Butun $${k}$ ta bo'lakdan iborat.`,
            `Целое состоит из $${k}$ частей.`,
            `The whole has $${k}$ parts.`,
          ),
        ],
        `${a}/${m}*${k}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const k = r.int(3, 8);
        const t = 100 * r.int(2, 15);
        const left = (k - 1) * t;
        const W = k * t;
        const ki = r.pick(KIDS);
        return num(
          T(
            `${ki.uz} pulining $${fr(1, k)}$ qismini sarfladi va unda $${left}$ so'm qoldi. Avval unda qancha pul bor edi?`,
            `${ki.ru} ${v(ki, 'потратил')} $${fr(1, k)}$ своих денег, и у ${heRu(ki) === 'она' ? 'неё' : 'него'} осталось $${left}$ сумов. Сколько денег было сначала?`,
            `${ki.uz} spent $${fr(1, k)}$ of ${ki.f ? 'her' : 'his'} money and has $${left}$ so'm left. How much money was there at first?`,
          ),
          W,
          [
            T(
              `Qolgan qism: $1-${fr(1, k)}=${fr(k - 1, k)}$, ya'ni $${k - 1}$ ta bo'lak $=${left}$ so'm.`,
              `Осталось: $1-${fr(1, k)}=${fr(k - 1, k)}$, то есть $${k - 1}$ частей $=${left}$ сумов.`,
              `Left: $1-${fr(1, k)}=${fr(k - 1, k)}$, that is $${k - 1}$ parts $=${left}$ so'm.`,
            ),
            T(
              `Bir bo'lak: $${left}:${k - 1}=${t}$; butun: $${t}\\cdot ${k}=${W}$ so'm.`,
              `Одна часть: $${left}:${k - 1}=${t}$; целое: $${t}\\cdot ${k}=${W}$ сумов.`,
              `One part: $${left}\\div ${k - 1}=${t}$; whole: $${t}\\cdot ${k}=${W}$ so'm.`,
            ),
          ],
          [
            T(
              'Qolgan pul butunning qaysi qismi?',
              'Какую часть всех денег составляет остаток?',
              'What fraction of all the money is left?',
            ),
            T(
              `Qolgani $${k - 1}$ ta teng bo'lak.`,
              `Остаток — это $${k - 1}$ равных частей.`,
              `What is left is $${k - 1}$ equal parts.`,
            ),
            T(
              `Bir bo'lakni topib, $${k}$ ga ko'paytiring.`,
              `Найдите одну часть и умножьте на $${k}$.`,
              `Find one part and multiply by $${k}$.`,
            ),
          ],
          `${left}/(${k}-1)*${k}`,
        );
      }
      const k = r.int(3, 7);
      const m = r.int(1, k - 1);
      const t = r.int(2, 6);
      const boys = (k - m) * t;
      const W = k * t;
      return num(
        T(
          `Sinfdagi o'quvchilarning $${fr(m, k)}$ qismi qizlar, o'g'il bolalar esa $${boys}$ nafar. Sinfda jami nechta o'quvchi bor?`,
          `$${fr(m, k)}$ учеников класса — девочки, а мальчиков $${boys}$. Сколько всего учеников в классе?`,
          `$${fr(m, k)}$ of the pupils in a class are girls, and there are $${boys}$ boys. How many pupils are in the class?`,
        ),
        W,
        [
          T(
            `O'g'il bolalar: $1-${fr(m, k)}=${fr(k - m, k)}$ qism, ya'ni $${k - m}$ bo'lak $=${boys}$.`,
            `Мальчики: $1-${fr(m, k)}=${fr(k - m, k)}$, то есть $${k - m}$ частей $=${boys}$.`,
            `Boys: $1-${fr(m, k)}=${fr(k - m, k)}$, that is $${k - m}$ parts $=${boys}$.`,
          ),
          T(
            `Bir bo'lak: $${boys}:${k - m}=${t}$; jami: $${t}\\cdot ${k}=${W}$.`,
            `Одна часть: $${boys}:${k - m}=${t}$; всего: $${t}\\cdot ${k}=${W}$.`,
            `One part: $${boys}\\div ${k - m}=${t}$; total: $${t}\\cdot ${k}=${W}$.`,
          ),
        ],
        [
          T(
            "O'g'il bolalar sinfning qaysi qismi?",
            'Какую часть класса составляют мальчики?',
            'What fraction of the class are boys?',
          ),
          T(
            `$1$ dan $${fr(m, k)}$ ni ayiring.`,
            `Вычтите $${fr(m, k)}$ из $1$.`,
            `Subtract $${fr(m, k)}$ from $1$.`,
          ),
          T(
            `$${boys}$ ni bo'laklar soniga bo'lib, $${k}$ ga ko'paytiring.`,
            `Разделите $${boys}$ на число частей и умножьте на $${k}$.`,
            `Divide $${boys}$ by the number of parts, then multiply by $${k}$.`,
          ),
        ],
        `${boys}/(${k}-${m})*${k}`,
      );
    },
  },
};

type UnitKey = 'km' | 'm' | 'dm' | 'sm' | 'mm' | 't' | 'kg' | 'g' | 'h' | 'min' | 's' | 'd' | 'w';
const UN: Record<UnitKey, Localized> = {
  km: T('km', 'км', 'km'),
  m: T('m', 'м', 'm'),
  dm: T('dm', 'дм', 'dm'),
  sm: T('sm', 'см', 'cm'),
  mm: T('mm', 'мм', 'mm'),
  t: T('t', 'т', 't'),
  kg: T('kg', 'кг', 'kg'),
  g: T('g', 'г', 'g'),
  h: T('soat', 'ч', 'h'),
  min: T('min', 'мин', 'min'),
  s: T('s', 'с', 's'),
  d: T('sutka', 'сут', 'days'),
  w: T('hafta', 'нед.', 'weeks'),
};
const sing = (u: string) => (u === 'days' ? 'day' : u === 'weeks' ? 'week' : u);
const CONV: [UnitKey, UnitKey, number][] = [
  ['km', 'm', 1000],
  ['m', 'sm', 100],
  ['m', 'dm', 10],
  ['dm', 'sm', 10],
  ['sm', 'mm', 10],
  ['t', 'kg', 1000],
  ['kg', 'g', 1000],
  ['h', 'min', 60],
  ['min', 's', 60],
  ['d', 'h', 24],
  ['w', 'd', 7],
];

const unitConversion: SkillDef = {
  id: 'g4-unit-conversion',
  title: T(
    'Vaqt, massa va uzunlik birliklarini almashtirish',
    'Перевод единиц времени, массы и длины',
    'Converting units of time, mass and length',
  ),
  theory: T(
    "Asosiy bog'lanishlar. Uzunlik: $1$ km $=1000$ m, $1$ m $=10$ dm $=100$ sm, $1$ dm $=10$ sm, $1$ sm $=10$ mm. Massa: $1$ t $=1000$ kg, $1$ kg $=1000$ g. Vaqt: $1$ sutka $=24$ soat, $1$ soat $=60$ min, $1$ min $=60$ s, $1$ hafta $=7$ sutka. Katta birlikdan kichikka o'tishda ko'paytiramiz: $3$ km $=3\\cdot 1000=3000$ m. Murakkab kattalikni bitta birlikka keltiramiz: $2$ soat $15$ min $=2\\cdot 60+15=135$ min. Kichikdan kattaga o'tishda bo'lamiz: $240$ min $=240:60=4$ soat. Kattaliklarni qo'shish yoki solishtirishdan oldin ularni bir xil birlikka keltiring. Tipik xato: vaqtni $100$ lik deb hisoblash — $1$ soat $=60$ min, $100$ emas.",
    'Основные соотношения. Длина: $1$ км $=1000$ м, $1$ м $=10$ дм $=100$ см, $1$ дм $=10$ см, $1$ см $=10$ мм. Масса: $1$ т $=1000$ кг, $1$ кг $=1000$ г. Время: $1$ сут $=24$ ч, $1$ ч $=60$ мин, $1$ мин $=60$ с, $1$ неделя $=7$ сут. При переходе от крупной единицы к мелкой умножаем: $3$ км $=3\\cdot 1000=3000$ м. Составную величину выражаем в одной единице: $2$ ч $15$ мин $=2\\cdot 60+15=135$ мин. От мелкой к крупной — делим: $240$ мин $=240:60=4$ ч. Прежде чем складывать или сравнивать величины, приведите их к одной единице. Типичная ошибка: считать, что в часе $100$ минут — в нём $60$ минут.',
    'Key relations. Length: $1$ km $=1000$ m, $1$ m $=10$ dm $=100$ cm, $1$ dm $=10$ cm, $1$ cm $=10$ mm. Mass: $1$ t $=1000$ kg, $1$ kg $=1000$ g. Time: $1$ day $=24$ h, $1$ h $=60$ min, $1$ min $=60$ s, $1$ week $=7$ days. Going from a larger unit to a smaller one, multiply: $3$ km $=3\\cdot 1000=3000$ m. Express a mixed quantity in one unit: $2$ h $15$ min $=2\\cdot 60+15=135$ min. Going from a smaller unit to a larger one, divide: $240$ min $=240\\div 60=4$ h. Before adding or comparing quantities, bring them to the same unit. Typical mistake: treating time as if $1$ hour had $100$ minutes — it has $60$.',
  ),
  templates: {
    easy: (r) => {
      const [B, Sm, f] = r.pick(CONV);
      const n = r.int(2, f >= 60 ? 9 : 25);
      const b = UN[B];
      const s = UN[Sm];
      return num(
        T(
          `$${n}$ ${b.uz} necha ${s.uz} bo'ladi?`,
          `Переведите: $${n}$ ${b.ru} $=\\ ?$ ${s.ru}`,
          `How many ${s.en} are in $${n}$ ${b.en}?`,
        ),
        n * f,
        [
          T(
            `$1$ ${b.uz} $=${f}$ ${s.uz}.`,
            `$1$ ${b.ru} $=${f}$ ${s.ru}.`,
            `$1$ ${sing(b.en)} $=${f}$ ${s.en}.`,
          ),
          T(
            `$${n}\\cdot ${f}=${n * f}$ ${s.uz}.`,
            `$${n}\\cdot ${f}=${n * f}$ ${s.ru}.`,
            `$${n}\\cdot ${f}=${n * f}$ ${s.en}.`,
          ),
        ],
        [
          T(
            `$1$ ${b.uz} da nechta ${s.uz} bor?`,
            `Сколько ${s.ru} в $1$ ${b.ru}?`,
            `How many ${s.en} make one ${sing(b.en)}?`,
          ),
          T(
            "Katta birlikdan kichigiga o'tishda ko'paytiramiz.",
            'От крупной единицы к мелкой — умножаем.',
            'From a larger unit to a smaller one — multiply.',
          ),
          S(`$${n}\\cdot ${f}$`),
        ],
        `${n}*${f}`,
      );
    },
    medium: (r) => {
      const [B, Sm, f] = r.pick(CONV);
      const b = UN[B];
      const s = UN[Sm];
      if (r.int(0, 2) === 0) {
        const n = r.int(2, 12);
        return num(
          T(
            `$${n * f}$ ${s.uz} necha ${b.uz} bo'ladi?`,
            `Переведите: $${n * f}$ ${s.ru} $=\\ ?$ ${b.ru}`,
            `How many ${b.en} are in $${n * f}$ ${s.en}?`,
          ),
          n,
          [
            T(
              `$1$ ${b.uz} $=${f}$ ${s.uz}, shuning uchun bo'lamiz.`,
              `$1$ ${b.ru} $=${f}$ ${s.ru}, поэтому делим.`,
              `One ${sing(b.en)} is $${f}$ ${s.en}, so divide.`,
            ),
            T(`$${n * f}:${f}=${n}$`, `$${n * f}:${f}=${n}$`, `$${n * f}\\div ${f}=${n}$`),
          ],
          [
            T(
              "Kichik birlikdan kattasiga o'tishda bo'lamiz.",
              'От мелкой единицы к крупной — делим.',
              'From a smaller unit to a larger one — divide.',
            ),
            T(
              `$1$ ${b.uz} da $${f}$ ${s.uz} bor.`,
              `В $1$ ${b.ru} — $${f}$ ${s.ru}.`,
              `There are $${f}$ ${s.en} in one ${sing(b.en)}.`,
            ),
            T(`$${n * f}:${f}$`, `$${n * f}:${f}$`, `$${n * f}\\div ${f}$`),
          ],
          `${n * f}/${f}`,
        );
      }
      const a = r.int(2, 9);
      const x = r.int(1, f - 1);
      const tot = a * f + x;
      return num(
        T(
          `$${a}$ ${b.uz} $${x}$ ${s.uz} — jami necha ${s.uz}?`,
          `Переведите: $${a}$ ${b.ru} $${x}$ ${s.ru} $=\\ ?$ ${s.ru}`,
          `How many ${s.en} are in $${a}$ ${b.en} $${x}$ ${s.en}?`,
        ),
        tot,
        [
          T(
            `$${a}$ ${b.uz} $=${a}\\cdot ${f}=${a * f}$ ${s.uz}.`,
            `$${a}$ ${b.ru} $=${a}\\cdot ${f}=${a * f}$ ${s.ru}.`,
            `$${a}$ ${b.en} $=${a}\\cdot ${f}=${a * f}$ ${s.en}.`,
          ),
          T(
            `$${a * f}+${x}=${tot}$ ${s.uz}.`,
            `$${a * f}+${x}=${tot}$ ${s.ru}.`,
            `$${a * f}+${x}=${tot}$ ${s.en}.`,
          ),
        ],
        [
          T(
            `Katta birlikdagi qism $${a}$ ${b.uz} ni ${s.uz} ga o'tkazing.`,
            `Переведите крупную часть $${a}$ ${b.ru} в ${s.ru}.`,
            `Convert the larger-unit part, $${a}$ ${b.en}, to ${s.en}.`,
          ),
          T(
            `$${a}$ ni $${f}$ ga ko'paytiring.`,
            `Умножьте $${a}$ на $${f}$.`,
            `Multiply $${a}$ by $${f}$.`,
          ),
          T(
            `Natijaga $${x}$ ni qo'shing.`,
            `Прибавьте к результату $${x}$.`,
            `Add $${x}$ to the result.`,
          ),
        ],
        `${a}*${f}+${x}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const h1 = r.int(6, 11);
        const m1 = 5 * r.int(0, 11);
        const dur = 5 * r.int(20, 70);
        const end = h1 * 60 + m1 + dur;
        const h2 = Math.floor(end / 60);
        const m2 = end - 60 * h2;
        return num(
          T(
            `Poyezd $${clock(h1, m1)}$ da jo'nab, $${clock(h2, m2)}$ da yetib keldi. U necha daqiqa yo'lda bo'ldi?`,
            `Поезд отправился в $${clock(h1, m1)}$ и прибыл в $${clock(h2, m2)}$. Сколько минут он был в пути?`,
            `A train left at $${clock(h1, m1)}$ and arrived at $${clock(h2, m2)}$. How many minutes was it travelling?`,
          ),
          dur,
          [
            T(
              `Vaqtlarni daqiqalarga o'tkazamiz: $${h1}\\cdot 60+${m1}=${h1 * 60 + m1}$, $${h2}\\cdot 60+${m2}=${end}$.`,
              `Переводим время в минуты: $${h1}\\cdot 60+${m1}=${h1 * 60 + m1}$, $${h2}\\cdot 60+${m2}=${end}$.`,
              `Turn both times into minutes: $${h1}\\cdot 60+${m1}=${h1 * 60 + m1}$, $${h2}\\cdot 60+${m2}=${end}$.`,
            ),
            T(
              `$${end}-${h1 * 60 + m1}=${dur}$ min.`,
              `$${end}-${h1 * 60 + m1}=${dur}$ мин.`,
              `$${end}-${h1 * 60 + m1}=${dur}$ min.`,
            ),
          ],
          [
            T(
              `$${clock(h1, m1)}$ va $${clock(h2, m2)}$ ni yarim tundan beri o'tgan daqiqalar bilan ifodalang.`,
              `Выразите $${clock(h1, m1)}$ и $${clock(h2, m2)}$ в минутах от полуночи.`,
              `Express $${clock(h1, m1)}$ and $${clock(h2, m2)}$ in minutes after midnight.`,
            ),
            T('$1$ soat $=60$ min.', '$1$ ч $=60$ мин.', '$1$ h $=60$ min.'),
            T(
              'Kechroq vaqtdan ertaroq vaqtni ayiring.',
              'Из более позднего времени вычтите более раннее.',
              'Subtract the earlier time from the later one.',
            ),
          ],
          `(${h2}*60+${m2})-(${h1}*60+${m1})`,
        );
      }
      const pairs: [UnitKey, UnitKey, number][] = [
        ['km', 'm', 1000],
        ['kg', 'g', 1000],
        ['t', 'kg', 1000],
        ['h', 'min', 60],
      ];
      const [B, Sm, f] = r.pick(pairs);
      const b = UN[B];
      const s = UN[Sm];
      const step = f === 60 ? 5 : 50;
      const a1 = r.int(2, 7);
      const x1 = step * r.int(1, f / step - 1);
      const a2 = r.int(1, a1 - 1);
      const x2 = step * r.int(1, f / step - 1);
      const add = r.int(0, 1) === 0;
      const v1 = a1 * f + x1;
      const v2 = a2 * f + x2;
      const res = add ? v1 + v2 : v1 - v2;
      const op = add ? '+' : '-';
      const q = (l: keyof Localized, a: number, x: number) => `$${a}$ ${b[l]} $${x}$ ${s[l]}`;
      return num(
        T(
          `Hisoblang va javobni ${s.uz} da yozing: ${q('uz', a1, x1)} $${op}$ ${q('uz', a2, x2)}.`,
          `Вычислите и запишите ответ в ${s.ru}: ${q('ru', a1, x1)} $${op}$ ${q('ru', a2, x2)}.`,
          `Compute and give the answer in ${s.en}: ${q('en', a1, x1)} $${op}$ ${q('en', a2, x2)}.`,
        ),
        res,
        [
          T(
            `Bir xil birlikka keltiramiz: $${a1}\\cdot ${f}+${x1}=${v1}$ va $${a2}\\cdot ${f}+${x2}=${v2}$ ${s.uz}.`,
            `Приводим к одной единице: $${a1}\\cdot ${f}+${x1}=${v1}$ и $${a2}\\cdot ${f}+${x2}=${v2}$ ${s.ru}.`,
            `Bring to one unit: $${a1}\\cdot ${f}+${x1}=${v1}$ and $${a2}\\cdot ${f}+${x2}=${v2}$ ${s.en}.`,
          ),
          T(
            `$${v1}${op}${v2}=${res}$ ${s.uz}.`,
            `$${v1}${op}${v2}=${res}$ ${s.ru}.`,
            `$${v1}${op}${v2}=${res}$ ${s.en}.`,
          ),
        ],
        [
          T(
            `Ikkala kattalikni ${s.uz} ga o'tkazing.`,
            `Переведите обе величины в ${s.ru}.`,
            `Convert both quantities to ${s.en}.`,
          ),
          T(
            `$1$ ${b.uz} $=${f}$ ${s.uz}.`,
            `$1$ ${b.ru} $=${f}$ ${s.ru}.`,
            `One ${sing(b.en)} is $${f}$ ${s.en}.`,
          ),
          T(
            `Keyin ${add ? "qo'shing" : 'ayiring'}: $${v1}${op}${v2}$.`,
            `Затем ${add ? 'сложите' : 'вычтите'}: $${v1}${op}${v2}$.`,
            `Then ${add ? 'add' : 'subtract'}: $${v1}${op}${v2}$.`,
          ),
        ],
        `(${a1}*${f}+${x1})${op}(${a2}*${f}+${x2})`,
      );
    },
  },
};

/** n positive integers in [lo, hi] whose sum is n·m. */
const withMean = (r: Rng, n: number, lo: number, hi: number): { xs: number[]; m: number } => {
  for (;;) {
    const m = r.int(lo + 2, hi - 2);
    const xs = Array.from({ length: n - 1 }, () => r.int(lo, hi));
    const last = n * m - sum(xs);
    if (last >= lo && last <= hi && new Set([...xs, last]).size > 1)
      return { xs: [...xs, last], m };
  }
};

const dataMean: SkillDef = {
  id: 'g4-data-mean',
  title: T(
    "Diagrammalar va o'rta qiymat",
    'Диаграммы и среднее значение',
    'Charts and the average',
  ),
  theory: T(
    "O'rta qiymat (o'rtacha) — barcha sonlar yig'indisini ularning soniga bo'lish natijasi: $\\text{o'rtacha}=(a_1+a_2+\\dots+a_n):n$. Masalan, $12$, $15$ va $18$ ning o'rtachasi $(12+15+18):3=45:3=15$. O'rtacha eng katta va eng kichik son orasida bo'ladi. Ma'lumot jadval yoki ustunli diagrammada berilsa, avval sonlarni o'qib olamiz. Teskari masala: $4$ ta sonning o'rtachasi $20$ bo'lsa, ularning yig'indisi $4\\cdot 20=80$; uchtasi ma'lum bo'lsa, to'rtinchisini ayirish bilan topamiz. Tipik xato: yig'indini sonlar soniga emas, boshqa songa bo'lish yoki bitta sonni tushirib qoldirish.",
    'Среднее значение (среднее арифметическое) — сумма всех чисел, делённая на их количество: $\\text{среднее}=(a_1+a_2+\\dots+a_n):n$. Например, среднее чисел $12$, $15$ и $18$ равно $(12+15+18):3=45:3=15$. Среднее всегда лежит между наименьшим и наибольшим числом. Если данные даны в таблице или на столбчатой диаграмме, сначала считываем числа. Обратная задача: если среднее $4$ чисел равно $20$, их сумма $4\\cdot 20=80$; зная три числа, четвёртое находим вычитанием. Типичная ошибка: делить сумму не на количество чисел или пропустить одно из чисел.',
    'The average (mean) is the sum of all the numbers divided by how many there are: $\\text{mean}=(a_1+a_2+\\dots+a_n)\\div n$. For example, the mean of $12$, $15$ and $18$ is $(12+15+18)\\div 3=45\\div 3=15$. The mean always lies between the smallest and the largest number. If the data are in a table or bar chart, read off the numbers first. Reverse problem: if the mean of $4$ numbers is $20$, their sum is $4\\cdot 20=80$; knowing three of them, find the fourth by subtraction. Typical mistake: dividing the sum by the wrong number or leaving one number out.',
  ),
  templates: {
    easy: (r) => {
      const n = r.int(3, 4);
      const { xs, m } = withMean(r, n, 4, 40);
      const s = sum(xs);
      return num(
        T(
          `Sonlarning o'rta qiymatini toping: $${xs.join(',\\ ')}$`,
          `Найдите среднее значение чисел: $${xs.join(',\\ ')}$`,
          `Find the mean of the numbers $${xs.join(',\\ ')}$.`,
        ),
        m,
        [
          T(
            `Yig'indi: $${xs.join('+')}=${s}$.`,
            `Сумма: $${xs.join('+')}=${s}$.`,
            `Sum: $${xs.join('+')}=${s}$.`,
          ),
          T(
            `Sonlar $${n}$ ta: $${s}:${n}=${m}$.`,
            `Чисел $${n}$: $${s}:${n}=${m}$.`,
            `There are $${n}$ numbers: $${s}\\div ${n}=${m}$.`,
          ),
        ],
        [
          T(
            `Barcha sonlarni qo'shing: $${xs.join('+')}$.`,
            `Сложите все числа: $${xs.join('+')}$.`,
            `Add all the numbers: $${xs.join('+')}$.`,
          ),
          T('Nechta son berilgan?', 'Сколько чисел дано?', 'How many numbers are there?'),
          T(
            `Yig'indi $${s}$ ni $${n}$ ga bo'ling.`,
            `Разделите сумму $${s}$ на $${n}$.`,
            `Divide the sum $${s}$ by $${n}$.`,
          ),
        ],
        `${pN(xs.join('+'))}/${n}`,
      );
    },
    medium: (r) => {
      const n = 5;
      const { xs, m } = withMean(r, n, 10, 60);
      const s = sum(xs);
      const kids = r.shuffle(KIDS).slice(0, 5);
      return num(
        T(
          `Bolalar terimda yig'gan olma (kg) jadvalda: ${tbl(
            kids.map((k) => k.uz),
            xs,
          )} Bir bola o'rtacha necha kilogramm olma yig'gan?`,
          `В таблице — сколько килограммов яблок собрал каждый ребёнок: ${tbl(
            kids.map((k) => k.ru),
            xs,
          )} Сколько килограммов в среднем собрал один ребёнок?`,
          `The table shows how many kilograms of apples each child picked: ${tbl(
            kids.map((k) => k.uz),
            xs,
          )} How many kilograms did a child pick on average?`,
        ),
        m,
        [
          T(
            `Jami: $${xs.join('+')}=${s}$ kg.`,
            `Всего: $${xs.join('+')}=${s}$ кг.`,
            `Total: $${xs.join('+')}=${s}$ kg.`,
          ),
          T(
            `O'rtacha: $${s}:5=${m}$ kg.`,
            `Среднее: $${s}:5=${m}$ кг.`,
            `Mean: $${s}\\div 5=${m}$ kg.`,
          ),
        ],
        [
          T(
            "Jadvaldagi barcha sonlarni qo'shing.",
            'Сложите все числа из таблицы.',
            'Add all the numbers in the table.',
          ),
          T(
            'Jadvalda nechta bola bor?',
            'Сколько детей в таблице?',
            'How many children are in the table?',
          ),
          T(`$${s}$ ni $5$ ga bo'ling.`, `Разделите $${s}$ на $5$.`, `Divide $${s}$ by $5$.`),
        ],
        `${pN(xs.join('+'))}/5`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const n = r.int(4, 5);
        const { xs, m } = withMean(r, n, 10, 60);
        const known = xs.slice(0, n - 1);
        const last = xs[n - 1]!;
        return num(
          T(
            `$${n}$ ta sonning o'rta qiymati $${m}$. Ulardan $${n - 1}$ tasi: $${known.join(',\\ ')}$. Oxirgi sonni toping.`,
            `Среднее значение $${n}$ чисел равно $${m}$. Известны $${n - 1}$ из них: $${known.join(',\\ ')}$. Найдите последнее число.`,
            `The mean of $${n}$ numbers is $${m}$. $${n - 1}$ of them are $${known.join(',\\ ')}$. Find the last number.`,
          ),
          last,
          [
            T(
              `Hamma sonlar yig'indisi: $${n}\\cdot ${m}=${n * m}$.`,
              `Сумма всех чисел: $${n}\\cdot ${m}=${n * m}$.`,
              `Sum of all numbers: $${n}\\cdot ${m}=${n * m}$.`,
            ),
            T(
              `Ma'lumlari: $${known.join('+')}=${sum(known)}$; oxirgisi: $${n * m}-${sum(known)}=${last}$.`,
              `Известные: $${known.join('+')}=${sum(known)}$; последнее: $${n * m}-${sum(known)}=${last}$.`,
              `Known ones: $${known.join('+')}=${sum(known)}$; the last: $${n * m}-${sum(known)}=${last}$.`,
            ),
          ],
          [
            T(
              "O'rtacha va sonlar soni ma'lum bo'lsa, yig'indini topsa bo'ladi.",
              'Зная среднее и количество чисел, можно найти сумму.',
              'Knowing the mean and the count, you can find the sum.',
            ),
            T(
              `Yig'indi $=${n}\\cdot ${m}$.`,
              `Сумма $=${n}\\cdot ${m}$.`,
              `Sum $=${n}\\cdot ${m}$.`,
            ),
            T(
              "Yig'indidan ma'lum sonlarni ayiring.",
              'Вычтите из суммы известные числа.',
              'Subtract the known numbers from the sum.',
            ),
          ],
          `${n}*${m}-${pN(known.join('+'))}`,
        );
      }
      const n = r.int(3, 9);
      const m = r.int(9, 11);
      const d = r.int(2, 4);
      const nm = m + d;
      const t = nm * (n + 1) - n * m;
      return num(
        T(
          `$${n}$ nafar bolaning o'rtacha yoshi $${m}$ yosh. Ularga murabbiy qo'shilgach, hammasining o'rtacha yoshi $${nm}$ yosh bo'ldi. Murabbiy necha yoshda?`,
          `Средний возраст $${n}$ детей — $${m}$ лет. Когда к ним присоединился тренер, средний возраст всех стал $${nm}$ лет. Сколько лет тренеру?`,
          `The average age of $${n}$ children is $${m}$ years. When a coach joins them, the average age of everyone becomes $${nm}$ years. How old is the coach?`,
        ),
        t,
        [
          T(
            `Bolalar yoshlari yig'indisi: $${n}\\cdot ${m}=${n * m}$; murabbiy bilan: $${n + 1}\\cdot ${nm}=${(n + 1) * nm}$.`,
            `Сумма возрастов детей: $${n}\\cdot ${m}=${n * m}$; вместе с тренером: $${n + 1}\\cdot ${nm}=${(n + 1) * nm}$.`,
            `Sum of the children's ages: $${n}\\cdot ${m}=${n * m}$; with the coach: $${n + 1}\\cdot ${nm}=${(n + 1) * nm}$.`,
          ),
          T(
            `Murabbiy: $${(n + 1) * nm}-${n * m}=${t}$ yosh.`,
            `Тренеру: $${(n + 1) * nm}-${n * m}=${t}$ лет.`,
            `Coach: $${(n + 1) * nm}-${n * m}=${t}$ years.`,
          ),
        ],
        [
          T(
            "O'rtachadan yig'indiga o'ting: yig'indi = o'rtacha · soni.",
            'Перейдите от среднего к сумме: сумма = среднее · количество.',
            'Go from mean to sum: sum = mean · count.',
          ),
          T(
            `Murabbiy bilan $${n + 1}$ kishi bo'ldi.`,
            `С тренером стало $${n + 1}$ человек.`,
            `With the coach there are $${n + 1}$ people.`,
          ),
          T(
            "Ikki yig'indining farqi — murabbiyning yoshi.",
            'Разность двух сумм — возраст тренера.',
            "The difference of the two sums is the coach's age.",
          ),
        ],
        `${n + 1}*${nm}-${n}*${m}`,
      );
    },
  },
};

export const ext3_4Skills: SkillDef[] = [
  mentalCalc,
  mult2,
  div2,
  priceProblems,
  tablesCharts,
  triangles,
  circle,
  solids,
  fractionsCompare,
  wholeFromPart,
  unitConversion,
  dataMean,
];
