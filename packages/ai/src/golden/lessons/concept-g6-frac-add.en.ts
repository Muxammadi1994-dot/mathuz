import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grades 5–6. Concept lesson: adding and subtracting fractions with unlike denominators — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s3',
  conceptId: 'g6-frac-add',
  locale: 'en',
  grade: 5,
  plan: {
    title: 'Adding and Subtracting Fractions with Unlike Denominators',
    objectives: [
      'Explain the rule for adding and subtracting fractions with like denominators',
      'Rewrite fractions with the least common denominator using the LCM',
      'Add and subtract fractions with unlike denominators and simplify the answer',
      'Add and subtract mixed numbers (including regrouping a whole from the whole-number part)',
      'Solve word problems with fractions and avoid common mistakes',
    ],
    prerequisites: [
      'Fraction, numerator and denominator',
      'Equivalent fractions, simplifying',
      'LCM (least common multiple)',
      'Mixed numbers',
    ],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: fractions with like denominators',
        goal: 'Review adding fractions with like denominators and the property of equivalent fractions',
        keyPoints: [
          'If the denominators are the same, add the numerators and keep the denominator',
          'Multiplying the numerator and the denominator by the same number does not change the fraction',
        ],
        exampleIdeas: ['2/7 + 3/7 = 5/7', '1/2 = 2/4 = 3/6'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'How do you add a half and a third?',
        goal: 'Feel that parts of different sizes cannot be added "directly"',
        keyPoints: [
          '1/2 L and 1/3 L of water — how much in total?',
          'Why the answer "2/5" is absurd',
        ],
        exampleIdeas: ['1/2 + 1/3 = ?'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Making the parts the same size',
        goal: 'Students arrive at the idea of a common denominator using fraction strips',
        keyPoints: ['1/2 = 3/6, 1/3 = 2/6', '1/4 = 3/12, 1/6 = 2/12'],
        exampleIdeas: ['1/2 + 1/3 = 5/6', '1/4 + 1/6 = 5/12', '1/2 + 1/4 = 3/4'],
      },
      {
        id: 'rule',
        kind: 'define',
        title: 'The common denominator and the rule',
        goal: 'State and justify precisely the common denominator, the multiplier and the rule',
        keyPoints: [
          'A common denominator is a number divisible by both denominators',
          'The most convenient one is the LCM',
          'Multiplier = common denominator ÷ old denominator',
          'Justification: equivalent fractions have the same value',
        ],
        exampleIdeas: ['LCM(4, 6) = 12', '5/6 + 3/8 = 29/24'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Step by step',
        goal: 'A 5-step algorithm for adding and subtracting',
        keyPoints: [
          'Find the LCM',
          'Write the multipliers',
          'Add or subtract the numerators',
          'Simplify, write as a mixed number',
        ],
        exampleIdeas: ['3/4 − 2/3 = 1/12'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'A ladder: one denominator is a multiple of the other → LCM → mixed numbers → regrouping → word problem',
        keyPoints: [
          '2/3 + 1/6',
          '7/10 − 4/15',
          '3 1/4 + 1 5/6',
          '5 1/3 − 2 3/4',
          'The swimming pool problem',
        ],
        exampleIdeas: ['5/6', '13/30', '5 1/12', '2 7/12', '4/15'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Adding numerator to numerator and denominator to denominator',
          'Changing the denominator without changing the numerator',
          'In mixed numbers, subtracting "backwards" — the larger fractional part from the smaller',
        ],
        exampleIdeas: ['1/2 + 1/3 ≠ 2/5', '1/4 + 1/6 ≠ 2/12'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull together the main rule and connect it to the next topics',
        keyPoints: [
          'To add fractions with unlike denominators, first rewrite them with a common denominator (the LCM).',
          'Then add or subtract the numerators and keep the denominator; simplify the answer.',
          'With mixed numbers, work with the whole parts and the fractional parts separately; regroup a whole if needed.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{rule}
To add (subtract) fractions with like denominators, add (subtract) the numerators and keep the denominator:
\[ \frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}, \qquad \frac{a}{n} - \frac{b}{n} = \frac{a - b}{n}. \]
\end{rule}
For example, $\frac{2}{7} + \frac{3}{7} = \frac{5}{7}$: two sevenths plus three more sevenths makes five sevenths.
\begin{property}[equivalent fractions]
If the numerator and the denominator of a fraction are multiplied or divided by the same natural number, the value of the fraction does not change:
\[ \frac{1}{2} = \frac{2}{4} = \frac{3}{6} = \frac{4}{8}. \]
\end{property}`,
      steps: [
        {
          say: r`Hello! Today we'll take a close look at one important skill: adding and subtracting fractions with unlike denominators. First, let's recall what we already know: what did we do when the denominators were the same?`,
          board: [
            { type: 'write', text: 'Fractions with like denominators', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{2}{7} + \frac{3}{7} = \frac{2 + 3}{7} = \frac{5}{7}`,
            },
            { type: 'write', text: 'Add the numerators, keep the denominator' },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Right: the parts are the same size, so we simply count them. And one more old friend — equivalent fractions: if we multiply the numerator and the denominator by the same number, the fraction doesn't change. One half, two fourths, three sixths — they're all the same amount.`,
          board: [
            { type: 'write', text: 'Equivalent fractions', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{1}{2} = \frac{1\cdot 2}{2\cdot 2} = \frac{2}{4} = \frac{3}{6}`,
            },
            { type: 'line', from: [-6, -4], to: [6, -4] },
            {
              type: 'polygon',
              points: [
                [-6, -6],
                [6, -6],
                [6, -4],
                [-6, -4],
              ],
            },
            { type: 'line', from: [0, -6], to: [0, -4] },
            { type: 'line', from: [-6, -6], to: [0, -6], color: RED },
          ],
        },
        {
          say: r`Let's check. What is three eighths plus four eighths? Choose the answer.`,
          board: [{ type: 'write', text: r`$\frac{3}{8} + \frac{4}{8} = \ ?$`, color: RED }],
          check: {
            question: r`What is $\frac{3}{8} + \frac{4}{8}$?`,
            choices: [r`$\frac{7}{16}$`, r`$\frac{7}{8}$`, r`$\frac{12}{8}$`, r`$\frac{1}{8}$`],
            answerIndex: 1,
            explanation: r`The denominators are the same: add the numerators, $3 + 4 = 7$, and keep the denominator $8$ — $\frac{7}{8}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
In the morning Ali drank $\frac{1}{2}$ liter of water, and in the afternoon another $\frac{1}{3}$ liter. How much water did he drink in total?
\end{example}
Here the parts are different: half a liter and a third of a liter. We can't just "count" them. Sometimes people write $\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$. But $\frac{2}{5}$ of a liter is even less than $\frac{1}{2}$ liter! A sum of two amounts can't be smaller than one of them — so this answer is wrong. We need another way.`,
      steps: [
        {
          say: r`Now a real-life question. In the morning Ali drank half a liter of water, and in the afternoon another third of a liter. How much did he drink in total? Many people rush: they add numerator to numerator and denominator to denominator and get two fifths.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The water problem', color: BLUE },
            { type: 'write', text: r`Morning $\frac{1}{2}$ L, afternoon $\frac{1}{3}$ L. Total?` },
            { type: 'write', text: r`$\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ ?`, color: RED },
          ],
        },
        {
          say: r`But think: two fifths is less than a half! Ali definitely drank more than half a liter, so this answer is absurd. The problem is that a half and a third are parts of different sizes. Today we'll learn how to add them.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{2}{5} < \frac{1}{2}$ — impossible!`,
              color: RED,
            },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Parts of different sizes → what now?' },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Take three strips of the same length. Divide the first into $2$ parts, the second into $3$, and the third into $6$. We can see that half a strip holds three sixths, and a third holds two sixths:
\[ \frac{1}{2} = \frac{3}{6}, \qquad \frac{1}{3} = \frac{2}{6}. \]
Now the parts are the same size, and adding them is easy:
\[ \frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}. \]
In the same way, $\frac{1}{4} = \frac{3}{12}$, $\frac{1}{6} = \frac{2}{12}$, so $\frac{1}{4} + \frac{1}{6} = \frac{5}{12}$.

\textbf{The idea:} rewrite the fractions with the same denominator, one that is divisible by both denominators.`,
      steps: [
        {
          say: r`Let's find the solution ourselves. I'll draw three strips of the same length. I divide the first into two parts, the second into three, and the third into six. Look: half a strip equals three sixths, and a third equals two sixths.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, 4],
                [6, 4],
                [6, 6],
                [-6, 6],
              ],
            },
            { type: 'line', from: [0, 4], to: [0, 6] },
            { type: 'line', from: [-6, 4], to: [0, 4], color: RED },
            {
              type: 'polygon',
              points: [
                [-6, 0],
                [6, 0],
                [6, 2],
                [-6, 2],
              ],
            },
            { type: 'line', from: [-2, 0], to: [-2, 2] },
            { type: 'line', from: [2, 0], to: [2, 2] },
            { type: 'line', from: [-6, 0], to: [-2, 0], color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [6, -2],
                [-6, -2],
              ],
            },
            { type: 'line', from: [-4, -4], to: [-4, -2] },
            { type: 'line', from: [-2, -4], to: [-2, -2] },
            { type: 'line', from: [0, -4], to: [0, -2] },
            { type: 'line', from: [2, -4], to: [2, -2] },
            { type: 'line', from: [4, -4], to: [4, -2] },
            {
              type: 'write',
              text: r`$\frac{1}{2} = \frac{3}{6}$, $\frac{1}{3} = \frac{2}{6}$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Now the parts are the same — sixths. Three sixths plus two sixths is five sixths. So Ali drank five sixths of a liter. That's more than a half and less than one — it all makes sense! Another example: one fourth and one sixth. Both fractions can be split into twelfths.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}`,
            },
            { type: 'underline', color: GREEN },
            {
              type: 'formula',
              latex: r`\frac{1}{4} + \frac{1}{6} = \frac{3}{12} + \frac{2}{12} = \frac{5}{12}`,
            },
          ],
        },
        {
          say: r`Now try it yourself. One half plus one fourth. How do you write a half in fourths? What do you think the answer is?`,
          board: [{ type: 'write', text: r`$\frac{1}{2} + \frac{1}{4} = \ ?$`, color: RED }],
          check: {
            question: r`What is $\frac{1}{2} + \frac{1}{4}$?`,
            choices: [r`$\frac{2}{6}$`, r`$\frac{1}{3}$`, r`$\frac{3}{4}$`, r`$\frac{2}{4}$`],
            answerIndex: 2,
            explanation: r`$\frac{1}{2} = \frac{2}{4}$, so $\frac{2}{4} + \frac{1}{4} = \frac{3}{4}$.`,
          },
        },
      ],
    },
    /* 4. rule */
    {
      materialLatex: r`\begin{definition}
A number that is divisible by each denominator of the given fractions is called their \textbf{common denominator}. The least common denominator is the \textbf{LCM} of the denominators.
\end{definition}
For each fraction we find a \textbf{multiplier}: divide the common denominator by the old denominator. Both the numerator and the denominator of the fraction are multiplied by this number.
\begin{rule}
To add (subtract) fractions with unlike denominators, rewrite them with a common denominator, then add (subtract) them as fractions with like denominators.
\end{rule}
\textbf{Why does this work?} By the property of equivalent fractions, multiplying the numerator and the denominator by the same number does not change the value of a fraction. So we haven't changed the addends — we've only written them in parts of the same size.
\begin{example}
$\frac{5}{6} + \frac{3}{8}$. $\text{LCM}(6, 8) = 24$, the multipliers are $24 : 6 = 4$ and $24 : 8 = 3$:
\[ \frac{5}{6} + \frac{3}{8} = \frac{20}{24} + \frac{9}{24} = \frac{29}{24} = 1\frac{5}{24}. \]
\end{example}`,
      steps: [
        {
          say: r`Now let's write what we found as an exact rule. A number that is divisible by both denominators is called a common denominator. The most convenient is the smallest one, that is, the LCM of the denominators. For example, for 4 and 6 the common denominators are 12, 24, 36… — the smallest is 12.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Common denominator = LCM', color: BLUE },
            { type: 'write', text: 'Multiples of 4: 4, 8, 12, 16, 20, 24' },
            { type: 'write', text: 'Multiples of 6: 6, 12, 18, 24' },
            { type: 'write', text: r`$\text{LCM}(4, 6) = 12$`, color: GREEN },
          ],
        },
        {
          say: r`For each fraction we find the multiplier: divide the common denominator by the old denominator. It's usually written as a small number above the fraction, on the left. Then we multiply both the numerator and the denominator by it.`,
          board: [
            {
              type: 'write',
              text: 'Multiplier = common denominator ÷ denominator',
              color: RED,
            },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$12 : 4 = 3$, $\ 12 : 6 = 2$` },
          ],
        },
        {
          say: r`Why is this allowed? Because of equivalent fractions: if we multiply the numerator and the denominator by the same number, the fraction doesn't change. We didn't change the numbers — we only wrote them in parts of the same size. Here's the rule; let's put a box around it.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{a}{b} + \frac{c}{d} = \frac{a\cdot m}{K} + \frac{c\cdot n}{K}`,
            },
            { type: 'write', text: r`$K$ — common denominator, $m = K : b$, $n = K : d$` },
            { type: 'write', text: 'Common denominator first, then numerators!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's see an example: five sixths plus three eighths. The LCM of 6 and 8 is 24. The multipliers are 4 and 3. Twenty twenty-fourths plus nine twenty-fourths is twenty-nine twenty-fourths, that is, one and five twenty-fourths.`,
          board: [
            {
              type: 'write',
              text: r`$\text{LCM}(6, 8) = 24$; $\ 24:6 = 4$, $\ 24:8 = 3$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\frac{5}{6} + \frac{3}{8} = \frac{20}{24} + \frac{9}{24} = \frac{29}{24} = 1\frac{5}{24}`,
            },
          ],
          check: {
            question: r`What is the least common denominator of $\frac{3}{10}$ and $\frac{4}{15}$?`,
            choices: ['$150$', '$30$', '$25$', '$60$'],
            answerIndex: 1,
            explanation: r`$30$ is divisible by both $10$ and $15$, and it is the smallest such number: $\text{LCM}(10, 15) = 30$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[step by step]
\begin{enumerate}
\item Find the LCM of the denominators — this is the common denominator.
\item Find the multiplier for each fraction.
\item Multiply the numerator and the denominator by the multiplier.
\item Add or subtract the numerators and keep the denominator.
\item Simplify the answer; if the fraction is improper, write it as a mixed number.
\end{enumerate}
\end{rule}
\begin{example}
$\frac{3}{4} - \frac{2}{3} = \frac{9}{12} - \frac{8}{12} = \frac{1}{12}$.
\end{example}
\begin{remark}
If one denominator is divisible by the other (for example, $6$ is divisible by $3$), the common denominator is the larger one. If the denominators have no common factors other than $1$ (for example, $4$ and $3$), the common denominator is their product.
\end{remark}`,
      steps: [
        {
          say: r`Now let's break the work into five steps — in every example you'll work in exactly this order. First — the LCM, second — the multipliers, third — rewrite the fractions, fourth — the operation on the numerators, fifth — simplify.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Step by step', color: BLUE },
            { type: 'write', text: '1) LCM — the common denominator' },
            { type: 'write', text: '2) Multipliers' },
            { type: 'write', text: '3) Rewrite the fractions' },
            { type: 'write', text: '4) Add or subtract the numerators' },
            { type: 'write', text: '5) Simplify, write as a mixed number' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Subtraction works exactly the same way. Three fourths minus two thirds. 4 and 3 have no common factors other than one, so the LCM is their product, 12. Nine twelfths minus eight twelfths is one twelfth.`,
          board: [
            { type: 'write', text: r`$\text{LCM}(4, 3) = 12$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{3}{4} - \frac{2}{3} = \frac{9}{12} - \frac{8}{12} = \frac{1}{12}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Two useful observations. If one denominator is divisible by the other, the common denominator is the larger one; for example, for 3 and 6 it's 6. And if there are no common factors, we take the product, as with 4 and 3. Now you: what is five sixths minus one fourth?`,
          board: [
            { type: 'write', text: r`$\frac{1}{3} + \frac{1}{6}$: common denominator $6$` },
            { type: 'write', text: r`$\frac{5}{6} - \frac{1}{4} = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $\frac{5}{6} - \frac{1}{4}$?`,
            choices: [r`$\frac{4}{2}$`, r`$\frac{7}{12}$`, r`$\frac{1}{3}$`, r`$\frac{13}{12}$`],
            answerIndex: 1,
            explanation: r`$\text{LCM}(6, 4) = 12$: $\frac{10}{12} - \frac{3}{12} = \frac{7}{12}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\frac{2}{3} + \frac{1}{6}$.
\end{example}
\begin{solution}
$6$ is divisible by $3$, so the common denominator is $6$: $\frac{4}{6} + \frac{1}{6} = \frac{5}{6}$.
\end{solution}
\begin{example}
$\frac{7}{10} - \frac{4}{15}$.
\end{example}
\begin{solution}
$\text{LCM}(10, 15) = 30$: $\frac{21}{30} - \frac{8}{30} = \frac{13}{30}$.
\end{solution}
\begin{example}
$3\frac{1}{4} + 1\frac{5}{6}$.
\end{example}
\begin{solution}
Whole parts: $3 + 1 = 4$. Fractional parts: $\frac{3}{12} + \frac{10}{12} = \frac{13}{12} = 1\frac{1}{12}$. Answer: $4 + 1\frac{1}{12} = 5\frac{1}{12}$.
\end{solution}
\begin{example}
$5\frac{1}{3} - 2\frac{3}{4}$.
\end{example}
\begin{solution}
$5\frac{4}{12} - 2\frac{9}{12}$. $\frac{4}{12} < \frac{9}{12}$, so we regroup one whole from the whole-number part: $5\frac{4}{12} = 4\frac{16}{12}$. Now $4\frac{16}{12} - 2\frac{9}{12} = 2\frac{7}{12}$.
\end{solution}
\begin{example}[exam level]
On the first day a swimming pool was filled to $\frac{2}{5}$ of its volume, and on the second day another $\frac{1}{3}$. What part of the pool is still empty?
\end{example}
\begin{solution}
In two days: $\frac{2}{5} + \frac{1}{3} = \frac{6}{15} + \frac{5}{15} = \frac{11}{15}$. The whole pool is $1 = \frac{15}{15}$. Empty part: $\frac{15}{15} - \frac{11}{15} = \frac{4}{15}$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is easy: two thirds plus one sixth. 6 is divisible by 3, so the common denominator is 6. We write two thirds as four sixths and add — five sixths.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) One denominator is a multiple of the other', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{2}{3} + \frac{1}{6} = \frac{4}{6} + \frac{1}{6} = \frac{5}{6}`,
            },
          ],
        },
        {
          say: r`The second: seven tenths minus four fifteenths. Here the product, 150, is too big, while the LCM is 30. The multipliers are 3 and 2. Work it out yourself!`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{7}{10} - \frac{4}{15}$, $\ \text{LCM} = 30$`,
              color: BLUE,
            },
            { type: 'write', text: r`$30 : 10 = 3$, $\ 30 : 15 = 2$` },
          ],
          check: {
            question: r`What is $\frac{7}{10} - \frac{4}{15}$?`,
            choices: [r`$\frac{3}{5}$`, r`$\frac{13}{30}$`, r`$\frac{3}{30}$`, r`$\frac{11}{30}$`],
            answerIndex: 1,
            explanation: r`$\frac{21}{30} - \frac{8}{30} = \frac{13}{30}$; $13$ is prime, so the fraction is already in simplest form.`,
          },
        },
        {
          say: r`The third uses mixed numbers. Three and one fourth plus one and five sixths. Add the whole numbers separately: four. Then the fractions separately: three twelfths plus ten twelfths is thirteen twelfths, which is one and one twelfth. All together — five and one twelfth.`,
          board: [
            { type: 'write', text: r`3) $3\frac{1}{4} + 1\frac{5}{6}$`, color: BLUE },
            { type: 'write', text: r`Whole parts: $3 + 1 = 4$` },
            {
              type: 'write',
              text: r`Fractions: $\frac{3}{12} + \frac{10}{12} = \frac{13}{12} = 1\frac{1}{12}$`,
            },
            { type: 'write', text: r`$4 + 1\frac{1}{12} = 5\frac{1}{12}$`, color: GREEN },
          ],
        },
        {
          say: r`The fourth is harder: five and one third minus two and three fourths. After rewriting with a common denominator, we can't take nine twelfths away from four twelfths. What do we do? We regroup one whole from the whole-number part: five and four twelfths is the same as four and sixteen twelfths.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $5\frac{1}{3} - 2\frac{3}{4} = 5\frac{4}{12} - 2\frac{9}{12}$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\frac{4}{12} < \frac{9}{12}$ — regroup one whole`,
              color: RED,
            },
            { type: 'write', text: r`$5\frac{4}{12} = 4 + 1 + \frac{4}{12} = 4\frac{16}{12}$` },
            {
              type: 'write',
              text: r`$4\frac{16}{12} - 2\frac{9}{12} = 2\frac{7}{12}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check: two and seven twelfths plus two and three fourths, that is, nine twelfths, gives four and sixteen twelfths, which is five and four twelfths. And that's five and one third — correct! Now an exam-level problem: a swimming pool is filled over two days.`,
          board: [
            {
              type: 'write',
              text: r`Check: $2\frac{7}{12} + 2\frac{9}{12} = 4\frac{16}{12} = 5\frac{1}{3}$ ✓`,
            },
            {
              type: 'write',
              text: r`5) Day 1: $\frac{2}{5}$, day 2: $\frac{1}{3}$. Empty part?`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\frac{2}{5} + \frac{1}{3} = \frac{6}{15} + \frac{5}{15} = \frac{11}{15}`,
            },
          ],
        },
        {
          say: r`In two days, eleven fifteenths of the pool was filled. The whole pool is one, that is, fifteen fifteenths. What part is still empty? Careful: the question asks not for the sum, but for the part that's left.`,
          board: [
            { type: 'write', text: r`Whole pool: $1 = \frac{15}{15}$` },
            { type: 'write', text: r`Empty part: $1 - \frac{11}{15} = \ ?$`, color: RED },
          ],
          check: {
            question: r`What part of the pool is still empty?`,
            choices: [r`$\frac{11}{15}$`, r`$\frac{1}{2}$`, r`$\frac{4}{15}$`, r`$\frac{3}{8}$`],
            answerIndex: 2,
            explanation: r`$\frac{15}{15} - \frac{11}{15} = \frac{4}{15}$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Adding numerator to numerator and denominator to denominator: $\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ is \emph{wrong}. How to catch it: the sum must be greater than each addend, but $\frac{2}{5}$ is less than $\frac{1}{2}$. Correct: $\frac{5}{6}$.
\end{remark}
\begin{remark}[mistake 2]
Changing the denominator without changing the numerator: $\frac{1}{4} + \frac{1}{6} = \frac{1}{12} + \frac{1}{12}$ is \emph{wrong}. The numerator is also multiplied by the multiplier: $\frac{3}{12} + \frac{2}{12} = \frac{5}{12}$.
\end{remark}
\begin{remark}[mistake 3]
When subtracting mixed numbers, subtracting the fractional parts "backwards": $5\frac{1}{3} - 2\frac{3}{4} = 3\frac{5}{12}$ is \emph{wrong} (here $\frac{3}{4} - \frac{1}{3}$ was computed). You need to regroup one whole from the whole-number part: the answer is $2\frac{7}{12}$.
\end{remark}`,
      steps: [
        {
          say: r`And now the most common mistakes. The first is the one the lesson started with: adding both the numerators and the denominators. It's easy to catch: the sum must be greater than each addend. But two fifths is less than a half.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The second mistake: changing the denominator to twelve but leaving the numerator as it was. One fourth is three twelfths, not one twelfth! The numerator is also multiplied by the multiplier. The third mistake is with mixed numbers: if you can't take the larger fractional part away from the smaller one, you can't just swap them — regroup one whole from the whole-number part.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{1}{4} + \frac{1}{6} = \frac{1}{12} + \frac{1}{12}$ ✗`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{1}{4} + \frac{1}{6} = \frac{3}{12} + \frac{2}{12} = \frac{5}{12}$ ✓`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$5\frac{1}{3} - 2\frac{3}{4} = 3\frac{5}{12}$ ✗ → $2\frac{7}{12}$ ✓`,
              color: RED,
            },
          ],
        },
        {
          say: r`Let's test ourselves. A student wrote: three fourths plus two fifths equals five ninths. What do you think the correct answer is?`,
          board: [
            { type: 'write', text: r`$\frac{3}{4} + \frac{2}{5} = \frac{5}{9}$ ?`, color: RED },
          ],
          check: {
            question: r`What is the correct value of $\frac{3}{4} + \frac{2}{5}$?`,
            choices: [r`$\frac{5}{9}$`, r`$\frac{5}{20}$`, r`$1\frac{3}{20}$`, r`$\frac{6}{20}$`],
            answerIndex: 2,
            explanation: r`$\text{LCM}(4, 5) = 20$: $\frac{15}{20} + \frac{8}{20} = \frac{23}{20} = 1\frac{3}{20}$. And $\frac{5}{9}$ is less than $\frac{3}{4}$ — that can't be right.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item With like denominators: add (subtract) the numerators, keep the denominator.
\item With unlike denominators: first rewrite with a common denominator (the LCM of the denominators).
\item Multiplier $=$ common denominator $\div$ old denominator; both the numerator and the denominator are multiplied by it.
\item With mixed numbers, work with the whole parts and the fractional parts separately; regroup a whole if needed.
\item Always simplify the answer and check that it makes sense.
\end{itemize}
\textbf{Next topics:} multiplying and dividing fractions, decimals, percentages, and later rational expressions: the idea of a common denominator works in all of them again.`,
      steps: [
        {
          say: r`Let's sum up. Parts of different sizes can't be added directly — first we turn them into parts of the same size. To do this, we find the LCM, write the multipliers, and only then work with the numerators. With mixed numbers, we regroup a whole from the whole-number part if needed.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: '1) Common denominator — the LCM' },
            { type: 'write', text: '2) Multipliers' },
            { type: 'write', text: '3) Work with the numerators, keep the denominator' },
            { type: 'write', text: '4) Simplify and check' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`You'll need this rule many more times: in percentages, in decimals, and in rational expressions in grade 8. Now do the exercises — in each one, write all five steps in order. Good luck!`,
          board: [
            { type: 'write', text: 'Next: multiplying fractions, percentages' },
            { type: 'formula', latex: r`\frac{1}{x} + \frac{1}{x+1} = \frac{2x + 1}{x(x+1)}` },
            { type: 'write', text: 'In grade 8 — the same idea!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
