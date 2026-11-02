import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 4. Multi-digit numbers, written multiplication and division — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s1',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Large numbers',
    objectives: [
      'Reads and writes large numbers by splitting them into periods',
      'Says which place each digit is in and what it stands for',
      'Rounds numbers to the nearest thousand',
      'Multiplies a multi-digit number by a 1-digit and a 2-digit number in columns',
      'Divides using long division and checks the answer by multiplication',
    ],
    prerequisites: ['The times tables', 'Ones, tens, hundreds', 'Division with a remainder'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: 3-digit numbers',
        goal: 'Refresh the ones, tens and hundreds places',
        keyPoints: [
          '472 = 4 hundreds + 7 tens + 2 ones',
          'The value of a digit depends on its place',
        ],
        exampleIdeas: ['472 = 400 + 70 + 2', 'In 583 the tens digit is 8'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need it?',
        goal: 'Show that large numbers and calculations with them appear in real life',
        keyPoints: [
          '305 472 pupils — how do we read this number?',
          '6 shelves with 347 books each — how many altogether?',
        ],
        exampleIdeas: ['305 472', '347 × 6'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'The place value table',
        goal: 'See the structure of periods (ones and thousands) in a table',
        keyPoints: [
          'The three digits on the right are the ones period, the next three are the thousands period',
          'An empty place is filled with 0',
        ],
        exampleIdeas: ['305 472 — three hundred and five thousand, four hundred and seventy-two'],
      },
      {
        id: 'rule',
        kind: 'define',
        title: 'Periods and rounding',
        goal: 'State clearly the ideas of period and place, and the rounding rule',
        keyPoints: [
          'Ones period: ones, tens, hundreds; thousands period: thousands, ten thousands, hundred thousands',
          'When rounding, look at the next digit: 5 or more — round up, less than 5 — round down',
        ],
        exampleIdeas: ['47 620 ≈ 48 000', '63 480 ≈ 63 000'],
      },
      {
        id: 'mult',
        kind: 'method',
        title: 'Written multiplication',
        goal: 'Multiply by a 1-digit and a 2-digit number in columns',
        keyPoints: [
          'Start with the ones and carry the tens into the next place',
          'By a 2-digit number: two partial products, the second is shifted one place to the left',
        ],
        exampleIdeas: ['347 × 6 = 2082', '34 × 25 = 680 + 170 = 850'],
      },
      {
        id: 'div',
        kind: 'method',
        title: 'Long division',
        goal: 'Divide place by place starting from the left, and check',
        keyPoints: [
          'Start dividing from the left, from the largest place',
          'At each step: divide, multiply, subtract, bring down the next digit',
          'Check the answer by multiplication',
        ],
        exampleIdeas: ['936 ÷ 4 = 234'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to hard',
        goal: 'A staircase: multiplication → by a 2-digit number → a zero in the quotient → word problem → puzzle',
        keyPoints: [
          'Multiplying a 4-digit number by a 1-digit number',
          'Multiplying by a 2-digit number',
          'A division with a zero in the quotient',
          'The exercise book problem',
          'The largest 5-digit and the smallest 6-digit number',
        ],
        exampleIdeas: [
          '2507 × 4 = 10 028',
          '46 × 32 = 1472',
          '824 ÷ 4 = 206',
          '1728 ÷ 8 = 216',
          '100 000 − 99 999 = 1',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and find the correct answer',
        keyPoints: [
          'Not putting 0 in an empty place',
          'Not shifting the second partial product',
          'Leaving out a zero in the quotient',
        ],
        exampleIdeas: ['35 472 ✗ (305 472)', '34 × 25 = 238 ✗', '824 ÷ 4 = 26 ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the main ideas together',
        keyPoints: [
          'We read large numbers by splitting them into periods of three digits from the right, and we always write 0 in an empty place.',
          'Written multiplication starts with the ones, and we carry the tens into the next place; when multiplying by a 2-digit number, the second partial product is shifted one place to the left.',
          'Long division starts from the left; we never forget zeros in the quotient, and we check the answer by multiplication.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`When we write a number, the value of a digit depends on the \textbf{place} it is in. In the number $472$:
\begin{itemize}
\item $2$ is in the ones place: $2$ ones;
\item $7$ is in the tens place: $7$ tens, that is $70$;
\item $4$ is in the hundreds place: $4$ hundreds, that is $400$.
\end{itemize}
\[ 472 = 400 + 70 + 2. \]`,
      steps: [
        {
          say: r`Hello! Today we're setting off on a journey into the world of large numbers: we'll read numbers in the hundreds of thousands, multiply them and divide them. First let's remember: in the number four hundred and seventy-two, every digit is in its own place. Two is the ones, seven is the tens, four is the hundreds.`,
          board: [
            { type: 'write', text: 'A 3-digit number', color: BLUE },
            { type: 'write', text: r`$472 = 400 + 70 + 2$` },
            { type: 'write', text: '4 hundreds, 7 tens, 2 ones', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Look: the same digit seven means seven in the ones place, but seventy in the tens place. The value of a digit depends on where it stands. Now you tell me: which digit is in the tens place in five hundred and eighty-three?`,
          board: [{ type: 'write', text: r`$583$: the tens digit $= \ ?$`, color: RED }],
          check: {
            question: r`Which digit is in the tens place in the number $583$?`,
            choices: ['$8$', '$5$', '$3$', '$58$'],
            answerIndex: 0,
            explanation: r`The first digit from the right is the ones ($3$), the second is the tens ($8$), the third is the hundreds ($5$).`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[pupils]
There are $305\,472$ pupils in the schools of a region. How do we read this number? What does each of its digits stand for?
\end{example}
\begin{example}[library]
A school library has $6$ shelves with $347$ books on each shelf. How many books are there altogether?
\end{example}
We can't find numbers like these in the times table — we need \textbf{written multiplication} and \textbf{written division}.`,
      steps: [
        {
          say: r`Large numbers come up a lot in real life. For example, three hundred and five thousand, four hundred and seventy-two pupils study in the schools of a region. Do you know how to read and write a number like that? Today we'll learn.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '305 472 pupils in the region', color: BLUE },
            { type: 'write', text: 'How do we read it?' },
          ],
        },
        {
          say: r`Second question. A library has six shelves with three hundred and forty-seven books on each. How many books altogether? That's not in the times table! We'll learn to write it in columns and multiply.`,
          board: [
            { type: 'write', text: '6 shelves, 347 books on each', color: BLUE },
            { type: 'write', text: r`$347\times 6 = \ ?$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`To make a large number easy to read, we group the digits \textbf{in threes from the right}. Each group is called a \textbf{period}.
\begin{itemize}
\item The three digits on the right are the \textbf{ones period}: ones, tens, hundreds.
\item The next three digits are the \textbf{thousands period}: thousands, ten thousands, hundred thousands.
\end{itemize}
$305\,472$: the thousands period holds $305$, the ones period holds $472$. We read it: \emph{three hundred and five thousand, four hundred and seventy-two}. There is nothing in the ten thousands place — so we write $0$ there.`,
      steps: [
        {
          say: r`Let's draw a place value table. The three boxes on the right are the ones period: ones, tens, hundreds. The three boxes on the left are the thousands period: thousands, ten thousands, hundred thousands. The red line separates the two periods.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Thousands period | Ones period', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [6, 0],
                [-6, 0],
              ],
            },
            { type: 'line', from: [-4, -4], to: [-4, 0] },
            { type: 'line', from: [-2, -4], to: [-2, 0] },
            { type: 'line', from: [0, -4], to: [0, 0], color: RED },
            { type: 'line', from: [2, -4], to: [2, 0] },
            { type: 'line', from: [4, -4], to: [4, 0] },
            { type: 'point', at: [-5, -2], label: '3' },
            { type: 'point', at: [-3, -2], label: '0' },
            { type: 'point', at: [-1, -2], label: '5' },
            { type: 'point', at: [1, -2], label: '4' },
            { type: 'point', at: [3, -2], label: '7' },
            { type: 'point', at: [5, -2], label: '2' },
          ],
        },
        {
          say: r`Now let's put the digits in: three, zero, five go in the thousands period; four, seven, two go in the ones period. First we read the thousands period and add the word "thousand", then we read the ones period. Three hundred and five thousand, four hundred and seventy-two!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$305\,472$`, color: BLUE },
            { type: 'write', text: '305 thousand | 472' },
            {
              type: 'write',
              text: 'Three hundred five thousand four hundred seventy-two',
              color: GREEN,
            },
            { type: 'write', text: 'Ten thousands place is empty — write 0!', color: RED },
          ],
        },
        {
          say: r`Now you write one. Forty thousand, six hundred and eight — how do we write it in digits? Don't forget to put zeros in the empty places: there are hundreds, but no tens.`,
          board: [{ type: 'write', text: 'Forty thousand, six hundred and eight = ?', color: RED }],
          check: {
            question: r`Write the number "forty thousand, six hundred and eight" in digits.`,
            choices: [r`$40\,608$`, r`$4\,068$`, r`$40\,680$`, r`$46\,008$`],
            answerIndex: 0,
            explanation: r`Thousands period: $40$, ones period: $608$ (six hundreds, zero tens, eight ones). Answer: $40\,608$.`,
          },
        },
      ],
    },
    /* 4. rule (define) */
    {
      materialLatex: r`\begin{definition}
Digits are split into \textbf{periods} of three from the right: the ones period (ones, tens, hundreds) and the thousands period (thousands, ten thousands, hundred thousands). An empty place is filled with $0$.
\end{definition}
\begin{rule}[rounding]
To round a number to a certain place, look at the next digit (to its right):
\begin{itemize}
\item if it is $5, 6, 7, 8, 9$ — increase the rounding digit by $1$;
\item if it is $0, 1, 2, 3, 4$ — the rounding digit stays the same.
\end{itemize}
All the digits to the right are replaced with $0$.
\end{rule}
\begin{example}
To the nearest thousand: $47\,620 \approx 48\,000$ (hundreds digit $6 \ge 5$), $\ 63\,480 \approx 63\,000$ (hundreds digit $4 < 5$).
\end{example}`,
      steps: [
        {
          say: r`Now let's write down the rule. We group the digits in threes from the right — these are the periods. An empty place must always be filled with a zero, otherwise the number changes completely.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Periods: groups of three from the right', color: BLUE },
            { type: 'write', text: 'Ones: ones, tens, hundreds' },
            { type: 'write', text: 'Thousands: thousands, ten th., hundred th.' },
            { type: 'write', text: 'Empty place — 0', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`We often say large numbers rounded. Let's round forty-seven thousand, six hundred and twenty to the nearest thousand. We look at the digit after the thousands — six. Six is more than five, so we round up: forty-eight thousand.`,
          board: [
            { type: 'write', text: 'Rounding: look at the next digit', color: BLUE },
            { type: 'write', text: r`$5$ or more — round up, less — round down` },
            { type: 'write', text: r`$47\,620 \approx 48\,000$ ($6 \ge 5$)`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you round one. Sixty-three thousand, four hundred and eighty to the nearest thousand. Look at the hundreds digit!`,
          board: [{ type: 'write', text: r`$63\,480 \approx \ ?$ (nearest thousand)`, color: RED }],
          check: {
            question: r`Round $63\,480$ to the nearest thousand.`,
            choices: [r`$63\,000$`, r`$64\,000$`, r`$63\,500$`, r`$60\,000$`],
            answerIndex: 0,
            explanation: r`The hundreds digit is $4 < 5$, so the thousands digit stays the same: $63\,480 \approx 63\,000$.`,
          },
        },
      ],
    },
    /* 5. mult (method) */
    {
      materialLatex: r`\begin{rule}[multiplying by a 1-digit number]
Starting with the ones, multiply each place; \textbf{carry} the tens of each product and add them to the next place.
\end{rule}
\begin{example}
$347\times 6$: $\ 7\times 6 = 42$ — write $2$, carry $4$; $\ 4\times 6 + 4 = 28$ — write $8$, carry $2$; $\ 3\times 6 + 2 = 20$. Answer: $2082$.
\[ \begin{array}{r} 347 \\ \times\ \ 6 \\ \hline 2082 \end{array} \]
\end{example}
\begin{rule}[multiplying by a 2-digit number]
First multiply by the ones, then by the tens, and add the two \textbf{partial products}. The second partial product is shifted one place to the left, because it is a product with the tens.
\[ 34\times 25 = 34\times 5 + 34\times 20 = 170 + 680 = 850. \]
\end{rule}`,
      steps: [
        {
          say: r`Now let's solve the library problem: three hundred and forty-seven times six. We write it in columns and start with the ones. Seven times six is forty-two: we write the two and carry the four.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\begin{array}{r} 347 \\ \times\ \ 6 \\ \hline 2082 \end{array}`,
            },
            { type: 'write', text: r`$7\times 6 = 42$: write $2$, carry $4$` },
          ],
        },
        {
          say: r`Tens: four times six is twenty-four, add the carried four — twenty-eight; we write the eight and carry two. Hundreds: three times six is eighteen, plus two — twenty. The answer: two thousand and eighty-two books!`,
          board: [
            { type: 'write', text: r`$4\times 6 + 4 = 28$: write $8$, carry $2$` },
            { type: 'write', text: r`$3\times 6 + 2 = 20$` },
            { type: 'write', text: r`$347\times 6 = 2082$ books`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now by a 2-digit number: thirty-four times twenty-five. First by five — one hundred and seventy, then by twenty — six hundred and eighty. Look, the second number is shifted one place to the left, because we multiplied by the tens. Adding them gives eight hundred and fifty.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$34\times 25$`, color: BLUE },
            { type: 'write', text: r`$34\times 5 = 170$` },
            { type: 'write', text: r`$34\times 20 = 680$ — one place to the left!`, color: RED },
            { type: 'write', text: r`$170 + 680 = 850$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now you multiply: fifty-eight times three. Start with the ones and don't forget the carried number.`,
          board: [{ type: 'write', text: r`$58\times 3 = \ ?$`, color: RED }],
          check: {
            question: r`What is $58\times 3$?`,
            choices: ['$174$', '$154$', '$1524$', '$164$'],
            answerIndex: 0,
            explanation: r`$8\times 3 = 24$: write $4$, carry $2$; $\ 5\times 3 + 2 = 17$. Answer: $174$.`,
          },
        },
      ],
    },
    /* 6. div (method) */
    {
      materialLatex: r`\begin{rule}[long division]
Start dividing \textbf{from the left}, from the largest place. At each step:
\begin{enumerate}
\item divide (this gives the next digit of the quotient);
\item multiply and subtract (the remainder must be smaller than the divisor);
\item bring down the next digit next to the remainder.
\end{enumerate}
\end{rule}
\begin{example}
$936 \div 4$: $\ 9 \div 4 = 2$ (remainder $1$); $\ 13 \div 4 = 3$ (remainder $1$); $\ 16 \div 4 = 4$. Answer: $234$.

Check: $234\times 4 = 936$.
\end{example}`,
      steps: [
        {
          say: r`Now division. Let's divide nine hundred and thirty-six by four. Unlike multiplication, we start dividing from the left. How many fours are there in nine? Two, remainder one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$936 \div 4$`, color: BLUE },
            { type: 'write', text: r`$9 \div 4 = 2$ (remainder $1$)` },
          ],
        },
        {
          say: r`Next to the remainder one we bring down the next digit, three — thirteen; four goes into it three times, remainder one. We bring down the six — sixteen, that's four times four. The answer is two hundred and thirty-four, and if we check: two hundred and thirty-four times four is nine hundred and thirty-six!`,
          board: [
            { type: 'write', text: r`$13 \div 4 = 3$ (remainder $1$)` },
            { type: 'write', text: r`$16 \div 4 = 4$` },
            { type: 'write', text: r`$936 \div 4 = 234$`, color: GREEN },
            { type: 'write', text: r`Check: $234\times 4 = 936$ ✓` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Come on, divide one yourself: six hundred and fifteen divided by five. Start from the left, and at each step join the remainder with the next digit.`,
          board: [{ type: 'write', text: r`$615 \div 5 = \ ?$`, color: RED }],
          check: {
            question: r`What is $615 \div 5$?`,
            choices: ['$123$', '$103$', '$113$', '$1203$'],
            answerIndex: 0,
            explanation: r`$6 \div 5 = 1$ (remainder $1$); $\ 11 \div 5 = 2$ (remainder $1$); $\ 15 \div 5 = 3$. Check: $123\times 5 = 615$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Calculate: $2507\times 4$.
\end{example}
\begin{solution}
$7\times 4 = 28$ — write $8$, carry $2$; $\ 0\times 4 + 2 = 2$; $\ 5\times 4 = 20$ — write $0$, carry $2$; $\ 2\times 4 + 2 = 10$. Answer: $10\,028$.
\end{solution}
\begin{example}
Calculate: $46\times 32$.
\end{example}
\begin{solution}
$46\times 2 = 92$, $\ 46\times 30 = 1380$, $\ 92 + 1380 = 1472$.
\end{solution}
\begin{example}
Divide: $824 \div 4$.
\end{example}
\begin{solution}
$8 \div 4 = 2$; $\ 2 < 4$ — write $0$ in the quotient; $\ 24 \div 4 = 6$. Answer: $206$. Check: $206\times 4 = 824$.
\end{solution}
\begin{example}[exercise books]
$1728$ exercise books were shared equally between $8$ classes. How many exercise books did each class get?
\end{example}
\begin{solution}
$17 \div 8 = 2$ (remainder $1$); $\ 12 \div 8 = 1$ (remainder $4$); $\ 48 \div 8 = 6$. Answer: $216$ exercise books.
\end{solution}
\begin{example}[puzzle]
How much bigger is the smallest 6-digit number than the largest 5-digit number?
\end{example}
\begin{solution}
The smallest 6-digit number is $100\,000$, the largest 5-digit number is $99\,999$. Difference: $100\,000 - 99\,999 = 1$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. The first one: two thousand five hundred and seven times four. Seven times four is twenty-eight, write eight, carry two; zero times four plus two is two. Five times four is twenty, write zero, carry two; two times four plus two is ten.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $2507\times 4$`, color: BLUE },
            { type: 'write', text: r`$7\times 4 = 28$; $\ 0\times 4 + 2 = 2$` },
            { type: 'write', text: r`$5\times 4 = 20$; $\ 2\times 4 + 2 = 10$` },
            { type: 'write', text: r`$= 10\,028$`, color: GREEN },
          ],
        },
        {
          say: r`The second one: forty-six times thirty-two. First by two — ninety-two. Then by thirty — one thousand three hundred and eighty. We add: one thousand four hundred and seventy-two. Now you do a similar one!`,
          board: [
            { type: 'write', text: r`2) $46\times 32$`, color: BLUE },
            { type: 'write', text: r`$46\times 2 = 92$, $\ 46\times 30 = 1380$` },
            { type: 'write', text: r`$92 + 1380 = 1472$`, color: GREEN },
          ],
          check: {
            question: r`What is $23\times 14$?`,
            choices: ['$322$', '$115$', '$312$', '$332$'],
            answerIndex: 0,
            explanation: r`$23\times 4 = 92$, $\ 23\times 10 = 230$, $\ 92 + 230 = 322$. $115$ comes from not shifting the second partial product ($92 + 23$).`,
          },
        },
        {
          say: r`The third one is a tricky division: eight hundred and twenty-four divided by four. Eight divided by four is two. The next digit is two, and it's smaller than four — so we write zero in the quotient! Then twenty-four divided by four is six. The answer: two hundred and six.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $824 \div 4$`, color: BLUE },
            { type: 'write', text: r`$8 \div 4 = 2$` },
            { type: 'write', text: r`$2 < 4$ — write $0$ in the quotient`, color: RED },
            { type: 'write', text: r`$24 \div 4 = 6$` },
            { type: 'write', text: r`$824 \div 4 = 206$`, color: GREEN },
          ],
        },
        {
          say: r`The fourth one is the exercise book problem: one thousand seven hundred and twenty-eight exercise books were shared equally between eight classes. There's no eight in one, so we start with seventeen: two, remainder one. Twelve has one eight, remainder four, and forty-eight has six. Each class gets two hundred and sixteen exercise books.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $1728 \div 8$`, color: BLUE },
            { type: 'write', text: r`$17 \div 8 = 2$ (remainder $1$)` },
            { type: 'write', text: r`$12 \div 8 = 1$ (remainder $4$)` },
            { type: 'write', text: r`$48 \div 8 = 6$` },
            { type: 'write', text: r`$216$ exercise books`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`And a puzzle. The smallest 6-digit number is one hundred thousand, and the largest 5-digit number is ninety-nine thousand, nine hundred and ninety-nine. The difference between them is just one! Come on, answer a similar question.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5) Smallest 6-digit − largest 5-digit', color: BLUE },
            { type: 'write', text: r`$100\,000 - 99\,999 = 1$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`What is the sum of the smallest 4-digit number and the largest 3-digit number?`,
            choices: [r`$1999$`, r`$1000$`, r`$1099$`, r`$9999$`],
            answerIndex: 0,
            explanation: r`The smallest 4-digit number is $1000$, the largest 3-digit number is $999$. $1000 + 999 = 1999$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Not putting $0$ in an empty place: writing "three hundred and five thousand, four hundred and seventy-two" as $35\,472$ is \emph{wrong}. Correct: $305\,472$.
\end{remark}
\begin{remark}[mistake 2]
Not shifting the second partial product: $34\times 25 = 170 + 68 = 238$ is \emph{wrong}. The $2$ is a tens digit, so $34\times 20 = 680$: $170 + 680 = 850$.
\end{remark}
\begin{remark}[mistake 3]
Leaving out a zero in the quotient: $824 \div 4 = 26$ is \emph{wrong}. Check: $26\times 4 = 104 \ne 824$. Correct: $206$.
\end{remark}`,
      steps: [
        {
          say: r`Now let's look at some common mistakes. The first one: when writing three hundred and five thousand, not putting a zero in the ten thousands place. You end up with thirty-five thousand — a completely different number! We always write zero in an empty place.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$35\,472$ ✗`, color: RED },
            { type: 'write', text: r`$305\,472$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake: not shifting the second row when multiplying thirty-four by twenty-five. Here the two means two tens, that is twenty! So we add six hundred and eighty, not sixty-eight.`,
          board: [
            { type: 'write', text: r`$34\times 25 = 170 + 68 = 238$ ✗`, color: RED },
            { type: 'write', text: r`$34\times 25 = 170 + 680 = 850$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third mistake: losing the zero in the quotient — eight hundred and twenty-four divided by four is not twenty-six! If we check, twenty-six times four is one hundred and four. Always check by multiplying. Come on, now divide one yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$824 \div 4 = 26$ ✗, because $26\times 4 = 104$`, color: RED },
            { type: 'write', text: r`$824 \div 4 = 206$ ✓`, color: GREEN },
            { type: 'write', text: 'Check by multiplying!', color: RED },
          ],
          check: {
            question: r`What is $618 \div 3$?`,
            choices: ['$206$', '$26$', '$216$', '$260$'],
            answerIndex: 0,
            explanation: r`$6 \div 3 = 2$; $\ 1 < 3$ — write $0$ in the quotient; $\ 18 \div 3 = 6$. Check: $206\times 3 = 618$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Large numbers are split into periods of three digits from the right; an empty place is filled with $0$.
\item When rounding, look at the next digit: $5$ or more — round up.
\item Written multiplication starts with the ones; when multiplying by a 2-digit number, the second partial product is shifted one place to the left.
\item Long division starts from the left; the answer is checked by multiplication.
\end{itemize}
\textbf{Coming up next:} speed, time and distance problems, equations, finding a fraction of a number.`,
      steps: [
        {
          say: r`Let's sum up. We read large numbers by splitting them into periods of three from the right, and we write zero in an empty place. Multiplication starts with the ones, and division starts from the left. We always check the answer with the inverse operation.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$305\,472$: periods, empty place — $0$` },
            { type: 'write', text: r`$347\times 6 = 2082$ (from the ones)` },
            { type: 'write', text: r`$936 \div 4 = 234$ (from the left)` },
            { type: 'write', text: 'Check with the inverse operation!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Today we counted books and exercise books and read large numbers. In the next lesson we'll use what we've learned to solve speed and distance problems. Well done, you did a brilliant job today!`,
          board: [
            { type: 'write', text: 'Next: speed, equations, fractions' },
            { type: 'write', text: r`$1728 \div 8 = 216$ — exercise books`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
