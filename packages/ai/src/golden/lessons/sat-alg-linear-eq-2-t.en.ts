import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Digital SAT. Linear equations in two variables — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-alg-linear-eq-2-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Linear Equations in Two Variables (Digital SAT)',
    objectives: [
      'Explain why $ax + by = c$ has infinitely many solutions and why its graph is a line',
      'Find the intercepts and the slope of a line given in standard form',
      'Find one variable when the other is known, and rewrite the equation for $y$ in terms of $x$',
      'Model a situation with an equation in two variables and interpret its coefficients',
      'Avoid the classic SAT traps with intercepts, signs and division',
    ],
    prerequisites: [
      'Linear equations in one variable',
      'Slope-intercept form $y = mx + b$',
      'The coordinate plane',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: from one variable to two',
        goal: 'Contrast an equation in one variable (one solution) with one in two variables (pairs)',
        keyPoints: [
          'One variable: usually one number solves it',
          'Two variables: a solution is an ordered pair',
          'Check a pair by substituting both numbers',
        ],
        exampleIdeas: ['$3x + 2y = 8$: $(2, 1)$ works, $(1, 2)$ does not'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Spending exactly 24 dollars',
        goal: 'A budget problem has many answers; they all lie on a line',
        keyPoints: ['One equation, two unknowns → many solutions', 'The solutions line up'],
        exampleIdeas: ['notebooks 3 dollars, pens 2 dollars: $3n + 2p = 24$'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Linear equation in two variables and its graph',
        goal: 'Define $ax + by = c$, its solutions and its graph',
        keyPoints: [
          'Standard form $ax + by = c$, $a$ and $b$ not both $0$',
          'Infinitely many solutions — ordered pairs',
          'The graph (all solutions) is a line',
        ],
        exampleIdeas: ['$2x + 3y = 12$: $(6, 0)$, $(3, 2)$, $(0, 4)$'],
      },
      {
        id: 'intercepts',
        kind: 'method',
        title: 'Intercepts and slope from standard form',
        goal: 'Find the intercepts by setting a variable to zero, and the slope by solving for $y$',
        keyPoints: [
          '$x$-intercept: set $y = 0$; $y$-intercept: set $x = 0$',
          'Solve for $y$ to get $y = mx + b$',
          r`Slope of $ax + by = c$ is $-\frac{a}{b}$`,
        ],
        exampleIdeas: [
          r`$2x + 3y = 12$: $(6, 0)$, $(0, 4)$, $m = -\frac{2}{3}$`,
          '$5x + 4y = 20$: $y$-intercept $5$',
          '$4x - 2y = 6$: slope $2$',
        ],
      },
      {
        id: 'model',
        kind: 'method',
        title: 'Known value and modelling',
        goal: 'Find one variable from the other and write and interpret an equation from a context',
        keyPoints: [
          'Substitute the known value, solve a one-variable equation',
          'Coefficient = amount per item; constant = total',
          'Read what each coefficient means, with units',
        ],
        exampleIdeas: [
          r`$4x + 3y = 31$, $x = 4 \to y = 5$`,
          r`boxes: $6s + 10l = 94$, $l = 7 \to s = 4$`,
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder: known value → intercepts → point on a line → context → unknown coefficient → counting solutions',
        keyPoints: [
          'Find $x$ from $y$',
          'Both intercepts with a negative coefficient',
          'A point with an unknown coordinate on a line',
          'Interpret coefficients in a sales problem',
          'Find a coefficient from a point',
          'Count non-negative integer solutions',
        ],
        exampleIdeas: [
          r`$7x - 2y = 3$, $y = 9 \to x = 3$`,
          '$3x - 4y = 24$: $(8, 0)$, $(0, -6)$',
          r`$(k, 3)$ on $2x - 5y = 1 \to k = 8$`,
          r`$15s + 10h = 160$, $s = 6 \to h = 7$`,
          '$3x + by = 18$ through $(2, 4)$: $b = 3$, $x$-intercept $6$',
          '$3n + 2p = 24$: 5 non-negative integer solutions',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the most common errors and how to avoid them',
        keyPoints: [
          'Swapping the intercepts',
          r`Slope sign: $-\frac{a}{b}$, not $\frac{a}{b}$ or $-\frac{b}{a}$`,
          'Dividing only one term when solving for $y$',
        ],
        exampleIdeas: [
          r`$3y = 12 - 2x \to y = 4 - \frac{2}{3}x$`,
          r`$5x - 2y = 10 \to y = \frac{5}{2}x - 5$`,
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the main ideas and connect them to systems of equations',
        keyPoints: [
          'A linear equation $ax + by = c$ has infinitely many solutions, the ordered pairs that make it true, and together they form a line.',
          r`Set $y = 0$ for the $x$-intercept and $x = 0$ for the $y$-intercept, and the slope of $ax + by = c$ is $-\frac{a}{b}$.`,
          'In a context each coefficient is an amount per item and the constant is the total, and substituting a known value reduces the problem to one variable.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`An equation in one variable, such as $3x + 2 = 8$, usually has exactly one solution ($x = 2$). An equation in two variables, such as $3x + 2y = 8$, is different: a solution is an \textbf{ordered pair} $(x, y)$.
\begin{example}
Is $(2, 1)$ a solution of $3x + 2y = 8$? $3 \cdot 2 + 2 \cdot 1 = 8$ ✓. Is $(1, 2)$? $3 + 4 = 7 \ne 8$ ✗. Order matters: the first number is $x$.
\end{example}`,
      steps: [
        {
          say: r`Welcome! Today we move from one variable to two. An equation like $3x + 2 = 8$ has one answer, $x = 2$. But in $3x + 2y = 8$ there are two unknowns, so a solution is a pair of numbers — an ordered pair $(x, y)$.`,
          board: [
            { type: 'write', text: 'One variable vs two variables', color: BLUE },
            { type: 'write', text: r`$3x + 2 = 8 \Rightarrow x = 2$` },
            { type: 'write', text: r`$3x + 2y = 8$: solution = pair $(x, y)$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`To check a pair, substitute both numbers — the first one is always $x$. Look: $(2, 1)$ gives $6 + 2 = 8$, true. But $(1, 2)$ gives $3 + 4 = 7$, false. Order matters!`,
          board: [
            { type: 'write', text: r`$(2, 1)$: $6 + 2 = 8$ ✓`, color: GREEN },
            { type: 'write', text: r`$(1, 2)$: $3 + 4 = 7 \ne 8$ ✗`, color: RED },
          ],
        },
        {
          say: r`Your turn. Only one of these pairs is a solution. Substitute carefully.`,
          board: [{ type: 'write', text: r`$4x - y = 10$: which pair?` }],
          check: {
            question: r`Which ordered pair is a solution of $4x - y = 10$?`,
            choices: [r`$(2, 1)$`, r`$(1, 6)$`, r`$(3, 2)$`, r`$(2, -1)$`],
            answerIndex: 2,
            explanation: r`$4 \cdot 3 - 2 = 10$ ✓. Check the others: $8 - 1 = 7$, $4 - 6 = -2$, $8 + 1 = 9$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Notebooks cost $3$ dollars and pens cost $2$ dollars. Aziz wants to spend exactly $24$ dollars. If $n$ is the number of notebooks and $p$ the number of pens, then
\[ 3n + 2p = 24. \]
\end{example}
There are several possible purchases: $(8, 0)$, $(6, 3)$, $(4, 6)$, $(2, 9)$, $(0, 12)$. One equation with two unknowns does not determine a single answer — it has many solutions, and when we plot them, they lie on one straight line.`,
      steps: [
        {
          say: r`Notebooks cost 3 dollars, pens 2 dollars, and Aziz wants to spend exactly 24. The cost of notebooks is $3n$, of pens $2p$, so $3n + 2p = 24$. How many notebooks will he buy? Well — it depends!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Notebooks 3 dollars, pens 2 dollars', color: BLUE },
            { type: 'write', text: r`$3n + 2p = 24$` },
          ],
        },
        {
          say: r`Eight notebooks and no pens works. So does six and three, four and six, two and nine, zero and twelve. One equation, two unknowns — many solutions. And notice the pattern: each time $n$ drops by 2, $p$ grows by 3. That steady pattern means the points lie on a line.`,
          board: [
            { type: 'write', text: r`$(8, 0), (6, 3), (4, 6), (2, 9), (0, 12)$` },
            { type: 'write', text: r`$n - 2$ ⇒ $p + 3$: points on a line`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
A \textbf{linear equation in two variables} is an equation that can be written in \textbf{standard form}
\[ ax + by = c, \]
where $a$, $b$, $c$ are constants and $a$, $b$ are not both zero. A \textbf{solution} is an ordered pair $(x, y)$ that makes the equation true.
\end{definition}
\begin{theorem}
A linear equation in two variables has infinitely many solutions, and the set of all of them, drawn in the coordinate plane, is a straight line.
\end{theorem}
\begin{example}
$2x + 3y = 12$ has the solutions $(6, 0)$, $(3, 2)$, $(0, 4)$, and they all lie on one line.
\end{example}`,
      steps: [
        {
          say: r`Now the definition. A linear equation in two variables can be written as $ax + by = c$ — this is called standard form. Its solutions are ordered pairs, and there are infinitely many of them: pick any $x$, and you can solve for $y$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Linear equation in two variables', color: BLUE },
            { type: 'formula', latex: r`ax + by = c` },
            { type: 'write', text: 'infinitely many solutions (pairs)' },
            { type: 'write', text: 'graph = all solutions = a LINE', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Look at $2x + 3y = 12$. The pairs $(6, 0)$, $(3, 2)$ and $(0, 4)$ all satisfy it — check $(3, 2)$: $6 + 6 = 12$. Plot them, and they lie on one straight line. Every point of this line is a solution.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '(12 - 2*x) / 3', color: BLUE },
            { type: 'point', at: [6, 0], label: '(6, 0)' },
            { type: 'point', at: [3, 2], label: '(3, 2)' },
            { type: 'point', at: [0, 4], label: '(0, 4)' },
            { type: 'write', text: r`$2x + 3y = 12$`, color: BLUE },
          ],
        },
      ],
    },
    /* 4. intercepts and slope */
    {
      materialLatex: r`\begin{rule}[intercepts]
The \textbf{$x$-intercept} is where the line meets the $x$-axis: set $y = 0$. The \textbf{$y$-intercept} is where it meets the $y$-axis: set $x = 0$. For $ax + by = c$ the $y$-intercept is $\frac{c}{b}$.
\end{rule}
\begin{rule}[slope]
Solve for $y$: $by = -ax + c$, so $y = -\frac{a}{b}x + \frac{c}{b}$. The slope of $ax + by = c$ is $-\frac{a}{b}$.
\end{rule}
\begin{example}
$2x + 3y = 12$. $y = 0$: $x = 6$. $x = 0$: $y = 4$. Solving for $y$: $y = -\frac{2}{3}x + 4$, slope $-\frac{2}{3}$.
\end{example}`,
      steps: [
        {
          say: r`Standard form makes intercepts very fast. The $x$-intercept lies on the $x$-axis, where $y = 0$. The $y$-intercept lies on the $y$-axis, where $x = 0$. For $2x + 3y = 12$: $y = 0$ gives $x = 6$, and $x = 0$ gives $y = 4$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x$-intercept: put $y = 0$`, color: BLUE },
            { type: 'write', text: r`$y$-intercept: put $x = 0$`, color: BLUE },
            { type: 'write', text: r`$2x + 3y = 12$: $(6, 0)$ and $(0, 4)$`, color: GREEN },
          ],
        },
        {
          say: r`For the slope, solve for $y$. Subtract $2x$: $3y = -2x + 12$. Divide every term by 3: $y = -\frac{2}{3}x + 4$. In general the slope of $ax + by = c$ is negative $a$ over $b$ — a formula worth memorising for speed.`,
          board: [
            { type: 'write', text: r`$3y = -2x + 12$` },
            { type: 'formula', latex: r`y = -\frac{2}{3}x + 4` },
            { type: 'formula', latex: r`ax + by = c: \quad m = -\frac{a}{b}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Quick practice: the $y$-intercept. Which variable do you set to zero?`,
          board: [{ type: 'write', text: r`$5x + 4y = 20$: $y$-intercept?` }],
          check: {
            question: r`What is the $y$-coordinate of the $y$-intercept of $5x + 4y = 20$?`,
            choices: [r`$4$`, r`$5$`, r`$20$`, r`$-\frac{5}{4}$`],
            answerIndex: 1,
            explanation: r`On the $y$-axis $x = 0$, so $4y = 20$ and $y = 5$. ($4$ is the $x$-intercept, $-\frac{5}{4}$ is the slope.)`,
          },
        },
        {
          say: r`And the slope, with a negative coefficient. Use $-\frac{a}{b}$ or solve for $y$ — both should agree.`,
          board: [{ type: 'write', text: r`$4x - 2y = 6$: slope?` }],
          check: {
            question: r`What is the slope of the line $4x - 2y = 6$?`,
            choices: [r`$2$`, r`$-2$`, r`$-3$`, r`$\frac{1}{2}$`],
            answerIndex: 0,
            explanation: r`$-\frac{a}{b} = -\frac{4}{-2} = 2$. Solving: $-2y = -4x + 6$, so $y = 2x - 3$.`,
          },
        },
      ],
    },
    /* 5. known value and modelling */
    {
      materialLatex: r`\begin{rule}[one variable known]
If one variable is given, substitute it: the equation becomes a linear equation in one variable.
\end{rule}
\begin{example}
$4x + 3y = 31$ and $x = 4$: $16 + 3y = 31$, $3y = 15$, $y = 5$.
\end{example}
\begin{remark}[modelling]
In a context equation such as $6s + 10l = 94$ (small boxes hold $6$ books, large boxes hold $10$ books, $94$ books in total), each coefficient is the amount \emph{per item} and the constant is the \emph{total}. The term $10l$ is the number of books in large boxes.
\end{remark}`,
      steps: [
        {
          say: r`If one variable is known, the problem becomes a one-variable equation. $4x + 3y = 31$ with $x = 4$: substitute, $16 + 3y = 31$, so $3y = 15$ and $y = 5$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4x + 3y = 31$, $x = 4$`, color: BLUE },
            { type: 'write', text: r`$16 + 3y = 31$` },
            { type: 'write', text: r`$3y = 15 \Rightarrow y = 5$`, color: GREEN },
          ],
        },
        {
          say: r`The SAT likes context: small boxes hold 6 books, large boxes 10, and there are 94 books. So $6s + 10l = 94$. Here 6 and 10 are books per box, $10l$ is the books in large boxes, and 94 is the total. Expect a question like "what does $10l$ represent?".`,
          board: [
            { type: 'write', text: 'small box 6 books, large 10, total 94', color: BLUE },
            { type: 'write', text: r`$6s + 10l = 94$` },
            { type: 'write', text: r`$10l$ = books in large boxes`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now use the model. If there are 7 large boxes, how many small boxes are there?`,
          board: [{ type: 'write', text: r`$6s + 10l = 94$, $l = 7$: $s = ?$` }],
          check: {
            question: r`If $6s + 10l = 94$ and $l = 7$, what is $s$?`,
            choices: [r`$7$`, r`$9$`, r`$6$`, r`$4$`],
            answerIndex: 3,
            explanation: r`$6s + 70 = 94$, so $6s = 24$ and $s = 4$. Check: $24 + 70 = 94$ ✓.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$7x - 2y = 3$ and $y = 9$. Find $x$.
\end{example}
\begin{solution}
$7x - 18 = 3$, $7x = 21$, $x = 3$.
\end{solution}
\begin{example}
Find the intercepts of $3x - 4y = 24$.
\end{example}
\begin{solution}
$y = 0$: $3x = 24$, $x = 8$. $x = 0$: $-4y = 24$, $y = -6$. Intercepts $(8, 0)$ and $(0, -6)$.
\end{solution}
\begin{example}
The point $(k, 3)$ lies on the line $2x - 5y = 1$. Find $k$.
\end{example}
\begin{solution}
$2k - 15 = 1$, $2k = 16$, $k = 8$.
\end{solution}
\begin{example}[context]
A store sells shirts for $15$ dollars and hats for $10$ dollars; $15s + 10h = 160$ describes a day with $160$ dollars of sales. If $6$ shirts were sold, how many hats were sold?
\end{example}
\begin{solution}
$90 + 10h = 160$, $10h = 70$, $h = 7$. Here $15$ is the price of one shirt in dollars.
\end{solution}
\begin{example}[SAT]
The line $3x + by = 18$ passes through $(2, 4)$. Find its $x$-intercept.
\end{example}
\begin{solution}
$6 + 4b = 18$, so $b = 3$. The line is $3x + 3y = 18$; with $y = 0$, $x = 6$.
\end{solution}
\begin{example}[SAT hard]
How many pairs of non-negative integers $(n, p)$ satisfy $3n + 2p = 24$?
\end{example}
\begin{solution}
$2p = 24 - 3n$ must be even and non-negative, so $n$ is even and $n \le 8$: $n = 0, 2, 4, 6, 8$. There are $5$ pairs.
\end{solution}`,
      steps: [
        {
          say: r`Example ladder. First: $7x - 2y = 3$ with $y = 9$. Substitute: $7x - 18 = 3$, so $7x = 21$ and $x = 3$. Ten seconds.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $7x - 2y = 3$, $y = 9$`, color: BLUE },
            { type: 'write', text: r`$7x - 18 = 3 \Rightarrow 7x = 21$` },
            { type: 'write', text: r`$x = 3$`, color: GREEN },
          ],
        },
        {
          say: r`Intercepts with a negative coefficient: $3x - 4y = 24$. With $y = 0$: $x = 8$. With $x = 0$: $-4y = 24$, so $y = -6$ — the line crosses the $y$-axis below the origin. Here it is.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '(3*x - 24) / 4', color: BLUE },
            { type: 'point', at: [8, 0], label: '(8, 0)' },
            { type: 'point', at: [0, -6], label: '(0, -6)' },
            { type: 'write', text: r`2) $3x - 4y = 24$`, color: BLUE },
          ],
        },
        {
          say: r`Third: the point $(k, 3)$ lies on $2x - 5y = 1$. "Lies on the line" means it satisfies the equation. So $2k - 15 = 1$, $2k = 16$, $k = 8$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $(k, 3)$ on $2x - 5y = 1$`, color: BLUE },
            { type: 'write', text: r`$2k - 5 \cdot 3 = 1 \Rightarrow 2k = 16$` },
            { type: 'write', text: r`$k = 8$`, color: GREEN },
          ],
        },
        {
          say: r`A sales problem: shirts 15 dollars, hats 10 dollars, $15s + 10h = 160$. If 6 shirts were sold, $90 + 10h = 160$, so 7 hats. And the 15 means the price of one shirt in dollars.`,
          board: [
            { type: 'write', text: r`4) $15s + 10h = 160$, $s = 6$`, color: BLUE },
            { type: 'write', text: r`$90 + 10h = 160 \Rightarrow h = 7$`, color: GREEN },
          ],
        },
        {
          say: r`SAT level: the line $3x + by = 18$ passes through $(2, 4)$. Find $b$ from the point, then find the $x$-intercept of the line.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $3x + by = 18$ through $(2, 4)$`, color: BLUE },
            { type: 'write', text: r`$6 + 4b = 18 \Rightarrow b = 3$` },
          ],
          check: {
            question: r`The line $3x + by = 18$ passes through $(2, 4)$. What is its $x$-intercept?`,
            choices: [r`$3$`, r`$18$`, r`$6$`, r`$2$`],
            answerIndex: 2,
            explanation: r`$6 + 4b = 18$ gives $b = 3$, so the line is $3x + 3y = 18$. With $y = 0$: $3x = 18$, $x = 6$.`,
          },
        },
        {
          say: r`Last rung, SAT-hard: back to notebooks and pens. How many ways can Aziz spend exactly 24 dollars? Think about which values of $n$ make $24 - 3n$ even and not negative.`,
          board: [
            { type: 'write', text: r`6) $3n + 2p = 24$, $n, p \ge 0$ integers`, color: BLUE },
          ],
          check: {
            question: r`How many pairs of non-negative integers $(n, p)$ satisfy $3n + 2p = 24$?`,
            choices: [r`$4$`, r`$5$`, r`$8$`, r`$12$`],
            answerIndex: 1,
            explanation: r`$2p = 24 - 3n$ must be even and at least $0$, so $n$ is even and $n \le 8$: $n = 0, 2, 4, 6, 8$. That is $5$ pairs.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: swapping intercepts]
Setting $x = 0$ gives the $y$-intercept, not the $x$-intercept. For $2x + 3y = 12$ the $x$-intercept is $6$, the $y$-intercept is $4$.
\end{remark}
\begin{remark}[mistake 2: the sign of the slope]
The slope of $2x + 3y = 12$ is $-\frac{2}{3}$, not $\frac{2}{3}$ and not $-\frac{3}{2}$.
\end{remark}
\begin{remark}[mistake 3: dividing one term]
From $3y = 12 - 2x$, dividing by $3$ gives $y = 4 - \frac{2}{3}x$; writing $y = 4 - 2x$ divides only the first term.
\end{remark}`,
      steps: [
        {
          say: r`Now the traps. Trap one: intercepts swapped. Setting $x = 0$ gives the point on the $y$-axis — the $y$-intercept. Trap two: the slope sign. For $2x + 3y = 12$ the slope is negative two thirds — not positive, and not flipped.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x = 0$ → $y$-intercept (on the $y$-axis)`, color: BLUE },
            {
              type: 'write',
              text: r`$2x + 3y = 12$: $m = \frac{2}{3}$ ✗, $-\frac{3}{2}$ ✗`,
              color: RED,
            },
            { type: 'write', text: r`$m = -\frac{2}{3}$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Trap three: dividing only one term. From $3y = 12 - 2x$ some students write $y = 4 - 2x$. But the 3 divides the whole right side, so $y = 4 - \frac{2}{3}x$.`,
          board: [
            { type: 'write', text: r`$3y = 12 - 2x$` },
            { type: 'write', text: r`$y = 4 - 2x$ ✗`, color: RED },
            { type: 'write', text: r`$y = 4 - \frac{2}{3}x$ ✓`, color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Your turn: express $y$ in terms of $x$. Move the $x$-term, then divide every term by the coefficient of $y$ — including its sign.`,
          board: [{ type: 'write', text: r`$5x - 2y = 10$: $y = ?$` }],
          check: {
            question: r`Which equation expresses $y$ in terms of $x$ if $5x - 2y = 10$?`,
            choices: [
              r`$y = -\frac{5}{2}x + 5$`,
              r`$y = 5x - 10$`,
              r`$y = \frac{5}{2}x - 10$`,
              r`$y = \frac{5}{2}x - 5$`,
            ],
            answerIndex: 3,
            explanation: r`$-2y = 10 - 5x$. Divide every term by $-2$: $y = -5 + \frac{5}{2}x = \frac{5}{2}x - 5$. Check with $x = 2$: $10 - 0 = 10$ ✓.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $ax + by = c$ has infinitely many solutions — ordered pairs — which form a line.
\item $x$-intercept: set $y = 0$. $y$-intercept: set $x = 0$, giving $\frac{c}{b}$.
\item Slope of $ax + by = c$: $-\frac{a}{b}$. Solving for $y$ means dividing \emph{every} term by $b$.
\item A point lies on the line exactly when its coordinates satisfy the equation.
\item In context: coefficients are amounts per item, the constant is the total.
\end{itemize}
\textbf{Next topic:} systems of two linear equations — two lines and the point where they meet.`,
      steps: [
        {
          say: r`Let us sum up. An equation $ax + by = c$ has infinitely many solutions, and together they form a line. Intercepts: set the other variable to zero. Slope: negative $a$ over $b$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$ax + by = c$: solutions form a line` },
            { type: 'write', text: r`intercepts: set the OTHER variable to 0` },
            { type: 'formula', latex: r`m = -\frac{a}{b}` },
          ],
        },
        {
          say: r`In word problems the coefficients are amounts per item and the constant is the total; if one variable is given, substitute it. Next lesson: two such lines at once — systems of equations. Great work!`,
          board: [
            { type: 'write', text: 'coefficient = per item, constant = total' },
            { type: 'write', text: 'next: systems = two lines', color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
