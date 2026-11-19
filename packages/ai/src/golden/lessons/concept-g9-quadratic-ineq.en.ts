import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 9. Concept lesson: solving quadratic inequalities with a parabola — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s1',
  conceptId: 'g9-quadratic-ineq',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'Quadratic Inequalities',
    objectives: [
      'Solve a quadratic inequality using a sketch of the parabola',
      'Justify the solution rule by factoring',
      'Correctly analyze the cases D = 0 and D < 0',
      'When a < 0, multiply the inequality by −1 and reverse the sign',
      'Reduce domain questions and word problems to a quadratic inequality',
    ],
    prerequisites: [
      'Quadratic equations and the discriminant',
      'The graph of a quadratic function',
      'Intervals',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the parabola and its zeros',
        goal: 'Review the sign of a and the roots of a quadratic trinomial',
        keyPoints: ['a > 0 — opens upward', 'x² − 2x − 3 = 0 → −1 and 3'],
        exampleIdeas: ['x² − 5x + 6 = 0 → 2 and 3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'When is the ball high up?',
        goal: 'Show that a height condition leads to a quadratic inequality',
        keyPoints: ['h = −5t² + 20t', 'h > 15 → −5t² + 20t > 15'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Reading from the graph',
        goal: 'See the positive and negative parts on the graph of y = x² − 2x − 3',
        keyPoints: ['Above the x-axis: x < −1 or x > 3', 'Below the x-axis: −1 < x < 3'],
        exampleIdeas: ['x² − 2x − 3 < 0 → (−1, 3)'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The solution rule and its proof',
        goal: 'Prove the cases D > 0, D = 0, D < 0 for a > 0',
        keyPoints: [
          'a(x − x₁)(x − x₂): a sign analysis',
          'D > 0: "> 0" — outside, "< 0" — between the roots',
          'D = 0: a(x − x₀)² ≥ 0',
          'D < 0: the trinomial always has the sign of a',
        ],
        exampleIdeas: ['x² + 2x + 5 > 0 — all x'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'The solving algorithm',
        goal: 'Make a > 0, the roots, a sketch, the interval and the brackets',
        keyPoints: [
          'If a < 0, multiply by −1 and reverse the sign',
          'The roots',
          'A sketch',
          'Strict — ( ), non-strict — [ ]',
        ],
        exampleIdeas: ['−x² + 4x ≥ 0 → [0, 4]'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Simple → fractional roots → the ball problem → D = 0 → domain',
        keyPoints: [
          'x² − 7x + 10 ≤ 0',
          '2x² + x − 6 > 0',
          't² − 4t + 3 < 0',
          'x² − 6x + 9 > 0 and ≤ 0',
          'y = √(12 + x − x²)',
        ],
        exampleIdeas: [
          '[2, 5]',
          'x < −2 or x > 1.5',
          '1 < t < 3, 2 s',
          'x ≠ 3; x = 3',
          '[−3, 4], 8 integers',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Notation like "x < ±3", jumping to "no solutions" when D < 0, brackets',
        keyPoints: [
          'x² < 9 → −3 < x < 3',
          'x² > 4 → x < −2 or x > 2',
          'D < 0: everything or nothing',
        ],
        exampleIdeas: ['x² ≥ 16'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull quadratic inequalities together',
        keyPoints: [
          'Make a > 0, find the roots and sketch the parabola.',
          '"> 0" — outside the roots, "< 0" — between the roots.',
          'For D ≤ 0, read the answer from the graph.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The graph of $y = ax^2 + bx + c$ is a parabola: for $a > 0$ it opens upward, for $a < 0$ it opens downward. The points where the parabola crosses the $x$-axis are the roots of the equation $ax^2 + bx + c = 0$:
\[ x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}, \qquad D = b^2 - 4ac. \]
For example, $x^2 - 2x - 3 = 0$: $D = 4 + 12 = 16$, $\ x_1 = -1$, $\ x_2 = 3$. For $D > 0$ there are two points, for $D = 0$ there is one (the parabola touches the axis at its vertex), and for $D < 0$ there are none.`,
      steps: [
        {
          say: r`Hello! Today we'll learn to solve quadratic inequalities. We'll need two old friends: the parabola and the quadratic equation. The graph of a quadratic function is a parabola: if a is positive, it opens upward; if a is negative, it opens downward. The parabola crosses the x-axis at the roots of the quadratic equation.`,
          board: [
            { type: 'write', text: r`$y = ax^2 + bx + c$`, color: BLUE },
            { type: 'write', text: r`$a > 0$ — opens upward, $\ a < 0$ — downward` },
            {
              type: 'formula',
              latex: r`x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}, \quad D = b^2 - 4ac`,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`For example, x squared minus two x minus three. The discriminant is four plus twelve, sixteen. The roots are negative one and three. If the discriminant is positive, there are two points; if it's zero, there's one — the parabola touches the axis at its vertex; if it's negative, it doesn't cross the axis at all.`,
          board: [
            { type: 'write', text: r`$x^2 - 2x - 3 = 0$: $\ D = 16$` },
            { type: 'write', text: r`$x_1 = -1$, $\ x_2 = 3$`, color: GREEN },
            { type: 'write', text: r`$D > 0$ — $2$ points, $\ D = 0$ — $1$, $\ D < 0$ — none` },
          ],
        },
        {
          say: r`Let's check. Find the roots of the equation x squared minus five x plus six equals zero. You can find them quickly with Vieta's formulas.`,
          board: [{ type: 'write', text: r`$x^2 - 5x + 6 = 0$`, color: RED }],
          check: {
            question: r`The roots of $x^2 - 5x + 6 = 0$:`,
            choices: [r`$2$ and $3$`, r`$-2$ and $-3$`, r`$1$ and $6$`, r`$-1$ and $6$`],
            answerIndex: 0,
            explanation: r`$x_1 + x_2 = 5$, $\ x_1 x_2 = 6$: $\ 2$ and $3$. Check: $4 - 10 + 6 = 0$, $\ 9 - 15 + 6 = 0$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A ball is thrown upward; its height after $t$ seconds is $h = -5t^2 + 20t$ (meters). For how long is the ball higher than $15$ m?
\end{example}
The condition: $-5t^2 + 20t > 15$. In this inequality the unknown appears squared — it is a \textbf{quadratic inequality}: $ax^2 + bx + c > 0$ (or $<$, $\ge$, $\le$), $a \ne 0$. It can't be solved the way a linear inequality is.`,
      steps: [
        {
          say: r`Now a real-life problem. A ball was thrown upward; its height is negative five t squared plus twenty t meters. For how long does the ball fly higher than fifteen meters? Let's write the condition: negative five t squared plus twenty t is greater than fifteen.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The height of the ball', color: BLUE },
            { type: 'formula', latex: r`h = -5t^2 + 20t` },
            { type: 'formula', latex: r`-5t^2 + 20t > 15` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`In an inequality like this, the unknown appears squared — it's called a quadratic inequality. We can't solve it the way we solve a linear inequality, by "collecting the x's on one side". We need a new idea — and that idea is hidden in the parabola. We'll find the answer in the examples section.`,
          board: [
            { type: 'write', text: r`$ax^2 + bx + c > 0$ $(<,\ \ge,\ \le)$, $\ a \ne 0$` },
            {
              type: 'write',
              text: "The linear method doesn't work — the parabola will help",
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's draw the graph of $y = x^2 - 2x - 3$: its zeros are $-1$ and $3$, and its vertex is $(1, -4)$. Looking at the graph:
\begin{itemize}
\item the parabola is \emph{above} the $x$-axis ($y > 0$) when $x < -1$ or $x > 3$;
\item the parabola is \emph{below} the $x$-axis ($y < 0$) when $-1 < x < 3$;
\item $y = 0$ only at $x = -1$ and $x = 3$.
\end{itemize}
So $x^2 - 2x - 3 > 0 \iff x \in (-\infty, -1) \cup (3, +\infty)$, $\ x^2 - 2x - 3 < 0 \iff x \in (-1, 3)$.`,
      steps: [
        {
          say: r`Let's learn to read the answer from the graph. I'll draw the parabola y equals x squared minus two x minus three: its zeros are negative one and three, and its vertex is at the point one, negative four. The sign of the quadratic is whether the parabola is above or below the x-axis.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 2*x - 3', color: BLUE },
            { type: 'point', at: [-1, 0], label: '−1' },
            { type: 'point', at: [3, 0], label: '3' },
            { type: 'point', at: [1, -4], label: '(1, −4)' },
            { type: 'line', from: [-8, 0], to: [-1, 0], color: GREEN },
            { type: 'line', from: [3, 0], to: [8, 0], color: GREEN },
            { type: 'line', from: [-1, 0], to: [3, 0], color: RED },
          ],
        },
        {
          say: r`Look: to the left of negative one and to the right of three, the parabola is above the axis — there the quadratic is positive, I've marked it in green. Between negative one and three, the parabola is below the axis — the quadratic is negative, in red. That's the whole secret: the roots split the axis into pieces, and the parabola shows the sign on each piece.`,
          board: [
            { type: 'write', text: r`$y > 0$: $\ x < -1$ or $x > 3$`, color: GREEN },
            { type: 'write', text: r`$y < 0$: $\ -1 < x < 3$`, color: RED },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Now on your own. Looking at the graph, choose the solution of the inequality x squared minus two x minus three is less than zero. Pay attention to the brackets too: the inequality is strict.`,
          board: [{ type: 'write', text: r`$x^2 - 2x - 3 < 0$`, color: RED }],
          check: {
            question: r`The solution of the inequality $x^2 - 2x - 3 < 0$:`,
            choices: [
              r`$(-1, 3)$`,
              r`$(-\infty, -1) \cup (3, +\infty)$`,
              r`$(-3, 1)$`,
              r`$[-1, 3]$`,
            ],
            answerIndex: 0,
            explanation: r`The parabola is below the $x$-axis between the roots: $-1 < x < 3$. $\ [-1, 3]$ is wrong: at $x = -1$ and $x = 3$ the trinomial equals $0$, and $0 < 0$ is false.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}
Let $a > 0$.
\begin{enumerate}
\item $D > 0$, with roots $x_1 < x_2$. Then $ax^2 + bx + c > 0 \iff x < x_1$ or $x > x_2$; $\ ax^2 + bx + c < 0 \iff x_1 < x < x_2$.
\item $D = 0$, with root $x_0$. Then $ax^2 + bx + c = a(x - x_0)^2 \ge 0$: $\ \ > 0$ for all $x \ne x_0$, $\ < 0$ never.
\item $D < 0$. Then $ax^2 + bx + c > 0$ for all $x$.
\end{enumerate}
\end{theorem}
\begin{proof}
1) $ax^2 + bx + c = a(x - x_1)(x - x_2)$. For $x < x_1$ both factors are negative — the product is positive; for $x_1 < x < x_2$ the first factor is positive and the second negative — the product is negative; for $x > x_2$ both factors are positive. $a > 0$ does not change the sign.

3) Complete the square: $ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a}$. The first term is $\ge 0$, and the second, $-\frac{D}{4a}$, is $> 0$ (because $D < 0$, $a > 0$). The sum is positive.
\end{proof}`,
      steps: [
        {
          say: r`Now let's write our observation as a theorem and prove it. Let a be positive with two roots. We write the quadratic as a times x minus x one times x minus x two. Let's check the signs. To the left of x one, both factors are negative — the product is positive. Between the roots, one factor is negative — the product is negative. To the right of x two, both are positive.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`ax^2 + bx + c = a(x - x_1)(x - x_2)` },
            { type: 'line', from: [-7, -2], to: [7, -2] },
            { type: 'point', at: [-2, -2], label: 'x₁' },
            { type: 'point', at: [3, -2], label: 'x₂' },
            { type: 'point', at: [-5, -1], label: '(−)(−) = +' },
            { type: 'point', at: [0.5, -1], label: '(+)(−) = −' },
            { type: 'point', at: [5.5, -1], label: '(+)(+) = +' },
          ],
        },
        {
          say: r`So the rule is: if a is positive, "greater than zero" is outside the roots, and "less than zero" is between the roots. To remember it easily, picture the parabola: the branches are up, the middle is down.`,
          board: [
            { type: 'write', text: r`$a > 0$, $\ D > 0$:`, color: BLUE },
            { type: 'write', text: r`$> 0$: $\ x < x_1$ or $x > x_2$`, color: GREEN },
            { type: 'write', text: r`$< 0$: $\ x_1 < x < x_2$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`If the discriminant is zero, the quadratic is a times x minus x zero, squared — it's never negative, and it's zero at only one point. If the discriminant is negative, we complete the square: a square plus a positive number — always positive. On the graph: the parabola is entirely above the axis.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$D = 0$: $\ a(x - x_0)^2 \ge 0$`, color: BLUE },
            {
              type: 'formula',
              latex: r`D < 0:\ \ a\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a} > 0`,
            },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 + 2*x + 5', color: GREEN },
            { type: 'write', text: r`$y = x^2 + 2x + 5$: $\ D = -16 < 0$`, color: GREEN },
          ],
        },
        {
          say: r`Now you: solve the inequality x squared plus two x plus five is greater than zero. First compute the discriminant, then look at the graph.`,
          board: [{ type: 'write', text: r`$x^2 + 2x + 5 > 0$`, color: RED }],
          check: {
            question: r`The solution of the inequality $x^2 + 2x + 5 > 0$:`,
            choices: ['All real numbers', 'No solutions', r`$x > -1$`, r`$x \ne -1$`],
            answerIndex: 0,
            explanation: r`$D = 4 - 20 = -16 < 0$, $\ a = 1 > 0$: the parabola is entirely above the $x$-axis. Or: $x^2 + 2x + 5 = (x + 1)^2 + 4 \ge 4 > 0$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[solving a quadratic inequality]
\begin{enumerate}
\item Move all the terms to one side: $ax^2 + bx + c \vee 0$.
\item If $a < 0$, multiply both sides by $-1$ and \emph{reverse} the inequality sign.
\item Find the roots of $ax^2 + bx + c = 0$.
\item Sketch the parabola and choose the part you need.
\item For a strict inequality ($>$, $<$) the roots are not included — parentheses $( \ )$; for a non-strict one ($\ge$, $\le$) they are included — square brackets $[ \ ]$.
\end{enumerate}
\end{rule}
For example, $-x^2 + 4x \ge 0 \iff x^2 - 4x \le 0 \iff x(x - 4) \le 0 \iff 0 \le x \le 4$.`,
      steps: [
        {
          say: r`Now the algorithm. First — move everything to one side, so that zero is left on the right. Second — if a is negative, multiply by negative one and reverse the sign. Third — find the roots. Fourth — sketch the parabola. Fifth — the brackets: in a strict inequality the roots are not included, in a non-strict one they are.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The algorithm', color: BLUE },
            { type: 'write', text: r`1) $ax^2 + bx + c \vee 0$` },
            { type: 'write', text: r`2) $a < 0$ → $\cdot(-1)$, reverse the sign!`, color: RED },
            { type: 'write', text: '3) the roots, 4) a sketch' },
            { type: 'write', text: r`5) $>,\ <$ → $(\ )$; $\ \ge,\ \le$ → $[\ ]$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For example, negative x squared plus four x is greater than or equal to zero. a is negative — multiply by negative one: x squared minus four x is less than or equal to zero. The sign has reversed! The roots are zero and four. The parabola opens upward, and we need the part below the axis — between the roots. The inequality is non-strict, so the roots are included.`,
          board: [
            { type: 'write', text: r`$-x^2 + 4x \ge 0$ → $x^2 - 4x \le 0$`, color: BLUE },
            { type: 'write', text: r`$x(x - 4) = 0$: $\ x = 0$, $\ x = 4$` },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4*x', color: BLUE },
            { type: 'line', from: [0, 0], to: [4, 0], color: RED },
          ],
        },
        {
          say: r`Write the answer yourself: which interval, and with which brackets?`,
          board: [{ type: 'write', text: r`$-x^2 + 4x \ge 0$: the answer?`, color: RED }],
          check: {
            question: r`The solution of the inequality $-x^2 + 4x \ge 0$:`,
            choices: [r`$[0, 4]$`, r`$(0, 4)$`, r`$(-\infty, 0] \cup [4, +\infty)$`, r`$[-4, 0]$`],
            answerIndex: 0,
            explanation: r`$x^2 - 4x \le 0$: between the roots, including the endpoints — $[0, 4]$. Check: at $x = 2$, $-4 + 8 = 4 \ge 0$. $\ (-\infty, 0] \cup [4, +\infty)$ comes from forgetting to reverse the sign.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Solve $x^2 - 7x + 10 \le 0$.
\end{example}
\begin{solution}
The roots are $2$ and $5$, $a > 0$: $\ 2 \le x \le 5$, that is, $[2, 5]$.
\end{solution}
\begin{example}
Solve $2x^2 + x - 6 > 0$.
\end{example}
\begin{solution}
$D = 1 + 48 = 49$, $\ x_{1,2} = \frac{-1 \pm 7}{4}$: $\ x_1 = -2$, $\ x_2 = 1.5$. Answer: $(-\infty, -2) \cup (1.5, +\infty)$.
\end{solution}
\begin{example}
The ball from the beginning of the lesson: $-5t^2 + 20t > 15$.
\end{example}
\begin{solution}
Divide by $-5$ (the sign reverses): $t^2 - 4t < -3$, $\ t^2 - 4t + 3 < 0$. The roots are $1$ and $3$: $\ 1 < t < 3$. The ball is higher than $15$ m for $3 - 1 = 2$ seconds.
\end{solution}
\begin{example}
Solve a) $x^2 - 6x + 9 > 0$; b) $x^2 - 6x + 9 \le 0$.
\end{example}
\begin{solution}
$x^2 - 6x + 9 = (x - 3)^2$. a) $(x - 3)^2 > 0 \iff x \ne 3$. b) $(x - 3)^2 \le 0 \iff x = 3$.
\end{solution}
\begin{example}[exam level]
Find the domain of the function $y = \sqrt{12 + x - x^2}$. How many integers does it contain?
\end{example}
\begin{solution}
$12 + x - x^2 \ge 0 \iff x^2 - x - 12 \le 0$. The roots: $-3$ and $4$. The domain is $[-3, 4]$; the integers are $-3, -2, \ldots, 4$ — eight of them.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: x squared minus seven x plus ten is less than or equal to zero. The roots are two and five — by Vieta: their sum is seven, their product is ten. a is positive, "less than zero" means between the roots, non-strict means including the endpoints. The answer: the closed interval from two to five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $x^2 - 7x + 10 \le 0$`, color: BLUE },
            { type: 'write', text: r`$x_1 = 2$, $\ x_2 = 5$; $\ a > 0$` },
            { type: 'write', text: r`$x \in [2, 5]$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second: two x squared plus x minus six is greater than zero. The discriminant is one plus forty-eight, forty-nine. The roots: negative one plus or minus seven, over four. Find the roots, then decide which part of the parabola you need.`,
          board: [
            { type: 'write', text: r`2) $2x^2 + x - 6 > 0$`, color: BLUE },
            { type: 'formula', latex: r`D = 49, \quad x_{1,2} = \frac{-1 \pm 7}{4}` },
            { type: 'axes' },
            { type: 'plot', expr: '2*x^2 + x - 6', color: BLUE },
          ],
          check: {
            question: r`The solution of the inequality $2x^2 + x - 6 > 0$:`,
            choices: [
              r`$(-\infty, -2) \cup (1.5, +\infty)$`,
              r`$(-2, 1.5)$`,
              r`$(-\infty, -1.5) \cup (2, +\infty)$`,
              r`$(-1.5, 2)$`,
            ],
            answerIndex: 0,
            explanation: r`$x_1 = \frac{-8}{4} = -2$, $\ x_2 = \frac{6}{4} = 1.5$. $\ a > 0$, "$> 0$" means outside the roots. $\ -1.5$ and $2$ come from losing a sign in the formula.`,
          },
        },
        {
          say: r`The third is the ball from the beginning of the lesson. Divide by negative five — since we're dividing by a negative number, the sign reverses: t squared minus four t plus three is less than zero. The roots are one and three. The answer: between one and three seconds. So the ball flies higher than fifteen meters for two seconds!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $-5t^2 + 20t > 15$ $\ \mid \div (-5)$`, color: BLUE },
            { type: 'write', text: r`$t^2 - 4t + 3 < 0$ — the sign reversed!`, color: RED },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4*x + 3', color: BLUE },
            { type: 'line', from: [1, 0], to: [3, 0], color: GREEN },
            { type: 'write', text: r`$1 < t < 3$: $\ 2$ seconds`, color: GREEN },
          ],
        },
        {
          say: r`The fourth: the discriminant is zero. x squared minus six x plus nine is x minus three, squared. A square greater than zero — every number except three. A square less than or equal to zero — only x equals three, because a square is never negative. The fifth is exam level: the expression under the square root must not be negative.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $(x - 3)^2 > 0 \iff x \ne 3$`, color: BLUE },
            { type: 'write', text: r`$(x - 3)^2 \le 0 \iff x = 3$`, color: BLUE },
            { type: 'write', text: r`5) $y = \sqrt{12 + x - x^2}$`, color: BLUE },
            { type: 'write', text: r`$12 + x - x^2 \ge 0 \iff x^2 - x - 12 \le 0$` },
          ],
        },
        {
          say: r`Find the roots of x squared minus x minus twelve, write the domain and count the integers in it. Include the endpoints too!`,
          board: [{ type: 'write', text: r`$x^2 - x - 12 \le 0$: how many integers?`, color: RED }],
          check: {
            question: r`How many integers are in the domain of $y = \sqrt{12 + x - x^2}$?`,
            choices: ['$8$', '$7$', '$6$', '$9$'],
            answerIndex: 0,
            explanation: r`The roots are $-3$ and $4$ ($9 + 3 - 12 = 0$, $\ 16 - 4 - 12 = 0$): the domain is $[-3, 4]$. The integers: $-3, -2, -1, 0, 1, 2, 3, 4$ — eight of them.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
"$x^2 < 9 \Rightarrow x < \pm 3$" or "$x < 3$" is \emph{wrong}. $x^2 - 9 < 0$: the roots are $\pm 3$, and the answer is $-3 < x < 3$. Check: at $x = -5$, $25 < 9$ is false.
\end{remark}
\begin{remark}[mistake 2]
"$x^2 > 4 \Rightarrow x > 2$" is half an answer. $x < -2$ is also a solution: $(-3)^2 = 9 > 4$. Answer: $x < -2$ or $x > 2$.
\end{remark}
\begin{remark}[mistake 3]
Jumping to "$D < 0$, so there are no solutions". When $D < 0$, the trinomial always has the sign of $a$: $x^2 + x + 1 > 0$ — all $x$; $\ x^2 + x + 1 < 0$ — no solutions.
\end{remark}
\begin{remark}[mistake 4]
Not reversing the sign after multiplying by $-1$ when $a < 0$; including the roots in the answer of a strict inequality.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is writing "x is less than plus or minus three" when x squared is less than nine. That notation is meaningless! Negative five is less than three, but its square is twenty-five — greater than nine. The correct answer: between negative three and three. The second is saying only "x is greater than two" when x squared is greater than four. Negative three is a solution too!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 < 9$: $\ x < \pm 3$ ✗`, color: RED },
            { type: 'write', text: r`$x^2 < 9 \iff -3 < x < 3$ ✓`, color: GREEN },
            { type: 'write', text: r`$x^2 > 4$: $\ x > 2$ ✗ (half an answer)`, color: RED },
            { type: 'write', text: r`$x^2 > 4 \iff x < -2$ or $x > 2$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake is writing "no solutions" without thinking when the discriminant is negative. The answer depends on the sign: if the parabola is entirely above the axis, "greater than zero" means every number, and "less than zero" means nothing. The fourth is not reversing the sign when a is negative. Always sketch the parabola — it never lies.`,
          board: [
            {
              type: 'write',
              text: r`$D < 0$, $\ a > 0$: $\ > 0$ — all $x$; $\ < 0$ — none`,
              color: BLUE,
            },
            { type: 'write', text: r`$a < 0$: $\cdot(-1)$ and reverse the sign`, color: RED },
            { type: 'write', text: 'Always sketch the parabola!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's test ourselves. Choose the solution of the inequality x squared is greater than or equal to sixteen. Don't forget to check by plugging in a number.`,
          board: [{ type: 'write', text: r`$x^2 \ge 16$`, color: RED }],
          check: {
            question: r`The solution of the inequality $x^2 \ge 16$:`,
            choices: [
              r`$x \ge 4$`,
              r`$[-4, 4]$`,
              r`$(-\infty, -4] \cup [4, +\infty)$`,
              r`$x \ge \pm 4$`,
            ],
            answerIndex: 2,
            explanation: r`$x^2 - 16 \ge 0$: the roots are $\pm 4$, "$\ge 0$" means outside, including the endpoints. $\ x \ge 4$ is half an answer: at $x = -5$, $25 \ge 16$ as well.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Bring a quadratic inequality to the form $ax^2 + bx + c \vee 0$, $a > 0$ (if $a < 0$, multiply by $-1$ and reverse the sign).
\item $D > 0$: "$> 0$" — $x < x_1$ or $x > x_2$; "$< 0$" — $x_1 < x < x_2$.
\item $D = 0$: $a(x - x_0)^2$ — for "$> 0$", $x \ne x_0$; for "$\le 0$", $x = x_0$.
\item $D < 0$: the trinomial is always positive — "$> 0$" for all $x$, "$< 0$" has no solutions.
\item In a strict inequality the roots are not included; in a non-strict one they are.
\end{itemize}
\textbf{Next topics:} the interval method, rational inequalities, systems of inequalities.`,
      steps: [
        {
          say: r`Let's sum up. Solving a quadratic inequality means looking at a parabola. We make a positive, find the roots and sketch. "Greater than zero" is outside the roots, "less than zero" is between the roots. If the discriminant is zero or negative, we read the answer from the graph.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$a > 0$, $\ D > 0$:` },
            { type: 'write', text: r`$> 0$ — outside, $\ < 0$ — between`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$D \le 0$ — read it from the graph` },
          ],
        },
        {
          say: r`Quadratic inequalities come up all the time in domain questions, problems with parameters and physics problems. In the next lesson we'll study the interval method — it also solves higher-degree and rational inequalities. In the exercises, sketch the parabola every time. Good luck!`,
          board: [
            { type: 'write', text: 'Next: the interval method' },
            { type: 'write', text: 'Sketch the parabola — it never lies!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
