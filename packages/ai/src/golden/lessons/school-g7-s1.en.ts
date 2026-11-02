import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 7. Algebraic expressions (equivalent expressions) and linear equations in one variable — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s1',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'Algebraic expressions and linear equations',
    objectives: [
      'Simplify an expression by expanding brackets and collecting like terms',
      'Check and justify that two expressions are equivalent (identically equal)',
      r`Solve an equation of the form $ax + b = c$ using the properties of equality`,
      'Solve linear equations with brackets and fractions, and check the answer',
      'Recognise when an equation has no solution or infinitely many solutions',
    ],
    prerequisites: [
      'Operations with rational numbers and sign rules',
      r`The distributive law $a(b + c) = ab + ac$`,
      'Simple equations from Grade 6',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: the distributive law and signs',
        goal: 'Refresh multiplying every term in a bracket by the number in front and the sign rules',
        keyPoints: [
          'a(b + c) = ab + ac',
          'A minus times a minus gives a plus',
          'If there is a minus in front of a bracket, the signs change',
        ],
        exampleIdeas: ['3(x + 4) = 3x + 12', '−3(x − 4) = −3x + 12'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this? The «I can guess your answer» trick',
        goal: 'Feel that we need the language of expressions to explain why the trick always works',
        keyPoints: [
          'Think of a number, add 3, multiply by 2, subtract 4, divide by 2, subtract the number you thought of',
          'The answer is always 1',
        ],
        exampleIdeas: ['x = 5: 8, 16, 12, 6, 1', 'x = 10: 13, 26, 22, 11, 1'],
      },
      {
        id: 'equivalent',
        kind: 'define',
        title: 'Equivalent expressions',
        goal: 'Introduce algebraic expressions, like terms and equivalent expressions',
        keyPoints: [
          'The value of an expression depends on the value of the variable',
          'Expressions that are equal for all values are equivalent (identically equal)',
          'Being equal for one value is not enough',
          'Like terms: 5x + 2x = 7x',
        ],
        exampleIdeas: ['2(x + 3) and 2x + 6', '2x + 3 and 5x: equal when x = 1, not when x = 2'],
      },
      {
        id: 'simplify',
        kind: 'method',
        title: 'How to simplify an expression',
        goal: 'Expand brackets and collect like terms; prove the trick',
        keyPoints: ['1) expand the brackets', '2) group like terms', '3) collect them'],
        exampleIdeas: [
          '3(2x − 1) − 2(x − 4) = 4x + 5',
          '(2(x + 3) − 4) ÷ 2 − x = 1',
          '5(a + 2) − 3(a − 1) = 2a + 13',
        ],
      },
      {
        id: 'linear-eq',
        kind: 'define',
        title: 'Linear equations and how to solve them',
        goal: 'Linear equations, solutions (roots), properties of equality and the rules for the number of solutions',
        keyPoints: [
          'ax + b = c is a linear equation',
          'You may add/subtract the same number on both sides, or multiply/divide both sides by the same non-zero number',
          'When a term moves to the other side, its sign changes',
          'ax = b: a ≠ 0 — one solution; 0·x = b, b ≠ 0 — no solution; 0·x = 0 — infinitely many',
        ],
        exampleIdeas: ['3x + 7 = 22 → x = 5'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: brackets → fractions → word problem → equation with a parameter',
        keyPoints: [
          '5(x − 2) = 2x + 11',
          '(x + 1)/3 = (x − 2)/2 + 1',
          'A father’s and son’s ages',
          'For which a is there no solution',
        ],
        exampleIdeas: ['x = 7', 'x = 2', 'in 16 years', 'a = 2'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Expanding −(2x − 3) as −2x − 3',
          'Not changing the sign when moving a term',
          'Dividing only one term',
        ],
        exampleIdeas: ['−(2x − 3) = −2x + 3', '3x + 5 = 11 → 3x = 6', '2x + 6 = 10 → x + 3 = 5'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together and link them to the next topics',
        keyPoints: [
          'To simplify an expression, expand the brackets (with a minus in front the signs change) and collect like terms; equivalent expressions are equal for all values.',
          'To solve a linear equation, do the same thing to both sides: move terms across (the sign changes), divide by the coefficient of x, and then check the answer.',
          'The equation ax = b has one solution when a ≠ 0, no solution when 0·x = b (b ≠ 0), and infinitely many when 0·x = 0; this is the foundation for polynomials and systems of equations.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{property}[the distributive law]
For any numbers $a$, $b$, $c$
\[ a(b + c) = ab + ac, \qquad a(b - c) = ab - ac. \]
\end{property}
Sign rules: $(+)\cdot(+) = (+)$, $(-)\cdot(-) = (+)$, $(+)\cdot(-) = (-)$.
\begin{example}
$3(x + 4) = 3x + 12$, \quad $-3(x - 4) = -3x + 12$, \quad $-(a - b + 2) = -a + b - 2$.
\end{example}
\begin{remark}
If there is a minus in front of a bracket, the sign of \textbf{every} term inside the bracket changes to the opposite.
\end{remark}`,
      steps: [
        {
          say: r`Hello! Today we'll learn the two most basic skills in algebra: simplifying expressions and solving equations. First, let's recall the distributive law: the number in front of a bracket multiplies every term inside the bracket.`,
          board: [
            { type: 'write', text: 'The distributive law', color: BLUE },
            { type: 'formula', latex: 'a(b + c) = ab + ac' },
            { type: 'write', text: '$3(x + 4) = 3x + 12$' },
          ],
        },
        {
          say: r`Now with a negative number. Minus three times $x$ is minus $3x$. Minus three times minus four is plus twelve, because a minus times a minus gives a plus. If there's just a minus sign in front of a bracket, all the signs change.`,
          board: [
            { type: 'write', text: '$-3(x - 4) = -3x + 12$' },
            { type: 'write', text: '$-(a - b + 2) = -a + b - 2$', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check. Expand this bracket yourself: minus five times $2x$ minus one. Multiply each term separately.`,
          board: [],
          check: {
            question: r`Write $-5(2x - 1)$ without brackets.`,
            choices: ['$-10x + 5$', '$-10x - 1$', '$-10x - 5$', '$10x + 5$'],
            answerIndex: 0,
            explanation: r`$-5 \cdot 2x = -10x$, $-5 \cdot (-1) = +5$. Result: $-10x + 5$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[the trick]
Think of any number. Add $3$ to it, multiply the result by $2$, subtract $4$, divide by $2$ and subtract the number you thought of. The answer is always $1$!
\end{example}
\begin{itemize}
\item $5$: $\ 8 \to 16 \to 12 \to 6 \to 1$;
\item $10$: $\ 13 \to 26 \to 22 \to 11 \to 1$.
\end{itemize}
Checking two or three examples is not a proof: there are infinitely many numbers. To prove that the trick works for \emph{any} number, we need to call the number by a letter and work with an expression.`,
      steps: [
        {
          say: r`Let me show you a trick. Think of any number. Add 3, multiply by 2, subtract 4, divide by 2 and subtract the number you thought of. Did you get 1? I know you did!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The trick: think of a number', color: BLUE },
            { type: 'write', text: r`$+3$, $\times 2$, $-4$, $\div 2$, $-$(your number)` },
            { type: 'write', text: r`$5$: $8 \to 16 \to 12 \to 6 \to 1$` },
            { type: 'write', text: r`$10$: $13 \to 26 \to 22 \to 11 \to 1$` },
          ],
        },
        {
          say: r`It worked twice. But we can't check thousands of numbers! How can we prove that every number gives 1? For that, we'll call the number $x$ and learn to work with expressions.`,
          board: [
            { type: 'write', text: 'Why always $1$?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. equivalent expressions */
    {
      materialLatex: r`\begin{definition}
A combination of numbers and letters (variables) joined by operation signs is called an \textbf{algebraic expression}: $2(x + 3)$, $5a - b$, $\frac{x + 1}{3}$.
\end{definition}
\begin{definition}
Two expressions whose values are equal for \textbf{all} values of the variables are called \textbf{equivalent} (identically equal) expressions.
\end{definition}
For example, $2(x + 3)$ and $2x + 6$ are equivalent: this follows from the distributive law.
\begin{remark}
Being equal for one value is not enough: $2x + 3$ and $5x$ are equal when $x = 1$ ($5 = 5$), but when $x = 2$ we get $7 \ne 10$. They are not equivalent.
\end{remark}
\begin{definition}
Terms with the same letter part are called \textbf{like terms}. They are collected by adding their coefficients: $5x + 2x = 7x$, $\ 4a - 7a = -3a$.
\end{definition}`,
      steps: [
        {
          say: r`Let's compare two expressions: $2(x + 3)$ and $2x + 6$. If we put 1 in for $x$, both give 8. If we put in 5, both give 16. In fact they're equal for every $x$ — that's what the distributive law tells us. Expressions like these are called equivalent.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$2(x + 3)$ and $2x + 6$', color: BLUE },
            { type: 'write', text: '$x = 1$: $8$ and $8$' },
            { type: 'write', text: '$x = 5$: $16$ and $16$' },
            { type: 'write', text: 'Equal for all $x$ — equivalent', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Be careful: being equal for one value isn't enough. Look at $2x + 3$ and $5x$: when $x = 1$ both are 5, but when $x = 2$ they are 7 and 10. So they are not equivalent. And when we simplify an expression, we add like terms: $5x + 2x = 7x$.`,
          board: [
            { type: 'write', text: r`$2x + 3$ and $5x$: when $x = 2$, $7 \ne 10$`, color: RED },
            { type: 'write', text: 'Like terms: $5x + 2x = 7x$' },
            { type: 'write', text: '$4a - 7a = -3a$' },
          ],
        },
        {
          say: r`Try it: which expression is equivalent to $3(x - 2) + x$? First expand the bracket, then add the like terms.`,
          board: [],
          check: {
            question: r`Which expression is equivalent to $3(x - 2) + x$?`,
            choices: ['$4x - 6$', '$4x - 2$', '$3x - 6$', '$4x - 5$'],
            answerIndex: 0,
            explanation: r`$3(x - 2) + x = 3x - 6 + x = 4x - 6$.`,
          },
        },
      ],
    },
    /* 4. simplify */
    {
      materialLatex: r`\begin{rule}[simplifying an expression]
\begin{enumerate}
\item Expand the brackets (if there is a minus in front, the signs inside change).
\item Write like terms next to each other.
\item Collect them by adding the coefficients.
\end{enumerate}
\end{rule}
\begin{example}
Simplify $3(2x - 1) - 2(x - 4)$.
\end{example}
\begin{solution}
\[ 3(2x - 1) - 2(x - 4) = 6x - 3 - 2x + 8 = 4x + 5. \]
\end{solution}
\begin{example}[proof of the trick]
Let the number you think of be $x$. The sequence of operations gives this expression:
\[ \frac{2(x + 3) - 4}{2} - x = \frac{2x + 2}{2} - x = x + 1 - x = 1. \]
The result does not depend on $x$, so the trick works for any number.
\end{example}`,
      steps: [
        {
          say: r`Simplifying takes three steps: expand the brackets, put like terms side by side, and collect them. Example: $3(2x - 1) - 2(x - 4)$. Look, there's minus two in front of the second bracket — when we multiply it by minus four we get plus eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$3(2x - 1) - 2(x - 4)$', color: BLUE },
            { type: 'write', text: '$= 6x - 3 - 2x + 8$' },
            { type: 'write', text: '$= (6x - 2x) + (-3 + 8)$' },
            { type: 'write', text: '$= 4x + 5$', color: GREEN },
          ],
        },
        {
          say: r`Now let's prove the trick. The number is $x$. Add three: $x + 3$; multiply by two: $2x + 6$; subtract four: $2x + 2$; divide by two: $x + 1$. And finally subtract $x$: the $x$'s disappear and only 1 is left!`,
          board: [
            { type: 'write', text: r`$x \to x + 3 \to 2x + 6$` },
            { type: 'write', text: r`$\to 2x + 2 \to x + 1$` },
            { type: 'write', text: '$x + 1 - x = 1$', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`See? The language of expressions lets us talk about every number at once. Now simplify this yourself: $5(a + 2) - 3(a - 1)$. Watch out for the minus one in the second bracket.`,
          board: [],
          check: {
            question: r`Simplify $5(a + 2) - 3(a - 1)$.`,
            choices: ['$2a + 13$', '$2a + 7$', '$2a + 9$', '$8a + 13$'],
            answerIndex: 0,
            explanation: r`$5a + 10 - 3a + 3 = 2a + 13$. $-3 \cdot (-1) = +3$, so $10 + 3 = 13$.`,
          },
        },
      ],
    },
    /* 5. linear equation */
    {
      materialLatex: r`\begin{definition}
An equation that can be written in the form $ax + b = c$ is called a \textbf{linear equation in one variable}. A value of $x$ that turns the equation into a true equality is called its \textbf{root} (solution).
\end{definition}
\begin{property}[properties of equality]
\begin{enumerate}
\item You may add or subtract the same number on both sides of an equation. As a result, a term moves from one side to the other \emph{with the opposite sign}.
\item You may multiply or divide both sides by the same non-zero number.
\end{enumerate}
\end{property}
\begin{example}
$3x + 7 = 22 \;\Rightarrow\; 3x = 22 - 7 = 15 \;\Rightarrow\; x = 5$. Check: $3 \cdot 5 + 7 = 22$.
\end{example}
\begin{theorem}[number of solutions]
Suppose the equation has been brought to the form $ax = b$.
\begin{itemize}
\item If $a \ne 0$, there is exactly one solution $x = \frac{b}{a}$;
\item if $a = 0$, $b \ne 0$, there is no solution ($0 \cdot x = b$ is never true);
\item if $a = 0$, $b = 0$, every number is a solution (infinitely many solutions).
\end{itemize}
\end{theorem}`,
      steps: [
        {
          say: r`Now let's move on to equations. Imagine an equation is a pair of scales: if you add or remove the same thing on both pans, they stay balanced. In $3x + 7 = 22$ we subtract 7 from both sides: $3x = 15$. Then we divide both sides by 3: $x = 5$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Linear equation: $ax + b = c$', color: BLUE },
            { type: 'write', text: r`$3x + 7 = 22 \quad | -7$` },
            { type: 'write', text: r`$3x = 15 \quad | \div 3$` },
            { type: 'write', text: '$x = 5$', color: GREEN },
          ],
        },
        {
          say: r`We always check the answer: $3 \cdot 5 + 7 = 22$ — correct. Notice that the 7 moved from the left side to the right side with a minus sign. That's the rule: when a term moves to the other side, its sign changes.`,
          board: [
            { type: 'write', text: r`Check: $3 \cdot 5 + 7 = 22$ ✓`, color: GREEN },
            { type: 'write', text: 'A term changes sign when it moves!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Every equation eventually comes down to the form $ax = b$. If $a$ is not zero — one solution. If we get $0 \cdot x = 5$ — no solution, because zero times anything is never 5. And if $0 \cdot x = 0$, every number is a solution.`,
          board: [
            { type: 'write', text: r`$a \ne 0$: $x = \frac{b}{a}$ — one solution` },
            { type: 'write', text: r`$0 \cdot x = 5$ — no solution` },
            { type: 'write', text: r`$0 \cdot x = 0$ — infinitely many solutions` },
          ],
          check: {
            question: r`Which equation has no solution?`,
            choices: ['$2(x + 1) = 2x + 5$', '$3x + 1 = 3x + 1$', '$2x = 0$'],
            answerIndex: 0,
            explanation: r`$2x + 2 = 2x + 5 \Rightarrow 0 \cdot x = 3$ — never true. The second has infinitely many solutions, and the third has $x = 0$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Solve the equation $5(x - 2) = 2x + 11$.
\end{example}
\begin{solution}
\[ 5x - 10 = 2x + 11 \;\Rightarrow\; 5x - 2x = 11 + 10 \;\Rightarrow\; 3x = 21 \;\Rightarrow\; x = 7. \]
Check: $5 \cdot 5 = 25$, $14 + 11 = 25$.
\end{solution}
\begin{example}
Solve the equation $\frac{x + 1}{3} = \frac{x - 2}{2} + 1$.
\end{example}
\begin{solution}
Multiply both sides by $6$, the LCM of the denominators:
\[ 2(x + 1) = 3(x - 2) + 6 \;\Rightarrow\; 2x + 2 = 3x \;\Rightarrow\; x = 2. \]
\end{solution}
\begin{example}
A father is $40$ years old and his son is $12$. In how many years will the father be twice as old as his son?
\end{example}
\begin{solution}
In $x$ years: $40 + x = 2(12 + x) \Rightarrow 40 + x = 24 + 2x \Rightarrow x = 16$. Check: $56 = 2 \cdot 28$.
\end{solution}
\begin{example}[exam level]
For what value of $a$ does the equation $3(x - 2) + ax = 5x + 1$ have no solution?
\end{example}
\begin{solution}
$3x - 6 + ax = 5x + 1 \Rightarrow (a - 2)x = 7$. When $a = 2$ we get $0 \cdot x = 7$ — no solution. Answer: $a = 2$.
\end{solution}`,
      steps: [
        {
          say: r`A staircase of examples. The first has brackets: $5(x - 2) = 2x + 11$. We expand the bracket, move the $x$ terms to the left and the numbers to the right — changing their signs. We get $3x = 21$, so $x = 7$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $5(x - 2) = 2x + 11$', color: BLUE },
            { type: 'write', text: '$5x - 10 = 2x + 11$' },
            { type: 'write', text: '$5x - 2x = 11 + 10$' },
            { type: 'write', text: '$3x = 21$' },
            { type: 'write', text: '$x = 7$', color: GREEN },
          ],
        },
        {
          say: r`Let's check: on the left $5 \cdot 5 = 25$, on the right $14 + 11 = 25$. Correct! Now you solve a similar equation.`,
          board: [{ type: 'write', text: r`$5 \cdot 5 = 25 = 14 + 11$ ✓`, color: GREEN }],
          check: {
            question: r`Solve the equation $4(x + 1) = x + 13$.`,
            choices: ['$x = 3$', '$x = 9$', '$x = -3$'],
            answerIndex: 0,
            explanation: r`$4x + 4 = x + 13 \Rightarrow 3x = 9 \Rightarrow x = 3$. Check: $16 = 16$.`,
          },
        },
        {
          say: r`The second has fractions. To get rid of them, we multiply both sides by 6, the LCM of the denominators 3 and 2. Careful: the 1 on the right is multiplied by 6 too! We get $2x + 2 = 3x$, so $x = 2$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\frac{x + 1}{3} = \frac{x - 2}{2} + 1 \quad | \cdot 6` },
            { type: 'write', text: '$2(x + 1) = 3(x - 2) + 6$' },
            { type: 'write', text: '$2x + 2 = 3x - 6 + 6$' },
            { type: 'write', text: r`$2x + 2 = 3x \Rightarrow x = 2$`, color: GREEN },
          ],
        },
        {
          say: r`The third is a word problem. The father is 40 and his son is 12. In $x$ years the father will be $40 + x$ and the son $12 + x$. The father should be twice as old — we form an equation and solve it: in 16 years.`,
          board: [
            { type: 'write', text: '3) $40 + x = 2(12 + x)$', color: BLUE },
            { type: 'write', text: '$40 + x = 24 + 2x$' },
            { type: 'write', text: r`$x = 16$; check: $56 = 2 \cdot 28$`, color: GREEN },
          ],
        },
        {
          say: r`And now exam level: for what value of $a$ does the equation have no solution? We gather everything on the left and take $x$ out of the bracket: $(a - 2)x = 7$. When is there no solution? Remember the rule for the number of solutions.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) $3(x - 2) + ax = 5x + 1$', color: BLUE },
            { type: 'write', text: '$3x - 6 + ax = 5x + 1$' },
            { type: 'write', text: '$(a - 2)x = 7$' },
          ],
          check: {
            question: r`For what value of $a$ does the equation $(a - 2)x = 7$ have no solution?`,
            choices: ['$a = 2$', '$a = 7$', '$a = 0$', '$a = -2$'],
            answerIndex: 0,
            explanation: r`When $a = 2$ we get $0 \cdot x = 7$, which is not true for any $x$. For other values $x = \frac{7}{a - 2}$ is the only solution.`,
          },
        },
        {
          say: r`That's right: when $a = 2$ we get $0 \cdot x = 7$ — no solution. If the right-hand side were 0 as well, there would be infinitely many solutions. Questions like this come up often in exams: first bring the equation to the form $ax = b$, then look at $a$.`,
          board: [
            { type: 'write', text: r`$a = 2$: $0 \cdot x = 7$ — no solution`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Changing only the sign of the first term when expanding a bracket with a minus: $-(2x - 3) = -2x - 3$ is \emph{wrong}. Correct: $-(2x - 3) = -2x + 3$.
\end{remark}
\begin{remark}[Mistake 2]
Not changing the sign when moving a term: $3x + 5 = 11 \Rightarrow 3x = 11 + 5$ is \emph{wrong}. Correct: $3x = 11 - 5 = 6$, $x = 2$.
\end{remark}
\begin{remark}[Mistake 3]
Dividing only one term when dividing both sides: $2x + 6 = 10 \Rightarrow x + 6 = 5$ is \emph{wrong}. \textbf{Every} term is divided: $x + 3 = 5$, $x = 2$.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: changing only the sign of the first term when expanding a bracket with a minus. People write $-(2x - 3)$ as $-2x - 3$. Wrong! The minus affects every term in the bracket: $-2x + 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$-(2x - 3) = -2x - 3$ ✗', color: RED },
            { type: 'write', text: '$-(2x - 3) = -2x + 3$ ✓', color: GREEN },
          ],
        },
        {
          say: r`The second mistake: forgetting the sign when moving a term. From $3x + 5 = 11$ people write $3x = 16$. No — we subtract 5 from both sides: $3x = 6$. The third mistake: dividing only one term. If we divide $2x + 6 = 10$ by 2, the 6 is divided too: $x + 3 = 5$.`,
          board: [
            { type: 'write', text: r`$3x + 5 = 11 \Rightarrow 3x = 16$ ✗`, color: RED },
            { type: 'write', text: '$3x = 11 - 5 = 6$ ✓', color: GREEN },
            { type: 'write', text: r`$2x + 6 = 10 \Rightarrow x + 6 = 5$ ✗`, color: RED },
            { type: 'write', text: '$x + 3 = 5$ ✓', color: GREEN },
          ],
        },
        {
          say: r`Now solve this one and avoid those mistakes: $7 - 2(x - 3) = 1$. There's minus two in front of the bracket — be careful!`,
          board: [{ type: 'write', text: '$7 - 2(x - 3) = 1$', color: BLUE }],
          check: {
            question: r`Find the solution of the equation $7 - 2(x - 3) = 1$.`,
            choices: ['$x = 6$', '$x = 0$', '$x = 3$'],
            answerIndex: 0,
            explanation: r`$7 - 2x + 6 = 1 \Rightarrow 13 - 2x = 1 \Rightarrow 2x = 12 \Rightarrow x = 6$. $x = 0$ comes from the mistake of expanding the bracket as $-2x - 6$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Equivalent expressions are equal for \textbf{all} values of the variable.
\item Simplifying: expand the brackets (with a minus in front the signs change) and collect like terms.
\item A linear equation: move terms across (the sign changes), bring it to $ax = b$, divide by $a$ and check.
\item $ax = b$: $a \ne 0$ — one solution; $a = 0$, $b \ne 0$ — no solution; $a = b = 0$ — infinitely many solutions.
\end{itemize}
\textbf{Coming up next:} monomials and polynomials, special products (identities), and systems of equations in two variables.`,
      steps: [
        {
          say: r`Let's sum up. To simplify an expression, we expand the brackets and add like terms. To solve an equation, we do the same thing to both sides: a term changes sign when it moves, at the end we divide by the number in front of $x$, and we always check.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: '1) expand brackets, 2) collect like terms' },
            { type: 'write', text: '3) bring to $ax = b$, 4) check' },
            { type: 'formula', latex: r`ax = b,\ a \ne 0 \;\Rightarrow\; x = \frac{b}{a}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Remember: when you get $0 \cdot x = b$, there are either no solutions or infinitely many. These skills are the foundation for the next topics — polynomials and systems of equations. Now do the exercises — good luck!`,
          board: [{ type: 'write', text: 'Next: polynomials, systems', color: GREEN }],
        },
      ],
    },
  ],
};
