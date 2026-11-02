import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Digital SAT. Linear equations in one variable — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-alg-linear-eq-1-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Linear Equations in One Variable (Digital SAT)',
    objectives: [
      'Solve any linear equation in one variable: clear fractions, distribute, collect terms, divide',
      'Decide instantly whether an equation has one solution, no solution or infinitely many',
      'Find constants that make an equation have no solution or infinitely many solutions',
      'Answer "what is the value of $6x + 10$?" questions without finding $x$ first',
      'Translate word problems into an equation and avoid the classic SAT sign and fraction traps',
    ],
    prerequisites: [
      'Operations with negative numbers and fractions',
      'The distributive property $a(b + c) = ab + ac$',
      'Combining like terms',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: an equation is a balance',
        goal: 'Refresh the balance idea: doing the same operation to both sides keeps the equation true',
        keyPoints: [
          'An equation states that two expressions are equal',
          'The same operation on both sides keeps the balance',
          'Undo operations in reverse order',
        ],
        exampleIdeas: [r`$x + 7 = 12 \to x = 5$`, r`$4x = 28 \to x = 7$`],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'A plumber’s bill',
        goal: 'A typical SAT word problem that leads to a linear equation',
        keyPoints: ['Fixed fee plus a rate per hour', 'One unknown, one fact, one equation'],
        exampleIdeas: ['40 dollars + 30 dollars per hour, bill 160 dollars'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Linear equation and its solution',
        goal: 'Define a linear equation in one variable and what it means to be a solution',
        keyPoints: [
          r`Form $ax + b = c$ with $a \ne 0$`,
          'A solution makes the equation a true statement',
          'Plugging in is a full check',
        ],
        exampleIdeas: ['$4x - 5 = 7$: $x = 3$', r`$x = \frac{c - b}{a}$`],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'The four-step solving routine',
        goal: 'Learn one routine that solves every linear equation, including ones with parentheses and fractions',
        keyPoints: [
          'Clear fractions by multiplying every term by the LCD',
          'Distribute and combine like terms on each side',
          'Collect $x$-terms on one side, numbers on the other',
          'Divide by the coefficient and check',
        ],
        exampleIdeas: [
          r`$3(x - 2) = 5x + 4 \to x = -5$`,
          r`$\frac{x}{3} + \frac{x}{2} = 10 \to x = 12$`,
          r`$\frac{x + 1}{4} = \frac{x - 2}{3} \to x = 11$`,
        ],
      },
      {
        id: 'count',
        kind: 'theorem',
        title: 'One solution, no solution or infinitely many',
        goal: 'Classify equations by what remains after simplifying, and solve the SAT parameter questions',
        keyPoints: [
          'Simplify to $kx = m$',
          r`$k \ne 0$: one solution; $k = 0, m \ne 0$: none; $k = 0, m = 0$: infinitely many`,
          'Infinitely many: both sides identical; none: same $x$-coefficient, different constants',
        ],
        exampleIdeas: [
          '$2(x + 3) = 2x + 5$: none',
          '$4(x - 1) + 2 = 4x - 2$: infinitely many',
          '$p(x + 3) = 5x + n$: $p = 5$, $n = 15$',
        ],
      },
      {
        id: 'shortcuts',
        kind: 'method',
        title: 'SAT shortcuts: solve for the expression, use Desmos',
        goal: 'Save time when the question asks for an expression, and verify with Desmos',
        keyPoints: [
          'If asked for $6x + 10$ and you know $3x + 5$, just double',
          'Multiply or divide the whole equation to reach the target',
          r`Desmos: graph each side as $y = \ldots$ and read the $x$ of the intersection`,
        ],
        exampleIdeas: [
          r`$3x + 5 = 17 \Rightarrow 6x + 10 = 34$`,
          r`$4x - 6 = 10 \Rightarrow 2x - 3 = 5$`,
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder: basic → word problem → fractions → literal equation → parameter',
        keyPoints: [
          'Variables on both sides',
          'Word problem',
          'Fractions on both sides',
          'Solve a formula for a variable',
          'Shortcut and parameter questions',
        ],
        exampleIdeas: [
          r`$5x - 8 = 2x + 13 \to x = 7$`,
          r`$40 + 30h = 160 \to h = 4$`,
          r`$\frac{2x - 1}{3} = \frac{x + 4}{2} \to x = 14$`,
          r`$F = \frac{9}{5}C + 32 \to C = \frac{5}{9}(F - 32)$`,
          r`$\frac{3}{4}x - 2 = 7 \Rightarrow 3x = 36$`,
          '$2(3x - 4) = kx + 1$ no solution: $k = 6$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the most common errors and how to avoid them under time pressure',
        keyPoints: [
          'Distributing a negative sign',
          'Multiplying only some terms when clearing fractions',
          'Misreading $0 = 0$ and $6x = 0$',
        ],
        exampleIdeas: [
          r`$5 - 2(x - 3) = 1 \to x = 5$`,
          r`$\frac{x}{2} + 3 = 5 \to x = 4$`,
          r`$6x = 0 \to x = 0$ (one solution)`,
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the main ideas and connect them to the next SAT topics',
        keyPoints: [
          'Solve a linear equation by clearing fractions, distributing, collecting the $x$-terms on one side and dividing by the coefficient, then check by plugging in.',
          r`After simplifying to $kx = m$, the equation has one solution if $k \ne 0$, no solution if $k = 0$ and $m \ne 0$, and infinitely many if both are $0$.`,
          'When the question asks for an expression such as $6x + 10$, scale the given equation instead of solving for $x$, and always reread what is asked.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`An \textbf{equation} states that two expressions are equal. You can think of it as a balance: the scale stays level as long as you do \emph{the same thing to both sides}.
\begin{rule}[balance]
You may add the same number to both sides, subtract the same number from both sides, multiply both sides by the same number, or divide both sides by the same \emph{nonzero} number.
\end{rule}
\begin{example}
$x + 7 = 12$: subtract $7$ from both sides, $x = 5$. \quad $4x = 28$: divide both sides by $4$, $x = 7$.
\end{example}`,
      steps: [
        {
          say: r`Welcome! Linear equations in one variable are the foundation of the whole SAT Math section — several questions on every test are exactly this, and many harder ones reduce to it. Let us start with the key idea: an equation is a balance.`,
          board: [
            { type: 'write', text: 'Equation = a balance', color: BLUE },
            { type: 'write', text: 'same operation on BOTH sides' },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Look: $x + 7 = 12$. Seven is added to $x$, so we undo it by subtracting seven from both sides, and $x = 5$. In $4x = 28$ the $x$ is multiplied by four, so we divide both sides by four: $x = 7$.`,
          board: [
            { type: 'write', text: r`$x + 7 = 12 \quad | -7$` },
            { type: 'write', text: r`$x = 5$`, color: GREEN },
            { type: 'write', text: r`$4x = 28 \quad | \div 4$` },
            { type: 'write', text: r`$x = 7$`, color: GREEN },
          ],
        },
        {
          say: r`Quick warm-up. Which first move turns $3x - 4 = 11$ into an equation with only the $x$-term on the left?`,
          board: [{ type: 'write', text: r`$3x - 4 = 11$: first step?`, color: RED }],
          check: {
            question: r`What is the best first step to solve $3x - 4 = 11$?`,
            choices: [
              'Divide both sides by 3',
              'Add 4 to both sides',
              'Subtract 4 from both sides',
              'Multiply both sides by 3',
            ],
            answerIndex: 1,
            explanation: r`The $-4$ is undone by adding $4$: $3x = 15$, then $x = 5$. Undo operations in reverse order: first the addition or subtraction, then the multiplication.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A plumber charges a fixed fee of $40$ dollars plus $30$ dollars per hour of work. A customer's bill was $160$ dollars. How many hours did the plumber work?
\end{example}
Let $h$ be the number of hours. The bill is the fee plus the hourly charge:
\[ 40 + 30h = 160. \]
One unknown and one fact give one \textbf{linear equation}. We will solve it in the worked examples.`,
      steps: [
        {
          say: r`Here is a typical SAT word problem. A plumber charges a 40-dollar fee plus 30 dollars per hour, and the bill was 160 dollars. How many hours? You could guess and check, but the SAT rewards a two-line algebraic solution.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Plumber', color: BLUE },
            { type: 'write', text: 'fee 40 dollars + 30 dollars per hour' },
            { type: 'write', text: 'bill 160 dollars. Hours = ?' },
          ],
        },
        {
          say: r`Let $h$ be the number of hours. The hourly part is $30h$, plus the fixed 40, equals 160. That is a linear equation in one variable — the subject of today's lesson.`,
          board: [
            { type: 'write', text: r`$h$ = hours` },
            { type: 'write', text: r`$40 + 30h = 160$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
A \textbf{linear equation in one variable} is an equation that can be written as $ax + b = c$, where $a$, $b$, $c$ are constants and $a \ne 0$. The variable appears only to the first power: no $x^2$, no $\frac{1}{x}$.
\end{definition}
\begin{definition}
A \textbf{solution} of an equation is a value of the variable that makes the equation a true statement.
\end{definition}
Solving $ax + b = c$: subtract $b$, then divide by $a$:
\[ x = \frac{c - b}{a}. \]
\begin{example}
Is $x = 3$ a solution of $4x - 5 = 7$? Substitute: $4 \cdot 3 - 5 = 12 - 5 = 7$ ✓. Yes.
\end{example}`,
      steps: [
        {
          say: r`Now the precise definition. A linear equation in one variable can be written as $ax + b = c$ with $a$ not zero. The variable appears only to the first power — no squares, no $x$ in a denominator.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Linear equation in one variable', color: BLUE },
            { type: 'formula', latex: r`ax + b = c, \quad a \ne 0` },
            { type: 'write', text: r`solution: $x = \frac{c - b}{a}$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`A solution is a number that makes the equation true. Checking is easy and you should always do it: is $x = 3$ a solution of $4x - 5 = 7$? Four times three is twelve, minus five is seven. Yes, it is.`,
          board: [
            { type: 'write', text: r`$4x - 5 = 7$, $x = 3$?` },
            { type: 'write', text: r`$4 \cdot 3 - 5 = 7$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`On a multiple-choice question, plugging in the choices is always a backup plan. Try it: which value is the solution of $6x + 9 = 2x - 7$?`,
          board: [{ type: 'write', text: r`$6x + 9 = 2x - 7$` }],
          check: {
            question: r`Which value of $x$ is the solution of $6x + 9 = 2x - 7$?`,
            choices: [r`$4$`, r`$-\frac{1}{2}$`, r`$-2$`, r`$-4$`],
            answerIndex: 3,
            explanation: r`$6x - 2x = -7 - 9$, so $4x = -16$ and $x = -4$. Check: $-24 + 9 = -15$ and $-8 - 7 = -15$ ✓.`,
          },
        },
      ],
    },
    /* 4. method */
    {
      materialLatex: r`\begin{rule}[solving a linear equation]
\begin{enumerate}
\item \textbf{Clear fractions}: multiply \emph{every term} of both sides by the least common denominator.
\item \textbf{Distribute} and combine like terms on each side.
\item \textbf{Collect}: $x$-terms on one side, numbers on the other.
\item \textbf{Divide} by the coefficient of $x$, then check.
\end{enumerate}
\end{rule}
\begin{example}
Solve $3(x - 2) = 5x + 4$.
\end{example}
\begin{solution}
\begin{align*}
3x - 6 &= 5x + 4\\
-6 - 4 &= 5x - 3x\\
-10 &= 2x\\
x &= -5.
\end{align*}
Check: $3(-7) = -21$ and $5(-5) + 4 = -21$ ✓.
\end{solution}
\begin{example}
Solve $\frac{x}{3} + \frac{x}{2} = 10$.
\end{example}
\begin{solution}
The LCD is $6$. Multiply every term by $6$: $2x + 3x = 60$, so $5x = 60$ and $x = 12$. Check: $4 + 6 = 10$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Every linear equation on the SAT falls to one routine of four steps: clear fractions, distribute, collect, divide. Learn this order and you will never be stuck on where to start.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Routine', color: BLUE },
            { type: 'write', text: '1) clear fractions (× LCD, every term)' },
            { type: 'write', text: '2) distribute, combine like terms' },
            { type: 'write', text: r`3) $x$-terms one side, numbers other` },
            { type: 'write', text: '4) divide, then check' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Example: $3(x - 2) = 5x + 4$. Distribute: $3x - 6 = 5x + 4$. Tip: move the $x$-terms toward the side with the larger coefficient, so the coefficient stays positive. That gives $-10 = 2x$, so $x = -5$.`,
          board: [
            { type: 'write', text: r`$3(x - 2) = 5x + 4$`, color: BLUE },
            { type: 'write', text: r`$3x - 6 = 5x + 4$` },
            { type: 'write', text: r`$-6 - 4 = 5x - 3x$` },
            { type: 'write', text: r`$-10 = 2x \Rightarrow x = -5$`, color: GREEN },
          ],
        },
        {
          say: r`Fractions? Get rid of them first. In $\frac{x}{3} + \frac{x}{2} = 10$ the common denominator is six. Multiply every term by six — including the ten! That gives $2x + 3x = 60$, so $x = 12$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\frac{x}{3} + \frac{x}{2} = 10 \quad | \cdot 6` },
            { type: 'write', text: r`$2x + 3x = 60$` },
            { type: 'write', text: r`$5x = 60 \Rightarrow x = 12$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Your turn, with fractions on both sides. Multiply by the common denominator, distribute, collect, divide.`,
          board: [{ type: 'formula', latex: r`\frac{x + 1}{4} = \frac{x - 2}{3}` }],
          check: {
            question: r`What is the solution of $\frac{x + 1}{4} = \frac{x - 2}{3}$?`,
            choices: [r`$-11$`, r`$11$`, r`$5$`, r`$-5$`],
            answerIndex: 1,
            explanation: r`Multiply by $12$: $3(x + 1) = 4(x - 2)$, so $3x + 3 = 4x - 8$ and $x = 11$. Check: $\frac{12}{4} = 3$ and $\frac{9}{3} = 3$ ✓.`,
          },
        },
      ],
    },
    /* 5. number of solutions */
    {
      materialLatex: r`After simplifying, every linear equation becomes $kx = m$. Three cases are possible.
\begin{theorem}[number of solutions]
\begin{itemize}
\item $k \ne 0$: exactly one solution, $x = \frac{m}{k}$;
\item $k = 0$, $m \ne 0$: the equation reads $0 = m$, which is false — \textbf{no solution};
\item $k = 0$, $m = 0$: the equation reads $0 = 0$, true for every $x$ — \textbf{infinitely many solutions}.
\end{itemize}
\end{theorem}
In other words: if both sides have the same $x$-coefficient but different constants, there is no solution; if both sides are identical expressions, there are infinitely many solutions.
\begin{example}
$2(x + 3) = 2x + 5$ gives $2x + 6 = 2x + 5$, i.e. $6 = 5$: no solution.

$4(x - 1) + 2 = 4x - 2$ gives $4x - 2 = 4x - 2$: infinitely many solutions.
\end{example}
\begin{example}
The equation $p(x + 3) = 5x + n$ has infinitely many solutions. Find $p$ and $n$.
\end{example}
\begin{solution}
The left side is $px + 3p$. Both sides must be identical: $p = 5$ and $n = 3p = 15$.
\end{solution}`,
      steps: [
        {
          say: r`Now a favourite SAT twist: not every linear equation has exactly one solution. After simplifying you always reach $kx = m$. If $k$ is not zero, one solution. But if the $x$-terms cancel, two things can happen.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Simplify to $kx = m$`, color: BLUE },
            { type: 'write', text: r`$k \ne 0$ → exactly one solution` },
            { type: 'write', text: r`$0 = m$, $m \ne 0$ → no solution` },
            { type: 'write', text: r`$0 = 0$ → infinitely many` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Look: $2(x + 3) = 2x + 5$ becomes $2x + 6 = 2x + 5$, so $6 = 5$ — false, no solution. But $4(x - 1) + 2 = 4x - 2$ becomes $4x - 2 = 4x - 2$: the two sides are identical, any $x$ works.`,
          board: [
            { type: 'write', text: r`$2x + 6 = 2x + 5 \Rightarrow 6 = 5$ ✗ none`, color: RED },
            { type: 'write', text: r`$4x - 2 = 4x - 2 \Rightarrow 0 = 0$ all $x$`, color: GREEN },
          ],
        },
        {
          say: r`The SAT turns this into parameter questions. $p(x + 3) = 5x + n$ has infinitely many solutions — find $n$. Infinitely many means identical sides: $px + 3p$ must equal $5x + n$, so $p = 5$ and $n = 15$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$p(x + 3) = 5x + n$: infinitely many`, color: BLUE },
            { type: 'write', text: r`$px + 3p = 5x + n$` },
            { type: 'write', text: r`$p = 5$, $n = 3p = 15$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now the mirror question: no solution. That means the same $x$-coefficient on both sides but different constants. Find $a$.`,
          board: [{ type: 'write', text: r`$ax + 7 = 3(x + 2)$: no solution` }],
          check: {
            question: r`For what value of $a$ does $ax + 7 = 3(x + 2)$ have no solution?`,
            choices: [r`$7$`, r`$6$`, r`$3$`, r`$-3$`],
            answerIndex: 2,
            explanation: r`The right side is $3x + 6$. With $a = 3$ we get $3x + 7 = 3x + 6$, i.e. $7 = 6$, which is false. For any other $a$ there is exactly one solution.`,
          },
        },
      ],
    },
    /* 6. shortcuts */
    {
      materialLatex: r`\begin{remark}[solve for the expression]
If the question asks for the value of an expression, check whether it is a multiple of the expression in the equation.
\end{remark}
\begin{example}
If $3x + 5 = 17$, what is the value of $6x + 10$?
\end{example}
\begin{solution}
$6x + 10 = 2(3x + 5) = 2 \cdot 17 = 34$. (Solving first gives $x = 4$ and $6 \cdot 4 + 10 = 34$, but it takes longer.)
\end{solution}
\begin{example}
If $4x - 6 = 10$, what is the value of $2x - 3$?
\end{example}
\begin{solution}
$2x - 3 = \frac{1}{2}(4x - 6) = 5$.
\end{solution}
\begin{remark}[Desmos]
In the built-in Desmos calculator, type the left side as $y = \ldots$ and the right side as $y = \ldots$. The $x$-coordinate of the intersection point is the solution. Parallel lines mean no solution; a single line drawn twice means infinitely many.
\end{remark}`,
      steps: [
        {
          say: r`A time-saver that the SAT loves: the question asks for an expression, not for $x$. If $3x + 5 = 17$, what is $6x + 10$? Notice that $6x + 10$ is exactly twice $3x + 5$, so the answer is twice seventeen, 34 — no need to find $x$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3x + 5 = 17$; $6x + 10 = ?$`, color: BLUE },
            { type: 'write', text: r`$6x + 10 = 2(3x + 5) = 2 \cdot 17$` },
            { type: 'write', text: r`$= 34$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Try one. Look for the factor that turns the given expression into the asked one — here it is a half.`,
          board: [{ type: 'write', text: r`$4x - 6 = 10$; $2x - 3 = ?$` }],
          check: {
            question: r`If $4x - 6 = 10$, what is the value of $2x - 3$?`,
            choices: [r`$4$`, r`$5$`, r`$20$`, r`$2$`],
            answerIndex: 1,
            explanation: r`$2x - 3 = \frac{1}{2}(4x - 6) = \frac{1}{2} \cdot 10 = 5$. The trap $4$ is the value of $x$.`,
          },
        },
        {
          say: r`And the Desmos check, which takes twenty seconds. Type the left side as $y$ equals the left side, and the right side as $y$ equals the right side. Click the intersection: its $x$-coordinate is the solution. Parallel lines mean no solution, one line means infinitely many.`,
          board: [
            { type: 'write', text: 'Desmos check:', color: BLUE },
            { type: 'write', text: r`$y = $ left side, $y = $ right side` },
            { type: 'write', text: r`solution = $x$ of the intersection`, color: GREEN },
          ],
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Solve $5x - 8 = 2x + 13$.
\end{example}
\begin{solution}
$5x - 2x = 13 + 8$, so $3x = 21$ and $x = 7$. Check: $27 = 27$ ✓.
\end{solution}
\begin{example}[plumber]
$40 + 30h = 160$.
\end{example}
\begin{solution}
$30h = 120$, $h = 4$ hours. Check: $40 + 120 = 160$ ✓.
\end{solution}
\begin{example}
Solve $\frac{2x - 1}{3} = \frac{x + 4}{2}$.
\end{example}
\begin{solution}
Multiply by $6$: $2(2x - 1) = 3(x + 4)$, so $4x - 2 = 3x + 12$ and $x = 14$. Check: $\frac{27}{3} = 9 = \frac{18}{2}$ ✓.
\end{solution}
\begin{example}[literal equation]
The formula $F = \frac{9}{5}C + 32$ converts degrees Celsius to degrees Fahrenheit. Express $C$ in terms of $F$.
\end{example}
\begin{solution}
$F - 32 = \frac{9}{5}C$, so $C = \frac{5}{9}(F - 32)$.
\end{solution}
\begin{example}[SAT]
If $\frac{3}{4}x - 2 = 7$, what is the value of $3x$?
\end{example}
\begin{solution}
$\frac{3}{4}x = 9$; multiplying by $4$ gives $3x = 36$.
\end{solution}
\begin{example}[SAT hard]
For what value of $k$ does $2(3x - 4) = kx + 1$ have no solution?
\end{example}
\begin{solution}
The left side is $6x - 8$. With $k = 6$: $-8 = 1$, false. Answer $k = 6$.
\end{solution}`,
      steps: [
        {
          say: r`Time for the example ladder. First: $5x - 8 = 2x + 13$. Collect the $x$-terms on the left and numbers on the right: $3x = 21$, so $x = 7$. Check: $35 - 8 = 27$ and $14 + 13 = 27$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $5x - 8 = 2x + 13$`, color: BLUE },
            { type: 'write', text: r`$5x - 2x = 13 + 8$` },
            { type: 'write', text: r`$3x = 21 \Rightarrow x = 7$`, color: GREEN },
          ],
        },
        {
          say: r`Back to the plumber: $40 + 30h = 160$. Subtract 40: $30h = 120$. Divide by 30: four hours. Check: 40 plus 120 is 160 — we have answered the opening question.`,
          board: [
            { type: 'write', text: r`2) $40 + 30h = 160$`, color: BLUE },
            { type: 'write', text: r`$30h = 120 \Rightarrow h = 4$ hours`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now fractions on both sides. Multiply by six, and put parentheses around each numerator — that is where the signs go wrong. $2(2x - 1) = 3(x + 4)$, so $4x - 2 = 3x + 12$, and $x = 14$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`3)\ \frac{2x - 1}{3} = \frac{x + 4}{2} \quad | \cdot 6` },
            { type: 'write', text: r`$2(2x - 1) = 3(x + 4)$` },
            { type: 'write', text: r`$4x - 2 = 3x + 12$` },
            { type: 'write', text: r`$x = 14$`, color: GREEN },
          ],
        },
        {
          say: r`The SAT also asks you to solve a formula for one of its letters. $F = \frac{9}{5}C + 32$: treat $C$ as the unknown and everything else as numbers. Subtract 32, then multiply by the reciprocal, five ninths.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`4)\ F = \frac{9}{5}C + 32` },
            { type: 'formula', latex: r`F - 32 = \frac{9}{5}C` },
            { type: 'formula', latex: r`C = \frac{5}{9}(F - 32)` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Your turn, and use the shortcut idea: the question asks for $3x$, not $x$. Which number do you multiply by at the end?`,
          board: [{ type: 'formula', latex: r`5)\ \frac{3}{4}x - 2 = 7, \quad 3x = ?` }],
          check: {
            question: r`If $\frac{3}{4}x - 2 = 7$, what is the value of $3x$?`,
            choices: [r`$12$`, r`$27$`, r`$36$`, r`$9$`],
            answerIndex: 2,
            explanation: r`$\frac{3}{4}x = 9$. Multiply both sides by $4$: $3x = 36$. ($x = 12$ is a trap answer.)`,
          },
        },
        {
          say: r`Last rung, SAT-hard: a parameter question. Distribute the left side first, then ask what makes the $x$-terms cancel while the constants stay different.`,
          board: [{ type: 'write', text: r`6) $2(3x - 4) = kx + 1$: no solution`, color: BLUE }],
          check: {
            question: r`For what value of $k$ does $2(3x - 4) = kx + 1$ have no solution?`,
            choices: [r`$3$`, r`$-8$`, r`$2$`, r`$6$`],
            answerIndex: 3,
            explanation: r`$2(3x - 4) = 6x - 8$. With $k = 6$ the equation becomes $6x - 8 = 6x + 1$, i.e. $-8 = 1$, which is false.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: distributing a negative]
$5 - 2(x - 3) = 1$. Wrong: $5 - 2x - 6 = 1$. The $-2$ multiplies $-3$ too: $5 - 2x + 6 = 1$, so $11 - 2x = 1$ and $x = 5$.
\end{remark}
\begin{remark}[mistake 2: clearing fractions partially]
$\frac{x}{2} + 3 = 5$. Wrong: $x + 3 = 10$. Every term is multiplied: $x + 6 = 10$, so $x = 4$.
\end{remark}
\begin{remark}[mistake 3: misreading the last line]
$6x = 0$ has the solution $x = 0$ (one solution), not "no solution". And $0 = 0$ means every $x$ works, not $x = 0$.
\end{remark}`,
      steps: [
        {
          say: r`Now the traps. Number one: a minus sign in front of parentheses. In $5 - 2(x - 3) = 1$ many students write $5 - 2x - 6$. But negative two times negative three is plus six! Correct: $11 - 2x = 1$, so $x = 5$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$5 - 2(x - 3) = 1$` },
            { type: 'write', text: r`$5 - 2x - 6 = 1$ ✗`, color: RED },
            { type: 'write', text: r`$5 - 2x + 6 = 1 \Rightarrow x = 5$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Trap two: multiplying only the fractions. In $\frac{x}{2} + 3 = 5$, multiplying by two must hit the three as well: $x + 6 = 10$, so $x = 4$, not $7$. Check the options for this one.`,
          board: [{ type: 'formula', latex: r`\frac{x}{3} - 2 = 4 \quad | \cdot 3` }],
          check: {
            question: r`Multiplying both sides of $\frac{x}{3} - 2 = 4$ by $3$ gives which equation?`,
            choices: [r`$x - 2 = 12$`, r`$x - 6 = 4$`, r`$x - 6 = 12$`, r`$x - 2 = 4$`],
            answerIndex: 2,
            explanation: r`Every term is multiplied by $3$: $x - 6 = 12$, so $x = 18$. Check: $6 - 2 = 4$ ✓.`,
          },
        },
        {
          say: r`Trap three: reading the last line. $6x = 0$ is not "no solution" — it has the solution $x = 0$. And $0 = 0$ does not mean $x = 0$; it means every number is a solution.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$6x = 0 \Rightarrow x = 0$: one solution`, color: GREEN },
            { type: 'write', text: r`$0 = 0$: infinitely many`, color: GREEN },
            { type: 'write', text: r`$0 = 5$: no solution`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Routine: clear fractions (every term!), distribute, collect $x$-terms on one side, divide, check.
\item After simplifying to $kx = m$: $k \ne 0$ — one solution; $0 = m \ne 0$ — no solution; $0 = 0$ — infinitely many.
\item Parameter questions: infinitely many means identical sides; no solution means equal $x$-coefficients, different constants.
\item If asked for an expression like $6x + 10$, scale the given equation instead of solving for $x$.
\item Check with Desmos: graph both sides, read the $x$ of the intersection.
\end{itemize}
\textbf{Next topics:} linear equations in two variables, linear functions and linear inequalities, which all rely on today's routine.`,
      steps: [
        {
          say: r`Let us sum up. Clear fractions, distribute, collect, divide — and check by plugging in. When the $x$-terms cancel, a false statement means no solution and a true one means infinitely many.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'fractions → distribute → collect → divide' },
            { type: 'write', text: r`$0 = 5$: none; $0 = 0$: infinitely many` },
          ],
        },
        {
          say: r`And always read the last line of the question: if it asks for $6x + 10$ or $3x$, scale the equation instead of solving for $x$. Next we use this routine for linear functions and inequalities. Good luck on your practice set!`,
          board: [
            { type: 'write', text: r`asked for $6x + 10$? scale, don't solve`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
