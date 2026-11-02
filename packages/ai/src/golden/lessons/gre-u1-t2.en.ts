import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

const QC = [
  'Quantity A is greater',
  'Quantity B is greater',
  'The two quantities are equal',
  'The relationship cannot be determined',
];

/** GRE Quantitative. Exponents and roots: laws of exponents, negative and fractional exponents, simplifying roots, comparing powers — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'gre-u1-t2',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Exponents and roots (GRE Quantitative)',
    objectives: [
      'Apply the laws of exponents, including zero, negative and fractional exponents',
      'Solve exponential equations by rewriting both sides with the same base',
      'Simplify and combine square roots and know that $\\sqrt{x^2} = |x|$',
      'Compare powers and roots in Quantitative Comparison without the calculator',
      'Avoid GRE traps: $(a+b)^2 \\ne a^2 + b^2$, $-2^4 \\ne (-2)^4$, adding exponents of a sum',
    ],
    prerequisites: [
      'Integer properties and prime factorization',
      'Operations with fractions',
      'Multiplication of negative numbers',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Exponents on the GRE',
        goal: 'Recall what a power is and how often exponents appear in GRE Quant',
        keyPoints: [
          '$a^n$ is $a$ multiplied by itself $n$ times',
          'Exponents appear in every question type, especially Quantitative Comparison',
        ],
        exampleIdeas: ['$2^3 \\cdot 2^4 = 2^7$', '$(-3)^2 = 9$'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'When the calculator gives up',
        goal: 'Show that huge powers must be handled with the laws, not the calculator',
        keyPoints: [
          'The on-screen calculator shows only $8$ digits',
          '$2^{30} + 2^{30} = 2 \\cdot 2^{30} = 2^{31}$',
        ],
        exampleIdeas: ['A: $2^{30} + 2^{30}$, B: $2^{31}$'],
      },
      {
        id: 'laws',
        kind: 'define',
        title: 'The laws of exponents',
        goal: 'State the product, quotient and power rules and define zero, negative and fractional exponents',
        keyPoints: [
          '$a^m a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$, $(ab)^n = a^n b^n$',
          '$a^0 = 1$, $a^{-n} = \\frac{1}{a^n}$',
          '$a^{\\frac{m}{n}} = \\left(\\sqrt[n]{a}\\right)^m$',
        ],
        exampleIdeas: ['$8^{\\frac{2}{3}} = 4$', '$27^{-\\frac{2}{3}} = \\frac{1}{9}$'],
      },
      {
        id: 'same-base',
        kind: 'method',
        title: 'Same base, then compare exponents',
        goal: 'Solve exponential equations and simplify expressions by rewriting powers with a common prime base',
        keyPoints: [
          'Write $4, 8, 16, 32$ as powers of $2$ and $9, 27, 81$ as powers of $3$',
          'If $a^x = a^y$ with $a > 0$, $a \\ne 1$, then $x = y$',
        ],
        exampleIdeas: ['$4^{x+1} = 8^x \\Rightarrow x = 2$', '$5^{2x-1} = 125 \\Rightarrow x = 2$'],
      },
      {
        id: 'roots',
        kind: 'theorem',
        title: 'Square roots and their rules',
        goal: 'Simplify roots by pulling out perfect squares and combine like roots',
        keyPoints: [
          '$\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ for $a, b \\ge 0$',
          '$\\sqrt{a + b} \\ne \\sqrt{a} + \\sqrt{b}$',
          '$\\sqrt{x^2} = |x|$',
        ],
        exampleIdeas: ['$\\sqrt{72} = 6\\sqrt{2}$', '$\\sqrt{50} + \\sqrt{18} = 8\\sqrt{2}$'],
      },
      {
        id: 'compare',
        kind: 'method',
        title: 'Comparing powers and roots',
        goal: 'Compare large powers through a common exponent and know how powers of fractions behave',
        keyPoints: [
          'Make the exponents equal, then compare the bases',
          'For $0 < x < 1$: $x^2 < x < \\sqrt{x}$; for $x > 1$ the order reverses',
        ],
        exampleIdeas: [
          '$2^{40} = 32^8$ versus $3^{24} = 27^8$',
          '$x = \\frac{1}{4}$: $\\frac{1}{16} < \\frac{1}{4} < \\frac{1}{2}$',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked GRE problems: from basic to hardest',
        goal: 'A ladder: simplifying, units digits, factoring powers, sums of equal powers, select one or more',
        keyPoints: [
          'Simplify a quotient of powers',
          'Units digit of a large power',
          'Factor out the smaller power',
          'Sums of equal powers',
        ],
        exampleIdeas: [
          '$\\frac{2^5 \\cdot 4^3}{8^3} = 4$',
          'units digit of $7^{23}$ is $3$',
          '$3^{20} - 3^{18} = 8 \\cdot 3^{18}$',
          '$4 \\cdot 2^{10} = 2^{12}$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'GRE traps with exponents and roots',
        goal: 'See the classic errors and how to avoid them',
        keyPoints: [
          'Distributing an exponent over a sum',
          'Sign of $-2^4$ versus $(-2)^4$',
          'Adding exponents of a sum: $a^m + a^n \\ne a^{m+n}$',
          'Multiplying powers with different bases and exponents',
        ],
        exampleIdeas: ['$(3 + 4)^2 = 49 \\ne 25$', '$2^3 \\cdot 3^2 = 72 \\ne 6^5$'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the exponent toolkit and say what to drill next',
        keyPoints: [
          'Powers with the same base multiply by adding exponents and divide by subtracting them, while $a^0 = 1$, $a^{-n} = \\frac{1}{a^n}$ and $a^{\\frac{m}{n}} = (\\sqrt[n]{a})^m$.',
          'To solve or compare exponential expressions, rewrite everything with a common prime base or a common exponent instead of trusting the calculator.',
          'Roots split over products but never over sums, and $\\sqrt{x^2} = |x|$, so always check negative values and fractions between $0$ and $1$ in comparisons.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
For a positive integer $n$, the power $a^n$ is the product of $n$ factors equal to $a$: $a^n = a \cdot a \cdots a$. The number $a$ is the \textbf{base}, $n$ is the \textbf{exponent}.
\end{definition}
\begin{example}
$2^3 \cdot 2^4 = (2 \cdot 2 \cdot 2)(2 \cdot 2 \cdot 2 \cdot 2) = 2^7 = 128$. \quad $(-3)^2 = 9$, while $(-3)^3 = -27$.
\end{example}
\begin{remark}
On the GRE, exponents appear in all four question types, and especially in Quantitative Comparison, where the numbers are often too large for the on-screen calculator.
\end{remark}`,
      steps: [
        {
          say: r`Welcome! Exponents and roots show up in almost every GRE Quant section, often inside Quantitative Comparisons. Let us start from the meaning: $a^n$ is $a$ multiplied by itself $n$ times. So $2^3 \cdot 2^4$ is three twos times four twos — seven twos.`,
          board: [
            { type: 'write', text: r`$a^n = a \cdot a \cdots a$ ($n$ factors)`, color: BLUE },
            { type: 'write', text: r`$2^3 \cdot 2^4 = 2^7 = 128$` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Negative bases are where the GRE likes to play. An even power of a negative number is positive, an odd power is negative. $(-3)^2 = 9$, but $(-3)^3 = -27$. Keep that in mind for every comparison.`,
          board: [
            { type: 'write', text: r`$(-3)^2 = 9$, $(-3)^3 = -27$` },
            { type: 'write', text: 'negative base: even power +, odd power −', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`A warm-up. Count the factors of 5 — do you add the exponents or multiply them?`,
          board: [{ type: 'write', text: r`$5^4 \cdot 5^3 = \ ?$`, color: BLUE }],
          check: {
            question: r`Which of the following is equal to $5^4 \cdot 5^3$?`,
            choices: [r`$5^7$`, r`$5^{12}$`, r`$25^7$`, r`$25^{12}$`],
            answerIndex: 0,
            explanation: r`Four fives times three fives is seven fives: $5^{4+3} = 5^7$. Multiplying the exponents ($5^{12}$) is the rule for a power of a power, not for a product.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[Quantitative Comparison]
Quantity A: $2^{30} + 2^{30}$. Quantity B: $2^{31}$.
\end{example}
\begin{solution}
$2^{30} + 2^{30} = 2 \cdot 2^{30} = 2^{31}$. The quantities are equal. The on-screen calculator shows at most $8$ digits, and $2^{30} = 1\,073\,741\,824$ already has $10$, so the laws of exponents are the only reliable tool.
\end{solution}`,
      steps: [
        {
          say: r`Here is a real GRE-style comparison: Quantity A is $2^{30} + 2^{30}$, Quantity B is $2^{31}$. Your first instinct might be the calculator. But $2^{30}$ is over a billion — ten digits — and the GRE calculator displays only eight. So the calculator cannot help.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`A: $2^{30} + 2^{30}$, B: $2^{31}$`, color: BLUE },
            { type: 'write', text: r`$2^{30} \approx 1.07$ billion: 10 digits` },
            { type: 'write', text: 'calculator: only 8 digits!', color: RED },
          ],
        },
        {
          say: r`Think instead. Two copies of $2^{30}$ is $2 \cdot 2^{30}$, which is $2^{31}$. The quantities are equal. Ten seconds of thinking beats a minute of pressing buttons — that is the spirit of this lesson.`,
          board: [
            { type: 'write', text: r`$2^{30} + 2^{30} = 2 \cdot 2^{30} = 2^{31}$` },
            { type: 'write', text: 'equal (C)', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 3. laws */
    {
      materialLatex: r`\begin{rule}[laws of exponents]
For $a, b \ne 0$ and integers $m, n$:
\[ a^m a^n = a^{m+n}, \quad \frac{a^m}{a^n} = a^{m-n}, \quad (a^m)^n = a^{mn}, \quad (ab)^n = a^n b^n. \]
\end{rule}
\begin{definition}
$a^0 = 1$ and $a^{-n} = \frac{1}{a^n}$ for $a \ne 0$. For $a > 0$ and positive integers $m, n$: $a^{\frac{1}{n}} = \sqrt[n]{a}$ and $a^{\frac{m}{n}} = \left(\sqrt[n]{a}\right)^m$.
\end{definition}
\begin{example}
$8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4$. \quad $27^{-\frac{2}{3}} = \frac{1}{\left(\sqrt[3]{27}\right)^2} = \frac{1}{9}$.
\end{example}`,
      steps: [
        {
          say: r`Four laws do almost all the work. Same base, multiply: add exponents. Same base, divide: subtract. Power of a power: multiply exponents. And a power of a product splits into a product of powers. Look how each follows from counting factors.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`a^m a^n = a^{m+n}, \quad \frac{a^m}{a^n} = a^{m-n}` },
            { type: 'formula', latex: r`(a^m)^n = a^{mn}, \quad (ab)^n = a^n b^n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Then the special exponents. $a^0 = 1$, because $\frac{a^n}{a^n}$ is 1. A negative exponent means the reciprocal. And a fraction exponent: the denominator is the root, the numerator is the power. So $8^{\frac{2}{3}}$: cube root of 8 is 2, squared is 4.`,
          board: [
            { type: 'write', text: r`$a^0 = 1$, $a^{-n} = \frac{1}{a^n}$`, color: BLUE },
            { type: 'write', text: r`$a^{\frac{m}{n}} = \left(\sqrt[n]{a}\right)^m$`, color: BLUE },
            {
              type: 'write',
              text: r`$8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Now combine all three ideas: negative, root, power. Do the root first — it keeps the numbers small.`,
          board: [{ type: 'write', text: r`$27^{-\frac{2}{3}} = \ ?$`, color: BLUE }],
          check: {
            question: r`What is the value of $27^{-\frac{2}{3}}$?`,
            choices: [r`$\frac{1}{9}$`, r`$-9$`, r`$-18$`, r`$9$`],
            answerIndex: 0,
            explanation: r`$\sqrt[3]{27} = 3$, $3^2 = 9$, and the minus sign in the exponent gives the reciprocal: $\frac{1}{9}$. A negative exponent never makes the number negative.`,
          },
        },
      ],
    },
    /* 4. same base */
    {
      materialLatex: r`\begin{rule}[same base]
If $a > 0$, $a \ne 1$ and $a^x = a^y$, then $x = y$. So rewrite both sides as powers of the same (usually prime) base: $4 = 2^2$, $8 = 2^3$, $16 = 2^4$, $32 = 2^5$, $9 = 3^2$, $27 = 3^3$, $81 = 3^4$, $125 = 5^3$.
\end{rule}
\begin{example}
$4^{x+1} = 8^x$. Then $2^{2(x+1)} = 2^{3x}$, so $2x + 2 = 3x$ and $x = 2$. Check: $4^3 = 64 = 8^2$.
\end{example}
\begin{example}
$9^x \cdot 3 = 27^2$. Then $3^{2x+1} = 3^6$, so $2x + 1 = 6$ and $x = \frac{5}{2}$.
\end{example}`,
      steps: [
        {
          say: r`Exponential equations on the GRE are designed for one move: write both sides with the same base. Know the small powers by heart: 4, 8, 16, 32 are powers of 2; 9, 27, 81 are powers of 3; 125 is $5^3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4 = 2^2$, $8 = 2^3$, $16 = 2^4$, $32 = 2^5$`, color: BLUE },
            { type: 'write', text: r`$9 = 3^2$, $27 = 3^3$, $81 = 3^4$, $125 = 5^3$`, color: BLUE },
            { type: 'write', text: r`$a^x = a^y \Rightarrow x = y$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Example: $4^{x+1} = 8^x$. Rewrite: $2^{2x+2} = 2^{3x}$. Now just compare the exponents: $2x + 2 = 3x$, so $x = 2$. Check by substitution: $4^3 = 64$ and $8^2 = 64$. Perfect.`,
          board: [
            { type: 'write', text: r`$4^{x+1} = 8^x$` },
            { type: 'write', text: r`$2^{2x+2} = 2^{3x}$` },
            { type: 'write', text: r`$2x + 2 = 3x \Rightarrow x = 2$`, color: GREEN },
            { type: 'write', text: r`check: $4^3 = 64 = 8^2$ ✓` },
          ],
        },
        {
          say: r`Your turn. Which power of 5 is 125? Then set the exponents equal.`,
          board: [{ type: 'write', text: r`$5^{2x-1} = 125$`, color: BLUE }],
          check: {
            question: r`If $5^{2x-1} = 125$, what is the value of $x$?`,
            choices: [r`$2$`, r`$1$`, r`$\frac{3}{2}$`, r`$62$`],
            answerIndex: 0,
            explanation: r`$125 = 5^3$, so $2x - 1 = 3$ and $x = 2$. Check: $5^3 = 125$ ✓.`,
          },
        },
      ],
    },
    /* 5. roots */
    {
      materialLatex: r`\begin{definition}
For $a \ge 0$, $\sqrt{a}$ is the nonnegative number whose square is $a$. Hence $\sqrt{x^2} = |x|$ for every real $x$.
\end{definition}
\begin{property}
For $a, b \ge 0$: $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$ and, for $b > 0$, $\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}$. But in general $\sqrt{a + b} \ne \sqrt{a} + \sqrt{b}$: $\sqrt{9 + 16} = 5 \ne 7$.
\end{property}
\begin{example}
$\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$. \quad $\sqrt{50} + \sqrt{18} = 5\sqrt{2} + 3\sqrt{2} = 8\sqrt{2}$.
\end{example}`,
      steps: [
        {
          say: r`Roots split over products: $\sqrt{ab} = \sqrt{a}\sqrt{b}$. That is how we simplify: find the largest perfect square inside. 72 is 36 times 2, so $\sqrt{72} = 6\sqrt{2}$. GRE answer choices are almost always written in this simplified form.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\sqrt{ab} = \sqrt{a}\sqrt{b}$`, color: BLUE },
            { type: 'write', text: r`$\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$`, color: GREEN },
          ],
        },
        {
          say: r`But roots never split over sums: $\sqrt{9 + 16}$ is $\sqrt{25} = 5$, not $3 + 4 = 7$. And one more subtle rule: $\sqrt{x^2} = |x|$, not $x$. If $x = -5$, then $\sqrt{x^2} = 5$.`,
          board: [
            { type: 'write', text: r`$\sqrt{9 + 16} = 5 \ne 3 + 4$`, color: RED },
            { type: 'formula', latex: r`\sqrt{x^2} = |x|` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Your turn. Simplify each root first; then you add them like like terms, just as $5y + 3y = 8y$.`,
          board: [{ type: 'write', text: r`$\sqrt{50} + \sqrt{18} = \ ?$`, color: BLUE }],
          check: {
            question: r`Which of the following is equal to $\sqrt{50} + \sqrt{18}$?`,
            choices: [r`$8\sqrt{2}$`, r`$\sqrt{68}$`, r`$15\sqrt{2}$`, r`$4\sqrt{2}$`],
            answerIndex: 0,
            explanation: r`$\sqrt{50} = 5\sqrt{2}$ and $\sqrt{18} = 3\sqrt{2}$, so the sum is $8\sqrt{2}$. $\sqrt{68}$ adds under the root, which is not allowed.`,
          },
        },
      ],
    },
    /* 6. compare */
    {
      materialLatex: r`\begin{rule}[comparing powers]
To compare $a^m$ and $b^n$ with positive bases, rewrite them with a common exponent (or a common base) and compare the rest.
\end{rule}
\begin{example}
$2^{40} = (2^5)^8 = 32^8$ and $3^{24} = (3^3)^8 = 27^8$. Since $32 > 27$, $2^{40} > 3^{24}$.
\end{example}
\begin{property}[powers of fractions]
If $0 < x < 1$, then $x^3 < x^2 < x < \sqrt{x} < 1$. If $x > 1$, then $1 < \sqrt{x} < x < x^2 < x^3$. For example, $x = \frac{1}{4}$: $\frac{1}{16} < \frac{1}{4} < \frac{1}{2}$.
\end{property}`,
      steps: [
        {
          say: r`Which is bigger, $2^{40}$ or $3^{24}$? Both are far beyond the calculator. The trick: find a common exponent. 40 and 24 are both multiples of 8. So $2^{40} = 32^8$ and $3^{24} = 27^8$. Same exponent, bigger base wins: $2^{40}$ is greater.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2^{40}$ vs $3^{24}$`, color: BLUE },
            { type: 'write', text: r`$2^{40} = (2^5)^8 = 32^8$` },
            { type: 'write', text: r`$3^{24} = (3^3)^8 = 27^8$` },
            { type: 'write', text: r`$32^8 > 27^8$`, color: GREEN },
          ],
        },
        {
          say: r`Now fractions, the favourite QC surprise. For a number between 0 and 1, squaring makes it smaller and taking a root makes it bigger. Take $x = \frac{1}{4}$: $x^2 = \frac{1}{16}$, $\sqrt{x} = \frac{1}{2}$. For $x > 1$ the order flips.`,
          board: [
            { type: 'write', text: r`$0 < x < 1$: $x^2 < x < \sqrt{x}$`, color: RED },
            {
              type: 'write',
              text: r`$x = \frac{1}{4}$: $\frac{1}{16} < \frac{1}{4} < \frac{1}{2}$`,
            },
            { type: 'write', text: r`$x > 1$: $\sqrt{x} < x < x^2$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`A Quantitative Comparison. What do you know about $x$? Use the rule we just wrote.`,
          board: [{ type: 'write', text: r`$0 < x < 1$. A: $x^3$, B: $\sqrt{x}$`, color: BLUE }],
          check: {
            question: r`$0 < x < 1$. Quantity A: $x^3$. Quantity B: $\sqrt{x}$.`,
            choices: QC,
            answerIndex: 1,
            explanation: r`For $0 < x < 1$: $x^3 < x < \sqrt{x}$, so B is greater for every allowed $x$. For example, $x = \frac{1}{4}$: $\frac{1}{64} < \frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Simplify $\frac{2^5 \cdot 4^3}{8^3}$.
\end{example}
\begin{solution}
$\frac{2^5 \cdot 2^6}{2^9} = 2^{5 + 6 - 9} = 2^2 = 4$.
\end{solution}
\begin{example}[numeric entry]
What is the units digit of $7^{23}$?
\end{example}
\begin{solution}
The units digits of $7^1, 7^2, 7^3, 7^4, 7^5, \ldots$ are $7, 9, 3, 1, 7, \ldots$ — a cycle of length $4$. Since $23 = 4 \cdot 5 + 3$, the units digit of $7^{23}$ is the third in the cycle: $3$.
\end{solution}
\begin{example}
$3^{20} - 3^{18} = 3^{18}(3^2 - 1) = 8 \cdot 3^{18}$.
\end{example}
\begin{example}
$2^{10} + 2^{10} + 2^{10} + 2^{10} = 4 \cdot 2^{10} = 2^2 \cdot 2^{10} = 2^{12}$.
\end{example}`,
      steps: [
        {
          say: r`The ladder. First rung: simplify $\frac{2^5 \cdot 4^3}{8^3}$. Everything to base 2: $4^3 = 2^6$ and $8^3 = 2^9$. Then add and subtract exponents: $5 + 6 - 9 = 2$. The answer is $2^2 = 4$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\frac{2^5 \cdot 4^3}{8^3} = \frac{2^5 \cdot 2^6}{2^9}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= 2^{5 + 6 - 9} = 2^2 = 4$`, color: GREEN },
          ],
        },
        {
          say: r`Second: a numeric entry, the units digit of $7^{23}$. Do not compute it! Units digits of powers repeat: 7, 9, 3, 1, then again 7. The cycle has length 4. Divide 23 by 4: remainder 3, so we take the third digit of the cycle — 3.`,
          board: [
            { type: 'write', text: r`2) units digit of $7^{23}$`, color: BLUE },
            { type: 'write', text: r`$7, 9, 3, 1, 7, 9, \ldots$ cycle of $4$` },
            { type: 'write', text: r`$23 = 4 \cdot 5 + 3$ → third: $3$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Third: factoring powers, the GRE's favourite disguise. $3^{20} - 3^{18}$ — take out the smaller power, $3^{18}$. What is left inside the bracket? $3^2 - 1 = 8$. So the expression is $8 \cdot 3^{18}$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $3^{20} - 3^{18}$`, color: BLUE },
            { type: 'write', text: r`$= 3^{18}(3^2 - 1)$` },
            { type: 'write', text: r`$= 8 \cdot 3^{18}$`, color: GREEN },
          ],
          check: {
            question: r`Which of the following is equal to $5^{12} - 5^{10}$?`,
            choices: [r`$24 \cdot 5^{10}$`, r`$5^2$`, r`$4 \cdot 5^{10}$`, r`$20 \cdot 5^{11}$`],
            answerIndex: 0,
            explanation: r`$5^{12} - 5^{10} = 5^{10}(5^2 - 1) = 24 \cdot 5^{10}$. The choice $5^2$ wrongly subtracts exponents of a difference.`,
          },
        },
        {
          say: r`Fourth, the hardest-looking and the easiest once you see it: $2^{10}$ added four times. Four equal terms is 4 times one of them, and $4 = 2^2$. So we get $2^{12}$, not $2^{40}$ and not $8^{10}$.`,
          board: [
            { type: 'write', text: r`4) $2^{10} + 2^{10} + 2^{10} + 2^{10}$`, color: BLUE },
            {
              type: 'write',
              text: r`$= 4 \cdot 2^{10} = 2^2 \cdot 2^{10} = 2^{12}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`In a "select one or more" question you would test each choice separately. Here, pick the single expression that is NOT equal to $2^{12}$ — rewrite each one with base 2.`,
          board: [
            {
              type: 'write',
              text: r`$16^3$, $8^4$, $64^2$, $4^5$: which $\ne 2^{12}$?`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Which of the following is NOT equal to $2^{12}$?`,
            choices: [r`$4^5$`, r`$16^3$`, r`$8^4$`, r`$64^2$`],
            answerIndex: 0,
            explanation: r`$16^3 = 2^{12}$, $8^4 = 2^{12}$, $64^2 = 2^{12}$, but $4^5 = 2^{10}$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[trap 1: an exponent does not distribute over a sum]
$(a + b)^2 = a^2 + 2ab + b^2 \ne a^2 + b^2$: $(3 + 4)^2 = 49$, but $3^2 + 4^2 = 25$.
\end{remark}
\begin{remark}[trap 2: the sign]
$-2^4 = -(2^4) = -16$, while $(-2)^4 = 16$. The exponent applies only to what stands directly under it.
\end{remark}
\begin{remark}[trap 3: sums of powers]
$a^m + a^n \ne a^{m+n}$: $2^3 + 2^3 = 16 = 2^4$, not $2^6$.
\end{remark}
\begin{remark}[trap 4: different bases]
$2^3 \cdot 3^2 = 72$, not $6^5$. Bases multiply only when the exponents are equal: $2^3 \cdot 3^3 = 6^3$.
\end{remark}`,
      steps: [
        {
          say: r`Now the traps. Trap one: an exponent does not distribute over a sum — $(3 + 4)^2$ is 49, not 25. Trap two: $-2^4$ means minus $2^4$, which is $-16$; only $(-2)^4$ is 16.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(3 + 4)^2 = 49 \ne 3^2 + 4^2$`, color: RED },
            { type: 'write', text: r`$-2^4 = -16$, $(-2)^4 = 16$`, color: RED },
          ],
        },
        {
          say: r`Trap three: adding powers does not add exponents — $2^3 + 2^3$ is $2^4$, not $2^6$. Trap four: you may multiply bases only when the exponents match. $2^3 \cdot 3^3 = 6^3$, but $2^3 \cdot 3^2$ is just 72.`,
          board: [
            { type: 'write', text: r`$2^3 + 2^3 = 2^4$, not $2^6$`, color: RED },
            {
              type: 'write',
              text: r`$2^3 \cdot 3^3 = 6^3$; $2^3 \cdot 3^2 = 72 \ne 6^5$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`A final QC with a variable. Remember $\sqrt{x^2} = |x|$, and test a negative value.`,
          board: [{ type: 'write', text: r`A: $\sqrt{x^2}$, B: $x$`, color: BLUE }],
          check: {
            question: r`$x$ is a nonzero real number. Quantity A: $\sqrt{x^2}$. Quantity B: $x$.`,
            choices: QC,
            answerIndex: 3,
            explanation: r`$\sqrt{x^2} = |x|$. For $x = 3$ the quantities are equal; for $x = -3$, A is $3$ and B is $-3$, so A is greater. Two outcomes: (D).`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $a^m a^n = a^{m+n}$, $\frac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$; $a^0 = 1$, $a^{-n} = \frac{1}{a^n}$, $a^{\frac{m}{n}} = \left(\sqrt[n]{a}\right)^m$.
\item Same base for equations, common exponent for comparisons; factor out the smallest power.
\item $\sqrt{ab} = \sqrt{a}\sqrt{b}$, $\sqrt{a + b} \ne \sqrt{a} + \sqrt{b}$, $\sqrt{x^2} = |x|$.
\end{itemize}
\textbf{What to drill next:} Quantitative Comparison questions with powers of fractions and negative numbers, units-digit cycles, and factoring sums of powers; then percents and ratios.`,
      steps: [
        {
          say: r`Let us sum up. Same base: add exponents when multiplying, subtract when dividing, multiply for a power of a power. Zero exponent gives 1, negative means reciprocal, and a fraction exponent is a root.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$a^m a^n = a^{m+n}$, $(a^m)^n = a^{mn}$` },
            {
              type: 'write',
              text: r`$a^{-n} = \frac{1}{a^n}$, $a^{\frac{m}{n}} = \left(\sqrt[n]{a}\right)^m$`,
            },
          ],
        },
        {
          say: r`For huge numbers, use a common base or a common exponent — not the calculator. Roots split over products, never over sums, and $\sqrt{x^2} = |x|$. Next, drill comparisons with fractions and negatives. Well done!`,
          board: [
            { type: 'write', text: r`common base / common exponent` },
            { type: 'write', text: r`$\sqrt{x^2} = |x|$; test $-x$ and $0 < x < 1$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
