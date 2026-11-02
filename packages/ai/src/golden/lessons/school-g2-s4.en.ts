import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** A segment of a bar model with small end ticks. */
const bar = (x1: number, x2: number, y: number, color?: string) => [
  { type: 'line' as const, from: [x1, y] as P, to: [x2, y] as P, ...(color ? { color } : {}) },
  { type: 'line' as const, from: [x1, y - 0.3] as P, to: [x1, y + 0.3] as P },
  { type: 'line' as const, from: [x2, y - 0.3] as P, to: [x2, y + 0.3] as P },
];
/** A rectangular box (a box of pencils or a part of the whole). */
const rect = (x: number, y: number, w: number, h: number) => ({
  type: 'polygon' as const,
  points: [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ] as P[],
});

/** Grade 2. Two-step word problems and finding the missing number — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s4',
  locale: 'en',
  grade: 2,
  plan: {
    title: 'Word problems and equations',
    objectives: [
      'Make short notes or a bar model for a two-step word problem',
      'Solve a problem with a plan: 1) find the in-between number, 2) find the answer',
      'Write the solution as one expression: 25 + (25 + 8) = 58',
      'Find a missing addend, minuend or subtrahend using the rules',
      'Check by putting the number found back into the equation',
    ],
    prerequisites: [
      'Adding and subtracting within 100',
      'The meaning of multiplication',
      'Addend, sum, minuend, subtrahend, difference',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Let's remember: the whole and its parts",
        goal: 'Refresh one-step problems and the whole–part relationship',
        keyPoints: [
          'Add the two parts and you get the whole: 30 + 15 = 45',
          'Take one part away from the whole and you get the other part: 45 − 15 = 30',
          '"How many more" — subtraction',
        ],
        exampleIdeas: ['30 + 15 = 45', '45 − 15 = 30'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'One step is not enough',
        goal: 'Show a problem that needs two steps',
        keyPoints: [
          'The first box has 25 pencils, the second has 8 more',
          'How many pencils are there in both boxes?',
          'The number in the second box is unknown — we find it first',
        ],
        exampleIdeas: ['25 + 8 = 33', '25 + 33 = 58'],
      },
      {
        id: 'plan',
        kind: 'method',
        title: 'A plan for solving a two-step problem',
        goal: 'Teach solving with short notes, a bar model, a plan and an expression',
        keyPoints: [
          'Read the problem, make short notes or a bar model',
          'Ask yourself: can I answer the question straight away?',
          'Step 1 — the in-between number, step 2 — the answer',
          'Write the solution as an expression: 25 + (25 + 8) = 58',
        ],
        exampleIdeas: ['1) 25 + 8 = 33', '2) 25 + 33 = 58'],
      },
      {
        id: 'examples-two-step',
        kind: 'example',
        title: 'Two-step problems',
        goal: 'A staircase: two changes in a row → "... fewer" → with multiplication',
        keyPoints: [
          'Decreased twice: 40 − 12 − 15',
          '"9 fewer than that" and both together',
          'Equal groups: 4 boxes of 6, then 9 were given away',
        ],
        exampleIdeas: [
          '40 − 12 = 28, 28 − 15 = 13',
          '34 − 9 = 25, 34 + 25 = 59',
          '6 × 4 = 24, 24 − 9 = 15',
        ],
      },
      {
        id: 'unknown',
        kind: 'define',
        title: 'The missing number',
        goal: 'Write the missing number as □ or x and link it to the whole and parts',
        keyPoints: [
          'The missing number is written as □ or the letter x',
          '□ + 25 = 60: the sum is the whole, the addends are the parts',
          'To find a missing part, subtract the known part from the whole',
        ],
        exampleIdeas: ['□ + 25 = 60', '60 − 25 = 35'],
      },
      {
        id: 'rules',
        kind: 'method',
        title: 'Three rules and checking',
        goal: 'Rules for finding a missing addend, minuend and subtrahend',
        keyPoints: [
          'Missing addend = sum − known addend',
          'Missing minuend = difference + subtrahend',
          'Missing subtrahend = minuend − difference',
          'Always check: put the number found back in',
        ],
        exampleIdeas: ['□ − 18 = 40 → 58', '70 − □ = 45 → 25'],
      },
      {
        id: 'examples-unknown',
        kind: 'example',
        title: "Let's find the missing number",
        goal: 'Use the rules in examples and in word problems',
        keyPoints: [
          'x + 27 = 63',
          'Problem: there were some apples, 17 were taken, 26 are left',
          'Problem: some of 52 balloons popped, 38 are left',
        ],
        exampleIdeas: ['x = 63 − 27 = 36', '□ − 17 = 26 → 43', '52 − □ = 38 → 14'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Be careful: common mistakes',
        goal: 'Correct the in-between answer mistake and the wrong-rule mistake',
        keyPoints: [
          'Writing the in-between number (33) as the final answer',
          'Working out 40 − 18 in □ − 18 = 40',
          'Giving an answer without checking',
        ],
        exampleIdeas: ['33 ✗ → 58 ✓', '22 ✗ → 58 ✓'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull together what we learned in the lesson',
        keyPoints: [
          'In a two-step problem we first find the in-between number we need for the question, then the answer; at the end we read the question once more.',
          'To find a missing addend or a missing subtrahend we subtract, and to find a missing minuend we add.',
          'We always check: we put the number found back in and see that the equation is true.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Let's remember the whole and its parts. A class has $30$ girls and $15$ boys.
\[ 30 + 15 = 45 \quad\text{— everyone (the whole)}, \]
\[ 45 - 15 = 30, \qquad 45 - 30 = 15 \quad\text{— the parts}. \]
\begin{rule}
If we add the parts, we get the whole. If we take one part away from the whole, we get the other part.
\end{rule}`,
      steps: [
        {
          say: r`Hello! Let's start today's lesson with a picture. The long bar is the whole class, forty-five pupils. It has two parts: thirty girls and fifteen boys. Add the parts — you get the whole; take a part away from the whole — you get the other part.`,
          board: [
            { type: 'write', text: 'The whole and its parts', color: BLUE },
            { type: 'write', text: r`$30 + 15 = 45$` },
            { type: 'write', text: r`$45 - 15 = 30$, $\ 45 - 30 = 15$` },
            ...bar(-6, 2, 1, BLUE),
            ...bar(2, 6, 1, GREEN),
            { type: 'point', at: [-2, 1.8], label: '30' },
            { type: 'point', at: [4, 1.8], label: '15' },
            ...bar(-6, 6, -1, RED),
            { type: 'point', at: [0, -1.8], label: '45' },
          ],
        },
        {
          say: r`A little question. There are fifty-two apples in a basket: twenty of them are red and the rest are green. How many green apples are there? Here we know the whole and one part — how do we find the other part?`,
          board: [{ type: 'write', text: '52 apples: 20 red, the rest green', color: RED }],
          check: {
            question:
              'Of 52 apples, 20 are red and the rest are green. How many green apples are there?',
            choices: ['$32$', '$72$', '$30$'],
            answerIndex: 0,
            explanation: r`We subtract the known part from the whole: $52-20=32$ green apples.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[two boxes]
The first box has $25$ pencils, and the second has $8$ more than that. How many pencils are there in both boxes?
\end{example}
We cannot answer the question straight away: we are \textbf{not told} how many pencils are in the second box. We have to find that first. A problem like this is called a \textbf{two-step} problem.`,
      steps: [
        {
          say: r`Now a problem. The first box has twenty-five pencils, and the second has eight more than that. How many pencils are there in both boxes? Don't rush! If we say twenty-five plus eight — that's only the second box.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Two boxes', color: BLUE },
            { type: 'write', text: 'Box 1: 25 pencils' },
            { type: 'write', text: 'Box 2: 8 more than that' },
            { type: 'write', text: 'How many in both boxes?', color: RED },
            rect(-7, -1, 5, 3),
            rect(1, -1, 6, 3),
            { type: 'point', at: [-4.5, 0.5], label: '25' },
            { type: 'point', at: [4, 0.5], label: '?' },
          ],
        },
        {
          say: r`We are not told how many pencils are in the second box. So we can't answer the question in one step: first we find the second box, then we add both together. Problems like this are called two-step problems — today we'll learn to solve them.`,
          board: [
            { type: 'write', text: 'How many in box 2? — not told!', color: RED },
            { type: 'write', text: 'One step is not enough → two steps', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. plan (method) */
    {
      materialLatex: r`\begin{rule}[solving a two-step problem]
\begin{enumerate}
\item Read the problem and make \textbf{short notes} or a \textbf{bar model}.
\item Ask yourself: can I answer the question straight away? If not, what do I need to know first?
\item \textbf{Step 1}: find the in-between number. \textbf{Step 2}: answer the question.
\item Read the question again and write the \textbf{answer}.
\end{enumerate}
\end{rule}
\begin{solution}[two boxes]
Short notes: Box 1 — $25$; Box 2 — $8$ more; altogether — ?

$1)$ $25+8=33$ — in the second box.

$2)$ $25+33=58$ — in both boxes.

As an expression: $25+(25+8)=58$. \quad Answer: there are $58$ pencils in both boxes.
\end{solution}`,
      steps: [
        {
          say: r`Before solving the problem, we make short notes and a bar model. Box one is a bar of twenty-five. Box two is the same bar and eight more — I've added that in red. The model itself shows that the second box has more.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Short notes', color: BLUE },
            { type: 'write', text: 'Box 1 — 25' },
            { type: 'write', text: 'Box 2 — 8 more' },
            { type: 'write', text: 'Altogether — ?', color: RED },
            ...bar(-7, 1, 2, BLUE),
            { type: 'point', at: [-3, 2.8], label: '25' },
            ...bar(-7, 1, 0, BLUE),
            ...bar(1, 4, 0, RED),
            { type: 'point', at: [2.5, 0.8], label: '8' },
            { type: 'point', at: [5.5, 1], label: '?' },
          ],
        },
        {
          say: r`Now the plan. Step one: find the second box — twenty-five plus eight, thirty-three. Step two: add both boxes — twenty-five plus thirty-three, fifty-eight. Let's read the question again: how many in both? Fifty-eight!`,
          board: [
            { type: 'write', text: r`1) $25 + 8 = 33$ — in box 2` },
            { type: 'write', text: r`2) $25 + 33 = 58$ — in both boxes` },
            { type: 'write', text: 'Answer: 58 pencils.', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`We can also write both steps as one expression. We put the second box in brackets: twenty-five plus, open brackets, twenty-five plus eight. First we work out what's inside the brackets, then the rest.`,
          board: [
            { type: 'write', text: 'As an expression:', color: BLUE },
            { type: 'formula', latex: r`25 + (25 + 8) = 25 + 33 = 58` },
            { type: 'underline', color: RED },
          ],
          check: {
            question:
              '"Lola has 30 stamps, Malika has 6 fewer than that." How many stamps do they have altogether? Which is the first step?',
            choices: ['$30 - 6 = 24$', '$30 + 6 = 36$', '$30 + 30 = 60$'],
            answerIndex: 0,
            explanation: r`First we find Malika's stamps: "$6$ fewer" — $30-6=24$. Then both together: $30+24=54$.`,
          },
        },
      ],
    },
    /* 4. examples (two-step) */
    {
      materialLatex: r`\begin{example}
A shop had $40$ kg of apples. $12$ kg were sold in the morning and $15$ kg in the evening. How many kilograms of apples are left?
\end{example}
\begin{solution}
$1)$ $40-12=28$ (kg) — left after the morning. $2)$ $28-15=13$ (kg). Expression: $40-12-15=13$. Answer: $13$ kg.
\end{solution}
\begin{example}
An older brother has $34$ stamps, and his younger brother has $9$ fewer. How many stamps do they have altogether?
\end{example}
\begin{solution}
$1)$ $34-9=25$ — the younger brother's. $2)$ $34+25=59$. Expression: $34+(34-9)=59$. Answer: $59$ stamps.
\end{solution}
\begin{example}
Each of $4$ boxes had $6$ pencils. $9$ pencils were given out to children. How many pencils are left?
\end{example}
\begin{solution}
$1)$ $6\times 4=24$ — all of them. $2)$ $24-9=15$. Expression: $6\times 4-9=15$. Answer: $15$ pencils are left.
\end{solution}`,
      steps: [
        {
          say: r`The first problem. A shop had forty kilograms of apples. Twelve kilograms were sold in the morning and fifteen in the evening. First we find what was left after the morning: twenty-eight. Then we take away the evening sales: thirteen kilograms are left.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) 40 kg, sold: 12 kg and 15 kg', color: BLUE },
            { type: 'write', text: r`1) $40 - 12 = 28$ (kg)` },
            { type: 'write', text: r`2) $28 - 15 = 13$ (kg)` },
            { type: 'write', text: r`Expression: $40 - 12 - 15 = 13$` },
            { type: 'write', text: 'Answer: 13 kg of apples are left.', color: GREEN },
          ],
        },
        {
          say: r`The second problem. The older brother has thirty-four stamps, the younger one has nine fewer. How many do they have altogether? First we find the younger brother's: thirty-four minus nine — twenty-five. Then we add: thirty-four plus twenty-five — fifty-nine.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2) Older — 34, younger — 9 fewer', color: BLUE },
            ...bar(-7, 3, 1, BLUE),
            { type: 'point', at: [-2, 1.8], label: '34' },
            ...bar(-7, 0, -1, GREEN),
            { type: 'line', from: [0, -1], to: [3, -1], color: RED },
            { type: 'point', at: [1.5, -1.8], label: '9' },
            { type: 'write', text: r`1) $34 - 9 = 25$ — younger brother` },
            { type: 'write', text: r`2) $34 + 25 = 59$` },
            { type: 'write', text: 'Answer: 59 stamps.', color: GREEN },
          ],
          check: {
            question:
              'A basket has 45 apples, a bucket has 20 fewer. How many apples are there altogether?',
            choices: ['$70$', '$25$', '$65$'],
            answerIndex: 0,
            explanation: r`$1)$ $45-20=25$ — in the bucket. $2)$ $45+25=70$. $25$ is only the in-between number!`,
          },
        },
        {
          say: r`The third one uses multiplication. Each of four boxes has six pencils. First we find how many there are: six times four — twenty-four. Then nine were given out: twenty-four minus nine — fifteen pencils are left.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) 4 boxes, 6 in each', color: BLUE },
            { type: 'write', text: '9 were given out. How many are left?' },
            rect(-7.5, -2, 3, 2),
            rect(-3.5, -2, 3, 2),
            rect(0.5, -2, 3, 2),
            rect(4.5, -2, 3, 2),
            { type: 'point', at: [-6, -1], label: '6' },
            { type: 'point', at: [-2, -1], label: '6' },
            { type: 'point', at: [2, -1], label: '6' },
            { type: 'point', at: [6, -1], label: '6' },
            { type: 'write', text: r`1) $6 \times 4 = 24$` },
            { type: 'write', text: r`2) $24 - 9 = 15$` },
            { type: 'write', text: 'Answer: 15 pencils are left.', color: GREEN },
          ],
          check: {
            question:
              'There were 5 pears on each of 3 plates. 4 pears were eaten. How many pears are left?',
            choices: ['$11$', '$15$', '$4$'],
            answerIndex: 0,
            explanation: r`$1)$ $5\times 3=15$ — all of them. $2)$ $15-4=11$ pears are left.`,
          },
        },
      ],
    },
    /* 5. unknown (define) */
    {
      materialLatex: r`\begin{definition}
A number in an equation that we do not know is called the \textbf{missing number} (the unknown). We write it as $\square$ or the letter $x$:
\[ \square + 25 = 60 \qquad\text{or}\qquad x + 25 = 60. \]
\end{definition}
\begin{example}
There are $60$ books on a shelf. $25$ of them are fairy tales, and the rest are poetry books. How many poetry books are there?
\end{example}
\begin{solution}
$60$ is the whole, $25$ and $\square$ are the parts. To find the missing part, we subtract the known part from the whole: $\square = 60 - 25 = 35$. Check: $35 + 25 = 60$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Now the second part of the lesson. Sometimes a number is hiding in an equation. We write it as an empty box or the letter x. For example: some number plus twenty-five equals sixty. This hidden number is called the missing number.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The missing number', color: BLUE },
            { type: 'formula', latex: r`\square + 25 = 60` },
            { type: 'write', text: r`or $x + 25 = 60$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Look at the bar model. Sixty is the whole bar. It has two parts: twenty-five and the missing part. To find the missing part, we subtract the known part from the whole: sixty minus twenty-five — thirty-five. Let's check: thirty-five plus twenty-five is sixty!`,
          board: [
            ...bar(-6, 6, -1, RED),
            { type: 'point', at: [0, -1.8], label: '60' },
            ...bar(-6, -1, 1, GREEN),
            ...bar(-1, 6, 1, BLUE),
            { type: 'point', at: [-3.5, 1.8], label: '25' },
            { type: 'point', at: [2.5, 1.8], label: '?' },
            { type: 'write', text: r`$\square = 60 - 25 = 35$`, color: GREEN },
            { type: 'write', text: r`Check: $35 + 25 = 60$ ✓` },
          ],
        },
        {
          say: r`Try it yourself. Some number plus eighteen equals fifty. The whole is fifty, the known part is eighteen. How do we find the missing part?`,
          board: [{ type: 'write', text: r`$\square + 18 = 50$`, color: RED }],
          check: {
            question: r`$\square + 18 = 50$. Which number goes in the box?`,
            choices: ['$32$', '$68$', '$42$'],
            answerIndex: 0,
            explanation: r`We subtract the known part from the whole: $50-18=32$. Check: $32+18=50$ ✓.`,
          },
        },
      ],
    },
    /* 6. rules (method) */
    {
      materialLatex: r`\begin{rule}[missing addend]
Missing addend = sum $-$ known addend: \quad $\square + 25 = 60 \Rightarrow \square = 60 - 25 = 35$.
\end{rule}
\begin{rule}[missing minuend]
Missing minuend = difference $+$ subtrahend: \quad $\square - 18 = 40 \Rightarrow \square = 40 + 18 = 58$.
\end{rule}
\begin{rule}[missing subtrahend]
Missing subtrahend = minuend $-$ difference: \quad $70 - \square = 45 \Rightarrow \square = 70 - 45 = 25$.
\end{rule}
\begin{remark}
The minuend is the whole; the subtrahend and the difference are the parts. So to find the whole (the minuend) we add, and to find a part we subtract. Always \textbf{check}: $58-18=40$ ✓, $70-25=45$ ✓.
\end{remark}`,
      steps: [
        {
          say: r`Subtraction can have a missing number too. We took eighteen away from some number and forty was left. The minuend is the whole: eighteen was taken away from it and forty was left. To find the whole, we add the parts: forty plus eighteen — fifty-eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Missing minuend', color: BLUE },
            { type: 'formula', latex: r`\square - 18 = 40` },
            { type: 'write', text: 'minuend = difference + subtrahend' },
            { type: 'write', text: r`$\square = 40 + 18 = 58$`, color: GREEN },
            { type: 'write', text: r`Check: $58 - 18 = 40$ ✓` },
          ],
        },
        {
          say: r`Now let the subtrahend be missing: we took some number away from seventy and forty-five was left. Seventy is the whole, forty-five is a part. To find the missing part, we subtract: seventy minus forty-five — twenty-five.`,
          board: [
            { type: 'write', text: 'Missing subtrahend', color: BLUE },
            { type: 'formula', latex: r`70 - \square = 45` },
            { type: 'write', text: 'subtrahend = minuend − difference' },
            { type: 'write', text: r`$\square = 70 - 45 = 25$`, color: GREEN },
            { type: 'write', text: r`Check: $70 - 25 = 45$ ✓` },
          ],
        },
        {
          say: r`Let's put all three rules together. It's easy to remember: to find the whole, we add; to find a part, we subtract. Come on, tell me: if the minuend is missing, which operation do we use?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A part is missing → subtract', color: BLUE },
            { type: 'write', text: 'The whole (minuend) is missing → add', color: RED },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$x - 26 = 34$. Find $x$.`,
            choices: ['$60$', '$8$', '$50$'],
            answerIndex: 0,
            explanation: r`The minuend is missing — it is the whole, so we add: $x=34+26=60$. Check: $60-26=34$ ✓.`,
          },
        },
      ],
    },
    /* 7. examples (unknown) */
    {
      materialLatex: r`\begin{example}
Solve the equation: $x + 27 = 63$.
\end{example}
\begin{solution}
$x$ is a missing addend: $x = 63 - 27 = 36$. Check: $36 + 27 = 63$ ✓.
\end{solution}
\begin{example}
There were some apples in a basket. $17$ were taken and $26$ are left. How many apples were in the basket?
\end{example}
\begin{solution}
$\square - 17 = 26$. Missing minuend: $\square = 26 + 17 = 43$. Answer: $43$ apples. Check: $43 - 17 = 26$ ✓.
\end{solution}
\begin{example}
There were $52$ balloons at a party. Some of them popped and $38$ are left. How many balloons popped?
\end{example}
\begin{solution}
$52 - \square = 38$. Missing subtrahend: $\square = 52 - 38 = 14$. Answer: $14$ balloons. Check: $52 - 14 = 38$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Now some examples. The first one: x plus twenty-seven equals sixty-three. x is a missing addend, that is, a part. We subtract: sixty-three minus twenty-seven — thirty-six. Let's check: thirty-six plus twenty-seven is sixty-three. Correct!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Solve the equation', color: BLUE },
            { type: 'formula', latex: r`x + 27 = 63` },
            { type: 'write', text: r`$x = 63 - 27$` },
            { type: 'write', text: r`$x = 36$`, color: GREEN },
            { type: 'write', text: r`Check: $36 + 27 = 63$ ✓` },
          ],
        },
        {
          say: r`The second one is a word problem. There were some apples in a basket; seventeen were taken and twenty-six are left. How many were there at first? The number at first is the whole, so the minuend is missing. We add: twenty-six plus seventeen — forty-three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2) ? apples, 17 taken, 26 left', color: BLUE },
            { type: 'formula', latex: r`\square - 17 = 26` },
            { type: 'write', text: r`$\square = 26 + 17 = 43$` },
            { type: 'write', text: r`Check: $43 - 17 = 26$ ✓` },
            { type: 'write', text: 'Answer: there were 43 apples.', color: GREEN },
          ],
        },
        {
          say: r`The third one: there were fifty-two balloons, some popped and thirty-eight are left. How many popped? Fifty-two is the whole; the popped ones and the ones left are the parts. We find the missing part: fifty-two minus thirty-eight — fourteen.`,
          board: [
            { type: 'write', text: '3) 52 balloons, ? popped, 38 left', color: BLUE },
            { type: 'formula', latex: r`52 - \square = 38` },
            { type: 'write', text: r`$\square = 52 - 38 = 14$` },
            { type: 'write', text: r`Check: $52 - 14 = 38$ ✓` },
            { type: 'write', text: 'Answer: 14 balloons popped.', color: GREEN },
          ],
          check: {
            question: r`$90 - \square = 56$. Which number goes in the box?`,
            choices: ['$34$', '$146$', '$44$'],
            answerIndex: 0,
            explanation: r`The subtrahend is missing — it is a part: $\square=90-56=34$. Check: $90-34=56$ ✓.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Writing the in-between number as the answer in a two-step problem. In the "two boxes" problem, $25+8=33$ is only the second box. But the question is about both boxes: $25+33=58$.
\end{remark}
\begin{remark}[Mistake 2]
Working out $40-18=22$ for $\square - 18 = 40$ is \emph{wrong}. If we check: $22-18=4$, not $40$. The minuend is the whole, it is bigger than the difference: $\square = 40+18=58$.
\end{remark}
\begin{remark}[Tip]
Always check your answer: put the number you found back in and work it out. In a word problem, read the question once more at the end.
\end{remark}`,
      steps: [
        {
          say: r`Now the places where we need to be careful. The first mistake: in the two boxes problem, working out thirty-three and stopping with "the answer is thirty-three". But that's only the second box! Let's read the question again: how many in both boxes? We need one more step.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$25 + 8 = 33$. Answer: 33 ✗`, color: RED },
            { type: 'write', text: '33 is only box 2 (in-between number)' },
            { type: 'write', text: r`$25 + 33 = 58$. Answer: 58 ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second mistake: box minus eighteen equals forty. Some children take eighteen from forty and say twenty-two. Let's check: twenty-two minus eighteen is four, not forty! The minuend is the whole, so we add: fifty-eight.`,
          board: [
            { type: 'formula', latex: r`\square - 18 = 40` },
            { type: 'write', text: r`$\square = 40 - 18 = 22$ ✗`, color: RED },
            { type: 'write', text: r`Check: $22 - 18 = 4 \ne 40$`, color: RED },
            { type: 'write', text: r`$\square = 40 + 18 = 58$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`You see, checking catches the mistake straight away. Now you try: Dilnoza gave some sweets to her little brother and she has twenty left. If she gave him twenty-five, how many sweets did she have at first?`,
          board: [{ type: 'write', text: r`$\square - 25 = 20$`, color: RED }],
          check: {
            question: r`$\square - 25 = 20$. Which number goes in the box?`,
            choices: ['$45$', '$5$', '$20$'],
            answerIndex: 0,
            explanation: r`The minuend is the whole, so we add: $20+25=45$. Check: $45-25=20$ ✓.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Two-step problem: short notes or a bar model $\to$ step 1 (in-between number) $\to$ step 2 (answer).
\item As an expression: $25+(25+8)=58$.
\item $\square + a = b \Rightarrow \square = b - a$; \quad $\square - a = b \Rightarrow \square = b + a$; \quad $a - \square = b \Rightarrow \square = a - b$.
\item Always check: put the number found back in.
\end{itemize}`,
      steps: [
        {
          say: r`Let's sum up. In a two-step problem we can't answer the question straight away: first we find the in-between number, then the answer. At the end we read the question once more and don't write the in-between number as the answer.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: '1) in-between number → 2) answer' },
            { type: 'formula', latex: r`25 + (25 + 8) = 58` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`When finding a missing number, remember the whole and the parts: if a part is missing, we subtract; if the whole, that is the minuend, is missing, we add. And we always check! Next lesson we'll use this to solve harder problems.`,
          board: [
            { type: 'write', text: r`$\square + 25 = 60 \Rightarrow \square = 35$` },
            { type: 'write', text: r`$\square - 18 = 40 \Rightarrow \square = 58$` },
            { type: 'write', text: r`$70 - \square = 45 \Rightarrow \square = 25$` },
            { type: 'write', text: 'Always check!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
  ],
};
