import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 11. Concept lesson: the derivative — definition, meaning and rules of differentiation — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s1',
  conceptId: 'g11-derivative',
  locale: 'en',
  grade: 11,
  plan: {
    title: 'The Derivative: Definition, Meaning and Rules',
    objectives: [
      'Define the derivative as the limit of the average rate of change',
      'Explain the geometric (slope of the tangent line) and physical (instantaneous velocity) meaning of the derivative',
      "Derive (x²)' = 2x and (kx + b)' = k from the definition",
      'Apply the table of basic derivatives and the sum, product, quotient and chain rules',
      'Write the equation of a tangent line',
    ],
    prerequisites: [
      'The linear function and slope',
      'Limit of a function',
      'Special product formulas',
      'Trigonometric functions',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: slope and average speed',
        goal: 'Review the slope of a line and average speed as Δy/Δx',
        keyPoints: ['k = Δy/Δx', 'Average speed = Δs/Δt'],
        exampleIdeas: ['(1, 2) and (3, 8) → k = 3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'What does a speedometer show?',
        goal: 'Show the difference between average and instantaneous speed',
        keyPoints: [
          's(t) = t²',
          'The average speed on [0, 2] is 2 m/s, but the speed keeps changing',
          'The slope of the tangent to a curve',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Shrinking the interval',
        goal: 'Discover that near t = 2 the average speed approaches 4',
        keyPoints: ['(s(2 + h) − s(2))/h = 4 + h', 'h = 1; 0.1; 0.01', 'As h → 0 we get 4'],
        exampleIdeas: ['at t = 3 we get 6'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'The definition and meaning of the derivative',
        goal: 'The definition, the geometric and physical meaning, computing from the definition',
        keyPoints: [
          "f'(x₀) = lim (f(x₀ + Δx) − f(x₀))/Δx",
          'The slope of the tangent line',
          'Instantaneous velocity',
          "(x²)' = 2x, (C)' = 0, (kx + b)' = k",
        ],
        exampleIdeas: ['the slope of the tangent to y = x² at x = −1 is −2'],
      },
      {
        id: 'rules',
        kind: 'theorem',
        title: 'The table of derivatives and the rules',
        goal: 'The basic formulas, four rules and an algorithm for computing',
        keyPoints: [
          "(xⁿ)' = nxⁿ⁻¹, (√x)' = 1/(2√x), (sin x)' = cos x, (cos x)' = −sin x",
          "(u ± v)' = u' ± v', (Cu)' = Cu'",
          "(uv)' = u'v + uv', (u/v)' = (u'v − uv')/v²",
          "(f(g(x)))' = f'(g(x)) · g'(x)",
        ],
        exampleIdeas: ["(3x⁴)' = 12x³", "f = x³ − 3x² + 5: f'(2) = 0"],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Polynomial → product → quotient → composite function → tangent line',
        keyPoints: [
          '2x⁵ − 4x³ + x − 7',
          'x² sin x',
          '(x + 1)/(x − 1)',
          '(3x − 1)⁵, sin 2x',
          'The tangent to y = x² − 3x + 1 at x₀ = 2',
        ],
        exampleIdeas: [
          '10x⁴ − 12x² + 1',
          '2x sin x + x² cos x',
          '−2/(x − 1)²',
          '15(3x − 1)⁴; 2 cos 2x',
          'y = x − 3',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at incorrect uses of the rules and fix them',
        keyPoints: [
          "Writing (uv)' = u'v'",
          "(sin 2x)' = cos 2x — forgetting the derivative of the inner function",
          "(5)' = 5, (x³)' = 3x³",
        ],
        exampleIdeas: ["(x · x)' = 2x ≠ 1", "(x cos x)'"],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull together the main ideas',
        keyPoints: [
          "The derivative is the instantaneous rate of change of a function: f'(x₀) = lim Δf/Δx.",
          "Geometric meaning: the slope of the tangent line; the tangent: y = f(x₀) + f'(x₀)(x − x₀).",
          'Products and composite functions have their own special rules.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The \textbf{slope} $k$ of the line $y = kx + b$ shows how much the function changes when the input increases by $1$. From two points on the line:
\[ k = \frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1}. \]
For motion, $\frac{\Delta s}{\Delta t}$ is the \textbf{average speed} over the time interval $\Delta t$.
\begin{example}
The line through the points $(1, 2)$ and $(3, 8)$: $k = \frac{8 - 2}{3 - 1} = 3$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we meet the central idea of calculus — the derivative. It measures a rate of change. First, let's recall: the steepness of a line — its slope k — is the ratio of the change in y to the change in x.`,
          board: [
            { type: 'write', text: 'Slope', color: BLUE },
            {
              type: 'formula',
              latex: r`k = \frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1}`,
            },
            { type: 'axes' },
            { type: 'plot', expr: '3*x - 1', color: BLUE },
            { type: 'point', at: [1, 2], label: '(1, 2)' },
            { type: 'point', at: [3, 8], label: '(3, 8)' },
          ],
        },
        {
          say: r`For motion, it's the same ratio: divide the change in distance by the change in time and you get the average speed. For example, one hundred twenty kilometers in two hours is sixty kilometers per hour on average.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`v_{\text{avg}} = \frac{\Delta s}{\Delta t}` },
            { type: 'write', text: r`$\frac{120 \text{ km}}{2 \text{ h}} = 60$ km/h` },
          ],
        },
        {
          say: r`Let's check. What is the slope of the line through the points one, two and three, eight?`,
          board: [{ type: 'write', text: r`$(1, 2)$, $(3, 8)$: $\ k = \ ?$`, color: RED }],
          check: {
            question: r`The slope of the line through the points $(1, 2)$ and $(3, 8)$:`,
            choices: ['$6$', '$3$', r`$\frac{1}{3}$`, '$2$'],
            answerIndex: 1,
            explanation: r`$k = \frac{8 - 2}{3 - 1} = \frac{6}{2} = 3$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A body moves according to the law $s(t) = t^2$ ($s$ in meters, $t$ in seconds). What is its speed at the moment $t = 2$ s?
\end{example}
On the interval $[0, 2]$ the average speed is $\frac{4 - 0}{2} = 2$ m/s. But the body speeds up: slowly at first, then quickly. A car's speedometer shows not the average speed but the \textbf{instantaneous} speed. On a graph, the question becomes: what is the slope of the curve $y = x^2$ at $x = 2$? A curve has its own slope at every point — it is measured by the slope of the \textbf{tangent line}.`,
      steps: [
        {
          say: r`Now a question. A body moves according to the law s equals t squared. What is its speed at the second second? The average speed between zero and two is two meters per second. But the body speeds up: slowly at first, quickly at the end. And a speedometer shows the speed at that very moment — the instantaneous speed.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$s(t) = t^2$: $\ v(2) = \ ?$`, color: BLUE },
            {
              type: 'write',
              text: r`$[0, 2]$: $\ v_{\text{avg}} = \frac{4 - 0}{2} = 2$ m/s`,
            },
            { type: 'write', text: 'How do we find the instantaneous speed?', color: RED },
          ],
        },
        {
          say: r`On a graph it looks different. A line has the same slope everywhere, but a curve has its own slope at each point. The slope at a point is shown by the tangent line drawn at that point. How do we compute it? The derivative answers this question.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'line', from: [0.25, -3], to: [3, 8], color: RED },
            { type: 'point', at: [2, 4], label: '(2, 4)' },
            { type: 'write', text: 'Slope of the tangent = ?', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's compute the average speed on the interval $[2, 2 + h]$:
\[ \frac{s(2 + h) - s(2)}{h} = \frac{(2 + h)^2 - 4}{h} = \frac{4h + h^2}{h} = 4 + h. \]
\begin{center}
\begin{tabular}{cc}
$h$ & average speed \\
$1$ & $5$ \\
$0.1$ & $4.1$ \\
$0.01$ & $4.01$
\end{tabular}
\end{center}
As $h$ approaches zero, the average speed approaches $4$: $\lim\limits_{h \to 0} (4 + h) = 4$. So the instantaneous speed at $t = 2$ s is $4$ m/s.`,
      steps: [
        {
          say: r`Let's find the answer ourselves. We compute the average speed on the interval from two to two plus h. The change in distance is two plus h squared minus four. Expanding, we get four h plus h squared. Divide by h — four plus h.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\frac{s(2 + h) - s(2)}{h} = \frac{(2 + h)^2 - 4}{h}`,
            },
            { type: 'formula', latex: r`= \frac{4h + h^2}{h} = 4 + h` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now we shrink the interval. When h is one — five, when h is one tenth — four point one, when h is one hundredth — four point zero one. Look: the closer h gets to zero, the closer the average speed gets to four. So the instantaneous speed is four meters per second!`,
          board: [
            { type: 'write', text: r`$h = 1$: $\ 5$` },
            { type: 'write', text: r`$h = 0.1$: $\ 4.1$` },
            { type: 'write', text: r`$h = 0.01$: $\ 4.01$` },
            { type: 'formula', latex: r`\lim_{h \to 0}(4 + h) = 4 \ \text{m/s}` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now try it yourself: what is the instantaneous speed of this body at the third second? Compute it the same way: three plus h squared minus nine, over h.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{(3 + h)^2 - 9}{h} = \ ?$, $\ h \to 0$`,
              color: RED,
            },
          ],
          check: {
            question: r`The instantaneous speed at $t = 3$ if $s(t) = t^2$:`,
            choices: ['$9$ m/s', '$6$ m/s', '$3$ m/s', '$7$ m/s'],
            answerIndex: 1,
            explanation: r`$\frac{6h + h^2}{h} = 6 + h \to 6$ m/s.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
The \textbf{derivative} of a function $f$ at a point $x_0$ is the limit of the ratio of the change in the function to the change in the input as $\Delta x \to 0$:
\[ f'(x_0) = \lim_{\Delta x \to 0} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}. \]
\end{definition}
\textbf{Physical meaning:} if $s(t)$ is the law of motion, then $s'(t_0)$ is the instantaneous velocity at time $t_0$.

\textbf{Geometric meaning:} $f'(x_0)$ is the slope of the tangent line to the graph at the point $(x_0, f(x_0))$. The equation of the tangent line:
\[ y = f(x_0) + f'(x_0)(x - x_0). \]
\begin{example}
$(x^2)' = 2x$: $\ \frac{(x + \Delta x)^2 - x^2}{\Delta x} = \frac{2x\Delta x + \Delta x^2}{\Delta x} = 2x + \Delta x \to 2x$. Similarly, $(C)' = 0$, $(kx + b)' = k$.
\end{example}`,
      steps: [
        {
          say: r`Now the exact definition. The derivative of a function at a point is the limit of the ratio of the change in the function to the change in the input, as the change in the input approaches zero. That's exactly what we just computed! The derivative is written f prime.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Definition of the derivative', color: BLUE },
            {
              type: 'formula',
              latex: r`f'(x_0) = \lim_{\Delta x \to 0} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The derivative has two meanings. In physics — instantaneous velocity. In geometry — the slope of the tangent line. Take a secant line on the graph: as delta x shrinks, it turns into the tangent line, and its slope turns into the derivative. This gives us the equation of the tangent line.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'line', from: [-1, -3], to: [3, 5], color: RED },
            { type: 'line', from: [-0.5, -3.5], to: [3, 7], color: GRAY },
            { type: 'point', at: [1, 1], label: 'M' },
            { type: 'point', at: [2, 4], label: 'N' },
            { type: 'formula', latex: r`y = f(x_0) + f'(x_0)(x - x_0)` },
          ],
        },
        {
          say: r`Let's find the derivative of x squared from the definition. x plus delta x squared minus x squared is two x delta x plus delta x squared. Divide by delta x — two x plus delta x. The limit is two x. The derivative of a constant is zero, and of a linear function is k.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\frac{(x + \Delta x)^2 - x^2}{\Delta x} = 2x + \Delta x \to 2x`,
            },
            { type: 'write', text: r`$(x^2)' = 2x$`, color: GREEN },
            { type: 'write', text: r`$(C)' = 0$, $\ (kx + b)' = k$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. A tangent line is drawn to the parabola y equals x squared at x equals minus one. What is its slope?`,
          board: [{ type: 'write', text: r`$y = x^2$, $\ x_0 = -1$: $\ k = \ ?$`, color: RED }],
          check: {
            question: r`The slope of the tangent to the graph of $y = x^2$ at $x_0 = -1$:`,
            choices: ['$1$', '$-2$', '$2$', '$-1$'],
            answerIndex: 1,
            explanation: r`$k = f'(-1) = 2 \cdot (-1) = -2$. On the left the parabola is decreasing — the slope is negative.`,
          },
        },
      ],
    },
    /* 5. rules */
    {
      materialLatex: r`\begin{theorem}[basic derivatives]
\[ (C)' = 0, \quad (x^n)' = nx^{n-1}, \quad (\sqrt{x})' = \frac{1}{2\sqrt{x}}, \quad (\sin x)' = \cos x, \quad (\cos x)' = -\sin x. \]
\end{theorem}
\begin{theorem}[rules of differentiation]
$u$ and $v$ are differentiable functions, $C$ is a number:
\begin{align*}
(u \pm v)' &= u' \pm v', \qquad (Cu)' = Cu', \\
(uv)' &= u'v + uv', \\
\left(\frac{u}{v}\right)' &= \frac{u'v - uv'}{v^2} \quad (v \ne 0), \\
\bigl(f(g(x))\bigr)' &= f'(g(x)) \cdot g'(x).
\end{align*}
\end{theorem}
\begin{proof}[proof of the sum rule]
$\frac{\Delta(u + v)}{\Delta x} = \frac{\Delta u}{\Delta x} + \frac{\Delta v}{\Delta x}$; as $\Delta x \to 0$ the limit of a sum equals the sum of the limits: $u' + v'$.
\end{proof}
\begin{rule}
Before differentiating, identify the \textbf{structure} of the function: a sum, a product, a quotient or a composite function. Then apply the right rule and simplify.
\end{rule}
\begin{example}
$f(x) = x^3 - 3x^2 + 5$: $f'(x) = 3x^2 - 6x$, $f'(2) = 12 - 12 = 0$ — at this point the tangent line is horizontal.
\end{example}`,
      steps: [
        {
          say: r`Computing a limit every time is inconvenient. So results computed once are collected in a table. The most important one: the derivative of x to the n is n times x to the n minus one. The exponent "comes down" in front and decreases by one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Table of derivatives', color: BLUE },
            { type: 'formula', latex: r`(x^n)' = nx^{n-1}` },
            { type: 'box', color: RED },
            {
              type: 'formula',
              latex: r`(\sqrt{x})' = \frac{1}{2\sqrt{x}}, \quad (\sin x)' = \cos x, \quad (\cos x)' = -\sin x`,
            },
          ],
        },
        {
          say: r`Now the rules. The derivative of a sum is the sum of the derivatives, and a constant factor comes out in front of the derivative. But the derivative of a product is not the product of the derivatives! It's the derivative of the first times the second, plus the first times the derivative of the second. The quotient has its own formula.`,
          board: [
            { type: 'formula', latex: r`(u \pm v)' = u' \pm v', \quad (Cu)' = Cu'` },
            { type: 'formula', latex: r`(uv)' = u'v + uv'` },
            {
              type: 'formula',
              latex: r`\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}`,
            },
          ],
        },
        {
          say: r`And the composite function — the chain rule: the derivative of the outer function, with the inner one left as is, times the derivative of the inner function. For example, x cubed minus three x squared plus five: the derivative is three x squared minus six x, and at two it equals zero. So at that point the tangent line is horizontal.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\bigl(f(g(x))\bigr)' = f'(g(x)) \cdot g'(x)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$f = x^3 - 3x^2 + 5$: $\ f' = 3x^2 - 6x$` },
            {
              type: 'write',
              text: r`$f'(2) = 12 - 12 = 0$ — the tangent is horizontal`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Let's check. What is the derivative of three x to the fourth? A constant factor and the derivative of a power.`,
          board: [{ type: 'write', text: r`$(3x^4)' = \ ?$`, color: RED }],
          check: {
            question: r`What is $(3x^4)'$?`,
            choices: [r`$12x^4$`, r`$12x^3$`, r`$3x^3$`, r`$4x^3$`],
            answerIndex: 1,
            explanation: r`$3 \cdot 4x^{3} = 12x^3$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$(2x^5 - 4x^3 + x - 7)'$.
\end{example}
\begin{solution}
$10x^4 - 12x^2 + 1$.
\end{solution}
\begin{example}
$(x^2 \sin x)'$.
\end{example}
\begin{solution}
A product: $2x \sin x + x^2 \cos x$.
\end{solution}
\begin{example}
$\left(\frac{x + 1}{x - 1}\right)'$.
\end{example}
\begin{solution}
$\frac{1 \cdot (x - 1) - (x + 1) \cdot 1}{(x - 1)^2} = \frac{-2}{(x - 1)^2}$.
\end{solution}
\begin{example}
$\bigl((3x - 1)^5\bigr)'$ and $(\sin 2x)'$.
\end{example}
\begin{solution}
$5(3x - 1)^4 \cdot 3 = 15(3x - 1)^4$; $\quad \cos 2x \cdot 2 = 2\cos 2x$.
\end{solution}
\begin{example}[exam level]
Write the equation of the tangent line to the graph of $y = x^2 - 3x + 1$ at $x_0 = 2$.
\end{example}
\begin{solution}
$f(2) = 4 - 6 + 1 = -1$, $f'(x) = 2x - 3$, $f'(2) = 1$. $\ y = -1 + 1 \cdot (x - 2) = x - 3$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is a polynomial. Differentiate each term separately: two x to the fifth — ten x to the fourth; minus four x cubed — minus twelve x squared; x — one; minus seven — zero.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $(2x^5 - 4x^3 + x - 7)'$`, color: BLUE },
            { type: 'write', text: r`$= 10x^4 - 12x^2 + 1$`, color: GREEN },
          ],
        },
        {
          say: r`The second is a product: x squared times sine x. The derivative of the first — two x — times sine x; plus x squared times the derivative of sine — cosine x.`,
          board: [
            {
              type: 'write',
              text: r`2) $(x^2 \sin x)' = (x^2)'\sin x + x^2(\sin x)'$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= 2x\sin x + x^2\cos x$`, color: GREEN },
          ],
        },
        {
          say: r`The third is a quotient: x plus one over x minus one. The derivative of the numerator is one, and of the denominator is also one. Compute it with the formula and simplify.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`3)\ \left(\frac{x + 1}{x - 1}\right)' = \frac{1 \cdot (x - 1) - (x + 1) \cdot 1}{(x - 1)^2}`,
            },
          ],
          check: {
            question: r`What is $\left(\frac{x + 1}{x - 1}\right)'$?`,
            choices: [
              r`$\frac{2}{(x - 1)^2}$`,
              r`$1$`,
              r`$\frac{-2}{(x - 1)^2}$`,
              r`$\frac{2x}{(x - 1)^2}$`,
            ],
            answerIndex: 2,
            explanation: r`Numerator: $x - 1 - x - 1 = -2$, so the answer is $\frac{-2}{(x - 1)^2}$.`,
          },
        },
        {
          say: r`The fourth is a composite function. Three x minus one to the fifth: the outer function is the fifth power, the inner one is three x minus one. Five times the inner function to the fourth, times the derivative of the inner one — three. Sine two x: cosine two x times two.`,
          board: [
            {
              type: 'write',
              text: r`4) $\bigl((3x - 1)^5\bigr)' = 5(3x - 1)^4 \cdot 3 = 15(3x - 1)^4$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$(\sin 2x)' = \cos 2x \cdot 2 = 2\cos 2x$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`What is $\bigl((2x + 1)^3\bigr)'$?`,
            choices: [r`$3(2x + 1)^2$`, r`$6(2x + 1)^2$`, r`$6x^2$`, r`$(2x + 1)^2$`],
            answerIndex: 1,
            explanation: r`$3(2x + 1)^2 \cdot (2x + 1)' = 3(2x + 1)^2 \cdot 2 = 6(2x + 1)^2$.`,
          },
        },
        {
          say: r`And an exam-level problem — the equation of a tangent line. y equals x squared minus three x plus one, x naught is two. First the value of the function: four minus six plus one — minus one. Then the derivative: two x minus three, which at two equals one. Substitute into the formula.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $f = x^2 - 3x + 1$, $\ x_0 = 2$`, color: BLUE },
            { type: 'write', text: r`$f(2) = -1$, $\ f'(x) = 2x - 3$, $\ f'(2) = 1$` },
            { type: 'write', text: r`$y = -1 + 1 \cdot (x - 2) = x - 3$`, color: GREEN },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 3*x + 1', color: BLUE },
            { type: 'plot', expr: 'x - 3', color: RED },
            { type: 'point', at: [2, -1], label: '(2, −1)' },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
$(uv)' = u'v'$ is \emph{wrong}. Check: $(x \cdot x)' = (x^2)' = 2x$, but $x' \cdot x' = 1$. Correct: $(uv)' = u'v + uv'$.
\end{remark}
\begin{remark}[mistake 2]
Forgetting the derivative of the inner function: $(\sin 2x)' = \cos 2x$ is \emph{wrong}, the correct answer is $2\cos 2x$; $\ \bigl((3x - 1)^5\bigr)' = 5(3x - 1)^4$ is \emph{wrong}, the correct answer is $15(3x - 1)^4$.
\end{remark}
\begin{remark}[mistake 3]
The derivative of a constant: $(5)' = 5$, $(\pi^2)' = 2\pi$ are \emph{wrong}: these are numbers, and their derivative is $0$. A power: $(x^3)' = 3x^3$ is \emph{wrong}, the exponent decreases by one: $3x^2$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The most frequent is writing the derivative of a product as the product of the derivatives. A simple check: x times x is x squared, and its derivative is two x. But the product of the derivatives is one times one, one. Not equal!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(uv)' = u'v'$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$(x \cdot x)' = 2x$, but $x' \cdot x' = 1$`,
              color: RED,
            },
            { type: 'write', text: r`$(uv)' = u'v + uv'$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake is forgetting the derivative of the inner function: the derivative of sine two x is two cosine two x, not just cosine. The third mistake is the derivative of a number. Both five and pi squared are constants, so their derivative is zero. And with x cubed, don't forget to lower the exponent.`,
          board: [
            {
              type: 'write',
              text: r`$(\sin 2x)' = \cos 2x$ ✗ $\quad 2\cos 2x$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`$(\pi^2)' = 2\pi$ ✗ $\quad 0$ ✓`, color: RED },
            { type: 'write', text: r`$(x^3)' = 3x^3$ ✗ $\quad 3x^2$ ✓`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's test ourselves. What is the derivative of x times cosine x? Remember the product rule and the sign of the derivative of cosine.`,
          board: [{ type: 'write', text: r`$(x\cos x)' = \ ?$`, color: RED }],
          check: {
            question: r`What is $(x\cos x)'$?`,
            choices: [r`$-\sin x$`, r`$\cos x + x\sin x$`, r`$\cos x - x\sin x$`, r`$-x\sin x$`],
            answerIndex: 2,
            explanation: r`$x' \cos x + x(\cos x)' = \cos x - x\sin x$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $f'(x_0) = \lim\limits_{\Delta x \to 0} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}$ — the instantaneous rate of change.
\item Geometric meaning: the slope of the tangent line; $y = f(x_0) + f'(x_0)(x - x_0)$.
\item $(x^n)' = nx^{n-1}$, $(\sin x)' = \cos x$, $(\cos x)' = -\sin x$, $(C)' = 0$.
\item $(uv)' = u'v + uv'$, $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$, $(f(g(x)))' = f'(g(x))g'(x)$.
\end{itemize}
\textbf{Next topics:} analyzing functions with the derivative (increasing and decreasing, extrema), maximum and minimum problems, antiderivatives and the integral.`,
      steps: [
        {
          say: r`Let's sum up. The derivative is the instantaneous rate of change, the limit of the ratio of the changes. On a graph it's the slope of the tangent line. To compute it, the table and four rules are enough, but pay special attention to the product rule and the chain rule.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`f'(x_0) = \lim_{\Delta x \to 0} \frac{\Delta f}{\Delta x}`,
            },
            { type: 'formula', latex: r`(x^n)' = nx^{n-1},\quad (uv)' = u'v + uv'` },
            { type: 'formula', latex: r`y = f(x_0) + f'(x_0)(x - x_0)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Next lesson we'll analyze functions with the derivative: where a function increases, where it decreases, where its maximum and minimum values are. This is one of the highest-scoring topics on the National Certificate exam. In the exercises, identify the structure of the function first. Good luck!`,
          board: [
            { type: 'write', text: r`Next: $f' > 0$ — increasing, $f' < 0$ — decreasing` },
            { type: 'write', text: r`$f'(x_0) = 0$ — a candidate for an extremum`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
