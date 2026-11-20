import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 5. Concept lesson: prime factorization, GCD and LCM — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s2',
  conceptId: 'g5-gcd-lcm',
  locale: 'en',
  grade: 5,
  plan: {
    title: 'GCD and LCM',
    objectives: [
      'Write a number as a product of prime factors (in a column and with a factor tree)',
      'Find the GCD and LCM of two or three numbers using prime factorization',
      'Explain why the GCD takes the smallest power and the LCM takes the largest',
      'Use the identity GCD · LCM = a · b',
      'Decide what a word problem needs: the GCD or the LCM',
    ],
    prerequisites: [
      'Divisibility rules (for 2, 3, 5, 9, 10)',
      'Prime and composite numbers',
      'Powers of a number',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: divisor, multiple, prime number',
        goal: 'Review divisors and multiples, and prime numbers',
        keyPoints: ['Divisors of 12: 1, 2, 3, 4, 6, 12', 'Prime numbers: 2, 3, 5, 7, 11, 13, …'],
        exampleIdeas: ['29 is prime, 21 = 3 · 7'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Gift bags and buses',
        goal: 'Two different questions: "the largest number of equal parts" and "the next time together"',
        keyPoints: [
          '24 apples, 36 pears: what is the largest number of identical gift bags?',
          'Buses every 12 and every 18 minutes: when do they leave together again?',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Lists of divisors and multiples',
        goal: 'Find a common divisor and a common multiple by making lists',
        keyPoints: [
          '12: 1, 2, 3, 4, 6, 12; 18: 1, 2, 3, 6, 9, 18 → GCD = 6',
          '12, 24, 36… and 18, 36… → LCM = 36',
        ],
        exampleIdeas: ['GCD(8, 12) = 4'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Definition and the prime factor rule',
        goal: 'Definitions of the GCD and LCM; why we take the smallest and the largest powers',
        keyPoints: [
          'GCD is the greatest common divisor, LCM is the least common multiple',
          '12 = 2² · 3, 18 = 2 · 3²',
          'GCD: common prime factors, smallest power',
          'LCM: all prime factors, largest power',
          'GCD · LCM = a · b',
        ],
        exampleIdeas: ['GCD(24, 180) = 12'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Column factorization and quick cases',
        goal: 'Factor in a column; the cases of divisible and coprime numbers',
        keyPoints: [
          '84 = 2² · 3 · 7, 90 = 2 · 3² · 5',
          'GCD = 6, LCM = 1260',
          'Coprime numbers: GCD = 1, LCM = a · b',
        ],
        exampleIdeas: ['LCM(8, 9) = 72'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Computing → gift bags → buses → three numbers → finding a number from its GCD and LCM',
        keyPoints: [
          '48 and 60',
          '24 apples, 36 pears',
          '12 and 18 minutes',
          'Groups of 4, 6, 10 students, more than 50, fewer than 100',
          'GCD = 6, LCM = 72, a = 18',
        ],
        exampleIdeas: ['12 and 240', '12 gift bags', '8:36', '60 students', 'b = 24'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Mixing up the powers, taking the LCM to be the product, confusing GCD and LCM in a problem',
        keyPoints: [
          'GCD(12, 18) = 2² · 3² ✗',
          'LCM(12, 18) = 216 ✗',
          '"Equal parts" means GCD, "at the same time" means LCM',
        ],
        exampleIdeas: ['Ribbons of 30 and 45 cm → 15 cm'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the rules together',
        keyPoints: [
          'GCD: the common prime factors with the smallest power.',
          'LCM: all the prime factors with the largest power.',
          'GCD ≤ the smaller number, LCM ≥ the larger number; GCD · LCM = a · b.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`If a number $a$ is divisible by a number $b$ with no remainder, then $b$ is called a \textbf{divisor} of $a$, and $a$ is called a \textbf{multiple} of $b$. For example, the divisors of $12$ are $1, 2, 3, 4, 6, 12$; the multiples of $12$ are $12, 24, 36, 48, \dots$

A number with exactly two divisors ($1$ and the number itself) is called \textbf{prime}: $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, \dots$ A number with more than two divisors is called \textbf{composite}. The number $1$ is neither prime nor composite.`,
      steps: [
        {
          say: r`Hello! Today we'll study how two numbers are "related" — the GCD and the LCM. First, let's recall two words. Twelve is divisible by three with no remainder, so three is a divisor of twelve, and twelve is a multiple of three. All the divisors of twelve are one, two, three, four, six and twelve.`,
          board: [
            { type: 'write', text: 'Divisor and multiple', color: BLUE },
            { type: 'write', text: r`$12 : 3 = 4$ → $3$ is a divisor of $12$` },
            { type: 'write', text: r`Divisors of $12$: $1, 2, 3, 4, 6, 12$` },
            { type: 'write', text: r`Multiples of $12$: $12, 24, 36, 48, \dots$` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Now prime numbers. A number with exactly two divisors — one and the number itself — is called prime: two, three, five, seven, eleven, thirteen. If it has more divisors, the number is composite. For example, twenty-one is composite, because it is three times seven. And one is neither prime nor composite.`,
          board: [
            { type: 'write', text: r`Prime: $2, 3, 5, 7, 11, 13, 17, 19, \dots$`, color: GREEN },
            { type: 'write', text: r`Composite: $21 = 3 \cdot 7$, $\ 15 = 3 \cdot 5$` },
            { type: 'write', text: r`$1$ is neither prime nor composite`, color: GRAY },
          ],
        },
        {
          say: r`Let's check. Which of these numbers is prime? Try dividing each one by three, by seven, by eleven.`,
          board: [{ type: 'write', text: 'Which one is prime?', color: RED }],
          check: {
            question: 'Which number is prime?',
            choices: ['$21$', '$27$', '$29$', '$33$'],
            answerIndex: 2,
            explanation: r`$21 = 3 \cdot 7$, $\ 27 = 3 \cdot 9$, $\ 33 = 3 \cdot 11$ are composite. But $29$ is divisible only by $1$ and itself — it is prime.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A teacher has $24$ apples and $36$ pears. She wants to make identical gift bags: each bag must have the same number of apples and the same number of pears, and nothing may be left over. What is the largest number of gift bags she can make?
\end{example}
\begin{example}
At a bus stop, a bus on the first route leaves every $12$ minutes, and a bus on the second route leaves every $18$ minutes. At $8{:}00$ both left at the same time. When will they next leave together?
\end{example}
In the first problem we need the \emph{greatest} number that divides both $24$ and $36$; in the second, the \emph{least} number that is divisible by both $12$ and $18$.`,
      steps: [
        {
          say: r`Two real-life problems. The first: a teacher has twenty-four apples and thirty-six pears. She wants to make identical gift bags — each with the same number of apples and the same number of pears, with nothing left over. What is the largest number of bags she can make? The number of bags must divide both twenty-four and thirty-six — and be as large as possible.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $24$ apples, $36$ pears → identical gift bags`,
              color: BLUE,
            },
            { type: 'write', text: r`The number of bags divides both $24$ and $36$` },
            { type: 'write', text: 'We need the GREATEST common divisor', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The second: at a bus stop, one bus leaves every twelve minutes and another every eighteen minutes. At eight o'clock they left together. When will they leave together again? Now we need the smallest number that is divisible by both twelve and eighteen. Today we'll learn to answer both questions quickly and reliably.`,
          board: [
            { type: 'write', text: r`2) Buses: every $12$ and every $18$ minutes`, color: BLUE },
            { type: 'line', from: [-7, 0], to: [7, 0], color: GRAY },
            { type: 'point', at: [-7, 0], label: '8:00' },
            { type: 'point', at: [-4, 0.6], label: '12' },
            { type: 'point', at: [-1, 0.6], label: '24' },
            { type: 'point', at: [2, 0.6], label: '36' },
            { type: 'point', at: [-2.5, -0.6], label: '18' },
            { type: 'point', at: [2, -0.6], label: '36' },
            { type: 'write', text: 'We need the LEAST common multiple', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's list the divisors of $12$ and $18$:
\begin{center}
\begin{tabular}{ll}
$12$: & $\mathbf{1}, \mathbf{2}, \mathbf{3}, 4, \mathbf{6}, 12$ \\
$18$: & $\mathbf{1}, \mathbf{2}, \mathbf{3}, \mathbf{6}, 9, 18$
\end{tabular}
\end{center}
The common divisors are $1, 2, 3, 6$; the greatest of them is $6$. The multiples are $12, 24, \mathbf{36}, 48, 60, \mathbf{72}, \dots$ and $18, \mathbf{36}, 54, \mathbf{72}, \dots$ The common multiples are $36, 72, \dots$; the least is $36$.`,
      steps: [
        {
          say: r`First, let's find the answer the simplest way — by making lists. The divisors of twelve: one, two, three, four, six, twelve. The divisors of eighteen: one, two, three, six, nine, eighteen. Let's mark the numbers that are in both lists: one, two, three, six. The greatest is six.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$12$: $1, 2, 3, 4, 6, 12$` },
            { type: 'write', text: r`$18$: $1, 2, 3, 6, 9, 18$` },
            { type: 'write', text: r`Common: $1, 2, 3, 6$ → the greatest is $6$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now the multiples. Twelve, twenty-four, thirty-six, forty-eight… Eighteen, thirty-six, fifty-four… The first match is thirty-six. The next is seventy-two, and after that every thirty-six again. So the least common multiple is thirty-six. The buses will leave together again at eight thirty-six!`,
          board: [
            { type: 'write', text: r`$12$: $12, 24, 36, 48, 60, 72, \dots$` },
            { type: 'write', text: r`$18$: $18, 36, 54, 72, \dots$` },
            { type: 'write', text: r`Common: $36, 72, \dots$ → the least is $36$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now make the lists yourself: what is the greatest common divisor of eight and twelve?`,
          board: [
            { type: 'write', text: r`$8$ and $12$: the greatest common divisor?`, color: RED },
          ],
          check: {
            question: r`The greatest common divisor of $8$ and $12$:`,
            choices: ['$2$', '$4$', '$8$', '$24$'],
            answerIndex: 1,
            explanation: r`$8$: $1, 2, 4, 8$; $\ 12$: $1, 2, 3, 4, 6, 12$. Common: $1, 2, 4$ — the greatest is $4$. ($24$ is the least common multiple.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
The \textbf{greatest common divisor} (GCD) of numbers $a$ and $b$ is the greatest natural number that divides both of them. The \textbf{least common multiple} (LCM) is the least natural number that is divisible by both of them. Notation: $\text{GCD}(a, b)$, $\ \text{LCM}(a, b)$.
\end{definition}
Every composite number can be written as a product of prime factors in exactly one way: $12 = 2^2 \cdot 3$, $\ 18 = 2 \cdot 3^2$.
\begin{rule}
\begin{itemize}
\item GCD: take the prime factors that appear in both numbers, each with the \emph{smallest} exponent, and multiply: $\text{GCD}(12, 18) = 2 \cdot 3 = 6$.
\item LCM: take all the prime factors that appear in at least one of the numbers, each with the \emph{largest} exponent, and multiply: $\text{LCM}(12, 18) = 2^2 \cdot 3^2 = 36$.
\end{itemize}
\end{rule}
\textbf{Why?} A divisor of $12$ can contain the factor $2$ at most twice, and a divisor of $18$ only once, so a common divisor contains it at most once. A multiple, on the other hand, must contain all the factors of each number: both $2^2$ from $12$ and $3^2$ from $18$. For each prime, one power goes into the GCD and the other into the LCM, so
\[ \text{GCD}(a, b) \cdot \text{LCM}(a, b) = a \cdot b: \qquad 6 \cdot 36 = 216 = 12 \cdot 18. \]`,
      steps: [
        {
          say: r`Let's give names to what we found. The greatest number that divides both numbers is the greatest common divisor, the GCD for short. The least natural number that is divisible by both numbers is the least common multiple, the LCM. So the GCD of twelve and eighteen is six, and the LCM is thirty-six.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'GCD — greatest common divisor', color: BLUE },
            { type: 'write', text: 'LCM — least common multiple', color: BLUE },
            {
              type: 'formula',
              latex: r`\text{GCD}(12, 18) = 6, \qquad \text{LCM}(12, 18) = 36`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For large numbers the lists get very long. That's why we write the numbers as products of prime factors — the prime factorization. Twelve is two times two times three, eighteen is two times three times three. Let's draw two circles: the factors of twelve on the left, the factors of eighteen on the right. The factors that both numbers have — one two and one three — go into the shared part in the middle.`,
          board: [
            {
              type: 'formula',
              latex: r`12 = 2 \cdot 2 \cdot 3 = 2^2 \cdot 3, \qquad 18 = 2 \cdot 3 \cdot 3 = 2 \cdot 3^2`,
            },
            { type: 'circle', center: [-1.8, -2], r: 3.2 },
            { type: 'circle', center: [1.8, -2], r: 3.2 },
            { type: 'point', at: [-5.5, 1.8], label: '12' },
            { type: 'point', at: [5.5, 1.8], label: '18' },
            { type: 'point', at: [-3.4, -2], label: '2' },
            { type: 'point', at: [0, -1], label: '2' },
            { type: 'point', at: [0, -3], label: '3' },
            { type: 'point', at: [3.4, -2], label: '3' },
          ],
        },
        {
          say: r`Now look at the rule. The product of the numbers in the shared part — two times three, six — is the GCD: it "fits" into both numbers. The product of all the numbers in the picture — two, two, three, three — is thirty-six, the LCM: it contains all the factors of both numbers. In the language of powers: for the GCD we take the common factors with the smallest power, and for the LCM all the factors with the largest power. And since each factor goes either into the GCD or into the LCM, the GCD times the LCM equals the product of the numbers themselves.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`GCD: common, smallest power`, color: GREEN },
            { type: 'formula', latex: r`\text{GCD} = 2^1 \cdot 3^1 = 6` },
            { type: 'write', text: r`LCM: all, largest power`, color: BLUE },
            { type: 'formula', latex: r`\text{LCM} = 2^2 \cdot 3^2 = 36` },
            {
              type: 'formula',
              latex: r`\text{GCD} \cdot \text{LCM} = a \cdot b: \quad 6 \cdot 36 = 12 \cdot 18 = 216`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. Twenty-four is two cubed times three, and one hundred eighty is two squared times three squared times five. Find their GCD using the rule: only the common factors, with the smallest power.`,
          board: [
            { type: 'formula', latex: r`24 = 2^3 \cdot 3, \qquad 180 = 2^2 \cdot 3^2 \cdot 5` },
          ],
          check: {
            question: r`What is $\text{GCD}(24, 180)$?`,
            choices: ['$12$', '$360$', '$4$', '$6$'],
            answerIndex: 0,
            explanation: r`The common factors are $2$ and $3$; the smallest powers are $2^2$ and $3^1$: $\ \text{GCD} = 4 \cdot 3 = 12$. ($360 = 2^3 \cdot 3^2 \cdot 5$ is the LCM.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[finding the GCD and LCM]
\begin{enumerate}
\item Factor each number into primes in a column: keep dividing by the smallest prime divisor.
\item Write the factorization using powers.
\item GCD: the common prime factors with the smallest power; LCM: all the prime factors with the largest power.
\item Check: $\text{GCD} \cdot \text{LCM} = a \cdot b$.
\end{enumerate}
\end{rule}
For example: $84 = 2^2 \cdot 3 \cdot 7$, $\ 90 = 2 \cdot 3^2 \cdot 5$; $\ \text{GCD} = 2 \cdot 3 = 6$, $\ \text{LCM} = 2^2 \cdot 3^2 \cdot 5 \cdot 7 = 1260$; check: $6 \cdot 1260 = 7560 = 84 \cdot 90$.

\textbf{Quick cases.} If $b$ is divisible by $a$: $\text{GCD}(a, b) = a$, $\ \text{LCM}(a, b) = b$ (for example, $\text{GCD}(6, 24) = 6$, $\text{LCM}(6, 24) = 24$). If $\text{GCD}(a, b) = 1$, the numbers are called \textbf{coprime}, and $\text{LCM}(a, b) = a \cdot b$.`,
      steps: [
        {
          say: r`Now the method. We factor a number in a column: draw a vertical line and write the smallest prime divisor on the right. Eighty-four divided by two is forty-two, by two again is twenty-one, by three is seven, by seven is one. So eighty-four is two squared times three times seven. And ninety: by two is forty-five, by three is fifteen, by three is five, by five is one.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-3, 4], to: [-3, -2.5] },
            { type: 'point', at: [-4.2, 3.5], label: '84' },
            { type: 'point', at: [-4.2, 2], label: '42' },
            { type: 'point', at: [-4.2, 0.5], label: '21' },
            { type: 'point', at: [-4.2, -1], label: '7' },
            { type: 'point', at: [-4.2, -2.5], label: '1' },
            { type: 'point', at: [-2, 3.5], label: '2' },
            { type: 'point', at: [-2, 2], label: '2' },
            { type: 'point', at: [-2, 0.5], label: '3' },
            { type: 'point', at: [-2, -1], label: '7' },
            { type: 'line', from: [4, 4], to: [4, -4] },
            { type: 'point', at: [2.8, 3.5], label: '90' },
            { type: 'point', at: [2.8, 2], label: '45' },
            { type: 'point', at: [2.8, 0.5], label: '15' },
            { type: 'point', at: [2.8, -1], label: '5' },
            { type: 'point', at: [2.8, -2.5], label: '1' },
            { type: 'point', at: [5, 3.5], label: '2' },
            { type: 'point', at: [5, 2], label: '3' },
            { type: 'point', at: [5, 0.5], label: '3' },
            { type: 'point', at: [5, -1], label: '5' },
            {
              type: 'write',
              text: r`$84 = 2^2 \cdot 3 \cdot 7$, $\quad 90 = 2 \cdot 3^2 \cdot 5$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Now the rule. The common factors are two and three, with the smallest power: the GCD is six. For the LCM we take all the factors with the largest power: two squared, three squared, five and seven — one thousand two hundred sixty. Let's check: six times one thousand two hundred sixty is seven thousand five hundred sixty, and eighty-four times ninety is the same. There are also two quick cases: if one number is divisible by the other, the GCD is the smaller one and the LCM is the larger one. If there are no common prime factors, the numbers are coprime: the GCD is one, and the LCM is the product.`,
          board: [
            { type: 'write', text: r`$\text{GCD} = 2 \cdot 3 = 6$`, color: GREEN },
            {
              type: 'write',
              text: r`$\text{LCM} = 2^2 \cdot 3^2 \cdot 5 \cdot 7 = 1260$`,
              color: GREEN,
            },
            { type: 'write', text: r`Check: $6 \cdot 1260 = 7560 = 84 \cdot 90$ ✓` },
            { type: 'write', text: r`$24 \,\vdots\, 6$: GCD $= 6$, LCM $= 24$`, color: BLUE },
            { type: 'write', text: r`Coprime: GCD $= 1$, LCM $= a \cdot b$`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now you. Eight is two cubed, nine is three squared. They have no common prime factors. What is their LCM?`,
          board: [{ type: 'write', text: r`$\text{LCM}(8, 9) = \ ?$`, color: RED }],
          check: {
            question: r`What is $\text{LCM}(8, 9)$?`,
            choices: ['$72$', '$1$', '$17$', '$36$'],
            answerIndex: 0,
            explanation: r`$8 = 2^3$ and $9 = 3^2$ are coprime, so $\text{LCM} = 8 \cdot 9 = 72$. ($1$ is their GCD; $36$ is not divisible by $8$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Find $\text{GCD}(48, 60)$ and $\text{LCM}(48, 60)$.
\end{example}
\begin{solution}
$48 = 2^4 \cdot 3$, $\ 60 = 2^2 \cdot 3 \cdot 5$. $\ \text{GCD} = 2^2 \cdot 3 = 12$, $\ \text{LCM} = 2^4 \cdot 3 \cdot 5 = 240$. Check: $12 \cdot 240 = 2880 = 48 \cdot 60$.
\end{solution}
\begin{example}
The gift bags from the start of the lesson: $24$ apples and $36$ pears.
\end{example}
\begin{solution}
The number of bags must divide both $24$ and $36$ and be as large as possible: $\text{GCD}(24, 36) = 12$ ($24 = 2^3 \cdot 3$, $36 = 2^2 \cdot 3^2$). Each bag gets $24 : 12 = 2$ apples and $36 : 12 = 3$ pears.
\end{solution}
\begin{example}
Buses leave every $12$ and every $18$ minutes; at $8{:}00$ they left together.
\end{example}
\begin{solution}
$\text{LCM}(12, 18) = 36$, so they will leave together again at $8{:}36$.
\end{solution}
\begin{example}
The students of a class can be split into groups of $4$, of $6$ or of $10$ — and each time nobody is left over. There are more than $50$ but fewer than $100$ students. How many students are in the class?
\end{example}
\begin{solution}
The number is divisible by $4$, $6$ and $10$, so it is a multiple of $\text{LCM}(4, 6, 10) = 2^2 \cdot 3 \cdot 5 = 60$: $60, 120, \dots$ Between $50$ and $100$ there is only $60$.
\end{solution}
\begin{example}[exam level]
$\text{GCD}(a, b) = 6$, $\ \text{LCM}(a, b) = 72$, $\ a = 18$. Find $b$.
\end{example}
\begin{solution}
$a \cdot b = \text{GCD} \cdot \text{LCM}$: $\ 18b = 6 \cdot 72 = 432$, $\ b = 24$. Check: $18 = 2 \cdot 3^2$, $24 = 2^3 \cdot 3$: GCD $= 6$, LCM $= 2^3 \cdot 3^2 = 72$.
\end{solution}`,
      steps: [
        {
          say: r`A ladder of examples. The first: forty-eight and sixty. Forty-eight is two to the fourth power times three, sixty is two squared times three times five. GCD: the common factors two and three with the smallest power — two squared times three, twelve. LCM: two to the fourth, three and five — two hundred forty. Let's write the check on the board too.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $48 = 2^4 \cdot 3$, $\ 60 = 2^2 \cdot 3 \cdot 5$`,
              color: BLUE,
            },
            { type: 'write', text: r`GCD $= 2^2 \cdot 3 = 12$` },
            { type: 'write', text: r`LCM $= 2^4 \cdot 3 \cdot 5 = 240$` },
            { type: 'write', text: r`$12 \cdot 240 = 2880 = 48 \cdot 60$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second: the gift bags from the start of the lesson. The number of bags must divide both twenty-four and thirty-six and be as large as possible — so it's the GCD. Twenty-four is two cubed times three, thirty-six is two squared times three squared. The GCD is two squared times three, twelve. Twelve gift bags, each with two apples and three pears.`,
          board: [
            { type: 'write', text: r`2) $24 = 2^3 \cdot 3$, $\ 36 = 2^2 \cdot 3^2$`, color: BLUE },
            { type: 'write', text: r`GCD $= 2^2 \cdot 3 = 12$ gift bags` },
            {
              type: 'write',
              text: r`Each: $24 : 12 = 2$ apples, $36 : 12 = 3$ pears`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third: the buses. Here the question is "when together again": the time must be divisible by both twelve and eighteen and be as small as possible. What do we need — the GCD or the LCM? Work it out and find the time.`,
          board: [
            {
              type: 'write',
              text: r`3) Every $12$ and every $18$ minutes, together at $8{:}00$`,
              color: BLUE,
            },
            { type: 'write', text: r`$12 = 2^2 \cdot 3$, $\ 18 = 2 \cdot 3^2$` },
          ],
          check: {
            question: r`At what time will the buses next leave together?`,
            choices: [r`$8{:}06$`, r`$8{:}30$`, r`$8{:}36$`, r`$11{:}36$`],
            answerIndex: 2,
            explanation: r`The time we need is $\text{LCM}(12, 18) = 2^2 \cdot 3^2 = 36$ minutes, so $8{:}36$. ($6$ is the GCD, and $216$ minutes $= 3$ h $36$ min is the product, not the least.)`,
          },
        },
        {
          say: r`The fourth, with three numbers. If the students are split into groups of four, of six or of ten, nobody is left over. So the number of students is a common multiple of four, six and ten. LCM: two squared, three, five — sixty. The multiples: sixty, one hundred twenty… Between fifty and one hundred there is only sixty. There are sixty students in the class — a very big class, but that's what the calculation says!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $4 = 2^2$, $\ 6 = 2 \cdot 3$, $\ 10 = 2 \cdot 5$`,
              color: BLUE,
            },
            { type: 'write', text: r`LCM $= 2^2 \cdot 3 \cdot 5 = 60$` },
            { type: 'write', text: r`Multiples: $60, 120, \dots$; $\ 50 < 60 < 100$` },
            { type: 'write', text: r`Answer: $60$ students`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. The GCD of two numbers is six, the LCM is seventy-two, and one of the numbers is eighteen. Find the other number. No need to guess and check — remember today's identity: the GCD times the LCM equals the product of the numbers.`,
          board: [
            {
              type: 'write',
              text: r`5) GCD $= 6$, LCM $= 72$, $\ a = 18$, $\ b = \ ?$`,
              color: BLUE,
            },
            { type: 'formula', latex: r`18 \cdot b = 6 \cdot 72` },
          ],
          check: {
            question: r`$\text{GCD}(18, b) = 6$, $\ \text{LCM}(18, b) = 72$. What is $b$?`,
            choices: ['$24$', '$12$', '$36$', '$4$'],
            answerIndex: 0,
            explanation: r`$b = \frac{6 \cdot 72}{18} = \frac{432}{18} = 24$. Check: $18 = 2 \cdot 3^2$, $24 = 2^3 \cdot 3$: GCD $= 6$, LCM $= 2^3 \cdot 3^2 = 72$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Mixing up the powers: "$\text{GCD}(12, 18) = 2^2 \cdot 3^2 = 36$" is \emph{wrong}: $12$ is not divisible by $36$, so it is not a divisor but a multiple! A rule for checking: the GCD is not larger than the smaller number, and the LCM is not smaller than the larger number.
\end{remark}
\begin{remark}[mistake 2]
Always taking the LCM to be the product: "$\text{LCM}(12, 18) = 216$" is \emph{wrong}. $216$ is a common multiple, but not the least one: $36$ is smaller. $\text{LCM} = a \cdot b$ only for coprime numbers.
\end{remark}
\begin{remark}[mistake 3]
Confusing the GCD and the LCM in a word problem. Remember: "split into equal parts", "the largest number of identical sets" — GCD; "happens at the same time", "the least number divisible by both" — LCM.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is mixing up the powers: taking the largest ones for the GCD. The GCD of twelve and eighteen is not thirty-six: twelve is not divisible by thirty-six — on the contrary, thirty-six itself is divisible by twelve. A simple check: the GCD is not larger than the smaller number, and the LCM is not smaller than the larger one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`GCD$(12, 18) = 2^2 \cdot 3^2 = 36$ ✗`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`Correct: GCD $= 2 \cdot 3 = 6$`, color: GREEN },
            {
              type: 'write',
              text: r`GCD $\le$ the smaller number, LCM $\ge$ the larger`,
              color: BLUE,
            },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`The second mistake is always taking the LCM to be the product. Twelve times eighteen is two hundred sixteen — that is also a common multiple, but not the least one: thirty-six is smaller. The product equals the LCM only for coprime numbers. The third mistake is confusing what the problem needs. "Equal parts", "the largest number of identical sets" — GCD; "when together again", "the least number divisible by both" — LCM.`,
          board: [
            { type: 'write', text: r`LCM$(12, 18) = 12 \cdot 18 = 216$ ✗`, color: RED },
            { type: 'write', text: r`$a \cdot b$ — only for coprime numbers`, color: GREEN },
            { type: 'write', text: '"Equal parts" → GCD', color: BLUE },
            { type: 'write', text: '"When together again" → LCM', color: BLUE },
          ],
        },
        {
          say: r`Let's check. Two ribbons, thirty and forty-five centimeters long, need to be cut into pieces of equal length, with nothing left over and the pieces as long as possible. How many centimeters long is one piece?`,
          board: [
            {
              type: 'write',
              text: r`Ribbons of $30$ cm and $45$ cm → the longest equal piece?`,
              color: RED,
            },
          ],
          check: {
            question: r`Ribbons of $30$ cm and $45$ cm were cut into equal pieces of the greatest possible length. The length of one piece:`,
            choices: [r`$15$ cm`, r`$90$ cm`, r`$5$ cm`, r`$1350$ cm`],
            answerIndex: 0,
            explanation: r`The length of a piece must divide both $30$ and $45$ and be as large as possible: $\text{GCD}(30, 45) = 3 \cdot 5 = 15$ cm. ($90$ is the LCM, and $5$ is a common divisor, but not the greatest.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item The GCD is the greatest number that divides both numbers; the LCM is the least natural number that is divisible by both.
\item Using prime factors: the GCD takes the common ones with the smallest power, the LCM takes all of them with the largest power.
\item $\text{GCD}(a, b) \cdot \text{LCM}(a, b) = a \cdot b$.
\item Coprime numbers: GCD $= 1$, LCM $= a \cdot b$.
\item In word problems: equal parts — GCD, happening at the same time — LCM.
\end{itemize}
\textbf{Next topics:} simplifying fractions (divide the numerator and the denominator by the GCD) and bringing fractions to a common denominator (the least common denominator is the LCM of the denominators).`,
      steps: [
        {
          say: r`Let's sum up. The GCD is the greatest common divisor, the LCM is the least common multiple. We find both using prime factors: for the GCD, the common ones with the smallest power; for the LCM, all of them with the largest power. The GCD times the LCM equals the product of the numbers — a good check.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`GCD: common, smallest power` },
            { type: 'write', text: r`LCM: all, largest power` },
            {
              type: 'formula',
              latex: r`\text{GCD}(a, b) \cdot \text{LCM}(a, b) = a \cdot b`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`You'll need this very soon with fractions: to simplify a fraction we divide the numerator and the denominator by the GCD, and when we add fractions, the common denominator is the LCM of the denominators. In a word problem, first ask yourself: does it need equal parts or a meeting time? Good luck!`,
          board: [
            { type: 'write', text: r`Simplifying a fraction → GCD` },
            { type: 'write', text: r`Common denominator → LCM` },
            { type: 'write', text: 'Equal parts — GCD, meeting — LCM', color: GREEN },
          ],
        },
      ],
    },
  ],
};
