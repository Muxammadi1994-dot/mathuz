import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const rd = (v: number) => Math.round(v * 100) / 100;
/** A strip (bar): left edge x0, width w, bottom edge y, split into n equal parts. */
const strip = (n: number, y: number, x0 = -6, w = 12, h = 1.2) => [
  {
    type: 'polygon' as const,
    points: [
      [x0, y],
      [x0 + w, y],
      [x0 + w, y + h],
      [x0, y + h],
    ] as P[],
  },
  ...Array.from({ length: n - 1 }, (_, i) => ({
    type: 'line' as const,
    from: [rd(x0 + ((i + 1) * w) / n), y] as P,
    to: [rd(x0 + ((i + 1) * w) / n), y + h] as P,
  })),
];
/** A coloured line under the first k parts of the strip (the parts taken). */
const take = (k: number, n: number, y: number, color = RED, x0 = -6, w = 12) => ({
  type: 'line' as const,
  from: [x0, y - 0.3] as P,
  to: [rd(x0 + (k * w) / n), y - 0.3] as P,
  color,
});
/** A pie (circle) cut into n equal slices. */
const pie = (n: number, cx: number, cy: number, rad: number) => [
  { type: 'circle' as const, center: [cx, cy] as P, r: rad },
  ...Array.from({ length: n }, (_, k) => {
    const a = Math.PI / 2 - (2 * Math.PI * k) / n;
    return {
      type: 'line' as const,
      from: [cx, cy] as P,
      to: [rd(cx + rad * Math.cos(a)), rd(cy + rad * Math.sin(a))] as P,
    };
  }),
];

/** Grade 4. Comparing fractions, adding and subtracting fractions with the same denominator, finding the whole from a part — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s4',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Fractions: comparing, adding and finding the whole',
    objectives: [
      'Compare fractions with the same denominator by their numerators',
      'Compare fractions with the same numerator by their denominators',
      r`Add and subtract fractions with the same denominator, and write one whole as $\frac{n}{n}$`,
      'Find the whole number when one or more of its equal parts are known',
      'Solve real-life fraction problems using a bar model (strip)',
    ],
    prerequisites: [
      'Parts and fractions: numerator and denominator',
      'Finding a unit fraction of a number (dividing by the denominator)',
      'Multiplication and division tables',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: what is a fraction?',
        goal: 'Refresh the meaning of numerator and denominator with a strip',
        keyPoints: [
          'Denominator — how many equal parts the whole is split into',
          'Numerator — how many parts are taken',
          '3 parts out of 5 on a strip: 3/5',
        ],
        exampleIdeas: ['3/5 on a strip', '3/8 — a question'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'Spark interest with questions about a pie and a class',
        keyPoints: [
          'Ali ate 3/8 of a pie and Vali ate 2/8: who ate more, and how much together?',
          '1/3 of a class is 9 students — how many students are in the class?',
        ],
        exampleIdeas: ['3/8 and 2/8', '1/3 is 9'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Comparing on strips',
        goal: 'Students notice the rules for comparing fractions for themselves',
        keyPoints: [
          'Same strip, same parts: 5/8 and 3/8',
          'Different parts: 1/5 and 1/7 — one fifth is bigger',
          'So 2/5 > 2/7',
        ],
        exampleIdeas: ['5/8 > 3/8', '1/5 > 1/7'],
      },
      {
        id: 'compare',
        kind: 'define',
        title: 'Rules for comparing fractions',
        goal: 'State the two rules precisely and practise them',
        keyPoints: [
          'Same denominators — the one with the bigger numerator is bigger',
          'Same numerators — the one with the smaller denominator is bigger',
          'A fraction whose numerator equals its denominator is one whole',
        ],
        exampleIdeas: ['4/9 < 7/9', '3/4 > 3/10', '6/6 = 1'],
      },
      {
        id: 'add',
        kind: 'method',
        title: 'Adding and subtracting fractions with the same denominator',
        goal: 'Add the numerators; the denominator stays the same',
        keyPoints: [
          '3/8 + 2/8 = 5/8 (the pie)',
          '7/9 − 4/9 = 3/9',
          'One whole = 8/8: how much of the pie is left?',
        ],
        exampleIdeas: ['3/8 + 2/8', '1 − 5/8 = 3/8', '4/11 + 5/11'],
      },
      {
        id: 'whole',
        kind: 'method',
        title: 'Finding the whole from a part',
        goal: 'Find one part, then find the whole by multiplying',
        keyPoints: [
          'If 1/4 of a number is 9, the whole is 9·4 = 36',
          'If m/k of a number is a: first a ÷ m, then · k',
          '3/5 of a book is 60 pages → 100 pages',
        ],
        exampleIdeas: ['1/4 → 9', '3/5 → 60 pages', '1/3 of a class is 9 students'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'A staircase: comparing → adding → finding the whole → mixed problem',
        keyPoints: [
          'Putting fractions in order',
          'How much of the pie is left',
          '2/7 of a journey is 14 km',
          '1/4 of the money was spent, 6000 sum is left',
          'A book: 2/9 and 4/9 read on two days, 30 pages left',
        ],
        exampleIdeas: ['1/10<3/10<7/10<9/10', '4/12', '49 km', '8000 sum', '90 pages'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and correct them',
        keyPoints: [
          'Adding the denominators too',
          'Thinking the fraction with the bigger denominator is bigger',
          'Dividing instead of multiplying when finding the whole',
        ],
        exampleIdeas: ['2/9 + 5/9 ≠ 7/18', '2/7 > 2/5 (wrong)', '9 ÷ 4 (wrong)'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the three rules together',
        keyPoints: [
          'Of fractions with the same denominator, the one with the bigger numerator is bigger; of fractions with the same numerator, the one with the smaller denominator is bigger.',
          'When adding or subtracting fractions with the same denominator, we add or subtract the numerators and keep the denominator the same.',
          'If several equal parts of a number are known, we first find one part, then multiply it by the denominator to get the whole.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`If we split a whole into several \textbf{equal} parts and take some of them, we get a \textbf{fraction}.
\begin{definition}
In the fraction $\frac{a}{b}$, $b$ is the \textbf{denominator}: how many equal parts the whole is split into; $a$ is the \textbf{numerator}: how many parts are taken.
\end{definition}
\begin{example}
A strip is split into $5$ equal parts and $3$ of them are shaded. $\frac{3}{5}$ of the strip is shaded: the denominator is $5$, the numerator is $3$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we're going to make friends with fractions. Look at the board: this strip is split into five equal parts. I've marked three parts with a red line. So three fifths of the strip have been taken.`,
          board: [
            { type: 'write', text: 'What is a fraction?', color: BLUE },
            ...strip(5, 0),
            take(3, 5, 0),
            { type: 'write', text: r`$\frac{3}{5}$ of the strip` },
          ],
        },
        {
          say: r`The bottom number is the denominator; it tells us how many equal parts the whole is split into. The top number is the numerator; it tells us how many parts are taken. Now you tell me: a whole is split into eight parts and three are taken. Which fraction is that?`,
          board: [
            { type: 'write', text: r`$5$ — denominator (how many parts)`, color: BLUE },
            { type: 'write', text: r`$3$ — numerator (how many taken)`, color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`A whole is split into $8$ equal parts and $3$ are taken. Which fraction is that?`,
            choices: [r`$\frac{3}{8}$`, r`$\frac{8}{3}$`, r`$\frac{5}{8}$`, r`$\frac{3}{5}$`],
            answerIndex: 0,
            explanation: r`The denominator is the number of parts, $8$; the numerator is the parts taken, $3$: $\frac{3}{8}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[the pie]
A pie is cut into $8$ equal slices. Ali ate $3$ slices, that is $\frac{3}{8}$ of the pie, and Vali ate $\frac{2}{8}$ of it. Who ate more? What fraction of the pie did they eat together? How much is left?
\end{example}
\begin{example}[the class]
$\frac{1}{3}$ of the students in a class are $9$ girls. How many students are there in the class altogether?
\end{example}
To answer these questions, today we will learn to \textbf{compare} fractions, \textbf{add} them, and \textbf{find the whole} from a part.`,
      steps: [
        {
          say: r`Here's a delicious pie; Mum cut it into eight equal slices. Ali ate three slices and Vali ate two. Who ate more? What fraction of the pie did they eat together? And how much is left?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A pie cut into 8 slices', color: BLUE },
            ...pie(8, 0, -2, 3.5),
            { type: 'write', text: r`Ali: $\frac{3}{8}$, Vali: $\frac{2}{8}$. Who ate more?` },
          ],
        },
        {
          say: r`One more question. One third of the students in a class are nine girls. How many students are there in the class altogether? Today we'll find the answers to all these questions. Watch carefully!`,
          board: [
            {
              type: 'write',
              text: r`$\frac{1}{3}$ of the class is 9 students. Total?`,
              color: BLUE,
            },
            { type: 'write', text: 'Compare, add, find the whole', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`We split two identical strips into $8$ equal parts. On the first we take $5$ parts, on the second $3$ parts. The parts are the same size, so the fraction with more parts is bigger:
\[ \frac{5}{8} > \frac{3}{8}. \]
Now we split one strip into $5$ parts and the other into $7$. One fifth is \textbf{bigger} than one seventh, because the whole is split into fewer parts:
\[ \frac{1}{5} > \frac{1}{7}, \qquad \frac{2}{5} > \frac{2}{7}. \]`,
      steps: [
        {
          say: r`Let's compare on strips. Both strips are the same, and both are split into eight parts. On the top one five parts are taken, on the bottom one three parts. Look, the red line is longer — five eighths is bigger!`,
          board: [
            { type: 'newPage' },
            ...strip(8, 2),
            take(5, 8, 2),
            ...strip(8, -2),
            take(3, 8, -2, BLUE),
            { type: 'write', text: r`$\frac{5}{8} > \frac{3}{8}$`, color: GREEN },
          ],
        },
        {
          say: r`Now a more interesting case. The top strip is split into five parts, the bottom one into seven parts. We take one part from each. Which part is bigger? Look: the more parts there are, the smaller each one is!`,
          board: [
            { type: 'newPage' },
            ...strip(5, 2),
            take(1, 5, 2),
            ...strip(7, -2),
            take(1, 7, -2, BLUE),
            { type: 'write', text: r`$\frac{1}{5}$ and $\frac{1}{7}$: which is bigger?` },
          ],
        },
        {
          say: r`Imagine the same cake being shared equally among five people or among seven people. In which case do you get a bigger piece? Think about it and choose your answer.`,
          board: [],
          check: {
            question: r`Which fraction is bigger: $\frac{1}{5}$ or $\frac{1}{7}$?`,
            choices: [r`$\frac{1}{5}$`, r`$\frac{1}{7}$`, 'They are equal'],
            answerIndex: 0,
            explanation: r`When a whole is split into $5$ parts, each part is bigger than when it is split into $7$ parts: $\frac{1}{5} > \frac{1}{7}$.`,
          },
        },
      ],
    },
    /* 4. compare (define) */
    {
      materialLatex: r`\begin{rule}[same denominators]
Of fractions with the same denominator, the one with the bigger numerator is bigger:
\[ \frac{5}{8} > \frac{3}{8}, \qquad \frac{4}{9} < \frac{7}{9}. \]
\end{rule}
\begin{rule}[same numerators]
Of fractions with the same numerator, the one with the smaller denominator is bigger:
\[ \frac{2}{5} > \frac{2}{7}, \qquad \frac{3}{4} > \frac{3}{10}. \]
\end{rule}
\begin{remark}
A fraction whose numerator equals its denominator is one whole: $\frac{6}{6} = \frac{9}{9} = 1$.
\end{remark}`,
      steps: [
        {
          say: r`Now let's write down the two rules. The first: if the denominators are the same, the parts are the same size — whichever fraction has more parts is bigger. In other words, the one with the bigger numerator is bigger.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Rule 1: same denominators', color: BLUE },
            {
              type: 'write',
              text: r`Bigger numerator wins: $\frac{5}{8} > \frac{3}{8}$`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The second: if the numerators are the same, the number of parts is the same, but the parts are different sizes. The fraction with the smaller denominator has bigger parts. That's why two fifths is bigger than two sevenths.`,
          board: [
            { type: 'write', text: 'Rule 2: same numerators', color: BLUE },
            {
              type: 'write',
              text: r`Smaller denominator wins: $\frac{2}{5} > \frac{2}{7}$`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`One whole: $\frac{6}{6} = \frac{9}{9} = 1$`, color: GREEN },
          ],
        },
        {
          say: r`Let's test the rules. Which of these statements is true? Look at the denominators first, then at the numerators.`,
          board: [],
          check: {
            question: 'Which statement is true?',
            choices: [
              r`$\frac{3}{4} > \frac{3}{10}$`,
              r`$\frac{4}{9} > \frac{7}{9}$`,
              r`$\frac{2}{7} > \frac{2}{5}$`,
              r`$\frac{5}{5} < \frac{4}{5}$`,
            ],
            answerIndex: 0,
            explanation: r`The numerators are the same, so the smaller denominator gives the bigger fraction: $\frac{3}{4} > \frac{3}{10}$. In the others the sign is the wrong way round.`,
          },
        },
      ],
    },
    /* 5. add (method) */
    {
      materialLatex: r`\begin{rule}
When adding (subtracting) fractions with the same denominator, we add (subtract) the numerators and keep the denominator the same:
\[ \frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}, \qquad \frac{a}{n} - \frac{b}{n} = \frac{a - b}{n}. \]
\end{rule}
\begin{example}
The pie problem: together Ali and Vali ate $\frac{3}{8} + \frac{2}{8} = \frac{5}{8}$ of the pie. The whole pie is $1 = \frac{8}{8}$, so what is left is:
\[ \frac{8}{8} - \frac{5}{8} = \frac{3}{8}. \]
\end{example}
\begin{example}
$\frac{7}{9} - \frac{4}{9} = \frac{3}{9}$.
\end{example}`,
      steps: [
        {
          say: r`Back to the pie. Ali ate three slices and Vali ate two — five slices together. The slices are still the same eighths; they didn't change! So we add the numerators, and the denominator stays eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{3}{8} + \frac{2}{8} = \frac{3 + 2}{8} = \frac{5}{8}$` },
            { type: 'write', text: 'Add the numerators, keep the denominator', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`How much of the pie is left? The whole pie is eight slices, that is eight eighths. Five of them were eaten: eight eighths minus five eighths leaves three eighths. Subtraction works the same way: we subtract the numerators.`,
          board: [
            { type: 'write', text: r`Whole pie: $1 = \frac{8}{8}$`, color: BLUE },
            {
              type: 'write',
              text: r`$\frac{8}{8} - \frac{5}{8} = \frac{3}{8}$ left`,
              color: GREEN,
            },
            { type: 'write', text: r`$\frac{7}{9} - \frac{4}{9} = \frac{3}{9}$` },
          ],
        },
        {
          say: r`Now you work it out. Add four elevenths and five elevenths. Don't forget what to do with the denominator!`,
          board: [{ type: 'write', text: r`$\frac{4}{11} + \frac{5}{11} = \ ?$`, color: RED }],
          check: {
            question: r`What is $\frac{4}{11} + \frac{5}{11}$?`,
            choices: [r`$\frac{9}{11}$`, r`$\frac{9}{22}$`, r`$\frac{20}{11}$`, r`$\frac{1}{11}$`],
            answerIndex: 0,
            explanation: r`Add the numerators: $4 + 5 = 9$; the denominator stays $11$: $\frac{9}{11}$.`,
          },
        },
      ],
    },
    /* 6. whole (method) */
    {
      materialLatex: r`\begin{rule}[finding the whole]
If $\frac{1}{k}$ of a number is $a$, the whole number is $a\cdot k$, because the whole is made of $k$ such equal parts.

If $\frac{m}{k}$ of a number is $a$, first find one part: $a \div m$, then the whole: $(a \div m)\cdot k$.
\end{rule}
\begin{example}
$\frac{1}{4}$ of a number is $9$. The number is $9\cdot 4 = 36$.
\end{example}
\begin{example}
$\frac{3}{5}$ of a book is $60$ pages. One part is $60 \div 3 = 20$ pages, the whole book is $20\cdot 5 = 100$ pages.
\end{example}`,
      steps: [
        {
          say: r`Now the reverse problem. One quarter of a number is nine. Let's draw a strip: four equal parts, and one of them is nine. All the parts are the same, so each one is nine! The whole number: nine times four — thirty-six.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{1}{4}$ of a number $= 9$`, color: BLUE },
            ...strip(4, 1),
            { type: 'point', at: [-4.5, 1.6], label: '9' },
            { type: 'point', at: [-1.5, 1.6], label: '9' },
            { type: 'point', at: [1.5, 1.6], label: '9' },
            { type: 'point', at: [4.5, 1.6], label: '9' },
            { type: 'write', text: r`Whole: $9\cdot 4 = 36$`, color: GREEN },
          ],
        },
        {
          say: r`What if several parts are given? Three fifths of a book is sixty pages. If three parts are sixty, one part is sixty divided by three — twenty pages. The whole book is five parts: twenty times five — one hundred pages.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{3}{5}$ of a book $= 60$ pages`, color: BLUE },
            ...strip(5, 1),
            take(3, 5, 1),
            { type: 'write', text: r`One part: $60 \div 3 = 20$ pages` },
            { type: 'write', text: r`Whole: $20\cdot 5 = 100$ pages`, color: GREEN },
            { type: 'write', text: '÷ by the numerator, × by the denominator', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now the question from the start of the lesson. One third of the class is nine girls. How many students are in the class? Picture the strip in your mind and work it out.`,
          board: [
            { type: 'write', text: r`$\frac{1}{3}$ of the class $= 9$. Total $= \ ?$`, color: RED },
          ],
          check: {
            question: r`$\frac{1}{3}$ of a class is $9$ students. How many students are in the class?`,
            choices: ['$27$', '$3$', '$12$', '$6$'],
            answerIndex: 0,
            explanation: r`The whole is made of $3$ equal parts, each of them $9$: $9\cdot 3 = 27$ students.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Write the fractions in increasing order: $\frac{3}{10}$, $\frac{7}{10}$, $\frac{1}{10}$, $\frac{9}{10}$.
\end{example}
\begin{solution}
The denominators are the same, so we compare the numerators: $\frac{1}{10} < \frac{3}{10} < \frac{7}{10} < \frac{9}{10}$.
\end{solution}
\begin{example}
A pie is cut into $12$ equal slices. Ali ate $3$ slices and Vali ate $5$. What fraction of the pie is left?
\end{example}
\begin{solution}
Eaten: $\frac{3}{12} + \frac{5}{12} = \frac{8}{12}$. Left: $\frac{12}{12} - \frac{8}{12} = \frac{4}{12}$.
\end{solution}
\begin{example}
A traveller has covered $\frac{2}{7}$ of his journey, which is $14$ km. How long is the whole journey?
\end{example}
\begin{solution}
One part: $14 \div 2 = 7$ km. The whole journey: $7\cdot 7 = 49$ km.
\end{solution}
\begin{example}
Nodira spent $\frac{1}{4}$ of her money and has $6000$ sum left. How much money did she have at first?
\end{example}
\begin{solution}
The money is $4$ parts; $1$ was spent and $3$ are left. One part: $6000 \div 3 = 2000$ sum. The whole: $2000\cdot 4 = 8000$ sum.
\end{solution}
\begin{example}[harder]
On the first day Lola read $\frac{2}{9}$ of a book, and on the second day $\frac{4}{9}$ of it. She has $30$ pages left to read. How many pages does the book have?
\end{example}
\begin{solution}
Read: $\frac{2}{9} + \frac{4}{9} = \frac{6}{9}$. Left: $\frac{9}{9} - \frac{6}{9} = \frac{3}{9}$, which is $30$ pages. One part: $30 \div 3 = 10$ pages, the whole book: $10\cdot 9 = 90$ pages.

Check: $20 + 40 + 30 = 90$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. The first is easy: we write four fractions from smallest to biggest. The denominators are all ten, so we only look at the numerators: one, three, seven, nine.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\frac{3}{10}, \frac{7}{10}, \frac{1}{10}, \frac{9}{10}$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\frac{1}{10} < \frac{3}{10} < \frac{7}{10} < \frac{9}{10}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The second: a pie is cut into twelve slices; Ali ate three and Vali ate five. Together that's eight twelfths. The whole pie is twelve twelfths, so four twelfths are left.`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{3}{12} + \frac{5}{12} = \frac{8}{12}$ eaten`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\frac{12}{12} - \frac{8}{12} = \frac{4}{12}$ left`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The third: a traveller has covered two sevenths of his journey — fourteen kilometres. If two parts are fourteen, one part is seven kilometres. The whole journey is seven parts: seven times seven — forty-nine kilometres.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $\frac{2}{7}$ of the journey $= 14$ km`, color: BLUE },
            ...strip(7, 0),
            take(2, 7, 0),
            { type: 'write', text: r`$14 \div 2 = 7$ km, $\ 7\cdot 7 = 49$ km`, color: GREEN },
          ],
          check: {
            question: r`$\frac{3}{4}$ of a number is $24$. Find the number.`,
            choices: ['$32$', '$18$', '$8$', '$96$'],
            answerIndex: 0,
            explanation: r`One part: $24 \div 3 = 8$. The whole: $8\cdot 4 = 32$.`,
          },
        },
        {
          say: r`The fourth is harder. Nodira spent a quarter of her money and has six thousand sum left. Careful: six thousand is not one part! Out of four parts one was spent and three are left. One part is two thousand, so all the money was eight thousand sum.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) Spent $\frac{1}{4}$, left $6000$ sum`, color: BLUE },
            ...strip(4, 0),
            take(1, 4, 0, RED),
            { type: 'line', from: [-3, -0.6], to: [6, -0.6], color: GREEN },
            { type: 'write', text: r`3 parts left: $6000 \div 3 = 2000$` },
            { type: 'write', text: r`Whole: $2000\cdot 4 = 8000$ sum`, color: GREEN },
          ],
        },
        {
          say: r`And the hardest one. On the first day Lola read two ninths of a book, on the second day four ninths, and thirty pages are left. First we add: six ninths have been read, so three ninths are left — that's thirty pages. One part is ten pages, so the whole book is ninety pages!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $\frac{2}{9}$ and $\frac{4}{9}$ read, 30 pages left`,
              color: BLUE,
            },
            { type: 'write', text: r`Read: $\frac{2}{9} + \frac{4}{9} = \frac{6}{9}$` },
            { type: 'write', text: r`Left: $\frac{9}{9} - \frac{6}{9} = \frac{3}{9}$ — 30 pages` },
            { type: 'write', text: r`$30 \div 3 = 10$, $\ 10\cdot 9 = 90$ pages`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`$\frac{5}{8}$ of a book has been read and $15$ pages are left. How many pages does the book have?`,
            choices: ['$40$', '$24$', '$120$', '$5$'],
            answerIndex: 0,
            explanation: r`Left: $\frac{8}{8} - \frac{5}{8} = \frac{3}{8}$, which is $15$ pages. One part is $15 \div 3 = 5$, so the book has $5\cdot 8 = 40$ pages.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Adding the denominators too: $\frac{2}{9} + \frac{5}{9} = \frac{7}{18}$ is \emph{wrong}. The parts stay ninths; only their number changes: $\frac{2}{9} + \frac{5}{9} = \frac{7}{9}$.
\end{remark}
\begin{remark}[mistake 2]
Thinking the fraction with the bigger denominator is bigger: $\frac{2}{7} > \frac{2}{5}$ is \emph{wrong}. The more parts there are, the smaller each one is: $\frac{2}{7} < \frac{2}{5}$.
\end{remark}
\begin{remark}[mistake 3]
Dividing when finding the whole: if "$\frac{1}{4}$ of a number is $9$", the answer is not $9 \div 4$ but $9\cdot 4 = 36$. The whole must be \textbf{bigger} than its part.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: adding the denominators too. People write two ninths plus five ninths equals seven eighteenths. But think about it: when you put slices of pie together, the slices don't get smaller!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{2}{9} + \frac{5}{9} = \frac{7}{18}$ ✗`, color: RED },
            { type: 'write', text: r`$\frac{2}{9} + \frac{5}{9} = \frac{7}{9}$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake: thinking the fraction with the bigger denominator is bigger. Two sevenths is not bigger than two fifths — it's smaller! The third mistake: dividing when finding the whole. If a quarter of a number is nine, the whole must be bigger than nine — so we multiply.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{2}{7} > \frac{2}{5}$ ✗ $\quad \frac{2}{7} < \frac{2}{5}$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{1}{4}$ of it is 9: $9 \div 4$ ✗, $\ 9\cdot 4 = 36$ ✓`,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now check yourself. Work out this sum correctly and don't fall into the trap.`,
          board: [{ type: 'write', text: r`$\frac{2}{7} + \frac{3}{7} = \ ?$`, color: RED }],
          check: {
            question: r`What is $\frac{2}{7} + \frac{3}{7}$?`,
            choices: [r`$\frac{5}{7}$`, r`$\frac{5}{14}$`, r`$\frac{6}{7}$`, r`$\frac{5}{49}$`],
            answerIndex: 0,
            explanation: r`Add the numerators and keep the denominator: $\frac{2 + 3}{7} = \frac{5}{7}$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Of fractions with the same denominator, the one with the bigger numerator is bigger: $\frac{5}{8} > \frac{3}{8}$.
\item Of fractions with the same numerator, the one with the smaller denominator is bigger: $\frac{2}{5} > \frac{2}{7}$.
\item Fractions with the same denominator: $\frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}$, $\ \frac{a}{n} - \frac{b}{n} = \frac{a - b}{n}$; one whole is $1 = \frac{n}{n}$.
\item If $\frac{m}{k}$ of a number is $a$, the number $= (a \div m)\cdot k$.
\end{itemize}
\textbf{Coming up next:} comparing and adding fractions with different denominators, mixed numbers.`,
      steps: [
        {
          say: r`Let's sum up. If the denominators are the same, the bigger numerator wins; if the numerators are the same, the smaller denominator wins. When adding fractions with the same denominator, we add the numerators and the denominator stays the same.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'write',
              text: r`$\frac{5}{8} > \frac{3}{8}$, $\quad \frac{2}{5} > \frac{2}{7}$`,
            },
            { type: 'formula', latex: r`\frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}` },
          ],
        },
        {
          say: r`To find the whole from a part, we first find one part and then multiply it by the denominator. In the next lessons we'll also learn about fractions with different denominators. Now go and do your homework — good luck!`,
          board: [
            { type: 'formula', latex: r`\text{number} = (a \div m)\cdot k` },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
