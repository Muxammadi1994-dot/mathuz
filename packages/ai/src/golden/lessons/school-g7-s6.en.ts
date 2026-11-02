import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 7. The idea of a function, its graph and direct proportion y = kx — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s6',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'Functions and their graphs. Direct proportion y = kx',
    objectives: [
      'Define a function as a rule that assigns exactly one y to each x',
      'Calculate f(a) and find x from the equation f(x) = a',
      'Check whether a point lies on a graph and draw a graph from a table of values',
      'Draw the graph of y = kx and explain what the sign and size of k mean',
      'Find k from a point the graph passes through',
    ],
    prerequisites: [
      'The coordinate plane',
      'Directly proportional quantities',
      'Evaluating expressions, linear equations',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: coordinates and proportion',
        goal: 'Refresh plotting a point from its coordinates and direct proportion',
        keyPoints: ['(x, y): x first, then y', 'Direct proportion: y/x stays the same'],
        exampleIdeas: ['(2, 3), (−3, 1)', '5 notebooks — 15 000 sum, 8 notebooks — 24 000 sum'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this? The cyclist',
        goal: 'A real-life situation where one quantity depends on another',
        keyPoints: [
          's = 12t: one s for each t',
          'A table, a formula and a graph — one relationship',
        ],
        exampleIdeas: ['t = 1, 2, 3 → s = 12, 24, 36'],
      },
      {
        id: 'function',
        kind: 'define',
        title: 'What is a function?',
        goal: 'Function, input, the notation f(x), domain and range',
        keyPoints: [
          'Each x is matched with exactly one y',
          'x is the input (argument), y = f(x) is the value of the function',
          'Domain and range',
          'Given by a formula, a table or a graph',
        ],
        exampleIdeas: ['f(x) = 3x − 4: f(2) = 2, f(−1) = −7', 'f(x) = 11 → x = 5'],
      },
      {
        id: 'graph',
        kind: 'define',
        title: 'The graph of a function',
        goal: 'Understand a graph as the set of points (x, f(x))',
        keyPoints: [
          'The graph is all the points (x, f(x))',
          '(a, b) is on the graph ⇔ f(a) = b',
          'We make a table and plot the points',
        ],
        exampleIdeas: [
          'y = 3x − 4: (0, −4), (1, −1), (2, 2)',
          '(3, 5) lies on it, (1, 1) does not',
        ],
      },
      {
        id: 'direct',
        kind: 'discover',
        title: 'y = kx: direct proportion',
        goal: 'Draw several graphs of y = kx so that students notice the role of k themselves',
        keyPoints: [
          'The graph is a straight line through the origin',
          'k > 0: quadrants I and III, increasing',
          'k < 0: quadrants II and IV, decreasing',
          'Larger |k| — steeper line',
        ],
        exampleIdeas: ['y = x, y = 2x, y = 0.5x', 'y = −x, y = −3x'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Finding k and drawing the graph',
        goal: 'k = b/a from a point; one point is enough for the graph',
        keyPoints: ['k = y/x', 'Graph: (0, 0) and one more point', 'y₁/x₁ = y₂/x₂ = k'],
        exampleIdeas: ['(4, −10) → k = −2.5, at x = 6 y = −15'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: value → input → rebuilding a linear function → k → area',
        keyPoints: [
          'Calculating f(−2)',
          'Finding x from f(x) = 1',
          'f(1) = 2, f(3) = 8 → rebuild the formula',
          'The graph of y = kx passes through (−2, 6)',
          'The area of the triangle bounded by y = 2x, the x-axis and x = 3',
        ],
        exampleIdeas: [
          'x² − 3x, x = −2 → 10',
          '−2x + 7 = 1 → 3',
          'f(x) = 3x − 1',
          'k = −3',
          'A = 9',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Substituting a negative number without brackets',
          'Calculating k as x/y',
          'Calling y = kx + b (b ≠ 0) a direct proportion too',
          'Mixing up f(a) and f(x) = a',
        ],
        exampleIdeas: [
          '(−2)² = 4, −2² = −4',
          '(4, −10): k = −2.5, not −0.4',
          'y = 2x + 1 does not pass through (0, 0)',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the key ideas together and link them to the next topics',
        keyPoints: [
          'A function assigns exactly one y = f(x) to each x; its graph is made of all the points (x, f(x)), and (a, b) lies on the graph only when f(a) = b.',
          'y = kx (k ≠ 0) is direct proportion: its graph is a straight line through the origin, in quadrants I and III when k > 0 and in II and IV when k < 0.',
          'If the graph passes through (a, b), then k = b/a; the larger |k| is, the steeper the line.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`On the coordinate plane every point is given by a pair $(x, y)$: first the $x$-coordinate, then the $y$-coordinate. For example, to get to the point $(2, 3)$ we go $2$ units right and $3$ units up.

Two quantities are \textbf{directly proportional} if, when one is multiplied by some number, the other is multiplied by the same number; then $\frac{y}{x} = k$ stays the same, that is, $y = kx$.
\begin{example}
$5$ notebooks cost $15\,000$ sum. How much do $8$ notebooks cost?
\end{example}
\begin{solution}
One notebook costs $15\,000 \div 5 = 3000$ sum, so $8$ notebooks cost $3000\cdot 8 = 24\,000$ sum. Here cost $= 3000\cdot n$.
\end{solution}`,
      steps: [
        {
          say: r`Hello! Today we're meeting one of the most important ideas in mathematics — the function. First, let's recall the coordinate plane. The point $(2, 3)$: two units right, three units up. And $(-3, 1)$ is three units left and one unit up.`,
          board: [
            { type: 'write', text: 'The coordinate plane', color: BLUE },
            { type: 'axes' },
            { type: 'point', at: [2, 3], label: 'A(2, 3)' },
            { type: 'point', at: [-3, 1], label: 'B(−3, 1)' },
          ],
        },
        {
          say: r`Let's also recall direct proportion: five notebooks cost fifteen thousand sum. One notebook costs three thousand, so the cost is three thousand times the number of notebooks. How much do eight notebooks cost?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$5$ notebooks — $15\,000$ sum`, color: BLUE },
            { type: 'write', text: r`$1$ notebook — $3000$ sum` },
            { type: 'write', text: r`$8$ notebooks — $\ ?$`, color: RED },
          ],
          check: {
            question: r`If $5$ notebooks cost $15\,000$ sum, how much do $8$ notebooks cost?`,
            choices: [r`$24\,000$`, r`$18\,000$`, r`$40\,000$`, r`$21\,000$`],
            answerIndex: 0,
            explanation: r`One notebook costs $3000$ sum, and $3000\cdot 8 = 24\,000$ sum.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A cyclist rides at a speed of $12$ km/h. In $t$ hours she travels $s = 12t$ km.
\end{example}
\begin{center}
\begin{tabular}{c|cccc}
$t$ (hours) & $1$ & $2$ & $3$ & $4$ \\ \hline
$s$ (km) & $12$ & $24$ & $36$ & $48$
\end{tabular}
\end{center}
Each value of the time is matched with \emph{exactly one} value of the distance: if we know the time, we can calculate the distance exactly. This relationship can be given by a formula, a table or a graph. Relationships like this are called \textbf{functions}.`,
      steps: [
        {
          say: r`A cyclist rides twelve kilometres every hour. In one hour — twelve, in two hours — twenty-four, in three hours — thirty-six kilometres. Look: if we know the time, we can say the distance exactly. Each time has exactly one distance.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Cyclist: $s = 12t$`, color: BLUE },
            { type: 'write', text: r`$t$: $\ 1,\ 2,\ 3,\ 4$` },
            { type: 'write', text: r`$s$: $\ 12,\ 24,\ 36,\ 48$` },
          ],
        },
        {
          say: r`We've written one relationship in three ways: as a formula, as a table and in words. We could also draw it as a graph. In mathematics, a relationship where "one quantity exactly determines another" is called a function. That's exactly what we're studying today.`,
          board: [
            { type: 'write', text: 'Formula · table · graph', color: GREEN },
            { type: 'write', text: 'Each $t$ — exactly one $s$', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. function */
    {
      materialLatex: r`\begin{definition}
If each value of the variable $x$ is matched by some rule with \textbf{exactly one} value of $y$, then $y$ is called a \textbf{function} of $x$, and we write $y = f(x)$. $x$ is the \textbf{input} (argument), and $f(x)$ is the value of the function at $x$.
\end{definition}
All the values that $x$ can take form the \textbf{domain}, and all the values that $y$ takes form the \textbf{range}. A function can be given by a formula, a table or a graph.
\begin{example}
$f(x) = 3x - 4$. Find $f(2)$ and $f(-1)$; find the $x$ for which $f(x) = 11$.
\end{example}
\begin{solution}
$f(2) = 3\cdot 2 - 4 = 2$, $\ f(-1) = 3\cdot(-1) - 4 = -7$. $\ 3x - 4 = 11$, $3x = 15$, $x = 5$.
\end{solution}
\begin{remark}
When we calculate $f(a)$, $x$ is \emph{given}; in the equation $f(x) = a$, $x$ is \emph{what we are looking for}.
\end{remark}`,
      steps: [
        {
          say: r`Here's the definition: if each x is matched by some rule with exactly one y, we say y is a function of x. We write $y = f(x)$, read "f of x". x is the input — we choose it ourselves; y depends on it.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Function', color: BLUE },
            { type: 'formula', latex: r`x \;\longmapsto\; y = f(x)` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Each $x$ — exactly one $y$' },
          ],
        },
        {
          say: r`An example: $f(x) = 3x - 4$. $f(2)$ means putting two in place of x: six minus four, that's two. There's also the reverse question: for which x does the function equal eleven? Now we solve an equation: $3x - 4 = 11$, so x is five.`,
          board: [
            { type: 'write', text: r`$f(x) = 3x - 4$`, color: BLUE },
            { type: 'write', text: r`$f(2) = 3\cdot 2 - 4 = 2$` },
            { type: 'write', text: r`$f(x) = 11$: $3x = 15$, $x = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Now you calculate. When you substitute a negative number, put it in brackets — that's a really important habit.`,
          board: [{ type: 'write', text: r`$f(-1) = 3\cdot(-1) - 4 = \ ?$`, color: RED }],
          check: {
            question: r`If $f(x) = 3x - 4$, what is $f(-1)$?`,
            choices: [r`$-7$`, r`$-1$`, r`$7$`, r`$1$`],
            answerIndex: 0,
            explanation: r`$3\cdot(-1) - 4 = -3 - 4 = -7$.`,
          },
        },
      ],
    },
    /* 4. graph */
    {
      materialLatex: r`\begin{definition}
The \textbf{graph} of the function $y = f(x)$ is the set of all points $(x, f(x))$ on the coordinate plane.
\end{definition}
So the point $(a, b)$ lies on the graph $\iff$ $f(a) = b$.
\begin{example}
Draw the graph of $y = 3x - 4$ using a table of values.
\end{example}
\begin{solution}
\begin{center}
\begin{tabular}{c|cccc}
$x$ & $0$ & $1$ & $2$ & $3$ \\ \hline
$y$ & $-4$ & $-1$ & $2$ & $5$
\end{tabular}
\end{center}
We plot the points — they lie on one straight line. $(3, 5)$ lies on the graph, because $3\cdot 3 - 4 = 5$; $(1, 1)$ does not: $f(1) = -1 \ne 1$.
\end{solution}`,
      steps: [
        {
          say: r`We can actually see a function — through its graph. Let's make a table: when x is zero, y is minus four; when x is one, minus one; when x is two, two. Each pair is one point on the coordinate plane.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = 3x - 4$: $(0, -4)$, $(1, -1)$, $(2, 2)$`, color: BLUE },
            { type: 'axes' },
            { type: 'point', at: [0, -4], label: '(0, −4)' },
            { type: 'point', at: [1, -1], label: '(1, −1)' },
            { type: 'point', at: [2, 2], label: '(2, 2)' },
          ],
        },
        {
          say: r`If we plot the points for every x, they line up and form the graph. The graph is all the points $(x, f(x))$. So the question "does a point lie on the graph?" has a simple answer: we substitute the coordinates into the formula and check.`,
          board: [
            { type: 'plot', expr: '3*x - 4', color: BLUE },
            { type: 'write', text: r`$(a, b)$ on the graph $\iff f(a) = b$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Go on, check: which point lies on the graph of $y = 3x - 4$? Put the x of each point into the formula and compare the result with y.`,
          board: [],
          check: {
            question: r`Which point lies on the graph of $y = 3x - 4$?`,
            choices: [r`$(3, 5)$`, r`$(1, 1)$`, r`$(5, 3)$`, r`$(0, 4)$`],
            answerIndex: 0,
            explanation: r`$f(3) = 9 - 4 = 5$ — it matches. $f(1) = -1 \ne 1$, $f(5) = 11 \ne 3$, $f(0) = -4 \ne 4$.`,
          },
        },
      ],
    },
    /* 5. y = kx */
    {
      materialLatex: r`\begin{definition}
A function of the form $y = kx$ ($k \ne 0$) is called \textbf{direct proportion}, and $k$ is the \textbf{constant of proportionality}.
\end{definition}
\begin{theorem}[properties]
\begin{enumerate}
\item The graph of $y = kx$ is a straight line through the origin.
\item When $k > 0$ the graph lies in quadrants I and III, and the function is increasing.
\item When $k < 0$ the graph lies in quadrants II and IV, and the function is decreasing.
\item The larger $|k|$ is, the steeper the line.
\end{enumerate}
\end{theorem}
For example, $y = x$, $y = 2x$, $y = 0.5x$ are increasing ($2x$ is the steepest), and $y = -x$, $y = -3x$ are decreasing.`,
      steps: [
        {
          say: r`The cyclist's formula was $s = 12t$. Functions like this are written as $y = kx$ and are called direct proportion. Let's draw a few: $y = x$, $y = 2x$ and $y = 0.5x$. Look at which point they all pass through!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = kx$: $\ k = 1,\ 2,\ 0.5$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: 'x', color: BLUE },
            { type: 'plot', expr: '2*x', color: GREEN },
            { type: 'plot', expr: '0.5*x', color: RED },
          ],
        },
        {
          say: r`They all pass through the origin — because when x is zero, y is zero too. All three rise from left to right: k is positive, the function is increasing, and the graph is in the first and third quadrants. When k is two, the line is the steepest.`,
          board: [
            { type: 'write', text: r`$x = 0 \Rightarrow y = 0$: through $(0, 0)$` },
            { type: 'write', text: r`$k > 0$: quadrants I and III, increasing`, color: GREEN },
          ],
        },
        {
          say: r`Now k is negative: $y = -x$ and $y = -3x$. The graphs go down — the function is decreasing, in the second and fourth quadrants. And again: the larger the absolute value of k, the steeper the line.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$k = -1,\ -3$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: '-x', color: BLUE },
            { type: 'plot', expr: '-3*x', color: RED },
            { type: 'write', text: r`$k < 0$: quadrants II and IV, decreasing`, color: RED },
          ],
          check: {
            question: r`In which quadrants does the graph of $y = -4x$ lie?`,
            choices: ['II and IV', 'I and III', 'I and II', 'III and IV'],
            answerIndex: 0,
            explanation: r`$k = -4 < 0$: for positive $x$, $y$ is negative (quadrant IV), and for negative $x$, $y$ is positive (quadrant II).`,
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}
\begin{enumerate}
\item To draw the graph of $y = kx$, the origin and \textbf{one more} point are enough (for example, at $x = 1$, $y = k$).
\item If the graph passes through the point $(a, b)$ ($a \ne 0$), then $b = ka$, that is, $k = \frac{b}{a}$.
\item In direct proportion $\frac{y_1}{x_1} = \frac{y_2}{x_2} = k$: when $x$ is multiplied by a number, $y$ is multiplied by the same number.
\end{enumerate}
\end{rule}
\begin{example}
The graph of $y = kx$ passes through the point $(4, -10)$. Find $k$ and the value of $y$ at $x = 6$.
\end{example}
\begin{solution}
$k = \frac{-10}{4} = -2.5$; $\ y = -2.5\cdot 6 = -15$.
\end{solution}`,
      steps: [
        {
          say: r`Two points determine a straight line. We already know one point of y = kx — the origin. So we only need one more point. And the other way round: if we know a point the graph passes through, we can find k — we divide y by x.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(a, b)$ on the graph: $b = ka$`, color: BLUE },
            { type: 'formula', latex: r`k = \frac{b}{a}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`An example: the graph passes through $(4, -10)$. For k we divide minus ten by four: minus two point five. Now we have the formula: $y = -2.5x$, and when x is six, y is minus fifteen.`,
          board: [
            { type: 'write', text: r`$(4, -10)$: $k = \frac{-10}{4} = -2.5$` },
            { type: 'write', text: r`$y = -2.5x$, $x = 6$: $y = -15$`, color: GREEN },
          ],
          check: {
            question: r`The graph of $y = kx$ passes through the point $(2, 7)$. What is $k$?`,
            choices: [r`$3.5$`, r`$\frac{2}{7}$`, r`$5$`, r`$14$`],
            answerIndex: 0,
            explanation: r`$k = \frac{y}{x} = \frac{7}{2} = 3.5$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$f(x) = x^2 - 3x$. Find $f(-2)$.
\end{example}
\begin{solution}
$f(-2) = (-2)^2 - 3\cdot(-2) = 4 + 6 = 10$.
\end{solution}
\begin{example}
$f(x) = -2x + 7$. For which $x$ is $f(x) = 1$?
\end{example}
\begin{solution}
$-2x + 7 = 1$, $-2x = -6$, $x = 3$.
\end{solution}
\begin{example}
$f$ is a linear function ($f(x) = kx + b$), $f(1) = 2$, $f(3) = 8$. Find the formula.
\end{example}
\begin{solution}
When $x$ increases by $2$, $y$ increases by $6$: $k = \frac{8 - 2}{3 - 1} = 3$. $f(1) = 3 + b = 2$, $b = -1$. $f(x) = 3x - 1$.
\end{solution}
\begin{example}
The graph of $y = kx$ passes through the point $(-2, 6)$. Find $k$. Does the point $(5, -15)$ lie on this graph?
\end{example}
\begin{solution}
$k = \frac{6}{-2} = -3$. $-3\cdot 5 = -15$ — yes, it does.
\end{solution}
\begin{example}[exam level]
Find the area of the triangle bounded by the line $y = 2x$, the $x$-axis and the line $x = 3$.
\end{example}
\begin{solution}
The vertices are $(0, 0)$, $(3, 0)$, $(3, 6)$. It is a right triangle with legs $3$ and $6$: $A = \frac{3\cdot 6}{2} = 9$.
\end{solution}`,
      steps: [
        {
          say: r`A staircase of examples. First: $f(x) = x^2 - 3x$, let's find $f(-2)$. We put minus two in with brackets: minus two squared is four, minus three times minus two is plus six. That's ten altogether.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $f(x) = x^2 - 3x$, $f(-2) = ?$`, color: BLUE },
            { type: 'write', text: r`$(-2)^2 - 3\cdot(-2) = 4 + 6 = 10$`, color: GREEN },
          ],
        },
        {
          say: r`The second is a reverse question: for which x does the function $f(x) = -2x + 7$ equal one? Now x isn't given — we're looking for it. Write an equation and solve it.`,
          board: [
            { type: 'write', text: r`2) $-2x + 7 = 1$`, color: BLUE },
            { type: 'write', text: r`$-2x = -6$` },
          ],
          check: {
            question: r`If $f(x) = -2x + 7$, for which $x$ is $f(x) = 1$?`,
            choices: [r`$3$`, r`$5$`, r`$-3$`, r`$4$`],
            answerIndex: 0,
            explanation: r`$-2x + 7 = 1 \Rightarrow -2x = -6 \Rightarrow x = 3$. Check: $-6 + 7 = 1$.`,
          },
        },
        {
          say: r`Third: for a linear function $f(1) = 2$ and $f(3) = 8$. When x went up by two units, y went up by six, so it's three for each unit: k is three. Then from $f(1) = 3 + b = 2$ we get b equals minus one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $f(1) = 2$, $f(3) = 8$`, color: BLUE },
            { type: 'write', text: r`$k = \frac{8 - 2}{3 - 1} = 3$` },
            { type: 'write', text: r`$3 + b = 2$, $b = -1$` },
            { type: 'write', text: r`$f(x) = 3x - 1$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Fourth: the graph of y = kx passes through $(-2, 6)$. k is six divided by minus two, that's minus three. Let's check $(5, -15)$: minus three times five is minus fifteen. Yes, it lies on the graph!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $k = \frac{6}{-2} = -3$; $\ -3\cdot 5 = -15$ ✓`,
              color: BLUE,
            },
            { type: 'axes' },
            { type: 'plot', expr: '-3*x', color: RED },
            { type: 'point', at: [-2, 6], label: '(−2, 6)' },
          ],
        },
        {
          say: r`And an exam problem: $y = 2x$, the x-axis and the line $x = 3$ form a triangle. Its vertices are the origin, $(3, 0)$ and $(3, 6)$. It's a right triangle with legs three and six. Work out its area!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $y = 2x$, the $x$-axis, $x = 3$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: '2*x', color: BLUE },
            {
              type: 'polygon',
              points: [
                [0, 0],
                [3, 0],
                [3, 6],
              ],
              labels: ['O', 'A', 'B'],
            },
          ],
          check: {
            question: r`What is the area of the triangle bounded by $y = 2x$, the $x$-axis and $x = 3$?`,
            choices: [r`$9$`, r`$18$`, r`$6$`, r`$12$`],
            answerIndex: 0,
            explanation: r`The legs are $OA = 3$ and $AB = 2\cdot 3 = 6$: $A = \frac{3\cdot 6}{2} = 9$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Substituting a negative number without brackets: for $f(x) = x^2$, writing $f(-3) = -3^2 = -9$ is \emph{wrong}. Correct: $f(-3) = (-3)^2 = 9$.
\end{remark}
\begin{remark}[Mistake 2]
Calculating $k$ as $\frac{x}{y}$: for $(4, -10)$, $k = -0.4$ is \emph{wrong}. $k = \frac{y}{x} = -2.5$; check: $-2.5\cdot 4 = -10$.
\end{remark}
\begin{remark}[Mistake 3]
Calling $y = 2x + 1$ a direct proportion. Its graph passes through $(0, 1)$, not through the origin; the ratio of $y$ to $x$ is not constant. Direct proportion is only $y = kx$.
\end{remark}
\begin{remark}[Mistake 4]
Mixing up $f(5)$ and $f(x) = 5$: in the first one $x = 5$ is given, in the second one we are looking for $x$.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: substituting a negative number without brackets. For $f(x) = x^2$, people write $f(-3)$ as minus three squared and get minus nine. No! The whole of minus three is squared: nine.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$f(-3) = -3^2 = -9$ ✗`, color: RED },
            { type: 'write', text: r`$f(-3) = (-3)^2 = 9$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake: finding k by dividing x by y. The right way is to divide y by x, because $y = kx$. If in doubt, check: when you multiply k by x, you should get y.`,
          board: [
            { type: 'write', text: r`$(4, -10)$: $k = \frac{4}{-10}$ ✗`, color: RED },
            { type: 'write', text: r`$k = \frac{-10}{4} = -2.5$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake: thinking that every straight line is a direct proportion. The graph of $y = 2x + 1$ doesn't pass through the origin — it isn't a proportion. Go on, find the direct proportion.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '2*x', color: GREEN },
            { type: 'plot', expr: '2*x + 1', color: RED },
            { type: 'write', text: r`$y = 2x + 1$: $(0, 1)$ — not a proportion`, color: RED },
          ],
          check: {
            question: 'Which function is a direct proportion?',
            choices: [r`$y = -\frac{x}{3}$`, r`$y = 3x - 2$`, r`$y = x^2$`, r`$y = \frac{3}{x}$`],
            answerIndex: 0,
            explanation: r`$y = -\frac{x}{3} = -\frac{1}{3}x$ — this is $y = kx$ with $k = -\frac{1}{3}$. The others are not of the form $y = kx$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Function: each $x$ has exactly one $y = f(x)$; its graph is all the points $(x, f(x))$.
\item $(a, b)$ is on the graph $\iff$ $f(a) = b$. $f(a)$ is a value, $f(x) = a$ is an equation.
\item $y = kx$: its graph is a straight line through $(0, 0)$; $k > 0$ — increasing (I, III), $k < 0$ — decreasing (II, IV); $k = \frac{b}{a}$.
\end{itemize}
\textbf{Next topics:} the linear function $y = kx + b$, solving simultaneous equations graphically, and later the functions $y = x^2$ and $y = \frac{k}{x}$.`,
      steps: [
        {
          say: r`Let's sum up. A function matches each x with exactly one y, and its graph is made of all the points $(x, f(x))$. To check whether a point lies on the graph, we substitute its coordinates into the formula.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$y = f(x)$: each $x$ — exactly one $y$` },
            { type: 'write', text: r`$(a, b)$ on the graph $\iff f(a) = b$` },
          ],
        },
        {
          say: r`$y = kx$ is direct proportion: its graph passes through the origin, it increases when k is positive and decreases when k is negative, and we find k by dividing y by x. Next lesson we'll study $y = kx + b$. Good luck with your homework!`,
          board: [
            { type: 'formula', latex: r`y = kx, \qquad k = \frac{y}{x}` },
            { type: 'write', text: r`$k > 0$: I, III · $k < 0$: II, IV`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
