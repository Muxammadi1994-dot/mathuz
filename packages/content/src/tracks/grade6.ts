import { m, numeric } from '../gen/helpers';
import { L, frac, fracPlain, gcd, steps } from '../gen/text';
import type { SkillDef, UnitDef } from '../gen/types';

const lcm = (a: number, b: number) => (a * b) / gcd(a, b);

export const fractionAdd: SkillDef = {
  id: 'g6-frac-add',
  title: L(
    "Kasrlarni qo'shish va ayirish",
    'Сложение и вычитание дробей',
    'Adding and subtracting fractions',
  ),
  theory: L(
    "Maxrajlari har xil kasrlarni qo'shish uchun ularni umumiy maxrajga keltiramiz (maxrajlarning EKUK i), so'ng suratlarni qo'shamiz: $\\frac{1}{2}+\\frac{1}{3}=\\frac{3}{6}+\\frac{2}{6}=\\frac{5}{6}$. Javobni qisqartirishni unutmang.",
    'Чтобы сложить дроби с разными знаменателями, приводим их к общему знаменателю (НОК знаменателей) и складываем числители: $\\frac{1}{2}+\\frac{1}{3}=\\frac{3}{6}+\\frac{2}{6}=\\frac{5}{6}$. Не забудьте сократить ответ.',
    'To add fractions with different denominators, rewrite them with a common denominator (the LCM) and add the numerators: $\\frac{1}{2}+\\frac{1}{3}=\\frac{3}{6}+\\frac{2}{6}=\\frac{5}{6}$. Always simplify the answer.',
  ),
  templates: {
    easy: (r) => {
      const d = r.int(3, 12);
      const a = r.int(1, d - 1);
      const b = r.int(1, d - 1);
      return numeric(
        L(
          `Hisoblang: ${m(`\\frac{${a}}{${d}} + \\frac{${b}}{${d}}`)}`,
          `Вычислите: ${m(`\\frac{${a}}{${d}} + \\frac{${b}}{${d}}`)}`,
          `Compute ${m(`\\frac{${a}}{${d}} + \\frac{${b}}{${d}}`)}.`,
        ),
        (a + b) / d,
        steps(
          L(
            `Maxrajlar bir xil: ${m(`\\frac{${a}+${b}}{${d}} = \\frac{${a + b}}{${d}}`)}`,
            `Знаменатели равны: ${m(`\\frac{${a}+${b}}{${d}} = \\frac{${a + b}}{${d}}`)}`,
            `Same denominator: ${m(`\\frac{${a}+${b}}{${d}} = \\frac{${a + b}}{${d}}`)}`,
          ),
          L(
            `${m(`= ${frac(a + b, d)}`)}`,
            `${m(`= ${frac(a + b, d)}`)}`,
            `${m(`= ${frac(a + b, d)}`)}`,
          ),
        ),
        [
          L('Maxrajlar bir xilmi?', 'Знаменатели одинаковые?', 'Are the denominators the same?'),
          L(
            "Ha — faqat suratlarni qo'shing.",
            'Да — сложите только числители.',
            'Yes — add only the numerators.',
          ),
          L(
            `${m(`${a}+${b} = ${a + b}`)}; maxraj ${m(d)} qoladi. Qisqartiring.`,
            `${m(`${a}+${b} = ${a + b}`)}; знаменатель ${m(d)}. Сократите.`,
            `${m(`${a}+${b} = ${a + b}`)} over ${m(d)}. Simplify.`,
          ),
        ],
        { answer: fracPlain(a + b, d), verify: `Rational(${a},${d}) + Rational(${b},${d})` },
      );
    },
    medium: (r) => {
      const d1 = r.int(2, 9);
      let d2 = r.int(2, 9);
      if (d2 === d1) d2 = d1 + 1;
      const a = r.int(1, d1 - 1 || 1);
      const b = r.int(1, d2 - 1 || 1);
      const L2 = lcm(d1, d2);
      const n = a * (L2 / d1) + b * (L2 / d2);
      return numeric(
        L(
          `Hisoblang: ${m(`\\frac{${a}}{${d1}} + \\frac{${b}}{${d2}}`)}`,
          `Вычислите: ${m(`\\frac{${a}}{${d1}} + \\frac{${b}}{${d2}}`)}`,
          `Compute ${m(`\\frac{${a}}{${d1}} + \\frac{${b}}{${d2}}`)}.`,
        ),
        n / L2,
        steps(
          L(
            `Umumiy maxraj: ${m(L2)}`,
            `Общий знаменатель: ${m(L2)}`,
            `Common denominator: ${m(L2)}`,
          ),
          L(
            `${m(`\\frac{${a * (L2 / d1)}}{${L2}} + \\frac{${b * (L2 / d2)}}{${L2}} = \\frac{${n}}{${L2}} = ${frac(n, L2)}`)}`,
            `${m(`\\frac{${a * (L2 / d1)}}{${L2}} + \\frac{${b * (L2 / d2)}}{${L2}} = \\frac{${n}}{${L2}} = ${frac(n, L2)}`)}`,
            `${m(`\\frac{${a * (L2 / d1)}}{${L2}} + \\frac{${b * (L2 / d2)}}{${L2}} = \\frac{${n}}{${L2}} = ${frac(n, L2)}`)}`,
          ),
        ),
        [
          L(
            'Maxrajlar har xil. Avval nima qilish kerak?',
            'Знаменатели разные. Что сделать сначала?',
            'The denominators differ. What should you do first?',
          ),
          L(
            `${m(d1)} va ${m(d2)} ning EKUK ini toping: ${m(L2)}.`,
            `Найдите НОК ${m(d1)} и ${m(d2)}: ${m(L2)}.`,
            `Find the LCM of ${m(d1)} and ${m(d2)}: ${m(L2)}.`,
          ),
          L(
            `Har bir kasrni ${m(L2)} maxrajga keltirib, suratlarni qo'shing.`,
            `Приведите каждую дробь к знаменателю ${m(L2)} и сложите числители.`,
            `Rewrite each fraction over ${m(L2)} and add the numerators.`,
          ),
        ],
        { answer: fracPlain(n, L2), verify: `Rational(${a},${d1}) + Rational(${b},${d2})` },
      );
    },
    hard: (r) => {
      const d1 = r.int(2, 8);
      let d2 = r.int(2, 8);
      if (d2 === d1) d2 = d1 + 1;
      const w1 = r.int(2, 5);
      const w2 = r.int(1, w1 - 1);
      const a = r.int(1, d1 - 1 || 1);
      const b = r.int(1, d2 - 1 || 1);
      const v = w1 + a / d1 - (w2 + b / d2);
      const num = (w1 * d1 + a) * d2 - (w2 * d2 + b) * d1;
      const den = d1 * d2;
      return numeric(
        L(
          `Hisoblang: ${m(`${w1}\\frac{${a}}{${d1}} - ${w2}\\frac{${b}}{${d2}}`)}`,
          `Вычислите: ${m(`${w1}\\frac{${a}}{${d1}} - ${w2}\\frac{${b}}{${d2}}`)}`,
          `Compute ${m(`${w1}\\frac{${a}}{${d1}} - ${w2}\\frac{${b}}{${d2}}`)}.`,
        ),
        v,
        steps(
          L(
            `Noto'g'ri kasrga o'tkazamiz: ${m(`\\frac{${w1 * d1 + a}}{${d1}} - \\frac{${w2 * d2 + b}}{${d2}}`)}`,
            `Переводим в неправильные дроби: ${m(`\\frac{${w1 * d1 + a}}{${d1}} - \\frac{${w2 * d2 + b}}{${d2}}`)}`,
            `Convert to improper fractions: ${m(`\\frac{${w1 * d1 + a}}{${d1}} - \\frac{${w2 * d2 + b}}{${d2}}`)}`,
          ),
          L(
            `${m(`= \\frac{${num}}{${den}} = ${frac(num, den)}`)}`,
            `${m(`= \\frac{${num}}{${den}} = ${frac(num, den)}`)}`,
            `${m(`= \\frac{${num}}{${den}} = ${frac(num, den)}`)}`,
          ),
        ),
        [
          L(
            `${m(`${w1}\\frac{${a}}{${d1}}`)} va ${m(`${w2}\\frac{${b}}{${d2}}`)} ni noto'g'ri kasrga o'tkazing: butun qism × maxraj + surat.`,
            `Переведите ${m(`${w1}\\frac{${a}}{${d1}}`)} и ${m(`${w2}\\frac{${b}}{${d2}}`)} в неправильные дроби: целая часть × знаменатель + числитель.`,
            `Turn ${m(`${w1}\\frac{${a}}{${d1}}`)} and ${m(`${w2}\\frac{${b}}{${d2}}`)} into improper fractions: whole part × denominator + numerator.`,
          ),
          L(
            `${m(`${w1}\\frac{${a}}{${d1}} = \\frac{${w1 * d1 + a}}{${d1}}`)}, ${m(`${w2}\\frac{${b}}{${d2}} = \\frac{${w2 * d2 + b}}{${d2}}`)}; endi umumiy maxraj ${m(den)} ga keltiring.`,
            `${m(`${w1}\\frac{${a}}{${d1}} = \\frac{${w1 * d1 + a}}{${d1}}`)}, ${m(`${w2}\\frac{${b}}{${d2}} = \\frac{${w2 * d2 + b}}{${d2}}`)}; теперь приведите к знаменателю ${m(den)}.`,
            `${m(`${w1}\\frac{${a}}{${d1}} = \\frac{${w1 * d1 + a}}{${d1}}`)}, ${m(`${w2}\\frac{${b}}{${d2}} = \\frac{${w2 * d2 + b}}{${d2}}`)}; now bring both to the denominator ${m(den)}.`,
          ),
          L(
            `${m(`\\frac{${(w1 * d1 + a) * d2}}{${den}} - \\frac{${(w2 * d2 + b) * d1}}{${den}}`)} — ayiring va qisqartiring.`,
            `${m(`\\frac{${(w1 * d1 + a) * d2}}{${den}} - \\frac{${(w2 * d2 + b) * d1}}{${den}}`)} — вычтите и сократите.`,
            `${m(`\\frac{${(w1 * d1 + a) * d2}}{${den}} - \\frac{${(w2 * d2 + b) * d1}}{${den}}`)} — subtract and simplify.`,
          ),
        ],
        {
          answer: fracPlain(num, den),
          verify: `${w1} + Rational(${a},${d1}) - ${w2} - Rational(${b},${d2})`,
        },
      );
    },
  },
};

export const fractionOfNumber: SkillDef = {
  id: 'g6-frac-mul',
  title: L(
    "Kasrlarni ko'paytirish va sonning qismi",
    'Умножение дробей и часть числа',
    'Multiplying fractions and parts of a number',
  ),
  theory: L(
    "Kasrlarni ko'paytirishda suratni suratga, maxrajni maxrajga ko'paytiramiz: $\\frac{a}{b}\\cdot\\frac{c}{d}=\\frac{ac}{bd}$. Sonning $\\frac{a}{b}$ qismini topish uchun sonni $b$ ga bo'lib, $a$ ga ko'paytiramiz.",
    'При умножении дробей перемножаем числители и знаменатели: $\\frac{a}{b}\\cdot\\frac{c}{d}=\\frac{ac}{bd}$. Чтобы найти $\\frac{a}{b}$ от числа, делим число на $b$ и умножаем на $a$.',
    'To multiply fractions, multiply numerators and denominators: $\\frac{a}{b}\\cdot\\frac{c}{d}=\\frac{ac}{bd}$. To find $\\frac{a}{b}$ of a number, divide it by $b$ and multiply by $a$.',
  ),
  templates: {
    easy: (r) => {
      const b = r.int(2, 9);
      const a = r.int(1, b - 1);
      const n = b * r.int(2, 12);
      return numeric(
        L(
          `${m(n)} ning ${m(`\\frac{${a}}{${b}}`)} qismini toping.`,
          `Найдите ${m(`\\frac{${a}}{${b}}`)} от числа ${m(n)}.`,
          `Find ${m(`\\frac{${a}}{${b}}`)} of ${m(n)}.`,
        ),
        (n / b) * a,
        steps(
          L(
            `${m(`${n} \\div ${b} = ${n / b}`)}, ${m(`${n / b}\\cdot ${a} = ${(n / b) * a}`)}`,
            `${m(`${n} \\div ${b} = ${n / b}`)}, ${m(`${n / b}\\cdot ${a} = ${(n / b) * a}`)}`,
            `${m(`${n} \\div ${b} = ${n / b}`)}, then ${m(`${n / b}\\cdot ${a} = ${(n / b) * a}`)}`,
          ),
        ),
        [
          L(
            `Bitta ${m(`\\frac{1}{${b}}`)} ulush nechaga teng?`,
            `Чему равна одна доля ${m(`\\frac{1}{${b}}`)}?`,
            `How much is one ${m(`\\frac{1}{${b}}`)} part?`,
          ),
          L(`${m(`${n} \\div ${b}`)}.`, `${m(`${n} \\div ${b}`)}.`, `${m(`${n} \\div ${b}`)}.`),
          L(
            `Endi ${m(a)} ga ko'paytiring.`,
            `Теперь умножьте на ${m(a)}.`,
            `Now multiply by ${m(a)}.`,
          ),
        ],
        { verify: `Rational(${a},${b})*${n}` },
      );
    },
    medium: (r) => {
      const a = r.int(1, 7);
      const b = r.int(a + 1, 9);
      const c = r.int(1, 7);
      const d = r.int(c + 1, 9);
      return numeric(
        L(
          `Hisoblang: ${m(`\\frac{${a}}{${b}} \\cdot \\frac{${c}}{${d}}`)}`,
          `Вычислите: ${m(`\\frac{${a}}{${b}} \\cdot \\frac{${c}}{${d}}`)}`,
          `Compute ${m(`\\frac{${a}}{${b}} \\cdot \\frac{${c}}{${d}}`)}.`,
        ),
        (a * c) / (b * d),
        steps(
          L(
            `${m(`\\frac{${a}\\cdot ${c}}{${b}\\cdot ${d}} = \\frac{${a * c}}{${b * d}} = ${frac(a * c, b * d)}`)}`,
            `${m(`\\frac{${a}\\cdot ${c}}{${b}\\cdot ${d}} = \\frac{${a * c}}{${b * d}} = ${frac(a * c, b * d)}`)}`,
            `${m(`\\frac{${a}\\cdot ${c}}{${b}\\cdot ${d}} = \\frac{${a * c}}{${b * d}} = ${frac(a * c, b * d)}`)}`,
          ),
        ),
        [
          L(
            "Kasrlar qanday ko'paytiriladi?",
            'Как умножаются дроби?',
            'How do you multiply fractions?',
          ),
          L(
            `Surat × surat, maxraj × maxraj: ${m(`\\frac{${a}\\cdot ${c}}{${b}\\cdot ${d}}`)}.`,
            `Числитель × числитель, знаменатель × знаменатель: ${m(`\\frac{${a}\\cdot ${c}}{${b}\\cdot ${d}}`)}.`,
            `Numerator × numerator, denominator × denominator: ${m(`\\frac{${a}\\cdot ${c}}{${b}\\cdot ${d}}`)}.`,
          ),
          L(
            "Ko'paytirishdan oldin surat va maxrajdagi umumiy ko'paytuvchilarni qisqartirib oling.",
            'Сократите общие множители числителей и знаменателей ещё до умножения.',
            'Cancel common factors of the numerators and denominators before multiplying.',
          ),
        ],
        { answer: fracPlain(a * c, b * d), verify: `Rational(${a},${b})*Rational(${c},${d})` },
      );
    },
    hard: (r) => {
      const b = r.int(3, 6);
      const a = r.int(1, b - 1);
      const d = r.int(2, 5);
      const c = r.int(1, d - 1);
      const unit = b * d * r.int(1, 4);
      const total = unit * 10;
      const spent1 = (total * a) / b;
      const spent2 = ((total - spent1) * c) / d;
      const left = total - spent1 - spent2;
      return numeric(
        L(
          `Alida ${total} ming so'm bor edi. U pulning ${m(`\\frac{${a}}{${b}}`)} qismiga kitob, qolganining ${m(`\\frac{${c}}{${d}}`)} qismiga daftar oldi. Unda necha ming so'm qoldi?`,
          `У Али было ${total} тыс. сумов. На ${m(`\\frac{${a}}{${b}}`)} денег он купил книги, на ${m(`\\frac{${c}}{${d}}`)} остатка — тетради. Сколько тысяч сумов у него осталось?`,
          `Ali had ${total} thousand sum. He spent ${m(`\\frac{${a}}{${b}}`)} of it on books and ${m(`\\frac{${c}}{${d}}`)} of the remainder on notebooks. How many thousand sum does he have left?`,
        ),
        left,
        steps(
          L(
            `Kitob: ${m(`${total}\\cdot ${frac(a, b)} = ${spent1}`)}; qoldi ${m(total - spent1)}`,
            `Книги: ${m(`${total}\\cdot ${frac(a, b)} = ${spent1}`)}; осталось ${m(total - spent1)}`,
            `Books: ${m(`${total}\\cdot ${frac(a, b)} = ${spent1}`)}; remaining ${m(total - spent1)}`,
          ),
          L(
            `Daftar: ${m(`${total - spent1}\\cdot ${frac(c, d)} = ${spent2}`)}`,
            `Тетради: ${m(`${total - spent1}\\cdot ${frac(c, d)} = ${spent2}`)}`,
            `Notebooks: ${m(`${total - spent1}\\cdot ${frac(c, d)} = ${spent2}`)}`,
          ),
          L(`Qoldi: ${m(left)}`, `Осталось: ${m(left)}`, `Left: ${m(left)}`),
        ),
        [
          L(
            'Ikkinchi kasr qaysi miqdordan olinadi — jami puldanmi yoki qoldiqdan?',
            'От какой суммы берётся вторая дробь — от всех денег или от остатка?',
            'Is the second fraction of the total or of the remainder?',
          ),
          L(
            `Avval kitobga sarflangan pulni toping: ${m(`${total}\\cdot ${frac(a, b)}`)}.`,
            `Сначала найдите траты на книги: ${m(`${total}\\cdot ${frac(a, b)}`)}.`,
            `First find the money spent on books: ${m(`${total}\\cdot ${frac(a, b)}`)}.`,
          ),
          L(
            'Qoldiqning qismini toping va ayiring.',
            'Найдите часть остатка и вычтите.',
            'Find the fraction of the remainder and subtract.',
          ),
        ],
        { verify: `${total}*(1-Rational(${a},${b}))*(1-Rational(${c},${d}))` },
      );
    },
  },
};

export const ratioShare: SkillDef = {
  id: 'g6-ratio',
  title: L('Nisbat va proporsiya', 'Отношение и пропорция', 'Ratio and proportion'),
  theory: L(
    "$a:b$ nisbat — birinchi miqdorda $a$ ulush, ikkinchisida $b$ ulush bor. Sonni $a:b$ nisbatda bo'lish uchun uni $(a+b)$ ga bo'lib, bir ulushni topamiz. Proporsiyada $\\frac{a}{b}=\\frac{c}{x}$ dan $x=\\frac{bc}{a}$.",
    'Отношение $a:b$ — в первой величине $a$ частей, во второй — $b$. Чтобы разделить число в отношении $a:b$, делим его на $(a+b)$ и находим одну часть. Из пропорции $\\frac{a}{b}=\\frac{c}{x}$ получаем $x=\\frac{bc}{a}$.',
    'A ratio $a:b$ means $a$ parts to $b$ parts. To split a number in the ratio $a:b$, divide it by $(a+b)$ to get one part. From the proportion $\\frac{a}{b}=\\frac{c}{x}$ we get $x=\\frac{bc}{a}$.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(1, 5);
      const b = r.int(1, 6);
      const u = r.int(2, 9);
      return numeric(
        L(
          `${(a + b) * u} ta konfet aka va uka o'rtasida ${m(`${a}:${b}`)} nisbatda bo'lindi. Uka nechta konfet oldi?`,
          `${(a + b) * u} конфет разделили между старшим и младшим братом в отношении ${m(`${a}:${b}`)}. Сколько конфет получил младший?`,
          `${(a + b) * u} candies are shared between an older and a younger brother in the ratio ${m(`${a}:${b}`)}. How many candies does the younger brother get?`,
        ),
        b * u,
        steps(
          L(
            `Jami ulush: ${m(`${a}+${b} = ${a + b}`)}; bir ulush ${m(`${(a + b) * u} \\div ${a + b} = ${u}`)}`,
            `Всего частей: ${m(`${a}+${b} = ${a + b}`)}; одна часть ${m(`${(a + b) * u} \\div ${a + b} = ${u}`)}`,
            `Total parts: ${m(`${a}+${b} = ${a + b}`)}; one part is ${m(`${(a + b) * u} \\div ${a + b} = ${u}`)}`,
          ),
          L(
            `Uka: ${m(`${b}\\cdot ${u} = ${b * u}`)}`,
            `Младший: ${m(`${b}\\cdot ${u} = ${b * u}`)}`,
            `Younger: ${m(`${b}\\cdot ${u} = ${b * u}`)}`,
          ),
        ),
        [
          L(
            'Jami nechta ulush bor?',
            'Сколько всего частей?',
            'How many parts are there in total?',
          ),
          L(
            `${m(a + b)} ulush. Bir ulush nechta konfet?`,
            `${m(a + b)} частей. Сколько конфет в одной части?`,
            `${m(a + b)} parts. How many candies is one part?`,
          ),
          L(
            `Bir ulushni ${m(b)} ga ko'paytiring.`,
            `Умножьте одну часть на ${m(b)}.`,
            `Multiply one part by ${m(b)}.`,
          ),
        ],
        { verify: `${(a + b) * u}*Rational(${b},${a + b})` },
      );
    },
    medium: (r) => {
      const a = r.int(2, 6);
      const b = r.int(3, 12);
      const k = r.int(2, 7);
      return numeric(
        L(
          `${a} ta daftar ${b * 1000} so'm tursa, ${a * k} ta daftar necha so'm turadi?`,
          `${a} тетради стоят ${b * 1000} сумов. Сколько стоят ${a * k} тетрадей?`,
          `${a} notebooks cost ${b * 1000} sum. How much do ${a * k} notebooks cost, in sum?`,
        ),
        b * 1000 * k,
        steps(
          L(
            `${m(`\\frac{${a}}{${b * 1000}} = \\frac{${a * k}}{x}`)}, ${m(`x = ${b * 1000 * k}`)}`,
            `${m(`\\frac{${a}}{${b * 1000}} = \\frac{${a * k}}{x}`)}, ${m(`x = ${b * 1000 * k}`)}`,
            `${m(`\\frac{${a}}{${b * 1000}} = \\frac{${a * k}}{x}`)}, ${m(`x = ${b * 1000 * k}`)}`,
          ),
        ),
        [
          L(
            'Daftarlar soni necha marta ortdi?',
            'Во сколько раз увеличилось число тетрадей?',
            'By what factor did the number of notebooks grow?',
          ),
          L(
            `${m(`${a * k} \\div ${a} = ${k}`)} marta.`,
            `В ${m(`${a * k} \\div ${a} = ${k}`)} раз.`,
            `${m(`${a * k} \\div ${a} = ${k}`)} times.`,
          ),
          L(
            `Narxni ham ${m(k)} marta oshiring.`,
            `Увеличьте и цену в ${m(k)} раз.`,
            `Multiply the price by ${m(k)} too.`,
          ),
        ],
        { verify: `${b * 1000}*${a * k}/${a}` },
      );
    },
    hard: (r) => {
      const a = r.int(1, 4);
      const b = r.int(2, 5);
      const c = r.int(1, 4);
      const u = r.int(3, 10);
      const total = (a + b + c) * u;
      return numeric(
        L(
          `Uchburchakning perimetri ${total} sm, tomonlari ${m(`${a}:${b}:${c}`)} nisbatda. Eng uzun tomoni necha sm?`,
          `Периметр треугольника ${total} см, стороны относятся как ${m(`${a}:${b}:${c}`)}. Чему равна наибольшая сторона в см?`,
          `A triangle has a perimeter of ${total} cm, and its sides are in the ratio ${m(`${a}:${b}:${c}`)}. How long is the longest side, in cm?`,
        ),
        Math.max(a, b, c) * u,
        steps(
          L(
            `Bir ulush: ${m(`${total} \\div ${a + b + c} = ${u}`)}`,
            `Одна часть: ${m(`${total} \\div ${a + b + c} = ${u}`)}`,
            `One part: ${m(`${total} \\div ${a + b + c} = ${u}`)}`,
          ),
          L(
            `Eng uzun: ${m(`${Math.max(a, b, c)}\\cdot ${u} = ${Math.max(a, b, c) * u}`)}`,
            `Наибольшая: ${m(`${Math.max(a, b, c)}\\cdot ${u} = ${Math.max(a, b, c) * u}`)}`,
            `Longest: ${m(`${Math.max(a, b, c)}\\cdot ${u} = ${Math.max(a, b, c) * u}`)}`,
          ),
        ),
        [
          L(
            'Perimetr nechta ulushdan iborat?',
            'Из скольких частей состоит периметр?',
            'How many parts make up the perimeter?',
          ),
          L(
            `${m(`${a}+${b}+${c} = ${a + b + c}`)} ulush.`,
            `${m(`${a}+${b}+${c} = ${a + b + c}`)} частей.`,
            `${m(`${a}+${b}+${c} = ${a + b + c}`)} parts.`,
          ),
          L(
            'Eng katta ulushli tomonni toping.',
            'Найдите сторону с наибольшим числом частей.',
            'Find the side with the most parts.',
          ),
        ],
        { verify: `${total}*Rational(${Math.max(a, b, c)},${a + b + c})` },
      );
    },
  },
};

export const grade6Unit: UnitDef = {
  id: 'middle-g6-fractions',
  title: L(
    '6-sinf: Kasrlar va nisbatlar',
    '6 класс: Дроби и отношения',
    'Grade 6: Fractions and ratios',
  ),
  topics: [
    {
      id: 'g6-fractions-t',
      title: L(
        'Oddiy kasrlar ustida amallar',
        'Действия с обыкновенными дробями',
        'Operations with fractions',
      ),
      skills: [fractionAdd, fractionOfNumber],
    },
    {
      id: 'g6-ratio-t',
      title: L('Nisbat va proporsiya', 'Отношение и пропорция', 'Ratio and proportion'),
      skills: [ratioShare],
    },
  ],
};
