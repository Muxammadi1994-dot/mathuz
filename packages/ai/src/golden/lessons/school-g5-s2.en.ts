import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 5. Divisibility: divisibility rules, prime numbers, GCF and LCM — golden lesson model. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s2',
  locale: 'en',
  grade: 5,
  plan: {
    title: 'Divisibility: rules, prime numbers, GCF and LCM',
    objectives: [
      'Can find the factors and multiples of a number',
      'Can apply the divisibility rules for 2, 3, 4, 5, 6, 9 and 10',
      'Can tell prime and composite numbers apart and write a number as a product of prime factors',
      'Can find the GCF and LCM of two numbers using prime factorisation',
      'Can solve equal-sharing and "happening together again" problems with the GCF and LCM',
    ],
    prerequisites: [
      'Multiplying and dividing whole numbers',
      'Division with remainder',
      'Powers of a number',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: factors and multiples',
        goal: 'Refresh the ideas of factor and multiple',
        keyPoints: [
          'If a divides by b with no remainder, b is a factor of a and a is a multiple of b',
          'Factors of 12: 1, 2, 3, 4, 6, 12',
          'There are infinitely many multiples: 3, 6, 9, 12, ...',
        ],
        exampleIdeas: ['Factors of 12', 'Multiples of 3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Two real-life questions',
        goal: 'Pose an equal-sharing question and a "together again" question',
        keyPoints: [
          'Identical gift bags from 24 apples and 36 pears',
          'Buses every 12 and 18 minutes',
        ],
        exampleIdeas: ['At most how many gift bags?', 'When do they leave together again?'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Knowing without dividing',
        goal: 'Discover the divisibility rules for 2, 5, 10 and 3, 9 through examples',
        keyPoints: [
          'The last digit decides divisibility by 2, 5, 10',
          'For 3 and 9: the digit sum',
        ],
        exampleIdeas: ['1230, 785, 346', '1236: 1+2+3+6 = 12'],
      },
      {
        id: 'rules',
        kind: 'define',
        title: 'Divisibility rules',
        goal: 'Collect all the rules in one table',
        keyPoints: [
          '2, 5, 10 — the last digit',
          '4 — the last two digits',
          '3, 9 — the digit sum',
          '6 — by both 2 and 3',
        ],
        exampleIdeas: ['534 ÷ 6 = 89'],
      },
      {
        id: 'primes',
        kind: 'define',
        title: 'Prime and composite numbers',
        goal: 'Definition of a prime number and prime factorisation',
        keyPoints: [
          'A prime number divides only by 1 and itself',
          '1 is neither prime nor composite; 2 is the only even prime',
          'The Sieve of Eratosthenes',
          '360 = 2³·3²·5 — the factorisation is unique',
        ],
        exampleIdeas: ['Primes up to 30', 'Dividing 360 step by step'],
      },
      {
        id: 'gcd-lcm',
        kind: 'method',
        title: 'GCF and LCM',
        goal: 'Find the GCF and LCM using prime factors',
        keyPoints: [
          'GCF: common prime factors, lowest power',
          'LCM: all prime factors, highest power',
          'GCF · LCM = a · b',
          'If GCF = 1, the numbers are coprime',
        ],
        exampleIdeas: ['GCF(12, 18) = 6, LCM(12, 18) = 36'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to olympiad',
        goal: 'A staircase: rules → factorisation → GCF problem → LCM problem → missing digit',
        keyPoints: [
          'Which numbers divide 4572',
          'Factorising 84',
          'The gift bag problem',
          'The bus problem',
          'A digit in place of a star',
        ],
        exampleIdeas: [
          '4572',
          '84 = 2²·3·7',
          'GCF(24, 36) = 12',
          'LCM(12, 18) = 36',
          '3*6 ÷ 9 → 306, 396',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Judging divisibility by 3 from the last digit',
          'Thinking 51 and 91 are prime, counting 1 as prime',
          'Mixing up the GCF and LCM',
        ],
        exampleIdeas: ['13 does not divide by 3', '91 = 7·13', 'GCF(12, 18) ≠ 36'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main rules together and link them to the next topics',
        keyPoints: [
          'Divisibility by 2, 5, 10 is shown by the last digit, by 3 and 9 by the digit sum, and by 6 by divisibility by both 2 and 3.',
          'A prime number has exactly two factors; every composite number can be written as a product of primes in exactly one way.',
          'For the GCF we take the common prime factors with the lowest power; for the LCM we take all prime factors with the highest power.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
If a number $a$ divides by $b$ with no remainder, then $b$ is called a \textbf{factor} (divisor) of $a$, and $a$ is called a \textbf{multiple} of $b$.
\end{definition}
\begin{example}
The factors of $12$ are $1, 2, 3, 4, 6, 12$ — they come in pairs: $1 \cdot 12$, $2 \cdot 6$, $3 \cdot 4$.

The multiples of $3$ are $3, 6, 9, 12, 15, \dots$ — there are infinitely many of them.
\end{example}
\begin{remark}
Every number divides by $1$ and by itself. A number has finitely many factors but infinitely many multiples.
\end{remark}`,
      steps: [
        {
          say: r`Hello! Today we meet a secret property of numbers — divisibility. First, let's remember: which numbers divide twelve with no remainder? Look, they come in pairs: one and twelve, two and six, three and four.`,
          board: [
            { type: 'write', text: 'Factors of 12', color: BLUE },
            { type: 'write', text: r`$12 = 1 \cdot 12 = 2 \cdot 6 = 3 \cdot 4$` },
            { type: 'write', text: '$1, 2, 3, 4, 6, 12$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now the other way round — multiples. The multiples of three are three, six, nine, twelve and so on; they never end. Twelve is a multiple of three, and three is a factor of twelve.`,
          board: [
            { type: 'write', text: r`Multiples of 3: $3, 6, 9, 12, 15, \dots$`, color: BLUE },
            { type: 'write', text: '$12$ is a multiple of $3$, $3$ is a factor of $12$' },
          ],
        },
        {
          say: r`Let's check. How many factors does eighteen have? Find the pairs: start with one and eighteen.`,
          board: [{ type: 'write', text: 'How many factors does 18 have?', color: RED }],
          check: {
            question: r`How many factors does $18$ have?`,
            choices: ['$6$', '$4$', '$3$', '$18$'],
            answerIndex: 0,
            explanation: r`$18 = 1 \cdot 18 = 2 \cdot 9 = 3 \cdot 6$, so the factors are $1, 2, 3, 6, 9, 18$ — six of them.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[gift bags]
There are $24$ apples and $36$ pears. We want to make identical gift bags: every bag has the same number of apples and the same number of pears, and nothing is left over. What is the greatest number of gift bags we can make?
\end{example}
\begin{example}[buses]
One bus leaves the stop every $12$ minutes, another every $18$ minutes. At $8{:}00$ they left together. When will they next leave together?
\end{example}
In the first question we need the greatest number that \emph{divides} both numbers; in the second, the smallest number that \emph{is divisible by} both.`,
      steps: [
        {
          say: r`Now two real-life questions. We make identical gift bags from twenty-four apples and thirty-six pears, with nothing left over. What is the greatest number of bags? The number of bags must divide both numbers.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $24$ apples, $36$ pears — how many bags?', color: BLUE },
            { type: 'circle', center: [-5, -2], r: 1 },
            { type: 'circle', center: [-2.5, -2], r: 1 },
            { type: 'circle', center: [2.5, -2], r: 1 },
            { type: 'circle', center: [5, -2], r: 1 },
          ],
        },
        {
          say: r`Second question: one bus leaves every twelve minutes, the other every eighteen minutes. They left together at eight o'clock. When will they leave together again? Today the GCF and the LCM will answer these questions.`,
          board: [
            { type: 'write', text: '2) Buses: every $12$ and every $18$ minutes', color: BLUE },
            { type: 'write', text: 'Together at $8{:}00$. When again?' },
            { type: 'write', text: 'Answer: the GCF and the LCM', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`You can tell whether a big number divides by certain numbers without actually dividing.

\textbf{The last digit.} Multiples of $10$ end in $0$: $1230$. Multiples of $5$ end in $0$ or $5$: $785$. Multiples of $2$ (even numbers) end in $0, 2, 4, 6, 8$: $346$. The reason: any number $= (\text{tens}) \cdot 10 + \text{last digit}$, and $10$ divides by both $2$ and $5$.

\textbf{The digit sum.} $1236$: $1 + 2 + 3 + 6 = 12$, and $12$ divides by $3$, so $1236$ divides by $3$ too: $1236 \div 3 = 412$. The reason: $10 = 9 + 1$, $100 = 99 + 1$, $1000 = 999 + 1$, so a number and its digit sum leave the same remainder when divided by $3$ (and by $9$).`,
      steps: [
        {
          say: r`Let's find the pattern ourselves. One thousand two hundred thirty, seven hundred eighty-five, three hundred forty-six. Which of them divide by ten, by five, by two? Look, it's enough to look at the last digit!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Look at the last digit', color: BLUE },
            { type: 'write', text: '$1230$: $0$ → by $10$, by $5$, by $2$' },
            { type: 'write', text: '$785$: $5$ → by $5$' },
            { type: 'write', text: '$346$: $6$ is even → by $2$' },
          ],
        },
        {
          say: r`For dividing by three, the last digit doesn't help. Let's add the digits of one thousand two hundred thirty-six: one, two, three, six — twelve. Twelve divides by three, so the number does too! Let's check: we get four hundred twelve.`,
          board: [
            { type: 'write', text: 'The digit sum', color: BLUE },
            { type: 'write', text: '$1236$: $1 + 2 + 3 + 6 = 12$' },
            { type: 'write', text: r`$12$ divides by $3$ → $1236 \div 3 = 412$`, color: GREEN },
            { type: 'write', text: r`Why: $10 = 9 + 1$, $100 = 99 + 1$` },
          ],
        },
        {
          say: r`It works the same way for nine: if the digit sum divides by nine, the number divides by nine. Which number divides by nine? Add up the digits of each one.`,
          board: [{ type: 'write', text: 'Divisible by $9$?', color: RED }],
          check: {
            question: r`Which number is divisible by $9$?`,
            choices: [r`$7281$`, r`$7282$`, r`$1236$`, r`$5550$`],
            answerIndex: 0,
            explanation: r`$7 + 2 + 8 + 1 = 18$, and $18$ divides by $9$: $7281 = 9 \cdot 809$. The other digit sums are $19$, $12$ and $15$.`,
          },
        },
      ],
    },
    /* 4. rules */
    {
      materialLatex: r`\begin{rule}[divisibility rules]
\begin{itemize}
\item By $2$: the last digit is even ($0, 2, 4, 6, 8$).
\item By $5$: the last digit is $0$ or $5$.
\item By $10$: the last digit is $0$.
\item By $4$: the number formed by the last two digits divides by $4$.
\item By $3$: the digit sum divides by $3$.
\item By $9$: the digit sum divides by $9$.
\item By $6$: the number divides by both $2$ and $3$.
\end{itemize}
\end{rule}
\begin{example}
$534$: the last digit $4$ is even; $5 + 3 + 4 = 12$ divides by $3$. So $534$ divides by $6$: $534 \div 6 = 89$.
\end{example}`,
      steps: [
        {
          say: r`Now let's collect all the rules in one list. Two, five, ten — the last digit. Four — the last two digits. Three and nine — the digit sum. And six has two conditions: the number must be even and divisible by three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Divisibility rules', color: BLUE },
            { type: 'write', text: '$2, 5, 10$: the last digit' },
            { type: 'write', text: r`$4$: last two digits ($7\underline{32}$: $32 \div 4 = 8$)` },
            { type: 'write', text: '$3, 9$: the digit sum' },
            { type: 'write', text: '$6$: by both $2$ and $3$' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's try the rule for six. Five hundred thirty-four: the last digit is four — even. The digit sum is twelve — divisible by three. Both conditions hold, so it divides by six. Now find for yourself which number divides by six!`,
          board: [
            { type: 'write', text: '$534$: even ✓, $5 + 3 + 4 = 12$ ✓', color: GREEN },
            { type: 'write', text: r`$534 \div 6 = 89$`, color: GREEN },
          ],
          check: {
            question: r`Which number is divisible by $6$?`,
            choices: [r`$738$`, r`$735$`, r`$538$`, r`$922$`],
            answerIndex: 0,
            explanation: r`$738$ is even and $7 + 3 + 8 = 18$ divides by $3$, so it divides by $6$: $738 = 6 \cdot 123$. $735$ is odd, while $538$ and $922$ do not divide by $3$.`,
          },
        },
      ],
    },
    /* 5. primes */
    {
      materialLatex: r`\begin{definition}
A whole number with exactly two factors — $1$ and itself — is called a \textbf{prime number}. A number with more than two factors is called a \textbf{composite number}.
\end{definition}
\begin{remark}
The number $1$ is neither prime nor composite (it has only one factor). $2$ is the only even prime number.
\end{remark}
\textbf{The Sieve of Eratosthenes.} Write the numbers from $2$ to $30$. Keep $2$ and cross out its other multiples; then keep $3$ and cross out its multiples; then the multiples of $5$. The numbers that are not crossed out are prime:
\[ 2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29. \]
\begin{theorem}
Every composite number can be written as a product of prime factors in exactly one way.
\end{theorem}
\begin{example}
Divide $360$ step by step by its smallest prime factors: $360 \div 2 = 180$, $180 \div 2 = 90$, $90 \div 2 = 45$, $45 \div 3 = 15$, $15 \div 3 = 5$, $5 \div 5 = 1$. So $360 = 2^3 \cdot 3^2 \cdot 5$.
\end{example}`,
      steps: [
        {
          say: r`Now let's meet the "building blocks" of numbers. Some numbers divide only by one and themselves — these are prime numbers: two, three, five, seven. Numbers with more factors are composite; for example, twelve has six factors.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Prime: divides only by $1$ and itself', color: BLUE },
            { type: 'box', color: RED },
            { type: 'write', text: '$7$: $1, 7$ — prime' },
            { type: 'write', text: '$12$: $1, 2, 3, 4, 6, 12$ — composite' },
            { type: 'write', text: '$1$ — neither prime nor composite!', color: RED },
          ],
        },
        {
          say: r`How do we find prime numbers? The method of the ancient scholar Eratosthenes: write out the numbers and cross out the multiples of two, three and five. What is left is prime. There are ten primes up to thirty. Notice that two is the only even prime.`,
          board: [
            { type: 'write', text: 'Sieve of Eratosthenes (up to $30$)', color: BLUE },
            { type: 'write', text: '$2, 3, 5, 7, 11, 13, 17, 19, 23, 29$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Every composite number can be written as a product of primes. Take three hundred sixty: divide by two, by two again, and by two again — forty-five. Then by three, and by three — five. Five is prime, done!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$360 \div 2 = 180$` },
            { type: 'write', text: r`$180 \div 2 = 90$` },
            { type: 'write', text: r`$90 \div 2 = 45$` },
            { type: 'write', text: r`$45 \div 3 = 15$` },
            { type: 'write', text: r`$15 \div 3 = 5$, $\ 5 \div 5 = 1$` },
            { type: 'formula', latex: r`360 = 2^3 \cdot 3^2 \cdot 5` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. Which of these numbers is prime? Try dividing each one by the small primes — two, three, five and seven.`,
          board: [{ type: 'write', text: 'Which one is prime?', color: RED }],
          check: {
            question: 'Which number is prime?',
            choices: [r`$97$`, r`$87$`, r`$57$`, r`$49$`],
            answerIndex: 0,
            explanation: r`$97$ does not divide by any of $2, 3, 5, 7$ (and $10 \cdot 10 > 97$, so that is enough). $87 = 3 \cdot 29$, $57 = 3 \cdot 19$, $49 = 7 \cdot 7$.`,
          },
        },
      ],
    },
    /* 6. gcd-lcm */
    {
      materialLatex: r`\begin{definition}
The \textbf{greatest common factor} (GCF) of two numbers is the largest number that divides both of them. The \textbf{lowest common multiple} (LCM) is the smallest whole number that is divisible by both.
\end{definition}
\begin{rule}
\begin{enumerate}
\item Write the numbers as products of prime factors.
\item GCF: multiply the \textbf{common} prime factors, each with its \textbf{lowest} power.
\item LCM: multiply \textbf{all} the prime factors, each with its \textbf{highest} power.
\end{enumerate}
\end{rule}
\begin{example}
$12 = 2^2 \cdot 3$, $18 = 2 \cdot 3^2$. $\text{GCF}(12, 18) = 2 \cdot 3 = 6$, $\text{LCM}(12, 18) = 2^2 \cdot 3^2 = 36$.
\end{example}
\begin{property}
$\text{GCF}(a, b) \cdot \text{LCM}(a, b) = a \cdot b$. For example, $6 \cdot 36 = 216 = 12 \cdot 18$. If the GCF $= 1$, the numbers are called \textbf{coprime}: for example, $8$ and $15$.
\end{property}`,
      steps: [
        {
          say: r`Now the main method. GCF means greatest common factor, LCM means lowest common multiple. Let's write twelve and eighteen as products of primes: twelve is two squared times three, eighteen is two times three squared.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'GCF and LCM', color: BLUE },
            { type: 'write', text: r`$12 = 2^2 \cdot 3$` },
            { type: 'write', text: r`$18 = 2 \cdot 3^2$` },
          ],
        },
        {
          say: r`For the GCF we take only the common factors, with the lowest power: two and three — six. For the LCM we take all of them, with the highest power: two squared times three squared — thirty-six. A neat check: six times thirty-six equals twelve times eighteen!`,
          board: [
            { type: 'write', text: r`GCF: common factors, lowest power` },
            { type: 'formula', latex: r`\text{GCF}(12, 18) = 2 \cdot 3 = 6` },
            { type: 'write', text: r`LCM: all factors, highest power` },
            { type: 'formula', latex: r`\text{LCM}(12, 18) = 2^2 \cdot 3^2 = 36` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Check: $6 \cdot 36 = 216 = 12 \cdot 18$`, color: GREEN },
          ],
        },
        {
          say: r`Now it's your turn. Find the GCF and LCM of eighteen and thirty. Factorise first: thirty is two times three times five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$18 = 2 \cdot 3^2$, $\ 30 = 2 \cdot 3 \cdot 5$`, color: RED },
          ],
          check: {
            question: r`Find $\text{GCF}(18, 30)$ and $\text{LCM}(18, 30)$.`,
            choices: [r`$6$ and $90$`, r`$3$ and $540$`, r`$6$ and $540$`, r`$2$ and $90$`],
            answerIndex: 0,
            explanation: r`GCF $= 2 \cdot 3 = 6$; LCM $= 2 \cdot 3^2 \cdot 5 = 90$. Check: $6 \cdot 90 = 540 = 18 \cdot 30$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Which of the numbers $2, 3, 4, 5, 6, 9$ divide $4572$?
\end{example}
\begin{solution}
The last digit $2$ is even: it divides by $2$ but not by $5$. $72 \div 4 = 18$, so it divides by $4$. $4 + 5 + 7 + 2 = 18$, so it divides by both $3$ and $9$. It is even and divides by $3$, so it divides by $6$ as well.
\end{solution}
\begin{example}
Write $84$ as a product of prime factors.
\end{example}
\begin{solution}
$84 \div 2 = 42$, $42 \div 2 = 21$, $21 \div 3 = 7$. $84 = 2^2 \cdot 3 \cdot 7$.
\end{solution}
\begin{example}[gift bags]
What is the greatest number of identical gift bags that can be made from $24$ apples and $36$ pears?
\end{example}
\begin{solution}
The number of bags must divide both $24$ and $36$ and be as large as possible: $24 = 2^3 \cdot 3$, $36 = 2^2 \cdot 3^2$, $\text{GCF} = 2^2 \cdot 3 = 12$. That is $12$ bags, each with $2$ apples and $3$ pears.
\end{solution}
\begin{example}[buses]
Buses leave every $12$ and every $18$ minutes; they left together at $8{:}00$. When will they next leave together?
\end{example}
\begin{solution}
The time we need is the smallest number divisible by both $12$ and $18$: $\text{LCM}(12, 18) = 36$. Answer: at $8{:}36$.
\end{solution}
\begin{example}[olympiad]
Which digit can replace the star in $3 \ast 6$ so that the number is divisible by $9$?
\end{example}
\begin{solution}
The digit sum $3 + x + 6 = 9 + x$ must divide by $9$. Since $x$ is a digit ($0 \le x \le 9$), $x = 0$ or $x = 9$: $306$ and $396$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. The first: four thousand five hundred seventy-two. The last digit is two — even, and it doesn't divide by five. The last two digits, seventy-two, divide by four. The digit sum is eighteen — divisible by three and by nine. So it divides by six as well!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $4572$', color: BLUE },
            { type: 'write', text: '$2$ is even: by $2$ ✓, by $5$ ✗' },
            { type: 'write', text: r`$72 \div 4 = 18$: by $4$ ✓` },
            { type: 'write', text: '$4 + 5 + 7 + 2 = 18$: by $3$ ✓, by $9$ ✓' },
            { type: 'write', text: 'by $2$ and $3$ → by $6$ ✓', color: GREEN },
          ],
        },
        {
          say: r`The second: let's factorise eighty-four. Divide by two — forty-two, by two again — twenty-one, by three — seven. Seven is prime. So eighty-four is two squared times three times seven.`,
          board: [
            {
              type: 'write',
              text: r`2) $84 \div 2 = 42$, $42 \div 2 = 21$, $21 \div 3 = 7$`,
              color: BLUE,
            },
            { type: 'write', text: r`$84 = 2^2 \cdot 3 \cdot 7$`, color: GREEN },
          ],
        },
        {
          say: r`The third is the gift bag problem. The number of bags must divide both numbers and be as large as possible — that's the GCF! Twenty-four is two cubed times three, thirty-six is two squared times three squared. The GCF is twelve. How many apples and pears go in each bag?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) Gift bags: we need the GCF', color: BLUE },
            { type: 'write', text: r`$24 = 2^3 \cdot 3$, $\ 36 = 2^2 \cdot 3^2$` },
            { type: 'write', text: r`$\text{GCF} = 2^2 \cdot 3 = 12$ bags`, color: GREEN },
          ],
          check: {
            question: r`How many apples and how many pears are in each of the $12$ bags?`,
            choices: [
              r`$2$ apples, $3$ pears`,
              r`$3$ apples, $2$ pears`,
              r`$12$ apples, $12$ pears`,
            ],
            answerIndex: 0,
            explanation: r`$24 \div 12 = 2$ apples and $36 \div 12 = 3$ pears.`,
          },
        },
        {
          say: r`The fourth is the buses. The time we need must divide by both twelve and eighteen and be as small as possible — that's the LCM, thirty-six minutes. So they leave together again at eight thirty-six.`,
          board: [
            { type: 'write', text: '4) Buses: we need the LCM', color: BLUE },
            { type: 'write', text: r`$\text{LCM}(12, 18) = 36$ minutes` },
            { type: 'write', text: 'Answer: at $8{:}36$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an olympiad problem. Three, star, six — which digit can replace the star so the number divides by nine? The digit sum is nine plus x, and it must divide by nine. So x is zero or nine: three hundred six and three hundred ninety-six.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $3\ast 6$ must be divisible by $9$`, color: BLUE },
            { type: 'write', text: '$3 + x + 6 = 9 + x$' },
            { type: 'write', text: '$x = 0$ or $x = 9$: $306$, $396$', color: GREEN },
          ],
          check: {
            question: r`Which digit can replace the star in $5\ast 2$ so that the number is divisible by $9$?`,
            choices: ['$2$', '$0$', '$7$', '$9$'],
            answerIndex: 0,
            explanation: r`$5 + x + 2 = 7 + x$ must divide by $9$, so $x = 2$: $522 = 9 \cdot 58$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Judging divisibility by $3$ from the last digit. $13$ ends in $3$ but does not divide by $3$; $27$ ends in $7$ but does divide by $3$. For $3$ and $9$ only the \textbf{digit sum} decides.
\end{remark}
\begin{remark}[Mistake 2]
Calling numbers that "look prime" prime without checking: $51 = 3 \cdot 17$, $91 = 7 \cdot 13$ are composite. Counting $1$ as prime is also a mistake.
\end{remark}
\begin{remark}[Mistake 3]
Mixing up the GCF and LCM. The GCF is never larger than the smaller number, and the LCM is never smaller than the larger number. Writing $\text{GCF}(12, 18) = 36$ is wrong.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: judging divisibility by three from the last digit. Thirteen ends in three, but it doesn't divide by three! And twenty-seven ends in seven, but it does. Only the digit sum decides.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$13$ ends in $3$ → divisible by $3$ ✗', color: RED },
            { type: 'write', text: '$1 + 3 = 4$ → not divisible ✓', color: GREEN },
            { type: 'write', text: '$2 + 7 = 9$ → $27$ is divisible ✓', color: GREEN },
          ],
        },
        {
          say: r`The second mistake: thinking fifty-one or ninety-one is prime. They look prime, but fifty-one is three times seventeen, and ninety-one is seven times thirteen. And remember: one is not a prime number!`,
          board: [
            { type: 'write', text: '$51$, $91$ are prime ✗', color: RED },
            { type: 'write', text: r`$51 = 3 \cdot 17$, $\ 91 = 7 \cdot 13$`, color: GREEN },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake: mixing up the GCF and LCM. A simple check: the GCF can't be bigger than the smaller number, and the LCM can't be smaller than the larger number. Which statement is true?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\text{GCF}(12, 18) = 36$ ✗`, color: RED },
            { type: 'write', text: r`GCF $\le$ smaller number, LCM $\ge$ larger number` },
          ],
          check: {
            question: 'Which statement is true?',
            choices: [
              r`$91 = 7 \cdot 13$ is a composite number`,
              r`$1$ is a prime number`,
              r`$\text{GCF}(8, 12) = 24$`,
            ],
            answerIndex: 0,
            explanation: r`$91$ has factors $7$ and $13$, so it is composite. $1$ is not prime, and $\text{GCF}(8, 12) = 4$, while $24$ is the LCM.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item By $2, 5, 10$ — the last digit; by $4$ — the last two digits; by $3, 9$ — the digit sum; by $6$ — by both $2$ and $3$.
\item A prime number divides only by $1$ and itself; $1$ is not prime, and $2$ is the only even prime.
\item Every composite number has exactly one prime factorisation: $360 = 2^3 \cdot 3^2 \cdot 5$.
\item GCF — common factors, lowest power; LCM — all factors, highest power.
\item Equal sharing — GCF; happening together again — LCM.
\end{itemize}
\textbf{Coming next:} simplifying fractions (GCF) and finding a common denominator (LCM).`,
      steps: [
        {
          say: r`Let's sum up. Divisibility rules help us check a number without dividing. Prime numbers are the building blocks of all other numbers: every composite number is built from them in exactly one way.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: '$2, 5, 10$: last digit · $3, 9$: digit sum' },
            { type: 'write', text: r`$360 = 2^3 \cdot 3^2 \cdot 5$` },
          ],
        },
        {
          say: r`For the GCF we take the common factors with the lowest power, for the LCM all of them with the highest power. In the next lessons they will be very useful for simplifying and adding fractions. Well done!`,
          board: [
            { type: 'write', text: 'GCF: common factors, lowest power' },
            { type: 'write', text: 'LCM: all factors, highest power' },
            { type: 'box', color: RED },
            { type: 'write', text: 'Next: fractions', color: GREEN },
          ],
        },
      ],
    },
  ],
};
