import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
/** Normal curve drawn with 2 grid units per standard deviation and peak height 6. */
const bell = (x: number) => round(6 * Math.exp(-(x * x) / 8));
/** Histogram bars of width w starting at x0 on the baseline y0. */
const bars = (x0: number, y0: number, w: number, heights: number[]) =>
  heights.map((h, i) => ({
    type: 'polygon' as const,
    points: [
      [x0 + w * i, y0],
      [x0 + w * (i + 1), y0],
      [x0 + w * (i + 1), y0 + h],
      [x0 + w * i, y0 + h],
    ] as P[],
  }));
/** The normal curve with the mean and ±1, ±2 standard deviation lines and the area percentages. */
const normalPicture = () => [
  { type: 'axes' as const },
  { type: 'plot' as const, expr: '6*exp(-x^2/8)', color: BLUE },
  ...[-4, -2, 0, 2, 4].map((x) => ({
    type: 'line' as const,
    from: [x, 0] as P,
    to: [x, bell(x)] as P,
    color: x === 0 ? RED : undefined,
  })),
  { type: 'point' as const, at: [-1, 2.5] as P, label: '34%' },
  { type: 'point' as const, at: [1, 2.5] as P, label: '34%' },
  { type: 'point' as const, at: [-3, 0.6] as P, label: '13.5%' },
  { type: 'point' as const, at: [3, 0.6] as P, label: '13.5%' },
  { type: 'point' as const, at: [-5.5, 0.6] as P, label: '2.5%' },
  { type: 'point' as const, at: [5.5, 0.6] as P, label: '2.5%' },
];

/** GRE Quantitative Reasoning. Distributions: shape, normal distribution, percentiles, probability and counting — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'gre-u4-t2',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Distributions, Percentiles and Probability (GRE Quantitative)',
    objectives: [
      'Describe the shape of a distribution and relate the mean and median in skewed data',
      r`Use the $68$-$95$-$99.7$ rule of the normal distribution to estimate percents`,
      'Convert between standard deviations, percentiles and quartiles',
      'Find probabilities with complements, the multiplication rule and the addition rule',
      'Count arrangements and selections with $n!$ and combinations',
    ],
    prerequisites: ['Mean, median and standard deviation', 'Fractions, decimals and percents'],
    durationMin: 45,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Distributions and probability on the GRE',
        goal: 'Recall probability as a fraction of equally likely outcomes',
        keyPoints: [
          'GRE data analysis includes distributions, percentiles, probability and counting',
          r`$P = \frac{\text{favourable}}{\text{total}}$ for equally likely outcomes`,
        ],
        exampleIdeas: [r`$4$ red, $6$ blue: $P(\text{red}) = \frac{2}{5}$`],
      },
      {
        id: 'shape',
        kind: 'define',
        title: 'Shapes of distributions',
        goal: 'Read a histogram and relate the shape to the mean and the median',
        keyPoints: [
          'Symmetric: mean $=$ median',
          'Skewed right (long right tail): mean $>$ median; skewed left: mean $<$ median',
        ],
        exampleIdeas: ['Incomes are skewed right: mean above median'],
      },
      {
        id: 'normal',
        kind: 'theorem',
        title: 'The normal distribution',
        goal: 'Use the 68-95-99.7 rule to estimate percents',
        keyPoints: [
          'Bell-shaped, symmetric about the mean',
          r`About $68\%$ within $1$ SD, $95\%$ within $2$ SD, $99.7\%$ within $3$ SD`,
          r`Bands: $34\%$, $13.5\%$, $2.5\%$ beyond $2$ SD`,
        ],
        exampleIdeas: [r`Mean $70$, SD $10$: about $2.5\%$ above $90$`],
      },
      {
        id: 'percentiles',
        kind: 'define',
        title: 'Percentiles and quartiles',
        goal: 'Connect percentiles with positions in a normal distribution',
        keyPoints: [
          'The $p$th percentile has $p\\%$ of the data at or below it',
          r`Normal: mean $=$ $50$th, $+1$ SD $\approx 84$th, $-1$ SD $\approx 16$th percentile`,
        ],
        exampleIdeas: [r`$1$ SD below the mean: about the $16$th percentile`],
      },
      {
        id: 'probability',
        kind: 'theorem',
        title: 'Probability rules',
        goal: 'Use the complement, multiplication and addition rules',
        keyPoints: [
          r`$P(\text{not } A) = 1 - P(A)$`,
          r`Independent: $P(A \text{ and } B) = P(A) P(B)$`,
          r`$P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)$`,
        ],
        exampleIdeas: [r`$0.3$ and $0.5$ independent: $P(\text{or}) = 0.65$`],
      },
      {
        id: 'counting',
        kind: 'method',
        title: 'Counting',
        goal: 'Count with the multiplication principle, factorials and combinations',
        keyPoints: [
          'Multiply the numbers of choices at each stage',
          r`Order matters: $n!$ arrangements; order does not matter: $\binom{n}{k} = \frac{n!}{k!(n - k)!}$`,
        ],
        exampleIdeas: [r`Committee of $3$ from $7$: $35$`],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked GRE problems: from basic to hard',
        goal: 'Solve a ladder of GRE-style distribution and probability questions',
        keyPoints: [
          'Two dice',
          'At least one: the complement',
          'Normal distribution between two values',
          'Drawing without replacement',
        ],
        exampleIdeas: [
          r`Sum $7$ with two dice: $\frac{1}{6}$`,
          r`At least one head in $3$ flips: $\frac{7}{8}$`,
          r`Mean $160$, SD $8$, between $152$ and $176$: $81.5\%$`,
          r`$5$ red, $3$ blue, two red: $\frac{5}{14}$`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'GRE traps',
        goal: 'Recognize the typical probability and distribution traps',
        keyPoints: [
          'Adding probabilities of overlapping events',
          'Assuming independence that is not given',
          'Using the normal rule for data that is not normal; confusing percent and percentile',
        ],
        exampleIdeas: [r`$P(A) = 0.6$, $P(B) = 0.5$: $P(A \text{ and } B)$ is not determined`],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the rules and what to drill next',
        keyPoints: [
          'In a symmetric distribution the mean equals the median, and a long tail pulls the mean toward it, so right-skewed data has the mean above the median.',
          r`In a normal distribution about $68\%$, $95\%$ and $99.7\%$ of the data lie within $1$, $2$ and $3$ standard deviations of the mean, so $+1$ SD is about the $84$th percentile.`,
          r`Probabilities use $P(\text{not } A) = 1 - P(A)$, the product for independent events, and $P(A) + P(B) - P(A \text{ and } B)$ for "or", with combinations $\binom{n}{k}$ to count selections.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{remark}[on the GRE]
Data analysis questions on the GRE include the shape of distributions, the normal distribution, percentiles, probability and counting. Many appear as Quantitative Comparisons, where you reason about a distribution rather than compute.
\end{remark}
\begin{definition}
If all outcomes are equally likely, the \textbf{probability} of an event is
\[ P = \frac{\text{number of favourable outcomes}}{\text{number of all outcomes}}, \qquad 0 \le P \le 1. \]
\end{definition}
\begin{example}
A bag has $4$ red and $6$ blue marbles. $P(\text{red}) = \frac{4}{10} = \frac{2}{5}$.
\end{example}`,
      steps: [
        {
          say: r`Today we study how data is spread out — distributions — and the chance of events — probability. On the GRE these often come as Quantitative Comparisons, where reasoning beats computation. Start with the definition: favourable outcomes over all outcomes, when all outcomes are equally likely.`,
          board: [
            {
              type: 'formula',
              latex: r`P = \frac{\text{favourable}}{\text{total}}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`always $0 \le P \le 1$`, color: BLUE },
          ],
        },
        {
          say: r`A bag holds 4 red and 6 blue marbles, and you pick one at random. What is the probability that it is red? Count the total first.`,
          board: [
            { type: 'circle', center: [-6, -3], r: 0.6 },
            { type: 'circle', center: [-4.5, -3], r: 0.6 },
            { type: 'circle', center: [-3, -3], r: 0.6 },
            { type: 'circle', center: [-1.5, -3], r: 0.6 },
            { type: 'point', at: [-3.75, -4.3], label: '4 red' },
            { type: 'point', at: [3, -4.3], label: '6 blue' },
            ...[0.5, 1.7, 2.9, 4.1, 5.3, 6.5].map((x) => ({
              type: 'circle' as const,
              center: [x, -3] as P,
              r: 0.5,
            })),
          ],
          check: {
            question: r`A bag has $4$ red and $6$ blue marbles. One marble is chosen at random. What is the probability that it is red?`,
            choices: [r`$\frac{2}{5}$`, r`$\frac{2}{3}$`, r`$\frac{3}{5}$`, r`$\frac{1}{4}$`],
            answerIndex: 0,
            explanation: r`$\frac{4}{4 + 6} = \frac{4}{10} = \frac{2}{5}$. $\frac{2}{3} = \frac{4}{6}$ divides by the blue marbles instead of the total.`,
          },
        },
      ],
    },
    /* 2. shape */
    {
      materialLatex: r`\begin{definition}
A \textbf{distribution} shows how often each value (or interval of values) occurs, for example in a histogram. It is \textbf{symmetric} if the two sides are mirror images, \textbf{skewed right} if it has a long tail to the right, and \textbf{skewed left} if the long tail is on the left.
\end{definition}
\begin{property}
In a symmetric distribution the mean equals the median. A tail pulls the mean toward it: skewed right means mean $>$ median, skewed left means mean $<$ median.
\end{property}
\begin{example}
Household incomes are skewed right: a few very high incomes raise the mean above the median.
\end{example}`,
      steps: [
        {
          say: r`A histogram shows the shape of the data. Here most values are small and a few are very large: a long tail to the right, called skewed right. Incomes and house prices look like this.`,
          board: [
            { type: 'newPage' },
            ...bars(-6, -4, 2, [5, 4, 2.5, 1.5, 1, 0.5]),
            { type: 'line', from: [-3.5, -4], to: [-3.5, 2], color: GREEN },
            { type: 'point', at: [-3.5, 2.5], label: 'median' },
            { type: 'line', from: [-1.5, -4], to: [-1.5, 1], color: RED },
            { type: 'point', at: [-1.5, 1.5], label: 'mean' },
            { type: 'write', text: 'skewed right: long tail to the right', color: BLUE },
          ],
        },
        {
          say: r`The tail pulls the mean toward it, while the median stays with the bulk of the data. So in right-skewed data the mean is greater than the median. Try it as a Quantitative Comparison.`,
          board: [
            { type: 'write', text: 'tail pulls the mean, not the median', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`A distribution of salaries is strongly skewed to the right. Quantity A: the mean salary. Quantity B: the median salary.`,
            choices: [
              'Quantity A is greater',
              'Quantity B is greater',
              'The two quantities are equal',
              'The relationship cannot be determined',
            ],
            answerIndex: 0,
            explanation:
              'The few very high salaries in the right tail raise the mean but barely move the median, so the mean is greater.',
          },
        },
      ],
    },
    /* 3. normal */
    {
      materialLatex: r`\begin{definition}
A \textbf{normal distribution} is bell-shaped and symmetric about its mean $\mu$; its spread is given by the standard deviation $\sigma$. The mean, median and mode coincide.
\end{definition}
\begin{theorem}[the $68$-$95$-$99.7$ rule]
In a normal distribution approximately
\begin{itemize}
\item $68\%$ of the data lie within $1\sigma$ of the mean ($34\%$ on each side);
\item $95\%$ lie within $2\sigma$ ($13.5\%$ more on each side);
\item $99.7\%$ lie within $3\sigma$.
\end{itemize}
So about $2.5\%$ of the data lie more than $2\sigma$ above the mean, and $2.5\%$ more than $2\sigma$ below it.
\end{theorem}
\begin{example}
Scores are normal with mean $70$ and standard deviation $10$. A score above $90$ is more than $2\sigma$ above the mean: about $2.5\%$ of the scores.
\end{example}`,
      steps: [
        {
          say: r`The normal distribution is the bell curve: symmetric, with mean, median and mode in the middle. Its width is set by the standard deviation. The GRE expects you to know how much of the data lies within 1, 2 and 3 standard deviations.`,
          board: [{ type: 'newPage' }, ...normalPicture()],
        },
        {
          say: r`Here is the rule: about 68 percent within one standard deviation, 95 percent within two, 99.7 percent within three. Split into bands: 34 percent on each side next to the mean, then 13.5 percent, and about 2.5 percent beyond two standard deviations on each side.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\pm 1\sigma$: $68\%$; $\pm 2\sigma$: $95\%$; $\pm 3\sigma$: $99.7\%$`,
              color: RED,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`bands: $34\%$, $13.5\%$, $2.5\%$ beyond $2\sigma$` },
          ],
        },
        {
          say: r`Test scores are normal with mean 70 and standard deviation 10. A score of 90 is two standard deviations above the mean. About what percent of the scores are above 90?`,
          board: [
            {
              type: 'write',
              text: r`$\mu = 70$, $\sigma = 10$: $90 = \mu + 2\sigma$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Scores are normally distributed with mean $70$ and standard deviation $10$. Approximately what percent of the scores are greater than $90$?`,
            choices: [r`$2.5\%$`, r`$5\%$`, r`$16\%$`, r`$13.5\%$`],
            answerIndex: 0,
            explanation: r`$95\%$ lie between $50$ and $90$, leaving $5\%$ outside, half on each side: $2.5\%$ above $90$. $5\%$ counts both tails.`,
          },
        },
      ],
    },
    /* 4. percentiles */
    {
      materialLatex: r`\begin{definition}
The $p$\textbf{th percentile} is a value at or below which about $p\%$ of the data lie. The $25$th, $50$th and $75$th percentiles are the quartiles $Q_1$, the median and $Q_3$.
\end{definition}
\begin{property}[normal distribution]
The mean is the $50$th percentile. One standard deviation above the mean is about the $50 + 34 = 84$th percentile; one below is about the $50 - 34 = 16$th percentile; two above is about the $97.5$th.
\end{property}
\begin{remark}
A percentile is a position, not a score: scoring at the $90$th percentile does not mean answering $90\%$ of the questions correctly.
\end{remark}`,
      steps: [
        {
          say: r`A percentile tells you a position: at the 84th percentile, about 84 percent of the data are at or below you. In a normal distribution the mean is the 50th percentile, and adding the 34 percent band puts one standard deviation above the mean at about the 84th percentile.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\mu$: $50$th percentile`, color: BLUE },
            { type: 'write', text: r`$\mu + \sigma$: $50 + 34 = 84$th`, color: GREEN },
            { type: 'write', text: r`$\mu + 2\sigma$: $50 + 34 + 13.5 = 97.5$th` },
          ],
        },
        {
          say: r`By symmetry, go the other way. A score one standard deviation below the mean of a normal distribution — about which percentile is it?`,
          board: [{ type: 'write', text: r`$\mu - \sigma$: $50 - 34 = \ ?$`, color: BLUE }],
          check: {
            question: r`In a normal distribution, a value one standard deviation below the mean is at approximately which percentile?`,
            choices: ['$16$th', '$34$th', '$32$nd', '$84$th'],
            answerIndex: 0,
            explanation: r`Below the mean lie $50\%$; between $\mu - \sigma$ and $\mu$ lie $34\%$; so below $\mu - \sigma$ lie $50\% - 34\% = 16\%$.`,
          },
        },
      ],
    },
    /* 5. probability rules */
    {
      materialLatex: r`\begin{theorem}[probability rules]
\begin{itemize}
\item Complement: $P(\text{not } A) = 1 - P(A)$.
\item Independent events (one does not affect the other): $P(A \text{ and } B) = P(A) \cdot P(B)$.
\item Addition rule: $P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)$; for mutually exclusive events the last term is $0$.
\end{itemize}
\end{theorem}
\begin{example}
$P(A) = 0.3$ and $P(B) = 0.5$, independent. Then $P(A \text{ and } B) = 0.15$ and $P(A \text{ or } B) = 0.3 + 0.5 - 0.15 = 0.65$.
\end{example}
\begin{remark}
For "at least one", use the complement: $P(\text{at least one}) = 1 - P(\text{none})$.
\end{remark}`,
      steps: [
        {
          say: r`Three rules do almost everything. The complement: the probability that $A$ does not happen is $1 - P(A)$. For independent events, "and" means multiply. For "or", add the two probabilities and subtract the overlap, because it was counted twice.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$P(\text{not } A) = 1 - P(A)$` },
            { type: 'write', text: r`independent: $P(A \text{ and } B) = P(A) \cdot P(B)$` },
            { type: 'formula', latex: r`P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The overlap is easy to see in a Venn diagram: two circles that share a region. If you just add the circles, the shared part is counted twice.`,
          board: [
            { type: 'circle', center: [-1.5, -3.5], r: 2.5 },
            { type: 'circle', center: [1.5, -3.5], r: 2.5 },
            { type: 'point', at: [-2.8, -3.5], label: 'A' },
            { type: 'point', at: [2.8, -3.5], label: 'B' },
            { type: 'point', at: [0, -3.5], label: 'A and B' },
          ],
        },
        {
          say: r`Use the rules. $P(A) = 0.3$, $P(B) = 0.5$, and the events are independent. First find $P(A \text{ and } B)$, then the probability that at least one of them happens.`,
          board: [{ type: 'write', text: r`$P(A) = 0.3$, $P(B) = 0.5$, independent`, color: BLUE }],
          check: {
            question: r`Events $A$ and $B$ are independent, $P(A) = 0.3$ and $P(B) = 0.5$. What is $P(A \text{ or } B)$?`,
            choices: [r`$0.65$`, r`$0.8$`, r`$0.15$`, r`$0.35$`],
            answerIndex: 0,
            explanation: r`$P(A \text{ and } B) = 0.3 \cdot 0.5 = 0.15$, so $P(A \text{ or } B) = 0.3 + 0.5 - 0.15 = 0.65$. $0.8$ forgets the overlap.`,
          },
        },
      ],
    },
    /* 6. counting */
    {
      materialLatex: r`\begin{rule}[multiplication principle]
If one choice can be made in $m$ ways and a second in $n$ ways, the pair can be made in $m \cdot n$ ways.
\end{rule}
\begin{definition}
$n$ different objects can be arranged in a row in $n! = n(n - 1) \cdots 2 \cdot 1$ ways. The number of ways to \emph{choose} $k$ of $n$ objects when order does not matter is
\[ \binom{n}{k} = \frac{n!}{k!\,(n - k)!}. \]
\end{definition}
\begin{example}
A committee of $3$ from $7$ people: $\binom{7}{3} = \frac{7 \cdot 6 \cdot 5}{3 \cdot 2 \cdot 1} = 35$. A president, a secretary and a treasurer (order matters): $7 \cdot 6 \cdot 5 = 210$.
\end{example}`,
      steps: [
        {
          say: r`Probability needs counting. Multiply the choices at each stage: 7 people for president, then 6 for secretary, then 5 for treasurer — 210 ordered choices. But a committee of three has no order: each group of 3 was counted $3! = 6$ times, so divide.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`ordered: $7 \cdot 6 \cdot 5 = 210$`, color: BLUE },
            { type: 'formula', latex: r`\binom{n}{k} = \frac{n!}{k!\,(n - k)!}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`So how many different 3-person committees can be chosen from 7 people? Divide the ordered count by the number of orders of the three.`,
          board: [
            {
              type: 'write',
              text: r`$\binom{7}{3} = \frac{7 \cdot 6 \cdot 5}{3 \cdot 2 \cdot 1}$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`How many different committees of $3$ people can be chosen from a group of $7$ people?`,
            choices: ['$35$', '$210$', '$21$', '$343$'],
            answerIndex: 0,
            explanation: r`$\frac{210}{3!} = \frac{210}{6} = 35$. $210$ counts ordered choices; $343 = 7^3$ allows repeats.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Two fair dice are rolled. Find the probability that the sum is $7$.
\end{example}
\begin{solution}
There are $36$ equally likely pairs; the sum $7$ comes from $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$: $\frac{6}{36} = \frac{1}{6}$.
\end{solution}
\begin{example}
A fair coin is flipped $3$ times. Find the probability of at least one head.
\end{example}
\begin{solution}
$P(\text{no heads}) = \left(\frac{1}{2}\right)^3 = \frac{1}{8}$, so $P(\text{at least one}) = 1 - \frac{1}{8} = \frac{7}{8}$.
\end{solution}
\begin{example}
Weights are normally distributed with mean $160$ and standard deviation $8$. About what percent lie between $152$ and $176$?
\end{example}
\begin{solution}
$152 = \mu - \sigma$ and $176 = \mu + 2\sigma$: $34\% + 34\% + 13.5\% = 81.5\%$.
\end{solution}
\begin{example}[hard]
A bag has $5$ red and $3$ blue marbles. Two are drawn without replacement. Find the probability that both are red.
\end{example}
\begin{solution}
$\frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} = \frac{5}{14}$. Check: $\frac{\binom{5}{2}}{\binom{8}{2}} = \frac{10}{28} = \frac{5}{14}$.
\end{solution}`,
      steps: [
        {
          say: r`Example one: two dice, sum 7. There are $6 \cdot 6 = 36$ equally likely pairs, and six of them add to 7. So the probability is $\frac{6}{36} = \frac{1}{6}$. Do not count the sums 2 to 12 as equally likely — they are not.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $36$ pairs; sum $7$: $(1,6), (2,5), \ldots, (6,1)$`,
              color: BLUE,
            },
            { type: 'write', text: r`$P = \frac{6}{36} = \frac{1}{6}$`, color: GREEN },
          ],
        },
        {
          say: r`Two: three coin flips, at least one head. "At least one" is a signal for the complement. The only way to fail is tails three times. What is the probability of at least one head?`,
          board: [
            {
              type: 'write',
              text: r`2) $P(\text{TTT}) = \left(\frac{1}{2}\right)^3$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`A fair coin is flipped $3$ times. What is the probability of getting at least one head?`,
            choices: [r`$\frac{7}{8}$`, r`$\frac{1}{8}$`, r`$\frac{3}{8}$`, r`$\frac{1}{2}$`],
            answerIndex: 0,
            explanation: r`$1 - P(\text{no heads}) = 1 - \frac{1}{8} = \frac{7}{8}$. $\frac{3}{8}$ is exactly one head.`,
          },
        },
        {
          say: r`Three: weights are normal with mean 160 and standard deviation 8. Between 152 and 176? Translate to standard deviations: 152 is one below, 176 is two above. Now add the bands from the picture.`,
          board: [
            { type: 'newPage' },
            ...normalPicture(),
            { type: 'point', at: [-2, -0.7], label: '152' },
            { type: 'point', at: [0, -0.7], label: '160' },
            { type: 'point', at: [4, -0.7], label: '176' },
          ],
          check: {
            question: r`Weights are normally distributed with mean $160$ and standard deviation $8$. Approximately what percent of the weights are between $152$ and $176$?`,
            choices: [r`$81.5\%$`, r`$68\%$`, r`$95\%$`, r`$47.5\%$`],
            answerIndex: 0,
            explanation: r`From $\mu - \sigma$ to $\mu$: $34\%$; from $\mu$ to $\mu + 2\sigma$: $34\% + 13.5\%$. Total $81.5\%$.`,
          },
        },
        {
          say: r`Four, the hardest type: 5 red and 3 blue marbles, two drawn without replacement. The first is red with probability $\frac{5}{8}$. After that only 7 marbles remain, 4 of them red — the second fraction changes!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) first red: $\frac{5}{8}$`, color: BLUE },
            { type: 'write', text: r`then red: $\frac{4}{7}$ (one red is gone)`, color: BLUE },
          ],
        },
        {
          say: r`Multiply the two fractions and simplify. You can double-check with combinations: choose 2 red of 5, out of 2 of all 8. Which answer is right?`,
          board: [
            {
              type: 'write',
              text: r`$\frac{5}{8} \cdot \frac{4}{7} = \ ?$; check $\frac{\binom{5}{2}}{\binom{8}{2}}$`,
            },
          ],
          check: {
            question: r`A bag has $5$ red and $3$ blue marbles. Two marbles are drawn at random without replacement. What is the probability that both are red?`,
            choices: [r`$\frac{5}{14}$`, r`$\frac{25}{64}$`, r`$\frac{5}{16}$`, r`$\frac{1}{2}$`],
            answerIndex: 0,
            explanation: r`$\frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} = \frac{5}{14}$, and $\frac{10}{28} = \frac{5}{14}$ too. $\frac{25}{64}$ is drawing with replacement.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[trap 1: overlapping events]
$P(A \text{ or } B) = P(A) + P(B)$ only for mutually exclusive events. Otherwise subtract $P(A \text{ and } B)$.
\end{remark}
\begin{remark}[trap 2: independence is not automatic]
$P(A \text{ and } B) = P(A)P(B)$ requires independence. If $P(A) = 0.6$ and $P(B) = 0.5$ with no other information, $P(A \text{ and } B)$ can be anything from $0.1$ to $0.5$.
\end{remark}
\begin{remark}[trap 3: replacement]
Without replacement, the second probability has a smaller total.
\end{remark}
\begin{remark}[trap 4: normal only for normal data]
The $68$-$95$-$99.7$ rule holds for normal distributions only. A percentile is a position, not a percent correct.
\end{remark}`,
      steps: [
        {
          say: r`The traps. One: adding probabilities of overlapping events — if $P(A) = 0.6$ and $P(B) = 0.5$, the sum 1.1 is impossible as a probability. Two: drawing without replacement but using the same fraction twice. Three: applying the 68-95-99.7 rule to data that is not said to be normal.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$0.6 + 0.5 = 1.1 > 1$ ✗ (overlap!)`, color: RED },
            {
              type: 'write',
              text: r`without replacement: $\frac{5}{8} \cdot \frac{4}{7}$, not $\frac{5}{8} \cdot \frac{5}{8}$`,
              color: RED,
            },
            { type: 'write', text: '68-95-99.7 only for normal data', color: RED },
          ],
        },
        {
          say: r`The biggest GRE trap: multiplying probabilities when independence is not given. If nothing says the events are independent, $P(A \text{ and } B)$ is only limited by the overlap: here it can be anywhere from 0.1 to 0.5.`,
          board: [
            {
              type: 'write',
              text: r`$P(A \text{ and } B) = P(A) P(B)$ only if independent`,
              color: RED,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`otherwise: $0.1 \le P(A \text{ and } B) \le 0.5$` },
          ],
        },
        {
          say: r`Now the Quantitative Comparison that catches many test takers. Nothing is said about independence. Compare $P(A \text{ and } B)$ with $0.3$.`,
          board: [{ type: 'write', text: r`$P(A) = 0.6$, $P(B) = 0.5$`, color: BLUE }],
          check: {
            question: r`For events $A$ and $B$, $P(A) = 0.6$ and $P(B) = 0.5$. Quantity A: $P(A \text{ and } B)$. Quantity B: $0.3$.`,
            choices: [
              'Quantity A is greater',
              'Quantity B is greater',
              'The two quantities are equal',
              'The relationship cannot be determined',
            ],
            answerIndex: 3,
            explanation: r`Only independent events give exactly $0.6 \cdot 0.5 = 0.3$. Otherwise $P(A \text{ and } B)$ can be any value from $0.1$ to $0.5$, so it cannot be determined.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Symmetric: mean $=$ median; skewed right: mean $>$ median; skewed left: mean $<$ median.
\item Normal: $68\%$, $95\%$, $99.7\%$ within $1$, $2$, $3$ SD; bands $34\%$, $13.5\%$, $2.5\%$.
\item Percentiles: $\mu$ is the $50$th, $\mu + \sigma$ about the $84$th, $\mu - \sigma$ about the $16$th.
\item $P(\text{not } A) = 1 - P(A)$; independent: multiply; or: $P(A) + P(B) - P(A \text{ and } B)$.
\item Counting: multiply choices; order matters $n!$; order does not matter $\binom{n}{k}$.
\end{itemize}
\textbf{Drill next:} Quantitative Comparison strategy, then mixed data analysis sets with Data Interpretation graphs.`,
      steps: [
        {
          say: r`Let us sum up. Shape: a tail pulls the mean toward it. The normal distribution: 68, 95, 99.7, with bands of 34, 13.5 and 2.5 percent, so one standard deviation above the mean is about the 84th percentile.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'skewed right: mean $>$ median' },
            { type: 'write', text: r`$68\%$, $95\%$, $99.7\%$; $\mu + \sigma \approx 84$th` },
          ],
        },
        {
          say: r`Probability: complement for "at least one", multiply only for independent events, subtract the overlap for "or", and combinations for choosing. Next, the Quantitative Comparison strategy. Well done!`,
          board: [
            { type: 'write', text: r`$1 - P$; $\times$ if independent; $-$ overlap`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
