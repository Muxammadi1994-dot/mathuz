import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 7. Linear functions, linear equations in two variables and systems of equations — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s3',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'Linear functions and systems of linear equations',
    objectives: [
      r`Draw the graph of $y = kx + b$ from two points and explain the meaning of $k$ and $b$`,
      'Find the slope and the equation of a straight line through two points',
      r`Find solutions of an equation $ax + by = c$ and draw its graph`,
      'Solve a system of two linear equations graphically, by substitution and by elimination',
      'Decide how many solutions a system has and turn word problems into systems',
    ],
    prerequisites: [
      'The coordinate plane',
      'Linear equations in one variable',
      'Finding the value of an expression',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: points and formulas',
        goal: 'Refresh the coordinate plane and substituting numbers into a formula',
        keyPoints: ['A point (x, y)', 'Does a point satisfy a formula? Substitute and check'],
        exampleIdeas: ['(2, 3) on y = 2x − 1', '(1, 1) on y = 3x − 2'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this? Two taxis',
        goal: 'Comparing two price plans — when are the prices equal?',
        keyPoints: [
          'A: 4 thousand + 2 thousand per km',
          'B: 7 thousand + 1 thousand per km',
          'At what distance are the prices equal?',
        ],
        exampleIdeas: ['1 km: 6 and 8', '3 km: 10 and 10', '5 km: 14 and 12'],
      },
      {
        id: 'linear-func',
        kind: 'define',
        title: 'The linear function y = kx + b',
        goal: 'A linear function, its graph, the meaning of k and b, and finding k from two points',
        keyPoints: [
          'y = kx + b; its graph is a straight line',
          'b is where the line crosses the y-axis (y = b when x = 0)',
          'k is how much y changes when x increases by one unit',
          'k = (y₂ − y₁)/(x₂ − x₁)',
        ],
        exampleIdeas: ['y = 2x − 1: (0, −1), (2, 3)', 'A(1, 3), B(3, 7) → y = 2x + 1'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'How do k and b change the graph?',
        goal: 'Draw several graphs so that students notice for themselves the role of the sign of k and of b',
        keyPoints: [
          'k > 0 — increasing, k < 0 — decreasing',
          'The larger |k|, the steeper the line',
          'b moves the line up or down',
        ],
        exampleIdeas: ['y = x, y = 2x, y = −x', 'y = x + 3'],
      },
      {
        id: 'two-var',
        kind: 'define',
        title: 'Linear equations in two variables',
        goal: 'The equation ax + by = c, its solutions (pairs) and its graph',
        keyPoints: [
          'A solution is a pair (x, y)',
          'The graph is a straight line',
          'Writing y in terms of x',
        ],
        exampleIdeas: ['2x + y = 4: (0, 4), (1, 2), (2, 0)', '3x − 2y = 5, x = 3 → y = 2'],
      },
      {
        id: 'systems',
        kind: 'method',
        title: 'Systems of equations and how to solve them',
        goal: 'Graphical method, substitution and elimination; the number of solutions',
        keyPoints: [
          'A solution of a system is a pair that satisfies both equations',
          'Graphical method: the point where the lines intersect',
          'Substitution and elimination',
          'Intersecting — one solution, parallel — no solution, the same line — infinitely many',
        ],
        exampleIdeas: ['x + y = 5, x − y = 1 → (3, 2)'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: substitution → elimination (after multiplying) → word problem → parameter',
        keyPoints: [
          'y = 2x − 1, 3x + y = 9',
          '2x + 3y = 12, 5x − y = 13',
          'The taxi problem',
          'For which a is there no solution',
        ],
        exampleIdeas: ['(2, 3)', '(3, 2)', '3 km, 10 thousand', 'a = 1'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Mixing up the order of the points when finding k',
          'Forgetting the right-hand side when multiplying an equation by a number',
          'Writing only x in the answer',
        ],
        exampleIdeas: ['A(1, 2), B(3, 8): k = 3, not −3', '2x + y = 5 | ·3 → 6x + 3y = 15'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together and link them to the next topics',
        keyPoints: [
          'The graph of the linear function y = kx + b is a straight line: b is the y-intercept and k is the slope, k = (y₂ − y₁)/(x₂ − x₁).',
          'The solutions of ax + by = c are pairs (x, y) that lie on a straight line; the solution of a system is the point where two lines intersect.',
          'We solve a system by substitution or elimination; if the lines are parallel there is no solution, and if they are the same line there are infinitely many solutions.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`On the coordinate plane every point is given by a pair $(x, y)$. If we have a formula for working out $y$ from $x$, we check whether a point fits the formula by substituting its coordinates.
\begin{example}
Does the point $(2, 3)$ satisfy the formula $y = 2x - 1$?
\end{example}
\begin{solution}
When $x = 2$, $y = 2 \cdot 2 - 1 = 3$. Yes, it does. But the point $(1, 4)$ does not: $2 \cdot 1 - 1 = 1 \ne 4$.
\end{solution}`,
      steps: [
        {
          say: r`Hello! Today we'll study a topic where graphs and equations meet. First let's recall: a point on the coordinate plane is given by two numbers. Look, I'll plot the point $(2, 3)$: 2 units to the right and 3 units up.`,
          board: [
            { type: 'write', text: 'A point: $(x, y)$', color: BLUE },
            { type: 'axes' },
            { type: 'point', at: [2, 3], label: '(2, 3)' },
          ],
        },
        {
          say: r`Now a formula: $y = 2x - 1$. Does the point $(2, 3)$ fit it? Put 2 in for $x$: $2 \cdot 2 - 1 = 3$ — exactly the point's $y$! So it fits. But $(1, 4)$ doesn't: $2 \cdot 1 - 1 = 1$, not four.`,
          board: [
            { type: 'write', text: '$y = 2x - 1$' },
            { type: 'write', text: r`$(2, 3)$: $2 \cdot 2 - 1 = 3$ ✓`, color: GREEN },
            { type: 'write', text: r`$(1, 4)$: $2 \cdot 1 - 1 = 1 \ne 4$ ✗`, color: RED },
          ],
        },
        {
          say: r`Check for yourself: which point fits the formula $y = 3x - 2$? Substitute the $x$ of each point and compare with its $y$.`,
          board: [],
          check: {
            question: r`Which point satisfies the formula $y = 3x - 2$?`,
            choices: ['$(1, 1)$', '$(2, 3)$', '$(0, 2)$'],
            answerIndex: 0,
            explanation: r`$x = 1$: $3 \cdot 1 - 2 = 1$ ✓. When $x = 2$, $y = 4 \ne 3$; when $x = 0$, $y = -2 \ne 2$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[two taxis]
Taxi A: $4$ thousand sum to call it and $2$ thousand sum for each km. Taxi B: $7$ thousand sum to call it and $1$ thousand sum for each km. At what distance do the two taxis cost the same? When is each taxi cheaper?
\end{example}
\begin{itemize}
\item $1$ km: A — $6$, B — $8$ thousand sum;
\item $3$ km: A — $10$, B — $10$ thousand sum;
\item $5$ km: A — $14$, B — $12$ thousand sum.
\end{itemize}
Trying every distance one by one is awkward. If we write the price as a \emph{function} of the distance and look at both formulas together, the answer comes straight away.`,
      steps: [
        {
          say: r`A real-life question. There are two taxis. Taxi A costs 4 thousand sum to call plus 2 thousand per kilometre. Taxi B costs 7 thousand to call plus 1 thousand per kilometre. Which is cheaper? Let's make a table: for 1 kilometre A is cheaper, but for 5 kilometres B is cheaper!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A: $4 + 2x$ (thousand sum)', color: BLUE },
            { type: 'write', text: 'B: $7 + x$ (thousand sum)', color: BLUE },
            { type: 'write', text: '$x = 1$: $6$ and $8$' },
            { type: 'write', text: '$x = 5$: $14$ and $12$' },
          ],
        },
        {
          say: r`So somewhere in between the prices are equal. At what distance? Have a guess. Today we'll learn to answer questions like this exactly, using graphs and systems of equations.`,
          board: [
            { type: 'write', text: '$4 + 2x = 7 + x$ — when?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. linear function */
    {
      materialLatex: r`\begin{definition}
A function given by the formula $y = kx + b$, where $k$ and $b$ are given numbers, is called a \textbf{linear function}. Its graph is a \textbf{straight line}. (In some tests it is written as $f(x) = mx + b$.)
\end{definition}
\begin{itemize}
\item $b$ is the starting value: when $x = 0$, $y = b$, so the line crosses the $y$-axis at the point $(0, b)$. It is called the \textbf{$y$-intercept}.
\item $k$ is the \textbf{slope} (gradient): how much $y$ changes when $x$ increases by one unit.
\end{itemize}
\begin{rule}
Two points are enough to draw a straight line. For the line through the points $(x_1, y_1)$ and $(x_2, y_2)$
\[ k = \frac{y_2 - y_1}{x_2 - x_1}. \]
\end{rule}
\begin{example}
Find the linear function whose graph passes through $A(1, 3)$ and $B(3, 7)$.
\end{example}
\begin{solution}
$k = \frac{7 - 3}{3 - 1} = 2$. Substitute $A$ into $y = 2x + b$: $3 = 2 + b$, $b = 1$. Answer: $y = 2x + 1$.
\end{solution}`,
      steps: [
        {
          say: r`A function of the form $y = kx + b$ is called a linear function. Its graph is always a straight line, so two points are enough. Let's draw $y = 2x - 1$: when $x = 0$, $y = -1$; when $x = 2$, $y = 3$. We plot the two points and draw the line through them.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Linear function: $y = kx + b$', color: BLUE },
            { type: 'box', color: RED },
            { type: 'axes' },
            { type: 'point', at: [0, -1], label: '(0, -1)' },
            { type: 'point', at: [2, 3], label: '(2, 3)' },
            { type: 'plot', expr: '2*x - 1' },
            { type: 'write', text: r`$y = 2x - 1$: $x = 0 \Rightarrow y = -1$` },
          ],
        },
        {
          say: r`Now what $b$ and $k$ mean. $b$ is where the line crosses the $y$-axis — here, minus one. And $k$ tells us how far $y$ goes up when $x$ moves one step to the right — here, 2. If we're given two points, we find $k$ by dividing the difference in $y$ by the difference in $x$.`,
          board: [
            { type: 'write', text: '$b$ — the $y$-intercept' },
            { type: 'formula', latex: r`k = \frac{y_2 - y_1}{x_2 - x_1}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$A(1, 3)$, $B(3, 7)$: $k = \frac{7 - 3}{3 - 1} = 2$` },
            {
              type: 'write',
              text: r`$3 = 2 \cdot 1 + b \Rightarrow b = 1$: $y = 2x + 1$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Try it. What is the slope of the line through $A(0, 1)$ and $B(2, -3)$? Take the differences in the same order.`,
          board: [],
          check: {
            question: r`Find the slope $k$ of the line through $A(0, 1)$ and $B(2, -3)$.`,
            choices: ['$-2$', '$2$', r`$-\frac{1}{2}$`, '$-1$'],
            answerIndex: 0,
            explanation: r`$k = \frac{-3 - 1}{2 - 0} = \frac{-4}{2} = -2$. The line goes down.`,
          },
        },
      ],
    },
    /* 4. discover */
    {
      materialLatex: r`Let's draw the graphs of $y = x$, $y = 2x$, $y = -x$ and $y = x + 3$ on one coordinate plane and compare them.
\begin{property}
\begin{itemize}
\item If $k > 0$, the function is \textbf{increasing}: the line goes up from left to right.
\item If $k < 0$, the function is \textbf{decreasing}: the line goes down from left to right.
\item The larger $|k|$ is, the steeper the line.
\item Lines with equal $k$ and different $b$ are \textbf{parallel}: $y = x$ and $y = x + 3$.
\end{itemize}
\end{property}`,
      steps: [
        {
          say: r`Let's do an experiment. On one plane I'll draw $y = x$, $y = 2x$ and $y = -x$. Look: when $k$ is positive the line goes up, and with $k = 2$ it's steeper. When $k$ is negative the line goes down. Now $y = x + 3$: it's parallel to $y = x$, just 3 units higher.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x', color: BLUE },
            { type: 'plot', expr: '2*x', color: GREEN },
            { type: 'plot', expr: '-x', color: RED },
            { type: 'plot', expr: 'x + 3', color: BLUE },
            { type: 'write', text: '$k > 0$ — increasing, $k < 0$ — decreasing' },
            { type: 'write', text: 'Larger $|k|$ — steeper' },
          ],
        },
        {
          say: r`Conclusion: $k$ controls how steep the line is, and $b$ controls how high it is. Lines with equal $k$ are parallel — they never meet. This fact will be very important for systems. So, which function is decreasing?`,
          board: [
            { type: 'write', text: 'Equal $k$, different $b$ — parallel', color: RED },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Which function is decreasing?`,
            choices: ['$y = -3x + 5$', '$y = 3x - 5$', '$y = x + 10$'],
            answerIndex: 0,
            explanation: r`A decreasing function has $k < 0$. Only $y = -3x + 5$ has $k = -3$.`,
          },
        },
      ],
    },
    /* 5. two-variable equation */
    {
      materialLatex: r`\begin{definition}
An equation of the form $ax + by = c$ is called a \textbf{linear equation in two variables}. Every pair $(x, y)$ that makes the equality true is a \textbf{solution} of it.
\end{definition}
\begin{example}
Solutions of the equation $2x + y = 4$: $(0, 4)$, $(1, 2)$, $(2, 0)$, $(3, -2)$, \dots — infinitely many.
\end{example}
If we make $y$ the subject of the equation, we get $y = -2x + 4$ — a linear function. So when $b \ne 0$ the graph of $ax + by = c$ is a straight line. It crosses the $y$-axis where $x = 0$: $y = \frac{c}{b}$.
\begin{remark}
If one variable is known, the other is found from an equation in one variable: in $3x - 2y = 5$, if $x = 3$, then $9 - 2y = 5$, $y = 2$.
\end{remark}`,
      steps: [
        {
          say: r`Now an equation in two variables: $2x + y = 4$. Its solution isn't a single number but a pair. $(0, 4)$ is a solution: $0 + 4 = 4$. $(1, 2)$ is a solution too, and so is $(2, 0)$. There are infinitely many solutions!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$2x + y = 4$', color: BLUE },
            { type: 'write', text: 'Solutions: $(0, 4)$, $(1, 2)$, $(2, 0)$, ...' },
            { type: 'axes' },
            { type: 'point', at: [0, 4], label: '(0, 4)' },
            { type: 'point', at: [1, 2], label: '(1, 2)' },
            { type: 'point', at: [2, 0], label: '(2, 0)' },
          ],
        },
        {
          say: r`Look, all the solutions lie on one line! Here's why: if we make $y$ the subject, we get $y = -2x + 4$ — a familiar linear function. So the graph of the equation $ax + by = c$ is a straight line.`,
          board: [
            { type: 'plot', expr: '-2*x + 4' },
            { type: 'write', text: '$y = -2x + 4$', color: GREEN },
            { type: 'write', text: 'The graph is a straight line', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`If one variable is given, finding the other is easy — substitute and solve a simple equation. In $3x - 2y = 5$, if $x = 3$, what is $y$?`,
          board: [{ type: 'write', text: '$3x - 2y = 5$, $x = 3$, $y = ?$' }],
          check: {
            question: r`In the equation $3x - 2y = 5$, $x = 3$. Find $y$.`,
            choices: ['$2$', '$-2$', '$7$', '$1$'],
            answerIndex: 0,
            explanation: r`$9 - 2y = 5 \Rightarrow -2y = -4 \Rightarrow y = 2$.`,
          },
        },
      ],
    },
    /* 6. systems */
    {
      materialLatex: r`\begin{definition}
When we need to find the pairs $(x, y)$ that satisfy two equations at the same time, we say we have a \textbf{system} of equations. Such a pair is a \textbf{solution} of the system.
\end{definition}
\begin{rule}[methods of solving]
\begin{enumerate}
\item \textbf{Graphical method}: draw both lines; the point where they intersect is the solution.
\item \textbf{Substitution}: make one variable the subject of one equation and substitute it into the other.
\item \textbf{Elimination}: add the equations (multiplying by a number first if needed) so that one variable disappears.
\end{enumerate}
\end{rule}
\begin{example}
$x + y = 5$, $\ x - y = 1$. Add them: $2x = 6$, $x = 3$; then $y = 5 - 3 = 2$. Solution: $(3, 2)$.
\end{example}
\begin{theorem}[number of solutions]
If the lines intersect — one solution; if they are parallel — no solution; if they are the same line — infinitely many solutions. For $a_1x + b_1y = c_1$, $a_2x + b_2y = c_2$, if $\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$, the lines are parallel and there is no solution.
\end{theorem}`,
      steps: [
        {
          say: r`Now the main question: a pair that satisfies two equations at once. This is called a system of equations. For example, $x + y = 5$ and $x - y = 1$. With the graphical method we draw both lines: $y = 5 - x$ and $y = x - 1$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\begin{cases} x + y = 5 \\ x - y = 1 \end{cases}` },
            { type: 'axes' },
            { type: 'plot', expr: '5 - x', color: BLUE },
            { type: 'plot', expr: 'x - 1', color: GREEN },
          ],
        },
        {
          say: r`Look, the lines intersect at one point — $(3, 2)$. This point lies on both lines, so it satisfies both equations. Let's check: $3 + 2 = 5$ and $3 - 2 = 1$. Correct!`,
          board: [
            { type: 'point', at: [3, 2], label: '(3, 2)' },
            { type: 'write', text: 'Intersection: $(3, 2)$', color: RED },
            { type: 'write', text: '$3 + 2 = 5$ ✓, $3 - 2 = 1$ ✓', color: GREEN },
          ],
        },
        {
          say: r`A graph isn't always accurate, so we need algebraic methods. Elimination: if we add the equations, $y$ and minus $y$ cancel: $2x = 6$, $x = 3$. Substitution: from the first equation we take $y = 5 - x$ and substitute it into the second: $x - (5 - x) = 1$, and again $x = 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Elimination: $(x + y) + (x - y) = 5 + 1$', color: BLUE },
            { type: 'write', text: r`$2x = 6 \Rightarrow x = 3$, $y = 2$` },
            { type: 'write', text: 'Substitution: $y = 5 - x$', color: BLUE },
            { type: 'write', text: r`$x - (5 - x) = 1 \Rightarrow 2x = 6$` },
          ],
        },
        {
          say: r`About the number of solutions. If the lines intersect — one solution. If they're parallel — they never meet, so no solution. If they're the same line — every point is shared, so infinitely many solutions. Question: how many solutions does the system $y = 2x + 1$ and $y = 2x - 3$ have?`,
          board: [
            { type: 'write', text: 'Intersect — $1$ solution' },
            { type: 'write', text: 'Parallel — no solution' },
            { type: 'write', text: 'Same line — infinitely many', color: RED },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`How many solutions does the system $y = 2x + 1$, $y = 2x - 3$ have?`,
            choices: ['No solution', 'One', 'Infinitely many'],
            answerIndex: 0,
            explanation: r`The slopes are equal ($k = 2$) and the $b$'s are different, so the lines are parallel and never intersect.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Solve the system $y = 2x - 1$, $\ 3x + y = 9$.
\end{example}
\begin{solution}
Substitute: $3x + 2x - 1 = 9 \Rightarrow 5x = 10 \Rightarrow x = 2$, $y = 3$. Answer: $(2, 3)$.
\end{solution}
\begin{example}
Solve the system $2x + 3y = 12$, $\ 5x - y = 13$.
\end{example}
\begin{solution}
Multiply the second equation by $3$: $15x - 3y = 39$. Add it to the first: $17x = 51$, $x = 3$. Then $y = 5 \cdot 3 - 13 = 2$. Answer: $(3, 2)$.
\end{solution}
\begin{example}[taxis]
A: $y = 4 + 2x$, B: $y = 7 + x$. When are the prices equal?
\end{example}
\begin{solution}
$4 + 2x = 7 + x \Rightarrow x = 3$, $y = 10$. Up to $3$ km taxi A is cheaper; after $3$ km taxi B is cheaper.
\end{solution}
\begin{example}[exam level]
For what value of $a$ does the system $ax + 2y = 5$, $\ 3x + 6y = 7$ have no solution?
\end{example}
\begin{solution}
Multiply the first equation by $3$: $3ax + 6y = 15$. Subtract the second: $(3a - 3)x = 8$. When $a = 1$, $0 \cdot x = 8$ — no solution. Check: $\frac{1}{3} = \frac{2}{6} \ne \frac{5}{7}$. Answer: $a = 1$.
\end{solution}`,
      steps: [
        {
          say: r`A staircase of examples. In the first one $y$ is already the subject: $y = 2x - 1$. We substitute it into the second equation and get an equation in one variable: $5x - 1 = 9$, $x = 2$. Then $y = 2 \cdot 2 - 1 = 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $y = 2x - 1$, $3x + y = 9$', color: BLUE },
            { type: 'write', text: '$3x + (2x - 1) = 9$' },
            { type: 'write', text: r`$5x = 10 \Rightarrow x = 2$` },
            { type: 'write', text: r`$y = 2 \cdot 2 - 1 = 3$; answer $(2, 3)$`, color: GREEN },
          ],
        },
        {
          say: r`The second is for elimination: $2x + 3y = 12$ and $5x - y = 13$. If we add them now, nothing cancels. So we multiply the second equation by 3 — the whole equation, including the right-hand side! Now $3y$ and $-3y$ cancel: $17x = 51$, $x = 3$, $y = 2$.`,
          board: [
            {
              type: 'write',
              text: r`2) $2x + 3y = 12$, $5x - y = 13 \quad | \cdot 3$`,
              color: BLUE,
            },
            { type: 'write', text: '$15x - 3y = 39$' },
            { type: 'write', text: r`$17x = 51 \Rightarrow x = 3$` },
            { type: 'write', text: '$y = 15 - 13 = 2$; answer $(3, 2)$', color: GREEN },
          ],
        },
        {
          say: r`The third is the taxi problem from the start of the lesson. A costs $4 + 2x$ and B costs $7 + x$. We set them equal: $x = 3$ kilometres, and the price is 10 thousand sum. On a graph the two lines cross at exactly this point: up to 3 kilometres A is cheaper, after that B is cheaper.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) Taxis: $4 + 2x = 7 + x$', color: BLUE },
            { type: 'write', text: '$x = 3$ km, $y = 10$ thousand sum', color: GREEN },
            { type: 'write', text: '$x < 3$: A is cheaper; $x > 3$: B is cheaper' },
          ],
        },
        {
          say: r`Now you solve a word problem. A class has 30 students, and there are 4 more girls than boys. Let the number of girls be $x$ and the number of boys $y$, and write a system: $x + y = 30$, $x - y = 4$.`,
          board: [{ type: 'formula', latex: r`\begin{cases} x + y = 30 \\ x - y = 4 \end{cases}` }],
          check: {
            question: r`A class has $30$ students, and there are $4$ more girls than boys. How many girls are in the class?`,
            choices: ['$17$', '$13$', '$15$', '$26$'],
            answerIndex: 0,
            explanation: r`Add the equations: $2x = 34$, $x = 17$ girls; $y = 30 - 17 = 13$ boys. Check: $17 - 13 = 4$.`,
          },
        },
        {
          say: r`And exam level: for what value of $a$ does the system have no solution? We multiply the first equation by 3 and subtract the second — $y$ disappears: $(3a - 3)x = 8$. If $a = 1$, we get $0 \cdot x = 8$ — no solution. On a graph, these are two parallel lines.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) $ax + 2y = 5$, $3x + 6y = 7$', color: BLUE },
            { type: 'write', text: '$3ax + 6y = 15$' },
            { type: 'write', text: '$(3a - 3)x = 8$' },
            { type: 'write', text: r`$a = 1$: $0 \cdot x = 8$ — no solution`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check: when $a = 1$ the ratio of the coefficients is $\frac{1}{3} = \frac{2}{6}$, but the ratio of the constants is $\frac{5}{7}$ — different. So the lines are parallel but not the same line. Look, parallel lines never meet.`,
          board: [
            { type: 'formula', latex: r`\frac{1}{3} = \frac{2}{6} \ne \frac{5}{7}` },
            { type: 'axes' },
            { type: 'plot', expr: '-x/2 + 2.5', color: BLUE },
            { type: 'plot', expr: '-x/2 + 7/6', color: RED },
          ],
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Mixing up the order of the points when finding $k$. $A(1, 2)$, $B(3, 8)$: $k = \frac{8 - 2}{1 - 3} = -3$ is \emph{wrong}. Use the same order on top and bottom: $k = \frac{8 - 2}{3 - 1} = 3$.
\end{remark}
\begin{remark}[Mistake 2]
Multiplying only the left-hand side when multiplying an equation by a number: $2x + y = 5 \;|\cdot 3 \Rightarrow 6x + 3y = 5$ is \emph{wrong}. Correct: $6x + 3y = 15$.
\end{remark}
\begin{remark}[Mistake 3]
Writing only $x$ in the answer. The solution of a system is a \textbf{pair} $(x, y)$; find both values and check them in both equations.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: mixing up the order in the slope. For $A(1, 2)$, $B(3, 8)$ people write $8 - 2$ on top but $1 - 3$ on the bottom and get $-3$. Wrong! If you subtract $A$ from $B$ on top, do the same on the bottom: $k = 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$k = \frac{8 - 2}{1 - 3} = -3$ ✗`, color: RED },
            { type: 'write', text: r`$k = \frac{8 - 2}{3 - 1} = 3$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake: forgetting the right-hand side when multiplying an equation by a number. If we multiply $2x + y = 5$ by 3, we get $6x + 3y = 15$, not 5. The third mistake: stopping after finding only $x$. The solution of a system is a pair — write both numbers.`,
          board: [
            { type: 'write', text: r`$2x + y = 5 \;|\cdot 3$: $6x + 3y = 5$ ✗`, color: RED },
            { type: 'write', text: '$6x + 3y = 15$ ✓', color: GREEN },
            { type: 'write', text: 'The answer is a pair $(x, y)$!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Solve this one without mistakes: $x + y = 7$ and $2x - y = 5$. Choose the complete answer.`,
          board: [{ type: 'formula', latex: r`\begin{cases} x + y = 7 \\ 2x - y = 5 \end{cases}` }],
          check: {
            question: r`Find the solution of the system $x + y = 7$, $2x - y = 5$.`,
            choices: ['$(4, 3)$', '$(3, 4)$', '$x = 4$'],
            answerIndex: 0,
            explanation: r`Add the equations: $3x = 12$, $x = 4$; $y = 7 - 4 = 3$. The answer is the pair $(4, 3)$: $4 + 3 = 7$, $8 - 3 = 5$. $(3, 4)$ does not satisfy the second equation.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $y = kx + b$ is a linear function whose graph is a straight line; $b$ is the $y$-intercept, $k = \frac{y_2 - y_1}{x_2 - x_1}$.
\item $k > 0$ — increasing, $k < 0$ — decreasing; lines with equal $k$ are parallel.
\item The solutions of $ax + by = c$ are the pairs $(x, y)$ on a line.
\item Systems: graphical method, substitution, elimination; the number of solutions is $1$, $0$ or infinitely many.
\end{itemize}
\textbf{Coming up next:} quadratic functions and parabolas, systems of inequalities, word problems with linear models.`,
      steps: [
        {
          say: r`Let's sum up. The graph of the linear function $y = kx + b$ is a straight line: $b$ is its height and $k$ is its steepness. The solutions of an equation in two variables also lie on a line. The solution of a system is the point where two lines intersect.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`y = kx + b, \quad k = \frac{y_2 - y_1}{x_2 - x_1}` },
            { type: 'write', text: 'System: substitution or elimination' },
            { type: 'write', text: 'Intersect — 1, parallel — 0, same line — infinite' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`This knowledge is the key to many real-life problems: comparing price plans, mixtures, motion problems. Later on we'll study quadratic functions and inequalities. Now do the exercises — good luck!`,
          board: [{ type: 'write', text: 'Next: quadratic functions, inequalities', color: GREEN }],
        },
      ],
    },
  ],
};
