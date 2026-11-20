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
/**
 * A strip from -6 to 6 (bottom at y, height 1.2) cut into n equal parts; the first `taken` parts are crossed in
 * green; `each` (if given) is written under every part, `brace` (if given) is written above the taken parts.
 */
const strip = (y: number, n: number, taken: number, each?: string, brace?: string): A[] => {
  const w = 12 / n;
  return [
    rect(-6, y, 6, y + 1.2),
    ...range(1, n).map(
      (k): A => ({ type: 'line', from: [-6 + w * k, y], to: [-6 + w * k, y + 1.2] }),
    ),
    ...range(0, taken).flatMap((k): A[] => [
      {
        type: 'line',
        from: [-6 + w * k + 0.1, y + 0.1],
        to: [-6 + w * (k + 1) - 0.1, y + 1.1],
        color: GREEN,
      },
      {
        type: 'line',
        from: [-6 + w * k + 0.1, y + 1.1],
        to: [-6 + w * (k + 1) - 0.1, y + 0.1],
        color: GREEN,
      },
    ]),
    ...(each
      ? range(0, n).map(
          (k): A => ({ type: 'point', at: [-6 + w * (k + 0.5) - 0.4, y - 1.2], label: each }),
        )
      : []),
    ...(brace
      ? [
          { type: 'line', from: [-6, y + 1.6], to: [-6 + w * taken, y + 1.6], color: RED } as A,
          { type: 'point', at: [-6 + (w * taken) / 2 - 0.5, y + 1.9], label: brace } as A,
        ]
      : []),
  ];
};

/** Grade 4. Concept lesson: finding the whole from a part — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s4',
  conceptId: 'g4-whole-from-part',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Finding the Whole from a Part',
    objectives: [
      'Find the whole by multiplying when one part of it is known',
      'When m/n of the whole is known: first divide by the numerator, then multiply by the denominator',
      'Tell apart “find a fraction of a number” and “find the whole from a part” problems',
      'Check the answer: m/n of the whole we found must equal the given number',
    ],
    prerequisites: [
      'Finding a fraction of a number: a ÷ n × m',
      'Fractions: numerator and denominator',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: finding a fraction of a number',
        goal: 'Review the rule m/n of a = a ÷ n × m',
        keyPoints: ['3/4 of 20 = 20 ÷ 4 × 3 = 15'],
        exampleIdeas: ['2/3 of 30 is 20'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'How many pages does the book have?',
        goal: 'The opposite problem — the part is known, the whole is unknown',
        keyPoints: ['1/4 of the book is 30 pages', 'The whole book?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'From one part to the whole',
        goal: 'Discover how to find one part and then build the whole',
        keyPoints: ['1/4 = 30 → 4 × 30 = 120', '3/4 = 18 → one part is 6 → 24'],
        exampleIdeas: ['1/6 of it is 7 → 42'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'The rule and why it works',
        goal: 'The whole = b ÷ m × n',
        keyPoints: [
          'Divide by the numerator — one part',
          'Multiply by the denominator — the whole',
          'Check',
        ],
        exampleIdeas: ['2/5 of it is 16 → 40'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Which kind of problem?',
        goal: 'Tell the two kinds of problems apart and choose the right operation',
        keyPoints: [
          'The whole is known → the part: a ÷ n × m',
          'The part is known → the whole: b ÷ m × n',
          'The whole is bigger than the part',
        ],
        exampleIdeas: ['3/4 of the class is 18 pupils → 24'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'A ribbon → a route → a lesson → an orchard → a two-step money problem',
        keyPoints: [
          '1/5 of it is 3 cm',
          '1/3 of it is 12 km',
          '5/9 of it is 25 min',
          '3/7 of it is 21',
          '2/5 of it is 8,000 soums',
        ],
        exampleIdeas: ['15 cm', '36 km', '45 min', '49', '12,000 soums'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Mixing up the two rules, only multiplying by the denominator',
        keyPoints: [
          '2/3 of it is 12 → 12 ÷ 3 × 2 = 8 ✗',
          '12 × 3 = 36 ✗',
          'The whole can’t be smaller than the part',
        ],
        exampleIdeas: ['Which solution is correct?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: ['Part → whole: b ÷ m × n', 'Whole → part: a ÷ n × m'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Finding a fraction of a number: \emph{divide by the denominator, multiply by the numerator}. For example, $\frac{3}{4}$ of $20$: $20 \div 4 \times 3 = 5 \times 3 = 15$.`,
      steps: [
        {
          say: r`Hello, my friend! Last lesson we found fractions of numbers. What is three quarters of twenty? We divide by the denominator: twenty divided by four is five — that's one part. We multiply by the numerator: five times three is fifteen.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{3}{4}$ of $20 = 20 \div 4 \times 3 = 15$`,
              color: BLUE,
            },
            ...strip(-2, 4, 3, '5', '15'),
          ],
        },
        {
          say: r`Look at the picture. The whole strip is twenty. It's cut into four equal parts, with five in each. Three parts make fifteen. Today we'll learn the opposite: if we know a part, how do we find the whole?`,
          board: [
            { type: 'write', text: 'Whole → part: divide, then multiply', color: GREEN },
            { type: 'write', text: 'Part → whole: ?', color: RED },
          ],
        },
        {
          say: r`Come on, let's remember: what is two thirds of thirty?`,
          board: [{ type: 'write', text: r`$\frac{2}{3}$ of $30 = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{2}{3}$ of $30$ is:`,
            choices: ['$20$', '$45$', '$10$', '$60$'],
            answerIndex: 0,
            explanation: r`$30 \div 3 = 10$, $\ 10 \times 2 = 20$. ($45 = 30 \div 2 \times 3$ — the numerator and the denominator were swapped; $10$ is one part; $60 = 30 \times 2$.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Sardor has read $\frac{1}{4}$ of his book — that's $30$ pages. How many pages does the book have?
\end{example}
Here the whole is unknown, but a part of it is known. A problem like this is \textbf{finding the whole from a part}.`,
      steps: [
        {
          say: r`Sardor is reading a book. He says: “I've read one quarter of the book — that's thirty pages.” How many pages does the book have? This time the whole book is unknown, but one part of it is known.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{1}{4}$ of the book $= 30$ pages`, color: BLUE },
            { type: 'write', text: 'The whole book = ?', color: RED },
            ...strip(-2, 4, 1, undefined, '30'),
          ],
        },
        {
          say: r`There are lots of questions like this in real life: if a third of a route is twelve kilometres, how long is the whole route? If two fifths of some money is eight thousand soums, how much is all the money? Today we'll learn to solve these.`,
          board: [
            { type: 'write', text: 'The part is known → find the whole', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$\frac{1}{4}$ of the book is $30$ pages. The whole book is $4$ parts like this: $30 \times 4 = 120$ pages.

If $\frac{3}{4}$ of a number is $18$: $3$ parts are $18$, one part is $18 \div 3 = 6$, and the whole is $6 \times 4 = 24$.`,
      steps: [
        {
          say: r`Let's look at the picture. The book is cut into four equal parts, and one part is thirty pages. The whole book is four parts like this. Thirty times four is one hundred and twenty pages. If we know one part, we find the whole by multiplying.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{1}{4}$ of it is $30$: $\ 30 \times 4 = 120$ pages`,
              color: GREEN,
            },
            ...strip(-1, 4, 1, '30'),
          ],
        },
        {
          say: r`Now a harder one: three quarters of a number is eighteen. Three parts are eighteen, so one part is eighteen divided by three — six. The whole is four parts: six times four is twenty-four. Two steps: first one part, then the whole.`,
          board: [
            { type: 'write', text: r`$\frac{3}{4}$ of it is $18$: $\ 18 \div 3 = 6$ — one part` },
            { type: 'write', text: r`The whole: $6 \times 4 = 24$`, color: GREEN },
            { type: 'box', color: GREEN },
            ...strip(-3, 4, 3, '6', '18'),
          ],
        },
        {
          say: r`Now you. One sixth of a number is seven. What is the whole number?`,
          board: [
            { type: 'write', text: r`$\frac{1}{6}$ of it $= 7$, the whole $= \ ?$`, color: RED },
          ],
          check: {
            question: 'The whole number is:',
            choices: ['$42$', '$13$', '$35$', '$7$'],
            answerIndex: 0,
            explanation: r`One part is $7$, and the whole is $6$ parts: $7 \times 6 = 42$. ($13 = 7 + 6$; $\ 35 = 7 \times 5$ — one part is missing; $7$ is only the part.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}
If $\frac{m}{n}$ of a number is $b$, to find the number we \textbf{divide} $b$ \textbf{by the numerator} of the fraction and \textbf{multiply} the answer \textbf{by the denominator}:
\[\text{the whole} = b \div m \times n.\]
\end{rule}
\textbf{Why?} $m$ parts are $b$, so one part is $b \div m$. The whole is $n$ parts: $b \div m \times n$.

\textbf{Check:} $\frac{m}{n}$ of the number we found must equal $b$. For example, if $\frac{2}{5}$ of a number is $16$: $16 \div 2 \times 5 = 40$; check: $40 \div 5 \times 2 = 16$ ✓.`,
      steps: [
        {
          say: r`Now here's the rule. If we know a part of a number, to find the number we divide the part by the numerator and multiply by the denominator. Why? The numerator tells us how many parts we are given: when we divide, we get one part. The denominator tells us how many parts are in the whole: when we multiply, we get the whole.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\text{the whole} = b \div m \times n` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: 'Divide by the numerator → multiply by the denominator',
              color: BLUE,
            },
          ],
        },
        {
          say: r`Look, this is the opposite of last lesson's rule. To find a part, we divided by the denominator and multiplied by the numerator. To find the whole, we divide by the numerator and multiply by the denominator. The jobs have swapped!`,
          board: [
            { type: 'write', text: r`Whole → part: $a \div n \times m$`, color: BLUE },
            { type: 'write', text: r`Part → whole: $b \div m \times n$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Checking the answer is easy: we work out the part of the whole we found. For example, if two fifths of a number is sixteen, the whole is sixteen divided by two, times five — forty. Let's check: two fifths of forty is forty divided by five, times two — sixteen. Correct!`,
          board: [
            {
              type: 'write',
              text: r`$\frac{2}{5}$ of it is $16$: $\ 16 \div 2 \times 5 = 40$`,
              color: GREEN,
            },
            { type: 'write', text: r`Check: $40 \div 5 \times 2 = 16$ ✓`, color: GREEN },
            ...strip(-3, 5, 2, '8', '16'),
          ],
        },
        {
          say: r`Let's check. Two fifths of a number is sixteen. What is the whole number? Use the rule.`,
          board: [
            { type: 'write', text: r`$\frac{2}{5}$ of it $= 16$, the whole $= \ ?$`, color: RED },
          ],
          check: {
            question: 'The whole number is:',
            choices: ['$40$', '$8$', '$80$', '$160$'],
            answerIndex: 0,
            explanation: r`$16 \div 2 = 8$ — one part, $8 \times 5 = 40$. ($8$ is one part; $80 = 16 \times 5$ — not divided by the numerator; $160 = 16 \times 2 \times 5$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Which kind of problem?} After reading a problem, we ask ourselves: \emph{is the whole known, or a part?}
\begin{itemize}
\item “$\frac{3}{4}$ of $24$ pupils” — the whole is known, we find the part: $24 \div 4 \times 3 = 18$.
\item “$\frac{3}{4}$ of the pupils are $18$ children” — a part is known, we find the whole: $18 \div 3 \times 4 = 24$.
\end{itemize}
\textbf{Check:} the whole is always bigger than the part.`,
      steps: [
        {
          say: r`The most important thing is to work out which kind of problem it is. Look at two sentences. The first: three quarters of twenty-four pupils. Here the whole is known — we find the part: eighteen. The second: three quarters of the pupils are eighteen children. Here a part is known — we find the whole: twenty-four.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`“$\frac{3}{4}$ of $24$” → $24 \div 4 \times 3 = 18$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`“$\frac{3}{4}$ of it is $18$” → $18 \div 3 \times 4 = 24$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`A helpful question: “Is the whole known, or a part?” The words help too: “a fraction of a number” — the whole is known. “A fraction of it is such-and-such” — a part is known. And at the end, a check: the whole must always be bigger than the part.`,
          board: [
            { type: 'write', text: 'The whole is known → find the part', color: BLUE },
            { type: 'write', text: 'A part is known → find the whole', color: GREEN },
            { type: 'write', text: 'Whole > part ✓', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now you. Three quarters of the pupils in a class are eighteen children. How many pupils are there in the class?`,
          board: [
            {
              type: 'write',
              text: r`$\frac{3}{4}$ of them $= 18$ children, in the class $= \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: 'How many pupils are there in the class?',
            choices: ['$24$', '$6$', '$72$', '$54$'],
            answerIndex: 0,
            explanation: r`$18 \div 3 = 6$, $\ 6 \times 4 = 24$; check: $24 \div 4 \times 3 = 18$ ✓. ($6$ is one part; $72 = 18 \times 4$; $54 = 18 \times 3$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\frac{1}{5}$ of a ribbon is $3$ cm. How many centimetres long is the whole ribbon?
\end{example}
\begin{solution}
$3 \times 5 = 15$ cm.
\end{solution}
\begin{example}
$\frac{1}{3}$ of a route is $12$ km. How many kilometres long is the whole route?
\end{example}
\begin{solution}
$12 \times 3 = 36$ km.
\end{solution}
\begin{example}
$\frac{5}{9}$ of a lesson has gone by — that's $25$ minutes. How many minutes long is the lesson?
\end{example}
\begin{solution}
$25 \div 5 \times 9 = 5 \times 9 = 45$ min.
\end{solution}
\begin{example}
$\frac{3}{7}$ of the trees in an orchard are $21$ apple trees. How many trees are there in the orchard altogether?
\end{example}
\begin{solution}
$21 \div 3 \times 7 = 7 \times 7 = 49$ trees.
\end{solution}
\begin{example}
Ali spent $\frac{2}{5}$ of his money on a book. The book cost $8{,}000$ soums. How much money does Ali have left?
\end{example}
\begin{solution}
All the money: $8{,}000 \div 2 \times 5 = 20{,}000$ soums; left: $20{,}000 - 8{,}000 = 12{,}000$ soums.
\end{solution}`,
      steps: [
        {
          say: r`Let's do some examples. The first one: one fifth of a ribbon is three centimetres. The whole ribbon is five parts like this: three times five is fifteen centimetres. Let's check: one fifth of fifteen is three. Correct!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\frac{1}{5}$ of it is $3$ cm: $\ 3 \times 5 = 15$ cm`,
              color: GREEN,
            },
            ...strip(-2, 5, 1, '3'),
          ],
        },
        {
          say: r`The second one: one third of a route is twelve kilometres. How many kilometres long is the whole route?`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{1}{3}$ of it is $12$ km, the whole route $= \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'The whole route is:',
            choices: ['$36$ km', '$4$ km', '$15$ km', '$24$ km'],
            answerIndex: 0,
            explanation: r`$12 \times 3 = 36$ km. ($4 = 12 \div 3$ — that's the rule for finding a part; $15 = 12 + 3$; $24 = 12 \times 2$ — only two parts.)`,
          },
        },
        {
          say: r`The third one: five ninths of a lesson has gone by — that's twenty-five minutes. How many minutes long is the lesson? First find one part.`,
          board: [
            {
              type: 'write',
              text: r`3) $\frac{5}{9}$ of it is $25$ min, the lesson $= \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'How many minutes long is the lesson?',
            choices: ['$45$ min', '$125$ min', '$225$ min', '$5$ min'],
            answerIndex: 0,
            explanation: r`$25 \div 5 = 5$ min — one part; $5 \times 9 = 45$ min. ($125 = 25 \times 5$; $\ 225 = 25 \times 9$ — not divided by the numerator; $5$ min is one part.)`,
          },
        },
        {
          say: r`The fourth one: three sevenths of the trees in an orchard are twenty-one apple trees. How many trees are there in the orchard altogether? Think about which kind of problem this is.`,
          board: [
            {
              type: 'write',
              text: r`4) $\frac{3}{7}$ of them $= 21$ trees, altogether $= \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'How many trees are there in the orchard altogether?',
            choices: ['$49$', '$9$', '$147$', '$7$'],
            answerIndex: 0,
            explanation: r`A part is known, so we find the whole: $21 \div 3 = 7$, $\ 7 \times 7 = 49$. ($9 = 21 \div 7 \times 3$ — the rule for finding a part was used, and the answer is smaller than $21$ — wrong; $147 = 21 \times 7$; $7$ is one part.)`,
          },
        },
        {
          say: r`The fifth one has two steps. Ali spent two fifths of his money on a book. The book cost eight thousand soums. How much money does Ali have left? First find all the money, then subtract.`,
          board: [
            {
              type: 'write',
              text: r`5) $\frac{2}{5}$ of it is $8{,}000$ soums; left $= \ ?$`,
              color: BLUE,
            },
            ...strip(-2, 5, 2, '?', '8,000'),
          ],
          check: {
            question: 'How much money does Ali have left?',
            choices: [
              r`$12{,}000$ soums`,
              r`$20{,}000$ soums`,
              r`$3{,}200$ soums`,
              r`$4{,}000$ soums`,
            ],
            answerIndex: 0,
            explanation: r`One part: $8{,}000 \div 2 = 4{,}000$; the whole: $4{,}000 \times 5 = 20{,}000$; left: $20{,}000 - 8{,}000 = 12{,}000$ soums. ($20{,}000$ is all the money; $3{,}200 = 8{,}000 \div 5 \times 2$; $4{,}000$ is one part.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Mixing up the two rules: “$\frac{2}{3}$ of it is $12$, the whole $= 12 \div 3 \times 2 = 8$” is \emph{wrong}: the whole came out smaller than the part! Correct: $12 \div 2 \times 3 = 18$.
\end{remark}
\begin{remark}[Mistake 2]
Only multiplying by the denominator: “$\frac{2}{3}$ of it is $12$, the whole $= 12 \times 3 = 36$” is \emph{wrong}. $12$ is two parts, so first we find one part: $12 \div 2 = 6$.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first is mixing up the rules. If two thirds of a number is twelve, some people divide twelve by three and multiply by two — and get eight. Can the whole be smaller than the part? No! Correct: twelve divided by two is six, times three is eighteen.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{2}{3}$ of it is $12$: $\ 12 \div 3 \times 2 = 8$ ✗ ($8 < 12$!)`,
              color: RED,
            },
            { type: 'write', text: r`$12 \div 2 \times 3 = 18$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The second mistake is only multiplying by the denominator: twelve times three is thirty-six. But twelve isn't one part — it's two parts! First we find one part. If you draw a picture, you won't make this mistake.`,
          board: [
            { type: 'write', text: r`$12 \times 3 = 36$ ✗ — $12$ is two parts`, color: RED },
            ...strip(-2, 3, 2, '6', '12'),
          ],
        },
        {
          say: r`You be the judge. Three fifths of a book is thirty pages. How many pages does the book have? Four children worked it out in four different ways. Which one is correct? Don't forget to check.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{3}{5}$ of it is $30$ pages — who is right?`,
              color: RED,
            },
          ],
          check: {
            question: 'Which solution is correct?',
            choices: [
              r`$30 \div 5 \times 3 = 18$`,
              r`$30 \times 5 = 150$`,
              r`$30 \div 3 \times 5 = 50$`,
              r`$30 + 3 + 5 = 38$`,
            ],
            answerIndex: 2,
            explanation: r`We divide by the numerator and multiply by the denominator: $30 \div 3 \times 5 = 50$; check: $50 \div 5 \times 3 = 30$ ✓. $18$ — the rule for finding a part, and the whole came out smaller than the part; $150$ — not divided by the numerator; $38$ — adding that makes no sense.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item The whole is known, we find a part: $a \div n \times m$ (divide by the denominator, multiply by the numerator).
\item A part is known, we find the whole: $b \div m \times n$ (divide by the numerator, multiply by the denominator).
\item Check: the whole is bigger than the part; the part of the whole we found equals the given number.
\end{itemize}
\textbf{The answer to the book problem:} $30 \times 4 = 120$ pages. \textbf{Coming next:} solving problems with a bar model; in Grade 5 — percentages.`,
      steps: [
        {
          say: r`Let's sum up. First we ask: is the whole known, or a part? If the whole is known, we divide by the denominator and multiply by the numerator. If a part is known, we divide by the numerator and multiply by the denominator. And we check: the whole is always bigger than the part.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`Whole → part: $a \div n \times m$` },
            { type: 'write', text: r`Part → whole: $b \div m \times n$`, color: GREEN },
            { type: 'box', color: GREEN },
            { type: 'write', text: 'Whole > part ✓', color: RED },
          ],
        },
        {
          say: r`Try an experiment at home: write down how many pages of a book you've read and what fraction of the book that is, then work out how many pages the book has, and check by looking at the last page. Well done, you worked brilliantly!`,
          board: [{ type: 'write', text: 'At home: the book experiment', color: GRAY }],
        },
      ],
    },
  ],
};
