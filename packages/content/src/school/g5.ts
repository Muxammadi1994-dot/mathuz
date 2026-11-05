import type { SkillDef } from '../gen/types';
import type { Rng } from '../gen/rng';
import { fmt, fracPlain, gcd } from '../gen/text';
import { mc, num, opt, T } from './kit';

/** Decimal for uz/ru (comma) and en (point). */
const dc = (x: number) => fmt(x).replace('.', '{,}');
const dp = (x: number) => fmt(x);
const fr = (a: number | string, b: number | string) => `\\frac{${a}}{${b}}`;
const pickN = (r: Rng, n: number, f: () => number, avoid: number[] = []): number[] => {
  const out: number[] = [];
  for (let i = 0; out.length < n && i < 500; i++) {
    const v = f();
    if (!out.includes(v) && !avoid.includes(v)) out.push(v);
  }
  return out;
};

const powers: SkillDef = {
  id: 'g5-powers',
  title: T('Sonning darajasi', 'Степень числа', 'Powers of a number'),
  theory: T(
    "Bir xil ko'paytuvchilar ko'paytmasi qisqa yoziladi: $\\underbrace{a\\cdot a\\cdots a}_{n\\ \\text{ta}}=a^n$. Bu yerda $a$ — daraja asosi, $n$ — daraja ko'rsatkichi. Masalan, $2^3=2\\cdot2\\cdot2=8$, $5^2=25$ («besh kvadrat»), $3^3=27$ («uch kub»). Har qanday son uchun $a^1=a$. Amallar tartibida darajaga ko'tarish ko'paytirish va qo'shishdan oldin bajariladi: $2+3^2=2+9=11$. Tipik xato: $2^3$ ni $2\\cdot3=6$ deb hisoblash — ko'rsatkich ko'paytuvchi emas, ko'paytuvchilar soni.",
    'Произведение одинаковых множителей записывают коротко: $\\underbrace{a\\cdot a\\cdots a}_{n}=a^n$. Здесь $a$ — основание степени, $n$ — показатель. Например, $2^3=2\\cdot2\\cdot2=8$, $5^2=25$ («пять в квадрате»), $3^3=27$ («три в кубе»). Для любого числа $a^1=a$. В порядке действий возведение в степень выполняется раньше умножения и сложения: $2+3^2=2+9=11$. Типичная ошибка: считать $2^3$ как $2\\cdot3=6$ — показатель не множитель, а число множителей.',
    'A product of equal factors is written briefly: $\\underbrace{a\\cdot a\\cdots a}_{n}=a^n$. Here $a$ is the base and $n$ is the exponent. For example, $2^3=2\\cdot2\\cdot2=8$, $5^2=25$ ("five squared"), $3^3=27$ ("three cubed"). For any number $a^1=a$. In the order of operations, powers come before multiplication and addition: $2+3^2=2+9=11$. Typical mistake: computing $2^3$ as $2\\cdot3=6$ — the exponent is not a factor, it counts the factors.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(2, 9);
      const n = a <= 3 ? r.int(2, 5) : r.int(2, 3);
      const v = a ** n;
      const prod = Array(n).fill(a).join('\\cdot ');
      return num(
        T(`Hisoblang: $${a}^{${n}}$`, `Вычислите: $${a}^{${n}}$`, `Compute $${a}^{${n}}$.`),
        v,
        [
          T(
            `$${a}^{${n}}$ — ${n} ta ${a} ning ko'paytmasi: $${prod}$`,
            `$${a}^{${n}}$ — произведение ${n} множителей ${a}: $${prod}$`,
            `$${a}^{${n}}$ is ${n} factors of ${a}: $${prod}$`,
          ),
          T(`$= ${v}$`, `$= ${v}$`, `$= ${v}$`),
        ],
        [
          T(
            "Ko'rsatkich nimani bildiradi?",
            'Что означает показатель?',
            'What does the exponent mean?',
          ),
          T(
            `${a} ni o'ziga ${n} marta ko'paytirib yozing.`,
            `Запишите ${a} множителем ${n} раз.`,
            `Write ${a} as a factor ${n} times.`,
          ),
          T(
            `$${prod}$ ni ketma-ket hisoblang.`,
            `Перемножьте по очереди: $${prod}$.`,
            `Multiply step by step: $${prod}$.`,
          ),
        ],
        `${a}**${n}`,
      );
    },
    medium: (r) => {
      const a = r.int(2, 6);
      const b = r.int(2, 9);
      const c = r.int(2, 5);
      const v = b + c * a ** 2;
      return mc(
        T(
          `Ifodaning qiymatini toping: $${b} + ${c}\\cdot ${a}^2$`,
          `Найдите значение выражения: $${b} + ${c}\\cdot ${a}^2$`,
          `Find the value of $${b} + ${c}\\cdot ${a}^2$.`,
        ),
        `$${v}$`,
        [(b + c * a) * a, (b + c) * a ** 2, b + (c * a) ** 2, b + c * 2 * a, v + a].map(
          (x) => `$${x}$`,
        ),
        [
          T(
            `Avval daraja: $${a}^2 = ${a * a}$`,
            `Сначала степень: $${a}^2 = ${a * a}$`,
            `Power first: $${a}^2 = ${a * a}$`,
          ),
          T(
            `Keyin ko'paytirish: $${c}\\cdot ${a * a} = ${c * a * a}$`,
            `Затем умножение: $${c}\\cdot ${a * a} = ${c * a * a}$`,
            `Then multiply: $${c}\\cdot ${a * a} = ${c * a * a}$`,
          ),
          T(
            `Oxirida qo'shish: $${b} + ${c * a * a} = ${v}$`,
            `В конце сложение: $${b} + ${c * a * a} = ${v}$`,
            `Finally add: $${b} + ${c * a * a} = ${v}$`,
          ),
        ],
        [
          T(
            'Amallar tartibini eslang.',
            'Вспомните порядок действий.',
            'Recall the order of operations.',
          ),
          T(
            "Daraja ko'paytirishdan oldin bajariladi.",
            'Степень выполняется раньше умножения.',
            'Powers come before multiplication.',
          ),
          T(
            `$${a}^2 = ${a * a}$, keyin $${c}\\cdot ${a * a}$.`,
            `$${a}^2 = ${a * a}$, затем $${c}\\cdot ${a * a}$.`,
            `$${a}^2 = ${a * a}$, then $${c}\\cdot ${a * a}$.`,
          ),
        ],
        `${b} + ${c}*${a}**2`,
        String(v),
      );
    },
    hard: (r) => {
      const a = r.int(2, 5);
      const n = r.int(2, 4);
      const k = r.int(2, 3);
      const v = (a ** n) ** k;
      // find x: (a^n)^k = a^x
      return num(
        T(
          `$(${a}^{${n}})^{${k}} = ${a}^x$ bo'lsa, $x$ ni toping.`,
          `Найдите $x$, если $(${a}^{${n}})^{${k}} = ${a}^x$.`,
          `If $(${a}^{${n}})^{${k}} = ${a}^x$, find $x$.`,
        ),
        n * k,
        [
          T(
            `$(${a}^{${n}})^{${k}}$ — ${k} ta $${a}^{${n}}$ ning ko'paytmasi, ya'ni ${k}·${n} ta ${a}.`,
            `$(${a}^{${n}})^{${k}}$ — ${k} множителей $${a}^{${n}}$, то есть ${k}·${n} множителей ${a}.`,
            `$(${a}^{${n}})^{${k}}$ is ${k} factors of $${a}^{${n}}$, i.e. ${k}·${n} factors of ${a}.`,
          ),
          T(
            `$x = ${n}\\cdot ${k} = ${n * k}$ (tekshirish: ikkalasi ham $${v}$).`,
            `$x = ${n}\\cdot ${k} = ${n * k}$ (проверка: обе части равны $${v}$).`,
            `$x = ${n}\\cdot ${k} = ${n * k}$ (check: both equal $${v}$).`,
          ),
        ],
        [
          T(
            'Qavs ichidagi darajani yoyib yozing.',
            'Распишите степень в скобках.',
            'Expand the power in brackets.',
          ),
          T(
            `Nechta ${a} ko'paytuvchi hosil bo'ladi?`,
            `Сколько множителей ${a} получится?`,
            `How many factors of ${a} do you get?`,
          ),
          T(
            `${k} guruh, har birida ${n} ta: $${k}\\cdot ${n}$.`,
            `${k} группы по ${n}: $${k}\\cdot ${n}$.`,
            `${k} groups of ${n}: $${k}\\cdot ${n}$.`,
          ),
        ],
        `log((${a}**${n})**${k}, ${a})`,
      );
    },
  },
};

const naturalOps: SkillDef = {
  id: 'g5-natural-ops',
  title: T(
    'Natural sonlar ustida amallar',
    'Действия с натуральными числами',
    'Operations with natural numbers',
  ),
  theory: T(
    "Natural sonlar ($1, 2, 3, \\dots$) ustida to'rt amal bajariladi: qo'shish, ayirish, ko'paytirish va bo'lish. Qo'shish va ko'paytirish o'rin almashtirish ($a+b=b+a$, $ab=ba$) va guruhlash qonunlariga bo'ysunadi, ko'paytirish qo'shishga nisbatan taqsimot qonuniga ega: $a(b+c)=ab+ac$. Bu qonunlar hisobni osonlashtiradi: $37\\cdot25\\cdot4=37\\cdot100=3700$. Ayirish qo'shish orqali tekshiriladi: $a-b=c$ bo'lsa, $c+b=a$. Qoldiqli bo'lishda $a=b\\cdot q+r$, bunda $0\\le r<b$; masalan, $47=6\\cdot7+5$. Tipik xato: bo'linmadagi nolni tushirib qoldirish — $3240:6=540$, $54$ emas. Har doim javobni teskari amal bilan tekshiring.",
    'Над натуральными числами ($1, 2, 3, \\dots$) выполняют четыре действия: сложение, вычитание, умножение и деление. Сложение и умножение подчиняются переместительному ($a+b=b+a$, $ab=ba$) и сочетательному законам, а умножение — распределительному закону: $a(b+c)=ab+ac$. Эти законы упрощают счёт: $37\\cdot25\\cdot4=37\\cdot100=3700$. Вычитание проверяют сложением: если $a-b=c$, то $c+b=a$. При делении с остатком $a=b\\cdot q+r$, где $0\\le r<b$; например, $47=6\\cdot7+5$. Типичная ошибка: потерять нуль в частном — $3240:6=540$, а не $54$. Всегда проверяйте ответ обратным действием.',
    'Four operations are performed on natural numbers ($1, 2, 3, \\dots$): addition, subtraction, multiplication and division. Addition and multiplication are commutative ($a+b=b+a$, $ab=ba$) and associative, and multiplication distributes over addition: $a(b+c)=ab+ac$. These laws make mental arithmetic easier: $37\\cdot25\\cdot4=37\\cdot100=3700$. Subtraction is checked by addition: if $a-b=c$ then $c+b=a$. In division with remainder $a=b\\cdot q+r$ with $0\\le r<b$; for example $47=6\\cdot7+5$. Typical mistake: dropping a zero in the quotient — $3240:6=540$, not $54$. Always check the answer with the inverse operation.',
  ),
  templates: {
    easy: (r) => {
      const op = r.pick(['+', '-', '*', ':'] as const);
      let a = 0;
      let b = 0;
      let v = 0;
      if (op === '+') {
        a = r.int(1000, 9999);
        b = r.int(100, 9999);
        v = a + b;
      } else if (op === '-') {
        a = r.int(5000, 9999);
        b = r.int(1000, a - 1);
        v = a - b;
      } else if (op === '*') {
        a = r.int(12, 99);
        b = r.int(11, 99);
        v = a * b;
      } else {
        v = r.int(12, 250);
        b = r.int(3, 19);
        a = v * b;
      }
      const sym = op === '*' ? '\\cdot' : op;
      const e = `${a} ${sym} ${b}`;
      const check =
        op === '+'
          ? `${v} - ${b} = ${a}`
          : op === '-'
            ? `${v} + ${b} = ${a}`
            : op === '*'
              ? `${v} : ${b} = ${a}`
              : `${v}\\cdot ${b} = ${a}`;
      const vs = op === ':' ? `${a}/${b}` : `${a} ${op} ${b}`;
      return num(
        T(`Hisoblang: $${e}$`, `Вычислите: $${e}$`, `Compute $${e}$.`),
        v,
        [
          T(
            `Ustun usulida xonama-xona hisoblaymiz: $${e} = ${v}$`,
            `Считаем столбиком по разрядам: $${e} = ${v}$`,
            `Work in columns, place by place: $${e} = ${v}$`,
          ),
          T(
            `Teskari amal bilan tekshiramiz: $${check}$`,
            `Проверяем обратным действием: $${check}$`,
            `Check with the inverse operation: $${check}$`,
          ),
        ],
        [
          T(
            `$${e}$ da qaysi amal bajariladi: ${op === '+' ? "qo'shish" : op === '-' ? 'ayirish' : op === '*' ? "ko'paytirish" : "bo'lish"}.`,
            `В $${e}$ нужно выполнить ${op === '+' ? 'сложение' : op === '-' ? 'вычитание' : op === '*' ? 'умножение' : 'деление'}.`,
            `The operation in $${e}$ is ${op === '+' ? 'addition' : op === '-' ? 'subtraction' : op === '*' ? 'multiplication' : 'division'}.`,
          ),
          op === '*'
            ? b % 10 === 0
              ? T(
                  `$${a}\\cdot ${b / 10}$ ni hisoblab, oxiriga bitta nol yozing.`,
                  `Вычислите $${a}\\cdot ${b / 10}$ и припишите один ноль.`,
                  `Compute $${a}\\cdot ${b / 10}$ and append one zero.`,
                )
              : T(
                  `Ikki qisman ko'paytma: $${a}\\cdot ${Math.floor(b / 10) * 10}$ va $${a}\\cdot ${b % 10}$.`,
                  `Два неполных произведения: $${a}\\cdot ${Math.floor(b / 10) * 10}$ и $${a}\\cdot ${b % 10}$.`,
                  `Two partial products: $${a}\\cdot ${Math.floor(b / 10) * 10}$ and $${a}\\cdot ${b % 10}$.`,
                )
            : op === ':'
              ? T(
                  `$${a}$ ni $${b}$ ga burchak usulida chapdan boshlab bo'ling.`,
                  `Делите $${a}$ на $${b}$ уголком, начиная слева.`,
                  `Divide $${a}$ by $${b}$ by long division, starting from the left.`,
                )
              : T(
                  `$${a}$ va $${b}$ ni xonalar bo'yicha ustun qilib yozing.`,
                  `Запишите $${a}$ и $${b}$ столбиком по разрядам.`,
                  `Write $${a}$ and $${b}$ in columns by place value.`,
                ),
          T(
            op === '+'
              ? `Birliklardan boshlang: $${a % 10}+${b % 10}$ — o'tkazishni unutmang.`
              : op === '-'
                ? `Birliklardan boshlang: $${a % 10}-${b % 10}$ — yetmasa, o'nlikdan qarz oling.`
                : op === '*'
                  ? `Natijani $${b}$ ga bo'lib tekshiring: $${a}$ chiqishi kerak.`
                  : `Natijani $${b}$ ga ko'paytirib tekshiring: $${a}$ chiqishi kerak.`,
            op === '+'
              ? `Начните с единиц: $${a % 10}+${b % 10}$ — не забудьте перенос.`
              : op === '-'
                ? `Начните с единиц: $${a % 10}-${b % 10}$ — если не хватает, займите десяток.`
                : op === '*'
                  ? `Проверьте делением результата на $${b}$: должно получиться $${a}$.`
                  : `Проверьте умножением результата на $${b}$: должно получиться $${a}$.`,
            op === '+'
              ? `Start with the ones: $${a % 10}+${b % 10}$ — remember carrying.`
              : op === '-'
                ? `Start with the ones: $${a % 10}-${b % 10}$ — borrow a ten if needed.`
                : op === '*'
                  ? `Check by dividing the result by $${b}$: you should get $${a}$.`
                  : `Check by multiplying the result by $${b}$: you should get $${a}$.`,
          ),
        ],
        vs,
      );
    },
    medium: (r) => {
      const n = r.int(3, 12);
      const p = r.int(12, 95) * 100;
      const total = n * p;
      const M = (Math.floor(total / 10000) + 1) * 10000;
      const v = M - total;
      return num(
        T(
          `Bitta daftar $${p}$ so'm turadi. Sardor $${n}$ ta daftar sotib olib, sotuvchiga $${M}$ so'm berdi. U qancha qaytim oladi?`,
          `Одна тетрадь стоит $${p}$ сумов. Сардор купил $${n}$ тетрадей и дал продавцу $${M}$ сумов. Сколько сдачи он получит?`,
          `One notebook costs $${p}$ soum. Sardor buys $${n}$ notebooks and pays $${M}$ soum. How much change does he get?`,
        ),
        v,
        [
          T(
            `Xarid narxi: $${n}\\cdot ${p} = ${total}$ so'm`,
            `Стоимость покупки: $${n}\\cdot ${p} = ${total}$ сумов`,
            `Cost of the purchase: $${n}\\cdot ${p} = ${total}$ soum`,
          ),
          T(
            `Qaytim: $${M} - ${total} = ${v}$ so'm`,
            `Сдача: $${M} - ${total} = ${v}$ сумов`,
            `Change: $${M} - ${total} = ${v}$ soum`,
          ),
        ],
        [
          T(
            'Avval hamma daftarlar qancha turishini toping.',
            'Сначала найдите стоимость всех тетрадей.',
            'First find the cost of all the notebooks.',
          ),
          T(
            `Buning uchun $${p}$ ni $${n}$ ga ko'paytiring.`,
            `Для этого умножьте $${p}$ на $${n}$.`,
            `Multiply $${p}$ by $${n}$.`,
          ),
          T(
            `Berilgan puldan xarid narxini ayiring: $${M} - \\dots$`,
            `Из данных денег вычтите стоимость: $${M} - \\dots$`,
            `Subtract the cost from the money paid: $${M} - \\dots$`,
          ),
        ],
        `${M} - ${n}*${p}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const b = r.int(6, 25);
        const q = r.int(12, 99);
        const rem = r.int(1, b - 1);
        const v = b * q + rem;
        return num(
          T(
            `Noma'lum sonni $${b}$ ga bo'lganda bo'linma $${q}$, qoldiq $${rem}$ chiqdi. Shu sonni toping.`,
            `При делении неизвестного числа на $${b}$ получили неполное частное $${q}$ и остаток $${rem}$. Найдите это число.`,
            `When an unknown number is divided by $${b}$, the quotient is $${q}$ and the remainder is $${rem}$. Find the number.`,
          ),
          v,
          [
            T(
              `Qoldiqli bo'lish formulasi: $a = b\\cdot q + r$`,
              `Формула деления с остатком: $a = b\\cdot q + r$`,
              `Division with remainder: $a = b\\cdot q + r$`,
            ),
            T(
              `$a = ${b}\\cdot ${q} + ${rem} = ${b * q} + ${rem} = ${v}$`,
              `$a = ${b}\\cdot ${q} + ${rem} = ${b * q} + ${rem} = ${v}$`,
              `$a = ${b}\\cdot ${q} + ${rem} = ${b * q} + ${rem} = ${v}$`,
            ),
          ],
          [
            T(
              "Bo'linuvchi, bo'luvchi, bo'linma va qoldiq qanday bog'langan?",
              'Как связаны делимое, делитель, частное и остаток?',
              'How are dividend, divisor, quotient and remainder related?',
            ),
            T(
              "Bo'linuvchi = bo'luvchi · bo'linma + qoldiq.",
              'Делимое = делитель · частное + остаток.',
              'Dividend = divisor · quotient + remainder.',
            ),
            T(
              `$${b}\\cdot ${q}$ ni hisoblab, $${rem}$ ni qo'shing.`,
              `Вычислите $${b}\\cdot ${q}$ и прибавьте $${rem}$.`,
              `Compute $${b}\\cdot ${q}$ and add $${rem}$.`,
            ),
          ],
          `${b}*${q} + ${rem}`,
        );
      }
      const c = r.int(3, 9);
      const s = r.int(21, 34);
      const k = r.pick([30, 40, 45, 50]);
      const tot = c * s;
      const v = Math.ceil(tot / k);
      const q = Math.floor(tot / k);
      return num(
        T(
          `Maktabda $${c}$ ta sinf bor, har birida $${s}$ tadan o'quvchi. Sayohat uchun $${k}$ o'rinli avtobuslar buyurtma qilinadi. Eng kamida nechta avtobus kerak?`,
          `В школе $${c}$ классов по $${s}$ учеников. Для экскурсии заказывают автобусы на $${k}$ мест. Какое наименьшее число автобусов нужно?`,
          `A school has $${c}$ classes with $${s}$ pupils each. Buses with $${k}$ seats are ordered for a trip. What is the least number of buses needed?`,
        ),
        v,
        [
          T(
            `Jami o'quvchilar: $${c}\\cdot ${s} = ${tot}$`,
            `Всего учеников: $${c}\\cdot ${s} = ${tot}$`,
            `Total pupils: $${c}\\cdot ${s} = ${tot}$`,
          ),
          T(
            `$${tot} : ${k} = ${q}$ (qoldiq $${tot - q * k}$). ${tot % k ? 'Qolganlar uchun yana bitta avtobus kerak' : "Qoldiq yo'q"}: $${v}$ ta.`,
            `$${tot} : ${k} = ${q}$ (остаток $${tot - q * k}$). ${tot % k ? 'Для оставшихся нужен ещё один автобус' : 'Остатка нет'}: $${v}$.`,
            `$${tot} : ${k} = ${q}$ (remainder $${tot - q * k}$). ${tot % k ? 'The rest need one more bus' : 'No remainder'}: $${v}$.`,
          ),
        ],
        [
          T(
            `Avval jami o'quvchilar sonini toping: $${c}\\cdot ${s}$.`,
            `Сначала найдите общее число учеников: $${c}\\cdot ${s}$.`,
            `First find the total number of pupils: $${c}\\cdot ${s}$.`,
          ),
          T(
            `Jami sonni $${k}$ ga qoldiqli bo'ling.`,
            `Разделите общее число на $${k}$ с остатком.`,
            `Divide the total by $${k}$ with remainder.`,
          ),
          T(
            "Qoldiq bo'lsa, o'quvchilarni qoldirib bo'lmaydi — yana bitta avtobus qo'shing.",
            'Если есть остаток, учеников не оставишь — добавьте ещё один автобус.',
            'If there is a remainder, nobody can stay behind — add one more bus.',
          ),
        ],
        `ceiling(Rational(${c}*${s}, ${k}))`,
      );
    },
  },
};

const orderOps: SkillDef = {
  id: 'g5-order-ops',
  title: T('Amallar tartibi', 'Порядок действий', 'Order of operations'),
  theory: T(
    "Ifodaning qiymatini topishda amallar qat'iy tartibda bajariladi: 1) qavs ichidagi amallar; 2) darajaga ko'tarish; 3) ko'paytirish va bo'lish — chapdan o'ngga, qaysi biri oldin kelsa; 4) qo'shish va ayirish — chapdan o'ngga. Masalan, $48:(2+6)\\cdot3-5$: avval qavs $2+6=8$, so'ng $48:8=6$, keyin $6\\cdot3=18$, oxirida $18-5=13$. Darajali misol: $2\\cdot3^2=2\\cdot9=18$, $36$ emas. Tipik xato: ko'paytirishni har doim bo'lishdan oldin bajarish — $48:8\\cdot3$ da $8\\cdot3=24$ ni hisoblab $48:24=2$ deb yozish noto'g'ri, chunki ular chapdan o'ngga bajariladi. Amallar ustiga ularning tartib raqamini yozib qo'yish xatolarni kamaytiradi.",
    'При вычислении значения выражения действия выполняют в строгом порядке: 1) действия в скобках; 2) возведение в степень; 3) умножение и деление — слева направо, в порядке записи; 4) сложение и вычитание — слева направо. Например, $48:(2+6)\\cdot3-5$: сначала скобки $2+6=8$, затем $48:8=6$, потом $6\\cdot3=18$, наконец $18-5=13$. Пример со степенью: $2\\cdot3^2=2\\cdot9=18$, а не $36$. Типичная ошибка: всегда умножать раньше деления — в $48:8\\cdot3$ вычислить $8\\cdot3=24$ и получить $48:24=2$ неверно, так как эти действия выполняются слева направо. Помогает надписать над знаками номера действий.',
    'Operations in an expression are done in a fixed order: 1) inside brackets; 2) powers; 3) multiplication and division — left to right, whichever comes first; 4) addition and subtraction — left to right. For example, $48:(2+6)\\cdot3-5$: brackets first $2+6=8$, then $48:8=6$, then $6\\cdot3=18$, finally $18-5=13$. With a power: $2\\cdot3^2=2\\cdot9=18$, not $36$. Typical mistake: always multiplying before dividing — in $48:8\\cdot3$ computing $8\\cdot3=24$ and getting $48:24=2$ is wrong, because these are done left to right. Numbering the operations above the signs before calculating helps avoid errors.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(10, 99);
      const b = r.int(2, 9);
      const c = r.int(2, 9);
      const d = r.int(1, a);
      const v = a + b * c - d;
      const e = `${a} + ${b}\\cdot ${c} - ${d}`;
      return num(
        T(`Hisoblang: $${e}$`, `Вычислите: $${e}$`, `Compute $${e}$.`),
        v,
        [
          T(
            `Avval ko'paytirish: $${b}\\cdot ${c} = ${b * c}$`,
            `Сначала умножение: $${b}\\cdot ${c} = ${b * c}$`,
            `Multiplication first: $${b}\\cdot ${c} = ${b * c}$`,
          ),
          T(
            `Chapdan o'ngga: $${a} + ${b * c} - ${d} = ${v}$`,
            `Слева направо: $${a} + ${b * c} - ${d} = ${v}$`,
            `Left to right: $${a} + ${b * c} - ${d} = ${v}$`,
          ),
        ],
        [
          T(
            'Qaysi amal birinchi bajariladi?',
            'Какое действие выполняется первым?',
            'Which operation comes first?',
          ),
          T(
            "Ko'paytirish qo'shish va ayirishdan oldin bajariladi.",
            'Умножение выполняется раньше сложения и вычитания.',
            'Multiplication comes before addition and subtraction.',
          ),
          T(
            `$${b}\\cdot ${c} = ${b * c}$, keyin $${a} + ${b * c} - ${d}$.`,
            `$${b}\\cdot ${c} = ${b * c}$, затем $${a} + ${b * c} - ${d}$.`,
            `$${b}\\cdot ${c} = ${b * c}$, then $${a} + ${b * c} - ${d}$.`,
          ),
        ],
        `${a} + ${b}*${c} - ${d}`,
      );
    },
    medium: (r) => {
      const a = r.int(2, 9);
      const b = r.int(2, 9);
      const c = r.int(2, 6);
      const e = r.int(2, 9);
      const k = r.int(2, 7);
      const d = e * k;
      const s = (a + b) * c;
      const v = s - k;
      const ex = `(${a} + ${b})\\cdot ${c} - ${d} : ${e}`;
      return mc(
        T(
          `Ifodaning qiymatini toping: $${ex}$`,
          `Найдите значение выражения: $${ex}$`,
          `Find the value of $${ex}$.`,
        ),
        `$${v}$`,
        [a + b * c - k, s - d, v + e, v - 1, v + 1, (a + b) * (c - k)].map((x) => `$${x}$`),
        [
          T(
            `Qavs: $${a} + ${b} = ${a + b}$; ko'paytirish: $${a + b}\\cdot ${c} = ${s}$`,
            `Скобки: $${a} + ${b} = ${a + b}$; умножение: $${a + b}\\cdot ${c} = ${s}$`,
            `Brackets: $${a} + ${b} = ${a + b}$; multiply: $${a + b}\\cdot ${c} = ${s}$`,
          ),
          T(
            `Bo'lish: $${d} : ${e} = ${k}$`,
            `Деление: $${d} : ${e} = ${k}$`,
            `Divide: $${d} : ${e} = ${k}$`,
          ),
          T(
            `Ayirish: $${s} - ${k} = ${v}$`,
            `Вычитание: $${s} - ${k} = ${v}$`,
            `Subtract: $${s} - ${k} = ${v}$`,
          ),
        ],
        [
          T('Qavsdan boshlang.', 'Начните со скобок.', 'Start with the brackets.'),
          T(
            "Keyin ko'paytirish va bo'lishni bajaring, ayirish oxirida.",
            'Затем умножение и деление, вычитание — в конце.',
            'Then multiply and divide; subtraction comes last.',
          ),
          T(
            `$${s}$ dan $${d} : ${e} = ${k}$ ni ayiring.`,
            `Из $${s}$ вычтите $${d} : ${e} = ${k}$.`,
            `Subtract $${d} : ${e} = ${k}$ from $${s}$.`,
          ),
        ],
        `(${a} + ${b})*${c} - Rational(${d}, ${e})`,
        String(v),
      );
    },
    hard: (r) => {
      const a = r.int(4, 12);
      const c = r.int(2, 9);
      const q = r.int(1, Math.min(20, Math.floor((a * a - 1) / c)));
      const b = a * a - c * q;
      const d = r.int(2, 9);
      const f = r.int(2, 9);
      const v = q + d * f;
      const ex = `(${a}^2 - ${b}) : ${c} + ${d}\\cdot ${f}`;
      return num(
        T(`Hisoblang: $${ex}$`, `Вычислите: $${ex}$`, `Compute $${ex}$.`),
        v,
        [
          T(
            `Qavs ichida avval daraja: $${a}^2 = ${a * a}$, so'ng $${a * a} - ${b} = ${a * a - b}$`,
            `В скобках сначала степень: $${a}^2 = ${a * a}$, затем $${a * a} - ${b} = ${a * a - b}$`,
            `Inside the brackets the power first: $${a}^2 = ${a * a}$, then $${a * a} - ${b} = ${a * a - b}$`,
          ),
          T(
            `$${a * a - b} : ${c} = ${q}$ va $${d}\\cdot ${f} = ${d * f}$`,
            `$${a * a - b} : ${c} = ${q}$ и $${d}\\cdot ${f} = ${d * f}$`,
            `$${a * a - b} : ${c} = ${q}$ and $${d}\\cdot ${f} = ${d * f}$`,
          ),
          T(`$${q} + ${d * f} = ${v}$`, `$${q} + ${d * f} = ${v}$`, `$${q} + ${d * f} = ${v}$`),
        ],
        [
          T(
            'Qavs ichidagi ifodadan boshlang; u yerda daraja bor.',
            'Начните с выражения в скобках; там есть степень.',
            'Start inside the brackets; there is a power there.',
          ),
          T(
            `$${a}^2 = ${a * a}$. Qavs natijasini $${c}$ ga bo'ling.`,
            `$${a}^2 = ${a * a}$. Результат скобок разделите на $${c}$.`,
            `$${a}^2 = ${a * a}$. Divide the bracket result by $${c}$.`,
          ),
          T(
            "Ko'paytirishni bajaring va ikki natijani qo'shing.",
            'Выполните умножение и сложите два результата.',
            'Do the multiplication and add the two results.',
          ),
        ],
        `(${a}**2 - ${b})/${c} + ${d}*${f}`,
      );
    },
  },
};

const numberRay: SkillDef = {
  id: 'g5-number-ray',
  title: T('Koordinata nuri', 'Координатный луч', 'The number ray'),
  theory: T(
    "Koordinata nuri — boshlanish nuqtasi $O$ ga $0$ soni mos keladigan, birlik kesma tanlangan va yo'nalishi strelka bilan ko'rsatilgan nur. Nurdagi har bir nuqtaga bitta son — uning koordinatasi mos keladi: $A(5)$ yozuvi «$A$ nuqtaning koordinatasi $5$» deb o'qiladi. O'ngdagi nuqtaning koordinatasi kattaroq. $A(a)$ va $B(b)$ nuqtalar orasidagi masofa $b-a$ ga teng ($b>a$): masalan, $A(3)$, $B(11)$ uchun $AB=8$. Bir bo'linma har doim $1$ ga teng bo'lishi shart emas: agar $0$ dan $20$ gacha $4$ ta teng bo'linma bo'lsa, bir bo'linma $20:4=5$ birlik. Kesma o'rtasining koordinatasi $\\frac{a+b}{2}$. Tipik xato: bo'linmalar (kesmalar) o'rniga chiziqchalarni sanash yoki bo'linma qiymatini $1$ deb olish.",
    'Координатный луч — луч, у которого началу $O$ соответствует число $0$, выбран единичный отрезок и направление показано стрелкой. Каждой точке луча соответствует число — её координата: запись $A(5)$ читается «точка $A$ с координатой $5$». У точки, лежащей правее, координата больше. Расстояние между точками $A(a)$ и $B(b)$ равно $b-a$ (при $b>a$): например, для $A(3)$, $B(11)$ получаем $AB=8$. Цена деления не обязательно равна $1$: если от $0$ до $20$ — $4$ равных деления, то одно деление равно $20:4=5$. Координата середины отрезка равна $\\frac{a+b}{2}$. Типичная ошибка: считать штрихи вместо промежутков или принимать цену деления за $1$.',
    'A number ray is a ray whose starting point $O$ corresponds to $0$, with a chosen unit length and a direction shown by an arrow. Each point on the ray corresponds to a number, its coordinate: $A(5)$ reads "point $A$ with coordinate $5$". A point further right has a greater coordinate. The distance between $A(a)$ and $B(b)$ is $b-a$ (for $b>a$): for $A(3)$, $B(11)$ we get $AB=8$. One division need not equal $1$: if there are $4$ equal divisions from $0$ to $20$, one division is $20:4=5$ units. The midpoint of a segment has coordinate $\\frac{a+b}{2}$. Typical mistake: counting tick marks instead of gaps, or assuming each division is worth $1$.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(0, 60);
      const d = r.int(3, 40);
      if (r.int(0, 1) === 0) {
        const b = a + d;
        return num(
          T(
            `Koordinata nurida $A(${a})$ va $B(${b})$ nuqtalar berilgan. $AB$ kesma uzunligini toping.`,
            `На координатном луче даны точки $A(${a})$ и $B(${b})$. Найдите длину отрезка $AB$.`,
            `Points $A(${a})$ and $B(${b})$ lie on a number ray. Find the length of $AB$.`,
          ),
          d,
          [
            T(
              'Masofa = katta koordinata − kichik koordinata.',
              'Расстояние = большая координата − меньшая.',
              'Distance = larger coordinate − smaller coordinate.',
            ),
            T(
              `$AB = ${b} - ${a} = ${d}$`,
              `$AB = ${b} - ${a} = ${d}$`,
              `$AB = ${b} - ${a} = ${d}$`,
            ),
          ],
          [
            T("Qaysi nuqta o'ngroqda?", 'Какая точка правее?', 'Which point is further right?'),
            T(
              'Koordinatalar ayirmasini oling.',
              'Возьмите разность координат.',
              'Take the difference of the coordinates.',
            ),
            T(`$${b} - ${a}$ ni hisoblang.`, `Вычислите $${b} - ${a}$.`, `Compute $${b} - ${a}$.`),
          ],
          `${b} - ${a}`,
        );
      }
      const b = a + d + r.int(1, 20);
      return num(
        T(
          `$A(${b})$ nuqtadan chapga $${d}$ birlik masofada $C$ nuqta olindi. $C$ ning koordinatasini toping.`,
          `От точки $A(${b})$ влево на $${d}$ единиц отложили точку $C$. Найдите координату $C$.`,
          `Point $C$ is $${d}$ units to the left of $A(${b})$. Find the coordinate of $C$.`,
        ),
        b - d,
        [
          T(
            'Chapga siljish koordinatani kamaytiradi.',
            'Сдвиг влево уменьшает координату.',
            'Moving left decreases the coordinate.',
          ),
          T(`$${b} - ${d} = ${b - d}$`, `$${b} - ${d} = ${b - d}$`, `$${b} - ${d} = ${b - d}$`),
        ],
        [
          T(
            'Chapda sonlar katta yoki kichikmi?',
            'Левее числа больше или меньше?',
            'Are numbers to the left larger or smaller?',
          ),
          T(
            `Koordinatadan $${d}$ ni ayirish kerak.`,
            `Из координаты нужно вычесть $${d}$.`,
            `Subtract $${d}$ from the coordinate.`,
          ),
          T(`$${b} - ${d}$ ni hisoblang.`, `Вычислите $${b} - ${d}$.`, `Compute $${b} - ${d}$.`),
        ],
        `${b} - ${d}`,
      );
    },
    medium: (r) => {
      const s = r.pick([2, 3, 5, 10, 25, 50]);
      const n = r.int(4, 10);
      const N = s * n;
      const k = r.int(2, 3 * n);
      const v = k * s;
      return num(
        T(
          `Koordinata nurida $0$ dan $${N}$ gacha bo'lgan kesma $${n}$ ta teng bo'linmaga ajratilgan. $A$ nuqta $O$ dan $${k}$-chiziqchada turibdi. $A$ ning koordinatasini toping.`,
          `На координатном луче отрезок от $0$ до $${N}$ разбит на $${n}$ равных делений. Точка $A$ стоит на $${k}$-м штрихе от $O$. Найдите координату $A$.`,
          `On a number ray the segment from $0$ to $${N}$ is split into $${n}$ equal divisions. Point $A$ is at the $${k}$th tick from $O$. Find the coordinate of $A$.`,
        ),
        v,
        [
          T(
            `Bir bo'linma qiymati: $${N} : ${n} = ${s}$`,
            `Цена деления: $${N} : ${n} = ${s}$`,
            `One division is worth $${N} : ${n} = ${s}$`,
          ),
          T(
            `$A$: $${k}\\cdot ${s} = ${v}$`,
            `$A$: $${k}\\cdot ${s} = ${v}$`,
            `$A$: $${k}\\cdot ${s} = ${v}$`,
          ),
        ],
        [
          T(
            "Bir bo'linma necha birlikka teng?",
            'Чему равно одно деление?',
            'How much is one division worth?',
          ),
          T(
            `$${N}$ ni $${n}$ ga bo'ling.`,
            `Разделите $${N}$ на $${n}$.`,
            `Divide $${N}$ by $${n}$.`,
          ),
          T(
            `Bo'linma qiymatini $${k}$ ga ko'paytiring.`,
            `Умножьте цену деления на $${k}$.`,
            `Multiply the division value by $${k}$.`,
          ),
        ],
        `Rational(${N}, ${n})*${k}`,
      );
    },
    hard: (r) => {
      const a = r.int(2, 80);
      const h = r.int(3, 40);
      const b = a + 2 * h;
      const m = a + h;
      if (r.int(0, 1) === 0) {
        return num(
          T(
            `$A(${a})$ va $B(${b})$ berilgan. $AB$ kesma o'rtasi $M$ ning koordinatasini toping.`,
            `Даны $A(${a})$ и $B(${b})$. Найдите координату середины $M$ отрезка $AB$.`,
            `Given $A(${a})$ and $B(${b})$, find the coordinate of the midpoint $M$ of $AB$.`,
          ),
          m,
          [
            T(
              `$AB = ${b} - ${a} = ${2 * h}$, yarmi $${h}$`,
              `$AB = ${b} - ${a} = ${2 * h}$, половина $${h}$`,
              `$AB = ${b} - ${a} = ${2 * h}$, half is $${h}$`,
            ),
            T(
              `$M = ${a} + ${h} = ${m}$ (yoki $\\frac{${a}+${b}}{2}$)`,
              `$M = ${a} + ${h} = ${m}$ (или $\\frac{${a}+${b}}{2}$)`,
              `$M = ${a} + ${h} = ${m}$ (or $\\frac{${a}+${b}}{2}$)`,
            ),
          ],
          [
            T(
              'Avval $AB$ uzunligini toping.',
              'Сначала найдите длину $AB$.',
              'First find the length of $AB$.',
            ),
            T(
              "O'rta nuqta $A$ dan yarim uzunlikda.",
              'Середина отстоит от $A$ на половину длины.',
              'The midpoint is half the length away from $A$.',
            ),
            T(
              `$${a} + (${b} - ${a}) : 2$`,
              `$${a} + (${b} - ${a}) : 2$`,
              `$${a} + (${b} - ${a}) : 2$`,
            ),
          ],
          `Rational(${a} + ${b}, 2)`,
        );
      }
      return num(
        T(
          `$M(${m})$ nuqta $AB$ kesmaning o'rtasi, $A(${a})$. $B$ nuqtaning koordinatasini toping.`,
          `Точка $M(${m})$ — середина отрезка $AB$, $A(${a})$. Найдите координату точки $B$.`,
          `$M(${m})$ is the midpoint of $AB$ and $A(${a})$. Find the coordinate of $B$.`,
        ),
        b,
        [
          T(
            `$AM = ${m} - ${a} = ${h}$, demak $MB = ${h}$ ham`,
            `$AM = ${m} - ${a} = ${h}$, значит и $MB = ${h}$`,
            `$AM = ${m} - ${a} = ${h}$, so $MB = ${h}$ too`,
          ),
          T(`$B = ${m} + ${h} = ${b}$`, `$B = ${m} + ${h} = ${b}$`, `$B = ${m} + ${h} = ${b}$`),
        ],
        [
          T(
            "O'rta nuqta kesmani qanday bo'ladi?",
            'Как середина делит отрезок?',
            'How does the midpoint split the segment?',
          ),
          T(
            '$AM = MB$. Avval $AM$ ni toping.',
            '$AM = MB$. Сначала найдите $AM$.',
            '$AM = MB$. Find $AM$ first.',
          ),
          T(
            `$M$ dan o'ngga yana $${h}$ birlik.`,
            `От $M$ вправо ещё $${h}$ единиц.`,
            `Go $${h}$ more units right from $M$.`,
          ),
        ],
        `2*${m} - ${a}`,
      );
    },
  },
};

const divisibility: SkillDef = {
  id: 'g5-divisibility',
  title: T("Bo'linish belgilari", 'Признаки делимости', 'Divisibility rules'),
  theory: T(
    "Bo'linish belgilari sonni bo'lmasdan turib qoldiqsiz bo'linishini aniqlashga yordam beradi. $2$ ga: oxirgi raqam juft ($0,2,4,6,8$). $5$ ga: oxirgi raqam $0$ yoki $5$. $10$ ga: oxirgi raqam $0$. $4$ ga: oxirgi ikki raqamdan tuzilgan son $4$ ga bo'linadi. $3$ ga: raqamlar yig'indisi $3$ ga bo'linadi. $9$ ga: raqamlar yig'indisi $9$ ga bo'linadi. $6$ ga: son ham $2$ ga, ham $3$ ga bo'linadi. Misol: $4572$ — raqamlar yig'indisi $4+5+7+2=18$, demak u $9$ ga va $3$ ga bo'linadi; oxirgi raqam $2$ — juft, demak $2$ ga va $6$ ga ham bo'linadi; $72$ ham $4$ ga bo'linadi. Tipik xato: $3$ ga bo'linishni oxirgi raqamga qarab aniqlash ($13$ — $3$ bilan tugaydi, lekin $3$ ga bo'linmaydi).",
    'Признаки делимости позволяют узнать, делится ли число нацело, не выполняя деления. На $2$: последняя цифра чётная ($0,2,4,6,8$). На $5$: последняя цифра $0$ или $5$. На $10$: последняя цифра $0$. На $4$: число из двух последних цифр делится на $4$. На $3$: сумма цифр делится на $3$. На $9$: сумма цифр делится на $9$. На $6$: число делится и на $2$, и на $3$. Пример: $4572$ — сумма цифр $4+5+7+2=18$, значит, число делится на $9$ и на $3$; последняя цифра $2$ чётная — делится на $2$ и на $6$; $72$ делится на $4$. Типичная ошибка: судить о делимости на $3$ по последней цифре ($13$ оканчивается на $3$, но на $3$ не делится).',
    'Divisibility rules tell whether a number divides evenly without doing the division. By $2$: the last digit is even ($0,2,4,6,8$). By $5$: the last digit is $0$ or $5$. By $10$: the last digit is $0$. By $4$: the number formed by the last two digits is divisible by $4$. By $3$: the digit sum is divisible by $3$. By $9$: the digit sum is divisible by $9$. By $6$: divisible by both $2$ and $3$. Example: $4572$ has digit sum $4+5+7+2=18$, so it is divisible by $9$ and $3$; its last digit $2$ is even, so it is divisible by $2$ and $6$; $72$ is divisible by $4$. Typical mistake: judging divisibility by $3$ from the last digit ($13$ ends in $3$ but is not divisible by $3$).',
  ),
  templates: {
    easy: (r) => {
      const k = r.pick([3, 4, 5, 6, 9]);
      const c = k * r.int(Math.ceil(100 / k), Math.floor(9999 / k));
      const ds = pickN(r, 3, () => k * r.int(12, Math.floor(9999 / k)) + r.int(1, k - 1));
      const list = r.shuffle([c, ...ds]).join(';\\ ');
      const rule: Record<number, [string, string, string]> = {
        3: [
          "raqamlar yig'indisi $3$ ga bo'linadi",
          'сумма цифр делится на $3$',
          'the digit sum is divisible by $3$',
        ],
        4: [
          "oxirgi ikki raqamdan tuzilgan son $4$ ga bo'linadi",
          'число из двух последних цифр делится на $4$',
          'the last two digits form a multiple of $4$',
        ],
        5: [
          'oxirgi raqam $0$ yoki $5$',
          'последняя цифра $0$ или $5$',
          'the last digit is $0$ or $5$',
        ],
        6: [
          "son juft va raqamlar yig'indisi $3$ ga bo'linadi",
          'число чётное и сумма цифр делится на $3$',
          'the number is even and its digit sum is divisible by $3$',
        ],
        9: [
          "raqamlar yig'indisi $9$ ga bo'linadi",
          'сумма цифр делится на $9$',
          'the digit sum is divisible by $9$',
        ],
      };
      const [ru0, ru1, ru2] = rule[k]!;
      return mc(
        T(
          `$${list}$ sonlaridan qaysi biri $${k}$ ga qoldiqsiz bo'linadi?`,
          `Какое из чисел $${list}$ делится на $${k}$ без остатка?`,
          `Which of the numbers $${list}$ is divisible by $${k}$?`,
        ),
        `$${c}$`,
        ds.map((x) => `$${x}$`),
        [
          T(
            `$${k}$ ga bo'linish belgisi: ${ru0}.`,
            `Признак делимости на $${k}$: ${ru1}.`,
            `Rule for $${k}$: ${ru2}.`,
          ),
          T(
            `Faqat $${c}$ bu shartni qanoatlantiradi: $${c} = ${k}\\cdot ${c / k}$`,
            `Условию удовлетворяет только $${c}$: $${c} = ${k}\\cdot ${c / k}$`,
            `Only $${c}$ satisfies it: $${c} = ${k}\\cdot ${c / k}$`,
          ),
        ],
        [
          T(
            `$${k}$ ga bo'linish belgisini eslang.`,
            `Вспомните признак делимости на $${k}$.`,
            `Recall the divisibility rule for $${k}$.`,
          ),
          T(`Belgi: ${ru0}.`, `Признак: ${ru1}.`, `Rule: ${ru2}.`),
          T(
            `$${list}$ sonlarining har birini belgi bo'yicha tekshiring.`,
            `Проверьте по признаку каждое из чисел $${list}$.`,
            `Test each of $${list}$ against the rule.`,
          ),
        ],
        `${c} + ${c} - ${k}*floor(Rational(${c}, ${k}))`,
        String(c),
      );
    },
    medium: (r) => {
      const k = r.pick([3, 9]);
      const d1 = r.int(1, 9);
      const d3 = r.int(0, 9);
      const d4 = r.int(0, 9);
      const s = d1 + d3 + d4;
      const x = (k - (s % k)) % k;
      const pattern = `${d1}\\square${d3}${d4}`;
      return num(
        T(
          `$${pattern}$ sonida $\\square$ o'rniga qanday eng kichik raqam qo'yilsa, son $${k}$ ga bo'linadi?`,
          `Какую наименьшую цифру нужно поставить вместо $\\square$ в числе $${pattern}$, чтобы оно делилось на $${k}$?`,
          `What is the smallest digit that can replace $\\square$ in $${pattern}$ so that the number is divisible by $${k}$?`,
        ),
        x,
        [
          T(
            `Ma'lum raqamlar yig'indisi: $${d1}+${d3}+${d4} = ${s}$`,
            `Сумма известных цифр: $${d1}+${d3}+${d4} = ${s}$`,
            `Sum of the known digits: $${d1}+${d3}+${d4} = ${s}$`,
          ),
          T(
            `$${s} + \\square$ son $${k}$ ga bo'linishi kerak; eng kichigi $\\square = ${x}$ ($${s + x}$)`,
            `$${s} + \\square$ должно делиться на $${k}$; наименьшая цифра $\\square = ${x}$ ($${s + x}$)`,
            `$${s} + \\square$ must be a multiple of $${k}$; the smallest digit is $\\square = ${x}$ ($${s + x}$)`,
          ),
        ],
        [
          T(
            `$${k}$ ga bo'linish belgisi raqamlar yig'indisiga bog'liq.`,
            `Признак делимости на $${k}$ связан с суммой цифр.`,
            `The rule for $${k}$ uses the digit sum.`,
          ),
          T("Ma'lum raqamlarni qo'shing.", 'Сложите известные цифры.', 'Add the known digits.'),
          T(
            `$${s}$ dan keyingi eng yaqin $${k}$ ga karrali sonni toping.`,
            `Найдите ближайшее число, кратное $${k}$, не меньше $${s}$.`,
            `Find the nearest multiple of $${k}$ that is at least $${s}$.`,
          ),
        ],
        `${k}*ceiling(Rational(${d1}+${d3}+${d4}, ${k})) - (${d1}+${d3}+${d4})`,
      );
    },
    hard: (r) => {
      // None of these divides 1000 or 999, so "next multiple" is always a real step.
      const k = r.pick([12, 15, 18, 24, 35, 36, 45, 14, 16]);
      if (r.int(0, 1) === 0) {
        const q = Math.floor(1000 / k);
        const rem = 1000 - q * k;
        const v = k * Math.ceil(1000 / k);
        return num(
          T(
            `$${k}$ ga bo'linadigan eng kichik to'rt xonali sonni toping.`,
            `Найдите наименьшее четырёхзначное число, делящееся на $${k}$.`,
            `Find the smallest four-digit number divisible by $${k}$.`,
          ),
          v,
          [
            T(
              `Eng kichik to'rt xonali son $1000$. $1000 : ${k} = ${q}$ (qoldiq $${rem}$)`,
              `Наименьшее четырёхзначное число $1000$. $1000 : ${k} = ${q}$ (остаток $${rem}$)`,
              `The smallest four-digit number is $1000$. $1000 : ${k} = ${q}$ (remainder $${rem}$)`,
            ),
            T(
              rem
                ? `Keyingi karrali: $${k}\\cdot ${q + 1} = ${v}$`
                : `$1000$ o'zi bo'linadi: $${v}$`,
              rem
                ? `Следующее кратное: $${k}\\cdot ${q + 1} = ${v}$`
                : `$1000$ делится само: $${v}$`,
              rem ? `Next multiple: $${k}\\cdot ${q + 1} = ${v}$` : `$1000$ itself works: $${v}$`,
            ),
          ],
          [
            T(
              "Eng kichik to'rt xonali son qaysi?",
              'Какое наименьшее четырёхзначное число?',
              'What is the smallest four-digit number?',
            ),
            T(
              `$1000$ ni $${k}$ ga qoldiqli bo'ling.`,
              `Разделите $1000$ на $${k}$ с остатком.`,
              `Divide $1000$ by $${k}$ with remainder.`,
            ),
            T(
              "Bo'linmani bittaga oshirib, $" + k + "$ ga ko'paytiring.",
              'Увеличьте частное на один и умножьте на $' + k + '$.',
              'Increase the quotient by one and multiply by $' + k + '$.',
            ),
          ],
          `${k}*ceiling(Rational(1000, ${k}))`,
        );
      }
      const q = Math.floor(999 / k);
      const v = k * q;
      return num(
        T(
          `$${k}$ ga bo'linadigan eng katta uch xonali sonni toping.`,
          `Найдите наибольшее трёхзначное число, делящееся на $${k}$.`,
          `Find the largest three-digit number divisible by $${k}$.`,
        ),
        v,
        [
          T(
            `Eng katta uch xonali son $999$. $999 : ${k} = ${q}$ (qoldiq $${999 - v}$)`,
            `Наибольшее трёхзначное число $999$. $999 : ${k} = ${q}$ (остаток $${999 - v}$)`,
            `The largest three-digit number is $999$. $999 : ${k} = ${q}$ (remainder $${999 - v}$)`,
          ),
          T(`$${k}\\cdot ${q} = ${v}$`, `$${k}\\cdot ${q} = ${v}$`, `$${k}\\cdot ${q} = ${v}$`),
        ],
        [
          T(
            'Eng katta uch xonali son qaysi?',
            'Какое наибольшее трёхзначное число?',
            'What is the largest three-digit number?',
          ),
          T(
            `$999$ ni $${k}$ ga qoldiqli bo'ling.`,
            `Разделите $999$ на $${k}$ с остатком.`,
            `Divide $999$ by $${k}$ with remainder.`,
          ),
          T(
            `$999$ dan qoldiqni ayiring.`,
            `Вычтите остаток из $999$.`,
            `Subtract the remainder from $999$.`,
          ),
        ],
        `${k}*floor(Rational(999, ${k}))`,
      );
    },
  },
};

const PRIMES = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
const TRICKY = [
  21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93, 99, 15, 25, 35, 45, 55, 65, 85, 95, 1, 9,
];
const factorText = (fs: [number, number][]) =>
  fs.map(([p, e]) => (e > 1 ? `${p}^{${e}}` : `${p}`)).join('\\cdot ');

const primes: SkillDef = {
  id: 'g5-primes',
  title: T('Tub va murakkab sonlar', 'Простые и составные числа', 'Prime and composite numbers'),
  theory: T(
    "Faqat ikkita bo'luvchiga — $1$ ga va o'ziga — ega natural son tub son deyiladi: $2, 3, 5, 7, 11, 13, \\dots$. Ikkitadan ortiq bo'luvchisi bor son murakkab son: $12$ ning bo'luvchilari $1,2,3,4,6,12$. $1$ soni na tub, na murakkab. $2$ — yagona juft tub son. Har qanday murakkab sonni tub ko'paytuvchilarga yagona usulda yoyish mumkin: $360=2^3\\cdot3^2\\cdot5$. Buning uchun sonni ketma-ket eng kichik tub bo'luvchilarga bo'lamiz: $360:2=180$, $180:2=90$, $90:2=45$, $45:3=15$, $15:3=5$. Sonning tubligini tekshirishda uni $\\sqrt{n}$ gacha bo'lgan tub sonlarga bo'lib ko'rish yetarli. Tipik xato: $51$ yoki $91$ ni tub deb o'ylash — aslida $51=3\\cdot17$, $91=7\\cdot13$; shuningdek $1$ ni tub deb hisoblash.",
    'Натуральное число, имеющее ровно два делителя — $1$ и само себя, называется простым: $2, 3, 5, 7, 11, 13, \\dots$. Число, у которого больше двух делителей, — составное: делители $12$ — это $1,2,3,4,6,12$. Число $1$ ни простое, ни составное. $2$ — единственное чётное простое число. Любое составное число единственным образом раскладывается на простые множители: $360=2^3\\cdot3^2\\cdot5$. Для этого делим число последовательно на наименьшие простые делители: $360:2=180$, $180:2=90$, $90:2=45$, $45:3=15$, $15:3=5$. Чтобы проверить простоту числа $n$, достаточно делить его на простые числа до $\\sqrt{n}$. Типичная ошибка: считать простыми $51$ или $91$ — на самом деле $51=3\\cdot17$, $91=7\\cdot13$; а также считать простым число $1$.',
    'A natural number with exactly two divisors, $1$ and itself, is prime: $2, 3, 5, 7, 11, 13, \\dots$. A number with more than two divisors is composite: the divisors of $12$ are $1,2,3,4,6,12$. The number $1$ is neither prime nor composite. $2$ is the only even prime. Every composite number factors into primes in exactly one way: $360=2^3\\cdot3^2\\cdot5$. To find it, divide repeatedly by the smallest prime divisor: $360:2=180$, $180:2=90$, $90:2=45$, $45:3=15$, $15:3=5$. To test whether $n$ is prime it is enough to try prime divisors up to $\\sqrt{n}$. Typical mistake: thinking $51$ or $91$ is prime — in fact $51=3\\cdot17$ and $91=7\\cdot13$; or calling $1$ a prime.',
  ),
  templates: {
    easy: (r) => {
      const p = r.pick(PRIMES);
      const ds = r.shuffle(TRICKY).slice(0, 3);
      const list = r.shuffle([p, ...ds]).join(';\\ ');
      const why = ds.map((d) =>
        d === 1
          ? '1'
          : (() => {
              const f = [3, 5, 7, 2].find((q) => d % q === 0 && d !== q)!;
              return `${d}=${f}\\cdot ${d / f}`;
            })(),
      );
      const whyL = (l: 'uz' | 'ru' | 'en') =>
        ds
          .slice(0, 2)
          .map((d, i) =>
            d === 1
              ? l === 'uz'
                ? "$1$ tub emas (bo'luvchisi bitta)"
                : l === 'ru'
                  ? '$1$ не простое (один делитель)'
                  : '$1$ is not prime (one divisor)'
              : `$${why[i]}$`,
          )
          .join(', ');
      return mc(
        T(
          `$${list}$ sonlaridan qaysi biri tub son?`,
          `Какое из чисел $${list}$ простое?`,
          `Which of the numbers $${list}$ is prime?`,
        ),
        `$${p}$`,
        ds.map((x) => `$${x}$`),
        [
          T(
            `Qolganlari tub emas: $${why.join(',\\ ')}$ ($1$ esa tub ham, murakkab ham emas).`,
            `Остальные не простые: $${why.join(',\\ ')}$ ($1$ не простое и не составное).`,
            `The others are not prime: $${why.join(',\\ ')}$ ($1$ is neither prime nor composite).`,
          ),
          T(
            `$${p}$ ning bo'luvchilari faqat $1$ va $${p}$ — tub son.`,
            `У $${p}$ только делители $1$ и $${p}$ — простое число.`,
            `$${p}$ has only the divisors $1$ and $${p}$ — it is prime.`,
          ),
        ],
        [
          T(
            `Tub sonning faqat ikkita bo'luvchisi bor. $${list}$ ning har birini $2, 3, 5, 7$ ga bo'linishga tekshiring.`,
            `У простого числа ровно два делителя. Проверьте каждое из чисел $${list}$ на делимость на $2, 3, 5, 7$.`,
            `A prime has exactly two divisors. Test each of $${list}$ for divisibility by $2, 3, 5, 7$.`,
          ),
          T(
            `Belgilar: oxirgi raqam juft — $2$ ga, $0$ yoki $5$ — $5$ ga, raqamlar yig'indisi $3$ ga bo'linsa — $3$ ga bo'linadi; $7$ ni alohida tekshiring. $${list}$ dan qaysi biri hech biriga bo'linmaydi?`,
            `Признаки: последняя цифра чётная — делится на $2$, $0$ или $5$ — на $5$, сумма цифр кратна $3$ — на $3$; $7$ проверьте отдельно. Какое из $${list}$ не делится ни на одно из них?`,
            `Tests: an even last digit means $2$, a last digit $0$ or $5$ means $5$, a digit sum divisible by $3$ means $3$; check $7$ separately. Which of $${list}$ passes none of them?`,
          ),
          T(
            `Masalan: ${whyL('uz')} — qolganini tekshiring.`,
            `Например: ${whyL('ru')} — проверьте остальные.`,
            `For example: ${whyL('en')} — check the rest.`,
          ),
        ],
      );
    },
    medium: (r) => {
      const ps = r
        .shuffle([2, 3, 5, 7, 11, 13])
        .slice(0, 3)
        .sort((a, b) => a - b);
      const fs: [number, number][] = ps.map((p, i) => [
        p,
        i === 2 ? 1 : p <= 3 ? r.int(1, 3) : r.int(1, 2),
      ]);
      const n = fs.reduce((acc, [p, e]) => acc * p ** e, 1);
      const big = ps[2]!;
      return num(
        T(
          `$${n}$ sonini tub ko'paytuvchilarga ajrating va uning eng katta tub bo'luvchisini toping.`,
          `Разложите число $${n}$ на простые множители и найдите его наибольший простой делитель.`,
          `Factor $${n}$ into primes and find its largest prime divisor.`,
        ),
        big,
        [
          T(
            `Eng kichik tub sonlarga ketma-ket bo'lamiz: $${n} = ${factorText(fs)}$`,
            `Делим последовательно на наименьшие простые: $${n} = ${factorText(fs)}$`,
            `Divide repeatedly by the smallest primes: $${n} = ${factorText(fs)}$`,
          ),
          T(
            `Tub bo'luvchilar: $${ps.join(', ')}$; eng kattasi $${big}$`,
            `Простые делители: $${ps.join(', ')}$; наибольший $${big}$`,
            `Prime divisors: $${ps.join(', ')}$; the largest is $${big}$`,
          ),
        ],
        [
          T(
            `$${n}$ juftmi? $2$ dan boshlab bo'lib ko'ring.`,
            `Чётно ли $${n}$? Начните делить с $2$.`,
            `Is $${n}$ even? Start dividing by $2$.`,
          ),
          T(
            "Har safar bo'linadigan eng kichik tub sonni tanlang.",
            'Каждый раз выбирайте наименьшее простое, на которое делится.',
            'Each time pick the smallest prime that divides.',
          ),
          T(
            'Oxirida qolgan tub son — javobga nomzod.',
            'Последнее оставшееся простое — кандидат в ответ.',
            'The last prime left is the candidate answer.',
          ),
        ],
        `Max(${ps.join(', ')})`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const p = r.pick(PRIMES);
        const N = p + 2;
        return num(
          T(
            `Ikki tub sonning yig'indisi $${N}$ ga teng. Ulardan kattasini toping.`,
            `Сумма двух простых чисел равна $${N}$. Найдите большее из них.`,
            `The sum of two prime numbers is $${N}$. Find the larger one.`,
          ),
          p,
          [
            T(
              `$${N}$ — toq son. Ikki toq sonning yig'indisi juft, demak qo'shiluvchilardan biri juft tub son $2$.`,
              `$${N}$ — нечётное. Сумма двух нечётных чётна, значит, одно слагаемое — чётное простое $2$.`,
              `$${N}$ is odd. The sum of two odd numbers is even, so one addend must be the even prime $2$.`,
            ),
            T(
              `Ikkinchisi: $${N} - 2 = ${p}$ — tub son.`,
              `Второе: $${N} - 2 = ${p}$ — простое.`,
              `The other: $${N} - 2 = ${p}$, which is prime.`,
            ),
          ],
          [
            T(`$${N}$ juftmi yoki toqmi?`, `$${N}$ чётное или нечётное?`, `Is $${N}$ even or odd?`),
            T(
              "Toq yig'indi uchun bitta qo'shiluvchi juft bo'lishi kerak.",
              'Для нечётной суммы одно слагаемое должно быть чётным.',
              'An odd sum needs one even addend.',
            ),
            T(
              'Yagona juft tub son qaysi?',
              'Какое единственное чётное простое число?',
              'What is the only even prime?',
            ),
          ],
          `${N} - 2`,
        );
      }
      const p = r.pick([2, 3, 5]);
      const q = r.pick([7, 11, 13]);
      const a = r.int(1, 4);
      const b = r.int(1, 2);
      const n = p ** a * q ** b;
      const v = (a + 1) * (b + 1);
      return num(
        T(
          `$${n}$ sonining nechta natural bo'luvchisi bor?`,
          `Сколько натуральных делителей у числа $${n}$?`,
          `How many natural divisors does $${n}$ have?`,
        ),
        v,
        [
          T(
            `$${n} = ${p}^{${a}}\\cdot ${q}^{${b}}$`,
            `$${n} = ${p}^{${a}}\\cdot ${q}^{${b}}$`,
            `$${n} = ${p}^{${a}}\\cdot ${q}^{${b}}$`,
          ),
          T(
            `Bo'luvchi $${p}^i\\cdot ${q}^j$, $i$: $${a + 1}$ ta, $j$: $${b + 1}$ ta variant; $${a + 1}\\cdot ${b + 1} = ${v}$`,
            `Делитель $${p}^i\\cdot ${q}^j$: для $i$ — $${a + 1}$ варианта, для $j$ — $${b + 1}$; $${a + 1}\\cdot ${b + 1} = ${v}$`,
            `A divisor is $${p}^i\\cdot ${q}^j$ with $${a + 1}$ choices of $i$ and $${b + 1}$ of $j$: $${a + 1}\\cdot ${b + 1} = ${v}$`,
          ),
        ],
        [
          T(
            "Avval sonni tub ko'paytuvchilarga ajrating.",
            'Сначала разложите число на простые множители.',
            'First factor the number into primes.',
          ),
          T(
            `Har bir bo'luvchi $${p}^i\\cdot ${q}^j$ ko'rinishida bo'ladi.`,
            `Каждый делитель имеет вид $${p}^i\\cdot ${q}^j$.`,
            `Every divisor looks like $${p}^i\\cdot ${q}^j$.`,
          ),
          T(
            "Daraja ko'rsatkichlariga $1$ qo'shib ko'paytiring.",
            'Прибавьте $1$ к показателям и перемножьте.',
            'Add $1$ to each exponent and multiply.',
          ),
        ],
        `(log(${n}/${q}**${b}, ${p}) + 1)*(log(${n}/${p}**${a}, ${q}) + 1)`,
      );
    },
  },
};

const coprimePair = (r: Rng): [number, number] => {
  for (;;) {
    const m = r.int(2, 9);
    const n = r.int(2, 9);
    if (m !== n && gcd(m, n) === 1) return [m, n];
  }
};

const gcdLcm: SkillDef = {
  id: 'g5-gcd-lcm',
  title: T('EKUB va EKUK', 'НОД и НОК', 'GCD and LCM'),
  theory: T(
    "Ikki sonning eng katta umumiy bo'luvchisi (EKUB) — ikkalasini ham bo'ladigan eng katta son; eng kichik umumiy karralisi (EKUK) — ikkalasiga ham bo'linadigan eng kichik natural son. Ularni tub ko'paytuvchilar orqali topamiz: $12=2^2\\cdot3$, $18=2\\cdot3^2$. EKUB uchun umumiy tub ko'paytuvchilarni eng kichik darajada olamiz: $\\text{EKUB}(12;18)=2\\cdot3=6$. EKUK uchun barcha tub ko'paytuvchilarni eng katta darajada olamiz: $\\text{EKUK}(12;18)=2^2\\cdot3^2=36$. Foydali tenglik: $\\text{EKUB}(a;b)\\cdot\\text{EKUK}(a;b)=a\\cdot b$ ($6\\cdot36=12\\cdot18$). EKUB $=1$ bo'lsa, sonlar o'zaro tub. Masalalarda: teng bo'laklarga bo'lish — EKUB, bir vaqtda takrorlanish — EKUK. Tipik xato: EKUB uchun katta darajalarni olish yoki EKUB va EKUKni adashtirish.",
    'Наибольший общий делитель (НОД) двух чисел — наибольшее число, на которое делятся оба; наименьшее общее кратное (НОК) — наименьшее натуральное число, которое делится на оба. Находим их через разложение: $12=2^2\\cdot3$, $18=2\\cdot3^2$. Для НОД берём общие простые множители в наименьшей степени: $\\text{НОД}(12;18)=2\\cdot3=6$. Для НОК берём все простые множители в наибольшей степени: $\\text{НОК}(12;18)=2^2\\cdot3^2=36$. Полезное равенство: $\\text{НОД}(a;b)\\cdot\\text{НОК}(a;b)=a\\cdot b$ ($6\\cdot36=12\\cdot18$). Если НОД $=1$, числа взаимно простые. В задачах: разделить на равные части — НОД, повторение одновременно — НОК. Типичная ошибка: брать для НОД наибольшие степени или путать НОД и НОК.',
    'The greatest common divisor (GCD) of two numbers is the largest number dividing both; the least common multiple (LCM) is the smallest natural number divisible by both. Use prime factorizations: $12=2^2\\cdot3$, $18=2\\cdot3^2$. For the GCD take the common primes with the smallest exponents: $\\gcd(12,18)=2\\cdot3=6$. For the LCM take all primes with the largest exponents: $\\text{lcm}(12,18)=2^2\\cdot3^2=36$. A useful identity: $\\gcd(a,b)\\cdot\\text{lcm}(a,b)=a\\cdot b$ ($6\\cdot36=12\\cdot18$). If the GCD is $1$, the numbers are coprime. In word problems, splitting into equal groups means GCD, events repeating together means LCM. Typical mistake: taking the largest exponents for the GCD, or mixing up GCD and LCM.',
  ),
  templates: {
    easy: (r) => {
      const g = r.int(2, 15);
      const [m, n] = coprimePair(r);
      const a = g * m;
      const b = g * n;
      return num(
        T(
          `$\\text{EKUB}(${a};\\ ${b})$ ni toping.`,
          `Найдите $\\text{НОД}(${a};\\ ${b})$.`,
          `Find $\\gcd(${a}, ${b})$.`,
        ),
        g,
        [
          T(
            `$${a} = ${g}\\cdot ${m}$, $${b} = ${g}\\cdot ${n}$, $${m}$ va $${n}$ o'zaro tub`,
            `$${a} = ${g}\\cdot ${m}$, $${b} = ${g}\\cdot ${n}$, $${m}$ и $${n}$ взаимно простые`,
            `$${a} = ${g}\\cdot ${m}$, $${b} = ${g}\\cdot ${n}$, and $${m}$, $${n}$ are coprime`,
          ),
          T(`EKUB $= ${g}$`, `НОД $= ${g}$`, `GCD $= ${g}$`),
        ],
        [
          T(
            `$${Math.min(a, b)}$ ning bo'luvchilarini kattasidan boshlab sanang: qaysi biri $${Math.max(a, b)}$ ni ham bo'ladi?`,
            `Перебирайте делители $${Math.min(a, b)}$, начиная с наибольшего: какой из них делит и $${Math.max(a, b)}$?`,
            `Go through the divisors of $${Math.min(a, b)}$, largest first: which one also divides $${Math.max(a, b)}$?`,
          ),
          T(
            `Yoki $${a}$ va $${b}$ ni tub ko'paytuvchilarga ajrating.`,
            `Или разложите $${a}$ и $${b}$ на простые множители.`,
            `Or factor $${a}$ and $${b}$ into primes.`,
          ),
          T(
            "Umumiy tub ko'paytuvchilarni eng kichik darajada ko'paytiring.",
            'Перемножьте общие простые множители в наименьшей степени.',
            'Multiply the common prime factors with the smallest exponents.',
          ),
        ],
        `${b}/Rational(${a}, ${b}).q`,
      );
    },
    medium: (r) => {
      const g = r.int(2, 8);
      const [m, n] = coprimePair(r);
      const a = g * m;
      const b = g * n;
      const v = g * m * n;
      return num(
        T(
          `$\\text{EKUK}(${a};\\ ${b})$ ni toping.`,
          `Найдите $\\text{НОК}(${a};\\ ${b})$.`,
          `Find $\\text{lcm}(${a}, ${b})$.`,
        ),
        v,
        [
          T(
            `$\\text{EKUB}(${a};${b}) = ${g}$`,
            `$\\text{НОД}(${a};${b}) = ${g}$`,
            `$\\gcd(${a},${b}) = ${g}$`,
          ),
          T(
            `$\\text{EKUK} = \\frac{${a}\\cdot ${b}}{${g}} = ${v}$`,
            `$\\text{НОК} = \\frac{${a}\\cdot ${b}}{${g}} = ${v}$`,
            `$\\text{lcm} = \\frac{${a}\\cdot ${b}}{${g}} = ${v}$`,
          ),
        ],
        [
          T(
            `$${a}$ ning karralilarini yozib, $${b}$ ga bo'linadiganini qidiring.`,
            `Выписывайте кратные $${a}$ и ищите делящееся на $${b}$.`,
            `List multiples of $${a}$ and look for one divisible by $${b}$.`,
          ),
          T(
            "Yoki: EKUK = ko'paytma : EKUB.",
            'Или: НОК = произведение : НОД.',
            'Or: LCM = product ÷ GCD.',
          ),
          T(
            `EKUB $= ${g}$; $${a}\\cdot ${b} : ${g}$ ni hisoblang.`,
            `НОД $= ${g}$; вычислите $${a}\\cdot ${b} : ${g}$.`,
            `GCD $= ${g}$; compute $${a}\\cdot ${b} : ${g}$.`,
          ),
        ],
        `${a}*Rational(${a}, ${b}).q`,
      );
    },
    hard: (r) => {
      const g = r.int(3, 12);
      const [m, n] = coprimePair(r);
      const a = g * m;
      const b = g * n;
      if (r.int(0, 1) === 0) {
        const v = g * m * n;
        return num(
          T(
            `Bekatdan birinchi avtobus har $${a}$ daqiqada, ikkinchisi har $${b}$ daqiqada jo'naydi. Soat 8:00 da ular birga jo'nadi. Necha daqiqadan keyin ular yana birinchi marta birga jo'naydi?`,
            `С остановки первый автобус отходит каждые $${a}$ мин, второй — каждые $${b}$ мин. В 8:00 они отошли одновременно. Через сколько минут они впервые снова отойдут вместе?`,
            `At a stop, one bus leaves every $${a}$ minutes and another every $${b}$ minutes. They left together at 8:00. After how many minutes will they next leave together?`,
          ),
          v,
          [
            T(
              `Kerakli vaqt $${a}$ ga ham, $${b}$ ga ham bo'linishi kerak — bu EKUK.`,
              `Искомое время делится и на $${a}$, и на $${b}$ — это НОК.`,
              `The time must be a multiple of both $${a}$ and $${b}$ — this is the LCM.`,
            ),
            T(
              `$\\text{EKUK}(${a};${b}) = ${a}\\cdot ${b} : ${g} = ${v}$`,
              `$\\text{НОК}(${a};${b}) = ${a}\\cdot ${b} : ${g} = ${v}$`,
              `$\\text{lcm}(${a},${b}) = ${a}\\cdot ${b} : ${g} = ${v}$`,
            ),
          ],
          [
            T(
              "Birinchi avtobus qaysi paytlarda jo'naydi?",
              'В какие моменты отходит первый автобус?',
              'At which moments does the first bus leave?',
            ),
            T(
              "Ikkala ro'yxatdagi eng kichik umumiy son kerak.",
              'Нужно наименьшее общее число двух списков.',
              'You need the smallest number common to both lists.',
            ),
            T(
              `EKUB $= ${g}$; EKUK $= ${a}\\cdot ${b} : ${g}$.`,
              `НОД $= ${g}$; НОК $= ${a}\\cdot ${b} : ${g}$.`,
              `GCD $= ${g}$; LCM $= ${a}\\cdot ${b} : ${g}$.`,
            ),
          ],
          `${a}*Rational(${a}, ${b}).q`,
        );
      }
      return num(
        T(
          `$${a}$ ta olma va $${b}$ ta nokdan bir xil sovg'alar tayyorlanadi (hamma meva ishlatiladi). Eng ko'pi bilan nechta sovg'a tayyorlash mumkin?`,
          `Из $${a}$ яблок и $${b}$ груш составляют одинаковые подарки (используются все фрукты). Какое наибольшее число подарков можно составить?`,
          `Identical gift bags are made from $${a}$ apples and $${b}$ pears, using all the fruit. What is the greatest number of bags?`,
        ),
        g,
        [
          T(
            `Sovg'alar soni $${a}$ ni ham, $${b}$ ni ham bo'lishi kerak — bu EKUB.`,
            `Число подарков делит и $${a}$, и $${b}$ — это НОД.`,
            `The number of bags must divide both $${a}$ and $${b}$ — this is the GCD.`,
          ),
          T(
            `$\\text{EKUB}(${a};${b}) = ${g}$; har birida $${m}$ ta olma, $${n}$ ta nok.`,
            `$\\text{НОД}(${a};${b}) = ${g}$; в каждом $${m}$ яблок и $${n}$ груш.`,
            `$\\gcd(${a},${b}) = ${g}$; each bag has $${m}$ apples and $${n}$ pears.`,
          ),
        ],
        [
          T(
            "Sovg'alar teng bo'lishi uchun nima kerak?",
            'Что нужно, чтобы подарки были одинаковыми?',
            'What is needed for the bags to be identical?',
          ),
          T(
            "Sovg'alar soni ikkala sonning umumiy bo'luvchisi.",
            'Число подарков — общий делитель обоих чисел.',
            'The number of bags is a common divisor of both numbers.',
          ),
          T(
            "Eng ko'p — demak eng katta umumiy bo'luvchi.",
            'Наибольшее — значит наибольший общий делитель.',
            'Greatest — so the greatest common divisor.',
          ),
        ],
        `${b}/Rational(${a}, ${b}).q`,
      );
    },
  },
};

const fractionReduce: SkillDef = {
  id: 'g5-fraction-reduce',
  title: T('Kasrlarni qisqartirish', 'Сокращение дробей', 'Simplifying fractions'),
  theory: T(
    "Kasrning asosiy xossasi: surat va maxrajni bir xil noldan farqli songa ko'paytirsak yoki bo'lsak, kasrning qiymati o'zgarmaydi: $\\frac{a}{b}=\\frac{a\\cdot k}{b\\cdot k}$. Surat va maxrajni ularning umumiy bo'luvchisiga bo'lish kasrni qisqartirish deyiladi. Eng tez yo'l — EKUBga bo'lish: $\\frac{24}{36}$ da $\\text{EKUB}(24;36)=12$, demak $\\frac{24}{36}=\\frac{2}{3}$. Bosqichma-bosqich ham mumkin: $\\frac{24}{36}=\\frac{12}{18}=\\frac{6}{9}=\\frac{2}{3}$. Surat va maxraj o'zaro tub bo'lsa, kasr qisqarmas. Xuddi shu xossa bilan kasrni yangi maxrajga keltiramiz: $\\frac{3}{4}=\\frac{15}{20}$. Tipik xato: surat va maxrajdan bir xil sonni ayirish ($\\frac{5}{7}\\ne\\frac{3}{5}$) yoki faqat suratni bo'lish.",
    'Основное свойство дроби: если числитель и знаменатель умножить или разделить на одно и то же ненулевое число, значение дроби не изменится: $\\frac{a}{b}=\\frac{a\\cdot k}{b\\cdot k}$. Деление числителя и знаменателя на их общий делитель называется сокращением дроби. Быстрее всего делить на НОД: для $\\frac{24}{36}$ $\\text{НОД}(24;36)=12$, значит, $\\frac{24}{36}=\\frac{2}{3}$. Можно и по шагам: $\\frac{24}{36}=\\frac{12}{18}=\\frac{6}{9}=\\frac{2}{3}$. Если числитель и знаменатель взаимно просты, дробь несократима. Тем же свойством приводят дробь к новому знаменателю: $\\frac{3}{4}=\\frac{15}{20}$. Типичная ошибка: вычитать одно и то же число из числителя и знаменателя ($\\frac{5}{7}\\ne\\frac{3}{5}$) или делить только числитель.',
    'The basic property of fractions: multiplying or dividing the numerator and denominator by the same non-zero number does not change the value: $\\frac{a}{b}=\\frac{a\\cdot k}{b\\cdot k}$. Dividing both by a common divisor is called simplifying (reducing). The quickest way is to divide by the GCD: for $\\frac{24}{36}$, $\\gcd(24,36)=12$, so $\\frac{24}{36}=\\frac{2}{3}$. Step by step also works: $\\frac{24}{36}=\\frac{12}{18}=\\frac{6}{9}=\\frac{2}{3}$. If numerator and denominator are coprime, the fraction is in lowest terms. The same property rewrites a fraction with a new denominator: $\\frac{3}{4}=\\frac{15}{20}$. Typical mistake: subtracting the same number from top and bottom ($\\frac{5}{7}\\ne\\frac{3}{5}$) or dividing only the numerator.',
  ),
  templates: {
    easy: (r) => {
      const [m0, n0] = coprimePair(r);
      const m = Math.min(m0, n0);
      const n = Math.max(m0, n0);
      const k = r.int(2, 12);
      const a = m * k;
      const b = n * k;
      return num(
        T(
          `Kasrni qisqartiring: $${fr(a, b)}$`,
          `Сократите дробь: $${fr(a, b)}$`,
          `Simplify $${fr(a, b)}$.`,
        ),
        m / n,
        [
          T(
            `$\\text{EKUB}(${a};${b}) = ${k}$`,
            `$\\text{НОД}(${a};${b}) = ${k}$`,
            `$\\gcd(${a},${b}) = ${k}$`,
          ),
          T(
            `$${fr(a, b)} = ${fr(`${a}:${k}`, `${b}:${k}`)} = ${fr(m, n)}$`,
            `$${fr(a, b)} = ${fr(`${a}:${k}`, `${b}:${k}`)} = ${fr(m, n)}$`,
            `$${fr(a, b)} = ${fr(`${a}:${k}`, `${b}:${k}`)} = ${fr(m, n)}$`,
          ),
        ],
        [
          T(
            `$${a}$ va $${b}$ ni qaysi songa bo'lish mumkin?`,
            `На какое число делятся и $${a}$, и $${b}$?`,
            `Which number divides both $${a}$ and $${b}$?`,
          ),
          T('Ularning EKUBini toping.', 'Найдите их НОД.', 'Find their GCD.'),
          T(`Ikkalasini $${k}$ ga bo'ling.`, `Разделите оба на $${k}$.`, `Divide both by $${k}$.`),
        ],
        `Rational(${a}, ${b})`,
        fracPlain(m, n),
      );
    },
    medium: (r) => {
      const [m0, n0] = coprimePair(r);
      const a = Math.min(m0, n0);
      const b = Math.max(m0, n0);
      const k = r.int(2, 9);
      const ds = [
        [a + k, b + k],
        [a * k, b * k + 1],
        [a * k + 1, b * k],
        [a * k, b + k],
        [a + k, b * k],
        [b * k, a * k + b],
      ]
        .filter(([x, y]) => x! * b !== y! * a)
        // two distractors with the same value (16/18 and 24/27) would be one option twice
        .filter((d, i, all) => all.findIndex((e) => e[0]! * d[1]! === d[0]! * e[1]!) === i);
      return mc(
        T(
          `Qaysi kasr $${fr(a, b)}$ ga teng?`,
          `Какая дробь равна $${fr(a, b)}$?`,
          `Which fraction equals $${fr(a, b)}$?`,
        ),
        `$${fr(a * k, b * k)}$`,
        ds.map(([x, y]) => `$${fr(x!, y!)}$`),
        [
          T(
            `Asosiy xossa: surat va maxrajni $${k}$ ga ko'paytiramiz.`,
            `Основное свойство: умножаем числитель и знаменатель на $${k}$.`,
            `Basic property: multiply top and bottom by $${k}$.`,
          ),
          T(
            `$${fr(a, b)} = ${fr(`${a}\\cdot ${k}`, `${b}\\cdot ${k}`)} = ${fr(a * k, b * k)}$`,
            `$${fr(a, b)} = ${fr(`${a}\\cdot ${k}`, `${b}\\cdot ${k}`)} = ${fr(a * k, b * k)}$`,
            `$${fr(a, b)} = ${fr(`${a}\\cdot ${k}`, `${b}\\cdot ${k}`)} = ${fr(a * k, b * k)}$`,
          ),
        ],
        [
          T(
            `$${fr(a, b)}$ ga teng kasr uning surati va maxrajini bir xil songa ko'paytirib hosil qilinadi.`,
            `Дробь, равная $${fr(a, b)}$, получается умножением её числителя и знаменателя на одно и то же число.`,
            `A fraction equal to $${fr(a, b)}$ comes from multiplying its numerator and denominator by the same number.`,
          ),
          T(
            `Har bir variantda: surat $${a}$ ga, maxraj $${b}$ ga bo'linadimi va bo'linmalar tengmi?`,
            `Для каждого варианта: делится ли числитель на $${a}$, а знаменатель на $${b}$, и равны ли частные?`,
            `For each option: is the numerator a multiple of $${a}$ and the denominator a multiple of $${b}$, with the same factor?`,
          ),
          T(
            `Har bir variantni qisqartiring — to'g'risi $${fr(a, b)}$ ga keladi. Surat va maxrajga bir xil son qo'shish kasrni o'zgartiradi.`,
            `Сократите каждый вариант — верный сведётся к $${fr(a, b)}$. Прибавление одного числа к числителю и знаменателю меняет дробь.`,
            `Reduce each option — the right one becomes $${fr(a, b)}$. Adding the same number to top and bottom changes the value.`,
          ),
        ],
        `Rational(${a * k}, ${b * k})`,
        fracPlain(a, b),
      );
    },
    hard: (r) => {
      const [m0, n0] = coprimePair(r);
      const a = Math.min(m0, n0);
      const b = Math.max(m0, n0);
      const k = r.int(2, 9);
      const g = r.int(2, 6);
      // a/b presented unreduced as (a*g)/(b*g)
      const A = a * g;
      const B = b * g;
      const c = b * k;
      const v = a * k;
      return num(
        T(
          `$${fr(A, B)} = ${fr('x', c)}$ bo'lsa, $x$ ni toping.`,
          `Найдите $x$, если $${fr(A, B)} = ${fr('x', c)}$.`,
          `Find $x$ if $${fr(A, B)} = ${fr('x', c)}$.`,
        ),
        v,
        [
          T(
            `Avval qisqartiramiz: $${fr(A, B)} = ${fr(a, b)}$`,
            `Сначала сократим: $${fr(A, B)} = ${fr(a, b)}$`,
            `First simplify: $${fr(A, B)} = ${fr(a, b)}$`,
          ),
          T(
            `$${c} = ${b}\\cdot ${k}$, demak $x = ${a}\\cdot ${k} = ${v}$`,
            `$${c} = ${b}\\cdot ${k}$, значит $x = ${a}\\cdot ${k} = ${v}$`,
            `$${c} = ${b}\\cdot ${k}$, so $x = ${a}\\cdot ${k} = ${v}$`,
          ),
        ],
        [
          T(
            `Avval $${fr(A, B)}$ ni qisqartirib oling.`,
            `Сначала сократите дробь $${fr(A, B)}$.`,
            `Simplify $${fr(A, B)}$ first.`,
          ),
          T(
            `Maxraj $${b}$ dan $${c}$ ga necha marta ortdi?`,
            `Во сколько раз знаменатель вырос с $${b}$ до $${c}$?`,
            `By what factor did the denominator grow from $${b}$ to $${c}$?`,
          ),
          T(
            `Suratni ham $${k}$ marta oshiring.`,
            `Увеличьте и числитель в $${k}$ раз.`,
            `Multiply the numerator by $${k}$ too.`,
          ),
        ],
        `Rational(${A}, ${B})*${c}`,
      );
    },
  },
};

const fracSet = (r: Rng, mk: () => [number, number], n = 4): [number, number][] => {
  const out: [number, number][] = [];
  for (let i = 0; out.length < n && i < 500; i++) {
    const f = mk();
    if (!out.some(([x, y]) => x * f[1] === y * f[0])) out.push(f);
  }
  return out;
};

const compareSkill = (
  r: Rng,
  fs: [number, number][],
  want: 'max' | 'min',
  steps: ReturnType<typeof T>[],
  hints: [ReturnType<typeof T>, ReturnType<typeof T>, ReturnType<typeof T>],
) => {
  const sorted = [...fs].sort((p, q) => p[0] * q[1] - q[0] * p[1]);
  const best = want === 'max' ? sorted[sorted.length - 1]! : sorted[0]!;
  const others = fs.filter((f) => f !== best);
  const list = r
    .shuffle(fs)
    .map(([x, y]) => fr(x, y))
    .join(';\\ ');
  const word =
    want === 'max'
      ? ['eng kattasini', 'наибольшую', 'largest']
      : ['eng kichigini', 'наименьшую', 'smallest'];
  return mc(
    T(
      `$${list}$ kasrlardan ${word[0]} toping.`,
      `Найдите ${word[1]} из дробей $${list}$.`,
      `Find the ${word[2]} of the fractions $${list}$.`,
    ),
    `$${fr(best[0], best[1])}$`,
    others.map(([x, y]) => `$${fr(x, y)}$`),
    [
      ...steps,
      T(
        `Javob: $${fr(best[0], best[1])}$`,
        `Ответ: $${fr(best[0], best[1])}$`,
        `Answer: $${fr(best[0], best[1])}$`,
      ),
    ],
    hints,
    `${want === 'max' ? 'Max' : 'Min'}(${fs.map(([x, y]) => `Rational(${x}, ${y})`).join(', ')})`,
    fracPlain(best[0], best[1]),
  );
};

const fractionCompare: SkillDef = {
  id: 'g5-fraction-compare',
  title: T('Kasrlarni taqqoslash', 'Сравнение дробей', 'Comparing fractions'),
  theory: T(
    "Kasrlarni taqqoslashning uch holati bor. 1) Maxrajlar bir xil: surati katta kasr katta, $\\frac{5}{9}>\\frac{4}{9}$. 2) Suratlar bir xil: maxraji kichik kasr katta, $\\frac{3}{5}>\\frac{3}{8}$ — butun kamroq bo'lakka bo'lingan, har bir bo'lak kattaroq. 3) Surat va maxrajlar har xil: kasrlarni umumiy maxrajga keltiramiz (maxrajlarning EKUKi). Masalan, $\\frac{3}{4}$ va $\\frac{5}{7}$: umumiy maxraj $28$, $\\frac{21}{28}>\\frac{20}{28}$, demak $\\frac{3}{4}>\\frac{5}{7}$. Qisqa usul — «xochsimon» ko'paytirish: $3\\cdot7=21>5\\cdot4=20$. To'g'ri kasr $1$ dan kichik, noto'g'ri kasr $1$ dan katta yoki teng. Tipik xato: $\\frac{1}{5}>\\frac{1}{3}$ deb o'ylash, chunki $5>3$ — aslida maxraj qancha katta bo'lsa, bo'lak shuncha kichik.",
    'Есть три случая сравнения дробей. 1) Знаменатели равны: больше та дробь, у которой больше числитель, $\\frac{5}{9}>\\frac{4}{9}$. 2) Числители равны: больше та, у которой знаменатель меньше, $\\frac{3}{5}>\\frac{3}{8}$ — целое разбито на меньшее число частей, и каждая часть больше. 3) Числители и знаменатели разные: приводим к общему знаменателю (НОК знаменателей). Например, $\\frac{3}{4}$ и $\\frac{5}{7}$: общий знаменатель $28$, $\\frac{21}{28}>\\frac{20}{28}$, значит $\\frac{3}{4}>\\frac{5}{7}$. Короткий способ — перекрёстное умножение: $3\\cdot7=21>5\\cdot4=20$. Правильная дробь меньше $1$, неправильная — больше или равна $1$. Типичная ошибка: думать, что $\\frac{1}{5}>\\frac{1}{3}$, потому что $5>3$; на самом деле чем больше знаменатель, тем меньше доля.',
    'There are three cases when comparing fractions. 1) Same denominators: the larger numerator wins, $\\frac{5}{9}>\\frac{4}{9}$. 2) Same numerators: the smaller denominator wins, $\\frac{3}{5}>\\frac{3}{8}$ — the whole is cut into fewer pieces, so each piece is bigger. 3) Different numerators and denominators: rewrite with a common denominator (the LCM). For $\\frac{3}{4}$ and $\\frac{5}{7}$: common denominator $28$, $\\frac{21}{28}>\\frac{20}{28}$, so $\\frac{3}{4}>\\frac{5}{7}$. A shortcut is cross-multiplying: $3\\cdot7=21>5\\cdot4=20$. A proper fraction is less than $1$; an improper fraction is at least $1$. Typical mistake: thinking $\\frac{1}{5}>\\frac{1}{3}$ because $5>3$ — in fact the bigger the denominator, the smaller the piece.',
  ),
  templates: {
    easy: (r) => {
      const d = r.int(7, 19);
      const fs = fracSet(r, () => [r.int(1, d - 1), d]);
      const want = r.pick(['max', 'min'] as const);
      return compareSkill(
        r,
        fs,
        want,
        [
          T(
            `Maxrajlar bir xil ($${d}$) — suratlarni taqqoslaymiz.`,
            `Знаменатели равны ($${d}$) — сравниваем числители.`,
            `The denominators are equal ($${d}$) — compare the numerators.`,
          ),
        ],
        [
          T(
            `Barcha maxrajlar $${d}$ ga teng — faqat suratlarni solishtirish kifoya.`,
            `Все знаменатели равны $${d}$ — достаточно сравнить числители.`,
            `All the denominators are $${d}$ — comparing the numerators is enough.`,
          ),
          T(
            `Suratlar: $${fs.map(([x]) => x).join(';\\ ')}$; bir xil maxrajda surati katta kasr katta.`,
            `Числители: $${fs.map(([x]) => x).join(';\\ ')}$; при равных знаменателях больше дробь с большим числителем.`,
            `Numerators: $${fs.map(([x]) => x).join(',\\ ')}$; with equal denominators the larger numerator wins.`,
          ),
          T(
            want === 'max'
              ? `Shu suratlardan eng kattasini toping va uni $${d}$ ustiga yozing.`
              : `Shu suratlardan eng kichigini toping va uni $${d}$ ustiga yozing.`,
            want === 'max'
              ? `Найдите наибольший из этих числителей и запишите его над $${d}$.`
              : `Найдите наименьший из этих числителей и запишите его над $${d}$.`,
            want === 'max'
              ? `Find the largest of these numerators and put it over $${d}$.`
              : `Find the smallest of these numerators and put it over $${d}$.`,
          ),
        ],
      );
    },
    medium: (r) => {
      const a = r.int(1, 7);
      const fs = fracSet(r, () => [a, r.int(a + 1, 20)]);
      const want = r.pick(['max', 'min'] as const);
      return compareSkill(
        r,
        fs,
        want,
        [
          T(
            `Suratlar bir xil ($${a}$) — maxraji kichik kasr katta.`,
            `Числители равны ($${a}$) — больше дробь с меньшим знаменателем.`,
            `The numerators are equal ($${a}$) — the smaller denominator gives the larger fraction.`,
          ),
        ],
        [
          T(
            `Barcha suratlar $${a}$ ga teng — kasr kattaligi faqat maxrajga bog'liq.`,
            `Все числители равны $${a}$ — величина дроби зависит только от знаменателя.`,
            `All the numerators are $${a}$ — the size depends only on the denominator.`,
          ),
          T(
            `Maxrajlar: $${fs.map(([, y]) => y).join(';\\ ')}$. Butun ko'proq bo'lakka bo'linsa, har bo'lak kichrayadi.`,
            `Знаменатели: $${fs.map(([, y]) => y).join(';\\ ')}$. Чем на большее число частей делят целое, тем меньше каждая часть.`,
            `Denominators: $${fs.map(([, y]) => y).join(',\\ ')}$. The more pieces the whole is cut into, the smaller each piece.`,
          ),
          T(
            want === 'max' ? 'Eng kichik maxrajni tanlang.' : 'Eng katta maxrajni tanlang.',
            want === 'max'
              ? 'Выберите наименьший знаменатель.'
              : 'Выберите наибольший знаменатель.',
            want === 'max' ? 'Pick the smallest denominator.' : 'Pick the largest denominator.',
          ),
        ],
      );
    },
    hard: (r) => {
      const fs = fracSet(r, () => {
        const d = r.pick([3, 4, 5, 6, 8, 9, 10, 12]);
        return [r.int(1, d - 1), d];
      });
      const want = r.pick(['max', 'min'] as const);
      let L = 1;
      for (const [, y] of fs) L = (L * y) / gcd(L, y);
      const dens = [...new Set(fs.map(([, y]) => y))].sort((x, y) => x - y);
      const conv = fs.map(([x, y]) => `${fr(x, y)}=${fr(x * (L / y), L)}`).join(',\\ ');
      return compareSkill(
        r,
        fs,
        want,
        [
          T(`Umumiy maxraj: $${L}$`, `Общий знаменатель: $${L}$`, `Common denominator: $${L}$`),
          T(
            `$${conv}$ — suratlarni taqqoslaymiz.`,
            `$${conv}$ — сравниваем числители.`,
            `$${conv}$ — compare the numerators.`,
          ),
        ],
        [
          T(
            `Maxrajlar har xil ($${dens.join(';\\ ')}$) — kasrlarni umumiy maxrajga keltiring.`,
            `Знаменатели разные ($${dens.join(';\\ ')}$) — приведите дроби к общему знаменателю.`,
            `The denominators differ ($${dens.join(',\\ ')}$) — rewrite the fractions with a common denominator.`,
          ),
          T(
            `$${dens.join(';\\ ')}$ ning EKUKi $${L}$ — har bir kasrning surat va maxrajini mos songa ko'paytiring.`,
            `НОК чисел $${dens.join(';\\ ')}$ равен $${L}$ — домножьте каждую дробь до знаменателя $${L}$.`,
            `The LCM of $${dens.join(',\\ ')}$ is $${L}$ — scale each fraction up to the denominator $${L}$.`,
          ),
          T(
            `$${conv}$ — endi suratlarni solishtiring.`,
            `$${conv}$ — теперь сравните числители.`,
            `$${conv}$ — now compare the numerators.`,
          ),
        ],
      );
    },
  },
};

const decimals: SkillDef = {
  id: 'g5-decimals',
  title: T("O'nli kasrlar", 'Десятичные дроби', 'Decimals'),
  theory: T(
    "Maxraji $10, 100, 1000, \\dots$ bo'lgan kasrlar o'nli kasr ko'rinishida yoziladi: $\\frac{7}{10}=0{,}7$, $\\frac{23}{100}=0{,}23$, $3\\frac{5}{1000}=3{,}005$. Verguldan keyingi birinchi raqam — o'ndan birlar, ikkinchisi — yuzdan birlar, uchinchisi — mingdan birlar: $3{,}25=3+\\frac{2}{10}+\\frac{5}{100}$. Verguldan keyin necha raqam bo'lsa, maxrajda shuncha nol bo'ladi. O'nli kasr oxiriga nol yozish qiymatini o'zgartirmaydi: $0{,}5=0{,}50=0{,}500$. Taqqoslashda avval butun qismlar, so'ng xonama-xona o'ndan birlar, yuzdan birlar solishtiriladi. Yaxlitlash: kerakli xonadan keyingi raqam $5$ yoki undan katta bo'lsa, oxirgi qoldiriladigan raqam $1$ ga oshadi: $2{,}347\\approx2{,}35$. Tipik xato: $0{,}7<0{,}65$ deb o'ylash, chunki $65>7$; aslida $0{,}70>0{,}65$.",
    'Дроби со знаменателем $10, 100, 1000, \\dots$ записывают в виде десятичных: $\\frac{7}{10}=0{,}7$, $\\frac{23}{100}=0{,}23$, $3\\frac{5}{1000}=3{,}005$. Первая цифра после запятой — десятые, вторая — сотые, третья — тысячные: $3{,}25=3+\\frac{2}{10}+\\frac{5}{100}$. Сколько цифр после запятой, столько нулей в знаменателе. Нули в конце десятичной дроби не меняют её значения: $0{,}5=0{,}50=0{,}500$. При сравнении сначала сравнивают целые части, затем поразрядно десятые, сотые и т.д. Округление: если следующая за нужным разрядом цифра $5$ или больше, последнюю оставляемую цифру увеличивают на $1$: $2{,}347\\approx2{,}35$. Типичная ошибка: считать $0{,}7<0{,}65$, потому что $65>7$; на самом деле $0{,}70>0{,}65$.',
    'Fractions with denominators $10, 100, 1000, \\dots$ are written as decimals: $\\frac{7}{10}=0.7$, $\\frac{23}{100}=0.23$, $3\\frac{5}{1000}=3.005$. The first digit after the decimal point is tenths, the second hundredths, the third thousandths: $3.25=3+\\frac{2}{10}+\\frac{5}{100}$. The number of decimal places equals the number of zeros in the denominator. Trailing zeros do not change the value: $0.5=0.50=0.500$. To compare, look at the whole parts first, then tenths, hundredths and so on. Rounding: if the digit after the place you keep is $5$ or more, increase the last kept digit by $1$: $2.347\\approx2.35$. Typical mistake: thinking $0.7<0.65$ because $65>7$; in fact $0.70>0.65$.',
  ),
  templates: {
    easy: (r) => {
      const den = r.pick([10, 100, 1000]);
      let n = r.int(1, den * 3);
      if (n % 10 === 0) n += r.int(1, 9);
      const v = n / den;
      const z = String(den).length - 1;
      return num(
        T(
          `$${fr(n, den)}$ ni o'nli kasr ko'rinishida yozing.`,
          `Запишите $${fr(n, den)}$ в виде десятичной дроби.`,
          `Write $${fr(n, den)}$ as a decimal.`,
        ),
        v,
        [
          T(
            `Maxrajda $${String(den).length - 1}$ ta nol — verguldan keyin $${String(den).length - 1}$ ta raqam.`,
            `В знаменателе $${String(den).length - 1}$ нуля(ей) — после запятой $${String(den).length - 1}$ цифры.`,
            `The denominator has $${String(den).length - 1}$ zero(s), so $${String(den).length - 1}$ decimal place(s).`,
          ),
          T(
            `$${fr(n, den)} = ${dc(v)}$`,
            `$${fr(n, den)} = ${dc(v)}$`,
            `$${fr(n, den)} = ${dp(v)}$`,
          ),
        ],
        [
          T(
            `$${den}$ da $${z}$ ta nol bor — verguldan keyin $${z}$ ta raqam bo'ladi.`,
            `В $${den}$ ${z === 1 ? 'один нуль' : `$${z}$ нуля`} — после запятой будет $${z}$ ${z === 1 ? 'цифра' : 'цифры'}.`,
            `$${den}$ has $${z}$ zero${z === 1 ? '' : 's'} — so $${z}$ digit${z === 1 ? '' : 's'} after the decimal point.`,
          ),
          T(
            `$${n}$ ning oxirgi $${z}$ ta raqami verguldan keyin turadi${String(n).length <= z ? ', raqamlar yetmasa, oldiga nol yozing' : ''}.`,
            `Последние $${z}$ ${z === 1 ? 'цифра' : 'цифры'} числа $${n}$ встают после запятой${String(n).length <= z ? '; если цифр не хватает, допишите нули впереди' : ''}.`,
            `The last $${z}$ digit${z === 1 ? '' : 's'} of $${n}$ go after the decimal point${String(n).length <= z ? '; if there are not enough digits, add zeros in front' : ''}.`,
          ),
          T(
            `Butun qism $${Math.floor(n / den)}$, verguldan keyin: $${String(n % den).padStart(z, '0')}$.`,
            `Целая часть $${Math.floor(n / den)}$, после запятой: $${String(n % den).padStart(z, '0')}$.`,
            `Whole part $${Math.floor(n / den)}$, after the point: $${String(n % den).padStart(z, '0')}$.`,
          ),
        ],
        `Rational(${n}, ${den})`,
      );
    },
    medium: (r) => {
      let N = r.int(1001, 29999);
      if (N % 10 === 0) N += 3;
      const x = N / 1000;
      const to = r.pick([10, 100]);
      const v = Math.floor((N * to) / 1000 + 0.5) / to;
      const place =
        to === 10
          ? ["o'ndan birlargacha", 'до десятых', 'to the nearest tenth']
          : ['yuzdan birlargacha', 'до сотых', 'to the nearest hundredth'];
      const nextDigit = to === 10 ? Math.floor(N / 10) % 10 : N % 10;
      const kept = to === 10 ? Math.floor(N / 100) % 10 : Math.floor(N / 10) % 10;
      return num(
        T(
          `$${dc(x)}$ sonini ${place[0]} yaxlitlang.`,
          `Округлите $${dc(x)}$ ${place[1]}.`,
          `Round $${dp(x)}$ ${place[2]}.`,
        ),
        v,
        [
          T(
            `Keyingi xonadagi raqam: $${nextDigit}$ — ${nextDigit >= 5 ? '$5$ dan kichik emas, oshiramiz' : "$5$ dan kichik, o'zgartirmaymiz"}.`,
            `Следующая цифра: $${nextDigit}$ — ${nextDigit >= 5 ? 'не меньше $5$, увеличиваем' : 'меньше $5$, оставляем'}.`,
            `Next digit: $${nextDigit}$ — ${nextDigit >= 5 ? 'at least $5$, round up' : 'less than $5$, round down'}.`,
          ),
          T(
            `$${dc(x)} \\approx ${dc(v)}$`,
            `$${dc(x)} \\approx ${dc(v)}$`,
            `$${dp(x)} \\approx ${dp(v)}$`,
          ),
        ],
        [
          T(
            `$${dc(x)}$ ni ${place[0]} yaxlitlaymiz: qoldiriladigan oxirgi raqam — $${kept}$.`,
            `Округляем $${dc(x)}$ ${place[1]}: последняя оставляемая цифра — $${kept}$.`,
            `Rounding $${dp(x)}$ ${place[2]}: the last digit you keep is $${kept}$.`,
          ),
          T(
            `Undan keyingi raqam $${nextDigit}$: $5$ va undan katta bo'lsa — oshiriladi, kichik bo'lsa — o'zgarmaydi.`,
            `Следующая за ней цифра $${nextDigit}$: если $5$ и больше — увеличиваем, если меньше — оставляем.`,
            `The digit after it is $${nextDigit}$: $5$ or more rounds up, less than $5$ leaves it.`,
          ),
          T(
            nextDigit >= 5
              ? `$${nextDigit} \\ge 5$: $${kept}$ ni $1$ ga oshiring va keyingi raqamlarni tashlang.`
              : `$${nextDigit} < 5$: $${kept}$ ni qoldiring va keyingi raqamlarni tashlang.`,
            nextDigit >= 5
              ? `$${nextDigit} \\ge 5$: увеличьте $${kept}$ на $1$ и отбросьте следующие цифры.`
              : `$${nextDigit} < 5$: оставьте $${kept}$ и отбросьте следующие цифры.`,
            nextDigit >= 5
              ? `$${nextDigit} \\ge 5$: add $1$ to $${kept}$ and drop the digits after it.`
              : `$${nextDigit} < 5$: keep $${kept}$ and drop the digits after it.`,
          ),
        ],
        `floor(Rational(${N}, 1000)*${to} + Rational(1, 2))/${to}`,
      );
    },
    hard: (r) => {
      const w = r.int(0, 9);
      const t = r.int(2, 8);
      const base = w * 1000;
      const vals = [
        base + t * 100 + r.int(1, 9),
        base + t * 100,
        base + t * 100 - r.int(1, 9) * 10,
        base + t * 10 + r.int(1, 9),
      ];
      const want = r.pick(['max', 'min'] as const);
      const sorted = [...vals].sort((a, b) => a - b);
      const best = want === 'max' ? sorted[3]! : sorted[0]!;
      const others = vals.filter((v) => v !== best);
      const o = (v: number) => opt(`$${dc(v / 1000)}$`, `$${dc(v / 1000)}$`, `$${dp(v / 1000)}$`);
      const sh = r.shuffle(vals);
      const lc = sh.map((v) => dc(v / 1000)).join(';\\ ');
      const lp = sh.map((v) => dp(v / 1000)).join(';\\ ');
      const word =
        want === 'max'
          ? ['eng kattasini', 'наибольшее', 'largest']
          : ['eng kichigini', 'наименьшее', 'smallest'];
      const pad = sorted.map((v) => (v / 1000).toFixed(3));
      const padSh = sh.map((v) => (v / 1000).toFixed(3)).join(';\\ ');
      const padShEn = sh.map((v) => (v / 1000).toFixed(3)).join(',\\ ');
      return mc(
        T(
          `$${lc}$ sonlaridan ${word[0]} toping.`,
          `Найдите ${word[1]} из чисел $${lc}$.`,
          `Find the ${word[2]} of the numbers $${lp}$.`,
        ),
        o(best),
        others.map(o),
        [
          T(
            `Raqamlar sonini tenglashtiramiz (oxiriga nol yozamiz): $${pad.join(' < ').replace(/\./g, '{,}')}$`,
            `Уравниваем число знаков (дописываем нули): $${pad.join(' < ').replace(/\./g, '{,}')}$`,
            `Pad with zeros to the same length: $${pad.join(' < ')}$`,
          ),
          T(
            `Javob: $${dc(best / 1000)}$`,
            `Ответ: $${dc(best / 1000)}$`,
            `Answer: $${dp(best / 1000)}$`,
          ),
        ],
        [
          T(
            `Hammasining butun qismi $${w}$ — verguldan keyingi raqamlarni xonama-xona solishtiring.`,
            `У всех целая часть $${w}$ — сравнивайте цифры после запятой поразрядно.`,
            `All whole parts are $${w}$ — compare the digits after the point place by place.`,
          ),
          T(
            `Nol yozib, uchta o'nli raqamga tenglashtiring: $${padSh.replace(/\./g, '{,}')}$.`,
            `Допишите нули до трёх знаков после запятой: $${padSh.replace(/\./g, '{,}')}$.`,
            `Pad with zeros to three decimal places: $${padShEn}$.`,
          ),
          T(
            `Vergulsiz solishtiring: $${sh.join(';\\ ')}$ — ${want === 'max' ? 'eng kattasi' : 'eng kichigi'} qaysi?`,
            `Сравните без запятой: $${sh.join(';\\ ')}$ — какое ${want === 'max' ? 'наибольшее' : 'наименьшее'}?`,
            `Compare without the point: $${sh.join(',\\ ')}$ — which is the ${want === 'max' ? 'largest' : 'smallest'}?`,
          ),
        ],
        `${want === 'max' ? 'Max' : 'Min'}(${vals.map((v) => `Rational(${v}, 1000)`).join(', ')})`,
        dp(best / 1000),
      );
    },
  },
};

const decimalOps: SkillDef = {
  id: 'g5-decimal-ops',
  title: T(
    "O'nli kasrlar ustida amallar",
    'Действия с десятичными дробями',
    'Operations with decimals',
  ),
  theory: T(
    "O'nli kasrlarni qo'shish va ayirishda ular vergul vergul ostida turadigan qilib yoziladi, xonalar soni nol bilan tenglashtiriladi, so'ng natural sonlar kabi hisoblanadi va javobda vergul o'sha ustunga qo'yiladi: $4{,}7+2{,}35=4{,}70+2{,}35=7{,}05$. Ko'paytirishda vergullarga e'tibor bermay ko'paytiramiz, so'ng javobda ko'paytuvchilardagi verguldan keyingi raqamlar soni yig'indisicha raqamni vergul bilan ajratamiz: $2{,}5\\cdot1{,}4$: $25\\cdot14=350$, jami $2$ ta raqam, $3{,}50=3{,}5$. O'nli kasrga bo'lishda bo'luvchi natural son bo'lguncha ikkala sondagi vergulni o'ngga bir xil xonaga suramiz: $7{,}2:0{,}9=72:9=8$. $10, 100$ ga ko'paytirish vergulni o'ngga, bo'lish chapga suradi. Tipik xato: $0{,}2\\cdot0{,}3=0{,}6$ deb yozish — to'g'risi $0{,}06$.",
    'При сложении и вычитании десятичных дробей их записывают так, чтобы запятая стояла под запятой, уравнивают число знаков нулями, считают как натуральные числа и ставят запятую в ответе под запятыми: $4{,}7+2{,}35=4{,}70+2{,}35=7{,}05$. При умножении перемножаем, не обращая внимания на запятые, а затем отделяем запятой справа столько цифр, сколько их после запятой в обоих множителях вместе: $2{,}5\\cdot1{,}4$: $25\\cdot14=350$, всего $2$ знака, $3{,}50=3{,}5$. При делении на десятичную дробь переносим запятую в делимом и делителе вправо на одинаковое число знаков, пока делитель не станет натуральным: $7{,}2:0{,}9=72:9=8$. Умножение на $10, 100$ переносит запятую вправо, деление — влево. Типичная ошибка: $0{,}2\\cdot0{,}3=0{,}6$ — правильно $0{,}06$.',
    'To add or subtract decimals, line up the decimal points, pad with zeros to the same number of places, work as with whole numbers and put the point in the same column: $4.7+2.35=4.70+2.35=7.05$. To multiply, ignore the points, multiply, and then mark off as many decimal places as the factors have together: $2.5\\cdot1.4$: $25\\cdot14=350$, two places in total, $3.50=3.5$. To divide by a decimal, move the point in both numbers right by the same number of places until the divisor is a whole number: $7.2:0.9=72:9=8$. Multiplying by $10, 100$ moves the point right, dividing moves it left. Typical mistake: writing $0.2\\cdot0.3=0.6$ — the correct product is $0.06$.',
  ),
  templates: {
    easy: (r) => {
      const A = r.int(105, 9999);
      const B = r.int(11, 999) * r.pick([1, 10]);
      const plus = r.int(0, 1) === 0;
      const [P, Q] = plus ? [A, B] : [Math.max(A, B) + r.int(100, 900), Math.min(A, B)];
      const v = plus ? (P + Q) / 100 : (P - Q) / 100;
      const sym = plus ? '+' : '-';
      return num(
        T(
          `Hisoblang: $${dc(P / 100)} ${sym} ${dc(Q / 100)}$`,
          `Вычислите: $${dc(P / 100)} ${sym} ${dc(Q / 100)}$`,
          `Compute $${dp(P / 100)} ${sym} ${dp(Q / 100)}$.`,
        ),
        v,
        [
          T(
            `Vergulni vergul ostiga yozamiz: $${(P / 100).toFixed(2).replace('.', '{,}')} ${sym} ${(Q / 100).toFixed(2).replace('.', '{,}')}$`,
            `Пишем запятую под запятой: $${(P / 100).toFixed(2).replace('.', '{,}')} ${sym} ${(Q / 100).toFixed(2).replace('.', '{,}')}$`,
            `Line up the points: $${(P / 100).toFixed(2)} ${sym} ${(Q / 100).toFixed(2)}$`,
          ),
          T(`$= ${dc(v)}$`, `$= ${dc(v)}$`, `$= ${dp(v)}$`),
        ],
        [
          T(
            `$${dc(P / 100)}$ va $${dc(Q / 100)}$ ning vergullarini bir ustunga tekislang.`,
            `Выровняйте запятые чисел $${dc(P / 100)}$ и $${dc(Q / 100)}$ в один столбик.`,
            `Line up the decimal points of $${dp(P / 100)}$ and $${dp(Q / 100)}$ in one column.`,
          ),
          T(
            `Kam xonali songa oxiridan nol qo'shing: $${(P / 100).toFixed(2).replace('.', '{,}')} ${sym} ${(Q / 100).toFixed(2).replace('.', '{,}')}$.`,
            `Допишите нули к числу с меньшим числом знаков: $${(P / 100).toFixed(2).replace('.', '{,}')} ${sym} ${(Q / 100).toFixed(2).replace('.', '{,}')}$.`,
            `Pad the shorter decimal with zeros: $${(P / 100).toFixed(2)} ${sym} ${(Q / 100).toFixed(2)}$.`,
          ),
          T(
            `${plus ? "Natural sonlar kabi qo'shing" : 'Natural sonlar kabi ayiring'}: $${P} ${sym} ${Q}$, so'ng o'ngdan $2$ ta raqamni ajrating.`,
            `${plus ? 'Сложите' : 'Вычтите'} как натуральные числа: $${P} ${sym} ${Q}$, затем отделите $2$ цифры справа.`,
            `${plus ? 'Add' : 'Subtract'} as whole numbers: $${P} ${sym} ${Q}$, then mark off $2$ places from the right.`,
          ),
        ],
        `Rational(${P}, 100) ${sym} Rational(${Q}, 100)`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const A = r.int(11, 99);
        const B = r.int(2, 99);
        const v = (A * B) / 100;
        return num(
          T(
            `Hisoblang: $${dc(A / 10)}\\cdot ${dc(B / 10)}$`,
            `Вычислите: $${dc(A / 10)}\\cdot ${dc(B / 10)}$`,
            `Compute $${dp(A / 10)}\\cdot ${dp(B / 10)}$.`,
          ),
          v,
          [
            T(
              `Vergulsiz: $${A}\\cdot ${B} = ${A * B}$`,
              `Без запятых: $${A}\\cdot ${B} = ${A * B}$`,
              `Without the points: $${A}\\cdot ${B} = ${A * B}$`,
            ),
            T(
              `Jami $2$ ta o'nli xona: $${dc(v)}$`,
              `Всего $2$ знака после запятой: $${dc(v)}$`,
              `Two decimal places in total: $${dp(v)}$`,
            ),
          ],
          [
            T(
              `Avval vergullarga e'tibor bermay ko'paytiring: $${A}\\cdot ${B}$.`,
              `Сначала перемножьте, не обращая внимания на запятые: $${A}\\cdot ${B}$.`,
              `First multiply ignoring the decimal points: $${A}\\cdot ${B}$.`,
            ),
            T(
              `$${dc(A / 10)}$ va $${dc(B / 10)}$ da verguldan keyin nechta raqam bor?`,
              `Сколько цифр после запятой в $${dc(A / 10)}$ и в $${dc(B / 10)}$?`,
              `How many decimal places do $${dp(A / 10)}$ and $${dp(B / 10)}$ have?`,
            ),
            T(
              "Javobda o'ngdan $2$ ta raqamni vergul bilan ajrating.",
              'В ответе отделите запятой $2$ цифры справа.',
              'Mark off $2$ decimal places from the right.',
            ),
          ],
          `Rational(${A}, 10)*Rational(${B}, 10)`,
        );
      }
      let B = r.int(2, 29);
      if (B % 10 === 0) B += 1;
      const q0 = r.int(3, 40);
      const q = q0 === 10 ? 11 : q0; // "multiply by 10" in the hint must not read as the answer
      const A = B * q;
      return num(
        T(
          `Hisoblang: $${dc(A / 10)} : ${dc(B / 10)}$`,
          `Вычислите: $${dc(A / 10)} : ${dc(B / 10)}$`,
          `Compute $${dp(A / 10)} : ${dp(B / 10)}$.`,
        ),
        q,
        [
          T(
            `Vergulni ikkala sonda $1$ xona o'ngga suramiz: $${A} : ${B}$`,
            `Переносим запятую в обоих числах на $1$ знак вправо: $${A} : ${B}$`,
            `Move the point one place right in both: $${A} : ${B}$`,
          ),
          T(`$${A} : ${B} = ${q}$`, `$${A} : ${B} = ${q}$`, `$${A} : ${B} = ${q}$`),
        ],
        [
          T(
            "Bo'luvchini natural songa aylantiring.",
            'Сделайте делитель натуральным числом.',
            'Make the divisor a whole number.',
          ),
          T(
            "Buning uchun ikkala sonni $10$ ga ko'paytiring.",
            'Для этого умножьте оба числа на $10$.',
            'Multiply both numbers by $10$.',
          ),
          T(
            `Endi $${A} : ${B}$ ni hisoblang.`,
            `Теперь вычислите $${A} : ${B}$.`,
            `Now compute $${A} : ${B}$.`,
          ),
        ],
        `Rational(${A}, 10)/Rational(${B}, 10)`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const price = r.int(10, 40) * 500;
        let m = r.int(11, 49);
        if (m % 10 === 0) m += 1;
        const total = (price * m) / 10;
        const M = (Math.floor(total / 50000) + 1) * 50000;
        const v = M - total;
        return num(
          T(
            `$1$ kg olma $${price}$ so'm turadi. Onam $${dc(m / 10)}$ kg olma olib, $${M}$ so'm berdi. Qancha qaytim olinadi?`,
            `$1$ кг яблок стоит $${price}$ сумов. Мама купила $${dc(m / 10)}$ кг яблок и дала $${M}$ сумов. Сколько сдачи она получит?`,
            `$1$ kg of apples costs $${price}$ soum. Mum buys $${dp(m / 10)}$ kg and pays $${M}$ soum. How much change does she get?`,
          ),
          v,
          [
            T(
              `Narx: $${price}\\cdot ${dc(m / 10)} = ${total}$ so'm`,
              `Стоимость: $${price}\\cdot ${dc(m / 10)} = ${total}$ сумов`,
              `Cost: $${price}\\cdot ${dp(m / 10)} = ${total}$ soum`,
            ),
            T(
              `Qaytim: $${M} - ${total} = ${v}$ so'm`,
              `Сдача: $${M} - ${total} = ${v}$ сумов`,
              `Change: $${M} - ${total} = ${v}$ soum`,
            ),
          ],
          [
            T(
              'Avval xarid qancha turishini toping.',
              'Сначала найдите стоимость покупки.',
              'First find the cost of the purchase.',
            ),
            T(
              `$${price}$ ni $${dc(m / 10)}$ ga ko'paytiring: $${price}\\cdot ${m} : 10$.`,
              `Умножьте $${price}$ на $${dc(m / 10)}$: $${price}\\cdot ${m} : 10$.`,
              `Multiply $${price}$ by $${dp(m / 10)}$: $${price}\\cdot ${m} : 10$.`,
            ),
            T(
              `Berilgan puldan ayiring.`,
              `Вычтите из данной суммы.`,
              `Subtract from the amount paid.`,
            ),
          ],
          `${M} - ${price}*Rational(${m}, 10)`,
        );
      }
      let V = r.int(401, 899);
      let t = r.int(11, 39);
      if (V % 10 === 0) V += 1;
      if (t % 10 === 0) t += 1;
      const v = (V * t) / 100;
      return num(
        T(
          `Avtomobil $${dc(V / 10)}$ km/soat tezlik bilan $${dc(t / 10)}$ soat yurdi. U qancha masofani bosib o'tdi (km)?`,
          `Автомобиль ехал $${dc(t / 10)}$ ч со скоростью $${dc(V / 10)}$ км/ч. Какое расстояние он проехал (км)?`,
          `A car travels at $${dp(V / 10)}$ km/h for $${dp(t / 10)}$ hours. How far does it go (km)?`,
        ),
        v,
        [
          T(
            `$s = v\\cdot t = ${dc(V / 10)}\\cdot ${dc(t / 10)}$`,
            `$s = v\\cdot t = ${dc(V / 10)}\\cdot ${dc(t / 10)}$`,
            `$s = v\\cdot t = ${dp(V / 10)}\\cdot ${dp(t / 10)}$`,
          ),
          T(
            `$${V}\\cdot ${t} = ${V * t}$, $2$ ta o'nli xona: $${dc(v)}$ km`,
            `$${V}\\cdot ${t} = ${V * t}$, $2$ знака: $${dc(v)}$ км`,
            `$${V}\\cdot ${t} = ${V * t}$, two places: $${dp(v)}$ km`,
          ),
        ],
        [
          T(
            "Masofa, tezlik va vaqt qanday bog'langan?",
            'Как связаны путь, скорость и время?',
            'How are distance, speed and time related?',
          ),
          T(
            "$s = v\\cdot t$ — o'nli kasrlarni ko'paytiring.",
            '$s = v\\cdot t$ — перемножьте десятичные дроби.',
            '$s = v\\cdot t$ — multiply the decimals.',
          ),
          T(
            `$${V}\\cdot ${t}$ ni hisoblab, $2$ ta xonani ajrating.`,
            `Вычислите $${V}\\cdot ${t}$ и отделите $2$ знака.`,
            `Compute $${V}\\cdot ${t}$ and mark off $2$ places.`,
          ),
        ],
        `Rational(${V}, 10)*Rational(${t}, 10)`,
      );
    },
  },
};

const volumeBox: SkillDef = {
  id: 'g5-volume-box',
  title: T(
    "To'g'ri burchakli parallelepiped hajmi",
    'Объём прямоугольного параллелепипеда',
    'Volume of a rectangular box',
  ),
  theory: T(
    "To'g'ri burchakli parallelepiped (quti, g'isht shakli) uchta o'lchovga ega: uzunlik $a$, eni $b$ va balandlik $c$. Uning hajmi $V=a\\cdot b\\cdot c$, ya'ni asos yuzi $S=ab$ ning balandlikka ko'paytmasi. Kub uchun barcha qirralar teng: $V=a^3$. Hajm kub birliklarda o'lchanadi: $\\text{sm}^3$, $\\text{dm}^3$, $\\text{m}^3$. Bog'lanishlar: $1\\,\\text{dm}^3=1000\\,\\text{sm}^3=1$ litr, $1\\,\\text{m}^3=1000\\,\\text{dm}^3$. Misol: $5\\times4\\times3$ sm o'lchamli qutining hajmi $5\\cdot4\\cdot3=60\\,\\text{sm}^3$. Agar hajm va ikki o'lcham ma'lum bo'lsa, uchinchisi bo'lish orqali topiladi: $c=V:(a\\cdot b)$. Hisoblashdan oldin barcha o'lchamlarni bir xil birlikka keltiring. Tipik xato: o'lchamlarni qo'shish yoki $1\\,\\text{dm}^3=100\\,\\text{sm}^3$ deb o'ylash.",
    'Прямоугольный параллелепипед (форма коробки, кирпича) имеет три измерения: длину $a$, ширину $b$ и высоту $c$. Его объём $V=a\\cdot b\\cdot c$, то есть площадь основания $S=ab$, умноженная на высоту. У куба все рёбра равны: $V=a^3$. Объём измеряют в кубических единицах: $\\text{см}^3$, $\\text{дм}^3$, $\\text{м}^3$. Связи: $1\\,\\text{дм}^3=1000\\,\\text{см}^3=1$ литр, $1\\,\\text{м}^3=1000\\,\\text{дм}^3$. Пример: коробка $5\\times4\\times3$ см имеет объём $5\\cdot4\\cdot3=60\\,\\text{см}^3$. Если известны объём и два измерения, третье находят делением: $c=V:(a\\cdot b)$. Перед вычислением переведите все размеры в одинаковые единицы. Типичная ошибка: складывать измерения или считать $1\\,\\text{дм}^3=100\\,\\text{см}^3$.',
    'A rectangular box (cuboid) has three dimensions: length $a$, width $b$ and height $c$. Its volume is $V=a\\cdot b\\cdot c$, i.e. the base area $S=ab$ times the height. For a cube all edges are equal: $V=a^3$. Volume is measured in cubic units: $\\text{cm}^3$, $\\text{dm}^3$, $\\text{m}^3$. Conversions: $1\\,\\text{dm}^3=1000\\,\\text{cm}^3=1$ litre and $1\\,\\text{m}^3=1000\\,\\text{dm}^3$. Example: a $5\\times4\\times3$ cm box has volume $5\\cdot4\\cdot3=60\\,\\text{cm}^3$. If the volume and two dimensions are known, the third is found by division: $c=V:(a\\cdot b)$. Convert all lengths to the same unit before calculating. Typical mistake: adding the dimensions, or thinking $1\\,\\text{dm}^3=100\\,\\text{cm}^3$.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(3, 15);
      const b = r.int(2, 12);
      const c = r.int(2, 10);
      const v = a * b * c;
      return num(
        T(
          `O'lchamlari $${a}$ sm, $${b}$ sm va $${c}$ sm bo'lgan to'g'ri burchakli parallelepiped hajmini toping ($\\text{sm}^3$).`,
          `Найдите объём прямоугольного параллелепипеда с измерениями $${a}$ см, $${b}$ см и $${c}$ см ($\\text{см}^3$).`,
          `Find the volume of a rectangular box measuring $${a}$ cm by $${b}$ cm by $${c}$ cm (in $\\text{cm}^3$).`,
        ),
        v,
        [
          T(`$V = a\\cdot b\\cdot c$`, `$V = a\\cdot b\\cdot c$`, `$V = a\\cdot b\\cdot c$`),
          T(
            `$V = ${a}\\cdot ${b}\\cdot ${c} = ${a * b}\\cdot ${c} = ${v}\\ \\text{sm}^3$`,
            `$V = ${a}\\cdot ${b}\\cdot ${c} = ${a * b}\\cdot ${c} = ${v}\\ \\text{см}^3$`,
            `$V = ${a}\\cdot ${b}\\cdot ${c} = ${a * b}\\cdot ${c} = ${v}\\ \\text{cm}^3$`,
          ),
        ],
        [
          T('Hajm formulasini eslang.', 'Вспомните формулу объёма.', 'Recall the volume formula.'),
          T(
            "Uchala o'lchamni ko'paytirish kerak.",
            'Нужно перемножить все три измерения.',
            'Multiply all three dimensions.',
          ),
          T(
            `Avval $${a}\\cdot ${b}$, keyin $${c}$ ga.`,
            `Сначала $${a}\\cdot ${b}$, затем на $${c}$.`,
            `First $${a}\\cdot ${b}$, then by $${c}$.`,
          ),
        ],
        `${a}*${b}*${c}`,
      );
    },
    medium: (r) => {
      if (r.int(0, 2) === 0) {
        const a = r.int(2, 12);
        const v = a ** 3;
        return num(
          T(
            `Kubning hajmi $${v}\\ \\text{sm}^3$. Uning qirrasini toping (sm).`,
            `Объём куба $${v}\\ \\text{см}^3$. Найдите его ребро (см).`,
            `A cube has volume $${v}\\ \\text{cm}^3$. Find its edge (cm).`,
          ),
          a,
          [
            T(
              `$V = a^3$, demak $a\\cdot a\\cdot a = ${v}$`,
              `$V = a^3$, значит $a\\cdot a\\cdot a = ${v}$`,
              `$V = a^3$, so $a\\cdot a\\cdot a = ${v}$`,
            ),
            T(
              `$${a}^3 = ${v}$, $a = ${a}$ sm`,
              `$${a}^3 = ${v}$, $a = ${a}$ см`,
              `$${a}^3 = ${v}$, so $a = ${a}$ cm`,
            ),
          ],
          [
            T(
              'Kub hajmi qanday topiladi?',
              'Как найти объём куба?',
              'How is the volume of a cube found?',
            ),
            T(
              'Qaysi sonning kubi $' + v + '$ ga teng?',
              'Куб какого числа равен $' + v + '$?',
              'Which number cubed gives $' + v + '$?',
            ),
            T(
              "Kichik sonlarni sinab ko'ring: $2^3, 3^3, 4^3, \\dots$",
              'Попробуйте небольшие числа: $2^3, 3^3, 4^3, \\dots$',
              'Try small numbers: $2^3, 3^3, 4^3, \\dots$',
            ),
          ],
          `${v}**Rational(1, 3)`,
        );
      }
      const a = r.int(3, 15);
      const b = r.int(2, 12);
      const c = r.int(2, 12);
      const V = a * b * c;
      return num(
        T(
          `Parallelepiped hajmi $${V}\\ \\text{sm}^3$, uzunligi $${a}$ sm, eni $${b}$ sm. Balandligini toping (sm).`,
          `Объём параллелепипеда $${V}\\ \\text{см}^3$, длина $${a}$ см, ширина $${b}$ см. Найдите высоту (см).`,
          `A box has volume $${V}\\ \\text{cm}^3$, length $${a}$ cm and width $${b}$ cm. Find its height (cm).`,
        ),
        c,
        [
          T(
            `Asos yuzi: $${a}\\cdot ${b} = ${a * b}\\ \\text{sm}^2$`,
            `Площадь основания: $${a}\\cdot ${b} = ${a * b}\\ \\text{см}^2$`,
            `Base area: $${a}\\cdot ${b} = ${a * b}\\ \\text{cm}^2$`,
          ),
          T(
            `$c = ${V} : ${a * b} = ${c}$ sm`,
            `$c = ${V} : ${a * b} = ${c}$ см`,
            `$c = ${V} : ${a * b} = ${c}$ cm`,
          ),
        ],
        [
          T(
            '$V = a\\cdot b\\cdot c$ dan $c$ ni ifodalang.',
            'Выразите $c$ из $V = a\\cdot b\\cdot c$.',
            'Solve $V = a\\cdot b\\cdot c$ for $c$.',
          ),
          T(
            'Avval asos yuzini toping.',
            'Сначала найдите площадь основания.',
            'Find the base area first.',
          ),
          T(
            "Hajmni asos yuziga bo'ling.",
            'Разделите объём на площадь основания.',
            'Divide the volume by the base area.',
          ),
        ],
        `Rational(${V}, ${a}*${b})`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const a = r.int(3, 10) * 10;
        const b = r.int(2, 6) * 10;
        const h = r.int(2, 5) * 10;
        const c = h + r.int(1, 3) * 10;
        const v = (a * b * h) / 1000;
        return num(
          T(
            `Akvariumning uzunligi $${a}$ sm, eni $${b}$ sm, balandligi $${c}$ sm. Unga $${h}$ sm balandlikkacha suv quyildi. Akvariumda necha litr suv bor?`,
            `Аквариум имеет длину $${a}$ см, ширину $${b}$ см и высоту $${c}$ см. В него налили воду до высоты $${h}$ см. Сколько литров воды в аквариуме?`,
            `An aquarium is $${a}$ cm long, $${b}$ cm wide and $${c}$ cm high. Water is poured in to a height of $${h}$ cm. How many litres of water are in it?`,
          ),
          v,
          [
            T(
              `Suv hajmi: $${a}\\cdot ${b}\\cdot ${h} = ${a * b * h}\\ \\text{sm}^3$ (balandlik $${c}$ emas, $${h}$!)`,
              `Объём воды: $${a}\\cdot ${b}\\cdot ${h} = ${a * b * h}\\ \\text{см}^3$ (высота $${h}$, а не $${c}$!)`,
              `Water volume: $${a}\\cdot ${b}\\cdot ${h} = ${a * b * h}\\ \\text{cm}^3$ (height $${h}$, not $${c}$!)`,
            ),
            T(
              `$1\\ \\text{l} = 1000\\ \\text{sm}^3$: $${a * b * h} : 1000 = ${v}$ l`,
              `$1\\ \\text{л} = 1000\\ \\text{см}^3$: $${a * b * h} : 1000 = ${v}$ л`,
              `$1\\ \\text{L} = 1000\\ \\text{cm}^3$: $${a * b * h} : 1000 = ${v}$ L`,
            ),
          ],
          [
            T(
              'Suv qanday shaklni egallaydi? Uning balandligi qancha?',
              'Какую форму занимает вода? Какова её высота?',
              'What shape does the water fill? How tall is it?',
            ),
            T(
              `Suv hajmi $= ${a}\\cdot ${b}\\cdot ${h}$.`,
              `Объём воды $= ${a}\\cdot ${b}\\cdot ${h}$.`,
              `Water volume $= ${a}\\cdot ${b}\\cdot ${h}$.`,
            ),
            T(
              "$\\text{sm}^3$ ni litrga o'tkazing: $1000$ ga bo'ling.",
              'Переведите $\\text{см}^3$ в литры: разделите на $1000$.',
              'Convert $\\text{cm}^3$ to litres: divide by $1000$.',
            ),
          ],
          `${a}*${b}*${h}/Integer(1000)`,
        );
      }
      const k = r.pick([2, 3, 5]);
      const x = r.int(2, 8);
      const y = r.int(2, 6);
      const z = r.int(1, 5);
      const v = x * y * z;
      return num(
        T(
          `O'lchamlari $${x * k}\\times${y * k}\\times${z * k}$ sm bo'lgan qutiga qirrasi $${k}$ sm bo'lgan kubiklar zich joylashtiriladi. Qutiga nechta kubik sig'adi?`,
          `В коробку размером $${x * k}\\times${y * k}\\times${z * k}$ см плотно укладывают кубики с ребром $${k}$ см. Сколько кубиков поместится?`,
          `Cubes with edge $${k}$ cm are packed tightly into a $${x * k}\\times${y * k}\\times${z * k}$ cm box. How many cubes fit?`,
        ),
        v,
        [
          T(
            `Har yo'nalishda: $${x * k}:${k}=${x}$, $${y * k}:${k}=${y}$, $${z * k}:${k}=${z}$ ta`,
            `По каждому направлению: $${x * k}:${k}=${x}$, $${y * k}:${k}=${y}$, $${z * k}:${k}=${z}$`,
            `Along each edge: $${x * k}:${k}=${x}$, $${y * k}:${k}=${y}$, $${z * k}:${k}=${z}$`,
          ),
          T(
            `Jami: $${x}\\cdot ${y}\\cdot ${z} = ${v}$ ta kubik`,
            `Всего: $${x}\\cdot ${y}\\cdot ${z} = ${v}$ кубиков`,
            `Total: $${x}\\cdot ${y}\\cdot ${z} = ${v}$ cubes`,
          ),
        ],
        [
          T(
            "Uzunlik bo'ylab nechta kubik qator turadi?",
            'Сколько кубиков встанет вдоль длины?',
            'How many cubes fit along the length?',
          ),
          T(
            `Har bir o'lchamni $${k}$ ga bo'ling.`,
            `Разделите каждое измерение на $${k}$.`,
            `Divide each dimension by $${k}$.`,
          ),
          T(
            "Uch natijani ko'paytiring (yoki hajmlarni bo'ling).",
            'Перемножьте три результата (или разделите объёмы).',
            'Multiply the three results (or divide the volumes).',
          ),
        ],
        `Rational(${x * k}*${y * k}*${z * k}, ${k}**3)`,
      );
    },
  },
};

const anglesMeasure: SkillDef = {
  id: 'g5-angles-measure',
  title: T(
    "Burchakni o'lchash, transportir",
    'Измерение углов, транспортир',
    'Measuring angles with a protractor',
  ),
  theory: T(
    "Burchak gradusda o'lchanadi: yoyiq burchak $180^\\circ$, to'g'ri burchak $90^\\circ$. $90^\\circ$ dan kichik burchak — o'tkir, $90^\\circ$ dan katta, lekin $180^\\circ$ dan kichik — o'tmas. Transportir bilan o'lchashda uning markazi burchak uchiga qo'yiladi, nol chizig'i bir tomon bo'ylab yo'naltiriladi va ikkinchi tomon kesib o'tgan shkala o'qiladi. Transportirda ikki shkala bor (ichki va tashqi) — nol turgan shkaladan foydalaning. Agar tomonlar shkalaning $30^\\circ$ va $115^\\circ$ belgilaridan o'tsa, burchak $115-30=85^\\circ$. Burchak ichidan nur o'tsa, burchaklar qo'shiladi: $\\angle AOB=\\angle AOC+\\angle COB$. Bissektrisa burchakni teng ikkiga bo'ladi. Soat millari orasidagi burchak: har soat oralig'i $30^\\circ$. Tipik xato: noto'g'ri shkalani o'qish — $30^\\circ$ o'rniga $150^\\circ$ yozish.",
    'Углы измеряют в градусах: развёрнутый угол $180^\\circ$, прямой — $90^\\circ$. Угол меньше $90^\\circ$ — острый, больше $90^\\circ$, но меньше $180^\\circ$ — тупой. При измерении транспортиром его центр совмещают с вершиной угла, нулевую линию направляют по одной стороне и читают шкалу там, где проходит вторая сторона. На транспортире две шкалы (внутренняя и внешняя) — пользуйтесь той, на которой стоит нуль. Если стороны проходят через деления $30^\\circ$ и $115^\\circ$, угол равен $115-30=85^\\circ$. Если внутри угла проходит луч, углы складываются: $\\angle AOB=\\angle AOC+\\angle COB$. Биссектриса делит угол пополам. Угол между стрелками часов: одно часовое деление — $30^\\circ$. Типичная ошибка: прочитать не ту шкалу — записать $150^\\circ$ вместо $30^\\circ$.',
    'Angles are measured in degrees: a straight angle is $180^\\circ$, a right angle $90^\\circ$. An angle less than $90^\\circ$ is acute; between $90^\\circ$ and $180^\\circ$ it is obtuse. To measure with a protractor, put its centre on the vertex, lay the zero line along one arm, and read the scale where the other arm crosses. A protractor has two scales (inner and outer) — use the one that starts at zero on your arm. If the arms pass through $30^\\circ$ and $115^\\circ$, the angle is $115-30=85^\\circ$. If a ray lies inside an angle, the parts add up: $\\angle AOB=\\angle AOC+\\angle COB$. A bisector splits an angle into two equal halves. On a clock face, one hour mark is $30^\\circ$. Typical mistake: reading the wrong scale — writing $150^\\circ$ instead of $30^\\circ$.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(0, 20) * 5;
      const b = a + r.int(4, 30) * 5;
      const B = Math.min(b, 180);
      const v = B - a;
      return num(
        T(
          `Transportirda burchakning bir tomoni $${a}^\\circ$ belgisidan, ikkinchisi $${B}^\\circ$ belgisidan o'tadi (bitta shkala). Burchak necha gradus?`,
          `На транспортире одна сторона угла проходит через деление $${a}^\\circ$, другая — через $${B}^\\circ$ (одна шкала). Сколько градусов угол?`,
          `On a protractor one arm passes $${a}^\\circ$ and the other passes $${B}^\\circ$ (same scale). How many degrees is the angle?`,
        ),
        v,
        [
          T(
            'Burchak — ikki belgi orasidagi farq.',
            'Угол — разность двух делений.',
            'The angle is the difference of the two readings.',
          ),
          T(
            `$${B}^\\circ - ${a}^\\circ = ${v}^\\circ$`,
            `$${B}^\\circ - ${a}^\\circ = ${v}^\\circ$`,
            `$${B}^\\circ - ${a}^\\circ = ${v}^\\circ$`,
          ),
        ],
        [
          T(
            'Tomonlardan biri nolda turmasa nima qilinadi?',
            'Что делать, если сторона не на нуле?',
            'What if neither arm is on zero?',
          ),
          T(
            "Ikki ko'rsatkichning ayirmasini oling.",
            'Возьмите разность двух показаний.',
            'Subtract the two readings.',
          ),
          T(`$${B} - ${a}$ ni hisoblang.`, `Вычислите $${B} - ${a}$.`, `Compute $${B} - ${a}$.`),
        ],
        `Abs(${B} - ${a})`,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.int(5, 34) * 5;
        return num(
          T(
            `$AOB$ — yoyiq burchak, $OC$ nur uning ichida, $\\angle AOC = ${a}^\\circ$. $\\angle COB$ ni toping.`,
            `$AOB$ — развёрнутый угол, луч $OC$ внутри него, $\\angle AOC = ${a}^\\circ$. Найдите $\\angle COB$.`,
            `$AOB$ is a straight angle, ray $OC$ is inside it and $\\angle AOC = ${a}^\\circ$. Find $\\angle COB$.`,
          ),
          180 - a,
          [
            T(
              'Yoyiq burchak $180^\\circ$: $\\angle AOC + \\angle COB = 180^\\circ$',
              'Развёрнутый угол $180^\\circ$: $\\angle AOC + \\angle COB = 180^\\circ$',
              'A straight angle is $180^\\circ$: $\\angle AOC + \\angle COB = 180^\\circ$',
            ),
            T(
              `$\\angle COB = 180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$`,
              `$\\angle COB = 180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$`,
              `$\\angle COB = 180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$`,
            ),
          ],
          [
            T(
              'Yoyiq burchak necha gradus?',
              'Сколько градусов в развёрнутом угле?',
              'How many degrees is a straight angle?',
            ),
            T(
              'Ikki burchak birgalikda yoyiq burchakni hosil qiladi.',
              'Два угла вместе составляют развёрнутый.',
              'The two angles together make the straight angle.',
            ),
            T(`$180 - ${a}$`, `$180 - ${a}$`, `$180 - ${a}$`),
          ],
          `180 - ${a}`,
        );
      }
      if (kind === 1) {
        const h = r.int(8, 85);
        return num(
          T(
            `$\\angle AOB = ${2 * h}^\\circ$, $OK$ — uning bissektrisasi. $\\angle AOK$ ni toping.`,
            `$\\angle AOB = ${2 * h}^\\circ$, $OK$ — его биссектриса. Найдите $\\angle AOK$.`,
            `$\\angle AOB = ${2 * h}^\\circ$ and $OK$ is its bisector. Find $\\angle AOK$.`,
          ),
          h,
          [
            T(
              "Bissektrisa burchakni teng ikkiga bo'ladi.",
              'Биссектриса делит угол пополам.',
              'A bisector halves the angle.',
            ),
            T(
              `$${2 * h}^\\circ : 2 = ${h}^\\circ$`,
              `$${2 * h}^\\circ : 2 = ${h}^\\circ$`,
              `$${2 * h}^\\circ : 2 = ${h}^\\circ$`,
            ),
          ],
          [
            T('Bissektrisa nima?', 'Что такое биссектриса?', 'What is a bisector?'),
            T(
              "U burchakni ikkita teng burchakka bo'ladi.",
              'Она делит угол на два равных угла.',
              'It splits the angle into two equal angles.',
            ),
            T(
              `$${2 * h}$ ni $2$ ga bo'ling.`,
              `Разделите $${2 * h}$ на $2$.`,
              `Divide $${2 * h}$ by $2$.`,
            ),
          ],
          `Rational(${2 * h}, 2)`,
        );
      }
      const A = r.int(60, 170);
      const b = r.int(10, A - 10);
      return num(
        T(
          `$\\angle AOB = ${A}^\\circ$, $OC$ nur burchak ichida, $\\angle AOC = ${b}^\\circ$. $\\angle COB$ ni toping.`,
          `$\\angle AOB = ${A}^\\circ$, луч $OC$ внутри угла, $\\angle AOC = ${b}^\\circ$. Найдите $\\angle COB$.`,
          `$\\angle AOB = ${A}^\\circ$, ray $OC$ lies inside it and $\\angle AOC = ${b}^\\circ$. Find $\\angle COB$.`,
        ),
        A - b,
        [
          T(
            '$\\angle AOB = \\angle AOC + \\angle COB$',
            '$\\angle AOB = \\angle AOC + \\angle COB$',
            '$\\angle AOB = \\angle AOC + \\angle COB$',
          ),
          T(
            `$\\angle COB = ${A}^\\circ - ${b}^\\circ = ${A - b}^\\circ$`,
            `$\\angle COB = ${A}^\\circ - ${b}^\\circ = ${A - b}^\\circ$`,
            `$\\angle COB = ${A}^\\circ - ${b}^\\circ = ${A - b}^\\circ$`,
          ),
        ],
        [
          T(
            "Chizma chizing: $OC$ burchakni ikki qismga bo'ladi.",
            'Сделайте чертёж: $OC$ делит угол на две части.',
            'Draw it: $OC$ splits the angle into two parts.',
          ),
          T(
            "Qismlar yig'indisi butun burchakka teng.",
            'Сумма частей равна всему углу.',
            'The parts add up to the whole angle.',
          ),
          T(`$${A} - ${b}$`, `$${A} - ${b}$`, `$${A} - ${b}$`),
        ],
        `${A} - ${b}`,
      );
    },
    hard: (r) => {
      const h = r.int(1, 11);
      const m = r.pick([0, 10, 20, 30, 40, 50]);
      const hour = 30 * h + m / 2;
      const minute = 6 * m;
      const d = Math.abs(hour - minute);
      const v = Math.min(d, 360 - d);
      const mm = String(m).padStart(2, '0');
      return num(
        T(
          `Soat $${h}{:}${mm}$ ni ko'rsatmoqda. Soat va minut millari orasidagi (kichik) burchakni toping.`,
          `Часы показывают $${h}{:}${mm}$. Найдите (меньший) угол между часовой и минутной стрелками.`,
          `A clock shows $${h}{:}${mm}$. Find the (smaller) angle between the hour and minute hands.`,
        ),
        v,
        [
          T(
            `Minut mili: $6^\\circ\\cdot ${m} = ${minute}^\\circ$; soat mili: $30^\\circ\\cdot ${h} + 0{,}5^\\circ\\cdot ${m} = ${dc(hour)}^\\circ$ (12 dan boshlab)`,
            `Минутная: $6^\\circ\\cdot ${m} = ${minute}^\\circ$; часовая: $30^\\circ\\cdot ${h} + 0{,}5^\\circ\\cdot ${m} = ${dc(hour)}^\\circ$ (от 12)`,
            `Minute hand: $6^\\circ\\cdot ${m} = ${minute}^\\circ$; hour hand: $30^\\circ\\cdot ${h} + 0.5^\\circ\\cdot ${m} = ${dp(hour)}^\\circ$ (from 12)`,
          ),
          T(
            `Farq $${dc(d)}^\\circ$; kichik burchak $${dc(v)}^\\circ$`,
            `Разность $${dc(d)}^\\circ$; меньший угол $${dc(v)}^\\circ$`,
            `Difference $${dp(d)}^\\circ$; smaller angle $${dp(v)}^\\circ$`,
          ),
        ],
        [
          T(
            `Minut mili har daqiqada $6^\\circ$ ga, soat mili har soatda $30^\\circ$ ga buriladi. $${h}{:}${mm}$ da har biri 12 dan qancha burilgan?`,
            `Минутная стрелка поворачивается на $6^\\circ$ в минуту, часовая — на $30^\\circ$ в час. На сколько каждая отошла от 12 в $${h}{:}${mm}$?`,
            `The minute hand turns $6^\\circ$ per minute, the hour hand $30^\\circ$ per hour. How far from 12 is each at $${h}{:}${mm}$?`,
          ),
          T(
            'Soat mili soatiga $30^\\circ$, daqiqasiga $0{,}5^\\circ$ siljiydi.',
            'Часовая стрелка движется на $30^\\circ$ в час, на $0{,}5^\\circ$ в минуту.',
            'The hour hand moves $30^\\circ$ per hour, $0.5^\\circ$ per minute.',
          ),
          T(
            "Ikki mil burchaklarining farqini oling; $180^\\circ$ dan katta bo'lsa, $360^\\circ$ dan ayiring.",
            'Возьмите разность углов стрелок; если больше $180^\\circ$, вычтите из $360^\\circ$.',
            'Subtract the two hand angles; if over $180^\\circ$, subtract from $360^\\circ$.',
          ),
        ],
        `Min(Abs(30*${h} - Rational(11, 2)*${m}), 360 - Abs(30*${h} - Rational(11, 2)*${m}))`,
      );
    },
  },
};

export const grade5Skills: SkillDef[] = [
  naturalOps,
  powers,
  orderOps,
  numberRay,
  divisibility,
  primes,
  gcdLcm,
  fractionReduce,
  fractionCompare,
  decimals,
  decimalOps,
  volumeBox,
  anglesMeasure,
];
