import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Digital SAT. Equivalent expressions — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-adv-equivalent-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Equivalent Expressions (Digital SAT)',
    objectives: [
      'Explain what it means for two expressions to be equivalent and disprove equivalence with one number',
      'Distribute, multiply binomials and combine like terms quickly and without sign errors',
      r`Use the identities $(a \pm b)^2$ and $a^2 - b^2$ in both directions, and factor $x^2 + px + q$`,
      'Simplify rational expressions by cancelling common factors and find constants by matching coefficients',
      'Check answers by plugging in a number or by graphing both expressions in Desmos',
    ],
    prerequisites: [
      'Operations with negative numbers',
      'The distributive property',
      r`Exponent rules: $x \cdot x = x^2$`,
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: like terms and the distributive property',
        goal: 'Refresh combining like terms and distributing, including a negative factor',
        keyPoints: [
          'Like terms have the same variable part',
          '$a(b + c) = ab + ac$',
          'A minus sign in front of parentheses changes every sign inside',
        ],
        exampleIdeas: ['$3x + 2y - x + 4y = 2x + 6y$', '$5(x - 2) - 3x = 2x - 10$'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Is $(x + 3)^2$ the same as $x^2 + 9$?',
        goal: 'See that a single number can prove two expressions are not equivalent',
        keyPoints: [r`Test a value: $x = 1$ gives $16 \ne 10$`, 'One counterexample is enough'],
        exampleIdeas: ['$(x + 3)^2$ vs $x^2 + 9$'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Equivalent expressions',
        goal: 'Define equivalence and the plug-in strategy for multiple-choice questions',
        keyPoints: [
          'Equal for every value of the variable (where both are defined)',
          'Plug-in: choose a value like $x = 2$ or $3$, not $0$ or $1$',
          'Desmos: equivalent expressions have the same graph',
        ],
        exampleIdeas: ['$2(x + 3) - (x - 4) = x + 10$'],
      },
      {
        id: 'multiply',
        kind: 'method',
        title: 'Distributing and multiplying binomials',
        goal: 'Expand products term by term and combine like terms',
        keyPoints: [
          'Distribute, then combine like terms',
          'Binomial times binomial: every term times every term (4 products)',
          r`Shortcut: $(x + a)(x + b) = x^2 + (a + b)x + ab$`,
        ],
        exampleIdeas: [
          '$3(x - 4) - 2(x - 5) = x - 2$',
          '$(x + 3)(x - 5) = x^2 - 2x - 15$',
          '$(2x - 1)(x + 4) = 2x^2 + 7x - 4$',
        ],
      },
      {
        id: 'identities',
        kind: 'theorem',
        title: 'Special products and factoring',
        goal: 'Use the square and difference-of-squares identities in both directions',
        keyPoints: [
          '$(a + b)^2 = a^2 + 2ab + b^2$, $(a - b)^2 = a^2 - 2ab + b^2$',
          '$a^2 - b^2 = (a - b)(a + b)$',
          'Factor $x^2 + px + q$: two numbers with sum $p$ and product $q$',
        ],
        exampleIdeas: [
          '$(3x - 2)^2 = 9x^2 - 12x + 4$',
          '$49x^2 - 16 = (7x - 4)(7x + 4)$',
          '$x^2 + 7x + 12 = (x + 3)(x + 4)$',
        ],
      },
      {
        id: 'simplify',
        kind: 'method',
        title: 'Cancelling factors and matching coefficients',
        goal: 'Simplify rational expressions and find constants in identities',
        keyPoints: [
          'Factor first, then cancel common FACTORS (never terms)',
          'State the excluded value',
          'Identity for all $x$: coefficients of like powers are equal',
        ],
        exampleIdeas: [
          r`$\frac{x^2 + 5x + 6}{x + 2} = x + 3$`,
          '$(ax + 5)(2x - 1) = 6x^2 + bx - 5$: $a = 3$, $b = 7$',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder: linear simplification → polynomial subtraction → rational simplification → parameter → plug-in check',
        keyPoints: [
          'Subtracting a parenthesis',
          'Subtracting polynomials',
          'Factor and cancel',
          'Find a constant in a perfect square',
          'Difference of two squares of binomials',
        ],
        exampleIdeas: [
          '$4(2x - 3) - (5x - 7) = 3x - 5$',
          '$(4x^2 - 3x + 5) - (x^2 - 2x - 1) = 3x^2 - x + 6$',
          r`$\frac{x^2 - x - 12}{x - 4} = x + 3$`,
          r`$(2x + k)^2 = 4x^2 + 20x + 25 \Rightarrow k = 5$`,
          '$(x + 2)^2 - (x - 2)^2 = 8x$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the most common errors and how to avoid them',
        keyPoints: [
          r`$(x + 5)^2 \ne x^2 + 25$`,
          'Sign errors after a minus sign',
          'Cancelling terms instead of factors',
        ],
        exampleIdeas: [
          '$(x + 5)^2 = x^2 + 10x + 25$',
          '$-(x - 3) = -x + 3$',
          r`$\frac{x + 6}{6} \ne x$`,
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the main ideas and connect them to the next SAT topics',
        keyPoints: [
          'Two expressions are equivalent when they are equal for every value of the variable, so a single value where they differ proves they are not equivalent.',
          r`Expand by distributing every term and combining like terms, and know $(a \pm b)^2 = a^2 \pm 2ab + b^2$ and $a^2 - b^2 = (a - b)(a + b)$ in both directions.`,
          'Simplify fractions by factoring and cancelling common factors only, find constants by matching coefficients, and check with a test value or Desmos.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Like terms} have the same variable part: $3x$ and $-x$ are like terms, $3x$ and $3x^2$ are not. Only like terms can be combined.
\begin{rule}[distributive property]
$a(b + c) = ab + ac$. A minus sign in front of parentheses multiplies every term inside by $-1$: $-(x - 4) = -x + 4$.
\end{rule}
\begin{example}
$3x + 2y - x + 4y = 2x + 6y$. \quad $5(x - 2) - 3x = 5x - 10 - 3x = 2x - 10$.
\end{example}`,
      steps: [
        {
          say: r`Welcome! "Which expression is equivalent to…" is one of the most common question types in the SAT Advanced Math domain. It all rests on two skills: combining like terms and the distributive property. Let us warm up.`,
          board: [
            { type: 'write', text: 'Two basic tools', color: BLUE },
            { type: 'write', text: r`like terms: $3x - x = 2x$ (not with $x^2$!)` },
            { type: 'write', text: r`distribute: $a(b + c) = ab + ac$` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Look: $3x + 2y - x + 4y$. Group the $x$-terms, $3x - x = 2x$, and the $y$-terms, $2y + 4y = 6y$. The result is $2x + 6y$ — and it cannot be combined further, because $x$ and $y$ are not like terms.`,
          board: [
            { type: 'write', text: r`$3x + 2y - x + 4y$` },
            { type: 'write', text: r`$= (3x - x) + (2y + 4y) = 2x + 6y$`, color: GREEN },
          ],
        },
        {
          say: r`Your turn. Distribute first, then combine.`,
          board: [{ type: 'write', text: r`$5(x - 2) - 3x = ?$`, color: RED }],
          check: {
            question: r`Which expression is equivalent to $5(x - 2) - 3x$?`,
            choices: [r`$2x - 2$`, r`$2x + 10$`, r`$2x - 10$`, r`$8x - 10$`],
            answerIndex: 2,
            explanation: r`$5(x - 2) = 5x - 10$, so $5x - 10 - 3x = 2x - 10$. The $5$ multiplies both terms inside the parentheses.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A student claims that $(x + 3)^2 = x^2 + 9$. Is that true?
\end{example}
\begin{solution}
Try $x = 1$: $(1 + 3)^2 = 16$, but $1^2 + 9 = 10$. Since $16 \ne 10$, the expressions are \emph{not} equivalent. In fact $(x + 3)^2 = (x + 3)(x + 3) = x^2 + 6x + 9$.
\end{solution}
One value where two expressions differ is enough to prove they are not equivalent.`,
      steps: [
        {
          say: r`Here is a claim many students believe: $(x + 3)^2$ equals $x^2 + 9$. Is it true? Do not argue — test. Put $x = 1$: the left side is $4^2 = 16$, the right side is $1 + 9 = 10$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(x + 3)^2 \overset{?}{=} x^2 + 9$`, color: BLUE },
            { type: 'write', text: r`$x = 1$: $16$ vs $10$ ✗`, color: RED },
          ],
        },
        {
          say: r`Sixteen is not ten, so they are not equivalent — one number settles it. The correct expansion is $(x + 3)(x + 3) = x^2 + 6x + 9$. Today you will learn to expand correctly and to use number tests as a quick SAT weapon.`,
          board: [
            { type: 'write', text: r`$(x + 3)^2 = (x + 3)(x + 3)$` },
            { type: 'write', text: r`$= x^2 + 6x + 9$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
Two expressions are \textbf{equivalent} if they have the same value for \emph{every} value of the variable for which both are defined. We then write them with an equals sign, e.g. $2(x + 3) = 2x + 6$; such an equation is an \textbf{identity}.
\end{definition}
\begin{remark}[plug-in strategy]
To check answer choices, substitute a convenient value, such as $x = 2$ or $x = 3$, into the original expression and into each choice. A choice with a different value is eliminated. Avoid $x = 0$ and $x = 1$: many wrong expressions agree there. If two choices survive, test a second value.
\end{remark}
\begin{remark}[Desmos]
Graph the original expression and a choice as $y = \ldots$. Equivalent expressions produce the same graph.
\end{remark}`,
      steps: [
        {
          say: r`Definition: two expressions are equivalent if they give the same value for every value of $x$ where both are defined. Then their equality is an identity — true for all $x$, not just for one solution.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Equivalent expressions', color: BLUE },
            { type: 'write', text: r`same value for EVERY $x$` },
            { type: 'write', text: r`e.g. $2(x + 3) = 2x + 6$ (identity)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`This gives a time-saving SAT strategy: plug in a number. Choose $x = 2$ or $3$ — avoid 0 and 1, where many wrong expressions agree by accident. Compute the original once, then compare with each choice. In Desmos, you can graph both: the same graph means equivalent.`,
          board: [
            { type: 'write', text: r`plug in $x = 2$ or $3$ (not $0$, $1$)`, color: RED },
            { type: 'write', text: 'different value → eliminate the choice' },
            { type: 'write', text: 'Desmos: same graph = equivalent', color: GREEN },
          ],
        },
        {
          say: r`Try the plug-in strategy, or simplify directly. With $x = 2$ the original expression equals twelve.`,
          board: [{ type: 'write', text: r`$2(x + 3) - (x - 4)$; $x = 2$: $10 + 2 = 12$` }],
          check: {
            question: r`Which expression is equivalent to $2(x + 3) - (x - 4)$?`,
            choices: [r`$x + 2$`, r`$x + 10$`, r`$x - 1$`, r`$3x + 2$`],
            answerIndex: 1,
            explanation: r`$2x + 6 - x + 4 = x + 10$. With $x = 2$: $12$, and only $x + 10$ gives $12$ ($4$, $1$, $8$ for the others).`,
          },
        },
      ],
    },
    /* 4. multiply */
    {
      materialLatex: r`\begin{example}
$3(x - 4) - 2(x - 5) = 3x - 12 - 2x + 10 = x - 2$.
\end{example}
\begin{rule}[product of two binomials]
Multiply every term of the first factor by every term of the second (four products), then combine like terms:
\[ (a + b)(c + d) = ac + ad + bc + bd. \]
In particular, $(x + a)(x + b) = x^2 + (a + b)x + ab$.
\end{rule}
\begin{example}
$(x + 3)(x - 5) = x^2 - 5x + 3x - 15 = x^2 - 2x - 15$.

$(2x - 1)(x + 4) = 2x^2 + 8x - x - 4 = 2x^2 + 7x - 4$.
\end{example}`,
      steps: [
        {
          say: r`Start with distributing twice. In $3(x - 4) - 2(x - 5)$, the $-2$ multiplies both terms: $-2 \cdot (-5) = +10$. So we get $3x - 12 - 2x + 10$, which is $x - 2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3(x - 4) - 2(x - 5)$`, color: BLUE },
            { type: 'write', text: r`$= 3x - 12 - 2x + 10$` },
            { type: 'write', text: r`$= x - 2$`, color: GREEN },
          ],
        },
        {
          say: r`Binomial times binomial: every term times every term — four products. $(x + 3)(x - 5)$: $x \cdot x = x^2$, $x \cdot (-5) = -5x$, $3x$, and $3 \cdot (-5) = -15$. Combine: $x^2 - 2x - 15$. Shortcut: the middle coefficient is the sum $3 + (-5)$, the constant is the product.`,
          board: [
            { type: 'write', text: r`$(x + 3)(x - 5)$`, color: BLUE },
            { type: 'write', text: r`$= x^2 - 5x + 3x - 15$` },
            { type: 'write', text: r`$= x^2 - 2x - 15$`, color: GREEN },
            { type: 'formula', latex: r`(x + a)(x + b) = x^2 + (a + b)x + ab` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`With a leading coefficient, do all four products carefully. $(2x - 1)(x + 4)$: $2x^2$, plus $8x$, minus $x$, minus 4. So $2x^2 + 7x - 4$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(2x - 1)(x + 4)$`, color: BLUE },
            { type: 'write', text: r`$= 2x^2 + 8x - x - 4$` },
            { type: 'write', text: r`$= 2x^2 + 7x - 4$`, color: GREEN },
          ],
        },
        {
          say: r`Your turn. Four products, then combine the two middle terms.`,
          board: [{ type: 'write', text: r`$(3x + 2)(x - 4) = ?$` }],
          check: {
            question: r`Which expression is equivalent to $(3x + 2)(x - 4)$?`,
            choices: [r`$3x^2 - 8$`, r`$3x^2 - 14x - 8$`, r`$3x^2 + 10x - 8$`, r`$3x^2 - 10x - 8$`],
            answerIndex: 3,
            explanation: r`$3x^2 - 12x + 2x - 8 = 3x^2 - 10x - 8$. Check with $x = 2$: $8 \cdot (-2) = -16$ and $12 - 20 - 8 = -16$ ✓.`,
          },
        },
      ],
    },
    /* 5. identities */
    {
      materialLatex: r`\begin{theorem}[special products]
\[ (a + b)^2 = a^2 + 2ab + b^2, \qquad (a - b)^2 = a^2 - 2ab + b^2, \qquad a^2 - b^2 = (a - b)(a + b). \]
\end{theorem}
\begin{proof}
$(a + b)^2 = (a + b)(a + b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$. Similarly $(a - b)(a + b) = a^2 + ab - ba - b^2 = a^2 - b^2$.
\end{proof}
\begin{example}
$(3x - 2)^2 = 9x^2 - 12x + 4$. \quad $49x^2 - 16 = (7x)^2 - 4^2 = (7x - 4)(7x + 4)$.
\end{example}
\begin{rule}[factoring $x^2 + px + q$]
Find two numbers with sum $p$ and product $q$: if they are $m$ and $n$, then $x^2 + px + q = (x + m)(x + n)$.
\end{rule}`,
      steps: [
        {
          say: r`Three identities save enormous time on the SAT. The square of a sum, the square of a difference, and the difference of squares. Note the middle term $2ab$ — it is exactly what students forget.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Special products', color: BLUE },
            { type: 'formula', latex: r`(a \pm b)^2 = a^2 \pm 2ab + b^2` },
            { type: 'formula', latex: r`a^2 - b^2 = (a - b)(a + b)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Use them in both directions. Expanding: $(3x - 2)^2$ — here $a = 3x$, $b = 2$, so $9x^2 - 12x + 4$. Factoring: $49x^2 - 16$ is $(7x)^2 - 4^2$, so it equals $(7x - 4)(7x + 4)$.`,
          board: [
            { type: 'write', text: r`$(3x - 2)^2 = 9x^2 - 2 \cdot 3x \cdot 2 + 4$` },
            { type: 'write', text: r`$= 9x^2 - 12x + 4$`, color: GREEN },
            { type: 'write', text: r`$49x^2 - 16 = (7x - 4)(7x + 4)$`, color: GREEN },
          ],
        },
        {
          say: r`For a trinomial $x^2 + px + q$, look for two numbers whose sum is $p$ and whose product is $q$. For $x^2 + 7x + 12$: which pair has product 12 and sum 7?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 + 7x + 12$: product $12$, sum $7$`, color: BLUE },
          ],
          check: {
            question: r`Which expression is equivalent to $x^2 + 7x + 12$?`,
            choices: [
              r`$(x + 3)(x + 4)$`,
              r`$(x + 2)(x + 6)$`,
              r`$(x + 1)(x + 12)$`,
              r`$(x - 3)(x - 4)$`,
            ],
            answerIndex: 0,
            explanation: r`$3 \cdot 4 = 12$ and $3 + 4 = 7$. The pair $2, 6$ has sum $8$; the pair $-3, -4$ has sum $-7$.`,
          },
        },
        {
          say: r`And the difference of squares in the factoring direction. Spot the two squares first.`,
          board: [{ type: 'write', text: r`$4x^2 - 25 = ?$` }],
          check: {
            question: r`Which expression is equivalent to $4x^2 - 25$?`,
            choices: [
              r`$(2x - 5)^2$`,
              r`$(4x - 5)(x + 5)$`,
              r`$(2x - 5)(2x + 5)$`,
              r`$(2x - 25)(2x + 1)$`,
            ],
            answerIndex: 2,
            explanation: r`$4x^2 = (2x)^2$ and $25 = 5^2$, so $4x^2 - 25 = (2x - 5)(2x + 5)$. $(2x - 5)^2 = 4x^2 - 20x + 25$ is different.`,
          },
        },
      ],
    },
    /* 6. simplify, match coefficients */
    {
      materialLatex: r`\begin{rule}[simplifying a fraction]
Factor the numerator and the denominator, then cancel common \emph{factors}:
\[ \frac{x^2 + 5x + 6}{x + 2} = \frac{(x + 2)(x + 3)}{x + 2} = x + 3, \qquad x \ne -2. \]
\end{rule}
\begin{theorem}[matching coefficients]
If two polynomials are equal for \emph{all} $x$, then the coefficients of each power of $x$ are equal.
\end{theorem}
\begin{example}
$(ax + 5)(2x - 1) = 6x^2 + bx - 5$ for all $x$. Find $a + b$.
\end{example}
\begin{solution}
The left side is $2ax^2 + (10 - a)x - 5$. Matching $x^2$: $2a = 6$, so $a = 3$. Matching $x$: $b = 10 - 3 = 7$. Hence $a + b = 10$.
\end{solution}`,
      steps: [
        {
          say: r`Rational expressions: factor first, then cancel common factors. $\frac{x^2 + 5x + 6}{x + 2}$: the numerator is $(x + 2)(x + 3)$, so the fraction equals $x + 3$ — for $x \ne -2$, where the original is undefined.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\frac{x^2 + 5x + 6}{x + 2} = \frac{(x + 2)(x + 3)}{x + 2}`,
            },
            { type: 'write', text: r`$= x + 3$, $x \ne -2$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now a hard SAT favourite: an identity with unknown constants. If two polynomials are equal for all $x$, their coefficients must match. $(ax + 5)(2x - 1)$ expands to $2ax^2 + (10 - a)x - 5$. Compare with $6x^2 + bx - 5$.`,
          board: [
            { type: 'write', text: r`$(ax + 5)(2x - 1) = 6x^2 + bx - 5$`, color: BLUE },
            { type: 'write', text: r`$2ax^2 - ax + 10x - 5$` },
            { type: 'write', text: r`$x^2$: $2a = 6$; $x$: $b = 10 - a$`, color: RED },
          ],
        },
        {
          say: r`Finish it: find $a$ from the $x^2$ terms, then $b$ from the $x$ terms.`,
          board: [{ type: 'write', text: r`$a + b = ?$` }],
          check: {
            question: r`If $(ax + 5)(2x - 1) = 6x^2 + bx - 5$ for all $x$, what is $a + b$?`,
            choices: [r`$7$`, r`$13$`, r`$10$`, r`$8$`],
            answerIndex: 2,
            explanation: r`$2a = 6$, so $a = 3$, and $b = 10 - 3 = 7$. Then $a + b = 10$. Check: $(3x + 5)(2x - 1) = 6x^2 + 7x - 5$ ✓.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$4(2x - 3) - (5x - 7) = 8x - 12 - 5x + 7 = 3x - 5$.
\end{example}
\begin{example}
$(4x^2 - 3x + 5) - (x^2 - 2x - 1) = 4x^2 - 3x + 5 - x^2 + 2x + 1 = 3x^2 - x + 6$.
\end{example}
\begin{example}
For $x \ne 4$: $\frac{x^2 - x - 12}{x - 4} = \frac{(x - 4)(x + 3)}{x - 4} = x + 3$.
\end{example}
\begin{example}[SAT]
If $(2x + k)^2 = 4x^2 + 20x + 25$ for all $x$, find $k$.
\end{example}
\begin{solution}
$(2x + k)^2 = 4x^2 + 4kx + k^2$. Matching: $4k = 20$, $k = 5$, and indeed $k^2 = 25$ ✓.
\end{solution}
\begin{example}[SAT hard]
Simplify $(x + 2)^2 - (x - 2)^2$.
\end{example}
\begin{solution}
$(x^2 + 4x + 4) - (x^2 - 4x + 4) = 8x$. Check with $x = 3$: $25 - 1 = 24 = 8 \cdot 3$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Example ladder. First: $4(2x - 3) - (5x - 7)$. The minus in front of the second parenthesis changes both signs: $-5x + 7$. Total: $8x - 12 - 5x + 7 = 3x - 5$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $4(2x - 3) - (5x - 7)$`, color: BLUE },
            { type: 'write', text: r`$= 8x - 12 - 5x + 7$` },
            { type: 'write', text: r`$= 3x - 5$`, color: GREEN },
          ],
        },
        {
          say: r`Subtracting polynomials works the same way: flip every sign of the second one, then combine powers. $4x^2 - x^2 = 3x^2$, $-3x + 2x = -x$, $5 + 1 = 6$. Result: $3x^2 - x + 6$.`,
          board: [
            { type: 'write', text: r`2) $(4x^2 - 3x + 5) - (x^2 - 2x - 1)$`, color: BLUE },
            { type: 'write', text: r`$= 4x^2 - 3x + 5 - x^2 + 2x + 1$` },
            { type: 'write', text: r`$= 3x^2 - x + 6$`, color: GREEN },
          ],
        },
        {
          say: r`Factor and cancel: $\frac{x^2 - x - 12}{x - 4}$. Two numbers with product $-12$ and sum $-1$: $-4$ and $3$. So the numerator is $(x - 4)(x + 3)$, and the fraction simplifies to $x + 3$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`3)\ \frac{x^2 - x - 12}{x - 4} = \frac{(x - 4)(x + 3)}{x - 4}`,
            },
            { type: 'write', text: r`$= x + 3$, $x \ne 4$`, color: GREEN },
          ],
        },
        {
          say: r`SAT level: $(2x + k)^2 = 4x^2 + 20x + 25$ for all $x$. Expand the left side with the square identity and match the $x$-terms.`,
          board: [
            { type: 'write', text: r`4) $(2x + k)^2 = 4x^2 + 20x + 25$`, color: BLUE },
            { type: 'write', text: r`$(2x + k)^2 = 4x^2 + 4kx + k^2$` },
          ],
          check: {
            question: r`If $(2x + k)^2 = 4x^2 + 20x + 25$ for all $x$, what is $k$?`,
            choices: [r`$10$`, r`$5$`, r`$25$`, r`$20$`],
            answerIndex: 1,
            explanation: r`Matching the $x$-terms: $4k = 20$, so $k = 5$. The constant agrees: $5^2 = 25$ ✓. The trap $10$ forgets the factor $2$ in $2ab$.`,
          },
        },
        {
          say: r`Last rung, SAT-hard. Expand both squares, subtract carefully, and confirm with a test value, say $x = 3$, where the expression equals $25 - 1 = 24$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $(x + 2)^2 - (x - 2)^2 = ?$`, color: BLUE },
            { type: 'write', text: r`$x = 3$: $25 - 1 = 24$` },
          ],
          check: {
            question: r`Which expression is equivalent to $(x + 2)^2 - (x - 2)^2$?`,
            choices: [r`$8$`, r`$0$`, r`$2x^2 + 8$`, r`$8x$`],
            answerIndex: 3,
            explanation: r`$(x^2 + 4x + 4) - (x^2 - 4x + 4) = 8x$. With $x = 3$: $8 \cdot 3 = 24$ ✓, while $8$, $0$ and $26$ do not match.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: squaring a sum term by term]
$(x + 5)^2 \ne x^2 + 25$. Correct: $(x + 5)^2 = x^2 + 10x + 25$. Test with $x = 1$: $36 \ne 26$.
\end{remark}
\begin{remark}[mistake 2: signs after a minus]
$-(x - 3) = -x + 3$, not $-x - 3$. The minus sign multiplies every term in the parentheses.
\end{remark}
\begin{remark}[mistake 3: cancelling terms]
Only common \emph{factors} cancel. $\frac{x + 6}{6} \ne x$ and $\frac{x^2 + 6}{x} \ne x + 6$, because $6$ and $x$ are terms of a sum, not factors of the numerator. But $\frac{x^2 + 4x}{x} = \frac{x(x + 4)}{x} = x + 4$ for $x \ne 0$.
\end{remark}`,
      steps: [
        {
          say: r`Now the traps. Number one: $(x + 5)^2$ is not $x^2 + 25$ — you lose the middle term $2 \cdot 5 \cdot x$. Correct: $x^2 + 10x + 25$. A quick test with $x = 1$: 36 versus 26. Number two: $-(x - 3)$ is $-x + 3$; the minus flips every sign.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(x + 5)^2 = x^2 + 25$ ✗`, color: RED },
            { type: 'write', text: r`$(x + 5)^2 = x^2 + 10x + 25$ ✓`, color: GREEN },
            { type: 'write', text: r`$-(x - 3) = -x - 3$ ✗ $\to$ $-x + 3$ ✓` },
          ],
        },
        {
          say: r`Trap three: cancelling terms instead of factors. In $\frac{x + 6}{6}$ the 6 on top is added, not multiplied, so it cannot cancel. Factor first; only what multiplies the whole numerator and the whole denominator can cancel.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{x + 6}{6} \ne x, \qquad \frac{x^2 + 6}{x} \ne x + 6`,
            },
            { type: 'formula', latex: r`\frac{x^2 + 4x}{x} = \frac{x(x + 4)}{x} = x + 4` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Spot the one correct simplification. If you are unsure, test with $x = 2$.`,
          board: [{ type: 'write', text: 'Which one is correct?', color: RED }],
          check: {
            question: r`Which simplification is correct (for all $x$ where defined)?`,
            choices: [
              r`$\frac{x + 8}{8} = x + 1$`,
              r`$(x - 3)^2 = x^2 - 9$`,
              r`$\frac{x^2 + 4x}{x} = x + 4$`,
              r`$-(2x - 5) = -2x - 5$`,
            ],
            answerIndex: 2,
            explanation: r`$x^2 + 4x = x(x + 4)$, and the common factor $x$ cancels. With $x = 2$ the others fail: $\frac{10}{8} \ne 3$, $1 \ne -5$, $1 \ne -9$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Equivalent expressions are equal for every value of the variable; one value where they differ disproves equivalence.
\item Distribute every term, watch the minus sign, combine like terms. Binomial times binomial: four products.
\item $(a \pm b)^2 = a^2 \pm 2ab + b^2$; \quad $a^2 - b^2 = (a - b)(a + b)$; \quad $x^2 + px + q$: sum $p$, product $q$.
\item Cancel common factors only, after factoring; identities for all $x$: match coefficients.
\item Check with a test value ($x = 2$ or $3$) or by graphing both expressions in Desmos.
\end{itemize}
\textbf{Next topics:} nonlinear equations and quadratic functions, where factoring and these identities are used constantly.`,
      steps: [
        {
          say: r`Let us sum up. Equivalent expressions agree for every $x$, so one test value can eliminate a wrong choice. Expand by distributing every term, and know the square and difference-of-squares identities in both directions.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`equivalent = equal for EVERY $x$` },
            {
              type: 'formula',
              latex: r`(a \pm b)^2 = a^2 \pm 2ab + b^2, \quad a^2 - b^2 = (a - b)(a + b)`,
            },
          ],
        },
        {
          say: r`Cancel only factors, never terms, and match coefficients when an identity holds for all $x$. And check with $x = 2$ or with Desmos. Next we use these tools to solve quadratic equations. Great work!`,
          board: [
            { type: 'write', text: 'cancel FACTORS only; match coefficients' },
            { type: 'write', text: r`check: $x = 2$ or Desmos`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
