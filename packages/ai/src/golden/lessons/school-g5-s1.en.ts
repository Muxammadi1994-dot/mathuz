import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** A small tick mark at point x on the number line. */
const tick = (x: number) => ({
  type: 'line' as const,
  from: [x, -0.3] as [number, number],
  to: [x, 0.3] as [number, number],
});

/** Grade 5. Natural numbers: laws of operations, powers, order of operations, the number line — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s1',
  locale: 'en',
  grade: 5,
  plan: {
    title: 'Natural numbers: operations, powers and order of operations',
    objectives: [
      'Use the laws of addition and multiplication to calculate in a convenient way',
      'Write division with a remainder in the form a = b·q + r',
      'Calculate the square, the cube and other powers of a number',
      'Apply the order of operations correctly in expressions with brackets and powers',
      'Mark a point on the number line and find the distance between two points',
    ],
    prerequisites: [
      'Adding and subtracting multi-digit numbers',
      'Column multiplication and long division',
      'Multiplication tables',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: natural numbers and the four operations',
        goal: 'Refresh natural numbers and the names of the parts of operations',
        keyPoints: [
          'Natural numbers: 1, 2, 3, ... — used for counting',
          'Addend, sum, factor, product, dividend, divisor, quotient',
          'Checking an answer with the inverse operation',
        ],
        exampleIdeas: ['3240 ÷ 6 = 540, check 540·6 = 3240'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Who is right?',
        goal: 'One expression, two different answers — we need an agreed order',
        keyPoints: ['2 + 3·4: 20 or 14?', 'A shopping problem'],
        exampleIdeas: ['3 notebooks at 4 thousand sum each and a pen for 2 thousand sum'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Smart calculation: laws of operations',
        goal: 'Discover the commutative, associative and distributive laws through examples',
        keyPoints: [
          'a + b = b + a, ab = ba',
          '(ab)c = a(bc)',
          'a(b + c) = ab + ac',
          'Division with a remainder: a = b·q + r, r < b',
        ],
        exampleIdeas: ['37·25·4 = 3700', '25·44 = 1100', '47 = 6·7 + 5'],
      },
      {
        id: 'powers',
        kind: 'define',
        title: 'Powers of a number',
        goal: 'Introduce a power as a short way of writing a product of equal factors',
        keyPoints: [
          'aⁿ is the product of n factors equal to a',
          'base and exponent',
          'square and cube',
          'a¹ = a',
        ],
        exampleIdeas: ['2³ = 8', '5² = 25', '3³ = 27', '10³ = 1000', '2¹⁰ = 1024'],
      },
      {
        id: 'order',
        kind: 'method',
        title: 'Order of operations',
        goal: 'Learn the four-step rule',
        keyPoints: [
          '1) brackets, 2) powers, 3) multiplication and division from left to right, 4) addition and subtraction from left to right',
          'Writing the step number above each operation',
        ],
        exampleIdeas: ['48 ÷ (2 + 6)·3 − 5 = 13', '2 + 3·4 = 14'],
      },
      {
        id: 'ray',
        kind: 'define',
        title: 'The number line',
        goal: 'Show numbers on a ray and find distances',
        keyPoints: [
          'Starting point O(0), unit length, direction',
          'A(5) — the coordinate of point A is 5',
          'The distance between A(a) and B(b) is b − a',
          'One division can be worth more than 1',
        ],
        exampleIdeas: ['A(3), B(11): AB = 8', '4 divisions from 0 to 20 → 5 units each'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: power → brackets and powers → division with a remainder → olympiad-level expression',
        keyPoints: [
          'Powers before addition',
          'A power of a bracket',
          'A division-with-remainder problem',
          'A multi-layered expression',
        ],
        exampleIdeas: [
          '2 + 3² = 11, 2·3² = 18',
          '(17 + 3)² ÷ 8 − 5·7 = 15',
          '100 students, 30 seats on a bus → 4 buses',
          '2⁵ − 3·(18 − 4²)³ = 8',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Calculating 2³ as 2·3 = 6',
          'Multiplying first in 48 ÷ 8·3',
          'Dropping a zero in the quotient',
        ],
        exampleIdeas: ['2³ = 8, not 6', '48 ÷ 8·3 = 18, not 2', '3240 ÷ 6 = 540, not 54'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the main rules together and link them to the next topics',
        keyPoints: [
          'The laws of addition and multiplication (commutative, associative, distributive) make calculations easier, and we check answers with the inverse operation.',
          'A power is a short way of writing a product of equal factors: in aⁿ, n factors equal to a are multiplied, for example 2³ = 8.',
          'Order of operations: brackets, powers, multiplication and division, then addition and subtraction; operations at the same step are done from left to right.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The numbers $1, 2, 3, 4, \dots$ that we use for counting are called \textbf{natural numbers}. The smallest natural number is $1$; there is no largest one.
\begin{remark}
Names of the parts of operations:
\begin{itemize}
\item $a + b = c$: $a$ and $b$ are addends, $c$ is the sum;
\item $a - b = c$: $a$ is the minuend, $b$ is the subtrahend, $c$ is the difference;
\item $a \cdot b = c$: $a$ and $b$ are factors, $c$ is the product;
\item $a \div b = c$: $a$ is the dividend, $b$ is the divisor, $c$ is the quotient.
\end{itemize}
\end{remark}
\begin{rule}[checking]
Every operation can be checked with the inverse operation: if $a - b = c$, then $c + b = a$; if $a \div b = c$, then $c \cdot b = a$. For example, $3240 \div 6 = 540$, because $540 \cdot 6 = 3240$.
\end{rule}`,
      steps: [
        {
          say: r`Hello! Today we're going on a big journey with natural numbers. Let's remember: one, two, three and so on — the numbers we use to count things are called natural numbers. We do four operations with them.`,
          board: [
            { type: 'write', text: r`Natural numbers: $1, 2, 3, 4, \dots$`, color: BLUE },
            { type: 'write', text: '$a + b$: addends → sum' },
            { type: 'write', text: r`$a \cdot b$: factors → product` },
            { type: 'write', text: r`$a \div b$: dividend, divisor → quotient` },
          ],
        },
        {
          say: r`Any answer can be checked with the inverse operation. For example, if we divide three thousand two hundred and forty by six, we get five hundred and forty. Let's check: five hundred and forty times six is three thousand two hundred and forty again. So it's correct!`,
          board: [
            { type: 'write', text: r`$3240 \div 6 = 540$`, color: GREEN },
            { type: 'write', text: r`Check: $540 \cdot 6 = 3240$ ✓` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's try it. Which operation do we use to check a subtraction? Think about it: what is the inverse of subtraction?`,
          board: [{ type: 'write', text: '$905 - 378 = 527$. How do we check?', color: RED }],
          check: {
            question: r`How can we check that $905 - 378 = 527$?`,
            choices: [r`$527 + 378 = 905$`, r`$527 - 378 = 149$`, r`$905 + 378 = 1283$`],
            answerIndex: 0,
            explanation: r`The difference plus the subtrahend must equal the minuend: $527 + 378 = 905$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[who is right?]
The expression $2 + 3 \cdot 4$ is written on the board. Ali says: "$2 + 3 = 5$, $5 \cdot 4 = 20$". Vali says: "$3 \cdot 4 = 12$, $2 + 12 = 14$". Who is right?
\end{example}
In real life: you bought $3$ notebooks at $4$ thousand sum each and one pen for $2$ thousand sum. Altogether you pay $2 + 3 \cdot 4 = 14$ thousand sum, not $20$. So, for everyone to get the same answer, we need to agree on an \textbf{order of operations}.`,
      steps: [
        {
          say: r`Now here's an interesting story. Two plus three times four was written on the board. Ali added first and got twenty. Vali multiplied first and got fourteen. One expression — two different answers! What do you think, who is right?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Who is right?', color: BLUE },
            { type: 'formula', latex: r`2 + 3 \cdot 4 = \ ?` },
            { type: 'write', text: r`Ali: $5 \cdot 4 = 20$` },
            { type: 'write', text: 'Vali: $2 + 12 = 14$' },
          ],
        },
        {
          say: r`Imagine a shop: three notebooks at four thousand sum each and one pen for two thousand sum. Three notebooks cost twelve thousand, and with the pen — fourteen thousand. Vali is right! But so that we don't have to think it through every time, we need a firm rule.`,
          board: [
            {
              type: 'write',
              text: r`$3 \cdot 4$ thousand $+ 2$ thousand $= 14$ thousand sum`,
              color: GREEN,
            },
            { type: 'write', text: 'We need an order of operations!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\begin{property}[laws of addition and multiplication]
\begin{itemize}
\item Commutative law: $a + b = b + a$, $\; a \cdot b = b \cdot a$.
\item Associative law: $(a + b) + c = a + (b + c)$, $\; (a \cdot b) \cdot c = a \cdot (b \cdot c)$.
\item Distributive law: $a \cdot (b + c) = a \cdot b + a \cdot c$.
\end{itemize}
\end{property}
\begin{example}
$37 \cdot 25 \cdot 4 = 37 \cdot (25 \cdot 4) = 37 \cdot 100 = 3700$.

$25 \cdot 44 = 25 \cdot (40 + 4) = 1000 + 100 = 1100$.
\end{example}
\begin{definition}
Dividing $a$ by $b$ with a remainder means writing $a = b \cdot q + r$, where $q$ is the (partial) quotient, $r$ is the remainder, and $0 \le r < b$.
\end{definition}
For example, $47 = 6 \cdot 7 + 5$: when $47$ is divided by $6$, the quotient is $7$ and the remainder is $5$.`,
      steps: [
        {
          say: r`First let's learn some smart calculation. Thirty-seven times twenty-five times four. Multiplying one after another is hard. But look: twenty-five times four is exactly one hundred! The associative law lets us do this.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Smart calculation', color: BLUE },
            { type: 'write', text: r`$37 \cdot 25 \cdot 4 = 37 \cdot (25 \cdot 4)$` },
            { type: 'write', text: r`$= 37 \cdot 100 = 3700$`, color: GREEN },
            { type: 'write', text: 'Associative law: $(ab)c = a(bc)$' },
          ],
        },
        {
          say: r`Here's another secret: the distributive law. We write twenty-five times forty-four as twenty-five times forty plus twenty-five times four: one thousand plus one hundred — one thousand one hundred. Now remember division with a remainder: forty-seven contains six sevens, and five is left over.`,
          board: [
            { type: 'formula', latex: r`a(b + c) = ab + ac` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$25 \cdot 44 = 25 \cdot 40 + 25 \cdot 4 = 1100$` },
            {
              type: 'write',
              text: r`With remainder: $47 = 6 \cdot 7 + 5$, $\ 5 < 6$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Now you try. Calculate four times seventeen times twenty-five in a convenient way. Which two numbers is it best to multiply first?`,
          board: [{ type: 'write', text: r`$4 \cdot 17 \cdot 25 = \ ?$`, color: RED }],
          check: {
            question: r`What is $4 \cdot 17 \cdot 25$?`,
            choices: [r`$1700$`, r`$1600$`, r`$170$`, r`$1725$`],
            answerIndex: 0,
            explanation: r`Swap and group: $(4 \cdot 25) \cdot 17 = 100 \cdot 17 = 1700$.`,
          },
        },
      ],
    },
    /* 4. powers */
    {
      materialLatex: r`\begin{definition}
The product of $n$ equal factors $a$ is called the $n$th \textbf{power} of $a$ and is written $a^n$:
\[ a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n\ \text{factors}}. \]
$a$ is the \textbf{base} of the power and $n$ is the \textbf{exponent}.
\end{definition}
\begin{example}
$2^3 = 2 \cdot 2 \cdot 2 = 8$; $\quad 5^2 = 25$ ("five squared"); $\quad 3^3 = 27$ ("three cubed"); $\quad 10^3 = 1000$.
\end{example}
\begin{remark}
For any number, $a^1 = a$. Powers grow very fast: $2^{10} = 1024$.
\end{remark}`,
      steps: [
        {
          say: r`Now a new operation — raising to a power. Writing two times two times two in full is awkward. Mathematicians invented a short way to write it: two to the power of three. The big number at the bottom is the base, the small number at the top is the exponent.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Powers of a number', color: BLUE },
            {
              type: 'formula',
              latex: r`a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n\ \text{factors}}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: '$a$ — base, $n$ — exponent' },
          ],
        },
        {
          say: r`Look: two cubed is the product of three twos, eight. Five squared is twenty-five. Ten cubed is a thousand, that is, a one followed by three zeros. The exponent tells you how many factors there are, not what to multiply by!`,
          board: [
            { type: 'write', text: r`$2^3 = 2 \cdot 2 \cdot 2 = 8$` },
            { type: 'write', text: r`$5^2 = 5 \cdot 5 = 25$` },
            { type: 'write', text: r`$10^3 = 1000$, $\ a^1 = a$` },
            { type: 'write', text: '$2^{10} = 1024$ — grows fast!', color: GREEN },
          ],
        },
        {
          say: r`Let's check. What is three to the power of four? Multiply four threes together: first nine, then...`,
          board: [{ type: 'write', text: r`$3^4 = \ ?$`, color: RED }],
          check: {
            question: r`What is $3^4$?`,
            choices: [r`$81$`, r`$12$`, r`$27$`, r`$64$`],
            answerIndex: 0,
            explanation: r`$3^4 = 3 \cdot 3 \cdot 3 \cdot 3 = 9 \cdot 9 = 81$. $12 = 3 \cdot 4$ is the wrong way.`,
          },
        },
      ],
    },
    /* 5. order of operations */
    {
      materialLatex: r`\begin{rule}[order of operations]
\begin{enumerate}
\item Operations inside brackets.
\item Powers.
\item Multiplication and division — from left to right, whichever comes first.
\item Addition and subtraction — from left to right.
\end{enumerate}
\end{rule}
\begin{example}
$48 \div (2 + 6) \cdot 3 - 5$.
\end{example}
\begin{solution}
\begin{align*}
2 + 6 &= 8 \quad \text{(brackets)}\\
48 \div 8 &= 6\\
6 \cdot 3 &= 18\\
18 - 5 &= 13.
\end{align*}
\end{solution}
\begin{remark}
If you write the step number above each operation, you will make fewer mistakes.
\end{remark}`,
      steps: [
        {
          say: r`Now the rule that settles Ali and Vali's argument. Four steps: first brackets, second powers, third multiplication and division, fourth addition and subtraction. Operations at the same step are done from left to right.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Order of operations', color: BLUE },
            { type: 'write', text: '1) brackets' },
            { type: 'write', text: '2) powers' },
            { type: 'write', text: r`3) $\cdot$ and $\div$ — from left to right` },
            { type: 'write', text: '4) $+$ and $-$ — from left to right' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Example: forty-eight divided by, in brackets, two plus six, times three, minus five. Brackets first: eight. Then from left to right: forty-eight divided by eight is six, six times three is eighteen. Finally the subtraction: thirteen.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`48 \div (2 + 6) \cdot 3 - 5` },
            { type: 'write', text: r`$= 48 \div 8 \cdot 3 - 5$` },
            { type: 'write', text: r`$= 6 \cdot 3 - 5$` },
            { type: 'write', text: '$= 18 - 5 = 13$', color: GREEN },
          ],
        },
        {
          say: r`Now your turn. Twenty minus twelve divided by four times two. There are no brackets and no powers. First division and multiplication from left to right, then subtraction.`,
          board: [{ type: 'write', text: r`$20 - 12 \div 4 \cdot 2 = \ ?$`, color: RED }],
          check: {
            question: r`Find the value of $20 - 12 \div 4 \cdot 2$.`,
            choices: [r`$14$`, r`$4$`, r`$26$`],
            answerIndex: 0,
            explanation: r`$12 \div 4 = 3$, $3 \cdot 2 = 6$, then $20 - 6 = 14$. If we subtract first, we get the wrong answer $4$.`,
          },
        },
      ],
    },
    /* 6. number ray */
    {
      materialLatex: r`\begin{definition}
A ray whose starting point $O$ corresponds to the number $0$, with a chosen \textbf{unit length} and a direction shown by an arrow, is called a \textbf{number line} (number ray).
\end{definition}
Each point on the ray corresponds to one number — its \textbf{coordinate}. $A(5)$ is read as "the coordinate of point $A$ is $5$". A point further to the right has a larger coordinate.
\begin{rule}
The distance between points $A(a)$ and $B(b)$ (with $b > a$) is $AB = b - a$. The coordinate of the midpoint of the segment is $\frac{a + b}{2}$.
\end{rule}
\begin{example}
$A(3)$, $B(11)$: $AB = 11 - 3 = 8$, the midpoint is $\frac{3 + 11}{2} = 7$.
\end{example}
\begin{remark}
One division does not always have to be $1$: if there are $4$ equal divisions from $0$ to $20$, one division is $20 \div 4 = 5$ units.
\end{remark}`,
      steps: [
        {
          say: r`Now let's draw numbers. I draw a ray, write zero at its start and mark off equal segments — unit lengths. This is a number line. Every point corresponds to a number: point A is at three, point B is at eleven.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The number line', color: BLUE },
            { type: 'line', from: [-6.5, 0], to: [7.5, 0] },
            { type: 'line', from: [7.5, 0], to: [6.8, 0.4] },
            { type: 'line', from: [7.5, 0], to: [6.8, -0.4] },
            tick(-6),
            tick(-5),
            tick(-4),
            tick(-3),
            tick(-2),
            tick(-1),
            tick(0),
            tick(1),
            tick(2),
            tick(3),
            tick(4),
            tick(5),
            tick(6),
            { type: 'point', at: [-6, 0], label: 'O(0)' },
            { type: 'point', at: [-3, 0], label: 'A(3)' },
            { type: 'point', at: [5, 0], label: 'B(11)' },
          ],
        },
        {
          say: r`How many unit lengths are there from A to B? Count them — eight. Calculating gives the same: subtract the smaller from the larger, eleven minus three — eight. And the midpoint is at seven.`,
          board: [
            { type: 'write', text: '$AB = 11 - 3 = 8$', color: GREEN },
            { type: 'write', text: r`Midpoint: $\frac{3 + 11}{2} = 7$` },
            { type: 'write', text: r`$4$ divisions from $0$ to $20$: $20 \div 4 = 5$` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Let's check. Point C is at six and point D is at fourteen. What is the distance between them, and where is the midpoint of the segment?`,
          board: [{ type: 'write', text: r`$C(6)$, $D(14)$: $CD = \ ?$`, color: RED }],
          check: {
            question: r`Points $C(6)$ and $D(14)$ are given. What are the distance $CD$ and the coordinate of the midpoint of $CD$?`,
            choices: [r`$8$ and $10$`, r`$20$ and $10$`, r`$8$ and $7$`, r`$9$ and $10$`],
            answerIndex: 0,
            explanation: r`$CD = 14 - 6 = 8$, the midpoint is $\frac{6 + 14}{2} = 10$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Calculate $2 + 3^2$ and $2 \cdot 3^2$.
\end{example}
\begin{solution}
Powers first: $3^2 = 9$. $2 + 9 = 11$; $\; 2 \cdot 9 = 18$.
\end{solution}
\begin{example}
Calculate $(17 + 3)^2 \div 8 - 5 \cdot 7$.
\end{example}
\begin{solution}
Brackets: $20$. Power: $20^2 = 400$. Division and multiplication: $400 \div 8 = 50$, $5 \cdot 7 = 35$. Subtraction: $50 - 35 = 15$.
\end{solution}
\begin{example}[the buses]
$100$ students are going on a school trip. Each bus has $30$ seats. How many buses are needed?
\end{example}
\begin{solution}
$100 = 30 \cdot 3 + 10$. Three buses are full and $10$ students are left over, and they need a bus too: $4$ buses in total.
\end{solution}
\begin{example}[exam level]
Calculate $2^5 - 3 \cdot (18 - 4^2)^3$.
\end{example}
\begin{solution}
Inside the brackets, the power first: $4^2 = 16$, $18 - 16 = 2$. Then $2^3 = 8$, $2^5 = 32$. Multiplication: $3 \cdot 8 = 24$. Subtraction: $32 - 24 = 8$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. First: two plus three squared. Powers come before addition! Three squared is nine, two plus nine is eleven. And two times three squared is eighteen, not thirty-six.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $2 + 3^2 = 2 + 9 = 11$', color: GREEN },
            { type: 'write', text: r`$\ \ \ 2 \cdot 3^2 = 2 \cdot 9 = 18$`, color: GREEN },
          ],
        },
        {
          say: r`Second: seventeen plus three in brackets, squared, divided by eight, minus five times seven. Step by step: brackets — twenty, power — four hundred, division — fifty, multiplication — thirty-five, subtraction — fifteen.`,
          board: [
            { type: 'write', text: r`2) $(17 + 3)^2 \div 8 - 5 \cdot 7$`, color: BLUE },
            { type: 'write', text: r`$= 20^2 \div 8 - 5 \cdot 7$` },
            { type: 'write', text: r`$= 400 \div 8 - 35$` },
            { type: 'write', text: '$= 50 - 35 = 15$', color: GREEN },
          ],
        },
        {
          say: r`Third — a real-life problem. One hundred students, thirty seats on each bus. We divide with a remainder: one hundred is thirty times three plus ten. Three buses are full, but we can't leave ten students behind! What do you think, how many buses are needed?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) $100$ students, $30$ seats on a bus', color: BLUE },
            { type: 'write', text: r`$100 = 30 \cdot 3 + 10$` },
          ],
          check: {
            question: 'How many buses are needed?',
            choices: ['$4$', '$3$', '$10$'],
            answerIndex: 0,
            explanation: r`Three buses hold $90$ students; the other $10$ need a fourth bus.`,
          },
        },
        {
          say: r`And an exam-level example. Two to the fifth, minus three times, in brackets, eighteen minus four squared, with the bracket cubed. First inside the brackets: four squared is sixteen, eighteen minus sixteen is two. Then the powers: two cubed is eight, two to the fifth is thirty-two.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`2^5 - 3 \cdot (18 - 4^2)^3` },
            { type: 'write', text: r`$= 2^5 - 3 \cdot (18 - 16)^3$` },
            { type: 'write', text: r`$= 2^5 - 3 \cdot 2^3$` },
            { type: 'write', text: r`$= 32 - 3 \cdot 8$` },
          ],
        },
        {
          say: r`Finally multiplication and subtraction: three times eight is twenty-four, thirty-two minus twenty-four is eight. Now solve an example like this yourself!`,
          board: [
            { type: 'write', text: '$= 32 - 24 = 8$', color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Calculate $3^3 - (2 + 3)^2 \div 5$.`,
            choices: [r`$22$`, r`$2$`, r`$32$`],
            answerIndex: 0,
            explanation: r`$3^3 = 27$, $(2 + 3)^2 = 25$, $25 \div 5 = 5$, $27 - 5 = 22$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Calculating $2^3$ as $2 \cdot 3 = 6$. The exponent is not a factor; it is the number of factors: $2^3 = 2 \cdot 2 \cdot 2 = 8$.
\end{remark}
\begin{remark}[mistake 2]
Always multiplying before dividing. In $48 \div 8 \cdot 3$, writing $8 \cdot 3 = 24$, $48 \div 24 = 2$ is \emph{wrong}. They are done from left to right: $48 \div 8 = 6$, $6 \cdot 3 = 18$.
\end{remark}
\begin{remark}[mistake 3]
Dropping a zero in the quotient: $3240 \div 6 = 54$ is wrong. Check: $54 \cdot 6 = 324 \ne 3240$. The correct answer is $540$.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: writing two cubed as two times three, that is, six. No! The three tells you how many twos are multiplied: two times two times two, eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2^3 = 2 \cdot 3 = 6$ ✗`, color: RED },
            { type: 'write', text: r`$2^3 = 2 \cdot 2 \cdot 2 = 8$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake: losing a zero in the quotient. People divide three thousand two hundred and forty by six and write fifty-four. Let's check: fifty-four times six is three hundred and twenty-four, not three thousand! The inverse operation shows the mistake straight away.`,
          board: [
            { type: 'write', text: r`$3240 \div 6 = 54$ ✗`, color: RED },
            { type: 'write', text: r`$54 \cdot 6 = 324 \ne 3240$` },
            { type: 'write', text: r`$3240 \div 6 = 540$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake: always multiplying before dividing. In fact they have equal rank and are done from left to right. Which answer is correct?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$48 \div 8 \cdot 3 = 48 \div 24 = 2$ ✗`, color: RED },
          ],
          check: {
            question: r`What is $48 \div 8 \cdot 3$?`,
            choices: [r`$18$`, r`$2$`, r`$24$`],
            answerIndex: 0,
            explanation: r`Division and multiplication from left to right: $48 \div 8 = 6$, then $6 \cdot 3 = 18$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Laws: $a + b = b + a$, $ab = ba$, $(ab)c = a(bc)$, $a(b + c) = ab + ac$ — they make calculation easier.
\item Division with a remainder: $a = b \cdot q + r$, $0 \le r < b$.
\item Power: $a^n$ is the product of $n$ factors equal to $a$.
\item Order of operations: brackets → powers → $\cdot$, $\div$ → $+$, $-$; at the same step, from left to right.
\item On the number line, the distance between $A(a)$ and $B(b)$ is $b - a$.
\end{itemize}
\textbf{Coming up next:} divisibility rules, prime numbers, GCF and LCM — they also rely on multiplication and powers.`,
      steps: [
        {
          say: r`Let's sum up. The laws of operations make calculations easier, and we check answers with the inverse operation. A power is a short way of writing equal factors. Order of operations: brackets, powers, multiplication and division, then addition and subtraction.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: '$a(b + c) = ab + ac$' },
            { type: 'write', text: '$a^n$: $n$ factors equal to $a$' },
            { type: 'write', text: r`brackets → powers → $\cdot\,\div$ → $+\,-$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The number line lets us see numbers: the number further right is bigger, and the distance is a difference. In the next lesson we'll learn divisibility rules and prime numbers. Well done, you worked brilliantly today!`,
          board: [
            { type: 'write', text: '$AB = b - a$' },
            { type: 'write', text: 'Next: divisibility rules, prime numbers', color: GREEN },
          ],
        },
      ],
    },
  ],
};
