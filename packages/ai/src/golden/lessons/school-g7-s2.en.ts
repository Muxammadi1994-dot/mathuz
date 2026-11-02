import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 7. Monomials and polynomials, special products, factorising — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s2',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'Monomials and polynomials: special products and factorising',
    objectives: [
      'Write a monomial in standard form and find its coefficient and degree',
      'Add, subtract and multiply polynomials',
      'Prove the special product identities and use them for mental arithmetic',
      'Factorise a polynomial using four methods',
      'Solve problems on finding the value of an expression (given a + b and ab)',
    ],
    prerequisites: [
      'Powers with natural exponents and their properties',
      'The distributive law',
      'Collecting like terms',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: the laws of indices',
        goal: 'Refresh the rules for multiplying powers and raising a power to a power',
        keyPoints: ['aᵐ · aⁿ = aᵐ⁺ⁿ', '(aᵐ)ⁿ = aᵐⁿ', '(ab)ⁿ = aⁿbⁿ'],
        exampleIdeas: ['x³ · x⁴ = x⁷', '(2x³)² = 4x⁶'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this? Calculating without a calculator',
        goal: 'Create a need for the identities through mental arithmetic and an area problem',
        keyPoints: [
          'Working out 51² and 57 · 43 in a few seconds',
          'The area of a square with side a + b',
        ],
        exampleIdeas: ['51² = 2601', '57 · 43 = 2451'],
      },
      {
        id: 'monomials',
        kind: 'define',
        title: 'Monomials and polynomials',
        goal: 'The ideas of a monomial, standard form, coefficient, degree, polynomial and like terms',
        keyPoints: [
          'A monomial is a product of numbers and powers of variables',
          'Coefficient — the number factor; degree — the sum of the exponents',
          'A polynomial is a sum of monomials',
        ],
        exampleIdeas: ['−3x²y: coefficient −3, degree 3', '2a · (−5ab²) = −10a²b²'],
      },
      {
        id: 'operations',
        kind: 'method',
        title: 'Operations with polynomials',
        goal: 'Adding and subtracting polynomials and multiplying a polynomial by a polynomial',
        keyPoints: [
          'Expand the brackets and collect like terms',
          'When multiplying, multiply every term by every term',
        ],
        exampleIdeas: ['(3x² − 2x + 5) − (x² − 4x + 1)', '(x + 2)(x − 5)', '(2x − 3)(x + 4)'],
      },
      {
        id: 'special-products',
        kind: 'theorem',
        title: 'Special product identities',
        goal: 'Derive the identities from a picture of a square and by multiplying, and use them for mental arithmetic',
        keyPoints: [
          '(a + b)² = a² + 2ab + b²',
          '(a − b)² = a² − 2ab + b²',
          '(a − b)(a + b) = a² − b²',
        ],
        exampleIdeas: ['51² = 2601', '57 · 43 = 2451', '99² = 9801'],
      },
      {
        id: 'factoring',
        kind: 'method',
        title: 'Methods of factorising',
        goal: 'Four methods: common factor, grouping, identities, quadratic trinomial',
        keyPoints: [
          'Taking out a common factor',
          'Grouping',
          'Using the special product identities in reverse',
          'x² + px + q = (x + m)(x + n), m + n = p, mn = q',
        ],
        exampleIdeas: ['6x² + 9x = 3x(2x + 3)', 'ax + ay + bx + by', 'x² − 25', 'x² + 5x + 6'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: perfect square → difference of squares → grouping → trinomial → value of an expression',
        keyPoints: [
          '4a² − 12a + 9',
          '9x² − 16y²',
          '2x³ − x² + 4x − 2',
          'x² − x − 6',
          'a + b = 5, ab = 6 ⇒ a² + b²; 53² − 47²',
        ],
        exampleIdeas: [
          '(2a − 3)²',
          '(3x − 4y)(3x + 4y)',
          '(2x − 1)(x² + 2)',
          '(x − 3)(x + 2)',
          '13; 600',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Writing (a + b)² = a² + b²',
          'Writing (3x)² = 3x²',
          'Not taking out the whole common factor',
        ],
        exampleIdeas: [
          '(3 + 4)² = 49 ≠ 25',
          '(3x)² = 9x²',
          '6x² + 9x = 3(2x² + 3x) — not finished',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together and link them to the next topics',
        keyPoints: [
          'To multiply polynomials, multiply every term by every term and collect like terms.',
          'The special product identities (a ± b)² = a² ± 2ab + b² and (a − b)(a + b) = a² − b² help you expand brackets quickly and do mental arithmetic.',
          'Factorising is done by taking out a common factor, grouping, using identities and splitting a trinomial; it is needed for simplifying fractions and solving equations.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{property}[laws of indices]
For any $a$, $b$ and natural numbers $m$, $n$:
\[ a^m \cdot a^n = a^{m + n}, \qquad (a^m)^n = a^{mn}, \qquad (ab)^n = a^n b^n. \]
\end{property}
\begin{example}
$x^3 \cdot x^4 = x^7$, \quad $(x^2)^3 = x^6$, \quad $(2x^3)^2 = 2^2 \cdot (x^3)^2 = 4x^6$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we'll meet the "working tools" of algebra — monomials and polynomials. First let's recall the laws of indices. When we multiply powers with the same base, we add the exponents: $x^3 \cdot x^4 = x^7$.`,
          board: [
            { type: 'write', text: 'Laws of indices', color: BLUE },
            { type: 'formula', latex: r`a^m \cdot a^n = a^{m+n}` },
            { type: 'write', text: r`$x^3 \cdot x^4 = x^7$` },
          ],
        },
        {
          say: r`When we raise a power to a power, we multiply the exponents. And when we raise a product to a power, every factor is raised to that power — the number as well as the letter.`,
          board: [
            { type: 'formula', latex: r`(a^m)^n = a^{mn}, \quad (ab)^n = a^n b^n` },
            { type: 'write', text: '$(x^2)^3 = x^6$' },
          ],
        },
        {
          say: r`Let's check: what is $(2x^3)^2$? Don't forget to square both factors.`,
          board: [],
          check: {
            question: r`Simplify $(2x^3)^2$.`,
            choices: ['$4x^6$', '$2x^6$', '$4x^5$', '$2x^9$'],
            answerIndex: 0,
            explanation: r`$(2x^3)^2 = 2^2 \cdot (x^3)^2 = 4x^6$: the number is squared and the exponents are multiplied.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Work these out without a calculator: $51^2$ and $57 \cdot 43$. Using long multiplication takes a few minutes. But with the identities we learn today, the answer takes just a few seconds:
\[ 51^2 = 2601, \qquad 57 \cdot 43 = 2451. \]
And how can we write the area of a square with side $a + b$ in terms of $a$ and $b$? All of these questions come down to operations with polynomials.`,
      steps: [
        {
          say: r`A little contest: work out $51^2$ and $57 \cdot 43$ without a calculator. Long multiplication takes quite a while, doesn't it? By the end of the lesson you'll do these in your head in a few seconds.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Without a calculator:', color: BLUE },
            { type: 'write', text: r`$51^2 = ?$, $\quad 57 \cdot 43 = ?$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`One more question: what is the area of a square with side $a + b$? Is it $a^2 + b^2$? What do you think? We'll see the answer in a picture very soon.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [3, 3],
                [-3, 3],
              ],
            },
            { type: 'write', text: 'Side $a + b$: $A = ?$' },
          ],
        },
      ],
    },
    /* 3. monomials */
    {
      materialLatex: r`\begin{definition}
A product of numbers, variables and their natural powers is called a \textbf{monomial}: $-3x^2y$, $5a$, $7$.
\end{definition}
When a monomial is written in \emph{standard form}, it has a single number factor — the \textbf{coefficient} — written first, and each variable appears only once. The sum of the exponents of the variables is called the \textbf{degree} of the monomial.
\begin{example}
$-3x^2y$: coefficient $-3$, degree $2 + 1 = 3$. \quad $2a \cdot (-5ab^2) = -10a^2b^2$.
\end{example}
\begin{definition}
A sum of monomials is called a \textbf{polynomial}: $4x^2 - 3x + 1$. Terms with the same letter part are called \textbf{like terms}: $5x^2 + 2x^2 = 7x^2$.
\end{definition}`,
      steps: [
        {
          say: r`A monomial is a product of numbers and powers of letters, for example $-3x^2y$. The number in it is the coefficient, here minus three. The degree is the sum of the exponents of the letters: 2 on $x$ and 1 on $y$, so 3 altogether.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Monomial: $-3x^2y$', color: BLUE },
            { type: 'write', text: 'coefficient: $-3$' },
            { type: 'write', text: 'degree: $2 + 1 = 3$' },
          ],
        },
        {
          say: r`When we multiply monomials, we multiply the coefficients and add the exponents of the same letters. $2a$ times $-5ab^2$ gives $-10a^2b^2$. And a sum of monomials is called a polynomial, for example $4x^2 - 3x + 1$.`,
          board: [
            { type: 'write', text: r`$2a \cdot (-5ab^2) = -10a^2b^2$` },
            { type: 'write', text: 'Polynomial: $4x^2 - 3x + 1$', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Try it: what is the degree of the monomial $4x^3y^2$? Remember that the coefficient doesn't count towards the degree.`,
          board: [],
          check: {
            question: r`What is the degree of the monomial $4x^3y^2$?`,
            choices: ['$5$', '$6$', '$3$', '$9$'],
            answerIndex: 0,
            explanation: r`The degree is the sum of the exponents of the variables: $3 + 2 = 5$. The coefficient $4$ is not counted.`,
          },
        },
      ],
    },
    /* 4. operations */
    {
      materialLatex: r`\begin{rule}[adding and subtracting]
Expand the brackets (if there is a minus in front, the signs inside change) and collect like terms:
\[ (3x^2 - 2x + 5) - (x^2 - 4x + 1) = 3x^2 - 2x + 5 - x^2 + 4x - 1 = 2x^2 + 2x + 4. \]
\end{rule}
\begin{rule}[multiplying]
To multiply a polynomial by a polynomial, multiply \textbf{every} term of the first by \textbf{every} term of the second and add the results:
\[ (x + 2)(x - 5) = x^2 - 5x + 2x - 10 = x^2 - 3x - 10. \]
\end{rule}
\begin{example}
$(2x - 3)(x + 4) = 2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12$.
\end{example}`,
      steps: [
        {
          say: r`Subtracting polynomials: there's a minus in front of the second bracket, so all the signs inside it change. Then we group like terms: the $x^2$ terms, the $x$ terms and the numbers separately.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$(3x^2 - 2x + 5) - (x^2 - 4x + 1)$', color: BLUE },
            { type: 'write', text: '$= 3x^2 - 2x + 5 - x^2 + 4x - 1$' },
            { type: 'write', text: '$= 2x^2 + 2x + 4$', color: GREEN },
          ],
        },
        {
          say: r`Multiplying: we multiply every term of the first bracket by every term of the second. $x$ times $x$ is $x^2$, $x$ times minus five is $-5x$, two times $x$ is $2x$, two times minus five is $-10$. Four products altogether, and then we collect like terms.`,
          board: [
            { type: 'write', text: '$(x + 2)(x - 5) = x^2 - 5x + 2x - 10$' },
            { type: 'write', text: '$= x^2 - 3x - 10$', color: GREEN },
            { type: 'write', text: '$(2x - 3)(x + 4) = 2x^2 + 8x - 3x - 12$' },
            { type: 'write', text: '$= 2x^2 + 5x - 12$', color: GREEN },
          ],
        },
        {
          say: r`Now your turn: multiply out $(x + 3)(x - 4)$. Write down the four products and add the like terms.`,
          board: [],
          check: {
            question: r`Write the product $(x + 3)(x - 4)$ as a polynomial.`,
            choices: ['$x^2 - x - 12$', '$x^2 - 12$', '$x^2 + x - 12$', '$x^2 - 7x - 12$'],
            answerIndex: 0,
            explanation: r`$x^2 - 4x + 3x - 12 = x^2 - x - 12$. Forgetting the middle terms and writing $x^2 - 12$ is a common mistake.`,
          },
        },
      ],
    },
    /* 5. special products */
    {
      materialLatex: r`\begin{theorem}[special product identities]
\[ (a + b)^2 = a^2 + 2ab + b^2, \qquad (a - b)^2 = a^2 - 2ab + b^2, \qquad (a - b)(a + b) = a^2 - b^2. \]
\end{theorem}
\begin{proof}
By the rule for multiplying polynomials:
\[ (a + b)^2 = (a + b)(a + b) = a^2 + ab + ab + b^2 = a^2 + 2ab + b^2, \]
\[ (a - b)(a + b) = a^2 + ab - ab - b^2 = a^2 - b^2. \]
The identity for $(a - b)^2$ comes from the first one by replacing $b$ with $-b$.
\end{proof}
\begin{remark}
The geometric meaning: a square with side $a + b$ splits into two squares ($a^2$ and $b^2$) and two rectangles ($ab$ and $ab$).
\end{remark}
\begin{example}
$51^2 = (50 + 1)^2 = 2500 + 100 + 1 = 2601$; \quad $57 \cdot 43 = (50 + 7)(50 - 7) = 2500 - 49 = 2451$; \quad $99^2 = (100 - 1)^2 = 10\,000 - 200 + 1 = 9801$.
\end{example}`,
      steps: [
        {
          say: r`Let's go back to the square from the start of the lesson. I'll split its side into pieces $a$ and $b$ and draw two lines. Look: the square is now in four parts — a big square $a^2$, a small square $b^2$ and two identical rectangles $ab$.`,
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
            { type: 'point', at: [-2, -2], label: 'a²' },
            { type: 'point', at: [2.5, 2.5], label: 'b²' },
            { type: 'point', at: [2.5, -2], label: 'ab' },
            { type: 'point', at: [-2, 2.5], label: 'ab' },
            { type: 'write', text: '$A = a^2 + ab + ab + b^2$' },
          ],
        },
        {
          say: r`So the area isn't $a^2 + b^2$ — there are two $ab$'s as well! The algebraic proof gives the same thing: multiplying out $(a + b)(a + b)$ gives $a^2 + 2ab + b^2$. In the same way $(a - b)^2 = a^2 - 2ab + b^2$. Let's put these identities in a box.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Special product identities', color: BLUE },
            { type: 'formula', latex: '(a + b)^2 = a^2 + 2ab + b^2' },
            { type: 'formula', latex: '(a - b)^2 = a^2 - 2ab + b^2' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The third identity is the difference of two squares. When we multiply out $(a - b)(a + b)$, the middle terms $ab$ and $-ab$ cancel and we're left with $a^2 - b^2$. Now some mental arithmetic: $51^2 = 2601$, $57 \cdot 43 = 2451$, $99^2 = 9801$!`,
          board: [
            { type: 'formula', latex: '(a - b)(a + b) = a^2 - b^2' },
            { type: 'box', color: RED },
            { type: 'write', text: '$51^2 = 2500 + 100 + 1 = 2601$', color: GREEN },
            { type: 'write', text: r`$57 \cdot 43 = 50^2 - 7^2 = 2451$`, color: GREEN },
            { type: 'write', text: r`$99^2 = 10\,000 - 200 + 1 = 9801$`, color: GREEN },
          ],
        },
        {
          say: r`Now you can be a magician too. Work out $49 \cdot 51$ in your head. Hint: how close are both numbers to 50?`,
          board: [],
          check: {
            question: r`Work out $49 \cdot 51$.`,
            choices: ['$2499$', '$2501$', '$2400$', '$2599$'],
            answerIndex: 0,
            explanation: r`$49 \cdot 51 = (50 - 1)(50 + 1) = 2500 - 1 = 2499$.`,
          },
        },
      ],
    },
    /* 6. factoring */
    {
      materialLatex: r`\begin{definition}
Writing a polynomial as a product of several polynomials is called \textbf{factorising}.
\end{definition}
\begin{rule}[the main methods]
\begin{enumerate}
\item Taking out a common factor: $6x^2 + 9x = 3x(2x + 3)$.
\item Grouping: $ax + ay + bx + by = a(x + y) + b(x + y) = (x + y)(a + b)$.
\item Special product identities: $x^2 - 25 = (x - 5)(x + 5)$, $\ x^2 - 6x + 9 = (x - 3)^2$.
\item A quadratic trinomial: $x^2 + px + q = (x + m)(x + n)$, where $m + n = p$, $mn = q$. For example, $x^2 + 5x + 6 = (x + 2)(x + 3)$.
\end{enumerate}
\end{rule}
\begin{remark}
Always check the result: when you expand the brackets you should get the original polynomial back.
\end{remark}`,
      steps: [
        {
          say: r`Now let's learn to go the other way: writing a polynomial as a product. The first method is taking out a common factor. The common part of $6x^2$ and $9x$ is $3x$: taking it out gives $3x(2x + 3)$. The second method is grouping: we pair up the terms and take a common factor out of each pair.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Factorising', color: BLUE },
            { type: 'write', text: '1) $6x^2 + 9x = 3x(2x + 3)$' },
            { type: 'write', text: '2) $ax + ay + bx + by$' },
            { type: 'write', text: '$= a(x + y) + b(x + y) = (x + y)(a + b)$' },
          ],
        },
        {
          say: r`The third method is reading the identities from right to left: $x^2 - 25$ is a difference of two squares, $(x - 5)(x + 5)$. The fourth is a quadratic trinomial: for $x^2 + 5x + 6$ we look for two numbers that add up to 5 and multiply to 6. They are 2 and 3!`,
          board: [
            { type: 'write', text: '3) $x^2 - 25 = (x - 5)(x + 5)$' },
            { type: 'write', text: '4) $x^2 + 5x + 6$: $m + n = 5$, $mn = 6$' },
            { type: 'write', text: '$= (x + 2)(x + 3)$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Choose the method that fits: how does $x^2 - 49$ factorise?`,
          board: [],
          check: {
            question: r`Factorise $x^2 - 49$.`,
            choices: ['$(x - 7)(x + 7)$', '$(x - 7)^2$', '$x(x - 49)$'],
            answerIndex: 0,
            explanation: r`$x^2 - 49 = x^2 - 7^2 = (x - 7)(x + 7)$ — the difference of two squares.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Factorise $4a^2 - 12a + 9$.
\end{example}
\begin{solution}
$4a^2 = (2a)^2$, $9 = 3^2$, $12a = 2 \cdot 2a \cdot 3$. So $4a^2 - 12a + 9 = (2a - 3)^2$.
\end{solution}
\begin{example}
$9x^2 - 16y^2 = (3x)^2 - (4y)^2 = (3x - 4y)(3x + 4y)$.
\end{example}
\begin{example}
Factorise $2x^3 - x^2 + 4x - 2$.
\end{example}
\begin{solution}
$2x^3 - x^2 + 4x - 2 = x^2(2x - 1) + 2(2x - 1) = (2x - 1)(x^2 + 2)$.
\end{solution}
\begin{example}
$x^2 - x - 6$: $m + n = -1$, $mn = -6$, so $m = -3$, $n = 2$: \quad $x^2 - x - 6 = (x - 3)(x + 2)$.
\end{example}
\begin{example}[exam level]
If $a + b = 5$ and $ab = 6$, find $a^2 + b^2$. Also work out $53^2 - 47^2$.
\end{example}
\begin{solution}
$a^2 + b^2 = (a + b)^2 - 2ab = 25 - 12 = 13$. \quad $53^2 - 47^2 = (53 - 47)(53 + 47) = 6 \cdot 100 = 600$.
\end{solution}`,
      steps: [
        {
          say: r`A staircase of examples. First: $4a^2 - 12a + 9$. The end terms are perfect squares: $(2a)^2$ and $3^2$. Is the middle term twice their product? $2 \cdot 2a \cdot 3 = 12a$ — yes! So this is $(2a - 3)^2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $4a^2 - 12a + 9$', color: BLUE },
            { type: 'write', text: r`$= (2a)^2 - 2 \cdot 2a \cdot 3 + 3^2$` },
            { type: 'write', text: '$= (2a - 3)^2$', color: GREEN },
          ],
        },
        {
          say: r`Second: $9x^2 - 16y^2$. This is a difference of two squares too: $3x$ squared minus $4y$ squared. We use the identity and write the two brackets.`,
          board: [
            { type: 'write', text: '2) $9x^2 - 16y^2 = (3x)^2 - (4y)^2$', color: BLUE },
            { type: 'write', text: '$= (3x - 4y)(3x + 4y)$', color: GREEN },
          ],
        },
        {
          say: r`Third — grouping. We split the four terms into two pairs: from the first pair we take out $x^2$, from the second we take out 2. Look, both brackets are the same — $2x - 1$. We take it out as a common factor.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) $2x^3 - x^2 + 4x - 2$', color: BLUE },
            { type: 'write', text: '$= x^2(2x - 1) + 2(2x - 1)$' },
            { type: 'write', text: '$= (2x - 1)(x^2 + 2)$', color: GREEN },
          ],
        },
        {
          say: r`Fourth — a trinomial, but with trickier signs: $x^2 - x - 6$. We need numbers that add up to minus one and multiply to minus six. The product is negative, so the numbers have different signs: minus three and two. Check: $-3 + 2 = -1$, $-3 \cdot 2 = -6$.`,
          board: [
            { type: 'write', text: '4) $x^2 - x - 6$: $m + n = -1$, $mn = -6$', color: BLUE },
            { type: 'write', text: '$m = -3$, $n = 2$' },
            { type: 'write', text: '$= (x - 3)(x + 2)$', color: GREEN },
          ],
          check: {
            question: r`Factorise $x^2 + 7x + 12$.`,
            choices: [
              '$(x + 3)(x + 4)$',
              '$(x + 2)(x + 6)$',
              '$(x - 3)(x - 4)$',
              '$(x + 1)(x + 12)$',
            ],
            answerIndex: 0,
            explanation: r`$3 + 4 = 7$ and $3 \cdot 4 = 12$. Although $2 \cdot 6 = 12$, $2 + 6 = 8 \ne 7$.`,
          },
        },
        {
          say: r`Now exam level. $a + b = 5$, $ab = 6$ — find $a^2 + b^2$. We don't need to find $a$ and $b$ separately! From the identity: $(a + b)^2 = a^2 + b^2 + 2ab$, so $a^2 + b^2 = 25 - 12 = 13$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5) $a + b = 5$, $ab = 6$', color: BLUE },
            { type: 'write', text: '$a^2 + b^2 = (a + b)^2 - 2ab$' },
            { type: 'write', text: '$= 25 - 12 = 13$', color: GREEN },
            { type: 'write', text: r`$53^2 - 47^2 = 6 \cdot 100 = 600$`, color: GREEN },
          ],
        },
        {
          say: r`See? $53^2 - 47^2$ is done in a flash with the difference of two squares too: $6 \cdot 100 = 600$. Now you: if $a + b = 7$ and $ab = 10$, what is $a^2 + b^2$?`,
          board: [
            { type: 'formula', latex: 'a^2 + b^2 = (a + b)^2 - 2ab' },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$a + b = 7$, $ab = 10$. Find $a^2 + b^2$.`,
            choices: ['$29$', '$39$', '$49$', '$9$'],
            answerIndex: 0,
            explanation: r`$a^2 + b^2 = 7^2 - 2 \cdot 10 = 49 - 20 = 29$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Writing $(a + b)^2 = a^2 + b^2$ — the middle term $2ab$ is forgotten. Check: $(3 + 4)^2 = 49$, but $3^2 + 4^2 = 25$.
\end{remark}
\begin{remark}[Mistake 2]
Writing $(3x)^2 = 3x^2$. Correct: $(3x)^2 = 9x^2$ — the number is squared too.
\end{remark}
\begin{remark}[Mistake 3]
Not taking out the whole common factor: in $6x^2 + 9x = 3(2x^2 + 3x)$ there is still a common $x$ inside the bracket. In full: $3x(2x + 3)$.
\end{remark}`,
      steps: [
        {
          say: r`Now the most common mistake: writing $(a + b)^2 = a^2 + b^2$. Let's check with numbers: $(3 + 4)^2 = 49$, but $9 + 16 = 25$. The difference is exactly $2ab = 24$ — the two rectangles in our square picture!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$(a + b)^2 = a^2 + b^2$ ✗', color: RED },
            { type: 'write', text: r`$(3 + 4)^2 = 49 \ne 9 + 16 = 25$`, color: RED },
            { type: 'write', text: '$(a + b)^2 = a^2 + 2ab + b^2$ ✓', color: GREEN },
          ],
        },
        {
          say: r`The second mistake: writing $(3x)^2$ as $3x^2$. The whole bracket is squared — the number too: $9x^2$. The third mistake: taking out only part of the common factor. In $3(2x^2 + 3x)$ there's still a common $x$ inside the bracket — take it all the way out: $3x(2x + 3)$.`,
          board: [
            { type: 'write', text: r`$(3x)^2 = 3x^2$ ✗ $\quad 9x^2$ ✓` },
            { type: 'write', text: r`$3(2x^2 + 3x)$ ✗ $\quad 3x(2x + 3)$ ✓` },
          ],
        },
        {
          say: r`Now we know the mistakes. Let's check: write $(x - 5)^2$ without brackets. Don't forget the middle term!`,
          board: [],
          check: {
            question: r`Write $(x - 5)^2$ as a polynomial.`,
            choices: ['$x^2 - 10x + 25$', '$x^2 - 25$', '$x^2 + 25$', '$x^2 - 5x + 25$'],
            answerIndex: 0,
            explanation: r`$(x - 5)^2 = x^2 - 2 \cdot x \cdot 5 + 5^2 = x^2 - 10x + 25$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item A monomial has a coefficient and a degree; a polynomial is a sum of monomials.
\item Multiplying polynomials: multiply every term by every term.
\item $(a \pm b)^2 = a^2 \pm 2ab + b^2$, \quad $(a - b)(a + b) = a^2 - b^2$.
\item Factorising: common factor, grouping, identities, quadratic trinomial.
\end{itemize}
\textbf{Coming up next:} simplifying algebraic fractions, quadratic equations (if $ab = 0$, then $a = 0$ or $b = 0$), finding the values of expressions.`,
      steps: [
        {
          say: r`Summary. To multiply polynomials, we multiply every term by every term. The special product identities make this faster and help with mental arithmetic. Factorising is the reverse process — with four methods.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`(a \pm b)^2 = a^2 \pm 2ab + b^2` },
            { type: 'formula', latex: '(a - b)(a + b) = a^2 - b^2' },
            { type: 'write', text: 'Factorising: common factor, grouping, identities, trinomial' },
          ],
        },
        {
          say: r`You'll need these identities at every step in the next topics: when simplifying fractions and solving quadratic equations. For example, if we write $x^2 - 5x = 0$ as $x(x - 5) = 0$, we can see straight away that the solutions are 0 and 5. Good luck!`,
          board: [
            { type: 'write', text: r`$x^2 - 5x = 0 \Rightarrow x(x - 5) = 0$` },
            { type: 'write', text: '$x = 0$ or $x = 5$', color: GREEN },
          ],
        },
      ],
    },
  ],
};
