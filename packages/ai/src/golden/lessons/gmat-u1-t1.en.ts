import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];

/** A factor-tree branch: a line from a parent node to a child node with the child's label. */
const branch = (from: P, to: P, label: string) => [
  { type: 'line' as const, from, to },
  { type: 'point' as const, at: to, label },
];

/** GMAT Focus Quantitative Reasoning. Arithmetic: number properties, fractions and percents — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'gmat-u1-t1',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Arithmetic for GMAT Focus Quant',
    objectives: [
      'Use prime factorization to test divisibility, count divisors and handle "must divide" questions',
      'Find the GCD and LCM from prime factors and reason about remainders with $n = qd + r$',
      'Compute with fractions and decimals quickly without a calculator, and recognise terminating decimals',
      'Treat percents as multipliers, including successive percent changes and markups/discounts',
      'Avoid GMAT arithmetic traps: adding successive percents, the wrong base for percent change, "must" versus "could"',
    ],
    prerequisites: [
      'Multiplication tables and long division',
      'Fractions and decimals',
      'Exponents with whole-number powers',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'The GMAT Focus Quant section',
        goal: 'Know the format of the section and why arithmetic is its backbone',
        keyPoints: [
          '21 Problem Solving questions in 45 minutes, about 2 minutes each',
          'No calculator, five answer choices, no geometry in the Focus Edition',
          'Arithmetic: number properties, fractions, percents',
        ],
        exampleIdeas: [r`$45 \div 21 \approx 2.1$ minutes per question`],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Factor first, compute never',
        goal: 'See how structure beats brute-force calculation without a calculator',
        keyPoints: ['Factor out the common power before computing'],
        exampleIdeas: [r`Greatest prime factor of $2^{10} - 2^8 = 2^8 \cdot 3$ is $3$`],
      },
      {
        id: 'primes',
        kind: 'define',
        title: 'Primes, divisibility and counting divisors',
        goal: 'Use divisibility rules and prime factorization; count divisors with exponents',
        keyPoints: [
          'Divisibility rules for 2, 3, 4, 5, 6, 8, 9, 10',
          'Every integer $n > 1$ is a unique product of primes',
          r`$n = p^a q^b r^c$ has $(a + 1)(b + 1)(c + 1)$ positive divisors`,
        ],
        exampleIdeas: [r`$360 = 2^3 \cdot 3^2 \cdot 5$: $24$ divisors`, r`$72$: $12$ divisors`],
      },
      {
        id: 'gcd-lcm',
        kind: 'method',
        title: 'GCD, LCM and remainders',
        goal: 'Find GCD and LCM from prime factors and work with remainders',
        keyPoints: [
          'GCD: common primes with the smaller exponents; LCM: all primes with the larger exponents',
          r`$\gcd(a, b) \cdot \text{lcm}(a, b) = ab$`,
          r`$n = qd + r$ with $0 \le r < d$`,
        ],
        exampleIdeas: [
          r`$\gcd(84, 120) = 12$, $\text{lcm}(84, 120) = 840$`,
          r`$n$ leaves remainder $4$ on division by $6$: $2n$ leaves remainder $2$`,
        ],
      },
      {
        id: 'fractions',
        kind: 'method',
        title: 'Fractions and decimals without a calculator',
        goal: 'Simplify complex fractions and recognise terminating decimals',
        keyPoints: [
          'Know the benchmark decimals: eighths, fifths, quarters',
          'Complex fraction: simplify top and bottom, then divide',
          'A reduced fraction terminates exactly when its denominator has only the primes 2 and 5',
        ],
        exampleIdeas: [
          r`$\dfrac{\frac{1}{2} + \frac{1}{3}}{\frac{1}{4} - \frac{1}{6}} = 10$`,
          r`$\frac{7}{40}$ terminates, $\frac{5}{24}$ does not`,
        ],
      },
      {
        id: 'percents',
        kind: 'method',
        title: 'Percents as multipliers',
        goal: 'Turn every percent change into a multiplier and chain them',
        keyPoints: [
          r`Increase by $p\%$: multiply by $1 + \frac{p}{100}$; decrease: by $1 - \frac{p}{100}$`,
          'Successive changes multiply',
          'Percent change = change divided by the ORIGINAL value',
        ],
        exampleIdeas: [r`$+20\%$ then $-20\%$: $1.2 \cdot 0.8 = 0.96$, a $4\%$ loss`],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked GMAT problems: basic to hardest',
        goal: 'A ladder: LCM → "must divide" → markup and discount → units digit cycles',
        keyPoints: [
          'LCM of a list',
          'Square divisible by 72',
          'Markup then discount',
          'Units digit',
        ],
        exampleIdeas: [
          r`Smallest positive integer divisible by $2, 3, 4, 5, 6$: $60$`,
          r`$72 \mid n^2 \Rightarrow 12 \mid n$`,
          r`$+40\%$ then $-25\%$: $1.05$, a $5\%$ profit`,
          r`Units digit of $7^{23}$ is $3$`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'GMAT arithmetic traps',
        goal: 'Recognise the wrong answers the test writers plant',
        keyPoints: [
          'Adding successive percents',
          'Using the wrong base for percent change',
          '1 is not prime, 2 is the only even prime',
          '"Must be true" versus "could be true"',
        ],
        exampleIdeas: [r`$80 \to 100$ is $+25\%$, but $100 \to 80$ is $-20\%$`],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary and what to drill next',
        goal: 'Collect the arithmetic toolkit and plan practice',
        keyPoints: [
          'Prime factorization is the master key: it tests divisibility, counts divisors with $(a + 1)(b + 1)\\cdots$ and gives the GCD and LCM.',
          'Fractions are simplified before computing, and a reduced fraction terminates only when its denominator has no primes other than 2 and 5.',
          'Percents are multipliers that chain by multiplication, and percent change is always measured against the original value.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The \textbf{Quantitative Reasoning} section of the GMAT Focus Edition has $21$ Problem Solving questions in $45$ minutes, about $2$ minutes per question. There is \textbf{no calculator}, every question has five answer choices, and geometry is no longer tested.
\begin{itemize}
\item \textbf{Arithmetic}: integers and number properties, fractions and decimals, percents, ratios.
\item \textbf{Algebra}: equations, systems, quadratics, sequences.
\item \textbf{Word problems}: rates, work, mixtures, interest.
\end{itemize}
\begin{remark}
Without a calculator, the winning habit is to \emph{factor and simplify before computing}. The test is designed so that clever arithmetic is fast and brute force is slow.
\end{remark}`,
      steps: [
        {
          say: r`Welcome to GMAT Focus Quant. The section has 21 Problem Solving questions in 45 minutes — that is just over 2 minutes per question — and there is no calculator. Geometry is gone in the Focus Edition, so arithmetic and algebra carry the whole section.`,
          board: [
            { type: 'write', text: 'GMAT Focus: Quantitative Reasoning', color: BLUE },
            { type: 'write', text: '21 questions, 45 minutes, no calculator' },
            { type: 'write', text: r`$45 \div 21 \approx 2.1$ min per question`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Today is the arithmetic block: primes and divisibility, GCD and LCM, remainders, fractions and percents. These ideas also hide inside word problems and Data Sufficiency, so time spent here pays off everywhere.`,
          board: [
            { type: 'write', text: 'Arithmetic block:' },
            { type: 'write', text: 'primes · GCD/LCM · remainders' },
            { type: 'write', text: 'fractions · decimals · percents', color: GREEN },
          ],
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
What is the greatest prime factor of $2^{10} - 2^{8}$?
\end{example}
\begin{solution}
Do not compute $1024 - 256$. Factor out the common power:
\[ 2^{10} - 2^{8} = 2^{8}\left(2^{2} - 1\right) = 2^{8} \cdot 3. \]
The prime factors are $2$ and $3$, so the greatest prime factor is $3$.
\end{solution}`,
      steps: [
        {
          say: r`A typical GMAT question: what is the greatest prime factor of $2^{10} - 2^8$? Many people start computing 1024 minus 256 and then factor 768 by hand. That works, but it eats your two minutes.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Greatest prime factor of $2^{10} - 2^{8}$?`, color: BLUE },
            { type: 'write', text: r`brute force: $1024 - 256 = 768 = \ ?$`, color: RED },
          ],
        },
        {
          say: r`Look instead at the structure: both terms contain $2^8$. Factor it out and you get $2^8$ times $4 - 1$, which is $2^8 \cdot 3$. The greatest prime factor is 3 — found in ten seconds. Factor first, compute never: that is the motto of this lesson.`,
          board: [
            { type: 'write', text: r`$2^{10} - 2^{8} = 2^{8}(2^{2} - 1)$` },
            { type: 'write', text: r`$= 2^{8} \cdot 3$` },
            { type: 'write', text: 'greatest prime factor: 3', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. primes */
    {
      materialLatex: r`\begin{definition}
A \textbf{prime} is an integer greater than $1$ whose only positive divisors are $1$ and itself: $2, 3, 5, 7, 11, 13, \dots$ The number $1$ is not prime, and $2$ is the only even prime.
\end{definition}
\begin{rule}[divisibility]
An integer is divisible by $2$ if its last digit is even; by $3$ (or $9$) if its digit sum is divisible by $3$ (or $9$); by $4$ if its last two digits form a multiple of $4$; by $8$ if its last three digits form a multiple of $8$; by $5$ if it ends in $0$ or $5$; by $6$ if it is divisible by both $2$ and $3$.
\end{rule}
\begin{theorem}[number of divisors]
If $n = p^{a} q^{b} r^{c}$ with distinct primes $p, q, r$, then $n$ has $(a + 1)(b + 1)(c + 1)$ positive divisors.
\end{theorem}
\begin{example}
$360 = 2^{3} \cdot 3^{2} \cdot 5$, so $360$ has $(3 + 1)(2 + 1)(1 + 1) = 24$ positive divisors.
\end{example}`,
      steps: [
        {
          say: r`Every integer greater than 1 breaks into primes in exactly one way. The fastest tool is a factor tree. Let us factor 360: it is 36 times 10, then 36 is 4 times 9, and 10 is 2 times 5. Finally 4 is $2^2$ and 9 is $3^2$, so only primes remain.`,
          board: [
            { type: 'newPage' },
            { type: 'point', at: [0, 4], label: '360' },
            ...branch([0, 4], [-3, 2], '36'),
            ...branch([0, 4], [3, 2], '10'),
            ...branch([-3, 2], [-5, 0], '4'),
            ...branch([-3, 2], [-1, 0], '9'),
            ...branch([3, 2], [2, 0], '2'),
            ...branch([3, 2], [4, 0], '5'),
            { type: 'write', text: r`$360 = 2^{3} \cdot 3^{2} \cdot 5$`, color: BLUE },
          ],
        },
        {
          say: r`Why bother? Because the exponents tell you everything. A divisor of 360 picks a power of 2 from 0 to 3 — four options — a power of 3 from 0 to 2 — three options — and a power of 5, two options. That is $4 \cdot 3 \cdot 2 = 24$ divisors, with no listing at all.`,
          board: [
            {
              type: 'write',
              text: r`$n = p^{a} q^{b} r^{c}$: $(a + 1)(b + 1)(c + 1)$ divisors`,
              color: RED,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$360$: $(3 + 1)(2 + 1)(1 + 1) = 24$`, color: GREEN },
          ],
        },
        {
          say: r`Your turn, GMAT style. Factor first, then add one to each exponent and multiply.`,
          board: [
            { type: 'write', text: r`How many positive divisors does $72$ have?`, color: BLUE },
          ],
          check: {
            question: r`How many positive divisors does $72$ have?`,
            choices: [r`$12$`, r`$6$`, r`$8$`, r`$10$`],
            answerIndex: 0,
            explanation: r`$72 = 2^{3} \cdot 3^{2}$, so it has $(3 + 1)(2 + 1) = 12$ divisors: $1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72$.`,
          },
        },
      ],
    },
    /* 4. gcd-lcm */
    {
      materialLatex: r`\begin{rule}[GCD and LCM from prime factors]
The \textbf{greatest common divisor} takes the common primes with the \emph{smaller} exponents; the \textbf{least common multiple} takes all primes with the \emph{larger} exponents. For positive integers, $\gcd(a, b) \cdot \text{lcm}(a, b) = ab$.
\end{rule}
\begin{example}
$84 = 2^{2} \cdot 3 \cdot 7$ and $120 = 2^{3} \cdot 3 \cdot 5$. Then $\gcd = 2^{2} \cdot 3 = 12$ and $\text{lcm} = 2^{3} \cdot 3 \cdot 5 \cdot 7 = 840$. Check: $12 \cdot 840 = 10080 = 84 \cdot 120$.
\end{example}
\begin{definition}
Dividing $n$ by a positive integer $d$ gives a quotient $q$ and a \textbf{remainder} $r$: $n = qd + r$ with $0 \le r < d$.
\end{definition}
\begin{example}
If $n$ leaves remainder $4$ when divided by $6$, then $n = 6q + 4$ and $2n = 12q + 8 = 6(2q + 1) + 2$, so $2n$ leaves remainder $2$. Picking $n = 4$ gives the same result quickly: $8 = 6 + 2$.
\end{example}`,
      steps: [
        {
          say: r`GCD and LCM come straight from prime factors. For 84 and 120: the GCD takes the shared primes with the smaller powers, $2^2 \cdot 3 = 12$. The LCM takes every prime with the larger power, $2^3 \cdot 3 \cdot 5 \cdot 7 = 840$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$84 = 2^{2} \cdot 3 \cdot 7$, $120 = 2^{3} \cdot 3 \cdot 5$` },
            { type: 'write', text: r`GCD: smaller powers $\to 2^{2} \cdot 3 = 12$`, color: BLUE },
            {
              type: 'write',
              text: r`LCM: larger powers $\to 2^{3} \cdot 3 \cdot 5 \cdot 7 = 840$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`check: $12 \cdot 840 = 84 \cdot 120 = 10080$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Remainders: write $n = qd + r$, where the remainder is smaller than the divisor. The GMAT often asks for the remainder of a new expression. The fastest route: pick the smallest number that fits — if $n$ leaves remainder 4 when divided by 6, just take $n = 4$.`,
          board: [
            { type: 'write', text: r`$n = qd + r$, $0 \le r < d$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$n = 6q + 4 \Rightarrow 2n = 12q + 8 = 6(2q + 1) + 2$` },
            { type: 'write', text: r`pick $n = 4$: $2n = 8 = 6 + 2$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Try one. Pick the smallest number that fits the condition, then compute — and check with a second number if you have time.`,
          board: [
            { type: 'write', text: r`$n \div 7$ leaves remainder $5$; $3n \div 7$?`, color: BLUE },
          ],
          check: {
            question: r`When the positive integer $n$ is divided by $7$, the remainder is $5$. What is the remainder when $3n$ is divided by $7$?`,
            choices: [r`$1$`, r`$5$`, r`$15$`, r`$3$`],
            answerIndex: 0,
            explanation: r`Take $n = 5$: $3n = 15 = 2 \cdot 7 + 1$, remainder $1$. In general $3n = 21q + 15 = 7(3q + 2) + 1$. The choice $15$ is not a remainder, since a remainder must be less than $7$.`,
          },
        },
      ],
    },
    /* 5. fractions */
    {
      materialLatex: r`\begin{rule}[benchmark decimals]
$\frac{1}{8} = 0.125$, $\frac{3}{8} = 0.375$, $\frac{5}{8} = 0.625$, $\frac{7}{8} = 0.875$, $\frac{1}{5} = 0.2$, $\frac{1}{4} = 0.25$, $\frac{1}{3} \approx 0.333$, $\frac{1}{6} \approx 0.167$.
\end{rule}
\begin{example}
\[ \frac{\frac{1}{2} + \frac{1}{3}}{\frac{1}{4} - \frac{1}{6}} = \frac{\frac{5}{6}}{\frac{1}{12}} = \frac{5}{6} \cdot 12 = 10. \]
\end{example}
\begin{theorem}[terminating decimals]
A fraction in lowest terms has a terminating decimal expansion exactly when its denominator has no prime factors other than $2$ and $5$.
\end{theorem}
\begin{example}
$\frac{7}{40}$ terminates, since $40 = 2^{3} \cdot 5$ (indeed $\frac{7}{40} = 0.175$). But $\frac{5}{24}$ does not, since $24 = 2^{3} \cdot 3$.
\end{example}`,
      steps: [
        {
          say: r`Fractions without a calculator. For a complex fraction, simplify the top and the bottom separately, then divide. One half plus one third is five sixths; one quarter minus one sixth is one twelfth. Dividing by one twelfth means multiplying by 12, so the answer is 10.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\frac{\frac{1}{2} + \frac{1}{3}}{\frac{1}{4} - \frac{1}{6}}`,
            },
            { type: 'write', text: r`top: $\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$` },
            { type: 'write', text: r`bottom: $\frac{3}{12} - \frac{2}{12} = \frac{1}{12}$` },
            { type: 'write', text: r`$\frac{5}{6} \cdot 12 = 10$`, color: GREEN },
          ],
        },
        {
          say: r`A favourite number-property question: which fraction has a terminating decimal? Reduce the fraction, then factor the denominator. If only 2s and 5s remain, it terminates — because then you can scale it to a power of 10. Any other prime, like 3 or 7, makes it repeat.`,
          board: [
            { type: 'write', text: 'terminates ⟺ denominator = only 2s and 5s', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\frac{7}{40}$: $40 = 2^{3} \cdot 5$ ✓ $= 0.175$` },
            { type: 'write', text: r`$\frac{5}{24}$: $24 = 2^{3} \cdot 3$ ✗ repeats` },
          ],
        },
        {
          say: r`Your turn. Remember to reduce first — a factor of 3 in the denominator can cancel with the numerator.`,
          board: [{ type: 'write', text: 'Which one terminates?', color: BLUE }],
          check: {
            question: r`Which of the following fractions has a terminating decimal expansion?`,
            choices: [r`$\frac{9}{60}$`, r`$\frac{1}{12}$`, r`$\frac{3}{14}$`, r`$\frac{5}{36}$`],
            answerIndex: 0,
            explanation: r`$\frac{9}{60} = \frac{3}{20}$ and $20 = 2^{2} \cdot 5$, so it terminates: $0.15$. The others keep a $3$ or a $7$ in the reduced denominator.`,
          },
        },
      ],
    },
    /* 6. percents */
    {
      materialLatex: r`\begin{rule}[multipliers]
Increasing by $p\%$ multiplies by $1 + \frac{p}{100}$; decreasing by $p\%$ multiplies by $1 - \frac{p}{100}$. Successive changes \textbf{multiply}.
\end{rule}
\begin{example}
A price rises $20\%$ and then falls $20\%$: $1.2 \cdot 0.8 = 0.96$, so the final price is $4\%$ lower than the original.
\end{example}
\[ \text{percent change} = \frac{\text{new} - \text{original}}{\text{original}} \cdot 100\%. \]`,
      steps: [
        {
          say: r`Percents on the GMAT: think multipliers. Up $20\%$ means times 1.2; down $20\%$ means times 0.8. Two changes in a row — multiply the multipliers. $1.2 \cdot 0.8 = 0.96$: up 20 then down 20 leaves you $4\%$ BELOW the start.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$+p\%$: $\cdot \left(1 + \frac{p}{100}\right)$, $-p\%$: $\cdot \left(1 - \frac{p}{100}\right)$`,
              color: BLUE,
            },
            { type: 'write', text: r`$+20\%$, $-20\%$: $1.2 \cdot 0.8 = 0.96$` },
            { type: 'write', text: r`final is $4\%$ lower`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Percent change is always the change divided by the ORIGINAL value. From 80 to 100 the change is 20, and 20 out of 80 is $25\%$. Picking 100 as the starting value is a great habit: then the final number IS the percent.`,
          board: [
            {
              type: 'formula',
              latex: r`\text{change} = \frac{\text{new} - \text{original}}{\text{original}} \cdot 100\%`,
            },
            { type: 'write', text: r`$80 \to 100$: $\frac{20}{80} = 25\%$` },
            { type: 'write', text: r`start at $100$: the end value is the percent`, color: GREEN },
          ],
        },
        {
          say: r`Now a classic. Use 100 as the starting price and the multipliers.`,
          board: [{ type: 'write', text: r`$+25\%$, then $-20\%$: overall?`, color: BLUE }],
          check: {
            question: r`The price of a coat is increased by $25\%$, and then the new price is decreased by $20\%$. What is the net change in the price?`,
            choices: [r`no change`, r`$5\%$ increase`, r`$5\%$ decrease`, r`$45\%$ increase`],
            answerIndex: 0,
            explanation: r`$1.25 \cdot 0.8 = 1$: from $100$ to $125$ to $100$. The change is zero. "$5\%$ increase" comes from adding $25 - 20$, which ignores the new base.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}[basic]
What is the smallest positive integer divisible by each of $2, 3, 4, 5$ and $6$?
\end{example}
\begin{solution}
The LCM: $4 = 2^{2}$, $6 = 2 \cdot 3$, so $\text{lcm} = 2^{2} \cdot 3 \cdot 5 = 60$.
\end{solution}
\begin{example}[typical]
If $n$ is a positive integer and $n^{2}$ is divisible by $72$, what is the largest positive integer that must divide $n$?
\end{example}
\begin{solution}
$72 = 2^{3} \cdot 3^{2}$. In $n^{2}$ every exponent is even, so $n^{2}$ contains at least $2^{4} \cdot 3^{2}$, hence $n$ contains at least $2^{2} \cdot 3$. The answer is $12$ (for example $n = 12$, $n^{2} = 144 = 2 \cdot 72$).
\end{solution}
\begin{example}[typical]
A shop marks up its cost by $40\%$ and then sells at $25\%$ off the marked price. What is the profit as a percent of cost?
\end{example}
\begin{solution}
$1.4 \cdot 0.75 = 1.05$, a $5\%$ profit.
\end{solution}
\begin{example}[hardest]
What is the units digit of $7^{23}$?
\end{example}
\begin{solution}
Units digits of powers of $7$ repeat with period $4$: $7, 9, 3, 1$. Since $23 = 4 \cdot 5 + 3$, the units digit is the third in the cycle: $3$.
\end{solution}`,
      steps: [
        {
          say: r`The example ladder. Basic: the smallest positive integer divisible by 2, 3, 4, 5 and 6 is their LCM. Take each prime with its highest power: $2^2$ from the 4, a 3, and a 5. That is 60 — not $2 \cdot 3 \cdot 4 \cdot 5 \cdot 6 = 720$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) divisible by $2, 3, 4, 5, 6$: smallest?`, color: BLUE },
            { type: 'write', text: r`$\text{lcm} = 2^{2} \cdot 3 \cdot 5 = 60$`, color: GREEN },
          ],
        },
        {
          say: r`Typical: $n^2$ is divisible by 72; what must divide $n$? Factor 72: $2^3 \cdot 3^2$. A perfect square has only even exponents, so $n^2$ actually has at least $2^4$, and $n$ has at least $2^2 \cdot 3$. The answer is 12. Test it: $n = 12$ gives 144, which is twice 72.`,
          board: [
            {
              type: 'write',
              text: r`2) $72 \mid n^{2}$; largest that MUST divide $n$?`,
              color: BLUE,
            },
            { type: 'write', text: r`$72 = 2^{3} \cdot 3^{2}$; squares: even exponents` },
            { type: 'write', text: r`$n^{2}$ has at least $2^{4} \cdot 3^{2}$` },
            { type: 'write', text: r`so $n$ has at least $2^{2} \cdot 3 = 12$` },
            { type: 'write', text: r`test: $12^{2} = 144 = 2 \cdot 72$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Typical percent: a shop marks up cost by $40\%$, then gives $25\%$ off. Chain the multipliers: $1.4 \cdot 0.75 = 1.05$. So the profit is $5\%$ of cost. Note: without a calculator, $1.4 \cdot \frac{3}{4} = \frac{4.2}{4} = 1.05$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) markup $40\%$, then $25\%$ off`, color: BLUE },
            { type: 'write', text: r`$1.4 \cdot 0.75 = 1.05$` },
            { type: 'write', text: r`profit $= 5\%$ of cost`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Hardest rung: the units digit of $7^{23}$. Never compute the power. Units digits of powers of 7 cycle: 7, 9, 3, 1, and repeat every 4. Divide 23 by 4: remainder 3, so we take the third in the cycle — the units digit is 3.`,
          board: [
            { type: 'write', text: r`4) units digit of $7^{23}$?`, color: BLUE },
            { type: 'write', text: r`$7^{1}, 7^{2}, 7^{3}, 7^{4}$ end in $7, 9, 3, 1$` },
            { type: 'write', text: r`$23 = 4 \cdot 5 + 3$ → third in cycle` },
            { type: 'write', text: 'units digit: 3', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Same method, your turn. Write the cycle of units digits for powers of 3, then use the remainder of the exponent divided by 4.`,
          board: [{ type: 'write', text: r`units digit of $3^{42}$?`, color: BLUE }],
          check: {
            question: r`What is the units digit of $3^{42}$?`,
            choices: [r`$9$`, r`$3$`, r`$7$`, r`$1$`],
            answerIndex: 0,
            explanation: r`Powers of $3$ end in $3, 9, 7, 1$, repeating every $4$. $42 = 4 \cdot 10 + 2$, so take the second digit of the cycle: $9$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[trap 1: adding successive percents]
Two increases of $10\%$ give $1.1 \cdot 1.1 = 1.21$, an increase of $21\%$, not $20\%$.
\end{remark}
\begin{remark}[trap 2: the wrong base]
From $80$ to $100$ is a $25\%$ increase, but from $100$ to $80$ is a $20\%$ decrease: percent change is measured against the original value.
\end{remark}
\begin{remark}[trap 3: primes]
$1$ is not prime, and $2$ is the only even prime. "The sum of two primes is odd" is true only when one of them is $2$.
\end{remark}
\begin{remark}[trap 4: must versus could]
In "$n^{2}$ is divisible by $72$", $n$ need not be divisible by $72$: $n = 12$ works. "Must" questions are answered by the smallest case that satisfies the condition.
\end{remark}`,
      steps: [
        {
          say: r`Now the traps. Trap one: adding percents. Two increases of $10\%$ are not $20\%$ — the multiplier is $1.1 \cdot 1.1 = 1.21$, so $21\%$. Trap two: the base. 80 to 100 is up $25\%$, but 100 back to 80 is down only $20\%$, because the base changed.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$+10\%, +10\% = +20\%$ ✗`, color: RED },
            { type: 'write', text: r`$1.1 \cdot 1.1 = 1.21 \Rightarrow +21\%$ ✓`, color: GREEN },
            { type: 'write', text: r`$80 \to 100$: $+25\%$; $100 \to 80$: $-20\%$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Trap three: 1 is not prime, and 2 is the only even prime — questions about odd and even sums of primes are built on this. Trap four: "must" versus "could". If $n^2$ is divisible by 72, $n$ could be 72, but it MUST only be divisible by 12. Test the smallest case.`,
          board: [
            { type: 'write', text: '1 is not prime; 2 is the only even prime' },
            { type: 'write', text: '"must be true": test the smallest case' },
            { type: 'write', text: r`$n = 12$: $n^{2} = 144$, $72 \mid 144$, but $72 \nmid 12$` },
          ],
        },
        {
          say: r`Check yourself on trap two — the wrong base is in almost every percent question as a wrong answer choice.`,
          board: [{ type: 'write', text: r`$125 \to 100$: percent change?`, color: BLUE }],
          check: {
            question: r`A stock falls from $125$ dollars to $100$ dollars. By what percent did it fall?`,
            choices: [r`$20\%$`, r`$25\%$`, r`$80\%$`, r`$125\%$`],
            answerIndex: 0,
            explanation: r`The change is $25$, measured against the original $125$: $\frac{25}{125} = 0.2 = 20\%$. The choice $25\%$ divides by the new value $100$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Prime factorization: divisibility, number of divisors $(a + 1)(b + 1)\cdots$, GCD (smaller exponents) and LCM (larger exponents).
\item Remainders: $n = qd + r$, $0 \le r < d$; pick the smallest number that fits.
\item Fractions: simplify before computing; a reduced fraction terminates iff its denominator has only the primes $2$ and $5$.
\item Percents: multipliers $1 \pm \frac{p}{100}$ that chain by multiplication; percent change against the original.
\item Units digits repeat in cycles (period at most $4$).
\end{itemize}
\textbf{What to drill next:} $20$ timed number-property questions (primes, remainders, units digits) at $2$ minutes each, then percent questions with successive changes. Next topic: algebra.`,
      steps: [
        {
          say: r`Let us sum up. Prime factorization is the master key: it gives divisibility, the number of divisors, the GCD and the LCM. For remainders, write $n = qd + r$ or just pick the smallest number that fits.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`divisors of $p^{a} q^{b}$: $(a + 1)(b + 1)$` },
            { type: 'write', text: 'GCD: smaller powers; LCM: larger powers' },
            { type: 'write', text: r`$n = qd + r$, $0 \le r < d$` },
          ],
        },
        {
          say: r`Fractions: simplify before you compute, and remember the 2-and-5 rule for terminating decimals. Percents: multipliers that multiply, measured against the original. What to drill next: timed sets of number-property and percent questions, two minutes each. Next lesson: algebra. Well done!`,
          board: [
            { type: 'write', text: 'terminating: denominator = 2s and 5s only' },
            { type: 'write', text: r`percents: multiply $1 \pm \frac{p}{100}$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: 'Drill: timed sets, 2 min per question', color: GREEN },
          ],
        },
      ],
    },
  ],
};
