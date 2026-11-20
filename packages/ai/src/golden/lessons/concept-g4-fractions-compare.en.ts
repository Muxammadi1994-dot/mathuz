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
/**
 * A strip from -6 to 6 (bottom at y, height 1.2) cut into n equal parts; parts from `from` to `to` (0-based,
 * `to` exclusive) are crossed with `color`; an optional label is written on the right.
 */
const strip = (y: number, n: number, from = 0, to = 0, color = GREEN, label?: string): A[] => {
  const w = 12 / n;
  return [
    rect(-6, y, 6, y + 1.2),
    ...range(1, n).map(
      (k): A => ({ type: 'line', from: [-6 + w * k, y], to: [-6 + w * k, y + 1.2] }),
    ),
    ...range(from, to).flatMap((k): A[] => [
      {
        type: 'line',
        from: [-6 + w * k + 0.1, y + 0.1],
        to: [-6 + w * (k + 1) - 0.1, y + 1.1],
        color,
      },
      {
        type: 'line',
        from: [-6 + w * k + 0.1, y + 1.1],
        to: [-6 + w * (k + 1) - 0.1, y + 0.1],
        color,
      },
    ]),
    ...(label ? [{ type: 'point', at: [6.3, y + 0.4], label } as A] : []),
  ];
};

/** Grade 4. Concept lesson: comparing fractions, adding and subtracting fractions with the same denominator — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s4',
  conceptId: 'g4-fractions-compare',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Comparing, Adding and Subtracting Fractions',
    objectives: [
      'Compare fractions with the same denominator: the one with the bigger numerator is bigger',
      'Compare fractions with the same numerator: the one with the smaller denominator is bigger',
      'Add and subtract fractions with the same denominator, and explain why the denominator doesn’t change',
      'Write a whole as n/n and subtract a fraction from 1',
    ],
    prerequisites: ['Fractions: numerator and denominator', 'Showing parts in a picture'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: what a fraction means',
        goal: 'Review what the numerator and the denominator mean',
        keyPoints: [
          '3/8: 3 of 8 equal parts',
          'The denominator — the number of parts, the numerator — the parts taken',
        ],
        exampleIdeas: ['3 of 8 pieces were eaten → 3/8'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Who ate more pizza?',
        goal: 'Show that we need to compare and add fractions',
        keyPoints: ['Ali 3/8, Vali 5/8', 'How much together?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Comparing on strips',
        goal: 'Discover two cases on strips: the same denominator and the same numerator',
        keyPoints: [
          '3/8 < 5/8 — the parts are the same size',
          '1/3 > 1/5 — cutting into five makes smaller parts',
        ],
        exampleIdeas: ['2/7 and 5/7'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'The rules for comparing and adding',
        goal: 'Three rules: the same denominator, the same numerator, adding/subtracting',
        keyPoints: ['a/n < b/n if a < b', 'm/a > m/b if a < b', 'a/n ± b/n = (a ± b)/n'],
        exampleIdeas: ['3/4 and 3/7'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Adding, subtracting and subtracting from a whole',
        goal: 'Add/subtract the numerators, the denominator stays the same; 1 = n/n',
        keyPoints: ['2/9 + 5/9 = 7/9', '7/10 − 3/10 = 4/10', '1 − 3/8 = 8/8 − 3/8 = 5/8'],
        exampleIdeas: ['4/11 + 5/11 = 9/11'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Ordering → the same numerator → adding → subtracting from a whole → a two-step problem',
        keyPoints: [
          '3/10, 7/10, 1/10',
          '1/2, 1/6, 1/4',
          '5/12 + 4/12',
          '1 − 2/7',
          '3/10 + 4/10, the rest',
        ],
        exampleIdeas: ['1/10 < 3/10 < 7/10', '1/2', '9/12', '5/7', '3/10'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Adding the denominators, the “bigger denominator — bigger fraction” mistake',
        keyPoints: ['2/9 + 5/9 = 7/18 ✗', '1/3 < 1/5 ✗'],
        exampleIdeas: ['Choose the correct statement'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: [
          'The same denominator — compare the numerators',
          'The same numerator — the smaller denominator is bigger',
          'The denominator stays the same',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`In the fraction $\frac{3}{8}$, the \textbf{denominator} $8$ tells us how many equal parts the whole is cut into, and the \textbf{numerator} $3$ tells us how many parts are taken. The whole is all the parts: $\frac{8}{8} = 1$.`,
      steps: [
        {
          say: r`Hello, my friend! First let's remember fractions. We broke a chocolate bar into eight equal pieces and ate three of them. That's three eighths. At the bottom is the denominator, eight: how many pieces there are altogether. At the top is the numerator, three: how many were taken. All eight pieces are eight eighths — the whole chocolate bar.`,
          board: [
            { type: 'write', text: r`$\frac{3}{8}$: $\ 3$ of $8$ pieces`, color: BLUE },
            { type: 'write', text: r`$\frac{8}{8} = 1$ — the whole`, color: GREEN },
            ...strip(-2, 8, 0, 3, GREEN, '3/8'),
          ],
        },
        {
          say: r`An important thing: the pieces must be equal. And one more thing: if we cut one whole into lots of pieces, each piece gets smaller. If we cut a pizza into two, the pieces are big; if we cut it into eight, the pieces are small.`,
          board: [
            { type: 'write', text: 'More pieces — smaller pieces', color: BLUE },
            { type: 'underline', color: BLUE },
            ...strip(0, 2),
            ...strip(-2.5, 8),
          ],
        },
        {
          say: r`Come on, let's remember: a chocolate bar is broken into eight equal pieces, and three of them were eaten. What fraction of the chocolate bar was eaten?`,
          board: [{ type: 'write', text: '3 of 8 pieces were eaten — how much?', color: RED }],
          check: {
            question: 'What fraction of the chocolate bar was eaten?',
            choices: [r`$\frac{3}{8}$`, r`$\frac{8}{3}$`, r`$\frac{5}{8}$`, r`$\frac{3}{5}$`],
            answerIndex: 0,
            explanation: r`$3$ of $8$ pieces is $\frac{3}{8}$. ($\frac{8}{3}$ — the numerator and the denominator swapped places; $\frac{5}{8}$ is the part that is left; $\frac{3}{5}$ — the pieces left were written as the denominator.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Ali ate $\frac{3}{8}$ of a pizza, and Vali ate $\frac{5}{8}$ of it. Who ate more? What fraction of the pizza did they eat together?
\end{example}
To answer these questions, we will learn to \textbf{compare} and \textbf{add} fractions.`,
      steps: [
        {
          say: r`Ali and Vali shared a pizza. The pizza was cut into eight slices. Ali ate three eighths, and Vali ate five eighths. Who ate more? How much did they eat together? Was any pizza left?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Ali: $\frac{3}{8}$, $\quad$ Vali: $\frac{5}{8}$`,
              color: BLUE,
            },
            { type: 'write', text: r`Who ate more? Together?`, color: RED },
            ...strip(-2, 8, 0, 3, BLUE),
            ...strip(-2, 8, 3, 8, RED),
          ],
        },
        {
          say: r`In the picture, the blue slices are Ali's and the red ones are Vali's. Today we'll learn to answer questions like these quickly, even without a picture: comparing, adding and subtracting fractions.`,
          board: [
            { type: 'write', text: 'Comparing, adding, subtracting', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{The same denominator.} In $\frac{3}{8}$ and $\frac{5}{8}$ the parts are the same size, and $5$ parts are more than $3$: $\frac{3}{8} < \frac{5}{8}$.

\textbf{The same numerator.} In $\frac{1}{3}$ and $\frac{1}{5}$ one part is taken each time. If we cut the whole into $5$, the parts are smaller: $\frac{1}{3} > \frac{1}{5}$.`,
      steps: [
        {
          say: r`First let's compare three eighths and five eighths. Both strips are cut into eight parts — the parts are the same size. Five parts are more than three. So five eighths is bigger. Vali ate more!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{3}{8} < \frac{5}{8}$ — the parts are the same size`,
              color: GREEN,
            },
            ...strip(0.5, 8, 0, 3, GREEN, '3/8'),
            ...strip(-2, 8, 0, 5, GREEN, '5/8'),
          ],
        },
        {
          say: r`Now a different case: one third and one fifth. Each one has one part. But the first strip is cut into three — the parts are big. The second is cut into five — the parts are small. So one third is bigger than one fifth! When the denominator is bigger, the part is smaller.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{1}{3} > \frac{1}{5}$ — the parts are different sizes`,
              color: BLUE,
            },
            { type: 'box', color: BLUE },
            ...strip(0.5, 3, 0, 1, BLUE, '1/3'),
            ...strip(-2, 5, 0, 1, BLUE, '1/5'),
          ],
        },
        {
          say: r`Now you. Compare two sevenths and five sevenths. Which sign is correct?`,
          board: [{ type: 'write', text: r`$\frac{2}{7} \ ? \ \frac{5}{7}$`, color: RED }],
          check: {
            question: 'Which statement is correct?',
            choices: [
              r`$\frac{2}{7} < \frac{5}{7}$`,
              r`$\frac{2}{7} > \frac{5}{7}$`,
              r`$\frac{2}{7} = \frac{5}{7}$`,
              'We can’t compare them',
            ],
            answerIndex: 0,
            explanation: r`The denominators are the same, so the parts are the same size; $2 < 5$, so $\frac{2}{7} < \frac{5}{7}$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}
\begin{enumerate}
\item Of two fractions with \textbf{the same denominator}, the one with the bigger numerator is bigger: $\frac{5}{8} > \frac{3}{8}$.
\item Of two fractions with \textbf{the same numerator}, the one with the smaller denominator is bigger: $\frac{1}{3} > \frac{1}{5}$, $\ \frac{3}{4} > \frac{3}{7}$.
\item When we add (subtract) fractions with the same denominator, we add (subtract) the numerators, and the denominator stays the same:
\[\frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}, \qquad \frac{a}{n} - \frac{b}{n} = \frac{a - b}{n}.\]
\end{enumerate}
\end{rule}
\textbf{Why does the denominator stay the same?} The denominator is the \emph{size} of a part. $3$ eighths and $5$ eighths make $8$ eighths altogether: the size of the parts didn't change, only how many there are.`,
      steps: [
        {
          say: r`Now here are the rules. The first: if the denominators are the same, the fraction with the bigger numerator is bigger. The second: if the numerators are the same, the fraction with the smaller denominator is bigger — because its parts are bigger. For example, three quarters is bigger than three sevenths.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) The same denominator: $\frac{5}{8} > \frac{3}{8}$ (bigger numerator)`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`2) The same numerator: $\frac{3}{4} > \frac{3}{7}$ (smaller denominator)`,
              color: BLUE,
            },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`The third rule is about adding. Three eighths plus five eighths. We add the numerators: three plus five is eight. The denominator stays the same — eight. The answer is eight eighths, that is, the whole pizza! Ali and Vali ate all of it.`,
          board: [
            { type: 'formula', latex: r`\frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\frac{3}{8} + \frac{5}{8} = \frac{8}{8} = 1$`, color: GREEN },
          ],
        },
        {
          say: r`Why does the denominator stay the same? The denominator is the “name” of the part — its size. Three eighths and five eighths make eight eighths altogether. Just like three apples and five apples make eight apples. Apples stay apples!`,
          board: [
            { type: 'write', text: r`$3$ apples $+ \ 5$ apples $= 8$ apples` },
            {
              type: 'write',
              text: r`$3$ lots of $\frac{1}{8}$ $+ \ 5$ lots of $\frac{1}{8}$ $= 8$ lots of $\frac{1}{8}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. Three quarters and three sevenths. The numerators are the same. Which one is bigger?`,
          board: [{ type: 'write', text: r`$\frac{3}{4} \ ? \ \frac{3}{7}$`, color: RED }],
          check: {
            question: 'Which statement is correct?',
            choices: [
              r`$\frac{3}{4} > \frac{3}{7}$`,
              r`$\frac{3}{4} < \frac{3}{7}$`,
              r`$\frac{3}{4} = \frac{3}{7}$`,
              'We can’t compare them',
            ],
            answerIndex: 0,
            explanation: r`The numerators are the same ($3$ parts), and quarters are bigger than sevenths: $\frac{3}{4} > \frac{3}{7}$. “$7 > 4$, so $\frac{3}{7}$ is bigger” is a mistake.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{itemize}
\item $\frac{2}{9} + \frac{5}{9} = \frac{2 + 5}{9} = \frac{7}{9}$;
\item $\frac{7}{10} - \frac{3}{10} = \frac{7 - 3}{10} = \frac{4}{10}$;
\item $1 - \frac{3}{8}$: we write the whole as $\frac{8}{8}$: $\ \frac{8}{8} - \frac{3}{8} = \frac{5}{8}$.
\end{itemize}`,
      steps: [
        {
          say: r`Now let's practise. Two ninths plus five ninths: the numerators, two plus five, make seven, and the denominator is nine. The answer is seven ninths. Seven tenths minus three tenths: seven minus three is four. The answer is four tenths.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{2}{9} + \frac{5}{9} = \frac{2 + 5}{9} = \frac{7}{9}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\frac{7}{10} - \frac{3}{10} = \frac{7 - 3}{10} = \frac{4}{10}$`,
              color: GREEN,
            },
            ...strip(-3, 10, 0, 4, GREEN),
            ...strip(-3, 10, 4, 7, RED),
          ],
        },
        {
          say: r`What about subtracting a fraction from a whole? For example, one minus three eighths. We write the whole as eight eighths — a whole pizza is eight slices. Eight eighths minus three eighths is five eighths.`,
          board: [
            { type: 'write', text: r`$1 = \frac{8}{8}$`, color: BLUE },
            {
              type: 'write',
              text: r`$1 - \frac{3}{8} = \frac{8}{8} - \frac{3}{8} = \frac{5}{8}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
            ...strip(-3, 8, 0, 3, RED),
          ],
        },
        {
          say: r`Now you. What is four elevenths plus five elevenths?`,
          board: [{ type: 'write', text: r`$\frac{4}{11} + \frac{5}{11} = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{4}{11} + \frac{5}{11} = \ ?$`,
            choices: [r`$\frac{9}{11}$`, r`$\frac{9}{22}$`, r`$\frac{20}{11}$`, r`$\frac{1}{11}$`],
            answerIndex: 0,
            explanation: r`We add the numerators, and the denominator stays the same: $\frac{4 + 5}{11} = \frac{9}{11}$. ($\frac{9}{22}$ — the denominators were added too; $\frac{20}{11}$ — the numerators were multiplied; $\frac{1}{11}$ — they were subtracted.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Write in order from smallest to largest: $\frac{3}{10}$, $\ \frac{7}{10}$, $\ \frac{1}{10}$.
\end{example}
\begin{solution}
The denominators are the same: $\frac{1}{10} < \frac{3}{10} < \frac{7}{10}$.
\end{solution}
\begin{example}
Find the biggest fraction: $\frac{1}{2}$, $\ \frac{1}{6}$, $\ \frac{1}{4}$.
\end{example}
\begin{solution}
The numerators are the same, so the one with the smallest denominator is the biggest: $\frac{1}{2}$.
\end{solution}
\begin{example}
Work out $\frac{5}{12} + \frac{4}{12}$.
\end{example}
\begin{solution}
$\frac{5 + 4}{12} = \frac{9}{12}$.
\end{solution}
\begin{example}
$\frac{2}{7}$ of a rope was cut off. What fraction of the rope is left?
\end{example}
\begin{solution}
$1 - \frac{2}{7} = \frac{7}{7} - \frac{2}{7} = \frac{5}{7}$.
\end{solution}
\begin{example}
On the first day, some hikers walked $\frac{3}{10}$ of the route, and on the second day $\frac{4}{10}$ of it. What fraction of the route is left?
\end{example}
\begin{solution}
$\frac{3}{10} + \frac{4}{10} = \frac{7}{10}$; $\ \frac{10}{10} - \frac{7}{10} = \frac{3}{10}$.
\end{solution}`,
      steps: [
        {
          say: r`Let's do some examples. The first one: let's write three tenths, seven tenths and one tenth in order from smallest to largest. The denominators are the same, so we only look at the numerators: one, three, seven. The answer: one tenth, three tenths, seven tenths.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\frac{1}{10} < \frac{3}{10} < \frac{7}{10}$`,
              color: GREEN,
            },
            ...strip(1, 10, 0, 1, GREEN, '1/10'),
            ...strip(-1, 10, 0, 3, GREEN, '3/10'),
            ...strip(-3, 10, 0, 7, GREEN, '7/10'),
          ],
        },
        {
          say: r`The second one: one half, one sixth and one quarter. Which one is the biggest? The numerators are the same — look at the denominators.`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{1}{2}$, $\ \frac{1}{6}$, $\ \frac{1}{4}$ — the biggest?`,
              color: BLUE,
            },
          ],
          check: {
            question: 'The biggest fraction is:',
            choices: [r`$\frac{1}{2}$`, r`$\frac{1}{6}$`, r`$\frac{1}{4}$`, 'They are all equal'],
            answerIndex: 0,
            explanation: r`The numerators are the same; the smaller the denominator, the bigger the part. A half is the biggest: $\frac{1}{2} > \frac{1}{4} > \frac{1}{6}$.`,
          },
        },
        {
          say: r`The third one: five twelfths plus four twelfths. Work it out.`,
          board: [{ type: 'write', text: r`3) $\frac{5}{12} + \frac{4}{12} = \ ?$`, color: BLUE }],
          check: {
            question: r`$\frac{5}{12} + \frac{4}{12} = \ ?$`,
            choices: [r`$\frac{9}{12}$`, r`$\frac{9}{24}$`, r`$\frac{20}{12}$`, r`$\frac{1}{12}$`],
            answerIndex: 0,
            explanation: r`$\frac{5 + 4}{12} = \frac{9}{12}$. ($\frac{9}{24}$ — the denominators were added; $\frac{20}{12}$ — the numerators were multiplied; $\frac{1}{12}$ — they were subtracted.)`,
          },
        },
        {
          say: r`The fourth one: two sevenths of a rope were cut off. What fraction of the rope is left? Write the whole rope as seven sevenths.`,
          board: [
            { type: 'write', text: r`4) $1 - \frac{2}{7} = \ ?$`, color: BLUE },
            ...strip(-2, 7, 0, 2, RED),
          ],
          check: {
            question: 'What fraction of the rope is left?',
            choices: [r`$\frac{5}{7}$`, r`$\frac{2}{7}$`, r`$\frac{5}{14}$`, r`$\frac{7}{5}$`],
            answerIndex: 0,
            explanation: r`$1 = \frac{7}{7}$; $\ \frac{7}{7} - \frac{2}{7} = \frac{5}{7}$. ($\frac{2}{7}$ is the part that was cut off; $\frac{5}{14}$ — the denominators were added; $\frac{7}{5}$ — the numerator and the denominator swapped places, and it's even bigger than the whole.)`,
          },
        },
        {
          say: r`The fifth one is a two-step problem. On the first day, some hikers walked three tenths of the route, and on the second day four tenths. What fraction of the route is left?`,
          board: [
            {
              type: 'write',
              text: r`5) $\frac{3}{10}$ and $\frac{4}{10}$ walked, left $= \ ?$`,
              color: BLUE,
            },
            ...strip(-2, 10, 0, 3, BLUE),
            ...strip(-2, 10, 3, 7, GREEN),
          ],
          check: {
            question: 'What fraction of the route is left?',
            choices: [r`$\frac{3}{10}$`, r`$\frac{7}{10}$`, r`$\frac{7}{20}$`, r`$\frac{1}{10}$`],
            answerIndex: 0,
            explanation: r`Walked: $\frac{3}{10} + \frac{4}{10} = \frac{7}{10}$; left: $\frac{10}{10} - \frac{7}{10} = \frac{3}{10}$. ($\frac{7}{10}$ is the part walked; $\frac{7}{20}$ — the denominators were added; $\frac{1}{10} = \frac{4}{10} - \frac{3}{10}$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Adding the denominators too: $\frac{2}{9} + \frac{5}{9} = \frac{7}{18}$ is \emph{wrong}. Check: $\frac{7}{18}$ is less than a half, but $\frac{5}{9}$ is more than a half; the sum can't get smaller when we add! Correct: $\frac{7}{9}$.
\end{remark}
\begin{remark}[Mistake 2]
Thinking “a bigger denominator means a bigger fraction”: $\frac{1}{3} < \frac{1}{5}$ is \emph{wrong}. When we cut into more parts, the parts are smaller: $\frac{1}{3} > \frac{1}{5}$.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first is adding the denominators too: people say two ninths plus five ninths is seven eighteenths. But the denominator is the name of the part. Three apples plus five apples is eight apples — apples stay apples! The correct answer is seven ninths.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{2}{9} + \frac{5}{9} = \frac{7}{18}$ ✗`, color: RED },
            { type: 'write', text: r`$\frac{2}{9} + \frac{5}{9} = \frac{7}{9}$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The second mistake is thinking that if the denominator is bigger, the fraction is bigger too. People say one third is smaller than one fifth, because three is smaller than five. No! If we cut a pizza into five, the slices are small. One third is bigger. If you're not sure — draw a strip.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{1}{3} < \frac{1}{5}$ ✗ $\quad \frac{1}{3} > \frac{1}{5}$ ✓`,
              color: RED,
            },
            ...strip(0, 3, 0, 1, BLUE, '1/3'),
            ...strip(-2.5, 5, 0, 1, BLUE, '1/5'),
          ],
        },
        {
          say: r`You be the judge. Only one of these four statements is correct. Which one? Check each one with the rules.`,
          board: [{ type: 'write', text: 'Which statement is correct?', color: RED }],
          check: {
            question: 'Which statement is correct?',
            choices: [
              r`$\frac{2}{9} + \frac{5}{9} = \frac{7}{18}$`,
              r`$\frac{1}{3} < \frac{1}{5}$`,
              r`$\frac{7}{10} - \frac{3}{10} = \frac{4}{10}$`,
              r`$\frac{4}{8} > \frac{5}{8}$`,
            ],
            answerIndex: 2,
            explanation: r`$\frac{7 - 3}{10} = \frac{4}{10}$ ✓. The others: $\frac{2}{9} + \frac{5}{9} = \frac{7}{9}$ (we don't add the denominators); $\frac{1}{3} > \frac{1}{5}$; $\frac{4}{8} < \frac{5}{8}$ (the same denominator, $4 < 5$).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item The same denominator — the fraction with the bigger numerator is bigger.
\item The same numerator — the fraction with the smaller denominator is bigger.
\item $\frac{a}{n} \pm \frac{b}{n} = \frac{a \pm b}{n}$: the denominator stays the same.
\item A whole: $1 = \frac{n}{n}$.
\end{itemize}
\textbf{Coming next:} finding the whole from a part; in Grade 5 — adding fractions with different denominators.`,
      steps: [
        {
          say: r`Let's sum up. If the denominators are the same, we compare the numerators. If the numerators are the same, the fraction with the smaller denominator is bigger. When we add and subtract, we add or subtract the numerators, and the denominator stays the same. And we write a whole as a fraction with the same numerator as its denominator.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'The same denominator → bigger numerator — bigger fraction' },
            { type: 'write', text: 'The same numerator → smaller denominator — bigger fraction' },
            { type: 'formula', latex: r`\frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$1 = \frac{n}{n}$`, color: GREEN },
          ],
        },
        {
          say: r`At home, cut an apple or some bread into equal pieces and play “who ate how much?” with your family. In the next lesson we'll learn to find the whole from a part. Well done, you worked brilliantly!`,
          board: [{ type: 'write', text: 'Next: the whole from a part', color: GRAY }],
        },
      ],
    },
  ],
};
