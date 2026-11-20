import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 9. Concept lesson: dividing polynomials, Bézout's theorem, higher-degree equations — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s7',
  conceptId: 'g9-polynomials',
  locale: 'en',
  grade: 9,
  plan: {
    title: "Dividing Polynomials and Bézout's Theorem",
    objectives: [
      'Divide a polynomial by (x − a) using long division and synthetic division (Horner’s scheme)',
      'State and prove Bézout’s theorem (the Remainder Theorem): the remainder equals P(a)',
      'Look for the integer roots of a polynomial with integer coefficients among the divisors of the constant term',
      'Solve a cubic equation by finding one root and reducing the degree',
      'Solve exam problems with a parameter and of the “two remainders” type',
    ],
    prerequisites: [
      'Operations on polynomials',
      'Quadratic equations and factorising a quadratic',
      'Division of whole numbers with a remainder',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: division with a remainder and the value of a polynomial',
        goal: 'Review a = bq + r for numbers and computing P(a)',
        keyPoints: ['47 = 6 · 7 + 5, 0 ≤ 5 < 6', 'P(x) = x³ − 2x + 1, P(2) = 5'],
        exampleIdeas: ['P(2) = 5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'There is no formula for a cubic',
        goal: 'Show the idea of reducing the degree once one root is known',
        keyPoints: [
          'x³ − 6x² + 11x − 6 = 0',
          'x = 1 is a root (the coefficients add up to 0)',
          'How do we find the other roots?',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Polynomial long division',
        goal: 'Divide a polynomial by (x − a) and notice that the remainder equals P(a)',
        keyPoints: [
          'x³ − 6x² + 11x − 6 = (x − 1)(x² − 5x + 6)',
          'x² + 3x + 5 = (x − 2)(x + 5) + 15, P(2) = 15',
        ],
        exampleIdeas: ['x² − 4x + 7 divided by x − 1: remainder 4'],
      },
      {
        id: 'define',
        kind: 'theorem',
        title: 'Bézout’s theorem and integer roots',
        goal: 'Division with a remainder, Bézout’s theorem, its proof and its corollaries',
        keyPoints: [
          'P(x) = (x − a)Q(x) + R',
          'Bézout: R = P(a); proof — substitute x = a',
          'a is a root ⇔ P(x) is divisible by (x − a)',
          'An integer root divides the constant term',
        ],
        exampleIdeas: ['x³ + 2x² − 5x − 6: candidates ±1, ±2, ±3, ±6'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Horner’s scheme and a plan for solving equations',
        goal: 'Divide quickly and follow an algorithm for solving a cubic equation',
        keyPoints: [
          '1 | 1 −6 11 −6 → 1 −5 6 | 0',
          'Candidate → check → Horner → quadratic equation',
          'Don’t leave out a zero coefficient',
        ],
        exampleIdeas: ['(x³ − 3x² + 4) ÷ (x − 2) = x² − x − 2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Remainder → cubic equation → fractional root → parameter → two remainders',
        keyPoints: [
          'x⁴ − 3x³ + 2x − 5 divided by x + 1',
          'x³ − 2x² − 5x + 6 = 0',
          '2x³ − 5x² + x + 2 = 0',
          'x³ + ax² − x + 2 divisible by (x − 2)',
          'Remainders 3 and 5 → remainder on division by (x − 1)(x − 2)',
        ],
        exampleIdeas: ['−3', '{−2, 1, 3}', '{−1/2, 1, 2}', 'a = −2', '2x + 1'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'The sign, a zero coefficient, choosing candidates wrongly, the degree of the remainder',
        keyPoints: [
          'Dividing by x + 1 and using P(1) ✗',
          'x³ − 3x² + 4: the 0 · x term is dropped ✗',
          'Only positive divisors ✗',
          'Dividing by a quadratic, the remainder is a number ✗',
        ],
        exampleIdeas: ['x³ − 7x + 6 divided by x + 3'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: [
          'R = P(a)',
          'Root ⇔ divisible by (x − a)',
          'Integer root | constant term',
          'Horner',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`When we divide whole numbers with a remainder, $a = b \cdot q + r$, $\ 0 \le r < b$: for example, $47 = 6 \cdot 7 + 5$. Polynomials are divided in just the same way — only the \emph{degree} of the remainder is less than the degree of the divisor.

The value of a polynomial at $x = a$, written $P(a)$, is the number we get by substituting $a$ for $x$: for $P(x) = x^3 - 2x + 1$ we have $P(2) = 8 - 4 + 1 = 5$.`,
      steps: [
        {
          say: r`Hello! Today we'll learn to divide polynomials and pick up a powerful tool for solving cubic equations — Bézout's theorem, also known as the Remainder Theorem. First, let's recall the simplest thing: dividing numbers with a remainder. If we divide forty-seven by six, the quotient is seven and the remainder is five: forty-seven equals six times seven plus five. The remainder is less than the divisor.`,
          board: [
            { type: 'write', text: 'Division with a remainder', color: BLUE },
            { type: 'formula', latex: r`47 = 6 \cdot 7 + 5, \qquad 0 \le 5 < 6` },
            {
              type: 'write',
              text: r`For polynomials: $\deg R < \deg(\text{divisor})$`,
              color: GRAY,
            },
          ],
        },
        {
          say: r`The second idea is the value of a polynomial. The value of P at a is the number we get by substituting a for x. For example, if P of x equals x cubed minus two x plus one, then P of two is eight minus four plus one, that is, five. This will be the operation we use most today.`,
          board: [
            { type: 'formula', latex: r`P(x) = x^3 - 2x + 1` },
            { type: 'formula', latex: r`P(2) = 2^3 - 2 \cdot 2 + 1 = 8 - 4 + 1 = 5` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. Instead of this polynomial, evaluate a different one: P of x equals x cubed minus three x squared plus four. What is P of two?`,
          board: [{ type: 'formula', latex: r`P(x) = x^3 - 3x^2 + 4, \quad P(2) = \ ?` }],
          check: {
            question: r`If $P(x) = x^3 - 3x^2 + 4$, what is $P(2)$?`,
            choices: ['$0$', '$24$', '$8$', '$-4$'],
            answerIndex: 0,
            explanation: r`$P(2) = 8 - 3 \cdot 4 + 4 = 8 - 12 + 4 = 0$. ($24 = 8 + 12 + 4$ — a sign error; $8 = 8 - 4 + 4$ — $x^2$ was used instead of $3x^2$; $-4 = 8 - 12$ — the constant term was lost.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Solve the equation $x^3 - 6x^2 + 11x - 6 = 0$.
\end{example}
There is a formula for quadratic equations, but at school there is no formula for cubic equations. However, it is easy to see that $x = 1$ is a root: $1 - 6 + 11 - 6 = 0$. If we can write the left-hand side as $(x - 1) \cdot Q(x)$, then $Q(x)$ is a quadratic, and the formula gives the other roots. For this we learn to divide one polynomial by another.`,
      steps: [
        {
          say: r`Here's an equation that often comes up in exams: x cubed minus six x squared plus eleven x minus six equals zero. For a quadratic equation we had the discriminant, but at school there is no formula for a cubic. Look at the graph: it crosses the axis in three places — at one, two and three. How do we find them?`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`x^3 - 6x^2 + 11x - 6 = 0` },
            { type: 'write', text: 'No formula for a cubic equation', color: RED },
            { type: 'axes' },
            { type: 'plot', expr: 'x^3 - 6*x^2 + 11*x - 6', color: BLUE },
            { type: 'point', at: [1, 0], label: '1' },
            { type: 'point', at: [2, 0], label: '2' },
            { type: 'point', at: [3, 0], label: '3' },
          ],
        },
        {
          say: r`One root is easy to find: add up the coefficients — one, minus six, eleven, minus six — and you get zero. So x equals one is a root. Now the idea: if we can write the left-hand side as x minus one times some quadratic, the discriminant will give us the other two roots. To do that, we need to divide the polynomial by x minus one.`,
          board: [
            { type: 'write', text: r`$x = 1$: $\ 1 - 6 + 11 - 6 = 0$ — a root!`, color: GREEN },
            { type: 'formula', latex: r`x^3 - 6x^2 + 11x - 6 = (x - 1) \cdot Q(x)` },
            { type: 'write', text: r`$Q(x)$ is a quadratic. How do we find it?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{Polynomial long division} works exactly like long division of numbers: at each step we divide the leading term of the dividend by the leading term of the divisor.
\[ x^3 - 6x^2 + 11x - 6 = (x - 1)(x^2 - 5x + 6), \qquad x^2 - 5x + 6 = (x - 2)(x - 3). \]
The roots are $1, 2, 3$. Now an example with a remainder:
\[ x^2 + 3x + 5 = (x - 2)(x + 5) + 15. \]
The remainder is $15$, and $P(2) = 4 + 6 + 5 = 15$ — the very same number! A coincidence?`,
      steps: [
        {
          say: r`We divide just as we do long division with numbers. Divide the leading term x cubed by x — that gives x squared. Multiply x squared by x minus one and subtract: minus five x squared is left, and we bring down eleven x. Divide minus five x squared by x — minus five x; multiply and subtract: six x, and we bring down minus six. Six x divided by x — six; subtract — zero. The remainder is zero!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(x^3 - 6x^2 + 11x - 6) \div (x - 1)$`, color: BLUE },
            {
              type: 'write',
              text: r`$x^3 \div x = x^2$; $\ x^2(x - 1) = x^3 - x^2$; left: $-5x^2 + 11x$`,
            },
            {
              type: 'write',
              text: r`$-5x^2 \div x = -5x$; $\ -5x(x - 1) = -5x^2 + 5x$; left: $6x - 6$`,
            },
            { type: 'write', text: r`$6x \div x = 6$; $\ 6(x - 1) = 6x - 6$; left: $0$` },
            { type: 'formula', latex: r`x^3 - 6x^2 + 11x - 6 = (x - 1)(x^2 - 5x + 6)` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The quadratic x squared minus five x plus six is x minus two times x minus three. The roots are one, two and three — just like on the graph. Now an example with a remainder: divide x squared plus three x plus five by x minus two. The quotient is x plus five and the remainder is fifteen. Now compute P of two: four plus six plus five — fifteen again! The remainder turned out to equal P of two. A coincidence?`,
          board: [
            {
              type: 'write',
              text: r`$x^2 - 5x + 6 = (x - 2)(x - 3)$ → roots $1, 2, 3$`,
              color: GREEN,
            },
            { type: 'formula', latex: r`x^2 + 3x + 5 = (x - 2)(x + 5) + 15` },
            { type: 'write', text: r`$P(2) = 4 + 6 + 5 = 15$ — the remainder itself!`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Try it yourself: divide x squared minus four x plus seven by x minus one. What is the remainder? After dividing, also compute P of one and compare.`,
          board: [
            { type: 'write', text: r`$(x^2 - 4x + 7) \div (x - 1)$ — remainder?`, color: RED },
          ],
          check: {
            question: r`The remainder when $x^2 - 4x + 7$ is divided by $x - 1$:`,
            choices: ['$4$', '$7$', '$12$', '$0$'],
            answerIndex: 0,
            explanation: r`$x^2 - 4x + 7 = (x - 1)(x - 3) + 4$, because $(x - 1)(x - 3) = x^2 - 4x + 3$. Also $P(1) = 1 - 4 + 7 = 4$. ($12 = P(-1)$; $7$ is the constant term; $0$ — the polynomial is not divisible.)`,
          },
        },
      ],
    },
    /* 4. define (theorem) */
    {
      materialLatex: r`\begin{theorem}[Division with a remainder]
For any polynomial $P(x)$ and any number $a$ there exist a unique polynomial $Q(x)$ and a unique number $R$ such that
\[ P(x) = (x - a)\,Q(x) + R. \]
\end{theorem}
\begin{theorem}[Bézout's theorem]
The remainder when a polynomial $P(x)$ is divided by the binomial $x - a$ equals $P(a)$.
\end{theorem}
\begin{proof}
Put $x = a$ in the identity $P(x) = (x - a)Q(x) + R$: $P(a) = 0 \cdot Q(a) + R = R$.
\end{proof}
\begin{property}[Corollaries]
\begin{enumerate}
\item A number $a$ is a root of $P(x)$ $\iff$ $P(x)$ is divisible by $x - a$.
\item An integer root of a polynomial $P(x) = c_n x^n + \dots + c_1 x + c_0$ with integer coefficients is a divisor of the constant term $c_0$: from $P(a) = 0$ we get $c_0 = -a\,(c_n a^{n-1} + \dots + c_1)$.
\end{enumerate}
\end{property}`,
      steps: [
        {
          say: r`Now let's state it precisely. Any polynomial can be divided by x minus a with a remainder: P of x equals x minus a times Q of x plus R. The divisor has degree one, so the remainder R is just a number. This is exactly the same as forty-seven equals six times seven plus five for numbers.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Division with a remainder', color: BLUE },
            { type: 'formula', latex: r`P(x) = (x - a)\,Q(x) + R, \qquad R \text{ is a number}` },
          ],
        },
        {
          say: r`Bézout's theorem: the remainder when P of x is divided by x minus a equals P of a. The proof takes one line! Substitute a for x in the identity. The bracket becomes a minus a — zero, the whole product vanishes, and we are left with P of a equals R. We can find the remainder without doing the division!`,
          board: [
            { type: 'write', text: 'Bézout’s theorem', color: RED },
            { type: 'formula', latex: r`R = P(a)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Proof: $x = a$: $\ P(a) = 0 \cdot Q(a) + R = R$ ∎` },
          ],
        },
        {
          say: r`Two important corollaries. First: if a is a root, then P of a is zero, so the remainder is zero — the polynomial is divisible by x minus a. And conversely. Second: where do we look for roots? An integer root of a polynomial with integer coefficients divides the constant term. Why? In the equation P of a equals zero, every term except the constant term has a factor of a — so the constant term is a multiple of a too.`,
          board: [
            { type: 'write', text: r`1) $P(a) = 0 \iff (x - a)$ divides $P(x)$`, color: GREEN },
            {
              type: 'write',
              text: '2) An integer root is a divisor of the constant term',
              color: GREEN,
            },
            {
              type: 'formula',
              latex: r`c_n a^n + \dots + c_1 a + c_0 = 0 \ \Rightarrow\ c_0 = -a\,(c_n a^{n-1} + \dots + c_1)`,
            },
          ],
        },
        {
          say: r`Let's check. We have the polynomial x cubed plus two x squared minus five x minus six. Which of these numbers cannot be an integer root — without even checking?`,
          board: [{ type: 'formula', latex: r`P(x) = x^3 + 2x^2 - 5x - 6` }],
          check: {
            question: r`Which number cannot be a root of $x^3 + 2x^2 - 5x - 6$ (without computing)?`,
            choices: ['$4$', '$-1$', '$2$', '$-3$'],
            answerIndex: 0,
            explanation: r`The integer roots are among the divisors of $6$: $\pm 1, \pm 2, \pm 3, \pm 6$. $4$ is not a divisor. The others really are roots: $P(-1) = -1 + 2 + 5 - 6 = 0$, $P(2) = 8 + 8 - 10 - 6 = 0$, $P(-3) = -27 + 18 + 15 - 6 = 0$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Horner's scheme} (synthetic division) is a quick way to divide by $x - a$. We write down the coefficients (including the zeros!); bring the first one down; each time we multiply the last result by $a$ and add it to the next coefficient. The last number is the remainder, the others are the coefficients of the quotient:
\[ \begin{array}{c|cccc} & 1 & -6 & 11 & -6 \\ \hline 1 & 1 & -5 & 6 & 0 \end{array} \qquad x^3 - 6x^2 + 11x - 6 = (x - 1)(x^2 - 5x + 6). \]
\begin{rule}[Solving a cubic equation]
\begin{enumerate}
\item Look for a root among the divisors of the constant term (check whether $P(a) = 0$).
\item Divide by $x - a$ using Horner's scheme.
\item Solve the resulting quadratic equation.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Long division takes a while. A faster way is Horner's scheme, also called synthetic division. We write only the coefficients: one, minus six, eleven, minus six. On the left is a — one. Bring the first coefficient down — one. Multiply it by a and add it to the next one: one plus minus six — minus five. Multiply minus five by one and add it to eleven — six. Multiply six by one and add it to minus six — zero. The last number is the remainder, and the others give the quotient: x squared minus five x plus six.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Horner’s scheme', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{c|cccc} & 1 & -6 & 11 & -6 \\ \hline 1 & 1 & -5 & 6 & \boxed{0} \end{array}`,
            },
            {
              type: 'write',
              text: r`$-5 = 1 \cdot 1 - 6$, $\ 6 = -5 \cdot 1 + 11$, $\ 0 = 6 \cdot 1 - 6$`,
            },
            { type: 'write', text: r`Quotient: $x^2 - 5x + 6$, remainder $0$`, color: GREEN },
          ],
        },
        {
          say: r`Now the whole plan. First: look for a root among the divisors of the constant term, checking whether P of a equals zero. Second: divide by x minus a using Horner's scheme. Third: solve the quadratic equation that's left. One warning: if some power is missing, write a zero in its place — otherwise the scheme won't work properly.`,
          board: [
            { type: 'write', text: '1) Candidates: divisors of the constant term', color: BLUE },
            { type: 'write', text: r`2) $P(a) = 0$? → divide by $x - a$ with Horner` },
            { type: 'write', text: '3) Quadratic equation' },
            { type: 'write', text: 'Missing power → coefficient 0!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Your turn. Divide x cubed minus three x squared plus four by x minus two. Careful: there is no first-power x term. What is the quotient?`,
          board: [{ type: 'formula', latex: r`(x^3 - 3x^2 + 4) \div (x - 2) = \ ?` }],
          check: {
            question: r`The quotient when $x^3 - 3x^2 + 4$ is divided by $x - 2$:`,
            choices: [r`$x^2 - x - 2$`, r`$x^2 - 5x + 10$`, r`$x - 1$`, r`$x^2 + x - 2$`],
            answerIndex: 0,
            explanation: r`The coefficients are $1, -3, 0, 4$; $\ a = 2$: $\ 1$; $\ 2 - 3 = -1$; $\ -2 + 0 = -2$; $\ -4 + 4 = 0$. The quotient is $x^2 - x - 2$. ($x^2 - 5x + 10$ — $a = -2$ was used; $x - 1$ — the zero coefficient was dropped; $x^2 + x - 2$ — a sign error.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Find the remainder when $P(x) = x^4 - 3x^3 + 2x - 5$ is divided by $x + 1$.
\end{example}
\begin{solution}
$x + 1 = x - (-1)$, $\ R = P(-1) = 1 + 3 - 2 - 5 = -3$.
\end{solution}
\begin{example}
$x^3 - 2x^2 - 5x + 6 = 0$.
\end{example}
\begin{solution}
$P(1) = 1 - 2 - 5 + 6 = 0$. Horner: $1,\ -1,\ -6,\ 0$, so $(x - 1)(x^2 - x - 6) = (x - 1)(x - 3)(x + 2)$. Answer: $-2,\ 1,\ 3$.
\end{solution}
\begin{example}
$2x^3 - 5x^2 + x + 2 = 0$.
\end{example}
\begin{solution}
$P(2) = 16 - 20 + 2 + 2 = 0$. Horner ($a = 2$): $2,\ -1,\ -1,\ 0$: $\ (x - 2)(2x^2 - x - 1) = (x - 2)(x - 1)(2x + 1)$. Answer: $-\tfrac{1}{2},\ 1,\ 2$.
\end{solution}
\begin{example}
For what value of $a$ is the polynomial $x^3 + ax^2 - x + 2$ divisible by $x - 2$?
\end{example}
\begin{solution}
Bézout: $P(2) = 8 + 4a - 2 + 2 = 4a + 8 = 0$, $\ a = -2$.
\end{solution}
\begin{example}[exam level]
When $P(x)$ is divided by $x - 1$ the remainder is $3$, and when it is divided by $x - 2$ the remainder is $5$. Find the remainder when $P(x)$ is divided by $(x - 1)(x - 2)$.
\end{example}
\begin{solution}
The divisor has degree two, so the remainder has degree at most one: $P(x) = (x - 1)(x - 2)Q(x) + kx + b$. $\ P(1) = k + b = 3$, $\ P(2) = 2k + b = 5$, so $k = 2$, $b = 1$. The remainder is $2x + 1$.
\end{solution}`,
      steps: [
        {
          say: r`A staircase of examples. The first: the remainder when x to the fourth minus three x cubed plus two x minus five is divided by x plus one. We don't need to divide — we have Bézout! Careful: x plus one is x minus minus one. So we compute P of minus one.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $(x^4 - 3x^3 + 2x - 5) \div (x + 1)$, remainder?`,
              color: BLUE,
            },
            { type: 'write', text: r`$x + 1 = x - (-1)$ → $R = P(-1)$` },
          ],
          check: {
            question: 'What is the remainder?',
            choices: ['$-3$', '$-5$', '$-9$', '$1$'],
            answerIndex: 0,
            explanation: r`$P(-1) = (-1)^4 - 3(-1)^3 + 2(-1) - 5 = 1 + 3 - 2 - 5 = -3$. ($-5 = P(1)$ — the sign was mixed up; $-9$ — the sign of $(-1)^3$ was ignored: $1 - 3 - 2 - 5$.)`,
          },
        },
        {
          say: r`The second one is an equation: x cubed minus two x squared minus five x plus six equals zero. The candidates are the divisors of six. Let's check one: one minus two minus five plus six — zero. Horner: one; minus one; minus six; zero. The quadratic that's left is x squared minus x minus six. Find its roots yourself.`,
          board: [
            { type: 'write', text: r`2) $x^3 - 2x^2 - 5x + 6 = 0$`, color: BLUE },
            { type: 'write', text: r`$P(1) = 1 - 2 - 5 + 6 = 0$` },
            {
              type: 'formula',
              latex: r`\begin{array}{c|cccc} & 1 & -2 & -5 & 6 \\ \hline 1 & 1 & -1 & -6 & 0 \end{array}`,
            },
            { type: 'write', text: r`$(x - 1)(x^2 - x - 6) = 0$` },
          ],
          check: {
            question: 'The roots of the equation:',
            choices: [
              r`$\{-2,\ 1,\ 3\}$`,
              r`$\{2,\ -1,\ -3\}$`,
              r`$\{1,\ 2,\ 3\}$`,
              r`$\{1,\ -1,\ 6\}$`,
            ],
            answerIndex: 0,
            explanation: r`$x^2 - x - 6 = (x - 3)(x + 2)$, with roots $3$ and $-2$; plus $x = 1$. Check: $P(-2) = -8 - 8 + 10 + 6 = 0$, $\ P(3) = 27 - 18 - 15 + 6 = 0$. ($\{2, -1, -3\}$ — all the signs are reversed.)`,
          },
        },
        {
          say: r`The third one — the leading coefficient is not one: two x cubed minus five x squared plus x plus two equals zero. The integer candidates are still the divisors of the constant term. Let's check two: sixteen minus twenty plus two plus two — zero. Horner: two; minus one; minus one; zero. Two x squared minus x minus one is x minus one times two x plus one. The roots are two, one and minus one half — we got a fractional root too!`,
          board: [
            { type: 'write', text: r`3) $2x^3 - 5x^2 + x + 2 = 0$`, color: BLUE },
            { type: 'write', text: r`$P(2) = 16 - 20 + 2 + 2 = 0$` },
            {
              type: 'formula',
              latex: r`\begin{array}{c|cccc} & 2 & -5 & 1 & 2 \\ \hline 2 & 2 & -1 & -1 & 0 \end{array}`,
            },
            {
              type: 'formula',
              latex: r`(x - 2)(x - 1)(2x + 1) = 0 \ \Rightarrow\ x \in \left\{-\tfrac{1}{2},\ 1,\ 2\right\}`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The fourth one has a parameter. For what value of a is the polynomial x cubed plus a x squared minus x plus two divisible by x minus two? By Bézout, the remainder is P of two. Set it equal to zero.`,
          board: [
            { type: 'write', text: r`4) $x^3 + ax^2 - x + 2$ divisible by $x - 2$`, color: BLUE },
            { type: 'write', text: r`$P(2) = 0$` },
          ],
          check: {
            question: r`The value of $a$:`,
            choices: ['$-2$', '$2$', '$-4$', '$1$'],
            answerIndex: 0,
            explanation: r`$P(2) = 8 + 4a - 2 + 2 = 4a + 8 = 0$, $\ a = -2$. Check: $x^3 - 2x^2 - x + 2 = (x - 2)(x^2 - 1)$. ($a = 2$ — a sign error; $-4$ — $a \cdot 2$ was used instead of $a \cdot 2^2$; $1$ — $P(-2) = 4a - 4$ was computed.)`,
          },
        },
        {
          say: r`And an exam-level problem. When P of x is divided by x minus one the remainder is three, and when it is divided by x minus two the remainder is five. What is the remainder when it is divided by x minus one times x minus two? The divisor has degree two, so the remainder has degree one: k x plus b. By Bézout, P of one is three and P of two is five. We get a system with two unknowns.`,
          board: [
            { type: 'write', text: r`5) $P(1) = 3$, $\ P(2) = 5$`, color: BLUE },
            { type: 'formula', latex: r`P(x) = (x - 1)(x - 2)\,Q(x) + kx + b` },
            { type: 'formula', latex: r`\begin{cases} k + b = 3 \\ 2k + b = 5 \end{cases}` },
          ],
          check: {
            question: r`The remainder when $P(x)$ is divided by $(x - 1)(x - 2)$:`,
            choices: [r`$2x + 1$`, r`$2x - 1$`, r`$x + 2$`, '$8$'],
            answerIndex: 0,
            explanation: r`Subtracting gives $k = 2$, then $b = 3 - 2 = 1$: the remainder is $2x + 1$. Check: $2 \cdot 1 + 1 = 3$, $\ 2 \cdot 2 + 1 = 5$ ✓. ($8 = 3 + 5$ — the remainder was assumed to be a number; $x + 2$ and $2x - 1$ don't satisfy the conditions.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Getting the sign wrong: computing $P(1)$ when dividing by $x + 1$. Since $x + 1 = x - (-1)$, the remainder is $P(-1)$.
\end{remark}
\begin{remark}[Mistake 2]
Leaving out a missing power in Horner's scheme: for $x^3 - 3x^2 + 4$ the coefficients are $1, -3, 0, 4$ — the zero must be written.
\end{remark}
\begin{remark}[Mistake 3]
Choosing candidates wrongly: checking only the positive divisors, or taking the divisors of the leading coefficient instead of the constant term. The roots of $x^3 + 2x^2 - 5x - 6$ are $-3, -1, 2$ — two of them are negative!
\end{remark}
\begin{remark}[Mistake 4]
Taking the remainder to be a number when dividing by a quadratic. The degree of the remainder is less than the degree of the divisor: when dividing by a quadratic, the remainder is $kx + b$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is the sign: computing P of one when dividing by x plus one. x plus one is x minus minus one, so we need P of minus one. The second is leaving out a missing power in Horner's scheme. In x cubed minus three x squared plus four there is no first-power x term — we write a zero in its place: one, minus three, zero, four.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$(\dots) \div (x + 1)$ → $P(1)$ ✗ $\quad P(-1)$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`$x^3 - 3x^2 + 4$: $\ 1, -3, 4$ ✗`, color: RED },
            { type: 'write', text: r`$1, -3, 0, 4$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The third mistake is checking only positive candidates. Of the three roots of x cubed plus two x squared minus five x minus six, two are negative: minus three and minus one! Check plus and minus together. The fourth mistake is taking the remainder to be a number when dividing by a quadratic. The degree of the remainder is less than that of the divisor, so it is k x plus b.`,
          board: [
            {
              type: 'write',
              text: r`Candidates: $\pm 1, \pm 2, \pm 3, \pm 6$ — both signs!`,
              color: BLUE,
            },
            { type: 'write', text: r`$x^3 + 2x^2 - 5x - 6$: roots $-3, -1, 2$` },
            {
              type: 'write',
              text: r`Divided by $(x - 1)(x - 2)$: remainder $kx + b$, not a number`,
              color: RED,
            },
          ],
        },
        {
          say: r`You check: what is the remainder when x cubed minus seven x plus six is divided by x plus three? Be careful with the sign.`,
          board: [{ type: 'formula', latex: r`(x^3 - 7x + 6) \div (x + 3), \quad R = \ ?` }],
          check: {
            question: r`The remainder when $x^3 - 7x + 6$ is divided by $x + 3$:`,
            choices: ['$0$', '$12$', '$6$', '$-42$'],
            answerIndex: 0,
            explanation: r`$R = P(-3) = -27 + 21 + 6 = 0$ — the polynomial is divisible by $x + 3$. ($12 = P(3) = 27 - 21 + 6$ — the sign was mixed up; $6$ is the constant term; $-42 = -27 - 21 + 6$ — a sign error: $-7 \cdot (-3) = +21$.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $P(x) = (x - a)Q(x) + R$; Bézout's theorem: $R = P(a)$.
\item $a$ is a root $\iff$ the polynomial $P(x)$ is divisible by $x - a$.
\item The integer roots of a polynomial with integer coefficients are divisors of the constant term (with both signs).
\item Horner's scheme: a quick way to divide; write $0$ for missing powers.
\item A cubic equation: find a root → divide by $x - a$ → quadratic equation.
\end{itemize}
\textbf{Coming next:} equations with a parameter; in grades 10–11 — derivatives and graphs of polynomials.`,
      steps: [
        {
          say: r`Let's sum up. When a polynomial is divided by x minus a, the remainder is P of a. If P of a is zero, then a is a root and the polynomial is divisible by x minus a. We look for integer roots among the divisors of the constant term, with both signs. We divide quickly using Horner's scheme.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`P(x) = (x - a)Q(x) + R, \qquad R = P(a)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$P(a) = 0 \iff (x - a)$ divides $P(x)$` },
            { type: 'write', text: 'Integer root | constant term (with ±)', color: GREEN },
            {
              type: 'write',
              text: 'Cubic equation: root → Horner → quadratic equation',
              color: GREEN,
            },
          ],
        },
        {
          say: r`You'll need this often in exams: finding a remainder, finding a parameter, solving a higher-degree equation. Next lesson we'll work with equations with a parameter — and Bézout will help us there too. Good luck!`,
          board: [{ type: 'write', text: 'Next: equations with a parameter', color: GRAY }],
        },
      ],
    },
  ],
};
