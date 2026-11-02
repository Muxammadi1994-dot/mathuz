import type { GoldenLesson } from '../index';
import type { BoardAction } from '../../features/stage';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Balls in a bag: each ball is a small circle with the letter of its colour (R — red, B — blue). */
function bag(red: number, blue: number): BoardAction[] {
  const out: BoardAction[] = [
    {
      type: 'polygon',
      points: [
        [-5, -4],
        [5, -4],
        [5, 1],
        [-5, 1],
      ],
    },
  ];
  for (let i = 0; i < red + blue; i++) {
    const x = -4 + (i % 5) * 2;
    const y = i < 5 ? -0.5 : -2.7;
    out.push({ type: 'circle', center: [x, y], r: 0.8 });
    out.push({ type: 'point', at: [x, y], label: i < red ? 'R' : 'B' });
  }
  return out;
}

/** Two dice: a 6×6 grid (column — 1st die, row — 2nd die); the cells with sum 7 are marked. */
function diceGrid(): BoardAction[] {
  const out: BoardAction[] = [];
  for (let k = 0; k <= 6; k++) {
    out.push({ type: 'line', from: [-3 + k, -3.5], to: [-3 + k, 2.5] });
    out.push({ type: 'line', from: [-3, -3.5 + k], to: [3, -3.5 + k] });
  }
  for (let i = 1; i <= 6; i++) {
    out.push({ type: 'point', at: [-3.5 + i, 3], label: String(i) });
    out.push({ type: 'point', at: [-3.8, 3 - i], label: String(i) });
    out.push({ type: 'point', at: [-3.5 + i, 3 - (7 - i)], label: '7' });
  }
  return out;
}

/** Grade 6. Random events and probability (the classical definition) — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s6',
  locale: 'en',
  grade: 6,
  plan: {
    title: 'Random events and probability',
    objectives: [
      'Tell certain, impossible and random events apart',
      'List all the equally likely outcomes of an experiment',
      'Calculate the probability of an event with the formula P(A) = m/n',
      'Understand that a probability lies between 0 and 1 and use this to check an answer',
      'Solve problems about two dice, balls and cards',
    ],
    prerequisites: ['Fractions and simplifying them', 'Ratio', 'Factors and multiples'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: part and whole',
        goal: 'Refresh writing a part of a whole as a fraction and simplifying fractions',
        keyPoints: ['3 balls out of 8 — the fraction 3/8', 'Simplifying a fraction: 3/6 = 1/2'],
        exampleIdeas: ['3/8', '6/20 = 3/10'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this? A fair game',
        goal: 'Questions about chance: who starts, which colour comes out more often',
        keyPoints: [
          'Tossing a coin is fair',
          'A bag has 3 red and 5 blue balls: which is more likely?',
        ],
        exampleIdeas: ['a coin: heads or tails', '3 red and 5 blue balls'],
      },
      {
        id: 'events',
        kind: 'define',
        title: 'Random, certain and impossible events',
        goal: 'Tell the types of events apart using a dice',
        keyPoints: [
          'If the outcome cannot be predicted, the event is random',
          'Always happens — a certain event',
          'Never happens — an impossible event',
        ],
        exampleIdeas: ['rolling a 5 — random', 'less than 7 — certain', 'rolling a 7 — impossible'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Equally likely outcomes',
        goal: 'Count outcomes and notice that over many trials the frequency gets close to the fraction',
        keyPoints: [
          'A coin: 2 outcomes, a dice: 6 outcomes',
          'In 600 rolls, a 6 comes up about 100 times',
          'Chance = the fraction of favourable outcomes',
        ],
        exampleIdeas: ['600 ÷ 6 = 100', '3 even numbers out of 6'],
      },
      {
        id: 'definition',
        kind: 'define',
        title: 'The definition of probability',
        goal: 'The classical definition P(A) = m/n and 0 ≤ P(A) ≤ 1',
        keyPoints: [
          'n — the number of all equally likely outcomes',
          'm — the number of outcomes favourable to A',
          'P(A) = m/n, 0 ≤ P(A) ≤ 1',
          'A certain event has probability 1, an impossible one 0',
        ],
        exampleIdeas: ['P(red) = 3/8', 'P(even) = 3/6 = 1/2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to olympiad',
        goal: 'A staircase: balls → cards → two dice → reverse problem',
        keyPoints: [
          'Pencils of three colours',
          'Cards numbered 1 to 20',
          'Two dice, sum 7',
          'The probability is given, the number of balls is unknown',
        ],
        exampleIdeas: [
          '5 red, 3 blue, 2 green → 1/2',
          'multiple of 3 → 3/10',
          '6/36 = 1/6',
          '4/(4 + b) = 1/3 → b = 8',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Dividing by the remaining outcomes (3/5 instead of 3/8)',
          'Counting «sum 7» with two dice as a single outcome',
          'A probability greater than 1 is a sign of a mistake',
        ],
        exampleIdeas: ['3/5 ✗ → 3/8 ✓', '1/11 ✗ → 1/6 ✓'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together and link them to the next topics',
        keyPoints: [
          'An event whose outcome cannot be predicted is random; a certain event has probability 1 and an impossible event has probability 0.',
          'When outcomes are equally likely, P(A) = m/n, where n is the number of all outcomes and m is the number of outcomes favourable to A.',
          'A probability is always between 0 and 1; divide the favourable outcomes by all the outcomes, and with two dice count 36 outcomes.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`We write a part of a whole as a fraction: the denominator shows how many equal parts the whole is split into, and the numerator shows how many of them are taken.
\begin{example}
A bag holds $8$ balls, and $3$ of them are red. What fraction of all the balls are red?
\end{example}
\begin{solution}
$\frac{3}{8}$ of them.
\end{solution}
We simplify a fraction by dividing the numerator and the denominator by the same number: $\frac{3}{6} = \frac{1}{2}$, $\ \frac{6}{20} = \frac{3}{10}$.`,
      steps: [
        {
          say: r`Hello! Today we're starting a really interesting part of maths — the science of chance. First, let's remember fractions. Look, there are eight balls in this bag: three red and five blue. The red ones are three eighths of all the balls.`,
          board: [
            { type: 'write', text: 'Part and whole', color: BLUE },
            ...bag(3, 5),
            { type: 'write', text: r`Red: $\frac{3}{8}$, blue: $\frac{5}{8}$` },
          ],
        },
        {
          say: r`Let's also remember simplifying: we divide the numerator and the denominator by the same number. Go on, simplify six twentieths!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{3}{6} = \frac{1}{2}$`, color: GREEN },
            { type: 'write', text: r`$\frac{6}{20} = \ ?$`, color: RED },
          ],
          check: {
            question: r`Simplify the fraction $\frac{6}{20}$.`,
            choices: [r`$\frac{3}{10}$`, r`$\frac{1}{3}$`, r`$\frac{3}{20}$`, r`$\frac{2}{5}$`],
            answerIndex: 0,
            explanation: r`Divide the numerator and the denominator by $2$: $\frac{6}{20} = \frac{3}{10}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`In everyday life lots of things depend on chance: which side a coin lands on, whether it will rain tomorrow, whether a lottery ticket wins. We can't say for sure what will happen, but we can measure \emph{how likely} it is with a number.
\begin{example}
A bag holds $3$ red and $5$ blue balls. One ball is taken out at random. Which colour is more likely to come out?
\end{example}
There are more blue balls, so a blue ball is more likely. Today we will learn to express this chance as an exact number.`,
      steps: [
        {
          say: r`Before a football match the referee tosses a coin. Why a coin? Because heads and tails are equally likely — that's fair. But nobody can say in advance which side the coin will land on.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A coin: heads or tails?', color: BLUE },
            { type: 'circle', center: [-3, -1], r: 2 },
            { type: 'point', at: [-3, -1], label: 'heads' },
            { type: 'circle', center: [3, -1], r: 2 },
            { type: 'point', at: [3, -1], label: 'tails' },
          ],
        },
        {
          say: r`Now back to the bag: three red balls and five blue. If we close our eyes and take one ball, which colour do you think is more likely? Blue, of course — there are more of them. But how much more likely? Can we measure that with a number?`,
          board: [
            { type: 'newPage' },
            ...bag(3, 5),
            { type: 'write', text: 'Which colour is more likely?', color: RED },
          ],
        },
      ],
    },
    /* 3. events */
    {
      materialLatex: r`\begin{definition}
If the result of an experiment cannot be predicted, an event that may or may not happen is called a \textbf{random event}. An event that always happens in the experiment is called \textbf{certain}, and an event that never happens is called \textbf{impossible}.
\end{definition}
\begin{example}
A dice (with $1$ to $6$ dots on its faces) is rolled.
\begin{itemize}
\item «a $5$ is rolled» is a random event;
\item «a number less than $7$ is rolled» is a certain event;
\item «a $7$ is rolled» is an impossible event.
\end{itemize}
\end{example}`,
      steps: [
        {
          say: r`First let's sort events into types. We roll a dice: its faces show one to six dots. "We roll a five" — it may happen or it may not. An event like this is called random.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Dice: $1, 2, 3, 4, 5, 6$', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-2, -4],
                [2, -4],
                [2, 0],
                [-2, 0],
              ],
            },
            { type: 'point', at: [-1, -1], label: '' },
            { type: 'point', at: [1, -1], label: '' },
            { type: 'point', at: [0, -2], label: '' },
            { type: 'point', at: [-1, -3], label: '' },
            { type: 'point', at: [1, -3], label: '' },
            { type: 'write', text: '«a $5$ is rolled» — random' },
          ],
        },
        {
          say: r`"We roll a number less than seven" — that always happens, because the biggest number on a dice is six. This is a certain event. But "we roll a seven" never happens — it's an impossible event.`,
          board: [
            { type: 'write', text: '«less than $7$» — certain', color: GREEN },
            { type: 'write', text: '«a $7$ is rolled» — impossible', color: RED },
          ],
        },
        {
          say: r`Now you sort one. Read the event and think: does it always happen, never happen, or sometimes happen and sometimes not?`,
          board: [],
          check: {
            question: 'A dice is rolled. What kind of event is «an even number is rolled»?',
            choices: ['Random', 'Certain', 'Impossible'],
            answerIndex: 0,
            explanation: r`An even number ($2, 4, 6$) may or may not come up, so the event is random.`,
          },
        },
      ],
    },
    /* 4. discover */
    {
      materialLatex: r`The outcomes of an experiment are called \textbf{equally likely} if there is no reason for any of them to happen more often than the others. Tossing a coin has $2$ equally likely outcomes, and rolling a dice has $6$.

Let's roll a dice many times. For example, in $600$ rolls each number comes up about $600 \div 6 = 100$ times, and an even number comes up about $300$ times, that is, in half of the rolls. So the chance of the event «an even number» is measured by the fraction $\frac{3}{6} = \frac{1}{2}$: $3$ of the $6$ outcomes are «favourable» to it.`,
      steps: [
        {
          say: r`When we roll a dice there are six possible outcomes, and none of them has an "advantage" over the others — they are equally likely. If we roll the dice six hundred times, about how many times do you think each number will come up?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '6 equally likely outcomes', color: BLUE },
            { type: 'write', text: 'We roll $600$ times' },
            { type: 'write', text: r`Each number $\approx 600 \div 6 = 100$ times` },
          ],
        },
        {
          say: r`There are three even numbers: two, four and six. So an even number comes up about three hundred times — in half of the rolls. Three of the six outcomes are "favourable" to us, so the fraction is three sixths, or one half. This fraction is the measure of the chance!`,
          board: [
            { type: 'write', text: r`Even: $2, 4, 6$ — $3$ outcomes` },
            {
              type: 'write',
              text: r`$\approx 300$ times, fraction $\frac{3}{6} = \frac{1}{2}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`If a dice is rolled $600$ times, about how many times will «a number greater than $5$» come up?`,
            choices: [r`$100$`, r`$200$`, r`$300$`, r`$500$`],
            answerIndex: 0,
            explanation: r`Only $6$ is greater than $5$ — one outcome. $600 \div 6 = 100$ times.`,
          },
        },
      ],
    },
    /* 5. definition */
    {
      materialLatex: r`\begin{definition}[probability]
Suppose all the outcomes of an experiment are equally likely. The \textbf{probability} of an event $A$ is the number
\[ P(A) = \frac{m}{n}, \]
where $n$ is the number of all outcomes and $m$ is the number of outcomes favourable to $A$.
\end{definition}
Always $0 \le m \le n$, so $0 \le P(A) \le 1$. For a certain event $m = n$ and $P = 1$; for an impossible event $m = 0$ and $P = 0$.
\begin{rule}
\begin{enumerate}
\item Count all the equally likely outcomes: $n$.
\item Count the outcomes favourable to the event: $m$.
\item Write $P(A) = \frac{m}{n}$ and simplify the fraction.
\end{enumerate}
\end{rule}
\begin{example}
One ball is taken from $3$ red and $5$ blue balls: $n = 8$, $m = 3$, $P(\text{red}) = \frac{3}{8}$.
\end{example}`,
      steps: [
        {
          say: r`Now the definition. The probability of an event is the number of favourable outcomes divided by the number of all outcomes. In letters: $P(A) = \frac{m}{n}$. The P comes from the word "probability".`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Probability', color: BLUE },
            { type: 'formula', latex: r`P(A) = \frac{m}{n}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$n$ — all outcomes, $m$ — favourable outcomes` },
          ],
        },
        {
          say: r`There can't be more favourable outcomes than all the outcomes, so a probability is between zero and one. For a certain event every outcome is favourable — the probability is one. For an impossible event there are no favourable outcomes — the probability is zero.`,
          board: [
            { type: 'formula', latex: r`0 \le P(A) \le 1` },
            { type: 'line', from: [-6, -4], to: [6, -4] },
            { type: 'point', at: [-6, -4], label: '0' },
            { type: 'point', at: [0, -4], label: '1/2' },
            { type: 'point', at: [6, -4], label: '1' },
          ],
        },
        {
          say: r`Back to the balls in the bag: eight altogether, three of them red. Work out the probability of taking a red ball. What about a blue one?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$n = 8$, red: $m = 3$` },
            { type: 'write', text: r`$P(\text{red}) = \ ?$`, color: RED },
          ],
          check: {
            question: r`One ball is taken from $3$ red and $5$ blue balls. What is the probability that it is blue?`,
            choices: [r`$\frac{5}{8}$`, r`$\frac{3}{8}$`, r`$\frac{5}{3}$`, r`$\frac{1}{5}$`],
            answerIndex: 0,
            explanation: r`All outcomes $n = 8$, favourable (blue) $m = 5$: $P = \frac{5}{8}$. For red it is $\frac{3}{8}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
A box holds $5$ red, $3$ blue and $2$ green pencils. What is the probability that a pencil taken at random is red?
\end{example}
\begin{solution}
$n = 5 + 3 + 2 = 10$, $m = 5$, $P = \frac{5}{10} = \frac{1}{2}$.
\end{solution}
\begin{example}
One card is taken from $20$ cards numbered $1$ to $20$. Find the probability that its number is a multiple of $3$.
\end{example}
\begin{solution}
Multiples of $3$: $3, 6, 9, 12, 15, 18$, so $m = 6$. $P = \frac{6}{20} = \frac{3}{10}$.
\end{solution}
\begin{example}
Two dice are rolled. Find the probability that the total score is $7$.
\end{example}
\begin{solution}
The first dice has $6$ outcomes and the second has $6$: altogether $n = 6\cdot 6 = 36$ pairs. Sum $7$: $(1;6), (2;5), (3;4), (4;3), (5;2), (6;1)$, so $m = 6$. $P = \frac{6}{36} = \frac{1}{6}$.
\end{solution}
\begin{example}[olympiad]
A bag holds $4$ red balls and some blue balls. The probability of taking a red ball is $\frac{1}{3}$. How many blue balls are in the bag?
\end{example}
\begin{solution}
Let there be $b$ blue balls: $\frac{4}{4 + b} = \frac{1}{3}$, $4 + b = 12$, $b = 8$.
\end{solution}`,
      steps: [
        {
          say: r`A staircase of examples. First: a box has five red, three blue and two green pencils. First we count all the outcomes — ten pencils. There are five red ones. The probability is five tenths, that is, one half.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $5$ red, $3$ blue, $2$ green', color: BLUE },
            { type: 'write', text: r`$n = 10$, $m = 5$` },
            { type: 'write', text: r`$P = \frac{5}{10} = \frac{1}{2}$`, color: GREEN },
          ],
        },
        {
          say: r`Second: cards numbered one to twenty. Let's count the multiples of three: 3, 6, 9, 12, 15, 18 — six of them. There are twenty outcomes altogether. Work out the probability and simplify it.`,
          board: [
            { type: 'write', text: '2) Cards $1$–$20$, multiple of $3$', color: BLUE },
            { type: 'write', text: r`$3, 6, 9, 12, 15, 18$: $m = 6$, $n = 20$` },
          ],
          check: {
            question: r`A card is taken from cards numbered $1$ to $20$. What is the probability that its number is a multiple of $3$?`,
            choices: [r`$\frac{3}{10}$`, r`$\frac{1}{3}$`, r`$\frac{6}{14}$`, r`$\frac{3}{20}$`],
            answerIndex: 0,
            explanation: r`$m = 6$, $n = 20$: $P = \frac{6}{20} = \frac{3}{10}$.`,
          },
        },
        {
          say: r`The third is harder: two dice are rolled — what is the probability that the total is seven? Let's draw a table: the columns are the first dice, the rows are the second. Each cell is one outcome — six times six, thirty-six altogether.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) Two dice, total $7$', color: BLUE },
            ...diceGrid(),
          ],
        },
        {
          say: r`I've marked the cells where the total is seven — they lie on a diagonal, and there are six of them: one and six, two and five, and so on. So the probability is six out of thirty-six, that is, one sixth.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(1;6), (2;5), (3;4), (4;3), (5;2), (6;1)$` },
            { type: 'write', text: r`$n = 6\cdot 6 = 36$, $m = 6$` },
            { type: 'write', text: r`$P = \frac{6}{36} = \frac{1}{6}$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`And an olympiad question — a reverse problem. A bag has four red balls and some blue ones, and the probability of red is one third. Let's call the number of blue balls b and form an equation: four divided by four plus b equals one third.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $4$ red, $b$ blue, $P(\text{red})$`, color: BLUE },
            { type: 'formula', latex: r`\frac{4}{4 + b} = \frac{1}{3}` },
            { type: 'write', text: r`$4 + b = 12$` },
          ],
          check: {
            question: r`If $\frac{4}{4 + b} = \frac{1}{3}$, how many blue balls are in the bag?`,
            choices: [r`$8$`, r`$12$`, r`$9$`, r`$4$`],
            answerIndex: 0,
            explanation: r`There must be $3\cdot 4 = 12$ balls altogether, so there are $12 - 4 = 8$ blue balls.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Dividing the favourable outcomes by the \emph{remaining} outcomes. With $3$ red and $5$ blue balls, $P(\text{red}) = \frac{3}{5}$ is \emph{wrong}: the denominator is \textbf{all} the outcomes, $P = \frac{3}{8}$.
\end{remark}
\begin{remark}[Mistake 2]
Counting the totals of two dice as outcomes. There are $11$ possible totals from $2$ to $12$, but they are not equally likely: $2$ comes only from $(1;1)$, while $7$ comes up in $6$ ways. So $P = \frac{1}{11}$ is \emph{wrong}; $P = \frac{6}{36} = \frac{1}{6}$.
\end{remark}
\begin{remark}[Mistake 3]
A probability greater than $1$ or negative means there is a mistake in the working: perhaps $m$ and $n$ have been swapped.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: dividing the favourable outcomes by the rest. Three red, five blue — and people write the probability of red as three fifths. No! The denominator is all the balls — eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$P(\text{red}) = \frac{3}{5}$ ✗`, color: RED },
            { type: 'write', text: r`$P(\text{red}) = \frac{3}{8}$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake: counting totals with two dice. The total can be two to twelve — eleven values, so people say one eleventh. But they aren't equally likely: two comes up in only one way, while seven comes up in six ways!`,
          board: [
            { type: 'write', text: r`$P(\text{total } 7) = \frac{1}{11}$ ✗`, color: RED },
            { type: 'write', text: r`$P = \frac{6}{36} = \frac{1}{6}$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third warning sign: if your answer comes out greater than one, you have probably swapped the numerator and the denominator. Now find which answer can never be a probability.`,
          board: [{ type: 'write', text: r`$0 \le P \le 1$ — check it!`, color: RED }],
          check: {
            question: 'Which number cannot be the probability of any event?',
            choices: [r`$\frac{7}{5}$`, r`$\frac{5}{7}$`, r`$0$`, r`$1$`],
            answerIndex: 0,
            explanation: r`A probability lies between $0$ and $1$, and $\frac{7}{5} > 1$. $0$ and $1$ are the probabilities of impossible and certain events.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Events: random, certain ($P = 1$), impossible ($P = 0$).
\item With equally likely outcomes $P(A) = \frac{m}{n}$, $\ 0 \le P(A) \le 1$.
\item The denominator is \textbf{all} the outcomes; with two dice $n = 36$.
\end{itemize}
\textbf{Coming up next:} statistics and frequencies, combinatorics (quick ways to count outcomes), and in the upper grades — probability theory.`,
      steps: [
        {
          say: r`Let's sum up. An event whose outcome can't be predicted is random. A certain event has probability one, an impossible one has probability zero. All other events have probabilities between these two numbers.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`P(A) = \frac{m}{n}, \quad 0 \le P(A) \le 1` },
            { type: 'write', text: 'certain: $1$ · impossible: $0$' },
          ],
        },
        {
          say: r`To find a probability, first count all the equally likely outcomes, then the favourable ones, and divide. Don't forget that two dice have thirty-six outcomes. Now do your homework — and may luck be on your side!`,
          board: [
            { type: 'write', text: '$n$ — all outcomes, $m$ — favourable ones', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
