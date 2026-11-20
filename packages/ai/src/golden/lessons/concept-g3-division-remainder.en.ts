import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const rect = (x1: number, y1: number, x2: number, y2: number): A => ({
  type: 'polygon',
  points: [
    [x1, y1],
    [x2, y1],
    [x2, y2],
    [x1, y2],
  ],
});
const ball = (x: number, y: number, rad = 0.4): A => ({ type: 'circle', center: [x, y], r: rad });
/** 5 plates (one per child) with `each` sweets on every plate and `left` sweets left over below */
const plates = (each: number, left: number): A[] => [
  ...range(0, 5).map((j): A => rect(-6.6 + 2.8 * j, -1.2, -4.6 + 2.8 * j, 4.6)),
  ...range(0, 5).flatMap((j) => range(0, each).map((i): A => ball(-5.6 + 2.8 * j, -0.4 + 1.3 * i))),
  ...range(0, left).map((i): A => ball(-1.2 + 1.2 * i, -3)),
  { type: 'line', from: [-2, -3.8], to: [2, -3.8], color: RED },
];
/** a boat at (x, y) with n children */
const boat = (x: number, y: number, n: number): A[] => [
  {
    type: 'polygon',
    points: [
      [x - 0.8, y],
      [x + 0.8, y],
      [x + 1.1, y + 0.6],
      [x - 1.1, y + 0.6],
    ],
  },
  ...range(0, n).map((i): A => ball(x - 0.6 + 0.4 * i, y + 1, 0.18)),
];

/** Grade 3. Concept lesson: division with a remainder — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s2',
  conceptId: 'g3-division-remainder',
  locale: 'en',
  grade: 3,
  plan: {
    title: 'Division with a Remainder',
    objectives: [
      'Divide a number with a remainder: 23 ÷ 5 = 4 remainder 3',
      'Explain why the remainder is always smaller than the divisor',
      'Check the answer with dividend = divisor × quotient + remainder',
      'Round the answer correctly in a word problem: up for boats, down for pieces',
      'Find the dividend from the quotient and the remainder',
    ],
    prerequisites: [
      'The times table',
      'Division with no remainder as the opposite of multiplication',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: sharing equally',
        goal: 'Review division as sharing equally and as the opposite of multiplication',
        keyPoints: ['12 ÷ 3 = 4, because 3 × 4 = 12'],
        exampleIdeas: ['35 ÷ 5 = 7'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'When the sweets don’t share out equally',
        goal: 'Show that not every number divides with no remainder',
        keyPoints: ['23 sweets, 5 children', '4 each, 3 left over'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Making groups of five',
        goal: 'Notice that the remainder goes 0, 1, 2, 3, 4 and then starts again',
        keyPoints: ['20 ÷ 5 = 4, 21 ÷ 5 = 4 r 1, …, 24 ÷ 5 = 4 r 4, 25 ÷ 5 = 5'],
        exampleIdeas: ['27 ÷ 4 = 6 remainder 3'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Definition and the remainder rule',
        goal: 'The words, the key equation and why the remainder is smaller than the divisor',
        keyPoints: [
          'Dividend, divisor, quotient, remainder',
          'Dividend = divisor × quotient + remainder',
          'Remainder < divisor',
        ],
        exampleIdeas: ['Dividing by 6 can’t leave a remainder of 6'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'A plan for dividing with a remainder',
        goal: 'Find the biggest multiple that fits using the table, and check',
        keyPoints: [
          '47 ÷ 6: 6 × 7 = 42 ≤ 47 < 48 = 6 × 8',
          'Quotient 7, remainder 5',
          '3 ÷ 5 = 0 remainder 3',
        ],
        exampleIdeas: ['58 ÷ 9 = 6 remainder 4'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Calculation → boats → ribbon → finding the dividend → days of the week',
        keyPoints: [
          '38 ÷ 7',
          '26 children, 4 per boat',
          '8 cm pieces from 50 cm of ribbon',
          '□ ÷ 7 = 4 r 5',
          'In 10 days',
        ],
        exampleIdeas: ['5 r 3', '7 boats', '6 pieces', '33', 'Thursday'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'A remainder that is too big, rounding the wrong way in a problem, forgetting the remainder when checking',
        keyPoints: ['23 ÷ 5 = 3 r 8 ✗', '26 children → 6 boats ✗', '5 × 4 = 20 ≠ 23, so “wrong” ✗'],
        exampleIdeas: ['29 ÷ 4'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the rules together',
        keyPoints: ['a = b × q + r', 'r < b', 'In a problem, the question tells us how to round'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Division means sharing equally. If we share $12$ apples equally between $3$ children, each one gets $4$: $12 \div 3 = 4$. Division is the opposite of multiplication: $12 \div 3 = 4$, because $3 \times 4 = 12$.`,
      steps: [
        {
          say: r`Hello, my friend! First let's remember: dividing means sharing equally. If we share twelve apples equally between three children, each one gets four. Twelve divided by three is four. Why? Because three times four is twelve. We find division facts using the times table.`,
          board: [
            { type: 'write', text: r`$12 \div 3 = 4$, because $3 \times 4 = 12$`, color: GREEN },
            ...range(0, 3).map((j): A => rect(-5.5 + 4 * j, -2, -2.5 + 4 * j, 2)),
            ...range(0, 3).flatMap((j) => [
              ball(-4.5 + 4 * j, 1),
              ball(-3.5 + 4 * j, 1),
              ball(-4.5 + 4 * j, -1),
              ball(-3.5 + 4 * j, -1),
            ]),
          ],
        },
        {
          say: r`In division, each number has its own name: the number we divide is the dividend, the number we divide by is the divisor, and the answer is the quotient. Twelve is the dividend, three is the divisor, and four is the quotient.`,
          board: [
            { type: 'write', text: r`$12$ — dividend, $\ 3$ — divisor, $\ 4$ — quotient` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Let's remember: what is thirty-five divided by five? Which number times five makes thirty-five?`,
          board: [{ type: 'write', text: r`$35 \div 5 = \ ?$`, color: RED }],
          check: {
            question: r`What is $35 \div 5$?`,
            choices: ['$7$', '$6$', '$40$', '$30$'],
            answerIndex: 0,
            explanation: r`$5 \times 7 = 35$, so $35 \div 5 = 7$. ($5 \times 6 = 30$; $40 = 35 + 5$ and $30 = 35 - 5$ — that's not dividing.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Mum wants to share $23$ sweets equally between $5$ children. How many does each child get?
\end{example}
If each child gets $4$, then $5 \times 4 = 20$ sweets are handed out and $3$ sweets are left over. There aren't enough sweets to give everyone $5$: $5 \times 5 = 25 > 23$. $23$ does not divide by $5$ without a remainder.`,
      steps: [
        {
          say: r`Mum wants to share twenty-three sweets equally between five children. We put one sweet on each plate, then one more… We've gone round four times — there are four sweets on every plate. But the three sweets that are left can't be shared equally between five!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$23$ sweets, $5$ children`, color: BLUE },
            ...plates(4, 3),
          ],
        },
        {
          say: r`So each child gets four, and three sweets are left over. If we wanted to give each child five, we'd need twenty-five — but we only have twenty-three. So not every number shares out equally. Today we'll learn this kind of division — division with a remainder.`,
          board: [
            { type: 'write', text: r`$4$ each, $\ 3$ left over`, color: GREEN },
            { type: 'write', text: r`$5 \times 5 = 25 > 23$ — not enough`, color: RED },
            { type: 'write', text: 'Division with a remainder', color: BLUE },
            { type: 'underline', color: BLUE },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's divide some numbers by $5$ and write down what is left over:
\begin{center}
\begin{tabular}{llll}
$20 \div 5 = 4$ & remainder $0$ & \qquad $23 \div 5 = 4$ & remainder $3$ \\
$21 \div 5 = 4$ & remainder $1$ & \qquad $24 \div 5 = 4$ & remainder $4$ \\
$22 \div 5 = 4$ & remainder $2$ & \qquad $25 \div 5 = 5$ & remainder $0$
\end{tabular}
\end{center}
The remainder goes $0, 1, 2, 3, 4$ and starts again — it never reaches $5$: if $5$ were left over, they would make one more full group.`,
      steps: [
        {
          say: r`Let's put the sweets into groups of five. On the board there are four full groups and three extra sweets. Now let's add one sweet at a time. With twenty-four — four groups and four extra. What about twenty-five? Now there are five extra — and they've become a new group! The remainder is zero again.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$23 = 5 \times 4 + 3$`, color: BLUE },
            ...range(0, 4).map((i): A => rect(-3.7, 4.6 - 1.5 * i, 2.5, 3.4 - 1.5 * i)),
            ...range(0, 4).flatMap((i) =>
              range(0, 5).map((j): A => ball(-3 + 1.2 * j, 4 - 1.5 * i)),
            ),
            ...range(0, 3).map((j): A => ball(-3 + 1.2 * j, -2)),
            { type: 'line', from: [-3.7, -2.8], to: [-0.1, -2.8], color: RED },
          ],
        },
        {
          say: r`Let's make a table: twenty — remainder zero, twenty-one — remainder one, twenty-two — two, twenty-three — three, twenty-four — four, twenty-five — zero again. Look: when we divide by five, the remainder goes zero, one, two, three, four, and starts again — it never reaches five.`,
          board: [
            { type: 'write', text: r`$20 \div 5 = 4$ (r $0$), $\ 21 \div 5 = 4$ (r $1$)` },
            { type: 'write', text: r`$22 \div 5 = 4$ (r $2$), $\ 23 \div 5 = 4$ (r $3$)` },
            { type: 'write', text: r`$24 \div 5 = 4$ (r $4$), $\ 25 \div 5 = 5$ (r $0$)` },
            { type: 'write', text: r`Remainder: $0, 1, 2, 3, 4$ — never $5$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now you try: divide twenty-seven by four. Find the biggest number in the four times table that isn't more than twenty-seven.`,
          board: [{ type: 'write', text: r`$27 \div 4 = \ ?$`, color: RED }],
          check: {
            question: r`What is $27 \div 4$?`,
            choices: [
              r`$6$ remainder $3$`,
              r`$7$ remainder $1$`,
              r`$6$ remainder $4$`,
              r`$5$ remainder $7$`,
            ],
            answerIndex: 0,
            explanation: r`$4 \times 6 = 24 \le 27 < 28 = 4 \times 7$: the quotient is $6$, the remainder is $27 - 24 = 3$. ($4 \times 7 = 28 > 27$; remainders of $4$ and $7$ are not smaller than the divisor.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
In $23 \div 5 = 4$ remainder $3$, $23$ is the \textbf{dividend}, $5$ is the \textbf{divisor}, $4$ is the \textbf{quotient}, and $3$ is the \textbf{remainder}.
\end{definition}
\begin{rule}
\[ \text{dividend} = \text{divisor} \times \text{quotient} + \text{remainder}, \qquad \text{remainder} < \text{divisor}. \]
\end{rule}
\textbf{Why is the remainder smaller than the divisor?} If the remainder were equal to the divisor or bigger, we could make one more full group from the things left over — so we wouldn't have finished dividing. For example, when we divide by $6$, the remainder can only be $0, 1, 2, 3, 4$ or $5$. If the remainder is $0$, the number divides exactly.`,
      steps: [
        {
          say: r`Now let's name the parts. Twenty-three divided by five is four, remainder three. Twenty-three is the dividend, five is the divisor, four is the quotient, and three is the remainder. We call it the remainder because it's what remains — the sharing didn't come out equal, and something was left over.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$23 \div 5 = 4$ remainder $3$`, color: BLUE },
            { type: 'write', text: r`$23$ — dividend, $\ 5$ — divisor` },
            { type: 'write', text: r`$4$ — quotient, $\ 3$ — remainder` },
          ],
        },
        {
          say: r`The most important equation: the dividend equals the divisor times the quotient plus the remainder. Five times four is twenty, plus three is twenty-three. In other words, the sweets on all the plates together with the ones left over are all the sweets we started with. We always use this equation to check.`,
          board: [
            {
              type: 'formula',
              latex: r`\text{dividend} = \text{divisor} \times \text{quotient} + \text{remainder}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$5 \times 4 + 3 = 23$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second rule: the remainder is always smaller than the divisor. Why? If five sweets were left over, we'd go round again and give everyone one more! That means we wouldn't have finished dividing. So when we divide by five, the remainder is at most four, and when we divide by six — at most five.`,
          board: [
            { type: 'write', text: 'Remainder < divisor', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\div 5$ → remainder $0, 1, 2, 3, 4$` },
            { type: 'write', text: r`$\div 6$ → remainder $0, 1, 2, 3, 4, 5$` },
          ],
        },
        {
          say: r`Let's check. We divided some number by six with a remainder. Which of these can't be the remainder?`,
          board: [{ type: 'write', text: r`$\dots \div 6 = \dots$ remainder $?$`, color: RED }],
          check: {
            question: r`When we divide by $6$, which number can't be the remainder?`,
            choices: ['$0$', '$3$', '$5$', '$6$'],
            answerIndex: 3,
            explanation: r`The remainder is smaller than the divisor: it can be $0, 1, 2, 3, 4, 5$. If $6$ were left over, they would make one more group — so the remainder can't be $6$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[A plan for dividing with a remainder: $a \div b$]
\begin{enumerate}
\item Use the times table to find the biggest multiple of $b$ that is not bigger than $a$.
\item The quotient is how many times $b$ goes into that multiple.
\item The remainder is what we get when we take that multiple away from $a$.
\item Check: remainder $< b$ and $b \times \text{quotient} + \text{remainder} = a$.
\end{enumerate}
\end{rule}
\begin{example}
$47 \div 6$.
\end{example}
\begin{solution}
$6 \times 7 = 42 \le 47$, $\ 6 \times 8 = 48 > 47$. The quotient is $7$, the remainder is $47 - 42 = 5 < 6$. Check: $6 \times 7 + 5 = 47$.
\end{solution}
If the dividend is smaller than the divisor, the quotient is $0$: $\ 3 \div 5 = 0$ remainder $3$.`,
      steps: [
        {
          say: r`Now a plan. Let's divide forty-seven by six. Step one: in the six times table, we find the biggest number that isn't more than forty-seven. Six times seven is forty-two, six times eight is forty-eight — that's too many. So it's forty-two. The quotient is seven. The remainder is forty-seven minus forty-two, which is five. Let's check: five is smaller than six, and six times seven plus five is forty-seven.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$47 \div 6$`, color: BLUE },
            { type: 'write', text: r`$6 \times 7 = 42 \le 47$, $\quad 6 \times 8 = 48 > 47$` },
            { type: 'write', text: r`Quotient $7$, remainder $47 - 42 = 5$`, color: GREEN },
            { type: 'write', text: r`Check: $5 < 6$, $\ 6 \times 7 + 5 = 47$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Here's another interesting case: what if we divide three by five? We can't even give one each of three sweets to five children. Nobody gets any — the quotient is zero, and all three sweets are left over — the remainder is three. Check: five times zero plus three is three.`,
          board: [
            { type: 'write', text: r`$3 \div 5 = 0$ remainder $3$`, color: BLUE },
            { type: 'write', text: r`$5 \times 0 + 3 = 3$ ✓` },
          ],
        },
        {
          say: r`Now you follow the plan: divide fifty-eight by nine. Remember the nine times table.`,
          board: [{ type: 'write', text: r`$58 \div 9 = \ ?$`, color: RED }],
          check: {
            question: r`What is $58 \div 9$?`,
            choices: [
              r`$6$ remainder $4$`,
              r`$5$ remainder $13$`,
              r`$6$ remainder $3$`,
              r`$7$ remainder $1$`,
            ],
            answerIndex: 0,
            explanation: r`$9 \times 6 = 54 \le 58 < 63 = 9 \times 7$: the quotient is $6$, the remainder is $4$; check: $9 \times 6 + 4 = 58$. ($13 > 9$ — the remainder is too big; $9 \times 6 + 3 = 57$; $9 \times 7 + 1 = 64$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$38 \div 7$.
\end{example}
\begin{solution}
$7 \times 5 = 35 \le 38 < 42$: $\ 38 \div 7 = 5$ remainder $3$.
\end{solution}
\begin{example}
$26$ children came to go boating on the lake. Each boat holds $4$ people. What is the smallest number of boats needed so that every child can go?
\end{example}
\begin{solution}
$26 \div 4 = 6$ remainder $2$. $6$ boats are full, and the other $2$ children need one more boat: $7$ boats.
\end{solution}
\begin{example}
Pieces $8$ cm long were cut from $50$ cm of ribbon. How many pieces were there?
\end{example}
\begin{solution}
$50 \div 8 = 6$ remainder $2$. We can't cut an $8$ cm piece from $2$ cm of ribbon: $6$ pieces.
\end{solution}
\begin{example}
Which number gives a quotient of $4$ and a remainder of $5$ when divided by $7$?
\end{example}
\begin{solution}
$7 \times 4 + 5 = 33$.
\end{solution}
\begin{example}
Today is Monday. What day of the week will it be in $10$ days?
\end{example}
\begin{solution}
A week has $7$ days: $10 \div 7 = 1$ remainder $3$. After one full week it's Monday again, and then $3$ more days: Tuesday, Wednesday, Thursday. Answer: Thursday.
\end{solution}`,
      steps: [
        {
          say: r`Let's move on to examples. The first one: thirty-eight divided by seven. Seven times five is thirty-five, seven times six is forty-two — that's too many. The quotient is five, and the remainder is thirty-eight minus thirty-five, which is three. Three is smaller than seven — everything is fine.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $38 \div 7 = 5$ remainder $3$`, color: GREEN },
            { type: 'write', text: r`$7 \times 5 + 3 = 38$ ✓` },
          ],
        },
        {
          say: r`The second one: twenty-six children came to the lake, and each boat holds four people. What's the smallest number of boats so that every child can go boating? Divide — and don't leave the remainder children standing on the shore!`,
          board: [
            { type: 'write', text: r`2) $26$ children, $4$ per boat`, color: BLUE },
            ...boat(-5.4, 1, 4),
            ...boat(-1.8, 1, 4),
            ...boat(1.8, 1, 4),
            ...boat(5.4, 1, 4),
            ...boat(-3.6, -3, 4),
            ...boat(0, -3, 4),
            ...boat(3.6, -3, 2),
          ],
          check: {
            question: 'What is the smallest number of boats needed?',
            choices: ['$7$', '$6$', '$2$', '$8$'],
            answerIndex: 0,
            explanation: r`$26 \div 4 = 6$ remainder $2$: $6$ boats are full, and the other $2$ children need a seventh boat. (With $6$ boats, $2$ children stay on the shore; $2$ is the remainder; $8$ is one too many.)`,
          },
        },
        {
          say: r`The third one: we cut pieces eight centimetres long from fifty centimetres of ribbon. How many pieces do we get? This time, what do we do with the remainder — can it be a piece too?`,
          board: [
            { type: 'write', text: r`3) $50$ cm of ribbon, pieces of $8$ cm`, color: BLUE },
            { type: 'line', from: [-7.5, 0], to: [7.5, 0], color: BLUE },
            ...range(1, 7).map(
              (k): A => ({
                type: 'line',
                from: [-7.5 + 2.4 * k, 0.6],
                to: [-7.5 + 2.4 * k, -0.6],
                color: RED,
              }),
            ),
            { type: 'point', at: [6.2, -1.5], label: '2 cm' },
          ],
          check: {
            question: 'How many $8$ cm pieces do we get?',
            choices: ['$6$', '$7$', '$2$', '$42$'],
            answerIndex: 0,
            explanation: r`$50 \div 8 = 6$ remainder $2$. We can't get an $8$ cm piece from the $2$ cm that's left, so the answer is $6$. ($7$ pieces would need $56$ cm; $2$ is the remainder; $42 = 50 - 8$.)`,
          },
        },
        {
          say: r`The fourth one is a reverse problem. Someone divided a number by seven and got a quotient of four and a remainder of five. Which number was divided? Remember the key equation!`,
          board: [
            { type: 'write', text: r`4) $\square \div 7 = 4$ remainder $5$`, color: BLUE },
            { type: 'write', text: r`$\square = 7 \times 4 + 5$` },
          ],
          check: {
            question: 'Which number was divided?',
            choices: ['$33$', '$28$', '$16$', '$39$'],
            answerIndex: 0,
            explanation: r`$7 \times 4 + 5 = 28 + 5 = 33$; check: $33 \div 7 = 4$ remainder $5$. ($28$ — the remainder was forgotten; $16 = 7 + 4 + 5$; $39 = 7 \times 5 + 4$ — the quotient and remainder were swapped.)`,
          },
        },
        {
          say: r`And a fun problem. Today is Monday. What day of the week will it be in ten days? There are seven days in a week: after seven days it's Monday again. Divide ten by seven with a remainder, and count on the remaining days.`,
          board: [
            { type: 'write', text: r`5) Today is Monday — in $10$ days?`, color: BLUE },
            { type: 'write', text: r`$10 \div 7 = 1$ remainder $3$` },
          ],
          check: {
            question: 'What day of the week will it be in 10 days?',
            choices: ['Thursday', 'Wednesday', 'Friday', 'Monday'],
            answerIndex: 0,
            explanation: r`After one week ($7$ days) it's Monday again; the other $3$ days: Tuesday, Wednesday, Thursday. (Wednesday — only $2$ days were counted; Friday — $4$ days; Monday — the remainder was forgotten.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
A remainder bigger than the divisor: “$23 \div 5 = 3$ remainder $8$” is \emph{wrong}, because $8 > 5$: the eight left over make one more group. Correct: $4$ remainder $3$.
\end{remark}
\begin{remark}[Mistake 2]
Rounding the wrong way in a problem: $26$ children, $4$ per boat — “$6$ boats” is \emph{wrong}, $2$ children stay on the shore. Think about the question: if everyone must fit, we add one more; if it asks “how many whole pieces”, we drop the remainder.
\end{remark}
\begin{remark}[Mistake 3]
Forgetting the remainder when checking: “$5 \times 4 = 20$, $20 \ne 23$, so it's wrong” is the \emph{wrong} conclusion. We must add the remainder: $5 \times 4 + 3 = 23$.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first: a remainder that's too big: twenty-three divided by five is three, remainder eight. But eight is bigger than five! We could share out one more sweet each from the eight left over. The second: forgetting the remainder when checking. Some people say: five times four is twenty, not twenty-three, so it's wrong. No — we need to add the remainder: twenty plus three is twenty-three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$23 \div 5 = 3$ remainder $8$ ✗ $\quad 8 > 5$`, color: RED },
            { type: 'write', text: r`Correct: $4$ remainder $3$`, color: GREEN },
            {
              type: 'write',
              text: r`Check: $5 \times 4 + 3 = 23$ — add the remainder!`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The third mistake: dropping the remainder in a problem without thinking. If we say six boats for twenty-six children, two children are left crying on the shore! Always look at the question. If everyone must fit, we add one more. If it asks “how many whole pieces”, we drop the remainder, just like with the ribbon.`,
          board: [
            { type: 'write', text: r`$26$ children → $6$ boats ✗`, color: RED },
            { type: 'write', text: r`Everyone must fit → $6 + 1 = 7$ ✓`, color: GREEN },
            { type: 'write', text: 'Whole pieces → drop the remainder', color: BLUE },
          ],
        },
        {
          say: r`You be the judge. Someone divided twenty-nine by four. Which of these four answers is correct? Check with both rules: is the remainder smaller, and does the equation work?`,
          board: [{ type: 'write', text: r`$29 \div 4$ — which answer is correct?`, color: RED }],
          check: {
            question: r`Which answer to $29 \div 4$ is correct?`,
            choices: [
              r`$7$ remainder $1$`,
              r`$6$ remainder $5$`,
              r`$7$ remainder $3$`,
              r`$8$ remainder $3$`,
            ],
            answerIndex: 0,
            explanation: r`$4 \times 7 + 1 = 29$ and $1 < 4$ ✓. $6$ remainder $5$: $5 > 4$ — the remainder is too big. $4 \times 7 + 3 = 31 \ne 29$; $\ 4 \times 8 + 3 = 35 \ne 29$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $a \div b = q$ remainder $r$ $\iff a = b \times q + r$, where $r < b$.
\item To find the quotient: the biggest multiple of $b$ that is not more than $a$.
\item Check: is the remainder smaller than the divisor, and does the equation work?
\item In a problem, look at the question: if everyone must fit, add one; for whole pieces, drop the remainder.
\end{itemize}
\textbf{Coming next:} dividing a two-digit number by a one-digit number; later — divisibility rules.`,
      steps: [
        {
          say: r`Let's sum up. When we divide with a remainder, we find the biggest multiple of the divisor that isn't more than the dividend. The dividend equals the divisor times the quotient plus the remainder. The remainder is always smaller than the divisor. And in a problem, the question tells us what to do with the remainder.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`\text{dividend} = \text{divisor} \times \text{quotient} + \text{remainder}`,
            },
            { type: 'write', text: 'Remainder < divisor', color: RED },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: 'In a problem — the question tells us how to round',
              color: GREEN,
            },
          ],
        },
        {
          say: r`We meet division with a remainder every day: fitting people onto buses, sharing money, counting the days of the week. In the next lessons we'll learn to divide bigger numbers — and that relies on this same plan. Well done!`,
          board: [{ type: 'write', text: 'Next: dividing two-digit numbers', color: GRAY }],
        },
      ],
    },
  ],
};
