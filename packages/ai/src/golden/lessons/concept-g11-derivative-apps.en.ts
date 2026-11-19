import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 11. Concept lesson: monotonicity, extrema, maximum and minimum values with the derivative — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s1',
  conceptId: 'g11-derivative-apps',
  locale: 'en',
  grade: 11,
  plan: {
    title: 'Analyzing a Function with the Derivative: Increasing, Decreasing, Extrema',
    objectives: [
      'Find the intervals where a function is increasing and decreasing from the sign of the derivative',
      "Explain Fermat's theorem and the sufficient condition for an extremum",
      'Identify maxima and minima by checking the sign change at critical points',
      'Find the maximum and minimum values on a closed interval',
      'Solve an optimization problem by building a function',
    ],
    prerequisites: [
      'The table of derivatives and differentiation rules',
      'The geometric meaning of the derivative',
      'The interval method',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the derivative and the tangent line',
        goal: "Review computing derivatives and f'(x₀) = the slope of the tangent",
        keyPoints: ["(xⁿ)' = nxⁿ⁻¹", "f(x) = x³ − 3x → f'(x) = 3x² − 3", "f'(x₀) = k = tan α"],
        exampleIdeas: ['f(x) = 2x³ − 6x² + 1 → 6x² − 12x'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'The biggest box',
        goal: 'Show the need to find a maximum value',
        keyPoints: [
          'A 12 × 12 cm sheet of tin, x cm squares cut from the corners',
          'V(x) = x(12 − 2x)²',
          'x = 1: 100, x = 3: 108 — where is the largest?',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'What do the tangent lines tell us?',
        goal: 'Notice the connection between the slope of the tangent and increasing/decreasing on the graph of y = x³ − 3x',
        keyPoints: [
          "Where the function increases, the tangent rises: f' > 0",
          "Where it decreases, f' < 0",
          "At a peak and a valley the tangent is horizontal: f' = 0",
        ],
        exampleIdeas: ["f'(1) = 0 — a horizontal tangent"],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Theorems on monotonicity and extrema',
        goal: "Monotonicity via the mean value theorem, Fermat's theorem, the sufficient condition; the example x³",
        keyPoints: [
          "f' > 0 on an interval → increasing; f' < 0 → decreasing",
          "Fermat: at an extremum f'(x₀) = 0",
          'Sign + → −: maximum, − → +: minimum',
          "f = x³: f'(0) = 0, but no extremum",
        ],
        exampleIdeas: ['x³ — not an extremum'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'The analysis algorithm',
        goal: 'Critical points, a sign chart; maximum and minimum values on a closed interval',
        keyPoints: [
          "D(f), f', f' = 0",
          'A sign chart',
          'On a closed interval: critical points and endpoints',
          'f = x³ − 3x² on [−1, 3]: max 0, min −4',
        ],
        exampleIdeas: ['x² − 4x + 1 on [0, 5]: min −3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'A cubic → a quartic → a rational function → a closed interval → the box problem',
        keyPoints: [
          'x³ − 12x + 5',
          'x⁴ − 2x²',
          'x + 4/x',
          '2x³ − 3x² − 12x + 1 on [−2, 3]',
          'V = x(12 − 2x)²',
        ],
        exampleIdeas: [
          'max 21, min −11',
          'max at x = 0',
          'max −4 < min 4',
          'max 8, min −19',
          'x = 2, V = 128',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: "Thinking f' = 0 always means an extremum, mixing up the point and the value, forgetting the endpoints",
        keyPoints: [
          "x³: f'(0) = 0, no extremum",
          'x_max = −2, y_max = 21',
          'Endpoints, and critical points outside the interval',
        ],
        exampleIdeas: ['x³ − 3x on [0, 3]: the maximum value is 18'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the methods of analysis together',
        keyPoints: [
          "f' > 0 — increasing, f' < 0 — decreasing.",
          "An extremum is at a critical point where f' changes sign.",
          'On a closed interval: compare the values at the critical points and the endpoints.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The table of derivatives and the rules: $(c)' = 0$, $\ (x^n)' = nx^{n-1}$, $\ (cf)' = cf'$, $\ (f + g)' = f' + g'$. For example, if $f(x) = x^3 - 3x$, then $f'(x) = 3x^2 - 3$.

\textbf{Geometric meaning:} $f'(x_0)$ is the slope of the tangent line to the graph at $x_0$: $f'(x_0) = k = \tan\alpha$, where $\alpha$ is the angle the tangent makes with the $x$-axis. $f'(x_0) > 0$ — the tangent "rises", $f'(x_0) < 0$ — it "falls", $f'(x_0) = 0$ — it is horizontal.`,
      steps: [
        {
          say: r`Hello! Today we'll study the most powerful application of the derivative: with it we'll find where a function is increasing, where it's decreasing, and its largest and smallest values. First, let's recall computing derivatives: for x cubed minus three x, the derivative is three x squared minus three.`,
          board: [
            { type: 'write', text: 'The derivative', color: BLUE },
            { type: 'formula', latex: r`(x^n)' = nx^{n-1}, \qquad (f + g)' = f' + g'` },
            { type: 'formula', latex: r`f(x) = x^3 - 3x \ \Rightarrow \ f'(x) = 3x^2 - 3` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The geometric meaning of the derivative: f prime of x zero is the slope of the tangent line to the graph at that point, that is, the tangent of its angle of inclination. If the derivative is positive, the tangent rises; if it's negative, it falls; if it's zero, it's horizontal.`,
          board: [
            { type: 'formula', latex: r`f'(x_0) = k = \tan\alpha` },
            { type: 'write', text: r`$f' > 0$ — the tangent rises`, color: GREEN },
            { type: 'write', text: r`$f' < 0$ — falls, $\ f' = 0$ — horizontal`, color: RED },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Let's check. Find the derivative of the function two x cubed minus six x squared plus one. Remember the derivative of a constant.`,
          board: [
            { type: 'write', text: r`$f(x) = 2x^3 - 6x^2 + 1$: $\ f'(x) = \ ?$`, color: RED },
          ],
          check: {
            question: r`The derivative of $f(x) = 2x^3 - 6x^2 + 1$:`,
            choices: [r`$6x^2 - 12x$`, r`$6x^2 - 12x + 1$`, r`$2x^2 - 6x$`, r`$6x^3 - 12x^2$`],
            answerIndex: 0,
            explanation: r`$(2x^3)' = 6x^2$, $\ (6x^2)' = 12x$, $\ (1)' = 0$: $\ f'(x) = 6x^2 - 12x$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
From the corners of a square sheet of tin with a side of $12$ cm, four squares with a side of $x$ cm are cut out, and the edges are folded up to make an open box. For what $x$ is the volume of the box the largest?
\end{example}
The bottom of the box is a square with side $12 - 2x$, and its height is $x$: $\ V(x) = x(12 - 2x)^2$, $\ 0 < x < 6$. Let's try some values: $V(1) = 100$, $\ V(2) = 128$, $\ V(3) = 108$. The largest value seems to be near $2$, but exactly where — we can't tell by trying: maybe it's larger at $x = 1.9$? For an exact answer we need a method for analyzing functions.`,
      steps: [
        {
          say: r`Now a practical problem. We have a square sheet of tin with a side of twelve centimeters. From its corners we cut four small squares with a side of x, then fold up the edges to make an open box. The bottom of the box is a square with side twelve minus two x, and its height is x. The volume is x times twelve minus two x, squared.`,
          board: [
            { type: 'newPage' },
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
                [-4, -4],
                [4, -4],
                [4, 4],
                [-4, 4],
              ],
            },
            { type: 'line', from: [-6, -4], to: [-4, -4], color: RED },
            { type: 'line', from: [-4, -6], to: [-4, -4], color: RED },
            { type: 'line', from: [4, -6], to: [4, -4], color: RED },
            { type: 'line', from: [4, -4], to: [6, -4], color: RED },
            { type: 'line', from: [-6, 4], to: [-4, 4], color: RED },
            { type: 'line', from: [-4, 4], to: [-4, 6], color: RED },
            { type: 'line', from: [4, 4], to: [6, 4], color: RED },
            { type: 'line', from: [4, 4], to: [4, 6], color: RED },
            { type: 'point', at: [-5, -6.6], label: 'x' },
            { type: 'point', at: [0, -4.6], label: '12 − 2x' },
            { type: 'write', text: r`$V(x) = x(12 - 2x)^2$, $\ 0 < x < 6$`, color: BLUE },
          ],
        },
        {
          say: r`Let's try: if x is one, the volume is one hundred; x equals two — one hundred twenty-eight; x equals three — one hundred eight. The largest seems to be around two. But maybe it's larger at one point nine or at two point one? We can't find an exact answer by trying. Today, with the derivative, we'll find exact answers to questions like this.`,
          board: [
            { type: 'write', text: r`$V(1) = 100$, $\ V(2) = 128$, $\ V(3) = 108$` },
            { type: 'write', text: 'Where exactly is the largest?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's look at the graph of $f(x) = x^3 - 3x$. For $x < -1$ the graph rises, for $-1 < x < 1$ it falls, and for $x > 1$ it rises again. The derivative $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$ is positive for $x < -1$ and $x > 1$, and negative for $-1 < x < 1$.

At $x = -1$ the graph has a "peak" ($f(-1) = 2$), and at $x = 1$ a "valley" ($f(1) = -2$). At both points the tangent is horizontal: $f'(-1) = f'(1) = 0$.`,
      steps: [
        {
          say: r`Let's find the connection from the graph ourselves. The graph of x cubed minus three x. Walking from the left: first we go up, and at negative one we reach a peak — height two. Then we go down to one — there's a valley, negative two. Then we go up again. At the peak and the valley the tangent lines are horizontal — look at the gray lines.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^3 - 3*x', color: BLUE },
            { type: 'point', at: [-1, 2], label: '(−1, 2)' },
            { type: 'point', at: [1, -2], label: '(1, −2)' },
            { type: 'line', from: [-2.5, 2], to: [0.5, 2], color: GRAY },
            { type: 'line', from: [-0.5, -2], to: [2.5, -2], color: GRAY },
            { type: 'write', text: r`$y = x^3 - 3x$`, color: BLUE },
          ],
        },
        {
          say: r`Now let's look at the derivative: three times x minus one times x plus one. To the left of negative one and to the right of one it's positive — exactly where the function is increasing! Between negative one and one it's negative — where the function is decreasing. And at the peak and the valley the derivative is zero. So the sign of the derivative shows how the function behaves.`,
          board: [
            { type: 'formula', latex: r`f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)` },
            { type: 'line', from: [-7, -5], to: [7, -5] },
            { type: 'point', at: [-2, -5], label: '−1' },
            { type: 'point', at: [2, -5], label: '1' },
            { type: 'point', at: [-5, -4.2], label: '+ ↗' },
            { type: 'point', at: [0, -4.2], label: '− ↘' },
            { type: 'point', at: [5, -4.2], label: '+ ↗' },
          ],
        },
        {
          say: r`Now on your own. Which way does the tangent to the graph of x cubed minus three x at x equals one point? Compute the value of the derivative at that point.`,
          board: [
            { type: 'write', text: r`$f'(1) = \ ?$ — what is the tangent like?`, color: RED },
          ],
          check: {
            question: r`The tangent to the graph of $f(x) = x^3 - 3x$ at $x = 1$ is:`,
            choices: [
              r`parallel to the $x$-axis (horizontal)`,
              'vertical',
              r`parallel to $y = x$`,
              'does not exist',
            ],
            answerIndex: 0,
            explanation: r`$f'(1) = 3 \cdot 1 - 3 = 0$: the slope is zero, so the tangent $y = -2$ is a horizontal line.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[the test for monotonicity]
If $f'(x) > 0$ at every point of an interval, then $f$ is increasing on that interval; if $f'(x) < 0$, it is decreasing.
\end{theorem}
\textit{Justification.} By the mean value theorem (Lagrange's formula), for $x_1 < x_2$ in the interval, $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$, where $c \in (x_1, x_2)$. $f'(c) > 0$ and $x_2 - x_1 > 0$, so $f(x_2) > f(x_1)$.
\begin{definition}
If $f(x) < f(x_0)$ for all $x \ne x_0$ near $x_0$, then $x_0$ is a \textbf{maximum point}; if $f(x) > f(x_0)$, it is a \textbf{minimum point}. They are called \textbf{extremum points}. Interior points where $f'(x) = 0$ or $f'(x)$ does not exist are called \textbf{critical points}.
\end{definition}
\begin{theorem}[Fermat]
If $x_0$ is an extremum point and $f'(x_0)$ exists, then $f'(x_0) = 0$.
\end{theorem}
\begin{proof}
Let $x_0$ be a maximum. For $h > 0$, $\frac{f(x_0 + h) - f(x_0)}{h} \le 0$; for $h < 0$, it is $\ge 0$. As $h \to 0$, both ratios approach $f'(x_0)$, so $f'(x_0) \le 0$ and $f'(x_0) \ge 0$, that is, $f'(x_0) = 0$.
\end{proof}
\begin{theorem}[the sufficient condition for an extremum]
Let $f$ be continuous at a critical point $x_0$. If, as we pass through $x_0$, the sign of $f'$ changes from $+$ to $-$, then $x_0$ is a maximum; from $-$ to $+$ — a minimum. If the sign does not change, there is no extremum.
\end{theorem}
For example, $f(x) = x^3$: $f'(x) = 3x^2$, $f'(0) = 0$, but $f' > 0$ on both sides of $x = 0$ — there is no extremum.`,
      steps: [
        {
          say: r`Let's turn our observations into theorems. The first theorem: if the derivative is positive on an interval, the function is increasing; if it's negative, the function is decreasing. The reason is the mean value theorem: the difference of two values equals the derivative at some point in between times the difference of the arguments. Both factors are positive — so the function went up.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Monotonicity', color: BLUE },
            {
              type: 'write',
              text: r`$f' > 0$ → increasing, $\ f' < 0$ → decreasing`,
              color: RED,
            },
            { type: 'box', color: RED },
            { type: 'formula', latex: r`f(x_2) - f(x_1) = f'(c)(x_2 - x_1) > 0` },
          ],
        },
        {
          say: r`The second is Fermat's theorem: at an extremum point the derivative equals zero. Proof: at a maximum, if we step to the right, the function doesn't increase — the difference quotient is not positive. If we step to the left, the quotient is not negative. Both approach the same number — the derivative. It is at the same time less than or equal to zero and greater than or equal to zero. So it's zero.`,
          board: [
            { type: 'write', text: r`Fermat: at an extremum $f'(x_0) = 0$`, color: BLUE },
            {
              type: 'formula',
              latex: r`h > 0: \ \frac{f(x_0 + h) - f(x_0)}{h} \le 0; \qquad h < 0: \ \ge 0`,
            },
            { type: 'write', text: r`$\Rightarrow f'(x_0) = 0$`, color: GREEN },
          ],
        },
        {
          say: r`But the converse is false! Not every point where the derivative is zero is an extremum. x cubed: the derivative is three x squared, which is zero at zero. But near zero the function keeps increasing — there's no peak and no valley. That's why we need a sufficient condition: if the sign of the derivative changes from plus to minus — a maximum; from minus to plus — a minimum.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^3', color: BLUE },
            { type: 'write', text: r`$y = x^3$: $\ f'(0) = 0$, no extremum`, color: RED },
            { type: 'write', text: r`$+ \to -$: maximum; $\ - \to +$: minimum`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now you: for the function x cubed, what kind of point is zero? Find the sign of the derivative to the left and to the right of zero.`,
          board: [{ type: 'write', text: r`$f(x) = x^3$, $\ x = 0$ — ?`, color: RED }],
          check: {
            question: r`For $f(x) = x^3$, the point $x = 0$ is:`,
            choices: [
              'a maximum point',
              'a minimum point',
              'not an extremum point',
              r`a point where $f'(0)$ does not exist`,
            ],
            answerIndex: 2,
            explanation: r`$f'(x) = 3x^2 \ge 0$: $f' > 0$ on both sides of zero, so the sign doesn't change. Even though $f'(0) = 0$, there is no extremum.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[analyzing a function for monotonicity and extrema]
\begin{enumerate}
\item The domain $D(f)$.
\item Find $f'(x)$ and determine the critical points.
\item Mark the critical points on the number line and find the sign of $f'$ on each interval.
\item Conclusion: $+$ — increasing, $-$ — decreasing; the points where the sign changes are extrema; $f(x_0)$ is the extreme value.
\end{enumerate}
\end{rule}
\begin{rule}[maximum and minimum values on a closed interval]
For $f$ continuous on $[a, b]$: find the critical points that lie in the interval, compute $f$ at them and at the endpoints, and choose the largest and the smallest.
\end{rule}
For example, $f(x) = x^3 - 3x^2$, $[-1, 3]$: $f'(x) = 3x^2 - 6x = 3x(x - 2) = 0 \Rightarrow x = 0,\ x = 2$. $\ f(-1) = -4$, $f(0) = 0$, $f(2) = -4$, $f(3) = 0$. The maximum value is $0$, the minimum value is $-4$.`,
      steps: [
        {
          say: r`Now the algorithm. First — the domain. Second — the derivative and the critical points: where the derivative is zero or doesn't exist. Third — mark the critical points on the number line and find the sign of the derivative on each interval. Fourth — the conclusion: the intervals of increase and decrease, and the extrema.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The algorithm', color: BLUE },
            { type: 'write', text: r`1) $D(f)$; 2) $f'(x) = 0$ — critical points` },
            { type: 'write', text: r`3) a sign chart for $f'$` },
            { type: 'write', text: r`4) $+$ ↗, $\ -$ ↘; a sign change — an extremum` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For the largest and smallest values on a closed interval there's a shorter way: compute the values at the critical points in the interval and at the endpoints, and compare. For example, x cubed minus three x squared, from negative one to three. The derivative is three x times x minus two — the critical points are zero and two. Four values: negative four, zero, negative four, zero. The largest is zero, the smallest is negative four.`,
          board: [
            { type: 'write', text: r`$f(x) = x^3 - 3x^2$, $\ [-1, 3]$`, color: BLUE },
            { type: 'write', text: r`$f'(x) = 3x(x - 2) = 0$: $\ x = 0$, $\ x = 2$` },
            { type: 'write', text: r`$f(-1) = -4$, $f(0) = 0$, $f(2) = -4$, $f(3) = 0$` },
            { type: 'write', text: r`$\max = 0$, $\ \min = -4$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now on your own: find the minimum value of x squared minus four x plus one on the interval from zero to five. Check the critical point and both endpoints. Careful: the question asks for the value, not the point!`,
          board: [
            {
              type: 'write',
              text: r`$f(x) = x^2 - 4x + 1$, $\ [0, 5]$: $\ \min = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`The minimum value of $f(x) = x^2 - 4x + 1$ on $[0, 5]$:`,
            choices: ['$-3$', '$2$', '$1$', '$6$'],
            answerIndex: 0,
            explanation: r`$f'(x) = 2x - 4 = 0 \Rightarrow x = 2$. $\ f(0) = 1$, $\ f(2) = 4 - 8 + 1 = -3$, $\ f(5) = 25 - 20 + 1 = 6$. The smallest is $-3$; $\ 2$ is the minimum point, not the value.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Analyze $f(x) = x^3 - 12x + 5$ for monotonicity and extrema.
\end{example}
\begin{solution}
$f'(x) = 3x^2 - 12 = 3(x - 2)(x + 2)$. Signs: $+$ on $(-\infty, -2)$, $-$ on $(-2, 2)$, $+$ on $(2, +\infty)$. $\ x_{\max} = -2$, $\ f(-2) = -8 + 24 + 5 = 21$; $\ x_{\min} = 2$, $\ f(2) = 8 - 24 + 5 = -11$.
\end{solution}
\begin{example}
Find the extrema of $f(x) = x^4 - 2x^2$.
\end{example}
\begin{solution}
$f'(x) = 4x^3 - 4x = 4x(x - 1)(x + 1)$. Signs: $(-\infty, -1)$: $-$; $(-1, 0)$: $+$; $(0, 1)$: $-$; $(1, +\infty)$: $+$. $\ x = \pm 1$ are minima, $f(\pm 1) = -1$; $\ x = 0$ is a maximum, $f(0) = 0$.
\end{solution}
\begin{example}
Analyze $f(x) = x + \frac{4}{x}$.
\end{example}
\begin{solution}
$D(f)$: $x \ne 0$. $\ f'(x) = 1 - \frac{4}{x^2} = \frac{(x - 2)(x + 2)}{x^2}$. Increasing on $(-\infty, -2]$ and $[2, +\infty)$; decreasing on $[-2, 0)$ and $(0, 2]$. $\ f_{\max} = f(-2) = -4$, $\ f_{\min} = f(2) = 4$ — the maximum is less than the minimum, and that's possible: they are local values.
\end{solution}
\begin{example}
Find the maximum and minimum values of $f(x) = 2x^3 - 3x^2 - 12x + 1$ on $[-2, 3]$.
\end{example}
\begin{solution}
$f'(x) = 6x^2 - 6x - 12 = 6(x - 2)(x + 1)$; the critical points $-1$ and $2$ lie in the interval. $f(-2) = -16 - 12 + 24 + 1 = -3$; $\ f(-1) = -2 - 3 + 12 + 1 = 8$; $\ f(2) = 16 - 12 - 24 + 1 = -19$; $\ f(3) = 54 - 27 - 36 + 1 = -8$. The maximum is $8$, the minimum is $-19$.
\end{solution}
\begin{example}[exam level]
The box from the beginning of the lesson: $V(x) = x(12 - 2x)^2$, $0 < x < 6$. Find the largest volume.
\end{example}
\begin{solution}
$V'(x) = (12 - 2x)^2 + x \cdot 2(12 - 2x) \cdot (-2) = (12 - 2x)(12 - 2x - 4x) = (12 - 2x)(12 - 6x)$. On $(0, 6)$, $V' = 0$ only at $x = 2$; for $x < 2$, $V' > 0$, and for $x > 2$, $V' < 0$ — a maximum. $V(2) = 2 \cdot 8^2 = 128$ cm$^3$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: x cubed minus twelve x plus five. The derivative is three x squared minus twelve, that is, three times x minus two times x plus two. The signs: plus, minus, plus. At negative two it goes from plus to minus — a maximum, with value twenty-one. At two it goes from minus to plus — a minimum, with value negative eleven.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $f(x) = x^3 - 12x + 5$`, color: BLUE },
            { type: 'write', text: r`$f'(x) = 3(x - 2)(x + 2)$: $\ +,\ -,\ +$` },
            { type: 'write', text: r`$x_{\max} = -2$, $\ f(-2) = -8 + 24 + 5 = 21$`, color: GREEN },
            { type: 'write', text: r`$x_{\min} = 2$, $\ f(2) = 8 - 24 + 5 = -11$`, color: GREEN },
          ],
        },
        {
          say: r`The second: x to the fourth minus two x squared. The derivative is four x times x minus one times x plus one — three critical points. Look at the graph: it looks like the letter W. Find the signs and the maximum point.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^4 - 2*x^2', color: BLUE },
            { type: 'point', at: [-1, -1], label: '(−1, −1)' },
            { type: 'point', at: [1, -1], label: '(1, −1)' },
            { type: 'write', text: r`2) $f'(x) = 4x(x - 1)(x + 1)$`, color: BLUE },
          ],
          check: {
            question: r`The maximum point of $f(x) = x^4 - 2x^2$:`,
            choices: [r`$x = 0$`, r`$x = 1$`, r`$x = -1$`, 'There is no maximum'],
            answerIndex: 0,
            explanation: r`Signs: $-,\ +,\ -,\ +$. At $x = 0$ it goes from $+$ to $-$ — a maximum, $f(0) = 0$. At $x = \pm 1$ it goes from $-$ to $+$ — minima.`,
          },
        },
        {
          say: r`The third is a rational function: x plus four over x. First the domain: x is not zero. The derivative is one minus four over x squared; with a common denominator, it's x minus two times x plus two, over x squared. At negative two there's a maximum with value negative four; at two there's a minimum with value four. Interesting: the maximum is less than the minimum! That's possible — an extremum is a local idea.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $f(x) = x + \frac{4}{x}$, $\ x \ne 0$`, color: BLUE },
            { type: 'formula', latex: r`f'(x) = 1 - \frac{4}{x^2} = \frac{(x - 2)(x + 2)}{x^2}` },
            {
              type: 'write',
              text: r`$f_{\max} = f(-2) = -4$, $\ f_{\min} = f(2) = 4$`,
              color: GREEN,
            },
            { type: 'write', text: r`$f_{\max} < f_{\min}$ — local values`, color: RED },
          ],
        },
        {
          say: r`The fourth is on a closed interval: two x cubed minus three x squared minus twelve x plus one, from negative two to three. The derivative is six times x minus two times x plus one. Both critical points are in the interval. Four values: at negative two it's negative three, at negative one it's eight, at two it's negative nineteen, at three it's negative eight. The largest is eight, the smallest is negative nineteen.`,
          board: [
            { type: 'write', text: r`4) $2x^3 - 3x^2 - 12x + 1$, $\ [-2, 3]$`, color: BLUE },
            { type: 'write', text: r`$f' = 6(x - 2)(x + 1)$: $\ x = -1$, $\ x = 2$` },
            { type: 'write', text: r`$f(-2) = -3$, $f(-1) = 8$, $f(2) = -19$, $f(3) = -8$` },
            { type: 'write', text: r`$\max = 8$, $\ \min = -19$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem — the box from the beginning of the lesson. We find the derivative with the product rule and factor out twelve minus two x: twelve minus two x times twelve minus six x. On the interval from zero to six, the derivative is zero only at x equals two, and there the sign changes from plus to minus. Compute the largest volume.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $V(x) = x(12 - 2x)^2$, $\ 0 < x < 6$`, color: BLUE },
            { type: 'formula', latex: r`V'(x) = (12 - 2x)^2 - 4x(12 - 2x) = (12 - 2x)(12 - 6x)` },
            { type: 'write', text: r`$V' = 0$: $\ x = 2$ ($x = 6$ is not in the interval)` },
          ],
          check: {
            question: r`The largest volume of the box (cm$^3$):`,
            choices: ['$128$', '$2$', '$216$', '$100$'],
            answerIndex: 0,
            explanation: r`$V(2) = 2 \cdot (12 - 4)^2 = 2 \cdot 64 = 128$. Compare: $V(1) = 100$, $\ V(3) = 108$. $\ 2$ is $x$, not the volume.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
"$f'(x_0) = 0$, so $x_0$ is an extremum" is \emph{wrong}. For $f(x) = x^3$, $f'(0) = 0$, but there is no extremum. Always check for a sign change.
\end{remark}
\begin{remark}[mistake 2]
Mixing up the extremum point (the $x$-coordinate) and the extreme value (the $y$-coordinate). For $f(x) = x^3 - 12x + 5$, the maximum point is $x = -2$, and the maximum value is $21$. Read what the question asks for.
\end{remark}
\begin{remark}[mistake 3]
Looking for the maximum value on a closed interval only among the critical points. \emph{Always} check the endpoints; and discard critical points that are not in the interval. $f(x) = x^3 - 3x$, $[0, 3]$: $x = -1$ is not in the interval; $f(0) = 0$, $f(1) = -2$, $f(3) = 18$ — the maximum value is at an endpoint.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is calling every point where the derivative is zero an extremum. Remember the example x cubed: the derivative is zero, but there's no peak. Always check for a sign change. The second is mixing up the point and the value: the maximum point is negative two, the maximum value is twenty-one. Read the question carefully.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$f'(x_0) = 0$ → an extremum? ✗ ($x^3$)`, color: RED },
            { type: 'write', text: 'Check for a sign change!', color: GREEN },
            {
              type: 'write',
              text: r`$x_{\max} = -2$ — the point, $\ f_{\max} = 21$ — the value`,
              color: BLUE,
            },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`The third mistake is looking for the largest value on a closed interval only among the critical points. Very often the largest or smallest value is at an endpoint of the interval! And the other way around, counting a critical point that isn't in the interval is also a mistake. In the drawing: the peak at negative one is outside the interval, and the highest point is at the right endpoint.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^3 - 3*x', color: GRAY },
            { type: 'line', from: [0, 0], to: [3, 0], color: RED },
            { type: 'point', at: [-1, 2], label: '(−1, 2)' },
            { type: 'point', at: [1, -2], label: '(1, −2)' },
            {
              type: 'write',
              text: r`Interval $[0, 3]$: check the endpoints too!`,
              color: RED,
            },
          ],
        },
        {
          say: r`Let's test ourselves. Find the maximum value of x cubed minus three x on the interval from zero to three. Which critical points are in the interval? Don't forget the endpoints!`,
          board: [
            { type: 'write', text: r`$f(x) = x^3 - 3x$, $\ [0, 3]$: $\ \max = \ ?$`, color: RED },
          ],
          check: {
            question: r`The maximum value of $f(x) = x^3 - 3x$ on $[0, 3]$:`,
            choices: ['$18$', '$2$', '$0$', '$-2$'],
            answerIndex: 0,
            explanation: r`$f'(x) = 3x^2 - 3 = 0 \Rightarrow x = \pm 1$; only $x = 1$ is in the interval. $\ f(0) = 0$, $f(1) = -2$, $f(3) = 27 - 9 = 18$. $\ 2 = f(-1)$, but $-1$ is not in the interval.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $f' > 0$ on an interval — $f$ is increasing; $f' < 0$ — decreasing.
\item Fermat: at an extremum $f'(x_0) = 0$ (if the derivative exists); the converse is false ($x^3$).
\item The sufficient condition: the sign of $f'$ goes $+ \to -$ — maximum, $- \to +$ — minimum.
\item The maximum/minimum value on a closed interval: compare the values at the critical points in the interval and at the endpoints.
\item Optimization: write the quantity as a function of one variable, determine the interval, find the maximum/minimum value.
\end{itemize}
\textbf{Next topics:} a complete analysis of a function and sketching its graph, antiderivatives and the integral.`,
      steps: [
        {
          say: r`Let's sum up. The sign of the derivative shows how the function behaves: positive — increasing, negative — decreasing. Extrema occur at critical points where the derivative changes sign. For the largest and smallest values on a closed interval, we compare the values at the critical points and at the endpoints.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$f' > 0$ ↗, $\ f' < 0$ ↘` },
            { type: 'write', text: r`$+ \to -$: max; $\ - \to +$: min`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: 'On a closed interval: critical points + endpoints' },
          ],
        },
        {
          say: r`This method is used in economics to maximize profit and minimize costs, and in engineering to choose the best dimensions. The National Certificate exam almost always has a question like this. In the exercises, ask yourself every time: does the question ask for the point or the value? Good luck!`,
          board: [
            { type: 'write', text: 'Next: sketching graphs, the integral' },
            { type: 'write', text: 'The point or the value? — read carefully!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
