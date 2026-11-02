import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** Balance scales: stand, beam and two pans; labels on the left and right pans. */
const scales = (left: string, right: string) => [
  {
    type: 'polygon' as const,
    points: [
      [-1, -5],
      [1, -5],
      [0, -2],
    ] as P[],
  },
  { type: 'line' as const, from: [-6, -2] as P, to: [6, -2] as P },
  {
    type: 'polygon' as const,
    points: [
      [-7, -1],
      [-3, -1],
      [-4, -2],
      [-6, -2],
    ] as P[],
  },
  {
    type: 'polygon' as const,
    points: [
      [3, -1],
      [7, -1],
      [6, -2],
      [4, -2],
    ] as P[],
  },
  { type: 'point' as const, at: [-5, 0] as P, label: left },
  { type: 'point' as const, at: [5, 0] as P, label: right },
];
/** Road: a segment between points A and B (at height y). */
const road = (y: number, a = 'A', b = 'B') => [
  { type: 'line' as const, from: [-7, y] as P, to: [7, y] as P },
  { type: 'point' as const, at: [-7, y] as P, label: a },
  { type: 'point' as const, at: [7, y] as P, label: b },
];

/** Grade 5. Equations and motion problems — golden lesson model. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s6',
  locale: 'en',
  grade: 5,
  plan: {
    title: 'Equations and motion problems',
    objectives: [
      'Can explain what an equation, its solution (root) and solving an equation mean',
      'Can find an unknown term using the links between operations and check the answer',
      'Can solve multi-step equations starting from the "outer" operation and collect like terms',
      'Can solve problems about moving towards each other, moving apart, catching up and travelling on a river',
      'Can write an equation from the conditions of a word problem',
    ],
    prerequisites: [
      'Parts of operations: addend, minuend, subtrahend, factor, dividend',
      'Order of operations',
      'Distance, speed and time: s = v·t',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: parts of operations and the motion formula',
        goal: 'Refresh the parts of operations and the link s = v·t',
        keyPoints: ['Unknown addend = sum − known addend', 's = v·t, v = s ÷ t, t = s ÷ v'],
        exampleIdeas: ['x + 17 = 45'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'Questions about a mystery number and a meeting',
        keyPoints: [
          'I multiplied a number by 3, added 14 and got 50 — what was the number?',
          'Two cities 360 km apart, cars at 70 and 50 km/h — when do they meet?',
        ],
        exampleIdeas: ['3x + 14 = 50', '360 ÷ (70 + 50)'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'An equation and its solution',
        goal: 'Definition of an equation, the balance-scales picture and rules for finding an unknown',
        keyPoints: [
          'An equation is an equality with a letter; the solution is the number that makes it true',
          'Balanced scales: x + 17 = 45',
          'Five rules: addend, minuend, subtrahend, factor, dividend',
        ],
        exampleIdeas: ['x + 17 = 45 → 28', 'x − 8 = 20 → 28'],
      },
      {
        id: 'complex',
        kind: 'method',
        title: 'Multi-step equations',
        goal: 'Solve step by step starting from the "outer" operation; like terms',
        keyPoints: [
          '3x + 14 = 50: first 3x, then x',
          '(x − 5)·4 = 48: first the bracket',
          '5x + 3x = 8x',
          'Always check',
        ],
        exampleIdeas: [
          '3x + 14 = 50 → 12',
          '(x − 5)·4 = 48 → 17',
          '5x + 3x = 72 → 9',
          '4x − 7 = 33',
        ],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Watching a meeting',
        goal: 'Notice that when moving towards each other the distance shrinks by v₁ + v₂ every hour',
        keyPoints: [
          'Every hour they get 70 + 50 = 120 km closer',
          'Table: 360, 240, 120, 0',
          't = s ÷ (v₁ + v₂)',
        ],
        exampleIdeas: ['360 ÷ 120 = 3 hours'],
      },
      {
        id: 'motion',
        kind: 'method',
        title: 'Four types of motion',
        goal: 'Choose the correct closing speed or separating speed',
        keyPoints: [
          'Towards each other: v₁ + v₂',
          'Moving apart: v₁ + v₂',
          'Catching up: v₂ − v₁',
          'River: v + u and v − u',
        ],
        exampleIdeas: ['60 and 40 km/h, 2 hours → 200 km', '40 km, 80 and 60 → 2 hours'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: equation → equation from a problem → meeting → catching up → river → motion with an equation',
        keyPoints: [
          '156 − x = 89',
          'A number multiplied by 4, minus 15, gives 45',
          '54 km, 10 and 8 km/h',
          'A walker and a cyclist: 2 hours apart',
          'A boat: 15 km/h, current 3 km/h',
          '420 km, one is 10 km/h faster, they meet after 3 hours',
        ],
        exampleIdeas: ['67', '15', '3 hours', '1 hour', '36 km, 3 hours', '65 and 75 km/h'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and correct them',
        keyPoints: [
          'Writing x = 20 − 8 for x − 8 = 20',
          'Adding the speeds when catching up',
          'Mixing units: km/h and minutes',
        ],
        exampleIdeas: ['x = 12 (wrong) → 28', '30 min = 1/2 hour'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main rules together',
        keyPoints: [
          'In an equation we find the unknown term using the links between operations; a multi-step equation is solved starting from the outer operation, and we always check the answer.',
          'When moving towards each other or apart, the speeds are added; when catching up, they are subtracted; on a river, downstream is v + u and upstream is v − u.',
          'When solving motion problems we use the same units throughout and, if needed, write an equation from the conditions of the problem.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Let's remember how the parts of an operation are linked: if $28 + 17 = 45$, then $45 - 17 = 28$ and $45 - 28 = 17$. So an \textbf{unknown addend} is found by subtracting the known addend from the sum.

In motion problems, distance $s$, speed $v$ and time $t$ are linked:
\[ s = v\cdot t, \qquad v = s \div t, \qquad t = s \div v. \]`,
      steps: [
        {
          say: r`Hello! Today we meet two powerful tools: equations and motion problems. First, let's remember: twenty-eight plus seventeen is forty-five. So if we take seventeen away from forty-five, we get twenty-eight back. And in motion, distance equals speed times time.`,
          board: [
            { type: 'write', text: 'Remember', color: BLUE },
            { type: 'write', text: r`$28 + 17 = 45 \Rightarrow 45 - 17 = 28$` },
            { type: 'formula', latex: r`s = v\cdot t,\quad v = s \div t,\quad t = s \div v` },
          ],
        },
        {
          say: r`Now a quick question. Which number plus seventeen gives forty-five? Remember how to find an unknown addend.`,
          board: [{ type: 'write', text: r`$x + 17 = 45$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`If $x + 17 = 45$, what is $x$?`,
            choices: ['$28$', '$62$', '$38$', '$27$'],
            answerIndex: 0,
            explanation: r`Unknown addend $=$ sum $-$ known addend: $45 - 17 = 28$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[mystery number]
I thought of a number, multiplied it by $3$, added $14$ and got $50$. What number did I think of?
\end{example}
\begin{example}[meeting]
The distance between two cities is $360$ km. Two cars set off from them at the same time towards each other: one at $70$ km/h, the other at $50$ km/h. After how many hours will they meet?
\end{example}`,
      steps: [
        {
          say: r`Here's a riddle for you. I thought of a number, multiplied it by three and added fourteen — and got fifty. What number did I think of? It's hard to guess, but an equation solves it in a flash.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Mystery number · 3 + 14 = 50', color: BLUE },
          ],
        },
        {
          say: r`Second question. Two cities are three hundred sixty kilometres apart. Two cars set off at the same time towards each other: one travels seventy kilometres an hour, the other fifty. After how many hours will they meet? Today we'll answer both questions.`,
          board: [
            { type: 'write', text: '2) 360 km, 70 and 50 km/h. When?', color: BLUE },
            { type: 'write', text: 'Equations and motion', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
An equality in which an unknown number is shown by a letter is called an \textbf{equation}. A number that makes the equality true is called a \textbf{solution} (or \textbf{root}) of the equation. Solving an equation means finding its solution.
\end{definition}
You can picture an equation as balanced scales: in $x + 17 = 45$, the left pan holds $x$ and $17$, and the right pan holds $45$.
\begin{rule}[finding an unknown term]
\begin{itemize}
\item unknown addend $=$ sum $-$ known addend;
\item unknown minuend $=$ difference $+$ subtrahend: $x - 8 = 20$, $x = 28$;
\item unknown subtrahend $=$ minuend $-$ difference: $50 - x = 32$, $x = 18$;
\item unknown factor $=$ product $\div$ known factor;
\item unknown dividend $=$ quotient $\cdot$ divisor.
\end{itemize}
\end{rule}
We always \textbf{check} the answer: substitute the number we found back into the equation.`,
      steps: [
        {
          say: r`An equation is an equality where an unknown number is shown by a letter. Imagine it as scales: on the left pan are x and seventeen, on the right pan forty-five, and the scales balance. If we take seventeen off both pans, they still balance: x is seventeen less than forty-five, that is twenty-eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x + 17 = 45$`, color: BLUE },
            ...scales('x + 17', '45'),
            { type: 'write', text: r`$x = 45 - 17 = 28$ — the solution`, color: GREEN },
          ],
        },
        {
          say: r`There's a rule for each part. If the minuend is unknown, add the subtrahend to the difference. If the subtrahend is unknown, subtract the difference from the minuend. We find a factor by dividing and a dividend by multiplying. And we always check the answer!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x - 8 = 20$: $\ x = 20 + 8 = 28$` },
            { type: 'write', text: r`$50 - x = 32$: $\ x = 50 - 32 = 18$` },
            { type: 'write', text: r`$7x = 63$: $\ x = 63 \div 7 = 9$` },
            { type: 'write', text: r`$x \div 6 = 12$: $\ x = 12\cdot 6 = 72$` },
            { type: 'write', text: 'Check: put the solution back in', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now you solve it: x minus eight equals twenty. Is x the minuend or the subtrahend? Choose the rule and find the answer.`,
          board: [{ type: 'write', text: r`$x - 8 = 20$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`What is the solution of $x - 8 = 20$?`,
            choices: ['$28$', '$12$', '$160$', '$20$'],
            answerIndex: 0,
            explanation: r`$x$ is the minuend: $x = 20 + 8 = 28$. Check: $28 - 8 = 20$ ✓.`,
          },
        },
      ],
    },
    /* 4. complex (method) */
    {
      materialLatex: r`\begin{rule}
Solve a multi-step equation starting from the operation done \textbf{last} (the "outer" one): each time we find one part.
\end{rule}
\begin{example}
$3x + 14 = 50$. Here $3x$ is the unknown addend:
\[ 3x = 50 - 14 = 36, \qquad x = 36 \div 3 = 12. \]
Check: $3\cdot 12 + 14 = 36 + 14 = 50$ ✓.
\end{example}
\begin{example}
$(x - 5)\cdot 4 = 48$: $\ x - 5 = 48 \div 4 = 12$, $\ x = 12 + 5 = 17$.
\end{example}
\begin{example}[like terms]
$5x + 3x = 72$: $\ 5x + 3x = 8x$ (five $x$'s and three $x$'s make eight $x$'s), $\ 8x = 72$, $\ x = 9$.
\end{example}`,
      steps: [
        {
          say: r`Now the mystery number problem. Let's call the number x: three x plus fourteen equals fifty. Which operation is done last? Adding! So three x is the unknown addend: fifty minus fourteen is thirty-six. Then x is an unknown factor: thirty-six divided by three is twelve.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3x + 14 = 50$`, color: BLUE },
            { type: 'write', text: r`$3x = 50 - 14$` },
            { type: 'write', text: r`$3x = 36$` },
            { type: 'write', text: r`$x = 36 \div 3 = 12$`, color: GREEN },
            { type: 'write', text: r`Check: $3\cdot 12 + 14 = 50$ ✓` },
          ],
        },
        {
          say: r`An equation with a bracket: the bracket times four equals forty-eight. Treat the bracket as one unknown factor: forty-eight divided by four is twelve. Then x minus five equals twelve, so x is seventeen. Like terms are easy too: five x plus three x is eight x.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(x - 5)\cdot 4 = 48$`, color: BLUE },
            { type: 'write', text: r`$x - 5 = 48 \div 4 = 12$` },
            { type: 'write', text: r`$x = 12 + 5 = 17$`, color: GREEN },
            {
              type: 'write',
              text: r`$5x + 3x = 72 \Rightarrow 8x = 72 \Rightarrow x = 9$`,
              color: GREEN,
            },
            { type: 'write', text: 'Start from the outer operation!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Your turn. Four x minus seven equals thirty-three. First work out which operation is on the outside, then solve it step by step.`,
          board: [{ type: 'write', text: r`$4x - 7 = 33$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`Solve the equation $4x - 7 = 33$.`,
            choices: ['$10$', '$6.5$', '$160$', '$26$'],
            answerIndex: 0,
            explanation: r`$4x$ is the minuend: $4x = 33 + 7 = 40$, $\ x = 40 \div 4 = 10$. Check: $40 - 7 = 33$ ✓.`,
          },
        },
      ],
    },
    /* 5. discover */
    {
      materialLatex: r`Two cars set off towards each other from $360$ km apart ($70$ and $50$ km/h). Every hour the first travels $70$ km and the second $50$ km, so the distance between them shrinks by $70 + 50 = 120$ km each hour:
\begin{center}
\begin{tabular}{cc}
time & distance between them \\
$0$ hours & $360$ km \\
$1$ hour & $240$ km \\
$2$ hours & $120$ km \\
$3$ hours & $0$ km
\end{tabular}
\end{center}
$v_1 + v_2$ is the \textbf{closing speed}. Meeting time: $t = s \div (v_1 + v_2) = 360 \div 120 = 3$ hours.`,
      steps: [
        {
          say: r`Now let's watch the cars. One sets off from city A, the other from city B, towards each other. In one hour the first travels seventy kilometres and the second fifty. Look: by how much did the distance between them shrink in one hour?`,
          board: [
            { type: 'newPage' },
            ...road(0),
            { type: 'line', from: [-7, -1], to: [-4.67, -1], color: BLUE },
            { type: 'line', from: [5.33, -1], to: [7, -1], color: RED },
            { type: 'point', at: [-5.8, -1.8], label: '70' },
            { type: 'point', at: [6.2, -1.8], label: '50' },
            { type: 'write', text: '360 km — after 1 hour?' },
          ],
        },
        {
          say: r`Seventy plus fifty — by one hundred twenty kilometres! They get that much closer every hour: three hundred sixty, then two hundred forty, one hundred twenty and zero. They met after three hours. So we divide the distance by the sum of the speeds.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Each hour: $70 + 50 = 120$ km`, color: BLUE },
            { type: 'write', text: '360 → 240 → 120 → 0' },
            { type: 'formula', latex: r`t = s \div (v_1 + v_2) = 360 \div 120 = 3` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`This sum of the speeds is called the closing speed. What if the cars move away from each other? Then the distance grows by exactly the same amount every hour — the sum of the speeds. We'll write that down in the next part.`,
          board: [
            { type: 'write', text: r`$v_1 + v_2$ — the closing speed`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 6. motion (method) */
    {
      materialLatex: r`\begin{rule}[types of motion]
\begin{enumerate}
\item \textbf{Towards each other:} the distance shrinks by $v_1 + v_2$ every hour, $t = s \div (v_1 + v_2)$.
\item \textbf{In opposite directions (moving apart):} the distance grows by $v_1 + v_2$ every hour.
\item \textbf{In the same direction, catching up:} if the one behind is faster, the distance shrinks by $v_2 - v_1$ every hour.
\item \textbf{On a river:} downstream $v + u$, upstream $v - u$ ($u$ is the speed of the current).
\end{enumerate}
\end{rule}
\begin{example}
Two cars leave the same place in opposite directions at $60$ and $40$ km/h. After $2$ hours the distance between them is $(60 + 40)\cdot 2 = 200$ km.
\end{example}`,
      steps: [
        {
          say: r`Let's write down the four types of motion. If they move towards each other or away from each other, the speeds are added. For example, cars leaving the same place in opposite directions at sixty and forty are two hundred kilometres apart after two hours.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Towards or apart: $v_1 + v_2$`, color: BLUE },
            { type: 'write', text: r`$(60 + 40)\cdot 2 = 200$ km` },
          ],
        },
        {
          say: r`Catching up is different: both are going the same way, and the one behind is faster. Every hour it gets closer only by the difference of the speeds. On a river, going downstream the current helps — we add; going upstream it holds you back — we subtract.`,
          board: [
            { type: 'write', text: r`Catching up: $v_2 - v_1$`, color: BLUE },
            { type: 'write', text: r`River: downstream $v + u$, upstream $v - u$`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's try it. A lorry is forty kilometres ahead of a car, and both are going the same way. The lorry travels at sixty, the car at eighty. After how many hours will the car catch up with it?`,
          board: [{ type: 'write', text: '40 km ahead: 60 and 80 km/h', color: RED }],
          check: {
            question:
              'A lorry ($60$ km/h) is $40$ km ahead of a car ($80$ km/h), and they are going the same way. After how many hours does the car catch up?',
            choices: ['$2$ hours', r`$\frac{2}{7}$ hour`, '$40$ hours', '$1$ hour'],
            answerIndex: 0,
            explanation: r`The closing speed is $80 - 60 = 20$ km/h: $t = 40 \div 20 = 2$ hours.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Solve the equation $156 - x = 89$.
\end{example}
\begin{solution}
$x$ is the subtrahend: $x = 156 - 89 = 67$. Check: $156 - 67 = 89$ ✓.
\end{solution}
\begin{example}
A mystery number was multiplied by $4$, then $15$ was subtracted, giving $45$. What was the number?
\end{example}
\begin{solution}
$4x - 15 = 45$, $\ 4x = 60$, $\ x = 15$.
\end{solution}
\begin{example}
Two villages are $54$ km apart. Two cyclists set off from them towards each other at $10$ and $8$ km/h. When will they meet?
\end{example}
\begin{solution}
$t = 54 \div (10 + 8) = 54 \div 18 = 3$ hours.
\end{solution}
\begin{example}[catching up]
A walker set off at $5$ km/h. $2$ hours later a cyclist set off after him at $15$ km/h. How long will it take the cyclist to catch up with the walker?
\end{example}
\begin{solution}
In $2$ hours the walker has gone $5\cdot 2 = 10$ km. The closing speed is $15 - 5 = 10$ km/h. $t = 10 \div 10 = 1$ hour.
\end{solution}
\begin{example}[river]
A boat's speed in still water is $15$ km/h, and the river current is $3$ km/h. The boat sailed downstream for $2$ hours. How far did it travel, and how long will the return trip take?
\end{example}
\begin{solution}
Downstream: $(15 + 3)\cdot 2 = 36$ km. Back (upstream): $36 \div (15 - 3) = 36 \div 12 = 3$ hours.
\end{solution}
\begin{example}[exam level]
Two cars set off towards each other from cities $420$ km apart and met after $3$ hours. One is $10$ km/h faster than the other. Find the speeds of the cars.
\end{example}
\begin{solution}
Closing speed: $420 \div 3 = 140$ km/h. Let the slower speed be $x$: $x + (x + 10) = 140$, $\ 2x = 130$, $\ x = 65$. The speeds are $65$ and $75$ km/h. Check: $3\cdot 65 + 3\cdot 75 = 195 + 225 = 420$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`A staircase of examples. The first: one hundred fifty-six minus x leaves eighty-nine. x is the subtrahend, so we subtract the difference from the minuend: sixty-seven. The second: a number times four, minus fifteen, gives forty-five — we write an equation.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $156 - x = 89$`, color: BLUE },
            { type: 'write', text: r`$x = 156 - 89 = 67$`, color: GREEN },
            { type: 'write', text: r`2) $4x - 15 = 45$`, color: BLUE },
            { type: 'write', text: r`$4x = 60$, $\ x = 15$`, color: GREEN },
          ],
        },
        {
          say: r`The third: the villages are fifty-four kilometres apart, and the cyclists ride towards each other at ten and eight. Every hour they get eighteen kilometres closer. Fifty-four divided by eighteen is three hours.`,
          board: [
            { type: 'write', text: r`3) $t = 54 \div (10 + 8) = 54 \div 18 = 3$ h`, color: GREEN },
          ],
          check: {
            question:
              'Two walkers $20$ km apart set off towards each other at $4$ and $6$ km/h. After how many hours do they meet?',
            choices: ['$2$ hours', '$10$ hours', '$5$ hours', '$200$ hours'],
            answerIndex: 0,
            explanation: r`$t = 20 \div (4 + 6) = 20 \div 10 = 2$ hours.`,
          },
        },
        {
          say: r`The fourth is catching up. The walker set off two hours earlier at five kilometres an hour — so when the cyclist sets off, he is ten kilometres ahead. Every hour the cyclist gets fifteen minus five — ten kilometres closer. He catches up in one hour!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) Ahead by: $5\cdot 2 = 10$ km`, color: BLUE },
            { type: 'write', text: r`$v_2 - v_1 = 15 - 5 = 10$ km/h` },
            { type: 'write', text: r`$t = 10 \div 10 = 1$ hour`, color: GREEN },
          ],
        },
        {
          say: r`The fifth is the river. The boat's speed is fifteen, the current three. Downstream at eighteen for two hours — thirty-six kilometres. On the way back it goes upstream: fifteen minus three, twelve. Thirty-six divided by twelve is three hours. Look, the return trip takes longer!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $v = 15$, $u = 3$ km/h`, color: BLUE },
            { type: 'write', text: r`Downstream: $(15 + 3)\cdot 2 = 36$ km` },
            { type: 'write', text: r`Back: $36 \div (15 - 3) = 3$ hours`, color: GREEN },
          ],
        },
        {
          say: r`And now exam level. The distance is four hundred twenty and they met after three hours — so the closing speed is one hundred forty. If we call the slower speed x, the faster one is x plus ten. The equation: x plus x plus ten equals one hundred forty.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '6) 420 km, 3 hours, one is 10 km/h faster', color: BLUE },
            { type: 'write', text: r`$v_1 + v_2 = 420 \div 3 = 140$` },
            { type: 'write', text: r`$x + (x + 10) = 140$` },
          ],
        },
        {
          say: r`Let's solve it: two x plus ten equals one hundred forty, two x is one hundred thirty, x is sixty-five. The speeds are sixty-five and seventy-five. Check: one hundred ninety-five plus two hundred twenty-five is four hundred twenty. Correct!`,
          board: [
            { type: 'write', text: r`$2x + 10 = 140$` },
            { type: 'write', text: r`$2x = 130$, $\ x = 65$` },
            { type: 'write', text: '65 and 75 km/h', color: GREEN },
            { type: 'write', text: r`$3\cdot 65 + 3\cdot 75 = 195 + 225 = 420$ ✓` },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`The sum of two numbers is $50$, and one is $8$ more than the other. What is the smaller number?`,
            choices: ['$21$', '$25$', '$29$', '$42$'],
            answerIndex: 0,
            explanation: r`$x + (x + 8) = 50$, $\ 2x = 42$, $\ x = 21$; the larger number is $29$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Writing $x = 20 - 8 = 12$ for $x - 8 = 20$ is \emph{wrong}. $x$ is the minuend, found by adding the subtrahend to the difference: $x = 28$. Checking shows the mistake straight away: $12 - 8 = 4 \ne 20$.
\end{remark}
\begin{remark}[Mistake 2]
Adding the speeds when catching up. If both go the same way, the closing speed is $v_2 - v_1$.
\end{remark}
\begin{remark}[Mistake 3]
Mixing units: travelling for $30$ min at $60$ km/h is \emph{not} $60\cdot 30 = 1800$ km. $30$ min $= \frac{1}{2}$ hour, so $s = 60 \div 2 = 30$ km.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: if x minus eight equals twenty, finding x as twenty minus eight. Let's check: twelve minus eight is four, not twenty! x is the minuend, so we add.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x - 8 = 20$, $\ x = 12$ ✗`, color: RED },
            { type: 'write', text: r`$x = 20 + 8 = 28$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second: adding the speeds when catching up — when they go the same way, we subtract. The third: mixing units. If the speed is per hour and the time is in minutes, first change the time into hours.`,
          board: [
            { type: 'write', text: r`Catching up: $v_1 + v_2$ ✗ $\ v_2 - v_1$ ✓`, color: RED },
            { type: 'write', text: r`$60$ km/h, $30$ min: $60\cdot 30$ ✗`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check. A bus travelled at sixty kilometres an hour for thirty minutes. How far did it go? Pay attention to the units.`,
          board: [],
          check: {
            question: r`A bus travelled at $60$ km/h for $30$ minutes. How far did it go?`,
            choices: ['$30$ km', '$1800$ km', '$90$ km', '$2$ km'],
            answerIndex: 0,
            explanation: r`$30$ min $= \frac{1}{2}$ hour, $s = 60\cdot \frac{1}{2} = 30$ km.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item An equation is an equality with a letter; its solution is the number that makes it true. An unknown term is found from the links between operations.
\item Solve a multi-step equation starting from the outer operation; $5x + 3x = 8x$; always check the answer.
\item Towards each other: $t = s \div (v_1 + v_2)$; moving apart: the distance grows by $v_1 + v_2$; catching up: $v_2 - v_1$.
\item River: downstream $v + u$, upstream $v - u$.
\end{itemize}
\textbf{Coming next:} equations with fractions, solving problems with equations (Grade 6).`,
      steps: [
        {
          say: r`Let's sum up. Solving an equation means finding its solution. We find an unknown term using the links between operations, start a multi-step equation from the outer operation, and always check.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$3x + 14 = 50 \Rightarrow 3x = 36 \Rightarrow x = 12$` },
            { type: 'write', text: 'Start from the outer operation, then check' },
          ],
        },
        {
          say: r`In motion: towards each other or apart, the speeds are added; when catching up, they are subtracted; on a river, the current is added or subtracted. Now go and do your homework — good luck!`,
          board: [
            { type: 'formula', latex: r`t = s \div (v_1 + v_2) \qquad t = s \div (v_2 - v_1)` },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
