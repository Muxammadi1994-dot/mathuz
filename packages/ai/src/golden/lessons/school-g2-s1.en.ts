import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** A ten — a bundle of ten sticks (a thin tall rectangle). */
const ten = (x: number, y = -7) => ({
  type: 'polygon' as const,
  points: [
    [x, y],
    [x + 0.6, y],
    [x + 0.6, y + 4],
    [x, y + 4],
  ] as P[],
});
/** A one — a single loose stick (a small circle). */
const one = (x: number, y = -5) => ({ type: 'circle' as const, center: [x, y] as P, r: 0.35 });
const tens = (n: number, x0: number) => Array.from({ length: n }, (_, i) => ten(x0 + i));
const ones = (n: number, x0: number, y = -5) => Array.from({ length: n }, (_, i) => one(x0 + i, y));

/** Grade 2. Numbers to 100: tens and ones, addition and subtraction — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s1',
  locale: 'en',
  grade: 2,
  plan: {
    title: 'Numbers to 100',
    objectives: [
      'Split a two-digit number into tens and ones: 47 = 40 + 7',
      'Count in tens and compare numbers up to 100',
      'Find the number 1 more, 1 less, 10 more and 10 less',
      'Add and subtract two-digit numbers using tens and ones',
      'Check the answer with the inverse operation',
    ],
    prerequisites: [
      'Numbers to 20',
      'Adding and subtracting within 10',
      'Adding one-digit numbers: 8 + 7 = 15',
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Let's remember: ten ones make one ten",
        goal: 'Recall tens and ones in numbers up to 20',
        keyPoints: ['If we tie 10 sticks together, we get 1 ten', '13 is 1 ten and 3 ones'],
        exampleIdeas: ['10 = 1 ten', '13 = 10 + 3', '16 = 10 + 6'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'How can we count lots of things quickly?',
        goal: 'See that counting many sticks one by one is hard and come to the idea of bundling them in tens',
        keyPoints: [
          'Counting one by one is slow and it is easy to make a mistake',
          'If we bundle them in tens it is quick and exact: 4 bundles and 7 sticks = 47',
        ],
        exampleIdeas: ['47 sticks: 4 bundles and 7 loose sticks'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Let's count in tens",
        goal: 'Count in tens up to 100 and build a number from bundles and loose sticks',
        keyPoints: [
          '10, 20, 30, ..., 100; ten tens make one hundred',
          '4 bundles and 7 sticks make 47, 7 bundles and 4 sticks make 74',
          'Same digits, different numbers',
        ],
        exampleIdeas: ['47 and 74', '6 tens 2 ones = 62'],
      },
      {
        id: 'place-value',
        kind: 'define',
        title: 'Place value: tens and ones',
        goal: 'State the idea of place value, partition a number into tens and ones, and the rule for comparing',
        keyPoints: [
          'The digit on the right shows the ones, the digit on the left shows the tens',
          '58 = 50 + 8 — partitioning by place value',
          'To compare, look at the tens first, then the ones',
          '1 more: 29 + 1 = 30; 10 more: 34 + 10 = 44',
        ],
        exampleIdeas: ['35 and 53', '60 = 6 tens 0 ones', '52 > 48', '63 < 67', '71 > 69'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Adding and subtracting: tens with tens, ones with ones',
        goal: 'Show how to add and subtract two-digit numbers with pictures and written working',
        keyPoints: [
          'Split the numbers into tens and ones',
          'Add tens to tens and ones to ones',
          'When we collect 10 ones, they make a new ten',
          'When subtracting, take away the tens first, then the ones',
          'Check the answer with the inverse operation',
        ],
        exampleIdeas: ['34 + 25 = 59', '38 + 27 = 65', '52 − 17 = 35'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'A staircase: simple addition → a new ten → subtraction → word problem → puzzle',
        keyPoints: [
          'Addition without a new ten',
          'Addition that makes a new ten',
          'Subtracting from a whole ten',
          'A two-step word problem about a book',
          'Finding a missing addend',
        ],
        exampleIdeas: [
          '45 + 32 = 77',
          '46 + 28 = 74',
          '70 − 26 = 44',
          '85 − 32 − 27 = 26',
          '? + 26 = 63',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they happen',
        keyPoints: [
          'Writing 210 after 29',
          'Working out 4 tens 7 ones as 4 + 7 = 11',
          'Forgetting the new ten: 38 + 27 = 55',
          'Taking the smaller ones digit from the bigger one: 52 − 17 = 45',
        ],
        exampleIdeas: ['29 + 1 = 30', '40 + 7 = 47', '38 + 27 = 65', '52 − 17 = 35'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together and link them to the next topic',
        keyPoints: [
          'A two-digit number is made of tens and ones: 47 is 4 tens and 7 ones, that is 40 + 7.',
          'To compare numbers, we look at the tens first and, if they are equal, at the ones.',
          'When adding and subtracting, we work tens with tens and ones with ones, and 10 ones make one new ten.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A \textbf{one} is a single thing: one stick, one apple. If we tie ten ones together, we get one \textbf{ten}:
\[ 10 \text{ ones} = 1 \text{ ten}. \]
\begin{example}
$13$ sticks are $1$ bundle (a ten) and $3$ more loose sticks (ones): $13 = 10 + 3$.
\end{example}
\begin{example}
$16 = 10 + 6$: $1$ ten and $6$ ones.
\end{example}`,
      steps: [
        {
          say: r`Hello, my friend! Today we are going to learn to count all the way to one hundred. First, let's remember: look, here are ten sticks. If we tie them into one bundle, we get one ten.`,
          board: [
            { type: 'write', text: '10 ones = 1 ten', color: BLUE },
            { type: 'underline', color: BLUE },
            ...ones(10, -6.5, 2),
            { type: 'line', from: [0, 0.5], to: [0, -1.5], color: RED },
            ten(-0.3, -6),
          ],
        },
        {
          say: r`Now let's look at thirteen. Thirteen is one bundle and three more loose sticks. So it is one ten and three ones. What do you think — how many tens are there in sixteen?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$13 = 10 + 3$` },
            { type: 'write', text: r`$1$ ten and $3$ ones` },
            ten(-4),
            ...ones(3, -1),
          ],
          check: {
            question: r`How many tens and how many ones are there in $16$?`,
            choices: [r`$1$ ten and $6$ ones`, r`$6$ tens and $1$ one`, r`$16$ tens`],
            answerIndex: 0,
            explanation: r`$16 = 10 + 6$: one bundle (a ten) and six loose sticks (ones).`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[sticks]
Aziz spilled lots of counting sticks on the table. Counting them one by one takes a long time, and it is easy to lose count.
\end{example}
If we \textbf{bundle the sticks in tens}, counting becomes very easy: $4$ bundles and $7$ loose sticks — $47$ sticks altogether.`,
      steps: [
        {
          say: r`Here is a little story. Aziz spilled lots of sticks on the table. If he counts them one by one — one, two, three... it takes a long time, and he might lose count. How could we count them faster?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'How many sticks are there?', color: BLUE },
            { type: 'line', from: [-6, -2], to: [-4, 1] },
            { type: 'line', from: [-5, -3], to: [-2, -2] },
            { type: 'line', from: [-3, 1], to: [-1, -1] },
            { type: 'line', from: [0, -3], to: [1, 0] },
            { type: 'line', from: [2, 1], to: [4, -1] },
            { type: 'line', from: [3, -3], to: [6, -2] },
            { type: 'line', from: [-6, -5], to: [-3, -6] },
            { type: 'line', from: [-1, -6], to: [1, -4] },
            { type: 'line', from: [3, -6], to: [5, -4] },
            { type: 'write', text: 'One by one: slow and easy to lose count', color: RED },
          ],
        },
        {
          say: r`There is a clever way: we bundle the sticks in tens! Look, we got four bundles and seven sticks are left over. So there are forty-seven sticks. Today we will learn this secret.`,
          board: [
            { type: 'write', text: "Let's bundle them in tens!", color: BLUE },
            ...tens(4, -7),
            ...ones(7, -2),
            { type: 'write', text: r`$4$ bundles and $7$ sticks $= 47$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{Counting in tens.} Every bundle has $10$ sticks:
\[ 10,\ 20,\ 30,\ 40,\ 50,\ 60,\ 70,\ 80,\ 90,\ 100. \]
Ten tens make \textbf{one hundred}: $100$.

We build a number from bundles and loose sticks: $4$ bundles and $7$ sticks make $47$; $7$ bundles and $4$ sticks make $74$.
\begin{remark}
$47$ and $74$ are written with the same digits, but they are different numbers! Which place a digit stands in really matters.
\end{remark}`,
      steps: [
        {
          say: r`Let's count with bundles. One bundle — ten, two bundles — twenty, three — thirty... and so on. When we have ten bundles — one hundred! Ten tens make one hundred.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Counting in tens:', color: BLUE },
            { type: 'write', text: r`$10,\ 20,\ 30,\ 40,\ 50,$` },
            { type: 'write', text: r`$60,\ 70,\ 80,\ 90,\ 100$` },
            { type: 'write', text: r`$10$ tens $= 100$ (one hundred)`, color: RED },
            { type: 'box', color: RED },
            ...tens(10, -7),
          ],
        },
        {
          say: r`Now here is something interesting. On the left there are four bundles and seven sticks — forty-seven. On the right, seven bundles and four sticks — seventy-four. The digits are the same, but the numbers are completely different! Look which one is more.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4$ bundles, $7$ sticks $= 47$` },
            { type: 'write', text: r`$7$ bundles, $4$ sticks $= 74$` },
            { type: 'write', text: 'Same digits, different numbers!', color: RED },
            { type: 'underline', color: RED },
            ...tens(7, -8),
            ...ones(4, -0.5),
          ],
        },
        {
          say: r`Now you build one. If we take six bundles and two loose sticks, what number do we get? Count the bundles in tens, then add on the sticks.`,
          board: [{ type: 'write', text: r`$6$ bundles and $2$ sticks $= \ ?$`, color: RED }],
          check: {
            question: r`Which number is made of $6$ tens and $2$ ones?`,
            choices: ['$62$', '$26$', '$8$', '$602$'],
            answerIndex: 0,
            explanation: r`$6$ tens are $60$, plus $2$ ones: $60 + 2 = 62$.`,
          },
        },
      ],
    },
    /* 4. place value (define) */
    {
      materialLatex: r`\begin{definition}
In a two-digit number every digit has its own \textbf{place}. The digit on the right is in the \textbf{ones} place, the digit on the left is in the \textbf{tens} place.
\end{definition}
\begin{example}
$58$ has $5$ tens ($50$) and $8$ ones:
\[ 58 = 50 + 8. \]
This is the number \textbf{partitioned by place value}.
\end{example}
The same digit has a different value in a different place: the $3$ in $35$ is worth $30$, but the $3$ in $53$ is worth just $3$. $6$ tens and $0$ ones make $60$.
\begin{rule}[comparing]
First compare the tens. If the tens are equal, compare the ones: $52 > 48$, because $5$ tens are more than $4$ tens; $63 < 67$, because the tens are equal and $3 < 7$.
\end{rule}
\begin{rule}[1 more and 10 more]
The next number is $1$ more: $29 + 1 = 30$. To find the number $10$ more, increase the tens digit by $1$: $34 + 10 = 44$.
\end{rule}`,
      steps: [
        {
          say: r`Now an important word: place value. I'll write the number fifty-eight. The eight on the right is in the ones place, the five on the left is in the tens place. Five tens make fifty, so fifty-eight is fifty plus eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Place value', color: BLUE },
            { type: 'write', text: r`$58$: $5$ — tens, $8$ — ones` },
            { type: 'formula', latex: r`58 = 50 + 8` },
            { type: 'box', color: RED },
            ...tens(5, -7),
            ...ones(4, -1.5, -4.5),
            ...ones(4, -1.5, -6),
          ],
        },
        {
          say: r`Look, the same digit has a different value in a different place. The three in thirty-five is worth thirty, but the three in fifty-three is worth just three. And sixty has no ones, so we write a zero there.`,
          board: [
            { type: 'write', text: r`$35$: the $3$ is worth $30$` },
            { type: 'write', text: r`$53$: the $3$ is worth $3$` },
            { type: 'write', text: r`$6$ tens and $0$ ones $= 60$`, color: GREEN },
          ],
        },
        {
          say: r`How do we compare numbers? First we look at the tens: fifty-two has five tens, forty-eight has four, so fifty-two is bigger. If the tens are equal, we look at the ones. Now you compare seventy-one and sixty-nine!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Tens first, then ones', color: BLUE },
            { type: 'write', text: r`$52 > 48$, because $5 > 4$ (tens)` },
            { type: 'write', text: r`$63 < 67$: tens are equal, $3 < 7$` },
            { type: 'write', text: r`$29 + 1 = 30$, $\quad 34 + 10 = 44$`, color: GREEN },
            { type: 'write', text: r`$71 \ ? \ 69$`, color: RED },
          ],
          check: {
            question: r`Which sign goes between $71$ and $69$?`,
            choices: ['$71 > 69$', '$71 < 69$', '$71 = 69$'],
            answerIndex: 0,
            explanation: r`Compare the tens: $7 > 6$. We don't even need to look at the ones: $71 > 69$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[addition]
To add two-digit numbers, we add \textbf{tens to tens} and \textbf{ones to ones}:
\[ 34 + 25:\quad 30 + 20 = 50,\quad 4 + 5 = 9,\quad 50 + 9 = 59. \]
If the ones add up to $10$ or more, they make a \textbf{new ten}:
\[ 38 + 27:\quad 30 + 20 = 50,\quad 8 + 7 = 15,\quad 50 + 15 = 65. \]
\end{rule}
\begin{rule}[subtraction]
First take away the tens, then the ones:
\[ 52 - 17:\quad 52 - 10 = 42,\quad 42 - 7 = 35. \]
We check the answer with the \textbf{inverse operation}: $35 + 17 = 52$.
\end{rule}
\begin{enumerate}
\item Split the numbers into tens and ones.
\item Work out tens with tens and ones with ones.
\item Add the results; $10$ ones make one new ten.
\item Check your answer.
\end{enumerate}`,
      steps: [
        {
          say: r`Now let's learn to add. Thirty-four is three bundles and four sticks. Twenty-five is two bundles and five sticks. We add bundles to bundles and sticks to sticks: five bundles and nine sticks — fifty-nine!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$34 + 25$`, color: BLUE },
            { type: 'write', text: r`Tens: $30 + 20 = 50$` },
            { type: 'write', text: r`Ones: $4 + 5 = 9$` },
            { type: 'write', text: r`$50 + 9 = 59$`, color: GREEN },
            { type: 'underline', color: GREEN },
            ...tens(3, -8),
            ...tens(2, -4.5),
            ...ones(4, -1, -3.5),
            ...ones(5, -1, -6),
          ],
        },
        {
          say: r`Now a harder one: thirty-eight plus twenty-seven. The tens make fifty. The ones: eight plus seven — fifteen! Ten of those sticks turn into a new bundle. So fifty plus fifteen is sixty-five.`,
          board: [
            { type: 'write', text: r`$38 + 27$`, color: BLUE },
            { type: 'write', text: r`Tens: $30 + 20 = 50$` },
            { type: 'write', text: r`Ones: $8 + 7 = 15$ — a new ten!`, color: RED },
            { type: 'write', text: r`$50 + 15 = 65$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Subtracting is just as easy. Fifty-two take away seventeen: first we take away ten — forty-two, then seven — thirty-five. Let's check: thirty-five plus seventeen is fifty-two. Correct!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$52 - 17$`, color: BLUE },
            { type: 'write', text: r`$52 - 10 = 42$` },
            { type: 'write', text: r`$42 - 7 = 35$`, color: GREEN },
            { type: 'write', text: r`Check: $35 + 17 = 52$ ✓` },
            { type: 'write', text: 'Tens with tens, ones with ones!', color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$45 + 32$.
\end{example}
\begin{solution}
$40 + 30 = 70$, $5 + 2 = 7$, $70 + 7 = 77$.
\end{solution}
\begin{example}
$46 + 28$.
\end{example}
\begin{solution}
$40 + 20 = 60$, $6 + 8 = 14$ — a new ten. $60 + 14 = 74$.
\end{solution}
\begin{example}
$70 - 26$.
\end{example}
\begin{solution}
$70 - 20 = 50$, $50 - 6 = 44$. Check: $44 + 26 = 70$.
\end{solution}
\begin{example}[a book]
A book has $85$ pages. Malika read $32$ pages on the first day and $27$ pages on the second day. How many pages does she still have to read?
\end{example}
\begin{solution}
In two days: $32 + 27 = 59$ pages. Left: $85 - 59 = 26$ pages ($85 - 50 = 35$, $35 - 9 = 26$).
\end{solution}
\begin{example}[a puzzle]
Which number do we add $26$ to, to get $63$?
\end{example}
\begin{solution}
The missing number $= 63 - 26$: $63 - 20 = 43$, $43 - 6 = 37$. Check: $37 + 26 = 63$.
\end{solution}`,
      steps: [
        {
          say: r`Now some examples, from easy to harder. The first one: forty-five plus thirty-two. Tens: forty plus thirty — seventy. Ones: five plus two — seven. The answer is seventy-seven.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $45 + 32$`, color: BLUE },
            { type: 'write', text: r`$40 + 30 = 70$, $\ 5 + 2 = 7$` },
            { type: 'write', text: r`$70 + 7 = 77$`, color: GREEN },
          ],
        },
        {
          say: r`The second one: forty-six plus twenty-eight. Tens — sixty. Ones: six plus eight — fourteen, so we get a new ten! Sixty plus fourteen is seventy-four. Now you solve one.`,
          board: [
            { type: 'write', text: r`2) $46 + 28$`, color: BLUE },
            { type: 'write', text: r`$40 + 20 = 60$, $\ 6 + 8 = 14$` },
            { type: 'write', text: r`$60 + 14 = 74$`, color: GREEN },
          ],
          check: {
            question: r`What is $57 + 36$?`,
            choices: ['$93$', '$83$', '$813$', '$21$'],
            answerIndex: 0,
            explanation: r`$50 + 30 = 80$, $7 + 6 = 13$ — a new ten. $80 + 13 = 93$.`,
          },
        },
        {
          say: r`The third one: seventy take away twenty-six. First we take away twenty — fifty. Then six — forty-four. Let's check: forty-four plus twenty-six is seventy. Everything is right!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $70 - 26$`, color: BLUE },
            { type: 'write', text: r`$70 - 20 = 50$` },
            { type: 'write', text: r`$50 - 6 = 44$`, color: GREEN },
            { type: 'write', text: r`Check: $44 + 26 = 70$ ✓` },
          ],
        },
        {
          say: r`The fourth one is a word problem. A book has eighty-five pages. Malika read thirty-two pages on the first day and twenty-seven on the second. First we find how much she read in two days — fifty-nine. Then we take that away from eighty-five — twenty-six pages are left.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) Book: $85$ pages; read $32$ and $27$`, color: BLUE },
            { type: 'write', text: r`Read: $32 + 27 = 59$ pages` },
            { type: 'write', text: r`Left: $85 - 59$` },
            { type: 'write', text: r`$85 - 50 = 35$, $\ 35 - 9 = 26$` },
            { type: 'write', text: r`Answer: $26$ pages`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`A box had $64$ pencils. $28$ were taken out. How many pencils are left?`,
            choices: ['$36$', '$44$', '$92$'],
            answerIndex: 0,
            explanation: r`$64 - 20 = 44$, $44 - 8 = 36$. Check: $36 + 28 = 64$.`,
          },
        },
        {
          say: r`And the last one is a puzzle. Which number do we add twenty-six to, to get sixty-three? Think about it: to find the missing number, we take twenty-six away from sixty-three. We get thirty-seven. Let's check — correct!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $\square + 26 = 63$`, color: BLUE },
            { type: 'write', text: r`$\square = 63 - 26$` },
            { type: 'write', text: r`$63 - 20 = 43$, $\ 43 - 6 = 37$` },
            { type: 'write', text: r`Check: $37 + 26 = 63$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Writing $210$ after $29$ is \emph{wrong}. If we add $1$ more to $9$ ones, we get $10$ ones — a new ten: $29 + 1 = 30$.
\end{remark}
\begin{remark}[Mistake 2]
Working out "$4$ tens and $7$ ones" as $4 + 7 = 11$ is \emph{wrong}. $4$ tens are $40$: $40 + 7 = 47$.
\end{remark}
\begin{remark}[Mistake 3]
Forgetting the new ten: $38 + 27 = 55$ is \emph{wrong}. $8 + 7 = 15$, so $50 + 15 = 65$.
\end{remark}
\begin{remark}[Mistake 4]
In $52 - 17$, subtracting the ones the wrong way round ($7 - 2 = 5$) and writing $45$ is \emph{wrong}. The right way: $52 - 10 = 42$, $42 - 7 = 35$. Check: $35 + 17 = 52$.
\end{remark}`,
      steps: [
        {
          say: r`Now let's look at some common mistakes. Some children write "two hundred and ten" after twenty-nine. That's a mistake! When we add one more to nine ones, we get ten — a new bundle. So the next number is thirty.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`After $29$ comes $210$ ✗`, color: RED },
            { type: 'write', text: r`$29 + 1 = 30$ ✓`, color: GREEN },
            { type: 'write', text: r`$4$ tens $7$ ones $= 4 + 7 = 11$ ✗`, color: RED },
            { type: 'write', text: r`$4$ tens $7$ ones $= 40 + 7 = 47$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Another mistake: forgetting the new ten. In thirty-eight plus twenty-seven, eight plus seven is fifteen. Someone writes down only the five, loses the ten and gets fifty-five. The right answer is sixty-five!`,
          board: [
            { type: 'write', text: r`$38 + 27 = 55$ ✗`, color: RED },
            { type: 'write', text: r`$8 + 7 = 15$: $50 + 15 = 65$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`A subtraction mistake: in fifty-two take away seventeen, we can't take seven from two, so someone takes two from seven instead. That's wrong! First we take away ten, then seven. Now you find Ali's mistake.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$52 - 17 = 45$ ✗`, color: RED },
            { type: 'write', text: r`$52 - 10 = 42$, $42 - 7 = 35$ ✓`, color: GREEN },
            { type: 'write', text: 'Checking catches the mistake at once!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`Ali wrote $46 + 37 = 73$. Which is the correct answer?`,
            choices: ['$83$', '$73$', '$713$', '$93$'],
            answerIndex: 0,
            explanation: r`$40 + 30 = 70$, $6 + 7 = 13$ — a new ten. $70 + 13 = 83$. Ali forgot the new ten.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item A two-digit number is made of tens and ones: $47 = 40 + 7$.
\item $10$ ones $= 1$ ten, $10$ tens $= 100$.
\item Comparing: tens first, then ones.
\item Adding and subtracting: tens with tens, ones with ones; check the answer with the inverse operation.
\end{itemize}
\textbf{Next topic:} multiplication and division — counting equal groups quickly.`,
      steps: [
        {
          say: r`We learned a lot today! A two-digit number is made of tens and ones. To compare numbers, we look at the tens first. And when we add and subtract, we work tens with tens and ones with ones.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`47 = 40 + 7` },
            { type: 'write', text: r`$10$ ones $= 1$ ten, $10$ tens $= 100$` },
            { type: 'write', text: 'Tens with tens, ones with ones', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Remember: when ten ones come together, they make a new ten. Always check your answer with the inverse operation. Next lesson we will learn multiplication. Well done, you worked really hard today!`,
          board: [
            { type: 'write', text: r`$38 + 27 = 65$, $\ 52 - 17 = 35$`, color: GREEN },
            { type: 'write', text: 'Next: multiplication and division' },
          ],
        },
      ],
    },
  ],
};
