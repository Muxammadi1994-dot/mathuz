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
/** a paper strip from x1 to x2 (bottom at y, height h) cut into n equal parts */
const strip = (y: number, n: number, x1 = -6, x2 = 6, h = 1.2): A[] => [
  rect(x1, y, x2, y + h),
  ...range(1, n).map((k): A => {
    const x = x1 + ((x2 - x1) * k) / n;
    return { type: 'line', from: [x, y], to: [x, y + h] };
  }),
];
/** marks a piece as "taken": a green cross over the cell */
const mark = (x1: number, y1: number, x2: number, y2: number): A[] => [
  { type: 'line', from: [x1 + 0.15, y1 + 0.15], to: [x2 - 0.15, y2 - 0.15], color: GREEN },
  { type: 'line', from: [x1 + 0.15, y2 - 0.15], to: [x2 - 0.15, y1 + 0.15], color: GREEN },
];
/** a chocolate bar rows × cols (cell 1.5), top-left at (x, y); the first `taken` cells (row by row) are marked */
const bar = (rows: number, cols: number, taken: number, x = -3, y = 1.5): A[] => [
  rect(x, y, x + 1.5 * cols, y - 1.5 * rows),
  ...range(1, cols).map(
    (c): A => ({ type: 'line', from: [x + 1.5 * c, y], to: [x + 1.5 * c, y - 1.5 * rows] }),
  ),
  ...range(1, rows).map(
    (k): A => ({ type: 'line', from: [x, y - 1.5 * k], to: [x + 1.5 * cols, y - 1.5 * k] }),
  ),
  ...range(0, taken).flatMap((k) => {
    const cx = x + 1.5 * (k % cols);
    const cy = y - 1.5 * Math.floor(k / cols);
    return mark(cx, cy - 1.5, cx + 1.5, cy);
  }),
];
const ball = (x: number, y: number): A => ({ type: 'circle', center: [x, y], r: 0.35 });

/** Grade 3. Concept lesson: equal shares and the idea of a fraction — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s3',
  conceptId: 'g3-fraction-intro',
  locale: 'en',
  grade: 3,
  plan: {
    title: 'Equal Shares and Fractions',
    objectives: [
      'Explain that a share is one of the equal parts of a whole; tell equal and unequal parts apart',
      'Show a half, a quarter and a third in a picture and write them as 1/2, 1/4, 1/3',
      'Say what the numerator and the denominator mean in a fraction like 3/4',
      'Compare shares of the same whole: 1/3 > 1/5',
      'Find a fraction of a number: 3/4 of 12 is 9',
    ],
    prerequisites: ['Sharing equally', 'The times table', 'Division with no remainder'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: sharing equally and “half”',
        goal: 'Review sharing equally and the everyday word “half”',
        keyPoints: ['12 sweets for 2 children — 6 each', 'Half a loaf, half an hour'],
        exampleIdeas: ['12 ÷ 2 = 6'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'One pie — four people',
        goal: 'Show that we need new numbers when we split a whole',
        keyPoints: ['1 pie, 4 people — nobody gets a whole pie'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Folding paper',
        goal: 'Discover that the more parts there are, the smaller each part is, and that the parts must be equal',
        keyPoints: ['1 → 2 → 4 → 8 parts', 'More parts — smaller parts', 'Not equal — not a half'],
        exampleIdeas: ['A chocolate bar in 6 equal pieces — 1/6'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Definition: share, numerator, denominator',
        goal: 'What a share and a fraction are, and how we write them',
        keyPoints: [
          'A share is one of the equal parts of a whole: 1/4',
          'Denominator — how many equal parts the whole is split into',
          'Numerator — how many parts are taken',
          '4/4 = 1 whole',
        ],
        exampleIdeas: ['3/8 of a cake'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Finding a fraction of a number and comparing',
        goal: 'Divide by the denominator, multiply by the numerator; compare shares',
        keyPoints: ['1/4 of 12: 12 ÷ 4 = 3', '3/4 of 12: 3 × 3 = 9', '1/3 > 1/5', '2/5 < 4/5'],
        exampleIdeas: ['1/3 of 15 = 5'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Comparing → a class → a road → the whole from a part → putting in order',
        keyPoints: [
          '1/2 and 1/4 of a pizza',
          '1/6 of 24 pupils',
          '3/4 of 20 km',
          '1/5 is 3 cm',
          '1/2, 1/8, 1/4',
        ],
        exampleIdeas: ['1/2', '4', '15 km', '15 cm', '1/8'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Unequal parts, thinking a bigger denominator means a bigger fraction, swapping the numerator and denominator',
        keyPoints: [
          'An unequal part — “a half” ✗',
          '1/8 > 1/4 ✗',
          '3 parts out of 8 — 8/3 ✗',
          '1/4 of 12 = 48 ✗',
        ],
        exampleIdeas: ['The correct comparison'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: [
          'A share is an equal part',
          'Denominator — how many parts, numerator — how many are taken',
          'Divide, then multiply',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Let's remember sharing equally: if we share $12$ sweets equally between $2$ children, each gets $12 \div 2 = 6$. In everyday life we often use the word “half”: half a loaf, half an hour, half a glass of water. A half is one part when we split a whole into two \emph{equal} parts.`,
      steps: [
        {
          say: r`Hello, my friend! Today some new members are joining the family of numbers — fractions. First, let's remember: if we share twelve sweets equally between two children, how many does each one get? Six each. Twelve divided by two is six.`,
          board: [
            { type: 'write', text: r`$12 \div 2 = 6$`, color: GREEN },
            rect(-6.5, -2.5, -0.5, 2.5),
            rect(0.5, -2.5, 6.5, 2.5),
            ...range(0, 6).map((k): A => ball(-5.3 + 1.6 * (k % 3), 1.2 - 2.2 * Math.floor(k / 3))),
            ...range(0, 6).map((k): A => ball(1.7 + 1.6 * (k % 3), 1.2 - 2.2 * Math.floor(k / 3))),
          ],
        },
        {
          say: r`You know the word “half” too: half a loaf, half an hour. If your mum breaks a loaf of bread in the middle into two equal pieces, each one is half a loaf. The important word is equal. If one piece is big and the other is small, they are not halves.`,
          board: [
            { type: 'write', text: 'A half — one of 2 EQUAL parts', color: BLUE },
            { type: 'underline', color: BLUE },
            { type: 'circle', center: [0, 0], r: 3.5 },
            { type: 'line', from: [0, 3.5], to: [0, -3.5], color: RED },
          ],
        },
        {
          say: r`Let's remember: if we share twelve sweets equally between four children, how many does each one get?`,
          board: [{ type: 'write', text: r`$12 \div 4 = \ ?$`, color: RED }],
          check: {
            question: r`If we share $12$ sweets equally between $4$ children, how many does each one get?`,
            choices: ['$3$', '$4$', '$8$', '$48$'],
            answerIndex: 0,
            explanation: r`$12 \div 4 = 3$, because $4 \times 3 = 12$. ($4 \times 4 = 16$; $8 = 12 - 4$; $48 = 12 \times 4$ — the numbers were multiplied.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Grandma baked one pie. $4$ people want to share it equally. How much pie does each person get?
\end{example}
Nobody gets a whole pie — there is one pie and four people. To write the answer we need new numbers: \textbf{fractions}.`,
      steps: [
        {
          say: r`Grandma baked one big pie. Four people are sitting round the table. How much pie does each person get? One whole pie isn't enough for four people! One divided by four — we can't write that with the numbers we know.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1$ pie, $4$ people`, color: BLUE },
            { type: 'write', text: r`$1 \div 4 = \ ?$`, color: RED },
            { type: 'circle', center: [0, 0], r: 3.5 },
          ],
        },
        {
          say: r`Grandma cut the pie into four equal pieces with a knife. Everyone got one piece. What number do we use to write this piece? Today we'll learn about numbers like this — fractions. We need them in baking, in telling the time and with money.`,
          board: [
            { type: 'write', text: 'We need fractions!', color: RED },
            { type: 'underline', color: RED },
            { type: 'circle', center: [0, 0], r: 3.5 },
            { type: 'line', from: [-3.5, 0], to: [3.5, 0] },
            { type: 'line', from: [0, -3.5], to: [0, 3.5] },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`We fold paper strips that are all the same: the first into $2$ equal parts, the second into $4$, the third into $8$. One part is then $\frac{1}{2}$ (a half), $\frac{1}{4}$ (a quarter) and $\frac{1}{8}$ (an eighth).

The more parts there are, the smaller one part is: $\frac{1}{2} > \frac{1}{4} > \frac{1}{8}$.

\textbf{Important:} the parts must be equal. If we cut a strip into two unequal parts, neither of them is a half.`,
      steps: [
        {
          say: r`Let's fold some paper strips. The first one is whole. We fold the second one in the middle — two equal parts, each one is a half. We fold the third one once more — four parts, each one is a quarter. And the fourth one once more — eight parts. Look: the more parts there are, the smaller each part gets!`,
          board: [
            { type: 'newPage' },
            ...strip(4.5, 1),
            ...strip(2, 2),
            ...strip(-0.5, 4),
            ...strip(-3, 8),
            { type: 'point', at: [-7.8, 5], label: '1' },
            { type: 'point', at: [-7.8, 2.5], label: '1/2' },
            { type: 'point', at: [-7.8, 0], label: '1/4' },
            { type: 'point', at: [-7.8, -2.5], label: '1/8' },
            { type: 'write', text: 'More parts — smaller parts', color: RED },
          ],
        },
        {
          say: r`Now look at this strip: it was cut into two parts, but one part is big and the other is small. These are not halves! To call them shares, the parts must be equal. If you tell your friend “I'll give you half” and then give them the small piece, they'll be upset!`,
          board: [
            { type: 'write', text: 'Not equal — not a half!', color: RED },
            ...strip(1, 1),
            { type: 'line', from: [-2, 1], to: [-2, 2.2], color: RED },
            ...strip(-2, 2),
            { type: 'point', at: [6.3, 1.2], label: '✗' },
            { type: 'point', at: [6.3, -1.8], label: '✓' },
          ],
        },
        {
          say: r`Now you tell me. A chocolate bar is split into six equal pieces. What share of the whole bar is one piece?`,
          board: [
            { type: 'write', text: 'A chocolate bar in 6 equal pieces', color: RED },
            ...bar(2, 3, 1),
          ],
          check: {
            question: 'What share of the whole bar is one piece?',
            choices: [r`$\frac{1}{6}$`, '$6$', r`$\frac{1}{5}$`, r`$\frac{5}{6}$`],
            answerIndex: 0,
            explanation: r`The whole is split into $6$ equal pieces, so one piece is $\frac{1}{6}$ (one sixth). $6$ is the number of pieces; $\frac{1}{5}$ — if it were split into five; $\frac{5}{6}$ — the other pieces.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
If we split a whole into several \textbf{equal} parts, each part is a \textbf{share}. When a whole is split into $4$ equal parts, one part is written as $\frac{1}{4}$ and read as “one quarter”.
\end{definition}
\begin{definition}
A number like $\frac{3}{4}$ is called a \textbf{fraction}. The number below the line is the \textbf{denominator}: it shows how many equal parts the whole is split into. The number above the line is the \textbf{numerator}: it shows how many of those parts are taken.
\end{definition}
$\frac{1}{2}$ is a half, $\ \frac{1}{4}$ is a quarter. If we take all the parts, we get the whole: $\frac{4}{4} = 1$.`,
      steps: [
        {
          say: r`Now let's say it exactly. If we split a whole into equal parts, each part is a share. We split the pie into four equal pieces, so one piece is one quarter. We write it like this: one at the top, a line, four at the bottom.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A share — an equal part of a whole', color: BLUE },
            { type: 'formula', latex: r`\frac{1}{4} \ \text{— one quarter}` },
            { type: 'box', color: RED },
            ...bar(1, 4, 1, -3, 1),
          ],
        },
        {
          say: r`What if we take three of the four pieces? Three quarters. The number at the bottom is the denominator: it tells us how many equal parts the whole is split into. The number at the top is the numerator: it tells us how many parts are taken. If we take all four pieces — four quarters, that's the whole pie.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{3}{4} \quad \begin{array}{l} \leftarrow \text{numerator: how many are taken} \\ \leftarrow \text{denominator: how many parts} \end{array}`,
            },
            { type: 'formula', latex: r`\frac{4}{4} = 1 \ \text{whole}` },
            ...bar(1, 4, 3, -3, 1),
          ],
        },
        {
          say: r`A quick reminder: a half is one out of two, and a quarter is one out of four. The parts must always be equal. If they're not equal, it isn't a share.`,
          board: [
            {
              type: 'write',
              text: r`A half $= \frac{1}{2}$, $\quad$ a quarter $= \frac{1}{4}$`,
              color: GREEN,
            },
            { type: 'write', text: 'The parts are always EQUAL', color: RED },
          ],
        },
        {
          say: r`Let's check. A rectangular cake was cut into eight equal pieces. The guests ate three pieces — they're marked. What part of the cake was eaten?`,
          board: [{ type: 'write', text: 'Cake: 8 pieces, 3 eaten', color: RED }, ...bar(2, 4, 3)],
          check: {
            question: 'What part of the cake was eaten?',
            choices: [r`$\frac{3}{8}$`, r`$\frac{8}{3}$`, r`$\frac{3}{5}$`, r`$\frac{5}{8}$`],
            answerIndex: 0,
            explanation: r`The denominator is all the pieces ($8$), the numerator is the pieces eaten ($3$): $\frac{3}{8}$. ($\frac{8}{3}$ — the numerator and denominator are swapped; $\frac{5}{8}$ — the part that's left; $\frac{3}{5}$ — the pieces left were written as the denominator.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[Finding a fraction of a number]
$\frac{1}{4}$ of $12$: $\ 12 \div 4 = 3$. $\quad \frac{3}{4}$ of $12$: $\ 12 \div 4 \times 3 = 3 \times 3 = 9$.

First we \emph{divide by the denominator} (how much one part is), then we \emph{multiply by the numerator} (how many parts are taken).
\end{rule}
\begin{rule}[Comparing]
Shares of the same whole: a bigger denominator means a smaller part: $\frac{1}{3} > \frac{1}{5}$. If the denominators are the same, the fraction with the bigger numerator is bigger: $\frac{2}{5} < \frac{4}{5}$.
\end{rule}`,
      steps: [
        {
          say: r`Now let's find a fraction of a number. What is one quarter of twelve sweets? We share the sweets into four equal groups — three in each group. Twelve divided by four is three. And three quarters? Three groups: three times three is nine. The rule: first we divide by the denominator, then we multiply by the numerator.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{1}{4}$ of $12$: $12 \div 4 = 3$`, color: BLUE },
            {
              type: 'write',
              text: r`$\frac{3}{4}$ of $12$: $3 \times 3 = 9$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: 'Divide by the denominator, multiply by the numerator',
              color: RED,
            },
            { type: 'box', color: RED },
            ...range(0, 4).map((j): A => rect(-7 + 3.6 * j, -1, -4.4 + 3.6 * j, 1)),
            ...range(0, 4).flatMap((j) =>
              range(0, 3).map((i): A => ball(-6.5 + 3.6 * j + 0.8 * i, 0)),
            ),
            ...range(0, 3).flatMap((j) => mark(-7 + 3.6 * j, -1, -4.4 + 3.6 * j, 1)),
          ],
        },
        {
          say: r`Comparing shares. Which is bigger: one third of a pizza or one fifth of the same pizza? When we split it into five, there are more pieces, so each piece is smaller. One third is bigger! If the denominators are the same, it's easy: four fifths is bigger than two fifths, because the pieces are the same size, and four pieces are more than two.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{1}{3} > \frac{1}{5}$ — bigger denominator, smaller part`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\frac{2}{5} < \frac{4}{5}$ — the parts are the same size`,
              color: BLUE,
            },
            ...strip(1.5, 3, -6, 6),
            ...strip(-1.5, 5, -6, 6),
            ...mark(-6, 1.5, -2, 2.7),
            ...mark(-6, -1.5, -3.6, -0.3),
          ],
        },
        {
          say: r`Now you: how many pencils is one third of fifteen pencils?`,
          board: [{ type: 'write', text: r`$\frac{1}{3}$ of $15 = \ ?$`, color: RED }],
          check: {
            question: r`What is $\frac{1}{3}$ of $15$?`,
            choices: ['$5$', '$45$', '$3$', '$12$'],
            answerIndex: 0,
            explanation: r`We divide by the denominator: $15 \div 3 = 5$. ($45 = 15 \times 3$ — the numbers were multiplied; $3$ is the denominator; $12 = 15 - 3$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Which is bigger: $\frac{1}{2}$ of a pizza or $\frac{1}{4}$ of the same pizza?
\end{example}
\begin{solution}
$\frac{1}{2} > \frac{1}{4}$: when we split it into two, the part is bigger.
\end{solution}
\begin{example}
There are $24$ pupils in a class. $\frac{1}{6}$ of them get top marks. How many pupils get top marks?
\end{example}
\begin{solution}
$24 \div 6 = 4$ pupils.
\end{solution}
\begin{example}
A road is $20$ km long. Some hikers have walked $\frac{3}{4}$ of it. How many kilometres have they walked?
\end{example}
\begin{solution}
$20 \div 4 = 5$ km — one quarter; $\ 5 \times 3 = 15$ km.
\end{solution}
\begin{example}
$\frac{1}{5}$ of a ribbon is $3$ cm. How many centimetres long is the whole ribbon?
\end{example}
\begin{solution}
The whole ribbon is $5$ such parts: $3 \times 5 = 15$ cm.
\end{solution}
\begin{example}
Find the smallest of the shares $\frac{1}{2}$, $\frac{1}{8}$, $\frac{1}{4}$.
\end{example}
\begin{solution}
The biggest denominator gives the smallest part: $\frac{1}{8}$.
\end{solution}`,
      steps: [
        {
          say: r`Now some examples. The first one: Akmal took half of a pizza, and Laylo took one quarter of the same pizza. Whose piece is bigger? Look at the picture and answer.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\frac{1}{2}$ or $\frac{1}{4}$?`, color: BLUE },
            { type: 'circle', center: [-4, 0], r: 3 },
            { type: 'line', from: [-4, 3], to: [-4, -3] },
            { type: 'circle', center: [4, 0], r: 3 },
            { type: 'line', from: [1, 0], to: [7, 0] },
            { type: 'line', from: [4, 3], to: [4, -3] },
          ],
          check: {
            question: 'Whose piece is bigger?',
            choices: [
              r`Akmal's, $\frac{1}{2}$`,
              r`Laylo's, $\frac{1}{4}$`,
              'They are equal',
              'We can’t tell',
            ],
            answerIndex: 0,
            explanation: r`It's the same pizza: when we split it into two, the piece is bigger, $\frac{1}{2} > \frac{1}{4}$. Four is a bigger number, but here it means there are more pieces — so each one is smaller.`,
          },
        },
        {
          say: r`The second one: there are twenty-four pupils in a class, and one sixth of them get top marks. How many pupils get top marks?`,
          board: [{ type: 'write', text: r`2) $\frac{1}{6}$ of $24$`, color: BLUE }],
          check: {
            question: 'How many pupils get top marks?',
            choices: ['$4$', '$6$', '$18$', '$144$'],
            answerIndex: 0,
            explanation: r`$24 \div 6 = 4$. ($6$ is the denominator; $18 = 24 - 6$; $144 = 24 \times 6$ — the numbers were multiplied.)`,
          },
        },
        {
          say: r`The third one: a road is twenty kilometres long. Some hikers have walked three quarters of it. How far have they walked? Remember the rule: first divide, then multiply.`,
          board: [
            { type: 'write', text: r`3) $\frac{3}{4}$ of $20$ km`, color: BLUE },
            ...strip(-1, 4, -6, 6),
            ...mark(-6, -1, -3, 0.2),
            ...mark(-3, -1, 0, 0.2),
            ...mark(0, -1, 3, 0.2),
          ],
          check: {
            question: 'How many kilometres have the hikers walked?',
            choices: ['$15$ km', '$5$ km', '$80$ km', '$17$ km'],
            answerIndex: 0,
            explanation: r`$20 \div 4 = 5$ km is one quarter, $5 \times 3 = 15$ km. ($5$ km — only $\frac{1}{4}$ of it; $80 = 20 \times 4$; $17 = 20 - 3$.)`,
          },
        },
        {
          say: r`The fourth one is a reverse problem. One fifth of a ribbon is three centimetres. How many centimetres long is the whole ribbon? Think: how many parts like this are there in the whole ribbon?`,
          board: [
            {
              type: 'write',
              text: r`4) $\frac{1}{5}$ of it $= 3$ cm, the whole $= \ ?$`,
              color: BLUE,
            },
            ...strip(-1, 5, -6, 6),
            { type: 'point', at: [-5.2, 0.8], label: '3 cm' },
          ],
          check: {
            question: 'How many centimetres long is the whole ribbon?',
            choices: ['$15$ cm', '$8$ cm', '$2$ cm', r`$\frac{3}{5}$ cm`],
            answerIndex: 0,
            explanation: r`The whole is $5$ equal parts, each $3$ cm: $3 \times 5 = 15$ cm. ($8 = 3 + 5$, $\ 2 = 5 - 3$ — these don't make sense here; $\frac{3}{5}$ — a share and a number were mixed up.)`,
          },
        },
        {
          say: r`The fifth one: one half, one eighth and one quarter. Which one is the smallest? Remember the paper strips.`,
          board: [
            {
              type: 'write',
              text: r`5) $\frac{1}{2}, \ \frac{1}{8}, \ \frac{1}{4}$ — the smallest?`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Find the smallest share.',
            choices: [r`$\frac{1}{8}$`, r`$\frac{1}{2}$`, r`$\frac{1}{4}$`, 'They are all equal'],
            answerIndex: 0,
            explanation: r`The numerators are the same, and the biggest denominator gives the smallest part: $\frac{1}{8} < \frac{1}{4} < \frac{1}{2}$. Having equal numerators doesn't make the shares equal.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Calling unequal parts shares: a big piece and a small piece are not “halves”. A share is only an \emph{equal} part.
\end{remark}
\begin{remark}[Mistake 2]
“A bigger denominator means a bigger fraction”: “$\frac{1}{8} > \frac{1}{4}$, because $8 > 4$” is \emph{wrong}. If there are more parts, each one is smaller: $\frac{1}{8} < \frac{1}{4}$.
\end{remark}
\begin{remark}[Mistake 3]
Swapping the numerator and the denominator: $3$ parts out of $8$ — “$\frac{8}{3}$” is \emph{wrong}, the right answer is $\frac{3}{8}$. All the parts go at the bottom.
\end{remark}
\begin{remark}[Mistake 4]
Multiplying when finding a fraction: “$\frac{1}{4}$ of $12 = 48$” is \emph{wrong}. A part is smaller than the whole! $12 \div 4 = 3$.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first: calling unequal parts shares. The second: thinking “eight is bigger than four, so one eighth is bigger than one quarter”. No! If we split a pizza into eight, the pieces are small. The third: swapping the numerator and the denominator: three pieces out of eight is three eighths — the denominator is always the total number of parts.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{1}{8} > \frac{1}{4}$ ✗ $\quad \frac{1}{8} < \frac{1}{4}$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$3$ parts out of $8 = \frac{8}{3}$ ✗ $\quad \frac{3}{8}$ ✓`,
              color: RED,
            },
            ...strip(1.5, 4, -6, 6),
            ...strip(-1.5, 8, -6, 6),
            ...mark(-6, 1.5, -3, 2.7),
            ...mark(-6, -1.5, -4.5, -0.3),
          ],
        },
        {
          say: r`The fourth mistake: multiplying when finding a fraction of a number. One quarter of twelve is not forty-eight! A part is never bigger than the whole — that's an easy check. We divide twelve by four: three.`,
          board: [
            { type: 'write', text: r`$\frac{1}{4}$ of $12 = 48$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$12 \div 4 = 3$ ✓ — a part is smaller than the whole`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`You be the judge. Some children said four different things. Which one is true? Don't rush — think about each one.`,
          board: [{ type: 'write', text: 'Which one is true?', color: RED }],
          check: {
            question: 'Which one is true?',
            choices: [
              r`$\frac{1}{8} > \frac{1}{4}$`,
              r`$\frac{1}{4}$ of $12$ is $48$`,
              r`$\frac{1}{3} > \frac{1}{6}$`,
              r`$1$ part out of $4 = \frac{4}{1}$`,
            ],
            answerIndex: 2,
            explanation: r`When we split into three, the parts are bigger than when we split into six: $\frac{1}{3} > \frac{1}{6}$ ✓. The others: $\frac{1}{8} < \frac{1}{4}$; $12 \div 4 = 3$; one part out of four is $\frac{1}{4}$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item A share is one of the \emph{equal} parts of a whole: $\frac{1}{2}$ (a half), $\frac{1}{4}$ (a quarter).
\item In the fraction $\frac{3}{4}$, the denominator ($4$) is how many equal parts the whole is split into, and the numerator ($3$) is how many are taken.
\item For the same whole: a bigger denominator means a smaller part.
\item A fraction of a number: divide by the denominator, multiply by the numerator: $\frac{3}{4}$ of $12 = 9$.
\end{itemize}
\textbf{Coming next:} comparing and adding fractions, finding the whole from a part.`,
      steps: [
        {
          say: r`Let's sum up. A share is one of the equal parts of a whole. In a fraction, the number at the bottom — the denominator — tells us how many equal parts the whole is split into, and the number at the top — the numerator — tells us how many are taken. For the same whole, the bigger the denominator, the smaller the part. To find a fraction of a number, we divide by the denominator and multiply by the numerator.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'A share — an EQUAL part of a whole' },
            { type: 'write', text: r`$\frac{3}{4}$: $3$ — numerator, $4$ — denominator` },
            { type: 'write', text: r`$\frac{1}{3} > \frac{1}{5}$` },
            {
              type: 'write',
              text: r`$\frac{3}{4}$ of $12$: $12 \div 4 \times 3 = 9$`,
              color: GREEN,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`At lunch today, watch carefully: how are the bread, apples and watermelon cut into pieces — are the pieces equal? In the next lessons we'll learn to compare and add fractions. Well done — you worked really hard!`,
          board: [{ type: 'write', text: 'Next: comparing and adding fractions', color: GRAY }],
        },
      ],
    },
  ],
};
