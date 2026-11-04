/**
 * Problem-solving methods strand, grades 4–5: segment (bar) models, Pólya's four steps and the short
 * condition, tables for motion / work / price problems, working backwards, guess–check–improve and
 * systematic listing. The method is the point of every task: steps follow the method, hints point to it.
 */
import type { Localized } from '../schema';
import type { SkillDef } from '../gen/types';
import type { Rng } from '../gen/rng';
import { num, T } from './kit';

/** Same text in all three languages (pure math). */
const S = (s: string) => T(s, s, s);
/** Russian noun agreement with a count: 1 яблоко, 2 яблока, 5 яблок. */
const ruN = (n: number, f: readonly string[]) => {
  const m = Math.abs(n) % 100;
  const d = m % 10;
  return (m >= 11 && m <= 14 ? f[2] : d === 1 ? f[0] : d >= 2 && d <= 4 ? f[1] : f[2])!;
};
const OTR = ['отрезок', 'отрезка', 'отрезков'] as const;
const UCH = ['ученик', 'ученика', 'учеников'] as const;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const RAZ = ['раз', 'раза', 'раз'] as const;

/* =====================================================================
 * Segment models (grade 4)
 * ===================================================================== */
interface Pair {
  uz: {
    both: string;
    first: string;
    second: string;
    secondAbl: string;
    from: string;
    noun: string;
    cnt: string;
  };
  ru: {
    both: string;
    first: string;
    second: string;
    than: string;
    move: string;
    unit: readonly string[];
  };
  en: {
    both: string;
    first: string;
    inFirst: string;
    inSecond: string;
    move: string;
    unit: string;
  };
}
const PAIRS: Pair[] = [
  {
    uz: {
      both: 'Ikki savatda',
      first: 'birinchi savatda',
      second: 'ikkinchi savatda',
      secondAbl: 'ikkinchi savatdagidan',
      from: 'birinchi savatdan ikkinchisiga',
      noun: 'olma',
      cnt: 'ta',
    },
    ru: {
      both: 'В двух корзинах',
      first: 'в первой корзине',
      second: 'во второй корзине',
      than: 'чем во второй',
      move: 'переложить из первой корзины во вторую',
      unit: ['яблоко', 'яблока', 'яблок'],
    },
    en: {
      both: 'Two baskets hold',
      first: 'The first basket has',
      inFirst: 'in the first basket',
      inSecond: 'in the second basket',
      move: 'are moved from the first basket to the second',
      unit: 'apples',
    },
  },
  {
    uz: {
      both: 'Ikki javonda',
      first: 'birinchi javonda',
      second: 'ikkinchi javonda',
      secondAbl: 'ikkinchi javondagidan',
      from: 'birinchi javondan ikkinchisiga',
      noun: 'kitob',
      cnt: 'ta',
    },
    ru: {
      both: 'На двух полках',
      first: 'на первой полке',
      second: 'на второй полке',
      than: 'чем на второй',
      move: 'переставить с первой полки на вторую',
      unit: ['книга', 'книги', 'книг'],
    },
    en: {
      both: 'Two shelves hold',
      first: 'The first shelf has',
      inFirst: 'on the first shelf',
      inSecond: 'on the second shelf',
      move: 'are moved from the first shelf to the second',
      unit: 'books',
    },
  },
  {
    uz: {
      both: 'Ikki sinfda',
      first: 'birinchi sinfda',
      second: 'ikkinchi sinfda',
      secondAbl: 'ikkinchi sinfdagidan',
      from: 'birinchi sinfdan ikkinchisiga',
      noun: "o'quvchi",
      cnt: 'nafar',
    },
    ru: {
      both: 'В двух классах',
      first: 'в первом классе',
      second: 'во втором классе',
      than: 'чем во втором',
      move: 'перевести из первого класса во второй',
      unit: ['ученик', 'ученика', 'учеников'],
    },
    en: {
      both: 'Two classes have',
      first: 'The first class has',
      inFirst: 'in the first class',
      inSecond: 'in the second class',
      move: 'move from the first class to the second',
      unit: 'pupils',
    },
  },
];
const qUz = (p: Pair, first: boolean) =>
  `${cap(first ? p.uz.first : p.uz.second)} ${p.uz.cnt === 'ta' ? 'nechta' : 'necha nafar'} ${p.uz.noun} bor?`;
const qRu = (p: Pair, first: boolean) =>
  `Сколько ${p.ru.unit[2]} ${first ? p.ru.first : p.ru.second}?`;
const qEn = (p: Pair, first: boolean) =>
  `How many ${p.en.unit} are ${first ? p.en.inFirst : p.en.inSecond}?`;

const segmentModels: SkillDef = {
  id: 'g4-segment-models',
  title: T(
    'Kesmalar modeli bilan masala yechish',
    'Решение задач с помощью схем отрезками',
    'Solving problems with segment (bar) models',
  ),
  theory: T(
    `Kesmalar modeli (sxema) — masaladagi har bir kattalikni kesma bilan tasvirlash. Teng kattaliklar teng kesmalar bilan, «$d$ ta ko'p» — xuddi shunday kesma va yana $d$ uzunlikdagi bo'lak bilan, «$k$ marta ko'p» — $k$ ta teng kesma bilan chiziladi; jami qavs bilan ko'rsatiladi. Rasm masalani «ko'rinadigan» qiladi: qaysi amalni bajarish kerakligi chizmadan o'qiladi. Namunaviy masala: ikki savatda jami $56$ ta olma bor, birinchi savatda ikkinchisidan $12$ ta ko'p. Har bir savatda nechta olma bor? Chizamiz: ikkinchi savat — bitta kesma, birinchi savat — xuddi shunday kesma va $12$ lik qo'shimcha bo'lak, ikkalasi birgalikda $56$. Qo'shimcha bo'lakni olib tashlasak, ikkita teng kesma qoladi: $56-12=44$. Bitta kesma $44:2=22$ — ikkinchi savatda $22$ ta, birinchisida $22+12=34$ ta. Tekshiramiz: $22+34=56$, $34-22=12$. «Yig'indi va karrali» masalada (jami $48$, birinchisi ikkinchisidan $3$ marta ko'p) ikkinchisi $1$ ta kesma, birinchisi $3$ ta: jami $1+3=4$ teng qism, bitta qism $48:4=12$, birinchisi $36$. «Ayirma va karrali» masalada (birinchisi ikkinchisidan $4$ marta ko'p va $27$ ga ko'p) ortiqcha qism $4-1=3$ ta kesma, ya'ni $27:3=9$ — ikkinchisi, $36$ — birinchisi. Usul rejasi: 1) eng kichik kattalikni bitta kesma deb oling; 2) qolganlarini u orqali chizing; 3) chizmadan teng qismlar sonini va ularga to'g'ri keladigan sonni o'qing; 4) javobni shart bo'yicha tekshiring. Tipik xatolar: yig'indidan ayirmani olib tashlamay ikkiga bo'lish; «$3$ marta ko'p» bo'lganda jami $4$ qism bo'lishini unutish; faqat bitta kattalikni topib, savolga javob bermaslik.`,
    `Схема отрезками — изображение каждой величины задачи отрезком. Равные величины — равные отрезки, «на $d$ больше» — такой же отрезок и ещё кусок длины $d$, «в $k$ раз больше» — $k$ равных отрезков; сумма показывается скобкой. Чертёж делает задачу «видимой»: какое действие выполнять, читается по схеме. Образец: в двух корзинах $56$ яблок, в первой на $12$ больше, чем во второй. Сколько яблок в каждой корзине? Чертим: вторая корзина — один отрезок, первая — такой же отрезок и добавочный кусок $12$, вместе $56$. Уберём добавочный кусок — останутся два равных отрезка: $56-12=44$. Один отрезок $44:2=22$ — во второй корзине $22$ яблока, в первой $22+12=34$. Проверка: $22+34=56$, $34-22=12$. В задаче «на сумму и кратное» (всего $48$, в первой в $3$ раза больше) вторая — $1$ отрезок, первая — $3$: всего $1+3=4$ равные части, одна часть $48:4=12$, первая $36$. В задаче «на разность и кратное» (в первой в $4$ раза больше и на $27$ больше) лишние $4-1=3$ отрезка составляют $27$, одна часть $27:3=9$ — вторая, $36$ — первая. План метода: 1) примите наименьшую величину за один отрезок; 2) изобразите остальные через него; 3) прочитайте по схеме число равных частей и сколько на них приходится; 4) проверьте ответ по условию. Типичные ошибки: делить сумму пополам, не вычтя разность; забывать, что при «в $3$ раза больше» всего $4$ части; найти одну величину и не ответить на вопрос задачи.`,
    `A segment (bar) model draws every quantity of a problem as a segment. Equal quantities get equal segments, "$d$ more" is the same segment plus an extra piece of length $d$, "$k$ times as many" is $k$ equal segments; a brace shows the total. The picture makes the problem visible: you read the operation off the drawing. Model problem: two baskets hold $56$ apples, the first has $12$ more than the second. How many apples are in each? Draw the second basket as one segment and the first as the same segment plus an extra piece $12$; together they make $56$. Remove the extra piece and two equal segments remain: $56-12=44$. One segment is $44:2=22$ — the second basket has $22$ apples, the first $22+12=34$. Check: $22+34=56$, $34-22=12$. In a "sum and multiple" problem (total $48$, the first has $3$ times as many) the second is $1$ segment and the first $3$: $1+3=4$ equal parts, one part $48:4=12$, the first $36$. In a "difference and multiple" problem (the first has $4$ times as many, that is $27$ more) the extra $4-1=3$ segments make $27$, one part $27:3=9$ — the second, $36$ — the first. Plan: 1) take the smallest quantity as one segment; 2) draw the others through it; 3) read the number of equal parts and what they amount to; 4) check the answer against the condition. Typical mistakes: halving the total without removing the difference; forgetting that "$3$ times as many" gives $4$ parts in all; finding one quantity and not answering the question.`,
  ),
  templates: {
    easy: (r) => {
      const p = r.pick(PAIRS);
      const small = r.int(12, 60);
      const d = r.int(3, 25);
      const big = small + d;
      const tot = small + big;
      const askFirst = r.int(0, 1) === 1;
      const ans = askFirst ? big : small;
      return num(
        T(
          `${p.uz.both} jami ${tot} ${p.uz.cnt} ${p.uz.noun} bor. ${cap(p.uz.first)} ${p.uz.secondAbl} ${d} ${p.uz.cnt} ko'p ${p.uz.noun} bor. ${qUz(p, askFirst)} Kesmalar modelini chizing.`,
          `${p.ru.both} всего ${tot} ${ruN(tot, p.ru.unit)}. ${cap(p.ru.first)} на ${d} ${ruN(d, p.ru.unit)} больше, ${p.ru.than}. ${qRu(p, askFirst)} Начертите схему отрезками.`,
          `${p.en.both} ${tot} ${p.en.unit} in total. ${p.en.first} ${d} more ${p.en.unit} than the second. ${qEn(p, askFirst)} Draw a segment model.`,
        ),
        ans,
        [
          T(
            `Sxema: ikkinchisi — bitta kesma, birinchisi — xuddi shunday kesma va yana $${d}$; jami $${tot}$.`,
            `Схема: II — один отрезок, I — такой же отрезок и ещё $${d}$; всего $${tot}$.`,
            `Model: the second is one segment, the first is the same segment plus $${d}$; total $${tot}$.`,
          ),
          T(
            `Qo'shimcha bo'lakni olib tashlaymiz — ikkita teng kesma: $${tot} - ${d} = ${tot - d}$.`,
            `Убираем добавочный кусок — два равных отрезка: $${tot} - ${d} = ${tot - d}$.`,
            `Remove the extra piece — two equal segments: $${tot} - ${d} = ${tot - d}$.`,
          ),
          T(
            `Bitta kesma (ikkinchisi): $${tot - d} : 2 = ${small}$; birinchisi: $${small} + ${d} = ${big}$.`,
            `Один отрезок (II): $${tot - d} : 2 = ${small}$; I: $${small} + ${d} = ${big}$.`,
            `One segment (the second): $${tot - d} : 2 = ${small}$; the first: $${small} + ${d} = ${big}$.`,
          ),
          T(
            `Tekshirish: $${small} + ${big} = ${tot}$, $${big} - ${small} = ${d}$. Javob: $${ans}$.`,
            `Проверка: $${small} + ${big} = ${tot}$, $${big} - ${small} = ${d}$. Ответ: $${ans}$.`,
            `Check: $${small} + ${big} = ${tot}$, $${big} - ${small} = ${d}$. Answer: $${ans}$.`,
          ),
        ],
        [
          T(
            "Ikkala kattalikni kesma bilan chizing: birinchisi ikkinchisidan uzunroq bo'ladi.",
            'Изобразите обе величины отрезками: первый отрезок длиннее второго.',
            'Draw both quantities as segments: the first is longer than the second.',
          ),
          T(
            `Ortiqcha $${d}$ ni olib tashlang — ikkita teng kesma qoladi.`,
            `Уберите лишние $${d}$ — останутся два равных отрезка.`,
            `Remove the extra $${d}$ — two equal segments remain.`,
          ),
          S(`$(${tot} - ${d}) : 2$`),
        ],
        askFirst
          ? `solve(Eq(x + (x - ${d}), ${tot}), x)[0]`
          : `solve(Eq(x + (x + ${d}), ${tot}), x)[0]`,
      );
    },
    medium: (r) => {
      const p = r.pick(PAIRS);
      const k = r.int(2, 6);
      const small = r.int(6, 30);
      const big = k * small;
      const askFirst = r.int(0, 1) === 1;
      const ans = askFirst ? big : small;
      if (r.int(0, 1) === 0) {
        const tot = small + big;
        return num(
          T(
            `${p.uz.both} jami ${tot} ${p.uz.cnt} ${p.uz.noun} bor. ${cap(p.uz.first)} ${p.uz.secondAbl} ${k} marta ko'p ${p.uz.noun} bor. ${qUz(p, askFirst)}`,
            `${p.ru.both} всего ${tot} ${ruN(tot, p.ru.unit)}. ${cap(p.ru.first)} в ${k} ${ruN(k, RAZ)} больше ${p.ru.unit[2]}, ${p.ru.than}. ${qRu(p, askFirst)}`,
            `${p.en.both} ${tot} ${p.en.unit} in total. ${p.en.first} ${k} times as many ${p.en.unit} as the second. ${qEn(p, askFirst)}`,
          ),
          ans,
          [
            T(
              `Sxema: ikkinchisi — $1$ kesma, birinchisi — $${k}$ ta xuddi shunday kesma.`,
              `Схема: II — $1$ отрезок, I — $${k}$ ${ruN(k, ['такой же отрезок', 'таких же отрезка', 'таких же отрезков'])}.`,
              `Model: the second is $1$ segment, the first is $${k}$ such segments.`,
            ),
            T(
              `Jami teng qismlar: $1 + ${k} = ${k + 1}$; bitta qism: $${tot} : ${k + 1} = ${small}$.`,
              `Всего равных частей: $1 + ${k} = ${k + 1}$; одна часть: $${tot} : ${k + 1} = ${small}$.`,
              `Equal parts in all: $1 + ${k} = ${k + 1}$; one part: $${tot} : ${k + 1} = ${small}$.`,
            ),
            T(
              `Birinchisi: $${small}\\cdot ${k} = ${big}$. Tekshirish: $${small} + ${big} = ${tot}$. Javob: $${ans}$.`,
              `I: $${small}\\cdot ${k} = ${big}$. Проверка: $${small} + ${big} = ${tot}$. Ответ: $${ans}$.`,
              `The first: $${small}\\cdot ${k} = ${big}$. Check: $${small} + ${big} = ${tot}$. Answer: $${ans}$.`,
            ),
          ],
          [
            T(
              "Kichik kattalikni bitta kesma deb oling. Kattasi nechta kesma bo'ladi?",
              'Примите меньшую величину за один отрезок. Сколько отрезков составит большая?',
              'Take the smaller quantity as one segment. How many segments is the larger one?',
            ),
            T(
              `Jami nechta teng qism hosil bo'ldi? ($${k}$ ta va yana $1$ ta.)`,
              `Сколько всего равных частей? ($${k}$ и ещё $1$.)`,
              `How many equal parts in all? ($${k}$ and $1$ more.)`,
            ),
            S(`$${tot} : (${k} + 1)$`),
          ],
          askFirst
            ? `${k}*solve(Eq(y + ${k}*y, ${tot}), y)[0]`
            : `solve(Eq(x + ${k}*x, ${tot}), x)[0]`,
        );
      }
      const d = big - small;
      return num(
        T(
          `${cap(p.uz.first)} ${p.uz.secondAbl} ${k} marta ko'p ${p.uz.noun} bor, ya'ni ${d} ${p.uz.cnt} ortiq. ${qUz(p, askFirst)}`,
          `${cap(p.ru.first)} в ${k} ${ruN(k, RAZ)} больше ${p.ru.unit[2]}, ${p.ru.than}, то есть на ${d} ${ruN(d, p.ru.unit)} больше. ${qRu(p, askFirst)}`,
          `${p.en.first} ${k} times as many ${p.en.unit} as the second, that is ${d} more. ${qEn(p, askFirst)}`,
        ),
        ans,
        [
          T(
            `Sxema: ikkinchisi — $1$ kesma, birinchisi — $${k}$ ta kesma. Ortiqcha qism: $${k} - 1 = ${k - 1}$ ta kesma.`,
            `Схема: II — $1$ отрезок, I — $${k}$ ${ruN(k, OTR)}. Лишние: $${k} - 1 = ${k - 1}$ ${ruN(k - 1, OTR)}.`,
            `Model: the second is $1$ segment, the first is $${k}$ segments. The extra: $${k} - 1 = ${k - 1}$ segments.`,
          ),
          T(
            `Bu ortiqcha qismlar $${d}$ ga teng: bitta kesma $${d} : ${k - 1} = ${small}$.`,
            `Эти лишние части составляют $${d}$: один отрезок $${d} : ${k - 1} = ${small}$.`,
            `These extra parts make $${d}$: one segment is $${d} : ${k - 1} = ${small}$.`,
          ),
          T(
            `Birinchisi: $${small}\\cdot ${k} = ${big}$. Tekshirish: $${big} - ${small} = ${d}$. Javob: $${ans}$.`,
            `I: $${small}\\cdot ${k} = ${big}$. Проверка: $${big} - ${small} = ${d}$. Ответ: $${ans}$.`,
            `The first: $${small}\\cdot ${k} = ${big}$. Check: $${big} - ${small} = ${d}$. Answer: $${ans}$.`,
          ),
        ],
        [
          T(
            `Ikkinchisi — bitta kesma, birinchisi — $${k}$ ta. Farq nechta kesma?`,
            `II — один отрезок, I — $${k}$. Сколько отрезков составляет разность?`,
            `The second is one segment, the first is $${k}$. How many segments is the difference?`,
          ),
          T(
            `Farq $${k - 1}$ ta kesma va u $${d}$ ga teng.`,
            `Разность — $${k - 1}$ ${ruN(k - 1, OTR)}, и она равна $${d}$.`,
            `The difference is $${k - 1}$ segments, and it equals $${d}$.`,
          ),
          S(`$${d} : (${k} - 1)$`),
        ],
        askFirst ? `${k}*solve(Eq(${k}*y - y, ${d}), y)[0]` : `solve(Eq(${k}*x - x, ${d}), x)[0]`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        // three quantities: second = first + d, third = k·first
        const a = r.int(8, 40);
        const d = r.int(3, 20);
        const k = r.int(2, 4);
        const tot = a + (a + d) + k * a;
        const ctx = r.int(0, 1);
        const stem =
          ctx === 0
            ? T(
                `O'quvchilar uch kunda jami ${tot} kg makulatura yig'ishdi. Ikkinchi kuni birinchi kundagidan ${d} kg ko'p, uchinchi kuni esa birinchi kundagidan ${k} marta ko'p yig'ishdi. Uchinchi kuni necha kg makulatura yig'ilgan?`,
                `За три дня школьники собрали ${tot} кг макулатуры. Во второй день — на ${d} кг больше, чем в первый, а в третий — в ${k} ${ruN(k, RAZ)} больше, чем в первый. Сколько килограммов макулатуры собрали в третий день?`,
                `In three days pupils collected ${tot} kg of waste paper. On the second day they collected ${d} kg more than on the first, and on the third day ${k} times as much as on the first. How many kg did they collect on the third day?`,
              )
            : T(
                `Do'kon uch kunda ${tot} m mato sotdi. Ikkinchi kuni birinchi kundagidan ${d} m ko'p, uchinchi kuni birinchi kundagidan ${k} marta ko'p sotdi. Uchinchi kuni necha metr mato sotilgan?`,
                `Магазин за три дня продал ${tot} м ткани. Во второй день — на ${d} м больше, чем в первый, в третий — в ${k} ${ruN(k, RAZ)} больше, чем в первый. Сколько метров ткани продали в третий день?`,
                `A shop sold ${tot} m of fabric in three days. On the second day it sold ${d} m more than on the first, and on the third day ${k} times as much as on the first. How many metres were sold on the third day?`,
              );
        return num(
          stem,
          k * a,
          [
            T(
              `Sxema: 1-kun — $1$ kesma; 2-kun — $1$ kesma va $${d}$; 3-kun — $${k}$ ta kesma. Jami $${tot}$.`,
              `Схема: 1-й день — $1$ отрезок; 2-й — $1$ отрезок и $${d}$; 3-й — $${k}$ ${ruN(k, OTR)}. Всего $${tot}$.`,
              `Model: day 1 is $1$ segment; day 2 is $1$ segment plus $${d}$; day 3 is $${k}$ segments. Total $${tot}$.`,
            ),
            T(
              `Qo'shimcha $${d}$ ni olib tashlaymiz: $${tot} - ${d} = ${tot - d}$ — bu $1 + 1 + ${k} = ${k + 2}$ ta teng kesma.`,
              `Убираем добавку $${d}$: $${tot} - ${d} = ${tot - d}$ — это $1 + 1 + ${k} = ${k + 2}$ ${ruN(k + 2, ['равный отрезок', 'равных отрезка', 'равных отрезков'])}.`,
              `Remove the extra $${d}$: $${tot} - ${d} = ${tot - d}$ — that is $1 + 1 + ${k} = ${k + 2}$ equal segments.`,
            ),
            T(
              `Bitta kesma (1-kun): $${tot - d} : ${k + 2} = ${a}$; 3-kun: $${a}\\cdot ${k} = ${k * a}$.`,
              `Один отрезок (1-й день): $${tot - d} : ${k + 2} = ${a}$; 3-й день: $${a}\\cdot ${k} = ${k * a}$.`,
              `One segment (day 1): $${tot - d} : ${k + 2} = ${a}$; day 3: $${a}\\cdot ${k} = ${k * a}$.`,
            ),
            T(
              `Tekshirish: $${a} + ${a + d} + ${k * a} = ${tot}$.`,
              `Проверка: $${a} + ${a + d} + ${k * a} = ${tot}$.`,
              `Check: $${a} + ${a + d} + ${k * a} = ${tot}$.`,
            ),
          ],
          [
            T(
              'Birinchi kunni bitta kesma deb oling va qolgan kunlarni u orqali chizing.',
              'Примите первый день за один отрезок и изобразите остальные дни через него.',
              'Take the first day as one segment and draw the other days through it.',
            ),
            T(
              `Qo'shimcha $${d}$ ni olib tashlang va teng kesmalarni sanang.`,
              `Уберите добавку $${d}$ и сосчитайте равные отрезки.`,
              `Remove the extra $${d}$ and count the equal segments.`,
            ),
            S(`$(${tot} - ${d}) : ${k + 2}$`),
          ],
          `${k}*solve(Eq(x + (x + ${d}) + ${k}*x, ${tot}), x)[0]`,
        );
      }
      // equalizing: after moving m items from the first to the second they become equal
      const p = r.pick(PAIRS);
      const m = r.int(3, 15);
      const eq = r.int(15, 50);
      const first = eq + m;
      const tot = 2 * eq;
      return num(
        T(
          `${p.uz.both} jami ${tot} ${p.uz.cnt} ${p.uz.noun} bor. Agar ${p.uz.from} ${m} ${p.uz.cnt} ${p.uz.noun} o'tkazilsa, ikkalasida baravar bo'ladi. Dastlab ${p.uz.first} ${p.uz.cnt === 'ta' ? 'nechta' : 'necha nafar'} ${p.uz.noun} bo'lgan?`,
          `${p.ru.both} всего ${tot} ${ruN(tot, p.ru.unit)}. Если ${p.ru.move} ${m} ${ruN(m, p.ru.unit)}, станет поровну. Сколько ${p.ru.unit[2]} было ${p.ru.first} сначала?`,
          `${p.en.both} ${tot} ${p.en.unit} in total. If ${m} ${p.en.unit} ${p.en.move}, both will have the same number. How many ${p.en.unit} were ${p.en.inFirst} at the start?`,
        ),
        first,
        [
          T(
            `Oxirgi holatni chizamiz: ikkita teng kesma, jami $${tot}$; bitta kesma $${tot} : 2 = ${eq}$.`,
            `Чертим конечное положение: два равных отрезка, всего $${tot}$; один отрезок $${tot} : 2 = ${eq}$.`,
            `Draw the final state: two equal segments, total $${tot}$; one segment is $${tot} : 2 = ${eq}$.`,
          ),
          T(
            `Birinchisidan $${m}$ olingan edi, demak dastlab unda $${eq} + ${m} = ${first}$ bo'lgan.`,
            `Из первого забрали $${m}$, значит, сначала там было $${eq} + ${m} = ${first}$.`,
            `$${m}$ were taken from the first, so at first it had $${eq} + ${m} = ${first}$.`,
          ),
          T(
            `Tekshirish: ikkinchisida $${tot - first}$ edi; $${first} - ${m} = ${eq}$, $${tot - first} + ${m} = ${eq}$.`,
            `Проверка: во втором было $${tot - first}$; $${first} - ${m} = ${eq}$, $${tot - first} + ${m} = ${eq}$.`,
            `Check: the second had $${tot - first}$; $${first} - ${m} = ${eq}$, $${tot - first} + ${m} = ${eq}$.`,
          ),
        ],
        [
          T(
            "O'tkazishdan keyingi holatni chizing: kesmalar teng bo'lib qoladi.",
            'Начертите положение после перекладывания: отрезки станут равными.',
            'Draw the state after the move: the segments become equal.',
          ),
          T(
            "Jami soni o'zgarmaydi. Teng bo'lganda har birida nechta?",
            'Общее количество не меняется. Сколько в каждом, когда стало поровну?',
            'The total does not change. How many are in each when they are equal?',
          ),
          S(`$${tot} : 2 + ${m}$`),
        ],
        `solve(Eq(x - ${m}, ${tot} - x + ${m}), x)[0]`,
      );
    },
  },
};

/* =====================================================================
 * Pólya's four steps and the short condition (grade 5)
 * ===================================================================== */
const STEP = {
  u: T('1) Tushunish', '1) Понимание', '1) Understand'),
  p: T('2) Reja', '2) План', '2) Plan'),
  c: T('3) Bajarish', '3) Решение', '3) Carry out'),
  l: T('4) Tekshirish', '4) Проверка', '4) Look back'),
};
/** "1) Understand: …" — prefix one of the four steps to a localized sentence. */
const st = (k: keyof typeof STEP, t: Localized) =>
  T(`${STEP[k].uz}: ${t.uz}`, `${STEP[k].ru}: ${t.ru}`, `${STEP[k].en}: ${t.en}`);

const polya: SkillDef = {
  id: 'g5-polya-steps',
  title: T(
    "Masala yechishning to'rt bosqichi va qisqa yozuv",
    'Четыре шага решения задачи и краткая запись',
    "Pólya's four steps and the short condition",
  ),
  theory: T(
    `Har qanday matnli masalani to'rt bosqichda yechish qulay (D. Poya usuli). 1) Masalani tushunish: nima berilgan, nima so'ralgan, qaysi ma'lumot ortiqcha? Shartni o'z so'zlaringiz bilan qayta ayting va qisqa yozuv tuzing — faqat kattaliklar, sonlar va «?» belgisi yozilgan jadval yoki sxema. 2) Reja tuzish: savoldan berilganlarga qarab fikr yuriting: «Savolga javob berish uchun nimani bilishim kerak? Uni qanday topaman?» Shunday qilib amallar ketma-ketligi hosil bo'ladi. 3) Rejani bajarish: har bir amalni yozib, uning ma'nosini tushuntiring (masalan, «1) $2\\cdot12=24$ (ming so'm) — 2 kg nok narxi»). 4) Orqaga qarash (tekshirish): javob shartning hamma talablarini qanoatlantiradimi, birligi to'g'rimi, javob «aqlga to'g'ri keladimi» (taxminiy baho), boshqa usul bilan ham chiqadimi? Namunaviy masala: 3 kg olma 2 kg nok bilan bir xil turadi, 1 kg nok 12 ming so'm. 5 kg olma qancha turadi? Qisqa yozuv: Nok — 2 kg, 1 kg uchun 12 ming so'm; Olma — 3 kg, xuddi shu pulga; 5 kg olma — ? Reja: 5 kg olma narxini topish uchun 1 kg olma narxi kerak; uni topish uchun 3 kg olma narxi, ya'ni 2 kg nok narxi kerak. Bajarish: $12\\cdot2=24$ ming so'm — 2 kg nok (= 3 kg olma); $24:3=8$ ming so'm — 1 kg olma; $8\\cdot5=40$ ming so'm. Tekshirish: 3 kg olma $8\\cdot3=24$, 2 kg nok ham $24$ — shart bajariladi; olma nokdan arzon, javob mantiqan to'g'ri. Tipik xatolar: savolni oxirigacha o'qimaslik; ortiqcha sonni ham hisobga qo'shish; «$b$ ta kam» ni «$b$ ta ko'p» deb o'qish; oraliq natijani javob deb yozish; tekshiruvni tashlab ketish. (Imtihonda vaqtni taqsimlash strategiyasi «Imtihon formati va strategiyalar» bo'limida.)`,
    `Любую текстовую задачу удобно решать в четыре шага (метод Д. Пойа). 1) Понять задачу: что дано, что требуется найти, какие данные лишние? Перескажите условие своими словами и составьте краткую запись — таблицу или схему, где есть только величины, числа и знак «?». 2) Составить план: рассуждайте от вопроса к данным: «Что нужно знать, чтобы ответить на вопрос? Как это найти?» Так получается последовательность действий. 3) Выполнить план: записывайте каждое действие и его смысл (например, «1) $2\\cdot12=24$ (тыс. сум) — стоят 2 кг груш»). 4) Оглянуться назад (проверка): удовлетворяет ли ответ всем требованиям условия, верны ли единицы, правдоподобен ли ответ (прикидка), получается ли он другим способом? Образец: 3 кг яблок стоят столько же, сколько 2 кг груш, 1 кг груш стоит 12 тыс. сум. Сколько стоят 5 кг яблок? Краткая запись: груши — 2 кг по 12 тыс. сум; яблоки — 3 кг на ту же сумму; 5 кг яблок — ? План: чтобы найти цену 5 кг яблок, нужна цена 1 кг яблок; для неё — стоимость 3 кг яблок, т.е. стоимость 2 кг груш. Решение: $12\\cdot2=24$ тыс. сум — 2 кг груш (= 3 кг яблок); $24:3=8$ тыс. сум — 1 кг яблок; $8\\cdot5=40$ тыс. сум. Проверка: 3 кг яблок стоят $8\\cdot3=24$, 2 кг груш — тоже $24$, условие выполнено; яблоки дешевле груш — ответ правдоподобен. Типичные ошибки: не дочитать вопрос; использовать лишнее число; прочитать «на $b$ меньше» как «на $b$ больше»; записать в ответ промежуточный результат; пропустить проверку. (Стратегия распределения времени на экзамене — в разделе «Формат экзамена и стратегии».)`,
    `Any word problem is easier in four steps (G. Pólya's method). 1) Understand the problem: what is given, what is asked, which data are superfluous? Retell the condition in your own words and write a short condition — a table or diagram with only the quantities, the numbers and a "?". 2) Make a plan: reason from the question back to the data: "What do I need to know to answer the question? How do I find it?" This gives the sequence of operations. 3) Carry out the plan: write every operation together with its meaning (e.g. "1) $2\\cdot12=24$ (thousand sum) — the price of 2 kg of pears"). 4) Look back (check): does the answer satisfy every part of the condition, are the units right, is it reasonable (estimate), does another method give the same? Model problem: 3 kg of apples cost as much as 2 kg of pears, and 1 kg of pears costs 12 thousand sum. How much do 5 kg of apples cost? Short condition: pears — 2 kg at 12 thousand sum; apples — 3 kg for the same money; 5 kg of apples — ? Plan: to price 5 kg of apples I need the price of 1 kg of apples; for that I need the cost of 3 kg of apples, i.e. the cost of 2 kg of pears. Carry out: $12\\cdot2=24$ thousand — 2 kg of pears (= 3 kg of apples); $24:3=8$ thousand — 1 kg of apples; $8\\cdot5=40$ thousand sum. Look back: 3 kg of apples cost $8\\cdot3=24$ and 2 kg of pears also $24$ — the condition holds; apples are cheaper than pears, so the answer is reasonable. Typical mistakes: not reading the question to the end; using a superfluous number; reading "$b$ fewer" as "$b$ more"; giving an intermediate result as the answer; skipping the check. (Exam time strategy is covered in the "Exam format and strategies" section.)`,
  ),
  templates: {
    easy: (r) => {
      if (r.int(0, 1) === 0) {
        // superfluous data
        const a = r.int(6, 15);
        const m = r.int(8, 25);
        const extra = r.int(3, 12);
        const sold = r.int(2, a - 2) * m + r.int(1, m - 1);
        const ans = a * m - sold;
        return num(
          T(
            `Do'konga har birida ${m} kg dan ${a} quti olma va ${extra} quti nok keltirildi. Bir kunda ${sold} kg olma sotildi. Necha kilogramm olma qoldi? Qisqa yozuv tuzing va ortiqcha ma'lumotni toping.`,
            `В магазин привезли ${a} ящиков яблок по ${m} кг в каждом и ${extra} ящиков груш. За день продали ${sold} кг яблок. Сколько килограммов яблок осталось? Составьте краткую запись и найдите лишние данные.`,
            `A shop received ${a} boxes of apples with ${m} kg in each and ${extra} boxes of pears. In a day ${sold} kg of apples were sold. How many kg of apples are left? Write a short condition and find the superfluous data.`,
          ),
          ans,
          [
            st(
              'u',
              T(
                `Olma: keltirildi — ${a} quti × ${m} kg; sotildi — ${sold} kg; qoldi — ? Nok qutilari soni (${extra}) savolga kerak emas — ortiqcha ma'lumot.`,
                `Яблоки: привезли — ${a} ящ. × ${m} кг; продали — ${sold} кг; осталось — ? Число ящиков груш (${extra}) для ответа не нужно — лишние данные.`,
                `Apples: received — ${a} boxes × ${m} kg; sold — ${sold} kg; left — ? The number of boxes of pears (${extra}) is not needed — superfluous data.`,
              ),
            ),
            st(
              'p',
              T(
                'Qolganini topish uchun jami olma kerak; jami = qutilar soni × bir qutidagi massa.',
                'Чтобы найти остаток, нужна вся масса яблок; она равна числу ящиков × массу одного ящика.',
                'To find what is left I need all the apples; that is boxes × mass of one box.',
              ),
            ),
            st('c', S(`$${a}\\cdot ${m} = ${a * m}$; $${a * m} - ${sold} = ${ans}$`)),
            st('l', S(`$${ans} + ${sold} = ${a * m} = ${a}\\cdot ${m}$`)),
          ],
          [
            T(
              "Savolda faqat olma so'ralgan. Qaysi son javob uchun kerak emas?",
              'В вопросе спрашивают только о яблоках. Какое число для ответа не нужно?',
              'The question is only about apples. Which number is not needed?',
            ),
            T(
              'Avval keltirilgan olmaning jami massasini toping.',
              'Сначала найдите всю массу привезённых яблок.',
              'First find the total mass of the apples received.',
            ),
            S(`$${a}\\cdot ${m} - ${sold}$`),
          ],
          `${a}*${m} - ${sold}`,
        );
      }
      // look back: a pupil misread "b fewer"
      const L = r.int(60, 120);
      const a = r.int(15, 28);
      const b = r.int(3, 9);
      const ans = L - a - (a - b);
      const wrong = L - a - (a + b);
      return num(
        T(
          `Uzunligi ${L} m bo'lgan arqondan avval ${a} m, so'ng birinchisidan ${b} m kam qirqib olindi. Arqonning necha metri qoldi? Bir o'quvchi $${L} - ${a} - (${a} + ${b}) = ${wrong}$ deb yechdi. Yechimni shart bo'yicha tekshiring va to'g'ri javobni toping.`,
          `От верёвки длиной ${L} м сначала отрезали ${a} м, а потом на ${b} м меньше, чем в первый раз. Сколько метров верёвки осталось? Ученик решил так: $${L} - ${a} - (${a} + ${b}) = ${wrong}$. Проверьте решение по условию и найдите верный ответ.`,
          `From a rope ${L} m long, first ${a} m were cut off, then ${b} m less than the first time. How many metres of rope are left? A pupil wrote $${L} - ${a} - (${a} + ${b}) = ${wrong}$. Check the solution against the condition and find the correct answer.`,
        ),
        ans,
        [
          st(
            'l',
            T(
              `Shartda ikkinchi bo'lak birinchisidan ${b} m KAM: $${a} - ${b} = ${a - b}$ m, o'quvchi esa $${a} + ${b}$ deb olgan — «kam» so'zi «ko'p» deb o'qilgan.`,
              `По условию второй кусок на ${b} м МЕНЬШЕ первого: $${a} - ${b} = ${a - b}$ м, а ученик взял $${a} + ${b}$ — прочитал «меньше» как «больше».`,
              `By the condition the second piece is ${b} m LESS than the first: $${a} - ${b} = ${a - b}$ m, but the pupil used $${a} + ${b}$ — "less" was read as "more".`,
            ),
          ),
          st('c', S(`$${a} + ${a - b} = ${2 * a - b}$; $${L} - ${2 * a - b} = ${ans}$`)),
          T(
            `Tekshirish: $${ans} + ${a} + ${a - b} = ${L}$ m — hamma shart bajariladi.`,
            `Проверка: $${ans} + ${a} + ${a - b} = ${L}$ м — все условия выполнены.`,
            `Check: $${ans} + ${a} + ${a - b} = ${L}$ m — every condition holds.`,
          ),
        ],
        [
          T(
            "Shartni qayta o'qing: ikkinchi bo'lak birinchisidan uzunmi yoki qisqami?",
            'Перечитайте условие: второй кусок длиннее или короче первого?',
            'Re-read the condition: is the second piece longer or shorter than the first?',
          ),
          T(
            `Ikkinchi bo'lak: $${a} - ${b}$ m.`,
            `Второй кусок: $${a} - ${b}$ м.`,
            `The second piece: $${a} - ${b}$ m.`,
          ),
          S(`$${L} - ${a} - (${a} - ${b})$`),
        ],
        `${L} - ${a} - (${a} - ${b})`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        // equal cost exchange (the model problem)
        const q = r.int(2, 6);
        const pairs: [number, number][] = [
          [3, 2],
          [4, 3],
          [5, 2],
          [5, 3],
          [3, 4],
          [2, 3],
          [5, 4],
        ];
        const [x, y] = r.pick(pairs);
        const pA = q * y;
        const pB = q * x;
        const z = r.int(2, 9);
        const ans = z * pA;
        return num(
          T(
            `${x} kg olma ${y} kg nok bilan bir xil turadi. 1 kg nok ${pB} ming so'm. ${z} kg olma necha ming so'm turadi? Qisqa yozuv va reja tuzing.`,
            `${x} кг яблок стоят столько же, сколько ${y} кг груш. 1 кг груш стоит ${pB} тыс. сум. Сколько тысяч сумов стоят ${z} кг яблок? Составьте краткую запись и план.`,
            `${x} kg of apples cost as much as ${y} kg of pears. 1 kg of pears costs ${pB} thousand sum. How many thousand sum do ${z} kg of apples cost? Make a short condition and a plan.`,
          ),
          ans,
          [
            st(
              'u',
              T(
                `Nok: ${y} kg, 1 kg — ${pB}; olma: ${x} kg — xuddi shu pul; ${z} kg olma — ?`,
                `Груши: ${y} кг, 1 кг — ${pB}; яблоки: ${x} кг — та же сумма; ${z} кг яблок — ?`,
                `Pears: ${y} kg, 1 kg — ${pB}; apples: ${x} kg — the same money; ${z} kg of apples — ?`,
              ),
            ),
            st(
              'p',
              T(
                `${z} kg olma narxi ← 1 kg olma narxi ← ${x} kg olma narxi = ${y} kg nok narxi.`,
                `цена ${z} кг яблок ← цена 1 кг яблок ← стоимость ${x} кг яблок = стоимости ${y} кг груш.`,
                `cost of ${z} kg of apples ← price of 1 kg of apples ← cost of ${x} kg of apples = cost of ${y} kg of pears.`,
              ),
            ),
            st(
              'c',
              S(
                `$${pB}\\cdot ${y} = ${pB * y}$; $${pB * y} : ${x} = ${pA}$; $${pA}\\cdot ${z} = ${ans}$`,
              ),
            ),
            st('l', S(`$${pA}\\cdot ${x} = ${pA * x} = ${pB}\\cdot ${y}$`)),
          ],
          [
            T(
              'Savoldan boshlang: qancha turishini bilish uchun 1 kg olma narxi kerak.',
              'Начните с вопроса: чтобы найти стоимость, нужна цена 1 кг яблок.',
              'Start from the question: to find the cost you need the price of 1 kg of apples.',
            ),
            T(
              `${x} kg olma narxi ${y} kg nok narxiga teng. Uni toping.`,
              `${x} кг яблок стоят как ${y} кг груш. Найдите эту сумму.`,
              `${x} kg of apples cost as much as ${y} kg of pears. Find that amount.`,
            ),
            S(`$${pB}\\cdot ${y} : ${x}\\cdot ${z}$`),
          ],
          `Rational(${pB}*${y}, ${x})*${z}`,
        );
      }
      // notebooks and pens: find the number of pens
      const a = r.int(3, 9);
      const p = r.int(3, 8);
      const q = r.int(2, 6);
      const n = r.int(2, 9);
      const tot = a * p + n * q;
      return num(
        T(
          `Nodira ${p} ming so'mdan ${a} ta daftar va ${q} ming so'mdan bir nechta ruchka sotib oldi. Hammasi uchun ${tot} ming so'm to'ladi. U nechta ruchka olgan? Qisqa yozuvni jadval ko'rinishida tuzing.`,
          `Нодира купила ${a} тетрадей по ${p} тыс. сум и несколько ручек по ${q} тыс. сум. За всё она заплатила ${tot} тыс. сум. Сколько ручек она купила? Составьте краткую запись в виде таблицы.`,
          `Nodira bought ${a} notebooks at ${p} thousand sum each and some pens at ${q} thousand sum each. She paid ${tot} thousand sum in all. How many pens did she buy? Write the short condition as a table.`,
        ),
        n,
        [
          st(
            'u',
            T(
              `Jadval: narx | soni | qiymat. Daftar: ${p} | ${a} | ?; ruchka: ${q} | ? | ?; jami — ${tot}.`,
              `Таблица: цена | количество | стоимость. Тетради: ${p} | ${a} | ?; ручки: ${q} | ? | ?; всего — ${tot}.`,
              `Table: price | quantity | cost. Notebooks: ${p} | ${a} | ?; pens: ${q} | ? | ?; total — ${tot}.`,
            ),
          ),
          st(
            'p',
            T(
              'Ruchkalar soni = ruchkalar qiymati : narx; ruchkalar qiymati = jami − daftarlar qiymati.',
              'Число ручек = стоимость ручек : цена; стоимость ручек = всего − стоимость тетрадей.',
              'Pens = cost of pens : price; cost of pens = total − cost of notebooks.',
            ),
          ),
          st(
            'c',
            S(
              `$${p}\\cdot ${a} = ${p * a}$; $${tot} - ${p * a} = ${n * q}$; $${n * q} : ${q} = ${n}$`,
            ),
          ),
          st('l', S(`$${p}\\cdot ${a} + ${q}\\cdot ${n} = ${tot}$`)),
        ],
        [
          T(
            "Jadvalning qaysi katagi to'liq topiladi? Daftarlar qatoridan boshlang.",
            'Какую клетку таблицы можно заполнить сразу? Начните со строки тетрадей.',
            'Which cell of the table can be filled at once? Start with the notebooks row.',
          ),
          T(
            "Jami puldan daftarlar uchun to'langanni ayiring.",
            'Из всей суммы вычтите стоимость тетрадей.',
            'Subtract the cost of the notebooks from the total.',
          ),
          S(`$(${tot} - ${p}\\cdot ${a}) : ${q}$`),
        ],
        `solve(Eq(${p}*${a} + ${q}*x, ${tot}), x)[0]`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        let a = 20;
        let d1 = 5;
        let b = 16;
        let d2 = 5;
        let c = 4;
        for (let i = 0; i < 300; i++) {
          a = r.int(12, 30);
          d1 = r.int(3, 8);
          b = r.int(10, 30);
          d2 = r.int(3, 8);
          c = r.pick([4, 5, 6, 8, 10, 12]);
          if ((a * d1 + b * d2) % c === 0) break;
        }
        if ((a * d1 + b * d2) % c) [a, d1, b, d2, c] = [20, 5, 16, 5, 4];
        const total = a * d1 + b * d2;
        const ans = total / c;
        return num(
          T(
            `Birinchi sex ${d1} kun davomida kuniga ${a} tadan, ikkinchi sex ${d2} kun davomida kuniga ${b} tadan ko'ylak tikdi. Hamma ko'ylaklar ${c} tadan qutilarga joylandi. Necha quti kerak bo'ldi? Rejani savoldan boshlab tuzing.`,
            `Первый цех ${d1} дней шил по ${a} рубашек в день, второй цех ${d2} дней — по ${b} рубашек в день. Все рубашки уложили в коробки по ${c} штук. Сколько понадобилось коробок? Составьте план, рассуждая от вопроса.`,
            `Workshop 1 sewed ${a} shirts a day for ${d1} days, workshop 2 sewed ${b} shirts a day for ${d2} days. All the shirts were packed in boxes of ${c}. How many boxes were needed? Build the plan starting from the question.`,
          ),
          ans,
          [
            st(
              'p',
              T(
                `Qutilar soni = jami ko'ylak : ${c}; jami = 1-sex + 2-sex; har bir sex = kuniga × kunlar soni.`,
                `Коробок = всех рубашек : ${c}; всех = 1-й цех + 2-й цех; каждый цех = в день × число дней.`,
                `Boxes = all shirts : ${c}; all = workshop 1 + workshop 2; each workshop = per day × days.`,
              ),
            ),
            st(
              'c',
              S(
                `$${a}\\cdot ${d1} = ${a * d1}$; $${b}\\cdot ${d2} = ${b * d2}$; $${a * d1} + ${b * d2} = ${total}$; $${total} : ${c} = ${ans}$`,
              ),
            ),
            st(
              'l',
              T(
                `$${ans}\\cdot ${c} = ${total}$ ko'ylak — hammasi joylandi.`,
                `$${ans}\\cdot ${c} = ${total}$ рубашек — уложены все.`,
                `$${ans}\\cdot ${c} = ${total}$ shirts — all are packed.`,
              ),
            ),
          ],
          [
            T(
              'Qutilar sonini topish uchun nimani bilish kerak?',
              'Что нужно знать, чтобы найти число коробок?',
              'What do you need to know to find the number of boxes?',
            ),
            T(
              "Har bir sex tikkan ko'ylaklarni alohida toping.",
              'Найдите отдельно, сколько рубашек сшил каждый цех.',
              'Find separately how many shirts each workshop sewed.',
            ),
            S(`$(${a}\\cdot ${d1} + ${b}\\cdot ${d2}) : ${c}$`),
          ],
          `(${a}*${d1} + ${b}*${d2})/${c}`,
        );
      }
      const v1 = r.int(5, 12) * 5;
      const t1 = r.int(2, 4);
      const v2 = r.int(3, 6);
      const t2 = r.int(2, 4);
      const rest = r.int(5, 40);
      const D = v1 * t1 + v2 * t2 + rest;
      return num(
        T(
          `Sayyohlar ${D} km yo'l bosishlari kerak. Ular ${t1} soat avtobusda ${v1} km/soat tezlik bilan, so'ng ${t2} soat piyoda ${v2} km/soat tezlik bilan yurishdi. Yana necha kilometr yo'l qoldi? To'rt bosqich bo'yicha yeching.`,
          `Туристам нужно пройти ${D} км. Они ехали ${t1} ч на автобусе со скоростью ${v1} км/ч, а потом шли пешком ${t2} ч со скоростью ${v2} км/ч. Сколько километров им осталось? Решите по четырём шагам.`,
          `Tourists have to cover ${D} km. They rode a bus for ${t1} h at ${v1} km/h, then walked for ${t2} h at ${v2} km/h. How many km are left? Solve in the four steps.`,
        ),
        rest,
        [
          st(
            'u',
            T(
              `Qisqa yozuv: avtobus — ${v1} km/soat, ${t1} soat; piyoda — ${v2} km/soat, ${t2} soat; butun yo'l — ${D} km; qoldi — ?`,
              `Краткая запись: автобус — ${v1} км/ч, ${t1} ч; пешком — ${v2} км/ч, ${t2} ч; весь путь — ${D} км; осталось — ?`,
              `Short condition: bus — ${v1} km/h, ${t1} h; on foot — ${v2} km/h, ${t2} h; whole route — ${D} km; left — ?`,
            ),
          ),
          st(
            'p',
            T(
              "Qolgan yo'l = butun yo'l − bosib o'tilgan; bosib o'tilgan = avtobusda + piyoda ($s = v\\cdot t$).",
              'Осталось = весь путь − пройдено; пройдено = на автобусе + пешком ($s = v\\cdot t$).',
              'Left = whole route − covered; covered = by bus + on foot ($s = v\\cdot t$).',
            ),
          ),
          st(
            'c',
            S(
              `$${v1}\\cdot ${t1} = ${v1 * t1}$; $${v2}\\cdot ${t2} = ${v2 * t2}$; $${D} - ${v1 * t1} - ${v2 * t2} = ${rest}$`,
            ),
          ),
          st('l', S(`$${v1 * t1} + ${v2 * t2} + ${rest} = ${D}$`)),
        ],
        [
          T(
            "Qolgan yo'lni topish uchun qaysi ikki kattalik kerak?",
            'Какие две величины нужны, чтобы найти оставшийся путь?',
            'Which two quantities do you need to find the distance left?',
          ),
          T(
            "Har bir qismda bosib o'tilgan yo'lni $s = v\\cdot t$ bilan toping.",
            'На каждом участке найдите путь по формуле $s = v\\cdot t$.',
            'Find the distance of each part with $s = v\\cdot t$.',
          ),
          S(`$${D} - ${v1}\\cdot ${t1} - ${v2}\\cdot ${t2}$`),
        ],
        `${D} - ${v1}*${t1} - ${v2}*${t2}`,
      );
    },
  },
};

/* =====================================================================
 * Tables for motion, work and price problems (grade 5)
 * ===================================================================== */
const tableMethod: SkillDef = {
  id: 'g5-table-method',
  title: T(
    'Jadval yordamida masala yechish: harakat, ish, narx',
    'Решение задач с помощью таблицы: движение, работа, цена',
    'Solving problems with a table: motion, work and price',
  ),
  theory: T(
    `Ko'p masalalarda uchta kattalik bir xil qonun bilan bog'langan: harakat — masofa = tezlik × vaqt ($s=v\\cdot t$); ish — bajarilgan ish = unumdorlik (1 soatdagi ish) × vaqt ($A=p\\cdot t$); xarid — qiymat = narx × miqdor ($C=a\\cdot n$). Bunday masalani jadval bilan yechamiz: ustunlar — uchta kattalik, qatorlar — ishtirokchilar (jismlar, ishchilar, xaridlar). Ma'lum sonlarni kataklarga yozamiz, so'ralganini «?» bilan belgilaymiz; har bir qatorda ikki katak ma'lum bo'lsa, uchinchisi ko'paytirish yoki bo'lish bilan topiladi. Qatorlar orasidagi bog'lanishga e'tibor bering: «bir xil vaqt», «bir xil narx», «jami» — ular jadvalda bir xil yoki yig'indi bo'lib ko'rinadi. Namunaviy masala: usta soatiga 12 ta, shogird 8 ta detal yasaydi. Ular bir vaqtda ishlab, birgalikda 160 ta detal yasashdi. Necha soat ishlashgan? Jadval: usta — $12$ | $t$ | ?; shogird — $8$ | $t$ | ?; jami ish $160$. Vaqt bir xil, shuning uchun bir soatda birgalikda $12+8=20$ ta, vaqt $160:20=8$ soat. Tekshirish: $12\\cdot8+8\\cdot8=96+64=160$. Ikki qatorni taqqoslash usuli: 3 kg olma va 2 kg nok 34 ming, 3 kg olma va 5 kg nok 61 ming so'm bo'lsa, qatorlar farqi faqat 3 kg nokda: $61-34=27$, 1 kg nok $9$ ming. Bir xil masofada tezlik necha marta katta bo'lsa, vaqt shuncha marta kichik. Tipik xatolar: birliklarni aralashtirish (minut va soat, ming so'm va so'm); «bir xil vaqt» shartini ko'rmaslik; jadvaldagi bo'sh katakni noto'g'ri amal bilan to'ldirish (masalan, vaqtni topishda ko'paytirish).`,
    `Во многих задачах три величины связаны одним законом: движение — расстояние = скорость × время ($s=v\\cdot t$); работа — работа = производительность (работа за 1 ч) × время ($A=p\\cdot t$); покупка — стоимость = цена × количество ($C=a\\cdot n$). Такую задачу решают с помощью таблицы: столбцы — три величины, строки — участники (тела, работники, покупки). Известные числа записываем в клетки, искомое отмечаем «?»; если в строке известны две клетки, третью находим умножением или делением. Обратите внимание на связи между строками: «одинаковое время», «одинаковая цена», «всего» — в таблице они видны как равные клетки или сумма. Образец: мастер делает 12 деталей в час, ученик — 8. Работая одновременно, они сделали вместе 160 деталей. Сколько часов они работали? Таблица: мастер — $12$ | $t$ | ?; ученик — $8$ | $t$ | ?; вся работа $160$. Время одинаковое, поэтому за час вместе $12+8=20$ деталей, время $160:20=8$ ч. Проверка: $12\\cdot8+8\\cdot8=96+64=160$. Приём сравнения строк: если 3 кг яблок и 2 кг груш стоят 34 тыс., а 3 кг яблок и 5 кг груш — 61 тыс. сум, то строки отличаются только 3 кг груш: $61-34=27$, 1 кг груш — $9$ тыс. На одном и том же расстоянии во сколько раз больше скорость, во столько раз меньше время. Типичные ошибки: смешивать единицы (минуты и часы, тысячи сумов и сумы); не заметить условия «одинаковое время»; заполнять пустую клетку не тем действием (например, умножать при поиске времени).`,
    `In many problems three quantities obey the same law: motion — distance = speed × time ($s=v\\cdot t$); work — work done = rate (work per hour) × time ($A=p\\cdot t$); shopping — cost = price × quantity ($C=a\\cdot n$). Such a problem is solved with a table: the columns are the three quantities, the rows are the participants (bodies, workers, purchases). Write the known numbers in the cells and mark the unknown with "?"; when two cells of a row are known, the third is found by multiplying or dividing. Watch the links between rows: "the same time", "the same price", "in total" show up as equal cells or a sum. Model problem: a master makes 12 parts an hour, an apprentice 8. Working at the same time they made 160 parts together. How many hours did they work? Table: master — $12$ | $t$ | ?; apprentice — $8$ | $t$ | ?; total work $160$. The time is the same, so together they make $12+8=20$ an hour and the time is $160:20=8$ h. Check: $12\\cdot8+8\\cdot8=96+64=160$. Comparing rows: if 3 kg of apples and 2 kg of pears cost 34 thousand, and 3 kg of apples and 5 kg of pears cost 61 thousand sum, the rows differ only by 3 kg of pears: $61-34=27$, so 1 kg of pears costs $9$ thousand. Over the same distance, the speed and the time change by the same factor in opposite directions. Typical mistakes: mixing units (minutes and hours, thousands of sum and sum); missing the "same time" condition; filling an empty cell with the wrong operation (e.g. multiplying when looking for the time).`,
  ),
  templates: {
    easy: (r) => {
      if (r.int(0, 1) === 0) {
        const p = r.int(3, 15);
        const a = r.int(2, 6);
        const b = r.int(2, 6);
        const tot = p * (a + b);
        return num(
          T(
            `Bir xil narxdagi shirinlikdan Oybek ${a} kg, Sardor ${b} kg sotib oldi. Ikkalasi birgalikda ${tot} ming so'm to'ladi. Oybek necha ming so'm to'lagan? Narx | miqdor | qiymat jadvalini tuzing.`,
            `Ойбек купил ${a} кг, а Сардор ${b} кг одних и тех же конфет. Вместе они заплатили ${tot} тыс. сум. Сколько тысяч сумов заплатил Ойбек? Составьте таблицу цена | количество | стоимость.`,
            `Oybek bought ${a} kg and Sardor ${b} kg of the same sweets. Together they paid ${tot} thousand sum. How many thousand sum did Oybek pay? Make a price | quantity | cost table.`,
          ),
          p * a,
          [
            T(
              `Jadval: Oybek — ? | ${a} | ?; Sardor — ? | ${b} | ?; narx bir xil, jami qiymat ${tot}.`,
              `Таблица: Ойбек — ? | ${a} | ?; Сардор — ? | ${b} | ?; цена одинаковая, общая стоимость ${tot}.`,
              `Table: Oybek — ? | ${a} | ?; Sardor — ? | ${b} | ?; same price, total cost ${tot}.`,
            ),
            T(
              `Jami miqdor: $${a} + ${b} = ${a + b}$ kg; narx: $${tot} : ${a + b} = ${p}$ ming so'm.`,
              `Общее количество: $${a} + ${b} = ${a + b}$ кг; цена: $${tot} : ${a + b} = ${p}$ тыс. сум.`,
              `Total quantity: $${a} + ${b} = ${a + b}$ kg; price: $${tot} : ${a + b} = ${p}$ thousand.`,
            ),
            T(
              `Oybek: $${p}\\cdot ${a} = ${p * a}$. Tekshirish: $${p * a} + ${p * b} = ${tot}$.`,
              `Ойбек: $${p}\\cdot ${a} = ${p * a}$. Проверка: $${p * a} + ${p * b} = ${tot}$.`,
              `Oybek: $${p}\\cdot ${a} = ${p * a}$. Check: $${p * a} + ${p * b} = ${tot}$.`,
            ),
          ],
          [
            T(
              'Jadvalda qaysi ustun ikkala qatorda bir xil?',
              'Какой столбец в обеих строках одинаков?',
              'Which column is the same in both rows?',
            ),
            T(
              'Jami qiymat va jami miqdordan narxni toping.',
              'По общей стоимости и общему количеству найдите цену.',
              'Find the price from the total cost and the total quantity.',
            ),
            S(`$${tot} : (${a} + ${b})\\cdot ${a}$`),
          ],
          `Rational(${tot}, ${a} + ${b})*${a}`,
        );
      }
      const p = r.int(6, 25);
      const t1 = r.int(2, 6);
      const t2 = r.int(2, 9);
      return num(
        T(
          `Usta ${t1} soatda ${p * t1} ta detal yasadi. Xuddi shunday unumdorlik bilan ishlab, u ${t2} soatda nechta detal yasaydi? Unumdorlik | vaqt | ish jadvalini tuzing.`,
          `Мастер за ${t1} ч сделал ${p * t1} деталей. Сколько деталей он сделает за ${t2} ч, работая с той же производительностью? Составьте таблицу производительность | время | работа.`,
          `A master made ${p * t1} parts in ${t1} h. How many parts will he make in ${t2} h at the same rate? Make a rate | time | work table.`,
        ),
        p * t2,
        [
          T(
            `Jadval: 1-qator — ? | ${t1} | ${p * t1}; 2-qator — xuddi shu | ${t2} | ?`,
            `Таблица: 1-я строка — ? | ${t1} | ${p * t1}; 2-я строка — та же | ${t2} | ?`,
            `Table: row 1 — ? | ${t1} | ${p * t1}; row 2 — the same | ${t2} | ?`,
          ),
          T(
            `Unumdorlik: $${p * t1} : ${t1} = ${p}$ ta/soat.`,
            `Производительность: $${p * t1} : ${t1} = ${p}$ дет./ч.`,
            `Rate: $${p * t1} : ${t1} = ${p}$ parts/h.`,
          ),
          S(`$${p}\\cdot ${t2} = ${p * t2}$`),
        ],
        [
          T(
            'Ikkala qatorda qaysi kattalik bir xil?',
            'Какая величина в обеих строках одна и та же?',
            'Which quantity is the same in both rows?',
          ),
          T(
            'Avval 1 soatdagi ishni toping.',
            'Сначала найдите работу за 1 ч.',
            'First find the work done in 1 h.',
          ),
          S(`$${p * t1} : ${t1}\\cdot ${t2}$`),
        ],
        `Rational(${p * t1}, ${t1})*${t2}`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const p1 = r.int(8, 20);
        const p2 = r.int(4, p1 - 1);
        const t = r.int(3, 9);
        const tot = (p1 + p2) * t;
        const askT = r.int(0, 1) === 0;
        return num(
          T(
            `Usta soatiga ${p1} ta, shogird soatiga ${p2} ta detal yasaydi. Ular bir vaqtda ish boshlab, bir vaqtda tugatishdi va birgalikda ${tot} ta detal yasashdi. ${askT ? 'Ular necha soat ishlashgan?' : 'Usta nechta detal yasagan?'}`,
            `Мастер делает ${p1} деталей в час, ученик — ${p2}. Они начали и закончили работу одновременно и вместе сделали ${tot} деталей. ${askT ? 'Сколько часов они работали?' : 'Сколько деталей сделал мастер?'}`,
            `A master makes ${p1} parts an hour, an apprentice ${p2}. They started and finished at the same time and made ${tot} parts together. ${askT ? 'How many hours did they work?' : 'How many parts did the master make?'}`,
          ),
          askT ? t : p1 * t,
          [
            T(
              `Jadval: usta — ${p1} | $t$ | ?; shogird — ${p2} | $t$ | ?; jami ${tot}. Vaqt bir xil.`,
              `Таблица: мастер — ${p1} | $t$ | ?; ученик — ${p2} | $t$ | ?; всего ${tot}. Время одинаковое.`,
              `Table: master — ${p1} | $t$ | ?; apprentice — ${p2} | $t$ | ?; total ${tot}. The time is the same.`,
            ),
            T(
              `Birgalikdagi unumdorlik: $${p1} + ${p2} = ${p1 + p2}$; vaqt: $${tot} : ${p1 + p2} = ${t}$ soat.`,
              `Совместная производительность: $${p1} + ${p2} = ${p1 + p2}$; время: $${tot} : ${p1 + p2} = ${t}$ ч.`,
              `Joint rate: $${p1} + ${p2} = ${p1 + p2}$; time: $${tot} : ${p1 + p2} = ${t}$ h.`,
            ),
            askT
              ? T(
                  `Tekshirish: $${p1}\\cdot ${t} + ${p2}\\cdot ${t} = ${tot}$.`,
                  `Проверка: $${p1}\\cdot ${t} + ${p2}\\cdot ${t} = ${tot}$.`,
                  `Check: $${p1}\\cdot ${t} + ${p2}\\cdot ${t} = ${tot}$.`,
                )
              : T(
                  `Usta: $${p1}\\cdot ${t} = ${p1 * t}$; shogird: $${p2 * t}$; $${p1 * t} + ${p2 * t} = ${tot}$.`,
                  `Мастер: $${p1}\\cdot ${t} = ${p1 * t}$; ученик: $${p2 * t}$; $${p1 * t} + ${p2 * t} = ${tot}$.`,
                  `Master: $${p1}\\cdot ${t} = ${p1 * t}$; apprentice: $${p2 * t}$; $${p1 * t} + ${p2 * t} = ${tot}$.`,
                ),
          ],
          [
            T(
              'Jadvalda vaqt ustuni ikkala qatorda bir xil.',
              'В таблице столбец времени в обеих строках одинаков.',
              'In the table the time column is the same in both rows.',
            ),
            T(
              'Bir soatda ikkalasi birgalikda nechta detal yasaydi?',
              'Сколько деталей они делают вместе за час?',
              'How many parts do they make together in an hour?',
            ),
            S(askT ? `$${tot} : (${p1} + ${p2})$` : `$${tot} : (${p1} + ${p2})\\cdot ${p1}$`),
          ],
          askT
            ? `solve(Eq(${p1}*x + ${p2}*x, ${tot}), x)[0]`
            : `${p1}*solve(Eq(${p1}*x + ${p2}*x, ${tot}), x)[0]`,
        );
      }
      const t1 = r.int(2, 6);
      let t2 = r.int(2, 8);
      if (t2 === t1) t2 = t1 + 1;
      const q = r.int(1, 4);
      const N = t1 * t2 * q;
      const r1 = N / t1;
      const r2 = N / t2;
      const h = r.int(2, 6);
      const M = (r1 + r2) * h;
      return num(
        T(
          `Birinchi ishchi ${N} ta detalni ${t1} soatda, ikkinchisi xuddi shuncha detalni ${t2} soatda yasaydi. Ikkalasi birgalikda ishlab, ${M} ta detalni necha soatda yasaydi?`,
          `Первый рабочий делает ${N} деталей за ${t1} ч, второй — столько же деталей за ${t2} ч. За сколько часов они вместе сделают ${M} деталей?`,
          `Worker 1 makes ${N} parts in ${t1} h, worker 2 makes the same number in ${t2} h. How many hours will they need together to make ${M} parts?`,
        ),
        h,
        [
          T(
            `Jadval: 1-ishchi — ? | ${t1} | ${N}; 2-ishchi — ? | ${t2} | ${N}.`,
            `Таблица: 1-й — ? | ${t1} | ${N}; 2-й — ? | ${t2} | ${N}.`,
            `Table: worker 1 — ? | ${t1} | ${N}; worker 2 — ? | ${t2} | ${N}.`,
          ),
          T(
            `Unumdorliklar: $${N} : ${t1} = ${r1}$, $${N} : ${t2} = ${r2}$; birgalikda $${r1 + r2}$ ta/soat.`,
            `Производительности: $${N} : ${t1} = ${r1}$, $${N} : ${t2} = ${r2}$; вместе $${r1 + r2}$ дет./ч.`,
            `Rates: $${N} : ${t1} = ${r1}$, $${N} : ${t2} = ${r2}$; together $${r1 + r2}$ parts/h.`,
          ),
          T(
            `Vaqt: $${M} : ${r1 + r2} = ${h}$ soat.`,
            `Время: $${M} : ${r1 + r2} = ${h}$ ч.`,
            `Time: $${M} : ${r1 + r2} = ${h}$ h.`,
          ),
        ],
        [
          T(
            'Har bir ishchining 1 soatdagi ishini (unumdorligini) toping.',
            'Найдите производительность каждого (работу за 1 ч).',
            "Find each worker's rate (work in 1 h).",
          ),
          T(
            "Birgalikdagi unumdorlik — unumdorliklar yig'indisi.",
            'Совместная производительность — сумма производительностей.',
            'The joint rate is the sum of the rates.',
          ),
          S(`$${M} : (${N} : ${t1} + ${N} : ${t2})$`),
        ],
        `${M}/(Rational(${N}, ${t1}) + Rational(${N}, ${t2}))`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const pa = r.int(5, 15);
        const pb = r.int(5, 20);
        const a = r.int(2, 5);
        const b1 = r.int(1, 4);
        const b2 = b1 + r.int(2, 4);
        const C1 = a * pa + b1 * pb;
        const C2 = a * pa + b2 * pb;
        const askA = r.int(0, 1) === 0;
        return num(
          T(
            `${a} kg olma va ${b1} kg nok ${C1} ming so'm, ${a} kg olma va ${b2} kg nok esa ${C2} ming so'm turadi. 1 kg ${askA ? 'olma' : 'nok'} necha ming so'm turadi? Ikki xaridni jadvalda taqqoslang.`,
            `${a} кг яблок и ${b1} кг груш стоят ${C1} тыс. сум, а ${a} кг яблок и ${b2} кг груш — ${C2} тыс. сум. Сколько тысяч сумов стоит 1 кг ${askA ? 'яблок' : 'груш'}? Сравните две покупки в таблице.`,
            `${a} kg of apples and ${b1} kg of pears cost ${C1} thousand sum, while ${a} kg of apples and ${b2} kg of pears cost ${C2} thousand sum. How many thousand sum does 1 kg of ${askA ? 'apples' : 'pears'} cost? Compare the two purchases in a table.`,
          ),
          askA ? pa : pb,
          [
            T(
              `Jadval: 1-xarid — olma ${a}, nok ${b1}, ${C1}; 2-xarid — olma ${a}, nok ${b2}, ${C2}. Olma bir xil — farq faqat nokda.`,
              `Таблица: 1-я покупка — яблоки ${a}, груши ${b1}, ${C1}; 2-я — яблоки ${a}, груши ${b2}, ${C2}. Яблок поровну — разница только в грушах.`,
              `Table: purchase 1 — apples ${a}, pears ${b1}, ${C1}; purchase 2 — apples ${a}, pears ${b2}, ${C2}. Same apples — the difference is only in pears.`,
            ),
            T(
              `$${b2} - ${b1} = ${b2 - b1}$ kg nok $${C2} - ${C1} = ${C2 - C1}$ ming turadi; 1 kg nok: $${C2 - C1} : ${b2 - b1} = ${pb}$.`,
              `$${b2} - ${b1} = ${b2 - b1}$ кг груш стоят $${C2} - ${C1} = ${C2 - C1}$ тыс.; 1 кг груш: $${C2 - C1} : ${b2 - b1} = ${pb}$.`,
              `$${b2} - ${b1} = ${b2 - b1}$ kg of pears cost $${C2} - ${C1} = ${C2 - C1}$ thousand; 1 kg of pears: $${C2 - C1} : ${b2 - b1} = ${pb}$.`,
            ),
            ...(askA
              ? [
                  T(
                    `1-xariddan: $(${C1} - ${b1}\\cdot ${pb}) : ${a} = ${pa}$.`,
                    `Из 1-й покупки: $(${C1} - ${b1}\\cdot ${pb}) : ${a} = ${pa}$.`,
                    `From purchase 1: $(${C1} - ${b1}\\cdot ${pb}) : ${a} = ${pa}$.`,
                  ),
                ]
              : []),
            T(
              `Tekshirish: $${a}\\cdot ${pa} + ${b2}\\cdot ${pb} = ${C2}$.`,
              `Проверка: $${a}\\cdot ${pa} + ${b2}\\cdot ${pb} = ${C2}$.`,
              `Check: $${a}\\cdot ${pa} + ${b2}\\cdot ${pb} = ${C2}$.`,
            ),
          ],
          [
            T(
              'Ikki xarid qatorini taqqoslang: nimasi bilan farq qiladi?',
              'Сравните строки двух покупок: чем они отличаются?',
              'Compare the two rows: how do they differ?',
            ),
            T(
              "Narxlar farqi faqat qo'shimcha nok uchun.",
              'Разница в стоимости — только за добавочные груши.',
              'The difference in cost is only for the extra pears.',
            ),
            S(
              askA
                ? `$(${C1} - ${b1}\\cdot (${C2} - ${C1}) : ${b2 - b1}) : ${a}$`
                : `$(${C2} - ${C1}) : (${b2} - ${b1})$`,
            ),
          ],
          askA
            ? `solve([Eq(${a}*x + ${b1}*y, ${C1}), Eq(${a}*x + ${b2}*y, ${C2})], [x, y])[x]`
            : `solve([Eq(${a}*x + ${b1}*y, ${C1}), Eq(${a}*x + ${b2}*y, ${C2})], [x, y])[y]`,
        );
      }
      if (kind === 1) {
        const pm = r.int(8, 20);
        const pa = r.int(3, 7);
        const m = r.int(2, 4);
        const a1 = r.int(1, 3);
        const a2 = a1 + r.int(2, 3);
        const W1 = m * pm + a1 * pa;
        const W2 = m * pm + a2 * pa;
        return num(
          T(
            `${m} usta va ${a1} shogird birgalikda soatiga ${W1} ta detal, ${m} usta va ${a2} shogird esa soatiga ${W2} ta detal yasaydi. Bitta usta soatiga nechta detal yasaydi? (Barcha ustalar bir xil, barcha shogirdlar bir xil ishlaydi.)`,
            `${m} мастера и ${a1} ${ruN(a1, UCH)} вместе делают ${W1} ${ruN(W1, ['деталь', 'детали', 'деталей'])} в час, а ${m} мастера и ${a2} ${ruN(a2, UCH)} — ${W2} ${ruN(W2, ['деталь', 'детали', 'деталей'])} в час. Сколько деталей в час делает один мастер? (Все мастера работают одинаково, все ученики — тоже.)`,
            `${m} masters and ${a1} apprentice${a1 > 1 ? 's' : ''} make ${W1} parts an hour together, while ${m} masters and ${a2} apprentices make ${W2} parts an hour. How many parts an hour does one master make? (All masters work alike, and so do all apprentices.)`,
          ),
          pm,
          [
            T(
              `Qatorlarni taqqoslaymiz: farq $${a2} - ${a1} = ${a2 - a1}$ shogird, ular soatiga $${W2} - ${W1} = ${W2 - W1}$ ta yasaydi; bitta shogird: $${W2 - W1} : ${a2 - a1} = ${pa}$.`,
              `Сравниваем строки: разница — $${a2} - ${a1} = ${a2 - a1}$ ${ruN(a2 - a1, UCH)}, они делают $${W2} - ${W1} = ${W2 - W1}$ дет./ч; один ученик: $${W2 - W1} : ${a2 - a1} = ${pa}$.`,
              `Compare the rows: the difference is $${a2} - ${a1} = ${a2 - a1}$ apprentices, who make $${W2} - ${W1} = ${W2 - W1}$ parts/h; one apprentice: $${W2 - W1} : ${a2 - a1} = ${pa}$.`,
            ),
            T(
              `1-qatordan: ustalar soatiga $${W1} - ${a1}\\cdot ${pa} = ${m * pm}$; bitta usta $${m * pm} : ${m} = ${pm}$.`,
              `Из 1-й строки: мастера делают $${W1} - ${a1}\\cdot ${pa} = ${m * pm}$ дет./ч; один мастер $${m * pm} : ${m} = ${pm}$.`,
              `From row 1: the masters make $${W1} - ${a1}\\cdot ${pa} = ${m * pm}$ parts/h; one master $${m * pm} : ${m} = ${pm}$.`,
            ),
            T(
              `Tekshirish: $${m}\\cdot ${pm} + ${a2}\\cdot ${pa} = ${W2}$.`,
              `Проверка: $${m}\\cdot ${pm} + ${a2}\\cdot ${pa} = ${W2}$.`,
              `Check: $${m}\\cdot ${pm} + ${a2}\\cdot ${pa} = ${W2}$.`,
            ),
          ],
          [
            T(
              'Ikki qatorni taqqoslang: ustalar soni bir xil.',
              'Сравните две строки: мастеров одинаково.',
              'Compare the two rows: the number of masters is the same.',
            ),
            T(
              'Avval bitta shogirdning unumdorligini toping.',
              'Сначала найдите производительность одного ученика.',
              "First find one apprentice's rate.",
            ),
            S(`$(${W1} - ${a1}\\cdot ${pa}) : ${m}$`),
          ],
          `solve([Eq(${m}*x + ${a1}*y, ${W1}), Eq(${m}*x + ${a2}*y, ${W2})], [x, y])[x]`,
        );
      }
      // same distance: speeds k times different, times differ by h
      const v1 = r.int(3, 6);
      const k = r.int(2, 4);
      const tc = r.int(1, 4);
      const h = (k - 1) * tc;
      const v2 = k * v1;
      const s = v2 * tc;
      return num(
        T(
          `Qishloqdan shaharga piyoda ${v1} km/soat tezlik bilan borilsa, velosipedda ${v2} km/soat tezlik bilan borilgandan ${h} soat ko'p vaqt ketadi. Qishloqdan shahargacha necha km?`,
          `Если идти из села в город пешком со скоростью ${v1} км/ч, дорога займёт на ${h} ч больше, чем на велосипеде со скоростью ${v2} км/ч. Сколько километров от села до города?`,
          `Walking from the village to the town at ${v1} km/h takes ${h} h longer than cycling at ${v2} km/h. How many km is it from the village to the town?`,
        ),
        s,
        [
          T(
            `Jadval: piyoda — ${v1} | ? | $s$; velosiped — ${v2} | ? | $s$. Masofa bir xil.`,
            `Таблица: пешком — ${v1} | ? | $s$; велосипед — ${v2} | ? | $s$. Расстояние одинаковое.`,
            `Table: walking — ${v1} | ? | $s$; cycling — ${v2} | ? | $s$. The distance is the same.`,
          ),
          T(
            `Tezlik $${v2} : ${v1} = ${k}$ marta katta, demak, piyoda vaqt ${k} marta ko'p: farq $${k} - 1 = ${k - 1}$ ta «velosiped vaqti».`,
            `Скорость больше в $${v2} : ${v1} = ${k}$ раза, значит, время пешком в ${k} раза больше: разница — $${k} - 1 = ${k - 1}$ «велосипедных времени».`,
            `The speed is $${v2} : ${v1} = ${k}$ times greater, so walking takes ${k} times as long: the difference is $${k} - 1 = ${k - 1}$ "cycling times".`,
          ),
          T(
            `Velosiped vaqti: $${h} : ${k - 1} = ${tc}$ soat; masofa: $${v2}\\cdot ${tc} = ${s}$ km.`,
            `Время на велосипеде: $${h} : ${k - 1} = ${tc}$ ч; расстояние: $${v2}\\cdot ${tc} = ${s}$ км.`,
            `Cycling time: $${h} : ${k - 1} = ${tc}$ h; distance: $${v2}\\cdot ${tc} = ${s}$ km.`,
          ),
          T(
            `Tekshirish: piyoda $${s} : ${v1} = ${s / v1}$ soat, $${s / v1} - ${tc} = ${h}$.`,
            `Проверка: пешком $${s} : ${v1} = ${s / v1}$ ч, $${s / v1} - ${tc} = ${h}$.`,
            `Check: walking takes $${s} : ${v1} = ${s / v1}$ h, $${s / v1} - ${tc} = ${h}$.`,
          ),
        ],
        [
          T(
            'Jadvalda qaysi ustun ikkala qatorda bir xil?',
            'Какой столбец в обеих строках одинаков?',
            'Which column is the same in both rows?',
          ),
          T(
            "Bir xil masofada tezlik necha marta katta bo'lsa, vaqt shuncha marta kichik.",
            'На одном расстоянии во сколько раз больше скорость, во столько раз меньше время.',
            'Over the same distance, the time shrinks by the same factor as the speed grows.',
          ),
          S(`$${v2}\\cdot ${h} : (${v2} : ${v1} - 1)$`),
        ],
        `solve(Eq(x/${v1} - x/${v2}, ${h}), x)[0]`,
      );
    },
  },
};

/* =====================================================================
 * Working backwards (grade 5)
 * ===================================================================== */
type Op = { k: 'mul' | 'add' | 'sub' | 'div'; v: number };
/** One operation of the chain; Uzbek needs the case of "it" / "the result" (uni, unga, undan). */
const opTxt = (o: Op, first: boolean): Localized => {
  const [acc, dat, abl] = first ? ['uni', 'unga', 'undan'] : ['natijani', 'natijaga', 'natijadan'];
  return {
    mul: T(`${acc} ${o.v} ga ko'paytirdim`, `умножил на ${o.v}`, `multiplied it by ${o.v}`),
    add: T(`${dat} ${o.v} ni qo'shdim`, `прибавил ${o.v}`, `added ${o.v}`),
    sub: T(`${abl} ${o.v} ni ayirdim`, `вычел ${o.v}`, `subtracted ${o.v}`),
    div: T(`${acc} ${o.v} ga bo'ldim`, `разделил на ${o.v}`, `divided it by ${o.v}`),
  }[o.k];
};
const fwd = (o: Op, x: number) =>
  o.k === 'mul' ? x * o.v : o.k === 'add' ? x + o.v : o.k === 'sub' ? x - o.v : x / o.v;
const inv = (o: Op, y: number) =>
  o.k === 'mul' ? y / o.v : o.k === 'add' ? y - o.v : o.k === 'sub' ? y + o.v : y * o.v;
const invTex = (o: Op, y: number) =>
  `${y} ${o.k === 'mul' ? ':' : o.k === 'add' ? '-' : o.k === 'sub' ? '+' : '\\cdot'} ${o.v} = ${inv(o, y)}`;
const pyOp = (o: Op, e: string) =>
  o.k === 'mul'
    ? `(${e})*${o.v}`
    : o.k === 'add'
      ? `(${e})+${o.v}`
      : o.k === 'sub'
        ? `(${e})-${o.v}`
        : `(${e})/${o.v}`;

/** A random chain of operations with integer intermediate values starting from x0. */
function chain(r: Rng, x0: number, n: number): Op[] {
  const ops: Op[] = [];
  let x = x0;
  let last = '';
  for (let i = 0; i < n; i++) {
    const opts: Op[] = [];
    if (last !== 'mul' && last !== 'div') opts.push({ k: 'mul', v: r.int(2, 6) });
    if (last !== 'add' && last !== 'sub') {
      opts.push({ k: 'add', v: r.int(3, 30) });
      if (x > 8) opts.push({ k: 'sub', v: r.int(2, Math.min(30, x - 2)) });
    }
    if (last !== 'mul' && last !== 'div') {
      const ds = [2, 3, 4, 5].filter((d) => x % d === 0 && x / d > 1);
      if (ds.length) opts.push({ k: 'div', v: r.pick(ds) });
    }
    const o = r.pick(opts);
    ops.push(o);
    x = fwd(o, x);
    last = o.k;
  }
  return ops;
}
const joinOps = (ops: Op[], l: keyof Localized) => {
  const parts = ops.map((o, i) => opTxt(o, i === 0)[l]);
  const and = l === 'uz' ? ", so'ng " : l === 'ru' ? ', затем ' : ', then ';
  return parts.join(and);
};

const workingBackwards: SkillDef = {
  id: 'g5-working-backwards',
  title: T('Masalani oxiridan boshlab yechish', 'Решение задач с конца', 'Working backwards'),
  theory: T(
    `Agar masalada natija (oxirgi holat) ma'lum bo'lsa va unga qanday amallar ketma-ketligi bilan kelingani aytilsa, uni oxiridan boshlab yechamiz: oxirgi holatdan boshlab har bir amalni teskari tartibda bekor qilamiz. Teskari amallar: qo'shish ↔ ayirish, ko'paytirish ↔ bo'lish, «yarmini sarfladi» ↔ «qolgani ikki baravar oshiriladi». Qulay yozuv — «zanjir» yoki jadval: yuqorida to'g'ri yo'nalish (son → amallar → natija), pastda teskari yo'nalish. Namunaviy masala: men son o'yladim, uni $3$ ga ko'paytirdim, $7$ ni ayirdim, natijani $2$ ga bo'ldim va $13$ hosil bo'ldi. Qanday son o'ylangan? Oxiridan: $2$ ga bo'lishdan oldin $13\\cdot2=26$ edi; $7$ ni ayirishdan oldin $26+7=33$; $3$ ga ko'paytirishdan oldin $33:3=11$. Tekshirish (oldinga): $11\\cdot3=33$, $33-7=26$, $26:2=13$ ✓. Ikkinchi namuna: Aziz pulining yarmini kitobga sarfladi, so'ng yana $5$ ming so'mga daftar oldi va unda $10$ ming so'm qoldi. Oxiridan: daftardan oldin $10+5=15$ ming, bu esa pulning yarmi, demak boshida $15\\cdot2=30$ ming so'm bo'lgan. «Qolganining yarmi» uchraydigan masalalarda har bosqichda «qolgan»ning o'zi teskari hisoblanadi. Ikki baravar o'sish masalasi: suv nilufari har kuni ikki baravar ko'payib, $20$-kuni ko'lni to'liq qoplasa, yarmini $19$-kuni qoplagan — oxiridan bir qadam orqaga. Tipik xatolar: amallarni to'g'ri tartibda bekor qilish (oxirgi amal birinchi bekor qilinadi!); teskari amal o'rniga o'sha amalni takrorlash; «qolganining yarmi»ni «butunning yarmi» deb olish; oldinga tekshiruv qilmaslik.`,
    `Если в задаче известен результат (конечное состояние) и сказано, какими действиями к нему пришли, её решают с конца: начиная с конечного состояния, отменяют каждое действие в обратном порядке. Обратные действия: сложение ↔ вычитание, умножение ↔ деление, «потратил половину» ↔ «остаток удваивается». Удобная запись — «цепочка» или таблица: сверху прямой ход (число → действия → результат), снизу обратный. Образец: я задумал число, умножил его на $3$, вычел $7$, результат разделил на $2$ и получил $13$. Какое число задумано? С конца: до деления на $2$ было $13\\cdot2=26$; до вычитания $7$ — $26+7=33$; до умножения на $3$ — $33:3=11$. Проверка (прямой ход): $11\\cdot3=33$, $33-7=26$, $26:2=13$ ✓. Второй образец: Азиз потратил половину денег на книгу, затем ещё $5$ тыс. сум на тетради, и у него осталось $10$ тыс. сум. С конца: до тетрадей было $10+5=15$ тыс., это половина денег, значит, вначале было $15\\cdot2=30$ тыс. сум. В задачах с «половиной остатка» на каждом шаге в обратную сторону пересчитывают именно остаток. Задача об удвоении: кувшинки каждый день удваиваются и на $20$-й день покрыли пруд целиком — наполовину он был покрыт на $19$-й день, один шаг назад. Типичные ошибки: отменять действия не в обратном порядке (последнее действие отменяется первым!); повторять действие вместо обратного; путать «половину остатка» с «половиной всего»; не делать проверку прямым ходом.`,
    `When a problem gives the result (the final state) and tells which operations led to it, solve it backwards: start from the final state and undo each operation in reverse order. Inverse operations: adding ↔ subtracting, multiplying ↔ dividing, "spent half" ↔ "double what is left". A handy record is a chain or table: the forward direction on top (number → operations → result), the backward one below. Model problem: I thought of a number, multiplied it by $3$, subtracted $7$, divided the result by $2$ and got $13$. What was the number? Backwards: before dividing by $2$ it was $13\\cdot2=26$; before subtracting $7$ — $26+7=33$; before multiplying by $3$ — $33:3=11$. Check forwards: $11\\cdot3=33$, $33-7=26$, $26:2=13$ ✓. Second model: Aziz spent half of his money on a book, then another $5$ thousand sum on notebooks, and had $10$ thousand left. Backwards: before the notebooks he had $10+5=15$ thousand, which was half the money, so at the start he had $15\\cdot2=30$ thousand sum. In problems with "half of the remainder" each backward step recomputes the remainder itself. A doubling problem: water lilies double every day and cover the pond on day $20$ — so half of it was covered on day $19$, one step back. Typical mistakes: undoing the operations in the wrong order (the last operation is undone first!); repeating an operation instead of inverting it; confusing "half of the rest" with "half of the whole"; not checking forwards.`,
  ),
  templates: {
    easy: (r) => {
      const x0 = r.int(3, 30);
      const ops = chain(r, x0, 2);
      const res = ops.reduce((x, o) => fwd(o, x), x0);
      const back: string[] = [];
      let y = res;
      for (const o of [...ops].reverse()) {
        back.push(invTex(o, y));
        y = inv(o, y);
      }
      return num(
        T(
          `Men son o'yladim, ${joinOps(ops, 'uz')} va ${res} hosil bo'ldi. Qanday son o'ylangan?`,
          `Я задумал число, ${joinOps(ops, 'ru')} и получил ${res}. Какое число я задумал?`,
          `I thought of a number, ${joinOps(ops, 'en')} and got ${res}. What number did I think of?`,
        ),
        x0,
        [
          T(
            'Oxiridan boshlaymiz va amallarni teskari tartibda teskari amal bilan bekor qilamiz.',
            'Начинаем с конца и отменяем действия в обратном порядке обратными действиями.',
            'Start from the end and undo the operations in reverse order with inverse operations.',
          ),
          S(`$${back.join('$; $')}$`),
          T(
            `Tekshirish (oldinga): $${x0}$ dan boshlab amallarni bajarsak, $${res}$ chiqadi.`,
            `Проверка (прямой ход): выполнив действия начиная с $${x0}$, получаем $${res}$.`,
            `Check forwards: doing the operations starting from $${x0}$ gives $${res}$.`,
          ),
        ],
        [
          T(
            "Qaysi amal oxirgi bajarilgan? Uni birinchi bo'lib bekor qiling.",
            'Какое действие выполнено последним? Отмените его первым.',
            'Which operation was done last? Undo it first.',
          ),
          T(
            "Ko'paytirishni bo'lish bilan, qo'shishni ayirish bilan bekor qiling (va aksincha).",
            'Умножение отменяется делением, сложение — вычитанием (и наоборот).',
            'Undo multiplying by dividing, adding by subtracting (and vice versa).',
          ),
          S(`$${back[0]!.replace(/ = .*$/, '')}$`),
        ],
        `solve(Eq(${ops.reduce((e, o) => pyOp(o, e), 'x')}, ${res}), x)[0]`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const x0 = r.int(4, 40);
        const ops = chain(r, x0, 3);
        const res = ops.reduce((x, o) => fwd(o, x), x0);
        const back: string[] = [];
        let y = res;
        for (const o of [...ops].reverse()) {
          back.push(invTex(o, y));
          y = inv(o, y);
        }
        return num(
          T(
            `Men son o'yladim, ${joinOps(ops, 'uz')} va ${res} hosil bo'ldi. Qanday son o'ylangan?`,
            `Я задумал число, ${joinOps(ops, 'ru')} и получил ${res}. Какое число я задумал?`,
            `I thought of a number, ${joinOps(ops, 'en')} and got ${res}. What number did I think of?`,
          ),
          x0,
          [
            T(
              'Zanjirni oxiridan boshlab teskari amallar bilan yuramiz:',
              'Идём по цепочке с конца обратными действиями:',
              'Walk the chain from the end with inverse operations:',
            ),
            S(`$${back.join('$; $')}$`),
            T(
              `Tekshirish: $${x0}$ bilan oldinga hisoblasak, $${res}$ chiqadi.`,
              `Проверка: прямой счёт с $${x0}$ даёт $${res}$.`,
              `Check: computing forwards from $${x0}$ gives $${res}$.`,
            ),
          ],
          [
            T(
              'Natijadan boshlang: oxirgi amalni birinchi bekor qiling.',
              'Начните с результата: последнее действие отменяется первым.',
              'Start from the result: the last operation is undone first.',
            ),
            T(
              'Har bir amal uchun teskari amalni yozing.',
              'Для каждого действия запишите обратное.',
              'Write the inverse of each operation.',
            ),
            S(`$${back[0]}$, …`),
          ],
          `solve(Eq(${ops.reduce((e, o) => pyOp(o, e), 'x')}, ${res}), x)[0]`,
        );
      }
      const L = r.int(3, 25);
      const c = r.int(2, 15);
      const x0 = 2 * (L + c);
      return num(
        T(
          `Aziz pulining yarmini kitobga sarfladi, so'ng yana ${c} ming so'mga daftarlar oldi. Unda ${L} ming so'm qoldi. Azizda dastlab necha ming so'm bo'lgan?`,
          `Азиз потратил половину своих денег на книгу, а потом ещё ${c} тыс. сум на тетради. У него осталось ${L} тыс. сум. Сколько тысяч сумов было у Азиза вначале?`,
          `Aziz spent half of his money on a book and then another ${c} thousand sum on notebooks. He had ${L} thousand sum left. How many thousand sum did Aziz have at first?`,
        ),
        x0,
        [
          T(
            `Oxiridan: daftarlardan oldin $${L} + ${c} = ${L + c}$ ming so'm bor edi.`,
            `С конца: до покупки тетрадей было $${L} + ${c} = ${L + c}$ тыс. сум.`,
            `Backwards: before the notebooks he had $${L} + ${c} = ${L + c}$ thousand.`,
          ),
          T(
            `Bu pulning yarmi, demak, boshida $${L + c}\\cdot 2 = ${x0}$ ming so'm.`,
            `Это половина денег, значит, вначале $${L + c}\\cdot 2 = ${x0}$ тыс. сум.`,
            `That is half the money, so at the start $${L + c}\\cdot 2 = ${x0}$ thousand.`,
          ),
          T(
            `Tekshirish: $${x0} : 2 = ${x0 / 2}$, $${x0 / 2} - ${c} = ${L}$ ✓.`,
            `Проверка: $${x0} : 2 = ${x0 / 2}$, $${x0 / 2} - ${c} = ${L}$ ✓.`,
            `Check: $${x0} : 2 = ${x0 / 2}$, $${x0 / 2} - ${c} = ${L}$ ✓.`,
          ),
        ],
        [
          T(
            'Oxirgi xariddan oldin qancha pul bor edi?',
            'Сколько денег было до последней покупки?',
            'How much money was there before the last purchase?',
          ),
          T(
            'Kitobdan keyin pulning yarmi qolgan edi.',
            'После книги осталась половина денег.',
            'After the book, half of the money was left.',
          ),
          S(`$(${L} + ${c})\\cdot 2$`),
        ],
        `solve(Eq(x/2 - ${c}, ${L}), x)[0]`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        // "half of what is left and one more", three times
        const left = r.int(1, 9);
        const c = r.int(1, 3);
        const vals = [left];
        for (let i = 0; i < 3; i++) vals.push(2 * (vals[i]! + c));
        const x0 = vals[3]!;
        return num(
          T(
            `Savatdagi olmalarni uch aka-uka bo'lishdi. To'ng'ichi bor olmaning yarmini va yana ${c} ta oldi, o'rtanchasi qolganining yarmini va yana ${c} ta oldi, kenjasi ham qolganining yarmini va yana ${c} ta oldi. Savatda ${left} ta olma qoldi. Dastlab savatda nechta olma bo'lgan?`,
            `Три брата делили яблоки из корзины. Старший взял половину всех яблок и ещё ${c}, средний — половину оставшихся и ещё ${c}, младший — тоже половину оставшихся и ещё ${c}. В корзине осталось ${left} ${ruN(left, ['яблоко', 'яблока', 'яблок'])}. Сколько яблок было в корзине вначале?`,
            `Three brothers shared the apples in a basket. The eldest took half of the apples and ${c} more, the middle one took half of the rest and ${c} more, and the youngest also took half of the rest and ${c} more. ${left} apple${left > 1 ? 's were' : ' was'} left. How many apples were in the basket at first?`,
          ),
          x0,
          [
            T(
              `Har bir aka-uka olgandan keyin qolgan = (oldingi yarmi) − ${c}. Teskari: oldingi = (qolgan + ${c})·2.`,
              `После каждого брата остаётся (половина прежнего) − ${c}. Обратно: прежнее = (остаток + ${c})·2.`,
              `After each brother: left = (half of before) − ${c}. Backwards: before = (left + ${c})·2.`,
            ),
            T(
              `Kenjadan oldin: $(${vals[0]} + ${c})\\cdot 2 = ${vals[1]}$; o'rtanchadan oldin: $(${vals[1]} + ${c})\\cdot 2 = ${vals[2]}$; to'ng'ichdan oldin: $(${vals[2]} + ${c})\\cdot 2 = ${x0}$.`,
              `До младшего: $(${vals[0]} + ${c})\\cdot 2 = ${vals[1]}$; до среднего: $(${vals[1]} + ${c})\\cdot 2 = ${vals[2]}$; до старшего: $(${vals[2]} + ${c})\\cdot 2 = ${x0}$.`,
              `Before the youngest: $(${vals[0]} + ${c})\\cdot 2 = ${vals[1]}$; before the middle: $(${vals[1]} + ${c})\\cdot 2 = ${vals[2]}$; before the eldest: $(${vals[2]} + ${c})\\cdot 2 = ${x0}$.`,
            ),
            T(
              `Tekshirish: $${x0} : 2 - ${c} = ${vals[2]}$, $${vals[2]} : 2 - ${c} = ${vals[1]}$, $${vals[1]} : 2 - ${c} = ${left}$ ✓.`,
              `Проверка: $${x0} : 2 - ${c} = ${vals[2]}$, $${vals[2]} : 2 - ${c} = ${vals[1]}$, $${vals[1]} : 2 - ${c} = ${left}$ ✓.`,
              `Check: $${x0} : 2 - ${c} = ${vals[2]}$, $${vals[2]} : 2 - ${c} = ${vals[1]}$, $${vals[1]} : 2 - ${c} = ${left}$ ✓.`,
            ),
          ],
          [
            T(
              'Oxirgi holatdan — qolgan olmalardan boshlang.',
              'Начните с конечного состояния — с оставшихся яблок.',
              'Start from the final state — the apples left.',
            ),
            T(
              `Kenjasi olishidan oldin: (qolgan + ${c}) ni 2 ga ko'paytiring.`,
              `До младшего: (остаток + ${c}), умноженный на 2.`,
              `Before the youngest: (left + ${c}) times 2.`,
            ),
            S(`$((( ${left} + ${c})\\cdot 2 + ${c})\\cdot 2 + ${c})\\cdot 2$`),
          ],
          `solve(Eq(((x/2 - ${c})/2 - ${c})/2 - ${c}, ${left}), x)[0]`,
        );
      }
      if (kind === 1) {
        // doubling backwards
        const n = r.int(12, 40);
        const k = r.int(2, 4);
        const den = 2 ** k;
        return num(
          T(
            `Ko'ldagi suv nilufarlari har kuni ikki baravar ko'payadi va ${n}-kuni ko'lni to'liq qoplaydi. Nechanchi kuni ular ko'lning $\\frac{1}{${den}}$ qismini qoplagan?`,
            `Кувшинки на озере каждый день удваиваются и на ${n}-й день покрывают всё озеро. В какой день они покрывали $\\frac{1}{${den}}$ часть озера?`,
            `The water lilies on a lake double every day and cover the whole lake on day ${n}. On which day did they cover $\\frac{1}{${den}}$ of the lake?`,
          ),
          n - k,
          [
            T(
              'Oxiridan yuramiz: bir kun oldin maydon ikki baravar kichik edi.',
              'Идём с конца: днём раньше площадь была вдвое меньше.',
              'Work backwards: one day earlier the area was half as large.',
            ),
            T(
              `$1 \\to \\frac{1}{2} \\to \\dots \\to \\frac{1}{${den}}$ — bu ${k} ta qadam orqaga ($${den} = 2^${k}$).`,
              `$1 \\to \\frac{1}{2} \\to \\dots \\to \\frac{1}{${den}}$ — это ${k} ${ruN(k, ['шаг', 'шага', 'шагов'])} назад ($${den} = 2^${k}$).`,
              `$1 \\to \\frac{1}{2} \\to \\dots \\to \\frac{1}{${den}}$ — that is ${k} step${k > 1 ? 's' : ''} back ($${den} = 2^${k}$).`,
            ),
            S(`$${n} - ${k} = ${n - k}$`),
          ],
          [
            T(
              `${n}-kundan bir kun oldin ko'lning qancha qismi qoplangan edi?`,
              `Какая часть озера была покрыта за день до ${n}-го дня?`,
              `What part of the lake was covered one day before day ${n}?`,
            ),
            T(
              `$\\frac{1}{${den}}$ ga yetguncha necha marta ikkiga bo'lish kerak?`,
              `Сколько раз нужно разделить на 2, чтобы получить $\\frac{1}{${den}}$?`,
              `How many halvings take you to $\\frac{1}{${den}}$?`,
            ),
            S(`$${n} - ${k}$`),
          ],
          `${n} - log(${den}, 2)`,
        );
      }
      // tank: 1/a poured out, then 1/b of the rest, L left
      const a = r.int(2, 5);
      const b = r.int(2, 5);
      const q = r.int(1, 6);
      const L = (a - 1) * (b - 1) * q;
      const mid = (L * b) / (b - 1);
      const x0 = a * b * q;
      return num(
        T(
          `Bochkadagi suvning birinchi kuni $\\frac{1}{${a}}$ qismi, ikkinchi kuni qolganining $\\frac{1}{${b}}$ qismi ishlatildi. Bochkada ${L} litr suv qoldi. Dastlab bochkada necha litr suv bo'lgan?`,
          `В первый день израсходовали $\\frac{1}{${a}}$ воды из бочки, во второй — $\\frac{1}{${b}}$ остатка. В бочке осталось ${L} л воды. Сколько литров воды было в бочке вначале?`,
          `On the first day $\\frac{1}{${a}}$ of the water in a barrel was used, on the second day $\\frac{1}{${b}}$ of the rest. ${L} litres were left. How many litres were in the barrel at first?`,
        ),
        x0,
        [
          T(
            `Oxiridan: ikkinchi kun qolganining $\\frac{1}{${b}}$ qismi ishlatilgan, ${L} l esa uning $\\frac{${b - 1}}{${b}}$ qismi: $${L} : ${b - 1}\\cdot ${b} = ${mid}$ l.`,
            `С конца: во второй день израсходовали $\\frac{1}{${b}}$ остатка, а ${L} л — это $\\frac{${b - 1}}{${b}}$ его: $${L} : ${b - 1}\\cdot ${b} = ${mid}$ л.`,
            `Backwards: on day 2, $\\frac{1}{${b}}$ of the rest was used, so ${L} l is $\\frac{${b - 1}}{${b}}$ of it: $${L} : ${b - 1}\\cdot ${b} = ${mid}$ l.`,
          ),
          T(
            `${mid} l — butun suvning $\\frac{${a - 1}}{${a}}$ qismi: $${mid} : ${a - 1}\\cdot ${a} = ${x0}$ l.`,
            `${mid} л — это $\\frac{${a - 1}}{${a}}$ всей воды: $${mid} : ${a - 1}\\cdot ${a} = ${x0}$ л.`,
            `${mid} l is $\\frac{${a - 1}}{${a}}$ of all the water: $${mid} : ${a - 1}\\cdot ${a} = ${x0}$ l.`,
          ),
          T(
            `Tekshirish: $${x0} - ${x0 / a} = ${mid}$, $${mid} - ${mid / b} = ${L}$ ✓.`,
            `Проверка: $${x0} - ${x0 / a} = ${mid}$, $${mid} - ${mid / b} = ${L}$ ✓.`,
            `Check: $${x0} - ${x0 / a} = ${mid}$, $${mid} - ${mid / b} = ${L}$ ✓.`,
          ),
        ],
        [
          T(
            'Oxiridan boshlang: ikkinchi kundan oldin qancha suv bor edi?',
            'Начните с конца: сколько воды было перед вторым днём?',
            'Start from the end: how much water was there before day 2?',
          ),
          T(
            `Qolgan ${L} l — ikkinchi kun boshidagi suvning qanday qismi?`,
            `Какую часть воды на начало второго дня составляют оставшиеся ${L} л?`,
            `What fraction of the water at the start of day 2 are the ${L} l left?`,
          ),
          S(`$${L} : \\frac{${b - 1}}{${b}} : \\frac{${a - 1}}{${a}}$`),
        ],
        `solve(Eq(x*(1 - Rational(1, ${a}))*(1 - Rational(1, ${b})), ${L}), x)[0]`,
      );
    },
  },
};

/* =====================================================================
 * Guess – check – improve and systematic listing (grade 5)
 * ===================================================================== */
const guessCheck: SkillDef = {
  id: 'g5-guess-check',
  title: T(
    'Tanlash, tekshirish, tuzatish va tartibli sanab chiqish',
    'Подбор, проверка, уточнение и перебор',
    'Guess, check, improve and systematic listing',
  ),
  theory: T(
    `Ba'zi masalalarni javobni tanlab (taxmin qilib), tekshirib va taxminni to'g'ri tomonga tuzatib yechish mumkin. Taxminlarni jadvalga yozamiz: taxmin | tekshirish natijasi | ko'p yoki kam? — shunda har bir yangi taxmin oldingisidan aniqroq bo'ladi. Namunaviy masala: hovlida tovuqlar va quyonlar bor, ularning boshlari $10$ ta, oyoqlari $28$ ta. Nechta quyon bor? Taxmin: $5$ ta quyon, $5$ ta tovuq — oyoqlar $5\\cdot4+5\\cdot2=30$, ko'p. Quyonlarni kamaytiramiz: $4$ quyon, $6$ tovuq — $16+12=28$ ✓. Taxminni tizimli qilsak, «faraz usuli» hosil bo'ladi: hammasi tovuq bo'lsa, oyoqlar $10\\cdot2=20$, yetmaydigan $28-20=8$ oyoq; har bir tovuqni quyonga almashtirish $2$ oyoq qo'shadi, demak quyonlar $8:2=4$. Tartibli sanab chiqish (perebor) — hamma imkoniyatlarni biror tartibda yozib chiqish, shunda hech biri tushib qolmaydi va takrorlanmaydi. Masalan, $20$ so'mni $2$ va $5$ so'mlik tangalar bilan necha usulda to'lash mumkin? $5$ so'mliklar soni bo'yicha tartiblaymiz: $0$ ta — $10$ ta ikkilik ✓; $1$ ta — $15$ qoladi, juft emas ✗; $2$ ta — $5$ ta ikkilik ✓; $3$ ta — $5$, ✗; $4$ ta — $0$ ✓. Jami $3$ usul. Tartib bo'lmasa, ba'zi variantlar tushib qoladi. Tipik xatolar: taxminni tekshirmasdan javob deb yozish; tuzatishni noto'g'ri tomonga qilish; sanab chiqishda tartibsiz yozib, variantni tushirib qoldirish yoki ikki marta sanash; to'g'ri to'rtburchak tomonlari $3\\times5$ va $5\\times3$ ni ikki xil deb hisoblash.`,
    `Некоторые задачи решают подбором: делают предположение, проверяют и уточняют его в нужную сторону. Предположения удобно записывать в таблицу: предположение | результат проверки | больше или меньше? — тогда каждое новое предположение точнее прежнего. Образец: во дворе куры и кролики, у них $10$ голов и $28$ ног. Сколько кроликов? Пробуем: $5$ кроликов и $5$ кур — ног $5\\cdot4+5\\cdot2=30$, много. Уменьшаем число кроликов: $4$ кролика и $6$ кур — $16+12=28$ ✓. Если подбор сделать систематическим, получится «метод предположения»: если бы все были курами, ног было бы $10\\cdot2=20$, не хватает $28-20=8$ ног; замена курицы кроликом добавляет $2$ ноги, значит, кроликов $8:2=4$. Систематический перебор — выписывание всех вариантов в определённом порядке, чтобы ни один не пропустить и не повторить. Например, сколькими способами можно уплатить $20$ сумов монетами по $2$ и $5$ сумов? Упорядочим по числу пятёрок: $0$ — $10$ двушек ✓; $1$ — остаётся $15$, нечётно ✗; $2$ — $5$ двушек ✓; $3$ — $5$, ✗; $4$ — $0$ ✓. Всего $3$ способа. Без порядка варианты теряются. Типичные ошибки: записать предположение в ответ без проверки; уточнять в неверную сторону; перебирать беспорядочно, теряя или дважды считая варианты; считать прямоугольники $3\\times5$ и $5\\times3$ разными.`,
    `Some problems can be solved by guessing an answer, checking it and improving the guess in the right direction. Keep the guesses in a table: guess | result of the check | too many or too few? — then each new guess is better than the last. Model problem: a yard has chickens and rabbits with $10$ heads and $28$ legs. How many rabbits are there? Guess: $5$ rabbits and $5$ chickens — legs $5\\cdot4+5\\cdot2=30$, too many. Fewer rabbits: $4$ rabbits and $6$ chickens — $16+12=28$ ✓. Making the guessing systematic gives the "assumption method": if all were chickens there would be $10\\cdot2=20$ legs, $28-20=8$ legs short; turning a chicken into a rabbit adds $2$ legs, so there are $8:2=4$ rabbits. Systematic listing means writing all possibilities in a fixed order so that none is missed or repeated. For example, in how many ways can you pay $20$ sum with $2$- and $5$-sum coins? Order by the number of fives: $0$ — ten twos ✓; $1$ — $15$ remains, odd ✗; $2$ — five twos ✓; $3$ — $5$, ✗; $4$ — $0$ ✓. So $3$ ways. Without an order some options get lost. Typical mistakes: writing a guess as the answer without checking it; improving in the wrong direction; listing at random and missing or double-counting cases; counting the rectangles $3\\times5$ and $5\\times3$ as different.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.int(2, 12);
        let b = r.int(2, 12);
        if (b === a) b = a + 1;
        const big = Math.max(a, b);
        const small = Math.min(a, b);
        const s = a + b;
        const p = a * b;
        const g = Math.max(1, Math.min(s - 1, Math.round(s / 2)));
        return num(
          T(
            `Ikki natural sonning yig'indisi ${s} ga, ko'paytmasi ${p} ga teng. Kattaroq sonni tanlash va tekshirish usuli bilan toping.`,
            `Сумма двух натуральных чисел равна ${s}, а произведение — ${p}. Найдите большее число подбором с проверкой.`,
            `Two natural numbers have sum ${s} and product ${p}. Find the larger one by guessing and checking.`,
          ),
          big,
          [
            T(
              `Yig'indisi ${s} bo'lgan juftlarni tartib bilan tekshiramiz: $${g} + ${s - g}$ uchun $${g}\\cdot ${s - g} = ${g * (s - g)}$${g * (s - g) === p ? ' ✓' : g * (s - g) > p ? ' — katta, sonlarni bir-biridan uzoqlashtiramiz' : ' — kichik'}.`,
              `Перебираем по порядку пары с суммой ${s}: для $${g} + ${s - g}$ произведение $${g}\\cdot ${s - g} = ${g * (s - g)}$${g * (s - g) === p ? ' ✓' : g * (s - g) > p ? ' — велико, раздвигаем числа' : ' — мало'}.`,
              `Try pairs with sum ${s} in order: for $${g} + ${s - g}$ the product is $${g}\\cdot ${s - g} = ${g * (s - g)}$${g * (s - g) === p ? ' ✓' : g * (s - g) > p ? ' — too big, move the numbers apart' : ' — too small'}.`,
            ),
            T(
              `Sonlar bir-biridan qancha uzoq bo'lsa, ko'paytma shuncha kichik. $${small} + ${big} = ${s}$, $${small}\\cdot ${big} = ${p}$ ✓.`,
              `Чем дальше числа друг от друга, тем меньше произведение. $${small} + ${big} = ${s}$, $${small}\\cdot ${big} = ${p}$ ✓.`,
              `The further apart the numbers, the smaller the product. $${small} + ${big} = ${s}$, $${small}\\cdot ${big} = ${p}$ ✓.`,
            ),
          ],
          [
            T(
              "Yig'indisi berilgan son bo'lgan juftlarni sinab ko'ring.",
              'Пробуйте пары с данной суммой.',
              'Try pairs with the given sum.',
            ),
            T(
              "Ko'paytma katta chiqsa, sonlarni bir-biridan uzoqlashtiring.",
              'Если произведение велико, раздвиньте числа.',
              'If the product is too big, move the numbers apart.',
            ),
            T(
              `${p} ning bo'luvchilari juftlarini ko'rib chiqing.`,
              `Рассмотрите пары делителей числа ${p}.`,
              `Look at pairs of divisors of ${p}.`,
            ),
          ],
          `max(solve(x**2 - ${s}*x + ${p}, x))`,
        );
      }
      if (kind === 1) {
        const n = r.int(6, 25);
        const P = n * (n + 1);
        const g = Math.round(Math.sqrt(P)) - (r.int(0, 1) ? 2 : -2);
        return num(
          T(
            `Ikki ketma-ket natural sonning ko'paytmasi ${P} ga teng. Kichik sonni toping.`,
            `Произведение двух последовательных натуральных чисел равно ${P}. Найдите меньшее из них.`,
            `The product of two consecutive natural numbers is ${P}. Find the smaller one.`,
          ),
          n,
          [
            T(
              `Taxmin: $${g}\\cdot ${g + 1} = ${g * (g + 1)}$ — ${g * (g + 1) > P ? 'katta, kamaytiramiz' : 'kichik, oshiramiz'}.`,
              `Пробуем: $${g}\\cdot ${g + 1} = ${g * (g + 1)}$ — ${g * (g + 1) > P ? 'много, уменьшаем' : 'мало, увеличиваем'}.`,
              `Guess: $${g}\\cdot ${g + 1} = ${g * (g + 1)}$ — too ${g * (g + 1) > P ? 'big, go down' : 'small, go up'}.`,
            ),
            T(
              `Tuzatamiz: $${n}\\cdot ${n + 1} = ${P}$ ✓. Javob: $${n}$.`,
              `Уточняем: $${n}\\cdot ${n + 1} = ${P}$ ✓. Ответ: $${n}$.`,
              `Improve: $${n}\\cdot ${n + 1} = ${P}$ ✓. Answer: $${n}$.`,
            ),
          ],
          [
            T(
              "Sonlar bir-biriga yaqin, ularning har biri taxminan ko'paytmaning kvadrat ildiziga teng.",
              'Числа близки, каждое примерно равно квадратному корню из произведения.',
              'The numbers are close, each is about the square root of the product.',
            ),
            T(
              `Qaysi sonning kvadrati ${P} ga yaqin? Shundan boshlab sinang.`,
              `Квадрат какого числа близок к ${P}? Начните пробовать с него.`,
              `Which square is close to ${P}? Start guessing from it.`,
            ),
            T(
              `Oxirgi raqamga qarang: ${P} ning oxirgi raqami ${P % 10}.`,
              `Посмотрите на последнюю цифру: у ${P} она ${P % 10}.`,
              `Look at the last digit: ${P} ends in ${P % 10}.`,
            ),
          ],
          `max(solve(x*(x + 1) - ${P}, x))`,
        );
      }
      const n = r.int(5, 60);
      const S3 = 3 * n + 3;
      const g = n + (r.int(0, 1) ? 3 : -3);
      return num(
        T(
          `Uchta ketma-ket natural sonning yig'indisi ${S3} ga teng. Eng kichik sonni toping.`,
          `Сумма трёх последовательных натуральных чисел равна ${S3}. Найдите наименьшее из них.`,
          `The sum of three consecutive natural numbers is ${S3}. Find the smallest of them.`,
        ),
        n,
        [
          T(
            `Taxmin: $${g} + ${g + 1} + ${g + 2} = ${3 * g + 3}$ — ${g > n ? "ko'p" : 'kam'}; har bir sonni 1 ga o'zgartirish yig'indini 3 ga o'zgartiradi.`,
            `Пробуем: $${g} + ${g + 1} + ${g + 2} = ${3 * g + 3}$ — ${g > n ? 'много' : 'мало'}; сдвиг на 1 меняет сумму на 3.`,
            `Guess: $${g} + ${g + 1} + ${g + 2} = ${3 * g + 3}$ — too ${g > n ? 'many' : 'few'}; shifting by 1 changes the sum by 3.`,
          ),
          T(
            `Farq $${Math.abs(3 * g + 3 - S3)}$, demak, $${Math.abs(g - n)}$ ga siljitamiz: $${n} + ${n + 1} + ${n + 2} = ${S3}$ ✓.`,
            `Разница $${Math.abs(3 * g + 3 - S3)}$, значит, сдвигаем на $${Math.abs(g - n)}$: $${n} + ${n + 1} + ${n + 2} = ${S3}$ ✓.`,
            `The gap is $${Math.abs(3 * g + 3 - S3)}$, so shift by $${Math.abs(g - n)}$: $${n} + ${n + 1} + ${n + 2} = ${S3}$ ✓.`,
          ),
        ],
        [
          T(
            "O'rtadagi son yig'indining uchdan biriga yaqin.",
            'Среднее число близко к трети суммы.',
            'The middle number is close to a third of the sum.',
          ),
          T(
            "Har bir sonni 1 ga oshirsak, yig'indi 3 ga oshadi.",
            'Увеличив каждое число на 1, увеличим сумму на 3.',
            'Raising each number by 1 raises the sum by 3.',
          ),
          S(`$(${S3} - 3) : 3$`),
        ],
        `solve(Eq(x + (x + 1) + (x + 2), ${S3}), x)[0]`,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      const H = r.int(8, 30);
      const y = r.int(2, H - 2);
      if (kind === 0) {
        const legs = 2 * (H - y) + 4 * y;
        return num(
          T(
            `Hovlida tovuqlar va quyonlar bor. Ularning boshlari ${H} ta, oyoqlari ${legs} ta. Nechta quyon bor?`,
            `Во дворе куры и кролики. У них ${H} ${ruN(H, ['голова', 'головы', 'голов'])} и ${legs} ${ruN(legs, ['нога', 'ноги', 'ног'])}. Сколько кроликов?`,
            `A yard has chickens and rabbits with ${H} heads and ${legs} legs. How many rabbits are there?`,
          ),
          y,
          [
            T(
              `Faraz qilamiz: hammasi tovuq. Unda oyoqlar $${H}\\cdot 2 = ${2 * H}$, yetmaydi $${legs} - ${2 * H} = ${legs - 2 * H}$.`,
              `Предположим, что все — куры. Тогда ног $${H}\\cdot 2 = ${2 * H}$, не хватает $${legs} - ${2 * H} = ${legs - 2 * H}$.`,
              `Assume all are chickens. Then there are $${H}\\cdot 2 = ${2 * H}$ legs, $${legs} - ${2 * H} = ${legs - 2 * H}$ short.`,
            ),
            T(
              `Tovuqni quyonga almashtirish $4 - 2 = 2$ oyoq qo'shadi: quyonlar $${legs - 2 * H} : 2 = ${y}$.`,
              `Замена курицы кроликом добавляет $4 - 2 = 2$ ноги: кроликов $${legs - 2 * H} : 2 = ${y}$.`,
              `Swapping a chicken for a rabbit adds $4 - 2 = 2$ legs: rabbits $${legs - 2 * H} : 2 = ${y}$.`,
            ),
            T(
              `Tekshirish: $${y}\\cdot 4 + ${H - y}\\cdot 2 = ${legs}$ ✓.`,
              `Проверка: $${y}\\cdot 4 + ${H - y}\\cdot 2 = ${legs}$ ✓.`,
              `Check: $${y}\\cdot 4 + ${H - y}\\cdot 2 = ${legs}$ ✓.`,
            ),
          ],
          [
            T(
              "Bir taxminni sinab ko'ring va oyoqlar ko'pmi yoki kammi — qarang.",
              'Проверьте одно предположение: ног получилось больше или меньше?',
              'Try one guess: are there too many or too few legs?',
            ),
            T(
              'Hammasi tovuq deb faraz qiling: nechta oyoq yetmaydi?',
              'Предположите, что все — куры: скольких ног не хватает?',
              'Assume they are all chickens: how many legs are missing?',
            ),
            S(`$(${legs} - ${H}\\cdot 2) : 2$`),
          ],
          `solve(Eq(4*x + 2*(${H} - x), ${legs}), x)[0]`,
        );
      }
      if (kind === 1) {
        const w = 2 * (H - y) + 3 * y;
        return num(
          T(
            `Velosipedlar sayilgohida ikki g'ildirakli va uch g'ildirakli velosipedlar bor: jami ${H} ta velosiped, ularning g'ildiraklari ${w} ta. Nechta uch g'ildirakli velosiped bor?`,
            `В прокате двухколёсные и трёхколёсные велосипеды: всего ${H} ${ruN(H, ['велосипед', 'велосипеда', 'велосипедов'])}, у них ${w} ${ruN(w, ['колесо', 'колеса', 'колёс'])}. Сколько трёхколёсных велосипедов?`,
            `A bike rental has two-wheeled and three-wheeled bikes: ${H} bikes with ${w} wheels in total. How many three-wheelers are there?`,
          ),
          y,
          [
            T(
              `Hammasi ikki g'ildirakli bo'lsa: $${H}\\cdot 2 = ${2 * H}$ g'ildirak, yetmaydi $${w} - ${2 * H} = ${w - 2 * H}$.`,
              `Если бы все были двухколёсными: $${H}\\cdot 2 = ${2 * H}$ колёс, не хватает $${w} - ${2 * H} = ${w - 2 * H}$.`,
              `If all were two-wheelers: $${H}\\cdot 2 = ${2 * H}$ wheels, $${w} - ${2 * H} = ${w - 2 * H}$ short.`,
            ),
            T(
              `Har bir almashtirish 1 g'ildirak qo'shadi: uch g'ildiraklilar $${w - 2 * H}$ ta. Tekshirish: $${y}\\cdot 3 + ${H - y}\\cdot 2 = ${w}$ ✓.`,
              `Каждая замена добавляет 1 колесо: трёхколёсных $${w - 2 * H}$. Проверка: $${y}\\cdot 3 + ${H - y}\\cdot 2 = ${w}$ ✓.`,
              `Each swap adds 1 wheel: $${w - 2 * H}$ three-wheelers. Check: $${y}\\cdot 3 + ${H - y}\\cdot 2 = ${w}$ ✓.`,
            ),
          ],
          [
            T(
              "Taxmin qiling va g'ildiraklarni sanang: ko'pmi yoki kammi?",
              'Сделайте предположение и сосчитайте колёса: больше или меньше?',
              'Make a guess and count the wheels: too many or too few?',
            ),
            T(
              "Hammasi ikki g'ildirakli deb faraz qiling.",
              'Предположите, что все велосипеды двухколёсные.',
              'Assume all bikes are two-wheelers.',
            ),
            S(`$${w} - ${H}\\cdot 2$`),
          ],
          `solve(Eq(3*x + 2*(${H} - x), ${w}), x)[0]`,
        );
      }
      const [c1, c2] = r.pick([
        [200, 500],
        [100, 500],
        [200, 1000],
        [500, 1000],
      ] as [number, number][]);
      const tot = c1 * (H - y) + c2 * y;
      return num(
        T(
          `Hamyonda ${c1} so'mlik va ${c2} so'mlik tangalar bor: jami ${H} ta tanga, ${tot} so'm. ${c2} so'mlik tangalar nechta?`,
          `В кошельке монеты по ${c1} и по ${c2} сум: всего ${H} ${ruN(H, ['монета', 'монеты', 'монет'])} на ${tot} сум. Сколько монет по ${c2} сум?`,
          `A purse holds ${c1}-sum and ${c2}-sum coins: ${H} coins worth ${tot} sum in total. How many ${c2}-sum coins are there?`,
        ),
        y,
        [
          T(
            `Hammasi ${c1} so'mlik bo'lsa: $${H}\\cdot ${c1} = ${H * c1}$, yetmaydi $${tot} - ${H * c1} = ${tot - H * c1}$.`,
            `Если бы все были по ${c1}: $${H}\\cdot ${c1} = ${H * c1}$, не хватает $${tot} - ${H * c1} = ${tot - H * c1}$.`,
            `If all were ${c1}-sum coins: $${H}\\cdot ${c1} = ${H * c1}$, $${tot} - ${H * c1} = ${tot - H * c1}$ short.`,
          ),
          T(
            `Bitta almashtirish $${c2} - ${c1} = ${c2 - c1}$ so'm qo'shadi: $${tot - H * c1} : ${c2 - c1} = ${y}$.`,
            `Одна замена добавляет $${c2} - ${c1} = ${c2 - c1}$ сум: $${tot - H * c1} : ${c2 - c1} = ${y}$.`,
            `One swap adds $${c2} - ${c1} = ${c2 - c1}$ sum: $${tot - H * c1} : ${c2 - c1} = ${y}$.`,
          ),
          T(
            `Tekshirish: $${y}\\cdot ${c2} + ${H - y}\\cdot ${c1} = ${tot}$ ✓.`,
            `Проверка: $${y}\\cdot ${c2} + ${H - y}\\cdot ${c1} = ${tot}$ ✓.`,
            `Check: $${y}\\cdot ${c2} + ${H - y}\\cdot ${c1} = ${tot}$ ✓.`,
          ),
        ],
        [
          T(
            "Taxmin qilib tekshiring: pul ko'p chiqdimi yoki kam?",
            'Проверьте предположение: денег вышло больше или меньше?',
            'Check a guess: is the money too much or too little?',
          ),
          T(
            `Hamma tangalar ${c1} so'mlik deb faraz qiling.`,
            `Предположите, что все монеты по ${c1} сум.`,
            `Assume all coins are ${c1}-sum coins.`,
          ),
          S(`$(${tot} - ${H}\\cdot ${c1}) : (${c2} - ${c1})$`),
        ],
        `solve(Eq(${c2}*x + ${c1}*(${H} - x), ${tot}), x)[0]`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [a, b] = r.pick([
          [2, 5],
          [3, 5],
          [2, 7],
          [3, 7],
          [5, 3],
        ] as [number, number][]);
        const Sm = r.int(18, 45);
        const rows: string[] = [];
        let cnt = 0;
        for (let y = 0; y * b <= Sm; y++) {
          const rest = Sm - y * b;
          if (rest % a === 0) {
            cnt++;
            rows.push(`${y}\\cdot ${b} + ${rest / a}\\cdot ${a}`);
          }
        }
        if (cnt < 2) return guessCheck.templates.hard(r, 'hard');
        const list = Array.from({ length: Math.floor(Sm / b) + 1 }, (_, i) => i).join(',');
        return num(
          T(
            `${Sm} so'mni faqat ${a} so'mlik va ${b} so'mlik tangalar bilan necha xil usulda to'lash mumkin? (Tangalar tartibi ahamiyatsiz, biror turdagi tanga ishlatilmasligi ham mumkin.)`,
            `Сколькими способами можно уплатить ${Sm} сум только монетами по ${a} и ${b} сум? (Порядок монет не важен, монеты одного вида можно не использовать.)`,
            `In how many ways can you pay ${Sm} sum using only ${a}-sum and ${b}-sum coins? (Order does not matter; a coin type may be unused.)`,
          ),
          cnt,
          [
            T(
              `${b} so'mliklar soni bo'yicha tartib bilan sanab chiqamiz: $0, 1, 2, \\dots, ${Math.floor(Sm / b)}$ ta; qolgan summa ${a} ga bo'linishi kerak.`,
              `Перебираем по порядку число монет по ${b}: $0, 1, 2, \\dots, ${Math.floor(Sm / b)}$; остаток должен делиться на ${a}.`,
              `List systematically by the number of ${b}-sum coins: $0, 1, 2, \\dots, ${Math.floor(Sm / b)}$; the rest must be divisible by ${a}.`,
            ),
            T(
              `Mos keladiganlar: $${rows.join('$; $')}$.`,
              `Подходят: $${rows.join('$; $')}$.`,
              `The ones that work: $${rows.join('$; $')}$.`,
            ),
            T(`Jami: ${cnt} usul.`, `Всего: ${cnt}.`, `In all: ${cnt} ways.`),
          ],
          [
            T(
              `Katta tangalar soni bo'yicha tartiblang: 0 ta, 1 ta, 2 ta, …`,
              'Упорядочите по числу крупных монет: 0, 1, 2, …',
              'Order by the number of larger coins: 0, 1, 2, …',
            ),
            T(
              `Har bir holda qolgan summa ${a} ga bo'linadimi — tekshiring.`,
              `В каждом случае проверьте, делится ли остаток на ${a}.`,
              `In each case check whether the rest is divisible by ${a}.`,
            ),
            S(`$${Sm} - ${b}y$`),
          ],
          `[${a}*floor(Rational(${Sm} - ${b}*y, ${a})) == ${Sm} - ${b}*y for y in [${list}]].count(True)`,
        );
      }
      if (kind === 1) {
        const P = 2 * r.int(6, 30);
        const half = P / 2;
        const cnt = Math.floor(half / 2);
        const list = Array.from({ length: half - 1 }, (_, i) => i + 1).join(',');
        return num(
          T(
            `Tomonlari natural sonlar (sm) bo'lgan va perimetri ${P} sm bo'lgan nechta turli to'g'ri to'rtburchak bor? ($a\\times b$ va $b\\times a$ bitta to'rtburchak hisoblanadi.)`,
            `Сколько существует различных прямоугольников с натуральными сторонами (в см) и периметром ${P} см? ($a\\times b$ и $b\\times a$ считаются одним прямоугольником.)`,
            `How many different rectangles with whole-number sides (in cm) have perimeter ${P} cm? ($a\\times b$ and $b\\times a$ count as one rectangle.)`,
          ),
          cnt,
          [
            T(
              `Yarim perimetr: $a + b = ${P} : 2 = ${half}$. Kichik tomon $a \\le b$ bo'yicha tartiblaymiz.`,
              `Полупериметр: $a + b = ${P} : 2 = ${half}$. Перебираем по меньшей стороне $a \\le b$.`,
              `Half the perimeter: $a + b = ${P} : 2 = ${half}$. List by the shorter side $a \\le b$.`,
            ),
            T(
              `$a = 1, 2, \\dots$ va $a \\le ${half} - a$, ya'ni $a \\le ${half / 2}$: $1\\times ${half - 1}$, $2\\times ${half - 2}$, …, $${cnt}\\times ${half - cnt}$.`,
              `$a = 1, 2, \\dots$ и $a \\le ${half} - a$, т.е. $a \\le ${half / 2}$: $1\\times ${half - 1}$, $2\\times ${half - 2}$, …, $${cnt}\\times ${half - cnt}$.`,
              `$a = 1, 2, \\dots$ with $a \\le ${half} - a$, i.e. $a \\le ${half / 2}$: $1\\times ${half - 1}$, $2\\times ${half - 2}$, …, $${cnt}\\times ${half - cnt}$.`,
            ),
            T(`Jami: ${cnt} ta.`, `Всего: ${cnt}.`, `In all: ${cnt}.`),
          ],
          [
            T(
              "Ikki tomonning yig'indisi nechaga teng?",
              'Чему равна сумма двух соседних сторон?',
              'What is the sum of two adjacent sides?',
            ),
            T(
              "Kichik tomonni 1 dan boshlab tartib bilan oshiring va takrorlanishga yo'l qo'ymang.",
              'Перебирайте меньшую сторону от 1 по порядку и не допускайте повторов.',
              'Increase the shorter side from 1 in order and avoid repeats.',
            ),
            S(`$a \\le ${half} - a$`),
          ],
          `[2*a <= ${half} for a in [${list}]].count(True)`,
        );
      }
      const A = r.pick([
        12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 60, 63, 64, 72, 80, 84, 90, 96,
        100,
      ]);
      const pairs: string[] = [];
      for (let a = 1; a * a <= A; a++) if (A % a === 0) pairs.push(`${a}\\times ${A / a}`);
      const lim = Math.floor(Math.sqrt(A));
      const list = Array.from({ length: lim }, (_, i) => i + 1).join(',');
      return num(
        T(
          `Yuzi ${A} sm² bo'lgan, tomonlari natural sonlar (sm) bo'lgan nechta turli to'g'ri to'rtburchak bor? ($a\\times b$ va $b\\times a$ bitta hisoblanadi.)`,
          `Сколько существует различных прямоугольников площадью ${A} см² с натуральными сторонами (в см)? ($a\\times b$ и $b\\times a$ — один прямоугольник.)`,
          `How many different rectangles of area ${A} cm² have whole-number sides (in cm)? ($a\\times b$ and $b\\times a$ count as one.)`,
        ),
        pairs.length,
        [
          T(
            `Kichik tomon $a$ ni $1$ dan $a\\cdot a \\le ${A}$ gacha tartib bilan sinaymiz; $a$ son ${A} ning bo'luvchisi bo'lishi kerak.`,
            `Перебираем меньшую сторону $a$ от $1$, пока $a\\cdot a \\le ${A}$; $a$ должно быть делителем ${A}.`,
            `Try the shorter side $a$ from $1$ while $a\\cdot a \\le ${A}$; $a$ must divide ${A}.`,
          ),
          S(`$${pairs.join('$, $')}$`),
          T(`Jami: ${pairs.length} ta.`, `Всего: ${pairs.length}.`, `In all: ${pairs.length}.`),
        ],
        [
          T(
            "Tomonlar ko'paytmasi yuzga teng. Kichik tomonni tartib bilan sinang.",
            'Произведение сторон равно площади. Перебирайте меньшую сторону по порядку.',
            'The product of the sides is the area. Try the shorter side in order.',
          ),
          T(
            `Kichik tomon ${lim} dan katta bo'la olmaydi — nega?`,
            `Меньшая сторона не больше ${lim} — почему?`,
            `The shorter side cannot exceed ${lim} — why?`,
          ),
          T(
            `${A} ning bo'luvchilarini yozing.`,
            `Выпишите делители числа ${A}.`,
            `List the divisors of ${A}.`,
          ),
        ],
        `[a*floor(Rational(${A}, a)) == ${A} for a in [${list}]].count(True)`,
      );
    },
  },
};

export const ps4_5Skills: SkillDef[] = [
  segmentModels,
  polya,
  tableMethod,
  workingBackwards,
  guessCheck,
];
