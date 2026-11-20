import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 7. Concept lesson: factoring polynomials — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s2',
  conceptId: 'g7-factoring',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'Factoring Polynomials',
    objectives: [
      'Take out the greatest common factor completely',
      'Factor by grouping',
      'Read the special product formulas "from right to left"',
      'Write a trinomial x² + px + q as (x + m)(x + n)',
      'Combine methods and use them in calculations and in solving equations',
    ],
    prerequisites: [
      'The distributive property of multiplication',
      'Special product formulas',
      'Multiplying monomials and polynomials',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: expanding brackets and the formulas',
        goal: 'Review the distributive property and the special product formulas',
        keyPoints: ['a(b + c) = ab + ac', '(a − b)(a + b) = a² − b²', '(a ± b)² = a² ± 2ab + b²'],
        exampleIdeas: ['(x + 3)² = x² + 6x + 9'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why is a product convenient?',
        goal: 'Show that the product form is convenient in calculations and equations',
        keyPoints: ['Quickly compute 53² − 47²', 'x² − 5x = 0: if a product equals zero…'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Building an area from pieces',
        goal: 'The area of a rectangle: sum ↔ product',
        keyPoints: ['x² + 3x + 2x + 6 = (x + 2)(x + 3)', '6x² + 9x = 3x(2x + 3)'],
        exampleIdeas: ['The common factor 3x'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Definition and four methods',
        goal: 'The definition of factoring; the methods and why the trinomial rule works',
        keyPoints: [
          'Common factor',
          'Grouping',
          'Formulas',
          'x² + px + q = (x + m)(x + n), m + n = p, mn = q',
        ],
        exampleIdeas: ['x² + 7x + 12 = (x + 3)(x + 4)'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Which method should you choose?',
        goal: 'An algorithm for choosing a method; grouping',
        keyPoints: [
          'Common factor first',
          'Number of terms: 2 → difference of squares, 3 → perfect square or trinomial, 4 → grouping',
          'Check by expanding',
        ],
        exampleIdeas: ['2x³ − 3x² + 4x − 6 = (2x − 3)(x² + 2)', 'xy − 3y + 2x − 6'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Common factor → formulas → quick calculation → several methods → an equation',
        keyPoints: [
          '5a²b − 10ab²',
          '9x² − 49, 4x² − 12x + 9',
          '87² − 2 · 87 · 77 + 77², 53² − 47²',
          '2x³ − 18x',
          'x³ − 4x² − 9x + 36 = 0',
        ],
        exampleIdeas: [
          '5ab(a − 2b)',
          '(3x − 7)(3x + 7), (2x − 3)²',
          '100, 600',
          '2x(x − 3)(x + 3)',
          'x = 4; 3; −3',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Incomplete factoring, factoring a sum of squares, mixing up signs',
        keyPoints: [
          '6x² + 9x = 3(2x² + 3x) — not finished',
          'x² + 9 = (x + 3)(x − 3) ✗',
          'x² − x − 6 = (x + 3)(x − 2) ✗',
        ],
        exampleIdeas: ['x² − 2x − 15 = (x − 5)(x + 3)'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the methods together',
        keyPoints: [
          'Common factor first.',
          'Then a formula, the trinomial rule or grouping.',
          'Check by expanding the brackets.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The distributive property of multiplication: $a(b + c) = ab + ac$. The special product formulas:
\[ (a - b)(a + b) = a^2 - b^2, \qquad (a + b)^2 = a^2 + 2ab + b^2, \qquad (a - b)^2 = a^2 - 2ab + b^2. \]
For example, $3x(2x + 3) = 6x^2 + 9x$, $\ (x + 3)^2 = x^2 + 6x + 9$, $\ (x - 5)(x + 5) = x^2 - 25$.`,
      steps: [
        {
          say: r`Hello! Today we'll learn to factor polynomials. First, let's recall multiplication. Three x times two x plus three — we expand the brackets: six x squared plus nine x. That's the distributive property: the factor in front of the brackets multiplies each term.`,
          board: [
            { type: 'write', text: 'The distributive property', color: BLUE },
            { type: 'formula', latex: r`a(b + c) = ab + ac` },
            { type: 'formula', latex: r`3x(2x + 3) = 6x^2 + 9x` },
          ],
        },
        {
          say: r`And the three special product formulas. A difference times a sum is a difference of squares. The square of a sum is a squared plus two a b plus b squared. The square of a difference is the same, but with a minus on the middle term. Today we'll learn to read these formulas from right to left.`,
          board: [
            { type: 'formula', latex: r`(a - b)(a + b) = a^2 - b^2` },
            { type: 'formula', latex: r`(a \pm b)^2 = a^2 \pm 2ab + b^2` },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Let's check. What is the square of x plus three? Don't forget the middle term.`,
          board: [{ type: 'formula', latex: r`(x + 3)^2 = \ ?` }],
          check: {
            question: r`The polynomial equal to $(x + 3)^2$:`,
            choices: [r`$x^2 + 9$`, r`$x^2 + 6x + 9$`, r`$x^2 + 3x + 9$`, r`$x^2 + 6x + 6$`],
            answerIndex: 1,
            explanation: r`$(x + 3)^2 = x^2 + 2 \cdot x \cdot 3 + 3^2 = x^2 + 6x + 9$. $x^2 + 9$ forgets the middle term $2ab$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Compute without a calculator: $53^2 - 47^2$.
\end{example}
Computing the squares takes a while: $2809 - 2209 = 600$. But if we write the expression as a product: $53^2 - 47^2 = (53 - 47)(53 + 47) = 6 \cdot 100 = 600$ — mentally!
\begin{example}
Solve the equation $x^2 - 5x = 0$.
\end{example}
As a product: $x(x - 5) = 0$. A product equals zero, so one of the factors equals zero: $x = 0$ or $x = 5$.`,
      steps: [
        {
          say: r`Why turn a sum into a product? Two examples. Subtract the square of forty-seven from the square of fifty-three — without a calculator. Computing the squares takes a while. But if we read the formula backwards: the difference times the sum — six times one hundred, six hundred. Mentally!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$53^2 - 47^2 = 2809 - 2209 = 600$ — slow`,
              color: GRAY,
            },
            { type: 'formula', latex: r`53^2 - 47^2 = (53 - 47)(53 + 47) = 6 \cdot 100 = 600` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second is an equation: x squared minus five x equals zero. We don't know how to solve these yet. But if we take x outside the brackets: x times x minus five equals zero. If a product of two numbers is zero, one of them is zero. So x equals zero or five. The product form is a powerful tool. Let's learn how to get it.`,
          board: [
            { type: 'formula', latex: r`x^2 - 5x = 0 \;\Rightarrow\; x(x - 5) = 0` },
            { type: 'write', text: r`$x = 0$ or $x = 5$`, color: GREEN },
            { type: 'write', text: 'Sum → product: how?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`The sides of a rectangle are $x + 3$ and $x + 2$. Let's split it into four parts: a square $x^2$, rectangles $3x$ and $2x$, and a small rectangle $6$. We write the area in two ways:
\[ (x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6. \]
From left to right is expanding the brackets; from right to left is \textbf{factoring}: putting the whole rectangle together from its pieces. In the same way, both terms of $6x^2 + 9x$ contain $3x$: $6x^2 + 9x = 3x \cdot 2x + 3x \cdot 3 = 3x(2x + 3)$.`,
      steps: [
        {
          say: r`Let's work it out with a picture. The width of the rectangle is x plus three, the height is x plus two. We split it into four parts: the big square is x squared, the right part is three x, the bottom part is two x, and the small piece in the corner is six. The whole area is the sum of the pieces: x squared plus five x plus six.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [3, -4],
                [3, 3],
                [-5, 3],
              ],
            },
            { type: 'line', from: [0, -4], to: [0, 3], color: GRAY },
            { type: 'line', from: [-5, -2], to: [3, -2], color: GRAY },
            { type: 'point', at: [-2.5, 0.5], label: 'x²' },
            { type: 'point', at: [1.5, 0.5], label: '3x' },
            { type: 'point', at: [-2.5, -3], label: '2x' },
            { type: 'point', at: [1.5, -3], label: '6' },
            { type: 'point', at: [-2.5, 3.6], label: 'x' },
            { type: 'point', at: [1.5, 3.6], label: '3' },
            { type: 'point', at: [-5.8, 0.5], label: 'x' },
            { type: 'point', at: [-5.8, -3], label: '2' },
            { type: 'formula', latex: r`(x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6` },
          ],
        },
        {
          say: r`Now let's read it backwards: we're given x squared plus five x plus six — we put the pieces together into a rectangle and find its sides. That's exactly what factoring is. In the simplest case, all the terms have a common factor: six x squared and nine x both contain three x. Let's take it out — what's left in the brackets is two x plus three.`,
          board: [
            {
              type: 'write',
              text: 'Sum → product: factoring',
              color: BLUE,
            },
            { type: 'formula', latex: r`6x^2 + 9x = 3x \cdot 2x + 3x \cdot 3 = 3x(2x + 3)` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now check it yourself. Which of the answers is identically equal to six x squared plus nine x? You can check by expanding the brackets.`,
          board: [{ type: 'formula', latex: r`6x^2 + 9x = \ ?` }],
          check: {
            question: r`Which product equals $6x^2 + 9x$?`,
            choices: [r`$3x(2x + 3)$`, r`$3x(2x + 9)$`, r`$3(2x + 3)$`, r`$x(6x + 3)$`],
            answerIndex: 0,
            explanation: r`$3x(2x + 3) = 6x^2 + 9x$ ✓. The others give $6x^2 + 27x$, $\ 6x + 9$, $\ 6x^2 + 3x$ — expand the brackets and you'll see they are not equal.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
To \textbf{factor a polynomial} means to write it as a product of two or more polynomials (monomials).
\end{definition}
\textbf{The main methods.}
\begin{enumerate}
\item \emph{Taking out a common factor} (the distributive property from right to left): $ab + ac = a(b + c)$.
\item \emph{Grouping}: $ax + ay + bx + by = a(x + y) + b(x + y) = (x + y)(a + b)$.
\item \emph{Formulas}: $a^2 - b^2 = (a - b)(a + b)$, $\ a^2 \pm 2ab + b^2 = (a \pm b)^2$.
\item \emph{A quadratic trinomial}: $x^2 + px + q = (x + m)(x + n)$, where $m + n = p$, $\ mn = q$.
\end{enumerate}
\textbf{Why method 4 works.} Expand the brackets: $(x + m)(x + n) = x^2 + nx + mx + mn = x^2 + (m + n)x + mn$. So if we can find two numbers whose product is $q$ and whose sum is $p$, the trinomial factors. For example, $x^2 + 7x + 12$: $3 \cdot 4 = 12$, $3 + 4 = 7$, so $x^2 + 7x + 12 = (x + 3)(x + 4)$.`,
      steps: [
        {
          say: r`The definition: to factor a polynomial means to write it as a product of several polynomials. There are four main methods for this. The first is taking out a common factor: it's the distributive property read from right to left. The second is grouping: we split the terms into pairs, take a common factor out of each pair, and get identical brackets.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Methods of factoring', color: BLUE },
            { type: 'write', text: r`1) $ab + ac = a(b + c)$` },
            { type: 'write', text: r`2) $ax + ay + bx + by = (x + y)(a + b)$` },
          ],
        },
        {
          say: r`The third is the special product formulas in reverse: a difference of squares is a difference times a sum; a perfect square is the square of a sum or a difference. The fourth is a quadratic trinomial. We write x squared plus p x plus q as x plus m times x plus n, where m plus n equals p and m times n equals q.`,
          board: [
            {
              type: 'write',
              text: r`3) $a^2 - b^2 = (a - b)(a + b)$, $\ a^2 \pm 2ab + b^2 = (a \pm b)^2$`,
            },
            {
              type: 'formula',
              latex: r`4)\ \ x^2 + px + q = (x + m)(x + n), \quad m + n = p,\ \ mn = q`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Why is the fourth rule true? Let's expand the brackets: x squared, n x, m x and m n. Combine the two middle terms — m plus n, times x. So the coefficient of x is the sum of the numbers, and the constant term is their product. For example, x squared plus seven x plus twelve: the product is twelve, the sum is seven — that's three and four.`,
          board: [
            { type: 'formula', latex: r`(x + m)(x + n) = x^2 + (m + n)x + mn` },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$x^2 + 7x + 12$: $\ 3 \cdot 4 = 12$, $\ 3 + 4 = 7$` },
          ],
        },
        {
          say: r`Let's check. What product equals x squared plus seven x plus twelve? There are many pairs with product twelve — choose the one whose sum is seven.`,
          board: [{ type: 'formula', latex: r`x^2 + 7x + 12 = \ ?` }],
          check: {
            question: r`Factor $x^2 + 7x + 12$:`,
            choices: [
              r`$(x + 2)(x + 6)$`,
              r`$(x + 1)(x + 12)$`,
              r`$(x + 3)(x + 4)$`,
              r`$(x - 3)(x - 4)$`,
            ],
            answerIndex: 2,
            explanation: r`$3 \cdot 4 = 12$ and $3 + 4 = 7$: $(x + 3)(x + 4)$. The others: $x^2 + 8x + 12$, $\ x^2 + 13x + 12$, $\ x^2 - 7x + 12$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[choosing a method]
\begin{enumerate}
\item Always take out the common factor first.
\item Count the terms in the brackets: $2$ — a difference of squares; $3$ — a perfect square or a trinomial; $4$ — grouping.
\item Check whether each factor you get can be factored further.
\item Check the answer by expanding the brackets.
\end{enumerate}
\end{rule}
An example of grouping: $2x^3 - 3x^2 + 4x - 6 = x^2(2x - 3) + 2(2x - 3) = (2x - 3)(x^2 + 2)$.`,
      steps: [
        {
          say: r`Now let's learn to choose which method to use. The first step is always the same: is there a common factor? Then we count the terms in the brackets. Two terms — look for a difference of squares. Three — a perfect square or a trinomial. Four — grouping. At the end, we check by expanding the brackets.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Common factor', color: RED },
            {
              type: 'write',
              text: r`2) Terms: $2$ → $a^2 - b^2$; $\ 3$ → $(a \pm b)^2$ or trinomial`,
            },
            { type: 'write', text: r`$\quad 4$ → grouping` },
            { type: 'write', text: '3) Factor further?  4) Check', color: GREEN },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Let's look at grouping with an example. Two x cubed minus three x squared plus four x minus six — four terms, no common factor. From the first two terms we take out x squared: x squared times two x minus three. From the next two — a two: two times two x minus three. The brackets are identical — now we take that bracket itself out as the common factor.`,
          board: [
            { type: 'formula', latex: r`2x^3 - 3x^2 + 4x - 6` },
            { type: 'formula', latex: r`= x^2(2x - 3) + 2(2x - 3)` },
            { type: 'formula', latex: r`= (2x - 3)(x^2 + 2)` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you group: x y minus three y plus two x minus six. From the first pair take out y, from the second a two.`,
          board: [{ type: 'formula', latex: r`xy - 3y + 2x - 6 = \ ?` }],
          check: {
            question: r`Factor $xy - 3y + 2x - 6$:`,
            choices: [
              r`$(x + 3)(y - 2)$`,
              r`$(x - 3)(y + 2)$`,
              r`$(x - 3)(y - 2)$`,
              r`$(x + 2)(y - 3)$`,
            ],
            answerIndex: 1,
            explanation: r`$y(x - 3) + 2(x - 3) = (x - 3)(y + 2)$. Check: $(x - 3)(y + 2) = xy + 2x - 3y - 6$ ✓.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Factor $5a^2b - 10ab^2$.
\end{example}
\begin{solution}
The common factor: from the numbers, $\text{GCD}(5, 10) = 5$; from the letters, the smallest powers of $a$ and $b$: $\ 5ab(a - 2b)$.
\end{solution}
\begin{example}
Factor $9x^2 - 49$ and $4x^2 - 12x + 9$.
\end{example}
\begin{solution}
$9x^2 - 49 = (3x)^2 - 7^2 = (3x - 7)(3x + 7)$. $\ 4x^2 - 12x + 9 = (2x)^2 - 2 \cdot 2x \cdot 3 + 3^2 = (2x - 3)^2$.
\end{solution}
\begin{example}
Compute: $87^2 - 2 \cdot 87 \cdot 77 + 77^2$ and $53^2 - 47^2$.
\end{example}
\begin{solution}
$(87 - 77)^2 = 10^2 = 100$; $\ (53 - 47)(53 + 47) = 6 \cdot 100 = 600$.
\end{solution}
\begin{example}
Factor $2x^3 - 18x$.
\end{example}
\begin{solution}
$2x(x^2 - 9) = 2x(x - 3)(x + 3)$ — first the common factor, then a formula.
\end{solution}
\begin{example}[exam level]
Solve the equation $x^3 - 4x^2 - 9x + 36 = 0$.
\end{example}
\begin{solution}
Grouping: $x^2(x - 4) - 9(x - 4) = (x - 4)(x^2 - 9) = (x - 4)(x - 3)(x + 3) = 0$. The roots are $x = 4$, $x = 3$, $x = -3$; their sum is $4$.
\end{solution}`,
      steps: [
        {
          say: r`A ladder of examples. The first: five a squared b minus ten a b squared. We find the common factor in parts: from the numbers, the GCD of five and ten, five; from the letters, the smallest powers, a and b. We take out five a b: what's left in the brackets is a minus two b.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) Numbers: GCD $= 5$; letters: $a$, $b$`, color: BLUE },
            { type: 'formula', latex: r`5a^2b - 10ab^2 = 5ab(a - 2b)` },
          ],
        },
        {
          say: r`The second: formulas. Nine x squared is the square of three x, forty-nine is the square of seven: a difference of squares, three x minus seven times three x plus seven. Four x squared minus twelve x plus nine: the outer terms are the squares of two x and three, and the middle one is two times two x times three, twelve x. So it's a perfect square: the square of the difference two x minus three.`,
          board: [
            { type: 'formula', latex: r`2)\ \ 9x^2 - 49 = (3x - 7)(3x + 7)` },
            { type: 'formula', latex: r`4x^2 - 12x + 9 = (2x - 3)^2` },
            { type: 'write', text: r`Check: $2 \cdot 2x \cdot 3 = 12x$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third: quick calculation. Eighty-seven squared minus two times eighty-seven times seventy-seven plus seventy-seven squared is a perfect square: ten squared, one hundred. Now you: fifty-three squared minus forty-seven squared — use the formula.`,
          board: [
            {
              type: 'formula',
              latex: r`3)\ \ 87^2 - 2 \cdot 87 \cdot 77 + 77^2 = (87 - 77)^2 = 100`,
            },
            { type: 'formula', latex: r`53^2 - 47^2 = \ ?` },
          ],
          check: {
            question: r`What is $53^2 - 47^2$?`,
            choices: ['$36$', '$600$', '$6$', '$100$'],
            answerIndex: 1,
            explanation: r`$(53 - 47)(53 + 47) = 6 \cdot 100 = 600$. ($36 = (53 - 47)^2$ mixes up $a^2 - b^2$ and $(a - b)^2$.)`,
          },
        },
        {
          say: r`The fourth: we use two methods in a row. Two x cubed minus eighteen x. First the common factor, two x: in the brackets, x squared minus nine. Don't stop! The brackets contain a difference of squares — factor it too: x minus three times x plus three.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`4)\ \ 2x^3 - 18x = 2x(x^2 - 9) = 2x(x - 3)(x + 3)` },
            { type: 'write', text: 'Factor completely!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`And an exam-level problem: x cubed minus four x squared minus nine x plus thirty-six equals zero. Four terms — we group. From the first pair we take out x squared, from the second negative nine: the bracket x minus four appears twice. Then a difference of squares. The product equals zero — set each factor equal to zero and find the sum of the roots.`,
          board: [
            { type: 'formula', latex: r`5)\ \ x^3 - 4x^2 - 9x + 36 = 0` },
            { type: 'formula', latex: r`x^2(x - 4) - 9(x - 4) = (x - 4)(x - 3)(x + 3) = 0` },
          ],
          check: {
            question: r`The sum of the roots of $x^3 - 4x^2 - 9x + 36 = 0$:`,
            choices: ['$4$', '$10$', '$-4$', '$0$'],
            answerIndex: 0,
            explanation: r`The roots are $4$, $3$, $-3$; the sum is $4 + 3 - 3 = 4$. ($10 = 4 + 3 + 3$ loses the negative root.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Not taking out the whole common factor: "$6x^2 + 9x = 3(2x^2 + 3x)$" — the equality is true, but the brackets still contain the common factor $x$. Completely: $3x(2x + 3)$.
\end{remark}
\begin{remark}[mistake 2]
Factoring a \emph{sum} of squares: "$x^2 + 9 = (x + 3)(x - 3)$" is \emph{wrong}: the right side is $x^2 - 9$. The polynomial $x^2 + 9$ cannot be factored (over the real numbers).
\end{remark}
\begin{remark}[mistake 3]
Mixing up signs: "$x^2 - x - 6 = (x + 3)(x - 2)$" is \emph{wrong}: expanding gives $x^2 + x - 6$. The numbers with product $-6$ and sum $-1$ are $-3$ and $2$, that is, $(x - 3)(x + 2)$. Always check by expanding the brackets.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is not taking out the whole common factor. If we take only a three out of six x squared plus nine x, the equality is true, but the job isn't done: the brackets still have a common x. The second mistake is factoring a sum of squares. x squared plus nine is not x plus three times x minus three: that product gives x squared minus nine!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$6x^2 + 9x = 3(2x^2 + 3x)$ — not finished`, color: RED },
            { type: 'write', text: r`Completely: $3x(2x + 3)$`, color: GREEN },
            { type: 'write', text: r`$x^2 + 9 = (x + 3)(x - 3)$ ✗`, color: RED },
            { type: 'underline', color: RED },
            {
              type: 'write',
              text: r`$a^2 - b^2$ factors, $\ a^2 + b^2$ does not`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The third mistake is mixing up signs in a trinomial. x squared minus x minus six. The numbers with product negative six and sum negative one are negative three and two. Not three and negative two: their sum is positive one! A simple cure is checking by expanding the brackets — it takes less than a minute.`,
          board: [
            { type: 'write', text: r`$x^2 - x - 6 = (x + 3)(x - 2)$ ✗`, color: RED },
            { type: 'write', text: r`$mn = -6$, $\ m + n = -1$: $\ -3$ and $2$` },
            { type: 'formula', latex: r`x^2 - x - 6 = (x - 3)(x + 2)` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. What product equals x squared minus two x minus fifteen? Watch the signs!`,
          board: [{ type: 'formula', latex: r`x^2 - 2x - 15 = \ ?` }],
          check: {
            question: r`Factor $x^2 - 2x - 15$:`,
            choices: [
              r`$(x + 5)(x - 3)$`,
              r`$(x - 5)(x + 3)$`,
              r`$(x - 5)(x - 3)$`,
              r`$(x - 15)(x + 1)$`,
            ],
            answerIndex: 1,
            explanation: r`$(-5) \cdot 3 = -15$, $\ -5 + 3 = -2$: $(x - 5)(x + 3)$. The others: $x^2 + 2x - 15$, $\ x^2 - 8x + 15$, $\ x^2 - 14x - 15$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Factoring means writing a polynomial as a product.
\item Common factor first; then, by the number of terms: a formula, the trinomial rule ($m + n = p$, $mn = q$) or grouping.
\item Factor each factor completely and check by expanding the brackets.
\item Uses: quick calculation, equations of the form $ab = 0$, simplifying fractions.
\end{itemize}
\textbf{Next topics:} simplifying algebraic fractions, quadratic equations.`,
      steps: [
        {
          say: r`Let's sum up. Factoring means writing a polynomial as a product. Always take out the common factor first. Then count the terms: two terms — a difference of squares, three — a perfect square or a trinomial, four — grouping. Factor completely and check.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: '1) Common factor', color: RED },
            {
              type: 'formula',
              latex: r`a^2 - b^2 = (a - b)(a + b), \quad a^2 \pm 2ab + b^2 = (a \pm b)^2`,
            },
            { type: 'formula', latex: r`x^2 + px + q = (x + m)(x + n)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`In eighth grade you'll need this skill every day — when simplifying algebraic fractions and in quadratic equations. If a product equals zero, then one of the factors equals zero — remember this idea. Good luck!`,
          board: [
            { type: 'write', text: 'Next: simplifying fractions, quadratic equations' },
            { type: 'write', text: r`$ab = 0 \Rightarrow a = 0$ or $b = 0$`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
