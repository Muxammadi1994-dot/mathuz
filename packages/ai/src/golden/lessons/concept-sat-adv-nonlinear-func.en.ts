import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 9. Concept lesson: the quadratic function and its graph (the parabola) — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s1',
  conceptId: 'sat-adv-nonlinear-func',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'The Quadratic Function and Its Graph',
    objectives: [
      'Explain that the graph of y = ax² + bx + c is a parabola and that the sign of a sets the direction it opens',
      'Derive the coordinates of the vertex by completing the square: x₀ = −b/(2a)',
      'Graph a parabola step by step (vertex, axis, y-intercept, zeros)',
      'Find the maximum/minimum value of the function, its range and intervals of increase and decrease',
      'Find a maximum value in real-life problems (a thrown ball)',
    ],
    prerequisites: [
      'The function y = x²',
      'Quadratic equations and the discriminant',
      'Completing the square',
      'The coordinate plane',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the parabola y = x²',
        goal: 'Review the properties of the graph of y = x²',
        keyPoints: ['Table: x = −2…2', 'Vertex (0, 0), symmetric about the y-axis', 'y ≥ 0'],
        exampleIdeas: ['(−3, 9) lies on the graph'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'How high will the ball fly?',
        goal: 'Show the need to find a maximum value',
        keyPoints: ['h(t) = 20t − 5t²', 'When is it highest? At what height?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Shifting the parabola',
        goal: 'Compare the graphs of y = x² + n, y = (x − m)², y = −x², y = 2x²',
        keyPoints: ['+n — up', '(x − m) — right', 'minus — reflection', '|a| > 1 — narrower'],
        exampleIdeas: ['y = (x + 1)² − 2: vertex (−1, −2)'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The quadratic function: definition and the vertex of the parabola',
        goal: 'Prove the vertex formula and the properties by completing the square',
        keyPoints: [
          'y = ax² + bx + c, a ≠ 0',
          'y = a(x − x₀)² + y₀',
          'x₀ = −b/(2a), y₀ = f(x₀)',
          'a > 0 — opens upward, a < 0 — downward',
        ],
        exampleIdeas: ['y = x² − 6x + 5 → (3, −4)'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'A plan for graphing a parabola',
        goal: 'Graph using a step-by-step plan',
        keyPoints: [
          'Direction of opening',
          'Vertex and axis',
          'y-intercept (0, c) and its symmetric point',
          'Zeros',
          'Drawing',
        ],
        exampleIdeas: ['y = x² − 4x + 3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'A parabola opening downward, a maximum value, the range, finding coefficients',
        keyPoints: [
          'y = −x² + 2x + 3',
          'Ball: h = 20t − 5t²',
          'y = 2x² − 8x + 5: range, increase/decrease',
          'y = x² + bx + c with vertex (3, −2)',
          'Signs of a, b, c from the graph',
        ],
        exampleIdeas: ['(1, 4)', '20 m, t = 2 s', '[−3, +∞)', 'c = 7', 'a < 0, b > 0, c > 0'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Mistakes with the vertex formula and with shifts',
        keyPoints: [
          'Losing the sign: x₀ = b/(2a)',
          'Shifting (x − 3)² to the left',
          'Errors when computing −x²',
        ],
        exampleIdeas: ['y = (x + 2)² − 5'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull together the main properties',
        keyPoints: [
          'The graph of y = ax² + bx + c is a parabola; it opens upward when a > 0 and downward when a < 0.',
          'Vertex: x₀ = −b/(2a), y₀ = f(x₀); axis of symmetry x = x₀.',
          'The maximum or minimum value is reached at the vertex of the parabola.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A table of values of $y = x^2$:
\begin{center}
\begin{tabular}{ccc}
$x$ & $\pm 1$ & $\pm 2$ \\
$y$ & $1$ & $4$
\end{tabular}
\end{center}
and at $x = 0$ we have $y = 0$. The graph is a \textbf{parabola}. Its properties:
\begin{itemize}
\item the vertex is the point $(0, 0)$, which gives the minimum value of the function;
\item the graph is symmetric about the $y$-axis: $(-x)^2 = x^2$;
\item for $x \le 0$ the function decreases, for $x \ge 0$ it increases; all its values satisfy $y \ge 0$.
\end{itemize}`,
      steps: [
        {
          say: r`Hello! Today we meet the most important function of grade 9 — the quadratic function. First let's recall the simplest quadratic function: y equals x squared. Let's make a table: at zero — zero, at plus or minus one — one, at plus or minus two — four.`,
          board: [
            { type: 'write', text: r`$y = x^2$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'point', at: [-2, 4], label: '(−2, 4)' },
            { type: 'point', at: [2, 4], label: '(2, 4)' },
          ],
        },
        {
          say: r`This curve is called a parabola. Look: it's symmetric about the y-axis, because minus x squared equals x squared. The lowest point — the vertex — is at the origin. On the left the function decreases, on the right it increases.`,
          board: [
            { type: 'write', text: r`Vertex $(0, 0)$, axis of symmetry — the $y$-axis` },
            { type: 'write', text: r`$x \le 0$: decreasing; $\ x \ge 0$: increasing` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check. Which of the following points lies on the graph of y equals x squared?`,
          board: [],
          check: {
            question: r`Which point lies on the graph of $y = x^2$?`,
            choices: [r`$(3, 6)$`, r`$(-3, -9)$`, r`$(-3, 9)$`, r`$(9, 3)$`],
            answerIndex: 2,
            explanation: r`$(-3)^2 = 9$, so the point $(-3, 9)$ lies on the graph.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A ball is thrown straight up from the ground. Its height (in meters) after $t$ seconds is approximately $h(t) = 20t - 5t^2$. When is the ball at its highest point, and what is that height?
\end{example}
Let's make a table: $h(1) = 15$, $h(2) = 20$, $h(3) = 15$. It looks like the maximum is reached at $t = 2$, but isn't the ball higher at $t = 1.9$ or $t = 2.1$? A guess is not a proof. We need a way to find the "vertex" of the graph of $y = ax^2 + bx + c$ exactly.`,
      steps: [
        {
          say: r`Now a real-life question. We threw a ball straight up. Its height depends on time: h equals twenty t minus five t squared. When will the ball be highest, and how high?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A thrown ball', color: BLUE },
            { type: 'formula', latex: r`h(t) = 20t - 5t^2` },
            { type: 'write', text: r`$h(1) = 15$, $\ h(2) = 20$, $\ h(3) = 15$` },
          ],
        },
        {
          say: r`Looking at the table, you might guess that the ball is highest at the second second. But maybe it's higher at one point nine or two point one? A guess is not a proof. Today we'll learn to find the vertex of such a function exactly.`,
          board: [
            { type: 'write', text: 'Where is the maximum? Exactly!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's change the parabola $y = x^2$:
\begin{itemize}
\item $y = x^2 + n$ — the parabola shifts $n$ units \textbf{up} (down if $n < 0$);
\item $y = (x - m)^2$ — the parabola shifts $m$ units \textbf{to the right} (to the left if $m < 0$), vertex $(m, 0)$;
\item $y = -x^2$ — the parabola is reflected in the $x$-axis and opens downward;
\item $y = 2x^2$ — the parabola gets "narrower", $y = \frac{1}{2}x^2$ — "wider".
\end{itemize}
So the graph of $y = a(x - m)^2 + n$ is a parabola with vertex at $(m, n)$.`,
      steps: [
        {
          say: r`Let's move the parabola around. If we add two to x squared, every point rises two units. If we put x minus three in place of x, the parabola shifts three units to the right. Careful: minus three, but to the right! Because the bracket becomes zero at three.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: GRAY },
            { type: 'plot', expr: 'x^2 + 2', color: BLUE },
            { type: 'plot', expr: '(x - 3)^2', color: RED },
            { type: 'write', text: r`$y = x^2 + 2$ — up 2`, color: BLUE },
            { type: 'write', text: r`$y = (x - 3)^2$ — right 3`, color: RED },
          ],
        },
        {
          say: r`Now the effect of the coefficient a. Minus x squared — the parabola flips over and opens downward. Two x squared — every value is doubled, so the parabola gets narrower. So the sign of a sets the direction, and its absolute value sets the width.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: GRAY },
            { type: 'plot', expr: '-x^2', color: RED },
            { type: 'plot', expr: '2*x^2', color: BLUE },
            { type: 'write', text: r`$y = -x^2$ — down, $\ y = 2x^2$ — narrower` },
            { type: 'write', text: r`$y = a(x - m)^2 + n$: vertex $(m, n)$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now you: y equals the square of x plus one, minus two. Where is the vertex of this parabola? Look at which x makes the bracket zero, and at the number added afterwards.`,
          board: [{ type: 'write', text: r`$y = (x + 1)^2 - 2$: vertex?`, color: RED }],
          check: {
            question: r`The vertex of the parabola $y = (x + 1)^2 - 2$:`,
            choices: [r`$(1, -2)$`, r`$(-1, -2)$`, r`$(-1, 2)$`, r`$(1, 2)$`],
            answerIndex: 1,
            explanation: r`When $x + 1 = 0$, we have $x = -1$, $y = -2$: the parabola is shifted $1$ unit left and $2$ units down.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
A function of the form $y = ax^2 + bx + c$, where $a$, $b$, $c$ are numbers and $a \ne 0$, is called a \textbf{quadratic function}.
\end{definition}
\begin{theorem}
The graph of a quadratic function is a parabola with vertex at $(x_0, y_0)$, where
\[ x_0 = -\frac{b}{2a}, \qquad y_0 = f(x_0) = -\frac{D}{4a}, \quad D = b^2 - 4ac. \]
If $a > 0$, it opens upward; if $a < 0$, downward; the axis of symmetry is the line $x = x_0$.
\end{theorem}
\begin{proof}
Complete the square:
\begin{align*}
ax^2 + bx + c &= a\left(x^2 + \frac{b}{a}x\right) + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a} + c \\
&= a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}.
\end{align*}
So $y = a(x - x_0)^2 + y_0$ — this is the parabola $y = ax^2$ shifted so that its vertex lands at $(x_0, y_0)$.
\end{proof}
In particular, if $a > 0$ the minimum value of the function is $y_0$ (at $x = x_0$), and if $a < 0$ the maximum value is $y_0$.`,
      steps: [
        {
          say: r`Now the exact definition. y equals a x squared plus b x plus c, where a is not zero, is a quadratic function. The main question: what does its graph look like? The answer: it's also a parabola, just shifted. Let's prove it.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Quadratic function', color: BLUE },
            { type: 'formula', latex: r`y = ax^2 + bx + c, \quad a \ne 0` },
          ],
        },
        {
          say: r`A shifted parabola has the form: a times the square of x minus m, plus n. Let's bring the general expression to this form: factor out a and complete the square. As a result we get x naught equals minus b over two a.`,
          board: [
            {
              type: 'formula',
              latex: r`ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}`,
            },
            { type: 'formula', latex: r`y = a(x - x_0)^2 + y_0` },
            { type: 'formula', latex: r`x_0 = -\frac{b}{2a}, \qquad y_0 = f(x_0)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`So the graph is a parabola with vertex at the point x naught, y naught. If a is positive, it opens upward, and the vertex gives the minimum value. If a is negative, it opens downward, and the vertex gives the maximum value. To find y naught you don't need to memorize a formula — just substitute x naught into the function.`,
          board: [
            {
              type: 'write',
              text: r`$a > 0$: opens ↑, minimum at the vertex`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$a < 0$: opens ↓, maximum at the vertex`,
              color: RED,
            },
            { type: 'write', text: r`Axis of symmetry: $x = x_0$` },
          ],
        },
        {
          say: r`Let's check. y equals x squared minus six x plus five. Find the coordinates of the vertex of the parabola: first x naught, then substitute it into the function.`,
          board: [{ type: 'write', text: r`$y = x^2 - 6x + 5$: vertex?`, color: RED }],
          check: {
            question: r`The vertex of the parabola $y = x^2 - 6x + 5$:`,
            choices: [r`$(-3, 32)$`, r`$(3, -4)$`, r`$(3, 5)$`, r`$(6, 5)$`],
            answerIndex: 1,
            explanation: r`$x_0 = -\frac{-6}{2} = 3$, $y_0 = 9 - 18 + 5 = -4$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[a plan for graphing a parabola]
\begin{enumerate}
\item Use the sign of $a$ to decide which way it opens.
\item Find the vertex: $x_0 = -\frac{b}{2a}$, $y_0 = f(x_0)$; draw the axis of symmetry $x = x_0$.
\item The $y$-intercept: $(0, c)$; the point symmetric to it about the axis: $(2x_0, c)$.
\item The $x$-intercepts (zeros): the roots of $ax^2 + bx + c = 0$ (if $D \ge 0$).
\item Join the points with a smooth curve.
\end{enumerate}
\end{rule}
\begin{example}
$y = x^2 - 4x + 3$: $a = 1 > 0$; $x_0 = 2$, $y_0 = 4 - 8 + 3 = -1$; $(0, 3)$ and $(4, 3)$; zeros $x = 1$, $x = 3$.
\end{example}`,
      steps: [
        {
          say: r`Now a plan for graphing a parabola. Direction, vertex, axis of symmetry, y-intercept and zeros. Example: y equals x squared minus four x plus three. a is one, positive, so it opens upward. x naught is two, y naught is four minus eight plus three, that is, minus one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = x^2 - 4x + 3$`, color: BLUE },
            { type: 'write', text: r`1) $a = 1 > 0$ — opens upward` },
            { type: 'write', text: r`2) $x_0 = 2$, $\ y_0 = 4 - 8 + 3 = -1$` },
            { type: 'write', text: r`3) $(0, 3)$ and its mirror point $(4, 3)$` },
          ],
        },
        {
          say: r`The constant term is three — so the parabola crosses the y-axis at the point zero, three. The axis of symmetry is x equals two, so the point four, three is also on the graph. Now we plot all the points and join them with a smooth curve.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'line', from: [2, -2], to: [2, 6], color: GRAY },
            { type: 'plot', expr: 'x^2 - 4*x + 3', color: BLUE },
            { type: 'point', at: [2, -1], label: '(2, −1)' },
            { type: 'point', at: [0, 3], label: '(0, 3)' },
            { type: 'point', at: [4, 3], label: '(4, 3)' },
            { type: 'write', text: r`Axis: $x = 2$`, color: GRAY },
          ],
        },
        {
          say: r`The fourth step of the plan is the zeros, that is, the points where the parabola crosses the x-axis. Which points are they? Read them off the graph or solve the equation.`,
          board: [{ type: 'write', text: r`4) $x^2 - 4x + 3 = 0$`, color: RED }],
          check: {
            question: r`The zeros of $y = x^2 - 4x + 3$:`,
            choices: [r`$-1$ and $-3$`, r`$1$ and $3$`, r`$2$ and $-1$`, r`$0$ and $3$`],
            answerIndex: 1,
            explanation: r`By Vieta's formulas $x_1 + x_2 = 4$, $x_1x_2 = 3$: $x = 1$ and $x = 3$. They are symmetric about $x_0 = 2$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Graph $y = -x^2 + 2x + 3$.
\end{example}
\begin{solution}
$a = -1 < 0$ — opens downward. $x_0 = -\frac{2}{2 \cdot (-1)} = 1$, $y_0 = -1 + 2 + 3 = 4$. Points $(0, 3)$ and $(2, 3)$. Zeros: $x^2 - 2x - 3 = 0$, $x = -1$, $x = 3$. The maximum value is $4$.
\end{solution}
\begin{example}[the ball]
Find the maximum value of $h(t) = 20t - 5t^2$.
\end{example}
\begin{solution}
$a = -5 < 0$. $t_0 = -\frac{20}{2 \cdot (-5)} = 2$ s, $h(2) = 40 - 20 = 20$ m. At $t = 2$ s the ball is at its highest point — at a height of $20$ m.
\end{solution}
\begin{example}
Find the range and the intervals of increase and decrease of $y = 2x^2 - 8x + 5$.
\end{example}
\begin{solution}
$x_0 = \frac{8}{4} = 2$, $y_0 = 8 - 16 + 5 = -3$, $a > 0$. The range is $[-3, +\infty)$; the function decreases on $(-\infty, 2]$ and increases on $[2, +\infty)$.
\end{solution}
\begin{example}[exam level]
The vertex of the parabola $y = x^2 + bx + c$ is at $(3, -2)$. Find $b$ and $c$.
\end{example}
\begin{solution}
$y = (x - 3)^2 - 2 = x^2 - 6x + 7$: $b = -6$, $c = 7$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is a parabola opening downward: y equals minus x squared plus two x plus three. a is minus one. x naught is minus two over minus two, that is, one. y naught is minus one plus two plus three, four. The zeros are minus one and three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $y = -x^2 + 2x + 3$, $\ a < 0$`, color: BLUE },
            { type: 'write', text: r`$x_0 = 1$, $\ y_0 = 4$; zeros $-1$ and $3$` },
            { type: 'axes' },
            { type: 'plot', expr: '-x^2 + 2*x + 3', color: RED },
            { type: 'point', at: [1, 4], label: '(1, 4)' },
            { type: 'point', at: [0, 3], label: '(0, 3)' },
            { type: 'point', at: [-1, 0], label: '−1' },
            { type: 'point', at: [3, 0], label: '3' },
          ],
        },
        {
          say: r`The second is the ball from the beginning of the lesson. h equals minus five t squared plus twenty t. a is negative, so the vertex gives the maximum value. t naught is minus twenty over minus ten, that is, two seconds. The height is forty minus twenty, twenty meters. Now we know it exactly!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`2) $h(t) = -5t^2 + 20t$, $\ a = -5 < 0$`,
              color: BLUE,
            },
            { type: 'write', text: r`$t_0 = -\frac{20}{2 \cdot (-5)} = 2$ s` },
            { type: 'write', text: r`$h_{\max} = h(2) = 40 - 20 = 20$ m`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`A bonus question: when will the ball fall back to the ground? That's the moment the height becomes zero. Remember that the parabola is symmetric!`,
          board: [{ type: 'write', text: r`$20t - 5t^2 = 0$, $\ t > 0$`, color: RED }],
          check: {
            question: r`After how many seconds will the ball hit the ground?`,
            choices: [r`$2$ s`, r`$4$ s`, r`$5$ s`, r`$20$ s`],
            answerIndex: 1,
            explanation: r`$5t(4 - t) = 0$: $t = 0$ (the moment of the throw) or $t = 4$ s. This is symmetric about $t_0 = 2$.`,
          },
        },
        {
          say: r`The third: y equals two x squared minus eight x plus five. The vertex is two, minus three. a is positive, so the minimum value is minus three. The range is from minus three to plus infinity. To the left of the vertex the function decreases, to the right it increases.`,
          board: [
            {
              type: 'write',
              text: r`3) $y = 2x^2 - 8x + 5$: $\ x_0 = 2$, $\ y_0 = -3$`,
              color: BLUE,
            },
            { type: 'write', text: r`Range: $[-3, +\infty)$`, color: GREEN },
            { type: 'write', text: r`$(-\infty, 2]$ — decreasing, $[2, +\infty)$ — increasing` },
          ],
        },
        {
          say: r`The fourth is exam level. The vertex of the parabola y equals x squared plus b x plus c is at the point three, minus two. Find b and c. The shortest way: write the parabola in vertex form and expand.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) Vertex $(3, -2)$, $\ a = 1$`, color: BLUE },
            { type: 'write', text: r`$y = (x - 3)^2 - 2 = x^2 - 6x + 9 - 2$` },
          ],
          check: {
            question: r`What is $c$ if the vertex of the parabola $y = x^2 + bx + c$ is the point $(3, -2)$?`,
            choices: ['$-2$', '$9$', '$7$', '$11$'],
            answerIndex: 2,
            explanation: r`$y = x^2 - 6x + 7$: $b = -6$, $c = 7$. Check: $f(3) = 9 - 18 + 7 = -2$.`,
          },
        },
        {
          say: r`And the last one — finding the signs of the coefficients from the graph. Look at the parabola from the first example: it opens downward — a is negative. It crosses the y-axis at a positive point — c is positive. The vertex is on the right, so minus b over two a is positive, and since a is negative, b is positive.`,
          board: [
            { type: 'write', text: '5) Signs from the graph', color: BLUE },
            {
              type: 'write',
              text: r`Opens ↓ $\Rightarrow a < 0$; $\ (0, c)$ above the axis $\Rightarrow c > 0$`,
            },
            {
              type: 'write',
              text: r`$x_0 = -\frac{b}{2a} > 0$, $a < 0 \Rightarrow b > 0$`,
              color: GREEN,
            },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Losing the minus in the vertex formula: for $y = x^2 - 6x + 5$, writing "$x_0 = \frac{-6}{2} = -3$" is \emph{wrong}. $x_0 = -\frac{b}{2a} = -\frac{-6}{2} = 3$.
\end{remark}
\begin{remark}[mistake 2]
Shifting $y = (x - 3)^2$ to the left. The vertex is where $x - 3 = 0$, that is, at $x = 3$ — the parabola shifts \textbf{to the right}. And $y = (x + 2)^2$ shifts to the left.
\end{remark}
\begin{remark}[mistake 3]
An error computing $-x^2$: for $y = -x^2 + 2x + 3$ at $x = 1$, computing "$1 + 2 + 3 = 6$" is \emph{wrong}. $-x^2 = -(1^2) = -1$, $y = -1 + 2 + 3 = 4$. And for a negative $x$: $-(-2)^2 = -4$, not $+4$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is the minus in the vertex formula. x naught is minus b over two a. If b is minus six, then minus minus six is plus six, and x naught equals three. Many people write minus three and draw the parabola in a completely different place.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = x^2 - 6x + 5$: $\ x_0 = -3$ ✗`, color: RED },
            { type: 'write', text: r`$x_0 = -\frac{-6}{2} = 3$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake is the direction of the shift. The square of x minus three — the parabola shifts to the right, because the vertex is at x equals three. The third mistake is computing minus x squared: first square, then put the minus. Here, minus one squared gives minus one, not plus one.`,
          board: [
            { type: 'write', text: r`$(x - 3)^2$: right 3 ✓, left ✗`, color: RED },
            { type: 'write', text: r`$-x^2$ at $x = 1$: $-1$ ✓, $+1$ ✗`, color: RED },
            { type: 'write', text: r`$-(-2)^2 = -4$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's test ourselves. y equals the square of x plus two, minus five. Where is the vertex of the parabola? Pay attention to the direction of the shift!`,
          board: [{ type: 'write', text: r`$y = (x + 2)^2 - 5$: vertex?`, color: RED }],
          check: {
            question: r`The vertex of the parabola $y = (x + 2)^2 - 5$:`,
            choices: [r`$(2, -5)$`, r`$(-2, 5)$`, r`$(2, 5)$`, r`$(-2, -5)$`],
            answerIndex: 3,
            explanation: r`When $x + 2 = 0$, we have $x = -2$, $y = -5$: the parabola is shifted $2$ units left and $5$ units down.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item The graph of $y = ax^2 + bx + c$ ($a \ne 0$) is a parabola.
\item $a > 0$: opens upward, minimum at the vertex; $a < 0$: opens downward, maximum at the vertex.
\item Vertex: $x_0 = -\frac{b}{2a}$, $y_0 = f(x_0)$; axis of symmetry $x = x_0$.
\item The $y$-intercept is $(0, c)$; the $x$-intercepts are the roots of $ax^2 + bx + c = 0$.
\item $y = a(x - m)^2 + n$: vertex $(m, n)$.
\end{itemize}
\textbf{Next topics:} quadratic inequalities (using the parabola), the interval method, properties of functions, and in grade 11 — finding maximum and minimum values with the derivative.`,
      steps: [
        {
          say: r`Let's sum up. The graph of a quadratic function is a parabola. The sign of a sets the direction it opens. The vertex: x naught equals minus b over two a, and y naught is the value of the function at that point. The maximum or minimum value is reached exactly at the vertex.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`y = ax^2 + bx + c = a(x - x_0)^2 + y_0` },
            { type: 'formula', latex: r`x_0 = -\frac{b}{2a}, \quad y_0 = f(x_0)` },
            { type: 'write', text: r`$a > 0$: ↑ min; $\ a < 0$: ↓ max` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Next lesson we'll use the parabola to solve quadratic inequalities — the graph will show us where the function is positive and where it's negative. In the exercises, graph each parabola following the plan. Good luck!`,
          board: [
            { type: 'write', text: 'Next: quadratic inequalities' },
            { type: 'formula', latex: r`x^2 - 4x + 3 < 0 \iff 1 < x < 3` },
          ],
        },
      ],
    },
  ],
};
