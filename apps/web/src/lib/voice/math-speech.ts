/**
 * Converts text with inline LaTeX ($...$) into language-appropriate spoken text for TTS.
 * e.g. "$x^2$" → uz "iks kvadrat", ru "икс в квадрате", en "x squared".
 * Pure module: used on the server (Azure TTS) and in the browser (Web Speech API).
 */
import {
  ABBREVIATIONS,
  COMMANDS,
  GREEK,
  LETTERS,
  UNIT_SPELLINGS,
  speakQuantity,
  speakUnitWord,
} from './math-terms';

export type SpeechLocale = 'uz' | 'ru' | 'en';

/* ---------- Uzbek numbers in words (the Uzbek voice cannot read digits like 0,25) ---------- */
const UZ_UNITS = [
  'nol',
  'bir',
  'ikki',
  'uch',
  "to'rt",
  'besh',
  'olti',
  'yetti',
  'sakkiz',
  "to'qqiz",
];
const UZ_TENS = [
  '',
  "o'n",
  'yigirma',
  "o'ttiz",
  'qirq',
  'ellik',
  'oltmish',
  'yetmish',
  'sakson',
  "to'qson",
];
const UZ_SCALES = ['', 'ming', 'million', 'milliard', 'trillion'];
const UZ_DENOM = ["o'n", 'yuz', 'ming', "o'n ming", 'yuz ming', 'million'];

function uzBelow1000(n: number): string[] {
  const out: string[] = [];
  const h = Math.floor(n / 100);
  const t = Math.floor((n % 100) / 10);
  const u = n % 10;
  if (h) out.push(...(h === 1 ? ['yuz'] : [UZ_UNITS[h]!, 'yuz']));
  if (t) out.push(UZ_TENS[t]!);
  if (u) out.push(UZ_UNITS[u]!);
  return out;
}

const uzDigits = (d: string) => [...d].map((c) => UZ_UNITS[Number(c)]).join(' ');

/** "125" → "yuz yigirma besh", "1500" → "ming besh yuz". Very long or zero-padded numbers are read digit by digit. */
export function uzInteger(d: string): string {
  if (!/^\d+$/.test(d)) return d;
  if ((d.length > 1 && d.startsWith('0')) || d.length > 15) return uzDigits(d);
  let n = Number(d);
  if (n === 0) return 'nol';
  const groups: string[][] = [];
  for (let scale = 0; n > 0; scale++, n = Math.floor(n / 1000)) {
    const g = n % 1000;
    if (!g) continue;
    const words = g === 1 && scale === 1 ? [] : uzBelow1000(g);
    groups.unshift([...words, UZ_SCALES[scale]!].filter(Boolean));
  }
  return groups.flat().join(' ');
}

/** "0,25" → "nol butun yuzdan yigirma besh". */
export function uzNumber(num: string): string {
  const m = /^(\d+)(?:[.,](\d+))?$/.exec(num);
  if (!m) return num;
  const int = uzInteger(m[1]!);
  const frac = m[2];
  if (!frac) return int;
  if (frac.length > UZ_DENOM.length) return `${int} butun ${uzDigits(frac)}`;
  return `${int} butun ${UZ_DENOM[frac.length - 1]}dan ${uzInteger(String(Number(frac)))}`;
}

/** "3" → "uchinchi", "2" → "ikkinchi". */
export function uzOrdinal(d: string): string {
  const w = uzInteger(d);
  return /[aeiou]$/.test(w) ? `${w}nchi` : `${w}inchi`;
}

/** Attaches an Uzbek case suffix to the last word: ("iks", "ning") → "iksning". */
const uzSuffix = (w: string, suf: string) => (w ? `${w}${suf}` : suf);
const isPhrase = (w: string) => w.trim().includes(' ');

interface Lexicon {
  letters: Record<string, string>;
  plus: string;
  minus: string;
  times: string;
  divide: string;
  equals: string;
  lt: string;
  gt: string;
  le: string;
  ge: string;
  ne: string;
  approx: string;
  pm: string;
  squared: string;
  cubed: string;
  power: (base: string, exp: string) => string;
  frac: (num: string, den: string) => string;
  sqrt: (x: string) => string;
  nroot: (n: string, x: string) => string;
  degrees: string;
  percent: string;
  pi: string;
  table: string;
  decimalSep: string;
  abs: (x: string) => string;
  trig: Record<string, string>;
  infinity: string;
  colon: string;
}

const LEX: Record<SpeechLocale, Lexicon> = {
  uz: {
    letters: LETTERS.uz,
    plus: 'plyus',
    minus: 'minus',
    times: "ko'paytirilgan",
    divide: "bo'lingan",
    equals: 'teng',
    lt: 'kichik',
    gt: 'katta',
    le: 'kichik yoki teng',
    ge: 'katta yoki teng',
    ne: 'teng emas',
    approx: 'taxminan teng',
    pm: 'plyus-minus',
    squared: 'kvadrat',
    cubed: 'kub',
    power: (b, e) => `${uzSuffix(b, 'ning')} ${e} darajasi`,
    frac: (n, d) =>
      isPhrase(n) || isPhrase(d) ? `kasr: surati ${n}, maxraji ${d}` : `${uzSuffix(d, 'dan')} ${n}`,
    sqrt: (x) => `${uzSuffix(x, 'ning')} kvadrat ildizi`,
    nroot: (n, x) =>
      n === 'uch'
        ? `${uzSuffix(x, 'ning')} kub ildizi`
        : `${uzSuffix(x, 'ning')} ${n} darajali ildizi`,
    degrees: 'gradus',
    percent: 'foiz',
    pi: 'pi',
    table: 'jadval',
    decimalSep: ',',
    abs: (x) => `${uzSuffix(x, 'ning')} moduli`,
    trig: { sin: 'sinus', cos: 'kosinus', tan: 'tangens', log: 'logarifm', ln: 'natural logarifm' },
    infinity: 'cheksizlik',
    // in school notation "12 : 3" is division
    colon: "bo'lingan",
  },
  ru: {
    letters: LETTERS.ru,
    plus: 'плюс',
    minus: 'минус',
    times: 'умножить на',
    divide: 'разделить на',
    equals: 'равно',
    lt: 'меньше',
    gt: 'больше',
    le: 'меньше или равно',
    ge: 'больше или равно',
    ne: 'не равно',
    approx: 'приблизительно равно',
    pm: 'плюс-минус',
    squared: 'в квадрате',
    cubed: 'в кубе',
    power: (b, e) => `${b} в степени ${e}`,
    frac: (n, d) => `${n} делить на ${d}`,
    sqrt: (x) => `корень из ${x}`,
    nroot: (n, x) => `корень степени ${n} из ${x}`,
    degrees: 'градусов',
    percent: 'процентов',
    pi: 'пи',
    table: 'таблица',
    decimalSep: ',',
    abs: (x) => `модуль ${x}`,
    trig: {
      sin: 'синус',
      cos: 'косинус',
      tan: 'тангенс',
      log: 'логарифм',
      ln: 'натуральный логарифм',
    },
    infinity: 'бесконечность',
    colon: 'разделить на',
  },
  en: {
    letters: {},
    plus: 'plus',
    minus: 'minus',
    times: 'times',
    divide: 'divided by',
    equals: 'equals',
    lt: 'is less than',
    gt: 'is greater than',
    le: 'is less than or equal to',
    ge: 'is greater than or equal to',
    ne: 'is not equal to',
    approx: 'is approximately',
    pm: 'plus or minus',
    squared: 'squared',
    cubed: 'cubed',
    power: (b, e) => `${b} to the power of ${e}`,
    frac: (n, d) => `${n} over ${d}`,
    sqrt: (x) => `the square root of ${x}`,
    nroot: (n, x) => `the ${n}th root of ${x}`,
    degrees: 'degrees',
    percent: 'percent',
    pi: 'pi',
    table: 'table',
    decimalSep: '.',
    abs: (x) => `the absolute value of ${x}`,
    trig: { sin: 'sine', cos: 'cosine', tan: 'tangent', log: 'log', ln: 'natural log' },
    infinity: 'infinity',
    colon: 'to',
  },
};

/**
 * Numbers written the LaTeX way become plain ones: "1\,000\,000" → "1000000", "3{,}14" → "3.14"
 * (in English "1{,}000" groups thousands). Without this "3{,}14" was read "three, fourteen".
 */
function plainNumbers(s: string, locale: SpeechLocale): string {
  let t = s.replace(/(\d)(?:\\[,;: ]|~)(?=\d{3}(?!\d))/g, '$1');
  if (locale === 'en') t = t.replace(/(\d)\{,\}(?=\d{3}(?!\d))/g, '$1');
  return t.replace(/(\d)\{,\}(?=\d)/g, '$1.');
}

const UZ_FORMULA_SUFFIX = 'ni|ga|ka|qa|da|dan|ning|gacha|dagi|li|lik|mi|ta';
/** Marks where a word part is joined to the spoken formula: "$x$ ni" → "iksni", "$n$-had" → "eninchi had". */
const JOIN = '\uE000';
const ORDINAL = '\uE001';

/** Uzbek endings after formulas, units and abbreviations, as they are spoken. */
function joinUzbekEndings(t: string): string {
  return (
    t
      .replace(/(\S+)\s*\uE001/g, (_, w: string) => `${w}${/[aeiou]$/.test(w) ? 'nchi' : 'inchi'} `)
      .replace(/\s*\uE000\s*/g, '')
      // "10 % ini" → "o'n foizini", "150° li" → "yuz ellik gradusli"
      .replace(
        /(foiz|gradus)\s+(i|ini|iga|idan|ining|ni|ga|da|dan|ning|gacha|li|lik)(?![\p{L}'’ʻ])/gu,
        '$1$2',
      )
      // "EKUK ini" → "karralisini"
      .replace(/(karrali|bo'luvchi)\s*-?(i|ini|iga|idan|ining)(?![\p{L}'’ʻ])/gu, '$1s$2')
      // qirq + ga → "qirqqa", ellik + ga → "ellikka"
      .replace(
        /([kq])ga(cha)?(?![\p{L}'’ʻ])/gu,
        (_, c: string, cha: string | undefined) => `${c}${c}a${cha ?? ''}`,
      )
  );
}

/** Reads a balanced {...} group starting at s[i] === '{'. Returns [content, nextIndex]. */
function readGroup(s: string, i: number): [string, number] {
  if (s[i] !== '{') {
    // single token argument, e.g. x^2 or \frac12
    if (s[i] === '\\') {
      const m = /^\\[a-zA-Z]+/.exec(s.slice(i));
      if (m) return [m[0], i + m[0].length];
    }
    return [s[i] ?? '', i + 1];
  }
  let depth = 0;
  for (let j = i; j < s.length; j++) {
    if (s[j] === '{') depth++;
    else if (s[j] === '}') {
      depth--;
      if (depth === 0) return [s.slice(i + 1, j), j + 1];
    }
  }
  return [s.slice(i + 1), s.length];
}

function speakLetter(ch: string, L: Lexicon): string {
  return L.letters[ch] ?? L.letters[ch.toLowerCase()] ?? ch;
}

/** Converts a LaTeX math expression (without $) to words. */
export function latexToSpeech(tex: string, locale: SpeechLocale): string {
  const L = LEX[locale];
  const out: string[] = [];
  const s = plainNumbers(tex, locale)
    .replace(/\\left|\\right|\\,|\\;|\\!|\\quad|\\displaystyle/g, ' ')
    .replace(/\|([^|]+)\|/g, '\\abs{$1}');
  let i = 0;
  const pushWord = (w: string) => {
    if (w) out.push(w);
  };
  while (i < s.length) {
    const ch = s[i]!;
    if (
      /\s/.test(ch) ||
      ch === '(' ||
      ch === ')' ||
      ch === '{' ||
      ch === '}' ||
      ch === '[' ||
      ch === ']'
    ) {
      i++;
      continue;
    }
    if (ch === '\\') {
      const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i));
      const cmd = m?.[1] ?? '';
      i += m?.[0].length ?? 1;
      switch (cmd) {
        case 'frac':
        case 'dfrac':
        case 'tfrac': {
          const mixed = /\d\s*\\[dt]?frac$/.test(s.slice(0, i));
          const [n, i1] = readGroup(s, i);
          const [d, i2] = readGroup(s, i1);
          i = i2;
          // mixed numbers: 4\frac{1}{3} → "to'rt butun uchdan bir", "4 and 1 over 3"
          if (mixed && /^\d+$/.test(n.trim()) && /^\d+$/.test(d.trim())) {
            if (locale === 'uz') pushWord('butun');
            else if (locale === 'en') pushWord('and');
          }
          // numeric fractions are read the short way even when the numbers are long: "yuzdan yigirma besh"
          if (locale === 'uz' && /^\d+$/.test(n.trim()) && /^\d+$/.test(d.trim()))
            pushWord(`${uzInteger(d.trim())}dan ${uzInteger(n.trim())}`);
          else pushWord(L.frac(latexToSpeech(n, locale), latexToSpeech(d, locale)));
          break;
        }
        case 'sqrt': {
          if (s[i] === '[') {
            const end = s.indexOf(']', i);
            const n = s.slice(i + 1, end);
            const [x, i2] = readGroup(s, end + 1);
            i = i2;
            pushWord(L.nroot(latexToSpeech(n, locale), latexToSpeech(x, locale)));
          } else {
            const [x, i2] = readGroup(s, i);
            i = i2;
            pushWord(L.sqrt(latexToSpeech(x, locale)));
          }
          break;
        }
        case 'abs': {
          const [x, i2] = readGroup(s, i);
          i = i2;
          pushWord(L.abs(latexToSpeech(x, locale)));
          break;
        }
        case 'text':
        case 'mathrm':
        case 'textbf':
        case 'operatorname': {
          const [x, i2] = readGroup(s, i);
          i = i2;
          // units after a number: \text{ km}, \text{sm}^2
          let raw = x.trim();
          const pw = /^\^\{?([23])\}?/.exec(s.slice(i));
          if (pw && /^[^\s\d]+$/.test(raw)) raw += pw[1];
          const unit = speakUnitWord(raw, locale, out[out.length - 1]);
          if (unit) {
            if (pw && raw.endsWith(pw[1]!)) i += pw[0].length;
            pushWord(unit);
          } else if (cmd === 'operatorname' && COMMANDS[locale][x.trim()] !== undefined)
            // the power of \operatorname{tg}^2 is read next
            pushWord(COMMANDS[locale][x.trim()]!);
          else pushWord(x);
          break;
        }
        case 'vec': {
          const [x, i2] = readGroup(s, i);
          i = i2;
          const v = latexToSpeech(x, locale);
          pushWord(
            locale === 'uz' ? `${v} vektor` : locale === 'ru' ? `вектор ${v}` : `vector ${v}`,
          );
          break;
        }
        case 'overline': {
          const [x, i2] = readGroup(s, i);
          i = i2;
          const v = latexToSpeech(x, locale);
          pushWord(
            locale === 'uz' ? `${v} kesma` : locale === 'ru' ? `отрезок ${v}` : `segment ${v}`,
          );
          break;
        }
        case 'begin': {
          const end = s.indexOf('\\end', i);
          const close = end >= 0 ? s.indexOf('}', end) : -1;
          i = close >= 0 ? close + 1 : s.length;
          pushWord(L.table);
          break;
        }
        case 'cdot':
        case 'times':
          pushWord(L.times);
          break;
        case 'div':
          pushWord(L.divide);
          break;
        case 'le':
        case 'leq':
          pushWord(L.le);
          break;
        case 'ge':
        case 'geq':
          pushWord(L.ge);
          break;
        case 'ne':
        case 'neq':
          pushWord(L.ne);
          break;
        case 'approx':
          pushWord(L.approx);
          break;
        case 'pm':
          pushWord(L.pm);
          break;
        case 'pi':
          pushWord(L.pi);
          break;
        case 'infty':
          pushWord(L.infinity);
          break;
        case 'circ':
          pushWord(L.degrees);
          break;
        case '%':
          pushWord(L.percent);
          break;
        case 'log': {
          if (s[i] === '_') {
            const [b, i2] = readGroup(s, i + 1);
            i = i2;
            const base = latexToSpeech(b, locale);
            pushWord(
              locale === 'uz'
                ? `${base} asosli logarifm`
                : locale === 'ru'
                  ? `логарифм по основанию ${base}`
                  : `log base ${base} of`,
            );
          } else pushWord(L.trig.log!);
          break;
        }
        case 'sin':
        case 'cos':
        case 'tan':
        case 'ln':
          pushWord(L.trig[cmd] ?? cmd);
          break;
        case 'sim':
          pushWord({ uz: "o'xshash", ru: 'подобен', en: 'is similar to' }[locale]);
          break;
        case 'triangle':
          pushWord(locale === 'ru' ? 'треугольник' : locale === 'uz' ? 'uchburchak' : 'triangle');
          break;
        case 'angle':
          pushWord(locale === 'ru' ? 'угол' : locale === 'uz' ? 'burchak' : 'angle');
          break;
        case 'mid':
          pushWord('|');
          break;
        default:
          if (GREEK[locale][cmd]) pushWord(GREEK[locale][cmd]!);
          else if (COMMANDS[locale][cmd] !== undefined) pushWord(COMMANDS[locale][cmd]!);
          break; // other unknown commands are skipped silently
      }
      continue;
    }
    if (ch === '^') {
      i++;
      const [e, i2] = readGroup(s, i);
      i = i2;
      const base = out.pop() ?? '';
      if (e === '2') pushWord(locale === 'en' ? `${base} ${L.squared}` : `${base} ${L.squared}`);
      else if (e === '3') pushWord(`${base} ${L.cubed}`);
      else if (e === '\\circ') pushWord(`${base} ${L.degrees}`);
      else if (locale === 'uz' && /^\d+$/.test(e)) pushWord(L.power(base, uzOrdinal(e)));
      else pushWord(L.power(base, latexToSpeech(e, locale)));
      continue;
    }
    if (ch === '_') {
      i++;
      const [sub, i2] = readGroup(s, i);
      i = i2;
      const base = out.pop() ?? '';
      pushWord(`${base} ${latexToSpeech(sub, locale)}`);
      continue;
    }
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(s[i + 1] ?? ''))) {
      const m = /^[0-9]*\.?[0-9]+/.exec(s.slice(i))!;
      pushWord(locale === 'uz' ? uzNumber(m[0]) : m[0].replace('.', L.decimalSep));
      i += m[0].length;
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      pushWord(speakLetter(ch, L));
      i++;
      continue;
    }
    if (ch === "'") {
      // f'(x): "ef shtrix", "эф штрих", "f prime"
      const base = out.pop() ?? '';
      pushWord(`${base} ${locale === 'uz' ? 'shtrix' : locale === 'ru' ? 'штрих' : 'prime'}`);
      i++;
      continue;
    }
    const sym: Record<string, string> = {
      '+': L.plus,
      '-': L.minus,
      '−': L.minus,
      '=': L.equals,
      '<': L.lt,
      '>': L.gt,
      '*': L.times,
      '/': L.divide,
      '%': L.percent,
      ':': L.colon,
      '|': '',
    };
    if (ch in sym) pushWord(sym[ch]!);
    else if (ch === ',' || ch === ';') pushWord(',');
    i++;
  }
  return out.join(' ').replace(/\s+,/g, ',').replace(/\s+/g, ' ').trim();
}

/** Converts mixed text with $...$ formulas into speakable text. */
export function toSpeech(text: string, locale: SpeechLocale): string {
  let src = plainNumbers(text, locale).replace(
    UNIT_AFTER_FORMULA,
    (all, f: string, unit: string) => {
      const word = speakUnitWord(unit, locale, /[\d.]+$/.exec(f)?.[0]);
      return word ? `$${f}$ ${word}` : all;
    },
  );
  if (locale === 'uz')
    src = romanToUzbek(src)
      .replace(FORMULA_ENDING, (_, f: string, suffix: string) => `$${f}$${JOIN}${suffix}`)
      .replace(/\$([a-z])\$-(?=\p{L})/gu, (_, f: string) => `$${f}$${ORDINAL}`);
  const spoken = src
    // "$4$ sm": a bare number in a formula followed by a unit is read as one quantity
    .replace(/\$\s*(-?\d+(?:(?:[.,]|\{,\})\d+)?)\s*\$(?=\s?(?:[^\s$]))/g, (_, n: string) =>
      n.replace('{,}', ','),
    )
    .split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g)
    .map((part) => {
      if (part.startsWith('$$')) return latexToSpeech(part.slice(2, -2), locale);
      if (part.startsWith('$') && part.endsWith('$') && part.length > 1)
        return latexToSpeech(part.slice(1, -1), locale);
      return proseToSpeech(part.replace(/[*_#`]/g, ''), locale);
    })
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
  return locale === 'uz' ? joinUzbekEndings(spoken).replace(/\s+/g, ' ').trim() : spoken;
}

/** Unicode math in ordinary text (x², √, ≤ …) and, for Uzbek, numbers written with digits. */
const UNIT_RE = UNIT_SPELLINGS.map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
/** "5 km", "12 sm²", "60 km/soat", "3,5 kg" — a number with a unit (not followed by more letters). */
const QUANTITY = new RegExp(
  `(-?\\d+(?:[.,]\\d+)?)\\s?((?:${UNIT_RE})(?:\\s?\\/\\s?(?:${UNIT_RE}))?(?:²|³|\\^?[23](?![\\d]))?)(?![\\p{L}'’ʻ])`,
  'gu',
);
const STANDALONE_UNIT = new RegExp(
  `(?<![\\p{L}'’ʻ/])(mm|sm|dm|km|kg|mg|ml|cm|мм|см|дм|км|кг|мг|мл|km\\/soat|км\\/ч|km\\/h|m\\/s|м\\/с)(?![\\p{L}'’ʻ/])`,
  'gu',
);
/** "$1$ soat $=60$ min": a formula that ends with a number (a bare number is read as one quantity) + a unit */
const UNIT_AFTER_FORMULA = new RegExp(
  `\\$([^$]*[^$\\d\\s.,-][^$]*?\\d|[^$\\d\\s.,-]\\d)\\s*\\$\\s?((?:${UNIT_RE})[²³]?)(?![\\p{L}\\d'’ʻ/²³])`,
  'gu',
);
const FORMULA_ENDING = new RegExp(
  `\\$([^$]+)\\$(?:\\s+|-)(${UZ_FORMULA_SUFFIX})(?![\\p{L}'’ʻ])`,
  'gu',
);
const ROMAN = /(?<![\p{L}\d'’ʻ])(I|II|III|IV|VI|VII|VIII|IX)(?:(-)(?=\p{Ll})|(?![\p{L}'’ʻ]))/gu;
const ROMAN_UZ: Record<string, string> = Object.fromEntries(
  ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'].map((r, i) => [
    r,
    uzOrdinal(String(i + 1)),
  ]),
);
/** "II chorak" → "ikkinchi chorak"; a single "I" only next to other Roman numerals ("I, II, III"). */
function romanToUzbek(text: string): string {
  const parts = text.split(/(\$[^$]+\$)/g);
  const several = parts.some(
    (p) => !p.startsWith('$') && /(?<![\p{L}'’ʻ])(II|III|IV)(?![\p{L}'’ʻ])/u.test(p),
  );
  return parts
    .map((p) =>
      p.startsWith('$')
        ? p
        : p.replace(ROMAN, (all, r: string, hyphen?: string) =>
            r === 'I' && !several ? all : `${ROMAN_UZ[r]}${hyphen ? ' ' : ''}`,
          ),
    )
    .join('');
}
const CELSIUS = { uz: 'gradus Selsiy', ru: 'градусов Цельсия', en: 'degrees Celsius' };

/** Abbreviations and quantities with units, read in full ("5 km" → "besh kilometr"). */
/** Words written in capitals that are read as words, not spelled. */
const CAPS_WORDS = new Set(['SAT', 'GRE', 'GMAT', 'PIN', 'OK', 'IT', 'PDF', 'TV', 'USB']);

function termsToSpeech(text: string, locale: SpeechLocale): string {
  let t = text;
  if (locale === 'uz')
    t = t
      // "EKUB(12; 18)": a space, or the voice glues the two words together
      .replace(/\b(EKUB|EKUK)\(/g, '$1 (')
      // school classes: "3V sinf", "5-A sinf" → "uchinchi ve sinf", "beshinchi a sinf"
      .replace(
        /(?<![\d.,])(\d{1,2})-?([A-Z])(?=\s+sinf)/g,
        (_, n: string, l: string) => `${uzOrdinal(n)} ${l}`,
      )
      // "15 000 so'm" is one number
      .replace(/(?<![\d.,])\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?!\d)/g, (n) => n.replace(/\D/g, ''));
  for (const [re, w] of ABBREVIATIONS[locale]) t = t.replace(re, w);
  if (locale !== 'en')
    t = t
      // functions in prose: "tg x", "sin 30°" (never inside a word: "sinf" is a school class)
      .replace(
        /(?<![\p{L}'’ʻ])(arctg|arcsin|arccos|ctg|tg|lg)(?![\p{L}'’ʻ])/gu,
        (_, f: string) => COMMANDS[locale][f]!,
      )
      .replace(
        /(?<![\p{L}'’ʻ])(sin|cos|ln)(?=\s?[\d²³(]|(?:\s[a-z]|\s?[xα-ω])(?![\p{L}'’ʻ]))/gu,
        (_, f: string) => `${LEX[locale].trig[f]!} `,
      )
      // indexed names in prose: "a14", "S28", "x1" → the letter and the number apart
      .replace(/(?<![\p{L}\d'’ʻ])([A-Za-z])(\d+)(?![\p{L}\d])/gu, '$1 $2');
  t = t.replace(/(-?\d+(?:[.,]\d+)?)\s?°\s?C\b/g, (_, n: string) =>
    `${locale === 'uz' ? uzNumber(n.replace('-', '')) : n} ${CELSIUS[locale]}`.replace(
      /^/,
      n.startsWith('-') && locale === 'uz' ? 'minus ' : '',
    ),
  );
  t = t.replace(/°\s?C(?!\p{L})/gu, ` ${CELSIUS[locale]}`);
  t = t.replace(QUANTITY, (all, n: string, unit: string) => {
    const neg = n.startsWith('-');
    const abs = neg ? n.slice(1) : n;
    const spoken = locale === 'uz' ? uzNumber(abs) : abs;
    const q = speakQuantity(spoken, abs.replace(',', '.'), unit, locale);
    if (!q) return all;
    return `${neg ? (locale === 'ru' ? 'минус ' : 'minus ') : ''}${q}`;
  });
  // a unit after a number written in words ("to'rt sm"): multi-letter units are unambiguous
  t = t.replace(STANDALONE_UNIT, (all, unit: string) => speakUnitWord(unit, locale) ?? all);
  // point and segment names in prose (AB, BC, AOB) are spelled letter by letter: "a be", "а бэ"
  if (locale !== 'en')
    t = t.replace(/(?<![\p{L}'’ʻ])([A-Z]{1,4})(?![\p{L}'’ʻ])/gu, (w: string) =>
      CAPS_WORDS.has(w) ? w : [...w].map((c) => LETTERS[locale][c.toLowerCase()] ?? c).join(' '),
    );
  // variables written in prose ("x ni toping", "найдите x"): a lone Latin letter is read by its name
  // ("iks", "икс"); Uzbek one-letter words (u, o, e) stay words
  if (locale !== 'en')
    t = t
      .replace(/(?<![\p{L}\d'’ʻ])([a-z])(?![\p{L}\d'’ʻ])/gu, (w: string) =>
        locale === 'uz' && 'uoe'.includes(w) ? w : (LETTERS[locale][w] ?? w),
      )
      // a case suffix written apart is spoken with the letter: "iks ni" → "iksni"
      .replace(
        new RegExp(
          `(?<![\\p{L}])(${Object.values(LETTERS.uz).join('|')})\\s+(ni|ga|ka|da|dan|ning|gacha)(?=[\\s.,;:!?)]|$)`,
          'gu',
        ),
        (all: string, name: string, suf: string) => (locale === 'uz' ? `${name}${suf}` : all),
      );
  return t;
}

export function proseToSpeech(text: string, locale: SpeechLocale): string {
  const L = LEX[locale];
  let t = termsToSpeech(text, locale)
    .replace(
      /(^|[^A-Za-z])([a-z])\s*([²³])/g,
      (_, pre: string, v: string, p: string) =>
        `${pre}${speakLetter(v, L)} ${p === '²' ? L.squared : L.cubed}`,
    )
    .replace(/²/g, ` ${L.squared}`)
    .replace(/³/g, ` ${L.cubed}`)
    .replace(/\s=\s/g, ` ${L.equals} `)
    .replace(/≤/g, ` ${L.le} `)
    .replace(/≥/g, ` ${L.ge} `)
    .replace(/≠/g, ` ${L.ne} `)
    .replace(/≈/g, ` ${L.approx} `)
    .replace(/±/g, ` ${L.pm} `)
    .replace(/×|·/g, ` ${L.times} `)
    .replace(/÷/g, ` ${L.divide} `)
    .replace(/π/g, ` ${L.pi} `)
    .replace(/∞/g, ` ${L.infinity} `)
    .replace(/√\s*(\S+)/g, (_, x: string) => ` ${L.sqrt(x)} `);
  if (locale !== 'uz')
    return t
      .replace(/°/g, ` ${L.degrees}`)
      .replace(/(\d)\.(\d)/g, (_, a: string, b: string) => `${a}${L.decimalSep}${b}`)
      .replace(/\s{2,}/g, ' ');
  const num = '\\d+(?:[.,]\\d+)?';
  const letter = `(?:${Object.values(LETTERS.uz).join('|')})`;
  t = t
    // "k/x" → "ka bo'lingan iks", "teng masofa / vaqt"; other slashes ("va/yoki") are not division
    .replace(
      new RegExp(`(?<![\\p{L}'’ʻ])(${letter})\\s?/\\s?(?=${letter}(?![\\p{L}'’ʻ]))`, 'gu'),
      `$1 ${L.divide} `,
    )
    .replace(/( teng [^.,;/]{1,40}) \/ /g, `$1 ${L.divide} `)
    // ordinal ranges 3–6-betlar → "uchinchidan oltinchi betlar"
    .replace(
      /(\d+)\s*[–—]\s*(\d+)-(?=[A-Za-zʻ'’])/g,
      (_, a: string, b: string) => `${uzOrdinal(a)}dan ${uzOrdinal(b)} `,
    )
    // ranges 3–6 → "uchdan oltigacha"
    .replace(
      new RegExp(`(\\d+)\\s*[–—]\\s*(\\d+)`, 'g'),
      (_, a: string, b: string) => `${uzInteger(a)}dan ${uzInteger(b)}gacha`,
    )
    // ordinals 3-misol → "uchinchi misol"
    .replace(/(\d+)-(?=[A-Za-zʻ'’])/g, (_, d: string) => `${uzOrdinal(d)} `)
    // simple fractions 3/4 → "to'rtdan uch"
    .replace(
      /(\d+)\s*\/\s*(\d+)/g,
      (_, a: string, b: string) => `${uzInteger(b)}dan ${uzInteger(a)}`,
    )
    .replace(new RegExp(`(${num})\\s*%`, 'g'), (_, n: string) => `${uzNumber(n)} foiz`)
    .replace(new RegExp(`(${num})\\s*°`, 'g'), (_, n: string) => `${uzNumber(n)} gradus`)
    // −3 → "minus uch" (only a sign, not a dash between words)
    .replace(new RegExp(`(^|[\\s(=])[-−](?=\\d)`, 'g'), '$1minus ')
    // "100 ni" → "yuzni": case suffixes written apart from a number are spoken as one word
    .replace(
      new RegExp(`(${num})\\s+(ni|ga|ka|da|dan|ning|gacha|ta)(?=[\\s.,;:!?)]|$)`, 'g'),
      '$1$2',
    )
    .replace(new RegExp(num, 'g'), (n) => uzNumber(n))
    // a sign left between words or in quotes: "maxraj + surat", «−» belgisi
    .replace(/\s?\+\s?/g, ` ${L.plus} `)
    .replace(/\s?−\s?/g, ` ${L.minus} `)
    .replace(/([«“(])\s+/g, '$1')
    .replace(/\s+([»”)])/g, '$1');
  return t.replace(/\s{2,}/g, ' ');
}
