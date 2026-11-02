import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const sq = (x: number, y: number, w: number, h: number) => ({
  type: 'polygon' as const,
  points: [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ] as P[],
});
/**
 * Draws a number with place-value blocks: a hundred — a big square, a ten — a thin rod,
 * a one — a small circle (three in a row).
 */
const blocks = (h: number, t: number, o: number) => {
  const tx = -8 + h * 2.1 + (h ? 0.3 : 0);
  const ox = tx + t * 0.8 + 0.3;
  return [
    ...Array.from({ length: h }, (_, i) => sq(-8 + i * 2.1, -6.5, 1.8, 1.8)),
    ...Array.from({ length: t }, (_, i) => sq(tx + i * 0.8, -6.5, 0.5, 1.8)),
    ...Array.from({ length: o }, (_, i) => ({
      type: 'circle' as const,
      center: [ox + (i % 3) * 0.8 + 0.3, -4.9 - Math.floor(i / 3) * 0.8] as P,
      r: 0.28,
    })),
  ];
};

/** Grade 3. Numbers to 1000, column addition and subtraction — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s1',
  locale: 'en',
  grade: 3,
  plan: {
    title: 'Numbers to 1000',
    objectives: [
      'Split a three-digit number into hundreds, tens and ones: 375 = 300 + 70 + 5',
      'Write a number correctly by putting 0 in an empty place: 406',
      'Compare three-digit numbers',
      'Add three-digit numbers in columns (with carrying)',
      'Subtract three-digit numbers in columns (with borrowing) and check the answer',
    ],
    prerequisites: [
      'Numbers to 100: tens and ones',
      'Adding and subtracting within 100',
      'Adding and subtracting one-digit numbers',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Let's remember: tens and ones",
        goal: 'Recall how two-digit numbers are built and the number 100',
        keyPoints: ['47 = 40 + 7: 4 tens and 7 ones', '10 tens = 100', '100 comes after 99'],
        exampleIdeas: ['47 = 40 + 7', '99 + 1 = 100'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Numbers bigger than 100',
        goal: 'Big numbers in real life and the need to add them',
        keyPoints: [
          'There are 375 pupils at school — how is this number built?',
          '358 and 267 books were brought to the library — how many altogether? Hard to do in your head',
        ],
        exampleIdeas: ['375', '358 + 267'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Let's meet the hundreds",
        goal: 'Discover the idea of a hundred using blocks',
        keyPoints: [
          '100, 200, ..., 1000 — counting in hundreds',
          '10 hundreds = 1000 (one thousand)',
          '3 hundreds, 7 tens, 5 ones = 375',
        ],
        exampleIdeas: ['375 in blocks', '2 hundreds 4 tens 6 ones = 246'],
      },
      {
        id: 'place-value',
        kind: 'define',
        title: 'Three-digit numbers: hundreds, tens, ones',
        goal: 'State the places, writing 0 in an empty place, and the rule for comparing',
        keyPoints: [
          '375 = 300 + 70 + 5',
          'If a place has no digit, we write 0: 406',
          'Comparing: hundreds first, then tens, then ones',
          '399 + 1 = 400',
        ],
        exampleIdeas: ['406', '512 > 498', '401 > 398 > 389 > 299'],
      },
      {
        id: 'column',
        kind: 'method',
        title: 'Column addition and subtraction',
        goal: 'Show the steps of the column method on two examples',
        keyPoints: [
          'Write each place under the same place',
          'Start from the ones — on the right',
          'When adding, if a place goes over 10, carry 1',
          'When subtracting, if there is not enough, borrow 1 from the next place',
          'Check subtraction with addition',
        ],
        exampleIdeas: ['358 + 267 = 625', '512 − 187 = 325'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'A staircase: adding without carrying → carrying twice → borrowing across a zero → two-step problem → missing digits puzzle',
        keyPoints: [
          'Adding without carrying',
          'Adding with carrying twice',
          'Subtracting from a number with 0 tens',
          'A library problem',
          'Finding the missing digits',
        ],
        exampleIdeas: [
          '423 + 256 = 679',
          '476 + 258 = 734',
          '704 − 238 = 466',
          '650 − 275 + 148 = 523',
          '3□7 + 24□ = 612',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Writing 406 as 46 — no 0 in the empty place',
          'Writing 3910 after 399',
          'Forgetting the carried 1: 358 + 267 = 515',
          'Not reducing the place we borrowed from: 512 − 187 = 335',
        ],
        exampleIdeas: ['406', '400', '625', '325'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together and link them to the next topic',
        keyPoints: [
          'A three-digit number is made of hundreds, tens and ones: 375 = 300 + 70 + 5, and we write 0 in an empty place.',
          'To compare numbers, we look at the hundreds first, then the tens, then the ones.',
          'In the column method each place goes under the same place and we start from the ones: when adding we carry 1, when subtracting we borrow from the next place.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A two-digit number is made of tens and ones: $47 = 40 + 7$ — $4$ tens and $7$ ones.
\[ 10 \text{ ones} = 1 \text{ ten}, \qquad 10 \text{ tens} = 100. \]
The largest two-digit number is $99$. If we add $1$ to it, we get the first three-digit number: $99 + 1 = 100$.`,
      steps: [
        {
          say: r`Hello, my friend! Today we are going to meet the numbers up to one thousand. First, let's remember: forty-seven is four tens and seven ones. Look, the tens are rods and the ones are little circles.`,
          board: [
            { type: 'write', text: r`$47 = 40 + 7$`, color: BLUE },
            { type: 'write', text: r`$4$ tens and $7$ ones` },
            ...blocks(0, 4, 7),
          ],
        },
        {
          say: r`Ten tens together make one hundred. The largest two-digit number is ninety-nine. What do you think — if we add one to ninety-nine, which number do we get?`,
          board: [
            { type: 'write', text: r`$10$ tens $= 100$`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$99 + 1 = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $99 + 1$?`,
            choices: ['$100$', '$910$', '$990$', '$98$'],
            answerIndex: 0,
            explanation: r`$9 + 1 = 10$ ones — a new ten; now $9 + 1 = 10$ tens — that is $100$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[school]
$375$ pupils study at our school. How is this number built, and how do we read it?
\end{example}
\begin{example}[library]
$358$ books were brought to the library on the first day and $267$ on the second day. How many books were brought altogether?
\end{example}
Adding such big numbers in your head is hard. Today we will learn a handy way to do it — the \textbf{column method}.`,
      steps: [
        {
          say: r`A question: there are three hundred and seventy-five pupils at our school. That number is bigger than a hundred! How is it built? How many hundreds and how many tens does it have? Today we will find out.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'There are $375$ pupils at school', color: BLUE },
            { type: 'write', text: 'How is this number built?' },
          ],
        },
        {
          say: r`A second question: three hundred and fifty-eight books and two hundred and sixty-seven books were brought to the library. How many altogether? It's hard to work out in your head and easy to make a mistake. That's why we'll learn the column method.`,
          board: [
            { type: 'write', text: r`Books: $358 + 267 = \ ?$`, color: BLUE },
            { type: 'write', text: "Hard in your head — let's use columns!", color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`We put a hundred ones together into one big square — that is a \textbf{hundred}. Let's count in hundreds:
\[ 100,\ 200,\ 300,\ 400,\ 500,\ 600,\ 700,\ 800,\ 900,\ 1000. \]
$10$ hundreds make one \textbf{thousand}: $1000$.
\begin{example}
$3$ hundreds, $7$ tens and $5$ ones make $375$ (three hundred and seventy-five).
\end{example}`,
      steps: [
        {
          say: r`We put a hundred ones together into one big square — that's a hundred. Now let's count in hundreds: one hundred, two hundred, three hundred... nine hundred. When there are ten — one thousand! Ten hundreds make one thousand.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Counting in hundreds:', color: BLUE },
            { type: 'write', text: r`$100,\ 200,\ 300,\ 400,\ 500,$` },
            { type: 'write', text: r`$600,\ 700,\ 800,\ 900,\ 1000$` },
            { type: 'write', text: r`$10$ hundreds $= 1000$ (one thousand)`, color: RED },
            { type: 'box', color: RED },
            ...Array.from({ length: 5 }, (_, i) => sq(-8 + i * 3.3, -2, 2.6, 2.6)),
            ...Array.from({ length: 5 }, (_, i) => sq(-8 + i * 3.3, -6, 2.6, 2.6)),
          ],
        },
        {
          say: r`Now let's build the number of pupils from blocks. Three big squares — three hundred. Seven rods — seventy. Five little circles — five. All together — three hundred and seventy-five!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3$ hundreds, $7$ tens, $5$ ones` },
            { type: 'write', text: r`$300 + 70 + 5 = 375$`, color: GREEN },
            { type: 'underline', color: GREEN },
            ...blocks(3, 7, 5),
          ],
        },
        {
          say: r`Now you build one. Two hundreds, four tens and six ones. Which number do we get? Start with the hundreds.`,
          board: [{ type: 'write', text: r`$2$ hundreds, $4$ tens, $6$ ones $= \ ?$`, color: RED }],
          check: {
            question: r`Which number is made of $2$ hundreds, $4$ tens and $6$ ones?`,
            choices: ['$246$', '$642$', '$12$', '$2046$'],
            answerIndex: 0,
            explanation: r`$200 + 40 + 6 = 246$. The hundreds are written on the left, the ones on the right.`,
          },
        },
      ],
    },
    /* 4. place value (define) */
    {
      materialLatex: r`\begin{definition}
A three-digit number has three places: the first from the right is the \textbf{ones} place, the second is the \textbf{tens} place and the third is the \textbf{hundreds} place:
\[ 375 = 300 + 70 + 5. \]
\end{definition}
\[ 10 \text{ ones} = 1 \text{ ten}, \quad 10 \text{ tens} = 1 \text{ hundred}, \quad 10 \text{ hundreds} = 1000. \]
\begin{rule}[an empty place]
If a place has nothing in it, we write $0$ there: $4$ hundreds and $6$ ones make $406$ ($400 + 0 + 6$).
\end{rule}
\begin{rule}[comparing]
First compare the hundreds; if they are equal, the tens; if those are equal too, the ones: $512 > 498$, because $5 > 4$ (hundreds).
\end{rule}
\begin{remark}
$400$ comes after $399$: adding $1$ to $9$ ones makes a new ten, and adding $1$ to $9$ tens makes a new hundred.
\end{remark}`,
      steps: [
        {
          say: r`Now let's name the places. In three hundred and seventy-five, the five on the right is in the ones place, the seven in the middle is in the tens place, and the three on the left is in the hundreds place. So three hundred and seventy-five is three hundred, seventy and five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Place value', color: BLUE },
            { type: 'write', text: r`$375$: $3$ — hundreds, $7$ — tens, $5$ — ones` },
            { type: 'formula', latex: r`375 = 300 + 70 + 5` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`What if a place is empty? There are four hundreds and six ones, but no tens. We must write a zero in the tens place: four hundred and six. Look, there are no rods in the blocks — that's why it's zero.`,
          board: [
            { type: 'write', text: r`$4$ hundreds, $0$ tens, $6$ ones` },
            { type: 'write', text: r`$400 + 0 + 6 = 406$`, color: GREEN },
            { type: 'write', text: 'An empty place gets a 0!', color: RED },
            { type: 'underline', color: RED },
            ...blocks(4, 0, 6),
          ],
        },
        {
          say: r`How do we compare numbers? First we look at the hundreds: five hundred and twelve has five hundreds, four hundred and ninety-eight has four. So five hundred and twelve is bigger, even though it has fewer tens. Now you find the biggest number!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Hundreds first, then tens, then ones', color: BLUE },
            { type: 'write', text: r`$512 > 498$, because $5 > 4$` },
            { type: 'write', text: r`$399 + 1 = 400$`, color: GREEN },
            { type: 'write', text: r`$389,\ 398,\ 401,\ 299$ — which is biggest?`, color: RED },
          ],
          check: {
            question: r`Find the biggest number: $389,\ 398,\ 401,\ 299$.`,
            choices: ['$401$', '$398$', '$389$', '$299$'],
            answerIndex: 0,
            explanation: r`Compare the hundreds: only $401$ has $4$ hundreds, the others have $3$ or $2$. So $401$ is the biggest.`,
          },
        },
      ],
    },
    /* 5. column (method) */
    {
      materialLatex: r`\begin{rule}[the column method]
\begin{enumerate}
\item Write the numbers with \textbf{each place under the same place}: ones under ones, tens under tens, hundreds under hundreds.
\item Start working from the \textbf{ones} (on the right).
\item When adding, if a place adds up to $10$ or more, write down its ones digit and \textbf{carry} the $1$ to the next place.
\item When subtracting, if a place does not have enough, \textbf{borrow} $1$ from the next place (it becomes $10$), and the next place goes down by $1$.
\item Check subtraction with addition.
\end{enumerate}
\end{rule}
\begin{example}
\[ \begin{array}{r} 358 \\ +\,267 \\ \hline 625 \end{array} \]
$8 + 7 = 15$: write $5$, carry $1$. $5 + 6 + 1 = 12$: write $2$, carry $1$. $3 + 2 + 1 = 6$. Answer: $625$.
\end{example}
\begin{example}
\[ \begin{array}{r} 512 \\ -\,187 \\ \hline 325 \end{array} \]
We can't take $7$ from $2$: borrow $1$ from the tens, $12 - 7 = 5$. The tens now have $0$, and we can't take $8$ from $0$: borrow from the hundreds, $10 - 8 = 2$. The hundreds now have $4$: $4 - 1 = 3$. Answer: $325$. Check: $325 + 187 = 512$.
\end{example}`,
      steps: [
        {
          say: r`Now let's add in columns. I write two hundred and sixty-seven under three hundred and fifty-eight — ones under ones. We start with the ones: eight plus seven is fifteen. We write the five and carry the one — I'll write it in red at the top.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Column addition', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & {\color{#e03131}\scriptstyle 1} & {\color{#e03131}\scriptstyle 1} & \\ & 3 & 5 & 8 \\ + & 2 & 6 & 7 \\ \hline & 6 & 2 & 5 \end{array}`,
            },
            { type: 'write', text: r`Ones: $8 + 7 = 15$ — write $5$, carry $1$` },
          ],
        },
        {
          say: r`The tens: five plus six is eleven, plus the carried one — twelve. We write the two and carry the one. The hundreds: three plus two plus one — six. The answer is six hundred and twenty-five books!`,
          board: [
            { type: 'write', text: r`Tens: $5 + 6 + 1 = 12$ — write $2$, carry $1$` },
            { type: 'write', text: r`Hundreds: $3 + 2 + 1 = 6$` },
            { type: 'write', text: r`$358 + 267 = 625$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Work it out in columns: $246 + 135$.`,
            choices: ['$381$', '$371$', '$3711$', '$481$'],
            answerIndex: 0,
            explanation: r`$6 + 5 = 11$: write $1$, carry $1$. $4 + 3 + 1 = 8$. $2 + 1 = 3$. Answer: $381$.`,
          },
        },
        {
          say: r`Now subtraction: five hundred and twelve take away one hundred and eighty-seven. We can't take seven from two — so we borrow one from the tens: twelve minus seven is five. The tens now have zero, and we can't take eight — so we borrow from the hundreds: ten minus eight is two. The hundreds now have four: four minus one is three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Column subtraction', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & 5 & 1 & 2 \\ - & 1 & 8 & 7 \\ \hline & 3 & 2 & 5 \end{array}`,
            },
            { type: 'write', text: r`Ones: $12 - 7 = 5$ (borrow from the tens)` },
            { type: 'write', text: r`Tens: $10 - 8 = 2$ (borrow from the hundreds)` },
            { type: 'write', text: r`Hundreds: $4 - 1 = 3$` },
            { type: 'write', text: r`Check: $325 + 187 = 512$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$423 + 256$.
\end{example}
\begin{solution}
$3 + 6 = 9$, $2 + 5 = 7$, $4 + 2 = 6$. Answer: $679$.
\end{solution}
\begin{example}
$476 + 258$.
\end{example}
\begin{solution}
$6 + 8 = 14$: write $4$, carry $1$. $7 + 5 + 1 = 13$: write $3$, carry $1$. $4 + 2 + 1 = 7$. Answer: $734$.
\end{solution}
\begin{example}
$704 - 238$.
\end{example}
\begin{solution}
We can't take $8$ from $4$, and the tens place has $0$. We borrow from the hundreds: $704 = 6$ hundreds, $9$ tens, $14$ ones. $14 - 8 = 6$, $9 - 3 = 6$, $6 - 2 = 4$. Answer: $466$. Check: $466 + 238 = 704$.
\end{solution}
\begin{example}[library]
A library had $650$ books. $275$ books were lent to pupils, then $148$ books were returned. How many books does the library have now?
\end{example}
\begin{solution}
$650 - 275 = 375$ books were left. $375 + 148 = 523$ books now.
\end{solution}
\begin{example}[puzzle]
Find the missing digits: $3\square 7 + 24\square = 612$.
\end{example}
\begin{solution}
Ones: $7 + \square$ must end in $2$, so $7 + 5 = 12$ — the digit is $5$, carry $1$. Tens: $\square + 4 + 1$ must end in $1$, so $6 + 4 + 1 = 11$ — the digit is $6$, carry $1$. Hundreds: $3 + 2 + 1 = 6$ ✓. Answer: $367 + 245 = 612$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. The first one is easy: four hundred and twenty-three plus two hundred and fifty-six. No place goes over ten: nine, seven, six. The answer is six hundred and seventy-nine.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $423 + 256$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & 4 & 2 & 3 \\ + & 2 & 5 & 6 \\ \hline & 6 & 7 & 9 \end{array}`,
            },
            { type: 'write', text: r`$3 + 6 = 9$, $\ 2 + 5 = 7$, $\ 4 + 2 = 6$`, color: GREEN },
          ],
        },
        {
          say: r`In the second one we carry twice. Six plus eight is fourteen: write the four and carry one; seven plus five plus one is thirteen: write the three and carry one again. In the hundreds, four plus two plus one is seven — the answer is seven hundred and thirty-four.`,
          board: [
            { type: 'write', text: r`2) $476 + 258$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & {\color{#e03131}\scriptstyle 1} & {\color{#e03131}\scriptstyle 1} & \\ & 4 & 7 & 6 \\ + & 2 & 5 & 8 \\ \hline & 7 & 3 & 4 \end{array}`,
            },
            { type: 'write', text: r`$476 + 258 = 734$`, color: GREEN },
          ],
          check: {
            question: r`What is $589 + 211$?`,
            choices: ['$800$', '$790$', '$700$', '$7910$'],
            answerIndex: 0,
            explanation: r`$9 + 1 = 10$: write $0$, carry $1$. $8 + 1 + 1 = 10$: write $0$, carry $1$. $5 + 2 + 1 = 8$. Answer: $800$.`,
          },
        },
        {
          say: r`The third one is a harder subtraction: seven hundred and four take away two hundred and thirty-eight. We can't take eight from four, and the tens place has a zero! So we borrow from the hundreds: seven hundred and four is six hundreds, nine tens and fourteen ones. Now it's easy: six, six, four.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $704 - 238$`, color: BLUE },
            { type: 'write', text: r`$704 = 6$ hundreds $+ \ 9$ tens $+ \ 14$ ones` },
            { type: 'write', text: r`$14 - 8 = 6$, $\ 9 - 3 = 6$, $\ 6 - 2 = 4$` },
            { type: 'write', text: r`$704 - 238 = 466$`, color: GREEN },
            { type: 'write', text: r`Check: $466 + 238 = 704$ ✓` },
          ],
          check: {
            question: r`What is $800 - 356$?`,
            choices: ['$444$', '$556$', '$544$', '$454$'],
            answerIndex: 0,
            explanation: r`$800 = 7$ hundreds, $9$ tens, $10$ ones: $10 - 6 = 4$, $9 - 5 = 4$, $7 - 3 = 4$. Check: $444 + 356 = 800$.`,
          },
        },
        {
          say: r`The fourth one is a word problem. A library had six hundred and fifty books, and two hundred and seventy-five were lent to pupils. First we find how many were left: we subtract. Three hundred and seventy-five books were left.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) Had $650$; lent $275$; returned $148$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & 6 & 5 & 0 \\ - & 2 & 7 & 5 \\ \hline & 3 & 7 & 5 \end{array}`,
            },
            { type: 'write', text: r`Left: $650 - 275 = 375$` },
          ],
        },
        {
          say: r`Then one hundred and forty-eight books were returned — now we add. Five plus eight is thirteen, seven plus four plus one is twelve, three plus one plus one is five. The library now has five hundred and twenty-three books.`,
          board: [
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & {\color{#e03131}\scriptstyle 1} & {\color{#e03131}\scriptstyle 1} & \\ & 3 & 7 & 5 \\ + & 1 & 4 & 8 \\ \hline & 5 & 2 & 3 \end{array}`,
            },
            { type: 'write', text: r`Answer: $523$ books`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`And the last one is a puzzle: some digits have been rubbed out. In the ones, seven plus five is twelve, so the first missing digit is five, carry one. In the tens, six plus four plus one is eleven, so the second digit is six. Let's check the hundreds: three plus two plus one is six — everything is right!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $3\square 7 + 24\square = 612$`, color: BLUE },
            { type: 'write', text: r`Ones: $7 + 5 = 12$ — digit $5$, carry $1$` },
            { type: 'write', text: r`Tens: $6 + 4 + 1 = 11$ — digit $6$, carry $1$` },
            { type: 'write', text: r`Hundreds: $3 + 2 + 1 = 6$ ✓` },
            { type: 'write', text: r`$367 + 245 = 612$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Writing $4$ hundreds and $6$ ones as $46$ is \emph{wrong}: that would be $4$ tens and $6$ ones. We write $0$ in the empty place: $406$.
\end{remark}
\begin{remark}[Mistake 2]
Writing $3910$ after $399$ is \emph{wrong}. In $399 + 1$, the ones make a new ten and the tens make a new hundred — $400$.
\end{remark}
\begin{remark}[Mistake 3]
Forgetting the carried $1$: $358 + 267 = 515$ is \emph{wrong}. The right answer is $625$.
\end{remark}
\begin{remark}[Mistake 4]
Not reducing the place we borrowed from: $512 - 187 = 335$ is \emph{wrong}. Checking shows the mistake: $335 + 187 = 522 \ne 512$. The right answer is $325$.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen often. The first: writing four hundreds and six ones as forty-six. But forty-six is four tens! Don't forget to put a zero in the empty place. The second: writing "three thousand nine hundred and ten" after three hundred and ninety-nine — the right answer is four hundred.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4$ hundreds $6$ ones $= 46$ ✗`, color: RED },
            { type: 'write', text: r`$4$ hundreds $6$ ones $= 406$ ✓`, color: GREEN },
            { type: 'write', text: r`After $399$ comes $3910$ ✗`, color: RED },
            { type: 'write', text: r`$399 + 1 = 400$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake: forgetting the carried one. Someone writes the five from eight plus seven and forgets the one, and then does the same again. They end up with five hundred and fifteen. The right answer is six hundred and twenty-five. Write the carried number small at the top!`,
          board: [
            { type: 'write', text: r`$358 + 267 = 515$ ✗`, color: RED },
            { type: 'write', text: r`$358 + 267 = 625$ ✓ (carry $1$ twice)`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The fourth mistake: not reducing the place we borrowed from. Someone did five hundred and twelve take away one hundred and eighty-seven and got three hundred and thirty-five. Let's check: three hundred and thirty-five plus one hundred and eighty-seven is five hundred and twenty-two, not five hundred and twelve! So there's a mistake. Checking is your best helper.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$512 - 187 = 335$ ✗`, color: RED },
            { type: 'write', text: r`Check: $335 + 187 = 522 \ne 512$`, color: RED },
            { type: 'write', text: r`$512 - 187 = 325$ ✓`, color: GREEN },
            { type: 'write', text: 'The place you borrow from goes down by 1!', color: RED },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Write the number made of $7$ hundreds and $5$ ones.`,
            choices: ['$705$', '$75$', '$750$', '$7005$'],
            answerIndex: 0,
            explanation: r`The tens place is empty — we write $0$ there: $700 + 0 + 5 = 705$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item A three-digit number: hundreds, tens, ones; $375 = 300 + 70 + 5$; an empty place gets a $0$.
\item $10$ ones $= 1$ ten, $10$ tens $= 1$ hundred, $10$ hundreds $= 1000$.
\item Comparing: hundreds first, then tens, then ones.
\item Column method: each place under the same place, start from the ones; carry $1$ when adding, borrow when subtracting; check subtraction with addition.
\end{itemize}
\textbf{Next topic:} the times tables and multiplying three-digit numbers by a one-digit number.`,
      steps: [
        {
          say: r`Let's sum up. A three-digit number is made of hundreds, tens and ones, and we write a zero in an empty place. To compare numbers, we look at the hundreds first.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`375 = 300 + 70 + 5` },
            { type: 'write', text: r`Empty place — $0$: $406$` },
            { type: 'write', text: 'Hundreds first, then tens, then ones' },
          ],
        },
        {
          say: r`In the column method each place goes under the same place and we start from the ones. When adding we carry the one, when subtracting we borrow, and we check the answer with addition. You worked with really big numbers today — well done!`,
          board: [
            { type: 'write', text: 'Adding: carry $1$; subtracting: borrow', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$358 + 267 = 625$, $\ 512 - 187 = 325$`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
