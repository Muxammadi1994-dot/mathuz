import type { Draft, SkillDef } from '../gen/types';
import type { Rng } from '../gen/rng';
import { mc, num, opt, T } from './kit';
import { pN } from '../gen/text';

/* ---------- small helpers for primary-grade word problems ---------- */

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
const him = (k: Kid) => (k.f ? 'her' : 'him');

const OBJ: Obj[] = [
  { uz: 'olma', ru: ['яблоко', 'яблока', 'яблок'], en: ['apple', 'apples'] },
  { uz: 'kitob', ru: ['книга', 'книги', 'книг'], en: ['book', 'books'] },
  { uz: 'qalam', ru: ['карандаш', 'карандаша', 'карандашей'], en: ['pencil', 'pencils'] },
  { uz: 'konfet', ru: ['конфета', 'конфеты', 'конфет'], en: ['candy', 'candies'] },
  { uz: 'koptok', ru: ['мяч', 'мяча', 'мячей'], en: ['ball', 'balls'] },
  { uz: 'daftar', ru: ['тетрадь', 'тетради', 'тетрадей'], en: ['notebook', 'notebooks'] },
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
const pad2 = (m: number) => (m < 10 ? `0${m}` : `${m}`);
const clock = (h: number, m: number) => `${h}{:}${pad2(m)}`;
/** k distinct integers from [lo, hi]. */
const distinct = (r: Rng, lo: number, hi: number, k: number) =>
  r.shuffle(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)).slice(0, k);
const seqTex = (xs: (number | string)[]) => xs.join(',\\ ');

/* =============================== GRADE 1 =============================== */

const count10: SkillDef = {
  id: 'g1-count-10',
  title: T('10 gacha sanash', 'Счёт до 10', 'Counting to 10'),
  theory: T(
    "Sanash — narsalarni bittadan ko'rsatib, sonlarni tartib bilan aytish: $1, 2, 3, \\dots, 10$. Har bir keyingi son oldingisidan $1$ ta katta, har bir oldingi son esa keyingisidan $1$ ta kichik. Masalan, $6$ dan keyin $7$ keladi ($6+1=7$), $6$ dan oldin $5$ turadi ($6-1=5$). Oxirgi aytilgan son — narsalarning jami soni. $0$ soni «hech narsa yo'q» degani. Tipik xato: bitta narsani ikki marta sanash yoki birini tashlab ketish — sanalgan narsani barmoq bilan belgilab boring.",
    'Считать — значит показывать предметы по одному и называть числа по порядку: $1, 2, 3, \\dots, 10$. Каждое следующее число на $1$ больше предыдущего, а каждое предыдущее на $1$ меньше следующего. Например, после $6$ идёт $7$ ($6+1=7$), а перед $6$ стоит $5$ ($6-1=5$). Последнее названное число — это количество всех предметов. Число $0$ означает «ничего нет». Типичная ошибка: посчитать один предмет дважды или пропустить его — отмечайте посчитанное пальцем.',
    'Counting means pointing at objects one by one while saying the numbers in order: $1, 2, 3, \\dots, 10$. Each next number is $1$ more than the one before it, and each previous number is $1$ less. For example, $7$ comes after $6$ ($6+1=7$), and $5$ comes before $6$ ($6-1=5$). The last number you say tells how many objects there are. The number $0$ means "nothing". Typical mistake: counting one object twice or skipping one — touch each object as you count it.',
  ),
  templates: {
    easy: (r) => {
      const mode = r.pick(['after', 'before', 'stars'] as const);
      if (mode === 'stars') {
        const n = r.int(2, 10);
        const st = Array(n).fill('\\star').join('\\ ');
        const seq = Array.from({ length: n }, (_, i) => i + 1).join(', ');
        return num(
          T(
            `Nechta yulduzcha bor: $${st}$?`,
            `Сколько здесь звёздочек: $${st}$?`,
            `How many stars are there: $${st}$?`,
          ),
          n,
          [
            T(
              `Yulduzchalarni bittadan sanaymiz: ${seq}.`,
              `Считаем звёздочки по одной: ${seq}.`,
              `Count the stars one by one: ${seq}.`,
            ),
            T(
              `Oxirgi aytilgan son $${n}$, demak, jami $${n}$ ta yulduzcha.`,
              `Последнее названное число $${n}$, значит, всего звёздочек: $${n}$.`,
              `The last number said is $${n}$, so there are $${n}$ stars.`,
            ),
          ],
          [
            T(
              "Har bir yulduzchani barmoq bilan ko'rsating.",
              'Покажите пальцем каждую звёздочку.',
              'Point at each star with your finger.',
            ),
            T(
              '$1$ dan boshlab tartib bilan sanang, hech birini tashlab ketmang.',
              'Считайте по порядку с $1$, ничего не пропуская.',
              'Count in order from $1$ without skipping any.',
            ),
            T(
              "Oxirgi yulduzchada qaysi son aytildi? O'sha — javob.",
              'Какое число вы назвали на последней звёздочке? Это и есть ответ.',
              'Which number did you say at the last star? That is the answer.',
            ),
          ],
          `${n}`,
        );
      }
      const after = mode === 'after';
      const n = after ? r.int(0, 9) : r.int(1, 10);
      const ans = after ? n + 1 : n - 1;
      return num(
        after
          ? T(
              `Qaysi son $${n}$ dan keyin keladi?`,
              `Какое число идёт сразу после $${n}$?`,
              `Which number comes right after $${n}$?`,
            )
          : T(
              `Qaysi son $${n}$ dan oldin keladi?`,
              `Какое число стоит сразу перед $${n}$?`,
              `Which number comes right before $${n}$?`,
            ),
        ans,
        [
          after
            ? T(
                "Keyingi son $1$ ta katta bo'ladi.",
                'Следующее число на $1$ больше.',
                'The next number is $1$ more.',
              )
            : T(
                "Oldingi son $1$ ta kichik bo'ladi.",
                'Предыдущее число на $1$ меньше.',
                'The previous number is $1$ less.',
              ),
          S(after ? `$${n}+1=${ans}$` : `$${n}-1=${ans}$`),
        ],
        [
          T(
            `$${n}$ gacha baland ovozda sanab ko'ring.`,
            `Посчитайте вслух до $${n}$.`,
            `Count out loud up to $${n}$.`,
          ),
          after
            ? T(
                'Sanashni yana bitta davom ettiring.',
                'Продолжите счёт ещё на одно число.',
                'Continue counting one more number.',
              )
            : T(
                'Qaysi sondan keyin darhol shu son aytiladi?',
                'После какого числа сразу называют это число?',
                'Which number is said just before it?',
              ),
          S(after ? `$${n}+1$` : `$${n}-1$`),
        ],
        after ? `${n}+1` : `${n}-1`,
      );
    },
    medium: (r) => {
      const s = r.int(0, 6);
      const i = r.int(1, 3);
      const xs = [0, 1, 2, 3, 4].map((k) => s + k);
      const shown = xs.map((x, k) => (k === i ? '\\square' : x));
      const ans = s + i;
      return num(
        T(
          `Tushirib qoldirilgan sonni toping: $${seqTex(shown)}$`,
          `Найдите пропущенное число: $${seqTex(shown)}$`,
          `Find the missing number: $${seqTex(shown)}$`,
        ),
        ans,
        [
          T(
            'Sonlar bittadan oshib boradi.',
            'Числа увеличиваются на $1$.',
            'The numbers go up by $1$.',
          ),
          S(`$${xs[i - 1]}+1=${ans}$`),
          T(
            `Tekshirish: $${ans}+1=${xs[i + 1]}$ ✓`,
            `Проверка: $${ans}+1=${xs[i + 1]}$ ✓`,
            `Check: $${ans}+1=${xs[i + 1]}$ ✓`,
          ),
        ],
        [
          T(
            "Qo'shni sonlar bir-biridan qanchaga farq qiladi?",
            'На сколько отличаются соседние числа?',
            'How much do neighbouring numbers differ by?',
          ),
          T(
            "Bo'sh joydan oldingi songa $1$ qo'shing.",
            'Прибавьте $1$ к числу перед пропуском.',
            'Add $1$ to the number before the gap.',
          ),
          S(`$${xs[i - 1]}+1$`),
        ],
        `${s}+${i}`,
      );
    },
    hard: (r) => {
      const back = r.int(0, 1) === 1;
      const step = back ? -1 : 2;
      const s = back ? r.int(5, 10) : r.int(0, 2);
      const len = back ? 5 : 4;
      const xs = Array.from({ length: len }, (_, k) => s + k * step);
      const i = r.int(1, len - 2);
      const shown = xs.map((x, k) => (k === i ? '\\square' : x));
      const ans = xs[i] as number;
      return num(
        T(
          `Qatorni davom ettiring va bo'sh joyni toping: $${seqTex(shown)}$`,
          `Найдите число на месте пропуска: $${seqTex(shown)}$`,
          `Find the number in the gap: $${seqTex(shown)}$`,
        ),
        ans,
        [
          back
            ? T(
                'Sonlar har safar $1$ taga kamayadi (teskari sanash).',
                'Числа каждый раз уменьшаются на $1$ (обратный счёт).',
                'The numbers go down by $1$ each time (counting back).',
              )
            : T(
                'Sonlar har safar $2$ taga oshadi (ikkitalab sanash).',
                'Числа каждый раз увеличиваются на $2$ (счёт двойками).',
                'The numbers go up by $2$ each time (counting in twos).',
              ),
          S(back ? `$${xs[i - 1]}-1=${ans}$` : `$${xs[i - 1]}+2=${ans}$`),
        ],
        [
          T(
            "Birinchi ikki sonni solishtiring: ular qanday o'zgaradi?",
            'Сравните первые два числа: как они меняются?',
            'Compare the first two numbers: how do they change?',
          ),
          back
            ? T(
                'Har qadamda $1$ ayiriladi.',
                'На каждом шаге вычитается $1$.',
                'Each step subtracts $1$.',
              )
            : T(
                "Har qadamda $2$ qo'shiladi.",
                'На каждом шаге прибавляется $2$.',
                'Each step adds $2$.',
              ),
          S(back ? `$${xs[i - 1]}-1$` : `$${xs[i - 1]}+2$`),
        ],
        back ? `${s}-${i}` : `${s}+2*${i}`,
      );
    },
  },
};

const compare: SkillDef = {
  id: 'g1-compare',
  title: T('Sonlarni taqqoslash', 'Сравнение чисел', 'Comparing numbers'),
  theory: T(
    "Ikki sonni taqqoslaganda qaysi biri katta, qaysi biri kichik yoki ular tengligini aniqlaymiz. Belgilar: $>$ — «katta», $<$ — «kichik», $=$ — «teng». Sanashda keyinroq aytiladigan son katta: $7>4$, chunki $7$ son qatorida $4$ dan keyin turadi; $2<5$; $6=6$. Belgining «og'zi» doim katta son tomonga ochiladi. Tipik xato: belgini teskari yozish ($3>8$) — avval qaysi son katta ekanini aniqlang, so'ng belgini qo'ying.",
    'Сравнивая два числа, мы выясняем, какое больше, какое меньше или они равны. Знаки: $>$ — «больше», $<$ — «меньше», $=$ — «равно». Больше то число, которое при счёте называют позже: $7>4$, потому что в числовом ряду $7$ стоит после $4$; $2<5$; $6=6$. «Клювик» знака всегда раскрыт в сторону большего числа. Типичная ошибка: перепутать знак ($3>8$) — сначала определите, какое число больше, и только потом ставьте знак.',
    'When we compare two numbers we decide which one is greater, which one is less, or whether they are equal. Signs: $>$ means "greater than", $<$ means "less than", $=$ means "equal". The number said later when counting is greater: $7>4$ because $7$ comes after $4$ on the number line; $2<5$; $6=6$. The open "mouth" of the sign always faces the greater number. Typical mistake: writing the sign backwards ($3>8$) — first decide which number is greater, then write the sign.',
  ),
  templates: {
    easy: (r) => {
      const [a, b] = distinct(r, 0, 10, 2) as [number, number];
      const big = r.int(0, 1) === 1;
      const ans = big ? Math.max(a, b) : Math.min(a, b);
      return num(
        big
          ? T(
              `Qaysi son katta: $${a}$ yoki $${b}$?`,
              `Какое число больше: $${a}$ или $${b}$?`,
              `Which number is greater: $${a}$ or $${b}$?`,
            )
          : T(
              `Qaysi son kichik: $${a}$ yoki $${b}$?`,
              `Какое число меньше: $${a}$ или $${b}$?`,
              `Which number is less: $${a}$ or $${b}$?`,
            ),
        ans,
        [
          T(
            `Son qatorida $${Math.min(a, b)}$ oldin, $${Math.max(a, b)}$ keyin keladi.`,
            `В числовом ряду $${Math.min(a, b)}$ стоит раньше, $${Math.max(a, b)}$ — позже.`,
            `On the number line $${Math.min(a, b)}$ comes first and $${Math.max(a, b)}$ comes later.`,
          ),
          S(`$${Math.max(a, b)}>${Math.min(a, b)}$`),
          T(`Javob: $${ans}$.`, `Ответ: $${ans}$.`, `Answer: $${ans}$.`),
        ],
        [
          T('$0$ dan boshlab sanang.', 'Посчитайте, начиная с $0$.', 'Count starting from $0$.'),
          T(
            'Qaysi son sanashda keyinroq aytiladi? U katta.',
            'Какое число называется при счёте позже? Оно больше.',
            'Which number is said later when counting? It is greater.',
          ),
          T(
            `$${Math.max(a, b)}$ katta, $${Math.min(a, b)}$ kichik.`,
            `$${Math.max(a, b)}$ больше, $${Math.min(a, b)}$ меньше.`,
            `$${Math.max(a, b)}$ is greater, $${Math.min(a, b)}$ is less.`,
          ),
        ],
        big ? `Max(${a}, ${b})` : `Min(${a}, ${b})`,
      );
    },
    medium: (r) => {
      const xs = distinct(r, 0, 10, 4);
      const big = r.int(0, 1) === 1;
      const ans = big ? Math.max(...xs) : Math.min(...xs);
      const sorted = [...xs].sort((p, q) => p - q);
      return mc(
        big
          ? T(
              `Eng katta sonni tanlang: $${seqTex(xs)}$`,
              `Выберите самое большое число: $${seqTex(xs)}$`,
              `Choose the greatest number: $${seqTex(xs)}$`,
            )
          : T(
              `Eng kichik sonni tanlang: $${seqTex(xs)}$`,
              `Выберите самое маленькое число: $${seqTex(xs)}$`,
              `Choose the smallest number: $${seqTex(xs)}$`,
            ),
        `$${ans}$`,
        xs.filter((x) => x !== ans).map((x) => `$${x}$`),
        [
          T(
            `Sonlarni o'sish tartibida yozamiz: $${sorted.join('<')}$`,
            `Запишем числа по возрастанию: $${sorted.join('<')}$`,
            `Write the numbers in increasing order: $${sorted.join('<')}$`,
          ),
          big
            ? T(
                `Eng oxirgisi eng katta: $${ans}$.`,
                `Последнее — самое большое: $${ans}$.`,
                `The last one is the greatest: $${ans}$.`,
              )
            : T(
                `Birinchisi eng kichik: $${ans}$.`,
                `Первое — самое маленькое: $${ans}$.`,
                `The first one is the smallest: $${ans}$.`,
              ),
        ],
        [
          T(
            `Sonlarni ikkitadan taqqoslang: avval $${xs[0]}$ va $${xs[1]}$.`,
            `Сравнивайте числа попарно: сначала $${xs[0]}$ и $${xs[1]}$.`,
            `Compare the numbers two at a time: first $${xs[0]}$ and $${xs[1]}$.`,
          ),
          T(
            `$${seqTex(xs)}$ sonlarini kichigidan kattasiga qarab tartiblang.`,
            `Расставьте числа $${seqTex(xs)}$ от меньшего к большему.`,
            `Arrange $${seqTex(xs)}$ from smallest to greatest.`,
          ),
          big
            ? T(
                'Tartiblangan qatorning oxirgi soni javob.',
                'Ответ — последнее число в упорядоченном ряду.',
                'The answer is the last number in the ordered row.',
              )
            : T(
                'Tartiblangan qatorning birinchi soni javob.',
                'Ответ — первое число в упорядоченном ряду.',
                'The answer is the first number in the ordered row.',
              ),
        ],
        `${big ? 'Max' : 'Min'}(${xs.join(', ')})`,
        String(ans),
      );
    },
    hard: (r) => {
      const a = r.int(0, 7);
      const b = r.int(a + 2, 10);
      const between = Array.from({ length: b - a - 1 }, (_, k) => a + 1 + k);
      return num(
        T(
          `$${a}$ dan katta, lekin $${b}$ dan kichik nechta butun son bor?`,
          `Сколько целых чисел больше $${a}$, но меньше $${b}$?`,
          `How many whole numbers are greater than $${a}$ but less than $${b}$?`,
        ),
        b - a - 1,
        [
          T(
            `Bunday sonlar: $${seqTex(between)}$.`,
            `Такие числа: $${seqTex(between)}$.`,
            `Such numbers are: $${seqTex(between)}$.`,
          ),
          T(
            `Ularni sanaymiz: jami $${b - a - 1}$ ta ($${b}$ va $${a}$ ning o'zi kirmaydi).`,
            `Считаем их: всего $${b - a - 1}$ (сами $${a}$ и $${b}$ не входят).`,
            `Count them: $${b - a - 1}$ in all ($${a}$ and $${b}$ themselves are not included).`,
          ),
        ],
        [
          T(
            `$${a}$ dan keyingi sondan boshlang.`,
            `Начните с числа, следующего за $${a}$.`,
            `Start with the number after $${a}$.`,
          ),
          T(
            `$${b}$ ga yetguncha barcha sonlarni yozing, lekin $${b}$ ni yozmang.`,
            `Выпишите все числа до $${b}$, но само $${b}$ не пишите.`,
            `Write all the numbers up to $${b}$, but not $${b}$ itself.`,
          ),
          T(
            `Sonlar $${a + 1}$ dan $${b - 1}$ gacha — ularni sanang.`,
            `Числа от $${a + 1}$ до $${b - 1}$ — посчитайте их.`,
            `The numbers go from $${a + 1}$ to $${b - 1}$ — count them.`,
          ),
        ],
        `${b}-${a}-1`,
      );
    },
  },
};

const add10: SkillDef = {
  id: 'g1-add-10',
  title: T("10 ichida qo'shish", 'Сложение в пределах 10', 'Addition within 10'),
  theory: T(
    "Qo'shish — ikki guruh narsani birlashtirib, jami nechta bo'lganini topish. $3+4=7$ yozuvida $3$ va $4$ — qo'shiluvchilar, $7$ — yig'indi. Hisoblashning qulay usuli: katta sondan boshlab, kichigini bittadan qo'shib sanash: $5+3$: «$6, 7, 8$» — javob $8$. Qo'shiluvchilar o'rnini almashtirsak, yig'indi o'zgarmaydi: $2+6=6+2=8$. Masaladagi «yana», «qo'shildi», «jami» so'zlari qo'shishni bildiradi. Tipik xato: birinchi sonni ham qayta sanab yuborish ($5+3$ ni «$5, 6, 7$» deb $7$ chiqarish).",
    'Сложение — это объединение двух групп предметов и подсчёт, сколько стало всего. В записи $3+4=7$ числа $3$ и $4$ — слагаемые, $7$ — сумма. Удобный способ: начать с большего числа и присчитывать меньшее по одному: $5+3$: «$6, 7, 8$» — ответ $8$. От перестановки слагаемых сумма не меняется: $2+6=6+2=8$. Слова «ещё», «прибавили», «всего» в задаче подсказывают сложение. Типичная ошибка: пересчитать заново и первое число ($5+3$ считать как «$5, 6, 7$» и получить $7$).',
    'Addition means putting two groups together and finding how many there are in all. In $3+4=7$ the numbers $3$ and $4$ are addends and $7$ is the sum. A handy way: start from the bigger number and count on the smaller one: $5+3$: "$6, 7, 8$" — the answer is $8$. Swapping the addends does not change the sum: $2+6=6+2=8$. Words like "more", "added" and "in all" in a problem signal addition. Typical mistake: counting the first number again ($5+3$ counted as "$5, 6, 7$", giving $7$).',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(1, 9);
      const b = r.int(1, 10 - a);
      const s = a + b;
      const big = Math.max(a, b);
      const small = Math.min(a, b);
      const on = Array.from({ length: small }, (_, k) => big + 1 + k).join(', ');
      return num(
        T(`Hisoblang: $${a}+${b}$`, `Вычислите: $${a}+${b}$`, `Compute $${a}+${b}$.`),
        s,
        [
          T(
            `Katta son $${big}$ dan boshlab $${small}$ ta sanaymiz: ${on}.`,
            `От большего числа $${big}$ присчитываем $${small}$: ${on}.`,
            `Start at the bigger number $${big}$ and count on $${small}$: ${on}.`,
          ),
          S(`$${a}+${b}=${s}$`),
        ],
        [
          T(
            'Qaysi son katta? Undan boshlang.',
            'Какое число больше? Начните с него.',
            'Which number is bigger? Start from it.',
          ),
          T(
            `$${big}$ ni yodda tutib, yana $${small}$ ta barmoq bukib sanang.`,
            `Держите в уме $${big}$ и присчитайте ещё $${small}$ на пальцах.`,
            `Keep $${big}$ in your head and count on $${small}$ more on your fingers.`,
          ),
          T(
            `$${big}$ dan keyingi $${small}$ ta son: oxirgisi javob.`,
            `Назовите $${small}$ чисел после $${big}$: последнее — ответ.`,
            `Say the $${small}$ numbers after $${big}$: the last one is the answer.`,
          ),
        ],
        `${a}+${b}`,
      );
    },
    medium: (r) => {
      // Two additions in a row (a word problem with three addends): harder than one sum.
      const k = r.pick(KIDS);
      const o = r.pick(OBJ);
      const a = r.int(2, 5);
      const b = r.int(1, 8 - a);
      const c = r.int(1, 10 - a - b);
      const ab = a + b;
      const s = ab + c;
      return num(
        T(
          `${k.uz}da ${a} ta ${o.uz} bor edi. Onasi yana ${b} ta, buvisi esa yana ${c} ta ${o.uz} berdi. Endi ${k.uz}da nechta ${o.uz} bor?`,
          `У ${k.gen} было ${ruN(a, o.ru)}. Мама дала ещё ${ruN(b, o.ru)}, а бабушка — ещё ${ruN(c, o.ru)}. Сколько ${o.ru[2]} стало у ${k.gen}?`,
          `${k.uz} had ${enN(a, o.en)}. Mom gave ${him(k)} ${b} more, and Grandma gave ${him(k)} ${c} more. How many ${o.en[1]} does ${he(k)} have now?`,
        ),
        s,
        [
          T(
            "Ikki marta «yana berdi» — ikki marta qo'shamiz.",
            'Дважды «дали ещё» — складываем два раза.',
            '"Gave more" twice — we add twice.',
          ),
          S(`$${a}+${b}=${ab}$`),
          S(`$${ab}+${c}=${s}$`),
          T(`Javob: ${s} ta ${o.uz}.`, `Ответ: ${ruN(s, o.ru)}.`, `Answer: ${enN(s, o.en)}.`),
        ],
        [
          T(
            "Narsalar necha marta qo'shildi?",
            'Сколько раз добавляли предметы?',
            'How many times were things added?',
          ),
          T(
            `Avval onasi berganini qo'shing: $${a}+${b}$.`,
            `Сначала прибавьте то, что дала мама: $${a}+${b}$.`,
            `First add what Mom gave: $${a}+${b}$.`,
          ),
          T(
            `Hosil bo'lgan songa buvisi berganini qo'shing: $${ab}+${c}$.`,
            `К полученному прибавьте то, что дала бабушка: $${ab}+${c}$.`,
            `Then add what Grandma gave: $${ab}+${c}$.`,
          ),
        ],
        `${a}+${b}+${c}`,
      );
    },
    hard: (r) => {
      const c = r.int(4, 10);
      const a = r.int(1, c - 1);
      const x = c - a;
      return num(
        T(
          `Kvadrat o'rniga qaysi son yoziladi: $${a}+\\square=${c}$?`,
          `Какое число нужно поставить вместо квадратика: $${a}+\\square=${c}$?`,
          `Which number goes in the box: $${a}+\\square=${c}$?`,
        ),
        x,
        [
          T(
            `Noma'lum qo'shiluvchini topish uchun yig'indidan ma'lum qo'shiluvchini ayiramiz: $${c}-${a}=${x}$.`,
            `Чтобы найти неизвестное слагаемое, из суммы вычитаем известное: $${c}-${a}=${x}$.`,
            `To find the missing addend, subtract the known addend from the sum: $${c}-${a}=${x}$.`,
          ),
          T(
            `Tekshirish: $${a}+${x}=${c}$ ✓`,
            `Проверка: $${a}+${x}=${c}$ ✓`,
            `Check: $${a}+${x}=${c}$ ✓`,
          ),
        ],
        [
          T(
            `$${a}$ ga nechta qo'shsak, $${c}$ bo'ladi?`,
            `Сколько надо прибавить к $${a}$, чтобы получить $${c}$?`,
            `How many must be added to $${a}$ to get $${c}$?`,
          ),
          T(
            `$${a}$ dan $${c}$ gacha sanab, nechta qadam bo'lganini hisoblang.`,
            `Посчитайте от $${a}$ до $${c}$ и сосчитайте шаги.`,
            `Count from $${a}$ up to $${c}$ and count the steps.`,
          ),
          S(`$${c}-${a}$`),
        ],
        `${c}-${a}`,
      );
    },
  },
};

const sub10: SkillDef = {
  id: 'g1-sub-10',
  title: T('10 ichida ayirish', 'Вычитание в пределах 10', 'Subtraction within 10'),
  theory: T(
    "Ayirish — bor narsalardan bir qismini olib tashlab, nechta qolganini topish. $9-4=5$ yozuvida $9$ — kamayuvchi, $4$ — ayriluvchi, $5$ — ayirma. Hisoblash usuli: kamayuvchidan orqaga sanash: $8-3$: «$7, 6, 5$» — javob $5$. Ayirishni qo'shish bilan tekshirish mumkin: $5+3=8$. Masaladagi «berdi», «yedi», «qoldi», «ketdi» so'zlari ko'pincha ayirishni bildiradi. Tipik xato: kichik sondan katta sonni ayirishga urinish yoki kamayuvchining o'zini ham sanab yuborish.",
    'Вычитание — это когда из того, что есть, убирают часть и находят, сколько осталось. В записи $9-4=5$ число $9$ — уменьшаемое, $4$ — вычитаемое, $5$ — разность. Способ: отсчитывать назад от уменьшаемого: $8-3$: «$7, 6, 5$» — ответ $5$. Вычитание можно проверить сложением: $5+3=8$. Слова «отдал», «съел», «осталось», «ушли» в задаче обычно подсказывают вычитание. Типичная ошибка: начинать обратный счёт с самого уменьшаемого или путать числа местами.',
    'Subtraction means taking some objects away and finding how many are left. In $9-4=5$ the number $9$ is the minuend, $4$ is the subtrahend and $5$ is the difference. A method: count back from the first number: $8-3$: "$7, 6, 5$" — the answer is $5$. You can check subtraction with addition: $5+3=8$. Words like "gave away", "ate", "left" in a problem usually mean subtraction. Typical mistake: starting the count back on the first number itself, or swapping the numbers.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(3, 10);
      const b = r.int(1, a - 1);
      const d = a - b;
      const back = Array.from({ length: b }, (_, k) => a - 1 - k).join(', ');
      return num(
        T(`Hisoblang: $${a}-${b}$`, `Вычислите: $${a}-${b}$`, `Compute $${a}-${b}$.`),
        d,
        [
          T(
            `$${a}$ dan orqaga $${b}$ ta sanaymiz: ${back}.`,
            `От $${a}$ отсчитываем назад $${b}$: ${back}.`,
            `Count back $${b}$ from $${a}$: ${back}.`,
          ),
          T(
            `$${a}-${b}=${d}$; tekshirish: $${d}+${b}=${a}$.`,
            `$${a}-${b}=${d}$; проверка: $${d}+${b}=${a}$.`,
            `$${a}-${b}=${d}$; check: $${d}+${b}=${a}$.`,
          ),
        ],
        [
          T(
            `$${a}$ ta narsadan $${b}$ tasini olib tashlang.`,
            `Из $${a}$ предметов уберите $${b}$.`,
            `Take $${b}$ away from $${a}$ objects.`,
          ),
          T(
            `$${a}$ dan boshlab orqaga sanang (o'zini sanamang).`,
            `Считайте назад от $${a}$ (само $${a}$ не считайте).`,
            `Count back from $${a}$ (do not count $${a}$ itself).`,
          ),
          T(
            `Qaysi son bilan $${b}$ ni qo'shsak, $${a}$ bo'ladi?`,
            `Какое число в сумме с $${b}$ даёт $${a}$?`,
            `Which number plus $${b}$ makes $${a}$?`,
          ),
        ],
        `${a}-${b}`,
      );
    },
    medium: (r) => {
      const k = r.pick(KIDS);
      const o = r.pick(OBJ);
      const a = r.int(4, 10);
      const b = r.int(1, a - 1);
      const d = a - b;
      return num(
        T(
          `${k.uz}da ${a} ta ${o.uz} bor edi. U do'stiga ${b} ta ${o.uz} berdi. ${k.uz}da nechta ${o.uz} qoldi?`,
          `У ${k.gen} было ${ruN(a, o.ru)}. ${k.ru} ${v(k, 'отдал')} другу ${ruN(b, o.ru)}. Сколько ${o.ru[2]} осталось у ${k.gen}?`,
          `${k.uz} had ${enN(a, o.en)}. ${k.f ? 'She' : 'He'} gave ${b} to a friend. How many ${o.en[1]} are left?`,
        ),
        d,
        [
          T(
            '«Berdi» va «qoldi» — narsalar kamaydi, demak, ayiramiz.',
            '«Отдал» и «осталось» — предметов стало меньше, значит, вычитаем.',
            '"Gave" and "left" — there are fewer now, so we subtract.',
          ),
          S(`$${a}-${b}=${d}$`),
          T(`Javob: ${d} ta ${o.uz}.`, `Ответ: ${ruN(d, o.ru)}.`, `Answer: ${enN(d, o.en)}.`),
        ],
        [
          T(
            "Narsalar ko'paydimi yoki kamaydimi?",
            'Предметов стало больше или меньше?',
            'Did the number of things grow or shrink?',
          ),
          T(
            "Bor bo'lganidan berilganini ayiring.",
            'Из того, что было, вычтите то, что отдали.',
            'Subtract what was given away from what there was.',
          ),
          S(`$${a}-${b}$`),
        ],
        `${a}-${b}`,
      );
    },
    hard: (r) => {
      const a = r.int(4, 10);
      const c = r.int(1, a - 1);
      const x = a - c;
      const first = r.int(0, 1) === 1;
      return num(
        first
          ? T(
              `Kvadrat o'rniga qaysi son yoziladi: $\\square-${x}=${c}$?`,
              `Какое число нужно поставить вместо квадратика: $\\square-${x}=${c}$?`,
              `Which number goes in the box: $\\square-${x}=${c}$?`,
            )
          : T(
              `Kvadrat o'rniga qaysi son yoziladi: $${a}-\\square=${c}$?`,
              `Какое число нужно поставить вместо квадратика: $${a}-\\square=${c}$?`,
              `Which number goes in the box: $${a}-\\square=${c}$?`,
            ),
        first ? a : x,
        first
          ? [
              T(
                `Noma'lum kamayuvchini topish uchun ayirmaga ayriluvchini qo'shamiz: $${c}+${x}=${a}$.`,
                `Чтобы найти уменьшаемое, к разности прибавляем вычитаемое: $${c}+${x}=${a}$.`,
                `To find the first number, add the difference and the number taken away: $${c}+${x}=${a}$.`,
              ),
              T(
                `Tekshirish: $${a}-${x}=${c}$ ✓`,
                `Проверка: $${a}-${x}=${c}$ ✓`,
                `Check: $${a}-${x}=${c}$ ✓`,
              ),
            ]
          : [
              T(
                `Noma'lum ayriluvchini topish uchun kamayuvchidan ayirmani ayiramiz: $${a}-${c}=${x}$.`,
                `Чтобы найти вычитаемое, из уменьшаемого вычитаем разность: $${a}-${c}=${x}$.`,
                `To find the number taken away, subtract the result from the first number: $${a}-${c}=${x}$.`,
              ),
              T(
                `Tekshirish: $${a}-${x}=${c}$ ✓`,
                `Проверка: $${a}-${x}=${c}$ ✓`,
                `Check: $${a}-${x}=${c}$ ✓`,
              ),
            ],
        [
          first
            ? T(
                `Qaysi sondan $${x}$ ni olsak, $${c}$ qoladi?`,
                `Из какого числа вычли $${x}$ и получили $${c}$?`,
                `From which number do we take $${x}$ to leave $${c}$?`,
              )
            : T(
                `$${a}$ dan nechtasini olsak, $${c}$ qoladi?`,
                `Сколько надо убрать из $${a}$, чтобы осталось $${c}$?`,
                `How many must be taken from $${a}$ to leave $${c}$?`,
              ),
          first
            ? T(
                'Qolgan va olinganini birlashtiring.',
                'Сложите то, что осталось, и то, что убрали.',
                'Put together what is left and what was taken.',
              )
            : T(
                `$${c}$ dan $${a}$ gacha sanab ko'ring.`,
                `Посчитайте от $${c}$ до $${a}$.`,
                `Count from $${c}$ up to $${a}$.`,
              ),
          S(first ? `$${c}+${x}$` : `$${a}-${c}$`),
        ],
        first ? `${c}+${x}` : `${a}-${c}`,
      );
    },
  },
};

const numbers20: SkillDef = {
  id: 'g1-numbers-20',
  title: T('20 gacha sonlar', 'Числа до 20', 'Numbers to 20'),
  theory: T(
    "$11$ dan $20$ gacha sonlar bitta o'nlik va bir nechta birlikdan tuziladi: $14$ — bu $1$ o'nlik va $4$ birlik, ya'ni $10+4$. $20$ esa $2$ o'nlik. Sonni yozishda chap raqam o'nliklarni, o'ng raqam birliklarni ko'rsatadi. Son qatorida har bir keyingi son $1$ ta katta: $16$ dan keyin $17$, $16$ dan oldin $15$. Masalan, $10+7=17$, $18-8=10$. Tipik xato: $12$ ni «ikki o'n» deb o'qish yoki $1$ va $2$ ni almashtirib $21$ yozish — o'nliklar doim chapda yoziladi.",
    'Числа от $11$ до $20$ состоят из одного десятка и нескольких единиц: $14$ — это $1$ десяток и $4$ единицы, то есть $10+4$. Число $20$ — это $2$ десятка. В записи числа левая цифра показывает десятки, правая — единицы. В числовом ряду каждое следующее число на $1$ больше: после $16$ идёт $17$, перед $16$ стоит $15$. Например, $10+7=17$, $18-8=10$. Типичная ошибка: путать порядок цифр и писать $21$ вместо $12$ — десятки всегда пишут слева.',
    'Numbers from $11$ to $20$ are made of one ten and some ones: $14$ is $1$ ten and $4$ ones, that is $10+4$. The number $20$ is $2$ tens. When we write a number, the left digit shows the tens and the right digit shows the ones. On the number line each next number is $1$ more: $17$ comes after $16$, and $15$ comes before $16$. For example, $10+7=17$ and $18-8=10$. Typical mistake: swapping the digits and writing $21$ instead of $12$ — the tens digit is always on the left.',
  ),
  templates: {
    easy: (r) => {
      const n = r.int(0, 9);
      const ask = r.int(0, 1) === 1;
      if (ask) {
        return num(
          T(
            `$1$ o'nlik va $${n}$ ta birlikdan qaysi son hosil bo'ladi?`,
            `Какое число состоит из $1$ десятка и $${n}$ единиц?`,
            `Which number is made of $1$ ten and $${n}$ ones?`,
          ),
          10 + n,
          [
            T("$1$ o'nlik — bu $10$.", '$1$ десяток — это $10$.', '$1$ ten is $10$.'),
            S(`$10+${n}=${10 + n}$`),
          ],
          [
            T("O'nlik nechaga teng?", 'Чему равен десяток?', 'How much is one ten?'),
            T(
              "O'nlikka birliklarni qo'shing.",
              'К десятку прибавьте единицы.',
              'Add the ones to the ten.',
            ),
            S(`$10+${n}$`),
          ],
          `10+${n}`,
        );
      }
      // 11…19: in 20 the "ones besides the ten" would be a second ten.
      const m = 11 + (n % 9);
      return num(
        T(
          `$${m}$ sonida o'nlikdan tashqari nechta birlik bor?`,
          `Сколько единиц в числе $${m}$ кроме десятка?`,
          `How many ones does $${m}$ have besides the ten?`,
        ),
        m - 10,
        [
          T(`$${m}=10+${m - 10}$`, `$${m}=10+${m - 10}$`, `$${m}=10+${m - 10}$`),
          T(
            `O'ng raqam birliklarni ko'rsatadi: $${m - 10}$.`,
            `Правая цифра показывает единицы: $${m - 10}$.`,
            `The right digit shows the ones: $${m - 10}$.`,
          ),
        ],
        [
          T(
            'Sonning qaysi raqami birliklarni bildiradi?',
            'Какая цифра числа обозначает единицы?',
            'Which digit of the number shows the ones?',
          ),
          T(
            `$${m}$ ni $10$ va yana nimadir ko'rinishida yozing.`,
            `Запишите $${m}$ как $10$ и ещё сколько-то.`,
            `Write $${m}$ as $10$ and something more.`,
          ),
          S(`$${m}-10$`),
        ],
        `${m}-10`,
      );
    },
    medium: (r) => {
      const more = r.int(0, 1) === 1;
      const k = r.int(1, 5);
      const n = more ? r.int(10, 20 - k) : r.int(10 + k, 20);
      const ans = more ? n + k : n - k;
      return num(
        more
          ? T(
              `$${n}$ dan $${k}$ ta katta sonni toping.`,
              `Найдите число, которое на $${k}$ больше, чем $${n}$.`,
              `Find the number that is $${k}$ more than $${n}$.`,
            )
          : T(
              `$${n}$ dan $${k}$ ta kichik sonni toping.`,
              `Найдите число, которое на $${k}$ меньше, чем $${n}$.`,
              `Find the number that is $${k}$ less than $${n}$.`,
            ),
        ans,
        [
          more
            ? T(
                `«$${k}$ ta katta» — qo'shamiz.`,
                `«На $${k}$ больше» — прибавляем.`,
                `"$${k}$ more" means add.`,
              )
            : T(
                `«$${k}$ ta kichik» — ayiramiz.`,
                `«На $${k}$ меньше» — вычитаем.`,
                `"$${k}$ less" means subtract.`,
              ),
          S(more ? `$${n}+${k}=${ans}$` : `$${n}-${k}=${ans}$`),
        ],
        [
          T(
            'Son qatorida qaysi tomonga yurish kerak?',
            'В какую сторону идти по числовому ряду?',
            'Which way do you move on the number line?',
          ),
          more
            ? T(
                `$${n}$ dan oldinga $${k}$ qadam sanang.`,
                `От $${n}$ отсчитайте вперёд $${k}$ шагов.`,
                `Count $${k}$ steps forward from $${n}$.`,
              )
            : T(
                `$${n}$ dan orqaga $${k}$ qadam sanang.`,
                `От $${n}$ отсчитайте назад $${k}$ шагов.`,
                `Count $${k}$ steps back from $${n}$.`,
              ),
          S(more ? `$${n}+${k}$` : `$${n}-${k}$`),
        ],
        more ? `${n}+${k}` : `${n}-${k}`,
      );
    },
    hard: (r) => {
      const xs = distinct(r, 10, 20, 4);
      const big = r.int(0, 1) === 1;
      const ans = big ? Math.max(...xs) : Math.min(...xs);
      const sorted = [...xs].sort((p, q) => p - q);
      return mc(
        big
          ? T(
              `Qaysi son eng katta: $${seqTex(xs)}$?`,
              `Какое число самое большое: $${seqTex(xs)}$?`,
              `Which number is the greatest: $${seqTex(xs)}$?`,
            )
          : T(
              `Qaysi son eng kichik: $${seqTex(xs)}$?`,
              `Какое число самое маленькое: $${seqTex(xs)}$?`,
              `Which number is the smallest: $${seqTex(xs)}$?`,
            ),
        `$${ans}$`,
        xs.filter((x) => x !== ans).map((x) => `$${x}$`),
        [
          T(
            "Barcha sonlarda $1$ o'nlik bor (yoki $20$ da $2$ o'nlik) — birliklarni solishtiramiz.",
            'Во всех числах по $1$ десятку (в $20$ — $2$ десятка) — сравниваем единицы.',
            'Each number has $1$ ten (and $20$ has $2$ tens) — compare the ones.',
          ),
          T(
            `Tartib: $${sorted.join('<')}$, javob $${ans}$.`,
            `Порядок: $${sorted.join('<')}$, ответ $${ans}$.`,
            `Order: $${sorted.join('<')}$, answer $${ans}$.`,
          ),
        ],
        [
          T(
            `Avval $${seqTex(xs)}$ sonlarining o'nliklarini solishtiring.`,
            `Сначала сравните десятки чисел $${seqTex(xs)}$.`,
            `Compare the tens of $${seqTex(xs)}$ first.`,
          ),
          T(
            `O'nliklar teng bo'lsa, birliklarni solishtiring: $${xs.map((x) => x % 10).join(',\\ ')}$.`,
            `Если десятки равны, сравните единицы: $${xs.map((x) => x % 10).join(',\\ ')}$.`,
            `If the tens are equal, compare the ones: $${xs.map((x) => x % 10).join(',\\ ')}$.`,
          ),
          T(
            `Sonlarni kichigidan kattasiga tartiblang va ${big ? 'oxirgisini' : 'birinchisini'} oling.`,
            `Расставьте числа от меньшего к большему и возьмите ${big ? 'последнее' : 'первое'}.`,
            `Put the numbers in order from smallest to greatest and take the ${big ? 'last' : 'first'}.`,
          ),
        ],
        `${big ? 'Max' : 'Min'}(${xs.join(', ')})`,
        String(ans),
      );
    },
  },
};

const addSub20: SkillDef = {
  id: 'g1-add-sub-20',
  title: T(
    "20 ichida o'tish bilan qo'shish va ayirish",
    'Сложение и вычитание с переходом через десяток',
    'Adding and subtracting across ten',
  ),
  theory: T(
    "Yig'indi $10$ dan oshsa, «o'nlikdan o'tish» usulidan foydalanamiz: avval $10$ gacha to'ldiramiz, keyin qolganini qo'shamiz. Masalan, $8+5$: $8+2=10$, $5$ dan yana $3$ qoldi, $10+3=13$. Ayirishda ham shunday: $14-6$: avval $14-4=10$, keyin yana $2$ ni ayiramiz: $10-2=8$. Buning uchun $10$ ning tarkibini ($1+9, 2+8, 3+7, 4+6, 5+5$) yaxshi bilish kerak. Tipik xato: ikkinchi sonni bo'lganda qolgan qismini unutish ($8+5$ da $10$ ga yetib, $3$ ni qo'shmaslik).",
    'Если сумма больше $10$, используем «переход через десяток»: сначала дополняем до $10$, потом прибавляем остаток. Например, $8+5$: $8+2=10$, от $5$ осталось $3$, $10+3=13$. При вычитании так же: $14-6$: сначала $14-4=10$, затем вычитаем ещё $2$: $10-2=8$. Для этого надо хорошо знать состав числа $10$ ($1+9, 2+8, 3+7, 4+6, 5+5$). Типичная ошибка: разбив второе число, забыть его остаток ($8+5$: дойти до $10$ и не прибавить $3$).',
    'When a sum goes past $10$, we "bridge through ten": first make $10$, then add the rest. For example, $8+5$: $8+2=10$, $3$ is left from the $5$, and $10+3=13$. Subtraction works the same way: $14-6$: first $14-4=10$, then take away $2$ more: $10-2=8$. For this you need to know the pairs that make $10$ ($1+9, 2+8, 3+7, 4+6, 5+5$). Typical mistake: splitting the second number and forgetting the leftover part (reaching $10$ in $8+5$ but not adding the $3$).',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(5, 9);
      const b = r.int(11 - a, 9);
      const s = a + b;
      const f = 10 - a;
      return num(
        T(`Hisoblang: $${a}+${b}$`, `Вычислите: $${a}+${b}$`, `Compute $${a}+${b}$.`),
        s,
        [
          T(
            `$${b}$ ni $${f}$ va $${b - f}$ ga ajratamiz: $${a}+${f}=10$.`,
            `Разложим $${b}$ на $${f}$ и $${b - f}$: $${a}+${f}=10$.`,
            `Split $${b}$ into $${f}$ and $${b - f}$: $${a}+${f}=10$.`,
          ),
          S(`$10+${b - f}=${s}$`),
        ],
        [
          T(
            `$${a}$ ni $10$ gacha to'ldirish uchun nechta kerak?`,
            `Сколько нужно добавить к $${a}$ до $10$?`,
            `How many does $${a}$ need to make $10$?`,
          ),
          T(
            `$${a}+${f}=10$; $${b}$ dan yana qancha qoladi?`,
            `$${a}+${f}=10$; сколько ещё остаётся от $${b}$?`,
            `$${a}+${f}=10$; how much of $${b}$ is left?`,
          ),
          S(`$10+${b - f}$`),
        ],
        `${a}+${b}`,
      );
    },
    medium: (r) => {
      const c = r.int(11, 18);
      const u = c - 10;
      const b = r.int(u + 1, 9);
      const d = c - b;
      return num(
        T(`Hisoblang: $${c}-${b}$`, `Вычислите: $${c}-${b}$`, `Compute $${c}-${b}$.`),
        d,
        [
          T(
            `$${b}$ ni $${u}$ va $${b - u}$ ga ajratamiz: $${c}-${u}=10$.`,
            `Разложим $${b}$ на $${u}$ и $${b - u}$: $${c}-${u}=10$.`,
            `Split $${b}$ into $${u}$ and $${b - u}$: $${c}-${u}=10$.`,
          ),
          S(`$10-${b - u}=${d}$`),
          T(
            `Tekshirish: $${d}+${b}=${c}$ ✓`,
            `Проверка: $${d}+${b}=${c}$ ✓`,
            `Check: $${d}+${b}=${c}$ ✓`,
          ),
        ],
        [
          T(
            `Avval $${c}$ dan $10$ gacha tushing.`,
            `Сначала спуститесь от $${c}$ до $10$.`,
            `First go down from $${c}$ to $10$.`,
          ),
          T(
            `$${c}-${u}=10$; yana nechta ayirish kerak?`,
            `$${c}-${u}=10$; сколько ещё надо вычесть?`,
            `$${c}-${u}=10$; how many more must you take away?`,
          ),
          S(`$10-${b - u}$`),
        ],
        `${c}-${b}`,
      );
    },
    hard: (r) => {
      const k = r.pick(KIDS);
      const o = r.pick(OBJ);
      const a = r.int(6, 9);
      const b = r.int(11 - a, 9);
      const c = r.int(3, 9);
      const res = a + b - c;
      return num(
        T(
          `${k.uz}da ${a} ta ${o.uz} bor edi. U yana ${b} ta ${o.uz} oldi, keyin ${c} tasini singlisiga berdi. ${k.uz}da nechta ${o.uz} qoldi?`,
          `У ${k.gen} было ${ruN(a, o.ru)}. ${k.ru} ${v(k, 'получил')} ещё ${ruN(b, o.ru)}, а потом ${c} ${v(k, 'отдал')} сестрёнке. Сколько ${o.ru[2]} осталось у ${k.gen}?`,
          `${k.uz} had ${enN(a, o.en)}. ${k.f ? 'She' : 'He'} got ${b} more, then gave ${c} to ${k.f ? 'her' : 'his'} little sister. How many ${o.en[1]} are left?`,
        ),
        res,
        [
          T(
            `Avval nechta bo'ldi: $${a}+${b}=${a + b}$.`,
            `Сначала сколько стало: $${a}+${b}=${a + b}$.`,
            `First, how many there were: $${a}+${b}=${a + b}$.`,
          ),
          T(
            `Keyin berilganini ayiramiz: $${a + b}-${c}=${res}$.`,
            `Потом вычитаем отданное: $${a + b}-${c}=${res}$.`,
            `Then subtract the ones given away: $${a + b}-${c}=${res}$.`,
          ),
        ],
        [
          T(
            'Masala ikki qadamda yechiladi.',
            'Задача решается в два действия.',
            'This problem takes two steps.',
          ),
          T(
            "Avval qo'shing (yana oldi), keyin ayiring (berdi).",
            'Сначала сложите (получил), потом вычтите (отдал).',
            'First add (got more), then subtract (gave away).',
          ),
          S(`$${a + b}-${c}$`),
        ],
        `${a}+${b}-${c}`,
      );
    },
  },
};

type Shape = {
  uz: string;
  ru: string;
  ruGenPl: string;
  ruF: Forms3;
  en: string;
  enPl: string;
  n: number;
};
const SHAPES: Shape[] = [
  {
    uz: 'uchburchak',
    ru: 'треугольника',
    ruGenPl: 'треугольников',
    ruF: ['треугольник', 'треугольника', 'треугольников'],
    en: 'triangle',
    enPl: 'triangles',
    n: 3,
  },
  {
    uz: 'kvadrat',
    ru: 'квадрата',
    ruGenPl: 'квадратов',
    ruF: ['квадрат', 'квадрата', 'квадратов'],
    en: 'square',
    enPl: 'squares',
    n: 4,
  },
  {
    uz: "to'g'ri to'rtburchak",
    ru: 'прямоугольника',
    ruGenPl: 'прямоугольников',
    ruF: ['прямоугольник', 'прямоугольника', 'прямоугольников'],
    en: 'rectangle',
    enPl: 'rectangles',
    n: 4,
  },
  {
    uz: 'beshburchak',
    ru: 'пятиугольника',
    ruGenPl: 'пятиугольников',
    ruF: ['пятиугольник', 'пятиугольника', 'пятиугольников'],
    en: 'pentagon',
    enPl: 'pentagons',
    n: 5,
  },
  {
    uz: 'oltiburchak',
    ru: 'шестиугольника',
    ruGenPl: 'шестиугольников',
    ruF: ['шестиугольник', 'шестиугольника', 'шестиугольников'],
    en: 'hexagon',
    enPl: 'hexagons',
    n: 6,
  },
];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const shapes: SkillDef = {
  id: 'g1-shapes',
  title: T('Geometrik shakllar', 'Геометрические фигуры', 'Geometric shapes'),
  theory: T(
    "Atrofimizdagi narsalar shakllarga o'xshaydi: doira (tanga), uchburchak, kvadrat, to'g'ri to'rtburchak (daftar varag'i). Ko'pburchakning tomonlari — uni chegaralovchi to'g'ri chiziqlar, burchaklari (uchlari) — tomonlar uchrashadigan joylar. Uchburchakda $3$ ta tomon va $3$ ta burchak, kvadrat va to'g'ri to'rtburchakda $4$ tadan, beshburchakda $5$ tadan bor. Kvadratning hamma tomonlari teng. Doirada tomon ham, burchak ham yo'q. Masalan, $2$ ta uchburchakda jami $3+3=6$ ta burchak. Tipik xato: bitta burchakni ikki marta sanash — sanashni bir uchidan boshlab, aylana bo'ylab yuring.",
    'Предметы вокруг нас похожи на фигуры: круг (монета), треугольник, квадрат, прямоугольник (лист тетради). Стороны многоугольника — это ограничивающие его отрезки, углы (вершины) — точки, где стороны встречаются. У треугольника $3$ стороны и $3$ угла, у квадрата и прямоугольника — по $4$, у пятиугольника — по $5$. У квадрата все стороны равны. У круга нет ни сторон, ни углов. Например, у $2$ треугольников всего $3+3=6$ углов. Типичная ошибка: посчитать один угол дважды — начинайте с одной вершины и обходите фигуру по кругу.',
    'Things around us look like shapes: a circle (a coin), a triangle, a square, a rectangle (a page of a notebook). The sides of a polygon are the straight lines around it, and its corners (vertices) are where the sides meet. A triangle has $3$ sides and $3$ corners, a square and a rectangle have $4$ of each, a pentagon has $5$. All sides of a square are equal. A circle has no sides and no corners. For example, $2$ triangles have $3+3=6$ corners in all. Typical mistake: counting a corner twice — start at one corner and go around the shape.',
  ),
  templates: {
    easy: (r) => {
      const circle = r.int(0, 5) === 0;
      if (circle) {
        const sides = r.int(0, 1) === 1;
        return num(
          sides
            ? T(
                "Doiraning nechta to'g'ri tomoni bor?",
                'Сколько прямых сторон у круга?',
                'How many straight sides does a circle have?',
              )
            : T(
                'Doiraning nechta burchagi bor?',
                'Сколько углов у круга?',
                'How many corners does a circle have?',
              ),
          0,
          [
            T(
              'Doira egri chiziq bilan chegaralangan.',
              'Круг ограничен кривой линией.',
              'A circle is bounded by a curved line.',
            ),
            T(
              "Unda to'g'ri tomonlar ham, burchaklar ham yo'q: $0$.",
              'У него нет ни прямых сторон, ни углов: $0$.',
              'It has no straight sides and no corners: $0$.',
            ),
          ],
          [
            T('Tangani tasavvur qiling.', 'Представьте монету.', 'Picture a coin.'),
            T(
              'Uning chetida «sinish» joyi bormi?',
              'Есть ли на его краю «изломы»?',
              'Does its edge have any sharp turns?',
            ),
            T(
              "Hech narsa yo'q bo'lsa, qaysi son yoziladi?",
              'Какое число пишут, если ничего нет?',
              'Which number do we write when there is nothing?',
            ),
          ],
          '0',
        );
      }
      const sh = r.pick(SHAPES);
      const sides = r.int(0, 1) === 1;
      return num(
        sides
          ? T(
              `${cap(sh.uz)}ning nechta tomoni bor?`,
              `Сколько сторон у ${sh.ru}?`,
              `How many sides does a ${sh.en} have?`,
            )
          : T(
              `${cap(sh.uz)}ning nechta burchagi bor?`,
              `Сколько углов у ${sh.ru}?`,
              `How many corners does a ${sh.en} have?`,
            ),
        sh.n,
        [
          T(
            `${cap(sh.uz)}ni chizib, ${sides ? 'tomonlarini' : 'burchaklarini'} bittadan sanaymiz.`,
            `Нарисуем ${sh.ruF[0]} и посчитаем ${sides ? 'стороны' : 'углы'} по одной.`,
            `Draw a ${sh.en} and count its ${sides ? 'sides' : 'corners'} one by one.`,
          ),
          T(`Jami: $${sh.n}$.`, `Всего: $${sh.n}$.`, `In all: $${sh.n}$.`),
        ],
        [
          T(
            `${cap(sh.uz)}ni daftarga chizing.`,
            `Нарисуйте ${sh.ruF[0]} в тетради.`,
            `Draw a ${sh.en} in your notebook.`,
          ),
          T(
            `Bir uchidan boshlab aylanib chiqing va ${sides ? 'tomonlarni' : 'burchaklarni'} sanang.`,
            `Начните с одной вершины, обойдите фигуру и посчитайте ${sides ? 'стороны' : 'углы'}.`,
            `Start at one corner, go all the way around and count the ${sides ? 'sides' : 'corners'}.`,
          ),
          T(
            "Ko'pburchakda tomonlar va burchaklar soni teng.",
            'У многоугольника сторон столько же, сколько углов.',
            'A polygon has as many sides as corners.',
          ),
        ],
        `${sh.n}`,
      );
    },
    medium: (r) => {
      const sh = r.pick(SHAPES);
      const k = r.int(2, 4);
      const tot = sh.n * k;
      const sum = Array(k).fill(sh.n).join('+');
      return num(
        T(
          `${k} ta ${sh.uz}da jami nechta burchak bor?`,
          `Сколько всего углов у ${k} ${sh.ruGenPl}?`,
          `How many corners do ${k} ${sh.enPl} have in all?`,
        ),
        tot,
        [
          T(
            `Bitta ${sh.uz}da $${sh.n}$ ta burchak.`,
            `У одного ${sh.ru} $${sh.n}$ ${ruW(sh.n, ['угол', 'угла', 'углов'])}.`,
            `One ${sh.en} has $${sh.n}$ corners.`,
          ),
          S(`$${sum}=${tot}$`),
        ],
        [
          T(
            `Bitta ${sh.uz}da nechta burchak bor?`,
            `Сколько углов у одного ${sh.ru}?`,
            `How many corners does one ${sh.en} have?`,
          ),
          T(
            `Har bir shakl uchun shu sonni qo'shib boring.`,
            'Прибавляйте это число для каждой фигуры.',
            'Add that number once for each shape.',
          ),
          S(`$${sum}$`),
        ],
        `${sh.n}*${k}`,
      );
    },
    hard: (r) => {
      const a = r.int(1, 4);
      const b = r.int(1, 3);
      const sq = r.pick([SHAPES[1], SHAPES[3]]) as Shape;
      const tot = 3 * a + sq.n * b;
      return num(
        T(
          `Malika ${a} ta uchburchak va ${b} ta ${sq.uz} chizdi. Hamma shakllarda jami nechta tomon bor?`,
          `Малика нарисовала ${ruN(a, SHAPES[0]!.ruF)} и ${ruN(b, sq.ruF)}. Сколько всего сторон у всех фигур?`,
          `Malika drew ${a} triangle${a > 1 ? 's' : ''} and ${b} ${b > 1 ? sq.enPl : sq.en}. How many sides do all the shapes have in total?`,
        ),
        tot,
        [
          T(
            `Uchburchaklarda: $${a}\\cdot 3=${3 * a}$ ta tomon.`,
            `У треугольников: $${a}\\cdot 3=${3 * a}$ ${ruW(3 * a, ['сторона', 'стороны', 'сторон'])}.`,
            `Triangles: $${a}\\cdot 3=${3 * a}$ sides.`,
          ),
          T(
            `${cap(sq.uz)}larda: $${b}\\cdot ${sq.n}=${sq.n * b}$ ta tomon.`,
            `У ${sq.ruGenPl}: $${b}\\cdot ${sq.n}=${sq.n * b}$ ${ruW(sq.n * b, ['сторона', 'стороны', 'сторон'])}.`,
            `${cap(sq.enPl)}: $${b}\\cdot ${sq.n}=${sq.n * b}$ sides.`,
          ),
          S(`$${3 * a}+${sq.n * b}=${tot}$`),
        ],
        [
          T(
            'Har bir shakl turida bitta shaklning tomonlari nechta?',
            'Сколько сторон у одной фигуры каждого вида?',
            'How many sides does one shape of each kind have?',
          ),
          T(
            `Uchburchakda $3$ ta, ${sq.uz}da $${sq.n}$ ta tomon — har birini shakllar soniga ko'paytiring.`,
            `У треугольника $3$ стороны, у другой фигуры $${sq.n}$ — умножьте на количество.`,
            `A triangle has $3$ sides, a ${sq.en} has $${sq.n}$ — multiply by how many there are.`,
          ),
          S(`$${3 * a}+${sq.n * b}$`),
        ],
        `3*${a}+${sq.n}*${b}`,
      );
    },
  },
};

const length: SkillDef = {
  id: 'g1-length',
  title: T('Uzunlik, santimetr', 'Длина, сантиметр', 'Length in centimetres'),
  theory: T(
    "Uzunlikni chizg'ich bilan o'lchaymiz. Uzunlik birligi — santimetr, qisqacha $\\text{sm}$ (ruschada $\\text{см}$, inglizchada $\\text{cm}$). O'lchashda chizg'ichning $0$ belgisini narsaning bir uchiga qo'yamiz va ikkinchi uchi qaysi songa to'g'ri kelishiga qaraymiz. Uzunliklarni qo'shish va ayirish mumkin: $5$ sm va $3$ sm lik kesmalar birga $5+3=8$ sm; $9$ sm lik tasma $4$ sm lik tasmadan $9-4=5$ sm uzun. Tipik xato: chizg'ichni $0$ dan emas, $1$ dan boshlab o'lchash — natija $1$ sm ga ortiq chiqadi (aslida oxirgi sondan $1$ ni ayirish kerak).",
    'Длину измеряют линейкой. Единица длины — сантиметр, кратко $\\text{см}$. При измерении ставим отметку $0$ линейки к одному концу предмета и смотрим, на какое число приходится другой конец. Длины можно складывать и вычитать: отрезки $5$ см и $3$ см вместе дают $5+3=8$ см; лента $9$ см длиннее ленты $4$ см на $9-4=5$ см. Типичная ошибка: прикладывать линейку не от $0$, а от $1$ — тогда показание получается на $1$ см больше настоящего (из него нужно вычесть $1$).',
    'We measure length with a ruler. The unit of length is the centimetre, written $\\text{cm}$. To measure, put the $0$ mark of the ruler at one end of the object and read the number at the other end. Lengths can be added and subtracted: segments of $5$ cm and $3$ cm together make $5+3=8$ cm; a $9$ cm ribbon is $9-4=5$ cm longer than a $4$ cm ribbon. Typical mistake: starting the ruler at $1$ instead of $0$ — the reading comes out $1$ cm too long (subtract $1$ from it).',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(6, 20);
      const b = r.int(2, a - 1);
      return num(
        T(
          `Qalam ${a} sm, o'chirg'ich ${b} sm uzunlikda. Qalam o'chirg'ichdan necha santimetr uzun?`,
          `Длина карандаша ${a} см, длина ластика ${b} см. На сколько сантиметров карандаш длиннее ластика?`,
          `A pencil is ${a} cm long and an eraser is ${b} cm long. How many centimetres longer is the pencil?`,
        ),
        a - b,
        [
          T(
            '«Qanchaga uzun» — kattasidan kichigini ayiramiz.',
            '«На сколько длиннее» — из большего вычитаем меньшее.',
            '"How much longer" — subtract the smaller length from the larger.',
          ),
          T(`$${a}-${b}=${a - b}$ sm`, `$${a}-${b}=${a - b}$ см`, `$${a}-${b}=${a - b}$ cm`),
        ],
        [
          T('Qaysi narsa uzunroq?', 'Какой предмет длиннее?', 'Which object is longer?'),
          T(
            'Farqni topish uchun ayirish kerak.',
            'Чтобы найти разницу, нужно вычитать.',
            'To find the difference, subtract.',
          ),
          S(`$${a}-${b}$`),
        ],
        `${a}-${b}`,
      );
    },
    medium: (r) => {
      const a = r.int(3, 12);
      const b = r.int(2, 20 - a);
      return num(
        T(
          `Ikki kesma uchma-uch qo'yildi: biri ${a} sm, ikkinchisi ${b} sm. Hosil bo'lgan kesmaning uzunligi necha santimetr?`,
          `Два отрезка приложили друг к другу: один ${a} см, другой ${b} см. Какова длина получившегося отрезка в сантиметрах?`,
          `Two segments are placed end to end: one is ${a} cm and the other is ${b} cm. How long is the new segment in centimetres?`,
        ),
        a + b,
        [
          T(
            "Kesmalar birlashdi — uzunliklarni qo'shamiz.",
            'Отрезки объединили — складываем длины.',
            'The segments are joined — add the lengths.',
          ),
          T(`$${a}+${b}=${a + b}$ sm`, `$${a}+${b}=${a + b}$ см`, `$${a}+${b}=${a + b}$ cm`),
        ],
        [
          T(
            'Birlashtirilganda uzunlik ortadimi yoki kamaydimi?',
            'При соединении длина увеличилась или уменьшилась?',
            'When joined, does the length grow or shrink?',
          ),
          T("Ikkala uzunlikni qo'shing.", 'Сложите обе длины.', 'Add both lengths.'),
          S(`$${a}+${b}$`),
        ],
        `${a}+${b}`,
      );
    },
    hard: (r) => {
      const a = r.int(14, 20);
      const b = r.int(2, 6);
      const c = r.int(2, a - b - 2);
      const res = a - b - c;
      return num(
        T(
          `Lenta ${a} sm edi. Undan avval ${b} sm, keyin yana ${c} sm kesib olindi. Necha santimetr lenta qoldi?`,
          `Длина ленты была ${a} см. От неё отрезали сначала ${b} см, а потом ещё ${c} см. Сколько сантиметров ленты осталось?`,
          `A ribbon was ${a} cm long. First ${b} cm was cut off, then another ${c} cm. How many centimetres of ribbon are left?`,
        ),
        res,
        [
          T(
            `Birinchi kesishdan keyin: $${a}-${b}=${a - b}$ sm.`,
            `После первого раза: $${a}-${b}=${a - b}$ см.`,
            `After the first cut: $${a}-${b}=${a - b}$ cm.`,
          ),
          T(
            `Ikkinchi kesishdan keyin: $${a - b}-${c}=${res}$ sm.`,
            `После второго раза: $${a - b}-${c}=${res}$ см.`,
            `After the second cut: $${a - b}-${c}=${res}$ cm.`,
          ),
        ],
        [
          T(
            'Lenta ikki marta qisqardi.',
            'Лента укорачивалась два раза.',
            'The ribbon got shorter twice.',
          ),
          T(
            "Har bir kesilgan bo'lakni ketma-ket ayiring.",
            'Вычтите отрезанные куски по очереди.',
            'Subtract the cut pieces one after another.',
          ),
          S(`$${a - b}-${c}$`),
        ],
        `${a}-${b}-${c}`,
      );
    },
  },
};

/* =============================== GRADE 2 =============================== */

const numbers100: SkillDef = {
  id: 'g2-numbers-100',
  title: T('100 gacha sonlar', 'Числа до 100', 'Numbers to 100'),
  theory: T(
    "Ikki xonali son o'nliklar va birliklardan tuziladi: $47$ — bu $4$ o'nlik va $7$ birlik. O'nliklar bilan sanash: $10, 20, 30, \\dots, 100$; $10$ ta o'nlik $100$ ni (bir yuzni) hosil qiladi. Ikki xonali sonlarni taqqoslashda avval o'nliklar, ular teng bo'lsa, birliklar solishtiriladi: $52>48$, chunki $5$ o'nlik $4$ o'nlikdan ko'p; $63<67$. Sondan $10$ ta katta son topish uchun o'nliklar raqamini $1$ ga oshiramiz: $34+10=44$. Tipik xato: $29$ dan keyin $210$ deb yozish — to'g'ri javob $30$.",
    'Двузначное число состоит из десятков и единиц: $47$ — это $4$ десятка и $7$ единиц. Счёт десятками: $10, 20, 30, \\dots, 100$; $10$ десятков составляют $100$ (сотню). Сравнивая двузначные числа, сначала сравнивают десятки, а если они равны — единицы: $52>48$, потому что $5$ десятков больше $4$; $63<67$. Чтобы найти число на $10$ больше, увеличиваем цифру десятков на $1$: $34+10=44$. Типичная ошибка: после $29$ написать $210$ — правильно $30$.',
    'A two-digit number is made of tens and ones: $47$ is $4$ tens and $7$ ones. Counting in tens: $10, 20, 30, \\dots, 100$; ten tens make $100$ (one hundred). To compare two-digit numbers, compare the tens first, and if they are equal, compare the ones: $52>48$ because $5$ tens are more than $4$ tens; $63<67$. To find the number that is $10$ more, increase the tens digit by $1$: $34+10=44$. Typical mistake: writing $210$ after $29$ — the correct next number is $30$.',
  ),
  templates: {
    easy: (r) => {
      const after = r.int(0, 1) === 1;
      const n = after ? r.int(19, 99) : r.int(20, 100);
      const ans = after ? n + 1 : n - 1;
      return num(
        after
          ? T(
              `$${n}$ dan keyin qaysi son keladi?`,
              `Какое число идёт сразу после $${n}$?`,
              `Which number comes right after $${n}$?`,
            )
          : T(
              `$${n}$ dan oldin qaysi son keladi?`,
              `Какое число стоит сразу перед $${n}$?`,
              `Which number comes right before $${n}$?`,
            ),
        ans,
        [
          after
            ? T(
                'Keyingi son $1$ ta katta.',
                'Следующее число на $1$ больше.',
                'The next number is $1$ more.',
              )
            : T(
                'Oldingi son $1$ ta kichik.',
                'Предыдущее число на $1$ меньше.',
                'The previous number is $1$ less.',
              ),
          S(after ? `$${n}+1=${ans}$` : `$${n}-1=${ans}$`),
        ],
        [
          T('Birliklar raqamiga qarang.', 'Посмотрите на цифру единиц.', 'Look at the ones digit.'),
          after
            ? T(
                "Birliklar $9$ bo'lsa, keyingi son yangi o'nlikdan boshlanadi.",
                'Если единиц $9$, следующее число начинает новый десяток.',
                'If the ones digit is $9$, the next number starts a new ten.',
              )
            : T(
                "Birliklar $0$ bo'lsa, oldingi son $9$ bilan tugaydi.",
                'Если единиц $0$, предыдущее число оканчивается на $9$.',
                'If the ones digit is $0$, the previous number ends in $9$.',
              ),
          S(after ? `$${n}+1$` : `$${n}-1$`),
        ],
        after ? `${n}+1` : `${n}-1`,
      );
    },
    medium: (r) => {
      const more = r.int(0, 1) === 1;
      const n = more ? r.int(10, 89) : r.int(20, 99);
      const ans = more ? n + 10 : n - 10;
      return num(
        more
          ? T(
              `$${n}$ dan $10$ ta katta sonni toping.`,
              `Найдите число на $10$ больше, чем $${n}$.`,
              `Find the number that is $10$ more than $${n}$.`,
            )
          : T(
              `$${n}$ dan $10$ ta kichik sonni toping.`,
              `Найдите число на $10$ меньше, чем $${n}$.`,
              `Find the number that is $10$ less than $${n}$.`,
            ),
        ans,
        [
          more
            ? T(
                `O'nliklar bittaga ko'payadi: $${Math.floor(n / 10)}\\to${Math.floor(n / 10) + 1}$, birliklar o'zgarmaydi.`,
                `Десятков становится на один больше: $${Math.floor(n / 10)}\\to${Math.floor(n / 10) + 1}$, единицы не меняются.`,
                `The tens go up by one: $${Math.floor(n / 10)}\\to${Math.floor(n / 10) + 1}$, the ones stay the same.`,
              )
            : T(
                `O'nliklar bittaga kamayadi: $${Math.floor(n / 10)}\\to${Math.floor(n / 10) - 1}$, birliklar o'zgarmaydi.`,
                `Десятков становится на один меньше: $${Math.floor(n / 10)}\\to${Math.floor(n / 10) - 1}$, единицы не меняются.`,
                `The tens go down by one: $${Math.floor(n / 10)}\\to${Math.floor(n / 10) - 1}$, the ones stay the same.`,
              ),
          S(more ? `$${n}+10=${ans}$` : `$${n}-10=${ans}$`),
        ],
        [
          T("$10$ — bu bitta o'nlik.", '$10$ — это один десяток.', '$10$ is one ten.'),
          T(
            "Faqat o'nliklar raqamini o'zgartiring.",
            'Меняется только цифра десятков.',
            'Only the tens digit changes.',
          ),
          S(more ? `$${n}+10$` : `$${n}-10$`),
        ],
        more ? `${n}+10` : `${n}-10`,
      );
    },
    hard: (r) => {
      const [a, b] = distinct(r, 1, 9, 2) as [number, number];
      const xs = r.shuffle([10 * a + b, 10 * b + a, 11 * a, 11 * b]);
      const big = r.int(0, 1) === 1;
      const ans = big ? Math.max(...xs) : Math.min(...xs);
      const sorted = [...xs].sort((p, q) => p - q);
      return mc(
        big
          ? T(
              `Eng katta sonni toping: $${seqTex(xs)}$`,
              `Найдите самое большое число: $${seqTex(xs)}$`,
              `Find the greatest number: $${seqTex(xs)}$`,
            )
          : T(
              `Eng kichik sonni toping: $${seqTex(xs)}$`,
              `Найдите самое маленькое число: $${seqTex(xs)}$`,
              `Find the smallest number: $${seqTex(xs)}$`,
            ),
        `$${ans}$`,
        xs.filter((x) => x !== ans).map((x) => `$${x}$`),
        [
          T(
            "Avval o'nliklarni, so'ng birliklarni solishtiramiz.",
            'Сначала сравниваем десятки, потом единицы.',
            'Compare the tens first, then the ones.',
          ),
          T(
            `Tartib: $${sorted.join('<')}$, javob $${ans}$.`,
            `Порядок: $${sorted.join('<')}$, ответ $${ans}$.`,
            `Order: $${sorted.join('<')}$, answer $${ans}$.`,
          ),
        ],
        [
          T(
            "Raqamlar bir xil, lekin joylari har xil — o'nliklar muhimroq.",
            'Цифры одни и те же, но стоят на разных местах — десятки важнее.',
            'The digits are the same but in different places — the tens matter more.',
          ),
          T(
            `O'nliklar raqamlari: $${xs.map((x) => Math.floor(x / 10)).join(',\\ ')}$ — ${big ? 'eng kattasi' : 'eng kichigi'} qaysi?`,
            `Цифры десятков: $${xs.map((x) => Math.floor(x / 10)).join(',\\ ')}$ — какая ${big ? 'самая большая' : 'самая маленькая'}?`,
            `The tens digits are $${xs.map((x) => Math.floor(x / 10)).join(',\\ ')}$ — which is the ${big ? 'greatest' : 'smallest'}?`,
          ),
          T(
            "O'nliklari teng ikki sonni birliklar bo'yicha solishtiring.",
            'Два числа с одинаковыми десятками сравните по единицам.',
            'Compare two numbers with the same tens by their ones.',
          ),
        ],
        `${big ? 'Max' : 'Min'}(${xs.join(', ')})`,
        String(ans),
      );
    },
  },
};

const placeValue: SkillDef = {
  id: 'g2-place-value',
  title: T(
    "Xona birliklari: o'nlik va birlik",
    'Разряды: десятки и единицы',
    'Place value: tens and ones',
  ),
  theory: T(
    "Ikki xonali sonda har bir raqamning o'z o'rni (xonasi) bor: o'ngdagi raqam — birliklar xonasi, chapdagi raqam — o'nliklar xonasi. $58$ sonida $5$ o'nlik ($50$) va $8$ birlik bor, shuning uchun $58=50+8$ — bu xona qo'shiluvchilari yig'indisi. Bir xil raqam turli xonada turli qiymatga ega: $35$ dagi $3$ — bu $30$, $53$ dagi $3$ esa — $3$. $6$ o'nlik va $0$ birlik — $60$. Tipik xato: «$4$ o'nlik $7$ birlik» ni $4+7=11$ deb hisoblash — to'g'risi $40+7=47$.",
    'В двузначном числе у каждой цифры своё место (разряд): правая цифра — разряд единиц, левая — разряд десятков. В числе $58$ есть $5$ десятков ($50$) и $8$ единиц, поэтому $58=50+8$ — это сумма разрядных слагаемых. Одна и та же цифра в разных разрядах значит разное: $3$ в числе $35$ — это $30$, а $3$ в числе $53$ — просто $3$. $6$ десятков и $0$ единиц — это $60$. Типичная ошибка: считать «$4$ десятка $7$ единиц» как $4+7=11$ — правильно $40+7=47$.',
    'In a two-digit number every digit has its own place: the right digit is in the ones place and the left digit is in the tens place. The number $58$ has $5$ tens ($50$) and $8$ ones, so $58=50+8$ — the expanded form. The same digit means different amounts in different places: the $3$ in $35$ is $30$, but the $3$ in $53$ is just $3$. $6$ tens and $0$ ones make $60$. Typical mistake: reading "$4$ tens $7$ ones" as $4+7=11$ — the correct number is $40+7=47$.',
  ),
  templates: {
    easy: (r) => {
      const n = r.int(11, 99);
      const tens = r.int(0, 1) === 1;
      const t = Math.floor(n / 10);
      const o = n % 10;
      return num(
        tens
          ? T(
              `$${n}$ sonida nechta o'nlik bor?`,
              `Сколько десятков в числе $${n}$?`,
              `How many tens are in $${n}$?`,
            )
          : T(
              `$${n}$ sonining birliklar xonasida qaysi raqam turibdi?`,
              `Какая цифра стоит в разряде единиц числа $${n}$?`,
              `Which digit is in the ones place of $${n}$?`,
            ),
        tens ? t : o,
        [
          S(`$${n}=${10 * t}+${o}$`),
          tens
            ? T(
                `$${10 * t}$ — bu $${t}$ ta o'nlik.`,
                `$${10 * t}$ — это $${t}$ ${ruW(t, ['десяток', 'десятка', 'десятков'])}.`,
                `$${10 * t}$ is $${t}$ ten${t === 1 ? '' : 's'}.`,
              )
            : T(`Birliklar: $${o}$.`, `Единиц: $${o}$.`, `Ones: $${o}$.`),
        ],
        [
          T(
            "Chapdagi raqam — o'nliklar, o'ngdagi — birliklar.",
            'Левая цифра — десятки, правая — единицы.',
            'The left digit is tens, the right digit is ones.',
          ),
          T(
            `$${n}$ ni xona qo'shiluvchilariga ajrating.`,
            `Разложите $${n}$ на разрядные слагаемые.`,
            `Write $${n}$ in expanded form.`,
          ),
          S(`$${n}=${10 * t}+${o}$`),
        ],
        tens ? `floor(${n}/10)` : `${n}-10*floor(${n}/10)`,
      );
    },
    medium: (r) => {
      const t = r.int(1, 9);
      const o = r.int(t === 1 ? 1 : 0, 9);
      const n = 10 * t + o;
      return num(
        T(
          `$${t}$ ta o'nlik va $${o}$ ta birlikdan iborat sonni yozing.`,
          `Запишите число, в котором $${t}$ ${ruW(t, ['десяток', 'десятка', 'десятков'])} и $${o}$ ${ruW(o, ['единица', 'единицы', 'единиц'])}.`,
          `Write the number that has $${t}$ tens and $${o}$ ones.`,
        ),
        n,
        [
          T(
            `$${t}$ o'nlik — bu $${10 * t}$.`,
            `$${t}$ дес. — это $${10 * t}$.`,
            `$${t}$ tens is $${10 * t}$.`,
          ),
          S(`$${10 * t}+${o}=${n}$`),
        ],
        [
          T("Bitta o'nlik nechaga teng?", 'Чему равен один десяток?', 'How much is one ten?'),
          T(
            `O'nliklarni $10$ ga ko'paytiring va birliklarni qo'shing.`,
            'Умножьте десятки на $10$ и прибавьте единицы.',
            'Multiply the tens by $10$ and add the ones.',
          ),
          S(`$${10 * t}+${o}$`),
        ],
        `10*${t}+${o}`,
      );
    },
    hard: (r) => {
      const t = r.int(1, 6);
      const o = r.int(0, 9);
      const k = r.int(1, 9 - t);
      const n = 10 * t + o;
      const ans = n + 10 * k;
      return num(
        T(
          `$${n}$ soniga $${k}$ ta o'nlik qo'shildi. Qaysi son hosil bo'ldi?`,
          `К числу $${n}$ прибавили $${k}$ ${ruW(k, ['десяток', 'десятка', 'десятков'])}. Какое число получилось?`,
          `$${k}$ tens were added to $${n}$. What number is it now?`,
        ),
        ans,
        [
          T(
            `$${k}$ ta o'nlik — bu $${10 * k}$.`,
            `$${k}$ дес. — это $${10 * k}$.`,
            `$${k}$ tens is $${10 * k}$.`,
          ),
          T(
            `O'nliklar: $${t}+${k}=${t + k}$, birliklar o'zgarmaydi: $${o}$.`,
            `Десятки: $${t}+${k}=${t + k}$, единицы не меняются: $${o}$.`,
            `Tens: $${t}+${k}=${t + k}$, ones stay the same: $${o}$.`,
          ),
          S(`$${n}+${10 * k}=${ans}$`),
        ],
        [
          T(
            "O'nlik qo'shilganda qaysi xona o'zgaradi?",
            'Какой разряд меняется, когда прибавляют десятки?',
            'Which place changes when you add tens?',
          ),
          T(
            `O'nliklar raqamiga $${k}$ ni qo'shing.`,
            `Прибавьте $${k}$ к цифре десятков.`,
            `Add $${k}$ to the tens digit.`,
          ),
          S(`$${n}+${10 * k}$`),
        ],
        `${n}+10*${k}`,
      );
    },
  },
};

const addSub100: SkillDef = {
  id: 'g2-add-sub-100',
  title: T(
    "100 ichida qo'shish va ayirish",
    'Сложение и вычитание в пределах 100',
    'Adding and subtracting within 100',
  ),
  theory: T(
    "Ikki xonali sonlarni qo'shishda o'nliklarni o'nliklarga, birliklarni birliklarga qo'shamiz: $34+25$: $30+20=50$, $4+5=9$, javob $59$. Agar birliklar yig'indisi $10$ dan oshsa, yangi o'nlik hosil bo'ladi: $38+27$: $8+7=15$, demak, $50+15=65$. Ayirishda birliklar yetmasa, bitta o'nlikni «maydalaymiz»: $52-17$: $52-10=42$, $42-7=35$. Javobni teskari amal bilan tekshiring: $35+17=52$. Tipik xato: birliklardan hosil bo'lgan o'nlikni o'nliklarga qo'shishni unutish ($38+27=55$ deb yozish).",
    'При сложении двузначных чисел складываем десятки с десятками, единицы с единицами: $34+25$: $30+20=50$, $4+5=9$, ответ $59$. Если единиц получилось больше $10$, образуется новый десяток: $38+27$: $8+7=15$, значит, $50+15=65$. При вычитании, если единиц не хватает, «разменяем» один десяток: $52-17$: $52-10=42$, $42-7=35$. Ответ проверяем обратным действием: $35+17=52$. Типичная ошибка: забыть добавить новый десяток ($38+27=55$).',
    'To add two-digit numbers, add tens to tens and ones to ones: $34+25$: $30+20=50$, $4+5=9$, answer $59$. If the ones add up to $10$ or more, they make a new ten: $38+27$: $8+7=15$, so $50+15=65$. When subtracting, if there are not enough ones, break up one ten: $52-17$: $52-10=42$, $42-7=35$. Check with the opposite operation: $35+17=52$. Typical mistake: forgetting the new ten made by the ones ($38+27=55$).',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(11, 79);
      const b = r.int(11, 99 - a);
      const s = a + b;
      const ta = a - (a % 10);
      const tb = b - (b % 10);
      const ones = (a % 10) + (b % 10);
      return num(
        T(`Hisoblang: $${a}+${b}$`, `Вычислите: $${a}+${b}$`, `Compute $${a}+${b}$.`),
        s,
        [
          T(
            `O'nliklar: $${ta}+${tb}=${ta + tb}$; birliklar: $${a % 10}+${b % 10}=${ones}$.`,
            `Десятки: $${ta}+${tb}=${ta + tb}$; единицы: $${a % 10}+${b % 10}=${ones}$.`,
            `Tens: $${ta}+${tb}=${ta + tb}$; ones: $${a % 10}+${b % 10}=${ones}$.`,
          ),
          S(`$${ta + tb}+${ones}=${s}$`),
        ],
        [
          T(
            "Sonlarni o'nlik va birliklarga ajrating.",
            'Разложите числа на десятки и единицы.',
            'Split the numbers into tens and ones.',
          ),
          T(
            "O'nliklarni alohida, birliklarni alohida qo'shing.",
            'Сложите отдельно десятки и отдельно единицы.',
            'Add the tens and the ones separately.',
          ),
          S(`$${ta + tb}+${ones}$`),
        ],
        `${a}+${b}`,
      );
    },
    medium: (r) => {
      const b = r.int(12, 49);
      let a = r.int(b + 5, 98);
      if (a % 10 >= b % 10) a = a - (a % 10) + r.int(0, (b % 10) - 1 < 0 ? 0 : (b % 10) - 1);
      if (a <= b) a = b + 11;
      const d = a - b;
      const tb = b - (b % 10);
      return num(
        T(`Hisoblang: $${a}-${b}$`, `Вычислите: $${a}-${b}$`, `Compute $${a}-${b}$.`),
        d,
        [
          T(
            `Avval o'nliklarni ayiramiz: $${a}-${tb}=${a - tb}$.`,
            `Сначала вычитаем десятки: $${a}-${tb}=${a - tb}$.`,
            `First subtract the tens: $${a}-${tb}=${a - tb}$.`,
          ),
          T(
            `Keyin birliklarni: $${a - tb}-${b % 10}=${d}$.`,
            `Потом единицы: $${a - tb}-${b % 10}=${d}$.`,
            `Then the ones: $${a - tb}-${b % 10}=${d}$.`,
          ),
          T(
            `Tekshirish: $${d}+${b}=${a}$ ✓`,
            `Проверка: $${d}+${b}=${a}$ ✓`,
            `Check: $${d}+${b}=${a}$ ✓`,
          ),
        ],
        [
          T(
            `$${b}$ ni $${tb}$ va $${b % 10}$ ga ajrating.`,
            `Разложите $${b}$ на $${tb}$ и $${b % 10}$.`,
            `Split $${b}$ into $${tb}$ and $${b % 10}$.`,
          ),
          T(
            "Avval o'nliklarni, keyin birliklarni ayiring.",
            'Вычтите сначала десятки, потом единицы.',
            'Subtract the tens first, then the ones.',
          ),
          S(`$${a - tb}-${b % 10}$`),
        ],
        `${a}-${b}`,
      );
    },
    hard: (r) => {
      const k = r.pick(KIDS);
      const p = r.int(60, 99);
      const a = r.int(12, 35);
      const b = r.int(12, p - a - 5);
      const res = p - a - b;
      return num(
        T(
          `Kitobda ${p} bet bor. ${k.uz} birinchi kuni ${a} bet, ikkinchi kuni ${b} bet o'qidi. Yana necha bet o'qishi kerak?`,
          `В книге ${p} страниц${ruW(p, ['а', 'ы', ''])}. ${k.ru} в первый день ${v(k, 'прочитал')} ${a} стр., во второй — ${b} стр. Сколько страниц осталось прочитать?`,
          `A book has ${p} pages. ${k.uz} read ${a} pages on the first day and ${b} pages on the second day. How many pages are left to read?`,
        ),
        res,
        [
          T(
            `Ikki kunda o'qigani: $${a}+${b}=${a + b}$ bet.`,
            `За два дня прочитано: $${a}+${b}=${a + b}$ стр.`,
            `Read in two days: $${a}+${b}=${a + b}$ pages.`,
          ),
          T(
            `Qolgani: $${p}-${a + b}=${res}$ bet.`,
            `Осталось: $${p}-${a + b}=${res}$ стр.`,
            `Left: $${p}-${a + b}=${res}$ pages.`,
          ),
        ],
        [
          T(
            "Avval jami qancha o'qilganini toping.",
            'Сначала найдите, сколько прочитано всего.',
            'First find how many pages were read in all.',
          ),
          T(
            'Keyin buni kitobdagi betlar sonidan ayiring.',
            'Затем вычтите это из числа страниц в книге.',
            'Then subtract that from the pages in the book.',
          ),
          S(`$${p}-${a + b}$`),
        ],
        `${p}-${a}-${b}`,
      );
    },
  },
};

type Box = { uz: string; ru: Forms3; each: string; en: string; item: Obj };
const BOXES: Box[] = [
  {
    uz: 'quti',
    ru: ['коробка', 'коробки', 'коробок'],
    each: 'в каждой',
    en: 'boxes',
    item: OBJ[2]!,
  },
  {
    uz: 'savat',
    ru: ['корзина', 'корзины', 'корзин'],
    each: 'в каждой',
    en: 'baskets',
    item: OBJ[0]!,
  },
  { uz: 'paket', ru: ['пакет', 'пакета', 'пакетов'], each: 'в каждом', en: 'bags', item: OBJ[3]! },
  { uz: 'javon', ru: ['полка', 'полки', 'полок'], each: 'на каждой', en: 'shelves', item: OBJ[1]! },
];

const multMeaning: SkillDef = {
  id: 'g2-mult-meaning',
  title: T(
    "Ko'paytirish va bo'lish ma'nosi",
    'Смысл умножения и деления',
    'Meaning of multiplication and division',
  ),
  theory: T(
    "Ko'paytirish — bir xil qo'shiluvchilarni qisqa yozish: $4+4+4=4\\cdot 3=12$ («$4$ ni $3$ marta olamiz»). $4$ va $3$ — ko'paytuvchilar, $12$ — ko'paytma. Masalan, $5$ ta qutining har birida $2$ tadan qalam bo'lsa, jami $2\\cdot 5=10$ ta qalam. Bo'lish — teng taqsimlash: $12$ ta konfetni $3$ bolaga teng bo'lsak, har biriga $12:3=4$ ta tegadi. Bo'lish ko'paytirishga teskari amal: $4\\cdot 3=12$ bo'lgani uchun $12:3=4$. Tipik xato: ko'paytuvchi bilan qo'shiluvchilar sonini adashtirish ($4+4+4$ ni $4\\cdot 4$ deb yozish).",
    'Умножение — это короткая запись суммы одинаковых слагаемых: $4+4+4=4\\cdot 3=12$ («$4$ взяли $3$ раза»). $4$ и $3$ — множители, $12$ — произведение. Например, если в каждой из $5$ коробок по $2$ карандаша, то всего $2\\cdot 5=10$ карандашей. Деление — это деление поровну: $12$ конфет разделили поровну между $3$ детьми — каждому по $12:3=4$. Деление обратно умножению: так как $4\\cdot 3=12$, то $12:3=4$. Типичная ошибка: путать число слагаемых с самим слагаемым ($4+4+4$ записать как $4\\cdot 4$).',
    'Multiplication is a short way to write a sum of equal addends: $4+4+4=4\\cdot 3=12$ ("$4$ taken $3$ times"). $4$ and $3$ are factors and $12$ is the product. For example, if each of $5$ boxes holds $2$ pencils, there are $2\\cdot 5=10$ pencils in all. Division is sharing equally: $12$ candies shared equally among $3$ children gives each $12:3=4$. Division undoes multiplication: since $4\\cdot 3=12$, we get $12:3=4$. Typical mistake: mixing up the addend with the number of addends (writing $4+4+4$ as $4\\cdot 4$).',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(2, 9);
      const k = r.int(2, 5);
      const sum = Array(k).fill(a).join('+');
      return num(
        T(
          `Yig'indini ko'paytma shaklida yozib hisoblang: $${sum}$`,
          `Замените сумму произведением и вычислите: $${sum}$`,
          `Write the sum as a product and compute it: $${sum}$`,
        ),
        a * k,
        [
          T(
            `$${a}$ soni $${k}$ marta qo'shilgan: $${sum}=${a}\\cdot ${k}$.`,
            `Число $${a}$ взято $${k}$ раз${k < 5 ? 'а' : ''}: $${sum}=${a}\\cdot ${k}$.`,
            `$${a}$ is added $${k}$ times: $${sum}=${a}\\cdot ${k}$.`,
          ),
          S(`$${a}\\cdot ${k}=${a * k}$`),
        ],
        [
          T("Qo'shiluvchilar bir xilmi?", 'Слагаемые одинаковые?', 'Are the addends all the same?'),
          T(
            "Nechta qo'shiluvchi borligini sanang — bu ikkinchi ko'paytuvchi.",
            'Сосчитайте слагаемые — это второй множитель.',
            'Count the addends — that is the second factor.',
          ),
          S(`$${a}\\cdot ${k}$`),
        ],
        `${a}*${k}`,
      );
    },
    medium: (r) => {
      const bx = r.pick(BOXES);
      const k = r.int(2, 6);
      const a = r.int(2, 9);
      const it = bx.item;
      return num(
        T(
          `${k} ta ${bx.uz}ning har birida ${a} tadan ${it.uz} bor. Jami nechta ${it.uz} bor?`,
          `Есть ${ruN(k, bx.ru)}, ${bx.each} по ${ruN(a, it.ru)}. Сколько всего ${it.ru[2]}?`,
          `There are ${k} ${bx.en} with ${a} ${it.en[1]} in each. How many ${it.en[1]} are there in all?`,
        ),
        a * k,
        [
          T(
            `${a} tadan ${k} marta: $${Array(k).fill(a).join('+')}$.`,
            `По ${a} взять ${k} раз: $${Array(k).fill(a).join('+')}$.`,
            `${a} taken ${k} times: $${Array(k).fill(a).join('+')}$.`,
          ),
          S(`$${a}\\cdot ${k}=${a * k}$`),
        ],
        [
          T(
            "Har bir guruhda bir xil miqdor — bu ko'paytirish.",
            'В каждой группе поровну — это умножение.',
            'Equal groups mean multiplication.',
          ),
          T(
            "Bitta guruhdagi sonni guruhlar soniga ko'paytiring.",
            'Умножьте число в одной группе на число групп.',
            'Multiply the number in one group by the number of groups.',
          ),
          S(`$${a}\\cdot ${k}$`),
        ],
        `${a}*${k}`,
      );
    },
    hard: (r) => {
      const k = r.int(2, 5);
      const a = r.int(2, 9);
      const n = a * k;
      const o = r.pick(OBJ);
      return num(
        T(
          `${n} ta ${o.uz}ni ${k} ta bolaga teng bo'lib berishdi. Har bir bolaga nechta ${o.uz} tegdi?`,
          `${cap(ruN(n, o.ru))} разделили поровну между ${k} детьми. Сколько ${o.ru[2]} получил каждый?`,
          `${n} ${o.en[1]} were shared equally among ${k} children. How many ${o.en[1]} did each child get?`,
        ),
        a,
        [
          T(
            "«Teng bo'lib berishdi» — bo'lish amali.",
            '«Разделили поровну» — это деление.',
            '"Shared equally" means division.',
          ),
          S(`$${n}:${k}=${a}$`),
          T(
            `Tekshirish: $${a}\\cdot ${k}=${n}$ ✓`,
            `Проверка: $${a}\\cdot ${k}=${n}$ ✓`,
            `Check: $${a}\\cdot ${k}=${n}$ ✓`,
          ),
        ],
        [
          T(
            'Qaysi amal teng taqsimlashni bildiradi?',
            'Какое действие означает деление поровну?',
            'Which operation means sharing equally?',
          ),
          T(
            `Qaysi sonni $${k}$ ga ko'paytirsak, $${n}$ chiqadi?`,
            `Какое число при умножении на $${k}$ даёт $${n}$?`,
            `Which number times $${k}$ makes $${n}$?`,
          ),
          S(`$${n}:${k}$`),
        ],
        `${n}/${k}`,
      );
    },
  },
};

const times25: SkillDef = {
  id: 'g2-times-2-5',
  title: T("2–5 ga ko'paytirish jadvali", 'Таблица умножения на 2–5', 'Times tables 2–5'),
  theory: T(
    "$2, 3, 4, 5$ ga ko'paytirish jadvalini yod bilish kerak. Har bir keyingi ko'paytma oldingisidan bitta ko'paytuvchiga katta: $3\\cdot 4=12$, $3\\cdot 5=15$ (yana $3$ qo'shildi). $2$ ga ko'paytirish — sonni ikkilantirish: $2\\cdot 7=7+7=14$. $5$ ga ko'paytmalar doim $0$ yoki $5$ bilan tugaydi: $5\\cdot 6=30$. Ko'paytuvchilar o'rnini almashtirish mumkin: $4\\cdot 8=8\\cdot 4=32$. Bo'lish — jadvalni teskari o'qish: $4\\cdot 6=24$, demak $24:4=6$. Tipik xato: ko'paytirish o'rniga qo'shish ($4\\cdot 3=7$).",
    'Таблицу умножения на $2, 3, 4, 5$ нужно знать наизусть. Каждое следующее произведение больше предыдущего на один множитель: $3\\cdot 4=12$, $3\\cdot 5=15$ (прибавили ещё $3$). Умножить на $2$ — значит удвоить: $2\\cdot 7=7+7=14$. Произведения на $5$ всегда оканчиваются на $0$ или $5$: $5\\cdot 6=30$. Множители можно переставлять: $4\\cdot 8=8\\cdot 4=32$. Деление — это таблица, прочитанная наоборот: $4\\cdot 6=24$, значит, $24:4=6$. Типичная ошибка: сложить вместо того, чтобы умножить ($4\\cdot 3=7$).',
    'You need to know the $2, 3, 4$ and $5$ times tables by heart. Each next product is one factor bigger than the previous one: $3\\cdot 4=12$, $3\\cdot 5=15$ (we added another $3$). Multiplying by $2$ means doubling: $2\\cdot 7=7+7=14$. Products of $5$ always end in $0$ or $5$: $5\\cdot 6=30$. Factors can be swapped: $4\\cdot 8=8\\cdot 4=32$. Division is the table read backwards: $4\\cdot 6=24$, so $24:4=6$. Typical mistake: adding instead of multiplying ($4\\cdot 3=7$).',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(2, 5);
      const b = r.int(2, 10);
      const [x, y] = r.int(0, 1) ? [a, b] : [b, a];
      return num(
        T(
          `Hisoblang: $${x}\\cdot ${y}$`,
          `Вычислите: $${x}\\cdot ${y}$`,
          `Compute $${x}\\cdot ${y}$.`,
        ),
        a * b,
        [
          T(
            `$${a}$ ni $${b}$ marta qo'shamiz: $${Array(b).fill(a).join('+')}$.`,
            `Складываем $${a}$ ${b} раз: $${Array(b).fill(a).join('+')}$.`,
            `Add $${a}$ ${b} times: $${Array(b).fill(a).join('+')}$.`,
          ),
          S(`$${x}\\cdot ${y}=${a * b}$`),
        ],
        [
          T(
            `$${a}$ ga ko'paytirish jadvalini eslang.`,
            `Вспомните таблицу умножения на $${a}$.`,
            `Recall the $${a}$ times table.`,
          ),
          T(
            `$${a}\\cdot ${b - 1}=${a * (b - 1)}$ — bunga yana $${a}$ qo'shing.`,
            `$${a}\\cdot ${b - 1}=${a * (b - 1)}$ — прибавьте ещё $${a}$.`,
            `$${a}\\cdot ${b - 1}=${a * (b - 1)}$ — add one more $${a}$.`,
          ),
          S(`$${a * (b - 1)}+${a}$`),
        ],
        `${x}*${y}`,
      );
    },
    hard: (r) => {
      const a = r.int(2, 5);
      const b = r.int(2, 10);
      const p = a * b;
      return num(
        T(
          `Kvadrat o'rniga qaysi son yoziladi: $${a}\\cdot\\square=${p}$?`,
          `Какое число нужно поставить вместо квадратика: $${a}\\cdot\\square=${p}$?`,
          `Which number goes in the box: $${a}\\cdot\\square=${p}$?`,
        ),
        b,
        [
          T(
            `Noma'lum ko'paytuvchi = ko'paytma : ma'lum ko'paytuvchi: $${p}:${a}=${b}$.`,
            `Неизвестный множитель = произведение : известный множитель: $${p}:${a}=${b}$.`,
            `Missing factor = product ÷ known factor: $${p}:${a}=${b}$.`,
          ),
          T(
            `Tekshirish: $${a}\\cdot ${b}=${p}$ ✓`,
            `Проверка: $${a}\\cdot ${b}=${p}$ ✓`,
            `Check: $${a}\\cdot ${b}=${p}$ ✓`,
          ),
        ],
        [
          T(
            `$${a}$ ga ko'paytirish jadvalidan $${p}$ ni toping.`,
            `Найдите $${p}$ в таблице умножения на $${a}$.`,
            `Find $${p}$ in the $${a}$ times table.`,
          ),
          T(
            `$${p}$ ni $${a}$ ga bo'ling.`,
            `Разделите $${p}$ на $${a}$.`,
            `Divide $${p}$ by $${a}$.`,
          ),
          S(`$${p}:${a}$`),
        ],
        `${p}/${a}`,
      );
    },
    // A one-step word problem (medium); the missing factor needs division thinking (hard).
    medium: (r) => {
      const ctx = r.pick([
        {
          a: 2,
          uz: "tovuqning 2 ta oyog'i bor",
          ru: 'у курицы 2 ноги',
          en: 'a hen has 2 legs',
          quz: 'tovuq',
          qru: ['курица', 'курицы', 'куриц'] as Forms3,
          qen: 'hens',
          wuz: 'oyoq',
          wru: 'ног',
          wF: ['нога', 'ноги', 'ног'] as Forms3,
          wen: 'legs',
        },
        {
          a: 3,
          uz: "uch g'ildirakli velosipedda 3 ta g'ildirak bor",
          ru: 'у трёхколёсного велосипеда 3 колеса',
          en: 'a tricycle has 3 wheels',
          quz: 'velosiped',
          qru: ['велосипед', 'велосипеда', 'велосипедов'] as Forms3,
          qen: 'tricycles',
          wuz: "g'ildirak",
          wru: 'колёс',
          wF: ['колесо', 'колеса', 'колёс'] as Forms3,
          wen: 'wheels',
        },
        {
          a: 4,
          uz: "mashinada 4 ta g'ildirak bor",
          ru: 'у машины 4 колеса',
          en: 'a car has 4 wheels',
          quz: 'mashina',
          qru: ['машина', 'машины', 'машин'] as Forms3,
          qen: 'cars',
          wuz: "g'ildirak",
          wru: 'колёс',
          wF: ['колесо', 'колеса', 'колёс'] as Forms3,
          wen: 'wheels',
        },
        {
          a: 5,
          uz: "qo'lda 5 ta barmoq bor",
          ru: 'на руке 5 пальцев',
          en: 'a hand has 5 fingers',
          quz: "qo'l",
          qru: ['рука', 'руки', 'рук'] as Forms3,
          qen: 'hands',
          wuz: 'barmoq',
          wru: 'пальцев',
          wF: ['палец', 'пальца', 'пальцев'] as Forms3,
          wen: 'fingers',
        },
      ]);
      const k = r.int(3, 9);
      const div = r.int(0, 1) === 1;
      const p = ctx.a * k;
      if (div)
        return num(
          T(
            `Jami ${p} ta ${ctx.wuz} sanaldi ${pN(ctx.uz)}. Nechta ${ctx.quz} bor?`,
            `Всего насчитали ${ruN(p, ctx.wF)} ${pN(ctx.ru)}. Сколько здесь ${ctx.qru[2]}?`,
            `In all, ${p} ${ctx.wen} were counted ${pN(ctx.en)}. How many ${ctx.qen} are there?`,
          ),
          k,
          [
            T(
              `Har biriga ${ctx.a} tadan to'g'ri keladi — bo'lamiz.`,
              `На каждого приходится по ${ctx.a} — делим.`,
              `Each one has ${ctx.a} — so divide.`,
            ),
            S(`$${p}:${ctx.a}=${k}$`),
          ],
          [
            T(
              `Bittasida nechta ${ctx.wuz} bor?`,
              'Сколько приходится на одного?',
              `How many ${ctx.wen} does one have?`,
            ),
            T(
              `Qaysi sonni ${ctx.a} ga ko'paytirsak ${p} bo'ladi?`,
              `Какое число, умноженное на ${ctx.a}, даёт ${p}?`,
              `Which number times ${ctx.a} makes ${p}?`,
            ),
            S(`$${p}:${ctx.a}$`),
          ],
          `${p}/${ctx.a}`,
        );
      return num(
        T(
          `${cap(ctx.uz)}. ${k} ta ${ctx.quz}da jami nechta ${ctx.wuz} bor?`,
          `${cap(ctx.ru)}. Сколько всего ${ctx.wru} у ${k} ${ctx.qru[2]}?`,
          `${cap(ctx.en)}. How many ${ctx.wen} do ${k} ${ctx.qen} have in all?`,
        ),
        p,
        [
          T(
            `${ctx.a} tadan ${k} marta olamiz.`,
            `По ${ctx.a} берём ${k} раз.`,
            `Take ${ctx.a}, ${k} times.`,
          ),
          S(`$${ctx.a}\\cdot ${k}=${p}$`),
        ],
        [
          T(
            'Teng guruhlar — qaysi amal?',
            'Равные группы — какое действие?',
            'Equal groups — which operation?',
          ),
          T(
            `Bittasidagi sonni ${k} ga ko'paytiring.`,
            `Умножьте количество у одного на ${k}.`,
            `Multiply the number for one by ${k}.`,
          ),
          S(`$${ctx.a}\\cdot ${k}$`),
        ],
        `${ctx.a}*${k}`,
      );
    },
  },
};

const time: SkillDef = {
  id: 'g2-time',
  title: T('Vaqt va soat', 'Время и часы', 'Time and clocks'),
  theory: T(
    "Vaqt birliklari: $1$ soat $=60$ minut, $1$ sutka $=24$ soat, $1$ hafta $=7$ kun. Soat siferblatida qisqa mil soatni, uzun mil minutni ko'rsatadi; uzun mil bitta raqamdan keyingisiga o'tsa, $5$ minut o'tadi. $8{:}15$ — «sakkizdan o'n besh minut o'tdi». Davomiylikni topish uchun tugash vaqtidan boshlanish vaqtini ayiramiz: dars $9{:}00$ da boshlanib $9{:}45$ da tugasa, u $45$ minut davom etgan. Tipik xato: soatda $100$ minut bor deb hisoblash — $1$ soat $60$ minut, shuning uchun $2$ soat $=120$ minut.",
    'Единицы времени: $1$ час $=60$ минут, $1$ сутки $=24$ часа, $1$ неделя $=7$ дней. На циферблате короткая стрелка показывает часы, длинная — минуты; когда длинная стрелка переходит от одной цифры к следующей, проходит $5$ минут. $8{:}15$ — «пятнадцать минут девятого». Чтобы найти продолжительность, из времени окончания вычитаем время начала: урок начался в $9{:}00$ и закончился в $9{:}45$ — он длился $45$ минут. Типичная ошибка: считать, что в часе $100$ минут, — в часе $60$ минут, поэтому $2$ часа $=120$ минут.',
    'Units of time: $1$ hour $=60$ minutes, $1$ day $=24$ hours, $1$ week $=7$ days. On a clock face the short hand shows the hour and the long hand shows the minutes; each time the long hand moves from one number to the next, $5$ minutes pass. $8{:}15$ means "fifteen minutes past eight". To find how long something lasts, subtract the start time from the end time: a lesson from $9{:}00$ to $9{:}45$ lasts $45$ minutes. Typical mistake: thinking an hour has $100$ minutes — it has $60$, so $2$ hours $=120$ minutes.',
  ),
  templates: {
    easy: (r) => {
      const kind = r.pick([
        {
          f: 60,
          uz: ['soat', 'minut'],
          ru: ['ч', 'минут'],
          ruF: ['минута', 'минуты', 'минут'] as Forms3,
          en: ['hours', 'minutes'],
          max: 5,
        },
        {
          f: 24,
          uz: ['sutka', 'soat'],
          ru: ['сут.', 'часов'],
          ruF: ['час', 'часа', 'часов'] as Forms3,
          en: ['days', 'hours'],
          max: 4,
        },
        {
          f: 7,
          uz: ['hafta', 'kun'],
          ru: ['нед.', 'дней'],
          ruF: ['день', 'дня', 'дней'] as Forms3,
          en: ['weeks', 'days'],
          max: 6,
        },
      ]);
      const k = r.int(2, kind.max);
      return num(
        T(
          `$${k}$ ${kind.uz[0]} necha ${kind.uz[1]}?`,
          `Сколько ${kind.ru[1]} в $${k}$ ${kind.ru[0]}?`,
          `How many ${kind.en[1]} are in $${k}$ ${kind.en[0]}?`,
        ),
        k * kind.f,
        [
          T(
            `$1$ ${kind.uz[0]} $=${kind.f}$ ${kind.uz[1]}.`,
            `$1$ ${kind.ru[0]} $=${kind.f}$ ${ruW(kind.f, kind.ruF)}.`,
            `$1$ ${String(kind.en[0]).replace(/s$/, '')} $=${kind.f}$ ${kind.en[1]}.`,
          ),
          S(`$${kind.f}\\cdot ${k}=${k * kind.f}$`),
        ],
        [
          T(
            `$1$ ${kind.uz[0]}da nechta ${kind.uz[1]} bor?`,
            `Сколько ${kind.ru[1]} в $1$ ${kind.ru[0]}?`,
            `How many ${kind.en[1]} are in $1$ ${String(kind.en[0]).replace(/s$/, '')}?`,
          ),
          T(
            `Shu sonni $${k}$ marta oling.`,
            `Возьмите это число $${k}$ раз${k < 5 ? 'а' : ''}.`,
            `Take that number $${k}$ times.`,
          ),
          S(`$${kind.f}\\cdot ${k}$`),
        ],
        `${kind.f}*${k}`,
      );
    },
    medium: (r) => {
      const h = r.int(7, 18);
      const m1 = 5 * r.int(0, 8);
      const m2 = 5 * r.int(m1 / 5 + 2, 11);
      const d = m2 - m1;
      return num(
        T(
          `Multfilm $${clock(h, m1)}$ da boshlanib, $${clock(h, m2)}$ da tugadi. U necha minut davom etdi?`,
          `Мультфильм начался в $${clock(h, m1)}$ и закончился в $${clock(h, m2)}$. Сколько минут он шёл?`,
          `A cartoon started at $${clock(h, m1)}$ and ended at $${clock(h, m2)}$. How many minutes did it last?`,
        ),
        d,
        [
          T(
            'Soat bir xil, faqat minutlar farq qiladi.',
            'Час один и тот же, различаются только минуты.',
            'The hour is the same; only the minutes differ.',
          ),
          T(`$${m2}-${m1}=${d}$ minut.`, `$${m2}-${m1}=${d}$ мин.`, `$${m2}-${m1}=${d}$ minutes.`),
        ],
        [
          T(
            'Davomiylik = tugash vaqti − boshlanish vaqti.',
            'Продолжительность = конец − начало.',
            'Duration = end time − start time.',
          ),
          T('Minutlarni ayiring.', 'Вычтите минуты.', 'Subtract the minutes.'),
          S(`$${m2}-${m1}$`),
        ],
        `${m2}-${m1}`,
      );
    },
    hard: (r) => {
      const h = r.int(7, 17);
      const m1 = 5 * r.int(6, 11);
      // m2 < m1, so the session is shorter than an hour (60 would be read off the hint).
      const m2 = 5 * r.int(0, 5);
      const d = 60 - m1 + m2;
      return num(
        T(
          `Sport to'garagi $${clock(h, m1)}$ da boshlanib, $${clock(h + 1, m2)}$ da tugadi. Mashg'ulot necha minut davom etdi?`,
          `Тренировка началась в $${clock(h, m1)}$ и закончилась в $${clock(h + 1, m2)}$. Сколько минут она длилась?`,
          `A training session started at $${clock(h, m1)}$ and ended at $${clock(h + 1, m2)}$. How many minutes did it last?`,
        ),
        d,
        [
          T(
            `$${clock(h, m1)}$ dan $${clock(h + 1, 0)}$ gacha: $60-${m1}=${60 - m1}$ minut.`,
            `От $${clock(h, m1)}$ до $${clock(h + 1, 0)}$: $60-${m1}=${60 - m1}$ мин.`,
            `From $${clock(h, m1)}$ to $${clock(h + 1, 0)}$: $60-${m1}=${60 - m1}$ minutes.`,
          ),
          T(
            `$${clock(h + 1, 0)}$ dan $${clock(h + 1, m2)}$ gacha: $${m2}$ minut.`,
            `От $${clock(h + 1, 0)}$ до $${clock(h + 1, m2)}$: $${m2}$ мин.`,
            `From $${clock(h + 1, 0)}$ to $${clock(h + 1, m2)}$: $${m2}$ minutes.`,
          ),
          T(
            `Jami: $${60 - m1}+${m2}=${d}$ minut.`,
            `Всего: $${60 - m1}+${m2}=${d}$ мин.`,
            `Total: $${60 - m1}+${m2}=${d}$ minutes.`,
          ),
        ],
        [
          T(
            "Vaqt soat chegarasidan o'tadi — ikki qismga bo'ling.",
            'Время переходит через целый час — разбейте на две части.',
            'The time crosses a full hour — split it into two parts.',
          ),
          T(
            `Avval $${clock(h + 1, 0)}$ gacha qancha qolganini toping ($1$ soat $=60$ minut).`,
            `Сначала найдите, сколько минут до $${clock(h + 1, 0)}$ ($1$ ч $=60$ мин).`,
            `First find the minutes up to $${clock(h + 1, 0)}$ ($1$ hour $=60$ minutes).`,
          ),
          S(`$${60 - m1}+${m2}$`),
        ],
        `60*${h + 1}+${m2}-(60*${h}+${m1})`,
      );
    },
  },
};

const perimeter: SkillDef = {
  id: 'g2-perimeter',
  title: T('Perimetr', 'Периметр', 'Perimeter'),
  theory: T(
    "Ko'pburchakning perimetri — barcha tomonlari uzunliklarining yig'indisi. Uchburchak tomonlari $3$ sm, $4$ sm va $5$ sm bo'lsa, perimetri $3+4+5=12$ sm. To'g'ri to'rtburchakda qarama-qarshi tomonlar teng, shuning uchun $P=a+b+a+b=(a+b)\\cdot 2$: tomonlari $6$ sm va $2$ sm bo'lsa, $P=(6+2)\\cdot 2=16$ sm. Kvadratning hamma tomonlari teng: $P=a\\cdot 4$. Perimetr uzunlik birliklarida o'lchanadi (sm, dm, m). Tipik xato: to'g'ri to'rtburchakning faqat ikki tomonini qo'shish ($6+2=8$) — to'rttala tomonni ham hisobga oling.",
    'Периметр многоугольника — это сумма длин всех его сторон. Если стороны треугольника $3$ см, $4$ см и $5$ см, его периметр $3+4+5=12$ см. У прямоугольника противоположные стороны равны, поэтому $P=a+b+a+b=(a+b)\\cdot 2$: при сторонах $6$ см и $2$ см $P=(6+2)\\cdot 2=16$ см. У квадрата все стороны равны: $P=a\\cdot 4$. Периметр измеряется в единицах длины (см, дм, м). Типичная ошибка: сложить только две стороны прямоугольника ($6+2=8$) — учитывайте все четыре стороны.',
    'The perimeter of a polygon is the sum of the lengths of all its sides. If a triangle has sides $3$ cm, $4$ cm and $5$ cm, its perimeter is $3+4+5=12$ cm. In a rectangle opposite sides are equal, so $P=a+b+a+b=(a+b)\\cdot 2$: with sides $6$ cm and $2$ cm, $P=(6+2)\\cdot 2=16$ cm. All sides of a square are equal: $P=a\\cdot 4$. Perimeter is measured in units of length (cm, dm, m). Typical mistake: adding only two sides of a rectangle ($6+2=8$) — remember all four sides.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(3, 12);
      const b = r.int(3, 12);
      const c = r.int(Math.abs(a - b) + 1, Math.min(a + b - 1, 15));
      const p = a + b + c;
      return num(
        T(
          `Uchburchakning tomonlari $${a}$ sm, $${b}$ sm va $${c}$ sm. Uning perimetrini toping (sm).`,
          `Стороны треугольника $${a}$ см, $${b}$ см и $${c}$ см. Найдите его периметр (см).`,
          `A triangle has sides $${a}$ cm, $${b}$ cm and $${c}$ cm. Find its perimeter (cm).`,
        ),
        p,
        [
          T(
            "Perimetr — barcha tomonlar yig'indisi.",
            'Периметр — сумма всех сторон.',
            'Perimeter is the sum of all sides.',
          ),
          T(
            `$P=${a}+${b}+${c}=${p}$ sm`,
            `$P=${a}+${b}+${c}=${p}$ см`,
            `$P=${a}+${b}+${c}=${p}$ cm`,
          ),
        ],
        [
          T(
            'Perimetr nima ekanini eslang.',
            'Вспомните, что такое периметр.',
            'Recall what perimeter means.',
          ),
          T("Uchala tomonni qo'shing.", 'Сложите все три стороны.', 'Add all three sides.'),
          S(`$${a}+${b}+${c}$`),
        ],
        `${a}+${b}+${c}`,
      );
    },
    medium: (r) => {
      const a = r.int(3, 15);
      const b = r.int(2, a - 1);
      const p = 2 * (a + b);
      return num(
        T(
          `To'g'ri to'rtburchakning bo'yi $${a}$ sm, eni $${b}$ sm. Uning perimetrini toping (sm).`,
          `Длина прямоугольника $${a}$ см, ширина $${b}$ см. Найдите его периметр (см).`,
          `A rectangle is $${a}$ cm long and $${b}$ cm wide. Find its perimeter (cm).`,
        ),
        p,
        [
          T(
            `Qarama-qarshi tomonlar teng: $P=${a}+${b}+${a}+${b}$.`,
            `Противоположные стороны равны: $P=${a}+${b}+${a}+${b}$.`,
            `Opposite sides are equal: $P=${a}+${b}+${a}+${b}$.`,
          ),
          S(`$P=(${a}+${b})\\cdot 2=${a + b}\\cdot 2=${p}$`),
        ],
        [
          T(
            "To'g'ri to'rtburchakning nechta tomoni bor?",
            'Сколько сторон у прямоугольника?',
            'How many sides does a rectangle have?',
          ),
          T(
            "Bo'yi va enini qo'shib, $2$ ga ko'paytiring.",
            'Сложите длину и ширину и умножьте на $2$.',
            'Add the length and width, then multiply by $2$.',
          ),
          S(`$(${a}+${b})\\cdot 2$`),
        ],
        `2*(${a}+${b})`,
      );
    },
    hard: (r) => {
      const sq = r.int(0, 1) === 1;
      if (sq) {
        const a = r.int(2, 12);
        const p = 4 * a;
        return num(
          T(
            `Kvadratning perimetri $${p}$ sm. Uning tomoni necha santimetr?`,
            `Периметр квадрата $${p}$ см. Чему равна его сторона (см)?`,
            `A square has a perimeter of $${p}$ cm. How long is its side (cm)?`,
          ),
          a,
          [
            T(
              'Kvadratning $4$ ta teng tomoni bor: $P=a\\cdot 4$.',
              'У квадрата $4$ равные стороны: $P=a\\cdot 4$.',
              'A square has $4$ equal sides: $P=a\\cdot 4$.',
            ),
            T(`$a=${p}:4=${a}$ sm`, `$a=${p}:4=${a}$ см`, `$a=${p}:4=${a}$ cm`),
          ],
          [
            T(
              'Kvadratning tomonlari qanday?',
              'Какие стороны у квадрата?',
              'What are the sides of a square like?',
            ),
            T(
              "Perimetrni teng tomonlar soniga bo'ling.",
              'Разделите периметр на число равных сторон.',
              'Divide the perimeter by the number of equal sides.',
            ),
            S(`$${p}:4$`),
          ],
          `${p}/4`,
        );
      }
      const a = r.int(4, 15);
      const b = r.int(2, a - 1);
      const p = 2 * (a + b);
      return num(
        T(
          `To'g'ri to'rtburchakning perimetri $${p}$ sm, bo'yi $${a}$ sm. Enini toping (sm).`,
          `Периметр прямоугольника $${p}$ см, длина $${a}$ см. Найдите ширину (см).`,
          `A rectangle has a perimeter of $${p}$ cm and a length of $${a}$ cm. Find its width (cm).`,
        ),
        b,
        [
          T(
            `Bo'yi va eni yig'indisi — perimetrning yarmi: $${p}:2=${a + b}$.`,
            `Длина и ширина вместе — половина периметра: $${p}:2=${a + b}$.`,
            `Length plus width is half the perimeter: $${p}:2=${a + b}$.`,
          ),
          T(
            `Eni: $${a + b}-${a}=${b}$ sm.`,
            `Ширина: $${a + b}-${a}=${b}$ см.`,
            `Width: $${a + b}-${a}=${b}$ cm.`,
          ),
        ],
        [
          T(
            '$P=(a+b)\\cdot 2$ formulasini eslang.',
            'Вспомните формулу $P=(a+b)\\cdot 2$.',
            'Recall $P=(a+b)\\cdot 2$.',
          ),
          T(
            "Avval perimetrni $2$ ga bo'ling.",
            'Сначала разделите периметр на $2$.',
            'First divide the perimeter by $2$.',
          ),
          S(`$${a + b}-${a}$`),
        ],
        `${p}/2-${a}`,
      );
    },
  },
};

/* =============================== GRADE 3 =============================== */

const compare4 = (r: Rng): Draft => {
  const [a, b, c] = distinct(r, 1, 9, 3) as [number, number, number];
  const perms = [
    [a, b, c],
    [a, c, b],
    [b, a, c],
    [b, c, a],
    [c, a, b],
    [c, b, a],
  ].map(([x, y, z]) => 100 * x! + 10 * y! + z!);
  const xs = r.shuffle(perms).slice(0, 4);
  const big = r.int(0, 1) === 1;
  const ans = big ? Math.max(...xs) : Math.min(...xs);
  const sorted = [...xs].sort((p, q) => p - q);
  return mc(
    big
      ? T(
          `Eng katta sonni toping: $${seqTex(xs)}$`,
          `Найдите самое большое число: $${seqTex(xs)}$`,
          `Find the greatest number: $${seqTex(xs)}$`,
        )
      : T(
          `Eng kichik sonni toping: $${seqTex(xs)}$`,
          `Найдите самое маленькое число: $${seqTex(xs)}$`,
          `Find the smallest number: $${seqTex(xs)}$`,
        ),
    `$${ans}$`,
    xs.filter((x) => x !== ans).map((x) => `$${x}$`),
    [
      T(
        "Avval yuzliklarni, teng bo'lsa o'nliklarni, so'ng birliklarni solishtiramiz.",
        'Сравниваем сотни, при равенстве — десятки, затем единицы.',
        'Compare hundreds; if equal, tens; then ones.',
      ),
      T(
        `Tartib: $${sorted.join('<')}$, javob $${ans}$.`,
        `Порядок: $${sorted.join('<')}$, ответ $${ans}$.`,
        `Order: $${sorted.join('<')}$, answer $${ans}$.`,
      ),
    ],
    [
      T(
        'Hamma sonlar bir xil raqamlardan tuzilgan — xonalarga qarang.',
        'Все числа из одних и тех же цифр — смотрите на разряды.',
        'All numbers use the same digits — look at the places.',
      ),
      T(
        'Yuzliklar raqami eng muhim.',
        'Цифра сотен важнее всего.',
        'The hundreds digit matters most.',
      ),
      T(
        "Yuzliklari bir xil sonlarni o'nliklar bo'yicha solishtiring.",
        'Числа с одинаковыми сотнями сравните по десяткам.',
        'Compare numbers with equal hundreds by their tens.',
      ),
    ],
    `${big ? 'Max' : 'Min'}(${xs.join(', ')})`,
    String(ans),
  );
};

const numbers1000: SkillDef = {
  id: 'g3-numbers-1000',
  title: T('1000 gacha sonlar', 'Числа до 1000', 'Numbers to 1000'),
  theory: T(
    "Uch xonali son yuzliklar, o'nliklar va birliklardan tuziladi: $375$ — bu $3$ yuzlik, $7$ o'nlik va $5$ birlik, ya'ni $375=300+70+5$. $10$ ta birlik $=1$ o'nlik, $10$ ta o'nlik $=1$ yuzlik, $10$ ta yuzlik $=1000$ (ming). Xonada raqam bo'lmasa, $0$ yoziladi: $4$ yuzlik va $6$ birlik — $406$. Taqqoslashda avval yuzliklar, keyin o'nliklar, keyin birliklar solishtiriladi: $512>498$. Tipik xato: $406$ ni $46$ deb yozish — bo'sh xonaga $0$ qo'yishni unutmang. Yana bir xato: $399$ dan keyin $3910$ yozish — to'g'risi $400$.",
    'Трёхзначное число состоит из сотен, десятков и единиц: $375$ — это $3$ сотни, $7$ десятков и $5$ единиц, то есть $375=300+70+5$. $10$ единиц $=1$ десяток, $10$ десятков $=1$ сотня, $10$ сотен $=1000$ (тысяча). Если в разряде ничего нет, пишут $0$: $4$ сотни и $6$ единиц — $406$. При сравнении сначала сравнивают сотни, затем десятки, затем единицы: $512>498$. Типичная ошибка: записать $406$ как $46$ — не забывайте ставить $0$ в пустой разряд. Ещё одна: после $399$ написать $3910$ — правильно $400$.',
    'A three-digit number is made of hundreds, tens and ones: $375$ is $3$ hundreds, $7$ tens and $5$ ones, that is $375=300+70+5$. $10$ ones $=1$ ten, $10$ tens $=1$ hundred, $10$ hundreds $=1000$ (one thousand). If a place is empty we write $0$: $4$ hundreds and $6$ ones is $406$. To compare, look at the hundreds first, then the tens, then the ones: $512>498$. Typical mistake: writing $406$ as $46$ — always put $0$ in an empty place. Another one: writing $3910$ after $399$ — the next number is $400$.',
  ),
  templates: {
    easy: (r) => {
      const h = r.int(1, 9);
      const t = r.int(0, 9);
      const o = r.int(0, 9);
      const n = 100 * h + 10 * t + o;
      return num(
        T(
          `$${h}$ ta yuzlik, $${t}$ ta o'nlik va $${o}$ ta birlikdan iborat sonni yozing.`,
          `Запишите число, в котором $${h}$ ${ruW(h, ['сотня', 'сотни', 'сотен'])}, $${t}$ ${ruW(t, ['десяток', 'десятка', 'десятков'])} и $${o}$ ${ruW(o, ['единица', 'единицы', 'единиц'])}.`,
          `Write the number that has $${h}$ hundreds, $${t}$ tens and $${o}$ ones.`,
        ),
        n,
        [
          T(
            `Xona qo'shiluvchilari: $${100 * h}+${10 * t}+${o}$.`,
            `Разрядные слагаемые: $${100 * h}+${10 * t}+${o}$.`,
            `Expanded form: $${100 * h}+${10 * t}+${o}$.`,
          ),
          S(`$${100 * h}+${10 * t}+${o}=${n}$`),
        ],
        [
          T(
            "Har bir xonaning qiymatini eslang: yuzlik, o'nlik, birlik.",
            'Вспомните значение разрядов: сотни, десятки, единицы.',
            'Recall the place values: hundreds, tens, ones.',
          ),
          T(
            "Raqamlarni chapdan o'ngga yozing; bo'sh xonaga $0$ qo'ying.",
            'Пишите цифры слева направо; в пустой разряд ставьте $0$.',
            'Write the digits left to right; put $0$ in an empty place.',
          ),
          S(`$${100 * h}+${10 * t}+${o}$`),
        ],
        `100*${h}+10*${t}+${o}`,
      );
    },
    medium: (r) => {
      if (r.int(0, 2) === 0) return compare4(r);
      const after = r.int(0, 1) === 1;
      const base = 100 * r.int(1, 9) + 10 * r.int(0, 9);
      const n = after ? base + r.pick([9, 9, r.int(0, 8)]) : base + r.pick([0, 0, r.int(1, 9)]);
      const ans = after ? n + 1 : n - 1;
      return num(
        after
          ? T(
              `$${n}$ dan keyin keladigan sonni yozing.`,
              `Запишите число, которое идёт после $${n}$.`,
              `Write the number that comes after $${n}$.`,
            )
          : T(
              `$${n}$ dan oldin keladigan sonni yozing.`,
              `Запишите число, которое стоит перед $${n}$.`,
              `Write the number that comes before $${n}$.`,
            ),
        ans,
        [
          after
            ? T(
                'Keyingi son $1$ ta katta.',
                'Следующее число на $1$ больше.',
                'The next number is $1$ more.',
              )
            : T(
                'Oldingi son $1$ ta kichik.',
                'Предыдущее число на $1$ меньше.',
                'The previous number is $1$ less.',
              ),
          S(after ? `$${n}+1=${ans}$` : `$${n}-1=${ans}$`),
        ],
        [
          T(
            'Birliklar xonasiga qarang.',
            'Посмотрите на разряд единиц.',
            'Look at the ones place.',
          ),
          after
            ? T(
                "$9$ ga $1$ qo'shilsa, $10$ bo'ladi — o'nlik (yoki yuzlik) oshadi.",
                '$9+1=10$ — увеличивается десяток (или сотня).',
                '$9+1=10$ — the tens (or hundreds) go up.',
              )
            : T(
                "Birliklar $0$ bo'lsa, bitta o'nlikni maydalash kerak.",
                'Если единиц $0$, нужно разменять десяток.',
                'If there are $0$ ones, break up a ten.',
              ),
          S(after ? `$${n}+1$` : `$${n}-1$`),
        ],
        after ? `${n}+1` : `${n}-1`,
      );
    },
    hard: (r) => {
      // Build a number from given digits, one of them 0: the 0 cannot stand first.
      const [a, b] = distinct(r, 1, 9, 2) as [number, number];
      const lo = Math.min(a, b);
      const hi = Math.max(a, b);
      const small = r.int(0, 1) === 1;
      const ans = small ? 100 * lo + hi : 100 * hi + 10 * lo;
      const perms = [
        [a, b, 0],
        [a, 0, b],
        [b, a, 0],
        [b, 0, a],
        [0, a, b],
        [0, b, a],
      ];
      return num(
        small
          ? T(
              `$${a}$, $${b}$ va $0$ raqamlaridan (har birini bir martadan) eng kichik uch xonali sonni tuzing.`,
              `Из цифр $${a}$, $${b}$ и $0$ (каждую по одному разу) составьте наименьшее трёхзначное число.`,
              `Using the digits $${a}$, $${b}$ and $0$ once each, make the smallest three-digit number.`,
            )
          : T(
              `$${a}$, $${b}$ va $0$ raqamlaridan (har birini bir martadan) eng katta uch xonali sonni tuzing.`,
              `Из цифр $${a}$, $${b}$ и $0$ (каждую по одному разу) составьте наибольшее трёхзначное число.`,
              `Using the digits $${a}$, $${b}$ and $0$ once each, make the greatest three-digit number.`,
            ),
        ans,
        small
          ? [
              T(
                `Yuzliklar xonasiga $0$ qo'yib bo'lmaydi, shuning uchun u yerga eng kichik noldan farqli raqam — $${lo}$ yoziladi.`,
                `В разряд сотен нельзя поставить $0$, поэтому туда пишем наименьшую ненулевую цифру — $${lo}$.`,
                `The hundreds place cannot hold $0$, so it gets the smallest non-zero digit, $${lo}$.`,
              ),
              T(
                `Keyin $0$, oxirida $${hi}$: $${ans}$.`,
                `Затем $0$, в конце $${hi}$: $${ans}$.`,
                `Then $0$, and $${hi}$ last: $${ans}$.`,
              ),
            ]
          : [
              T(
                `Eng katta raqamni yuzliklarga qo'yamiz: $${hi}$, keyin $${lo}$, oxirida $0$.`,
                `Самую большую цифру ставим в сотни: $${hi}$, затем $${lo}$, в конце $0$.`,
                `Put the largest digit in the hundreds: $${hi}$, then $${lo}$, and $0$ last.`,
              ),
              S(`$${ans}$`),
            ],
        [
          small
            ? T(
                'Eng kichik son uchun kichik raqamlar chapda turishi kerak. Lekin $0$ bilan son boshlanadimi?',
                'Для наименьшего числа слева нужны маленькие цифры. Но может ли число начинаться с $0$?',
                'For the smallest number the small digits go on the left. But can a number start with $0$?',
              )
            : T(
                'Eng katta son uchun katta raqamlar chapda turishi kerak.',
                'Для наибольшего числа большие цифры должны стоять слева.',
                'For the greatest number the big digits go on the left.',
              ),
          small
            ? T(
                `Yuzliklar xonasiga $${lo}$ yoki $${hi}$ dan birini qo'yish mumkin — qaysi biri kichik?`,
                `В сотни можно поставить $${lo}$ или $${hi}$ — какая цифра меньше?`,
                `The hundreds digit can be $${lo}$ or $${hi}$ — which is smaller?`,
              )
            : T(
                `Yuzliklarga $${a}$ va $${b}$ dan kattasini qo'ying.`,
                `В сотни поставьте большую из цифр $${a}$ и $${b}$.`,
                `Put the larger of $${a}$ and $${b}$ in the hundreds.`,
              ),
          small
            ? T(
                `Qolgan ikki raqamni o'sish tartibida yozing.`,
                'Оставшиеся две цифры запишите по возрастанию.',
                'Write the remaining two digits in increasing order.',
              )
            : T(
                `Qolgan ikki raqamni kamayish tartibida yozing.`,
                'Оставшиеся две цифры запишите по убыванию.',
                'Write the remaining two digits in decreasing order.',
              ),
        ],
        `${small ? 'Min' : 'Max'}(*[100*x + 10*y + z for x, y, z in [${perms.map((q) => `(${q.join(', ')})`).join(', ')}] if x > 0])`,
      );
    },
  },
};

const columnAddSub: SkillDef = {
  id: 'g3-column-add-sub',
  title: T(
    "Yozma qo'shish va ayirish",
    'Письменное сложение и вычитание',
    'Column addition and subtraction',
  ),
  theory: T(
    "Katta sonlarni ustun shaklida qo'shamiz va ayiramiz: birliklar birliklar ostida, o'nliklar o'nliklar ostida, yuzliklar yuzliklar ostida yoziladi. Hisoblash o'ngdan, birliklardan boshlanadi. Qo'shishda xona yig'indisi $10$ dan oshsa, $1$ ni yodda saqlab, keyingi xonaga qo'shamiz: $358+267$: $8+7=15$ ($5$ yozamiz, $1$ yodda), $5+6+1=12$ ($2$ yozamiz, $1$ yodda), $3+2+1=6$ — javob $625$. Ayirishda xonada yetmasa, qo'shni xonadan $1$ ni «qarz» olamiz: $512-187=325$. Tipik xato: yodda saqlangan $1$ ni unutish yoki qarz olingan xonani kamaytirmaslik.",
    'Большие числа складываем и вычитаем столбиком: единицы пишем под единицами, десятки под десятками, сотни под сотнями. Вычисления начинаем справа, с единиц. При сложении, если в разряде получилось $10$ или больше, $1$ запоминаем и прибавляем к следующему разряду: $358+267$: $8+7=15$ (пишем $5$, $1$ в уме), $5+6+1=12$ (пишем $2$, $1$ в уме), $3+2+1=6$ — ответ $625$. При вычитании, если в разряде не хватает, «занимаем» $1$ в соседнем разряде: $512-187=325$. Типичная ошибка: забыть единицу «в уме» или не уменьшить разряд, у которого заняли.',
    'We add and subtract large numbers in columns: ones under ones, tens under tens, hundreds under hundreds. Start on the right, with the ones. When adding, if a column makes $10$ or more, carry $1$ to the next column: $358+267$: $8+7=15$ (write $5$, carry $1$), $5+6+1=12$ (write $2$, carry $1$), $3+2+1=6$ — the answer is $625$. When subtracting, if a column is too small, borrow $1$ from the next column: $512-187=325$. Typical mistake: forgetting the carried $1$, or not reducing the column you borrowed from.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(105, 589);
      const b = r.int(105, 989 - a);
      const s = a + b;
      const o = (a % 10) + (b % 10);
      const c1 = o >= 10 ? 1 : 0;
      const t = (Math.floor(a / 10) % 10) + (Math.floor(b / 10) % 10) + c1;
      const c2 = t >= 10 ? 1 : 0;
      return num(
        T(
          `Ustun shaklida hisoblang: $${a}+${b}$`,
          `Вычислите столбиком: $${a}+${b}$`,
          `Add in columns: $${a}+${b}$.`,
        ),
        s,
        [
          T(
            `Birliklar: $${a % 10}+${b % 10}=${o}$${c1 ? ` — $${o % 10}$ yozamiz, $1$ yodda` : ''}.`,
            `Единицы: $${a % 10}+${b % 10}=${o}$${c1 ? ` — пишем $${o % 10}$, $1$ в уме` : ''}.`,
            `Ones: $${a % 10}+${b % 10}=${o}$${c1 ? ` — write $${o % 10}$, carry $1$` : ''}.`,
          ),
          T(
            `O'nliklar: $${t}$${c2 ? ` — $${t % 10}$ yozamiz, $1$ yodda` : ''}.`,
            `Десятки: $${t}$${c2 ? ` — пишем $${t % 10}$, $1$ в уме` : ''}.`,
            `Tens: $${t}$${c2 ? ` — write $${t % 10}$, carry $1$` : ''}.`,
          ),
          S(`$${a}+${b}=${s}$`),
        ],
        [
          T(
            "Sonlarni xonalari bir-birining ostida bo'ladigan qilib yozing.",
            'Запишите числа разряд под разрядом.',
            'Write the numbers with places lined up.',
          ),
          T(
            "Birliklardan boshlang; $10$ dan oshsa, $1$ ni keyingi xonaga o'tkazing.",
            'Начните с единиц; если вышло больше $9$, перенесите $1$ в следующий разряд.',
            'Start with the ones; if you get $10$ or more, carry $1$.',
          ),
          T(`Birliklar yig'indisi $${o}$.`, `Сумма единиц $${o}$.`, `The ones add up to $${o}$.`),
        ],
        `${a}+${b}`,
      );
    },
    medium: (r) => {
      const b = r.int(118, 489);
      const a = r.int(b + 50, 950);
      const d = a - b;
      return num(
        T(
          `Ustun shaklida hisoblang: $${a}-${b}$`,
          `Вычислите столбиком: $${a}-${b}$`,
          `Subtract in columns: $${a}-${b}$.`,
        ),
        d,
        [
          T(
            `Birliklardan boshlab ayiramiz; yetmasa, qo'shni xonadan $1$ qarz olamiz.`,
            'Вычитаем с единиц; если не хватает, занимаем $1$ в соседнем разряде.',
            'Subtract from the ones; if a column is too small, borrow $1$ from the next one.',
          ),
          S(`$${a}-${b}=${d}$`),
          T(
            `Tekshirish: $${d}+${b}=${a}$ ✓`,
            `Проверка: $${d}+${b}=${a}$ ✓`,
            `Check: $${d}+${b}=${a}$ ✓`,
          ),
        ],
        [
          T(
            'Sonlarni xonalari bir-birining ostida yozing.',
            'Запишите числа разряд под разрядом.',
            'Line up the places.',
          ),
          T(
            `Birliklar: $${a % 10}-${b % 10}$ — yetadimi? Yetmasa, o'nlikdan qarz oling.`,
            `Единицы: $${a % 10}-${b % 10}$ — хватает? Если нет, займите десяток.`,
            `Ones: $${a % 10}-${b % 10}$ — enough? If not, borrow a ten.`,
          ),
          T(
            "Javobni qo'shish bilan tekshiring.",
            'Проверьте ответ сложением.',
            'Check your answer by adding.',
          ),
        ],
        `${a}-${b}`,
      );
    },
    hard: (r) => {
      const boys = r.int(215, 480);
      const girls = r.int(205, 470);
      const left = r.int(105, 390);
      const res = boys + girls - left;
      return num(
        T(
          `Maktabda ${boys} nafar o'g'il bola va ${girls} nafar qiz bola o'qiydi. Ulardan ${left} nafari sayohatga ketdi. Maktabda nechta o'quvchi qoldi?`,
          `В школе учатся ${boys} мальчик${ruW(boys, ['', 'а', 'ов'])} и ${girls} девоч${ruW(girls, ['ка', 'ки', 'ек'])}. Из них ${left} ученик${ruW(left, ['', 'а', 'ов'])} уехали на экскурсию. Сколько учеников осталось в школе?`,
          `A school has ${boys} boys and ${girls} girls. ${left} of the pupils went on a trip. How many pupils stayed at school?`,
        ),
        res,
        [
          T(
            `Jami o'quvchilar: $${boys}+${girls}=${boys + girls}$.`,
            `Всего учеников: $${boys}+${girls}=${boys + girls}$.`,
            `Pupils in all: $${boys}+${girls}=${boys + girls}$.`,
          ),
          T(
            `Qolganlar: $${boys + girls}-${left}=${res}$.`,
            `Осталось: $${boys + girls}-${left}=${res}$.`,
            `Stayed: $${boys + girls}-${left}=${res}$.`,
          ),
        ],
        [
          T(
            "Avval maktabda jami nechta o'quvchi borligini toping.",
            'Сначала найдите, сколько всего учеников в школе.',
            'First find how many pupils there are in all.',
          ),
          T(
            "So'ng ketganlarni ayiring.",
            'Потом вычтите уехавших.',
            'Then subtract those who left.',
          ),
          S(`$${boys + girls}-${left}$`),
        ],
        `${boys}+${girls}-${left}`,
      );
    },
  },
};

const timesTable: SkillDef = {
  id: 'g3-times-table',
  title: T("To'liq ko'paytirish jadvali", 'Полная таблица умножения', 'Full times table'),
  theory: T(
    "To'liq ko'paytirish jadvali $2\\cdot 2$ dan $9\\cdot 9$ gacha bo'lgan ko'paytmalarni o'z ichiga oladi va uni yod bilish kerak. Yodlashni osonlashtiradigan qoidalar: ko'paytuvchilar o'rnini almashtirish mumkin ($7\\cdot 6=6\\cdot 7=42$), $9$ ga ko'paytmada raqamlar yig'indisi $9$ ga teng ($9\\cdot 7=63$, $6+3=9$), $a\\cdot 1=a$, $a\\cdot 0=0$. Bilmagan ko'paytmani qo'shni ko'paytmadan topish mumkin: $8\\cdot 7=8\\cdot 6+8=48+8=56$. Amallar tartibi: avval ko'paytirish, keyin qo'shish. Tipik xato: $7\\cdot 8$ va $6\\cdot 9$ ni adashtirish ($56$ va $54$).",
    'Полная таблица умножения содержит произведения от $2\\cdot 2$ до $9\\cdot 9$, и её нужно знать наизусть. Помогают правила: множители можно переставлять ($7\\cdot 6=6\\cdot 7=42$), у произведений на $9$ сумма цифр равна $9$ ($9\\cdot 7=63$, $6+3=9$), $a\\cdot 1=a$, $a\\cdot 0=0$. Забытое произведение можно найти через соседнее: $8\\cdot 7=8\\cdot 6+8=48+8=56$. Порядок действий: сначала умножение, потом сложение. Типичная ошибка: путать $7\\cdot 8$ и $6\\cdot 9$ ($56$ и $54$).',
    'The full times table covers the products from $2\\cdot 2$ to $9\\cdot 9$, and you should know it by heart. Helpful rules: factors can be swapped ($7\\cdot 6=6\\cdot 7=42$), the digits of a multiple of $9$ add up to $9$ ($9\\cdot 7=63$, $6+3=9$), $a\\cdot 1=a$, $a\\cdot 0=0$. A forgotten fact can be found from a neighbour: $8\\cdot 7=8\\cdot 6+8=48+8=56$. Order of operations: multiply first, then add. Typical mistake: mixing up $7\\cdot 8$ and $6\\cdot 9$ ($56$ and $54$).',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(6, 9);
      const b = r.int(3, 9);
      const [x, y] = r.int(0, 1) ? [a, b] : [b, a];
      return num(
        T(
          `Hisoblang: $${x}\\cdot ${y}$`,
          `Вычислите: $${x}\\cdot ${y}$`,
          `Compute $${x}\\cdot ${y}$.`,
        ),
        a * b,
        [
          T(
            `Qo'shni ko'paytmadan: $${a}\\cdot ${b - 1}=${a * (b - 1)}$.`,
            `Через соседнее произведение: $${a}\\cdot ${b - 1}=${a * (b - 1)}$.`,
            `From a neighbouring fact: $${a}\\cdot ${b - 1}=${a * (b - 1)}$.`,
          ),
          S(`$${a * (b - 1)}+${a}=${a * b}$`),
        ],
        [
          T(
            `$${a}$ ga ko'paytirish jadvalini eslang.`,
            `Вспомните таблицу умножения на $${a}$.`,
            `Recall the $${a}$ times table.`,
          ),
          T(
            `$${a}\\cdot ${b - 1}$ ni toping va yana $${a}$ qo'shing.`,
            `Найдите $${a}\\cdot ${b - 1}$ и прибавьте ещё $${a}$.`,
            `Find $${a}\\cdot ${b - 1}$ and add another $${a}$.`,
          ),
          S(`$${a * (b - 1)}+${a}$`),
        ],
        `${x}*${y}`,
      );
    },
    medium: (r) => {
      const a = r.int(6, 9);
      const b = r.int(2, 9);
      const p = a * b;
      const div = r.int(0, 1) === 1;
      return num(
        div
          ? T(`Hisoblang: $${p}:${a}$`, `Вычислите: $${p}:${a}$`, `Compute $${p}:${a}$.`)
          : T(
              `Kvadrat o'rniga qaysi son yoziladi: $\\square\\cdot ${a}=${p}$?`,
              `Какое число нужно поставить вместо квадратика: $\\square\\cdot ${a}=${p}$?`,
              `Which number goes in the box: $\\square\\cdot ${a}=${p}$?`,
            ),
        b,
        [
          T(
            `$${a}$ ga ko'paytirish jadvalidan $${p}$ ni topamiz: $${b}\\cdot ${a}=${p}$.`,
            `Ищем $${p}$ в таблице на $${a}$: $${b}\\cdot ${a}=${p}$.`,
            `Find $${p}$ in the $${a}$ times table: $${b}\\cdot ${a}=${p}$.`,
          ),
          S(`$${p}:${a}=${b}$`),
        ],
        [
          T(
            "Bo'lish — ko'paytirishga teskari amal.",
            'Деление — действие, обратное умножению.',
            'Division is the opposite of multiplication.',
          ),
          T(
            `Qaysi son $${a}$ ga ko'paytirilganda $${p}$ beradi?`,
            `Какое число, умноженное на $${a}$, даёт $${p}$?`,
            `Which number times $${a}$ gives $${p}$?`,
          ),
          T(
            `$${a}\\cdot ${b - 1}=${a * (b - 1)}$ — yaqin, yana bitta qadam.`,
            `$${a}\\cdot ${b - 1}=${a * (b - 1)}$ — близко, ещё один шаг.`,
            `$${a}\\cdot ${b - 1}=${a * (b - 1)}$ — close, one more step.`,
          ),
        ],
        `${p}/${a}`,
      );
    },
    hard: (r) => {
      const a = r.int(6, 9);
      const b = r.int(3, 9);
      const c = r.int(3, 9);
      const d = r.int(2, 9);
      const minus = r.int(0, 1) === 1 && a * b > c * d;
      const v = minus ? a * b - c * d : a * b + c * d;
      const op = minus ? '-' : '+';
      return num(
        T(
          `Ifodaning qiymatini toping: $${a}\\cdot ${b}${op}${c}\\cdot ${d}$`,
          `Найдите значение выражения: $${a}\\cdot ${b}${op}${c}\\cdot ${d}$`,
          `Find the value of $${a}\\cdot ${b}${op}${c}\\cdot ${d}$.`,
        ),
        v,
        [
          T(
            `Avval ko'paytirishlar: $${a}\\cdot ${b}=${a * b}$, $${c}\\cdot ${d}=${c * d}$.`,
            `Сначала умножения: $${a}\\cdot ${b}=${a * b}$, $${c}\\cdot ${d}=${c * d}$.`,
            `Multiplications first: $${a}\\cdot ${b}=${a * b}$, $${c}\\cdot ${d}=${c * d}$.`,
          ),
          S(`$${a * b}${op}${c * d}=${v}$`),
        ],
        [
          T(
            'Amallar tartibini eslang.',
            'Вспомните порядок действий.',
            'Recall the order of operations.',
          ),
          T(
            `Ko'paytirish ${minus ? 'ayirishdan' : "qo'shishdan"} oldin bajariladi.`,
            `Умножение выполняется раньше ${minus ? 'вычитания' : 'сложения'}.`,
            `Multiplication comes before ${minus ? 'subtraction' : 'addition'}.`,
          ),
          S(`$${a * b}${op}${c * d}$`),
        ],
        `${a}*${b}${op}${c}*${d}`,
      );
    },
  },
};

const divRem: SkillDef = {
  id: 'g3-division-remainder',
  title: T("Qoldiqli bo'lish", 'Деление с остатком', 'Division with remainder'),
  theory: T(
    "Har doim ham sonni teng bo'lib bo'lmaydi. $17$ ta olmani $5$ ta savatga teng joylasak, har biriga $3$ tadan tushadi va $2$ ta ortib qoladi: $17:5=3$ (qoldiq $2$), chunki $5\\cdot 3+2=17$. Bo'linuvchi $=$ bo'luvchi $\\cdot$ bo'linma $+$ qoldiq. Qoldiqni topish uchun bo'linuvchidan kichik yoki unga teng bo'lgan, bo'luvchiga karrali eng katta sonni topamiz. Qoldiq doim bo'luvchidan kichik bo'ladi! Tipik xato: $17:5=2$ (qoldiq $7$) deb yozish — qoldiq $7>5$, demak yana bitta $5$ sig'adi.",
    'Не всегда число делится нацело. Если $17$ яблок разложить поровну в $5$ корзин, в каждую попадёт по $3$ и $2$ останутся: $17:5=3$ (ост. $2$), потому что $5\\cdot 3+2=17$. Делимое $=$ делитель $\\cdot$ частное $+$ остаток. Чтобы найти остаток, ищем наибольшее число, не превосходящее делимое и делящееся на делитель. Остаток всегда меньше делителя! Типичная ошибка: записать $17:5=2$ (ост. $7$) — остаток $7>5$, значит, помещается ещё одна пятёрка.',
    'A number does not always divide evenly. If $17$ apples are put equally into $5$ baskets, each basket gets $3$ and $2$ are left over: $17:5=3$ remainder $2$, because $5\\cdot 3+2=17$. Dividend $=$ divisor $\\cdot$ quotient $+$ remainder. To find the remainder, take the largest multiple of the divisor that is not more than the dividend. The remainder is always smaller than the divisor! Typical mistake: writing $17:5=2$ remainder $7$ — since $7>5$, one more $5$ still fits.',
  ),
  templates: {
    easy: (r) => {
      const d = r.int(3, 9);
      const q = r.int(2, 9);
      const rm = r.int(1, d - 1);
      const n = d * q + rm;
      return num(
        T(
          `$${n}$ ni $${d}$ ga bo'lganda qoldiq nechaga teng?`,
          `Найдите остаток от деления $${n}$ на $${d}$.`,
          `Find the remainder when $${n}$ is divided by $${d}$.`,
        ),
        rm,
        [
          T(
            `$${n}$ dan oshmaydigan, $${d}$ ga bo'linadigan eng katta son: $${d}\\cdot ${q}=${d * q}$.`,
            `Наибольшее число не больше $${n}$, делящееся на $${d}$: $${d}\\cdot ${q}=${d * q}$.`,
            `The largest multiple of $${d}$ not above $${n}$: $${d}\\cdot ${q}=${d * q}$.`,
          ),
          T(
            `Qoldiq: $${n}-${d * q}=${rm}$ ($${rm}<${d}$ ✓).`,
            `Остаток: $${n}-${d * q}=${rm}$ ($${rm}<${d}$ ✓).`,
            `Remainder: $${n}-${d * q}=${rm}$ ($${rm}<${d}$ ✓).`,
          ),
        ],
        [
          T(
            `$${d}$ ga ko'paytirish jadvalini eslang.`,
            `Вспомните таблицу умножения на $${d}$.`,
            `Recall the $${d}$ times table.`,
          ),
          T(
            `$${n}$ ga eng yaqin, lekin undan katta bo'lmagan ko'paytmani toping.`,
            `Найдите ближайшее к $${n}$ произведение, не больше него.`,
            `Find the closest product that is not more than $${n}$.`,
          ),
          T(
            `$${d}\\cdot ${q}=${d * q}$; $${n}$ gacha qancha yetmaydi?`,
            `$${d}\\cdot ${q}=${d * q}$; сколько не хватает до $${n}$?`,
            `$${d}\\cdot ${q}=${d * q}$; how far is it from $${n}$?`,
          ),
        ],
        `${n}-${d}*floor(${n}/${d})`,
      );
    },
    medium: (r) => {
      const d = r.int(3, 9);
      const q = r.int(2, 9);
      const rm = r.int(1, d - 1);
      const n = d * q + rm;
      const o = r.pick(OBJ);
      return num(
        T(
          `${n} ta ${o.uz}ni har bir paketga ${d} tadan joylashtirishdi. Nechta paket to'la bo'ladi?`,
          `${cap(ruN(n, o.ru))} разложили в пакеты по ${d}. Сколько пакетов получится полными?`,
          `${n} ${o.en[1]} are packed ${d} to a bag. How many bags are full?`,
        ),
        q,
        [
          T(
            `$${n}:${d}=${q}$ (qoldiq $${rm}$), chunki $${d}\\cdot ${q}+${rm}=${n}$.`,
            `$${n}:${d}=${q}$ (ост. $${rm}$), так как $${d}\\cdot ${q}+${rm}=${n}$.`,
            `$${n}:${d}=${q}$ remainder $${rm}$, since $${d}\\cdot ${q}+${rm}=${n}$.`,
          ),
          T(
            `To'la paketlar — bo'linma: $${q}$ ta; $${rm}$ ta ${o.uz} ortib qoladi.`,
            `Полных пакетов — частное: $${q}$; $${rm}$ шт. останутся.`,
            `Full bags are the quotient: $${q}$; $${rm}$ are left over.`,
          ),
        ],
        [
          T(
            "Qaysi amal kerak: guruhlarga ajratish — bo'lish.",
            'Раскладываем по группам — это деление.',
            'Putting into equal groups is division.',
          ),
          T(
            `$${n}$ ichida nechta to'liq $${d}$ bor?`,
            `Сколько целых раз $${d}$ помещается в $${n}$?`,
            `How many whole $${d}$s fit into $${n}$?`,
          ),
          T(
            `$${d}\\cdot ${q}=${d * q}$, $${d}\\cdot ${q + 1}=${d * (q + 1)}$ — qaysi biri $${n}$ dan oshmaydi?`,
            `$${d}\\cdot ${q}=${d * q}$, $${d}\\cdot ${q + 1}=${d * (q + 1)}$ — какое не больше $${n}$?`,
            `$${d}\\cdot ${q}=${d * q}$, $${d}\\cdot ${q + 1}=${d * (q + 1)}$ — which is not more than $${n}$?`,
          ),
        ],
        `floor(${n}/${d})`,
      );
    },
    hard: (r) => {
      const d = r.int(3, 9);
      const q = r.int(3, 12);
      const rm = r.int(1, d - 1);
      const n = d * q + rm;
      const findN = r.int(0, 1) === 1;
      if (findN)
        return num(
          T(
            `Qaysi sonni $${d}$ ga bo'lganda bo'linma $${q}$ va qoldiq $${rm}$ chiqadi?`,
            `Какое число при делении на $${d}$ даёт частное $${q}$ и остаток $${rm}$?`,
            `Which number divided by $${d}$ gives quotient $${q}$ and remainder $${rm}$?`,
          ),
          n,
          [
            T(
              "Bo'linuvchi $=$ bo'luvchi $\\cdot$ bo'linma $+$ qoldiq.",
              'Делимое $=$ делитель $\\cdot$ частное $+$ остаток.',
              'Dividend $=$ divisor $\\cdot$ quotient $+$ remainder.',
            ),
            S(`$${d}\\cdot ${q}+${rm}=${d * q}+${rm}=${n}$`),
          ],
          [
            T(
              "Qoldiqli bo'lishni tekshirish formulasini eslang.",
              'Вспомните, как проверяют деление с остатком.',
              'Recall how division with remainder is checked.',
            ),
            T(
              "Bo'luvchini bo'linmaga ko'paytirib, qoldiqni qo'shing.",
              'Умножьте делитель на частное и прибавьте остаток.',
              'Multiply the divisor by the quotient and add the remainder.',
            ),
            S(`$${d}\\cdot ${q}+${rm}$`),
          ],
          `${d}*${q}+${rm}`,
        );
      const k = r.pick(KIDS);
      return num(
        T(
          `${n} nafar o'quvchi qayiqlarda suzmoqchi (${k.uz} ham shular orasida). Har bir qayiqqa ${d} kishi sig'adi. Hammasi uchun kamida nechta qayiq kerak?`,
          `${n} учеников (среди них и ${k.ru}) хотят покататься на лодках. В каждую лодку помещается ${d} человек${ruW(d, ['', 'а', ''])}. Какое наименьшее число лодок нужно, чтобы поехали все?`,
          `${n} pupils (${k.uz} is one of them) want to go boating. Each boat holds ${d} people. What is the least number of boats needed for everyone?`,
        ),
        q + 1,
        [
          T(
            `$${n}:${d}=${q}$ (qoldiq $${rm}$): $${q}$ ta qayiq to'ladi, $${rm}$ kishi qoldi.`,
            `$${n}:${d}=${q}$ (ост. $${rm}$): $${q}$ лодок заполнены, $${rm}$ чел. осталось.`,
            `$${n}:${d}=${q}$ remainder $${rm}$: $${q}$ boats are full and $${rm}$ people are left.`,
          ),
          T(
            `Qolganlar uchun yana bitta qayiq kerak: $${q}+1=${q + 1}$.`,
            `Для оставшихся нужна ещё одна лодка: $${q}+1=${q + 1}$.`,
            `The rest need one more boat: $${q}+1=${q + 1}$.`,
          ),
        ],
        [
          T(
            "Avval qoldiqli bo'lishni bajaring.",
            'Сначала выполните деление с остатком.',
            'First do the division with remainder.',
          ),
          T(
            'Qoldiq — qayiqsiz qolgan odamlar. Ular nima qiladi?',
            'Остаток — это люди без лодки. Как быть с ними?',
            'The remainder is people with no boat. What about them?',
          ),
          T(
            `To'la qayiqlar $${q}$ ta, qolganlarga yana bittasi.`,
            `Полных лодок $${q}$, оставшимся — ещё одна.`,
            `$${q}$ full boats, plus one more for the rest.`,
          ),
        ],
        `ceiling(Rational(${n}, ${d}))`,
      );
    },
  },
};

const PIECES = [
  { uz: 'tort', ru: 'торт', en: 'cake' },
  { uz: 'pitsa', ru: 'пиццу', en: 'pizza' },
  { uz: 'tarvuz', ru: 'арбуз', en: 'watermelon' },
  { uz: 'non', ru: 'лепёшку', en: 'flatbread' },
];

const fractionIntro: SkillDef = {
  id: 'g3-fraction-intro',
  title: T('Ulush (kasr) tushunchasi', 'Понятие доли', 'Unit fractions'),
  theory: T(
    "Butun narsani teng bo'laklarga bo'lsak, har bir bo'lak — ulush. Tortni $4$ ta teng bo'lakka bo'lsak, bitta bo'lak tortning to'rtdan biri: $\\frac{1}{4}$. Kasr chizig'i ostidagi son (maxraj) butun necha bo'lakka bo'linganini, ustidagi son (surat) nechta bo'lak olinganini ko'rsatadi. Sonning ulushini topish uchun uni maxrajga bo'lamiz: $12$ ning $\\frac{1}{3}$ qismi $12:3=4$. Maxraj qancha katta bo'lsa, bo'lak shuncha kichik: $\\frac{1}{8}<\\frac{1}{3}$. Tipik xato: $\\frac{1}{8}$ ni $\\frac{1}{3}$ dan katta deb o'ylash, chunki $8>3$ — aslida bo'laklar ko'p bo'lsa, ular maydaroq.",
    'Если целое разделить на равные части, каждая часть — это доля. Разрежем торт на $4$ равные части — одна часть составляет четверть торта: $\\frac{1}{4}$. Число под чертой (знаменатель) показывает, на сколько равных частей разделили целое, число над чертой (числитель) — сколько частей взяли. Чтобы найти долю числа, делим его на знаменатель: $\\frac{1}{3}$ от $12$ — это $12:3=4$. Чем больше знаменатель, тем меньше доля: $\\frac{1}{8}<\\frac{1}{3}$. Типичная ошибка: считать $\\frac{1}{8}$ больше $\\frac{1}{3}$, потому что $8>3$, — на самом деле чем больше частей, тем они мельче.',
    'When a whole is split into equal parts, each part is a fraction of it. Cut a cake into $4$ equal pieces and one piece is a quarter of the cake: $\\frac{1}{4}$. The number under the bar (denominator) tells how many equal parts the whole is split into, and the number above it (numerator) tells how many parts are taken. To find a unit fraction of a number, divide by the denominator: $\\frac{1}{3}$ of $12$ is $12:3=4$. The bigger the denominator, the smaller the piece: $\\frac{1}{8}<\\frac{1}{3}$. Typical mistake: thinking $\\frac{1}{8}$ is bigger than $\\frac{1}{3}$ because $8>3$ — more pieces means smaller pieces.',
  ),
  templates: {
    easy: (r) => {
      const p = r.pick(PIECES);
      const k = r.int(2, 12);
      const m = r.int(1, k - 1);
      return num(
        T(
          `${cap(p.uz)} ${k} ta teng bo'lakka bo'lindi va ${m} ta bo'lagi yeyildi. Butunning qanday qismi yeyildi? (kasr ko'rinishida yozing)`,
          `${cap(p.ru)} разрезали на ${k} ${ruW(k, ['равную часть', 'равные части', 'равных частей'])} и съели ${m} ${ruW(m, ['часть', 'части', 'частей'])}. Какую долю целого съели? (запишите дробью)`,
          `A ${p.en} was cut into ${k} equal pieces and ${m} piece${m > 1 ? 's were' : ' was'} eaten. What fraction of the whole was eaten?`,
        ),
        m / k,
        [
          T(
            `Butun $${k}$ ta teng bo'lak — maxraj $${k}$.`,
            `Целое — $${k}$ равных частей, знаменатель $${k}$.`,
            `The whole is $${k}$ equal parts, so the denominator is $${k}$.`,
          ),
          T(
            `Yeyilgan bo'laklar $${m}$ ta — surat $${m}$: $\\frac{${m}}{${k}}$.`,
            `Съели $${m}$ — числитель $${m}$: $\\frac{${m}}{${k}}$.`,
            `$${m}$ parts were eaten, so the numerator is $${m}$: $\\frac{${m}}{${k}}$.`,
          ),
        ],
        [
          T(
            "Butun nechta teng bo'lakka bo'lingan?",
            'На сколько равных частей разделили целое?',
            'Into how many equal parts was the whole cut?',
          ),
          T(
            "Maxraj — jami bo'laklar, surat — olingan bo'laklar.",
            'Знаменатель — все части, числитель — взятые части.',
            'Denominator = all parts, numerator = parts taken.',
          ),
          S(`$\\frac{${m}}{${k}}$`),
        ],
        `Rational(${m}, ${k})`,
        `${m}/${k}`,
      );
    },
    medium: (r) => {
      const ds = distinct(r, 2, 10, 4);
      const big = r.int(0, 1) === 1;
      const ansD = big ? Math.min(...ds) : Math.max(...ds);
      const fr = (d: number) => `$\\frac{1}{${d}}$`;
      return mc(
        big
          ? T(
              `Qaysi ulush eng katta: ${ds.map(fr).join(', ')}?`,
              `Какая доля самая большая: ${ds.map(fr).join(', ')}?`,
              `Which fraction is the greatest: ${ds.map(fr).join(', ')}?`,
            )
          : T(
              `Qaysi ulush eng kichik: ${ds.map(fr).join(', ')}?`,
              `Какая доля самая маленькая: ${ds.map(fr).join(', ')}?`,
              `Which fraction is the smallest: ${ds.map(fr).join(', ')}?`,
            ),
        fr(ansD),
        ds.filter((d) => d !== ansD).map(fr),
        [
          T(
            "Surati $1$ bo'lgan ulushlarda maxraj katta bo'lsa, bo'lak kichik.",
            'У долей с числителем $1$: чем больше знаменатель, тем меньше доля.',
            'For fractions with numerator $1$: the bigger the denominator, the smaller the piece.',
          ),
          big
            ? T(
                `Eng kichik maxraj $${ansD}$, demak eng katta ulush ${fr(ansD)}.`,
                `Наименьший знаменатель $${ansD}$, значит, наибольшая доля ${fr(ansD)}.`,
                `The smallest denominator is $${ansD}$, so the greatest fraction is ${fr(ansD)}.`,
              )
            : T(
                `Eng katta maxraj $${ansD}$, demak eng kichik ulush ${fr(ansD)}.`,
                `Наибольший знаменатель $${ansD}$, значит, наименьшая доля ${fr(ansD)}.`,
                `The largest denominator is $${ansD}$, so the smallest fraction is ${fr(ansD)}.`,
              ),
        ],
        [
          T(
            "Bir xil tortni turli sonli bo'laklarga bo'lishni tasavvur qiling.",
            'Представьте один и тот же торт, разрезанный на разное число частей.',
            'Imagine the same cake cut into different numbers of pieces.',
          ),
          T(
            `Maxrajlar: $${ds.join(',\\ ')}$. Bo'laklar ko'p bo'lsa, har biri katta bo'ladimi yoki kichik?`,
            `Знаменатели: $${ds.join(',\\ ')}$. Если частей больше, каждая больше или меньше?`,
            `The denominators are $${ds.join(',\\ ')}$. With more pieces, is each piece bigger or smaller?`,
          ),
          big
            ? T(
                'Eng kichik maxrajni toping.',
                'Найдите наименьший знаменатель.',
                'Find the smallest denominator.',
              )
            : T(
                'Eng katta maxrajni toping.',
                'Найдите наибольший знаменатель.',
                'Find the largest denominator.',
              ),
        ],
        `${big ? 'Max' : 'Min'}(${ds.map((d) => `Rational(1, ${d})`).join(', ')})`,
        `1/${ansD}`,
      );
    },
    hard: (r) => {
      const k = r.int(2, 9);
      const m = r.int(2, 9);
      const n = k * m;
      const o = r.pick(OBJ);
      const kid = r.pick(KIDS);
      return num(
        T(
          `${kid.uz}da ${n} ta ${o.uz} bor edi. U ularning $\\frac{1}{${k}}$ qismini do'stiga berdi. Do'stiga nechta ${o.uz} berdi?`,
          `У ${kid.gen} было ${ruN(n, o.ru)}. ${kid.ru} ${v(kid, 'отдал')} другу $\\frac{1}{${k}}$ часть из них. Сколько ${o.ru[2]} получил друг?`,
          `${kid.uz} had ${enN(n, o.en)}. ${kid.f ? 'She' : 'He'} gave $\\frac{1}{${k}}$ of them to a friend. How many ${o.en[1]} did the friend get?`,
        ),
        m,
        [
          T(
            `Sonning $\\frac{1}{${k}}$ qismini topish uchun uni $${k}$ ga bo'lamiz.`,
            `Чтобы найти $\\frac{1}{${k}}$ числа, делим его на $${k}$.`,
            `To find $\\frac{1}{${k}}$ of a number, divide it by $${k}$.`,
          ),
          S(`$${n}:${k}=${m}$`),
        ],
        [
          T(
            `$\\frac{1}{${k}}$ — butunni $${k}$ ta teng bo'lakka bo'lib, bittasini olish.`,
            `$\\frac{1}{${k}}$ — разделить целое на $${k}$ равных частей и взять одну.`,
            `$\\frac{1}{${k}}$ means split into $${k}$ equal parts and take one.`,
          ),
          T(
            `$${n}$ ni $${k}$ ga bo'ling.`,
            `Разделите $${n}$ на $${k}$.`,
            `Divide $${n}$ by $${k}$.`,
          ),
          S(`$${n}:${k}$`),
        ],
        `${n}/${k}`,
      );
    },
  },
};

const areaRect: SkillDef = {
  id: 'g3-area-rect',
  title: T("To'g'ri to'rtburchak yuzasi", 'Площадь прямоугольника', 'Area of a rectangle'),
  theory: T(
    "Shaklning yuzasi — u egallagan tekislik qismining kattaligi. Yuza kvadrat birliklarda o'lchanadi: tomoni $1$ sm bo'lgan kvadrat yuzasi $1$ kvadrat santimetr ($1\\ \\text{sm}^2$). To'g'ri to'rtburchakning yuzasi bo'yi va enining ko'paytmasiga teng: $S=a\\cdot b$. Masalan, $5$ sm va $3$ sm li to'g'ri to'rtburchakka $3$ qatordan $5$ tadan, ya'ni $5\\cdot 3=15$ ta birlik kvadrat sig'adi: $S=15\\ \\text{sm}^2$. Kvadrat uchun $S=a\\cdot a$. Agar yuza va bir tomon ma'lum bo'lsa, ikkinchi tomon $b=S:a$. Tipik xato: yuza bilan perimetrni adashtirish — perimetr tomonlar yig'indisi, yuza esa ko'paytma.",
    'Площадь фигуры — это величина части плоскости, которую она занимает. Площадь измеряют в квадратных единицах: площадь квадрата со стороной $1$ см равна $1$ квадратному сантиметру ($1\\ \\text{см}^2$). Площадь прямоугольника равна произведению длины на ширину: $S=a\\cdot b$. Например, в прямоугольник $5$ см на $3$ см помещается $3$ ряда по $5$ единичных квадратов, то есть $5\\cdot 3=15$: $S=15\\ \\text{см}^2$. Для квадрата $S=a\\cdot a$. Если известны площадь и одна сторона, другая сторона $b=S:a$. Типичная ошибка: путать площадь и периметр — периметр это сумма сторон, а площадь — произведение.',
    'The area of a shape is the amount of flat surface it covers. Area is measured in square units: a square with side $1$ cm has an area of $1$ square centimetre ($1\\ \\text{cm}^2$). The area of a rectangle equals its length times its width: $S=a\\cdot b$. For example, a $5$ cm by $3$ cm rectangle holds $3$ rows of $5$ unit squares, that is $5\\cdot 3=15$: $S=15\\ \\text{cm}^2$. For a square $S=a\\cdot a$. If the area and one side are known, the other side is $b=S:a$. Typical mistake: mixing up area and perimeter — perimeter adds the sides, area multiplies them.',
  ),
  templates: {
    easy: (r) => {
      const b = r.int(2, 9);
      const a = r.int(b + 1, 12);
      return num(
        T(
          `To'g'ri to'rtburchakning bo'yi $${a}$ sm, eni $${b}$ sm. Uning yuzasini toping ($\\text{sm}^2$).`,
          `Длина прямоугольника $${a}$ см, ширина $${b}$ см. Найдите его площадь ($\\text{см}^2$).`,
          `A rectangle is $${a}$ cm long and $${b}$ cm wide. Find its area ($\\text{cm}^2$).`,
        ),
        a * b,
        [
          T(
            "$S=a\\cdot b$ (bo'yi $\\cdot$ eni).",
            '$S=a\\cdot b$ (длина $\\cdot$ ширина).',
            '$S=a\\cdot b$ (length $\\cdot$ width).',
          ),
          T(
            `$S=${a}\\cdot ${b}=${a * b}\\ \\text{sm}^2$`,
            `$S=${a}\\cdot ${b}=${a * b}\\ \\text{см}^2$`,
            `$S=${a}\\cdot ${b}=${a * b}\\ \\text{cm}^2$`,
          ),
        ],
        [
          T('Yuza formulasini eslang.', 'Вспомните формулу площади.', 'Recall the area formula.'),
          T(
            "Bo'yini eniga ko'paytiring (qo'shmang!).",
            'Умножьте длину на ширину (не складывайте!).',
            'Multiply the length by the width (do not add!).',
          ),
          S(`$${a}\\cdot ${b}$`),
        ],
        `${a}*${b}`,
      );
    },
    medium: (r) => {
      const sq = r.int(0, 1) === 1;
      const a = r.int(2, 10);
      if (sq)
        return num(
          T(
            `Kvadratning tomoni $${a}$ sm. Uning yuzasini toping ($\\text{sm}^2$).`,
            `Сторона квадрата $${a}$ см. Найдите его площадь ($\\text{см}^2$).`,
            `A square has side $${a}$ cm. Find its area ($\\text{cm}^2$).`,
          ),
          a * a,
          [
            T(
              "Kvadratda bo'yi va eni teng: $S=a\\cdot a$.",
              'У квадрата длина и ширина равны: $S=a\\cdot a$.',
              'In a square the length equals the width: $S=a\\cdot a$.',
            ),
            T(
              `$S=${a}\\cdot ${a}=${a * a}\\ \\text{sm}^2$`,
              `$S=${a}\\cdot ${a}=${a * a}\\ \\text{см}^2$`,
              `$S=${a}\\cdot ${a}=${a * a}\\ \\text{cm}^2$`,
            ),
          ],
          [
            T(
              "Kvadrat — tomonlari teng to'g'ri to'rtburchak.",
              'Квадрат — прямоугольник с равными сторонами.',
              'A square is a rectangle with equal sides.',
            ),
            T(
              "Tomonni o'ziga ko'paytiring.",
              'Умножьте сторону саму на себя.',
              'Multiply the side by itself.',
            ),
            S(`$${a}\\cdot ${a}$`),
          ],
          `${a}**2`,
        );
      const b = r.int(2, 9);
      const S0 = a * b;
      return num(
        T(
          `To'g'ri to'rtburchakning yuzasi $${S0}\\ \\text{sm}^2$, eni $${b}$ sm. Bo'yini toping (sm).`,
          `Площадь прямоугольника $${S0}\\ \\text{см}^2$, ширина $${b}$ см. Найдите длину (см).`,
          `A rectangle has area $${S0}\\ \\text{cm}^2$ and width $${b}$ cm. Find its length (cm).`,
        ),
        a,
        [
          T(
            "$S=a\\cdot b$ bo'lgani uchun $a=S:b$.",
            'Так как $S=a\\cdot b$, то $a=S:b$.',
            'Since $S=a\\cdot b$, we get $a=S:b$.',
          ),
          T(`$a=${S0}:${b}=${a}$ sm`, `$a=${S0}:${b}=${a}$ см`, `$a=${S0}:${b}=${a}$ cm`),
        ],
        [
          T(
            "Yuza — bo'yi va enining ko'paytmasi.",
            'Площадь — произведение длины и ширины.',
            'Area is length times width.',
          ),
          T(
            "Noma'lum ko'paytuvchini topish uchun bo'lamiz.",
            'Чтобы найти неизвестный множитель, делим.',
            'To find a missing factor, divide.',
          ),
          S(`$${S0}:${b}$`),
        ],
        `${S0}/${b}`,
      );
    },
    hard: (r) => {
      const a = r.int(3, 10);
      const b = r.int(2, 9);
      const S0 = a * b;
      const p = 2 * (a + b);
      return num(
        T(
          `To'g'ri to'rtburchakning yuzasi $${S0}\\ \\text{sm}^2$, bo'yi $${a}$ sm. Uning perimetrini toping (sm).`,
          `Площадь прямоугольника $${S0}\\ \\text{см}^2$, длина $${a}$ см. Найдите его периметр (см).`,
          `A rectangle has area $${S0}\\ \\text{cm}^2$ and length $${a}$ cm. Find its perimeter (cm).`,
        ),
        p,
        [
          T(
            `Enini topamiz: $b=${S0}:${a}=${b}$ sm.`,
            `Находим ширину: $b=${S0}:${a}=${b}$ см.`,
            `Find the width: $b=${S0}:${a}=${b}$ cm.`,
          ),
          T(
            `Perimetr: $P=(${a}+${b})\\cdot 2=${p}$ sm.`,
            `Периметр: $P=(${a}+${b})\\cdot 2=${p}$ см.`,
            `Perimeter: $P=(${a}+${b})\\cdot 2=${p}$ cm.`,
          ),
        ],
        [
          T(
            "Perimetr uchun ikkala tomon kerak — qaysi biri noma'lum?",
            'Для периметра нужны обе стороны — какая неизвестна?',
            'The perimeter needs both sides — which one is missing?',
          ),
          T(
            "Yuzani ma'lum tomonga bo'lib, enini toping.",
            'Разделите площадь на известную сторону — получите ширину.',
            'Divide the area by the known side to get the width.',
          ),
          T(
            `Eni $${b}$ sm; endi $(${a}+${b})\\cdot 2$.`,
            `Ширина $${b}$ см; теперь $(${a}+${b})\\cdot 2$.`,
            `The width is $${b}$ cm; now $(${a}+${b})\\cdot 2$.`,
          ),
        ],
        `2*(${a}+${S0}/${a})`,
      );
    },
  },
};

type Unit = { big: Forms3; small: Forms3; f: number };
const UNITS: Unit[] = [
  { big: ['kg', 'кг', 'kg'], small: ['g', 'г', 'g'], f: 1000 },
  { big: ['m', 'м', 'm'], small: ['sm', 'см', 'cm'], f: 100 },
  { big: ['dm', 'дм', 'dm'], small: ['sm', 'см', 'cm'], f: 10 },
  { big: ['sm', 'см', 'cm'], small: ['mm', 'мм', 'mm'], f: 10 },
  { big: ['l', 'л', 'L'], small: ['ml', 'мл', 'mL'], f: 1000 },
  { big: ['km', 'км', 'km'], small: ['m', 'м', 'm'], f: 1000 },
  { big: ['m', 'м', 'm'], small: ['dm', 'дм', 'dm'], f: 10 },
];
const tx = (s: string) => `\\text{${s}}`;

const units: SkillDef = {
  id: 'g3-units',
  title: T(
    "Massa, sig'im va uzunlik birliklari",
    'Единицы массы, ёмкости и длины',
    'Units of mass, capacity and length',
  ),
  theory: T(
    "Uzunlik birliklari: $1\\ \\text{sm}=10\\ \\text{mm}$, $1\\ \\text{dm}=10\\ \\text{sm}$, $1\\ \\text{m}=100\\ \\text{sm}$, $1\\ \\text{km}=1000\\ \\text{m}$. Massa: $1\\ \\text{kg}=1000\\ \\text{g}$. Sig'im (hajm): $1\\ \\text{l}=1000\\ \\text{ml}$. Katta birlikdan kichigiga o'tishda ko'paytiramiz: $3\\ \\text{kg}=3\\cdot 1000=3000\\ \\text{g}$. Aralash yozuvni bitta birlikka keltiramiz: $2\\ \\text{m}\\ 35\\ \\text{sm}=200+35=235\\ \\text{sm}$. Kattaliklarni qo'shish yoki taqqoslashdan oldin ularni bir xil birlikka keltirish kerak. Tipik xato: $1\\ \\text{m}=10\\ \\text{sm}$ deb o'ylash — to'g'risi $100\\ \\text{sm}$.",
    'Единицы длины: $1\\ \\text{см}=10\\ \\text{мм}$, $1\\ \\text{дм}=10\\ \\text{см}$, $1\\ \\text{м}=100\\ \\text{см}$, $1\\ \\text{км}=1000\\ \\text{м}$. Масса: $1\\ \\text{кг}=1000\\ \\text{г}$. Ёмкость (объём): $1\\ \\text{л}=1000\\ \\text{мл}$. При переходе от крупной единицы к мелкой умножаем: $3\\ \\text{кг}=3\\cdot 1000=3000\\ \\text{г}$. Составную запись переводим в одну единицу: $2\\ \\text{м}\\ 35\\ \\text{см}=200+35=235\\ \\text{см}$. Прежде чем складывать или сравнивать величины, их выражают в одинаковых единицах. Типичная ошибка: думать, что $1\\ \\text{м}=10\\ \\text{см}$, — на самом деле $100\\ \\text{см}$.',
    'Units of length: $1\\ \\text{cm}=10\\ \\text{mm}$, $1\\ \\text{dm}=10\\ \\text{cm}$, $1\\ \\text{m}=100\\ \\text{cm}$, $1\\ \\text{km}=1000\\ \\text{m}$. Mass: $1\\ \\text{kg}=1000\\ \\text{g}$. Capacity: $1\\ \\text{L}=1000\\ \\text{mL}$. To change a bigger unit into a smaller one, multiply: $3\\ \\text{kg}=3\\cdot 1000=3000\\ \\text{g}$. A mixed measure is changed into one unit: $2\\ \\text{m}\\ 35\\ \\text{cm}=200+35=235\\ \\text{cm}$. Before adding or comparing quantities, write them in the same unit. Typical mistake: thinking $1\\ \\text{m}=10\\ \\text{cm}$ — it is $100\\ \\text{cm}$.',
  ),
  templates: {
    easy: (r) => {
      const u = r.pick(UNITS);
      const k = r.int(2, 9);
      const L3 = (f: (i: 0 | 1 | 2) => string) => T(f(0), f(1), f(2));
      return num(
        L3(
          (i) =>
            [
              `$${k}\\ ${tx(u.big[0])}$ necha ${u.small[0]}?`,
              `Сколько ${u.small[1]} в $${k}\\ ${tx(u.big[1])}$?`,
              `How many ${u.small[2]} are in $${k}\\ ${tx(u.big[2])}$?`,
            ][i]!,
        ),
        k * u.f,
        [
          L3((i) => `$1\\ ${tx(u.big[i])}=${u.f}\\ ${tx(u.small[i])}$`),
          L3((i) => `$${k}\\cdot ${u.f}=${k * u.f}\\ ${tx(u.small[i])}$`),
        ],
        [
          T(
            'Katta birlikda nechta kichik birlik bor?',
            'Сколько мелких единиц в одной крупной?',
            'How many small units are in one big unit?',
          ),
          T(
            "Katta birlikdan kichigiga o'tishda ko'paytiramiz.",
            'При переходе к мелкой единице умножаем.',
            'Going to a smaller unit, multiply.',
          ),
          S(`$${k}\\cdot ${u.f}$`),
        ],
        `${k}*${u.f}`,
      );
    },
    medium: (r) => {
      const u = r.pick(UNITS);
      const k = r.int(1, 9);
      const m = r.int(1, u.f - 1);
      const L3 = (f: (i: 0 | 1 | 2) => string) => T(f(0), f(1), f(2));
      const mixed = (i: 0 | 1 | 2) => `${k}\\ ${tx(u.big[i])}\\ ${m}\\ ${tx(u.small[i])}`;
      return num(
        L3(
          (i) =>
            [
              `$${mixed(0)}$ ni ${u.small[0]} da ifodalang.`,
              `Выразите $${mixed(1)}$ в ${u.small[1]}.`,
              `Express $${mixed(2)}$ in ${u.small[2]}.`,
            ][i]!,
        ),
        k * u.f + m,
        [
          L3((i) => `$${k}\\ ${tx(u.big[i])}=${k}\\cdot ${u.f}=${k * u.f}\\ ${tx(u.small[i])}$`),
          L3((i) => `$${k * u.f}+${m}=${k * u.f + m}\\ ${tx(u.small[i])}$`),
        ],
        [
          T(
            "Katta birlikni kichik birlikka o'tkazing.",
            'Переведите крупную единицу в мелкую.',
            'Convert the big unit to the small unit.',
          ),
          T(
            `$1\\ ${tx(u.big[0])}=${u.f}\\ ${tx(u.small[0])}$; keyin qolganini qo'shing.`,
            `$1\\ ${tx(u.big[1])}=${u.f}\\ ${tx(u.small[1])}$; потом прибавьте остаток.`,
            `$1\\ ${tx(u.big[2])}=${u.f}\\ ${tx(u.small[2])}$; then add the rest.`,
          ),
          S(`$${k * u.f}+${m}$`),
        ],
        `${k}*${u.f}+${m}`,
      );
    },
    hard: (r) => {
      const a = r.int(1, 4);
      const ag = 50 * r.int(1, 18);
      const b = r.int(1, 3);
      const bg = 50 * r.int(1, 18);
      const tot = 1000 * (a + b) + ag + bg;
      return num(
        T(
          `Bir paketda $${a}\\ \\text{kg}\\ ${ag}\\ \\text{g}$ un, ikkinchisida $${b}\\ \\text{kg}\\ ${bg}\\ \\text{g}$ un bor. Ikkalasida jami necha gramm un bor?`,
          `В одном пакете $${a}\\ \\text{кг}\\ ${ag}\\ \\text{г}$ муки, в другом $${b}\\ \\text{кг}\\ ${bg}\\ \\text{г}$. Сколько граммов муки в двух пакетах?`,
          `One bag holds $${a}\\ \\text{kg}\\ ${ag}\\ \\text{g}$ of flour and another holds $${b}\\ \\text{kg}\\ ${bg}\\ \\text{g}$. How many grams of flour are there in total?`,
        ),
        tot,
        [
          T(
            `Grammga o'tkazamiz: $${1000 * a + ag}\\ \\text{g}$ va $${1000 * b + bg}\\ \\text{g}$.`,
            `Переводим в граммы: $${1000 * a + ag}\\ \\text{г}$ и $${1000 * b + bg}\\ \\text{г}$.`,
            `Convert to grams: $${1000 * a + ag}\\ \\text{g}$ and $${1000 * b + bg}\\ \\text{g}$.`,
          ),
          T(
            `$${1000 * a + ag}+${1000 * b + bg}=${tot}\\ \\text{g}$`,
            `$${1000 * a + ag}+${1000 * b + bg}=${tot}\\ \\text{г}$`,
            `$${1000 * a + ag}+${1000 * b + bg}=${tot}\\ \\text{g}$`,
          ),
        ],
        [
          T(
            'Avval hamma narsani bir xil birlikka keltiring.',
            'Сначала выразите всё в одних единицах.',
            'First write everything in the same unit.',
          ),
          T(
            '$1\\ \\text{kg}=1000\\ \\text{g}$.',
            '$1\\ \\text{кг}=1000\\ \\text{г}$.',
            '$1\\ \\text{kg}=1000\\ \\text{g}$.',
          ),
          S(`$${1000 * a + ag}+${1000 * b + bg}$`),
        ],
        `1000*${a}+${ag}+1000*${b}+${bg}`,
      );
    },
  },
};

/* =============================== GRADE 4 =============================== */

const multiDigit: SkillDef = {
  id: 'g4-multi-digit',
  title: T("Ko'p xonali sonlar", 'Многозначные числа', 'Multi-digit numbers'),
  theory: T(
    "Ko'p xonali sonlar sinflarga bo'linib o'qiladi: o'ngdan uchta raqam — birlar sinfi (birlik, o'nlik, yuzlik), keyingi uchta — minglar sinfi (ming, o'n ming, yuz ming). $305\\,472$ — «uch yuz besh ming to'rt yuz yetmish ikki»: $3$ yuz ming, $0$ o'n ming, $5$ ming, $4$ yuzlik, $7$ o'nlik, $2$ birlik. Sonni yaxlitlashda yaxlitlanayotgan xonadan keyingi raqamga qaraymiz: $5$ va undan katta bo'lsa yuqoriga, kichik bo'lsa pastga: $47\\,620\\approx 48\\,000$. Tipik xato: bo'sh xonaga $0$ qo'ymaslik ($305\\,472$ ni $35\\,472$ deb yozish).",
    'Многозначные числа читают по классам: три цифры справа — класс единиц (единицы, десятки, сотни), следующие три — класс тысяч (тысячи, десятки тысяч, сотни тысяч). $305\\,472$ — «триста пять тысяч четыреста семьдесят два»: $3$ сотни тысяч, $0$ десятков тысяч, $5$ тысяч, $4$ сотни, $7$ десятков, $2$ единицы. При округлении смотрим на цифру справа от округляемого разряда: если она $5$ или больше — округляем вверх, если меньше — вниз: $47\\,620\\approx 48\\,000$. Типичная ошибка: не поставить $0$ в пустой разряд ($35\\,472$ вместо $305\\,472$).',
    'Multi-digit numbers are read in groups of three: the three digits on the right are the units group (ones, tens, hundreds), the next three are the thousands group (thousands, ten thousands, hundred thousands). $305\\,472$ is "three hundred five thousand four hundred seventy-two": $3$ hundred thousands, $0$ ten thousands, $5$ thousands, $4$ hundreds, $7$ tens, $2$ ones. To round, look at the digit just right of the rounding place: $5$ or more rounds up, less rounds down: $47\\,620\\approx 48\\,000$. Typical mistake: leaving out a $0$ in an empty place ($35\\,472$ instead of $305\\,472$).',
  ),
  templates: {
    easy: (r) => {
      const n = r.int(10000, 999999);
      const place = r.pick([
        { p: 1000, uz: 'minglar', ru: 'тысяч', en: 'thousands' },
        { p: 100, uz: 'yuzliklar', ru: 'сотен', en: 'hundreds' },
        { p: 10000, uz: "o'n minglar", ru: 'десятков тысяч', en: 'ten thousands' },
      ]);
      const dgt = Math.floor(n / place.p) % 10;
      const nTex = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
      return num(
        T(
          `$${nTex}$ sonining ${place.uz} xonasida qaysi raqam turibdi?`,
          `Какая цифра стоит в разряде ${place.ru} числа $${nTex}$?`,
          `Which digit is in the ${place.en} place of $${nTex}$?`,
        ),
        dgt,
        [
          T(
            "Xonalarni o'ngdan sanaymiz: birlik, o'nlik, yuzlik, ming, o'n ming, yuz ming.",
            'Считаем разряды справа: единицы, десятки, сотни, тысячи, десятки тысяч, сотни тысяч.',
            'Count the places from the right: ones, tens, hundreds, thousands, ten thousands, hundred thousands.',
          ),
          T(
            `${cap(place.uz)} xonasidagi raqam: $${dgt}$.`,
            `Цифра в разряде ${place.ru}: $${dgt}$.`,
            `The digit in the ${place.en} place: $${dgt}$.`,
          ),
        ],
        [
          T(
            `$${nTex}$ sonini sinflarga ajratib yozing: $${Math.floor(n / 1000)}$ ming va $${String(n % 1000).padStart(3, '0')}$.`,
            `Разбейте число $${nTex}$ на классы: $${Math.floor(n / 1000)}$ тысяч и $${String(n % 1000).padStart(3, '0')}$.`,
            `Split $${nTex}$ into groups of three: $${Math.floor(n / 1000)}$ thousand and $${String(n % 1000).padStart(3, '0')}$.`,
          ),
          T(
            `$${nTex}$ da o'ngdan boshlab xonalarni nomlang: birlik, o'nlik, yuzlik, ...`,
            `Назовите разряды числа $${nTex}$, начиная справа: единицы, десятки, сотни, ...`,
            `Name the places of $${nTex}$ starting from the right: ones, tens, hundreds, ...`,
          ),
          T(
            `${cap(place.uz)} — o'ngdan ${place.p === 100 ? '3' : place.p === 1000 ? '4' : '5'}-raqam.`,
            `Разряд ${place.ru} — ${place.p === 100 ? '3' : place.p === 1000 ? '4' : '5'}-я цифра справа.`,
            `The ${place.en} place is digit ${place.p === 100 ? '3' : place.p === 1000 ? '4' : '5'} from the right.`,
          ),
        ],
        `floor(${n}/${place.p})-10*floor(${n}/${place.p * 10})`,
      );
    },
    medium: (r) => {
      const th = r.int(2, 99);
      const h = r.int(0, 9);
      const t = r.int(0, 9);
      const o = r.int(0, 9);
      const n = 1000 * th + 100 * h + 10 * t + o;
      return num(
        T(
          `$${th}$ ming, $${h}$ yuzlik, $${t}$ o'nlik va $${o}$ birlikdan iborat sonni yozing.`,
          `Запишите число, в котором $${th}$ тысяч${ruW(th, ['а', 'и', ''])}, $${h}$ сот${ruW(h, ['ня', 'ни', 'ен'])}, $${t}$ десят${ruW(t, ['ок', 'ка', 'ков'])} и $${o}$ единиц${ruW(o, ['а', 'ы', ''])}.`,
          `Write the number with $${th}$ thousands, $${h}$ hundreds, $${t}$ tens and $${o}$ ones.`,
        ),
        n,
        [S(`$${1000 * th}+${100 * h}+${10 * t}+${o}$`), S(`$=${n}$`)],
        [
          T(
            'Har bir xona qiymatini yozing.',
            'Запишите значение каждого разряда.',
            'Write the value of each place.',
          ),
          T(
            "Bo'sh xonaga $0$ qo'yishni unutmang.",
            'Не забудьте $0$ в пустом разряде.',
            'Do not forget $0$ in an empty place.',
          ),
          S(`$${1000 * th}+${100 * h}+${10 * t}+${o}$`),
        ],
        `1000*${th}+100*${h}+10*${t}+${o}`,
      );
    },
    hard: (r) => {
      const n = r.int(1001, 99999);
      const up = n % 1000 >= 500;
      const ans = Math.floor((n + 500) / 1000) * 1000;
      const sp = (x: number) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
      const hd = Math.floor(n / 100) % 10;
      return num(
        T(
          `$${sp(n)}$ sonini minglargacha yaxlitlang.`,
          `Округлите число $${sp(n)}$ до тысяч.`,
          `Round $${sp(n)}$ to the nearest thousand.`,
        ),
        ans,
        [
          T(
            `Yuzliklar raqami: $${hd}$ — ${up ? '$5$ dan kichik emas, yuqoriga yaxlitlaymiz' : '$5$ dan kichik, pastga yaxlitlaymiz'}.`,
            `Цифра сотен: $${hd}$ — ${up ? 'не меньше $5$, округляем вверх' : 'меньше $5$, округляем вниз'}.`,
            `The hundreds digit is $${hd}$ — ${up ? 'at least $5$, so round up' : 'less than $5$, so round down'}.`,
          ),
          S(`$${sp(n)}\\approx ${sp(ans)}$`),
        ],
        [
          T(
            `$${sp(n)}$ da qaysi xonaga qarash kerak? Minglardan keyingisiga — yuzliklarga.`,
            `На какой разряд числа $${sp(n)}$ смотреть? На следующий после тысяч — сотни.`,
            `Which digit of $${sp(n)}$ decides? The one right after the thousands — the hundreds.`,
          ),
          T(
            `$5,6,7,8,9$ — yuqoriga; $0,1,2,3,4$ — pastga. Minglar raqami hozir $${Math.floor(n / 1000) % 10}$.`,
            `$5,6,7,8,9$ — вверх; $0,1,2,3,4$ — вниз. Цифра тысяч сейчас $${Math.floor(n / 1000) % 10}$.`,
            `$5,6,7,8,9$ round up; $0,1,2,3,4$ round down. The thousands digit is now $${Math.floor(n / 1000) % 10}$.`,
          ),
          T(`Yuzliklar raqami $${hd}$.`, `Цифра сотен $${hd}$.`, `The hundreds digit is $${hd}$.`),
        ],
        `floor((${n}+500)/1000)*1000`,
      );
    },
  },
};

const longMultDiv: SkillDef = {
  id: 'g4-long-mult-div',
  title: T(
    "Yozma ko'paytirish va bo'lish",
    'Письменное умножение и деление',
    'Long multiplication and division',
  ),
  theory: T(
    "Ko'p xonali sonni bir xonali songa ko'paytirishda birliklardan boshlab har bir xonani ko'paytiramiz va o'tgan o'nliklarni keyingi xonaga qo'shamiz: $347\\cdot 6$: $7\\cdot 6=42$ ($2$ yozamiz, $4$ yodda), $4\\cdot 6+4=28$, $3\\cdot 6+2=20$ — javob $2082$. Ikki xonali songa ko'paytirishda ikkita qisman ko'paytmani qo'shamiz: $34\\cdot 25=34\\cdot 20+34\\cdot 5=680+170=850$. Burchak usulida bo'lish chapdan boshlanadi: $936:4$: $9:4=2$ (qoldiq $1$), $13:4=3$ (qoldiq $1$), $16:4=4$ — javob $234$. Tipik xato: ikkinchi qisman ko'paytmani bir xona chapga surmaslik ($34\\cdot 2$ emas, $34\\cdot 20$).",
    'При умножении многозначного числа на однозначное умножаем каждый разряд, начиная с единиц, и переносим десятки в следующий разряд: $347\\cdot 6$: $7\\cdot 6=42$ (пишем $2$, $4$ в уме), $4\\cdot 6+4=28$, $3\\cdot 6+2=20$ — ответ $2082$. При умножении на двузначное число складываем два неполных произведения: $34\\cdot 25=34\\cdot 20+34\\cdot 5=680+170=850$. Деление уголком начинаем слева: $936:4$: $9:4=2$ (ост. $1$), $13:4=3$ (ост. $1$), $16:4=4$ — ответ $234$. Типичная ошибка: не сдвинуть второе неполное произведение на разряд влево (умножить на $2$, а не на $20$).',
    'To multiply a multi-digit number by a one-digit number, multiply each place starting from the ones and carry into the next place: $347\\cdot 6$: $7\\cdot 6=42$ (write $2$, carry $4$), $4\\cdot 6+4=28$, $3\\cdot 6+2=20$ — the answer is $2082$. To multiply by a two-digit number, add two partial products: $34\\cdot 25=34\\cdot 20+34\\cdot 5=680+170=850$. Long division starts from the left: $936:4$: $9:4=2$ r $1$, $13:4=3$ r $1$, $16:4=4$ — the answer is $234$. Typical mistake: not shifting the second partial product one place left (multiplying by $2$ instead of $20$).',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(102, 989);
      const b = r.int(3, 9);
      const h = Math.floor(a / 100);
      const t = Math.floor(a / 10) % 10;
      const o = a % 10;
      return num(
        T(
          `Hisoblang: $${a}\\cdot ${b}$`,
          `Вычислите: $${a}\\cdot ${b}$`,
          `Compute $${a}\\cdot ${b}$.`,
        ),
        a * b,
        [
          T(
            `Xonalab: $${100 * h}\\cdot ${b}=${100 * h * b}$, $${10 * t}\\cdot ${b}=${10 * t * b}$, $${o}\\cdot ${b}=${o * b}$.`,
            `По разрядам: $${100 * h}\\cdot ${b}=${100 * h * b}$, $${10 * t}\\cdot ${b}=${10 * t * b}$, $${o}\\cdot ${b}=${o * b}$.`,
            `By places: $${100 * h}\\cdot ${b}=${100 * h * b}$, $${10 * t}\\cdot ${b}=${10 * t * b}$, $${o}\\cdot ${b}=${o * b}$.`,
          ),
          S(`$${100 * h * b}+${10 * t * b}+${o * b}=${a * b}$`),
        ],
        [
          T(
            "Birliklardan boshlab har bir xonani ko'paytiring.",
            'Умножайте каждый разряд, начиная с единиц.',
            'Multiply each place, starting with the ones.',
          ),
          T(
            "O'tgan o'nliklarni keyingi xonaga qo'shishni unutmang.",
            'Не забывайте переносить десятки в следующий разряд.',
            'Remember to carry into the next place.',
          ),
          T(
            `Birliklar: $${o}\\cdot ${b}=${o * b}$.`,
            `Единицы: $${o}\\cdot ${b}=${o * b}$.`,
            `Ones: $${o}\\cdot ${b}=${o * b}$.`,
          ),
        ],
        `${a}*${b}`,
      );
    },
    medium: (r) => {
      const a = r.int(12, 98);
      const b = r.int(12, 49);
      const bt = 10 * Math.floor(b / 10);
      const bo = b % 10;
      return num(
        T(
          `Hisoblang: $${a}\\cdot ${b}$`,
          `Вычислите: $${a}\\cdot ${b}$`,
          `Compute $${a}\\cdot ${b}$.`,
        ),
        a * b,
        [
          T(
            `$${b}=${bt}+${bo}$ ga ajratamiz.`,
            `Разложим $${b}=${bt}+${bo}$.`,
            `Split $${b}=${bt}+${bo}$.`,
          ),
          S(`$${a}\\cdot ${bo}=${a * bo}$, $${a}\\cdot ${bt}=${a * bt}$`),
          S(`$${a * bo}+${a * bt}=${a * b}$`),
        ],
        [
          T(
            "Ikkinchi ko'paytuvchini o'nlik va birlikka ajrating.",
            'Разложите второй множитель на десятки и единицы.',
            'Split the second factor into tens and ones.',
          ),
          T(
            "Ikki qisman ko'paytmani topib, qo'shing.",
            'Найдите два неполных произведения и сложите их.',
            'Find the two partial products and add them.',
          ),
          S(`$${a * bo}+${a * bt}$`),
        ],
        `${a}*${b}`,
      );
    },
    hard: (r) => {
      const d = r.int(3, 9);
      const q = r.int(112, 999);
      const n = d * q;
      return num(
        T(
          `Burchak usulida bo'ling: $${n}:${d}$`,
          `Выполните деление уголком: $${n}:${d}$`,
          `Use long division: $${n}:${d}$.`,
        ),
        q,
        [
          T(
            "Chapdan boshlab, har bir qadamda bo'linmaning navbatdagi raqamini topamiz.",
            'Начинаем слева и на каждом шаге находим очередную цифру частного.',
            'Start on the left and find one digit of the quotient at each step.',
          ),
          S(`$${n}:${d}=${q}$`),
          T(
            `Tekshirish: $${q}\\cdot ${d}=${n}$ ✓`,
            `Проверка: $${q}\\cdot ${d}=${n}$ ✓`,
            `Check: $${q}\\cdot ${d}=${n}$ ✓`,
          ),
        ],
        [
          T(
            `Birinchi to'liqsiz bo'linuvchini toping (u $${d}$ dan kichik bo'lmasin).`,
            `Найдите первое неполное делимое (не меньше $${d}$).`,
            `Find the first part of the number that is at least $${d}$.`,
          ),
          T(
            "Har qadamda: bo'l, ko'paytir, ayir, keyingi raqamni tushir.",
            'На каждом шаге: раздели, умножь, вычти, снеси следующую цифру.',
            'Each step: divide, multiply, subtract, bring down the next digit.',
          ),
          T(
            `Javob uch xonali son bo'ladi; tekshirish: javob $\\cdot ${d}=${n}$.`,
            `В ответе трёхзначное число; проверка: ответ $\\cdot ${d}=${n}$.`,
            `The answer has three digits; check: answer $\\cdot ${d}=${n}$.`,
          ),
        ],
        `${n}/${d}`,
      );
    },
  },
};

const speed: SkillDef = {
  id: 'g4-speed',
  title: T('Tezlik, vaqt, masofa', 'Скорость, время, расстояние', 'Speed, time and distance'),
  theory: T(
    "Tezlik — vaqt birligida bosib o'tilgan masofa. Masalan, $60\\ \\text{km/soat}$ — bir soatda $60$ km. Uchta kattalik bog'langan: masofa $=$ tezlik $\\cdot$ vaqt ($s=v\\cdot t$), tezlik $=$ masofa $:$ vaqt ($v=s:t$), vaqt $=$ masofa $:$ tezlik ($t=s:v$). Mashina $70\\ \\text{km/soat}$ tezlikda $3$ soat yursa, $70\\cdot 3=210$ km yo'l bosadi. Ikki jism bir-biriga qarab harakatlansa, ular har soatda $v_1+v_2$ ga yaqinlashadi. Tipik xato: birliklarni aralashtirish (tezlik km/soat da, vaqt esa minutda berilgan bo'lsa, avval bir xil birlikka keltiring).",
    'Скорость — это расстояние, пройденное за единицу времени. Например, $60\\ \\text{км/ч}$ — за один час $60$ км. Три величины связаны: расстояние $=$ скорость $\\cdot$ время ($s=v\\cdot t$), скорость $=$ расстояние $:$ время ($v=s:t$), время $=$ расстояние $:$ скорость ($t=s:v$). Машина со скоростью $70\\ \\text{км/ч}$ за $3$ часа проедет $70\\cdot 3=210$ км. Если два объекта движутся навстречу друг другу, за каждый час они сближаются на $v_1+v_2$. Типичная ошибка: смешивать единицы (если скорость в км/ч, а время в минутах, сначала приведите к одним единицам).',
    'Speed is the distance covered in one unit of time. For example, $60\\ \\text{km/h}$ means $60$ km in one hour. The three quantities are linked: distance $=$ speed $\\cdot$ time ($s=v\\cdot t$), speed $=$ distance $:$ time ($v=s:t$), time $=$ distance $:$ speed ($t=s:v$). A car going $70\\ \\text{km/h}$ for $3$ hours covers $70\\cdot 3=210$ km. When two objects move towards each other, they get $v_1+v_2$ closer every hour. Typical mistake: mixing units (if speed is in km/h and time in minutes, convert to the same units first).',
  ),
  templates: {
    easy: (r) => {
      const veh = r.pick([
        { uz: 'Avtobus', ru: 'Автобус', en: 'A bus', lo: 8, hi: 16 },
        { uz: 'Velosipedchi', ru: 'Велосипедист', en: 'A cyclist', lo: 2, hi: 4 },
        { uz: 'Poyezd', ru: 'Поезд', en: 'A train', lo: 12, hi: 24 },
        { uz: 'Piyoda', ru: 'Пешеход', en: 'A walker', lo: 1, hi: 1 },
      ]);
      const vv = 5 * r.int(veh.lo, veh.hi) - (veh.lo === 1 ? r.int(0, 1) : 0);
      const t = r.int(2, 6);
      return num(
        T(
          `${veh.uz} $${vv}\\ \\text{km/soat}$ tezlik bilan $${t}$ soat yurdi. U qancha masofani (km) bosib o'tdi?`,
          `${veh.ru} двигался со скоростью $${vv}\\ \\text{км/ч}$ в течение $${t}$ ч. Какое расстояние (км) он преодолел?`,
          `${veh.en} travelled at $${vv}\\ \\text{km/h}$ for $${t}$ hours. How far (km) did it go?`,
        ),
        vv * t,
        [
          T('$s=v\\cdot t$', '$s=v\\cdot t$', '$s=v\\cdot t$'),
          T(
            `$s=${vv}\\cdot ${t}=${vv * t}$ km`,
            `$s=${vv}\\cdot ${t}=${vv * t}$ км`,
            `$s=${vv}\\cdot ${t}=${vv * t}$ km`,
          ),
        ],
        [
          T(
            `Bir soatda necha km yuradi? ${t} soatda-chi?`,
            `Сколько км за один час? А за ${t} ч?`,
            `How many km in one hour? And in ${t} hours?`,
          ),
          T(
            'Masofa = tezlik × vaqt.',
            'Расстояние = скорость × время.',
            'Distance = speed × time.',
          ),
          S(`$${vv}\\cdot ${t}$`),
        ],
        `${vv}*${t}`,
      );
    },
    medium: (r) => {
      const vv = 5 * r.int(8, 18);
      const t = r.int(2, 7);
      const s = vv * t;
      const findT = r.int(0, 1) === 1;
      return num(
        findT
          ? T(
              `Mashina $${s}$ km yo'lni $${vv}\\ \\text{km/soat}$ tezlik bilan bosib o'tdi. Yo'lga necha soat ketdi?`,
              `Машина проехала $${s}$ км со скоростью $${vv}\\ \\text{км/ч}$. Сколько часов она была в пути?`,
              `A car drove $${s}$ km at $${vv}\\ \\text{km/h}$. How many hours did the trip take?`,
            )
          : T(
              `Mashina $${t}$ soatda $${s}$ km yo'l bosdi. Uning tezligini toping (km/soat).`,
              `Машина за $${t}$ ч проехала $${s}$ км. Найдите её скорость (км/ч).`,
              `A car covered $${s}$ km in $${t}$ hours. Find its speed (km/h).`,
            ),
        findT ? t : vv,
        findT
          ? [
              T('$t=s:v$', '$t=s:v$', '$t=s:v$'),
              T(`$t=${s}:${vv}=${t}$ soat`, `$t=${s}:${vv}=${t}$ ч`, `$t=${s}:${vv}=${t}$ h`),
            ]
          : [
              T('$v=s:t$', '$v=s:t$', '$v=s:t$'),
              T(
                `$v=${s}:${t}=${vv}$ km/soat`,
                `$v=${s}:${t}=${vv}$ км/ч`,
                `$v=${s}:${t}=${vv}$ km/h`,
              ),
            ],
        [
          T(
            "Uchta kattalik: masofa, tezlik, vaqt. Qaysi biri noma'lum?",
            'Три величины: расстояние, скорость, время. Какая неизвестна?',
            'Three quantities: distance, speed, time. Which is unknown?',
          ),
          findT
            ? T(
                'Vaqt = masofa : tezlik.',
                'Время = расстояние : скорость.',
                'Time = distance ÷ speed.',
              )
            : T(
                'Tezlik = masofa : vaqt.',
                'Скорость = расстояние : время.',
                'Speed = distance ÷ time.',
              ),
          S(findT ? `$${s}:${vv}$` : `$${s}:${t}$`),
        ],
        findT ? `${s}/${vv}` : `${s}/${t}`,
      );
    },
    hard: (r) => {
      const v1 = 5 * r.int(8, 16);
      const v2 = 5 * r.int(8, 16);
      const t = r.int(2, 5);
      const s = (v1 + v2) * t;
      return num(
        T(
          `Ikki shahar orasidagi masofa $${s}$ km. Ulardan bir vaqtda bir-biriga qarab ikki mashina yo'lga chiqdi: birining tezligi $${v1}\\ \\text{km/soat}$, ikkinchisiniki $${v2}\\ \\text{km/soat}$. Necha soatdan keyin ular uchrashadi?`,
          `Расстояние между двумя городами $${s}$ км. Из них одновременно навстречу друг другу выехали две машины со скоростями $${v1}\\ \\text{км/ч}$ и $${v2}\\ \\text{км/ч}$. Через сколько часов они встретятся?`,
          `Two towns are $${s}$ km apart. Two cars leave them at the same time, driving towards each other at $${v1}\\ \\text{km/h}$ and $${v2}\\ \\text{km/h}$. After how many hours do they meet?`,
        ),
        t,
        [
          T(
            `Yaqinlashish tezligi: $${v1}+${v2}=${v1 + v2}$ km/soat.`,
            `Скорость сближения: $${v1}+${v2}=${v1 + v2}$ км/ч.`,
            `Closing speed: $${v1}+${v2}=${v1 + v2}$ km/h.`,
          ),
          T(
            `Uchrashish vaqti: $${s}:${v1 + v2}=${t}$ soat.`,
            `Время до встречи: $${s}:${v1 + v2}=${t}$ ч.`,
            `Time to meet: $${s}:${v1 + v2}=${t}$ h.`,
          ),
        ],
        [
          T(
            'Har soatda mashinalar orasidagi masofa qanchaga kamayadi?',
            'На сколько км машины сближаются за каждый час?',
            'By how many km do the cars get closer each hour?',
          ),
          T(
            "Tezliklarni qo'shing, so'ng masofani shu songa bo'ling.",
            'Сложите скорости, затем разделите расстояние на эту сумму.',
            'Add the speeds, then divide the distance by that sum.',
          ),
          S(`$${s}:${v1 + v2}$`),
        ],
        `${s}/(${v1}+${v2})`,
      );
    },
  },
};

const simpleEq: SkillDef = {
  id: 'g4-simple-equations',
  title: T('Oddiy tenglamalar', 'Простые уравнения', 'Simple equations'),
  theory: T(
    "Tenglama — noma'lum son (odatda $x$) qatnashgan tenglik. Tenglamani yechish — $x$ ning shunday qiymatini topishki, tenglik to'g'ri bo'lsin. Komponentlar orasidagi bog'lanishdan foydalanamiz: noma'lum qo'shiluvchi $=$ yig'indi $-$ ma'lum qo'shiluvchi ($x+15=40$, $x=25$); noma'lum kamayuvchi $=$ ayirma $+$ ayriluvchi ($x-8=12$, $x=20$); noma'lum ko'paytuvchi $=$ ko'paytma $:$ ma'lum ko'paytuvchi ($x\\cdot 6=54$, $x=9$); noma'lum bo'linuvchi $=$ bo'linma $\\cdot$ bo'luvchi ($x:4=7$, $x=28$). Har doim tekshiring: topilgan sonni $x$ o'rniga qo'ying. Tipik xato: $x-8=12$ da $12-8$ ni hisoblash.",
    'Уравнение — это равенство, содержащее неизвестное число (обычно $x$). Решить уравнение — найти такое значение $x$, при котором равенство верно. Используем связь между компонентами действий: неизвестное слагаемое $=$ сумма $-$ известное слагаемое ($x+15=40$, $x=25$); неизвестное уменьшаемое $=$ разность $+$ вычитаемое ($x-8=12$, $x=20$); неизвестный множитель $=$ произведение $:$ известный множитель ($x\\cdot 6=54$, $x=9$); неизвестное делимое $=$ частное $\\cdot$ делитель ($x:4=7$, $x=28$). Всегда делайте проверку: подставьте найденное число вместо $x$. Типичная ошибка: в $x-8=12$ вычислить $12-8$.',
    'An equation is an equality with an unknown number (usually $x$). To solve it means to find the value of $x$ that makes the equality true. Use how the parts of each operation are linked: missing addend $=$ sum $-$ known addend ($x+15=40$, $x=25$); missing first number in a subtraction $=$ difference $+$ number subtracted ($x-8=12$, $x=20$); missing factor $=$ product $:$ known factor ($x\\cdot 6=54$, $x=9$); missing dividend $=$ quotient $\\cdot$ divisor ($x:4=7$, $x=28$). Always check by putting your number in place of $x$. Typical mistake: computing $12-8$ for $x-8=12$.',
  ),
  templates: {
    easy: (r) => {
      const x = r.int(12, 95);
      const a = r.int(5, 60);
      const plus = r.int(0, 1) === 1;
      const b = plus ? x + a : x - a;
      if (!plus && b <= 0) {
        const bb = x + a;
        return num(
          T(
            `Tenglamani yeching: $x+${a}=${bb}$`,
            `Решите уравнение: $x+${a}=${bb}$`,
            `Solve: $x+${a}=${bb}$`,
          ),
          x,
          [
            T(
              "Noma'lum qo'shiluvchi: $x=" + `${bb}-${a}=${x}$.`,
              'Неизвестное слагаемое: $x=' + `${bb}-${a}=${x}$.`,
              'Missing addend: $x=' + `${bb}-${a}=${x}$.`,
            ),
            T(
              `Tekshirish: $${x}+${a}=${bb}$ ✓`,
              `Проверка: $${x}+${a}=${bb}$ ✓`,
              `Check: $${x}+${a}=${bb}$ ✓`,
            ),
          ],
          [
            T("$x$ — qo'shiluvchi.", '$x$ — слагаемое.', '$x$ is an addend.'),
            T(
              "Yig'indidan ma'lum qo'shiluvchini ayiring.",
              'Из суммы вычтите известное слагаемое.',
              'Subtract the known addend from the sum.',
            ),
            S(`$${bb}-${a}$`),
          ],
          `${bb}-${a}`,
        );
      }
      return num(
        plus
          ? T(
              `Tenglamani yeching: $x+${a}=${b}$`,
              `Решите уравнение: $x+${a}=${b}$`,
              `Solve: $x+${a}=${b}$`,
            )
          : T(
              `Tenglamani yeching: $x-${a}=${b}$`,
              `Решите уравнение: $x-${a}=${b}$`,
              `Solve: $x-${a}=${b}$`,
            ),
        x,
        plus
          ? [
              T(
                `Noma'lum qo'shiluvchi: $x=${b}-${a}=${x}$.`,
                `Неизвестное слагаемое: $x=${b}-${a}=${x}$.`,
                `Missing addend: $x=${b}-${a}=${x}$.`,
              ),
              T(
                `Tekshirish: $${x}+${a}=${b}$ ✓`,
                `Проверка: $${x}+${a}=${b}$ ✓`,
                `Check: $${x}+${a}=${b}$ ✓`,
              ),
            ]
          : [
              T(
                `Noma'lum kamayuvchi: $x=${b}+${a}=${x}$.`,
                `Неизвестное уменьшаемое: $x=${b}+${a}=${x}$.`,
                `Missing first number: $x=${b}+${a}=${x}$.`,
              ),
              T(
                `Tekshirish: $${x}-${a}=${b}$ ✓`,
                `Проверка: $${x}-${a}=${b}$ ✓`,
                `Check: $${x}-${a}=${b}$ ✓`,
              ),
            ],
        plus
          ? [
              T("$x$ — qo'shiluvchi.", '$x$ — слагаемое.', '$x$ is an addend.'),
              T(
                "Yig'indidan ma'lum qo'shiluvchini ayiring.",
                'Из суммы вычтите известное слагаемое.',
                'Subtract the known addend from the sum.',
              ),
              S(`$${b}-${a}$`),
            ]
          : [
              T('$x$ — kamayuvchi.', '$x$ — уменьшаемое.', '$x$ is the number we subtract from.'),
              T(
                "Ayirmaga ayriluvchini qo'shing.",
                'К разности прибавьте вычитаемое.',
                'Add the number subtracted to the difference.',
              ),
              S(`$${b}+${a}$`),
            ],
        plus ? `${b}-${a}` : `${b}+${a}`,
      );
    },
    medium: (r) => {
      const a = r.int(3, 9);
      const x = r.int(4, 19);
      const mul = r.int(0, 1) === 1;
      if (mul) {
        const p = a * x;
        return num(
          T(
            `Tenglamani yeching: $${a}\\cdot x=${p}$`,
            `Решите уравнение: $${a}\\cdot x=${p}$`,
            `Solve: $${a}\\cdot x=${p}$`,
          ),
          x,
          [
            T(
              `Noma'lum ko'paytuvchi: $x=${p}:${a}=${x}$.`,
              `Неизвестный множитель: $x=${p}:${a}=${x}$.`,
              `Missing factor: $x=${p}:${a}=${x}$.`,
            ),
            T(
              `Tekshirish: $${a}\\cdot ${x}=${p}$ ✓`,
              `Проверка: $${a}\\cdot ${x}=${p}$ ✓`,
              `Check: $${a}\\cdot ${x}=${p}$ ✓`,
            ),
          ],
          [
            T("$x$ — ko'paytuvchi.", '$x$ — множитель.', '$x$ is a factor.'),
            T(
              "Ko'paytmani ma'lum ko'paytuvchiga bo'ling.",
              'Разделите произведение на известный множитель.',
              'Divide the product by the known factor.',
            ),
            S(`$${p}:${a}$`),
          ],
          `${p}/${a}`,
        );
      }
      const q = x;
      const n = a * q;
      return num(
        T(
          `Tenglamani yeching: $x:${a}=${q}$`,
          `Решите уравнение: $x:${a}=${q}$`,
          `Solve: $x:${a}=${q}$`,
        ),
        n,
        [
          T(
            `Noma'lum bo'linuvchi: $x=${q}\\cdot ${a}=${n}$.`,
            `Неизвестное делимое: $x=${q}\\cdot ${a}=${n}$.`,
            `Missing dividend: $x=${q}\\cdot ${a}=${n}$.`,
          ),
          T(
            `Tekshirish: $${n}:${a}=${q}$ ✓`,
            `Проверка: $${n}:${a}=${q}$ ✓`,
            `Check: $${n}:${a}=${q}$ ✓`,
          ),
        ],
        [
          T("$x$ — bo'linuvchi.", '$x$ — делимое.', '$x$ is the dividend.'),
          T(
            "Bo'linmani bo'luvchiga ko'paytiring.",
            'Умножьте частное на делитель.',
            'Multiply the quotient by the divisor.',
          ),
          S(`$${q}\\cdot ${a}$`),
        ],
        `${q}*${a}`,
      );
    },
    hard: (r) => {
      const a = r.int(2, 9);
      const x = r.int(2, 12);
      const b = r.int(3, 40);
      const c = a * x + b;
      return num(
        T(
          `Tenglamani yeching: $${a}\\cdot x+${b}=${c}$`,
          `Решите уравнение: $${a}\\cdot x+${b}=${c}$`,
          `Solve: $${a}\\cdot x+${b}=${c}$`,
        ),
        x,
        [
          T(
            `$${a}\\cdot x$ — noma'lum qo'shiluvchi: $${a}\\cdot x=${c}-${b}=${c - b}$.`,
            `$${a}\\cdot x$ — неизвестное слагаемое: $${a}\\cdot x=${c}-${b}=${c - b}$.`,
            `$${a}\\cdot x$ is the missing addend: $${a}\\cdot x=${c}-${b}=${c - b}$.`,
          ),
          S(`$x=${c - b}:${a}=${x}$`),
          T(
            `Tekshirish: $${a}\\cdot ${x}+${b}=${c}$ ✓`,
            `Проверка: $${a}\\cdot ${x}+${b}=${c}$ ✓`,
            `Check: $${a}\\cdot ${x}+${b}=${c}$ ✓`,
          ),
        ],
        [
          T(
            `$${a}\\cdot x$ ni bitta noma'lum qo'shiluvchi deb qarang.`,
            `Рассмотрите $${a}\\cdot x$ как одно неизвестное слагаемое.`,
            `Treat $${a}\\cdot x$ as one missing addend.`,
          ),
          T(
            `Avval $${c}-${b}$ ni toping, keyin $${a}$ ga bo'ling.`,
            `Сначала найдите $${c}-${b}$, потом разделите на $${a}$.`,
            `First find $${c}-${b}$, then divide by $${a}$.`,
          ),
          S(`$${c - b}:${a}$`),
        ],
        `(${c}-${b})/${a}`,
      );
    },
  },
};

const fractionOf: SkillDef = {
  id: 'g4-fraction-of',
  title: T('Sonning ulushini topish', 'Нахождение доли числа', 'Finding a fraction of a number'),
  theory: T(
    "Sonning $\\frac{1}{n}$ qismini topish uchun sonni $n$ ga bo'lamiz: $40$ ning $\\frac{1}{5}$ qismi $40:5=8$. Sonning $\\frac{m}{n}$ qismini topish uchun uni $n$ ga bo'lib, natijani $m$ ga ko'paytiramiz: $40$ ning $\\frac{3}{5}$ qismi $40:5\\cdot 3=24$. Teskari masala — ulushi bo'yicha sonni topish: agar sonning $\\frac{1}{4}$ qismi $9$ bo'lsa, butun son $9\\cdot 4=36$; agar $\\frac{2}{3}$ qismi $18$ bo'lsa, $\\frac{1}{3}$ qismi $18:2=9$, butun son $9\\cdot 3=27$. Tipik xato: $\\frac{3}{5}$ qismni topishda sonni $3$ ga bo'lish — maxrajga bo'lib, suratga ko'paytiring.",
    'Чтобы найти $\\frac{1}{n}$ числа, делим число на $n$: $\\frac{1}{5}$ от $40$ — это $40:5=8$. Чтобы найти $\\frac{m}{n}$ числа, делим его на $n$ и умножаем результат на $m$: $\\frac{3}{5}$ от $40$ — это $40:5\\cdot 3=24$. Обратная задача — нахождение числа по его доле: если $\\frac{1}{4}$ числа равна $9$, то всё число $9\\cdot 4=36$; если $\\frac{2}{3}$ числа равны $18$, то $\\frac{1}{3}$ — это $18:2=9$, а всё число $9\\cdot 3=27$. Типичная ошибка: при нахождении $\\frac{3}{5}$ делить на $3$ — делим на знаменатель, умножаем на числитель.',
    'To find $\\frac{1}{n}$ of a number, divide it by $n$: $\\frac{1}{5}$ of $40$ is $40:5=8$. To find $\\frac{m}{n}$ of a number, divide by $n$ and multiply the result by $m$: $\\frac{3}{5}$ of $40$ is $40:5\\cdot 3=24$. The reverse problem is finding the whole from a part: if $\\frac{1}{4}$ of a number is $9$, the number is $9\\cdot 4=36$; if $\\frac{2}{3}$ of it is $18$, then $\\frac{1}{3}$ is $18:2=9$ and the number is $9\\cdot 3=27$. Typical mistake: dividing by $3$ to find $\\frac{3}{5}$ — divide by the denominator, multiply by the numerator.',
  ),
  templates: {
    easy: (r) => {
      const n = r.int(2, 10);
      const q = r.int(3, 15);
      const N = n * q;
      return num(
        T(
          `$${N}$ sonining $\\frac{1}{${n}}$ qismini toping.`,
          `Найдите $\\frac{1}{${n}}$ от числа $${N}$.`,
          `Find $\\frac{1}{${n}}$ of $${N}$.`,
        ),
        q,
        [
          T(
            `$\\frac{1}{${n}}$ qism — $${n}$ ga bo'lish.`,
            `$\\frac{1}{${n}}$ — значит, делим на $${n}$.`,
            `$\\frac{1}{${n}}$ means divide by $${n}$.`,
          ),
          S(`$${N}:${n}=${q}$`),
        ],
        [
          T(
            `Butunni $${n}$ ta teng qismga bo'ling.`,
            `Разделите целое на $${n}$ равных частей.`,
            `Split the whole into $${n}$ equal parts.`,
          ),
          T('Bitta qism qanchaga teng?', 'Чему равна одна часть?', 'How big is one part?'),
          S(`$${N}:${n}$`),
        ],
        `${N}/${n}`,
      );
    },
    medium: (r) => {
      const [m, n] = r.pick([
        [2, 3],
        [3, 4],
        [2, 5],
        [3, 5],
        [4, 5],
        [5, 6],
        [3, 7],
        [4, 7],
        [3, 8],
        [5, 8],
        [7, 8],
        [2, 9],
        [5, 9],
        [3, 10],
        [7, 10],
      ] as const);
      const q = r.int(2, 12);
      const N = n * q;
      const k = r.pick(KIDS);
      return num(
        T(
          `${k.uz}ning ${N} sahifali kitobi bor. U kitobning $\\frac{${m}}{${n}}$ qismini o'qidi. Necha sahifa o'qidi?`,
          `В книге ${N} страниц${ruW(N, ['а', 'ы', ''])}. ${k.ru} ${v(k, 'прочитал')} $\\frac{${m}}{${n}}$ книги. Сколько страниц ${k.f ? 'она' : 'он'} ${v(k, 'прочитал')}?`,
          `${k.uz}'s book has ${N} pages. ${k.f ? 'She' : 'He'} has read $\\frac{${m}}{${n}}$ of it. How many pages has ${he(k)} read?`,
        ),
        q * m,
        [
          T(
            `$\\frac{1}{${n}}$ qism: $${N}:${n}=${q}$ sahifa.`,
            `$\\frac{1}{${n}}$ часть: $${N}:${n}=${q}$ стр.`,
            `$\\frac{1}{${n}}$ of it: $${N}:${n}=${q}$ pages.`,
          ),
          T(
            `$\\frac{${m}}{${n}}$ qism: $${q}\\cdot ${m}=${q * m}$ sahifa.`,
            `$\\frac{${m}}{${n}}$: $${q}\\cdot ${m}=${q * m}$ стр.`,
            `$\\frac{${m}}{${n}}$ of it: $${q}\\cdot ${m}=${q * m}$ pages.`,
          ),
        ],
        [
          T('Avval bitta ulushni toping.', 'Сначала найдите одну долю.', 'First find one part.'),
          T(
            "Maxrajga bo'ling, suratga ko'paytiring.",
            'Разделите на знаменатель, умножьте на числитель.',
            'Divide by the denominator, multiply by the numerator.',
          ),
          S(`$${N}:${n}\\cdot ${m}$`),
        ],
        `${N}*Rational(${m}, ${n})`,
      );
    },
    hard: (r) => {
      const [m, n] = r.pick([
        [1, 3],
        [2, 3],
        [1, 4],
        [3, 4],
        [2, 5],
        [3, 5],
        [4, 5],
        [5, 6],
        [2, 7],
        [3, 7],
        [3, 8],
        [5, 8],
        [2, 9],
        [4, 9],
      ] as const);
      const q = r.int(2, 12);
      const part = q * m;
      const N = q * n;
      return num(
        T(
          `Sonning $\\frac{${m}}{${n}}$ qismi $${part}$ ga teng. Shu sonni toping.`,
          `$\\frac{${m}}{${n}}$ числа равны $${part}$. Найдите это число.`,
          `$\\frac{${m}}{${n}}$ of a number is $${part}$. Find the number.`,
        ),
        N,
        [
          T(
            `Bitta ulush ($\\frac{1}{${n}}$): $${part}:${m}=${q}$.`,
            `Одна доля ($\\frac{1}{${n}}$): $${part}:${m}=${q}$.`,
            `One part ($\\frac{1}{${n}}$): $${part}:${m}=${q}$.`,
          ),
          T(
            `Butun son: $${q}\\cdot ${n}=${N}$.`,
            `Всё число: $${q}\\cdot ${n}=${N}$.`,
            `The whole number: $${q}\\cdot ${n}=${N}$.`,
          ),
        ],
        [
          T(
            `$${part}$ — bu $${m}$ ta teng ulush.`,
            `$${part}$ — это $${m}$ ${ruW(m, ['равная доля', 'равные доли', 'равных долей'])}.`,
            `$${part}$ is $${m}$ equal part${m > 1 ? 's' : ''}.`,
          ),
          T(
            `Bitta ulushni toping, keyin butunda nechta ulush borligini eslang ($${n}$ ta).`,
            `Найдите одну долю, затем вспомните, сколько долей в целом ($${n}$).`,
            `Find one part, then remember how many parts make the whole ($${n}$).`,
          ),
          S(`$${part}:${m}\\cdot ${n}$`),
        ],
        `${part}/Rational(${m}, ${n})`,
      );
    },
  },
};

const angles: SkillDef = {
  id: 'g4-angles',
  title: T('Burchak turlari', 'Виды углов', 'Types of angles'),
  theory: T(
    "Burchak bir nuqtadan chiqqan ikki nurdan hosil bo'ladi va gradusda ($^\\circ$) o'lchanadi. To'g'ri burchak $90^\\circ$ ga teng (daftar varag'ining burchagi kabi). To'g'ri burchakdan kichik burchak — o'tkir ($0^\\circ$ dan katta, $90^\\circ$ dan kichik), to'g'ri burchakdan katta, lekin $180^\\circ$ dan kichik burchak — o'tmas. Yoyiq burchak $180^\\circ$ — uning tomonlari bitta to'g'ri chiziq hosil qiladi. Masalan, $35^\\circ$ — o'tkir, $120^\\circ$ — o'tmas. Uchburchak burchaklari yig'indisi $180^\\circ$: ikki burchagi $50^\\circ$ va $60^\\circ$ bo'lsa, uchinchisi $180-50-60=70^\\circ$. Tipik xato: $90^\\circ$ li burchakni o'tkir deb atash.",
    'Угол образуют два луча, выходящие из одной точки; углы измеряют в градусах ($^\\circ$). Прямой угол равен $90^\\circ$ (как угол тетрадного листа). Угол меньше прямого — острый (больше $0^\\circ$, меньше $90^\\circ$), угол больше прямого, но меньше $180^\\circ$ — тупой. Развёрнутый угол равен $180^\\circ$ — его стороны образуют одну прямую. Например, $35^\\circ$ — острый, $120^\\circ$ — тупой. Сумма углов треугольника равна $180^\\circ$: если два угла $50^\\circ$ и $60^\\circ$, то третий $180-50-60=70^\\circ$. Типичная ошибка: называть угол $90^\\circ$ острым.',
    'An angle is made by two rays starting from one point, and it is measured in degrees ($^\\circ$). A right angle is $90^\\circ$ (like the corner of a page). An angle smaller than a right angle is acute (more than $0^\\circ$, less than $90^\\circ$); an angle bigger than a right angle but less than $180^\\circ$ is obtuse. A straight angle is $180^\\circ$ — its sides form one straight line. For example, $35^\\circ$ is acute and $120^\\circ$ is obtuse. The angles of a triangle add up to $180^\\circ$: if two angles are $50^\\circ$ and $60^\\circ$, the third is $180-50-60=70^\\circ$. Typical mistake: calling a $90^\\circ$ angle acute.',
  ),
  templates: {
    // Classifying an angle (easy) comes before computing a missing part (medium).
    medium: (r) => {
      const a = 5 * r.int(2, 16);
      const straight = r.int(0, 1) === 1;
      const tot = straight ? 180 : 90;
      const a2 = straight ? 5 * r.int(4, 32) : a;
      return num(
        straight
          ? T(
              `Yoyiq burchak ikki qismga bo'lindi. Bir qismi $${a2}^\\circ$. Ikkinchi qismi necha gradus?`,
              `Развёрнутый угол разделили на две части. Одна часть $${a2}^\\circ$. Сколько градусов во второй?`,
              `A straight angle is split into two parts. One part is $${a2}^\\circ$. How many degrees is the other part?`,
            )
          : T(
              `To'g'ri burchak ikki qismga bo'lindi. Bir qismi $${a}^\\circ$. Ikkinchi qismi necha gradus?`,
              `Прямой угол разделили на две части. Одна часть $${a}^\\circ$. Сколько градусов во второй?`,
              `A right angle is split into two parts. One part is $${a}^\\circ$. How many degrees is the other part?`,
            ),
        tot - a2,
        [
          straight
            ? T(
                'Yoyiq burchak $180^\\circ$.',
                'Развёрнутый угол равен $180^\\circ$.',
                'A straight angle is $180^\\circ$.',
              )
            : T(
                "To'g'ri burchak $90^\\circ$.",
                'Прямой угол равен $90^\\circ$.',
                'A right angle is $90^\\circ$.',
              ),
          S(`$${tot}^\\circ-${a2}^\\circ=${tot - a2}^\\circ$`),
        ],
        [
          T(
            'Butun burchak necha gradus?',
            'Сколько градусов во всём угле?',
            'How many degrees is the whole angle?',
          ),
          T(
            "Butundan ma'lum qismni ayiring.",
            'Из целого вычтите известную часть.',
            'Subtract the known part from the whole.',
          ),
          S(`$${tot}-${a2}$`),
        ],
        `${tot}-${a2}`,
      );
    },
    easy: (r) => {
      const kind = r.pick(['acute', 'obtuse', 'right', 'straight'] as const);
      const a =
        kind === 'acute'
          ? 5 * r.int(2, 17)
          : kind === 'obtuse'
            ? 5 * r.int(19, 35)
            : kind === 'right'
              ? 90
              : 180;
      const O = {
        acute: opt("o'tkir", 'острый', 'acute'),
        obtuse: opt("o'tmas", 'тупой', 'obtuse'),
        right: opt("to'g'ri", 'прямой', 'right'),
        straight: opt('yoyiq', 'развёрнутый', 'straight'),
      };
      const others = (Object.keys(O) as (keyof typeof O)[])
        .filter((k) => k !== kind)
        .map((k) => O[k]);
      return mc(
        T(
          `$${a}^\\circ$ li burchak qanday burchak?`,
          `Определите вид угла $${a}^\\circ$.`,
          `What type of angle measures $${a}^\\circ$?`,
        ),
        O[kind],
        others,
        [
          T(
            "Solishtiramiz: o'tkir $<90^\\circ$, to'g'ri $=90^\\circ$, o'tmas $90^\\circ$ dan $180^\\circ$ gacha, yoyiq $=180^\\circ$.",
            'Сравниваем: острый $<90^\\circ$, прямой $=90^\\circ$, тупой — от $90^\\circ$ до $180^\\circ$, развёрнутый $=180^\\circ$.',
            'Compare: acute $<90^\\circ$, right $=90^\\circ$, obtuse between $90^\\circ$ and $180^\\circ$, straight $=180^\\circ$.',
          ),
          T(
            `$${a}^\\circ$ — ${{ acute: "o'tkir", obtuse: "o'tmas", right: "to'g'ri", straight: 'yoyiq' }[kind]} burchak.`,
            `$${a}^\\circ$ — ${{ acute: 'острый', obtuse: 'тупой', right: 'прямой', straight: 'развёрнутый' }[kind]} угол.`,
            `$${a}^\\circ$ is ${{ acute: 'an acute', obtuse: 'an obtuse', right: 'a right', straight: 'a straight' }[kind]} angle.`,
          ),
        ],
        [
          T(
            "Burchak turi uning $90^\\circ$ va $180^\\circ$ bilan solishtirilishiga bog'liq.",
            'Вид угла определяется сравнением с $90^\\circ$ и $180^\\circ$.',
            'The type of an angle depends on how it compares with $90^\\circ$ and $180^\\circ$.',
          ),
          T(
            `$${a}$ ni $90$ va $180$ bilan solishtiring.`,
            `Сравните $${a}$ с $90$ и $180$.`,
            `Compare $${a}$ with $90$ and $180$.`,
          ),
          T(
            `$${a}${a < 90 ? '<90' : a === 90 ? '=90' : a < 180 ? '>90' : '=180'}$`,
            `$${a}${a < 90 ? '<90' : a === 90 ? '=90' : a < 180 ? '>90' : '=180'}$`,
            `$${a}${a < 90 ? '<90' : a === 90 ? '=90' : a < 180 ? '>90' : '=180'}$`,
          ),
        ],
      );
    },
    hard: (r) => {
      const a = 5 * r.int(4, 20);
      const b = 5 * r.int(4, 32 - a / 5);
      const c = 180 - a - b;
      return num(
        T(
          `Uchburchakning ikki burchagi $${a}^\\circ$ va $${b}^\\circ$. Uchinchi burchagini toping (gradusda).`,
          `Два угла треугольника равны $${a}^\\circ$ и $${b}^\\circ$. Найдите третий угол (в градусах).`,
          `Two angles of a triangle are $${a}^\\circ$ and $${b}^\\circ$. Find the third angle (in degrees).`,
        ),
        c,
        [
          T(
            "Uchburchak burchaklari yig'indisi $180^\\circ$.",
            'Сумма углов треугольника $180^\\circ$.',
            'The angles of a triangle add up to $180^\\circ$.',
          ),
          S(`$180^\\circ-${a}^\\circ-${b}^\\circ=${c}^\\circ$`),
        ],
        [
          T(
            'Uchburchakning uchala burchagi birgalikda necha gradus?',
            'Сколько градусов в сумме трёх углов треугольника?',
            'How many degrees do all three angles make together?',
          ),
          T(
            "$180$ dan ma'lum burchaklarni ayiring.",
            'Из $180$ вычтите известные углы.',
            'Subtract the known angles from $180$.',
          ),
          S(`$180-${a + b}$`),
        ],
        `180-${a}-${b}`,
      );
    },
  },
};

export const primarySkills: SkillDef[] = [
  count10,
  compare,
  add10,
  sub10,
  numbers20,
  addSub20,
  shapes,
  length,
  numbers100,
  placeValue,
  addSub100,
  multMeaning,
  times25,
  time,
  perimeter,
  numbers1000,
  columnAddSub,
  timesTable,
  divRem,
  fractionIntro,
  areaRect,
  units,
  multiDigit,
  longMultDiv,
  speed,
  simpleEq,
  fractionOf,
  angles,
];
