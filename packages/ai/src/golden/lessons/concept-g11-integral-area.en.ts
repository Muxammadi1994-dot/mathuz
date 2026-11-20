import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 11. Concept lesson: area between curves and volume of a solid of revolution with the integral — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s2',
  conceptId: 'g11-integral-area',
  locale: 'en',
  grade: 11,
  plan: {
    title: 'Area and Volume with Integrals',
    objectives: [
      'Justify the formula for the area between two curves: S = ∫(upper − lower)',
      'Find the limits of integration from the intersection points',
      'Compute an area in parts when the function changes sign',
      'Compute the volume of a solid of revolution with the formula V = π∫f²dx',
    ],
    prerequisites: [
      'Antiderivatives',
      'The Newton–Leibniz formula',
      'The graph of a quadratic function',
      'Quadratic equations',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the Newton–Leibniz formula',
        goal: 'Review computing a definite integral and the area under a curve',
        keyPoints: [
          '∫ₐᵇ f dx = F(b) − F(a)',
          'xⁿ → xⁿ⁺¹/(n + 1)',
          'For f ≥ 0 the integral is an area',
        ],
        exampleIdeas: ['∫₀² x² dx = 8/3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'A shape that does not touch the axis',
        goal: 'Show the need to find the area between two curves',
        keyPoints: ['A "leaf" between y = x² and y = 2x', 'It is not a region under a curve'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Subtracting the smaller from the larger',
        goal: 'See that a difference of areas is a difference of integrals',
        keyPoints: [
          'Triangle: ∫₀² 2x dx = 4',
          'Under the parabola: 8/3',
          'Leaf: 4 − 8/3 = 4/3 = ∫₀²(2x − x²)dx',
        ],
        exampleIdeas: ['S = 4/3'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The area and volume formulas',
        goal: 'Justify S = ∫(f − g)dx by shifting; a region below the axis; V = π∫f²dx',
        keyPoints: [
          'f ≥ g: S = ∫ₐᵇ(f − g)dx',
          'Raise both by C — C cancels',
          'f ≤ 0: S = −∫f dx',
          'V = π∫ₐᵇ f² dx — disks',
        ],
        exampleIdeas: ['y = x² − 4 and the x-axis: 32/3'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'An algorithm for computing area',
        goal: 'Sketch → intersection points → upper function → integral',
        keyPoints: [
          'y = x² − 2x and y = x',
          'x² − 3x = 0: x = 0, x = 3',
          'At x = 1: 1 > −1 → the line is on top',
        ],
        exampleIdeas: ['S = 9/2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Under a parabola → two curves → a sign change → a volume → two parabolas',
        keyPoints: [
          'y = 4x − x², the x-axis',
          'y = x² and y = x',
          'y = x² − 1, [0, 2]',
          'y = √x, [0, 4] — revolution',
          'y = x² and y = 2 − x²',
        ],
        exampleIdeas: ['32/3', '1/6', '2', '8π', '8/3'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Taking an integral of a sign-changing function as the area, reversing the difference, forgetting π or the square in the volume',
        keyPoints: ['∫₀²(x² − 1)dx = 2/3 is not the area', '∫(lower − upper) < 0', 'V = π∫f dx ✗'],
        exampleIdeas: ['y = x, [0, 3] → V = 9π'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the formulas together',
        keyPoints: [
          'S = ∫ₐᵇ(f − g)dx, f ≥ g.',
          'The limits are the intersection points.',
          'V = π∫ₐᵇ f²dx.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{The Newton–Leibniz formula:} if $F$ is an antiderivative of $f$, then
\[ \int_a^b f(x)\,dx = F(x)\Big|_a^b = F(b) - F(a). \]
Antiderivatives: $x^n \to \frac{x^{n+1}}{n + 1}$, $\ k \to kx$. If $f(x) \ge 0$ on $[a, b]$, the integral equals the area of the \textbf{region under the curve} bounded by $y = f(x)$, $y = 0$, $x = a$, $x = b$. For example, $\int_0^2 x^2\,dx = \frac{x^3}{3}\Big|_0^2 = \frac{8}{3}$.`,
      steps: [
        {
          say: r`Hello! Today we'll use the integral to compute the areas of complicated shapes and the volumes of solids. First, let's recall the Newton–Leibniz formula: the integral from a to b is the value of the antiderivative at b minus its value at a. The antiderivative of a power function: the exponent goes up by one, and we divide by the new exponent.`,
          board: [
            { type: 'write', text: 'The Newton–Leibniz formula', color: BLUE },
            { type: 'formula', latex: r`\int_a^b f(x)\,dx = F(b) - F(a)` },
            { type: 'box', color: RED },
            { type: 'formula', latex: r`x^n \to \frac{x^{n+1}}{n + 1}, \qquad k \to kx` },
          ],
        },
        {
          say: r`If the function is nonnegative, the integral is the area under the curve: the region bounded above by the graph, below by the x-axis, and on the sides by two vertical lines. For example, under the graph of x squared from zero to two: x cubed over three, at two — eight thirds.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'line', from: [2, 0], to: [2, 4], color: RED },
            { type: 'formula', latex: r`\int_0^2 x^2\,dx = \frac{x^3}{3}\Big|_0^2 = \frac{8}{3}` },
          ],
        },
        {
          say: r`Let's check. What is the integral from one to three of two x?`,
          board: [{ type: 'formula', latex: r`\int_1^3 2x\,dx = \ ?` }],
          check: {
            question: r`What is $\int_1^3 2x\,dx$?`,
            choices: ['$8$', '$9$', '$4$', '$10$'],
            answerIndex: 0,
            explanation: r`$x^2\Big|_1^3 = 9 - 1 = 8$. ($9$ forgets to subtract the value at the lower limit; $10 = 9 + 1$ adds instead of subtracting.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Find the area of the region bounded by the parabola $y = x^2$ and the line $y = 2x$.
\end{example}
From $x^2 = 2x$, the curves meet at $x = 0$ and $x = 2$ and enclose a "leaf"-shaped region. It is not a region under a curve: its lower boundary is not the $x$-axis but the parabola. For regions like this we need a new formula.`,
      steps: [
        {
          say: r`Here's a new problem. We need to find the area of the region bounded by the parabola x squared and the line two x. Where do they meet? x squared equals two x — x is zero or two. Between them there's a region that looks like a leaf.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: '2*x', color: RED },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'point', at: [2, 4], label: '(2, 4)' },
            { type: 'write', text: r`$x^2 = 2x$ → $x = 0$, $\ x = 2$` },
          ],
        },
        {
          say: r`This region is not a region under a curve: it doesn't touch the x-axis at all — the parabola bounds it from below and the line from above. The old formula doesn't work directly. So how do we compute the area? That's the first question of today's lesson.`,
          board: [
            { type: 'write', text: 'Below — the parabola, above — the line', color: BLUE },
            { type: 'write', text: 'Not a region under a curve → S = ?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's view the region as the difference of two regions under curves on $[0, 2]$: the triangle under the line and the region under the parabola.
\[ S_1 = \int_0^2 2x\,dx = x^2\Big|_0^2 = 4 \quad \Big(\text{triangle: } \tfrac{1}{2} \cdot 2 \cdot 4 = 4\Big), \qquad S_2 = \int_0^2 x^2\,dx = \frac{8}{3}. \]
\[ S = S_1 - S_2 = 4 - \frac{8}{3} = \frac{4}{3} = \int_0^2 (2x - x^2)\,dx. \]
The area is the integral of the \emph{difference} of the upper and lower functions.`,
      steps: [
        {
          say: r`Let's think. Under the line from zero to two there's a triangle. Its area: the base is two, the height is four, half the product — four. The integral also gives four. If we remove the part under the parabola from this triangle, the leaf is left. The area under the parabola is eight thirds — we just computed it.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: '2*x', color: RED },
            { type: 'line', from: [2, 0], to: [2, 4], color: GRAY },
            {
              type: 'formula',
              latex: r`S_1 = \int_0^2 2x\,dx = 4, \qquad S_2 = \int_0^2 x^2\,dx = \frac{8}{3}`,
            },
          ],
        },
        {
          say: r`So the area of the leaf is four minus eight thirds, four thirds. Now pay attention: a difference of integrals is the integral of the difference. That is, the integral from zero to two of two x minus x squared. The rule is clear: subtract the lower function from the upper one and integrate.`,
          board: [
            {
              type: 'formula',
              latex: r`S = 4 - \frac{8}{3} = \frac{4}{3} = \int_0^2 (2x - x^2)\,dx`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'Upper − lower', color: GREEN },
          ],
        },
        {
          say: r`Check it: use the Newton–Leibniz formula to compute the integral from zero to two of two x minus x squared. The result should match the area of the leaf.`,
          board: [
            {
              type: 'formula',
              latex: r`\int_0^2 (2x - x^2)\,dx = \Big(x^2 - \frac{x^3}{3}\Big)\Big|_0^2 = \ ?`,
            },
          ],
          check: {
            question: r`What is $\int_0^2 (2x - x^2)\,dx$?`,
            choices: [r`$\frac{4}{3}$`, '$4$', r`$\frac{20}{3}$`, r`$\frac{8}{3}$`],
            answerIndex: 0,
            explanation: r`$4 - \frac{8}{3} = \frac{4}{3}$. ($\frac{20}{3} = 4 + \frac{8}{3}$ adds the areas instead of subtracting.)`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}
If $f(x) \ge g(x)$ on $[a, b]$, then the area of the region bounded by $y = f(x)$, $y = g(x)$, $x = a$, $x = b$ is
\[ S = \int_a^b \big(f(x) - g(x)\big)\,dx. \]
\end{theorem}
\begin{proof}
Choose a number $C$ so that $g(x) + C \ge 0$ on $[a, b]$, and shift both graphs up by $C$ units — the shape and the area of the region don't change, but now it is the difference of two regions under curves:
\[ S = \int_a^b (f + C)\,dx - \int_a^b (g + C)\,dx = \int_a^b (f - g)\,dx. \]
\end{proof}
\textbf{A special case.} If $f(x) \le 0$ on $[a, b]$, the $x$-axis is on top (the upper function is $0$, the lower is $f$): $S = \int_a^b (0 - f(x))\,dx = -\int_a^b f(x)\,dx$. If the function changes sign, split the interval into parts.

\textbf{Volume of a solid of revolution.} If the region under the graph of $y = f(x)$, $x \in [a, b]$, is rotated about the $x$-axis, the cross-section at $x$ is a disk of radius $|f(x)|$ with area $\pi f^2(x)$. Adding up the volumes of thin "coins":
\[ V = \pi\int_a^b f^2(x)\,dx. \]`,
      steps: [
        {
          say: r`Let's write what we found as a theorem. If on the interval from a to b the graph of f lies above the graph of g, then the area of the region between them is the integral of f minus g. At each point x, the "height" of the region is f minus g — the green segment. The integral adds up these heights.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`S = \int_a^b \big(f(x) - g(x)\big)\,dx, \qquad f(x) \ge g(x)`,
            },
            { type: 'box', color: RED },
            { type: 'axes' },
            { type: 'plot', expr: '2*x', color: RED },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'line', from: [1, 1], to: [1, 2], color: GREEN },
            { type: 'point', at: [1.9, 1.5], label: 'f − g' },
          ],
        },
        {
          say: r`Why is this always true, even if the region lies below the x-axis? Shift both graphs up by the same number C — the region just moves, its area doesn't change, but now both graphs are above the axis. Then the area is the difference of two regions under curves. C appears in both integrals and cancels: again we're left with f minus g.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`S = \int_a^b (f + C)\,dx - \int_a^b (g + C)\,dx = \int_a^b (f - g)\,dx`,
            },
            {
              type: 'write',
              text: r`$C$ cancels → true wherever the region lies`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$f \le 0$: $\ S = \int_a^b (0 - f)\,dx = -\int_a^b f\,dx$`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now volume. If we rotate the region under a graph about the x-axis, we get a solid. Slice it perpendicular to the x-axis: the cross-section is a disk of radius f of x, with area pi f squared. Split the solid into thin coins and add up their volumes — that's an integral: pi times the integral of f squared. It's like the area formula, only instead of a height we have the area of a disk.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'sqrt(x)', color: BLUE },
            { type: 'plot', expr: '-sqrt(x)', color: GRAY },
            { type: 'line', from: [2.25, -1.5], to: [2.25, 1.5], color: RED },
            { type: 'point', at: [2.6, 0.7], label: 'r = f(x)' },
            { type: 'formula', latex: r`V = \pi\int_a^b f^2(x)\,dx` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. What is the area of the region bounded by the parabola x squared minus four and the x-axis? The parabola crosses the axis at negative two and two, and between them it lies below the axis. Which function is on top?`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4', color: BLUE },
            { type: 'formula', latex: r`S = \int_{-2}^{2} \big(0 - (x^2 - 4)\big)\,dx = \ ?` },
          ],
          check: {
            question: r`The area of the region bounded by $y = x^2 - 4$ and $y = 0$:`,
            choices: [r`$-\frac{32}{3}$`, r`$\frac{32}{3}$`, r`$\frac{16}{3}$`, '$8$'],
            answerIndex: 1,
            explanation: r`The $x$-axis is on top: $S = \int_{-2}^{2} (4 - x^2)\,dx = \Big(4x - \frac{x^3}{3}\Big)\Big|_{-2}^{2} = \frac{16}{3} + \frac{16}{3} = \frac{32}{3}$. ($-\frac{32}{3}$ is the integral, but an area is never negative; $\frac{16}{3}$ is only half.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[computing an area]
\begin{enumerate}
\item Sketch the graphs.
\item Find the intersection points: $f(x) = g(x)$ — these are the limits of integration.
\item On each interval, use one test point to decide which function is on top.
\item $S = \int (\text{upper} - \text{lower})\,dx$; if the upper function changes, compute in parts.
\end{enumerate}
\end{rule}
\begin{example}
The region bounded by $y = x^2 - 2x$ and $y = x$.
\end{example}
\begin{solution}
$x^2 - 2x = x \Rightarrow x^2 - 3x = 0$, $\ x = 0$, $x = 3$. At $x = 1$: $y = x$ gives $1$, the parabola gives $-1$ — the line is on top. $\ S = \int_0^3 (x - x^2 + 2x)\,dx = \int_0^3 (3x - x^2)\,dx = \Big(\frac{3x^2}{2} - \frac{x^3}{3}\Big)\Big|_0^3 = \frac{27}{2} - 9 = \frac{9}{2}$.
\end{solution}`,
      steps: [
        {
          say: r`Now the order of steps. First: sketch the graphs — to see what the region looks like. Second: set the functions equal and find the intersection points — these are the limits of integration. Third: take a point in the interval and check which function is on top. Fourth: integrate the upper minus the lower.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Sketch', color: BLUE },
            { type: 'write', text: r`2) $f(x) = g(x)$ → limits` },
            { type: 'write', text: '3) Test point: which is on top?' },
            {
              type: 'write',
              text: r`4) $S = \int(\text{upper} - \text{lower})\,dx$`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`An example: the parabola x squared minus two x and the line y equals x. Set them equal: x squared minus three x equals zero, x is zero and three. Test at x equals one: the line gives one, the parabola gives negative one. So the line is on top. The difference: x minus x squared plus two x — three x minus x squared.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 2*x', color: BLUE },
            { type: 'plot', expr: 'x', color: RED },
            { type: 'point', at: [3, 3], label: '(3, 3)' },
            { type: 'point', at: [1, -1], label: '(1, −1)' },
            {
              type: 'formula',
              latex: r`S = \int_0^3 \big(x - (x^2 - 2x)\big)\,dx = \int_0^3 (3x - x^2)\,dx`,
            },
          ],
        },
        {
          say: r`Compute the integral yourself: the antiderivative of three x minus x squared is three x squared over two minus x cubed over three. Find its value at three.`,
          board: [
            { type: 'formula', latex: r`\Big(\frac{3x^2}{2} - \frac{x^3}{3}\Big)\Big|_0^3 = \ ?` },
          ],
          check: {
            question: r`The area of the region bounded by $y = x^2 - 2x$ and $y = x$:`,
            choices: [r`$\frac{27}{2}$`, r`$-\frac{9}{2}$`, r`$\frac{9}{2}$`, '$9$'],
            answerIndex: 2,
            explanation: r`$\frac{3 \cdot 9}{2} - \frac{27}{3} = \frac{27}{2} - 9 = \frac{9}{2}$. ($-\frac{9}{2}$ takes the difference the wrong way round: lower $-$ upper.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
The area of the region bounded by $y = 4x - x^2$ and $y = 0$.
\end{example}
\begin{solution}
Intersections: $x = 0$, $x = 4$; on this interval the parabola is on top. $\ S = \Big(2x^2 - \frac{x^3}{3}\Big)\Big|_0^4 = 32 - \frac{64}{3} = \frac{32}{3}$.
\end{solution}
\begin{example}
$y = x^2$ and $y = x$.
\end{example}
\begin{solution}
$x = 0$, $x = 1$; on $[0, 1]$, $x \ge x^2$. $\ S = \int_0^1 (x - x^2)\,dx = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}$.
\end{solution}
\begin{example}
The area of the region bounded by $y = x^2 - 1$, $y = 0$, $x = 0$, $x = 2$.
\end{example}
\begin{solution}
On $[0, 1]$ the function is negative, on $[1, 2]$ it is positive. $\ S = \int_0^1 (1 - x^2)\,dx + \int_1^2 (x^2 - 1)\,dx = \frac{2}{3} + \frac{4}{3} = 2$. (The integral $\int_0^2 (x^2 - 1)\,dx = \frac{2}{3}$ by itself is not the area.)
\end{solution}
\begin{example}
The region under the graph of $y = \sqrt{x}$, $x \in [0, 4]$, is rotated about the $x$-axis. Find the volume.
\end{example}
\begin{solution}
$V = \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx = \pi \cdot \frac{x^2}{2}\Big|_0^4 = 8\pi$.
\end{solution}
\begin{example}[exam level]
The area of the region bounded by the parabolas $y = x^2$ and $y = 2 - x^2$.
\end{example}
\begin{solution}
$x^2 = 2 - x^2 \Rightarrow x = \pm 1$; at $x = 0$: $2 > 0$ — $y = 2 - x^2$ is on top. $\ S = \int_{-1}^{1} (2 - 2x^2)\,dx = \Big(2x - \frac{2x^3}{3}\Big)\Big|_{-1}^{1} = \frac{4}{3} + \frac{4}{3} = \frac{8}{3}$.
\end{solution}`,
      steps: [
        {
          say: r`A ladder of examples. The first: the parabola four x minus x squared and the x-axis. The parabola crosses the axis at zero and four, and between them it's on top. The integral: two x squared minus x cubed over three, at four — thirty-two minus sixty-four thirds, thirty-two thirds. The second: x squared and x. They meet at zero and one, and between them the line is on top. One half minus one third — one sixth.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`1)\ \ S = \int_0^4 (4x - x^2)\,dx = 32 - \frac{64}{3} = \frac{32}{3}`,
            },
            {
              type: 'formula',
              latex: r`2)\ \ S = \int_0^1 (x - x^2)\,dx = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third has a catch: x squared minus one, the x-axis, x equals zero and x equals two. Look at the graph: from zero to one the parabola is below the axis, from one to two it's above. So we compute the area in two parts: on the first, the axis is on top; on the second, the parabola. Find the area.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 1', color: BLUE },
            { type: 'line', from: [2, 0], to: [2, 3], color: GRAY },
            {
              type: 'formula',
              latex: r`3)\ \ S = \int_0^1 (1 - x^2)\,dx + \int_1^2 (x^2 - 1)\,dx`,
            },
          ],
          check: {
            question: r`The area of the region bounded by $y = x^2 - 1$, $y = 0$, $x = 0$, $x = 2$:`,
            choices: [r`$\frac{2}{3}$`, '$2$', r`$\frac{4}{3}$`, r`$\frac{8}{3}$`],
            answerIndex: 1,
            explanation: r`$\int_0^1 (1 - x^2)\,dx = \frac{2}{3}$, $\ \int_1^2 (x^2 - 1)\,dx = \Big(\frac{8}{3} - 2\Big) - \Big(\frac{1}{3} - 1\Big) = \frac{4}{3}$; $\ S = 2$. ($\frac{2}{3}$ is the integral without splitting: the negative part was subtracted from the positive part.)`,
          },
        },
        {
          say: r`The fourth is a volume. The region under the graph of the square root of x, from zero to four, is rotated about the x-axis — we get a solid shaped like a bowl. The formula: pi times the integral of f squared. The square root of x, squared, is x. Pi times x squared over two, at four — eight pi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'sqrt(x)', color: BLUE },
            { type: 'plot', expr: '-sqrt(x)', color: GRAY },
            { type: 'line', from: [4, -2], to: [4, 2], color: RED },
            {
              type: 'formula',
              latex: r`4)\ \ V = \pi\int_0^4 (\sqrt{x})^2\,dx = \pi \cdot \frac{x^2}{2}\Big|_0^4 = 8\pi`,
            },
          ],
        },
        {
          say: r`And an exam-level problem: the region between the parabolas x squared and two minus x squared. Set them equal: two x squared equals two, x is plus or minus one. Test at zero: the second parabola is at two, the first at zero, so the second one is on top. The integral from negative one to one of two minus two x squared. Compute it.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: '2 - x^2', color: RED },
            { type: 'point', at: [-1, 1], label: '(−1, 1)' },
            { type: 'point', at: [1, 1], label: '(1, 1)' },
            { type: 'formula', latex: r`5)\ \ S = \int_{-1}^{1} (2 - 2x^2)\,dx` },
          ],
          check: {
            question: r`The area of the region bounded by $y = x^2$ and $y = 2 - x^2$:`,
            choices: [r`$\frac{4}{3}$`, r`$\frac{16}{3}$`, '$2$', r`$\frac{8}{3}$`],
            answerIndex: 3,
            explanation: r`$\Big(2x - \frac{2x^3}{3}\Big)\Big|_{-1}^{1} = \Big(2 - \frac{2}{3}\Big) - \Big(-2 + \frac{2}{3}\Big) = \frac{8}{3}$. ($\frac{4}{3}$ is only half, on $[0, 1]$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Taking the integral of a sign-changing function as the area: $\int_0^2 (x^2 - 1)\,dx = \frac{2}{3}$, but the area is $2$. The integral is a "signed area": the part below the axis counts as negative. Sketch the graph first and split the interval if needed.
\end{remark}
\begin{remark}[mistake 2]
Writing the difference the wrong way round: $\int (\text{lower} - \text{upper})\,dx$ gives a negative number. If an area comes out negative, the functions have been swapped.
\end{remark}
\begin{remark}[mistake 3]
Forgetting $\pi$ or the square in the volume formula: $V = \pi\int_a^b f^2\,dx$. For example, $y = x$, $[0, 3]$ (a cone with $r = 3$, $h = 3$): $V = \pi\int_0^3 x^2\,dx = 9\pi = \frac{1}{3}\pi \cdot 3^2 \cdot 3$ ✓.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is taking the integral of a function that changes sign as the area. In the third example the integral is two thirds, but the area is two. The integral is a signed area: it counts the part below the axis as negative. So: sketch first, then integrate. The second mistake is writing the difference the wrong way round: lower minus upper. If an area comes out negative — that's a warning sign!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\int_0^2 (x^2 - 1)\,dx = \frac{2}{3}$ — not the area! ✗`,
              color: RED,
            },
            { type: 'write', text: r`$S = \frac{2}{3} + \frac{4}{3} = 2$ ✓`, color: GREEN },
            { type: 'write', text: r`$S < 0$ → upper and lower are swapped`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake is forgetting pi or the square in the volume formula. If we rotate y equals x from zero to three, we get a cone with radius three and height three. By the school formula its volume is one third pi r squared h, nine pi. The integral must give the same — that's a good way to check the formula.`,
          board: [
            {
              type: 'formula',
              latex: r`V = \pi\int_a^b f^2(x)\,dx \quad (\pi \text{ and the square!})`,
            },
            { type: 'box', color: GREEN },
            {
              type: 'write',
              text: r`Cone: $\frac{1}{3}\pi r^2 h = \frac{1}{3}\pi \cdot 9 \cdot 3 = 9\pi$`,
            },
          ],
        },
        {
          say: r`Let's check. The region under the graph of y equals x, from zero to three, is rotated about the x-axis. Compute the volume with an integral.`,
          board: [{ type: 'formula', latex: r`V = \pi\int_0^3 x^2\,dx = \ ?` }],
          check: {
            question: r`The volume of the solid obtained by rotating $y = x$, $x \in [0, 3]$, about the $x$-axis:`,
            choices: [r`$\frac{9\pi}{2}$`, '$9$', r`$27\pi$`, r`$9\pi$`],
            answerIndex: 3,
            explanation: r`$V = \pi \cdot \frac{x^3}{3}\Big|_0^3 = \pi \cdot 9 = 9\pi$ — the same as the cone formula. ($\frac{9\pi}{2} = \pi\int_0^3 x\,dx$ forgets the square, and $9$ forgets $\pi$.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item The area between two curves: $S = \int_a^b (f - g)\,dx$, with $f \ge g$ on $[a, b]$.
\item The limits are the intersection points; check which function is on top with a test point in the interval.
\item If the function changes sign, compute in parts; an area is always positive.
\item The volume of a solid of revolution: $V = \pi\int_a^b f^2(x)\,dx$.
\end{itemize}
\textbf{Next topics:} physical applications of the integral (distance, work), the surface area of solids of revolution.`,
      steps: [
        {
          say: r`Let's sum up. The area between two curves is the integral of the upper function minus the lower one. The limits are the intersection points. If the function dips below the axis, compute the area in parts — the integral itself has a sign. The volume of a solid of revolution is pi times the integral of f squared.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`S = \int_a^b \big(f(x) - g(x)\big)\,dx, \qquad f \ge g` },
            { type: 'formula', latex: r`V = \pi\int_a^b f^2(x)\,dx` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Sketch first, then integrate!', color: GREEN },
          ],
        },
        {
          say: r`The integral is a tool for adding: by adding up tiny pieces, it finds the whole. Today we built an area from heights and a volume from disks; in physics, distance is built from speed and work from force in the same way. On the exam, always make a sketch — that's half the solution. Good luck!`,
          board: [
            { type: 'write', text: 'Next: distance, work, surface area of revolution' },
            { type: 'write', text: 'An integral is a sum of tiny pieces', color: GREEN },
          ],
        },
      ],
    },
  ],
};
