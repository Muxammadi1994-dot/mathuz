import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

const QC = [
  'Quantity A is greater',
  'Quantity B is greater',
  'The two quantities are equal',
  'The relationship cannot be determined',
];

/** GRE Quantitative. Percents and ratios: multipliers, percent change, reverse percent, ratios, combined ratios, proportions, rates and units, mixtures — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'gre-u1-t3',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Percents and ratios (GRE Quantitative)',
    objectives: [
      'Compute percents with multipliers, find percent change and recover an original value',
      'Split a total in a given ratio and combine two ratios with a common term',
      'Set up proportions and convert rates and units',
      'Solve GRE word problems on ratio changes and mixtures, using the calculator only where it helps',
      'Avoid GRE traps: adding successive percents, the wrong base, part versus whole, percent versus percentage points',
    ],
    prerequisites: [
      'Fractions and decimals',
      'Linear equations in one variable',
      'Integer properties (LCM)',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Percents and ratios on the GRE',
        goal: 'Place the topic in the GRE format and refresh percent conversions',
        keyPoints: [
          'Percents and ratios appear in arithmetic questions and in data interpretation sets',
          '$p\\% = \\frac{p}{100}$',
          'Numeric entry accepts fractions; the calculator has a Transfer Display button',
        ],
        exampleIdeas: ['$0.5\\%$ of $300$ is $1.5$'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'A comparison you can do in your head',
        goal: 'Show that $x\\%$ of $y$ equals $y\\%$ of $x$',
        keyPoints: ['$\\frac{x}{100} \\cdot y = \\frac{y}{100} \\cdot x$'],
        exampleIdeas: ['A: $30\\%$ of $70$, B: $70\\%$ of $30$'],
      },
      {
        id: 'percents',
        kind: 'define',
        title: 'The percent toolkit',
        goal: 'Use multipliers for change, percent change from the original, and division for the original value',
        keyPoints: [
          'Increase by $p\\%$: $\\times\\left(1 + \\frac{p}{100}\\right)$; decrease: $\\times\\left(1 - \\frac{p}{100}\\right)$',
          'Percent change $= \\frac{\\text{new} - \\text{old}}{\\text{old}} \\cdot 100\\%$',
          'Original $=$ final $\\div$ multiplier',
        ],
        exampleIdeas: ['$250 \\to 290$: $16\\%$', 'after $+20\\%$: $90 \\Rightarrow 75$'],
      },
      {
        id: 'ratios',
        kind: 'method',
        title: 'Ratios as parts of a whole',
        goal: 'Turn a ratio into parts, find each share of a total, and read fractions of the whole',
        keyPoints: [
          '$a : b = 3 : 5$ means $a = 3k$, $b = 5k$',
          'Total $= 8k$, so $a$ is $\\frac{3}{8}$ of the whole',
        ],
        exampleIdeas: ['$3 : 5$, total $40$: $15$ and $25$', '$2 : 7$, total $72$: $16$ and $56$'],
      },
      {
        id: 'combine',
        kind: 'method',
        title: 'Combined ratios, proportions, rates and units',
        goal: 'Merge two ratios through the common term and convert rates with unit fractions',
        keyPoints: [
          'Make the common term equal using the LCM',
          'A proportion $\\frac{a}{b} = \\frac{c}{d}$ means $ad = bc$',
          'Multiply by unit fractions equal to $1$',
        ],
        exampleIdeas: [
          '$a : b = 2 : 3$, $b : c = 4 : 5 \\Rightarrow 8 : 12 : 15$',
          '$60$ mph $= 88$ feet per second',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked GRE problems: from basic to hardest',
        goal: 'A ladder: percent change, successive changes, a changing ratio, a mixture, a Quantitative Comparison chain',
        keyPoints: [
          'Percent change with numeric entry',
          'Successive changes multiply',
          'A ratio that changes after an addition',
          'Mixtures: track the pure substance',
          'Chains of percents in QC',
        ],
        exampleIdeas: [
          '$250 \\to 290$: $16\\%$',
          '$+10\\%$ then $-10\\%$: $0.99$',
          '$3 : 4$ becomes $1 : 1$ after $6$ more cats',
          '$40$ L of $25\\%$ acid plus $10$ L of water',
          '$x = 1.2y$, $y = 0.8z \\Rightarrow x = 0.96z$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'GRE traps with percents and ratios',
        goal: 'See the classic errors and how to avoid them',
        keyPoints: [
          'Adding successive percents',
          'Using the new value as the base',
          'Reading $3 : 5$ as $\\frac{3}{5}$ of the whole',
          'Percent versus percentage points',
        ],
        exampleIdeas: [
          '$3 : 5$: the first part is $\\frac{3}{8}$ of the whole',
          '$4\\% \\to 5\\%$: $+1$ point, $+25\\%$',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the toolkit and say what to drill next',
        keyPoints: [
          'Percent changes are multipliers: an increase by $p\\%$ multiplies by $1 + \\frac{p}{100}$, successive changes multiply, and the original value is the final value divided by the multiplier.',
          'A ratio such as $3 : 5$ means the quantities are $3k$ and $5k$ with a total of $8k$, so each quantity is its share of the total number of parts, and two ratios are combined by making their common term equal.',
          'Rates and units are converted by multiplying by unit fractions, and in mixture problems you track the amount of the pure substance, which does not change when only water is added.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{remark}[the topic on the GRE]
Percents and ratios appear in arithmetic and word problems and in nearly every data interpretation set (tables and graphs). Many of these questions are \textbf{numeric entry}: you type the answer, and a fraction answer is entered in two boxes and need not be reduced. The on-screen calculator has a \textbf{Transfer Display} button that copies its result into the answer box.
\end{remark}
\begin{definition}
$p\% = \frac{p}{100}$; part $= \frac{p}{100} \cdot$ whole.
\end{definition}
\begin{example}
$0.5\%$ of $300$ is $0.005 \cdot 300 = 1.5$; $\frac{3}{8} = 0.375 = 37.5\%$.
\end{example}`,
      steps: [
        {
          say: r`Welcome! Percents and ratios are everywhere on the GRE: in word problems, and in almost every data interpretation set with tables and graphs. Many of these are numeric entry questions, so you must get an exact number — no answer choices to lean on.`,
          board: [
            { type: 'write', text: 'Percents & ratios: word problems + data sets', color: BLUE },
            { type: 'write', text: 'numeric entry: fractions in two boxes' },
            { type: 'write', text: 'calculator: Transfer Display → answer box' },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`The base definition: percent means per hundred, so part equals $p$ over 100 times the whole. Conversions should be instant: three eighths is 0.375, which is $37.5\%$. Small percents are the danger zone — try this one.`,
          board: [
            { type: 'formula', latex: r`\text{part} = \frac{p}{100} \cdot \text{whole}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\frac{3}{8} = 0.375 = 37.5\%$` },
          ],
          check: {
            question: r`What is $0.5\%$ of $300$?`,
            choices: [r`$1.5$`, r`$15$`, r`$150$`, r`$0.15$`],
            answerIndex: 0,
            explanation: r`$0.5\% = \frac{0.5}{100} = 0.005$, and $0.005 \cdot 300 = 1.5$. The choice $150$ forgets to divide by $100$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[Quantitative Comparison]
Quantity A: $30\%$ of $70$. Quantity B: $70\%$ of $30$.
\end{example}
\begin{solution}
$\frac{30}{100} \cdot 70 = \frac{30 \cdot 70}{100} = \frac{70}{100} \cdot 30$. Both are $21$: the quantities are equal. In general, $x\%$ of $y$ equals $y\%$ of $x$.
\end{solution}`,
      steps: [
        {
          say: r`A Quantitative Comparison you can answer in five seconds. Quantity A: $30\%$ of 70. Quantity B: $70\%$ of 30. Before reaching for the calculator, write both as fractions. What do you notice?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`A: $30\%$ of $70$, B: $70\%$ of $30$`, color: BLUE },
            { type: 'write', text: r`$\frac{30}{100} \cdot 70$ vs $\frac{70}{100} \cdot 30$` },
          ],
        },
        {
          say: r`Both are $\frac{30 \cdot 70}{100}$, which is 21. They are equal. The general rule: $x\%$ of $y$ equals $y\%$ of $x$. It also helps with mental math: $8\%$ of 50 is $50\%$ of 8, which is 4.`,
          board: [
            { type: 'write', text: r`both $= \frac{30 \cdot 70}{100} = 21$: equal`, color: GREEN },
            { type: 'write', text: r`$x\%$ of $y$ = $y\%$ of $x$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$8\%$ of $50$ = $50\%$ of $8 = 4$` },
          ],
        },
      ],
    },
    /* 3. percents */
    {
      materialLatex: r`\begin{rule}[multipliers]
Increasing by $p\%$ multiplies by $1 + \frac{p}{100}$; decreasing by $p\%$ multiplies by $1 - \frac{p}{100}$. Successive changes multiply.
\end{rule}
\begin{definition}
\[ \text{percent change} = \frac{\text{new} - \text{old}}{\text{old}} \cdot 100\%. \]
\end{definition}
\begin{rule}[reverse percent]
final $=$ original $\cdot$ multiplier, so original $=$ final $\div$ multiplier.
\end{rule}
\begin{example}
After a $20\%$ increase a price is $90$ dollars. The original price is $90 \div 1.2 = 75$ dollars.
\end{example}`,
      steps: [
        {
          say: r`Three tools from the percent toolkit. First, multipliers: a $15\%$ increase is times 1.15, a $15\%$ decrease is times 0.85. Second, percent change is the change divided by the OLD value. Third, to undo a change, divide by the multiplier.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$+15\%$: $\times 1.15$; $-15\%$: $\times 0.85$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\text{percent change} = \frac{\text{new} - \text{old}}{\text{old}} \cdot 100\%`,
            },
            { type: 'write', text: r`original $=$ final $\div$ multiplier`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`On the calculator, multipliers are one key press: price times 1.15. And for a percent change from 250 to 290: 40 divided by 250 is 0.16, which is $16\%$. Always divide by the original, the value before the change.`,
          board: [
            { type: 'write', text: r`$250 \to 290$: $\frac{40}{250} = 0.16 = 16\%$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Your turn, a reverse percent. Do not subtract $20\%$ of 90 — divide by the multiplier.`,
          board: [{ type: 'write', text: r`after $+20\%$: $90$. Before?`, color: BLUE }],
          check: {
            question: r`After a $20\%$ increase, the price of a book is $90$ dollars. What was the price before the increase?`,
            choices: [r`$75$`, r`$72$`, r`$70$`, r`$108$`],
            answerIndex: 0,
            explanation: r`$1.2x = 90$, so $x = 75$. Check: $75 \cdot 1.2 = 90$ ✓. The choice $72 = 90 \cdot 0.8$ takes $20\%$ of the wrong base.`,
          },
        },
      ],
    },
    /* 4. ratios */
    {
      materialLatex: r`\begin{definition}
The \textbf{ratio} of $a$ to $b$ is $a : b = \frac{a}{b}$. If $a : b = 3 : 5$, then $a = 3k$ and $b = 5k$ for some positive number $k$ (the size of one part).
\end{definition}
\begin{example}
In a class of $40$ students the ratio of boys to girls is $3 : 5$. There are $3 + 5 = 8$ parts, one part is $40 \div 8 = 5$ students, so there are $15$ boys and $25$ girls. The boys are $\frac{3}{8}$ of the class, not $\frac{3}{5}$.
\end{example}`,
      steps: [
        {
          say: r`Ratios. When the GRE says boys to girls is 3 to 5, think "parts": 3 parts boys, 5 parts girls, 8 parts in total. Write boys $= 3k$ and girls $= 5k$. Everything follows from finding $k$, the size of one part.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`boys : girls $= 3 : 5$`, color: BLUE },
            { type: 'write', text: r`boys $= 3k$, girls $= 5k$, total $= 8k$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Class of 40: $8k = 40$, so $k = 5$. Boys: 15, girls: 25. And notice what fraction of the class are boys: 3 out of 8 parts, $\frac{3}{8}$ — not $\frac{3}{5}$. That part-versus-whole confusion is a favourite GRE trap.`,
          board: [
            { type: 'write', text: r`$8k = 40 \Rightarrow k = 5$` },
            { type: 'write', text: r`boys $= 15$, girls $= 25$`, color: GREEN },
            {
              type: 'write',
              text: r`boys are $\frac{3}{8}$ of the class, not $\frac{3}{5}$`,
              color: RED,
            },
          ],
        },
        {
          say: r`Your turn. Count the parts, then find one part.`,
          board: [{ type: 'write', text: r`$a : b = 2 : 7$, $a + b = 72$`, color: BLUE }],
          check: {
            question: r`The ratio of $a$ to $b$ is $2 : 7$, and $a + b = 72$. What is $b$?`,
            choices: [r`$56$`, r`$16$`, r`$63$`, r`$49$`],
            answerIndex: 0,
            explanation: r`There are $9$ parts, so one part is $72 \div 9 = 8$, and $b = 7 \cdot 8 = 56$ (and $a = 16$). The choice $16$ is $a$.`,
          },
        },
      ],
    },
    /* 5. combine */
    {
      materialLatex: r`\begin{rule}[combining ratios]
If $a : b = 2 : 3$ and $b : c = 4 : 5$, make the common term $b$ equal: $\text{lcm}(3, 4) = 12$, so $a : b = 8 : 12$ and $b : c = 12 : 15$. Hence $a : b : c = 8 : 12 : 15$.
\end{rule}
\begin{rule}[proportions]
$\frac{a}{b} = \frac{c}{d}$ if and only if $ad = bc$. Example: if $3$ pens cost $4.50$ dollars, then $7$ pens cost $\frac{4.50}{3} \cdot 7 = 10.50$ dollars.
\end{rule}
\begin{rule}[unit conversion]
Multiply by fractions equal to $1$ so that unwanted units cancel:
\[ 60\ \frac{\text{mi}}{\text{h}} \cdot \frac{5280\ \text{ft}}{1\ \text{mi}} \cdot \frac{1\ \text{h}}{3600\ \text{s}} = 88\ \frac{\text{ft}}{\text{s}}. \]
\end{rule}`,
      steps: [
        {
          say: r`Two ratios that share a term: $a : b = 2 : 3$ and $b : c = 4 : 5$. The $b$'s are different sizes — 3 parts in one, 4 in the other. Make them equal using the LCM, 12: multiply the first ratio by 4, the second by 3. Now $a : b : c = 8 : 12 : 15$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a : b = 2 : 3 = 8 : 12$`, color: BLUE },
            { type: 'write', text: r`$b : c = 4 : 5 = 12 : 15$`, color: BLUE },
            { type: 'write', text: r`$a : b : c = 8 : 12 : 15$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Proportions and units. If 3 pens cost 4.50 dollars, one pen costs 1.50, so 7 pens cost 10.50. For units, multiply by fractions equal to one so the units cancel: 60 miles per hour times 5280 feet per mile, divided by 3600 seconds per hour, gives 88 feet per second.`,
          board: [
            { type: 'write', text: r`$3$ pens: $4.50$ → $7$ pens: $1.50 \cdot 7 = 10.50$` },
            {
              type: 'formula',
              latex: r`60\,\frac{\text{mi}}{\text{h}} \cdot \frac{5280\,\text{ft}}{1\,\text{mi}} \cdot \frac{1\,\text{h}}{3600\,\text{s}} = 88\,\frac{\text{ft}}{\text{s}}`,
            },
          ],
        },
        {
          say: r`Your turn. Make the common term $b$ equal first: the LCM of 4 and 6 is 12.`,
          board: [
            { type: 'write', text: r`$a : b = 3 : 4$, $b : c = 6 : 5$. $a : c$?`, color: BLUE },
          ],
          check: {
            question: r`If $a : b = 3 : 4$ and $b : c = 6 : 5$, what is $a : c$?`,
            choices: [r`$9 : 10$`, r`$3 : 5$`, r`$1 : 2$`, r`$8 : 5$`],
            answerIndex: 0,
            explanation: r`$a : b = 9 : 12$ and $b : c = 12 : 10$, so $a : c = 9 : 10$. The choice $3 : 5$ ignores that the two $b$'s are different sizes.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}[numeric entry]
A stock price rose from $250$ to $290$ dollars. By what percent did it rise?
\end{example}
\begin{solution}
$\frac{290 - 250}{250} = \frac{40}{250} = 0.16$: $16\%$.
\end{solution}
\begin{example}
A price is raised by $10\%$ and then lowered by $10\%$. Overall: $1.1 \cdot 0.9 = 0.99$, a $1\%$ decrease.
\end{example}
\begin{example}
At a shelter the ratio of cats to dogs is $3 : 4$. After $6$ more cats arrive (and no dogs), the ratio is $1 : 1$. How many cats are there now?
\end{example}
\begin{solution}
Cats $= 3k$, dogs $= 4k$. Then $3k + 6 = 4k$, so $k = 6$: there were $18$ cats and $24$ dogs, and now there are $24$ cats.
\end{solution}
\begin{example}
How many liters of water must be added to $40$ liters of a $25\%$ acid solution to obtain a $20\%$ solution?
\end{example}
\begin{solution}
The acid stays the same: $0.25 \cdot 40 = 10$ liters. Then $\frac{10}{40 + w} = 0.2$, so $40 + w = 50$ and $w = 10$ liters.
\end{solution}
\begin{example}[Quantitative Comparison]
$z > 0$, $x$ is $20\%$ greater than $y$, and $y$ is $20\%$ less than $z$. Quantity A: $x$. Quantity B: $z$.
\end{example}
\begin{solution}
$x = 1.2y = 1.2 \cdot 0.8z = 0.96z < z$. Quantity B is greater.
\end{solution}`,
      steps: [
        {
          say: r`The ladder. First, numeric entry: a stock goes from 250 to 290 dollars; by what percent did it rise? Change over original: 40 over 250 is 0.16. You type 16 — the percent sign is already printed next to the box.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $250 \to 290$: percent increase?`, color: BLUE },
            { type: 'write', text: r`$\frac{40}{250} = 0.16 = 16\%$`, color: GREEN },
          ],
        },
        {
          say: r`Second: up $10\%$, then down $10\%$. Multipliers: $1.1 \cdot 0.9 = 0.99$. So overall a $1\%$ decrease, not zero. Every year the GRE offers "no change" as a trap answer here.`,
          board: [
            { type: 'write', text: r`2) $+10\%$, then $-10\%$`, color: BLUE },
            { type: 'write', text: r`$1.1 \cdot 0.9 = 0.99$: $1\%$ decrease`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Third, a ratio that changes. Cats to dogs is 3 to 4; six more cats arrive and the ratio becomes 1 to 1. Write cats $= 3k$, dogs $= 4k$. After: $3k + 6 = 4k$, so $k = 6$. There were 18 cats and 24 dogs; now there are 24 cats. Note what is asked — "now"!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) cats : dogs $= 3 : 4$; $+6$ cats → $1 : 1$`, color: BLUE },
            { type: 'write', text: r`$3k + 6 = 4k \Rightarrow k = 6$` },
            { type: 'write', text: r`before: $18$ and $24$; cats now: $24$`, color: GREEN },
          ],
        },
        {
          say: r`Fourth, a mixture. 40 liters of $25\%$ acid; how much water gives a $20\%$ solution? The key: adding water does not change the amount of acid — 10 liters. Set up the new concentration and solve.`,
          board: [
            {
              type: 'write',
              text: r`4) $40$ L, $25\%$ acid; add $w$ L water → $20\%$`,
              color: BLUE,
            },
            { type: 'write', text: r`acid: $0.25 \cdot 40 = 10$ L (unchanged)`, color: RED },
            { type: 'write', text: r`$\frac{10}{40 + w} = 0.2$` },
          ],
          check: {
            question: r`How many liters of water must be added to $40$ liters of a $25\%$ acid solution to obtain a $20\%$ acid solution?`,
            choices: [r`$10$`, r`$2$`, r`$8$`, r`$50$`],
            answerIndex: 0,
            explanation: r`$\frac{10}{40 + w} = 0.2 \Rightarrow 40 + w = 50 \Rightarrow w = 10$. Check: $\frac{10}{50} = 20\%$ ✓. The choice $50$ is the new total volume, not the added water.`,
          },
        },
        {
          say: r`Last rung: a QC with a chain of percents. $x$ is $20\%$ greater than $y$, and $y$ is $20\%$ less than $z$. Translate into multipliers, connect $x$ to $z$, and compare.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $z > 0$; $x = 1.2y$, $y = 0.8z$`, color: BLUE },
            { type: 'write', text: r`A: $x$, B: $z$` },
          ],
          check: {
            question: r`$z > 0$. $x$ is $20\%$ greater than $y$, and $y$ is $20\%$ less than $z$. Quantity A: $x$. Quantity B: $z$.`,
            choices: QC,
            answerIndex: 1,
            explanation: r`$x = 1.2 \cdot 0.8z = 0.96z$, and $0.96z < z$ because $z > 0$. Quantity B is greater. "Plus 20, minus 20, equal" is the trap.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[trap 1: adding successive percents]
$+10\%$ then $-10\%$ gives $0.99$, not $1$.
\end{remark}
\begin{remark}[trap 2: the wrong base]
From $50$ to $40$ is a $20\%$ decrease ($\frac{10}{50}$), not $25\%$ ($\frac{10}{40}$).
\end{remark}
\begin{remark}[trap 3: part versus whole]
If $a : b = 3 : 5$, then $a$ is $\frac{3}{5}$ of $b$ but $\frac{3}{8}$ of $a + b$.
\end{remark}
\begin{remark}[trap 4: percent versus percentage points]
A rate rising from $4\%$ to $5\%$ rises by $1$ percentage point, which is a $25\%$ increase of the rate.
\end{remark}`,
      steps: [
        {
          say: r`The traps in one place. Trap one: adding successive percents — plus 10 then minus 10 is a $1\%$ loss. Trap two: the wrong base — 50 to 40 is a $20\%$ drop, because the base is 50. Trap three: part versus whole — in a 3 to 5 ratio, the first part is $\frac{3}{8}$ of the total.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$+10\%, -10\%$: $0.99$, not $1$`, color: RED },
            { type: 'write', text: r`$50 \to 40$: $\frac{10}{50} = 20\%$, not $25\%$`, color: RED },
            { type: 'write', text: r`$3 : 5$: $\frac{3}{8}$ of the total`, color: RED },
          ],
        },
        {
          say: r`Trap four, very common in data interpretation: percent versus percentage points. A rate from $4\%$ to $5\%$ is up one percentage point, but as a percent change it is 1 over 4, a $25\%$ increase. Read carefully which one is asked.`,
          board: [
            { type: 'write', text: r`$4\% \to 5\%$: $+1$ percentage point` },
            { type: 'write', text: r`percent change: $\frac{1}{4} = 25\%$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`A final check on the part-versus-whole trap. Count all the parts first, then ask how many of them are red.`,
          board: [{ type: 'write', text: r`red : blue $= 2 : 3$. Red = ? of all`, color: BLUE }],
          check: {
            question: r`A bag contains only red and blue marbles in the ratio $2 : 3$. What fraction of the marbles are red?`,
            choices: [r`$\frac{2}{5}$`, r`$\frac{2}{3}$`, r`$\frac{3}{5}$`, r`$\frac{1}{2}$`],
            answerIndex: 0,
            explanation: r`There are $2 + 3 = 5$ parts and $2$ of them are red: $\frac{2}{5}$. The choice $\frac{2}{3}$ compares red with blue, not with the whole.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Multipliers $1 \pm \frac{p}{100}$; successive changes multiply; percent change from the original; original $=$ final $\div$ multiplier.
\item Ratio $m : n$: the quantities are $mk$ and $nk$, the total is $(m + n)k$; combine ratios through the LCM of the common term.
\item Units: multiply by fractions equal to $1$; mixtures: track the pure substance.
\end{itemize}
\textbf{What to drill next:} data interpretation sets with percents and percentage points, ratio-change word problems and mixtures; then equations.`,
      steps: [
        {
          say: r`Let us sum up. Percent changes are multipliers; successive changes multiply; percent change is measured from the original; and to recover the original, divide by the multiplier.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'write',
              text: r`$\pm p\%$: $\times\left(1 \pm \frac{p}{100}\right)$; changes multiply`,
            },
            { type: 'write', text: r`original $=$ final $\div$ multiplier` },
          ],
        },
        {
          say: r`A ratio means parts: $3k$ and $5k$, with a total of $8k$. Combine ratios through the common term, convert units with fractions equal to one, and in mixtures track the pure substance. Next, drill data sets and ratio word problems. Excellent work!`,
          board: [
            { type: 'write', text: r`$a : b = 3 : 5$: $3k$, $5k$, total $8k$` },
            { type: 'write', text: 'mixtures: the pure part stays the same', color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
