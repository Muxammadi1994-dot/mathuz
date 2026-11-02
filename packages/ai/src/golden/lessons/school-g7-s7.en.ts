import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 7. Powers with natural exponents and the laws of indices — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s7',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'Powers with natural exponents and their properties',
    objectives: [
      'Tell the base from the exponent and decide the sign of a power with a negative base',
      'Prove and use the rules for multiplying and dividing powers with the same base',
      'Use the rules for raising a power to a power and raising a product or a quotient to a power',
      'Simplify expressions by rewriting different bases as powers of one base',
      'Find the last digit of a power using the repeating pattern',
    ],
    prerequisites: [
      'The idea of a power (Grade 5)',
      'Operations with rational numbers',
      'The commutative and associative laws of multiplication',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: what is a power?',
        goal: 'Refresh the definition of a power, the base and the exponent',
        keyPoints: [
          'aⁿ is the product of n factors a',
          'a is the base, n is the exponent',
          '(−2)³ = −8',
        ],
        exampleIdeas: ['2⁵ = 32', '(−2)³ = −8', '(−2)⁴ = 16'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this? Bacteria',
        goal: 'Show that the properties of powers save time when working with big numbers',
        keyPoints: ['Doubling every hour: 2ⁿ', '2¹⁰ = 1024', 'Calculating 2¹⁰ · 2¹⁰'],
        exampleIdeas: ['1, 2, 4, 8, …', '1024 after 10 hours'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Finding the pattern',
        goal: 'Write out the factors and notice that the exponents are added, subtracted or multiplied',
        keyPoints: ['2³ · 2⁴ = 2⁷', '3⁵ ÷ 3² = 3³', '(2³)² = 2⁶'],
        exampleIdeas: ['3 + 4 = 7', '5 − 2 = 3', '3 · 2 = 6'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The laws of indices and their proof',
        goal: 'State and prove the three main laws and introduce the zero exponent',
        keyPoints: [
          'aᵐ · aⁿ = aᵐ⁺ⁿ',
          'aᵐ ÷ aⁿ = aᵐ⁻ⁿ (a ≠ 0, m > n)',
          '(aᵐ)ⁿ = aᵐⁿ',
          'a¹ = a, a⁰ = 1 (a ≠ 0)',
        ],
        exampleIdeas: ['a³ · a⁴: 3 + 4 factors'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'The power of a product and a quotient; using one base',
        goal: '(ab)ⁿ, (a/b)ⁿ, negative bases and rewriting different bases as one base',
        keyPoints: [
          '(ab)ⁿ = aⁿbⁿ',
          '(a/b)ⁿ = aⁿ/bⁿ',
          'Negative base: an even power is positive, an odd power is negative',
          '4 = 2², 8 = 2³, 9 = 3², 27 = 3³',
        ],
        exampleIdeas: ['2¹⁰ · 5¹⁰ = 10¹⁰', '(2/3)³ = 8/27', '(−1)²⁰²⁵ = −1'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to olympiad level',
        goal: 'A staircase: simplifying → power of a power → one base → common factor → last digit',
        keyPoints: [
          'a⁵ · a³ ÷ a⁶',
          '(x³)⁴ · x² ÷ x¹⁰',
          '4³ · 8² / 2⁹',
          '3ⁿ⁺² − 3ⁿ',
          'The last digit of 7⁵⁰',
        ],
        exampleIdeas: ['a²', 'x⁴', '8', '8 · 3ⁿ', '9'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Multiplying the exponents when multiplying powers',
          '"Merging" different bases: 2³ · 3² = 6⁵',
          'Mixing up −2⁴ and (−2)⁴',
          'Writing (2a)³ = 2a³',
        ],
        exampleIdeas: ['a³ · a⁴ = a⁷, not a¹²', '8 · 9 = 72 ≠ 6⁵', '−16 and 16', '(2a)³ = 8a³'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the key ideas together and link them to the next topics',
        keyPoints: [
          'When we multiply powers with the same base we add the exponents, when we divide we subtract them, and when we raise a power to a power we multiply them.',
          'When we raise a product or a quotient to a power, each factor is raised to that power; a negative number to an even power is positive, and to an odd power is negative.',
          'Different bases (4, 8, 9, 27, …) are first rewritten as one base; the laws only work for powers with the same base or the same exponent.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
The $n$th power of a number $a$ ($n$ is a natural number, $n \ge 2$) is the product of $n$ factors equal to $a$:
\[ a^n = \underbrace{a\cdot a\cdots a}_{n\ \text{factors}}. \]
$a$ is the \textbf{base} of the power, and $n$ is the \textbf{exponent} (index). Also, $a^1 = a$.
\end{definition}
For example, $2^5 = 2\cdot 2\cdot 2\cdot 2\cdot 2 = 32$.
\begin{remark}
A negative base: $(-2)^3 = (-2)(-2)(-2) = -8$, $\ (-2)^4 = 16$. The product of an even number of negative factors is positive, and of an odd number is negative.
\end{remark}`,
      steps: [
        {
          say: r`Hello! Today we'll learn the secrets of quick calculation with powers. First let's recall: $2^5$ is the product of five twos. The two at the bottom is the base, and the five at the top is the exponent. The result is thirty-two.`,
          board: [
            { type: 'write', text: 'Powers', color: BLUE },
            { type: 'formula', latex: r`a^n = \underbrace{a\cdot a\cdots a}_{n}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$2^5 = 2\cdot 2\cdot 2\cdot 2\cdot 2 = 32$` },
          ],
        },
        {
          say: r`If the base is negative, watch the sign. Minus two cubed: three negative factors — the result is negative, minus eight. To the fourth power there are four negative factors. What will the result be?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(-2)^3 = (-2)(-2)(-2) = -8$` },
            { type: 'write', text: r`$(-2)^4 = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $(-2)^4$?`,
            choices: [r`$16$`, r`$-16$`, r`$-8$`, r`$8$`],
            answerIndex: 0,
            explanation: r`Four negative factors — an even number, so the result is positive: $(-2)^4 = 16$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A bacterium divides into two every hour. If we start with $1$ bacterium, how many will there be after $n$ hours?
\end{example}
\begin{solution}
Every hour the number doubles: $1, 2, 4, 8, \dots$ — after $n$ hours there are $2^n$. After $10$ hours there are $2^{10} = 1024$.
\end{solution}
What about after $20$ hours? Working out $2^{20}$ by multiplying twenty twos takes a long time. But if we know that $2^{20} = 2^{10}\cdot 2^{10} = 1024\cdot 1024$, the job becomes much easier. Shortcuts like this come from the \textbf{laws of indices}.`,
      steps: [
        {
          say: r`Imagine: one bacterium divides into two every hour. After one hour there are two, after two hours four, after three hours eight. Look, after n hours there are $2^n$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Bacteria: ×2 every hour', color: BLUE },
            { type: 'point', at: [-6, 0], label: '1' },
            { type: 'line', from: [-6, 0], to: [-3, 2] },
            { type: 'line', from: [-6, 0], to: [-3, -2] },
            { type: 'point', at: [-3, 2], label: '' },
            { type: 'point', at: [-3, -2], label: '2' },
            { type: 'line', from: [-3, 2], to: [0, 3] },
            { type: 'line', from: [-3, 2], to: [0, 1] },
            { type: 'line', from: [-3, -2], to: [0, -1] },
            { type: 'line', from: [-3, -2], to: [0, -3] },
            { type: 'point', at: [0, 3], label: '' },
            { type: 'point', at: [0, 1], label: '' },
            { type: 'point', at: [0, -1], label: '' },
            { type: 'point', at: [0, -3], label: '4' },
            { type: 'write', text: r`$1,\ 2,\ 4,\ 8,\ \dots,\ 2^n$` },
          ],
        },
        {
          say: r`In ten hours it's $2^{10}$, that is, one thousand and twenty-four. What about twenty hours? Multiplying twenty twos one after another takes ages. But if we know that $2^{20}$ is $2^{10}$ times $2^{10}$, the work is cut in half. Today we'll learn rules like this.`,
          board: [
            { type: 'write', text: r`$2^{10} = 1024$`, color: GREEN },
            { type: 'write', text: r`$2^{20} = 2^{10}\cdot 2^{10} = \ ?$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's write the powers out as factors:
\[ 2^3\cdot 2^4 = (2\cdot 2\cdot 2)\cdot(2\cdot 2\cdot 2\cdot 2) = 2^7, \quad 3 + 4 = 7. \]
\[ 3^5 \div 3^2 = \frac{3\cdot 3\cdot 3\cdot 3\cdot 3}{3\cdot 3} = 3^3, \quad 5 - 2 = 3. \]
\[ (2^3)^2 = 2^3\cdot 2^3 = 2^6, \quad 3\cdot 2 = 6. \]
When multiplying, the exponents were added; when dividing, they were subtracted; when raising a power to a power, they were multiplied.`,
      steps: [
        {
          say: r`Let's find the pattern ourselves. We multiply $2^3$ by $2^4$. I'll write each one out: three twos and four twos. How many twos are being multiplied altogether? Seven! So it's $2^7$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2^3\cdot 2^4 = (2\cdot 2\cdot 2)(2\cdot 2\cdot 2\cdot 2)$` },
            { type: 'write', text: r`$= 2^7$; $\ 3 + 4 = 7$`, color: GREEN },
          ],
        },
        {
          say: r`Now division: $3^5$ divided by $3^2$. We write it as a fraction and cancel two threes — three threes are left: $3^3$. Five minus two is three. A power of a power: $(2^3)^2$ means multiplying $2^3$ by itself, that is, six twos.`,
          board: [
            {
              type: 'formula',
              latex: r`3^5 \div 3^2 = \frac{3\cdot 3\cdot 3\cdot 3\cdot 3}{3\cdot 3} = 3^3`,
            },
            { type: 'write', text: r`$(2^3)^2 = 2^3\cdot 2^3 = 2^6$` },
          ],
        },
        {
          say: r`What pattern do you think there is? What happened to the exponents when we multiplied? Choose your answer.`,
          board: [{ type: 'write', text: r`$5^4\cdot 5^3 = 5^{\ ?}$`, color: RED }],
          check: {
            question: r`Write $5^4\cdot 5^3$ as a single power.`,
            choices: [r`$5^7$`, r`$5^{12}$`, r`$25^7$`, r`$5^1$`],
            answerIndex: 0,
            explanation: r`Four fives and three fives — seven altogether: $5^{4+3} = 5^7$. The base doesn't change!`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[laws of indices]
For any number $a$ and natural numbers $m$, $n$:
\[ a^m\cdot a^n = a^{m+n}, \qquad (a^m)^n = a^{mn}, \]
\[ a^m \div a^n = a^{m-n} \quad (a \ne 0,\ m > n). \]
\end{theorem}
\begin{proof}
In $a^m\cdot a^n$ we first multiply $m$ factors $a$, then $n$ more — $m + n$ factors $a$ altogether, that is, $a^{m+n}$.

Division: $a^{m-n}\cdot a^n = a^{m-n+n} = a^m$, so the quotient is $a^m \div a^n = a^{m-n}$.

$(a^m)^n = \underbrace{a^m\cdot a^m\cdots a^m}_{n} = a^{m + m + \dots + m} = a^{mn}$.
\end{proof}
\begin{definition}
For $a \ne 0$, $a^0 = 1$. This definition agrees with the division rule: $a^3 \div a^3 = 1$ and $a^{3-3} = a^0$.
\end{definition}`,
      steps: [
        {
          say: r`Now let's write the patterns as laws. When we multiply powers with the same base, the base stays the same and the exponents are added. When we divide, they're subtracted. When we raise a power to a power, they're multiplied.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Laws of indices', color: BLUE },
            { type: 'formula', latex: r`a^m\cdot a^n = a^{m+n}` },
            { type: 'formula', latex: r`a^m \div a^n = a^{m-n}\ \ (a \ne 0)` },
            { type: 'formula', latex: r`(a^m)^n = a^{mn}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's prove them. $a^m$ has m factors a, and $a^n$ has n factors a. Multiply them and we get m plus n factors a altogether — that's $a^{m+n}$. In a power of a power, $a^m$ is repeated n times: we add m to itself n times, which gives mn.`,
          board: [
            { type: 'write', text: r`$a^m\cdot a^n$: $m$ $+$ $n$ $= m + n$ factors $a$` },
            { type: 'write', text: r`$(a^m)^n$: $m + m + \dots + m = mn$` },
          ],
        },
        {
          say: r`An interesting result comes from the division rule: if we divide $a^3$ by $a^3$, we get one, but by the rule we get $a^0$. That's why we agree that any non-zero number to the power zero equals one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a^3 \div a^3 = 1$ and $a^{3-3} = a^0$` },
            { type: 'formula', latex: r`a^0 = 1\ \ (a \ne 0)` },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Simplify $(x^4)^3 \div x^5$.`,
            choices: [r`$x^7$`, r`$x^2$`, r`$x^{12}$`, r`$x^{\frac{12}{5}}$`],
            answerIndex: 0,
            explanation: r`$(x^4)^3 = x^{12}$, then $x^{12} \div x^5 = x^{12-5} = x^7$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{theorem}
When a product or a quotient is raised to a power, each factor (the numerator and the denominator) is raised to that power:
\[ (ab)^n = a^n b^n, \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}\ \ (b \ne 0). \]
\end{theorem}
We also use this law in reverse: $2^{10}\cdot 5^{10} = (2\cdot 5)^{10} = 10^{10}$.
\begin{rule}
\begin{enumerate}
\item Negative base: an even power is positive, an odd power is negative. $(-1)^{2025} = -1$, $(-1)^{100} = 1$.
\item Rewrite different bases as one base: $4 = 2^2$, $8 = 2^3$, $16 = 2^4$, $9 = 3^2$, $27 = 3^3$.
\end{enumerate}
\end{rule}
\begin{example}
$\left(\frac{2}{3}\right)^3 = \frac{8}{27}$; $\ (3x)^2 = 9x^2$; $\ 0.25^5\cdot 4^6 = (0.25\cdot 4)^5\cdot 4 = 4$.
\end{example}`,
      steps: [
        {
          say: r`Two more laws. When we raise a product to a power, each factor is raised to that power: $(ab)^n = a^n b^n$. In a fraction, both the numerator and the denominator are. For example, two thirds cubed is eight twenty-sevenths.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`(ab)^n = a^n b^n, \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}`,
            },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$(3x)^2 = 9x^2$; $\ \left(\frac{2}{3}\right)^3 = \frac{8}{27}$`,
            },
          ],
        },
        {
          say: r`This law is really powerful in reverse. Is $2^{10}\cdot 5^{10}$ hard to work out? No: the exponents are the same, so we multiply the bases — $10^{10}$, that is, one followed by ten zeros!`,
          board: [
            {
              type: 'write',
              text: r`$2^{10}\cdot 5^{10} = (2\cdot 5)^{10} = 10^{10}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`If the bases are different, we rewrite them as one base: four is two squared, eight is two cubed, nine is three squared. Go on, work out this expression — choose one of the two laws.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4 = 2^2$, $8 = 2^3$, $9 = 3^2$, $27 = 3^3$`, color: BLUE },
            { type: 'write', text: r`$0.25^5\cdot 4^6 = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $0.25^5\cdot 4^6$?`,
            choices: [r`$4$`, r`$1$`, r`$16$`, r`$4^{11}$`],
            answerIndex: 0,
            explanation: r`$4^6 = 4^5\cdot 4$, so $(0.25\cdot 4)^5\cdot 4 = 1^5\cdot 4 = 4$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Simplify: $a^5\cdot a^3 \div a^6$.
\end{example}
\begin{solution}
$a^{5+3-6} = a^2$.
\end{solution}
\begin{example}
Simplify: $(x^3)^4\cdot x^2 \div x^{10}$.
\end{example}
\begin{solution}
$x^{12}\cdot x^2 \div x^{10} = x^{12+2-10} = x^4$.
\end{solution}
\begin{example}
Calculate: $\dfrac{4^3\cdot 8^2}{2^9}$.
\end{example}
\begin{solution}
$4^3 = (2^2)^3 = 2^6$, $8^2 = (2^3)^2 = 2^6$. $\dfrac{2^6\cdot 2^6}{2^9} = 2^{12-9} = 2^3 = 8$.
\end{solution}
\begin{example}
Take out the common factor: $3^{n+2} - 3^n$.
\end{example}
\begin{solution}
$3^{n+2} = 3^n\cdot 3^2 = 9\cdot 3^n$, so $3^{n+2} - 3^n = 3^n(9 - 1) = 8\cdot 3^n$.
\end{solution}
\begin{example}[olympiad]
Find the last digit of the number $7^{50}$.
\end{example}
\begin{solution}
$7^1 = 7$, $7^2 = 49$, $7^3 = 343$, $7^4 = 2401$: the last digits are $7, 9, 3, 1$ and then they repeat (the cycle length is $4$). $50 = 4\cdot 12 + 2$, so the last digit of $7^{50}$ is the same as that of $7^2$ — it is $9$.
\end{solution}`,
      steps: [
        {
          say: r`A staircase of examples. First: $a^5\cdot a^3 \div a^6$. When multiplying we add, when dividing we subtract: five plus three minus six — two. The answer is $a^2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $a^5\cdot a^3 \div a^6 = a^{5+3-6} = a^2$`, color: GREEN },
          ],
        },
        {
          say: r`Second: $(x^3)^4\cdot x^2 \div x^{10}$. First the power of a power: three times four is twelve. Then twelve plus two minus ten. What do you get?`,
          board: [
            { type: 'write', text: r`2) $(x^3)^4\cdot x^2 \div x^{10}$`, color: BLUE },
            { type: 'write', text: r`$= x^{12}\cdot x^2 \div x^{10}$` },
          ],
          check: {
            question: r`What is $(x^3)^4\cdot x^2 \div x^{10}$?`,
            choices: [r`$x^4$`, r`$x^{-1}$`, r`$x^{14}$`, r`$x^9$`],
            answerIndex: 0,
            explanation: r`$x^{12+2-10} = x^4$.`,
          },
        },
        {
          say: r`Third — different bases: $4^3\cdot 8^2$ divided by $2^9$. We rewrite everything as powers of two: $4^3 = 2^6$, $8^2 = 2^6$. The numerator is $2^{12}$, and dividing by $2^9$ gives $2^3$, that's eight. No calculator needed!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $\frac{4^3\cdot 8^2}{2^9}$`, color: BLUE },
            {
              type: 'write',
              text: r`$= \frac{(2^2)^3\cdot(2^3)^2}{2^9} = \frac{2^6\cdot 2^6}{2^9}$`,
            },
            { type: 'write', text: r`$= 2^{12-9} = 2^3 = 8$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Fourth: $3^{n+2} - 3^n$. There's a letter in the exponent, but don't worry: $3^{n+2}$ is $3^n$ times nine. Now we take $3^n$ outside the brackets: nine minus one — eight.`,
          board: [
            { type: 'write', text: r`4) $3^{n+2} - 3^n = 3^n\cdot 9 - 3^n$`, color: BLUE },
            { type: 'write', text: r`$= 3^n(9 - 1) = 8\cdot 3^n$`, color: GREEN },
          ],
        },
        {
          say: r`And an olympiad question: the last digit of $7^{50}$. Let's look at small powers: seven, nine, three, one — and again seven, nine... It repeats every four steps. Dividing fifty by four leaves a remainder of two. So what's the last digit?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $7^1 = 7$, $7^2 = 49$, $7^3 = 343$, $7^4 = 2401$`,
              color: BLUE,
            },
            { type: 'write', text: r`Last digits: $7, 9, 3, 1, 7, 9, \dots$` },
            { type: 'write', text: r`$50 = 4\cdot 12 + 2$` },
          ],
          check: {
            question: r`What is the last digit of the number $7^{50}$?`,
            choices: [r`$9$`, r`$7$`, r`$3$`, r`$1$`],
            answerIndex: 0,
            explanation: r`The cycle length is $4$, and $50$ divided by $4$ leaves a remainder of $2$: the last digit is the same as for $7^2 = 49$ — it is $9$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Multiplying the exponents when multiplying powers: $a^3\cdot a^4 = a^{12}$ is \emph{wrong}. Correct: $a^{3+4} = a^7$. Exponents are multiplied only in $(a^m)^n$.
\end{remark}
\begin{remark}[Mistake 2]
"Merging" powers with different bases and different exponents: $2^3\cdot 3^2 = 6^5$ is \emph{wrong}. In fact $8\cdot 9 = 72$, while $6^5 = 7776$. A product like this cannot be simplified.
\end{remark}
\begin{remark}[Mistake 3]
Mixing up $-2^4$ and $(-2)^4$. $-2^4 = -(2^4) = -16$, $\ (-2)^4 = 16$: the power applies only to the number in the brackets.
\end{remark}
\begin{remark}[Mistake 4]
$(2a)^3 = 2a^3$ is \emph{wrong}: each factor is raised to the power, $(2a)^3 = 8a^3$.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: multiplying the exponents when multiplying powers. People write $a^3\cdot a^4$ as $a^{12}$. No! Three a's and four a's — seven altogether: $a^7$. We multiply only for a power of a power.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a^3\cdot a^4 = a^{12}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$a^3\cdot a^4 = a^7$ ✓; $\ (a^3)^4 = a^{12}$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The second mistake: "merging" powers even when both the bases and the exponents are different. People say $2^3\cdot 3^2$ is $6^5$. Check it: eight times nine is seventy-two, but $6^5$ is seven thousand seven hundred and seventy-six!`,
          board: [
            { type: 'write', text: r`$2^3\cdot 3^2 = 6^5$ ✗`, color: RED },
            { type: 'write', text: r`$2^3\cdot 3^2 = 8\cdot 9 = 72$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake: ignoring brackets. In $-2^4$ the power applies only to the two: minus sixteen. In $(-2)^4$ the whole of minus two is raised: sixteen. In the same way, in $(2a)^3$ the two is cubed as well. Let's check!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$-2^4 = -16$, $\ (-2)^4 = 16$`, color: RED },
            { type: 'write', text: r`$(2a)^3 = 8a^3$, not $2a^3$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: 'Which equation is correct?',
            choices: [
              r`$(3a)^2 = 9a^2$`,
              r`$-3^2 = 9$`,
              r`$a^2\cdot a^5 = a^{10}$`,
              r`$2^2\cdot 3^3 = 6^5$`,
            ],
            answerIndex: 0,
            explanation: r`$(3a)^2 = 3^2a^2 = 9a^2$. The others: $-3^2 = -9$, $a^2\cdot a^5 = a^7$, $4\cdot 27 = 108 \ne 6^5$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $a^m\cdot a^n = a^{m+n}$, $\ a^m \div a^n = a^{m-n}$, $\ (a^m)^n = a^{mn}$, $\ a^0 = 1$ ($a \ne 0$).
\item $(ab)^n = a^n b^n$, $\ \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$.
\item Negative base: an even power is positive, an odd power is negative; $-a^n \ne (-a)^n$ (for even $n$).
\item Rewrite different bases as one base: $4 = 2^2$, $8 = 2^3$, $27 = 3^3$.
\end{itemize}
\textbf{Next topics:} monomials and polynomials, special products (expansion formulas), and in Grade 8 — powers with integer exponents and standard form.`,
      steps: [
        {
          say: r`Let's sum up. When we multiply powers with the same base, the exponents are added; when we divide, they're subtracted; when we raise a power to a power, they're multiplied. When we raise a product or a fraction to a power, each part is raised to that power.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`a^m a^n = a^{m+n}, \quad a^m \div a^n = a^{m-n}` },
            { type: 'formula', latex: r`(a^m)^n = a^{mn}, \quad (ab)^n = a^n b^n` },
          ],
        },
        {
          say: r`Remember: we first rewrite different bases as one base, and with a negative base we decide the sign by whether the exponent is even or odd. The next topic is monomials and polynomials, where you'll need these laws at every step. Good luck with your homework!`,
          board: [
            { type: 'write', text: r`$4 = 2^2$, $8 = 2^3$, $27 = 3^3$`, color: GREEN },
            {
              type: 'write',
              text: r`$(-1)^{\text{even}} = 1$, $(-1)^{\text{odd}} = -1$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
