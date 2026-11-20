import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
type P = [number, number];
const S = 1.4; // cell size of the ten frame
/** Ten frame: 2 rows × 5 cells, top-left corner at (x, y). */
const frame = (x: number, y: number): A[] => [
  {
    type: 'polygon',
    points: [
      [x, y],
      [x + 5 * S, y],
      [x + 5 * S, y - 2 * S],
      [x, y - 2 * S],
    ],
  },
  { type: 'line', from: [x, y - S], to: [x + 5 * S, y - S] },
  ...[1, 2, 3, 4].map(
    (i): A => ({ type: 'line', from: [x + i * S, y], to: [x + i * S, y - 2 * S] }),
  ),
];
/** centre of cell k (0..9, row by row) of the frame at (x, y) */
const cell = (x: number, y: number, k: number): P => [
  x + ((k % 5) + 0.5) * S,
  y - (Math.floor(k / 5) + 0.5) * S,
];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
/** round counters in cells a..b-1 */
const dots = (x: number, y: number, a: number, b: number): A[] =>
  range(a, b).map((k) => ({ type: 'circle', center: cell(x, y, k), r: 0.45 }));
/** square counters in cells a..b-1 (the second addend) */
const squares = (x: number, y: number, a: number, b: number): A[] =>
  range(a, b).map((k) => {
    const [cx, cy] = cell(x, y, k);
    return {
      type: 'polygon',
      points: [
        [cx - 0.4, cy - 0.4],
        [cx + 0.4, cy - 0.4],
        [cx + 0.4, cy + 0.4],
        [cx - 0.4, cy + 0.4],
      ],
    };
  });
/** red crosses over cells a..b-1 (taken away) */
const crosses = (x: number, y: number, a: number, b: number): A[] =>
  range(a, b).flatMap((k): A[] => {
    const [cx, cy] = cell(x, y, k);
    return [
      { type: 'line', from: [cx - 0.55, cy - 0.55], to: [cx + 0.55, cy + 0.55], color: RED },
      { type: 'line', from: [cx - 0.55, cy + 0.55], to: [cx + 0.55, cy - 0.55], color: RED },
    ];
  });
/** number line 0..20 at height y: mark k at x = -7 + 0.7k */
const X = (k: number) => -7 + 0.7 * k;
const numberLine = (y: number): A[] => [
  { type: 'line', from: [-7.6, y], to: [7.6, y] },
  ...range(0, 21).map((k): A => ({ type: 'line', from: [X(k), y + 0.2], to: [X(k), y - 0.2] })),
  ...[0, 5, 10, 15, 20].map((k): A => ({ type: 'point', at: [X(k), y], label: String(k) })),
];
/** a jump on the number line from a to b, drawn as a little roof */
const hop = (a: number, b: number, y: number, color: string): A[] => [
  { type: 'line', from: [X(a), y + 0.3], to: [(X(a) + X(b)) / 2, y + 1.6], color },
  { type: 'line', from: [(X(a) + X(b)) / 2, y + 1.6], to: [X(b), y + 0.3], color },
];

/** Grade 1. Concept lesson: adding and subtracting across ten (within 20) — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g1-s3',
  conceptId: 'g1-add-sub-20',
  locale: 'en',
  grade: 1,
  plan: {
    title: 'Adding and Subtracting Across Ten',
    objectives: [
      'Say the pairs that make 10 (1 + 9, 2 + 8, …, 5 + 5) straight away',
      'Solve facts like 9 + 4 and 7 + 6 by “making ten first”',
      'Solve facts like 13 − 5 and 16 − 9 by “going back to ten first”',
      'Check an answer with the opposite operation and build a number house',
      'Find a missing addend: □ + 6 = 14',
    ],
    prerequisites: [
      'Adding and subtracting within 10',
      'The numbers 11–20: one ten and some ones',
      'Splitting a number into two parts',
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: pairs that make 10 and the numbers 11–19',
        goal: 'Review the pairs that make 10 and “ten and some more”',
        keyPoints: ['10 = 1 + 9 = 2 + 8 = 3 + 7 = 4 + 6 = 5 + 5', '13 = 10 + 3, 17 = 10 + 7'],
        exampleIdeas: ['7 counters — 3 more fill the frame', '6 + ? = 10'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'When we run out of fingers',
        goal: 'Show that counting one by one is slow and easy to get wrong',
        keyPoints: ['9 pencils and 4 more — count them one by one?', '13 balloons, 5 flew away'],
        exampleIdeas: ['9 + 4', '13 − 5'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'First we fill the frame',
        goal: 'Split the second number in the ten frame and make 10 first',
        keyPoints: ['9 + 4 = 9 + 1 + 3 = 13', '7 + 5 = 7 + 3 + 2 = 12'],
        exampleIdeas: ['9 + 6 = 15'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'The rule: we go through ten',
        goal: 'The rule of using 10 as a “stop” when adding and subtracting, and why it helps',
        keyPoints: [
          'Adding: make 10, then add the rest',
          'Subtracting: go back to 10, then take away the rest',
          'Ten and some more — we say it straight away',
          'We can swap the numbers we add: 4 + 9 = 9 + 4',
        ],
        exampleIdeas: ['13 − 5 = 13 − 3 − 2 = 8', '4 + 9 = 13'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Subtracting and checking, the number house',
        goal: 'Show subtracting in the frame and check the answer by adding',
        keyPoints: ['14 − 6 = 14 − 4 − 2 = 8', 'Check: 8 + 6 = 14', 'Number house: 13, 8, 5'],
        exampleIdeas: ['15 − 7 = 8'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Adding → subtracting → tulips problem → bus problem → missing addend',
        keyPoints: ['7 + 6', '16 − 9', '9 and 7 tulips', '12 passengers, 5 got off', '□ + 6 = 14'],
        exampleIdeas: ['13', '7', '16', '7', '8'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Splitting wrongly, subtracting the digits the wrong way round, starting to count on the number itself',
        keyPoints: ['9 + 4 = 9 + 1 + 1 = 11 ✗', '13 − 5 = 12 ✗', '8 + 4: “8, 9, 10, 11” ✗'],
        exampleIdeas: ['The correct way to write 7 + 5'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the rule together',
        keyPoints: [
          'Adding: make 10, add the rest',
          'Subtracting: go back to 10, take away the rest',
          'Check!',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Pairs that make 10} are the key to today's lesson:
\[ 1 + 9 = 10, \quad 2 + 8 = 10, \quad 3 + 7 = 10, \quad 4 + 6 = 10, \quad 5 + 5 = 10. \]
The numbers from $11$ to $19$ are one ten and some more ones: $13 = 10 + 3$, $\ 17 = 10 + 7$.`,
      steps: [
        {
          say: r`Hello, my friend! Look at the board — this is a ten frame: two rows with five boxes in each. There are seven counters in the frame. How many more counters do we need to fill it? Count the empty boxes: one, two, three. So seven and three make ten.`,
          board: [
            { type: 'write', text: 'Pairs that make 10', color: BLUE },
            { type: 'write', text: r`$7 + 3 = 10$` },
            ...frame(-3.5, 2),
            ...dots(-3.5, 2, 0, 7),
          ],
        },
        {
          say: r`I'll write all the pairs that make ten on the board: one and nine, two and eight, three and seven, four and six, five and five. Today they'll be our magic key. Let's remember one more thing: thirteen is a full frame and three more counters — that's ten plus three.`,
          board: [
            {
              type: 'write',
              text: r`$1 + 9$, $\ 2 + 8$, $\ 3 + 7$, $\ 4 + 6$, $\ 5 + 5$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$13 = 10 + 3$, $\quad 17 = 10 + 7$` },
            ...frame(-7.2, 1.5),
            ...dots(-7.2, 1.5, 0, 10),
            ...frame(0.2, 1.5),
            ...dots(0.2, 1.5, 0, 3),
            { type: 'point', at: [0, -3], label: '10 + 3 = 13' },
          ],
        },
        {
          say: r`Let's check. Which number do we add to six to make ten? Remember the pairs.`,
          board: [{ type: 'write', text: r`$6 + \ ? = 10$`, color: RED }],
          check: {
            question: r`$6 + \ ? = 10$. Which number is missing?`,
            choices: ['$3$', '$4$', '$5$', '$6$'],
            answerIndex: 1,
            explanation: r`$6 + 4 = 10$. The others don't work: $6 + 3 = 9$, $\ 6 + 5 = 11$, $\ 6 + 6 = 12$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Anvar had $9$ pencils. His mum bought him $4$ more pencils. How many pencils does Anvar have now?
\end{example}
\begin{example}
There were $13$ balloons at the party. $5$ of them flew away. How many balloons are left?
\end{example}
Counting one by one takes a long time and it's easy to get mixed up. Today we'll learn a quick and reliable way.`,
      steps: [
        {
          say: r`Anvar had nine pencils. His mum bought him four more. How many pencils does he have now? If we count on our fingers — nine fingers are busy, and there's only one finger left to add four. We've run out of fingers!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$9$ pencils and $4$ more`, color: BLUE },
            { type: 'write', text: r`$9 + 4 = \ ?$` },
            ...range(0, 9).map(
              (i): A => ({ type: 'line', from: [-7 + i, 3], to: [-7 + i, 0], color: BLUE }),
            ),
            ...range(0, 4).map(
              (i): A => ({ type: 'line', from: [3 + i, 3], to: [3 + i, 0], color: RED }),
            ),
          ],
        },
        {
          say: r`Here's another problem. There were thirteen balloons at the party, and five of them flew away. How many are left? Counting the balloons one by one takes a long time, and it's easy to get mixed up. Today we'll learn to solve facts like these quickly and without mistakes. Our helper is the number ten.`,
          board: [
            { type: 'write', text: r`$13$ balloons, $5$ flew away`, color: BLUE },
            { type: 'write', text: r`$13 - 5 = \ ?$` },
            ...range(0, 13).map((i): A => ({ type: 'circle', center: [-6 + i, 2], r: 0.4 })),
            ...range(0, 13).map((i): A => ({ type: 'line', from: [-6 + i, 1.6], to: [-6 + i, 0] })),
            { type: 'write', text: 'Our helper is 10', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`We take two ten frames. We put $9$ counters in the first one. Of the $4$ squares, \emph{one} fills the first frame, and the other $3$ go into the second frame:
\[ 9 + 4 = 9 + 1 + 3 = 10 + 3 = 13. \]
In the same way: $7 + 5 = 7 + 3 + 2 = 10 + 2 = 12$.`,
      steps: [
        {
          say: r`Let's look at it in the ten frame. The first frame has nine counters — Anvar's pencils. We draw the four new pencils as squares. The first frame has one empty box — one square goes there, and the frame is full! The other three go into the second frame. Ten and three make thirteen!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$9 + 4$`, color: BLUE },
            { type: 'write', text: r`$4 = 1 + 3$` },
            { type: 'write', text: r`$9 + 1 = 10$, $\quad 10 + 3 = 13$`, color: GREEN },
            { type: 'underline', color: GREEN },
            ...frame(-7.2, 2),
            ...dots(-7.2, 2, 0, 9),
            ...squares(-7.2, 2, 9, 10),
            ...frame(0.2, 2),
            ...squares(0.2, 2, 0, 3),
          ],
        },
        {
          say: r`One more: seven plus five. How many does seven need to make ten? Three. So we split five into three and two. Seven plus three is ten, and ten plus two is twelve. See? Every time, we fill the frame first, then add the rest.`,
          board: [
            { type: 'write', text: r`$7 + 5$`, color: BLUE },
            { type: 'write', text: r`$5 = 3 + 2$` },
            { type: 'write', text: r`$7 + 3 = 10$, $\quad 10 + 2 = 12$`, color: GREEN },
            ...frame(-7.2, 2),
            ...dots(-7.2, 2, 0, 7),
            ...squares(-7.2, 2, 7, 10),
            ...frame(0.2, 2),
            ...squares(0.2, 2, 0, 2),
          ],
        },
        {
          say: r`Now you try: nine plus six. How many does nine need to make ten? Split the six to match.`,
          board: [{ type: 'write', text: r`$9 + 6 = \ ?$`, color: RED }],
          check: {
            question: r`What is $9 + 6$?`,
            choices: ['$14$', '$15$', '$16$', '$13$'],
            answerIndex: 1,
            explanation: r`$6 = 1 + 5$: $\ 9 + 1 = 10$, $\ 10 + 5 = 15$. ($14 = 9 + 5$, $\ 16 = 9 + 7$, $\ 13 = 9 + 4$.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}[Adding across ten]
\begin{enumerate}
\item Find how many the first number needs to make $10$.
\item Split the second number into that many and the rest.
\item First make $10$, then add the rest.
\end{enumerate}
\end{rule}
\begin{rule}[Subtracting across ten]
First take away the ones to get back to $10$, then take the rest away from $10$: $\ 13 - 5 = 13 - 3 - 2 = 10 - 2 = 8$.
\end{rule}
\textbf{Why does this help?} “Ten and three more” is thirteen — we can say it straight away without working it out. Taking away from $10$ is easy too, because we know the pairs that make $10$. $10$ is a handy stop along the way.

If we swap the numbers we add, the total stays the same: $4 + 9 = 9 + 4$. It's easier to start with the bigger one.`,
      steps: [
        {
          say: r`Now let's say the rule. To add across ten: first, find how many the first number needs to make ten. Second, split the second number into that many and the rest. Third, make ten first, then add the rest.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The adding rule', color: BLUE },
            { type: 'write', text: '1) How many to make 10?' },
            { type: 'write', text: '2) Split the second number' },
            { type: 'write', text: '3) First 10, then the rest' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Why do we do it this way? Look at the number line. From eight to ten is two steps — one small jump. After ten, three more steps — thirteen. Ten is a handy stop along the way: once we reach ten, we just say “ten and three more” — no need to count.`,
          board: [
            { type: 'write', text: r`$8 + 5 = 8 + 2 + 3 = 13$`, color: GREEN },
            { type: 'write', text: '10 is a handy stop', color: RED },
            ...numberLine(-1),
            ...hop(8, 10, -1, RED),
            ...hop(10, 13, -1, BLUE),
            { type: 'point', at: [X(8), 1.5], label: '+2' },
            { type: 'point', at: [X(12), 1.5], label: '+3' },
          ],
        },
        {
          say: r`Subtracting works the same way, we just go backwards. We take five away from thirteen. First we go back to ten — to do that, we take away three. Two more are left from the five: ten take away two is eight. So thirteen minus five is eight. Eight balloons are left!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The subtracting rule', color: BLUE },
            { type: 'write', text: 'First go back to 10, then take away the rest' },
            { type: 'write', text: r`$13 - 5 = 13 - 3 - 2 = 10 - 2 = 8$`, color: GREEN },
            { type: 'box', color: RED },
            ...numberLine(-1),
            ...hop(13, 10, -1, RED),
            ...hop(10, 8, -1, BLUE),
            { type: 'point', at: [X(12), 1.5], label: '−3' },
            { type: 'point', at: [X(9), 1.5], label: '−2' },
          ],
        },
        {
          say: r`One more secret: if we swap the numbers we add, the total stays the same. Four plus nine is the same as nine plus four. It's easier to start with the bigger one. So, what is four plus nine?`,
          board: [
            { type: 'write', text: r`$4 + 9 = 9 + 4$`, color: BLUE },
            { type: 'write', text: r`$4 + 9 = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $4 + 9$?`,
            choices: ['$12$', '$13$', '$14$', '$5$'],
            answerIndex: 1,
            explanation: r`$4 + 9 = 9 + 4 = 9 + 1 + 3 = 13$. ($5$ is the difference $9 - 4$, not the sum; $12$ and $14$ are one off.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{example}
Work out $14 - 6$.
\end{example}
\begin{solution}
$6 = 4 + 2$. $\ 14 - 4 = 10$, $\ 10 - 2 = 8$. \textbf{Check:} $8 + 6 = 14$.
\end{solution}
\textbf{The number house.} The three numbers $13$, $8$, $5$ give four facts:
\[ 8 + 5 = 13, \quad 5 + 8 = 13, \quad 13 - 5 = 8, \quad 13 - 8 = 5. \]
We can always check subtracting by adding: if we add the answer and the number we took away, we get the number we started with.`,
      steps: [
        {
          say: r`Let's see subtracting in the frame: fourteen minus six. A full frame and four more counters. We take away six of them. First we cross out the four counters on their own — ten are left. Then we take two more from the full frame — eight are left.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$14 - 6$, $\quad 6 = 4 + 2$`, color: BLUE },
            { type: 'write', text: r`$14 - 4 = 10$, $\quad 10 - 2 = 8$`, color: GREEN },
            ...frame(-7.2, 2),
            ...dots(-7.2, 2, 0, 10),
            ...crosses(-7.2, 2, 8, 10),
            ...frame(0.2, 2),
            ...dots(0.2, 2, 0, 4),
            ...crosses(0.2, 2, 0, 4),
          ],
        },
        {
          say: r`Let's check the answer. If we add six to eight, we should get fourteen. Eight plus two is ten, and four more is fourteen. Correct! And here is a number house: thirteen on the roof, eight and five downstairs. One house gives us four facts: two adding facts and two subtracting facts.`,
          board: [
            { type: 'write', text: r`Check: $8 + 6 = 14$ ✓`, color: GREEN },
            { type: 'write', text: r`$8 + 5 = 13$, $\ 5 + 8 = 13$` },
            { type: 'write', text: r`$13 - 5 = 8$, $\ 13 - 8 = 5$` },
            { type: 'box', color: BLUE },
            {
              type: 'polygon',
              points: [
                [0, 5],
                [-3.5, 2],
                [3.5, 2],
              ],
              labels: ['13', '', ''],
            },
            {
              type: 'polygon',
              points: [
                [-3, 2],
                [3, 2],
                [3, -2],
                [-3, -2],
              ],
            },
            { type: 'line', from: [0, 2], to: [0, -2] },
            { type: 'point', at: [-1.5, -0.3], label: '8' },
            { type: 'point', at: [1.5, -0.3], label: '5' },
          ],
        },
        {
          say: r`Now you: fifteen minus seven. First go back to ten — how many do you take away for that? Then take the rest of the seven away from ten.`,
          board: [{ type: 'write', text: r`$15 - 7 = \ ?$`, color: RED }],
          check: {
            question: r`What is $15 - 7$?`,
            choices: ['$7$', '$8$', '$9$', '$22$'],
            answerIndex: 1,
            explanation: r`$7 = 5 + 2$: $\ 15 - 5 = 10$, $\ 10 - 2 = 8$. Check: $8 + 7 = 15$. ($7 + 7 = 14$, $\ 9 + 7 = 16$; $22$ — the numbers were added.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$7 + 6$.
\end{example}
\begin{solution}
$6 = 3 + 3$: $\ 7 + 3 = 10$, $\ 10 + 3 = 13$.
\end{solution}
\begin{example}
$16 - 9$.
\end{example}
\begin{solution}
$9 = 6 + 3$: $\ 16 - 6 = 10$, $\ 10 - 3 = 7$. Check: $7 + 9 = 16$.
\end{solution}
\begin{example}
Malika has $9$ red tulips and $7$ yellow tulips. How many tulips does she have altogether?
\end{example}
\begin{solution}
$9 + 7 = 9 + 1 + 6 = 16$ tulips.
\end{solution}
\begin{example}
There were $12$ passengers on a bus. $5$ of them got off at a stop. How many passengers are left?
\end{example}
\begin{solution}
$12 - 5 = 12 - 2 - 3 = 7$ passengers.
\end{solution}
\begin{example}
Which number makes this true: $\square + 6 = 14$?
\end{example}
\begin{solution}
To find a missing addend, we take the known addend away from the total: $14 - 6 = 8$. Check: $8 + 6 = 14$.
\end{solution}`,
      steps: [
        {
          say: r`Now let's solve some examples, from easy to harder. The first one: seven plus six. Seven needs three to make ten. We split six into three and three. Seven plus three is ten, and ten plus three is thirteen.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $7 + 6$, $\quad 6 = 3 + 3$`, color: BLUE },
            { type: 'write', text: r`$7 + 3 = 10$, $\ 10 + 3 = 13$`, color: GREEN },
          ],
        },
        {
          say: r`The second one: sixteen minus nine. To go back from sixteen to ten, we take away six. Three more are left from the nine: ten minus three is seven. Let's check: seven plus nine is sixteen. Very good!`,
          board: [
            { type: 'write', text: r`2) $16 - 9$, $\quad 9 = 6 + 3$`, color: BLUE },
            { type: 'write', text: r`$16 - 6 = 10$, $\ 10 - 3 = 7$`, color: GREEN },
            { type: 'write', text: r`Check: $7 + 9 = 16$ ✓` },
          ],
        },
        {
          say: r`The third one is a story problem. Malika's vase has nine red tulips and seven yellow tulips. How many tulips altogether? The word “altogether” tells us to add. Work it out!`,
          board: [
            { type: 'write', text: r`3) $9$ red and $7$ yellow tulips`, color: BLUE },
            { type: 'write', text: r`Altogether: $9 + 7 = \ ?$` },
            ...range(0, 9).map((i): A => ({ type: 'circle', center: [-7.5 + i, 2], r: 0.4 })),
            ...range(0, 9).map(
              (i): A => ({ type: 'line', from: [-7.5 + i, 1.6], to: [-7.5 + i, 0], color: GREEN }),
            ),
            ...range(0, 7).map((i): A => ({ type: 'circle', center: [1.5 + i, 2], r: 0.4 })),
            ...range(0, 7).map(
              (i): A => ({ type: 'line', from: [1.5 + i, 1.6], to: [1.5 + i, 0], color: GREEN }),
            ),
          ],
          check: {
            question: 'How many tulips does Malika have altogether?',
            choices: ['$15$', '$16$', '$17$', '$2$'],
            answerIndex: 1,
            explanation: r`$7 = 1 + 6$: $\ 9 + 1 = 10$, $\ 10 + 6 = 16$. ($15 = 9 + 6$, $\ 17 = 10 + 7$ — one tulip was counted twice; $2$ is the difference.)`,
          },
        },
        {
          say: r`The fourth one. There were twelve passengers on a bus, and five got off at a stop. How many passengers are left? “Got off” and “left” tell us to subtract. First go back to ten, then take away the rest.`,
          board: [
            { type: 'write', text: r`4) $12$ passengers, $5$ got off`, color: BLUE },
            { type: 'write', text: r`$12 - 5 = \ ?$` },
          ],
          check: {
            question: 'How many passengers are left on the bus?',
            choices: ['$7$', '$8$', '$17$', '$6$'],
            answerIndex: 0,
            explanation: r`$5 = 2 + 3$: $\ 12 - 2 = 10$, $\ 10 - 3 = 7$. Check: $7 + 5 = 12$. ($17$ — the numbers were added; $8 + 5 = 13$, $\ 6 + 5 = 11$.)`,
          },
        },
        {
          say: r`And the hardest one. A number is hiding in the box: if we add six to it, we get fourteen. Which number is it? A hint: remember the number house — fourteen on the roof, six and the hidden number downstairs.`,
          board: [
            { type: 'write', text: r`5) $\square + 6 = 14$`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [0, 5],
                [-3.5, 2],
                [3.5, 2],
              ],
              labels: ['14', '', ''],
            },
            {
              type: 'polygon',
              points: [
                [-3, 2],
                [3, 2],
                [3, -2],
                [-3, -2],
              ],
            },
            { type: 'line', from: [0, 2], to: [0, -2] },
            { type: 'point', at: [-1.5, -0.3], label: '?' },
            { type: 'point', at: [1.5, -0.3], label: '6' },
          ],
          check: {
            question: r`$\square + 6 = 14$. Which number goes in the box?`,
            choices: ['$8$', '$20$', '$7$', '$9$'],
            answerIndex: 0,
            explanation: r`$14 - 6 = 8$, check: $8 + 6 = 14$. ($20 = 14 + 6$ — the numbers were added; $7 + 6 = 13$, $\ 9 + 6 = 15$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Splitting the second number wrongly: “$9 + 4 = 9 + 1 + 1 = 11$” is \emph{wrong}, because $1 + 1 = 2$, not four. Correct: $4 = 1 + 3$, $\ 9 + 4 = 13$.
\end{remark}
\begin{remark}[Mistake 2]
Subtracting the digits the wrong way round: “$13 - 5 = 12$” is \emph{wrong}. The child couldn't take $5$ from $3$, so they wrote $5 - 3 = 2$. The answer must be less than $13$, and even less than $10$: $13 - 5 = 8$.
\end{remark}
\begin{remark}[Mistake 3]
Starting to count on the number itself: counting $8 + 4$ as “eight, nine, ten, eleven” and saying $11$. We start counting from the next number: “nine, ten, eleven, twelve” — $12$.
\end{remark}`,
      steps: [
        {
          say: r`Now let's look at some mistakes that happen a lot. The first one: in nine plus four, splitting four into one and one. But one and one make two, not four! Four is one and three. The second mistake: in thirteen minus five, you can't take five from three, so someone takes three from five and writes twelve. Think about it: if we take five away from thirteen, can twelve be left? No — the answer is even less than ten: it's eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$9 + 4 = 9 + 1 + 1 = 11$ ✗`, color: RED },
            { type: 'write', text: r`Correct: $4 = 1 + 3$, $\ 9 + 4 = 13$`, color: GREEN },
            { type: 'write', text: r`$13 - 5 = 12$ ✗`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`Correct: $13 - 3 - 2 = 8$`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake: starting to count on the number itself. Counting eight plus four on fingers: “eight, nine, ten, eleven”. That's wrong! We already have eight, so we start counting from the next number: nine, ten, eleven, twelve. On the number line, four steps take us from eight to twelve.`,
          board: [
            { type: 'write', text: r`$8 + 4$: “8, 9, 10, 11” ✗`, color: RED },
            { type: 'write', text: r`“9, 10, 11, 12” → $12$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
            ...numberLine(-1),
            ...hop(8, 9, -1, BLUE),
            ...hop(9, 10, -1, BLUE),
            ...hop(10, 11, -1, BLUE),
            ...hop(11, 12, -1, BLUE),
          ],
        },
        {
          say: r`Now you're the judge. Four children wrote seven plus five in different ways. Which one is completely correct?`,
          board: [{ type: 'write', text: r`$7 + 5$ — which one is correct?`, color: RED }],
          check: {
            question: 'Which one is correct?',
            choices: [
              r`$7 + 5 = 7 + 3 + 2 = 12$`,
              r`$7 + 5 = 7 + 3 + 3 = 13$`,
              r`$7 + 5 = 11$`,
              r`$7 + 5 = 10 + 5 = 15$`,
            ],
            answerIndex: 0,
            explanation: r`$5 = 3 + 2$, so $7 + 3 = 10$, $\ 10 + 2 = 12$. In the second one $3 + 3 = 6$, not five; in the third one the counting started on the number itself; in the fourth one the three added to seven was not taken from the five.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Pairs that make $10$: $1 + 9$, $2 + 8$, $3 + 7$, $4 + 6$, $5 + 5$.
\item Adding: first make $10$, then add the rest: $9 + 4 = 9 + 1 + 3 = 13$.
\item Subtracting: first go back to $10$, then take away the rest: $13 - 5 = 13 - 3 - 2 = 8$.
\item We check subtracting by adding: $8 + 5 = 13$.
\end{itemize}
\textbf{Next topic:} adding and subtracting within $100$ — tens will help us there too.`,
      steps: [
        {
          say: r`What did we learn today? Ten is a handy stop. When adding, we make ten first, then add the rest. When subtracting, we go back to ten first, then take away the rest. And we check the answer with the opposite operation.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`Adding: $9 + 4 = 9 + 1 + 3 = 13$` },
            { type: 'write', text: r`Subtracting: $13 - 5 = 13 - 3 - 2 = 8$` },
            { type: 'write', text: r`Check: $8 + 5 = 13$`, color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Learn the pairs that make ten really well — you'll need them every day. In the next lessons, tens will help us in just the same way with numbers up to a hundred. You worked really hard today — well done!`,
          board: [
            {
              type: 'write',
              text: r`$1 + 9$, $\ 2 + 8$, $\ 3 + 7$, $\ 4 + 6$, $\ 5 + 5$`,
              color: GREEN,
            },
            { type: 'write', text: 'Next: adding and subtracting within 100', color: GRAY },
          ],
        },
      ],
    },
  ],
};
