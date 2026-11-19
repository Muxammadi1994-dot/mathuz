import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 8. Concept lesson: Vieta's formulas and their converse — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s2',
  conceptId: 'g8-vieta',
  locale: 'en',
  grade: 8,
  plan: {
    title: "Vieta's Formulas",
    objectives: [
      'Express the sum and product of the roots of a quadratic equation in terms of its coefficients',
      "Prove Vieta's formulas from the quadratic formula",
      'Use the converse to find roots mentally and to build an equation with given roots',
      'Compute symmetric expressions of the roots (x₁² + x₂², 1/x₁ + 1/x₂) without solving the equation',
      "Check that D ≥ 0 before applying Vieta's formulas",
    ],
    prerequisites: [
      'Quadratic equation, discriminant, quadratic formula',
      'Special product formulas',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the quadratic formula',
        goal: 'Review the discriminant and the quadratic formula',
        keyPoints: ['D = b² − 4ac', 'x = (−b ± √D)/(2a)'],
        exampleIdeas: ['x² − 5x + 6 = 0 → 2; 3', 'x² − 7x + 10 = 0'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Can we know without solving?',
        goal: 'Show that even "ugly" roots have a nice sum and product',
        keyPoints: ['3x² − 11x + 2 = 0: roots (11 ± √97)/6', 'Yet their sum is 11/3'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Finding the pattern',
        goal: 'Use a table to notice that sum = −p and product = q',
        keyPoints: ['x² − 5x + 6: 2 and 3', 'x² + x − 12: 3 and −4', 'x² − 9x + 20: 4 and 5'],
        exampleIdeas: ['x² − 10x + 21 = 0'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: "Vieta's formulas and their proof",
        goal: 'Prove the theorem for monic and general quadratic equations; the converse',
        keyPoints: [
          'x² + px + q = 0: x₁ + x₂ = −p, x₁x₂ = q',
          'ax² + bx + c = 0: x₁ + x₂ = −b/a, x₁x₂ = c/a',
          'Proof: add and multiply the two root formulas',
          'The converse',
        ],
        exampleIdeas: ['2x² − 7x + 3: 7/2 and 3/2'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Three main uses',
        goal: 'Guessing roots, building an equation and analyzing signs',
        keyPoints: [
          'Search among the divisors of q',
          'q > 0 — same signs, q < 0 — opposite signs',
          'Equation from roots: x² − (x₁ + x₂)x + x₁x₂ = 0',
        ],
        exampleIdeas: ['2 and −5 → x² + 3x − 10 = 0', '4 and −1 → x² − 3x − 4 = 0'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Mental solving → symmetric expressions → unknown coefficient → parameter',
        keyPoints: [
          'x² − 9x + 14 = 0',
          'x² + 2x − 15 = 0',
          'x² − 6x + 4 = 0: x₁² + x₂², 1/x₁ + 1/x₂',
          'x² + px − 12 = 0, x₁ = 3',
          'x² + px + 6 = 0, x₁² + x₂² = 13',
        ],
        exampleIdeas: ['2; 7', '3; −5', '28 and 3/2', 'x₂ = −4, p = 1', 'p = ±5'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Mistakes with the sign, with dividing by a and with the case D < 0',
        keyPoints: [
          'Writing x₁ + x₂ = p',
          'Forgetting to divide by a when a ≠ 1',
          'Applying the theorem when D < 0',
        ],
        exampleIdeas: ['x² + 2x + 5: x₁² + x₂² = −6 ?!', '3x² + 6x − 9 = 0'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the theorem together',
        keyPoints: [
          'For x² + px + q = 0: x₁ + x₂ = −p, x₁x₂ = q; in general −b/a and c/a.',
          'The converse lets us find roots mentally and build equations.',
          'Apply the theorem only when D ≥ 0.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`For the equation $ax^2 + bx + c = 0$ ($a \ne 0$), $D = b^2 - 4ac$. If $D \ge 0$, then
\[ x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}. \]
An equation with $a = 1$ is called a \textbf{monic quadratic equation} and is usually written as $x^2 + px + q = 0$.
\begin{example}
$x^2 - 5x + 6 = 0$: $D = 25 - 24 = 1$, $x = \frac{5 \pm 1}{2}$, $x_1 = 3$, $x_2 = 2$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we'll learn a beautiful theorem about the roots of a quadratic equation — it was discovered by the French mathematician François Viète. First, let's recall last lesson: the discriminant and the quadratic formula.`,
          board: [
            { type: 'write', text: 'Quadratic equation', color: BLUE },
            { type: 'formula', latex: r`ax^2 + bx + c = 0,\quad D = b^2 - 4ac` },
            { type: 'formula', latex: r`x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}` },
          ],
        },
        {
          say: r`An equation whose leading coefficient is one is called monic, and we write it as x squared plus p x plus q. For example, x squared minus five x plus six: D equals one, and the roots are three and two.`,
          board: [
            { type: 'write', text: r`Monic: $x^2 + px + q = 0$`, color: BLUE },
            {
              type: 'write',
              text: r`$x^2 - 5x + 6 = 0$: $\ D = 1$, $\ x = \frac{5 \pm 1}{2}$`,
            },
            { type: 'write', text: r`$x_1 = 3$, $\ x_2 = 2$`, color: GREEN },
          ],
        },
        {
          say: r`Let's check. Use the formula to find the roots of x squared minus seven x plus ten equals zero.`,
          board: [{ type: 'write', text: r`$x^2 - 7x + 10 = 0$`, color: RED }],
          check: {
            question: r`The roots of $x^2 - 7x + 10 = 0$:`,
            choices: [r`$2$ and $5$`, r`$-2$ and $-5$`, r`$1$ and $10$`, r`$3$ and $4$`],
            answerIndex: 0,
            explanation: r`$D = 49 - 40 = 9$, $x = \frac{7 \pm 3}{2}$: $5$ and $2$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Find the sum and the product of the roots of $3x^2 - 11x + 2 = 0$.
\end{example}
By the formula: $D = 121 - 24 = 97$, $\ x_{1,2} = \frac{11 \pm \sqrt{97}}{6}$. The roots themselves are "ugly", but when we add them, the square roots of $97$ cancel:
\[ x_1 + x_2 = \frac{11 + \sqrt{97}}{6} + \frac{11 - \sqrt{97}}{6} = \frac{22}{6} = \frac{11}{3}. \]
The answer is made of the coefficients $11$ and $3$ of the equation! A coincidence? Maybe we can find the sum and the product without solving the equation at all?`,
      steps: [
        {
          say: r`Now an interesting question. Three x squared minus eleven x plus two equals zero. What is the sum of the roots? If we use the formula, we get ninety-seven under the square root — very awkward roots.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3x^2 - 11x + 2 = 0$`, color: BLUE },
            { type: 'write', text: r`$D = 121 - 24 = 97$` },
            { type: 'formula', latex: r`x_{1,2} = \frac{11 \pm \sqrt{97}}{6}` },
          ],
        },
        {
          say: r`But when we add them, the square roots of ninety-seven cancel each other, and we're left with eleven thirds. Look: those are the coefficients of the equation itself — eleven and three! A coincidence? What do you think: can we find the sum without solving the equation?`,
          board: [
            { type: 'formula', latex: r`x_1 + x_2 = \frac{22}{6} = \frac{11}{3}` },
            { type: 'write', text: 'Coefficients 11 and 3 — a coincidence?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's solve a few monic equations and compare the sum and product of the roots with the coefficients:
\begin{center}
\begin{tabular}{ccc}
equation & roots & sum; product \\
$x^2 - 5x + 6 = 0$ & $2;\ 3$ & $5;\ 6$ \\
$x^2 + x - 12 = 0$ & $3;\ -4$ & $-1;\ -12$ \\
$x^2 - 9x + 20 = 0$ & $4;\ 5$ & $9;\ 20$
\end{tabular}
\end{center}
Every time, the sum of the roots was the \emph{opposite} of the coefficient of $x$, and the product was equal to the constant term.`,
      steps: [
        {
          say: r`Let's find the pattern ourselves. We take three equations and compute the sum and product of the roots of each. First: the roots are two and three, the sum is five, the product is six. And in the equation we see minus five and six.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 - 5x + 6$: $\ 2;\ 3$ $\to$ sum $5$, prod. $6$` },
            {
              type: 'write',
              text: r`$x^2 + x - 12$: $\ 3;\ -4$ $\to$ sum $-1$, prod. $-12$`,
            },
            {
              type: 'write',
              text: r`$x^2 - 9x + 20$: $\ 4;\ 5$ $\to$ sum $9$, prod. $20$`,
            },
          ],
        },
        {
          say: r`Look at the table. In the second equation the coefficient of x is plus one, and the sum is minus one. In the third it's minus nine, and the sum is plus nine. And the product always equals the constant term itself. So: the sum is the opposite of p, and the product is q.`,
          board: [
            { type: 'write', text: r`Sum $= -p$`, color: RED },
            { type: 'write', text: r`Product $= q$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now test the pattern. x squared minus ten x plus twenty-one equals zero. The roots are three and seven. What are the sum and the product?`,
          board: [{ type: 'write', text: r`$x^2 - 10x + 21 = 0$: $\ 3;\ 7$`, color: RED }],
          check: {
            question: r`The sum and product of the roots of $x^2 - 10x + 21 = 0$:`,
            choices: [r`$-10$ and $21$`, r`$10$ and $21$`, r`$10$ and $-21$`, r`$21$ and $10$`],
            answerIndex: 1,
            explanation: r`$3 + 7 = 10 = -(-10)$, $\ 3 \cdot 7 = 21$ — the pattern holds.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[Vieta's formulas]
If $x_1$ and $x_2$ are the roots of the monic quadratic equation $x^2 + px + q = 0$, then
\[ x_1 + x_2 = -p, \qquad x_1 x_2 = q. \]
In general, for $ax^2 + bx + c = 0$ ($a \ne 0$, $D \ge 0$):
\[ x_1 + x_2 = -\frac{b}{a}, \qquad x_1 x_2 = \frac{c}{a}. \]
\end{theorem}
\begin{proof}
$x_1 = \frac{-b + \sqrt{D}}{2a}$, $x_2 = \frac{-b - \sqrt{D}}{2a}$. Add them:
\[ x_1 + x_2 = \frac{-2b}{2a} = -\frac{b}{a}. \]
Multiply them (difference of squares):
\[ x_1 x_2 = \frac{(-b)^2 - (\sqrt{D})^2}{4a^2} = \frac{b^2 - (b^2 - 4ac)}{4a^2} = \frac{4ac}{4a^2} = \frac{c}{a}. \]
For $a = 1$ we get $-\frac{b}{a} = -p$, $\frac{c}{a} = q$. (When $D = 0$, we take $x_1 = x_2$.)
\end{proof}
\begin{theorem}[the converse]
If $m + n = -p$ and $mn = q$, then $m$ and $n$ are the roots of $x^2 + px + q = 0$.
\end{theorem}
Indeed, $(x - m)(x - n) = x^2 - (m + n)x + mn = x^2 + px + q$.`,
      steps: [
        {
          say: r`Now let's state what we found as a theorem. The sum of the roots of a monic quadratic equation equals the second coefficient with the opposite sign, and the product equals the constant term. In the general case, everything is also divided by a.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Vieta's formulas", color: BLUE },
            {
              type: 'formula',
              latex: r`x^2 + px + q = 0:\quad x_1 + x_2 = -p,\ \ x_1 x_2 = q`,
            },
            {
              type: 'formula',
              latex: r`ax^2 + bx + c = 0:\quad x_1 + x_2 = -\frac{b}{a},\ \ x_1 x_2 = \frac{c}{a}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's prove it — it's very easy. We write both roots using the formula and add them. The square roots of D cancel, leaving minus two b over two a, that is, minus b over a.`,
          board: [
            {
              type: 'formula',
              latex: r`x_1 + x_2 = \frac{-b + \sqrt{D}}{2a} + \frac{-b - \sqrt{D}}{2a}`,
            },
            { type: 'formula', latex: r`= \frac{-2b}{2a} = -\frac{b}{a}` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now we multiply. The numerator is a difference of squares: b squared minus D. Substituting b squared minus four a c for D, we get four a c. Four a c over four a squared is c over a. The theorem is proved! The converse is also true: two numbers whose sum is minus p and whose product is q must be the roots.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`x_1 x_2 = \frac{b^2 - D}{4a^2} = \frac{b^2 - b^2 + 4ac}{4a^2} = \frac{c}{a}`,
            },
            { type: 'underline', color: GREEN },
            { type: 'write', text: 'The converse:', color: BLUE },
            { type: 'write', text: r`$m + n = -p,\ mn = q \Rightarrow m, n$ are the roots` },
            { type: 'formula', latex: r`(x - m)(x - n) = x^2 - (m + n)x + mn` },
          ],
        },
        {
          say: r`Let's check. Two x squared minus seven x plus three equals zero. Here a equals two — don't forget it! What are the sum and the product of the roots?`,
          board: [{ type: 'write', text: r`$2x^2 - 7x + 3 = 0$`, color: RED }],
          check: {
            question: r`$x_1 + x_2$ and $x_1 x_2$ for $2x^2 - 7x + 3 = 0$:`,
            choices: [
              r`$7$ and $3$`,
              r`$-\frac{7}{2}$ and $\frac{3}{2}$`,
              r`$\frac{7}{2}$ and $\frac{3}{2}$`,
              r`$\frac{7}{2}$ and $3$`,
            ],
            answerIndex: 2,
            explanation: r`$x_1 + x_2 = -\frac{-7}{2} = \frac{7}{2}$, $x_1 x_2 = \frac{3}{2}$ (the roots are $3$ and $\frac{1}{2}$).`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[guessing the roots]
For $x^2 + px + q = 0$, look for two numbers whose product is $q$ and whose sum is $-p$:
\begin{enumerate}
\item List the factor pairs of $q$.
\item If $q > 0$, the roots have the same sign (the sign of $-p$); if $q < 0$, they have opposite signs.
\item Choose the pair whose sum is $-p$.
\end{enumerate}
\end{rule}
\begin{rule}[building an equation from its roots]
The monic quadratic equation with roots $x_1$ and $x_2$:
\[ x^2 - (x_1 + x_2)\,x + x_1 x_2 = 0. \]
\end{rule}
\begin{example}
Roots $2$ and $-5$: $x_1 + x_2 = -3$, $x_1 x_2 = -10$, the equation is $x^2 + 3x - 10 = 0$.
\end{example}`,
      steps: [
        {
          say: r`The first use of the theorem is finding roots mentally. We look for two numbers whose product is q and whose sum is minus p. A hint about signs: if q is positive, both roots have the same sign; if q is negative, they have opposite signs.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Guessing the roots', color: BLUE },
            { type: 'write', text: r`$x_1 x_2 = q$, $\ x_1 + x_2 = -p$` },
            { type: 'write', text: r`$q > 0$: same signs` },
            { type: 'write', text: r`$q < 0$: opposite signs` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The second use is building an equation from its roots. Let the roots be two and minus five. The sum is minus three, the product is minus ten. The equation is x squared minus the sum times x plus the product, that is, x squared plus three x minus ten.`,
          board: [
            { type: 'formula', latex: r`x^2 - (x_1 + x_2)x + x_1 x_2 = 0` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$2$ and $-5$: sum $-3$, prod. $-10$` },
            { type: 'write', text: r`$x^2 + 3x - 10 = 0$`, color: GREEN },
          ],
        },
        {
          say: r`Your turn: write the monic quadratic equation with roots four and minus one. Don't forget the minus sign in front of the sum!`,
          board: [{ type: 'write', text: r`Roots: $4$ and $-1$`, color: RED }],
          check: {
            question: r`The monic quadratic equation with roots $4$ and $-1$:`,
            choices: [
              r`$x^2 + 3x - 4 = 0$`,
              r`$x^2 - 3x - 4 = 0$`,
              r`$x^2 - 3x + 4 = 0$`,
              r`$x^2 + 5x + 4 = 0$`,
            ],
            answerIndex: 1,
            explanation: r`$x_1 + x_2 = 3$, $x_1 x_2 = -4$: $x^2 - 3x - 4 = 0$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Solve mentally: $x^2 - 9x + 14 = 0$ and $x^2 + 2x - 15 = 0$.
\end{example}
\begin{solution}
In the first, $x_1 x_2 = 14$, $x_1 + x_2 = 9$: $2$ and $7$. In the second, $x_1 x_2 = -15$ (opposite signs), $x_1 + x_2 = -2$: $3$ and $-5$.
\end{solution}
\begin{example}
Without solving $x^2 - 6x + 4 = 0$, find $x_1^2 + x_2^2$ and $\frac{1}{x_1} + \frac{1}{x_2}$.
\end{example}
\begin{solution}
$D = 36 - 16 = 20 > 0$, so the roots exist. $x_1 + x_2 = 6$, $x_1 x_2 = 4$.
\[ x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 36 - 8 = 28, \qquad \frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2} = \frac{6}{4} = \frac{3}{2}. \]
\end{solution}
\begin{example}
One root of $x^2 + px - 12 = 0$ is $3$. Find the other root and $p$.
\end{example}
\begin{solution}
$3 \cdot x_2 = -12$, $x_2 = -4$. $\ -p = 3 + (-4) = -1$, $p = 1$.
\end{solution}
\begin{example}[exam level]
The roots of $x^2 + px + 6 = 0$ satisfy $x_1^2 + x_2^2 = 13$. Find $p$.
\end{example}
\begin{solution}
$x_1^2 + x_2^2 = p^2 - 2 \cdot 6 = 13$, $p^2 = 25$, $p = \pm 5$. Check: $D = 25 - 24 = 1 > 0$ — both values work. For example, when $p = -5$ the roots are $2$ and $3$: $4 + 9 = 13$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first one mentally: x squared minus nine x plus fourteen. Two numbers with product fourteen and sum nine — two and seven. The second: the product is minus fifteen, the sum is minus two. Opposite signs — three and minus five.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $x^2 - 9x + 14 = 0$: $\ 2 \cdot 7 = 14$, $\ 2 + 7 = 9$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x_1 = 2$, $\ x_2 = 7$`, color: GREEN },
            {
              type: 'write',
              text: r`$x^2 + 2x - 15 = 0$: $\ 3 \cdot (-5) = -15$, $\ 3 - 5 = -2$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x_1 = 3$, $\ x_2 = -5$`, color: GREEN },
          ],
        },
        {
          say: r`The second is the most powerful use of the theorem. x squared minus six x plus four. First we check D — it's twenty, positive, so the roots exist. The sum of the squares of the roots is the square of the sum minus twice the product: thirty-six minus eight, twenty-eight.`,
          board: [
            { type: 'write', text: r`2) $x^2 - 6x + 4 = 0$, $\ D = 20 > 0$`, color: BLUE },
            { type: 'write', text: r`$x_1 + x_2 = 6$, $\ x_1 x_2 = 4$` },
            {
              type: 'formula',
              latex: r`x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 36 - 8 = 28`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now on your own: for the same equation, find one over x one plus one over x two. Bring the fractions to a common denominator — what do you get in the numerator and in the denominator?`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2} = \ ?`,
            },
          ],
          check: {
            question: r`What is $\frac{1}{x_1} + \frac{1}{x_2}$ for $x^2 - 6x + 4 = 0$?`,
            choices: [r`$\frac{2}{3}$`, r`$\frac{3}{2}$`, r`$24$`, r`$-\frac{3}{2}$`],
            answerIndex: 1,
            explanation: r`$\frac{x_1 + x_2}{x_1 x_2} = \frac{6}{4} = \frac{3}{2}$.`,
          },
        },
        {
          say: r`The third: one root of x squared plus p x minus twelve is three. What are the other root and p? Start with the product: three times x two equals minus twelve, so x two is minus four. The sum is minus one, so p equals one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $x^2 + px - 12 = 0$, $\ x_1 = 3$`, color: BLUE },
            { type: 'write', text: r`$3 \cdot x_2 = -12 \Rightarrow x_2 = -4$` },
            {
              type: 'write',
              text: r`$-p = 3 + (-4) = -1 \Rightarrow p = 1$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`And an exam-level problem. x squared plus p x plus six equals zero, and the sum of the squares of the roots is thirteen. The sum of the roots is minus p, the product is six. The sum of the squares is p squared minus twelve. Set up the equation and find p. At the end, don't forget to check D!`,
          board: [
            {
              type: 'write',
              text: r`4) $x^2 + px + 6 = 0$, $\ x_1^2 + x_2^2 = 13$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x_1^2 + x_2^2 = p^2 - 12 = 13$` },
          ],
          check: {
            question: r`What are the values of $p$?`,
            choices: [r`$p = 5$`, r`$p = \pm 5$`, r`$p = \pm 1$`, r`$p = 25$`],
            answerIndex: 1,
            explanation: r`$p^2 = 25$, $p = \pm 5$. $D = p^2 - 24 = 1 > 0$ — both values work (for example, roots $2$ and $3$, or $-2$ and $-3$).`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Mixing up the sign of the sum: writing "$x_1 + x_2 = -9$" for $x^2 - 9x + 14 = 0$ is \emph{wrong}. $x_1 + x_2 = -p = 9$.
\end{remark}
\begin{remark}[mistake 2]
Forgetting to divide by $a$ when $a \ne 1$: writing "$x_1 + x_2 = -6$, $x_1x_2 = -9$" for $3x^2 + 6x - 9 = 0$ is \emph{wrong}. Correct: $-\frac{6}{3} = -2$ and $\frac{-9}{3} = -3$.
\end{remark}
\begin{remark}[mistake 3]
Applying the theorem when $D < 0$. For $x^2 + 2x + 5 = 0$, $D = 4 - 20 < 0$ — there are no real roots. Yet one can "compute" $x_1^2 + x_2^2 = (-2)^2 - 2 \cdot 5 = -6$ — a negative sum of squares! This absurdity shows that the roots do not exist.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is the sign of the sum. The sum is not p itself but its opposite. In x squared minus nine x plus fourteen, the sum is plus nine. The second mistake is forgetting to divide by a when a is not one.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$x^2 - 9x + 14$: $\ x_1 + x_2 = -9$ ✗ $\quad 9$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$ax^2 + bx + c$: $\ -\frac{b}{a}$ and $\frac{c}{a}$ — divide by $a$!`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake is the subtlest: applying the theorem when D is negative. x squared plus two x plus five. If we compute formally, the sum of the squares comes out as minus six. Can a sum of squares be negative? No! So there are no real roots. That's why we check D first.`,
          board: [
            { type: 'write', text: r`$x^2 + 2x + 5$: $\ D = 4 - 20 < 0$`, color: BLUE },
            { type: 'write', text: r`"$x_1^2 + x_2^2 = 4 - 10 = -6$" ?!`, color: RED },
            { type: 'write', text: r`Check $D \ge 0$ first!`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's test ourselves. Three x squared plus six x minus nine equals zero. What are the sum and the product of the roots? Don't forget to divide by a!`,
          board: [{ type: 'write', text: r`$3x^2 + 6x - 9 = 0$`, color: RED }],
          check: {
            question: r`$x_1 + x_2$ and $x_1 x_2$ for $3x^2 + 6x - 9 = 0$:`,
            choices: [r`$-6$ and $-9$`, r`$2$ and $-3$`, r`$-2$ and $-3$`, r`$-2$ and $3$`],
            answerIndex: 2,
            explanation: r`$x_1 + x_2 = -\frac{6}{3} = -2$, $x_1 x_2 = \frac{-9}{3} = -3$. The roots are $1$ and $-3$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $x^2 + px + q = 0$: $\ x_1 + x_2 = -p$, $\ x_1 x_2 = q$.
\item $ax^2 + bx + c = 0$: $\ x_1 + x_2 = -\frac{b}{a}$, $\ x_1 x_2 = \frac{c}{a}$.
\item The converse: guessing roots mentally, building the equation $x^2 - (x_1 + x_2)x + x_1x_2 = 0$.
\item Symmetric expressions: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$, $\ \frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1x_2}$.
\item First check that $D \ge 0$.
\end{itemize}
\textbf{Next topics:} factoring a quadratic trinomial $ax^2 + bx + c = a(x - x_1)(x - x_2)$, quadratic equations with a parameter, the quadratic function.`,
      steps: [
        {
          say: r`Let's sum up. The sum of the roots of a monic quadratic equation is minus p, and the product is q. In general — minus b over a and c over a. The converse helps us find roots mentally, and we compute symmetric expressions without solving the equation.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`x_1 + x_2 = -\frac{b}{a},\qquad x_1 x_2 = \frac{c}{a}`,
            },
            { type: 'formula', latex: r`x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2` },
            { type: 'write', text: r`Condition: $D \ge 0$`, color: RED },
          ],
        },
        {
          say: r`Vieta's formulas come up very often on the National Certificate exam — especially in problems with a parameter. In the next topic they will help us factor a quadratic trinomial. In the exercises, first try to guess the roots mentally, and then check. Good luck!`,
          board: [
            { type: 'write', text: 'Next: factoring a quadratic trinomial' },
            { type: 'formula', latex: r`ax^2 + bx + c = a(x - x_1)(x - x_2)` },
          ],
        },
      ],
    },
  ],
};
