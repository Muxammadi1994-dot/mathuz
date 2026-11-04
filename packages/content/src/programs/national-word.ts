/**
 * Milliy sertifikat practice bank: word problems (motion, work, percent, mixtures) and progressions.
 * Original exam-style generators; every answer is re-computed by SymPy (`verify`).
 */
import type { Draft, SkillDef } from '../gen/types';
import type { Rng } from '../gen/rng';
import { BANK, H, S, T, kinds, lcm, mcn, par } from './bank-kit';
import { pN, sN, cv } from '../gen/text';

// ───────────────────────────── 1. Word problems ─────────────────────────────

/** Motion towards each other. */
function meet(r: Rng): Draft {
  const v1 = 5 * r.int(8, 16);
  let v2 = 5 * r.int(8, 18);
  while (v2 === v1) v2 = 5 * r.int(8, 18);
  const t = r.int(2, 5);
  const D = (v1 + v2) * t;
  return mcn(
    T(
      `Ikki shahar orasidagi masofa $${D}$ km. Ulardan bir vaqtda bir-biriga qarab ikki avtomobil yo'lga chiqdi: birinchisining tezligi $${v1}$ km/soat, ikkinchisiniki $${v2}$ km/soat. Necha soatdan keyin ular uchrashadi?`,
      `Расстояние между двумя городами $${D}$ км. Из них одновременно навстречу друг другу выехали два автомобиля: скорость первого $${v1}$ км/ч, второго — $${v2}$ км/ч. Через сколько часов они встретятся?`,
      `Two cities are $${D}$ km apart. Two cars leave them at the same time towards each other: the first at $${v1}$ km/h, the second at $${v2}$ km/h. After how many hours do they meet?`,
    ),
    t,
    [D / Math.abs(v2 - v1), 2 * t, D / v1, D / v2, t + 1],
    [
      T(
        `Bir-biriga qarab harakatda yaqinlashish tezligi tezliklar yig'indisiga teng: $${v1} + ${v2} = ${v1 + v2}$ km/soat.`,
        `При движении навстречу скорость сближения равна сумме скоростей: $${v1} + ${v2} = ${v1 + v2}$ км/ч.`,
        `Moving towards each other, the closing speed is the sum of the speeds: $${v1} + ${v2} = ${v1 + v2}$ km/h.`,
      ),
      T(
        `Uchrashish vaqti: $t = \\frac{${D}}{${v1 + v2}} = ${t}$ soat.`,
        `Время до встречи: $t = \\frac{${D}}{${v1 + v2}} = ${t}$ ч.`,
        `Time until they meet: $t = \\frac{${D}}{${v1 + v2}} = ${t}$ h.`,
      ),
    ],
    H(
      T(
        'Masofa qanday tezlikda qisqaradi?',
        'С какой скоростью сокращается расстояние?',
        'How fast does the distance shrink?',
      ),
      T(
        "Qarama-qarshi harakatda tezliklar qo'shiladi.",
        'При движении навстречу скорости складываются.',
        'Towards each other, the speeds add up.',
      ),
      S(`$t = \\frac{${D}}{${v1} + ${v2}}$`),
    ),
    `solve(Eq((${v1} + ${v2})*t, ${D}), t)[0]`,
    { pos: true },
  );
}

/** Two workers together (or a pipe pair). */
const WORK_PAIRS: [number, number][] = [
  [3, 6],
  [4, 12],
  [6, 12],
  [10, 15],
  [12, 24],
  [20, 30],
  [5, 20],
  [10, 40],
  [9, 18],
  [8, 24],
  [21, 28],
  [14, 35],
  [15, 30],
  [6, 30],
];
function workTogether(r: Rng): Draft {
  const [a, b] = r.pick(WORK_PAIRS);
  const t = (a * b) / (a + b);
  const day = r.int(0, 1) === 0;
  const u = day ? T('kunda', 'дней', 'days') : T('soatda', 'часов', 'hours');
  const u2 = day ? T('kun', 'дн.', 'days') : T('soat', 'ч', 'h');
  return mcn(
    T(
      `Birinchi usta ishni $${a}$ ${u.uz}, ikkinchisi $${b}$ ${u.uz} bajaradi. Birgalikda ishlab, ular bu ishni necha ${u.uz} bajaradi?`,
      `Первый мастер выполняет работу за $${a}$ ${u.ru}, второй — за $${b}$ ${u.ru}. За сколько ${u.ru} они выполнят её, работая вместе?`,
      `The first craftsman does a job in $${a}$ ${u.en}, the second in $${b}$ ${u.en}. Working together, how many ${u.en} will the job take?`,
    ),
    t,
    [(a + b) / 2, b - a, a + b, t + 1, t - 1],
    [
      T(
        `Butun ishni $1$ deb olamiz. Unumdorliklar: $\\frac{1}{${a}}$ va $\\frac{1}{${b}}$ (bir ${u2.uz}da).`,
        `Всю работу примем за $1$. Производительности: $\\frac{1}{${a}}$ и $\\frac{1}{${b}}$ (за 1 ${u2.ru}).`,
        `Take the whole job as $1$. Rates: $\\frac{1}{${a}}$ and $\\frac{1}{${b}}$ per unit of time.`,
      ),
      S(
        `$\\frac{1}{${a}} + \\frac{1}{${b}} = \\frac{${a + b}}{${a * b}} = \\frac{1}{${t}} \\Rightarrow t = ${t}$`,
      ),
      T(
        `Tekshiruv: javob har bir ustaning alohida vaqtidan ($${a}$) kichik bo'lishi kerak — $${(a + b) / 2}$ (o'rta qiymat) tuzoq.`,
        `Проверка: ответ меньше времени более быстрого мастера ($${a}$) — $${(a + b) / 2}$ (среднее) — ловушка.`,
        `Check: the answer must be less than the faster worker's time ($${a}$) — $${(a + b) / 2}$ (the average) is a trap.`,
      ),
    ],
    H(
      T(
        "Vaqtlarni emas, unumdorliklarni qo'shing.",
        'Складывайте не время, а производительности.',
        'Add the rates, not the times.',
      ),
      S(`$\\frac{1}{${a}} + \\frac{1}{${b}}$`),
      T(
        'Natijaning teskarisi — birgalikdagi vaqt.',
        'Обратная величина — совместное время.',
        'Its reciprocal is the joint time.',
      ),
    ),
    `1/(S(1)/${a} + S(1)/${b})`,
    { pos: true },
  );
}

/** Find the number from its percent. */
function percentOf(r: Rng): Draft {
  const p = r.pick([4, 5, 8, 12, 15, 20, 25, 30, 35, 40, 45, 60, 75]);
  const N = r.pick([20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 240, 300, 360, 400]);
  const A = (N * p) / 100;
  if (!Number.isInteger(A)) return percentOf(r);
  return mcn(
    T(
      `Sonning ${p}% i $${A}$ ga teng. Shu sonni toping.`,
      `${p}% числа равны $${A}$. Найдите это число.`,
      `${p}% of a number equals $${A}$. Find the number.`,
    ),
    N,
    [(A * p) / 100, A + p, N / 2, N * 2, A * p],
    [
      T(
        `Noma'lum sonni $x$ deb olamiz: $\\frac{${p}}{100}x = ${A}$.`,
        `Пусть число равно $x$: $\\frac{${p}}{100}x = ${A}$.`,
        `Let the number be $x$: $\\frac{${p}}{100}x = ${A}$.`,
      ),
      S(`$x = \\frac{${A}\\cdot 100}{${p}} = ${N}$`),
      T(
        `$${(A * p) / 100}$ — bu $${A}$ ning ${p}% i, savolga javob emas.`,
        `$${(A * p) / 100}$ — это ${p}% от $${A}$, а не ответ на вопрос.`,
        `$${(A * p) / 100}$ is ${p}% of $${A}$, not the answer to the question.`,
      ),
    ],
    H(
      T(
        'Sonning qismi berilgan — butunini topish kerak.',
        'Дана часть числа — нужно найти целое.',
        'A part is given — find the whole.',
      ),
      S(`$\\frac{${p}}{100}x = ${A}$`),
      S(`$x = \\frac{${A}\\cdot 100}{${p}}$`),
    ),
    `solve(Eq(S(${p})/100*x, ${A}), x)[0]`,
    { pos: true },
  );
}

/** Original price before a percent increase. */
function priceBefore(r: Rng): Draft {
  const p = r.pick([10, 20, 25, 50]);
  const orig = 1000 * r.int(2, 30) * (p === 25 ? 4 : 1);
  const P = (orig * (100 + p)) / 100;
  return mcn(
    T(
      `Tovar narxi ${p}% ga oshirilgach, $${P}$ so'm bo'ldi. Oshirilishdan oldin narx qancha edi?`,
      `После повышения на ${p}% товар стал стоить $${P}$ сум. Сколько он стоил до повышения?`,
      `After a ${p}% increase an item costs $${P}$ soums. What was the price before the increase?`,
    ),
    orig,
    [(P * (100 - p)) / 100, P - p, P - (orig * p) / 200, orig + 1000],
    [
      T(
        `Oldingi narxni $x$ deb olamiz. Oshirilgandan keyin u $x$ ning $${100 + p}\\%$ i: $${cv((100 + p) / 100, 'x')} = ${P}$.`,
        `Пусть прежняя цена $x$. После повышения это $${100 + p}\\%$ от $x$: $${cv((100 + p) / 100, 'x')} = ${P}$.`,
        `Let the old price be $x$. After the increase it is $${100 + p}\\%$ of $x$: $${cv((100 + p) / 100, 'x')} = ${P}$.`,
      ),
      S(`$x = \\frac{${P}}{${(100 + p) / 100}} = ${orig}$`),
      T(
        `Tipik xato: yangi narxdan ${p}% ni ayirish ($${(P * (100 - p)) / 100}$). Foiz eski narxdan olinadi!`,
        `Типичная ошибка: вычесть ${p}% из новой цены ($${(P * (100 - p)) / 100}$). Процент берётся от старой цены!`,
        `Typical mistake: subtracting ${p}% from the new price ($${(P * (100 - p)) / 100}$). The percent is of the old price!`,
      ),
    ],
    H(
      T(
        'Foiz qaysi narxdan olingan?',
        'От какой цены взят процент?',
        'Of which price is the percent?',
      ),
      S(`$x\\cdot\\frac{${100 + p}}{100} = ${P}$`),
      S(`$x = ${P} : ${(100 + p) / 100}$`),
    ),
    `solve(Eq(x*(100 + ${p})/S(100), ${P}), x)[0]`,
    { pos: true },
  );
}

/** Boat on a river: downstream / upstream distance. */
function riverEasy(r: Rng): Draft {
  const v = r.int(10, 25);
  const c = r.int(1, 4);
  const t = r.int(2, 6);
  const down = r.int(0, 1) === 0;
  const sp = down ? v + c : v - c;
  const w = down
    ? T("oqim bo'yicha", 'по течению', 'downstream')
    : T('oqimga qarshi', 'против течения', 'upstream');
  return mcn(
    T(
      `Motorli qayiqning turg'un suvdagi tezligi $${v}$ km/soat, daryo oqimining tezligi $${c}$ km/soat. Qayiq ${w.uz} $${t}$ soatda qancha masofani bosib o'tadi (km)?`,
      `Собственная скорость моторной лодки $${v}$ км/ч, скорость течения реки $${c}$ км/ч. Какое расстояние (км) пройдёт лодка ${w.ru} за $${t}$ ч?`,
      `A motorboat's speed in still water is $${v}$ km/h and the river current is $${c}$ km/h. How far (km) does the boat go ${w.en} in $${t}$ hours?`,
    ),
    sp * t,
    [(down ? v - c : v + c) * t, v * t, sp + t, c * t],
    [
      T(
        down
          ? `Oqim bo'yicha tezlik: $${v} + ${c} = ${sp}$ km/soat.`
          : `Oqimga qarshi tezlik: $${v} - ${c} = ${sp}$ km/soat.`,
        down
          ? `Скорость по течению: $${v} + ${c} = ${sp}$ км/ч.`
          : `Скорость против течения: $${v} - ${c} = ${sp}$ км/ч.`,
        down
          ? `Downstream speed: $${v} + ${c} = ${sp}$ km/h.`
          : `Upstream speed: $${v} - ${c} = ${sp}$ km/h.`,
      ),
      S(`$s = ${sp}\\cdot ${t} = ${sp * t}$`),
    ],
    H(
      T(
        'Oqim qayiqqa yordam beradimi yoki xalaqit beradimi?',
        'Течение помогает лодке или мешает?',
        'Does the current help or hinder the boat?',
      ),
      T(
        down ? "Tezliklar qo'shiladi." : 'Oqim tezligi ayriladi.',
        down ? 'Скорости складываются.' : 'Скорость течения вычитается.',
        down ? 'The speeds add.' : 'The current is subtracted.',
      ),
      S(`$s = v\\cdot t$`),
    ),
    `(${v} ${down ? '+' : '-'} ${c})*${t}`,
    { pos: true },
  );
}

/** Successive percent changes: final price as % of the initial one. */
function successive(r: Rng): Draft {
  let p = 0;
  let q = 0;
  for (;;) {
    p = r.pick([10, 20, 25, 30, 40, 50]);
    q = r.pick([10, 20, 25, 30, 40, 50]);
    if (((100 + p) * (100 - q)) % 100 === 0 && p !== q) break;
  }
  const res = ((100 + p) * (100 - q)) / 100;
  return mcn(
    T(
      `Mahsulot narxi avval ${p}% ga oshirildi, so'ngra yangi narx ${q}% ga kamaytirildi. Oxirgi narx dastlabki narxning necha foizini tashkil etadi?`,
      `Цену товара сначала повысили на ${p}%, затем новую цену снизили на ${q}%. Сколько процентов от первоначальной цены составляет итоговая?`,
      `A price was first raised by ${p}%, then the new price was cut by ${q}%. What percent of the original price is the final price?`,
    ),
    res,
    [100 + p - q, ((100 - p) * (100 + q)) / 100, 100 - q, 100 + p, res + 5],
    [
      T(
        `Dastlabki narxni $100\\%$ deb olamiz. ${p}% oshirish — $${(100 + p) / 100}$ ga, ${q}% kamaytirish — $${(100 - q) / 100}$ ga ko'paytirish.`,
        `Примем начальную цену за $100\\%$. Повышение на ${p}% — умножение на $${(100 + p) / 100}$, снижение на ${q}% — на $${(100 - q) / 100}$.`,
        `Take the original price as $100\\%$. A ${p}% rise multiplies by $${(100 + p) / 100}$, a ${q}% cut by $${(100 - q) / 100}$.`,
      ),
      S(`$100\\cdot ${(100 + p) / 100}\\cdot ${(100 - q) / 100} = ${res}\\%$`),
      T(
        `Foizlarni oddiy qo'shib-ayirish ($100 + ${p} - ${q} = ${100 + p - q}$) xato: ikkinchi o'zgarish yangi narxdan olinadi.`,
        `Просто сложить-вычесть проценты ($100 + ${p} - ${q} = ${100 + p - q}$) неверно: второе изменение берётся от новой цены.`,
        `Simply adding and subtracting ($100 + ${p} - ${q} = ${100 + p - q}$) is wrong: the second change applies to the new price.`,
      ),
    ],
    H(
      T(
        "Har bir o'zgarish — koeffitsiyentga ko'paytirish.",
        'Каждое изменение — умножение на коэффициент.',
        'Each change is a multiplication by a factor.',
      ),
      S(`$(1 + ${p / 100})(1 - ${q / 100})$`),
      S(`$100\\cdot ${(100 + p) / 100}\\cdot ${(100 - q) / 100}$`),
    ),
    `100*(1 + S(${p})/100)*(1 - S(${q})/100)`,
    { pos: true },
  );
}

/** Mixing two solutions. */
function mixture(r: Rng): Draft {
  for (;;) {
    const m1 = r.int(1, 8);
    const m2 = r.int(1, 8);
    const a = 5 * r.int(1, 10);
    const b = 5 * r.int(6, 18);
    if (m1 === m2 || a === b) continue;
    const tot = m1 * a + m2 * b;
    if (tot % (m1 + m2)) continue;
    const c = tot / (m1 + m2);
    return mcn(
      T(
        `${a}% li tuz eritmasidan $${m1}$ kg va ${b}% li tuz eritmasidan $${m2}$ kg aralashtirildi. Hosil bo'lgan eritmaning konsentratsiyasi necha foiz?`,
        `Смешали $${m1}$ кг ${a}%-го раствора соли и $${m2}$ кг ${b}%-го раствора. Какова концентрация (в %) полученного раствора?`,
        `$${m1}$ kg of a ${a}% salt solution is mixed with $${m2}$ kg of a ${b}% solution. What is the concentration (%) of the mixture?`,
      ),
      c,
      [(a + b) / 2, (m1 * b + m2 * a) / (m1 + m2), a + b, c + 5],
      [
        T(
          `Toza tuz massasi: $${m1}\\cdot ${a / 100} + ${m2}\\cdot ${b / 100} = ${tot / 100}$ kg.`,
          `Масса чистой соли: $${m1}\\cdot ${a / 100} + ${m2}\\cdot ${b / 100} = ${tot / 100}$ кг.`,
          `Mass of pure salt: $${m1}\\cdot ${a / 100} + ${m2}\\cdot ${b / 100} = ${tot / 100}$ kg.`,
        ),
        T(
          `Aralashma massasi $${m1 + m2}$ kg, konsentratsiya $\\frac{${tot / 100}}{${m1 + m2}}\\cdot 100\\% = ${c}\\%$.`,
          `Масса смеси $${m1 + m2}$ кг, концентрация $\\frac{${tot / 100}}{${m1 + m2}}\\cdot 100\\% = ${c}\\%$.`,
          `The mixture weighs $${m1 + m2}$ kg, concentration $\\frac{${tot / 100}}{${m1 + m2}}\\cdot 100\\% = ${c}\\%$.`,
        ),
        T(
          `Javob ${a}% va ${b}% orasida va ko'proq eritma tomonga yaqin bo'ladi; oddiy o'rta qiymat ${(a + b) / 2}% faqat massalar teng bo'lganda to'g'ri.`,
          `Ответ лежит между ${a}% и ${b}% ближе к раствору, которого больше; простое среднее ${(a + b) / 2}% верно лишь при равных массах.`,
          `The answer lies between ${a}% and ${b}%, closer to the larger portion; the plain average ${(a + b) / 2}% is right only for equal masses.`,
        ),
      ],
      H(
        T(
          "Foizlarni emas, toza modda massalarini qo'shing.",
          'Складывайте не проценты, а массы чистого вещества.',
          'Add the masses of pure substance, not the percents.',
        ),
        S(`$${m1}\\cdot ${a}\\% + ${m2}\\cdot ${b}\\%$`),
        T("Umumiy massaga bo'ling.", 'Разделите на общую массу.', 'Divide by the total mass.'),
      ),
      `(${m1}*${a} + ${m2}*${b})/S(${m1} + ${m2})`,
      { pos: true },
    );
  }
}

/** Catch-up motion. */
function catchUp(r: Rng): Draft {
  for (;;) {
    const v1 = r.int(4, 15) * 5;
    const dv = r.int(1, 6) * 5;
    const v2 = v1 + dv;
    const t0 = r.int(1, 4);
    if ((v1 * t0) % dv) continue;
    const t = (v1 * t0) / dv;
    if (t > 12) continue;
    return mcn(
      T(
        `A punktdan $${v1}$ km/soat tezlik bilan avtobus jo'nadi. $${t0}$ soatdan keyin shu punktdan xuddi shu yo'nalishda $${v2}$ km/soat tezlik bilan avtomobil jo'nadi. Avtomobil jo'naganidan necha soat o'tgach avtobusga yetib oladi?`,
        `Из пункта A выехал автобус со скоростью $${v1}$ км/ч. Через $${t0}$ ч из того же пункта в том же направлении выехал автомобиль со скоростью $${v2}$ км/ч. Через сколько часов после своего выезда автомобиль догонит автобус?`,
        `A bus leaves point A at $${v1}$ km/h. $${t0}$ hours later a car leaves A in the same direction at $${v2}$ km/h. How many hours after it starts does the car catch the bus?`,
      ),
      t,
      [t + t0, (v1 * t0) / (v1 + v2), (v2 * t0) / dv, t - t0],
      [
        T(
          `Avtomobil jo'naganda avtobus $${v1}\\cdot ${t0} = ${v1 * t0}$ km oldinda.`,
          `К моменту выезда автомобиля автобус впереди на $${v1}\\cdot ${t0} = ${v1 * t0}$ км.`,
          `When the car starts, the bus is $${v1}\\cdot ${t0} = ${v1 * t0}$ km ahead.`,
        ),
        T(
          `Bir yo'nalishda yaqinlashish tezligi — tezliklar ayirmasi: $${v2} - ${v1} = ${dv}$ km/soat. $t = \\frac{${v1 * t0}}{${dv}} = ${t}$ soat.`,
          `В одном направлении скорость сближения — разность скоростей: $${v2} - ${v1} = ${dv}$ км/ч. $t = \\frac{${v1 * t0}}{${dv}} = ${t}$ ч.`,
          `In the same direction the closing speed is the difference: $${v2} - ${v1} = ${dv}$ km/h. $t = \\frac{${v1 * t0}}{${dv}} = ${t}$ h.`,
        ),
        T(
          `Diqqat: savol avtomobil jo'naganidan keyingi vaqtni so'rayapti; $${t + t0}$ — avtobus jo'naganidan beri o'tgan vaqt.`,
          `Внимание: спрашивают время после выезда автомобиля; $${t + t0}$ — время с момента выезда автобуса.`,
          `Careful: the question asks for the time after the car starts; $${t + t0}$ is the time since the bus left.`,
        ),
      ],
      H(
        T(
          "Avtomobil jo'naganda ular orasidagi masofa qancha?",
          'Какое расстояние между ними в момент выезда автомобиля?',
          'How far apart are they when the car starts?',
        ),
        T(
          'Quvib yetishda tezliklar ayriladi.',
          'При догонянии скорости вычитаются.',
          'When catching up, subtract the speeds.',
        ),
        S(`$t = \\frac{${v1 * t0}}{${v2} - ${v1}}$`),
      ),
      `solve(Eq(${v2}*t, ${v1}*(t + ${t0})), t)[0]`,
      { pos: true },
    );
  }
}

/** River: downstream & upstream speeds → current / own speed. */
function riverSpeeds(r: Rng): Draft {
  const v = r.int(8, 30);
  const c = r.int(1, 5);
  const a = v + c;
  const b = v - c;
  const askC = r.int(0, 1) === 0;
  return mcn(
    T(
      `Kater oqim bo'yicha $${a}$ km/soat, oqimga qarshi $${b}$ km/soat tezlik bilan harakatlanadi. ${askC ? 'Daryo oqimining tezligini' : "Katerning turg'un suvdagi tezligini"} toping (km/soat).`,
      `Катер идёт по течению со скоростью $${a}$ км/ч, против течения — $${b}$ км/ч. Найдите ${askC ? 'скорость течения реки' : 'собственную скорость катера'} (км/ч).`,
      `A launch moves at $${a}$ km/h downstream and $${b}$ km/h upstream. Find ${askC ? 'the speed of the current' : "the launch's speed in still water"} (km/h).`,
    ),
    askC ? c : v,
    askC ? [a - b, v, (a + b) / 2 + c, c + 1] : [c, a - b, a + b, v + 1],
    [
      S(`$v + c = ${a},\\quad v - c = ${b}$`),
      askC
        ? T(
            `Ayiramiz: $2c = ${a} - ${b} = ${a - b}$, $c = ${c}$. $${a - b}$ — ikkiga bo'lish unutilgan.`,
            `Вычитаем: $2c = ${a} - ${b} = ${a - b}$, $c = ${c}$. $${a - b}$ — забыли разделить на 2.`,
            `Subtract: $2c = ${a} - ${b} = ${a - b}$, $c = ${c}$. $${a - b}$ forgets the division by 2.`,
          )
        : T(
            `Qo'shamiz: $2v = ${a} + ${b} = ${a + b}$, $v = ${v}$.`,
            `Складываем: $2v = ${a} + ${b} = ${a + b}$, $v = ${v}$.`,
            `Add: $2v = ${a} + ${b} = ${a + b}$, $v = ${v}$.`,
          ),
    ],
    H(
      T(
        'Ikki tezlikni $v$ va $c$ orqali yozing.',
        'Запишите обе скорости через $v$ и $c$.',
        'Write both speeds in terms of $v$ and $c$.',
      ),
      S('$v + c$, $v - c$'),
      askC ? S(`$c = \\frac{${a} - ${b}}{2}$`) : S(`$v = \\frac{${a} + ${b}}{2}$`),
    ),
    askC ? `S(${a} - ${b})/2` : `S(${a} + ${b})/2`,
    { pos: true },
  );
}

/** Filling and draining pipes. */
const PIPES: [number, number][] = [
  [3, 6],
  [4, 12],
  [6, 12],
  [2, 3],
  [3, 4],
  [4, 6],
  [6, 10],
  [10, 15],
  [4, 5],
  [5, 6],
  [6, 9],
  [8, 12],
  [12, 20],
  [3, 12],
  [6, 15],
  [2, 6],
];
function pipes(r: Rng): Draft {
  const [a, b] = r.pick(PIPES);
  const t = (a * b) / (b - a);
  return mcn(
    T(
      `Birinchi quvur hovuzni $${a}$ soatda to'ldiradi, ikkinchi quvur to'la hovuzni $${b}$ soatda bo'shatadi. Ikkala quvur birdaniga ochilsa, bo'sh hovuz necha soatda to'ladi?`,
      `Первая труба наполняет бассейн за $${a}$ ч, вторая опорожняет полный бассейн за $${b}$ ч. За сколько часов наполнится пустой бассейн, если открыть обе трубы?`,
      `One pipe fills a pool in $${a}$ hours; another empties the full pool in $${b}$ hours. With both open, how many hours does it take to fill the empty pool?`,
    ),
    t,
    [(a * b) / (a + b), b - a, a + b, t + 1],
    [
      S(`$\\frac{1}{${a}} - \\frac{1}{${b}} = \\frac{${b - a}}{${a * b}} = \\frac{1}{${t}}$`),
      T(
        `Demak, hovuz $${t}$ soatda to'ladi. Unumdorliklarni qo'shish — xato: ikkinchi quvur suvni chiqaradi.`,
        `Значит, бассейн наполнится за $${t}$ ч. Сложение производительностей — ошибка: вторая труба выливает воду.`,
        `So the pool fills in $${t}$ h. Adding the rates is the mistake: the second pipe drains water.`,
      ),
    ],
    H(
      T(
        "Bo'shatuvchi quvur unumdorligi ayriladi.",
        'Производительность сливной трубы вычитается.',
        "The draining pipe's rate is subtracted.",
      ),
      S(`$\\frac{1}{${a}} - \\frac{1}{${b}}$`),
      T('Teskarisini oling.', 'Возьмите обратную величину.', 'Take the reciprocal.'),
    ),
    `1/(S(1)/${a} - S(1)/${b})`,
    { pos: true },
  );
}

/** Average speed of a round trip. */
const AVG: [number, number][] = [
  [40, 60],
  [30, 60],
  [60, 90],
  [20, 30],
  [45, 90],
  [36, 45],
  [70, 30],
  [15, 10],
  [80, 120],
  [50, 75],
  [12, 6],
  [60, 40],
  [35, 140],
];
function avgSpeed(r: Rng): Draft {
  const [v1, v2] = r.pick(AVG);
  const avg = (2 * v1 * v2) / (v1 + v2);
  return mcn(
    T(
      `Avtomobil A dan B ga $${v1}$ km/soat, qaytishda esa $${v2}$ km/soat tezlik bilan harakatlandi. Butun yo'ldagi o'rtacha tezlikni toping (km/soat).`,
      `Из A в B автомобиль ехал со скоростью $${v1}$ км/ч, а обратно — $${v2}$ км/ч. Найдите среднюю скорость на всём пути (км/ч).`,
      `A car went from A to B at $${v1}$ km/h and back at $${v2}$ km/h. Find the average speed for the whole trip (km/h).`,
    ),
    avg,
    [(v1 + v2) / 2, Math.abs(v1 - v2), avg + 2, avg - 2],
    [
      T(
        `Masofani $s$ deb olamiz. Umumiy vaqt: $\\frac{s}{${v1}} + \\frac{s}{${v2}}$, umumiy yo'l: $2s$.`,
        `Обозначим расстояние $s$. Общее время: $\\frac{s}{${v1}} + \\frac{s}{${v2}}$, весь путь: $2s$.`,
        `Let the distance be $s$. Total time: $\\frac{s}{${v1}} + \\frac{s}{${v2}}$, total path: $2s$.`,
      ),
      T(
        `$v_{\\text{o'rt}} = \\frac{2\\cdot ${v1}\\cdot ${v2}}{${v1} + ${v2}} = ${avg}$ km/soat.`,
        `$v_{\\text{ср}} = \\frac{2\\cdot ${v1}\\cdot ${v2}}{${v1} + ${v2}} = ${avg}$ км/ч.`,
        `$v_{\\text{avg}} = \\frac{2\\cdot ${v1}\\cdot ${v2}}{${v1} + ${v2}} = ${avg}$ km/h.`,
      ),
      T(
        `Tuzoq: tezliklarning oddiy o'rtachasi $${(v1 + v2) / 2}$ — vaqtlar teng bo'lmagani uchun noto'g'ri.`,
        `Ловушка: простое среднее скоростей $${(v1 + v2) / 2}$ неверно — время на участках разное.`,
        `Trap: the plain mean $${(v1 + v2) / 2}$ is wrong — the times on the two legs differ.`,
      ),
    ],
    H(
      T(
        "O'rtacha tezlik = butun yo'l : butun vaqt.",
        'Средняя скорость = весь путь : всё время.',
        'Average speed = total distance : total time.',
      ),
      T(
        'Masofani $s$ deb belgilang — u qisqaradi.',
        'Обозначьте расстояние $s$ — оно сократится.',
        'Call the distance $s$ — it cancels.',
      ),
      S(`$\\frac{2v_1v_2}{v_1 + v_2}$`),
    ),
    `2/(S(1)/${v1} + S(1)/${v2})`,
    { pos: true },
  );
}

/** Adding pure metal to an alloy. */
function alloy(r: Rng): Draft {
  for (;;) {
    const m = r.int(2, 20) * 5;
    const p = 5 * r.int(2, 12);
    const q = p + 5 * r.int(1, 6);
    if (q >= 100) continue;
    const x = (m * (q - p)) / (100 - q);
    if (!Number.isInteger(x) || x > 200) continue;
    return mcn(
      T(
        `Massasi $${m}$ kg bo'lgan qotishmada ${p}% mis bor. Mis miqdori ${q}% bo'lishi uchun qotishmaga necha kg toza mis qo'shish kerak?`,
        `Сплав массой $${m}$ кг содержит ${p}% меди. Сколько кг чистой меди нужно добавить, чтобы её содержание стало ${q}%?`,
        `An alloy of $${m}$ kg contains ${p}% copper. How many kg of pure copper must be added to make it ${q}% copper?`,
      ),
      x,
      [(m * (q - p)) / 100, (m * (q - p)) / q, (m * q) / 100 - (m * p) / 100 + 1, x + 5],
      [
        T(
          `Hozir misning massasi: $${m}\\cdot ${p / 100} = ${(m * p) / 100}$ kg. $x$ kg mis qo'shilgach: mis $${(m * p) / 100} + x$, qotishma $${m} + x$.`,
          `Сейчас меди: $${m}\\cdot ${p / 100} = ${(m * p) / 100}$ кг. После добавления $x$ кг: меди $${(m * p) / 100} + x$, сплава $${m} + x$.`,
          `Copper now: $${m}\\cdot ${p / 100} = ${(m * p) / 100}$ kg. After adding $x$ kg: copper $${(m * p) / 100} + x$, alloy $${m} + x$.`,
        ),
        S(
          `$${(m * p) / 100} + x = ${q / 100}(${m} + x) \\Rightarrow ${cv((100 - q) / 100, 'x')} = ${(m * (q - p)) / 100} \\Rightarrow x = ${x}$`,
        ),
        T(
          `$${(m * (q - p)) / 100}$ — qotishma massasi o'zgarishini hisobga olmaslik xatosi.`,
          `$${(m * (q - p)) / 100}$ — ошибка: не учтено, что масса сплава тоже растёт.`,
          `$${(m * (q - p)) / 100}$ ignores the fact that the alloy mass grows too.`,
        ),
      ],
      H(
        T(
          "Qo'shilgan mis ham misga, ham qotishma massasiga qo'shiladi.",
          'Добавленная медь увеличивает и массу меди, и массу сплава.',
          'Added copper increases both the copper and the alloy mass.',
        ),
        S(`$${(m * p) / 100} + x = ${q / 100}(${m} + x)$`),
        T(
          'Chiziqli tenglamani yeching.',
          'Решите линейное уравнение.',
          'Solve the linear equation.',
        ),
      ),
      `solve(Eq(S(${m * p})/100 + x, S(${q})/100*(${m} + x)), x)[0]`,
      { pos: true },
    );
  }
}

/** Drying fruit: water content falls. */
function drying(r: Rng): Draft {
  for (;;) {
    const a = r.pick([80, 82, 85, 88, 90, 92, 95]);
    const b = r.pick([10, 15, 20, 25, 28, 30, 40]);
    const m = 10 * r.int(2, 30);
    const res = (m * (100 - a)) / (100 - b);
    if (!Number.isInteger(res)) continue;
    return mcn(
      T(
        `Yangi uzilgan mevaning ${a}% i suv, quritilgan mevaning ${b}% i suv. $${m}$ kg yangi mevadan necha kg quritilgan meva olinadi?`,
        `Свежие фрукты содержат ${a}% воды, сушёные — ${b}%. Сколько кг сушёных фруктов получится из $${m}$ кг свежих?`,
        `Fresh fruit is ${a}% water, dried fruit is ${b}% water. How many kg of dried fruit come from $${m}$ kg of fresh fruit?`,
      ),
      res,
      [(m * (100 - a)) / 100, m - (m * (a - b)) / 100, (m * b) / a, res + 2],
      [
        T(
          `Quruq modda o'zgarmaydi: $${m}\\cdot ${(100 - a) / 100} = ${(m * (100 - a)) / 100}$ kg.`,
          `Сухое вещество не меняется: $${m}\\cdot ${(100 - a) / 100} = ${(m * (100 - a)) / 100}$ кг.`,
          `The dry matter does not change: $${m}\\cdot ${(100 - a) / 100} = ${(m * (100 - a)) / 100}$ kg.`,
        ),
        T(
          `Quritilgan mevada quruq modda $${100 - b}\\%$: $x = \\frac{${(m * (100 - a)) / 100}}{${(100 - b) / 100}} = ${res}$ kg.`,
          `В сушёных фруктах сухое вещество составляет $${100 - b}\\%$: $x = \\frac{${(m * (100 - a)) / 100}}{${(100 - b) / 100}} = ${res}$ кг.`,
          `In dried fruit the dry matter is $${100 - b}\\%$: $x = \\frac{${(m * (100 - a)) / 100}}{${(100 - b) / 100}} = ${res}$ kg.`,
        ),
      ],
      H(
        T(
          "Quriganda nima o'zgarmay qoladi?",
          'Что не меняется при сушке?',
          'What stays the same when drying?',
        ),
        T(
          'Quruq moddaning massasini toping.',
          'Найдите массу сухого вещества.',
          'Find the mass of the dry matter.',
        ),
        S(`$x\\cdot ${(100 - b) / 100} = ${(m * (100 - a)) / 100}$`),
      ),
      `solve(Eq(x*(100 - ${b})/S(100), ${m}*(100 - ${a})/S(100)), x)[0]`,
      { pos: true },
    );
  }
}

/** Round trip on a river: total time. */
function riverRound(r: Rng): Draft {
  for (;;) {
    const v = r.int(8, 25);
    const c = r.int(1, 4);
    const a = v + c;
    const b = v - c;
    const k = r.int(1, 3);
    const D = lcm(a, b) * k;
    if (D > 400) continue;
    const t1 = D / a;
    const t2 = D / b;
    return mcn(
      T(
        `Teploxod oqim bo'yicha $${D}$ km yurib, orqaga qaytdi. Uning turg'un suvdagi tezligi $${v}$ km/soat, oqim tezligi $${c}$ km/soat. To'xtashlarsiz butun sayohat necha soat davom etdi?`,
        `Теплоход прошёл $${D}$ км по течению и вернулся обратно. Его собственная скорость $${v}$ км/ч, скорость течения $${c}$ км/ч. Сколько часов длился весь рейс без остановок?`,
        `A riverboat travels $${D}$ km downstream and returns. Its speed in still water is $${v}$ km/h and the current is $${c}$ km/h. How many hours does the whole trip take without stops?`,
      ),
      t1 + t2,
      [(2 * D) / v, 2 * t1, 2 * t2, t1 + t2 + 1],
      [
        T(
          `Oqim bo'yicha: $${a}$ km/soat, vaqt $\\frac{${D}}{${a}} = ${t1}$ soat.`,
          `По течению: $${a}$ км/ч, время $\\frac{${D}}{${a}} = ${t1}$ ч.`,
          `Downstream: $${a}$ km/h, time $\\frac{${D}}{${a}} = ${t1}$ h.`,
        ),
        T(
          `Oqimga qarshi: $${b}$ km/soat, vaqt $\\frac{${D}}{${b}} = ${t2}$ soat. Jami: $${t1} + ${t2} = ${t1 + t2}$ soat.`,
          `Против течения: $${b}$ км/ч, время $\\frac{${D}}{${b}} = ${t2}$ ч. Всего: $${t1} + ${t2} = ${t1 + t2}$ ч.`,
          `Upstream: $${b}$ km/h, time $\\frac{${D}}{${b}} = ${t2}$ h. Total: $${t1} + ${t2} = ${t1 + t2}$ h.`,
        ),
        T(
          `Oqimni e'tiborsiz qoldirish ($\\frac{2\\cdot ${D}}{${v}}$) — tipik xato: oqim yo'qotgan vaqtni to'liq qaytarmaydi.`,
          `Игнорировать течение ($\\frac{2\\cdot ${D}}{${v}}$) — типичная ошибка: выигрыш по течению не компенсирует потерю.`,
          `Ignoring the current ($\\frac{2\\cdot ${D}}{${v}}$) is a typical mistake: the gain downstream does not cancel the loss upstream.`,
        ),
      ],
      H(
        T(
          "Ikki yo'nalishdagi tezliklarni toping.",
          'Найдите скорости в обе стороны.',
          'Find the speeds both ways.',
        ),
        S(`$${v} + ${c}$, $${v} - ${c}$`),
        S(`$\\frac{${D}}{${a}} + \\frac{${D}}{${b}}$`),
      ),
      `S(${D})/(${v} + ${c}) + S(${D})/(${v} - ${c})`,
      { pos: true },
    );
  }
}

/** One worker's time from the joint time. */
function workAlone(r: Rng): Draft {
  const [a, b] = r.pick(WORK_PAIRS);
  const t = (a * b) / (a + b);
  return mcn(
    T(
      `Ikki brigada birgalikda ishni $${t}$ kunda tugatadi. Birinchi brigada yolg'iz o'zi bu ishni $${a}$ kunda tugatadi. Ikkinchi brigada yolg'iz o'zi necha kunda tugatadi?`,
      `Две бригады вместе выполняют работу за $${t}$ дн. Первая бригада одна выполняет её за $${a}$ дн. За сколько дней выполнит эту работу одна вторая бригада?`,
      `Two crews together finish a job in $${t}$ days. The first crew alone needs $${a}$ days. How many days does the second crew need alone?`,
    ),
    b,
    [a - t, a + t, 2 * a - t, b + t],
    [
      S(`$\\frac{1}{${t}} - \\frac{1}{${a}} = \\frac{${a - t}}{${a * t}} = \\frac{1}{${b}}$`),
      T(
        `Ikkinchi brigada $${b}$ kunda tugatadi. Kunlarni ayirish ($${a} - ${t} = ${a - t}$) — tipik xato.`,
        `Вторая бригада справится за $${b}$ дн. Вычитать дни ($${a} - ${t} = ${a - t}$) — типичная ошибка.`,
        `The second crew needs $${b}$ days. Subtracting the days ($${a} - ${t} = ${a - t}$) is a typical mistake.`,
      ),
    ],
    H(
      T(
        'Birgalikdagi unumdorlikdan birinchisinikini ayiring.',
        'Из совместной производительности вычтите производительность первой.',
        "Subtract the first crew's rate from the joint rate.",
      ),
      S(`$\\frac{1}{${t}} - \\frac{1}{${a}}$`),
      T('Teskarisini oling.', 'Возьмите обратную величину.', 'Take the reciprocal.'),
    ),
    `solve(Eq(S(1)/${a} + 1/x, S(1)/${t}), x)[0]`,
    { pos: true },
  );
}

/** Original price from the final one after two changes. */
function backwards(r: Rng): Draft {
  for (;;) {
    const p = r.pick([10, 20, 25, 50]);
    const q = r.pick([10, 20, 40, 50]);
    const orig = 1000 * r.int(2, 40);
    const F = (orig * (100 + p) * (100 - q)) / 10000;
    if (!Number.isInteger(F) || p === q) continue;
    return mcn(
      T(
        `Telefon narxi avval ${p}% ga oshirildi, keyin ${q}% ga arzonlashtirildi va $${F}$ so'm bo'ldi. Telefonning dastlabki narxi qancha edi?`,
        `Цену телефона сначала повысили на ${p}%, затем снизили на ${q}%, и она стала $${F}$ сум. Какой была первоначальная цена?`,
        `A phone's price was raised by ${p}%, then cut by ${q}%, ending at $${F}$ soums. What was the original price?`,
      ),
      orig,
      [(F * 100) / (100 + p - q), (F * (100 - p) * (100 + q)) / 10000, F, orig + 1000],
      [
        S(`$x\\cdot ${(100 + p) / 100}\\cdot ${(100 - q) / 100} = ${F}$`),
        S(`$${cv(((100 + p) * (100 - q)) / 10000, 'x')} = ${F} \\Rightarrow x = ${orig}$`),
        T(
          `Teskari foizlarni qo'llash (avval ${q}% qo'shish, so'ng ${p}% ayirish) noto'g'ri — koeffitsiyentlarga bo'lish kerak.`,
          `Применять «обратные» проценты (прибавить ${q}%, вычесть ${p}%) неверно — нужно делить на коэффициенты.`,
          `Applying "reverse" percents (add ${q}%, subtract ${p}%) is wrong — divide by the factors instead.`,
        ),
      ],
      H(
        T(
          "Dastlabki narxni $x$ deb oling va ikki koeffitsiyentga ko'paytiring.",
          'Обозначьте исходную цену $x$ и умножьте на два коэффициента.',
          'Call the original price $x$ and multiply by both factors.',
        ),
        S(`$${(100 + p) / 100}\\cdot ${(100 - q) / 100} = ${((100 + p) * (100 - q)) / 10000}$`),
        S(`$x = ${F} : ${((100 + p) * (100 - q)) / 10000}$`),
      ),
      `solve(Eq(x*(1 + S(${p})/100)*(1 - S(${q})/100), ${F}), x)[0]`,
      { pos: true },
    );
  }
}

/** Mixing two alloys to get a target percentage: mass of the first. */
function mixTarget(r: Rng): Draft {
  for (;;) {
    const a = 5 * r.int(1, 8);
    const b = a + 5 * r.int(2, 10);
    const c = a + 5 * r.int(1, (b - a) / 5 - 1);
    const M = 10 * r.int(1, 12);
    // x of a%, M - x of b%: a x + b(M - x) = c M → x = M(b - c)/(b - a)
    const x = (M * (b - c)) / (b - a);
    if (!Number.isInteger(x) || c <= a || c >= b) continue;
    return mcn(
      T(
        `${a}% va ${b}% kislotali ikki eritmadan ${c}% li $${M}$ litr eritma tayyorlash kerak. ${a}% li eritmadan necha litr olish kerak?`,
        `Из двух растворов кислоты ${a}%-го и ${b}%-го нужно приготовить $${M}$ л ${c}%-го раствора. Сколько литров ${a}%-го раствора нужно взять?`,
        `From ${a}% and ${b}% acid solutions, $${M}$ litres of a ${c}% solution must be made. How many litres of the ${a}% solution are needed?`,
      ),
      x,
      [M - x, M / 2, (M * (c - a)) / (b - a) + 0, x + 5],
      [
        T(
          `${a}% li eritmadan $x$ l, ${b}% lidan $${M} - x$ l: $${cv(a / 100, 'x')} + ${b / 100}(${M} - x) = ${c / 100}\\cdot ${M}$.`,
          `Возьмём $x$ л ${a}%-го и $${M} - x$ л ${b}%-го: $${cv(a / 100, 'x')} + ${b / 100}(${M} - x) = ${c / 100}\\cdot ${M}$.`,
          `Take $x$ L of ${a}% and $${M} - x$ L of ${b}%: $${cv(a / 100, 'x')} + ${b / 100}(${M} - x) = ${c / 100}\\cdot ${M}$.`,
        ),
        S(`$${cv((b - a) / 100, 'x')} = ${(M * (b - c)) / 100} \\Rightarrow x = ${x}$`),
        T(
          `Tezkor usul («xoch» qoidasi): ulushlar nisbati $(${b} - ${c}) : (${c} - ${a}) = ${b - c} : ${c - a}$.`,
          `Быстрый способ («правило креста»): доли относятся как $(${b} - ${c}) : (${c} - ${a}) = ${b - c} : ${c - a}$.`,
          `Shortcut ("cross rule"): the parts are in the ratio $(${b} - ${c}) : (${c} - ${a}) = ${b - c} : ${c - a}$.`,
        ),
      ],
      H(
        T(
          "Toza kislota massasi bo'yicha tenglama tuzing.",
          'Составьте уравнение по количеству чистой кислоты.',
          'Write an equation for the amount of pure acid.',
        ),
        S(`$${cv(a, 'x')} + ${b}(${M} - x) = ${c}\\cdot ${M}$`),
        S(`$x : (${M} - x) = ${b - c} : ${c - a}$`),
      ),
      `solve(Eq(${a}*x + ${b}*(${M} - x), ${c}*${M}), x)[0]`,
      { pos: true },
    );
  }
}

const msWord: SkillDef = {
  id: 'ms-word-problems',
  title: T(
    'Matnli masalalar: harakat, ish, foiz, aralashma',
    'Текстовые задачи: движение, работа, проценты, смеси',
    'Word problems: motion, work, percent, mixtures',
  ),
  theory: T(
    "Matnli masalalar Milliy sertifikat testining doimiy qismi. 1) Harakat: $s = vt$. Bir-biriga qarab harakatda yaqinlashish tezligi $v_1 + v_2$, bir yo'nalishda (quvib yetish) $v_2 - v_1$. Daryoda: oqim bo'yicha $v + c$, oqimga qarshi $v - c$; demak $c = \\frac{v_{oqim} - v_{qarshi}}{2}$. O'rtacha tezlik = butun yo'l : butun vaqt (tezliklarning o'rtachasi emas!): bordi-keldida $\\frac{2v_1v_2}{v_1 + v_2}$. 2) Ish: butun ishni $1$ deb olamiz, unumdorlik $\\frac{1}{t}$; birgalikda unumdorliklar qo'shiladi, bo'shatuvchi quvurniki ayriladi. 3) Foiz: $p\\%$ oshirish — $(1 + \\frac{p}{100})$ ga, kamaytirish — $(1 - \\frac{p}{100})$ ga ko'paytirish; ketma-ket o'zgarishlarda koeffitsiyentlar ko'paytiriladi, foizlar qo'shilmaydi. 4) Aralashma va qotishma: toza modda massasini kuzatamiz: $m\\cdot\\frac{p}{100}$; quritishda quruq modda o'zgarmaydi. Misol: 10% li 3 kg va 30% li 1 kg eritma: tuz $0{,}3 + 0{,}3 = 0{,}6$ kg, konsentratsiya $\\frac{0{,}6}{4} = 15\\%$. Tipik xatolar: foizni noto'g'ri bazadan olish, ikkiga bo'lishni unutish, o'rtacha tezlikni o'rta arifmetik deb olish.",
    'Текстовые задачи — постоянная часть теста Национального сертификата. 1) Движение: $s = vt$. Навстречу скорость сближения $v_1 + v_2$, в одном направлении (догонялка) $v_2 - v_1$. На реке: по течению $v + c$, против $v - c$; значит $c = \\frac{v_{\\text{по}} - v_{\\text{пр}}}{2}$. Средняя скорость = весь путь : всё время (а не среднее скоростей!): туда-обратно $\\frac{2v_1v_2}{v_1 + v_2}$. 2) Работа: вся работа $= 1$, производительность $\\frac{1}{t}$; при совместной работе производительности складываются, сливная труба вычитается. 3) Проценты: повышение на $p\\%$ — умножение на $(1 + \\frac{p}{100})$, снижение — на $(1 - \\frac{p}{100})$; при последовательных изменениях коэффициенты перемножаются, проценты не складываются. 4) Смеси и сплавы: следим за массой чистого вещества $m\\cdot\\frac{p}{100}$; при сушке сухое вещество не меняется. Пример: 3 кг 10%-го и 1 кг 30%-го раствора: соли $0{,}3 + 0{,}3 = 0{,}6$ кг, концентрация $\\frac{0{,}6}{4} = 15\\%$. Типичные ошибки: процент от неверной базы, забытое деление на 2, средняя скорость как среднее арифметическое.',
    'Word problems are a permanent part of the National Certificate test. 1) Motion: $s = vt$. Towards each other the closing speed is $v_1 + v_2$; in the same direction (catching up) it is $v_2 - v_1$. On a river: downstream $v + c$, upstream $v - c$, so $c = \\frac{v_{down} - v_{up}}{2}$. Average speed = total distance : total time (not the mean of the speeds!): for a round trip $\\frac{2v_1v_2}{v_1 + v_2}$. 2) Work: the whole job is $1$, a rate is $\\frac{1}{t}$; working together the rates add, a draining pipe is subtracted. 3) Percent: a $p\\%$ rise multiplies by $(1 + \\frac{p}{100})$, a cut by $(1 - \\frac{p}{100})$; for successive changes multiply the factors — never add the percents. 4) Mixtures and alloys: track the mass of the pure substance $m\\cdot\\frac{p}{100}$; when drying, the dry matter is unchanged. Example: 3 kg of 10% and 1 kg of 30% solution: salt $0.3 + 0.3 = 0.6$ kg, concentration $\\frac{0.6}{4} = 15\\%$. Typical mistakes: taking a percent of the wrong base, forgetting to divide by 2, using the arithmetic mean as average speed.',
  ),
  perLevel: BANK,
  templates: {
    easy: kinds(meet, workTogether, percentOf, priceBefore, riverEasy),
    medium: kinds(successive, mixture, catchUp, riverSpeeds, pipes, avgSpeed),
    hard: kinds(alloy, drying, riverRound, workAlone, backwards, mixTarget),
  },
};

// ───────────────────────────── 2. Progressions ─────────────────────────────

function apTerm(r: Rng): Draft {
  const a1 = r.int(-10, 15);
  const d = r.nz(-5, 7);
  const n = r.int(6, 30);
  const an = a1 + (n - 1) * d;
  return mcn(
    T(
      `Arifmetik progressiyada $a_1 = ${a1}$, $d = ${d}$. $a_{${n}}$ ni toping.`,
      `В арифметической прогрессии $a_1 = ${a1}$, $d = ${d}$. Найдите $a_{${n}}$.`,
      `In an arithmetic progression $a_1 = ${a1}$, $d = ${d}$. Find $a_{${n}}$.`,
    ),
    an,
    [a1 + n * d, a1 + (n - 2) * d, a1 * n + d, n * d],
    [
      S(`$a_n = a_1 + (n - 1)d$`),
      S(`$a_{${n}} = ${a1} + ${n - 1}\\cdot ${par(d)} = ${an}$`),
      T(
        `Tuzoq: $a_1 + nd = ${a1 + n * d}$ — $(n - 1)$ o'rniga $n$ olingan.`,
        `Ловушка: $a_1 + nd = ${a1 + n * d}$ — взято $n$ вместо $n - 1$.`,
        `Trap: $a_1 + nd = ${a1 + n * d}$ uses $n$ instead of $n - 1$.`,
      ),
    ],
    H(
      T(
        'n-hadning formulasini eslang.',
        'Вспомните формулу n-го члена.',
        'Recall the n-th term formula.',
      ),
      T(
        `$a_1$ dan $a_{${n}}$ gacha $${n - 1}$ ta qadam bor.`,
        `От $a_1$ до $a_{${n}}$ ровно $${n - 1}$ шагов.`,
        `There are $${n - 1}$ steps from $a_1$ to $a_{${n}}$.`,
      ),
      S(`$${a1} + ${n - 1}\\cdot ${par(d)}$`),
    ),
    `${a1} + (${n} - 1)*${pN(d)}`,
  );
}

function gpTerm(r: Rng): Draft {
  const b1 = r.pick([1, 2, 3, 4, 5, -2, -3]);
  const q = r.pick([2, 3, -2, -3, 2]);
  const n = r.int(3, q === 3 || q === -3 ? 6 : 8);
  const bn = b1 * q ** (n - 1);
  return mcn(
    T(
      `Geometrik progressiyada $b_1 = ${b1}$, $q = ${q}$. $b_{${n}}$ ni toping.`,
      `В геометрической прогрессии $b_1 = ${b1}$, $q = ${q}$. Найдите $b_{${n}}$.`,
      `In a geometric progression $b_1 = ${b1}$, $q = ${q}$. Find $b_{${n}}$.`,
    ),
    bn,
    [b1 * q ** n, b1 * q ** (n - 2), -bn, b1 * q * (n - 1), b1 + (n - 1) * q],
    [
      S(`$b_n = b_1q^{n - 1}$`),
      S(`$b_{${n}} = ${b1}\\cdot ${par(q)}^{${n - 1}} = ${b1}\\cdot ${par(q ** (n - 1))} = ${bn}$`),
      T(
        q < 0
          ? `Manfiy $q$ da ishora daraja juft-toqligiga bog'liq: $${n - 1}$ — ${(n - 1) % 2 === 0 ? 'juft' : 'toq'}.`
          : `Daraja ko'rsatkichi $n - 1 = ${n - 1}$, $n$ emas.`,
        q < 0
          ? `При отрицательном $q$ знак зависит от чётности степени: $${n - 1}$ — ${(n - 1) % 2 === 0 ? 'чётное' : 'нечётное'}.`
          : `Показатель степени $n - 1 = ${n - 1}$, а не $n$.`,
        q < 0
          ? `With negative $q$ the sign depends on the parity of the exponent: $${n - 1}$ is ${(n - 1) % 2 === 0 ? 'even' : 'odd'}.`
          : `The exponent is $n - 1 = ${n - 1}$, not $n$.`,
      ),
    ],
    H(
      T(
        'Geometrik progressiyaning n-hadi formulasi.',
        'Формула n-го члена геометрической прогрессии.',
        'The n-th term formula of a geometric progression.',
      ),
      S(`$b_{${n}} = b_1q^{${n - 1}}$`),
      S(`$${par(q)}^{${n - 1}} = ${q ** (n - 1)}$`),
    ),
    `${b1}*${pN(q)}**(${n} - 1)`,
  );
}

function apDiff(r: Rng): Draft {
  const a1 = r.int(-10, 12);
  const d = r.nz(-6, 6);
  const m = r.int(2, 6);
  const k = m + r.int(2, 8);
  const am = a1 + (m - 1) * d;
  const ak = a1 + (k - 1) * d;
  return mcn(
    T(
      `Arifmetik progressiyada $a_{${m}} = ${am}$, $a_{${k}} = ${ak}$. Progressiya ayirmasini toping.`,
      `В арифметической прогрессии $a_{${m}} = ${am}$, $a_{${k}} = ${ak}$. Найдите разность прогрессии.`,
      `In an arithmetic progression $a_{${m}} = ${am}$ and $a_{${k}} = ${ak}$. Find the common difference.`,
    ),
    d,
    [(ak - am) / (k - m + 1), ak - am, -d, (ak - am) / (k - m - 1)],
    [
      S(`$a_{${k}} - a_{${m}} = (${k} - ${m})d$`),
      S(
        `$${ak} - ${par(am)} = ${cv(k - m, 'd')} \\Rightarrow d = \\frac{${ak - am}}{${k - m}} = ${d}$`,
      ),
    ],
    H(
      T(
        'Ikki had orasida nechta qadam bor?',
        'Сколько шагов между двумя членами?',
        'How many steps lie between the two terms?',
      ),
      S(`$${k} - ${m} = ${k - m}$`),
      S(`$d = \\frac{a_{${k}} - a_{${m}}}{${k - m}}$`),
    ),
    `solve(Eq(${am} + (${k} - ${m})*x, ${ak}), x)[0]`,
  );
}

function apSumEnds(r: Rng): Draft {
  const n = r.int(8, 40);
  let a1 = r.int(-20, 30);
  let an = r.int(-20, 60);
  if ((n * (a1 + an)) % 2) an++;
  if (a1 === an) a1--;
  if ((n * (a1 + an)) % 2) a1--;
  const s = (n * (a1 + an)) / 2;
  return mcn(
    T(
      `Arifmetik progressiyaning birinchi hadi $${a1}$, ${n}-hadi $${an}$. Dastlabki $${n}$ ta had yig'indisini toping.`,
      `Первый член арифметической прогрессии равен $${a1}$, ${n}-й член равен $${an}$. Найдите сумму первых $${n}$ членов.`,
      `The first term of an arithmetic progression is $a_1 = ${a1}$ and its term $a_{${n}} = ${an}$. Find the sum of the first $${n}$ terms.`,
    ),
    s,
    [n * (a1 + an), ((n - 1) * (a1 + an)) / 2, (n * (an - a1)) / 2, s + n],
    [
      S(`$S_n = \\frac{(a_1 + a_n)n}{2}$`),
      S(`$S_{${n}} = \\frac{(${a1} + ${par(an)})\\cdot ${n}}{2} = ${s}$`),
    ],
    H(
      T(
        "Yig'indi = hadlar soni × o'rta had.",
        'Сумма = число членов × средний член.',
        'Sum = number of terms × average term.',
      ),
      S(`$\\frac{a_1 + a_{${n}}}{2} = \\frac{${a1 + an}}{2}$`),
      S(`$\\frac{${a1 + an}}{2}\\cdot ${n}$`),
    ),
    `(${a1} + ${an})*S(${n})/2`,
  );
}

function apFind(r: Rng): Draft {
  const a1 = r.int(-10, 12);
  const d = r.nz(-5, 6);
  const [m, k, p] = r.shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 20]).slice(0, 3) as [
    number,
    number,
    number,
  ];
  const t = (i: number) => a1 + (i - 1) * d;
  const [lo, hi] = m < k ? [m, k] : [k, m];
  return mcn(
    T(
      `Arifmetik progressiyada $a_{${lo}} = ${t(lo)}$ va $a_{${hi}} = ${t(hi)}$. $a_{${p}}$ ni toping.`,
      `В арифметической прогрессии $a_{${lo}} = ${t(lo)}$ и $a_{${hi}} = ${t(hi)}$. Найдите $a_{${p}}$.`,
      `In an arithmetic progression $a_{${lo}} = ${t(lo)}$ and $a_{${hi}} = ${t(hi)}$. Find $a_{${p}}$.`,
    ),
    t(p),
    [t(p + 1), t(p - 1), t(lo) + (p - lo + 1) * d, t(p) + 2 * d],
    [
      S(
        `$d = \\frac{${t(hi)} - ${par(t(lo))}}{${hi} - ${lo}} = \\frac{${t(hi) - t(lo)}}{${hi - lo}} = ${d}$`,
      ),
      S(
        `$a_{${p}} = a_{${lo}} + (${p} - ${lo})d = ${t(lo)} + ${par(p - lo)}\\cdot ${par(d)} = ${t(p)}$`,
      ),
    ],
    H(
      T('Avval ayirmani toping.', 'Сначала найдите разность.', 'Find the difference first.'),
      S(`$d = \\frac{a_{${hi}} - a_{${lo}}}{${hi - lo}}$`),
      T(
        `$a_{${lo}}$ dan $a_{${p}}$ gacha $${p - lo}$ qadam.`,
        `От $a_{${lo}}$ до $a_{${p}}$ — $${p - lo}$ шагов.`,
        `From $a_{${lo}}$ to $a_{${p}}$ there are $${p - lo}$ steps.`,
      ),
    ),
    `(lambda d: ${t(lo)} + (${p} - ${lo})*d)(S(${t(hi)} - ${t(lo)})/(${hi} - ${lo}))`,
  );
}

function gpSum(r: Rng): Draft {
  const b1 = r.pick([1, 2, 3, 4, 5]);
  const q = r.pick([2, 3, -2]);
  const n = r.int(4, q === 3 ? 6 : 8);
  const s = (b1 * (q ** n - 1)) / (q - 1);
  const sn = (k: number) => (b1 * (q ** k - 1)) / (q - 1);
  return mcn(
    T(
      `Geometrik progressiyada $b_1 = ${b1}$, $q = ${q}$. Dastlabki $${n}$ ta had yig'indisini toping.`,
      `В геометрической прогрессии $b_1 = ${b1}$, $q = ${q}$. Найдите сумму первых $${n}$ членов.`,
      `In a geometric progression $b_1 = ${b1}$, $q = ${q}$. Find the sum of the first $${n}$ terms.`,
    ),
    s,
    [sn(n - 1), sn(n + 1), b1 * q ** n, b1 * q ** (n - 1), (b1 * (q ** n + 1)) / (q - 1)],
    [
      S(`$S_n = \\frac{b_1(q^n - 1)}{q - 1}$`),
      S(
        `$S_{${n}} = \\frac{${b1}(${par(q)}^{${n}} - 1)}{${q} - 1} = \\frac{${b1}\\cdot ${q ** n - 1}}{${q - 1}} = ${s}$`,
      ),
    ],
    H(
      T("Yig'indi formulasini qo'llang.", 'Примените формулу суммы.', 'Use the sum formula.'),
      S(`$${par(q)}^{${n}} = ${q ** n}$`),
      S(`$\\frac{${b1}(${q ** n} - 1)}{${q - 1}}$`),
    ),
    `${b1}*(${pN(q)}**${n} - 1)/S(${q} - 1)`,
  );
}

function gpRatio(r: Rng): Draft {
  const b1 = r.pick([1, 2, 3, 4, 5, 6, -2, -3]);
  const q = r.pick([2, 3, -2, -3]);
  const m = r.int(1, 3);
  const gap = r.pick([2, 3]);
  const k = m + gap;
  const bm = b1 * q ** (m - 1);
  const bk = b1 * q ** (k - 1);
  const odd = gap === 3;
  return mcn(
    odd
      ? T(
          `Geometrik progressiyada $b_{${m}} = ${bm}$, $b_{${k}} = ${bk}$. Maxrajni toping.`,
          `В геометрической прогрессии $b_{${m}} = ${bm}$, $b_{${k}} = ${bk}$. Найдите знаменатель.`,
          `In a geometric progression $b_{${m}} = ${bm}$ and $b_{${k}} = ${bk}$. Find the common ratio.`,
        )
      : T(
          `Geometrik progressiyada $b_{${m}} = ${bm}$, $b_{${k}} = ${bk}$, maxraj ${q < 0 ? 'manfiy' : 'musbat'}. Maxrajni toping.`,
          `В геометрической прогрессии $b_{${m}} = ${bm}$, $b_{${k}} = ${bk}$, знаменатель ${q < 0 ? 'отрицателен' : 'положителен'}. Найдите знаменатель.`,
          `In a geometric progression $b_{${m}} = ${bm}$, $b_{${k}} = ${bk}$ and the ratio is ${q < 0 ? 'negative' : 'positive'}. Find the ratio.`,
        ),
    q,
    [-q, q ** gap, bk / bm / gap, (bk - bm) / gap, 1 / q],
    [
      S(`$\\frac{b_{${k}}}{b_{${m}}} = q^{${gap}} = \\frac{${bk}}{${bm}} = ${q ** gap}$`),
      odd
        ? T(
            `$q^3 = ${q ** 3} \\Rightarrow q = ${q}$ (toq daraja — yagona ildiz).`,
            `$q^3 = ${q ** 3} \\Rightarrow q = ${q}$ (нечётная степень — единственный корень).`,
            `$q^3 = ${q ** 3} \\Rightarrow q = ${q}$ (odd power — a single root).`,
          )
        : T(
            `$q^2 = ${q * q} \\Rightarrow q = \\pm ${Math.abs(q)}$; shartga ko'ra $q = ${q}$.`,
            `$q^2 = ${q * q} \\Rightarrow q = \\pm ${Math.abs(q)}$; по условию $q = ${q}$.`,
            `$q^2 = ${q * q} \\Rightarrow q = \\pm ${Math.abs(q)}$; by the condition $q = ${q}$.`,
          ),
    ],
    H(
      T(
        "Hadlarni bir-biriga bo'ling.",
        'Разделите члены друг на друга.',
        'Divide one term by the other.',
      ),
      S(`$\\frac{b_{${k}}}{b_{${m}}} = q^{${gap}}$`),
      S(`$q^{${gap}} = ${q ** gap}$`),
    ),
    odd
      ? `[v for v in solve(x**3 -${pN(q ** 3)}, x) if v.is_real][0]`
      : `[v for v in solve(x**2 - ${q * q}, x) if v ${q < 0 ? '<' : '>'} 0][0]`,
  );
}

function apDay(r: Rng): Draft {
  const a = r.int(2, 8);
  const d = r.pick([1, 2, 3, 5]);
  const n = r.int(6, 20);
  const X = a + (n - 1) * d;
  return mcn(
    T(
      `Sportchi birinchi kuni $${a}$ km yugurdi, har keyingi kuni esa oldingisidan $${d}$ km ko'p yugurdi. Nechanchi kuni u $${X}$ km yuguradi?`,
      `В первый день спортсмен пробежал $${a}$ км, а каждый следующий день — на $${d}$ км больше, чем в предыдущий. В какой по счёту день он пробежит $${X}$ км?`,
      `On day one an athlete ran $${a}$ km, and each following day $${d}$ km more than the day before. On which day will he run $${X}$ km?`,
    ),
    n,
    [n - 1, n + 1, (X - a) / d + 2, X / d],
    [
      S(`$a_n = ${a} + (n - 1)\\cdot ${d} = ${X}$`),
      S(`$n - 1 = \\frac{${X} - ${a}}{${d}} = ${n - 1} \\Rightarrow n = ${n}$`),
      T(
        `Tekshiruv: $${a} + ${n - 1}\\cdot ${d} = ${X}$. $${n - 1}$ — qadamlar soni, kun raqami emas.`,
        `Проверка: $${a} + ${n - 1}\\cdot ${d} = ${X}$. $${n - 1}$ — число шагов, а не номер дня.`,
        `Check: $${a} + ${n - 1}\\cdot ${d} = ${X}$. $${n - 1}$ is the number of steps, not the day number.`,
      ),
    ],
    H(
      T(
        'Bu arifmetik progressiya: $a_1 = ' + a + '$, $d = ' + d + '$.',
        'Это арифметическая прогрессия: $a_1 = ' + a + '$, $d = ' + d + '$.',
        'This is an arithmetic progression: $a_1 = ' + a + '$, $d = ' + d + '$.',
      ),
      S(`$${a} + (n - 1)\\cdot ${d} = ${X}$`),
      T(
        "Qadamlar soniga 1 qo'shing.",
        'Прибавьте 1 к числу шагов.',
        'Add 1 to the number of steps.',
      ),
    ),
    `solve(Eq(${a} + (x - 1)*${d}, ${X}), x)[0]`,
    { pos: true },
  );
}

function multiplesSum(r: Rng): Draft {
  const k = r.pick([3, 4, 6, 7, 8, 9, 11, 12, 13, 15]);
  const three = r.int(0, 2) === 0 && k >= 7;
  const lo = three ? 100 : 10;
  const hi = three ? 199 : 99;
  const f = Math.ceil(lo / k) * k;
  const e = Math.floor(hi / k) * k;
  const n = (e - f) / k + 1;
  const s = ((f + e) * n) / 2;
  const range = three
    ? T("$100$ dan $199$ gacha bo'lgan", 'от $100$ до $199$', 'from $100$ to $199$')
    : T('barcha ikki xonali', 'всех двузначных', 'all two-digit');
  return mcn(
    T(
      `${range.uz} $${k}$ ga karrali sonlar yig'indisini toping.`,
      `Найдите сумму ${three ? 'чисел ' + range.ru : range.ru + ' чисел'}, кратных $${k}$.`,
      `Find the sum of ${range.en} numbers that are multiples of $${k}$.`,
    ),
    s,
    [((f + e) * (n - 1)) / 2, (f + e) * n, ((f + e + k) * n) / 2, s - f],
    [
      T(
        `Birinchi son $${f}$, oxirgisi $${e}$, ular ayirmasi $${k}$ bo'lgan arifmetik progressiya tashkil qiladi.`,
        `Первое такое число $${f}$, последнее $${e}$; они образуют арифметическую прогрессию с разностью $${k}$.`,
        `The first such number is $${f}$, the last is $${e}$; they form an arithmetic progression with difference $${k}$.`,
      ),
      S(`$n = \\frac{${e} - ${f}}{${k}} + 1 = ${n}$`),
      S(`$S = \\frac{(${f} + ${e})\\cdot ${n}}{2} = ${s}$`),
    ],
    H(
      T(
        `Eng kichik va eng katta karrali sonni toping.`,
        'Найдите наименьшее и наибольшее подходящие числа.',
        'Find the smallest and the largest such numbers.',
      ),
      T(
        `Hadlar soni: $\\frac{${e} - ${f}}{${k}} + 1$.`,
        `Число членов: $\\frac{${e} - ${f}}{${k}} + 1$.`,
        `Number of terms: $\\frac{${e} - ${f}}{${k}} + 1$.`,
      ),
      S(`$\\frac{(${f} + ${e})\\cdot ${n}}{2}$`),
    ),
    `${k}*(floor(S(${hi})/${k})*(floor(S(${hi})/${k}) + 1) - floor(S(${lo - 1})/${k})*(floor(S(${lo - 1})/${k}) + 1))/2`,
    { pos: true },
  );
}

function infiniteGp(r: Rng): Draft {
  const m = r.pick([2, 3, 4, 5]);
  const neg = r.int(0, 2) === 0;
  const b1 = r.int(1, 8) * (neg ? m + 1 : m - 1) * (m === 2 && !neg ? 2 : 1);
  // q = ±1/m
  const sNum = b1 * m;
  const sDen = neg ? m + 1 : m - 1;
  const s = sNum / sDen;
  const qT = neg ? `-\\frac{1}{${m}}` : `\\frac{1}{${m}}`;
  const wrong = (b1 * m) / (neg ? m - 1 : m + 1);
  return mcn(
    T(
      `Cheksiz kamayuvchi geometrik progressiyada $b_1 = ${b1}$, $q = ${qT}$. Uning yig'indisini toping.`,
      `Бесконечно убывающая геометрическая прогрессия: $b_1 = ${b1}$, $q = ${qT}$. Найдите её сумму.`,
      `An infinite decreasing geometric progression has $b_1 = ${b1}$ and $q = ${qT}$. Find its sum.`,
    ),
    s,
    [wrong, b1 * (1 - (neg ? -1 : 1) / m), b1 / m, 2 * b1],
    [
      S(`$S = \\frac{b_1}{1 - q}$`),
      S(
        `$S = \\frac{${b1}}{1 ${neg ? '+' : '-'} \\frac{1}{${m}}} = \\frac{${b1}\\cdot ${m}}{${sDen}} = ${s}$`,
      ),
      T(
        neg
          ? `Manfiy $q$ da maxraj $1 + \\frac{1}{${m}}$ bo'ladi; ishorani adashtirish $${wrong}$ beradi.`
          : `Ishorani adashtirish ($1 + q$) $${wrong}$ ni beradi.`,
        neg
          ? `При отрицательном $q$ знаменатель $1 + \\frac{1}{${m}}$; ошибка в знаке даёт $${wrong}$.`
          : `Ошибка в знаке ($1 + q$) даёт $${wrong}$.`,
        neg
          ? `With negative $q$ the denominator is $1 + \\frac{1}{${m}}$; a sign slip gives $${wrong}$.`
          : `A sign slip ($1 + q$) gives $${wrong}$.`,
      ),
    ],
    H(
      T(
        "$|q| < 1$ — yig'indi chekli.",
        '$|q| < 1$ — сумма конечна.',
        '$|q| < 1$ — the sum is finite.',
      ),
      S(`$S = \\frac{b_1}{1 - q}$`),
      S(`$1 -${pN(qT)} = \\frac{${sDen}}{${m}}$`),
    ),
    `${b1}/(1 - (${neg ? '-' : ''}S(1)/${m}))`,
    { pos: true },
  );
}

function apFromSn(r: Rng): Draft {
  const A = r.nz(-3, 4);
  const B = r.int(-6, 8);
  const k = r.int(4, 15);
  const Sn = (n: number) => A * n * n + B * n;
  const ak = Sn(k) - Sn(k - 1);
  const f = `${cv(A === 1 ? '' : A === -1 ? '-' : A, 'n')}^2${B === 0 ? '' : B > 0 ? ` + ${cv(B === 1 ? '' : B, 'n')}` : ` - ${cv(B === -1 ? '' : -B, 'n')}`}`;
  return mcn(
    T(
      `Arifmetik progressiyaning dastlabki $n$ ta hadi yig'indisi $S_n = ${f}$ formula bilan berilgan. $a_{${k}}$ ni toping.`,
      `Сумма первых $n$ членов арифметической прогрессии задаётся формулой $S_n = ${f}$. Найдите $a_{${k}}$.`,
      `The sum of the first $n$ terms of an arithmetic progression is $S_n = ${f}$. Find $a_{${k}}$.`,
    ),
    ak,
    [Sn(k), Sn(k + 1) - Sn(k), Sn(k) / k, ak + 2 * A],
    [
      S(`$a_{${k}} = S_{${k}} - S_{${k - 1}}$`),
      S(`$S_{${k}} = ${Sn(k)},\\quad S_{${k - 1}} = ${Sn(k - 1)}$`),
      S(`$a_{${k}} = ${Sn(k)} - ${par(Sn(k - 1))} = ${ak}$`),
    ],
    H(
      T(
        "$S_n$ — bu had emas, yig'indi.",
        '$S_n$ — это сумма, а не член.',
        '$S_n$ is a sum, not a term.',
      ),
      S(`$a_n = S_n - S_{n - 1}$`),
      S(`$S_{${k}} - S_{${k - 1}}$`),
    ),
    `(lambda f: f(${k}) - f(${k - 1}))(lambda n: ${A}*n**2 + ${B}*n)`,
  );
}

function apParam(r: Rng): Draft {
  for (;;) {
    const x0 = r.int(-5, 8);
    const d = r.nz(-6, 6);
    const p = r.nz(-3, 4);
    const rr = r.nz(-3, 4);
    const u = r.nz(-3, 4);
    if (2 * rr === p + u) continue;
    const v1 = r.int(-10, 15);
    const q = v1 - p * x0;
    const s = v1 + d - rr * x0;
    const w = v1 + 2 * d - u * x0;
    const e = (c: number, k: number) =>
      `${cv(c === 1 ? '' : c === -1 ? '-' : c, 'x')}${k === 0 ? '' : k > 0 ? ` + ${k}` : ` - ${-k}`}`;
    const t1 = e(p, q);
    const t2 = e(rr, s);
    const t3 = e(u, w);
    return mcn(
      T(
        `$${t1}$; $${t2}$; $${t3}$ sonlari (shu tartibda) arifmetik progressiya tashkil etadi. $x$ ni toping.`,
        `Числа $${t1}$; $${t2}$; $${t3}$ (в этом порядке) образуют арифметическую прогрессию. Найдите $x$.`,
        `The numbers $${t1}$; $${t2}$; $${t3}$ (in this order) form an arithmetic progression. Find $x$.`,
      ),
      x0,
      [-x0, x0 + 1, x0 - 1, x0 + 2],
      [
        T(
          "O'rta had qo'shni hadlarning o'rta arifmetigi: $2a_2 = a_1 + a_3$.",
          'Средний член — среднее арифметическое соседних: $2a_2 = a_1 + a_3$.',
          'The middle term is the mean of its neighbours: $2a_2 = a_1 + a_3$.',
        ),
        S(`$2(${t2}) = ${pN(t1)} ${sN(t3)}$`),
        S(`$${cv(2 * rr - p - u, 'x')} = ${q + w - 2 * s} \\Rightarrow x = ${x0}$`),
        T(
          `Tekshiruv: $${v1}$; $${v1 + d}$; $${v1 + 2 * d}$ — ayirma $${d}$.`,
          `Проверка: $${v1}$; $${v1 + d}$; $${v1 + 2 * d}$ — разность $${d}$.`,
          `Check: $${v1}$; $${v1 + d}$; $${v1 + 2 * d}$ — difference $${d}$.`,
        ),
      ],
      H(
        T(
          "Arifmetik progressiyada o'rta had qo'shnilarining o'rta arifmetigi: $2a_2 = a_1 + a_3$.",
          'В арифметической прогрессии средний член — среднее арифметическое соседних: $2a_2 = a_1 + a_3$.',
          'In an arithmetic progression the middle term is the mean of its neighbours: $2a_2 = a_1 + a_3$.',
        ),
        S(`$2(${t2}) = ${pN(t1)} ${sN(t3)}$`),
        T(
          "Qavsni oching va $x$ li hadlarni chapga, sonlarni o'ngga o'tkazing.",
          'Раскройте скобки, члены с $x$ перенесите влево, числа — вправо.',
          'Expand, move the $x$ terms to the left and the numbers to the right.',
        ),
      ),
      `solve(Eq(2*(${rr}*x + ${s}), (${p}*x + ${q}) + (${u}*x + ${w})), x)[0]`,
    );
  }
}

function bounce(r: Rng): Draft {
  const m = r.pick([2, 3, 4, 5]);
  const H0 = (m - 1) * r.int(2, 12) * (m === 2 ? 2 : 1);
  const total = H0 + (2 * H0) / (m - 1);
  return mcn(
    T(
      `To'p $${H0}$ m balandlikdan tashlandi. Har bir urilishdan keyin u oldingi balandlikning $\\frac{1}{${m}}$ qismiga ko'tariladi. To'xtagunicha to'p bosib o'tadigan umumiy yo'lni toping (m).`,
      `Мяч бросили с высоты $${H0}$ м. После каждого удара он поднимается на $\\frac{1}{${m}}$ предыдущей высоты. Найдите весь путь (м), пройденный мячом до остановки.`,
      `A ball is dropped from $${H0}$ m. After each bounce it rises to $\\frac{1}{${m}}$ of the previous height. Find the total distance (m) it travels until it stops.`,
    ),
    total,
    [(H0 * m) / (m - 1), H0 + H0 / (m - 1), (2 * H0 * m) / (m - 1), 2 * H0],
    [
      T(
        `Pastga: $${H0} + \\frac{${H0}}{${m}} + \\frac{${H0}}{${m * m}} + \\dots = \\frac{${H0}}{1 - \\frac{1}{${m}}} = ${(H0 * m) / (m - 1)}$.`,
        `Вниз: $${H0} + \\frac{${H0}}{${m}} + \\frac{${H0}}{${m * m}} + \\dots = \\frac{${H0}}{1 - \\frac{1}{${m}}} = ${(H0 * m) / (m - 1)}$.`,
        `Down: $${H0} + \\frac{${H0}}{${m}} + \\frac{${H0}}{${m * m}} + \\dots = \\frac{${H0}}{1 - \\frac{1}{${m}}} = ${(H0 * m) / (m - 1)}$.`,
      ),
      T(
        `Yuqoriga: $\\frac{${H0}}{${m}} + \\frac{${H0}}{${m * m}} + \\dots = ${H0 / (m - 1)}$. Jami: $${(H0 * m) / (m - 1)} + ${H0 / (m - 1)} = ${total}$.`,
        `Вверх: $\\frac{${H0}}{${m}} + \\frac{${H0}}{${m * m}} + \\dots = ${H0 / (m - 1)}$. Всего: $${(H0 * m) / (m - 1)} + ${H0 / (m - 1)} = ${total}$.`,
        `Up: $\\frac{${H0}}{${m}} + \\frac{${H0}}{${m * m}} + \\dots = ${H0 / (m - 1)}$. Total: $${(H0 * m) / (m - 1)} + ${H0 / (m - 1)} = ${total}$.`,
      ),
      T(
        `Tuzoq: faqat pastga harakatni hisoblash ($${(H0 * m) / (m - 1)}$).`,
        `Ловушка: учесть только движение вниз ($${(H0 * m) / (m - 1)}$).`,
        `Trap: counting only the downward motion ($${(H0 * m) / (m - 1)}$).`,
      ),
    ],
    H(
      T(
        "Yo'lni pastga va yuqoriga harakatga ajrating.",
        'Разбейте путь на движение вниз и вверх.',
        'Split the path into downward and upward parts.',
      ),
      T(
        'Har biri cheksiz kamayuvchi geometrik progressiya.',
        'Каждая часть — бесконечно убывающая геометрическая прогрессия.',
        'Each part is an infinite decreasing geometric progression.',
      ),
      S(`$\\frac{b_1}{1 - q}$, $q = \\frac{1}{${m}}$`),
    ),
    `S(${H0})/(1 - S(1)/${m}) + (S(${H0})/${m})/(1 - S(1)/${m})`,
    { pos: true },
  );
}

function symSum(r: Rng): Draft {
  for (;;) {
    const n = r.int(7, 25);
    const m = r.int(2, Math.floor(n / 2));
    const k = n + 1 - m;
    if (k === m) continue;
    const X = r.int(-20, 40);
    if ((n * X) % 2) continue;
    const s = (n * X) / 2;
    return mcn(
      T(
        `Arifmetik progressiyada $a_{${m}} + a_{${k}} = ${X}$. Dastlabki $${n}$ ta had yig'indisini toping.`,
        `В арифметической прогрессии $a_{${m}} + a_{${k}} = ${X}$. Найдите сумму первых $${n}$ членов.`,
        `In an arithmetic progression $a_{${m}} + a_{${k}} = ${X}$. Find the sum of the first $${n}$ terms.`,
      ),
      s,
      [n * X, ((n - 1) * X) / 2, s + X, X],
      [
        T(
          `Indekslar yig'indisi $${m} + ${k} = ${n + 1} = 1 + ${n}$, shuning uchun $a_1 + a_{${n}} = a_{${m}} + a_{${k}} = ${X}$.`,
          `Сумма индексов $${m} + ${k} = ${n + 1} = 1 + ${n}$, поэтому $a_1 + a_{${n}} = a_{${m}} + a_{${k}} = ${X}$.`,
          `The indices add up to $${m} + ${k} = ${n + 1} = 1 + ${n}$, so $a_1 + a_{${n}} = a_{${m}} + a_{${k}} = ${X}$.`,
        ),
        S(
          `$S_{${n}} = \\frac{(a_1 + a_{${n}})\\cdot ${n}}{2} = \\frac{${X}\\cdot ${n}}{2} = ${s}$`,
        ),
        T(
          'Vaqtni tejash: $a_1$ va $d$ ni alohida topish shart emas (ular yagona aniqlanmaydi ham).',
          'Экономия времени: искать $a_1$ и $d$ не нужно (они и не определяются однозначно).',
          'Time saver: you need not find $a_1$ and $d$ (they are not even determined uniquely).',
        ),
      ],
      H(
        T(
          "Indekslar yig'indisiga qarang.",
          'Посмотрите на сумму индексов.',
          'Look at the sum of the indices.',
        ),
        S(`$a_m + a_k = a_1 + a_n$, $m + k = n + 1$`),
        S(`$S_{${n}} = \\frac{${X}\\cdot ${n}}{2}$`),
      ),
      `(lambda d: ${n}*((S(${X}) - ${m + k - 2}*d) + (${n} - 1)*d)/2)(S(3))`,
    );
  }
}

const msProgressions: SkillDef = {
  id: 'ms-progressions',
  title: T(
    "Progressiyalar: hadlar, yig'indilar, matnli masalalar",
    'Прогрессии: члены, суммы, текстовые задачи',
    'Progressions: terms, sums and word problems',
  ),
  theory: T(
    "Arifmetik progressiya (AP): $a_n = a_1 + (n - 1)d$, $S_n = \\frac{(a_1 + a_n)n}{2} = \\frac{(2a_1 + (n - 1)d)n}{2}$. Xossalar: $a_n = \\frac{a_{n-1} + a_{n+1}}{2}$; agar $m + k = p + s$ bo'lsa, $a_m + a_k = a_p + a_s$; $a_n = S_n - S_{n-1}$; $d = \\frac{a_k - a_m}{k - m}$. Geometrik progressiya (GP): $b_n = b_1q^{n-1}$, $S_n = \\frac{b_1(q^n - 1)}{q - 1}$ ($q \\ne 1$), $b_n^2 = b_{n-1}b_{n+1}$. Cheksiz kamayuvchi GP ($|q| < 1$): $S = \\frac{b_1}{1 - q}$. Matnli masalalarda «har kuni $d$ ga ko'p» — AP, «har safar $q$ marta» — GP. Misol: $a_3 + a_9 = 20$ bo'lsa, $S_{11} = \\frac{(a_1 + a_{11})\\cdot 11}{2} = \\frac{20\\cdot 11}{2} = 110$, chunki $3 + 9 = 1 + 11$. Tipik xatolar: $n - 1$ o'rniga $n$ olish, ikkiga bo'lishni unutish, $q^2 = 4$ dan faqat $q = 2$ ni olish, sakrayotgan to'p masalasida yuqoriga harakatni unutish.",
    'Арифметическая прогрессия (АП): $a_n = a_1 + (n - 1)d$, $S_n = \\frac{(a_1 + a_n)n}{2} = \\frac{(2a_1 + (n - 1)d)n}{2}$. Свойства: $a_n = \\frac{a_{n-1} + a_{n+1}}{2}$; если $m + k = p + s$, то $a_m + a_k = a_p + a_s$; $a_n = S_n - S_{n-1}$; $d = \\frac{a_k - a_m}{k - m}$. Геометрическая прогрессия (ГП): $b_n = b_1q^{n-1}$, $S_n = \\frac{b_1(q^n - 1)}{q - 1}$ ($q \\ne 1$), $b_n^2 = b_{n-1}b_{n+1}$. Бесконечно убывающая ГП ($|q| < 1$): $S = \\frac{b_1}{1 - q}$. В текстовых задачах «каждый день на $d$ больше» — АП, «каждый раз в $q$ раз» — ГП. Пример: если $a_3 + a_9 = 20$, то $S_{11} = \\frac{(a_1 + a_{11})\\cdot 11}{2} = \\frac{20\\cdot 11}{2} = 110$, так как $3 + 9 = 1 + 11$. Типичные ошибки: $n$ вместо $n - 1$, забытое деление на 2, из $q^2 = 4$ взять только $q = 2$, забыть движение вверх в задаче о прыгающем мяче.',
    'Arithmetic progression (AP): $a_n = a_1 + (n - 1)d$, $S_n = \\frac{(a_1 + a_n)n}{2} = \\frac{(2a_1 + (n - 1)d)n}{2}$. Properties: $a_n = \\frac{a_{n-1} + a_{n+1}}{2}$; if $m + k = p + s$ then $a_m + a_k = a_p + a_s$; $a_n = S_n - S_{n-1}$; $d = \\frac{a_k - a_m}{k - m}$. Geometric progression (GP): $b_n = b_1q^{n-1}$, $S_n = \\frac{b_1(q^n - 1)}{q - 1}$ ($q \\ne 1$), $b_n^2 = b_{n-1}b_{n+1}$. Infinite decreasing GP ($|q| < 1$): $S = \\frac{b_1}{1 - q}$. In word problems "each day $d$ more" is an AP, "each time $q$ times as much" is a GP. Example: if $a_3 + a_9 = 20$ then $S_{11} = \\frac{(a_1 + a_{11})\\cdot 11}{2} = \\frac{20\\cdot 11}{2} = 110$, because $3 + 9 = 1 + 11$. Typical mistakes: $n$ instead of $n - 1$, forgetting to divide by 2, taking only $q = 2$ from $q^2 = 4$, forgetting the upward motion in the bouncing-ball problem.',
  ),
  perLevel: BANK,
  templates: {
    easy: kinds(apTerm, gpTerm, apDiff, apSumEnds),
    medium: kinds(apFind, gpSum, gpRatio, apDay, multiplesSum),
    hard: kinds(infiniteGp, apFromSn, apParam, bounce, symSum),
  },
};

export const nationalWordSkills: SkillDef[] = [msWord, msProgressions];
