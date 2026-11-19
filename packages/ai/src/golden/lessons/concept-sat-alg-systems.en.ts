import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 7. Concept lesson: a system of two linear equations in two variables — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s3',
  conceptId: 'sat-alg-systems',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'Systems of Linear Equations in Two Variables',
    objectives: [
      'Explain that a solution of a system is a pair (x, y) that satisfies both equations',
      'Solve a system graphically and determine the number of solutions (one, none, infinitely many)',
      'Solve a system by substitution and by elimination',
      'Set up a system from a word problem',
      'Find the condition for no solutions in a system with a parameter',
    ],
    prerequisites: [
      'Linear equation in one variable',
      'Linear function and its graph',
      'The coordinate plane',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: an equation in two variables',
        goal: 'Review an equation in two variables and the fact that its solution is a pair (x, y)',
        keyPoints: ['2x + y = 7: (2, 3), (0, 7), (3, 1) …', 'Infinitely many solutions'],
        exampleIdeas: ['A solution of 3x + y = 10'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'One condition is not enough',
        goal: 'Show that a problem with two conditions leads to two equations',
        keyPoints: ['30 students in a class, 4 more girls than boys'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Looking for a common pair',
        goal: 'Notice that the intersection point of two lines is the common solution',
        keyPoints: [
          'x + y = 6 and x − y = 2',
          'Tables: the common pair (4, 2)',
          'The graphs intersect at (4, 2)',
        ],
        exampleIdeas: ['x + y = 5, x − y = 1'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'A system and its solution',
        goal: 'Definition, geometric meaning and the three cases for the number of solutions',
        keyPoints: [
          'A solution of a system is a common solution of both equations',
          'Intersecting — one, parallel — none, coinciding — infinitely many',
          'By the ratios of the coefficients',
        ],
        exampleIdeas: ['x + y = 3, 2x + 2y = 7'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Substitution and elimination',
        goal: 'Give two algebraic methods as algorithms',
        keyPoints: [
          'Substitution: solve for one variable',
          'Elimination: make the coefficients opposite',
          'Check',
        ],
        exampleIdeas: ['y = 2x − 1, 3x + y = 9', 'x + 2y = 8, 3x − 2y = 0'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Word problem → substitution → multiply and add → a price problem → parameter',
        keyPoints: [
          'x + y = 30, x − y = 4',
          'x − 3y = 2, 2x + y = 11',
          '3x + 2y = 12, 5x − 3y = 1',
          '3 notebooks + 2 pens = 19,000; 1 notebook + 2 pens = 9,000',
          '2x + 3y = 5, 4x + ay = 7: no solutions',
        ],
        exampleIdeas: ['(17, 13)', '(5, 1)', '(2, 3)', '5,000 and 2,000', 'a = 6'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'The sign when subtracting, multiplying only one side, writing the answer incorrectly',
        keyPoints: [
          'Writing (2x + 3y) − (2x − y) = 2y',
          'Multiplying only the left side of an equation',
          'Stopping at x or writing (y, x)',
        ],
        exampleIdeas: ['x + y = 7, x − y = 1 → (4, 3)'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the concept together',
        keyPoints: [
          'A solution is a pair (x, y) that satisfies both equations.',
          'On the graph it is the intersection point of the lines.',
          'Substitution and elimination; check at the end.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`An equation of the form $ax + by = c$ is called a \textbf{linear equation in two variables}. Its solution is a \emph{pair} of numbers $(x, y)$ that makes the equation a true statement.
\begin{example}
$2x + y = 7$: the pair $(2, 3)$ is a solution, because $2 \cdot 2 + 3 = 7$. So are $(0, 7)$, $(3, 1)$, $(1, 5)$. Such an equation has infinitely many solutions, and its graph is the line $y = 7 - 2x$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we'll study systems of equations in two variables — the most powerful weapon for word problems. First, let's recall an equation in two variables: two x plus y equals seven. Its solution is not one number but a pair of numbers: for example, x equals two and y equals three.`,
          board: [
            { type: 'write', text: r`$2x + y = 7$`, color: BLUE },
            { type: 'write', text: r`$(2, 3)$: $\ 2 \cdot 2 + 3 = 7$ ✓` },
            { type: 'write', text: r`$(0, 7)$, $\ (3, 1)$, $\ (1, 5)$ … — infinitely many` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Such an equation has infinitely many solutions. If we solve for y — y equals seven minus two x — we get a linear function. So all the solutions form a single line in the coordinate plane.`,
          board: [
            { type: 'write', text: r`$y = 7 - 2x$ — a line` },
            { type: 'axes' },
            { type: 'plot', expr: '7 - 2*x', color: BLUE },
            { type: 'point', at: [2, 3], label: '(2, 3)' },
            { type: 'point', at: [3, 1], label: '(3, 1)' },
          ],
        },
        {
          say: r`Let's check. Which pair is a solution of the equation three x plus y equals ten? Substitute each one into the equation.`,
          board: [{ type: 'write', text: r`$3x + y = 10$`, color: RED }],
          check: {
            question: r`Which pair is a solution of the equation $3x + y = 10$?`,
            choices: [r`$(4, 2)$`, r`$(3, 2)$`, r`$(2, 4)$`, r`$(1, 6)$`],
            answerIndex: 2,
            explanation: r`$3 \cdot 2 + 4 = 10$ ✓. The others give $14$, $11$, $9$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
There are $30$ students in a class, and there are $4$ more girls than boys. How many girls and how many boys are in the class?
\end{example}
If we let $x$ be the number of girls and $y$ the number of boys, the first condition gives $x + y = 30$ — and it has many solutions: $(20, 10)$, $(15, 15)$, $(17, 13)$… The second condition, $x - y = 4$, also fits a great many pairs. We need a pair that satisfies \emph{both} conditions at the same time.`,
      steps: [
        {
          say: r`Now a problem. There are thirty students in a class, and there are four more girls than boys. How many girls and how many boys are there? Let x be the number of girls and y the number of boys. The first condition: x plus y equals thirty. But twenty and ten fit it, and so do fifteen and fifteen.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x$ — girls, $\ y$ — boys`, color: BLUE },
            { type: 'write', text: r`$x + y = 30$: $\ (20, 10)$, $\ (15, 15)$, $\ (17, 13)$ …` },
          ],
        },
        {
          say: r`One condition doesn't determine the answer. There's also a second condition: x minus y equals four. We need a pair that satisfies both equations at the same time. If we write the two equations together, we get a system. How do we solve it?`,
          board: [
            { type: 'write', text: r`$x - y = 4$` },
            { type: 'formula', latex: r`\begin{cases} x + y = 30 \\ x - y = 4 \end{cases}` },
            { type: 'write', text: 'Both conditions at once — how to solve?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's list solutions of the equations $x + y = 6$ and $x - y = 2$ in a table:
\begin{center}
\begin{tabular}{cc}
$x + y = 6$ & $x - y = 2$ \\
$(2, 4)$ & $(2, 0)$ \\
$(3, 3)$ & $(3, 1)$ \\
$(4, 2)$ & $(4, 2)$ \\
$(5, 1)$ & $(5, 3)$
\end{tabular}
\end{center}
There is exactly one common pair: $(4, 2)$. On the graph, the lines $y = 6 - x$ and $y = x - 2$ intersect exactly at the point $(4, 2)$.`,
      steps: [
        {
          say: r`Let's find the answer ourselves — with smaller numbers. x plus y equals six, and x minus y equals two. Let's list a few solutions of each equation. For the first: two, four; three, three; four, two. For the second: two, zero; three, one; four, two. Look — four, two is in both lists!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x + y = 6$: $\ (2, 4)$, $\ (3, 3)$, $\ (4, 2)$, $\ (5, 1)$` },
            { type: 'write', text: r`$x - y = 2$: $\ (2, 0)$, $\ (3, 1)$, $\ (4, 2)$, $\ (5, 3)$` },
            { type: 'write', text: r`Common: $(4, 2)$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now let's look at the graph. The first equation is the line y equals six minus x, and the second is y equals x minus two. The two lines intersect at one point — exactly the point four, two. The common solution is the intersection point!`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: '6 - x', color: BLUE },
            { type: 'plot', expr: 'x - 2', color: RED },
            { type: 'point', at: [4, 2], label: '(4, 2)' },
            { type: 'write', text: 'Intersection point = common solution', color: RED },
          ],
        },
        {
          say: r`Now on your own: x plus y equals five, and x minus y equals one. Find the pair that satisfies both equations.`,
          board: [{ type: 'write', text: r`$x + y = 5$, $\ x - y = 1$`, color: RED }],
          check: {
            question: r`The common solution of $x + y = 5$ and $x - y = 1$:`,
            choices: [r`$(2, 3)$`, r`$(3, 2)$`, r`$(4, 1)$`, r`$(1, 0)$`],
            answerIndex: 1,
            explanation: r`$3 + 2 = 5$ and $3 - 2 = 1$. The pair $(2, 3)$ satisfies the first equation, but $2 - 3 = -1 \ne 1$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Equations that must hold at the same time form a \textbf{system of equations}; it is written with a curly brace. A \textbf{solution} of the system is a pair $(x, y)$ that makes every equation of the system a true statement. To solve a system means to find all its solutions or to prove that there are none.
\end{definition}
\begin{property}[number of solutions]
The graph of each linear equation is a line. Two lines:
\begin{itemize}
\item intersect — the system has \emph{one} solution;
\item are parallel — there are \emph{no} solutions;
\item coincide — there are \emph{infinitely many} solutions.
\end{itemize}
For $\begin{cases} a_1x + b_1y = c_1 \\ a_2x + b_2y = c_2 \end{cases}$: $\frac{a_1}{a_2} \ne \frac{b_1}{b_2}$ — one solution; $\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$ — no solutions; $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ — infinitely many.
\end{property}`,
      steps: [
        {
          say: r`Now the exact definition. Equations that must hold at the same time are called a system, and they're written with a curly brace. A solution of the system is a pair x, y that makes every equation a true statement. And on the graph it's a common point of the lines.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Solution of a system', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{cases} a_1x + b_1y = c_1 \\ a_2x + b_2y = c_2 \end{cases}`,
            },
            { type: 'write', text: r`$(x, y)$ — satisfies both equations`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`How can two lines be positioned in the plane? If they intersect — one solution. If they're parallel — no common points, no solutions. If they coincide — every point is common, infinitely many solutions. For example, x plus y equals three and x plus y equals five — the slope is the same, so the lines are parallel.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: '3 - x', color: BLUE },
            { type: 'plot', expr: '5 - x', color: RED },
            {
              type: 'write',
              text: r`Intersect — $1$, parallel — none, coincide — $\infty$`,
            },
          ],
        },
        {
          say: r`You can tell this without a graph too: look at the ratios of the coefficients. If the ratios of the x-coefficients and the y-coefficients are different — there's one solution. If they're equal but the ratio of the constant terms is different — there are no solutions. If all three are equal — it's really the same equation, and there are infinitely many solutions.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{a_1}{a_2} \ne \frac{b_1}{b_2}$ — one solution`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$ — no solutions`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ — infinitely many`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Let's check. x plus y equals three, and two x plus two y equals seven. How many solutions does this system have? Try dividing the second equation by two.`,
          board: [
            { type: 'formula', latex: r`\begin{cases} x + y = 3 \\ 2x + 2y = 7 \end{cases}` },
          ],
          check: {
            question: r`How many solutions does the system have?`,
            choices: ['one', 'two', 'no solutions', 'infinitely many'],
            answerIndex: 2,
            explanation: r`The second equation: $x + y = 3.5$. The sum $x + y$ can't equal both $3$ and $3.5$ — the lines are parallel.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[substitution method]
\begin{enumerate}
\item Solve one equation for one variable (choose a variable whose coefficient is $1$ or $-1$).
\item Substitute it into the other equation and solve the equation in one variable.
\item Substitute the value you found into the expression and find the other variable.
\end{enumerate}
\end{rule}
\begin{rule}[elimination method]
\begin{enumerate}
\item Multiply the equations by numbers that make the coefficients of one variable opposite (or equal).
\item Add (or subtract) the equations term by term — one variable disappears.
\item Solve the resulting equation and find the other variable.
\end{enumerate}
\end{rule}
At the end, check the pair by substituting it into \emph{both} equations.`,
      steps: [
        {
          say: r`The graphical method is nice, but not always precise. So there are two algebraic methods. The first is substitution. y equals two x minus one, and three x plus y equals nine. y is already isolated — substitute it into the second equation: three x plus two x minus one equals nine. Five x equals ten, x is two, y is three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Substitution method', color: BLUE },
            { type: 'formula', latex: r`\begin{cases} y = 2x - 1 \\ 3x + y = 9 \end{cases}` },
            { type: 'write', text: r`$3x + (2x - 1) = 9$, $\ 5x = 10$, $\ x = 2$` },
            { type: 'write', text: r`$y = 2 \cdot 2 - 1 = 3$: $\ (2, 3)$`, color: GREEN },
          ],
        },
        {
          say: r`The second is elimination. Two x plus three y equals thirteen, and two x minus y equals one. The x-coefficients are the same — subtract the equations, and x disappears. Three y minus negative y is four y, and thirteen minus one is twelve. y is three, x is two.`,
          board: [
            { type: 'write', text: 'Elimination (subtracting)', color: BLUE },
            { type: 'formula', latex: r`\begin{cases} 2x + 3y = 13 \\ 2x - y = 1 \end{cases}` },
            { type: 'write', text: r`$(2x + 3y) - (2x - y) = 13 - 1$` },
            { type: 'write', text: r`$4y = 12$, $\ y = 3$, $\ x = 2$: $\ (2, 3)$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Your turn. x plus two y equals eight, and three x minus two y equals zero. The y-coefficients are plus two and minus two — opposite coefficients. Add the equations and find the pair.`,
          board: [
            { type: 'formula', latex: r`\begin{cases} x + 2y = 8 \\ 3x - 2y = 0 \end{cases}` },
          ],
          check: {
            question: r`The solution of the system:`,
            choices: [r`$(3, 2)$`, r`$(2, 3)$`, r`$(4, 2)$`, r`$(2, 4)$`],
            answerIndex: 1,
            explanation: r`Add: $4x = 8$, $x = 2$; $\ 2 + 2y = 8$, $y = 3$. Check: $3 \cdot 2 - 2 \cdot 3 = 0$ ✓.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
The problem from the beginning of the lesson: $x + y = 30$, $x - y = 4$.
\end{example}
\begin{solution}
Add: $2x = 34$, $x = 17$; $\ y = 30 - 17 = 13$. There are $17$ girls and $13$ boys in the class.
\end{solution}
\begin{example}
$\begin{cases} x - 3y = 2 \\ 2x + y = 11 \end{cases}$
\end{example}
\begin{solution}
$x = 2 + 3y$; $\ 2(2 + 3y) + y = 11$, $\ 4 + 7y = 11$, $\ y = 1$, $\ x = 5$. Answer: $(5, 1)$.
\end{solution}
\begin{example}
$\begin{cases} 3x + 2y = 12 \\ 5x - 3y = 1 \end{cases}$
\end{example}
\begin{solution}
Multiply the first equation by $3$ and the second by $2$: $9x + 6y = 36$, $10x - 6y = 2$. Add: $19x = 38$, $x = 2$; $\ 6 + 2y = 12$, $y = 3$. Answer: $(2, 3)$.
\end{solution}
\begin{example}
$3$ notebooks and $2$ pens cost $19{,}000$ soums, and $1$ notebook and $2$ pens cost $9{,}000$ soums. Find the price of a notebook and the price of a pen.
\end{example}
\begin{solution}
$3n + 2p = 19{,}000$, $n + 2p = 9{,}000$. Subtract: $2n = 10{,}000$, $n = 5{,}000$; $\ 2p = 4{,}000$, $p = 2{,}000$.
\end{solution}
\begin{example}[exam level]
For what value of $a$ does the system $\begin{cases} 2x + 3y = 5 \\ 4x + ay = 7 \end{cases}$ have no solutions?
\end{example}
\begin{solution}
There are no solutions if $\frac{2}{4} = \frac{3}{a} \ne \frac{5}{7}$. From $\frac{3}{a} = \frac{1}{2}$ we get $a = 6$; $\frac{1}{2} \ne \frac{5}{7}$ — the condition holds. Answer: $a = 6$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is the class problem. The y-coefficients are plus one and minus one — add the equations: two x equals thirty-four, x is seventeen. y is thirty minus seventeen, thirteen. Check: seventeen minus thirteen is four. There are seventeen girls and thirteen boys in the class.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`1)\ \begin{cases} x + y = 30 \\ x - y = 4 \end{cases}` },
            { type: 'write', text: r`$2x = 34$, $\ x = 17$, $\ y = 13$` },
            { type: 'write', text: r`$17$ girls, $\ 13$ boys`, color: GREEN },
          ],
        },
        {
          say: r`The second is substitution. In the first equation the coefficient of x is one — solve for x: x equals two plus three y. Substitute into the second equation: four plus six y plus y equals eleven. Seven y equals seven, y is one, x is five.`,
          board: [
            { type: 'formula', latex: r`2)\ \begin{cases} x - 3y = 2 \\ 2x + y = 11 \end{cases}` },
            { type: 'write', text: r`$x = 2 + 3y$: $\ 2(2 + 3y) + y = 11$` },
            { type: 'write', text: r`$7y = 7$, $\ y = 1$, $\ x = 5$: $\ (5, 1)$`, color: GREEN },
          ],
        },
        {
          say: r`The third is harder: no coefficient equals one. Let's eliminate y: multiply the first equation by three and the second by two, and the y-coefficients become six and minus six. Now add and find the pair.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`3)\ \begin{cases} 3x + 2y = 12 \quad | \cdot 3 \\ 5x - 3y = 1 \quad | \cdot 2 \end{cases}`,
            },
            { type: 'formula', latex: r`\begin{cases} 9x + 6y = 36 \\ 10x - 6y = 2 \end{cases}` },
          ],
          check: {
            question: r`The solution of the system:`,
            choices: [r`$(2, 3)$`, r`$(3, 2)$`, r`$(2, -3)$`, r`$(4, 0)$`],
            answerIndex: 0,
            explanation: r`$19x = 38$, $x = 2$; $\ 3 \cdot 2 + 2y = 12$, $y = 3$. Check: $5 \cdot 2 - 3 \cdot 3 = 1$ ✓.`,
          },
        },
        {
          say: r`The fourth is a price problem. Three notebooks and two pens cost nineteen thousand soums, and one notebook and two pens cost nine thousand. The number of pens is the same — subtract: two notebooks cost ten thousand, so a notebook costs five thousand. Then two pens cost four thousand, and a pen costs two thousand soums.`,
          board: [
            {
              type: 'write',
              text: r`4) $3n + 2p = 19{,}000$, $\ n + 2p = 9{,}000$`,
              color: BLUE,
            },
            { type: 'write', text: r`$2n = 10{,}000$, $\ n = 5{,}000$` },
            { type: 'write', text: r`$2p = 4{,}000$, $\ p = 2{,}000$ soums`, color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem — with a parameter. For what value of a does the system have no solutions? For there to be no solutions, the lines must be parallel: the ratios of the x- and y-coefficients are equal, but the ratio of the constant terms is different. Write the condition and find a.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`5)\ \begin{cases} 2x + 3y = 5 \\ 4x + ay = 7 \end{cases}` },
            { type: 'formula', latex: r`\frac{2}{4} = \frac{3}{a} \ne \frac{5}{7}` },
          ],
          check: {
            question: r`For what value of $a$ does the system have no solutions?`,
            choices: [r`$a = 6$`, r`$a = 1.5$`, r`$a = 4.2$`, r`there is no such $a$`],
            answerIndex: 0,
            explanation: r`$\frac{3}{a} = \frac{1}{2}$, $a = 6$. And $\frac{1}{2} \ne \frac{5}{7}$ — the lines don't coincide; they're parallel.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Losing a sign when subtracting: $(2x + 3y) - (2x - y) = $ "$2y$" is \emph{wrong}. There's a minus before the brackets: $3y - (-y) = 4y$.
\end{remark}
\begin{remark}[mistake 2]
Multiplying only the left side when multiplying an equation: from $3x + 2y = 12 \ | \cdot 3$ getting "$9x + 6y = 12$" is \emph{wrong}; correct: $9x + 6y = 36$.
\end{remark}
\begin{remark}[mistake 3]
Finding only one variable and stopping, or writing the answer in the reverse order. The answer is a pair $(x, y)$: $x$ first, then $y$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is the sign when subtracting equations. Subtracting negative y gives plus y: three y minus negative y is four y, not two. The second is forgetting the right side when multiplying an equation by a number. Both sides of the equation get multiplied!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(2x + 3y) - (2x - y) = 2y$ ✗ $\quad 4y$ ✓`, color: RED },
            { type: 'write', text: r`$3x + 2y = 12 \ | \cdot 3$: $\ 9x + 6y = 12$ ✗`, color: RED },
            { type: 'write', text: r`$9x + 6y = 36$ ✓ — both sides!`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third mistake is finding only x and stopping, or writing the answer the wrong way round. The answer to a system is a pair: x comes first, y second. And the best habit is to substitute the pair you found into both equations. It takes thirty seconds but saves a lot of points.`,
          board: [
            { type: 'write', text: r`The answer is a pair $(x, y)$`, color: BLUE },
            { type: 'write', text: 'Check by substituting into both equations!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. x plus y equals seven, and x minus y equals one. How do we write the answer? Look carefully.`,
          board: [{ type: 'formula', latex: r`\begin{cases} x + y = 7 \\ x - y = 1 \end{cases}` }],
          check: {
            question: r`The answer to the system:`,
            choices: [r`$(3, 4)$`, r`$(4, 3)$`, r`$x = 4$`, r`$(4, -3)$`],
            answerIndex: 1,
            explanation: r`Add: $2x = 8$, $x = 4$; $\ y = 3$. The answer is the pair $(4, 3)$: $4 - 3 = 1$ ✓. For $(3, 4)$: $3 - 4 = -1$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item A solution of a system is a pair $(x, y)$ that satisfies every equation.
\item On the graph it is the intersection point of the lines. Intersecting — one solution, parallel — none, coinciding — infinitely many.
\item Substitution: solve for one variable and substitute into the other equation.
\item Elimination: make the coefficients opposite and add the equations.
\item At the end — check by substituting into both equations.
\end{itemize}
\textbf{Next:} nonlinear systems ($x^2 + y^2 = 25$, $x + y = 7$), systems of linear inequalities, systems with a parameter.`,
      steps: [
        {
          say: r`Let's sum up. A solution of a system is a pair that satisfies both equations, and on the graph it's the intersection point of the lines. There are two algebraic methods: substitution and elimination. Which one to choose depends on the coefficients. At the end, be sure to check.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`Solution — $(x, y)$, the intersection point` },
            { type: 'write', text: 'Methods: substitution, elimination', color: RED },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$ — no solutions`,
            },
          ],
        },
        {
          say: r`Systems of equations are the main tool for word problems on the National Certificate exam: problems about prices, motion and mixtures have two unknowns and two conditions. Later we'll solve nonlinear systems with the same methods. Good luck!`,
          board: [
            {
              type: 'write',
              text: r`Next: $\begin{cases} x^2 + y^2 = 25 \\ x + y = 7 \end{cases}$`,
            },
          ],
        },
      ],
    },
  ],
};
