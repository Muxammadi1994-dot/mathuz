import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 5. Concept lesson: the four operations with decimals — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s4',
  conceptId: 'g5-decimal-ops',
  locale: 'en',
  grade: 5,
  plan: {
    title: 'Operations with Decimals',
    objectives: [
      'Add and subtract decimals by lining up the decimal points',
      'Correctly determine the number of decimal places in a product',
      'Multiply and divide by 10, 100, 1000 by moving the decimal point',
      'Turn division by a decimal into division by a whole number',
      'Use the order of operations and solve real-life problems with decimals',
    ],
    prerequisites: [
      'Writing decimals and their place values',
      'Column addition, multiplication and division of whole numbers',
      'Fractions with denominators 10 and 100',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: decimal place values',
        goal: 'Review the names of the places and the fact that zeros at the end do not change the value',
        keyPoints: [
          '3.47 = 3 and 47 hundredths',
          'Tenths, hundredths, thousandths',
          '4.7 = 4.70 = 4.700',
        ],
        exampleIdeas: ['In 2.08, the 8 is in the hundredths place'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Shopping at the market',
        goal: 'Show that lining up digits "from the right edge", as with whole numbers, leads to a mistake',
        keyPoints: [
          '2.35 kg of apples + 1.8 kg of pears',
          '"2.53 kg" is an absurd answer',
          '2.4 kg of apples, 1 kg costs 12.5 thousand sum',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Why point under point?',
        goal: 'Understand addition through hundredths, and multiplication through fractions and an area model',
        keyPoints: [
          '2.35 + 1.8 = 235 hundredths + 180 hundredths = 415 hundredths',
          '0.3 · 0.2 = 3/10 · 2/10 = 6/100',
          'Area model: 6 squares out of 100',
        ],
        exampleIdeas: ['0.4 · 0.3 = 0.12'],
      },
      {
        id: 'rules',
        kind: 'define',
        title: 'The rules for the four operations and why they work',
        goal: 'Justify the rules for adding, multiplying, multiplying and dividing by 10, and dividing',
        keyPoints: [
          'Adding/subtracting: point under point, equalize the places with zeros',
          'Multiplying: the numbers of decimal places add up',
          'Multiplying by 10, 100 moves the point right; dividing moves it left',
          'Multiplying the dividend and the divisor by 10 does not change the quotient',
        ],
        exampleIdeas: ['3.7 · 100 = 370', '7.2 ÷ 0.9 = 72 ÷ 9 = 8'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Dividing by a decimal',
        goal: 'The algorithm: turn the divisor into a whole number, then divide',
        keyPoints: [
          'Move the point to the right in both numbers until the divisor has no decimal point',
          'When dividing by a whole number, put the point in the quotient as you pass the point',
        ],
        exampleIdeas: ['1.56 ÷ 0.12 = 13', '9.6 ÷ 4 = 2.4', '4.8 ÷ 0.06 = 80'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Subtraction → multiplication → real-life problem → order of operations → multi-step problem',
        keyPoints: [
          '12.5 − 4.78',
          '2.4 · 1.25',
          '2.4 kg of apples at 12.5 thousand sum per kg',
          '(3.6 + 1.4) · 0.5 + 0.75 ÷ 0.25',
          'Gasoline: 8.5 l per 100 km, 250 km, 1 l costs 11.2 thousand',
        ],
        exampleIdeas: ['7.72', '3', '30', '5.5', '238'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Lining up from the right edge, misplacing the point, moving the point in only one number when dividing',
        keyPoints: ['2.35 + 1.8 ≠ 2.53', '0.3 · 0.2 ≠ 0.6', '7.2 ÷ 0.9 ≠ 0.8'],
        exampleIdeas: ['Which calculation is correct?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the four rules together',
        keyPoints: [
          'Adding and subtracting: point under point.',
          'Multiplying: the numbers of decimal places add up.',
          'Dividing: first turn the divisor into a whole number.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`In a decimal, the decimal point separates the whole part from the fractional part. The first digit after the point is the \textbf{tenths}, the second is the \textbf{hundredths}, the third is the \textbf{thousandths}:
\[ 3.47 = 3 + \frac{4}{10} + \frac{7}{100} = 3\frac{47}{100}. \]
Writing a zero at the end of a decimal, or dropping a zero at the end, does not change it: $4.7 = 4.70 = 4.700$, because $\frac{7}{10} = \frac{70}{100} = \frac{700}{1000}$.`,
      steps: [
        {
          say: r`Hello! Today we'll master the four operations with decimals — addition, subtraction, multiplication and division. First, let's recall: in the number three point four seven, the decimal point separates the whole part from the fractional part. The four is in the tenths place, and the seven is in the hundredths place.`,
          board: [
            { type: 'write', text: 'Decimal place values', color: BLUE },
            { type: 'formula', latex: r`3.47 = 3 + \frac{4}{10} + \frac{7}{100}` },
            { type: 'write', text: r`$4$ — tenths, $\ 7$ — hundredths` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`One more important thing: if we write a zero at the end of a decimal, it doesn't change. Four point seven, four point seven zero and four point seven zero zero are the same number. That's because seven tenths equals seventy hundredths. On the number line they are one and the same point.`,
          board: [
            { type: 'formula', latex: r`4.7 = 4.70 = 4.700` },
            { type: 'box', color: GREEN },
            { type: 'line', from: [-6, -3], to: [6, -3] },
            { type: 'point', at: [-5, -3], label: '4' },
            { type: 'point', at: [5, -3], label: '5' },
            { type: 'point', at: [2, -3], label: '4.7' },
            { type: 'write', text: r`$\frac{7}{10} = \frac{70}{100}$ — the same value` },
          ],
        },
        {
          say: r`Let's check. In the number two point zero eight, which place is the digit eight in? Look at its position after the decimal point.`,
          board: [{ type: 'write', text: r`$2.08$: which place is the $8$ in?`, color: RED }],
          check: {
            question: r`In the number $2.08$, which place is the digit $8$ in?`,
            choices: ['Tenths', 'Hundredths', 'Thousandths', 'Ones'],
            answerIndex: 1,
            explanation: r`The first position after the point holds $0$ (tenths), and the second holds $8$ — the hundredths: $2.08 = 2\frac{8}{100}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Malika bought $2.35$ kg of apples and $1.8$ kg of pears at the market. How many kilograms of fruit did she buy in total? If $1$ kg of apples costs $12.5$ thousand sum, how much do $2.4$ kg of apples cost?
\end{example}
If we line up the digits at the right edge, as with whole numbers, we get $235 + 18 = 253$, that is, "$2.53$ kg". That's absurd: the apples alone weigh $2.35$ kg, and almost $2$ kg of pears were added. So calculations with decimals have their own rules.`,
      steps: [
        {
          say: r`Now a real-life situation. Malika bought two point three five kilograms of apples and one point eight kilograms of pears at the market. How much in total? Some people line up the digits at the right edge and get two point five three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'At the market', color: BLUE },
            { type: 'write', text: r`Apples $2.35$ kg, pears $1.8$ kg. Total?` },
            { type: 'write', text: r`$2.35 + 1.8 = 2.53$ ?`, color: RED },
          ],
        },
        {
          say: r`Let's think: the apples alone weigh more than two kilograms, and almost two kilograms of pears were added on top. The total must be more than four kilograms! So there's a mistake in the calculation. One more question: if one kilogram of apples costs twelve thousand five hundred sum, how much do two point four kilograms cost? Today we'll learn to calculate these with confidence.`,
          board: [
            {
              type: 'write',
              text: r`$2.53$ is absurd: the total is more than $4$ kg!`,
              color: RED,
            },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$1$ kg — $12.5$ thousand sum. $\ 2.4$ kg — ?` },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's express the decimals in the same place-value units:
\[ 2.35 + 1.8 = 2.35 + 1.80 = \frac{235}{100} + \frac{180}{100} = \frac{415}{100} = 4.15. \]
We added hundredths to hundredths and tenths to tenths — that's why the decimal points are written one under the other.

Let's explain multiplication using fractions:
\[ 0.3 \cdot 0.2 = \frac{3}{10} \cdot \frac{2}{10} = \frac{6}{100} = 0.06. \]
If we divide a square with side $1$ into $100$ small squares, a rectangle with dimensions $0.3$ and $0.2$ covers $6$ small squares, that is, $\frac{6}{100}$ of the square. The factors have two decimal places in total — and so does the product.`,
      steps: [
        {
          say: r`Let's find the reason ourselves. Two point three five is two hundred thirty-five hundredths. One point eight is one hundred eighty hundredths. Now we add the same kind of pieces: four hundred fifteen hundredths, that is, four point one five. That's why the decimal points must be lined up!`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`2.35 + 1.80 = \frac{235}{100} + \frac{180}{100} = \frac{415}{100}`,
            },
            { type: 'write', text: r`$= 4.15$ kg`, color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: 'Hundredths go under hundredths' },
          ],
        },
        {
          say: r`Now multiplication. Let's multiply zero point three by zero point two. Written as fractions, three tenths times two tenths is six hundredths. Look at the picture: the big square is one whole, divided into a hundred small squares. A piece three squares by two squares is six small squares, that is, six hundredths.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -5],
                [5, -5],
                [5, 5],
                [-5, 5],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-5, -5],
                [-2, -5],
                [-2, -3],
                [-5, -3],
              ],
            },
            { type: 'line', from: [-4, -5], to: [-4, -3], color: RED },
            { type: 'line', from: [-3, -5], to: [-3, -3], color: RED },
            { type: 'line', from: [-5, -4], to: [-2, -4], color: RED },
            { type: 'point', at: [-3.5, -5.8], label: '0.3' },
            { type: 'point', at: [-6, -4], label: '0.2' },
            {
              type: 'formula',
              latex: r`0.3 \cdot 0.2 = \frac{3}{10} \cdot \frac{2}{10} = \frac{6}{100} = 0.06`,
            },
            { type: 'write', text: r`$1 + 1 = 2$ decimal places`, color: BLUE },
          ],
        },
        {
          say: r`Now on your own. Multiply zero point four by zero point three. First multiply without the decimal points, then count how many decimal places the product should have.`,
          board: [{ type: 'write', text: r`$0.4 \cdot 0.3 = \ ?$`, color: RED }],
          check: {
            question: r`What is $0.4 \cdot 0.3$?`,
            choices: [r`$1.2$`, r`$0.12$`, r`$0.012$`, '$12$'],
            answerIndex: 1,
            explanation: r`$4 \cdot 3 = 12$, and the factors have $2$ decimal places in total: $0.12$. Check: $\frac{4}{10} \cdot \frac{3}{10} = \frac{12}{100}$.`,
          },
        },
      ],
    },
    /* 4. rules */
    {
      materialLatex: r`\begin{rule}[adding and subtracting]
Write the numbers so that the decimal points are lined up, make the numbers of decimal places equal by writing zeros at the end, calculate as with whole numbers and put the decimal point in the answer in the same column.
\end{rule}
\begin{rule}[multiplying]
Multiply ignoring the decimal points, then in the product count off from the right as many digits as the \emph{total} number of decimal places in the factors. The reason: $\frac{1}{10^m} \cdot \frac{1}{10^n} = \frac{1}{10^{m+n}}$.
\end{rule}
\begin{rule}[multiplying and dividing by $10$, $100$, $1000$]
When multiplying by $10$, $100$, $1000$, the decimal point moves $1$, $2$, $3$ places to the right; when dividing, it moves to the left: $3.7 \cdot 100 = 370$, $\ 45.6 \div 100 = 0.456$.
\end{rule}
\begin{property}[property of the quotient]
If we multiply the dividend and the divisor by the same number, the quotient does not change: $7.2 \div 0.9 = 72 \div 9 = 8$. Check: $0.9 \cdot 8 = 7.2$.
\end{property}`,
      steps: [
        {
          say: r`Let's write what we found as rules. When adding and subtracting, we write the numbers so that the decimal points are lined up. If one number has fewer decimal places, we add zeros at the end. Then we calculate as with ordinary numbers and bring the decimal point down into the same column.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Adding and subtracting', color: BLUE },
            { type: 'write', text: r`$\ \ 2.35$` },
            { type: 'write', text: r`$+\,1.80$` },
            { type: 'write', text: r`$\ \ 4.15$`, color: GREEN },
            { type: 'write', text: 'Point under point!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`When multiplying, we don't need to line up the decimal points. We multiply ignoring the points, and then, however many digits come after the points in the factors altogether, we count off that many digits from the right in the product. The reason is simple: one tenth times one tenth is one hundredth.`,
          board: [
            { type: 'write', text: 'Multiplying', color: BLUE },
            { type: 'write', text: r`$2.5 \cdot 1.4$: $\ 25 \cdot 14 = 350$` },
            { type: 'write', text: r`$1 + 1 = 2$ places: $\ 3.50 = 3.5$`, color: GREEN },
            { type: 'formula', latex: r`\frac{1}{10} \cdot \frac{1}{10} = \frac{1}{100}` },
          ],
        },
        {
          say: r`When we multiply by ten, every digit moves up one place — the decimal point moves one place to the right. By a hundred — two places, by a thousand — three places. When dividing, the point moves to the left. And the most important property: if we multiply the dividend and the divisor by the same number, the quotient doesn't change. Dividing seven point two by zero point nine is the same as dividing seventy-two by nine — eight.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\cdot 10,\ 100,\ 1000$ → the point moves right $1, 2, 3$ places`,
            },
            { type: 'write', text: r`$\div 10,\ 100,\ 1000$ → the point moves left` },
            { type: 'write', text: r`$45.6 \div 100 = 0.456$` },
            { type: 'formula', latex: r`7.2 \div 0.9 = 72 \div 9 = 8` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Check: $0.9 \cdot 8 = 7.2$`, color: GREEN },
          ],
        },
        {
          say: r`Now you. Multiply three point seven by one hundred. Which way does the decimal point move, and how many places? Don't forget to write a zero where a digit is missing.`,
          board: [{ type: 'write', text: r`$3.7 \cdot 100 = \ ?$`, color: RED }],
          check: {
            question: r`What is $3.7 \cdot 100$?`,
            choices: [r`$3.700$`, '$37$', '$370$', r`$0.037$`],
            answerIndex: 2,
            explanation: r`When multiplying by a hundred, the point moves $2$ places to the right: $3.7 = 3.70 \to 370$. And $3.700$ is just $3.7$ itself.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[dividing by a decimal]
\begin{enumerate}
\item However many digits the divisor has after the decimal point, move the point that many places to the right in both the dividend and the divisor (write zeros if digits are missing).
\item Now divide by a whole number: in long division, when you reach the decimal point of the dividend, put a decimal point in the quotient.
\item Check the answer by multiplying.
\end{enumerate}
\end{rule}
For example: $1.56 \div 0.12 = 156 \div 12 = 13$; $\ 9.6 \div 4 = 2.4$ (whole part $9 \div 4 = 2$, remainder $1$; put the point, $16 \div 4 = 4$); $\ 4.8 \div 0.06 = 480 \div 6 = 80$.`,
      steps: [
        {
          say: r`Now the hardest operation — dividing by a decimal. The method: turn the divisor into a whole number. Let's divide one point five six by zero point one two. The divisor has two digits after the point, so we move the point two places to the right in both numbers. One hundred fifty-six divided by twelve is thirteen.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Dividing by a decimal', color: BLUE },
            { type: 'write', text: '1) Turn the divisor into a whole number' },
            { type: 'formula', latex: r`1.56 \div 0.12 = 156 \div 12 = 13` },
            { type: 'write', text: r`Check: $0.12 \cdot 13 = 1.56$`, color: GREEN },
          ],
        },
        {
          say: r`If the divisor is a whole number, we just use long division. Let's divide nine point six by four: four goes into nine two times, remainder one. Now we've reached the decimal point of the dividend — we put a decimal point in the quotient. Four goes into sixteen four times. The answer is two point four.`,
          board: [
            { type: 'write', text: '2) Dividing by a whole number', color: BLUE },
            { type: 'write', text: r`$9.6 \div 4$: $\ 9 \div 4 = 2$ (remainder $1$)` },
            { type: 'write', text: r`put the point, $\ 16 \div 4 = 4$` },
            { type: 'write', text: r`$9.6 \div 4 = 2.4$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now on your own: divide four point eight by zero point zero six. How many digits does the divisor have after the point? If the dividend runs out of digits, write zeros.`,
          board: [{ type: 'write', text: r`$4.8 \div 0.06 = \ ?$`, color: RED }],
          check: {
            question: r`What is $4.8 \div 0.06$?`,
            choices: ['$8$', '$80$', r`$0.8$`, '$800$'],
            answerIndex: 1,
            explanation: r`Move the point $2$ places to the right in both numbers: $480 \div 6 = 80$. Check: $0.06 \cdot 80 = 4.8$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Calculate $12.5 - 4.78$.
\end{example}
\begin{solution}
$12.50 - 4.78 = 7.72$. Check: $7.72 + 4.78 = 12.50$.
\end{solution}
\begin{example}
Calculate $2.4 \cdot 1.25$.
\end{example}
\begin{solution}
$24 \cdot 125 = 3000$; there are $1 + 2 = 3$ decimal places: $3.000 = 3$.
\end{solution}
\begin{example}
$1$ kg of apples costs $12.5$ thousand sum. How much do $2.4$ kg of apples cost?
\end{example}
\begin{solution}
$12.5 \cdot 2.4$: $\ 125 \cdot 24 = 3000$, there are $2$ decimal places: $30.00 = 30$ thousand sum.
\end{solution}
\begin{example}
Calculate $(3.6 + 1.4) \cdot 0.5 + 0.75 \div 0.25$.
\end{example}
\begin{solution}
Parentheses: $3.6 + 1.4 = 5$. Multiplication: $5 \cdot 0.5 = 2.5$. Division: $0.75 \div 0.25 = 75 \div 25 = 3$. Addition: $2.5 + 3 = 5.5$.
\end{solution}
\begin{example}[exam level]
A car uses $8.5$ l of gasoline per $100$ km. $1$ l of gasoline costs $11.2$ thousand sum. How much does the gasoline for a $250$ km trip cost?
\end{example}
\begin{solution}
$250$ km is $2.5$ times $100$ km: $8.5 \cdot 2.5 = 21.25$ l. The cost: $21.25 \cdot 11.2$: $\ 2125 \cdot 112 = 238000$, there are $2 + 1 = 3$ decimal places: $238.000 = 238$ thousand sum.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is subtraction: twelve point five minus four point seven eight. The first number has one decimal place, the second has two — we write a zero at the end to make them equal. The answer is seven point seven two. We check by adding — we get twelve point five zero.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $12.50 - 4.78 = 7.72$`, color: BLUE },
            { type: 'write', text: r`Check: $7.72 + 4.78 = 12.50$`, color: GREEN },
            {
              type: 'write',
              text: r`2) $2.4 \cdot 1.25$: $\ 24 \cdot 125 = 3000$`,
              color: BLUE,
            },
            { type: 'write', text: r`$1 + 2 = 3$ places: $\ 3.000 = 3$`, color: GREEN },
          ],
        },
        {
          say: r`You've seen the second one too: we multiplied two point four by one point two five. Twenty-four times one hundred twenty-five is three thousand, with three decimal places in total, so three point zero zero zero, that is, three. Now the apples from the beginning of the lesson: two point four kilograms at twelve thousand five hundred sum per kilogram. Calculate it.`,
          board: [{ type: 'write', text: r`3) $12.5 \cdot 2.4 = \ ?$ thousand sum`, color: RED }],
          check: {
            question: r`How many thousand sum do $2.4$ kg of apples cost ($1$ kg costs $12.5$ thousand sum)?`,
            choices: ['$3$', '$30$', '$300$', r`$14.9$`],
            answerIndex: 1,
            explanation: r`$125 \cdot 24 = 3000$, there are $2$ decimal places: $30.00 = 30$ thousand sum. $14.9$ comes from adding by mistake: $12.5 + 2.4$.`,
          },
        },
        {
          say: r`Malika's fruit can now be calculated correctly too: four point one five kilograms. The fourth example is about the order of operations. First the parentheses: three point six plus one point four is five. Then multiplication and division: five times zero point five is two point five; zero point seven five divided by zero point two five is three. Finally we add: five point five.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $(3.6 + 1.4) \cdot 0.5 + 0.75 \div 0.25$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= 5 \cdot 0.5 + 75 \div 25$` },
            { type: 'write', text: r`$= 2.5 + 3 = 5.5$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. A car uses eight point five liters of gasoline per hundred kilometers. Two hundred fifty kilometers is two and a half times a hundred kilometers. So the gasoline is eight point five times two point five — twenty-one point two five liters.`,
          board: [
            { type: 'write', text: r`5) $100$ km — $8.5$ l; $\ 250$ km — ?`, color: BLUE },
            { type: 'write', text: r`$250 \div 100 = 2.5$ times` },
            { type: 'write', text: r`$8.5 \cdot 2.5 = 21.25$ l` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now calculate the cost on your own: one liter costs eleven thousand two hundred sum. You multiply twenty-one point two five by eleven point two. Multiply without the points, and don't forget to count the decimal places.`,
          board: [{ type: 'write', text: r`$21.25 \cdot 11.2 = \ ?$ thousand sum`, color: RED }],
          check: {
            question: r`How many thousand sum does the gasoline for a $250$ km trip cost?`,
            choices: ['$238$', r`$23.8$`, '$2380$', r`$212.5$`],
            answerIndex: 0,
            explanation: r`$2125 \cdot 112 = 238000$, there are $2 + 1 = 3$ decimal places: $238.000 = 238$ thousand sum.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Lining up the digits at the right edge: "$2.35 + 1.8 = 2.53$" is \emph{wrong}. Correct: $2.35 + 1.80 = 4.15$. When adding and subtracting, the decimal points must be lined up.
\end{remark}
\begin{remark}[mistake 2]
Placing the point when multiplying as if adding: "$0.3 \cdot 0.2 = 0.6$" is \emph{wrong}. There are $1 + 1 = 2$ decimal places: $0.06$. The product of two numbers less than one is less than each of them.
\end{remark}
\begin{remark}[mistake 3]
Moving the point only in the divisor when dividing: "$7.2 \div 0.9 = 7.2 \div 9 = 0.8$" is \emph{wrong}. The point moves in both numbers: $72 \div 9 = 8$. A check always helps: $0.9 \cdot 0.8 = 0.72 \ne 7.2$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is the one we saw at the beginning of the lesson: lining up the digits at the right edge. Two point three five plus one point eight is four point one five, not two point five three. The second mistake is placing the point when multiplying as if adding. Zero point three times zero point two is six hundredths, not six tenths.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2.35 + 1.8 = 2.53$ ✗`, color: RED },
            { type: 'write', text: r`$2.35 + 1.80 = 4.15$ ✓`, color: GREEN },
            { type: 'write', text: r`$0.3 \cdot 0.2 = 0.6$ ✗`, color: RED },
            { type: 'write', text: r`$0.3 \cdot 0.2 = 0.06$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake is moving the point only in the divisor when dividing. Then the quotient comes out ten times too small. The point moves the same number of places in both numbers! The most reliable protection is a check: multiply the divisor by the answer — you should get the dividend.`,
          board: [
            { type: 'write', text: r`$7.2 \div 0.9 = 0.8$ ✗`, color: RED },
            { type: 'write', text: r`$7.2 \div 0.9 = 72 \div 9 = 8$ ✓`, color: GREEN },
            { type: 'write', text: 'Check: divisor · quotient = dividend', color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Let's test ourselves. Of these four calculations, only one is correct. Check each one with our rules and choose the correct one.`,
          board: [{ type: 'write', text: 'Which calculation is correct?', color: RED }],
          check: {
            question: 'Which calculation is correct?',
            choices: [
              r`$2.35 + 1.8 = 2.53$`,
              r`$0.3 \cdot 0.2 = 0.6$`,
              r`$7.2 \div 0.9 = 8$`,
              r`$1.5 \cdot 4 = 0.6$`,
            ],
            answerIndex: 2,
            explanation: r`$72 \div 9 = 8$ — correct. The others: $2.35 + 1.8 = 4.15$; $\ 0.3 \cdot 0.2 = 0.06$; $\ 1.5 \cdot 4 = 6$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Adding and subtracting: point under point; make the numbers of decimal places equal with zeros.
\item Multiplying: multiply without the points; the number of decimal places equals the sum of the numbers of decimal places in the factors.
\item Multiplying by $10$, $100$, $1000$ moves the point to the right; dividing moves it to the left.
\item Dividing by a decimal: move the point in both numbers to turn the divisor into a whole number.
\item Always check: is the answer a sensible size?
\end{itemize}
\textbf{Next topics:} percentages, the mean, mixed calculations with fractions and decimals.`,
      steps: [
        {
          say: r`Let's sum up. When adding and subtracting — point under point. When multiplying, we multiply without the points and count the decimal places. Multiplying by ten or a hundred means moving the point to the right. And when dividing by a decimal, we first turn the divisor into a whole number.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$+,\ -$: point under point` },
            { type: 'write', text: r`$\cdot$: the numbers of decimal places add up` },
            { type: 'write', text: r`$\div$: turn the divisor into a whole number` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`We need decimals every day: prices in a shop, scales at the market, gasoline and distance. In the next lessons we'll study percentages — they are calculated with decimals too. In the exercises, spend a second checking each answer: is it a sensible size? Good luck!`,
          board: [
            { type: 'write', text: 'Next: percentages, the mean' },
            { type: 'write', text: 'Is the answer sensible? — check it', color: GREEN },
          ],
        },
      ],
    },
  ],
};
