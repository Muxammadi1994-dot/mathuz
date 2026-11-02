import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 11. The derivative and its applications: definition, rules, tangent line, monotonicity, extrema, optimisation — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s1',
  locale: 'en',
  grade: 11,
  plan: {
    title: 'The derivative and its applications',
    objectives: [
      'State the definition of the derivative as a limit and explain its geometric and physical meaning',
      'Use the table of derivatives and the rules of differentiation (product, quotient, chain rule)',
      'Write the equation of the tangent line to a graph at a given point',
      'Use the derivative to find intervals of increase and decrease and the extreme points of a function',
      'Find the greatest and least values on a closed interval and solve a practical optimisation problem',
    ],
    prerequisites: [
      'Linear functions and the gradient (slope) of a straight line',
      'Quadratic inequalities and the sign-chart (interval) method',
      'Trigonometric, exponential and logarithmic functions',
      'An intuitive idea of a limit',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'From average speed to instantaneous speed',
        goal: 'Recall the average rate of change and the gradient of a secant, and lead to the idea of instantaneous speed',
        keyPoints: [
          'Average speed: Δs/Δt',
          'As the interval shrinks, the ratio approaches a single number',
          'That number is the instantaneous speed — the slope of the tangent on the graph',
        ],
        exampleIdeas: [
          's(t) = t^2, average speed on [1, 3] is 4',
          '[1, 2] → 3, [1, 1.1] → 2.1, [1, 1.01] → 2.01',
        ],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Definition and meaning of the derivative',
        goal: "Define the derivative as a limit and derive (x^2)' = 2x from first principles",
        keyPoints: [
          "f'(x0) = lim (f(x0 + Δx) − f(x0))/Δx, Δx → 0",
          "Deriving (x^2)' = 2x",
          "Geometric meaning: k = tan α = f'(x0); physical meaning: v(t) = s'(t)",
        ],
        exampleIdeas: ["f(x) = x^2: f'(3) = 6"],
      },
      {
        id: 'rules',
        kind: 'theorem',
        title: 'Table of derivatives and rules of differentiation',
        goal: 'Basic formulas; derivative of a sum, product, quotient and composite function',
        keyPoints: [
          "(C)' = 0, (x^n)' = n x^(n−1), (sin x)' = cos x, (cos x)' = −sin x, (e^x)' = e^x, (ln x)' = 1/x",
          "(uv)' = u'v + uv', (u/v)' = (u'v − uv')/v^2",
          "(f(g(x)))' = f'(g(x))·g'(x)",
        ],
        exampleIdeas: [
          "(x^2 sin x)' = 2x sin x + x^2 cos x",
          "(sin 3x)' = 3 cos 3x, ((2x + 1)^5)' = 10(2x + 1)^4",
        ],
      },
      {
        id: 'tangent',
        kind: 'discover',
        title: 'Equation of the tangent line',
        goal: 'Derive the tangent line equation and see it on the graph',
        keyPoints: [
          "The tangent passes through (x0, f(x0)) and has gradient f'(x0)",
          "y = f(x0) + f'(x0)(x − x0)",
          'Tangent to y = x^2 at x0 = 1: y = 2x − 1',
        ],
        exampleIdeas: ['y = x^2, x0 = 2: y = 4x − 4'],
      },
      {
        id: 'extrema',
        kind: 'theorem',
        title: 'Monotonicity and extrema',
        goal: 'Use the sign of the derivative to find intervals of increase/decrease and extreme points',
        keyPoints: [
          "f' > 0 on an interval — increasing, f' < 0 — decreasing",
          "Critical point: f'(x) = 0 or the derivative does not exist",
          'Sign changes from + to − — maximum, from − to + — minimum',
        ],
        exampleIdeas: [
          "f(x) = x^3 − 3x: f' = 3(x − 1)(x + 1), max (−1, 2), min (1, −2)",
          'The minimum point of f(x) = x^2 − 6x + 1 is x = 3',
        ],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Greatest and least values on a closed interval',
        goal: 'Algorithm for the greatest and least values of a continuous function on a closed interval',
        keyPoints: [
          "Solve f'(x) = 0",
          'Keep the critical points that lie in the interval',
          'Compare the values at the critical points and at the endpoints',
        ],
        exampleIdeas: ['f(x) = x^3 − 3x^2 on [−1, 3]: greatest 0, least −4'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: value of a derivative → quotient → tangent with a condition → optimisation',
        keyPoints: [
          'Value of the derivative at a point',
          'Derivative of a quotient',
          'Tangent parallel to a given line',
          'Largest volume of a box (optimisation)',
        ],
        exampleIdeas: [
          "f(x) = x^3 − 4x^2 + 5: f'(2) = −4",
          "f(x) = (2x + 1)/(x − 1): f'(2) = −3",
          'Tangent to y = x^2 − 4x + 5 parallel to y = 2x + 7: y = 2x − 4',
          '12 × 12 sheet, squares of side x cut from the corners: x = 2, V = 128',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at mistakes that often appear in exams and understand why they happen',
        keyPoints: [
          "Writing (uv)' = u'v'",
          'Forgetting the derivative of the inner function in the chain rule',
          'Confusing the maximum point with the maximum value; not checking the endpoints',
        ],
        exampleIdeas: [
          "(x·x)' = 2x ≠ 1",
          "(sin 3x)' ≠ cos 3x",
          'y = x^2 on [−1, 3]: greatest value 9',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the key ideas together and link them to integration',
        keyPoints: [
          "The derivative is the instantaneous rate of change of a function: f'(x0) equals the gradient of the tangent, and the tangent line is y = f(x0) + f'(x0)(x − x0).",
          'Derivatives are found with the table of formulas and the rules; in the chain rule you must multiply by the derivative of the inner function.',
          'The sign of the derivative shows where a function increases or decreases and where its extrema are; the greatest and least values on a closed interval are found by comparing the values at the critical points and at the endpoints.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A car travels $s(t) = t^2$ metres in $t$ seconds. Its \textbf{average speed} on the time interval $[t_1, t_2]$ is
\[ v_{\text{avg}} = \frac{\Delta s}{\Delta t} = \frac{s(t_2) - s(t_1)}{t_2 - t_1}. \]
\begin{example}
On $[1, 3]$: $v_{\text{avg}} = \frac{9 - 1}{3 - 1} = 4$ m/s.
\end{example}
Now we shrink the interval around $t = 1$:
\begin{center}
\begin{tabular}{cccc}
interval & $[1, 2]$ & $[1, 1.1]$ & $[1, 1.01]$ \\
$\frac{\Delta s}{\Delta t}$ & $3$ & $2.1$ & $2.01$
\end{tabular}
\end{center}
The ratio approaches $2$: this is the car's \textbf{instantaneous speed} at $t = 1$. On the graph, $\frac{\Delta s}{\Delta t}$ is the gradient of a secant; as the interval shrinks, the secant turns into the tangent.`,
      steps: [
        {
          say: r`Hello everyone! Today we meet the most powerful tool in calculus — the derivative. It starts with a simple question: a car travels $s(t) = t^2$ metres. What is its average speed between the first and third seconds? We divide distance by time: eight metres in two seconds, so four metres per second.`,
          board: [
            { type: 'write', text: r`$s(t) = t^2$ (m)`, color: BLUE },
            {
              type: 'formula',
              latex: r`v_{\text{avg}} = \frac{\Delta s}{\Delta t} = \frac{s(3) - s(1)}{3 - 1}`,
            },
            { type: 'write', text: r`$= \frac{9 - 1}{2} = 4$ m/s`, color: GREEN },
          ],
        },
        {
          say: r`But a speedometer doesn't show the average — it shows the speed right now. So let's squeeze the interval down to one point: on $[1, 2]$ the ratio is 3, on $[1, 1.1]$ it is 2.1, and on $[1, 1.01]$ it is 2.01. Look — the numbers are heading towards 2. That 2 is the instantaneous speed at the first second.`,
          board: [
            { type: 'write', text: r`$[1, 2]$: $\frac{4 - 1}{1} = 3$` },
            { type: 'write', text: r`$[1, 1.1]$: $\frac{1.21 - 1}{0.1} = 2.1$` },
            { type: 'write', text: r`$[1, 1.01]$: $\frac{1.0201 - 1}{0.01} = 2.01$` },
            { type: 'write', text: r`$\Delta t \to 0$: $\ v(1) = 2$ m/s`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`What does this look like on the graph? The secant through $(1, 1)$ and $(2, 4)$ has gradient 3. If we slide the second point towards the first, the secant rotates and becomes a line that just touches the parabola — the tangent. Its gradient is 2. Try it yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Secant: $y = 3x - 2$ (gradient 3)`, color: GRAY },
            { type: 'write', text: r`Tangent: $y = 2x - 1$ (gradient 2)`, color: RED },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: '3*x - 2', color: GRAY },
            { type: 'plot', expr: '2*x - 1', color: RED },
            { type: 'point', at: [1, 1], label: 'A' },
            { type: 'point', at: [2, 4], label: 'B' },
          ],
          check: {
            question: r`What is the average rate of change of $f(x) = x^2$ on the interval $[2, 4]$?`,
            choices: ['$6$', '$12$', '$3$', '$8$'],
            answerIndex: 0,
            explanation: r`$\frac{f(4) - f(2)}{4 - 2} = \frac{16 - 4}{2} = 6$.`,
          },
        },
      ],
    },
    /* 2. define */
    {
      materialLatex: r`\begin{definition}
Let $f$ be defined near the point $x_0$. An increment $\Delta x$ of the argument gives an increment of the function $\Delta f = f(x_0 + \Delta x) - f(x_0)$. If the ratio $\frac{\Delta f}{\Delta x}$ has a finite limit as $\Delta x \to 0$, this limit is called the \textbf{derivative} of $f$ at $x_0$:
\[ f'(x_0) = \lim_{\Delta x \to 0} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}. \]
\end{definition}
\begin{example}
For $f(x) = x^2$: $\Delta f = (x + \Delta x)^2 - x^2 = 2x\,\Delta x + (\Delta x)^2$, $\frac{\Delta f}{\Delta x} = 2x + \Delta x \to 2x$. Hence $(x^2)' = 2x$.
\end{example}
\begin{remark}
\textbf{Geometric meaning:} $f'(x_0) = k = \tan \alpha$ is the gradient of the tangent to the graph at $(x_0, f(x_0))$ ($\alpha$ is the angle the tangent makes with the $x$-axis). \textbf{Physical meaning:} if $s(t)$ is distance, then $v(t) = s'(t)$ is the instantaneous velocity.
\end{remark}`,
      steps: [
        {
          say: r`Now the precise definition. We give the argument a small increment $\Delta x$, and the function changes by $\Delta f$. Their ratio is an average rate. The limit of this ratio as $\Delta x$ tends to zero is called the derivative. Let's put a box around this formula.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Definition', color: BLUE },
            { type: 'write', text: r`$\Delta f = f(x_0 + \Delta x) - f(x_0)$` },
            {
              type: 'formula',
              latex: r`f'(x_0) = \lim_{\Delta x \to 0} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's find the derivative of $x^2$ from first principles. Expand the bracket: $\Delta f = 2x\,\Delta x + (\Delta x)^2$. Divide by $\Delta x$ and we get $2x + \Delta x$. As $\Delta x$ tends to zero, the second term disappears. Result: $(x^2)' = 2x$.`,
          board: [
            { type: 'write', text: r`$f(x) = x^2$:`, color: BLUE },
            {
              type: 'write',
              text: r`$\Delta f = (x + \Delta x)^2 - x^2 = 2x\,\Delta x + (\Delta x)^2$`,
            },
            { type: 'write', text: r`$\frac{\Delta f}{\Delta x} = 2x + \Delta x \to 2x$` },
            { type: 'formula', latex: r`(x^2)' = 2x` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Remember the two meanings of the derivative. Geometric: $f'(x_0)$ is the gradient of the tangent, that is, the tangent of the angle the tangent line makes with the $x$-axis. Physical: the derivative of distance is velocity. For our car, $s'(1) = 2 \cdot 1 = 2$ — exactly what the table showed!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Geometric: $k = \tan \alpha = f'(x_0)$`, color: BLUE },
            { type: 'write', text: r`Physical: $v(t) = s'(t)$`, color: BLUE },
            {
              type: 'write',
              text: r`$s(t) = t^2 \Rightarrow v(1) = 2 \cdot 1 = 2$ m/s`,
              color: GREEN,
            },
          ],
          check: {
            question: r`If $f(x) = x^2$, what is $f'(3)$?`,
            choices: ['$6$', '$9$', '$3$', '$2$'],
            answerIndex: 0,
            explanation: r`$f'(x) = 2x$, so $f'(3) = 2 \cdot 3 = 6$.`,
          },
        },
      ],
    },
    /* 3. rules (theorem) */
    {
      materialLatex: r`\begin{property}[table of derivatives]
\[ (C)' = 0, \quad (x^n)' = n x^{n-1}, \quad (\sqrt{x})' = \frac{1}{2\sqrt{x}}, \]
\[ (\sin x)' = \cos x, \quad (\cos x)' = -\sin x, \quad (e^x)' = e^x, \quad (\ln x)' = \frac{1}{x}. \]
\end{property}
\begin{theorem}[rules of differentiation]
If $u$ and $v$ are differentiable functions and $C$ is a constant, then
\[ (u \pm v)' = u' \pm v', \quad (Cu)' = Cu', \quad (uv)' = u'v + uv', \quad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2} \ (v \ne 0). \]
\end{theorem}
\begin{proof}[product rule]
$\Delta(uv) = (u + \Delta u)(v + \Delta v) - uv = \Delta u \cdot v + u \cdot \Delta v + \Delta u \cdot \Delta v$. Divide by $\Delta x$ and let $\Delta x \to 0$: since $\Delta u \to 0$, the last term tends to zero and $(uv)' = u'v + uv'$.
\end{proof}
\begin{theorem}[chain rule]
\[ \big(f(g(x))\big)' = f'(g(x)) \cdot g'(x). \]
\end{theorem}
\begin{example}
$(x^2 \sin x)' = 2x \sin x + x^2 \cos x$; $(\sin 3x)' = 3\cos 3x$; $\big((2x + 1)^5\big)' = 5(2x + 1)^4 \cdot 2 = 10(2x + 1)^4$.
\end{example}`,
      steps: [
        {
          say: r`So that we don't have to compute a limit every time, there is a table of derivatives. Power rule: the exponent comes down in front and drops by one. The derivative of sine is cosine, and of cosine is minus sine. $e^x$ is its own derivative, and the derivative of $\ln x$ is $\frac{1}{x}$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Table', color: BLUE },
            { type: 'formula', latex: r`(C)' = 0, \quad (x^n)' = n x^{n-1}` },
            { type: 'formula', latex: r`(\sin x)' = \cos x, \quad (\cos x)' = -\sin x` },
            { type: 'formula', latex: r`(e^x)' = e^x, \quad (\ln x)' = \frac{1}{x}` },
            { type: 'formula', latex: r`(\sqrt{x})' = \frac{1}{2\sqrt{x}}` },
          ],
        },
        {
          say: r`Now the rules. The derivative of a sum is the sum of the derivatives. But be careful with a product: derivative of the first times the second, plus the first times the derivative of the second. In the quotient rule there is a difference on top and the denominator squared at the bottom.`,
          board: [
            { type: 'write', text: 'Rules', color: BLUE },
            { type: 'formula', latex: r`(uv)' = u'v + uv'` },
            { type: 'formula', latex: r`\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`What is $(x^2 \sin x)'$?`,
            choices: [
              r`$2x \sin x + x^2 \cos x$`,
              r`$2x \cos x$`,
              r`$2x \sin x - x^2 \cos x$`,
              r`$x^2 \cos x$`,
            ],
            answerIndex: 0,
            explanation: r`$u = x^2$, $v = \sin x$: $u'v + uv' = 2x \sin x + x^2 \cos x$.`,
          },
        },
        {
          say: r`The rule you will use most is the chain rule. First differentiate the outer function, leaving the inside unchanged, then multiply by the derivative of the inner function. The derivative of $\sin 3x$ is $3\cos 3x$; for $(2x + 1)^5$ we take $5(2x+1)^4$ and multiply by two, giving $10(2x + 1)^4$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\big(f(g(x))\big)' = f'(g(x)) \cdot g'(x)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$(\sin 3x)' = \cos 3x \cdot 3 = 3\cos 3x$` },
            { type: 'write', text: r`$\big((2x + 1)^5\big)' = 5(2x + 1)^4 \cdot 2$` },
            { type: 'write', text: r`$= 10(2x + 1)^4$`, color: GREEN },
          ],
          check: {
            question: r`What is $\big((3x - 1)^4\big)'$?`,
            choices: [r`$12(3x - 1)^3$`, r`$4(3x - 1)^3$`, r`$12(3x - 1)^4$`, r`$3(3x - 1)^3$`],
            answerIndex: 0,
            explanation: r`$4(3x - 1)^3 \cdot (3x - 1)' = 4(3x - 1)^3 \cdot 3 = 12(3x - 1)^3$.`,
          },
        },
      ],
    },
    /* 4. tangent (discover) */
    {
      materialLatex: r`The tangent to the graph at the point $M(x_0, f(x_0))$ is the straight line through this point with gradient $k = f'(x_0)$. A line through a point with gradient $k$ is written $y - y_0 = k(x - x_0)$, therefore:
\begin{rule}[equation of the tangent]
\[ y = f(x_0) + f'(x_0)(x - x_0). \]
\end{rule}
\begin{example}
For $y = x^2$ at $x_0 = 1$: $f(1) = 1$, $f'(x) = 2x$, $f'(1) = 2$. Tangent: $y = 1 + 2(x - 1) = 2x - 1$.
\end{example}`,
      steps: [
        {
          say: r`Now let's derive the equation of the tangent line. A tangent is fixed by two things: it passes through $(x_0, f(x_0))$ and its gradient is $f'(x_0)$. If we write the equation of a line from a point and a gradient, we get the tangent formula.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Point: $(x_0, f(x_0))$, gradient: $k = f'(x_0)$` },
            { type: 'write', text: r`$y - y_0 = k(x - x_0)$` },
            { type: 'formula', latex: r`y = f(x_0) + f'(x_0)(x - x_0)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Example: the tangent to $y = x^2$ at $x_0 = 1$. The function value is one, the derivative is $2x$, so $f'(1) = 2$. Substituting: $y = 1 + 2(x - 1)$, that is $y = 2x - 1$. Look at the graph: the red line touches the parabola at $A$ and does not cross it.`,
          board: [
            { type: 'write', text: r`$f(1) = 1$, $\ f'(1) = 2$`, color: BLUE },
            { type: 'write', text: r`$y = 1 + 2(x - 1) = 2x - 1$`, color: GREEN },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: '2*x - 1', color: RED },
            { type: 'point', at: [1, 1], label: 'A' },
          ],
          check: {
            question: r`Which is the equation of the tangent to the graph of $y = x^2$ at $x_0 = 2$?`,
            choices: [r`$y = 4x - 4$`, r`$y = 4x + 4$`, r`$y = 2x$`, r`$y = 4x - 2$`],
            answerIndex: 0,
            explanation: r`$f(2) = 4$, $f'(2) = 4$: $y = 4 + 4(x - 2) = 4x - 4$.`,
          },
        },
      ],
    },
    /* 5. extrema (theorem) */
    {
      materialLatex: r`\begin{theorem}[test for monotonicity]
If $f'(x) > 0$ on an interval $(a, b)$, then $f$ is increasing on it; if $f'(x) < 0$, it is decreasing.
\end{theorem}
\begin{definition}
Interior points of the domain where $f'(x) = 0$ or $f'(x)$ does not exist are called \textbf{critical points}.
\end{definition}
\begin{theorem}[first derivative test]
Let $x_0$ be a critical point at which $f$ is continuous. If $f'$ changes sign from $+$ to $-$ as we pass through $x_0$, then $x_0$ is a \textbf{maximum point}; if it changes from $-$ to $+$, it is a \textbf{minimum point}.
\end{theorem}
\begin{example}
$f(x) = x^3 - 3x$. $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$. $f' > 0$ for $x < -1$ or $x > 1$, and $f' < 0$ for $-1 < x < 1$. The function increases on $(-\infty, -1]$ and $[1, +\infty)$ and decreases on $[-1, 1]$. $x_{max} = -1$, $f_{max} = f(-1) = 2$; $x_{min} = 1$, $f_{min} = f(1) = -2$.
\end{example}`,
      steps: [
        {
          say: r`The derivative also tells us how a function behaves. If the tangent points upwards — the derivative is positive — the function is increasing; if the derivative is negative, it is decreasing. Points where the derivative is zero or does not exist are called critical points, and extrema can only occur among them.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$f'(x) > 0$ $\Rightarrow$ $f$ increasing`, color: GREEN },
            { type: 'write', text: r`$f'(x) < 0$ $\Rightarrow$ $f$ decreasing`, color: RED },
            { type: 'write', text: r`Critical point: $f'(x) = 0$ or $f'$ undefined` },
            { type: 'write', text: r`$+ \to -$: maximum, $\ - \to +$: minimum`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's investigate $f(x) = x^3 - 3x$. The derivative is $3x^2 - 3$; factorise it: $3(x - 1)(x + 1)$. The critical points are minus one and one. Using a sign chart we fill in the signs: plus on the outside, minus in the middle.`,
          board: [
            { type: 'write', text: r`$f(x) = x^3 - 3x$`, color: BLUE },
            { type: 'write', text: r`$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$` },
            { type: 'write', text: r`on $(-\infty, -1)$: $f' > 0$`, color: GREEN },
            { type: 'write', text: r`on $(-1, 1)$: $f' < 0$`, color: RED },
            { type: 'write', text: r`on $(1, +\infty)$: $f' > 0$`, color: GREEN },
          ],
        },
        {
          say: r`So at minus one the sign changes from plus to minus — that's a maximum point, and the function value there is two. At one it changes from minus to plus — a minimum, with value minus two. Look at the graph: the "hill" and the "valley" are exactly at these points, and the tangent there is horizontal.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x_{max} = -1$, $\ f(-1) = 2$`, color: GREEN },
            { type: 'write', text: r`$x_{min} = 1$, $\ f(1) = -2$`, color: GREEN },
            { type: 'axes' },
            { type: 'plot', expr: 'x^3 - 3*x', color: BLUE },
            { type: 'point', at: [-1, 2], label: 'max' },
            { type: 'point', at: [1, -2], label: 'min' },
          ],
          check: {
            question: r`What is the minimum point of $f(x) = x^2 - 6x + 1$?`,
            choices: [r`$x = 3$`, r`$x = -8$`, r`$x = -3$`, r`$x = 6$`],
            answerIndex: 0,
            explanation: r`$f'(x) = 2x - 6 = 0 \Rightarrow x = 3$; the sign changes from $-$ to $+$. $-8$ is the minimum value $f(3)$, not the point.`,
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}
To find the greatest and least values of a function $f$ continuous on $[a, b]$:
\begin{enumerate}
\item find $f'(x)$ and solve $f'(x) = 0$;
\item keep the critical points that lie in the interval;
\item evaluate $f$ at these points and at the endpoints $a$, $b$;
\item choose the greatest and the least of these values.
\end{enumerate}
\end{rule}
\begin{example}
$f(x) = x^3 - 3x^2$ on $[-1, 3]$. $f'(x) = 3x^2 - 6x = 3x(x - 2) = 0 \Rightarrow x = 0,\ x = 2$ (both in the interval). $f(-1) = -4$, $f(0) = 0$, $f(2) = -4$, $f(3) = 0$. Greatest value $0$, least value $-4$.
\end{example}`,
      steps: [
        {
          say: r`A very common exam question: the greatest and least values on a closed interval. The algorithm has four steps: set the derivative equal to zero, keep the critical points inside the interval, evaluate the function there and at the endpoints, then compare. Don't forget the endpoints!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) solve $f'(x) = 0$`, color: BLUE },
            { type: 'write', text: '2) keep critical points in the interval', color: BLUE },
            { type: 'write', text: r`3) evaluate $f$ there and at the endpoints`, color: BLUE },
            { type: 'write', text: '4) compare', color: BLUE },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Example: $f(x) = x^3 - 3x^2$ on the interval from minus one to three. The derivative is $3x(x - 2)$, so the critical points are zero and two — both inside the interval. We compute four values: minus four, zero, minus four, zero. So the greatest value is zero and the least is minus four.`,
          board: [
            { type: 'write', text: r`$f(x) = x^3 - 3x^2$, $\ [-1, 3]$`, color: BLUE },
            { type: 'write', text: r`$f'(x) = 3x(x - 2) = 0 \Rightarrow x = 0,\ x = 2$` },
            { type: 'write', text: r`$f(-1) = -4$, $f(0) = 0$, $f(2) = -4$, $f(3) = 0$` },
            { type: 'write', text: r`$\max = 0$, $\quad \min = -4$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`What is the greatest value of $f(x) = x^3 - 3x$ on the interval $[0, 2]$?`,
            choices: ['$2$', '$0$', '$-2$', '$1$'],
            answerIndex: 0,
            explanation: r`$f'(x) = 3x^2 - 3 = 0 \Rightarrow x = 1$ (in the interval). $f(0) = 0$, $f(1) = -2$, $f(2) = 8 - 6 = 2$. The greatest is $2$ — at an endpoint.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Given $f(x) = x^3 - 4x^2 + 5$, find $f'(2)$.
\end{example}
\begin{solution}
$f'(x) = 3x^2 - 8x$, $f'(2) = 12 - 16 = -4$.
\end{solution}
\begin{example}
Given $f(x) = \frac{2x + 1}{x - 1}$, find $f'(2)$.
\end{example}
\begin{solution}
$f'(x) = \frac{2(x - 1) - (2x + 1) \cdot 1}{(x - 1)^2} = \frac{-3}{(x - 1)^2}$, $f'(2) = -3$.
\end{solution}
\begin{example}
Find the equation of the tangent to $y = x^2 - 4x + 5$ that is parallel to the line $y = 2x + 7$.
\end{example}
\begin{solution}
Parallel lines have equal gradients: $f'(x_0) = 2$. $f'(x) = 2x - 4 = 2 \Rightarrow x_0 = 3$, $f(3) = 2$. Tangent: $y = 2 + 2(x - 3) = 2x - 4$.
\end{solution}
\begin{example}[exam level]
From each corner of a square metal sheet of side $12$ cm, equal squares of side $x$ are cut out and the sides are folded up to make an open box. For what $x$ is the volume of the box greatest?
\end{example}
\begin{solution}
The base of the box is $(12 - 2x) \times (12 - 2x)$ and its height is $x$: $V(x) = x(12 - 2x)^2$, $0 < x < 6$.
\[ V'(x) = (12 - 2x)^2 - 4x(12 - 2x) = (12 - 2x)(12 - 6x). \]
On $(0, 6)$, $V'(x) = 0 \Rightarrow x = 2$. For $0 < x < 2$, $V' > 0$; for $2 < x < 6$, $V' < 0$, so $x = 2$ is a maximum point. $V(2) = 2 \cdot 8^2 = 128$ cm$^3$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. The first is simple: differentiate term by term and substitute $x = 2$. $3 \cdot 4$ is twelve, $8 \cdot 2$ is sixteen. Answer: minus four.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $f(x) = x^3 - 4x^2 + 5$, $\ f'(2) = \ ?$`, color: BLUE },
            { type: 'write', text: r`$f'(x) = 3x^2 - 8x$` },
            { type: 'write', text: r`$f'(2) = 12 - 16 = -4$`, color: GREEN },
          ],
        },
        {
          say: r`The second is a quotient. The derivative of the numerator is two, of the denominator is one. By the formula: $2(x - 1) - (2x + 1)$, which is minus three, over $(x - 1)^2$. At $x = 2$ the denominator is one, so $f'(2) = -3$.`,
          board: [
            { type: 'write', text: r`2) $f(x) = \frac{2x + 1}{x - 1}$`, color: BLUE },
            {
              type: 'write',
              text: r`$f'(x) = \frac{2(x - 1) - (2x + 1)}{(x - 1)^2} = \frac{-3}{(x - 1)^2}$`,
            },
            { type: 'write', text: r`$f'(2) = -3$`, color: GREEN },
          ],
        },
        {
          say: r`The third is harder: a tangent to $y = x^2 - 4x + 5$ parallel to $y = 2x + 7$. Parallel lines have equal gradients, so $f'(x_0) = 2$. From $2x - 4 = 2$ we get $x_0 = 3$, and the function value is two. Tangent: $y = 2x - 4$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $y = x^2 - 4x + 5$, tangent $\parallel y = 2x + 7$`,
              color: BLUE,
            },
            { type: 'write', text: r`$f'(x_0) = 2$: $\ 2x_0 - 4 = 2 \Rightarrow x_0 = 3$` },
            { type: 'write', text: r`$f(3) = 9 - 12 + 5 = 2$` },
            { type: 'write', text: r`$y = 2 + 2(x - 3) = 2x - 4$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check on the picture: the parabola, the tangent at $(3, 2)$ and the given line in grey. The two lines really are parallel. Now a question: at which point of the parabola is the tangent horizontal, that is, has gradient zero?`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4*x + 5', color: BLUE },
            { type: 'plot', expr: '2*x - 4', color: RED },
            { type: 'plot', expr: '2*x + 7', color: GRAY },
            { type: 'point', at: [3, 2], label: 'M' },
          ],
          check: {
            question: r`At which point of the graph of $y = x^2 - 4x + 5$ is the tangent parallel to the $x$-axis?`,
            choices: [r`$(2, 1)$`, r`$(0, 5)$`, r`$(4, 5)$`, r`$(1, 2)$`],
            answerIndex: 0,
            explanation: r`$f'(x) = 2x - 4 = 0 \Rightarrow x = 2$, $f(2) = 4 - 8 + 5 = 1$.`,
          },
        },
        {
          say: r`Now an exam-level practical problem. From the corners of a square metal sheet with side twelve centimetres we cut small squares of side $x$ and fold up the edges. The base of the box is a square of side $12 - 2x$ and the height is $x$. The volume is $V(x) = x(12 - 2x)^2$, where $0 < x < 6$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) Box: make the volume as large as possible', color: BLUE },
            { type: 'write', text: r`$V(x) = x(12 - 2x)^2$, $\ 0 < x < 6$` },
            {
              type: 'polygon',
              points: [
                [-6, -6],
                [6, -6],
                [6, 6],
                [-6, 6],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-6, -6],
                [-4, -6],
                [-4, -4],
                [-6, -4],
              ],
            },
            {
              type: 'polygon',
              points: [
                [4, -6],
                [6, -6],
                [6, -4],
                [4, -4],
              ],
            },
            {
              type: 'polygon',
              points: [
                [4, 4],
                [6, 4],
                [6, 6],
                [4, 6],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-6, 4],
                [-4, 4],
                [-4, 6],
                [-6, 6],
              ],
            },
            { type: 'point', at: [-5.3, -7], label: 'x' },
            { type: 'point', at: [-1, -7.2], label: '12 − 2x' },
          ],
        },
        {
          say: r`Differentiate and take out the common factor $(12 - 2x)$: $V' = (12 - 2x)(12 - 6x)$. On our interval the derivative is zero only at $x = 2$, and the sign changes from plus to minus there — a maximum. The largest volume is $2 \cdot 8^2 = 128$ cubic centimetres.`,
          board: [
            { type: 'write', text: r`$V' = (12 - 2x)^2 - 4x(12 - 2x)$` },
            { type: 'write', text: r`$= (12 - 2x)(12 - 6x)$` },
            { type: 'write', text: r`$x = 2$: $\ V' \colon + \to -$, maximum` },
            { type: 'write', text: r`$V_{max} = V(2) = 2 \cdot 8^2 = 128$ cm$^3$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`If the sheet is $6 \times 6$, for which $x$ is the volume of the box greatest?`,
            choices: [r`$x = 1$`, r`$x = 2$`, r`$x = \frac{3}{2}$`, r`$x = 3$`],
            answerIndex: 0,
            explanation: r`$V = x(6 - 2x)^2$, $V' = (6 - 2x)(6 - 6x) = 0 \Rightarrow x = 1$ ($x = 3$ is not in the interval). $V(1) = 16$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Writing $(uv)' = u'v'$ is \emph{wrong}. For example, $(x \cdot x)' = (x^2)' = 2x$, but $x' \cdot x' = 1$. Correct: $(uv)' = u'v + uv'$.
\end{remark}
\begin{remark}[Mistake 2]
Forgetting the derivative of the inner function: $(\sin 3x)' \ne \cos 3x$, $\big((2x + 1)^5\big)' \ne 5(2x + 1)^4$. Correct: $3\cos 3x$ and $10(2x + 1)^4$.
\end{remark}
\begin{remark}[Mistake 3]
Confusing the maximum \emph{point} ($x$) with the maximum \emph{value} ($f(x)$), and not checking the values at the endpoints. For example, for $y = x^2$ on $[-1, 3]$ the only critical point $x = 0$ gives the minimum, while the greatest value is at an endpoint: $f(3) = 9$.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. First: taking the derivative of a product to be the product of the derivatives. A quick check: $x \cdot x = x^2$, whose derivative is $2x$. But $x' \cdot x' = 1 \cdot 1 = 1$. Not equal! The product rule has two terms.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(uv)' = u'v'$ ✗`, color: RED },
            { type: 'write', text: r`$(x \cdot x)' = 2x$, but $x' \cdot x' = 1$`, color: RED },
            { type: 'write', text: r`$(uv)' = u'v + uv'$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake is forgetting the inner function. People write the derivative of $\sin 3x$ as $\cos 3x$ and forget to multiply by three. In the same way, for $(2x + 1)^5$ you must multiply by two. Ask yourself: is there just $x$ inside, or some other expression?`,
          board: [
            { type: 'write', text: r`$(\sin 3x)' = \cos 3x$ ✗`, color: RED },
            { type: 'write', text: r`$(\sin 3x)' = 3\cos 3x$ ✓`, color: GREEN },
            { type: 'write', text: r`$\big((2x + 1)^5\big)' = 10(2x + 1)^4$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake: the question asks for the "greatest value", but the answer given is $x$, or the endpoints are never checked. Take $y = x^2$ from minus one to three: the only critical point is zero, but it gives the minimum! So where is the greatest value?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = x^2$, $\ [-1, 3]$`, color: BLUE },
            {
              type: 'write',
              text: r`$y' = 2x = 0 \Rightarrow x = 0$, $\ y(0) = 0$ — min`,
              color: RED,
            },
            { type: 'write', text: r`Endpoints: $y(-1) = 1$, $\ y(3) = 9$` },
          ],
          check: {
            question: r`What is the greatest value of $y = x^2$ on the interval $[-1, 3]$?`,
            choices: ['$9$', '$0$', '$1$', '$3$'],
            answerIndex: 0,
            explanation: r`At the critical point $y(0) = 0$; at the endpoints $y(-1) = 1$, $y(3) = 9$. The greatest is $9$ ($x = 3$ is the point, not the value).`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $f'(x_0) = \lim\limits_{\Delta x \to 0} \frac{\Delta f}{\Delta x}$ — instantaneous rate of change; $f'(x_0) = \tan \alpha$ — gradient of the tangent.
\item $(uv)' = u'v + uv'$, $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$, $\big(f(g(x))\big)' = f'(g(x))\,g'(x)$.
\item Tangent: $y = f(x_0) + f'(x_0)(x - x_0)$.
\item $f' > 0$ — increasing, $f' < 0$ — decreasing; sign $+ \to -$ maximum, $- \to +$ minimum.
\item On a closed interval: compare the values at the critical points and at the endpoints.
\end{itemize}
\textbf{Next topic:} antiderivatives and the integral — the inverse of differentiation.`,
      steps: [
        {
          say: r`Let's sum up. The derivative is the instantaneous rate of change of a function, and on the graph it is the gradient of the tangent. We compute it with the table and the rules, and in the chain rule we never forget to multiply by the inner derivative. The tangent line is written from a point and a gradient.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`f'(x_0) = \lim_{\Delta x \to 0} \frac{\Delta f}{\Delta x} = \tan \alpha`,
            },
            { type: 'write', text: r`$y = f(x_0) + f'(x_0)(x - x_0)$` },
            { type: 'write', text: r`$f' > 0$ — increasing, $f' < 0$ — decreasing` },
          ],
        },
        {
          say: r`The sign of the derivative reveals the extrema, and on a closed interval we check the endpoints too. Next lesson we ask the reverse question: if we know the derivative, how do we find the function itself? That will be the integral. Do your homework — good luck!`,
          board: [
            { type: 'write', text: 'Critical points + endpoints', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Next: antiderivatives and the integral' },
          ],
        },
      ],
    },
  ],
};
