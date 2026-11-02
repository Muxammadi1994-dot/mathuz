import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 6. Positive and negative numbers, absolute value, operations with rational numbers, equations — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s3',
  locale: 'en',
  grade: 6,
  plan: {
    title: 'Rational numbers: sign rules and equations',
    objectives: [
      'Show positive and negative numbers on a number line and compare them',
      'Understand the absolute value of a number as a distance and calculate it',
      'Apply the sign rules when adding, subtracting, multiplying and dividing rational numbers',
      'Solve linear equations by moving terms across, and check the answer',
    ],
    prerequisites: [
      'The number ray',
      'Adding, subtracting, multiplying and dividing fractions',
      'Order of operations',
      'Simple equations (x + a = b, ax = b)',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: the number ray and fractions',
        goal: 'Refresh the number ray, placing numbers on it and operations with fractions',
        keyPoints: [
          'On the ray, the number further right is bigger',
          'Adding/subtracting fractions: a common denominator',
        ],
        exampleIdeas: ['0, 1, 2, 3 on the ray', '3/4 − 1/2 = 1/4'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'Real-life situations where natural numbers are not enough: temperature, debt',
        keyPoints: ['The temperature rose by 8° from −5°', 'Can we subtract 7 from 3?'],
        exampleIdeas: ['−5 + 8 = 3', '3 − 7 = −4'],
      },
      {
        id: 'integers',
        kind: 'define',
        title: 'Positive and negative numbers',
        goal: 'The number line, opposite numbers, integers and rational numbers, comparing',
        keyPoints: [
          'Positive numbers are to the right of zero, negative numbers to the left',
          'Opposite numbers: 5 and −5',
          'A rational number is a number of the form a/b',
          'The number further right is bigger: −3 > −7',
        ],
        exampleIdeas: ['−3 > −7', '−2/3 is rational'],
      },
      {
        id: 'absolute',
        kind: 'define',
        title: 'Absolute value',
        goal: 'Define absolute value as the distance from zero and calculate it',
        keyPoints: [
          '|a| is the distance from a to 0',
          '|7| = |−7| = 7, |0| = 0',
          '|a − b| is the distance between two points',
          '|x| = 4 → x = 4 or x = −4',
        ],
        exampleIdeas: ['|−3 − 5| = 8', '|x − 2| = 5 → 7 or −3'],
      },
      {
        id: 'ops',
        kind: 'method',
        title: 'Operations: the sign rules',
        goal: 'See addition as movement along the number line and derive the rules for adding, subtracting, multiplying and dividing',
        keyPoints: [
          'Same sign: add the absolute values, keep the common sign',
          'Different signs: subtract the smaller absolute value from the larger, take the sign of the larger',
          'Subtraction: a − b = a + (−b)',
          'Multiplication/division: same signs → +, different signs → −',
        ],
        exampleIdeas: ['−8 + 3 = −5', '−8 + (−3) = −11', '−8 − (−3) = −5', '(−6)·(−4) = 24'],
      },
      {
        id: 'equations',
        kind: 'method',
        title: 'Solving equations',
        goal: 'Move a term across with the opposite sign and divide both sides by the same number',
        keyPoints: [
          'Move a term to the other side with the opposite sign',
          'Divide both sides by the same non-zero number',
          'Check the answer by substituting it into the equation',
        ],
        exampleIdeas: ['3x + 7 = −8 → x = −5'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: subtraction → order of operations → fractions → equation → equation with brackets',
        keyPoints: [
          'Subtracting a negative number',
          'Signs and order of operations in an expression',
          'Negative fractions',
          'The unknown on both sides',
          'An equation with brackets',
        ],
        exampleIdeas: [
          '−8 − (−3) = −5',
          '(−6)·(−4) − 30 ÷ (−5) = 30',
          '−3/4 + 1/2 = −1/4; (−2/3)·9/4 = −3/2',
          '5x − 4 = 2x + 11 → x = 5',
          '2(x − 3) − 3(x + 1) = −4 → x = −5',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Writing −8 − (−3) = −11',
          'Writing (−2)·(−3) = −6',
          'Not changing the sign when moving a term across',
          'Writing only one root of |x| = 4',
        ],
        exampleIdeas: ['3x + 7 = −8 → 3x = −1 ✗', '|−3 + 1| = 4 ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the key rules together and link them to the next topics',
        keyPoints: [
          'On the number line the number further right is bigger, and the absolute value of a number is its distance from zero, so it is never negative.',
          'We replace subtraction with adding the opposite number; when multiplying or dividing, numbers with the same sign give a positive result and numbers with different signs give a negative one.',
          'In an equation we move a term to the other side with the opposite sign, divide both sides by the same number and check the answer by substituting it back.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The \textbf{number ray} is a ray with a starting point $O$ (the number $0$), a unit length and a direction. On the ray, the number further to the right is bigger: $1 < 2 < 3$.
\begin{rule}
To add or subtract fractions, we write them with a common denominator:
\[ \frac{3}{4} - \frac{1}{2} = \frac{3}{4} - \frac{2}{4} = \frac{1}{4}. \]
\end{rule}
Today we will apply this knowledge to \textbf{negative numbers} as well.`,
      steps: [
        {
          say: r`Hello! Today we're going to extend the world of numbers — we'll meet numbers smaller than zero. First let's recall: on the number ray, numbers start at zero and go to the right. Look, the number further to the right is always bigger.`,
          board: [
            { type: 'write', text: 'The number ray', color: BLUE },
            { type: 'line', from: [0, -3], to: [8, -3] },
            { type: 'point', at: [0, -3], label: '0' },
            { type: 'point', at: [2, -3], label: '1' },
            { type: 'point', at: [4, -3], label: '2' },
            { type: 'point', at: [6, -3], label: '3' },
            { type: 'write', text: r`$1 < 2 < 3$: the one on the right is bigger` },
          ],
        },
        {
          say: r`We'll need fractions too. To add or subtract fractions, we give them a common denominator. Go on, subtract one half from three quarters!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Common denominator', color: BLUE },
            { type: 'write', text: r`$\frac{3}{4} - \frac{1}{2} = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $\frac{3}{4} - \frac{1}{2}$?`,
            choices: [r`$\frac{1}{4}$`, r`$\frac{1}{2}$`, r`$\frac{2}{6}$`, r`$\frac{3}{8}$`],
            answerIndex: 0,
            explanation: r`$\frac{1}{2} = \frac{2}{4}$, so $\frac{3}{4} - \frac{2}{4} = \frac{1}{4}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[temperature]
In the morning the thermometer showed $5^\circ$ below zero, and during the day it got $8^\circ$ warmer. What was the temperature during the day?
\end{example}
\begin{example}[bank balance]
You have $3$ thousand sum on your card, and you bought something for $7$ thousand sum (the bank lent you the money). What is left on your account?
\end{example}
With natural numbers we cannot work out $3 - 7$. For situations like these we need \textbf{negative numbers}: $3 - 7 = -4$.`,
      steps: [
        {
          say: r`In winter the thermometer shows temperatures below zero — for example, five degrees below zero. We write it as minus five. If it gets eight degrees warmer during the day, what will the temperature be? We count up on the thermometer: plus three degrees.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Thermometer', color: BLUE },
            { type: 'line', from: [0, -7], to: [0, 5] },
            { type: 'point', at: [0, 0], label: '0°' },
            { type: 'point', at: [0, -5], label: '−5°' },
            { type: 'point', at: [0, 3], label: '+3°' },
            { type: 'line', from: [1, -5], to: [1, 3], color: RED },
            { type: 'write', text: r`$-5 + 8 = 3$`, color: GREEN },
          ],
        },
        {
          say: r`Another example: you have three thousand sum on your card, and you buy something for seven thousand sum. Can we subtract seven from three? With natural numbers — no! But in real life this happens: you owe four thousand sum, that is minus four.`,
          board: [
            { type: 'write', text: r`$3 - 7 = \ ?$`, color: RED },
            { type: 'write', text: r`A debt of $4$ thousand: $3 - 7 = -4$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. integers */
    {
      materialLatex: r`\begin{definition}
On the number line, \textbf{positive} numbers lie to the right of zero and \textbf{negative} numbers to the left. $-3$ is read “minus three” or “negative three”. Zero is neither positive nor negative.
\end{definition}
\begin{definition}
Numbers that differ only in their sign are called \textbf{opposite numbers}: $5$ and $-5$, $\ \frac{2}{3}$ and $-\frac{2}{3}$. The opposite of zero is zero itself.
\end{definition}
\textbf{Integers}: $\dots, -2, -1, 0, 1, 2, \dots$ A \textbf{rational number} is a number that can be written in the form $\frac{a}{b}$ ($a$ an integer, $b$ a natural number): $-\frac{2}{3}$, $\ 0.5$, $\ -4$.
\begin{rule}[comparing]
Of two numbers, the one further right on the number line is bigger. Every negative number is less than zero, and zero is less than every positive number. That is why $-3 > -7$: $-3$ is closer to zero.
\end{rule}`,
      steps: [
        {
          say: r`Now we extend the ray to the left, and we get the number line. Positive numbers are to the right of zero, negative numbers to the left. Look: three and minus three are the same distance from zero, just on opposite sides — they are opposite numbers.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The number line', color: BLUE },
            { type: 'line', from: [-8, -2], to: [8, -2] },
            { type: 'point', at: [0, -2], label: '0' },
            { type: 'point', at: [3, -2], label: '3' },
            { type: 'point', at: [-3, -2], label: '−3' },
            { type: 'point', at: [-7, -2], label: '−7' },
            { type: 'write', text: r`$3$ and $-3$ are opposite numbers`, color: GREEN },
          ],
        },
        {
          say: r`Integers are the natural numbers, their opposites and zero. If we add fractions as well, we get the rational numbers: each of them can be written as a fraction. Minus two thirds, zero point five, minus four — they are all rational numbers.`,
          board: [
            { type: 'write', text: r`Integers: $\dots, -2, -1, 0, 1, 2, \dots$` },
            {
              type: 'write',
              text: r`Rational: $\frac{a}{b}$; $\ -\frac{2}{3}$, $0.5$, $-4$`,
              color: BLUE,
            },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`The comparing rule is the same: the number on the right is bigger. Minus three is to the right of minus seven, so minus three is bigger. Check with temperature: minus three degrees is warmer than minus seven degrees! Go on, pick the correct statement.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The number on the right is bigger', color: RED },
            { type: 'write', text: r`negative $< 0 <$ positive` },
            { type: 'write', text: r`$-3 \ ? \ -7$`, color: RED },
          ],
          check: {
            question: r`Which statement is correct?`,
            choices: [r`$-3 > -7$`, r`$-7 > -3$`, r`$-3 < -7$`, r`$0 < -3$`],
            answerIndex: 0,
            explanation: r`On the number line $-3$ is to the right of $-7$ (closer to zero), so $-3 > -7$.`,
          },
        },
      ],
    },
    /* 4. absolute */
    {
      materialLatex: r`\begin{definition}
The \textbf{absolute value} (modulus) of a number is the distance from that number to zero on the number line. Notation: $|a|$.
\end{definition}
\[ |7| = 7, \qquad |-7| = 7, \qquad |0| = 0. \]
\begin{property}
\begin{itemize}
\item The absolute value of a positive number or zero is the number itself; the absolute value of a negative number is its opposite: if $a < 0$, then $|a| = -a$.
\item An absolute value is never negative; opposite numbers have equal absolute values.
\item $|a - b|$ is the distance between the points with coordinates $a$ and $b$: $|-3 - 5| = |-8| = 8$.
\end{itemize}
\end{property}
\begin{example}
The equation $|x| = 4$ has two roots: $x = 4$ and $x = -4$. $\ |x - 2| = 5$ gives $x - 2 = 5$ or $x - 2 = -5$, that is $x = 7$ or $x = -3$.
\end{example}`,
      steps: [
        {
          say: r`Now a new idea — absolute value. The absolute value of a number is its distance from zero. Seven is seven steps to the right of zero, and minus seven is seven steps to the left. A distance is always positive, so both have an absolute value of seven.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Absolute value $|a|$ — distance from 0`, color: BLUE },
            { type: 'line', from: [-8, -2], to: [8, -2] },
            { type: 'point', at: [0, -2], label: '0' },
            { type: 'point', at: [7, -2], label: '7' },
            { type: 'point', at: [-7, -2], label: '−7' },
            { type: 'line', from: [-7, -1], to: [0, -1], color: RED },
            { type: 'line', from: [0, -1], to: [7, -1], color: GREEN },
            { type: 'write', text: r`$|7| = 7$, $\ |-7| = 7$, $\ |0| = 0$`, color: GREEN },
          ],
        },
        {
          say: r`We can also find distances with absolute value: the distance between two points is the absolute value of their difference. From minus three to five is eight steps. Another important thing: there are two numbers with an absolute value of four — four and minus four!`,
          board: [
            { type: 'write', text: r`$|a - b|$ — the distance between them`, color: BLUE },
            { type: 'write', text: r`$|-3 - 5| = |-8| = 8$` },
            { type: 'write', text: r`$|x| = 4$: $\ x = 4$ or $x = -4$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now a tricky question. If there's an expression inside the absolute value bars, we work it out first, then take the absolute value. What is the absolute value of minus three plus one?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Work out the inside first!', color: RED },
            { type: 'write', text: r`$|-3 + 1| = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $|-3 + 1|$?`,
            choices: ['$2$', '$4$', '$-2$', '$-4$'],
            answerIndex: 0,
            explanation: r`First work out the inside: $-3 + 1 = -2$, then $|-2| = 2$. The answer $4$ is the mistake of taking the absolute value of each number separately.`,
          },
        },
      ],
    },
    /* 5. ops */
    {
      materialLatex: r`\textbf{Adding on the number line.} Adding a positive number means moving right, adding a negative number means moving left: $-8 + 3$: from $-8$ go $3$ steps right and we reach $-5$.
\begin{rule}[addition]
\begin{itemize}
\item Numbers with the \textbf{same sign}: add the absolute values and keep the common sign: $-8 + (-3) = -11$.
\item Numbers with \textbf{different signs}: subtract the smaller absolute value from the larger one and take the sign of the number with the larger absolute value: $-8 + 3 = -5$, $\ 8 + (-3) = 5$.
\end{itemize}
\end{rule}
\begin{rule}[subtraction]
Subtraction becomes adding the opposite number: $a - b = a + (-b)$. For example, $-8 - (-3) = -8 + 3 = -5$.
\end{rule}
\begin{rule}[multiplication and division]
Multiply (divide) the absolute values. If the signs are the \textbf{same}, the result is positive; if they are \textbf{different}, it is negative:
\[ (-6)\cdot(-4) = 24, \qquad (-24) \div 3 = -8, \qquad 5\cdot(-2) = -10. \]
\end{rule}
The same rules work for fractions: $-\frac{3}{4} + \frac{1}{2} = -\frac{3}{4} + \frac{2}{4} = -\frac{1}{4}$.`,
      steps: [
        {
          say: r`Now let's look at addition on the number line. We add three to minus eight: from minus eight we move three steps to the right and arrive at minus five. If we added minus three, we would move to the left instead.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$-8 + 3$: three steps to the right`, color: BLUE },
            { type: 'line', from: [-8, -2], to: [8, -2] },
            { type: 'point', at: [-8, -2], label: '−8' },
            { type: 'point', at: [-5, -2], label: '−5' },
            { type: 'point', at: [0, -2], label: '0' },
            { type: 'line', from: [-8, -1], to: [-5, -1], color: RED },
            { type: 'write', text: r`$-8 + 3 = -5$`, color: GREEN },
          ],
        },
        {
          say: r`Let's write the rule. If the signs are the same, add the absolute values and keep the common sign. If they are different, subtract the smaller absolute value from the larger and take the sign of the number with the larger absolute value. And subtracting means adding the opposite number.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Same sign: $-8 + (-3) = -11$` },
            { type: 'write', text: r`Different: $-8 + 3 = -5$, $\ 8 + (-3) = 5$` },
            { type: 'write', text: r`Subtraction: $a - b = a + (-b)$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$-8 - (-3) = -8 + 3 = -5$`, color: GREEN },
          ],
        },
        {
          say: r`For multiplication and division the rule is even simpler: multiply the absolute values and decide the sign separately. Same signs give plus, different signs give minus. Minus six times minus four is twenty-four; minus twenty-four divided by three is minus eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Same signs $\to +$, different $\to -$`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$(-6)\cdot(-4) = 24$` },
            { type: 'write', text: r`$(-24) \div 3 = -8$, $\ 5\cdot(-2) = -10$` },
          ],
        },
        {
          say: r`It's exactly the same with fractions: if we add one half to minus three quarters, we use a common denominator and get minus one quarter. Now it's your turn: subtract minus two from minus seven!`,
          board: [
            {
              type: 'write',
              text: r`$-\frac{3}{4} + \frac{1}{2} = -\frac{3}{4} + \frac{2}{4} = -\frac{1}{4}$`,
              color: GREEN,
            },
            { type: 'write', text: r`$-7 - (-2) = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $-7 - (-2)$?`,
            choices: ['$-5$', '$-9$', '$5$', '$9$'],
            answerIndex: 0,
            explanation: r`Replace the subtraction with adding the opposite number: $-7 + 2 = -5$.`,
          },
        },
      ],
    },
    /* 6. equations */
    {
      materialLatex: r`\begin{definition}
An equality containing an unknown is called an \textbf{equation}; a number that turns it into a true equality is called a \textbf{root} (solution) of the equation.
\end{definition}
\begin{rule}[solving an equation]
\begin{enumerate}
\item If there are brackets, expand them.
\item Move a term from one side of the equation to the other with the \textbf{opposite sign}: terms with the unknown to the left, numbers to the right.
\item Collect like terms.
\item Divide both sides by the (non-zero) number in front of the unknown.
\item Check the answer by substituting it into the equation.
\end{enumerate}
\end{rule}
\begin{example}
$3x + 7 = -8 \ \Rightarrow\ 3x = -8 - 7 = -15 \ \Rightarrow\ x = -5$. Check: $3\cdot(-5) + 7 = -15 + 7 = -8$.
\end{example}`,
      steps: [
        {
          say: r`So how do these rules work in an equation? The key rule: when we move a term to the other side of the equation, its sign changes. Three x plus seven equals minus eight: we move the seven to the right and it becomes minus seven. Then we divide both sides by three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Move a term across — its sign changes', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$3x + 7 = -8$`, color: BLUE },
            { type: 'write', text: r`$3x = -8 - 7$` },
            { type: 'write', text: r`$3x = -15$` },
            { type: 'write', text: r`$x = -15 \div 3 = -5$`, color: GREEN },
          ],
        },
        {
          say: r`Always check: we substitute minus five. Three times minus five is minus fifteen, plus seven is minus eight. Correct! Now you solve this one: four x minus three equals minus eleven.`,
          board: [
            { type: 'write', text: r`Check: $3\cdot(-5) + 7 = -8$ ✓`, color: GREEN },
            { type: 'write', text: r`$4x - 3 = -11$, $\ x = \ ?$`, color: RED },
          ],
          check: {
            question: r`Solve the equation $4x - 3 = -11$.`,
            choices: ['$x = -2$', '$x = 2$', r`$x = -3.5$`, '$x = -8$'],
            answerIndex: 0,
            explanation: r`$4x = -11 + 3 = -8$, $\ x = -8 \div 4 = -2$. The answer $-3.5$ is the mistake of not changing the sign of $-3$ when moving it across.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Calculate: $-8 - (-3)$.
\end{example}
\begin{solution}
$-8 - (-3) = -8 + 3 = -5$.
\end{solution}
\begin{example}
Calculate: $(-6)\cdot(-4) - 30 \div (-5)$.
\end{example}
\begin{solution}
Multiplication and division first: $(-6)\cdot(-4) = 24$, $\ 30 \div (-5) = -6$. Then $24 - (-6) = 24 + 6 = 30$.
\end{solution}
\begin{example}
Calculate: $\left(-\frac{2}{3}\right)\cdot\frac{9}{4}$.
\end{example}
\begin{solution}
The signs are different, so the result is negative: $-\frac{2\cdot 9}{3\cdot 4} = -\frac{18}{12} = -\frac{3}{2} = -1\frac{1}{2}$.
\end{solution}
\begin{example}
Solve: $5x - 4 = 2x + 11$.
\end{example}
\begin{solution}
$5x - 2x = 11 + 4$, $\ 3x = 15$, $\ x = 5$. Check: $5\cdot 5 - 4 = 21$, $\ 2\cdot 5 + 11 = 21$.
\end{solution}
\begin{example}[exam level]
Solve: $2(x - 3) - 3(x + 1) = -4$.
\end{example}
\begin{solution}
Expand the brackets: $2x - 6 - 3x - 3 = -4$. Collect like terms: $-x - 9 = -4$. $\ -x = -4 + 9 = 5$, $\ x = -5$.
Check: $2(-5 - 3) - 3(-5 + 1) = 2\cdot(-8) - 3\cdot(-4) = -16 + 12 = -4$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. The first: we subtract minus three from minus eight. Replace subtraction with adding the opposite number: minus eight plus three. The answer is minus five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $-8 - (-3)$`, color: BLUE },
            { type: 'write', text: r`$= -8 + 3 = -5$`, color: GREEN },
          ],
        },
        {
          say: r`The second is about order of operations and signs. Multiplication first: minus six times minus four is twenty-four. Then division: thirty divided by minus five is minus six. Twenty-four minus minus six is thirty.`,
          board: [
            { type: 'write', text: r`2) $(-6)\cdot(-4) - 30 \div (-5)$`, color: BLUE },
            { type: 'write', text: r`$= 24 - (-6)$` },
            { type: 'write', text: r`$= 24 + 6 = 30$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third is a negative fraction. The signs are different, so the answer is negative. We multiply the absolute values: eighteen twelfths, which simplifies to three halves. The answer is minus one and a half.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $\left(-\frac{2}{3}\right)\cdot\frac{9}{4}$`, color: BLUE },
            { type: 'write', text: r`$= -\frac{2\cdot 9}{3\cdot 4} = -\frac{18}{12}$` },
            { type: 'write', text: r`$= -\frac{3}{2} = -1\frac{1}{2}$`, color: GREEN },
          ],
        },
        {
          say: r`The fourth has the unknown on both sides. We move the x terms to the left and the numbers to the right, remembering to change the signs. Three x equals fifteen, so x is five. Let's check: both sides are twenty-one!`,
          board: [
            { type: 'write', text: r`4) $5x - 4 = 2x + 11$`, color: BLUE },
            { type: 'write', text: r`$5x - 2x = 11 + 4$` },
            { type: 'write', text: r`$3x = 15$, $\ x = 5$`, color: GREEN },
            { type: 'write', text: r`Check: $21 = 21$ ✓` },
          ],
        },
        {
          say: r`And an exam-level equation. First we expand the brackets — there's a minus three in front of the second bracket, so be careful! Collecting terms, we get minus x minus nine equals minus four. Minus x is five, so x is minus five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $2(x - 3) - 3(x + 1) = -4$`, color: BLUE },
            { type: 'write', text: r`$2x - 6 - 3x - 3 = -4$` },
            { type: 'write', text: r`$-x - 9 = -4$` },
            { type: 'write', text: r`$-x = 5$, $\ x = -5$`, color: GREEN },
            { type: 'box', color: GREEN },
            { type: 'write', text: r`Check: $-16 + 12 = -4$ ✓` },
          ],
          check: {
            question: r`What is $(-12) \div (-3) + (-2)\cdot 5$?`,
            choices: ['$-6$', '$14$', '$6$', '$-14$'],
            answerIndex: 0,
            explanation: r`$(-12) \div (-3) = 4$, $\ (-2)\cdot 5 = -10$; $\ 4 + (-10) = -6$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
$-8 - (-3) = -11$ is \emph{wrong}. Subtracting a negative number means adding a positive one: $-8 + 3 = -5$.
\end{remark}
\begin{remark}[Mistake 2]
$(-2)\cdot(-3) = -6$ is \emph{wrong}. The signs are the same, so the result is positive: $6$.
\end{remark}
\begin{remark}[Mistake 3]
Not changing the sign when moving a term across: $3x + 7 = -8 \Rightarrow 3x = -8 + 7 = -1$ is \emph{wrong}. Correct: $3x = -8 - 7 = -15$.
\end{remark}
\begin{remark}[Mistake 4]
Writing only one root of $|x| = 4$. There are two points at distance $4$ from zero: $x = 4$ and $x = -4$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first: subtracting minus three from minus eight and writing minus eleven. Remember: subtracting a minus means adding a plus! The second: multiplying two negative numbers and writing a negative answer.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$-8 - (-3) = -11$ ✗`, color: RED },
            { type: 'write', text: r`$-8 - (-3) = -8 + 3 = -5$ ✓`, color: GREEN },
            { type: 'write', text: r`$(-2)\cdot(-3) = -6$ ✗`, color: RED },
            { type: 'write', text: r`$(-2)\cdot(-3) = 6$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake is in equations: moving the seven to the right without changing its sign. Then you get three x equals minus one — wrong! When it moves across, plus seven becomes minus seven.`,
          board: [
            { type: 'write', text: r`$3x + 7 = -8 \Rightarrow 3x = -8 + 7$ ✗`, color: RED },
            { type: 'write', text: r`$3x = -8 - 7 = -15$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The fourth mistake is with absolute value: when asked for a number whose absolute value is four, people write only four. But there are two points at a distance of four from zero! Go on, test yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-8, -2], to: [8, -2] },
            { type: 'point', at: [0, -2], label: '0' },
            { type: 'point', at: [6, -2], label: '6' },
            { type: 'point', at: [-6, -2], label: '?' },
            { type: 'write', text: r`$|x| = 6$ — how many roots?`, color: RED },
          ],
          check: {
            question: r`Find the roots of the equation $|x| = 6$.`,
            choices: [r`$6$ and $-6$`, r`Only $6$`, r`Only $-6$`, 'There are no roots'],
            answerIndex: 0,
            explanation: r`There are two points at distance $6$ from zero: $|6| = 6$ and $|-6| = 6$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item On the number line the number further right is bigger: $-3 > -7$. Opposite numbers: $a$ and $-a$.
\item Absolute value is the distance from zero: $|a| \ge 0$, $\ |-7| = 7$; $|x| = a$ ($a > 0$) has two roots.
\item Addition: same sign — add the absolute values; different signs — subtract them and take the sign of the larger. Subtraction: $a - b = a + (-b)$.
\item Multiplication and division: same signs — positive, different signs — negative.
\item Equation: move a term across with the opposite sign, divide, check.
\end{itemize}
\textbf{Coming next:} the coordinate plane, linear equations and functions, powers.`,
      steps: [
        {
          say: r`Let's sum up. On the number line the number on the right is bigger, and absolute value is the distance from zero, so it is never negative. We replace subtraction with adding the opposite number; in multiplication, same signs give plus and different signs give minus. In an equation, when a term moves across, its sign changes.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$-3 > -7$; $\ |-7| = 7$` },
            { type: 'write', text: r`$a - b = a + (-b)$` },
            { type: 'write', text: r`$(-)\cdot(-) = +$, $\ (-)\cdot(+) = -$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$3x + 7 = -8 \Rightarrow x = -5$` },
          ],
        },
        {
          say: r`Today we learned about negative numbers using temperature, debt and the number line, and we even solved an equation with brackets. Next we move on to the coordinate plane — negative numbers will be needed at every step there. Well done, and good luck!`,
          board: [
            { type: 'write', text: 'Next: the coordinate plane', color: GREEN },
            { type: 'write', text: r`$-5 + 8 = 3$ — the thermometer`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
