import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** A plate (big circle) with n apples on it (small circles, in a 2×2 layout). */
const plate = (cx: number, cy: number, n: number) => [
  { type: 'circle' as const, center: [cx, cy] as P, r: 1.8 },
  ...(
    [
      [-0.6, 0.6],
      [0.6, 0.6],
      [-0.6, -0.6],
      [0.6, -0.6],
      [0, 0],
    ] as P[]
  )
    .slice(0, n)
    .map(([dx, dy]) => ({ type: 'circle' as const, center: [cx + dx, cy + dy] as P, r: 0.4 })),
];
/** A rows × cols array of dots (rows and columns). */
const grid = (rows: number, cols: number, x0: number, y0: number) =>
  Array.from({ length: rows * cols }, (_, i) => ({
    type: 'circle' as const,
    center: [x0 + (i % cols) * 1.5, y0 - Math.floor(i / cols) * 1.5] as P,
    r: 0.45,
  }));

/** Grade 2. The meaning of multiplication and division, the 2 and 5 times tables — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s2',
  locale: 'en',
  grade: 2,
  plan: {
    title: 'Multiplication and division',
    objectives: [
      'Write a sum of equal addends as a multiplication: 4 + 4 + 4 = 4 × 3',
      'Use the words factor and product correctly',
      'Understand division as sharing equally and check it with multiplication',
      'Know the 2 and 5 times tables and find the 3 and 4 times tables by adding on',
      'Solve word problems about equal groups with multiplication and division',
    ],
    prerequisites: ['Adding and subtracting within 100', 'Counting in twos and fives'],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Let's remember: counting in twos and fives",
        goal: 'Recall adding equal numbers and skip counting',
        keyPoints: [
          '2, 4, 6, 8, 10 — counting in twos',
          '5, 10, 15, 20 — counting in fives',
          '2 + 2 + 2 = 6 — equal addends',
        ],
        exampleIdeas: ['2 + 2 + 2 = 6', '5 + 5 + 5 = 15'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Let's make a long sum shorter",
        goal: 'See that adding the same number many times is long and create the need for a short way to write it',
        keyPoints: [
          '9 plates with 2 apples each: 2 + 2 + ... + 2 — very long',
          'Can we write it more shortly?',
        ],
        exampleIdeas: ['Adding 2 nine times'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Let's count equal groups",
        goal: 'Discover the idea of "k groups of n" using plates and arrays of dots',
        keyPoints: [
          '3 plates with 4 apples each: 4 + 4 + 4 = 12',
          '3 rows with 4 dots in each row — again 12',
          '4 plates with 3 each also make 12: the order can be swapped',
        ],
        exampleIdeas: ['4 + 4 + 4 = 12', '3 + 3 + 3 + 3 = 12', '2 + 2 + 2 + 2 + 2 = 10'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'What are multiplication and division?',
        goal: 'State clearly what multiplication and division are and the words factor and product',
        keyPoints: [
          '4 × 3 = 4 + 4 + 4 = 12: "we take 4 three times"',
          '4 and 3 are factors, 12 is the product',
          'Division is sharing equally: 12 ÷ 3 = 4',
          'Division is the inverse of multiplication: 4 × 3 = 12, so 12 ÷ 3 = 4',
        ],
        exampleIdeas: ['4 × 3 = 12', '12 ÷ 3 = 4', '3 + 3 + 3 + 3 + 3 = 3 × 5'],
      },
      {
        id: 'tables',
        kind: 'method',
        title: 'The 2 and 5 times tables',
        goal: 'Learn the 2 and 5 times tables together with their patterns',
        keyPoints: [
          'Multiplying by 2 is doubling: 2 × 7 = 7 + 7 = 14',
          'Multiples of 5 end in 0 or 5',
          'Each next product is one factor bigger than the one before: 3 × 4 = 12, 3 × 5 = 15',
          'The factors can be swapped: 4 × 8 = 8 × 4',
          'Division is reading the table backwards',
        ],
        exampleIdeas: ['2 × 7 = 14', '5 × 6 = 30', '5 × 7 = 35', '3 × 5 = 15'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'A staircase: multiplication problem → division problem → swapping factors → two-step problem',
        keyPoints: [
          'Pencils in boxes',
          'Sharing sweets equally',
          'Quick calculation by swapping the factors',
          'Trees in an orchard — a two-step problem',
        ],
        exampleIdeas: [
          '2 × 5 = 10 pencils',
          '15 ÷ 5 = 3 sweets',
          '2 × 9 = 9 × 2 = 18',
          '5 × 4 + 3 × 2 = 26',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Not mixing up multiplication with addition or division with subtraction',
        keyPoints: [
          '4 × 3 = 7 — adding instead of multiplying',
          'Writing 4 + 4 + 4 as 4 × 4',
          '12 ÷ 3 = 9 — subtracting instead of dividing',
        ],
        exampleIdeas: ['4 × 3 = 12', '4 + 4 + 4 = 4 × 3', '12 ÷ 3 = 4'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: [
          'Multiplication is a short way to write equal addends: 4 + 4 + 4 = 4 × 3 = 12.',
          'Division is sharing equally, and it is the inverse of multiplication: since 4 × 3 = 12, 12 ÷ 3 = 4.',
          'Multiplying by 2 is doubling, multiples of 5 end in 0 or 5, and swapping the factors does not change the product.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Counting in twos:} $2,\ 4,\ 6,\ 8,\ 10,\ 12,\ 14,\ 16,\ 18,\ 20$.

\textbf{Counting in fives:} $5,\ 10,\ 15,\ 20,\ 25,\ 30,\ 35,\ 40,\ 45,\ 50$.

Adding equal numbers is the same kind of counting: $2 + 2 + 2 = 6$, $5 + 5 + 5 = 15$.`,
      steps: [
        {
          say: r`Hello, my friend! Today we are going to learn a new operation — multiplication. First, a warm-up: let's count in twos — two, four, six, eight, ten. Now in fives — five, ten, fifteen, twenty.`,
          board: [
            { type: 'write', text: 'In twos:', color: BLUE },
            { type: 'write', text: r`$2,\ 4,\ 6,\ 8,\ 10,\ 12,\ 14$` },
            { type: 'write', text: 'In fives:', color: BLUE },
            { type: 'write', text: r`$5,\ 10,\ 15,\ 20,\ 25,\ 30$` },
          ],
        },
        {
          say: r`Look, two plus two plus two is six. That's the same as counting three steps in twos. What do you think — what is five plus five plus five?`,
          board: [
            { type: 'write', text: r`$2 + 2 + 2 = 6$`, color: GREEN },
            { type: 'write', text: r`$5 + 5 + 5 = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $5 + 5 + 5$?`,
            choices: ['$15$', '$10$', '$555$', '$20$'],
            answerIndex: 0,
            explanation: r`We count three steps in fives: $5,\ 10,\ 15$. So $5 + 5 + 5 = 15$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[apples]
There are $9$ plates on the table, with $2$ apples on each. How many apples are there altogether?
\[ 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 = 18. \]
\end{example}
That is very long to write, and it is easy to lose count of how many twos we wrote. We need a \textbf{short way to write} adding the same number many times — that is why multiplication was invented.`,
      steps: [
        {
          say: r`Here is a problem. For a party, nine plates were put on the table, with two apples on each. How many apples are there altogether? We have to add two nine times — look how long that is to write!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '9 plates, 2 apples on each', color: BLUE },
            { type: 'write', text: r`$2+2+2+2+2+2+2+2+2 = 18$` },
            ...[4.5, 0, -4.5].flatMap((y) => [-5, 0, 5].flatMap((x) => plate(x, y, 2))),
          ],
        },
        {
          say: r`And what if there were a hundred plates? Would we write two a hundred times? Of course not! Mathematicians invented a short way to write this. It is called multiplication — and that's what we will learn today.`,
          board: [
            { type: 'write', text: 'Far too long! We need a shorter way', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\begin{example}
Each of $3$ plates has $4$ apples. Altogether: $4 + 4 + 4 = 12$ apples. We took $4$ three times.
\end{example}
\begin{example}
We arrange dots in $3$ rows with $4$ in each row. Counting by rows: $4 + 4 + 4 = 12$. Counting by columns: $4$ columns with $3$ in each: $3 + 3 + 3 + 3 = 12$. The result is the same!
\end{example}`,
      steps: [
        {
          say: r`Let's start with a smaller example. I'll draw three plates and put four apples on each. Let's count: four, eight, twelve. We took four three times!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3 plates, 4 on each', color: BLUE },
            ...plate(-5, -3, 4),
            ...plate(0, -3, 4),
            ...plate(5, -3, 4),
            { type: 'write', text: r`$4 + 4 + 4 = 12$`, color: GREEN },
            { type: 'write', text: r`We took $4$ three times` },
          ],
        },
        {
          say: r`Now I'll arrange twelve dots in rows: three rows with four in each. Counting by rows — four plus four plus four. Counting by columns — four columns with three in each. Either way it's twelve!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`By rows: $4 + 4 + 4 = 12$` },
            { type: 'write', text: r`By columns: $3 + 3 + 3 + 3 = 12$` },
            { type: 'write', text: 'The result is the same!', color: RED },
            { type: 'underline', color: RED },
            ...grid(3, 4, -2.25, 1),
          ],
        },
        {
          say: r`Now it's your turn. Two plus two plus two plus two plus two — how many times are we taking two? And what is the answer? Remember counting in twos!`,
          board: [{ type: 'write', text: r`$2 + 2 + 2 + 2 + 2 = \ ?$`, color: RED }],
          check: {
            question: r`What is $2 + 2 + 2 + 2 + 2$?`,
            choices: ['$10$', '$7$', '$12$', '$22$'],
            answerIndex: 0,
            explanation: r`We took two $5$ times: $2,\ 4,\ 6,\ 8,\ 10$. The answer is $10$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
A short way of writing a sum of equal addends is called \textbf{multiplication}:
\[ 4 + 4 + 4 = 4 \times 3 = 12. \]
We read it: "four times three is twelve" — we take $4$ three times. $4$ and $3$ are \textbf{factors}, $12$ is the \textbf{product}.
\end{definition}
\begin{definition}
Sharing equally is called \textbf{division}. If we share $12$ sweets equally among $3$ children, each one gets $4$:
\[ 12 \div 3 = 4. \]
\end{definition}
\begin{rule}
Division is the inverse of multiplication: since $4 \times 3 = 12$, we know $12 \div 3 = 4$ and $12 \div 4 = 3$.
\end{rule}`,
      steps: [
        {
          say: r`Now we write a new sign — the multiplication sign. Four plus four plus four is written for short as "four times three". It means we take four three times. Four and three are the factors, twelve is the product.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Multiplication', color: BLUE },
            { type: 'formula', latex: r`4 + 4 + 4 = 4 \times 3 = 12` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$4$ and $3$ — factors` },
            { type: 'write', text: r`$12$ — product` },
          ],
        },
        {
          say: r`Now division. We share twelve sweets equally among three children: we give one to each, then one more each... Each child gets four. Look: four times three is twelve, so twelve divided by three is four.`,
          board: [
            { type: 'write', text: 'Division is sharing equally', color: BLUE },
            { type: 'formula', latex: r`12 \div 3 = 4` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Because $4 \times 3 = 12$`, color: GREEN },
            ...plate(-5, -5, 4),
            ...plate(0, -5, 4),
            ...plate(5, -5, 4),
          ],
        },
        {
          say: r`Let's check. Three plus three plus three plus three plus three — how do we write that as a multiplication? First see which number is being added, then count how many times.`,
          board: [{ type: 'write', text: r`$3 + 3 + 3 + 3 + 3 = \ ?$`, color: RED }],
          check: {
            question: r`Write $3 + 3 + 3 + 3 + 3$ as a multiplication.`,
            choices: [r`$3 \times 5$`, r`$3 \times 3$`, r`$5 \times 5$`, r`$3 + 5$`],
            answerIndex: 0,
            explanation: r`The number $3$ is added $5$ times: $3 \times 5 = 15$.`,
          },
        },
      ],
    },
    /* 5. tables (method) */
    {
      materialLatex: r`\begin{rule}[multiplying by 2]
Multiplying by $2$ is \textbf{doubling}: $2 \times 7 = 7 + 7 = 14$.
\[ 2\times 1 = 2,\ 2\times 2 = 4,\ 2\times 3 = 6,\ 2\times 4 = 8,\ 2\times 5 = 10, \]
\[ 2\times 6 = 12,\ 2\times 7 = 14,\ 2\times 8 = 16,\ 2\times 9 = 18,\ 2\times 10 = 20. \]
\end{rule}
\begin{rule}[multiplying by 5]
Multiples of $5$ always end in $0$ or $5$:
\[ 5,\ 10,\ 15,\ 20,\ 25,\ 30,\ 35,\ 40,\ 45,\ 50. \]
\end{rule}
\begin{remark}
Each next product is one factor bigger than the one before: $3 \times 4 = 12$, $3 \times 5 = 12 + 3 = 15$. This way we can also find the $3$ and $4$ times tables. The factors can be swapped: $4 \times 8 = 8 \times 4 = 32$.

Division is reading the table backwards: $5 \times 6 = 30$, so $30 \div 5 = 6$.
\end{remark}`,
      steps: [
        {
          say: r`Now let's learn the times tables. Multiplying by two is very easy — we double the number. Two times seven is seven plus seven, that is fourteen. Look, the table is the same as counting in twos.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Multiplying by 2 is doubling', color: BLUE },
            { type: 'write', text: r`$2 \times 7 = 7 + 7 = 14$`, color: GREEN },
            { type: 'write', text: r`$2,\ 4,\ 6,\ 8,\ 10,\ 12,\ 14,\ 16,\ 18,\ 20$` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`The five times table has a secret: the answer always ends in zero or five. Count the fingers on your hands in fives: five, ten, fifteen... Each step adds five more. We find the three and four times tables in the same way.`,
          board: [
            { type: 'write', text: 'Times 5: ends in 0 or 5', color: BLUE },
            { type: 'write', text: r`$5,\ 10,\ 15,\ 20,\ 25,\ 30,\ 35,\ 40,\ 45,\ 50$` },
            { type: 'write', text: r`$3 \times 4 = 12$, $\ 3 \times 5 = 12 + 3 = 15$` },
            { type: 'write', text: r`$4 \times 8 = 8 \times 4 = 32$`, color: GREEN },
          ],
        },
        {
          say: r`And most importantly: division is reading the table backwards. Five times six is thirty, so thirty divided by five is six. Now you try: what is five times seven?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Division: read the table backwards', color: BLUE },
            { type: 'write', text: r`$5 \times 6 = 30 \ \Rightarrow\ 30 \div 5 = 6$` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$5 \times 7 = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $5 \times 7$?`,
            choices: ['$35$', '$12$', '$30$', '$57$'],
            answerIndex: 0,
            explanation: r`Count $7$ steps in fives: $5,\ 10,\ 15,\ 20,\ 25,\ 30,\ 35$. The answer ends in $0$ or $5$ — correct.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}[pencils]
Each of $5$ boxes has $2$ pencils. How many pencils are there altogether?
\end{example}
\begin{solution}
We take $2$ five times: $2 \times 5 = 10$ pencils.
\end{solution}
\begin{example}[sweets]
$15$ sweets were shared equally among $5$ children. How many did each child get?
\end{example}
\begin{solution}
$15 \div 5 = 3$ sweets, because $3 \times 5 = 15$.
\end{solution}
\begin{example}
Work out $2 \times 9$.
\end{example}
\begin{solution}
Swap the factors: $2 \times 9 = 9 \times 2 = 9 + 9 = 18$.
\end{solution}
\begin{example}[orchard]
An orchard has $4$ rows of apple trees with $5$ in each row and $2$ rows of pear trees with $3$ in each row. How many trees are there in the orchard altogether?
\end{example}
\begin{solution}
Apple: $5 \times 4 = 20$. Pear: $3 \times 2 = 6$. Altogether: $20 + 6 = 26$ trees.
\end{solution}`,
      steps: [
        {
          say: r`Now let's solve some problems. The first one: each of five boxes has two pencils. Which number are we taking, and how many times? Two — five times. Two times five is ten pencils.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) 5 boxes, 2 pencils in each', color: BLUE },
            { type: 'write', text: r`$2 + 2 + 2 + 2 + 2 = 2 \times 5$` },
            { type: 'write', text: r`$2 \times 5 = 10$ pencils`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Each bicycle has $2$ wheels. How many wheels do $7$ bicycles have?`,
            choices: ['$14$', '$9$', '$27$', '$12$'],
            answerIndex: 0,
            explanation: r`We take $2$ seven times: $2 \times 7 = 7 + 7 = 14$ wheels.`,
          },
        },
        {
          say: r`The second one is division. We share fifteen sweets equally among five children. How many does each get? Let's remember the table: five times what makes fifteen? Three! So each child gets three.`,
          board: [
            { type: 'write', text: '2) 15 sweets, 5 children', color: BLUE },
            { type: 'write', text: r`$15 \div 5 = 3$ sweets`, color: GREEN },
            { type: 'write', text: r`Check: $3 \times 5 = 15$ ✓` },
          ],
        },
        {
          say: r`The third one is a little trick. How can we quickly find two times nine? We swap the factors: nine times two is nine plus nine, that is eighteen. Easy, isn't it?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $2 \times 9$`, color: BLUE },
            { type: 'write', text: r`$2 \times 9 = 9 \times 2 = 9 + 9 = 18$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`$20$ pencils were put equally into $5$ boxes. How many pencils are in each box?`,
            choices: ['$4$', '$15$', '$25$', '$5$'],
            answerIndex: 0,
            explanation: r`$20 \div 5 = 4$, because $4 \times 5 = 20$.`,
          },
        },
        {
          say: r`The fourth one is a harder problem. An orchard has four rows of apple trees with five in each row. Look, I'll draw it: each dot is one tree. Apple trees: five times four — twenty.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) Apple: 4 rows, 5 in each', color: BLUE },
            { type: 'write', text: 'Pear: 2 rows, 3 in each', color: BLUE },
            { type: 'write', text: r`Apple: $5 \times 4 = 20$` },
            ...grid(4, 5, -3, 4),
          ],
        },
        {
          say: r`Pear trees: two rows with three in each — three times two, six. Now we add them all up: twenty plus six is twenty-six trees. We solved it in two steps — well done!`,
          board: [
            { type: 'write', text: r`Pear: $3 \times 2 = 6$` },
            { type: 'write', text: r`Altogether: $20 + 6 = 26$ trees`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Adding instead of multiplying: $4 \times 3 = 7$ is \emph{wrong}. $4 \times 3 = 4 + 4 + 4 = 12$.
\end{remark}
\begin{remark}[Mistake 2]
Writing $4 + 4 + 4$ as $4 \times 4$ is \emph{wrong}. The second factor shows how many addends there are: here there are $3$ fours, so it is $4 \times 3$.
\end{remark}
\begin{remark}[Mistake 3]
Subtracting instead of dividing: $12 \div 3 = 9$ is \emph{wrong}. We share $12$ equally into $3$: $12 \div 3 = 4$, because $4 \times 3 = 12$.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen often. The first one: writing four times three as seven. But that's adding! Multiplying means taking four three times: four, eight, twelve.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4 \times 3 = 7$ ✗`, color: RED },
            { type: 'write', text: r`$4 \times 3 = 4 + 4 + 4 = 12$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second mistake: writing four plus four plus four as "four times four". Look, how many fours are there? Three! So it's four times three. The second factor is how many times we added.`,
          board: [
            { type: 'write', text: r`$4 + 4 + 4 = 4 \times 4$ ✗`, color: RED },
            { type: 'write', text: r`$4 + 4 + 4 = 4 \times 3$ ✓`, color: GREEN },
            { type: 'write', text: 'Count how many addends there are!', color: RED },
          ],
        },
        {
          say: r`The third mistake: when dividing twelve by three, someone takes three away from twelve and writes nine. Division is sharing equally, not subtracting! Now find which statement is correct.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$12 \div 3 = 9$ ✗`, color: RED },
            { type: 'write', text: r`$12 \div 3 = 4$, because $4 \times 3 = 12$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: 'Which statement is correct?',
            choices: [
              r`$5 \times 4 = 20$`,
              r`$5 \times 4 = 9$`,
              r`$5 + 5 + 5 = 5 \times 4$`,
              r`$20 \div 5 = 15$`,
            ],
            answerIndex: 0,
            explanation: r`$5 \times 4 = 5 + 5 + 5 + 5 = 20$. The others are wrong: $9$ is adding, $5+5+5 = 5 \times 3$, $20 \div 5 = 4$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Multiplication is a short way to write equal addends: $4 + 4 + 4 = 4 \times 3 = 12$.
\item $4$ and $3$ are factors, $12$ is the product.
\item Division is sharing equally: $12 \div 3 = 4$; it is the inverse of multiplication.
\item Multiplying by $2$ is doubling; multiples of $5$ end in $0$ or $5$; $a \times b = b \times a$.
\end{itemize}
\textbf{Next topic:} measures — time and perimeter; there, counting in fives will help us read the clock.`,
      steps: [
        {
          say: r`Let's sum up. Multiplication is a short way to write adding the same number. Division is sharing equally, and it is the inverse of multiplication. If you know the table, you can do both quickly.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`4 + 4 + 4 = 4 \times 3 = 12` },
            { type: 'formula', latex: r`12 \div 3 = 4` },
            {
              type: 'write',
              text: r`$2 \times 7 = 7 + 7$; $5 \times \square$ ends in $0$ or $5$`,
              color: RED,
            },
          ],
        },
        {
          say: r`At home, say the two and five times tables out loud. Next lesson we will learn to tell the time — counting in fives will be really useful there. You worked really well today, well done!`,
          board: [
            { type: 'write', text: r`$a \times b = b \times a$`, color: GREEN },
            { type: 'write', text: 'Next: time and perimeter' },
          ],
        },
      ],
    },
  ],
};
