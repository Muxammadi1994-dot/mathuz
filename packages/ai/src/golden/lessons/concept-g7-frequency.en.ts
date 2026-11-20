import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 7. Concept lesson: frequency table, mean, mode and median — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s5',
  conceptId: 'g7-frequency',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'Frequency Tables: Mean, Mode and Median',
    objectives: [
      'Build a frequency table and a bar chart from a data set',
      'Compute the mean from a frequency table',
      'Find the mode and the median (for an even and an odd number of data values)',
      'Explain which average describes the data better',
      'Find an unknown frequency or value from the mean',
    ],
    prerequisites: [
      'The arithmetic mean',
      'Ordering numbers',
      'Percents and fractions of a whole',
      'Bar charts',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the mean',
        goal: 'Review the arithmetic mean',
        keyPoints: ['(4 + 6 + 8) : 3 = 6', 'Sum : number of values'],
        exampleIdeas: ['2, 5, 8, 9 → 6'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: '"The average salary is 7 million"',
        goal: 'Show that the mean does not always reflect the "typical" value',
        keyPoints: [
          'Salaries of 2, 3, 3, 3, 4 and 27 million',
          'The mean is 7, but 5 people earn no more than 4 million',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Collecting grades in a table',
        goal: 'Build a frequency table and compute the mean from it',
        keyPoints: [
          '10 grades → table 3 | 4 | 5 and 2 | 5 | 3',
          'n = 2 + 5 + 3 = 10',
          'x̄ = (3 · 2 + 4 · 5 + 5 · 3) : 10 = 4.1',
        ],
        exampleIdeas: ['Mode 4, median 4'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Frequency, mean, mode, median',
        goal: 'Definitions and formulas; the median is not affected by "extreme" values',
        keyPoints: [
          'f is the frequency, n = Σf, relative frequency f/n',
          'x̄ = Σxf : n',
          'The mode is the value that occurs most often',
          'The median is the middle of the ordered data',
        ],
        exampleIdeas: ['7, 1, 9, 4, 3, 8 → median 5.5'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Working from a table, step by step',
        goal: 'The median through cumulative frequencies; a bar chart',
        keyPoints: [
          'Shoe sizes 36–40, frequencies 3, 6, 8, 2, 1',
          'x̄ = 752 : 20 = 37.6',
          'Cumulative: 3, 9, 17 → positions 10 and 11 are 38',
        ],
        exampleIdeas: ['Mode 38, median 38'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Three averages → which one fits → percents → a new value → an unknown frequency',
        keyPoints: [
          '12, 15, 11, 15, 17',
          'Salaries: mean and median',
          'Share: 8 : 20 = 40%',
          'The mean of 4 grades is 4.5, of five grades 4.6',
          'Frequencies 4, k, 6, 2, mean 2.4',
        ],
        exampleIdeas: ['14; 15; 15', 'median 3 million', '40%', '5', 'k = 3'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Median without ordering, dividing by the number of distinct values, frequency instead of the mode',
        keyPoints: [
          'The middle of unordered data ✗',
          '(3 + 4 + 5) : 3 = 4 ✗',
          'The mode is a value, not a frequency',
        ],
        exampleIdeas: ['2, 7, 7, 3, 7, 2 → mode 7'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the three averages together',
        keyPoints: [
          'x̄ = Σxf : n.',
          'The mode is the value that occurs most often.',
          'The median is the middle of the ordered data; extreme values do not affect it.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The \textbf{mean} (arithmetic mean) of several numbers is their sum divided by how many numbers there are:
\[ \bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n}. \]
For example, the mean of $4, 6, 8$ is $\frac{4 + 6 + 8}{3} = 6$. The mean shows what each number would be if the numbers were "evened out": $4 + 6 + 8 = 6 + 6 + 6$.`,
      steps: [
        {
          say: r`Hello! Today we'll do some statistics: how to describe a large set of data with one or two numbers. First, let's recall the mean, which you've known since fifth grade. Add four, six and eight — eighteen, divide by three — six. It's the number each of the three would equal if we evened them out.`,
          board: [
            { type: 'write', text: 'The mean', color: BLUE },
            { type: 'formula', latex: r`\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n}` },
            { type: 'box', color: BLUE },
            { type: 'write', text: r`$\frac{4 + 6 + 8}{3} = 6$, $\ 4 + 6 + 8 = 6 + 6 + 6$` },
          ],
        },
        {
          say: r`Look at the picture: bars of height four, six and eight. If we take two squares off the tallest bar and put them on the shortest, all the bars become six tall. The mean is exactly that "evened-out" height.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -6],
                [-3, -6],
                [-3, -2],
                [-5, -2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-1, -6],
                [1, -6],
                [1, 0],
                [-1, 0],
              ],
            },
            {
              type: 'polygon',
              points: [
                [3, -6],
                [5, -6],
                [5, 2],
                [3, 2],
              ],
            },
            { type: 'line', from: [-6, 0], to: [6, 0], color: RED },
            { type: 'point', at: [-4, -6.8], label: '4' },
            { type: 'point', at: [0, -6.8], label: '6' },
            { type: 'point', at: [4, -6.8], label: '8' },
            { type: 'point', at: [6.6, 0], label: 'x̄ = 6' },
          ],
        },
        {
          say: r`Let's check. Find the mean of two, five, eight and nine.`,
          board: [{ type: 'write', text: r`$2, 5, 8, 9$: $\ \bar{x} = \ ?$`, color: RED }],
          check: {
            question: r`The mean of $2, 5, 8, 9$:`,
            choices: ['$6$', '$24$', r`$5.5$`, '$8$'],
            answerIndex: 0,
            explanation: r`$\frac{2 + 5 + 8 + 9}{4} = \frac{24}{4} = 6$. ($24$ is just the sum, and $5.5$ is halfway between the second and third numbers, that is, the median.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A small company has $6$ employees. Their monthly salaries (in millions of soums) are $2, 3, 3, 3, 4$, and the director's is $27$. The job ad says: "Our average salary is $7$ million!" Is that true, and does this number show a typical employee's salary?
\end{example}
$\bar{x} = \frac{2 + 3 + 3 + 3 + 4 + 27}{6} = \frac{42}{6} = 7$ — the calculation is correct. But $5$ people out of $6$ earn no more than $4$ million! One very large value "pulled" the mean up. We need a different average that shows the "typical" value.`,
      steps: [
        {
          say: r`Now a real-life problem. A small company has six employees. Five of them earn two, three, three, three and four million soums, and the director earns twenty-seven million. The job ad says: "Our average salary is seven million!" Let's check: the sum is forty-two, divided by six is seven. The calculation is correct.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Salaries (million): $2, 3, 3, 3, 4, 27$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\bar{x} = \frac{2 + 3 + 3 + 3 + 4 + 27}{6} = \frac{42}{6} = 7`,
            },
          ],
        },
        {
          say: r`But think about it: five out of six people earn no more than four million! A new employee who comes expecting seven million will be misled. One very large value pulled the mean up. So the mean alone isn't enough to describe the data — we need other measures that reflect the "typical" value.`,
          board: [
            {
              type: 'write',
              text: r`$5$ people $\le 4$ million, $\ \bar{x} = 7$ ?!`,
              color: RED,
            },
            { type: 'underline', color: RED },
            { type: 'write', text: 'One large value pulls the mean', color: GRAY },
            {
              type: 'write',
              text: 'The "typical" value needs a different measure',
              color: GREEN,
            },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`On a test, $10$ students got the grades $5, 4, 4, 3, 5, 4, 4, 3, 4, 5$. Let's count how many times each grade occurs — we get a \textbf{frequency table}:
\begin{center}
\begin{tabular}{c|ccc}
grade $x$ & $3$ & $4$ & $5$ \\ \hline
frequency $f$ & $2$ & $5$ & $3$
\end{tabular}
\end{center}
The sum of the frequencies is the number of students: $2 + 5 + 3 = 10$. Instead of adding the same number many times, we multiply: two 3s give $3 \cdot 2$, five 4s give $4 \cdot 5$, three 5s give $5 \cdot 3$:
\[ \bar{x} = \frac{3 \cdot 2 + 4 \cdot 5 + 5 \cdot 3}{10} = \frac{6 + 20 + 15}{10} = \frac{41}{10} = 4.1. \]
The grade $4$ occurs most often. The ordered data: $3, 3, 4, 4, \mathbf{4}, \mathbf{4}, 4, 5, 5, 5$ — the two numbers in the middle are $4$ and $4$.`,
      steps: [
        {
          say: r`Let's learn to organize data. Ten students got these grades on a test: five, four, four, three, five, four, four, three, four, five. Let's count how many times each grade occurs. A three — twice, a four — five times, a five — three times. These numbers are called frequencies, and the table is called a frequency table.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Grades: $5, 4, 4, 3, 5, 4, 4, 3, 4, 5$`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, 0],
                [6, 0],
                [6, 4],
                [-6, 4],
              ],
            },
            { type: 'line', from: [-6, 2], to: [6, 2], color: GRAY },
            { type: 'line', from: [-1.5, 0], to: [-1.5, 4], color: GRAY },
            { type: 'line', from: [1.5, 0], to: [1.5, 4], color: GRAY },
            { type: 'line', from: [4, 0], to: [4, 4], color: GRAY },
            { type: 'point', at: [-5.5, 3], label: 'grade x' },
            { type: 'point', at: [-5.5, 1], label: 'frequency f' },
            { type: 'point', at: [0, 3], label: '3' },
            { type: 'point', at: [2.7, 3], label: '4' },
            { type: 'point', at: [5, 3], label: '5' },
            { type: 'point', at: [0, 1], label: '2' },
            { type: 'point', at: [2.7, 1], label: '5' },
            { type: 'point', at: [5, 1], label: '3' },
            { type: 'write', text: r`$n = 2 + 5 + 3 = 10$`, color: GREEN },
          ],
        },
        {
          say: r`Now let's compute the mean from the table. Instead of adding ten numbers one by one, we multiply: two threes are six, five fours are twenty, three fives are fifteen. Forty-one in total. Careful: we divide forty-one by the number of students — by ten. The class's mean grade is four point one. Notice two more things: the four occurs most often; and the middle of the ordered data is also a four.`,
          board: [
            {
              type: 'formula',
              latex: r`\bar{x} = \frac{3 \cdot 2 + 4 \cdot 5 + 5 \cdot 3}{10} = \frac{41}{10} = 4.1`,
            },
            { type: 'write', text: r`Most often: $4$ (5 times)` },
            {
              type: 'write',
              text: r`$3, 3, 4, 4, \mathbf{4}, \mathbf{4}, 4, 5, 5, 5$ — the middle is $4$`,
            },
          ],
        },
        {
          say: r`Now you. In another class the table is: four threes, four fours, two fives. What is the class's mean grade? First find the number of students.`,
          board: [
            {
              type: 'write',
              text: r`$x$: $3, 4, 5$; $\ f$: $4, 4, 2$; $\ \bar{x} = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`Grades $3, 4, 5$ with frequencies $4, 4, 2$. The mean grade:`,
            choices: [r`$3.8$`, '$4$', '$38$', r`$12.67$`],
            answerIndex: 0,
            explanation: r`$n = 4 + 4 + 2 = 10$, $\ \bar{x} = \frac{3 \cdot 4 + 4 \cdot 4 + 5 \cdot 2}{10} = \frac{12 + 16 + 10}{10} = 3.8$. ($4 = \frac{3 + 4 + 5}{3}$ ignores the frequencies, and $12.67 = 38 : 3$ divides by the number of distinct grades.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
The \textbf{frequency} $f$ of a value is how many times it occurs in the data. The sum of all the frequencies equals the number of data values: $f_1 + f_2 + \dots + f_k = n$. The \textbf{relative frequency} is $\frac{f}{n}$ (often given as a percent).
\end{definition}
\begin{definition}
\begin{itemize}
\item The \textbf{mean} (from a frequency table): $\bar{x} = \dfrac{x_1f_1 + x_2f_2 + \dots + x_kf_k}{n}$.
\item The \textbf{mode} is the value with the greatest frequency (there can be several modes, or none at all).
\item The \textbf{median} is the number in the middle of the data arranged in increasing order: if $n$ is odd, it is the number in position $\frac{n + 1}{2}$; if $n$ is even, it is the mean of the two middle numbers.
\end{itemize}
\end{definition}
\textbf{Why.} A value $x$ from the table occurs $f$ times, and their sum is $x + x + \dots + x = x \cdot f$ — that's why the numerator is the sum of the products $x_if_i$. For the median, half of the values are less than or equal to it, and half are greater than or equal to it; no matter how much we increase the largest value, the median does not change. In the salary example: $2, 3, \mathbf{3}, \mathbf{3}, 4, 27$ — the median is $3$; even if the director's salary were $270$ instead of $27$, the median would still be $3$.`,
      steps: [
        {
          say: r`Now the precise definitions. The frequency is how many times a value occurs. The sum of all the frequencies equals the number of data values — that's a good check. The relative frequency is the frequency divided by n, often as a percent: for example, the share of fives is three tenths, that is, thirty percent. The mean from a table is computed like this: multiply each value by its frequency, add, and divide by n. After all, if x occurs f times, their sum is x times f.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Frequency $f$; $\ f_1 + \dots + f_k = n$; relative: $\frac{f}{n}$`,
              color: BLUE,
            },
            { type: 'formula', latex: r`\bar{x} = \frac{x_1f_1 + x_2f_2 + \dots + x_kf_k}{n}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Two new measures. The mode is the value that occurs most often, that is, the value with the greatest frequency. The median: if we arrange the numbers in increasing order, it's the number exactly in the middle. If there's an odd number of values, there's one number in the middle. If even, there are two numbers in the middle, and we take their mean.`,
          board: [
            { type: 'write', text: 'Mode — the value that occurs most often', color: GREEN },
            { type: 'write', text: 'Median — the middle of the ordered data', color: GREEN },
            {
              type: 'write',
              text: r`$n$ odd: position $\frac{n + 1}{2}$; $\ n$ even: mean of the $2$ middle numbers`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The median has a strength. Let's order the salaries: two, three, three, three, four, twenty-seven. Six numbers — an even count; in the middle are three and three, so the median is three million. Half of the values are less than or equal to it, half are greater than or equal to it. Even if we made the director's salary two hundred seventy million, the median would still be three. That's why for data like salaries and prices, the median shows the "typical" value better.`,
          board: [
            {
              type: 'write',
              text: r`$2, 3, \mathbf{3}, \mathbf{3}, 4, 27$ → median $= 3$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$27 \to 270$: $\ \bar{x}$ changes, the median doesn't`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check. Find the median of seven, one, nine, four, three, eight. Don't forget the first step!`,
          board: [{ type: 'write', text: r`$7, 1, 9, 4, 3, 8$: median $= \ ?$`, color: RED }],
          check: {
            question: r`The median of $7, 1, 9, 4, 3, 8$:`,
            choices: [r`$6.5$`, r`$5.5$`, r`$5.33$`, '$4$'],
            answerIndex: 1,
            explanation: r`Order them: $1, 3, 4, 7, 8, 9$. The middle numbers are $4$ and $7$: the median is $\frac{4 + 7}{2} = 5.5$. ($6.5$ is the middle of the unordered data, $\frac{9 + 4}{2}$; $5.33$ is the mean.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[working from a table]
\begin{enumerate}
\item Write the values in the table in increasing order and count the frequencies; $n = \sum f$.
\item The mean: $\bar{x} = \frac{\sum xf}{n}$.
\item The mode: the value with the greatest frequency.
\item The median: find the middle position (or positions) and use the \emph{cumulative frequencies} to see which value is in that position.
\end{enumerate}
\end{rule}
\begin{example}
The shoe sizes sold in a store in one day:
\begin{center}
\begin{tabular}{c|ccccc}
size & $36$ & $37$ & $38$ & $39$ & $40$ \\ \hline
$f$ & $3$ & $6$ & $8$ & $2$ & $1$
\end{tabular}
\end{center}
\end{example}
\begin{solution}
$n = 20$. $\ \bar{x} = \frac{36 \cdot 3 + 37 \cdot 6 + 38 \cdot 8 + 39 \cdot 2 + 40 \cdot 1}{20} = \frac{108 + 222 + 304 + 78 + 40}{20} = \frac{752}{20} = 37.6$. The mode is $38$. The median: the middle positions are $10$th and $11$th; the cumulative frequencies are $3, 9, 17, \dots$ — positions $10$ through $17$ hold $38$, so the median is $38$.
\end{solution}`,
      steps: [
        {
          say: r`Now the steps for working with a large table. A store sold twenty pairs of shoes in a day. The sizes and frequencies are in the table, and we've also drawn a bar chart: the height of each bar is the frequency. First, n: three plus six plus eight plus two plus one, twenty. Second, the mean: multiply each size by its frequency and add — seven hundred fifty-two; divide by twenty — thirty-seven point six.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-7, -6], to: [7, -6] },
            {
              type: 'polygon',
              points: [
                [-5.5, -6],
                [-4.5, -6],
                [-4.5, -1.8],
                [-5.5, -1.8],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-3, -6],
                [-2, -6],
                [-2, 2.4],
                [-3, 2.4],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-0.5, -6],
                [0.5, -6],
                [0.5, 5.2],
                [-0.5, 5.2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [2, -6],
                [3, -6],
                [3, -3.2],
                [2, -3.2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [4.5, -6],
                [5.5, -6],
                [5.5, -4.6],
                [4.5, -4.6],
              ],
            },
            { type: 'point', at: [-5, -6.8], label: '36' },
            { type: 'point', at: [-2.5, -6.8], label: '37' },
            { type: 'point', at: [0, -6.8], label: '38' },
            { type: 'point', at: [2.5, -6.8], label: '39' },
            { type: 'point', at: [5, -6.8], label: '40' },
            { type: 'point', at: [-5, -1.1], label: '3' },
            { type: 'point', at: [-2.5, 3.1], label: '6' },
            { type: 'point', at: [0, 5.9], label: '8' },
            { type: 'point', at: [2.5, -2.5], label: '2' },
            { type: 'point', at: [5, -3.9], label: '1' },
            { type: 'write', text: r`$n = 3 + 6 + 8 + 2 + 1 = 20$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\bar{x} = \frac{108 + 222 + 304 + 78 + 40}{20} = \frac{752}{20} = 37.6`,
            },
          ],
        },
        {
          say: r`The mode is the tallest bar: thirty-eight. For the store owner, this is the most useful number — which size to stock more of. For the median, we won't write out all twenty numbers. The middle positions are the tenth and eleventh. Let's count cumulative frequencies: size thirty-six takes positions one through three, size thirty-seven positions four through nine, size thirty-eight positions ten through seventeen.`,
          board: [
            { type: 'write', text: r`Mode: $38$ ($f = 8$)`, color: GREEN },
            { type: 'write', text: r`Middle: positions $10$ and $11$` },
            {
              type: 'write',
              text: r`Cumulative: $36$ → $1$–$3$; $\ 37$ → $4$–$9$; $\ 38$ → $10$–$17$`,
            },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Now draw the conclusion: which size is in the tenth and eleventh positions? What is the median shoe size?`,
          board: [{ type: 'write', text: r`Median $= \ ?$`, color: RED }],
          check: {
            question: 'The median size of the shoes sold:',
            choices: ['$37$', r`$37.6$`, '$38$', r`$37.5$`],
            answerIndex: 2,
            explanation: r`Positions $10$ through $17$ hold $38$, so positions $10$ and $11$ are $38$ and $38$: the median is $38$. ($37.6$ is the mean.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Find the mean, the mode and the median of $12, 15, 11, 15, 17$.
\end{example}
\begin{solution}
$\bar{x} = \frac{70}{5} = 14$. The ordered data: $11, 12, 15, 15, 17$ — the median is $15$ (position 3), and the mode is $15$.
\end{solution}
\begin{example}
Salaries: $2, 3, 3, 3, 4, 27$ million. Which measure better reflects a typical employee's salary?
\end{example}
\begin{solution}
$\bar{x} = 7$, median $= 3$, mode $= 3$. There is one very large value, so the median is better: the typical salary is $3$ million.
\end{solution}
\begin{example}
What share of the shoes in the table are size $38$?
\end{example}
\begin{solution}
The relative frequency is $\frac{8}{20} = 0.4 = 40\%$.
\end{solution}
\begin{example}
The mean of Lola's $4$ grades was $4.5$. After one more grade, the mean became $4.6$. What was the fifth grade?
\end{example}
\begin{solution}
The old sum is $4 \cdot 4.5 = 18$, the new sum is $5 \cdot 4.6 = 23$. The fifth grade is $23 - 18 = 5$.
\end{solution}
\begin{example}[exam level]
A frequency table: $x = 1, 2, 3, 4$, $\ f = 4, k, 6, 2$. The mean is $2.4$. Find $k$.
\end{example}
\begin{solution}
$n = 12 + k$, $\ \frac{4 + 2k + 18 + 8}{12 + k} = 2.4$; $\ 30 + 2k = 28.8 + 2.4k$, $\ 1.2 = 0.4k$, $\ k = 3$. Check: $\frac{36}{15} = 2.4$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`A ladder of examples. The first: twelve, fifteen, eleven, fifteen, seventeen. The mean: the sum is seventy, divided by five is fourteen. For the median, we order them: eleven, twelve, fifteen, fifteen, seventeen — the middle is the third number, fifteen. The mode is also fifteen; it occurs twice.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $12, 15, 11, 15, 17$: $\ \bar{x} = \frac{70}{5} = 14$`,
              color: BLUE,
            },
            { type: 'write', text: r`$11, 12, \mathbf{15}, 15, 17$: median $15$, mode $15$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second: the salaries from the start of the lesson. We computed three measures: the mean is seven, the median is three, the mode is three. Which number would be honest to tell a new employee? Which measure better reflects the typical salary, and why?`,
          board: [
            {
              type: 'write',
              text: r`2) $2, 3, 3, 3, 4, 27$: $\ \bar{x} = 7$, median $3$, mode $3$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Which measure better reflects the typical salary at the company?',
            choices: [
              r`The mean, $7$ million — it takes all the salaries into account`,
              r`The median, $3$ million — one very large value doesn't affect it`,
              r`The highest salary, $27$ million`,
              r`The range: $27 - 2 = 25$ million`,
            ],
            answerIndex: 1,
            explanation: r`$27$ is a value very different from the rest, and it pulled the mean up to $7$. The median is $3$ — half of the employees earn $3$ million or less, and half earn $3$ million or more.`,
          },
        },
        {
          say: r`The third: a share. In the shoe table, size thirty-eight occurs eight times out of twenty pairs. The relative frequency is eight divided by twenty, zero point four, that is, forty percent. The fourth: the mean of Lola's four grades is four point five, so their sum is eighteen. The mean of five grades is four point six, so the sum is twenty-three. The fifth grade is five.`,
          board: [
            { type: 'write', text: r`3) $\frac{f}{n} = \frac{8}{20} = 0.4 = 40\%$`, color: BLUE },
            {
              type: 'write',
              text: r`4) Sum: $4 \cdot 4.5 = 18$ → $5 \cdot 4.6 = 23$`,
              color: BLUE,
            },
            { type: 'write', text: r`Fifth grade: $23 - 18 = 5$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Remember this trick: if you know the mean, the sum equals the mean times the number of values. From the sum it's easy to find an unknown value.`,
          board: [
            { type: 'formula', latex: r`\text{sum} = \bar{x} \cdot n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`And an exam-level problem. In a table the values are one, two, three, four, and the frequencies are four, k, six, two. The mean is two point four. Find k. Set up an equation: n is twelve plus k, and the numerator is four plus two k plus eighteen plus eight.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $x$: $1, 2, 3, 4$; $\ f$: $4, k, 6, 2$; $\ \bar{x} = 2.4$`,
              color: BLUE,
            },
            { type: 'formula', latex: r`\frac{4 + 2k + 18 + 8}{12 + k} = 2.4` },
          ],
          check: {
            question: r`What is $k$?`,
            choices: ['$2$', '$3$', '$4$', '$5$'],
            answerIndex: 1,
            explanation: r`$30 + 2k = 2.4(12 + k) = 28.8 + 2.4k$, $\ 0.4k = 1.2$, $\ k = 3$. Check: $\frac{4 + 6 + 18 + 8}{15} = \frac{36}{15} = 2.4$ ✓.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Finding the median without ordering: for $7, 1, 9, 4, 3, 8$, "the middle is $9$ and $4$" is \emph{wrong}. First order the data: $1, 3, 4, 7, 8, 9$; the median is $5.5$.
\end{remark}
\begin{remark}[mistake 2]
Dividing by the number of distinct values: for the grade table, "$\frac{3 + 4 + 5}{3} = 4$" or "$\frac{41}{3}$" is \emph{wrong}. The divisor is the number of data values $n = 10$, and the numerator is $\sum xf$.
\end{remark}
\begin{remark}[mistake 3]
Confusing the mode with a frequency: for the shoes, "mode $= 8$" is \emph{wrong}; $8$ is a frequency. The mode is a value: $38$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is finding the median without ordering the data. In seven, one, nine, four, three, eight, the middle numbers are nine and four, but that's not the median! The median is the middle of the ordered data. The second mistake is forgetting the frequencies when computing the mean from a table: adding three, four, five and dividing by three. The divisor is the number of data values, not the number of distinct values.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$7, 1, \mathbf{9}, \mathbf{4}, 3, 8$ → $6.5$ ✗`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$1, 3, \mathbf{4}, \mathbf{7}, 8, 9$ → $5.5$ ✓`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\frac{3 + 4 + 5}{3} = 4$ ✗ $\quad$ $\frac{41}{10} = 4.1$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake is confusing the mode with a frequency. For the shoes, the greatest frequency is eight, but the mode is not eight — there are no size eight shoes there at all! The mode is the value itself, thirty-eight. The frequency only tells us which value is the mode.`,
          board: [
            { type: 'write', text: r`Mode $= 8$ ✗ ($8$ is a frequency)`, color: RED },
            { type: 'write', text: r`Mode $= 38$ ✓ (a value)`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. What is the mode of two, seven, seven, three, seven, two? All three of today's mistakes are hidden among the answers.`,
          board: [{ type: 'write', text: r`$2, 7, 7, 3, 7, 2$: mode $= \ ?$`, color: RED }],
          check: {
            question: r`The mode of $2, 7, 7, 3, 7, 2$:`,
            choices: ['$3$', r`$4.67$`, '$7$', '$5$'],
            answerIndex: 2,
            explanation: r`$7$ occurs three times — more often than anything else. The mode is $7$. ($3$ is its frequency, $4.67 = \frac{28}{6}$ is the mean, and $5 = \frac{3 + 7}{2}$ is the median.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item A frequency table: a value $x$ and its frequency $f$; $\ \sum f = n$; relative frequency $\frac{f}{n}$.
\item The mean: $\bar{x} = \frac{\sum xf}{n}$; sum $= \bar{x} \cdot n$.
\item The mode is the value that occurs most often.
\item The median is the middle of the ordered data; very large or very small values do not affect it.
\end{itemize}
\textbf{Next topics:} probability, variance and standard deviation, data with two variables.`,
      steps: [
        {
          say: r`Let's sum up. We collect data in a frequency table. There are three averages: the mean — the sum of the values times their frequencies, divided by n; the mode — the value that occurs most often; the median — the middle of the ordered data. If the data contain a value very different from the rest, the median shows the typical value better.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`\bar{x} = \frac{x_1f_1 + \dots + x_kf_k}{n}, \qquad n = f_1 + \dots + f_k`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'Mode — the value that occurs most often' },
            { type: 'write', text: 'Median — the middle of the ordered data' },
          ],
        },
        {
          say: r`Statistics are all around us every day: average temperatures, prices, exam results. Now you can look at such numbers critically: when someone says "on average", ask which average they mean. Good luck!`,
          board: [
            { type: 'write', text: 'Next: probability, variance' },
            { type: 'write', text: 'Ask: "Which average?"', color: GREEN },
          ],
        },
      ],
    },
  ],
};
