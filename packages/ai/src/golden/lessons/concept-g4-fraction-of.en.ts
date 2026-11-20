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
/** a strip from -6 to 6 (bottom at y, height 1.2) cut into n equal parts; the first `taken` parts are crossed */
const strip = (y: number, n: number, taken = 0, label?: string): A[] => {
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
    ...(label ? [{ type: 'point', at: [6.3, y + 0.4], label } as A] : []),
  ];
};
/** `groups` boxes side by side, each with `per` small circles; the first `taken` boxes are drawn in green */
const groups = (g: number, per: number, taken: number, y = -3): A[] => {
  const w = 14 / g;
  return range(0, g).flatMap((k): A[] => [
    rect(-7 + w * k + 0.15, y, -7 + w * (k + 1) - 0.15, y + 2.2),
    ...range(0, per).map(
      (j): A => ({
        type: 'circle',
        center: [-7 + w * k + w / 2 + (j % 2 === 0 ? -0.5 : 0.5), y + 0.6 + 1 * Math.floor(j / 2)],
        r: 0.3,
      }),
    ),
    ...(k < taken
      ? [
          {
            type: 'line',
            from: [-7 + w * k + 0.3, y - 0.3],
            to: [-7 + w * (k + 1) - 0.3, y - 0.3],
            color: GREEN,
          } as A,
        ]
      : []),
  ]);
};

/** Grade 4. Concept lesson: finding a fraction of a number — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s2',
  conceptId: 'g4-fraction-of',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Finding a Fraction of a Number',
    objectives: [
      'Find one part (1/n) of a number by dividing',
      'Find m/n of a number: first divide by the denominator, then multiply by the numerator',
      'Explain why the rule works with a model of equal parts',
      'Find a fraction of an amount: hours → minutes, metres → centimetres, kilograms → grams',
      'Solve problems about the part that is left',
    ],
    prerequisites: [
      'Parts and fractions: numerator, denominator',
      'Multiplication and division',
      'Units of measurement',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: parts and fractions',
        goal: 'Review parts, the numerator and the denominator',
        keyPoints: ['1/4 — one of 4 equal parts', '3/4 — three of 4 parts'],
        exampleIdeas: ['Half of 20 is 10'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'How much of the book has been read?',
        goal: 'Show that we need to find a fraction of a number in real-life problems',
        keyPoints: ['2/5 of a 120-page book', '3/4 of the journey'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Sharing sweets into groups',
        goal: 'Discover how to find one part first, and then several parts',
        keyPoints: ['1/4 of 12: 12 ÷ 4 = 3', '3/4 of 12: 3 × 3 = 9'],
        exampleIdeas: ['1/3 of 18 is 6'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'The rule and why it works',
        goal: 'm/n of a = a ÷ n × m',
        keyPoints: ['Divide by the denominator — one part', 'Multiply by the numerator — m parts'],
        exampleIdeas: ['2/5 of 35 is 14'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Amounts and the part that is left',
        goal: 'Find a fraction of a unit and solve “how much is left?” problems',
        keyPoints: ['3/4 hour = 45 min', '2/5 m = 40 cm', '2/5 of 120 read → 72 left'],
        exampleIdeas: ['1/4 hour = 15 min'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'A class → a book → a metre → the rest of the journey → comparing',
        keyPoints: [
          '3/8 of 24',
          '2/5 of 120',
          '3/4 m',
          '40 km, 3/8 of it, the rest',
          '1/3 of 27 and 2/5 of 20',
        ],
        exampleIdeas: ['9', '48', '75 cm', '25 km', '9 > 8'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Multiplying by the denominator, swapping the numerator and the denominator, giving the part found instead of the part left',
        keyPoints: ['1/4 of 12 = 48 ✗', '35 ÷ 2 × 5 ✗', 'Read the question to the end'],
        exampleIdeas: ['Choose the correct calculation'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: ['a ÷ n × m', 'A part is not bigger than the whole'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`If we cut a whole into $4$ equal parts, each part is \textbf{one quarter} of the whole: $\frac{1}{4}$. Three of these parts make $\frac{3}{4}$. In a fraction, the bottom number is the \textbf{denominator} (how many equal parts the whole is cut into), and the top number is the \textbf{numerator} (how many parts are taken).`,
      steps: [
        {
          say: r`Hello, my friend! First let's remember fractions. We cut a ribbon into four equal parts. One part is one quarter. Three parts are three quarters. The bottom number is the denominator: it tells us how many equal parts the whole is cut into. The top number is the numerator: it tells us how many parts are taken.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{3}{4}$: denominator $4$ — the parts, numerator $3$ — the parts taken`,
              color: BLUE,
            },
            ...strip(-2, 4, 3, '3/4'),
          ],
        },
        {
          say: r`One more reminder: a half is one of two parts. Half of twenty is ten, because if we cut twenty into two equal parts, each one has ten. The parts must always be equal.`,
          board: [
            { type: 'write', text: r`$\frac{1}{2}$ of $20$: $20 \div 2 = 10$`, color: GREEN },
            { type: 'underline', color: GREEN },
            ...strip(-2, 2, 1),
          ],
        },
        {
          say: r`Come on, let's remember: what is half of thirty-six?`,
          board: [{ type: 'write', text: r`Half of $36 = \ ?$`, color: RED }],
          check: {
            question: r`Half of $36$ is:`,
            choices: ['$18$', '$72$', '$38$', '$34$'],
            answerIndex: 0,
            explanation: r`$36 \div 2 = 18$. ($72 = 36 \times 2$ — twice as much; $38$ and $34$ — two was added and subtracted.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A book has $120$ pages. Laylo has read $\frac{2}{5}$ of the book. How many pages has she read?
\end{example}
Problems like this come up a lot in real life: part of a journey, part of some money, part of a class. Let's learn the rule for finding a fraction of a number.`,
      steps: [
        {
          say: r`Laylo is reading a book with one hundred and twenty pages. Her mum asked: “How much have you read?” Laylo said: “Two fifths!” So how many pages is that? Questions like this come up every day: three quarters of a journey, a third of a class, half of the money.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`A book: $120$ pages, read: $\frac{2}{5}$ of it`, color: BLUE },
            { type: 'write', text: 'How many pages?', color: RED },
            ...strip(-3, 5, 2, '120'),
          ],
        },
        {
          say: r`Look at the picture: we cut the book into five equal parts, and two of them have been read. If we know how many pages are in one part, the problem is solved. Today we'll learn to do this for any number.`,
          board: [
            { type: 'write', text: 'How many pages are in one part?', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`We share $12$ sweets into $4$ equal groups: each group has $12 \div 4 = 3$ sweets. This is $\frac{1}{4}$ of $12$.

$\frac{3}{4}$ of $12$ is $3$ of these groups: $3 \times 3 = 9$ sweets.`,
      steps: [
        {
          say: r`Let's take twelve sweets. What is one quarter of them? We share the sweets into four equal groups — each group has twelve divided by four, that is three. So one quarter of twelve is three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{1}{4}$ of $12$: $12 \div 4 = 3$`, color: BLUE },
            ...groups(4, 3, 1),
          ],
        },
        {
          say: r`And what about three quarters of twelve? That's three of these groups. Each one has three: three times three is nine sweets. Did you see? Two steps: first we found one part, then we took the number of parts we needed.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{3}{4}$ of $12$: $3 \times 3 = 9$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
            ...groups(4, 3, 3),
          ],
        },
        {
          say: r`Now you. How many pencils are one third of eighteen pencils?`,
          board: [{ type: 'write', text: r`$\frac{1}{3}$ of $18 = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{1}{3}$ of $18$ is:`,
            choices: ['$6$', '$54$', '$15$', '$21$'],
            answerIndex: 0,
            explanation: r`$18 \div 3 = 6$. ($54 = 18 \times 3$ — the numbers were multiplied, so the part became bigger than the whole; $15$ and $21$ — three was subtracted and added.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}
To find a fraction of a number, we \textbf{divide} the number \textbf{by the denominator} and \textbf{multiply} the answer \textbf{by the numerator}:
\[\frac{m}{n} \text{ of } a = a \div n \times m.\]
\end{rule}
\textbf{Why?} $\frac{m}{n}$ means cutting the whole into $n$ equal parts and taking $m$ of them. One part is $a \div n$, and $m$ parts are $a \div n \times m$.

For example, $\frac{2}{5}$ of $35$: $35 \div 5 \times 2 = 7 \times 2 = 14$.`,
      steps: [
        {
          say: r`Now here's the rule. To find a fraction of a number, we divide the number by the denominator, then multiply by the numerator. Why? The denominator tells us how many parts the whole is cut into. When we divide, we get one part. The numerator tells us how many parts are taken. When we multiply, we get that many parts.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\frac{m}{n} \text{ of } a = a \div n \times m`,
            },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: 'Divide by the denominator → multiply by the numerator',
              color: BLUE,
            },
          ],
        },
        {
          say: r`Now let's go back to the book problem. Two fifths of one hundred and twenty pages. We divide by the denominator: one hundred and twenty divided by five is twenty-four pages — that's one part. We multiply by the numerator: twenty-four times two is forty-eight pages. Laylo has read forty-eight pages!`,
          board: [
            { type: 'write', text: r`$120 \div 5 = 24$ pages — one part` },
            { type: 'write', text: r`$24 \times 2 = 48$ pages — two parts`, color: GREEN },
            { type: 'underline', color: GREEN },
            ...strip(-3, 5, 2),
            ...range(0, 5).map(
              (k): A => ({ type: 'point', at: [-5.4 + 2.4 * k, -4.4], label: '24' }),
            ),
          ],
        },
        {
          say: r`An important check: if the numerator is smaller than the denominator, the part is always smaller than the whole. Forty-eight is smaller than one hundred and twenty — correct. If your answer comes out bigger than the whole, you've made a mistake somewhere.`,
          board: [
            {
              type: 'write',
              text: r`$48 < 120$ ✓ — the part is smaller than the whole`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Let's check. What is two fifths of thirty-five?`,
          board: [{ type: 'write', text: r`$\frac{2}{5}$ of $35 = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{2}{5}$ of $35$ is:`,
            choices: ['$14$', '$7$', '$70$', '$175$'],
            answerIndex: 0,
            explanation: r`$35 \div 5 = 7$, $\ 7 \times 2 = 14$. ($7$ — one part, not multiplied by the numerator; $70 = 35 \times 2$ — not divided by the denominator; $175 = 35 \times 5$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{A fraction of an amount.} First we write the amount in a smaller unit:
\begin{itemize}
\item $\frac{3}{4}$ hour: $\ 1$ hour $= 60$ min, $\ 60 \div 4 \times 3 = 45$ min;
\item $\frac{2}{5}$ m: $\ 1$ m $= 100$ cm, $\ 100 \div 5 \times 2 = 40$ cm;
\item $\frac{3}{4}$ kg: $\ 1$ kg $= 1{,}000$ g, $\ 1{,}000 \div 4 \times 3 = 750$ g.
\end{itemize}
\textbf{The part that is left.} $\frac{2}{5}$ of a $120$-page book has been read: $48$ pages. The rest: $120 - 48 = 72$ pages.`,
      steps: [
        {
          say: r`Now fractions of amounts. How many minutes are three quarters of an hour? One hour is sixty minutes. Sixty divided by four is fifteen, times three is forty-five minutes. Two fifths of a metre: one hundred centimetres divided by five is twenty, times two is forty centimetres.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{3}{4}$ hour $= 60 \div 4 \times 3 = 45$ min`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\frac{2}{5}$ m $= 100 \div 5 \times 2 = 40$ cm`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\frac{3}{4}$ kg $= 1{,}000 \div 4 \times 3 = 750$ g`,
              color: GREEN,
            },
            { type: 'circle', center: [0, -3], r: 2.5 },
            { type: 'line', from: [0, -3], to: [0, -1], color: BLUE },
            { type: 'line', from: [0, -3], to: [-2, -3], color: RED },
          ],
        },
        {
          say: r`Sometimes a problem asks for the part that is left. Two fifths of the book have been read — that's forty-eight pages. How many pages are left? We subtract forty-eight from one hundred and twenty: seventy-two pages. Read the question carefully, right to the end!`,
          board: [
            { type: 'write', text: r`Read: $120 \div 5 \times 2 = 48$ pages` },
            { type: 'write', text: r`Left: $120 - 48 = 72$ pages`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now you. How many minutes are one quarter of an hour? Think of a clock face.`,
          board: [{ type: 'write', text: r`$\frac{1}{4}$ hour $= \ ?$ min`, color: RED }],
          check: {
            question: r`How many minutes are $\frac{1}{4}$ of an hour?`,
            choices: ['$15$ min', '$25$ min', '$240$ min', '$4$ min'],
            answerIndex: 0,
            explanation: r`$1$ hour $= 60$ min, $\ 60 \div 4 = 15$ min. ($25 = 100 \div 4$ — as if an hour had $100$ min; $240 = 60 \times 4$; $4$ min — that's the denominator.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
There are $24$ pupils in a class, and $\frac{3}{8}$ of them are girls. How many girls are there in the class?
\end{example}
\begin{solution}
$24 \div 8 \times 3 = 3 \times 3 = 9$ girls.
\end{solution}
\begin{example}
$\frac{2}{5}$ of a $120$-page book has been read. How many pages have been read?
\end{example}
\begin{solution}
$120 \div 5 \times 2 = 48$ pages.
\end{solution}
\begin{example}
How many centimetres are $\frac{3}{4}$ m?
\end{example}
\begin{solution}
$100 \div 4 \times 3 = 75$ cm.
\end{solution}
\begin{example}
On the first day, some hikers walked $\frac{3}{8}$ of a $40$ km route. How many more kilometres do they still have to walk?
\end{example}
\begin{solution}
$40 \div 8 \times 3 = 15$ km; $\ 40 - 15 = 25$ km.
\end{solution}
\begin{example}
Which is bigger: $\frac{1}{3}$ of $27$ or $\frac{2}{5}$ of $20$?
\end{example}
\begin{solution}
$27 \div 3 = 9$; $\ 20 \div 5 \times 2 = 8$. $\ 9 > 8$ — the first one is bigger.
\end{solution}`,
      steps: [
        {
          say: r`Let's do some examples. The first one: there are twenty-four pupils in a class, and three eighths of them are girls. How many girls are there? We divide by the denominator: twenty-four divided by eight is three. We multiply by the numerator: three times three is nine girls.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $24 \div 8 \times 3 = 3 \times 3 = 9$ girls`,
              color: GREEN,
            },
            ...strip(-2, 8, 3, '24'),
          ],
        },
        {
          say: r`The second one: two fifths of a one-hundred-and-twenty-page book have been read. How many pages have been read? Remember the rule.`,
          board: [{ type: 'write', text: r`2) $\frac{2}{5}$ of $120$`, color: BLUE }],
          check: {
            question: 'How many pages have been read?',
            choices: ['$48$', '$24$', '$240$', '$300$'],
            answerIndex: 0,
            explanation: r`$120 \div 5 \times 2 = 24 \times 2 = 48$ pages. ($24$ — one part; $240 = 120 \times 2$; $300 = 120 \div 2 \times 5$ — the numerator and the denominator were swapped.)`,
          },
        },
        {
          say: r`The third one: how many centimetres are three quarters of a metre? First change the metre into centimetres.`,
          board: [{ type: 'write', text: r`3) $\frac{3}{4}$ m $= \ ?$ cm`, color: BLUE }],
          check: {
            question: r`How many centimetres are $\frac{3}{4}$ m?`,
            choices: ['$75$ cm', '$25$ cm', '$300$ cm', '$34$ cm'],
            answerIndex: 0,
            explanation: r`$1$ m $= 100$ cm; $\ 100 \div 4 \times 3 = 75$ cm. ($25$ cm — one quarter; $300 = 100 \times 3$; $34$ — the digits were put side by side.)`,
          },
        },
        {
          say: r`The fourth one: on the first day, some hikers walked three eighths of a forty-kilometre route. How many more kilometres do they still have to walk? Careful: the question is about the rest of the route!`,
          board: [
            {
              type: 'write',
              text: r`4) $40$ km, walked $\frac{3}{8}$ of it, left $= \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'How many kilometres are left?',
            choices: ['$25$ km', '$15$ km', '$5$ km', '$37$ km'],
            answerIndex: 0,
            explanation: r`Walked: $40 \div 8 \times 3 = 15$ km; left: $40 - 15 = 25$ km. ($15$ km — that's the distance walked; $5$ km — one part; $37 = 40 - 3$.)`,
          },
        },
        {
          say: r`The fifth one: which is bigger — one third of twenty-seven or two fifths of twenty? Work out both and compare them.`,
          board: [
            {
              type: 'write',
              text: r`5) $\frac{1}{3}$ of $27 \ ? \ \frac{2}{5}$ of $20$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Which is bigger?',
            choices: [
              r`$\frac{1}{3}$ of $27$`,
              r`$\frac{2}{5}$ of $20$`,
              'They are equal',
              'We can’t compare them',
            ],
            answerIndex: 0,
            explanation: r`$27 \div 3 = 9$; $\ 20 \div 5 \times 2 = 8$; $\ 9 > 8$. We don't compare just the fractions — we work them out first, because the wholes are different.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Multiplying by the denominator: “$\frac{1}{4}$ of $12 = 48$” is \emph{wrong}. A part can't be bigger than the whole: $12 \div 4 = 3$.
\end{remark}
\begin{remark}[Mistake 2]
Swapping the numerator and the denominator: $35 \div 2 \times 5$ is \emph{wrong}. We divide by the denominator and multiply by the numerator: $35 \div 5 \times 2 = 14$.
\end{remark}
\begin{remark}[Mistake 3]
Answering “How much is left?” with the part that was found. The part left $=$ the whole $-$ the part found.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first is multiplying by the denominator by accident: one quarter of twelve is forty-eight. Can a part be bigger than the whole? No! A quarter of a pizza can't be bigger than the whole pizza. The second is swapping the numerator and the denominator: we divide by the denominator and multiply by the numerator.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{1}{4}$ of $12 = 48$ ✗ $\quad 3$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$35 \div 2 \times 5$ ✗ $\quad 35 \div 5 \times 2 = 14$ ✓`,
              color: RED,
            },
            { type: 'write', text: 'Part < whole', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The third mistake is not reading the question to the end. If a problem asks “how much is left?”, we must subtract the part we found from the whole. If fifteen kilometres of forty kilometres have been walked, twenty-five kilometres are left.`,
          board: [
            {
              type: 'write',
              text: r`Left $=$ whole $-$ part: $40 - 15 = 25$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`You be the judge. Four children found three quarters of forty. Who worked it out correctly?`,
          board: [{ type: 'write', text: r`$\frac{3}{4}$ of $40$ — who is right?`, color: RED }],
          check: {
            question: r`Which calculation finds $\frac{3}{4}$ of $40$ correctly?`,
            choices: [
              r`$40 \times 4 \div 3$`,
              r`$40 \times 3 = 120$`,
              r`$40 \div 4 \times 3 = 30$`,
              r`$40 \div 3 \times 4$`,
            ],
            answerIndex: 2,
            explanation: r`$40 \div 4 = 10$ — one quarter, $10 \times 3 = 30$ ✓. In $40 \times 4 \div 3$ and $40 \div 3 \times 4$ the numerator and the denominator got mixed up; $120$ is bigger than the whole, so it must be wrong.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\frac{m}{n}$ of $a$ $= a \div n \times m$: divide by the denominator, multiply by the numerator.
\item First change an amount into a smaller unit: $\frac{3}{4}$ hour $= 45$ min.
\item The part left $=$ the whole $-$ the part found.
\item Check: a part is not bigger than the whole.
\end{itemize}
\textbf{Coming next:} the opposite problem — finding the whole from a part.`,
      steps: [
        {
          say: r`Let's sum up. To find a fraction of a number, we divide by the denominator and multiply by the numerator. If it's hours, metres or kilograms, we first change to a smaller unit. If the question asks “how much is left?”, we subtract from the whole. And the most important check: a part is not bigger than the whole.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{m}{n} \text{ of } a = a \div n \times m`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\frac{3}{4}$ hour $= 45$ min`, color: GREEN },
            { type: 'write', text: 'Part < whole' },
          ],
        },
        {
          say: r`In the next lesson we'll solve the opposite problem: if two fifths of a book are forty-eight pages, how many pages does the whole book have? Think about it at home. Well done, you worked brilliantly!`,
          board: [{ type: 'write', text: 'Next: the whole from a part', color: GRAY }],
        },
      ],
    },
  ],
};
