import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 7. Concept lesson: special product formulas — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s2',
  conceptId: 'g7-special-products',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'Special Product Formulas',
    objectives: [
      'Derive the formulas for the square of a sum and of a difference, and the difference of squares',
      'Explain the square of a sum geometrically using areas of squares',
      'Apply the formulas in both directions — to expand and to factor',
      'Know the formulas for the sum and difference of cubes',
      'Use the formulas in mental math and exam problems (a² + b² from a + b and ab)',
    ],
    prerequisites: [
      'Monomials and polynomials',
      'Multiplying a polynomial by a polynomial',
      'Properties of exponents',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: multiplying polynomials',
        goal: 'Review the rule for multiplying a polynomial by a polynomial',
        keyPoints: ['Multiply every term by every term', 'Combine like terms'],
        exampleIdeas: ['(x + 2)(x + 3) = x² + 5x + 6', '(x + 1)(x − 4)'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Secrets of fast calculation',
        goal: 'Spark the wish to compute 101² and 49·51 mentally',
        keyPoints: ['Long multiplication takes a while', 'Is there a shortcut?'],
        exampleIdeas: ['101²', '49 · 51'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Finding the square of a sum',
        goal: 'Find (a + b)² by multiplying and by using the area of a square',
        keyPoints: ['Expand (a + b)(a + b)', 'The square: a², b² and two ab rectangles'],
        exampleIdeas: ['(x + 3)² = x² + 6x + 9'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The formulas and their proofs',
        goal: 'Write down and prove the five main formulas',
        keyPoints: [
          '(a + b)² = a² + 2ab + b²',
          '(a − b)² = a² − 2ab + b²',
          '(a − b)(a + b) = a² − b²',
          'a³ ± b³ = (a ± b)(a² ∓ ab + b²)',
          '(a ± b)³',
        ],
        exampleIdeas: ['(2x − 5)(2x + 5) = 4x² − 25'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'How to apply a formula',
        goal: 'Identify a and b, read a formula from right to left',
        keyPoints: ['Identify a and b', '(3x)² = 9x²', 'Recognize a perfect square trinomial'],
        exampleIdeas: ['(3x − 2y)²', 'x² − 10x + 25 = (x − 5)²'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Mental math → simplifying → factoring → exam problem',
        keyPoints: [
          '101²',
          '49 · 51',
          '(x + 4)² − (x − 4)²',
          '9a² − 12ab + 4b²',
          '8x³ − 1',
          'a + b = 7, ab = 10',
        ],
        exampleIdeas: ['10,201', '2,499', '16x', '(3a − 2b)²', '(2x − 1)(4x² + 2x + 1)', '29'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Understand the most frequent mistakes',
        keyPoints: [
          'Writing (a + b)² = a² + b²',
          'Writing (2x)² = 2x²',
          'Mixing up the signs in the square of a difference',
        ],
        exampleIdeas: ['(3 + 4)² = 49 ≠ 25'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the formulas together',
        keyPoints: [
          'Square of a sum (difference): a² ± 2ab + b² — do not forget the middle term.',
          'Difference of squares: a² − b² = (a − b)(a + b).',
          'The formulas work in both directions: expanding and factoring.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{rule}
To multiply a polynomial by a polynomial, multiply each term of the first polynomial by each term of the second and add the products:
\[ (a + b)(c + d) = ac + ad + bc + bd. \]
\end{rule}
\begin{example}
$(x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6$.
\end{example}
After multiplying, don't forget to combine like terms.`,
      steps: [
        {
          say: r`Hello! Today we're learning the formulas used most often in algebra — the special product formulas. They come from ordinary multiplication, so first let's recall how to multiply a polynomial by a polynomial: multiply every term by every term.`,
          board: [
            { type: 'write', text: 'Multiplying a polynomial by a polynomial', color: BLUE },
            { type: 'formula', latex: r`(a + b)(c + d) = ac + ad + bc + bd` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Example: x plus two times x plus three. x times x is x squared, x times three is three x, two times x is two x, two times three is six. Combine like terms: five x.`,
          board: [
            { type: 'formula', latex: r`(x + 2)(x + 3) = x^2 + 3x + 2x + 6` },
            { type: 'formula', latex: r`= x^2 + 5x + 6` },
          ],
        },
        {
          say: r`Let's check. What is the product of x plus one and x minus four? Be careful with the signs.`,
          board: [{ type: 'write', text: r`$(x + 1)(x - 4) = \ ?$`, color: RED }],
          check: {
            question: r`Write the product $(x + 1)(x - 4)$ as a polynomial.`,
            choices: [r`$x^2 - 4$`, r`$x^2 + 3x - 4$`, r`$x^2 - 3x - 4$`, r`$x^2 - 5x - 4$`],
            answerIndex: 2,
            explanation: r`$x^2 - 4x + x - 4 = x^2 - 3x - 4$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Compute without a calculator: $101^2$ and $49 \cdot 51$.
\end{example}
Long multiplication takes a lot of time. But if we write $101 = 100 + 1$, $49 = 50 - 1$, $51 = 50 + 1$, these products turn into expressions of the same kind: $(100 + 1)^2$ and $(50 - 1)(50 + 1)$. There are ready-made formulas for such expressions — they are called \textbf{special product formulas}.`,
      steps: [
        {
          say: r`Now a little contest. Can you compute one hundred one squared and forty-nine times fifty-one without a calculator? You could use long multiplication, but it takes a while. Yet the teacher says the answer in two seconds. How?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Compute mentally:', color: BLUE },
            { type: 'write', text: r`$101^2 = \ ?$` },
            { type: 'write', text: r`$49 \cdot 51 = \ ?$` },
          ],
        },
        {
          say: r`The secret is that 101 is a hundred plus one, 49 is fifty minus one, and 51 is fifty plus one. There are ready-made formulas for multiplying such expressions. Once you know them, you'll do many calculations in an instant.`,
          board: [
            { type: 'write', text: r`$101^2 = (100 + 1)^2$` },
            { type: 'write', text: r`$49 \cdot 51 = (50 - 1)(50 + 1)$` },
            { type: 'write', text: 'There are ready-made formulas!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's find $(a + b)^2$ in two ways.

\textbf{The algebraic way.} $(a + b)^2 = (a + b)(a + b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$.

\textbf{The geometric way.} Split a square with side $a + b$ into four parts by dividing its sides into segments $a$ and $b$: a square with side $a$ (area $a^2$), a square with side $b$ (area $b^2$) and two rectangles with sides $a$ and $b$ (each with area $ab$). The area of the whole square equals the sum of the areas of the parts:
\[ (a + b)^2 = a^2 + 2ab + b^2. \]`,
      steps: [
        {
          say: r`Let's derive the first formula ourselves. The square of the sum a plus b is a plus b multiplied by itself. Multiply every term by every term: a squared, a b, another a b, and b squared. The two a b terms together give two a b.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`(a + b)^2 = (a + b)(a + b)` },
            { type: 'formula', latex: r`= a^2 + ab + ab + b^2` },
            { type: 'formula', latex: r`= a^2 + 2ab + b^2` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now let's see it in a drawing. I draw a square with side a plus b and split it into four parts. Look: one big square — a squared, one small square — b squared, and two identical rectangles — each a b. Don't forget the two rectangles — they are the middle term!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [4, -4],
                [4, 4],
                [-4, 4],
              ],
            },
            { type: 'line', from: [1, -4], to: [1, 4], color: RED },
            { type: 'line', from: [-4, 1], to: [4, 1], color: RED },
            { type: 'point', at: [-1.5, -1.5], label: 'a²' },
            { type: 'point', at: [2.5, 2.5], label: 'b²' },
            { type: 'point', at: [-1.5, 2.5], label: 'ab' },
            { type: 'point', at: [2.5, -1.5], label: 'ab' },
            {
              type: 'write',
              text: r`Side: $a + b$, $\ A = a^2 + 2ab + b^2$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Now apply it yourself: the square of the sum x plus three. Here a is x and b is three. The middle term will be two times x times three.`,
          board: [{ type: 'write', text: r`$(x + 3)^2 = \ ?$`, color: RED }],
          check: {
            question: r`Write $(x + 3)^2$ as a polynomial.`,
            choices: [r`$x^2 + 9$`, r`$x^2 + 3x + 9$`, r`$x^2 + 6x + 9$`, r`$x^2 + 6x + 6$`],
            answerIndex: 2,
            explanation: r`$x^2 + 2 \cdot x \cdot 3 + 3^2 = x^2 + 6x + 9$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[special product formulas]
For any $a$ and $b$:
\begin{align*}
(a + b)^2 &= a^2 + 2ab + b^2, \\
(a - b)^2 &= a^2 - 2ab + b^2, \\
(a - b)(a + b) &= a^2 - b^2, \\
a^3 + b^3 &= (a + b)(a^2 - ab + b^2), \\
a^3 - b^3 &= (a - b)(a^2 + ab + b^2), \\
(a + b)^3 &= a^3 + 3a^2b + 3ab^2 + b^3, \\
(a - b)^3 &= a^3 - 3a^2b + 3ab^2 - b^3.
\end{align*}
\end{theorem}
\begin{proof}
Each formula is checked by expanding the parentheses on the right or left side. For example,
\[ (a - b)(a + b) = a^2 + ab - ab - b^2 = a^2 - b^2, \]
\[ (a - b)(a^2 + ab + b^2) = a^3 + a^2b + ab^2 - a^2b - ab^2 - b^3 = a^3 - b^3. \]
The formula for $(a - b)^2$ is obtained from $(a + b)^2$ by replacing $b$ with $-b$.
\end{proof}`,
      steps: [
        {
          say: r`Now let's write down all the formulas. The first is the square of a sum — we just derived it. The second is the square of a difference: the only difference is the sign of the middle term. It comes from the first one by replacing b with minus b.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Special product formulas', color: BLUE },
            { type: 'formula', latex: r`(a + b)^2 = a^2 + 2ab + b^2` },
            { type: 'formula', latex: r`(a - b)^2 = a^2 - 2ab + b^2` },
          ],
        },
        {
          say: r`The third is the difference of squares. If we expand a minus b times a plus b, the two middle terms — plus a b and minus a b — cancel each other. Only a squared minus b squared is left. This formula is used very often, so let's put a box around it.`,
          board: [
            { type: 'formula', latex: r`(a - b)(a + b) = a^2 + ab - ab - b^2` },
            { type: 'formula', latex: r`(a - b)(a + b) = a^2 - b^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Two more formulas — the sum and the difference of cubes. They can also be checked by expanding: for the difference, all the middle terms cancel, leaving only a cubed minus b cubed. Let's also write here the formulas for the cube of a sum and the cube of a difference.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`a^3 - b^3 = (a - b)(a^2 + ab + b^2)` },
            { type: 'formula', latex: r`a^3 + b^3 = (a + b)(a^2 - ab + b^2)` },
            { type: 'formula', latex: r`(a \pm b)^3 = a^3 \pm 3a^2b + 3ab^2 \pm b^3` },
          ],
        },
        {
          say: r`Let's check: two x minus five times two x plus five. Which formula is it? Right — the difference of squares. Here a is two x and b is five.`,
          board: [{ type: 'write', text: r`$(2x - 5)(2x + 5) = \ ?$`, color: RED }],
          check: {
            question: r`What is $(2x - 5)(2x + 5)$?`,
            choices: [r`$4x^2 - 25$`, r`$2x^2 - 25$`, r`$4x^2 - 20x - 25$`, r`$4x^2 + 25$`],
            answerIndex: 0,
            explanation: r`$(2x)^2 - 5^2 = 4x^2 - 25$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}
\begin{enumerate}
\item Figure out which formula is "hidden" in the expression.
\item Write down separately what $a$ and $b$ are (they can be numbers, letters or monomials).
\item Substitute into the formula; when squaring a monomial, the coefficient is squared too: $(3x)^2 = 9x^2$.
\end{enumerate}
\end{rule}
The formulas can also be read \textbf{from right to left} — that is factoring a polynomial:
\[ x^2 - 10x + 25 = x^2 - 2 \cdot x \cdot 5 + 5^2 = (x - 5)^2. \]
\begin{example}
$(3x - 2y)^2 = (3x)^2 - 2 \cdot 3x \cdot 2y + (2y)^2 = 9x^2 - 12xy + 4y^2$.
\end{example}`,
      steps: [
        {
          say: r`The secret to applying a formula correctly is to identify a and b clearly. The square of the difference three x minus two y: a is three x, b is two y. Write each one separately, then substitute into the formula. Careful: three x squared is nine x squared, not three x squared!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(3x - 2y)^2$: $\ a = 3x$, $\ b = 2y$`, color: BLUE },
            { type: 'formula', latex: r`= (3x)^2 - 2 \cdot 3x \cdot 2y + (2y)^2` },
            { type: 'formula', latex: r`= 9x^2 - 12xy + 4y^2` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The most important skill is reading a formula backwards. x squared minus ten x plus twenty-five. The first term is the square of x, the last is the square of five, and the ten x in the middle is two times x times five. So it's the square of the difference x minus five!`,
          board: [
            { type: 'write', text: 'Right to left — factoring', color: RED },
            { type: 'formula', latex: r`x^2 - 10x + 25 = x^2 - 2 \cdot x \cdot 5 + 5^2` },
            { type: 'formula', latex: r`= (x - 5)^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now you: factor x squared minus forty-nine. Forty-nine is the square of which number?`,
          board: [{ type: 'write', text: r`$x^2 - 49 = \ ?$`, color: RED }],
          check: {
            question: r`Factor $x^2 - 49$.`,
            choices: [
              r`$(x - 7)^2$`,
              r`$(x - 7)(x + 7)$`,
              r`$(x - 49)(x + 1)$`,
              r`$(x - 7)(x - 7)$`,
            ],
            answerIndex: 1,
            explanation: r`$49 = 7^2$, a difference of squares: $x^2 - 7^2 = (x - 7)(x + 7)$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Compute $101^2$ and $49 \cdot 51$.
\end{example}
\begin{solution}
$101^2 = (100 + 1)^2 = 10{,}000 + 200 + 1 = 10{,}201$; $\quad 49 \cdot 51 = (50 - 1)(50 + 1) = 2{,}500 - 1 = 2{,}499$.
\end{solution}
\begin{example}
Simplify: $(x + 4)^2 - (x - 4)^2$.
\end{example}
\begin{solution}
$(x^2 + 8x + 16) - (x^2 - 8x + 16) = 16x$.
\end{solution}
\begin{example}
Factor: $9a^2 - 12ab + 4b^2$ and $8x^3 - 1$.
\end{example}
\begin{solution}
$9a^2 - 12ab + 4b^2 = (3a)^2 - 2 \cdot 3a \cdot 2b + (2b)^2 = (3a - 2b)^2$.
$8x^3 - 1 = (2x)^3 - 1^3 = (2x - 1)(4x^2 + 2x + 1)$.
\end{solution}
\begin{example}[exam level]
$a + b = 7$, $ab = 10$. Find $a^2 + b^2$.
\end{example}
\begin{solution}
$(a + b)^2 = a^2 + 2ab + b^2$, so $a^2 + b^2 = (a + b)^2 - 2ab = 49 - 20 = 29$. (Check: $a = 2$, $b = 5$: $4 + 25 = 29$.)
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. First, the questions from the beginning of the lesson. One hundred one squared is the square of the sum a hundred plus one: ten thousand, plus two hundred, plus one — ten thousand two hundred one. Forty-nine times fifty-one is a difference of squares: two thousand five hundred minus one.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $101^2 = (100 + 1)^2 = 10{,}000 + 200 + 1$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= 10{,}201$`, color: GREEN },
            { type: 'write', text: r`$49 \cdot 51 = 50^2 - 1^2 = 2{,}499$`, color: GREEN },
          ],
        },
        {
          say: r`Now compute one mentally yourself: ninety-nine squared. That's a hundred minus one — the formula for the square of a difference.`,
          board: [{ type: 'write', text: r`$99^2 = (100 - 1)^2 = \ ?$`, color: RED }],
          check: {
            question: r`What is $99^2$?`,
            choices: [r`$9{,}801$`, r`$9{,}999$`, r`$9{,}901$`, r`$9{,}981$`],
            answerIndex: 0,
            explanation: r`$(100 - 1)^2 = 10{,}000 - 200 + 1 = 9{,}801$.`,
          },
        },
        {
          say: r`The second example is simplifying. From the square of the sum x plus four we subtract the square of the difference x minus four. Expand both squares and don't forget the minus in front of the second parentheses: the squares and the numbers cancel, leaving only sixteen x.`,
          board: [
            { type: 'write', text: r`2) $(x + 4)^2 - (x - 4)^2$`, color: BLUE },
            { type: 'write', text: r`$= (x^2 + 8x + 16) - (x^2 - 8x + 16)$` },
            {
              type: 'write',
              text: r`$= x^2 + 8x + 16 - x^2 + 8x - 16 = 16x$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The third is factoring. Nine a squared is the square of three a, four b squared is the square of two b, and twelve a b is two times three a times two b. So it's the square of a difference. Eight x cubed minus one is a difference of cubes, because eight x cubed is the cube of two x.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $9a^2 - 12ab + 4b^2 = (3a - 2b)^2$`, color: GREEN },
            { type: 'write', text: r`$8x^3 - 1 = (2x)^3 - 1^3$`, color: BLUE },
            { type: 'formula', latex: r`= (2x - 1)(4x^2 + 2x + 1)` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. a plus b equals seven, a b equals ten. Find a squared plus b squared. We can do it without finding a and b! From the square of a sum formula: a squared plus b squared equals the square of the sum minus two a b — forty-nine minus twenty, twenty-nine.`,
          board: [
            {
              type: 'write',
              text: r`4) $a + b = 7$, $\ ab = 10$, $\ a^2 + b^2 = ?$`,
              color: BLUE,
            },
            { type: 'formula', latex: r`a^2 + b^2 = (a + b)^2 - 2ab = 49 - 20 = 29` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now solve a similar problem yourself, but this time the difference is given: a minus b equals three, a b equals four. Which formula will you use?`,
          board: [
            { type: 'write', text: r`$a - b = 3$, $\ ab = 4$, $\ a^2 + b^2 = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $a^2 + b^2$ if $a - b = 3$, $ab = 4$?`,
            choices: ['$1$', '$9$', '$17$', '$13$'],
            answerIndex: 2,
            explanation: r`$(a - b)^2 = a^2 - 2ab + b^2$, so $a^2 + b^2 = 9 + 2 \cdot 4 = 17$ (for example, $a = 4$, $b = 1$).`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
$(a + b)^2 = a^2 + b^2$ is \emph{wrong}: the middle term $2ab$ is lost. Check with numbers: $(3 + 4)^2 = 49$, but $3^2 + 4^2 = 25$.
\end{remark}
\begin{remark}[mistake 2]
Forgetting the coefficient when squaring a monomial: $(2x)^2 = 2x^2$ is \emph{wrong}; the correct answer is $4x^2$. So $(2x + 1)^2 = 4x^2 + 4x + 1$.
\end{remark}
\begin{remark}[mistake 3]
$(a - b)^2 = a^2 - 2ab - b^2$ or $a^2 - b^2$ is \emph{wrong}: the last term $b^2$ always has a plus sign. Correct: $(x - 3)^2 = x^2 - 6x + 9$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The most famous one is writing the square of a sum as the sum of squares. Remember our drawing: the two rectangles got lost! It's easy to check with numbers: the square of the sum three plus four is forty-nine, but the sum of the squares is twenty-five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(a + b)^2 = a^2 + b^2$ ✗`, color: RED },
            { type: 'write', text: r`$(3 + 4)^2 = 49 \ne 9 + 16 = 25$`, color: RED },
            { type: 'write', text: r`$(a + b)^2 = a^2 + 2ab + b^2$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake: writing the square of two x as two x squared. The coefficient gets squared too: four x squared. The third mistake is writing the last term of the square of a difference with a minus. b squared always has a plus, because the square of minus b is also positive.`,
          board: [
            { type: 'write', text: r`$(2x)^2 = 2x^2$ ✗ $\quad (2x)^2 = 4x^2$ ✓`, color: RED },
            { type: 'write', text: r`$(a - b)^2 = a^2 - 2ab - b^2$ ✗`, color: RED },
            { type: 'write', text: r`$(a - b)^2 = a^2 - 2ab + b^2$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Let's test ourselves. Which expansion of the square of the difference x minus three is correct? Remember all three mistakes.`,
          board: [{ type: 'write', text: r`$(x - 3)^2 = \ ?$`, color: RED }],
          check: {
            question: r`Which expansion of $(x - 3)^2$ is correct?`,
            choices: [r`$x^2 - 9$`, r`$x^2 - 6x - 9$`, r`$x^2 + 9$`, r`$x^2 - 6x + 9$`],
            answerIndex: 3,
            explanation: r`$x^2 - 2 \cdot x \cdot 3 + 3^2 = x^2 - 6x + 9$: the middle term is there, and the last term is positive.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $(a \pm b)^2 = a^2 \pm 2ab + b^2$ — don't forget the middle term.
\item $a^2 - b^2 = (a - b)(a + b)$.
\item $a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)$, $\ (a \pm b)^3 = a^3 \pm 3a^2b + 3ab^2 \pm b^3$.
\item The formulas read both ways: expanding and factoring.
\item $a^2 + b^2 = (a + b)^2 - 2ab$ — often needed on exams.
\end{itemize}
\textbf{Next topics:} factoring polynomials, simplifying rational expressions, and in grade 8 — quadratic equations and completing the square: all of these rely on these formulas.`,
      steps: [
        {
          say: r`Let's sum up. In the square of a sum or a difference, the middle term is two a b — never forget it. The difference of squares equals the product of two brackets. The formulas work in both directions: for expanding and for factoring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`(a \pm b)^2 = a^2 \pm 2ab + b^2` },
            { type: 'formula', latex: r`a^2 - b^2 = (a - b)(a + b)` },
            { type: 'formula', latex: r`a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`You'll need these formulas every day in the years ahead: when simplifying rational expressions, when completing the square in a quadratic equation, and even in trigonometry. Learn them, and learn to check each one with a drawing or by multiplying. Good luck!`,
          board: [
            { type: 'write', text: 'Next: factoring, rational expressions' },
            { type: 'formula', latex: r`x^2 + 6x + 5 = (x + 3)^2 - 4` },
          ],
        },
      ],
    },
  ],
};
