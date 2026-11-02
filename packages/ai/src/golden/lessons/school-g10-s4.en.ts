import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
/** Seedling height: x — week, y — height (dm). The line of best fit is exactly y = 1 + 0.5x. */
const PLANT: P[] = [
  [1, 1.5],
  [2, 2.5],
  [3, 2],
  [4, 3],
  [5, 3],
  [6, 4.5],
  [7, 4.5],
];
const dots = (pts: P[]) => pts.map((at) => ({ type: 'point' as const, at, label: '' }));
const scatter = () => [{ type: 'axes' as const }, ...dots(PLANT)];
const bestFit = () => ({
  type: 'line' as const,
  from: [0, 1] as P,
  to: [8, 5] as P,
  color: RED,
});

/** Grade 10. Bivariate data: scatter plots, the line of best fit, linear and exponential models — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s4',
  locale: 'en',
  grade: 10,
  plan: {
    title: 'Bivariate data: scatter plots and models',
    objectives: [
      'Draw a scatter plot and identify the type of association (positive, negative, none)',
      'Interpret the coefficients of a line of best fit y = a + bx in context and make predictions',
      'Calculate a residual (actual − predicted)',
      'Tell a linear model from an exponential one using a table and build a model y = a·bˣ',
      'Solve percentage growth and decay problems with an exponential model',
    ],
    prerequisites: [
      'Linear functions y = kx + b, gradient',
      'Exponential functions y = aˣ',
      'Percentages',
      'The coordinate plane',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recap: linear and exponential functions',
        goal: 'Refresh the two types of function we need for models',
        keyPoints: [
          'y = a + bx: b is the change in y when x goes up by 1, a is the value at x = 0',
          'y = a·bˣ: when x goes up by 1, y is multiplied by b',
        ],
        exampleIdeas: ['y = 3 + 2x, x = 4 → 11', 'y = 5·2ˣ: 5, 10, 20, 40'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'How is the seedling growing?',
        goal: 'Show that real data do not fit an exact formula, but there is a trend',
        keyPoints: [
          'A seedling’s height was measured for 7 weeks',
          'The points do not lie on one line',
          'How tall will it be in week 10?',
        ],
        exampleIdeas: ['(1, 1.5), (2, 2.5), (3, 2), (4, 3), (5, 3), (6, 4.5), (7, 4.5)'],
      },
      {
        id: 'scatter',
        kind: 'define',
        title: 'Scatter plots and the line of best fit',
        goal: 'Define a scatter plot, types of association and the line of best fit',
        keyPoints: [
          'Each pair (x, y) is one point',
          'Positive association, negative association or no association',
          'The line of best fit passes through the middle of the “cloud” of points',
        ],
        exampleIdeas: ['y = 1 + 0.5x'],
      },
      {
        id: 'linear-vs-exp',
        kind: 'discover',
        title: 'Linear or exponential?',
        goal: 'Discover how to identify the model type from constant differences or constant ratios over equal intervals',
        keyPoints: [
          'Equal differences → linear model',
          'Equal ratios → exponential model',
          'Exponential growth eventually overtakes any linear growth',
        ],
        exampleIdeas: ['7, 11, 15, 19 → +4', '5, 15, 45, 135 → ×3'],
      },
      {
        id: 'models',
        kind: 'define',
        title: 'Models and their parameters',
        goal: 'Interpret parameters in context, percentage change and the idea of a residual',
        keyPoints: [
          'y = a + bx: b is the rate of change, a is the starting value',
          'y = a·bˣ: b = 1 + r means growth by r, b = 1 − r means decay by r',
          'Residual = actual value − predicted value',
        ],
        exampleIdeas: ['5% growth → b = 1.05', '15% decay → b = 0.85'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'A plan for modelling data',
        goal: 'An algorithm for building a model from data and making predictions',
        keyPoints: [
          'Look at the plot or table',
          'Check differences or ratios',
          'Find the parameters (using two points)',
          'Predict only close to the range of the data',
        ],
        exampleIdeas: ['A line through (2, 3) and (10, 7)'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: interpretation and residual → exponential model from a table → percentage growth → decay → a line through two points',
        keyPoints: [
          'The seedling model: prediction and residual',
          'y = 5·3ˣ',
          'Population: P = 2000·1.05ᵗ',
          'Car value: V = 20000·0.85ᵗ',
          'An SAT-style question: equation of a line and a prediction',
        ],
        exampleIdeas: [
          'x = 6: prediction 4, residual 0.5',
          'x = 4: 405',
          't = 2: 2205',
          't = 2: 14450',
          '(2, 3), (10, 7) → y = 2 + 0.5x, x = 6 → 5',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at statistical and calculation mistakes',
        keyPoints: [
          'Interpreting association as cause and effect',
          'Extrapolating too far',
          'Writing b = 0.05 for 5% growth',
          'Getting the sign of a residual the wrong way round',
        ],
        exampleIdeas: ['Week 50: 26 dm — a 2.6-metre seedling?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the key ideas together',
        keyPoints: [
          'A scatter plot shows the association between two variables, and the line of best fit y = a + bx describes its trend: b is the approximate change in y when x goes up by one unit, and a is the approximate value at x = 0.',
          'If y increases by the same amount over equal intervals, the model is linear; if it is multiplied by the same number, the model is exponential, y = a·bˣ, where b = 1 + r for growth by r and b = 1 − r for decay by r.',
          'A residual is the difference between the actual and predicted values; we trust predictions only close to the range of the data, and we do not interpret association as cause.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{property}[linear function]
In $y = a + bx$, $b$ is the gradient: when $x$ goes up by one unit, $y$ changes by exactly $b$; $a$ is the value at $x = 0$ (where the graph crosses the $y$-axis).
\end{property}
\begin{property}[exponential function]
In $y = a \cdot b^x$ ($a > 0$, $b > 0$, $b \ne 1$), when $x$ goes up by one unit, $y$ is multiplied by $b$; $a$ is the value at $x = 0$. For $b > 1$ it grows; for $0 < b < 1$ it decays.
\end{property}
\begin{example}
$y = 3 + 2x$: $3, 5, 7, 9, \ldots$ ($+2$ each time). $y = 5 \cdot 2^x$: $5, 10, 20, 40, \ldots$ ($\times 2$ each time).
\end{example}`,
      steps: [
        {
          say: r`Hello everyone! Today we apply mathematics to real data — statistics with two variables. First, let's recall two old friends. The linear function $y = a + bx$: when $x$ goes up by one, $y$ always goes up by $b$. And $a$ is the starting value, at $x = 0$.`,
          board: [
            { type: 'write', text: 'Linear: $y = a + bx$', color: BLUE },
            { type: 'write', text: r`$b$ — change in $y$ when $x$ goes up by 1` },
            { type: 'write', text: r`$a$ — the value at $x = 0$` },
            { type: 'write', text: r`$y = 3 + 2x$: $\ 3, 5, 7, 9$ ($+2$)`, color: GREEN },
          ],
        },
        {
          say: r`The exponential function $y = a \cdot b^x$ is different: when $x$ goes up by one, $y$ is multiplied by $b$. For example, $5 \cdot 2^x$: five, ten, twenty, forty — doubling each time. This difference is the key to today's lesson.`,
          board: [
            { type: 'write', text: r`Exponential: $y = a \cdot b^x$`, color: BLUE },
            {
              type: 'write',
              text: r`$y = 5 \cdot 2^x$: $\ 5, 10, 20, 40$ ($\times 2$)`,
              color: GREEN,
            },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`For $y = 3 + 2x$, what is $y$ when $x = 4$?`,
            choices: ['$11$', '$20$', '$14$', '$9$'],
            answerIndex: 0,
            explanation: r`$3 + 2 \cdot 4 = 11$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`In the biology club, a seedling's height was measured every week:
\begin{center}
\begin{tabular}{cc}
week $x$ & height $y$ (dm) \\
$1$ & $1.5$ \\
$2$ & $2.5$ \\
$3$ & $2$ \\
$4$ & $3$ \\
$5$ & $3$ \\
$6$ & $4.5$ \\
$7$ & $4.5$
\end{tabular}
\end{center}
The seedling does not grow evenly: in some weeks measurement error or the weather had an effect. Even so, there is a clear overall trend. How can we predict its height in week 10?`,
      steps: [
        {
          say: r`Here's a problem. In the biology club, a seedling's height was measured over seven weeks. Look, I've plotted each measurement as a point: the week on the horizontal axis and the height in decimetres on the vertical axis.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Seedling: $x$ — week, $y$ — height (dm)', color: BLUE },
            ...scatter(),
          ],
        },
        {
          say: r`The points don't lie on one straight line: in week three the height even seems to drop, because measurements aren't exact. But the overall direction is clear — the seedling is growing. The question: how tall will it be in week 10? There's no exact formula, but we can build a model.`,
          board: [
            { type: 'write', text: 'The points are not on one line!', color: RED },
            { type: 'write', text: r`$x = 10$: $\ y \approx \ ?$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. scatter (define) */
    {
      materialLatex: r`\begin{definition}
When the pairs $(x, y)$ of two variables are plotted as points on the coordinate plane, we get a \textbf{scatter plot}.
\end{definition}
\begin{definition}
If $y$ mostly increases as $x$ increases, there is a \textbf{positive association}; if $y$ mostly decreases, there is a \textbf{negative association}; if there is no clear direction, there is no association. The closer the points are to a straight line, the stronger the association.
\end{definition}
\begin{definition}
The \textbf{line of best fit} is the straight line $y = a + bx$ that passes closest to the points: it goes through the middle of the "cloud" of points, with roughly equal numbers of points on each side.
\end{definition}
\begin{example}
For the seedling data, the line of best fit is $y = 1 + 0.5x$.
\end{example}`,
      steps: [
        {
          say: r`A picture like this is called a scatter plot: each pair is one point. First question: what kind of association is it? Here, as $x$ increases, $y$ mostly increases — that's a positive association. If $y$ mostly decreases, it's negative, and if there's no clear direction, there's no association.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Scatter plot', color: BLUE },
            { type: 'write', text: r`$x \uparrow$, $y \uparrow$ — positive association` },
            { type: 'write', text: r`$x \uparrow$, $y \downarrow$ — negative association` },
            { type: 'write', text: 'No direction — no association' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now let's draw the line of best fit through the points. It doesn't pass through every point, but it's as close to them as possible: the points are spread roughly equally on both sides. For the seedling, this line is $y = 1 + 0.5x$.`,
          board: [
            { type: 'newPage' },
            ...scatter(),
            bestFit(),
            { type: 'write', text: r`$y = 1 + 0.5x$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Look, in this plot the points go downwards. For example, $x$ is the age of a car and $y$ is its price. What kind of association is this? Think about it and choose your answer.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'point', at: [1, 6], label: '' },
            { type: 'point', at: [2, 5.5], label: '' },
            { type: 'point', at: [3, 4.5], label: '' },
            { type: 'point', at: [4, 4.5], label: '' },
            { type: 'point', at: [5, 3], label: '' },
            { type: 'point', at: [6, 2.5], label: '' },
            { type: 'line', from: [0, 6.8], to: [7, 1.7], color: GRAY },
          ],
          check: {
            question:
              'If the price of a car mostly goes down as its age goes up, what kind of association is this?',
            choices: ['Negative association', 'Positive association', 'No association'],
            answerIndex: 0,
            explanation:
              'As x increases, y decreases — that is a negative association, and the line of best fit has a negative gradient.',
          },
        },
      ],
    },
    /* 4. linear vs exponential (discover) */
    {
      materialLatex: r`Let's compare tables with equal steps ($x = 0, 1, 2, 3$):
\begin{center}
\begin{tabular}{ccc}
$x$ & table $A$ & table $B$ \\
$0$ & $7$ & $5$ \\
$1$ & $11$ & $15$ \\
$2$ & $15$ & $45$ \\
$3$ & $19$ & $135$
\end{tabular}
\end{center}
In $A$ the successive differences are equal ($+4$); in $B$ the successive ratios are equal ($\times 3$).
\begin{rule}
If over equal intervals $y$ \textbf{increases by the same amount} (equal differences), the model is linear: $y = a + bx$. If over equal intervals $y$ \textbf{is multiplied by the same number} (equal ratios), the model is exponential: $y = a \cdot b^x$.
\end{rule}
\begin{remark}
An exponential function with $b > 1$ may grow slowly at first, but it eventually overtakes any linear function.
\end{remark}`,
      steps: [
        {
          say: r`Now a discovery. Look at the two tables. In table $A$, work out the differences between neighbouring values: four each time. In table $B$, the differences are ten, thirty, ninety — not equal. But look at the ratios: three times each time!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$A$: $\ 7, 11, 15, 19$ $\ \to +4, +4, +4$`, color: BLUE },
            {
              type: 'write',
              text: r`$B$: $\ 5, 15, 45, 135$ $\ \to \times 3, \times 3, \times 3$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`So here's the rule: equal differences mean a linear model, equal ratios mean an exponential model. For $A$, $y = 7 + 4x$; for $B$, $y = 5 \cdot 3^x$. This is one of the most common questions on the SAT and the National Certificate exam.`,
          board: [
            { type: 'write', text: r`Equal differences $\Rightarrow y = a + bx$`, color: RED },
            { type: 'write', text: r`Equal ratios $\Rightarrow y = a \cdot b^x$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$A$: $y = 7 + 4x$; $\ B$: $y = 5 \cdot 3^x$` },
          ],
          check: {
            question: r`A table: for $x = 0, 1, 2, 3$, $y = 80, 40, 20, 10$. Which model fits?`,
            choices: [
              r`$y = 80 \cdot \left(\frac{1}{2}\right)^x$`,
              r`$y = 80 - 20x$`,
              r`$y = 80 - 40x$`,
              r`$y = 10 \cdot 2^x$`,
            ],
            answerIndex: 0,
            explanation: r`At each step $y$ halves (ratio $\frac{1}{2}$), and the starting value is $80$: $y = 80 \cdot \left(\frac{1}{2}\right)^x$.`,
          },
        },
        {
          say: r`On a graph the difference is obvious: a linear function rises steadily, while an exponential one starts slowly and then gets faster and faster. Look, the blue line is $y = 1 + 0.5x$ and the green curve is $y = 0.5 \cdot 2^x$ — it starts below, but then overtakes the line.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '1 + 0.5*x', color: BLUE },
            { type: 'plot', expr: '0.5 * 2^x', color: GREEN },
            { type: 'write', text: r`$y = 1 + 0.5x$ — linear`, color: BLUE },
            { type: 'write', text: r`$y = 0.5 \cdot 2^x$ — exponential`, color: GREEN },
          ],
        },
      ],
    },
    /* 5. models (define) */
    {
      materialLatex: r`\begin{definition}[linear model]
In the model $y = a + bx$, $b$ is the \emph{approximate} change in $y$ when $x$ goes up by one unit, and $a$ is the \emph{approximate} value at $x = 0$. The seedling model $y = 1 + 0.5x$: the seedling grows about $0.5$ dm (5 cm) per week, and at the start of the observations it was about $1$ dm tall.
\end{definition}
\begin{definition}[exponential model]
$y = a \cdot b^x$; $a$ is the starting value. Growth by a proportion (percentage) $r$ per period gives $b = 1 + r$; decay by $r$ gives $b = 1 - r$. For example, $5\%$ growth per year: $b = 1.05$; $15\%$ decay per year: $b = 0.85$.
\end{definition}
\begin{definition}
A \textbf{residual} is the difference between the actual value and the value predicted by the model:
\[ \text{residual} = y_{\text{actual}} - y_{\text{predicted}}. \]
If the residual is positive, the point is above the line; if it is negative, it is below.
\end{definition}`,
      steps: [
        {
          say: r`Now let's learn to interpret the model's parameters in words — exams ask about this separately. $y = 1 + 0.5x$: the $0.5$ means the seedling grows about half a decimetre, that is 5 centimetres, per week. And the one is its approximate height at the start of the observations.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = 1 + 0.5x$`, color: BLUE },
            { type: 'write', text: r`$b = 0.5$: grows $\approx 0.5$ dm per week` },
            { type: 'write', text: r`$a = 1$: height at the start $\approx 1$ dm` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`In an exponential model, the key thing is the percentage. Growing by five percent each year means multiplying by $1.05$ each year: the old amount plus five percent of it. Decaying by fifteen percent means multiplying by $0.85$ — fifteen percent goes, eighty-five percent stays.`,
          board: [
            { type: 'formula', latex: r`y = a \cdot b^x` },
            {
              type: 'write',
              text: r`Growth by $r$: $b = 1 + r$; $\ 5\% \to 1.05$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`Decay by $r$: $b = 1 - r$; $\ 15\% \to 0.85$`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`What does the model $y = 300 \cdot (0.9)^t$ describe?`,
            choices: [
              r`A $10\%$ decrease each period`,
              r`A $90\%$ decrease each period`,
              r`A decrease of $0.9$ each period`,
              r`A $9\%$ increase each period`,
            ],
            answerIndex: 0,
            explanation: r`$b = 0.9 = 1 - 0.1$: $90\%$ remains each period, so it decreases by $10\%$.`,
          },
        },
        {
          say: r`The last idea is the residual: we subtract the prediction from the actual value. In week 6 the seedling was actually $4.5$ dm, and the model gives $1 + 0.5 \cdot 6 = 4$. The residual is $0.5$ — positive, so the point is above the line.`,
          board: [
            { type: 'newPage' },
            ...scatter(),
            bestFit(),
            { type: 'line', from: [6, 4], to: [6, 4.5], color: GREEN },
            {
              type: 'write',
              text: r`residual $= y_{\text{actual}} - y_{\text{predicted}}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x = 6$: $\ 4.5 - 4 = 0.5$`, color: GREEN },
          ],
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}[a plan for modelling]
\begin{enumerate}
\item Look at the data in a plot or table: is there an association, and in which direction?
\item Check the differences or ratios over equal intervals: linear or exponential model?
\item Find the parameters: for a line, use two points, $b = \frac{y_2 - y_1}{x_2 - x_1}$, then $a$; for an exponential model, $a$ is the value at $x = 0$ and $b$ is the ratio for one step.
\item Interpret the parameters in context and make predictions. Predictions are reliable only within or close to the range of the data.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Now let's put it all into one plan. First look: is there an association? Then check differences or ratios. Then find the parameters: for a line, the gradient from two points, then $a$. And finally, make a prediction.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Plan', color: BLUE },
            { type: 'write', text: '1) plot: is there an association?' },
            { type: 'write', text: '2) differences or ratios → model type' },
            { type: 'write', text: r`3) $b = \frac{y_2 - y_1}{x_2 - x_1}$, then $a$` },
            { type: 'write', text: '4) interpret and predict' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`A warning about predictions: a model is only reliable over the range the data came from. We watched the seedling for weeks 1 to 7 — we can estimate week 10, but not week 50. Now work out the prediction for week 10.`,
          board: [
            { type: 'write', text: 'Predict close to the data range!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`Using the model $y = 1 + 0.5x$, about how tall will the seedling be in week 10?`,
            choices: ['$6$ dm', '$5.5$ dm', '$10.5$ dm', '$5$ dm'],
            answerIndex: 0,
            explanation: r`$1 + 0.5 \cdot 10 = 6$ dm. Week $10$ is close to the data range, so the prediction is reasonable.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
A table: for $x = 0, 1, 2, 3$, $y = 5, 15, 45, 135$. Build a model and predict the value at $x = 4$.
\end{example}
\begin{solution}
The ratios are equal: $\frac{15}{5} = \frac{45}{15} = \frac{135}{45} = 3$. $a = 5$, $b = 3$: $y = 5 \cdot 3^x$. $x = 4$: $5 \cdot 81 = 405$.
\end{solution}
\begin{example}
A small town has a population of $2000$, which grows by $5\%$ each year. Write a model for the population after $t$ years and find the population after $2$ years.
\end{example}
\begin{solution}
$P = 2000 \cdot 1.05^t$. $t = 2$: $2000 \cdot 1.1025 = 2205$ people.
\end{solution}
\begin{example}
A car costs $20\,000$ dollars and loses $15\%$ of its value each year. What is it worth after $2$ years?
\end{example}
\begin{solution}
$V = 20\,000 \cdot 0.85^t$; $t = 2$: $20\,000 \cdot 0.7225 = 14\,450$ dollars.
\end{solution}
\begin{example}[exam level]
The line of best fit on a scatter plot passes through the points $(2, 3)$ and $(10, 7)$. Write the equation of the line and make a prediction for $x = 6$. If the actual value at $x = 6$ is $4.2$, what is the residual?
\end{example}
\begin{solution}
$b = \frac{7 - 3}{10 - 2} = 0.5$; $3 = a + 0.5 \cdot 2$, $a = 2$: $y = 2 + 0.5x$. $x = 6$: $y = 5$. Residual: $4.2 - 5 = -0.8$ (the point is below the line).
\end{solution}`,
      steps: [
        {
          say: r`Let's start the examples. First: the table has 5, 15, 45, 135. The differences aren't equal, but the ratios are all three. So it's an exponential model: starting value five, base three. At $x = 4$: $5 \cdot 3^4 = 405$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $y$: $5, 15, 45, 135$`, color: BLUE },
            { type: 'write', text: r`$\frac{15}{5} = \frac{45}{15} = \frac{135}{45} = 3$` },
            { type: 'write', text: r`$y = 5 \cdot 3^x$`, color: GREEN },
            { type: 'write', text: r`$x = 4$: $\ 5 \cdot 81 = 405$`, color: GREEN },
          ],
        },
        {
          say: r`Second — percentage growth. The population is 2000 and grows by five percent a year: the base is $1.05$. After two years, $2000 \cdot 1.05^2$. $1.05$ squared is $1.1025$, so that's 2205 people. Notice: not 2200 — in the second year the percentage is taken of a bigger number.`,
          board: [
            { type: 'write', text: r`2) $P = 2000 \cdot 1.05^t$`, color: BLUE },
            { type: 'write', text: r`$t = 2$: $\ 2000 \cdot 1.1025 = 2205$`, color: GREEN },
          ],
          check: {
            question: r`$2000$ bacteria double every hour. How many will there be after $3$ hours?`,
            choices: [r`$16\,000$`, r`$12\,000$`, '$8000$', '$6000$'],
            answerIndex: 0,
            explanation: r`$2000 \cdot 2^3 = 2000 \cdot 8 = 16\,000$.`,
          },
        },
        {
          say: r`Third — decay. A car costs 20 thousand dollars and loses 15 percent each year. Each year 85 percent remains: the base is $0.85$. $0.85^2 = 0.7225$, and multiplying gives 14 450 dollars.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $V = 20\,000 \cdot 0.85^t$`, color: BLUE },
            { type: 'write', text: r`$0.85^2 = 0.7225$` },
            { type: 'write', text: r`$V(2) = 20\,000 \cdot 0.7225 = 14\,450$`, color: GREEN },
          ],
        },
        {
          say: r`Now exam level. The line passes through $(2, 3)$ and $(10, 7)$. The gradient: the difference in $y$ is four, the difference in $x$ is eight — so a half. Then we substitute one point to find $a$: $3 = a + 1$, so $a = 2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $(2, 3)$, $(10, 7)$`, color: BLUE },
            { type: 'write', text: r`$b = \frac{7 - 3}{10 - 2} = \frac{4}{8} = 0.5$` },
            { type: 'write', text: r`$3 = a + 0.5 \cdot 2 \Rightarrow a = 2$` },
            { type: 'write', text: r`$y = 2 + 0.5x$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The prediction at $x = 6$: $2 + 3 = 5$. If the actual value is $4.2$, the residual is actual minus predicted: $4.2 - 5 = -0.8$. A negative residual means the point is below the line. Now try a similar question yourself.`,
          board: [
            { type: 'write', text: r`$x = 6$: $\ y = 2 + 0.5 \cdot 6 = 5$` },
            { type: 'write', text: r`residual $= 4.2 - 5 = -0.8$`, color: GREEN },
          ],
          check: {
            question: r`The model is $y = 2 + 0.5x$. At $x = 8$ the actual value is $6.5$. What is the residual?`,
            choices: [r`$0.5$`, r`$-0.5$`, r`$6$`, r`$1.5$`],
            answerIndex: 0,
            explanation: r`The prediction is $2 + 0.5 \cdot 8 = 6$; the residual is $6.5 - 6 = 0.5$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Interpreting association as cause and effect. In summer, ice-cream sales and swimming accidents both go up, but one does not cause the other: both are affected by hot weather.
\end{remark}
\begin{remark}[Mistake 2]
Extrapolating too far. By $y = 1 + 0.5x$, in week 50 the seedling would be $26$ dm $= 2.6$ m — that is not realistic; growth slows down. A model is reliable only close to the range of the data.
\end{remark}
\begin{remark}[Mistake 3]
Writing $b = 0.05$ or $b = 5$ for $5\%$ growth. The correct value is $b = 1 + 0.05 = 1.05$. And $b = 0.05$ would mean a $95\%$ decrease each period.
\end{remark}
\begin{remark}[Mistake 4]
Taking the residual as "predicted $-$ actual" and getting the sign wrong. Residual $= y_{\text{actual}} - y_{\text{predicted}}$.
\end{remark}`,
      steps: [
        {
          say: r`Now for common mistakes. The first is the most dangerous: association is not causation. In summer lots of ice cream is sold, and swimming accidents go up too. Is ice cream the cause? No — both are affected by hot weather.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Association ≠ cause and effect', color: RED },
            { type: 'write', text: 'ice cream ↑, accidents ↑ ← hot weather' },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The second mistake is predicting too far ahead. By our model, in week 50 the seedling would be 26 decimetres, that is 2.6 metres. That's silly — growth slows down. The third mistake: writing the base as $0.05$ for five percent growth. That actually means a 95 percent decrease each year!`,
          board: [
            { type: 'write', text: r`$x = 50$: $\ y = 26$ dm $= 2.6$ m ✗`, color: RED },
            {
              type: 'write',
              text: r`$5\%$ growth: $b = 0.05$ ✗ $\quad b = 1.05$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The fourth mistake is the sign of the residual. The order is always the same: actual minus predicted. A point above the line has a positive residual, and a point below it has a negative one. Let's check.`,
          board: [
            {
              type: 'write',
              text: r`residual $= y_{\text{actual}} - y_{\text{predicted}}$`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
          check: {
            question: 'A point lies below the line of best fit. What is its residual like?',
            choices: ['Negative', 'Positive', 'Zero'],
            answerIndex: 0,
            explanation:
              'The actual value is less than the predicted value, so actual − predicted < 0.',
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Scatter plot: positive association, negative association or no association.
\item The line of best fit $y = a + bx$: $b$ is the approximate change in $y$ when $x$ goes up by one unit, $a$ is the approximate value at $x = 0$.
\item Equal differences — linear model; equal ratios — exponential model $y = a \cdot b^x$; growth by $r$ gives $b = 1 + r$, decay gives $b = 1 - r$.
\item Residual $= y_{\text{actual}} - y_{\text{predicted}}$; predictions are reliable only close to the data range; association is not causation.
\end{itemize}
\textbf{Next topics:} the correlation coefficient, quadratic models, statistical inference.`,
      steps: [
        {
          say: r`Let's sum up. A scatter plot shows an association, and the line of best fit turns it into a formula. Equal differences mean a linear model; equal ratios mean an exponential model. For percentage change, the base is $1 + r$ or $1 - r$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$y = a + bx$: $b$ — rate of change, $a$ — start` },
            { type: 'write', text: r`$y = a \cdot b^x$: $b = 1 \pm r$` },
            { type: 'write', text: r`equal differences → linear, equal ratios → exponential` },
            { type: 'write', text: r`residual $=$ actual $-$ predicted`, color: RED },
          ],
        },
        {
          say: r`And two warnings: don't stretch predictions far beyond the data, and don't interpret association as cause. Next lesson we'll learn to measure the strength of an association with a number — the correlation coefficient. Good luck!`,
          board: [
            { type: 'write', text: 'Far predictions ✗, association ≠ cause', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Next: the correlation coefficient' },
          ],
        },
      ],
    },
  ],
};
