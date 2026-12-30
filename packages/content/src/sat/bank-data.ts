/** SAT Problem-Solving and Data Analysis: additional task kinds (see SkillDef.extra). */
import {
  H,
  O,
  S,
  T,
  TL,
  chart,
  concept,
  dcm,
  dot,
  frac,
  fracPlain,
  gcd,
  mc,
  mcf,
  mcn,
  nL,
  num,
  seg,
  txt,
  withFig,
  type Draft,
  type Extra,
  type FigureItem,
  type Rng,
} from './kit';
import type { Localized } from '../schema';

const round = (v: number, k = 2) => Math.round(v * 10 ** k) / 10 ** k;
/** decimal inside math text, per language */
const D = (f: (d: (v: number) => string) => string): Localized => TL((l) => f((v) => dcm(v, l)));
/** exact Python literal of a decimal */
const py = (v: number) => {
  const n = Math.round(v * 1000);
  return n % 1000 === 0 ? String(n / 1000) : `Rational(${n}, 1000)`;
};
const sum = (a: number[]) => a.reduce((s, x) => s + x, 0);
const med = (a: number[]) => {
  const s = [...a].sort((x, y) => x - y);
  const m = s.length >> 1;
  return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
};

// ───────────────────────────── ratios, rates, units ─────────────────────────────

function ratioValue(r: Rng): Draft {
  const a = r.int(2, 9);
  const b = r.int(2, 11);
  const k = r.int(3, 14);
  if (a === b || gcd(a, b) > 1) return ratioValue(r);
  return num(
    T(
      `$x$ ning $y$ ga nisbati ${a} ning ${b} ga nisbatiga teng. $x = ${a * k}$ bo'lsa, $y$ nechaga teng?`,
      `Отношение $x$ к $y$ равно отношению ${a} к ${b}. Если $x = ${a * k}$, чему равен $y$?`,
      `The ratio of $x$ to $y$ is equivalent to the ratio of ${a} to ${b}. If $x = ${a * k}$, what is the value of $y$?`,
    ),
    b * k,
    [
      S(`$\\frac{${a * k}}{y} = \\frac{${a}}{${b}}$`),
      S(`$y = \\frac{${b}\\cdot ${a * k}}{${a}} = ${b * k}$`),
    ],
    H(
      T(`Proporsiya tuzing.`, `Составьте пропорцию.`, `Set up a proportion.`),
      S(`$\\frac{x}{y} = \\frac{${a}}{${b}}$`),
      T(
        `${a} ni ${k} ga ko'paytirsak ${a * k}. ${b} ni ham shunga ko'paytiring.`,
        `${a} умножили на ${k} и получили ${a * k}. Умножьте на столько же ${b}.`,
        `${a} was multiplied by ${k} to get ${a * k}. Multiply ${b} by the same number.`,
      ),
    ),
    `solve(Rational(${a}, ${b}) - ${a * k}/y, y)[0]`,
  );
}

function density(r: Rng): Draft {
  const ro = r.pick([2.5, 2.7, 0.8, 1.2, 4.5, 7.8, 8.9, 0.6]);
  const [a, b, c] = [r.int(2, 9), r.int(2, 9), r.int(2, 10)];
  const v = a * b * c;
  return num(
    TL(
      (l) =>
        ({
          uz: `Bir jinsli to'g'ri burchakli prizmaning o'lchamlari ${a} sm, ${b} sm va ${c} sm. Materialning zichligi har kub santimetrga $${dcm(ro, 'uz')}$ gramm. Prizmaning massasi necha gramm?`,
          ru: `Однородная прямоугольная призма имеет размеры ${a} см, ${b} см и ${c} см. Плотность материала $${dcm(ro, 'ru')}$ грамма на кубический сантиметр. Какова масса призмы в граммах?`,
          en: `A solid rectangular prism measures ${a} centimeters by ${b} centimeters by ${c} centimeters. The prism is made of a material with a density of $${dcm(ro, 'en')}$ grams per cubic centimeter. What is the mass, in grams, of the prism?`,
        })[l],
    ),
    round(ro * v),
    [
      S(`$V = ${a}\\cdot ${b}\\cdot ${c} = ${v}$`),
      D((d) => `$m = ${d(ro)}\\cdot ${v} = ${d(round(ro * v))}$`),
    ],
    H(
      T(
        `Zichlik birligi amalni aytib turibdi: gramm bo'lingan kub santimetr.`,
        `Единица плотности подсказывает действие: граммы делить на кубические сантиметры.`,
        `The unit of density tells you the operation: grams divided by cubic centimeters.`,
      ),
      T(`Avval hajmni toping.`, `Сначала найдите объём.`, `Find the volume first.`),
      T(`Massa = zichlik × hajm.`, `Масса = плотность × объём.`, `Mass = density × volume.`),
    ),
    `${py(ro)}*${v}`,
  );
}

function twoUnits(r: Rng): Draft {
  const q = r.int(1, 12);
  const alt = r.pick([
    {
      f: 4,
      uz: ['gallon', 'kvarta'],
      ru: ['галлонов', 'кварт'],
      en: ['gallons', 'quarts', '1 gallon = 4 quarts'],
    },
    {
      f: 8,
      uz: ['gallon', 'pinta'],
      ru: ['галлонов', 'пинт'],
      en: ['gallons', 'pints', '1 gallon = 8 pints'],
    },
  ]);
  const G = (q * 60) / alt.f;
  if (!Number.isInteger(G * 2) || q < 2) return twoUnits(r);
  const L = (l: 'uz' | 'ru' | 'en') => dcm(G, l);
  return num(
    T(
      `Nasos daqiqasiga $${L('uz')}$ ${alt.uz[0]} suv haydaydi. Bu sekundiga necha ${alt.uz[1]}? (1 gallon = ${alt.f} ${alt.uz[1]})`,
      `Насос перекачивает $${L('ru')}$ ${alt.ru[0]} воды в минуту. Сколько это ${alt.ru[1]} в секунду? (1 галлон = ${alt.f} ${alt.ru[1]})`,
      `A pump moves water at a rate of $${L('en')}$ ${alt.en[0]} per minute. What is this rate, in ${alt.en[1]} per second? (${alt.en[2]})`,
    ),
    q,
    [
      D((d) => `$${d(G)}\\cdot ${alt.f} = ${d(G * alt.f)}$`),
      S(`$\\frac{${G * alt.f}}{60} = ${q}$`),
    ],
    H(
      T(
        `Ikkita birlik almashadi: hajm va vaqt.`,
        `Меняются две единицы: объём и время.`,
        `Two units change: volume and time.`,
      ),
      T(
        `Avval hajmni ${alt.f} ga ko'paytiring.`,
        `Сначала умножьте объём на ${alt.f}.`,
        `First multiply the volume by ${alt.f}.`,
      ),
      T(
        `1 daqiqa = 60 sekund: natijani 60 ga bo'ling.`,
        `1 минута = 60 секунд: разделите на 60.`,
        `1 minute = 60 seconds, so divide by 60.`,
      ),
    ),
    `${py(G)}*${alt.f}/60`,
  );
}

function printers(r: Rng): Draft {
  const rate = r.int(6, 15);
  const n1 = r.int(2, 5);
  const t1 = r.int(4, 10);
  const n2 = n1 + r.int(1, 4);
  const t2 = r.int(3, 12);
  if (t1 === t2) return printers(r);
  return num(
    T(
      `${n1} ta bir xil printer ${t1} daqiqada ${rate * n1 * t1} bet chop etadi. Shu tezlikda ${n2} ta shunday printer ${t2} daqiqada necha bet chop etadi?`,
      `${n1} одинаковых принтера за ${t1} минут печатают ${rate * n1 * t1} страниц. Сколько страниц с той же скоростью напечатают ${n2} таких принтеров за ${t2} минут?`,
      `Working at the same constant rate, ${n1} identical printers print ${rate * n1 * t1} pages in ${t1} minutes. At this rate, how many pages can ${n2} of these printers print in ${t2} minutes?`,
    ),
    rate * n2 * t2,
    [
      T(
        `Bitta printer bir daqiqada: $\\frac{${rate * n1 * t1}}{${n1}\\cdot ${t1}} = ${rate}$ bet.`,
        `Один принтер за минуту: $\\frac{${rate * n1 * t1}}{${n1}\\cdot ${t1}} = ${rate}$ страниц.`,
        `One printer in one minute: $\\frac{${rate * n1 * t1}}{${n1}\\cdot ${t1}} = ${rate}$ pages.`,
      ),
      S(`$${rate}\\cdot ${n2}\\cdot ${t2} = ${rate * n2 * t2}$`),
    ],
    H(
      T(
        `Bitta printerning bir daqiqadagi ishini toping.`,
        `Найдите работу одного принтера за минуту.`,
        `Find what one printer does in one minute.`,
      ),
      S(`$\\frac{${rate * n1 * t1}}{${n1}\\cdot ${t1}}$`),
      T(
        `Keyin printerlar soni va vaqtga ko'paytiring.`,
        `Затем умножьте на число принтеров и время.`,
        `Then multiply by the number of printers and the time.`,
      ),
    ),
    `Rational(${rate * n1 * t1}, ${n1 * t1})*${n2 * t2}`,
  );
}

function areaUnits(r: Rng): Draft {
  const u = r.pick([
    {
      k: 3,
      uz: ['yard', 'fut'],
      ru: ['ярдов', 'футов', 'ярд', 'фута'],
      en: ['yards', 'feet', 'yard'],
    },
    {
      k: 12,
      uz: ['fut', 'dyuym'],
      ru: ['футов', 'дюймов', 'фут', 'дюймов'],
      en: ['feet', 'inches', 'foot'],
    },
    {
      k: 100,
      uz: ['metr', 'santimetr'],
      ru: ['метров', 'сантиметров', 'метр', 'сантиметров'],
      en: ['meters', 'centimeters', 'meter'],
    },
  ]);
  const a = r.int(2, 40);
  return num(
    T(
      `Gilamning yuzi ${a} kvadrat ${u.uz[0]}. Bu necha kvadrat ${u.uz[1]}? (1 ${u.uz[0]} = ${u.k} ${u.uz[1]})`,
      `Площадь ковра равна ${a} квадратных ${u.ru[0]}. Сколько это квадратных ${u.ru[1]}? (1 ${u.ru[2]} = ${u.k} ${u.ru[3]})`,
      `A rug has an area of ${a} square ${u.en[0]}. What is the area, in square ${u.en[1]}, of the rug? (1 ${u.en[2]} = ${u.k} ${u.en[1]})`,
    ),
    a * u.k * u.k,
    [
      T(
        `1 kvadrat ${u.uz[0]} $= ${u.k}^2 = ${u.k * u.k}$ kvadrat ${u.uz[1]}.`,
        `В одном квадратном «${u.ru[2]}» $${u.k}^2 = ${u.k * u.k}$ меньших квадратных единиц.`,
        `One square ${u.en[2]} equals $${u.k}^2 = ${u.k * u.k}$ square ${u.en[1]}.`,
      ),
      S(`$${a}\\cdot ${u.k * u.k} = ${a * u.k * u.k}$`),
    ],
    H(
      T(
        `Yuza birligi almashayapti, uzunlik emas.`,
        `Переводится площадь, а не длина.`,
        `You are converting an area, not a length.`,
      ),
      T(
        `Tomoni 1 ${u.uz[0]} bo'lgan kvadratga nechta kichik kvadrat sig'adi?`,
        `Сколько маленьких квадратов в квадрате со стороной 1 ${u.ru[2]}?`,
        `How many small squares fit in a square with a side of 1 ${u.en[2]}?`,
      ),
      S(`$${u.k}\\cdot ${u.k}$`),
    ),
    `${a}*${u.k}**2`,
  );
}

function ratioChain(r: Rng): Draft {
  const p = r.int(2, 9);
  const k = r.int(2, 30);
  const m = r.int(2, 12);
  // x/y = p ; kx/(ny) = p·(k/n) ... given = m → n = kp/m
  const n = (k * p) / m;
  if (k === m || n === 1 || Math.abs(n * 4 - Math.round(n * 4)) > 1e-9 || p === m)
    return ratioChain(r);
  const g = gcd(k * p, m);
  return num(
    T(
      `$\\frac{x}{y} = ${p}$ va $\\frac{${k}x}{ny} = ${m}$ bo'lsa, $n$ ning qiymati nechaga teng?`,
      `Если $\\frac{x}{y} = ${p}$ и $\\frac{${k}x}{ny} = ${m}$, чему равно $n$?`,
      `If $\\frac{x}{y} = ${p}$ and $\\frac{${k}x}{ny} = ${m}$, what is the value of $n$?`,
    ),
    n,
    [
      S(`$\\frac{${k}x}{ny} = \\frac{${k}}{n}\\cdot \\frac{x}{y} = \\frac{${k}\\cdot ${p}}{n}$`),
      S(`$\\frac{${k * p}}{n} = ${m} \\Rightarrow n = ${g === m ? n : frac(k * p, m)}$`),
    ],
    H(
      T(
        `Ikkinchi kasr ichida $\\frac{x}{y}$ ni ajratib oling.`,
        `Выделите во второй дроби $\\frac{x}{y}$.`,
        `Pull $\\frac{x}{y}$ out of the second fraction.`,
      ),
      S(`$\\frac{${k}}{n}\\cdot ${p} = ${m}$`),
      T(`Bundan $n$ ni toping.`, `Отсюда найдите $n$.`, `Solve this for $n$.`),
    ),
    `solve(${k * p}/n - ${m}, n)[0]`,
    fracPlain(k * p, m),
  );
}

// ───────────────────────────── percentages ─────────────────────────────

function whatPercent(r: Rng): Draft {
  const p = r.int(3, 19) * 5;
  const N = r.int(2, 30) * 20;
  const k = (p * N) / 100;
  const s = r.pick([
    [
      "Maktabdagi {N} o'quvchidan {k} tasi avtobusda keladi",
      'Из {N} учеников школы {k} приезжают на автобусе',
      'Of the {N} students at a school, {k} ride the bus to school',
      "O'quvchilarning necha foizi avtobusda keladi",
      'Какой процент учеников приезжает на автобусе',
      'What percentage of the students ride the bus to school',
    ],
    [
      'Kutubxonadagi {N} kitobdan {k} tasi badiiy asar',
      'Из {N} книг библиотеки {k} — художественные',
      'Of the {N} books on a shelf, {k} are novels',
      'Kitoblarning necha foizi badiiy asar',
      'Какой процент книг — художественные',
      'What percentage of the books on the shelf are novels',
    ],
    [
      'Tekshirilgan {N} detaldan {k} tasi yaroqli chiqdi',
      'Из {N} проверенных деталей {k} оказались годными',
      'Of the {N} parts inspected at a factory, {k} passed inspection',
      'Detallarning necha foizi yaroqli',
      'Какой процент деталей годен',
      'What percentage of the parts passed inspection',
    ],
  ]);
  const f = (t: string) => t.replace('{N}', String(N)).replace('{k}', String(k));
  return num(
    T(`${f(s[0]!)}. ${s[3]}?`, `${f(s[1]!)}. ${s[4]}?`, `${f(s[2]!)}. ${s[5]}?`),
    p,
    [S(`$\\frac{${k}}{${N}}\\cdot 100\\% = ${p}\\%$`)],
    H(
      T(
        `Butun qancha, qism qancha?`,
        `Где целое, а где часть?`,
        `Which number is the whole and which is the part?`,
      ),
      T(`Qismni butunga bo'ling.`, `Разделите часть на целое.`, `Divide the part by the whole.`),
      S(`$\\frac{${k}}{${N}}\\cdot 100$`),
    ),
    `Rational(${k}, ${N})*100`,
  );
}

function percentChange(r: Rng): Draft {
  const a = r.int(2, 30) * 20;
  const p = r.int(2, 18) * 5;
  const up = r.int(0, 1) === 0;
  const b = a * (1 + ((up ? 1 : -1) * p) / 100);
  if (!Number.isInteger(b)) return percentChange(r);
  const wrong = round((Math.abs(b - a) / b) * 100, 0);
  return mcn(
    T(
      `Do'konda yanvarda ${a} ta, fevralda ${b} ta kitob sotildi. Sotuv yanvardan fevralga necha foizga ${up ? 'oshgan' : 'kamaygan'}?`,
      `В январе магазин продал ${a} книг, в феврале — ${b}. На сколько процентов продажи ${up ? 'выросли' : 'снизились'} с января по февраль?`,
      `A store sold ${a} books in January and ${b} books in February. What is the percent ${up ? 'increase' : 'decrease'} in the number of books sold from January to February?`,
    ),
    p,
    [wrong, Math.abs(b - a), 100 - p, (b / a) * 100],
    [
      S(`$${Math.max(a, b)} - ${Math.min(a, b)} = ${Math.abs(b - a)}$`),
      S(`$\\frac{${Math.abs(b - a)}}{${a}}\\cdot 100\\% = ${p}\\%$`),
    ],
    H(
      T(
        `O'zgarish dastlabki qiymatga nisbatan hisoblanadi.`,
        `Изменение считают относительно начального значения.`,
        `Percent change is measured relative to the original value.`,
      ),
      T(
        `Dastlabki qiymat — yanvardagi son.`,
        `Начальное значение — январское.`,
        `The original value is the January number.`,
      ),
      S(`$\\frac{${Math.abs(b - a)}}{${a}}\\cdot 100$`),
    ),
    `Rational(${Math.abs(b - a)}, ${a})*100`,
    { pos: true, show: (v) => `$${v}\\%$` },
  );
}

function percentGreater(r: Rng): Draft {
  const p = r.pick([110, 120, 130, 140, 150, 160, 170, 180, 220, 240, 250]);
  const b = r.int(2, 30) * 10;
  const a = (b * (100 + p)) / 100;
  return num(
    T(
      `$a$ son ${b} dan ${p}% ga katta. $a$ ning qiymati nechaga teng?`,
      `Число $a$ на ${p}% больше ${b}. Чему равно $a$?`,
      `The number $a$ is ${p}% greater than ${b}. What is the value of $a$?`,
    ),
    a,
    [
      T(
        `«${p}% ga katta» — sonning o'zi (100%) va yana ${p}%: jami ${100 + p}%.`,
        `«На ${p}% больше» — само число (100%) и ещё ${p}%: всего ${100 + p}%.`,
        `"${p}% greater than" means the number itself (100%) plus another ${p}%: ${100 + p}% in total.`,
      ),
      D((d) => `$a = ${d((100 + p) / 100)}\\cdot ${b} = ${d(a)}$`),
    ],
    H(
      T(
        `«${p}% greater than» va «${p}% of» — ikki xil narsa.`,
        `«${p}% greater than» и «${p}% of» — разные вещи.`,
        `"${p}% greater than" and "${p}% of" are different things.`,
      ),
      T(
        `Sonning o'zi 100%, ustiga ${p}% qo'shiladi.`,
        `Само число — 100%, к нему прибавляют ${p}%.`,
        `The number itself is 100%; add ${p}% to it.`,
      ),
      S(`$a = \\frac{${100 + p}}{100}\\cdot ${b}$`),
    ),
    `Rational(${100 + p}, 100)*${b}`,
  );
}

function percentOfPercent(r: Rng): Draft {
  const p = r.int(2, 9) * 10;
  const q = r.int(11, 24) * 10;
  const k = (p * q) / 10000;
  if (k === 1) return percentOfPercent(r);
  return mcn(
    T(
      `Musbat $x$ son $y$ ning ${q}% iga, $y$ esa $z$ ning ${p}% iga teng. $x$ son $z$ ning necha foizini tashkil qiladi?`,
      `Положительное число $x$ составляет ${q}% от $y$, а $y$ — ${p}% от $z$. Сколько процентов от $z$ составляет $x$?`,
      `The positive number $x$ is ${q}% of $y$, and $y$ is ${p}% of $z$. What percentage of $z$ is $x$?`,
    ),
    round(k * 100),
    [q - p, q + p, round((q / p) * 100, 0), round(k * 1000), p],
    [
      D((d) => `$x = ${d(q / 100)}y$, $y = ${d(p / 100)}z$`),
      D((d) => `$x = ${d(q / 100)}\\cdot ${d(p / 100)}z = ${d(round(k, 4))}z$`),
      D((d) => `$${d(round(k, 4))}\\cdot 100\\% = ${d(round(k * 100))}\\%$`),
    ],
    H(
      T(
        `Foizlarni o'nli kasrga aylantiring.`,
        `Переведите проценты в десятичные дроби.`,
        `Turn the percentages into decimals.`,
      ),
      T(
        `$y$ o'rniga uning $z$ orqali ifodasini qo'ying.`,
        `Вместо $y$ подставьте его выражение через $z$.`,
        `Replace $y$ with its expression in terms of $z$.`,
      ),
      D((d) => `$${d(q / 100)}\\cdot ${d(p / 100)}$`),
    ),
    `Rational(${q}, 100)*Rational(${p}, 100)*100`,
    { pos: true, show: (v) => `$${v}\\%$` },
  );
}

function netPercent(r: Rng): Draft {
  const p = r.int(2, 8) * 10;
  const q = r.int(1, 6) * 10;
  const f = ((100 + p) * (100 - q)) / 100;
  if (f <= 100 || p === q) return netPercent(r);
  return num(
    T(
      `Aksiyaning narxi birinchi yili ${p}% ga oshdi, ikkinchi yili ${q}% ga kamaydi. Ikki yil ichida narx jami necha foizga oshgan?`,
      `Цена акции за первый год выросла на ${p}%, а за второй снизилась на ${q}%. На сколько процентов цена выросла за два года?`,
      `The price of a stock increased by ${p}% during the first year and then decreased by ${q}% during the second year. By what percentage did the price increase over the entire two-year period?`,
    ),
    round(f - 100),
    [
      D((d) => `$${d((100 + p) / 100)}\\cdot ${d((100 - q) / 100)} = ${d(round(f / 100, 4))}$`),
      T(
        `Dastlabki narxning $${nL(round(f)).uz}\\%$ i qoldi, ya'ni $${nL(round(f - 100)).uz}\\%$ ga oshgan.`,
        `Это $${nL(round(f)).ru}\\%$ начальной цены, рост на $${nL(round(f - 100)).ru}\\%$.`,
        `That is $${nL(round(f)).en}\\%$ of the original price, an increase of $${nL(round(f - 100)).en}\\%$.`,
      ),
    ],
    H(
      T(
        `Foizlarni qo'shib-ayirib bo'lmaydi: ikkinchi foiz yangi narxdan olinadi.`,
        `Проценты нельзя складывать: второй процент берётся от новой цены.`,
        `Do not add or subtract the percentages: the second one is taken from the new price.`,
      ),
      T(
        `Boshlang'ich narxni 100 deb oling.`,
        `Примите начальную цену за 100.`,
        `Let the original price be 100.`,
      ),
      D((d) => `$100\\cdot ${d((100 + p) / 100)}\\cdot ${d((100 - q) / 100)}$`),
    ),
    `100*Rational(${100 + p}, 100)*Rational(${100 - q}, 100) - 100`,
  );
}

function reversePercent(r: Rng): Draft {
  const x = r.int(4, 40) * 10;
  const d1 = r.pick([10, 20, 25, 30, 40, 50]);
  const t = r.pick([5, 6, 8, 10]);
  const v = (x * (100 - d1) * (100 + t)) / 10000;
  if (Math.abs(v * 100 - Math.round(v * 100)) > 1e-9) return reversePercent(r);
  const L = (l: 'uz' | 'ru' | 'en') =>
    l === 'en'
      ? v.toFixed(2).replace('.00', '')
      : v.toFixed(2).replace('.00', '').replace('.', ',');
  return num(
    T(
      `Kurtkaning narxi ${d1}% ga tushirildi, keyin tushirilgan narxga ${t}% soliq qo'shildi. Xaridor jami ${L('uz')} dollar to'ladi. Kurtkaning chegirmagacha bo'lgan narxi necha dollar edi?`,
      `Цену куртки снизили на ${d1}%, а затем к сниженной цене прибавили налог ${t}%. Покупатель заплатил ${L('ru')} доллара. Сколько долларов стоила куртка до скидки?`,
      `The price of a jacket was discounted by ${d1}%, and ${t === 8 ? 'an' : 'a'} ${t}% sales tax was then added to the discounted price. A customer paid a total of ${L('en')} dollars. What was the price, in dollars, of the jacket before the discount?`,
    ),
    x,
    [
      D((d) => `$${d((100 - d1) / 100)}\\cdot ${d((100 + t) / 100)}\\cdot x = ${d(v)}$`),
      D(
        (d) =>
          `$${d(round(((100 - d1) * (100 + t)) / 10000, 4))}x = ${d(v)} \\Rightarrow x = ${x}$`,
      ),
    ],
    H(
      T(
        `Boshlang'ich narxni $x$ deb belgilang va ikki o'zgarishni ketma-ket yozing.`,
        `Обозначьте начальную цену $x$ и запишите два изменения подряд.`,
        `Call the original price $x$ and apply the two changes in order.`,
      ),
      D((d) => `$x\\cdot ${d((100 - d1) / 100)}\\cdot ${d((100 + t) / 100)}$`),
      T(
        `Jami to'lovni ikki ko'paytuvchi ko'paytmasiga bo'ling.`,
        `Разделите оплату на произведение двух множителей.`,
        `Divide the total by the product of the two factors.`,
      ),
    ),
    `solve(x*Rational(${100 - d1}, 100)*Rational(${100 + t}, 100) - ${py(v)}, x)[0]`,
  );
}

// ───────────────────────────── one-variable data ─────────────────────────────

function freqTable(xs: number[], fs: number[], a: Localized, b: Localized): Localized {
  return TL(
    (l) =>
      `$\\begin{array}{l|${'c'.repeat(xs.length)}} \\text{${a[l]}} & ${xs.join(' & ')} \\\\ \\hline \\text{${b[l]}} & ${fs.join(' & ')} \\end{array}$`,
  );
}

function freqMean(r: Rng): Draft {
  const xs = [0, 1, 2, 3, 4];
  const fs = xs.map(() => r.int(1, 9));
  const n = sum(fs);
  const s = sum(xs.map((x, i) => x * fs[i]!));
  const m = s / n;
  if (Math.abs(m * 20 - Math.round(m * 20)) > 1e-9 || Number.isInteger(m)) return freqMean(r);
  const t = freqTable(
    xs,
    fs,
    T('Uy hayvonlari soni', 'Число питомцев', 'Number of pets'),
    T('Oilalar soni', 'Число семей', 'Number of households'),
  );
  return num(
    T(
      `Jadvalda ${n} ta oiladagi uy hayvonlari soni berilgan. ${t.uz} Bir oilaga o'rtacha nechta uy hayvoni to'g'ri keladi?`,
      `В таблице дано число домашних питомцев в ${n} семьях. ${t.ru} Каково среднее число питомцев на семью?`,
      `The table shows the distribution of the number of pets in ${n} households. ${t.en} What is the mean number of pets per household?`,
    ),
    m,
    [
      S(`$${xs.map((x, i) => `${x}\\cdot ${fs[i]}`).join(' + ')} = ${s}$`),
      TL((l) => `$\\frac{${s}}{${n}} = ${dcm(m, l)}$`),
    ],
    H(
      T(
        `Jadvalning pastki qatori — har bir son necha marta uchrashi.`,
        `Нижняя строка показывает, сколько раз встречается каждое значение.`,
        `The bottom row tells how many times each value occurs.`,
      ),
      T(
        `Hayvonlarning umumiy sonini toping, keyin oilalar soniga bo'ling.`,
        `Найдите общее число питомцев и разделите на число семей.`,
        `Find the total number of pets, then divide by the number of households.`,
      ),
      S(`$\\frac{${s}}{${n}}$`),
    ),
    `Rational(${xs.map((x, i) => `${x}*${fs[i]}`).join(' + ')}, ${fs.join(' + ')})`,
  );
}

function freqMedian(r: Rng): Draft {
  const a = r.int(1, 5);
  const xs = [0, 1, 2, 3, 4].map((k) => k + a);
  const fs = xs.map(() => r.int(1, 7));
  const n = sum(fs);
  const all = xs.flatMap((x, i) => Array<number>(fs[i]!).fill(x));
  const m = med(all);
  if (n % 2 === 0 || m === xs[2]) return freqMedian(r);
  const t = freqTable(
    xs,
    fs,
    T('Ball', 'Балл', 'Score'),
    T("O'quvchilar soni", 'Число учеников', 'Number of students'),
  );
  const pos = (n + 1) / 2;
  return mcn(
    T(
      `Jadvalda ${n} o'quvchining testdagi ballari berilgan. ${t.uz} Ballarning medianasi nechaga teng?`,
      `В таблице даны баллы ${n} учеников за тест. ${t.ru} Чему равна медиана баллов?`,
      `The table shows the scores of ${n} students on a quiz. ${t.en} What is the median score?`,
    ),
    m,
    [xs[2]!, fs[2]!, xs[4]!, xs[0]!],
    [
      T(
        `${n} ta qiymatning o'rtasi — ${pos}-o'rindagisi.`,
        `Среди ${n} значений среднее стоит на месте ${pos}.`,
        `With ${n} values, the median is the value in position ${pos}.`,
      ),
      T(
        `Chapdan sanaymiz: ${pos}-o'rinda $${m}$ turibdi.`,
        `Считаем слева: на месте ${pos} стоит $${m}$.`,
        `Counting from the lowest score, position ${pos} is $${m}$.`,
      ),
    ],
    H(
      T(
        `Mediana — ballar qatorining o'rtasi emas, o'quvchilar qatorining o'rtasi.`,
        `Медиана — середина списка учеников, а не списка баллов.`,
        `The median is the middle of the list of students, not of the list of scores.`,
      ),
      S(`$\\frac{${n} + 1}{2} = ${pos}$`),
      T(
        `O'quvchilar sonini chapdan boshlab qo'shib boring.`,
        `Складывайте количества слева направо.`,
        `Add the numbers of students from left to right.`,
      ),
    ),
    `median([${all.join(', ')}])`,
  );
}

function boxItems(five: number[], y: number, s?: string): FigureItem[] {
  const [a, q1, m, q3, b] = five as [number, number, number, number, number];
  const h = 0.7;
  return [
    seg([a, y], [q1, y]),
    seg([q3, y], [b, y]),
    seg([a, y - 0.35], [a, y + 0.35]),
    seg([b, y - 0.35], [b, y + 0.35]),
    {
      t: 'poly',
      p: [
        [q1, y - h],
        [q3, y - h],
        [q3, y + h],
        [q1, y + h],
      ],
      shade: true,
    },
    seg([m, y - h], [m, y + h], { bold: true }),
    ...(s ? [txt([-0.6, y], s, 'w')] : []),
  ];
}
/** number line under box plots: data d are drawn at (d − from)/step */
function numberLine(from: number, step: number, n: number, y = 0): FigureItem[] {
  const it: FigureItem[] = [seg([-0.3, y], [n + 0.3, y])];
  for (let k = 0; k <= n; k++)
    it.push(seg([k, y - 0.15], [k, y + 0.15]), txt([k, y - 0.15], String(from + k * step), 's'));
  return it;
}

function boxPlot(r: Rng): Draft {
  const step = r.pick([2, 5, 10]);
  const from = r.int(0, 6) * step;
  const k = [r.int(0, 1), 0, 0, 0, 0];
  k[1] = k[0]! + r.int(1, 3);
  k[2] = k[1]! + r.int(1, 2);
  k[3] = k[2]! + r.int(1, 3);
  k[4] = k[3]! + r.int(1, 3);
  const five = k.map((x) => from + x * step);
  const n = Math.max(k[4]! + 1, 8);
  const ask = r.pick(['median', 'range', 'iqr'] as const);
  const v =
    ask === 'median' ? five[2]! : ask === 'range' ? five[4]! - five[0]! : five[3]! - five[1]!;
  const N = {
    median: ['medianasi', 'медиана', 'median'],
    range: ['qulochi (range)', 'размах', 'range'],
    iqr: [
      'kvartillararo kengligi (interquartile range)',
      'межквартильный размах',
      'interquartile range',
    ],
  }[ask];
  const obj = r.pick([
    [
      'maktab jamoasidagi yuguruvchilarning haftalik masofasi (km)',
      'недельную дистанцию бегунов школьной команды (км)',
      'the distances, in kilometers, run in one week by the members of a school track team',
    ],
    [
      "bir sinf o'quvchilarining test natijalari",
      'результаты теста одного класса',
      'the test scores of the students in a class',
    ],
    [
      'parkdagi daraxtlarning yoshi (yil)',
      'возраст деревьев в парке (лет)',
      'the ages, in years, of the trees in a park',
    ],
  ]);
  return withFig(
    num(
      T(
        `Quti-mo'ylov diagrammasi (box plot) ${obj[0]}ni ko'rsatadi. Ma'lumotlarning ${N[0]} nechaga teng?`,
        `Диаграмма «ящик с усами» показывает ${obj[1]}. Чему ${ask === 'median' ? 'равна' : 'равен'} ${N[1]} данных?`,
        `The box plot summarizes ${obj[2]}. What is the ${N[2]} of the data set?`,
      ),
      v,
      [
        T(
          `Diagrammadan: eng kichik ${five[0]}, birinchi kvartil ${five[1]}, mediana ${five[2]}, uchinchi kvartil ${five[3]}, eng katta ${five[4]}.`,
          `По диаграмме: минимум ${five[0]}, первый квартиль ${five[1]}, медиана ${five[2]}, третий квартиль ${five[3]}, максимум ${five[4]}.`,
          `From the plot: minimum ${five[0]}, first quartile ${five[1]}, median ${five[2]}, third quartile ${five[3]}, maximum ${five[4]}.`,
        ),
        ask === 'median'
          ? T(
              `Quti ichidagi chiziq — mediana: $${v}$.`,
              `Линия внутри ящика — медиана: $${v}$.`,
              `The line inside the box is the median: $${v}$.`,
            )
          : ask === 'range'
            ? S(`$${five[4]} - ${five[0]} = ${v}$`)
            : S(`$${five[3]} - ${five[1]} = ${v}$`),
      ],
      H(
        T(
          `Diagrammada beshta belgi bor: eng kichik, birinchi kvartil, mediana, uchinchi kvartil, eng katta.`,
          `На диаграмме пять отметок: минимум, первый квартиль, медиана, третий квартиль, максимум.`,
          `A box plot has five marks: minimum, first quartile, median, third quartile, maximum.`,
        ),
        ask === 'median'
          ? T(
              `Mediana — quti ichidagi vertikal chiziq.`,
              `Медиана — вертикальная линия внутри ящика.`,
              `The median is the vertical line inside the box.`,
            )
          : ask === 'range'
            ? T(
                `Range — eng katta va eng kichik qiymat ayirmasi.`,
                `Размах — разность максимума и минимума.`,
                `The range is the maximum minus the minimum.`,
              )
            : T(
                `Interquartile range — qutining uzunligi.`,
                `Межквартильный размах — длина ящика.`,
                `The interquartile range is the length of the box.`,
              ),
        T(
          `Son o'qida bitta bo'linma ${step} ga teng.`,
          `Одно деление числовой оси равно ${step}.`,
          `Each interval on the number line is ${step}.`,
        ),
      ),
      ask === 'median'
        ? `median([${five.join(', ')}])`
        : ask === 'range'
          ? `max([${five.join(', ')}]) - min([${five.join(', ')}])`
          : `${five[3]} - ${five[1]}`,
    ),
    T(
      `Quti-mo'ylov diagrammasi: ${five.join(', ')}`,
      `Ящик с усами: ${five.join(', ')}`,
      `Box plot with minimum ${five[0]}, first quartile ${five[1]}, median ${five[2]}, third quartile ${five[3]}, maximum ${five[4]}`,
    ),
    [...numberLine(from, step, n), ...boxItems(k, 1.6)],
    340,
  );
}

function dotPlotSD(r: Rng): Draft {
  const narrow = [1, 2, 4 + r.int(0, 2), 2, 1];
  const wide = [3 + r.int(0, 2), 2, 1, 2, 0];
  wide[4] = wide[0]!;
  narrow[4] = narrow[0]!;
  const from = r.int(1, 12);
  const first = r.int(0, 1) === 0;
  const [A, B] = first ? [narrow, wide] : [wide, narrow];
  const col = (f: number[], y0: number) =>
    f.flatMap((n, i) => Array.from({ length: n }, (_, j) => dot([i, y0 + 0.45 + j * 0.45])));
  const items = (y0: number, s: string): FigureItem[] => [
    ...numberLine(from, 1, 4, y0),
    txt([-1.1, y0 + 1], s, 'w'),
  ];
  const vals = (f: number[]) => f.flatMap((n, i) => Array<number>(n).fill(from + i));
  const v = (f: number[]) => {
    const x = vals(f);
    const m = sum(x) / x.length;
    return sum(x.map((t) => (t - m) ** 2)) / x.length;
  };
  const bigger = v(A) > v(B) ? 'A' : 'B';
  const opts = O(
    [
      "A to'plamniki kattaroq",
      'Больше у набора A',
      'The standard deviation of data set A is greater than that of data set B.',
    ],
    [
      "B to'plamniki kattaroq",
      'Больше у набора B',
      'The standard deviation of data set A is less than that of data set B.',
    ],
    ['Ular teng', 'Они равны', 'The standard deviations of the two data sets are equal.'],
    [
      "Taqqoslash uchun ma'lumot yetarli emas",
      'Данных для сравнения недостаточно',
      'There is not enough information to compare the standard deviations.',
    ],
  );
  const ci = bigger === 'A' ? 0 : 1;
  const varPy = (f: number[]) =>
    `Rational(${f.map((n, i) => `${n}*${(i - 2) ** 2}`).join(' + ')}, ${sum(f)})`;
  return withFig(
    mc(
      T(
        `Nuqtali diagrammalar A va B to'plamlarni ko'rsatadi; ikkalasining o'rtachasi $${from + 2}$ (A: ${sum(A)} ta, B: ${sum(B)} ta qiymat). Standart og'ishlar haqida qaysi gap to'g'ri?`,
        `Точечные диаграммы показывают наборы A (${sum(A)} значений) и B (${sum(B)} значений) с одинаковым средним $${from + 2}$. Что верно о стандартных отклонениях?`,
        `The dot plots show the distributions of data set A, with ${sum(A)} values, and data set B, with ${sum(B)} values. Both data sets have a mean of $${from + 2}$. Which statement best compares the standard deviations of the two data sets?`,
      ),
      opts[ci]!,
      opts.filter((_, i) => i !== ci),
      [
        T(
          `Standart og'ish qiymatlar o'rtachadan qanchalik uzoqligini bildiradi.`,
          `Стандартное отклонение показывает, насколько далеко значения от среднего.`,
          `Standard deviation measures how far the values are from the mean.`,
        ),
        T(
          `${bigger} to'plamda nuqtalar chetlarda ko'proq, demak uning standart og'ishi katta.`,
          `В наборе ${bigger} больше точек по краям, значит, его отклонение больше.`,
          `Data set ${bigger} has more values far from the mean, so its standard deviation is greater.`,
        ),
      ],
      H(
        T(
          `Hisoblash shart emas: nuqtalarning tarqalishiga qarang.`,
          `Считать не нужно: посмотрите на разброс точек.`,
          `No calculation is needed: look at how spread out the dots are.`,
        ),
        T(
          `Ikkalasining markazi bir xil: $${from + 2}$.`,
          `Центр у обоих одинаковый: $${from + 2}$.`,
          `Both have the same center, $${from + 2}$.`,
        ),
        T(
          `Qaysi birida nuqtalar markazga yaqin to'plangan? Unda standart og'ish kichik.`,
          `Где точки собраны у центра? Там отклонение меньше.`,
          `Where are the dots bunched near the center? That one has the smaller standard deviation.`,
        ),
      ),
      `1 if ${varPy(A)} > ${varPy(B)} else 0`,
      bigger === 'A' ? '1' : '0',
    ),
    T(
      `Ikki nuqtali diagramma: A va B`,
      `Две точечные диаграммы: A и B`,
      `Two dot plots, A and B, with the same center and different spread`,
    ),
    [...items(3.8, 'A'), ...col(A, 3.8), ...items(0, 'B'), ...col(B, 0)],
    300,
  );
}

function groupMean(r: Rng): Draft {
  const n1 = r.int(4, 20);
  const n2 = r.int(4, 20);
  const m1 = r.int(60, 90);
  const m2 = r.int(60, 95);
  const m = (n1 * m1 + n2 * m2) / (n1 + n2);
  if (n1 === n2 || !Number.isInteger(m) || Math.abs(m1 - m2) < 4 || m === (m1 + m2) / 2)
    return groupMean(r);
  return num(
    T(
      `Bir sinfdagi ${n1} o'quvchining o'rtacha balli ${m1}, boshqa sinfdagi ${n2} o'quvchining o'rtacha balli ${m2}. Ikkala sinfdagi barcha o'quvchilarning o'rtacha balli nechaga teng?`,
      `Средний балл ${n1} учеников одного класса — ${m1}, а ${n2} учеников другого — ${m2}. Каков средний балл всех учеников двух классов?`,
      `The mean score of the ${n1} students in one class is ${m1}, and the mean score of the ${n2} students in another class is ${m2}. What is the mean score of all the students in the two classes combined?`,
    ),
    m,
    [
      S(`$${n1}\\cdot ${m1} + ${n2}\\cdot ${m2} = ${n1 * m1 + n2 * m2}$`),
      S(`$\\frac{${n1 * m1 + n2 * m2}}{${n1 + n2}} = ${m}$`),
    ],
    H(
      T(
        `Sinflarda o'quvchilar soni har xil, shuning uchun ikki o'rtachaning o'rtasini olib bo'lmaydi.`,
        `Классы разного размера, поэтому нельзя просто усреднить два средних.`,
        `The classes have different sizes, so you cannot just average the two means.`,
      ),
      T(
        `Yig'indi = o'rtacha × soni.`,
        `Сумма = среднее × количество.`,
        `Sum = mean × number of values.`,
      ),
      S(`$\\frac{${n1}\\cdot ${m1} + ${n2}\\cdot ${m2}}{${n1} + ${n2}}$`),
    ),
    `Rational(${n1}*${m1} + ${n2}*${m2}, ${n1 + n2})`,
  );
}

function outlier(r: Rng): Draft {
  const base = r.int(10, 30);
  const xs = [0, 1, 1, 2, 3, 3, 4].map((k) => base + k + (r.int(0, 1) && k === 4 ? 1 : 0));
  const out = base + r.int(30, 60);
  const all = [...xs, out];
  const m0 = sum(all) / 8;
  const m1 = sum(xs) / 7;
  const d0 = med(all);
  const d1 = med(xs);
  const list = all.join(', ');
  const o = O(
    [
      "O'rtacha medianaga qaraganda ko'proq kamayadi",
      'Среднее уменьшится сильнее, чем медиана',
      'The mean will decrease by more than the median will.',
    ],
    [
      "Mediana o'rtachaga qaraganda ko'proq kamayadi",
      'Медиана уменьшится сильнее, чем среднее',
      'The median will decrease by more than the mean will.',
    ],
    [
      "O'rtacha va mediana bir xil kamayadi",
      'Среднее и медиана уменьшатся одинаково',
      'The mean and the median will decrease by the same amount.',
    ],
    [
      "O'rtacha ham, mediana ham o'zgarmaydi",
      'Ни среднее, ни медиана не изменятся',
      'Neither the mean nor the median will change.',
    ],
  );
  return mc(
    T(
      `Ma'lumotlar to'plami: $${list}$. Undan $${out}$ olib tashlansa, qaysi gap to'g'ri bo'ladi?`,
      `Набор данных: $${list}$. Что произойдёт, если убрать из него $${out}$?`,
      `A data set consists of the values $${list}$. If the value $${out}$ is removed from the data set, which statement will be true?`,
    ),
    o[0]!,
    o.slice(1),
    [
      T(
        `O'rtacha: taxminan $${dcm(round(m0, 1), 'uz')}$ dan $${dcm(round(m1, 1), 'uz')}$ ga tushadi.`,
        `Среднее: примерно с $${dcm(round(m0, 1), 'ru')}$ до $${dcm(round(m1, 1), 'ru')}$.`,
        `The mean drops from about $${dcm(round(m0, 1), 'en')}$ to about $${dcm(round(m1, 1), 'en')}$.`,
      ),
      T(
        `Mediana: $${dcm(d0, 'uz')}$ dan $${dcm(d1, 'uz')}$ ga — ancha kam o'zgaradi.`,
        `Медиана: с $${dcm(d0, 'ru')}$ до $${dcm(d1, 'ru')}$ — меняется гораздо меньше.`,
        `The median goes from $${dcm(d0, 'en')}$ to $${dcm(d1, 'en')}$, a much smaller change.`,
      ),
    ],
    H(
      T(
        `Boshqalardan keskin katta qiymat (outlier) nimaga ko'proq ta'sir qiladi?`,
        `На что сильнее влияет резко выделяющееся значение (выброс)?`,
        `What does a value far from the rest (an outlier) affect more?`,
      ),
      T(
        `O'rtacha hamma qiymatlar yig'indisiga bog'liq, mediana — faqat o'rtadagisiga.`,
        `Среднее зависит от суммы всех значений, медиана — только от середины.`,
        `The mean depends on the sum of all values; the median only on the middle ones.`,
      ),
      T(
        `Taxminan hisoblang: yig'indi $${out}$ ga kamayadi.`,
        `Прикиньте: сумма уменьшится на $${out}$.`,
        `Estimate: the sum decreases by $${out}$.`,
      ),
    ),
    `1 if Rational(${xs.join(' + ')} + ${out}, 8) - Rational(${xs.join(' + ')}, 7) > median([${list}]) - median([${xs.join(', ')}]) else 0`,
    '1',
  );
}

function missingValue(r: Rng): Draft {
  const n = r.int(5, 7);
  const xs = Array.from({ length: n - 1 }, () => r.int(8, 40));
  const m = r.int(18, 32);
  const x = m * n - sum(xs);
  if (x < 5 || x > 60 || x === m) return missingValue(r);
  return num(
    T(
      `$${xs.join(', ')}, x$ sonlarining o'rtachasi $${m}$ ga teng. $x$ nechaga teng?`,
      `Среднее чисел $${xs.join(', ')}, x$ равно $${m}$. Чему равно $x$?`,
      `The mean of the list of numbers $${xs.join(', ')}, x$ is $${m}$. What is the value of $x$?`,
    ),
    x,
    [
      S(`$${n}\\cdot ${m} = ${n * m}$`),
      S(`$${xs.join(' + ')} = ${sum(xs)}$`),
      S(`$x = ${n * m} - ${sum(xs)} = ${x}$`),
    ],
    H(
      T(
        `O'rtachadan yig'indini tiklang.`,
        `Восстановите сумму по среднему.`,
        `Recover the sum from the mean.`,
      ),
      T(
        `Sonlar $x$ bilan birga ${n} ta.`,
        `Вместе с $x$ чисел ${n}.`,
        `Including $x$, there are ${n} numbers.`,
      ),
      T(
        `Yig'indidan ma'lum sonlarni ayiring.`,
        `Вычтите известные числа из суммы.`,
        `Subtract the known numbers from the sum.`,
      ),
    ),
    `solve(Rational(1, ${n})*(${xs.join(' + ')} + x) - ${m}, x)[0]`,
  );
}

// ───────────────────────────── two-variable data ─────────────────────────────

const SERIES: { uz: string; ru: string; en: string; y: Localized; base: number; step: number }[] = [
  {
    uz: 'kutubxonaga tashrif buyuruvchilar soni (ming)',
    ru: 'число посетителей библиотеки (тысяч)',
    en: 'the number of visitors, in thousands, to a library',
    y: T('Tashriflar (ming)', 'Посетители (тыс.)', 'Visitors (thousands)'),
    base: 10,
    step: 10,
  },
  {
    uz: 'fermadagi hosil (tonna)',
    ru: 'урожай фермы (тонн)',
    en: 'the harvest, in tons, of a farm',
    y: T('Hosil (tonna)', 'Урожай (т)', 'Harvest (tons)'),
    base: 20,
    step: 20,
  },
];

function lineGraph(r: Rng): Draft {
  const s = r.pick(SERIES);
  const y0 = 2015 + r.int(0, 3);
  const ys = Array.from({ length: 6 }, () => r.int(1, 7) * s.step * 0.5 + s.step);
  const dif = ys.slice(1).map((v, i) => v - ys[i]!);
  const best = Math.max(...dif);
  if (best <= 0 || dif.filter((d) => d === best).length > 1) return lineGraph(r);
  const i = dif.indexOf(best);
  const top = Math.ceil(Math.max(...ys) / s.step) * s.step;
  const c = chart({
    x: [y0 - 1, y0 + 6, 1],
    y: [0, top, s.step],
    xl: T('Yil', 'Год', 'Year'),
    yl: s.y,
  });
  const P = (k: number) => c.at(y0 + k, ys[k]!);
  const op = (k: number) =>
    TL((l) =>
      l === 'en'
        ? `From ${y0 + k} to ${y0 + k + 1}`
        : l === 'ru'
          ? `С ${y0 + k} по ${y0 + k + 1} год`
          : `${y0 + k}-yildan ${y0 + k + 1}-yilgacha`,
    );
  const others = r.shuffle([0, 1, 2, 3, 4].filter((k) => k !== i)).slice(0, 3);
  return withFig(
    mc(
      T(
        `Chiziqli grafik ${y0}–${y0 + 5}-yillarda ${s.uz}ni ko'rsatadi. Qaysi ikki ketma-ket yil orasida o'sish eng katta bo'lgan?`,
        `График показывает ${s.ru} в ${y0}–${y0 + 5} годах. Между какими двумя соседними годами рост был наибольшим?`,
        `The line graph shows ${s.en} each year from ${y0} to ${y0 + 5}. Over which one-year period was the increase the greatest?`,
      ),
      op(i),
      others.map(op),
      [
        S(`$${dif.map((d) => (d > 0 ? `+${d}` : String(d))).join(',\\ ')}$`),
        T(
          `Eng katta o'sish: $+${best}$, ${y0 + i}-yildan ${y0 + i + 1}-yilgacha.`,
          `Наибольший рост: $+${best}$, с ${y0 + i} по ${y0 + i + 1} год.`,
          `The greatest increase is $+${best}$, from ${y0 + i} to ${y0 + i + 1}.`,
        ),
      ],
      H(
        T(
          `Eng baland nuqtani emas, eng tik ko'tarilishni qidiring.`,
          `Ищите не самую высокую точку, а самый крутой подъём.`,
          `Look for the steepest rise, not the highest point.`,
        ),
        T(
          `Pasaygan kesmalarni darrov chiqarib tashlang.`,
          `Сразу исключите отрезки, где график падает.`,
          `Rule out the segments that go down.`,
        ),
        T(
          `Qolgan kesmalarda qiymatlar ayirmasini hisoblang.`,
          `Для остальных отрезков найдите разность значений.`,
          `For the remaining segments, compute the difference in values.`,
        ),
      ),
      `max([${dif.map((d, k) => `[${d * 2}, ${k}]`).join(', ')}])[1]`,
      String(i),
    ),
    T(
      `Chiziqli grafik: ${ys.map((v, k) => `${y0 + k}: ${v}`).join('; ')}`,
      `Линейный график: ${ys.map((v, k) => `${y0 + k}: ${v}`).join('; ')}`,
      `Line graph: ${ys.map((v, k) => `${y0 + k}: ${v}`).join('; ')}`,
    ),
    [
      ...c.frame
        .filter(
          (it) => !(it.t === 'text' && typeof it.s === 'object' && it.s.en === String(y0 - 1)),
        )
        .filter(
          (it) => !(it.t === 'text' && typeof it.s === 'object' && it.s.en === String(y0 + 6)),
        ),
      ...[0, 1, 2, 3, 4].map((k) => seg(P(k), P(k + 1), { bold: true })),
      ...ys.map((_, k) => dot(P(k))),
    ],
    340,
  );
}

function barRead(r: Rng): Draft {
  const names: [string, string, string][] = [
    ['Dushanba', 'Пн', 'Mon'],
    ['Seshanba', 'Вт', 'Tue'],
    ['Chorshanba', 'Ср', 'Wed'],
    ['Payshanba', 'Чт', 'Thu'],
    ['Juma', 'Пт', 'Fri'],
  ];
  const short = ['Du', 'Se', 'Cho', 'Pay', 'Ju'];
  const step = r.pick([5, 10, 20]);
  const ys = names.map(() => r.int(1, 6) * step);
  const i = r.int(0, 4);
  let j = r.int(0, 4);
  while (j === i) j = r.int(0, 4);
  const [a, b] = [Math.max(ys[i]!, ys[j]!), Math.min(ys[i]!, ys[j]!)];
  if (a === b || a - b === step) return barRead(r);
  const [hi, lo] = ys[i]! > ys[j]! ? [i, j] : [j, i];
  const full = {
    en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    ru: ['понедельник', 'вторник', 'среду', 'четверг', 'пятницу'],
  };
  const top = 6 * step;
  const at = (y: number) => (y / top) * 7;
  const items: FigureItem[] = [seg([0, 0], [10, 0]), seg([0, 0], [0, 7])];
  for (let v = 0; v <= top; v += step) {
    if (v) items.push(seg([0, at(v)], [10, at(v)], { dash: true }));
    items.push(txt([0, at(v)], String(v), 'w'));
  }
  ys.forEach((v, k) => {
    const x = 0.5 + k * 1.9;
    items.push(
      {
        t: 'poly',
        p: [
          [x, 0],
          [x + 1.3, 0],
          [x + 1.3, at(v)],
          [x, at(v)],
        ],
        shade: true,
      },
      txt([x + 0.65, 0], { uz: short[k]!, ru: names[k]![1], en: names[k]![2] }, 's'),
    );
  });
  items.push(
    txt([-0.6, 7.7], T('Sotilgan kitoblar', 'Продано книг', 'Books sold'), 'e'),
    txt([-0.9, 0], '\u00a0'),
  );
  return withFig(
    num(
      T(
        `Ustunli diagramma do'konda besh kunda sotilgan kitoblar sonini ko'rsatadi. ${names[hi]![0]} kuni ${names[lo]![0].toLowerCase()} kuniga qaraganda nechta ko'p kitob sotilgan?`,
        `Диаграмма показывает, сколько книг продал магазин за пять дней. На сколько больше книг продали в ${full.ru[hi]}, чем в ${full.ru[lo]}?`,
        `The bar graph shows the number of books a store sold on each of five days. How many more books were sold on ${full.en[hi]} than on ${full.en[lo]}?`,
      ),
      a - b,
      [S(`$${a} - ${b} = ${a - b}$`)],
      H(
        T(
          `Kerakli ikki ustunni toping.`,
          `Найдите два нужных столбца.`,
          `Find the two bars you need.`,
        ),
        T(
          `Ustun balandligini chapdagi shkaladan o'qing; bitta bo'linma ${step} ga teng.`,
          `Высоту читайте по левой шкале; одно деление — ${step}.`,
          `Read each height on the left scale; one interval is ${step}.`,
        ),
        T(
          `Kattasidan kichigini ayiring.`,
          `Вычтите меньшее из большего.`,
          `Subtract the smaller from the larger.`,
        ),
      ),
      `${a} - ${b}`,
    ),
    TL(
      (l) =>
        `${{ uz: 'Ustunli diagramma', ru: 'Столбчатая диаграмма', en: 'Bar graph' }[l]}: ${ys.map((v, k) => `${l === 'en' ? names[k]![2] : l === 'ru' ? names[k]![1] : short[k]} ${v}`).join('; ')}`,
    ),
    items,
    320,
  );
}

const PAIRS: { x: Localized; y: Localized; uz: string; ru: string; en: string; yp: Localized }[] = [
  {
    x: T('Tajriba (yil)', 'Стаж (лет)', 'Experience (years)'),
    y: T(
      'Haftalik maosh (100 dollar)',
      'Зарплата в неделю (100 долларов)',
      'Weekly pay (hundreds of dollars)',
    ),
    uz: 'xodimlarning ish tajribasi $x$ (yil) va haftalik maoshi $y$ (yuz dollar)',
    ru: 'стажем $x$ (лет) и недельной зарплатой $y$ (сотни долларов) работников',
    en: 'the experience $x$, in years, and the weekly pay $y$, in hundreds of dollars, of the employees of a company',
    yp: T('haftalik maosh', 'зарплата', 'weekly pay'),
  },
  {
    x: T('Hafta', 'Неделя', 'Week'),
    y: T("O'simlik balandligi (sm)", 'Высота растения (см)', 'Height (centimeters)'),
    uz: "o'tgan haftalar soni $x$ va o'simliklarning balandligi $y$ (sm)",
    ru: 'числом недель $x$ и высотой растений $y$ (см)',
    en: 'the number of weeks $x$ since planting and the height $y$, in centimeters, of several plants',
    yp: T('balandlik', 'высота', 'height'),
  },
  {
    x: T('Tayyorgarlik (soat)', 'Подготовка (ч)', 'Study time (hours)'),
    y: T("To'g'ri javoblar soni", 'Верных ответов', 'Correct answers'),
    uz: "o'quvchilarning tayyorgarlikka sarflagan vaqti $x$ (soat) va to'g'ri javoblari soni $y$",
    ru: 'временем подготовки $x$ (ч) и числом верных ответов $y$ учеников',
    en: 'the time $x$, in hours, that students spent studying for a quiz and the number $y$ of questions they answered correctly',
    yp: T("to'g'ri javoblar soni", 'число верных ответов', 'number of correct answers'),
  },
];
/** Contexts where y goes down as x goes up. */
const FALLING: typeof PAIRS = [
  {
    x: T('Avtomobil yoshi (yil)', 'Возраст автомобиля (лет)', 'Age (years)'),
    y: T('Narxi (ming dollar)', 'Цена (тыс. долларов)', 'Price (thousands of dollars)'),
    uz: 'avtomobillarning yoshi $x$ (yil) va narxi $y$ (ming dollar)',
    ru: 'возрастом $x$ (лет) и ценой $y$ (тысяч долларов) автомобилей',
    en: 'the age $x$, in years, and the price $y$, in thousands of dollars, of used cars of the same model',
    yp: T('narx', 'цена', 'price'),
  },
  {
    x: T('Markazgacha masofa (km)', 'Расстояние до центра (км)', 'Distance from downtown (km)'),
    y: T(
      'Oylik ijara (100 dollar)',
      'Аренда в месяц (100 долларов)',
      'Monthly rent (hundreds of dollars)',
    ),
    uz: 'shahar markazigacha masofa $x$ (km) va xonadonning oylik ijarasi $y$ (yuz dollar)',
    ru: 'расстоянием до центра города $x$ (км) и месячной арендой квартиры $y$ (сотни долларов)',
    en: 'the distance $x$, in kilometers, from downtown and the monthly rent $y$, in hundreds of dollars, for apartments in a city',
    yp: T('ijara', 'аренда', 'rent'),
  },
];

/** Points around y = mx + b (integers and halves), none exactly on the line. */
function cloud(r: Rng, m: number, b: number, n: number, up?: number) {
  const xs = r
    .shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])
    .slice(0, n)
    .sort((p, q) => p - q);
  const marks = r.shuffle(xs.map((_, i) => (up === undefined ? r.int(0, 1) === 0 : i < up)));
  return xs.map((x, i) => {
    const d = r.pick([0.6, 1, 1.4]) * (marks[i] ? 1 : -1);
    return [x, round(m * x + b + d, 1)] as [number, number];
  });
}

function scatterFrame(p: (typeof PAIRS)[number]) {
  return chart({ x: [0, 10, 1], y: [0, 14, 2], xl: p.x, yl: p.y });
}

function fitLine(r: Rng): Draft {
  const up = r.int(0, 2) > 0;
  const p = r.pick(up ? PAIRS : FALLING);
  const n = r.int(6, 9);
  const m = up ? r.pick([0.6, 0.8, 1, 1.2]) : -r.pick([0.6, 0.8, 1]);
  const b = up ? r.int(1, 2) : r.int(10, 12);
  const pts = cloud(r, m, b, n);
  const c = scatterFrame(p);
  const F = (k: number, q: number) =>
    TL(
      (l) =>
        `$y = ${q < 0 ? '-' : ''}${Math.abs(q)} ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : dcm(Math.abs(k), l)}x$`,
    );
  return withFig(
    mc(
      T(
        `Nuqtali diagrammadagi ${n} ta nuqta ${p.uz} orasidagi bog'lanishni ko'rsatadi. Qaysi tenglama ma'lumotlarga eng mos to'g'ri chiziqni beradi?`,
        `Диаграмма рассеяния (${n} точек) показывает связь между ${p.ru}. Какое уравнение лучше всего описывает линию тренда?`,
        `The scatterplot shows ${n} data points relating ${p.en}. Which equation best represents a line of best fit for the data?`,
      ),
      F(m, b),
      [F(-m, b), F(m, -b), F(-m, -b)],
      [
        T(
          `Nuqtalar ${up ? "ko'tarilmoqda: qiyalik musbat" : 'pasaymoqda: qiyalik manfiy'}.`,
          `Точки ${up ? 'поднимаются: наклон положительный' : 'опускаются: наклон отрицательный'}.`,
          `The points ${up ? 'rise, so the slope is positive' : 'fall, so the slope is negative'}.`,
        ),
        T(
          `Chiziq $y$ o'qini taxminan $${b}$ da kesadi: ozod had musbat.`,
          `Линия пересекает ось $y$ около $${b}$: свободный член положителен.`,
          `The line crosses the $y$-axis near $${b}$, so the constant is positive.`,
        ),
      ],
      H(
        T(
          `Hisoblamang: faqat qiyalik va $y$ o'qi bilan kesishishning ishorasiga qarang.`,
          `Не считайте: смотрите только на знак наклона и пересечения с осью $y$.`,
          `Do not calculate: just look at the sign of the slope and of the $y$-intercept.`,
        ),
        T(
          `Chapdan o'ngga nuqtalar ko'tariladimi yoki pasayadimi?`,
          `Точки слева направо поднимаются или опускаются?`,
          `From left to right, do the points go up or down?`,
        ),
        T(
          `$x = 0$ yaqinida $y$ taxminan nechaga teng?`,
          `Чему примерно равен $y$ около $x = 0$?`,
          `Near $x = 0$, about what is $y$?`,
        ),
      ),
      // sign of the regression slope times the constant
      `(1 if ${pts.length}*(${pts.map(([x, y]) => `${x}*${Math.round(y * 10)}`).join('+')}) > (${pts.map((q) => q[0]).join('+')})*(${pts.map((q) => Math.round(q[1] * 10)).join('+')}) else -1)`,
      up ? '1' : '-1',
    ),
    T(
      `Nuqtali diagramma, ${up ? "o'suvchi" : 'kamayuvchi'} bog'lanish`,
      `Диаграмма рассеяния, ${up ? 'возрастающая' : 'убывающая'} связь`,
      `Scatterplot with a ${up ? 'positive' : 'negative'} association`,
    ),
    [...c.frame, ...pts.map(([x, y]) => dot(c.at(x, y)))],
    340,
  );
}

function aboveLine(r: Rng): Draft {
  const p = r.pick(PAIRS);
  const m = r.pick([0.8, 1, 1.2]);
  const b = r.int(1, 2);
  const n = r.int(7, 9);
  const k = r.int(2, n - 2);
  const above = r.int(0, 1) === 0;
  const pts = cloud(r, m, b, n, k);
  const c = scatterFrame(p);
  const ans = above ? k : n - k;
  if (k * 2 === n) return aboveLine(r);
  return withFig(
    num(
      T(
        `Nuqtali diagramma ${p.uz} orasidagi bog'lanishni va eng mos to'g'ri chiziqni ko'rsatadi. ${n} ta nuqtadan nechtasida haqiqiy ${p.yp.uz} chiziq bashorat qilganidan ${above ? 'katta' : 'kichik'}?`,
        `Диаграмма рассеяния показывает связь между ${p.ru} и линию тренда. Для скольких из ${n} точек фактическое значение (${p.yp.ru}) ${above ? 'больше' : 'меньше'} предсказанного линией?`,
        `The scatterplot shows the relationship between ${p.en}. A line of best fit is also shown. For how many of the ${n} data points is the actual ${p.yp.en} ${above ? 'greater' : 'less'} than the ${p.yp.en} predicted by the line of best fit?`,
      ),
      ans,
      [
        T(
          `Haqiqiy qiymat bashoratdan ${above ? 'katta' : 'kichik'} — nuqta chiziqdan ${above ? 'yuqorida' : 'pastda'}.`,
          `Фактическое значение ${above ? 'больше' : 'меньше'} — точка ${above ? 'выше' : 'ниже'} прямой.`,
          `Actual ${above ? 'greater' : 'less'} than predicted means the point is ${above ? 'above' : 'below'} the line.`,
        ),
        T(
          `Bunday nuqtalar: $${ans}$ ta.`,
          `Таких точек: $${ans}$.`,
          `There are $${ans}$ such points.`,
        ),
      ],
      H(
        T(
          `«actual» — nuqta, «predicted» — chiziq.`,
          `«actual» — точка, «predicted» — прямая.`,
          `"Actual" is the point; "predicted" is the line.`,
        ),
        T(
          `${above ? 'Katta' : 'Kichik'} degani — ${above ? 'yuqorida' : 'pastda'}.`,
          `${above ? 'Больше' : 'Меньше'} — значит ${above ? 'выше' : 'ниже'}.`,
          `${above ? 'Greater' : 'Less'} means ${above ? 'above' : 'below'}.`,
        ),
        T(
          `Chiziqdan ${above ? 'yuqoridagi' : 'pastdagi'} nuqtalarni birma-bir sanang.`,
          `Посчитайте точки ${above ? 'выше' : 'ниже'} прямой.`,
          `Count the points ${above ? 'above' : 'below'} the line one by one.`,
        ),
      ),
      pts
        .map(
          ([x, y]) =>
            `(1 if ${round(y * 10, 0)} ${above ? '>' : '<'} ${Math.round((m * x + b) * 10)} else 0)`,
        )
        .join(' + '),
    ),
    T(
      `${n} nuqtali diagramma va eng mos chiziq`,
      `Диаграмма с ${n} точками и линией тренда`,
      `Scatterplot with ${n} points and a line of best fit`,
    ),
    [
      ...c.frame,
      seg(c.at(0, b), c.at(10, 10 * m + b), { bold: true }),
      ...pts.map(([x, y]) => dot(c.at(x, y))),
    ],
    340,
  );
}

function residual(r: Rng): Draft {
  const p = r.pick(PAIRS);
  const m = r.pick([0.8, 1, 1.2]);
  const b = r.int(1, 2);
  const pts = cloud(r, m, b, 7);
  // one marked point with a clean actual value
  const x = r.pick([2, 3, 4, 5, 6, 7]);
  const pr = round(m * x + b, 1);
  const act = Math.round(pr) + r.pick([-2, 2, 3]);
  if (act <= 0 || act > 13 || act === pr) return residual(r);
  const all = [...pts.filter((q) => q[0] !== x), [x, act] as [number, number]];
  const c = scatterFrame(p);
  const ans = round(Math.abs(act - pr), 1);
  const E = (l: 'uz' | 'ru' | 'en') => `y = ${m === 1 ? '' : dcm(m, l)}x + ${b}`;
  return withFig(
    num(
      T(
        `Nuqtali diagramma ${p.uz} orasidagi bog'lanishni ko'rsatadi. Eng mos chiziq tenglamasi: $${E('uz')}$. $x = ${x}$ dagi nuqtada haqiqiy qiymat $y = ${act}$. Haqiqiy va bashorat qilingan qiymatlar orasidagi farq (musbat son) nechaga teng?`,
        `Диаграмма показывает связь между ${p.ru}. Уравнение линии тренда: $${E('ru')}$. В точке $x = ${x}$ фактическое значение $y = ${act}$. На сколько отличаются фактическое и предсказанное значения (положительное число)?`,
        `The scatterplot shows the relationship between ${p.en}. An equation for the line of best fit shown is $${E('en')}$. At the data point where $x = ${x}$, the actual value of $y$ is $${act}$. What is the positive difference between the actual value of $y$ and the value predicted by the line of best fit?`,
      ),
      ans,
      [
        TL((l) => `$${m === 1 ? '' : `${dcm(m, l)}\\cdot `}${x} + ${b} = ${dcm(pr, l)}$`),
        TL((l) => `$|${act} - ${dcm(pr, l)}| = ${dcm(ans, l)}$`),
      ],
      H(
        T(
          `Bashorat — tenglamaga $x$ ni qo'yib topiladi.`,
          `Предсказание — это значение по уравнению.`,
          `The prediction comes from substituting $x$ into the equation.`,
        ),
        T(
          `$x = ${x}$ ni chiziq tenglamasiga qo'ying.`,
          `Подставьте $x = ${x}$ в уравнение прямой.`,
          `Substitute $x = ${x}$ into the equation of the line.`,
        ),
        T(
          `Haqiqiy qiymat va bashorat ayirmasining modulini oling.`,
          `Возьмите модуль разности факта и предсказания.`,
          `Take the absolute value of actual minus predicted.`,
        ),
      ),
      `Abs(${act} - (${py(m)}*${x} + ${b}))`,
    ),
    T(
      `Nuqtali diagramma va eng mos chiziq`,
      `Диаграмма рассеяния и линия тренда`,
      `Scatterplot with a line of best fit`,
    ),
    [
      ...c.frame,
      seg(c.at(0, b), c.at(10, 10 * m + b), { bold: true }),
      ...all.map(([u, v]) => dot(c.at(u, v))),
    ],
    340,
  );
}

function linOrExp(r: Rng): Draft {
  const lin = r.int(0, 1) === 0;
  const a = r.int(2, 9) * 100;
  const k = lin ? r.int(2, 9) * 10 : r.pick([5, 10, 20, 50]);
  const up = r.int(0, 2) > 0;
  const obj = r.pick([
    ["Ko'ldagi baliqlar soni", 'Число рыб в озере', 'The number of fish in a lake'],
    [
      'Hisobdagi pul miqdori (dollar)',
      'Сумма на счёте (в долларах)',
      'The amount of money, in dollars, in an account',
    ],
    [
      'Shahardagi velosipedlar soni',
      'Число велосипедов в городе',
      'The number of bicycles in a city',
    ],
  ]);
  const w: [string, string, string] = lin
    ? [
        `har yili ${k} ga ${up ? 'oshadi' : 'kamayadi'}`,
        `каждый год ${up ? 'увеличивается' : 'уменьшается'} на ${k}`,
        `${up ? 'increases' : 'decreases'} by ${k} each year`,
      ]
    : [
        `har yili ${k}% ga ${up ? 'oshadi' : 'kamayadi'}`,
        `каждый год ${up ? 'увеличивается' : 'уменьшается'} на ${k}%`,
        `${up ? 'increases' : 'decreases'} by ${k}% each year`,
      ];
  const o = O(
    ["O'suvchi chiziqli", 'Возрастающая линейная', 'Increasing linear'],
    ['Kamayuvchi chiziqli', 'Убывающая линейная', 'Decreasing linear'],
    ["O'suvchi ko'rsatkichli", 'Возрастающая показательная', 'Increasing exponential'],
    ["Kamayuvchi ko'rsatkichli", 'Убывающая показательная', 'Decreasing exponential'],
  );
  const i = (lin ? 0 : 2) + (up ? 0 : 1);
  const y1 = lin ? a + (up ? k : -k) : (a * (100 + (up ? k : -k))) / 100;
  return mc(
    T(
      `${obj[0]} hozir ${a} ga teng va ${w[0]}. Vaqtga bog'liqlikni qaysi turdagi funksiya eng yaxshi ifodalaydi?`,
      `${obj[1]} сейчас ${a} и ${w[1]}. Какая функция лучше всего описывает зависимость от времени?`,
      `${obj[2]} is currently ${a} and ${w[2]}. Which type of function best models the relationship between this quantity and time, in years?`,
    ),
    o[i]!,
    o.filter((_, j) => j !== i),
    [
      lin
        ? T(
            `Har yili bir xil son (${k}) — chiziqli.`,
            `Каждый год одно и то же число (${k}) — линейная.`,
            `The same amount (${k}) each year means a linear model.`,
          )
        : T(
            `Har yili bir xil foiz (${k}%) — ko'rsatkichli.`,
            `Каждый год один и тот же процент (${k}%) — показательная.`,
            `The same percentage (${k}%) each year means an exponential model.`,
          ),
      T(
        `Miqdor ${up ? "oshmoqda — o'suvchi" : 'kamaymoqda — kamayuvchi'}.`,
        `Величина ${up ? 'растёт' : 'убывает'}.`,
        `The quantity is ${up ? 'increasing' : 'decreasing'}.`,
      ),
    ],
    H(
      T(
        `Har yili bir xil son qo'shiladimi yoki bir xil foizmi?`,
        `Каждый год прибавляется одно число или один процент?`,
        `Is the same number or the same percentage added each year?`,
      ),
      T(
        `Bir xil son — chiziqli, bir xil foiz — ko'rsatkichli.`,
        `Одно и то же число — линейная, один процент — показательная.`,
        `Same number: linear. Same percentage: exponential.`,
      ),
      T(
        `Keyin o'sish yoki kamayishni aniqlang.`,
        `Затем определите рост или убывание.`,
        `Then decide whether it increases or decreases.`,
      ),
    ),
    lin ? `${a} ${up ? '+' : '-'} ${k}` : `${a}*Rational(${100 + (up ? k : -k)}, 100)`,
    fracPlain(Math.round(y1 * 100), 100),
  );
}

// ───────────────────────────── probability ─────────────────────────────

function notProb(r: Rng): Draft {
  const [a, b, c] = [r.int(3, 14), r.int(3, 14), r.int(3, 14)];
  const n = a + b + c;
  return mcf(
    T(
      `Tokchada ${a} ta tarix, ${b} ta fizika va ${c} ta kimyo kitobi bor. Tasodifiy bitta kitob olindi. Uning tarix kitobi bo'lmasligi ehtimoli qancha?`,
      `На полке книги: ${a} по истории, ${b} по физике и ${c} по химии. Наугад берут одну. Какова вероятность, что это не книга по истории?`,
      `A shelf holds ${a} history books, ${b} physics books, and ${c} chemistry books. If one book is selected at random, what is the probability that it is not a history book?`,
    ),
    [b + c, n],
    [
      [a, n],
      [b, n],
      [a, b + c],
      [c, n],
    ],
    [
      S(`$${n} - ${a} = ${b + c}$`),
      S(`$P = \\frac{${b + c}}{${n}}${gcd(b + c, n) > 1 ? ` = ${frac(b + c, n)}` : ''}$`),
    ],
    H(
      T(
        `«not» so'ziga e'tibor bering.`,
        `Обратите внимание на слово «not».`,
        `Notice the word "not".`,
      ),
      T(
        `Mos keladigan kitoblar: ${b} va ${c}.`,
        `Подходящие книги: ${b} и ${c}.`,
        `The books that qualify: ${b} and ${c}.`,
      ),
      S(`$\\frac{${b} + ${c}}{${a} + ${b} + ${c}}$`),
    ),
    `1 - Rational(${a}, ${n})`,
  );
}

const TWO: {
  rows: [Localized, Localized];
  cols: [Localized, Localized];
  uz: string;
  ru: string;
  en: string;
  who: Localized;
}[] = [
  {
    rows: [T('Avtobus', 'Автобус', 'Bus'), T('Piyoda', 'Пешком', 'Walk')],
    cols: [T('10-sinf', '10 класс', 'Grade 10'), T('11-sinf', '11 класс', 'Grade 11')],
    uz: "o'quvchilarning maktabga qanday kelishi",
    ru: 'как ученики добираются до школы',
    en: 'how the students in two grades travel to school',
    who: T("o'quvchi", 'ученик', 'student'),
  },
  {
    rows: [T('Kitob', 'Книга', 'Book'), T('Film', 'Фильм', 'Film')],
    cols: [T('Kattalar', 'Взрослые', 'Adults'), T("O'smirlar", 'Подростки', 'Teens')],
    uz: "so'rovda qatnashganlar nimani afzal ko'rishi",
    ru: 'что предпочитают участники опроса',
    en: 'the preferences of the people who took part in a survey',
    who: T('ishtirokchi', 'участник', 'participant'),
  },
];
function twoWay(t: (typeof TWO)[number], m: (number | string)[][]): Localized {
  const tot = T('Jami', 'Всего', 'Total');
  return TL(
    (l) =>
      `$\\begin{array}{l|cc|c} & \\text{${t.cols[0][l]}} & \\text{${t.cols[1][l]}} & \\text{${tot[l]}} \\\\ \\hline ${[t.rows[0][l], t.rows[1][l]].map((n, i) => `\\text{${n}} & ${m[i]!.join(' & ')}`).join(' \\\\ ')} \\\\ \\hline \\text{${tot[l]}} & ${m[2]!.join(' & ')} \\end{array}$`,
  );
}
const cells = (r: Rng) => {
  const [a, b, c, d] = [r.int(8, 45), r.int(8, 45), r.int(8, 45), r.int(8, 45)];
  return {
    a,
    b,
    c,
    d,
    m: [
      [a, b, a + b],
      [c, d, c + d],
      [a + c, b + d, a + b + c + d],
    ],
  };
};

function condProb(r: Rng): Draft {
  const t = r.pick(TWO);
  const { a, b, c, d, m } = cells(r);
  const n = a + b + c + d;
  const tb = twoWay(t, m);
  // P(row 0 | column 1)
  return mcf(
    T(
      `Jadvalda ${t.uz} ko'rsatilgan. ${tb.uz} «${t.cols[1].uz}» guruhidan tasodifiy bitta ${t.who.uz} tanlansa, uning «${t.rows[0].uz}» qatoriga tegishli bo'lish ehtimoli qancha?`,
      `В таблице показано, ${t.ru}. ${tb.ru} Из столбца «${t.cols[1].ru}» наугад выбирают одного человека. Какова вероятность, что он относится к строке «${t.rows[0].ru}»?`,
      `The table shows ${t.en}. ${tb.en} If a ${t.who.en} is selected at random from the "${t.cols[1].en}" group, what is the probability that the ${t.who.en} is in the "${t.rows[0].en}" row?`,
    ),
    [b, b + d],
    [
      [b, n],
      [b, a + b],
      [b + d, n],
      [a, a + c],
    ],
    [
      T(
        `Faqat «${t.cols[1].uz}» ustuni: jami $${b + d}$.`,
        `Только столбец «${t.cols[1].ru}»: всего $${b + d}$.`,
        `Only the "${t.cols[1].en}" column counts: its total is $${b + d}$.`,
      ),
      S(`$P = \\frac{${b}}{${b + d}}${gcd(b, b + d) > 1 ? ` = ${frac(b, b + d)}` : ''}$`),
    ],
    H(
      T(
        `Tanlov kimlar orasidan qilinyapti? Bu — maxraj.`,
        `Из кого выбирают? Это знаменатель.`,
        `Who are you choosing from? That is the denominator.`,
      ),
      T(
        `Butun jadval emas, bitta ustun kerak.`,
        `Нужен один столбец, а не вся таблица.`,
        `You need one column, not the whole table.`,
      ),
      T(
        `Shu ustunda «${t.rows[0].uz}» qatoridagi sonni oling.`,
        `Возьмите в этом столбце число строки «${t.rows[0].ru}».`,
        `Take the number in the "${t.rows[0].en}" row of that column.`,
      ),
    ),
    `Rational(${b}, ${b} + ${d})`,
  );
}

function missingCell(r: Rng): Draft {
  const t = r.pick(TWO);
  const { a, b, c, d } = cells(r);
  const n = a + b + c + d;
  const tb = twoWay(t, [
    [a, '', a + b],
    ['', d, ''],
    ['', '', n],
  ]);
  const ask = c;
  return num(
    T(
      `To'liq bo'lmagan jadvalda ${t.uz} ko'rsatilgan. ${tb.uz} «${t.rows[1].uz}» qatori va «${t.cols[0].uz}» ustuni kesishgan katakda qaysi son bo'lishi kerak?`,
      `В неполной таблице показано, ${t.ru}. ${tb.ru} Какое число должно стоять в строке «${t.rows[1].ru}» и столбце «${t.cols[0].ru}»?`,
      `The incomplete table shows ${t.en}. ${tb.en} How many ${t.who.en}s are in both the "${t.rows[1].en}" row and the "${t.cols[0].en}" column?`,
    ),
    ask,
    [
      T(
        `Ikkinchi qator jami: $${n} - ${a + b} = ${c + d}$.`,
        `Всего во второй строке: $${n} - ${a + b} = ${c + d}$.`,
        `The second row total is $${n} - ${a + b} = ${c + d}$.`,
      ),
      S(`$${c + d} - ${d} = ${c}$`),
    ],
    H(
      T(
        `Har bir qatorda: birinchi son + ikkinchi son = jami.`,
        `В каждой строке: первое + второе = всего.`,
        `In each row: first number + second number = total.`,
      ),
      T(
        `Avval ikkinchi qatorning jamini toping.`,
        `Сначала найдите сумму второй строки.`,
        `First find the total of the second row.`,
      ),
      S(`$${n} - ${a + b}$`),
    ),
    `${n} - ${a + b} - ${d}`,
  );
}

function unknownCount(r: Rng): Draft {
  // P(blue) = p/q with total = blue + known
  const q = r.int(3, 9);
  const p = r.int(1, q - 1);
  if (gcd(p, q) > 1) return unknownCount(r);
  const k = r.int(2, 9);
  const blue = p * k;
  const other = (q - p) * k;
  if (other < 4) return unknownCount(r);
  return num(
    T(
      `Idishda faqat qizil va ko'k munchoqlar bor, qizillari ${other} ta. Tasodifiy olingan munchoqning ko'k bo'lish ehtimoli $${frac(p, q)}$. Idishda nechta ko'k munchoq bor?`,
      `В банке только красные и синие бусины, красных ${other}. Вероятность вынуть синюю равна $${frac(p, q)}$. Сколько в банке синих бусин?`,
      `A jar contains only red beads and blue beads. There are ${other} red beads in the jar. If one bead is selected at random, the probability of selecting a blue bead is $${frac(p, q)}$. How many blue beads are in the jar?`,
    ),
    blue,
    [
      T(
        `Qizil chiqish ehtimoli: $1 - ${frac(p, q)} = ${frac(q - p, q)}$.`,
        `Вероятность красной: $1 - ${frac(p, q)} = ${frac(q - p, q)}$.`,
        `The probability of red is $1 - ${frac(p, q)} = ${frac(q - p, q)}$.`,
      ),
      S(`$${frac(q - p, q)}N = ${other} \\Rightarrow N = ${blue + other}$`),
      S(`$${blue + other} - ${other} = ${blue}$`),
    ],
    H(
      T(
        `Ko'klar soni $x$ bo'lsa, jami $x + ${other}$.`,
        `Если синих $x$, то всего $x + ${other}$.`,
        `If there are $x$ blue beads, the total is $x + ${other}$.`,
      ),
      S(`$\\frac{x}{x + ${other}} = ${frac(p, q)}$`),
      S(`$${q}x = ${p === 1 ? '' : p}(x + ${other})$`),
    ),
    `solve(${q}*x - ${p}*(x + ${other}), x)[0]`,
  );
}

function condNot(r: Rng): Draft {
  const t = r.pick(TWO);
  const { a, b, c, d, m } = cells(r);
  const tb = twoWay(t, m);
  // given NOT row 0 → row 1; P(column 0)
  return mcf(
    T(
      `Jadvalda ${t.uz} ko'rsatilgan. ${tb.uz} «${t.rows[0].uz}» qatoriga kirmaydiganlar orasidan tasodifiy bitta ${t.who.uz} tanlandi. Uning «${t.cols[0].uz}» guruhidan bo'lish ehtimoli qancha?`,
      `В таблице показано, ${t.ru}. ${tb.ru} Наугад выбирают человека из тех, кто не входит в строку «${t.rows[0].ru}». Какова вероятность, что он из столбца «${t.cols[0].ru}»?`,
      `The table shows ${t.en}. ${tb.en} One of the ${t.who.en}s who is not in the "${t.rows[0].en}" row is selected at random. What is the probability that this ${t.who.en} is in the "${t.cols[0].en}" group?`,
    ),
    [c, c + d],
    [
      [a, a + b],
      [c, a + c],
      [c, a + b + c + d],
      [d, c + d],
    ],
    [
      T(
        `Birinchi qatorda bo'lmaganlar — ikkinchi qator: $${c + d}$ kishi.`,
        `Не входят в первую строку — вторая строка: $${c + d}$ человек.`,
        `Those not in the first row are in the second row: $${c + d}$ people.`,
      ),
      S(`$P = \\frac{${c}}{${c + d}}${gcd(c, c + d) > 1 ? ` = ${frac(c, c + d)}` : ''}$`),
    ],
    H(
      T(
        `Avval «not» shartini bajaring: qaysi qator qoladi?`,
        `Сначала выполните условие «not»: какая строка остаётся?`,
        `Deal with "not" first: which row is left?`,
      ),
      T(
        `Maxraj — shu qatorning jami.`,
        `Знаменатель — сумма этой строки.`,
        `The denominator is the total of that row.`,
      ),
      S(`$${c} + ${d} = ${c + d}$`),
    ),
    `Rational(${c}, ${c} + ${d})`,
  );
}

// ───────────────────────────── inference and margin of error ─────────────────────────────

const POLL: [string, string, string, string, string, string][] = [
  [
    'shahar aholisi',
    'жителей города',
    'residents of a city',
    "yangi velosiped yo'lini qo'llab-quvvatlaydi",
    'поддерживают новую велодорожку',
    'support a new bike path',
  ],
  [
    'universitet talabalari',
    'студентов университета',
    'students at a university',
    'kutubxonadan har hafta foydalanadi',
    'пользуются библиотекой каждую неделю',
    'use the library every week',
  ],
  [
    'gazeta obunachilari',
    'подписчиков газеты',
    'subscribers to a newspaper',
    "yangiliklarni telefonda o'qiydi",
    'читают новости с телефона',
    'read the news on a phone',
  ],
];

function marginInterval(r: Rng): Draft {
  const s = r.pick(POLL);
  const p = r.int(18, 78);
  const e = r.int(2, 6);
  const I = (a: number, b: number) =>
    TL((l) =>
      l === 'en'
        ? `Between ${a}% and ${b}%`
        : l === 'ru'
          ? `От ${a}% до ${b}%`
          : `${a}% dan ${b}% gacha`,
    );
  return mc(
    T(
      `Tasodifiy tanlanma asosida ${s[0]}ning ${p}% i ${s[3]} deb baholandi, xatolik chegarasi ${e}%. Haqiqiy foiz uchun eng ishonarli oraliq qaysi?`,
      `По случайной выборке оценили, что ${p}% ${s[1]} ${s[4]}, погрешность ${e}%. Какой промежуток наиболее правдоподобен для истинной доли?`,
      `Based on a random sample, it is estimated that ${p}% of the ${s[2]} ${s[5]}, with an associated margin of error of ${e}%. Which of the following is the most plausible range for the actual percentage?`,
    ),
    I(p - e, p + e),
    [I(p, p + e), I(p - e, p), I(p - 2 * e, p + 2 * e + 1), I(p + e, p + 2 * e)].slice(0, 3),
    [S(`$${p}\\% - ${e}\\% = ${p - e}\\%$, $${p}\\% + ${e}\\% = ${p + e}\\%$`)],
    H(
      T(
        `Xatolik chegarasi ikkala tomonga ham qo'llanadi.`,
        `Погрешность откладывают в обе стороны.`,
        `The margin of error applies in both directions.`,
      ),
      T(
        `Bahodan ayiring va bahoga qo'shing.`,
        `Вычтите из оценки и прибавьте к ней.`,
        `Subtract it from the estimate and add it to the estimate.`,
      ),
      S(`$${p} \\pm ${e}$`),
    ),
    `(${p} - ${e})*1000 + ${p} + ${e}`,
    String((p - e) * 1000 + p + e),
  );
}

function marginCount(r: Rng): Draft {
  const s = r.pick(POLL);
  const p = r.int(4, 15) * 5;
  const e = r.pick([2, 3, 4, 5]);
  const N = r.int(4, 60) * 100;
  const least = r.int(0, 1) === 0;
  const v = (N * (least ? p - e : p + e)) / 100;
  return num(
    T(
      `${N} nafar ${s[0]} orasidan tasodifiy tanlanma olindi. Ularning ${p}% i ${s[3]} deb baholandi, xatolik chegarasi ${e}%. Shu natijaga ko'ra, bunday odamlarning ${least ? 'eng kam' : "eng ko'p"} ishonarli soni nechta?`,
      `Из ${N} ${s[1]} взяли случайную выборку и оценили, что ${p}% ${s[4]}, погрешность ${e}%. Каково ${least ? 'наименьшее' : 'наибольшее'} правдоподобное число таких людей?`,
      `A random sample was selected from the ${N} ${s[2]}. Based on the sample, it is estimated that ${p}% of them ${s[5]}, with an associated margin of error of ${e}%. Based on these results, what is the ${least ? 'least' : 'greatest'} plausible number of the ${N} ${s[2]} who ${s[5]}?`,
    ),
    v,
    [
      S(`$${p}\\% ${least ? '-' : '+'} ${e}\\% = ${least ? p - e : p + e}\\%$`),
      TL((l) => `$${dcm((least ? p - e : p + e) / 100, l)}\\cdot ${N} = ${v}$`),
    ],
    H(
      T(
        `Avval foiz uchun oraliqni toping.`,
        `Сначала найдите промежуток для процента.`,
        `First find the plausible range for the percentage.`,
      ),
      T(
        `${least ? 'Eng kam' : "Eng ko'p"} qiymat uchun oraliqning ${least ? 'pastki' : 'yuqori'} chegarasi kerak.`,
        `Нужна ${least ? 'нижняя' : 'верхняя'} граница.`,
        `You need the ${least ? 'lower' : 'upper'} end of the range.`,
      ),
      T(
        `Shu foizni ${N} ga qo'llang.`,
        `Примените этот процент к ${N}.`,
        `Apply that percentage to ${N}.`,
      ),
    ),
    `Rational(${p} ${least ? '-' : '+'} ${e}, 100)*${N}`,
  );
}

function meaningOfMargin(r: Rng): Draft {
  const m = r.int(12, 90);
  const e = r.pick([1.5, 2.1, 2.5, 3.2, 0.8, 1.2]);
  const n = r.int(8, 40) * 10;
  const what = r.pick([
    [
      "daryodagi baliqlarning o'rtacha uzunligi (sm)",
      'средняя длина рыб в реке (см)',
      'the mean length, in centimeters, of the fish in a river',
      'baliq',
      'рыб',
      'fish',
    ],
    [
      "zavod mahsulotlarining o'rtacha og'irligi (g)",
      'средняя масса изделий завода (г)',
      'the mean mass, in grams, of the parts made at a factory',
      'mahsulot',
      'изделий',
      'parts',
    ],
  ]);
  const L = (v: number, l: 'uz' | 'ru' | 'en') => dcm(round(v, 1), l);
  return concept(
    TL(
      (l) =>
        ({
          uz: `${n} ta ${what[3]}dan iborat tasodifiy tanlanma asosida ${what[0]} $${m}$ deb baholandi, xatolik chegarasi $${L(e, 'uz')}$. Qaysi xulosa eng o'rinli?`,
          ru: `По случайной выборке (${n} ${what[4]}) оценили: ${what[1]} равна $${m}$, погрешность $${L(e, 'ru')}$. Какой вывод наиболее обоснован?`,
          en: `Based on a random sample of ${n} ${what[5]}, ${what[2]} is estimated to be $${m}$, with an associated margin of error of $${L(e, 'en')}$. Which of the following is the most appropriate conclusion?`,
        })[l],
    ),
    TL(
      (l) =>
        ({
          uz: `Umumiy o'rtacha $${L(m - e, 'uz')}$ bilan $${L(m + e, 'uz')}$ orasida bo'lishi ishonarli`,
          ru: `Правдоподобно, что общее среднее лежит между $${L(m - e, 'ru')}$ и $${L(m + e, 'ru')}$`,
          en: `It is plausible that the mean for all the ${what[5]} is between $${L(m - e, 'en')}$ and $${L(m + e, 'en')}$.`,
        })[l],
    ),
    [
      TL(
        (l) =>
          ({
            uz: `Har bir ${what[3]}ning o'lchami $${L(m - e, 'uz')}$ bilan $${L(m + e, 'uz')}$ orasida`,
            ru: `Каждое значение лежит между $${L(m - e, 'ru')}$ и $${L(m + e, 'ru')}$`,
            en: `Every one of the ${what[5]} measures between $${L(m - e, 'en')}$ and $${L(m + e, 'en')}$.`,
          })[l],
      ),
      TL(
        (l) =>
          ({
            uz: `Umumiy o'rtacha aniq $${m}$ ga teng`,
            ru: `Общее среднее в точности равно $${m}$`,
            en: `The mean for all the ${what[5]} is exactly $${m}$.`,
          })[l],
      ),
      TL(
        (l) =>
          ({
            uz: `Tanlanmadagi o'lchovlarning $${L(e, 'uz')}\\%$ i xato bajarilgan`,
            ru: `$${L(e, 'ru')}\\%$ измерений в выборке ошибочны`,
            en: `$${L(e, 'en')}\\%$ of the measurements in the sample were made incorrectly.`,
          })[l],
      ),
    ],
    [
      T(
        `Xatolik chegarasi butun to'plamning o'rtachasi haqida, alohida obyektlar haqida emas.`,
        `Погрешность относится к среднему всей совокупности, а не к отдельным объектам.`,
        `The margin of error is about the mean of the whole population, not about individual objects.`,
      ),
      TL((l) => `$${m} \\pm ${L(e, l)}$: $${L(m - e, l)}$ … $${L(m + e, l)}$`),
    ],
    H(
      T(
        `Baho nimaga tegishli: bittasigami yoki o'rtachagami?`,
        `К чему относится оценка: к одному объекту или к среднему?`,
        `What does the estimate describe: one object or the mean?`,
      ),
      T(
        `Tanlanma aniq qiymatni bermaydi, faqat ishonarli oraliqni beradi.`,
        `Выборка не даёт точного значения, только правдоподобный промежуток.`,
        `A sample never gives the exact value, only a plausible range.`,
      ),
      T(
        `«every» va «exactly» so'zlari bor variantlardan ehtiyot bo'ling.`,
        `Осторожно с вариантами, где есть «every» и «exactly».`,
        `Be careful with choices that say "every" or "exactly".`,
      ),
    ),
  );
}

function sampleEstimate(r: Rng): Draft {
  const n = r.pick([40, 50, 60, 80, 120, 150]);
  const k = r.int(2, 9);
  const mult = r.int(12, 60);
  const N = n * mult;
  const bad = k * r.int(1, 2);
  if (bad >= n / 3) return sampleEstimate(r);
  return num(
    T(
      `Zavod bir kunda ${N} ta lampa ishlab chiqardi. Tasodifiy tanlangan ${n} ta lampadan ${bad} tasi yaroqsiz chiqdi. Shu tanlanmaga ko'ra kunlik mahsulotda nechta yaroqli lampa bor deb baholash mumkin?`,
      `Завод за день выпустил ${N} ламп. Из ${n} случайно отобранных ${bad} оказались бракованными. Сколько годных ламп, по этой выборке, можно ожидать в дневном выпуске?`,
      `A factory produced ${N} lightbulbs in one day. In a random sample of ${n} of these lightbulbs, ${bad} were defective. Based on the sample, what is the best estimate of the number of lightbulbs produced that day that were not defective?`,
    ),
    N - bad * mult,
    [
      T(
        `Yaroqlilar ulushi: $\\frac{${n - bad}}{${n}}$.`,
        `Доля годных: $\\frac{${n - bad}}{${n}}$.`,
        `The fraction that is not defective is $\\frac{${n - bad}}{${n}}$.`,
      ),
      S(`$${N}\\cdot \\frac{${n - bad}}{${n}} = ${N - bad * mult}$`),
    ],
    H(
      T(
        `Savol yaroqsizlarni emas, yaroqlilarni so'rayapti («not defective»).`,
        `Спрашивают о годных («not defective»), а не о браке.`,
        `The question asks about bulbs that are not defective.`,
      ),
      T(
        `Tanlanmadagi ulush butun partiyadagi ulushga yaqin.`,
        `Доля в выборке близка к доле во всей партии.`,
        `The fraction in the sample estimates the fraction of all the bulbs.`,
      ),
      S(`$\\frac{${n} - ${bad}}{${n}}$`),
    ),
    `${N}*Rational(${n} - ${bad}, ${n})`,
  );
}

function betterMargin(r: Rng): Draft {
  const p = r.int(30, 60);
  const e1 = r.int(5, 8);
  const e2 = r.int(1, 3);
  const q = p + r.int(1, 4);
  const s = r.pick(POLL);
  const o = O(
    [
      "Ikkinchi tanlanmaning hajmi kattaroq bo'lgan",
      'Вторая выборка была больше',
      'The second sample was larger than the first sample.',
    ],
    [
      "Birinchi tanlanmaning hajmi kattaroq bo'lgan",
      'Первая выборка была больше',
      'The first sample was larger than the second sample.',
    ],
    [
      "Ikkinchi so'rovda ko'proq odam noto'g'ri javob bergan",
      'Во втором опросе больше людей ответили неверно',
      'More people gave incorrect answers in the second survey.',
    ],
    [
      "Ikkinchi tanlanma tasodifiy bo'lmagan",
      'Вторая выборка была неслучайной',
      'The second sample was not selected at random.',
    ],
  );
  return concept(
    T(
      `Bir xil usulda ikki tasodifiy tanlanma olindi va ${s[0]}ning necha foizi ${s[3]} — shu baholandi. Birinchisi: ${p}%, xatolik chegarasi ${e1}%. Ikkinchisi: ${q}%, xatolik chegarasi ${e2}%. Xatolik chegarasi farqini eng yaxshi nima tushuntiradi?`,
      `Двумя случайными выборками одинаковым методом оценили долю ${s[1]}, которые ${s[4]}. Первая: ${p}% с погрешностью ${e1}%. Вторая: ${q}% с погрешностью ${e2}%. Что лучше всего объясняет разницу погрешностей?`,
      `Two random samples were selected, using the same method, to estimate the percentage of the ${s[2]} who ${s[5]}. The estimate from the first sample was ${p}%, with a margin of error of ${e1}%. The estimate from the second sample was ${q}%, with a margin of error of ${e2}%. Which of the following is the most appropriate reason for the difference in the margins of error?`,
    ),
    o[0]!,
    o.slice(1),
    [
      T(
        `Usul bir xil bo'lsa, tanlanma qancha katta bo'lsa, xatolik chegarasi shuncha kichik.`,
        `При одинаковом методе чем больше выборка, тем меньше погрешность.`,
        `With the same method, a larger sample gives a smaller margin of error.`,
      ),
      T(
        `Ikkinchi xatolik (${e2}%) kichikroq — demak ikkinchi tanlanma kattaroq.`,
        `Вторая погрешность (${e2}%) меньше — значит, вторая выборка больше.`,
        `The second margin (${e2}%) is smaller, so the second sample was larger.`,
      ),
    ],
    H(
      T(
        `Xatolik chegarasi odamlarning xato javobi haqida emas.`,
        `Погрешность — не об ошибочных ответах людей.`,
        `Margin of error is not about people answering incorrectly.`,
      ),
      T(
        `Ko'proq odamdan so'ralsa, baho aniqroq bo'ladimi?`,
        `Становится ли оценка точнее, если опросить больше людей?`,
        `Does asking more people make the estimate more precise?`,
      ),
      T(
        `Qaysi tanlanmaning xatoligi kichik?`,
        `У какой выборки погрешность меньше?`,
        `Which sample has the smaller margin of error?`,
      ),
    ),
  );
}

// ───────────────────────────── evaluating claims ─────────────────────────────

const STUDY: {
  g: [string, string, string];
  t: [string, string, string];
  e: [string, string, string];
}[] = [
  {
    g: [
      'Bir shaharning 65 yoshdan katta aholisi',
      'жители города старше 65 лет',
      'the residents of a town who are over 65 years old',
    ],
    t: [
      'har kuni 30 daqiqa piyoda yurish',
      'ежедневная 30-минутная прогулка',
      'walking for 30 minutes each day',
    ],
    e: ['uyqu sifati', 'качество сна', 'sleep quality'],
  },
  {
    g: [
      'Bir kollejning birinchi kurs talabalari',
      'первокурсники одного колледжа',
      'the first-year students at a college',
    ],
    t: ["qo'lda konspekt yozish", 'конспектирование от руки', 'taking notes by hand'],
    e: ['imtihon ballari', 'баллы на экзамене', 'exam scores'],
  },
  {
    g: [
      "Bir viloyatdagi pomidor yetishtiruvchi fermer xo'jaliklari",
      'томатные фермы одной области',
      'the tomato farms in a region',
    ],
    t: ["yangi o'g'itdan foydalanish", 'новое удобрение', 'using a new fertilizer'],
    e: ['hosil miqdori', 'урожай', 'crop yield'],
  },
  {
    g: ['Bir kompaniyaning xodimlari', 'сотрудники одной компании', 'the employees of a company'],
    t: ['moslashuvchan ish vaqti', 'гибкий график', 'having a flexible work schedule'],
    e: ['ishdan mamnuniyat', 'удовлетворённость работой', 'job satisfaction'],
  },
];

function bestSample(r: Rng): Draft {
  const s = r.pick([
    [
      "maktabdagi 900 o'quvchining sport to'garagiga munosabati",
      'отношение 900 учеников школы к спортивной секции',
      'the opinions of all 900 students at a school about a new sports program',
      "maktab ro'yxatidan tasodifiy tanlangan",
      'случайно выбранных из списка школы',
      'selected at random from a list of all students at the school',
      'sport zalidan chiqayotgan',
      'выходящих из спортзала',
      'leaving the gym after practice',
      'ixtiyoriy yozilgan',
      'записавшихся добровольно',
      'who volunteer to respond to an online post',
      'bitta sinfdan olingan',
      'из одного класса',
      'in one mathematics class',
    ],
    [
      'shahar aholisining yangi parkka munosabati',
      'мнение жителей города о новом парке',
      'the opinions of all the residents of a city about a proposed park',
      "aholi ro'yxatidan tasodifiy tanlangan",
      'случайно выбранных из списка жителей',
      'selected at random from a list of all residents of the city',
      'mavjud parkda sayr qilayotgan',
      'гуляющих в существующем парке',
      'visiting an existing park',
      "saytdagi so'rovga o'zi javob bergan",
      'самостоятельно ответивших на сайте',
      'who choose to respond to a survey on a website',
      "park yonidagi bitta ko'chada yashovchi",
      'живущих на одной улице у парка',
      'who live on one street next to the park site',
    ],
  ]);
  const n = r.int(5, 20) * 10;
  const o = (i: number) =>
    T(
      `${n} nafar ${s[i]} odamdan so'rash`,
      `Опросить ${n} человек, ${s[i + 1]}`,
      `Survey ${n} people ${s[i + 2]}.`,
    );
  return concept(
    T(
      `Tadqiqotchi ${n} kishidan so'rab, ${s[0]}ni bilmoqchi. Qaysi usul eng ishonchli natija beradi?`,
      `Исследователь хочет узнать ${s[1]}, опросив ${n} человек. Какой способ отбора даст самый надёжный результат?`,
      `A researcher will survey ${n} people to learn about ${s[2]}. Which of the following sampling methods is most likely to produce a reliable estimate?`,
    ),
    o(3),
    [o(6), o(9), o(12)],
    [
      T(
        `Butun guruhdan tasodifiy tanlash hammaga teng imkon beradi.`,
        `Случайный отбор из всей группы даёт всем равный шанс.`,
        `Random selection from the entire population gives everyone an equal chance.`,
      ),
      T(
        `Qolgan usullarda ma'lum fikrdagi odamlar ko'proq tushib qoladi.`,
        `В остальных случаях чаще попадают люди с определённым мнением.`,
        `The other methods over-represent people with a particular opinion.`,
      ),
    ],
    H(
      T(
        `Kim tanlanmaga tushishi mumkin, kim tusha olmaydi?`,
        `Кто может попасть в выборку, а кто нет?`,
        `Who can end up in the sample, and who cannot?`,
      ),
      T(
        `Tanlanma o'rganilayotgan butun guruhdan olinishi kerak.`,
        `Выборка должна браться из всей изучаемой группы.`,
        `The sample must come from the entire population of interest.`,
      ),
      T(
        `«at random» iborasini qidiring.`,
        `Ищите слова «at random».`,
        `Look for the words "at random".`,
      ),
    ),
  );
}

function designConclusion(r: Rng): Draft {
  const s = r.pick(STUDY);
  const n = r.int(6, 40) * 10;
  const sel = r.int(0, 1) === 0; // random selection
  const asg = r.int(0, 1) === 0; // random assignment
  const cause = asg;
  const gen = sel;
  const o = [
    T(
      `${cap(s.t[0])} ${s.e[0]}ga ta'sir qiladi va bu ${s.g[0].toLowerCase()} uchun o'rinli`,
      `${cap(s.t[1])} влияет на ${s.e[1]}, и это верно для всей группы: ${s.g[1]}`,
      `There is evidence that ${s.t[2]} causes a change in ${s.e[2]} for all of ${s.g[2]}.`,
    ),
    T(
      `${cap(s.t[0])} ${s.e[0]}ga ta'sir qiladi, lekin faqat tadqiqot qatnashchilari uchun`,
      `${cap(s.t[1])} влияет на ${s.e[1]}, но только у участников исследования`,
      `There is evidence that ${s.t[2]} causes a change in ${s.e[2]}, but only for those who took part in the study.`,
    ),
    T(
      `${cap(s.t[0])} va ${s.e[0]} orasida bog'lanish bor va u ${s.g[0].toLowerCase()} uchun o'rinli, lekin sabab-oqibat haqida aytib bo'lmaydi`,
      `Между фактором «${s.t[1]}» и показателем «${s.e[1]}» есть связь для всей группы (${s.g[1]}), но о причине говорить нельзя`,
      `There is an association between ${s.t[2]} and ${s.e[2]} for all of ${s.g[2]}, but it is not evidence of cause and effect.`,
    ),
    T(
      `Bog'lanish faqat tadqiqot qatnashchilarida kuzatilgan, sabab-oqibat haqida ham aytib bo'lmaydi`,
      `Связь есть только у участников исследования, о причине говорить нельзя`,
      `There is an association between ${s.t[2]} and ${s.e[2]}, but only for those who took part in the study, and it is not evidence of cause and effect.`,
    ),
  ];
  const i = (cause ? 0 : 2) + (gen ? 0 : 1);
  return concept(
    T(
      `${s.g[0]} o'rganilmoqda. Tadqiqotda ${n} nafar qatnashchi bor: ular ${sel ? 'shu guruhdan tasodifiy tanlangan' : 'ixtiyoriy yozilgan'}. ${asg ? `Qatnashchilar tasodifiy ravishda ikki guruhga bo'lindi, faqat bittasida ${s.t[0]} qo'llandi` : `Qaysi qatnashchida ${s.t[0]} borligi shunchaki kuzatildi, guruhlarga ajratilmadi`}. Ikki guruhda ${s.e[0]} sezilarli farq qildi. Qaysi xulosa o'rinli?`,
      `Изучаются ${s.g[1]}. В исследовании ${n} участников: они ${sel ? 'случайно выбраны из этой группы' : 'записались добровольно'}. ${asg ? `Участников случайно разделили на две группы, фактор «${s.t[1]}» применили только в одной` : `Фактор «${s.t[1]}» просто наблюдали, участников никто не распределял`}. Показатель «${s.e[1]}» в двух группах заметно различался. Какой вывод обоснован?`,
      `A study was conducted about ${s.g[2]}. The ${n} participants ${sel ? 'were selected at random from this group' : 'volunteered for the study'}. ${asg ? `The participants were randomly assigned to one of two groups, and only one of the groups was assigned ${s.t[2]}` : `The researchers recorded which participants were already ${s.t[2]} and did not assign anyone to a group`}. There was a significant difference in ${s.e[2]} between the two groups. Which conclusion is best supported by the study?`,
    ),
    o[i]!,
    o.filter((_, j) => j !== i),
    [
      asg
        ? T(
            `Tasodifiy taqsimlash (random assignment) bor — sabab-oqibat haqida gapirish mumkin.`,
            `Есть случайное распределение (random assignment) — можно говорить о причине.`,
            `There was random assignment, so a cause-and-effect conclusion is possible.`,
          )
        : T(
            `Tasodifiy taqsimlash yo'q — faqat bog'lanish haqida gapirish mumkin.`,
            `Случайного распределения нет — можно говорить только о связи.`,
            `There was no random assignment, so only an association can be concluded.`,
          ),
      sel
        ? T(
            `Tasodifiy tanlash (random selection) bor — xulosa butun guruhga tegishli.`,
            `Есть случайный отбор (random selection) — вывод верен для всей группы.`,
            `There was random selection, so the result can be generalized to the whole group.`,
          )
        : T(
            `Qatnashchilar ko'ngillilar — xulosa faqat ularga tegishli.`,
            `Участники — добровольцы, вывод касается только их.`,
            `The participants were volunteers, so the result applies only to them.`,
          ),
    ],
    H(
      T(
        `Ikki alohida savol: qatnashchilar qanday tanlangan? Guruhlarga qanday bo'lingan?`,
        `Два разных вопроса: как отобрали участников и как распределили по группам?`,
        `Two separate questions: how were participants selected, and how were they assigned to groups?`,
      ),
      T(
        `Tasodifiy tanlash — umumlashtirish mumkin.`,
        `Случайный отбор — можно обобщать.`,
        `Random selection lets you generalize.`,
      ),
      T(
        `Tasodifiy taqsimlash — sabab haqida aytish mumkin.`,
        `Случайное распределение — можно говорить о причине.`,
        `Random assignment lets you talk about cause.`,
      ),
    ),
  );
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function whyInvalid(r: Rng): Draft {
  const s = r.pick([
    [
      "Jurnal o'z saytida so'rov o'tkazdi va javob bergan {n} kishining {p}% i sport zaliga qatnashini aytdi",
      'Журнал провёл опрос на своём сайте, и {p}% из {n} ответивших сказали, что ходят в спортзал',
      'A fitness magazine posted a survey on its website, and {p}% of the {n} people who responded said that they go to a gym every week',
      'mamlakatdagi barcha kattalarning {p}% i sport zaliga qatnaydi',
      '{p}% всех взрослых в стране ходят в спортзал',
      '{p}% of all adults in the country go to a gym every week',
    ],
    [
      "Kutubxonachi kutubxonadagi {n} kishidan so'radi: {p}% i oyiga kamida uchta kitob o'qir ekan",
      'Библиотекарь опросил {n} посетителей библиотеки: {p}% читают не меньше трёх книг в месяц',
      'A librarian asked {n} people in the library, and {p}% said that they read at least three books per month',
      "shahar aholisining {p}% i oyiga kamida uchta kitob o'qiydi",
      '{p}% жителей города читают не меньше трёх книг в месяц',
      '{p}% of all residents of the city read at least three books per month',
    ],
    [
      "Avtobus bekatida {n} kishidan so'raldi: {p}% i ishga jamoat transportida borishini aytdi",
      'На остановке опросили {n} человек: {p}% ездят на работу общественным транспортом',
      'A researcher asked {n} people at a bus stop, and {p}% said that they use public transportation to get to work',
      'shaharda ishlaydiganlarning {p}% i jamoat transportidan foydalanadi',
      '{p}% всех работающих жителей города пользуются общественным транспортом',
      '{p}% of all workers in the city use public transportation to get to work',
    ],
  ]);
  const n = r.int(8, 60) * 10;
  const p = r.int(56, 92);
  const f = (i: number) => s[i]!.replace('{n}', String(n)).replace('{p}', String(p));
  const o = O(
    [
      'Tanlanma butun guruhni ifodalamaydi',
      'Выборка не представляет всю группу',
      'The people surveyed are not representative of the entire population.',
    ],
    [
      "Tanlanma hajmi butun guruhga teng bo'lishi kerak edi",
      'Нужно было опросить всю группу целиком',
      'The entire population must be surveyed to make any estimate.',
    ],
    [
      "Foiz 50% dan katta bo'lgani uchun",
      'Потому что процент больше 50%',
      'The percentage is greater than 50%.',
    ],
    [
      "Savolga faqat «ha» yoki «yo'q» deb javob berilgani uchun",
      'Потому что на вопрос отвечали только «да» или «нет»',
      'The survey question had only two possible answers.',
    ],
  );
  return concept(
    T(
      `${f(0)}. Shundan «${f(3)}» degan xulosa chiqarildi. Bu xulosa nima uchun o'rinli emas?`,
      `${f(1)}. Из этого сделали вывод: «${f(4)}». Почему вывод необоснован?`,
      `${f(2)}. The conclusion was then drawn that ${f(5)}. Which of the following best explains why this conclusion is not valid?`,
    ),
    o[0]!,
    o.slice(1),
    [
      T(
        `So'ralganlar tasodifiy tanlanmagan: aynan shu joyda shunday javob beradiganlar ko'proq.`,
        `Опрошенные не выбраны случайно: в этом месте чаще встречаются люди с таким ответом.`,
        `The people were not selected at random: people who answer this way are more common in that place.`,
      ),
      T(
        `Shuning uchun natijani butun guruhga umumlashtirib bo'lmaydi.`,
        `Поэтому результат нельзя распространить на всю группу.`,
        `So the result cannot be generalized to the entire population.`,
      ),
    ],
    H(
      T(
        `Kimdan so'ralgan va xulosa kim haqida?`,
        `Кого спросили и о ком вывод?`,
        `Who was asked, and who is the conclusion about?`,
      ),
      T(
        `So'ralganlar tasodifiy tanlanganmi?`,
        `Выбирали ли людей случайно?`,
        `Were the people selected at random?`,
      ),
      T(
        `Shu joydagi odamlar boshqalardan farq qilmaydimi?`,
        `Не отличаются ли люди в этом месте от остальных?`,
        `Might the people in this place be different from everyone else?`,
      ),
    ),
  );
}

export const DATA_EXTRA: Record<string, Extra> = {
  'sat-psda-ratios': {
    easy: [ratioValue, density],
    medium: [twoUnits, printers],
    hard: [areaUnits, ratioChain],
  },
  'sat-psda-percent': {
    easy: [whatPercent],
    medium: [percentChange, percentGreater],
    hard: [percentOfPercent, netPercent, reversePercent],
  },
  'sat-psda-one-var': {
    easy: [missingValue, freqMedian],
    medium: [freqMean, boxPlot],
    hard: [dotPlotSD, groupMean, outlier],
  },
  'sat-psda-two-var': {
    easy: [lineGraph, barRead],
    medium: [fitLine, aboveLine],
    hard: [residual, linOrExp],
  },
  'sat-psda-probability': {
    easy: [notProb],
    medium: [condProb, missingCell],
    hard: [unknownCount, condNot],
  },
  'sat-psda-inference': {
    easy: [marginInterval],
    medium: [sampleEstimate, marginCount],
    hard: [meaningOfMargin, betterMargin],
  },
  'sat-psda-claims': {
    easy: [bestSample],
    medium: [whyInvalid],
    hard: [designConclusion],
  },
};
