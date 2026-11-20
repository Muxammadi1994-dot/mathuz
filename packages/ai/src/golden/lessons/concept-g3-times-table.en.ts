import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const D = 0.8; // distance between the dots of an array
/** rows × cols dots; the top-left dot at (x, y) */
const array = (rows: number, cols: number, x: number, y: number): A[] =>
  range(0, rows * cols).map((k) => ({
    type: 'circle',
    center: [x + (k % cols) * D, y - Math.floor(k / cols) * D],
    r: 0.28,
  }));
/** a red cut of the array (rows × ?) at (x, y) after column c */
const cutCol = (rows: number, c: number, x: number, y: number): A => ({
  type: 'line',
  from: [x + (c - 0.5) * D, y + 0.5],
  to: [x + (c - 0.5) * D, y - (rows - 0.5) * D],
  color: RED,
});
/** Grade 3. Concept lesson: the full times table and ways to rebuild it — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s2',
  conceptId: 'g3-times-table',
  locale: 'en',
  grade: 3,
  plan: {
    title: 'The Times Table: Understand It, Don’t Just Memorize It',
    objectives: [
      'Picture a product as an array of dots (rows and columns)',
      'Find a forgotten fact by splitting it into known ones: 7 × 8 = 7 × 5 + 7 × 3',
      'Use doubling: 8 × 6 = (4 × 6) × 2',
      'Multiply by 9 through multiplying by 10: 9 × 7 = 70 − 7',
      'Say every fact in the table quickly and confidently',
    ],
    prerequisites: [
      'Multiplication as adding equal groups',
      'The 2, 3, 4 and 5 times tables',
      'Adding and subtracting within 100',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: what is multiplication?',
        goal: 'Review multiplication as rows and columns',
        keyPoints: ['3 rows of 4: 4 + 4 + 4 = 4 × 3 = 12'],
        exampleIdeas: ['4 × 5 = 20'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Do we have to learn it all by heart?',
        goal: 'Show why we need to rebuild big facts from known ones',
        keyPoints: ['81 facts in the table', 'A hall with 7 rows of 8 seats'],
        exampleIdeas: ['7 × 8'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Cutting an array of dots',
        goal: 'Cut a big array into two known arrays',
        keyPoints: ['7 × 8 = 7 × 5 + 7 × 3 = 35 + 21 = 56'],
        exampleIdeas: ['6 × 7 = 6 × 5 + 6 × 2 = 42'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Four secrets of the table',
        goal: 'The rules: swapping, splitting, doubling, 9 = 10 − 1, and why they work',
        keyPoints: [
          'a × b = b × a',
          '7 × 8 = 7 × 5 + 7 × 3',
          '8 × 6 = (4 × 6) × 2',
          '9 × 6 = 10 × 6 − 6',
          '1 × a = a, 0 × a = 0, 10 × a — add a 0 at the end',
        ],
        exampleIdeas: ['9 × 6 = 54'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'A plan for a forgotten fact',
        goal: 'Choose the nearest known fact and work through the hardest facts left',
        keyPoints: ['Close to 5 or to 10?', 'Can we double?', '7 × 7 = 49, 8 × 8 = 64, 6 × 8 = 48'],
        exampleIdeas: ['8 × 6 = 48'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Times 9 → cinema → missing factor → comparing → clever counting',
        keyPoints: ['7 × 9', '9 rows × 8 seats', '8 × □ = 56', '6 × 7 and 5 × 8', '3 × 8 + 3 × 2'],
        exampleIdeas: ['63', '72', '7', '42 > 40', '30'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Mixing up with adding, not multiplying the second part, taking away the wrong number in the 9 rule',
        keyPoints: ['6 × 7 = 13 ✗', '7 × 8 = 7 × 5 + 3 ✗', '9 × 7 = 70 − 9 ✗'],
        exampleIdeas: ['Choose the correct way of writing it'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the methods together',
        keyPoints: ['Swapping', 'Splitting', 'Doubling', '9 = 10 − 1'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Multiplication is a short way to write adding equal numbers. When we put things in rows, the product is easy to see: $3$ rows of $4$ dots —
\[ 4 + 4 + 4 = 4 \times 3 = 12. \]
$4$ and $3$ are the factors, $12$ is the product.`,
      steps: [
        {
          say: r`Hello, my friend! Today we'll learn to understand the times table instead of just memorizing it. First, let's remember: the dots on the board are in rows. Three rows, with four dots in each. How many altogether? Four plus four plus four makes twelve — that's four times three.`,
          board: [
            { type: 'write', text: '3 rows of 4', color: BLUE },
            { type: 'write', text: r`$4 + 4 + 4 = 4 \times 3 = 12$`, color: GREEN },
            ...array(3, 4, -1.2, 1),
          ],
        },
        {
          say: r`Rows and columns like these are called an array. Trees in an orchard, desks in a classroom, squares of a chocolate bar — they're all laid out like this. You already know how to multiply by two, three, four and five.`,
          board: [
            { type: 'write', text: r`Array: rows $\times$ columns` },
            { type: 'write', text: 'Times 2, 3, 4, 5 — we know them', color: GREEN },
          ],
        },
        {
          say: r`Come on, let's remember: what is four times five?`,
          board: [{ type: 'write', text: r`$4 \times 5 = \ ?$`, color: RED }],
          check: {
            question: r`What is $4 \times 5$?`,
            choices: ['$20$', '$9$', '$45$', '$25$'],
            answerIndex: 0,
            explanation: r`$4 \times 5 = 5 + 5 + 5 + 5 = 20$. ($9 = 4 + 5$ — that's adding; $45$ — the digits are just put side by side; $25 = 5 \times 5$.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`The times table has $9 \times 9 = 81$ facts. Learning them all by heart is hard, and forgetting them is easy. But we can quickly \emph{rebuild} any forgotten fact from the ones we know.
\begin{example}
A school hall has $7$ rows with $8$ seats in each row. How many seats are there in the hall?
\end{example}`,
      steps: [
        {
          say: r`Do you know how many facts there are in the table? Every number from one to nine is multiplied by every other one — that's eighty-one facts! Learning them all by heart is hard, and forgetting them is very easy. Today you'll learn to rebuild a forgotten fact all by yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$9 \times 9 = 81$ facts in the table`, color: BLUE },
            { type: 'write', text: 'Don’t memorize — rebuild!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Here's a problem: the school hall has seven rows, with eight seats in each row. How many children can sit at the concert? Seven times eight… But what if you've forgotten this fact? Will you add up eight seven times? There's a faster way.`,
          board: [
            { type: 'write', text: r`$7$ rows of $8$ seats` },
            { type: 'write', text: r`$7 \times 8 = \ ?$`, color: RED },
            ...array(7, 8, -2.8, 3),
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`We cut the array with $7$ rows and $8$ columns with a red line after the fifth column. On the left there are $7$ rows of $5$ dots, on the right $7$ rows of $3$ dots:
\[ 7 \times 8 = 7 \times 5 + 7 \times 3 = 35 + 21 = 56. \]
We know both parts! In the same way: $6 \times 7 = 6 \times 5 + 6 \times 2 = 30 + 12 = 42$.`,
      steps: [
        {
          say: r`Let's split the hall into two parts with a red line — right after the fifth seat. On the left there are seven rows of five, on the right seven rows of three. We know how to multiply by five: seven times five is thirty-five. And by three: seven times three is twenty-one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$7 \times 8 = 7 \times 5 + 7 \times 3$`, color: BLUE },
            ...array(7, 8, -2.8, 3),
            cutCol(7, 5, -2.8, 3),
            { type: 'point', at: [-1.6, -3.4], label: '7 × 5' },
            { type: 'point', at: [1.6, -3.4], label: '7 × 3' },
          ],
        },
        {
          say: r`Now we add the parts: thirty-five plus twenty-one is fifty-six. So seven times eight is fifty-six, and the hall has fifty-six seats. We split one big fact into two small, familiar ones!`,
          board: [
            { type: 'write', text: r`$35 + 21 = 56$`, color: GREEN },
            { type: 'write', text: r`$7 \times 8 = 56$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now you try: six times seven. Split the seven into five and two.`,
          board: [
            { type: 'write', text: r`$6 \times 7 = 6 \times 5 + 6 \times 2 = \ ?$`, color: RED },
            ...array(6, 7, -2.4, 2.5),
            cutCol(6, 5, -2.4, 2.5),
          ],
          check: {
            question: r`What is $6 \times 7$?`,
            choices: ['$42$', '$36$', '$32$', '$13$'],
            answerIndex: 0,
            explanation: r`$6 \times 5 = 30$, $\ 6 \times 2 = 12$, $\ 30 + 12 = 42$. ($36 = 6 \times 6$; $32 = 30 + 2$ — the second part was not multiplied by six; $13 = 6 + 7$.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}[Four secrets of the table]
\begin{enumerate}
\item \textbf{Swapping:} $a \times b = b \times a$. If we turn the array around, the rows become columns, and the number of dots stays the same: $3 \times 4 = 4 \times 3$.
\item \textbf{Splitting:} we split a factor into two parts, multiply each part and add: $7 \times 8 = 7 \times 5 + 7 \times 3$. When we cut an array, no dots get lost.
\item \textbf{Doubling:} $4$ is double $2$, and $8$ is double $4$: $8 \times 6 = (4 \times 6) \times 2 = 24 \times 2 = 48$.
\item \textbf{Nine is one less than ten:} $9 \times 6 = 10 \times 6 - 6 = 60 - 6 = 54$.
\end{enumerate}
\end{rule}
Also: $1 \times a = a$, $\ 0 \times a = 0$, $\ 10 \times a$ — we write a $0$ at the end of $a$.

Thanks to swapping, knowing half of the table is enough. With the $1$, $2$, $5$ and $10$ times tables and the “secrets”, we can rebuild every other fact.`,
      steps: [
        {
          say: r`Now let's write down the four secrets of the table. The first secret is swapping. If we turn an array of three rows of four, we get four rows of three, and there are still the same twelve dots. So three times four is the same as four times three. This secret makes the table half as long: if you know seven times three, you also know three times seven.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Secret 1: swapping', color: BLUE },
            {
              type: 'formula',
              latex: r`a \times b = b \times a, \qquad 3 \times 4 = 4 \times 3 = 12`,
            },
            ...array(3, 4, -6, 1.5),
            ...array(4, 3, 2, 2),
            { type: 'point', at: [0, 0.6], label: '=' },
          ],
        },
        {
          say: r`The second secret is splitting — we've just discovered it. We split a factor into two parts, multiply each part, and add the answers. Why does this work? Because when we cut an array, not a single dot gets lost, and no extra dots appear.`,
          board: [
            { type: 'write', text: 'Secret 2: splitting', color: BLUE },
            { type: 'formula', latex: r`7 \times 8 = 7 \times 5 + 7 \times 3` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The third secret is doubling. Four is double two, and eight is double four. To find eight times six, we take four times six — twenty-four — and double it: forty-eight. The fourth secret is about nines. Nine is one less than ten. Nine times six is ten times six, which is sixty, take away one six: fifty-four. In the picture: six rows of ten, with the last column crossed out.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Secret 3: doubling', color: BLUE },
            { type: 'write', text: r`$8 \times 6 = (4 \times 6) \times 2 = 24 \times 2 = 48$` },
            { type: 'write', text: 'Secret 4: 9 = 10 − 1', color: BLUE },
            { type: 'write', text: r`$9 \times 6 = 10 \times 6 - 6 = 60 - 6 = 54$` },
            { type: 'box', color: RED },
            ...array(6, 10, -3.6, 2),
            ...range(0, 6).map(
              (i): A => ({
                type: 'line',
                from: [3.6 - 0.35, 2 - i * D - 0.35],
                to: [3.6 + 0.35, 2 - i * D + 0.35],
                color: RED,
              }),
            ),
          ],
        },
        {
          say: r`Let's check. We found nine times six with the fourth secret. Now choose the answer using this method — and check it by adding six back to your answer: you should get sixty.`,
          board: [{ type: 'write', text: r`$9 \times 6 = 10 \times 6 - 6 = \ ?$`, color: RED }],
          check: {
            question: r`What is $9 \times 6$?`,
            choices: ['$54$', '$60$', '$56$', '$45$'],
            answerIndex: 0,
            explanation: r`$10 \times 6 = 60$, $\ 60 - 6 = 54$; check: $54 + 6 = 60$. ($60 = 10 \times 6$ — we forgot to take away six; $56 = 7 \times 8$; $45 = 9 \times 5$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[Rebuilding a forgotten fact]
\begin{enumerate}
\item Does it get easier if we swap the factors? ($3 \times 8 = 8 \times 3$)
\item Is one factor $9$? — Multiply by $10$ and take away one group.
\item Is a factor $4$ or $8$? — Double.
\item Otherwise, split into $5$ and the rest.
\end{enumerate}
\end{rule}
The hardest facts left: $6 \times 6 = 36$, $\ 6 \times 7 = 42$, $\ 6 \times 8 = 48$, $\ 7 \times 7 = 49$, $\ 7 \times 8 = 56$, $\ 8 \times 8 = 64$. For example, $7 \times 7 = 7 \times 5 + 7 \times 2 = 35 + 14 = 49$; $\ 8 \times 8 = (4 \times 8) \times 2 = 32 \times 2 = 64$.`,
      steps: [
        {
          say: r`Now here's a plan: if you forget a fact, ask yourself four questions. One: does it get easier if I swap the numbers? Two: is there a nine — then I multiply by ten and take away one group. Three: is there a four or an eight — then I double. Four: otherwise, I split it into five and the rest.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Forgot it? The plan:', color: BLUE },
            { type: 'write', text: '1) Can I swap?' },
            { type: 'write', text: '2) Is there a 9? → 10 × n − n' },
            { type: 'write', text: '3) Is there a 4 or an 8? → double' },
            { type: 'write', text: '4) Otherwise → 5 + the rest' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's use this plan on the six hardest facts in the table. Seven times seven: split into five and two — thirty-five plus fourteen, forty-nine. Eight times eight: four times eight is thirty-two, and double that is sixty-four. Write these six facts on a card and hang it where you can see it.`,
          board: [
            { type: 'write', text: r`$7 \times 7 = 35 + 14 = 49$` },
            { type: 'write', text: r`$8 \times 8 = 32 \times 2 = 64$` },
            {
              type: 'write',
              text: r`$6 \times 6 = 36$, $\ 6 \times 7 = 42$, $\ 6 \times 8 = 48$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$7 \times 7 = 49$, $\ 7 \times 8 = 56$, $\ 8 \times 8 = 64$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Your turn. Eight times six — which step of the plan fits? There's an eight, so we double: first find four times six.`,
          board: [
            { type: 'write', text: r`$8 \times 6 = (4 \times 6) \times 2 = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $8 \times 6$?`,
            choices: ['$48$', '$42$', '$54$', '$46$'],
            answerIndex: 0,
            explanation: r`$4 \times 6 = 24$, $\ 24 \times 2 = 48$. ($42 = 7 \times 6$, $\ 54 = 9 \times 6$ — neighbouring facts; $46$ — a counting slip.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$7 \times 9$.
\end{example}
\begin{solution}
$9 \times 7 = 10 \times 7 - 7 = 70 - 7 = 63$.
\end{solution}
\begin{example}
A cinema has $9$ rows with $8$ seats in each row. How many seats are there?
\end{example}
\begin{solution}
$9 \times 8 = 10 \times 8 - 8 = 72$.
\end{solution}
\begin{example}
$8 \times \square = 56$.
\end{example}
\begin{solution}
$8 \times 7 = 56$ (because $7 \times 8 = 7 \times 5 + 7 \times 3 = 56$), so $\square = 7$.
\end{solution}
\begin{example}
Which is bigger: $6 \times 7$ or $5 \times 8$?
\end{example}
\begin{solution}
$6 \times 7 = 42$, $\ 5 \times 8 = 40$. $\ 42 > 40$.
\end{solution}
\begin{example}
Work it out the clever way: $3 \times 8 + 3 \times 2$.
\end{example}
\begin{solution}
Splitting backwards: $3 \times 8 + 3 \times 2 = 3 \times 10 = 30$.
\end{solution}`,
      steps: [
        {
          say: r`Now some examples. The first one: seven times nine. There's a nine — so we multiply by ten: seven times ten is seventy. Take away one seven: sixty-three. To check, remember the nines secret: six plus three makes nine.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $7 \times 9 = 7 \times 10 - 7 = 70 - 7 = 63$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The second one: a cinema has nine rows, with eight seats in each row. How many seats are there? Which secret will you use?`,
          board: [{ type: 'write', text: r`2) $9$ rows $\times$ $8$ seats`, color: BLUE }],
          check: {
            question: 'How many seats are there in the cinema?',
            choices: ['$72$', '$81$', '$64$', '$17$'],
            answerIndex: 0,
            explanation: r`$9 \times 8 = 10 \times 8 - 8 = 80 - 8 = 72$. ($81 = 9 \times 9$, $\ 64 = 8 \times 8$; $17 = 9 + 8$ — that's adding.)`,
          },
        },
        {
          say: r`The third one: eight times which number makes fifty-six? Think back to the hall from the start of the lesson.`,
          board: [{ type: 'write', text: r`3) $8 \times \square = 56$`, color: BLUE }],
          check: {
            question: r`$8 \times \square = 56$. Which number goes in the box?`,
            choices: ['$7$', '$6$', '$8$', '$48$'],
            answerIndex: 0,
            explanation: r`$8 \times 7 = 7 \times 8 = 56$. ($8 \times 6 = 48$, $\ 8 \times 8 = 64$; $48 = 56 - 8$ — that is not the factor.)`,
          },
        },
        {
          say: r`The fourth one: which is bigger — six times seven or five times eight? Work out both and compare.`,
          board: [{ type: 'write', text: r`4) $6 \times 7$ and $5 \times 8$`, color: BLUE }],
          check: {
            question: 'Which product is bigger?',
            choices: [r`$6 \times 7$`, r`$5 \times 8$`, 'They are equal', 'We can’t tell'],
            answerIndex: 0,
            explanation: r`$6 \times 7 = 42$, $\ 5 \times 8 = 40$, $\ 42 > 40$. The sums are equal ($6 + 7 = 13 = 5 + 8$), but the products are different!`,
          },
        },
        {
          say: r`And now some clever counting. Three times eight plus three times two. You don't have to work out each one separately! Use the second secret backwards: three eights and three twos make three tens.`,
          board: [
            {
              type: 'write',
              text: r`5) $3 \times 8 + 3 \times 2 = 3 \times (8 + 2)$`,
              color: BLUE,
            },
            ...array(3, 10, -3.6, 1),
            cutCol(3, 8, -3.6, 1),
          ],
          check: {
            question: r`What is $3 \times 8 + 3 \times 2$?`,
            choices: ['$30$', '$26$', '$48$', '$13$'],
            answerIndex: 0,
            explanation: r`$3 \times 8 + 3 \times 2 = 3 \times 10 = 30$ (or $24 + 6 = 30$). ($26 = 24 + 2$ — the second part was not multiplied; $48 = 3 \times 8 \times 2$; $13 = 3 + 8 + 2$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Mixing up multiplying and adding: “$6 \times 7 = 13$” is \emph{wrong}: $6 + 7 = 13$, but $6 \times 7 = 42$.
\end{remark}
\begin{remark}[Mistake 2]
Not multiplying the second part when splitting: “$7 \times 8 = 7 \times 5 + 3 = 38$” is \emph{wrong}. Both parts are multiplied: $7 \times 5 + 7 \times 3 = 56$.
\end{remark}
\begin{remark}[Mistake 3]
Taking away the wrong number in the nines rule: “$9 \times 7 = 70 - 9 = 61$” is \emph{wrong}. Nine sevens are one \emph{seven} fewer than ten sevens: $70 - 7 = 63$.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first: rushing and adding instead of multiplying. Six times seven is not thirteen, it's forty-two. The second: forgetting the second part when splitting. Seven times eight is not seven times five plus three! Look at the picture: the right part doesn't have three dots, it has seven rows of three dots.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$6 \times 7 = 13$ ✗ $\quad 6 \times 7 = 42$ ✓`, color: RED },
            { type: 'write', text: r`$7 \times 8 = 7 \times 5 + 3$ ✗`, color: RED },
            { type: 'write', text: r`$7 \times 8 = 7 \times 5 + 7 \times 3$ ✓`, color: GREEN },
            ...array(7, 8, -2.8, 3),
            cutCol(7, 5, -2.8, 3),
          ],
        },
        {
          say: r`The third mistake: getting the nines secret mixed up. Nine times seven: some children take nine away from seventy and get sixty-one. But we take one seven away from ten sevens, not a nine! Seventy minus seven is sixty-three. It's easy to check: in the nines facts, the digits add up to nine.`,
          board: [
            { type: 'write', text: r`$9 \times 7 = 70 - 9 = 61$ ✗`, color: RED },
            { type: 'write', text: r`$9 \times 7 = 70 - 7 = 63$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
            { type: 'write', text: r`Check: $6 + 3 = 9$` },
          ],
        },
        {
          say: r`Now you're the judge. Four children wrote these facts in different ways. Which one is correct? Check each one with a picture.`,
          board: [{ type: 'write', text: 'Which one is correct?', color: RED }],
          check: {
            question: 'Which one is correct?',
            choices: [
              r`$7 \times 8 = 7 \times 5 + 3$`,
              r`$7 \times 8 = 7 \times 5 + 7 \times 3$`,
              r`$9 \times 7 = 70 - 9$`,
              r`$6 \times 7 = 6 + 7$`,
            ],
            answerIndex: 1,
            explanation: r`Both parts are multiplied by seven: $35 + 21 = 56$ ✓. The first one gives $38$; the third gives $61$ (the right way is $70 - 7 = 63$); the fourth one is a sum.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $a \times b = b \times a$ — knowing half of the table is enough.
\item Splitting: $7 \times 8 = 7 \times 5 + 7 \times 3$.
\item Doubling: $8 \times 6 = (4 \times 6) \times 2$.
\item Nines: $9 \times n = 10 \times n - n$.
\item The hardest ones: $6 \times 7 = 42$, $\ 6 \times 8 = 48$, $\ 7 \times 7 = 49$, $\ 7 \times 8 = 56$, $\ 8 \times 8 = 64$.
\end{itemize}
\textbf{Next topic:} division with a remainder — it also relies on the times table.`,
      steps: [
        {
          say: r`Let's sum up. We don't just memorize the table — we understand it. We can swap the factors. We can split a big fact into two familiar ones. With fours and eights, we double. With nines, we multiply by ten and take away one group.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$a \times b = b \times a$` },
            { type: 'write', text: r`$7 \times 8 = 7 \times 5 + 7 \times 3$` },
            { type: 'write', text: r`$8 \times 6 = (4 \times 6) \times 2$` },
            { type: 'write', text: r`$9 \times n = 10 \times n - n$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Play with the table for five minutes every day: pick any fact and rebuild it with the secrets. Soon the answers will just pop into your head. Next lesson we'll learn division with a remainder — it also relies on this table. Well done!`,
          board: [{ type: 'write', text: 'Next: division with a remainder', color: GRAY }],
        },
      ],
    },
  ],
};
