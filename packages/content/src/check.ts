import { all, create, type EvalFunction } from 'mathjs';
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

/**
 * Restricted mathjs instance for untrusted (student / AI) input, following
 * https://mathjs.org/docs/expressions/security.html: `compile` is captured first, then every function
 * that could parse/evaluate nested code, change the instance or allocate huge matrices is replaced by
 * a stub that throws, so it cannot be reached from inside an expression.
 */
if (!all) throw new Error('mathjs: factory map missing');
const math = create(all, {});
const compileExpression: (expr: string) => EvalFunction = math.compile;
const DISABLED_FUNCTIONS = [
  'import',
  'createUnit',
  'reviver',
  'evaluate',
  'parse',
  'parser',
  'compile',
  'simplify',
  'simplifyConstant',
  'simplifyCore',
  'rationalize',
  'derivative',
  'resolve',
  'symbolicEqual',
  'leafCount',
  'chain',
  'help',
  'zeros',
  'ones',
  'identity',
  'range',
  'diag',
  'resize',
  'kron',
  'matrixFromFunction',
  'matrixFromRows',
  'matrixFromColumns',
  'map',
  'forEach',
  'filter',
] as const;
math.import(
  Object.fromEntries(
    DISABLED_FUNCTIONS.map((name) => [
      name,
      () => {
        throw new Error(`Function ${name} is disabled`);
      },
    ]),
  ),
  { override: true },
);

export const MAX_EXPRESSION_LENGTH = 200;
/** After normalizeExpression: numbers, names, arithmetic, parentheses, commas, factorial and percent. */
const ALLOWED_EXPRESSION = /^[0-9a-zA-Z_\s+\-*/^().,!%]*$/;

/** Validates normalized input before it reaches mathjs; returns undefined when it is not allowed. */
function sanitizeExpression(expr: string): string | undefined {
  // "y = 2x + 1" → "2x + 1" (an answer written as an equation for the asked quantity)
  const s = expr.replace(/^\s*[a-zA-Z]\w*\s*=(?!=)/, '').trim();
  if (!s || s.length > MAX_EXPRESSION_LENGTH || !ALLOWED_EXPRESSION.test(s)) return undefined;
  return s;
}

type Evaluator = (scope: Record<string, number>) => number | undefined;

/** Compiles once with the restricted instance; the evaluator yields undefined for invalid input. */
function safeCompile(expr: string): Evaluator {
  const safe = sanitizeExpression(expr);
  let fn: EvalFunction | undefined;
  try {
    if (safe !== undefined) fn = compileExpression(safe);
  } catch {
    fn = undefined;
  }
  return (scope) => {
    if (!fn) return undefined;
    try {
      const v = fn.evaluate({ ...scope }) as unknown;
      return typeof v === 'number' && Number.isFinite(v) ? v : undefined;
    } catch {
      return undefined;
    }
  };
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
  const fa = safeCompile(ea);
  const fb = safeCompile(eb);
  let checked = 0;
  for (let i = 0; i < samples * 3 && checked < samples; i++) {
    const scope: Record<string, number> = {};
    for (const v of variables) scope[v] = ((i * 7919 + v.charCodeAt(0) * 104729) % 1000) / 97 - 4.3;
    const va = fa(scope);
    const vb = fb(scope);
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
        const e = safeCompile(normalizeExpression(response))({});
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
