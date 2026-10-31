import { compile } from 'mathjs';
import type { AnswerCheck } from './schema';

export interface CheckResult {
  correct: boolean;
  /** Parsed numeric value of the response (numeric checks), when available. */
  value?: number;
  /** Response could not be parsed at all. */
  invalid?: boolean;
}

/** Parses "3/4", "-0,75", "1.5", " 12 " into a number (comma is accepted as decimal separator). */
export function parseNumber(raw: string): number | undefined {
  const s = raw.trim().replace(/\s+/g, '').replace(/,/g, '.').replace(/−/g, '-');
  if (!s) return undefined;
  const fracMatch = /^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/.exec(s);
  if (fracMatch) {
    const d = Number(fracMatch[2]);
    return d === 0 ? undefined : Number(fracMatch[1]) / d;
  }
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return undefined;
  return Number(s);
}

/** Converts a few common LaTeX / unicode forms into mathjs-friendly ascii. */
export function normalizeExpression(raw: string): string {
  return raw
    .replace(/\\left|\\right/g, '')
    .replace(/\\cdot|\\times|·|×/g, '*')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '(($1)/($2))')
    .replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)')
    .replace(/\\pi/g, 'pi')
    .replace(/[{}]/g, (c) => (c === '{' ? '(' : ')'))
    .replace(/−/g, '-')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/\\/g, '')
    .trim();
}

function evalAt(expr: string, scope: Record<string, number>): number | undefined {
  try {
    const v = compile(expr).evaluate(scope) as unknown;
    return typeof v === 'number' && Number.isFinite(v) ? v : undefined;
  } catch {
    return undefined;
  }
}

/** Numeric-sampling equivalence: both expressions agree on several random points. */
export function expressionsEquivalent(
  a: string,
  b: string,
  variables: string[],
  samples = 7,
): boolean | undefined {
  const ea = normalizeExpression(a);
  const eb = normalizeExpression(b);
  if (!ea || !eb) return undefined;
  let checked = 0;
  for (let i = 0; i < samples * 3 && checked < samples; i++) {
    const scope: Record<string, number> = {};
    for (const v of variables) scope[v] = ((i * 7919 + v.charCodeAt(0) * 104729) % 1000) / 97 - 4.3;
    const va = evalAt(ea, scope);
    const vb = evalAt(eb, scope);
    if (va === undefined && vb === undefined) continue;
    if (va === undefined || vb === undefined) return false;
    if (Math.abs(va - vb) > 1e-6 * Math.max(1, Math.abs(va), Math.abs(vb))) return false;
    checked++;
  }
  return checked > 0 ? true : undefined;
}

/** Deterministic answer check (TypeScript fallback for the SymPy verifier). */
export function checkAnswer(check: AnswerCheck, response: string): CheckResult {
  switch (check.kind) {
    case 'choice':
      return { correct: response.trim().toUpperCase() === check.value.toUpperCase() };
    case 'numeric': {
      const v = parseNumber(response);
      if (v === undefined) {
        // allow simple expressions like "2*3" or "sqrt(16)"
        const e = evalAt(normalizeExpression(response), {});
        if (e === undefined) return { correct: false, invalid: true };
        return { correct: Math.abs(e - check.value) <= check.tolerance, value: e };
      }
      return { correct: Math.abs(v - check.value) <= check.tolerance, value: v };
    }
    case 'expression': {
      const eq = expressionsEquivalent(response, check.value, check.variables);
      if (eq === undefined) return { correct: false, invalid: true };
      return { correct: eq };
    }
  }
}
