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
/** a magnified ruler 0..2 cm: 1 mm = 0.6 grid units */
const ruler: A[] = [
  rect(-6.5, -1, 6.5, 1.2),
  ...range(0, 21).map(
    (k): A => ({
      type: 'line',
      from: [-6 + 0.6 * k, 1.2],
      to: [-6 + 0.6 * k, k % 10 === 0 ? 0 : k % 5 === 0 ? 0.4 : 0.6],
    }),
  ),
  { type: 'point', at: [-6, -2.8], label: '0' },
  { type: 'point', at: [0, -2.8], label: '1 cm' },
  { type: 'point', at: [6, -2.8], label: '2 cm' },
];
/** a balance scale: 1 kg on the left pan, 500 g + 500 g on the right pan */
const scale: A[] = [
  {
    type: 'polygon',
    points: [
      [-1.5, -5],
      [1.5, -5],
      [0, -3.5],
    ],
  },
  { type: 'line', from: [0, -3.5], to: [0, 1.5] },
  { type: 'line', from: [-5, 1.5], to: [5, 1.5] },
  { type: 'line', from: [-5, 1.5], to: [-6.5, -1] },
  { type: 'line', from: [-5, 1.5], to: [-3.5, -1] },
  { type: 'line', from: [-7, -1], to: [-3, -1] },
  { type: 'line', from: [5, 1.5], to: [3.5, -1] },
  { type: 'line', from: [5, 1.5], to: [6.5, -1] },
  { type: 'line', from: [3, -1], to: [7, -1] },
  rect(-6, -1, -4, 0.4),
  { type: 'point', at: [-5.8, -2.6], label: '1 kg' },
  rect(3.4, -1, 4.8, 0),
  rect(5.2, -1, 6.6, 0),
  { type: 'point', at: [2.6, -2.6], label: '500 g × 2' },
];

/** Grade 3. Concept lesson: units of length, mass and capacity — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s3',
  conceptId: 'g3-units',
  locale: 'en',
  grade: 3,
  plan: {
    title: 'Units of Length, Mass and Capacity',
    objectives: [
      'Know the units of length (mm, cm, dm, m, km), mass (g, kg) and capacity (l)',
      'Say how the units are linked: 1 m = 100 cm, 1 kg = 1000 g, 1 km = 1000 m',
      'Multiply when changing from a bigger unit to a smaller one, divide when changing from a smaller unit to a bigger one',
      'Change amounts given in different units to the same unit to compare and add them',
      'Choose a suitable unit for an object',
    ],
    prerequisites: [
      'Measuring with a ruler, 1 dm = 10 cm',
      'Multiplying and dividing by 10, 100, 1000',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: centimetres and decimetres',
        goal: 'Review the ruler and the link 1 dm = 10 cm',
        keyPoints: ['1 dm = 10 cm', 'A square in an exercise book — 5 mm'],
        exampleIdeas: ['1 dm = ? cm'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'An argument at the market',
        goal: 'Show the problem of comparing amounts in different units',
        keyPoints: ['2 kg and 1500 g — which is heavier?', '1500 > 2, but…'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'The staircase of units',
        goal: 'See millimetres on a ruler, build a metre and a kilogram from smaller units',
        keyPoints: ['1 cm = 10 mm', '1 m = 10 dm = 100 cm', '1 kg = 500 g + 500 g = 1000 g'],
        exampleIdeas: ['1 m = 100 cm'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'The table and the rule for changing units',
        goal: 'The table of units and why we multiply when going from a bigger unit to a smaller one',
        keyPoints: [
          '1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm',
          '1 kg = 1000 g; 1 l',
          'Bigger → smaller: multiply; smaller → bigger: divide',
          '3 m 25 cm = 325 cm',
        ],
        exampleIdeas: ['4 kg = 4000 g'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Comparing, adding, subtracting',
        goal: 'First change to the same unit, then do the calculation',
        keyPoints: [
          '2 kg = 2000 g > 1500 g',
          '1 kg − 300 g = 700 g',
          '2 m 40 cm + 1 m 70 cm = 4 m 10 cm',
        ],
        exampleIdeas: ['1 m − 35 cm = 65 cm'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Choosing a unit → km and m → flour → a teapot → pieces of ribbon',
        keyPoints: [
          'The length of a pencil',
          '3 km and 2900 m',
          '2 × 250 g from 1 kg',
          '6 l, a 2 l teapot',
          '2 m of ribbon, 25 cm',
        ],
        exampleIdeas: ['cm', '3 km', '500 g', '3 times', '8 pieces'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'The wrong multiplier, comparing without units, changing a two-unit amount wrongly',
        keyPoints: ['1 m = 10 cm ✗', '1500 g > 2 kg ✗', '2 m 5 cm = 25 cm ✗'],
        exampleIdeas: ['Choose the correct statement'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the table and the rule together',
        keyPoints: ['The table', 'Bigger → smaller: multiply', 'The same unit first'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`We measure the length of a line segment in centimetres with a ruler. $10$ centimetres make $1$ \textbf{decimetre}: $\ 1 \text{ dm} = 10 \text{ cm}$. One square in an exercise book has sides of half a centimetre.`,
      steps: [
        {
          say: r`Hello, my friend! Today we're going to make friends with units of measurement. First let's remember: the gap between the big lines on a ruler is one centimetre. Ten centimetres together make one decimetre. The width of your hand is about one decimetre.`,
          board: [
            { type: 'write', text: r`$1 \text{ dm} = 10 \text{ cm}$`, color: GREEN },
            rect(-7, -1, 7, 1),
            ...range(0, 11).map(
              (k): A => ({ type: 'line', from: [-6.5 + 1.3 * k, 1], to: [-6.5 + 1.3 * k, 0.2] }),
            ),
            { type: 'point', at: [-6.5, -2.6], label: '0' },
            { type: 'point', at: [6.5, -2.6], label: '10 cm = 1 dm' },
          ],
        },
        {
          say: r`We measure length, but in everyday life we measure other things too: how heavy a melon is — that's mass; how much water a bucket holds — that's capacity. Each one has its own units. Today we'll put them all in order.`,
          board: [
            { type: 'write', text: 'Length: mm, cm, dm, m, km', color: BLUE },
            { type: 'write', text: 'Mass: g, kg', color: BLUE },
            { type: 'write', text: 'Capacity: l (litre)', color: BLUE },
          ],
        },
        {
          say: r`Let's remember: how many centimetres are there in one decimetre?`,
          board: [{ type: 'write', text: r`$1 \text{ dm} = \ ? \text{ cm}$`, color: RED }],
          check: {
            question: 'How many centimetres are there in one decimetre?',
            choices: ['$10$', '$100$', '$1$', '$1000$'],
            answerIndex: 0,
            explanation: r`$1 \text{ dm} = 10 \text{ cm}$. ($100$ cm is $1$ metre; $1000$ is the number of metres in $1$ km or of grams in $1$ kg.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
At the market, Sardor bought $2$ kg of apples, and Dilnoza bought $1500$ g of apples. Dilnoza said: “My number is bigger, so I have more!” Is she right?
\end{example}
Before comparing numbers, we must check that they are in \emph{the same unit}.`,
      steps: [
        {
          say: r`There was an argument at the market. Sardor bought two kilograms of apples, and Dilnoza bought one thousand five hundred grams. Dilnoza said: “One thousand five hundred is more than two, so my apples are heavier!” What do you think?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Sardor: $2$ kg, $\quad$ Dilnoza: $1500$ g`, color: BLUE },
            { type: 'write', text: r`$1500 > 2$ — so Dilnoza has more?`, color: RED },
          ],
        },
        {
          say: r`Kilograms and grams are different “measuring sticks”. It's like comparing “two sacks” with “one thousand five hundred pieces”. First we have to change both into the same unit. Today we'll learn how to do that — and then we'll settle the argument.`,
          board: [
            { type: 'write', text: 'The same unit first!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\begin{itemize}
\item On a ruler, each centimetre is split into $10$ tiny parts — \textbf{millimetres}: $1 \text{ cm} = 10 \text{ mm}$.
\item A metre tape has $10$ decimetres or $100$ centimetres: $1 \text{ m} = 10 \text{ dm} = 100 \text{ cm}$.
\item On a balance, a $1$ kg weight is balanced by two $500$ g weights: $1 \text{ kg} = 1000 \text{ g}$.
\end{itemize}`,
      steps: [
        {
          say: r`Let's look at a ruler through a magnifying glass. Each centimetre is split into ten tiny parts. One of these parts is a millimetre — our smallest unit. An ant is a few millimetres long. There are ten millimetres in one centimetre.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1 \text{ cm} = 10 \text{ mm}$`, color: GREEN },
            ...ruler,
          ],
        },
        {
          say: r`Now the big units. A metre is about one big step. A metre tape has ten decimetres, that is, a hundred centimetres. Mass works the same way: on one pan of the balance there's a one-kilogram weight, and on the other there are two five-hundred-gram weights — and the balance is level! So one kilogram is a thousand grams.`,
          board: [
            { type: 'write', text: r`$1 \text{ m} = 10 \text{ dm} = 100 \text{ cm}$`, color: BLUE },
            {
              type: 'write',
              text: r`$1 \text{ kg} = 500 \text{ g} + 500 \text{ g} = 1000 \text{ g}$`,
              color: GREEN,
            },
            ...scale,
          ],
        },
        {
          say: r`Now you: how many centimetres are there in one metre? One metre has ten decimetres, and each one has ten centimetres.`,
          board: [{ type: 'write', text: r`$1 \text{ m} = \ ? \text{ cm}$`, color: RED }],
          check: {
            question: 'How many centimetres are there in one metre?',
            choices: ['$100$', '$10$', '$1000$', '$110$'],
            answerIndex: 0,
            explanation: r`$1 \text{ m} = 10 \text{ dm}$, and each dm has $10$ cm: $10 \times 10 = 100$ cm. ($10$ is the number of decimetres in a metre; $1000$ — the millimetres in a metre; $110 = 100 + 10$.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{center}
\begin{tabular}{ll}
Length: & $1 \text{ km} = 1000 \text{ m}$, $\ 1 \text{ m} = 10 \text{ dm} = 100 \text{ cm}$, $\ 1 \text{ dm} = 10 \text{ cm}$, $\ 1 \text{ cm} = 10 \text{ mm}$ \\
Mass: & $1 \text{ kg} = 1000 \text{ g}$ \\
Capacity: & $1$ litre ($1$ l) — a big carton of milk
\end{tabular}
\end{center}
\begin{rule}
When we change from a bigger unit to a smaller one, we \textbf{multiply}: $\ 4 \text{ kg} = 4 \times 1000 = 4000 \text{ g}$. When we change from a smaller unit to a bigger one, we \textbf{divide}: $\ 300 \text{ cm} = 300 \div 100 = 3 \text{ m}$.
\end{rule}
\textbf{Why do we multiply?} A small unit “fits” into an amount many times: $100$ centimetres fit into $1$ metre, and $4 \times 100 = 400$ fit into $4$ metres.

Two-unit amounts: $\ 3 \text{ m } 25 \text{ cm} = 300 \text{ cm} + 25 \text{ cm} = 325 \text{ cm}$.`,
      steps: [
        {
          say: r`Now let's put everything into one table. Length: one kilometre is a thousand metres, one metre is a hundred centimetres, one decimetre is ten centimetres, one centimetre is ten millimetres. Mass: one kilogram is a thousand grams. Capacity: a litre — like a big carton of milk.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1 \text{ km} = 1000 \text{ m}$`, color: BLUE },
            { type: 'write', text: r`$1 \text{ m} = 10 \text{ dm} = 100 \text{ cm}$`, color: BLUE },
            {
              type: 'write',
              text: r`$1 \text{ dm} = 10 \text{ cm}$, $\ 1 \text{ cm} = 10 \text{ mm}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$1 \text{ kg} = 1000 \text{ g}$`, color: GREEN },
            { type: 'write', text: r`Capacity: $1$ l (litre)`, color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The rule. When we change from a bigger unit to a smaller one, we multiply. Four kilograms is four times a thousand — four thousand grams. Why do we multiply? A small unit fits into a big one many times: a hundred centimetres fit into one metre, and four hundred into four metres. The other way round: when we change from a smaller unit to a bigger one, we divide: three hundred centimetres is three metres.`,
          board: [
            { type: 'write', text: 'Bigger → smaller: multiply', color: RED },
            { type: 'write', text: r`$4 \text{ kg} = 4 \times 1000 = 4000 \text{ g}$` },
            { type: 'write', text: 'Smaller → bigger: divide', color: RED },
            { type: 'write', text: r`$300 \text{ cm} = 300 \div 100 = 3 \text{ m}$` },
          ],
        },
        {
          say: r`Sometimes an amount is written with two units: three metres twenty-five centimetres. We change it into one unit: three metres is three hundred centimetres, and twenty-five more makes three hundred and twenty-five centimetres. Your height can be written like this too: one metre thirty centimetres is one hundred and thirty centimetres.`,
          board: [
            {
              type: 'write',
              text: r`$3 \text{ m } 25 \text{ cm} = 300 + 25 = 325 \text{ cm}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$1 \text{ m } 30 \text{ cm} = 130 \text{ cm}$` },
          ],
        },
        {
          say: r`Let's check. A watermelon has a mass of four kilograms. How many grams is that?`,
          board: [{ type: 'write', text: r`$4 \text{ kg} = \ ? \text{ g}$`, color: RED }],
          check: {
            question: r`How many grams is $4$ kg?`,
            choices: ['$4000$ g', '$400$ g', '$40$ g', '$1004$ g'],
            answerIndex: 0,
            explanation: r`$1 \text{ kg} = 1000 \text{ g}$; from a bigger unit to a smaller one we multiply: $4 \times 1000 = 4000$ g. ($400$ and $40$ — the wrong multiplier; $1004 = 1000 + 4$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}
Before comparing, adding or subtracting, we change the amounts to \textbf{the same unit}.
\end{rule}
\begin{itemize}
\item $2 \text{ kg}$ and $1500 \text{ g}$: $\ 2 \text{ kg} = 2000 \text{ g} > 1500 \text{ g}$. Sardor's apples are heavier.
\item $1 \text{ kg} - 300 \text{ g} = 1000 \text{ g} - 300 \text{ g} = 700 \text{ g}$.
\item $2 \text{ m } 40 \text{ cm} + 1 \text{ m } 70 \text{ cm} = 3 \text{ m } 110 \text{ cm} = 4 \text{ m } 10 \text{ cm}$ (because $110 \text{ cm} = 1 \text{ m } 10 \text{ cm}$).
\end{itemize}`,
      steps: [
        {
          say: r`Now let's settle the argument at the market. Two kilograms is two thousand grams. Two thousand is more than one thousand five hundred. So Sardor's apples are heavier! Dilnoza compared the numbers correctly, but she forgot about the units.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2 \text{ kg} = 2000 \text{ g}$`, color: BLUE },
            { type: 'write', text: r`$2000 \text{ g} > 1500 \text{ g}$`, color: GREEN },
            { type: 'write', text: 'Sardor’s are heavier!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`It's the same when we add and subtract. From one kilogram, three hundred grams were used: a thousand grams minus three hundred — seven hundred grams are left. Two metres forty centimetres plus one metre seventy centimetres: the metres make three, the centimetres make a hundred and ten. A hundred and ten centimetres is one metre ten centimetres. Altogether — four metres ten centimetres.`,
          board: [
            { type: 'write', text: r`$1 \text{ kg} - 300 \text{ g} = 1000 - 300 = 700 \text{ g}$` },
            {
              type: 'write',
              text: r`$2 \text{ m } 40 \text{ cm} + 1 \text{ m } 70 \text{ cm} = 3 \text{ m } 110 \text{ cm}$`,
            },
            { type: 'write', text: r`$= 4 \text{ m } 10 \text{ cm}$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you: thirty-five centimetres were cut off a one-metre ribbon. How much ribbon is left? First change the metre into centimetres.`,
          board: [{ type: 'write', text: r`$1 \text{ m} - 35 \text{ cm} = \ ?$`, color: RED }],
          check: {
            question: r`What is $1 \text{ m} - 35 \text{ cm}$?`,
            choices: ['$65$ cm', '$75$ cm', '$135$ cm', '$965$ cm'],
            answerIndex: 0,
            explanation: r`$1 \text{ m} = 100 \text{ cm}$: $100 - 35 = 65$ cm. ($75$ — a slip in the calculation, $75 + 35 = 110$; $135 = 100 + 35$ — the numbers were added; $965 = 1000 - 35$ — a metre was taken as $1000$ cm.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
A pencil is about $15 \ \dots$ long. Which unit fits?
\end{example}
\begin{solution}
$15$ cm. ($15$ mm is too small, $15$ m is longer than a classroom.)
\end{solution}
\begin{example}
Which distance is longer: $3$ km or $2900$ m?
\end{example}
\begin{solution}
$3 \text{ km} = 3000 \text{ m} > 2900 \text{ m}$.
\end{solution}
\begin{example}
A bag had $1$ kg of flour in it. Mum took out $250$ g of flour twice. How much flour is left?
\end{example}
\begin{solution}
$250 + 250 = 500$ g; $\ 1000 - 500 = 500$ g.
\end{solution}
\begin{example}
A teapot holds $2$ l of water. A bucket has $6$ l of water in it. How many times can we fill the teapot?
\end{example}
\begin{solution}
$6 \div 2 = 3$ times.
\end{solution}
\begin{example}
Pieces $25$ cm long were cut from $2$ m of ribbon. How many pieces were there?
\end{example}
\begin{solution}
$2 \text{ m} = 200 \text{ cm}$. There are $4$ pieces in $1$ m ($4 \times 25 = 100$), and $8$ in $2$ m: $200 \div 25 = 8$.
\end{solution}`,
      steps: [
        {
          say: r`Now some examples. The first one: a pencil is about fifteen… what? Millimetres, centimetres, metres or kilometres? Picture the pencil in your hand.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) A pencil is $\approx 15 \ \dots$ long`, color: BLUE },
          ],
          check: {
            question: 'A pencil is about:',
            choices: ['$15$ cm', '$15$ mm', '$15$ m', '$15$ km'],
            answerIndex: 0,
            explanation: r`A pencil is a bit longer than your hand — about $15$ cm. $15$ mm is a little bigger than a fingernail; $15$ m is longer than a classroom; $15$ km is a journey across a city.`,
          },
        },
        {
          say: r`The second one: there are two roads to school. The first is three kilometres, and the second is two thousand nine hundred metres. Which one is longer?`,
          board: [{ type: 'write', text: r`2) $3$ km or $2900$ m?`, color: BLUE }],
          check: {
            question: 'Which road is longer?',
            choices: [r`$3$ km`, r`$2900$ m`, 'They are equal', 'We can’t compare them'],
            answerIndex: 0,
            explanation: r`$3 \text{ km} = 3000 \text{ m} > 2900 \text{ m}$, the difference is $100$ m. (Thinking $2900 > 3$ means forgetting the units.)`,
          },
        },
        {
          say: r`The third one: a bag had one kilogram of flour in it. Mum took out two hundred and fifty grams of flour twice to make pastries. How much flour is left in the bag?`,
          board: [{ type: 'write', text: r`3) $1$ kg, $250$ g taken out twice`, color: BLUE }],
          check: {
            question: 'How much flour is left in the bag?',
            choices: ['$500$ g', '$750$ g', '$998$ g', '$1500$ g'],
            answerIndex: 0,
            explanation: r`$250 \times 2 = 500$ g was taken out; $1 \text{ kg} = 1000 \text{ g}$, $\ 1000 - 500 = 500$ g. ($750$ — only taken out once; $998 = 1000 - 2$; $1500$ — the numbers were added.)`,
          },
        },
        {
          say: r`The fourth one: a teapot holds two litres of water. A bucket has six litres of water in it. How many times can we fill the teapot?`,
          board: [
            { type: 'write', text: r`4) Bucket $6$ l, teapot $2$ l`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, 2],
                [-2, 2],
                [-2.6, -3],
                [-5.4, -3],
              ],
            },
            { type: 'point', at: [-4.6, -4.4], label: '6 l' },
            { type: 'circle', center: [3, -1], r: 2 },
            { type: 'line', from: [5, -0.5], to: [6.5, 0.8] },
            { type: 'point', at: [2.4, -4.4], label: '2 l' },
          ],
          check: {
            question: 'How many times can we fill the teapot?',
            choices: ['$3$', '$12$', '$4$', '$8$'],
            answerIndex: 0,
            explanation: r`$6 \div 2 = 3$ times. ($12 = 6 \times 2$; $4 = 6 - 2$; $8 = 6 + 2$.)`,
          },
        },
        {
          say: r`And the hardest one. Pieces twenty-five centimetres long were cut from two metres of ribbon. How many pieces were there? A hint: how many twenty-five centimetres are there in one metre?`,
          board: [
            { type: 'write', text: r`5) $2$ m of ribbon, pieces of $25$ cm`, color: BLUE },
            { type: 'write', text: r`$1 \text{ m} = 100 \text{ cm} = 4 \times 25 \text{ cm}$` },
          ],
          check: {
            question: 'How many pieces were there?',
            choices: ['$8$', '$4$', '$50$', '$175$'],
            answerIndex: 0,
            explanation: r`$2 \text{ m} = 200 \text{ cm}$, $\ 200 \div 25 = 8$ ($4$ in each metre). ($4$ — the pieces in one metre; $50 = 2 \times 25$; $175 = 200 - 25$ — that's the ribbon left after cutting one piece, not the number of pieces.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
The wrong multiplier: “$1 \text{ m} = 10 \text{ cm}$” is \emph{wrong}. $1 \text{ m} = 10 \text{ dm} = 100 \text{ cm}$. Learn the table well!
\end{remark}
\begin{remark}[Mistake 2]
Comparing without looking at the units: “$1500 \text{ g} > 2 \text{ kg}$, because $1500 > 2$” is \emph{wrong}. $2 \text{ kg} = 2000 \text{ g}$.
\end{remark}
\begin{remark}[Mistake 3]
Changing a two-unit amount wrongly: “$2 \text{ m } 5 \text{ cm} = 25 \text{ cm}$” is \emph{wrong}. $2 \text{ m} = 200 \text{ cm}$: $\ 200 + 5 = 205 \text{ cm}$.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first: thinking one metre is ten centimetres. No — one metre has ten decimetres, that is, a hundred centimetres! The second: comparing without looking at the units: one thousand five hundred grams is not more than two kilograms — it's less. Always change to the same unit first.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$1 \text{ m} = 10 \text{ cm}$ ✗ $\quad 1 \text{ m} = 100 \text{ cm}$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`$1500 \text{ g} > 2 \text{ kg}$ ✗`, color: RED },
            { type: 'write', text: r`$1500 \text{ g} < 2000 \text{ g}$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake: putting the digits side by side in a two-unit amount — saying two metres five centimetres is twenty-five centimetres. Two metres is two hundred centimetres! Two hundred plus five is two hundred and five centimetres. Nobody is only twenty-five centimetres tall!`,
          board: [
            { type: 'write', text: r`$2 \text{ m } 5 \text{ cm} = 25 \text{ cm}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$2 \text{ m } 5 \text{ cm} = 200 + 5 = 205 \text{ cm}$ ✓`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`You be the judge. Which of these four statements is correct? Remember the table and check each one.`,
          board: [{ type: 'write', text: 'Which statement is correct?', color: RED }],
          check: {
            question: 'Which statement is correct?',
            choices: [
              r`$3 \text{ m} = 30 \text{ cm}$`,
              r`$2 \text{ m } 5 \text{ cm} = 25 \text{ cm}$`,
              r`$1500 \text{ g} < 2 \text{ kg}$`,
              r`$1 \text{ km} = 100 \text{ m}$`,
            ],
            answerIndex: 2,
            explanation: r`$2 \text{ kg} = 2000 \text{ g} > 1500 \text{ g}$ ✓. The others are wrong: $3 \text{ m} = 300 \text{ cm}$; $\ 2 \text{ m } 5 \text{ cm} = 205 \text{ cm}$; $\ 1 \text{ km} = 1000 \text{ m}$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Length: $1 \text{ km} = 1000 \text{ m}$, $\ 1 \text{ m} = 100 \text{ cm}$, $\ 1 \text{ dm} = 10 \text{ cm}$, $\ 1 \text{ cm} = 10 \text{ mm}$.
\item Mass: $1 \text{ kg} = 1000 \text{ g}$. Capacity: the litre.
\item From a bigger unit to a smaller one — multiply; from a smaller unit to a bigger one — divide.
\item Before comparing and calculating — the same unit!
\end{itemize}
\textbf{Coming next:} changing units of time; movement problems (km, hours).`,
      steps: [
        {
          say: r`Let's sum up. Units of length: the millimetre, centimetre, decimetre, metre and kilometre. Mass: the gram and the kilogram. Capacity: the litre. From a bigger unit to a smaller one, we multiply; from a smaller unit to a bigger one, we divide. Before comparing and calculating, we change everything to the same unit.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'write',
              text: r`$1 \text{ km} = 1000 \text{ m}$, $\ 1 \text{ m} = 100 \text{ cm}$`,
            },
            {
              type: 'write',
              text: r`$1 \text{ cm} = 10 \text{ mm}$, $\ 1 \text{ kg} = 1000 \text{ g}$`,
            },
            { type: 'write', text: 'Bigger → smaller: multiply', color: RED },
            { type: 'write', text: 'The same unit first!', color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`At home, look at the labels on things in the kitchen: flour, sugar, milk — they say grams, kilograms or litres. Try changing them into other units. In the next lessons we'll work with time and distance. Well done!`,
          board: [{ type: 'write', text: 'Next: units of time, movement problems', color: GRAY }],
        },
      ],
    },
  ],
};
