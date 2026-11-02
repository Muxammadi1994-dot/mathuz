import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** A row of n small circles ("apples", "candies") starting at x0, step dx. */
const row = (n: number, y: number, x0 = -6, dx = 1.8, rad = 0.7) =>
  Array.from({ length: n }, (_, i) => ({
    type: 'circle' as const,
    center: [x0 + i * dx, y] as P,
    r: rad,
  }));
/** x-coordinate of the number k on the number line 0..10. */
const nx = (k: number) => -7.5 + 1.5 * k;
/** Number line 0..10 at height y. */
const numberLine = (y: number) => [
  { type: 'line' as const, from: [-8, y] as P, to: [8, y] as P },
  ...Array.from({ length: 11 }, (_, k) => ({
    type: 'point' as const,
    at: [nx(k), y] as P,
    label: String(k),
  })),
];
/** Hops of size 1 on the number line from a to b (forward or backward), drawn as little roofs. */
const hops = (a: number, b: number, y: number, color: string) => {
  const s = b > a ? 1 : -1;
  return Array.from({ length: Math.abs(b - a) }, (_, i) => {
    const k = a + s * i;
    return [
      {
        type: 'line' as const,
        from: [nx(k), y] as P,
        to: [(nx(k) + nx(k + s)) / 2, y + 0.9] as P,
        color,
      },
      {
        type: 'line' as const,
        from: [(nx(k) + nx(k + s)) / 2, y + 0.9] as P,
        to: [nx(k + s), y] as P,
        color,
      },
    ];
  }).flat();
};

/** Grade 1. Addition and subtraction within 10 — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g1-s2',
  locale: 'en',
  grade: 1,
  plan: {
    title: 'Addition and Subtraction within 10',
    objectives: [
      'Puts two groups of objects together and finds how many there are altogether (addition)',
      'Finds how many are left when some are taken away (subtraction)',
      'Calculates within 10 by counting on from the bigger number and counting back',
      'Checks a subtraction using addition',
      'Chooses the operation from words in a word problem: "more", "altogether", "gave away", "left"',
    ],
    prerequisites: ['Counting to 10', 'The number line', 'The number after and the number before'],
    durationMin: 24,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: One More, One Less',
        goal: 'Refresh the number line and the numbers after and before',
        keyPoints: [
          'The number after is one more',
          'The number before is one less',
          'Moving right on the number line, the numbers get bigger',
        ],
        exampleIdeas: ['6 comes after 5', '7 comes before 8'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Ali's Apples",
        goal: 'A real-life situation where we need addition and subtraction',
        keyPoints: [
          'Ali had 3 apples, and his mum gave him 2 more',
          'Then he gave 1 to his friend',
        ],
        exampleIdeas: ['3 and 2', 'gave 1 away from 5'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Putting Together and Taking Away',
        goal: 'See in pictures that addition is putting together and subtraction is taking away',
        keyPoints: [
          'Put 3 apples and 4 apples together and we get 7',
          'Counting on from the bigger number: 5, then 6, 7, 8',
          '6 birds, 2 flew away, 4 are left',
        ],
        exampleIdeas: ['3 + 4 = 7', '5 + 3 = 8', '6 − 2 = 4'],
      },
      {
        id: 'names',
        kind: 'define',
        title: 'Addition and Subtraction: Signs and Names',
        goal: 'Introduce the signs +, − and = and the names of the parts',
        keyPoints: [
          '+ plus (add), − minus (subtract), = equals',
          '3 + 4 = 7: the addends and the sum',
          '9 − 4 = 5: minuend, subtrahend, difference',
          'Swapping the addends does not change the sum: 2 + 6 = 6 + 2',
        ],
        exampleIdeas: ['3 + 4 = 7', '9 − 4 = 5', '2 + 6 = 6 + 2 = 8'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'How Do We Calculate?',
        goal: 'Count on and count back on the number line; check subtraction with addition',
        keyPoints: [
          'Addition: start from the bigger number and count on',
          'Subtraction: count back from the minuend',
          'Check: difference + subtrahend = minuend',
          '"More", "altogether" mean add; "gave", "ate", "left" mean subtract',
        ],
        exampleIdeas: ['5 + 3: 6, 7, 8', '8 − 3: 7, 6, 5', '5 + 3 = 8'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: From Easy to Harder',
        goal: 'Step by step: picture → swapping → subtracting and checking → word problem → two-step problem → riddle',
        keyPoints: [
          'Adding from a picture',
          'Adding a small number to a big one: swap them',
          'Subtracting and checking',
          'The sweets problem',
          'The bus problem (two steps)',
          'Finding the hidden number',
        ],
        exampleIdeas: [
          '4 + 2 = 6',
          '2 + 7 = 7 + 2 = 9',
          '9 − 4 = 5, 5 + 4 = 9',
          '8 − 3 = 5',
          '6 − 3 + 4 = 7',
          '3 + ? = 8',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Be Careful: Common Mistakes',
        goal: 'Look at mistakes in counting and in choosing the operation, and fix them',
        keyPoints: [
          'Counting the first number too: 5 + 3 = 7',
          'Starting to count back from the minuend itself: 8 − 3 = 6',
          'Adding when the problem says "left"',
        ],
        exampleIdeas: ['5 + 3 = 7 ✗', '8 − 3 = 6 ✗', '7 apples, ate 2: 9 ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring together what we learned in the lesson',
        keyPoints: [
          'Addition means putting two groups together: we count on from the bigger number, and swapping the addends does not change the sum.',
          'Subtraction means taking some away: we count back, starting from the number just before the minuend.',
          'We check a subtraction with addition: the difference plus the subtrahend gives the minuend.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Last lesson we learned the number line:
\[ 0,\ 1,\ 2,\ 3,\ 4,\ 5,\ 6,\ 7,\ 8,\ 9,\ 10. \]
\begin{rule}
The number after is \textbf{one more}: $6$ comes after $5$. The number before is \textbf{one less}: $7$ comes before $8$.
\end{rule}
One step to the right on the number line makes the number one bigger; one step to the left makes it one smaller.`,
      steps: [
        {
          say: r`Hello, my friend! First, let's remember the number line. Look: the numbers from zero to ten stand in order. One step to the right makes the number one bigger, and one step to the left makes it one smaller.`,
          board: [
            { type: 'write', text: 'The number line', color: BLUE },
            ...numberLine(0),
            { type: 'write', text: 'Right: one more, left: one less', color: GREEN },
          ],
        },
        {
          say: r`A little question. Which number comes after five? Find five on the number line with your finger and take one step to the right.`,
          board: [{ type: 'write', text: 'Which number comes after 5?', color: RED }],
          check: {
            question: 'Which number comes after 5?',
            choices: ['6', '4', '7'],
            answerIndex: 0,
            explanation: 'The number after is one more: $6$ comes after $5$.',
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[Ali's apples]
Ali had $3$ apples. His mum gave him $2$ more apples. How many apples does Ali have altogether? Then Ali gave $1$ apple to his friend. How many apples does he have left?
\end{example}
In the first question some things were \textbf{added}, and in the second one was \textbf{taken away}. We solve questions like these with \textbf{addition} and \textbf{subtraction}.`,
      steps: [
        {
          say: r`Now here's a story about Ali's apples. Ali had three apples. His mum gave him two more apples. How many apples does Ali have altogether? Look at the board and think.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ali's apples", color: BLUE },
            ...row(3, 1, -6),
            ...row(2, 1, 1),
            { type: 'write', text: 'He had 3, Mum gave 2 more. Altogether?' },
          ],
        },
        {
          say: r`Then Ali gave one apple to his friend. How many does he have left now? In the first question the apples got more, in the second they got fewer. Today we will learn to solve questions like these quickly: addition and subtraction!`,
          board: [
            { type: 'write', text: 'He gave 1 to a friend. How many are left?' },
            { type: 'write', text: 'More: add,  fewer: subtract', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{Putting together.} One saucer has $3$ apples and another has $4$. If we put them all in one basket and count: $1, 2, \dots, 7$. There are $7$ altogether. We write: $3+4=7$.

\textbf{Counting on.} We don't have to count from the beginning every time. To find $5+3$ we keep $5$ in our head and count $3$ more: "$6, 7, 8$". Answer: $8$.

\textbf{Taking away.} $6$ birds were sitting in a tree, and $2$ flew away. We count the ones left: $4$. We write: $6-2=4$.`,
      steps: [
        {
          say: r`Let's look at a picture. On the left there are three apples, on the right four apples. If we put them in one basket, how many will there be? Let's count: one, two, three, four, five, six, seven. Three plus four equals seven!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Putting together', color: BLUE },
            ...row(3, 2, -7, 1.6),
            ...row(4, 2, 1, 1.6),
            { type: 'write', text: '3 and 4 make 7 altogether' },
            { type: 'formula', latex: r`3 + 4 = 7` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Counting from the beginning every time takes too long. There's a clever way: keep five in your head and take three more steps: six, seven, eight. Look at the hops on the number line. Five plus three equals eight!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Counting on: $5 + 3$', color: BLUE },
            ...numberLine(-2),
            ...hops(5, 8, -2, GREEN),
            { type: 'write', text: '5 ... 6, 7, 8. Answer: 8', color: GREEN },
          ],
        },
        {
          say: r`Now taking away. Six birds were sitting in a tree, and two flew away. I've crossed them out in red. How many are left? Four. Six minus two equals four. Now you try!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Taking away', color: BLUE },
            ...row(6, 2, -6, 2.2),
            { type: 'line', from: [2.2, 1.2], to: [3.8, 2.8], color: RED },
            { type: 'line', from: [4.4, 1.2], to: [6, 2.8], color: RED },
            { type: 'write', text: '6 birds, 2 flew away: 4 are left' },
            { type: 'formula', latex: r`6 - 2 = 4` },
          ],
          check: {
            question:
              'There were 5 apples in a basket, and 2 apples were taken away. How many are left?',
            choices: ['3', '7', '2'],
            answerIndex: 0,
            explanation: r`Some were taken away, so we subtract: $5-2=3$. Count back: "$4, 3$".`,
          },
        },
      ],
    },
    /* 4. names (define) */
    {
      materialLatex: r`\begin{definition}[addition]
Putting two groups together to find how many there are altogether is called \textbf{addition}. The sign is $+$ ("plus").
\[ 3 + 4 = 7 \]
$3$ and $4$ are the \textbf{addends}, and $7$ is the \textbf{sum}.
\end{definition}
\begin{definition}[subtraction]
Taking some away from what we have to find how many are left is called \textbf{subtraction}. The sign is $-$ ("minus").
\[ 9 - 4 = 5 \]
$9$ is the \textbf{minuend}, $4$ is the \textbf{subtrahend}, and $5$ is the \textbf{difference}.
\end{definition}
\begin{property}
If we swap the addends, the sum does not change: $2+6=6+2=8$.
\end{property}`,
      steps: [
        {
          say: r`Now let's learn the names. The sign for addition is a plus, and we read it as "plus". Three plus four equals seven. Three and four are the addends, and seven is the sum, which means the total.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Addition', color: BLUE },
            { type: 'formula', latex: r`3 + 4 = 7` },
            { type: 'write', text: '3 and 4 are addends, 7 is the sum' },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The sign for subtraction is a little dash, and we read it as "minus". Nine minus four equals five. Nine is the minuend, the number that gets smaller. Four is the subtrahend, and five is the difference, which means what is left.`,
          board: [
            { type: 'write', text: 'Subtraction', color: BLUE },
            { type: 'formula', latex: r`9 - 4 = 5` },
            { type: 'write', text: '9 is the minuend, 4 is the subtrahend' },
            { type: 'write', text: '5 is the difference (what is left)' },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Here's a magic rule. Let's count two red sweets and six blue sweets: eight. Now six blue and two red: eight again! If we swap the addends, the sum stays the same.`,
          board: [
            { type: 'newPage' },
            ...row(2, 3, -7, 1.6),
            ...row(6, 3, -3, 1.6),
            { type: 'formula', latex: r`2 + 6 = 6 + 2 = 8` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Swap the addends: the sum stays the same' },
          ],
          check: {
            question: r`$1 + 7 = 8$. So what does $7 + 1$ equal?`,
            choices: ['8', '6', '7'],
            answerIndex: 0,
            explanation: r`If we swap the addends, the sum does not change: $7+1=1+7=8$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[addition]
Start from the bigger number and count \textbf{on} as many times as the smaller number: $5+3$: "$6, 7, 8$", the answer is $8$.
\end{rule}
\begin{rule}[subtraction]
Count \textbf{back} from the minuend, starting with the number before it, not the minuend itself: $8-3$: "$7, 6, 5$", the answer is $5$.
\end{rule}
\begin{rule}[checking]
We check subtraction with addition: the difference plus the subtrahend must give the minuend: $5+3=8$. Correct!
\end{rule}
\begin{remark}[helpful words]
"More", "joined", "altogether" usually mean addition. "Gave", "ate", "went away", "left" usually mean subtraction.
\end{remark}`,
      steps: [
        {
          say: r`Now let's write down how we calculate. When we add, we start from the bigger number and count on. When we subtract, we count back: eight minus three is seven, six, five. Look, the red hops on the number line go backwards!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Add: count on,  subtract: count back', color: BLUE },
            { type: 'write', text: '$8 - 3$: 7, 6, 5. Answer: 5', color: GREEN },
            ...numberLine(-2),
            ...hops(8, 5, -2, RED),
          ],
        },
        {
          say: r`Is our answer right? Let's check! We add the subtrahend, three, to the difference, five: five plus three equals eight. We got the number we started with, so it's correct! In word problems, look at the words: "more" means we add, "left" means we subtract.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Check:', color: BLUE },
            { type: 'formula', latex: r`8 - 3 = 5 \quad\Rightarrow\quad 5 + 3 = 8` },
            { type: 'box', color: GREEN },
            { type: 'write', text: '"more", "altogether" → add' },
            { type: 'write', text: '"gave", "ate", "left" → subtract' },
          ],
          check: {
            question:
              '"Dilshod had 4 pencils, and he brought 3 more pencils." Which operation do we need?',
            choices: ['Addition: $4+3=7$', 'Subtraction: $4-3=1$'],
            answerIndex: 0,
            explanation: r`"Brought more" means the pencils got more, so we add: $4+3=7$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
In the picture there are $4$ red balls and $2$ blue balls. How many are there altogether?
\end{example}
\begin{solution}
Count on from $4$: "$5, 6$". $4+2=6$.
\end{solution}
\begin{example}
Work out: $2+7$.
\end{example}
\begin{solution}
Swap the numbers, because it is easier to start from the bigger one: $7+2$: "$8, 9$". Answer: $9$.
\end{solution}
\begin{example}
Work out and check: $9-4$.
\end{example}
\begin{solution}
Count back: "$8, 7, 6, 5$". $9-4=5$. Check: $5+4=9$.
\end{solution}
\begin{example}[sweets]
Malika had $8$ sweets. She ate $3$ of them. How many sweets are left?
\end{example}
\begin{solution}
"Ate" and "left" mean we subtract: $8-3=5$. Answer: $5$ sweets are left.
\end{solution}
\begin{example}[the bus]
There were $6$ people on a bus. At a stop $3$ people got off and $4$ people got on. How many people are on the bus now?
\end{example}
\begin{solution}
First subtract the people who got off: $6-3=3$. Then add the people who got on: $3+4=7$. Answer: $7$ people.
\end{solution}
\begin{example}[the hidden number]
$3 + \square = 8$. Which number is hiding in the box?
\end{example}
\begin{solution}
Count on from $3$ to $8$: "$4, 5, 6, 7, 8$", that is $5$ steps. So $3+5=8$, and the hidden number is $5$.
\end{solution}`,
      steps: [
        {
          say: r`Now for some examples, from easy to harder. Number one: four red balls and two blue balls. Keep four in your head and count on: five, six. Six altogether!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) How many balls?', color: BLUE },
            ...row(4, 2, -7, 1.6),
            ...row(2, 2, 1, 1.6),
            { type: 'write', text: '$4 + 2$: 5, 6', color: GREEN },
            { type: 'write', text: '$4 + 2 = 6$', color: GREEN },
          ],
        },
        {
          say: r`Number two: two plus seven. Counting seven steps from two takes a long time! Let's be clever and swap them: seven plus two. Count on from seven: eight, nine. The answer is nine.`,
          board: [
            { type: 'write', text: r`2) $2 + 7 = \ ?$`, color: BLUE },
            { type: 'write', text: '$2 + 7 = 7 + 2$: 8, 9' },
            { type: 'write', text: '$2 + 7 = 9$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Number three: nine minus four. Four steps back from nine: eight, seven, six, five. The answer is five. Let's check: five plus four equals nine. Correct!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $9 - 4 = \ ?$`, color: BLUE },
            ...numberLine(1),
            ...hops(9, 5, 1, RED),
            { type: 'write', text: '8, 7, 6, 5. $9 - 4 = 5$', color: GREEN },
            { type: 'write', text: 'Check: $5 + 4 = 9$ ✓' },
          ],
          check: {
            question: r`What does $7 - 3$ equal?`,
            choices: ['4', '5', '10'],
            answerIndex: 0,
            explanation: r`Count back: "$6, 5, 4$". Check: $4+3=7$.`,
          },
        },
        {
          say: r`Number four is a word problem. Malika had eight sweets, and she ate three of them. How many are left? The words "ate" and "left" tell us to subtract. Eight minus three equals five. Five sweets are left.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) 8 sweets, she ate 3', color: BLUE },
            ...row(8, 2, -7, 2, 0.6),
            { type: 'line', from: [4.4, 1.4], to: [5.6, 2.6], color: RED },
            { type: 'line', from: [6.4, 1.4], to: [7.6, 2.6], color: RED },
            { type: 'line', from: [2.4, 1.4], to: [3.6, 2.6], color: RED },
            { type: 'write', text: '$8 - 3 = 5$ sweets are left', color: GREEN },
          ],
        },
        {
          say: r`Number five is harder: the bus. There were six people on the bus. At a stop three people got off, and then four people got on. First we subtract the people who got off: three are left. Then we add the people who got on: three plus four equals seven people!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5) The bus: 6 people', color: BLUE },
            { type: 'write', text: '3 got off: $6 - 3 = 3$' },
            { type: 'write', text: '4 got on: $3 + 4 = 7$' },
            { type: 'write', text: 'Answer: 7 people', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`And the last one is a riddle! Three plus some number makes eight. Which number is hiding? Let's count the steps from three to eight: four, five, six, seven, eight. That's five steps. The hidden number is five!`,
          board: [
            { type: 'write', text: '6) The hidden number', color: BLUE },
            { type: 'formula', latex: r`3 + \square = 8` },
            { type: 'write', text: '4, 5, 6, 7, 8: 5 steps' },
            { type: 'write', text: '$3 + 5 = 8$', color: GREEN },
          ],
          check: {
            question: r`$\square + 2 = 6$. Which number is in the box?`,
            choices: ['4', '8', '3'],
            answerIndex: 0,
            explanation: r`$6-2=4$. Check: $4+2=6$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Counting the first number too: counting $5+3$ as "$5, 6, 7$" and getting $7$ is \emph{wrong}. We already have $5$, so we start from the \textbf{next} number: "$6, 7, 8$". $5+3=8$.
\end{remark}
\begin{remark}[Mistake 2]
Starting to count back from the minuend itself: counting $8-3$ as "$8, 7, 6$" and getting $6$ is \emph{wrong}. The right way: "$7, 6, 5$". $8-3=5$.
\end{remark}
\begin{remark}[Mistake 3]
Choosing the wrong operation. "There were $7$ apples and someone ate $2$": the apples got \textbf{fewer}, so we subtract: $7-2=5$, not $7+2=9$.
\end{remark}`,
      steps: [
        {
          say: r`Now let's look at where we need to be careful. Mistake one: counting five plus three as "five, six, seven". Then the answer comes out as seven, and that's wrong! We already have five, so we start from the next number: six, seven, eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$5 + 3$: 5, 6, 7 → 7 ✗', color: RED },
            { type: 'write', text: '$5 + 3$: 6, 7, 8 → 8 ✓', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Mistake two is in subtraction: counting eight minus three as "eight, seven, six". No! When we count back, we also start from the next step: seven, six, five. Checking helps too: six plus three is nine, not eight.`,
          board: [
            { type: 'write', text: '$8 - 3$: 8, 7, 6 → 6 ✗', color: RED },
            { type: 'write', text: '$8 - 3$: 7, 6, 5 → 5 ✓', color: GREEN },
            { type: 'write', text: 'Check: $5 + 3 = 8$ ✓' },
          ],
        },
        {
          say: r`Mistake three: mixing up the operation. There were seven apples, and someone ate two. Some children add and say nine. But apples that are eaten get fewer! So we subtract: seven minus two equals five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '7 apples, someone ate 2', color: BLUE },
            { type: 'write', text: '$7 + 2 = 9$ ✗', color: RED },
            { type: 'write', text: '$7 - 2 = 5$ ✓', color: GREEN },
            { type: 'write', text: 'Ate means fewer, so we subtract!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: 'Jasur had 6 notebooks, and he gave 4 to his sister. How many are left?',
            choices: ['2', '10', '3'],
            answerIndex: 0,
            explanation: r`"Gave" means the notebooks got fewer, so we subtract: $6-4=2$. Check: $2+4=6$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Addition is putting together: $3+4=7$; the addends and the sum. Count on from the bigger number.
\item Swapping the addends does not change the sum: $2+6=6+2$.
\item Subtraction is taking away: $9-4=5$; minuend, subtrahend, difference. Count back.
\item Check: $5+4=9$.
\end{itemize}
\textbf{Next lesson:} numbers to $20$: tens and ones.`,
      steps: [
        {
          say: r`Let's sum up. Addition is putting together: we start from the bigger number and count on. Subtraction is taking away: we count back. And we always check a subtraction with addition.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`3 + 4 = 7 \qquad 9 - 4 = 5` },
            { type: 'write', text: 'Add: count on,  subtract: count back' },
            { type: 'write', text: 'Check: $5 + 4 = 9$', color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's go back to Ali's apples: three plus two makes five apples, he gave one away, so four are left. Now you can solve this problem yourself! In the next lesson we will meet the numbers up to twenty.`,
          board: [
            { type: 'write', text: '$3 + 2 = 5$, $5 - 1 = 4$', color: GREEN },
            { type: 'write', text: 'Ali has 4 apples left' },
            { type: 'write', text: 'Next lesson: numbers to 20' },
          ],
        },
      ],
    },
  ],
};
