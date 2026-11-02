import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 3. The full times table and division with remainders — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s2',
  locale: 'en',
  grade: 3,
  plan: {
    title: 'Times tables and division',
    objectives: [
      'Knows the times tables up to 9 × 9 and can work out a forgotten fact from a neighbouring one',
      'Uses swapping the factors and the secrets of the 9 times table',
      'Divides a number with a remainder and checks the answer',
      'Knows that the remainder is always smaller than the divisor',
      'Solves everyday problems about apples, sweets and boats using multiplication and division',
    ],
    prerequisites: [
      'Multiplication as adding equal groups',
      'The 2, 3, 4 and 5 times tables',
      'Sharing equally (division with no remainder)',
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: what is multiplication?',
        goal: 'Recall multiplication as a sum of equal addends',
        keyPoints: [
          '4 + 4 + 4 = 4 × 3: if the same number is added several times, we multiply',
          'The words factor and product',
        ],
        exampleIdeas: ['3 plates with 4 apples each', '5 + 5 + 5 + 5 = 5 × 4 = 20'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need it?',
        goal: 'Show that knowing the table makes calculation fast, and that not everything shares equally',
        keyPoints: [
          '8 children get 7 sweets each — how many in total?',
          'Can 17 apples be shared equally between 5 baskets?',
        ],
        exampleIdeas: ['8 × 7', '17 ÷ 5'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Secrets of the times table',
        goal: 'The student notices patterns in the table by themselves',
        keyPoints: [
          'Swapping the factors does not change the product: 3 × 4 = 4 × 3',
          'Using a neighbouring fact: 8 × 7 = 8 × 6 + 8',
          'In the 9 times table the digits add up to 9',
        ],
        exampleIdeas: ['3 × 4 = 4 × 3 = 12', '8 × 7 = 48 + 8 = 56', '9 × 7 = 63, 6 + 3 = 9'],
      },
      {
        id: 'rule',
        kind: 'define',
        title: 'Division with a remainder',
        goal: 'Division with a remainder and the equality dividend = divisor × quotient + remainder',
        keyPoints: [
          '17 ÷ 5 = 3 remainder 2, because 5 × 3 + 2 = 17',
          'Dividend = divisor × quotient + remainder',
          'The remainder is always smaller than the divisor',
        ],
        exampleIdeas: ['17 ÷ 5 = 3 r 2', '14 ÷ 3 = 4 r 2'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'How do we divide?',
        goal: 'A 3-step routine for division with a remainder',
        keyPoints: [
          'Find the largest multiple of the divisor that is not bigger than the dividend',
          'Subtract to find the remainder',
          'Check that the remainder is smaller than the divisor, and check the answer',
        ],
        exampleIdeas: ['38 ÷ 7 = 5 r 3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to hard',
        goal: 'A staircase: table and order of operations → division with a remainder → word problem → puzzle',
        keyPoints: [
          'Order of operations: multiply first',
          'Division with a remainder',
          'The boat problem: the remainder needs a place too',
          'Finding the dividend from the quotient and remainder',
        ],
        exampleIdeas: [
          '4 + 3 × 6 = 22',
          '29 ÷ 4 = 7 r 1',
          '26 children, 4 per boat → 7 boats',
          '? ÷ 6 = 7 r 5 → 47',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and find the correct answer',
        keyPoints: [
          'Mixing up 7 × 8 and 6 × 9',
          'A remainder that is bigger than the divisor',
          'Ignoring the order of operations',
        ],
        exampleIdeas: ['7 × 8 = 54 ✗', '17 ÷ 5 = 2 r 7 ✗', '4 + 3 × 6 = 42 ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the main ideas together',
        keyPoints: [
          'We know the times tables by heart, and we find a forgotten fact from a neighbouring one: 8 × 7 = 8 × 6 + 8 = 56.',
          'Dividend = divisor × quotient + remainder, and the remainder is always smaller than the divisor.',
          'When solving a problem we think about what the remainder means: sometimes it needs one more boat or basket.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Adding the same number again and again can be written in a short way. If there are $3$ plates with $4$ apples on each, the total number of apples is
\[ 4 + 4 + 4 = 4\times 3 = 12. \]
\begin{definition}
In $4\times 3 = 12$, the numbers $4$ and $3$ are the \textbf{factors} and $12$ is the \textbf{product}.
\end{definition}
\begin{example}
$5 + 5 + 5 + 5 = 5\times 4 = 20$.
\end{example}`,
      steps: [
        {
          say: r`Hello, my friend! Today we are going to uncover the secrets of the times table and learn how to divide with a remainder. First, look at the board: three plates, and each one has four apples. How many apples are there altogether?`,
          board: [
            { type: 'write', text: '3 plates, 4 apples on each', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-7, -4],
                [-3, -4],
                [-3, -1],
                [-7, -1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-2, -4],
                [2, -4],
                [2, -1],
                [-2, -1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [3, -4],
                [7, -4],
                [7, -1],
                [3, -1],
              ],
            },
            { type: 'circle', center: [-6.2, -2.5], r: 0.35 },
            { type: 'circle', center: [-5.4, -2.5], r: 0.35 },
            { type: 'circle', center: [-4.6, -2.5], r: 0.35 },
            { type: 'circle', center: [-3.8, -2.5], r: 0.35 },
            { type: 'circle', center: [-1.2, -2.5], r: 0.35 },
            { type: 'circle', center: [-0.4, -2.5], r: 0.35 },
            { type: 'circle', center: [0.4, -2.5], r: 0.35 },
            { type: 'circle', center: [1.2, -2.5], r: 0.35 },
            { type: 'circle', center: [3.8, -2.5], r: 0.35 },
            { type: 'circle', center: [4.6, -2.5], r: 0.35 },
            { type: 'circle', center: [5.4, -2.5], r: 0.35 },
            { type: 'circle', center: [6.2, -2.5], r: 0.35 },
          ],
        },
        {
          say: r`Four plus four plus four makes twelve. The same number is added three times, so we can write it in a short way: four times three. Four and three are the factors, and twelve is the product.`,
          board: [
            { type: 'write', text: r`$4 + 4 + 4 = 4\times 3 = 12$`, color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: '4 and 3 are factors, 12 is the product' },
          ],
        },
        {
          say: r`Now it's your turn. Five plus five plus five plus five — which multiplication is that? Count how many fives are being added.`,
          board: [{ type: 'write', text: r`$5 + 5 + 5 + 5 = \ ?$`, color: RED }],
          check: {
            question: r`Write $5 + 5 + 5 + 5$ as a multiplication.`,
            choices: [
              r`$5\times 4 = 20$`,
              r`$5\times 5 = 25$`,
              r`$5 + 4 = 9$`,
              r`$4\times 4 = 16$`,
            ],
            answerIndex: 0,
            explanation: r`The number five is added $4$ times: $5\times 4 = 20$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[sweets]
At a birthday party, $8$ children were each given $7$ sweets. How many sweets were needed altogether?
\end{example}
Adding seven eight times takes a long time. If we know the times table, the answer comes at once: $7\times 8 = 56$.
\begin{example}[apples]
Can $17$ apples be shared equally between $5$ baskets?
\end{example}
If we put $3$ apples in each basket, we use $15$ apples and $2$ are left over. This kind of division is called \textbf{division with a remainder}.`,
      steps: [
        {
          say: r`At a birthday party, eight children were each given seven sweets. How many sweets were needed? Adding seven eight times takes ages! But a child who knows the times table says it straight away: fifty-six.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '8 children, 7 sweets each', color: BLUE },
            { type: 'write', text: r`$7 + 7 + 7 + 7 + 7 + 7 + 7 + 7 = \ ?$` },
            { type: 'write', text: r`Faster: $7\times 8 = 56$`, color: GREEN },
          ],
        },
        {
          say: r`Second question. Can seventeen apples be shared equally between five baskets? If we put three in each, two apples are left over. That's exactly the kind of division we'll learn today — division with a remainder.`,
          board: [
            { type: 'write', text: '17 apples, 5 baskets. Equal shares?', color: BLUE },
            { type: 'write', text: 'Division with a remainder!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{Secret 1: swapping.} Take a grid with $3$ rows and $4$ columns. Counting by rows gives $4\times 3$, counting by columns gives $3\times 4$. The number of squares is the same — $12$:
\[ 4\times 3 = 3\times 4 = 12. \]
So if we know $7\times 6$, we also know $6\times 7$: both are $42$.

\textbf{Secret 2: a neighbouring fact.} $8\times 7$ means $7$ lots of $8$. If we know $8\times 6 = 48$, we just add one more $8$:
\[ 8\times 7 = 8\times 6 + 8 = 48 + 8 = 56. \]

\textbf{Secret 3: the nines.} In the $9$ times table the digits add up to $9$: $9\times 7 = 63$ ($6 + 3 = 9$), $9\times 4 = 36$ ($3 + 6 = 9$).

Also: $a\times 1 = a$, $a\times 0 = 0$.`,
      steps: [
        {
          say: r`Let's discover the secrets of the table ourselves. I'll draw a rectangle on the board and split it into three rows and four columns. Counting by rows — four times three. Counting by columns — three times four. Did the number of squares change?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Secret 1: swapping the factors', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -5],
                [4, -5],
                [4, 1],
                [-4, 1],
              ],
            },
            { type: 'line', from: [-2, -5], to: [-2, 1] },
            { type: 'line', from: [0, -5], to: [0, 1] },
            { type: 'line', from: [2, -5], to: [2, 1] },
            { type: 'line', from: [-4, -3], to: [4, -3] },
            { type: 'line', from: [-4, -1], to: [4, -1] },
            { type: 'write', text: r`$4\times 3 = 3\times 4 = 12$`, color: GREEN },
          ],
        },
        {
          say: r`No, it's still twelve! So if we swap the factors, the product doesn't change. Now the second secret: have you forgotten eight times seven? Remember eight times six — forty-eight. Add one more eight — fifty-six!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Secret 2: a neighbouring fact', color: BLUE },
            { type: 'write', text: r`$8\times 7 = 8\times 6 + 8$` },
            { type: 'write', text: r`$= 48 + 8$` },
            { type: 'write', text: r`$= 56$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third secret — the nines. Nine times seven is sixty-three. Six plus three — nine! Nine times four is thirty-six, three plus six — nine again. In the nine times table, the digits always add up to nine.`,
          board: [
            { type: 'write', text: 'Secret 3: the nines', color: BLUE },
            { type: 'write', text: r`$9\times 7 = 63$, $\ 6 + 3 = 9$` },
            { type: 'write', text: r`$9\times 4 = 36$, $\ 3 + 6 = 9$` },
            { type: 'write', text: r`Also: $a\times 1 = a$, $\ a\times 0 = 0$` },
          ],
        },
        {
          say: r`Come on, let's try it. What is nine times six? When you've found the answer, add its digits to check — you should get nine.`,
          board: [{ type: 'write', text: r`$9\times 6 = \ ?$`, color: RED }],
          check: {
            question: r`What is $9\times 6$?`,
            choices: ['$54$', '$56$', '$45$', '$63$'],
            answerIndex: 0,
            explanation: r`$9\times 6 = 9\times 5 + 9 = 45 + 9 = 54$. Check: $5 + 4 = 9$.`,
          },
        },
      ],
    },
    /* 4. rule (define) */
    {
      materialLatex: r`A number cannot always be shared equally. If we share $17$ apples equally between $5$ baskets, each basket gets $3$ and $2$ are left over.
\begin{definition}
In $17 \div 5 = 3$ (remainder $2$), $17$ is the \textbf{dividend}, $5$ is the \textbf{divisor}, $3$ is the \textbf{quotient} and $2$ is the \textbf{remainder}.
\end{definition}
\begin{rule}
\[ \text{dividend} = \text{divisor}\times\text{quotient} + \text{remainder}. \]
For example, $5\times 3 + 2 = 17$. \textbf{The remainder is always smaller than the divisor.}
\end{rule}
If the remainder is $0$, the number \emph{divides exactly}: $15 \div 5 = 3$.`,
      steps: [
        {
          say: r`Now let's put seventeen apples into five baskets. We put one in each basket, then another one in each, and so on. Look: every basket has three apples, and down here two apples are left over — we can't share them equally.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '17 apples, 5 baskets', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4.8, -4],
                [-3.2, -4],
                [-3.2, 2],
                [-4.8, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-2.8, -4],
                [-1.2, -4],
                [-1.2, 2],
                [-2.8, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-0.8, -4],
                [0.8, -4],
                [0.8, 2],
                [-0.8, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [1.2, -4],
                [2.8, -4],
                [2.8, 2],
                [1.2, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [3.2, -4],
                [4.8, -4],
                [4.8, 2],
                [3.2, 2],
              ],
            },
            { type: 'circle', center: [-4, 1], r: 0.5 },
            { type: 'circle', center: [-4, -1], r: 0.5 },
            { type: 'circle', center: [-4, -3], r: 0.5 },
            { type: 'circle', center: [-2, 1], r: 0.5 },
            { type: 'circle', center: [-2, -1], r: 0.5 },
            { type: 'circle', center: [-2, -3], r: 0.5 },
            { type: 'circle', center: [0, 1], r: 0.5 },
            { type: 'circle', center: [0, -1], r: 0.5 },
            { type: 'circle', center: [0, -3], r: 0.5 },
            { type: 'circle', center: [2, 1], r: 0.5 },
            { type: 'circle', center: [2, -1], r: 0.5 },
            { type: 'circle', center: [2, -3], r: 0.5 },
            { type: 'circle', center: [4, 1], r: 0.5 },
            { type: 'circle', center: [4, -1], r: 0.5 },
            { type: 'circle', center: [4, -3], r: 0.5 },
            { type: 'circle', center: [-1, -6], r: 0.5 },
            { type: 'circle', center: [1, -6], r: 0.5 },
            { type: 'line', from: [-2, -7], to: [2, -7], color: RED },
          ],
        },
        {
          say: r`We write it like this: seventeen divided by five equals three, remainder two. Seventeen is the dividend, five is the divisor, three is the quotient and two is the remainder. Checking is easy: five times three is fifteen, plus two makes seventeen. The remainder is always smaller than the divisor!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$17 \div 5 = 3$ (remainder $2$)`, color: GREEN },
            { type: 'write', text: r`Check: $5\times 3 + 2 = 17$` },
            { type: 'write', text: 'dividend = divisor × quotient + remainder', color: RED },
            { type: 'write', text: 'Remainder < divisor', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`A question for you. We divided some number by four with a remainder. Which number can't be the remainder? Think about it: if the remainder were four or more, we could put one more apple into every basket.`,
          board: [{ type: 'write', text: r`$\dots \div 4 = \dots$ (remainder $?$)`, color: RED }],
          check: {
            question: r`A number was divided by $4$ with a remainder. Which number \textbf{cannot} be the remainder?`,
            choices: ['$5$', '$3$', '$1$', '$2$'],
            answerIndex: 0,
            explanation: r`The remainder must be smaller than the divisor: when dividing by $4$ the remainder can only be $0, 1, 2$ or $3$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[dividing with a remainder]
\begin{enumerate}
\item Find the \textbf{largest multiple} of the divisor that is not bigger than the dividend (use the times table).
\item Subtract this number from the dividend to find the \textbf{remainder}.
\item Check that the remainder is smaller than the divisor, and check the answer.
\end{enumerate}
\end{rule}
\begin{example}
$38 \div 7$. Multiples of seven: $7, 14, 21, 28, 35, 42, \dots$ The largest one not bigger than $38$ is $35 = 7\times 5$. Remainder: $38 - 35 = 3$, $3 < 7$.
\[ 38 \div 7 = 5 \ (\text{remainder } 3), \qquad 7\times 5 + 3 = 38. \]
\end{example}`,
      steps: [
        {
          say: r`Now let's divide with a remainder in three steps. Step one: use the table to find the largest multiple of the divisor that isn't bigger than the dividend. Step two: subtract to find the remainder. Step three: check that the remainder is smaller than the divisor.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Dividing with a remainder', color: BLUE },
            { type: 'write', text: '1) Nearest smaller multiple from the table' },
            { type: 'write', text: '2) Subtract to find the remainder' },
            { type: 'write', text: '3) Remainder < divisor? Check it' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Example: thirty-eight divided by seven. Let's count in sevens: seven, fourteen, twenty-one, twenty-eight, thirty-five, forty-two. Forty-two is too big, so we take thirty-five — that's seven times five. The remainder is three. Now you try!`,
          board: [
            { type: 'write', text: r`$38 \div 7$`, color: BLUE },
            { type: 'write', text: r`$7, 14, 21, 28, 35, 42$` },
            { type: 'write', text: r`$35 = 7\times 5$, $\ 38 - 35 = 3$` },
            { type: 'write', text: r`$38 \div 7 = 5$ (remainder $3$)`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`What is $23 \div 4$?`,
            choices: [
              r`$5$ (remainder $3$)`,
              r`$4$ (remainder $7$)`,
              r`$5$ (remainder $2$)`,
              r`$6$ (remainder $1$)`,
            ],
            answerIndex: 0,
            explanation: r`$4\times 5 = 20 \le 23$, $\ 4\times 6 = 24 > 23$. Remainder: $23 - 20 = 3$. Check: $4\times 5 + 3 = 23$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Calculate: $4 + 3\times 6$.
\end{example}
\begin{solution}
Multiply first, then add: $3\times 6 = 18$, $4 + 18 = 22$.
\end{solution}
\begin{example}
Divide: $29 \div 4$.
\end{example}
\begin{solution}
$4\times 7 = 28 \le 29$, $4\times 8 = 32 > 29$. Remainder $29 - 28 = 1$. Answer: $29 \div 4 = 7$ (remainder $1$). Check: $4\times 7 + 1 = 29$.
\end{solution}
\begin{example}[boats]
$26$ children want to go for a boat ride. Each boat holds $4$ people. What is the smallest number of boats needed?
\end{example}
\begin{solution}
$26 \div 4 = 6$ (remainder $2$). $6$ boats are full, but so that $2$ children are not left on the shore, one more boat is needed: $6 + 1 = 7$ boats.
\end{solution}
\begin{example}[puzzle]
Which number, divided by $6$, gives a quotient of $7$ and a remainder of $5$?
\end{example}
\begin{solution}
Dividend $=$ divisor $\times$ quotient $+$ remainder: $6\times 7 + 5 = 42 + 5 = 47$. Check: $47 \div 6 = 7$ (remainder $5$).
\end{solution}`,
      steps: [
        {
          say: r`Now some examples — from easy to hard. The first one: four plus three times six. Remember: multiply first, then add! Three times six is eighteen, four plus eighteen is twenty-two.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $4 + 3\times 6$`, color: BLUE },
            { type: 'write', text: r`$= 4 + 18$` },
            { type: 'write', text: r`$= 22$`, color: GREEN },
          ],
        },
        {
          say: r`The second one: twenty-nine divided by four. Four times seven is twenty-eight, four times eight is thirty-two — that's too much. So the quotient is seven and the remainder is one. Let's check: twenty-eight plus one is twenty-nine.`,
          board: [
            { type: 'write', text: r`2) $29 \div 4$`, color: BLUE },
            { type: 'write', text: r`$4\times 7 = 28$, $\ 4\times 8 = 32$ — too big` },
            { type: 'write', text: r`$29 \div 4 = 7$ (remainder $1$)`, color: GREEN },
            { type: 'write', text: r`Check: $4\times 7 + 1 = 29$` },
          ],
        },
        {
          say: r`The third one is the boat problem: twenty-six children, and each boat holds four people. Twenty-six divided by four is six, remainder two. Six boats are full — but should two children stay behind on the shore? No way! They need one more boat.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) 26 children, 4 per boat', color: BLUE },
            { type: 'write', text: r`$26 \div 4 = 6$ (remainder $2$)` },
            { type: 'write', text: 'Nobody stays behind: 1 more boat' },
            { type: 'write', text: r`$6 + 1 = 7$ boats`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`$50$ eggs are packed into boxes of $8$. How many boxes can be filled, and how many eggs are left over?`,
            choices: [
              r`$6$ boxes, $2$ eggs left over`,
              r`$5$ boxes, $10$ eggs left over`,
              r`$7$ boxes, $6$ eggs left over`,
              r`$6$ boxes, $4$ eggs left over`,
            ],
            answerIndex: 0,
            explanation: r`$8\times 6 = 48 \le 50$, $\ 8\times 7 = 56 > 50$. Remainder: $50 - 48 = 2$.`,
          },
        },
        {
          say: r`The fourth one is a puzzle. Which number, divided by six, gives a quotient of seven and a remainder of five? Here we are looking for the dividend. Remember the rule: multiply the divisor by the quotient and add the remainder.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $? \div 6 = 7$ (remainder $5$)`, color: BLUE },
            { type: 'write', text: r`$? = 6\times 7 + 5$` },
            { type: 'write', text: r`$= 42 + 5$` },
            { type: 'write', text: r`$= 47$`, color: GREEN },
          ],
        },
        {
          say: r`We got forty-seven. Let's check: forty-seven divided by six — six times seven is forty-two, remainder five. Correct! Now solve a similar puzzle on your own.`,
          board: [
            { type: 'write', text: r`Check: $47 \div 6 = 7$ (remainder $5$) ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Which number, divided by $5$, gives a quotient of $8$ and a remainder of $3$?`,
            choices: ['$43$', '$40$', '$37$', '$16$'],
            answerIndex: 0,
            explanation: r`$5\times 8 + 3 = 40 + 3 = 43$. Check: $43 \div 5 = 8$ (remainder $3$).`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Mixing up $7\times 8$ and $6\times 9$: $7\times 8 = 54$ is \emph{wrong}. Correct: $7\times 8 = 56$, $6\times 9 = 54$. A memory trick: $5, 6, 7, 8$ — $56 = 7\times 8$.
\end{remark}
\begin{remark}[mistake 2]
$17 \div 5 = 2$ (remainder $7$) is \emph{wrong}: the remainder $7 > 5$, so one more five fits in. Correct: $17 \div 5 = 3$ (remainder $2$).
\end{remark}
\begin{remark}[mistake 3]
Ignoring the order of operations: $4 + 3\times 6 = 7\times 6 = 42$ is \emph{wrong}. Multiply first: $4 + 18 = 22$.
\end{remark}`,
      steps: [
        {
          say: r`Now let's look at some common mistakes. The first one: saying that seven times eight is fifty-four. No, fifty-four is six times nine! Here's a trick: five, six, seven, eight — fifty-six equals seven times eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$7\times 8 = 54$ ✗`, color: RED },
            { type: 'write', text: r`$7\times 8 = 56$ ✓, $\ 6\times 9 = 54$`, color: GREEN },
            { type: 'write', text: r`Trick: $5, 6, 7, 8$ — $56 = 7\times 8$` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`The second mistake: seventeen divided by five is two, remainder seven. Look, the remainder seven is bigger than five! That means one more apple would fit into every basket. The correct answer is three, remainder two.`,
          board: [
            { type: 'write', text: r`$17 \div 5 = 2$ (remainder $7$) ✗`, color: RED },
            { type: 'write', text: r`$7 > 5$ — one more five fits in!` },
            { type: 'write', text: r`$17 \div 5 = 3$ (remainder $2$) ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake: in four plus three times six, adding four and three first. That gives forty-two — wrong! Multiply first, then add. Come on, now work it out correctly yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4 + 3\times 6 = 7\times 6 = 42$ ✗`, color: RED },
            { type: 'write', text: r`$4 + 3\times 6 = 4 + 18 = 22$ ✓`, color: GREEN },
            { type: 'write', text: 'Multiply first!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`What is $20 - 2\times 7$?`,
            choices: ['$6$', '$126$', '$34$', '$16$'],
            answerIndex: 0,
            explanation: r`Multiply first: $2\times 7 = 14$, then subtract: $20 - 14 = 6$. $126$ comes from ignoring the order of operations.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item We know the times tables by heart; the factors can be swapped: $7\times 6 = 6\times 7$.
\item A forgotten fact can be found from a neighbouring one: $8\times 7 = 8\times 6 + 8 = 56$.
\item Division with a remainder: dividend $=$ divisor $\times$ quotient $+$ remainder; remainder $<$ divisor.
\item In a word problem we think about what the remainder means (the boat problem).
\end{itemize}
\textbf{Coming up next:} fractions (parts of a whole), multiplying and dividing larger numbers.`,
      steps: [
        {
          say: r`Let's sum up. We know the times tables by heart, and if we forget a fact, we find it from a neighbouring one. In division with a remainder, the dividend equals the divisor times the quotient plus the remainder. And the remainder is always smaller than the divisor!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$8\times 7 = 8\times 6 + 8 = 56$` },
            { type: 'write', text: r`$17 \div 5 = 3$ (remainder $2$): $5\times 3 + 2 = 17$` },
            { type: 'write', text: 'Remainder < divisor', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Today we worked with sweets, apples and boats. When you solve a problem, always think about what the remainder means — sometimes it needs one more boat. Well done, you worked really well today!`,
          board: [
            { type: 'write', text: 'Next: fractions, bigger numbers' },
            { type: 'write', text: r`26 children $\to$ 7 boats`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
