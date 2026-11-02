import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 10. Exponential and logarithmic functions: the logarithm, its laws, graphs, equations — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s2',
  locale: 'en',
  grade: 10,
  plan: {
    title: 'Logarithms: definition, laws and graph',
    objectives: [
      'State the definition of a logarithm and explain it as an exponent',
      'Derive the laws of logarithms from the laws of indices and use them to simplify expressions',
      'Sketch y = 2^x and y = log_2 x and compare them as inverse functions',
      'Solve simple exponential and logarithmic equations, checking the domain',
      'Solve logarithm problems at National Certificate exam level',
    ],
    prerequisites: [
      'Powers and the laws of indices',
      'Rational exponents',
      'Quadratic equations',
      'Functions, domain, inverse functions',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recap: the laws of indices',
        goal: 'Refresh the laws of indices that the laws of logarithms are built on',
        keyPoints: [
          'a^m · a^n = a^(m+n), a^m : a^n = a^(m−n), (a^m)^n = a^(mn)',
          'a^0 = 1, a^(−n) = 1/a^n',
          'If a > 0, a ≠ 1 and a^m = a^n, then m = n',
        ],
        exampleIdeas: ['2^3 · 2^4 : 2^5 = 4', '2^(−3) = 1/8'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need a new idea?',
        goal: 'Show that the solution of 2^x = 5 cannot be written with the notation we already have',
        keyPoints: [
          '2^x = 8 is easy: x = 3',
          '2^x = 5: 2 < x < 3, but x is not a whole number',
          'New notation: x = log_2 5',
        ],
        exampleIdeas: ['2^2 = 4 < 5 < 8 = 2^3', 'log_2 5 ≈ 2.32'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Definition of a logarithm',
        goal: 'The exact definition of a logarithm, its conditions and the basic logarithmic identity',
        keyPoints: [
          'log_a b = c ⇔ a^c = b (a > 0, a ≠ 1, b > 0)',
          'Why each condition is needed',
          'Basic identity: a^(log_a b) = b; log_a 1 = 0, log_a a = 1',
          'Common (lg) and natural (ln) logarithms',
        ],
        exampleIdeas: ['log_2 32 = 5', 'log_3 (1/9) = −2', 'lg 1000 = 3', 'log_8 4 = 2/3'],
      },
      {
        id: 'properties',
        kind: 'theorem',
        title: 'The laws of logarithms and their proofs',
        goal: 'Prove the product, quotient and power laws and the change-of-base formula',
        keyPoints: [
          'log_a(xy) = log_a x + log_a y',
          'log_a(x/y) = log_a x − log_a y',
          'log_a x^k = k·log_a x',
          'Change of base: log_a b = log_c b / log_c a',
        ],
        exampleIdeas: ['log_6 4 + log_6 9 = 2', 'log_9 27 = 3/2'],
      },
      {
        id: 'graphs',
        kind: 'discover',
        title: 'Graphs: y = 2^x and y = log_2 x',
        goal: 'See that the two graphs are symmetric in y = x and compare their properties',
        keyPoints: [
          'Points on y = 2^x: (0, 1), (1, 2), (2, 4), (−1, 1/2)',
          'Points on y = log_2 x: x and y swapped',
          'The domain and range swap places',
          'Increasing for a > 1, decreasing for 0 < a < 1',
        ],
        exampleIdeas: ['Domain of y = log_2(x − 3): x > 3'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Methods for solving equations',
        goal: 'An algorithm for solving simple exponential and logarithmic equations',
        keyPoints: [
          'a^f(x) = a^g(x) ⇔ f(x) = g(x)',
          'a^x = b ⇔ x = log_a b',
          'log_a f(x) = c ⇔ f(x) = a^c',
          'The domain and checking the roots',
        ],
        exampleIdeas: ['3^(x−1) = 27 → x = 4', 'log_3(2x − 1) = 2 → x = 5'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: evaluating → laws → change of base → equations',
        keyPoints: [
          'Evaluating from the definition',
          'Combining a sum or difference into a single logarithm',
          'Change of base and the basic identity',
          'An exponential equation with a substitution',
          'A logarithmic equation where the domain must be checked',
        ],
        exampleIdeas: [
          'log_5 125 − log_2 (1/16) = 7',
          'log_3 54 − log_3 2 = 3; 2 lg 5 + lg 4 = 2',
          'log_2 3 · log_3 8 = 3; 3^(2 log_3 5) = 25',
          '4^x − 3·2^x − 4 = 0 → x = 2',
          'log_2(x+1) + log_2(x+3) = 3 → x = 1',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at mistakes that often appear in exams and understand why they are wrong',
        keyPoints: [
          'Writing log_a(x + y) as log_a x + log_a y',
          'Treating a quotient of logarithms as the logarithm of a quotient',
          'Losing a root by writing log_a x^2 = 2 log_a x',
          'Including an extraneous root without checking the domain',
        ],
        exampleIdeas: ['log_2(2 + 6) = 3 ≠ 1 + log_2 6', 'log_2 x^2 = 2 → x = ±2'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the key ideas together and link them to the next topics',
        keyPoints: [
          'A logarithm is an exponent: log_a b = c means a^c = b, where a > 0, a ≠ 1, b > 0.',
          'The laws of logarithms come from the laws of indices, and y = a^x and y = log_a x are inverse functions whose graphs are symmetric in y = x.',
          'When solving a logarithmic equation, we first write down the domain and then check every root we find against it.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A logarithm is the "reverse" of a power, so first let's recall the laws of indices. Let $a > 0$ and let $m, n$ be any real numbers.
\begin{property}
\[ a^m \cdot a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad (a^m)^n = a^{mn}. \]
\end{property}
Also $a^0 = 1$ and $a^{-n} = \frac{1}{a^n}$; for example, $2^{-3} = \frac{1}{8}$.
\begin{remark}
If $a > 0$, $a \ne 1$, the function $y = a^x$ is monotonic (either increasing or decreasing). So it takes each value only once: $a^m = a^n \Rightarrow m = n$.
\end{remark}`,
      steps: [
        {
          say: r`Hello everyone! Today we meet one of the most important ideas in Grade 10 algebra — the logarithm. But first let's recall the laws of indices, because every law of logarithms comes straight from them.`,
          board: [
            { type: 'write', text: 'Laws of indices ($a > 0$)', color: BLUE },
            { type: 'formula', latex: r`a^m \cdot a^n = a^{m+n}` },
            { type: 'formula', latex: r`\frac{a^m}{a^n} = a^{m-n}` },
            { type: 'formula', latex: r`(a^m)^n = a^{mn}` },
          ],
        },
        {
          say: r`Two more conventions: any positive number to the power zero equals one, and a negative exponent means a fraction. For example, $2^{-3}$ is one eighth.`,
          board: [
            { type: 'write', text: r`$a^0 = 1$, $\quad a^{-n} = \frac{1}{a^n}$` },
            { type: 'write', text: r`$2^{-3} = \frac{1}{2^3} = \frac{1}{8}$`, color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's warm up with a quick exercise. Add and subtract the exponents: two cubed times two to the fourth, divided by two to the fifth.`,
          board: [{ type: 'write', text: r`$\frac{2^3 \cdot 2^4}{2^5} = \ ?$`, color: RED }],
          check: {
            question: r`What is $\frac{2^3 \cdot 2^4}{2^5}$?`,
            choices: ['$4$', '$2^7$', '$64$', '$2^{12}$'],
            answerIndex: 0,
            explanation: r`$2^{3+4-5} = 2^2 = 4$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Let's compare two equations.
\begin{example}
Solve $2^x = 8$.
\end{example}
\begin{solution}
$8 = 2^3$, so $x = 3$.
\end{solution}
\begin{example}
Solve $2^x = 5$.
\end{example}
\begin{solution}
Since $2^2 = 4 < 5 < 8 = 2^3$, the root lies between $2$ and $3$. The function $y = 2^x$ is increasing and continuous, so such a root exists and is unique. But it is neither a whole number nor a simple fraction, and we cannot write it with the notation we know. We give it a new name: $x = \log_2 5 \approx 2.32$.
\end{solution}`,
      steps: [
        {
          say: r`Here's a question. For which $x$ is $2^x = 8$? That's easy: multiply two by itself three times and you get eight, so $x = 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Question: $2^x = 8$', color: BLUE },
            { type: 'write', text: r`$8 = 2^3 \Rightarrow x = 3$`, color: GREEN },
          ],
        },
        {
          say: r`Now try to solve $2^x = 5$. Two squared is four, two cubed is eight — and five is in between. So $x$ is some number between two and three. But it's not a whole number, and it's not a simple fraction either. How do we write it?`,
          board: [
            { type: 'write', text: 'Question: $2^x = 5$', color: BLUE },
            { type: 'write', text: '$2^2 = 4 < 5 < 8 = 2^3$' },
            { type: 'write', text: r`$2 < x < 3$, $\ x = \ ?$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`None of our symbols can write this number. So mathematicians gave it a new name: the logarithm of five to base two. It's approximately 2.32. Now let's give the exact definition.`,
          board: [
            { type: 'formula', latex: r`x = \log_2 5 \approx 2.32` },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
Let $a > 0$, $a \ne 1$, $b > 0$. The \textbf{logarithm} of $b$ to base $a$ is the exponent to which $a$ must be raised to give $b$:
\[ \log_a b = c \iff a^c = b. \]
\end{definition}
\begin{remark}
The conditions are not random. If $a < 0$, then, for example, $(-2)^{1/2}$ does not exist. If $a = 1$, then $1^c = 1$ always, so no $b$ other than $1$ can be reached. Any power of a positive base is positive, so $b > 0$ is required.
\end{remark}
The definition immediately gives the \textbf{basic logarithmic identity}:
\[ a^{\log_a b} = b, \qquad \log_a 1 = 0, \qquad \log_a a = 1. \]
$\lg b = \log_{10} b$ is the common logarithm, and $\ln b = \log_e b$ is the natural logarithm ($e \approx 2.718$).
\begin{example}
$\log_2 32 = 5$, because $2^5 = 32$; $\log_3 \frac{1}{9} = -2$, because $3^{-2} = \frac{1}{9}$; $\lg 1000 = 3$; $\log_8 4 = \frac{2}{3}$, because $8^{2/3} = \left(\sqrt[3]{8}\right)^2 = 4$; $5^{\log_5 7} = 7$.
\end{example}`,
      steps: [
        {
          say: r`Definition: the logarithm of $b$ to base $a$ is the exponent you must raise $a$ to in order to get $b$. In short, a logarithm is an exponent. Let's put that in a box.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Definition', color: BLUE },
            { type: 'formula', latex: r`\log_a b = c \iff a^c = b` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Conditions: $a > 0$, $a \ne 1$, $b > 0$` },
          ],
        },
        {
          say: r`Why exactly these conditions? If the base is negative, then, for example, minus two to the power one half doesn't exist. If the base is one, any power of one is one — it will never give five. And a power of a positive base is always positive, so $b$ must be positive too.`,
          board: [
            { type: 'write', text: r`$a < 0$: $(-2)^{1/2}$ — does not exist`, color: RED },
            { type: 'write', text: r`$a = 1$: $1^c = 1$ always`, color: RED },
            { type: 'write', text: r`$a^c > 0 \Rightarrow b > 0$` },
          ],
        },
        {
          say: r`Let's evaluate using the definition. $\log_2 32$: what power of two gives 32? The fifth power. And $\log_3 \frac{1}{9}$ is minus two, because $3^{-2} = \frac{1}{9}$. The common logarithm $\lg 1000$ equals three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\log_2 32 = 5$, because $2^5 = 32$` },
            { type: 'write', text: r`$\log_3 \frac{1}{9} = -2$, because $3^{-2} = \frac{1}{9}$` },
            { type: 'write', text: r`$\lg 1000 = 3$, because $10^3 = 1000$` },
          ],
          check: {
            question: r`What is $\log_3 81$?`,
            choices: ['$4$', '$27$', '$3$'],
            answerIndex: 0,
            explanation: r`$3^4 = 81$, so $\log_3 81 = 4$.`,
          },
        },
        {
          say: r`The definition gives us the basic logarithmic identity straight away: raise $a$ to the power $\log_a b$ and you get $b$ back. Also, the logarithm of one is zero, and the logarithm of the base itself is one.`,
          board: [
            { type: 'formula', latex: r`a^{\log_a b} = b` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\log_a 1 = 0$, $\quad \log_a a = 1$` },
            { type: 'write', text: r`$5^{\log_5 7} = 7$`, color: GREEN },
          ],
          check: {
            question: r`What is $\log_8 4$?`,
            choices: [r`$\frac{2}{3}$`, '$2$', r`$\frac{1}{2}$`, r`$\frac{3}{2}$`],
            answerIndex: 0,
            explanation: r`$8^{2/3} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4$, so $\log_8 4 = \frac{2}{3}$.`,
          },
        },
      ],
    },
    /* 4. properties (theorem) */
    {
      materialLatex: r`\begin{theorem}[laws of logarithms]
Let $a > 0$, $a \ne 1$, $x > 0$, $y > 0$, and let $k$ be any real number. Then
\[ \log_a(xy) = \log_a x + \log_a y, \qquad \log_a \frac{x}{y} = \log_a x - \log_a y, \qquad \log_a x^k = k \log_a x. \]
\end{theorem}
\begin{proof}
Let $\log_a x = m$, $\log_a y = n$. By definition $x = a^m$, $y = a^n$. By the laws of indices
\[ xy = a^{m+n}, \qquad \frac{x}{y} = a^{m-n}, \qquad x^k = a^{km}. \]
Again by definition, $\log_a(xy) = m + n$, $\log_a \frac{x}{y} = m - n$, $\log_a x^k = km$.
\end{proof}
\begin{theorem}[change-of-base formula]
If $a, c > 0$, $a \ne 1$, $c \ne 1$, $b > 0$, then
\[ \log_a b = \frac{\log_c b}{\log_c a}. \]
\end{theorem}
\begin{proof}
Let $\log_a b = t$, that is, $a^t = b$. Take logarithms to base $c$ of both sides and use the power law: $t \log_c a = \log_c b$. Since $a \ne 1$, $\log_c a \ne 0$, so $t = \frac{\log_c b}{\log_c a}$.
\end{proof}
Corollaries: $\log_a b = \frac{1}{\log_b a}$ ($b \ne 1$), $\log_{a^p} x = \frac{1}{p} \log_a x$, $\log_a b \cdot \log_b c = \log_a c$.`,
      steps: [
        {
          say: r`Now the laws of logarithms. They aren't ready-made rules to memorise — each one comes from a law of indices. The log of a product equals the sum of the logs, the log of a quotient equals the difference, and an exponent comes out to the front.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Laws ($x > 0$, $y > 0$)`, color: BLUE },
            { type: 'formula', latex: r`\log_a(xy) = \log_a x + \log_a y` },
            { type: 'formula', latex: r`\log_a \frac{x}{y} = \log_a x - \log_a y` },
            { type: 'formula', latex: r`\log_a x^k = k \log_a x` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's prove the first one. Let $\log_a x = m$ and $\log_a y = n$. By definition, $x = a^m$ and $y = a^n$. Multiply them: the exponents add. So, again by definition, $\log_a(xy) = m + n$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Proof: $\log_a x = m$, $\log_a y = n$`, color: BLUE },
            { type: 'write', text: r`$x = a^m$, $\quad y = a^n$` },
            { type: 'write', text: r`$xy = a^m \cdot a^n = a^{m+n}$` },
            { type: 'formula', latex: r`\log_a(xy) = m + n` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The quotient works the same way: $\frac{x}{y} = a^{m-n}$, so the logs are subtracted. For a power: $x^k = a^{km}$, so $k$ comes out to the front. You see — logarithms behave exactly the way exponents do.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{x}{y} = a^{m-n} \Rightarrow \log_a \frac{x}{y} = m - n$`,
            },
            { type: 'write', text: r`$x^k = a^{km} \Rightarrow \log_a x^k = k\,m$` },
          ],
          check: {
            question: r`What is $\log_6 4 + \log_6 9$?`,
            choices: ['$2$', r`$\log_6 13$`, '$6$', '$36$'],
            answerIndex: 0,
            explanation: r`Product law: $\log_6 (4 \cdot 9) = \log_6 36 = 2$, because $6^2 = 36$.`,
          },
        },
        {
          say: r`And the most powerful law — the change-of-base formula. Let $\log_a b = t$, so $a^t = b$. Take logs to base $c$ of both sides: the exponent comes to the front and we get $t \log_c a = \log_c b$. Now we solve for $t$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Change of base', color: BLUE },
            { type: 'write', text: r`$\log_a b = t \iff a^t = b$` },
            { type: 'write', text: r`$\log_c a^t = \log_c b \Rightarrow t \log_c a = \log_c b$` },
            { type: 'formula', latex: r`\log_a b = \frac{\log_c b}{\log_c a}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Corollary: $\log_a b = \frac{1}{\log_b a}$` },
          ],
          check: {
            question: r`What is $\log_9 27$?`,
            choices: [r`$\frac{3}{2}$`, '$3$', r`$\frac{2}{3}$`],
            answerIndex: 0,
            explanation: r`Change to base $3$: $\log_9 27 = \frac{\log_3 27}{\log_3 9} = \frac{3}{2}$.`,
          },
        },
      ],
    },
    /* 5. graphs (discover) */
    {
      materialLatex: r`Let's make a table of values for $y = 2^x$ and $y = \log_2 x$:
\begin{center}
\begin{tabular}{ccc}
$x$ & $y = 2^x$ & $y = \log_2 x$ \\
$\frac{1}{2}$ & $\sqrt{2}$ & $-1$ \\
$1$ & $2$ & $0$ \\
$2$ & $4$ & $1$ \\
$4$ & $16$ & $2$
\end{tabular}
\end{center}
Each point $(p, q)$ on the graph of $y = 2^x$ corresponds to the point $(q, p)$ on the graph of $y = \log_2 x$: $(0, 1) \leftrightarrow (1, 0)$, $(1, 2) \leftrightarrow (2, 1)$, $(2, 4) \leftrightarrow (4, 2)$. So the graphs are symmetric in the line $y = x$: these functions are \textbf{inverses of each other}, that is, $\log_a(a^x) = x$ and $a^{\log_a x} = x$.
\begin{property}
\begin{itemize}
\item $y = a^x$: domain $\mathbb{R}$, range $(0, +\infty)$.
\item $y = \log_a x$: domain $(0, +\infty)$, range $\mathbb{R}$.
\item For $a > 1$ both functions are increasing; for $0 < a < 1$ they are decreasing.
\end{itemize}
\end{property}`,
      steps: [
        {
          say: r`Now let's draw the graphs. Points on $y = 2^x$: at zero it's one, at one it's two, at two it's four, and at minus one it's a half. Look, the graph rises steeply to the right, and on the left it gets closer and closer to the $x$-axis but never crosses it.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$y = 2^x$: $(0,1)$, $(1,2)$, $(2,4)$, $(-1,\frac{1}{2})$`,
              color: BLUE,
            },
            { type: 'axes' },
            { type: 'plot', expr: '2^x', color: BLUE },
            { type: 'point', at: [0, 1], label: 'A' },
          ],
        },
        {
          say: r`Now $y = \log_2 x$. Its points: at one it's zero, at two it's one, at four it's two. Look — these are the same points as before, with $x$ and $y$ swapped! That's why the two graphs are symmetric in the line $y = x$ — they are inverse functions.`,
          board: [
            { type: 'write', text: r`$y = \log_2 x$: $(1,0)$, $(2,1)$, $(4,2)$`, color: GREEN },
            { type: 'plot', expr: 'log(x, 2)', color: GREEN },
            { type: 'plot', expr: 'x', color: GRAY },
            { type: 'point', at: [1, 0], label: 'B' },
            { type: 'write', text: r`Line of symmetry: $y = x$`, color: RED },
          ],
        },
        {
          say: r`Let's compare their properties. The exponential function is defined for all numbers, but its values are only positive. The logarithmic function is the other way round: it's defined only for positive $x$, but its value can be any number. If the base is greater than one, both are increasing; if it's less than one, both are decreasing.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$y = 2^x$: $D = \mathbb{R}$, $E = (0, +\infty)$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$y = \log_2 x$: $D = (0, +\infty)$, $E = \mathbb{R}$`,
              color: GREEN,
            },
            { type: 'write', text: r`$a > 1$ — increasing, $0 < a < 1$ — decreasing` },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`What is the domain of $y = \log_2(x - 3)$?`,
            choices: [r`$x > 3$`, r`$x > 0$`, r`$x \ge 3$`, r`$x > -3$`],
            answerIndex: 0,
            explanation: r`The expression inside the logarithm must be positive: $x - 3 > 0$, that is, $x > 3$.`,
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}
\begin{enumerate}
\item If both sides can be written as powers of the same base: $a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$ (because $y = a^x$ is monotonic).
\item If they can't, take logarithms: $a^x = b$ ($b > 0$) $\iff x = \log_a b$. If $b \le 0$, there is no solution.
\item In a logarithmic equation, first write down the \textbf{domain}: every expression inside a logarithm is positive. Then $\log_a f(x) = c \iff f(x) = a^c$.
\item Check the roots you find against the domain and reject any extraneous ones.
\end{enumerate}
\end{rule}
\begin{example}
$3^{x-1} = 27$: $27 = 3^3$, $x - 1 = 3$, $x = 4$.
\end{example}
\begin{example}
$\log_3(2x - 1) = 2$: domain $x > \frac{1}{2}$; $2x - 1 = 3^2 = 9$, $x = 5$ — it lies in the domain.
\end{example}`,
      steps: [
        {
          say: r`Now, methods for solving equations. Type one: write both sides with the same base. For example, $3^{x-1} = 27$. Twenty-seven is three cubed. The exponential function is monotonic, so the exponents are equal: $x - 1 = 3$, $x = 4$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$`, color: BLUE },
            { type: 'write', text: r`$3^{x-1} = 27 = 3^3$` },
            { type: 'write', text: r`$x - 1 = 3 \Rightarrow x = 4$`, color: GREEN },
          ],
        },
        {
          say: r`Type two: if you can't match the bases, the logarithm comes to the rescue. The solution of $2^x = 5$ from the start of the lesson is exactly $x = \log_2 5$. Type three: if $\log_a f(x) = c$, then by definition $f(x) = a^c$.`,
          board: [
            { type: 'write', text: r`2) $a^x = b \ (b > 0) \iff x = \log_a b$`, color: BLUE },
            { type: 'write', text: r`$2^x = 5 \Rightarrow x = \log_2 5$`, color: GREEN },
            { type: 'write', text: r`3) $\log_a f(x) = c \iff f(x) = a^c$`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`An important rule: in a logarithmic equation, first write down the domain — every expression inside a logarithm must be positive. At the end, always check the root against this condition. Now solve $\log_3(2x - 1) = 2$ yourself.`,
          board: [
            { type: 'write', text: 'Domain: inside the log — positive!', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$\log_3(2x - 1) = 2$, $\ x = \ ?$` },
          ],
          check: {
            question: r`What is the root of $\log_3(2x - 1) = 2$?`,
            choices: [r`$x = 5$`, r`$x = \frac{7}{2}$`, r`$x = 4$`],
            answerIndex: 0,
            explanation: r`Domain: $x > \frac{1}{2}$. $2x - 1 = 3^2 = 9$, $x = 5$; $5 > \frac{1}{2}$, so the root is valid.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Evaluate: $\log_5 125 - \log_2 \frac{1}{16}$.
\end{example}
\begin{solution}
$5^3 = 125$, $2^{-4} = \frac{1}{16}$, so $3 - (-4) = 7$.
\end{solution}
\begin{example}
Evaluate: a) $\log_3 54 - \log_3 2$; b) $2 \lg 5 + \lg 4$.
\end{example}
\begin{solution}
a) $\log_3 \frac{54}{2} = \log_3 27 = 3$. b) $\lg 5^2 + \lg 4 = \lg(25 \cdot 4) = \lg 100 = 2$.
\end{solution}
\begin{example}
Evaluate: a) $\log_2 3 \cdot \log_3 8$; b) $3^{2 \log_3 5}$.
\end{example}
\begin{solution}
a) By the change-of-base formula $\log_3 8 = \frac{\log_2 8}{\log_2 3}$, so the product is $\log_2 8 = 3$. b) $3^{2\log_3 5} = \left(3^{\log_3 5}\right)^2 = 5^2 = 25$.
\end{solution}
\begin{example}[exam level]
Solve: $4^x - 3 \cdot 2^x - 4 = 0$.
\end{example}
\begin{solution}
$4^x = (2^x)^2$. Let $t = 2^x > 0$: $t^2 - 3t - 4 = 0$, $(t - 4)(t + 1) = 0$. $t = -1 < 0$ is rejected; $t = 4$: $2^x = 4$, $x = 2$. Check: $16 - 12 - 4 = 0$.
\end{solution}
\begin{example}[exam level]
Solve: $\log_2(x + 1) + \log_2(x + 3) = 3$.
\end{example}
\begin{solution}
Domain: $x + 1 > 0$ and $x + 3 > 0$, that is, $x > -1$. Product law: $\log_2\big((x+1)(x+3)\big) = 3$, so $(x + 1)(x + 3) = 8$, $x^2 + 4x - 5 = 0$, $x = 1$ or $x = -5$. $x = -5$ is not in the domain. Answer: $x = 1$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples, from easy to hard. The first uses only the definition: five to the third power is 125, and two to the minus four is one sixteenth. So it's three minus minus four — seven.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\log_5 125 - \log_2 \frac{1}{16}$`, color: BLUE },
            { type: 'write', text: r`$5^3 = 125$, $\quad 2^{-4} = \frac{1}{16}$` },
            { type: 'write', text: r`$3 - (-4) = 7$`, color: GREEN },
          ],
        },
        {
          say: r`In the second, the laws do the work. A difference of logs is the log of a quotient: 54 divided by 2 is 27, and its log to base three is three. In the next one, we first move the two inside as a power: lg 25 plus lg 4 is lg 100, which is two.`,
          board: [
            { type: 'write', text: r`2) $\log_3 54 - \log_3 2 = \log_3 27 = 3$`, color: GREEN },
            { type: 'write', text: r`$2\lg 5 + \lg 4 = \lg 25 + \lg 4$` },
            { type: 'write', text: r`$= \lg 100 = 2$`, color: GREEN },
          ],
        },
        {
          say: r`The third uses change of base. If we change $\log_3 8$ to base two, we get a fraction and $\log_2 3$ cancels. The result is $\log_2 8$, which is three. And with the basic identity, $3^{2\log_3 5}$ is five squared — twenty-five.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $\log_2 3 \cdot \frac{\log_2 8}{\log_2 3} = \log_2 8 = 3$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$3^{2\log_3 5} = \left(3^{\log_3 5}\right)^2 = 5^2 = 25$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`What is $7^{\log_7 4 + 1}$?`,
            choices: ['$28$', '$11$', '$5$', '$4$'],
            answerIndex: 0,
            explanation: r`$7^{\log_7 4} \cdot 7^1 = 4 \cdot 7 = 28$.`,
          },
        },
        {
          say: r`Now exam level. $4^x - 3 \cdot 2^x - 4 = 0$. Four to the $x$ is the square of $2^x$. Let's introduce a new variable: $t = 2^x$, and it is definitely positive. The quadratic has roots four and minus one; minus one doesn't work. $2^x = 4$, so $x = 2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $4^x - 3 \cdot 2^x - 4 = 0$`, color: BLUE },
            { type: 'write', text: r`$t = 2^x > 0$: $\ t^2 - 3t - 4 = 0$` },
            { type: 'write', text: r`$(t - 4)(t + 1) = 0$, $\ t = -1$ — rejected` },
            { type: 'write', text: r`$2^x = 4 \Rightarrow x = 2$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`And the last one — a type that often comes up in the National Certificate exam. $\log_2(x + 1) + \log_2(x + 3) = 3$. First job — the domain: both expressions are positive, so $x > -1$. Then we combine the logs: the product must equal eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $\log_2(x+1) + \log_2(x+3) = 3$`, color: BLUE },
            { type: 'write', text: r`Domain: $x > -1$`, color: RED },
            { type: 'write', text: r`$(x + 1)(x + 3) = 2^3 = 8$` },
            { type: 'write', text: r`$x^2 + 4x - 5 = 0$` },
          ],
        },
        {
          say: r`The quadratic has roots one and minus five. Now the most important step — checking against the domain. Minus five is less than minus one, so it's an extraneous root. Answer: $x = 1$. Let's check: $\log_2 2 + \log_2 4 = 1 + 2 = 3$ — correct!`,
          board: [
            { type: 'write', text: r`$x_1 = 1$, $\ x_2 = -5$` },
            { type: 'write', text: r`$x_2 = -5 < -1$ — extraneous root`, color: RED },
            { type: 'write', text: r`Answer: $x = 1$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Solve $\log_2(x - 1) + \log_2(x + 1) = 3$.`,
            choices: ['$3$', r`$\pm 3$`, '$-3$', '$9$'],
            answerIndex: 0,
            explanation: r`Domain: $x > 1$. $(x - 1)(x + 1) = 8$, $x^2 = 9$, $x = \pm 3$; only $x = 3$ is in the domain.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Writing $\log_a(x + y) = \log_a x + \log_a y$ is \emph{wrong}. For example, $\log_2(2 + 6) = \log_2 8 = 3$, but $\log_2 2 + \log_2 6 = 1 + \log_2 6 \approx 3.58$. A sum of logarithms equals the logarithm of a \textbf{product}.
\end{remark}
\begin{remark}[Mistake 2]
Writing $\frac{\log_a x}{\log_a y} = \log_a \frac{x}{y}$. For example, $\frac{\log_2 8}{\log_2 4} = \frac{3}{2}$, but $\log_2 \frac{8}{4} = 1$. A quotient of logarithms is the change-of-base formula: $\frac{\log_a x}{\log_a y} = \log_y x$.
\end{remark}
\begin{remark}[Mistake 3]
Replacing $\log_a x^2$ by $2 \log_a x$ and losing a root. This is only true for $x > 0$; in general $\log_a x^2 = 2 \log_a |x|$. For example, $\log_2 x^2 = 2$: $x^2 = 4$, $x = \pm 2$ — both roots are valid.
\end{remark}
\begin{remark}[Mistake 4]
Including an extraneous root in the answer without checking the domain ($x = -5$ in Example 5 above).
\end{remark}`,
      steps: [
        {
          say: r`Now the mistakes that come up most often in exams. The first: splitting the log of a sum into a sum of logs. Let's check: $\log_2 8$ is three, but $\log_2 2 + \log_2 6$ is about 3.58. Not equal! A sum of logs equals the log of a product.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\log_a(x + y) \ne \log_a x + \log_a y$`, color: RED },
            { type: 'write', text: r`$\log_2(2 + 6) = 3$, but $1 + \log_2 6 \approx 3.58$` },
            { type: 'write', text: r`$\log_a x + \log_a y = \log_a(xy)$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake: treating a quotient of logs as the log of a quotient. If we divide $\log_2 8$ by $\log_2 4$, we divide three by two — that's one and a half. But $\log_2 \frac{8}{4}$ is $\log_2 2$, which is one. A quotient of logs is really the change-of-base formula.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{\log_2 8}{\log_2 4} = \frac{3}{2} \ne \log_2 \frac{8}{4} = 1$`,
              color: RED,
            },
            { type: 'write', text: r`$\frac{\log_a x}{\log_a y} = \log_y x$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake is a hidden one: in $\log_2 x^2 = 2$, students bring the two to the front, write $\log_2 x = 1$ and find only $x = 2$. But $x = -2$ is also a root, because $(-2)^2 = 4$. The correct formula uses an absolute value. Which equality is always true?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\log_2 x^2 = 2 \Rightarrow x^2 = 4 \Rightarrow x = \pm 2$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$2\log_2 x = 2 \Rightarrow x = 2$ — a root is lost!`,
              color: RED,
            },
            { type: 'formula', latex: r`\log_a x^2 = 2\log_a |x|` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`For $x \ne 0$, which equality is always true?`,
            choices: [
              r`$\log_a x^2 = 2 \log_a |x|$`,
              r`$\log_a x^2 = 2 \log_a x$`,
              r`$\log_a x^2 = (\log_a x)^2$`,
            ],
            answerIndex: 0,
            explanation: r`$x^2 = |x|^2$ and $|x| > 0$, so the power law works for $|x|$. But $\log_a x$ does not exist for $x < 0$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\log_a b = c \iff a^c = b$, where $a > 0$, $a \ne 1$, $b > 0$; $a^{\log_a b} = b$.
\item $\log_a(xy) = \log_a x + \log_a y$, $\log_a \frac{x}{y} = \log_a x - \log_a y$, $\log_a x^k = k \log_a x$, $\log_a b = \frac{\log_c b}{\log_c a}$.
\item $y = a^x$ and $y = \log_a x$ are inverse functions; their graphs are symmetric in $y = x$.
\item In a logarithmic equation, write the domain first and check the roots at the end.
\end{itemize}
\textbf{Next topics:} logarithmic inequalities (the inequality sign flips when $0 < a < 1$), exponential inequalities, derivatives of $y = e^x$ and $y = \ln x$.`,
      steps: [
        {
          say: r`Let's sum up. A logarithm is an exponent. Its laws come from the laws of indices: a product becomes a sum, a quotient becomes a difference, and a power comes out to the front. Exponential and logarithmic functions are inverses, and their graphs are symmetric in $y = x$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`\log_a b = c \iff a^c = b` },
            { type: 'write', text: r`$\log_a(xy) = \log_a x + \log_a y$` },
            { type: 'write', text: r`$\log_a b = \frac{\log_c b}{\log_c a}$` },
            { type: 'write', text: r`$y = a^x$ and $y = \log_a x$ — inverses` },
          ],
        },
        {
          say: r`The most important rule for equations: domain first, check at the end. Next lesson we'll study logarithmic inequalities: there, if the base is less than one, the inequality sign flips. Now go and do your homework. Good luck!`,
          board: [
            { type: 'write', text: 'Domain → solve → check', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Next: logarithmic inequalities' },
          ],
        },
      ],
    },
  ],
};
