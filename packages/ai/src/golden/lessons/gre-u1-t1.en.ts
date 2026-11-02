import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** GRE Quantitative. Integer properties: divisibility, primes, GCD/LCM, even/odd, signs, remainders — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'gre-u1-t1',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Integer properties (GRE Quantitative)',
    objectives: [
      'Use divisibility rules and prime factorization to answer GRE integer questions without long division',
      'Count positive divisors and find the GCD and LCM from prime factorizations',
      'Apply even/odd and sign rules and reason about remainders',
      'Handle the four GRE question types on integers: Quantitative Comparison, select one, select one or more, numeric entry',
      'Avoid GRE traps: forgetting $0$ and negative integers, treating $1$ as prime, mixing up GCD and LCM',
    ],
    prerequisites: [
      'Multiplication tables and division with remainder',
      'Positive and negative numbers',
      'Powers with natural exponents',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Integers on the GRE',
        goal: 'Place integer properties in the GRE Quantitative format and recall the basic vocabulary',
        keyPoints: [
          'Two Quant sections: 12 questions in 21 minutes and 15 questions in 26 minutes',
          'Four question types; integers appear in all of them',
          'Integers include negatives and $0$; $0$ is even; $1$ is not prime',
        ],
        exampleIdeas: ['$\\ldots, -2, -1, 0, 1, 2, \\ldots$', '$2$ is the only even prime'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'A one-line Quantitative Comparison trap',
        goal: 'Show why "integer" never means "positive integer" on the GRE',
        keyPoints: [
          'Test $-1$, $0$, $1$ and a larger number',
          'Two different outcomes mean answer (D)',
        ],
        exampleIdeas: ['$n$ an integer; A: $n$, B: $n^2$'],
      },
      {
        id: 'divisibility',
        kind: 'define',
        title: 'Divisibility rules and prime factorization',
        goal: 'Recall the divisibility tests and factor any number into primes with a factor tree',
        keyPoints: [
          'Tests for $2, 3, 4, 5, 6, 9, 10$',
          'Every integer greater than $1$ is a unique product of primes',
          'Divisible by $12$ means divisible by $3$ and by $4$',
        ],
        exampleIdeas: ['$7416$ is divisible by $12$', '$360 = 2^3 \\cdot 3^2 \\cdot 5$'],
      },
      {
        id: 'factors',
        kind: 'method',
        title: 'Counting divisors, GCD and LCM',
        goal: 'Read the number of divisors, the GCD and the LCM straight from prime factorizations',
        keyPoints: [
          'If $n = p^a q^b$, then $n$ has $(a+1)(b+1)$ positive divisors',
          'GCD: common primes with the smaller exponents',
          'LCM: all primes with the larger exponents',
          '$\\gcd(a,b) \\cdot \\text{lcm}(a,b) = ab$',
        ],
        exampleIdeas: [
          '$72$ has $12$ divisors',
          '$\\gcd(72, 120) = 24$, $\\text{lcm}(72, 120) = 360$',
        ],
      },
      {
        id: 'parity',
        kind: 'theorem',
        title: 'Even/odd, signs and remainders',
        goal: 'State the parity and sign rules and compute remainders of sums and products',
        keyPoints: [
          'A product is odd only if every factor is odd',
          'A product of nonzero numbers is negative when it has an odd number of negative factors',
          '$n = qd + r$, $0 \\le r < d$; remainders can be added and multiplied',
        ],
        exampleIdeas: [
          '$n$ odd $\\Rightarrow n(n+1)$ even',
          'remainder $3$ on division by $7$: $2n$ leaves $6$, $3n$ leaves $2$',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked GRE problems: from basic to hardest',
        goal: 'A ladder through all four GRE question types on integers',
        keyPoints: [
          'Numeric entry: an LCM',
          'Select one or more: "must be even"',
          'Quantitative Comparison: distinct prime factors',
          'Counting multiples with the LCM',
          'Two remainder conditions at once',
        ],
        exampleIdeas: [
          '$\\text{lcm}(6, 8, 15) = 120$',
          '$n$ odd: $n+1$, $2n$, $n^2+n$ are even',
          '$210 = 2 \\cdot 3 \\cdot 5 \\cdot 7$ versus $256 = 2^8$',
          'multiples of $6$ below $100$ that are not multiples of $4$: $8$',
          'remainder $2$ on $5$, remainder $1$ on $3$: $n = 7$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'GRE traps with integers',
        goal: 'See the typical errors and how to avoid them',
        keyPoints: [
          'Testing only positive integers',
          'Calling $1$ a prime, forgetting that $2$ is prime',
          'Using the product instead of the LCM',
          'Adding exponents instead of multiplying $(a+1)(b+1)$',
        ],
        exampleIdeas: ['multiples of $4$ and $6$ are multiples of $12$, not $24$'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the integer toolkit and say what to drill next',
        keyPoints: [
          'On the GRE an integer can be negative or zero, so in every Quantitative Comparison you test $-1$, $0$, $1$ and a larger value before choosing an answer.',
          'Prime factorization answers most integer questions: the number of divisors is the product of the exponents plus one, the GCD takes the smaller exponents and the LCM the larger ones.',
          'Parity, sign and remainder questions are solved with rules, not long computations: odd times odd is odd, an odd number of negative factors gives a negative product, and remainders can be added and multiplied.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{remark}[GRE Quantitative Reasoning]
The Quantitative Reasoning measure has two sections: $12$ questions in $21$ minutes and $15$ questions in $26$ minutes, so you have a little less than two minutes per question. There are four question types: Quantitative Comparison, multiple choice with one answer, multiple choice with one or more answers, and numeric entry. An on-screen calculator is available.
\end{remark}
\begin{definition}
The \textbf{integers} are $\ldots, -3, -2, -1, 0, 1, 2, 3, \ldots$ An integer is \textbf{even} if it is divisible by $2$ (so $0$ and $-4$ are even), otherwise it is \textbf{odd}. A \textbf{prime} is an integer greater than $1$ whose only positive divisors are $1$ and itself.
\end{definition}
\begin{example}
The primes less than $30$ are $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$. The number $1$ is not prime, and $2$ is the only even prime.
\end{example}`,
      steps: [
        {
          say: r`Welcome! Integer properties are one of the most frequent themes in GRE Quant. You get two sections: 12 questions in 21 minutes, then 15 questions in 26 minutes. That is under two minutes per question, so we want rules, not long computations.`,
          board: [
            { type: 'write', text: 'GRE Quant: 12 q / 21 min + 15 q / 26 min', color: BLUE },
            { type: 'write', text: 'QC · select one · select one or more · numeric entry' },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`First the vocabulary, because the GRE tests it word by word. Integers include negative numbers and zero. Zero is even. A prime is greater than 1 and has exactly two positive divisors, so 1 is not prime, and 2 is the only even prime.`,
          board: [
            { type: 'write', text: r`integers: $\ldots, -2, -1, 0, 1, 2, \ldots$` },
            { type: 'write', text: r`$0$ is even; $1$ is NOT prime`, color: RED },
            { type: 'write', text: r`primes: $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Quick warm-up. Look carefully at each number: is it really prime, or does it hide a factor?`,
          board: [{ type: 'write', text: r`prime? $1$, $2$, $9$, $51$`, color: BLUE }],
          check: {
            question: r`Which of the following is a prime number?`,
            choices: [r`$2$`, r`$1$`, r`$9$`, r`$51$`],
            answerIndex: 0,
            explanation: r`$2$ is the only even prime. $1$ is not prime by definition, $9 = 3 \cdot 3$, and $51 = 3 \cdot 17$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[Quantitative Comparison]
$n$ is an integer. Quantity A: $n$. Quantity B: $n^2$.
\end{example}
\begin{solution}
For $n = 2$: $2 < 4$, B is greater. For $n = 0$: $0 = 0$, the quantities are equal. Two admissible values give two different relationships, so the answer is (D): the relationship cannot be determined. (B is never smaller than A, but "never smaller" is not the same as "always greater".)
\end{solution}`,
      steps: [
        {
          say: r`Here is a classic Quantitative Comparison. $n$ is an integer; Quantity A is $n$, Quantity B is $n^2$. Most people try $n = 2$, see 2 versus 4, and choose B. What do you think — is that safe?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$n$ is an integer`, color: BLUE },
            { type: 'write', text: r`A: $n$, B: $n^2$` },
            { type: 'write', text: r`$n = 2$: $2 < 4$ → B?` },
          ],
        },
        {
          say: r`Now test zero: 0 versus 0, they are equal. And $n = 1$ gives equal too. One value says B, another says equal, so the answer is D, cannot be determined. The rule: in QC with integers, always test $-1$, $0$, $1$ and a larger number.`,
          board: [
            { type: 'write', text: r`$n = 0$: $0 = 0$ → equal` },
            { type: 'write', text: 'two outcomes → (D) cannot be determined', color: RED },
            { type: 'write', text: r`test: $-1$, $0$, $1$, a large number`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 3. divisibility */
    {
      materialLatex: r`\begin{rule}[divisibility tests]
\begin{itemize}
\item by $2$: the last digit is even; by $5$: the last digit is $0$ or $5$; by $10$: the last digit is $0$;
\item by $3$ (by $9$): the sum of the digits is divisible by $3$ (by $9$);
\item by $4$: the number formed by the last two digits is divisible by $4$;
\item by $6$: divisible by $2$ and by $3$. In general, divisible by $ab$ with $\gcd(a,b) = 1$ means divisible by $a$ and by $b$.
\end{itemize}
\end{rule}
\begin{theorem}[fundamental theorem of arithmetic]
Every integer greater than $1$ can be written as a product of primes in exactly one way (up to order).
\end{theorem}
\begin{example}
$360 = 36 \cdot 10 = 2^2 \cdot 3^2 \cdot 2 \cdot 5 = 2^3 \cdot 3^2 \cdot 5$.
\end{example}
\begin{example}
$7416$ is divisible by $12$: its digit sum is $18$ (divisible by $3$) and $16$ is divisible by $4$. Indeed $7416 = 12 \cdot 618$.
\end{example}`,
      steps: [
        {
          say: r`Divisibility tests save you from the calculator. By 2, 5, 10 — look at the last digit. By 3 or 9 — add the digits. By 4 — look at the last two digits. And for 6 or 12, split into coprime parts: 12 is 3 times 4.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2, 5, 10$: last digit`, color: BLUE },
            { type: 'write', text: r`$3, 9$: digit sum; $4$: last two digits`, color: BLUE },
            { type: 'write', text: r`$12 = 3 \cdot 4$: test $3$ AND $4$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The most powerful tool of this lesson is the prime factorization. Break the number into easy pieces and keep breaking until only primes are left. For 360: 36 times 10, then 4 times 9 times 2 times 5. Collect the powers: $2^3 \cdot 3^2 \cdot 5$.`,
          board: [
            { type: 'write', text: r`$360 = 36 \cdot 10$` },
            { type: 'write', text: r`$= 2^2 \cdot 3^2 \cdot 2 \cdot 5$` },
            { type: 'write', text: r`$= 2^3 \cdot 3^2 \cdot 5$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Your turn. Use two tests, not the calculator: the digit sum for 3 and the last two digits for 4. Only one of these numbers passes both.`,
          board: [{ type: 'write', text: r`divisible by $12$?`, color: BLUE }],
          check: {
            question: r`Which of the following integers is divisible by $12$?`,
            choices: [r`$7416$`, r`$5318$`, r`$4722$`, r`$9630$`],
            answerIndex: 0,
            explanation: r`$7416$: digit sum $18$, last two digits $16$ — divisible by $3$ and $4$. $5318$ has digit sum $17$; $4722$ and $9630$ end in $22$ and $30$, which are not divisible by $4$.`,
          },
        },
      ],
    },
    /* 4. factors */
    {
      materialLatex: r`\begin{rule}[number of divisors]
If $n = p_1^{a_1} p_2^{a_2} \cdots p_k^{a_k}$ is the prime factorization, then $n$ has $(a_1 + 1)(a_2 + 1)\cdots(a_k + 1)$ positive divisors.
\end{rule}
\begin{example}
$72 = 2^3 \cdot 3^2$ has $(3+1)(2+1) = 12$ positive divisors.
\end{example}
\begin{rule}[GCD and LCM]
Write both numbers as products of primes. The \textbf{GCD} takes the common primes with the smaller exponents; the \textbf{LCM} takes every prime that appears, with the larger exponent. For positive integers, $\gcd(a, b) \cdot \text{lcm}(a, b) = a \cdot b$.
\end{rule}
\begin{example}
$72 = 2^3 \cdot 3^2$, $120 = 2^3 \cdot 3 \cdot 5$. Then $\gcd = 2^3 \cdot 3 = 24$ and $\text{lcm} = 2^3 \cdot 3^2 \cdot 5 = 360$. Check: $24 \cdot 360 = 8640 = 72 \cdot 120$.
\end{example}`,
      steps: [
        {
          say: r`How many positive divisors does 72 have? Listing them is slow and easy to get wrong. Instead: $72 = 2^3 \cdot 3^2$. A divisor takes the prime 2 zero to three times — four options — and the prime 3 zero to two times — three options. Four times three is 12.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$72 = 2^3 \cdot 3^2$`, color: BLUE },
            { type: 'write', text: r`divisors: $(3+1)(2+1) = 12$`, color: GREEN },
            { type: 'formula', latex: r`n = p^a q^b \Rightarrow (a+1)(b+1) \text{ divisors}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`GCD and LCM from the same factorizations. 72 is $2^3 \cdot 3^2$, 120 is $2^3 \cdot 3 \cdot 5$. GCD: common primes, smaller exponents — 24. LCM: all primes, larger exponents — 360. A quick check: GCD times LCM equals the product of the numbers.`,
          board: [
            { type: 'write', text: r`$120 = 2^3 \cdot 3 \cdot 5$`, color: BLUE },
            { type: 'write', text: r`$\gcd = 2^3 \cdot 3 = 24$` },
            { type: 'write', text: r`$\text{lcm} = 2^3 \cdot 3^2 \cdot 5 = 360$`, color: GREEN },
            { type: 'write', text: r`check: $24 \cdot 360 = 8640 = 72 \cdot 120$` },
          ],
        },
        {
          say: r`Try it. Factor 200 first — it is 8 times 25 — then use the divisor formula.`,
          board: [{ type: 'write', text: r`$200 = 2^? \cdot 5^?$`, color: BLUE }],
          check: {
            question: r`How many positive divisors does $200$ have?`,
            choices: [r`$12$`, r`$5$`, r`$6$`, r`$10$`],
            answerIndex: 0,
            explanation: r`$200 = 2^3 \cdot 5^2$, so it has $(3+1)(2+1) = 12$ positive divisors. Adding the exponents ($3 + 2 = 5$) is the classic mistake.`,
          },
        },
      ],
    },
    /* 5. parity, signs, remainders */
    {
      materialLatex: r`\begin{property}[even and odd]
even $\pm$ even $=$ even, odd $\pm$ odd $=$ even, even $\pm$ odd $=$ odd. A product is odd only if every factor is odd; one even factor makes the product even. In particular $n(n+1)$ is always even.
\end{property}
\begin{property}[signs]
A product (or quotient) of nonzero numbers is negative exactly when the number of negative factors is odd. If $xy < 0$, then $x$ and $y$ have opposite signs.
\end{property}
\begin{definition}
Dividing an integer $n$ by a positive integer $d$ gives a quotient $q$ and a remainder $r$: $n = qd + r$, $0 \le r < d$.
\end{definition}
\begin{example}
If $n$ leaves remainder $3$ when divided by $7$, then $n = 7q + 3$. So $2n = 14q + 6$ leaves remainder $6$, and $3n = 21q + 9 = 7(3q + 1) + 2$ leaves remainder $2$.
\end{example}`,
      steps: [
        {
          say: r`Parity rules. Odd plus odd is even; odd times odd is odd; but a single even factor makes the whole product even. That is why $n(n+1)$ is always even: one of two neighbours is even. For signs: count the negative factors — an odd count gives a negative product.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'odd ± odd = even; odd · odd = odd', color: BLUE },
            { type: 'write', text: 'one even factor → product even', color: BLUE },
            { type: 'write', text: r`$n(n+1)$ is always even`, color: GREEN },
            { type: 'write', text: 'odd number of negatives → product < 0' },
          ],
        },
        {
          say: r`Remainders: $n = qd + r$ with $r$ between 0 and $d - 1$. Here is the trick: if $n$ leaves remainder 3 on division by 7, just write $n = 7q + 3$. Then $3n = 21q + 9$, and 9 itself leaves remainder 2. Or quicker: pick $n = 3$ and compute directly.`,
          board: [
            { type: 'formula', latex: r`n = qd + r, \quad 0 \le r < d` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$n = 7q + 3$: $3n = 21q + 9$` },
            { type: 'write', text: r`$9 = 7 + 2$ → remainder $2$`, color: GREEN },
          ],
        },
        {
          say: r`Your turn. Use the picking trick: the smallest positive $n$ with remainder 4 on division by 6 is simply 4.`,
          board: [{ type: 'write', text: r`$n = 6q + 4$; $5n$ ÷ $6$ → remainder?`, color: BLUE }],
          check: {
            question: r`When the positive integer $n$ is divided by $6$, the remainder is $4$. What is the remainder when $5n$ is divided by $6$?`,
            choices: [r`$2$`, r`$4$`, r`$20$`, r`$0$`],
            answerIndex: 0,
            explanation: r`$5n = 30q + 20$, and $20 = 3 \cdot 6 + 2$, so the remainder is $2$. With $n = 4$: $5n = 20$, remainder $2$. The choice $20$ forgets that a remainder must be less than $6$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}[numeric entry]
What is the least positive integer divisible by $6$, $8$ and $15$?
\end{example}
\begin{solution}
$6 = 2 \cdot 3$, $8 = 2^3$, $15 = 3 \cdot 5$. The LCM is $2^3 \cdot 3 \cdot 5 = 120$.
\end{solution}
\begin{example}[select one or more]
$n$ is an odd integer. Which must be even? (A) $n + 1$, (B) $2n$, (C) $n^2$, (D) $n^2 + n$.
\end{example}
\begin{solution}
$n + 1$ is odd $+$ odd, even; $2n$ has the even factor $2$; $n^2$ is odd $\cdot$ odd, odd; $n^2 + n = n(n+1)$ is even. Answer: A, B, D.
\end{solution}
\begin{example}[Quantitative Comparison]
Quantity A: the number of distinct prime factors of $210$. Quantity B: the number of distinct prime factors of $256$.
\end{example}
\begin{solution}
$210 = 2 \cdot 3 \cdot 5 \cdot 7$ has $4$ distinct prime factors; $256 = 2^8$ has only one. Quantity A is greater.
\end{solution}
\begin{example}
How many positive integers less than $100$ are multiples of $6$ but not multiples of $4$?
\end{example}
\begin{solution}
Multiples of $6$ below $100$: $6, 12, \ldots, 96$, that is $16$ numbers. A multiple of both $6$ and $4$ is a multiple of $\text{lcm}(6, 4) = 12$: $12, 24, \ldots, 96$, that is $8$ numbers. Answer: $16 - 8 = 8$.
\end{solution}
\begin{example}
The positive integer $n$ leaves remainder $2$ when divided by $5$ and remainder $1$ when divided by $3$. What is the least possible value of $n$?
\end{example}
\begin{solution}
Candidates with remainder $2$ on division by $5$: $2, 7, 12, 17, \ldots$ Their remainders on division by $3$: $2, 1, \ldots$ So $n = 7$.
\end{solution}`,
      steps: [
        {
          say: r`The ladder starts with numeric entry: the least positive integer divisible by 6, 8 and 15. That is exactly the LCM. Factor: $2 \cdot 3$, $2^3$, $3 \cdot 5$. Take every prime with its largest exponent: $2^3 \cdot 3 \cdot 5 = 120$. Type 120 in the box.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) least multiple of $6, 8, 15$`, color: BLUE },
            { type: 'write', text: r`$6 = 2 \cdot 3$, $8 = 2^3$, $15 = 3 \cdot 5$` },
            { type: 'write', text: r`$\text{lcm} = 2^3 \cdot 3 \cdot 5 = 120$`, color: GREEN },
          ],
        },
        {
          say: r`Second: a "select one or more" question. $n$ is odd; which must be even? There is no partial credit, so judge every choice separately. $n + 1$: even. $2n$: even. $n^2$: odd times odd, odd. $n^2 + n = n(n+1)$: even. So we select A, B and D.`,
          board: [
            { type: 'write', text: r`2) $n$ odd. Must be even?`, color: BLUE },
            { type: 'write', text: r`$n + 1$ ✓, $2n$ ✓, $n^2$ ✗, $n^2 + n$ ✓` },
            { type: 'write', text: 'select ALL correct: A, B, D', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Third, a Quantitative Comparison. Count the distinct prime factors of 210 and of 256. Do not be fooled by the size of 256: it is just $2^8$, one prime. Decide yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) A: distinct primes of $210$`, color: BLUE },
            { type: 'write', text: r`B: distinct primes of $256$`, color: BLUE },
          ],
          check: {
            question: r`Quantity A: the number of distinct prime factors of $210$. Quantity B: the number of distinct prime factors of $256$.`,
            choices: [
              'Quantity A is greater',
              'Quantity B is greater',
              'The two quantities are equal',
              'The relationship cannot be determined',
            ],
            answerIndex: 0,
            explanation: r`$210 = 2 \cdot 3 \cdot 5 \cdot 7$: four distinct primes. $256 = 2^8$: one distinct prime. A is greater. When only numbers are involved, (D) is never the answer.`,
          },
        },
        {
          say: r`Fourth, a harder counting problem: multiples of 6 below 100 that are not multiples of 4. There are 16 multiples of 6. Which of them are also multiples of 4? Not multiples of 24 — multiples of the LCM, 12. There are 8 of those, so the answer is 8.`,
          board: [
            { type: 'write', text: r`4) multiples of $6$, not of $4$, below $100$`, color: BLUE },
            { type: 'write', text: r`multiples of $6$: $99 \div 6$ → $16$` },
            { type: 'write', text: r`of $6$ and $4$ = of $\text{lcm} = 12$: $8$`, color: RED },
            { type: 'write', text: r`$16 - 8 = 8$`, color: GREEN },
          ],
        },
        {
          say: r`Last rung, two remainder conditions. List the numbers with remainder 2 on division by 5: 2, 7, 12, 17. Now test each against the second condition. Which is the first one that leaves remainder 1 on division by 3?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) rem. $2$ on $5$, rem. $1$ on $3$`, color: BLUE },
            { type: 'write', text: r`candidates: $2, 7, 12, 17, \ldots$` },
          ],
          check: {
            question: r`The positive integer $n$ leaves remainder $2$ when divided by $5$ and remainder $1$ when divided by $3$. What is the least possible value of $n$?`,
            choices: [r`$7$`, r`$2$`, r`$13$`, r`$22$`],
            answerIndex: 0,
            explanation: r`$7 = 5 + 2$ and $7 = 2 \cdot 3 + 1$. The number $2$ fails the second condition ($2 \div 3$ leaves $2$); $13$ fails the first.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[trap 1: only positive integers]
"$n$ is an integer" allows $n = 0$ and $n < 0$. In Quantitative Comparison, test $-1$, $0$, $1$ and a larger value.
\end{remark}
\begin{remark}[trap 2: the prime list]
$1$ is not prime; $2$ is prime and even. "The sum of two primes is even" is false: $2 + 3 = 5$.
\end{remark}
\begin{remark}[trap 3: product instead of LCM]
Numbers divisible by both $4$ and $6$ are the multiples of $\text{lcm}(4, 6) = 12$, not of $4 \cdot 6 = 24$.
\end{remark}
\begin{remark}[trap 4: counting divisors]
$2^3 \cdot 5^2$ has $(3+1)(2+1) = 12$ divisors, not $3 + 2 = 5$ and not $3 \cdot 2 = 6$.
\end{remark}`,
      steps: [
        {
          say: r`The GRE traps in one place. Trap one: forgetting zero and negatives — the QC at the start of the lesson. Trap two: the prime list — 1 is not prime, 2 is. So a claim like "the sum of two primes is even" dies on $2 + 3 = 5$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`"integer" ≠ "positive integer"`, color: RED },
            { type: 'write', text: r`$1$ not prime; $2 + 3 = 5$ is odd`, color: RED },
          ],
        },
        {
          say: r`Trap three: using the product instead of the LCM — multiples of 4 and 6 are multiples of 12, not 24. Trap four: counting divisors by adding exponents. Add one to each exponent, then multiply.`,
          board: [
            { type: 'write', text: r`of $4$ and $6$: $\times 24$ ✗ → $\times 12$ ✓`, color: RED },
            {
              type: 'write',
              text: r`$2^3 \cdot 5^2$: $3 + 2$ ✗ → $4 \cdot 3 = 12$ ✓`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`One final QC with signs. Watch out: you know the sign of the product, not the sign of each number.`,
          board: [{ type: 'write', text: r`$xy < 0$. A: $x$, B: $y$`, color: BLUE }],
          check: {
            question: r`$xy < 0$. Quantity A: $x$. Quantity B: $y$.`,
            choices: [
              'Quantity A is greater',
              'Quantity B is greater',
              'The two quantities are equal',
              'The relationship cannot be determined',
            ],
            answerIndex: 3,
            explanation: r`$x$ and $y$ have opposite signs, but either may be the negative one: $x = 1, y = -1$ gives A greater; $x = -1, y = 1$ gives B greater. So (D).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Integers include $0$ and negatives; $0$ is even, $1$ is not prime, $2$ is the only even prime.
\item Prime factorization: $(a+1)(b+1)$ divisors; GCD takes smaller exponents, LCM larger ones; $\gcd \cdot \text{lcm} = ab$.
\item Parity and signs follow rules; $n = qd + r$ with $0 \le r < d$, and you may pick the smallest valid $n$.
\end{itemize}
\textbf{What to drill next:} Quantitative Comparison questions with integer variables, consecutive integers, and remainder questions; then exponents and roots, where prime factorizations come back.`,
      steps: [
        {
          say: r`Let us sum up. On the GRE an integer can be negative or zero, so in Quantitative Comparison you always test $-1$, $0$, $1$ and a larger number. Prime factorization is the master key: divisors, GCD and LCM all come from it.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`QC: test $-1$, $0$, $1$, a large value` },
            { type: 'write', text: r`$p^a q^b$: $(a+1)(b+1)$ divisors; gcd/lcm` },
          ],
        },
        {
          say: r`Parity, sign and remainder questions are solved with rules and with smart picks, not with long division. Next, drill QC questions with integer variables and remainder problems. Great work today!`,
          board: [
            { type: 'write', text: r`$n = qd + r$, $0 \le r < d$` },
            { type: 'write', text: 'drill: QC with integers, remainders', color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
