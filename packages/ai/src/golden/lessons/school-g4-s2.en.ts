import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 4. Word problems: speed, time, distance; simple equations; finding a fraction of a number — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s2',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Word problems',
    objectives: [
      'Solve motion problems using the relationship between speed, time and distance',
      'Solve simple equations by finding an unknown addend, minuend, factor or dividend',
      'Check the answer to an equation',
      'Find a unit fraction and a fraction of a number, and find a number from its fraction',
      'Read a word problem and choose the right operation',
    ],
    prerequisites: [
      'Operations with multi-digit numbers',
      'Parts of operations: addend, factor, dividend',
      'The idea of a fraction of a number',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: operations and fractions',
        goal: 'Refresh the names of the parts of operations and finding a fraction of a number',
        keyPoints: [
          '25 + 15 = 40: addends and sum',
          '6 · 9 = 54: factors and product',
          'Fraction of a number: divide the number by the denominator',
        ],
        exampleIdeas: ['1/3 of 12 = 4', '1/4 of 20 = 5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'Three real-life questions: travel time, a mystery number, part of a book',
        keyPoints: [
          'A bus travels at 60 km/h. How many hours does it take to cover 300 km?',
          'I think of a number, add 15 and get 40 — what is the number?',
          '2/5 of a book is 40 pages — how many pages does the book have?',
        ],
        exampleIdeas: ['300 ÷ 60', 'x + 15 = 40', '2/5 → 40 pages'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Drawing the journey hour by hour',
        goal: 'Students notice from the picture that distance = speed · time',
        keyPoints: [
          '60 km every hour — that is the speed',
          'In 3 hours: 60 + 60 + 60 = 60 · 3 = 180 km',
        ],
        exampleIdeas: ['60 · 3 = 180 km'],
      },
      {
        id: 'speed',
        kind: 'define',
        title: 'Speed, time, distance',
        goal: 'The three formulas and the rule about units',
        keyPoints: [
          'Speed is the distance travelled per unit of time',
          's = v · t, v = s ÷ t, t = s ÷ v',
          'The units must match',
        ],
        exampleIdeas: ['300 ÷ 60 = 5 hours', '240 ÷ 4 = 60 km/h'],
      },
      {
        id: 'equations',
        kind: 'method',
        title: 'Simple equations',
        goal: 'Rules for finding an unknown part of an operation, and checking',
        keyPoints: [
          'Unknown addend = sum − known addend',
          'Unknown minuend = difference + subtrahend',
          'Unknown factor = product ÷ known factor',
          'Unknown dividend = quotient · divisor',
          'Check by substituting the number for x',
        ],
        exampleIdeas: ['x + 15 = 40 → 25', 'x − 8 = 12 → 20', 'x · 6 = 54 → 9', 'x ÷ 4 = 7 → 28'],
      },
      {
        id: 'fraction',
        kind: 'method',
        title: 'Finding a fraction of a number',
        goal: 'Find m/n of a number, and find a number from its fraction',
        keyPoints: [
          'm/n of a number: divide by n, then multiply by m',
          'Number from its fraction: find one part, then multiply by the denominator',
        ],
        exampleIdeas: ['3/5 of 40 = 24', 'If 2/3 of a number is 18, the number is 27'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'A staircase: distance → time → equation problem → fraction → meeting → number from its fraction',
        keyPoints: [
          'Finding distance',
          'Finding time',
          'A mystery number problem with an equation',
          'Number of girls in a class (fraction)',
          'Moving towards each other',
          'The book problem (number from its fraction)',
        ],
        exampleIdeas: [
          '70 · 3 = 210 km',
          '36 ÷ 12 = 3 hours',
          'x ÷ 3 = 12 → 36',
          '3/8 of 32 = 12',
          '81 ÷ (12 + 15) = 3 hours',
          '2/5 is 40 pages → 100 pages',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and find the correct way',
        keyPoints: [
          'Computing 12 − 8 in x − 8 = 12',
          'Dividing by 3 when finding 3/5 of a number',
          'Mixing up hours and minutes',
        ],
        exampleIdeas: [
          'x − 8 = 12 → x = 4 ✗',
          '3/5 of 40: 40 ÷ 3 ✗',
          '60 km/h · 30 min = 1800 km ✗',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the main ideas together',
        keyPoints: [
          'Distance equals speed times time: s = v · t; speed and time are found by dividing, and the units must match.',
          'In an equation we find the unknown part using the links between operations, then check the answer by substituting it for x.',
          'To find m/n of a number, divide it by n and multiply by m; to find a number from its fraction, do the reverse.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Let us recall the names of the parts of operations:
\begin{itemize}
\item $25 + 15 = 40$: $25$ and $15$ are \textbf{addends}, $40$ is the \textbf{sum};
\item $20 - 8 = 12$: $20$ is the \textbf{minuend}, $8$ is the \textbf{subtrahend}, $12$ is the \textbf{difference};
\item $6\cdot 9 = 54$: $6$ and $9$ are \textbf{factors}, $54$ is the \textbf{product};
\item $28 \div 4 = 7$: $28$ is the \textbf{dividend}, $4$ is the \textbf{divisor}, $7$ is the \textbf{quotient}.
\end{itemize}
To find a unit fraction of a number, we divide the number by the denominator: $\frac{1}{3}$ of $12$ is $12 \div 3 = 4$.`,
      steps: [
        {
          say: r`Hello! Today we become real problem solvers: we will solve motion problems, equations and fraction problems. First, let's remember the names of the parts of operations. In addition we have addends and the sum; in multiplication we have factors and the product.`,
          board: [
            { type: 'write', text: 'Parts of operations', color: BLUE },
            { type: 'write', text: r`$25 + 15 = 40$: addends, sum` },
            { type: 'write', text: r`$20 - 8 = 12$: minuend, subtrahend, difference` },
            { type: 'write', text: r`$6\cdot 9 = 54$: factors, product` },
            { type: 'write', text: r`$28 \div 4 = 7$: dividend, divisor, quotient` },
          ],
        },
        {
          say: r`Let's also remember fractions: to find a unit fraction of a number, we divide it by the denominator. One third of twelve is four. Now you tell me: what is one quarter of twenty?`,
          board: [
            { type: 'write', text: r`$\frac{1}{3}$ of 12 $= 12 \div 3 = 4$`, color: GREEN },
            { type: 'write', text: r`$\frac{1}{4}$ of 20 $= \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $\frac{1}{4}$ of $20$?`,
            choices: ['$5$', '$4$', '$80$', '$16$'],
            answerIndex: 0,
            explanation: r`Divide the number by the denominator: $20 \div 4 = 5$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[the journey]
A bus travels at $60$ km/h and has to cover $300$ km. How many hours will the journey take?
\end{example}
\begin{example}[a mystery number]
I thought of a number. When I add $15$ to it, I get $40$. What number did I think of?
\end{example}
\begin{example}[the book]
Aziza read $\frac{2}{5}$ of a book — that is $40$ pages. How many pages does the book have?
\end{example}
To solve these three problems, today we will learn three tools: \textbf{the motion formulas}, \textbf{equations} and \textbf{fractions of a number}.`,
      steps: [
        {
          say: r`Here are three interesting questions. First: a bus travels sixty kilometres an hour, and it is three hundred kilometres to Samarkand. How many hours will the journey take? Second: I thought of a number, added fifteen to it and got forty. What is the number?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) 60 km/h, 300 km. How many hours?', color: BLUE },
            { type: 'write', text: '2) Mystery number + 15 = 40. Number?', color: BLUE },
          ],
        },
        {
          say: r`Third: Aziza read two fifths of a book — that is forty pages. How many pages does the book have? We will answer all three questions by the end of the lesson. Watch carefully!`,
          board: [
            {
              type: 'write',
              text: r`3) $\frac{2}{5}$ of a book is 40 pages. Whole book?`,
              color: BLUE,
            },
            { type: 'write', text: 'Motion, equations, fractions', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`A bus covers $60$ km every hour. This number is the bus's \textbf{speed}: $60$ km/h.

Let us draw the journey hour by hour: $60$ km in the $1$st hour, another $60$ km in the $2$nd hour, another $60$ km in the $3$rd hour. Altogether:
\[ 60 + 60 + 60 = 60\cdot 3 = 180 \text{ km}. \]
So, to find the distance travelled, we multiply the speed by the time.`,
      steps: [
        {
          say: r`Let's draw the bus's journey. This line is the road. Each piece is the distance covered in one hour, that is, sixty kilometres. The bus travelled for three hours — so there are three pieces.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '60 km every hour', color: BLUE },
            { type: 'line', from: [-6, -3], to: [6, -3] },
            { type: 'line', from: [-6, -3.5], to: [-6, -2.5] },
            { type: 'line', from: [-2, -3.5], to: [-2, -2.5] },
            { type: 'line', from: [2, -3.5], to: [2, -2.5] },
            { type: 'line', from: [6, -3.5], to: [6, -2.5] },
            { type: 'point', at: [-4, -2], label: '60 km' },
            { type: 'point', at: [0, -2], label: '60 km' },
            { type: 'point', at: [4, -2], label: '60 km' },
          ],
        },
        {
          say: r`How far did it go altogether? Sixty plus sixty plus sixty — one hundred and eighty. The same number was added three times, so this is sixty times three. Look: we multiplied the speed by the time and got the distance!`,
          board: [
            { type: 'write', text: r`$60 + 60 + 60 = 60\cdot 3 = 180$ km`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now let's think the other way round. If the distance is one hundred and eighty kilometres and the speed is sixty, how do we find the time? How many sixties are there in one hundred and eighty? Three. So to find the time, we divide the distance by the speed.`,
          board: [
            { type: 'write', text: r`$180 \div 60 = 3$ hours` },
            { type: 'write', text: r`$180 \div 3 = 60$ km/h` },
          ],
        },
      ],
    },
    /* 4. speed (define) */
    {
      materialLatex: r`\begin{definition}
\textbf{Speed} is the distance travelled per unit of time. $60$ km/h means $60$ km in one hour.
\end{definition}
\begin{rule}
Distance ($s$), speed ($v$) and time ($t$) are connected like this:
\[ s = v\cdot t, \qquad v = s \div t, \qquad t = s \div v. \]
The units of speed, time and distance must match (km/h, hours, km).
\end{rule}
\begin{example}
The bus problem: $t = s \div v = 300 \div 60 = 5$ hours.
\end{example}`,
      steps: [
        {
          say: r`Now let's write the rule. We use the letter s for distance, v for speed and t for time. Distance equals speed times time. To find the speed, divide the distance by the time; to find the time, divide the distance by the speed.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Motion formulas', color: BLUE },
            { type: 'formula', latex: r`s = v\cdot t` },
            { type: 'formula', latex: r`v = s \div t \qquad t = s \div v` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now we can answer the bus question. Three hundred kilometres, speed sixty. Time — divide the distance by the speed: three hundred divided by sixty is five hours. The first question is solved!`,
          board: [
            { type: 'write', text: r`$t = 300 \div 60 = 5$ hours`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you work it out. A train covered two hundred and forty kilometres in four hours. What was its speed? Think about which formula you need.`,
          board: [{ type: 'write', text: r`$s = 240$ km, $t = 4$ h, $v = \ ?$`, color: RED }],
          check: {
            question: r`A train covered $240$ km in $4$ hours. What was its speed?`,
            choices: ['$60$ km/h', '$960$ km/h', '$236$ km/h', '$40$ km/h'],
            answerIndex: 0,
            explanation: r`$v = s \div t = 240 \div 4 = 60$ km/h.`,
          },
        },
      ],
    },
    /* 5. equations (method) */
    {
      materialLatex: r`\begin{definition}
An equality containing an unknown number (usually $x$) is called an \textbf{equation}. To solve an equation means to find the value of $x$ that makes the equality true.
\end{definition}
\begin{rule}[finding an unknown part]
\begin{itemize}
\item unknown addend $=$ sum $-$ known addend: $x + 15 = 40$, $x = 40 - 15 = 25$;
\item unknown minuend $=$ difference $+$ subtrahend: $x - 8 = 12$, $x = 12 + 8 = 20$;
\item unknown factor $=$ product $\div$ known factor: $x\cdot 6 = 54$, $x = 54 \div 6 = 9$;
\item unknown dividend $=$ quotient $\cdot$ divisor: $x \div 4 = 7$, $x = 7\cdot 4 = 28$.
\end{itemize}
\end{rule}
\textbf{Check:} substitute the number you found for $x$: $25 + 15 = 40$ — correct.`,
      steps: [
        {
          say: r`Now the second question — the mystery number. Let's call it x: x plus fifteen equals forty. That's an equation! Look at the diagram: the whole strip is forty, one part of it is fifteen, and the other part is x.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x + 15 = 40$`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [6, -2],
                [-6, -2],
              ],
            },
            { type: 'line', from: [1.5, -4], to: [1.5, -2], color: RED },
            { type: 'point', at: [-2.25, -3], label: 'x' },
            { type: 'point', at: [3.75, -3], label: '15' },
            { type: 'line', from: [-6, -5], to: [6, -5], color: GREEN },
            { type: 'point', at: [0, -5.5], label: '40' },
          ],
        },
        {
          say: r`If we take fifteen away from forty, x is left: twenty-five. This is the rule: the unknown addend equals the sum minus the known addend. Let's check: twenty-five plus fifteen is forty. Correct!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x = 40 - 15$` },
            { type: 'write', text: r`$x = 25$`, color: GREEN },
            { type: 'write', text: r`Check: $25 + 15 = 40$ ✓` },
          ],
        },
        {
          say: r`Other equations are solved the same way. To find an unknown minuend, add the subtrahend to the difference. To find an unknown factor, divide the product. The unknown dividend is the quotient times the divisor.`,
          board: [
            { type: 'write', text: r`$x - 8 = 12$, $\ x = 12 + 8 = 20$` },
            { type: 'write', text: r`$x\cdot 6 = 54$, $\ x = 54 \div 6 = 9$` },
            { type: 'write', text: r`$x \div 4 = 7$, $\ x = 7\cdot 4 = 28$` },
            { type: 'write', text: 'Always check!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's try one. x times seven equals fifty-six. How do we find an unknown factor? Find the answer, and don't forget to check it.`,
          board: [{ type: 'write', text: r`$x\cdot 7 = 56$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`Solve the equation $x\cdot 7 = 56$.`,
            choices: ['$8$', '$49$', '$63$', '$392$'],
            answerIndex: 0,
            explanation: r`Unknown factor $=$ product $\div$ known factor: $x = 56 \div 7 = 8$. Check: $8\cdot 7 = 56$.`,
          },
        },
      ],
    },
    /* 6. fraction (method) */
    {
      materialLatex: r`\begin{rule}[finding a fraction of a number]
To find $\frac{m}{n}$ of a number, divide the number by $n$ and multiply the result by $m$:
\[ \frac{3}{5} \text{ of } 40 = 40 \div 5\cdot 3 = 8\cdot 3 = 24. \]
\end{rule}
\begin{rule}[finding a number from its fraction]
If $\frac{m}{n}$ of a number is known, first find one part (divide the known amount by $m$), then multiply it by $n$.
\end{rule}
\begin{example}
$\frac{2}{3}$ of a number is $18$. Find the number.
\end{example}
\begin{solution}
One part ($\frac{1}{3}$): $18 \div 2 = 9$. The whole number: $9\cdot 3 = 27$.
\end{solution}`,
      steps: [
        {
          say: r`Now fractions. Let's find three fifths of forty. We draw forty as a strip and split it into five equal parts. One part is forty divided by five, which is eight. We need three parts: eight times three is twenty-four.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{3}{5}$ of 40`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [5, -4],
                [5, -2],
                [-5, -2],
              ],
            },
            { type: 'line', from: [-3, -4], to: [-3, -2] },
            { type: 'line', from: [-1, -4], to: [-1, -2] },
            { type: 'line', from: [1, -4], to: [1, -2] },
            { type: 'line', from: [3, -4], to: [3, -2] },
            { type: 'line', from: [-5, -4.4], to: [1, -4.4], color: RED },
            { type: 'write', text: r`$40 \div 5 = 8$, $\ 8\cdot 3 = 24$`, color: GREEN },
          ],
        },
        {
          say: r`The reverse problem: two thirds of a number is eighteen. What is the number? If two parts make eighteen, one part is nine. The whole number is three parts: nine times three is twenty-seven.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{2}{3}$ of a number $= 18$. Number $= \ ?$`,
              color: BLUE,
            },
            { type: 'write', text: r`One part: $18 \div 2 = 9$` },
            { type: 'write', text: r`Number: $9\cdot 3 = 27$`, color: GREEN },
            {
              type: 'write',
              text: 'Fraction of: divide by denominator, × numerator',
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now you work it out: what is two thirds of thirty? First divide by the denominator, then multiply by the numerator.`,
          board: [{ type: 'write', text: r`$\frac{2}{3}$ of 30 $= \ ?$`, color: RED }],
          check: {
            question: r`What is $\frac{2}{3}$ of $30$?`,
            choices: ['$20$', '$15$', '$10$', '$45$'],
            answerIndex: 0,
            explanation: r`$30 \div 3 = 10$ is one part, $10\cdot 2 = 20$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
A car travelled at $70$ km/h for $3$ hours. How far did it go?
\end{example}
\begin{solution}
$s = v\cdot t = 70\cdot 3 = 210$ km.
\end{solution}
\begin{example}
A cyclist rode $36$ km at $12$ km/h. How many hours did he ride?
\end{example}
\begin{solution}
$t = s \div v = 36 \div 12 = 3$ hours.
\end{solution}
\begin{example}[a mystery number]
If a mystery number is divided by $3$, the result is $12$. What is the number?
\end{example}
\begin{solution}
$x \div 3 = 12$, $\ x = 12\cdot 3 = 36$. Check: $36 \div 3 = 12$.
\end{solution}
\begin{example}[the class]
There are $32$ students in a class, and $\frac{3}{8}$ of them are girls. How many girls and how many boys are in the class?
\end{example}
\begin{solution}
Girls: $32 \div 8\cdot 3 = 4\cdot 3 = 12$. Boys: $32 - 12 = 20$.
\end{solution}
\begin{example}[meeting]
Two villages are $81$ km apart. Two cyclists set off at the same time from the villages towards each other. The first rides at $12$ km/h, the second at $15$ km/h. After how many hours will they meet?
\end{example}
\begin{solution}
Every hour they get $12 + 15 = 27$ km closer. Time: $81 \div 27 = 3$ hours. Check: $12\cdot 3 + 15\cdot 3 = 36 + 45 = 81$ km.
\end{solution}
\begin{example}[the book]
Aziza read $\frac{2}{5}$ of a book — that is $40$ pages. How many pages does the book have?
\end{example}
\begin{solution}
One part ($\frac{1}{5}$): $40 \div 2 = 20$ pages. The whole book: $20\cdot 5 = 100$ pages.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. First: a car travelled at seventy kilometres an hour for three hours. Distance is speed times time: seventy times three, two hundred and ten kilometres. Second: a cyclist rode thirty-six kilometres at twelve kilometres an hour — the time is thirty-six divided by twelve, three hours.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $v = 70$ km/h, $t = 3$ h`, color: BLUE },
            { type: 'write', text: r`$s = 70\cdot 3 = 210$ km`, color: GREEN },
            { type: 'write', text: r`2) $v = 12$ km/h, $s = 36$ km`, color: BLUE },
            { type: 'write', text: r`$t = 36 \div 12 = 3$ hours`, color: GREEN },
          ],
          check: {
            question: r`A pedestrian walked at $5$ km/h for $4$ hours. How far did he walk?`,
            choices: ['$20$ km', '$9$ km', '$1$ km', '$54$ km'],
            answerIndex: 0,
            explanation: r`$s = v\cdot t = 5\cdot 4 = 20$ km.`,
          },
        },
        {
          say: r`Third — a mystery number: if we divide it by three, we get twelve. Let's write an equation: x divided by three equals twelve. The unknown dividend is the quotient times the divisor: twelve times three, thirty-six.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $x \div 3 = 12$`, color: BLUE },
            { type: 'write', text: r`$x = 12\cdot 3 = 36$`, color: GREEN },
            { type: 'write', text: r`Check: $36 \div 3 = 12$ ✓` },
          ],
        },
        {
          say: r`Fourth — the class. Three eighths of thirty-two students are girls. First divide by eight — four, then multiply by three — twelve girls. The rest are boys: thirty-two minus twelve is twenty.`,
          board: [
            {
              type: 'write',
              text: r`4) 32 students, $\frac{3}{8}$ of them are girls`,
              color: BLUE,
            },
            { type: 'write', text: r`Girls: $32 \div 8\cdot 3 = 4\cdot 3 = 12$` },
            { type: 'write', text: r`Boys: $32 - 12 = 20$`, color: GREEN },
          ],
        },
        {
          say: r`The fifth one is harder — a meeting problem. Two villages are eighty-one kilometres apart, and two cyclists set off towards each other. One rides twelve kilometres an hour, the other fifteen. Look: every hour the distance between them shrinks by twelve plus fifteen, that is, twenty-seven kilometres!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5) 81 km, 12 km/h and 15 km/h', color: BLUE },
            { type: 'line', from: [-6, -3], to: [6, -3] },
            { type: 'point', at: [-6, -3], label: 'A' },
            { type: 'point', at: [6, -3], label: 'B' },
            { type: 'point', at: [-0.67, -3], label: 'C' },
            { type: 'line', from: [-6, -4], to: [-0.67, -4], color: BLUE },
            { type: 'line', from: [-0.67, -5], to: [6, -5], color: RED },
            { type: 'write', text: r`Every hour: $12 + 15 = 27$ km` },
          ],
        },
        {
          say: r`How many twenty-sevens are there in eighty-one? Three! So they will meet after three hours. Let's check: the first rides thirty-six kilometres, the second forty-five — eighty-one altogether.`,
          board: [
            { type: 'write', text: r`$t = 81 \div 27 = 3$ hours`, color: GREEN },
            { type: 'write', text: r`Check: $36 + 45 = 81$ km ✓` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`And the last one — the book question from the start of the lesson. Two fifths of the book is forty pages. If two parts are forty, one part is twenty pages. The whole book is five parts: twenty times five, one hundred pages. Now solve a problem like this yourself!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`6) $\frac{2}{5}$ is 40 pages. Whole book?`, color: BLUE },
            { type: 'write', text: r`One part: $40 \div 2 = 20$ pages` },
            { type: 'write', text: r`Book: $20\cdot 5 = 100$ pages`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`$\frac{3}{4}$ of a number is $27$. Find the number.`,
            choices: ['$36$', '$20$', '$9$', '$108$'],
            answerIndex: 0,
            explanation: r`One part: $27 \div 3 = 9$. The whole number: $9\cdot 4 = 36$. Check: $36 \div 4\cdot 3 = 27$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
In $x - 8 = 12$, writing $x = 12 - 8 = 4$ is \emph{wrong}. Check: $4 - 8$ is not $12$! Unknown minuend $=$ difference $+$ subtrahend: $x = 12 + 8 = 20$.
\end{remark}
\begin{remark}[mistake 2]
To find $\frac{3}{5}$ of $40$, dividing $40$ by $3$ is \emph{wrong}. Divide by the denominator and multiply by the numerator: $40 \div 5\cdot 3 = 24$.
\end{remark}
\begin{remark}[mistake 3]
Mixing units: "a car travelling at $60$ km/h for $30$ minutes covers $60\cdot 30 = 1800$ km" is \emph{wrong}. $30$ minutes is half an hour, so the car covers $60 \div 2 = 30$ km.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: in the equation x minus eight equals twelve, subtracting eight from twelve and saying four. Let's check: four minus eight can't be twelve! The correct way: twelve plus eight is twenty.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x - 8 = 12$, $\ x = 12 - 8 = 4$ ✗`, color: RED },
            { type: 'write', text: r`$x = 12 + 8 = 20$ ✓`, color: GREEN },
            { type: 'write', text: r`Check: $20 - 8 = 12$` },
          ],
        },
        {
          say: r`The second mistake: to find three fifths of forty, dividing forty by three. Forty doesn't even divide by three! Remember: divide by the denominator, multiply by the numerator — twenty-four.`,
          board: [
            { type: 'write', text: r`$\frac{3}{5}$ of 40: $40 \div 3$ ✗`, color: RED },
            { type: 'write', text: r`$40 \div 5\cdot 3 = 24$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third mistake: mixing up hours and minutes. A car travels at sixty kilometres an hour for thirty minutes, and someone multiplies sixty by thirty — one thousand eight hundred kilometres! Thirty minutes is half an hour, so it's thirty kilometres. Now you try one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$60\cdot 30 = 1800$ km ✗`, color: RED },
            { type: 'write', text: r`30 min = half an hour: $60 \div 2 = 30$ km ✓`, color: GREEN },
            { type: 'write', text: 'Make the units match first!', color: RED },
          ],
          check: {
            question: r`A bus travelled at $80$ km/h for $15$ minutes. How far did it go? ($15$ minutes is a quarter of an hour.)`,
            choices: ['$20$ km', '$1200$ km', '$95$ km', '$65$ km'],
            answerIndex: 0,
            explanation: r`$15$ minutes is $\frac{1}{4}$ of an hour. In one hour the bus covers $80$ km, in a quarter of an hour $80 \div 4 = 20$ km.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Motion: $s = v\cdot t$, $\ v = s \div t$, $\ t = s \div v$; the units must match. When two objects move towards each other, their speeds add up.
\item Equations: find the unknown part using the links between operations, and always check.
\item $\frac{m}{n}$ of a number: divide by $n$, multiply by $m$. Number from its fraction: divide by $m$, multiply by $n$.
\end{itemize}
\textbf{Coming up next:} operations with fractions, harder motion problems, solving word problems with equations.`,
      steps: [
        {
          say: r`Let's sum up. Distance is speed times time; the other two are found by dividing. In an equation we find the unknown using the links between operations, and we check. To find a fraction of a number, divide by the denominator and multiply by the numerator.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`s = v\cdot t` },
            { type: 'write', text: r`$x + 15 = 40$, $\ x = 25$` },
            { type: 'write', text: r`$\frac{3}{5}$ of 40 $= 40 \div 5\cdot 3 = 24$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`We have answered all three questions from the start of the lesson: the bus gets there in five hours, the mystery number is twenty-five, and the book has one hundred pages. Now you are real problem solvers too. Well done, great work!`,
          board: [
            { type: 'write', text: '5 hours, 25, 100 pages', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
  ],
};
