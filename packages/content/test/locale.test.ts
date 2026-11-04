import { describe, expect, it } from 'vitest';
import { displayNumber, localizeMath } from '../src/gen/locale';
import { cv, pN, sN, subst } from '../src/gen/text';

describe('uz/ru notation pass', () => {
  it('writes tg/ctg/arctg and EKUB/EKUK, НОД/НОК', () => {
    expect(localizeMath('$\\tan x + \\cot x$, $\\arctan 1$', 'uz')).toBe(
      '$\\operatorname{tg} x + \\operatorname{ctg} x$, $\\operatorname{arctg} 1$',
    );
    expect(localizeMath('$\\gcd(12, 18) = 6$', 'ru')).toBe('$\\text{НОД}(12; 18) = 6$');
    expect(localizeMath('$\\operatorname{lcm}(4, 6)$', 'uz')).toBe('$\\text{EKUK}(4; 6)$');
    expect(localizeMath('$\\tan x$', 'en')).toBe('$\\tan x$');
  });

  it('uses ";" in tuples and intervals and a decimal comma', () => {
    expect(localizeMath('$A(2, -4)$, $[0, 2\\pi)$', 'ru')).toBe('$A(2; -4)$, $[0; 2\\pi)$');
    expect(localizeMath('$x = 2.5$ and 0.75 km', 'uz')).toBe('$x = 2{,}5$ and 0,75 km');
    expect(localizeMath('$\\{1, 2\\}$', 'ru')).toBe('$\\{1, 2\\}$');
  });

  it('displays answers with the local decimal sign', () => {
    expect(displayNumber('2.5', 'ru')).toBe('2,5');
    expect(displayNumber('2.5', 'en')).toBe('2.5');
    expect(displayNumber('-3/4', 'uz')).toBe('$-\\frac{3}{4}$');
  });
});

describe('sign helpers', () => {
  it('avoids "+(-3)", "(4)" and "1x"', () => {
    expect(`x${sN(-3)}`).toBe('x-3');
    expect(`x${sN(3)}`).toBe('x+3');
    expect(`2\\cdot ${pN(4)}`).toBe('2\\cdot 4');
    expect(`2\\cdot ${pN(-4)}`).toBe('2\\cdot (-4)');
    expect(pN('x+1')).toBe('(x+1)');
    expect(cv(1, 'x')).toBe('x');
    expect(cv(-1, '\\pi')).toBe('-\\pi');
    expect(subst([3, '\\cdot 4'], [0, '\\cdot 2'], [-12, ''])).toBe('3\\cdot 4 - 12');
  });
});
