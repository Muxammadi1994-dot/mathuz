import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];

/** Dot plot: a number line at y = -3, value labels below it, one small circle per data value stacked above. */
const dotPlot = (xs: number[], labels: string[], counts: number[]) => [
  { type: 'line' as const, from: [-7, -3] as P, to: [7, -3] as P },
  ...xs.map((x, i) => ({ type: 'point' as const, at: [x, -4.6] as P, label: labels[i]! })),
  ...xs.flatMap((x, i) =>
    Array.from({ length: counts[i]! }, (_, k) => ({
      type: 'circle' as const,
      center: [x, -2.3 + 0.9 * k] as P,
      r: 0.35,
    })),
  ),
];

/** Histogram: bars of width w starting at x0 on the baseline y = -4, bin edges labelled below. */
const histogram = (x0: number, w: number, heights: number[], edges: string[]) => [
  ...heights.map((h, i) => ({
    type: 'polygon' as const,
    points: [
      [x0 + w * i, -4],
      [x0 + w * (i + 1), -4],
      [x0 + w * (i + 1), -4 + h],
      [x0 + w * i, -4 + h],
    ] as P[],
  })),
  ...edges.map((t, i) => ({ type: 'point' as const, at: [x0 + w * i, -5.6] as P, label: t })),
];

/** Digital SAT. One-variable data: mean, median, spread, dot plots, histograms and outliers — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-psda-one-var-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'One-Variable Data: Center, Spread and Outliers (Digital SAT)',
    objectives: [
      'Find the mean and the median of a list, a frequency table, a dot plot and a histogram',
      'Use sum $=$ mean $\\times$ count to find missing values and combined (weighted) means',
      'Compare the spread of data sets with the range and the standard deviation without heavy computation',
      'Predict how an outlier, or a change to every value, affects the mean, median, range and standard deviation',
      'Avoid SAT traps and check list computations quickly with Desmos',
    ],
    prerequisites: [
      'Arithmetic with whole numbers and decimals',
      'Ordering numbers',
      'Percentages',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: the mean and the median',
        goal: 'Refresh the two everyday measures of center on a small list',
        keyPoints: ['Mean $=$ sum $\\div$ count', 'Median $=$ middle value of the SORTED list'],
        exampleIdeas: ['$3, 8, 1, 9, 4$: mean $5$, median $4$'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'What does "average salary" hide?',
        goal: 'A company with one huge salary shows that the mean and the median can tell different stories',
        keyPoints: ['One extreme value pulls the mean', 'The median stays with the typical value'],
        exampleIdeas: ['$40, 42, 45, 48, 325$: mean $100$, median $45$'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Measures of center and spread',
        goal: 'Define mean, median, mode, range and standard deviation, and the identity sum $=$ mean $\\times$ count',
        keyPoints: [
          'Median for an odd and an even count',
          'Sum $=$ mean $\\times$ count',
          'Range $=$ max $-$ min',
          'Standard deviation measures the typical distance from the mean',
        ],
        exampleIdeas: [
          '$4, 7, 10, 15$: median $8.5$',
          '$48, 50, 52$ versus $30, 50, 70$',
          '$5, 5, 5, 5$ versus $2, 4, 6, 8$',
        ],
      },
      {
        id: 'displays',
        kind: 'method',
        title: 'Reading dot plots and histograms',
        goal: 'Compute the mean and median from a dot plot, and locate the median interval in a histogram',
        keyPoints: [
          'A dot plot is a frequency table: value $\\times$ frequency',
          'The median is at position $\\frac{n+1}{2}$; count from the left',
          'A histogram shows intervals, so only the median interval can be found',
        ],
        exampleIdeas: [
          'Books read: values $0$–$4$, frequencies $2, 3, 4, 2, 1$',
          'Minutes: bins $0$–$40$, frequencies $2, 7, 6, 5$',
        ],
      },
      {
        id: 'outliers',
        kind: 'theorem',
        title: 'Outliers and skew',
        goal: 'See how an outlier changes the mean, median, range and standard deviation',
        keyPoints: [
          'The mean is pulled toward an outlier; the median barely moves',
          'Removing an outlier decreases the range and the standard deviation',
          'Right skew: mean $>$ median; left skew: mean $<$ median',
        ],
        exampleIdeas: [
          '$12, 14, 15, 15, 16, 18, 50$: mean $20 \\to 15$, median $15$',
          '$2, 3, 3, 4, 5, 25$ without $25$',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder: missing value → combined mean → adding a value → shifting and scaling → frequency table',
        keyPoints: [
          'Missing value from the mean',
          'Weighted mean of two groups',
          'New mean after adding a value',
          'Adding a constant and multiplying by a constant',
          'Median and mean from a frequency table, with Desmos',
        ],
        exampleIdeas: [
          'mean $18$ of five numbers, four known: $18$',
          '$20$ students mean $80$, $30$ students mean $90$: $86$',
          '$8$ values mean $12$, add $30$: $14$',
          'each value $+5$: SD unchanged',
          'values $1$–$5$, frequencies $4, 6, 5, 3, 2$: median $2.5$, mean $2.65$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the classic statistics errors and how to avoid them',
        keyPoints: [
          'Taking the middle of an unsorted list',
          'Averaging two means without weights',
          'Taking the median of the frequencies instead of the values',
          'Confusing "large values" with "large spread"',
        ],
        exampleIdeas: ['$\\frac{80 + 90}{2} = 85$ ✗', '$100, 101, 102$ has a small SD'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the one-variable statistics toolkit',
        keyPoints: [
          'The mean is the sum divided by the count, so sum $=$ mean $\\times$ count finds missing values and combined means, while the median is the middle of the sorted list.',
          'Range and standard deviation measure spread: the standard deviation is the typical distance of the values from the mean, and adding a constant to every value does not change it.',
          'An outlier pulls the mean, the range and the standard deviation strongly but barely moves the median, so the median is the better center for skewed data.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
The \textbf{mean} (arithmetic average) of a data set is
\[ \text{mean} = \frac{\text{sum of the values}}{\text{number of values}}. \]
The \textbf{median} is the middle value when the values are listed in increasing order.
\end{definition}
\begin{example}
For $3, 8, 1, 9, 4$: the sum is $25$, so the mean is $25 \div 5 = 5$. Sorted: $1, 3, 4, 8, 9$, so the median is $4$.
\end{example}`,
      steps: [
        {
          say: r`Welcome! Every Digital SAT has a few statistics questions, and they are some of the fastest points on the test if you know the tools. We start with two old friends. The mean is the sum divided by the count: for $3, 8, 1, 9, 4$ the sum is 25 and the count is 5, so the mean is 5.`,
          board: [
            { type: 'write', text: 'One-variable data', color: BLUE },
            { type: 'formula', latex: r`\text{mean} = \frac{\text{sum}}{\text{count}}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$3, 8, 1, 9, 4$: $\frac{25}{5} = 5$` },
          ],
        },
        {
          say: r`The median is the middle value, but only after you sort the list. That one word, sorted, is where many students lose the point. What is the median of the same five numbers?`,
          board: [
            { type: 'write', text: r`median: SORT first!`, color: RED },
            { type: 'write', text: r`$3, 8, 1, 9, 4 \to\ ?$` },
          ],
          check: {
            question: r`What is the median of the data set $3, 8, 1, 9, 4$?`,
            choices: [r`$4$`, r`$1$`, r`$5$`, r`$8$`],
            answerIndex: 0,
            explanation: r`Sorted: $1, 3, 4, 8, 9$, and the middle value is $4$. The choice $1$ is the middle of the unsorted list, and $5$ is the mean.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A small company pays five employees $40$, $42$, $45$, $48$ and $325$ thousand dollars per year. The mean salary is $\frac{500}{5} = 100$ thousand dollars, but the median is $45$ thousand dollars.
\end{example}
\begin{remark}
Four of the five employees earn less than half of the mean. One extreme value (the owner's salary) pulled the mean far from the typical value; the median was not affected.
\end{remark}`,
      steps: [
        {
          say: r`A job advertisement says: "average salary at our company — 100 thousand dollars". Sounds great. Here are the actual salaries of the five employees, in thousands: 40, 42, 45, 48 and the owner's 325. The sum is 500, so the mean really is 100.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$40, 42, 45, 48, 325$ (thousand dollars)`, color: BLUE },
            { type: 'write', text: r`mean $= \frac{500}{5} = 100$` },
          ],
        },
        {
          say: r`But the median is 45 — and four people out of five earn less than half of the "average". One extreme value dragged the mean up; the median stayed with the typical worker. So the question "which measure describes the data better" is real, and the SAT asks it.`,
          board: [
            { type: 'write', text: r`median $= 45$`, color: GREEN },
            { type: 'write', text: 'one extreme value pulls the MEAN', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
Let a data set have $n$ values sorted in increasing order.
\begin{itemize}
\item If $n$ is odd, the \textbf{median} is the value in position $\frac{n+1}{2}$.
\item If $n$ is even, the median is the mean of the two middle values (positions $\frac{n}{2}$ and $\frac{n}{2} + 1$).
\item The \textbf{mode} is the most frequent value.
\item The \textbf{range} is the maximum minus the minimum.
\item The \textbf{standard deviation} (SD) measures how far, typically, the values are from the mean: values clustered near the mean give a small SD, values spread far away give a large SD.
\end{itemize}
\end{definition}
\begin{rule}[sum from the mean]
\[ \text{sum} = \text{mean} \times \text{count}. \]
\end{rule}
\begin{example}
$4, 7, 10, 15$: the median is $\frac{7 + 10}{2} = 8.5$.
The sets $48, 50, 52$ and $30, 50, 70$ both have mean $50$, but the second has a much larger range ($40$ versus $4$) and a larger standard deviation.
\end{example}
\begin{remark}
The SAT does not ask you to compute a standard deviation by hand; it asks you to \emph{compare} standard deviations by looking at how spread out the values are.
\end{remark}`,
      steps: [
        {
          say: r`Now the precise rules. With $n$ sorted values and $n$ odd, the median sits in position $\frac{n+1}{2}$. With $n$ even there are two middle values, and the median is their mean. For $4, 7, 10, 15$ the middle pair is 7 and 10, so the median is 8.5 — not a value from the list, and that is fine.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$n$ odd: median in position $\frac{n+1}{2}$`, color: BLUE },
            { type: 'write', text: r`$n$ even: mean of the two middle values`, color: BLUE },
            { type: 'write', text: r`$4, 7, 10, 15$: $\frac{7 + 10}{2} = 8.5$`, color: GREEN },
          ],
        },
        {
          say: r`The single most useful formula in this lesson is the mean formula turned around: the sum equals the mean times the count. Whenever a question gives you a mean and asks about a missing, added or removed value, convert the mean into a sum first.`,
          board: [
            { type: 'formula', latex: r`\text{sum} = \text{mean} \times \text{count}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Center is half the story; the other half is spread. The range is max minus min. The standard deviation measures the typical distance of the values from the mean. Look: $48, 50, 52$ and $30, 50, 70$ have the same mean 50, but the second set is far more spread out, so its standard deviation is larger.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`range $=$ max $-$ min`, color: BLUE },
            { type: 'write', text: 'SD = typical distance from the mean', color: BLUE },
            { type: 'write', text: r`$48, 50, 52$: mean $50$, range $4$, small SD` },
            { type: 'write', text: r`$30, 50, 70$: mean $50$, range $40$, large SD`, color: RED },
          ],
        },
        {
          say: r`You will never compute an SD by hand on the SAT — you compare. Here are two sets with the same mean, 5. Which statement is true?`,
          board: [{ type: 'write', text: r`A: $5, 5, 5, 5$; B: $2, 4, 6, 8$`, color: BLUE }],
          check: {
            question: r`Data set A is $5, 5, 5, 5$ and data set B is $2, 4, 6, 8$. Which statement is true?`,
            choices: [
              'B has the larger standard deviation.',
              'A has the larger standard deviation.',
              'They have equal standard deviations.',
              'It cannot be determined without a calculator.',
            ],
            answerIndex: 0,
            explanation: r`Both means are $5$. In A every value equals the mean, so its SD is $0$; in B the values are $1$ to $3$ units away from the mean, so B has the larger SD.`,
          },
        },
      ],
    },
    /* 4. displays */
    {
      materialLatex: r`\begin{rule}[dot plots and frequency tables]
In a dot plot each dot is one data value. A value $v$ with $f$ dots contributes $v \cdot f$ to the sum, and the count is the total number of dots.
\end{rule}
\begin{example}
The numbers of books read last month by $12$ students:
\begin{center}
\begin{tabular}{c|ccccc}
books & 0 & 1 & 2 & 3 & 4 \\ \hline
students & 2 & 3 & 4 & 2 & 1
\end{tabular}
\end{center}
Sum $= 0 \cdot 2 + 1 \cdot 3 + 2 \cdot 4 + 3 \cdot 2 + 4 \cdot 1 = 21$, so the mean is $\frac{21}{12} = 1.75$. The median is the mean of the 6th and 7th values; counting from the left, both are $2$, so the median is $2$. The mode is also $2$.
\end{example}
\begin{rule}[histograms]
A histogram groups values into intervals (bins), so the exact values are lost. You can still find the \emph{interval} that contains the median by counting from the left.
\end{rule}
\begin{example}
Times (in minutes) of $20$ students: $0$–$10$: $2$, $10$–$20$: $7$, $20$–$30$: $6$, $30$–$40$: $5$. The median is between the 10th and 11th values. The first two bars hold $2 + 7 = 9$ values, so both the 10th and 11th values are in the $20$–$30$ interval.
\end{example}`,
      steps: [
        {
          say: r`On the SAT, data rarely come as a plain list; they come as a picture. Here is a dot plot: how many books each of 12 students read last month. Each circle is one student. So two students read 0 books, three read 1, four read 2, two read 3, and one read 4.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Dot plot: books read (12 students)', color: BLUE },
            { type: 'write', text: r`frequencies: $2, 3, 4, 2, 1$` },
            ...dotPlot([-6, -3, 0, 3, 6], ['0', '1', '2', '3', '4'], [2, 3, 4, 2, 1]),
          ],
        },
        {
          say: r`A dot plot is just a frequency table. For the sum, multiply each value by its number of dots: $0 \cdot 2 + 1 \cdot 3 + 2 \cdot 4 + 3 \cdot 2 + 4 \cdot 1 = 21$. Divide by 12 dots, not by 5 columns: the mean is 1.75. For the median, the 6th and 7th dots from the left are both in the column "2", so the median is 2.`,
          board: [
            { type: 'write', text: r`sum $= 0 + 3 + 8 + 6 + 4 = 21$` },
            { type: 'write', text: r`mean $= \frac{21}{12} = 1.75$`, color: GREEN },
            { type: 'write', text: r`median: 6th and 7th dots $\to 2$`, color: GREEN },
          ],
        },
        {
          say: r`A histogram is different: the bars show how many values fall in each interval. Here, times of 20 students: 2 in the 0 to 10 minute bin, 7 in 10 to 20, 6 in 20 to 30, and 5 in 30 to 40. The exact values are hidden, so we cannot compute the exact mean or median — but we can find the interval that contains the median.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Histogram: minutes (20 students)', color: BLUE },
            { type: 'write', text: r`bins $0$–$40$; heights $2, 7, 6, 5$` },
            ...histogram(-6, 3, [1.6, 5.6, 4.8, 4], ['0', '10', '20', '30', '40']),
          ],
        },
        {
          say: r`With 20 values, the median is the mean of the 10th and 11th values. Count from the left, bar by bar. Which interval contains the median? Careful: it is not automatically the tallest bar.`,
          board: [{ type: 'write', text: r`median: 10th and 11th of $20$`, color: RED }],
          check: {
            question: r`For the histogram above (frequencies $2, 7, 6, 5$ for the bins $0$–$10$, $10$–$20$, $20$–$30$, $30$–$40$), which interval contains the median?`,
            choices: [r`$20$–$30$`, r`$10$–$20$`, r`$30$–$40$`, r`$0$–$10$`],
            answerIndex: 0,
            explanation: r`The first two bars hold $2 + 7 = 9$ values, so the 10th and 11th values are in the third bar, $20$–$30$. The choice $10$–$20$ is the tallest bar (the mode interval), not the median interval.`,
          },
        },
      ],
    },
    /* 5. outliers */
    {
      materialLatex: r`\begin{definition}
An \textbf{outlier} is a value much larger or much smaller than the other values of the data set.
\end{definition}
\begin{theorem}[effect of an outlier]
An outlier pulls the mean toward itself and increases the range and the standard deviation; the median changes little or not at all. Removing a large outlier therefore decreases the mean, the range and the standard deviation, while the median barely moves.
\end{theorem}
\begin{example}
$12, 14, 15, 15, 16, 18, 50$: the sum is $140$, the mean is $20$ and the median is $15$. Without $50$: the mean is $\frac{90}{6} = 15$ and the median is $\frac{15 + 15}{2} = 15$.
\end{example}
\begin{remark}[skew]
If a distribution has a long tail to the right (right-skewed), the mean is greater than the median; with a long tail to the left, the mean is less than the median. For a symmetric distribution they are about equal.
\end{remark}`,
      steps: [
        {
          say: r`Let us measure the effect of an outlier. Take $12, 14, 15, 15, 16, 18, 50$. The sum is 140, so the mean is 20, and the median, the 4th value, is 15. Now remove the 50. The mean drops to $\frac{90}{6} = 15$, but the median is still 15.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$12, 14, 15, 15, 16, 18, 50$`, color: BLUE },
            { type: 'write', text: r`mean $= \frac{140}{7} = 20$, median $= 15$` },
            { type: 'write', text: r`without $50$: mean $= \frac{90}{6} = 15$, median $= 15$` },
            { type: 'write', text: 'mean moves a lot, median barely moves', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The same idea in a picture: when a distribution has a long tail to the right, a few big values pull the mean to the right of the median. Right skew means mean greater than median; left skew, mean less than median. And an outlier always makes the range and the standard deviation bigger, because it is far from the mean.`,
          board: [
            { type: 'write', text: r`right tail: mean $>$ median` },
            { type: 'write', text: r`left tail: mean $<$ median` },
            { type: 'write', text: 'outlier: range and SD increase', color: GREEN },
            ...histogram(-6, 2, [6, 4.4, 2.4, 1.2, 0.4, 0.4], []),
          ],
        },
        {
          say: r`Your turn — this is a very typical SAT question. Do the arithmetic only if you need to; often the theorem is enough.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2, 3, 3, 4, 5, 25$: remove $25$`, color: BLUE },
          ],
          check: {
            question: r`The value $25$ is removed from the data set $2, 3, 3, 4, 5, 25$. Which statement is true?`,
            choices: [
              'The mean decreases more than the median.',
              'The median decreases more than the mean.',
              'The mean and the median do not change.',
              'The mean increases.',
            ],
            answerIndex: 0,
            explanation: r`Before: mean $\frac{42}{6} = 7$, median $\frac{3 + 4}{2} = 3.5$. After: mean $\frac{17}{5} = 3.4$, median $3$. The mean drops by $3.6$, the median only by $0.5$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}[missing value]
The mean of five numbers is $18$. Four of them are $12$, $20$, $15$ and $25$. The sum of all five is $5 \cdot 18 = 90$, so the fifth number is $90 - 72 = 18$.
\end{example}
\begin{example}[combined mean]
A class of $20$ students has a mean score of $80$, and a class of $30$ students has a mean score of $90$. The combined mean is
\[ \frac{20 \cdot 80 + 30 \cdot 90}{50} = \frac{1600 + 2700}{50} = 86. \]
\end{example}
\begin{example}[adding a value]
The mean of $8$ values is $12$. A ninth value, $30$, is added. The new sum is $96 + 30 = 126$, and the new mean is $\frac{126}{9} = 14$.
\end{example}
\begin{example}[shifting and scaling]
If $5$ is added to every value, the mean and the median increase by $5$, while the range and the standard deviation do not change. If every value is multiplied by $2$, the mean, median, range and standard deviation are all multiplied by $2$.
\end{example}
\begin{example}[frequency table, SAT hard]
\begin{center}
\begin{tabular}{c|ccccc}
value & 1 & 2 & 3 & 4 & 5 \\ \hline
frequency & 4 & 6 & 5 & 3 & 2
\end{tabular}
\end{center}
There are $20$ values; the 10th is $2$ and the 11th is $3$, so the median is $2.5$. The sum is $4 + 12 + 15 + 12 + 10 = 53$, so the mean is $\frac{53}{20} = 2.65$.
\end{example}
\begin{remark}[Desmos]
Enter a list as \texttt{L=[3,8,1,9,4]} and type \texttt{mean(L)}, \texttt{median(L)} or \texttt{stdev(L)}. For a frequency table, enter \texttt{V=[1,2,3,4,5]} and \texttt{F=[4,6,5,3,2]}; then \texttt{total(V*F)/total(F)} is the mean.
\end{remark}`,
      steps: [
        {
          say: r`The example ladder. First: the mean of five numbers is 18, and four of them are 12, 20, 15 and 25. Convert the mean to a sum: $5 \cdot 18 = 90$. The four known numbers add to 72, so the missing one is 18.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) mean of 5 numbers $= 18$; $12, 20, 15, 25, x$`,
              color: BLUE,
            },
            { type: 'write', text: r`sum $= 5 \cdot 18 = 90$` },
            { type: 'write', text: r`$x = 90 - 72 = 18$`, color: GREEN },
          ],
        },
        {
          say: r`Second: 20 students have a mean of 80, and 30 students have a mean of 90. What is the mean of all 50? The tempting answer is 85, the average of the two means. But the groups have different sizes, so convert each mean into a sum and add the sums.`,
          board: [
            { type: 'write', text: r`2) $20$ students: $80$; $30$ students: $90$`, color: BLUE },
            { type: 'write', text: r`$\frac{20 \cdot 80 + 30 \cdot 90}{50} = \ ?$` },
          ],
          check: {
            question: r`A class of $20$ students has a mean score of $80$, and a class of $30$ students has a mean score of $90$. What is the mean score of all $50$ students?`,
            choices: [r`$86$`, r`$85$`, r`$84$`, r`$88$`],
            answerIndex: 0,
            explanation: r`The total is $20 \cdot 80 + 30 \cdot 90 = 1600 + 2700 = 4300$, and $4300 \div 50 = 86$. The answer is closer to $90$ because that group is larger; $85$ ignores the group sizes.`,
          },
        },
        {
          say: r`Third: the mean of 8 values is 12, and a ninth value, 30, is added. Again sums: the old sum is 96, the new sum 126, and now we divide by 9, not by 8. The new mean is 14.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) mean of 8 values $= 12$; add $30$`, color: BLUE },
            { type: 'write', text: r`$8 \cdot 12 = 96$, $96 + 30 = 126$` },
            { type: 'write', text: r`new mean $= \frac{126}{9} = 14$`, color: GREEN },
          ],
        },
        {
          say: r`Fourth, a conceptual one. If we add 5 to every value, the whole data set slides 5 to the right: the mean and the median go up by 5, but the distances between values do not change, so the range and the standard deviation stay the same. If we multiply every value by 2, everything doubles, including the spread.`,
          board: [
            { type: 'write', text: r`4) every value $+5$: mean, median $+5$`, color: BLUE },
            { type: 'write', text: 'range and SD unchanged', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`every value $\times 2$: all four measures $\times 2$` },
          ],
          check: {
            question: r`Each of the values in a data set is increased by $7$. Which of the following does NOT change?`,
            choices: ['The standard deviation', 'The mean', 'The median', 'The maximum'],
            answerIndex: 0,
            explanation: r`Adding $7$ to every value shifts the whole data set; the distances from the mean stay the same, so the standard deviation does not change. The mean, the median and the maximum all increase by $7$.`,
          },
        },
        {
          say: r`SAT-hard: a frequency table with values 1 to 5 and frequencies 4, 6, 5, 3, 2. That is 20 values, so the median is the mean of the 10th and 11th. Running totals: 4, then 10 — the 10th value is 2; the 11th is 3. The median is 2.5. The sum is 53, so the mean is 2.65.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) values $1$–$5$, frequencies $4, 6, 5, 3, 2$`, color: BLUE },
            { type: 'write', text: r`$n = 20$; running totals $4, 10, 15, 18, 20$` },
            { type: 'write', text: r`10th $= 2$, 11th $= 3$: median $= 2.5$`, color: GREEN },
            { type: 'write', text: r`sum $= 4 + 12 + 15 + 12 + 10 = 53$` },
            { type: 'write', text: r`mean $= \frac{53}{20} = 2.65$`, color: GREEN },
          ],
        },
        {
          say: r`Use the built-in Desmos calculator to save time. Type a list, L equals bracket values, then mean of L, median of L, or stdev of L. For a frequency table, make a list of values V and a list of frequencies F; total of V times F over total of F gives the mean in one line.`,
          board: [
            { type: 'write', text: r`Desmos: L = [3, 8, 1, 9, 4]`, color: BLUE },
            { type: 'write', text: 'mean(L), median(L), stdev(L)' },
            { type: 'write', text: 'table: total(V*F)/total(F)', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: unsorted median]
The median of $7, 2, 9$ is not $2$; sorted, $2, 7, 9$, the median is $7$.
\end{remark}
\begin{remark}[mistake 2: averaging means]
Two group means can be averaged directly only when the groups have the same size. Otherwise use $\frac{\text{sum}_1 + \text{sum}_2}{n_1 + n_2}$.
\end{remark}
\begin{remark}[mistake 3: frequencies are not values]
In a frequency table the median is a \emph{value}, found by counting frequencies from the left. Do not take the median of the frequency row.
\end{remark}
\begin{remark}[mistake 4: big values are not big spread]
$100, 101, 102$ has a small standard deviation; $1, 10, 20$ has a larger one. The standard deviation depends on how far the values are from their mean, not on how large they are.
\end{remark}`,
      steps: [
        {
          say: r`Now the traps. One: taking the middle of an unsorted list — always sort first. Two: averaging two means of groups of different sizes — use sums. Three: in a frequency table, taking the median of the frequency row instead of counting values — the median must be one of the values or between two of them.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$7, 2, 9$: median $2$ ✗ → sorted: $7$ ✓`, color: RED },
            { type: 'write', text: r`$\frac{80 + 90}{2} = 85$ ✗ → use sums: $86$ ✓`, color: RED },
            { type: 'write', text: 'median of frequencies ✗ → count values ✓', color: RED },
          ],
        },
        {
          say: r`Trap four: large values do not mean large spread. The set $100, 101, 102$ has a tiny standard deviation because its values hug the mean. The set $1, 10, 20$ has much smaller numbers but a much larger spread. Look at distances, not sizes.`,
          board: [
            { type: 'write', text: r`$100, 101, 102$: small SD` },
            { type: 'write', text: r`$1, 10, 20$: larger SD`, color: GREEN },
            { type: 'write', text: 'SD = distances, not sizes', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Final check on a frequency table. Count the values carefully before you choose.`,
          board: [
            {
              type: 'formula',
              latex: r`\begin{array}{c|cccc} \text{value} & 10 & 20 & 30 & 40 \\ \hline \text{frequency} & 3 & 1 & 2 & 5 \end{array}`,
            },
          ],
          check: {
            question: r`A data set has the value $10$ three times, $20$ once, $30$ twice and $40$ five times. What is the median of the data set?`,
            choices: [r`$30$`, r`$2.5$`, r`$25$`, r`$40$`],
            answerIndex: 0,
            explanation: r`There are $3 + 1 + 2 + 5 = 11$ values, so the median is the 6th. Running totals: $3, 4, 6$ — the 6th value is $30$. The choice $2.5$ is the median of the frequencies, and $25$ is the middle of the value row.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Mean $= \frac{\text{sum}}{\text{count}}$; sum $=$ mean $\times$ count (missing values, combined means).
\item Median: the middle of the sorted list; for an even count, the mean of the two middle values.
\item Spread: range $=$ max $-$ min; the standard deviation is the typical distance from the mean.
\item An outlier pulls the mean, range and SD; the median is resistant.
\item Adding a constant to every value shifts the center but does not change the spread.
\end{itemize}
\textbf{Next topic:} two-variable data, where we look for a relationship between two quantities on a scatterplot.`,
      steps: [
        {
          say: r`Let us sum up. The mean is the sum over the count, and sum equals mean times count is your tool for missing values and combined groups. The median is the middle of the sorted list. In dot plots and tables, count values with their frequencies.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`sum $=$ mean $\times$ count` },
            { type: 'write', text: 'median: sort, then take the middle' },
          ],
        },
        {
          say: r`For spread, think of distances from the mean: that is the standard deviation. Outliers move the mean, range and SD, but hardly the median; shifting every value moves the center, not the spread. Great work — next we put two variables on one graph.`,
          board: [
            { type: 'write', text: 'outlier: mean, range, SD move; median stays', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`all values $+c$: SD unchanged`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
