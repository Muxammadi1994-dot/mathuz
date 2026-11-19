import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 8. Concept lesson: the principal square root, √(a²) = |a|, the equation x² = a — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s1',
  conceptId: 'g8-square-roots',
  locale: 'en',
  grade: 8,
  plan: {
    title: 'Square Roots',
    objectives: [
      'Know the definition of the principal square root and compute square roots',
      'Estimate a square root between two integers',
      'Justify and apply the identity √(a²) = |a|',
      'Solve the equation x² = a and explain why √2 is irrational',
    ],
    prerequisites: ['Squaring a number', 'Absolute value', 'Operations with fractions'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the table of squares',
        goal: 'Review the squares of the numbers from 1 to 15',
        keyPoints: ['11² = 121, 12² = 144, 13² = 169', '14² = 196, 15² = 225', '(−7)² = 49'],
        exampleIdeas: ['15² = 225'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'How long is the side of the square?',
        goal: 'Finding the side from the area — show the need for the inverse of squaring',
        keyPoints: ['Area 49 m² → side 7 m', 'Area 2 m² → side ?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'A number whose square is 2',
        goal: 'Build a square of area 2 on grid paper and estimate its side',
        keyPoints: [
          'A square of area 2 — along the diagonals',
          '1.4² = 1.96, 1.5² = 2.25',
          '1.41² = 1.9881, 1.42² = 2.0164',
        ],
        exampleIdeas: ['√50 is between 7 and 8'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Definition, graph and √(a²) = |a|',
        goal: 'Definition of the principal square root, the graph of y = √x, proof of √(a²) = |a|, irrationality of √2',
        keyPoints: [
          '√a = b ⇔ b ≥ 0, b² = a',
          '(√a)² = a',
          '√(a²) = |a|',
          '√2 is an irrational number',
        ],
        exampleIdeas: ['√((−6)²) = 6'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'The equation x² = a and square roots of large numbers',
        goal: 'The three cases of x² = a; taking a square root by prime factorization',
        keyPoints: [
          'a > 0: x = ±√a',
          'a = 0: x = 0',
          'a < 0: no solutions',
          '√784 = √(2⁴·7²) = 28',
        ],
        exampleIdeas: ['x² = 81 → ±9'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Roots of fractions and decimals → mixed calculation → √((2 − √5)²) → equations → counting integers',
        keyPoints: [
          '√0.09, √(1 9/16)',
          '(√7)² − √169 + √0.36',
          '√((2 − √5)²)',
          'x² − 0.49 = 0, (x − 3)² = 16',
          'The integers between √40 and √90',
        ],
        exampleIdeas: ['0.3; 5/4', '−5.4', '√5 − 2', '±0.7; 7 and −1', '3 of them'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Writing √(a²) = a, splitting a root over a sum, √25 = ±5',
        keyPoints: ['√((−5)²) = 5, not −5', '√(9 + 16) ≠ 3 + 4', '√25 = 5; x² = 25 → x = ±5'],
        exampleIdeas: ['Which equality is true?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull square roots together',
        keyPoints: [
          '√a is the nonnegative number whose square is a (a ≥ 0).',
          '√(a²) = |a|, (√a)² = a.',
          'The equation x² = a (a > 0) has two solutions: ±√a.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Squaring a number means multiplying it by itself: $a^2 = a \cdot a$. It's useful to know the table of squares of natural numbers by heart:
\begin{center}
\begin{tabular}{cccccccccc}
$n$ & $7$ & $8$ & $9$ & $10$ & $11$ & $12$ & $13$ & $14$ & $15$ \\
$n^2$ & $49$ & $64$ & $81$ & $100$ & $121$ & $144$ & $169$ & $196$ & $225$
\end{tabular}
\end{center}
Opposite numbers have equal squares: $(-7)^2 = 7^2 = 49$. The square of any number is nonnegative.`,
      steps: [
        {
          say: r`Hello! Today we'll meet the square root — the operation that undoes squaring. First, let's recall the table of squares. Eleven squared is one hundred twenty-one, twelve squared is one hundred forty-four, thirteen squared is one hundred sixty-nine, fourteen squared is one hundred ninety-six.`,
          board: [
            { type: 'write', text: 'The table of squares', color: BLUE },
            { type: 'write', text: r`$7^2 = 49$, $\ 8^2 = 64$, $\ 9^2 = 81$, $\ 10^2 = 100$` },
            { type: 'write', text: r`$11^2 = 121$, $\ 12^2 = 144$, $\ 13^2 = 169$` },
            { type: 'write', text: r`$14^2 = 196$, $\ 15^2 = 225$` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`One more important thing: opposite numbers have equal squares. Seven squared and negative seven squared are both forty-nine. And the square of any number is never negative — we'll really need this today.`,
          board: [
            { type: 'write', text: r`$(-7)^2 = 7^2 = 49$`, color: GREEN },
            { type: 'write', text: r`$a^2 \ge 0$ — always`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. What is fifteen squared? Don't multiply the base by the exponent!`,
          board: [{ type: 'write', text: r`$15^2 = \ ?$`, color: RED }],
          check: {
            question: r`What is $15^2$?`,
            choices: ['$225$', '$30$', '$125$', '$215$'],
            answerIndex: 0,
            explanation: r`$15 \cdot 15 = 150 + 75 = 225$. $\ 30$ is $15 \cdot 2$, not a square.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A square room has an area of $49$ m$^2$. How long is its side? What about a square rug with an area of $2$ m$^2$?
\end{example}
The first question is easy: $7^2 = 49$, so the side is $7$ m. For the second question, we need a number whose square is $2$. $1^2 = 1$, $2^2 = 4$ — such a number lies between $1$ and $2$, but it is neither an integer nor a fraction. For this we need a new operation and a new symbol: the square root.`,
      steps: [
        {
          say: r`Now a real-life question. A square room has an area of forty-nine square meters. How long is its side? Seven meters, of course, because seven squared is forty-nine. Now a harder one: a square rug has an area of two square meters. How long is its side?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -2],
                [-1, -2],
                [-1, 3],
                [-6, 3],
              ],
            },
            { type: 'point', at: [-3.5, 0.5], label: '49 m²' },
            {
              type: 'polygon',
              points: [
                [2, -2],
                [5, -2],
                [5, 1],
                [2, 1],
              ],
            },
            { type: 'point', at: [3.5, -0.5], label: '2 m²' },
            { type: 'write', text: r`$7^2 = 49$ → side $7$ m`, color: GREEN },
            { type: 'write', text: r`$x^2 = 2$ → side $x = \ ?$`, color: RED },
          ],
        },
        {
          say: r`One squared is one, two squared is four. So the side is greater than one and less than two. But this number turns out to be neither an integer nor a fraction. To write it, we need a new operation and a new symbol — the square root. That's what we'll meet today.`,
          board: [
            { type: 'write', text: r`$1^2 = 1 < 2 < 4 = 2^2$` },
            { type: 'write', text: r`$1 < x < 2$ — what number is it?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`On grid paper, draw a square with a side of $2$ cells (area $4$ cells). If we connect the midpoints of its sides, we get an inner square: it cuts off four corner triangles from the big square, each of half a cell. The area of the inner square is $4 - 4 \cdot \frac{1}{2} = 2$ cells. So a number whose square is $2$ is the side of the inner square — it really exists.

Let's estimate it: $1.4^2 = 1.96 < 2 < 2.25 = 1.5^2$, $\ 1.41^2 = 1.9881 < 2 < 2.0164 = 1.42^2$. This number is $1.414\ldots$ — a non-terminating, non-repeating decimal.`,
      steps: [
        {
          say: r`Let's actually see a number whose square is two. I'll draw a square with a side of two cells — its area is four cells. Now I'll connect the midpoints of its sides. A tilted square has appeared inside. It cut off four corners of the big square, each half a cell. The area of the inner square is four minus two — two cells!`,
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
            { type: 'line', from: [0, -3], to: [0, 3] },
            { type: 'line', from: [-3, 0], to: [3, 0] },
            {
              type: 'polygon',
              points: [
                [0, -3],
                [3, 0],
                [0, 3],
                [-3, 0],
              ],
            },
            { type: 'line', from: [0, -3], to: [3, 0], color: RED },
            {
              type: 'write',
              text: r`Inner square: $4 - 4 \cdot \frac{1}{2} = 2$ cells`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`So a number whose square is two exists — it's the length of the red segment. Let's estimate it. One point four squared is one point nine six, less than two. One point five squared is two point two five, greater than two. More precisely: it's between one point four one and one point four two. This number is one point four one four and so on — it goes on forever.`,
          board: [
            { type: 'write', text: r`$1.4^2 = 1.96 < 2 < 2.25 = 1.5^2$` },
            { type: 'write', text: r`$1.41^2 = 1.9881 < 2 < 2.0164 = 1.42^2$` },
            { type: 'write', text: r`$x = 1.414\ldots$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now estimate on your own. Between which two consecutive integers does the number whose square is fifty lie? Recall the table of squares.`,
          board: [
            { type: 'write', text: r`$x^2 = 50$: between which integers is $x$?`, color: RED },
          ],
          check: {
            question: r`Between which two integers is $\sqrt{50}$?`,
            choices: [r`$6$ and $7$`, r`$7$ and $8$`, r`$24$ and $26$`, r`$49$ and $51$`],
            answerIndex: 1,
            explanation: r`$7^2 = 49 < 50 < 64 = 8^2$, so $7 < \sqrt{50} < 8$. $\ 24$ and $26$ come from the mistake of dividing $50$ by two.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
The \textbf{principal square root} of a nonnegative number $a$ is the nonnegative number whose square is $a$; it is written $\sqrt{a}$:
\[ \sqrt{a} = b \iff b \ge 0 \ \text{and} \ b^2 = a \qquad (a \ge 0). \]
\end{definition}
From the definition: $(\sqrt{a})^2 = a$ ($a \ge 0$); a negative number has no square root (no number has a negative square). The graph of $y = \sqrt{x}$ passes through the points $(0, 0)$, $(1, 1)$, $(4, 2)$, $(9, 3)$.
\begin{theorem}
For any number $a$, $\sqrt{a^2} = |a|$.
\end{theorem}
\begin{proof}
$|a| \ge 0$ and $|a|^2 = a^2$. So $|a|$ is the nonnegative number whose square is $a^2$, that is, by definition $\sqrt{a^2} = |a|$.
\end{proof}
\begin{theorem}
$\sqrt{2}$ is not a rational number.
\end{theorem}
\begin{proof}
Suppose $\sqrt{2} = \frac{p}{q}$ is a fraction in lowest terms. Then $p^2 = 2q^2$, so $p^2$ is even, and therefore $p$ is even: $p = 2k$. Then $4k^2 = 2q^2$, $\ q^2 = 2k^2$ — so $q$ is even too. The fraction can be reduced by $2$ — a contradiction.
\end{proof}`,
      steps: [
        {
          say: r`Now the precise definition. The principal square root of a nonnegative number a is the nonnegative number whose square is a. There are two conditions: the answer is not negative, and its square is a. For example, the square root of forty-nine is seven, not negative seven — because a square root is never negative.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Definition', color: BLUE },
            { type: 'formula', latex: r`\sqrt{a} = b \iff b \ge 0,\ \ b^2 = a \qquad (a \ge 0)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\sqrt{49} = 7$, $\ (\sqrt{a})^2 = a$` },
            { type: 'write', text: r`$\sqrt{-4}$ — does not exist`, color: RED },
          ],
        },
        {
          say: r`Let's draw the graph of the function y equals the square root of x. At zero it's zero, at one it's one, at four it's two, at six point two five it's two and a half. The graph is only on the right side — there's no square root for negative x. It rises, but more and more slowly.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'sqrt(x)', color: BLUE },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'point', at: [1, 1], label: '(1, 1)' },
            { type: 'point', at: [4, 2], label: '(4, 2)' },
            { type: 'write', text: r`$y = \sqrt{x}$, $\ x \ge 0$`, color: BLUE },
          ],
        },
        {
          say: r`Now an important theorem: the square root of a squared equals the absolute value of a. Proof: the absolute value of a is not negative, and its square is a squared. Both conditions of the definition hold! One more theorem: the square root of two can't be a fraction. Suppose it's p over q in lowest terms. Then p squared equals two q squared — so p is even. Then q turns out to be even too, so the fraction could be reduced — a contradiction.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\sqrt{a^2} = |a|` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Proof: $|a| \ge 0$ and $|a|^2 = a^2$` },
            {
              type: 'write',
              text: r`$\sqrt{2} = \frac{p}{q}$ → $p^2 = 2q^2$ → $p, q$ both even ✗`,
              color: BLUE,
            },
            { type: 'write', text: r`$\sqrt{2}$ is an irrational number`, color: GREEN },
          ],
        },
        {
          say: r`Now you: find the square root of negative six squared. Remember the theorem — can the answer be negative?`,
          board: [{ type: 'write', text: r`$\sqrt{(-6)^2} = \ ?$`, color: RED }],
          check: {
            question: r`What is $\sqrt{(-6)^2}$?`,
            choices: ['$-6$', '$6$', '$36$', r`$\pm 6$`],
            answerIndex: 1,
            explanation: r`$\sqrt{(-6)^2} = |-6| = 6$. Or: $(-6)^2 = 36$, $\ \sqrt{36} = 6$. The principal square root is a single number, and it is not negative.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[the equation $x^2 = a$]
\begin{itemize}
\item if $a > 0$, there are two solutions: $x = \sqrt{a}$ and $x = -\sqrt{a}$;
\item if $a = 0$, there is one solution: $x = 0$;
\item if $a < 0$, there are no solutions.
\end{itemize}
\end{rule}
The reason: $x^2 = a \iff \sqrt{x^2} = \sqrt{a} \iff |x| = \sqrt{a}$.

\textbf{The square root of a large number.} Factor the number into primes and group them into even powers: $784 = 2^4 \cdot 7^2 = (2^2 \cdot 7)^2 = 28^2$, so $\sqrt{784} = 28$.`,
      steps: [
        {
          say: r`Now the method. How do we solve the equation x squared equals a? There are three cases. If a is positive — two solutions: plus and minus the square root of a, because opposite numbers have equal squares. If a is zero — one solution, zero. If a is negative — no solutions, because a square is never negative.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 = a$`, color: BLUE },
            { type: 'write', text: r`$a > 0$: $\ x = \pm\sqrt{a}$`, color: GREEN },
            { type: 'write', text: r`$a = 0$: $\ x = 0$` },
            { type: 'write', text: r`$a < 0$: no solutions`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The secret method for square roots of large numbers is prime factorization. Seven hundred eighty-four: it divides by two four times, and the remaining forty-nine is seven squared. So this number is two squared times seven, all squared, that is, twenty-eight squared. The square root is twenty-eight.`,
          board: [
            { type: 'formula', latex: r`784 = 2^4 \cdot 7^2 = (2^2 \cdot 7)^2 = 28^2` },
            { type: 'write', text: r`$\sqrt{784} = 28$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now on your own: solve the equation x squared equals eighty-one. Write all the solutions — don't lose any of them!`,
          board: [{ type: 'write', text: r`$x^2 = 81$`, color: RED }],
          check: {
            question: r`The solutions of $x^2 = 81$:`,
            choices: ['$9$', r`$-9$ and $9$`, r`$81$ and $-81$`, 'No solutions'],
            answerIndex: 1,
            explanation: r`$81 > 0$: $\ x = \pm\sqrt{81} = \pm 9$. Check: $9^2 = (-9)^2 = 81$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Compute $\sqrt{0.09}$ and $\sqrt{1\frac{9}{16}}$.
\end{example}
\begin{solution}
$0.3^2 = 0.09$, so $\sqrt{0.09} = 0.3$. $\ 1\frac{9}{16} = \frac{25}{16}$, $\ \sqrt{\frac{25}{16}} = \frac{5}{4}$.
\end{solution}
\begin{example}
Compute $(\sqrt{7})^2 - \sqrt{169} + \sqrt{0.36}$.
\end{example}
\begin{solution}
$7 - 13 + 0.6 = -5.4$.
\end{solution}
\begin{example}
Simplify $\sqrt{(2 - \sqrt{5})^2}$.
\end{example}
\begin{solution}
$\sqrt{(2 - \sqrt{5})^2} = |2 - \sqrt{5}|$. $\ \sqrt{5} > \sqrt{4} = 2$, so $2 - \sqrt{5} < 0$ and $|2 - \sqrt{5}| = \sqrt{5} - 2$.
\end{solution}
\begin{example}
Solve the equations: a) $x^2 - 0.49 = 0$; b) $(x - 3)^2 = 16$.
\end{example}
\begin{solution}
a) $x^2 = 0.49$, $\ x = \pm 0.7$. b) $x - 3 = 4$ or $x - 3 = -4$: $\ x = 7$ or $x = -1$.
\end{solution}
\begin{example}[exam level]
How many integers lie between the numbers $\sqrt{40}$ and $\sqrt{90}$?
\end{example}
\begin{solution}
$6^2 = 36 < 40 < 49 = 7^2$, so $6 < \sqrt{40} < 7$. $\ 9^2 = 81 < 90 < 100 = 10^2$, so $9 < \sqrt{90} < 10$. Between them are $7$, $8$, $9$ — three integers.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: the square root of zero point zero nine. Which number squared gives zero point zero nine? Zero point three! We turn one and nine sixteenths into an improper fraction — twenty-five sixteenths. Its square root is five fourths.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\sqrt{0.09} = 0.3$, because $0.3^2 = 0.09$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\sqrt{1\tfrac{9}{16}} = \sqrt{\frac{25}{16}} = \frac{5}{4}`,
            },
            { type: 'write', text: r`2) $(\sqrt{7})^2 - \sqrt{169} + \sqrt{0.36}$`, color: BLUE },
            { type: 'write', text: r`$= 7 - 13 + 0.6 = -5.4$`, color: GREEN },
          ],
        },
        {
          say: r`In the second one we used the definition: the square of the square root of seven is seven. The third is a favorite exam question: the square root of two minus the square root of five, all squared. Apply the theorem: it's the absolute value of what's inside. Now the key question — is the number in the parentheses positive or negative?`,
          board: [
            {
              type: 'write',
              text: r`3) $\sqrt{(2 - \sqrt{5})^2} = |2 - \sqrt{5}| = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`What is $\sqrt{(2 - \sqrt{5})^2}$?`,
            choices: [r`$2 - \sqrt{5}$`, r`$\sqrt{5} - 2$`, r`$2 + \sqrt{5}$`, '$3$'],
            answerIndex: 1,
            explanation: r`$\sqrt{5} > 2$, so $2 - \sqrt{5} < 0$ and $|2 - \sqrt{5}| = \sqrt{5} - 2$. $\ 2 - \sqrt{5}$ is a negative number, and a square root is never negative.`,
          },
        },
        {
          say: r`The fourth is equations. x squared minus zero point four nine equals zero: x squared is zero point four nine, so x is plus or minus zero point seven. x minus three, squared, is sixteen: so the parentheses themselves are four or negative four. That gives x equals seven or negative one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4a) $x^2 = 0.49$ → $x = \pm 0.7$`, color: BLUE },
            { type: 'write', text: r`4b) $(x - 3)^2 = 16$ → $x - 3 = \pm 4$`, color: BLUE },
            { type: 'write', text: r`$x = 7$ or $x = -1$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level question. How many integers lie between the square root of forty and the square root of ninety? Estimate each one between two consecutive integers, then count the integers in between.`,
          board: [
            { type: 'write', text: r`5) $\sqrt{40} < n < \sqrt{90}$`, color: BLUE },
            { type: 'write', text: r`$36 < 40 < 49$, $\ 81 < 90 < 100$` },
          ],
          check: {
            question: r`How many integers lie between $\sqrt{40}$ and $\sqrt{90}$?`,
            choices: ['$3$', '$2$', '$50$', '$4$'],
            answerIndex: 0,
            explanation: r`$6 < \sqrt{40} < 7$ and $9 < \sqrt{90} < 10$. In between are $7$, $8$, $9$ — three numbers. Check: $7^2 = 49$, $\ 9^2 = 81$ — both are between $40$ and $90$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Writing "$\sqrt{a^2} = a$". This is true only for $a \ge 0$; in general $\sqrt{a^2} = |a|$: $\ \sqrt{(-5)^2} = 5$.
\end{remark}
\begin{remark}[mistake 2]
Taking the root term by term: "$\sqrt{9 + 16} = 3 + 4 = 7$" is \emph{wrong}. Correct: $\sqrt{25} = 5$. The square root of a sum is not the sum of the square roots.
\end{remark}
\begin{remark}[mistake 3]
"$\sqrt{25} = \pm 5$" is \emph{wrong}: the principal square root is a single number, $\sqrt{25} = 5$. Two answers come up in an \emph{equation}: $x^2 = 25 \Rightarrow x = \pm 5$. Losing the second solution there is also a mistake.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is always writing the square root of a squared as a. The square root of negative five squared is not negative five, but five! The correct version is the absolute value of a. The second is taking the root of each term of a sum separately. The square root of nine plus sixteen is the square root of twenty-five, five. Not seven!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\sqrt{(-5)^2} = -5$ ✗ $\quad 5$ ✓`, color: RED },
            {
              type: 'write',
              text: r`$\sqrt{9 + 16} = 3 + 4$ ✗ $\quad \sqrt{25} = 5$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake is mixing up a square root and an equation. The square root of twenty-five is one number, five. Plus or minus five are the solutions of the equation x squared equals twenty-five. And in the equation it's the other way around — losing negative five is a mistake.`,
          board: [
            { type: 'write', text: r`$\sqrt{25} = 5$ — one number`, color: BLUE },
            { type: 'write', text: r`$x^2 = 25$ → $x = \pm 5$ — two solutions`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's test ourselves. Of these four equalities, only one is true. Check each one against the definition.`,
          board: [{ type: 'write', text: 'Which equality is true?', color: RED }],
          check: {
            question: 'Which equality is true?',
            choices: [
              r`$\sqrt{25} = \pm 5$`,
              r`$\sqrt{16 + 9} = 7$`,
              r`$\sqrt{(-4)^2} = 4$`,
              r`$\sqrt{-9} = -3$`,
            ],
            answerIndex: 2,
            explanation: r`$\sqrt{(-4)^2} = |-4| = 4$ — true. $\sqrt{25} = 5$ (a single number); $\ \sqrt{16 + 9} = \sqrt{25} = 5 \ne 7$; $\ \sqrt{-9}$ does not exist.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\sqrt{a}$ ($a \ge 0$) is the nonnegative number whose square is $a$; a negative number has no square root.
\item $(\sqrt{a})^2 = a$, $\ \sqrt{a^2} = |a|$.
\item $x^2 = a$: for $a > 0$, $x = \pm\sqrt{a}$; for $a = 0$, $x = 0$; for $a < 0$, no solutions.
\item Estimating a root: $n^2 < a < (n+1)^2 \Rightarrow n < \sqrt{a} < n + 1$.
\item $\sqrt{2}$ is irrational; $\sqrt{a + b} \ne \sqrt{a} + \sqrt{b}$.
\end{itemize}
\textbf{Next topics:} properties of square roots, irrational expressions, quadratic equations.`,
      steps: [
        {
          say: r`Let's sum up. A square root is the nonnegative number whose square equals the given number. The square root of a squared is the absolute value of a. The equation x squared equals a positive number has two solutions: plus and minus the square root.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`\sqrt{a} = b \iff b \ge 0,\ b^2 = a` },
            {
              type: 'formula',
              latex: r`\sqrt{a^2} = |a|, \qquad x^2 = a > 0 \Rightarrow x = \pm\sqrt{a}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Square roots come up all the time — in geometry, in the Pythagorean theorem, and in algebra, in quadratic equations. In the next lesson we'll study the properties of multiplying and dividing square roots. In the exercises, don't forget two questions: is the number under the root nonnegative, and is the answer nonnegative? Good luck!`,
          board: [
            { type: 'write', text: 'Next: properties of roots, quadratic equations' },
            { type: 'write', text: 'A square root is never negative!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
