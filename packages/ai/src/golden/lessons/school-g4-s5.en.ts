import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** A bar of the bar chart: left edge x0, width 2, base y = −4, height h (1 square = 5 pages). */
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
/** The chart axis and scale: 0, 10, 20, 30, 40 pages. */
const scale = () => [
  { type: 'line' as const, from: [-7, -4] as P, to: [-7, 5] as P },
  { type: 'line' as const, from: [-7, -4] as P, to: [6, -4] as P },
  ...[0, 10, 20, 30, 40].map((v, k) => ({
    type: 'point' as const,
    at: [-7, -4 + 2 * k] as P,
    label: String(v),
  })),
];
/** Reading chart: Mon 20, Tue 30, Wed 10, Thu 40 pages. */
const pagesChart = () => [
  ...scale(),
  bar(-6, 4, 'Mon', '20'),
  bar(-3, 6, 'Tue', '30'),
  bar(0, 2, 'Wed', '10'),
  bar(3, 8, 'Thu', '40'),
];

/** Grade 4. Converting units of measurement, bar charts and the average (mean) — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s5',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Measurement and data',
    objectives: [
      'Know how units of length, mass and time are related',
      'Convert from a larger unit to a smaller one by multiplying, and from a smaller to a larger one by dividing',
      'Write a mixed-unit quantity (2 h 15 min) in a single unit in order to compare and add',
      'Read information from a bar chart',
      'Find the average (mean) of a set of numbers and solve the reverse problem',
    ],
    prerequisites: [
      'Units of length, mass and time (Grade 3)',
      'Multiplying and dividing multi-digit numbers',
      'Reading information from a table',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: units',
        goal: 'Refresh units of length, mass and time',
        keyPoints: ['1 m = 100 cm, 1 km = 1000 m', '1 kg = 1000 g, 1 t = 1000 kg', '1 h = 60 min'],
        exampleIdeas: ['1 km = ? m'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'Two real-life questions: who played longer, and how many pages on average',
        keyPoints: [
          'Ali played for 1 h 20 min, Vali for 75 min — who played longer?',
          'Pages read over four days — how many per day on average?',
        ],
        exampleIdeas: ['1 h 20 min and 75 min', '20, 30, 10, 40 pages'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Metres and centimetres: when do we multiply?',
        goal: 'Discover the rule: larger to smaller — multiply; smaller to larger — divide',
        keyPoints: [
          '3 m = 100 + 100 + 100 = 300 cm',
          'How many 100s are in 300 cm — 3 m',
          'Larger → smaller: multiply; smaller → larger: divide',
        ],
        exampleIdeas: ['3 m = 300 cm', '5 kg = 5000 g'],
      },
      {
        id: 'convert',
        kind: 'method',
        title: 'Mixed units',
        goal: 'Write a quantity given in two units in a single unit, and compare',
        keyPoints: [
          '2 h 15 min = 2·60 + 15 = 135 min',
          '240 min = 240 ÷ 60 = 4 h',
          'Convert to the same unit before comparing',
        ],
        exampleIdeas: ['5 kg 300 g = 5300 g', '1 h 20 min = 80 min > 75 min', '3 m 5 cm'],
      },
      {
        id: 'chart',
        kind: 'define',
        title: 'Bar charts',
        goal: 'Reading a chart: the most, the least, the difference, the total',
        keyPoints: [
          'One bar for each day; its height is the number of pages',
          'Read the number off the scale',
          'The most, the least, how many more, the total',
        ],
        exampleIdeas: ['Mon 20, Tue 30, Wed 10, Thu 40', 'total 100'],
      },
      {
        id: 'mean',
        kind: 'define',
        title: 'The average (mean)',
        goal: 'Understand the mean by levelling out the bars, and write its formula',
        keyPoints: [
          'Tall bars "share" with short bars until they are level',
          'Mean = sum ÷ how many numbers',
          'The mean lies between the smallest and the largest number',
        ],
        exampleIdeas: ['100 ÷ 4 = 25', '12, 15, 18 → 15'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'A staircase: converting → adding → mean → reverse problem → mixed',
        keyPoints: [
          '4 t, 3 days',
          '2 m 40 cm + 1 m 85 cm',
          'The average temperature over a week',
          'The mean is 20 — what is the fourth number?',
          'The average of running times (min and s)',
        ],
        exampleIdeas: ['4000 kg, 72 h', '4 m 25 cm', '20°', '22', '1 min 10 s'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and correct them',
        keyPoints: [
          'Counting 100 minutes in an hour',
          'Adding numbers in different units directly',
          'Dividing by the wrong number for the mean, or leaving out a zero',
        ],
        exampleIdeas: ['2 h 30 min ≠ 230 min', '3 m + 40 cm ≠ 43', '6, 9, 0, 5 → 5'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the main rules together',
        keyPoints: [
          'To go from a larger unit to a smaller one we multiply, and from a smaller unit to a larger one we divide; there are 60 minutes in an hour.',
          'Before adding or comparing quantities, we write them in the same unit.',
          'The mean is the sum of all the numbers divided by how many numbers there are; it lies between the smallest and the largest number.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Let us recall the main units.
\begin{itemize}
\item \textbf{Length:} $1$ km $= 1000$ m, $\ 1$ m $= 10$ dm $= 100$ cm, $\ 1$ dm $= 10$ cm, $\ 1$ cm $= 10$ mm.
\item \textbf{Mass:} $1$ t $= 1000$ kg, $\ 1$ kg $= 1000$ g.
\item \textbf{Time:} $1$ day $= 24$ h, $\ 1$ h $= 60$ min, $\ 1$ min $= 60$ s, $\ 1$ week $= 7$ days.
\end{itemize}`,
      steps: [
        {
          say: r`Hello! Today we're working with measurements and data. First let's remember the units. Length: there are one hundred centimetres in a metre and a thousand metres in a kilometre. Mass: a thousand grams in a kilogram. Time: sixty minutes in an hour.`,
          board: [
            { type: 'write', text: 'Units', color: BLUE },
            { type: 'write', text: '1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm' },
            { type: 'write', text: '1 t = 1000 kg, 1 kg = 1000 g' },
            { type: 'write', text: '1 day = 24 h, 1 h = 60 min, 1 min = 60 s' },
          ],
        },
        {
          say: r`Pay attention: time doesn't work in tens or hundreds — it works in sixties. Now a quick question: it's one kilometre from school to your home. How many metres is that?`,
          board: [
            { type: 'write', text: 'Time: we count in 60s!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: 'How many metres are there in $1$ km?',
            choices: ['$1000$ m', '$100$ m', '$10$ m', '$60$ m'],
            answerIndex: 0,
            explanation: r`$1$ km $= 1000$ m.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[playing time]
Ali played on the computer for $1$ hour $20$ minutes, and Vali for $75$ minutes. Who played longer?
\end{example}
\begin{example}[the book]
Madina read $20$ pages on Monday, $30$ pages on Tuesday, $10$ pages on Wednesday and $40$ pages on Thursday. On average, how many pages did she read per day?
\end{example}
To answer the first question we will learn to write quantities \textbf{in the same unit}; for the second, we will learn about \textbf{bar charts} and the \textbf{average (mean)}.`,
      steps: [
        {
          say: r`Here's a question. Ali played on the computer for one hour twenty minutes, and Vali for seventy-five minutes. Who played longer? Seventy-five is a big number, but don't rush!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Ali: 1 h 20 min, Vali: 75 min', color: BLUE },
            { type: 'write', text: 'Who played longer?' },
          ],
        },
        {
          say: r`Second question. Madina read a book for four days: twenty, thirty, ten and forty pages. On average, how many pages did she read per day? Today we'll find the answers to both questions.`,
          board: [
            { type: 'write', text: '2) 20, 30, 10, 40 pages. Average per day?', color: BLUE },
            { type: 'write', text: 'Units, bar charts, the mean', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Take a rope three metres long. Every metre contains $100$ cm, so
\[ 3 \text{ m} = 100 + 100 + 100 = 3\cdot 100 = 300 \text{ cm}. \]
The other way round: how many $100$ cm are there in $300$ cm? $300 \div 100 = 3$, so $300$ cm $= 3$ m.
\begin{rule}
To change from a larger unit to a smaller unit we \textbf{multiply}; to change from a smaller unit to a larger unit we \textbf{divide}.
\end{rule}`,
      steps: [
        {
          say: r`Let's discover something. On the board there's a three-metre rope, and I've split it into metres. Each metre is one hundred centimetres. Altogether: one hundred plus one hundred plus one hundred — three hundred centimetres. In other words, we multiplied three by one hundred!`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-6, 0], to: [6, 0] },
            { type: 'line', from: [-6, -0.4], to: [-6, 0.4] },
            { type: 'line', from: [-2, -0.4], to: [-2, 0.4] },
            { type: 'line', from: [2, -0.4], to: [2, 0.4] },
            { type: 'line', from: [6, -0.4], to: [6, 0.4] },
            { type: 'point', at: [-4, 1], label: '100 cm' },
            { type: 'point', at: [0, 1], label: '100 cm' },
            { type: 'point', at: [4, 1], label: '100 cm' },
            { type: 'write', text: r`$3$ m $= 3\cdot 100 = 300$ cm`, color: GREEN },
          ],
        },
        {
          say: r`The other way round: how many metres is three hundred centimetres? How many hundreds are there in three hundred — three. So we divide. The rule: from a larger unit to a smaller one — multiply; from a smaller one to a larger one — divide. There are more of the small units, so the number gets bigger.`,
          board: [
            { type: 'write', text: r`$300$ cm $= 300 \div 100 = 3$ m` },
            { type: 'write', text: 'Larger → smaller: multiply', color: RED },
            { type: 'write', text: 'Smaller → larger: divide', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now you do one. We bought five kilograms of apples at the market. How many grams is that? Are we going from a larger unit to a smaller one, or the other way round?`,
          board: [{ type: 'write', text: r`$5$ kg $= \ ?$ g`, color: RED }],
          check: {
            question: 'How many grams are there in $5$ kg?',
            choices: ['$5000$ g', '$500$ g', '$50$ g', '$5$ g'],
            answerIndex: 0,
            explanation: r`A kilogram is the larger unit, so we multiply: $5\cdot 1000 = 5000$ g.`,
          },
        },
      ],
    },
    /* 4. convert (method) */
    {
      materialLatex: r`We write a quantity given in two units in a single (smaller) unit:
\[ 2 \text{ h } 15 \text{ min} = 2\cdot 60 + 15 = 135 \text{ min}, \qquad 5 \text{ kg } 300 \text{ g} = 5000 + 300 = 5300 \text{ g}. \]
From smaller to larger: $240$ min $= 240 \div 60 = 4$ h; $\ 250$ cm $= 2$ m $50$ cm.
\begin{rule}
Before comparing or adding quantities, write them \textbf{in the same unit}.
\end{rule}
\begin{example}
Ali played for $1$ h $20$ min $= 60 + 20 = 80$ min. $80 > 75$, so Ali played longer.
\end{example}`,
      steps: [
        {
          say: r`Now mixed units. Two hours fifteen minutes — how many minutes is that? Every hour is sixty minutes: two times sixty is one hundred and twenty, then add fifteen — one hundred and thirty-five minutes.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2 h 15 min = ? min', color: BLUE },
            { type: 'write', text: r`$2\cdot 60 + 15 = 120 + 15 = 135$ min`, color: GREEN },
            { type: 'write', text: '5 kg 300 g = 5000 + 300 = 5300 g', color: GREEN },
            { type: 'write', text: r`$240$ min $= 240 \div 60 = 4$ h` },
          ],
        },
        {
          say: r`Now back to Ali and Vali. Let's change Ali's time into minutes: one hour is sixty minutes, plus twenty — eighty minutes. Eighty is more than seventy-five. So Ali played longer! Before comparing, always write both in the same unit.`,
          board: [
            { type: 'write', text: r`Ali: $60 + 20 = 80$ min, Vali: $75$ min`, color: BLUE },
            { type: 'write', text: r`$80 > 75$ — Ali played longer`, color: GREEN },
            { type: 'write', text: 'Use the same unit first!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Try this one: a table is three metres five centimetres long. How many centimetres is that? Be careful to add the five centimetres correctly.`,
          board: [{ type: 'write', text: '3 m 5 cm = ? cm', color: RED }],
          check: {
            question: 'How many centimetres is $3$ m $5$ cm?',
            choices: ['$305$ cm', '$35$ cm', '$350$ cm', '$3005$ cm'],
            answerIndex: 0,
            explanation: r`$3$ m $= 300$ cm, $\ 300 + 5 = 305$ cm.`,
          },
        },
      ],
    },
    /* 5. chart (define) */
    {
      materialLatex: r`\begin{definition}
A \textbf{bar chart} shows data using bars. Each item (a day, a person) has one bar, and the height of the bar shows its amount. We read the amount from the \textbf{scale} on the left.
\end{definition}
\begin{example}
Madina's chart: Monday $20$, Tuesday $30$, Wednesday $10$, Thursday $40$ pages.
\begin{itemize}
\item the most — Thursday ($40$ pages), the least — Wednesday ($10$ pages);
\item on Thursday she read $40 - 10 = 30$ pages more than on Wednesday;
\item total: $20 + 30 + 10 + 40 = 100$ pages.
\end{itemize}
\end{example}`,
      steps: [
        {
          say: r`Now let's turn data into a picture. I've drawn four bars for Madina's four days. Look at the scale on the left: each square is five pages. The taller the bar, the more she read that day.`,
          board: [{ type: 'newPage' }, ...pagesChart()],
        },
        {
          say: r`Let's read the chart. The tallest bar is Thursday, forty pages. The shortest bar is Wednesday, ten pages. How many more pages on Thursday than on Wednesday? Forty minus ten — thirty pages. If we add them all up — one hundred pages.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Most: Thu — 40, least: Wed — 10', color: BLUE },
            { type: 'write', text: r`Difference: $40 - 10 = 30$ pages` },
            { type: 'write', text: r`Total: $20 + 30 + 10 + 40 = 100$ pages`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you read the chart. How many more pages were read on Tuesday than on Monday? Find the values of the two bars and subtract.`,
          board: [],
          check: {
            question:
              'How many more pages were read on Tuesday ($30$ pages) than on Monday ($20$ pages)?',
            choices: ['$10$', '$50$', '$20$', '$30$'],
            answerIndex: 0,
            explanation: r`$30 - 20 = 10$ pages.`,
          },
        },
      ],
    },
    /* 6. mean (define) */
    {
      materialLatex: r`\begin{definition}
The \textbf{average} (\textbf{mean}) of several numbers is their sum divided by how many numbers there are:
\[ \text{mean} = (a_1 + a_2 + \dots + a_n) \div n. \]
\end{definition}
\begin{example}
On average Madina read $(20 + 30 + 10 + 40) \div 4 = 100 \div 4 = 25$ pages per day.
\end{example}
On the chart we can imagine this as "levelling out": if we take the extra from the tall bars and give it to the short bars, all the bars become the same height — $25$.
\begin{remark}
The mean always lies between the smallest and the largest number.
\end{remark}`,
      steps: [
        {
          say: r`Now let's see what an average is. Imagine the tall bars "share" with the short ones. Thursday gives fifteen pages to Wednesday, and Tuesday gives five pages to Monday. Look, all the bars are now twenty-five — the red line!`,
          board: [
            { type: 'newPage' },
            ...pagesChart(),
            { type: 'line', from: [-7, 1], to: [6, 1], color: RED },
            { type: 'point', at: [6.5, 1], label: '25' },
          ],
        },
        {
          say: r`We get the same by calculating: add up all the pages — one hundred, and divide by the number of days — four. One hundred divided by four is twenty-five. That's the mean: the sum divided by how many numbers there are.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\text{mean} = \text{sum} \div \text{count}` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$(20 + 30 + 10 + 40) \div 4 = 100 \div 4 = 25$`,
              color: GREEN,
            },
            { type: 'write', text: 'The mean is between 10 and 40 ✓' },
          ],
        },
        {
          say: r`Now you work it out. Over three days, twelve, fifteen and eighteen trees were planted. On average, how many trees were planted per day?`,
          board: [{ type: 'write', text: '12, 15, 18 — the mean?', color: RED }],
          check: {
            question: r`What is the mean of $12$, $15$ and $18$?`,
            choices: ['$15$', '$45$', '$14$', '$22$'],
            answerIndex: 0,
            explanation: r`The sum is $12 + 15 + 18 = 45$, and there are $3$ numbers: $45 \div 3 = 15$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
How many kg are there in $4$ t? How many hours are there in $3$ days?
\end{example}
\begin{solution}
$4\cdot 1000 = 4000$ kg; $\ 3\cdot 24 = 72$ h.
\end{solution}
\begin{example}
Two ribbons are $2$ m $40$ cm and $1$ m $85$ cm long. How long are they together?
\end{example}
\begin{solution}
$240 + 185 = 425$ cm $= 4$ m $25$ cm.
\end{solution}
\begin{example}
The air temperature over five days was $18^\circ$, $21^\circ$, $24^\circ$, $17^\circ$, $20^\circ$. What was the average temperature?
\end{example}
\begin{solution}
$(18 + 21 + 24 + 17 + 20) \div 5 = 100 \div 5 = 20^\circ$.
\end{solution}
\begin{example}[reverse problem]
The mean of four numbers is $20$. Three of them are $18$, $25$ and $15$. Find the fourth number.
\end{example}
\begin{solution}
Sum: $4\cdot 20 = 80$. Sum of the known numbers: $18 + 25 + 15 = 58$. The fourth: $80 - 58 = 22$.
\end{solution}
\begin{example}[harder]
Aziz ran $100$ m three times: $1$ min $10$ s, $1$ min $20$ s and $1$ min. Find his average time.
\end{example}
\begin{solution}
Change to seconds: $70$ s, $80$ s, $60$ s. Mean: $(70 + 80 + 60) \div 3 = 210 \div 3 = 70$ s $= 1$ min $10$ s.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. The first is easy: how many kilograms are there in four tonnes? From a larger unit to a smaller one — multiply: four thousand kilograms. How many hours are there in three days? Three times twenty-four — seventy-two hours.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $4$ t $= 4\cdot 1000 = 4000$ kg`, color: GREEN },
            { type: 'write', text: r`$\ \ \ 3$ days $= 3\cdot 24 = 72$ h`, color: GREEN },
          ],
        },
        {
          say: r`The second: we add ribbons of two metres forty centimetres and one metre eighty-five centimetres. First change them to centimetres: two hundred and forty and one hundred and eighty-five. The sum is four hundred and twenty-five centimetres, that is, four metres twenty-five centimetres.`,
          board: [
            { type: 'write', text: '2) 2 m 40 cm + 1 m 85 cm', color: BLUE },
            { type: 'write', text: r`$240 + 185 = 425$ cm` },
            { type: 'write', text: '425 cm = 4 m 25 cm', color: GREEN },
          ],
        },
        {
          say: r`The third: the air temperature over five days. Add them all — one hundred; there are five days. One hundred divided by five is twenty degrees. Look, twenty is between the coldest, seventeen, and the warmest, twenty-four.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $18^\circ, 21^\circ, 24^\circ, 17^\circ, 20^\circ$`,
              color: BLUE,
            },
            { type: 'write', text: r`$18 + 21 + 24 + 17 + 20 = 100$` },
            { type: 'write', text: r`$100 \div 5 = 20^\circ$`, color: GREEN },
          ],
          check: {
            question: r`Over three days, $8$, $11$ and $14$ birds were counted. On average, how many birds per day?`,
            choices: ['$11$', '$33$', '$10$', '$12$'],
            answerIndex: 0,
            explanation: r`$(8 + 11 + 14) \div 3 = 33 \div 3 = 11$.`,
          },
        },
        {
          say: r`The fourth is a reverse problem. The mean of four numbers is twenty. So their sum is four times twenty — eighty. Three numbers are known: eighteen, twenty-five and fifteen, fifty-eight altogether. The fourth: eighty minus fifty-eight — twenty-two.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) Mean 20, numbers: 18, 25, 15, ?', color: BLUE },
            { type: 'write', text: r`Sum: $4\cdot 20 = 80$` },
            { type: 'write', text: r`$18 + 25 + 15 = 58$` },
            { type: 'write', text: r`$80 - 58 = 22$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And the hardest one. Aziz ran one hundred metres three times: one minute ten seconds, one minute twenty seconds and one minute. First change everything to seconds: seventy, eighty, sixty. The mean: two hundred and ten divided by three — seventy seconds, that is, one minute ten seconds.`,
          board: [
            { type: 'write', text: '5) 1 min 10 s, 1 min 20 s, 1 min', color: BLUE },
            { type: 'write', text: '70 s, 80 s, 60 s' },
            { type: 'write', text: r`$(70 + 80 + 60) \div 3 = 210 \div 3 = 70$ s` },
            { type: 'write', text: '70 s = 1 min 10 s', color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`The mean of three numbers is $30$. Two of them are $25$ and $40$. What is the third?`,
            choices: ['$25$', '$30$', '$65$', '$90$'],
            answerIndex: 0,
            explanation: r`Sum $3\cdot 30 = 90$; $\ 90 - 25 - 40 = 25$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Counting $100$ minutes in an hour: $2$ h $30$ min $= 230$ min is \emph{wrong}. Correct: $2\cdot 60 + 30 = 150$ min.
\end{remark}
\begin{remark}[mistake 2]
Adding numbers in different units: $3$ m $+ 40$ cm $= 43$ is \emph{wrong}. First use the same unit: $300 + 40 = 340$ cm.
\end{remark}
\begin{remark}[mistake 3]
Dividing by the wrong number for the mean, or leaving out $0$. The mean of $6$, $9$, $0$, $5$ is $20 \div 4 = 5$, because there are four numbers ($0$ is a number too!).
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: writing two hours thirty minutes as two hundred and thirty minutes. People who do this think there are a hundred minutes in an hour. No — sixty! Two times sixty plus thirty — one hundred and fifty.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2 h 30 min = 230 min ✗', color: RED },
            { type: 'write', text: r`$2\cdot 60 + 30 = 150$ min ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake: writing three metres plus forty centimetres as forty-three. Forty-three what — metres or centimetres? First write them in the same unit: three hundred and forty centimetres. The third mistake: counting the numbers wrongly when finding the mean.`,
          board: [
            { type: 'write', text: '3 m + 40 cm = 43 ✗', color: RED },
            { type: 'write', text: r`$300 + 40 = 340$ cm ✓`, color: GREEN },
            { type: 'write', text: 'Mean: count ALL the numbers!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check. Over four days Bobur solved six, nine, zero and five problems. On the third day he was ill. On average, how many problems did he solve per day? Don't forget the zero!`,
          board: [{ type: 'write', text: '6, 9, 0, 5 — the mean?', color: RED }],
          check: {
            question: r`What is the mean of $6$, $9$, $0$, $5$?`,
            choices: ['$5$', r`$6\frac{2}{3}$`, '$20$', '$4$'],
            answerIndex: 0,
            explanation: r`The sum is $6 + 9 + 0 + 5 = 20$, and there are four numbers ($0$ counts too): $20 \div 4 = 5$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item From a larger unit to a smaller one — multiply; from a smaller one to a larger one — divide.
\item $1$ h $= 60$ min, $1$ min $= 60$ s, $1$ day $= 24$ h (not 100!).
\item Before comparing or adding, write quantities in the same unit.
\item On a bar chart the height of a bar is the amount; we read it from the scale.
\item Mean $=$ sum $\div$ how many numbers; sum $=$ mean $\cdot$ how many numbers.
\end{itemize}
\textbf{Coming up next:} decimals, pie charts and the arithmetic mean (Grade 5).`,
      steps: [
        {
          say: r`Let's sum up. To go from a larger unit to a smaller one we multiply; from a smaller one to a larger one, we divide. Remember that time works in sixties. Before comparing, always write quantities in the same unit.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'Larger → smaller: multiply; reverse: divide' },
            { type: 'write', text: '1 h = 60 min (not 100!)', color: RED },
          ],
        },
        {
          say: r`On a bar chart, the height of a bar shows the amount. The mean is the sum divided by how many numbers there are, and it lies between the smallest and the largest number. Now go and do your homework — good luck!`,
          board: [
            { type: 'formula', latex: r`\text{mean} = \text{sum} \div \text{count}` },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
