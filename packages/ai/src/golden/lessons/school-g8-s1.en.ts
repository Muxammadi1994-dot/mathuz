import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 8. Algebraic fractions (simplifying, operations) and square roots (properties, simplifying surds) — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s1',
  locale: 'en',
  grade: 8,
  plan: {
    title: 'Algebraic fractions and square roots',
    objectives: [
      'Find the values for which an algebraic fraction is defined and simplify it by factorising',
      'Add, subtract, multiply and divide algebraic fractions',
      r`Use the definition and properties of the square root, including $\sqrt{a^2} = |a|$`,
      'Take a factor out from under the square root sign and add like surds',
      'Rationalise the denominator',
    ],
    prerequisites: [
      'Ordinary fractions and their basic property',
      'Special products: $a^2 - b^2 = (a - b)(a + b)$',
      'Factorising polynomials',
      'The absolute value of a number',
    ],
    durationMin: 34,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: fractions and the difference of two squares',
        goal: 'Refresh the basic property of fractions and the formula a² − b²',
        keyPoints: [
          'The numerator and the denominator can be divided by the same number',
          'a² − b² = (a − b)(a + b)',
        ],
        exampleIdeas: ['18/24 = 3/4', 'x² − 9 = (x − 3)(x + 3)'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this? A big expression — just one number',
        goal: 'Show that a long expression can turn into a simple number when simplified',
        keyPoints: ['(3/(x−3) + 3/(x+3)) · (x²−9)/x = 6', 'It does not depend on x!'],
        exampleIdeas: ['x = 1: −3/2 + 3/4 = −3/4; −8 · (−3/4) = 6'],
      },
      {
        id: 'fractions',
        kind: 'define',
        title: 'Algebraic fractions and simplifying them',
        goal: 'Definition, the values for which it is defined, the basic property, simplifying',
        keyPoints: [
          'A fraction whose numerator and denominator are polynomials',
          'The denominator must not be zero',
          'Simplifying: factorise first',
        ],
        exampleIdeas: ['(x+1)/(x−3): x ≠ 3', '(x² − 9)/(x + 3) = x − 3'],
      },
      {
        id: 'operations',
        kind: 'method',
        title: 'Operations with algebraic fractions',
        goal: 'Adding/subtracting with a common denominator, multiplying and dividing',
        keyPoints: [
          'Write the fractions over a common denominator',
          'When subtracting, put the second numerator in brackets',
          'Dividing means multiplying by the reciprocal',
        ],
        exampleIdeas: ['1/(x−2) − 1/(x+2) = 4/(x²−4)', '(a²−4)/(3a) ÷ (a+2)/(6a²) = 2a(a−2)'],
      },
      {
        id: 'roots',
        kind: 'define',
        title: 'The square root and its properties',
        goal: 'Definition, properties and √(a²) = |a|',
        keyPoints: [
          '√a is the non-negative number whose square is a',
          '√(ab) = √a·√b, √(a/b) = √a/√b',
          '√(a²) = |a|',
        ],
        exampleIdeas: ['√49 = 7', '√((−7)²) = 7'],
      },
      {
        id: 'roots-method',
        kind: 'method',
        title: 'Simplifying surds',
        goal: 'Taking a factor out, adding like surds, rationalising the denominator',
        keyPoints: [
          'Split off the largest perfect square under the root',
          'For like surds, add the coefficients',
          '(√a + √b)(√a − √b) = a − b',
        ],
        exampleIdeas: ['√72 = 6√2', '√12 + √27 = 5√3', '1/(√3 + √2) = √3 − √2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to olympiad level',
        goal: 'A staircase: simplifying → subtracting → a big expression → absolute value → telescoping sum',
        keyPoints: [
          'Simplifying a fraction and stating where it is defined',
          'Proving the expression from the motivation',
          '√((3 − √10)²)',
          'Rationalising the denominators to work out a sum',
        ],
        exampleIdeas: [
          '(x² − 9)/(x² + 3x) = (x − 3)/x',
          '= 6',
          '√10 − 3',
          '1/(√2+1) + 1/(√3+√2) + 1/(2+√3) = 1',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Cancelling a term of a sum',
          'Not changing the signs when subtracting',
          'Writing √(a + b) = √a + √b',
          'Forgetting the absolute value: √(a²) = a',
        ],
        exampleIdeas: ['(x + 3)/x ≠ 3', '√(9 + 16) ≠ 7'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the key ideas together and link them to the next topics',
        keyPoints: [
          'An algebraic fraction is defined for the values where its denominator is not zero; to simplify it, we factorise the numerator and the denominator.',
          'We add and subtract fractions by writing them over a common denominator, and we multiply and divide them just like ordinary fractions.',
          r`The square root is a non-negative number, $\sqrt{a^2} = |a|$; simplifying surds is needed all the time in quadratic equations and the Pythagorean theorem.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{property}[the basic property of a fraction]
The numerator and the denominator of a fraction can be multiplied or divided by the same non-zero number:
\[ \frac{a}{b} = \frac{a \cdot k}{b \cdot k}, \qquad k \ne 0. \]
\end{property}
For example, $\frac{18}{24} = \frac{3 \cdot 6}{4 \cdot 6} = \frac{3}{4}$: simplifying means dividing by a common \emph{factor}.
\begin{property}[difference of two squares]
\[ a^2 - b^2 = (a - b)(a + b). \]
\end{property}
For example, $x^2 - 9 = (x - 3)(x + 3)$.`,
      steps: [
        {
          say: r`Hello! Today we have two important topics: algebraic fractions and square roots. First let's recall ordinary fractions. To simplify eighteen twenty-fourths, we divide the numerator and the denominator by their common factor, 6.`,
          board: [
            { type: 'write', text: 'The basic property of a fraction', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{18}{24} = \frac{3 \cdot 6}{4 \cdot 6} = \frac{3}{4}`,
            },
          ],
        },
        {
          say: r`Notice: we divided by a factor. That will be very important today. The second reminder is the difference of two squares: a squared minus b squared equals a minus b times a plus b.`,
          board: [
            { type: 'formula', latex: r`a^2 - b^2 = (a - b)(a + b)` },
            { type: 'box', color: RED },
            { type: 'write', text: '$x^2 - 9 = (x - 3)(x + 3)$' },
          ],
          check: {
            question: r`Factorise $x^2 - 25$.`,
            choices: ['$(x - 5)(x + 5)$', '$(x - 5)^2$', '$(x - 25)(x + 1)$'],
            answerIndex: 0,
            explanation: r`$25 = 5^2$, so $x^2 - 5^2 = (x - 5)(x + 5)$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Look at this expression:
\[ \left(\frac{3}{x - 3} + \frac{3}{x + 3}\right) \cdot \frac{x^2 - 9}{x}. \]
For $x = 1$: $\left(-\frac{3}{2} + \frac{3}{4}\right) \cdot \frac{-8}{1} = -\frac{3}{4} \cdot (-8) = 6$.
For $x = 5$: $\left(\frac{3}{2} + \frac{3}{8}\right) \cdot \frac{16}{5} = \frac{15}{8} \cdot \frac{16}{5} = 6$.
We got $6$ twice. Is that a coincidence? Once we've learned to work with algebraic fractions, we'll prove that this expression \emph{always} equals $6$.`,
      steps: [
        {
          say: r`Now an interesting puzzle. The expression on the board looks really long. Let's put 1 in place of x. Inside the brackets, minus three halves plus three quarters — that's minus three quarters. Multiply it by minus 8 — and we get 6!`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\left(\frac{3}{x - 3} + \frac{3}{x + 3}\right) \cdot \frac{x^2 - 9}{x}`,
            },
            { type: 'write', text: r`$x = 1$: $-\frac{3}{4} \cdot (-8) = 6$`, color: BLUE },
          ],
        },
        {
          say: r`Now let's put in x equals 5: inside the brackets we get fifteen eighths, and the other factor is sixteen fifths. The result — 6 again! It looks as if the expression doesn't depend on x at all. Why? Today's lesson will give us the answer.`,
          board: [
            { type: 'write', text: r`$x = 5$: $\frac{15}{8} \cdot \frac{16}{5} = 6$`, color: BLUE },
            { type: 'write', text: 'Always $6$? Why?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. fractions */
    {
      materialLatex: r`\begin{definition}
A fraction whose numerator and denominator are polynomials is called an \textbf{algebraic fraction}, for example $\frac{x + 1}{x - 3}$.
\end{definition}
Values that make the denominator zero are not allowed: for $\frac{x + 1}{x - 3}$ we need $x \ne 3$. This condition tells us where the fraction is \textbf{defined}.
\begin{rule}
To simplify an algebraic fraction:
\begin{enumerate}
\item factorise the numerator and the denominator;
\item cancel the common \textbf{factor};
\item write down where the fraction is defined (the excluded values).
\end{enumerate}
\end{rule}
\begin{example}
$\frac{x^2 - 9}{x + 3} = \frac{(x - 3)(x + 3)}{x + 3} = x - 3$, \quad $x \ne -3$.
\end{example}`,
      steps: [
        {
          say: r`A fraction whose numerator and denominator are polynomials is called an algebraic fraction. For example, x plus 1 over x minus 3. We can't divide by zero, so x can't be 3. We always write this down.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Algebraic fraction', color: BLUE },
            { type: 'formula', latex: r`\frac{x + 1}{x - 3}, \qquad x \ne 3` },
          ],
          check: {
            question: r`For which values is the fraction $\frac{2x}{x^2 - 4}$ undefined?`,
            choices: ['$x = 2$ and $x = -2$', '$x = 0$', '$x = 4$', 'only $x = 2$'],
            answerIndex: 0,
            explanation: r`The denominator $x^2 - 4 = (x - 2)(x + 2)$ is zero when $x = 2$ or $x = -2$.`,
          },
        },
        {
          say: r`Now simplifying. Just like with ordinary fractions, we divide by a common factor. But first we have to spot it! Look: x squared minus 9 is x minus 3 times x plus 3. Now we cancel x plus 3.`,
          board: [
            { type: 'formula', latex: r`\frac{x^2 - 9}{x + 3} = \frac{(x - 3)(x + 3)}{x + 3}` },
            { type: 'write', text: r`$= x - 3$, $x \ne -3$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The rule: factorise first, then cancel. You can only cancel a factor, never a term! We'll talk about this again in the mistakes section.`,
          board: [
            { type: 'write', text: '1) Factorise', color: RED },
            { type: 'write', text: '2) Cancel the common factor', color: RED },
          ],
          check: {
            question: r`Simplify $\frac{x^2 - 25}{x + 5}$.`,
            choices: ['$x - 5$', '$x + 5$', '$x - 20$', '$x^2 - 5$'],
            answerIndex: 0,
            explanation: r`$\frac{(x - 5)(x + 5)}{x + 5} = x - 5$ ($x \ne -5$).`,
          },
        },
      ],
    },
    /* 4. operations */
    {
      materialLatex: r`\begin{rule}
To add or subtract algebraic fractions with different denominators, we write them over a \textbf{common denominator}:
\[ \frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}. \]
Multiplying and dividing:
\[ \frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd}, \qquad \frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}. \]
\end{rule}
\begin{example}
$\frac{1}{x - 2} - \frac{1}{x + 2} = \frac{(x + 2) - (x - 2)}{(x - 2)(x + 2)} = \frac{4}{x^2 - 4}$.
\end{example}
\begin{example}
$\frac{a^2 - 4}{3a} \div \frac{a + 2}{6a^2} = \frac{(a - 2)(a + 2)}{3a} \cdot \frac{6a^2}{a + 2} = 2a(a - 2)$.
\end{example}`,
      steps: [
        {
          say: r`Operations with algebraic fractions work just like with ordinary fractions. To add and subtract, we use a common denominator. An example: one over x minus 2, minus one over x plus 2. The common denominator is the product of the two denominators.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Adding and subtracting', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{1}{x - 2} - \frac{1}{x + 2} = \frac{(x + 2) - (x - 2)}{(x - 2)(x + 2)}`,
            },
          ],
        },
        {
          say: r`Look, I put the second numerator in brackets — that's really important. Expanding the brackets: x plus 2 minus x plus 2, that's 4. The denominator is x squared minus 4. The answer: four over x squared minus four.`,
          board: [
            { type: 'formula', latex: r`= \frac{x + 2 - x + 2}{x^2 - 4} = \frac{4}{x^2 - 4}` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`To multiply, we multiply numerator by numerator and denominator by denominator. To divide, we flip the second fraction and multiply. Always factorise first — then lots of things cancel.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Dividing — multiply by the reciprocal', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{a^2 - 4}{3a} \div \frac{a + 2}{6a^2} = \frac{(a - 2)(a + 2)}{3a} \cdot \frac{6a^2}{a + 2}`,
            },
            { type: 'write', text: '$= 2a(a - 2)$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 5. roots */
    {
      materialLatex: r`\begin{definition}
The \textbf{square root} of a number $a \ge 0$ is the \textbf{non-negative} number whose square is $a$; it is written $\sqrt{a}$.
\end{definition}
For example, $\sqrt{49} = 7$, because $7 \ge 0$ and $7^2 = 49$. A negative number has no square root.
\begin{property}
For $a \ge 0$, $b \ge 0$:
\[ \sqrt{ab} = \sqrt{a} \cdot \sqrt{b}, \qquad \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}\ (b > 0), \qquad (\sqrt{a})^2 = a. \]
For any $a$, $\sqrt{a^2} = |a|$.
\end{property}
\begin{example}
$\sqrt{(-7)^2} = \sqrt{49} = 7 = |-7|$.
\end{example}`,
      steps: [
        {
          say: r`Now the second topic — the square root. The square root of a number a is the non-negative number whose square is a. For example, the square root of 49 is 7, because 7 is non-negative and its square is 49.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The square root', color: BLUE },
            { type: 'formula', latex: r`\sqrt{a} = b \iff b \ge 0,\ b^2 = a` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\sqrt{49} = 7$, $\sqrt{0.25} = 0.5$` },
          ],
        },
        {
          say: r`Properties of the root: the root of a product equals the product of the roots, and the root of a quotient equals the quotient of the roots. For example, the root of 4 times 25 is 2 times 5, that's 10.`,
          board: [
            {
              type: 'formula',
              latex: r`\sqrt{ab} = \sqrt{a} \cdot \sqrt{b}, \quad \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}`,
            },
            { type: 'write', text: r`$\sqrt{4 \cdot 25} = 2 \cdot 5 = 10$` },
          ],
        },
        {
          say: r`And the trickiest property: the square root of a squared equals the absolute value of a. Why? The root is always non-negative, but a can be negative. For example, minus 7 squared is 49, and its root is 7 — not minus 7!`,
          board: [
            { type: 'formula', latex: r`\sqrt{a^2} = |a|` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\sqrt{(-7)^2} = \sqrt{49} = 7$`, color: GREEN },
          ],
          check: {
            question: r`What is $\sqrt{(-12)^2}$?`,
            choices: ['$12$', '$-12$', '$144$', 'it does not exist'],
            answerIndex: 0,
            explanation: r`$\sqrt{a^2} = |a|$: $\sqrt{(-12)^2} = \sqrt{144} = 12$. A square root is never negative.`,
          },
        },
      ],
    },
    /* 6. roots-method */
    {
      materialLatex: r`\begin{rule}[taking a factor out of the root]
Split off the largest perfect square from the number under the root: $\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$.
\end{rule}
\textbf{Like surds} (with the same number under the root) are added by adding their coefficients:
\[ \sqrt{12} + \sqrt{27} = 2\sqrt{3} + 3\sqrt{3} = 5\sqrt{3}. \]
\begin{rule}[rationalising the denominator]
To get rid of $\sqrt{a} + \sqrt{b}$ in the denominator, we multiply the numerator and the denominator by the \emph{conjugate} $\sqrt{a} - \sqrt{b}$: $(\sqrt{a} + \sqrt{b})(\sqrt{a} - \sqrt{b}) = a - b$.
\end{rule}
\begin{example}
$\frac{1}{\sqrt{3} + \sqrt{2}} = \frac{\sqrt{3} - \sqrt{2}}{(\sqrt{3} + \sqrt{2})(\sqrt{3} - \sqrt{2})} = \frac{\sqrt{3} - \sqrt{2}}{3 - 2} = \sqrt{3} - \sqrt{2}$.
\end{example}`,
      steps: [
        {
          say: r`Now let's simplify surds. How can we write root 72 more simply? We split off the largest perfect square inside 72: 36 times 2. Root 36 is 6, so the result is six root two.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Taking a factor out', color: BLUE },
            { type: 'write', text: r`$\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$`, color: GREEN },
          ],
          check: {
            question: r`Simplify $\sqrt{48}$.`,
            choices: [r`$4\sqrt{3}$`, r`$16\sqrt{3}$`, r`$2\sqrt{6}$`, r`$3\sqrt{4}$`],
            answerIndex: 0,
            explanation: r`$48 = 16 \cdot 3$, so $\sqrt{48} = \sqrt{16} \cdot \sqrt{3} = 4\sqrt{3}$.`,
          },
        },
        {
          say: r`This method helps us add surds. We can't add root 12 and root 27 directly. But they are two root three and three root three — like surds! Just like 2x plus 3x: five root three.`,
          board: [
            { type: 'write', text: r`$\sqrt{12} + \sqrt{27} = 2\sqrt{3} + 3\sqrt{3}$` },
            { type: 'write', text: r`$= 5\sqrt{3}$`, color: GREEN },
          ],
        },
        {
          say: r`The last method is rationalising the denominator. The denominator is root three plus root two. We multiply the numerator and the denominator by root three minus root two. The denominator becomes a difference of squares: 3 minus 2, that's 1!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Rationalising the denominator', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{1}{\sqrt{3} + \sqrt{2}} = \frac{\sqrt{3} - \sqrt{2}}{3 - 2} = \sqrt{3} - \sqrt{2}`,
            },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Simplify the fraction $\frac{x^2 - 9}{x^2 + 3x}$.
\end{example}
\begin{solution}
$\frac{(x - 3)(x + 3)}{x(x + 3)} = \frac{x - 3}{x}$, \quad $x \ne 0$, $x \ne -3$.
\end{solution}
\begin{example}
Prove that $\left(\frac{3}{x - 3} + \frac{3}{x + 3}\right) \cdot \frac{x^2 - 9}{x} = 6$.
\end{example}
\begin{solution}
Inside the brackets: $\frac{3(x + 3) + 3(x - 3)}{(x - 3)(x + 3)} = \frac{6x}{x^2 - 9}$. Multiply: $\frac{6x}{x^2 - 9} \cdot \frac{x^2 - 9}{x} = 6$ ($x \ne 0, \pm 3$).
\end{solution}
\begin{example}
Simplify $\sqrt{(3 - \sqrt{10})^2}$.
\end{example}
\begin{solution}
$\sqrt{a^2} = |a|$ and $3 = \sqrt{9} < \sqrt{10}$, so $|3 - \sqrt{10}| = \sqrt{10} - 3$.
\end{solution}
\begin{example}[olympiad level]
Calculate $\frac{1}{\sqrt{2} + 1} + \frac{1}{\sqrt{3} + \sqrt{2}} + \frac{1}{2 + \sqrt{3}}$.
\end{example}
\begin{solution}
Rationalise each denominator: $(\sqrt{2} - 1) + (\sqrt{3} - \sqrt{2}) + (2 - \sqrt{3}) = 2 - 1 = 1$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. First: x squared minus 9 over x squared plus 3x. We factorise the numerator as a difference of squares, and take x out of the denominator. The common factor x plus 3 cancels.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Simplify', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{x^2 - 9}{x^2 + 3x} = \frac{(x - 3)(x + 3)}{x(x + 3)} = \frac{x - 3}{x}`,
            },
            { type: 'write', text: r`$x \ne 0$, $x \ne -3$`, color: RED },
          ],
        },
        {
          say: r`Second — the puzzle from the start of the lesson. We put the brackets over a common denominator: the numerator is 3x plus 9 plus 3x minus 9, that's 6x. Then when we multiply by x squared minus 9, everything cancels and 6 is left!`,
          board: [
            { type: 'write', text: '2) Solving the puzzle', color: BLUE },
            { type: 'formula', latex: r`\frac{3(x + 3) + 3(x - 3)}{x^2 - 9} = \frac{6x}{x^2 - 9}` },
            { type: 'formula', latex: r`\frac{6x}{x^2 - 9} \cdot \frac{x^2 - 9}{x} = 6` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Third — watch the absolute value. Under the root we have 3 minus root 10, squared. That equals the absolute value. 3 is root 9, which is less than root 10, so the expression inside is negative. The absolute value flips the sign: root 10 minus 3.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $\sqrt{(3 - \sqrt{10})^2} = |3 - \sqrt{10}|$`,
              color: BLUE,
            },
            { type: 'write', text: r`$3 = \sqrt{9} < \sqrt{10}$ → inside is negative` },
            { type: 'write', text: r`$= \sqrt{10} - 3$`, color: GREEN },
          ],
          check: {
            question: r`What is $\sqrt{(2 - \sqrt{5})^2}$?`,
            choices: [r`$\sqrt{5} - 2$`, r`$2 - \sqrt{5}$`, r`$2 + \sqrt{5}$`],
            answerIndex: 0,
            explanation: r`$2 = \sqrt{4} < \sqrt{5}$, so $2 - \sqrt{5} < 0$ and $|2 - \sqrt{5}| = \sqrt{5} - 2$.`,
          },
        },
        {
          say: r`And olympiad level: the sum of three fractions. We rationalise each denominator: root two minus one, root three minus root two, two minus root three. When we add them, the middle terms cancel each other out and only 2 minus 1 is left — the answer is 1!`,
          board: [
            { type: 'write', text: '4) Olympiad:', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{1}{\sqrt{2} + 1} + \frac{1}{\sqrt{3} + \sqrt{2}} + \frac{1}{2 + \sqrt{3}}`,
            },
            {
              type: 'formula',
              latex: r`= (\sqrt{2} - 1) + (\sqrt{3} - \sqrt{2}) + (2 - \sqrt{3}) = 1`,
            },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Rationalise the denominator of $\frac{1}{\sqrt{5} + 2}$.`,
            choices: [r`$\sqrt{5} - 2$`, r`$\sqrt{5} + 2$`, r`$\frac{\sqrt{5} - 2}{3}$`],
            answerIndex: 0,
            explanation: r`$(\sqrt{5} + 2)(\sqrt{5} - 2) = 5 - 4 = 1$, so the fraction equals $\sqrt{5} - 2$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Cancelling a term of a sum: $\frac{x + 3}{x} \ne 3$. You can only cancel \textbf{factors}. Check: for $x = 1$ we get $\frac{4}{1} = 4 \ne 3$.
\end{remark}
\begin{remark}[Mistake 2]
Not putting the second numerator in brackets when subtracting: $\frac{x + 2}{d} - \frac{x - 2}{d} = \frac{x + 2 - x - 2}{d}$ is \emph{wrong}. Correct: $\frac{(x + 2) - (x - 2)}{d} = \frac{4}{d}$.
\end{remark}
\begin{remark}[Mistake 3]
Writing $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$: $\sqrt{9 + 16} = 5$, but $\sqrt{9} + \sqrt{16} = 7$.
\end{remark}
\begin{remark}[Mistake 4]
Forgetting the absolute value and writing $\sqrt{a^2} = a$: $\sqrt{(-5)^2} = 5$, not $-5$.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: in x plus 3 over x, "cancelling" the x's and writing 3. That's wrong! Here x is a term, not a factor. Check it: when x equals 1 the fraction equals 4, not 3.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{x + 3}{x} = 3$ ✗`, color: RED },
            { type: 'write', text: r`$x = 1$: $\frac{4}{1} = 4 \ne 3$`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake: not changing the signs of the second numerator when subtracting. It's not minus x minus 2, it's minus the bracket x minus 2, that is, minus x plus 2. That's why you should always put the second numerator in brackets.`,
          board: [
            { type: 'write', text: '$x + 2 - x - 2 = 0$ ✗', color: RED },
            { type: 'write', text: '$(x + 2) - (x - 2) = 4$ ✓', color: GREEN },
          ],
        },
        {
          say: r`The third and fourth mistakes are with roots. The root of a sum is not the sum of the roots: root 25 is 5, but 3 plus 4 is 7. And the root of a squared equals the absolute value, not a itself. Let's check!`,
          board: [
            { type: 'write', text: r`$\sqrt{9 + 16} = 5 \ne 3 + 4$`, color: RED },
            { type: 'write', text: r`$\sqrt{a^2} = |a|$, not $a$!`, color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: 'Which equation is correct?',
            choices: [
              r`$\frac{2x + 6}{x + 3} = 2$`,
              r`$\frac{x + 6}{x} = 6$`,
              r`$\sqrt{x^2 + 9} = x + 3$`,
            ],
            answerIndex: 0,
            explanation: r`$2x + 6 = 2(x + 3)$ — the common factor $x + 3$ cancels ($x \ne -3$). In the others a term has been cancelled.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item An algebraic fraction is defined where its denominator is not zero.
\item Simplifying: factorise, then divide by the common \textbf{factor}.
\item $\frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}$; dividing means multiplying by the reciprocal.
\item $\sqrt{a} \ge 0$; $\sqrt{ab} = \sqrt{a}\sqrt{b}$; $\sqrt{a^2} = |a|$.
\item $\sqrt{72} = 6\sqrt{2}$; $\frac{1}{\sqrt{a} + \sqrt{b}} = \frac{\sqrt{a} - \sqrt{b}}{a - b}$.
\end{itemize}
\textbf{Next topics:} quadratic equations (the square root of the discriminant), rational equations and the Pythagorean theorem.`,
      steps: [
        {
          say: r`Let's sum up. Algebraic fractions follow the rules of ordinary fractions: to simplify, we factorise first; to add, we use a common denominator. Don't forget the values that make the denominator zero.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'Simplifying: factorise first' },
            { type: 'formula', latex: r`\frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}` },
          ],
        },
        {
          say: r`A square root is a non-negative number, so the root of a squared is the absolute value of a. Taking factors out and rationalising denominators will be needed all the time in the next topic — quadratic equations. Do your homework — good luck!`,
          board: [
            { type: 'formula', latex: r`\sqrt{a^2} = |a|, \quad \sqrt{ab} = \sqrt{a}\sqrt{b}` },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
