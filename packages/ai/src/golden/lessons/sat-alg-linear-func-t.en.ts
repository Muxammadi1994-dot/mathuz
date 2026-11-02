import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Digital SAT. Linear functions — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-alg-linear-func-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Linear Functions (Digital SAT)',
    objectives: [
      'Evaluate $f(x) = mx + b$ and solve $f(x) = k$ without confusing the two',
      'Find the slope and the equation of a linear function from two points, a table or a graph',
      'Interpret the slope and the $y$-intercept in a real-world context',
      'Use parallel and perpendicular slopes',
      'Recognise SAT traps and use shortcuts such as equal steps and Desmos regression',
    ],
    prerequisites: [
      'Linear equations in one variable',
      'The coordinate plane',
      'Operations with negative numbers and fractions',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: function notation',
        goal: 'Refresh what $f(x)$ means and how to evaluate a function',
        keyPoints: [
          'A function assigns one output to each input',
          '$f(3)$ means: replace $x$ by $3$',
          'Use parentheses for negative inputs',
        ],
        exampleIdeas: ['$f(x) = 2x + 1$, $f(3) = 7$', '$f(x) = -3x + 4$, $f(-2) = 10$'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'A taxi fare grows at a constant rate',
        goal: 'See from a table that a linear function changes by the same amount for each unit step',
        keyPoints: ['Starting value plus a constant rate', 'Constant rate of change means linear'],
        exampleIdeas: ['Fare 3 dollars + 2 dollars per mile: 3, 5, 7, 9'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Linear function: slope and initial value',
        goal: 'Define $f(x) = mx + b$ and the meaning of $m$ and $b$, and see the graph',
        keyPoints: [
          '$m$ = change in $f$ when $x$ increases by $1$',
          '$b = f(0)$, the $y$-intercept',
          'The graph is a line',
        ],
        exampleIdeas: [
          '$f(x) = 2x + 1$: points $(0, 1)$, $(1, 3)$',
          '$f(x) = 5 - 2x$: $m = -2$, $b = 5$',
        ],
      },
      {
        id: 'two-points',
        kind: 'method',
        title: 'Slope and equation from two points',
        goal: 'Compute the slope with the formula and then find $b$',
        keyPoints: [
          r`$m = \frac{y_2 - y_1}{x_2 - x_1}$`,
          'Substitute one point to find $b$',
          'Check with the other point',
        ],
        exampleIdeas: ['$(1, 3)$, $(4, 9)$: $f(x) = 2x + 1$', '$(-2, 5)$, $(2, -3)$: $m = -2$'],
      },
      {
        id: 'table-graph',
        kind: 'method',
        title: 'Reading a table or a graph',
        goal: 'Extract $m$ and $b$ from a table and from a drawn line',
        keyPoints: [
          'Table: divide the change in $f$ by the change in $x$',
          'Graph: read the $y$-intercept, then rise over run',
          r`Desmos: a table of points and the regression $y_1 \sim mx_1 + b$`,
        ],
        exampleIdeas: [
          '$x$: 2, 5, 8; $f$: 7, 13, 19 → $f(x) = 2x + 3$',
          'line through $(0, 3)$ and $(2, -1)$',
        ],
      },
      {
        id: 'interpret',
        kind: 'theorem',
        title: 'Interpreting $m$ and $b$; parallel and perpendicular lines',
        goal: 'Read the meaning of slope and intercept in context and use slope relations between lines',
        keyPoints: [
          '$b$: the value at the start; $m$: the change per unit, with units',
          'Negative slope: decreases at a constant rate',
          'Parallel: equal slopes; perpendicular: $m_1 m_2 = -1$',
        ],
        exampleIdeas: [
          '$C(t) = 45t + 120$: fee 120, 45 per hour',
          '$V(t) = 800 - 35t$: drains 35 liters per minute',
          r`perpendicular to $y = \frac{2}{3}x + 1$: $m = -\frac{3}{2}$`,
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder: solve $f(x) = k$ → word problem → equal-steps shortcut → perpendicular line → unknown coefficient',
        keyPoints: [
          'Input versus output',
          'Linear model from two data points',
          'Equal steps in $x$ give equal changes in $f$',
          'Perpendicular line through a point',
          'Find a coefficient, then evaluate',
        ],
        exampleIdeas: [
          r`$f(x) = 4x - 7 = 13 \to x = 5$`,
          '3 miles 11 dollars, 8 miles 21 dollars → 12 miles 29 dollars',
          r`$f(2) = 5$, $f(6) = 17 \to f(10) = 29$`,
          r`$\perp y = 2x + 5$ through $(4, 1)$: $y = -\frac{1}{2}x + 3$`,
          r`$f(x) = ax + 3$, $f(4) = 11 \to f(-1) = 1$`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the most common errors with slopes and function notation',
        keyPoints: [
          'Run over rise instead of rise over run',
          'Subtracting coordinates in different orders',
          'Confusing $f(x) = 9$ with $f(9)$',
        ],
        exampleIdeas: [
          r`$(1, 2)$, $(3, 8)$: $m = 3$, not $\frac{1}{3}$ or $-3$`,
          r`$f(x) = 2x + 1 = 9 \to x = 4$, not $19$`,
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the main ideas and connect them to the next SAT topics',
        keyPoints: [
          'A linear function $f(x) = mx + b$ changes by the constant amount $m$ for every unit increase in $x$, and $b = f(0)$ is its starting value.',
          r`The slope through two points is $m = \frac{y_2 - y_1}{x_2 - x_1}$, and substituting one point then gives $b$.`,
          'In context $m$ is a rate with units and $b$ is the initial amount, parallel lines share a slope, and perpendicular slopes multiply to $-1$.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A \textbf{function} assigns exactly one output to each input. In the notation $f(x)$, the letter $f$ names the function and $x$ is the input.
\begin{remark}
$f(3)$ means: replace every $x$ in the formula by $3$. For a negative input, use parentheses: if $f(x) = -3x + 4$, then $f(-2) = -3 \cdot (-2) + 4 = 10$.
\end{remark}
\begin{example}
$f(x) = 2x + 1$: \quad $f(3) = 2 \cdot 3 + 1 = 7$, \quad $f(0) = 1$.
\end{example}`,
      steps: [
        {
          say: r`Welcome! Linear functions are one of the most tested ideas on the Digital SAT — in pure algebra, in word problems and in graphs. First a reminder about notation: $f(x)$ is the output of the function $f$ for the input $x$.`,
          board: [
            { type: 'write', text: 'Function notation', color: BLUE },
            { type: 'write', text: r`$f(x)$ = output for input $x$` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`To evaluate, replace $x$ everywhere. Look: $f(x) = 2x + 1$, so $f(3) = 2 \cdot 3 + 1 = 7$. For negative inputs, always write parentheses — that is where sign errors come from.`,
          board: [
            { type: 'write', text: r`$f(x) = 2x + 1$` },
            { type: 'write', text: r`$f(3) = 2 \cdot 3 + 1 = 7$`, color: GREEN },
          ],
        },
        {
          say: r`Your turn. Evaluate this one with a negative input. Parentheses first!`,
          board: [{ type: 'write', text: r`$f(x) = -3x + 4$, $f(-2) = ?$`, color: RED }],
          check: {
            question: r`If $f(x) = -3x + 4$, what is $f(-2)$?`,
            choices: [r`$-2$`, r`$-10$`, r`$10$`, r`$2$`],
            answerIndex: 2,
            explanation: r`$f(-2) = -3 \cdot (-2) + 4 = 6 + 4 = 10$. Forgetting that negative times negative is positive gives $-2$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A taxi charges $3$ dollars to start the ride plus $2$ dollars per mile. Let $C(x)$ be the fare for $x$ miles.
\[ \begin{array}{c|cccc} x & 0 & 1 & 2 & 3 \\ \hline C(x) & 3 & 5 & 7 & 9 \end{array} \]
\end{example}
Each additional mile adds the same $2$ dollars. A quantity that changes by the \emph{same amount} for each unit step is described by a \textbf{linear function}: $C(x) = 2x + 3$.`,
      steps: [
        {
          say: r`Imagine a taxi: 3 dollars to get in, then 2 dollars per mile. Zero miles cost 3, one mile 5, two miles 7, three miles 9. What do you notice about the fares?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Taxi: 3 dollars + 2 dollars per mile', color: BLUE },
            { type: 'write', text: r`$x$: 0, 1, 2, 3 (miles)` },
            { type: 'write', text: r`$C$: 3, 5, 7, 9 (dollars)` },
          ],
        },
        {
          say: r`Every extra mile adds exactly 2 dollars — a constant rate of change. That is the signature of a linear function: start at 3, add 2 per mile, so $C(x) = 2x + 3$.`,
          board: [
            { type: 'write', text: '+2 each step = constant rate', color: RED },
            { type: 'write', text: r`$C(x) = 2x + 3$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
A \textbf{linear function} has the form $f(x) = mx + b$, where $m$ and $b$ are constants.
\begin{itemize}
\item $m$ is the \textbf{slope}: the change in $f(x)$ when $x$ increases by $1$.
\item $b = f(0)$ is the \textbf{initial value}, the $y$-intercept of the graph.
\end{itemize}
\end{definition}
The graph of a linear function is a straight line. If $m > 0$ the line rises from left to right, if $m < 0$ it falls, and if $m = 0$ it is horizontal.
\begin{example}
$f(x) = 2x + 1$ passes through $(0, 1)$ and $(1, 3)$: one step right, two steps up.
\end{example}`,
      steps: [
        {
          say: r`Now the definition. A linear function is $f(x) = mx + b$. The slope $m$ tells how much the output changes when $x$ grows by one. The number $b$ is the value at $x = 0$ — where the graph crosses the $y$-axis.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Linear function', color: BLUE },
            { type: 'formula', latex: r`f(x) = mx + b` },
            { type: 'write', text: r`$m$ = change per 1 unit of $x$ (slope)` },
            { type: 'write', text: r`$b = f(0)$ = initial value` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let me draw $f(x) = 2x + 1$. It starts at $(0, 1)$ on the $y$-axis; one step right, two steps up, and we reach $(1, 3)$. Positive slope — the line rises from left to right.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '2*x + 1', color: BLUE },
            { type: 'point', at: [0, 1], label: '(0, 1)' },
            { type: 'point', at: [1, 3], label: '(1, 3)' },
          ],
        },
        {
          say: r`The SAT often writes the terms in an unusual order to trick you. Find the slope and initial value here.`,
          board: [{ type: 'write', text: r`$f(x) = 5 - 2x$`, color: RED }],
          check: {
            question: r`For $f(x) = 5 - 2x$, what are the slope and the initial value?`,
            choices: [
              r`slope $5$, initial value $-2$`,
              r`slope $-2$, initial value $5$`,
              r`slope $2$, initial value $5$`,
              r`slope $-5$, initial value $2$`,
            ],
            answerIndex: 1,
            explanation: r`$5 - 2x = -2x + 5$. The slope is the coefficient of $x$, which is $-2$; the initial value is $f(0) = 5$.`,
          },
        },
      ],
    },
    /* 4. two points */
    {
      materialLatex: r`\begin{rule}[slope from two points]
For points $(x_1, y_1)$ and $(x_2, y_2)$ with $x_1 \ne x_2$:
\[ m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{\text{rise}}{\text{run}}. \]
Then find $b$ by substituting one point into $y = mx + b$.
\end{rule}
\begin{example}
Find the linear function through $(1, 3)$ and $(4, 9)$.
\end{example}
\begin{solution}
$m = \frac{9 - 3}{4 - 1} = \frac{6}{3} = 2$. From $3 = 2 \cdot 1 + b$ we get $b = 1$. So $f(x) = 2x + 1$. Check: $2 \cdot 4 + 1 = 9$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Often you are given two points, not a formula. The slope is rise over run: the change in $y$ divided by the change in $x$. Subtract in the same order on top and bottom.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Slope from two points', color: BLUE },
            { type: 'formula', latex: r`m = \frac{y_2 - y_1}{x_2 - x_1}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Example: $(1, 3)$ and $(4, 9)$. Rise is $9 - 3 = 6$, run is $4 - 1 = 3$, so $m = 2$. Now plug one point into $y = 2x + b$: $3 = 2 + b$, so $b = 1$. The function is $f(x) = 2x + 1$; check with the other point: $8 + 1 = 9$.`,
          board: [
            { type: 'write', text: r`$(1, 3)$, $(4, 9)$`, color: BLUE },
            { type: 'formula', latex: r`m = \frac{9 - 3}{4 - 1} = \frac{6}{3} = 2` },
            { type: 'write', text: r`$3 = 2 \cdot 1 + b \Rightarrow b = 1$` },
            { type: 'write', text: r`$f(x) = 2x + 1$`, color: GREEN },
          ],
        },
        {
          say: r`Now you. Watch the negative coordinates — use parentheses when you subtract.`,
          board: [{ type: 'write', text: r`$(-2, 5)$ and $(2, -3)$: $m = ?$` }],
          check: {
            question: r`What is the slope of the line through $(-2, 5)$ and $(2, -3)$?`,
            choices: [r`$-2$`, r`$2$`, r`$-\frac{1}{2}$`, r`$\frac{1}{2}$`],
            answerIndex: 0,
            explanation: r`$m = \frac{-3 - 5}{2 - (-2)} = \frac{-8}{4} = -2$. The line falls as $x$ increases.`,
          },
        },
      ],
    },
    /* 5. table and graph */
    {
      materialLatex: r`\begin{example}[table]
\[ \begin{array}{c|ccc} x & 2 & 5 & 8 \\ \hline f(x) & 7 & 13 & 19 \end{array} \]
\end{example}
\begin{solution}
When $x$ increases by $3$, $f(x)$ increases by $6$, so $m = \frac{6}{3} = 2$. From $7 = 2 \cdot 2 + b$, $b = 3$: $f(x) = 2x + 3$.
\end{solution}
\begin{example}[graph]
A line passes through $(0, 3)$ and $(2, -1)$. The $y$-intercept is $3$; from $(0, 3)$ to $(2, -1)$ the line goes $2$ right and $4$ down, so $m = \frac{-4}{2} = -2$ and $f(x) = -2x + 3$.
\end{example}
\begin{remark}[Desmos]
Enter the table in Desmos (add a table, type the $x_1$ and $y_1$ columns), then type $y_1 \sim mx_1 + b$. Desmos reports $m$ and $b$ instantly.
\end{remark}`,
      steps: [
        {
          say: r`Tables are just lists of points. Here $x$ goes 2, 5, 8 and $f$ goes 7, 13, 19. Each step of 3 in $x$ adds 6 to $f$, so the slope is 2. Then $7 = 2 \cdot 2 + b$ gives $b = 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x$: 2, 5, 8; $f(x)$: 7, 13, 19`, color: BLUE },
            { type: 'formula', latex: r`m = \frac{13 - 7}{5 - 2} = \frac{6}{3} = 2` },
            { type: 'write', text: r`$7 = 4 + b \Rightarrow b = 3$` },
            { type: 'write', text: r`$f(x) = 2x + 3$`, color: GREEN },
          ],
        },
        {
          say: r`From a graph: first read the $y$-intercept, then count rise over run between two clear grid points. Here is a line through $(0, 3)$ and $(2, -1)$. Which function is it?`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '-2*x + 3', color: BLUE },
            { type: 'point', at: [0, 3], label: '(0, 3)' },
            { type: 'point', at: [2, -1], label: '(2, -1)' },
          ],
          check: {
            question: r`Which function is graphed: a line through $(0, 3)$ and $(2, -1)$?`,
            choices: [
              r`$f(x) = 2x + 3$`,
              r`$f(x) = -\frac{1}{2}x + 3$`,
              r`$f(x) = 3x - 2$`,
              r`$f(x) = -2x + 3$`,
            ],
            answerIndex: 3,
            explanation: r`The $y$-intercept is $3$. From $(0, 3)$ to $(2, -1)$: run $2$, rise $-4$, so $m = -2$. Thus $f(x) = -2x + 3$.`,
          },
        },
        {
          say: r`Desmos tip for tables: add a table, type the points, then type $y_1 \sim mx_1 + b$ with a tilde. Desmos fits the line and shows $m$ and $b$. It is perfect when the numbers are ugly.`,
          board: [
            { type: 'write', text: 'Desmos: table + regression', color: BLUE },
            { type: 'write', text: r`type $y_1 \sim mx_1 + b$ → reads $m$, $b$`, color: GREEN },
          ],
        },
      ],
    },
    /* 6. interpret, parallel, perpendicular */
    {
      materialLatex: r`\begin{theorem}[meaning of $m$ and $b$ in context]
If a quantity is modelled by $f(x) = mx + b$, then $b$ is the value when $x = 0$ (the starting amount, the fixed fee), and $m$ is the change in the quantity per one unit of $x$ (a rate, with units "output per input").
\end{theorem}
\begin{example}
A repair costs $C(t) = 45t + 120$ dollars for $t$ hours. The $120$ is the fixed fee in dollars; the $45$ is the cost per hour.
\end{example}
\begin{example}
A tank holds $V(t) = 800 - 35t$ liters after $t$ minutes. It started with $800$ liters and loses $35$ liters per minute.
\end{example}
\begin{theorem}[parallel and perpendicular lines]
Non-vertical lines with slopes $m_1$ and $m_2$ are parallel if and only if $m_1 = m_2$, and perpendicular if and only if $m_1 m_2 = -1$, that is, $m_2 = -\frac{1}{m_1}$.
\end{theorem}`,
      steps: [
        {
          say: r`The SAT loves to ask "what does this number mean?". Look at $C(t) = 45t + 120$, the cost of a repair. At $t = 0$ the cost is 120 — a fixed fee. Each hour adds 45 — the hourly rate. Always say the units.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$C(t) = 45t + 120$ (dollars, $t$ hours)`, color: BLUE },
            { type: 'write', text: '120 = fixed fee (value at t = 0)' },
            { type: 'write', text: '45 = dollars per hour (rate)' },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Now a negative slope. A tank holds $V(t) = 800 - 35t$ liters after $t$ minutes. What does $35$ mean in this context?`,
          board: [{ type: 'write', text: r`$V(t) = 800 - 35t$ (liters, $t$ minutes)` }],
          check: {
            question: r`In $V(t) = 800 - 35t$, what does $35$ represent?`,
            choices: [
              'The tank empties in 35 minutes',
              'The tank initially holds 35 liters',
              'The tank loses 35 liters each minute',
              'The tank holds 35 liters after 800 minutes',
            ],
            answerIndex: 2,
            explanation: r`The slope is $-35$: each minute the volume changes by $-35$ liters. The $800$ is the initial volume.`,
          },
        },
        {
          say: r`Two more facts about slopes. Parallel lines have equal slopes. Perpendicular lines have slopes whose product is negative one — flip the fraction and change the sign.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`parallel: $m_1 = m_2$`, color: BLUE },
            { type: 'write', text: r`perpendicular: $m_1 m_2 = -1$`, color: BLUE },
            { type: 'formula', latex: r`m_2 = -\frac{1}{m_1}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Quick check on this rule: flip and change the sign.`,
          board: [{ type: 'formula', latex: r`y = \frac{2}{3}x + 1, \quad m_{\perp} = ?` }],
          check: {
            question: r`What is the slope of a line perpendicular to $y = \frac{2}{3}x + 1$?`,
            choices: [r`$\frac{3}{2}$`, r`$-\frac{3}{2}$`, r`$-\frac{2}{3}$`, r`$\frac{2}{3}$`],
            answerIndex: 1,
            explanation: r`Flip $\frac{2}{3}$ to $\frac{3}{2}$ and change the sign: $-\frac{3}{2}$. Check: $\frac{2}{3} \cdot \left(-\frac{3}{2}\right) = -1$ ✓.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$f(x) = 4x - 7$. For what value of $x$ is $f(x) = 13$?
\end{example}
\begin{solution}
$4x - 7 = 13$, so $4x = 20$ and $x = 5$. (Computing $f(13) = 45$ answers a different question.)
\end{solution}
\begin{example}[taxi]
A fare is a linear function of distance. A $3$-mile ride costs $11$ dollars and an $8$-mile ride costs $21$ dollars. How much does a $12$-mile ride cost?
\end{example}
\begin{solution}
$m = \frac{21 - 11}{8 - 3} = 2$ dollars per mile; $b = 11 - 2 \cdot 3 = 5$. $C(12) = 2 \cdot 12 + 5 = 29$ dollars.
\end{solution}
\begin{example}[equal steps]
$f$ is linear, $f(2) = 5$ and $f(6) = 17$. Find $f(10)$.
\end{example}
\begin{solution}
From $x = 2$ to $x = 6$ the output grows by $12$. From $6$ to $10$ is the same step, so it grows by $12$ again: $f(10) = 29$.
\end{solution}
\begin{example}[perpendicular]
Find the line perpendicular to $y = 2x + 5$ through $(4, 1)$.
\end{example}
\begin{solution}
$m = -\frac{1}{2}$. From $1 = -\frac{1}{2} \cdot 4 + b$, $b = 3$. So $y = -\frac{1}{2}x + 3$.
\end{solution}
\begin{example}[SAT]
$f(x) = ax + 3$ and $f(4) = 11$. Find $f(-1)$.
\end{example}
\begin{solution}
$4a + 3 = 11$, $a = 2$. Then $f(-1) = -2 + 3 = 1$.
\end{solution}`,
      steps: [
        {
          say: r`Example ladder. First: $f(x) = 4x - 7$; for what $x$ is $f(x) = 13$? Careful — this is not $f(13)$! We set the output equal to 13 and solve: $4x = 20$, $x = 5$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $f(x) = 4x - 7$, $f(x) = 13$`, color: BLUE },
            { type: 'write', text: r`$4x - 7 = 13 \Rightarrow 4x = 20$` },
            { type: 'write', text: r`$x = 5$`, color: GREEN },
          ],
        },
        {
          say: r`A word problem: 3 miles cost 11 dollars, 8 miles cost 21. The slope is the change in cost over the change in miles: 10 over 5, 2 dollars per mile. The fee is $11 - 6 = 5$. So 12 miles cost $24 + 5 = 29$ dollars.`,
          board: [
            { type: 'write', text: r`2) $(3, 11)$, $(8, 21)$; $C(12) = ?$`, color: BLUE },
            { type: 'formula', latex: r`m = \frac{21 - 11}{8 - 3} = 2, \quad b = 11 - 6 = 5` },
            { type: 'write', text: r`$C(12) = 2 \cdot 12 + 5 = 29$`, color: GREEN },
          ],
        },
        {
          say: r`Now an SAT shortcut. $f(2) = 5$ and $f(6) = 17$; find $f(10)$. Equal steps in $x$ give equal changes in $f$. From 2 to 6 the output grew by 12; from 6 to 10 is the same step, so add 12 again: 29.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $f(2) = 5$, $f(6) = 17$, $f(10) = ?$`, color: BLUE },
            { type: 'write', text: r`$x$: $2 \to 6 \to 10$ (steps of 4)` },
            { type: 'write', text: r`$f$: $5 \to 17 \to 29$ (+12 each)`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`A perpendicular line: perpendicular to $y = 2x + 5$, passing through $(4, 1)$. The slope is negative one half. Plug in the point: $1 = -2 + b$, so $b = 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $\perp$ to $y = 2x + 5$, through $(4, 1)$`, color: BLUE },
            { type: 'formula', latex: r`m = -\frac{1}{2}, \quad 1 = -\frac{1}{2} \cdot 4 + b` },
            { type: 'formula', latex: r`b = 3, \quad y = -\frac{1}{2}x + 3` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Last rung on your own. First use the given value to find $a$, then evaluate the function at the new input.`,
          board: [
            { type: 'write', text: r`5) $f(x) = ax + 3$, $f(4) = 11$, $f(-1) = ?$`, color: BLUE },
          ],
          check: {
            question: r`If $f(x) = ax + 3$ and $f(4) = 11$, what is $f(-1)$?`,
            choices: [r`$1$`, r`$5$`, r`$-1$`, r`$2$`],
            answerIndex: 0,
            explanation: r`$4a + 3 = 11$ gives $a = 2$. Then $f(-1) = 2 \cdot (-1) + 3 = 1$. The trap $2$ is the value of $a$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: run over rise]
For $(1, 2)$ and $(3, 8)$: $m = \frac{8 - 2}{3 - 1} = 3$. Writing $\frac{3 - 1}{8 - 2} = \frac{1}{3}$ inverts the slope.
\end{remark}
\begin{remark}[mistake 2: mixed order]
$\frac{8 - 2}{1 - 3} = -3$ is wrong: subtract the coordinates of the \emph{same} point first on top and on the bottom.
\end{remark}
\begin{remark}[mistake 3: input versus output]
For $f(x) = 2x + 1$: "$f(x) = 9$" asks for an input, $x = 4$; "$f(9)$" asks for an output, $19$. The SAT puts both numbers among the choices.
\end{remark}`,
      steps: [
        {
          say: r`Now the traps. First: the slope is rise over run — $y$ on top. For $(1, 2)$ and $(3, 8)$ the slope is 6 over 2, which is 3. Writing run over rise gives one third. And subtract in the same order: $\frac{8 - 2}{1 - 3}$ gives the wrong sign.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(1, 2)$, $(3, 8)$`, color: BLUE },
            {
              type: 'write',
              text: r`$\frac{3 - 1}{8 - 2} = \frac{1}{3}$ ✗ (run over rise)`,
              color: RED,
            },
            { type: 'write', text: r`$\frac{8 - 2}{1 - 3} = -3$ ✗ (mixed order)`, color: RED },
            { type: 'write', text: r`$\frac{8 - 2}{3 - 1} = 3$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Second trap: input versus output. If $f(x) = 2x + 1$ and the question says $f(x) = 9$, you solve for $x$ and get 4. If it says $f(9)$, you substitute and get 19. Both numbers will be among the choices.`,
          board: [
            { type: 'write', text: r`$f(x) = 9$: $2x + 1 = 9 \Rightarrow x = 4$`, color: GREEN },
            { type: 'write', text: r`$f(9) = 2 \cdot 9 + 1 = 19$`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Test yourself on the slope formula, keeping both the order and the signs correct.`,
          board: [{ type: 'write', text: r`$(2, 7)$ and $(5, 1)$: $m = ?$` }],
          check: {
            question: r`What is the slope of the line through $(2, 7)$ and $(5, 1)$?`,
            choices: [r`$2$`, r`$-\frac{1}{2}$`, r`$-2$`, r`$\frac{1}{2}$`],
            answerIndex: 2,
            explanation: r`$m = \frac{1 - 7}{5 - 2} = \frac{-6}{3} = -2$. Run over rise would give $-\frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $f(x) = mx + b$: $m$ is the change per unit of $x$, $b = f(0)$ is the initial value.
\item Slope through two points: $m = \frac{y_2 - y_1}{x_2 - x_1}$; then substitute a point to find $b$.
\item In context: $b$ is the starting amount, $m$ the rate (with units); negative $m$ means a constant decrease.
\item Parallel: $m_1 = m_2$. Perpendicular: $m_1 m_2 = -1$.
\item $f(x) = k$ asks for an input; $f(k)$ asks for an output.
\end{itemize}
\textbf{Next topics:} linear equations in two variables and systems of linear equations, where lines meet.`,
      steps: [
        {
          say: r`Let us sum up. A linear function $f(x) = mx + b$ changes by $m$ for each unit of $x$, and $b$ is its value at zero. From two points: rise over run, then substitute a point for $b$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$f(x) = mx + b$: rate $m$, start $b = f(0)$` },
            { type: 'formula', latex: r`m = \frac{y_2 - y_1}{x_2 - x_1}` },
          ],
        },
        {
          say: r`In word problems, $b$ is the starting amount and $m$ is the rate with units. Parallel lines share a slope, perpendicular slopes multiply to negative one. Next we connect lines to equations in two variables and systems. Well done!`,
          board: [
            { type: 'write', text: r`parallel: equal $m$; $\perp$: $m_1 m_2 = -1$` },
            { type: 'write', text: r`$f(x) = k$ → input; $f(k)$ → output`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
