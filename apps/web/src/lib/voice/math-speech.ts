/**
 * Converts text with inline LaTeX ($...$) into language-appropriate spoken text for TTS.
 * e.g. "$x^2$" → uz "iks kvadrat", ru "икс в квадрате", en "x squared".
 * Pure module: used on the server (Azure TTS) and in the browser (Web Speech API).
 */
export type SpeechLocale = 'uz' | 'ru' | 'en';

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
    letters: {
      x: 'iks',
      y: 'igrek',
      z: 'zet',
      a: 'a',
      b: 'be',
      c: 'se',
      k: 'ka',
      n: 'en',
      m: 'em',
      p: 'pe',
      r: 'er',
      t: 'te',
      h: 'ha',
      d: 'de',
      f: 'ef',
      g: 'ge',
    },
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
    power: (b, e) => `${b} ning ${e}-darajasi`,
    frac: (n, d) => `${d} dan ${n}`,
    sqrt: (x) => `${x} ning kvadrat ildizi`,
    nroot: (n, x) => `${x} ning ${n}-darajali ildizi`,
    degrees: 'gradus',
    percent: 'foiz',
    pi: 'pi',
    table: 'jadval',
    decimalSep: ',',
    abs: (x) => `${x} ning moduli`,
    trig: { sin: 'sinus', cos: 'kosinus', tan: 'tangens', log: 'logarifm', ln: 'natural logarifm' },
    infinity: 'cheksizlik',
    colon: 'nisbatda',
  },
  ru: {
    letters: {
      x: 'икс',
      y: 'игрек',
      z: 'зет',
      a: 'а',
      b: 'бэ',
      c: 'цэ',
      k: 'ка',
      n: 'эн',
      m: 'эм',
      p: 'пэ',
      r: 'эр',
      t: 'тэ',
      h: 'аш',
      d: 'дэ',
      f: 'эф',
      g: 'гэ',
    },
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
    colon: 'к',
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
  return L.letters[ch] ?? ch;
}

/** Converts a LaTeX math expression (without $) to words. */
export function latexToSpeech(tex: string, locale: SpeechLocale): string {
  const L = LEX[locale];
  const out: string[] = [];
  const s = tex.replace(/\\left|\\right|\\,|\\;|\\!|\\quad|\\displaystyle/g, ' ');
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
          const [n, i1] = readGroup(s, i);
          const [d, i2] = readGroup(s, i1);
          i = i2;
          pushWord(L.frac(latexToSpeech(n, locale), latexToSpeech(d, locale)));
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
        case 'text':
        case 'mathrm':
        case 'textbf':
        case 'operatorname': {
          const [x, i2] = readGroup(s, i);
          i = i2;
          pushWord(x);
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
        case 'sin':
        case 'cos':
        case 'tan':
        case 'log':
        case 'ln':
          pushWord(L.trig[cmd] ?? cmd);
          break;
        case 'sim':
          pushWord('~');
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
          break; // unknown commands are skipped silently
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
      pushWord(m[0].replace('.', L.decimalSep));
      i += m[0].length;
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      pushWord(speakLetter(ch, L));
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
    else if (ch === ',') pushWord(',');
    i++;
  }
  return out.join(' ').replace(/\s+,/g, ',').replace(/\s+/g, ' ').trim();
}

/** Converts mixed text with $...$ formulas into speakable text. */
export function toSpeech(text: string, locale: SpeechLocale): string {
  return text
    .split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g)
    .map((part) => {
      if (part.startsWith('$$')) return latexToSpeech(part.slice(2, -2), locale);
      if (part.startsWith('$') && part.endsWith('$') && part.length > 1)
        return latexToSpeech(part.slice(1, -1), locale);
      return part.replace(/[*_#`]/g, '');
    })
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}
