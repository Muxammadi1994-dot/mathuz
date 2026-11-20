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
/** A ten rod: a column of 10 unit cells (0.6 × 0.5), bottom-left corner at (x, y). */
const bar = (x: number, y: number): A[] => [
  rect(x, y, x + 0.6, y + 5),
  ...range(1, 10).map(
    (k): A => ({ type: 'line', from: [x, y + 0.5 * k], to: [x + 0.6, y + 0.5 * k] }),
  ),
];
const bars = (n: number, x: number, y: number): A[] => range(0, n).flatMap((i) => bar(x + i, y));
/** n unit cubes in two columns, bottom-left corner at (x, y) */
const cubes = (n: number, x: number, y: number): A[] =>
  range(0, n).map((k) => {
    const cx = x + (k % 2) * 0.8;
    const cy = y + Math.floor(k / 2) * 0.8;
    return rect(cx, cy, cx + 0.6, cy + 0.6);
  });
/** the place value table with digits t (tens) and o (ones) */
const table = (t: string, o: string): A[] => [
  rect(-4, 3, 4, -2),
  { type: 'line', from: [0, 3], to: [0, -2] },
  { type: 'line', from: [-4, 1.2], to: [4, 1.2] },
  { type: 'point', at: [-3.4, 1.7], label: 'tens' },
  { type: 'point', at: [0.6, 1.7], label: 'ones' },
  { type: 'point', at: [-2, -0.8], label: t },
  { type: 'point', at: [2, -0.8], label: o },
];

/** Grade 2. Concept lesson: place value — tens and ones — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s1',
  conceptId: 'g2-place-value',
  locale: 'en',
  grade: 2,
  plan: {
    title: 'Place Value: Tens and Ones',
    objectives: [
      'Say what each digit means in a two-digit number: 34 = 3 tens 4 ones',
      'Write a number as the sum of its place values: 67 = 60 + 7',
      'Compare two-digit numbers by looking at the tens first, then the ones',
      'Swap 10 ones for 1 ten: 2 tens 15 ones = 35',
      'Explain the job of zero: 40 and 4 are different numbers',
    ],
    prerequisites: ['Counting in tens: 10, 20, …, 100', 'Numbers up to 20'],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: counting in tens',
        goal: 'Review the numbers 10, 20, …, 100 and the word “ten”',
        keyPoints: ['10 ones make 1 ten', '100 is 10 tens'],
        exampleIdeas: ['How many tens are in 70?'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Same digits, different numbers',
        goal: 'Show that the place of a digit matters',
        keyPoints: ['Dilnoza has 34 stamps, Jasur has 43', 'The same digits — who has more?'],
        exampleIdeas: ['34 and 43'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Building with rods and cubes',
        goal: 'Show a number with ten rods and unit cubes',
        keyPoints: ['34 = 3 rods and 4 cubes', '43 = 4 rods and 3 cubes'],
        exampleIdeas: ['2 rods and 6 cubes'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Definition: the ones place and the tens place',
        goal: 'The idea of a place, place values and the job of zero',
        keyPoints: [
          'The right digit is the ones, the left digit is the tens',
          '34 = 30 + 4',
          '10 ones = 1 ten, so a place holds at most 9',
          '40 is 4 tens and 0 ones',
        ],
        exampleIdeas: ['The 5 in 58'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Expanding, comparing, regrouping',
        goal: 'Three main ways of working with place value',
        keyPoints: [
          '67 = 60 + 7',
          'Comparing: tens first, then ones',
          '2 tens 15 ones = 3 tens 5 ones = 35',
        ],
        exampleIdeas: ['47 < 52', '63 < 68', '4 tens 12 ones = 52'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Boxes → comparing → making numbers from digits → the next number → a riddle',
        keyPoints: [
          '7 boxes and 6 pencils',
          '69, 71, 17, 70',
          'The digits 3 and 8',
          'After 59',
          'Tens 3 more than ones, digit sum 9',
        ],
        exampleIdeas: ['76', '71', '83', '60', '63'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Writing “304”, swapping the digits, comparing by the last digit',
        keyPoints: ['Thirty-four = 304 ✗', '4 tens 7 ones = 74 ✗', '29 > 31 ✗'],
        exampleIdeas: ['Choose the correct comparison'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: [
          'Tens on the left, ones on the right',
          '10 ones = 1 ten',
          'Comparing starts with the tens',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Ten ones together make one \textbf{ten}. Let's count in tens:
\[ 10, \ 20, \ 30, \ 40, \ 50, \ 60, \ 70, \ 80, \ 90, \ 100. \]
Ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred. $70$ is $7$ tens, and $100$ is $10$ tens.`,
      steps: [
        {
          say: r`Hello, my friend! Look at the board: this long rod has ten little squares. We call it a ten rod — ten ones live together in it. One rod is ten, two rods are twenty, three rods are thirty.`,
          board: [
            { type: 'write', text: '1 rod = 10 ones = 1 ten', color: BLUE },
            { type: 'write', text: r`$10, \ 20, \ 30$` },
            ...bars(3, -1.5, -2.5),
            { type: 'point', at: [-1.2, -3.3], label: '10' },
            { type: 'point', at: [-0.2, -3.3], label: '20' },
            { type: 'point', at: [0.8, -3.3], label: '30' },
          ],
        },
        {
          say: r`Let's count in tens up to a hundred together: ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred! One hundred is ten tens. Look, every one of these numbers ends in a zero.`,
          board: [
            { type: 'write', text: r`$10, 20, 30, 40, 50, 60, 70, 80, 90, 100$`, color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$100 = 10$ tens` },
          ],
        },
        {
          say: r`So tell me: how many tens are there in seventy? Count in tens and fold down a finger each time.`,
          board: [{ type: 'write', text: r`$70$ — how many tens?`, color: RED }],
          check: {
            question: r`How many tens are there in $70$?`,
            choices: ['$7$', '$70$', '$10$', '$17$'],
            answerIndex: 0,
            explanation: r`Ten, twenty, …, seventy — seven tens: $70 = 7 \times 10$. ($70$ is the number of ones, $10$ is the number of ones in one ten.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Dilnoza has $34$ stamps, and Jasur has $43$ stamps. Both numbers have the digits $3$ and $4$. Who has more stamps?
\end{example}
The digits are the same, but the numbers are different. So \emph{where} a digit stands really matters.`,
      steps: [
        {
          say: r`Here's a funny story. Dilnoza has thirty-four stamps, and Jasur has forty-three stamps. Both numbers have the digits three and four. Dilnoza says: “We have the same number of stamps!” Is she right?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Dilnoza: $34$ stamps`, color: BLUE },
            { type: 'write', text: r`Jasur: $43$ stamps`, color: BLUE },
            { type: 'write', text: 'The same digits — the same numbers?', color: RED },
          ],
        },
        {
          say: r`No, they're not the same! The digits are the same, but the places they stand in are different. Digits in a number are like seats in a cinema: the seat on the left means one thing, the seat on the right means something else. Today we'll find out the secret of these seats.`,
          board: [
            { type: 'write', text: 'The place of a digit matters!', color: RED },
            { type: 'underline', color: RED },
            rect(-4, 2, -0.5, -1),
            rect(0.5, 2, 4, -1),
            { type: 'point', at: [-2.25, 0.2], label: '?' },
            { type: 'point', at: [2.25, 0.2], label: '?' },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's build numbers with ten rods and unit cubes.
\begin{itemize}
\item $34$: $\ 3$ rods and $4$ cubes — $30 + 4$.
\item $43$: $\ 4$ rods and $3$ cubes — $40 + 3$.
\end{itemize}
$43$ has more rods, so $43 > 34$.`,
      steps: [
        {
          say: r`Let's build Dilnoza's stamps. Thirty-four is three ten rods and four single cubes. Ten, twenty, thirty — and one, two, three, four more. Thirty-four! The digit three shows the number of rods, and the digit four shows the number of cubes.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$34$: $3$ rods and $4$ cubes`, color: BLUE },
            { type: 'write', text: r`$34 = 30 + 4$` },
            ...bars(3, -6, -3),
            ...cubes(4, -2, -3),
          ],
        },
        {
          say: r`Now Jasur's: forty-three is four rods and three cubes. Compare them: Jasur has more rods! One rod is the same as ten cubes, and a few extra cubes can't beat it. So forty-three is bigger than thirty-four. Jasur has more stamps.`,
          board: [
            { type: 'write', text: r`$43$: $4$ rods and $3$ cubes`, color: BLUE },
            { type: 'write', text: r`$43 = 40 + 3$` },
            { type: 'write', text: r`$43 > 34$`, color: GREEN },
            { type: 'box', color: GREEN },
            ...bars(4, -6, -3),
            ...cubes(3, -1, -3),
          ],
        },
        {
          say: r`Now you read one. On the board there are two rods and six cubes. Which number is it?`,
          board: [
            { type: 'write', text: 'Which number is it?', color: RED },
            ...bars(2, -4, -3),
            ...cubes(6, -1, -3),
          ],
          check: {
            question: 'Two rods and six cubes — which number is it?',
            choices: ['$26$', '$62$', '$8$', '$206$'],
            answerIndex: 0,
            explanation: r`$2$ tens and $6$ ones: $20 + 6 = 26$. ($62$ — the digits got swapped, $8 = 2 + 6$ — each rod was counted as one, $206$ — “twenty” and “six” were written side by side.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
In a two-digit number, the digit on the \textbf{right} is in the \textbf{ones} place, and the digit on the \textbf{left} is in the \textbf{tens} place. In $34$: $3$ tens and $4$ ones.
\end{definition}
\begin{rule}
A number is the sum of its place values: $\ 34 = 30 + 4$, $\ 58 = 50 + 8$.
\end{rule}
\textbf{Why can't a place hold a digit bigger than $9$?} Because as soon as we collect $10$ ones, they turn into one ten and move to the place on the left.

\textbf{The job of zero.} $40$ is $4$ tens and $0$ ones. The zero keeps the ones place filled: without it we would have $4$ — a completely different number.`,
      steps: [
        {
          say: r`Now let's say it exactly. In a two-digit number, the digit on the right is in the ones place, and the digit on the left is in the tens place. Let's draw a table: the left column is tens, the right column is ones. In thirty-four, the tens column has three and the ones column has four. So thirty-four is thirty plus four.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Tens on the left, ones on the right', color: BLUE },
            { type: 'write', text: r`$34 = 30 + 4$`, color: GREEN },
            { type: 'box', color: RED },
            ...table('3', '4'),
          ],
        },
        {
          say: r`Why can't the ones place have a digit bigger than nine? Look: if we stack ten cubes on top of each other, they make exactly one rod. As soon as we collect ten ones, they turn into one ten and move over to the place on the left.`,
          board: [
            { type: 'write', text: '10 ones = 1 ten', color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: 'A place holds at most 9' },
            ...bar(-2, -3),
            ...range(0, 10).map((k): A => rect(1, -3 + 0.5 * k, 1.6, -2.5 + 0.5 * k)),
            { type: 'point', at: [-0.8, -0.5], label: '=' },
          ],
        },
        {
          say: r`Now about zero. Forty is four tens and not a single one. There's a zero in the ones place. If we rub out the zero, we're left with four — just four little cubes! Zero is small, but it guards the place.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$40$ — $4$ tens and $0$ ones`, color: BLUE },
            { type: 'write', text: r`$40 \ne 4$`, color: RED },
            ...table('4', '0'),
          ],
        },
        {
          say: r`Let's check. In the number fifty-eight, what does the digit five mean?`,
          board: [{ type: 'write', text: r`$58$: what does the $5$ mean?`, color: RED }],
          check: {
            question: r`What does the digit $5$ mean in the number $58$?`,
            choices: ['5 ones', '5 tens', '58 ones', '5 hundreds'],
            answerIndex: 1,
            explanation: r`The $5$ is on the left, in the tens place: $58 = 50 + 8$, that is $5$ tens and $8$ ones. A two-digit number has no hundreds.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[Three methods]
\begin{enumerate}
\item \textbf{Expanding:} $67 = 60 + 7$; $\ 8$ tens $3$ ones $= 83$.
\item \textbf{Comparing:} first compare the tens; if they are equal, compare the ones. $47 < 52$ (because $4 < 5$), $\ 63 < 68$ (the tens are equal, $3 < 8$).
\item \textbf{Regrouping:} we swap $10$ ones for $1$ ten: $2$ tens $15$ ones $= 3$ tens $5$ ones $= 35$.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`The first method is expanding a number. Sixty-seven is sixty plus seven. It works the other way too: eight tens and three ones make eighty-three. We just write the tens digit on the left and the ones digit on the right.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Expanding', color: BLUE },
            { type: 'write', text: r`$67 = 60 + 7$` },
            { type: 'write', text: r`$8$ tens $3$ ones $= 83$` },
          ],
        },
        {
          say: r`The second method is comparing. Forty-seven and fifty-two: first we look at the tens. Four is less than five — so forty-seven is smaller, and we don't even need to look at the ones. Sixty-three and sixty-eight: the tens are equal, so now we look at the ones — three is less than eight.`,
          board: [
            { type: 'write', text: '2) Comparing: tens first', color: BLUE },
            { type: 'write', text: r`$47 < 52$, because $4 < 5$` },
            { type: 'write', text: r`$63 < 68$: the tens are equal, $3 < 8$` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The third method is regrouping. We have two rods and fifteen cubes. We take ten of the fifteen cubes and make one new rod. Now there are three rods and five cubes — thirty-five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) 10 ones → 1 ten', color: BLUE },
            { type: 'write', text: r`$2$ tens $15$ ones` },
            { type: 'write', text: r`$= 3$ tens $5$ ones $= 35$`, color: GREEN },
            { type: 'underline', color: GREEN },
            ...bars(2, -6, -4),
            ...cubes(15, -2.5, -4),
            rect(-2.7, -4.2, -0.9, -0.1),
          ],
        },
        {
          say: r`Now you regroup: four tens and twelve ones. Ten of the twelve ones become a new ten. Which number do you get?`,
          board: [{ type: 'write', text: r`$4$ tens $12$ ones $= \ ?$`, color: RED }],
          check: {
            question: r`$4$ tens and $12$ ones — which number is it?`,
            choices: ['$52$', '$412$', '$16$', '$42$'],
            answerIndex: 0,
            explanation: r`$12$ ones $= 1$ ten $2$ ones. Altogether $5$ tens $2$ ones $= 52$ (or $40 + 12 = 52$). ($412$ — written side by side, $16 = 4 + 12$, $42$ — ten ones got lost.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Each box has $10$ pencils. There are $7$ boxes and $6$ more loose pencils. How many pencils are there altogether?
\end{example}
\begin{solution}
$7$ tens $6$ ones $= 76$ pencils.
\end{solution}
\begin{example}
Find the biggest of the numbers $69$, $71$, $17$, $70$.
\end{example}
\begin{solution}
The most tens is $7$: $71$ and $70$. Their ones: $1 > 0$. The biggest is $71$.
\end{solution}
\begin{example}
Use the digits $3$ and $8$ (each one once) to make the biggest two-digit number.
\end{example}
\begin{solution}
We put the bigger digit in the tens place: $83$. (The smallest is $38$.)
\end{solution}
\begin{example}
Find the number that comes after $59$.
\end{example}
\begin{solution}
If we add $1$ to $9$ ones, we get $10$ ones — a new ten: $5$ tens $+ 1$ ten $= 6$ tens, $\ 60$.
\end{solution}
\begin{example}
A two-digit number has $3$ more tens than ones, and its digits add up to $9$. Which number is it?
\end{example}
\begin{solution}
Let's check the pairs of digits that add up to $9$: $9$ and $0$, $8$ and $1$, $7$ and $2$, $6$ and $3$, $5$ and $4$. The pair with a difference of $3$ is $6$ and $3$. There are more tens, so the number is $63$.
\end{solution}`,
      steps: [
        {
          say: r`Now some examples. The first: each box has ten pencils, and there are seven boxes and six more loose pencils. Each box is one ten. Seven tens and six ones — seventy-six pencils.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $7$ boxes ($10$ in each) and $6$ pencils`, color: BLUE },
            { type: 'write', text: r`$7$ tens $6$ ones $= 76$`, color: GREEN },
            ...range(0, 7).map((i): A => rect(-7 + 1.4 * i, -1, -6 + 1.4 * i, 2)),
            ...range(0, 6).map(
              (i): A => ({
                type: 'line',
                from: [3.2 + 0.6 * i, -1],
                to: [3.2 + 0.6 * i, 2],
                color: BLUE,
              }),
            ),
          ],
        },
        {
          say: r`The second: sixty-nine, seventy-one, seventeen and seventy. Which one is the biggest? Look at the tens first, and at the ones if you need to.`,
          board: [
            { type: 'write', text: r`2) $69, \ 71, \ 17, \ 70$ — the biggest?`, color: BLUE },
          ],
          check: {
            question: 'Find the biggest number.',
            choices: ['$69$', '$71$', '$17$', '$70$'],
            answerIndex: 1,
            explanation: r`The tens: $6$, $7$, $1$, $7$. The most is $7$: $71$ and $70$. Their ones: $1 > 0$, so $71$ is the biggest. ($69$ has lots of ones, but fewer tens; $17$ has only one ten.)`,
          },
        },
        {
          say: r`The third: use the digits three and eight, each one once, to make the biggest two-digit number. A hint: which place is “worth more” — the tens or the ones?`,
          board: [{ type: 'write', text: r`3) The biggest number from $3$ and $8$`, color: BLUE }],
          check: {
            question: r`The biggest two-digit number made from the digits $3$ and $8$:`,
            choices: ['$83$', '$38$', '$11$', '$88$'],
            answerIndex: 0,
            explanation: r`The bigger digit $8$ goes in the tens place: $83 = 80 + 3$. $38$ is the smallest; $11 = 3 + 8$ is the sum; $88$ uses $8$ twice and has no $3$.`,
          },
        },
        {
          say: r`The fourth: which number comes after fifty-nine? Fifty-nine is five tens and nine ones. If we add one more one, there are ten ones. What happens to them?`,
          board: [{ type: 'write', text: r`4) $59 + 1 = \ ?$`, color: BLUE }],
          check: {
            question: r`The number that comes after $59$:`,
            choices: ['$60$', '$510$', '$50$', '$69$'],
            answerIndex: 0,
            explanation: r`$9 + 1 = 10$ ones — that's a new ten: $5 + 1 = 6$ tens and $0$ ones, so $60$. ($510$ — “five” and “ten” written side by side; $50$ — the ten before; $69$ — ten was added.)`,
          },
        },
        {
          say: r`And a riddle! A two-digit number has three more tens than ones, and when we add its digits we get nine. Let's write out all the pairs that add up to nine in order: nine and zero, eight and one, seven and two, six and three, five and four. Which pair has a difference of three?`,
          board: [
            { type: 'write', text: r`5) The tens are $3$ more than the ones,`, color: BLUE },
            { type: 'write', text: r`the digits add up to $9$`, color: BLUE },
            { type: 'write', text: r`$9{+}0, \ 8{+}1, \ 7{+}2, \ 6{+}3, \ 5{+}4$` },
          ],
          check: {
            question: 'Which number is it?',
            choices: ['$63$', '$36$', '$93$', '$54$'],
            answerIndex: 0,
            explanation: r`$6 + 3 = 9$ and $6 - 3 = 3$, and there are more tens — $63$. $36$ has more ones; in $93$ the digits add up to $12$; in $54$ the difference is $1$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Writing “thirty-four” the way it sounds: “$304$”. But $304$ has three digits — it's a much bigger number! $\ 30 + 4 = 34$: the tens digit is $3$ and the ones digit is $4$.
\end{remark}
\begin{remark}[Mistake 2]
Swapping the digits: $4$ tens $7$ ones written as “$74$” is \emph{wrong}; the right number is $47$. The tens always go on the left!
\end{remark}
\begin{remark}[Mistake 3]
Comparing by the last digit: “$29 > 31$, because $9 > 1$” is \emph{wrong}. Tens first: $2 < 3$, so $29 < 31$.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first: when we hear “thirty-four”, writing thirty and then putting four next to it — that gives three hundred and four! That's a very big number. Thirty-four has only two digits: three and four. The second mistake is swapping the digits: four tens and seven ones is forty-seven, not seventy-four.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Thirty-four $= 304$ ✗`, color: RED },
            { type: 'write', text: r`Correct: $30 + 4 = 34$`, color: GREEN },
            { type: 'write', text: r`$4$ tens $7$ ones $= 74$ ✗`, color: RED },
            { type: 'write', text: r`Correct: $47$ — tens on the left`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake is comparing by the last digit. “Twenty-nine is bigger, because nine is bigger than one” — that's wrong! Twenty-nine has two rods, and thirty-one has three. One rod is the same as ten cubes, and nine cubes can't beat it. Tens first!`,
          board: [
            { type: 'write', text: r`$29 > 31$ ✗`, color: RED },
            { type: 'write', text: r`$2 < 3$ tens $\Rightarrow 29 < 31$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
            ...bars(2, -7, -4),
            ...cubes(9, -4.6, -4),
            ...bars(3, 1, -4),
            ...cubes(1, 4.4, -4),
          ],
        },
        {
          say: r`You be the judge: which comparison is written correctly?`,
          board: [{ type: 'write', text: 'Which comparison is correct?', color: RED }],
          check: {
            question: 'Which comparison is correct?',
            choices: ['$29 > 31$', '$58 < 49$', '$70 < 67$', '$46 < 64$'],
            answerIndex: 3,
            explanation: r`$46$ has $4$ tens, $64$ has $6$ tens: $4 < 6$, so $46 < 64$ ✓. The others are wrong: $29 < 31$, $\ 58 > 49$, $\ 70 > 67$ — in each one someone looked at the last digit.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item In a two-digit number, the left digit is the tens and the right digit is the ones: $34 = 30 + 4$.
\item $10$ ones $= 1$ ten; that's why a place holds at most $9$.
\item Zero keeps an empty place filled: $40 \ne 4$.
\item Comparing: tens first; if they are equal, then the ones.
\end{itemize}
\textbf{Next topic:} adding and subtracting within $100$ — we add tens to tens and ones to ones.`,
      steps: [
        {
          say: r`Let's sum up. In a two-digit number, the left digit tells us the tens, and the right digit tells us the ones. Ten ones make one ten. Zero guards an empty place. When we compare numbers, we look at the tens first.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$34 = 30 + 4$: $3$ tens, $4$ ones` },
            { type: 'write', text: r`$10$ ones $= 1$ ten` },
            { type: 'write', text: r`$40 \ne 4$` },
            { type: 'write', text: 'Comparing: tens first', color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`We'll really need this in the next lesson: when adding and subtracting within a hundred, we add tens to tens and ones to ones. You worked really well today — well done!`,
          board: [{ type: 'write', text: 'Next: adding and subtracting within 100', color: GRAY }],
        },
      ],
    },
  ],
};
