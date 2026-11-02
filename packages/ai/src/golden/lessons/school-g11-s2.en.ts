import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
/** Shading an area: short vertical lines at the given x between the lower and upper boundary. */
const hatch = (xs: number[], lo: (x: number) => number, hi: (x: number) => number) =>
  xs.map((x) => ({
    type: 'line' as const,
    from: [x, Math.round(lo(x) * 100) / 100] as P,
    to: [x, Math.round(hi(x) * 100) / 100] as P,
    color: GREEN,
  }));
const zero = () => 0;

/** Grade 11. Antiderivatives and the integral: the Fundamental Theorem (Newton–Leibniz formula), area under a curve — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s2',
  locale: 'en',
  grade: 11,
  plan: {
    title: 'Antiderivatives and the integral',
    objectives: [
      'State the definition of an antiderivative and explain the general form F(x) + C',
      'Find indefinite integrals using the table of antiderivatives and the rules of integration',
      'Evaluate a definite integral with the Newton–Leibniz formula',
      'Find the area under a curve and the area between two curves using integrals',
    ],
    prerequisites: [
      'The derivative and the table of derivatives',
      'The chain rule',
      'Quadratic equations and graphs of functions',
      'Area of a triangle and a rectangle',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: the table of derivatives',
        goal: 'Refresh the table of derivatives and pose the reverse question',
        keyPoints: [
          "(x^n)' = n x^(n−1), (sin x)' = cos x, (cos x)' = −sin x, (e^x)' = e^x",
          'Reverse question: which function has derivative 2x?',
        ],
        exampleIdeas: ["(x^2)' = 2x, (x^2 + 5)' = 2x"],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'From velocity to distance',
        goal: 'Show that the area under a velocity graph equals the distance travelled',
        keyPoints: [
          'Constant v: distance = area of a rectangle',
          'v(t) = 2t: distance = area of a triangle = 9 = s(3) − s(0), s(t) = t^2',
          'Area = change in the antiderivative',
        ],
        exampleIdeas: ['v = 3, t ∈ [0, 4]: s = 12', 'v = 2t, t ∈ [0, 3]: s = 9'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Antiderivative',
        goal: 'Definition, general form F(x) + C, and the antiderivative through a given point',
        keyPoints: [
          "If F'(x) = f(x), then F is an antiderivative of f",
          'All antiderivatives: F(x) + C; ∫ f(x) dx = F(x) + C',
          'Finding C from a condition',
        ],
        exampleIdeas: ['f = 3x^2: F = x^3 + C', 'f = 2x, F(1) = 5: F = x^2 + 4'],
      },
      {
        id: 'table',
        kind: 'theorem',
        title: 'Table of antiderivatives and rules',
        goal: 'Table formulas, the sum and constant-multiple rules, linear argument',
        keyPoints: [
          '∫ x^n dx = x^(n+1)/(n+1) + C (n ≠ −1), ∫ dx/x = ln|x| + C',
          '∫ e^x dx = e^x + C, ∫ sin x dx = −cos x + C, ∫ cos x dx = sin x + C',
          '∫ f(kx + b) dx = (1/k) F(kx + b) + C',
        ],
        exampleIdeas: [
          '∫(4x^3 − 6x + 2)dx = x^4 − 3x^2 + 2x + C',
          '∫ cos 2x dx = (1/2) sin 2x + C',
        ],
      },
      {
        id: 'newton',
        kind: 'theorem',
        title: 'The Newton–Leibniz formula and the area under a curve',
        goal: 'Evaluate a definite integral and interpret it as an area',
        keyPoints: [
          '∫_a^b f(x) dx = F(b) − F(a)',
          'If f ≥ 0, then S = ∫_a^b f(x) dx',
          'y = x^2 on [0, 2]: S = 8/3',
        ],
        exampleIdeas: ['∫_0^2 (3x^2 − 2x) dx = 4'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Area between two curves',
        goal: 'Algorithm for the area of a region bounded by two graphs',
        keyPoints: [
          'The intersection points are the limits of integration',
          'Decide which graph is on top',
          'S = ∫_a^b (f(x) − g(x)) dx, f ≥ g',
        ],
        exampleIdeas: ['y = x^2 and y = 2x: S = 4/3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: definite integral → trigonometric → area under a parabola → area between two curves',
        keyPoints: [
          'Definite integral of a polynomial',
          'Integral of a trigonometric function',
          'Area bounded by a parabola and the x-axis',
          'Area between a parabola and a straight line',
        ],
        exampleIdeas: [
          '∫_1^3 (2x + 1) dx = 10',
          '∫_0^π sin x dx = 2',
          'y = 4 − x^2 and the x-axis: S = 32/3',
          'y = x^2 and y = x + 2: S = 9/2',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes with integrals and correct them',
        keyPoints: [
          'Taking F(a) − F(b) instead of F(b) − F(a)',
          'Forgetting the factor 1/k',
          'Treating the integral as the area when the graph is below the x-axis',
        ],
        exampleIdeas: ['∫ cos 2x dx ≠ sin 2x + C', '∫_{−2}^{2} (x^2 − 4) dx = −32/3, area 32/3'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the key ideas together',
        keyPoints: [
          "If F'(x) = f(x), then F is an antiderivative of f, and all antiderivatives are written as F(x) + C.",
          'A definite integral is evaluated with the Newton–Leibniz formula: ∫_a^b f(x) dx = F(b) − F(a).',
          'If f ≥ 0, the integral equals the area under the curve; the area between two curves is the integral of the upper function minus the lower one.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Last lesson we learned to differentiate:
\[ (x^n)' = n x^{n-1}, \quad (\sin x)' = \cos x, \quad (\cos x)' = -\sin x, \quad (e^x)' = e^x, \quad (\ln x)' = \frac{1}{x}. \]
Now we ask the reverse question: \emph{can we find a function whose derivative is a given function?} For example, a function with derivative $2x$ is $x^2$, because $(x^2)' = 2x$. But $(x^2 + 5)' = 2x$ as well — the answer is not unique.`,
      steps: [
        {
          say: r`Hello everyone! Last lesson we learned how to differentiate. Let's recall the table: for a power the exponent comes down in front, the derivative of sine is cosine, of cosine is minus sine, and $e^x$ stays the same. Today we read this table backwards.`,
          board: [
            { type: 'write', text: 'Derivatives', color: BLUE },
            { type: 'formula', latex: r`(x^n)' = n x^{n-1}, \quad (e^x)' = e^x` },
            { type: 'formula', latex: r`(\sin x)' = \cos x, \quad (\cos x)' = -\sin x` },
          ],
        },
        {
          say: r`Question: which function has derivative $2x$? Of course, $x^2$. But look — the derivative of $x^2 + 5$ is also $2x$, because the derivative of a constant is zero. So there is more than one answer. Try this one yourself.`,
          board: [
            { type: 'write', text: r`$(\ ?\ )' = 2x$`, color: RED },
            { type: 'write', text: r`$(x^2)' = 2x$, $\quad (x^2 + 5)' = 2x$`, color: GREEN },
          ],
          check: {
            question: r`Which function has derivative equal to $\cos x$?`,
            choices: [r`$\sin x + 7$`, r`$-\sin x$`, r`$\cos x$`, r`$-\cos x$`],
            answerIndex: 0,
            explanation: r`$(\sin x + 7)' = \cos x + 0 = \cos x$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`If a body moves at a constant speed $v = 3$ m/s for $4$ s, it travels $s = 3 \cdot 4 = 12$ m. This number equals the area of the rectangle under the graph of $v(t)$.
\begin{example}
Let the velocity be $v(t) = 2t$. On $[0, 3]$ the region under the graph is a right triangle with legs $3$ and $6$; its area is $\frac{1}{2} \cdot 3 \cdot 6 = 9$. On the other hand, the function with $s'(t) = v(t) = 2t$ is $s(t) = t^2$, and $s(3) - s(0) = 9$.
\end{example}
\begin{remark}
The area under a velocity graph equals the change in distance, that is, the change in the \emph{function whose derivative is the velocity}. This observation will become the Newton–Leibniz formula.
\end{remark}`,
      steps: [
        {
          say: r`Why do we need this reverse operation? Here is an example from physics. If the speed is constant, three metres per second, then in four seconds we travel twelve metres. Look at the graph: this number equals the area of the rectangle under the velocity line.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$v = 3$ m/s, $t \in [0, 4]$: $\ s = 3 \cdot 4 = 12$`,
              color: BLUE,
            },
            { type: 'axes' },
            { type: 'plot', expr: '3', color: BLUE },
            {
              type: 'polygon',
              points: [
                [0, 0],
                [4, 0],
                [4, 3],
                [0, 3],
              ],
            },
            ...hatch([0.5, 1, 1.5, 2, 2.5, 3, 3.5], zero, () => 3),
          ],
        },
        {
          say: r`Now the speed is not constant: $v(t) = 2t$. Up to three seconds the region under the graph is a triangle with area $\frac{1}{2} \cdot 3 \cdot 6 = 9$. Here's the interesting part: the function whose derivative is $2t$ is $t^2$, and $3^2 - 0^2$ is also nine! The area equals the change in the antiderivative.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$v(t) = 2t$: area $= \frac{1}{2} \cdot 3 \cdot 6 = 9$`,
              color: BLUE,
            },
            { type: 'write', text: r`$s(t) = t^2$: $\ s(3) - s(0) = 9$`, color: GREEN },
            { type: 'box', color: RED },
            { type: 'axes' },
            { type: 'plot', expr: '2*x', color: BLUE },
            { type: 'line', from: [3, 0], to: [3, 6] },
            ...hatch([0.5, 1, 1.5, 2, 2.5], zero, (x) => 2 * x),
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
If $F'(x) = f(x)$ at every point of an interval, then $F$ is called an \textbf{antiderivative} of $f$ on that interval.
\end{definition}
\begin{theorem}
If $F$ is an antiderivative of $f$, then all antiderivatives of $f$ have the form $F(x) + C$, where $C$ is an arbitrary constant.
\end{theorem}
\begin{proof}
$(F + C)' = F' = f$. Conversely, if $G$ is also an antiderivative, then $(G - F)' = f - f = 0$, and a function whose derivative is zero on an interval is constant: $G - F = C$.
\end{proof}
The set of all antiderivatives is called the \textbf{indefinite integral}: $\int f(x)\,dx = F(x) + C$.
\begin{example}
Find the antiderivative of $f(x) = 2x$ whose graph passes through $(1, 5)$. $F(x) = x^2 + C$, $F(1) = 1 + C = 5$, $C = 4$: $F(x) = x^2 + 4$.
\end{example}`,
      steps: [
        {
          say: r`Definition: if the derivative of $F$ equals $f$, then $F$ is called an antiderivative of $f$. For example, $x^3$ is an antiderivative of $3x^2$, because $(x^3)' = 3x^2$. Let's put a box around it.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Definition', color: BLUE },
            { type: 'formula', latex: r`F'(x) = f(x)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$f = 3x^2$: $\ F = x^3$, since $(x^3)' = 3x^2$` },
          ],
        },
        {
          say: r`An antiderivative is not unique: adding any constant does not change the derivative. The theorem says there are no others: the derivative of the difference of two antiderivatives is zero, so the difference is a constant. We write all antiderivatives with the integral sign.`,
          board: [
            { type: 'write', text: r`$(G - F)' = f - f = 0 \Rightarrow G = F + C$` },
            { type: 'formula', latex: r`\int f(x)\,dx = F(x) + C` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`If the graph must pass through a given point, we can find $C$ exactly. The antiderivative of $f(x) = 2x$ through $(1, 5)$: substitute one into $x^2 + C$, get $1 + C = 5$, so $C = 4$. Now find the next one yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$f(x) = 2x$, $\ F(1) = 5$`, color: BLUE },
            { type: 'write', text: r`$F(x) = x^2 + C$, $\ 1 + C = 5$, $\ C = 4$` },
            { type: 'write', text: r`$F(x) = x^2 + 4$`, color: GREEN },
          ],
          check: {
            question: r`Which antiderivative of $f(x) = 3x^2$ satisfies $F(2) = 10$?`,
            choices: [r`$x^3 + 2$`, r`$x^3 + 10$`, r`$6x - 2$`, r`$x^3 - 2$`],
            answerIndex: 0,
            explanation: r`$F = x^3 + C$, $8 + C = 10$, $C = 2$.`,
          },
        },
      ],
    },
    /* 4. table (theorem) */
    {
      materialLatex: r`\begin{property}[table of antiderivatives]
\[ \int x^n\,dx = \frac{x^{n+1}}{n+1} + C \ (n \ne -1), \qquad \int \frac{dx}{x} = \ln|x| + C, \qquad \int e^x\,dx = e^x + C, \]
\[ \int \sin x\,dx = -\cos x + C, \qquad \int \cos x\,dx = \sin x + C. \]
\end{property}
Every formula can be checked by differentiating: for example $\left(\frac{x^{n+1}}{n+1}\right)' = x^n$.
\begin{rule}
\[ \int (f \pm g)\,dx = \int f\,dx \pm \int g\,dx, \qquad \int k f\,dx = k \int f\,dx, \qquad \int f(kx + b)\,dx = \frac{1}{k} F(kx + b) + C. \]
\end{rule}
\begin{example}
$\int (4x^3 - 6x + 2)\,dx = x^4 - 3x^2 + 2x + C$; $\quad \int \cos 2x\,dx = \frac{1}{2}\sin 2x + C$.
\end{example}`,
      steps: [
        {
          say: r`If we read the table of derivatives backwards, we get the table of antiderivatives. For a power, increase the exponent by one and divide by the new exponent. The only exception is $n = -1$ — then we get $\ln|x|$. The antiderivative of sine is minus cosine, and of cosine is sine.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C \ \ (n \ne -1)` },
            { type: 'box', color: RED },
            {
              type: 'formula',
              latex: r`\int \frac{dx}{x} = \ln|x| + C, \quad \int e^x\,dx = e^x + C`,
            },
            {
              type: 'formula',
              latex: r`\int \sin x\,dx = -\cos x + C, \quad \int \cos x\,dx = \sin x + C`,
            },
          ],
          check: {
            question: r`What is $\int (4x^3 - 6x + 2)\,dx$?`,
            choices: [
              r`$x^4 - 3x^2 + 2x + C$`,
              r`$12x^2 - 6 + C$`,
              r`$x^4 - 6x^2 + 2x + C$`,
              r`$4x^4 - 3x^2 + C$`,
            ],
            answerIndex: 0,
            explanation: r`Term by term: $4 \cdot \frac{x^4}{4} - 6 \cdot \frac{x^2}{2} + 2x + C = x^4 - 3x^2 + 2x + C$.`,
          },
        },
        {
          say: r`The rules: integrate a sum term by term, and take a constant factor outside. If the argument is linear, $kx + b$, divide the antiderivative by $k$. Check it: by the chain rule, the derivative of $\frac{1}{2}\sin 2x$ is exactly $\cos 2x$.`,
          board: [
            { type: 'formula', latex: r`\int f(kx + b)\,dx = \frac{1}{k} F(kx + b) + C` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\int \cos 2x\,dx = \frac{1}{2}\sin 2x + C$`, color: GREEN },
            {
              type: 'write',
              text: r`Check: $\left(\frac{1}{2}\sin 2x\right)' = \frac{1}{2} \cdot 2\cos 2x$ ✓`,
            },
          ],
          check: {
            question: r`What is $\int e^{3x}\,dx$?`,
            choices: [
              r`$\frac{1}{3}e^{3x} + C$`,
              r`$3e^{3x} + C$`,
              r`$e^{3x} + C$`,
              r`$\frac{e^{3x+1}}{3x+1} + C$`,
            ],
            answerIndex: 0,
            explanation: r`$k = 3$: $\frac{1}{3}e^{3x} + C$. Check: $\left(\frac{1}{3}e^{3x}\right)' = e^{3x}$.`,
          },
        },
      ],
    },
    /* 5. newton (theorem) */
    {
      materialLatex: r`\begin{definition}
The region bounded by the graph of a function $f(x) \ge 0$ continuous on $[a, b]$, the $x$-axis and the lines $x = a$, $x = b$ is called the \textbf{region under the curve} (a curvilinear trapezoid).
\end{definition}
\begin{theorem}[Newton–Leibniz formula]
If $f$ is continuous on $[a, b]$ and $F$ is an antiderivative of $f$, then
\[ \int_a^b f(x)\,dx = F(x)\Big|_a^b = F(b) - F(a). \]
If $f \ge 0$, the area under the curve is $S = \int_a^b f(x)\,dx$.
\end{theorem}
\begin{remark}
The formula does not depend on $C$: $(F(b) + C) - (F(a) + C) = F(b) - F(a)$.
\end{remark}
\begin{example}
$\int_0^2 (3x^2 - 2x)\,dx = (x^3 - x^2)\Big|_0^2 = (8 - 4) - 0 = 4$.
\end{example}
\begin{example}
The area bounded by $y = x^2$, the $x$-axis and $x = 2$: $S = \int_0^2 x^2\,dx = \frac{x^3}{3}\Big|_0^2 = \frac{8}{3}$.
\end{example}`,
      steps: [
        {
          say: r`Now the main theorem of the lesson — the Newton–Leibniz formula. The definite integral of a function from $a$ to $b$ equals the value of the antiderivative at $b$ minus its value at $a$. This is exactly what we saw in the velocity example.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Newton–Leibniz formula', color: BLUE },
            { type: 'formula', latex: r`\int_a^b f(x)\,dx = F(x)\Big|_a^b = F(b) - F(a)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$C$ cancels: $(F(b) + C) - (F(a) + C)$` },
          ],
        },
        {
          say: r`Let's compute: an antiderivative of $3x^2 - 2x$ is $x^3 - x^2$. Substitute the upper limit two: eight minus four, which is four. At the lower limit zero we get zero. So the integral equals four. Notice the order: upper limit first, then lower.`,
          board: [
            { type: 'write', text: r`$\int_0^2 (3x^2 - 2x)\,dx = (x^3 - x^2)\Big|_0^2$` },
            { type: 'write', text: r`$= (8 - 4) - (0 - 0) = 4$`, color: GREEN },
          ],
          check: {
            question: r`What is $\int_1^2 2x\,dx$?`,
            choices: ['$3$', '$2$', '$4$', '$1$'],
            answerIndex: 0,
            explanation: r`$x^2 \Big|_1^2 = 4 - 1 = 3$.`,
          },
        },
        {
          say: r`The geometric meaning: if the function is positive, the integral equals the area under the graph. Look at the region bounded by the parabola $y = x^2$, the $x$-axis and the line $x = 2$. Its area is the value of $\frac{x^3}{3}$ at two minus its value at zero, that is, eight thirds.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$S = \int_0^2 x^2\,dx = \frac{x^3}{3}\Big|_0^2 = \frac{8}{3}$`,
              color: GREEN,
            },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'line', from: [2, 0], to: [2, 4] },
            ...hatch([0.5, 0.8, 1.1, 1.4, 1.7], zero, (x) => x * x),
          ],
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}
The area of the region bounded by the graphs $y = f(x)$ and $y = g(x)$:
\begin{enumerate}
\item find the intersection points $a$ and $b$ from the equation $f(x) = g(x)$;
\item decide which graph is on top on $[a, b]$ (comparing at one point inside is enough);
\item $S = \int_a^b \big(f(x) - g(x)\big)\,dx$, where $f \ge g$.
\end{enumerate}
\end{rule}
\begin{example}
$y = x^2$ and $y = 2x$: $x^2 = 2x \Rightarrow x = 0,\ x = 2$. At $x = 1$, $2x = 2 > 1 = x^2$, so the line is on top.
\[ S = \int_0^2 (2x - x^2)\,dx = \left(x^2 - \frac{x^3}{3}\right)\Big|_0^2 = 4 - \frac{8}{3} = \frac{4}{3}. \]
\end{example}`,
      steps: [
        {
          say: r`Here is the algorithm for the area between two curves. First, find the intersection points — they become the limits of integration. Second, decide which graph is on top. Third, subtract the lower one from the upper one and integrate.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $f(x) = g(x)$ — limits $a$, $b$`, color: BLUE },
            { type: 'write', text: '2) which graph is on top?', color: BLUE },
            {
              type: 'formula',
              latex: r`3)\ \ S = \int_a^b \big(f(x) - g(x)\big)\,dx, \ \ f \ge g`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Example: $y = x^2$ and $y = 2x$. Set them equal: $x = 0$ and $x = 2$. In between, say at one, the line gives two and the parabola gives one — the line is on top. The integral: four minus eight thirds, which is four thirds.`,
          board: [
            { type: 'write', text: r`$x^2 = 2x \Rightarrow x = 0,\ x = 2$` },
            {
              type: 'write',
              text: r`$S = \int_0^2 (2x - x^2)\,dx = 4 - \frac{8}{3} = \frac{4}{3}$`,
              color: GREEN,
            },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: '2*x', color: RED },
            ...hatch(
              [0.4, 0.8, 1.2, 1.6],
              (x) => x * x,
              (x) => 2 * x,
            ),
          ],
          check: {
            question: r`At which points do the graphs of $y = x^2$ and $y = 2x$ intersect?`,
            choices: [r`$(0, 0)$ and $(2, 4)$`, r`$(0, 0)$ and $(1, 2)$`, r`$(2, 4)$ and $(4, 8)$`],
            answerIndex: 0,
            explanation: r`$x^2 = 2x \Rightarrow x(x - 2) = 0$, $x = 0$ or $x = 2$; $y = 0$ and $y = 4$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Evaluate $\int_1^3 (2x + 1)\,dx$.
\end{example}
\begin{solution}
$(x^2 + x)\Big|_1^3 = (9 + 3) - (1 + 1) = 10$.
\end{solution}
\begin{example}
Evaluate $\int_0^{\pi} \sin x\,dx$.
\end{example}
\begin{solution}
$-\cos x\Big|_0^{\pi} = -\cos \pi + \cos 0 = 1 + 1 = 2$.
\end{solution}
\begin{example}
Find the area of the region bounded by the parabola $y = 4 - x^2$ and the $x$-axis.
\end{example}
\begin{solution}
$4 - x^2 = 0 \Rightarrow x = \pm 2$; on $[-2, 2]$, $4 - x^2 \ge 0$.
\[ S = \int_{-2}^{2} (4 - x^2)\,dx = \left(4x - \frac{x^3}{3}\right)\Big|_{-2}^{2} = \left(8 - \frac{8}{3}\right) - \left(-8 + \frac{8}{3}\right) = \frac{32}{3}. \]
\end{solution}
\begin{example}[exam level]
Find the area of the region bounded by $y = x^2$ and $y = x + 2$.
\end{example}
\begin{solution}
$x^2 = x + 2 \Rightarrow x^2 - x - 2 = 0 \Rightarrow x = -1,\ x = 2$. At $x = 0$, $x + 2 = 2 > 0$, so the line is on top.
\[ S = \int_{-1}^{2} (x + 2 - x^2)\,dx = \left(\frac{x^2}{2} + 2x - \frac{x^3}{3}\right)\Big|_{-1}^{2} = \frac{10}{3} - \left(-\frac{7}{6}\right) = \frac{9}{2}. \]
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. First: an antiderivative of $2x + 1$ is $x^2 + x$. At three it is twelve, at one it is two. The difference is ten. Always write the antiderivative first, then substitute the limits.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\int_1^3 (2x + 1)\,dx = (x^2 + x)\Big|_1^3$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= 12 - 2 = 10$`, color: GREEN },
          ],
        },
        {
          say: r`The second is trigonometric: the antiderivative of sine is minus cosine. At $\pi$, minus cos pi is one; at zero it is minus one. One minus minus one is two. So the area under one "arch" of the sine curve is exactly two.`,
          board: [
            {
              type: 'write',
              text: r`2) $\int_0^{\pi} \sin x\,dx = -\cos x\Big|_0^{\pi}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= -\cos \pi + \cos 0 = 1 + 1 = 2$`, color: GREEN },
          ],
          check: {
            question: r`What is $\int_0^{\pi/2} \cos x\,dx$?`,
            choices: ['$1$', '$0$', '$-1$', r`$\frac{\pi}{2}$`],
            answerIndex: 0,
            explanation: r`$\sin x \Big|_0^{\pi/2} = \sin\frac{\pi}{2} - \sin 0 = 1$.`,
          },
        },
        {
          say: r`Third: the parabola $y = 4 - x^2$ and the $x$-axis. First we find the limits: the parabola crosses the axis at minus two and two, and in between it is above the axis. The antiderivative is $4x - \frac{x^3}{3}$. Working it out, we get thirty-two thirds.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $y = 4 - x^2$, $\ 4 - x^2 = 0 \Rightarrow x = \pm 2$`,
              color: BLUE,
            },
            { type: 'write', text: r`$S = \left(4x - \frac{x^3}{3}\right)\Big|_{-2}^{2}$` },
            {
              type: 'write',
              text: r`$= \left(8 - \frac{8}{3}\right) - \left(-8 + \frac{8}{3}\right) = \frac{32}{3}$`,
              color: GREEN,
            },
            { type: 'axes' },
            { type: 'plot', expr: '4 - x^2', color: BLUE },
            ...hatch([-1.5, -1, -0.5, 0, 0.5, 1, 1.5], zero, (x) => 4 - x * x),
          ],
        },
        {
          say: r`Now exam level: the area between $y = x^2$ and $y = x + 2$. Set them equal: $x^2 - x - 2 = 0$, with roots minus one and two. At zero the line gives two and the parabola zero — the line is on top. The region is shaded in the picture.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $y = x^2$, $\ y = x + 2$`, color: BLUE },
            { type: 'write', text: r`$x^2 - x - 2 = 0 \Rightarrow x = -1,\ x = 2$` },
            { type: 'write', text: r`$S = \int_{-1}^{2} (x + 2 - x^2)\,dx$` },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: 'x + 2', color: RED },
            ...hatch(
              [-0.5, 0, 0.5, 1, 1.5],
              (x) => x * x,
              (x) => x + 2,
            ),
          ],
        },
        {
          say: r`The antiderivative: $\frac{x^2}{2} + 2x - \frac{x^3}{3}$. At two: two plus four minus eight thirds — ten thirds. At minus one: a half minus two plus a third — minus seven sixths. The difference is twenty-seven sixths, that is, four and a half.`,
          board: [
            { type: 'write', text: r`$F(x) = \frac{x^2}{2} + 2x - \frac{x^3}{3}$` },
            { type: 'write', text: r`$F(2) = 2 + 4 - \frac{8}{3} = \frac{10}{3}$` },
            { type: 'write', text: r`$F(-1) = \frac{1}{2} - 2 + \frac{1}{3} = -\frac{7}{6}$` },
            {
              type: 'write',
              text: r`$S = \frac{10}{3} + \frac{7}{6} = \frac{27}{6} = \frac{9}{2}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`If $a > 0$ and $\int_0^a 2x\,dx = 9$, find $a$.`,
            choices: ['$3$', '$9$', r`$\pm 3$`, r`$\frac{9}{2}$`],
            answerIndex: 0,
            explanation: r`$x^2 \Big|_0^a = a^2 = 9$, and since $a > 0$, $a = 3$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Swapping the limits: taking $F(a) - F(b)$. For example, $\int_1^3 2x\,dx = 9 - 1 = 8$, not $1 - 9 = -8$. In general, $\int_b^a f\,dx = -\int_a^b f\,dx$.
\end{remark}
\begin{remark}[Mistake 2]
Forgetting $\frac{1}{k}$ with a linear argument: $\int \cos 2x\,dx \ne \sin 2x + C$. Check: $(\sin 2x)' = 2\cos 2x$. Correct: $\frac{1}{2}\sin 2x + C$.
\end{remark}
\begin{remark}[Mistake 3]
If the graph is below the $x$-axis, the integral is negative, but area is positive. For example, $\int_{-2}^{2} (x^2 - 4)\,dx = -\frac{32}{3}$, while the area of the region is $S = \frac{32}{3}$. For area always take "upper minus lower": here $S = \int_{-2}^{2} \big(0 - (x^2 - 4)\big)\,dx$.
\end{remark}`,
      steps: [
        {
          say: r`Common mistakes. The first is swapping the limits. In the Newton–Leibniz formula we always subtract the value at the lower limit from the value at the upper limit. $\int_1^3 2x\,dx$ is nine minus one, eight — not minus eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\int_1^3 2x\,dx = 1 - 9 = -8$ ✗`, color: RED },
            { type: 'write', text: r`$\int_1^3 2x\,dx = 9 - 1 = 8$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake is forgetting to divide by $k$ with a linear argument. People write the antiderivative of $\cos 2x$ as $\sin 2x$. Check by differentiating: you get $2\cos 2x$ — twice too much! That's why we multiply by a half.`,
          board: [
            { type: 'write', text: r`$\int \cos 2x\,dx = \sin 2x + C$ ✗`, color: RED },
            { type: 'write', text: r`$(\sin 2x)' = 2\cos 2x \ne \cos 2x$` },
            { type: 'write', text: r`$\int \cos 2x\,dx = \frac{1}{2}\sin 2x + C$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake is hidden: if the graph is below the axis, the integral comes out negative. For $y = x^2 - 4$ the integral from minus two to two is minus thirty-two thirds. But an area cannot be negative! Here the upper boundary is the $x$-axis, that is, $y = 0$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\int_{-2}^{2} (x^2 - 4)\,dx = -\frac{32}{3}$`, color: RED },
            {
              type: 'write',
              text: r`$S = \int_{-2}^{2} \big(0 - (x^2 - 4)\big)\,dx = \frac{32}{3}$`,
              color: GREEN,
            },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4', color: BLUE },
            ...hatch([-1.5, -1, -0.5, 0, 0.5, 1, 1.5], (x) => x * x - 4, zero),
          ],
          check: {
            question: r`What is the area of the region bounded by $y = x^2 - 1$ and the $x$-axis?`,
            choices: [r`$\frac{4}{3}$`, r`$-\frac{4}{3}$`, r`$\frac{2}{3}$`, '$0$'],
            answerIndex: 0,
            explanation: r`On $[-1, 1]$ the graph is below the axis: $S = \int_{-1}^{1} (1 - x^2)\,dx = \left(x - \frac{x^3}{3}\right)\Big|_{-1}^{1} = \frac{2}{3} + \frac{2}{3} = \frac{4}{3}$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $F'(x) = f(x)$ — $F$ is an antiderivative; $\int f(x)\,dx = F(x) + C$.
\item $\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$ ($n \ne -1$), $\int f(kx + b)\,dx = \frac{1}{k}F(kx + b) + C$.
\item Newton–Leibniz: $\int_a^b f(x)\,dx = F(b) - F(a)$.
\item Area: $S = \int_a^b \big(f(x) - g(x)\big)\,dx$, $f \ge g$; the limits are the intersection points.
\end{itemize}
\textbf{Next topics:} volumes of solids of revolution, applications of the integral in physics (work, distance).`,
      steps: [
        {
          say: r`Let's sum up. An antiderivative is the result of reversing differentiation, and any two antiderivatives differ by a constant. A definite integral is evaluated with the Newton–Leibniz formula: the antiderivative at the upper limit minus the antiderivative at the lower limit.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`F' = f, \quad \int f(x)\,dx = F(x) + C` },
            { type: 'formula', latex: r`\int_a^b f(x)\,dx = F(b) - F(a)` },
            { type: 'write', text: r`$S = \int_a^b (f - g)\,dx$, $\ f \ge g$` },
          ],
        },
        {
          say: r`For areas, remember three steps: intersection points, which graph is on top, then the integral. Integrals are also used in physics: we find distance from velocity and work from force. In coming lessons we will study solids and their volumes. Good luck!`,
          board: [
            { type: 'write', text: 'Limits → upper − lower → integral', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Next: solids and their volumes', color: GRAY },
          ],
        },
      ],
    },
  ],
};
