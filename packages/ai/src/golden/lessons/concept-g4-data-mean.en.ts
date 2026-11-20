import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const round = (x: number) => Math.round(x * 100) / 100;
const rect = (x1: number, y1: number, x2: number, y2: number): A => ({
  type: 'polygon',
  points: [
    [x1, y1],
    [x2, y1],
    [x2, y2],
    [x1, y2],
  ],
});
/**
 * A bar chart: axes from (-7, y0); one bar per value (k grid units per unit of value), its label under it;
 * grey grid lines every `step` units of value up to `top`, with the scale written on the left.
 */
const chart = (
  vals: number[],
  labels: string[],
  k: number,
  step: number,
  top: number,
  y0 = -5,
): A[] => {
  const w = 12 / vals.length;
  return [
    { type: 'line', from: [-6.5, y0], to: [6.5, y0] },
    { type: 'line', from: [-6.5, y0], to: [-6.5, round(y0 + top * k + 0.4)] },
    ...range(1, Math.floor(top / step) + 1).flatMap((j): A[] => [
      {
        type: 'line',
        from: [-6.5, round(y0 + j * step * k)],
        to: [6.5, round(y0 + j * step * k)],
        color: GRAY,
      },
      { type: 'point', at: [-7.9, round(y0 + j * step * k - 0.2)], label: String(j * step) },
    ]),
    ...vals.flatMap((v, i): A[] => {
      const x = -6 + w * i + w * 0.2;
      return [
        rect(round(x), y0, round(x + w * 0.6), round(y0 + v * k)),
        { type: 'point', at: [round(x), y0 - 1], label: labels[i]! },
      ];
    }),
  ];
};
/** a horizontal red line at the level of the mean m on a chart drawn with chart() */
const level = (m: number, k: number, y0 = -5): A => ({
  type: 'line',
  from: [-6.5, round(y0 + m * k)],
  to: [6.5, round(y0 + m * k)],
  color: RED,
});

/** Grade 4. Concept lesson: bar charts and the mean (average) — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s5',
  conceptId: 'g4-data-mean',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Bar Charts and the Mean',
    objectives: [
      'Read information from a table and a bar chart, paying attention to the scale',
      'Explain that the mean (average) is the amount each one gets when everything is “shared out equally”',
      'Work out the mean: the total ÷ how many numbers there are',
      'Check that the mean lies between the smallest and the biggest number',
      'Find an unknown number from the mean and how many numbers there are',
    ],
    prerequisites: ['Adding big numbers', 'Division', 'Reading a table'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: reading a table',
        goal: 'Review reading values from a table and finding their total',
        keyPoints: ['Mon 7, Tue 3, Wed 5, Thu 5', 'Total: 20'],
        exampleIdeas: ['How many books altogether?'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Sharing apples fairly',
        goal: 'Make the children curious about the mean through the idea of sharing equally',
        keyPoints: ['Three friends: 2, 5 and 8 apples', 'Everyone should get the same'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Levelling the bars',
        goal: 'Discover the mean by moving some from a tall bar to a short one until they are level',
        keyPoints: ['3 of the 8 move to the 2: 5, 5, 5', '(2 + 5 + 8) ÷ 3 = 5'],
        exampleIdeas: ['4 and 10 → 7'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Bar charts and the mean',
        goal: 'What a bar chart is and what the mean is',
        keyPoints: ['The height of a bar — the value', 'The mean = total ÷ how many'],
        exampleIdeas: ['3, 5, 7, 9 → 6'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Reading a chart and finding the mean',
        goal: 'Read a chart with a scale, work out the mean and check it',
        keyPoints: [
          'The scale: each line is 2',
          '6, 8, 4, 10, 2 → 30 ÷ 5 = 6',
          'Smallest ≤ mean ≤ biggest',
        ],
        exampleIdeas: ['The mean is 6'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Temperature → marks → a bar chart → average speed → an unknown number',
        keyPoints: [
          '12°, 15°, 18°',
          '5, 4, 3, 5, 3',
          '20, 35, 25, 40',
          '14, 12, 16 km',
          'mean 10: 8, 12, 9, ?',
        ],
        exampleIdeas: ['15°', '4', '30', '14 km', '11'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Not counting a zero, dividing by the wrong number, reading the scale wrongly',
        keyPoints: [
          '4, 0, 8: 12 ÷ 3 = 4, not 12 ÷ 2',
          'The mean stays inside the limits',
          'The scale — how much is each line worth?',
        ],
        exampleIdeas: ['Choose the correct calculation'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: ['Total ÷ how many', 'Check: between the limits'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The table shows how many books our class borrowed from the library:
\begin{center}
\begin{tabular}{|c|c|c|c|c|}
\hline
Day & Mon & Tue & Wed & Thu \\
\hline
Books & $7$ & $3$ & $5$ & $5$ \\
\hline
\end{tabular}
\end{center}
Total: $7 + 3 + 5 + 5 = 20$ books.`,
      steps: [
        {
          say: r`Hello, my friend! Today we're going to be number detectives. First let's remember tables. Our class borrowed books from the library: on Monday — seven, on Tuesday — three, on Wednesday — five, on Thursday — five. A table keeps information neat and tidy.`,
          board: [
            { type: 'write', text: 'Mon 7, Tue 3, Wed 5, Thu 5', color: BLUE },
            rect(-6, -3, 6, -1),
            ...range(1, 4).map(
              (k): A => ({ type: 'line', from: [-6 + 3 * k, -3], to: [-6 + 3 * k, -1] }),
            ),
            ...['Mon 7', 'Tue 3', 'Wed 5', 'Thu 5'].map(
              (t, k): A => ({ type: 'point', at: [-5.2 + 3 * k, -2.2], label: t }),
            ),
          ],
        },
        {
          say: r`We can learn a lot from a table. On which day were the most books borrowed? Monday — seven. The fewest? Tuesday — three. Which days are equal? Wednesday and Thursday.`,
          board: [
            { type: 'write', text: 'The most: Mon (7), the fewest: Tue (3)', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Come on, work it out: how many books were borrowed altogether in the four days?`,
          board: [{ type: 'write', text: r`$7 + 3 + 5 + 5 = \ ?$`, color: RED }],
          check: {
            question: 'How many books were borrowed altogether?',
            choices: ['$20$', '$15$', '$7$', '$4$'],
            answerIndex: 0,
            explanation: r`$7 + 3 + 5 + 5 = 20$. ($15$ — one $5$ was forgotten; $7$ is the day with the most books; $4$ is the number of days.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Three friends have $2$, $5$ and $8$ apples. They want to share the apples so that everyone has the same. How many will each one get?
\end{example}
The number each one gets when everything is shared out equally is the \textbf{mean}.`,
      steps: [
        {
          say: r`Three friends picked apples in the orchard. Ali has two apples, Vali has five, and Said has eight. Ali is sad: “I've got too few!” They agreed to share fairly, so that everyone has the same. How many apples will each one get?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ali 2, Vali 5, Said 8', color: BLUE },
            { type: 'write', text: 'If everyone gets the same — how many each?', color: RED },
            ...chart([2, 5, 8], ['Ali', 'Vali', 'Said'], 0.7, 2, 8),
          ],
        },
        {
          say: r`We need a “fair” number like this everywhere — in sport, at school, in the weather: the average mark, the average temperature, the average speed. Today we'll learn to find it, and to show information as a nice picture — a bar chart.`,
          board: [
            { type: 'write', text: 'Average mark, temperature, speed', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`We give $3$ of Said's $8$ apples to Ali: $2 + 3 = 5$, $\ 8 - 3 = 5$. Now everyone has $5$ — the bars are level.

Another way: we put all the apples together and share them equally: $(2 + 5 + 8) \div 3 = 15 \div 3 = 5$. Both ways give $5$.`,
      steps: [
        {
          say: r`Let's look at the chart: each bar shows one child's apples. Said's bar is tall, and Ali's is short. We take three apples from Said and give them to Ali. Said: eight minus three — five. Ali: two plus three — five. Vali — five. The bars are level: everyone has five!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$8 - 3 = 5$, $\ 2 + 3 = 5$`, color: GREEN },
            ...chart([2, 5, 8], ['Ali', 'Vali', 'Said'], 0.7, 2, 8),
            level(5, 0.7),
          ],
        },
        {
          say: r`We can do it faster too: we put all the apples into one basket — two plus five plus eight, fifteen. We share them equally between three people: fifteen divided by three is five. The same answer! This five is the mean.`,
          board: [
            { type: 'formula', latex: r`(2 + 5 + 8) \div 3 = 15 \div 3 = 5` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now you. Two children have four and ten nuts. If they share them equally, how many will each one get?`,
          board: [{ type: 'write', text: r`$4$ and $10$ — shared equally?`, color: RED }],
          check: {
            question: 'How many will each one get?',
            choices: ['$7$', '$14$', '$6$', '$3$'],
            answerIndex: 0,
            explanation: r`$(4 + 10) \div 2 = 14 \div 2 = 7$; check: if we take $3$ from the $10$ and give them to the $4$, we get $7$ and $7$. ($14$ is the total; $6 = 10 - 4$ is the difference; $3$ is the number of nuts passed over.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
A \textbf{bar chart} is a picture that shows information with bars: the height of each bar shows one value. The \textbf{scale} on the left shows how much each line is worth.
\end{definition}
\begin{definition}
The \textbf{mean} (the average) of several numbers is what we get when we divide their total by how many numbers there are:
\[\text{the mean} = (\text{the total of the numbers}) \div (\text{how many numbers}).\]
\end{definition}
For example: the mean of $3, 5, 7, 9$ is $(3 + 5 + 7 + 9) \div 4 = 24 \div 4 = 6$.`,
      steps: [
        {
          say: r`Now let's say it exactly. A bar chart is a picture that shows information with bars. The height of each bar shows one number. The scale on the left shows how much each line is worth. At one glance you can see which is more and which is less.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The height of a bar — the value', color: BLUE },
            ...chart([7, 3, 5, 5], ['Mon', 'Tue', 'Wed', 'Thu'], 0.7, 1, 8),
          ],
        },
        {
          say: r`The mean, or the average, of several numbers is what we get when we divide their total by how many numbers there are. Two steps: first we add them all up, then we divide by how many numbers there are. For example, three, five, seven, nine: the total is twenty-four, there are four numbers, and twenty-four divided by four is six.`,
          board: [
            { type: 'formula', latex: r`\text{the mean} = \text{total} \div \text{how many}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$(3 + 5 + 7 + 9) \div 4 = 24 \div 4 = 6$`, color: GREEN },
          ],
        },
        {
          say: r`Let's go back to the table of books: twenty books in four days. How many is that on average each day? Twenty divided by four is five. This means: if the same number had been borrowed every day, it would have been five a day. On the chart, the red line is the level of the mean.`,
          board: [
            { type: 'write', text: r`$20 \div 4 = 5$ — on average each day`, color: GREEN },
            ...chart([7, 3, 5, 5], ['Mon', 'Tue', 'Wed', 'Thu'], 0.7, 1, 8),
            level(5, 0.7),
          ],
        },
        {
          say: r`Let's check. What is the mean of the numbers three, five, seven and nine? We worked it out above — now you choose.`,
          board: [{ type: 'write', text: r`$3, 5, 7, 9$: the mean $= \ ?$`, color: RED }],
          check: {
            question: 'The mean is:',
            choices: ['$6$', '$24$', '$4$', '$8$'],
            answerIndex: 0,
            explanation: r`$(3 + 5 + 7 + 9) \div 4 = 24 \div 4 = 6$. ($24$ is only the total; $4$ is how many numbers there are; $8 = 24 \div 3$ — divided by the wrong number.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Reading a chart.} First we look at the scale: on this chart each line is worth $2$. The bars: Mon $6$, Tue $8$, Wed $4$, Thu $10$, Fri $2$.

\textbf{The mean:} $(6 + 8 + 4 + 10 + 2) \div 5 = 30 \div 5 = 6$.

\textbf{Check:} the mean always lies between the smallest and the biggest number: $2 \le 6 \le 10$ ✓.`,
      steps: [
        {
          say: r`Now let's read a chart. First look at the scale: here each line is worth not one, but two! The letters our class got in one week: Monday — six, Tuesday — eight, Wednesday — four, Thursday — ten, Friday — two.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The scale: each line is 2', color: RED },
            ...chart([6, 8, 4, 10, 2], ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], 0.6, 2, 10),
          ],
        },
        {
          say: r`How many letters were there on average each day? We add them: six, eight, four, ten and two — thirty. Five days — thirty divided by five is six. Let's check: six is between the smallest number, two, and the biggest number, ten. The mean never goes outside these limits.`,
          board: [
            {
              type: 'write',
              text: r`$(6 + 8 + 4 + 10 + 2) \div 5 = 30 \div 5 = 6$`,
              color: GREEN,
            },
            { type: 'write', text: r`Check: $2 \le 6 \le 10$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
            ...chart([6, 8, 4, 10, 2], ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], 0.6, 2, 10),
            level(6, 0.6),
          ],
        },
        {
          say: r`Now you. What if the numbers of letters were different: Monday — four, Tuesday — ten, Wednesday — eight, Thursday — two, Friday — six. How many letters were there on average each day?`,
          board: [{ type: 'write', text: r`$4, 10, 8, 2, 6$: the mean $= \ ?$`, color: RED }],
          check: {
            question: 'How many letters were there on average each day?',
            choices: ['$6$', '$30$', '$10$', '$8$'],
            answerIndex: 0,
            explanation: r`$(4 + 10 + 8 + 2 + 6) \div 5 = 30 \div 5 = 6$. The numbers swapped places, but the total and how many there are didn't change. ($30$ is the total; $10$ is the biggest; $8$ is the middle day, Wednesday.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
The temperature on three days: $12^\circ$, $15^\circ$, $18^\circ$. Find the mean temperature.
\end{example}
\begin{solution}
$(12 + 15 + 18) \div 3 = 45 \div 3 = 15^\circ$.
\end{solution}
\begin{example}
Marks: $5, 4, 3, 5, 3$. Find the mean mark.
\end{example}
\begin{solution}
$(5 + 4 + 3 + 5 + 3) \div 5 = 20 \div 5 = 4$.
\end{solution}
\begin{example}
In four days a shop sold $20$, $35$, $25$ and $40$ kg of oranges. How much was sold on average each day?
\end{example}
\begin{solution}
$(20 + 35 + 25 + 40) \div 4 = 120 \div 4 = 30$ kg.
\end{solution}
\begin{example}
A cyclist rode for $3$ hours: $14$ km in the first hour, $12$ km in the second and $16$ km in the third. Find the average speed.
\end{example}
\begin{solution}
$(14 + 12 + 16) \div 3 = 42 \div 3 = 14$ km/h.
\end{solution}
\begin{example}
The mean of four numbers is $10$. Three of them are $8$, $12$ and $9$. Find the fourth one.
\end{example}
\begin{solution}
The total: $10 \times 4 = 40$; $\ 40 - (8 + 12 + 9) = 40 - 29 = 11$.
\end{solution}`,
      steps: [
        {
          say: r`Let's do some examples. The first one: the temperature on three days was twelve, fifteen and eighteen degrees. What is the mean temperature? We add: forty-five. Three days — forty-five divided by three is fifteen degrees. Check: fifteen is between twelve and eighteen.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $(12 + 15 + 18) \div 3 = 45 \div 3 = 15^\circ$`,
              color: GREEN,
            },
            ...chart([12, 15, 18], ['Day 1', 'Day 2', 'Day 3'], 0.3, 3, 18),
            level(15, 0.3),
          ],
        },
        {
          say: r`The second one: Laylo got five marks in one week: five, four, three, five, three. What is her mean mark?`,
          board: [{ type: 'write', text: r`2) $5, 4, 3, 5, 3$: the mean mark?`, color: BLUE }],
          check: {
            question: 'The mean mark is:',
            choices: ['$4$', '$20$', '$5$', '$3$'],
            answerIndex: 0,
            explanation: r`$(5 + 4 + 3 + 5 + 3) \div 5 = 20 \div 5 = 4$. ($20$ is the total; $5$ is the biggest and the most common mark; $3$ is the smallest.)`,
          },
        },
        {
          say: r`The third one: the chart shows the oranges a shop sold in four days. Look at the scale: each line is worth five kilograms. How many kilograms were sold on average each day?`,
          board: [
            { type: 'write', text: '3) The scale: each line is 5 kg', color: BLUE },
            ...chart([20, 35, 25, 40], ['Mon', 'Tue', 'Wed', 'Thu'], 0.15, 5, 40),
          ],
          check: {
            question: 'How many kilograms on average each day?',
            choices: ['$30$ kg', '$120$ kg', '$40$ kg', '$24$ kg'],
            answerIndex: 0,
            explanation: r`From the chart: $20, 35, 25, 40$. $\ (20 + 35 + 25 + 40) \div 4 = 120 \div 4 = 30$ kg. ($120$ is the total; $40$ is the day with the most sold; $24 = 120 \div 5$ — divided by the wrong number.)`,
          },
        },
        {
          say: r`The fourth one: a cyclist rode for three hours. In the first hour she rode fourteen kilometres, in the second twelve, and in the third sixteen. What was her average speed?`,
          board: [
            {
              type: 'write',
              text: r`4) $14$, $12$, $16$ km — the average speed?`,
              color: BLUE,
            },
          ],
          check: {
            question: 'The average speed is:',
            choices: ['$14$ km/h', '$42$ km/h', '$16$ km/h', '$21$ km/h'],
            answerIndex: 0,
            explanation: r`$(14 + 12 + 16) \div 3 = 42 \div 3 = 14$ km/h — the whole distance divided by the time. ($42$ is the whole distance; $16$ is the fastest hour; $21 = 42 \div 2$ — divided by the wrong number.)`,
          },
        },
        {
          say: r`The fifth one is a detective problem. The mean of four numbers is ten. Three of them are known: eight, twelve and nine. What is the fourth number? A hint: you can find the total from the mean.`,
          board: [
            {
              type: 'write',
              text: r`5) the mean is $10$, the numbers: $8, 12, 9, \ ?$`,
              color: BLUE,
            },
            { type: 'write', text: r`The total $= 10 \times 4 = \ ?$` },
          ],
          check: {
            question: 'The fourth number is:',
            choices: ['$11$', '$10$', '$40$', '$29$'],
            answerIndex: 0,
            explanation: r`The total $= 10 \times 4 = 40$; the total of the three is $8 + 12 + 9 = 29$; the fourth is $40 - 29 = 11$. Check: $(8 + 12 + 9 + 11) \div 4 = 40 \div 4 = 10$ ✓.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Not counting a zero. In three days, $4$, $0$ and $8$ letters came: the mean is $(4 + 0 + 8) \div 3 = 4$. “$12 \div 2 = 6$” is \emph{wrong}: zero is the value for one of the days too.
\end{remark}
\begin{remark}[Mistake 2]
Not checking the answer. The mean lies between the smallest and the biggest number, so writing the total ($24$) as the mean is easy to spot.
\end{remark}
\begin{remark}[Mistake 3]
Not reading the scale: each line might be worth $2$ or $5$. First we look at the scale.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first is not counting a zero. In three days, four, zero and eight letters came. The total is twelve. Some people divide by two, because they think zero is “nothing”. No — there are three days! Twelve divided by three is four.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4, 0, 8$: $\ 12 \div 2 = 6$ ✗`, color: RED },
            { type: 'write', text: r`$4, 0, 8$: $\ 12 \div 3 = 4$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
            ...chart([4, 0, 8], ['Day 1', 'Day 2', 'Day 3'], 0.6, 2, 8),
          ],
        },
        {
          say: r`The second mistake is not checking the answer. The mean is always between the smallest and the biggest number. If a mean mark comes out as twenty, the dividing was forgotten! The third mistake is not reading the scale. Each line might be worth one, two or five. Look at the scale first.`,
          board: [
            { type: 'write', text: 'Smallest ≤ mean ≤ biggest', color: GREEN },
            { type: 'write', text: 'Look at the scale first!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`You be the judge. In three days, four, zero and eight letters came. Four pupils worked out the mean in four different ways. Which one is correct?`,
          board: [{ type: 'write', text: r`$4, 0, 8$ — who is right?`, color: RED }],
          check: {
            question: 'Which calculation is correct?',
            choices: [
              r`$(4 + 8) \div 2 = 6$`,
              r`$4 + 0 + 8 = 12$, the mean is $12$`,
              r`$(8 - 4) \div 2 = 2$`,
              r`$(4 + 0 + 8) \div 3 = 4$`,
            ],
            answerIndex: 3,
            explanation: r`Three days — three numbers, including the zero: $(4 + 0 + 8) \div 3 = 4$ ✓. In the first one the zero was left out; in the second the dividing was forgotten ($12 > 8$ — it went outside the limits); the third one isn't a mean, it's half of the difference.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item A bar chart: the height of a bar is the value; first we look at the scale.
\item The mean $=$ the total $\div$ how many numbers (zeros count too).
\item Check: the smallest number $\le$ the mean $\le$ the biggest number.
\item The opposite problem: the total $=$ the mean $\times$ how many.
\end{itemize}
\textbf{Coming next:} in Grade 5 — means with decimals; in Grade 7 — the mode and the median.`,
      steps: [
        {
          say: r`Let's sum up. On a bar chart, the height of a bar shows the value, and we look at the scale first. The mean is the number each one gets when everything is shared out equally: we divide the total by how many numbers there are, and we count the zeros too. Check: the mean lies between the smallest and the biggest number.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`\text{the mean} = \text{total} \div \text{how many}` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Smallest ≤ mean ≤ biggest', color: GREEN },
            { type: 'write', text: 'The scale first, count the zeros too' },
          ],
        },
        {
          say: r`At home, write down how many minutes you read a book every day for a week. At the end of the week, draw a bar chart and work out how many minutes you read on average each day. Well done, you worked brilliantly!`,
          board: [{ type: 'write', text: 'At home: a reading bar chart', color: GRAY }],
        },
      ],
    },
  ],
};
