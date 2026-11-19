import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** The table of outcomes for two dice: 6 × 6 cells, centered at (0, 0). */
const diceGrid = () => [
  {
    type: 'polygon' as const,
    points: [
      [-3, -3],
      [3, -3],
      [3, 3],
      [-3, 3],
    ] as P[],
  },
  ...[-2, -1, 0, 1, 2].flatMap((k) => [
    { type: 'line' as const, from: [k, -3] as P, to: [k, 3] as P },
    { type: 'line' as const, from: [-3, k] as P, to: [3, k] as P },
  ]),
  { type: 'point' as const, at: [-3.2, -3.8] as P, label: 'Die 1: 1 … 6' },
];

/** Grade 9. Concept lesson: the classical definition of probability — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s3',
  conceptId: 'sat-psda-probability',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'The Classical Definition of Probability',
    objectives: [
      'Distinguish an experiment, an outcome, an event and favorable outcomes',
      'Apply the formula P(A) = m/n for equally likely outcomes',
      'Find the probability of the complement with P(Ā) = 1 − P(A)',
      'Count outcomes correctly in problems with two dice, coins and selections',
      'Recognize the mistake of using outcomes that are not equally likely',
    ],
    prerequisites: ['Fractions', 'Counting: the multiplication principle, combinations'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: counting the options',
        goal: 'Review the multiplication principle and the number of combinations',
        keyPoints: ['Two dice: 6 · 6 = 36', 'C(n, 2) = n(n − 1)/2'],
        exampleIdeas: ['A coin 3 times: 2³ = 8'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Which is the better bet?',
        goal: 'Show that chances need to be measured with a number',
        keyPoints: ['Two dice: a sum of 7 or 8?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Rolling a die',
        goal: 'Notice that the relative frequency gets close to m/n',
        keyPoints: ['"An even number" — 3 outcomes out of 6', 'In 600 rolls ≈ 300 times'],
        exampleIdeas: ['"Greater than 4"'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'The classical definition and its properties',
        goal: 'The definition P(A) = m/n, its conditions and properties; the complement',
        keyPoints: [
          'Equally likely outcomes',
          'P(A) = m/n',
          '0 ≤ P(A) ≤ 1; impossible — 0, certain — 1',
          'P(Ā) = 1 − P(A)',
        ],
        exampleIdeas: ['3 red, 5 blue, 2 green balls: not blue'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'The algorithm',
        goal: 'Describe the outcomes → n → m → divide; the table for two dice',
        keyPoints: ['Are the outcomes equally likely?', 'Count n', 'Count m', 'Check: 0 ≤ P ≤ 1'],
        exampleIdeas: ['Sum 7: 6/36'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Numbers → two dice → "at least one" → combinations → exam',
        keyPoints: [
          '1–30: divisible by 4',
          'Two dice: a sum of 8',
          'A coin 3 times: at least one head',
          '10 boys, 15 girls: both girls',
          '20 tickets, 4 winning, 2 drawn: at least one winning',
        ],
        exampleIdeas: ['7/30', '5/36', '7/8', '0.35', '7/19'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Outcomes that are not equally likely, and ignoring order',
        keyPoints: [
          'Sums 2 … 12 — "11 outcomes"',
          'Counting (2, 6) and (6, 2) as one outcome',
          'A probability greater than 1',
        ],
        exampleIdeas: ['Two coins: one head, one tail → 1/2'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the concept together',
        keyPoints: [
          'P(A) = m/n — only for equally likely outcomes.',
          '0 ≤ P(A) ≤ 1, P(Ā) = 1 − P(A).',
          '"At least one" — through the complement.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{The multiplication principle:} if the first choice can be made in $a$ ways and the second in $b$ ways, then both together can be made in $a \cdot b$ ways. For example, rolling two dice gives $6 \cdot 6 = 36$ outcomes, and tossing a coin three times gives $2^3 = 8$ outcomes.

The number of ways to choose $2$ items out of $n$ when order doesn't matter: $\binom{n}{2} = \frac{n(n - 1)}{2}$. For example, $\binom{10}{2} = 45$.`,
      steps: [
        {
          say: r`Hello! Today we'll learn to measure chance with a number — we'll meet probability. To do that, we first need to be able to count options. Let's recall the multiplication principle: we roll two dice — the first has six outcomes, the second also six, thirty-six pairs in total.`,
          board: [
            { type: 'write', text: 'The multiplication principle', color: BLUE },
            { type: 'write', text: r`Two dice: $6 \cdot 6 = 36$ outcomes` },
            { type: 'write', text: r`$(1, 1),\ (1, 2),\ \ldots,\ (6, 6)$` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`We'll need one more formula: the number of ways to choose two items out of n when order doesn't matter is n times n minus one, divided by two. For example, a pair can be chosen from ten people in forty-five ways.`,
          board: [
            {
              type: 'formula',
              latex: r`\binom{n}{2} = \frac{n(n - 1)}{2},\qquad \binom{10}{2} = \frac{10 \cdot 9}{2} = 45`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. A coin is tossed three times in a row. How many different outcomes can there be — for example, heads, heads, tails?`,
          board: [
            { type: 'write', text: r`A coin $3$ times: number of outcomes $= \ ?$`, color: RED },
          ],
          check: {
            question: r`How many different outcomes are there when a coin is tossed three times?`,
            choices: ['$3$', '$6$', '$8$', '$9$'],
            answerIndex: 2,
            explanation: r`Each toss has $2$ outcomes: $2 \cdot 2 \cdot 2 = 8$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Two friends roll two dice. Ali bets that the sum will be $7$, and Vali bets that it will be $8$. Who has the better chance? Is the answer "the same — it's just one number" correct? Chances must be measured not by eye but with an exact number.`,
      steps: [
        {
          say: r`Now a game. Ali and Vali roll two dice. Ali says the sum will be seven, and Vali says it will be eight. Who has the better chance? Most people answer: "the same". Is that so?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Two dice', color: BLUE },
            { type: 'write', text: r`Ali: sum $= 7$, $\quad$ Vali: sum $= 8$` },
            { type: 'write', text: 'Who has the better chance?', color: RED },
          ],
        },
        {
          say: r`Questions like this are asked every day in insurance, weather forecasting and quality control. They must be answered not by eye but with an exact number. That number is the probability. By the end of the lesson we'll settle Ali and Vali's argument exactly.`,
          board: [
            { type: 'write', text: 'We measure chances with a number', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Rolling one die has $6$ outcomes, and none of them has an advantage over the others. The event "an even number comes up" has $3$ favorable outcomes ($2$, $4$, $6$). If we actually roll a die $600$ times, an even number comes up about $300$ times: the relative frequency is close to $\frac{300}{600} = \frac{1}{2}$. This number matches the share of favorable outcomes: $\frac{3}{6} = \frac{1}{2}$.`,
      steps: [
        {
          say: r`Let's start with a die. One die has six outcomes, from one to six, and none has an advantage — the die is fair. The event "an even number comes up" corresponds to three outcomes: two, four, six. Such outcomes are called favorable.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Outcomes: $1,\ 2,\ 3,\ 4,\ 5,\ 6$ — $6$`, color: BLUE },
            { type: 'write', text: r`"Even": $2,\ 4,\ 6$ — $3$ favorable` },
          ],
        },
        {
          say: r`Now an experiment. Suppose we rolled the die six hundred times — an even number came up about three hundred times. The relative frequency is three hundred out of six hundred, that is, one half. Look: that's exactly the share of favorable outcomes — three out of six! The more trials, the closer the frequency gets to this number.`,
          board: [
            { type: 'write', text: r`$600$ rolls: even $\approx 300$ times` },
            { type: 'formula', latex: r`\frac{300}{600} \approx \frac{1}{2} = \frac{3}{6}` },
            { type: 'write', text: 'The share of favorable outcomes!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now on your own: what number measures the chance that the die shows a number greater than four? Count the favorable outcomes.`,
          board: [{ type: 'write', text: r`"Greater than $4$" — ?`, color: RED }],
          check: {
            question: r`The probability that the die shows a number greater than $4$:`,
            choices: [r`$\frac{1}{2}$`, r`$\frac{1}{3}$`, r`$\frac{2}{3}$`, r`$\frac{1}{6}$`],
            answerIndex: 1,
            explanation: r`The favorable outcomes are $5$ and $6$ — there are $2$ of them, out of $6$: $\frac{2}{6} = \frac{1}{3}$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Suppose an experiment has $n$ \textbf{equally likely} outcomes, and $m$ of them are \textbf{favorable} to the event $A$. Then the \textbf{probability} of the event $A$ is
\[ P(A) = \frac{m}{n}. \]
\end{definition}
\begin{property}
1) $0 \le m \le n$, so $0 \le P(A) \le 1$. 2) An impossible event ($m = 0$): $P = 0$; a certain event ($m = n$): $P = 1$. 3) The event $\bar{A}$, the \textbf{complement} of $A$ ("$A$ does not happen"), has the remaining $n - m$ outcomes as favorable:
\[ P(\bar{A}) = \frac{n - m}{n} = 1 - P(A). \]
\end{property}
\begin{example}
A bag has $3$ red, $5$ blue and $2$ green balls. $P(\text{blue}) = \frac{5}{10} = \frac{1}{2}$, $\ P(\text{not blue}) = 1 - \frac{1}{2} = \frac{1}{2}$.
\end{example}`,
      steps: [
        {
          say: r`Now the exact definition. Suppose an experiment has n equally likely outcomes, and m of them are favorable to the event A. The probability of A is m divided by n. Careful: the words "equally likely" are very important — no outcome may have an advantage over the others.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The classical definition', color: BLUE },
            { type: 'formula', latex: r`P(A) = \frac{m}{n}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$n$ — all equally likely outcomes` },
            { type: 'write', text: r`$m$ — outcomes favorable to $A$` },
          ],
        },
        {
          say: r`The properties follow from the definition. m lies between zero and n, so the probability lies between zero and one. An impossible event — for example, rolling a seven on a die — has probability zero. A certain one — rolling a number no greater than six — has probability one. And the complement has the remaining outcomes as favorable: its probability is one minus P of A.`,
          board: [
            { type: 'write', text: r`$0 \le P(A) \le 1$` },
            { type: 'write', text: r`Impossible: $P = 0$, certain: $P = 1$` },
            { type: 'formula', latex: r`P(\bar{A}) = \frac{n - m}{n} = 1 - P(A)` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. A bag has three red, five blue and two green balls. One ball is drawn at random. What is the probability that it's not blue?`,
          board: [
            {
              type: 'write',
              text: r`$3$ red, $5$ blue, $2$ green: $\ P(\text{not blue})$`,
              color: RED,
            },
          ],
          check: {
            question: r`The probability that the ball drawn is not blue:`,
            choices: [r`$\frac{1}{2}$`, r`$\frac{3}{10}$`, r`$\frac{1}{5}$`, r`$\frac{2}{5}$`],
            answerIndex: 0,
            explanation: r`There are $3 + 2 = 5$ balls that aren't blue, out of $10$: $\frac{5}{10} = \frac{1}{2}$ (or $1 - \frac{5}{10}$).`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[computing a probability]
\begin{enumerate}
\item Describe the outcomes of the experiment and check that they are \emph{equally likely}.
\item Find the number of all outcomes $n$ (listing, the multiplication principle, a table, combinations).
\item Find the number of favorable outcomes $m$.
\item $P = \frac{m}{n}$; check that the answer lies between $0$ and $1$.
\end{enumerate}
\end{rule}
The outcomes for two dice are conveniently shown in a $6 \times 6$ table: $(a, b)$, where $a$ is the number on the first die and $b$ on the second. The cells with a sum of $7$ lie on a diagonal: $(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)$.`,
      steps: [
        {
          say: r`Now the algorithm. First: describe the outcomes and check that they're equally likely. Second: count all the outcomes. Third: count the favorable ones. Fourth: divide, and check that the answer lies between zero and one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Equally likely outcomes?', color: RED },
            { type: 'write', text: r`2) $n$ — all outcomes`, color: BLUE },
            { type: 'write', text: r`3) $m$ — favorable outcomes`, color: BLUE },
            { type: 'write', text: r`4) $P = \frac{m}{n}$, $\ 0 \le P \le 1$`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For two dice, let's show the outcomes in a table: six rows, six columns, thirty-six cells. The cells with a sum of seven lie on one diagonal: one and six, two and five, and so on up to six and one. Count them.`,
          board: [
            ...diceGrid(),
            { type: 'line', from: [-2.5, 2.5], to: [2.5, -2.5], color: RED },
            { type: 'write', text: r`$n = 36$; sum $7$: $(1, 6),\ (2, 5),\ \ldots,\ (6, 1)$` },
          ],
          check: {
            question: r`The probability that the sum of two dice is $7$:`,
            choices: [r`$\frac{1}{11}$`, r`$\frac{7}{36}$`, r`$\frac{1}{6}$`, r`$\frac{1}{12}$`],
            answerIndex: 2,
            explanation: r`There are $6$ favorable cells: $\frac{6}{36} = \frac{1}{6}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
A number is chosen at random from $1$ to $30$. What is the probability that it is divisible by $4$?
\end{example}
\begin{solution}
$4, 8, \ldots, 28$ — $7$ numbers. $P = \frac{7}{30}$.
\end{solution}
\begin{example}
Two dice: the probability that the sum is $8$. Ali and Vali's argument.
\end{example}
\begin{solution}
$(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)$ — $5$ outcomes: $P(8) = \frac{5}{36}$. $P(7) = \frac{6}{36}$ — Ali has the better chance.
\end{solution}
\begin{example}
A coin is tossed $3$ times. Find the probability of getting at least one head.
\end{example}
\begin{solution}
The complement is "no heads at all": one outcome (TTT). $P = 1 - \frac{1}{8} = \frac{7}{8}$.
\end{solution}
\begin{example}
A class has $10$ boys and $15$ girls. $2$ people are chosen at random for classroom duty. Find the probability that both are girls.
\end{example}
\begin{solution}
$n = \binom{25}{2} = \frac{25 \cdot 24}{2} = 300$, $\ m = \binom{15}{2} = \frac{15 \cdot 14}{2} = 105$. $\ P = \frac{105}{300} = \frac{7}{20} = 0.35$.
\end{solution}
\begin{example}[exam level]
Out of $20$ lottery tickets, $4$ are winning. $2$ tickets are drawn at random. Find the probability that at least one of them is winning.
\end{example}
\begin{solution}
The complement is that both tickets are losing: $\frac{\binom{16}{2}}{\binom{20}{2}} = \frac{120}{190} = \frac{12}{19}$. $\ P = 1 - \frac{12}{19} = \frac{7}{19}$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: a number is chosen from one to thirty; what is the probability that it's divisible by four? There are thirty outcomes in all. The favorable ones: four, eight and so on up to twenty-eight — seven numbers. The probability is seven thirtieths.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $n = 30$; $\ 4, 8, \ldots, 28$ — $m = 7$`, color: BLUE },
            { type: 'write', text: r`$P = \frac{7}{30}$`, color: GREEN },
          ],
        },
        {
          say: r`The second is Ali and Vali's argument. The cells with a sum of eight also lie on a diagonal, but it's shorter: two and six, three and five, four and four, five and three, six and two. Count them and compare with seven.`,
          board: [
            ...diceGrid(),
            { type: 'line', from: [-2.5, 2.5], to: [2.5, -2.5], color: RED },
            { type: 'line', from: [-1.5, 2.5], to: [2.5, -1.5], color: GREEN },
            {
              type: 'write',
              text: r`2) Sum $8$: $(2, 6),\ (3, 5),\ (4, 4),\ (5, 3),\ (6, 2)$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`The probability of a sum of $8$, and the winner of the argument:`,
            choices: [
              r`$\frac{5}{36}$ — Ali has the better chance`,
              r`$\frac{1}{6}$ — the chances are equal`,
              r`$\frac{5}{36}$ — Vali has the better chance`,
              r`$\frac{1}{11}$ — the chances are equal`,
            ],
            answerIndex: 0,
            explanation: r`$P(8) = \frac{5}{36} < P(7) = \frac{6}{36}$ — Ali wins.`,
          },
        },
        {
          say: r`The third: a coin is tossed three times; find the probability of getting at least one head. When you see the words "at least one", think of the complement right away: no heads at all — that's just one outcome: tails, tails, tails. Its probability is one eighth, so the answer is seven eighths.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $n = 2^3 = 8$; "at least one head"`, color: BLUE },
            { type: 'write', text: r`$\bar{A}$: "no heads" — TTT, $\ P(\bar{A}) = \frac{1}{8}$` },
            { type: 'write', text: r`$P(A) = 1 - \frac{1}{8} = \frac{7}{8}$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The fourth uses combinations. Ten boys and fifteen girls, and two people are chosen at random. The number of all pairs is twenty-five choose two: three hundred. The pairs where both are girls: fifteen choose two, one hundred five. The probability is one hundred five over three hundred, which simplifies to seven twentieths, that is, zero point three five.`,
          board: [
            {
              type: 'write',
              text: r`4) $n = \binom{25}{2} = 300$, $\ m = \binom{15}{2} = 105$`,
              color: BLUE,
            },
            { type: 'write', text: r`$P = \frac{105}{300} = \frac{7}{20} = 0.35$`, color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. Out of twenty tickets, four are winning, and two tickets are drawn. What is the probability that at least one is winning? "At least one" again — so the complement: both are losing. There are sixteen losing tickets. Compute it.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $20$ tickets, $4$ winning, $2$ drawn`, color: BLUE },
            {
              type: 'write',
              text: r`$\bar{A}$: both losing: $\ \frac{\binom{16}{2}}{\binom{20}{2}} = \frac{120}{190}$`,
            },
            { type: 'formula', latex: r`P(A) = 1 - \frac{120}{190} = \ ?` },
          ],
          check: {
            question: r`The probability that at least one ticket is winning:`,
            choices: [r`$\frac{1}{5}$`, r`$\frac{12}{19}$`, r`$\frac{7}{19}$`, r`$\frac{2}{5}$`],
            answerIndex: 2,
            explanation: r`$1 - \frac{120}{190} = \frac{70}{190} = \frac{7}{19}$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Using outcomes that are not equally likely. "The sum of two dice is from $2$ to $12$ — $11$ outcomes, $P(7) = \frac{1}{11}$" is \emph{wrong}: a sum of $7$ comes up in six ways and $12$ in one way, so these outcomes are not equally likely.
\end{remark}
\begin{remark}[mistake 2]
Ignoring order: $(2, 6)$ and $(6, 2)$ are different outcomes (the first die shows $2$ or $6$).
\end{remark}
\begin{remark}[mistake 3]
If a probability comes out greater than $1$ or negative, there's a mistake in the calculation. Most often $m$ and $n$ have been mixed up.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The most famous one is counting outcomes that aren't equally likely. The sum of two dice is from two to twelve — eleven values. "So the probability of a seven is one eleventh" — wrong! Seven comes up in six ways, but twelve in only one: six and six.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`"Sums $2, \ldots, 12$ — $11$ outcomes, $P(7) = \frac{1}{11}$" ✗`,
              color: RED,
            },
            { type: 'write', text: r`$7$ — in $6$ ways, $\ 12$ — in $1$ way`, color: GREEN },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The second mistake is ignoring order. Two on the first die and six on the second, and the other way round, are two different outcomes. Imagine dice of two colors, red and blue — then the difference is obvious. The sign of the third mistake: if a probability is greater than one, m and n have been mixed up.`,
          board: [
            { type: 'write', text: r`$(2, 6) \ne (6, 2)$ — two different outcomes`, color: RED },
            {
              type: 'write',
              text: r`$P > 1$ or $P < 0$ — there's a mistake somewhere!`,
              color: RED,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. Two coins are tossed. What is the probability that one shows heads and the other shows tails? List the outcomes, taking order into account.`,
          board: [{ type: 'write', text: r`Two coins: "one H, one T"`, color: RED }],
          check: {
            question: r`The probability that, when two coins are tossed, one shows heads and the other tails:`,
            choices: [r`$\frac{1}{3}$`, r`$\frac{1}{4}$`, r`$\frac{1}{2}$`, r`$\frac{2}{3}$`],
            answerIndex: 2,
            explanation: r`The outcomes: HH, HT, TH, TT — $4$ equally likely ones. Favorable: HT, TH. $P = \frac{2}{4} = \frac{1}{2}$ (counting "$3$ outcomes" is mistake 1).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $P(A) = \frac{m}{n}$; $n$ — all \emph{equally likely} outcomes, $m$ — the favorable ones.
\item $0 \le P(A) \le 1$; an impossible event — $0$, a certain one — $1$.
\item $P(\bar{A}) = 1 - P(A)$; "at least one" problems are solved through the complement.
\item Counting outcomes: the multiplication principle, a table, $\binom{n}{2}$.
\end{itemize}
\textbf{Next:} the union and intersection of events, independent events, geometric probability, relative frequency.`,
      steps: [
        {
          say: r`Let's sum up. Probability is the ratio of the number of favorable outcomes to the number of all equally likely outcomes. It's always between zero and one. When you see the words "at least one", switch to the complement. And always check: are the outcomes really equally likely?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`P(A) = \frac{m}{n},\qquad P(\bar{A}) = 1 - P(A)` },
            { type: 'box', color: RED },
            { type: 'write', text: 'The outcomes must be equally likely!', color: RED },
          ],
        },
        {
          say: r`Probability problems appear on the National Certificate exam every year, and they usually bring a lot of points — but only to those who count carefully. In the next lessons we'll learn the addition and multiplication rules for probabilities. Good luck!`,
          board: [
            { type: 'write', text: 'Next: the union and intersection of events' },
            { type: 'write', text: '"At least one" → the complement', color: GREEN },
          ],
        },
      ],
    },
  ],
};
