import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Digital SAT. Systems of two linear equations — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-alg-systems-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Systems of Linear Equations (Digital SAT)',
    objectives: [
      'Explain what a solution of a system is, both algebraically and as the intersection point of two lines',
      'Solve a system by substitution and by elimination, and choose the faster method in seconds',
      'Decide whether a system has one solution, no solution or infinitely many, using slopes or coefficient ratios',
      'Translate word problems (tickets, coins) into a system and solve it',
      'Avoid typical SAT traps and verify answers quickly, including with the built-in Desmos calculator',
    ],
    prerequisites: [
      'Linear equations in one variable',
      'Slope-intercept form $y = mx + b$',
      'Graphing a line on the coordinate plane',
      'Proportions',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: a linear equation is a line',
        goal: 'Refresh slope-intercept form and the idea that a point lies on a line when it satisfies the equation',
        keyPoints: [
          'The graph of $ax + by = c$ is a line',
          'Slope-intercept form $y = mx + b$',
          'A point lies on a line exactly when its coordinates satisfy the equation',
        ],
        exampleIdeas: [
          '$(2, 3)$ on $y = 2x - 1$',
          '$2x + 3y = 6 \\Rightarrow y = -\\frac{2}{3}x + 2$',
        ],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why one equation is not enough',
        goal: 'A ticket problem with two unknowns and two facts leads naturally to a system',
        keyPoints: [
          'Two unknowns need two equations',
          'Guess-and-check is too slow on a timed test',
        ],
        exampleIdeas: ['120 tickets, adults 8 dollars, students 5 dollars, 810 dollars total'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'What a solution of a system is',
        goal: 'Define a solution as an ordered pair satisfying both equations and see it as the intersection point',
        keyPoints: [
          'A solution satisfies BOTH equations at the same time',
          'Geometrically: the intersection point of the two lines',
          'On the SAT, plugging in answer choices is a valid check',
        ],
        exampleIdeas: [
          '$y = x + 1$, $y = -x + 5$ meet at $(2, 3)$',
          '$x + y = 3$, $2x - y = 0$: $(1, 2)$',
        ],
      },
      {
        id: 'substitution',
        kind: 'method',
        title: 'Method 1: substitution',
        goal: 'Learn the substitution algorithm and when it is the natural choice',
        keyPoints: [
          'Isolate a variable with coefficient $1$ or $-1$',
          'Substitute into the other equation, solve, back-substitute',
          'Check the pair in both equations',
        ],
        exampleIdeas: [
          '$y = 2x - 1$, $3x + 2y = 12 \\to (2, 3)$',
          '$x = 3y + 1$, $2x - 5y = 4 \\to (7, 2)$',
        ],
      },
      {
        id: 'elimination',
        kind: 'method',
        title: 'Method 2: elimination, and choosing the faster method',
        goal: 'Learn elimination (with and without multiplying) and a quick rule for choosing the method',
        keyPoints: [
          'Make the coefficients of one variable opposites, then add',
          'Multiply whole equations when needed',
          'Isolated variable → substitution; otherwise elimination',
          'Desmos: graph both lines and click the intersection',
        ],
        exampleIdeas: [
          '$3x + 2y = 16$, $5x - 2y = 0 \\to (2, 5)$',
          '$2x + 3y = 12$, $5x - 2y = 11 \\to (3, 2)$',
          '$7x + 4y = 30$, $3x + 4y = 14 \\to x = 4$',
        ],
      },
      {
        id: 'count',
        kind: 'theorem',
        title: 'How many solutions? One, none or infinitely many',
        goal: 'Classify systems by slopes and by coefficient ratios; solve the SAT favourite "for what k…"',
        keyPoints: [
          'Different slopes → exactly one solution',
          'Same slope, different intercepts → no solution',
          'Same line → infinitely many solutions',
          'Ratio test: $\\frac{a_1}{a_2} = \\frac{b_1}{b_2}$ vs $\\frac{c_1}{c_2}$',
        ],
        exampleIdeas: [
          '$y = 2x + 1$, $y = 2x - 3$: parallel',
          '$3x + ky = 7$, $6x + 4y = 5$ no solution $\\Rightarrow k = 2$',
          '$4x - 6y = 10$, $2x - 3y = c$ infinitely many $\\Rightarrow c = 5$',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder: basic elimination → word problems → SAT shortcuts → parameter questions',
        keyPoints: [
          'Basic system',
          'Ticket problem',
          'Coin problem',
          'Find $x + y$ without finding $x$ and $y$',
          'Infinitely many solutions with two parameters',
        ],
        exampleIdeas: [
          '$x + y = 10$, $x - y = 4 \\to (7, 3)$',
          'tickets: $a = 70$, $s = 50$',
          '25 coins, 4 dollars: 15 dimes, 10 quarters',
          '$3x + 5y = 17$, $5x + 3y = 15 \\Rightarrow x + y = 4$',
          '$ax + 3y = 12$, $4x + 6y = b$: $a + b = 26$',
          '$kx - 2y = 4$, $3x + y = 1$ no solution: $k = -6$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the most common errors, why they are wrong and how to avoid them under time pressure',
        keyPoints: [
          'Sign errors when subtracting equations; multiplying only one side',
          'Answering $x$ when the question asks for $y$ or $x + y$',
          'Confusing "no solution" with "infinitely many"',
        ],
        exampleIdeas: [
          '$5x - 2y = 8$ minus $2x - 2y = 2$ gives $3x = 6$',
          '$2x + ky = 6$, $4x + 6y = 12$: $k = 3$ gives the same line',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the main ideas and connect them to the next SAT topics',
        keyPoints: [
          'A solution of a system is an ordered pair that satisfies both equations, which is the intersection point of the two lines.',
          'Use substitution when a variable is already isolated and elimination otherwise, and look for shortcuts when the question asks for a combination like $x + y$.',
          'Equal slopes mean no solution if the intercepts differ and infinitely many if the lines coincide, which the ratio test $\\frac{a_1}{a_2} = \\frac{b_1}{b_2}$ versus $\\frac{c_1}{c_2}$ decides instantly.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A \textbf{linear equation in two variables} has the form $ax + by = c$. Its graph is a straight line.
\begin{definition}
The \textbf{slope-intercept form} of a line is $y = mx + b$, where $m$ is the slope and $b$ is the $y$-intercept.
\end{definition}
To rewrite $2x + 3y = 6$ in this form, solve for $y$: $3y = -2x + 6$, so $y = -\frac{2}{3}x + 2$. The slope is $-\frac{2}{3}$ and the $y$-intercept is $2$.
\begin{remark}
A point lies on a line \emph{exactly when} its coordinates satisfy the equation of the line. For example, $(2, 3)$ lies on $y = 2x - 1$ because $2 \cdot 2 - 1 = 3$.
\end{remark}`,
      steps: [
        {
          say: r`Welcome! Systems of linear equations show up on virtually every Digital SAT, so this lesson pays off directly in points. First a quick reminder: an equation like $ax + by = c$ is a straight line, and the most useful form is $y = mx + b$.`,
          board: [
            { type: 'write', text: 'Linear equation = a line', color: BLUE },
            { type: 'write', text: r`$ax + by = c$` },
            { type: 'write', text: r`$y = mx + b$: slope $m$, $y$-intercept $b$` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`The key fact for today: a point lies on a line exactly when its coordinates make the equation true. Look: is $(2, 3)$ on $y = 2x - 1$? Two times two minus one is three — yes, it is.`,
          board: [
            { type: 'write', text: r`Is $(2, 3)$ on $y = 2x - 1$?` },
            { type: 'write', text: r`$2 \cdot 2 - 1 = 3$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Your turn. Rewrite $2x + 3y = 6$ in slope-intercept form in your head. What is the slope of this line?`,
          board: [{ type: 'write', text: r`$2x + 3y = 6 \Rightarrow y = \ ?$`, color: RED }],
          check: {
            question: r`What is the slope of the line $2x + 3y = 6$?`,
            choices: [r`$-\frac{2}{3}$`, r`$\frac{2}{3}$`, r`$-2$`, r`$\frac{3}{2}$`],
            answerIndex: 0,
            explanation: r`$3y = -2x + 6$, so $y = -\frac{2}{3}x + 2$. The slope is $-\frac{2}{3}$. In general the slope of $ax + by = c$ is $-\frac{a}{b}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A school sold $120$ tickets to a play. Adult tickets cost $8$ dollars and student tickets cost $5$ dollars. The total revenue was $810$ dollars. How many adult tickets were sold?
\end{example}
There are two unknowns: the number of adult tickets $a$ and the number of student tickets $s$. One equation cannot determine two unknowns, but the problem gives \emph{two} facts:
\[ a + s = 120 \quad \text{(number of tickets)}, \qquad 8a + 5s = 810 \quad \text{(money)}. \]
Guess-and-check would take minutes; a \textbf{system of equations} solves it in seconds. We will finish this problem in the worked examples.`,
      steps: [
        {
          say: r`Here is a typical SAT word problem. A school sold 120 tickets: adults pay 8 dollars, students pay 5 dollars, and the total was 810 dollars. How many adult tickets? Guessing would eat your time — we need a better tool.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Tickets problem', color: BLUE },
            { type: 'write', text: '120 tickets: adult 8 dollars, student 5 dollars' },
            { type: 'write', text: 'total 810 dollars. Adult tickets = ?' },
          ],
        },
        {
          say: r`Let $a$ be the adult tickets and $s$ the student tickets. Each fact gives one equation: the count gives $a + s = 120$, the money gives $8a + 5s = 810$. Two unknowns need two equations — that pair is a system.`,
          board: [
            { type: 'write', text: r`$a + s = 120$ (count)` },
            { type: 'write', text: r`$8a + 5s = 810$ (money)` },
            { type: 'write', text: '2 unknowns → 2 equations = a system', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
A \textbf{system of two linear equations} is a pair of linear equations in the same variables:
\[ \begin{cases} a_1x + b_1y = c_1 \\ a_2x + b_2y = c_2 \end{cases} \]
A \textbf{solution} of the system is an ordered pair $(x, y)$ that satisfies \emph{both} equations at the same time.
\end{definition}
Each equation is a line, and each line is the set of all pairs satisfying that equation. Hence a solution of the system is a point lying on \emph{both} lines — an \textbf{intersection point}.
\begin{example}
The lines $y = x + 1$ and $y = -x + 5$ meet at $(2, 3)$: indeed $3 = 2 + 1$ and $3 = -2 + 5$.
\end{example}
\begin{remark}
On a multiple-choice question you may simply test each answer choice in both equations. A choice that fails even one equation is not a solution.
\end{remark}`,
      steps: [
        {
          say: r`Now the precise definition. A system is two equations in the same variables. A solution is an ordered pair that makes BOTH equations true at the same time — satisfying just one equation is not enough.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'System of two linear equations', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{cases} a_1x + b_1y = c_1 \\ a_2x + b_2y = c_2 \end{cases}`,
            },
            { type: 'write', text: r`Solution: a pair $(x, y)$ true in BOTH`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let me draw it. Here is $y = x + 1$ in blue and $y = -x + 5$ in red. Every point of a line satisfies its equation, so the point on both lines — the intersection $(2, 3)$ — is the solution. Check: $2 + 1 = 3$ and $-2 + 5 = 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x + 1', color: BLUE },
            { type: 'plot', expr: '-x + 5', color: RED },
            { type: 'point', at: [2, 3], label: '(2, 3)' },
            { type: 'write', text: r`$3 = 2 + 1$ ✓ and $3 = -2 + 5$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`On the SAT, if the answers are ordered pairs, testing the choices is a legitimate and fast strategy. Try it: which pair solves this system?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x + y = 3$, $2x - y = 0$` },
            { type: 'write', text: 'Test each choice in BOTH equations', color: RED },
          ],
          check: {
            question: r`Which ordered pair is the solution of $x + y = 3$ and $2x - y = 0$?`,
            choices: [r`$(1, 2)$`, r`$(2, 1)$`, r`$(0, 3)$`, r`$(3, 0)$`],
            answerIndex: 0,
            explanation: r`$1 + 2 = 3$ and $2 \cdot 1 - 2 = 0$. The other pairs satisfy the first equation but not the second: for $(2, 1)$, $4 - 1 = 3 \ne 0$.`,
          },
        },
      ],
    },
    /* 4. substitution */
    {
      materialLatex: r`\begin{rule}[substitution]
\begin{enumerate}
\item Solve one equation for a variable, preferably one with coefficient $1$ or $-1$.
\item Substitute that expression into the \emph{other} equation.
\item Solve the resulting equation in one variable.
\item Back-substitute to find the other variable.
\item Check the pair in both original equations.
\end{enumerate}
\end{rule}
\begin{example}
Solve $y = 2x - 1$, $3x + 2y = 12$.
\end{example}
\begin{solution}
$y$ is already isolated, so substitute:
\begin{align*}
3x + 2(2x - 1) &= 12\\
3x + 4x - 2 &= 12\\
7x &= 14\\
x &= 2.
\end{align*}
Then $y = 2 \cdot 2 - 1 = 3$. Check: $3 \cdot 2 + 2 \cdot 3 = 12$ ✓. The solution is $(2, 3)$.
\end{solution}`,
      steps: [
        {
          say: r`Method one: substitution. The idea is simple — express one variable through the other and plug it in, so that the system becomes a single equation with one unknown. Here is the five-step procedure.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Substitution', color: BLUE },
            { type: 'write', text: '1) isolate a variable (coefficient 1)' },
            { type: 'write', text: '2) plug into the OTHER equation' },
            { type: 'write', text: '3) solve 4) back-substitute 5) check' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Example: $y = 2x - 1$ and $3x + 2y = 12$. Look, $y$ is already isolated — a clear signal for substitution. Replace $y$ by $2x - 1$, with parentheses! Then $3x + 4x - 2 = 12$, so $7x = 14$ and $x = 2$.`,
          board: [
            { type: 'write', text: r`$y = 2x - 1$, $3x + 2y = 12$`, color: BLUE },
            { type: 'write', text: r`$3x + 2(2x - 1) = 12$` },
            { type: 'write', text: r`$3x + 4x - 2 = 12$` },
            { type: 'write', text: r`$7x = 14 \Rightarrow x = 2$` },
          ],
        },
        {
          say: r`Back-substitute: $y = 2 \cdot 2 - 1 = 3$. And always check in the equation you did not use: $6 + 6 = 12$, correct. Now you solve one — $x = 3y + 1$ and $2x - 5y = 4$.`,
          board: [
            { type: 'write', text: r`$y = 2 \cdot 2 - 1 = 3$; check: $6 + 6 = 12$ ✓` },
            { type: 'write', text: r`Answer: $(2, 3)$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Solve $x = 3y + 1$ and $2x - 5y = 4$.`,
            choices: [r`$(7, 2)$`, r`$(2, 7)$`, r`$(4, 1)$`, r`$(1, 0)$`],
            answerIndex: 0,
            explanation: r`$2(3y + 1) - 5y = 4$, so $6y + 2 - 5y = 4$ and $y = 2$. Then $x = 3 \cdot 2 + 1 = 7$. Check: $14 - 10 = 4$ ✓.`,
          },
        },
      ],
    },
    /* 5. elimination + choosing */
    {
      materialLatex: r`\begin{rule}[elimination]
Make the coefficients of one variable \textbf{opposite numbers} (multiplying whole equations if necessary), then add the equations: that variable cancels.
\end{rule}
\begin{example}
Solve $3x + 2y = 16$, $5x - 2y = 0$.
\end{example}
\begin{solution}
The $y$-coefficients are already opposite. Adding: $8x = 16$, $x = 2$. Then $6 + 2y = 16$, $y = 5$. Check: $10 - 10 = 0$ ✓. Solution $(2, 5)$.
\end{solution}
\begin{example}
Solve $2x + 3y = 12$, $5x - 2y = 11$.
\end{example}
\begin{solution}
Multiply the first equation by $2$ and the second by $3$:
\begin{align*}
4x + 6y &= 24\\
15x - 6y &= 33.
\end{align*}
Adding: $19x = 57$, so $x = 3$. Then $6 + 3y = 12$, $y = 2$. Check: $15 - 4 = 11$ ✓. Solution $(3, 2)$.
\end{solution}
\begin{remark}[choosing the method]
If a variable is already isolated or has coefficient $\pm 1$, use \textbf{substitution}; otherwise use \textbf{elimination}. If the question asks for a combination such as $x + y$ or $x - y$, first try adding or subtracting the equations as they are.
\end{remark}
\begin{remark}[Desmos]
The Digital SAT has a built-in Desmos graphing calculator. Type both equations exactly as given, click the intersection point and read off $(x, y)$. Use it to check an algebraic answer, or when the numbers are ugly.
\end{remark}`,
      steps: [
        {
          say: r`Method two: elimination. Look at $3x + 2y = 16$ and $5x - 2y = 0$. The $y$-terms are $+2y$ and $-2y$ — opposites. If we add the equations, $y$ disappears: $8x = 16$, so $x = 2$, and then $y = 5$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Elimination', color: BLUE },
            { type: 'formula', latex: r`\begin{cases} 3x + 2y = 16 \\ 5x - 2y = 0 \end{cases}` },
            { type: 'write', text: r`add: $8x = 16 \Rightarrow x = 2$` },
            { type: 'write', text: r`$6 + 2y = 16 \Rightarrow y = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Usually nothing cancels right away. For $2x + 3y = 12$ and $5x - 2y = 11$, multiply the first by 2 and the second by 3 — every term, both sides! Now $6y$ and $-6y$ cancel: $19x = 57$, $x = 3$, and back in the first equation $y = 2$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\begin{cases} 2x + 3y = 12 & |\cdot 2 \\ 5x - 2y = 11 & |\cdot 3 \end{cases}`,
            },
            { type: 'write', text: r`$4x + 6y = 24$` },
            { type: 'write', text: r`$15x - 6y = 33$` },
            { type: 'write', text: r`add: $19x = 57 \Rightarrow x = 3,\ y = 2$`, color: GREEN },
          ],
        },
        {
          say: r`How to choose in two seconds? A variable already alone, or with coefficient one — substitution. Otherwise — elimination. And if the question asks for $x + y$ or for just one variable, think about adding or subtracting the equations as they stand.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Which method?', color: BLUE },
            { type: 'write', text: r`isolated / coefficient $\pm 1$ → substitution` },
            { type: 'write', text: 'otherwise → elimination' },
            { type: 'write', text: r`asked for $x + y$? try adding first`, color: RED },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`If $7x + 4y = 30$ and $3x + 4y = 14$, what is the value of $x$?`,
            choices: [r`$4$`, r`$11$`, r`$2$`, r`$1.6$`],
            answerIndex: 0,
            explanation: r`The $y$-terms are equal, so subtract the equations: $4x = 16$, $x = 4$. No need to find $y$ (it is $0.5$).`,
          },
        },
        {
          say: r`A pro tip for the Digital SAT: the built-in Desmos calculator. Type both equations exactly as given, click where the lines cross, and read the coordinates. It takes about twenty seconds — perfect for checking your algebra or for ugly decimals.`,
          board: [
            { type: 'write', text: 'Desmos check:', color: BLUE },
            { type: 'write', text: 'type both equations as given' },
            { type: 'write', text: r`click the intersection → $(x, y)$`, color: GREEN },
          ],
        },
      ],
    },
    /* 6. number of solutions */
    {
      materialLatex: r`Two lines in a plane either intersect in one point, are parallel, or coincide. Therefore a linear system has exactly one solution, no solution, or infinitely many solutions.
\begin{theorem}[number of solutions]
For the system $a_1x + b_1y = c_1$, $a_2x + b_2y = c_2$ (with $a_2, b_2, c_2 \ne 0$):
\begin{itemize}
\item exactly one solution $\iff \frac{a_1}{a_2} \ne \frac{b_1}{b_2}$ (different slopes);
\item no solution $\iff \frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$ (parallel lines);
\item infinitely many solutions $\iff \frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ (the same line).
\end{itemize}
\end{theorem}
\begin{proof}
The slope of $ax + by = c$ is $-\frac{a}{b}$. The slopes are equal exactly when $\frac{a_1}{b_1} = \frac{a_2}{b_2}$, that is, $\frac{a_1}{a_2} = \frac{b_1}{b_2}$. If in addition the $c$-ratio is the same, the second equation is a multiple of the first — the same line. If it differs, the lines are parallel and distinct.
\end{proof}
\begin{remark}
Without fractions: equal slopes $\iff a_1b_2 = a_2b_1$. This form also works when some coefficient is $0$.
\end{remark}
\begin{example}
For what value of $k$ does $3x + ky = 7$, $6x + 4y = 5$ have no solution?
\end{example}
\begin{solution}
We need $\frac{3}{6} = \frac{k}{4}$, so $k = 2$. Check the constants: $\frac{7}{5} \ne \frac{1}{2}$ ✓, so the lines are parallel and distinct. Answer: $k = 2$.
\end{solution}`,
      steps: [
        {
          say: r`Now the SAT favourite: how many solutions does a system have? Two lines can cross once, be parallel, or lie on top of each other. So there are only three possibilities: one solution, none, or infinitely many.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'How many solutions?', color: BLUE },
            { type: 'write', text: 'different slopes → exactly one' },
            { type: 'write', text: 'same slope, different intercepts → none' },
            { type: 'write', text: 'same line → infinitely many' },
          ],
        },
        {
          say: r`Look at $y = 2x + 1$ and $y = 2x - 3$. Same slope 2, different intercepts — parallel lines that never meet. Algebra agrees: setting them equal gives $1 = -3$, a false statement, so there is no solution.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '2*x + 1', color: BLUE },
            { type: 'plot', expr: '2*x - 3', color: RED },
            { type: 'write', text: r`$2x + 1 = 2x - 3 \Rightarrow 1 = -3$ ✗`, color: RED },
          ],
        },
        {
          say: r`In standard form you do not even need slopes — compare coefficient ratios. If the $x$ and $y$ ratios are equal but the constant ratio differs: no solution. If all three ratios are equal: one equation is a multiple of the other, infinitely many.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'No solution:' },
            { type: 'formula', latex: r`\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Infinitely many:' },
            { type: 'formula', latex: r`\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Classic SAT question: for what $k$ does $3x + ky = 7$, $6x + 4y = 5$ have no solution? Set the $x$- and $y$-ratios equal: three sixths equals $k$ over four, so $k = 2$. Then confirm the constants differ: seven fifths is not one half.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3x + ky = 7$, $6x + 4y = 5$: no solution`, color: BLUE },
            { type: 'formula', latex: r`\frac{3}{6} = \frac{k}{4} \Rightarrow k = 2` },
            { type: 'write', text: r`check: $\frac{7}{5} \ne \frac{1}{2}$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now the mirror question — infinitely many solutions. Here all three ratios must be equal. Find $c$ for the system $4x - 6y = 10$ and $2x - 3y = c$.`,
          board: [{ type: 'write', text: r`$4x - 6y = 10$, $2x - 3y = c$: infinitely many` }],
          check: {
            question: r`For what value of $c$ does the system $4x - 6y = 10$, $2x - 3y = c$ have infinitely many solutions?`,
            choices: [r`$5$`, r`$10$`, r`$20$`, r`$-5$`],
            answerIndex: 0,
            explanation: r`$\frac{4}{2} = \frac{-6}{-3} = 2$, so we need $\frac{10}{c} = 2$, i.e. $c = 5$. The first equation is exactly twice the second.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Solve $x + y = 10$, $x - y = 4$.
\end{example}
\begin{solution}
Add: $2x = 14$, $x = 7$; then $y = 10 - 7 = 3$. Solution $(7, 3)$.
\end{solution}
\begin{example}[tickets]
$120$ tickets were sold: adults $8$ dollars, students $5$ dollars, total $810$ dollars. How many of each?
\end{example}
\begin{solution}
$a + s = 120$, $8a + 5s = 810$. From the first, $s = 120 - a$:
\begin{align*}
8a + 5(120 - a) &= 810\\
3a + 600 &= 810\\
a &= 70,
\end{align*}
so $s = 50$. Check: $560 + 250 = 810$ ✓.
\end{solution}
\begin{example}[coins]
A jar holds $25$ coins, all dimes ($10$ cents) and quarters ($25$ cents), worth $4$ dollars in total. How many of each?
\end{example}
\begin{solution}
Work in cents: $d + q = 25$, $10d + 25q = 400$. With $d = 25 - q$: $250 - 10q + 25q = 400$, so $15q = 150$, $q = 10$, $d = 15$. Check: $150 + 250 = 400$ ✓.
\end{solution}
\begin{example}[SAT shortcut]
If $3x + 5y = 17$ and $5x + 3y = 15$, what is $x + y$?
\end{example}
\begin{solution}
Add the equations: $8x + 8y = 32$, so $x + y = 4$. (Indeed $x = 1.5$, $y = 2.5$, but we never needed them.)
\end{solution}
\begin{example}[SAT hard]
The system $ax + 3y = 12$, $4x + 6y = b$ has infinitely many solutions. Find $a + b$.
\end{example}
\begin{solution}
All ratios are equal: $\frac{a}{4} = \frac{3}{6} = \frac{12}{b}$. Hence $a = 2$, $b = 24$ and $a + b = 26$. Check: $2(2x + 3y) = 4x + 6y = 24$ ✓.
\end{solution}
\begin{example}[SAT]
For what value of $k$ does $kx - 2y = 4$, $3x + y = 1$ have no solution?
\end{example}
\begin{solution}
$\frac{k}{3} = \frac{-2}{1}$ gives $k = -6$; the constants $\frac{4}{1} \ne -2$ ✓. Answer $k = -6$.
\end{solution}`,
      steps: [
        {
          say: r`Time for the example ladder, from easy to SAT-hard. First: $x + y = 10$, $x - y = 4$. The $y$-terms are opposite, so add: $2x = 14$, $x = 7$, and $y = 3$. Ten seconds, done.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $x + y = 10$, $x - y = 4$`, color: BLUE },
            { type: 'write', text: r`add: $2x = 14 \Rightarrow x = 7$` },
            { type: 'write', text: r`$y = 10 - 7 = 3$; answer $(7, 3)$`, color: GREEN },
          ],
        },
        {
          say: r`Now back to our tickets. $a + s = 120$ and $8a + 5s = 810$. The first equation is easy to solve for $s$: $s = 120 - a$. Substitute it: $8a + 600 - 5a = 810$, so $3a = 210$.`,
          board: [
            { type: 'write', text: r`2) $a + s = 120$, $8a + 5s = 810$`, color: BLUE },
            { type: 'write', text: r`$8a + 5(120 - a) = 810$` },
            { type: 'write', text: r`$3a + 600 = 810 \Rightarrow 3a = 210$` },
          ],
        },
        {
          say: r`So $a = 70$ adult tickets and $s = 50$ student tickets. Check the money: 70 times 8 is 560, 50 times 5 is 250, total 810. We answered the question from the beginning of the lesson.`,
          board: [
            { type: 'write', text: r`$a = 70$, $s = 50$`, color: GREEN },
            { type: 'write', text: r`check: $560 + 250 = 810$ ✓` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Coins: 25 coins, dimes and quarters, worth 4 dollars. Tip: convert to cents to avoid decimals. $d + q = 25$ and $10d + 25q = 400$. Substituting $d = 25 - q$ gives $15q = 150$, so 10 quarters and 15 dimes. Try a similar one yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $d + q = 25$, $10d + 25q = 400$ (cents)`, color: BLUE },
            { type: 'write', text: r`$10(25 - q) + 25q = 400$` },
            { type: 'write', text: r`$15q = 150 \Rightarrow q = 10,\ d = 15$`, color: GREEN },
          ],
          check: {
            question: r`A jar has $30$ coins, all nickels ($5$ cents) and dimes ($10$ cents), worth $2.10$ dollars. How many dimes are there?`,
            choices: [r`$12$`, r`$18$`, r`$15$`, r`$21$`],
            answerIndex: 0,
            explanation: r`$n + d = 30$, $5n + 10d = 210$. Substituting $n = 30 - d$: $150 + 5d = 210$, so $d = 12$ (and $n = 18$). Check: $90 + 120 = 210$ ✓.`,
          },
        },
        {
          say: r`Now an SAT shortcut. $3x + 5y = 17$ and $5x + 3y = 15$; the question asks for $x + y$. Do not solve for $x$ and $y$! Add the equations: $8x + 8y = 32$, divide by 8 — $x + y = 4$. Read what is asked before you start.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $3x + 5y = 17$, $5x + 3y = 15$; $x + y = ?$`, color: BLUE },
            { type: 'write', text: r`add: $8x + 8y = 32$` },
            { type: 'write', text: r`$x + y = 4$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`SAT-hard level: $ax + 3y = 12$ and $4x + 6y = b$ have infinitely many solutions; find $a + b$. All three ratios are equal to three sixths, one half. So $a = 2$ and $b = 24$, and $a + b = 26$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $ax + 3y = 12$, $4x + 6y = b$: infinitely many`,
              color: BLUE,
            },
            { type: 'formula', latex: r`\frac{a}{4} = \frac{3}{6} = \frac{12}{b} = \frac{1}{2}` },
            { type: 'write', text: r`$a = 2$, $b = 24$, $a + b = 26$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Last rung, on your own: a "no solution" question with a negative coefficient. Compare the $x$- and $y$-ratios, then remember to check the constants.`,
          board: [
            { type: 'write', text: r`6) $kx - 2y = 4$, $3x + y = 1$: no solution`, color: BLUE },
          ],
          check: {
            question: r`For what value of $k$ does the system $kx - 2y = 4$, $3x + y = 1$ have no solution?`,
            choices: [r`$-6$`, r`$6$`, r`$\frac{3}{2}$`, r`$-\frac{3}{2}$`],
            answerIndex: 0,
            explanation: r`$\frac{k}{3} = \frac{-2}{1}$, so $k = -6$. The constant ratio is $\frac{4}{1} = 4 \ne -2$, so the lines are parallel and distinct.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: signs and partial multiplication]
When subtracting equations, subtract \emph{every} term. From $5x - 2y = 8$ minus $2x - 2y = 2$ some students write $3x - 4y = 6$. Correct: $-2y - (-2y) = 0$, so $3x = 6$, $x = 2$, $y = 1$. Similarly, multiplying $x + 3y = 5$ by $2$ gives $2x + 6y = 10$, not $2x + 6y = 5$.
\end{remark}
\begin{remark}[mistake 2: answering the wrong quantity]
The SAT often asks for $y$, for $x + y$ or for $2x$. The value of $x$ is usually among the answer choices as a trap. Reread the question before choosing.
\end{remark}
\begin{remark}[mistake 3: "no solution" versus "infinitely many"]
Equal slopes alone do not mean "no solution". For $2x + ky = 6$, $4x + 6y = 12$ with $k = 3$ all ratios equal $\frac{1}{2}$: the lines coincide and there are infinitely many solutions. Hence \emph{no} value of $k$ makes this system have no solution.
\end{remark}`,
      steps: [
        {
          say: r`Now the traps that cost students points. First, signs. Subtract $2x - 2y = 2$ from $5x - 2y = 8$: many write $3x - 4y = 6$. But minus negative $2y$ is plus $2y$, so $y$ cancels: $3x = 6$. Same with multiplying — multiply both sides, every term.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(5x - 2y) - (2x - 2y) = 8 - 2$` },
            { type: 'write', text: r`$3x - 4y = 6$ ✗`, color: RED },
            { type: 'write', text: r`$3x = 6 \Rightarrow x = 2,\ y = 1$ ✓`, color: GREEN },
            { type: 'write', text: r`$2(x + 3y = 5)$: $2x + 6y = 10$, not $= 5$`, color: RED },
          ],
        },
        {
          say: r`Second trap: answering the wrong quantity. The question asks for $y$ or for $x + y$, you find $x$ — and of course $x$ is waiting among the answer choices. Before you click, reread the last line of the question.`,
          board: [
            { type: 'write', text: 'Reread: WHAT is asked? $x$, $y$, $x + y$?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Third trap: equal slopes do not automatically mean no solution — the lines might be the same. Look at $2x + ky = 6$ and $4x + 6y = 12$. What happens when $k = 3$?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2x + ky = 6$, $4x + 6y = 12$, $k = 3$`, color: BLUE },
            { type: 'formula', latex: r`\frac{2}{4} = \frac{3}{6} = \frac{6}{12}` },
          ],
          check: {
            question: r`For $k = 3$, how many solutions does $2x + ky = 6$, $4x + 6y = 12$ have?`,
            choices: ['Infinitely many', 'No solution', 'Exactly one'],
            answerIndex: 0,
            explanation: r`All three ratios equal $\frac{1}{2}$: the second equation is twice the first, so they describe the same line. No value of $k$ gives "no solution" here.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item A solution of a system is an ordered pair satisfying \emph{both} equations — the intersection point of the two lines.
\item Substitution: when a variable is isolated or has coefficient $\pm 1$. Elimination: otherwise; multiply whole equations so that one variable cancels.
\item If the question asks for $x + y$ (or similar), try adding or subtracting the equations directly.
\item One solution: different slopes. No solution: $\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$. Infinitely many: all three ratios equal.
\item Check your answer in both equations or with Desmos.
\end{itemize}
\textbf{Next topics:} linear inequalities in two variables, and systems of a linear and a quadratic equation, where the same "intersection" idea is used.`,
      steps: [
        {
          say: r`Let us sum up. A solution of a system is the point where the two lines meet; it must satisfy both equations. Substitution when a variable is isolated, elimination otherwise, and for $x + y$ questions look for a shortcut.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'solution = intersection, true in BOTH' },
            { type: 'write', text: 'isolated → substitution; else elimination' },
            { type: 'write', text: r`asked $x + y$? add or subtract first` },
          ],
        },
        {
          say: r`For the number of solutions, compare ratios: equal $x$ and $y$ ratios with a different constant ratio means none, all equal means infinitely many. Next we will use the same intersection idea for inequalities and linear-quadratic systems. Good luck on your practice set!`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}\ \text{none}`,
            },
            {
              type: 'formula',
              latex: r`\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}\ \text{infinite}`,
            },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
