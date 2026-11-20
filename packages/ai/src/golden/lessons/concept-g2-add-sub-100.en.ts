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
/** A ten rod: 10 unit cells (0.6 × 0.5) in a column, bottom-left corner at (x, y). */
const bar = (x: number, y: number): A[] => [
  rect(x, y, x + 0.6, y + 5),
  ...range(1, 10).map(
    (k): A => ({ type: 'line', from: [x, y + 0.5 * k], to: [x + 0.6, y + 0.5 * k] }),
  ),
];
const bars = (n: number, x: number, y: number): A[] => range(0, n).flatMap((i) => bar(x + i, y));
/** position of unit cube k (two columns) */
const cubeAt = (x: number, y: number, k: number): [number, number] => [
  x + (k % 2) * 0.8,
  y + Math.floor(k / 2) * 0.8,
];
const cubes = (n: number, x: number, y: number): A[] =>
  range(0, n).map((k) => {
    const [cx, cy] = cubeAt(x, y, k);
    return rect(cx, cy, cx + 0.6, cy + 0.6);
  });
/** red strokes: bars i < nb and cubes k < nc are taken away */
const takeAway = (nb: number, xb: number, nc: number, xc: number, y: number): A[] => [
  ...range(0, nb).map(
    (i): A => ({ type: 'line', from: [xb + i, y], to: [xb + i + 0.6, y + 5], color: RED }),
  ),
  ...range(0, nc).map((k): A => {
    const [cx, cy] = cubeAt(xc, y, k);
    return { type: 'line', from: [cx - 0.1, cy - 0.1], to: [cx + 0.7, cy + 0.7], color: RED };
  }),
];

/** Grade 2. Concept lesson: adding and subtracting within 100 with regrouping — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s1',
  conceptId: 'g2-add-sub-100',
  locale: 'en',
  grade: 2,
  plan: {
    title: 'Adding and Subtracting within 100 (with Regrouping)',
    objectives: [
      'Add and subtract two-digit numbers place by place',
      'When the ones go over 10, swap 10 ones for 1 ten: 38 + 25 = 63',
      'When there aren’t enough ones, break 1 ten into 10 ones: 52 − 27 = 25',
      'Write a calculation in columns and check the answer with the opposite operation',
      'Decide whether a word problem needs adding or subtracting',
    ],
    prerequisites: [
      'Adding and subtracting across ten within 20',
      'Place value: tens and ones',
      '10 ones = 1 ten',
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: adding ones and adding tens',
        goal: 'Review simple sums like 7 + 5 = 12 and 30 + 40 = 70',
        keyPoints: ['7 + 5 = 12', '30 + 40 = 70: 3 tens + 4 tens'],
        exampleIdeas: ['50 + 30'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Books and apple trees',
        goal: 'Show that with bigger numbers the ones “don’t fit”',
        keyPoints: ['38 storybooks and 25 poetry books', '52 trees, 27 are in blossom'],
        exampleIdeas: ['38 + 25', '52 − 27'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Adding with rods',
        goal: 'See that a new ten appears when the ones go over 10',
        keyPoints: ['3 + 2 = 5 tens, 8 + 5 = 13 ones', '13 ones = 1 ten 3 ones → 63'],
        exampleIdeas: ['46 + 27 = 73'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'The rule: place by place, with regrouping',
        goal: 'The rule for adding and subtracting; why regrouping doesn’t change the number',
        keyPoints: [
          'Ones with ones, tens with tens',
          '10 or more ones — 1 ten moves to the left',
          'Not enough ones — break 1 ten into 10 ones',
        ],
        exampleIdeas: ['52 − 27 = 25', '61 − 24 = 37'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Writing in columns and checking',
        goal: 'The column method, the mental method and checking with the opposite operation',
        keyPoints: [
          '38 + 25 in columns',
          '52 − 27 in columns',
          '38 + 20 + 5',
          'Check: 25 + 27 = 52',
        ],
        exampleIdeas: [],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Calculation → subtracting from zero → seedlings → book pages → missing number',
        keyPoints: ['47 + 36', '70 − 26', '29 + 56 seedlings', '93 − 47 pages', '□ − 28 = 35'],
        exampleIdeas: ['83', '44', '85', '46', '63'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Forgetting the ten, subtracting the wrong way round, putting digits in the wrong place',
        keyPoints: ['38 + 25 = 53 ✗', '52 − 27 = 35 ✗', '45 + 3 = 75 ✗'],
        exampleIdeas: ['64 − 18 = 46'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the rule together',
        keyPoints: ['Place by place', '10 ones ↔ 1 ten', 'Check'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Let's remember two things.
\begin{itemize}
\item Adding one-digit numbers across ten: $7 + 5 = 7 + 3 + 2 = 12$.
\item Adding tens works just like adding ones: $30 + 40 = 70$, because $3$ tens $+ 4$ tens $= 7$ tens.
\end{itemize}`,
      steps: [
        {
          say: r`Hello, my friend! First, let's remember our last lesson. What is seven plus five? Seven needs three to make ten, so we split five into three and two: ten and two make twelve. We'll really need this today.`,
          board: [
            { type: 'write', text: 'Let’s remember', color: BLUE },
            { type: 'write', text: r`$7 + 5 = 7 + 3 + 2 = 12$` },
          ],
        },
        {
          say: r`Now tens. Thirty plus forty. Thirty is three rods, and forty is four rods. Altogether that's seven rods — seventy. We add rods just like cubes: three plus four is seven, only these are tens.`,
          board: [
            { type: 'write', text: r`$30 + 40 = 70$`, color: GREEN },
            { type: 'write', text: r`$3$ tens $+ \ 4$ tens $= 7$ tens` },
            ...bars(3, -6, -3),
            ...bars(4, -1.5, -3),
            { type: 'point', at: [-2.4, -0.5], label: '+' },
          ],
        },
        {
          say: r`Now you tell me: what is fifty plus thirty?`,
          board: [{ type: 'write', text: r`$50 + 30 = \ ?$`, color: RED }],
          check: {
            question: r`What is $50 + 30$?`,
            choices: ['$80$', '$8$', '$53$', '$800$'],
            answerIndex: 0,
            explanation: r`$5$ tens $+ 3$ tens $= 8$ tens $= 80$. ($8$ is the number of tens, not the number itself; $53$ and $800$ — the places got mixed up.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
The class library has $38$ storybooks and $25$ poetry books. How many books are there altogether?
\end{example}
\begin{example}
There are $52$ apple trees in the orchard. $27$ of them are in blossom. How many trees are not in blossom yet?
\end{example}
When we add the ones in these numbers, we go over $10$ ($8 + 5 = 13$), and when we subtract, there aren't enough ones (we can't take $7$ away from $2$). What do we do?`,
      steps: [
        {
          say: r`The class library has thirty-eight storybooks and twenty-five poetry books. How many altogether? Let's look with rods: three rods and eight cubes, two rods and five cubes. If we add the cubes — thirteen! That's more than ten. What do we do?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$38$ storybooks, $25$ poetry books`, color: BLUE },
            { type: 'write', text: r`$38 + 25 = \ ?$` },
            ...bars(3, -7, 1.5),
            ...cubes(8, -3.8, 1.5),
            ...bars(2, -7, -5),
            ...cubes(5, -3.8, -5),
          ],
        },
        {
          say: r`The second problem. There are fifty-two apple trees in the orchard, and twenty-seven of them are in blossom. How many are not in blossom yet? We need to take twenty-seven away from fifty-two. But how can we take seven from two? Today we'll solve both puzzles.`,
          board: [
            { type: 'write', text: r`$52$ trees, $27$ in blossom`, color: BLUE },
            { type: 'write', text: r`$52 - 27 = \ ?$` },
            { type: 'write', text: r`How do we take $7$ from $2$?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's add $38 + 25$ with rods:
\begin{itemize}
\item rods: $3 + 2 = 5$ tens;
\item cubes: $8 + 5 = 13$ ones $= 1$ ten $3$ ones;
\item we add the new rod: $5 + 1 = 6$ tens and $3$ ones.
\end{itemize}
So $38 + 25 = 63$.`,
      steps: [
        {
          say: r`Let's put the rods together. Rods: three and two — five. Cubes: eight and five — thirteen. Now for the magic: we take ten of the thirteen cubes and make a new rod! Three cubes are left.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Rods: $3 + 2 = 5$` },
            { type: 'write', text: r`Cubes: $8 + 5 = 13$` },
            { type: 'write', text: r`$13 = 10 + 3$ → a new rod!`, color: RED },
            ...bars(5, -7, -2),
            ...cubes(13, -1, -4),
            rect(-1.2, -4.2, 0.6, -0.1),
          ],
        },
        {
          say: r`Now let's count: five rods and one new one — six rods, that's sixty. And three more cubes — sixty-three. So the library has sixty-three books!`,
          board: [
            { type: 'write', text: r`$6$ tens $3$ ones $= 63$`, color: GREEN },
            { type: 'write', text: r`$38 + 25 = 63$`, color: GREEN },
            { type: 'box', color: GREEN },
            ...bars(6, -7, -3),
            ...cubes(3, -0.5, -3),
          ],
        },
        {
          say: r`Now you try: forty-six plus twenty-seven. Add the ones first — did they go over ten? If they did, don't forget the new ten!`,
          board: [{ type: 'write', text: r`$46 + 27 = \ ?$`, color: RED }],
          check: {
            question: r`What is $46 + 27$?`,
            choices: ['$73$', '$63$', '$613$', '$72$'],
            answerIndex: 0,
            explanation: r`Ones: $6 + 7 = 13 = 1$ ten $3$ ones. Tens: $4 + 2 + 1 = 7$. The answer is $73$. ($63$ — the new ten was forgotten, $613$ — “$6$” and “$13$” were written side by side.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}[Adding]
We add ones to ones and tens to tens. If there are $10$ or more ones, we swap $10$ ones for $1$ ten and add it to the tens.
\end{rule}
\begin{rule}[Subtracting]
We take ones from ones and tens from tens. If there aren't enough ones, we break $1$ ten into $10$ ones.
\end{rule}
\textbf{Why can we do this?} $10$ ones and $1$ ten are the same amount. When we regroup, the number doesn't change — only the way we write it changes:
\[ 52 = 5 \text{ tens } 2 \text{ ones} = 4 \text{ tens } 12 \text{ ones}. \]
So for $52 - 27$: $\ 12 - 7 = 5$ ones, $\ 4 - 2 = 2$ tens, and the answer is $25$.`,
      steps: [
        {
          say: r`Now let's say the rule. When we add, we add ones to ones and tens to tens. If there are ten or more ones, we swap ten ones for one ten and add it to the tens.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The adding rule', color: BLUE },
            { type: 'write', text: 'Ones + ones, tens + tens' },
            { type: 'write', text: '10 ones → 1 ten', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now subtracting: fifty-two minus twenty-seven. We have five rods and two cubes. We need to take away seven cubes, but there are only two. What do we do? We break one rod — it turns into ten cubes! Now there are four rods and twelve cubes. The number hasn't changed — it's still fifty-two.`,
          board: [
            { type: 'write', text: r`$52 = 5$ tens $2$ ones` },
            { type: 'write', text: r`$= 4$ tens $12$ ones`, color: GREEN },
            { type: 'underline', color: GREEN },
            ...bars(5, -7, 2),
            ...cubes(2, -1.5, 2),
            ...bars(4, -7, -6),
            ...cubes(12, -2.5, -6),
          ],
        },
        {
          say: r`Now it's easy to take them away: seven of the twelve cubes — five are left. Two of the four rods — two are left. Two tens and five ones — twenty-five. Twenty-five trees in the orchard are not in blossom yet.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Ones: $12 - 7 = 5$` },
            { type: 'write', text: r`Tens: $4 - 2 = 2$` },
            { type: 'write', text: r`$52 - 27 = 25$`, color: GREEN },
            { type: 'box', color: GREEN },
            ...bars(4, -7, -3),
            ...cubes(12, -2.5, -3),
            ...takeAway(2, -7, 7, -2.5, -3),
          ],
        },
        {
          say: r`Let's check. Sixty-one minus twenty-four. We can't take four from one — so we need to break one ten. What's the answer?`,
          board: [{ type: 'write', text: r`$61 - 24 = \ ?$`, color: RED }],
          check: {
            question: r`What is $61 - 24$?`,
            choices: ['$37$', '$43$', '$47$', '$85$'],
            answerIndex: 0,
            explanation: r`$61 = 5$ tens $11$ ones. $11 - 4 = 7$, $\ 5 - 2 = 3$: the answer is $37$. Check: $37 + 24 = 61$. ($43$ — the ones were subtracted the wrong way round, $4 - 1$; $47$ — the broken ten was not taken from the tens; $85$ — the numbers were added.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Writing in columns.} We write ones under ones and tens under tens, and we start with the \emph{ones}.
\[ \begin{array}{r} 38 \\ +\;25 \\ \hline 63 \end{array} \qquad \begin{array}{r} 52 \\ -\;27 \\ \hline 25 \end{array} \]
Adding: $8 + 5 = 13$, we write $3$ and “carry” $1$ ten: $3 + 2 + 1 = 6$. Subtracting: we can't take $7$ from $2$, so we take $1$ ten: $12 - 7 = 5$; $4$ tens are left: $4 - 2 = 2$.

\textbf{The mental method:} $38 + 25 = 38 + 20 + 5 = 58 + 5 = 63$; $\ 52 - 27 = 52 - 20 - 7 = 32 - 7 = 25$.

\textbf{Checking:} if we add the number we took away to the answer, we get the number we started with: $25 + 27 = 52$.`,
      steps: [
        {
          say: r`Now let's write it in columns, without rods. We write ones under ones and tens under tens. We always start with the ones: eight plus five is thirteen. We write three and carry one ten — we write a little one at the top. Tens: three plus two is five, plus the one we carried — six. Sixty-three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Adding in columns', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{r} {\scriptstyle 1}\phantom{8} \\ 38 \\ +\;25 \\ \hline 63 \end{array}`,
            },
            { type: 'write', text: r`$8 + 5 = 13$: write $3$, carry $1$` },
            { type: 'write', text: r`$3 + 2 + 1 = 6$`, color: GREEN },
          ],
        },
        {
          say: r`Subtracting in columns too. Fifty-two minus twenty-seven. We can't take seven from two — so we take one ten from the tens next door and put a dot above the five. Twelve minus seven is five. Now there are four tens left: four minus two is two. Twenty-five.`,
          board: [
            { type: 'write', text: 'Subtracting in columns', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{r} \dot{5}2 \\ -\;27 \\ \hline 25 \end{array}`,
            },
            { type: 'write', text: r`$12 - 7 = 5$, $\quad 4 - 2 = 2$`, color: GREEN },
          ],
        },
        {
          say: r`We can also work it out in our heads: first add the tens, then the ones. Thirty-eight plus twenty is fifty-eight, and five more is sixty-three. Subtracting works the same way: fifty-two minus twenty is thirty-two, and minus seven more is twenty-five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The mental method', color: BLUE },
            { type: 'write', text: r`$38 + 25 = 38 + 20 + 5 = 58 + 5 = 63$` },
            { type: 'write', text: r`$52 - 27 = 52 - 20 - 7 = 32 - 7 = 25$` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`How do we check the answer? We can check subtracting by adding. Fifty-two minus twenty-seven gave us twenty-five. Which calculation checks it?`,
          board: [{ type: 'write', text: r`$52 - 27 = 25$ — how do we check?`, color: RED }],
          check: {
            question: r`Which calculation checks $52 - 27 = 25$?`,
            choices: [r`$25 + 27 = 52$`, r`$25 - 27$`, r`$52 + 27 = 79$`, r`$25 + 52 = 77$`],
            answerIndex: 0,
            explanation: r`If we add the number we took away ($27$) to the answer ($25$), we should get the starting number ($52$): $25 + 27 = 52$ ✓. The others are not checks: they don't add the right numbers.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$47 + 36$.
\end{example}
\begin{solution}
$7 + 6 = 13$: we write $3$ and carry $1$; $4 + 3 + 1 = 8$. Answer: $83$.
\end{solution}
\begin{example}
$70 - 26$.
\end{example}
\begin{solution}
We can't take $6$ from $0$: $70 = 6$ tens $10$ ones. $10 - 6 = 4$, $\ 6 - 2 = 4$. Answer: $44$.
\end{solution}
\begin{example}
On the first day $29$ seedlings were planted in the school garden, and on the second day $56$. How many seedlings were planted altogether?
\end{example}
\begin{solution}
$29 + 56$: $\ 9 + 6 = 15$, $\ 2 + 5 + 1 = 8$. Altogether $85$ seedlings.
\end{solution}
\begin{example}
A book has $93$ pages. Akbar has read $47$ pages. How many pages are left?
\end{example}
\begin{solution}
$93 - 47$: $\ 13 - 7 = 6$, $\ 8 - 4 = 4$. $46$ pages are left. Check: $46 + 47 = 93$.
\end{solution}
\begin{example}
$\square - 28 = 35$. Find the number in the box.
\end{example}
\begin{solution}
The starting number $=$ the answer $+$ the number taken away: $35 + 28 = 63$. Check: $63 - 28 = 35$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. The first one: forty-seven plus thirty-six. Ones: seven plus six is thirteen. We write three and carry one ten. Tens: four plus three plus one is eight. Eighty-three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $47 + 36$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{r} {\scriptstyle 1}\phantom{7} \\ 47 \\ +\;36 \\ \hline 83 \end{array}`,
            },
          ],
        },
        {
          say: r`The second one is more interesting: seventy minus twenty-six. There's a zero in the ones place — we can't take six from zero. So we break one ten. What do you get?`,
          board: [{ type: 'write', text: r`2) $70 - 26 = \ ?$`, color: BLUE }],
          check: {
            question: r`What is $70 - 26$?`,
            choices: ['$44$', '$56$', '$54$', '$96$'],
            answerIndex: 0,
            explanation: r`$70 = 6$ tens $10$ ones: $10 - 6 = 4$, $\ 6 - 2 = 4$, the answer is $44$. ($56$ — the ones were subtracted the wrong way round, $6 - 0$; $54$ — the broken ten was not taken away; $96$ — the numbers were added.)`,
          },
        },
        {
          say: r`The third one is a story problem. On the first day, twenty-nine seedlings were planted in the school garden, and on the second day, fifty-six. How many seedlings were planted altogether? “Altogether” means we add.`,
          board: [
            { type: 'write', text: r`3) Day $1$: $29$, day $2$: $56$ seedlings`, color: BLUE },
            { type: 'write', text: r`Altogether: $29 + 56 = \ ?$` },
          ],
          check: {
            question: 'How many seedlings were planted altogether?',
            choices: ['$85$', '$75$', '$715$', '$27$'],
            answerIndex: 0,
            explanation: r`$9 + 6 = 15$: write $5$, carry $1$; $2 + 5 + 1 = 8$. The answer is $85$. ($75$ — the carried ten was forgotten; $715$ — $7$ and $15$ side by side; $27 = 56 - 29$ is the difference.)`,
          },
        },
        {
          say: r`The fourth one. A book has ninety-three pages, and Akbar has read forty-seven of them. How many pages are left? “Left” means we subtract. Can we take seven from three?`,
          board: [
            { type: 'write', text: r`4) $93$ pages, $47$ read`, color: BLUE },
            { type: 'write', text: r`Left: $93 - 47 = \ ?$` },
          ],
          check: {
            question: 'How many pages are left?',
            choices: ['$46$', '$54$', '$56$', '$140$'],
            answerIndex: 0,
            explanation: r`$93 = 8$ tens $13$ ones: $13 - 7 = 6$, $\ 8 - 4 = 4$, the answer is $46$. Check: $46 + 47 = 93$. ($54$ — the ones were subtracted the wrong way round, $7 - 3$; $56$ — the tens were not made one smaller; $140$ — the numbers were added.)`,
          },
        },
        {
          say: r`And the hardest one. A number is hiding in the box: if we take twenty-eight away from it, thirty-five is left. Which number is it? Think: if twenty-eight was taken away from the number, what if we put it back?`,
          board: [
            { type: 'write', text: r`5) $\square - 28 = 35$`, color: BLUE },
            {
              type: 'write',
              text: r`Starting number $=$ answer $+$ number taken away`,
              color: GREEN,
            },
          ],
          check: {
            question: r`$\square - 28 = 35$. Which number goes in the box?`,
            choices: ['$63$', '$7$', '$53$', '$62$'],
            answerIndex: 0,
            explanation: r`$35 + 28 = 63$ ($5 + 8 = 13$, $3 + 2 + 1 = 6$). Check: $63 - 28 = 35$. ($7 = 35 - 28$ — that's subtracting; $53$ — the carried ten was forgotten; $62 - 28 = 34$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Forgetting the carried ten: “$38 + 25 = 53$” is \emph{wrong}. The ten from $8 + 5 = 13$ must be added to the tens: $63$.
\end{remark}
\begin{remark}[Mistake 2]
In the ones, taking the smaller number from the bigger one instead: “$52 - 27 = 35$” (because $7 - 2 = 5$) is \emph{wrong}. We can't swap the order in subtraction: we break $1$ ten, $12 - 7 = 5$, $\ 4 - 2 = 2$, and the answer is $25$.
\end{remark}
\begin{remark}[Mistake 3]
Putting digits in the wrong place: in $45 + 3$, writing the $3$ under the tens and getting “$75$” is \emph{wrong}. $3$ is ones, so it goes under the $5$: $45 + 3 = 48$.
\end{remark}`,
      steps: [
        {
          say: r`Now let's look at some mistakes that happen a lot. The first one: in thirty-eight plus twenty-five, forgetting the carried ten — and getting fifty-three. The second one: in fifty-two minus twenty-seven, doing “seven take away two” in the ones — and getting thirty-five. But we can't swap the order when we subtract: we had to take seven from two, and to do that we break a ten.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$38 + 25 = 53$ ✗ (the ten was forgotten)`, color: RED },
            { type: 'write', text: r`Correct: $63$`, color: GREEN },
            { type: 'write', text: r`$52 - 27 = 35$ ✗ (did $7 - 2$)`, color: RED },
            { type: 'write', text: r`Correct: $12 - 7 = 5$, $\ 4 - 2 = 2$ → $25$`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake: putting digits in the wrong place. In forty-five plus three, if we write the three under the tens, we get seventy-five. But three is three ones, so it must go under the five. Forty-five plus three is forty-eight. When we write in columns, the ones always line up on the right.`,
          board: [
            {
              type: 'formula',
              latex: r`\begin{array}{l} 45 \\ +\,3 \\ \hline 75 \end{array} \ \text{wrong} \qquad \begin{array}{r} 45 \\ +\;3 \\ \hline 48 \end{array} \ \checkmark`,
            },
            { type: 'write', text: 'Ones under ones!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`You be the judge: which one is worked out correctly? Check each one yourself.`,
          board: [{ type: 'write', text: 'Which one is correct?', color: RED }],
          check: {
            question: 'Which calculation is correct?',
            choices: [r`$64 + 18 = 72$`, r`$64 - 18 = 46$`, r`$64 - 18 = 54$`, r`$64 + 8 = 144$`],
            answerIndex: 1,
            explanation: r`$64 - 18$: $\ 14 - 8 = 6$, $\ 5 - 1 = 4$ — $46$ ✓ (check: $46 + 18 = 64$). $64 + 18 = 82$ (the ten was forgotten); $54$ — the ones were subtracted the wrong way round, $8 - 4$; $64 + 8 = 72$, not $144$ (the $8$ was moved under the tens).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item We work place by place: ones with ones, tens with tens; we start with the ones.
\item When adding, if the ones go over $10$: $10$ ones $\to 1$ ten (we carry it).
\item When subtracting, if there aren't enough ones: $1$ ten $\to 10$ ones (we break it).
\item Check: $25 + 27 = 52$.
\end{itemize}
\textbf{Coming next:} written adding and subtracting with numbers up to $1000$ — the same rule works for hundreds too.`,
      steps: [
        {
          say: r`Let's sum up. We add and subtract two-digit numbers place by place, starting with the ones. When adding, if the ones go over ten, ten ones turn into one ten. When subtracting, if there aren't enough ones, we break one ten into ten ones. And we always check!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$38 + 25 = 63$: $\ 10$ ones → $1$ ten` },
            { type: 'write', text: r`$52 - 27 = 25$: $\ 1$ ten → $10$ ones` },
            { type: 'write', text: r`Check: $25 + 27 = 52$`, color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Next year you'll add numbers up to a thousand in just the same way — hundreds will appear there, but the rule stays the same. You did a great job today — well done!`,
          board: [{ type: 'write', text: 'Next: written calculation up to 1000', color: GRAY }],
        },
      ],
    },
  ],
};
