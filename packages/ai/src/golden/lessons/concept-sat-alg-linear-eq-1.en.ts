import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 7. Concept lesson: linear equations in one variable — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s1',
  conceptId: 'sat-alg-linear-eq-1',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'Linear Equations in One Variable',
    objectives: [
      'Explain the ideas of an equation, a root and equivalent equations',
      'Use equivalent transformations to bring a linear equation to the form ax = b',
      'Justify how the number of solutions of ax = b depends on a and b',
      'Solve and check linear equations with parentheses, fractions and decimals',
      'Turn word problems and problems with a parameter into a linear equation',
    ],
    prerequisites: [
      'Operations with rational numbers',
      'Expanding parentheses, combining like terms',
      'LCM',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: an equation and its root',
        goal: 'Review what a root of an equation is and how to check it',
        keyPoints: [
          'A root is a number that turns the equation into a true statement',
          'Checking by substitution',
        ],
        exampleIdeas: ['2x + 1 = 7, x = 3', '3x − 5 = 7, x = 4'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Guessing is not enough',
        goal: 'Show that instead of random guessing we need a general method',
        keyPoints: [
          'The notebook price problem',
          'With fractions and large numbers, guessing fails',
        ],
        exampleIdeas: ['3x + 5000 = 14 000'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'The balance method',
        goal: 'Discover the idea of doing the same thing to both pans of a balance',
        keyPoints: [
          'Subtract the same number from both sides',
          'Divide both sides by the same number',
        ],
        exampleIdeas: ['3x + 2 = 11', '5x − 4 = 2x + 8', '4x + 1 = 2x + 9'],
      },
      {
        id: 'define',
        kind: 'theorem',
        title: 'Definition, equivalent transformations and the number of solutions',
        goal: 'Fully analyze the number of solutions of ax = b',
        keyPoints: [
          'Definition of a linear equation: ax = b',
          'Equivalent transformations: adding, multiplying by a nonzero number',
          'a ≠ 0: one root x = b/a',
          'a = 0, b = 0: infinitely many; a = 0, b ≠ 0: no solutions',
        ],
        exampleIdeas: ['2x + 3 = 2x + 5 — no solutions'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'The solving algorithm',
        goal: 'Show the six-step algorithm on an example with parentheses',
        keyPoints: [
          'Expand the parentheses',
          'Clear the denominators',
          'Move terms across (the sign changes)',
          'Combine like terms, divide, check',
        ],
        exampleIdeas: ['3(x − 2) = 5 − (x + 3)', '2(x + 1) = x + 7'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'A ladder: simple → with fractions → with decimals → word problem → with a parameter',
        keyPoints: [
          '7x − 3 = 4x + 12',
          '(x + 3)/4 − (x − 1)/6 = 1',
          '0.2(x − 5) = 0.5x − 4',
          'Three consecutive numbers',
          '(a − 2)x = a² − 4',
        ],
        exampleIdeas: ['x = 5', 'x = 1', 'x = 10', '28, 29, 30', 'a = 2'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Understand mistakes with signs and denominators',
        keyPoints: [
          'Not changing the sign when moving a term',
          'Applying the minus in front of a fraction only to the first term of the numerator',
          'Writing 0 · x = 5 as "x = 0"',
        ],
        exampleIdeas: ['5x − 3 = 2x + 9', '(x − 1)/2 − (x + 1)/3 = 1'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull together the main ideas',
        keyPoints: [
          'Equivalent transformations bring a linear equation to the form ax = b.',
          'If a ≠ 0, the only root is x = b/a; if a = 0, there are either no solutions or infinitely many.',
          'Check every solution by substituting it into the original equation.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
An equality containing an unknown number denoted by a letter is called an \textbf{equation}. A value of the unknown that turns the equation into a true numerical equality is called a \textbf{root} (solution) of the equation.
\end{definition}
To solve an equation means to find all its roots or to prove that there are none.
\begin{example}
$x = 3$ is a root of $2x + 1 = 7$, because $2 \cdot 3 + 1 = 7$ is a true equality. But $x = 2$ is not a root: $2 \cdot 2 + 1 = 5 \ne 7$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we'll take a close look at the main tool of algebra — the linear equation in one variable. First, let's recall: an equation is an equality that contains an unknown number. And a root is a number that makes it a true equality.`,
          board: [
            { type: 'write', text: 'An equation and its root', color: BLUE },
            { type: 'write', text: r`$2x + 1 = 7$` },
            { type: 'write', text: r`$x = 3$: $\ 2 \cdot 3 + 1 = 7$ ✓ — a root`, color: GREEN },
            {
              type: 'write',
              text: r`$x = 2$: $\ 2 \cdot 2 + 1 = 5 \ne 7$ — not a root`,
              color: RED,
            },
          ],
        },
        {
          say: r`You see, it's easy to check whether a number is a root: we substitute it and compare the two sides. We'll need this check throughout the lesson — we'll check every answer exactly this way.`,
          board: [
            { type: 'write', text: 'Check: substitute and compare both sides' },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check. Is the number four a root of the equation three x minus five equals seven?`,
          board: [{ type: 'write', text: r`$3x - 5 = 7$, $\ x = 4$ ?`, color: RED }],
          check: {
            question: r`Is $x = 4$ a root of $3x - 5 = 7$?`,
            choices: ['Yes', 'No', 'Cannot be determined'],
            answerIndex: 0,
            explanation: r`$3 \cdot 4 - 5 = 12 - 5 = 7$ is a true equality, so $4$ is a root.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Three identical notebooks and a pen costing $5{,}000$ soums cost $14{,}000$ soums in total. How much does one notebook cost?
\end{example}
If we call the price of a notebook $x$, we get the equation $3x + 5{,}000 = 14{,}000$. We could guess the answer, but if the unknown is a fraction or the equation is more complicated (for example, $\frac{x+3}{4} - \frac{x-1}{6} = 1$), guessing fails. We need a \textbf{general method} that always works.`,
      steps: [
        {
          say: r`Now a real-life problem. Three identical notebooks and a pen that costs five thousand soums cost fourteen thousand soums in total. How much does one notebook cost? Let's call the price of a notebook x and write an equation.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The notebook problem', color: BLUE },
            { type: 'write', text: r`$x$ — the price of one notebook` },
            { type: 'formula', latex: r`3x + 5{,}000 = 14{,}000` },
          ],
        },
        {
          say: r`In this equation we could guess the answer. But look at this equation: fractions, parentheses, minus signs. Guessing a root here is very hard. We need a general method that solves any linear equation — and that's what we'll learn today.`,
          board: [
            { type: 'formula', latex: r`\frac{x+3}{4} - \frac{x-1}{6} = 1` },
            { type: 'write', text: 'Guessing fails → we need a general method', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Think of an equation as a balance scale in equilibrium. If we take the same weight off both pans, or make the weight on both pans the same number of times smaller, the balance is not upset.

$3x + 2 = 11$. Subtract $2$ from both sides: $3x = 9$. Divide both sides by $3$: $x = 3$.

$5x - 4 = 2x + 8$. Subtract $2x$ from both sides: $3x - 4 = 8$. Add $4$ to both sides: $3x = 12$, $x = 4$. Check: $5 \cdot 4 - 4 = 16$, $2 \cdot 4 + 8 = 16$.

We can see that removing $-4$ from the left side is the same as moving it to the right side \emph{with the opposite sign}.`,
      steps: [
        {
          say: r`Let's find the method ourselves. Imagine the equation as a balance scale in equilibrium. On the left pan there are three identical boxes and a 2-kilogram weight; on the right, 11 kilograms. If we take 2 kilograms off each pan, will the balance be upset?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-1, -6],
                [1, -6],
                [0, -4],
              ],
            },
            { type: 'line', from: [-6, -4], to: [6, -4] },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [-2, -4],
                [-3, -5],
                [-5, -5],
              ],
            },
            {
              type: 'polygon',
              points: [
                [2, -4],
                [6, -4],
                [5, -5],
                [3, -5],
              ],
            },
            { type: 'write', text: r`$3x + 2 = 11$`, color: BLUE },
            { type: 'write', text: r`$3x + 2 - 2 = 11 - 2$` },
            { type: 'write', text: r`$3x = 9$` },
            { type: 'write', text: r`$x = 9 : 3 = 3$`, color: GREEN },
          ],
        },
        {
          say: r`It won't! Now something harder: the unknown is on both sides. Subtract two x from both sides, then add four to both sides. Look: the minus four on the left moved to the right as plus four. That's exactly moving a term across with the opposite sign.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$5x - 4 = 2x + 8$`, color: BLUE },
            { type: 'write', text: r`$5x - 2x - 4 = 8$ $\quad (-2x)$` },
            { type: 'write', text: r`$3x = 8 + 4$ $\quad (+4)$` },
            { type: 'write', text: r`$3x = 12$, $\ x = 4$`, color: GREEN },
            { type: 'write', text: r`Check: $20 - 4 = 16$, $\ 8 + 8 = 16$ ✓` },
          ],
        },
        {
          say: r`Now use the balance method yourself: four x plus one equals two x plus nine. First collect the terms with x on one side.`,
          board: [{ type: 'write', text: r`$4x + 1 = 2x + 9$`, color: RED }],
          check: {
            question: r`Which number is the root of $4x + 1 = 2x + 9$?`,
            choices: ['$x = 5$', '$x = 4$', '$x = 8$', r`$x = \frac{5}{3}$`],
            answerIndex: 1,
            explanation: r`$4x - 2x = 9 - 1$, $2x = 8$, $x = 4$. Check: $17 = 17$.`,
          },
        },
      ],
    },
    /* 4. define / theorem */
    {
      materialLatex: r`\begin{definition}
An equation of the form $ax = b$ ($x$ is the variable, $a$ and $b$ are given numbers) is called a \textbf{linear equation in one variable}.
\end{definition}
Equations that have the same roots are called \textbf{equivalent}.
\begin{property}[equivalent transformations]
\begin{enumerate}
\item Adding the same number (or expression) to both sides of an equation, or subtracting it from both sides; in particular, moving a term to the other side with the opposite sign.
\item Multiplying or dividing both sides of an equation by the same \textbf{nonzero} number.
\end{enumerate}
These transformations do not change the roots of the equation.
\end{property}
\begin{theorem}
The equation $ax = b$:
\begin{itemize}
\item if $a \ne 0$, has exactly one root $x = \frac{b}{a}$;
\item if $a = 0$, $b = 0$ ($0 \cdot x = 0$), any number is a root — there are infinitely many roots;
\item if $a = 0$, $b \ne 0$ ($0 \cdot x = b$), has no roots.
\end{itemize}
\end{theorem}
\begin{proof}
If $a \ne 0$, divide both sides by $a$ — this is an equivalent transformation: $x = \frac{b}{a}$. If $a = 0$, the left side equals $0$ for every $x$; the equality holds only when $b = 0$.
\end{proof}`,
      steps: [
        {
          say: r`Now the exact definition. An equation of the form a x equals b is called a linear equation in one variable. x is the variable, a and b are given numbers. We use transformations to bring any linear equation to this form.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Linear equation', color: BLUE },
            { type: 'formula', latex: r`ax = b` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Which transformations don't change the roots? Two: adding the same number to both sides or subtracting it, and multiplying or dividing both sides by the same nonzero number. Careful: you can't multiply by zero — then any equation would turn into zero equals zero!`,
          board: [
            { type: 'write', text: 'Equivalent transformations:', color: BLUE },
            { type: 'write', text: '1) add the same number to both sides' },
            { type: 'write', text: r`2) multiply both sides by $k \ne 0$` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now the main question: how many roots does a linear equation have? If a is not zero, we divide both sides by a and get exactly one root — b over a. If a is zero, the left side is always zero. Then if b is also zero, any number is a root; if b is not zero, there are no roots at all.`,
          board: [
            {
              type: 'write',
              text: r`$a \ne 0$: $\ x = \frac{b}{a}$ — one root`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$a = 0,\ b = 0$: $\ 0 \cdot x = 0$ — infinitely many`,
            },
            {
              type: 'write',
              text: r`$a = 0,\ b \ne 0$: $\ 0 \cdot x = b$ — no roots`,
              color: RED,
            },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Let's look at an example. Two x plus three equals two x plus five. If we collect the terms with x on the left, they disappear. How many roots do you think this equation has?`,
          board: [
            { type: 'write', text: r`$2x + 3 = 2x + 5$` },
            { type: 'write', text: r`$2x - 2x = 5 - 3$` },
            { type: 'write', text: r`$0 \cdot x = 2$`, color: RED },
          ],
          check: {
            question: r`How many roots does $2x + 3 = 2x + 5$ have?`,
            choices: ['One: $x = 0$', 'No roots', 'Infinitely many', 'One: $x = 2$'],
            answerIndex: 1,
            explanation: r`$0 \cdot x = 2$: the left side is always $0$ and can never equal $2$. There are no roots.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[the solving algorithm]
\begin{enumerate}
\item Expand the parentheses (if there is a minus in front of the parentheses, every sign inside changes).
\item If there are fractions, multiply both sides by the LCM of the denominators.
\item Move the terms with the variable to one side and the numbers to the other (the sign changes).
\item Combine like terms: $ax = b$.
\item If $a \ne 0$, then $x = \frac{b}{a}$; if $a = 0$, look at the cases in the theorem.
\item Check the root by substituting it into the original equation.
\end{enumerate}
\end{rule}
\begin{example}
$3(x - 2) = 5 - (x + 3)$.
\end{example}
\begin{solution}
$3x - 6 = 5 - x - 3$, $\ 3x - 6 = 2 - x$, $\ 3x + x = 2 + 6$, $\ 4x = 8$, $\ x = 2$. Check: $3 \cdot 0 = 0$, $\ 5 - 5 = 0$.
\end{solution}`,
      steps: [
        {
          say: r`Now a six-step plan for solving any linear equation. Parentheses, fractions, moving terms, combining like terms, dividing, and always checking. Remember this order — it will save you from many mistakes.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Algorithm', color: BLUE },
            { type: 'write', text: '1) Expand the parentheses' },
            { type: 'write', text: '2) Clear the denominators (multiply by the LCM)' },
            { type: 'write', text: '3) Move terms across — the sign changes' },
            { type: 'write', text: r`4) Combine like terms: $ax = b$` },
            { type: 'write', text: r`5) $x = \frac{b}{a}$ $\quad$ 6) Check` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Example: three times the quantity x minus two equals five minus the quantity x plus three. There's a minus in front of the parentheses — both signs inside change. Then we move the x terms to the left and the numbers to the right. Four x equals eight, x equals two.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3(x - 2) = 5 - (x + 3)$`, color: BLUE },
            { type: 'write', text: r`$3x - 6 = 5 - x - 3$` },
            { type: 'write', text: r`$3x + x = 2 + 6$` },
            { type: 'write', text: r`$4x = 8$, $\ x = 2$`, color: GREEN },
            { type: 'write', text: r`Check: $3 \cdot 0 = 0$, $\ 5 - 5 = 0$ ✓` },
          ],
        },
        {
          say: r`Now solve one yourself using the algorithm: two times the quantity x plus one equals x plus seven. Don't forget to check your answer!`,
          board: [{ type: 'write', text: r`$2(x + 1) = x + 7$`, color: RED }],
          check: {
            question: r`Which number is the root of $2(x + 1) = x + 7$?`,
            choices: ['$x = 6$', '$x = 8$', '$x = 5$', r`$x = \frac{8}{3}$`],
            answerIndex: 2,
            explanation: r`$2x + 2 = x + 7$, $x = 5$. Check: $2 \cdot 6 = 12$, $5 + 7 = 12$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$7x - 3 = 4x + 12$.
\end{example}
\begin{solution}
$7x - 4x = 12 + 3$, $\ 3x = 15$, $\ x = 5$.
\end{solution}
\begin{example}
$\frac{x+3}{4} - \frac{x-1}{6} = 1$.
\end{example}
\begin{solution}
$\text{LCM}(4, 6) = 12$. Multiply both sides by $12$: $3(x + 3) - 2(x - 1) = 12$, $\ 3x + 9 - 2x + 2 = 12$, $\ x + 11 = 12$, $\ x = 1$.
\end{solution}
\begin{example}
$0.2(x - 5) = 0.5x - 4$.
\end{example}
\begin{solution}
$0.2x - 1 = 0.5x - 4$, $\ -0.3x = -3$, $\ x = 10$. (You can first multiply both sides by $10$: $2(x - 5) = 5x - 40$.)
\end{solution}
\begin{example}
The sum of three consecutive natural numbers is $87$. Find the numbers.
\end{example}
\begin{solution}
The numbers are $x$, $x + 1$, $x + 2$: $\ 3x + 3 = 87$, $\ 3x = 84$, $\ x = 28$. Answer: $28$, $29$, $30$.
\end{solution}
\begin{example}[exam level]
For what value of $a$ does the equation $(a - 2)x = a^2 - 4$ have infinitely many roots?
\end{example}
\begin{solution}
For infinitely many roots we need $a - 2 = 0$ and $a^2 - 4 = 0$. The first gives $a = 2$, and then $a^2 - 4 = 0$ holds too. For $a = -2$ we get $-4x = 0$, $x = 0$ — one root. Answer: $a = 2$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is simple: seven x minus three equals four x plus twelve. Four x moves to the left with a minus, minus three moves to the right with a plus. Three x equals fifteen, x equals five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $7x - 3 = 4x + 12$`, color: BLUE },
            { type: 'write', text: r`$7x - 4x = 12 + 3$` },
            { type: 'write', text: r`$3x = 15$, $\ x = 5$`, color: GREEN },
          ],
        },
        {
          say: r`The second is an equation with fractions — that "scary" equation from the beginning of the lesson. The denominators are 4 and 6, the LCM is 12. Multiply both sides by 12. Careful: there's a minus in front of the second fraction, so when we expand, minus two times minus one gives plus two.`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{x+3}{4} - \frac{x-1}{6} = 1$ $\quad | \cdot 12$`,
              color: BLUE,
            },
            { type: 'write', text: r`$3(x + 3) - 2(x - 1) = 12$` },
            { type: 'write', text: r`$3x + 9 - 2x + 2 = 12$` },
            { type: 'write', text: r`$x + 11 = 12$, $\ x = 1$`, color: GREEN },
            { type: 'write', text: r`Check: $\frac{4}{4} - \frac{0}{6} = 1$ ✓` },
          ],
        },
        {
          say: r`The third has decimals. Zero point two times the quantity x minus five equals zero point five x minus four. Expand the parentheses and finish solving it yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $0.2(x - 5) = 0.5x - 4$`, color: BLUE },
            { type: 'write', text: r`$0.2x - 1 = 0.5x - 4$` },
          ],
          check: {
            question: r`Which number is the root of $0.2(x - 5) = 0.5x - 4$?`,
            choices: ['$x = -10$', '$x = 1$', '$x = 10$', '$x = 3$'],
            answerIndex: 2,
            explanation: r`$0.2x - 0.5x = -4 + 1$, $\ -0.3x = -3$, $\ x = 10$. Check: $0.2 \cdot 5 = 1$, $5 - 4 = 1$.`,
          },
        },
        {
          say: r`The fourth is a word problem. The sum of three consecutive natural numbers is 87. If we call the smallest one x, the next ones are x plus one and x plus two. The equation: three x plus three equals 87. The notebook problem is solved the same way: three x equals nine thousand, x is three thousand soums.`,
          board: [
            { type: 'write', text: r`4) $x + (x + 1) + (x + 2) = 87$`, color: BLUE },
            { type: 'write', text: r`$3x + 3 = 87$, $\ 3x = 84$, $\ x = 28$` },
            { type: 'write', text: r`Answer: $28,\ 29,\ 30$`, color: GREEN },
            { type: 'write', text: r`Notebook: $3x = 9{,}000$, $\ x = 3{,}000$ soums` },
          ],
        },
        {
          say: r`And an exam-level problem with a parameter. For what value of a does the equation "a minus two, times x, equals a squared minus four" have infinitely many roots? Recall our theorem: for that, both the coefficient of x and the right side must be zero.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $(a - 2)x = a^2 - 4$`, color: BLUE },
            { type: 'write', text: r`Infinitely many: $\ a - 2 = 0$ and $a^2 - 4 = 0$` },
            { type: 'write', text: r`$a = -2$: $\ -4x = 0$, $\ x = 0$ — one root` },
          ],
          check: {
            question: r`For what value of $a$ does $(a - 2)x = a^2 - 4$ have infinitely many roots?`,
            choices: ['$a = -2$', '$a = 2$', r`$a = \pm 2$`, 'No such $a$'],
            answerIndex: 1,
            explanation: r`For $a = 2$ we get $0 \cdot x = 0$ — any number is a root. For $a = -2$ we get $-4x = 0$ — only $x = 0$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Not changing the sign when moving a term: $5x - 3 = 2x + 9 \Rightarrow 5x - 2x = 9 - 3$ is \emph{wrong}. Correct: $3x = 9 + 3 = 12$, $x = 4$.
\end{remark}
\begin{remark}[mistake 2]
Applying the minus in front of a fraction only to the first term: $\frac{x-1}{2} - \frac{x+1}{3} = 1 \Rightarrow 3(x - 1) - 2x + 2 = 6$ is \emph{wrong}. The numerator of a fraction goes in parentheses: $3(x - 1) - 2(x + 1) = 6$, $\ x - 5 = 6$, $\ x = 11$.
\end{remark}
\begin{remark}[mistake 3]
"Solving" the equation $0 \cdot x = 5$ with the answer "$x = 0$" or "$x = 5$". You can't divide by zero: this equation has no roots.
\end{remark}`,
      steps: [
        {
          say: r`And now the most common mistakes. The first is forgetting about the sign. Five x minus three equals two x plus nine. When moving minus three to the right, you must get plus three. Many people write nine minus three and get a wrong answer.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$5x - 3 = 2x + 9$`, color: BLUE },
            { type: 'write', text: r`$3x = 9 - 3$ ✗`, color: RED },
            { type: 'write', text: r`$3x = 9 + 3 = 12$, $\ x = 4$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake is the minus in front of a fraction. The fraction bar works like parentheses: the minus applies to the whole numerator. The third mistake: writing the equation zero times x equals five as "x equals zero". You can't divide by zero — this equation has no roots.`,
          board: [
            {
              type: 'write',
              text: r`$-\frac{x+1}{3} \to -2x + 2$ ✗ $\quad -2(x + 1)$ ✓`,
              color: RED,
            },
            { type: 'write', text: 'The fraction bar is a pair of parentheses!', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$0 \cdot x = 5$: "$x = 0$" ✗, no roots ✓` },
          ],
        },
        {
          say: r`Let's test ourselves. x minus one over two, minus x plus one over three, equals one. Watch out for the minus in front of the fraction! What is the root?`,
          board: [{ type: 'write', text: r`$\frac{x-1}{2} - \frac{x+1}{3} = 1$`, color: RED }],
          check: {
            question: r`Which number is the root of $\frac{x-1}{2} - \frac{x+1}{3} = 1$?`,
            choices: ['$x = 7$', '$x = 11$', '$x = 1$', '$x = -1$'],
            answerIndex: 1,
            explanation: r`$3(x - 1) - 2(x + 1) = 6$, $\ 3x - 3 - 2x - 2 = 6$, $\ x = 11$. Check: $5 - 4 = 1$. ($x = 7$ is the wrong answer you get if you forget the minus.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item A linear equation: $ax = b$.
\item Equivalent transformations: adding the same number to both sides; multiplying both sides by a nonzero number.
\item $a \ne 0$: exactly one root $x = \frac{b}{a}$; $\ a = 0, b = 0$: infinitely many roots; $\ a = 0, b \ne 0$: no roots.
\item Algorithm: parentheses $\to$ denominators $\to$ moving terms $\to$ combining like terms $\to$ dividing $\to$ checking.
\end{itemize}
\textbf{Next topics:} the linear function $y = kx + b$, systems of equations in two variables, inequalities, and in grade 8 quadratic equations — all of them eventually come down to a linear equation.`,
      steps: [
        {
          say: r`Let's sum up. We use equivalent transformations to bring a linear equation to the form a x equals b. If a is not zero, there's one root; if a is zero, there are either no roots or infinitely many. And we always check.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`ax = b \ \Rightarrow\ x = \frac{b}{a}\quad (a \ne 0)` },
            { type: 'write', text: r`$a = 0$: no roots or infinitely many` },
            { type: 'write', text: 'When moving a term, the sign changes!', color: RED },
          ],
        },
        {
          say: r`You'll need this method in all the topics ahead: the linear function, systems of equations, inequalities — even quadratic equations eventually come down to linear ones. In the exercises, write each step on a separate line. Good luck!`,
          board: [
            { type: 'write', text: r`Next: $y = kx + b$, systems, inequalities` },
            { type: 'write', text: 'Each step on a separate line', color: GREEN },
          ],
        },
      ],
    },
  ],
};
