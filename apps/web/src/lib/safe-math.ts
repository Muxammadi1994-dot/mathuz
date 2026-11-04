import { all, create, type EvalFunction } from 'mathjs';

/**
 * Restricted mathjs for AI-written plot expressions ("y = sin(x) / x"), the same approach as the answer checker in
 * @mathuz/content (https://mathjs.org/docs/expressions/security.html): `compile` is captured first, then every
 * function that could parse / evaluate nested code, change the instance or allocate huge matrices is replaced by a
 * stub that throws. Usable on the server and in the browser.
 */
if (!all) throw new Error('mathjs: factory map missing');
const math = create(all, {});
const compileRestricted: (expr: string) => EvalFunction = math.compile;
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
];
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

export const MAX_PLOT_EXPRESSION_LENGTH = 300;
/** Numbers, names, arithmetic, parentheses, commas, factorial and percent (no assignments, strings, matrices). */
const ALLOWED = /^[0-9a-zA-Z_\s+\-*/^().,!%]*$/;

/** "y = x**2" → "x^2"; throws when the expression contains anything outside the allowed syntax. */
function preparePlot(expr: string): string {
  const s = expr
    .replace(/^\s*y\s*=\s*/i, '')
    .replace(/\*\*/g, '^')
    .trim();
  if (!s || s.length > MAX_PLOT_EXPRESSION_LENGTH || !ALLOWED.test(s))
    throw new Error('expression not allowed');
  return s;
}

/** A plot expression in x → a function of x (undefined when the value is not a finite number). */
export type PlotFn = (x: number) => number | undefined;

/** Compiles a plot expression with the restricted instance; throws when it is not allowed or does not parse. */
export function compilePlot(expr: string): PlotFn {
  const f = compileRestricted(preparePlot(expr));
  return (x) => {
    try {
      const v = f.evaluate({ x, pi: Math.PI, e: Math.E }) as unknown;
      return typeof v === 'number' && Number.isFinite(v) ? v : undefined;
    } catch {
      return undefined;
    }
  };
}

/** Validates an AI-written plot expression: it must compile and evaluate at `x` without an error. */
export function checkPlot(expr: string, x = 0.5): void {
  compileRestricted(preparePlot(expr)).evaluate({ x, pi: Math.PI, e: Math.E });
}
