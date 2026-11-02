import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];

/** A beaker (open rectangle) of width 3 standing on y = -3 at x0, with a liquid level line at height h. */
const beaker = (x0: number, h: number, label: string) => [
  { type: 'line' as const, from: [x0, 1] as P, to: [x0, -3] as P },
  { type: 'line' as const, from: [x0, -3] as P, to: [x0 + 3, -3] as P },
  { type: 'line' as const, from: [x0 + 3, -3] as P, to: [x0 + 3, 1] as P },
  { type: 'line' as const, from: [x0, -3 + h] as P, to: [x0 + 3, -3 + h] as P, color: BLUE },
  { type: 'point' as const, at: [x0 + 1.5, -4] as P, label },
];

/** GMAT Focus Quantitative Reasoning. Word problems: rates, work, mixtures, interest — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'gmat-u1-t3',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Word Problems for GMAT Focus Quant: Rates, Work, Mixtures, Interest',
    objectives: [
      'Translate a word problem into a table or equation before computing',
      'Solve motion problems with $d = rt$, relative speed and average speed',
      'Solve work problems by adding rates, including partial work and draining pipes',
      'Solve mixture problems by tracking the pure amount, and use weighted averages',
      'Compute simple and compound interest and avoid the classic word-problem traps',
    ],
    prerequisites: [
      'Linear equations in one variable',
      'Ratios, rates and percents',
      'Fractions with unlike denominators',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Word problems on the GMAT',
        goal: 'See the share of word problems and the translate-then-solve habit',
        keyPoints: [
          'Roughly a third of Quant questions are word problems',
          'Translate first: name the unknown, build a table, write the equation',
          r`The universal formula: amount $=$ rate $\cdot$ time`,
        ],
        exampleIdeas: [
          r`$d = rt$, work $=$ rate $\cdot$ time, pure $=$ concentration $\cdot$ volume`,
        ],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Two trains',
        goal: 'See how combining rates turns a two-object problem into one line',
        keyPoints: ['Moving toward each other: speeds add'],
        exampleIdeas: [r`$300$ miles apart, $70$ and $80$ mph: they meet after $2$ hours`],
      },
      {
        id: 'rates',
        kind: 'method',
        title: 'Motion: relative speed and catching up',
        goal: 'Use $d = rt$ with combined speeds',
        keyPoints: [
          'Toward each other or apart: add speeds',
          'Same direction (catching up): subtract speeds',
          'Average speed = total distance / total time',
        ],
        exampleIdeas: [r`$40$ mph, then $60$ mph one hour later: caught after $2$ hours`],
      },
      {
        id: 'work',
        kind: 'method',
        title: 'Work problems: add the rates',
        goal: 'Convert times into rates, add them, and invert',
        keyPoints: [
          r`A job done in $a$ hours means a rate of $\frac{1}{a}$ job per hour`,
          r`Together: $\frac{1}{a} + \frac{1}{b} = \frac{1}{t}$, so $t = \frac{ab}{a + b}$`,
          'A drain has a negative rate',
        ],
        exampleIdeas: [r`$4$ h and $6$ h: $2.4$ h together`, r`fill $6$ h, drain $9$ h: $18$ h`],
      },
      {
        id: 'mixtures',
        kind: 'method',
        title: 'Mixtures and weighted averages',
        goal: 'Track the pure amount, and use weighted averages for mixtures of prices or concentrations',
        keyPoints: [
          r`pure amount $=$ concentration $\cdot$ volume`,
          'Pure before = pure after',
          'The mix is closer to the component with more weight',
        ],
        exampleIdeas: [
          r`$10$ L of $10\%$ $+$ $x$ L of $40\%$ $= 20\%$: $x = 5$`,
          r`coffee at $6$ and $10$ dollars per lb, $20$ lb at $7$: $15$ lb of the cheap one`,
        ],
      },
      {
        id: 'interest',
        kind: 'method',
        title: 'Simple and compound interest',
        goal: 'Compute simple and compound interest and compare them',
        keyPoints: [r`Simple: $I = Prt$`, r`Compound: $A = P(1 + r)^{t}$`],
        exampleIdeas: [
          r`$5000$ at $4\%$ for $3$ years: $600$ simple interest`,
          r`$1000$ at $10\%$ for $2$ years: $1210$`,
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked GMAT problems: basic to hardest',
        goal: 'A ladder: average speed → partial work → ages → repeated replacement',
        keyPoints: ['Average speed', 'Partial work', 'Age equation', 'Repeated replacement'],
        exampleIdeas: [
          r`$60$ mi at $30$ mph, $60$ mi at $60$ mph: $40$ mph`,
          r`$10$ and $15$ days, together $3$ days, then B alone: $7.5$ more days`,
          r`$a + 5 = 2(a - 10) \Rightarrow a = 25$`,
          r`$20$ L juice, replace $5$ L twice: $11.25$ L`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Word-problem traps',
        goal: 'Recognise the planted wrong answers in rate, work and mixture questions',
        keyPoints: [
          'Averaging speeds instead of total distance / total time',
          'Averaging times in work problems instead of adding rates',
          'Averaging concentrations without weights',
          'Using simple interest when it compounds',
        ],
        exampleIdeas: [r`$3$ h and $6$ h together: $2$ h, not $4.5$ h`],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary and what to drill next',
        goal: 'Collect the word-problem toolkit and plan practice',
        keyPoints: [
          'Every rate problem uses amount = rate times time: speeds add when objects approach and subtract when one catches up, and average speed is total distance over total time.',
          'In work problems the rates add, never the times, and in mixture problems the pure amount before mixing equals the pure amount after.',
          'Simple interest grows by the same amount each year, $I = Prt$, while compound interest multiplies by $1 + r$ each period.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Roughly a third of GMAT Focus Quant questions are \textbf{word problems}. The mathematics is usually easy; the difficulty is the translation.
\begin{rule}[translate first]
\begin{enumerate}
\item Name the unknown and write its units.
\item Put the given data in a small table (rate, time, amount).
\item Write one equation that says the same thing as the text.
\item Solve, then check the answer against the story.
\end{enumerate}
\end{rule}
Almost every type follows one pattern:
\[ \text{amount} = \text{rate} \cdot \text{time}. \]
Distance $= $ speed $\cdot$ time; work done $=$ work rate $\cdot$ time; pure substance $=$ concentration $\cdot$ volume.`,
      steps: [
        {
          say: r`Word problems are about a third of GMAT Focus Quant. The math is rarely hard — the translation is. So we follow a routine: name the unknown, put the data in a small table, write one equation, solve, then check against the story.`,
          board: [
            { type: 'write', text: 'Word problems: translate, then solve', color: BLUE },
            { type: 'write', text: '1) unknown + units  2) table' },
            { type: 'write', text: '3) one equation  4) solve and check' },
          ],
        },
        {
          say: r`And here is the secret: motion, work and mixtures are the SAME problem. Amount equals rate times time. Distance is speed times time; a job is work rate times time; pure acid is concentration times volume. Learn one pattern, solve three topics.`,
          board: [
            { type: 'formula', latex: r`\text{amount} = \text{rate} \cdot \text{time}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$d = rt$ · work $= rt$ · pure $= c \cdot V$`, color: GREEN },
          ],
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Two trains start $300$ miles apart and travel toward each other at $70$ mph and $80$ mph. When do they meet?
\end{example}
\begin{solution}
Each hour the gap shrinks by $70 + 80 = 150$ miles, so they meet after $\frac{300}{150} = 2$ hours. Check: $140 + 160 = 300$ miles.
\end{solution}`,
      steps: [
        {
          say: r`Picture this: two trains 300 miles apart, heading toward each other, one at 70 miles per hour, the other at 80. When do they meet? You could write two distance equations — but there is a faster way.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-6, 0], to: [6, 0] },
            { type: 'point', at: [-6, 0], label: 'A: 70 mph →' },
            { type: 'point', at: [6, 0], label: '← B: 80 mph' },
            { type: 'write', text: '300 miles apart, moving toward each other', color: BLUE },
          ],
        },
        {
          say: r`Every hour the gap closes by $70 + 80 = 150$ miles. So the 300-mile gap closes in 2 hours. Check against the story: 140 plus 160 is 300 ✓. Combining rates turns two moving objects into one.`,
          board: [
            { type: 'write', text: r`closing speed $= 70 + 80 = 150$ mph` },
            { type: 'write', text: r`$t = \frac{300}{150} = 2$ h`, color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`check: $140 + 160 = 300$ ✓` },
          ],
        },
      ],
    },
    /* 3. rates */
    {
      materialLatex: r`\begin{rule}[relative speed]
Two objects moving toward each other (or apart) change the distance between them at the \textbf{sum} of their speeds; moving in the same direction, at the \textbf{difference}.
\end{rule}
\begin{example}
Car A leaves at $40$ mph. One hour later car B leaves the same place on the same road at $60$ mph. When does B catch A?
\end{example}
\begin{solution}
When B starts, A is $40$ miles ahead. B closes the gap at $60 - 40 = 20$ mph, so it needs $\frac{40}{20} = 2$ hours. Check: B drives $120$ miles in $2$ hours; A drives $120$ miles in $3$ hours.
\end{solution}
\begin{rule}[average speed]
Average speed $= \dfrac{\text{total distance}}{\text{total time}}$, not the average of the speeds.
\end{rule}`,
      steps: [
        {
          say: r`The rule: moving toward each other or apart — add the speeds; moving in the same direction — subtract them. Catch-up example: car A leaves at 40 miles per hour, car B follows one hour later at 60. When B starts, A is already 40 miles ahead.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'toward / apart: add · same direction: subtract', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`A: $40$ mph; B: $60$ mph, starts $1$ h later` },
            { type: 'write', text: r`head start: $40 \cdot 1 = 40$ miles` },
          ],
        },
        {
          say: r`B gains $60 - 40 = 20$ miles every hour, so the 40-mile gap closes in 2 hours. Check: B drives 120 miles in 2 hours, A drives 120 miles in 3 hours — they are side by side ✓.`,
          board: [
            { type: 'write', text: r`gap closes at $60 - 40 = 20$ mph` },
            { type: 'write', text: r`$t = \frac{40}{20} = 2$ h after B starts`, color: GREEN },
            { type: 'write', text: r`check: $60 \cdot 2 = 40 \cdot 3 = 120$ ✓` },
          ],
        },
        {
          say: r`Your turn. Decide first: add or subtract the speeds?`,
          board: [
            {
              type: 'write',
              text: r`$90$ km apart, $12$ and $18$ km/h, toward each other`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Two cyclists start $90$ km apart and ride toward each other at $12$ km/h and $18$ km/h. After how many hours do they meet?`,
            choices: [r`$3$`, r`$5$`, r`$7.5$`, r`$15$`],
            answerIndex: 0,
            explanation: r`They approach at $12 + 18 = 30$ km/h, so they meet after $\frac{90}{30} = 3$ hours. The choice $15$ subtracts the speeds, which is for the same direction.`,
          },
        },
      ],
    },
    /* 4. work */
    {
      materialLatex: r`\begin{rule}[work rates]
If a worker finishes a job in $a$ hours, the work rate is $\frac{1}{a}$ job per hour. Rates of workers working together \textbf{add}:
\[ \frac{1}{a} + \frac{1}{b} = \frac{1}{t}, \qquad t = \frac{ab}{a + b}. \]
A drain or a worker undoing the job has a \emph{negative} rate.
\end{rule}
\begin{example}
A can paint a room in $4$ hours and B in $6$ hours. Together: $\frac{1}{4} + \frac{1}{6} = \frac{5}{12}$ of the room per hour, so $t = \frac{12}{5} = 2.4$ hours $= 2$ h $24$ min.
\end{example}
\begin{example}
A pipe fills a tank in $6$ hours and a drain empties it in $9$ hours. With both open: $\frac{1}{6} - \frac{1}{9} = \frac{1}{18}$, so the tank fills in $18$ hours.
\end{example}`,
      steps: [
        {
          say: r`Work problems: never add the times — add the rates. A paints a room in 4 hours, so A paints one quarter of the room per hour. B paints one sixth per hour. Together they paint $\frac{1}{4} + \frac{1}{6} = \frac{5}{12}$ of the room each hour.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`A: $4$ h → $\frac{1}{4}$ room/h; B: $6$ h → $\frac{1}{6}$ room/h`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`together: $\frac{1}{4} + \frac{1}{6} = \frac{3}{12} + \frac{2}{12} = \frac{5}{12}$`,
            },
            { type: 'write', text: r`$t = \frac{12}{5} = 2.4$ h $= 2$ h $24$ min`, color: GREEN },
          ],
        },
        {
          say: r`For two workers there is a shortcut: product over sum, $\frac{ab}{a + b}$. Here $\frac{4 \cdot 6}{10} = 2.4$ ✓. Sanity check: together they must be faster than the faster worker alone, so the answer must be below 4 hours. A drain works against you, so its rate is negative.`,
          board: [
            { type: 'formula', latex: r`t = \frac{ab}{a + b}` },
            { type: 'box', color: RED },
            { type: 'write', text: 'together < faster one alone', color: RED },
            { type: 'write', text: r`drain: rate $= -\frac{1}{b}$` },
          ],
        },
        {
          say: r`Try a fill-and-drain problem. The pipe adds water, the drain removes it: subtract the rates.`,
          board: [{ type: 'write', text: 'fill: 6 h, drain: 9 h, both open?', color: BLUE }],
          check: {
            question: r`A pipe can fill a tank in $6$ hours, and a drain can empty the full tank in $9$ hours. If the tank is empty and both are open, how many hours does it take to fill the tank?`,
            choices: [r`$18$`, r`$3.6$`, r`$15$`, r`$3$`],
            answerIndex: 0,
            explanation: r`Net rate: $\frac{1}{6} - \frac{1}{9} = \frac{3}{18} - \frac{2}{18} = \frac{1}{18}$ tank per hour, so $18$ hours. The choice $3.6$ adds the rates, as if the drain helped.`,
          },
        },
      ],
    },
    /* 5. mixtures */
    {
      materialLatex: r`\begin{rule}[mixtures]
Track the \textbf{pure} amount: pure $=$ concentration $\cdot$ volume, and the pure amount before mixing equals the pure amount after.
\end{rule}
\begin{example}
How many liters of a $40\%$ acid solution must be added to $10$ liters of a $10\%$ solution to get a $20\%$ solution?
\end{example}
\begin{solution}
\[ 0.1 \cdot 10 + 0.4x = 0.2(10 + x) \Rightarrow 1 + 0.4x = 2 + 0.2x \Rightarrow 0.2x = 1 \Rightarrow x = 5. \]
\end{solution}
\begin{rule}[weighted average]
The mixture is a weighted average of its parts, and it lies closer to the part with more weight. The amounts are in the \emph{inverse} ratio of the distances to the mix: here $20 - 10 = 10$ and $40 - 20 = 20$, so weak : strong $= 20 : 10 = 2 : 1$, that is $10$ L to $5$ L.
\end{rule}`,
      steps: [
        {
          say: r`Mixtures: follow the pure substance. We have 10 liters of $10\%$ acid and add $x$ liters of $40\%$ acid to get $20\%$. Acid before: $1 + 0.4x$. Acid after: $20\%$ of the new total, $0.2(10 + x)$. Pure before equals pure after.`,
          board: [
            { type: 'newPage' },
            ...beaker(-7, 1, '10 L, 10%'),
            ...beaker(-2, 3, 'x L, 40%'),
            ...beaker(3, 2, '(10 + x) L, 20%'),
            { type: 'write', text: r`$0.1 \cdot 10 + 0.4x = 0.2(10 + x)$`, color: BLUE },
          ],
        },
        {
          say: r`Solve: $1 + 0.4x = 2 + 0.2x$, so $0.2x = 1$ and $x = 5$ liters. A faster view: the mix is a weighted average. 20 is 10 away from the weak solution and 20 away from the strong one, so the amounts are in the inverse ratio $2 : 1$ — 10 liters to 5 liters ✓.`,
          board: [
            { type: 'write', text: r`$1 + 0.4x = 2 + 0.2x$` },
            { type: 'write', text: r`$0.2x = 1 \Rightarrow x = 5$ L`, color: GREEN },
            { type: 'write', text: r`distances $10$ and $20$ → amounts $2 : 1$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Your turn, with prices instead of percents — same weighted average. Is 7 dollars closer to the cheap coffee or to the expensive one? Then most of the mix is the cheap one.`,
          board: [
            {
              type: 'write',
              text: r`$6$ and $10$ dollars/lb → $20$ lb at $7$ dollars/lb`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Coffee costing $6$ dollars per pound is mixed with coffee costing $10$ dollars per pound to make $20$ pounds worth $7$ dollars per pound. How many pounds of the $6$-dollar coffee are used?`,
            choices: [r`$15$`, r`$5$`, r`$10$`, r`$12$`],
            answerIndex: 0,
            explanation: r`$6x + 10(20 - x) = 140 \Rightarrow 200 - 4x = 140 \Rightarrow x = 15$. Weighted-average view: distances $1$ and $3$, so cheap : expensive $= 3 : 1$, that is $15$ and $5$ pounds.`,
          },
        },
      ],
    },
    /* 6. interest */
    {
      materialLatex: r`\begin{definition}
\textbf{Simple interest} on a principal $P$ at annual rate $r$ for $t$ years is $I = Prt$. \textbf{Compound interest} (compounded annually) gives the amount $A = P(1 + r)^{t}$.
\end{definition}
\begin{example}
$5000$ dollars at $4\%$ simple interest for $3$ years earn $5000 \cdot 0.04 \cdot 3 = 600$ dollars.
\end{example}
\begin{example}
$1000$ dollars at $10\%$ compounded annually for $2$ years grow to $1000 \cdot 1.1^{2} = 1210$ dollars, while simple interest would give $1200$ dollars. The extra $10$ dollars is interest on the first year's interest.
\end{example}`,
      steps: [
        {
          say: r`Interest. Simple interest is the same amount every year: $I = Prt$. So 5000 dollars at $4\%$ for 3 years earn $5000 \cdot 0.04 \cdot 3 = 600$ dollars. Compound interest multiplies by $1 + r$ each year — it is just successive percent increases.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`simple: $I = Prt$; compound: $A = P(1 + r)^{t}$`,
              color: BLUE,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$5000 \cdot 0.04 \cdot 3 = 600$ dollars` },
          ],
        },
        {
          say: r`Compare: 1000 dollars at $10\%$ for 2 years. Simple: 100 plus 100, total 1200. Compound: $1000 \cdot 1.1 = 1100$, then $1100 \cdot 1.1 = 1210$. The extra 10 dollars is interest earned on the first year's interest.`,
          board: [
            { type: 'write', text: r`simple: $1000 + 2 \cdot 100 = 1200$` },
            { type: 'write', text: r`compound: $1000 \cdot 1.1^{2} = 1210$`, color: GREEN },
            { type: 'write', text: r`extra $10$ = interest on interest` },
          ],
        },
        {
          say: r`Now you. The interest compounds, so square the multiplier — and the simple-interest answer will surely be among the choices.`,
          board: [
            {
              type: 'write',
              text: r`$2000$ dollars, $5\%$, compounded yearly, $2$ years`,
              color: BLUE,
            },
          ],
          check: {
            question: r`An investment of $2000$ dollars earns $5\%$ interest compounded annually. What is it worth after $2$ years?`,
            choices: [r`$2205$ dollars`, r`$2200$ dollars`, r`$2100$ dollars`, r`$2210$ dollars`],
            answerIndex: 0,
            explanation: r`$2000 \cdot 1.05^{2} = 2000 \cdot 1.1025 = 2205$ dollars. The choice $2200$ is simple interest, and $2100$ is only one year.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}[basic]
A driver covers $60$ miles at $30$ mph and the next $60$ miles at $60$ mph. What is the average speed?
\end{example}
\begin{solution}
Time: $2 + 1 = 3$ hours for $120$ miles, so $\frac{120}{3} = 40$ mph (not $45$).
\end{solution}
\begin{example}[typical]
A can do a job in $10$ days and B in $15$ days. They work together for $3$ days, then A leaves. How many more days does B need?
\end{example}
\begin{solution}
Together: $\frac{1}{10} + \frac{1}{15} = \frac{1}{6}$ job per day, so in $3$ days they finish $\frac{1}{2}$. B does the remaining $\frac{1}{2}$ at $\frac{1}{15}$ per day: $\frac{1}{2} \cdot 15 = 7.5$ days.
\end{solution}
\begin{example}[typical]
In $5$ years Ann will be twice as old as she was $10$ years ago. How old is Ann now?
\end{example}
\begin{solution}
$a + 5 = 2(a - 10) \Rightarrow a + 5 = 2a - 20 \Rightarrow a = 25$. Check: $30 = 2 \cdot 15$.
\end{solution}
\begin{example}[hardest]
A $20$-liter container is full of pure juice. $5$ liters are removed and replaced with water, and then this is done once more. How much juice is left?
\end{example}
\begin{solution}
Each replacement keeps $\frac{15}{20} = \frac{3}{4}$ of the juice: $20 \cdot \left(\frac{3}{4}\right)^{2} = 11.25$ liters.
\end{solution}`,
      steps: [
        {
          say: r`The ladder. Basic: 60 miles at 30 mph, then 60 miles at 60 mph. The average is not 45! The first part takes 2 hours, the second 1 hour: 120 miles in 3 hours is 40 mph. More time at the slow speed pulls the average down.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) 60 mi at 30 mph + 60 mi at 60 mph', color: BLUE },
            { type: 'write', text: r`time: $2 + 1 = 3$ h, distance $120$ mi` },
            { type: 'write', text: r`average $= \frac{120}{3} = 40$ mph`, color: GREEN },
          ],
        },
        {
          say: r`Typical work problem with a twist: A takes 10 days, B takes 15. Together their rate is $\frac{1}{10} + \frac{1}{15} = \frac{1}{6}$ job per day, so in 3 days half the job is done. Then B alone does the other half at $\frac{1}{15}$ per day: 7.5 more days.`,
          board: [
            { type: 'write', text: '2) A: 10 days, B: 15 days; 3 days together', color: BLUE },
            {
              type: 'write',
              text: r`$\frac{1}{10} + \frac{1}{15} = \frac{1}{6}$ job/day; $3 \cdot \frac{1}{6} = \frac{1}{2}$`,
            },
            { type: 'write', text: r`B: $\frac{1}{2} \div \frac{1}{15} = 7.5$ days`, color: GREEN },
          ],
        },
        {
          say: r`An age problem — pure translation. Ann's age now is $a$. In 5 years: $a + 5$. Ten years ago: $a - 10$. "Twice as old" gives $a + 5 = 2(a - 10)$, so $a = 25$. Check: at 30 she will be twice 15 ✓.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) in 5 years = 2 × (10 years ago)', color: BLUE },
            { type: 'write', text: r`$a + 5 = 2(a - 10)$` },
            { type: 'write', text: r`$a + 5 = 2a - 20 \Rightarrow a = 25$`, color: GREEN },
            { type: 'write', text: r`check: $30 = 2 \cdot 15$ ✓` },
          ],
        },
        {
          say: r`Hardest rung: repeated replacement. 20 liters of juice; remove 5 liters, top up with water, and repeat. Each time the container keeps three quarters of whatever juice it had. So after two rounds: $20 \cdot (\frac{3}{4})^2 = 11.25$ liters. It is compound "interest" in reverse.`,
          board: [
            { type: 'write', text: '4) 20 L juice; remove 5 L, add water; twice', color: BLUE },
            { type: 'write', text: r`each round keeps $\frac{15}{20} = \frac{3}{4}$ of the juice` },
            {
              type: 'write',
              text: r`$20 \cdot \left(\frac{3}{4}\right)^{2} = 11.25$ L`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Same idea, your turn. What fraction of the juice does each round keep? Then apply it twice.`,
          board: [{ type: 'write', text: '10 L juice; remove 2 L, add water; twice', color: BLUE }],
          check: {
            question: r`A $10$-liter jug is full of pure juice. Two liters are removed and replaced with water, and then this is done once more. How many liters of juice remain?`,
            choices: [r`$6.4$`, r`$6$`, r`$6.8$`, r`$8$`],
            answerIndex: 0,
            explanation: r`Each round keeps $\frac{8}{10} = 0.8$ of the juice: $10 \cdot 0.8^{2} = 6.4$ liters. The choice $6$ removes $2$ liters of pure juice both times, but the second time part of what is removed is water.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[trap 1: averaging speeds]
Average speed is total distance over total time; equal distances at $30$ and $60$ mph give $40$ mph, not $45$.
\end{remark}
\begin{remark}[trap 2: averaging or adding times]
Workers taking $3$ and $6$ hours do not need $4.5$ or $9$ hours together: $\frac{1}{3} + \frac{1}{6} = \frac{1}{2}$, so $2$ hours. Together must be faster than the faster worker alone.
\end{remark}
\begin{remark}[trap 3: averaging concentrations]
Mixing $1$ L of $10\%$ with $3$ L of $30\%$ gives $\frac{0.1 + 0.9}{4} = 25\%$, not $20\%$: weight by volume.
\end{remark}
\begin{remark}[trap 4: simple versus compound]
Read whether the interest compounds; if it does, multiply, do not add.
\end{remark}`,
      steps: [
        {
          say: r`The traps. Trap one: averaging speeds — we saw 40, not 45. Trap two: in work problems, averaging or adding times. Trap three: averaging concentrations without weights — 1 liter of $10\%$ plus 3 liters of $30\%$ gives $25\%$, because the strong solution has more volume.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`speeds $30, 60$: average $45$ ✗ → $40$ ✓`, color: RED },
            { type: 'write', text: r`$1$ L $10\%$ + $3$ L $30\%$: $20\%$ ✗` },
            { type: 'write', text: r`$\frac{0.1 + 0.9}{4} = 0.25 = 25\%$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Trap four: reading "compounded" and still using simple interest. And the master check for every word problem: does the answer make sense in the story? Workers together faster than either alone; a mix between its parts; a meeting time shorter than either trip alone.`,
          board: [
            { type: 'write', text: 'compounded → multiply, do not add', color: RED },
            { type: 'write', text: 'sanity check: does it fit the story?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Check yourself on trap two. Before computing, decide: must the answer be more or less than 3 hours?`,
          board: [{ type: 'write', text: 'printers: 3 h and 6 h; together?', color: BLUE }],
          check: {
            question: r`One printer finishes a job in $3$ hours, and a second printer finishes the same job in $6$ hours. Working together, how many hours do they need?`,
            choices: [r`$2$`, r`$4.5$`, r`$9$`, r`$1.5$`],
            answerIndex: 0,
            explanation: r`$\frac{1}{3} + \frac{1}{6} = \frac{1}{2}$ job per hour, so $2$ hours (product over sum: $\frac{18}{9} = 2$). $4.5$ averages the times and $9$ adds them — both are slower than the faster printer alone.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Translate first: unknown, table, one equation, check against the story.
\item Motion: $d = rt$; add speeds toward/apart, subtract when catching up; average speed $=$ total distance $\div$ total time.
\item Work: add rates $\frac{1}{a} + \frac{1}{b}$; two workers: $\frac{ab}{a + b}$; drains are negative.
\item Mixtures: pure before $=$ pure after; the mix is a weighted average.
\item Interest: simple $I = Prt$; compound $A = P(1 + r)^{t}$.
\end{itemize}
\textbf{What to drill next:} $10$ timed problems of each type (motion, work, mixture, interest), always writing the rate table first. Next topic: Data Sufficiency.`,
      steps: [
        {
          say: r`Let us sum up. One pattern rules them all: amount equals rate times time. For motion, add speeds when approaching, subtract when catching up, and compute average speed as total over total. For work, add rates — never times.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`amount $=$ rate $\cdot$ time` },
            { type: 'write', text: 'approach: add speeds; catch up: subtract' },
            { type: 'write', text: r`work: $\frac{1}{a} + \frac{1}{b} = \frac{1}{t}$` },
          ],
        },
        {
          say: r`For mixtures, the pure amount is conserved and the mix is a weighted average. For interest, simple adds the same amount, compound multiplies. What to drill next: ten timed problems of each type, starting with a rate table every time. Next lesson: Data Sufficiency. Excellent work!`,
          board: [
            { type: 'write', text: 'mixtures: pure before = pure after' },
            { type: 'write', text: r`$I = Prt$; $A = P(1 + r)^{t}$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: 'Drill: 10 timed problems per type', color: GREEN },
          ],
        },
      ],
    },
  ],
};
