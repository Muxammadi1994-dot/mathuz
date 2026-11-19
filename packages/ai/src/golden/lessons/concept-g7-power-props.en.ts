import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 7. Concept lesson: laws of exponents for natural exponents — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s7',
  conceptId: 'g7-power-props',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'Laws of Exponents',
    objectives: [
      'Apply the definition of a power and the sign rule for a negative base',
      'Prove the laws for a product, a quotient and a power of a power',
      'Evaluate expressions by rewriting numbers with the same base',
      'Factor out a common power and compare powers',
    ],
    prerequisites: [
      'Multiplication, order of operations',
      'Operations with positive and negative numbers',
      'The idea of a monomial',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: what is a power?',
        goal: 'Review the definition of a power, the base and the exponent, and the sign of a negative base',
        keyPoints: ['2⁵ = 2·2·2·2·2 = 32', '(−2)⁴ = 16, (−2)³ = −8'],
        exampleIdeas: ['(−3)³ = −27'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'How many bytes in a megabyte?',
        goal: 'Show the need for quick calculations with large powers',
        keyPoints: ['1 KB = 2¹⁰ bytes, 1 MB = 2¹⁰ KB', 'Shall we multiply twenty twos?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Counting the factors',
        goal: 'Notice the laws by writing out the factors',
        keyPoints: ['2³·2² = 2⁵', '3⁵ ÷ 3² = 3³', '(a²)³ = a⁶'],
        exampleIdeas: ['a⁴·a⁵ = a⁹'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The laws of exponents and their proofs',
        goal: 'Prove the five laws and justify a⁰ = 1',
        keyPoints: [
          'aᵐ·aⁿ = aᵐ⁺ⁿ',
          'aᵐ ÷ aⁿ = aᵐ⁻ⁿ (a ≠ 0, m > n)',
          '(aᵐ)ⁿ = aᵐⁿ',
          '(ab)ⁿ = aⁿbⁿ, (a/b)ⁿ = aⁿ/bⁿ',
          'a⁰ = 1 (a ≠ 0)',
        ],
        exampleIdeas: ['(2x³)⁴ = 16x¹²'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Rewriting with the same base',
        goal: 'Write numbers such as 4, 8, 9, 27, 25 as powers of a prime base',
        keyPoints: ['4 = 2², 8 = 2³, 16 = 2⁴', '9 = 3², 27 = 3³', '8²·4³ = 2⁶·2⁶ = 2¹²'],
        exampleIdeas: ['27² ÷ 9² = 9'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Megabyte → algebraic expression → numerical fraction → factoring out → comparison',
        keyPoints: [
          '2¹⁰·2¹⁰',
          '(x³)⁴·x² ÷ x¹⁰',
          '4³·8² / 2⁹',
          '(3¹² − 3¹⁰) ÷ (8·3⁹)',
          '2³⁰ and 3²⁰',
        ],
        exampleIdeas: ['2²⁰ = 1,048,576', 'x⁴', '8', '3', '3²⁰ is greater'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Multiplying the exponents, different bases, the power of a sum, −2⁴',
        keyPoints: ['a³·a⁴ ≠ a¹²', '2³·3² ≠ 6⁵', '(a + b)² ≠ a² + b²', '2⁴ + 2⁴ ≠ 2⁸'],
        exampleIdeas: ['Which equality is true?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the laws together',
        keyPoints: [
          'When multiplying powers with the same base, add the exponents.',
          'For a power of a power, multiply the exponents.',
          'The laws work only for products and quotients, not for sums.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
The $n$th power of a number $a$ ($n$ a natural number, $n \ge 2$) is the product of $n$ factors equal to $a$:
\[ a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ factors}}, \qquad a^1 = a. \]
$a$ is the \textbf{base}, and $n$ is the \textbf{exponent}.
\end{definition}
For example, $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$. An even power of a negative base is positive, and an odd power is negative: $(-2)^4 = 16$, $\ (-2)^3 = -8$.`,
      steps: [
        {
          say: r`Hello! Today we'll learn the secrets of calculating with powers quickly and without mistakes. First, let's recall: two to the fifth power is the product of five twos, thirty-two. Two is the base, five is the exponent. The exponent tells us how many equal factors there are.`,
          board: [
            { type: 'write', text: 'A power', color: BLUE },
            {
              type: 'formula',
              latex: r`a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ factors}}`,
            },
            { type: 'write', text: r`$2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$` },
            { type: 'write', text: r`$a$ — the base, $\ n$ — the exponent` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Pay attention to a negative base. Negative two to the fourth power: four minuses — an even number, they pair up into pluses, and the answer is sixteen. Negative two cubed: three minuses — an odd number, and the answer is negative eight.`,
          board: [
            { type: 'write', text: r`$(-2)^4 = 16$ — even exponent`, color: GREEN },
            { type: 'write', text: r`$(-2)^3 = -8$ — odd exponent`, color: RED },
          ],
        },
        {
          say: r`Let's check. What is negative three cubed? First find the sign, then the absolute value.`,
          board: [{ type: 'write', text: r`$(-3)^3 = \ ?$`, color: RED }],
          check: {
            question: r`What is $(-3)^3$?`,
            choices: ['$27$', '$-27$', '$-9$', '$9$'],
            answerIndex: 1,
            explanation: r`$(-3)\cdot(-3)\cdot(-3)$: three minuses — odd, so the result is negative; $3^3 = 27$. The answer is $-27$. $\ -9$ comes from multiplying the base by the exponent.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
In computer memory, $1$ kilobyte $= 2^{10}$ bytes, and $1$ megabyte $= 2^{10}$ kilobytes. How many bytes are there in $1$ megabyte?
\end{example}
The answer is $2^{10} \cdot 2^{10}$ — the product of twenty twos. Multiplying them one by one takes a long time, and it's easy to make a mistake. To calculate with powers quickly, we need to know their laws.`,
      steps: [
        {
          say: r`Now a real-life question. In a computer, one kilobyte is two to the tenth power bytes, and one megabyte is two to the tenth power kilobytes. How many bytes are there in one megabyte? The answer is two to the tenth times two to the tenth.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1$ KB $= 2^{10}$ bytes`, color: BLUE },
            { type: 'write', text: r`$1$ MB $= 2^{10}$ KB`, color: BLUE },
            { type: 'write', text: r`$1$ MB $= 2^{10} \cdot 2^{10}$ bytes $= \ ?$`, color: RED },
          ],
        },
        {
          say: r`Are you going to multiply twenty twos one by one? That takes a long time, and it's easy to make a mistake. There are special laws for exactly this kind of work with powers. If you know them, a calculation like this takes one line. Today we'll discover and prove them.`,
          board: [
            {
              type: 'write',
              text: r`$2 \cdot 2 \cdot 2 \cdot \ldots \cdot 2$ — $20$ times?`,
              color: RED,
            },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Is there a shortcut?' },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's write out the powers as factors and count the factors:
\begin{itemize}
\item $2^3 \cdot 2^2 = (2 \cdot 2 \cdot 2) \cdot (2 \cdot 2) = 2^5$ — $3 + 2 = 5$ twos.
\item $3^5 \div 3^2 = \frac{3 \cdot 3 \cdot 3 \cdot 3 \cdot 3}{3 \cdot 3} = 3^3$ — $5 - 2 = 3$ threes are left.
\item $(a^2)^3 = a^2 \cdot a^2 \cdot a^2 = a^6$ — $3$ groups with $2$ in each: $2 \cdot 3 = 6$.
\end{itemize}`,
      steps: [
        {
          say: r`Let's find the pattern ourselves. We multiply two cubed by two squared. I'll write each one out: three twos and then two more twos. Five twos in total — two to the fifth power. The exponents added up: three plus two is five.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`2^3 \cdot 2^2 = (2 \cdot 2 \cdot 2) \cdot (2 \cdot 2) = 2^5`,
            },
            { type: 'write', text: r`$3 + 2 = 5$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now division: we divide three to the fifth power by three squared. Written as a fraction, there are five threes in the numerator and two in the denominator. Two of them cancel — three are left. The exponents were subtracted. And a power of a power: a squared, cubed, is three a-squareds, with two a's in each, six in total. The exponents were multiplied.`,
          board: [
            {
              type: 'formula',
              latex: r`3^5 \div 3^2 = \frac{3 \cdot 3 \cdot 3 \cdot \cancel{3} \cdot \cancel{3}}{\cancel{3} \cdot \cancel{3}} = 3^3`,
            },
            { type: 'write', text: r`$5 - 2 = 3$`, color: GREEN },
            { type: 'formula', latex: r`(a^2)^3 = a^2 \cdot a^2 \cdot a^2 = a^6` },
            { type: 'write', text: r`$2 \cdot 3 = 6$`, color: GREEN },
          ],
        },
        {
          say: r`Now on your own. Multiply a to the fourth by a to the fifth. How many factors of a are there in total?`,
          board: [{ type: 'write', text: r`$a^4 \cdot a^5 = \ ?$`, color: RED }],
          check: {
            question: r`What is $a^4 \cdot a^5$?`,
            choices: [r`$a^{20}$`, r`$a^9$`, r`$2a^9$`, r`$a^{45}$`],
            answerIndex: 1,
            explanation: r`Four $a$'s and five $a$'s — $9$ in total: $a^{4+5} = a^9$. $\ a^{20}$ comes from multiplying the exponents by mistake.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[laws of exponents]
For any numbers $a$, $b$ and natural numbers $m$, $n$:
\begin{enumerate}
\item $a^m \cdot a^n = a^{m+n}$;
\item $a^m \div a^n = a^{m-n}$ \ ($a \ne 0$, $m > n$);
\item $(a^m)^n = a^{mn}$;
\item $(ab)^n = a^n b^n$, $\ \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$ \ ($b \ne 0$).
\end{enumerate}
\end{theorem}
\begin{proof}
1) $a^m \cdot a^n$ is first $m$ factors of $a$, then $n$ factors of $a$; altogether a product of $m + n$ factors of $a$, that is, $a^{m+n}$.

2) By law 1, $a^{m-n} \cdot a^n = a^{m-n+n} = a^m$. So dividing $a^m$ by $a^n$ gives $a^{m-n}$.

3) $(a^m)^n = \underbrace{a^m \cdot \ldots \cdot a^m}_{n \text{ factors}} = a^{m + m + \ldots + m} = a^{mn}$.

4) $(ab)^n = (ab)(ab)\ldots(ab)$; by the commutative and associative laws, we gather all the $a$'s together and all the $b$'s together: $a^n b^n$. The same works for a quotient.
\end{proof}
\begin{definition}
If $a \ne 0$, then $a^0 = 1$. The reason: for law 2 to hold when $m = n$ as well, we need $a^n \div a^n = 1$, that is, $a^{n-n} = a^0 = 1$.
\end{definition}`,
      steps: [
        {
          say: r`Now let's write our discoveries as a theorem. The first law: when multiplying powers with the same base, we add the exponents. The proof is counting: first m factors of a, then n factors of a, m plus n in total. The second law: when dividing, we subtract the exponents. Proof: if we multiply a to the m minus n by a to the n, we get a to the m.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Laws of exponents', color: BLUE },
            { type: 'formula', latex: r`a^m \cdot a^n = a^{m+n}` },
            { type: 'formula', latex: r`a^m \div a^n = a^{m-n} \quad (a \ne 0,\ m > n)` },
            { type: 'write', text: r`Proof: $a^{m-n} \cdot a^n = a^m$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The third law: when raising a power to a power, we multiply the exponents — n groups with m factors of a in each. The fourth law: the power of a product is the product of the powers. If we multiply a b by itself n times, the commutative law lets us gather all the a's in one place and all the b's in another.`,
          board: [
            { type: 'formula', latex: r`(a^m)^n = a^{mn}` },
            {
              type: 'formula',
              latex: r`(ab)^n = a^n b^n, \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$(ab)^3 = ab \cdot ab \cdot ab = a^3 b^3$` },
          ],
        },
        {
          say: r`You should also know about the zero exponent. If we divide a number by itself, we get one. For the second law to work in this case too, we agree that a to the zero power equals one. The only condition is that a must not be zero.`,
          board: [
            { type: 'formula', latex: r`a^n \div a^n = a^0 = 1 \quad (a \ne 0)` },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$5^0 = 1$, $\ (-7)^0 = 1$` },
          ],
        },
        {
          say: r`Now you: raise two x cubed to the fourth power. Use the power of a product law: you raise both the two and the x cubed to the fourth power.`,
          board: [{ type: 'write', text: r`$(2x^3)^4 = \ ?$`, color: RED }],
          check: {
            question: r`What is $(2x^3)^4$?`,
            choices: [r`$8x^{12}$`, r`$16x^7$`, r`$16x^{12}$`, r`$2x^{12}$`],
            answerIndex: 2,
            explanation: r`$(2x^3)^4 = 2^4 \cdot (x^3)^4 = 16x^{12}$. $\ 8x^{12}$ uses $2 \cdot 4$ instead of $2^4$; $\ 2x^{12}$ forgets to raise the coefficient to the power.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[rewriting with the same base]
The laws apply to powers with the same base. If the bases are different, we write them as powers of one prime number:
\[ 4 = 2^2,\ \ 8 = 2^3,\ \ 16 = 2^4,\ \ 32 = 2^5;\qquad 9 = 3^2,\ \ 27 = 3^3,\ \ 81 = 3^4;\qquad 25 = 5^2,\ \ 125 = 5^3. \]
\end{rule}
For example, $8^2 \cdot 4^3 = (2^3)^2 \cdot (2^2)^3 = 2^6 \cdot 2^6 = 2^{12}$.`,
      steps: [
        {
          say: r`Now the main method. The laws work only for powers with the same base. If the bases are different, we rewrite them with the same base. For this you need to know this table by heart: four is two squared, eight is two cubed, sixteen is two to the fourth; nine is three squared, twenty-seven is three cubed.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Rewriting with the same base', color: BLUE },
            { type: 'write', text: r`$4 = 2^2$, $\ 8 = 2^3$, $\ 16 = 2^4$, $\ 32 = 2^5$` },
            { type: 'write', text: r`$9 = 3^2$, $\ 27 = 3^3$, $\ 81 = 3^4$` },
            { type: 'write', text: r`$25 = 5^2$, $\ 125 = 5^3$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For example, eight squared times four cubed. We write eight as two cubed and four as two squared. A power of a power: two to the sixth and another two to the sixth. When we multiply, the exponents add — two to the twelfth power.`,
          board: [
            {
              type: 'formula',
              latex: r`8^2 \cdot 4^3 = (2^3)^2 \cdot (2^2)^3 = 2^6 \cdot 2^6 = 2^{12}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now on your own: divide twenty-seven squared by nine squared. Write both as powers of three, then subtract the exponents.`,
          board: [{ type: 'write', text: r`$27^2 \div 9^2 = \ ?$`, color: RED }],
          check: {
            question: r`What is $27^2 \div 9^2$?`,
            choices: ['$3$', '$9$', '$81$', '$27$'],
            answerIndex: 1,
            explanation: r`$27^2 = (3^3)^2 = 3^6$, $\ 9^2 = (3^2)^2 = 3^4$; $\ 3^6 \div 3^4 = 3^2 = 9$. Check: $729 \div 81 = 9$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
How many bytes are there in $1$ megabyte ($1$ KB $= 2^{10}$ bytes, $1$ MB $= 2^{10}$ KB)?
\end{example}
\begin{solution}
$2^{10} \cdot 2^{10} = 2^{20} = 1{,}048{,}576$ bytes.
\end{solution}
\begin{example}
Simplify: $(x^3)^4 \cdot x^2 \div x^{10}$.
\end{example}
\begin{solution}
$x^{12} \cdot x^2 \div x^{10} = x^{14} \div x^{10} = x^4$.
\end{solution}
\begin{example}
Evaluate: $\frac{4^3 \cdot 8^2}{2^9}$.
\end{example}
\begin{solution}
$\frac{2^6 \cdot 2^6}{2^9} = \frac{2^{12}}{2^9} = 2^3 = 8$.
\end{solution}
\begin{example}
Evaluate: $(3^{12} - 3^{10}) \div (8 \cdot 3^9)$.
\end{example}
\begin{solution}
Factor out the common factor $3^{10}$: $3^{12} - 3^{10} = 3^{10}(3^2 - 1) = 8 \cdot 3^{10}$. $\ \frac{8 \cdot 3^{10}}{8 \cdot 3^9} = 3$.
\end{solution}
\begin{example}[exam level]
Which number is greater: $2^{30}$ or $3^{20}$?
\end{example}
\begin{solution}
Make the exponents equal: $2^{30} = (2^3)^{10} = 8^{10}$, $\ 3^{20} = (3^2)^{10} = 9^{10}$. $\ 8 < 9$, so $8^{10} < 9^{10}$, that is, $2^{30} < 3^{20}$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is the megabyte from the beginning of the lesson. Two to the tenth times two to the tenth — the exponents add, two to the twentieth. That's one million forty-eight thousand five hundred seventy-six bytes. The second is an algebraic expression: x cubed to the fourth power is x to the twelfth; multiplying by x squared gives the fourteenth power; dividing by x to the tenth gives x to the fourth.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $2^{10} \cdot 2^{10} = 2^{20} = 1{,}048{,}576$ bytes`,
              color: BLUE,
            },
            { type: 'write', text: r`2) $(x^3)^4 \cdot x^2 \div x^{10}$`, color: BLUE },
            {
              type: 'write',
              text: r`$= x^{12} \cdot x^2 \div x^{10} = x^{14 - 10} = x^4$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third is a numerical fraction: four cubed times eight squared, divided by two to the ninth. Write every number as a power of two and apply the laws. No calculator needed!`,
          board: [{ type: 'formula', latex: r`3)\ \ \frac{4^3 \cdot 8^2}{2^9} = \ ?` }],
          check: {
            question: r`What is $\frac{4^3 \cdot 8^2}{2^9}$?`,
            choices: ['$8$', '$2$', '$16$', '$4$'],
            answerIndex: 0,
            explanation: r`$4^3 = 2^6$, $\ 8^2 = 2^6$: $\ \frac{2^{12}}{2^9} = 2^3 = 8$.`,
          },
        },
        {
          say: r`The fourth: where there's a difference, the laws don't work directly. We subtract three to the tenth from three to the twelfth. Factor out the common factor — three to the tenth: in the parentheses we have nine minus one, eight. Now the division is easy: the eights cancel, and three to the tenth divided by three to the ninth is three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $(3^{12} - 3^{10}) \div (8 \cdot 3^9)$`, color: BLUE },
            { type: 'write', text: r`$3^{12} - 3^{10} = 3^{10}(3^2 - 1) = 8 \cdot 3^{10}$` },
            { type: 'formula', latex: r`\frac{8 \cdot 3^{10}}{8 \cdot 3^9} = 3` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level question: which is greater, two to the thirtieth or three to the twentieth? Both the bases and the exponents are different. The trick is to make the exponents equal: both thirty and twenty are divisible by ten. Write both numbers as something to the tenth power.`,
          board: [
            { type: 'write', text: r`5) $2^{30}$ or $3^{20}$?`, color: BLUE },
            { type: 'write', text: r`$2^{30} = (2^3)^{10}$, $\ 3^{20} = (3^2)^{10}$` },
          ],
          check: {
            question: r`Compare $2^{30}$ and $3^{20}$:`,
            choices: [
              r`$2^{30} > 3^{20}$`,
              r`$2^{30} < 3^{20}$`,
              r`$2^{30} = 3^{20}$`,
              'They cannot be compared',
            ],
            answerIndex: 1,
            explanation: r`$2^{30} = 8^{10}$, $\ 3^{20} = 9^{10}$; $\ 8 < 9$, so $2^{30} < 3^{20}$. A larger exponent doesn't necessarily mean a larger number.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Multiplying the exponents when multiplying powers: "$a^3 \cdot a^4 = a^{12}$" is \emph{wrong}. Correct: $a^{3+4} = a^7$. The exponents are multiplied only in $(a^3)^4 = a^{12}$.
\end{remark}
\begin{remark}[mistake 2]
Combining powers with different bases: "$2^3 \cdot 3^2 = 6^5$" is \emph{wrong}. The laws are for the same base or the same exponent: $2^3 \cdot 3^2 = 8 \cdot 9 = 72$; but $2^3 \cdot 3^3 = 6^3$ is true.
\end{remark}
\begin{remark}[mistake 3]
Raising a sum to a power term by term: "$(a + b)^2 = a^2 + b^2$" is \emph{wrong} ($(1 + 2)^2 = 9$, $\ 1 + 4 = 5$). Also "$2^4 + 2^4 = 2^8$" is \emph{wrong}: $2^4 + 2^4 = 2 \cdot 2^4 = 2^5$.
\end{remark}
\begin{remark}[mistake 4]
$-2^4 = -16$, because the exponent applies only to $2$; $(-2)^4 = 16$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is multiplying the exponents when multiplying powers. a cubed times a to the fourth is a to the seventh, not the twelfth. The second is combining different bases: two cubed times three squared is not six to the fifth, but seventy-two.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a^3 \cdot a^4 = a^{12}$ ✗ $\quad a^7$ ✓`, color: RED },
            {
              type: 'write',
              text: r`$2^3 \cdot 3^2 = 6^5$ ✗ $\quad 8 \cdot 9 = 72$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake is applying the laws to a sum. The laws are only for products and quotients! The square of a plus b is not a squared plus b squared. Two to the fourth plus two to the fourth is two times two to the fourth, that is, two to the fifth, not the eighth.`,
          board: [
            { type: 'write', text: r`$(a + b)^2 \ne a^2 + b^2$`, color: RED },
            { type: 'write', text: r`$2^4 + 2^4 = 2 \cdot 2^4 = 2^5$`, color: GREEN },
            { type: 'write', text: 'The laws are only for products and quotients', color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Let's test ourselves. Of these four equalities, only one is true. Compare each one with the laws.`,
          board: [{ type: 'write', text: 'Which equality is true?', color: RED }],
          check: {
            question: 'Which equality is true?',
            choices: [
              r`$2^3 \cdot 2^4 = 2^{12}$`,
              r`$3^2 \cdot 3^3 = 9^5$`,
              r`$(5^2)^3 = 5^6$`,
              r`$2^4 + 2^4 = 2^8$`,
            ],
            answerIndex: 2,
            explanation: r`$(5^2)^3 = 5^{2 \cdot 3} = 5^6$ — true. The others: $2^3 \cdot 2^4 = 2^7$; $\ 3^2 \cdot 3^3 = 3^5$; $\ 2^4 + 2^4 = 2^5$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $a^m \cdot a^n = a^{m+n}$, $\ a^m \div a^n = a^{m-n}$, $\ (a^m)^n = a^{mn}$.
\item $(ab)^n = a^n b^n$, $\ \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$, $\ a^0 = 1$ ($a \ne 0$).
\item Rewrite different bases with the same base: $4 = 2^2$, $8 = 2^3$, $9 = 3^2$, $27 = 3^3$.
\item In a difference or a sum, factor out the common power.
\item To compare powers, make the bases or the exponents equal.
\end{itemize}
\textbf{Next topics:} monomials and polynomials, special product formulas, integer exponents.`,
      steps: [
        {
          say: r`Let's sum up. When multiplying powers with the same base, we add the exponents; when dividing, we subtract them; when raising a power to a power, we multiply them. If the bases are different, we rewrite them with the same base. And most importantly: the laws don't work for sums.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`a^m a^n = a^{m+n},\quad a^m \div a^n = a^{m-n},\quad (a^m)^n = a^{mn}`,
            },
            { type: 'formula', latex: r`(ab)^n = a^n b^n,\qquad a^0 = 1` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The laws of exponents will be needed in all the topics that follow: polynomials, scientific notation, and later exponential functions and logarithms. In the exercises, ask yourself every time: are the bases the same? Is it a product or a sum? Good luck!`,
          board: [
            { type: 'write', text: 'Next: polynomials, scientific notation' },
            { type: 'write', text: 'Same base? A product?', color: GREEN },
          ],
        },
      ],
    },
  ],
};
