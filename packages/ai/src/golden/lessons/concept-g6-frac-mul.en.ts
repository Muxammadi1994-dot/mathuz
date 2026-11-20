import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 6. Concept lesson: multiplying fractions and finding a fraction of a number — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s1',
  conceptId: 'g6-frac-mul',
  locale: 'en',
  grade: 6,
  plan: {
    title: 'Multiplying Fractions and a Fraction of a Number',
    objectives: [
      'Explain the rule for multiplying a fraction by a fraction with an area model',
      'Cancel factors "crosswise" before multiplying',
      'Multiply mixed numbers',
      'Find a fraction of a number and use it in word problems',
    ],
    prerequisites: [
      'Simplifying fractions',
      'Multiplying a fraction by a whole number',
      'Mixed numbers and improper fractions',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: simplifying and multiplying by a whole number',
        goal: 'Review simplifying fractions and multiplying a fraction by a whole number',
        keyPoints: ['12/18 = 2/3', '2/7 · 3 = 6/7', '2 1/3 = 7/3'],
        exampleIdeas: ['15/25 = 3/5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'What part of the pie was eaten?',
        goal: 'Show that the question "a fraction of a fraction" leads to multiplication',
        keyPoints: ['3/4 of a pie was left, Ali ate 2/3 of what was left'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'The area model',
        goal: 'Divide a square into parts and count 2/3 of 3/4',
        keyPoints: [
          '6 cells out of 12: 1/2',
          'Half of 1/3: 1/6',
          'Numerators times numerators, denominators times denominators',
        ],
        exampleIdeas: ['2/3 · 4/5 = 8/15'],
      },
      {
        id: 'rule',
        kind: 'define',
        title: 'The multiplication rule and why it works',
        goal: 'Justify the rule a/b · c/d = ac/bd with area; cancelling',
        keyPoints: [
          'a/b · c/d = (a·c)/(b·d)',
          'The unit square is divided into b·d cells, and a·c cells are taken',
          'Cancelling crosswise',
          'Multiplying by a fraction less than 1 makes a number smaller',
        ],
        exampleIdeas: ['3/8 · 4/9 = 1/6'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Mixed numbers and a fraction of a number',
        goal: 'The multiplication algorithm; finding a/b of a number',
        keyPoints: [
          'Mixed number → improper fraction',
          '2 1/4 · 1 1/3 = 3',
          'a/b of a number N: N : b · a',
          '3/5 of 40 is 24',
        ],
        exampleIdeas: ['2/3 of 30 m is 20 m'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Multiplying with cancelling → mixed numbers → the pie → a part of a part → successive parts',
        keyPoints: [
          '5/6 · 9/10',
          '1 3/5 · 2 1/2',
          'The pie problem',
          '30 students: 2/5 are girls, 3/4 of the girls play sports',
          'A 240-page book: 1/4, then 2/3 of the rest',
        ],
        exampleIdeas: ['3/4', '4', '1/2', '9', '60 pages'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Keeping the denominator, multiplying the denominator by a whole number too, multiplying mixed numbers part by part',
        keyPoints: ['2/5 · 3/5 = 6/5 ✗', '3 · 2/7 = 6/21 ✗', '2 1/2 · 2 1/3 = 4 1/6 ✗'],
        exampleIdeas: ['1 1/2 · 1 1/2 = 2 1/4'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the rules together',
        keyPoints: [
          'a/b · c/d = ac/bd; cancel first.',
          'Turn mixed numbers into improper fractions.',
          'a/b of a number = the number · a/b.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`If we divide the numerator and the denominator of a fraction by the same number, we get an equal fraction — this is \textbf{simplifying}: $\frac{12}{18} = \frac{12 : 6}{18 : 6} = \frac{2}{3}$.

To multiply a fraction by a whole number, we multiply the numerator by that number and leave the denominator unchanged: $\frac{2}{7} \cdot 3 = \frac{6}{7}$, because $\frac{2}{7} + \frac{2}{7} + \frac{2}{7} = \frac{6}{7}$.

Turning a mixed number into an improper fraction: $2\frac{1}{3} = \frac{2 \cdot 3 + 1}{3} = \frac{7}{3}$.`,
      steps: [
        {
          say: r`Hello! Today we'll learn to multiply fractions. First, let's recall two old skills. The first is simplifying: if we divide the numerator and the denominator of twelve eighteenths by six, we get two thirds. The value of the fraction doesn't change — it just becomes simpler to write.`,
          board: [
            { type: 'write', text: 'Simplifying', color: BLUE },
            { type: 'formula', latex: r`\frac{12}{18} = \frac{12 : 6}{18 : 6} = \frac{2}{3}` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`The second is multiplying a fraction by a whole number. Two sevenths times three means adding two sevenths three times: six sevenths. We multiply the numerator, and the denominator stays the same. And we turn a mixed number into an improper fraction: two and one third is two times three plus one, seven thirds.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{2}{7} \cdot 3 = \frac{2}{7} + \frac{2}{7} + \frac{2}{7} = \frac{6}{7}`,
            },
            { type: 'formula', latex: r`2\frac{1}{3} = \frac{2 \cdot 3 + 1}{3} = \frac{7}{3}` },
          ],
        },
        {
          say: r`Let's check. Simplify fifteen twenty-fifths. Find the greatest common divisor of the numerator and the denominator.`,
          board: [{ type: 'formula', latex: r`\frac{15}{25} = \ ?` }],
          check: {
            question: r`Simplify $\frac{15}{25}$:`,
            choices: [r`$\frac{3}{5}$`, r`$\frac{5}{3}$`, r`$\frac{1}{5}$`, r`$\frac{3}{10}$`],
            answerIndex: 0,
            explanation: r`$\text{GCD}(15, 25) = 5$: $\ \frac{15 : 5}{25 : 5} = \frac{3}{5}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
After a party, $\frac{3}{4}$ of a pie was left. The next day Ali ate $\frac{2}{3}$ of the leftover pie. What part of the whole pie did Ali eat?
\end{example}
The question here is "$\frac{2}{3}$ of $\frac{3}{4}$". We know how to find a part of a whole number ($\frac{2}{3}$ of $12$ is $8$), but what about a part of a fraction? This leads to multiplying a fraction by a fraction: $\frac{2}{3}$ of $\frac{3}{4}$ $= \frac{2}{3} \cdot \frac{3}{4}$.`,
      steps: [
        {
          say: r`Now a real-life problem. After a party, three quarters of a pie was left. The next day Ali ate two thirds of the leftover pie. What part of the whole pie did Ali eat? An interesting question: we need to find two thirds of three quarters — a fraction of a fraction.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Left: $\frac{3}{4}$ of the pie`, color: BLUE },
            { type: 'write', text: r`Ali ate: $\frac{2}{3}$ of what was left` },
            { type: 'write', text: r`$\frac{2}{3}$ of $\frac{3}{4}$ $= \ ?$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`We already know how to find a part of a whole number: two thirds of twelve — divide twelve by three to get four, multiply by two to get eight. In fact, that's multiplying twelve by two thirds. So two thirds of three quarters should also be a multiplication — of a fraction by a fraction. Today we'll use a picture to figure out how to do it.`,
          board: [
            { type: 'write', text: r`$\frac{2}{3}$ of $12$: $12 : 3 \cdot 2 = 8$` },
            { type: 'write', text: r`$= 12 \cdot \frac{2}{3}$`, color: GREEN },
            {
              type: 'write',
              text: r`$\frac{2}{3}$ of $\frac{3}{4}$ $= \frac{3}{4} \cdot \frac{2}{3}$ ?`,
              color: RED,
            },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's draw the pie as a rectangle and divide it with vertical lines into $4$ equal columns: $3$ columns are the leftover pie ($\frac{3}{4}$). Now divide it with horizontal lines into $3$ equal rows and take $2$ rows of the leftover part. The whole pie is divided into $4 \cdot 3 = 12$ cells, and the part Ali ate is $3 \cdot 2 = 6$ cells:
\[ \frac{2}{3} \cdot \frac{3}{4} = \frac{2 \cdot 3}{3 \cdot 4} = \frac{6}{12} = \frac{1}{2}. \]
In the same way, half of $\frac{1}{3}$ is $1$ cell out of $3 \cdot 2 = 6$: $\frac{1}{2} \cdot \frac{1}{3} = \frac{1}{6}$.`,
      steps: [
        {
          say: r`Let's draw the pie as a rectangle. We divide it with vertical lines into four equal columns — the three left columns are the leftover pie; let's outline them in red. Now we divide it with horizontal lines into three equal rows and outline the bottom two rows in blue. The part Ali ate is where the red and blue regions overlap.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -4.5],
                [6, -4.5],
                [6, 4.5],
                [-6, 4.5],
              ],
            },
            { type: 'line', from: [-3, -4.5], to: [-3, 4.5], color: GRAY },
            { type: 'line', from: [0, -4.5], to: [0, 4.5], color: GRAY },
            { type: 'line', from: [3, -4.5], to: [3, 4.5], color: GRAY },
            { type: 'line', from: [-6, -1.5], to: [6, -1.5], color: GRAY },
            { type: 'line', from: [-6, 1.5], to: [6, 1.5], color: GRAY },
            { type: 'line', from: [3, -4.5], to: [3, 4.5], color: RED },
            { type: 'line', from: [-6, 4.5], to: [3, 4.5], color: RED },
            { type: 'line', from: [-6, 1.5], to: [6, 1.5], color: BLUE },
            { type: 'point', at: [-4.5, -3], label: '✓' },
            { type: 'point', at: [-1.5, -3], label: '✓' },
            { type: 'point', at: [1.5, -3], label: '✓' },
            { type: 'point', at: [-4.5, 0], label: '✓' },
            { type: 'point', at: [-1.5, 0], label: '✓' },
            { type: 'point', at: [1.5, 0], label: '✓' },
            {
              type: 'write',
              text: r`Red: $\frac{3}{4}$ (3 columns); blue: $\frac{2}{3}$ (2 rows)`,
            },
          ],
        },
        {
          say: r`Let's count. The whole pie is divided into four times three — twelve cells. The part Ali ate has three times two — six cells; we've marked them. So Ali ate six twelfths, that is, half of the pie. Look: six is the product of the numerators, three times two; twelve is the product of the denominators, four times three!`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{2}{3} \cdot \frac{3}{4} = \frac{2 \cdot 3}{3 \cdot 4} = \frac{6}{12} = \frac{1}{2}`,
            },
            { type: 'write', text: r`Cells: $4 \cdot 3 = 12$; taken: $3 \cdot 2 = 6$` },
            {
              type: 'write',
              text: 'Numerators × numerators, denominators × denominators',
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now think it through with the model yourself. Divide a square into five columns and take four, then into three rows and take two. How many cells out of how many are taken? Multiply two thirds by four fifths.`,
          board: [{ type: 'formula', latex: r`\frac{2}{3} \cdot \frac{4}{5} = \ ?` }],
          check: {
            question: r`What is $\frac{2}{3} \cdot \frac{4}{5}$?`,
            choices: [r`$\frac{6}{8}$`, r`$\frac{8}{15}$`, r`$\frac{10}{12}$`, r`$\frac{8}{5}$`],
            answerIndex: 1,
            explanation: r`The square is divided into $3 \cdot 5 = 15$ cells, and $2 \cdot 4 = 8$ cells are taken: $\frac{2 \cdot 4}{3 \cdot 5} = \frac{8}{15}$.`,
          },
        },
      ],
    },
    /* 4. rule */
    {
      materialLatex: r`\begin{rule}[multiplying fractions]
To multiply a fraction by a fraction, multiply the numerator by the numerator and the denominator by the denominator:
\[ \frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}. \]
\end{rule}
\textbf{Why it works.} Divide the unit square with vertical lines into $b$ equal parts and with horizontal lines into $d$ equal parts: it splits into $b \cdot d$ equal cells, each equal to $\frac{1}{bd}$. "$\frac{c}{d}$ of $\frac{a}{b}$" is the overlap of $a$ columns and $c$ rows, and it contains $a \cdot c$ cells. So the result is $\frac{ac}{bd}$. Since a whole number $n = \frac{n}{1}$, the old rule follows too: $\frac{2}{7} \cdot 3 = \frac{2}{7} \cdot \frac{3}{1} = \frac{6}{7}$.

\textbf{Cancelling before multiplying.} Without computing the product, we can cancel any numerator with any denominator: $\frac{3}{8} \cdot \frac{4}{9} = \frac{\cancel{3}^{1} \cdot \cancel{4}^{1}}{\cancel{8}_{2} \cdot \cancel{9}_{3}} = \frac{1}{6}$.

\textbf{Note:} multiplying by a fraction less than $1$ makes a number \emph{smaller}: $12 \cdot \frac{2}{3} = 8 < 12$ — because we are taking a part of the number.`,
      steps: [
        {
          say: r`Let's write the pattern we found as a rule. To multiply a fraction by a fraction, multiply the numerator by the numerator and the denominator by the denominator. Unlike adding fractions, we don't need a common denominator here — multiplying is even easier!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Multiplying fractions', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Why is this always true? Divide the unit square into b columns and d rows — we get b times d equal cells. The overlap of a columns and c rows contains a times c cells. That's where a c in the numerator and b d in the denominator come from. A whole number is a fraction too: three is three over one, so the old rule is a special case of the new one.`,
          board: [
            { type: 'write', text: r`Square: $b \cdot d$ cells; taken: $a \cdot c$` },
            {
              type: 'formula',
              latex: r`\frac{2}{7} \cdot 3 = \frac{2}{7} \cdot \frac{3}{1} = \frac{6}{7}`,
            },
            {
              type: 'write',
              text: r`Multiplying by a fraction less than $1$ makes a number smaller:`,
              color: RED,
            },
            { type: 'write', text: r`$12 \cdot \frac{2}{3} = 8 < 12$`, color: RED },
          ],
        },
        {
          say: r`And now a trick. Before multiplying we can — and should — cancel! We cancel any numerator with any denominator. Three eighths times four ninths: cancel four and eight by four — one and two; three and nine by three — one and three. The result: one sixth. That's much faster than multiplying big numbers and simplifying afterwards.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{3}{8} \cdot \frac{4}{9} = \frac{\cancel{3}^{\,1} \cdot \cancel{4}^{\,1}}{\cancel{8}_{\,2} \cdot \cancel{9}_{\,3}} = \frac{1}{6}`,
            },
            { type: 'write', text: 'Cancel first, then multiply!', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. Some of the answers come from wrong methods. Choose the correct one.`,
          board: [{ type: 'formula', latex: r`\frac{3}{8} \cdot \frac{4}{9} = \ ?` }],
          check: {
            question: r`What is $\frac{3}{8} \cdot \frac{4}{9}$?`,
            choices: [r`$\frac{7}{17}$`, r`$\frac{27}{32}$`, r`$\frac{1}{6}$`, r`$\frac{12}{17}$`],
            answerIndex: 2,
            explanation: r`$\frac{3 \cdot 4}{8 \cdot 9} = \frac{12}{72} = \frac{1}{6}$. ($\frac{7}{17}$ comes from adding the numerators and the denominators, $\frac{27}{32}$ from multiplying "crosswise": both are wrong.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[the multiplication algorithm]
\begin{enumerate}
\item Turn mixed numbers into improper fractions.
\item Write the numerators and the denominators over one fraction bar.
\item Cancel any numerator with any denominator.
\item Multiply; if needed, write the result as a mixed number.
\end{enumerate}
\end{rule}
For example: $2\frac{1}{4} \cdot 1\frac{1}{3} = \frac{9}{4} \cdot \frac{4}{3} = \frac{9 \cdot 4}{4 \cdot 3} = 3$.
\begin{rule}[a fraction of a number]
To find $\frac{a}{b}$ of a number $N$, multiply $N$ by $\frac{a}{b}$: $N \cdot \frac{a}{b} = N : b \cdot a$.
\end{rule}
For example, $\frac{3}{5}$ of $40$: $40 \cdot \frac{3}{5} = 40 : 5 \cdot 3 = 24$.`,
      steps: [
        {
          say: r`Now the order of steps. If there's a mixed number, we first turn it into an improper fraction. Two and one quarter is nine quarters, one and one third is four thirds. We write all the numerators and denominators over one bar, the fours cancel, and nine and three cancel by three. The answer: exactly three.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: '1) Mixed → improper fraction  2) Cancel  3) Multiply',
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`2\frac{1}{4} \cdot 1\frac{1}{3} = \frac{9}{4} \cdot \frac{4}{3} = \frac{9 \cdot 4}{4 \cdot 3} = 3`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second main rule of the lesson is a fraction of a number. To find three fifths of a number, multiply it by three fifths: first divide by five, then multiply by three. Three fifths of forty: forty divided by five is eight, times three is twenty-four. Whenever a problem says a fraction "of" something — multiply.`,
          board: [
            { type: 'write', text: 'A fraction of a number', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{a}{b} \text{ of } N = N \cdot \frac{a}{b} = N : b \cdot a`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\frac{3}{5}$ of $40$: $40 : 5 \cdot 3 = 24$` },
          ],
        },
        {
          say: r`Now you. A rope is thirty meters long. Two thirds of it was cut off. How many meters were cut off?`,
          board: [{ type: 'write', text: r`$\frac{2}{3}$ of $30$ m $= \ ?$`, color: RED }],
          check: {
            question: r`$\frac{2}{3}$ of $30$ m:`,
            choices: [r`$10$ m`, r`$20$ m`, r`$45$ m`, r`$15$ m`],
            answerIndex: 1,
            explanation: r`$30 \cdot \frac{2}{3} = 30 : 3 \cdot 2 = 20$ m. ($10$ m is only $\frac{1}{3}$, and $45$ m is the result of dividing $30$ by $\frac{2}{3}$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Compute $\frac{5}{6} \cdot \frac{9}{10}$.
\end{example}
\begin{solution}
$\frac{5 \cdot 9}{6 \cdot 10}$: cancel $5$ and $10$ by $5$, and $9$ and $6$ by $3$: $\frac{1 \cdot 3}{2 \cdot 2} = \frac{3}{4}$.
\end{solution}
\begin{example}
Compute $1\frac{3}{5} \cdot 2\frac{1}{2}$.
\end{example}
\begin{solution}
$\frac{8}{5} \cdot \frac{5}{2} = \frac{8 \cdot 5}{5 \cdot 2} = \frac{8}{2} = 4$.
\end{solution}
\begin{example}
The pie from the start of the lesson: $\frac{2}{3}$ of $\frac{3}{4}$.
\end{example}
\begin{solution}
$\frac{3}{4} \cdot \frac{2}{3} = \frac{3 \cdot 2}{4 \cdot 3} = \frac{2}{4} = \frac{1}{2}$ — Ali ate half of the pie.
\end{solution}
\begin{example}
There are $30$ students in a class, and $\frac{2}{5}$ of them are girls. $\frac{3}{4}$ of the girls go to a sports club. How many girls go to the sports club?
\end{example}
\begin{solution}
Girls: $30 \cdot \frac{2}{5} = 12$. Girls in the club: $12 \cdot \frac{3}{4} = 9$. Or all at once: $30 \cdot \frac{2}{5} \cdot \frac{3}{4} = 30 \cdot \frac{3}{10} = 9$.
\end{solution}
\begin{example}[exam level]
A book has $240$ pages. On the first day Nodira read $\frac{1}{4}$ of the book, and on the second day $\frac{2}{3}$ of the \emph{remaining} part. How many pages are still unread?
\end{example}
\begin{solution}
Day 1: $240 \cdot \frac{1}{4} = 60$ pages, $180$ left. Day 2: $180 \cdot \frac{2}{3} = 120$ pages. Left: $180 - 120 = 60$ pages.
\end{solution}`,
      steps: [
        {
          say: r`A ladder of examples. The first: five sixths times nine tenths. First we cancel: five and ten by five — one and two; nine and six by three — three and two. What's left: three times one is three, two times two is four. The answer is three quarters.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1)', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{5}{6} \cdot \frac{9}{10} = \frac{\cancel{5}^{\,1} \cdot \cancel{9}^{\,3}}{\cancel{6}_{\,2} \cdot \cancel{10}_{\,2}} = \frac{3}{4}`,
            },
          ],
        },
        {
          say: r`The second: mixed numbers. One and three fifths is eight fifths, two and one half is five halves. The fives cancel, and eight divided by two is four. Look — the product of two fractions turned out to be a whole number.`,
          board: [
            { type: 'write', text: '2)', color: BLUE },
            {
              type: 'formula',
              latex: r`1\frac{3}{5} \cdot 2\frac{1}{2} = \frac{8}{5} \cdot \frac{5}{2} = \frac{8}{2} = 4`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third: the pie from the start of the lesson. Two thirds of three quarters is three quarters times two thirds. Compute it and compare with the result from the picture.`,
          board: [
            {
              type: 'write',
              text: r`3) $\frac{2}{3}$ of $\frac{3}{4}$ $= \frac{3}{4} \cdot \frac{2}{3}$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`What part of the whole pie did Ali eat ($\frac{2}{3}$ of $\frac{3}{4}$)?`,
            choices: [r`$\frac{5}{7}$`, r`$\frac{1}{2}$`, r`$\frac{9}{8}$`, r`$\frac{1}{12}$`],
            answerIndex: 1,
            explanation: r`$\frac{3}{4} \cdot \frac{2}{3} = \frac{6}{12} = \frac{1}{2}$ — $6$ cells out of $12$ in the picture. ($\frac{9}{8}$ is the result of dividing $\frac{3}{4}$ by $\frac{2}{3}$; it is greater than $1$, that is, more than the whole pie.)`,
          },
        },
        {
          say: r`The fourth: a part of a part. There are thirty students in a class, and two fifths are girls: thirty divided by five is six, times two is twelve girls. Three quarters of the girls play sports: twelve divided by four is three, times three is nine. Or all at once: two fifths times three quarters is three tenths, and three tenths of thirty is nine.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) Girls: $30 \cdot \frac{2}{5} = 12$`, color: BLUE },
            { type: 'write', text: r`In sports: $12 \cdot \frac{3}{4} = 9$` },
            {
              type: 'formula',
              latex: r`30 \cdot \frac{2}{5} \cdot \frac{3}{4} = 30 \cdot \frac{3}{10} = 9`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. A book has two hundred forty pages. On the first day Nodira read a quarter of the book, and on the second day two thirds of the remaining part. Careful: pay attention to the word "remaining"! How many pages are still unread?`,
          board: [
            {
              type: 'write',
              text: r`5) $240$ pages: day 1 $\frac{1}{4}$, day 2 $\frac{2}{3}$ of the rest`,
              color: BLUE,
            },
            { type: 'write', text: r`Day 1: $240 \cdot \frac{1}{4} = 60$; $180$ left` },
          ],
          check: {
            question: r`How many pages are still unread?`,
            choices: ['$60$', '$20$', '$120$', '$80$'],
            answerIndex: 0,
            explanation: r`Day 2: $180 \cdot \frac{2}{3} = 120$ pages, so $180 - 120 = 60$ pages are left. (If you got $20$, you took $\frac{2}{3}$ of the whole book: $240 - 60 - 160 = 20$ — that's a mistake.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Keeping the denominator, as in addition: "$\frac{2}{5} \cdot \frac{3}{5} = \frac{6}{5}$" is \emph{wrong}. The denominators are multiplied too: $\frac{2}{5} \cdot \frac{3}{5} = \frac{6}{25}$. A check: the product of two fractions less than $1$ is less than $1$, but $\frac{6}{5}$ is greater than $1$.
\end{remark}
\begin{remark}[mistake 2]
Multiplying both the numerator and the denominator by a whole number: "$3 \cdot \frac{2}{7} = \frac{6}{21}$" is \emph{wrong}: that's just the same $\frac{2}{7}$. $3 = \frac{3}{1}$, so $3 \cdot \frac{2}{7} = \frac{6}{7}$.
\end{remark}
\begin{remark}[mistake 3]
Multiplying mixed numbers part by part: "$2\frac{1}{2} \cdot 2\frac{1}{3} = 4\frac{1}{6}$" is \emph{wrong}. Correct: $\frac{5}{2} \cdot \frac{7}{3} = \frac{35}{6} = 5\frac{5}{6}$. (If we multiply the whole parts and the fractional parts separately, we lose the "cross" products.)
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is keeping the denominator out of habit from addition. Two fifths times three fifths is not six fifths, but six twenty-fifths! A simple check: if we multiply two fractions less than one, the result is also less than one. But six fifths is greater than one — so it's a mistake.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{2}{5} \cdot \frac{3}{5} = \frac{6}{5}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$\frac{2}{5} \cdot \frac{3}{5} = \frac{6}{25}$ ✓`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second mistake is multiplying both the numerator and the denominator by a whole number. Three times two sevenths is not six twenty-firsts: six twenty-firsts is the same as two sevenths — nothing changed. Three is three over one. The third mistake is multiplying whole part by whole part and fraction by fraction in mixed numbers. Two and one half times two and one third is not four and one sixth, but five and five sixths.`,
          board: [
            {
              type: 'write',
              text: r`$3 \cdot \frac{2}{7} = \frac{6}{21}$ ✗ $\quad$ $3 \cdot \frac{2}{7} = \frac{6}{7}$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$2\frac{1}{2} \cdot 2\frac{1}{3} = 4\frac{1}{6}$ ✗`,
              color: RED,
            },
            {
              type: 'formula',
              latex: r`2\frac{1}{2} \cdot 2\frac{1}{3} = \frac{5}{2} \cdot \frac{7}{3} = \frac{35}{6} = 5\frac{5}{6}`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. Multiply one and one half by itself. Don't forget to turn the mixed number into an improper fraction first!`,
          board: [{ type: 'formula', latex: r`1\frac{1}{2} \cdot 1\frac{1}{2} = \ ?` }],
          check: {
            question: r`What is $1\frac{1}{2} \cdot 1\frac{1}{2}$?`,
            choices: [r`$1\frac{1}{4}$`, '$3$', r`$2\frac{1}{4}$`, r`$1\frac{1}{2}$`],
            answerIndex: 2,
            explanation: r`$\frac{3}{2} \cdot \frac{3}{2} = \frac{9}{4} = 2\frac{1}{4}$. ($1\frac{1}{4}$ is the part-by-part mistake: $1 \cdot 1 + \frac{1}{2} \cdot \frac{1}{2}$; $3$ comes from adding.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}$: numerators times numerators, denominators times denominators.
\item Before multiplying, cancel any numerator with any denominator.
\item Turn mixed numbers into improper fractions first.
\item $\frac{a}{b}$ of $N$ $= N \cdot \frac{a}{b} = N : b \cdot a$.
\item Multiplying by a fraction less than $1$ makes a number smaller.
\end{itemize}
\textbf{Next topics:} dividing fractions (multiplying by the reciprocal), finding a number from its fraction, percents.`,
      steps: [
        {
          say: r`Let's sum up. When multiplying fractions, we multiply numerator by numerator and denominator by denominator — no common denominator needed. If we cancel before multiplying, the arithmetic is easier. We turn a mixed number into an improper fraction first. To find a fraction of a number, multiply the number by that fraction.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\frac{a}{b}$ of $N$ $= N \cdot \frac{a}{b}$` },
            { type: 'write', text: 'Mixed → improper fraction; cancel first' },
          ],
        },
        {
          say: r`Next lesson we'll learn to divide fractions: division also comes down to multiplication — by the reciprocal. And a percent is exactly a fraction of a number: one hundredth of it. So today's rule will come up very often. Good luck!`,
          board: [
            {
              type: 'write',
              text: r`Next: division — $\frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}$`,
            },
            { type: 'write', text: r`A percent is $\frac{1}{100}$ of a number`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
