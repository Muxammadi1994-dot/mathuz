import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** A bar of n equal parts (width 2) starting at x0: one polygon per part. */
const bar = (x0: number, n: number) =>
  Array.from({ length: n }, (_, i) => ({
    type: 'polygon' as const,
    points: [
      [x0 + 2 * i, 0],
      [x0 + 2 * i + 2, 0],
      [x0 + 2 * i + 2, 2],
      [x0 + 2 * i, 2],
    ] as [number, number][],
  }));

/** Digital SAT. Ratios, rates, proportional relationships and units — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-psda-ratios-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Ratios, Rates, Proportions and Units (Digital SAT)',
    objectives: [
      'Split a quantity in a given ratio using "parts", and tell part-to-part from part-to-whole ratios',
      'Set up and solve proportions with cross multiplication, and recognize proportional relationships $y = kx$',
      'Work with rates and unit rates, including distance $=$ rate $\\times$ time and average speed',
      'Convert units with conversion factors, including speeds and square units',
      'Avoid SAT traps: upside-down proportions, averaging speeds, converting area with a linear factor',
    ],
    prerequisites: [
      'Fractions and equivalent fractions',
      'Multiplying and dividing decimals',
      'Linear equations in one variable',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: equivalent fractions and cross products',
        goal: 'Refresh that equal fractions have equal cross products',
        keyPoints: ['$\\frac{3}{4} = \\frac{9}{12}$ because $3 \\cdot 12 = 4 \\cdot 9$'],
        exampleIdeas: ['$\\frac{x}{5} = \\frac{12}{20} \\Rightarrow x = 3$'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Scaling a recipe',
        goal: 'A recipe question shows why we need a systematic way to scale quantities',
        keyPoints: ['Ratios stay the same when a recipe is scaled'],
        exampleIdeas: [
          'flour : sugar $= 3 : 2$, $7.5$ cups of flour $\\Rightarrow 5$ cups of sugar',
        ],
      },
      {
        id: 'ratio',
        kind: 'define',
        title: 'Ratios and parts',
        goal: 'Define a ratio, the "parts" method and part-to-whole fractions',
        keyPoints: [
          '$a : b$ means $a$ parts to $b$ parts, $a + b$ parts in total',
          'One part $=$ total $\\div (a + b)$',
          'The first quantity is $\\frac{a}{a + b}$ of the whole',
        ],
        exampleIdeas: [
          'boys : girls $= 3 : 5$, $40$ students: $15$ and $25$',
          '$2 : 7$, total $54$: larger $42$',
        ],
      },
      {
        id: 'proportion',
        kind: 'theorem',
        title: 'Proportions and proportional relationships',
        goal: 'Solve proportions by cross multiplication and recognize $y = kx$',
        keyPoints: [
          '$\\frac{a}{b} = \\frac{c}{d} \\iff ad = bc$',
          'Proportional: $y = kx$, a line through the origin',
          'Keep the same units in the same positions',
        ],
        exampleIdeas: [
          '5 notebooks for $8.75$ dollars, 12 notebooks for $21$ dollars',
          '$y = 14$ at $x = 4$, so $y = 35$ at $x = 10$',
        ],
      },
      {
        id: 'rates',
        kind: 'method',
        title: 'Rates, unit rates and average speed',
        goal: 'Use unit rates, $d = rt$, and compute average speed correctly',
        keyPoints: [
          'A rate compares two different units; the unit rate is per one unit',
          '$d = rt$',
          'Average speed $=$ total distance $\\div$ total time',
        ],
        exampleIdeas: [
          '150 miles in 2.5 hours: 60 mph',
          '60 mph there, 40 mph back: average 48 mph',
        ],
      },
      {
        id: 'units',
        kind: 'method',
        title: 'Unit conversion with conversion factors',
        goal: 'Convert units by multiplying by fractions equal to 1 and cancelling units',
        keyPoints: [
          'Conversion factor: a fraction equal to 1, such as $\\frac{1\\ \\text{km}}{1000\\ \\text{m}}$',
          '$1\\ \\text{m/s} = 3.6\\ \\text{km/h}$',
          'Square units: square the factor',
        ],
        exampleIdeas: [
          '$15$ m/s $= 54$ km/h',
          '$72$ km/h $= 20$ m/s',
          '$3\\ \\text{yd}^2 = 27\\ \\text{ft}^2$',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder: unit rate → ratio difference → multi-step cost → combined ratios',
        keyPoints: [
          'Constant speed',
          'Ratio with a known difference',
          'Fuel cost',
          'Combining two ratios',
          'Density',
        ],
        exampleIdeas: [
          '180 km in 3 h: 300 km in 5 h',
          'boys : girls $= 3 : 5$, 12 more girls: 48 students',
          '450 miles at 30 mpg, $3.60$ dollars per gallon: $54$ dollars',
          '$a : b = 2 : 3$, $b : c = 4 : 5 \\Rightarrow 8 : 12 : 15$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the classic errors with ratios, rates and units and how to avoid them',
        keyPoints: [
          'Upside-down proportions',
          'Part-to-part versus part-to-whole',
          'Averaging speeds',
          'Converting area with a linear factor',
        ],
        exampleIdeas: [
          '$3 : 5$ means $\\frac{3}{8}$ of the whole',
          '$1\\ \\text{ft}^2 = 144\\ \\text{in}^2$',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the main tools for ratio, rate and unit questions',
        keyPoints: [
          'A ratio $a : b$ splits a whole into $a + b$ equal parts, so find one part first and remember that the first quantity is $\\frac{a}{a + b}$ of the whole.',
          'A proportion $\\frac{a}{b} = \\frac{c}{d}$ is solved by cross multiplication $ad = bc$, with the same units in the same positions, and a proportional relationship is $y = kx$.',
          'Rates use $d = rt$ and average speed is total distance over total time, while units are converted by multiplying by conversion factors equal to $1$, squared for area.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Two fractions are equal exactly when their \textbf{cross products} are equal:
\[ \frac{a}{b} = \frac{c}{d} \iff ad = bc \qquad (b, d \ne 0). \]
\begin{example}
$\frac{3}{4} = \frac{9}{12}$, because $3 \cdot 12 = 36 = 4 \cdot 9$.
\end{example}
\begin{example}
If $\frac{x}{5} = \frac{12}{20}$, then $20x = 60$ and $x = 3$.
\end{example}`,
      steps: [
        {
          say: r`Welcome! Ratios, rates and units are the heart of the Problem Solving and Data Analysis domain — easy points if you are systematic. We start with one fact: two fractions are equal exactly when their cross products are equal. Look: three quarters equals nine twelfths, and $3 \cdot 12 = 4 \cdot 9 = 36$.`,
          board: [
            { type: 'write', text: 'Cross products', color: BLUE },
            { type: 'formula', latex: r`\frac{a}{b} = \frac{c}{d} \iff ad = bc` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$\frac{3}{4} = \frac{9}{12}$: $3 \cdot 12 = 4 \cdot 9 = 36$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`This turns a fraction equation into a simple linear one. For $\frac{x}{5} = \frac{12}{20}$, cross multiply: $20x = 60$. One division and we are done.`,
          board: [
            { type: 'write', text: r`$\frac{x}{5} = \frac{12}{20}$` },
            { type: 'write', text: r`$20x = 5 \cdot 12 = 60$` },
          ],
        },
        {
          say: r`What is $x$? And a quick sanity check: twelve twentieths simplifies to three fifths — does your answer agree?`,
          board: [{ type: 'write', text: r`$x = \ ?$`, color: RED }],
          check: {
            question: r`If $\frac{x}{5} = \frac{12}{20}$, what is the value of $x$?`,
            choices: [r`$3$`, r`$48$`, r`$4$`, r`$\frac{1}{3}$`],
            answerIndex: 0,
            explanation: r`$20x = 60$, so $x = 3$. Check: $\frac{12}{20} = \frac{3}{5}$ ✓.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A recipe uses $3$ cups of flour for every $2$ cups of sugar. How much sugar is needed with $7.5$ cups of flour?
\end{example}
\begin{solution}
The ratio flour : sugar must stay $3 : 2$. Since $7.5 = 2.5 \cdot 3$, the recipe is scaled by $2.5$, so sugar $= 2.5 \cdot 2 = 5$ cups.
\end{solution}
Scaling keeps a \textbf{ratio} constant. The rest of the lesson makes this idea systematic.`,
      steps: [
        {
          say: r`A typical SAT situation: a recipe uses 3 cups of flour for every 2 cups of sugar. You have 7.5 cups of flour. How much sugar do you need? Guessing with decimals is slow and risky.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Recipe: flour : sugar = 3 : 2', color: BLUE },
            { type: 'write', text: '7.5 cups of flour → sugar = ?' },
          ],
        },
        {
          say: r`The key idea: scaling a recipe keeps the ratio the same. 7.5 is 2.5 times 3, so everything is multiplied by 2.5, and sugar is $2.5 \cdot 2 = 5$ cups. Today we make this kind of reasoning fast and automatic.`,
          board: [
            { type: 'write', text: r`$7.5 = 2.5 \cdot 3$ → scale factor $2.5$` },
            { type: 'write', text: r`sugar $= 2.5 \cdot 2 = 5$ cups`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. ratio */
    {
      materialLatex: r`\begin{definition}
The \textbf{ratio} of $A$ to $B$ is $a : b$ (or $\frac{a}{b}$) if $A$ and $B$ can be split into $a$ and $b$ equal \textbf{parts} of the same size. Together they form $a + b$ parts.
\end{definition}
\begin{rule}[parts method]
One part $= \dfrac{\text{total}}{a + b}$. Then $A = a$ parts and $B = b$ parts. The quantity $A$ is $\dfrac{a}{a + b}$ of the whole.
\end{rule}
\begin{example}
In a class of $40$ the ratio of boys to girls is $3 : 5$. There are $8$ parts, one part is $40 \div 8 = 5$, so there are $15$ boys and $25$ girls. Boys form $\frac{3}{8}$ of the class.
\end{example}`,
      steps: [
        {
          say: r`A ratio $a : b$ means the quantities are made of $a$ and $b$ equal parts. Example: boys to girls is 3 to 5, and there are 40 students. Draw a bar: 3 parts for boys, 5 parts for girls — 8 equal parts in total.`,
          board: [
            { type: 'newPage' },
            ...bar(-8, 3),
            ...bar(-2, 5),
            { type: 'write', text: 'boys: 3 parts | girls: 5 parts', color: BLUE },
            { type: 'write', text: r`$3 + 5 = 8$ parts $= 40$ students` },
          ],
        },
        {
          say: r`So one part is 40 divided by 8, which is 5. Boys: three parts, 15. Girls: five parts, 25. Notice also that boys are three EIGHTHS of the class — part over whole — not three fifths.`,
          board: [
            { type: 'write', text: r`one part $= 40 \div 8 = 5$` },
            { type: 'write', text: r`boys $3 \cdot 5 = 15$, girls $5 \cdot 5 = 25$`, color: GREEN },
            {
              type: 'write',
              text: r`boys are $\frac{3}{3 + 5} = \frac{3}{8}$ of the class`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Your turn with the parts method. Count the parts first, then find one part.`,
          board: [{ type: 'write', text: r`$54$ split in the ratio $2 : 7$`, color: BLUE }],
          check: {
            question: r`The number $54$ is split into two parts in the ratio $2 : 7$. What is the larger part?`,
            choices: [r`$42$`, r`$12$`, r`$47$`, r`$27$`],
            answerIndex: 0,
            explanation: r`$2 + 7 = 9$ parts, one part $= 54 \div 9 = 6$. The larger part is $7 \cdot 6 = 42$ (the smaller is $12$).`,
          },
        },
      ],
    },
    /* 4. proportion */
    {
      materialLatex: r`\begin{definition}
A \textbf{proportion} is an equation of two ratios, $\frac{a}{b} = \frac{c}{d}$. It is solved by cross multiplication: $ad = bc$.
\end{definition}
\begin{remark}
Keep the units in the same positions: $\frac{\text{notebooks}}{\text{dollars}} = \frac{\text{notebooks}}{\text{dollars}}$.
\end{remark}
\begin{example}
$5$ notebooks cost $8.75$ dollars. How much do $12$ notebooks cost?
\end{example}
\begin{solution}
$\frac{5}{8.75} = \frac{12}{x} \Rightarrow 5x = 105 \Rightarrow x = 21$ dollars. Equivalently, the unit price is $8.75 \div 5 = 1.75$ dollars and $12 \cdot 1.75 = 21$.
\end{solution}
\begin{definition}
$y$ is \textbf{proportional} to $x$ if $y = kx$ for a constant $k \ne 0$ (the constant of proportionality). Its graph is a line through the origin, and $\frac{y}{x} = k$ for every point.
\end{definition}`,
      steps: [
        {
          say: r`A proportion is an equation of two ratios. Example: 5 notebooks cost 8.75 dollars; what do 12 cost? Put notebooks on top and dollars on the bottom in BOTH fractions. Cross multiply: $5x = 12 \cdot 8.75 = 105$, so $x = 21$ dollars.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'notebooks over dollars, on both sides', color: BLUE },
            { type: 'formula', latex: r`\frac{5}{8.75} = \frac{12}{x}` },
            { type: 'write', text: r`$5x = 12 \cdot 8.75 = 105 \Rightarrow x = 21$`, color: GREEN },
          ],
        },
        {
          say: r`When $y$ is proportional to $x$, we write $y = kx$: the ratio $\frac{y}{x}$ is always the same number $k$. The graph is a straight line through the origin — here is $y = 1.75x$, the notebook price. Zero notebooks cost zero dollars.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '1.75*x', color: BLUE },
            { type: 'point', at: [4, 7], label: '(4, 7)' },
            {
              type: 'write',
              text: r`$y = kx$: line through the origin, $\frac{y}{x} = k$`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now an SAT-style one. Find the constant $k$ first, then use it.`,
          board: [
            { type: 'write', text: r`$y = kx$; $y = 14$ when $x = 4$; $x = 10$?`, color: BLUE },
          ],
          check: {
            question: r`$y$ is proportional to $x$, and $y = 14$ when $x = 4$. What is $y$ when $x = 10$?`,
            choices: [r`$35$`, r`$20$`, r`$40$`, r`$\frac{20}{7}$`],
            answerIndex: 0,
            explanation: r`$k = \frac{14}{4} = 3.5$, so $y = 3.5 \cdot 10 = 35$. The choice $20$ comes from adding $6$ to both values, which is not proportional reasoning.`,
          },
        },
      ],
    },
    /* 5. rates */
    {
      materialLatex: r`\begin{definition}
A \textbf{rate} is a ratio of two quantities with different units, such as miles per hour. A \textbf{unit rate} is the amount per one unit.
\end{definition}
\[ \text{distance} = \text{rate} \times \text{time}, \qquad d = rt. \]
\begin{example}
A car travels $150$ miles in $2.5$ hours. Its rate is $150 \div 2.5 = 60$ miles per hour, so in $4$ hours it travels $240$ miles.
\end{example}
\begin{rule}[average speed]
Average speed $= \dfrac{\text{total distance}}{\text{total time}}$. It is \emph{not} the average of the speeds.
\end{rule}
\begin{example}
A driver goes $120$ miles at $60$ mph and returns at $40$ mph. Time: $2 + 3 = 5$ hours, distance $240$ miles, average speed $\frac{240}{5} = 48$ mph (not $50$).
\end{example}`,
      steps: [
        {
          say: r`A rate compares different units — miles per hour, dollars per pound, pages per minute. The unit rate is the amount for ONE unit, and it is usually the fastest route. A car goes 150 miles in 2.5 hours: that is 60 miles per hour, so in 4 hours, 240 miles.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$d = rt$`, color: BLUE },
            { type: 'box', color: RED },
            { type: 'write', text: r`$r = 150 \div 2.5 = 60$ mph` },
            { type: 'write', text: r`$d = 60 \cdot 4 = 240$ miles`, color: GREEN },
          ],
        },
        {
          say: r`Now an SAT favourite. Drive 120 miles at 60 miles per hour, return at 40. Average speed is 50? No! The trip there takes 2 hours, back takes 3 hours. Total 240 miles in 5 hours — 48 miles per hour. You spend more time at the slow speed.`,
          board: [
            { type: 'write', text: r`there: $120 \div 60 = 2$ h; back: $120 \div 40 = 3$ h` },
            { type: 'write', text: r`average $= \frac{240}{5} = 48$ mph (not 50!)`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Your turn. Find the unit rate first — pages per minute — then the time.`,
          board: [{ type: 'write', text: '45 pages in 3 min; 300 pages takes?', color: BLUE }],
          check: {
            question: r`A printer prints $45$ pages in $3$ minutes. At this rate, how many minutes does it take to print $300$ pages?`,
            choices: [r`$20$`, r`$15$`, r`$100$`, r`$4500$`],
            answerIndex: 0,
            explanation: r`Unit rate: $45 \div 3 = 15$ pages per minute. Time: $300 \div 15 = 20$ minutes.`,
          },
        },
      ],
    },
    /* 6. units */
    {
      materialLatex: r`\begin{rule}[conversion factors]
Multiply by fractions equal to $1$, such as $\frac{3600\ \text{s}}{1\ \text{h}}$ or $\frac{1\ \text{km}}{1000\ \text{m}}$, arranged so that unwanted units cancel.
\end{rule}
\begin{example}
\[ 15\ \frac{\text{m}}{\text{s}} \cdot \frac{3600\ \text{s}}{1\ \text{h}} \cdot \frac{1\ \text{km}}{1000\ \text{m}} = \frac{15 \cdot 3600}{1000}\ \frac{\text{km}}{\text{h}} = 54\ \frac{\text{km}}{\text{h}}. \]
In general $1\ \text{m/s} = 3.6\ \text{km/h}$; for example $72\ \text{km/h} = 72 \div 3.6 = 20\ \text{m/s}$.
\end{example}
\begin{remark}[square and cubic units]
Since $1\ \text{ft} = 12\ \text{in}$, we get $1\ \text{ft}^2 = 12^2 = 144\ \text{in}^2$ and $1\ \text{ft}^3 = 12^3 = 1728\ \text{in}^3$. Likewise $1\ \text{yd}^2 = 9\ \text{ft}^2$, so $3\ \text{yd}^2 = 27\ \text{ft}^2$.
\end{remark}`,
      steps: [
        {
          say: r`Unit conversion, the professional way: multiply by fractions that equal 1, and cancel units like numbers. Convert 15 meters per second to kilometers per hour: seconds cancel, meters cancel, and we are left with kilometers per hour.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Conversion factors = fractions equal to 1', color: BLUE },
            {
              type: 'formula',
              latex: r`15\,\frac{\text{m}}{\text{s}} \cdot \frac{3600\,\text{s}}{1\,\text{h}} \cdot \frac{1\,\text{km}}{1000\,\text{m}}`,
            },
            { type: 'write', text: r`$= \frac{15 \cdot 3600}{1000} = 54$ km/h`, color: GREEN },
          ],
        },
        {
          say: r`A handy shortcut: 1 meter per second is 3.6 kilometers per hour. So m/s to km/h — multiply by 3.6; km/h to m/s — divide by 3.6. For example, 72 kilometers per hour is 20 meters per second.`,
          board: [
            { type: 'write', text: r`$1$ m/s $= 3.6$ km/h`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$72$ km/h $= 72 \div 3.6 = 20$ m/s` },
          ],
        },
        {
          say: r`Careful with area! A square foot is 12 inches by 12 inches, so it holds $12^2 = 144$ square inches, not 12. Let me draw a square yard: 3 feet by 3 feet makes 9 square feet. So 3 square yards is 27 square feet.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [3, 3],
                [-3, 3],
              ],
            },
            { type: 'line', from: [-1, -3], to: [-1, 3] },
            { type: 'line', from: [1, -3], to: [1, 3] },
            { type: 'line', from: [-3, -1], to: [3, -1] },
            { type: 'line', from: [-3, 1], to: [3, 1] },
            { type: 'write', text: r`$1\ \text{yd}^2 = 3 \cdot 3 = 9\ \text{ft}^2$`, color: BLUE },
            { type: 'write', text: r`$1\ \text{ft}^2 = 12^2 = 144\ \text{in}^2$`, color: RED },
          ],
        },
        {
          say: r`Try it with metric units. One meter is 100 centimeters. How many square centimeters are in 2 square meters?`,
          board: [{ type: 'write', text: r`$2\ \text{m}^2 = \ ?\ \text{cm}^2$`, color: BLUE }],
          check: {
            question: r`How many square centimeters are in $2$ square meters? ($1$ m $= 100$ cm)`,
            choices: [r`$20000$`, r`$200$`, r`$2000$`, r`$200000$`],
            answerIndex: 0,
            explanation: r`$1\ \text{m}^2 = 100^2 = 10000\ \text{cm}^2$, so $2\ \text{m}^2 = 20000\ \text{cm}^2$. The answer $200$ uses the linear factor $100$ instead of $100^2$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
A car travels $180$ km in $3$ hours. At the same rate, how far does it travel in $5$ hours?
\end{example}
\begin{solution}
Rate $180 \div 3 = 60$ km/h, distance $60 \cdot 5 = 300$ km.
\end{solution}
\begin{example}
The ratio of boys to girls in a class is $3 : 5$, and there are $12$ more girls than boys. How many students are in the class?
\end{example}
\begin{solution}
The difference is $5 - 3 = 2$ parts $= 12$, so one part is $6$ and the class has $8 \cdot 6 = 48$ students.
\end{solution}
\begin{example}
A car gets $30$ miles per gallon, and gas costs $3.60$ dollars per gallon. What does gas for a $450$-mile trip cost?
\end{example}
\begin{solution}
\[ 450\ \text{mi} \cdot \frac{1\ \text{gal}}{30\ \text{mi}} \cdot \frac{3.60\ \text{dollars}}{1\ \text{gal}} = 15 \cdot 3.60 = 54\ \text{dollars}. \]
\end{solution}
\begin{example}[SAT hard]
If $a : b = 2 : 3$ and $b : c = 4 : 5$, find $a : b : c$.
\end{example}
\begin{solution}
Make the $b$-values equal: the least common multiple of $3$ and $4$ is $12$. Then $a : b = 8 : 12$ and $b : c = 12 : 15$, so $a : b : c = 8 : 12 : 15$.
\end{solution}
\begin{example}[density]
Aluminum has density $2.7\ \text{g/cm}^3$. The mass of a $40\ \text{cm}^3$ block is $2.7 \cdot 40 = 108$ g.
\end{example}`,
      steps: [
        {
          say: r`The example ladder. First: a car travels 180 km in 3 hours; how far in 5 hours? Unit rate: 60 km per hour. Then $60 \cdot 5 = 300$ km. Unit rate first — always the safest route.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) 180 km in 3 h; 5 h → ?', color: BLUE },
            { type: 'write', text: r`$180 \div 3 = 60$ km/h` },
            { type: 'write', text: r`$60 \cdot 5 = 300$ km`, color: GREEN },
          ],
        },
        {
          say: r`Second: boys to girls is 3 to 5, and there are 12 more girls. The difference between them is $5 - 3 = 2$ parts, and those two parts are 12 students. So one part is 6, and the whole class is 8 parts: 48 students.`,
          board: [
            { type: 'write', text: '2) boys : girls = 3 : 5, girls − boys = 12', color: BLUE },
            { type: 'write', text: r`$5 - 3 = 2$ parts $= 12 \Rightarrow$ part $= 6$` },
            { type: 'write', text: r`total $= 8 \cdot 6 = 48$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Third, a multi-step cost question. 450 miles at 30 miles per gallon is 15 gallons; at 3.60 dollars per gallon that is 54 dollars. Chain the factors so the units cancel: miles, then gallons, then dollars. Now you try a similar one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) 450 mi, 30 mi/gal, 3.60 dollars/gal', color: BLUE },
            {
              type: 'formula',
              latex: r`450\,\text{mi} \cdot \frac{1\,\text{gal}}{30\,\text{mi}} \cdot \frac{3.60}{1\,\text{gal}} = 54`,
            },
          ],
          check: {
            question: r`A car gets $25$ miles per gallon, and gas costs $4$ dollars per gallon. How many dollars does gas for a $300$-mile trip cost?`,
            choices: [r`$48$`, r`$12$`, r`$30$`, r`$75$`],
            answerIndex: 0,
            explanation: r`$300 \div 25 = 12$ gallons, and $12 \cdot 4 = 48$ dollars. The choice $12$ is the number of gallons, not the cost.`,
          },
        },
        {
          say: r`SAT-hard: $a : b = 2 : 3$ and $b : c = 4 : 5$. The $b$ is 3 parts in one ratio and 4 in the other, so the parts are different sizes. Rescale both so that $b$ is the same: twelve. Then $a : b = 8 : 12$ and $b : c = 12 : 15$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $a : b = 2 : 3$, $b : c = 4 : 5$`, color: BLUE },
            { type: 'write', text: r`make $b$ equal: $\text{lcm}(3, 4) = 12$` },
            { type: 'write', text: r`$a : b = 8 : 12$, $b : c = 12 : 15$` },
            { type: 'write', text: r`$a : b : c = 8 : 12 : 15$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Same technique, your turn. Make the middle quantity match, then read off the ratio of the first to the last.`,
          board: [
            { type: 'write', text: r`$x : y = 3 : 4$, $y : z = 6 : 5$; $x : z = ?$`, color: BLUE },
          ],
          check: {
            question: r`If $x : y = 3 : 4$ and $y : z = 6 : 5$, what is $x : z$?`,
            choices: [r`$9 : 10$`, r`$3 : 5$`, r`$4 : 5$`, r`$10 : 9$`],
            answerIndex: 0,
            explanation: r`$\text{lcm}(4, 6) = 12$: $x : y = 9 : 12$ and $y : z = 12 : 10$. So $x : z = 9 : 10$. The choice $3 : 5$ ignores that $y$ has different sizes in the two ratios.`,
          },
        },
        {
          say: r`Last rung: density is just a rate — grams per cubic centimeter. Aluminum has density 2.7 grams per cubic centimeter, so a 40 cubic centimeter block has mass $2.7 \cdot 40 = 108$ grams. Mass equals density times volume, exactly like distance equals rate times time.`,
          board: [
            {
              type: 'write',
              text: r`5) density $2.7\ \text{g/cm}^3$, $V = 40\ \text{cm}^3$`,
              color: BLUE,
            },
            { type: 'write', text: r`$m = 2.7 \cdot 40 = 108$ g`, color: GREEN },
            { type: 'write', text: r`mass = density × volume (like $d = rt$)` },
          ],
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: an upside-down proportion]
Flour : sugar $= 3 : 2$; how much flour goes with $6$ cups of sugar? Wrong: $\frac{3}{2} = \frac{6}{x}$ gives $x = 4$. Correct: $\frac{3}{2} = \frac{x}{6}$ (flour over sugar on both sides), so $x = 9$.
\end{remark}
\begin{remark}[mistake 2: part-to-part versus part-to-whole]
If boys : girls $= 3 : 5$, boys are $\frac{3}{8}$ of the class, not $\frac{3}{5}$.
\end{remark}
\begin{remark}[mistake 3: averaging speeds]
Average speed $=$ total distance $\div$ total time. Equal distances at $60$ and $40$ mph give $48$ mph, not $50$.
\end{remark}
\begin{remark}[mistake 4: square units]
$1\ \text{ft}^2 = 144\ \text{in}^2$, not $12\ \text{in}^2$: square the conversion factor for area, cube it for volume.
\end{remark}`,
      steps: [
        {
          say: r`Now the traps. Trap one: the upside-down proportion. Flour to sugar is 3 to 2; how much flour for 6 cups of sugar? Writing $\frac{3}{2} = \frac{6}{x}$ mixes flour and sugar positions and gives 4 — less flour than sugar, which is absurd. Flour over sugar on both sides gives 9.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{3}{2} = \frac{6}{x} \Rightarrow x = 4$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$\frac{\text{flour}}{\text{sugar}}$: $\frac{3}{2} = \frac{x}{6} \Rightarrow x = 9$ ✓`,
              color: GREEN,
            },
            { type: 'write', text: 'same units in the same positions!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Trap two: part-to-part versus part-to-whole — boys to girls 3 to 5 means boys are three eighths of the class. Trap three: averaging speeds — use total distance over total time. Trap four: area — square the conversion factor, 144 square inches in a square foot.`,
          board: [
            { type: 'write', text: r`$3 : 5$ → boys $= \frac{3}{8}$ of all, not $\frac{3}{5}$` },
            { type: 'write', text: 'average speed = total distance ÷ total time' },
            { type: 'write', text: r`area: $\times 12^2$, volume: $\times 12^3$` },
          ],
        },
        {
          say: r`Check yourself on trap two. It is the most common one on the SAT, because the wrong fraction is always among the choices.`,
          board: [{ type: 'write', text: 'red : blue marbles = 2 : 3', color: BLUE }],
          check: {
            question: r`A bag contains only red and blue marbles in the ratio $2 : 3$. What fraction of the marbles are red?`,
            choices: [r`$\frac{2}{5}$`, r`$\frac{2}{3}$`, r`$\frac{3}{5}$`, r`$\frac{1}{2}$`],
            answerIndex: 0,
            explanation: r`There are $2 + 3 = 5$ parts, and red has $2$ of them: $\frac{2}{5}$. The fraction $\frac{2}{3}$ compares red to blue, not red to all marbles.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ratio $a : b$: $a + b$ equal parts; one part $=$ total $\div (a + b)$; the first quantity is $\frac{a}{a + b}$ of the whole.
\item Proportion: $\frac{a}{b} = \frac{c}{d} \iff ad = bc$, with the same units in the same positions.
\item Proportional relationship: $y = kx$, a line through the origin.
\item Rates: find the unit rate; $d = rt$; average speed $=$ total distance $\div$ total time.
\item Units: multiply by conversion factors equal to $1$; $1$ m/s $= 3.6$ km/h; square the factor for area.
\end{itemize}
\textbf{Next topic:} percentages — a percent is just a ratio out of $100$.`,
      steps: [
        {
          say: r`Let us sum up. For a ratio, count the parts and find one part first. For a proportion, cross multiply — with the same units in the same positions. A proportional relationship is $y = kx$, a line through the origin.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$a : b$ → $a + b$ parts; first is $\frac{a}{a + b}$ of all` },
            { type: 'write', text: r`$\frac{a}{b} = \frac{c}{d} \iff ad = bc$` },
            { type: 'write', text: r`proportional: $y = kx$` },
          ],
        },
        {
          say: r`For rates, go through the unit rate, and remember that average speed is total distance over total time. For units, chain conversion factors so the units cancel, and square them for area. Next topic: percentages. Well done!`,
          board: [
            { type: 'write', text: r`$d = rt$; average = total ÷ total` },
            { type: 'write', text: r`$1$ m/s $= 3.6$ km/h; area: square the factor`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
