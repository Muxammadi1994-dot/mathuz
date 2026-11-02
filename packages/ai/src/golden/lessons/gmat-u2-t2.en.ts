import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];

/** Bar chart: bars of width 2 with gap 1 starting at x = -7 on the baseline y = -4, a label under each bar. */
const barChart = (heights: number[], labels: string[]) => [
  { type: 'line' as const, from: [-7.5, -4] as P, to: [7.5, -4] as P },
  ...heights.map((h, i) => ({
    type: 'polygon' as const,
    points: [
      [-7 + 3 * i, -4],
      [-5 + 3 * i, -4],
      [-5 + 3 * i, -4 + h],
      [-7 + 3 * i, -4 + h],
    ] as P[],
  })),
  ...labels.map((t, i) => ({ type: 'point' as const, at: [-6 + 3 * i, -5] as P, label: t })),
];

/** The sales table used throughout the lesson (millions of dollars). */
const TABLE = [
  'Region:   N    S    E    W    C   | total',
  '2022:     40   25   60   28   27  | 180',
  '2023:     50   30   54   36   30  | 200',
];

/** GMAT Focus Data Insights. Tables and graphs: statistics, percents, charts and scatterplots — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'gmat-u2-t2',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Tables and Graphs (GMAT Focus Data Insights)',
    objectives: [
      'Know the Table Analysis and Graphics Interpretation formats and how they are scored',
      'Compute mean, median, range and weighted averages from tables and frequency tables',
      'Tell percent change from percent of total, and absolute change from relative change',
      'Read bar charts and scatterplots: trends, correlation, the line of fit and predictions',
      'Compare spreads without computing standard deviations, and avoid the typical data traps',
    ],
    prerequisites: ['Mean and median', 'Percents and percent change', 'Linear functions and slope'],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Tables and graphs in Data Insights',
        goal: 'Know the formats of the data questions in Data Insights',
        keyPoints: [
          'Data Insights: 20 questions, 45 minutes, calculator available',
          'Table Analysis: sortable table, three yes/no or true/false statements',
          'Graphics Interpretation: a chart with drop-down blanks',
          'Every part must be right to earn the point',
        ],
        exampleIdeas: [r`$45 \div 20 = 2.25$ minutes per question`],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Read the statement, then compute only what it needs',
        goal: 'See that a data question rewards targeted reading, not computing everything',
        keyPoints: ['Each statement needs only one or two numbers from the table'],
        exampleIdeas: ['Largest region in 2022 is still the largest in 2023: East'],
      },
      {
        id: 'statistics',
        kind: 'define',
        title: 'Mean, median, range and weighted average',
        goal: 'Compute the basic statistics from a table and a frequency table',
        keyPoints: [
          'Mean = sum / count; median = middle of the sorted list',
          'Frequency table: value times frequency',
          'Weighted average of group means',
        ],
        exampleIdeas: [
          r`2023 sales: mean $40$, median $36$`,
          r`calls per day: mean $3.05$, median $3$`,
        ],
      },
      {
        id: 'percents',
        kind: 'method',
        title: 'Percent change and percent of total',
        goal: 'Compute percent change and shares correctly, and compare absolute with relative change',
        keyPoints: [
          'Percent change = change / original',
          'Percent of total = part / total',
          'Largest absolute increase is not always the largest percent increase',
        ],
        exampleIdeas: [r`North $+10$ ($+25\%$), West $+8$ (about $+28.6\%$)`],
      },
      {
        id: 'charts',
        kind: 'method',
        title: 'Reading bar charts',
        goal: 'Read values, scales and comparisons from a bar chart',
        keyPoints: ['Check the axis units first', 'Estimate, then compute if needed'],
        exampleIdeas: [r`2023 sales by region: East is $54$, the largest`],
      },
      {
        id: 'scatter',
        kind: 'method',
        title: 'Scatterplots and the line of fit',
        goal: 'Describe trends, use a line of fit to predict and interpret its slope',
        keyPoints: [
          'Positive, negative or no correlation',
          'Slope = predicted change in y per unit of x',
          'Correlation does not prove causation',
        ],
        exampleIdeas: [r`line $y = x + 1$: at $x = 4.5$ predicted $y = 5.5$`],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked Data Insights problems: basic to hardest',
        goal: 'A ladder: table statements → graphic blank → weighted average → comparing spreads',
        keyPoints: [
          'Three Table Analysis statements',
          'Total percent change',
          'Weighted average',
          'Standard deviation without computing',
        ],
        exampleIdeas: [
          r`median $36 <$ mean $40$: true`,
          r`total $180 \to 200$: about $11\%$`,
          r`$20$ at $50$k and $30$ at $60$k: $56$k`,
          r`adding a constant keeps the standard deviation`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Data traps',
        goal: 'Recognise the misreadings that the answer choices are built on',
        keyPoints: [
          'Percent of total versus percent change',
          'Absolute versus relative change',
          'Units and scales',
          'Averaging group averages without weights',
          'Correlation is not causation',
        ],
        exampleIdeas: [r`$10$ students at $80$, $30$ at $60$: $65$, not $70$`],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary and what to drill next',
        goal: 'Collect the data-reading toolkit and plan practice',
        keyPoints: [
          'In Table Analysis and Graphics Interpretation every part must be correct, so read each statement first and compute only the numbers it needs.',
          'Percent change divides by the original value while percent of total divides by the total, and the largest absolute change need not be the largest percent change.',
          'A weighted average uses group sizes, a line of fit predicts with its slope as the rate of change, and adding a constant to every value leaves the spread unchanged.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The \textbf{Data Insights} section of the GMAT Focus Edition has $20$ questions in $45$ minutes, with an on-screen calculator. Besides Data Sufficiency it contains:
\begin{itemize}
\item \textbf{Table Analysis}: a sortable table and three statements, each marked yes/no or true/false;
\item \textbf{Graphics Interpretation}: a chart or graph and two sentences with drop-down blanks;
\item \textbf{Multi-Source Reasoning}: information on several tabs;
\item \textbf{Two-Part Analysis}: two related answers chosen from one list.
\end{itemize}
\begin{remark}
A multi-part question earns credit only if \emph{every} part is correct. Accuracy on each statement matters more than speed on any one of them.
\end{remark}`,
      steps: [
        {
          say: r`Welcome to tables and graphs. In the Data Insights section — 20 questions in 45 minutes, with a calculator — you get Table Analysis: a sortable table with three yes/no statements; and Graphics Interpretation: a chart with drop-down blanks to complete.`,
          board: [
            { type: 'write', text: 'Data Insights: 20 questions, 45 min, calculator', color: BLUE },
            { type: 'write', text: 'Table Analysis: sortable table, 3 statements' },
            { type: 'write', text: 'Graphics Interpretation: chart + drop-downs' },
          ],
        },
        {
          say: r`One rule changes your strategy: a multi-part question counts only if EVERY part is right. Three statements, one point — so one careless reading costs the whole question. Today: statistics, percents, charts and scatterplots, all on real-looking data.`,
          board: [
            { type: 'write', text: 'all parts correct = 1 point; else 0', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$45 \div 20 = 2.25$ min per question` },
          ],
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Sales of a company by region, in millions of dollars:
\begin{center}
\begin{tabular}{l|ccccc|c}
Region & North & South & East & West & Central & Total \\ \hline
2022 & 40 & 25 & 60 & 28 & 27 & 180 \\
2023 & 50 & 30 & 54 & 36 & 30 & 200
\end{tabular}
\end{center}
\begin{example}
True or false: the region with the greatest sales in 2022 also had the greatest sales in 2023.
\end{example}
\begin{solution}
Sort by 2022: East ($60$) is the greatest. Sort by 2023: East ($54$) is still the greatest, ahead of North ($50$). True --- even though East's sales fell.
\end{solution}`,
      steps: [
        {
          say: r`Here is the table we will use all lesson: a company's sales by region, in millions of dollars, for 2022 and 2023. On the exam you can sort it by any column. Do not compute everything — read the statement first.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Sales, millions of dollars', color: BLUE },
            { type: 'write', text: TABLE[0]! },
            { type: 'write', text: TABLE[1]! },
            { type: 'write', text: TABLE[2]! },
          ],
        },
        {
          say: r`Statement: the region with the greatest sales in 2022 also had the greatest sales in 2023. Sort by 2022: East, 60. Sort by 2023: East, 54, still above North's 50. True — even though East's sales actually FELL. Two numbers read, no computing at all.`,
          board: [
            { type: 'write', text: 'max 2022: East (60)' },
            { type: 'write', text: 'max 2023: East (54) > North (50)' },
            { type: 'write', text: 'TRUE — read only what you need', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. statistics */
    {
      materialLatex: r`\begin{definition}
The \textbf{mean} is the sum divided by the count. The \textbf{median} is the middle value of the sorted list (the mean of the two middle values when the count is even). The \textbf{range} is the largest value minus the smallest.
\end{definition}
\begin{example}
2023 sales: sum $200$, so the mean is $\frac{200}{5} = 40$. Sorted: $30, 30, 36, 50, 54$, so the median is $36$.
\end{example}
\begin{example}[frequency table]
Sales calls per day over $20$ days:
\begin{center}
\begin{tabular}{c|ccccc}
calls & 1 & 2 & 3 & 4 & 5 \\ \hline
days & 2 & 5 & 6 & 4 & 3
\end{tabular}
\end{center}
Sum $= 1 \cdot 2 + 2 \cdot 5 + 3 \cdot 6 + 4 \cdot 4 + 5 \cdot 3 = 61$, mean $= \frac{61}{20} = 3.05$. The median is the mean of the 10th and 11th values; the cumulative counts are $2, 7, 13$, so both are $3$ and the median is $3$.
\end{example}
\begin{rule}[weighted average]
If group 1 has $n_1$ members with mean $m_1$ and group 2 has $n_2$ members with mean $m_2$, the overall mean is $\dfrac{n_1 m_1 + n_2 m_2}{n_1 + n_2}$.
\end{rule}`,
      steps: [
        {
          say: r`Statistics from a table. The mean of 2023 sales: the total is 200 over 5 regions, so 40. The median: sort first — 30, 30, 36, 50, 54 — the middle one is 36. The sortable table does the sorting for you on test day.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2023 mean $= \frac{200}{5} = 40$`, color: BLUE },
            { type: 'write', text: r`sorted: $30, 30, 36, 50, 54$` },
            { type: 'write', text: r`median $= 36$`, color: GREEN },
          ],
        },
        {
          say: r`A frequency table: 2 days with 1 call, 5 days with 2 calls, and so on, 20 days in all. The sum multiplies each value by its frequency: 61 calls, so the mean is 3.05. For the median, count up to the 10th and 11th days: 2, then 7, then 13 — both land on 3.`,
          board: [
            { type: 'write', text: 'calls: 1, 2, 3, 4, 5 | days: 2, 5, 6, 4, 3' },
            { type: 'write', text: r`sum $= 2 + 10 + 18 + 16 + 15 = 61$` },
            { type: 'write', text: r`mean $= \frac{61}{20} = 3.05$; median $= 3$`, color: GREEN },
            { type: 'write', text: 'value × frequency, then divide by the count', color: RED },
          ],
        },
        {
          say: r`Your turn with the 2022 row: 40, 25, 60, 28, 27. Sort it before you pick the middle.`,
          board: [{ type: 'write', text: '2022: 40, 25, 60, 28, 27 → median?', color: BLUE }],
          check: {
            question: r`What is the median of the 2022 regional sales $40, 25, 60, 28, 27$ (millions of dollars)?`,
            choices: [r`$28$`, r`$36$`, r`$60$`, r`$27$`],
            answerIndex: 0,
            explanation: r`Sorted: $25, 27, 28, 40, 60$, so the median is $28$. The choice $36$ is the mean, and $60$ is the middle of the unsorted list.`,
          },
        },
      ],
    },
    /* 4. percents */
    {
      materialLatex: r`\begin{rule}
\[ \text{percent change} = \frac{\text{new} - \text{old}}{\text{old}} \cdot 100\%, \qquad \text{percent of total} = \frac{\text{part}}{\text{total}} \cdot 100\%. \]
\end{rule}
\begin{example}
From 2022 to 2023: North $40 \to 50$, $+10$, that is $+25\%$; West $28 \to 36$, $+8$, that is $\frac{8}{28} \approx 28.6\%$; South $+20\%$; Central $+\frac{3}{27} \approx 11.1\%$; East $-10\%$.
\end{example}
\begin{remark}
North had the largest \emph{absolute} increase ($10$), but West had the largest \emph{percent} increase. A smaller base makes the same change a larger percent.
\end{remark}
\begin{example}
East's share of 2023 sales is $\frac{54}{200} = 27\%$.
\end{example}`,
      steps: [
        {
          say: r`Two different percents live in every table. Percent change divides the change by the OLD value. Percent of total divides a part by the TOTAL. North went from 40 to 50: a change of 10 out of 40, that is $+25\%$. East's share of 2023 sales: 54 out of 200, $27\%$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\text{change} = \frac{\text{new} - \text{old}}{\text{old}}, \quad \text{share} = \frac{\text{part}}{\text{total}}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`North: $\frac{50 - 40}{40} = 25\%$` },
            { type: 'write', text: r`East share 2023: $\frac{54}{200} = 27\%$` },
          ],
        },
        {
          say: r`Absolute versus relative: the region with the largest increase in millions is North, plus 10. But percent increase depends on the base. West grew by 8 from a base of only 28 — that is about $28.6\%$, more than North's $25\%$. The question's wording decides which one you need.`,
          board: [
            { type: 'write', text: r`North: $+10$ → $25\%$` },
            { type: 'write', text: r`West: $+8$ → $\frac{8}{28} \approx 28.6\%$`, color: GREEN },
            { type: 'write', text: 'largest increase ≠ largest percent increase', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Check it yourself. Use the table: compute the change over the 2022 value for each region that grew.`,
          board: [{ type: 'write', text: 'greatest PERCENT increase 2022 → 2023?', color: BLUE }],
          check: {
            question: r`Using the table, which region had the greatest percent increase in sales from 2022 to 2023?`,
            choices: [r`West`, r`North`, r`South`, r`East`],
            answerIndex: 0,
            explanation: r`West: $\frac{8}{28} \approx 28.6\%$; North: $\frac{10}{40} = 25\%$; South: $\frac{5}{25} = 20\%$; East fell by $10\%$. North has the largest increase in millions, not in percent.`,
          },
        },
      ],
    },
    /* 5. charts */
    {
      materialLatex: r`\begin{rule}[reading a chart]
\begin{enumerate}
\item Read the title, the axis labels and the \textbf{units} (millions? thousands? percent?).
\item Check where the vertical axis starts: a truncated axis exaggerates differences.
\item Estimate first; the answer choices in Graphics Interpretation are often far apart.
\end{enumerate}
\end{rule}
\begin{example}
In a bar chart of the 2023 sales, East's bar ($54$) is the tallest and South's and Central's bars ($30$ each) are the shortest. East's sales are $\frac{54}{30} = 1.8$ times Central's.
\end{example}`,
      steps: [
        {
          say: r`Here are the 2023 sales as a bar chart: North, South, East, West, Central. Before any question, read the axis and the units — millions of dollars here. Then compare bars by eye: East is tallest, South and Central are tied for shortest.`,
          board: [
            { type: 'newPage' },
            ...barChart([5, 3, 5.4, 3.6, 3], ['N 50', 'S 30', 'E 54', 'W 36', 'C 30']),
            { type: 'write', text: '2023 sales, millions of dollars', color: BLUE },
          ],
        },
        {
          say: r`A Graphics Interpretation blank might read: "East's 2023 sales were about ___ times Central's." Estimate first: 54 over 30 is a bit less than 2 — exactly 1.8. And beware a vertical axis that starts at 25 instead of 0: then Central's bar would look ten times shorter than East's.`,
          board: [
            { type: 'write', text: r`East / Central $= \frac{54}{30} = 1.8$`, color: GREEN },
            { type: 'write', text: 'axis starts at 0? units? — check first', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Your turn: a quick drop-down style blank. Use the chart labels and estimate before you compute.`,
          board: [{ type: 'write', text: 'North + West, as a % of 2023 total?', color: BLUE }],
          check: {
            question: r`In 2023, the North and West regions together accounted for what percent of total sales ($200$ million dollars)?`,
            choices: [r`$43\%$`, r`$86\%$`, r`$36\%$`, r`$50\%$`],
            answerIndex: 0,
            explanation: r`$50 + 36 = 86$ million out of $200$: $\frac{86}{200} = 43\%$. The choice $86\%$ forgets to divide by the total of $200$.`,
          },
        },
      ],
    },
    /* 6. scatter */
    {
      materialLatex: r`\begin{definition}
A \textbf{scatterplot} shows pairs $(x, y)$ as points. The association is \textbf{positive} if $y$ tends to increase with $x$, \textbf{negative} if it tends to decrease, and there is no association if there is no trend.
\end{definition}
\begin{rule}[line of fit]
A line of fit $y = mx + b$ predicts $y$ from $x$. Its slope $m$ is the predicted change in $y$ for each increase of $1$ in $x$.
\end{rule}
\begin{example}
Advertising spending $x$ (thousands of dollars) and units sold $y$ (thousands) for six months: $(1, 2.2)$, $(2, 2.8)$, $(3, 4.1)$, $(4, 4.9)$, $(5, 6.2)$, $(6, 6.8)$. The line of fit is about $y = x + 1$, so each extra thousand dollars of advertising is associated with about $1$ thousand more units; at $x = 4.5$ the prediction is $5.5$ thousand units.
\end{example}
\begin{remark}
A strong correlation in observational data does not prove that $x$ \emph{causes} $y$.
\end{remark}`,
      steps: [
        {
          say: r`A scatterplot: advertising spending in thousands of dollars across, units sold in thousands up, six months of data. The points rise from left to right — a positive association. The line of fit is about $y = x + 1$.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'point', at: [1, 2.2], label: '' },
            { type: 'point', at: [2, 2.8], label: '' },
            { type: 'point', at: [3, 4.1], label: '' },
            { type: 'point', at: [4, 4.9], label: '' },
            { type: 'point', at: [5, 6.2], label: '' },
            { type: 'point', at: [6, 6.8], label: '' },
            { type: 'plot', expr: 'x + 1', color: BLUE },
            { type: 'write', text: r`line of fit: $y = x + 1$`, color: BLUE },
          ],
        },
        {
          say: r`Use the line, not individual points, for predictions: at $x = 4.5$ the line gives 5.5 thousand units. The slope tells the rate: one more thousand dollars of advertising goes with about one thousand more units. But careful — the data show association, not causation.`,
          board: [
            { type: 'write', text: r`$x = 4.5$: $y = 4.5 + 1 = 5.5$`, color: GREEN },
            { type: 'write', text: 'slope = change in y per 1 unit of x' },
            { type: 'write', text: 'correlation ≠ causation', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`A Graphics Interpretation blank. Mind the units of both axes when you complete the sentence.`,
          board: [{ type: 'write', text: '+1 thousand dollars of ads → about ___', color: BLUE }],
          check: {
            question: r`Based on the line of fit $y = x + 1$, where $x$ is advertising spending in thousands of dollars and $y$ is units sold in thousands, each additional $1$ thousand dollars of advertising is associated with`,
            choices: [
              r`about $1$ thousand more units sold`,
              r`about $1$ more unit sold`,
              r`about $2$ thousand more units sold`,
              r`exactly $1$ thousand more units, caused by the ads`,
            ],
            answerIndex: 0,
            explanation: r`The slope is $1$, and $y$ is measured in thousands of units, so the predicted increase is about $1$ thousand units. The line describes an association and gives approximate predictions, not exact causal effects.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}[Table Analysis]
Using the sales table, mark each statement true or false.
\begin{enumerate}
\item The median of the 2023 regional sales is less than their mean.
\item Every region's sales increased from 2022 to 2023.
\item At least three regions had a percent increase of $20\%$ or more.
\end{enumerate}
\end{example}
\begin{solution}
1. Median $36$, mean $40$: true. 2. East fell from $60$ to $54$: false. 3. North $25\%$, South $20\%$, West $\approx 28.6\%$: true.
\end{solution}
\begin{example}[Graphics Interpretation]
Total sales increased by approximately \_\_\_\_\_ from 2022 to 2023.
\end{example}
\begin{solution}
$\frac{200 - 180}{180} = \frac{20}{180} \approx 11.1\%$, so about $11\%$ (not $10\%$, which divides by $200$).
\end{solution}
\begin{example}[weighted average]
A company has $20$ employees in group A with a mean salary of $50$ thousand dollars and $30$ in group B with a mean of $60$ thousand dollars. The overall mean is $\frac{20 \cdot 50 + 30 \cdot 60}{50} = \frac{2800}{50} = 56$ thousand dollars.
\end{example}
\begin{example}[comparing spreads]
The set $\{10, 20, 30\}$ has a greater standard deviation than $\{18, 20, 22\}$: same mean, values farther from it. Adding the same constant to every value does not change the standard deviation or the range; multiplying every value by $k > 0$ multiplies them by $k$.
\end{example}`,
      steps: [
        {
          say: r`The ladder starts with a full Table Analysis. Statement 1: the 2023 median is less than the mean — 36 versus 40, true. Statement 2: every region's sales increased — East fell, false. Statement 3: at least three regions grew by $20\%$ or more — North, South and West, true.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) median $36 <$ mean $40$ → TRUE`, color: GREEN },
            { type: 'write', text: r`2) all increased? East $60 \to 54$ → FALSE`, color: RED },
            {
              type: 'write',
              text: r`3) $\ge 20\%$: N $25\%$, S $20\%$, W $28.6\%$ → TRUE`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`A fourth statement for you, same table. Careful: is this a percent change or a percent of total?`,
          board: [{ type: 'write', text: 'East: more than 30% of 2023 total?', color: BLUE }],
          check: {
            question: r`True or false: East accounted for more than $30\%$ of total sales in 2023.`,
            choices: [
              r`False: East had $27\%$`,
              r`True: East had $54\%$`,
              r`True: East had $33\%$`,
              r`False: East had $10\%$`,
            ],
            answerIndex: 0,
            explanation: r`$\frac{54}{200} = 27\% < 30\%$: false. The $33\%$ is East's share in 2022 ($\frac{60}{180}$), and $10\%$ is East's percent decrease.`,
          },
        },
        {
          say: r`Graphics Interpretation: "Total sales increased by approximately blank percent." The total went from 180 to 200: a change of 20 over the ORIGINAL 180, about $11\%$. The trap answer $10\%$ divides by 200.`,
          board: [
            { type: 'write', text: r`total: $180 \to 200$` },
            {
              type: 'write',
              text: r`$\frac{20}{180} \approx 11.1\%$ ✓, $\frac{20}{200} = 10\%$ ✗`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Weighted average: 20 employees average 50 thousand dollars, 30 employees average 60 thousand. The overall mean is NOT 55. Total pay is $1000 + 1800 = 2800$ thousand, over 50 people: 56 thousand. It sits closer to 60 because that group is bigger.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$20$ at $50$k, $30$ at $60$k`, color: BLUE },
            {
              type: 'write',
              text: r`$\frac{20 \cdot 50 + 30 \cdot 60}{50} = \frac{2800}{50} = 56$k`,
              color: GREEN,
            },
            { type: 'write', text: 'closer to the bigger group' },
          ],
        },
        {
          say: r`Hardest rung: standard deviation without computing. It measures how far values spread from the mean: $\{10, 20, 30\}$ spreads more than $\{18, 20, 22\}$. Adding the same number to every value just shifts the data — the spread stays. Multiplying every value by 3 triples the spread.`,
          board: [
            { type: 'write', text: r`SD$\{10, 20, 30\} >$ SD$\{18, 20, 22\}$` },
            { type: 'write', text: r`$+c$ to all: mean $+c$, SD and range unchanged`, color: RED },
            {
              type: 'write',
              text: r`$\cdot k$ to all: SD and range $\cdot k$ ($k > 0$)`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Each value in the data set $\{3, 5, 7, 9, 11\}$ is increased by $10$. Which statement is true?`,
            choices: [
              r`The mean increases by $10$, and the standard deviation is unchanged`,
              r`The mean and the standard deviation both increase by $10$`,
              r`The mean is unchanged, and the range increases by $10$`,
              r`The standard deviation increases, and the median is unchanged`,
            ],
            answerIndex: 0,
            explanation: r`Shifting every value by $10$ moves the center ($7 \to 17$ for both mean and median) but not the distances between values, so the range ($8$) and the standard deviation stay the same.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[trap 1: share versus change]
"What percent of the total" divides by the total; "by what percent did it change" divides by the original value.
\end{remark}
\begin{remark}[trap 2: absolute versus relative]
The largest increase in units is not necessarily the largest percent increase.
\end{remark}
\begin{remark}[trap 3: units and scales]
Check whether the values are in thousands or millions, and whether the axis starts at $0$.
\end{remark}
\begin{remark}[trap 4: unweighted averages]
$10$ students averaging $80$ and $30$ students averaging $60$ average $\frac{800 + 1800}{40} = 65$, not $70$.
\end{remark}
\begin{remark}[trap 5: causation]
A trend in observational data shows association, not cause and effect.
\end{remark}`,
      steps: [
        {
          say: r`The traps. One: mixing up share and change — divide by the total for a share, by the original for a change. Two: absolute versus relative — North grew most in millions, West grew most in percent. Three: units and scales — thousands or millions, and does the axis start at zero?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) share: ÷ total; change: ÷ original', color: RED },
            { type: 'write', text: '2) biggest +millions ≠ biggest +%', color: RED },
            { type: 'write', text: '3) units? axis from 0?', color: RED },
          ],
        },
        {
          say: r`Four: averaging averages. Two groups with different sizes need a weighted average — the bigger group pulls harder. Five: causation. A scatterplot shows that two things move together; it does not prove one causes the other.`,
          board: [
            { type: 'write', text: '4) group means: weight by group size', color: RED },
            { type: 'write', text: '5) correlation ≠ causation', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Check yourself on trap four. Before you compute: should the answer be closer to 80 or to 60?`,
          board: [{ type: 'write', text: '10 students avg 80, 30 students avg 60', color: BLUE }],
          check: {
            question: r`In a class, $10$ students have an average score of $80$ and the other $30$ students have an average score of $60$. What is the average score of the whole class?`,
            choices: [r`$65$`, r`$70$`, r`$60$`, r`$75$`],
            answerIndex: 0,
            explanation: r`$\frac{10 \cdot 80 + 30 \cdot 60}{40} = \frac{800 + 1800}{40} = \frac{2600}{40} = 65$. The choice $70$ averages the two averages and ignores that the second group is three times larger.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Table Analysis and Graphics Interpretation: every part must be correct; read the statement first, compute only what it needs.
\item Mean $=$ sum $\div$ count; median $=$ middle of the sorted list; frequency tables: value $\cdot$ frequency.
\item Weighted average: $\frac{n_1 m_1 + n_2 m_2}{n_1 + n_2}$.
\item Percent change divides by the original; percent of total divides by the total.
\item Scatterplots: direction of association, line of fit for predictions, slope as rate; correlation is not causation.
\item Spread: adding a constant keeps the standard deviation and range; multiplying by $k > 0$ multiplies them by $k$.
\end{itemize}
\textbf{What to drill next:} timed Table Analysis sets (three statements in $2$--$3$ minutes) and Graphics Interpretation blanks with percent change and slopes; then mixed Data Insights sets with Data Sufficiency.`,
      steps: [
        {
          say: r`Let us sum up. In Data Insights every part must be right, so read each statement first and compute only what it needs. Mean is sum over count; median needs sorting; group averages need weights.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'statement first, then only the needed numbers' },
            { type: 'write', text: 'median: sort first; group means: weight' },
            { type: 'write', text: 'change ÷ original; share ÷ total' },
          ],
        },
        {
          say: r`For charts, read units and axes first. For scatterplots, use the line of fit; its slope is the rate of change, and association is not causation. A shift keeps the spread. What to drill next: timed Table Analysis and Graphics Interpretation sets, then mixed Data Insights. Well done!`,
          board: [
            { type: 'write', text: 'slope = change in y per unit of x' },
            { type: 'write', text: '+c to all: SD unchanged', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: 'Drill: timed Table Analysis + graphs', color: GREEN },
          ],
        },
      ],
    },
  ],
};
