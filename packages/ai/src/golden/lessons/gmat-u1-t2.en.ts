import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** GMAT Focus Quantitative Reasoning. Algebra: equations, systems, quadratics, sequences and algebra strategies — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'gmat-u1-t2',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Algebra for GMAT Focus Quant',
    objectives: [
      'Solve linear equations and systems, and spot systems with no solution or infinitely many',
      'Factor quadratics and use the special products to find expressions without finding the variables',
      'Use the arithmetic-sequence formulas for the $n$th term and the sum',
      'Choose the fastest strategy: combine equations, pick numbers or backsolve from the answer choices',
      r`Avoid GMAT algebra traps: dividing by a variable, losing a negative root, $(a + b)^2 \ne a^2 + b^2$, flipping inequalities`,
    ],
    prerequisites: [
      'Operations with fractions and integers',
      'Exponent rules',
      'Distributive property',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Algebra in GMAT Focus Quant',
        goal: 'See where algebra appears in the section and which strategies it rewards',
        keyPoints: [
          'About half of the 21 Quant questions are algebra or use it',
          'Answer choices are often expressions, not numbers',
          'Three strategies: solve, pick numbers, backsolve',
        ],
        exampleIdeas: [r`$x^2 - 5x + 6 = (x - 2)(x - 3)$`],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Find what is asked, not every variable',
        goal: 'See that combining equations can give the target directly',
        keyPoints: ['Add or subtract whole equations to reach the asked expression'],
        exampleIdeas: [r`$3x + 2y = 11$, $x + 2y = 5$: adding gives $x + y = 4$`],
      },
      {
        id: 'linear',
        kind: 'method',
        title: 'Linear equations and systems',
        goal: 'Clear fractions, solve by elimination and recognise special systems',
        keyPoints: [
          'Multiply by the LCD to clear fractions',
          'Elimination: scale and add equations',
          'Proportional coefficients: no solution or infinitely many',
        ],
        exampleIdeas: [
          r`$\frac{x}{3} + \frac{x}{4} = 14 \Rightarrow x = 24$`,
          r`$2x + 3y = 12$, $4x + ky = 20$: no solution for $k = 6$`,
        ],
      },
      {
        id: 'quadratics',
        kind: 'method',
        title: 'Quadratics and special products',
        goal: 'Factor quadratics and use special products to evaluate expressions',
        keyPoints: [
          'Zero-product property: $(x - a)(x - b) = 0 \\iff x = a$ or $x = b$',
          '$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$, $a^2 - b^2 = (a - b)(a + b)$',
        ],
        exampleIdeas: [
          r`$x^2 - 2x - 15 = 0 \Rightarrow x = 5$ or $x = -3$`,
          r`$x - y = 3$, $x + y = 7 \Rightarrow x^2 - y^2 = 21$`,
          r`$a + b = 6$, $ab = 5 \Rightarrow a^2 + b^2 = 26$`,
        ],
      },
      {
        id: 'sequences',
        kind: 'method',
        title: 'Arithmetic sequences',
        goal: 'Use the formulas for the $n$th term and the sum of an arithmetic sequence',
        keyPoints: [
          '$a_n = a_1 + (n - 1)d$',
          '$S_n = \\frac{n(a_1 + a_n)}{2}$: number of terms times the average of the first and last',
        ],
        exampleIdeas: [r`Multiples of $3$ from $3$ to $99$: $33$ terms, sum $1683$`],
      },
      {
        id: 'strategies',
        kind: 'method',
        title: 'Picking numbers and backsolving',
        goal: 'Use the answer choices when they contain variables or simple numbers',
        keyPoints: [
          'Pick easy numbers, compute the target, test every choice',
          'Backsolve: plug in the middle choice first',
        ],
        exampleIdeas: [
          r`Pens at $p$ cents, $d$ dollars: $\frac{100d}{p}$ pens`,
          r`$m$ miles in $h$ hours: $\frac{mt}{60h}$ miles in $t$ minutes`,
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked GMAT problems: basic to hardest',
        goal: 'A ladder: linear → word system → hidden quadratic → exponents',
        keyPoints: [
          'Linear equation',
          'Ticket system',
          'Quadratic in disguise',
          'Same base exponents',
        ],
        exampleIdeas: [
          r`$5(x - 2) = 3x + 8 \Rightarrow x = 9$`,
          r`$30$ tickets at $12$ and $7$ dollars, $290$ dollars: $16$ adult tickets`,
          r`$x + \frac{12}{x} = 7$, $x > 3 \Rightarrow x = 4$`,
          r`$2^x \cdot 4^{x + 1} = 2^{11} \Rightarrow x = 3$`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'GMAT algebra traps',
        goal: 'See the classic algebra errors and how to avoid them',
        keyPoints: [
          'Dividing by a variable loses the root $0$',
          '$x^2 = 16$ has two roots',
          '$(a + b)^2 \\ne a^2 + b^2$',
          'Multiplying an inequality by a negative flips it',
        ],
        exampleIdeas: [r`$x^3 = 4x$: three solutions $0, 2, -2$`],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary and what to drill next',
        goal: 'Collect the algebra toolkit and plan practice',
        keyPoints: [
          'Linear equations and systems are solved by clearing fractions and eliminating, and proportional coefficients signal no solution or infinitely many solutions.',
          'Quadratics are solved by factoring and the zero-product property, while the special products give expressions like $a^2 + b^2$ without finding the variables.',
          'Read what is asked and choose the fastest route: combine equations, pick numbers for variable choices or backsolve from numeric choices.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`About half of the $21$ GMAT Focus Quant questions are algebra or need it inside a word problem. Many answer choices are \emph{expressions} such as $\frac{100d}{p}$, so you need not only to solve but also to translate and to check expressions quickly.
\begin{rule}[three strategies]
\begin{enumerate}
\item \textbf{Solve} directly, aiming at the quantity that is asked.
\item \textbf{Pick numbers} when the choices contain variables.
\item \textbf{Backsolve} when the choices are simple numbers: plug them in.
\end{enumerate}
\end{rule}
\begin{example}
Recall factoring: $x^{2} - 5x + 6 = (x - 2)(x - 3)$, because $(-2) + (-3) = -5$ and $(-2)(-3) = 6$.
\end{example}`,
      steps: [
        {
          say: r`Welcome back. Algebra is the other half of GMAT Focus Quant: about half of the 21 questions use it directly or inside a word problem. And often the answer choices are expressions, not numbers — so translating and checking expressions matters as much as solving.`,
          board: [
            { type: 'write', text: 'GMAT Focus Quant: algebra', color: BLUE },
            { type: 'write', text: 'equations · systems · quadratics · sequences' },
            { type: 'write', text: 'strategies: solve / pick numbers / backsolve', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`A quick warm-up you will use all lesson: factoring. To factor $x^2 - 5x + 6$, look for two numbers that add to $-5$ and multiply to 6. They are $-2$ and $-3$, so it is $(x - 2)(x - 3)$.`,
          board: [
            { type: 'write', text: r`$x^{2} - 5x + 6$: sum $-5$, product $6$` },
            { type: 'write', text: r`$= (x - 2)(x - 3)$`, color: GREEN },
          ],
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
If $3x + 2y = 11$ and $x + 2y = 5$, what is $x + y$?
\end{example}
\begin{solution}
Add the equations: $4x + 4y = 16$, so $x + y = 4$. (Solving fully gives $x = 3$, $y = 1$, the same result, but more slowly.)
\end{solution}
\begin{remark}
On the GMAT, look at the expression that is asked before you start solving. Adding, subtracting or scaling whole equations often produces it in one step.
\end{remark}`,
      steps: [
        {
          say: r`Here is a typical GMAT question: $3x + 2y = 11$ and $x + 2y = 5$; what is $x + y$? The reflex is to solve for $x$, then $y$, then add. That works — but look at what is asked first.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3x + 2y = 11$, $x + 2y = 5$`, color: BLUE },
            { type: 'write', text: r`$x + y = \ ?$`, color: BLUE },
          ],
        },
        {
          say: r`Add the two equations: $4x + 4y = 16$. Divide by 4: $x + y = 4$. Done in one line. The GMAT rewards asking yourself "what do they want?" before "what is $x$?".`,
          board: [
            { type: 'write', text: r`add: $4x + 4y = 16$` },
            { type: 'write', text: r`$x + y = 4$`, color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: 'Target the asked expression!', color: RED },
          ],
        },
      ],
    },
    /* 3. linear */
    {
      materialLatex: r`\begin{rule}[clearing fractions]
Multiply every term by the least common denominator.
\end{rule}
\begin{example}
$\frac{x}{3} + \frac{x}{4} = 14$. Multiply by $12$: $4x + 3x = 168$, so $7x = 168$ and $x = 24$.
\end{example}
\begin{rule}[special systems]
For $a_1 x + b_1 y = c_1$ and $a_2 x + b_2 y = c_2$:
\begin{itemize}
\item if $\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$, the lines are parallel: \textbf{no solution};
\item if $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$, the equations are the same line: \textbf{infinitely many} solutions;
\item otherwise there is exactly one solution.
\end{itemize}
\end{rule}`,
      steps: [
        {
          say: r`Linear equations: if there are fractions, kill them first. Multiply every term by the least common denominator. For $\frac{x}{3} + \frac{x}{4} = 14$, multiply by 12: $4x + 3x = 168$, so $7x = 168$ and $x = 24$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{x}{3} + \frac{x}{4} = 14$ $\quad | \cdot 12$`,
              color: BLUE,
            },
            { type: 'write', text: r`$4x + 3x = 168$` },
            { type: 'write', text: r`$7x = 168 \Rightarrow x = 24$`, color: GREEN },
          ],
        },
        {
          say: r`Systems: usually exactly one solution. But the GMAT loves the special cases. If the $x$ and $y$ coefficients are proportional, the lines are parallel — no solution — unless the constants are proportional too, and then it is the same line, infinitely many solutions.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2} \Rightarrow \text{no solution}`,
            },
            {
              type: 'formula',
              latex: r`\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2} \Rightarrow \text{infinitely many}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Try it. Make the coefficients of $x$ and $y$ proportional, then check that the constants are not.`,
          board: [
            { type: 'write', text: r`$2x + 3y = 12$, $4x + ky = 20$: no solution?`, color: BLUE },
          ],
          check: {
            question: r`For what value of $k$ does the system $2x + 3y = 12$, $4x + ky = 20$ have no solution?`,
            choices: [r`$6$`, r`$3$`, r`$-6$`, r`$4$`],
            answerIndex: 0,
            explanation: r`Doubling the first equation gives $4x + 6y = 24$. With $k = 6$ the second is $4x + 6y = 20$: same left side, different constant, so the lines are parallel and there is no solution.`,
          },
        },
      ],
    },
    /* 4. quadratics */
    {
      materialLatex: r`\begin{theorem}[zero-product property]
$AB = 0$ if and only if $A = 0$ or $B = 0$.
\end{theorem}
\begin{example}
$x^{2} - 2x - 15 = 0 \Rightarrow (x - 5)(x + 3) = 0 \Rightarrow x = 5$ or $x = -3$.
\end{example}
\begin{rule}[special products]
\[ (a + b)^{2} = a^{2} + 2ab + b^{2}, \quad (a - b)^{2} = a^{2} - 2ab + b^{2}, \quad a^{2} - b^{2} = (a - b)(a + b). \]
\end{rule}
\begin{example}
If $x - y = 3$ and $x + y = 7$, then $x^{2} - y^{2} = 3 \cdot 7 = 21$.
\end{example}
\begin{example}
If $a + b = 6$ and $ab = 5$, then $a^{2} + b^{2} = (a + b)^{2} - 2ab = 36 - 10 = 26$.
\end{example}`,
      steps: [
        {
          say: r`Quadratics: move everything to one side, factor, and use the zero-product property. For $x^2 - 2x - 15 = 0$ we need two numbers with sum $-2$ and product $-15$: $-5$ and 3. So $x = 5$ or $x = -3$ — two roots, and the GMAT will often ask about both.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^{2} - 2x - 15 = 0$`, color: BLUE },
            { type: 'write', text: r`$(x - 5)(x + 3) = 0$` },
            { type: 'write', text: r`$x = 5$ or $x = -3$`, color: GREEN },
          ],
        },
        {
          say: r`Now the GMAT's favourite shortcut: special products. If $x - y = 3$ and $x + y = 7$, then $x^2 - y^2$ is just $3 \cdot 7 = 21$ — no need for $x$ and $y$. Memorise these three identities; they appear in disguise all the time.`,
          board: [
            { type: 'formula', latex: r`(a \pm b)^2 = a^2 \pm 2ab + b^2` },
            { type: 'formula', latex: r`a^2 - b^2 = (a - b)(a + b)` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$x^{2} - y^{2} = (x - y)(x + y) = 3 \cdot 7 = 21$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Your turn. You do not know $a$ and $b$ separately — and you do not need them. Which identity contains $a + b$, $ab$ and $a^2 + b^2$?`,
          board: [
            { type: 'write', text: r`$a + b = 6$, $ab = 5$; $a^{2} + b^{2} = \ ?$`, color: BLUE },
          ],
          check: {
            question: r`If $a + b = 6$ and $ab = 5$, what is $a^{2} + b^{2}$?`,
            choices: [r`$26$`, r`$36$`, r`$31$`, r`$16$`],
            answerIndex: 0,
            explanation: r`$(a + b)^{2} = a^{2} + 2ab + b^{2}$, so $a^{2} + b^{2} = 36 - 2 \cdot 5 = 26$. Check: $a = 1$, $b = 5$ gives $1 + 25 = 26$ ✓.`,
          },
        },
      ],
    },
    /* 5. sequences */
    {
      materialLatex: r`\begin{definition}
An \textbf{arithmetic sequence} adds the same number $d$ (the common difference) each time: $a_{n} = a_{1} + (n - 1)d$.
\end{definition}
\begin{theorem}[sum]
\[ S_{n} = a_{1} + a_{2} + \dots + a_{n} = \frac{n(a_{1} + a_{n})}{2}, \]
the number of terms times the average of the first and the last term.
\end{theorem}
\begin{example}
The multiples of $3$ from $3$ to $99$: there are $\frac{99 - 3}{3} + 1 = 33$ terms, and their sum is $33 \cdot \frac{3 + 99}{2} = 33 \cdot 51 = 1683$.
\end{example}`,
      steps: [
        {
          say: r`Arithmetic sequences: you add the same difference $d$ each time. From $a_1$ to $a_n$ you take $n - 1$ steps, so $a_n = a_1 + (n - 1)d$. That "minus one" is the classic fence-post trap: 10 fence posts have only 9 gaps.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`a_n = a_1 + (n - 1)d` },
            { type: 'formula', latex: r`S_n = \frac{n(a_1 + a_n)}{2}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The sum is the number of terms times the average of the first and last term. Sum of the multiples of 3 from 3 to 99: count the terms — $\frac{99 - 3}{3} + 1 = 33$ — then the average is $\frac{3 + 99}{2} = 51$. So the sum is $33 \cdot 51 = 1683$.`,
          board: [
            { type: 'write', text: r`$3 + 6 + \dots + 99$`, color: BLUE },
            { type: 'write', text: r`$n = \frac{99 - 3}{3} + 1 = 33$` },
            { type: 'write', text: r`average $= \frac{3 + 99}{2} = 51$` },
            { type: 'write', text: r`$S = 33 \cdot 51 = 1683$`, color: GREEN },
          ],
        },
        {
          say: r`Quick one: use the $n$th-term formula, and watch the $n - 1$.`,
          board: [{ type: 'write', text: r`$a_{1} = 7$, $d = 4$; $a_{20} = \ ?$`, color: BLUE }],
          check: {
            question: r`In an arithmetic sequence, $a_{1} = 7$ and the common difference is $4$. What is $a_{20}$?`,
            choices: [r`$83$`, r`$87$`, r`$80$`, r`$76$`],
            answerIndex: 0,
            explanation: r`$a_{20} = 7 + 19 \cdot 4 = 83$. The choice $87$ uses $20$ steps instead of $19$.`,
          },
        },
      ],
    },
    /* 6. strategies */
    {
      materialLatex: r`\begin{rule}[picking numbers]
When the answer choices contain variables: choose simple values for the variables, compute the target number, then test \emph{every} choice. Avoid $0$, $1$ and values that make two choices equal.
\end{rule}
\begin{example}
Pens cost $p$ cents each. How many pens can be bought for $d$ dollars? Pick $p = 50$, $d = 2$: $200$ cents buy $4$ pens. Only $\frac{100d}{p} = \frac{200}{50} = 4$ matches.
\end{example}
\begin{rule}[backsolving]
When the choices are numbers and the question is "which value satisfies\dots", plug the choices into the conditions. GMAT choices are usually in increasing order, so start with the middle one: if it is too small or too large, you know which way to go.
\end{rule}`,
      steps: [
        {
          say: r`Strategy one: picking numbers. Pens cost $p$ cents each; how many can you buy with $d$ dollars? Abstract — so make it concrete. Let a pen cost 50 cents and let $d = 2$ dollars, which is 200 cents. You can buy 4 pens. Now test the choices: only $\frac{100d}{p}$ gives 4.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`pens at $p$ cents, budget $d$ dollars`, color: BLUE },
            { type: 'write', text: r`pick $p = 50$, $d = 2$: $200 \div 50 = 4$ pens` },
            { type: 'write', text: r`$\frac{100d}{p} = \frac{200}{50} = 4$ ✓`, color: GREEN },
            { type: 'write', text: r`$\frac{dp}{100} = 1$ ✗` },
          ],
        },
        {
          say: r`Strategy two: backsolving. If the choices are numbers, they are almost always in increasing order. Plug in the middle choice: if it is too big, the answer is smaller, so you have eliminated three choices with one test. Both strategies avoid long algebra under time pressure.`,
          board: [
            { type: 'write', text: 'Backsolve: try the middle choice first', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'too big → go down; too small → go up' },
          ],
        },
        {
          say: r`Pick numbers on this one. Let $m = 60$ miles and $h = 1$ hour, so the speed is 60 miles per hour, and $t = 30$ minutes. What distance should the right choice give?`,
          board: [
            { type: 'write', text: r`$m$ miles in $h$ hours; miles in $t$ minutes?`, color: BLUE },
          ],
          check: {
            question: r`A train travels $m$ miles in $h$ hours at a constant speed. How many miles does it travel in $t$ minutes?`,
            choices: [
              r`$\frac{mt}{60h}$`,
              r`$\frac{60mt}{h}$`,
              r`$\frac{mh}{60t}$`,
              r`$\frac{60m}{ht}$`,
            ],
            answerIndex: 0,
            explanation: r`With $m = 60$, $h = 1$, $t = 30$ the train goes $30$ miles. Only $\frac{mt}{60h} = \frac{1800}{60} = 30$ matches.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}[basic]
Solve $5(x - 2) = 3x + 8$.
\end{example}
\begin{solution}
$5x - 10 = 3x + 8 \Rightarrow 2x = 18 \Rightarrow x = 9$.
\end{solution}
\begin{example}[typical]
A theater sold $30$ tickets: adult tickets at $12$ dollars and child tickets at $7$ dollars, for $290$ dollars in total. How many adult tickets were sold?
\end{example}
\begin{solution}
$a + c = 30$ and $12a + 7c = 290$. Substitute $c = 30 - a$: $12a + 210 - 7a = 290$, so $5a = 80$ and $a = 16$ ($c = 14$; check: $192 + 98 = 290$).
\end{solution}
\begin{example}[typical]
If $x + \frac{12}{x} = 7$ and $x > 3$, what is $x$?
\end{example}
\begin{solution}
Multiply by $x \ne 0$: $x^{2} - 7x + 12 = 0$, $(x - 3)(x - 4) = 0$, so $x = 3$ or $x = 4$. Since $x > 3$, $x = 4$.
\end{solution}
\begin{example}[hardest]
If $2^{x} \cdot 4^{x + 1} = 2^{11}$, what is $x$?
\end{example}
\begin{solution}
Write everything with base $2$: $4^{x + 1} = 2^{2x + 2}$, so $2^{3x + 2} = 2^{11}$, $3x + 2 = 11$ and $x = 3$.
\end{solution}`,
      steps: [
        {
          say: r`The example ladder. Basic: $5(x - 2) = 3x + 8$. Distribute, collect the $x$ terms on one side: $2x = 18$, so $x = 9$. Check: $5 \cdot 7 = 35$ and $27 + 8 = 35$ ✓.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $5(x - 2) = 3x + 8$`, color: BLUE },
            { type: 'write', text: r`$5x - 10 = 3x + 8$` },
            { type: 'write', text: r`$2x = 18 \Rightarrow x = 9$`, color: GREEN },
          ],
        },
        {
          say: r`Typical word system: 30 tickets, adults pay 12 dollars, children 7, total 290 dollars. Two unknowns, two equations. Substitute $c = 30 - a$: $5a + 210 = 290$, so $a = 16$ adult tickets. Always check: $192 + 98 = 290$ ✓.`,
          board: [
            { type: 'write', text: r`2) $a + c = 30$, $12a + 7c = 290$`, color: BLUE },
            { type: 'write', text: r`$12a + 7(30 - a) = 290$` },
            { type: 'write', text: r`$5a + 210 = 290 \Rightarrow a = 16$`, color: GREEN },
            { type: 'write', text: r`check: $12 \cdot 16 + 7 \cdot 14 = 192 + 98 = 290$ ✓` },
          ],
        },
        {
          say: r`A quadratic in disguise: $x - \frac{6}{x} = 1$. Multiply by $x$: $x^2 - x - 6 = 0$, which is $(x - 3)(x + 2) = 0$. Two answers, 3 and $-2$ — the GMAT then adds a condition to pick one. Now you try with a condition.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $x - \frac{6}{x} = 1$ $\quad | \cdot x$`, color: BLUE },
            { type: 'write', text: r`$x^{2} - x - 6 = 0$` },
            {
              type: 'write',
              text: r`$(x - 3)(x + 2) = 0 \Rightarrow x = 3$ or $x = -2$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`If $x + \frac{12}{x} = 7$ and $x > 3$, what is the value of $x$?`,
            choices: [r`$4$`, r`$3$`, r`$7$`, r`$12$`],
            answerIndex: 0,
            explanation: r`$x^{2} - 7x + 12 = 0$, $(x - 3)(x - 4) = 0$, so $x = 3$ or $x = 4$. The condition $x > 3$ leaves $x = 4$. Check: $4 + 3 = 7$ ✓.`,
          },
        },
        {
          say: r`Hardest rung: exponents with different bases. $2^x \cdot 4^{x + 1} = 2^{11}$. Rewrite 4 as $2^2$, so $4^{x + 1} = 2^{2x + 2}$. Multiply powers by adding exponents: $2^{3x + 2} = 2^{11}$. Same base, so the exponents are equal: $3x + 2 = 11$, $x = 3$.`,
          board: [
            { type: 'write', text: r`4) $2^{x} \cdot 4^{x + 1} = 2^{11}$`, color: BLUE },
            { type: 'write', text: r`$2^{x} \cdot 2^{2x + 2} = 2^{11}$` },
            { type: 'write', text: r`$2^{3x + 2} = 2^{11} \Rightarrow 3x + 2 = 11$` },
            { type: 'write', text: r`$x = 3$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[trap 1: dividing by a variable]
$x^{2} = 5x$ does \emph{not} give only $x = 5$. Factor instead: $x(x - 5) = 0$, so $x = 0$ or $x = 5$.
\end{remark}
\begin{remark}[trap 2: the negative root]
$x^{2} = 16 \Rightarrow x = 4$ or $x = -4$.
\end{remark}
\begin{remark}[trap 3: squaring a sum]
$(a + b)^{2} = a^{2} + 2ab + b^{2} \ne a^{2} + b^{2}$.
\end{remark}
\begin{remark}[trap 4: inequalities]
Multiplying or dividing an inequality by a negative number reverses it: $-2x > 6 \Rightarrow x < -3$.
\end{remark}`,
      steps: [
        {
          say: r`Now the traps. Trap one: dividing both sides by $x$. From $x^2 = 5x$ people write $x = 5$ and lose $x = 0$. Never divide by something that could be zero — factor instead. Trap two: $x^2 = 16$ has two roots, 4 and $-4$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^{2} = 5x \Rightarrow x = 5$ ✗ (lost $0$)`, color: RED },
            { type: 'write', text: r`$x(x - 5) = 0 \Rightarrow x = 0$ or $x = 5$ ✓`, color: GREEN },
            { type: 'write', text: r`$x^{2} = 16 \Rightarrow x = \pm 4$`, color: GREEN },
          ],
        },
        {
          say: r`Trap three: $(a + b)^2$ is not $a^2 + b^2$ — the middle term $2ab$ is there. Trap four: when you multiply or divide an inequality by a negative number, flip the sign. $-2x > 6$ gives $x < -3$. Test: $x = -4$ gives $8 > 6$ ✓.`,
          board: [
            { type: 'write', text: r`$(a + b)^{2} = a^{2} + b^{2}$ ✗`, color: RED },
            { type: 'write', text: r`$-2x > 6 \Rightarrow x < -3$ (sign flips!)`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Check yourself on trap one. Do not divide by $x$ — move everything to one side and factor completely.`,
          board: [{ type: 'write', text: r`$x^{3} = 4x$: how many solutions?`, color: BLUE }],
          check: {
            question: r`How many real numbers $x$ satisfy $x^{3} = 4x$?`,
            choices: [r`$3$`, r`$1$`, r`$2$`, r`$0$`],
            answerIndex: 0,
            explanation: r`$x^{3} - 4x = x(x - 2)(x + 2) = 0$, so $x = 0$, $2$ or $-2$: three solutions. Dividing by $x$ loses $0$, and taking only the positive root loses $-2$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Read the question first: combine whole equations to reach the asked expression.
\item Linear: clear fractions with the LCD; proportional coefficients mean no solution or infinitely many.
\item Quadratics: factor, zero-product property, keep both roots; special products $(a \pm b)^{2}$, $a^{2} - b^{2}$.
\item Arithmetic sequences: $a_{n} = a_{1} + (n - 1)d$, $S_{n} = \frac{n(a_{1} + a_{n})}{2}$.
\item Exponents: rewrite with the same base and compare exponents.
\item Strategies: pick numbers for variable choices, backsolve from the middle numeric choice.
\end{itemize}
\textbf{What to drill next:} timed sets of $10$ algebra questions with variable answer choices (practise picking numbers), and quadratic questions with conditions. Next topic: word problems.`,
      steps: [
        {
          say: r`Let us sum up. First read what is asked — often you can combine equations and skip finding every variable. Linear equations: clear fractions; systems: elimination, and watch for proportional coefficients. Quadratics: factor and keep both roots.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'target the asked expression' },
            { type: 'write', text: r`$a^{2} - b^{2} = (a - b)(a + b)$` },
            {
              type: 'write',
              text: r`$a_{n} = a_{1} + (n - 1)d$, $S_{n} = \frac{n(a_{1} + a_{n})}{2}$`,
            },
          ],
        },
        {
          say: r`When the choices contain variables, pick numbers; when they are numbers, backsolve from the middle. And never divide by a variable. What to drill next: timed sets with variable answer choices and quadratics with conditions. Next lesson: word problems. Great work!`,
          board: [
            { type: 'write', text: 'pick numbers · backsolve from the middle' },
            { type: 'write', text: 'never divide by a variable!', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: 'Drill: variable choices, quadratics', color: GREEN },
          ],
        },
      ],
    },
  ],
};
