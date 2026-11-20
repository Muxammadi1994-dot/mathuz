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
const HEAD = ['HTh', 'TTh', 'Th', 'H', 'T', 'O'];
/**
 * A place value table of 6 places (hundred thousands … ones), cell width 2.2, top row = place names, bottom row = the
 * digits of n (right-aligned); a red line separates the thousands group from the ones group.
 */
const table = (n: number | null, y = -1.5): A[] => {
  const x0 = -6.6;
  const w = 2.2;
  const digits = n === null ? [] : String(n).split('');
  const first = 6 - digits.length;
  return [
    rect(x0, y - 1.4, x0 + 6 * w, y + 1.4),
    { type: 'line', from: [x0, y], to: [x0 + 6 * w, y], color: GRAY },
    ...range(1, 6).map(
      (c): A => ({
        type: 'line',
        from: [x0 + c * w, y - 1.4],
        to: [x0 + c * w, y + 1.4],
        ...(c === 3 ? { color: RED } : { color: GRAY }),
      }),
    ),
    ...HEAD.map((h, c): A => ({ type: 'point', at: [x0 + c * w + 0.5, y + 0.4], label: h })),
    ...digits.map(
      (d, k): A => ({ type: 'point', at: [x0 + (first + k) * w + 0.8, y - 1], label: d }),
    ),
  ];
};

/** Grade 4. Concept lesson: multi-digit numbers (up to a million) — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s1',
  conceptId: 'g4-multi-digit',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Big Numbers: Reading, Writing, Comparing',
    objectives: [
      'Read and write big numbers by splitting them into groups of three digits (up to a million)',
      'Name the places and the groups: the ones group and the thousands group',
      'Explain that the value of a digit depends on its place',
      'Compare big numbers and put them in order',
      'Round a number to the nearest thousand and to the nearest ten',
    ],
    prerequisites: ['Numbers up to a thousand', 'Place value: hundreds, tens, ones'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: three-digit numbers',
        goal: 'Review hundreds, tens and ones, and that 10 of one place make 1 of the next',
        keyPoints: ['345 = 3 hundreds 4 tens 5 ones', '10 ones = 1 ten, 10 tens = 1 hundred'],
        exampleIdeas: ['507 — a 0 in the tens place'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'How many seats are there in a stadium?',
        goal: 'Show that we need numbers bigger than a thousand in real life',
        keyPoints: ['A stadium: 34,000 seats', 'People in a city: millions'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Collecting in tens',
        goal: 'Discover how a thousand, ten thousand, a hundred thousand and a million are made',
        keyPoints: [
          '10 hundreds = 1 thousand',
          '10 thousands = 1 ten thousand, 10 ten thousands = 1 hundred thousand',
          '10 hundred thousands = 1,000,000',
        ],
        exampleIdeas: ['How many hundreds make one thousand?'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Places and groups',
        goal: 'Read and write a number by splitting it into groups of three from the right',
        keyPoints: [
          'The ones group: ones, tens, hundreds',
          'The thousands group: thousands, ten thousands, hundred thousands',
          'An empty place gets a 0',
        ],
        exampleIdeas: ['245,307', '12,504'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Comparing and rounding',
        goal: 'Compare by the number of digits, then from the biggest place; round to the nearest thousand',
        keyPoints: [
          'The number with more digits is bigger',
          'The same number of digits — compare from the left',
          'Rounding: if the next digit is 5 or more — round up',
        ],
        exampleIdeas: ['45,309 > 45,290', '47,680 ≈ 48,000', '98,765 < 102,345'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Reading → writing from place values → the biggest number → rounding → a fun question',
        keyPoints: [
          '305,040',
          '7 hundred thousands 3 thousands 6 tens',
          '4 numbers',
          '384,520',
          '100,000 − 99,999',
        ],
        exampleIdeas: ['703,060', '65,012', '385,000', '1'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Leaving out zeros, comparing by the first digit, rounding wrongly',
        keyPoints: ['12 thousand 5 ≠ 125', '9,876 > 12,345 ✗', '47,680 ≈ 47,000 ✗'],
        exampleIdeas: ['Choose the correct statement'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: ['Groups of three', 'Comparing — from the left', 'The rounding rule'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A three-digit number has three places: \textbf{hundreds}, \textbf{tens} and \textbf{ones}. For example, $345 = 3$ hundreds $4$ tens $5$ ones $= 300 + 40 + 5$.

Ten ones make one ten, and ten tens make one hundred. If a place is empty, we write $0$ there: $507 = 5$ hundreds $0$ tens $7$ ones.`,
      steps: [
        {
          say: r`Hello, my friend! First let's remember three-digit numbers. Three hundred and forty-five is three hundreds, four tens and five ones. We can also write it as three hundred plus forty plus five. Every digit has its own home — its place.`,
          board: [
            { type: 'write', text: r`$345 = 300 + 40 + 5$`, color: BLUE },
            { type: 'write', text: '3 hundreds, 4 tens, 5 ones' },
            ...table(345),
          ],
        },
        {
          say: r`Let's remember one more thing: ten ones together make one ten, and ten tens make one hundred. If a place has nothing in it, we write a zero there — the zero keeps the empty home safe.`,
          board: [
            { type: 'write', text: r`$10$ ones $= 1$ ten`, color: GREEN },
            { type: 'write', text: r`$10$ tens $= 1$ hundred`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Come on, let's remember: in the number five hundred and seven, which digit is in the tens place?`,
          board: [{ type: 'write', text: r`$507$: which digit is in the tens place?`, color: RED }],
          check: {
            question: r`The digit in the tens place of $507$ is:`,
            choices: ['$0$', '$5$', '$7$', '$50$'],
            answerIndex: 0,
            explanation: r`$507 = 5$ hundreds $0$ tens $7$ ones. ($5$ is in the hundreds place, $7$ is in the ones place; $50$ is not a digit, it is a number.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`In real life we often meet numbers bigger than a thousand: a stadium has $34{,}000$ seats, a book has $250{,}000$ letters, and several million people live in a city. We will learn to read, write and compare numbers like these.`,
      steps: [
        {
          say: r`Have you ever been to a football match? A big stadium has thirty-four thousand seats. And millions of people live in a city. How do we write numbers like these? Three-digit numbers are not enough any more — we need new places.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`A stadium: $34{,}000$ seats`, color: BLUE },
            { type: 'write', text: r`A city: more than $3{,}000{,}000$ people`, color: BLUE },
            rect(-5, -3, 5, 1),
            { type: 'line', from: [0, -3], to: [0, 1], color: GRAY },
            { type: 'circle', center: [0, -1], r: 1 },
          ],
        },
        {
          say: r`Another question: which is bigger — thirty-four thousand or nine thousand, nine hundred and ninety-nine? To answer, we need to know how a number is built. That's what we'll learn today.`,
          board: [
            { type: 'write', text: r`$34{,}000 \ ? \ 9{,}999$`, color: RED },
            { type: 'write', text: 'Know how a number is built — find the answer', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Ten hundreds make one \textbf{thousand}: $\ 100 \times 10 = 1{,}000$. In the same way:
\begin{itemize}
\item $10$ thousands $=$ one ten thousand: $10{,}000$;
\item $10$ ten thousands $=$ one hundred thousand: $100{,}000$;
\item $10$ hundred thousands $=$ one \textbf{million}: $1{,}000{,}000$.
\end{itemize}
Each time we collect ten, a new place appears on the left.`,
      steps: [
        {
          say: r`Let's think with boxes. One box holds a hundred pencils. Ten boxes like that make a thousand pencils. Ten thousands make ten thousand, and ten ten-thousands make a hundred thousand. And ten hundred-thousands make one million! Each time we collect ten, a new place appears on the left.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$10 \times 100 = 1{,}000$`, color: BLUE },
            { type: 'write', text: r`$10 \times 1{,}000 = 10{,}000$`, color: BLUE },
            { type: 'write', text: r`$10 \times 10{,}000 = 100{,}000$`, color: BLUE },
            { type: 'write', text: r`$10 \times 100{,}000 = 1{,}000{,}000$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now let's make our place value table bigger. On the right are the three places we know: ones, tens, hundreds. To their left are three more: thousands, ten thousands and hundred thousands. Let's put thirty-four thousand in the table: three in the ten thousands place, four in the thousands place, and zeros in all the others.`,
          board: [
            { type: 'write', text: r`$34{,}000$ in the table`, color: BLUE },
            ...table(34000),
          ],
        },
        {
          say: r`Now you think: how many hundreds together make one thousand?`,
          board: [{ type: 'write', text: r`$? \times 100 = 1{,}000$`, color: RED }],
          check: {
            question: 'How many hundreds are there in one thousand?',
            choices: ['$10$', '$100$', r`$1{,}000$`, '$1$'],
            answerIndex: 0,
            explanation: r`$10 \times 100 = 1{,}000$. ($100$ hundreds make $10{,}000$; $1{,}000$ hundreds make $100{,}000$; one hundred is just $100$.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
We split a number into groups of \textbf{three} digits, starting from the right — these are \textbf{groups} (classes).
\begin{itemize}
\item \textbf{The ones group}: the ones, tens and hundreds places;
\item \textbf{The thousands group}: the thousands, ten thousands and hundred thousands places.
\end{itemize}
\end{definition}
\begin{rule}
Reading a big number: first read the number in the thousands group and say “thousand”, then read the ones group. When we write, we put a comma between the groups. An empty place gets a $0$.
\end{rule}
For example, $245{,}307$ — “two hundred and forty-five thousand, three hundred and seven”. $\ 12{,}504$ — “twelve thousand, five hundred and four”.`,
      steps: [
        {
          say: r`Now here's the rule. We split a big number into groups of three digits, starting from the right — these are called groups, or classes. The first group on the right is the ones group: ones, tens, hundreds. The second is the thousands group: thousands, ten thousands, hundred thousands.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Group = 3 places (from right to left)', color: BLUE },
            { type: 'box', color: BLUE },
            ...table(null, -1),
            { type: 'point', at: [-5.6, -3.6], label: 'thousands group' },
            { type: 'point', at: [1.2, -3.6], label: 'ones group' },
          ],
        },
        {
          say: r`Reading is easy: first we read the thousands group and say “thousand”, then we read the ones group. Two hundred and forty-five thousand, three hundred and seven. Look: the tens place is empty, so there's a zero there. We don't say the zero, but we always write it.`,
          board: [
            { type: 'write', text: r`$245{,}307$`, color: GREEN },
            {
              type: 'write',
              text: '“two hundred and forty-five thousand, three hundred and seven”',
            },
            ...table(245307, -2),
          ],
        },
        {
          say: r`Writing works the same way. Twelve thousand, five hundred and four: twelve goes in the thousands group, five hundred and four goes in the ones group. Each group must have three places. Five hundred and four has three digits, so the ones group is full.`,
          board: [
            { type: 'write', text: r`“twelve thousand | five hundred and four”`, color: BLUE },
            { type: 'write', text: r`$12{,}504$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. How do we write “twelve thousand, five hundred and four” in digits? Don't forget that the ones group has three places.`,
          board: [
            {
              type: 'write',
              text: r`“twelve thousand, five hundred and four” = ?`,
              color: RED,
            },
          ],
          check: {
            question: r`“Twelve thousand, five hundred and four” in digits:`,
            choices: [r`$12{,}504$`, r`$12{,}540$`, r`$120{,}504$`, r`$1{,}254$`],
            answerIndex: 0,
            explanation: r`The thousands group is $12$, the ones group is $504$: $12{,}504$. ($12{,}540$ — “five hundred and forty”; $120{,}504$ — “one hundred and twenty thousand”; $1{,}254$ — the zero got lost, and this is only one thousand.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Comparing.}
\begin{enumerate}
\item The number with more digits is bigger: $102{,}345 > 98{,}765$ (six digits and five digits).
\item If the numbers have the same number of digits, we compare from the left — from the biggest place: in $45{,}309$ and $45{,}290$ the thousands are equal, and in the hundreds place $3 > 2$, so $45{,}309 > 45{,}290$.
\end{enumerate}
\textbf{Rounding.} To round a number to the nearest thousand, we look at the digit in the hundreds place: if it is $0, 1, 2, 3, 4$, the thousands stay the same; if it is $5, 6, 7, 8, 9$, the thousands go up by one. The places on the right become zeros: $47{,}680 \approx 48{,}000$, $\ 47{,}280 \approx 47{,}000$.`,
      steps: [
        {
          say: r`Now let's compare numbers. The first rule: the number with more digits is bigger. Ninety-eight thousand, seven hundred and sixty-five has five digits, and one hundred and two thousand, three hundred and forty-five has six digits. So the second one is bigger! If the numbers have the same number of digits, we compare from the left, starting with the biggest place.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$98{,}765 < 102{,}345$ (5 digits < 6 digits)`,
              color: BLUE,
            },
            { type: 'write', text: r`$45{,}309$ and $45{,}290$:` },
            {
              type: 'write',
              text: r`$45 = 45$, hundreds: $3 > 2$ $\Rightarrow 45{,}309 > 45{,}290$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now rounding. Sometimes we don't need the exact number — a number that's close is enough. Let's round forty-seven thousand, six hundred and eighty to the nearest thousand: we look at the hundreds place — it's six. Six is five or more, so the thousands go up by one: forty-eight thousand.`,
          board: [
            {
              type: 'write',
              text: r`$47{,}680 \approx 48{,}000$ (hundreds: $6 \geq 5$)`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$47{,}280 \approx 47{,}000$ (hundreds: $2 < 5$)`,
              color: BLUE,
            },
            { type: 'line', from: [-7, -2], to: [7, -2] },
            { type: 'line', from: [-6, -2.4], to: [-6, -1.6] },
            { type: 'line', from: [6, -2.4], to: [6, -1.6] },
            { type: 'line', from: [0, -2.4], to: [0, -1.6], color: GRAY },
            { type: 'point', at: [-7, -3.4], label: '47,000' },
            { type: 'point', at: [5, -3.4], label: '48,000' },
            { type: 'line', from: [2.2, -2.4], to: [2.2, -1.6], color: RED },
            { type: 'point', at: [1.4, -1], label: '47,680' },
          ],
        },
        {
          say: r`Now you. Compare ninety-eight thousand, seven hundred and sixty-five with one hundred and two thousand, three hundred and forty-five. Which statement is correct?`,
          board: [{ type: 'write', text: r`$98{,}765 \ ? \ 102{,}345$`, color: RED }],
          check: {
            question: 'Which statement is correct?',
            choices: [
              r`$98{,}765 < 102{,}345$`,
              r`$98{,}765 > 102{,}345$`,
              r`$98{,}765 = 102{,}345$`,
              'We can’t compare them',
            ],
            answerIndex: 0,
            explanation: r`$98{,}765$ has five digits, $102{,}345$ has six digits; the number with more digits is bigger. Looking only at the first digit, $9 > 1$, is a mistake.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Read the number $305{,}040$.
\end{example}
\begin{solution}
The thousands group is $305$, the ones group is $040$: “three hundred and five thousand and forty”.
\end{solution}
\begin{example}
Write the number that has $7$ hundred thousands, $3$ thousands and $6$ tens.
\end{example}
\begin{solution}
$700{,}000 + 3{,}000 + 60 = 703{,}060$.
\end{solution}
\begin{example}
Find the biggest number: $56{,}210$, $\ 56{,}120$, $\ 65{,}012$, $\ 60{,}521$.
\end{example}
\begin{solution}
The numbers with $6$ in the ten thousands place are $65{,}012$ and $60{,}521$; in the thousands place $5 > 0$. The biggest is $65{,}012$.
\end{solution}
\begin{example}
Round $384{,}520$ to the nearest thousand.
\end{example}
\begin{solution}
There is a $5$ in the hundreds place: $\ 384{,}520 \approx 385{,}000$.
\end{solution}
\begin{example}
How much bigger is the smallest six-digit number than the biggest five-digit number?
\end{example}
\begin{solution}
$100{,}000 - 99{,}999 = 1$.
\end{solution}`,
      steps: [
        {
          say: r`Let's do some examples. The first one: let's read the number three hundred and five thousand and forty. We split it into groups: the thousands group has three hundred and five, and the ones group has zero, four, zero — that is, forty. We read it: three hundred and five thousand and forty.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $305{,}040$ — “three hundred and five thousand and forty”`,
              color: GREEN,
            },
            ...table(305040, -2),
          ],
        },
        {
          say: r`The second one: a number has seven hundred thousands, three thousands and six tens. Write this number in digits. Don't forget the empty places!`,
          board: [
            {
              type: 'write',
              text: r`2) $7$ hundred thousands, $3$ thousands, $6$ tens`,
              color: BLUE,
            },
          ],
          check: {
            question: 'The number is:',
            choices: [r`$703{,}060$`, r`$736{,}000$`, r`$7{,}360$`, r`$730{,}060$`],
            answerIndex: 0,
            explanation: r`$700{,}000 + 3{,}000 + 60 = 703{,}060$. ($736{,}000$ and $7{,}360$ — no zeros were put in the empty places; in $730{,}060$ the $3$ ended up in the ten thousands place.)`,
          },
        },
        {
          say: r`The third one: here are four numbers. Find the biggest one. First compare how many digits they have, then compare the digits from the left.`,
          board: [
            {
              type: 'write',
              text: r`3) $56{,}210$, $\ 56{,}120$, $\ 65{,}012$, $\ 60{,}521$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'The biggest number is:',
            choices: [r`$65{,}012$`, r`$60{,}521$`, r`$56{,}210$`, r`$56{,}120$`],
            answerIndex: 0,
            explanation: r`They all have five digits. The ten thousands place has $6$ in $65{,}012$ and $60{,}521$; in the thousands place $5 > 0$, so $65{,}012$ is the biggest. Looking at the last digits ($2$ or $1$) is a mistake.`,
          },
        },
        {
          say: r`The fourth one: round three hundred and eighty-four thousand, five hundred and twenty to the nearest thousand. Remember which place you need to look at.`,
          board: [
            {
              type: 'write',
              text: r`4) $384{,}520 \approx \ ?$ (to the nearest thousand)`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Round $384{,}520$ to the nearest thousand:`,
            choices: [r`$385{,}000$`, r`$384{,}000$`, r`$380{,}000$`, r`$384{,}500$`],
            answerIndex: 0,
            explanation: r`There is a $5$ in the hundreds place, so the thousands go up by one: $385{,}000$. ($384{,}000$ — the rule was used the wrong way round; $380{,}000$ — as if rounding to the nearest ten thousand; $384{,}500$ — rounding to the nearest hundred.)`,
          },
        },
        {
          say: r`The fifth one is a fun question. How much bigger is the smallest six-digit number than the biggest five-digit number? First write down both numbers.`,
          board: [
            { type: 'write', text: r`5) The smallest six-digit number: $100{,}000$`, color: BLUE },
            { type: 'write', text: r`The biggest five-digit number: $99{,}999$`, color: BLUE },
          ],
          check: {
            question: 'What is the difference?',
            choices: ['$1$', '$10$', r`$100{,}000$`, '$0$'],
            answerIndex: 0,
            explanation: r`$100{,}000 - 99{,}999 = 1$: they are next-door numbers. If we add one to $99{,}999$, all the places fill up and a new place appears.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Leaving out zeros: writing “twelve thousand and five” as $125$ or $1{,}205$. Correct: $12{,}005$ — the ones group has three places: $005$.
\end{remark}
\begin{remark}[Mistake 2]
Comparing by the first digit: “$9{,}876 > 12{,}345$, because $9 > 1$” is \emph{wrong}. First we compare how many digits the numbers have.
\end{remark}
\begin{remark}[Mistake 3]
Not looking at the right place when rounding: $47{,}680 \approx 47{,}000$ is \emph{wrong}; the hundreds place has $6$, so it is $48{,}000$.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first is leaving out zeros. People write twelve thousand and five as one hundred and twenty-five. No! The ones group has three places: zero, zero, five. The correct answer is twelve thousand and five: one, two, zero, zero, five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`“twelve thousand and five” $= 125$ ✗`, color: RED },
            { type: 'write', text: r`“twelve thousand and five” $= 12{,}005$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The second mistake is comparing by the first digit: people say nine is bigger than one, so nine thousand, eight hundred and seventy-six is bigger. No — first count the digits! The third mistake is not looking at the right place when rounding. When we round to the nearest thousand, we look at the hundreds place.`,
          board: [
            {
              type: 'write',
              text: r`$9{,}876 > 12{,}345$ ✗ (4 digits < 5 digits)`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$47{,}680 \approx 47{,}000$ ✗ $\quad 48{,}000$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`You be the judge. Only one of these four statements is correct. Which one? Check each one with the place value table.`,
          board: [{ type: 'write', text: 'Which statement is correct?', color: RED }],
          check: {
            question: 'Which statement is correct?',
            choices: [
              r`$9{,}876 > 12{,}345$`,
              r`$40{,}500 > 40{,}050$`,
              r`“three thousand and seven” $= 3{,}700$`,
              r`$47{,}680 \approx 47{,}000$ (to the nearest thousand)`,
            ],
            answerIndex: 1,
            explanation: r`$40{,}500 > 40{,}050$ ✓: the thousands are equal, and in the hundreds place $5 > 0$. The others are wrong: $9{,}876$ has four digits, so it is smaller; “three thousand and seven” $= 3{,}007$; $\ 47{,}680 \approx 48{,}000$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item We split a number into groups of three, starting from the right: the ones group and the thousands group.
\item $10$ hundred thousands $= 1{,}000{,}000$ (a million).
\item An empty place gets a $0$.
\item Comparing: first the number of digits, then the digits from the left.
\item Rounding to the nearest thousand: if the hundreds digit is $5$ or more — round up.
\end{itemize}
\textbf{Coming next:} written addition, subtraction, multiplication and division of big numbers.`,
      steps: [
        {
          say: r`Let's sum up. We split a big number into groups of three, starting from the right: the ones group and the thousands group. Ten hundred thousands make one million. An empty place gets a zero. When we compare, we first count the digits, then compare from the left. When we round, we look at the next place.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'Group = 3 places: ones, thousands' },
            { type: 'write', text: r`$10 \times 100{,}000 = 1{,}000{,}000$`, color: GREEN },
            { type: 'write', text: 'Comparing: number of digits → from the left', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: 'Rounding: 5 or more — round up' },
          ],
        },
        {
          say: r`At home, find some big numbers in a newspaper or on the internet — how many people live in a city, how high a mountain is — and read them out loud. In the next lesson we'll learn to add and multiply big numbers in columns. Well done, you worked brilliantly!`,
          board: [{ type: 'write', text: 'Next: written calculation', color: GRAY }],
        },
      ],
    },
  ],
};
