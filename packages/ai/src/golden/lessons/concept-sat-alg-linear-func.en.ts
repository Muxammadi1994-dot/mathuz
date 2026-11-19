import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 7. Concept lesson: the linear function y = kx + b and its graph — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s3',
  conceptId: 'sat-alg-linear-func',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'The Linear Function and Its Graph',
    objectives: [
      'Explain the meaning of k and b in the function y = kx + b',
      'Draw the graph from two points and find where it crosses the axes',
      'Write the equation of a line through two points',
      'Use the condition for parallel lines and find the intersection point of two graphs',
    ],
    prerequisites: [
      'The coordinate plane',
      'Linear equations in one variable',
      'Evaluating a function',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: points and function values',
        goal: 'Review plotting a point from its coordinates and evaluating a formula',
        keyPoints: ['(2, 3): first x, then y', 'y = 2x + 1, x = 3 → y = 7'],
        exampleIdeas: ['y = 3x − 2, x = −1 → −5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'A taxi fare',
        goal: 'Show a quantity that changes at a constant rate',
        keyPoints: [
          '5 thousand to get in, 2 thousand sum per km',
          'y = 2x + 5',
          'Table: 5, 7, 9, 11',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'The points lie on one line',
        goal: 'Plot points from a table, notice that the graph is a straight line, and see the roles of k and b',
        keyPoints: [
          'y = 2x + 1: (−2, −3), (0, 1), (1, 3), (2, 5)',
          'When x increases by one, y increases by k',
          '(0, b) is where it crosses the y-axis',
        ],
        exampleIdeas: ['y = −x + 3'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Definition and properties',
        goal: 'Define the linear function, justify that its graph is a straight line, the sign of k, parallel lines',
        keyPoints: [
          'y = kx + b',
          '(y₂ − y₁)/(x₂ − x₁) = k — always the same',
          'k > 0 increasing, k < 0 decreasing, k = 0 horizontal',
          'k₁ = k₂, b₁ ≠ b₂ — parallel',
        ],
        exampleIdeas: ['y = 0.5x + 2 and y = 0.5x − 1'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'The equation through two points',
        goal: 'k = (y₂ − y₁)/(x₂ − x₁), b = y₁ − kx₁',
        keyPoints: ['Two points are enough for the graph', 'A(1, 3), B(3, 7) → y = 2x + 1'],
        exampleIdeas: ['(0, −1), (2, 5) → y = 3x − 1'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Drawing a graph → intersection point → taxi → parallel line → area of a triangle',
        keyPoints: [
          'y = −2x + 4',
          'y = 2x − 1 and y = −x + 5',
          'y = 2x + 5: 12 km and 35 thousand sum',
          'Parallel to y = 3x − 2, through (1, 7)',
          'y = −2x + 6 and the axes: the area',
        ],
        exampleIdeas: ['(0, 4), (2, 0)', '(2, 3)', '29 thousand; 15 km', 'y = 3x + 4', 'S = 9'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Mixing up k and b, writing the y-intercept point incorrectly, computing k upside down',
        keyPoints: [
          'y = 5 − 3x: k = −3, b = 5',
          'The y-intercept is (0, b), not (b, 0)',
          'k = Δy/Δx, not Δx/Δy',
        ],
        exampleIdeas: ['y = 4 − 2x'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the linear function together',
        keyPoints: [
          'The graph of y = kx + b is a straight line.',
          'k is the slope: the change in y when x increases by one.',
          'b is the y-intercept: the y-coordinate of the point where the graph crosses the y-axis.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`On the coordinate plane, every point is given by two numbers: $(x, y)$ — first the $x$-coordinate, then the $y$-coordinate. For example, the point $(2, 3)$ is $2$ units to the right of the origin and $3$ units up.

If a function is given by a formula, each value of $x$ corresponds to exactly one value of $y$: for $y = 2x + 1$, if $x = 3$, then $y = 2 \cdot 3 + 1 = 7$.`,
      steps: [
        {
          say: r`Hello! Today we'll meet one of the most important functions in algebra — the linear function. First, let's recall the coordinate plane. Every point is given by two numbers: first x, then y. The point two, three is two units to the right and three units up.`,
          board: [
            { type: 'write', text: r`A point $(x, y)$`, color: BLUE },
            { type: 'axes' },
            { type: 'point', at: [2, 3], label: '(2, 3)' },
            { type: 'point', at: [-3, 1], label: '(−3, 1)' },
            { type: 'line', from: [2, 0], to: [2, 3], color: GRAY },
            { type: 'line', from: [0, 3], to: [2, 3], color: GRAY },
          ],
        },
        {
          say: r`A function is a rule: each x gets exactly one y. y equals two x plus one. If x is three, two times three is six, plus one is seven. So the point three, seven belongs to this function.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = 2x + 1$`, color: BLUE },
            { type: 'write', text: r`$x = 3$: $\ y = 2 \cdot 3 + 1 = 7$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. For the function y equals three x minus two, what is y when x is negative one? Be careful with the minus sign.`,
          board: [{ type: 'write', text: r`$y = 3x - 2$, $\ x = -1$: $\ y = \ ?$`, color: RED }],
          check: {
            question: r`The value of $y = 3x - 2$ at $x = -1$:`,
            choices: ['$-5$', '$1$', '$-1$', '$5$'],
            answerIndex: 0,
            explanation: r`$y = 3 \cdot (-1) - 2 = -3 - 2 = -5$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A taxi charges $5$ thousand sum to get in, plus $2$ thousand sum for every kilometer. What formula gives the fare $y$ (in thousand sum) for a trip of $x$ km?
\end{example}
$y = 2x + 5$. A table:
\begin{center}
\begin{tabular}{ccccc}
$x$ (km) & $0$ & $1$ & $2$ & $3$ \\
$y$ (thousand sum) & $5$ & $7$ & $9$ & $11$
\end{tabular}
\end{center}
With every kilometer the fare increases by the same amount — $2$ thousand sum. A change at a constant rate like this is described by a \textbf{linear function}.`,
      steps: [
        {
          say: r`Now a real-life example. Just getting into a taxi costs five thousand sum, plus two thousand sum for every kilometer. How much does a trip of x kilometers cost? Two times x plus five. Let's make a table: zero kilometers — five thousand, one — seven, two — nine, three — eleven.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A taxi fare', color: BLUE },
            { type: 'formula', latex: r`y = 2x + 5` },
            { type: 'write', text: r`$x$: $\ 0,\ 1,\ 2,\ 3$ km` },
            { type: 'write', text: r`$y$: $\ 5,\ 7,\ 9,\ 11$ thousand sum` },
          ],
        },
        {
          say: r`Look: with every kilometer the fare increases by the same amount — two thousand. And the starting five thousand is paid even if you don't go anywhere. A change at a constant rate like this is called a linear function. Let's find out what its graph looks like, and what the numbers two and five mean on the graph.`,
          board: [
            { type: 'write', text: r`Every km: $+2$ — a constant rate`, color: GREEN },
            { type: 'write', text: r`$5$ — the starting fare`, color: GREEN },
            { type: 'write', text: 'What does the graph look like?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's make a table for the function $y = 2x + 1$ and plot the points on the coordinate plane:
\begin{center}
\begin{tabular}{ccccc}
$x$ & $-2$ & $0$ & $1$ & $2$ \\
$y$ & $-3$ & $1$ & $3$ & $5$
\end{tabular}
\end{center}
All the points lie on one straight line. Every time $x$ increases by one, $y$ increases by $2$ — the number in front of $x$. At $x = 0$, $y = 1$ — the graph crosses the $y$-axis at the point $(0, 1)$, which is the constant term. For $y = -x + 3$, when $x$ increases by one, $y$ decreases by one, and the graph passes through $(0, 3)$.`,
      steps: [
        {
          say: r`Let's draw the graph ourselves. y equals two x plus one. The table: at negative two it's negative three, at zero it's one, at one it's three, at two it's five. I'll plot the points. Look — they all lie on one straight line! I'll connect them with a ruler.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'point', at: [-2, -3], label: '(−2, −3)' },
            { type: 'point', at: [0, 1], label: '(0, 1)' },
            { type: 'point', at: [1, 3], label: '(1, 3)' },
            { type: 'point', at: [2, 5], label: '(2, 5)' },
            { type: 'plot', expr: '2*x + 1', color: BLUE },
            { type: 'write', text: r`$y = 2x + 1$`, color: BLUE },
          ],
        },
        {
          say: r`Now notice two things. First: whenever x increases by one, y increases by two — that's the number in front of x. Look at the gray step: one step to the right, two steps up. Second: when x is zero, y is one — the graph crosses the y-axis at the point zero, one, and that's the number being added. And the graph of y equals negative x plus three goes down.`,
          board: [
            { type: 'line', from: [0, 1], to: [1, 1], color: GRAY },
            { type: 'line', from: [1, 1], to: [1, 3], color: GRAY },
            { type: 'plot', expr: '-x + 3', color: RED },
            { type: 'write', text: r`$x$: $+1$ → $y$: $+2$ (blue)`, color: BLUE },
            { type: 'write', text: r`$y = -x + 3$: $\ x$: $+1$ → $y$: $-1$`, color: RED },
          ],
        },
        {
          say: r`Now on your own. Where does the graph of y equals two x plus one cross the y-axis? Remember what x equals at every point on the y-axis.`,
          board: [
            {
              type: 'write',
              text: r`$y = 2x + 1$ and the $y$-axis: where do they meet?`,
              color: RED,
            },
          ],
          check: {
            question: r`At which point does the graph of $y = 2x + 1$ cross the $y$-axis?`,
            choices: [r`$(1, 0)$`, r`$(0, 1)$`, r`$(0, 2)$`, r`$(-0.5, 0)$`],
            answerIndex: 1,
            explanation: r`On the $y$-axis $x = 0$: $\ y = 2 \cdot 0 + 1 = 1$, the point is $(0, 1)$. $\ (-0.5, 0)$ is where the graph crosses the $x$-axis.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
A function of the form $y = kx + b$ ($k$, $b$ are numbers) is called a \textbf{linear function}. $k$ is the \textbf{slope}, and $b$ is the \textbf{$y$-intercept}. (In many textbooks and on the SAT it is written as $y = mx + b$.)
\end{definition}
\begin{theorem}
The graph of a linear function is a straight line.
\end{theorem}
\textit{Justification.} For any two points $(x_1, y_1)$ and $(x_2, y_2)$ of the graph, $y_2 - y_1 = (kx_2 + b) - (kx_1 + b) = k(x_2 - x_1)$, that is,
\[ \frac{y_2 - y_1}{x_2 - x_1} = k. \]
Between any two points, the "rise over run" is the same — the graph has the same steepness everywhere, so it is a straight line (the right triangles formed here are similar).

\textbf{Properties.} $k > 0$ — the function is increasing; $k < 0$ — decreasing; $k = 0$ — $y = b$, the graph is parallel to the $x$-axis. The graph crosses the $y$-axis at the point $(0, b)$. If $k_1 = k_2$ and $b_1 \ne b_2$, the graphs of $y = k_1x + b_1$ and $y = k_2x + b_2$ are parallel.`,
      steps: [
        {
          say: r`Now the precise definition. A function of the form y equals k x plus b is called a linear function. k is the slope — it sets how steep the graph is. b is the y-intercept: the graph crosses the y-axis at the point zero, b.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The linear function', color: BLUE },
            { type: 'formula', latex: r`y = kx + b` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$k$ — the slope, $\ b$ — the $y$-intercept` },
            { type: 'write', text: r`Crosses the $y$-axis at $(0, b)$`, color: GREEN },
          ],
        },
        {
          say: r`Why is the graph always a straight line? Take any two points on the graph. The difference of the y's is k times the difference of the x's, because the b's cancel. So the rise over the run is the same everywhere — it's k. The same steepness everywhere — that's exactly a straight line.`,
          board: [
            { type: 'formula', latex: r`y_2 - y_1 = (kx_2 + b) - (kx_1 + b) = k(x_2 - x_1)` },
            { type: 'formula', latex: r`\frac{y_2 - y_1}{x_2 - x_1} = k` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now the sign of k. If k is positive, the line rises from left to right — the function is increasing. If k is negative, it falls — the function is decreasing. If k is zero, it's a horizontal line. Lines with equal k's and different b's are parallel: look at the blue and green lines, both have k equal to zero point five.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '0.5*x + 2', color: BLUE },
            { type: 'plot', expr: '0.5*x - 1', color: GREEN },
            { type: 'plot', expr: '-2*x + 1', color: RED },
            { type: 'write', text: r`$k > 0$ — increasing, $\ k < 0$ — decreasing` },
            { type: 'write', text: r`$k_1 = k_2$, $\ b_1 \ne b_2$ → parallel`, color: GREEN },
          ],
        },
        {
          say: r`Now you: which of these four functions is decreasing? Look only at the number in front of x.`,
          board: [{ type: 'write', text: 'Which function is decreasing?', color: RED }],
          check: {
            question: 'Which function is decreasing?',
            choices: [r`$y = 3x - 5$`, r`$y = -2x + 7$`, r`$y = 0.5x$`, r`$y = 4$`],
            answerIndex: 1,
            explanation: r`A decreasing function has $k < 0$: only $y = -2x + 7$ has $k = -2$. For $y = 4$, $k = 0$ — the function is constant, neither decreasing nor increasing.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[drawing the graph]
A straight line is completely determined by two points: take two convenient values of $x$, compute $y$ and connect the points.
\end{rule}
\begin{rule}[the equation through two points]
For the line $y = kx + b$ through the points $A(x_1, y_1)$ and $B(x_2, y_2)$:
\[ k = \frac{y_2 - y_1}{x_2 - x_1}, \qquad b = y_1 - kx_1. \]
\end{rule}
For example, $A(1, 3)$, $B(3, 7)$: $k = \frac{7 - 3}{3 - 1} = 2$, $\ b = 3 - 2 \cdot 1 = 1$; $\ y = 2x + 1$. Check: $2 \cdot 3 + 1 = 7$.`,
      steps: [
        {
          say: r`Now the method. Two points are enough to draw the graph — only one straight line passes through two points. The reverse problem is also very common: two points are given, find the equation. k is the difference of the y's over the difference of the x's. And we find b by substituting one of the points.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The equation through two points', color: BLUE },
            { type: 'formula', latex: r`k = \frac{y_2 - y_1}{x_2 - x_1}, \qquad b = y_1 - kx_1` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For example, A is one, three and B is three, seven. The difference of the y's is seven minus three, four. The difference of the x's is three minus one, two. k is two. b is three minus two times one, that is, one. The equation: y equals two x plus one. Let's check with the second point: two times three plus one is seven. Correct!`,
          board: [
            { type: 'write', text: r`$A(1, 3)$, $\ B(3, 7)$` },
            { type: 'write', text: r`$k = \frac{7 - 3}{3 - 1} = 2$, $\ b = 3 - 2 \cdot 1 = 1$` },
            { type: 'write', text: r`$y = 2x + 1$; check: $2 \cdot 3 + 1 = 7$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now on your own: find the equation of the line through the points zero, negative one and two, five. The first point lies on the y-axis — that gives you b right away.`,
          board: [{ type: 'write', text: r`$(0, -1)$ and $(2, 5)$: $\ y = \ ?$`, color: RED }],
          check: {
            question: r`The line through the points $(0, -1)$ and $(2, 5)$:`,
            choices: [r`$y = 3x - 1$`, r`$y = 2x - 1$`, r`$y = -x + 5$`, r`$y = 3x + 5$`],
            answerIndex: 0,
            explanation: r`$k = \frac{5 - (-1)}{2 - 0} = 3$, $\ b = -1$ (the point is on the $y$-axis): $\ y = 3x - 1$. Check: $3 \cdot 2 - 1 = 5$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Draw the graph of $y = -2x + 4$ and find where it crosses the axes.
\end{example}
\begin{solution}
$x = 0$: $y = 4$ — the point $(0, 4)$. $\ y = 0$: $-2x + 4 = 0$, $x = 2$ — the point $(2, 0)$. The graph passes through these two points; $k = -2 < 0$, so the function is decreasing.
\end{solution}
\begin{example}
Find the intersection point of the graphs of $y = 2x - 1$ and $y = -x + 5$.
\end{example}
\begin{solution}
At the intersection point the $y$'s are equal: $2x - 1 = -x + 5$, $\ 3x = 6$, $\ x = 2$, $\ y = 2 \cdot 2 - 1 = 3$. Answer: $(2, 3)$.
\end{solution}
\begin{example}
A taxi fare is $y = 2x + 5$ (thousand sum, $x$ in km). How much does a $12$ km trip cost? How many km can you travel for $35$ thousand sum?
\end{example}
\begin{solution}
$y = 2 \cdot 12 + 5 = 29$ thousand sum. $\ 2x + 5 = 35$, $\ x = 15$ km.
\end{solution}
\begin{example}
Find the equation of the line parallel to the graph of $y = 3x - 2$ and passing through the point $(1, 7)$.
\end{example}
\begin{solution}
Parallel: $k = 3$. $\ 7 = 3 \cdot 1 + b$, $\ b = 4$. Answer: $y = 3x + 4$.
\end{solution}
\begin{example}[exam level]
Find the area of the triangle bounded by the line $y = -2x + 6$ and the coordinate axes.
\end{example}
\begin{solution}
The intercepts are $(0, 6)$ and $(3, 0)$. The triangle is a right triangle with legs $3$ and $6$: $\ S = \frac{1}{2} \cdot 3 \cdot 6 = 9$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: y equals negative two x plus four. The two most convenient points are where it crosses the axes. If x is zero, y is four. If y is zero, negative two x plus four is zero, so x is two. We connect the points zero, four and two, zero. k is negative — the line goes down.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '-2*x + 4', color: BLUE },
            { type: 'point', at: [0, 4], label: '(0, 4)' },
            { type: 'point', at: [2, 0], label: '(2, 0)' },
            { type: 'write', text: r`1) $y = -2x + 4$`, color: BLUE },
            { type: 'write', text: r`$x = 0 \Rightarrow y = 4$; $\ y = 0 \Rightarrow x = 2$` },
          ],
        },
        {
          say: r`The second: where do the graphs of y equals two x minus one and y equals negative x plus five intersect? At the intersection point, both functions have the same y. Set up an equation, find the point and check it on the graph.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '2*x - 1', color: BLUE },
            { type: 'plot', expr: '-x + 5', color: RED },
            { type: 'write', text: r`2) $2x - 1 = -x + 5$`, color: RED },
          ],
          check: {
            question: r`At which point do the graphs of $y = 2x - 1$ and $y = -x + 5$ intersect?`,
            choices: [r`$(2, 3)$`, r`$(3, 2)$`, r`$(-2, -5)$`, r`$(6, 11)$`],
            answerIndex: 0,
            explanation: r`$3x = 6$, $\ x = 2$, $\ y = 2 \cdot 2 - 1 = 3$; check: $-2 + 5 = 3$. $\ (-2, -5)$ and $(6, 11)$ lie only on the first line.`,
          },
        },
        {
          say: r`The third is the taxi. Twelve kilometers: two times twelve plus five — twenty-nine thousand sum. The reverse question: how many kilometers for thirty-five thousand sum? Now y is known: two x plus five equals thirty-five, two x is thirty, x is fifteen kilometers. The fourth: a line parallel to y equals three x minus two has the same k, three. Substitute the point one, seven: seven equals three plus b, so b is four.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $y = 2 \cdot 12 + 5 = 29$ thousand sum`, color: BLUE },
            { type: 'write', text: r`$2x + 5 = 35$ → $x = 15$ km`, color: GREEN },
            { type: 'write', text: r`4) $\parallel$ $y = 3x - 2$ → $k = 3$`, color: BLUE },
            { type: 'write', text: r`$7 = 3 \cdot 1 + b$ → $b = 4$: $\ y = 3x + 4$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. The line y equals negative two x plus six forms a triangle with the coordinate axes. The vertices of the triangle are the origin and the points where the line crosses the axes. Find those points first.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '-2*x + 6', color: BLUE },
            {
              type: 'polygon',
              points: [
                [0, 0],
                [3, 0],
                [0, 6],
              ],
            },
            { type: 'point', at: [0, 6], label: '(0, 6)' },
            { type: 'point', at: [3, 0], label: '(3, 0)' },
            { type: 'write', text: r`5) $y = -2x + 6$ and the axes`, color: BLUE },
          ],
        },
        {
          say: r`The intercepts are zero, six and three, zero. The triangle is a right triangle: its legs lie along the axes. Calculate its area.`,
          board: [{ type: 'write', text: r`Legs $3$ and $6$: $\ S = \ ?$`, color: RED }],
          check: {
            question: r`The area of the triangle bounded by $y = -2x + 6$ and the coordinate axes:`,
            choices: ['$9$', '$18$', '$6$', r`$4.5$`],
            answerIndex: 0,
            explanation: r`The legs are $3$ and $6$: $\ S = \frac{1}{2} \cdot 3 \cdot 6 = 9$. $\ 18$ comes from forgetting the $\frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Identifying $k$ and $b$ by the order in which they are written. For $y = 5 - 3x$, "$k = 5$" is \emph{wrong}: $k$ is the number in front of $x$. $y = -3x + 5$: $\ k = -3$, $\ b = 5$.
\end{remark}
\begin{remark}[mistake 2]
Writing the point where the graph crosses the $y$-axis as "$(b, 0)$". On the $y$-axis $x = 0$, so the point is $(0, b)$. The point where the graph crosses the $x$-axis is found from $y = 0$.
\end{remark}
\begin{remark}[mistake 3]
Computing the slope upside down: "$k = \frac{x_2 - x_1}{y_2 - y_1}$" is \emph{wrong}. $k = \frac{y_2 - y_1}{x_2 - x_1}$ — the difference of the $y$'s goes in the numerator. Check the equation you found with both points.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is identifying k and b by their position. In y equals five minus three x, k is not five! k is always the number in front of x, together with its sign: negative three. And b is five. The second mistake is writing the y-intercept as b, zero. On the y-axis x is zero, so the point is zero, b.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = 5 - 3x$: $\ k = 5$ ✗`, color: RED },
            { type: 'write', text: r`$y = -3x + 5$: $\ k = -3$, $\ b = 5$ ✓`, color: GREEN },
            { type: 'write', text: r`$y$-axis: $(b, 0)$ ✗ $\quad (0, b)$ ✓`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake is computing k upside down: dividing the difference of the x's by the difference of the y's. Remember: k is how much y changes when x increases by one, so the difference of the y's goes in the numerator. And always check: the equation you found must hold at both points.`,
          board: [
            { type: 'formula', latex: r`k = \frac{y_2 - y_1}{x_2 - x_1}` },
            { type: 'box', color: GREEN },
            { type: 'write', text: 'Check: substitute both points', color: BLUE },
          ],
        },
        {
          say: r`Let's test ourselves. For the function y equals four minus two x, what are k and b? Watch the signs!`,
          board: [{ type: 'write', text: r`$y = 4 - 2x$: $\ k = \ ?$, $\ b = \ ?$`, color: RED }],
          check: {
            question: r`For the function $y = 4 - 2x$:`,
            choices: [
              r`$k = 4$, $\ b = -2$`,
              r`$k = -2$, $\ b = 4$`,
              r`$k = 2$, $\ b = 4$`,
              r`$k = -2$, $\ b = -4$`,
            ],
            answerIndex: 1,
            explanation: r`$y = -2x + 4$: the number in front of $x$ is $-2$, and the constant term is $4$. So $k = -2$, $\ b = 4$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $y = kx + b$ is a linear function; its graph is a straight line.
\item $k = \frac{y_2 - y_1}{x_2 - x_1}$ is the change in $y$ when $x$ increases by one; $k > 0$ increasing, $k < 0$ decreasing.
\item $b$: the graph crosses the $y$-axis at $(0, b)$; the $x$-intercept comes from $kx + b = 0$.
\item $k_1 = k_2$, $b_1 \ne b_2$ — parallel lines; the intersection point comes from $k_1x + b_1 = k_2x + b_2$.
\end{itemize}
\textbf{Next topics:} systems of linear equations in two variables, linear inequalities, the function $y = \frac{k}{x}$.`,
      steps: [
        {
          say: r`Let's sum up. y equals k x plus b is a linear function, and its graph is a straight line. k is the slope: how much y changes when x increases by one. b is where the graph crosses the y-axis. Two points are enough to draw the graph.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`y = kx + b, \qquad k = \frac{y_2 - y_1}{x_2 - x_1}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$(0, b)$ — crosses the $y$-axis` },
            { type: 'write', text: r`$k_1 = k_2$ → parallel` },
          ],
        },
        {
          say: r`Linear functions are everywhere: taxi and phone plans, speed and distance, temperature scales. In the next lesson we'll solve systems of two linear equations — which really means finding the intersection point of two lines. In the exercises, read off k and b together with their signs, and check your answer with the points. Good luck!`,
          board: [
            { type: 'write', text: 'Next: systems of linear equations' },
            { type: 'write', text: 'k with its sign, check with the points', color: GREEN },
          ],
        },
      ],
    },
  ],
};
