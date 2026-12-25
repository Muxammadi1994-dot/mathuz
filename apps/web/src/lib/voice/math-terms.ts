/**
 * Mathematical terminology for speech: how a teacher reads units (km, sm², km/soat), letters (A, B, α),
 * abbreviations (EKUB, т.е.) and symbols in Uzbek, Russian and English. Used by math-speech.ts.
 */
export type TermLocale = 'uz' | 'ru' | 'en';

/** Russian plural form for a count: 1 километр, 2 километра, 5 километров (fractions use the "few" form). */
export function ruPlural(count: string, forms: [string, string, string]): string {
  if (/[.,]/.test(count)) return forms[1];
  const n = Math.abs(Number(count)) % 100;
  const d = n % 10;
  if (n >= 11 && n <= 14) return forms[2];
  if (d === 1) return forms[0];
  if (d >= 2 && d <= 4) return forms[1];
  return forms[2];
}

export interface Unit {
  uz: string;
  ru: [string, string, string];
  en: [string, string];
  /** speed-like units are read "per": uz "soatiga 60 kilometr", ru "60 километров в час" */
  per?: { uz: string; ru: string; en: string };
}

const u = (uz: string, ru: [string, string, string], en: [string, string]): Unit => ({
  uz,
  ru,
  en,
});

const BASE_UNITS: Record<string, Unit> = {
  mm: u('millimetr', ['миллиметр', 'миллиметра', 'миллиметров'], ['millimeter', 'millimeters']),
  sm: u('santimetr', ['сантиметр', 'сантиметра', 'сантиметров'], ['centimeter', 'centimeters']),
  dm: u('detsimetr', ['дециметр', 'дециметра', 'дециметров'], ['decimeter', 'decimeters']),
  m: u('metr', ['метр', 'метра', 'метров'], ['meter', 'meters']),
  km: u('kilometr', ['километр', 'километра', 'километров'], ['kilometer', 'kilometers']),
  mg: u('milligramm', ['миллиграмм', 'миллиграмма', 'миллиграммов'], ['milligram', 'milligrams']),
  g: u('gramm', ['грамм', 'грамма', 'граммов'], ['gram', 'grams']),
  kg: u('kilogramm', ['килограмм', 'килограмма', 'килограммов'], ['kilogram', 'kilograms']),
  ts: u('tsentner', ['центнер', 'центнера', 'центнеров'], ['centner', 'centners']),
  t: u('tonna', ['тонна', 'тонны', 'тонн'], ['ton', 'tons']),
  ml: u('millilitr', ['миллилитр', 'миллилитра', 'миллилитров'], ['milliliter', 'milliliters']),
  l: u('litr', ['литр', 'литра', 'литров'], ['liter', 'liters']),
  // Uzbek "ga" is far more often the case suffix ("1000 ga"), so hectares are only "га"/"ha"
  gektar: u('gektar', ['гектар', 'гектара', 'гектаров'], ['hectare', 'hectares']),
  sek: u('sekund', ['секунда', 'секунды', 'секунд'], ['second', 'seconds']),
  min: u('minut', ['минута', 'минуты', 'минут'], ['minute', 'minutes']),
  soat: u('soat', ['час', 'часа', 'часов'], ['hour', 'hours']),
  sutka: u('sutka', ['сутки', 'суток', 'суток'], ['day', 'days']),
  "so'm": u("so'm", ['сум', 'сума', 'сумов'], ['sum', 'sums']),
  rubl: u('rubl', ['рубль', 'рубля', 'рублей'], ['ruble', 'rubles']),
  kVt: u('kilovatt', ['киловатт', 'киловатта', 'киловатт'], ['kilowatt', 'kilowatts']),
  'kVt·soat': u(
    'kilovatt-soat',
    ['киловатт-час', 'киловатт-часа', 'киловатт-часов'],
    ['kilowatt-hour', 'kilowatt-hours'],
  ),
};

/** Spellings of the same unit in the three languages (and common Latin/Cyrillic variants). */
const ALIASES: Record<string, string> = {
  cm: 'sm',
  см: 'sm',
  мм: 'mm',
  дм: 'dm',
  м: 'm',
  км: 'km',
  мг: 'mg',
  г: 'g',
  гр: 'g',
  кг: 'kg',
  ц: 'ts',
  т: 't',
  мл: 'ml',
  л: 'l',
  L: 'l',
  га: 'gektar',
  ha: 'gektar',
  s: 'sek',
  sec: 'sek',
  с: 'sek',
  сек: 'sek',
  мин: 'min',
  h: 'soat',
  hr: 'soat',
  ч: 'soat',
  час: 'soat',
  "so'm": "so'm",
  'so‘m': "so'm",
  "so'mlik": "so'm",
  сум: "so'm",
  руб: 'rubl',
  'руб.': 'rubl',
  кВт: 'kVt',
  kW: 'kVt',
  'kVt·s': 'kVt·soat',
  'kVt*soat': 'kVt·soat',
  'kVt-soat': 'kVt·soat',
  'кВт·ч': 'kVt·soat',
  kWh: 'kVt·soat',
};

const PER: Record<string, { uz: string; ru: string; en: string }> = {
  soat: { uz: 'soatiga', ru: 'в час', en: 'per hour' },
  sek: { uz: 'sekundiga', ru: 'в секунду', en: 'per second' },
  min: { uz: 'minutiga', ru: 'в минуту', en: 'per minute' },
  sutka: { uz: 'sutkasiga', ru: 'в сутки', en: 'per day' },
  kg: { uz: 'kilogrammiga', ru: 'за килограмм', en: 'per kilogram' },
  l: { uz: 'litriga', ru: 'за литр', en: 'per liter' },
  m: { uz: 'metriga', ru: 'за метр', en: 'per meter' },
};

const lookup = (s: string): Unit | undefined => {
  const k = ALIASES[s] ?? s;
  return BASE_UNITS[k];
};

/** Every unit spelling, longest first (for regular expressions). */
export const UNIT_SPELLINGS: string[] = [
  ...new Set([...Object.keys(BASE_UNITS), ...Object.keys(ALIASES)]),
].sort((a, b) => b.length - a.length);

/** Parses "km", "sm²", "sm^2", "m3", "km/soat", "м/с" into a unit with power and an optional "per" unit. */
export function parseUnit(
  raw: string,
): { unit: Unit; power: 1 | 2 | 3; per?: { uz: string; ru: string; en: string } } | undefined {
  const s = raw
    .trim()
    .replace(/\^\{?([23])\}?$/, '$1')
    .replace(/[²]$/, '2')
    .replace(/[³]$/, '3');
  const slash = s.split('/');
  if (slash.length === 2) {
    const a = lookup(slash[0]!.trim());
    const perKey = ALIASES[slash[1]!.trim()] ?? slash[1]!.trim();
    const per = PER[perKey];
    if (a && per) return { unit: a, power: 1, per };
    return undefined;
  }
  const m = /^(.+?)([23])?$/.exec(s);
  if (!m) return undefined;
  const unit = lookup(m[1]!);
  if (!unit) return undefined;
  // only length units take a power (sm², m³); "t3" etc. are not units
  const power = (m[2] ? Number(m[2]) : 1) as 1 | 2 | 3;
  if (power > 1 && !['mm', 'sm', 'dm', 'm', 'km'].includes(ALIASES[m[1]!] ?? m[1]!))
    return undefined;
  return { unit, power };
}

const POWER_WORD = {
  uz: { 2: 'kvadrat', 3: 'kub' },
  ru: { 2: 'квадратных', 3: 'кубических' },
  en: { 2: 'square', 3: 'cubic' },
} as const;
const RU_POWER_FORMS = {
  2: ['квадратный', 'квадратных', 'квадратных'],
  3: ['кубический', 'кубических', 'кубических'],
} as const;

/**
 * Reads "<number> <unit>": uz "besh kilometr", "soatiga oltmish kilometr", "o'n ikki kvadrat santimetr";
 * ru "5 километров", "60 километров в час", "12 квадратных сантиметров"; en "5 kilometers".
 * `spoken` is the number already in words (uz) or digits (ru/en).
 */
export function speakQuantity(
  spoken: string,
  digits: string,
  raw: string,
  locale: TermLocale,
): string | undefined {
  const p = parseUnit(raw);
  if (!p) return undefined;
  if (locale === 'uz') {
    const name = p.power > 1 ? `${POWER_WORD.uz[p.power as 2 | 3]} ${p.unit.uz}` : p.unit.uz;
    return p.per ? `${p.per.uz} ${spoken} ${name}` : `${spoken} ${name}`;
  }
  if (locale === 'ru') {
    const noun = ruPlural(digits, p.unit.ru);
    const adj =
      p.power > 1
        ? `${ruPlural(digits, [...RU_POWER_FORMS[p.power as 2 | 3]] as [string, string, string])} `
        : '';
    // "квадратный метр" / "квадратных метров": the noun agrees in the genitive plural after 2+
    const n2 = p.power > 1 && ruPlural(digits, ['a', 'b', 'c']) !== 'a' ? p.unit.ru[2] : noun;
    return `${spoken} ${adj}${n2}${p.per ? ` ${p.per.ru}` : ''}`;
  }
  const one = /^1(\.0+)?$/.test(digits);
  const noun = one ? p.unit.en[0] : p.unit.en[1];
  const adj = p.power > 1 ? `${POWER_WORD.en[p.power as 2 | 3]} ` : '';
  return `${spoken} ${adj}${noun}${p.per ? ` ${p.per.en}` : ''}`;
}

/** A unit on its own (inside \text{} after a formula): uz "santimetr", ru "сантиметров", en "centimeters". */
export function speakUnitWord(raw: string, locale: TermLocale, prev?: string): string | undefined {
  const p = parseUnit(raw);
  if (!p) return undefined;
  const digits = prev && /^-?\d+([.,]\d+)?$/.test(prev) ? prev : '5';
  const q = speakQuantity('', digits, raw, locale);
  return q?.trim();
}

/* ---------- letters ---------- */

export const LETTERS: Record<'uz' | 'ru', Record<string, string>> = {
  uz: {
    a: 'a',
    b: 'be',
    c: 'se',
    d: 'de',
    e: 'e',
    f: 'ef',
    g: 'ge',
    h: 'ha',
    i: 'i',
    j: 'yot',
    k: 'ka',
    l: 'el',
    m: 'em',
    n: 'en',
    o: 'o',
    p: 'pe',
    q: 'ku',
    r: 'er',
    s: 'es',
    t: 'te',
    u: 'u',
    v: 've',
    w: 'dubl-ve',
    x: 'iks',
    y: 'igrek',
    z: 'zet',
  },
  ru: {
    a: 'а',
    b: 'бэ',
    c: 'цэ',
    d: 'дэ',
    e: 'е',
    f: 'эф',
    g: 'гэ',
    h: 'аш',
    i: 'и',
    j: 'йот',
    k: 'ка',
    l: 'эль',
    m: 'эм',
    n: 'эн',
    o: 'о',
    p: 'пэ',
    q: 'ку',
    r: 'эр',
    s: 'эс',
    t: 'тэ',
    u: 'у',
    v: 'вэ',
    w: 'дубль-вэ',
    x: 'икс',
    y: 'игрек',
    z: 'зет',
  },
};

export const GREEK: Record<TermLocale, Record<string, string>> = {
  uz: {
    alpha: 'alfa',
    beta: 'beta',
    gamma: 'gamma',
    delta: 'delta',
    Delta: 'delta',
    epsilon: 'epsilon',
    varepsilon: 'epsilon',
    theta: 'teta',
    lambda: 'lyambda',
    mu: 'myu',
    varphi: 'fi',
    phi: 'fi',
    omega: 'omega',
    Omega: 'omega',
    sigma: 'sigma',
    Sigma: 'sigma',
    rho: 'ro',
    tau: 'tau',
  },
  ru: {
    alpha: 'альфа',
    beta: 'бета',
    gamma: 'гамма',
    delta: 'дельта',
    Delta: 'дельта',
    epsilon: 'эпсилон',
    varepsilon: 'эпсилон',
    theta: 'тета',
    lambda: 'лямбда',
    mu: 'мю',
    varphi: 'фи',
    phi: 'фи',
    omega: 'омега',
    Omega: 'омега',
    sigma: 'сигма',
    Sigma: 'сигма',
    rho: 'ро',
    tau: 'тау',
  },
  en: {
    alpha: 'alpha',
    beta: 'beta',
    gamma: 'gamma',
    delta: 'delta',
    Delta: 'delta',
    epsilon: 'epsilon',
    varepsilon: 'epsilon',
    theta: 'theta',
    lambda: 'lambda',
    mu: 'mu',
    varphi: 'phi',
    phi: 'phi',
    omega: 'omega',
    Omega: 'omega',
    sigma: 'sigma',
    Sigma: 'sigma',
    rho: 'rho',
    tau: 'tau',
  },
};

/** Words for LaTeX commands that are not operators handled elsewhere. */
export const COMMANDS: Record<TermLocale, Record<string, string>> = {
  uz: {
    perp: 'perpendikulyar',
    parallel: 'parallel',
    in: 'tegishli',
    notin: 'tegishli emas',
    cup: 'birlashma',
    cap: 'kesishma',
    subset: 'qism to‘plami',
    emptyset: "bo'sh to'plam",
    varnothing: "bo'sh to'plam",
    Rightarrow: 'demak',
    Leftrightarrow: 'teng kuchli',
    to: 'intiladi',
    rightarrow: 'intiladi',
    lim: 'limit',
    int: 'integral',
    sum: "yig'indi",
    prod: "ko'paytma",
    cot: 'kotangens',
    ctg: 'kotangens',
    tg: 'tangens',
    arcsin: 'arksinus',
    arccos: 'arkkosinus',
    arctan: 'arktangens',
    arctg: 'arktangens',
    lg: "o'nli logarifm",
    exp: 'eksponenta',
    max: 'maksimum',
    min: 'minimum',
    ldots: 'va hokazo',
    dots: 'va hokazo',
    cdots: 'va hokazo',
    cong: 'teng',
    equiv: 'aynan teng',
    forall: 'barcha',
    exists: 'mavjud',
    mathbb: '',
    deg: 'gradus',
    square: 'kvadrat',
    parallelogram: 'parallelogramm',
  },
  ru: {
    perp: 'перпендикулярно',
    parallel: 'параллельно',
    in: 'принадлежит',
    notin: 'не принадлежит',
    cup: 'объединение',
    cap: 'пересечение',
    subset: 'подмножество',
    emptyset: 'пустое множество',
    varnothing: 'пустое множество',
    Rightarrow: 'следовательно',
    Leftrightarrow: 'равносильно',
    to: 'стремится к',
    rightarrow: 'стремится к',
    lim: 'предел',
    int: 'интеграл',
    sum: 'сумма',
    prod: 'произведение',
    cot: 'котангенс',
    ctg: 'котангенс',
    tg: 'тангенс',
    arcsin: 'арксинус',
    arccos: 'арккосинус',
    arctan: 'арктангенс',
    arctg: 'арктангенс',
    lg: 'десятичный логарифм',
    exp: 'экспонента',
    max: 'максимум',
    min: 'минимум',
    ldots: 'и так далее',
    dots: 'и так далее',
    cdots: 'и так далее',
    cong: 'равно',
    equiv: 'тождественно равно',
    forall: 'для всех',
    exists: 'существует',
    mathbb: '',
    deg: 'градусов',
    square: 'квадрат',
    parallelogram: 'параллелограмм',
  },
  en: {
    perp: 'is perpendicular to',
    parallel: 'is parallel to',
    in: 'is in',
    notin: 'is not in',
    cup: 'union',
    cap: 'intersection',
    subset: 'is a subset of',
    emptyset: 'the empty set',
    varnothing: 'the empty set',
    Rightarrow: 'implies',
    Leftrightarrow: 'if and only if',
    to: 'approaches',
    rightarrow: 'approaches',
    lim: 'the limit',
    int: 'the integral',
    sum: 'the sum',
    prod: 'the product',
    cot: 'cotangent',
    ctg: 'cotangent',
    tg: 'tangent',
    arcsin: 'arcsine',
    arccos: 'arccosine',
    arctan: 'arctangent',
    arctg: 'arctangent',
    lg: 'log base ten',
    exp: 'e to the',
    max: 'the maximum',
    min: 'the minimum',
    ldots: 'and so on',
    dots: 'and so on',
    cdots: 'and so on',
    cong: 'is congruent to',
    equiv: 'is identical to',
    forall: 'for all',
    exists: 'there exists',
    mathbb: '',
    deg: 'degrees',
    square: 'square',
    parallelogram: 'parallelogram',
  },
};

/** Abbreviations in prose, read in full. */
export const ABBREVIATIONS: Record<TermLocale, [RegExp, string][]> = {
  uz: [
    [/\bEKUB\b/g, "eng katta umumiy bo'luvchi"],
    [/\bEKUK\b/g, 'eng kichik umumiy karrali'],
    [/\bva h\.k\./g, 'va hokazo'],
    [/\bh\.k\./g, 'hokazo'],
    [/\bva b\./g, 'va boshqalar'],
    [/\bmln\.?(?=\s|$)/g, 'million'],
    [/\bmlrd\.?(?=\s|$)/g, 'milliard'],
    [/\bming\b/g, 'ming'],
    [/№\s*/g, 'raqam '],
    [/\bASS\b/g, 'aniqlanish sohasi'],
    [/\bAS\b/g, 'aniqlanish sohasi'],
    [/\bsh\.k\./g, 'shu kabi'],
    [/\bm-n\b/g, 'masalan'],
    [/\bt\/r\b/g, 'tartib raqami'],
  ],
  // \b does not see Cyrillic letters, so word starts use a lookbehind on letters
  ru: [
    [/НОД/g, 'наибольший общий делитель'],
    [/НОК/g, 'наименьшее общее кратное'],
    [/(?<!\p{L})т\.\s?е\./gu, 'то есть'],
    [/(?<!\p{L})и т\.\s?д\./gu, 'и так далее'],
    [/(?<!\p{L})и т\.\s?п\./gu, 'и тому подобное'],
    [/(?<!\p{L})т\.\s?к\./gu, 'так как'],
    [/(?<!\p{L})т\.\s?н\./gu, 'так называемый'],
    [/(?<!\p{L})млн\.?(?=\s|$)/gu, 'миллионов'],
    [/(?<!\p{L})млрд\.?(?=\s|$)/gu, 'миллиардов'],
    [/(?<!\p{L})тыс\.?(?=\s|$)/gu, 'тысяч'],
    [/№\s*/g, 'номер '],
    [/ОДЗ/g, 'область допустимых значений'],
    [/ЕГЭ/g, 'е гэ э'],
    [/ОГЭ/g, 'о гэ э'],
  ],
  en: [
    [/\bGCD\b/g, 'greatest common divisor'],
    [/\bGCF\b/g, 'greatest common factor'],
    [/\bLCM\b/g, 'least common multiple'],
    [/\be\.g\./g, 'for example'],
    [/\bi\.e\./g, 'that is'],
    [/\betc\./g, 'et cetera'],
    [/\bvs\.?(?=\s)/g, 'versus'],
    [/№\s*/g, 'number '],
  ],
};
