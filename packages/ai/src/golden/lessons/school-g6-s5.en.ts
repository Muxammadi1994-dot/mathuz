import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 6. Simplifying algebraic expressions, expanding brackets and solving word problems with equations — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s5',
  locale: 'en',
  grade: 6,
  plan: {
    title: 'Simplifying expressions and solving problems with equations',
    objectives: [
      'Identify like terms and collect them',
      'Correctly expand brackets with a «+», a «−» or a factor in front of them',
      'Simplify an expression and then quickly work out its value',
      'Write the unknown in a word problem as x, form an equation and solve it',
      'Check the answer against the meaning of the problem',
    ],
    prerequisites: [
      'Operations with rational numbers (sign rules)',
      'The distributive law of multiplication',
      'Solving linear equations',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: the distributive law and equations',
        goal: 'Refresh the distributive law and solving a simple equation',
        keyPoints: ['3·(10 + 2) = 3·10 + 3·2', '3x + 7 = −8: move the term across, then divide'],
        exampleIdeas: ['3·12 = 30 + 6 = 36', '3x + 7 = −8 → x = −5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'Feel the need to shorten a long expression and to solve a problem without guessing',
        keyPoints: [
          'Working out 5x + 3x − 2x for x = 7: the long way and the short way',
          'The sum is 84 and one number is 3 times the other — hard to guess',
        ],
        exampleIdeas: ['6x, x = 7 → 42', 'x + 3x = 84'],
      },
      {
        id: 'like-terms',
        kind: 'define',
        title: 'Like terms',
        goal: 'The idea of like terms and coefficients, and collecting like terms',
        keyPoints: [
          'Terms with the same letter part are like terms',
          'The number in front of the letter is the coefficient',
          'Collecting: add the coefficients, the letter part stays the same',
        ],
        exampleIdeas: ['5x − 3x + 7x = 9x', '4a + 2b − a + 5b = 3a + 7b'],
      },
      {
        id: 'brackets',
        kind: 'method',
        title: 'Expanding brackets',
        goal: 'Rules for brackets with «+» and «−» in front and for multiplying a bracket by a factor',
        keyPoints: [
          'a + (b − c) = a + b − c',
          'a − (b − c) = a − b + c: every sign changes',
          'k(a + b) = ka + kb',
          'Brackets first, then like terms',
        ],
        exampleIdeas: ['3(2x − 5) − 2(x − 4) = 4x − 7', 'equals 5 when x = 3'],
      },
      {
        id: 'equation-problems',
        kind: 'method',
        title: 'Solving problems with equations',
        goal: 'The 5 steps for turning a word problem into an equation',
        keyPoints: [
          'Call the unknown x',
          'Write the other quantities in terms of x',
          'Form an equation from the equality in the problem',
          'Solve and check the answer',
        ],
        exampleIdeas: ['x + 3x = 84 → 21 and 63'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to olympiad',
        goal: 'A staircase: collecting terms → equation with brackets → shelves problem → age problem → parameter',
        keyPoints: [
          'Collect like terms and work out the value',
          'Expand brackets and solve an equation',
          'The bookshelves problem',
          'A father’s and son’s ages',
          'The value of p for which the expression does not depend on x',
        ],
        exampleIdeas: [
          '7a + 2a − 4a = 5a, a = 6 → 30',
          '2(x + 3) − (x − 5) = 20 → x = 9',
          '3x − 8 = x + 12 → x = 10',
          '40 + x = 3(10 + x) → x = 5',
          '2(px − 3) − 4(3x − 1) → p = 6',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Changing only the first sign in a bracket with «−» in front',
          'Forgetting that −2·(−4) = +8 in −2(x − 4)',
          'Finding x but not working out the quantity that was asked for',
        ],
        exampleIdeas: ['10 − (x − 3) = 13 − x, not 7 − x', '−2(x − 4) = −2x + 8'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together and link them to the next topics',
        keyPoints: [
          'Terms with the same letter part are called like terms; to collect them we add their coefficients: 5x − 3x + 7x = 9x.',
          'When we expand a bracket with «−» in front, the sign of every term inside changes; a factor in front is multiplied by every term in the bracket.',
          'To solve a problem with an equation, we call the unknown x, write the other quantities in terms of x, form and solve the equation, and check the answer against the meaning of the problem.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{rule}[the distributive law]
To multiply a number by a sum, you can multiply the number by each term and add the results:
\[ k\cdot(a + b) = k\cdot a + k\cdot b. \]
\end{rule}
For example, $3\cdot 12 = 3\cdot(10 + 2) = 30 + 6 = 36$.
\begin{example}
Solve the equation $3x + 7 = -8$.
\end{example}
\begin{solution}
Move $7$ to the right-hand side with the opposite sign: $3x = -8 - 7 = -15$. Divide both sides by $3$: $x = -5$. Check: $3\cdot(-5) + 7 = -8$.
\end{solution}`,
      steps: [
        {
          say: r`Hello! Today we are going to work with letters: we will shorten long expressions and solve real-life problems with the help of equations. First, let's recall something: to multiply three by twelve, it's handy to split twelve into ten and two.`,
          board: [
            { type: 'write', text: 'The distributive law', color: BLUE },
            { type: 'write', text: r`$3\cdot 12 = 3\cdot(10 + 2) = 30 + 6 = 36$` },
            { type: 'formula', latex: r`k(a + b) = ka + kb` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's also remember equations. In $3x + 7 = -8$ we move the seven to the right-hand side with a minus sign, then divide by three. Go on, find the answer yourself!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3x + 7 = -8$`, color: BLUE },
            { type: 'write', text: r`$3x = -8 - 7$` },
            { type: 'write', text: r`$3x = -15$` },
          ],
          check: {
            question: r`What is the solution of the equation $3x + 7 = -8$?`,
            choices: [r`$-5$`, r`$5$`, r`$-\frac{1}{3}$`, r`$-15$`],
            answerIndex: 0,
            explanation: r`$3x = -15$; divide both sides by $3$: $x = -5$. Check: $-15 + 7 = -8$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Find the value of $5x + 3x - 2x$ when $x = 7$.
\end{example}
The long way: $35 + 21 - 14 = 42$. The short way: first simplify the expression, $5x + 3x - 2x = 6x$, then $6\cdot 7 = 42$. The simpler the expression, the easier the calculation.
\begin{example}
The sum of two numbers is $84$, and one of them is $3$ times the other. Find the numbers.
\end{example}
Finding the numbers by guessing takes a long time. If we call the unknown number by a letter and form an \textbf{equation}, the answer comes out in a few lines.`,
      steps: [
        {
          say: r`Here's a question: work out $5x + 3x - 2x$ when $x = 7$. That's three multiplications and two more operations — 35, 21, 14, and the result is 42. But look: five x's, plus three more x's, take away two — that leaves six x's. Six times seven — straight away, 42!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$5x + 3x - 2x$, $x = 7$`, color: BLUE },
            { type: 'write', text: r`Long way: $35 + 21 - 14 = 42$` },
            { type: 'write', text: r`Short way: $6x = 6\cdot 7 = 42$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`One more puzzle: the sum of two numbers is 84, and one is three times the other. Try guessing — 20 and 60? The sum is 80, not enough. Guessing could take ages. Today we'll learn to solve this in a flash with an equation.`,
          board: [
            { type: 'write', text: r`Sum $84$, one is $3$ times the other`, color: BLUE },
            { type: 'write', text: r`$20 + 60 = 80$ — not enough` },
            { type: 'write', text: 'Not guessing — an equation!', color: RED },
          ],
        },
      ],
    },
    /* 3. like terms */
    {
      materialLatex: r`\begin{definition}
Terms with the same letter part are called \textbf{like terms}. The number multiplying the letter in a term is called its \textbf{coefficient}.
\end{definition}
For example, $5x$ and $-3x$ are like terms (their coefficients are $5$ and $-3$), but $4a$ and $4b$ are not. The coefficient of $x$ is $1$, and the coefficient of $-x$ is $-1$.
\begin{rule}
To collect like terms, add their coefficients; the letter part stays the same:
\[ 5x - 3x + 7x = (5 - 3 + 7)x = 9x. \]
\end{rule}
\begin{example}
$4a + 2b - a + 5b = (4 - 1)a + (2 + 5)b = 3a + 7b$.
\end{example}`,
      steps: [
        {
          say: r`Terms like these are called like terms: their letter part is the same. The number in front of the letter is the coefficient. Imagine that x is one box of apples. Five boxes, then seven more, and three are given away — how many boxes are left?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Like terms', color: BLUE },
            { type: 'write', text: r`$5x$ and $-3x$ — like terms` },
            { type: 'write', text: r`$4a$ and $4b$ — not like terms`, color: RED },
          ],
        },
        {
          say: r`To collect them, we add the coefficients: five minus three plus seven is nine. The letter part doesn't change: $9x$. If the letters are different, we group them separately: the a's together and the b's together.`,
          board: [
            { type: 'formula', latex: r`5x - 3x + 7x = (5 - 3 + 7)x = 9x` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$4a + 2b - a + 5b = 3a + 7b$`, color: GREEN },
          ],
        },
        {
          say: r`Now try it yourself. Be careful: a lone $y$ has coefficient one, and $-y$ has coefficient minus one.`,
          board: [{ type: 'write', text: r`$8y - y + 2y - 3 = \ ?$`, color: RED }],
          check: {
            question: r`Simplify the expression $8y - y + 2y - 3$.`,
            choices: [r`$9y - 3$`, r`$10y - 3$`, r`$6y$`, r`$7y - 3$`],
            answerIndex: 0,
            explanation: r`$8 - 1 + 2 = 9$, so we get $9y$. The $-3$ has no letter, so it can't be combined with the $y$ terms: $9y - 3$.`,
          },
        },
      ],
    },
    /* 4. brackets */
    {
      materialLatex: r`\begin{rule}[expanding brackets]
\begin{enumerate}
\item A bracket with «$+$» in front is removed without changing the signs inside: $a + (b - c) = a + b - c$.
\item When a bracket with «$-$» in front is removed, the sign of \textbf{every} term inside changes to the opposite: $a - (b - c) = a - b + c$.
\item A factor in front is multiplied by every term in the bracket: $k(a + b) = ka + kb$.
\end{enumerate}
\end{rule}
\begin{example}
Simplify $3(2x - 5) - 2(x - 4)$ and find its value when $x = 3$.
\end{example}
\begin{solution}
\[ 3(2x - 5) - 2(x - 4) = 6x - 15 - 2x + 8 = 4x - 7. \]
Here $-2\cdot(-4) = +8$. When $x = 3$: $4\cdot 3 - 7 = 5$.
\end{solution}`,
      steps: [
        {
          say: r`Now for brackets. If there's a plus in front of the bracket, we just drop the bracket and the signs stay the same. If there's a minus in front, the sign of every term inside flips. The minus "touches" every term in the bracket.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Expanding brackets', color: BLUE },
            { type: 'write', text: r`$a + (b - c) = a + b - c$` },
            { type: 'write', text: r`$a - (b - c) = a - b + c$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third rule is the distributive law: the factor in front of the bracket multiplies every term inside. Look: $3(2x - 5)$ gives six x minus fifteen. And we multiply minus two by both x and minus four: that gives minus two x and plus eight.`,
          board: [
            { type: 'write', text: r`$3(2x - 5) - 2(x - 4)$`, color: BLUE },
            { type: 'write', text: r`$= 6x - 15 - 2x + 8$` },
            { type: 'write', text: r`$= 4x - 7$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now finding the value when $x = 3$ is really easy: multiply four by three and subtract seven. Choose the answer.`,
          board: [{ type: 'write', text: r`$4x - 7$, $x = 3$: $\ ?$`, color: RED }],
          check: {
            question: r`What is the value of $3(2x - 5) - 2(x - 4)$ when $x = 3$?`,
            choices: [r`$5$`, r`$-11$`, r`$19$`, r`$-3$`],
            answerIndex: 0,
            explanation: r`The simplified expression is $4x - 7$: $4\cdot 3 - 7 = 12 - 7 = 5$.`,
          },
        },
      ],
    },
    /* 5. equation problems */
    {
      materialLatex: r`\begin{rule}[solving problems with equations]
\begin{enumerate}
\item Call the unknown quantity $x$ (usually the smaller one).
\item Write the other quantities in terms of $x$.
\item Form an equation from the equality in the problem («became equal», «altogether»).
\item Solve the equation.
\item Check the answer against the meaning of the problem and write down the quantity that was \textbf{asked for}.
\end{enumerate}
\end{rule}
\begin{example}
The sum of two numbers is $84$, and one of them is $3$ times the other. Find the numbers.
\end{example}
\begin{solution}
The smaller number is $x$, the larger is $3x$. Equation: $x + 3x = 84$, $4x = 84$, $x = 21$. The larger number is $3\cdot 21 = 63$. Check: $21 + 63 = 84$, $63 = 3\cdot 21$.
\end{solution}`,
      steps: [
        {
          say: r`Now back to our problem. Step one is to name the unknown. Let's call the smaller number x. The larger number is three times bigger, so it's $3x$. See? Both numbers are now written with just one letter.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Smaller number: $x$', color: BLUE },
            { type: 'write', text: '2) Larger number: $3x$', color: BLUE },
          ],
        },
        {
          say: r`The problem says the sum is 84 — so here's our equation: $x + 3x = 84$. Collect like terms: $4x = 84$, so x is twenty-one. But don't stop there! The problem asks for both numbers: the larger one is 63.`,
          board: [
            { type: 'write', text: r`3) $x + 3x = 84$` },
            { type: 'write', text: r`4) $4x = 84$, $x = 21$` },
            { type: 'write', text: r`5) $3x = 63$; $21 + 63 = 84$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Remember the steps in order: name, express, form the equation, solve, check. Now the next question: can you form the equation correctly?`,
          board: [
            { type: 'write', text: 'Name → express → equation → solve → check', color: RED },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`The sum of two numbers is $50$, and one is $8$ more than the other. If the smaller number is $x$, which equation is correct?`,
            choices: [r`$x + (x + 8) = 50$`, r`$x + 8x = 50$`, r`$x + 8 = 50$`],
            answerIndex: 0,
            explanation: r`The larger number is $x + 8$; the sum is $x + x + 8 = 50$, so $2x = 42$, $x = 21$, and the larger number is $29$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Find the value of $7a + 2a - 4a$ when $a = 6$.
\end{example}
\begin{solution}
$7a + 2a - 4a = 5a$, $5\cdot 6 = 30$.
\end{solution}
\begin{example}
Solve the equation $2(x + 3) - (x - 5) = 20$.
\end{example}
\begin{solution}
$2x + 6 - x + 5 = 20$, $x + 11 = 20$, $x = 9$.
\end{solution}
\begin{example}[bookshelves]
The first shelf has $3$ times as many books as the second. If $8$ books are taken from the first shelf and $12$ books are put on the second, the shelves have the same number of books. How many books were on each shelf at first?
\end{example}
\begin{solution}
The second shelf has $x$ books, the first has $3x$. $3x - 8 = x + 12$, $2x = 20$, $x = 10$. Answer: $30$ and $10$ books. Check: $30 - 8 = 22 = 10 + 12$.
\end{solution}
\begin{example}[ages]
A father is $40$ years old and his son is $10$. In how many years will the father be $3$ times as old as his son?
\end{example}
\begin{solution}
In $x$ years: $40 + x = 3(10 + x)$, $40 + x = 30 + 3x$, $10 = 2x$, $x = 5$. Check: $45 = 3\cdot 15$.
\end{solution}
\begin{example}[olympiad]
For what value of $p$ does the value of $2(px - 3) - 4(3x - 1)$ not depend on $x$?
\end{example}
\begin{solution}
$2px - 6 - 12x + 4 = (2p - 12)x - 2$. The coefficient of $x$ must be zero: $2p = 12$, $p = 6$. Then the expression always equals $-2$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples — from easy to hard. First: $7a + 2a - 4a$. The coefficients: seven plus two minus four is five. So it's $5a$, and when $a = 6$ the result is thirty.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $7a + 2a - 4a = 5a$`, color: BLUE },
            { type: 'write', text: r`$a = 6$: $5\cdot 6 = 30$`, color: GREEN },
          ],
        },
        {
          say: r`Second — an equation with brackets. First we expand the brackets. There's a minus in front of the second bracket, so minus five becomes plus five. Then we collect like terms and get a simple equation.`,
          board: [
            { type: 'write', text: r`2) $2(x + 3) - (x - 5) = 20$`, color: BLUE },
            { type: 'write', text: r`$2x + 6 - x + 5 = 20$` },
            { type: 'write', text: r`$x + 11 = 20$` },
            { type: 'write', text: r`$x = 9$`, color: GREEN },
          ],
        },
        {
          say: r`Third — the bookshelves. Let the books on the second shelf be x, so the first has $3x$. We took eight from the first — $3x - 8$, and put twelve on the second — $x + 12$. Now they're equal: there's our equation!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) Bookshelves', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -1],
                [-1, -1],
                [-1, 2],
                [-6, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [1, -1],
                [6, -1],
                [6, 2],
                [1, 2],
              ],
            },
            { type: 'point', at: [-3.5, 0.5], label: '3x' },
            { type: 'point', at: [3.5, 0.5], label: 'x' },
            { type: 'write', text: r`$3x - 8 = x + 12$` },
          ],
        },
        {
          say: r`Let's solve it: move the x's to the left and the numbers to the right — $2x = 20$. How many books were on the second shelf? And on the first? Choose the answer, and don't forget to check.`,
          board: [
            { type: 'write', text: r`$3x - x = 12 + 8$` },
            { type: 'write', text: r`$2x = 20$` },
          ],
          check: {
            question: 'How many books were on the shelves at first (first; second)?',
            choices: [r`$30$ and $10$`, r`$10$ and $30$`, r`$20$ and $10$`, r`$30$ and $20$`],
            answerIndex: 0,
            explanation: r`$x = 10$ is the second shelf, and the first is $3x = 30$. Check: $30 - 8 = 22$ and $10 + 12 = 22$.`,
          },
        },
        {
          say: r`Fourth — an age problem. The father is 40 and his son is 10. Careful: in x years they will both be x years older! The father will be $40 + x$, the son $10 + x$. The father will be three times as old: $40 + x = 3(10 + x)$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $40 + x = 3(10 + x)$`, color: BLUE },
            { type: 'write', text: r`$40 + x = 30 + 3x$` },
            { type: 'write', text: r`$10 = 2x$, $x = 5$` },
            { type: 'write', text: r`Check: $45 = 3\cdot 15$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`And an olympiad question: for what value of p does the expression not depend on x? We expand the brackets and gather the x terms: $(2p - 12)x$. If this coefficient is zero, then whatever x is, the expression is always minus two. So what is p?`,
          board: [
            { type: 'write', text: r`5) $2(px - 3) - 4(3x - 1)$`, color: BLUE },
            { type: 'write', text: r`$= 2px - 6 - 12x + 4$` },
            { type: 'write', text: r`$= (2p - 12)x - 2$` },
          ],
          check: {
            question: r`For what value of $p$ does $2(px - 3) - 4(3x - 1)$ not depend on $x$?`,
            choices: [r`$6$`, r`$12$`, r`$3$`, r`$-2$`],
            answerIndex: 0,
            explanation: r`The coefficient of $x$ is zero: $2p - 12 = 0$, $p = 6$. Then the expression is always $-2$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Changing only the sign of the first term in a bracket with «$-$» in front: $10 - (x - 3) = 10 - x - 3$ is \emph{wrong}. Correct: $10 - (x - 3) = 10 - x + 3 = 13 - x$.
\end{remark}
\begin{remark}[Mistake 2]
Forgetting to multiply the last term by a negative factor: $-2(x - 4) = -2x - 8$ is \emph{wrong}. $(-2)\cdot(-4) = +8$, so $-2(x - 4) = -2x + 8$.
\end{remark}
\begin{remark}[Mistake 3]
Finding $x$ but not working out the quantity the problem asks for. If it says «find the larger number», the answer is $3x = 63$, not $x = 21$. Always compare your answer with the question.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: changing only the sign of the first term in a bracket with a minus in front. People write $10 - (x - 3)$ as $10 - x - 3$. No! The minus touches every term in the bracket: minus three becomes plus three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$10 - (x - 3) = 10 - x - 3$ ✗`, color: RED },
            { type: 'write', text: r`$10 - (x - 3) = 10 - x + 3 = 13 - x$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake: multiplying minus two only by x and forgetting minus four, or getting its sign wrong. Minus two times minus four is plus eight, because a negative times a negative is positive.`,
          board: [
            { type: 'write', text: r`$-2(x - 4) = -2x - 8$ ✗`, color: RED },
            { type: 'write', text: r`$-2(x - 4) = -2x + 8$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third mistake: thinking "I found x — I'm done." But the problem may be asking for a different quantity. Read the question again and write down what was asked. Let's check!`,
          board: [{ type: 'write', text: 'The answer is what was asked for!', color: RED }],
          check: {
            question: r`Simplify the expression $5 - (2x - 7)$.`,
            choices: [r`$12 - 2x$`, r`$-2 - 2x$`, r`$12 + 2x$`, r`$-2x - 2$`],
            answerIndex: 0,
            explanation: r`The minus changes the sign of both terms: $5 - 2x + 7 = 12 - 2x$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Like terms are terms with the same letter part; to collect them, add the coefficients.
\item $a + (b - c) = a + b - c$; $\ a - (b - c) = a - b + c$; $\ k(a + b) = ka + kb$.
\item A word problem: name the unknown $\to$ express in terms of $x$ $\to$ equation $\to$ solve $\to$ check.
\end{itemize}
\textbf{Coming up next:} inequalities, and in Grade 7 polynomials and systems of equations — all of them rely on today's skills.`,
      steps: [
        {
          say: r`Let's sum up. To collect like terms, we add their coefficients. When we expand a bracket with a minus in front, every sign inside changes, and a factor in front multiplies every term.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$5x - 3x + 7x = 9x$` },
            { type: 'write', text: r`$a - (b - c) = a - b + c$` },
            { type: 'write', text: r`$k(a + b) = ka + kb$` },
          ],
        },
        {
          say: r`Solving a problem with an equation has five steps: name, express, form the equation, solve and check. Now solve the homework problems in that order. Good luck!`,
          board: [
            { type: 'write', text: 'Name → express → equation → solve → check', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
