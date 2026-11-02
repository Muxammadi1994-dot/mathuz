import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const rect = (x: number, y: number, w: number, h: number) => ({
  type: 'polygon' as const,
  points: [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ] as P[],
});
/** Bar chart: vertical axis with labels every `scale`, bars of given heights (in squares) from y = -6. */
const chart = (bars: { name: string; h: number }[], scale: number, maxH: number) => [
  { type: 'line' as const, from: [-6.5, -6] as P, to: [7.5, -6] as P },
  { type: 'line' as const, from: [-6.5, -6] as P, to: [-6.5, -6 + maxH + 0.5] as P },
  ...Array.from({ length: maxH + 1 }, (_, k) => ({
    type: 'point' as const,
    at: [-7.3, -6 + k] as P,
    label: String(k * scale),
  })),
  ...bars.flatMap((b, i) => [
    rect(-5.5 + i * 3.2, -6, 2, b.h),
    { type: 'point' as const, at: [-4.5 + i * 3.2, -6.8] as P, label: b.name },
  ]),
];
const FRUITS = [
  { name: 'apple', h: 6 },
  { name: 'banana', h: 4 },
  { name: 'grapes', h: 7 },
  { name: 'pear', h: 3 },
];

/** Grade 3. Price, quantity and cost problems; tables and bar charts — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s5',
  locale: 'en',
  grade: 3,
  plan: {
    title: 'Word problems and data',
    objectives: [
      'Uses the words price, quantity and cost correctly',
      'Uses cost = price × quantity, and finds the price or quantity by dividing',
      'Calculates the cost of several purchases and the change',
      'Finds a number in a table, compares values and calculates the total',
      'Reads a bar chart using its scale',
    ],
    prerequisites: [
      'The times tables',
      'Multiplying and dividing whole hundreds',
      'Adding and subtracting up to 1000',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: calculating with hundreds',
        goal: 'Refresh multiplying and dividing whole hundreds',
        keyPoints: [
          '8 × 4 = 32, so 800 × 4 = 32 hundreds = 3200',
          '4500 ÷ 5 = 45 hundreds ÷ 5 = 9 hundreds = 900',
        ],
        exampleIdeas: ['800 × 4 = 3200', '4500 ÷ 5 = 900'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'At the shop',
        goal: 'A situation where price, cost and change are needed',
        keyPoints: [
          'An exercise book costs 800 sum, we buy 4',
          'We give the shop assistant 5000 sum',
          'How much do we pay and how much change do we get?',
        ],
        exampleIdeas: ['800 × 4 = 3200', '5000 − 3200 = 1800'],
      },
      {
        id: 'price',
        kind: 'define',
        title: 'Price, quantity, cost',
        goal: 'Introduce the three quantities and how they are connected',
        keyPoints: [
          'Price — the money for one item',
          'Quantity — how many items are bought',
          'Cost — the money paid for all of them',
          'Cost = price × quantity; price = cost ÷ quantity; quantity = cost ÷ price',
        ],
        exampleIdeas: ['800 × 4 = 3200', '3200 ÷ 4 = 800', '3200 ÷ 800 = 4'],
      },
      {
        id: 'price-examples',
        kind: 'example',
        title: 'Shopping problems',
        goal: 'A staircase: cost → price → quantity → two purchases and change',
        keyPoints: [
          'Finding the cost — multiply',
          'Finding the price — divide the cost by the quantity',
          'Finding the quantity — divide the cost by the price',
          'Two purchases: the cost of each, then the total and the change',
        ],
        exampleIdeas: [
          '600 × 5 = 3000',
          '4500 ÷ 5 = 900',
          '6000 ÷ 1500 = 4',
          '2100 + 2400 = 4500, 5000 − 4500 = 500',
        ],
      },
      {
        id: 'tables',
        kind: 'define',
        title: 'Tables',
        goal: 'Reading information from a table: finding, comparing, totalling',
        keyPoints: [
          'In a table the names are at the top and the numbers below',
          'Find the greatest and the smallest value',
          '"How many more" — subtract, "altogether" — add',
        ],
        exampleIdeas: [
          'Mon 12, Tue 15, Wed 9, Thu 18, Fri 6',
          '18 − 9 = 9',
          '12 + 15 + 9 + 18 + 6 = 60',
        ],
      },
      {
        id: 'charts',
        kind: 'method',
        title: 'Bar charts and scale',
        goal: 'Read a chart by multiplying the number of squares by the scale',
        keyPoints: [
          'Each number is shown by the height of a bar',
          'Scale: 1 square = 5 pupils',
          '6 squares — 6 × 5 = 30 pupils',
        ],
        exampleIdeas: ['apple 30, banana 20, grapes 35, pear 15', '35 − 15 = 20'],
      },
      {
        id: 'data-examples',
        kind: 'example',
        title: 'Problems with data',
        goal: 'Find a missing number in a table and solve a price problem using a table',
        keyPoints: [
          'If the total is known, the missing number is found by subtraction',
          'Take the quantity from the table and calculate the cost',
        ],
        exampleIdeas: ['120 − (45 + 38) = 37', '(4 + 6) × 900 = 9000'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Watch out: common mistakes',
        goal: 'Fix mistakes of mixing up price and cost, and forgetting the scale',
        keyPoints: [
          'Multiplying when finding the price: 3200 × 4',
          'Writing the number of squares on a chart as the answer: 7 instead of 35',
        ],
        exampleIdeas: ['12800 ✗ → 800 ✓', '7 ✗ → 35 ✓'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring together what was learned in the lesson',
        keyPoints: [
          'Cost equals price times quantity, and the price or quantity is found by dividing the cost; change is the money given minus the cost.',
          'We find the number we need in a table: "how many more" — subtract, "altogether" — add; if the total is known, we find a missing number by subtraction.',
          'On a bar chart we multiply the number of squares by the scale — only then do we get the real number.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`From the times table: $8\times 4=32$. If we multiply $8$ \textbf{hundreds} by $4$, we get $32$ hundreds:
\[ 800\times 4 = 3200. \]
Division works the same way: $45$ hundreds $\div 5=9$ hundreds, that is
\[ 4500\div 5=900. \]
Numbers like these come up a lot in money problems.`,
      steps: [
        {
          say: r`Hello! Today we're going to the shop, but first let's get our calculations ready. Eight times four is thirty-two. So if we multiply eight hundred by four, we get thirty-two hundreds, that is three thousand two hundred. Division works the same way: forty-five hundred divided by five is nine hundred.`,
          board: [
            { type: 'write', text: 'Remember: hundreds', color: BLUE },
            { type: 'write', text: r`$8 \times 4 = 32$` },
            { type: 'write', text: r`$800 \times 4 = 3200$ (32 hundreds)`, color: GREEN },
            {
              type: 'write',
              text: r`$4500 \div 5 = 900$ (45 hundreds ÷ 5 = 9 hundreds)`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Come on, work this out yourself: what is six hundred times five? First remember six times five, then say it in hundreds.`,
          board: [{ type: 'write', text: r`$600 \times 5 = \ ?$`, color: RED }],
          check: {
            question: r`What is $600 \times 5$?`,
            choices: ['$3000$', '$300$', '$605$', '$30000$'],
            answerIndex: 0,
            explanation: r`$6\times 5=30$, so $6$ hundreds $\times 5=30$ hundreds $=3000$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[at the shop]
One exercise book costs $800$ sum. Aziza bought $4$ exercise books and gave the shop assistant $5000$ sum. How much does she have to pay, and how much change will she get?
\end{example}
There are three important ideas in this problem: the money for one exercise book, how many books were bought, and the money paid for all of them. Today we call them \textbf{price}, \textbf{quantity} and \textbf{cost}.`,
      steps: [
        {
          say: r`Aziza went to the shop. One exercise book costs eight hundred sum. She bought four exercise books and gave the shop assistant five thousand sum. How much does she pay for all of them? And how much change will the shop assistant give her?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'At the shop', color: BLUE },
            { type: 'write', text: '1 exercise book — 800 sum, 4 books' },
            { type: 'write', text: 'Gave: 5000 sum' },
            { type: 'write', text: 'Pay? Change?', color: RED },
            rect(-7, -4, 2.5, 3),
            rect(-3.5, -4, 2.5, 3),
            rect(0, -4, 2.5, 3),
            rect(3.5, -4, 2.5, 3),
            { type: 'point', at: [-5.75, -2.5], label: '800' },
            { type: 'point', at: [-2.25, -2.5], label: '800' },
            { type: 'point', at: [1.25, -2.5], label: '800' },
            { type: 'point', at: [4.75, -2.5], label: '800' },
          ],
        },
        {
          say: r`We need calculations like these every day: at the bazaar, at the shop, in the canteen. If we can calculate correctly, nobody can cheat us! To do that, we need to know three words well — price, quantity and cost. Today we'll learn them, and also how to read information from a table.`,
          board: [
            { type: 'write', text: 'Price, quantity, cost', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. price (define) */
    {
      materialLatex: r`\begin{definition}
The \textbf{price} is the money for one item. The \textbf{quantity} is how many items are bought. The \textbf{cost} is the money paid for all of them.
\end{definition}
\begin{rule}
\[ \text{cost} = \text{price}\times\text{quantity}, \]
\[ \text{price} = \text{cost}\div\text{quantity}, \qquad \text{quantity} = \text{cost}\div\text{price}. \]
\end{rule}
\begin{solution}[at the shop]
Cost: $800\times 4=3200$ sum. Change — subtract the cost from the money given: $5000-3200=1800$ sum.
\end{solution}`,
      steps: [
        {
          say: r`The price is the money for one item — here it's eight hundred sum. The quantity is how many items were bought — here, four. The cost is the money paid for all of them. Each of the four exercise books costs eight hundred, so the cost is eight hundred times four, three thousand two hundred sum.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Price — for 1 item: 800 sum', color: BLUE },
            { type: 'write', text: 'Quantity — how many: 4', color: BLUE },
            { type: 'write', text: 'Cost — for all of them: ? sum', color: BLUE },
            { type: 'formula', latex: r`\text{cost} = \text{price} \times \text{quantity}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$800 \times 4 = 3200$ sum`, color: GREEN },
          ],
        },
        {
          say: r`Finding the change is easy: we subtract the cost from the money given. Five thousand minus three thousand two hundred is one thousand eight hundred sum. The formula gives us two more rules: to find the price, divide the cost by the quantity; to find the quantity, divide the cost by the price.`,
          board: [
            { type: 'write', text: r`Change: $5000 - 3200 = 1800$ sum`, color: GREEN },
            { type: 'formula', latex: r`\text{price} = \text{cost} \div \text{quantity}` },
            { type: 'formula', latex: r`\text{quantity} = \text{cost} \div \text{price}` },
            { type: 'write', text: r`$3200 \div 4 = 800$, $\ 3200 \div 800 = 4$` },
          ],
        },
        {
          say: r`Let's check. "Four thousand five hundred sum was paid for five pens." Here, is four thousand five hundred the price, the quantity or the cost? What do we call the money paid for all of them?`,
          board: [{ type: 'write', text: '4500 sum was paid for 5 pens', color: RED }],
          check: {
            question: '"4500 sum was paid for 5 pens." What is 4500 sum?',
            choices: ['The cost', 'The price', 'The quantity'],
            answerIndex: 0,
            explanation: r`The money paid for all of them is the cost. The price is the money for one pen: $4500\div 5=900$ sum; the quantity is $5$.`,
          },
        },
      ],
    },
    /* 4. price examples */
    {
      materialLatex: r`\begin{example}
One ice cream costs $600$ sum. How much do $5$ ice creams cost?
\end{example}
\begin{solution}
Cost $=$ price $\times$ quantity: $600\times 5=3000$ sum.
\end{solution}
\begin{example}
$5$ pens cost $4500$ sum. How much does one pen cost?
\end{example}
\begin{solution}
Price $=$ cost $\div$ quantity: $4500\div 5=900$ sum. Check: $900\times 5=4500$ ✓.
\end{solution}
\begin{example}
One book costs $1500$ sum. How many books can be bought for $6000$ sum?
\end{example}
\begin{solution}
Quantity $=$ cost $\div$ price. $1500\times 4=6000$, so $6000\div 1500=4$ books.
\end{solution}
\begin{example}[two purchases]
Jasur bought $3$ exercise books at $700$ sum each and $2$ pens at $1200$ sum each. He paid with $5000$ sum. How much change does he get?
\end{example}
\begin{solution}
$1)$ $700\times 3=2100$ (sum) — exercise books. $2)$ $1200\times 2=2400$ (sum) — pens. $3)$ $2100+2400=4500$ (sum) — total. $4)$ $5000-4500=500$ (sum). Answer: $500$ sum change.
\end{solution}`,
      steps: [
        {
          say: r`Now some problems — from easy to hard. The first one: one ice cream costs six hundred sum, how much do five ice creams cost? We know the price and the quantity, so we find the cost — we multiply: six hundred times five, three thousand sum.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Price 600 sum, quantity 5', color: BLUE },
            { type: 'write', text: r`Cost $= 600 \times 5 = 3000$ sum`, color: GREEN },
          ],
        },
        {
          say: r`The second one: five pens cost four thousand five hundred sum. How much is one? Now we know the cost and the quantity, so we find the price — we divide: four thousand five hundred divided by five is nine hundred sum. Let's check by multiplying: nine hundred times five is four thousand five hundred.`,
          board: [
            { type: 'write', text: '2) Cost 4500 sum, quantity 5', color: BLUE },
            { type: 'write', text: r`Price $= 4500 \div 5 = 900$ sum`, color: GREEN },
            { type: 'write', text: r`Check: $900 \times 5 = 4500$ ✓` },
          ],
        },
        {
          say: r`The third one: one book costs one thousand five hundred sum. How many books can we buy for six thousand sum? We find the quantity: divide the cost by the price. How many lots of one thousand five hundred make six thousand? Three thousand, four thousand five hundred, six thousand — four times!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) Price 1500 sum, cost 6000 sum', color: BLUE },
            { type: 'write', text: r`$1500 \times 4 = 6000$` },
            { type: 'write', text: r`Quantity $= 6000 \div 1500 = 4$`, color: GREEN },
          ],
          check: {
            question: 'One pencil costs 400 sum. How many pencils can be bought for 2800 sum?',
            choices: ['$7$', '$6$', '$8$', '$1120$'],
            answerIndex: 0,
            explanation: r`Quantity $=$ cost $\div$ price: $28$ hundreds $\div 4$ hundreds $=7$. Check: $400\times 7=2800$ ✓.`,
          },
        },
        {
          say: r`The fourth one is the hardest. Jasur bought three exercise books at seven hundred sum each and two pens at one thousand two hundred sum each, and paid with five thousand sum. First we find the cost of each purchase, then the total, and finally the change. Four steps — but each one is easy!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) 3 books × 700, 2 pens × 1200', color: BLUE },
            { type: 'write', text: r`1) $700 \times 3 = 2100$ (sum)` },
            { type: 'write', text: r`2) $1200 \times 2 = 2400$ (sum)` },
            { type: 'write', text: r`3) $2100 + 2400 = 4500$ (sum)` },
            { type: 'write', text: r`4) $5000 - 4500 = 500$ (sum)` },
            { type: 'write', text: 'Answer: 500 sum change.', color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question:
              'Bread costs 3000 sum and milk costs 4000 sum. 2 loaves of bread and 1 milk were bought with 10000 sum. How much change?',
            choices: ['$0$ sum', '$3000$ sum', '$7000$ sum'],
            answerIndex: 0,
            explanation: r`$3000\times 2=6000$, $6000+4000=10000$, change: $10000-10000=0$ sum — the money was exactly enough.`,
          },
        },
      ],
    },
    /* 5. tables (define) */
    {
      materialLatex: r`\begin{definition}
A \textbf{table} arranges information in rows and columns: the names are at the top and the numbers below.
\end{definition}
\begin{example}[library]
Books borrowed from the library during one week:
\[ \begin{array}{|c|c|c|c|c|c|} \hline \text{Day} & \text{Mon} & \text{Tue} & \text{Wed} & \text{Thu} & \text{Fri} \\ \hline \text{Books} & 12 & 15 & 9 & 18 & 6 \\ \hline \end{array} \]
\end{example}
\begin{rule}[working with a table]
\begin{itemize}
\item find the cell you need: Tuesday — $15$ books;
\item the most — Thursday ($18$), the fewest — Friday ($6$);
\item "how many more" — subtract: $18-9=9$;
\item "altogether" — add them all: $12+15+9+18+6=60$.
\end{itemize}
\end{rule}`,
      steps: [
        {
          say: r`Now the second part of the lesson — data. The librarian wrote in a table how many books were borrowed during one week. The top row shows the days of the week, the bottom row shows the number of books. How many books were borrowed on Tuesday? We find the column: fifteen.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Table: books borrowed', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{|c|c|c|c|c|c|} \hline \text{Day} & \text{Mon} & \text{Tue} & \text{Wed} & \text{Thu} & \text{Fri} \\ \hline \text{Books} & 12 & 15 & 9 & 18 & 6 \\ \hline \end{array}`,
            },
            { type: 'write', text: 'Tuesday: 15 books' },
          ],
        },
        {
          say: r`Now let's compare. The most books were borrowed on Thursday — eighteen, and the fewest on Friday — six. How many more on Thursday than on Wednesday? We subtract: eighteen minus nine is nine. How many altogether in the week? We add them all: sixty.`,
          board: [
            { type: 'write', text: 'Most: Thu (18), fewest: Fri (6)', color: GREEN },
            { type: 'write', text: r`Thu − Wed: $18 - 9 = 9$ more` },
            { type: 'write', text: r`Altogether: $12 + 15 + 9 + 18 + 6 = 60$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you look at the table. How many more books were borrowed on Monday than on Friday? First find both numbers, then think about which operation you need.`,
          board: [{ type: 'write', text: 'Mon compared with Fri: how many more?', color: RED }],
          check: {
            question:
              'Table: Mon 12, Tue 15, Wed 9, Thu 18, Fri 6. How many more books were borrowed on Monday than on Friday?',
            choices: ['$6$', '$18$', '$2$'],
            answerIndex: 0,
            explanation: r`"How many more" — subtract: $12-6=6$ books.`,
          },
        },
      ],
    },
    /* 6. charts (method) */
    {
      materialLatex: r`\begin{definition}
In a \textbf{bar chart}, each number is shown by the height of a bar. The \textbf{scale} of the chart tells us what one square stands for.
\end{definition}
\begin{example}[favourite fruit]
Scale: $1$ square $=5$ pupils. Bars: apple — $6$ squares, banana — $4$, grapes — $7$, pear — $3$.
\end{example}
\begin{solution}
Multiply the number of squares by the scale: apple $6\times 5=30$, banana $4\times 5=20$, grapes $7\times 5=35$, pear $3\times 5=15$ pupils. $35-15=20$ more pupils like grapes than pears.
\end{solution}`,
      steps: [
        {
          say: r`Information can also be shown with a picture — this is a bar chart. Pupils were asked about their favourite fruit. A bar was drawn for each fruit: the taller the bar, the more children like that fruit. The tallest bar is grapes!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Favourite fruit', color: BLUE },
            { type: 'write', text: '1 square = 5 pupils', color: RED },
            ...chart(FRUITS, 5, 7),
          ],
        },
        {
          say: r`Careful: look at the numbers on the left — they go up in fives. So one square means five pupils. The apple bar is six squares, so six times five — thirty pupils. Banana — four times five, twenty. Grapes — thirty-five, pear — fifteen.`,
          board: [
            { type: 'write', text: r`Apple: $6 \times 5 = 30$` },
            { type: 'write', text: r`Banana: $4 \times 5 = 20$` },
            { type: 'write', text: r`Grapes: $7 \times 5 = 35$` },
            { type: 'write', text: r`Pear: $3 \times 5 = 15$` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now you: how many more pupils like grapes than pears? First turn each bar into pupils, then compare.`,
          board: [
            { type: 'write', text: 'Grapes compared with pears: how many more?', color: RED },
          ],
          check: {
            question:
              '1 square = 5 pupils. Grapes — 7 squares, pear — 3 squares. How many more pupils like grapes?',
            choices: ['$20$', '$4$', '$50$'],
            answerIndex: 0,
            explanation: r`Grapes: $7\times 5=35$, pear: $3\times 5=15$. Difference: $35-15=20$. Or: a difference of $4$ squares $\times 5=20$.`,
          },
        },
      ],
    },
    /* 7. data examples */
    {
      materialLatex: r`\begin{example}[missing number]
Three classes collected $120$ kg of waste paper altogether:
\[ \begin{array}{|c|c|c|c|c|} \hline \text{Class} & 3A & 3B & 3C & \text{Total} \\ \hline \text{kg} & 45 & 38 & ? & 120 \\ \hline \end{array} \]
How many kilograms did class 3C collect?
\end{example}
\begin{solution}
$1)$ $45+38=83$ (kg) — 3A and 3B. $2)$ $120-83=37$ (kg). Answer: $37$ kg. Check: $45+38+37=120$ ✓.
\end{solution}
\begin{example}[table and price]
A shop sells pens at $900$ sum each. Pens sold: Monday — $4$, Tuesday — $6$. How much money did the shop take in two days?
\end{example}
\begin{solution}
$1)$ $4+6=10$ pens altogether. $2)$ $900\times 10=9000$ (sum). Answer: $9000$ sum.
\end{solution}`,
      steps: [
        {
          say: r`Now some problems with data. Three classes collected one hundred and twenty kilograms of waste paper altogether. The number for class 3C is missing from the table. If the total is known, we find the missing number by subtraction: first add the known ones — eighty-three, then subtract from one hundred and twenty — thirty-seven.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) The missing number', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{|c|c|c|c|c|} \hline \text{Class} & 3A & 3B & 3C & \text{Total} \\ \hline \text{kg} & 45 & 38 & ? & 120 \\ \hline \end{array}`,
            },
            { type: 'write', text: r`1) $45 + 38 = 83$ (kg)` },
            { type: 'write', text: r`2) $120 - 83 = 37$ (kg)`, color: GREEN },
            { type: 'write', text: r`Check: $45 + 38 + 37 = 120$ ✓` },
          ],
        },
        {
          say: r`The second one combines a table and a price. A pen costs nine hundred sum; four were sold on Monday and six on Tuesday. First we find the quantity: four plus six — ten pens. Then the cost: nine hundred times ten — nine thousand sum.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2) Pen 900 sum: Mon 4, Tue 6', color: BLUE },
            { type: 'write', text: r`1) $4 + 6 = 10$ pens` },
            { type: 'write', text: r`2) $900 \times 10 = 9000$ (sum)` },
            { type: 'write', text: 'Answer: 9000 sum.', color: GREEN },
          ],
          check: {
            question:
              'In four days, 100 loaves of bread were sold altogether: 28, 25, 22 and ?. How many loaves were sold on the fourth day?',
            choices: ['$25$', '$75$', '$35$'],
            answerIndex: 0,
            explanation: r`$28+25+22=75$, $100-75=25$ loaves. Check: $75+25=100$ ✓.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Mixing up price and cost. "$4$ exercise books cost $3200$ sum. How much is one?" $3200\times 4=12800$ is \emph{wrong}: one book has become more expensive than all of them! Price $=$ cost $\div$ quantity: $3200\div 4=800$ sum.
\end{remark}
\begin{remark}[mistake 2]
Writing the number of squares on a chart as the answer. The grapes bar is $7$ squares, but $1$ square $=5$ pupils. The answer is not $7$ but $7\times 5=35$ pupils.
\end{remark}
\begin{remark}[tip]
Check that your answer makes sense: the price of one item cannot be greater than the cost of all of them.
\end{remark}`,
      steps: [
        {
          say: r`Now the places where we need to be careful. The first mistake: four exercise books cost three thousand two hundred sum, how much is one? Some people multiply and say twelve thousand eight hundred. Think about it: can one exercise book cost more than four of them? No! To find the price, we divide.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4 books — 3200 sum. One book?', color: BLUE },
            { type: 'write', text: r`$3200 \times 4 = 12800$ ✗`, color: RED },
            { type: 'write', text: '1 book costs more than all four?!', color: RED },
            { type: 'write', text: r`$3200 \div 4 = 800$ sum ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second mistake is on the chart: answering "seven" to the question "how many pupils like grapes?". Seven is the number of squares! Don't forget the scale: seven times five — thirty-five pupils.`,
          board: [
            { type: 'write', text: 'Grapes: 7 squares → 7 ✗', color: RED },
            { type: 'write', text: r`$7 \times 5 = 35$ pupils ✓`, color: GREEN },
          ],
        },
        {
          say: r`Now test yourself. Nine thousand sum was paid for three identical toys. What is the price of one toy? Check that your answer makes sense.`,
          board: [{ type: 'write', text: '3 toys — 9000 sum. Price?', color: RED }],
          check: {
            question: '3 identical toys cost 9000 sum. How much does one toy cost?',
            choices: ['$3000$ sum', '$27000$ sum', '$9003$ sum'],
            answerIndex: 0,
            explanation: r`Price $=$ cost $\div$ quantity: $9000\div 3=3000$ sum. Check: $3000\times 3=9000$ ✓.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\text{cost}=\text{price}\times\text{quantity}$; \ $\text{price}=\text{cost}\div\text{quantity}$; \ $\text{quantity}=\text{cost}\div\text{price}$.
\item Change $=$ money given $-$ cost: $5000-3200=1800$.
\item Tables: "how many more" — subtract, "altogether" — add, a missing number — subtract from the total.
\item Bar charts: number of squares $\times$ scale: $7\times 5=35$.
\end{itemize}`,
      steps: [
        {
          say: r`Let's sum up. Cost is price times quantity. To find the price or the quantity, we divide the cost. Change is the money given minus the cost. Aziza paid three thousand two hundred for four exercise books and got one thousand eight hundred in change.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`\text{cost} = \text{price} \times \text{quantity}` },
            { type: 'write', text: r`Change: $5000 - 3200 = 1800$ sum` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`In a table we find the cell we need, subtract to compare and add to find the total. And on a bar chart we never forget to multiply the squares by the scale. Now you won't get confused at the shop or in front of a table!`,
          board: [
            { type: 'write', text: 'Table: subtract — compare, add — total' },
            { type: 'write', text: 'Bar chart: squares × scale', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
  ],
};
