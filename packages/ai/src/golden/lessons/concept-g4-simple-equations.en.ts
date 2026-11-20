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
const weight = (x: number, y: number): A => ({ type: 'circle', center: [x, y], r: 0.4 });
/**
 * A balanced pan scale: a stand, a beam and two pans. The left pan holds a box «x» (if box) and `left` unit
 * weights, the right pan holds `right` unit weights (in rows of 4).
 */
const scale = (box: boolean, left: number, right: number): A[] => [
  {
    type: 'polygon',
    points: [
      [0, 1],
      [-1, -4],
      [1, -4],
    ],
  },
  { type: 'line', from: [-6.5, 1], to: [6.5, 1] },
  { type: 'line', from: [-7, -1], to: [-2, -1] },
  { type: 'line', from: [2, -1], to: [7, -1] },
  { type: 'line', from: [-4.5, 1], to: [-4.5, -1], color: GRAY },
  { type: 'line', from: [4.5, 1], to: [4.5, -1], color: GRAY },
  ...(box
    ? [rect(-6.8, -0.9, -5.4, 0.5), { type: 'point', at: [-6.4, -0.6], label: 'x' } as A]
    : []),
  ...range(0, left).map((k) => weight(-4.8 + 0.9 * (k % 4), -0.5 + 0.9 * Math.floor(k / 4))),
  ...range(0, right).map((k) => weight(2.6 + 0.9 * (k % 4), -0.5 + 0.9 * Math.floor(k / 4))),
];

/** Grade 4. Concept lesson: simple equations (finding an unknown part) — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s2',
  conceptId: 'g4-simple-equations',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Simple Equations',
    objectives: [
      'Explain that an equation is an equality with an unknown number, and solving it means finding the unknown',
      'Name the parts of each operation: addends, minuend, subtrahend, factors, dividend, divisor',
      'Solve a simple equation with the rules for finding an unknown part',
      'Solve an equation whose right-hand side is an expression by working it out first',
      'Check the answer by putting it back into the equation',
    ],
    prerequisites: [
      'Addition, subtraction, multiplication and division',
      'The names of the parts of each operation',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: the parts of each operation',
        goal: 'Review the names of the parts in addition, subtraction, multiplication and division',
        keyPoints: ['7 + 5 = 12: addends, sum', '15 − 6 = 9: minuend, subtrahend, difference'],
        exampleIdeas: ['15 is the minuend'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'I’m thinking of a number',
        goal: 'Show that we need a letter for an unknown number',
        keyPoints: ['18 apples were taken from a basket, 27 were left', 'x − 18 = 27'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'A balanced scale',
        goal: 'Discover with a scale how to find an unknown addend',
        keyPoints: ['x + 3 = 8', 'Take 3 off both pans: x = 5'],
        exampleIdeas: ['x + 4 = 10'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Equations and the rules for finding the unknown',
        goal: 'An equation, its solution and the six rules',
        keyPoints: [
          'Unknown addend = sum − known addend',
          'Unknown minuend = difference + subtrahend; subtrahend = minuend − difference',
          'Unknown factor = product ÷ known factor',
          'Dividend = quotient × divisor; divisor = dividend ÷ quotient',
        ],
        exampleIdeas: ['x − 25 = 40'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'The steps for solving',
        goal: 'Name the unknown → the rule → calculate → check; work out the right-hand side first',
        keyPoints: ['x ÷ 4 = 125 − 25 → x ÷ 4 = 100 → x = 400', 'Check: 400 ÷ 4 = 100'],
        exampleIdeas: ['90 − x = 35 → x = 55'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'An addend → a factor → a dividend → a divisor → a right-hand side that is an expression',
        keyPoints: [
          'x + 348 = 1,000',
          '8 × x = 256',
          'x ÷ 6 = 48',
          '96 ÷ x = 12',
          'x − 150 = 70 × 3',
        ],
        exampleIdeas: ['652', '32', '288', '8', '360'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Doing the same operation instead of the opposite one, mixing up the divisor and the minuend, not checking',
        keyPoints: ['x + 7 = 15 → x = 22 ✗', 'x − 25 = 40 → x = 15 ✗', '96 ÷ x = 12 → x = 1,152 ✗'],
        exampleIdeas: ['Who solved it correctly?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: ['Say the name of the unknown', 'Use the rule', 'Check'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The parts of each operation:
\begin{itemize}
\item $7 + 5 = 12$: $\ 7$ and $5$ are the \textbf{addends}, $12$ is the \textbf{sum};
\item $15 - 6 = 9$: $\ 15$ is the \textbf{minuend}, $6$ is the \textbf{subtrahend}, $9$ is the \textbf{difference};
\item $4 \times 6 = 24$: $\ 4$ and $6$ are the \textbf{factors}, $24$ is the \textbf{product};
\item $24 \div 6 = 4$: $\ 24$ is the \textbf{dividend}, $6$ is the \textbf{divisor}, $4$ is the \textbf{quotient}.
\end{itemize}`,
      steps: [
        {
          say: r`Hello, my friend! Today we're going to learn to find hidden numbers. First let's remember the “names” of numbers. Seven plus five is twelve: seven and five are the addends, and twelve is the sum. Fifteen minus six is nine: fifteen is the minuend — the number we take away from, six is the subtrahend — the number we take away, and nine is the difference.`,
          board: [
            { type: 'write', text: r`$7 + 5 = 12$: addends, sum`, color: BLUE },
            { type: 'write', text: r`$15 - 6 = 9$: minuend, subtrahend, difference`, color: BLUE },
          ],
        },
        {
          say: r`It's the same with multiplication and division. Four times six is twenty-four: four and six are the factors, and twenty-four is the product. Twenty-four divided by six is four: twenty-four is the dividend, six is the divisor, and four is the quotient.`,
          board: [
            { type: 'write', text: r`$4 \times 6 = 24$: factors, product`, color: GREEN },
            {
              type: 'write',
              text: r`$24 \div 6 = 4$: dividend, divisor, quotient`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Come on, let's remember: fifteen minus six is nine. What is fifteen called here?`,
          board: [{ type: 'write', text: r`$15 - 6 = 9$: $\ 15$ is the ...?`, color: RED }],
          check: {
            question: r`In $15 - 6 = 9$, what is $15$ called?`,
            choices: ['the minuend', 'the subtrahend', 'the difference', 'the sum'],
            answerIndex: 0,
            explanation: r`In subtraction, the first number is the minuend (it gets smaller), $6$ is the subtrahend, and the answer $9$ is the difference. The sum is the answer to an addition.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
There were some apples in a basket. After $18$ apples were taken out, $27$ were left. How many apples were in the basket?
\end{example}
We write the unknown number with a letter, for example $x$: $\ x - 18 = 27$. A statement like this is called an \textbf{equation}.`,
      steps: [
        {
          say: r`Here's a riddle. There were some apples in a basket. Eighteen apples were taken out, and twenty-seven were left. How many apples were there at the start? We don't know this number. Mathematicians write an unknown number with a letter — very often with the letter x.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`There were: $x$; taken: $18$; left: $27$`, color: BLUE },
            { type: 'formula', latex: r`x - 18 = 27` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`This statement is an equation. It has a hidden number in it, and we need to find it. Today we'll learn to find numbers like this easily. By the end of the lesson you'll solve this riddle in a flash.`,
          board: [
            { type: 'write', text: 'The hidden number is x', color: GREEN },
            { type: 'write', text: 'The task: find x', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`On the left pan of a scale there is a box with an unknown number $x$ of stones and $3$ more stones; on the right pan there are $8$ stones. The scale is balanced: $\ x + 3 = 8$. If we take $3$ stones off each pan, it stays balanced: $x = 8 - 3 = 5$.`,
      steps: [
        {
          say: r`Imagine a scale. On the left pan there's a closed box — we don't know how many stones are inside, so we call it x — and three more stones. On the right pan there are eight stones. The scale is balanced. So x plus three equals eight.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`x + 3 = 8` },
            ...scale(true, 3, 8),
          ],
        },
        {
          say: r`Now let's take three stones off each pan. The scale is still balanced! On the left there's only the box, and on the right there are eight minus three — five stones. So there are five stones in the box. To find an unknown addend, we subtract the known addend from the sum.`,
          board: [
            { type: 'write', text: r`$x = 8 - 3 = 5$`, color: GREEN },
            { type: 'box', color: GREEN },
            ...scale(true, 0, 5),
          ],
        },
        {
          say: r`Now you. A box and four stones are on one side, and ten stones are on the other side. The scale is balanced. How many stones are in the box?`,
          board: [{ type: 'write', text: r`$x + 4 = 10$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`$x + 4 = 10$, $\ x = \ ?$`,
            choices: ['$6$', '$14$', '$40$', '$4$'],
            answerIndex: 0,
            explanation: r`$x = 10 - 4 = 6$; check: $6 + 4 = 10$ ✓. ($14 = 10 + 4$ — the numbers were added; $40 = 10 \times 4$; $4$ is the known addend.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
An equality with an unknown number in it is called an \textbf{equation}. The number that makes the equality true is the \textbf{solution} of the equation. Solving an equation means finding its solution.
\end{definition}
\begin{rule}
\begin{itemize}
\item Unknown addend $=$ sum $-$ known addend.
\item Unknown minuend $=$ difference $+$ subtrahend.
\item Unknown subtrahend $=$ minuend $-$ difference.
\item Unknown factor $=$ product $\div$ known factor.
\item Unknown dividend $=$ quotient $\times$ divisor.
\item Unknown divisor $=$ dividend $\div$ quotient.
\end{itemize}
\end{rule}`,
      steps: [
        {
          say: r`Now let's say it exactly. An equality with an unknown number in it is an equation. The number that makes the equality true is the solution of the equation. For example, the solution of x plus three equals eight is five, because five plus three really is eight.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: 'An equation is an equality with an unknown number',
              color: BLUE,
            },
            { type: 'write', text: r`$x + 3 = 8$: the solution is $x = 5$, because $5 + 3 = 8$` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Here are the rules for addition and subtraction. An unknown addend — we subtract the known one from the sum. An unknown minuend — we add the subtrahend to the difference: if we add what was taken and what was left, we get what there was at the start. An unknown subtrahend — we subtract the difference from the minuend.`,
          board: [
            { type: 'write', text: r`$x + 5 = 12$ → $x = 12 - 5$`, color: GREEN },
            { type: 'write', text: r`$x - 6 = 9$ → $x = 9 + 6$`, color: GREEN },
            { type: 'write', text: r`$15 - x = 9$ → $x = 15 - 9$`, color: GREEN },
          ],
        },
        {
          say: r`It's the same for multiplication and division. An unknown factor — we divide the product by the known factor. An unknown dividend — we multiply the quotient by the divisor. An unknown divisor — we divide the dividend by the quotient.`,
          board: [
            { type: 'write', text: r`$x \times 4 = 24$ → $x = 24 \div 4$`, color: BLUE },
            { type: 'write', text: r`$x \div 6 = 4$ → $x = 4 \times 6$`, color: BLUE },
            { type: 'write', text: r`$24 \div x = 4$ → $x = 24 \div 4$`, color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Let's check. x minus twenty-five equals forty. Here x is the minuend. Remember the rule and find x.`,
          board: [{ type: 'write', text: r`$x - 25 = 40$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`$x - 25 = 40$, $\ x = \ ?$`,
            choices: ['$65$', '$15$', r`$1{,}000$`, '$40$'],
            answerIndex: 0,
            explanation: r`Unknown minuend $=$ difference $+$ subtrahend: $x = 40 + 25 = 65$; check: $65 - 25 = 40$ ✓. ($15 = 40 - 25$ — the numbers were subtracted, but $15 - 25$ doesn't give $40$; $1{,}000 = 40 \times 25$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{The steps for solving:}
\begin{enumerate}
\item If one side of the equation has an expression without the unknown, we work it out first.
\item We decide which part $x$ is.
\item We use the matching rule to find $x$.
\item We check by putting the number we found back into the equation.
\end{enumerate}
For example: $x \div 4 = 125 - 25$; $\ x \div 4 = 100$; $\ x$ is the dividend: $x = 100 \times 4 = 400$. Check: $400 \div 4 = 100 = 125 - 25$ ✓.`,
      steps: [
        {
          say: r`Now the steps for solving — there are four. First: if there's an expression on the right-hand side, we work it out first. Second: what is x called? Third: we use the rule. Fourth: we check. An example: x divided by four equals one hundred and twenty-five minus twenty-five.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: '1) work out the expression 2) what is x? 3) the rule 4) check',
              color: BLUE,
            },
            { type: 'box', color: BLUE },
            { type: 'formula', latex: r`x \div 4 = 125 - 25` },
          ],
        },
        {
          say: r`We work out the right-hand side: one hundred and twenty-five minus twenty-five is one hundred. Now x divided by four equals one hundred. Here x is the dividend. The dividend is the quotient times the divisor: one hundred times four is four hundred. Let's check: four hundred divided by four is one hundred. Correct!`,
          board: [
            { type: 'write', text: r`$x \div 4 = 100$` },
            {
              type: 'write',
              text: r`$x$ is the dividend: $x = 100 \times 4 = 400$`,
              color: GREEN,
            },
            { type: 'write', text: r`Check: $400 \div 4 = 100$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you. Ninety minus x equals thirty-five. First think: what is x called here? Then use the rule.`,
          board: [{ type: 'write', text: r`$90 - x = 35$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`$90 - x = 35$, $\ x = \ ?$`,
            choices: ['$55$', '$125$', '$35$', r`$3{,}150$`],
            answerIndex: 0,
            explanation: r`$x$ is the subtrahend: $x = 90 - 35 = 55$; check: $90 - 55 = 35$ ✓. ($125 = 90 + 35$ — mixed up with the minuend rule: $90 - 125$ doesn't give $35$; $35$ is the difference; $3{,}150 = 90 \times 35$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$x + 348 = 1{,}000$.
\end{example}
\begin{solution}
$x = 1{,}000 - 348 = 652$. Check: $652 + 348 = 1{,}000$ ✓.
\end{solution}
\begin{example}
$8 \times x = 256$.
\end{example}
\begin{solution}
$x = 256 \div 8 = 32$.
\end{solution}
\begin{example}
$x \div 6 = 48$.
\end{example}
\begin{solution}
$x = 48 \times 6 = 288$.
\end{solution}
\begin{example}
$96 \div x = 12$.
\end{example}
\begin{solution}
$x = 96 \div 12 = 8$.
\end{solution}
\begin{example}
$x - 150 = 70 \times 3$.
\end{example}
\begin{solution}
$x - 150 = 210$; $\ x = 210 + 150 = 360$.
\end{solution}`,
      steps: [
        {
          say: r`Let's do some examples. The first one: x plus three hundred and forty-eight equals one thousand. x is an unknown addend. We subtract three hundred and forty-eight from a thousand: six hundred and fifty-two. Let's check: six hundred and fifty-two plus three hundred and forty-eight is a thousand. Correct!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $x + 348 = 1{,}000$`, color: BLUE },
            { type: 'write', text: r`$x = 1{,}000 - 348 = 652$`, color: GREEN },
            { type: 'write', text: r`Check: $652 + 348 = 1{,}000$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second one: eight times x equals two hundred and fifty-six. What is x called? Use the rule.`,
          board: [{ type: 'write', text: r`2) $8 \times x = 256$`, color: BLUE }],
          check: {
            question: r`$8 \times x = 256$, $\ x = \ ?$`,
            choices: ['$32$', '$248$', r`$2{,}048$`, '$264$'],
            answerIndex: 0,
            explanation: r`An unknown factor: $x = 256 \div 8 = 32$; check: $8 \times 32 = 256$ ✓. ($248 = 256 - 8$; $\ 2{,}048 = 256 \times 8$; $\ 264 = 256 + 8$.)`,
          },
        },
        {
          say: r`The third one: x divided by six equals forty-eight. Here x is the dividend. Will the answer be bigger or smaller than forty-eight?`,
          board: [{ type: 'write', text: r`3) $x \div 6 = 48$`, color: BLUE }],
          check: {
            question: r`$x \div 6 = 48$, $\ x = \ ?$`,
            choices: ['$288$', '$8$', '$42$', '$54$'],
            answerIndex: 0,
            explanation: r`Unknown dividend $=$ quotient $\times$ divisor: $x = 48 \times 6 = 288$; check: $288 \div 6 = 48$ ✓. ($8 = 48 \div 6$ — the same operation, not the opposite one; $42$ and $54$ — subtracted and added.)`,
          },
        },
        {
          say: r`The fourth one: ninety-six divided by x equals twelve. Now x is the divisor. Be careful — we don't multiply here!`,
          board: [{ type: 'write', text: r`4) $96 \div x = 12$`, color: BLUE }],
          check: {
            question: r`$96 \div x = 12$, $\ x = \ ?$`,
            choices: ['$8$', r`$1{,}152$`, '$84$', '$108$'],
            answerIndex: 0,
            explanation: r`Unknown divisor $=$ dividend $\div$ quotient: $x = 96 \div 12 = 8$; check: $96 \div 8 = 12$ ✓. ($1{,}152 = 96 \times 12$ — mixed up with the dividend rule; $84$ and $108$ — subtracted and added.)`,
          },
        },
        {
          say: r`The fifth one: x minus one hundred and fifty equals seventy times three. First work out the right-hand side, then find x.`,
          board: [{ type: 'write', text: r`5) $x - 150 = 70 \times 3$`, color: BLUE }],
          check: {
            question: r`$x - 150 = 70 \times 3$, $\ x = \ ?$`,
            choices: ['$360$', '$60$', '$220$', '$210$'],
            answerIndex: 0,
            explanation: r`$70 \times 3 = 210$; $\ x - 150 = 210$; $\ x = 210 + 150 = 360$; check: $360 - 150 = 210$ ✓. ($60 = 210 - 150$ — the numbers were subtracted; $220 = 70 + 150$ — the multiplication was forgotten; $210$ is the difference.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Doing the same operation instead of the opposite one: $x + 7 = 15 \Rightarrow x = 15 + 7 = 22$ is \emph{wrong}. Correct: $x = 15 - 7 = 8$.
\end{remark}
\begin{remark}[Mistake 2]
Mixing up the minuend and the subtrahend, or the dividend and the divisor: $x - 25 = 40 \Rightarrow x = 15$ is \emph{wrong} ($x$ is the minuend, $x = 65$); $\ 96 \div x = 12 \Rightarrow x = 1{,}152$ is \emph{wrong} ($x$ is the divisor, $x = 8$).
\end{remark}
\begin{remark}[Mistake 3]
Not checking. Putting the number back into the equation shows any mistake straight away: $22 + 7 = 29 \ne 15$.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first is doing the same operation instead of the opposite one. x plus seven equals fifteen — people say x is twenty-two. Let's check: twenty-two plus seven is twenty-nine, not fifteen! Correct: fifteen minus seven is eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x + 7 = 15$, $\ x = 22$ ✗ ($22 + 7 = 29$)`, color: RED },
            { type: 'write', text: r`$x = 15 - 7 = 8$ ✓ ($8 + 7 = 15$)`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The second mistake is mixing up the name of x. x minus twenty-five equals forty: here x is the minuend, and the answer is sixty-five. Ninety-six divided by x equals twelve: x is the divisor, and the answer is eight. The third mistake is not checking. A check takes a minute, but it catches a mistake straight away.`,
          board: [
            { type: 'write', text: r`$x - 25 = 40$: $\ x = 15$ ✗, $\ x = 65$ ✓`, color: RED },
            {
              type: 'write',
              text: r`$96 \div x = 12$: $\ x = 1{,}152$ ✗, $\ x = 8$ ✓`,
              color: RED,
            },
            { type: 'write', text: 'Always check!', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`You be the judge. Four children solved the equation x divided by four equals twenty. Ali said five, Vali said eighty, Hasan said twenty-four, and Husan said sixteen. Who solved it correctly? Check each answer by putting it into the equation.`,
          board: [{ type: 'write', text: r`$x \div 4 = 20$ — who is right?`, color: RED }],
          check: {
            question: r`Who solved the equation $x \div 4 = 20$ correctly?`,
            choices: [r`Ali: $x = 5$`, r`Vali: $x = 80$`, r`Hasan: $x = 24$`, r`Husan: $x = 16$`],
            answerIndex: 1,
            explanation: r`$x$ is the dividend: $x = 20 \times 4 = 80$; check: $80 \div 4 = 20$ ✓. Ali: $5 \div 4$ doesn't give $20$ (he divided); Hasan: $24 \div 4 = 6$; Husan: $16 \div 4 = 4$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item An equation is an equality with an unknown number; its solution is the number that makes the equality true.
\item An unknown part is found with the opposite operation (six rules).
\item The steps: work out the expression $\to$ say the name of $x$ $\to$ the rule $\to$ check.
\end{itemize}
\textbf{The answer to the riddle:} $x - 18 = 27$, $\ x = 27 + 18 = 45$ apples. \textbf{Coming next:} solving word problems by writing an equation; in Grade 5 — harder equations.`,
      steps: [
        {
          say: r`Let's sum up. An equation is an equality with a hidden number in it. To solve it, we say the name of x, find it with the opposite operation, and always check. Do you remember the riddle? x minus eighteen equals twenty-seven. x is the minuend: twenty-seven plus eighteen — forty-five apples!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'The name of x → the opposite operation → check', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$x - 18 = 27$, $\ x = 27 + 18 = 45$`, color: GREEN },
            { type: 'write', text: r`Check: $45 - 18 = 27$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`At home, play “I'm thinking of a number” with a friend or your little brother or sister: think of a number, do something to it, and say the answer. They have to write an equation and find your number. Well done, you worked brilliantly!`,
          board: [{ type: 'write', text: 'A game: “I’m thinking of a number”', color: GRAY }],
        },
      ],
    },
  ],
};
