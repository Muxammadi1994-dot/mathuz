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
/** One group of a number drawn with place-value blocks: t tens (tall sticks) and o ones (small circles). */
const group = (x0: number, y0: number, t: number, o: number) => [
  ...Array.from({ length: t }, (_, i) => rect(x0 + i * 0.8, y0, 0.5, 2.6)),
  ...Array.from({ length: o }, (_, i) => ({
    type: 'circle' as const,
    center: [x0 + t * 0.8 + 0.4, y0 + 0.4 + i * 0.9] as P,
    r: 0.3,
  })),
];

/** Grade 3. Multiplying and dividing a 2-digit number by a 1-digit number — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s4',
  locale: 'en',
  grade: 3,
  plan: {
    title: 'Written multiplication and division',
    objectives: [
      'Splits a 2-digit number into tens and ones and multiplies it by a 1-digit number: 23 × 3 = 60 + 9',
      'Multiplies in columns and remembers to add the carried ten',
      'Divides by splitting the dividend into convenient parts: 84 ÷ 3 = (60 + 24) ÷ 3',
      'Checks division by multiplication and knows that a remainder is smaller than the divisor',
      'Estimates the answer by rounding: 47 × 6 ≈ 50 × 6 = 300',
    ],
    prerequisites: [
      'The times tables',
      'Multiplying and dividing multiples of ten: 40 × 6, 60 ÷ 3',
      'Division with a remainder',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: multiples of ten',
        goal: 'Refresh the table and multiplying/dividing multiples of ten',
        keyPoints: [
          '4 × 6 = 24, so 4 tens × 6 = 24 tens = 240',
          '60 ÷ 3 = 6 tens ÷ 3 = 2 tens = 20',
          'A 2-digit number = tens + ones: 47 = 40 + 7',
        ],
        exampleIdeas: ['40 × 6 = 240', '60 ÷ 3 = 20', '47 = 40 + 7'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Beyond the times table',
        goal: 'A situation that needs multiplication and division not found in the table',
        keyPoints: [
          '6 boxes with 47 pencils each — how many altogether?',
          'Share 84 exercise books equally between 3 classes',
          'These numbers are not in the times table',
        ],
        exampleIdeas: ['47 × 6', '84 ÷ 3'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Multiplying with blocks',
        goal: 'See in a picture the idea of multiplying tens and ones separately',
        keyPoints: [
          'Take 23 three times: each has 2 tens and 3 ones',
          'Tens: 20 × 3 = 60, ones: 3 × 3 = 9',
          '23 × 3 = 60 + 9 = 69',
        ],
        exampleIdeas: ['23 × 3 = 69'],
      },
      {
        id: 'mult',
        kind: 'method',
        title: 'Multiplication: partitioning and the column method',
        goal: 'The rule (a + b) × c = a × c + b × c and carrying in the column method',
        keyPoints: [
          'Split the number into tens and ones, multiply each, then add',
          'In columns, ones first: 7 × 6 = 42, write 2, carry 4',
          'Then the tens: 4 × 6 = 24, 24 + 4 = 28',
          'Estimate: 47 ≈ 50, 50 × 6 = 300',
        ],
        exampleIdeas: ['47 × 6 = 240 + 42 = 282', '36 × 4 = 144'],
      },
      {
        id: 'div',
        kind: 'method',
        title: 'Division: convenient parts',
        goal: 'The rule (a + b) ÷ c = a ÷ c + b ÷ c, checking, and remainders',
        keyPoints: [
          'Split the dividend into parts that divide easily by the divisor',
          'First take the tens that divide exactly: 84 = 60 + 24',
          'Check with multiplication: 28 × 3 = 84',
          'The remainder is smaller than the divisor: 50 ÷ 6 = 8 r 2',
        ],
        exampleIdeas: ['84 ÷ 3 = 20 + 8 = 28', '96 ÷ 4 = 20 + 4 = 24', '50 ÷ 6 = 8 r 2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to hard',
        goal: 'A staircase: no carrying → with carrying → division → remainder problem → two-step problem',
        keyPoints: [
          'Multiplication without carrying',
          'Multiplication with carrying',
          'Division and checking',
          '"How many are needed?" — one more for the remainder',
          'Multiplication and division in one problem',
        ],
        exampleIdeas: [
          '32 × 3 = 96',
          '58 × 4 = 232',
          '72 ÷ 4 = 18',
          '50 ÷ 6 → 9 boats',
          '15 × 6 = 90, 90 ÷ 5 = 18',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Watch out: common mistakes',
        goal: 'Fix mistakes with carrying, dividing digit by digit, and remainders',
        keyPoints: [
          'Forgetting the carried ten: 47 × 6 = 242',
          'Dividing the digits separately: 84 ÷ 3 = 21',
          'A remainder bigger than the divisor: 50 ÷ 6 = 7 r 8',
        ],
        exampleIdeas: ['242 ✗ → 282 ✓', '21 ✗ → 28 ✓', '7 r 8 ✗ → 8 r 2 ✓'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring together what was learned in the lesson',
        keyPoints: [
          'To multiply a 2-digit number, we split it into tens and ones, multiply each and add; in the column method we never forget to add the carried ten.',
          'To divide, we split the dividend into parts that divide easily by the divisor and check the answer by multiplication.',
          'A remainder is always smaller than the divisor, and we check the answer with an estimate.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`From the times table we know $4\times 6=24$. If we multiply $4$ \textbf{tens} by $6$, we get $24$ tens:
\[ 40\times 6 = 240, \qquad 20\times 3 = 60. \]
Division works the same way: $6$ tens $\div 3=2$ tens, that is
\[ 60\div 3=20, \qquad 80\div 4=20. \]
\begin{rule}
Every 2-digit number is made of tens and ones: $47=40+7$, $84=80+4$.
\end{rule}`,
      steps: [
        {
          say: r`Hello! First let's remember multiples of ten. Four times six is twenty-four. What if we multiply four tens by six? We get twenty-four tens, that is two hundred and forty. Division works the same way: sixty divided by three is twenty.`,
          board: [
            { type: 'write', text: 'Remember: multiples of ten', color: BLUE },
            { type: 'write', text: r`$4 \times 6 = 24$` },
            { type: 'write', text: r`$40 \times 6 = 240$ (24 tens)`, color: GREEN },
            { type: 'write', text: r`$60 \div 3 = 20$ (6 tens ÷ 3 = 2 tens)`, color: GREEN },
            { type: 'write', text: r`$47 = 40 + 7$` },
          ],
        },
        {
          say: r`Quick, work it out: what is seventy times two? We take seven tens twice. Think of the answer in tens first, then say it as an ordinary number.`,
          board: [{ type: 'write', text: r`$70 \times 2 = \ ?$`, color: RED }],
          check: {
            question: r`What is $70 \times 2$?`,
            choices: ['$140$', '$14$', '$72$', '$1400$'],
            answerIndex: 0,
            explanation: r`$7$ tens $\times 2 = 14$ tens, that is $140$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[pencils]
A shop received $6$ boxes of pencils, with $47$ pencils in each box. How many pencils did the shop receive altogether?
\end{example}
\begin{example}[exercise books]
$84$ exercise books must be shared equally between $3$ classes. How many books does each class get?
\end{example}
The calculations we need are $47\times 6$ and $84\div 3$. They are not in the times table. Today we will learn how to work them out.`,
      steps: [
        {
          say: r`Now a real-life problem. A shop received six boxes of pencils, with forty-seven in each box. How many pencils altogether? Forty-seven times six — but that's not in the times table!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '6 boxes, 47 pencils in each', color: BLUE },
            { type: 'write', text: r`Total: $47 \times 6 = \ ?$`, color: RED },
            rect(-7.5, -3, 2, 2),
            rect(-5, -3, 2, 2),
            rect(-2.5, -3, 2, 2),
            rect(0, -3, 2, 2),
            rect(2.5, -3, 2, 2),
            rect(5, -3, 2, 2),
            { type: 'point', at: [-6.5, -2], label: '47' },
            { type: 'point', at: [6, -2], label: '47' },
          ],
        },
        {
          say: r`Another problem: eighty-four exercise books must be shared equally between three classes. Eighty-four divided by three isn't in the table either. But we have a secret key — splitting a number into tens and ones. Today we'll work with this key!`,
          board: [
            { type: 'write', text: '84 books, shared equally by 3 classes', color: BLUE },
            { type: 'write', text: r`$84 \div 3 = \ ?$`, color: RED },
            { type: 'write', text: 'Key: tens + ones', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's look at $23\times 3$ with blocks: $23$ is $2$ ten-sticks and $3$ ones. We take it $3$ times.
\begin{itemize}
\item Tens: $2\times 3=6$ tens, that is $20\times 3=60$.
\item Ones: $3\times 3=9$.
\end{itemize}
\[ 23\times 3 = 20\times 3 + 3\times 3 = 60 + 9 = 69. \]`,
      steps: [
        {
          say: r`Let's look at it with blocks. Twenty-three is two ten-sticks and three little circles for the ones. We take twenty-three three times — I've drawn three identical groups on the board.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$23 \times 3$ — with blocks`, color: BLUE },
            ...group(-7.5, -1, 2, 3),
            ...group(-2.5, -1, 2, 3),
            ...group(2.5, -1, 2, 3),
            { type: 'write', text: '23 = 2 tens + 3 ones' },
          ],
        },
        {
          say: r`Now let's count them separately. Sticks: two in each group, so in three groups there are six tens, that is sixty. Circles: three times three is nine. Altogether: sixty plus nine — sixty-nine!`,
          board: [
            { type: 'write', text: r`Tens: $20 \times 3 = 60$` },
            { type: 'write', text: r`Ones: $3 \times 3 = 9$` },
            { type: 'formula', latex: r`23 \times 3 = 60 + 9 = 69` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now picture the blocks yourself. Let's multiply fourteen by four: one ten and four ones, four times. How many tens, how many ones, and how much altogether?`,
          board: [
            { type: 'write', text: r`$14 \times 4 = 10 \times 4 + 4 \times 4 = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $14 \times 4$?`,
            choices: ['$56$', '$44$', '$416$', '$54$'],
            answerIndex: 0,
            explanation: r`$10\times 4=40$, $4\times 4=16$, $40+16=56$.`,
          },
        },
      ],
    },
    /* 4. mult (method) */
    {
      materialLatex: r`\begin{rule}[multiplying a sum by a number]
To multiply a 2-digit number by a 1-digit number, split it into tens and ones, multiply each part and add the results:
\[ (a+b)\times c = a\times c + b\times c. \]
\end{rule}
\begin{example}
$47\times 6 = 40\times 6 + 7\times 6 = 240 + 42 = 282$.
\end{example}
\begin{rule}[the column method]
First multiply the \textbf{ones}: $7\times 6=42$ — write $2$ in the ones column and \textbf{carry} $4$ tens. Then multiply the \textbf{tens}: $4\times 6=24$ tens, add the carried $4$ — $28$ tens.
\[ \begin{array}{r} 47 \\ \times\,\ 6 \\ \hline 282 \end{array} \]
\end{rule}
\begin{remark}[estimate]
$47\approx 50$, $50\times 6=300$. The answer should be close to $300$ — $282$ looks right.
\end{remark}`,
      steps: [
        {
          say: r`Now back to the pencil problem: forty-seven times six. We split forty-seven into forty and seven. Forty times six is two hundred and forty. Seven times six is forty-two. Add them: two hundred and eighty-two.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Multiplying by partitioning', color: BLUE },
            { type: 'write', text: r`$47 \times 6 = 40 \times 6 + 7 \times 6$` },
            { type: 'write', text: r`$= 240 + 42$` },
            { type: 'write', text: r`$= 282$`, color: GREEN },
            { type: 'formula', latex: r`(a + b) \times c = a \times c + b \times c` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now let's write the same thing in a short way, in columns. Ones first: seven times six is forty-two. We write the two under the ones and carry the four tens — I've written it in red at the top. Then the tens: four times six is twenty-four, plus the carried four — twenty-eight.`,
          board: [
            { type: 'write', text: 'The column method', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & & {\color{#e03131}\scriptstyle 4} & \\ & & 4 & 7 \\ \times & & & 6 \\ \hline & 2 & 8 & 2 \end{array}`,
            },
            { type: 'write', text: r`$7 \times 6 = 42$: write 2, carry 4` },
            { type: 'write', text: r`$4 \times 6 = 24$, $24 + 4 = 28$` },
          ],
        },
        {
          say: r`Let's check the answer with an estimate. Forty-seven is about fifty. Fifty times six is three hundred. Our answer, two hundred and eighty-two, is close to three hundred, so we can trust it. Now you try: thirty-six times four.`,
          board: [
            { type: 'write', text: r`Estimate: $47 \approx 50$, $50 \times 6 = 300$` },
            { type: 'write', text: r`$282$ is close to $300$ ✓`, color: GREEN },
            { type: 'write', text: r`$36 \times 4 = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $36 \times 4$?`,
            choices: ['$144$', '$124$', '$1224$', '$134$'],
            answerIndex: 0,
            explanation: r`$6\times 4=24$: write $4$, carry $2$. $3\times 4=12$, $12+2=14$. Answer: $144$. Or: $120+24=144$.`,
          },
        },
      ],
    },
    /* 5. div (method) */
    {
      materialLatex: r`\begin{rule}[dividing a sum by a number]
Split the dividend into parts so that each part divides easily by the divisor:
\[ (a+b)\div c = a\div c + b\div c. \]
First take the tens that divide exactly by the divisor, then divide what is left together with the ones.
\end{rule}
\begin{example}
$84\div 3=(60+24)\div 3=60\div 3+24\div 3=20+8=28$. \quad Check: $28\times 3=84$ ✓.

$96\div 4=(80+16)\div 4=20+4=24$. \quad Check: $24\times 4=96$ ✓.
\end{example}
\begin{remark}[remainder]
If a number does not divide exactly, there is a remainder. The remainder is always \textbf{smaller than the divisor}: $50\div 6=8$ (remainder $2$), because $8\times 6=48$ and $50-48=2<6$.
\end{remark}`,
      steps: [
        {
          say: r`Now the exercise books: eighty-four divided by three. If we split eighty-four into eighty and four, eighty doesn't divide by three. So we split it differently: sixty and twenty-four — both divide easily by three! Sixty divided by three is twenty, twenty-four divided by three is eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Split into convenient parts', color: BLUE },
            { type: 'write', text: r`$84 \div 3 = (60 + 24) \div 3$` },
            { type: 'write', text: r`$= 60 \div 3 + 24 \div 3$` },
            { type: 'write', text: r`$= 20 + 8 = 28$`, color: GREEN },
            { type: 'write', text: r`Check: $28 \times 3 = 84$ ✓` },
            { type: 'formula', latex: r`(a + b) \div c = a \div c + b \div c` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`One more: ninety-six divided by four. Ninety doesn't divide by four, so we take eighty — that divides by four. Sixteen is left. Eighty divided by four is twenty, sixteen divided by four is four. The answer: twenty-four.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$96 \div 4 = (80 + 16) \div 4$` },
            { type: 'write', text: r`$= 20 + 4 = 24$`, color: GREEN },
            { type: 'write', text: r`Check: $24 \times 4 = 96$ ✓` },
          ],
        },
        {
          say: r`Sometimes a number doesn't divide exactly. If we divide fifty by six: six times eight is forty-eight, and two are left over. Fifty divided by six is eight, remainder two. Remember: the remainder is always smaller than the divisor. Now you: divide seventy-eight by three.`,
          board: [
            { type: 'write', text: r`$50 \div 6 = 8$ (remainder $2$)` },
            { type: 'write', text: r`$8 \times 6 = 48$, $50 - 48 = 2 < 6$` },
            { type: 'write', text: 'Remainder < divisor', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$78 \div 3 = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $78 \div 3$?`,
            choices: ['$26$', '$23$', '$36$', '$24$'],
            answerIndex: 0,
            explanation: r`$78=60+18$: $60\div 3=20$, $18\div 3=6$, $20+6=26$. Check: $26\times 3=78$ ✓.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$32\times 3$.
\end{example}
\begin{solution}
$2\times 3=6$, $3\times 3=9$ — no carrying needed. $32\times 3=96$.
\end{solution}
\begin{example}
$58\times 4$.
\end{example}
\begin{solution}
$8\times 4=32$: write $2$, carry $3$. $5\times 4=20$, $20+3=23$. Answer: $232$. Estimate: $60\times 4=240$ ✓.
\end{solution}
\begin{example}
$72\div 4$.
\end{example}
\begin{solution}
$72=40+32$: $40\div 4=10$, $32\div 4=8$. $72\div 4=18$. Check: $18\times 4=72$ ✓.
\end{solution}
\begin{example}[boats]
A boat holds $6$ people. How many boats are needed to take $50$ people across the river?
\end{example}
\begin{solution}
$50\div 6=8$ (remainder $2$). $8$ boats carry $48$ people, and the other $2$ people need one more boat: $8+1=9$. Answer: $9$ boats.
\end{solution}
\begin{example}[balls]
A school received $6$ boxes with $15$ balls in each. The balls were shared equally between $5$ classes. How many balls did each class get?
\end{example}
\begin{solution}
$1)$ $15\times 6=90$ balls altogether. $2)$ $90\div 5=(50+40)\div 5=10+8=18$ balls. Answer: $18$ balls.
\end{solution}`,
      steps: [
        {
          say: r`Now some examples — from easy to hard. The first one: thirty-two times three. Ones: two times three is six. Tens: three times three is nine. No carrying needed. The answer: ninety-six.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $32 \times 3$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & 3 & 2 \\ \times & & 3 \\ \hline & 9 & 6 \end{array}`,
            },
            { type: 'write', text: r`$32 \times 3 = 96$`, color: GREEN },
          ],
        },
        {
          say: r`The second one: fifty-eight times four. Ones: eight times four is thirty-two. Write the two, carry the three. Tens: five times four is twenty, plus three — twenty-three. The answer: two hundred and thirty-two. Estimate: sixty times four is two hundred and forty — close!`,
          board: [
            { type: 'write', text: r`2) $58 \times 4$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & & {\color{#e03131}\scriptstyle 3} & \\ & & 5 & 8 \\ \times & & & 4 \\ \hline & 2 & 3 & 2 \end{array}`,
            },
            { type: 'write', text: r`Estimate: $60 \times 4 = 240$ ✓` },
          ],
        },
        {
          say: r`The third one is division: seventy-two divided by four. From seventy we take convenient tens that divide by four — forty. Thirty-two is left. Forty divided by four is ten, thirty-two divided by four is eight. The answer: eighteen.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $72 \div 4 = (40 + 32) \div 4$`, color: BLUE },
            { type: 'write', text: r`$= 10 + 8 = 18$`, color: GREEN },
            { type: 'write', text: r`Check: $18 \times 4 = 72$ ✓` },
          ],
          check: {
            question: r`What is $64 \div 4$?`,
            choices: ['$16$', '$12$', '$21$', '$14$'],
            answerIndex: 0,
            explanation: r`$64=40+24$: $40\div 4=10$, $24\div 4=6$, so the answer is $16$. Check: $16\times 4=64$ ✓.`,
          },
        },
        {
          say: r`The fourth one is a tricky problem. A boat holds six people, and fifty people need to cross. Fifty divided by six is eight, remainder two. If we answer eight boats, two people will be left on the bank! They need one more boat: nine.`,
          board: [
            { type: 'write', text: '4) Boats for 6 people, 50 people', color: BLUE },
            { type: 'write', text: r`$50 \div 6 = 8$ (remainder $2$)` },
            { type: 'write', text: r`1 more for 2 people: $8 + 1 = 9$` },
            { type: 'write', text: 'Answer: 9 boats.', color: GREEN },
          ],
          check: {
            question: 'A taxi holds 4 people. How many taxis are needed for 30 people?',
            choices: ['$8$', '$7$', '$6$'],
            answerIndex: 0,
            explanation: r`$30\div 4=7$ (remainder $2$). One more taxi for the other $2$ people: $7+1=8$.`,
          },
        },
        {
          say: r`And the last one — a two-step problem. Six boxes with fifteen balls each, shared equally between five classes. First we find the total: fifteen times six is ninety. Then ninety divided by five: we split it into fifty and forty — ten plus eight, eighteen.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5) 6 boxes × 15 balls, shared by 5 classes', color: BLUE },
            { type: 'write', text: r`1) $15 \times 6 = 60 + 30 = 90$ balls` },
            { type: 'write', text: r`2) $90 \div 5 = (50 + 40) \div 5$` },
            { type: 'write', text: r`$= 10 + 8 = 18$ balls` },
            { type: 'write', text: 'Answer: 18 balls for each class.', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Forgetting the carried ten: $47\times 6=242$ is \emph{wrong}. The carried $4$ had to be added to $4\times 6=24$: $28$. Correct: $282$. The estimate ($300$) also shows that $242$ is too far off.
\end{remark}
\begin{remark}[mistake 2]
Dividing the digits separately: writing $84\div 3$ as "$8\div 3=2$, $4\div 3=1$", so $21$, is \emph{wrong}. Check: $21\times 3=63\ne 84$. We divide convenient parts, not digits: $84=60+24$, the answer is $28$.
\end{remark}
\begin{remark}[mistake 3]
A remainder bigger than the divisor: $50\div 6=7$ (remainder $8$) is \emph{wrong}, because $8>6$: one more six fits in. Correct: $50\div 6=8$ (remainder $2$).
\end{remark}`,
      steps: [
        {
          say: r`Now the places where we need to be careful. The first mistake: forty-seven times six is two hundred and forty-two. Where's the mistake? When multiplying the tens, they forgot to add the carried four! The estimate warns us too: the answer should be close to three hundred.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$47 \times 6 = 242$ ✗`, color: RED },
            { type: 'write', text: 'The carried 4 was forgotten!', color: RED },
            { type: 'write', text: r`$24 + 4 = 28$ → $47 \times 6 = 282$ ✓`, color: GREEN },
            { type: 'write', text: r`Estimate: $50 \times 6 = 300$` },
          ],
        },
        {
          say: r`The second mistake: dividing eighty-four by three digit by digit — eight divided by three is about two, four divided by three is about one, so the answer is twenty-one. Let's check: twenty-one times three is sixty-three, not eighty-four! The third mistake: a remainder that is bigger than the divisor.`,
          board: [
            { type: 'write', text: r`$84 \div 3 = 21$ ✗ (digit by digit)`, color: RED },
            { type: 'write', text: r`$21 \times 3 = 63 \ne 84$`, color: RED },
            { type: 'write', text: r`$84 \div 3 = (60 + 24) \div 3 = 28$ ✓`, color: GREEN },
            { type: 'write', text: r`$50 \div 6 = 7$ (r $8$) ✗ — $8 > 6$`, color: RED },
            { type: 'write', text: r`$50 \div 6 = 8$ (r $2$) ✓`, color: GREEN },
          ],
        },
        {
          say: r`Now that you know these mistakes, test yourself. Twenty-nine times three. Don't forget the carried number, and check your answer with an estimate: twenty-nine is about thirty.`,
          board: [{ type: 'write', text: r`$29 \times 3 = \ ?$`, color: RED }],
          check: {
            question: r`What is $29 \times 3$?`,
            choices: ['$87$', '$67$', '$627$', '$77$'],
            answerIndex: 0,
            explanation: r`$9\times 3=27$: write $7$, carry $2$. $2\times 3=6$, $6+2=8$. Answer: $87$. Estimate: $30\times 3=90$ ✓.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Multiplication: $(a+b)\times c=a\times c+b\times c$; \quad $47\times 6=240+42=282$.
\item In columns: ones first, then tens; add the carried ten.
\item Division: $(a+b)\div c=a\div c+b\div c$; \quad $84\div 3=(60+24)\div 3=28$.
\item Check: $28\times 3=84$. Remainder $<$ divisor.
\item Estimate: $47\times 6\approx 50\times 6=300$.
\end{itemize}`,
      steps: [
        {
          say: r`Let's sum up. To multiply, we split the number into tens and ones, multiply each and add. In the column method, ones first, then tens — and we never forget the carried number.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`47 \times 6 = 240 + 42 = 282` },
            { type: 'formula', latex: r`84 \div 3 = (60 + 24) \div 3 = 28` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`To divide, we split the dividend into convenient parts and check the answer by multiplication. The remainder is always smaller than the divisor. Now you can solve the pencil and exercise book problems yourself: two hundred and eighty-two pencils, and twenty-eight books for each class!`,
          board: [
            { type: 'write', text: r`Check: $28 \times 3 = 84$ ✓` },
            { type: 'write', text: 'Remainder < divisor', color: RED },
            { type: 'write', text: r`Estimate: $47 \times 6 \approx 300$` },
          ],
        },
      ],
    },
  ],
};
