import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** One "dot" in a dot plot (a small circle). */
const dot = (x: number, y: number) => ({
  type: 'circle' as const,
  center: [x, y] as [number, number],
  r: 0.4,
});

/** One bar of a bar chart: base at y = -5, width 2. */
const bar = (x: number, h: number) => ({
  type: 'polygon' as const,
  points: [
    [x, -5],
    [x + 2, -5],
    [x + 2, -5 + h],
    [x, -5 + h],
  ] as [number, number][],
});

/** Grade 7. Statistics: mean, median, mode, range and reading charts — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s5',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'Statistics: mean, median, mode and range',
    objectives: [
      'Find the mean, median, mode and range of a data set',
      'Calculate the median correctly for a data set with an even number of values',
      'Find a missing value using total = mean × number of values',
      'Read data from a dot plot and a bar chart and calculate the averages',
      'Explain how an outlier affects the mean and the median',
    ],
    prerequisites: [
      'Putting numbers in order',
      'Addition, division and decimals',
      'Linear equations in one unknown',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: data and ordering',
        goal: 'Refresh the idea of a data set, its size and writing it in increasing order',
        keyPoints: [
          'A data set is the numbers we get from observations',
          'The size of a data set is how many numbers it has',
          'Writing the data in increasing order',
        ],
        exampleIdeas: ['5, 2, 9, 2, 7 → 2, 2, 5, 7, 9'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this? The "average salary" trick',
        goal: 'Show that one data set can be described by different numbers',
        keyPoints: [
          'Salaries at a company: 3, 3, 4, 4, 26 million sum',
          'The mean is 8 million — but nobody earns 8',
          'Which number shows a "typical" salary?',
        ],
        exampleIdeas: ['total 40, mean 8, middle value 4'],
      },
      {
        id: 'measures',
        kind: 'define',
        title: 'Mean, median, mode and range',
        goal: 'Define the four measures and calculate them for one data set',
        keyPoints: [
          'Mean = total ÷ number of values',
          'Median — the middle value of the ordered data',
          'Mode — the value that occurs most often',
          'Range = largest − smallest',
        ],
        exampleIdeas: ['2, 7, 4, 7, 5: 5, 5, 7, 5'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'The median of an even-sized set and a missing value',
        goal: 'Find the median when the size is even and use total = mean × number of values',
        keyPoints: [
          'With an even number of values, the median is the mean of the two middle values',
          'Total = mean × number of values',
          'Missing value = required total − known total',
        ],
        exampleIdeas: ['3, 8, 5, 10, 6, 4 → 5.5', '5 numbers, mean 8; four are 6, 9, 7, 10 → 8'],
      },
      {
        id: 'charts',
        kind: 'discover',
        title: 'Reading charts',
        goal: 'Read frequencies from a dot plot and a bar chart and find the averages',
        keyPoints: [
          'Dot plot: each dot is one observation',
          'Bar chart: the height of a bar is the frequency',
          'Mode — the tallest bar; median — the middle value in order',
        ],
        exampleIdeas: [
          'Books read: 0, 1, 1, 2, 2, 2, 2, 3, 3, 5',
          'Marks: 2 — 2 pupils, 3 — 5, 4 — 8, 5 — 5',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: mean → median and mode → the score needed → a removed number',
        keyPoints: [
          'The mean of four numbers',
          'Median, mode and range of an even-sized set',
          'How many points are needed on the fifth test',
          'One number has been removed',
        ],
        exampleIdeas: [
          '12, 15, 9, 14 → 12.5',
          '7, 3, 9, 3, 6, 8 → 6.5; 3; 6',
          '82 → 85: 97',
          '6 numbers, mean 10 → 5 numbers, mean 9: 15',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Finding the median without ordering the data',
          'Mixing up the mode with its frequency',
          'Trusting only the mean when there is an outlier',
        ],
        exampleIdeas: ['9, 2, 5: median 2 ✗, 5 ✓', 'mode 8 ✗, 4 ✓'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the key ideas together and link them to the next topics',
        keyPoints: [
          'The mean is the total divided by the number of values, the median is the middle of the ordered data, the mode is the most frequent value, and the range is the difference between the largest and smallest values.',
          'The formula total = mean × number of values helps us find a missing or removed value.',
          'An outlier changes the mean a lot but hardly changes the median; next topics — probability and data with two variables.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Statistics is about collecting, organising and analysing data.
\begin{definition}
The numbers we get from observations form a \textbf{data set}, and the number of values in it is the \textbf{size} of the data set.
\end{definition}
Before analysing, it is convenient to write the data in \emph{increasing order}.
\begin{example}
Pupils' test scores: $5, 2, 9, 2, 7$. Size $n = 5$. In increasing order: $2, 2, 5, 7, 9$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we'll learn how to describe a whole set of numbers with just one number — that's statistics. First, some key words: the numbers we get from observations are called a data set, and how many numbers there are is the size of the data set.`,
          board: [
            { type: 'write', text: 'Data set: $5, 2, 9, 2, 7$', color: BLUE },
            { type: 'write', text: 'Size: $n = 5$' },
          ],
        },
        {
          say: r`We always start the analysis by ordering. Look, I'll rewrite the numbers from smallest to largest. Now the data is much clearer: the smallest is 2 and the largest is 9.`,
          board: [
            { type: 'write', text: 'In increasing order: $2, 2, 5, 7, 9$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's practise. Find the correct way to write this data set in increasing order. Don't leave out any numbers!`,
          board: [],
          check: {
            question: r`Which is the data set $6, 1, 8, 3, 6$ written in increasing order?`,
            choices: ['$1, 3, 6, 6, 8$', '$1, 3, 6, 8$', '$8, 6, 6, 3, 1$'],
            answerIndex: 0,
            explanation: r`All five numbers from smallest to largest: $1, 3, 6, 6, 8$. The repeated $6$ is written twice.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A small company has five employees. Their monthly salaries (million sum) are: $3, 3, 4, 4, 26$ (the last one is the director). The company's advert says: "The average salary is 8 million sum". Is this true, and how much does a "typical" employee earn?
\end{example}
The total is $3+3+4+4+26 = 40$, and the mean is $40 \div 5 = 8$ — the calculation is correct. But four of the five people earn $4$ million or less. So one number doesn't always give the full picture; we need several measures.`,
      steps: [
        {
          say: r`Now a real-life trick. A company advertises: "Our average salary is 8 million sum!" Look at the salaries: 3, 3, 4, 4, and the director's is 26 million. The total is 40, and dividing by five really does give 8.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Salaries (million): $3, 3, 4, 4, 26$', color: BLUE },
            { type: 'write', text: '$3 + 3 + 4 + 4 + 26 = 40$' },
            { type: 'write', text: r`$40 \div 5 = 8$ — the "average"`, color: RED },
          ],
        },
        {
          say: r`The calculation is right, but four out of five people earn no more than 4 million! The middle number of the data, 4, shows a typical employee much better. Today we'll learn these measures and find out when each one gives an honest picture.`,
          board: [
            { type: 'write', text: 'The middle value: $4$', color: GREEN },
            { type: 'write', text: 'One number is not always the whole truth', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. measures */
    {
      materialLatex: r`Let $x_1, x_2, \ldots, x_n$ be a data set.
\begin{definition}
The \textbf{mean} (arithmetic mean) is the total of all the values divided by the number of values:
\[ \bar{x} = \frac{x_1 + x_2 + \ldots + x_n}{n}. \]
\end{definition}
\begin{definition}
The \textbf{median} is the value in the middle of the data written in increasing order. The \textbf{mode} is the value that occurs most often. The \textbf{range} is the difference between the largest and the smallest values.
\end{definition}
\begin{example}
Find the measures for the data set $2, 7, 4, 7, 5$.
\end{example}
\begin{solution}
In order: $2, 4, 5, 7, 7$. Mean $\frac{25}{5} = 5$; median — the third number, $5$; mode — $7$ (it occurs twice); range $7 - 2 = 5$.
\end{solution}`,
      steps: [
        {
          say: r`The first measure is the mean: we add up all the numbers and divide by how many there are. We write it as $\bar{x}$, read "x bar".`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The mean', color: BLUE },
            { type: 'formula', latex: r`\bar{x} = \frac{x_1 + x_2 + \ldots + x_n}{n}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The second is the median: we put the data in order and take the middle number. The third is the mode: the value that occurs most often. The fourth is the range: the largest minus the smallest, which shows how "spread out" the data is.`,
          board: [
            { type: 'write', text: 'Median — the middle of the ordered data' },
            { type: 'write', text: 'Mode — the value that occurs most often' },
            { type: 'write', text: 'Range = largest − smallest' },
          ],
        },
        {
          say: r`Let's calculate them all for one data set: 2, 7, 4, 7, 5. In order: 2, 4, 5, 7, 7. The total is 25, divided by five, so the mean is 5. The third number in the middle is also 5 — that's the median. 7 occurs twice — the mode is 7. The range is 7 minus 2, that's 5.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Data: $2, 7, 4, 7, 5$', color: BLUE },
            { type: 'write', text: 'Ordered: $2, 4, 5, 7, 7$' },
            { type: 'write', text: r`$\bar{x} = 25 \div 5 = 5$` },
            { type: 'write', text: 'Median $= 5$, mode $= 7$' },
            { type: 'write', text: 'Range $= 7 - 2 = 5$', color: GREEN },
          ],
        },
        {
          say: r`Now you try. Don't forget to put the data in order first, then find the middle number.`,
          board: [{ type: 'write', text: 'Data: $4, 9, 1, 9, 2$', color: BLUE }],
          check: {
            question: r`What is the median of the data set $4, 9, 1, 9, 2$?`,
            choices: ['$4$', '$1$', '$5$', '$9$'],
            answerIndex: 0,
            explanation: r`In order: $1, 2, 4, 9, 9$. The middle (third) number is $4$. ($5$ is the mean and $9$ is the mode.)`,
          },
        },
      ],
    },
    /* 4. method */
    {
      materialLatex: r`\begin{rule}
If the size of the data set is even, there are two numbers in the middle; the median is their mean.
\end{rule}
\begin{example}
The median of the data set $3, 8, 5, 10, 6, 4$.
\end{example}
\begin{solution}
In order: $3, 4, 5, 6, 8, 10$. The middle values are $5$ and $6$: median $= \frac{5 + 6}{2} = 5.5$.
\end{solution}
An important formula follows from the definition of the mean:
\[ \text{total} = \bar{x} \cdot n. \]
\begin{example}
The mean of five numbers is $8$. Four of them are $6, 9, 7, 10$. Find the fifth.
\end{example}
\begin{solution}
The total of all the numbers is $8 \cdot 5 = 40$, and the total of the four known ones is $32$. The fifth number is $40 - 32 = 8$.
\end{solution}`,
      steps: [
        {
          say: r`What do we do when the size of the data set is even? For example, 3, 8, 5, 10, 6, 4 — six numbers. In order: 3, 4, 5, 6, 8, 10. Look, there isn't one number in the middle, there are two: 5 and 6.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Even size: $3, 8, 5, 10, 6, 4$', color: BLUE },
            { type: 'write', text: 'Ordered: $3, 4, 5, 6, 8, 10$' },
          ],
        },
        {
          say: r`In this case the median is the mean of the two middle numbers: 5 plus 6, divided by two — 5.5. The median can be a number that isn't in the data set at all, and that's perfectly normal.`,
          board: [
            { type: 'formula', latex: r`\text{Median} = \frac{5 + 6}{2} = 5.5` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`What is the median of the data set $2, 8, 4, 6$?`,
            choices: ['$5$', '$6$', '$4$'],
            answerIndex: 0,
            explanation: r`In order: $2, 4, 6, 8$. The middle values are $4$ and $6$: $\frac{4 + 6}{2} = 5$.`,
          },
        },
        {
          say: r`Now a really useful formula. If the mean is the total divided by the number of values, then the total equals the mean times the number of values. This formula is the magic key for finding a missing number!`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\text{total} = \bar{x} \cdot n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`An example: the mean of five numbers is 8, and four of them are 6, 9, 7 and 10. The whole total is 8 times 5, that's 40. The four known numbers add up to 32. So the fifth number is 40 minus 32 — 8.`,
          board: [
            { type: 'write', text: r`$n = 5$, $\bar{x} = 8$: total $= 40$` },
            { type: 'write', text: '$6 + 9 + 7 + 10 = 32$' },
            { type: 'write', text: '$x_5 = 40 - 32 = 8$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 5. charts */
    {
      materialLatex: r`Data is often given as a chart.
\begin{definition}
In a \textbf{dot plot}, one dot is placed above a value on the number line for each observation. In a \textbf{bar chart}, a bar is drawn for each value, and its height is the \textbf{frequency} of that value (how many times it occurs).
\end{definition}
\begin{example}
A dot plot shows how many books 10 pupils read in a month: $0$ — 1 dot, $1$ — 2 dots, $2$ — 4 dots, $3$ — 2 dots, $5$ — 1 dot.
\end{example}
\begin{solution}
Data: $0, 1, 1, 2, 2, 2, 2, 3, 3, 5$. Total $0 + 2 + 8 + 6 + 5 = 21$, $\bar{x} = 2.1$. Median — the mean of the 5th and 6th numbers: $\frac{2+2}{2} = 2$. Mode $2$, range $5 - 0 = 5$.
\end{solution}
\begin{example}
A bar chart shows the marks of 20 pupils: mark 2 — 2 pupils, mark 3 — 5 pupils, mark 4 — 8 pupils, mark 5 — 5 pupils.
\end{example}
\begin{solution}
Mean: $\frac{2\cdot 2 + 3\cdot 5 + 4\cdot 8 + 5\cdot 5}{20} = \frac{76}{20} = 3.8$. Mode — the tallest bar, $4$. Median — the 10th and 11th marks: both are $4$ (because marks 2 and 3 make $7$ pupils in total, and the 4s are the 8th to the 15th).
\end{solution}`,
      steps: [
        {
          say: r`Now let's learn to read charts. This is a dot plot: it shows how many books ten pupils read in a month. Each little circle is one pupil. Look, there are four circles above 2, so four people read 2 books each.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Books read (10 pupils)', color: BLUE },
            { type: 'line', from: [-7, -4], to: [7, -4] },
            { type: 'point', at: [-5, -4], label: '0' },
            { type: 'point', at: [-3, -4], label: '1' },
            { type: 'point', at: [-1, -4], label: '2' },
            { type: 'point', at: [1, -4], label: '3' },
            { type: 'point', at: [3, -4], label: '4' },
            { type: 'point', at: [5, -4], label: '5' },
            dot(-5, -3),
            dot(-3, -3),
            dot(-3, -2),
            dot(-1, -3),
            dot(-1, -2),
            dot(-1, -1),
            dot(-1, 0),
            dot(1, -3),
            dot(1, -2),
            dot(5, -3),
          ],
        },
        {
          say: r`Let's rebuild the data from the chart: 0, 1, 1, 2, 2, 2, 2, 3, 3, 5. The total is 21, so the mean is 2.1. The size is 10 — even, so the median is the mean of the fifth and sixth numbers: both are 2, so the median is 2. The tallest column is at 2 — the mode is 2 as well.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$0, 1, 1, 2, 2, 2, 2, 3, 3, 5$', color: BLUE },
            { type: 'write', text: r`$\bar{x} = 21 \div 10 = 2.1$` },
            { type: 'write', text: 'Median $= 2$, mode $= 2$' },
            { type: 'write', text: 'Range $= 5 - 0 = 5$', color: GREEN },
          ],
        },
        {
          say: r`Now a bar chart: the marks of 20 pupils. The height of a bar is the frequency, that is, how many pupils got that mark. Mark 2 — 2 pupils, mark 3 — 5, mark 4 — 8, mark 5 — 5. The tallest bar is at 4, so the mode is 4.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-7, -5], to: [6, -5] },
            { type: 'line', from: [-7, -5], to: [-7, 4] },
            bar(-6, 2),
            bar(-3, 5),
            bar(0, 8),
            bar(3, 5),
            { type: 'point', at: [-5, -5], label: '2' },
            { type: 'point', at: [-2, -5], label: '3' },
            { type: 'point', at: [1, -5], label: '4' },
            { type: 'point', at: [4, -5], label: '5' },
            { type: 'point', at: [-5, -3], label: 'f = 2' },
            { type: 'point', at: [-2, 0], label: 'f = 5' },
            { type: 'point', at: [1, 3], label: 'f = 8' },
            { type: 'point', at: [4, 0], label: 'f = 5' },
          ],
        },
        {
          say: r`To find the mean, we multiply each mark by its frequency and add: 4 plus 15 plus 32 plus 25 — 76. Divided by twenty, that's 3.8. The median is the 10th and 11th marks. The first seven are 2s and 3s, the next eight are 4s, so the median is 4.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\bar{x} = \frac{2\cdot 2 + 3\cdot 5 + 4\cdot 8 + 5\cdot 5}{20}`,
            },
            { type: 'write', text: r`$\bar{x} = \frac{76}{20} = 3.8$`, color: GREEN },
            { type: 'write', text: 'Median $= 4$, mode $= 4$, range $= 3$', color: GREEN },
          ],
          check: {
            question: 'According to the chart, how many pupils got a mark lower than 4?',
            choices: ['$7$', '$5$', '$15$'],
            answerIndex: 0,
            explanation: r`Lower than 4 means marks 2 and 3: $2 + 5 = 7$ pupils.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Find the mean of the numbers $12, 15, 9, 14$.
\end{example}
\begin{solution}
$\bar{x} = \frac{12 + 15 + 9 + 14}{4} = \frac{50}{4} = 12.5$.
\end{solution}
\begin{example}
Find the median, mode and range of the data set $7, 3, 9, 3, 6, 8$.
\end{example}
\begin{solution}
In order: $3, 3, 6, 7, 8, 9$. Median $\frac{6 + 7}{2} = 6.5$; mode $3$; range $9 - 3 = 6$.
\end{solution}
\begin{example}
The mean score on four tests is $82$. What score is needed on the fifth test to make the mean of all five tests $85$?
\end{example}
\begin{solution}
Required total $85 \cdot 5 = 425$, current total $82 \cdot 4 = 328$. Fifth test: $425 - 328 = 97$ points.
\end{solution}
\begin{example}[exam level]
The mean of six numbers is $10$. When one of them is removed, the mean of the remaining five is $9$. Which number was removed?
\end{example}
\begin{solution}
The total before is $6 \cdot 10 = 60$, after $5 \cdot 9 = 45$. The removed number is $60 - 45 = 15$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. The first is easy: the mean of 12, 15, 9, 14. The total is 50, there are four numbers, so the mean is 12.5.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $12, 15, 9, 14$', color: BLUE },
            { type: 'write', text: r`$\bar{x} = 50 \div 4 = 12.5$`, color: GREEN },
          ],
        },
        {
          say: r`Second: 7, 3, 9, 3, 6, 8. First we put them in order: 3, 3, 6, 7, 8, 9. The size is even — the middle values are 6 and 7, so the median is 6.5. The mode is 3, which occurs twice, and the range is 9 minus 3, that's 6.`,
          board: [
            { type: 'write', text: '2) $7, 3, 9, 3, 6, 8$', color: BLUE },
            { type: 'write', text: 'Ordered: $3, 3, 6, 7, 8, 9$' },
            { type: 'write', text: r`Median $= (6 + 7) \div 2 = 6.5$` },
            { type: 'write', text: 'Mode $= 3$, range $= 6$', color: GREEN },
          ],
        },
        {
          say: r`The third is from real life. The mean on four tests is 82 points. How much do we need on the fifth test to make the mean 85? Let's use the total formula: the required total is 425, the current total is 328. The difference — we need 97 points.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) 4 tests: $\bar{x} = 82$ → 5 tests: $85$`, color: BLUE },
            { type: 'write', text: r`Needed: $85 \cdot 5 = 425$` },
            { type: 'write', text: r`Have: $82 \cdot 4 = 328$` },
            { type: 'write', text: '$425 - 328 = 97$ points', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`The mean of three numbers is $7$. Two of them are $5$ and $6$. What is the third?`,
            choices: ['$10$', '$7$', '$8$', '$21$'],
            answerIndex: 0,
            explanation: r`The total is $7 \cdot 3 = 21$. The third number: $21 - 5 - 6 = 10$.`,
          },
        },
        {
          say: r`And now exam level. The mean of six numbers is 10; when one is removed, the mean of the other five is 9. Which number was removed? The totals are 60 and 45 — the removed number is 15. See? We found the answer without even knowing the numbers themselves!`,
          board: [
            {
              type: 'write',
              text: r`4) 6 numbers: $\bar{x} = 10$; 5 numbers: $\bar{x} = 9$`,
              color: BLUE,
            },
            { type: 'write', text: r`$6 \cdot 10 = 60$, $5 \cdot 9 = 45$` },
            { type: 'write', text: '$60 - 45 = 15$', color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`The mean of five numbers is $12$. After one more number is added, the mean of all six is $13$. What number was added?`,
            choices: ['$18$', '$13$', '$1$', '$25$'],
            answerIndex: 0,
            explanation: r`$13 \cdot 6 - 12 \cdot 5 = 78 - 60 = 18$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Finding the median without ordering the data. In the data set $9, 2, 5$ the number in the middle is $2$, but the median is not $2$: the ordered data is $2, 5, 9$, so the median is $5$.
\end{remark}
\begin{remark}[Mistake 2]
Mixing up the mode with its frequency. In the chart of marks the tallest bar is above mark 4, and its height is $8$. The mode is the \textbf{value} $4$, not the frequency $8$.
\end{remark}
\begin{remark}[Mistake 3]
Trusting only the mean when there is an outlier. For $3, 3, 4, 4, 26$ we get $\bar{x} = 8$ and median $4$. An outlier shifts the mean a lot but hardly changes the median.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: taking the median without ordering. In the data 9, 2, 5 the number in the middle is 2, and lots of people write that. But we must order first: 2, 5, 9 — the median is 5.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$9, 2, 5$: median $= 2$ ✗', color: RED },
            { type: 'write', text: '$2, 5, 9$: median $= 5$ ✓', color: GREEN },
          ],
        },
        {
          say: r`The second mistake: mixing up the mode with its frequency. In the chart of marks the tallest bar is above mark 4, and its height is 8. The mode isn't 8 — it's the value itself, that is, 4.`,
          board: [
            { type: 'write', text: 'Mode $= 8$ ✗ (that is the frequency)', color: RED },
            { type: 'write', text: 'Mode $= 4$ ✓ (that is the value)', color: GREEN },
          ],
        },
        {
          say: r`The third mistake: trusting only the mean even when there's an outlier. Remember the salaries: the mean was 8, the median 4. One big number pulls the mean up, while the median stays put. Let's check!`,
          board: [
            { type: 'write', text: r`$3, 3, 4, 4, 26$: $\bar{x} = 8$, median $= 4$`, color: BLUE },
            { type: 'write', text: 'An outlier shifts the mean', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`If we replace $6$ with $56$ in the data set $2, 3, 4, 5, 6$, what changes?`,
            choices: [
              'The mean increases, the median stays the same',
              'The median increases, the mean stays the same',
              'Neither of them changes',
            ],
            answerIndex: 0,
            explanation: r`The median is still $4$. The mean, however, goes up from $\frac{20}{5} = 4$ to $\frac{70}{5} = 14$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Mean: $\bar{x} = \frac{x_1 + \ldots + x_n}{n}$; total $= \bar{x} \cdot n$.
\item Median — the middle of the ordered data; for an even size, the mean of the two middle values.
\item Mode — the value that occurs most often; range — the largest value minus the smallest.
\item In a chart, the height of a bar or the number of dots is the frequency.
\item An outlier has a strong effect on the mean and a weak effect on the median.
\end{itemize}
\textbf{Next topics:} probability, data with two variables and scatter graphs.`,
      steps: [
        {
          say: r`Let's sum up. The mean — we divide the total by the number of values. The median is the middle of the ordered data, the mode is the most frequent value, and the range is the largest minus the smallest. To find a missing number, remember the total formula.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`\bar{x} = \frac{\text{total}}{n}` },
            { type: 'write', text: 'Median · mode · range — order the data first' },
            { type: 'write', text: r`total $= \bar{x} \cdot n$`, color: RED },
          ],
        },
        {
          say: r`One number doesn't always give the whole picture: if there's an outlier, look at the median. In the next lessons we'll study probability and the links between sets of data. Do your homework — good luck!`,
          board: [
            { type: 'write', text: 'Outlier → the median is more reliable', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
