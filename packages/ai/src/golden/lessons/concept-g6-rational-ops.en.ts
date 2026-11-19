import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 6. Concept lesson: operations with positive and negative numbers, the sign rules — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s3',
  conceptId: 'g6-rational-ops',
  locale: 'en',
  grade: 6,
  plan: {
    title: 'Operations with Positive and Negative Numbers',
    objectives: [
      'Add numbers with the same sign and with different signs',
      'Turn subtraction into adding the opposite',
      'Justify and apply the sign rules for multiplication and division',
      'Evaluate expressions with negative numbers using the order of operations, and tell −3² from (−3)²',
    ],
    prerequisites: ['The number line', 'Absolute value, opposite numbers', 'Order of operations'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the number line and absolute value',
        goal: 'Review where negative numbers lie on the number line, absolute value and opposite numbers',
        keyPoints: ['|−5| = 5', '5 and −5 are opposites', '−3 > −7'],
        exampleIdeas: ['|−8| = 8'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Temperature and debt',
        goal: 'Show that we need to calculate with negative numbers in everyday life',
        keyPoints: [
          '−6° in the morning, warmed up by 9°',
          'A debt of 5,000 sum, then another 3,000 sum',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Walking along the number line',
        goal: 'Discover addition as movement along the number line',
        keyPoints: [
          '+ a positive — to the right, + a negative — to the left',
          '−2 + 5 = 3',
          '3 + (−7) = −4',
          '−2 + (−3) = −5',
        ],
        exampleIdeas: ['−4 + 9 = 5'],
      },
      {
        id: 'rules',
        kind: 'theorem',
        title: 'The sign rules and why they work',
        goal: 'Rules for addition, subtraction, multiplication and division; justify (−)·(−) = +',
        keyPoints: [
          'Same signs: add the absolute values',
          'Different signs: subtract the smaller absolute value from the larger',
          'a − b = a + (−b)',
          'A pattern of products: 3·(−2), 2·(−2), …, (−1)·(−2) = 2',
        ],
        exampleIdeas: ['−8 − (−3) = −5'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Find the sign first',
        goal: 'Determine the sign of a product by the number of negative factors',
        keyPoints: [
          'First the sign, then the absolute value',
          'Even number of negatives → +, odd → −',
        ],
        exampleIdeas: ['(−2)·(−3)·(−5) = −30', '(−1)·(−2)·(−3)·(−4) = 24'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Addition and subtraction → mixed operations → fractions → temperature → an expression with powers',
        keyPoints: [
          '−15 + 8 − (−4)',
          '(−36) ÷ (−4) + (−5) · 3',
          '−3/4 + 1/6',
          'A mountain: +12°, −6° per km, 3.5 km',
          '(−2)³ − (−3)² ÷ (−1)⁵',
        ],
        exampleIdeas: ['−3', '−6', '−7/12', '−9°', '1'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'The sign in subtraction, the sign in a product, −3² versus (−3)²',
        keyPoints: ['−8 − (−3) ≠ −11', '(−2)·(−3) ≠ −6', '−3² = −9, (−3)² = 9', '−5 + 3 ≠ −8'],
        exampleIdeas: ['−4² + (−4)² = 0'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the sign rules together',
        keyPoints: [
          'Addition is walking along the number line.',
          'Subtraction is adding the opposite.',
          'Multiplication and division: same signs → +, different signs → −.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`On the number line, the positive numbers lie to the right of zero, and the negative numbers lie to the left. Of two numbers, the one further to the right is greater: $-3 > -7$.

The \textbf{absolute value} of a number is its distance from zero on the number line: $|5| = 5$, $\ |-5| = 5$, $\ |0| = 0$. Numbers that differ only in sign are called \textbf{opposite} numbers: $5$ and $-5$. The sum of opposite numbers is zero: $5 + (-5) = 0$.`,
      steps: [
        {
          say: r`Hello! Today we'll learn to calculate with negative numbers — the most frequently used skill in algebra. First, let's recall the number line. Positive numbers are to the right of zero, negative numbers are to the left. The number further to the right is greater, so negative three is greater than negative seven.`,
          board: [
            { type: 'write', text: 'The number line', color: BLUE },
            { type: 'line', from: [-7.5, 0], to: [7.5, 0] },
            { type: 'point', at: [-7, 0], label: '−7' },
            { type: 'point', at: [-3, 0], label: '−3' },
            { type: 'point', at: [0, 0], label: '0' },
            { type: 'point', at: [5, 0], label: '5' },
            { type: 'write', text: r`$-3 > -7$: $\ -3$ is further right` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The absolute value of a number is its distance from zero on the number line. The absolute value of negative five is five, and the absolute value of five is also five: both are five units away from zero. Five and negative five are opposite numbers, and their sum is zero.`,
          board: [
            { type: 'line', from: [-5, -2], to: [0, -2], color: RED },
            { type: 'line', from: [0, -2], to: [5, -2], color: GREEN },
            { type: 'point', at: [-5, -2], label: '−5' },
            { type: 'point', at: [5, -2], label: '5' },
            { type: 'write', text: r`$|-5| = |5| = 5$` },
            { type: 'write', text: r`$5 + (-5) = 0$ — opposite numbers`, color: GREEN },
          ],
        },
        {
          say: r`Let's check. What is the absolute value of negative eight? Remember that absolute value is a distance.`,
          board: [{ type: 'write', text: r`$|-8| = \ ?$`, color: RED }],
          check: {
            question: r`What is $|-8|$?`,
            choices: ['$-8$', '$8$', '$0$', r`$\frac{1}{8}$`],
            answerIndex: 1,
            explanation: r`$-8$ is $8$ units away from zero: $|-8| = 8$. Absolute value is a distance, so it is never negative.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
In the morning the air temperature was $-6^\circ$, and by noon it had warmed up by $9^\circ$. What was the temperature at noon?
\end{example}
\begin{example}
Sardor borrowed $5{,}000$ sum from a friend, and then borrowed another $3{,}000$ sum. What is his balance?
\end{example}
If we write a debt as a negative number, $-5000 + (-3000) = -8000$. For the temperature, $-6 + 9 = 3$. To do calculations like these with confidence, we need the rules for operations with positive and negative numbers.`,
      steps: [
        {
          say: r`Now some real-life questions. In the morning it was negative six degrees, and by noon it had warmed up by nine degrees. What's the temperature at noon? Another one: Sardor borrowed five thousand sum, and then borrowed another three thousand sum. What's his balance?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Temperature: $-6^\circ$, then $+9^\circ$ → ?`, color: BLUE },
            { type: 'write', text: r`Debt: $-5000$, then $-3000$ → ?`, color: BLUE },
          ],
        },
        {
          say: r`We can work out the debt by intuition: the debt grew, eight thousand sum owed, that is, negative eight thousand. The temperature rose six degrees to zero, then three more — plus three. But for calculations like negative three minus negative seven, intuition isn't enough. Today we'll learn the exact rules.`,
          board: [
            { type: 'write', text: r`$-6 + 9 = 3^\circ$`, color: GREEN },
            { type: 'write', text: r`$-5000 + (-3000) = -8000$`, color: GREEN },
            { type: 'write', text: r`$-3 - (-7) = \ ?$ — we need a rule!`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's think of addition as movement along the number line: adding a positive number means moving to the right, and adding a negative number means moving to the left.
\begin{itemize}
\item $-2 + 5$: $\ 5$ units to the right of $-2$ — $3$.
\item $3 + (-7)$: $\ 7$ units to the left of $3$ — $-4$.
\item $-2 + (-3)$: $\ 3$ units to the left of $-2$ — $-5$.
\end{itemize}
Observation: if the signs are the same, we add the absolute values and keep the common sign ($-2 + (-3) = -5$); if the signs are different, we subtract the smaller absolute value from the larger and take the sign of the number with the larger absolute value ($3 + (-7) = -4$).`,
      steps: [
        {
          say: r`Let's find the rule ourselves. Think of addition as walking along the number line: adding a positive number, we walk to the right; adding a negative number, we walk to the left. If we walk five steps to the right from negative two, we reach three. If we walk seven steps to the left from three, we reach negative four.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-7.5, 0], to: [7.5, 0] },
            { type: 'point', at: [0, 0], label: '0' },
            { type: 'line', from: [-2, 1], to: [3, 1], color: GREEN },
            { type: 'point', at: [-2, 1], label: '−2' },
            { type: 'point', at: [3, 1], label: '3' },
            { type: 'line', from: [3, -1], to: [-4, -1], color: RED },
            { type: 'point', at: [-4, -1], label: '−4' },
            { type: 'write', text: r`$-2 + 5 = 3$ — $5$ to the right`, color: GREEN },
            { type: 'write', text: r`$3 + (-7) = -4$ — $7$ to the left`, color: RED },
          ],
        },
        {
          say: r`One more: negative two plus negative three — three steps to the left from negative two, and we reach negative five. Did you notice the pattern? If the signs are the same, we add the absolute values and keep the sign. If the signs are different, we subtract the smaller absolute value from the larger and take the sign of the number with the larger absolute value.`,
          board: [
            { type: 'write', text: r`$-2 + (-3) = -5$ — $3$ to the left` },
            { type: 'write', text: 'Same sign: add the absolute values', color: BLUE },
            { type: 'write', text: 'Different signs: larger minus smaller', color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now on your own. Add nine to negative four. Which way do you walk from negative four on the number line, and how many steps?`,
          board: [{ type: 'write', text: r`$-4 + 9 = \ ?$`, color: RED }],
          check: {
            question: r`What is $-4 + 9$?`,
            choices: ['$-13$', '$13$', '$5$', '$-5$'],
            answerIndex: 2,
            explanation: r`The signs are different: $9 - 4 = 5$, and the number with the larger absolute value, $9$, is positive — the answer is $5$. On the number line: $9$ steps to the right from $-4$.`,
          },
        },
      ],
    },
    /* 4. rules */
    {
      materialLatex: r`\begin{rule}[addition]
To add numbers with the same sign, add their absolute values and keep the common sign: $-8 + (-3) = -11$. To add numbers with different signs, subtract the smaller absolute value from the larger and take the sign of the number with the larger absolute value: $-8 + 3 = -5$.
\end{rule}
\begin{rule}[subtraction]
Subtraction is replaced by adding the opposite: $a - b = a + (-b)$. The reason: $(a + (-b)) + b = a + 0 = a$, that is, adding $b$ to $a + (-b)$ gives $a$ — which is exactly the definition of the difference. For example, $-8 - (-3) = -8 + 3 = -5$.
\end{rule}
\begin{rule}[multiplication and division]
Multiply (divide) the absolute values; if the signs are the same, the result is positive, and if they are different, it is negative: $(-6) \cdot (-4) = 24$, $\ (-24) \div 3 = -8$.
\end{rule}
Why is $(-1) \cdot (-2) = 2$? Look at a pattern of products: $3 \cdot (-2) = -6$, $2 \cdot (-2) = -4$, $1 \cdot (-2) = -2$, $0 \cdot (-2) = 0$. Each time the first factor decreases by $1$, the result increases by $2$. If the pattern continues, $(-1) \cdot (-2) = 2$, $\ (-2) \cdot (-2) = 4$. Division is the inverse of multiplication, so its sign rule is exactly the same: $(-24) \div 3 = -8$, because $3 \cdot (-8) = -24$.`,
      steps: [
        {
          say: r`Let's write what we discovered as rules. To add numbers with the same sign, we add the absolute values: negative eight plus negative three is negative eleven. With different signs, we subtract the smaller absolute value from the larger: negative eight plus three is negative five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Addition', color: BLUE },
            { type: 'write', text: r`$-8 + (-3) = -11$ — same sign` },
            { type: 'write', text: r`$-8 + 3 = -5$ — different signs` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Subtraction turns into addition: a minus b is a plus negative b. Why? If we add b to a plus negative b, we get a — and that's exactly what the difference must be. So negative eight minus negative three is negative eight plus three.`,
          board: [
            { type: 'write', text: 'Subtraction', color: BLUE },
            { type: 'formula', latex: r`a - b = a + (-b)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Reason: $(a + (-b)) + b = a$` },
          ],
        },
        {
          say: r`Now multiplication. Why is a negative times a negative positive? Look at the pattern: three times negative two is negative six, two times negative two is negative four, one times — negative two, zero times — zero. Each time the result increases by two. If the pattern continues, negative one times negative two is positive two! So: same signs give a plus, different signs give a minus. The same goes for division.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3 \cdot (-2) = -6$` },
            { type: 'write', text: r`$2 \cdot (-2) = -4$` },
            { type: 'write', text: r`$1 \cdot (-2) = -2$` },
            { type: 'write', text: r`$0 \cdot (-2) = 0$` },
            { type: 'write', text: r`$(-1) \cdot (-2) = 2$ — $+2$ each time`, color: GREEN },
            { type: 'write', text: r`$(-)\cdot(-) = +$, $\ (-)\cdot(+) = -$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now you: calculate negative eight minus negative three. First turn the subtraction into addition, then apply the addition rule.`,
          board: [{ type: 'write', text: r`$-8 - (-3) = \ ?$`, color: RED }],
          check: {
            question: r`What is $-8 - (-3)$?`,
            choices: ['$-11$', '$-5$', '$5$', '$11$'],
            answerIndex: 1,
            explanation: r`$-8 - (-3) = -8 + 3 = -5$. $\ -11$ comes from losing a sign instead of turning the subtraction into addition.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[the sign of a product]
First find the sign, then the absolute value. In a product of several (nonzero) numbers, if the number of negative factors is \emph{even}, the result is positive; if it is \emph{odd}, the result is negative.
\end{rule}
For example: $(-2) \cdot (-3) \cdot (-5)$ — three negatives, odd: the result is negative, the absolute value is $2 \cdot 3 \cdot 5 = 30$, the answer is $-30$. $\ (-1) \cdot (-2) \cdot (-3) \cdot (-4)$ — four negatives, even: the answer is $24$. An even power of a negative number is positive, and an odd power is negative: $(-2)^4 = 16$, $\ (-2)^3 = -8$.`,
      steps: [
        {
          say: r`Now the method. In an expression with many factors, we first find the sign, then the absolute value. Every two minuses turn each other into a plus. So if the number of negative factors is even — plus; if it's odd — minus. Negative two, negative three, negative five: three minuses — the result is negative, the absolute value is thirty, the answer is negative thirty.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'First the sign, then the absolute value', color: BLUE },
            { type: 'write', text: r`Even number of negatives → $+$, odd → $-$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$(-2) \cdot (-3) \cdot (-5)$: $3$ minuses → $-30$` },
          ],
        },
        {
          say: r`The same rule works for powers: negative two to the fourth power is the product of four negative twos, an even number, so it's sixteen. Negative two cubed — three of them, odd, negative eight. The secret to not getting lost in an expression with many minuses is counting the minuses.`,
          board: [
            { type: 'write', text: r`$(-2)^4 = 16$ — even power`, color: GREEN },
            { type: 'write', text: r`$(-2)^3 = -8$ — odd power`, color: RED },
          ],
        },
        {
          say: r`Now you: find the product of negative one, negative two, negative three and negative four. Count the minuses first.`,
          board: [{ type: 'write', text: r`$(-1)\cdot(-2)\cdot(-3)\cdot(-4) = \ ?$`, color: RED }],
          check: {
            question: r`What is $(-1)\cdot(-2)\cdot(-3)\cdot(-4)$?`,
            choices: ['$-24$', '$24$', '$-10$', '$10$'],
            answerIndex: 1,
            explanation: r`Four negative factors — even, so the result is positive: $1 \cdot 2 \cdot 3 \cdot 4 = 24$. $\ -10$ and $10$ come from adding instead of multiplying.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Calculate $-15 + 8 - (-4)$.
\end{example}
\begin{solution}
$-15 + 8 + 4 = -7 + 4 = -3$.
\end{solution}
\begin{example}
Calculate $(-36) \div (-4) + (-5) \cdot 3$.
\end{example}
\begin{solution}
First division and multiplication: $(-36) \div (-4) = 9$, $\ (-5) \cdot 3 = -15$. Then $9 + (-15) = -6$.
\end{solution}
\begin{example}
Calculate $-\frac{3}{4} + \frac{1}{6}$.
\end{example}
\begin{solution}
The common denominator is LCM$(4,\ 6) = 12$: $\ -\frac{9}{12} + \frac{2}{12} = -\frac{7}{12}$.
\end{solution}
\begin{example}
At the foot of a mountain the temperature is $+12^\circ$. For every $1$ km of climbing, the temperature drops by $6^\circ$. What is the temperature at a height of $3.5$ km?
\end{example}
\begin{solution}
$12 + (-6) \cdot 3.5 = 12 - 21 = -9^\circ$.
\end{solution}
\begin{example}[exam level]
Calculate $(-2)^3 - (-3)^2 \div (-1)^5$.
\end{example}
\begin{solution}
$(-2)^3 = -8$, $\ (-3)^2 = 9$, $\ (-1)^5 = -1$. $\ 9 \div (-1) = -9$. $\ -8 - (-9) = -8 + 9 = 1$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: negative fifteen plus eight minus negative four. Turn the subtraction into addition: plus four. From left to right: negative fifteen plus eight is negative seven, plus four is negative three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $-15 + 8 - (-4)$`, color: BLUE },
            { type: 'write', text: r`$= -15 + 8 + 4 = -7 + 4 = -3$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second has mixed operations. The order of operations doesn't change: first division and multiplication, then addition. Divide negative thirty-six by negative four, multiply negative five by three, and add the results.`,
          board: [
            { type: 'write', text: r`2) $(-36) \div (-4) + (-5) \cdot 3 = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $(-36) \div (-4) + (-5) \cdot 3$?`,
            choices: ['$-6$', '$24$', '$-24$', '$6$'],
            answerIndex: 0,
            explanation: r`$(-36) \div (-4) = 9$ (same signs), $\ (-5) \cdot 3 = -15$; $\ 9 + (-15) = -6$.`,
          },
        },
        {
          say: r`The third has fractions. The rules work exactly the same way with fractions. Negative three fourths plus one sixth: the common denominator is twelve. Negative nine twelfths plus two twelfths — the signs are different, we subtract two from nine, and the sign is minus: negative seven twelfths.`,
          board: [
            { type: 'write', text: r`3) LCM$(4,\ 6) = 12$`, color: BLUE },
            {
              type: 'formula',
              latex: r`-\frac{3}{4} + \frac{1}{6} = -\frac{9}{12} + \frac{2}{12} = -\frac{7}{12}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The fourth is the temperature on a mountain. At the foot it's plus twelve degrees, and it drops six degrees for every kilometer. Over three and a half kilometers the change is negative six times three point five, that is, negative twenty-one. Twelve plus negative twenty-one is negative nine degrees. No wonder there's snow on the peak!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $12 + (-6) \cdot 3.5$`, color: BLUE },
            { type: 'write', text: r`$= 12 - 21 = -9^\circ$`, color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`5) $(-2)^3 - (-3)^2 \div (-1)^5$`, color: BLUE },
            { type: 'write', text: r`$(-2)^3 = -8$, $\ (-3)^2 = 9$, $\ (-1)^5 = -1$` },
          ],
        },
        {
          say: r`And an exam-level example. We've computed the powers: negative eight, nine and negative one. Now the order of operations: first division, then subtraction. Watch every minus sign!`,
          board: [{ type: 'write', text: r`$-8 - 9 \div (-1) = \ ?$`, color: RED }],
          check: {
            question: r`What is $(-2)^3 - (-3)^2 \div (-1)^5$?`,
            choices: ['$1$', '$-17$', '$17$', '$-1$'],
            answerIndex: 0,
            explanation: r`$9 \div (-1) = -9$; $\ -8 - (-9) = -8 + 9 = 1$. $\ -17$ comes from losing the sign in the division ($-8 - 9$).`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Losing a sign in subtraction: "$-8 - (-3) = -11$" is \emph{wrong}. $-8 - (-3) = -8 + 3 = -5$.
\end{remark}
\begin{remark}[mistake 2]
Choosing the sign of a product as if adding: "$(-2) \cdot (-3) = -6$" is \emph{wrong}. The signs are the same, so the result is positive: $6$.
\end{remark}
\begin{remark}[mistake 3]
Mixing up $-3^2$ and $(-3)^2$. $-3^2 = -(3 \cdot 3) = -9$: the exponent applies only to $3$. $(-3)^2 = (-3) \cdot (-3) = 9$: the whole number in parentheses is raised to the power.
\end{remark}
\begin{remark}[mistake 4]
Adding the absolute values of numbers with different signs: "$-5 + 3 = -8$" is \emph{wrong}. Subtract the smaller absolute value from the larger: $-5 + 3 = -2$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is losing a sign in subtraction: negative eight minus negative three is not negative eleven, but negative five. The second is the sign of a product: negative two times negative three is positive six. The third is adding the absolute values of numbers with different signs: negative five plus three is negative two, not negative eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$-8 - (-3) = -11$ ✗ $\quad -5$ ✓`, color: RED },
            { type: 'write', text: r`$(-2)\cdot(-3) = -6$ ✗ $\quad 6$ ✓`, color: RED },
            { type: 'write', text: r`$-5 + 3 = -8$ ✗ $\quad -2$ ✓`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The trickiest mistake is negative three squared versus the square of negative three in parentheses. Without parentheses, the exponent applies only to the three: three squared is nine, and the minus in front stays — negative nine. With parentheses, the whole negative three is squared — positive nine.`,
          board: [
            { type: 'write', text: r`$-3^2 = -(3 \cdot 3) = -9$`, color: BLUE },
            { type: 'write', text: r`$(-3)^2 = (-3)\cdot(-3) = 9$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's test ourselves. Calculate negative four squared plus the square of negative four in parentheses. Look carefully at the parentheses!`,
          board: [{ type: 'write', text: r`$-4^2 + (-4)^2 = \ ?$`, color: RED }],
          check: {
            question: r`What is $-4^2 + (-4)^2$?`,
            choices: ['$32$', '$0$', '$-32$', '$16$'],
            answerIndex: 1,
            explanation: r`$-4^2 = -16$, $\ (-4)^2 = 16$; $\ -16 + 16 = 0$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Addition: with the same sign, add the absolute values; with different signs, subtract the smaller absolute value from the larger and take the sign of the number with the larger absolute value.
\item Subtraction: $a - b = a + (-b)$.
\item Multiplication and division: same signs → $+$, different signs → $-$.
\item With many factors: even number of negatives → $+$, odd → $-$.
\item $-a^2 = -(a^2)$, $\ (-a)^2 = a^2$.
\end{itemize}
\textbf{Next topics:} solving equations, simplifying algebraic expressions, the coordinate plane.`,
      steps: [
        {
          say: r`Let's sum up. Addition is walking along the number line: with the same sign we add the absolute values, with different signs we subtract. Subtraction is adding the opposite. In multiplication and division: if the signs are the same — plus, if they're different — minus.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`a - b = a + (-b)` },
            { type: 'write', text: r`$(-)\cdot(-) = +$, $\ (-)\cdot(+) = -$` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$-3^2 = -9$, $\ (-3)^2 = 9$` },
          ],
        },
        {
          say: r`These rules are the foundation of algebra: equations, expressions, functions — negative numbers are everywhere. In every example, find the sign first, then calculate with the absolute values. If you don't rush, the minuses won't fool you. Good luck!`,
          board: [
            { type: 'write', text: 'Next: equations, simplifying expressions' },
            { type: 'write', text: 'First the sign, then the absolute value!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
