import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
/** Outcome grid for two dice: 6 × 6 cells (column — 1st die, row — 2nd die). */
const diceGrid = () =>
  [-6, -4, -2, 0, 2, 4, 6].flatMap((t) => [
    { type: 'line' as const, from: [t, -6] as P, to: [t, 6] as P, color: GRAY },
    { type: 'line' as const, from: [-6, t] as P, to: [6, t] as P, color: GRAY },
  ]);
/** A mark in the centre of cell (i, j). */
const mark = (i: number, j: number) => ({
  type: 'circle' as const,
  center: [-7 + 2 * i, -7 + 2 * j] as P,
  r: 0.5,
});

/** Grade 11. Elements of probability theory and inference from a sample — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s4',
  locale: 'en',
  grade: 11,
  plan: {
    title: 'Probability and statistics: events, the binomial formula, sampling',
    objectives: [
      'Apply the classical definition of probability and count outcomes using combinatorics',
      'Apply the addition and multiplication rules for complementary, mutually exclusive and independent events',
      'Solve “at least one” problems using the complementary event',
      'Apply the Bernoulli (binomial) formula and the law of total probability',
      'Estimate a population from a random sample and interpret the margin of error',
    ],
    prerequisites: [
      'Combinatorics: n!, combinations nCk',
      'Operations with fractions and percentages',
      'Basic ideas of probability (Grades 6–9)',
    ],
    durationMin: 45,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: combinatorics',
        goal: 'Refresh how to count combinations',
        keyPoints: ['n! = 1 · 2 · … · n', 'nCk = n!/(k!(n − k)!)', '5C2 = 10'],
        exampleIdeas: ['6C2 = 15'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Classical definition of probability',
        goal: 'Equally likely outcomes, favourable outcomes and P(A) = m/n',
        keyPoints: [
          'The outcomes must be equally likely',
          'P(A) = m/n, 0 ≤ P(A) ≤ 1',
          'Two dice: 36 outcomes, a sum of 7 in 6 ways',
        ],
        exampleIdeas: ['P(sum 7) = 1/6', 'P(sum 8) = 5/36'],
      },
      {
        id: 'rules',
        kind: 'theorem',
        title: 'Operations on events',
        goal: 'Complementary event, addition and multiplication rules, “at least one”',
        keyPoints: [
          'P(Ā) = 1 − P(A)',
          'Mutually exclusive: P(A ∪ B) = P(A) + P(B); in general − P(A ∩ B)',
          'Independent: P(A ∩ B) = P(A)P(B)',
          '“At least one”: 1 − q_1 q_2 … q_n',
        ],
        exampleIdeas: ['0.8 and 0.7: at least one hits — 0.94'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Selecting without replacement',
        goal: 'Calculate a probability without replacement in two ways',
        keyPoints: ['Step by step: r/n · (r − 1)/(n − 1)', 'Combinatorics: rC2 / nC2'],
        exampleIdeas: ['5 red, 3 blue: both red — 5/14', 'both blue — 3/28'],
      },
      {
        id: 'bernoulli',
        kind: 'theorem',
        title: 'The Bernoulli (binomial) formula',
        goal: 'Probability of exactly k successes in n independent trials',
        keyPoints: [
          'P_n(k) = nCk p^k q^(n−k), q = 1 − p',
          'nCk — the number of ways to choose the positions of the successes',
        ],
        exampleIdeas: ['coin 4 times, 2 heads: 3/8', 'die 3 times, exactly one 6: 25/72'],
      },
      {
        id: 'inference',
        kind: 'discover',
        title: 'Inference from a sample and the margin of error',
        goal: 'Estimate a population from the proportion in a random sample and interpret the margin of error',
        keyPoints: [
          'Relative frequency approaches the probability',
          'Estimate = proportion × population size',
          'Margin of error ±m: the true value is likely in [p̂ − m, p̂ + m]',
          'As the sample grows, m gets smaller',
        ],
        exampleIdeas: ['2000 students, 24 out of 80: 600, ±5% → 500…700'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: classical definition → combinatorics → total probability → binomial → statistical inference',
        keyPoints: [
          'A number divisible by 3 or by 5',
          'Lottery: at least one winning ticket',
          'Law of total probability (tree diagram)',
          'Binomial: at least 2 hits',
          'A survey and the margin of error',
        ],
        exampleIdeas: [
          '1…30: 7/15',
          '10 tickets, 3 winning, 2 drawn: 8/15',
          '0.6 · 0.02 + 0.4 · 0.05 = 0.032',
          'p = 0.6, n = 3, k ≥ 2: 0.648',
          '400 people, 52% ± 5%: cannot claim a majority',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at mistakes that often appear in exams',
        keyPoints: [
          'Finding “at least one” by adding probabilities',
          'Not reducing the second denominator when selecting without replacement',
          'Drawing conclusions from a non-random sample or from a different population',
        ],
        exampleIdeas: ['0.8 + 0.7 = 1.5 > 1', '5/8 · 5/8 ✗, 5/8 · 4/7 ✓'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the key ideas together',
        keyPoints: [
          'For equally likely outcomes P(A) = m/n, the outcomes are counted with combinatorics, and “at least one” is found through the complementary event: P = 1 − P(Ā).',
          'Probabilities of mutually exclusive events are added, those of independent events are multiplied; the probability of exactly k successes in n independent trials is P_n(k) = nCk p^k q^(n−k).',
          'The proportion in a random sample gives an estimate for the whole population, and the margin of error shows the interval where the true value may lie; it gets smaller as the sample grows.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Probability problems require counting outcomes. Reminder:
\[ n! = 1 \cdot 2 \cdot \ldots \cdot n, \qquad \binom{n}{k} = \frac{n!}{k!\,(n - k)!} \]
— the number of ways to choose $k$ of $n$ different objects when order does not matter.
\begin{example}
$\binom{5}{2} = \frac{5 \cdot 4}{2} = 10$: the number of ways to choose two of five students to be on duty.
\end{example}`,
      steps: [
        {
          say: r`Hello everyone! Today we study the probability and statistics problems that come up most often in exams. First, let's recall counting: the number of ways to choose $k$ of $n$ objects without regard to order is the number of combinations $\binom{n}{k}$.`,
          board: [
            { type: 'write', text: 'Combinations', color: BLUE },
            { type: 'formula', latex: r`\binom{n}{k} = \frac{n!}{k!\,(n - k)!}` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$\binom{5}{2} = \frac{5 \cdot 4}{2 \cdot 1} = 10$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`A warm-up exercise. We need to send two people from a group of six to a conference. Order doesn't matter, so we compute $\binom{6}{2}$. Choose your answer.`,
          board: [{ type: 'write', text: r`$\binom{6}{2} = \ ?$`, color: RED }],
          check: {
            question: r`What is $\binom{6}{2}$?`,
            choices: ['$15$', '$30$', '$12$', '$36$'],
            answerIndex: 0,
            explanation: r`$\binom{6}{2} = \frac{6 \cdot 5}{2} = 15$. $30$ is the count when order matters (permutations).`,
          },
        },
      ],
    },
    /* 2. define */
    {
      materialLatex: r`\begin{definition}
If $m$ of the $n$ equally likely, mutually exclusive outcomes of an experiment are favourable to an event $A$, then the \textbf{probability} of $A$ is
\[ P(A) = \frac{m}{n}, \qquad 0 \le P(A) \le 1. \]
\end{definition}
\begin{remark}
A certain event has probability $1$, an impossible event has probability $0$. The outcomes \emph{must be equally likely}: for example, when two dice are rolled the sums $2, 3, \ldots, 12$ are not equally likely, so we take the pairs $(i, j)$ as outcomes.
\end{remark}
\begin{example}
When two dice are rolled, $n = 6 \cdot 6 = 36$. Sum $7$: $(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)$ — $m = 6$, $P = \frac{6}{36} = \frac{1}{6}$.
\end{example}`,
      steps: [
        {
          say: r`The classical definition: if all outcomes of an experiment are equally likely, the probability of an event is the number of favourable outcomes divided by the total number of outcomes. That's why a probability is always between zero and one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Classical definition', color: BLUE },
            { type: 'formula', latex: r`P(A) = \frac{m}{n}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$m$ — favourable, $n$ — all outcomes; $0 \le P(A) \le 1$` },
          ],
        },
        {
          say: r`An important subtlety: the outcomes must be equally likely. When we roll two dice, we can't take the sum as the outcome: a sum of two happens in only one way, but seven in six ways. So an outcome is a pair. The grid has 36 cells, and a sum of seven gives six marks along a diagonal.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$n = 6 \cdot 6 = 36$; sum $7$: $m = 6$` },
            { type: 'write', text: r`$P = \frac{6}{36} = \frac{1}{6}$`, color: GREEN },
            ...diceGrid(),
            ...[1, 2, 3, 4, 5, 6].map((i) => mark(i, 7 - i)),
          ],
        },
        {
          say: r`Now you try: what is the probability that the sum is eight? Count the neighbouring diagonal on the grid: two-six, three-five, four-four, five-three, six-two. Don't forget that the order within a pair matters!`,
          board: [{ type: 'write', text: r`$P(\text{sum } 8) = \ ?$`, color: RED }],
          check: {
            question: r`Two dice are rolled. What is the probability that the sum of the scores is $8$?`,
            choices: [r`$\frac{5}{36}$`, r`$\frac{1}{11}$`, r`$\frac{1}{6}$`, r`$\frac{4}{36}$`],
            answerIndex: 0,
            explanation: r`$(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)$ — $5$ outcomes, $P = \frac{5}{36}$. $\frac{1}{11}$ is the wrong answer from treating the sums as equally likely.`,
          },
        },
      ],
    },
    /* 3. rules (theorem) */
    {
      materialLatex: r`\begin{theorem}[basic rules]
\begin{itemize}
\item Complementary event: $P(\bar{A}) = 1 - P(A)$.
\item If $A$ and $B$ are mutually exclusive: $P(A \cup B) = P(A) + P(B)$; in general $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
\item If $A$ and $B$ are independent: $P(A \cap B) = P(A) \cdot P(B)$.
\end{itemize}
\end{theorem}
\begin{rule}[“at least one”]
If $A_1, \ldots, A_n$ are independent, $P(A_i) = p_i$ and $q_i = 1 - p_i$, then the probability that at least one of them occurs is
\[ P = 1 - q_1 q_2 \cdots q_n. \]
\end{rule}
\begin{example}
Two marksmen hit the target with probabilities $0.8$ and $0.7$. At least one hits: $1 - 0.2 \cdot 0.3 = 0.94$.
\end{example}`,
      steps: [
        {
          say: r`Now operations on events. The complementary event is "A does not happen", and its probability is one minus $P(A)$. If two events cannot happen together, the probability of "A or B" is the sum. If they can happen together, we subtract the overlap once.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`P(\bar{A}) = 1 - P(A)` },
            { type: 'write', text: r`Mutually exclusive: $P(A \cup B) = P(A) + P(B)$` },
            { type: 'write', text: r`General: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$` },
          ],
        },
        {
          say: r`Independent events don't affect each other's probabilities. For them, the probability of "A and B" is the product. For example, if we toss a coin twice, the probability of heads both times is $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$.`,
          board: [
            { type: 'write', text: r`Independent: $P(A \cap B) = P(A) \cdot P(B)$`, color: BLUE },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`Two heads: $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The most useful trick: for "at least one", switch to the complementary event. Two marksmen hit with probabilities 0.8 and 0.7. The opposite of "at least one hits" is "both miss": $0.2 \cdot 0.3 = 0.06$. So the answer is $1 - 0.06$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`P(\text{at least one}) = 1 - q_1 q_2 \cdots q_n` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$p_1 = 0.8$, $p_2 = 0.7$: $\ q_1 q_2 = 0.2 \cdot 0.3 = 0.06$`,
            },
            { type: 'write', text: r`$P = 1 - 0.06 = 0.94$`, color: GREEN },
          ],
          check: {
            question: r`A coin is tossed $3$ times. What is the probability of getting at least one head?`,
            choices: [r`$\frac{7}{8}$`, r`$\frac{3}{2}$`, r`$\frac{1}{8}$`, r`$\frac{3}{8}$`],
            answerIndex: 0,
            explanation: r`The complement is tails all three times: $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$. $P = 1 - \frac{1}{8} = \frac{7}{8}$.`,
          },
        },
      ],
    },
    /* 4. method */
    {
      materialLatex: r`\begin{rule}
A box contains $n$ balls, $r$ of which are red. If two balls are taken without replacement:
\[ P(\text{both red}) = \frac{r}{n} \cdot \frac{r - 1}{n - 1} = \frac{\binom{r}{2}}{\binom{n}{2}}. \]
In the second fraction both the numerator and the denominator decrease by one: the first red ball is no longer in the box.
\end{rule}
\begin{example}
$5$ red and $3$ blue balls. Both red: $\frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} = \frac{5}{14}$; or $\frac{\binom{5}{2}}{\binom{8}{2}} = \frac{10}{28} = \frac{5}{14}$.
\end{example}`,
      steps: [
        {
          say: r`A without-replacement problem. A box has five red and three blue balls, and we take two. The probability that the first is red is five eighths. Now there are seven balls left, four of them red — the second fraction is four sevenths. Multiplying gives five fourteenths.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5 red, 3 blue; 2 taken without replacement', color: BLUE },
            {
              type: 'write',
              text: r`$P = \frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} = \frac{5}{14}$`,
              color: GREEN,
            },
            { type: 'circle', center: [-6, 0], r: 0.8 },
            { type: 'circle', center: [-4, 0], r: 0.8 },
            { type: 'circle', center: [-2, 0], r: 0.8 },
            { type: 'circle', center: [0, 0], r: 0.8 },
            { type: 'circle', center: [2, 0], r: 0.8 },
            { type: 'point', at: [-2.4, -2], label: 'red: 5' },
            {
              type: 'polygon',
              points: [
                [3.5, -1],
                [5, -1],
                [5, 1],
                [3.5, 1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [5.5, -1],
                [7, -1],
                [7, 1],
                [5.5, 1],
              ],
            },
            { type: 'point', at: [4.5, -2], label: 'blue: 3' },
          ],
        },
        {
          say: r`We can get the same answer with combinatorics: the number of ways to choose two red balls is $\binom{5}{2} = 10$, and to choose any two balls is $\binom{8}{2} = 28$. The ratio is again five fourteenths. The two methods check each other.`,
          board: [
            {
              type: 'write',
              text: r`$P = \frac{\binom{5}{2}}{\binom{8}{2}} = \frac{10}{28} = \frac{5}{14}$`,
              color: GREEN,
            },
            {
              type: 'formula',
              latex: r`\frac{r}{n} \cdot \frac{r - 1}{n - 1} = \frac{\binom{r}{2}}{\binom{n}{2}}`,
            },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`From the same box ($5$ red, $3$ blue) $2$ balls are taken without replacement. What is the probability that both are blue?`,
            choices: [r`$\frac{3}{28}$`, r`$\frac{9}{64}$`, r`$\frac{3}{8}$`, r`$\frac{5}{14}$`],
            answerIndex: 0,
            explanation: r`$\frac{3}{8} \cdot \frac{2}{7} = \frac{6}{56} = \frac{3}{28}$. $\frac{9}{64}$ would be the answer with replacement.`,
          },
        },
      ],
    },
    /* 5. bernoulli (theorem) */
    {
      materialLatex: r`\begin{theorem}[Bernoulli (binomial) formula]
In $n$ independent trials, in each of which an event $A$ occurs with probability $p$, the probability that $A$ occurs exactly $k$ times is
\[ P_n(k) = \binom{n}{k} p^k q^{n-k}, \qquad q = 1 - p. \]
\end{theorem}
\begin{proof}[idea]
By independence, each sequence with successes in $k$ particular positions has probability $p^k q^{n-k}$. The number of such sequences is the number of ways to choose $k$ positions out of $n$, that is $\binom{n}{k}$. These sequences are mutually exclusive, so their probabilities add.
\end{proof}
\begin{example}
A coin is tossed $4$ times. Exactly $2$ heads: $P_4(2) = \binom{4}{2} \left(\frac{1}{2}\right)^2 \left(\frac{1}{2}\right)^2 = \frac{6}{16} = \frac{3}{8}$.
\end{example}`,
      steps: [
        {
          say: r`If a coin is tossed four times, what is the probability of exactly two heads? For example, the sequence HHTT has probability $\left(\frac{1}{2}\right)^4$. But the heads could be in other positions too: the number of ways to choose two positions out of four is $\binom{4}{2} = 6$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'HHTT, HTHT, HTTH, THHT, THTH, TTHH', color: BLUE },
            {
              type: 'write',
              text: r`Each: $\left(\frac{1}{2}\right)^4 = \frac{1}{16}$; count: $\binom{4}{2} = 6$`,
            },
            { type: 'write', text: r`$P_4(2) = \frac{6}{16} = \frac{3}{8}$`, color: GREEN },
          ],
        },
        {
          say: r`In general this is the Bernoulli, or binomial, formula: the number of ways to choose the positions, times $p^k$, times $q^{n-k}$. The trials must be independent, with the same probability each time. Try it with a die.`,
          board: [
            { type: 'formula', latex: r`P_n(k) = \binom{n}{k} p^k q^{n-k}, \quad q = 1 - p` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`A die is rolled $3$ times. What is the probability of getting a $6$ exactly once?`,
            choices: [r`$\frac{25}{72}$`, r`$\frac{1}{6}$`, r`$\frac{1}{2}$`, r`$\frac{25}{216}$`],
            answerIndex: 0,
            explanation: r`$P_3(1) = \binom{3}{1} \cdot \frac{1}{6} \cdot \left(\frac{5}{6}\right)^2 = 3 \cdot \frac{25}{216} = \frac{75}{216} = \frac{25}{72}$.`,
          },
        },
      ],
    },
    /* 6. inference (discover) */
    {
      materialLatex: r`When an experiment is repeated many times, the \textbf{relative frequency} $\frac{m}{n}$ of an event approaches its probability (the law of large numbers). Statistics uses this idea: instead of studying the whole population, we take a \textbf{random sample} from it.
\begin{rule}
If the proportion with a characteristic in a random sample is $\hat{p}$, then in a population of size $N$ the number with this characteristic is approximately $\hat{p} \cdot N$. If the margin of error is $\pm m$, the true proportion in the population is likely to lie in the interval $[\hat{p} - m,\ \hat{p} + m]$.
\end{rule}
\begin{remark}
As the sample size grows, the margin of error shrinks (roughly in proportion to $\frac{1}{\sqrt{n}}$: if the sample is $4$ times larger, $m$ is halved). A conclusion applies only to the population the sample was taken from, and is reliable only if the sample is random.
\end{remark}
\begin{example}
Of the $2000$ students in a school, $80$ were asked at random and $24$ play chess. $\hat{p} = \frac{24}{80} = 0.3$, estimate: $0.3 \cdot 2000 = 600$. With a margin of error of $\pm 5\%$, the proportion is between $25\%$ and $35\%$, that is, between $500$ and $700$ students.
\end{example}`,
      steps: [
        {
          say: r`Now let's move on to statistics. If we toss a coin ten times, heads may come up four or seven times. If we toss it a thousand times, the proportion of heads will be very close to a half. Over many trials the relative frequency approaches the probability — and statistics relies on exactly that.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Relative frequency: $\frac{m}{n} \to P(A)$ for large $n$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$10$ tosses: maybe $\frac{7}{10}$; $\ 1000$ tosses: $\approx \frac{1}{2}$`,
            },
          ],
        },
        {
          say: r`A school has two thousand students. We asked eighty of them at random, and twenty-four play chess. The proportion is 0.3. Scale it up to the whole school: $0.3 \cdot 2000 = 600$. But this is not an exact number, it's an estimate — that's why a margin of error is given.`,
          board: [
            { type: 'write', text: r`$\hat{p} = \frac{24}{80} = 0.3$`, color: BLUE },
            { type: 'write', text: r`Estimate: $0.3 \cdot 2000 = 600$`, color: GREEN },
            { type: 'formula', latex: r`\text{estimate} = \hat{p} \cdot N` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Of $3000$ students, $120$ were asked at random and $36$ of them attend a club. About how many students in the school attend a club?`,
            choices: ['$900$', '$36$', '$1080$', '$300$'],
            answerIndex: 0,
            explanation: r`$\hat{p} = \frac{36}{120} = 0.3$, $0.3 \cdot 3000 = 900$.`,
          },
        },
        {
          say: r`If the margin of error is plus or minus five percent, the true proportion is likely between twenty-five and thirty-five percent, that is, between five hundred and seven hundred students. The larger the sample, the narrower this interval: four times the sample size halves the margin.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$30\% \pm 5\%$: $\ [25\%, 35\%]$ $\Rightarrow$ $500$ … $700$`,
              color: GREEN,
            },
            { type: 'write', text: r`$n \times 4$ $\Rightarrow$ $m : 2$`, color: RED },
            { type: 'line', from: [-7, 0], to: [7, 0], color: GRAY },
            { type: 'line', from: [-3, 0], to: [3, 0], color: RED },
            { type: 'point', at: [-3, 0], label: '25%' },
            { type: 'point', at: [0, 0], label: '30%' },
            { type: 'point', at: [3, 0], label: '35%' },
          ],
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
A number from $1$ to $30$ is chosen at random. Find the probability that it is divisible by $3$ or by $5$.
\end{example}
\begin{solution}
There are $10$ numbers divisible by $3$, $6$ divisible by $5$, and $2$ divisible by $15$ (by both). $m = 10 + 6 - 2 = 14$, $P = \frac{14}{30} = \frac{7}{15}$.
\end{solution}
\begin{example}
Of $10$ lottery tickets, $3$ are winning tickets. Two tickets are drawn at random. Find the probability that at least one of them is a winning ticket.
\end{example}
\begin{solution}
The complement is that neither wins: $\frac{\binom{7}{2}}{\binom{10}{2}} = \frac{21}{45}$. $P = 1 - \frac{21}{45} = \frac{24}{45} = \frac{8}{15}$.
\end{solution}
\begin{example}
A shop gets $60\%$ of a product from factory $A$ and $40\%$ from factory $B$. Factory $A$ has $2\%$ defective items, factory $B$ has $5\%$. What is the probability that a randomly chosen item is defective?
\end{example}
\begin{solution}
Law of total probability: $P = 0.6 \cdot 0.02 + 0.4 \cdot 0.05 = 0.012 + 0.02 = 0.032$.
\end{solution}
\begin{example}[exam level]
A marksman hits the target with probability $0.6$. He fires $3$ shots. Find the probability of at least $2$ hits.
\end{example}
\begin{solution}
$P_3(2) + P_3(3) = \binom{3}{2} \cdot 0.6^2 \cdot 0.4 + 0.6^3 = 0.432 + 0.216 = 0.648$.
\end{solution}
\begin{example}[exam level]
In a random sample of $400$ voters, $52\%$ supported a candidate, with a margin of error of $\pm 5\%$. Can we say that a majority of all voters support the candidate?
\end{example}
\begin{solution}
The true proportion is likely in $[47\%, 57\%]$. The interval contains values below $50\%$, so we \emph{cannot say with confidence} that a majority supports the candidate.
\end{solution}`,
      steps: [
        {
          say: r`A staircase of examples. First: a number from one to thirty, divisible by three or by five. Ten numbers are divisible by three, six by five. But 15 and 30 are divisible by both, so they were counted twice. So we subtract them once: fourteen.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $1 \ldots 30$: divisible by $3$ or by $5$`, color: BLUE },
            { type: 'write', text: r`$m = 10 + 6 - 2 = 14$ (15 and 30 — counted twice)` },
            { type: 'write', text: r`$P = \frac{14}{30} = \frac{7}{15}$`, color: GREEN },
          ],
        },
        {
          say: r`Second: three of ten tickets are winners, and we draw two. As soon as you see "at least one", switch to the complement: neither wins. Choosing two of seven gives twenty-one ways, two of ten gives forty-five. Answer: $1 - \frac{21}{45} = \frac{8}{15}$.`,
          board: [
            { type: 'write', text: r`2) $10$ tickets, $3$ winning, $2$ drawn`, color: BLUE },
            {
              type: 'write',
              text: r`$P(\bar{A}) = \frac{\binom{7}{2}}{\binom{10}{2}} = \frac{21}{45}$`,
            },
            {
              type: 'write',
              text: r`$P = 1 - \frac{21}{45} = \frac{24}{45} = \frac{8}{15}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Third — total probability. An item can be defective in two ways: it comes from factory $A$ and is defective, or it comes from $B$ and is defective. We draw a tree: multiply the probabilities along each branch, and add the branches that lead to "defective".`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $P = 0.6 \cdot 0.02 + 0.4 \cdot 0.05$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= 0.012 + 0.02 = 0.032$`, color: GREEN },
            { type: 'line', from: [-7, 0], to: [-2, 3.5] },
            { type: 'line', from: [-7, 0], to: [-2, -3.5] },
            { type: 'line', from: [-2, 3.5], to: [3, 5], color: RED },
            { type: 'line', from: [-2, 3.5], to: [3, 2] },
            { type: 'line', from: [-2, -3.5], to: [3, -2], color: RED },
            { type: 'line', from: [-2, -3.5], to: [3, -5] },
            { type: 'point', at: [-2, 3.5], label: 'A: 0.6' },
            { type: 'point', at: [-2, -3.5], label: 'B: 0.4' },
            { type: 'point', at: [3, 5], label: 'defective 0.02' },
            { type: 'point', at: [3, -2], label: 'defective 0.05' },
          ],
          check: {
            question: r`One of two boxes is chosen at random (with probability $\frac{1}{2}$ each). The proportion of white balls is $0.4$ in the first box and $0.8$ in the second. What is the probability that a ball taken from the chosen box is white?`,
            choices: ['$0.6$', '$1.2$', '$0.32$', '$0.4$'],
            answerIndex: 0,
            explanation: r`$P = \frac{1}{2} \cdot 0.4 + \frac{1}{2} \cdot 0.8 = 0.2 + 0.4 = 0.6$.`,
          },
        },
        {
          say: r`Fourth, at exam level: a marksman hits with probability 0.6 and fires three times. "At least twice" means exactly two or exactly three. By the binomial formula: $3 \cdot 0.36 \cdot 0.4 = 0.432$ and $0.6^3 = 0.216$. The sum is 0.648.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $p = 0.6$, $n = 3$, $\ k \ge 2$`, color: BLUE },
            { type: 'write', text: r`$P_3(2) = \binom{3}{2} \cdot 0.6^2 \cdot 0.4 = 0.432$` },
            { type: 'write', text: r`$P_3(3) = 0.6^3 = 0.216$` },
            { type: 'write', text: r`$P = 0.432 + 0.216 = 0.648$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Fifth — statistical inference, a favourite question on the SAT and the National Certificate. In the sample, 52 percent were in favour, with a five percent margin of error. The true proportion could be anywhere from 47 to 57 percent. Look — the fifty percent line is inside this interval!`,
          board: [
            { type: 'write', text: r`5) $52\% \pm 5\%$: $\ [47\%, 57\%]$`, color: BLUE },
            { type: 'line', from: [-7, 0], to: [7, 0], color: GRAY },
            { type: 'line', from: [-5, 0], to: [5, 0], color: RED },
            { type: 'line', from: [-2, -1.5], to: [-2, 1.5], color: BLUE },
            { type: 'point', at: [-5, 0], label: '47%' },
            { type: 'point', at: [-2, 1.5], label: '50%' },
            { type: 'point', at: [5, 0], label: '57%' },
          ],
        },
        {
          say: r`So we cannot say with confidence that "a majority supports" the candidate: the true proportion might be 48 percent. To strengthen the conclusion we need a larger sample. If the sample size is multiplied by four, how does the margin of error change?`,
          board: [
            { type: 'write', text: r`The interval contains values below $50\%$`, color: RED },
            { type: 'write', text: r`$\Rightarrow$ cannot claim a majority`, color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`In a similar survey the sample is increased from $400$ to $1600$. Roughly what will the margin of error (previously $\pm 5\%$) be?`,
            choices: [r`$\pm 2.5\%$`, r`$\pm 1.25\%$`, r`$\pm 5\%$`, r`$\pm 10\%$`],
            answerIndex: 0,
            explanation: r`$m \sim \frac{1}{\sqrt{n}}$: if $n$ is $4$ times larger, $m$ becomes $\sqrt{4} = 2$ times smaller: $\pm 2.5\%$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Finding “at least one” by adding: $0.8 + 0.7 = 1.5 > 1$ — a probability cannot exceed one. The events can happen together; correct: $1 - 0.2 \cdot 0.3 = 0.94$.
\end{remark}
\begin{remark}[Mistake 2]
Not changing the second fraction when selecting without replacement: $\frac{5}{8} \cdot \frac{5}{8}$ is the with-replacement case. Correct: $\frac{5}{8} \cdot \frac{4}{7}$.
\end{remark}
\begin{remark}[Mistake 3]
A wrong conclusion from a sample: if the sample is not random (for example, only volunteers answered) or comes from a different population (students of one school — conclusions about the whole city), the result cannot be applied to the population. A margin of error is only meaningful for a random sample.
\end{remark}`,
      steps: [
        {
          say: r`Common mistakes. The first is very widespread: finding the probability that "at least one hits" by adding. The result is 1.5 — but a probability cannot be greater than one! These events can happen together, so we calculate through the complementary event.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$0.8 + 0.7 = 1.5 > 1$ ✗`, color: RED },
            { type: 'write', text: r`$1 - 0.2 \cdot 0.3 = 0.94$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake is not changing the second fraction when selecting without replacement. The first red ball has been taken out, so it's no longer in the box: both the red balls and the total have decreased by one. Five eighths times five eighths is the with-replacement case.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{5}{8} \cdot \frac{5}{8}$ ✗ (with replacement)`,
              color: RED,
            },
            { type: 'write', text: r`$\frac{5}{8} \cdot \frac{4}{7}$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake is statistical: surveying students from just one school and drawing conclusions about the whole city, or counting only people who volunteered to answer. Such a sample is not random, and the conclusion is unreliable. Think about which conclusion is valid.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The sample must be random', color: RED },
            { type: 'write', text: 'Conclusions only about that population', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`$100$ students were chosen at random from the Grade $10$ classes of one school, and $40\%$ said maths is their favourite subject. Which conclusion is justified?`,
            choices: [
              r`About $40\%$ of Grade $10$ students at this school`,
              r`$40\%$ of all students in the city`,
              r`Exactly $40\%$ of Grade $10$ students at this school`,
            ],
            answerIndex: 0,
            explanation: r`The sample was taken only from Grade $10$ at this school, so the conclusion is only about them, and it is approximate, not exact.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $P(A) = \frac{m}{n}$ (equally likely outcomes); $P(\bar{A}) = 1 - P(A)$.
\item Mutually exclusive: $P(A \cup B) = P(A) + P(B)$; independent: $P(A \cap B) = P(A)P(B)$; “at least one”: $1 - q_1 \cdots q_n$.
\item Without replacement: $\frac{r}{n} \cdot \frac{r - 1}{n - 1}$; binomial: $P_n(k) = \binom{n}{k} p^k q^{n-k}$; total probability: $P(A) = \sum P(H_i) P(A \mid H_i)$.
\item Sample: estimate $= \hat{p} \cdot N$, the true proportion is likely in $[\hat{p} - m, \hat{p} + m]$; as $n$ grows, $m$ decreases.
\end{itemize}`,
      steps: [
        {
          say: r`Let's sum up. A probability is the number of favourable outcomes divided by the number of all equally likely outcomes. For "or" with mutually exclusive events we add; for "and" with independent events we multiply. "At least one" — always through the complementary event.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`P(A) = \frac{m}{n}, \quad P(\bar{A}) = 1 - P(A)` },
            { type: 'formula', latex: r`P_n(k) = \binom{n}{k} p^k q^{n-k}` },
            { type: 'write', text: r`At least one: $1 - q_1 q_2 \cdots q_n$` },
          ],
        },
        {
          say: r`In statistics a random sample gives an estimate for the whole population, and the margin of error shows how precise it is. Check the interval before drawing a conclusion. Solve your homework problems using these rules. Good luck!`,
          board: [
            {
              type: 'write',
              text: r`Estimate: $\hat{p} \cdot N$, interval: $\hat{p} \pm m$`,
              color: GREEN,
            },
            { type: 'write', text: 'Random sample → careful conclusion', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
  ],
};
