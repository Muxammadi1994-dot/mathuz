import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 5. Decimals, operations with decimals and percentages — golden lesson model. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s4',
  locale: 'en',
  grade: 5,
  plan: {
    title: 'Decimals and percentages',
    objectives: [
      'Can write a fraction with denominator 10, 100 or 1000 as a decimal and read its place values',
      'Can compare and round decimals',
      'Can add, subtract, multiply and divide decimals',
      'Understands that a percent means one hundredth and can find a percentage of a number',
      'Can solve discount and price-change problems using decimals',
    ],
    prerequisites: [
      'Fractions: numerator and denominator',
      'Simplifying fractions and changing to a new denominator',
      'Column addition, multiplication and division of whole numbers',
      'Units of length: m, dm, cm',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: fractions with denominator 10, 100',
        goal: 'Refresh fractions, numerator, denominator and changing to a new denominator',
        keyPoints: [
          'A fraction shows how many equal parts of a whole are taken',
          'A fraction can be rewritten with denominator 10 or 100',
          '1/2 = 5/10 = 50/100',
        ],
        exampleIdeas: ['3/10', '1/2 = 5/10', '4/5 = 8/10'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need them?',
        goal: 'Show decimals and percentages in everyday life',
        keyPoints: [
          'Height 1.45 m, bread 0.5 kg — decimals are everywhere',
          'A "20% off" sign in a shop — how much do we save?',
        ],
        exampleIdeas: ['1.45 m', '50 000 sum, 20% off'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Tenths inside a metre',
        goal: 'Split a metre into 10 and 100 parts so students notice decimal place values themselves',
        keyPoints: [
          '1 dm = 1/10 m = 0.1 m',
          '1 cm = 1/100 m = 0.01 m',
          '3 m 25 cm = 3.25 m: after the point come tenths, then hundredths',
        ],
        exampleIdeas: ['0.3 m', '3.25 m', '1 m 7 cm = 1.07 m'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Decimals: writing, comparing, rounding',
        goal: 'Definition of a decimal, place values, trailing zeros, rules for comparing and rounding',
        keyPoints: [
          'As many digits after the point as zeros in the denominator',
          'Adding zeros at the end does not change the value: 0.5 = 0.50',
          'Comparing: first the whole part, then place by place',
          'Rounding: if the next digit is 5 or more, round up',
        ],
        exampleIdeas: ['23/100 = 0.23', '3 5/1000 = 3.005', '0.7 > 0.65', '2.347 ≈ 2.35'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Operations with decimals',
        goal: 'How to carry out the four operations',
        keyPoints: [
          'Adding/subtracting: line up the decimal points, fill places with zeros',
          'Multiplying: multiply without the points, then count the decimal places',
          'Dividing: move the points until the divisor is a whole number',
          'Multiplying by 10, 100 — moving the point to the right',
        ],
        exampleIdeas: ['4.7 + 2.35 = 7.05', '2.5 · 1.4 = 3.5', '7.2 ÷ 0.9 = 8', '3.14 · 100 = 314'],
      },
      {
        id: 'percent',
        kind: 'define',
        title: 'A percent is one hundredth',
        goal: 'Understand a percent as a hundredth and find a percentage of a number',
        keyPoints: [
          '1% = 1/100 = 0.01',
          '50% = 1/2, 25% = 1/4, 10% = 1/10',
          'To find p% of a number, multiply the number by p/100',
          'Increasing by p% — multiplying by (1 + p/100)',
        ],
        exampleIdeas: ['25% = 0.25', '25% of 60 = 15', '15% of 200 = 30'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: adding/subtracting → multiplying → dividing → discount → successive changes',
        keyPoints: [
          'Shopping total and change',
          'Multiplying and dividing',
          'A discount problem',
          'A price that goes up and then down',
        ],
        exampleIdeas: [
          '4.7 + 2.35 = 7.05; 10 − 7.05 = 2.95',
          '2.5 · 1.4 = 3.5',
          '7.2 ÷ 0.9 = 8',
          '80 000 sum, 15% off → 68 000 sum',
          '40 000 sum, +10%, then −10% → 39 600 sum',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Writing 0.2 · 0.3 = 0.6',
          'Thinking 0.7 < 0.65',
          'Lining numbers up on the right when adding',
          'Writing 5% as 0.5',
        ],
        exampleIdeas: ['0.2 · 0.3 = 0.06', '0.70 > 0.65', '3.5 + 1.25 = 4.75', '5% = 0.05'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main rules together and link them to the next topics',
        keyPoints: [
          'In a decimal, the places after the point stand for tenths, hundredths and thousandths, and zeros at the end do not change the value.',
          'When adding and subtracting, the decimal points are lined up; when multiplying, we count the decimal places; when dividing, we move the point until the divisor is a whole number.',
          'A percent is one hundredth of a number: to find p percent of a number, we multiply it by p/100.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A \textbf{fraction} shows how many equal parts of a whole are taken: $\frac{3}{10}$ means the whole is split into $10$ equal parts and $3$ of them are taken.
\begin{rule}
If we multiply the numerator and denominator of a fraction by the same whole number, the fraction does not change:
\[ \frac{1}{2} = \frac{5}{10} = \frac{50}{100}, \qquad \frac{4}{5} = \frac{8}{10}. \]
\end{rule}
Today we work with fractions whose denominators are $10, 100, 1000, \dots$ — there is a very handy, short way to write them.`,
      steps: [
        {
          say: r`Hello! Today we learn a really useful topic — decimals and percentages. First, let's remember: what does three tenths mean? We split the whole into ten equal parts and took three. Look, on the strip on the board three parts are marked in red.`,
          board: [
            { type: 'write', text: r`$\frac{3}{10}$: 3 of 10 equal parts`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [5, -3],
                [5, -1],
                [-5, -1],
              ],
            },
            { type: 'line', from: [-4, -3], to: [-4, -1] },
            { type: 'line', from: [-3, -3], to: [-3, -1] },
            { type: 'line', from: [-2, -3], to: [-2, -1] },
            { type: 'line', from: [-1, -3], to: [-1, -1] },
            { type: 'line', from: [0, -3], to: [0, -1] },
            { type: 'line', from: [1, -3], to: [1, -1] },
            { type: 'line', from: [2, -3], to: [2, -1] },
            { type: 'line', from: [3, -3], to: [3, -1] },
            { type: 'line', from: [4, -3], to: [4, -1] },
            { type: 'line', from: [-5, -3], to: [-2, -3], color: RED },
          ],
        },
        {
          say: r`Let's remember one more thing: if we multiply the numerator and denominator by the same number, the fraction doesn't change. For example, one half is five tenths, or fifty hundredths. Go on, try it: write four fifths as a fraction with denominator ten.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Changing to a new denominator', color: BLUE },
            { type: 'formula', latex: r`\frac{1}{2} = \frac{5}{10} = \frac{50}{100}` },
            { type: 'write', text: r`$\frac{4}{5} = \frac{?}{10}$`, color: RED },
          ],
          check: {
            question: r`Write $\frac{4}{5}$ as a fraction with denominator $10$.`,
            choices: [r`$\frac{8}{10}$`, r`$\frac{4}{10}$`, r`$\frac{5}{10}$`, r`$\frac{9}{10}$`],
            answerIndex: 0,
            explanation: r`Multiply the numerator and denominator by $2$: $\frac{4\cdot 2}{5\cdot 2} = \frac{8}{10}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Look around: your height is $1.45$ m, a loaf of bread is $0.5$ kg, petrol is sold by the litre, a speed is $0.8$ m/s... These are \textbf{decimals}.
\begin{example}[discount]
A shirt costs $50\,000$ sum. The sign in the shop says "$20\%$ off". How much does the shirt cost now?
\end{example}
To answer this question we need to know what decimals and \textbf{percentages} are.`,
      steps: [
        {
          say: r`Now let's look around. The doctor measures you and says one point four five metres. In the shop we buy half a kilogram of bread, and the scales show zero point five. These numbers with a point are decimals, and they're everywhere!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Decimals in real life', color: BLUE },
            { type: 'write', text: r`Height: $1.45$ m` },
            { type: 'write', text: r`Bread: $0.5$ kg` },
            { type: 'write', text: r`Petrol: $10.5$ litres` },
          ],
        },
        {
          say: r`Now a question. A shirt costs fifty thousand sum, and the shop sign says twenty percent off. How much will you pay? Have a think — by the end of the lesson you'll solve problems like this easily.`,
          board: [
            { type: 'write', text: r`Shirt: $50\,000$ sum` },
            { type: 'write', text: r`$20\%$ off. What is the price?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`If we divide a one-metre ruler into $10$ equal parts, each part is $1$ dm:
\[ 1\ \text{dm} = \frac{1}{10}\ \text{m} = 0.1\ \text{m}. \]
If we divide each decimetre into $10$ again, the metre is split into $100$ centimetres:
\[ 1\ \text{cm} = \frac{1}{100}\ \text{m} = 0.01\ \text{m}. \]
So $3$ m $25$ cm $= 3 + \frac{2}{10} + \frac{5}{100} = 3\frac{25}{100}$ m $= 3.25$ m. The first digit after the decimal point is the \textbf{tenths}, the second is the \textbf{hundredths}.`,
      steps: [
        {
          say: r`Let's discover decimals ourselves. On the board is a strip one metre long, and I've split it into ten equal parts — each part is one decimetre. One part is one tenth of a metre, and for short we write it as zero point one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1 m = 10 dm`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -1],
                [5, -1],
                [5, 1],
                [-5, 1],
              ],
            },
            { type: 'line', from: [-4, -1], to: [-4, 1] },
            { type: 'line', from: [-3, -1], to: [-3, 1] },
            { type: 'line', from: [-2, -1], to: [-2, 1] },
            { type: 'line', from: [-1, -1], to: [-1, 1] },
            { type: 'line', from: [0, -1], to: [0, 1] },
            { type: 'line', from: [1, -1], to: [1, 1] },
            { type: 'line', from: [2, -1], to: [2, 1] },
            { type: 'line', from: [3, -1], to: [3, 1] },
            { type: 'line', from: [4, -1], to: [4, 1] },
            { type: 'line', from: [-5, -1], to: [-4, -1], color: RED },
            { type: 'write', text: r`$1$ dm $= \frac{1}{10}$ m $= 0.1$ m`, color: GREEN },
          ],
        },
        {
          say: r`Now we split each decimetre into ten parts again — that gives centimetres. There are one hundred centimetres in a metre, so one centimetre is one hundredth of a metre, that is zero point zero one. Look: now there are two digits after the point.`,
          board: [
            { type: 'write', text: r`$1$ cm $= \frac{1}{100}$ m $= 0.01$ m`, color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$3$ m $25$ cm $= 3 + \frac{2}{10} + \frac{5}{100}$` },
            { type: 'write', text: r`$= 3\frac{25}{100}$ m $= 3.25$ m`, color: GREEN },
          ],
        },
        {
          say: r`Did you spot the rule? The first digit after the point stands for tenths, the second for hundredths. Now you tell me: one metre seven centimetres is how many metres? Careful, seven centimetres is seven hundredths!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Place values', color: BLUE },
            { type: 'write', text: r`$3.25$: $3$ — ones, $2$ — tenths, $5$ — hundredths` },
            { type: 'write', text: r`$1$ m $7$ cm $= \ ?$ m`, color: RED },
          ],
          check: {
            question: r`Write $1$ m $7$ cm in metres.`,
            choices: [r`$1.07$ m`, r`$1.7$ m`, r`$1.007$ m`, r`$17$ m`],
            answerIndex: 0,
            explanation: r`$7$ cm $= \frac{7}{100}$ m — that is the hundredths place, with $0$ in the tenths place: $1.07$ m.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Writing a fraction with denominator $10, 100, 1000, \dots$ using a decimal point is called a \textbf{decimal}. Before the point is the whole-number part, after the point is the fractional part.
\end{definition}
\[ \frac{7}{10} = 0.7, \qquad \frac{23}{100} = 0.23, \qquad 3\frac{5}{1000} = 3.005. \]
\begin{rule}
There are as many digits after the point as there are zeros in the denominator. If there are not enough digits, zeros are written straight after the point: $\frac{5}{1000} = 0.005$.
\end{rule}
\begin{property}
Adding zeros to the end of a decimal, or removing zeros from the end, does not change its value: $0.5 = 0.50 = 0.500$.
\end{property}
\begin{rule}[comparing]
First compare the whole-number parts; if they are equal, make the number of decimal places the same by adding zeros and compare place by place: $0.7 = 0.70 > 0.65$.
\end{rule}
\begin{rule}[rounding]
If the digit after the last place you keep is $5$ or more, increase the last kept digit by $1$; otherwise leave it: $2.347 \approx 2.35$, $\ 4.82 \approx 4.8$.
\end{rule}`,
      steps: [
        {
          say: r`Now the exact definition. If we write a fraction with denominator ten, a hundred or a thousand using a point, we get a decimal. The key rule: as many digits after the point as zeros in the denominator. Three and five thousandths has three zeros in the denominator, so three digits after the point: three point zero zero five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Decimals', color: BLUE },
            { type: 'formula', latex: r`\frac{7}{10} = 0.7 \qquad \frac{23}{100} = 0.23` },
            { type: 'formula', latex: r`3\frac{5}{1000} = 3.005` },
            {
              type: 'write',
              text: 'Digits after the point = zeros in the denominator',
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`An important property: adding a zero to the end of a decimal doesn't change its value. Zero point five is fifty hundredths — still exactly a half. This really helps with comparing: we make the number of decimal places equal and compare them like ordinary numbers.`,
          board: [
            { type: 'write', text: r`$0.5 = 0.50 = 0.500$`, color: GREEN },
            { type: 'write', text: 'Comparing: whole part first, then places', color: BLUE },
            { type: 'write', text: r`$0.7 \ \text{and}\ 0.65$: $\ 0.70 > 0.65$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now rounding. Let's round two point three four seven to the nearest hundredth: the next digit is seven, which is five or more, so the four goes up to five. Here's a question for you: which comparison is correct?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Rounding', color: BLUE },
            { type: 'write', text: r`$2.34\underline{7} \approx 2.35$ ($7 \ge 5$, round up)` },
            { type: 'write', text: r`$4.8\underline{2} \approx 4.8$ ($2 < 5$, stays the same)` },
            { type: 'write', text: r`$0.8 \ ? \ 0.79$`, color: RED },
          ],
          check: {
            question: r`Which statement is correct?`,
            choices: [r`$0.8 > 0.79$`, r`$0.8 < 0.79$`, r`$0.8 = 0.79$`],
            answerIndex: 0,
            explanation: r`Add a zero to even them up: $0.80$ and $0.79$. In the tenths place $8 > 7$, so $0.8 > 0.79$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[adding and subtracting]
Write the numbers so that the \textbf{decimal points are lined up}, make the number of decimal places equal with zeros, calculate as with whole numbers, and put the point in the answer in the same column:
\[ 4.7 + 2.35 = 4.70 + 2.35 = 7.05. \]
\end{rule}
\begin{rule}[multiplying]
Multiply ignoring the decimal points, then count the total number of digits after the points in both factors, and mark off that many digits from the right in the answer:
\[ 2.5\cdot 1.4:\quad 25\cdot 14 = 350 \ \Rightarrow\ 3.50 = 3.5. \]
\end{rule}
\begin{rule}[dividing]
Move the decimal point in both the dividend and the divisor the same number of places to the right until the divisor is a whole number:
\[ 7.2 \div 0.9 = 72 \div 9 = 8. \]
\end{rule}
\begin{remark}
Multiplying by $10, 100, 1000$ moves the point $1, 2, 3$ places to the right; dividing moves it to the left: $3.14\cdot 100 = 314$, $\ 5.6 \div 10 = 0.56$.
\end{remark}`,
      steps: [
        {
          say: r`Now the operations. The most important rule for adding: the decimal points must be lined up! Let's add four point seven and two point three five. We write a zero after the seven, then add them like ordinary numbers: seven point zero five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Adding: line up the decimal points', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{r} 4.70 \\ +\,2.35 \\ \hline 7.05 \end{array}`,
            },
            { type: 'write', text: r`$4.7 + 2.35 = 7.05$`, color: GREEN },
          ],
        },
        {
          say: r`When multiplying, we forget about the point at first. Twenty-five times fourteen is three hundred fifty. Now we count: two point five has one decimal place, one point four has one, so two places in total. We mark off two digits from the right: three point five.`,
          board: [
            { type: 'write', text: r`$2.5\cdot 1.4$`, color: BLUE },
            { type: 'write', text: r`$25\cdot 14 = 350$` },
            { type: 'write', text: r`$1 + 1 = 2$ decimal places: $3.50 = 3.5$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`When dividing, we turn the divisor into a whole number: we move the point one place to the right in both numbers. Seven point two divided by zero point nine is the same as seventy-two divided by nine, which is eight. Now you: multiply zero point two by zero point three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$7.2 \div 0.9 = 72 \div 9 = 8$`, color: GREEN },
            { type: 'write', text: r`$3.14\cdot 100 = 314$, $\ 5.6 \div 10 = 0.56$` },
            { type: 'write', text: r`$0.2\cdot 0.3 = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $0.2\cdot 0.3$?`,
            choices: [r`$0.06$`, r`$0.6$`, r`$6$`, r`$0.006$`],
            answerIndex: 0,
            explanation: r`$2\cdot 3 = 6$, and the factors have $2$ decimal places in total: $0.06$.`,
          },
        },
      ],
    },
    /* 6. percent */
    {
      materialLatex: r`\begin{definition}
One hundredth of a number is called a \textbf{percent} and is written with the sign $\%$:
\[ 1\% = \frac{1}{100} = 0.01, \qquad p\% = \frac{p}{100}. \]
\end{definition}
Common percentages: $50\% = \frac{1}{2}$, $\ 25\% = \frac{1}{4}$, $\ 10\% = \frac{1}{10}$, $\ 100\%$ is the whole amount.
\begin{rule}
To find $p\%$ of a number, multiply it by $\frac{p}{100}$ (as a decimal): $25\%$ of $60$ $= 60\cdot 0.25 = 15$.
\end{rule}
\begin{rule}[change]
If a price goes up by $p\%$, the new price $=$ old price $\cdot \left(1 + \frac{p}{100}\right)$; if it goes down by $p\%$, multiply by $\left(1 - \frac{p}{100}\right)$.
\end{rule}`,
      steps: [
        {
          say: r`Now percentages. Percent means one hundredth. I've split the square on the board into a hundred little squares; one little square is one percent. Inside the red frame there are twenty-five little squares — that's twenty-five percent, or a quarter of the square.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1\% = \frac{1}{100} = 0.01$`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -6],
                [4, -6],
                [4, 2],
                [-4, 2],
              ],
            },
            { type: 'line', from: [-3.2, -6], to: [-3.2, 2] },
            { type: 'line', from: [-2.4, -6], to: [-2.4, 2] },
            { type: 'line', from: [-1.6, -6], to: [-1.6, 2] },
            { type: 'line', from: [-0.8, -6], to: [-0.8, 2] },
            { type: 'line', from: [0, -6], to: [0, 2] },
            { type: 'line', from: [0.8, -6], to: [0.8, 2] },
            { type: 'line', from: [1.6, -6], to: [1.6, 2] },
            { type: 'line', from: [2.4, -6], to: [2.4, 2] },
            { type: 'line', from: [3.2, -6], to: [3.2, 2] },
            { type: 'line', from: [-4, -5.2], to: [4, -5.2] },
            { type: 'line', from: [-4, -4.4], to: [4, -4.4] },
            { type: 'line', from: [-4, -3.6], to: [4, -3.6] },
            { type: 'line', from: [-4, -2.8], to: [4, -2.8] },
            { type: 'line', from: [-4, -2], to: [4, -2] },
            { type: 'line', from: [-4, -1.2], to: [4, -1.2] },
            { type: 'line', from: [-4, -0.4], to: [4, -0.4] },
            { type: 'line', from: [-4, 0.4], to: [4, 0.4] },
            { type: 'line', from: [-4, 1.2], to: [4, 1.2] },
            { type: 'line', from: [-4, -2], to: [0, -2], color: RED },
            { type: 'line', from: [0, -2], to: [0, 2], color: RED },
            { type: 'line', from: [0, 2], to: [-4, 2], color: RED },
            { type: 'line', from: [-4, 2], to: [-4, -2], color: RED },
            {
              type: 'write',
              text: r`$25\% = \frac{25}{100} = \frac{1}{4} = 0.25$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`So to find a percentage of a number, we multiply it by a decimal. Twenty-five percent of sixty: multiply sixty by zero point two five and we get fifteen. Check: a quarter of sixty is fifteen too!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$p\%$ of a number $=$ number $\cdot \frac{p}{100}$`,
              color: RED,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$25\%$ of $60$: $60\cdot 0.25 = 15$` },
            { type: 'write', text: r`$50\% = \frac{1}{2}$, $\ 10\% = \frac{1}{10}$` },
          ],
        },
        {
          say: r`Now back to the discount problem. Twenty percent of fifty thousand sum is ten thousand sum, so the shirt costs forty thousand sum. There's a shortcut too: if the price drops by twenty percent, eighty percent of it is left. Now you calculate!`,
          board: [
            { type: 'write', text: r`$50\,000\cdot 0.2 = 10\,000$ sum off` },
            { type: 'write', text: r`$50\,000 - 10\,000 = 40\,000$ sum`, color: GREEN },
            { type: 'write', text: r`Shortcut: $50\,000\cdot 0.8 = 40\,000$`, color: GREEN },
            { type: 'write', text: r`$15\%$ of $200$ $= \ ?$`, color: RED },
          ],
          check: {
            question: r`Find $15\%$ of $200$.`,
            choices: ['$30$', '$15$', '$3$', '$300$'],
            answerIndex: 0,
            explanation: r`$15\% = 0.15$; $\ 200\cdot 0.15 = 30$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}[shopping]
A notebook costs $4.7$ thousand sum and a pen costs $2.35$ thousand sum. We gave the shop assistant $10$ thousand sum. How much change do we get?
\end{example}
\begin{solution}
$4.70 + 2.35 = 7.05$ thousand sum; $\ 10.00 - 7.05 = 2.95$ thousand sum change.
\end{solution}
\begin{example}
What is the area of a carpet $2.5$ m long and $1.4$ m wide? $7.2$ kg of apples were packed into $0.9$ kg bags. How many bags?
\end{example}
\begin{solution}
$2.5\cdot 1.4 = 3.5$ m$^2$. $\ 7.2 \div 0.9 = 72 \div 9 = 8$ bags.
\end{solution}
\begin{example}[discount]
Trainers cost $80\,000$ sum. The discount is $15\%$. Find the new price.
\end{example}
\begin{solution}
Discount: $80\,000\cdot 0.15 = 12\,000$ sum. New price: $80\,000 - 12\,000 = 68\,000$ sum.
\end{solution}
\begin{example}[exam level]
A book cost $40\,000$ sum. First the price went up by $10\%$, then it went down by $10\%$. How much does the book cost now?
\end{example}
\begin{solution}
After the increase: $40\,000\cdot 1.1 = 44\,000$. After the decrease: $44\,000\cdot 0.9 = 39\,600$ sum. The price did not return to the original, because the second $10\%$ was taken of a bigger number.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples — from easy to harder. The first: a notebook costs four point seven thousand, a pen two point three five thousand sum. Lining up the points, we add: seven point zero five. Subtracting from ten thousand, the change is two point nine five thousand sum.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Shopping and change', color: BLUE },
            { type: 'write', text: r`$4.70 + 2.35 = 7.05$ thousand sum` },
            { type: 'write', text: r`$10.00 - 7.05 = 2.95$ thousand sum`, color: GREEN },
          ],
        },
        {
          say: r`The second and third examples. The area of the carpet — multiply the length by the width: three point five square metres. Sharing the apples into bags: we move the point, seventy-two divided by nine gives eight bags.`,
          board: [
            { type: 'write', text: r`2) $2.5\cdot 1.4 = 3.5$ m$^2$`, color: GREEN },
            { type: 'write', text: r`3) $7.2 \div 0.9 = 72 \div 9 = 8$ bags`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The fourth is a discount. Trainers cost eighty thousand sum, with fifteen percent off. First we find the discount: twelve thousand sum. Then we subtract it from the price — sixty-eight thousand sum.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $80\,000$ sum, $15\%$ off`, color: BLUE },
            { type: 'write', text: r`$80\,000\cdot 0.15 = 12\,000$ sum` },
            { type: 'write', text: r`$80\,000 - 12\,000 = 68\,000$ sum`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now an exam-level question. A book cost forty thousand sum; the price first went up by ten percent, then down by ten percent. Most people think the price comes back. But look: after the rise it's forty-four thousand, and after the drop it's thirty-nine thousand six hundred sum!`,
          board: [
            { type: 'write', text: r`5) $40\,000$; $+10\%$, then $-10\%$`, color: BLUE },
            { type: 'write', text: r`$40\,000\cdot 1.1 = 44\,000$` },
            { type: 'write', text: r`$44\,000\cdot 0.9 = 39\,600$ sum`, color: GREEN },
            { type: 'write', text: 'The second 10% is taken of a bigger number!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Your turn. Divide one point two by zero point zero four. A hint: how many places must you move the point so that the divisor becomes a whole number?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1.2 \div 0.04 = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $1.2 \div 0.04$?`,
            choices: ['$30$', '$3$', r`$0.3$`, '$300$'],
            answerIndex: 0,
            explanation: r`Move the point $2$ places to the right: $1.2 \div 0.04 = 120 \div 4 = 30$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
$0.2\cdot 0.3 = 0.6$ is \emph{wrong}. The factors have $2$ decimal places in total: $0.2\cdot 0.3 = 0.06$. Check: $\frac{2}{10}\cdot\frac{3}{10} = \frac{6}{100}$.
\end{remark}
\begin{remark}[Mistake 2]
$0.7 < 0.65$ "because $7 < 65$" is \emph{wrong}. Make the number of decimal places equal: $0.70 > 0.65$.
\end{remark}
\begin{remark}[Mistake 3]
Lining numbers up on the right when adding, as with whole numbers: $3.5 + 1.25 = 1.60$ is \emph{wrong}. Line up the points: $3.50 + 1.25 = 4.75$.
\end{remark}
\begin{remark}[Mistake 4]
$5\% = 0.5$ is \emph{wrong}: $0.5 = 50\%$. Correct: $5\% = \frac{5}{100} = 0.05$.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: multiplying zero point two by zero point three and writing zero point six. Let's check with fractions: two tenths times three tenths is six hundredths! So the correct answer is zero point zero six.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$0.2\cdot 0.3 = 0.6$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$\frac{2}{10}\cdot\frac{3}{10} = \frac{6}{100} = 0.06$ ✓`,
              color: GREEN,
            },
            { type: 'write', text: r`$0.7 < 0.65$ ✗ $\quad 0.70 > 0.65$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake: turning a percentage into a decimal the wrong way. Five percent is five hundredths, that is zero point zero five. Zero point five is fifty percent — a half! That's a huge difference.`,
          board: [
            { type: 'write', text: r`$5\% = 0.5$ ✗`, color: RED },
            { type: 'write', text: r`$5\% = \frac{5}{100} = 0.05$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third mistake: lining the numbers up on the right when adding, just like whole numbers. Then three point five plus one point two five comes out as one point six zero. Go on, find the correct answer yourself!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3.5 + 1.25 = 1.60$ ✗`, color: RED },
            { type: 'write', text: 'The decimal points must be lined up!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`What is $3.5 + 1.25$?`,
            choices: [r`$4.75$`, r`$1.60$`, r`$4.30$`, r`$47.5$`],
            answerIndex: 0,
            explanation: r`$3.50 + 1.25 = 4.75$. $1.60$ comes from the mistake of lining the numbers up on the right.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Decimals: after the point come tenths, hundredths, thousandths; zeros at the end do not change the value.
\item Adding/subtracting: line up the points. Multiplying: count the decimal places. Dividing: move the point until the divisor is a whole number.
\item Percent: $p\% = \frac{p}{100}$; $p\%$ of a number $=$ number $\cdot \frac{p}{100}$.
\item Successive percentage changes multiply: $+10\%$ and then $-10\%$ does not bring the price back.
\end{itemize}
\textbf{Coming next:} ratio and proportion, harder percentage problems, rational numbers.`,
      steps: [
        {
          say: r`Let's sum up. In a decimal, the places after the point stand for tenths and hundredths. When adding, line up the points; when multiplying, count the decimal places; when dividing, move the point. A percent is one hundredth: to find a percentage of a number, multiply it by a decimal.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$0.5 = 0.50$; $\ 0.2\cdot 0.3 = 0.06$` },
            { type: 'write', text: r`$7.2 \div 0.9 = 72 \div 9 = 8$` },
            { type: 'formula', latex: r`p\% = \frac{p}{100}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Today we solved shopping, discount and price-change problems — things you need every day. In the next lessons we'll learn ratio and proportion, where percentages will help us again. Well done — now go and do your homework!`,
          board: [
            { type: 'write', text: 'Next: ratio, proportion, percentage problems' },
            { type: 'write', text: r`$50\,000\cdot 0.8 = 40\,000$ — discount`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
