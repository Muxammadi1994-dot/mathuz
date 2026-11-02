import { describe, expect, it } from 'vitest';
import { latexToSpeech, toSpeech } from '@/lib/voice/math-speech';

describe('formula reading', () => {
  it('reads x^2 per SPEC in all languages', () => {
    expect(latexToSpeech('x^2', 'uz')).toBe('iks kvadrat');
    expect(latexToSpeech('x^2', 'ru')).toBe('икс в квадрате');
    expect(latexToSpeech('x^2', 'en')).toBe('x squared');
  });
  it('reads cubes and general powers', () => {
    expect(latexToSpeech('y^3', 'ru')).toBe('игрек в кубе');
    expect(latexToSpeech('2^{10}', 'en')).toBe('2 to the power of 10');
    expect(latexToSpeech('x^n', 'uz')).toBe('iksning en darajasi');
  });
  it('reads equations with operators', () => {
    expect(latexToSpeech('3x + 5 = 20', 'en')).toBe('3 x plus 5 equals 20');
    expect(latexToSpeech('2x - 1 \\le 7', 'ru')).toBe('2 икс минус 1 меньше или равно 7');
    expect(latexToSpeech('a \\ne b', 'uz')).toBe('a teng emas be');
  });
  it('reads fractions idiomatically', () => {
    expect(latexToSpeech('\\frac{3}{4}', 'uz')).toBe("to'rtdan uch");
    expect(latexToSpeech('\\frac{3}{4}', 'ru')).toBe('3 делить на 4');
    expect(latexToSpeech('\\frac{x+1}{2}', 'en')).toBe('x plus 1 over 2');
  });
  it('reads roots, pi, degrees and percents', () => {
    expect(latexToSpeech('\\sqrt{16}', 'en')).toBe('the square root of 16');
    expect(latexToSpeech('\\sqrt{x}', 'ru')).toBe('корень из икс');
    expect(latexToSpeech('2\\pi r', 'en')).toBe('2 pi r');
    expect(latexToSpeech('30^\\circ', 'uz')).toBe("o'ttiz gradus");
    expect(latexToSpeech('25\\%', 'ru')).toBe('25 процентов');
  });
  it('uses the locale decimal separator', () => {
    expect(latexToSpeech('1.5', 'ru')).toBe('1,5');
    expect(latexToSpeech('1.5', 'en')).toBe('1.5');
  });
  it('mixes prose and formulas, and skips tables', () => {
    expect(toSpeech("Agar $x^2 = 9$ bo'lsa, $x$ ni toping.", 'uz')).toBe(
      "Agar iks kvadrat teng to'qqiz bo'lsa, iks ni toping.",
    );
    expect(toSpeech('Data: $\\begin{array}{c|c} 1 & 2 \\end{array}$', 'en')).toBe('Data: table');
  });
  it('never throws on odd input', () => {
    for (const s of ['$', '$$', '\\frac{', 'x^', '\\unknown{a}', '{{{'])
      expect(() => toSpeech(s, 'en')).not.toThrow();
  });

  it('reads Uzbek numbers in words (decimals, ordinals, fractions, signs)', () => {
    expect(toSpeech('0,25', 'uz')).toBe('nol butun yuzdan yigirma besh');
    expect(toSpeech('$0.25$', 'uz')).toBe('nol butun yuzdan yigirma besh');
    expect(toSpeech('1500', 'uz')).toBe('ming besh yuz');
    expect(toSpeech('3/4', 'uz')).toBe("to'rtdan uch");
    expect(toSpeech('3-misol, 2026-yil', 'uz')).toBe(
      'uchinchi misol, ikki ming yigirma oltinchi yil',
    );
    expect(toSpeech('25% va 30°', 'uz')).toBe("yigirma besh foiz va o'ttiz gradus");
    expect(toSpeech('a = −3', 'uz')).toBe('a teng minus uch');
    expect(toSpeech('3–6-betlar', 'uz')).toBe('uchinchidan oltinchi betlar');
    expect(toSpeech('$\\frac{25}{100} = 0.25$', 'uz')).toBe(
      'yuzdan yigirma besh teng nol butun yuzdan yigirma besh',
    );
    expect(toSpeech('100 ni 1000 ga', 'uz')).toBe('yuzni mingga');
  });
  it('reads powers, roots, moduli and compound fractions idiomatically in Uzbek', () => {
    expect(latexToSpeech('x^5', 'uz')).toBe('iksning beshinchi darajasi');
    expect(latexToSpeech('\\sqrt[3]{8}', 'uz')).toBe('sakkizning kub ildizi');
    expect(latexToSpeech('|x|', 'uz')).toBe('iksning moduli');
    expect(latexToSpeech('\\frac{x+1}{2}', 'uz')).toBe('kasr: surati iks plyus bir, maxraji ikki');
  });
  it('reads unicode math in plain text in every language', () => {
    expect(toSpeech('x² ≤ 9, π', 'uz')).toBe("iks kvadrat kichik yoki teng to'qqiz, pi");
    expect(toSpeech('x² ≤ 9, 0.25', 'ru')).toBe('икс в квадрате меньше или равно 9, 0,25');
    expect(toSpeech('x² ≤ 9', 'en')).toBe('x squared is less than or equal to 9');
  });
});

describe('mathematical terminology', () => {
  it('reads units in full, with Uzbek squares/cubes and speeds', () => {
    expect(toSpeech('Masofa 5 km.', 'uz')).toBe('Masofa besh kilometr.');
    expect(toSpeech('Yuza 12 sm² ga teng', 'uz')).toBe("Yuza o'n ikki kvadrat santimetr ga teng");
    expect(toSpeech('hajmi 8 m³', 'uz')).toBe('hajmi sakkiz kub metr');
    expect(toSpeech('tezligi 60 km/soat', 'uz')).toBe('tezligi soatiga oltmish kilometr');
    expect(toSpeech('3,5 kg olma va 2 l sut', 'uz')).toBe(
      "uch butun o'ndan besh kilogramm olma va ikki litr sut",
    );
    expect(toSpeech("45 min, 2 soat, 15 000 so'm", 'uz')).toContain('qirq besh minut, ikki soat');
  });
  it('agrees Russian nouns with the number', () => {
    expect(toSpeech('1 км', 'ru')).toBe('1 километр');
    expect(toSpeech('2 км', 'ru')).toBe('2 километра');
    expect(toSpeech('5 км', 'ru')).toBe('5 километров');
    expect(toSpeech('11 кг', 'ru')).toBe('11 килограммов');
    expect(toSpeech('21 см²', 'ru')).toBe('21 квадратный сантиметр');
    expect(toSpeech('12 м²', 'ru')).toBe('12 квадратных метров');
    expect(toSpeech('60 км/ч', 'ru')).toBe('60 километров в час');
  });
  it('reads English units with singular/plural', () => {
    expect(toSpeech('1 km and 3 cm²', 'en')).toBe('1 kilometer and 3 square centimeters');
    expect(toSpeech('speed 60 km/h', 'en')).toBe('speed 60 kilometers per hour');
  });
  it('reads units inside formulas', () => {
    expect(latexToSpeech('S = 24\\text{ sm}^2', 'uz')).toBe(
      "es teng yigirma to'rt kvadrat santimetr",
    );
    expect(latexToSpeech('5\\text{ км}', 'ru')).toBe('5 километров');
  });
  it('does not mistake suffixes and words for units', () => {
    expect(toSpeech('100 ni 1000 ga', 'uz')).toBe('yuzni mingga');
    expect(toSpeech('3 marta', 'uz')).toBe('uch marta');
    expect(toSpeech('2 ta olma', 'uz')).toBe('ikkita olma');
  });
  it('spells capital letters, Greek letters and symbols', () => {
    expect(latexToSpeech('AB = BC', 'uz')).toBe('a be teng be se');
    expect(latexToSpeech('\\angle ABC = \\alpha', 'uz')).toBe('burchak a be se teng alfa');
    expect(latexToSpeech('AB \\perp CD', 'ru')).toBe('а бэ перпендикулярно цэ дэ');
    expect(latexToSpeech('\\log_2 8 = 3', 'uz')).toBe('ikki asosli logarifm sakkiz teng uch');
    expect(latexToSpeech('\\log_2 8', 'ru')).toBe('логарифм по основанию 2 8');
    expect(latexToSpeech("f'(x)", 'uz')).toBe('ef shtrix iks');
    expect(latexToSpeech('\\vec{a}', 'ru')).toBe('вектор а');
    expect(latexToSpeech('\\overline{AB}', 'uz')).toBe('a be kesma');
    expect(latexToSpeech('12 : 3 = 4', 'uz')).toBe("o'n ikki bo'lingan uch teng to'rt");
    expect(latexToSpeech('\\operatorname{tg} x', 'uz')).toBe('tangens iks');
  });
  it('expands abbreviations', () => {
    expect(toSpeech('EKUB(12; 18) = 6', 'uz')).toBe(
      "eng katta umumiy bo'luvchi(o'n ikki; o'n sakkiz) teng olti",
    );
    expect(toSpeech('т.е. НОК', 'ru')).toBe('то есть наименьшее общее кратное');
    expect(toSpeech('the GCD, i.e. 6', 'en')).toBe('the greatest common divisor, that is 6');
    expect(toSpeech('25 °C', 'uz')).toBe('yigirma besh gradus Selsiy');
  });
});

describe('names and units around formulas', () => {
  it('spells point names in prose and reads units after formula numbers', () => {
    expect(toSpeech('AB va CD kesmalar O nuqtada kesishadi', 'uz')).toBe(
      'a be va se de kesmalar o nuqtada kesishadi',
    );
    expect(toSpeech("Bo'yi enidan $4$ sm uzun", 'uz')).toBe("Bo'yi enidan to'rt santimetr uzun");
    expect(toSpeech('Отрезок AB равен 5 см', 'ru')).toBe('Отрезок а бэ равен 5 сантиметров');
    expect(toSpeech('SAT va PIN', 'uz')).toBe('SAT va PIN');
  });
});

describe('variables in prose', () => {
  it('reads lone letters by name and keeps Uzbek one-letter words', () => {
    expect(toSpeech('x ni toping', 'uz')).toBe('iksni toping');
    expect(toSpeech('a va b sonlar', 'uz')).toBe('a va be sonlar');
    expect(toSpeech('u x ga teng', 'uz')).toBe('u iksga teng');
    expect(toSpeech('Найдите x и y', 'ru')).toBe('Найдите икс и игрек');
    expect(toSpeech('Find x', 'en')).toBe('Find x');
  });
});
