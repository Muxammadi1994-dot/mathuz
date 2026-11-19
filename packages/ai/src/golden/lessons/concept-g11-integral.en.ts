import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 11. Concept lesson: antiderivatives, the integral and the area under a curve — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s2',
  conceptId: 'g11-integral',
  locale: 'en',
  grade: 11,
  plan: {
    title: 'Antiderivatives, the Integral and Area',
    objectives: [
      'Know the definition of an antiderivative and justify that all antiderivatives have the form F(x) + C',
      'Apply the table of antiderivatives and the rules of integration',
      'Find the antiderivative whose graph passes through a given point',
      'Explain the Fundamental Theorem of Calculus (Newton–Leibniz formula) and evaluate a definite integral',
      'Compute the area under a curve and the area of a region bounded by two curves',
    ],
    prerequisites: [
      'The derivative and the table of derivatives',
      'The chain rule',
      'The graph of a quadratic function',
      'Values of trigonometric functions',
    ],
    durationMin: 36,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: derivatives',
        goal: 'Review the table of derivatives — integration is the reverse of differentiation',
        keyPoints: ["(x³)' = 3x²", "(sin x)' = cos x", "(C)' = 0"],
        exampleIdeas: ["(x² + 5)' = 2x"],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'The reverse problem',
        goal: 'Show the need to find distance from velocity and the area under a curve',
        keyPoints: [
          'If v(t) = 2t, what is the distance?',
          'The area under y = x² is not a polygon',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Finding a function from its derivative',
        goal: "Find F' = f by guessing and notice that the answer is not unique (+C)",
        keyPoints: [
          '2x → x²',
          '3x² → x³',
          'cos x → sin x',
          'x², x² + 2, x² − 2 — all have derivative 2x',
        ],
        exampleIdeas: ['4x³ → x⁴ + C'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Antiderivatives and the indefinite integral',
        goal: 'The definition, the general form F + C, the table and the rules',
        keyPoints: [
          "F'(x) = f(x)",
          "All antiderivatives are F(x) + C (proof: (F − G)' = 0)",
          '∫xⁿ dx = xⁿ⁺¹/(n + 1) + C, ∫sin x dx = −cos x + C, ∫cos x dx = sin x + C',
          '∫f(kx + b)dx = F(kx + b)/k + C',
        ],
        exampleIdeas: ['∫(6x² − 2x)dx = 2x³ − x² + C'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The Newton–Leibniz formula and area',
        goal: 'Compute and justify the area under a curve as F(b) − F(a); an algorithm for finding area',
        keyPoints: [
          'The region under a curve',
          "S(x) — the area function, S'(x) = f(x)",
          '∫ₐᵇ f(x)dx = F(b) − F(a)',
          'Algorithm: sketch → limits → upper − lower → F(b) − F(a)',
        ],
        exampleIdeas: ['∫₀² x² dx = 8/3', '∫₀¹ x² dx = 1/3', '∫₋₂² (4 − x²)dx = 32/3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Indefinite integral → antiderivative through a point → definite integral → area between two curves',
        keyPoints: [
          '∫(3x² + 4x − 5)dx',
          'f = 2x + 1, F(1) = 5',
          '∫₀^π sin x dx',
          'The area between y = x² and y = x + 2',
          '∫(2x + 1)⁴ dx',
        ],
        exampleIdeas: ['x³ + 2x² − 5x + C', 'x² + x + 3', '2', '9/2', '(2x + 1)⁵/10 + C'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Understand the common mistakes in integration',
        keyPoints: [
          'Forgetting +C',
          'Taking the derivative instead of the integral',
          'Treating the integral as area where the graph is below the x-axis',
        ],
        exampleIdeas: ['∫₀^{2π} sin x dx = 0, but the area is 4'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull together the main formulas',
        keyPoints: [
          "If F' = f, then F is an antiderivative of f; all antiderivatives are F + C.",
          'Newton–Leibniz: ∫ₐᵇ f(x)dx = F(b) − F(a).',
          'Area: S = ∫ₐᵇ (upper − lower) dx; the part where f < 0 is taken separately.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Basic derivatives:
\[ (C)' = 0, \quad (x^n)' = nx^{n-1}, \quad (\sin x)' = \cos x, \quad (\cos x)' = -\sin x, \quad \left(\frac{1}{x}\right)' = -\frac{1}{x^2}. \]
\begin{example}
$(x^3)' = 3x^2$, $\ (x^2 + 5)' = 2x$, $\ (\sin 2x)' = 2\cos 2x$.
\end{example}
Today we ask the reverse question: how do we find the function itself if its derivative is \emph{known}?`,
      steps: [
        {
          say: r`Hello! Today we meet the second great idea of calculus — the integral. Integration is the reverse of differentiation, so first let's recall derivatives. The derivative of x cubed is three x squared, the derivative of sine x is cosine x, and the derivative of a number is zero.`,
          board: [
            { type: 'write', text: 'Derivatives', color: BLUE },
            {
              type: 'formula',
              latex: r`(x^n)' = nx^{n-1}, \quad (\sin x)' = \cos x, \quad (C)' = 0`,
            },
            { type: 'write', text: r`$(x^3)' = 3x^2$, $\ (x^2 + 5)' = 2x$` },
          ],
        },
        {
          say: r`Look: the derivative of x squared plus five is also two x — the five disappeared, because the derivative of a number is zero. This small observation will turn out to be very important today. And now the reverse question: how do we find the function itself if we're given its derivative?`,
          board: [
            {
              type: 'write',
              text: r`$(x^2)' = (x^2 + 5)' = (x^2 - 7)' = 2x$`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check. Which of the following functions has derivative two x?`,
          board: [{ type: 'write', text: r`$F'(x) = 2x$, $\ F = \ ?$`, color: RED }],
          check: {
            question: r`Which function has derivative $2x$?`,
            choices: [r`$2x^2$`, r`$x^2 + 5$`, r`$2$`, r`$x^3$`],
            answerIndex: 1,
            explanation: r`$(x^2 + 5)' = 2x + 0 = 2x$. $(2x^2)' = 4x$, $(x^3)' = 3x^2$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
The velocity of a body is $v(t) = 2t$ (m/s). What distance does it travel in the first $3$ seconds?
\end{example}
At constant velocity, the distance is $s = vt$. Here, though, the velocity keeps changing. But we know that the derivative of distance is velocity: $s'(t) = v(t)$. So we need to find a function whose \emph{derivative} is $2t$.
\begin{example}
What is the area of the region bounded by the parabola $y = x^2$, the $x$-axis and the line $x = 2$?
\end{example}
This region is not a polygon, and its area can't be found with geometry formulas. Both questions are answered by the same tool — the integral.`,
      steps: [
        {
          say: r`Now two questions. The first: the velocity of a body is two t, so it's speeding up. What distance does it travel in the first three seconds? At constant velocity we'd multiply velocity by time. Here we can't. But we know that the derivative of distance is velocity!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $v(t) = 2t$, $\ s(3) = \ ?$`, color: BLUE },
            { type: 'write', text: r`We know: $s'(t) = v(t)$` },
            {
              type: 'write',
              text: r`We need $s(t)$ whose derivative is $2t$`,
              color: RED,
            },
          ],
        },
        {
          say: r`The second question: the area of the region bounded by the parabola, the x-axis and the line x equals two. It's not a polygon — the formulas for a triangle or a trapezoid don't work. It turns out these two questions are closely connected — we'll see that today.`,
          board: [
            {
              type: 'write',
              text: r`2) Area under $y = x^2$, $0 \le x \le 2$`,
              color: BLUE,
            },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'line', from: [2, 0], to: [2, 4], color: RED },
            { type: 'point', at: [2, 4], label: '(2, 4)' },
            { type: 'write', text: 'Not a polygon — no formula!', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`We look for a function from its derivative by reading the table "backwards":
\begin{itemize}
\item the function with derivative $2x$: $x^2$;
\item the function with derivative $3x^2$: $x^3$;
\item the function with derivative $\cos x$: $\sin x$.
\end{itemize}
But $x^2 + 2$, $x^2 - 2$, $x^2 + 100$ also have derivative $2x$. The answer is \textbf{not unique}: $x^2 + C$, where $C$ is any number. On the graph these functions differ by a shift along the $y$-axis — at each $x$ their tangent lines are parallel.`,
      steps: [
        {
          say: r`Let's solve the reverse problem ourselves. The function with derivative two x is x squared. With derivative three x squared — x cubed. With derivative cosine x — sine x. But wait: x squared plus two and x squared minus two also have derivative two x!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$F' = 2x \Rightarrow F = x^2$`, color: BLUE },
            { type: 'write', text: r`$F' = 3x^2 \Rightarrow F = x^3$`, color: BLUE },
            { type: 'write', text: r`$F' = \cos x \Rightarrow F = \sin x$`, color: BLUE },
          ],
        },
        {
          say: r`So there isn't just one answer — there are infinitely many! They all have the form x squared plus C, where C is any number. On the graph, it's a family of parabolas shifted up and down. At each x their slope is the same — two x.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: 'x^2 + 2', color: GREEN },
            { type: 'plot', expr: 'x^2 - 2', color: GRAY },
            { type: 'write', text: r`$F(x) = x^2 + C$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now you: find all the functions whose derivative is four x cubed. The derivative of which power gives four x cubed?`,
          board: [{ type: 'write', text: r`$F'(x) = 4x^3$, $\ F = \ ?$`, color: RED }],
          check: {
            question: r`All the functions whose derivative is $4x^3$:`,
            choices: [r`$12x^2 + C$`, r`$x^4 + C$`, r`$4x^4 + C$`, r`$x^4$`],
            answerIndex: 1,
            explanation: r`$(x^4 + C)' = 4x^3$. The answer "only $x^4$" names just one member of the family.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
A function $F$ is called an \textbf{antiderivative} of a function $f$ on an interval $I$ if $F'(x) = f(x)$ for all $x$ in $I$.
\end{definition}
\begin{theorem}
If $F$ is an antiderivative of $f$, then all antiderivatives of $f$ have the form $F(x) + C$.
\end{theorem}
\begin{proof}
$(F + C)' = F' = f$ — these are antiderivatives. Conversely, if $G$ is also an antiderivative, then $(G - F)' = f - f = 0$. A function whose derivative is zero on an interval is constant: $G - F = C$.
\end{proof}
The set of all antiderivatives is called the \textbf{indefinite integral}: $\int f(x)\,dx = F(x) + C$.
\begin{property}[table of antiderivatives]
\[ \int x^n dx = \frac{x^{n+1}}{n+1} + C\ (n \ne -1), \quad \int \frac{dx}{x} = \ln|x| + C, \quad \int \sin x\,dx = -\cos x + C, \quad \int \cos x\,dx = \sin x + C. \]
\end{property}
\begin{rule}
$\int (f \pm g)\,dx = \int f\,dx \pm \int g\,dx$, $\ \int kf\,dx = k\int f\,dx$, $\ \int f(kx + b)\,dx = \frac{1}{k}F(kx + b) + C$.
\end{rule}`,
      steps: [
        {
          say: r`Now the exact definition. If the derivative of capital F equals lowercase f, then the function capital F is called an antiderivative of lowercase f. And the theorem: once we find one antiderivative, we know them all — the others differ from it by a constant. Why? The derivative of the difference of two antiderivatives is zero, and a function with zero derivative is constant.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Antiderivative', color: BLUE },
            { type: 'formula', latex: r`F'(x) = f(x)` },
            { type: 'write', text: r`$(G - F)' = 0 \Rightarrow G = F + C$` },
            { type: 'formula', latex: r`\int f(x)\,dx = F(x) + C` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Reading the table of derivatives backwards gives the table of antiderivatives. The most important one: for x to the n, the exponent increases by one, and we divide by the new exponent. It's easy to check: take the derivative — you should get the integrand. The antiderivative of sine is minus cosine — don't forget the sign.`,
          board: [
            {
              type: 'formula',
              latex: r`\int x^n dx = \frac{x^{n+1}}{n+1} + C \quad (n \ne -1)`,
            },
            {
              type: 'formula',
              latex: r`\int \sin x\,dx = -\cos x + C, \quad \int \cos x\,dx = \sin x + C`,
            },
            {
              type: 'write',
              text: r`Check: $\left(\frac{x^{n+1}}{n+1}\right)' = x^n$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The rules are like those for derivatives: the integral of a sum is the sum of the integrals, and a constant factor comes out in front of the integral. If the inner function is linear, we divide by k — because differentiating brings out a factor of k.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\int (f \pm g)\,dx = \int f\,dx \pm \int g\,dx, \quad \int kf\,dx = k\int f\,dx`,
            },
            { type: 'formula', latex: r`\int f(kx + b)\,dx = \frac{1}{k}F(kx + b) + C` },
            {
              type: 'write',
              text: r`$\int \cos 3x\,dx = \frac{1}{3}\sin 3x + C$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Let's check. Find the indefinite integral of six x squared minus two x. Integrate each term separately and don't forget C.`,
          board: [{ type: 'write', text: r`$\int (6x^2 - 2x)\,dx = \ ?$`, color: RED }],
          check: {
            question: r`What is $\int (6x^2 - 2x)\,dx$?`,
            choices: [r`$12x - 2 + C$`, r`$2x^3 - x^2 + C$`, r`$6x^3 - 2x^2 + C$`, r`$2x^3 - x^2$`],
            answerIndex: 1,
            explanation: r`$6 \cdot \frac{x^3}{3} - 2 \cdot \frac{x^2}{2} + C = 2x^3 - x^2 + C$. Check: $(2x^3 - x^2)' = 6x^2 - 2x$.`,
          },
        },
      ],
    },
    /* 5. theorem */
    {
      materialLatex: r`\begin{definition}
The region bounded by the graph of a function $f$ that is continuous and nonnegative on $[a, b]$, the $x$-axis and the lines $x = a$, $x = b$ is called the \textbf{region under the curve} (a curvilinear trapezoid).
\end{definition}
\begin{theorem}[the Newton–Leibniz formula]
If $F$ is an antiderivative of $f$, then the area of the region under the curve is
\[ S = \int_a^b f(x)\,dx = F(b) - F(a). \]
\end{theorem}
\textbf{Justification.} Let $S(x)$ be the area of the part from $a$ to $x$. If $x$ increases by $\Delta x$, the area increases by approximately a narrow rectangle with base $\Delta x$ and height $f(x)$: $\Delta S \approx f(x)\Delta x$. So $S'(x) = \lim \frac{\Delta S}{\Delta x} = f(x)$ — $S$ is also an antiderivative of $f$: $S(x) = F(x) + C$. From $S(a) = 0$ we get $C = -F(a)$, and $S = S(b) = F(b) - F(a)$.
\begin{example}
$\int_0^2 x^2 dx = \frac{x^3}{3}\Big|_0^2 = \frac{8}{3}$. The velocity problem: $s = \int_0^3 2t\,dt = t^2\Big|_0^3 = 9$ m.
\end{example}
\begin{rule}[computing area]
\begin{enumerate}
\item Make a sketch. \item Find the limits of integration (the intersection points of the curves, if needed). \item $S = \int_a^b (\text{upper} - \text{lower})\,dx$. \item Find the antiderivative and compute $F(b) - F(a)$.
\end{enumerate}
\end{rule}
\begin{example}
$y = 4 - x^2$ and the $x$-axis: $\ S = \int_{-2}^{2}(4 - x^2)\,dx = \left(4x - \frac{x^3}{3}\right)\Big|_{-2}^{2} = \frac{16}{3} + \frac{16}{3} = \frac{32}{3}$.
\end{example}`,
      steps: [
        {
          say: r`Now the main discovery. The region bounded by the graph of a function, the x-axis and two vertical lines is called the region under the curve. Newton and Leibniz found its area: just subtract the value of the antiderivative at a from its value at b!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The Newton–Leibniz formula', color: BLUE },
            { type: 'formula', latex: r`S = \int_a^b f(x)\,dx = F(b) - F(a)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Why is this true? Call the area from a to x S of x. If x increases by delta x, the area grows by a narrow strip — approximately f of x times delta x. So the derivative of the area function is f of x — it's also an antiderivative! At a the area is zero, and that gives the formula.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'line', from: [1, 0], to: [1, 1], color: GRAY },
            { type: 'line', from: [1.5, 0], to: [1.5, 2.25], color: RED },
            { type: 'line', from: [1.8, 0], to: [1.8, 3.24], color: RED },
            {
              type: 'write',
              text: r`$\Delta S \approx f(x)\Delta x \Rightarrow S'(x) = f(x)$`,
            },
            {
              type: 'write',
              text: r`$S(a) = 0 \Rightarrow S = F(b) - F(a)$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Now back to the questions from the beginning of the lesson. The area under the parabola: the antiderivative of x squared is x cubed over three. At two it's eight thirds, at zero it's zero. The area is eight thirds. The velocity problem: the antiderivative of two t is t squared, at three it's nine, at zero it's zero: the body travels nine meters.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\int_0^2 x^2 dx = \frac{x^3}{3}\Big|_0^2 = \frac{8}{3} - 0 = \frac{8}{3}`,
            },
            {
              type: 'formula',
              latex: r`s = \int_0^3 2t\,dt = t^2\Big|_0^3 = 9 \ \text{m}`,
            },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`What is $\int_0^1 x^2\,dx$?`,
            choices: [r`$1$`, r`$\frac{1}{2}$`, r`$\frac{1}{3}$`, r`$2$`],
            answerIndex: 2,
            explanation: r`$\frac{x^3}{3}\Big|_0^1 = \frac{1}{3} - 0 = \frac{1}{3}$.`,
          },
        },
        {
          say: r`The plan for computing area: sketch, limits, upper curve minus lower curve, antiderivative and the difference. Example: y equals four minus x squared and the x-axis. The limits are the zeros of the parabola, minus two and two. The antiderivative is four x minus x cubed over three.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '4 - x^2', color: BLUE },
            { type: 'point', at: [-2, 0], label: '−2' },
            { type: 'point', at: [2, 0], label: '2' },
            {
              type: 'formula',
              latex: r`S = \left(4x - \frac{x^3}{3}\right)\Big|_{-2}^{2} = \frac{16}{3} - \left(-\frac{16}{3}\right) = \frac{32}{3}`,
            },
            {
              type: 'write',
              text: 'Sketch → limits → upper − lower → F(b) − F(a)',
              color: RED,
            },
          ],
        },
        {
          say: r`Let's check. What is the definite integral of two x from one to three? Find the antiderivative and subtract its value at one from its value at three.`,
          board: [{ type: 'write', text: r`$\int_1^3 2x\,dx = \ ?$`, color: RED }],
          check: {
            question: r`What is $\int_1^3 2x\,dx$?`,
            choices: ['$9$', '$8$', '$4$', '$10$'],
            answerIndex: 1,
            explanation: r`$x^2\Big|_1^3 = 9 - 1 = 8$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\int (3x^2 + 4x - 5)\,dx$.
\end{example}
\begin{solution}
$x^3 + 2x^2 - 5x + C$.
\end{solution}
\begin{example}
Find the antiderivative of $f(x) = 2x + 1$ whose graph passes through the point $(1, 5)$.
\end{example}
\begin{solution}
$F(x) = x^2 + x + C$; $\ F(1) = 1 + 1 + C = 5$, $C = 3$. $\ F(x) = x^2 + x + 3$.
\end{solution}
\begin{example}
$\int_0^{\pi} \sin x\,dx$.
\end{example}
\begin{solution}
$-\cos x\Big|_0^{\pi} = -\cos\pi + \cos 0 = 1 + 1 = 2$.
\end{solution}
\begin{example}[exam level]
Find the area of the region bounded by $y = x^2$ and $y = x + 2$.
\end{example}
\begin{solution}
Intersection: $x^2 = x + 2$, $x = -1$ or $x = 2$. On $[-1, 2]$ the line lies above the parabola:
\[ S = \int_{-1}^{2} (x + 2 - x^2)\,dx = \left(\frac{x^2}{2} + 2x - \frac{x^3}{3}\right)\Big|_{-1}^{2} = \frac{10}{3} - \left(-\frac{7}{6}\right) = \frac{9}{2}. \]
\end{solution}
\begin{example}
$\int (2x + 1)^4\,dx$.
\end{example}
\begin{solution}
$\frac{1}{2} \cdot \frac{(2x + 1)^5}{5} + C = \frac{(2x + 1)^5}{10} + C$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is an indefinite integral: three x squared plus four x minus five. Term by term: x cubed, two x squared, minus five x. And C! The second: choose from the family of antiderivatives the one that passes through a given point — we find C from the condition.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\int(3x^2 + 4x - 5)dx = x^3 + 2x^2 - 5x + C$`,
              color: GREEN,
            },
            { type: 'write', text: r`2) $f = 2x + 1$, $\ F(1) = 5$`, color: BLUE },
            { type: 'write', text: r`$F = x^2 + x + C$, $\ 1 + 1 + C = 5$, $\ C = 3$` },
            { type: 'write', text: r`$F(x) = x^2 + x + 3$`, color: GREEN },
          ],
        },
        {
          say: r`The third is a definite integral: sine x from zero to pi. It's the area under one "hump" of the sine curve. The antiderivative is minus cosine x. Substitute the values at pi and at zero, and watch the signs.`,
          board: [
            {
              type: 'write',
              text: r`3) $\int_0^{\pi} \sin x\,dx = -\cos x\Big|_0^{\pi}$`,
              color: BLUE,
            },
            { type: 'axes' },
            { type: 'plot', expr: 'sin(x)', color: BLUE },
            { type: 'point', at: [3.14, 0], label: 'π' },
          ],
          check: {
            question: r`What is $\int_0^{\pi} \sin x\,dx$?`,
            choices: ['$0$', '$1$', '$2$', '$-2$'],
            answerIndex: 2,
            explanation: r`$-\cos\pi - (-\cos 0) = 1 + 1 = 2$.`,
          },
        },
        {
          say: r`The fourth is exam level: the area between a parabola and a line. First the sketch and the intersection points: x squared equals x plus two — minus one and two. On this interval the line is higher, so the integrand is x plus two minus x squared.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: 'x + 2', color: RED },
            { type: 'point', at: [-1, 1], label: '(−1, 1)' },
            { type: 'point', at: [2, 4], label: '(2, 4)' },
            { type: 'formula', latex: r`S = \int_{-1}^{2}(x + 2 - x^2)\,dx` },
          ],
        },
        {
          say: r`The antiderivative is x squared over two plus two x minus x cubed over three. At two: two plus four minus eight thirds — ten thirds. At minus one: one half minus two plus one third — minus seven sixths. Compute the difference yourself.`,
          board: [
            { type: 'write', text: r`$F(x) = \frac{x^2}{2} + 2x - \frac{x^3}{3}$` },
            { type: 'write', text: r`$F(2) = \frac{10}{3}$, $\ F(-1) = -\frac{7}{6}$` },
            { type: 'write', text: r`$S = F(2) - F(-1) = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is the area of the region?`,
            choices: [r`$\frac{13}{6}$`, r`$\frac{9}{2}$`, r`$\frac{10}{3}$`, r`$\frac{7}{2}$`],
            answerIndex: 1,
            explanation: r`$\frac{10}{3} + \frac{7}{6} = \frac{20 + 7}{6} = \frac{27}{6} = \frac{9}{2}$.`,
          },
        },
        {
          say: r`And the last one — a linear inner function: two x plus one to the fourth. No need to expand! Increase the exponent by one, divide by five and also by the inner coefficient — two. Check: when we differentiate, the five and the two cancel.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\int (2x + 1)^4 dx = \frac{1}{2}\cdot\frac{(2x + 1)^5}{5} + C = \frac{(2x + 1)^5}{10} + C`,
            },
            {
              type: 'write',
              text: r`Check: $\left(\frac{(2x + 1)^5}{10}\right)' = \frac{5 \cdot 2 (2x + 1)^4}{10}$ ✓`,
              color: GREEN,
            },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Forgetting $+C$: $\int 2x\,dx = x^2$ is an incomplete answer. The indefinite integral is the whole family of antiderivatives: $x^2 + C$.
\end{remark}
\begin{remark}[mistake 2]
Taking the derivative instead of the integral: $\int x^3 dx = 3x^2$ is \emph{wrong}. The exponent \textbf{increases}: $\frac{x^4}{4} + C$. Always check by differentiating.
\end{remark}
\begin{remark}[mistake 3]
Treating the integral as area where the graph lies below the $x$-axis. $\int_0^{2\pi}\sin x\,dx = -\cos x\Big|_0^{2\pi} = 0$, but the area of the region is not $0$! On $[\pi, 2\pi]$, $\sin x \le 0$, and the integral is negative. The area: $\int_0^{\pi}\sin x\,dx + \left|\int_{\pi}^{2\pi}\sin x\,dx\right| = 2 + 2 = 4$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is forgetting C. An indefinite integral is not one function but a whole family. The second is taking the derivative instead of the integral: the integral of x cubed is not three x squared but x to the fourth over four. The exponent goes up! Always check by differentiating.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\int 2x\,dx = x^2$ — where is C?`, color: RED },
            {
              type: 'write',
              text: r`$\int x^3 dx = 3x^2$ ✗ $\quad \frac{x^4}{4} + C$ ✓`,
              color: RED,
            },
            { type: 'write', text: 'Check: take the derivative!', color: GREEN },
          ],
        },
        {
          say: r`The third mistake is the subtlest. The integral of sine x from zero to two pi is zero. But can the area of a region be zero? No! From pi to two pi the sine is negative, so there the integral counts the area with a minus sign, and it cancels the positive part. For area, we take the negative part separately and add its absolute value.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'sin(x)', color: BLUE },
            {
              type: 'write',
              text: r`$\int_0^{2\pi}\sin x\,dx = 0$, but the area $\ne 0$!`,
              color: RED,
            },
            { type: 'write', text: r`$S = 2 + |-2| = 4$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's test ourselves. What is the area of the region bounded by the sine curve and the x-axis on the interval from zero to two pi? The question asks for the area, not the integral!`,
          board: [
            {
              type: 'write',
              text: r`$y = \sin x$, $x$-axis, $[0, 2\pi]$: $\ S = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`The area of the region bounded by the graph of $y = \sin x$ and the $x$-axis on $[0, 2\pi]$:`,
            choices: ['$0$', '$2$', '$4$', r`$2\pi$`],
            answerIndex: 2,
            explanation: r`On $[0, \pi]$ the area is $2$; on $[\pi, 2\pi]$ the integral is $-2$, but the area is $2$. In total, $4$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item If $F' = f$, then $F$ is an antiderivative of $f$; $\int f(x)\,dx = F(x) + C$.
\item $\int x^n dx = \frac{x^{n+1}}{n+1} + C$, $\int \sin x\,dx = -\cos x + C$, $\int \cos x\,dx = \sin x + C$.
\item $\int f(kx + b)\,dx = \frac{1}{k}F(kx + b) + C$.
\item Newton–Leibniz: $\int_a^b f(x)\,dx = F(b) - F(a)$.
\item Area: $S = \int_a^b (\text{upper} - \text{lower})\,dx$; the part below the $x$-axis is taken separately, in absolute value.
\end{itemize}
\textbf{Next topics:} volumes of solids of revolution with the integral, applications in physics (distance, work), and in higher mathematics — techniques of integration.`,
      steps: [
        {
          say: r`Let's sum up. An antiderivative is a function whose derivative equals the given function, and there are infinitely many of them: F plus C. The Newton–Leibniz formula links the integral and area: the area is the difference of the values of the antiderivative at the ends of the interval.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`\int f(x)\,dx = F(x) + C, \quad F' = f` },
            { type: 'formula', latex: r`\int_a^b f(x)\,dx = F(b) - F(a)` },
            {
              type: 'write',
              text: r`$S = \int_a^b (\text{upper} - \text{lower})\,dx$`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The derivative and the integral are two sides of the same coin: the first gives the rate of change, the second gives the accumulated amount. Next lesson we'll use the integral to compute volumes of solids. In the exercises, always make a sketch and check your answer by differentiating. Good luck!`,
          board: [
            { type: 'write', text: 'Derivative ⇄ integral', color: GREEN },
            { type: 'formula', latex: r`V = \pi\int_a^b f^2(x)\,dx` },
          ],
        },
      ],
    },
  ],
};
