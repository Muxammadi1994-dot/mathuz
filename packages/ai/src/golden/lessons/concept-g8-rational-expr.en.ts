import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 8. Concept lesson: rational expressions — simplifying and the four operations — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s1',
  conceptId: 'g8-rational-expr',
  locale: 'en',
  grade: 8,
  plan: {
    title: 'Rational Expressions',
    objectives: [
      'Find the domain (the allowed values) of a rational expression',
      'Justify the fundamental property of a fraction and simplify by factoring',
      'Multiply and divide rational expressions',
      'Add and subtract using a common denominator',
      'Simplify an expression and evaluate it at a given value',
    ],
    prerequisites: ['Factoring', 'Special product formulas', 'Operations with fractions, LCM'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: fractions and factoring',
        goal: 'Review simplifying numerical fractions and the factoring formulas',
        keyPoints: ['24/36 = 2/3', 'x² − 9 = (x − 3)(x + 3)', 'x² + 6x + 9 = (x + 3)²'],
        exampleIdeas: ['x² − 4x = x(x − 4)'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Shortening a long calculation',
        goal: 'Show that simplifying a fraction makes a calculation easier',
        keyPoints: ['(x² − 9)/(x − 3) at x = 100', '9991 ÷ 97 = 103 = x + 3', 'Undefined at x = 3'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'What does the table show?',
        goal: 'Notice that the values of (x² − 9)/(x − 3) equal x + 3',
        keyPoints: ['x = 1: 4, x = 2: 5, x = 5: 8', 'x = 3: 0/0', '(x − 3) cancels'],
        exampleIdeas: ['(x² − 1)/(x − 1), x = 4 → 5'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Definition and the fundamental property',
        goal: 'Rational expression, domain, the fundamental property and the rule for simplifying',
        keyPoints: [
          'P/Q, Q ≠ 0',
          'Domain: the x that do not make the denominator zero',
          'P/Q = PR/(QR), R ≠ 0',
          'Only factors cancel',
        ],
        exampleIdeas: ['(x + 2)/(x² − 4): x ≠ ±2'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'The four operations',
        goal: 'Multiplying, dividing, and adding and subtracting with a common denominator',
        keyPoints: [
          'a/b · c/d = ac/(bd)',
          'a/b ÷ c/d = ad/(bc)',
          'The common denominator is built from the factors of the denominators',
          '1/(x − 2) − 1/(x + 2) = 4/(x² − 4)',
        ],
        exampleIdeas: ['a/(a − b) + b/(b − a) = 1'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Simplifying → simplifying with a perfect square → multiplying → subtracting → simplify and evaluate',
        keyPoints: [
          '(3x² − 6x)/(x² − 4)',
          '(x² + 6x + 9)/(x² − 9)',
          '(x² − 1)/(2x) · 4x²/(x + 1)',
          'x/(x − 3) − 6x/(x² − 9)',
          '(1/(x − 2) − 1/(x + 2)) · (x² − 4)/x, x = 0.5',
        ],
        exampleIdeas: ['3x/(x + 2)', '(x + 3)/(x − 3)', '2x(x − 1)', 'x/(x + 3)', '8'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Canceling terms, forgetting the domain, losing a sign when subtracting',
        keyPoints: ['(x + 3)/3 ≠ x', '(x² − 9)/(x − 3) = x + 3, but x ≠ 3', '−(x − 1) = −x + 1'],
        exampleIdeas: ['Which simplification is correct?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull rational expressions together',
        keyPoints: [
          'Factor first, then cancel.',
          'Only factors cancel, not terms.',
          'The domain is found from the original expression.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`To simplify a numerical fraction, we factor the numerator and the denominator: $\frac{24}{36} = \frac{2 \cdot 12}{3 \cdot 12} = \frac{2}{3}$.

The main ways to factor algebraic expressions:
\begin{itemize}
\item factoring out a common factor: $x^2 - 4x = x(x - 4)$, $\ 3x^2 - 6x = 3x(x - 2)$;
\item difference of squares: $a^2 - b^2 = (a - b)(a + b)$, for example $x^2 - 9 = (x - 3)(x + 3)$;
\item perfect square: $a^2 + 2ab + b^2 = (a + b)^2$, for example $x^2 + 6x + 9 = (x + 3)^2$.
\end{itemize}`,
      steps: [
        {
          say: r`Hello! Today we'll learn to work with rational expressions — algebraic fractions. They're very much like ordinary fractions, except that the numerator and the denominator contain algebraic expressions. First, let's recall a numerical fraction: to simplify twenty-four thirty-sixths, we factor the numerator and the denominator — the common factor twelve cancels.`,
          board: [
            { type: 'write', text: 'A numerical fraction', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{24}{36} = \frac{2 \cdot \cancel{12}}{3 \cdot \cancel{12}} = \frac{2}{3}`,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`With rational expressions, the key is also factoring. Let's recall three methods: factoring out a common factor, the difference of squares and the perfect square. x squared minus nine is x minus three times x plus three. x squared plus six x plus nine is x plus three, squared.`,
          board: [
            { type: 'write', text: r`$3x^2 - 6x = 3x(x - 2)$` },
            { type: 'write', text: r`$x^2 - 9 = (x - 3)(x + 3)$` },
            { type: 'write', text: r`$x^2 + 6x + 9 = (x + 3)^2$` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. Factor x squared minus four x. Which method fits?`,
          board: [{ type: 'write', text: r`$x^2 - 4x = \ ?$`, color: RED }],
          check: {
            question: r`The factored form of $x^2 - 4x$:`,
            choices: [r`$x(x - 4)$`, r`$(x - 2)^2$`, r`$(x - 2)(x + 2)$`, r`$x(x + 4)$`],
            answerIndex: 0,
            explanation: r`The common factor is $x$: $\ x^2 - 4x = x(x - 4)$. $\ (x - 2)(x + 2) = x^2 - 4$ is a different expression.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Find the value of the expression $\frac{x^2 - 9}{x - 3}$ at $x = 100$.
\end{example}
If we calculate directly: $\frac{10000 - 9}{100 - 3} = \frac{9991}{97}$ — a long division. The answer comes out as $103$, which is exactly $x + 3$. So if we simplify the expression first, the calculation takes a moment. But we have to be careful: at $x = 3$ the expression is undefined, because the denominator becomes zero.`,
      steps: [
        {
          say: r`Now a problem. Find the value of x squared minus nine, divided by x minus three, when x is one hundred. Directly: ten thousand minus nine is nine thousand nine hundred ninety-one; one hundred minus three is ninety-seven. We'd have to divide nine thousand nine hundred ninety-one by ninety-seven — that's long!`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\frac{x^2 - 9}{x - 3}, \quad x = 100` },
            { type: 'formula', latex: r`\frac{10000 - 9}{100 - 3} = \frac{9991}{97} = \ ?` },
          ],
        },
        {
          say: r`The result is one hundred three. Interesting: that's exactly one hundred plus three, that is, x plus three! So if we simplified the expression first, the calculation would take a moment. But there's one trap: if x is three, the denominator becomes zero and the expression loses its meaning. Today we'll learn to simplify rational expressions correctly.`,
          board: [
            {
              type: 'write',
              text: r`$9991 \div 97 = 103 = 100 + 3$ — a coincidence?`,
              color: GREEN,
            },
            { type: 'write', text: r`$x = 3$: $\ \frac{0}{0}$ — undefined!`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`A table of values of the expression $\frac{x^2 - 9}{x - 3}$:
\begin{center}
\begin{tabular}{cccccc}
$x$ & $1$ & $2$ & $3$ & $5$ & $100$ \\
$\frac{x^2 - 9}{x - 3}$ & $\frac{-8}{-2} = 4$ & $\frac{-5}{-1} = 5$ & undefined & $\frac{16}{2} = 8$ & $103$ \\
$x + 3$ & $4$ & $5$ & $6$ & $8$ & $103$
\end{tabular}
\end{center}
The values are equal for every $x \ne 3$. The reason: $\frac{x^2 - 9}{x - 3} = \frac{(x - 3)(x + 3)}{x - 3}$ — the common factor $x - 3$ in the numerator and the denominator cancels.`,
      steps: [
        {
          say: r`Let's find the reason ourselves. I'll make a table. x equals one: negative eight divided by negative two is four. x equals two: negative five divided by negative one is five. x equals five: sixteen divided by two is eight. x equals three — zero over zero, undefined. Now look at the bottom row: x plus three — four, five, eight. Equal everywhere!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x$: $\quad 1,\ \ 2,\ \ 3,\ \ 5$`, color: BLUE },
            { type: 'write', text: r`$\frac{x^2 - 9}{x - 3}$: $\quad 4,\ \ 5,$ undefined, $8$` },
            { type: 'write', text: r`$x + 3$: $\quad 4,\ \ 5,\ \ 6,\ \ 8$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Why is that? Let's factor the numerator: x minus three times x plus three. The numerator and the denominator have the same factor — x minus three. Just as with an ordinary fraction, we cancel it. Only with one condition: x is not equal to three.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{x^2 - 9}{x - 3} = \frac{\cancel{(x - 3)}(x + 3)}{\cancel{x - 3}} = x + 3`,
            },
            { type: 'write', text: r`$x \ne 3$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now on your own. Find the value of x squared minus one, divided by x minus one, when x is four. Calculate directly or simplify first — the answer should come out the same.`,
          board: [{ type: 'write', text: r`$\frac{x^2 - 1}{x - 1}$, $\ x = 4$`, color: RED }],
          check: {
            question: r`The value of $\frac{x^2 - 1}{x - 1}$ at $x = 4$:`,
            choices: ['$5$', '$3$', '$15$', '$4$'],
            answerIndex: 0,
            explanation: r`$\frac{16 - 1}{4 - 1} = \frac{15}{3} = 5$. Or by simplifying: $\frac{(x - 1)(x + 1)}{x - 1} = x + 1 = 5$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
An expression of the form $\frac{P}{Q}$, where $P$ and $Q$ are polynomials and $Q$ is not the zero polynomial, is called a \textbf{rational expression} (an algebraic fraction). The values of the variable that do not make the denominator zero are called the \textbf{allowed values}; together they form the \textbf{domain} of the expression.
\end{definition}
For example, in $\frac{x + 2}{x^2 - 4}$ we need $x^2 - 4 = (x - 2)(x + 2) \ne 0$, so the domain is: $x \ne 2$ and $x \ne -2$.
\begin{theorem}[the fundamental property of a fraction]
If $R \ne 0$, then $\frac{P}{Q} = \frac{P \cdot R}{Q \cdot R}$.
\end{theorem}
\begin{proof}
For each allowed value of the variables, $P$, $Q$, $R$ are numbers ($Q \ne 0$, $R \ne 0$), and for numerical fractions this property is known. So the equality holds for all allowed values.
\end{proof}
\begin{rule}[simplifying]
Factor the numerator and the denominator and divide by a common \emph{factor}. Terms cannot be canceled.
\end{rule}`,
      steps: [
        {
          say: r`Now the precise definition. A fraction whose numerator and denominator are polynomials is called a rational expression. The denominator can't be zero, so every such fraction has allowed values — the values of x that don't make the denominator zero. They form its domain. For example, with the denominator x squared minus four, x can be neither two nor negative two.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A rational expression', color: BLUE },
            { type: 'formula', latex: r`\frac{P}{Q}, \qquad Q \ne 0` },
            { type: 'write', text: r`Domain — the $x$ for which the denominator $\ne 0$` },
            {
              type: 'write',
              text: r`$\frac{x + 2}{x^2 - 4}$: $\ (x - 2)(x + 2) \ne 0$ → $x \ne \pm 2$`,
              color: RED,
            },
          ],
        },
        {
          say: r`The fundamental property: if we multiply or divide the numerator and the denominator by the same nonzero expression, the fraction doesn't change. The proof is simple: for each allowed value of x, it's just an ordinary numerical fraction, and we know the property for numerical fractions.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{P}{Q} = \frac{P \cdot R}{Q \cdot R}, \qquad R \ne 0`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'For each allowed value — an ordinary numerical fraction' },
          ],
        },
        {
          say: r`This gives the rule for simplifying: first factor the numerator and the denominator, then cancel the common factor. Careful — only a factor! Canceling a term is a big mistake; we'll look at it separately later.`,
          board: [
            { type: 'write', text: '1) Factor', color: BLUE },
            { type: 'write', text: '2) Cancel the common factor', color: BLUE },
            { type: 'write', text: 'Only factors cancel!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now you: find the domain of the fraction x plus two over x squared minus four. Look before you simplify!`,
          board: [{ type: 'write', text: r`$\frac{x + 2}{x^2 - 4}$: the domain?`, color: RED }],
          check: {
            question: r`The domain of the fraction $\frac{x + 2}{x^2 - 4}$:`,
            choices: [r`$x \ne 2$`, r`$x \ne -2$`, r`$x \ne 2$ and $x \ne -2$`, r`$x \ne 4$`],
            answerIndex: 2,
            explanation: r`$x^2 - 4 = (x - 2)(x + 2) = 0$ at $x = \pm 2$. After simplifying we're left with $\frac{1}{x - 2}$, but $x = -2$ is still excluded in the original fraction.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[multiplying and dividing]
\[ \frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd}, \qquad \frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} = \frac{ad}{bc}. \]
Before multiplying, factor all the numerators and denominators and cancel.
\end{rule}
\begin{rule}[adding and subtracting]
Factor the denominators; the common denominator is the simplest expression built from the factors of all the denominators (like the LCM for numbers). Rewrite each fraction with the common denominator and add (subtract) the numerators.
\end{rule}
For example: $\frac{1}{x - 2} - \frac{1}{x + 2} = \frac{(x + 2) - (x - 2)}{(x - 2)(x + 2)} = \frac{4}{x^2 - 4}$.`,
      steps: [
        {
          say: r`Now the four operations. Multiplying and dividing work as with ordinary fractions: numerator times numerator, denominator times denominator; to divide, flip the second fraction and multiply. A tip: before multiplying, factor everything and cancel — the expression becomes much simpler.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd}, \qquad \frac{a}{b} \div \frac{c}{d} = \frac{ad}{bc}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`To add and subtract, we need a common denominator. One over x minus two, minus one over x plus two. The common denominator is x minus two times x plus two. The first fraction gets the extra factor x plus two, the second gets x minus two. In the numerator: x plus two minus the quantity x minus two. Watch the signs when you remove the parentheses — we're left with four.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{1}{x - 2} - \frac{1}{x + 2} = \frac{(x + 2) - (x - 2)}{(x - 2)(x + 2)}`,
            },
            { type: 'formula', latex: r`= \frac{x + 2 - x + 2}{x^2 - 4} = \frac{4}{x^2 - 4}` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now on your own: a over a minus b, plus b over b minus a. A tip: b minus a is the negative of a minus b. Make the denominators the same.`,
          board: [{ type: 'formula', latex: r`\frac{a}{a - b} + \frac{b}{b - a} = \ ?` }],
          check: {
            question: r`What is $\frac{a}{a - b} + \frac{b}{b - a}$ ($a \ne b$)?`,
            choices: ['$1$', r`$\frac{a + b}{a - b}$`, '$0$', '$-1$'],
            answerIndex: 0,
            explanation: r`$b - a = -(a - b)$: $\ \frac{a}{a - b} - \frac{b}{a - b} = \frac{a - b}{a - b} = 1$. $\ \frac{a + b}{a - b}$ comes from ignoring the minus in the denominator.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Simplify: $\frac{3x^2 - 6x}{x^2 - 4}$.
\end{example}
\begin{solution}
$\frac{3x(x - 2)}{(x - 2)(x + 2)} = \frac{3x}{x + 2}$ \ ($x \ne \pm 2$).
\end{solution}
\begin{example}
Simplify: $\frac{x^2 + 6x + 9}{x^2 - 9}$.
\end{example}
\begin{solution}
$\frac{(x + 3)^2}{(x - 3)(x + 3)} = \frac{x + 3}{x - 3}$ \ ($x \ne \pm 3$).
\end{solution}
\begin{example}
Multiply: $\frac{x^2 - 1}{2x} \cdot \frac{4x^2}{x + 1}$.
\end{example}
\begin{solution}
$\frac{(x - 1)(x + 1) \cdot 4x^2}{2x \cdot (x + 1)} = 2x(x - 1)$ \ ($x \ne 0$, $x \ne -1$).
\end{solution}
\begin{example}
Subtract: $\frac{x}{x - 3} - \frac{6x}{x^2 - 9}$.
\end{example}
\begin{solution}
The common denominator is $(x - 3)(x + 3)$: $\ \frac{x(x + 3) - 6x}{(x - 3)(x + 3)} = \frac{x^2 - 3x}{(x - 3)(x + 3)} = \frac{x(x - 3)}{(x - 3)(x + 3)} = \frac{x}{x + 3}$.
\end{solution}
\begin{example}[exam level]
Simplify and evaluate at $x = 0.5$: $\left(\frac{1}{x - 2} - \frac{1}{x + 2}\right) \cdot \frac{x^2 - 4}{x}$.
\end{example}
\begin{solution}
The parentheses: $\frac{4}{x^2 - 4}$ (we found this in the method section). $\ \frac{4}{x^2 - 4} \cdot \frac{x^2 - 4}{x} = \frac{4}{x}$. $\ x = 0.5$: $\ \frac{4}{0.5} = 8$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: three x squared minus six x over x squared minus four. Factor three x out of the numerator: three x times x minus two. The denominator is a difference of squares. The common factor x minus two cancels: we're left with three x over x plus two.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`1)\ \ \frac{3x^2 - 6x}{x^2 - 4} = \frac{3x\cancel{(x - 2)}}{\cancel{(x - 2)}(x + 2)} = \frac{3x}{x + 2}`,
            },
            { type: 'write', text: r`$x \ne \pm 2$`, color: RED },
          ],
        },
        {
          say: r`The second: x squared plus six x plus nine over x squared minus nine. The numerator is a perfect square, the denominator is a difference of squares. Factor and simplify.`,
          board: [{ type: 'formula', latex: r`2)\ \ \frac{x^2 + 6x + 9}{x^2 - 9} = \ ?` }],
          check: {
            question: r`Simplify $\frac{x^2 + 6x + 9}{x^2 - 9}$:`,
            choices: [
              r`$\frac{x + 3}{x - 3}$`,
              r`$\frac{x - 3}{x + 3}$`,
              r`$(x + 3)^2$`,
              r`$-\frac{6x}{9}$`,
            ],
            answerIndex: 0,
            explanation: r`$\frac{(x + 3)^2}{(x - 3)(x + 3)} = \frac{x + 3}{x - 3}$. $\ -\frac{6x}{9}$ comes from the mistake of "canceling" terms.`,
          },
        },
        {
          say: r`The third is multiplication. Factor x squared minus one: x minus one times x plus one. Now x plus one cancels, and four x squared over two x simplifies to two x. The answer is two x times x minus one. The fourth is subtraction: the common denominator is x minus three times x plus three. In the numerator, x squared plus three x minus six x, that is, x times x minus three. It cancels again: x over x plus three.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`3)\ \ \frac{(x - 1)(x + 1)}{2x} \cdot \frac{4x^2}{x + 1} = 2x(x - 1)`,
            },
            {
              type: 'formula',
              latex: r`4)\ \ \frac{x(x + 3) - 6x}{(x - 3)(x + 3)} = \frac{x(x - 3)}{(x - 3)(x + 3)} = \frac{x}{x + 3}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level example. Inside the parentheses is what we solved in the method section: four over x squared minus four. We multiply it by x squared minus four over x. The x squared minus four cancels — we're left with four over x. Now the calculation is very easy.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`5)\ \ \left(\frac{1}{x - 2} - \frac{1}{x + 2}\right) \cdot \frac{x^2 - 4}{x}`,
            },
            {
              type: 'formula',
              latex: r`= \frac{4}{x^2 - 4} \cdot \frac{x^2 - 4}{x} = \frac{4}{x}`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now evaluate it yourself: x equals zero point five. First check: is this value allowed — is x different from zero, two and negative two?`,
          board: [{ type: 'write', text: r`$\frac{4}{x}$, $\ x = 0.5$: $\ = \ ?$`, color: RED }],
          check: {
            question: r`The value of the expression at $x = 0.5$:`,
            choices: ['$8$', '$2$', '$4$', r`$0.5$`],
            answerIndex: 0,
            explanation: r`$x = 0.5$ is allowed ($x \ne 0, \pm 2$). $\ \frac{4}{0.5} = 8$. $\ 2$ comes from multiplying $4 \cdot 0.5$ by mistake.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Canceling terms: "$\frac{x + 3}{3} = x$", "$\frac{x^2 + 4}{x + 2} = x + 2$" are \emph{wrong}. Simplifying means dividing by a common \emph{factor}. Check: at $x = 1$, $\frac{1 + 3}{3} = \frac{4}{3} \ne 1$.
\end{remark}
\begin{remark}[mistake 2]
Forgetting the domain. $\frac{x^2 - 9}{x - 3} = x + 3$ only for $x \ne 3$: at $x = 3$ the left side is undefined. The domain is found from the \emph{original} expression.
\end{remark}
\begin{remark}[mistake 3]
Losing the minus in front of parentheses when subtracting: in $\frac{x}{x - 1} - \frac{x - 1}{x - 1}$ the numerator is \emph{not} "$x - x - 1$", but $x - (x - 1) = x - x + 1 = 1$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The most frequent one is canceling a term. If you divide x plus three by three, you don't get x! You can only cancel a factor. To convince yourself, plug in a number: if x is one, four divided by three is not one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{x + 3}{3} = x$ ✗`, color: RED },
            { type: 'write', text: r`$\frac{x^2 + 4}{x + 2} = x + 2$ ✗`, color: RED },
            { type: 'write', text: r`Check: $x = 1$: $\ \frac{4}{3} \ne 1$`, color: RED },
            { type: 'write', text: 'Only factors cancel!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The second mistake is forgetting the domain. After simplifying, the denominator may disappear, but the restriction stays: x squared minus nine over x minus three is x plus three, but only when x is not three. The third mistake is the minus in front of parentheses when subtracting: it changes the sign of every term inside the parentheses.`,
          board: [
            { type: 'write', text: r`$\frac{x^2 - 9}{x - 3} = x + 3$, $\ x \ne 3$!`, color: BLUE },
            { type: 'write', text: r`$x - (x - 1) = x - x - 1$ ✗`, color: RED },
            { type: 'write', text: r`$x - (x - 1) = x - x + 1 = 1$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Let's test ourselves. Of these four simplifications, only one is correct. In each one — did a factor cancel, or a term?`,
          board: [{ type: 'write', text: 'Which simplification is correct?', color: RED }],
          check: {
            question: 'Which simplification is correct?',
            choices: [
              r`$\frac{x + 5}{5} = x + 1$`,
              r`$\frac{x^2 - 25}{x - 5} = x + 5$, $\ x \ne 5$`,
              r`$\frac{x^2 + 9}{x + 3} = x + 3$`,
              r`$\frac{2x + 1}{2x} = 1$`,
            ],
            answerIndex: 1,
            explanation: r`$x^2 - 25 = (x - 5)(x + 5)$ — the common factor $x - 5$ cancels. In the others, terms were "canceled": for example, $\frac{x + 5}{5} = \frac{x}{5} + 1$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item A rational expression $\frac{P}{Q}$: for the allowed values $Q \ne 0$; the domain is found from the original expression.
\item The fundamental property: $\frac{P}{Q} = \frac{PR}{QR}$ ($R \ne 0$).
\item Simplifying: first factor, then divide by the common factor.
\item Multiplying and dividing work as with ordinary fractions; adding and subtracting use a common denominator.
\item Terms cannot be canceled; a minus in front of parentheses affects every term.
\end{itemize}
\textbf{Next topics:} rational equations, the function $y = \frac{k}{x}$, properties of square roots.`,
      steps: [
        {
          say: r`Let's sum up. A rational expression is a fraction whose numerator and denominator are polynomials; the denominator can't be zero. Every job starts with factoring. When simplifying, only factors cancel. To add and subtract, we find a common denominator.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`\frac{P}{Q} = \frac{PR}{QR} \quad (R \ne 0)` },
            { type: 'write', text: '1) factor, 2) cancel' },
            { type: 'write', text: 'The domain — from the original expression', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Rational expressions are the basis of the topics that follow: rational equations, the hyperbola, and later limits and derivatives. In the exercises, don't forget two rules: factor before you cancel, and write down the domain. Good luck!`,
          board: [
            { type: 'write', text: 'Next: rational equations' },
            { type: 'write', text: 'Factor first, then cancel!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
