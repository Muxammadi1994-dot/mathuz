import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 10. Concept lesson: the definition and properties of logarithms — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s2',
  conceptId: 'g10-logarithms',
  locale: 'en',
  grade: 10,
  plan: {
    title: 'Logarithms: Definition and Properties',
    objectives: [
      'Define a logarithm as an exponent and justify the conditions in the definition',
      'Apply the basic logarithmic identity and the equalities log_a 1 = 0, log_a a = 1',
      'Prove the product, quotient, power and change-of-base rules from the properties of exponents',
      'Simplify and evaluate logarithmic expressions, express one logarithm in terms of another',
      'Recognize common mistakes with logarithms',
    ],
    prerequisites: [
      'Properties of powers with natural and integer exponents',
      'Powers with rational exponents',
      'The exponential function y = aˣ',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: powers and their properties',
        goal: 'Review the properties of exponents on which the properties of logarithms are based',
        keyPoints: ['aᵐ · aⁿ = aᵐ⁺ⁿ', 'aᵐ : aⁿ = aᵐ⁻ⁿ', '(aᵐ)ⁿ = aᵐⁿ', 'a⁻ⁿ = 1/aⁿ, a^(1/n) = ⁿ√a'],
        exampleIdeas: ['10⁻² = 0.01', '27^(2/3) = 9'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'When will there be 1000 bacteria?',
        goal: 'Show that the solution of 2ˣ = 1000 cannot be written with the notation we have',
        keyPoints: [
          'Twice as many every hour',
          '2⁹ = 512 < 1000 < 1024 = 2¹⁰',
          'We need new notation',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'The question "to what power?"',
        goal: 'Practice finding the exponent with several numbers',
        keyPoints: [
          'To what power must 2 be raised to get 8?',
          'To what power must 3 be raised to get 1/9?',
          'To what power must 4 be raised to get 2?',
        ],
        exampleIdeas: ['3', '−2', '1/2', 'log₅ 125 = 3'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'The definition of a logarithm',
        goal: 'The exact definition, the conditions and the basic logarithmic identity',
        keyPoints: [
          'logₐ b = c ⇔ aᶜ = b',
          'a > 0, a ≠ 1, b > 0 — why?',
          'a^(logₐ b) = b',
          'logₐ 1 = 0, logₐ a = 1; log and ln',
        ],
        exampleIdeas: ['log₂ (1/8) = −3'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Properties of logarithms and their proofs',
        goal: 'Derive four properties from the properties of exponents',
        keyPoints: [
          'logₐ(xy) = logₐ x + logₐ y',
          'logₐ(x/y) = logₐ x − logₐ y',
          'logₐ xᵏ = k logₐ x',
          'logₐ b = log_c b / log_c a',
        ],
        exampleIdeas: ['log₆ 4 + log₆ 9 = 2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Definition → identity → properties → change of base → expressing in terms of another logarithm',
        keyPoints: [
          'log₃ 81, log_(1/2) 8, log 0.001',
          '3^(2 + log₃ 5)',
          'log₂ 40 − log₂ 5, 2 log 5 + log 4',
          'log₄ 8, log₂ 3 · log₃ 32',
          'log₃ 2 = a: log₃ 18, log₃ 12',
        ],
        exampleIdeas: ['4; −3; −3', '45', '3; 2', '3/2; 5', '2 + a; 2a + 1'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at nonexistent "properties" and understand why they are wrong',
        keyPoints: [
          'Writing log(x + y) = log x + log y',
          'Writing log x / log y = log(x/y)',
          'Trying to compute logₐ(−8); logₐ x² = 2 logₐ |x|',
        ],
        exampleIdeas: ['log 10 ≠ log 2 + log 8', 'log₂ 8 : log₂ 2 = 3 ≠ 2'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull together the main formulas',
        keyPoints: [
          'logₐ b is the exponent to which a must be raised to get b (a > 0, a ≠ 1, b > 0).',
          'The log of a product is the sum of the logs; the log of a power is the exponent times the log.',
          'The change-of-base formula links logarithms with different bases.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`For $a > 0$ and any real $m$, $n$:
\[ a^m \cdot a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad (a^m)^n = a^{mn}, \qquad a^0 = 1. \]
Also, $a^{-n} = \frac{1}{a^n}$, $\ a^{\frac{m}{n}} = \sqrt[n]{a^m}$.
\begin{example}
$10^{-2} = \frac{1}{100} = 0.01$; $\quad 8^{\frac{1}{3}} = \sqrt[3]{8} = 2$; $\quad 27^{\frac{2}{3}} = \left(\sqrt[3]{27}\right)^2 = 9$.
\end{example}
\begin{remark}
For $a > 0$, $a \ne 1$, the power $a^x$ is always positive and takes each positive value for exactly one $x$.
\end{remark}`,
      steps: [
        {
          say: r`Hello! Today we meet the most important new idea of grade 10 — the logarithm. A logarithm is the operation "inverse" to raising to a power, so first let's recall the properties of exponents: when multiplying, the exponents add; when dividing, they subtract; when raising a power to a power, they multiply.`,
          board: [
            { type: 'write', text: 'Properties of exponents', color: BLUE },
            {
              type: 'formula',
              latex: r`a^m \cdot a^n = a^{m+n}, \quad \frac{a^m}{a^n} = a^{m-n}, \quad (a^m)^n = a^{mn}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's also recall negative and fractional exponents. Ten to the minus second power is one hundredth. Eight to the one third is the cube root of eight, two. And one more important fact: any power of a positive number is positive.`,
          board: [
            { type: 'write', text: r`$10^{-2} = \frac{1}{100} = 0.01$` },
            { type: 'write', text: r`$8^{\frac{1}{3}} = \sqrt[3]{8} = 2$` },
            { type: 'write', text: r`$a > 0 \Rightarrow a^x > 0$`, color: RED },
          ],
        },
        {
          say: r`Let's check. What is twenty-seven to the two thirds? First the cube root, then the square.`,
          board: [{ type: 'write', text: r`$27^{\frac{2}{3}} = \ ?$`, color: RED }],
          check: {
            question: r`What is $27^{\frac{2}{3}}$?`,
            choices: ['$18$', '$9$', '$3$', '$6$'],
            answerIndex: 1,
            explanation: r`$27^{\frac{2}{3}} = \left(\sqrt[3]{27}\right)^2 = 3^2 = 9$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A single bacterium divides in two every hour. After how many hours will there be $1000$ bacteria?
\end{example}
After $t$ hours there are $2^t$ bacteria, so we need to solve the equation $2^t = 1000$. $2^9 = 512 < 1000 < 1024 = 2^{10}$, so $9 < t < 10$. Such a $t$ exists and is unique (the exponential function is increasing), but it can't be written exactly as an integer, a fraction or a root. To name it, we introduce a new symbol: $t = \log_2 1000$.`,
      steps: [
        {
          say: r`Now a real-life problem. A single bacterium divides in two every hour: one, two, four, eight… After how many hours will there be a thousand? The equation: two to the power t equals a thousand.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Bacteria', color: BLUE },
            { type: 'write', text: r`$1 \to 2 \to 4 \to 8 \to \ldots \to 2^t$` },
            { type: 'formula', latex: r`2^t = 1000` },
          ],
        },
        {
          say: r`Two to the ninth is five hundred twelve, to the tenth is one thousand twenty-four. So t is between nine and ten. Such a number definitely exists, but we can't write it with the notation we know. Let's give it a new name and a new symbol — the logarithm.`,
          board: [
            { type: 'write', text: r`$2^9 = 512 < 1000 < 1024 = 2^{10}$` },
            { type: 'write', text: r`$9 < t < 10$, $\ t = \ ?$`, color: RED },
            { type: 'write', text: r`New notation: $t = \log_2 1000$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`A logarithm is the answer to the question "to what power must the base be raised to get the given number?":
\begin{itemize}
\item To what power must $2$ be raised to get $8$? $\ 2^3 = 8$, the answer is $3$: $\log_2 8 = 3$.
\item To what power must $3$ be raised to get $\frac{1}{9}$? $\ 3^{-2} = \frac{1}{9}$, the answer is $-2$: $\log_3 \frac{1}{9} = -2$.
\item To what power must $10$ be raised to get $1000$? $\ 10^3 = 1000$: $\log_{10} 1000 = 3$.
\item To what power must $4$ be raised to get $2$? $\ 4^{\frac{1}{2}} = 2$: $\log_4 2 = \frac{1}{2}$.
\end{itemize}`,
      steps: [
        {
          say: r`Let's practice the new question: to what power must the base be raised to get the number we want? To what power must two be raised to get eight? The third! And three, to get one ninth? The minus second, because three to the minus second is one over nine.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '"To what power?"', color: BLUE },
            { type: 'write', text: r`$2^{?} = 8 \Rightarrow 3$` },
            { type: 'write', text: r`$3^{?} = \frac{1}{9} \Rightarrow -2$` },
            { type: 'write', text: r`$10^{?} = 1000 \Rightarrow 3$` },
          ],
        },
        {
          say: r`One more, a bit harder: to what power must four be raised to get two? Not a whole number! The square root of four is two, so the exponent is one half. Answers can be whole, negative or fractional. The answer to this question is what we call a logarithm.`,
          board: [
            {
              type: 'write',
              text: r`$4^{?} = 2 \Rightarrow \frac{1}{2}$, since $\sqrt{4} = 2$`,
            },
            { type: 'write', text: r`The answer is a logarithm: $\log_2 8 = 3$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now you: to what power must five be raised to get one hundred twenty-five? In other words, what is the logarithm of one hundred twenty-five to the base five?`,
          board: [{ type: 'write', text: r`$\log_5 125 = \ ?$`, color: RED }],
          check: {
            question: r`What is $\log_5 125$?`,
            choices: ['$25$', '$3$', '$5$', r`$\frac{1}{3}$`],
            answerIndex: 1,
            explanation: r`$5^3 = 125$, so $\log_5 125 = 3$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Let $a > 0$, $a \ne 1$, $b > 0$. The \textbf{logarithm} of $b$ to the base $a$ is the exponent to which $a$ must be raised to get $b$:
\[ \log_a b = c \iff a^c = b. \]
\end{definition}
\textbf{Why the conditions?} $a^c > 0$, so the logarithm of a number $b \le 0$ does not exist. When $a = 1$ we have $1^c = 1$ — no other number can be obtained. And when $a < 0$, for example, $(-2)^{\frac{1}{2}}$ is meaningless.
\begin{property}
\[ a^{\log_a b} = b \ \ (\text{the basic logarithmic identity}), \qquad \log_a 1 = 0, \qquad \log_a a = 1, \qquad \log_a a^c = c. \]
\end{property}
The common logarithm is $\log b = \log_{10} b$, the natural logarithm is $\ln b = \log_e b$ ($e \approx 2.718$).`,
      steps: [
        {
          say: r`Now the exact definition. The logarithm of b to the base a is the exponent to which a must be raised to get b. The log of b to the base a equals c means a to the power c equals b. These two statements are the same fact said in different ways.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Definition', color: BLUE },
            { type: 'formula', latex: r`\log_a b = c \iff a^c = b` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$a > 0$, $\ a \ne 1$, $\ b > 0$`, color: RED },
          ],
        },
        {
          say: r`Why do we need the conditions? Any power of a positive base is positive — so there's no logarithm of a negative number or zero. If the base is one, then one to any power is one, and you can't get any other number. And with a negative base, fractional powers are meaningless. So the base is positive and not equal to one.`,
          board: [
            { type: 'write', text: r`$b \le 0$: $\ a^c > 0$ — no logarithm` },
            { type: 'write', text: r`$a = 1$: $\ 1^c = 1$ always` },
            { type: 'write', text: r`$a < 0$: $\ (-2)^{\frac{1}{2}}$ — meaningless` },
          ],
        },
        {
          say: r`Important equalities follow right from the definition. If you raise a to the power log of b to the base a, you get b itself — this is the basic logarithmic identity. The log of one is zero, the log of the base is one. The common logarithm, base ten, is written log, and the natural logarithm is written ln.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`a^{\log_a b} = b` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\log_a 1 = 0$, $\ \log_a a = 1$, $\ \log_a a^c = c$` },
            { type: 'write', text: r`$\log b = \log_{10} b$, $\ \ln b = \log_e b$` },
          ],
        },
        {
          say: r`Let's check. What is the logarithm of one eighth to the base two? To what power must two be raised to get one eighth?`,
          board: [{ type: 'write', text: r`$\log_2 \frac{1}{8} = \ ?$`, color: RED }],
          check: {
            question: r`What is $\log_2 \frac{1}{8}$?`,
            choices: ['$3$', r`$\frac{1}{3}$`, '$-3$', 'Does not exist'],
            answerIndex: 2,
            explanation: r`$2^{-3} = \frac{1}{8}$, so $\log_2 \frac{1}{8} = -3$. The logarithm itself can be negative — but the number inside the logarithm must be positive.`,
          },
        },
      ],
    },
    /* 5. theorem */
    {
      materialLatex: r`\begin{theorem}[properties of logarithms]
Let $a > 0$, $a \ne 1$, $x > 0$, $y > 0$. Then:
\begin{align*}
\log_a (xy) &= \log_a x + \log_a y, \\
\log_a \frac{x}{y} &= \log_a x - \log_a y, \\
\log_a x^k &= k \log_a x, \\
\log_a b &= \frac{\log_c b}{\log_c a} \quad (b > 0,\ c > 0,\ c \ne 1).
\end{align*}
\end{theorem}
\begin{proof}
Let $\log_a x = m$, $\log_a y = n$, that is, $x = a^m$, $y = a^n$. Then $xy = a^{m+n}$, and by definition $\log_a(xy) = m + n$. Similarly, $\frac{x}{y} = a^{m-n}$ and $x^k = a^{km}$.

Change of base: take the logarithm to the base $c$ of both sides of $b = a^{\log_a b}$: $\log_c b = \log_a b \cdot \log_c a$. Since $a \ne 1$, $\log_c a \ne 0$, so we can divide by it.
\end{proof}
Corollaries: $\log_a b = \frac{1}{\log_b a}$, $\ \log_{a^k} b = \frac{1}{k}\log_a b$.`,
      steps: [
        {
          say: r`Now the power of the logarithm — its properties. A logarithm is an exponent, and when multiplying, exponents add. So the log of a product should equal the sum of the logs. Let's prove it: let x be a to the power m, and y be a to the power n.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\log_a x = m \Rightarrow x = a^m$; $\ \log_a y = n \Rightarrow y = a^n$`,
              color: BLUE,
            },
            { type: 'write', text: r`$xy = a^m \cdot a^n = a^{m+n}$` },
            { type: 'formula', latex: r`\log_a(xy) = m + n = \log_a x + \log_a y` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`In the same way, when dividing, exponents subtract — the log of a quotient equals the difference of the logs. When raising a power to a power, exponents multiply — the exponent comes out in front of the logarithm. Three properties — three properties of exponents!`,
          board: [
            { type: 'formula', latex: r`\log_a \frac{x}{y} = \log_a x - \log_a y` },
            { type: 'formula', latex: r`\log_a x^k = k \log_a x` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The fourth is the change of base. We write b as a to the power of its logarithm and take the log to the base c of both sides. By the power rule, the exponent comes to the front. In the end, the log of b to the base a is the ratio of logs to the base c. This formula links logarithms with different bases.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$b = a^{\log_a b}$ $\ \Rightarrow\ \log_c b = \log_a b \cdot \log_c a$`,
            },
            { type: 'formula', latex: r`\log_a b = \frac{\log_c b}{\log_c a}` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`In particular: $\log_a b = \frac{1}{\log_b a}$, $\ \log_{a^k} b = \frac{1}{k}\log_a b$`,
            },
          ],
        },
        {
          say: r`Let's check. The log of four to the base six plus the log of nine to the base six. Separately we can't compute them — but what if we apply the first property?`,
          board: [{ type: 'write', text: r`$\log_6 4 + \log_6 9 = \ ?$`, color: RED }],
          check: {
            question: r`What is $\log_6 4 + \log_6 9$?`,
            choices: [r`$\log_6 13$`, '$2$', '$36$', '$6$'],
            answerIndex: 1,
            explanation: r`$\log_6 (4 \cdot 9) = \log_6 36 = 2$, since $6^2 = 36$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{rule}[a plan for evaluating]
\begin{enumerate}
\item Try to write the numbers as powers of the same base.
\item Use the properties to combine the expression into one logarithm (or split it into parts).
\item Apply the definition or the basic identity.
\end{enumerate}
\end{rule}
\begin{example}
$\log_3 81$, $\log_{\frac{1}{2}} 8$, $\log 0.001$.
\end{example}
\begin{solution}
$3^4 = 81$: $4$. $\ \left(\frac{1}{2}\right)^{-3} = 8$: $-3$. $\ 10^{-3} = 0.001$: $-3$.
\end{solution}
\begin{example}
$3^{2 + \log_3 5}$.
\end{example}
\begin{solution}
$3^2 \cdot 3^{\log_3 5} = 9 \cdot 5 = 45$.
\end{solution}
\begin{example}
$\log_2 40 - \log_2 5$ and $2\log 5 + \log 4$.
\end{example}
\begin{solution}
$\log_2 \frac{40}{5} = \log_2 8 = 3$. $\ \log 25 + \log 4 = \log 100 = 2$.
\end{solution}
\begin{example}
$\log_4 8$ and $\log_2 3 \cdot \log_3 32$.
\end{example}
\begin{solution}
$\log_4 8 = \frac{\log_2 8}{\log_2 4} = \frac{3}{2}$. $\ \log_2 3 \cdot \frac{\log_2 32}{\log_2 3} = \log_2 32 = 5$.
\end{solution}
\begin{example}[exam level]
$\log_3 2 = a$. Express $\log_3 18$ and $\log_3 12$ in terms of $a$.
\end{example}
\begin{solution}
$\log_3 18 = \log_3 (9 \cdot 2) = 2 + a$. $\ \log_3 12 = \log_3 (3 \cdot 4) = 1 + 2\log_3 2 = 1 + 2a$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first uses only the definition. The log of eighty-one to the base three: three to the fourth is eighty-one, so the answer is four. The log of eight to the base one half: one half to the minus third is eight, so the answer is minus three. The common log of one thousandth is minus three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\log_3 81 = 4$, since $3^4 = 81$`, color: GREEN },
            {
              type: 'write',
              text: r`$\log_{\frac{1}{2}} 8 = -3$, since $\left(\frac{1}{2}\right)^{-3} = 8$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\log 0.001 = -3$, since $10^{-3} = 0.001$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The second uses the basic identity. Three to the power two plus log of five to the base three. Turn the sum in the exponent into a product: three squared times three to the power of the log. By the basic identity, the second factor is five. Nine times five is forty-five.`,
          board: [
            {
              type: 'write',
              text: r`2) $3^{2 + \log_3 5} = 3^2 \cdot 3^{\log_3 5}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= 9 \cdot 5 = 45$`, color: GREEN },
          ],
        },
        {
          say: r`Now solve a similar example yourself: two to the power three plus log of five to the base two. Same trick!`,
          board: [{ type: 'write', text: r`$2^{3 + \log_2 5} = \ ?$`, color: RED }],
          check: {
            question: r`What is $2^{3 + \log_2 5}$?`,
            choices: ['$15$', '$40$', '$13$', '$8$'],
            answerIndex: 1,
            explanation: r`$2^3 \cdot 2^{\log_2 5} = 8 \cdot 5 = 40$.`,
          },
        },
        {
          say: r`The third uses the properties. Log of forty to the base two minus log of five to the base two is the log of the quotient: log of eight to the base two, three. Two log five plus log four: move the two inside as an exponent — log twenty-five, then the sum — log one hundred, that is, two.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $\log_2 40 - \log_2 5 = \log_2 8 = 3$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$2\log 5 + \log 4 = \log 25 + \log 4 = \log 100 = 2$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The fourth is change of base. The log of eight to the base four: both numbers are powers of two, so we switch to base two — three halves. The log of three to the base two times the log of thirty-two to the base three: convert the second one to base two, the log of three to the base two cancels, and five is left.`,
          board: [
            {
              type: 'write',
              text: r`4) $\log_4 8 = \frac{\log_2 8}{\log_2 4} = \frac{3}{2}$`,
              color: GREEN,
            },
            {
              type: 'formula',
              latex: r`\log_2 3 \cdot \frac{\log_2 32}{\log_2 3} = \log_2 32 = 5`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. The log of two to the base three equals a. The log of eighteen to the base three: write eighteen as nine times two — we get two plus a. Now express the log of twelve to the base three in terms of a yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $\log_3 2 = a$`, color: BLUE },
            {
              type: 'write',
              text: r`$\log_3 18 = \log_3 9 + \log_3 2 = 2 + a$`,
              color: GREEN,
            },
            { type: 'write', text: r`$\log_3 12 = \log_3 (3 \cdot 4) = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is $\log_3 12$ if $\log_3 2 = a$?`,
            choices: [r`$a + 4$`, r`$4a$`, r`$1 + 2a$`, r`$2 + a$`],
            answerIndex: 2,
            explanation: r`$\log_3 3 + \log_3 2^2 = 1 + 2a$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
$\log_a (x + y) = \log_a x + \log_a y$ is \emph{wrong}: the sum of logarithms equals the logarithm of a product, and there is no formula for the logarithm of a sum. For example, $\log(2 + 8) = \log 10 = 1$, but $\log 2 + \log 8 = \log 16 \ne 1$.
\end{remark}
\begin{remark}[mistake 2]
$\frac{\log_a x}{\log_a y} = \log_a \frac{x}{y}$ is \emph{wrong}: $\frac{\log_2 8}{\log_2 2} = \frac{3}{1} = 3$, but $\log_2 \frac{8}{2} = 2$. A ratio of logarithms is a change of base: $\frac{\log_a x}{\log_a y} = \log_y x$.
\end{remark}
\begin{remark}[mistake 3]
Taking the logarithm of a negative number, or using $\log_a x^2 = 2\log_a x$ for negative $x$. $\log_2 (-2)^2 = \log_2 4 = 2$, but $2\log_2(-2)$ does not exist. Correct: $\log_a x^2 = 2\log_a |x|$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes — essentially, nonexistent "properties". The first: writing the log of a sum as the sum of the logs. Let's check: log ten is one, but log two plus log eight is log sixteen, which is more than one. The second: writing a ratio of logs as the log of a quotient.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\log(2 + 8) = \log 2 + \log 8$ ✗`, color: RED },
            { type: 'write', text: r`$\log 10 = 1$, $\ \log 2 + \log 8 = \log 16 \ne 1$` },
            {
              type: 'write',
              text: r`$\frac{\log_2 8}{\log_2 2} = 3$, $\ \log_2 \frac{8}{2} = 2$ — not equal!`,
              color: RED,
            },
          ],
        },
        {
          say: r`The third mistake is negative numbers. Only a positive number can go inside a logarithm. The log of minus two squared to the base two is the log of four, that is, two. But you can't bring the two to the front and write two times the log of minus two — you need an absolute value.`,
          board: [
            { type: 'write', text: r`$\log_2 (-2)^2 = 2\log_2(-2)$ ✗`, color: RED },
            { type: 'formula', latex: r`\log_a x^2 = 2\log_a |x|` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's test ourselves. Which of the following equalities is true? Compare each one with the properties.`,
          board: [],
          check: {
            question: 'Which equality is true?',
            choices: [
              r`$\log 50 + \log 2 = 2$`,
              r`$\log(50 + 2) = \log 50 + \log 2$`,
              r`$\frac{\log 50}{\log 2} = \log 25$`,
              r`$\log_2 (-8) = -3$`,
            ],
            answerIndex: 0,
            explanation: r`$\log 50 + \log 2 = \log 100 = 2$. The others are nonexistent "properties" and the logarithm of a negative number.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\log_a b = c \iff a^c = b$; $\ a > 0$, $a \ne 1$, $b > 0$.
\item $a^{\log_a b} = b$, $\ \log_a 1 = 0$, $\ \log_a a = 1$.
\item $\log_a(xy) = \log_a x + \log_a y$, $\ \log_a \frac{x}{y} = \log_a x - \log_a y$, $\ \log_a x^k = k\log_a x$.
\item $\log_a b = \frac{\log_c b}{\log_c a}$.
\item There is no formula for the logarithm of a sum.
\end{itemize}
\textbf{Next topics:} the logarithmic function and its graph, logarithmic equations and inequalities (taking the domain into account), taking logarithms to solve exponential equations.`,
      steps: [
        {
          say: r`Let's sum up. A logarithm is an exponent: the log of b to the base a is the power to which a must be raised to get b. Its properties come from the properties of exponents: a product becomes a sum, a quotient becomes a difference, a power becomes a factor. And there's the change-of-base formula.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`\log_a b = c \iff a^c = b` },
            {
              type: 'formula',
              latex: r`\log_a(xy) = \log_a x + \log_a y,\quad \log_a x^k = k\log_a x`,
            },
            { type: 'formula', latex: r`\log_a b = \frac{\log_c b}{\log_c a}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The bacteria from the beginning of the lesson will reach a thousand after log of a thousand to the base two hours — about nine point nine seven, that is, almost ten hours. In the next lessons we'll study the logarithmic function and equations. In the exercises, always check the conditions first. Good luck!`,
          board: [
            { type: 'write', text: r`$t = \log_2 1000 \approx 9.97$ h`, color: GREEN },
            { type: 'write', text: 'Next: the logarithmic function and equations' },
          ],
        },
      ],
    },
  ],
};
