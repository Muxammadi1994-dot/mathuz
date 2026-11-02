import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** Number line from x = -7 to 7 at height y, with tick labels at the given positions. */
const numberLine = (y: number, ticks: [number, string][]) => [
  { type: 'line' as const, from: [-7, y] as P, to: [7, y] as P },
  ...ticks.map(([x, t]) => ({ type: 'point' as const, at: [x, y - 0.8] as P, label: t })),
];
/** Dots stacked above a number line at height y (one small circle per value). */
const dots = (y: number, xs: number[]) => {
  const seen = new Map<number, number>();
  return xs.map((x) => {
    const k = seen.get(x) ?? 0;
    seen.set(x, k + 1);
    return { type: 'circle' as const, center: [x, y + 0.6 + 0.8 * k] as P, r: 0.3 };
  });
};

/** GRE Quantitative Reasoning. Statistics: center, spread, quartiles, standard deviation — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'gre-u4-t1',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Statistics: Center, Spread and Standard Deviation (GRE Quantitative)',
    objectives: [
      'Find the mean, median, mode and range of a list or a frequency table',
      r`Use sum $=$ mean $\cdot$ count for missing values and weighted averages`,
      'Find quartiles and the interquartile range and read a boxplot',
      'Compute a standard deviation and compare spreads without computing',
      'Predict how adding or multiplying changes the mean and the standard deviation',
    ],
    prerequisites: ['Arithmetic with decimals', 'Ordering numbers', 'Square roots'],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Data analysis on the GRE',
        goal: 'Know how statistics appears on the GRE and recall the mean',
        keyPoints: [
          'About a quarter of GRE Quant is data analysis, including Data Interpretation sets',
          'Mean $=$ sum divided by count',
        ],
        exampleIdeas: [r`$4, 7, 7, 10, 12$: mean $8$`],
      },
      {
        id: 'center',
        kind: 'define',
        title: 'Mean, median, mode',
        goal: 'Define the measures of center and find them in sorted data',
        keyPoints: [
          'Median: the middle of the SORTED list, or the average of the two middle values',
          'Mode: the most frequent value; range: max minus min',
        ],
        exampleIdeas: [r`$3, 9, 5, 12, 7, 10$: median $8$`],
      },
      {
        id: 'sum',
        kind: 'method',
        title: 'The sum trick and weighted averages',
        goal: 'Solve average problems through the total',
        keyPoints: [
          r`Sum $=$ mean $\cdot$ count`,
          'Weighted average: total of all values divided by total count',
        ],
        exampleIdeas: [r`Mean of $5$ is $12$, after removing one the mean is $11$: removed $16$`],
      },
      {
        id: 'spread',
        kind: 'define',
        title: 'Quartiles, IQR and boxplots',
        goal: 'Find quartiles and the interquartile range and read a boxplot',
        keyPoints: [
          'The median splits the sorted data into halves; $Q_1$ and $Q_3$ are the medians of the halves',
          r`IQR $= Q_3 - Q_1$; a boxplot shows min, $Q_1$, median, $Q_3$, max`,
        ],
        exampleIdeas: [r`$2, 4, 5, 7, 9, 10, 12, 15$: $Q_1 = 4.5$, $Q_3 = 11$, IQR $6.5$`],
      },
      {
        id: 'sd',
        kind: 'define',
        title: 'Standard deviation',
        goal: 'Compute a standard deviation and know how it reacts to changes in the data',
        keyPoints: [
          'SD measures the typical distance from the mean',
          'Adding a constant does not change the SD; multiplying by $k$ multiplies it by $|k|$',
          'Usually you compare spreads instead of computing',
        ],
        exampleIdeas: [r`$2, 4, 4, 4, 5, 5, 7, 9$: mean $5$, SD $2$`],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked GRE problems: from basic to hard',
        goal: 'Solve a ladder of GRE-style statistics questions in all formats',
        keyPoints: [
          'Score needed for a target average',
          'Weighted average of two groups',
          'Median from a frequency table',
          'Comparing standard deviations',
          'Extreme value with a given mean and median',
        ],
        exampleIdeas: [
          r`Average $85$ on $4$ tests, target $87$: need $95$`,
          r`$20$ at $70$ and $30$ at $80$: $76$`,
          r`Five distinct positive integers, mean $10$, median $12$: largest at most $22$`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'GRE traps',
        goal: 'Recognize the typical statistics traps',
        keyPoints: [
          'Taking the median of an unsorted list',
          'Averaging averages of groups of different sizes',
          'Thinking that adding a constant changes the standard deviation',
        ],
        exampleIdeas: [r`$10$ at $80$ and $30$ at $60$: $65$, not $70$`],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the main tools and what to drill next',
        keyPoints: [
          r`The mean is the sum divided by the count, so most average problems are solved through the total: sum $=$ mean $\cdot$ count, including weighted averages of groups.`,
          'The median is the middle of the sorted data, the quartiles are the medians of its halves, and the interquartile range $Q_3 - Q_1$ is the width of the box in a boxplot.',
          r`The standard deviation measures the typical distance from the mean: adding a constant does not change it, multiplying by $k$ multiplies it by $|k|$, and spreads are usually compared without computing.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{remark}[data analysis on the GRE]
About a quarter of the GRE Quantitative questions are data analysis: statistics, distributions, probability and \textbf{Data Interpretation} sets, where several questions share one table or graph. The on-screen calculator helps with sums, but most questions reward understanding over arithmetic.
\end{remark}
\begin{definition}
The \textbf{mean} (arithmetic mean, average) of $n$ numbers is
\[ \bar{x} = \frac{x_1 + x_2 + \ldots + x_n}{n}. \]
\end{definition}
\begin{example}
The mean of $4, 7, 7, 10, 12$ is $\frac{40}{5} = 8$.
\end{example}`,
      steps: [
        {
          say: r`Welcome to GRE statistics! About a quarter of the Quant questions are data analysis, often in Data Interpretation sets: one graph or table with several questions. Our first tool is the mean: add the values, divide by how many there are.`,
          board: [
            { type: 'write', text: 'GRE data analysis: about 1/4 of Quant', color: BLUE },
            { type: 'formula', latex: r`\bar{x} = \frac{x_1 + x_2 + \ldots + x_n}{n}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Here is a small data set on a dot plot: 4, 7, 7, 10 and 12. Before you compute, estimate: the values cluster around 7 to 10. Now find the exact mean.`,
          board: [
            ...numberLine(-3, [
              [-6, '2'],
              [-4, '4'],
              [-2, '6'],
              [0, '8'],
              [2, '10'],
              [4, '12'],
            ]),
            ...dots(-3, [-4, -1, -1, 2, 4]),
            { type: 'write', text: r`$4, 7, 7, 10, 12$: mean $= ?$`, color: BLUE },
          ],
          check: {
            question: r`What is the mean of $4, 7, 7, 10, 12$?`,
            choices: ['$8$', '$7$', r`$7.5$`, '$10$'],
            answerIndex: 0,
            explanation: r`$4 + 7 + 7 + 10 + 12 = 40$ and $\frac{40}{5} = 8$. $7$ is the median and the mode.`,
          },
        },
      ],
    },
    /* 2. center */
    {
      materialLatex: r`\begin{definition}
\begin{itemize}
\item The \textbf{median} is the middle value of the data \emph{sorted} in order; for an even number of values it is the average of the two middle values.
\item The \textbf{mode} is the most frequent value (there may be several, or none).
\item The \textbf{range} is the greatest value minus the least value.
\end{itemize}
\end{definition}
\begin{example}
For $3, 9, 5, 12, 7, 10$: sorted $3, 5, 7, 9, 10, 12$, median $\frac{7 + 9}{2} = 8$, range $12 - 3 = 9$, no mode.
\end{example}
\begin{remark}
The median is not affected by extreme values (outliers); the mean is pulled toward them.
\end{remark}`,
      steps: [
        {
          say: r`The median is the middle value — but only after sorting. With an odd count there is one middle value; with an even count, take the average of the two middle values. The mode is the most frequent value, and the range is the largest minus the smallest.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'median: middle of the SORTED list', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'even count: average of the two middle values' },
            { type: 'write', text: 'mode: most frequent; range $=$ max $-$ min' },
          ],
        },
        {
          say: r`The median resists outliers; the mean does not. Change 12 to 120 in our first list: the median stays 7, but the mean jumps from 8 to $\frac{148}{5} = 29.6$. GRE questions often ask which measure changes.`,
          board: [
            { type: 'write', text: r`$4, 7, 7, 10, 120$: median $7$, mean $29.6$`, color: BLUE },
            { type: 'write', text: 'outliers pull the mean, not the median', color: RED },
          ],
        },
        {
          say: r`Now an even count: 3, 9, 5, 12, 7, 10. Sort first, then average the two middle values. What is the median?`,
          board: [{ type: 'write', text: r`$3, 9, 5, 12, 7, 10$`, color: BLUE }],
          check: {
            question: r`What is the median of $3, 9, 5, 12, 7, 10$?`,
            choices: ['$8$', r`$8.5$`, '$7$', '$9$'],
            answerIndex: 0,
            explanation: r`Sorted: $3, 5, 7, 9, 10, 12$; median $\frac{7 + 9}{2} = 8$. $8.5$ averages the unsorted middle values $5$ and $12$.`,
          },
        },
      ],
    },
    /* 3. sum trick */
    {
      materialLatex: r`\begin{rule}[work with the sum]
\[ \text{sum} = \text{mean} \cdot \text{count}. \]
To find a missing or removed value, compare the sums before and after.
\end{rule}
\begin{rule}[weighted average]
If $n_1$ values have mean $m_1$ and $n_2$ values have mean $m_2$, the combined mean is
\[ \frac{n_1 m_1 + n_2 m_2}{n_1 + n_2}. \]
It lies between $m_1$ and $m_2$, closer to the mean of the larger group.
\end{rule}
\begin{example}
Five numbers have mean $12$; after one is removed the mean is $11$. The sums are $60$ and $44$, so the removed number is $16$.
\end{example}`,
      steps: [
        {
          say: r`The most useful idea in GRE averages: work with the sum, not the mean. Sum equals mean times count. Five numbers with mean 12 add up to 60 — no matter what they are.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\text{sum} = \text{mean} \cdot \text{count}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$5$ numbers, mean $12$: sum $= 60$`, color: BLUE },
          ],
        },
        {
          say: r`One number is removed, and the mean of the remaining four is 11. Compare the totals before and after. Which number was removed?`,
          board: [
            { type: 'write', text: r`after: $4$ numbers, mean $11$: sum $= ?$`, color: BLUE },
          ],
          check: {
            question: r`The mean of five numbers is $12$. When one number is removed, the mean of the remaining numbers is $11$. What number was removed?`,
            choices: ['$16$', '$1$', '$12$', '$11$'],
            answerIndex: 0,
            explanation: r`Before: $5 \cdot 12 = 60$; after: $4 \cdot 11 = 44$; removed: $60 - 44 = 16$. The answer $1$ just subtracts the means.`,
          },
        },
      ],
    },
    /* 4. spread: quartiles and boxplots */
    {
      materialLatex: r`\begin{definition}
Sort the data. The median splits it into a lower half and an upper half. The \textbf{first quartile} $Q_1$ is the median of the lower half, the \textbf{third quartile} $Q_3$ the median of the upper half. The \textbf{interquartile range} is $\text{IQR} = Q_3 - Q_1$: the spread of the middle half of the data.
\end{definition}
\begin{remark}[boxplot]
A boxplot shows five numbers: minimum, $Q_1$, median, $Q_3$, maximum. The box goes from $Q_1$ to $Q_3$ (its width is the IQR), with a line at the median; the whiskers reach the minimum and the maximum.
\end{remark}
\begin{example}
$2, 4, 5, 7, 9, 10, 12, 15$: median $\frac{7 + 9}{2} = 8$; lower half $2, 4, 5, 7$ gives $Q_1 = 4.5$; upper half $9, 10, 12, 15$ gives $Q_3 = 11$; $\text{IQR} = 6.5$, range $13$.
\end{example}`,
      steps: [
        {
          say: r`The range uses only two values, so it is sensitive to outliers. A better measure is the interquartile range. Split the sorted data at the median; the medians of the two halves are the quartiles $Q_1$ and $Q_3$, and the IQR is $Q_3 - Q_1$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2, 4, 5, 7 \mid 9, 10, 12, 15$`, color: BLUE },
            { type: 'write', text: r`median $= \frac{7 + 9}{2} = 8$` },
            { type: 'write', text: r`$Q_1 = \frac{4 + 5}{2} = 4.5$` },
          ],
        },
        {
          say: r`This is exactly what a boxplot draws: whiskers to the minimum 2 and the maximum 15, the box from $Q_1$ to $Q_3$, and a line at the median 8. The width of the box is the IQR.`,
          board: [
            ...numberLine(-4, [
              [-4.8, '2'],
              [-2.8, '4.5'],
              [0, '8'],
              [2.4, '11'],
              [5.6, '15'],
            ]),
            {
              type: 'polygon',
              points: [
                [-2.8, -2.5],
                [2.4, -2.5],
                [2.4, -0.5],
                [-2.8, -0.5],
              ],
            },
            { type: 'line', from: [0, -2.5], to: [0, -0.5], color: RED },
            { type: 'line', from: [-4.8, -1.5], to: [-2.8, -1.5] },
            { type: 'line', from: [2.4, -1.5], to: [5.6, -1.5] },
            { type: 'write', text: r`box: $Q_1$ to $Q_3$, line at the median`, color: RED },
          ],
        },
        {
          say: r`Finish the job. The upper half is 9, 10, 12, 15. Find $Q_3$, then the interquartile range.`,
          board: [{ type: 'write', text: r`upper half: $9, 10, 12, 15$`, color: BLUE }],
          check: {
            question: r`What is the interquartile range of $2, 4, 5, 7, 9, 10, 12, 15$?`,
            choices: [r`$6.5$`, '$13$', '$8$', '$11$'],
            answerIndex: 0,
            explanation: r`$Q_3 = \frac{10 + 12}{2} = 11$ and $Q_1 = 4.5$, so $\text{IQR} = 11 - 4.5 = 6.5$. $13$ is the range.`,
          },
        },
      ],
    },
    /* 5. standard deviation */
    {
      materialLatex: r`\begin{definition}
The \textbf{standard deviation} of $x_1, \ldots, x_n$ with mean $\bar{x}$ is
\[ \sigma = \sqrt{\frac{(x_1 - \bar{x})^2 + \ldots + (x_n - \bar{x})^2}{n}}. \]
It measures how far the values typically are from the mean. (The GRE divides by $n$.)
\end{definition}
\begin{example}
$2, 4, 4, 4, 5, 5, 7, 9$: mean $5$; squared deviations $9, 1, 1, 1, 0, 0, 4, 16$, sum $32$; $\frac{32}{8} = 4$; $\sigma = 2$.
\end{example}
\begin{property}
\begin{itemize}
\item Adding the same number to every value shifts the mean but does not change $\sigma$.
\item Multiplying every value by $k$ multiplies the mean by $k$ and $\sigma$ by $|k|$.
\item $\sigma = 0$ only if all values are equal; values far from the mean increase $\sigma$.
\end{itemize}
\end{property}`,
      steps: [
        {
          say: r`The standard deviation measures the typical distance from the mean. The recipe: find the mean, square each deviation, average the squares, take the square root. For 2, 4, 4, 4, 5, 5, 7, 9 the mean is 5, the squares add to 32, $\frac{32}{8} = 4$, and the standard deviation is 2.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\sigma = \sqrt{\frac{(x_1 - \bar{x})^2 + \ldots + (x_n - \bar{x})^2}{n}}`,
            },
            { type: 'write', text: r`deviations$^2$: $9, 1, 1, 1, 0, 0, 4, 16$; sum $32$` },
            { type: 'write', text: r`$\sigma = \sqrt{\frac{32}{8}} = \sqrt{4} = 2$`, color: GREEN },
          ],
        },
        {
          say: r`On the GRE you rarely compute it; you reason about it. Add 100 to every value and the whole picture slides right — the spread is the same. Multiply every value by 3 and all distances triple, so the standard deviation triples.`,
          board: [
            { type: 'write', text: r`$x + c$: SD unchanged`, color: RED },
            { type: 'write', text: r`$k \cdot x$: SD $\times |k|$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Combine both rules. A data set has standard deviation 3. Every value is doubled, and then 5 is added. Which step changes the spread, and which does not?`,
          board: [{ type: 'write', text: r`SD $= 3$; new value $= 2x + 5$`, color: BLUE }],
          check: {
            question: r`A data set has a standard deviation of $3$. Each value is multiplied by $2$ and then increased by $5$. What is the standard deviation of the new data set?`,
            choices: ['$6$', '$11$', '$3$', '$12$'],
            answerIndex: 0,
            explanation: r`Doubling doubles the SD to $6$; adding $5$ does not change it. $11 = 2 \cdot 3 + 5$ wrongly applies the shift to the SD.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
A student's average on $4$ tests is $85$. What score on the fifth test gives an average of $87$?
\end{example}
\begin{solution}
Needed total $5 \cdot 87 = 435$, current total $4 \cdot 85 = 340$, so the fifth score is $95$.
\end{solution}
\begin{example}
$20$ students averaged $70$ and $30$ students averaged $80$. Find the average of all $50$.
\end{example}
\begin{solution}
$\frac{20 \cdot 70 + 30 \cdot 80}{50} = \frac{3800}{50} = 76$.
\end{solution}
\begin{example}[frequency table]
The values $1, 2, 3, 4$ occur $3, 5, 4, 8$ times. Find the median.
\end{example}
\begin{solution}
$n = 20$; the median is the average of the $10$th and $11$th values. The first $8$ values are $1$s and $2$s, the $9$th to $12$th are $3$s, so the median is $3$.
\end{solution}
\begin{example}[Quantitative Comparison]
Quantity A: the standard deviation of $1, 2, 3, 4, 5$. Quantity B: the standard deviation of $1, 1, 3, 5, 5$.
\end{example}
\begin{solution}
Both have mean $3$; in B the values are farther from $3$ (squared deviations $4, 4, 0, 4, 4$ against $4, 1, 0, 1, 4$). B is greater.
\end{solution}
\begin{example}[hard, numeric entry]
Five different positive integers have mean $10$ and median $12$. What is the greatest possible value of the largest?
\end{example}
\begin{solution}
The sum is $50$. Write $a < b < 12 < d < e$. To make $e$ large, make the others small: $a = 1$, $b = 2$, $d = 13$. Then $e = 50 - 1 - 2 - 12 - 13 = 22$.
\end{solution}`,
      steps: [
        {
          say: r`Example one, basic: the average of four tests is 85; what score on the fifth gives 87? Use sums. The target total is $5 \cdot 87 = 435$, the current total is $4 \cdot 85 = 340$, so the fifth test must be 95.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) need $5 \cdot 87 = 435$, have $4 \cdot 85 = 340$`,
              color: BLUE,
            },
            { type: 'write', text: r`fifth $= 435 - 340 = 95$`, color: GREEN },
          ],
        },
        {
          say: r`Two, the weighted average: 20 students averaged 70 and 30 students averaged 80. Since the groups are different sizes, the answer is not 75; it is pulled toward 80. Compute the totals and divide.`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{20 \cdot 70 + 30 \cdot 80}{50} = \frac{1400 + 2400}{50}$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`$20$ students have an average score of $70$ and $30$ other students have an average score of $80$. What is the average score of all $50$ students?`,
            choices: ['$76$', '$75$', '$78$', '$74$'],
            answerIndex: 0,
            explanation: r`$\frac{1400 + 2400}{50} = \frac{3800}{50} = 76$. $75$ averages the two averages, ignoring the group sizes.`,
          },
        },
        {
          say: r`Three, a frequency table: values 1, 2, 3, 4 occur 3, 5, 4 and 8 times. That is 20 values, so the median is the average of the 10th and the 11th. Count: positions 1 to 8 are 1s and 2s, positions 9 to 12 are 3s — the median is 3.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) value: $1, 2, 3, 4$; count: $3, 5, 4, 8$`, color: BLUE },
            { type: 'write', text: r`$n = 20$: average of the $10$th and $11$th` },
            {
              type: 'write',
              text: r`$1$–$8$: ones, twos; $9$–$12$: threes $\Rightarrow 3$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Four, Quantitative Comparison: compare the standard deviations of 1, 2, 3, 4, 5 and 1, 1, 3, 5, 5. Do not compute! Both have mean 3. Look at the dot plots: which set sits farther from the middle?`,
          board: [
            { type: 'newPage' },
            ...numberLine(1, [
              [-4, '1'],
              [-2, '2'],
              [0, '3'],
              [2, '4'],
              [4, '5'],
            ]),
            ...dots(1, [-4, -2, 0, 2, 4]),
            ...numberLine(-5, [
              [-4, '1'],
              [0, '3'],
              [4, '5'],
            ]),
            ...dots(-5, [-4, -4, 0, 4, 4]),
          ],
          check: {
            question: r`Quantity A: the standard deviation of $1, 2, 3, 4, 5$. Quantity B: the standard deviation of $1, 1, 3, 5, 5$.`,
            choices: [
              'Quantity A is greater',
              'Quantity B is greater',
              'The two quantities are equal',
              'The relationship cannot be determined',
            ],
            answerIndex: 1,
            explanation: r`Same mean $3$, but B moved $2 \to 1$ and $4 \to 5$, away from the mean: squared deviations $16$ in total against $10$. B is more spread out.`,
          },
        },
        {
          say: r`Five, the hardest type: five different positive integers with mean 10 and median 12. The sum is 50. Sort them: two below 12, then 12, then two above. To make the largest as big as possible, make all the others as small as the rules allow.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) sum $= 5 \cdot 10 = 50$`, color: BLUE },
            { type: 'write', text: r`$a < b < 12 < d < e$` },
            { type: 'write', text: r`smallest: $a = 1$, $b = 2$, $d = 13$` },
          ],
        },
        {
          say: r`So $e = 50 - 1 - 2 - 12 - 13$. Notice that $d$ cannot be 12 again, because the integers are different. What do you enter in the box?`,
          board: [{ type: 'write', text: r`$e = 50 - 1 - 2 - 12 - 13 = \ ?$`, color: BLUE }],
          check: {
            question: r`Five different positive integers have a mean of $10$ and a median of $12$. What is the greatest possible value of the largest of these integers?`,
            choices: ['$22$', '$24$', '$23$', '$38$'],
            answerIndex: 0,
            explanation: r`$1 + 2 + 12 + 13 + e = 50$ gives $e = 22$. $24$ would need $d = 12$ and $a = b = 1$, which repeats values.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[trap 1: unsorted median]
The median is the middle of the \emph{sorted} list. In $9, 1, 4$ the median is $4$, not $1$.
\end{remark}
\begin{remark}[trap 2: average of averages]
Groups of different sizes need a weighted average: $10$ students averaging $80$ and $30$ averaging $60$ give $\frac{800 + 1800}{40} = 65$, not $70$.
\end{remark}
\begin{remark}[trap 3: shifting and SD]
Adding the same number to all values changes the mean, median and mode but not the range, the IQR or the standard deviation.
\end{remark}`,
      steps: [
        {
          say: r`The traps. One: taking the middle of an unsorted list — in 9, 1, 4 the median is 4, not 1. Two: averaging averages when the groups have different sizes. The combined mean always lies closer to the bigger group.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$9, 1, 4$: median $1$ ✗; sorted $1, 4, 9$: $4$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{80 + 60}{2}$ ✗ when the groups differ in size`,
              color: RED,
            },
          ],
        },
        {
          say: r`Three: a shift changes the center but not the spread. If every salary rises by 500, the mean and median rise by 500, but the range, the IQR and the standard deviation stay the same.`,
          board: [
            { type: 'write', text: r`$+c$: center moves, spread stays`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`A Quantitative Comparison on trap two. Class X has 10 students with average 80; class Y has 30 students with average 60. Compare the combined average with 70.`,
          board: [
            {
              type: 'write',
              text: r`$10$ at $80$, $30$ at $60$. A: combined, B: $70$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Class X has $10$ students with an average score of $80$; class Y has $30$ students with an average score of $60$. Quantity A: the average score of all $40$ students. Quantity B: $70$.`,
            choices: [
              'Quantity A is greater',
              'Quantity B is greater',
              'The two quantities are equal',
              'The relationship cannot be determined',
            ],
            answerIndex: 1,
            explanation: r`$\frac{10 \cdot 80 + 30 \cdot 60}{40} = \frac{2600}{40} = 65 < 70$. The larger class pulls the average toward $60$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Mean $=$ sum $\div$ count; sum $=$ mean $\cdot$ count; weighted average $\frac{n_1 m_1 + n_2 m_2}{n_1 + n_2}$.
\item Median: middle of the sorted data; mode: most frequent; range: max $-$ min.
\item $Q_1$, $Q_3$: medians of the halves; $\text{IQR} = Q_3 - Q_1$; boxplot: min, $Q_1$, median, $Q_3$, max.
\item Standard deviation: typical distance from the mean; $+c$ keeps it, $\cdot k$ multiplies it by $|k|$.
\end{itemize}
\textbf{Drill next:} Data Interpretation sets (tables and graphs) and distributions: the normal distribution, percentiles and probability.`,
      steps: [
        {
          say: r`Let us sum up. Averages are solved through sums, including weighted averages of groups. The median is the middle of the sorted data, and the quartiles split each half again, giving the boxplot and the IQR.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`sum $=$ mean $\cdot$ count` },
            { type: 'write', text: r`median: sorted; IQR $= Q_3 - Q_1$` },
          ],
        },
        {
          say: r`The standard deviation is the typical distance from the mean: a shift keeps it, a multiplication by $k$ scales it by $|k|$, and comparisons rarely need a computation. Next, drill Data Interpretation sets and then distributions. Excellent work!`,
          board: [
            { type: 'write', text: r`SD: $+c$ same, $\cdot k$ gives $\times |k|$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
