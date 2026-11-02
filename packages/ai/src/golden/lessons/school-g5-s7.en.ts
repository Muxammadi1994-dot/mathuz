import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** Bar of the bar chart: left edge x0, width 2, base y = −4, height h (1 square = 2 students). */
const bar = (x0: number, h: number, name: string, value: string) => ({
  type: 'polygon' as const,
  points: [
    [x0, -4],
    [x0 + 2, -4],
    [x0 + 2, -4 + h],
    [x0, -4 + h],
  ] as P[],
  labels: [name, '', value, ''],
});
/** Sports clubs: F 12, B 6, C 9, W 3 (30 students in total). */
const sportBars = () => [
  { type: 'line' as const, from: [-7, -4] as P, to: [-7, 3] as P },
  { type: 'line' as const, from: [-7, -4] as P, to: [6, -4] as P },
  ...[0, 4, 8, 12].map((v, k) => ({
    type: 'point' as const,
    at: [-7, -4 + 2 * k] as P,
    label: String(v),
  })),
  bar(-6, 6, 'F', '12'),
  bar(-3, 3, 'B', '6'),
  bar(0, 4.5, 'C', '9'),
  bar(3, 1.5, 'W', '3'),
];
/** The same data as a pie chart: F 144°, B 72°, C 108°, W 36° (clockwise from the top). */
const sportPie = () => [
  { type: 'circle' as const, center: [0, -1] as P, r: 4 },
  { type: 'line' as const, from: [0, -1] as P, to: [0, 3] as P },
  { type: 'line' as const, from: [0, -1] as P, to: [2.35, -4.24] as P },
  { type: 'line' as const, from: [0, -1] as P, to: [-2.35, -4.24] as P },
  { type: 'line' as const, from: [0, -1] as P, to: [-2.35, 2.24] as P },
  { type: 'point' as const, at: [2.2, -0.3] as P, label: 'F' },
  { type: 'point' as const, at: [0, -3.3] as P, label: 'B' },
  { type: 'point' as const, at: [-2.3, -1] as P, label: 'C' },
  { type: 'point' as const, at: [-0.7, 1.2] as P, label: 'W' },
];

/** Grade 5. Bar charts, pie charts and the mean — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s7',
  locale: 'en',
  grade: 5,
  plan: {
    title: 'Working with data: charts and the mean',
    objectives: [
      'Read a bar chart: the most, the least, the difference, the total',
      r`Convert a percentage to a sector angle in a pie chart ($1\% = 3.6^\circ$) and an angle back to a percentage`,
      'Find quantities and the total from the sector angles',
      'Calculate the mean, including for decimals, and find a missing number',
      'Correctly calculate an average speed and the mean of combined groups',
    ],
    prerequisites: [
      'Operations with decimals',
      'Percentages: finding a percentage of a number',
      'A full turn is 360°',
      'Grade 4: the average',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: percentages and the full turn',
        goal: 'Refresh percentages and 360°',
        keyPoints: ['1% = 1/100', '25% = 1/4, 50% = 1/2', 'A full turn is 360°'],
        exampleIdeas: ['40% of 30 = 12'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'The need to understand survey results at a glance',
        keyPoints: [
          '30 students named their favourite sport — a long list is hard to read',
          'A picture (a chart) shows it at a glance',
        ],
        exampleIdeas: ['F, B, C, W'],
      },
      {
        id: 'bars',
        kind: 'define',
        title: 'The bar chart',
        goal: 'Draw and read a bar chart',
        keyPoints: [
          'One bar for each category, the height is the quantity',
          'Scale: 1 square = 2 students',
          'The most, the difference, the total',
        ],
        exampleIdeas: ['F 12, B 6, C 9, W 3', '12 − 3 = 9', 'total 30'],
      },
      {
        id: 'pie',
        kind: 'define',
        title: 'The pie chart',
        goal: 'The whole circle = 100% = 360°, 1% = 3.6°',
        keyPoints: [
          'Each sector is a part of the whole',
          'The angle of a p% sector is 3.6·p',
          'F 40% → 144°, B 20% → 72°, C 30% → 108°, W 10% → 36°',
        ],
        exampleIdeas: ['12 ÷ 30 = 0.4 = 40%', '25% → 90°'],
      },
      {
        id: 'read-pie',
        kind: 'method',
        title: 'Reading a pie chart',
        goal: 'From an angle to a percentage and a quantity, from a quantity to the total',
        keyPoints: [
          'Angle → percentage: angle ÷ 3.6',
          'Quantities are proportional to the angles',
          'A sector is angle/360 of the whole → find the total',
        ],
        exampleIdeas: ['108° → 30%', '36° → 3 students', '108° is 9 students → total 30'],
      },
      {
        id: 'mean',
        kind: 'define',
        title: 'The mean',
        goal: 'Definition of the mean, with decimals, and its properties',
        keyPoints: [
          'x̄ = (a₁ + … + aₙ) ÷ n',
          '4.2, 5, 3.7, 6.1 → 4.75',
          'Between the smallest and the largest; sum = n·x̄',
        ],
        exampleIdeas: ['30 ÷ 4 = 7.5 students', '2.4, 3.6, 4.5 → 3.5'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: chart → percentage and angle → missing number → average speed → groups',
        keyPoints: [
          'A school has 600 students, 35% of them walk',
          'The mean of five marks is 4.2, one is unknown',
          '2 hours at 60 km/h, 1 hour at 90 km/h — average speed',
          'Two groups: 10 with mean 4, 20 with mean 4.6',
        ],
        exampleIdeas: ['210 students, 126°', '4', '70 km/h', '4.4'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and correct them',
        keyPoints: [
          'Taking the percentage as the sector angle: 25% ≠ 25°',
          'Taking the mean of the means',
          'Forgetting to count a zero',
        ],
        exampleIdeas: ['25% = 90°', '(60 + 90) ÷ 2 ≠ 70', '5, 0, 4 → 3'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the key rules together',
        keyPoints: [
          'In a bar chart the height of a bar shows the quantity, and in a pie chart the whole circle equals 100% or 360°.',
          'In a pie chart 1% corresponds to 3.6°, so a p% sector has an angle of 3.6·p degrees, and the quantities are proportional to the angles.',
          'The mean is the sum divided by how many numbers there are; the sum equals the mean times the count, and average speed is total distance divided by total time.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A \textbf{percent} is one hundredth of a number: $1\% = \frac{1}{100} = 0.01$. Common ones: $50\% = \frac{1}{2}$, $25\% = \frac{1}{4}$, $10\% = \frac{1}{10}$, $100\%$ is the whole.

To find $p\%$ of a number, multiply it by $\frac{p}{100}$: $40\%$ of $30$ $= 30\cdot 0.4 = 12$.

A \textbf{full turn} (a complete rotation) is $360^\circ$.`,
      steps: [
        {
          say: r`Hello! Today we will learn how to turn data into pictures. To do that, let's recall two things. A percent is one hundredth: a half is fifty percent, a quarter is twenty-five percent. And a full turn is three hundred and sixty degrees.`,
          board: [
            { type: 'write', text: "Let's recall", color: BLUE },
            { type: 'write', text: r`$1\% = \frac{1}{100} = 0.01$` },
            {
              type: 'write',
              text: r`$50\% = \frac{1}{2}$, $\ 25\% = \frac{1}{4}$, $\ 10\% = \frac{1}{10}$`,
            },
            { type: 'write', text: r`Full turn: $360^\circ$`, color: RED },
          ],
        },
        {
          say: r`A quick question. There are thirty students in a class, and forty percent of them love football. How many students is that? Turn the percentage into a decimal and multiply.`,
          board: [{ type: 'write', text: r`$40\%$ of $30 = \ ?$`, color: RED }],
          check: {
            question: r`What is $40\%$ of $30$?`,
            choices: ['$12$', '$70$', '$10$', '$1200$'],
            answerIndex: 0,
            explanation: r`$40\% = 0.4$; $\ 30\cdot 0.4 = 12$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`We asked the $30$ students in a class about their favourite sport. The list of answers: “football, chess, football, basketball, wrestling, football, \dots”. From a long list it is hard to see straight away which sport is the most popular.

Let's count the results: football — $12$, basketball — $6$, chess — $9$, wrestling — $3$. If we show this data as a \textbf{chart}, it becomes clear at a glance.`,
      steps: [
        {
          say: r`Imagine this: we asked thirty students in a class about their favourite sport. The answers make a long list: football, chess, football, basketball, wrestling... Which sport is the most popular? It is really hard to see from the list.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Survey: 30 students', color: BLUE },
            { type: 'write', text: 'football, chess, football, basketball, wrestling...' },
          ],
        },
        {
          say: r`We counted: football twelve, basketball six, chess nine, wrestling three. Now let's turn this into a picture — we'll draw a chart. A picture tells you everything at a glance!`,
          board: [
            { type: 'write', text: 'F — 12, B — 6, C — 9, W — 3', color: BLUE },
            { type: 'write', text: 'Bar chart and pie chart', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. bars (define) */
    {
      materialLatex: r`\begin{definition}
In a \textbf{bar chart} each category has one bar, and the height of the bar shows the quantity. To read the quantity, we look at the \textbf{scale}.
\end{definition}
\begin{example}
Scale: $1$ square $= 2$ students. The football bar is $6$ squares — $12$ students; the wrestling bar is $1.5$ squares — $3$ students.
\begin{itemize}
\item the most popular is football, the least popular is wrestling;
\item $12 - 3 = 9$ more students chose football than wrestling;
\item total: $12 + 6 + 9 + 3 = 30$ students.
\end{itemize}
\end{example}`,
      steps: [
        {
          say: r`Here is a bar chart. Each sport has one bar: F is football, B is basketball, C is chess, W is wrestling. Look at the scale on the left: each square is two students. The football bar is six squares — twelve students.`,
          board: [{ type: 'newPage' }, ...sportBars()],
        },
        {
          say: r`Let's read the chart. The tallest bar is football, the shortest is wrestling. How many more students chose football than wrestling? Twelve minus three — nine. If we add up all the bars, we get thirty: every student in the class.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Most: F (12), least: W (3)', color: BLUE },
            { type: 'write', text: r`Difference: $12 - 3 = 9$` },
            { type: 'write', text: r`Total: $12 + 6 + 9 + 3 = 30$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you read it. How many more students chose chess than basketball? Find those two bars on the chart.`,
          board: [],
          check: {
            question: r`How many more students chose chess ($9$) than basketball ($6$)?`,
            choices: ['$3$', '$15$', '$6$', '$1.5$'],
            answerIndex: 0,
            explanation: r`$9 - 6 = 3$ students.`,
          },
        },
      ],
    },
    /* 4. pie (define) */
    {
      materialLatex: r`\begin{definition}
In a \textbf{pie chart} the whole circle is all the data ($100\%$ or $360^\circ$), and each \textbf{sector} is a part of it.
\end{definition}
\begin{rule}
$1\%$ corresponds to $360^\circ \div 100 = 3.6^\circ$, so the angle of a $p\%$ sector is
\[ 3.6\cdot p \text{ degrees}. \]
\end{rule}
\begin{example}
Sports survey: football $12 \div 30 = 0.4 = 40\%$, sector $3.6\cdot 40 = 144^\circ$; basketball $20\%$ — $72^\circ$; chess $30\%$ — $108^\circ$; wrestling $10\%$ — $36^\circ$. Check: $144 + 72 + 108 + 36 = 360$.
\end{example}`,
      steps: [
        {
          say: r`Now the pie chart. The whole circle is all thirty students, that is one hundred percent or three hundred and sixty degrees. Each sport takes up one slice of the circle — a sector. First we find the percentages: football is twelve out of thirty, that's zero point four — forty percent.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Whole circle $= 100\% = 360^\circ$`, color: BLUE },
            { type: 'write', text: r`F: $12 \div 30 = 0.4 = 40\%$` },
            { type: 'write', text: r`B: $20\%$, C: $30\%$, W: $10\%$` },
          ],
        },
        {
          say: r`One percent gets three hundred and sixty divided by a hundred — three point six degrees. So the football sector is three point six times forty — one hundred and forty-four degrees. The others: seventy-two, one hundred and eight and thirty-six degrees. And here is the chart!`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`1\% \to 3.6^\circ, \qquad p\% \to 3.6\cdot p` },
            { type: 'box', color: RED },
            ...sportPie(),
          ],
        },
        {
          say: r`Let's check the sum: one hundred and forty-four, seventy-two, one hundred and eight and thirty-six — three hundred and sixty in total. Correct! Now you tell me: how many degrees is a twenty-five percent sector?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$144^\circ + 72^\circ + 108^\circ + 36^\circ = 360^\circ$ ✓`,
              color: GREEN,
            },
            { type: 'write', text: r`$25\% \to \ ?^\circ$`, color: RED },
          ],
          check: {
            question: r`In a pie chart a sector makes up $25\%$ of the whole. What is its angle in degrees?`,
            choices: [r`$90^\circ$`, r`$25^\circ$`, r`$45^\circ$`, r`$100^\circ$`],
            answerIndex: 0,
            explanation: r`$3.6\cdot 25 = 90^\circ$ — a quarter of the circle.`,
          },
        },
      ],
    },
    /* 5. read-pie (method) */
    {
      materialLatex: r`\begin{rule}[reading a pie chart]
\begin{enumerate}
\item From an angle to a percentage: $p =$ angle $\div\ 3.6$. For example, $108^\circ \div 3.6 = 30\%$.
\item Quantities are proportional to the angles: however many times bigger the angle is, the quantity is that many times bigger too.
\item A sector makes up (angle $\div\ 360$) of the whole.
\end{enumerate}
\end{rule}
\begin{example}
The chess sector is $108^\circ$ and contains $9$ students. The wrestling sector is $36^\circ$ — $3$ times smaller, so $9 \div 3 = 3$ students.
\end{example}
\begin{example}
How many students are there in total? $108^\circ$ is $\frac{108}{360} = \frac{3}{10}$ of the circle, and that is $9$ students. One tenth is $9 \div 3 = 3$, the whole is $3\cdot 10 = 30$ students.
\end{example}`,
      steps: [
        {
          say: r`Now the reverse job: reading information from a chart. If you are given an angle, divide it by three point six to find the percentage: one hundred and eight degrees is thirty percent. And the quantities are proportional to the angles.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Percentage $=$ angle $: 3.6$`, color: BLUE },
            { type: 'write', text: r`$108^\circ \div 3.6 = 30\%$` },
          ],
        },
        {
          say: r`For example: the chess sector is one hundred and eight degrees, with nine students. The wrestling sector is thirty-six degrees — three times smaller, so three students. And the total? One hundred and eight degrees is three tenths of the circle. If three tenths is nine, the whole is thirty.`,
          board: [
            { type: 'write', text: r`C: $108^\circ$ — 9 students, W: $36^\circ$ — ?`, color: BLUE },
            { type: 'write', text: r`$108 \div 36 = 3$, $\ 9 \div 3 = 3$ students` },
            {
              type: 'write',
              text: r`$\frac{108}{360} = \frac{3}{10}$, $\ 9 \div 3\cdot 10 = 30$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Have a try. A sector has an angle of seventy-two degrees. What percentage of the whole is it? Don't forget to divide by three point six.`,
          board: [{ type: 'write', text: r`$72^\circ \to \ ?\%$`, color: RED }],
          check: {
            question: r`A sector has an angle of $72^\circ$. What percentage of the whole is it?`,
            choices: [r`$20\%$`, r`$72\%$`, r`$36\%$`, r`$25\%$`],
            answerIndex: 0,
            explanation: r`$72 \div 3.6 = 20$, so it is $20\%$ (one fifth of the circle).`,
          },
        },
      ],
    },
    /* 6. mean (define) */
    {
      materialLatex: r`\begin{definition}
The \textbf{mean} (arithmetic mean) of several numbers is their sum divided by how many numbers there are:
\[ \overline{x} = \frac{a_1 + a_2 + \dots + a_n}{n}. \]
\end{definition}
\begin{example}
$4.2$, $5$, $3.7$, $6.1$: $\ \overline{x} = (4.2 + 5 + 3.7 + 6.1) \div 4 = 19 \div 4 = 4.75$.
\end{example}
\begin{property}
\begin{itemize}
\item The mean lies between the smallest and the largest number.
\item Sum $= n\cdot \overline{x}$: this is how we find a missing number.
\item Average speed $=$ total distance $\div$ total time.
\end{itemize}
\end{property}`,
      steps: [
        {
          say: r`Now the mean. Let's go back to the bar chart: thirty students in total across four sports. How many students per sport is that on average? Thirty divided by four — seven point five. The red line shows the mean level.`,
          board: [
            { type: 'newPage' },
            ...sportBars(),
            { type: 'line', from: [-7, -0.25], to: [6, -0.25], color: RED },
            { type: 'point', at: [6.8, -0.25], label: '7.5' },
          ],
        },
        {
          say: r`The definition: divide the sum by how many numbers there are. It works just the same with decimals: four point two, five, three point seven and six point one add up to nineteen; divided by four, that's four point seven five. The answer lies between the smallest and the largest number.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\overline{x} = \frac{a_1 + a_2 + \dots + a_n}{n}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$(4.2 + 5 + 3.7 + 6.1) \div 4 = 19 \div 4$` },
            { type: 'write', text: r`$\overline{x} = 4.75$`, color: GREEN },
            { type: 'write', text: r`Sum $= n\cdot \overline{x}$`, color: BLUE },
          ],
        },
        {
          say: r`Now you calculate. Over three days, two point four, three point six and four point five kilograms of apples were picked. What is the mean amount per day?`,
          board: [
            {
              type: 'write',
              text: r`$2.4$, $3.6$, $4.5$ — $\overline{x} = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`Find the mean of $2.4$, $3.6$ and $4.5$.`,
            choices: [r`$3.5$`, r`$10.5$`, r`$3.6$`, r`$5.25$`],
            answerIndex: 0,
            explanation: r`Sum $2.4 + 3.6 + 4.5 = 10.5$; $\ 10.5 \div 3 = 3.5$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
A school has $600$ students, and $35\%$ of them walk to school. How many is that? What is the angle of this sector in a pie chart?
\end{example}
\begin{solution}
$600\cdot 0.35 = 210$ students; angle $3.6\cdot 35 = 126^\circ$.
\end{solution}
\begin{example}[a missing number]
The mean of five marks is $4.2$. Four of them are $5$, $4$, $3$, $5$. Find the fifth mark.
\end{example}
\begin{solution}
Sum $5\cdot 4.2 = 21$; the known marks give $5 + 4 + 3 + 5 = 17$; the fifth is $21 - 17 = 4$.
\end{solution}
\begin{example}[average speed]
A car travelled for $2$ hours at $60$ km/h, then for $1$ hour at $90$ km/h. Find its average speed.
\end{example}
\begin{solution}
Total distance: $60\cdot 2 + 90\cdot 1 = 210$ km, total time $3$ hours. $v = 210 \div 3 = 70$ km/h (not $75$!).
\end{solution}
\begin{example}[exam level]
The mean mark of the $10$ students in the first group is $4$, and of the $20$ students in the second group it is $4.6$. Find the mean mark of all $30$ students.
\end{example}
\begin{solution}
Sum of the marks: $10\cdot 4 + 20\cdot 4.6 = 40 + 92 = 132$. Mean: $132 \div 30 = 4.4$.
\end{solution}`,
      steps: [
        {
          say: r`A staircase of examples. The first: a school has six hundred students, and thirty-five percent of them walk. We multiply six hundred by zero point three five — two hundred and ten students. On a pie chart this sector is three point six times thirty-five — one hundred and twenty-six degrees.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $600$ students, $35\%$ walk`, color: BLUE },
            { type: 'write', text: r`$600\cdot 0.35 = 210$ students`, color: GREEN },
            { type: 'write', text: r`Angle: $3.6\cdot 35 = 126^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`The second is a missing mark. The mean of five marks is four point two, so their sum is five times four point two — twenty-one. The four known marks add up to seventeen. The fifth mark: twenty-one minus seventeen — four.`,
          board: [
            { type: 'write', text: r`2) $\overline{x} = 4.2$; $\ 5, 4, 3, 5, ?$`, color: BLUE },
            { type: 'write', text: r`$5\cdot 4.2 = 21$; $\ 5 + 4 + 3 + 5 = 17$` },
            { type: 'write', text: r`$21 - 17 = 4$`, color: GREEN },
          ],
          check: {
            question: r`The mean of four numbers is $2.5$. Three of them are $2$, $3$, $1.5$. Find the fourth.`,
            choices: [r`$3.5$`, r`$2.5$`, r`$10$`, r`$6.5$`],
            answerIndex: 0,
            explanation: r`Sum $4\cdot 2.5 = 10$; $\ 10 - (2 + 3 + 1.5) = 10 - 6.5 = 3.5$.`,
          },
        },
        {
          say: r`The third is average speed. A car went two hours at sixty and one hour at ninety. Taking the mean of the speeds is a mistake! We find the total distance: one hundred and twenty plus ninety — two hundred and ten, and the time is three hours. The average speed is seventy.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) 2 h · 60 km/h, 1 h · 90 km/h', color: BLUE },
            { type: 'write', text: r`Distance: $120 + 90 = 210$ km, time: $3$ h` },
            { type: 'write', text: r`$v = 210 \div 3 = 70$ km/h`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And now exam level: two groups. Ten students have a mean of four, twenty students have a mean of four point six. Don't rush to say the answer is halfway between four and four point six — four point three! The groups are different sizes.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $10$ students: $\overline{x} = 4$; $\ 20$: $\overline{x} = 4.6$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`The right way: first find the sum of the marks. Ten times four is forty, twenty times four point six is ninety-two, one hundred and thirty-two in total. Divide by thirty students: four point four.`,
          board: [
            { type: 'write', text: r`$10\cdot 4 + 20\cdot 4.6 = 40 + 92 = 132$` },
            { type: 'write', text: r`$132 \div 30 = 4.4$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`The mean mark of $3$ students is $5$, and another $1$ student got $3$. What is the mean mark of all four?`,
            choices: [r`$4.5$`, r`$4$`, r`$8$`, r`$4.25$`],
            answerIndex: 0,
            explanation: r`Sum $3\cdot 5 + 3 = 18$; $\ 18 \div 4 = 4.5$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Taking the percentage as the sector angle: $25\%$ is \emph{not} $25^\circ$, it is $3.6\cdot 25 = 90^\circ$.
\end{remark}
\begin{remark}[Mistake 2]
Taking the mean of the means: $(60 + 90) \div 2 = 75$ km/h is \emph{wrong}, because the times are different. Correct: total distance $\div$ total time $= 70$ km/h.
\end{remark}
\begin{remark}[Mistake 3]
Forgetting to count a zero: the mean of $5$, $0$, $4$ is not $9 \div 2$, it is $9 \div 3 = 3$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first: drawing the percentage as degrees. Twenty-five percent is a quarter of the circle, that is ninety degrees, while twenty-five degrees is a tiny slice. Always multiply by three point six.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$25\% = 25^\circ$ ✗`, color: RED },
            { type: 'write', text: r`$25\% = 3.6\cdot 25 = 90^\circ$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second: taking the mean of the means. Halfway between sixty and ninety is seventy-five, but the car spent more time going at sixty — the answer is seventy. The third: leaving out a zero. Zero is a number too, and it must be counted.`,
          board: [
            {
              type: 'write',
              text: r`$(60 + 90) \div 2 = 75$ ✗ $\quad 210 \div 3 = 70$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$5, 0, 4$: $\ 9 \div 2$ ✗ $\quad 9 \div 3 = 3$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check. In a pie chart a sector makes up ten percent. How many degrees should it be?`,
          board: [],
          check: {
            question: r`What is the angle of a $10\%$ sector in degrees?`,
            choices: [r`$36^\circ$`, r`$10^\circ$`, r`$3.6^\circ$`, r`$100^\circ$`],
            answerIndex: 0,
            explanation: r`$3.6\cdot 10 = 36^\circ$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item In a bar chart the height of a bar is the quantity; we read it from the scale.
\item In a pie chart the whole circle is $100\% = 360^\circ$; a $p\%$ sector is $3.6\cdot p$ degrees; the quantities are proportional to the angles.
\item The mean: $\overline{x} = (a_1 + \dots + a_n) \div n$; sum $= n\cdot \overline{x}$.
\item Average speed $=$ total distance $\div$ total time; the mean of groups — via the total sum.
\end{itemize}
\textbf{Coming next:} ratio and proportion, percentage problems, median and mode (Grade 6).`,
      steps: [
        {
          say: r`Let's sum up. In a bar chart the height shows the quantity. In a pie chart the whole circle is one hundred percent or three hundred and sixty degrees, and one percent corresponds to three point six degrees.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$100\% = 360^\circ$, $\ p\% \to 3.6\cdot p$ degrees` },
            { type: 'formula', latex: r`\overline{x} = \frac{a_1 + \dots + a_n}{n}` },
          ],
        },
        {
          say: r`The mean is the sum divided by how many numbers there are; and the sum is the mean times the count. For average speed, divide the total distance by the total time. Now go and do your homework — good luck!`,
          board: [
            { type: 'write', text: r`$v_{\text{avg}} =$ total distance $\div$ total time` },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
