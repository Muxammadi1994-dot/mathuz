import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 9. The quadratic function, its graph, quadratic inequalities and non-linear systems — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s1',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'The quadratic function',
    objectives: [
      'Sketch the graph of a quadratic function — a parabola — using its vertex, axis and roots',
      r`Find the vertex of a parabola with the formula $x_0 = -\frac{b}{2a}$ and by completing the square`,
      'Find the maximum or minimum value of a quadratic function',
      'Solve quadratic inequalities using the parabola and the sign-chart method',
      'Find where a parabola and a straight line intersect by solving a system',
    ],
    prerequisites: [
      'Quadratic equations and the discriminant',
      'Vieta’s theorem',
      'Functions and their graphs',
      'Special products (expansion identities)',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: quadratic equations and $y = x^2$',
        goal: 'Refresh roots, the discriminant and the simplest parabola',
        keyPoints: [
          r`$D = b^2 - 4ac$, $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$`,
          '$y = x^2$ is a parabola',
        ],
        exampleIdeas: ['x²−5x+6=0 → 2 and 3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'A ball thrown upwards: its highest point and how long it stays in the air',
        keyPoints: ['$h(t) = 20t - 5t^2$', 'Maximum height?', 'When is it higher than 15 m?'],
        exampleIdeas: ['20 m, 1 < t < 3'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Shifting the parabola',
        goal: 'Compare graphs and notice that the vertex of $a(x - x_0)^2 + y_0$ is $(x_0, y_0)$',
        keyPoints: ['$y = x^2$', '$y = (x-2)^2$ — 2 to the right', '$y = (x-2)^2 - 1$ — 1 down'],
        exampleIdeas: ['vertex (2, −1)'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'The quadratic function and the vertex',
        goal: 'Definition, direction of opening, vertex formula (completing the square)',
        keyPoints: [
          r`$y = ax^2 + bx + c$, $a \ne 0$`,
          '$a > 0$ — opens upwards, $a < 0$ — opens downwards',
          r`$x_0 = -\frac{b}{2a}$, $y_0 = f(x_0)$`,
        ],
        exampleIdeas: ['x²−6x+5 → (3, −4)'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'How to sketch a parabola',
        goal: 'Vertex, axis of symmetry, roots, y-intercept — 4 steps',
        keyPoints: ['Vertex', 'Axis of symmetry $x = x_0$', 'Roots', 'The point $(0, c)$'],
        exampleIdeas: ['y = x² − 2x − 3'],
      },
      {
        id: 'inequalities',
        kind: 'example',
        title: 'Quadratic inequalities: the sign-chart method',
        goal: 'Read signs from the graph and follow the steps for solving an inequality',
        keyPoints: [
          'Roots → direction of opening → signs',
          'If $a < 0$, multiply by $-1$ and reverse the inequality sign',
          '$D < 0$ and a parameter',
        ],
        exampleIdeas: [
          'x²−2x−3<0 → (−1, 3)',
          'x²−5x+6≤0 → [2, 3]',
          '−x²+4x+5>0 → (−1, 5)',
          'x²+mx+9>0 for all x → −6<m<6',
        ],
      },
      {
        id: 'systems',
        kind: 'example',
        title: 'A parabola and a line: systems',
        goal: 'Solve a non-linear system graphically and algebraically, and finish the ball problem',
        keyPoints: ['Substitution', 'Symmetric system: Vieta', 'Answer to the ball problem'],
        exampleIdeas: [
          'y=x²−2x−3, y=x+1 → (−1, 0), (4, 5)',
          'x+y=7, x²+y²=25 → (3, 4), (4, 3)',
          'h max = 20, 1<t<3',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Fix mistakes with signs, endpoints and the vertex coordinates',
        keyPoints: [
          'The vertex of $(x - 3)^2$ is at $x = 3$, not at $-3$',
          'Forgetting to reverse the sign when $a < 0$',
          'Endpoints of strict and non-strict inequalities',
        ],
        exampleIdeas: ['y=(x+3)²−2 → (−3, −2)', '−x²+4x+5>0'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the key ideas together',
        keyPoints: [
          r`The graph of the quadratic function $y = ax^2 + bx + c$ is a parabola: for $a > 0$ it opens upwards, its vertex is at $x_0 = -\frac{b}{2a}$, and the vertex gives the minimum (or maximum) value.`,
          'A quadratic inequality is solved by finding the roots and using the direction the parabola opens — the sign-chart method.',
          'The intersection points of a parabola and a line are found by solving a non-linear system by substitution or with Vieta’s theorem.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The roots of a quadratic equation $ax^2 + bx + c = 0$ ($a \ne 0$) are found using the discriminant:
\[ D = b^2 - 4ac, \qquad x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}. \]
$D > 0$ — two roots, $D = 0$ — one root, $D < 0$ — no real roots.
\begin{example}
$x^2 - 5x + 6 = 0$: $D = 25 - 24 = 1$, $x_1 = 2$, $x_2 = 3$.
\end{example}
The simplest quadratic function is $y = x^2$. Its graph is a \textbf{parabola}: it is symmetric about the $y$-axis, and its lowest point (the vertex) is $(0, 0)$.`,
      steps: [
        {
          say: r`Hello! Today we're working with the most important function in Year 9 algebra — the quadratic function. First, let's remember: how did we solve a quadratic equation? That's right, with the discriminant.`,
          board: [
            { type: 'write', text: 'Quadratic equation', color: BLUE },
            {
              type: 'formula',
              latex: r`D = b^2 - 4ac, \quad x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}`,
            },
            { type: 'write', text: r`$x^2 - 5x + 6 = 0$: $D = 25 - 24 = 1$` },
            { type: 'write', text: r`$x_1 = 2$, $x_2 = 3$`, color: GREEN },
          ],
        },
        {
          say: r`Now think about $y = x^2$. Let's plot some points: at $x = \pm 1$, $y = 1$; at $x = \pm 2$, $y = 4$. Join them with a smooth curve and we get this shape — a parabola.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'point', at: [2, 4], label: '(2, 4)' },
            { type: 'point', at: [-2, 4], label: '(-2, 4)' },
          ],
        },
        {
          say: r`A quick question. Which property of this parabola can you see straight away on the board? Have a think and choose your answer.`,
          board: [],
          check: {
            question: r`Which statement about the parabola $y = x^2$ is true?`,
            choices: [
              'It is symmetric about the $y$-axis, with vertex $(0, 0)$',
              'It is symmetric about the $x$-axis',
              'Its maximum value is $0$',
            ],
            answerIndex: 0,
            explanation: r`$(-x)^2 = x^2$, so the graph is symmetric about the $y$-axis; the minimum value is $0$, at $x = 0$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A ball is thrown straight up from the ground. After $t$ seconds its height is $h(t) = 20t - 5t^2$ metres. 1) What is the greatest height the ball reaches? 2) For how long is the ball higher than $15$ m?
\end{example}
The first question is about the \emph{maximum value} of a function, and the second is about the \emph{quadratic inequality} $20t - 5t^2 > 15$. Solving a quadratic equation is not enough here — we need to understand the graph of the function.`,
      steps: [
        {
          say: r`Now a real-life problem. A ball is thrown straight up, and after $t$ seconds its height is $20t - 5t^2$ metres. What is the greatest height the ball reaches? And for how long is it higher than 15 metres?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The ball problem', color: BLUE },
            { type: 'formula', latex: r`h(t) = 20t - 5t^2` },
            { type: 'write', text: r`1) $h_{\max} = ?$` },
            { type: 'write', text: r`2) When is $h(t) > 15$?` },
          ],
        },
        {
          say: r`The first question is about the maximum value of a function. The second one isn't an equation — it's an inequality. To answer both, we need to know how a parabola is built. We'll definitely come back to this problem at the end of the lesson.`,
          board: [
            { type: 'write', text: 'Maximum value + inequality', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's compare the graphs of three functions:
\begin{itemize}
\item $y = x^2$ — vertex $(0, 0)$;
\item $y = (x - 2)^2$ — the same parabola shifted $2$ units to the \textbf{right}, vertex $(2, 0)$;
\item $y = (x - 2)^2 - 1$ — shifted another $1$ unit \textbf{down}, vertex $(2, -1)$.
\end{itemize}
In general, the graph of $y = a(x - x_0)^2 + y_0$ is the parabola $y = ax^2$ shifted $x_0$ units horizontally and $y_0$ units vertically; its vertex is the point $(x_0, y_0)$.`,
      steps: [
        {
          say: r`Let's do an experiment. Next to $y = x^2$ I'll draw $y = (x - 2)^2$. Look: exactly the same shape, just moved 2 units to the right. Why to the right? Because now the value zero is reached at $x = 2$.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: '(x - 2)^2', color: GREEN },
            { type: 'point', at: [2, 0], label: '(2, 0)' },
          ],
        },
        {
          say: r`Now let's subtract 1: $y = (x - 2)^2 - 1$. The graph moved 1 unit down, and the vertex is at $(2, -1)$. So the number inside the bracket shifts the parabola horizontally, and the number outside shifts it vertically.`,
          board: [
            { type: 'plot', expr: '(x - 2)^2 - 1', color: RED },
            { type: 'point', at: [2, -1], label: '(2, -1)' },
            {
              type: 'formula',
              latex: r`y = a(x - x_0)^2 + y_0 \Rightarrow \text{vertex } (x_0,\ y_0)`,
            },
          ],
        },
        {
          say: r`Now you try. If the bracket has a plus instead of a minus, which way does the parabola move? Be careful!`,
          board: [],
          check: {
            question: r`Where is the vertex of the parabola $y = (x + 1)^2 + 2$?`,
            choices: ['$(-1, 2)$', '$(1, 2)$', '$(2, -1)$', '$(-1, -2)$'],
            answerIndex: 0,
            explanation: r`$(x + 1)^2 = (x - (-1))^2$, so $x_0 = -1$, $y_0 = 2$: the vertex is $(-1, 2)$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
A function of the form $y = ax^2 + bx + c$ ($a \ne 0$) is called a \textbf{quadratic function}. Its graph is a \textbf{parabola}.
\end{definition}
\begin{theorem}
The vertex of the parabola is at $x_0 = -\frac{b}{2a}$, $y_0 = f(x_0)$. If $a > 0$, the parabola opens upwards and $y_0$ is the minimum value of the function; if $a < 0$, it opens downwards and $y_0$ is the maximum value.
\end{theorem}
\begin{proof}
Complete the square:
\[ ax^2 + bx + c = a\left(x^2 + \frac{b}{a}x\right) + c = a\left(x + \frac{b}{2a}\right)^2 + c - \frac{b^2}{4a}. \]
This has the form $a(x - x_0)^2 + y_0$, where $x_0 = -\frac{b}{2a}$. For $a > 0$, $a(x - x_0)^2 \ge 0$ and it equals zero only at $x = x_0$, so the minimum value is $y_0$.
\end{proof}
\begin{example}
$y = x^2 - 6x + 5$: $x_0 = \frac{6}{2} = 3$, $y_0 = 9 - 18 + 5 = -4$. Completed square: $y = (x - 3)^2 - 4$.
\end{example}`,
      steps: [
        {
          say: r`Now the definition. A function of the form $y = ax^2 + bx + c$, where $a$ is not zero, is called a quadratic function. Its graph is a parabola. If $a$ is positive, the parabola opens upwards; if it's negative, it opens downwards.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`y = ax^2 + bx + c, \quad a \ne 0` },
            { type: 'write', text: r`$a > 0$: opens ↑, vertex gives the minimum` },
            { type: 'write', text: r`$a < 0$: opens ↓, vertex gives the maximum` },
          ],
        },
        {
          say: r`How do we find the vertex? We complete the square — just like in our experiment, we bring it to the form $a(x - x_0)^2 + y_0$. Look, the bracket contains $x + \frac{b}{2a}$, so the x-coordinate of the vertex is $-\frac{b}{2a}$.`,
          board: [
            {
              type: 'formula',
              latex: r`ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 + c - \frac{b^2}{4a}`,
            },
            { type: 'formula', latex: r`x_0 = -\frac{b}{2a}, \quad y_0 = f(x_0)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Example: $y = x^2 - 6x + 5$. $x_0$ is minus $b$ divided by $2a$, that is 6 divided by 2 — which is 3. To find $y_0$, substitute 3 into the function: 9 minus 18 plus 5. You work it out!`,
          board: [
            { type: 'write', text: r`$y = x^2 - 6x + 5$`, color: BLUE },
            { type: 'write', text: r`$x_0 = -\frac{-6}{2\cdot 1} = 3$` },
            { type: 'write', text: r`$y_0 = 9 - 18 + 5 = ?$` },
          ],
          check: {
            question: r`What is the vertex of the parabola $y = x^2 - 6x + 5$?`,
            choices: ['$(3, -4)$', '$(-3, 32)$', '$(3, 4)$', '$(6, 5)$'],
            answerIndex: 0,
            explanation: r`$y_0 = 9 - 18 + 5 = -4$. Check: $y = (x - 3)^2 - 4$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[sketching a parabola]
\begin{enumerate}
\item Use the sign of $a$ to decide which way the parabola opens.
\item Find the vertex: $x_0 = -\frac{b}{2a}$, $y_0 = f(x_0)$; the axis of symmetry is the line $x = x_0$.
\item The $x$-intercepts are the roots of $ax^2 + bx + c = 0$ (if there are any).
\item The $y$-intercept is $(0, c)$; also mark the point symmetric to it.
\end{enumerate}
\end{rule}
\begin{example}
$y = x^2 - 2x - 3$. $a = 1 > 0$ — opens upwards. $x_0 = 1$, $y_0 = 1 - 2 - 3 = -4$. Roots: $x^2 - 2x - 3 = 0 \Rightarrow x_1 = -1$, $x_2 = 3$. $y$-intercept: $(0, -3)$, and the symmetric point is $(2, -3)$. Minimum value $-4$.
\end{example}`,
      steps: [
        {
          say: r`Now here's a plan for sketching any parabola — four steps. Example: $y = x^2 - 2x - 3$. Step one: $a = 1$ is positive, so it opens upwards. Step two: the vertex is $x_0 = 1$, $y_0 = 1 - 2 - 3 = -4$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = x^2 - 2x - 3$`, color: BLUE },
            { type: 'write', text: r`1) $a = 1 > 0$ → opens ↑` },
            { type: 'write', text: r`2) $x_0 = \frac{2}{2} = 1$, $y_0 = -4$` },
          ],
        },
        {
          say: r`Step three: the roots. By Vieta's theorem, the product is $-3$ and the sum is 2 — so they're $-1$ and 3. Step four: at $x = 0$, $y = -3$, so we have the point $(0, -3)$; by symmetry, $(2, -3)$ is on the graph too.`,
          board: [
            { type: 'write', text: r`3) $x_1 = -1$, $x_2 = 3$` },
            { type: 'write', text: r`4) $(0, -3)$ and $(2, -3)$` },
          ],
        },
        {
          say: r`Now let's mark the points and draw the parabola. Look, it's symmetric about the line $x = 1$. Its lowest point is the vertex, so the minimum value of the function is $-4$.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 2*x - 3', color: BLUE },
            { type: 'line', from: [1, -5], to: [1, 6], color: GREEN },
            { type: 'point', at: [1, -4], label: '(1, -4)' },
            { type: 'point', at: [-1, 0], label: '-1' },
            { type: 'point', at: [3, 0], label: '3' },
            { type: 'point', at: [0, -3], label: '(0, -3)' },
          ],
          check: {
            question: r`What is the minimum value of $y = x^2 - 2x - 3$?`,
            choices: ['$-4$', '$-3$', '$1$', 'there is no minimum value'],
            answerIndex: 0,
            explanation: r`$a > 0$, so the minimum is at the vertex: $y_0 = f(1) = -4$.`,
          },
        },
      ],
    },
    /* 6. inequalities */
    {
      materialLatex: r`\begin{rule}[the sign-chart method]
\begin{enumerate}
\item Find the roots of $ax^2 + bx + c = 0$.
\item If $a < 0$, multiply the inequality by $-1$ and \textbf{reverse the sign}.
\item Mark the roots on a number line: for $a > 0$ the quadratic is negative between the roots and positive outside them.
\end{enumerate}
\end{rule}
\begin{example}
$x^2 - 2x - 3 < 0$. The roots are $-1$ and $3$, and between them the parabola is below the $x$-axis. Answer: $x \in (-1, 3)$.
\end{example}
\begin{example}
$x^2 - 5x + 6 \le 0$. The roots are $2$ and $3$; the inequality is non-strict, so the endpoints are included: $x \in [2, 3]$.
\end{example}
\begin{example}
$-x^2 + 4x + 5 > 0 \iff x^2 - 4x - 5 < 0$. The roots are $-1$ and $5$: $x \in (-1, 5)$.
\end{example}
\begin{example}[exam level]
For which values of $m$ is $x^2 + mx + 9 > 0$ true for all $x$?
\end{example}
\begin{solution}
$a = 1 > 0$; for the parabola to lie entirely above the $x$-axis it must have no roots: $D = m^2 - 36 < 0$, that is $-6 < m < 6$.
\end{solution}`,
      steps: [
        {
          say: r`Now let's solve inequalities with the help of a parabola. $x^2 - 2x - 3 < 0$ asks: where is the graph below the $x$-axis? Look at the graph: only between the roots, that is between $-1$ and 3.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 2*x - 3', color: BLUE },
            { type: 'line', from: [-1, 0], to: [3, 0], color: RED },
            { type: 'point', at: [-1, 0], label: '-1' },
            { type: 'point', at: [3, 0], label: '3' },
            {
              type: 'write',
              text: r`1) $x^2 - 2x - 3 < 0 \Rightarrow x \in (-1,\ 3)$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Second example: $x^2 - 5x + 6 \le 0$. The roots are 2 and 3, it opens upwards, so the signs are plus, minus, plus. The inequality is non-strict — equality is allowed too — so the endpoints are included: square brackets.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $x^2 - 5x + 6 \le 0$`, color: BLUE },
            { type: 'write', text: r`$x_1 = 2$, $x_2 = 3$; signs: $+\ \ -\ \ +$` },
            { type: 'write', text: r`$x \in [2,\ 3]$`, color: GREEN },
          ],
        },
        {
          say: r`In the third one, $a$ is negative: $-x^2 + 4x + 5 > 0$. First we multiply both sides by $-1$, and we must reverse the sign. Now the roots are $-1$ and 5, and we need the interval where it's negative.`,
          board: [
            { type: 'write', text: r`3) $-x^2 + 4x + 5 > 0 \quad | \cdot (-1)$`, color: BLUE },
            { type: 'write', text: r`$x^2 - 4x - 5 < 0$` },
            { type: 'write', text: r`$x_1 = -1$, $x_2 = 5$ → $x \in (-1,\ 5)$`, color: GREEN },
          ],
          check: {
            question: r`What is the solution of $x^2 - x - 6 \ge 0$?`,
            choices: [
              r`$(-\infty, -2] \cup [3, +\infty)$`,
              '$[-2, 3]$',
              r`$(-\infty, -3] \cup [2, +\infty)$`,
              '$(-2, 3)$',
            ],
            answerIndex: 0,
            explanation: r`The roots are $-2$ and $3$, $a > 0$: the quadratic is positive outside the roots; the sign is non-strict, so the endpoints are included.`,
          },
        },
        {
          say: r`And an exam-level problem: for which values of $m$ is $x^2 + mx + 9$ positive everywhere? It opens upwards, so the parabola must not touch the $x$-axis at all — no roots, which means the discriminant is negative.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $x^2 + mx + 9 > 0$ for all $x$`, color: BLUE },
            { type: 'write', text: r`$D = m^2 - 36 < 0$` },
            { type: 'write', text: r`$m^2 < 36 \Rightarrow -6 < m < 6$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. systems */
    {
      materialLatex: r`A system in which at least one equation is of the second degree is called a \textbf{non-linear system}. Its solutions are the intersection points of the graphs.
\begin{example}
$\begin{cases} y = x^2 - 2x - 3 \\ y = x + 1 \end{cases}$
\end{example}
\begin{solution}
Substitute: $x^2 - 2x - 3 = x + 1 \Rightarrow x^2 - 3x - 4 = 0$, $x_1 = -1$, $x_2 = 4$. The corresponding values are $y = 0$ and $y = 5$. Answer: $(-1, 0)$, $(4, 5)$.
\end{solution}
\begin{example}
$\begin{cases} x + y = 7 \\ x^2 + y^2 = 25 \end{cases}$
\end{example}
\begin{solution}
$x^2 + y^2 = (x + y)^2 - 2xy$, so $25 = 49 - 2xy$, $xy = 12$. By Vieta's theorem, $x$ and $y$ are the roots of $t^2 - 7t + 12 = 0$: $3$ and $4$. Answer: $(3, 4)$ and $(4, 3)$.
\end{solution}
\begin{example}[the ball problem]
$h(t) = -5t^2 + 20t$: $t_0 = -\frac{20}{2\cdot(-5)} = 2$, $h_{\max} = h(2) = 20$ m. $-5t^2 + 20t > 15 \iff t^2 - 4t + 3 < 0 \iff 1 < t < 3$: the ball is higher than $15$ m for $2$ seconds.
\end{example}`,
      steps: [
        {
          say: r`Now the question: where do a parabola and a line intersect? Let's draw $y = x^2 - 2x - 3$ and $y = x + 1$ on the same axes. Look, you can see two intersection points.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 2*x - 3', color: BLUE },
            { type: 'plot', expr: 'x + 1', color: RED },
            { type: 'point', at: [-1, 0], label: '(-1, 0)' },
            { type: 'point', at: [4, 5], label: '(4, 5)' },
          ],
        },
        {
          say: r`The graph gives us an estimate, and algebra gives the exact answer. We set the two expressions for $y$ equal, move everything to one side, and get a quadratic equation. The roots are $-1$ and 4, and the matching $y$ values are 0 and 5.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 - 2x - 3 = x + 1$` },
            { type: 'write', text: r`$x^2 - 3x - 4 = 0$` },
            { type: 'write', text: r`$x_1 = -1,\ y_1 = 0$; $x_2 = 4,\ y_2 = 5$`, color: GREEN },
          ],
        },
        {
          say: r`A symmetric system: $x + y = 7$, $x^2 + y^2 = 25$. Here an identity helps: the sum of the squares equals the square of the sum minus $2xy$. That gives $xy = 12$, and then we use Vieta's theorem.`,
          board: [
            { type: 'write', text: r`$x^2 + y^2 = (x + y)^2 - 2xy$`, color: BLUE },
            { type: 'write', text: r`$25 = 49 - 2xy \Rightarrow xy = 12$` },
            { type: 'write', text: r`$t^2 - 7t + 12 = 0$: $t = 3$ or $t = 4$` },
          ],
          check: {
            question: r`What are all the solutions of the system $x + y = 7$, $x^2 + y^2 = 25$?`,
            choices: [
              '$(3, 4)$ and $(4, 3)$',
              'only $(3, 4)$',
              '$(5, 2)$',
              '$(-3, -4)$ and $(3, 4)$',
            ],
            answerIndex: 0,
            explanation: r`$x$ and $y$ are the numbers $3$ and $4$, but they can come in either order. Both pairs satisfy the equations.`,
          },
        },
        {
          say: r`Now back to the ball problem. $h(t) = -5t^2 + 20t$, $a$ is negative — it opens downwards, so the vertex is the highest point: $t_0 = 2$, $h = 20$ metres. Being higher than 15 metres is an inequality, and its solution is $1 < t < 3$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$t_0 = -\frac{20}{2\cdot(-5)} = 2$, $h_{\max} = 40 - 20 = 20$`,
              color: GREEN,
            },
            { type: 'write', text: r`$-5t^2 + 20t > 15 \quad | : (-5)$` },
            { type: 'write', text: r`$t^2 - 4t + 3 < 0 \Rightarrow 1 < t < 3$` },
            { type: 'write', text: 'The ball is above 15 m for 2 seconds', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Getting the sign of the vertex wrong: the vertex of $y = (x + 3)^2 - 2$ is $(-3, -2)$, not $(3, -2)$. The bracket contains $x - x_0$.
\end{remark}
\begin{remark}[Mistake 2]
Forgetting to reverse the inequality sign after multiplying by $-1$ when $a < 0$: $-x^2 + 4x + 5 > 0$ gives $x^2 - 4x - 5 < 0$, not $x^2 - 4x - 5 > 0$.
\end{remark}
\begin{remark}[Mistake 3]
Mixing up endpoints of strict ($<$, $>$) and non-strict ($\le$, $\ge$) inequalities: for a non-strict inequality the roots are included in the answer — square brackets.
\end{remark}
\begin{remark}[Mistake 4]
Losing the second solution of a symmetric system (with $x$ and $y$ swapped).
\end{remark}`,
      steps: [
        {
          say: r`Now for common mistakes. The first is the sign of the vertex. Many students write the vertex of $y = (x + 3)^2 - 2$ as $(3, -2)$. But the bracket must contain $x$ minus $x_0$: $x + 3 = x - (-3)$, so $x_0 = -3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = (x + 3)^2 - 2$: vertex $(3, -2)$ ✗`, color: RED },
            { type: 'write', text: r`$x + 3 = x - (-3)$ → vertex $(-3, -2)$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Mistake two: multiplying by a negative number and not reversing the sign. If you multiply $-x^2 + 4x + 5 > 0$ by $-1$ and keep the same sign, the answer comes out completely the wrong way round: everything outside $(-1, 5)$ instead of $(-1, 5)$ itself.`,
          board: [
            { type: 'write', text: r`$x^2 - 4x - 5 > 0$ ✗`, color: RED },
            { type: 'write', text: r`$x^2 - 4x - 5 < 0$ ✓ (sign reversed)`, color: GREEN },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Mistake three — endpoints. In a strict inequality the roots are not included; in a non-strict one they are. Let's check: write the correct answer to the inequality below.`,
          board: [{ type: 'write', text: r`$<, >$ → $( \ )$;  $\le, \ge$ → $[ \ ]$`, color: RED }],
          check: {
            question: r`What is the solution of $x^2 - 4 < 0$?`,
            choices: ['$(-2, 2)$', '$[-2, 2]$', r`$(-\infty, -2) \cup (2, +\infty)$`, '$x < 2$'],
            answerIndex: 0,
            explanation: r`The roots are $\pm 2$, $a > 0$: the quadratic is negative between them. The sign is strict, so the endpoints are not included.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item The graph of $y = ax^2 + bx + c$ ($a \ne 0$) is a parabola; for $a > 0$ it opens upwards, for $a < 0$ downwards.
\item Vertex: $x_0 = -\frac{b}{2a}$, $y_0 = f(x_0)$; this is the minimum (or maximum) value of the function.
\item Quadratic inequality: roots → direction of opening → signs; if $a < 0$, first multiply by $-1$.
\item Where a parabola and a line intersect — a non-linear system; use substitution or Vieta's theorem.
\end{itemize}
\textbf{Coming up next:} analysing functions, rational inequalities (the sign-chart method), and finding maximum and minimum values using the derivative.`,
      steps: [
        {
          say: r`Let's sum up. The graph of a quadratic function is a parabola, $a$ decides which way it opens, and the vertex is at $-\frac{b}{2a}$. We solve inequalities by looking at the parabola, and systems give us the points where graphs intersect.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`x_0 = -\frac{b}{2a}, \quad y_0 = f(x_0)` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Inequality: roots → opening → signs' },
            { type: 'write', text: 'System: intersection points of the graphs' },
          ],
        },
        {
          say: r`You'll need all this in the next topics — the sign-chart method, analysing functions and finding maximum values with the derivative. Now solve the homework problems, and in each one picture the parabola first. Good luck!`,
          board: [{ type: 'write', text: 'Next: sign charts, derivatives, optimisation' }],
        },
      ],
    },
  ],
};
