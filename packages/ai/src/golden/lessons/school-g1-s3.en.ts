import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** A row of n small circles starting at x0, step dx. */
const row = (n: number, y: number, x0 = -6, dx = 1.8, rad = 0.6) =>
  Array.from({ length: n }, (_, i) => ({
    type: 'circle' as const,
    center: [x0 + i * dx, y] as P,
    r: rad,
  }));
/** Ten frame: a 2×5 frame with n counters (filled row by row), top-left cell centre at (x0, y0). */
const tenFrame = (n: number, x0: number, y0: number) => [
  {
    type: 'polygon' as const,
    points: [
      [x0 - 0.75, y0 + 0.75],
      [x0 + 6.75, y0 + 0.75],
      [x0 + 6.75, y0 - 2.25],
      [x0 - 0.75, y0 - 2.25],
    ] as P[],
  },
  { type: 'line' as const, from: [x0 - 0.75, y0 - 0.75] as P, to: [x0 + 6.75, y0 - 0.75] as P },
  ...Array.from({ length: n }, (_, i) => ({
    type: 'circle' as const,
    center: [x0 + (i % 5) * 1.5, y0 - Math.floor(i / 5) * 1.5] as P,
    r: 0.55,
  })),
];
/** Number line 10..20 at height y. */
const numberLine20 = (y: number) => [
  { type: 'line' as const, from: [-8, y] as P, to: [8, y] as P },
  ...Array.from({ length: 11 }, (_, k) => ({
    type: 'point' as const,
    at: [-7.5 + 1.5 * k, y] as P,
    label: String(10 + k),
  })),
];

/** Grade 1. Numbers to 20, adding and subtracting across ten — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g1-s3',
  locale: 'en',
  grade: 1,
  plan: {
    title: 'Numbers to 20: Tens and Ones',
    objectives: [
      'Reads, writes and counts the numbers from 11 to 20',
      'Splits a two-digit number into tens and ones: 14 = 10 + 4',
      'Knows the number bonds to 10 (1 + 9, 2 + 8, …, 5 + 5)',
      'Adds across ten: 8 + 5 = 13',
      'Subtracts across ten: 14 − 6 = 8',
    ],
    prerequisites: ['Counting and comparing to 10', 'Addition and subtraction within 10'],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Let's Remember 10",
        goal: "Refresh 10 and its number bonds, the key to today's lesson",
        keyPoints: ['Two hands have 10 fingers', '10 = 1 + 9 = 2 + 8 = 3 + 7 = 4 + 6 = 5 + 5'],
        exampleIdeas: ['7 + 3 = 10', '6 + ? = 10'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "What If We Don't Have Enough Fingers?",
        goal: 'Why we need to count and write more than 10 objects',
        keyPoints: [
          'A box has 13 pencils: our fingers are not enough',
          'If we tie 10 of them into a bundle, counting is easy',
        ],
        exampleIdeas: ['13 pencils = 1 bundle and 3 more'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'The Ten Frame',
        goal: 'See that the numbers 11–20 are made of one full ten and some ones',
        keyPoints: [
          '10 counters make a full frame, one ten',
          '14 = a full frame and 4 more = 10 + 4',
          '20 is two full frames',
        ],
        exampleIdeas: ['14 = 10 + 4', '17 = 10 + 7', '20 = 10 + 10'],
      },
      {
        id: 'tens',
        kind: 'define',
        title: 'Tens and Ones',
        goal: 'How we write a number: tens on the left, ones on the right; the number line 10–20',
        keyPoints: [
          '10 ones = 1 ten',
          'The left digit shows the tens, the right digit shows the ones',
          'We read them: eleven, twelve, …, twenty',
          'On the number line the next number is one more',
        ],
        exampleIdeas: ['16 is 1 ten and 6 ones', '15, 16, 17'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Crossing Ten',
        goal: 'When the sum is more than 10, first make 10; when subtracting, first go down to 10',
        keyPoints: [
          'Adding: first make 10, then add the rest',
          'Subtracting: first subtract down to 10, then subtract the rest',
          'For this we need to know the number bonds to 10',
        ],
        exampleIdeas: ['8 + 5 = 8 + 2 + 3 = 13', '14 − 6 = 14 − 4 − 2 = 8'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: From Easy to Harder',
        goal: 'Step by step: tens + ones → no crossing → adding across ten → subtracting across ten → word problem → riddle',
        keyPoints: [
          'Adding to 10 and getting back to 10',
          'Adding without crossing ten',
          'Adding across ten',
          'Subtracting across ten',
          'The balloons problem',
          'The hidden number',
        ],
        exampleIdeas: [
          '10 + 6 = 16, 17 − 7 = 10',
          '13 + 4 = 17',
          '9 + 4 = 13',
          '15 − 7 = 8',
          '7 + 6 = 13',
          '8 + ? = 15',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Be Careful: Common Mistakes',
        goal: 'Fix mistakes with the order of digits and with crossing ten',
        keyPoints: [
          'Writing 12 as 21',
          'In 8 + 5, reaching 10 and forgetting the other 3',
          'In 14 − 6, subtracting only 4 and stopping',
        ],
        exampleIdeas: ['21 ✗ → 12', '8 + 5 = 10 ✗', '14 − 6 = 10 ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring together what we learned in the lesson',
        keyPoints: [
          'The numbers from 11 to 20 are made of one ten and some ones: for example, 14 = 10 + 4, and 20 is two tens.',
          'When we write a number, the left digit shows the tens and the right digit shows the ones.',
          'If the sum is more than 10, we first make 10; when subtracting, we first go down to 10, and then we add or subtract the rest.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`We have $10$ fingers on our two hands. $10$ is the most important number in today's lesson!
\begin{rule}[number bonds to 10]
$10$ can be split into two numbers:
\[ 1+9,\quad 2+8,\quad 3+7,\quad 4+6,\quad 5+5. \]
\end{rule}
\begin{example}
We fold down $7$ fingers. How many fingers are still up? $7+3=10$, so $3$.
\end{example}`,
      steps: [
        {
          say: r`Hello, my friend! Show me both your hands: ten fingers. Now fold down seven fingers. How many fingers are still standing up? Three! So seven and three together make ten.`,
          board: [
            { type: 'write', text: "Let's remember 10", color: BLUE },
            { type: 'write', text: '$7 + 3 = 10$' },
            { type: 'write', text: r`$1 + 9,\ 2 + 8,\ 3 + 7,\ 4 + 6,\ 5 + 5$`, color: GREEN },
            { type: 'box', color: GREEN },
            ...tenFrame(10, -3, -3),
          ],
        },
        {
          say: r`Remember these pairs that make ten. Today they will be our magic key. Now answer this: what do we add to six to make ten?`,
          board: [{ type: 'write', text: r`$6 + \square = 10$`, color: RED }],
          check: {
            question: r`$6 + \square = 10$. Which number is in the box?`,
            choices: ['4', '3', '5'],
            answerIndex: 0,
            explanation: r`Count on from $6$: "$7, 8, 9, 10$", that is $4$ steps. $6+4=10$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[pencils]
There are $13$ pencils in a box. But we only have $10$ fingers. How can we count the pencils quickly and write the number?
\end{example}
Idea: we tie $10$ pencils together with a rubber band into a \textbf{bundle}. One bundle and $3$ more pencils make $13$.`,
      steps: [
        {
          say: r`Now here's an interesting question. There are thirteen pencils in a box. But we only have ten fingers, and that's not enough! How do we count them, and how do we write the number?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Pencils in a box', color: BLUE },
            ...Array.from({ length: 13 }, (_, i) => ({
              type: 'line' as const,
              from: [-7 + i * 1.1, -4] as P,
              to: [-7 + i * 1.1, 0] as P,
            })),
            { type: 'write', text: 'Not enough fingers! What do we do?', color: RED },
          ],
        },
        {
          say: r`Here's what clever people do: they tie ten pencils together with a rubber band to make one bundle. Look: one bundle and three more pencils. This number is thirteen. Today we will learn numbers like this!`,
          board: [
            { type: 'newPage' },
            ...Array.from({ length: 10 }, (_, i) => ({
              type: 'line' as const,
              from: [-7 + i * 0.5, -3] as P,
              to: [-7 + i * 0.5, 1] as P,
            })),
            { type: 'line', from: [-7.3, -1], to: [-2.2, -1], color: RED },
            ...Array.from({ length: 3 }, (_, i) => ({
              type: 'line' as const,
              from: [1 + i * 1.5, -3] as P,
              to: [1 + i * 1.5, 1] as P,
            })),
            { type: 'write', text: '1 bundle (10) and 3 more = 13', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`A \textbf{ten frame} has $2$ rows with $5$ boxes in each row, $10$ boxes altogether. A full frame is \textbf{one ten}.

A full frame and $4$ more counters make $14$: $14 = 10 + 4$.

A full frame and $7$ more make $17$: $17 = 10 + 7$.

Two full frames make $20$: $20 = 10 + 10$.`,
      steps: [
        {
          say: r`This is a ten frame: two rows with five boxes in each. When all ten boxes are filled, we have one full ten. Next to it there are four more counters. How many altogether? Ten and four more make fourteen!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The ten frame', color: BLUE },
            ...tenFrame(10, -7, 1),
            ...row(4, 1, 2, 1.5, 0.55),
            { type: 'write', text: '10 and 4 make fourteen' },
            { type: 'formula', latex: r`14 = 10 + 4` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`One more: a full frame and seven counters. Ten and seven make seventeen. Look, the number seventeen itself is written with a one and a seven! The one means one full frame, and the seven means the extra counters.`,
          board: [
            { type: 'newPage' },
            ...tenFrame(10, -7, 3),
            ...tenFrame(7, 1, 3),
            { type: 'formula', latex: r`17 = 10 + 7` },
            { type: 'write', text: '1 is one full frame, 7 is the extra counters' },
          ],
        },
        {
          say: r`And what if both frames are full? Ten and ten make twenty. Twenty is two full tens. Now you tell me: one full frame and six counters, which number is that?`,
          board: [
            { type: 'newPage' },
            ...tenFrame(10, -7, 3),
            ...tenFrame(10, 1, 3),
            { type: 'formula', latex: r`20 = 10 + 10` },
            { type: 'write', text: 'Twenty is two tens', color: GREEN },
          ],
          check: {
            question: 'One full ten frame and 6 more counters. Which number is that?',
            choices: ['16', '61', '6'],
            answerIndex: 0,
            explanation: r`$10+6=16$: one ten and $6$ ones.`,
          },
        },
      ],
    },
    /* 4. tens (define) */
    {
      materialLatex: r`\begin{definition}
$10$ ones make \textbf{one ten}. The numbers from $11$ to $19$ are made of $1$ ten and some ones. $20$ is two tens.
\end{definition}
\begin{rule}[writing numbers]
In a two-digit number the \textbf{left} digit shows the tens and the \textbf{right} digit shows the ones:
\[ 16 = 10 + 6 \quad (1 \text{ ten},\ 6 \text{ ones}). \]
\end{rule}
\textbf{Reading:} $11$ is eleven, $12$ is twelve, $13$ is thirteen, \dots, $19$ is nineteen, $20$ is twenty.

\textbf{The number line:} $10, 11, 12, \dots, 20$. Each next number is one more: $17$ comes after $16$, and $15$ comes before $16$.`,
      steps: [
        {
          say: r`Now let's say the rule clearly. Ten ones make one ten. When we write sixteen, the one on the left means one ten, and the six on the right means six ones. The tens are always written on the left!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '10 ones = 1 ten', color: BLUE },
            { type: 'formula', latex: r`16 = 10 + 6` },
            { type: 'write', text: 'Tens on the left, ones on the right', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`How do we read these numbers? Eleven, twelve, thirteen, fourteen, and so on up to twenty. Look at the number line from ten to twenty. Seventeen comes after sixteen, and fifteen comes before it.`,
          board: [
            { type: 'write', text: '11 eleven, 12 twelve, ... 20 twenty' },
            ...numberLine20(-3),
            { type: 'write', text: '15, 16, 17 are neighbours', color: GREEN },
          ],
        },
        {
          say: r`Let's check. How many ones are there in the number eighteen? Look at the digits: which digit is on the right?`,
          board: [{ type: 'write', text: '18: how many tens, how many ones?', color: RED }],
          check: {
            question: 'How many ones are there in the number 18?',
            choices: ['8', '1', '18'],
            answerIndex: 0,
            explanation: r`$18 = 10 + 8$: $1$ ten and $8$ ones. The ones are the right digit.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[adding across ten]
If the sum is more than $10$: first \textbf{make $10$}, then add the rest.
\[ 8 + 5 = 8 + 2 + 3 = 10 + 3 = 13. \]
\end{rule}
\begin{rule}[subtracting across ten]
First \textbf{subtract down to $10$}, then subtract the rest.
\[ 14 - 6 = 14 - 4 - 2 = 10 - 2 = 8. \]
\end{rule}
\begin{remark}
For this we need the number bonds to $10$: $8$ needs $2$ more to make $10$, so $5 = 2 + 3$; from $14$ down to $10$ is $4$, so $6 = 4 + 2$.
\end{remark}`,
      steps: [
        {
          say: r`Now for the most interesting trick: crossing ten. Eight plus five. The frame has eight counters, so it needs two more to be full. We split five into two and three: the two fill the frame and the three stay outside. Ten and three make thirteen!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$8 + 5$: first make 10', color: BLUE },
            ...tenFrame(10, -7, 1),
            { type: 'line', from: [-3.2, -1.6], to: [-0.3, -1.6], color: RED },
            ...row(3, 1, 2, 1.5, 0.55),
            { type: 'write', text: '$8 + 2 = 10$, then $3$ more: $10 + 3 = 13$', color: GREEN },
          ],
        },
        {
          say: r`Subtraction works the same way. Fourteen minus six. First we go down to ten: fourteen minus four is ten. From the six, two more are left: ten minus two is eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$14 - 6$: first go down to 10', color: BLUE },
            { type: 'write', text: '$6 = 4 + 2$' },
            { type: 'write', text: '$14 - 4 = 10$' },
            { type: 'write', text: '$10 - 2 = 8$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's put the rule in a box: when we add, we first make ten; when we subtract, we first go down to ten. Now you try: seven plus five. How many does seven need to make ten?`,
          board: [
            { type: 'write', text: 'First to 10, then the rest!', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$7 + 5 = \ ?$` },
          ],
          check: {
            question: r`What does $7 + 5$ equal?`,
            choices: ['12', '10', '13'],
            answerIndex: 0,
            explanation: r`$7+3=10$, $5=3+2$, $10+2=12$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Work out: $10 + 6$ and $17 - 7$.
\end{example}
\begin{solution}
$10+6=16$ (one ten and $6$ ones). $17-7=10$ (we took away the ones, and the ten is left).
\end{solution}
\begin{example}
Work out: $13 + 4$.
\end{example}
\begin{solution}
The ten stays the same, and we add the ones: $3+4=7$. $13+4=17$.
\end{solution}
\begin{example}
Work out: $9 + 4$.
\end{example}
\begin{solution}
$9+1=10$, $4=1+3$, $10+3=13$.
\end{solution}
\begin{example}
Work out: $15 - 7$.
\end{example}
\begin{solution}
$7=5+2$: $15-5=10$, $10-2=8$.
\end{solution}
\begin{example}[balloons]
At a party there were $7$ red balloons and $6$ blue balloons. How many balloons were there altogether?
\end{example}
\begin{solution}
$7+6$: $7+3=10$, $6=3+3$, $10+3=13$. Answer: $13$ balloons.
\end{solution}
\begin{example}[the hidden number]
$8 + \square = 15$.
\end{example}
\begin{solution}
From $8$ to $10$ is $2$, and from $10$ to $15$ is $5$. Altogether $2+5=7$. Check: $8+7=15$.
\end{solution}`,
      steps: [
        {
          say: r`Now for some examples, from easy to harder. The first one is very easy: ten plus six is one ten and six ones, sixteen. Seventeen minus seven: we took away the ones, and the ten is left, ten.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $10 + 6 = 16$', color: GREEN },
            { type: 'write', text: '$17 - 7 = 10$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Number two: thirteen plus four. Here we don't need to cross ten: the ten stays where it is, and we add the ones. Three plus four is seven. So the answer is seventeen.`,
          board: [
            { type: 'write', text: '2) $13 + 4$', color: BLUE },
            { type: 'write', text: 'Ones: $3 + 4 = 7$' },
            { type: 'write', text: '$13 + 4 = 17$', color: GREEN },
          ],
        },
        {
          say: r`Number three: nine plus four. Nine needs one more to make ten. We split four into one and three. Nine plus one is ten, and ten plus three is thirteen.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) $9 + 4$', color: BLUE },
            ...tenFrame(10, -7, 0),
            { type: 'line', from: [-1.6, -2.6], to: [-0.4, -2.6], color: RED },
            ...row(3, 0, 2, 1.5, 0.55),
            { type: 'write', text: '$9 + 1 = 10$, $10 + 3 = 13$', color: GREEN },
          ],
          check: {
            question: r`What does $8 + 6$ equal?`,
            choices: ['14', '12', '13'],
            answerIndex: 0,
            explanation: r`$8+2=10$, $6=2+4$, $10+4=14$.`,
          },
        },
        {
          say: r`Number four is a subtraction: fifteen minus seven. First we go down to ten: fifteen minus five is ten. From the seven, two more are left: ten minus two is eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) $15 - 7$', color: BLUE },
            { type: 'write', text: '$7 = 5 + 2$' },
            { type: 'write', text: '$15 - 5 = 10$' },
            { type: 'write', text: '$10 - 2 = 8$', color: GREEN },
            { type: 'write', text: 'Check: $8 + 7 = 15$ ✓' },
          ],
        },
        {
          say: r`Number five is a word problem. At a party there were seven red balloons and six blue balloons. How many altogether? We add three to seven to make ten, and three more are left from the six. Ten plus three makes thirteen balloons!`,
          board: [
            { type: 'write', text: '5) 7 red, 6 blue balloons. Altogether?', color: BLUE },
            { type: 'write', text: '$7 + 3 = 10$, $6 = 3 + 3$' },
            { type: 'write', text: '$10 + 3 = 13$ balloons', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`And the last one is a riddle. Which number do we add to eight to get fifteen? Let's hop along the number line: from eight to ten is two steps, and from ten to fifteen is five steps. Seven altogether!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '6) The hidden number', color: BLUE },
            { type: 'formula', latex: r`8 + \square = 15` },
            { type: 'write', text: r`$8 \to 10$: 2 steps, $10 \to 15$: 5 steps` },
            { type: 'write', text: '$2 + 5 = 7$, so $8 + 7 = 15$', color: GREEN },
          ],
          check: {
            question: r`What does $16 - 9$ equal?`,
            choices: ['7', '6', '8'],
            answerIndex: 0,
            explanation: r`$9=6+3$: $16-6=10$, $10-3=7$. Check: $7+9=16$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Swapping the digits: writing "twelve" as $21$ is \emph{wrong}. The tens go on the left: $12$ ($1$ ten, $2$ ones).
\end{remark}
\begin{remark}[Mistake 2]
Forgetting the rest: $8+5$: $8+2=10$ and stopping there is \emph{wrong}. There are still $3$ left from the $5$: $10+3=13$.
\end{remark}
\begin{remark}[Mistake 3]
Stopping halfway when subtracting: $14-6$: answering $14-4=10$ is \emph{wrong}. We still have to subtract $2$: $10-2=8$.
\end{remark}`,
      steps: [
        {
          say: r`Now let's look at where we need to be careful. Mistake one: writing twelve as twenty-one. Remember: the tens always go on the left! Twelve has one ten and two ones, so first one, then two.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Twelve: 21 ✗', color: RED },
            { type: 'write', text: 'Twelve: 12 ✓ (1 ten, 2 ones)', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Mistake two: in eight plus five, reaching ten and stopping. We only used two from the five, and three haven't been added yet! Ten plus three is thirteen.`,
          board: [
            { type: 'write', text: '$8 + 5 = 10$ ✗', color: RED },
            { type: 'write', text: '$8 + 2 = 10$, $10 + 3 = 13$ ✓', color: GREEN },
          ],
        },
        {
          say: r`Mistake three is in subtraction: in fourteen minus six, subtracting four and answering ten. But we had to subtract six, so two are still left! Ten minus two is eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$14 - 6 = 10$ ✗', color: RED },
            { type: 'write', text: '$14 - 4 = 10$, $10 - 2 = 8$ ✓', color: GREEN },
            { type: 'write', text: "Don't forget the rest!", color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: 'A boy wrote: 9 + 6 = 10. What is the correct answer?',
            choices: ['15', '16', '14'],
            answerIndex: 0,
            explanation: r`$9+1=10$, and $5$ more are left from the six: $10+5=15$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $10$ ones make $1$ ten. $11$–$19$: one ten and some ones; $20$ is two tens.
\item Writing: tens on the left, ones on the right: $14 = 10 + 4$.
\item Adding across ten: $8+5 = 8+2+3 = 13$.
\item Subtracting across ten: $14-6 = 14-4-2 = 8$.
\end{itemize}
\textbf{Next lesson:} shapes and measuring length.`,
      steps: [
        {
          say: r`Let's sum up. The numbers from eleven to nineteen are made of one ten and some ones, and twenty is two tens. The left digit shows the tens, and the right digit shows the ones. If we go past ten, we first go to ten!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`14 = 10 + 4` },
            { type: 'formula', latex: r`8 + 5 = 8 + 2 + 3 = 13` },
            { type: 'formula', latex: r`14 - 6 = 14 - 4 - 2 = 8` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Remember the pencil problem: one bundle and three pencils make thirteen. Now you can count all the way to twenty with ease! In the next lesson we will learn about shapes and measuring length. Well done!`,
          board: [
            { type: 'write', text: '1 bundle and 3 pencils = 13', color: GREEN },
            { type: 'write', text: 'Next lesson: shapes and measuring' },
          ],
        },
      ],
    },
  ],
};
